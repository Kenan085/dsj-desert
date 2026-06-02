export const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Rajdhani:wght@500;600;700&family=Noto+Sans+KR:wght@400;600;700&display=swap');
.ds-root{
  --sand:#e3b873;--amber:#e0922f;--amber-2:#f0b454;--olive:#8b8f43;
  --ink:#11110c;--ink-2:#1a1a12;--panel:#1f1e16;--panel-2:#26251a;
  --line:#403c28;--line-2:#564f33;--paper:#efe3c8;--muted:#a39c80;
  --danger:#cf4a32;--ok:#7fa84a;--steel:#3a4030;
  color:var(--paper);font-family:'Rajdhani','Noto Sans KR',sans-serif;min-height:100vh;position:relative;overflow-x:hidden;
  background:radial-gradient(120% 90% at 50% -10%,#2c2716 0%,rgba(44,39,22,0) 55%),
    radial-gradient(80% 60% at 100% 100%,#241f12 0%,rgba(36,31,18,0) 60%),
    linear-gradient(180deg,#13120c 0%,#0c0b07 100%);
}
.ds-root::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.05;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");}
.ds-root *{box-sizing:border-box;}
.ds-wrap{position:relative;z-index:1;max-width:1180px;margin:0 auto;padding:0 18px 80px;}
.ds-display{font-family:'Chakra Petch','Noto Sans KR',sans-serif;letter-spacing:.5px;}
.ds-mono{font-variant-numeric:tabular-nums;}
.ds-top{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px 0 16px;border-bottom:1px solid var(--line);margin-bottom:22px;flex-wrap:wrap;}
.ds-brand{display:flex;align-items:center;gap:14px;}
.ds-emblem{width:46px;height:46px;flex:none;display:grid;place-items:center;border:2px solid var(--amber);transform:rotate(45deg);background:rgba(224,146,47,.08);}
.ds-emblem span{transform:rotate(-45deg);font-family:'Chakra Petch';font-weight:700;color:var(--amber-2);font-size:20px;}
.ds-brand h1{font-family:'Chakra Petch';font-weight:700;font-size:21px;margin:0;line-height:1;text-transform:uppercase;}
.ds-brand p{margin:3px 0 0;font-size:12.5px;letter-spacing:2.5px;color:var(--amber);text-transform:uppercase;}
.ds-right{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
.ds-langs{display:flex;gap:3px;}
.ds-lang{background:none;border:1px solid var(--line-2);color:var(--muted);cursor:pointer;font-family:'Chakra Petch','Noto Sans KR';font-size:11px;letter-spacing:.5px;padding:6px 9px;transition:.15s;}
.ds-lang:hover{color:var(--paper);}
.ds-lang.on{background:var(--amber);border-color:var(--amber);color:#1a1306;}
.ds-badge{font-family:'Chakra Petch','Noto Sans KR';font-size:11px;letter-spacing:1px;text-transform:uppercase;padding:6px 12px;border:1px solid var(--line-2);color:var(--sand);display:inline-flex;align-items:center;gap:8px;}
.ds-badge i{width:7px;height:7px;display:inline-block;border-radius:50%;}
.ds-logout{background:none;border:1px solid var(--line-2);color:var(--muted);cursor:pointer;font-family:'Chakra Petch','Noto Sans KR';font-size:11px;letter-spacing:1px;padding:7px 12px;text-transform:uppercase;transition:.15s;}
.ds-logout:hover{color:var(--paper);border-color:var(--amber);}
.ds-tabs{display:flex;gap:2px;flex-wrap:wrap;margin-bottom:24px;border-bottom:1px solid var(--line);}
.ds-tab{background:none;border:none;cursor:pointer;color:var(--muted);padding:11px 18px;font-family:'Chakra Petch','Noto Sans KR';font-size:13.5px;letter-spacing:.5px;text-transform:uppercase;border-bottom:2px solid transparent;margin-bottom:-1px;transition:.15s;}
.ds-tab:hover{color:var(--paper);}
.ds-tab.on{color:var(--amber-2);border-bottom-color:var(--amber);}
.ds-panel{background:linear-gradient(180deg,var(--panel),var(--ink-2));border:1px solid var(--line);padding:22px;margin-bottom:18px;position:relative;}
.ds-panel::after{content:"";position:absolute;top:0;left:0;width:34px;height:3px;background:var(--amber);}
.ds-h2{font-family:'Chakra Petch','Noto Sans KR';font-weight:700;font-size:17px;letter-spacing:.3px;margin:0 0 4px;text-transform:uppercase;}
.ds-sub{color:var(--muted);font-size:14px;margin:0 0 16px;line-height:1.5;}
.ds-grid2{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
@media(max-width:760px){.ds-grid2{grid-template-columns:1fr;}}
.ds-label{display:block;font-family:'Chakra Petch','Noto Sans KR';font-size:11.5px;letter-spacing:1px;text-transform:uppercase;color:var(--sand);margin:0 0 7px;}
.ds-input,.ds-textarea{width:100%;background:var(--ink);border:1px solid var(--line-2);color:var(--paper);padding:11px 13px;font-family:'Rajdhani','Noto Sans KR',sans-serif;font-size:16px;outline:none;transition:.15s;}
.ds-input:focus,.ds-textarea:focus{border-color:var(--amber);background:#161510;}
.ds-textarea{resize:vertical;min-height:74px;line-height:1.4;}
.ds-field{margin-bottom:16px;}
.ds-btn{cursor:pointer;font-family:'Chakra Petch','Noto Sans KR';font-size:13px;letter-spacing:.5px;text-transform:uppercase;padding:11px 18px;border:1px solid var(--amber);background:var(--amber);color:#1a1306;font-weight:700;transition:.15s;}
.ds-btn:hover{background:var(--amber-2);border-color:var(--amber-2);}
.ds-btn:disabled{opacity:.4;cursor:not-allowed;}
.ds-btn.ghost{background:none;color:var(--sand);}
.ds-btn.ghost:hover{background:rgba(224,146,47,.12);color:var(--amber-2);}
.ds-btn.danger{background:none;border-color:var(--danger);color:var(--danger);}
.ds-btn.danger:hover{background:var(--danger);color:#fff;}
.ds-btn.sm{padding:6px 11px;font-size:11px;}
.ds-teamopts{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
@media(max-width:600px){.ds-teamopts{grid-template-columns:1fr;}}
.ds-teamcard{cursor:pointer;border:1px solid var(--line-2);background:var(--ink);padding:15px;transition:.15s;}
.ds-teamcard:hover{border-color:var(--sand);}
.ds-teamcard.on{border-color:var(--amber);background:rgba(224,146,47,.09);}
.ds-teamcard h4{font-family:'Chakra Petch','Noto Sans KR';margin:0 0 8px;font-size:16px;text-transform:uppercase;letter-spacing:.5px;}
.ds-teamcard .srv{color:var(--amber-2);font-size:15px;font-weight:600;}
.ds-teamcard .kr{color:var(--muted);font-size:13.5px;margin-top:3px;}
.ds-tablewrap{overflow-x:auto;border:1px solid var(--line);}
table.ds-table{width:100%;border-collapse:collapse;min-width:520px;}
.ds-table th{font-family:'Chakra Petch','Noto Sans KR';font-size:11px;letter-spacing:.5px;text-transform:uppercase;text-align:left;color:var(--sand);padding:11px 13px;background:var(--panel-2);border-bottom:1px solid var(--line-2);}
.ds-table td{padding:10px 13px;border-bottom:1px solid var(--line);font-size:15px;}
.ds-table tr:last-child td{border-bottom:none;}
.ds-table tbody tr:hover{background:rgba(224,146,47,.05);}
.rank{color:var(--muted);font-variant-numeric:tabular-nums;width:38px;}
.pill{font-family:'Chakra Petch','Noto Sans KR';font-size:10.5px;letter-spacing:.5px;text-transform:uppercase;padding:3px 9px;border:1px solid;display:inline-block;white-space:nowrap;}
.pill.main{color:var(--ok);border-color:var(--ok);background:rgba(127,168,74,.1);}
.pill.sub{color:var(--amber-2);border-color:var(--amber);background:rgba(224,146,47,.1);}
.pill.wait{color:var(--muted);border-color:var(--line-2);}
.ds-stats{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:18px;}
.ds-stat{flex:1;min-width:130px;border:1px solid var(--line);background:var(--ink-2);padding:13px 15px;}
.ds-stat .n{font-family:'Chakra Petch';font-size:24px;color:var(--amber-2);line-height:1;}
.ds-stat .l{font-size:12.5px;color:var(--muted);letter-spacing:.5px;text-transform:uppercase;margin-top:3px;}
.fac{background:linear-gradient(180deg,var(--panel),var(--ink-2));border:1px solid var(--line);padding:16px;margin-bottom:14px;position:relative;}
.fac::after{content:"";position:absolute;top:0;left:0;width:24px;height:3px;background:var(--olive);}
.fac-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px;}
.fac-head h4{font-family:'Chakra Petch','Noto Sans KR';font-size:14.5px;text-transform:uppercase;letter-spacing:.3px;margin:0;color:var(--amber-2);}
.fac-unlock{font-family:'Chakra Petch','Noto Sans KR';font-size:10.5px;letter-spacing:.5px;text-transform:uppercase;color:var(--muted);border:1px solid var(--line-2);padding:3px 8px;}
.fac-tip{color:var(--muted);font-size:13.5px;margin:0 0 12px;line-height:1.4;}
.chiprow{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:10px;}
.chip{cursor:pointer;border:1px solid var(--line-2);color:var(--muted);font-size:12.5px;padding:5px 10px;transition:.15s;display:inline-flex;gap:7px;align-items:center;}
.chip:hover{border-color:var(--sand);}
.chip.on{border-color:var(--amber);color:var(--amber-2);background:rgba(224,146,47,.12);}
.chip .pw{font-size:11px;color:var(--muted);}
.chip.on .pw{color:var(--amber);}
.gl-map{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;margin-top:8px;}
.gl-card{border:1px solid var(--line);background:var(--ink-2);padding:14px;}
.gl-card h5{font-family:'Chakra Petch','Noto Sans KR';margin:0 0 6px;font-size:14px;color:var(--amber-2);text-transform:uppercase;letter-spacing:.3px;}
.gl-card .t{font-family:'Chakra Petch','Noto Sans KR';font-size:11px;color:var(--sand);letter-spacing:.5px;margin-bottom:6px;}
.gl-card p{margin:0;font-size:13.5px;color:var(--muted);line-height:1.45;}
.timeline{list-style:none;padding:0;margin:8px 0 0;}
.timeline li{display:flex;gap:14px;padding:10px 0;border-bottom:1px solid var(--line);}
.timeline li:last-child{border-bottom:none;}
.timeline .tm{font-family:'Chakra Petch';color:var(--amber-2);font-weight:700;min-width:64px;font-variant-numeric:tabular-nums;}
.timeline .tx{font-size:14.5px;line-height:1.45;}
.bullets{margin:8px 0 0;padding-left:18px;line-height:1.6;font-size:14.5px;}
.bullets li{margin-bottom:5px;}
.ds-login{min-height:100vh;display:grid;place-items:center;padding:24px;}
.ds-loginbox{width:100%;max-width:430px;background:linear-gradient(180deg,var(--panel),var(--ink-2));border:1px solid var(--line-2);padding:30px;}
.ds-loginbox .tagline{text-align:center;color:var(--muted);font-size:13.5px;margin:2px 0 22px;letter-spacing:.5px;}
.tier{border:1px solid var(--line);padding:14px 16px;margin-bottom:12px;cursor:pointer;transition:.15s;}
.tier:hover{border-color:var(--sand);}
.tier.on{border-color:var(--amber);background:rgba(224,146,47,.07);}
.tier h4{font-family:'Chakra Petch','Noto Sans KR';margin:0 0 3px;font-size:15px;text-transform:uppercase;letter-spacing:.3px;}
.tier p{margin:0;font-size:13px;color:var(--muted);}
.err{color:var(--danger);font-size:13.5px;margin:4px 0 0;min-height:18px;}
.note{font-size:12.5px;color:var(--muted);border-left:2px solid var(--line-2);padding-left:12px;margin-top:6px;line-height:1.5;}
.empty{color:var(--muted);text-align:center;padding:34px 10px;font-size:14.5px;}
.flexbtns{display:flex;gap:10px;flex-wrap:wrap;align-items:center;}
.divider{height:1px;background:var(--line);margin:22px 0;}
.toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);z-index:50;background:var(--steel);border:1px solid var(--amber);color:var(--paper);padding:12px 20px;font-family:'Chakra Petch','Noto Sans KR';font-size:13px;letter-spacing:.3px;}
.save-status{font-family:'Chakra Petch';font-size:11px;letter-spacing:1px;padding:5px 10px;border:1px solid var(--line-2);color:var(--muted);}
.save-status.saving{color:var(--amber);border-color:var(--amber);}
.save-status.ok{color:var(--ok);border-color:var(--ok);}
.save-status.err{color:var(--danger);border-color:var(--danger);}
.ds-map{width:100%;height:auto;display:block;border:1px solid var(--line);background:radial-gradient(120% 90% at 50% 40%,#1b1810 0%,#0d0c07 100%);}
.maplegend{display:flex;gap:16px;flex-wrap:wrap;margin-top:12px;font-size:13px;color:var(--muted);}
.maplegend span{display:inline-flex;align-items:center;gap:7px;}
.maplegend i{width:13px;height:13px;border:1.5px solid;display:inline-block;}
`
