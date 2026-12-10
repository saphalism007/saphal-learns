import type { Lesson } from '../types';
import { FOUNDATIONS } from './lessons-foundations';
import { UPWORK } from './lessons-upwork';
import { FIVERR, PLATFORMS } from './lessons-fiverr-platforms';
import { LINKEDIN, NETWORKING, OUTREACH } from './lessons-connect';
import { SOFTWARE, ENGLISH, SALES } from './lessons-skills';
import { PAYMENTS, PRICING } from './lessons-money';
import { BRAND, SCALE, INCOME } from './lessons-scale';

export const LESSONS: Lesson[] = [
  ...FOUNDATIONS,
  ...UPWORK,
  ...FIVERR,
  ...PLATFORMS,
  ...LINKEDIN,
  ...NETWORKING,
  ...OUTREACH,
  ...SOFTWARE,
  ...ENGLISH,
  ...SALES,
  ...PAYMENTS,
  ...PRICING,
  ...BRAND,
  ...SCALE,
  ...INCOME,
];

export const lessonById: Record<string, Lesson> = Object.fromEntries(LESSONS.map((l) => [l.id, l]));

export function lessonsForTrack(track: string): Lesson[] {
  return LESSONS.filter((l) => l.track === track);
}
