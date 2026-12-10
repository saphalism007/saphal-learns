import { setState } from './store';
import { todayISO, addDays } from './format';

/*
  Live USD to NPR rate from Nepal Rastra Bank's public forex API. It allows
  browser requests (CORS open) and needs no key. Falls back to the last
  saved rate when offline.
*/
export type NrbRate = { date: string; buy: number; sell: number };

export async function fetchNrbUsd(): Promise<NrbRate> {
  const to = todayISO();
  const from = addDays(to, -7);
  const url = `https://www.nrb.org.np/api/forex/v1/rates?page=1&per_page=10&from=${from}&to=${to}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`NRB returned ${res.status}`);
  const json = await res.json();
  const days: { date: string; rates: { currency: { iso3: string; unit: number }; buy: string; sell: string }[] }[] = json?.data?.payload ?? [];
  const sorted = [...days].sort((a, b) => (a.date < b.date ? 1 : -1));
  for (const d of sorted) {
    const usd = d.rates?.find((r) => r.currency?.iso3 === 'USD');
    if (usd) {
      const unit = usd.currency.unit || 1;
      return { date: d.date, buy: parseFloat(usd.buy) / unit, sell: parseFloat(usd.sell) / unit };
    }
  }
  throw new Error('USD rate not found in the NRB response');
}

/** Updates the saved rate (buying rate, which is what you receive for USD). */
export async function refreshFx(): Promise<NrbRate> {
  const r = await fetchNrbUsd();
  setState((s) => ({ prefs: { ...s.prefs, fxRate: r.buy, fxDate: r.date } }));
  return r;
}
