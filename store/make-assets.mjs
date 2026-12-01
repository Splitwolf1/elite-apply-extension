/**
 * Chrome Web Store listing images, rendered with headless Chrome:
 *
 *   node store/make-assets.mjs
 *
 * Writes store/images/: screenshot-1..4 (1280×800), promo-small (440×280),
 * promo-marquee (1400×560) and store-icon-128 (96 px artwork, 16 px clear).
 * The popup is drawn with the same sizes and colours as popup.tsx, filled
 * with sample data (made-up jobs and companies).
 */
import { mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const OUT = resolve('store/images')
const TMP = resolve('store/.html')
mkdirSync(OUT, { recursive: true })
mkdirSync(TMP, { recursive: true })

const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find(existsSync)
if (!CHROME) throw new Error('Chrome not found')

const MARK = `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M16 6h22l12 12v36a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="#fff"/><path d="M21 48L31 38L41 28" fill="none" stroke="#9fb4ff" stroke-width="5" stroke-linecap="round"/><circle cx="21" cy="48" r="5" fill="#2f5bff"/><circle cx="31" cy="38" r="5" fill="#2f5bff"/><path d="M41 19q1 8 9 9q-8 1-9 9q-1-8-9-9q8-1 9-9z" fill="#2f5bff"/></svg>`

const BASE = `
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500&display=swap">
<style>
*{box-sizing:border-box}
html,body{margin:0}
body{font-family:Inter,system-ui,"Segoe UI",sans-serif;color:#0b0d12;-webkit-font-smoothing:antialiased}
.tile{display:grid;place-items:center;background:#2f5bff}
.tile svg{width:70%;height:70%}
/* popup, matching popup.tsx */
.pop{width:350px;font-size:13px;color:#0b0d12;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 30px 60px -20px rgba(11,13,18,.35),0 0 0 1px rgba(11,13,18,.08)}
.hd{display:flex;align-items:center;gap:9px;padding:12px 14px;border-bottom:1px solid #e3e8f2}
.hd .tile{width:24px;height:24px;border-radius:7px}
.hd .t{flex:1;font-weight:800;letter-spacing:-.02em;font-size:14.5px}
.tg{border-radius:999px;padding:4px 12px;color:#fff;font-weight:700;font-size:11.5px;background:#2f5bff}
.tabs{display:flex;gap:4px;padding:8px 14px 0;border-bottom:1px solid #e3e8f2}
.tab{flex:1;text-align:center;padding:7px 0 9px;font-size:12.5px;font-weight:600;color:#5d6577;border-bottom:2px solid transparent}
.tab.on{color:#0b0d12;border-bottom-color:#2f5bff}
.bd{padding:14px;display:flex;flex-direction:column;gap:10px}
.board{display:grid;gap:4px;padding:10px 12px;border-radius:14px;background:linear-gradient(#15181e,#0b0d10);font-family:"JetBrains Mono",ui-monospace,monospace}
.board small{font-size:10px;letter-spacing:.16em;color:#8a91a0}
.board span{font-size:12.5px;color:#ffb21e;line-height:1.4}
.board a{font-size:11.5px;color:#8fb0ff}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.stat{display:grid;gap:2px;padding:9px 10px;border-radius:12px;border:1px solid rgba(255,255,255,.8);box-shadow:inset 0 2px 1px rgba(255,255,255,.95),0 8px 16px -12px rgba(11,13,18,.35)}
.stat b{font-size:20px}.stat i{font-style:normal;font-size:10.5px;font-weight:700}
.list{margin:0;padding:0;list-style:none;display:grid;gap:6px;font-size:12px}
.list li{line-height:1.4;color:#4a5263}.list b{color:#0b0d12}
.btn{background:#0b0d12;color:#fff;border-radius:10px;padding:11px 0;font-weight:600;font-size:14px;text-align:center}
.btnl{background:#fff;border:1px solid #cfd6e4;border-radius:10px;padding:9px 0;font-weight:600;text-align:center}
.ok{margin:0;font-size:12px;line-height:1.45;color:#166534}
.ats{display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:14px;background:linear-gradient(#f5f8ff,#e9efff);box-shadow:inset 0 2px 1px rgba(255,255,255,.95),0 10px 20px -16px rgba(47,91,255,.6)}
.ring{width:50px;height:50px;border-radius:50%;display:grid;place-items:center;flex:none}
.ring b{width:38px;height:38px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:15px}
.flag{justify-self:start;border-radius:999px;padding:2px 8px;font-size:11.5px;font-weight:700}
.chip{background:#ffd0dc;color:#7a1f35;border-radius:999px;padding:2px 8px;font-size:11.5px;font-weight:600}
.link{color:#1c3fd6;font-weight:600;font-size:13px}
.ta{border:1px solid #cfd6e4;border-radius:9px;padding:8px 10px;font-size:12px;line-height:1.5;color:#0b0d12;white-space:pre-line}
.site{display:grid;gap:4px}
.site .r{display:flex;align-items:center;gap:6px;font-size:12.5px}
.dot{width:7px;height:7px;border-radius:9px}
.mode{border-radius:999px;padding:1px 7px;font-size:11px;font-weight:700;background:#eef1f6;color:#5d6577}
.mode.auto{background:#eaf0ff;color:#1c3fd6}
.n{color:#5d6577;min-width:38px;text-align:right;font-variant-numeric:tabular-nums}
.bar{height:4px;border-radius:4px;background:#eef1f6}.bar i{display:block;height:4px;border-radius:4px;background:#2f5bff}
.note{margin:0;font-size:11.5px;color:#5d6577;line-height:1.45}
/* screenshot frame */
.shot{width:1280px;height:800px;background:#eaf0ff;display:grid;grid-template-columns:520px 1fr;align-items:center;gap:40px;padding:0 80px;overflow:hidden}
.copy{display:grid;gap:22px}
.brand{display:flex;align-items:center;gap:12px;font-weight:800;font-size:20px;letter-spacing:-.02em}
.brand .tile{width:40px;height:40px;border-radius:11px}
h1{margin:0;font-size:52px;line-height:1.05;letter-spacing:-.035em;font-weight:800}
h1 em{font-style:normal;color:#2f5bff}
.sub{margin:0;font-size:21px;line-height:1.5;color:#3a4152;max-width:30ch}
.stage{position:relative;height:800px;display:grid;place-items:center}
.page{position:absolute;inset:70px -40px 70px 20px;background:#fff;border-radius:18px;box-shadow:0 0 0 1px rgba(11,13,18,.06);padding:34px 38px;display:grid;align-content:start;gap:14px}
.page .h{font-weight:800;font-size:22px;letter-spacing:-.02em}
.page .m{color:#5d6577;font-size:14px}
.fld{display:grid;gap:5px}.fld label{font-size:12px;font-weight:600;color:#3a4152}
.fld div{border:1px solid #cfd6e4;border-radius:8px;padding:9px 11px;font-size:13.5px;background:#fff}
.fld.done div{border-color:#9fe0c4;background:#f1fcf6}
.line{height:10px;border-radius:6px;background:#eef1f6}
.pop.big{position:relative;transform:scale(1.32);transform-origin:center}
/* split: the web page on the left of the stage, the popup over its right edge */
.shot.split{grid-template-columns:420px 1fr}
.split .page{inset:96px auto 96px 0;width:470px}
.split .pop.big{position:absolute;right:0;top:50%;transform:translateY(-50%) scale(1.12);transform-origin:right center}
</style>`

const header = (on = true) => `<div class="hd"><span class="tile">${MARK}</span><span class="t">Elite Apply</span><span class="tg" style="background:${on ? '#2f5bff' : '#cfd6e4'}">${on ? 'ON' : 'OFF'}</span></div>`
const tabs = (on) => `<div class="tabs">${[['home', 'Home'], ['job', 'This job'], ['sites', 'Sites']].map(([id, l]) => `<span class="tab${id === on ? ' on' : ''}">${l}</span>`).join('')}</div>`

const POP_HOME = `<div class="pop big">${header()}${tabs('home')}<div class="bd">
<div class="board"><small>NOW</small><span>Applying: Frontend Engineer at Northwind Labs</span><a>Show it</a></div>
<div class="stats">
<div class="stat" style="background:linear-gradient(#f1fcf6,#dbf4e8)"><b>12</b><i style="color:#08734f">Sent today</i></div>
<div class="stat" style="background:linear-gradient(#f5f8ff,#e5ecff)"><b>34</b><i style="color:#1c3fd6">In line</i></div>
<div class="stat" style="background:linear-gradient(#fffbf2,#ffefcc)"><b>3</b><i style="color:#8a5a00">Needs you</i></div>
</div>
<div style="font-size:12px;font-weight:700">What it can do</div>
<ul class="list">
<li><b>Applies from your queue.</b> LinkedIn Easy Apply, Indeed and company sites, in this browser where you’re already signed in.</li>
<li><b>Answers from your profile.</b> Contact details, work history, screening answers. It stops when unsure.</li>
<li><b>Picks the right résumé.</b> The one that fits each job best.</li>
<li><b>Hands over when it should.</b> Sign-ins, CAPTCHAs and legal questions are yours. It never sees passwords.</li>
</ul></div></div>`

const POP_ATS = `<div class="pop big">${header()}${tabs('job')}<div class="bd">
<div class="btn">Autofill this page</div>
<div class="btnl">Check this job</div>
<div class="ats">
<div style="display:flex;align-items:center;gap:10px"><span class="ring" style="background:conic-gradient(#2f5bff 72%,#eaf0ff 0)"><b>72</b></span>
<div style="font-size:12px;line-height:1.4;color:#343b4c"><b style="color:#0b0d12">18 of 25 keywords</b><br>vs “Frontend – Product”<br>Decent fit: a tailored copy helps.</div></div>
<div style="display:grid;gap:3px"><span class="flag" style="background:#fdebe7;color:#a8321e">No visa sponsorship · would be held</span>
<span style="font-size:11.5px;line-height:1.45;color:#3a4152"><mark style="background:#ffd9d1;border-radius:3px;padding:0 2px">We are unable to sponsor work visas for this role.</mark></span></div>
<div style="display:flex;flex-wrap:wrap;gap:4px"><span style="font-size:11px;font-weight:700;color:#b8321f;width:100%">MISSING KEYWORDS</span>
<span class="chip">GraphQL</span><span class="chip">Storybook</span><span class="chip">Accessibility audits</span><span class="chip">Playwright</span></div>
<span class="link">Tailor a copy for this job →</span>
</div>
<div class="btnl">Write a cover letter</div>
</div></div>`

const POP_FILL = `<div class="pop big">${header()}${tabs('job')}<div class="bd">
<div class="btn">Autofill this page</div>
<p class="ok">Filled 14 fields and attached “Frontend – Product”. Review it, then click Submit yourself.</p>
<div class="btnl">Check this job</div>
<div class="btnl">Write a cover letter</div>
<div class="ta">Dear Kestrel Robotics team,

I’m applying for the Frontend Engineer role. At my last company I rebuilt our design system in React and cut page load time by a third…</div>
<div class="btnl">Copy letter</div>
</div></div>`

const site = (label, on, mode, used, cap) => `<div class="site" style="opacity:${on ? 1 : 0.55}"><div class="r"><i class="dot" style="background:${on ? '#0c9f70' : '#cfd6e4'}"></i><b style="flex:1">${label}</b><span class="mode${on && mode === 'auto' ? ' auto' : ''}">${on ? (mode === 'auto' ? 'Auto' : 'Assist') : 'Off'}</span><span class="n">${used}/${cap}</span></div>${on ? `<span class="bar"><i style="width:${Math.min(100, (used / cap) * 100)}%"></i></span>` : ''}</div>`
const POP_SITES = `<div class="pop big">${header()}${tabs('sites')}<div class="bd">
<div style="display:grid;gap:8px">
${site('LinkedIn Easy Apply', true, 'auto', 8, 15)}
${site('Indeed', true, 'assist', 3, 10)}
${site('Greenhouse', true, 'auto', 4, 10)}
${site('Lever', true, 'assist', 1, 10)}
${site('Workday', false, 'assist', 0, 5)}
</div>
<p class="note"><b>Assist</b> fills the form and waits for you to submit. <b>Auto</b> submits when nothing is missing.<br>Runs at 9:00 AM, 1:00 PM, 6:00 PM, not overnight.</p>
<div class="btnl">Change sites and rules</div>
</div></div>`

const FORM_PAGE = `<div class="page">
<div class="h">Frontend Engineer</div><div class="m">Kestrel Robotics · Toronto, ON · Hybrid</div>
<div class="fld done"><label>Full name</label><div>Jordan Lee</div></div>
<div class="fld done"><label>Email</label><div>jordan.lee@example.com</div></div>
<div class="fld done"><label>Years of React experience</label><div>5</div></div>
<div class="fld done"><label>Résumé</label><div>Frontend – Product.pdf</div></div>
<div class="line" style="width:70%"></div><div class="line" style="width:52%"></div>
</div>`
const JOB_PAGE = `<div class="page">
<div class="h">Senior Frontend Engineer</div><div class="m">Northwind Labs · Remote (US)</div>
<div class="line" style="width:92%"></div><div class="line" style="width:86%"></div><div class="line" style="width:74%"></div>
<div class="line" style="width:90%"></div><div class="line" style="width:60%"></div>
<div class="m" style="margin-top:8px;font-weight:600;color:#0b0d12">Requirements</div>
<div class="line" style="width:80%"></div><div class="line" style="width:68%"></div><div class="line" style="width:84%"></div>
</div>`

const shot = (title, sub, stage, split = false) => `<!doctype html><html><head><meta charset="utf-8">${BASE}</head><body><div class="shot${split ? ' split' : ''}">
<div class="copy"><div class="brand"><span class="tile">${MARK}</span>Elite Apply</div><h1>${title}</h1><p class="sub">${sub}</p></div>
<div class="stage">${stage}</div></div></body></html>`

const pages = {
  'screenshot-1': [1280, 800, shot('Applies to jobs <em>while you work.</em>', 'Turn it on and it works through your queue on LinkedIn, Indeed and company career sites, one job at a time.', POP_HOME)],
  'screenshot-2': [1280, 800, shot('Know the fit <em>before you apply.</em>', 'One click scores the job against your résumé, lists missing keywords and flags deal-breakers like no visa sponsorship.', JOB_PAGE + POP_ATS, true)],
  'screenshot-3': [1280, 800, shot('Fill any application <em>in one click.</em>', 'Answers come from your profile, the best résumé is attached, and a cover letter is written only when asked. You press Submit.', FORM_PAGE + POP_FILL, true)],
  'screenshot-4': [1280, 800, shot('You set the sites, <em>pace and limits.</em>', 'Choose Assist or Auto per site, a daily cap for each, and when it runs. Sign-ins and CAPTCHAs always stay with you.', POP_SITES)],
  'promo-small': [440, 280, `<!doctype html><html><head><meta charset="utf-8">${BASE}</head><body>
<div style="width:440px;height:280px;background:#2f5bff;color:#fff;padding:34px 36px;display:grid;align-content:center;gap:16px">
<div style="display:flex;align-items:center;gap:12px"><span class="tile" style="width:48px;height:48px;border-radius:13px;background:#fff"><svg viewBox="0 0 64 64" style="width:70%;height:70%"><path d="M16 6h22l12 12v36a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="#2f5bff"/><path d="M21 48L31 38L41 28" fill="none" stroke="#9fb4ff" stroke-width="5" stroke-linecap="round"/><circle cx="21" cy="48" r="5" fill="#fff"/><circle cx="31" cy="38" r="5" fill="#fff"/><path d="M41 19q1 8 9 9q-8 1-9 9q-1-8-9-9q8-1 9-9z" fill="#fff"/></svg></span>
<span style="font-weight:800;font-size:28px;letter-spacing:-.03em">Elite Apply</span></div>
<div style="font-size:24px;font-weight:700;line-height:1.2;letter-spacing:-.02em">Auto-apply to jobs,<br><span style="color:#c9d6ff">with you in control.</span></div>
</div></body></html>`],
  'promo-marquee': [1400, 560, `<!doctype html><html><head><meta charset="utf-8">${BASE}</head><body>
<div style="width:1400px;height:560px;background:#2f5bff;color:#fff;display:grid;grid-template-columns:1fr 520px;align-items:center;padding:0 90px;overflow:hidden">
<div style="display:grid;gap:24px">
<div style="display:flex;align-items:center;gap:14px"><span class="tile" style="width:56px;height:56px;border-radius:15px;background:#fff"><svg viewBox="0 0 64 64" style="width:70%;height:70%"><path d="M16 6h22l12 12v36a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="#2f5bff"/><path d="M21 48L31 38L41 28" fill="none" stroke="#9fb4ff" stroke-width="5" stroke-linecap="round"/><circle cx="21" cy="48" r="5" fill="#fff"/><circle cx="31" cy="38" r="5" fill="#fff"/><path d="M41 19q1 8 9 9q-8 1-9 9q-1-8-9-9q8-1 9-9z" fill="#fff"/></svg></span>
<span style="font-weight:800;font-size:32px;letter-spacing:-.03em">Elite Apply</span></div>
<div style="font-size:60px;font-weight:800;line-height:1.04;letter-spacing:-.035em">Auto-apply to jobs,<br><span style="color:#c9d6ff">with you in control.</span></div>
<div style="font-size:22px;color:#eaf0ff;max-width:34ch;line-height:1.45">Fills applications on LinkedIn, Indeed and company career sites from your profile.</div>
</div>
<div style="display:grid;place-items:center;transform:scale(.92)">${POP_HOME.replace('pop big', 'pop')}</div>
</div></body></html>`],
}

for (const [name, [w, h, html]] of Object.entries(pages)) {
  const file = join(TMP, `${name}.html`)
  writeFileSync(file, html)
  const png = join(OUT, `${name}.png`)
  const r = spawnSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${w},${h}`, '--virtual-time-budget=4000', `--screenshot=${png}`, pathToFileURL(file).href], { stdio: 'pipe' })
  console.log(r.status === 0 ? `✔ ${name}.png (${w}×${h})` : `✘ ${name}: ${r.stderr}`)
}
