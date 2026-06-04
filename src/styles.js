export const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;500;600;700&family=Sometype+Mono:wght@400;500;600&family=Noto+Sans+Arabic:wght@400;500;700&display=swap');

.ds-root{
  /* Palette — same variable names as before (inline styles depend on them), new tactical-console values */
  --paper:#efe6d2;        /* primary text */
  --sand:#d8c9a4;         /* labels / secondary headings */
  --muted:#b3a888;        /* secondary text (brightened for contrast) */
  --amber:#efa42c;        /* primary signal / CTA */
  --amber-2:#f6bf63;      /* highlight / hover */
  --olive:#9bb05a;        /* accent */
  --ok:#9bb05a;           /* main role / success */
  --sub:#d9a441;          /* substitute role */
  --danger:#e0563f;       /* danger / waitlist */
  --info:#6fb7c4;         /* map lanes */
  --ink:#0b0907;          /* page base / inputs */
  --ink-2:#14110b;        /* raised fills */
  --panel:#1a160e;        /* panels */
  --panel-2:#221c12;      /* table header / raised */
  --steel:#2c2417;        /* toast */
  --line:#2a2417;         /* borders */
  --line-2:#3c3422;       /* stronger borders */
  --line-amber:rgba(239,168,48,.45);
  --font:'Chakra Petch','Noto Sans Arabic',system-ui,sans-serif;
  --font-mono:'Sometype Mono',ui-monospace,'SFMono-Regular',Menlo,monospace;
  --focus:0 0 0 2px var(--ink-2),0 0 0 4px var(--amber);
  --ease:cubic-bezier(.16,1,.3,1);

  color:var(--paper);font-family:var(--font);min-height:100vh;position:relative;overflow-x:hidden;
  background:radial-gradient(120% 80% at 50% -10%, rgba(239,168,48,.10), transparent 58%),
    radial-gradient(80% 60% at 92% 108%, rgba(155,176,90,.06), transparent 60%),
    linear-gradient(180deg,#131009 0%,#0b0907 100%);
}
.ds-root::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.045;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");}
.ds-root *{box-sizing:border-box;}

/* Accessible focus rings (keyboard users) */
.ds-root :where(a,button,input,select,textarea,[tabindex]):focus-visible{outline:none;box-shadow:var(--focus);border-radius:3px;}

.ds-wrap{position:relative;z-index:1;max-width:1180px;margin:0 auto;padding:0 18px 84px;}
.ds-display{font-family:var(--font);letter-spacing:.4px;}
.ds-mono{font-family:var(--font-mono);font-variant-numeric:tabular-nums;letter-spacing:-.01em;}

/* Header */
.ds-top{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 0 16px;border-bottom:1px solid var(--line);margin-bottom:24px;flex-wrap:wrap;}
.ds-brand{display:flex;align-items:center;gap:14px;}
.ds-emblem{width:46px;height:46px;flex:none;display:grid;place-items:center;color:#1a1306;font-weight:700;
  background:linear-gradient(135deg,var(--amber-2),var(--amber));clip-path:polygon(0 0,100% 0,100% 72%,72% 100%,0 100%);
  box-shadow:0 6px 18px rgba(0,0,0,.45);}
.ds-emblem span{font-family:'Chakra Petch';font-weight:700;color:#1a1306;font-size:15px;letter-spacing:.5px;}
.ds-brand h1{font-family:'Chakra Petch';font-weight:700;font-size:20px;margin:0;line-height:1;letter-spacing:.02em;}
.ds-brand p{margin:4px 0 0;font-size:11px;letter-spacing:.14em;color:var(--muted);text-transform:uppercase;}
.ds-right{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
.ds-langs{display:flex;border:1px solid var(--line);border-radius:6px;overflow:hidden;}
.ds-lang{background:none;border:none;border-inline-end:1px solid var(--line);color:var(--muted);cursor:pointer;font-family:var(--font);font-weight:600;font-size:12px;letter-spacing:.04em;padding:6px 10px;transition:.18s var(--ease);}
.ds-lang:last-child{border-inline-end:none;}
.ds-lang:hover{color:var(--paper);}
.ds-lang.on{background:rgba(239,168,48,.16);color:var(--amber-2);}
.ds-badge{font-family:var(--font);font-weight:600;font-size:12px;letter-spacing:.04em;text-transform:uppercase;padding:6px 12px;border:1px solid var(--line);border-radius:999px;background:var(--panel-2);color:var(--sand);display:inline-flex;align-items:center;gap:8px;}
.ds-badge i{width:7px;height:7px;display:inline-block;border-radius:50%;}
.ds-logout{background:none;border:1px solid var(--line);border-radius:6px;color:var(--muted);cursor:pointer;font-family:var(--font);font-weight:600;font-size:12px;letter-spacing:.04em;padding:7px 13px;text-transform:uppercase;transition:.18s var(--ease);}
.ds-logout:hover{color:var(--amber);border-color:var(--line-amber);background:rgba(239,168,48,.08);}

/* Tabs */
.ds-tabs{display:flex;gap:2px;flex-wrap:wrap;margin-bottom:26px;border-bottom:1px solid var(--line);}
.ds-tab{position:relative;background:none;border:none;cursor:pointer;color:var(--muted);padding:13px 16px;font-family:var(--font);font-weight:600;font-size:13.5px;letter-spacing:.05em;text-transform:uppercase;margin-bottom:-1px;transition:color .18s var(--ease);}
.ds-tab:hover{color:var(--sand);}
.ds-tab.on{color:var(--amber-2);}
.ds-tab.on::after{content:"";position:absolute;inset-inline:10px;bottom:-1px;height:2px;background:var(--amber);box-shadow:0 0 12px var(--amber);}

/* Panels */
.ds-panel{background:linear-gradient(180deg,var(--panel),rgba(20,17,11,.7));border:1px solid var(--line);border-radius:10px;padding:22px;margin-bottom:18px;position:relative;overflow:hidden;}
.ds-panel::before{content:"";position:absolute;top:0;inset-inline-start:0;width:32px;height:32px;border-top:2px solid var(--line-amber);border-inline-start:2px solid var(--line-amber);opacity:.5;border-top-left-radius:10px;}
.ds-h2{font-family:'Chakra Petch';font-weight:700;font-size:18px;letter-spacing:.01em;margin:0 0 4px;}
.ds-sub{color:var(--muted);font-size:14px;margin:0 0 16px;line-height:1.55;}

/* Layout */
.ds-grid2{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
@media(max-width:760px){.ds-grid2{grid-template-columns:1fr;}}

/* Forms */
.ds-label{display:block;font-family:var(--font);font-weight:600;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin:0 0 7px;}
.ds-input,.ds-textarea{width:100%;background:var(--ink);border:1px solid var(--line-2);border-radius:6px;color:var(--paper);padding:11px 13px;font-family:var(--font);font-size:15px;outline:none;transition:border-color .18s var(--ease);}
.ds-input.ds-mono{font-family:var(--font-mono);}
.ds-input::placeholder,.ds-textarea::placeholder{color:var(--muted);}
.ds-input:focus,.ds-textarea:focus{border-color:var(--line-amber);}
.ds-textarea{resize:vertical;min-height:76px;line-height:1.45;}
.ds-field{margin-bottom:16px;}

/* Buttons */
.ds-btn{cursor:pointer;font-family:var(--font);font-size:13px;letter-spacing:.04em;text-transform:uppercase;padding:11px 18px;border:1px solid transparent;border-radius:6px;background:linear-gradient(135deg,var(--amber-2),var(--amber));color:#1a1306;font-weight:700;transition:transform .18s var(--ease),background .18s var(--ease),border-color .18s;}
.ds-btn:hover{transform:translateY(-1px);background:linear-gradient(135deg,#f8c873,var(--amber-2));}
.ds-btn:active{transform:translateY(0);}
.ds-btn:disabled{opacity:.4;cursor:not-allowed;transform:none;}
.ds-btn.ghost{background:none;border-color:var(--line);color:var(--sand);}
.ds-btn.ghost:hover{background:rgba(239,168,48,.10);border-color:var(--line-amber);color:var(--amber-2);}
.ds-btn.danger{background:rgba(224,86,63,.12);border-color:rgba(224,86,63,.5);color:var(--danger);}
.ds-btn.danger:hover{background:var(--danger);color:#fff;border-color:var(--danger);}
.ds-btn.sm{padding:6px 11px;font-size:11px;}

/* Team option cards */
.ds-teamopts{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
@media(max-width:600px){.ds-teamopts{grid-template-columns:1fr;}}
.ds-teamcard{cursor:pointer;display:block;width:100%;text-align:start;font:inherit;color:var(--paper);-webkit-appearance:none;appearance:none;border:1px solid var(--line-2);border-radius:8px;background:var(--ink);padding:15px;transition:border-color .18s var(--ease),transform .18s var(--ease);}
.ds-teamcard:hover{border-color:var(--sand);transform:translateY(-2px);}
.ds-teamcard.on{border-color:var(--line-amber);background:rgba(239,168,48,.08);box-shadow:0 6px 20px rgba(0,0,0,.4);}
.ds-teamcard h4{font-family:'Chakra Petch';margin:0 0 8px;font-size:16px;letter-spacing:.3px;}
.ds-teamcard .srv{color:var(--amber-2);font-size:15px;font-weight:600;}
.ds-teamcard .kr{color:var(--muted);font-size:13px;margin-top:3px;}

/* Table */
.ds-tablewrap{overflow-x:auto;border:1px solid var(--line);border-radius:8px;}
table.ds-table{width:100%;border-collapse:collapse;min-width:520px;}
.ds-table th{font-family:var(--font);font-size:11px;letter-spacing:.14em;text-transform:uppercase;text-align:start;color:var(--muted);font-weight:600;padding:11px 14px;background:var(--panel-2);border-bottom:1px solid var(--line-2);}
.ds-table td{padding:12px 14px;border-bottom:1px solid var(--line);font-size:14px;}
.ds-table tr:last-child td{border-bottom:none;}
.ds-table tbody tr{transition:background .18s var(--ease);}
.ds-table tbody tr:hover{background:var(--steel);}
.rank{color:var(--muted);font-family:var(--font-mono);font-variant-numeric:tabular-nums;width:42px;}

/* Role pills */
.pill{font-family:var(--font);font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;font-weight:600;padding:3px 10px;border-radius:999px;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;}
.pill::before{content:"";width:6px;height:6px;border-radius:50%;}
.pill.main{color:var(--ok);background:rgba(155,176,90,.14);}.pill.main::before{background:var(--ok);}
.pill.sub{color:var(--sub);background:rgba(217,164,65,.14);}.pill.sub::before{background:var(--sub);}
.pill.wait{color:var(--danger);background:rgba(224,86,63,.14);}.pill.wait::before{background:var(--danger);}

/* Stat tiles */
.ds-stats{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:18px;}
.ds-stat{flex:1;min-width:130px;border:1px solid var(--line);border-radius:8px;background:var(--ink-2);padding:14px 16px;position:relative;overflow:hidden;}
.ds-stat .n{font-family:var(--font-mono);font-size:30px;font-weight:600;color:var(--amber-2);line-height:1;font-variant-numeric:tabular-nums;}
.ds-stat .l{font-size:11px;color:var(--muted);letter-spacing:.12em;text-transform:uppercase;margin-top:6px;font-weight:600;}

/* Facility cards */
.fac{background:linear-gradient(180deg,var(--panel),rgba(20,17,11,.7));border:1px solid var(--line);border-radius:8px;padding:16px;margin-bottom:14px;position:relative;overflow:hidden;}
.fac::before{content:"";position:absolute;top:0;inset-inline-start:0;width:26px;height:3px;background:var(--olive);}
.fac-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;}
.fac-head h4{font-family:'Chakra Petch';font-size:14.5px;letter-spacing:.3px;margin:0;color:var(--amber-2);}
.fac-unlock{font-family:var(--font);font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);border:1px solid var(--line-2);border-radius:999px;padding:3px 9px;white-space:nowrap;}
.fac-tip{color:var(--muted);font-size:13.5px;margin:0 0 12px;line-height:1.5;}
.chiprow{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;}
.chip{cursor:pointer;font-family:var(--font);font-size:12.5px;-webkit-appearance:none;appearance:none;background:var(--ink-2);border:1px solid var(--line);border-radius:999px;padding:6px 11px;color:var(--sand);transition:border-color .15s var(--ease),background .15s;display:inline-flex;align-items:center;gap:7px;}
.chip:hover{border-color:var(--sand);}
.chip.on{border-color:var(--line-amber);background:rgba(239,168,48,.12);color:var(--amber-2);}
.chip .pw{font-family:var(--font-mono);font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums;}

/* Guidelines: structure grid + timeline + bullets */
.gl-map{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px;margin-top:8px;}
.gl-card{border:1px solid var(--line);border-radius:8px;background:var(--ink-2);padding:14px;}
.gl-card .t{font-family:var(--font);font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--amber);margin-bottom:6px;font-weight:600;}
.gl-card h5{font-family:'Chakra Petch';font-size:14px;margin:0 0 5px;letter-spacing:.2px;}
.gl-card p{margin:0;font-size:13px;color:var(--muted);line-height:1.45;}
.timeline{list-style:none;margin:0;padding:0;}
.timeline li{display:flex;gap:14px;padding:9px 0;border-bottom:1px solid var(--line);}
.timeline li:last-child{border-bottom:none;}
.timeline .tm{font-family:var(--font-mono);color:var(--amber-2);font-weight:600;min-width:64px;font-variant-numeric:tabular-nums;}
.timeline .tx{font-size:14px;line-height:1.45;color:var(--paper);}
.bullets{margin:8px 0 0;padding-inline-start:18px;line-height:1.6;font-size:14px;color:var(--paper);}
.bullets li{margin-bottom:6px;}
.bullets li::marker{color:var(--amber);}

/* Login / management modal (also used by ManagementLogin) */
.ds-login{min-height:100vh;display:grid;place-items:center;padding:24px;}
.ds-loginbox{width:100%;max-width:430px;background:linear-gradient(180deg,var(--panel),var(--ink-2));border:1px solid var(--line-2);border-radius:12px;padding:30px;box-shadow:0 18px 48px rgba(0,0,0,.55);}
.ds-loginbox .tagline{text-align:center;color:var(--muted);font-size:12px;letter-spacing:.12em;text-transform:uppercase;margin:4px 0 22px;}
.tier{border:1px solid var(--line);border-radius:8px;padding:14px 16px;margin-bottom:12px;cursor:pointer;transition:border-color .18s var(--ease),background .18s;}
.tier:hover{border-color:var(--sand);}
.tier.on{border-color:var(--line-amber);background:rgba(239,168,48,.07);}
.tier h4{font-family:'Chakra Petch';margin:0 0 3px;font-size:15px;letter-spacing:.2px;}
.tier p{margin:0;font-size:13px;color:var(--muted);}

/* Utility / misc */
.err{color:var(--danger);font-size:13.5px;margin:4px 0 0;min-height:18px;}
.note{font-size:12.5px;color:var(--muted);border-inline-start:2px solid var(--line-2);padding-inline-start:12px;margin-top:6px;line-height:1.5;}
.empty{color:var(--muted);text-align:center;padding:36px 10px;font-size:14.5px;}
.flexbtns{display:flex;gap:10px;flex-wrap:wrap;align-items:center;}
.divider{height:1px;background:var(--line);margin:22px 0;}
.toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);z-index:60;background:var(--steel);border:1px solid var(--line-amber);border-radius:8px;color:var(--paper);padding:12px 20px;font-family:var(--font);font-size:13px;letter-spacing:.02em;box-shadow:0 10px 30px rgba(0,0,0,.5);}
.save-status{font-family:var(--font);font-size:11px;letter-spacing:.08em;padding:5px 11px;border:1px solid var(--line);border-radius:999px;color:var(--muted);display:inline-flex;align-items:center;gap:7px;}
.save-status.saving{color:var(--amber);border-color:var(--line-amber);}
.save-status.ok{color:var(--ok);border-color:rgba(155,176,90,.5);}
.save-status.err{color:var(--danger);border-color:rgba(224,86,63,.5);}

/* Map */
.ds-map{width:100%;height:auto;display:block;border:1px solid var(--line);border-radius:10px;background:radial-gradient(120% 90% at 50% 42%,#1b1810 0%,#0c0b07 100%);}
.maplegend{display:flex;gap:16px;flex-wrap:wrap;margin-top:12px;font-size:13px;color:var(--muted);}
.maplegend span{display:inline-flex;align-items:center;gap:7px;}
.maplegend i{width:13px;height:13px;border:1.5px solid;border-radius:3px;display:inline-block;}

/* ── Phase 3a: motion & loading ── */
.ds-view{animation:ds-rise .28s var(--ease) both;}
@keyframes ds-rise{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:none;}}

.ds-btn:active:not(:disabled){transform:scale(.98);}

.save-status::before{content:"";width:7px;height:7px;border-radius:50%;background:currentColor;flex:none;}
.save-status.saving::before{animation:ds-pulse 1s var(--ease) infinite;}
@keyframes ds-pulse{0%,100%{opacity:1;}50%{opacity:.25;}}

.sk{position:relative;overflow:hidden;background:var(--ink-2);border-radius:4px;}
.sk::after{content:"";position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,rgba(239,230,210,.07),transparent);animation:ds-shimmer 1.4s infinite;}
@keyframes ds-shimmer{100%{transform:translateX(100%);}}
.sk-title{height:20px;width:40%;margin-bottom:16px;}
.sk-line{height:12px;width:100%;margin-bottom:10px;}
.sk-num{height:30px;width:55%;}
.sk-row{height:40px;width:100%;margin-bottom:10px;border-radius:6px;}

/* Respect reduced motion */
@media (prefers-reduced-motion: reduce){
  .ds-root *,.ds-root *::before,.ds-root *::after{transition-duration:.001ms !important;animation-duration:.001ms !important;}
}
`
