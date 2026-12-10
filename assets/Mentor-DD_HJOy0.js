import{r as c,j as e}from"./vendor-react-CrowJ5J7.js";import{u as A,P as C,H as I,D as w,A as k,I as b,C as R,a1 as P,w as D,ap as O,s as U}from"./index-CPJCGemY.js";import{r as $}from"./recommend-C-SgpxEf.js";import{search as T}from"./search-DTS8goCR.js";import{a as h,b as q,c as E}from"./ai-Bk01ouFY.js";import"./content-data-CZFaMmd5.js";import"./vendor-icons-CEMwlGwf.js";import"./content-lessons-C7xaSZIn.js";import"./vendor-search-D79tZ9oS.js";const F=[{keys:/first client|get (a )?client|no client|start(ing)? out|where (do|should) i start/i,answer:()=>`The fastest route to a first international client for you is usually Upwork plus your existing network, in parallel.

1. Finish the Upwork profile with one clear service and a demonstration case study ([Upwork lessons](#/learn/upwork)).
2. Apply to three well matched posts a day using the [analyzer](#/work/analyzer) and a tailored proposal.
3. Message ten people you already know abroad, asking for advice, not work ([Relationships](#/network)).
4. Price the first job a little lower for a review, but never below your [floor](#/pricing).

Expect several weeks of steady proposals before the first contract. That is normal.`},{keys:/price|pricing|rate|charge|how much/i,answer:()=>`Set price from three things: your floor (cost plus fees), the market range, and the value to the client.

1. Work out your floor in the [pricing calculator](#/pricing). Never quote below it.
2. Check the market range for your service in the [service catalogue](#/services).
3. For recurring work, quote a monthly fee by volume, not hours.
4. Raise the price after every three to five good reviews.`},{keys:/upwork|connects|proposal/i,answer:()=>`For Upwork proposals:

1. Open with their problem in their words, not your biography.
2. Show one specific relevant thing you have done (a lab or real work).
3. Ask one smart question about their books.
4. Keep it under 150 words.
5. Spend Connects only on posts the [analyzer](#/work/analyzer) scores "apply".

Use the [proposal template](#/templates?id=t-upwork-proposal) and track every application in the [tracker](#/work/opportunities).`},{keys:/dollar card|card limit|500|pay for/i,answer:a=>`Your Dollar Card budget for ${a.cardYear} is planned in [Dollar Card](#/card). The general card allows up to USD 500 a year; separate limits may apply to service exporters. Spend first on what produces clients (marketplace Connects, a domain), keep a reserve, and cancel subscriptions that do not earn their cost. Confirm current limits with your bank.`},{keys:/tax|vat|ird|nrb|remit|receive|payment|bank|paypal|payoneer|wise/i,answer:()=>`Foreign income must reach Nepal through a bank or approved channel, in convertible currency, with records kept.

1. Read the [Compliance centre](#/compliance) for NRB, income tax and VAT points.
2. Keep the bank credit advice for every receipt.
3. Record gross income, platform fees and bank charges separately in [Earnings](#/earnings).
4. Confirm tax treatment (individual or firm) with IRD or your tax adviser before filing.

Rules change: treat anything marked Verify as needing a fresh check.`},{keys:/linkedin|post|content|network/i,answer:()=>`On LinkedIn, consistency beats volume.

1. Rebuild the profile with the [LinkedIn builder](#/linkedin).
2. Each day: 5 personal connection requests to target firm owners, 3 useful comments.
3. One post a week from the [content calendar](#/content).
4. Move conversations to a call only after a few useful exchanges.

No automation, pods or bulk messages.`},{keys:/firm|partner|white label|outsourc/i,answer:()=>`Partnerships with small accounting firms abroad give the most stable volume.

1. Research five firms a week in [Firm outreach](#/outreach) and score them.
2. Connect, engage with their posts, then offer specific busy season help.
3. Propose a small paid pilot with clear scope.
4. After a good pilot, propose monthly volume with a service level.`},{keys:/licen[cs]|sign|cpa|audit opinion|allowed|legal|ethic/i,answer:()=>"You can prepare work, but you cannot sign or file where you are not licensed. Audit and review opinions, tax return signing and representation are reserved to local licensed professionals in most target countries. Offer these as support to a licensed firm, state it in every proposal's exclusions, and never call yourself a CPA or local accountant. See [Compliance](#/compliance) and each [market](#/markets) page."},{keys:/time|busy|hours|schedule|routine|today/i,answer:a=>`With about ${a.profile.hoursPerDay} hours a day, protect one fixed block for business development and use [Today](#/today) to choose what fits. A good split: half on outreach and proposals, a quarter on learning, a quarter on delivery and review. Follow-ups always come first.`},{keys:/staff|team|delegat|scale|hire/i,answer:()=>`Scale only after delivery is reliable.

1. Write the [SOPs](#/sops) for the services you sell.
2. Train staff in the [practice lab](#/lab) before they touch client files.
3. Use the [delegation guide](#/staff) and keep review with you.
4. Check the [capacity planner](#/capacity) before each new client.`},{keys:/motivat|stuck|no response|reject|discourag|not working/i,answer:()=>`Slow early results are normal in this work. Check the numbers, not the feeling:

1. How many proposals and messages did you send in the last 30 days? Under 30 is too few to judge.
2. Are proposals specific to each post? Re-read three against the [checklist](#/lesson/u-proposal).
3. Is the profile clear about one service for one kind of client?
4. Review [Analytics](#/analytics) monthly and change one thing at a time.`}];function x(a,n){const i=F.find(s=>s.keys.test(a)),o=T(a,n).filter(s=>s.type!=="Screen").slice(0,5),l=o.length?`

**Related in the app**
${o.map(s=>`- [${s.title}](#${s.path}) (${s.type})`).join(`
`)}`:"";return i?i.answer(n)+l:o.length?`Here is what the app has on that:${l.replace(`

**Related in the app**`,"")}`:"I could not match that question. Try different words, or look in the [lessons](#/learn) and [resources](#/resources)."}function Q(){const a=A(t=>t),n=a.chat,i=$(a).slice(0,4),[o,l]=c.useState(""),[s,m]=c.useState(!1),[u,v]=c.useState(h(a)),f=c.useRef(null);c.useEffect(()=>{f.current?.scrollIntoView({behavior:"smooth",block:"end"})},[n.length,s]);const d=t=>w(r=>({chat:[...r.chat,t].slice(-60)})),y=async t=>{const r=t.trim();if(!(!r||s))if(l(""),d({role:"user",text:r,at:new Date().toISOString()}),u&&h(a)){m(!0);try{const p=O(a),N=[...a.chat.slice(-10),{role:"user",text:r,at:""}].map(g=>({role:g.role,text:g.text})),S=await q(a,N,E(a,{"Programme day":p,Stage:U(p).title}));d({role:"assistant",text:S,at:new Date().toISOString()})}catch(p){d({role:"assistant",text:`${p.message}

Here is the built-in answer instead:

${x(r,a)}`,at:new Date().toISOString()})}finally{m(!1)}}else d({role:"assistant",text:x(r,a),at:new Date().toISOString()})},j=["How do I get my first client?","What should I charge for bookkeeping?","How do I receive payment in Nepal?","I am getting no responses"];return e.jsxs(C,{children:[e.jsx(I,{title:"Saphal Mentor",sub:"Advice from your own data and the app's guidance. Works fully offline. Optional AI answers use your own Anthropic API key.",actions:n.length>0?e.jsx("button",{type:"button",className:"btn btn-sm",onClick:()=>confirm("Clear the conversation?")&&w(()=>({chat:[]})),children:"Clear"}):void 0}),i.length>0&&e.jsx("div",{className:"mb-5 grid grid-cols-1 gap-2 sm:grid-cols-2",children:i.map(t=>e.jsx(k,{to:t.path,className:"card card-pad block hover:bg-raised",children:e.jsxs("div",{className:"flex items-start gap-2.5",children:[e.jsx(b,{name:t.tone==="urgent"?"CircleAlert":t.tone==="learn"?"GraduationCap":"ArrowRight",size:17,className:`mt-0.5 shrink-0 ${t.tone==="urgent"?"text-bad":"text-brand"}`}),e.jsxs("div",{children:[e.jsx("div",{className:"font-medium",children:t.title}),e.jsx("div",{className:"text-sm text-muted",children:t.why})]})]})},t.id))}),e.jsx(R,{className:"mb-3 min-h-[200px]",children:n.length===0?e.jsxs("div",{children:[e.jsx("p",{className:"text-sm text-muted",children:"Ask anything about winning and running international work."}),e.jsx("div",{className:"mt-3 flex flex-wrap gap-1.5",children:j.map(t=>e.jsx("button",{type:"button",className:"chip",onClick:()=>y(t),children:t},t))})]}):e.jsxs("div",{className:"space-y-4",children:[n.map((t,r)=>e.jsx("div",{className:t.role==="user"?"flex justify-end":"",children:t.role==="user"?e.jsx("div",{className:"max-w-[85%] rounded-2xl bg-brand px-4 py-2 text-brand-ink",children:t.text}):e.jsx("div",{className:"max-w-full",children:e.jsx(P,{src:t.text})})},r)),s&&e.jsx("div",{className:"text-sm text-muted",children:"Thinking..."}),e.jsx("div",{ref:f})]})}),e.jsxs("form",{className:"flex gap-2",onSubmit:t=>{t.preventDefault(),y(o)},children:[e.jsx("input",{className:"input flex-1",value:o,onChange:t=>l(t.target.value),placeholder:"Ask Saphal Mentor","aria-label":"Question"}),e.jsx("button",{type:"submit",className:"btn btn-primary",disabled:!o.trim()||s,"aria-label":"Ask",children:e.jsx(b,{name:"Send",size:16})})]}),e.jsx("div",{className:"mt-3 flex flex-wrap items-center gap-3 text-sm",children:h(a)?e.jsxs("label",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",className:"h-4 w-4 accent-[rgb(var(--brand))]",checked:u,onChange:t=>v(t.target.checked)})," Use AI answers (billed to your API key)"]}):e.jsxs("span",{className:"text-muted",children:["Built-in answers. ",e.jsx(k,{to:"/settings?tab=ai",className:"text-brand",children:"Add an API key"})," for AI answers (optional, paid per use)."]})}),u&&h(a)&&e.jsx(D,{className:"mt-3",children:"AI answers send your question and a short summary of your profile and progress (no client names or contact details) to Anthropic. Check important facts before acting."})]})}export{Q as default};
