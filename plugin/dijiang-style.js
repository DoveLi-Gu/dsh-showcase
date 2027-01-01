export const dijiangConsoleCss = `
:root{color-scheme:light;--paper:#fff;--ink:#191919;--muted:#666;--line:#d9d9d9;--surface:#f2f2f2;--inset:#e6e6e6;--signal:#fffa00;--contour:#191919;--positive:#191919;--negative:#666;--mono:'Cascadia Mono',Consolas,'PingFang SC','Microsoft YaHei',monospace;--space-xs:4px;--space-sm:8px;--space-md:16px;--space-lg:24px;--space-xl:32px;--topbar:64px;--rail:80px}
:root[data-ed-palette=dark]{color-scheme:dark;--paper:#191919;--ink:#fff;--muted:#b3b3b3;--line:#424242;--surface:#252525;--inset:#353535;--contour:#fff;--positive:#fff;--negative:#b3b3b3}
:root[data-ed-accent=cyan]{--signal:#14d0d0}
*{box-sizing:border-box;min-width:0;letter-spacing:0}html{font-size:16px;scroll-behavior:smooth;scroll-padding-top:88px}body{margin:0;background:var(--paper);color:var(--ink);font-family:'Helvetica Neue',Arial,'PingFang SC','Microsoft YaHei',sans-serif;font-variant-numeric:tabular-nums;line-height:1.5}button,input,select{font:inherit}button,a,summary{-webkit-tap-highlight-color:transparent}button{cursor:pointer}button,a,summary,input,select{border-radius:0}button:focus-visible,a:focus-visible,summary:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--ink);outline-offset:4px}a{color:inherit}button{color:inherit}svg{display:block}.lucide{flex:0 0 auto}button{display:inline-flex;align-items:center;justify-content:center;gap:8px}button:active{transform:translateX(1px)}button:hover{background:var(--inset)}[hidden]{display:none!important}
.poster.dijiang-console{width:100%;height:auto;min-height:100svh;padding:var(--topbar) 0 0 var(--rail);background:var(--paper);color:var(--ink);overflow:visible}.ed-shell{width:100%;max-width:1440px;padding:0 56px;margin:auto}.ed-skip{position:fixed;top:-80px;left:16px;z-index:60;background:var(--signal);color:#191919;padding:12px 16px}.ed-skip:focus{top:8px}
.ed-mast{position:fixed;z-index:30;inset:0 0 auto;height:var(--topbar);display:flex;align-items:center;justify-content:space-between;gap:16px;padding:0 24px;background:var(--paper);border-bottom:1px solid var(--line)}.ed-brand{display:flex;align-items:center;gap:16px;text-decoration:none}.ed-brand>b{display:grid;place-items:center;width:40px;height:40px;background:var(--ink);color:var(--paper);font-size:20px;font-weight:900}.ed-brand>span{font-size:14px;font-weight:700}.ed-brand small{display:block;font:10px/1.6 var(--mono);color:var(--muted)}.ed-mast-meta{display:flex;align-items:center;gap:24px;font:11px var(--mono)}.ed-mast-meta>span:last-of-type{border:1px solid var(--line);padding:4px 8px}.ed-settings{position:relative}.ed-settings>summary{width:40px;height:40px;display:grid;place-items:center;cursor:pointer;list-style:none;border:1px solid var(--line)}.ed-settings summary::-webkit-details-marker{display:none}.ed-settings[open]>summary{background:var(--signal);color:#191919;border-color:#191919}.ed-preferences{position:absolute;z-index:40;right:0;top:48px;width:288px;max-width:calc(100vw - 32px);padding:20px;background:var(--paper);border:1px solid var(--ink);box-shadow:6px 6px 0 color-mix(in srgb,var(--ink) 12%,transparent)}.ed-preferences h2{font-size:16px;margin:0 0 16px}.ed-preferences fieldset{border:0;margin:0 0 16px;padding:0}.ed-preferences legend{font-size:12px;margin-bottom:8px;color:var(--muted)}.ed-options{display:flex;gap:0}.ed-options label{flex:1;position:relative}.ed-options input{position:absolute;opacity:0;width:1px;height:1px}.ed-options span{min-height:40px;display:flex;align-items:center;justify-content:center;gap:8px;border:1px solid var(--line);font-size:12px;cursor:pointer}.ed-options input:checked+span{background:var(--ink);color:var(--paper);border-color:var(--ink)}.ed-options input:focus-visible+span{outline:2px solid var(--ink);outline-offset:3px}.ed-swatch{display:block;width:12px;height:12px;border:1px solid #191919}.ed-swatch--yellow{background:#fffa00}.ed-swatch--cyan{background:#14d0d0}.ed-option-row{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:12px;margin-bottom:12px}.ed-option-row input[type=checkbox]{width:18px;height:18px;accent-color:var(--ink)}.ed-option-row select{background:var(--surface);color:var(--ink);border:1px solid var(--line);min-height:36px;padding:4px 8px}.ed-option-row input[type=range]{width:128px;accent-color:var(--ink)}.ed-option-row output{width:3ch;text-align:right}.ed-preferences :disabled{opacity:.45;cursor:not-allowed}
.ed-preferences{max-height:calc(100svh - var(--topbar) - 88px);overflow:auto;overscroll-behavior:contain}
.ed-stages.current-route{position:fixed;z-index:20;inset:var(--topbar) auto 0 0;width:var(--rail);display:flex;flex-direction:column;gap:0;padding:16px 0;background:var(--paper);border-right:1px solid var(--line);overflow-y:auto}.ed-stages a{min-height:72px;flex:0 0 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;text-decoration:none;border-left:4px solid transparent;border-bottom:0;transition:background .15s,color .15s}.ed-stages b{font:18px var(--mono)}.ed-stages span{font-size:12px;font-weight:700;overflow-wrap:anywhere}.ed-stages i{display:none}.ed-stages:after{content:'DSH / DIJIANG';writing-mode:vertical-rl;margin:24px auto 0;font:10px var(--mono);color:var(--muted)}

.ed-workspace{padding:0 0 24px;display:flex;flex-direction:column}.ed-side{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) minmax(0,.8fr);gap:24px;padding:20px 0;border-bottom:1px solid var(--line);margin-bottom:24px}.ed-review header{display:flex;align-items:center;justify-content:space-between;gap:8px}.ed-review h2{font-size:12px;margin:0}.ed-review header>span{font:11px var(--mono)}.ed-review ul{margin:8px 0 0;padding-left:16px}.ed-review p,.ed-review li{font-size:11px;line-height:1.7;color:var(--muted);overflow-wrap:anywhere}.ed-review p{margin:8px 0 0}.ed-meta{display:grid;gap:8px;margin:0;padding-left:24px;border-left:1px solid var(--line);font-size:10px}.ed-meta dt{color:var(--muted)}.ed-meta dd{margin:4px 0 0;font:11px/1.5 var(--mono);overflow-wrap:anywhere}.ed-scope{border-left:1px solid var(--line);padding-left:24px;font-size:11px;color:var(--muted)}.ed-scope p{line-height:1.7;margin:8px 0 0}.ed-main{width:100%}.ed-section{margin:0 0 32px;scroll-margin-top:24px}.ed-section-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;border-bottom:1px solid var(--ink);padding:0 0 12px;margin:0}.ed-section-head h2{display:flex;align-items:center;gap:10px;font-size:16px;line-height:1.3;margin:0;font-weight:700}.ed-section-head h2:before{content:'';width:4px;height:14px;flex:0 0 4px;background:var(--ink)}.ed-section-head>span{font:11px var(--mono);color:var(--muted);text-align:right}.ed-overview dl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:0;border-bottom:1px solid var(--line)}.ed-overview dl>div{padding:16px 24px;border-right:1px solid var(--line)}.ed-overview dl>div:first-child{padding-left:0}.ed-overview dl>div:last-child{border-right:0}.ed-overview dt{font-size:11px;color:var(--muted)}.ed-overview dd{font:22px/1.4 var(--mono);margin:8px 0 0;overflow-wrap:anywhere}.ed-overview .ed-delta{font-size:22px}.ed-delta{display:flex;flex-wrap:wrap;gap:8px;font:12px var(--mono)}.ed-delta b{font-weight:600;color:var(--positive)}.ed-delta i{font-style:normal;color:var(--negative)}
.ed-ledger.delivery-manifest{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:32px;position:static;background:none;border:0;padding:0;margin:0;overflow:visible}.ed-files,.ed-receipts{list-style:none;padding:0;margin:0}.ed-files li{border-bottom:1px solid var(--line)}.ed-files button{display:grid;grid-template-columns:24px minmax(0,1fr) auto;align-items:baseline;gap:8px;width:100%;padding:12px 8px;text-align:left;border:0;background:none}.ed-files button[aria-pressed=true]{background:var(--inset);box-shadow:inset 3px 0 var(--signal)}.ed-files button:hover{background:var(--surface)}.ed-index{font:10px var(--mono);color:var(--muted)}.ed-files code,.ed-receipts code{font:12px/1.6 var(--mono);overflow-wrap:anywhere}.ed-diff-panel{margin-top:16px}.ed-diff-panel header{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:12px;background:var(--ink);color:var(--paper)}.ed-diff-panel h3{font-size:12px;margin:0}.ed-diff-panel header code{font:10px var(--mono);overflow-wrap:anywhere}.ed-diff-code{margin:0;padding:12px;background:var(--surface);border:1px solid var(--line);border-top:0;color:var(--ink);max-height:256px;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;font:12px/1.7 var(--mono)}.ed-diff-line{font:inherit}.ed-diff-line.addition{color:var(--positive)}.ed-diff-line.deletion{color:var(--negative)}.ed-diff-line.hunk{color:var(--ink);background:color-mix(in srgb,var(--signal) 32%,var(--paper))}.ed-diff-missing{margin:0;padding:16px;background:var(--inset);color:var(--muted);font-size:12px}.ed-more{font-size:11px;color:var(--muted);margin:8px 0;overflow-wrap:anywhere}.ed-receipts>li{border-bottom:1px solid var(--line)}.ed-receipts summary{display:grid;grid-template-columns:16px minmax(0,1fr) auto 12px;gap:8px;align-items:center;padding:12px 8px;cursor:pointer;list-style:none}.ed-receipts summary::-webkit-details-marker{display:none}.ed-receipts summary:after{content:'+';font:16px var(--mono)}.ed-receipts details[open]>summary:after{content:'−'}.ed-receipts summary:hover,.ed-receipts details[open]>summary{background:var(--inset)}.ed-receipt-mark{font-size:16px}.ed-receipt-result{font-size:11px;text-align:right}.ed-receipt-result small{display:block;font:11px/1.7 var(--mono);color:var(--muted)}.ed-receipts [data-status=failed] .ed-receipt-result,.ed-receipts [data-status=failed] .ed-receipt-mark{color:var(--negative)}.ed-receipts pre{background:var(--surface);color:var(--ink);margin:0;padding:16px;max-height:240px;overflow:auto;font:12px/1.8 var(--mono);white-space:pre-wrap;overflow-wrap:anywhere}.ed-empty{padding:24px 0}.ed-empty strong{font-size:13px}.ed-empty p{font-size:12px;line-height:1.7;color:var(--muted);max-width:65ch;margin:8px 0 0}
.ed-visual.evidence-page{position:relative;background:none;min-height:0;overflow:visible;padding:0}.ed-captures{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.ed-captures details{align-self:start;border-bottom:1px solid var(--line)}.ed-captures summary{display:flex;align-items:baseline;gap:12px;padding:12px 0;font-size:12px;cursor:pointer;list-style:none;overflow-wrap:anywhere}.ed-captures summary::-webkit-details-marker{display:none}.ed-captures summary>span{font:10px var(--mono);color:var(--muted)}.ed-captures summary:after{content:'+';margin-left:auto}.ed-captures details[open]>summary:after{content:'−'}.ed-captures figure{margin:0}.ed-captures .ed-shot{display:block;height:240px;background:var(--inset);overflow:auto;border:1px solid var(--line)}.ed-captures img{display:block;width:100%;height:100%;object-fit:contain}.ed-captures figcaption{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin:8px 0;font-size:10px;color:var(--muted)}.ed-captures button,.ed-outputs button{min-height:36px;padding:8px 12px;border:1px solid var(--line);background:none;font-size:11px}.ed-captures button:hover,.ed-outputs button:hover{background:var(--inset);border-color:var(--ink)}.ed-visual .evidence-page__guard{display:block;min-height:0;padding:24px 0;border:0;background:none;color:var(--ink)}.ed-visual .evidence-page__guard:before,.ed-visual .evidence-page__guard:after,.ed-visual .evidence-page__guard-meta,.ed-visual .evidence-page__guard-copy>small,.ed-visual .evidence-page__guard-empty,.ed-visual .evidence-page__guard-action{display:none}.ed-visual .evidence-page__guard-copy b{font-size:13px}.ed-visual .evidence-page__guard-copy p{font-size:12px;color:var(--muted);line-height:1.7;margin:8px 0}.ed-visual .evidence-page__guard-list{list-style:none;padding:0;margin:12px 0}.ed-visual .evidence-page__guard-list li{display:flex;flex-wrap:wrap;gap:8px;border-top:1px solid var(--line);padding:8px 0;font-size:11px}.ed-visual .evidence-page__guard-list small{margin-left:auto}
.ed-comparison{margin-top:24px}.ed-comparison h3{font-size:13px;margin:0 0 12px}.ed-comparison-stage{position:relative;width:100%;aspect-ratio:16/7;max-height:420px;overflow:hidden;background:var(--inset);border:1px solid var(--line)}.ed-compare-before,.ed-compare-after{position:absolute;inset:0}.ed-compare-after{clip-path:inset(0 0 0 50%)}.ed-comparison-stage img{display:block;width:100%;height:100%;object-fit:contain}.ed-compare-label{position:absolute;z-index:2;top:12px;left:12px;background:var(--ink);color:var(--paper);padding:4px 8px;font-size:10px}.ed-compare-label--after{left:auto;right:12px;background:var(--signal);color:#191919}.ed-compare-handle{position:absolute;top:0;bottom:0;left:50%;width:2px;background:var(--signal);box-shadow:0 0 0 1px #191919;pointer-events:none}.ed-compare-control{display:flex;align-items:center;gap:12px;font-size:11px;margin-top:12px}.ed-compare-control input{flex:1;accent-color:var(--ink)}.ed-compare-control output{min-width:3ch;text-align:right}
.ed-privacy dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px;margin:0}.ed-privacy dl>div{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid var(--line);font-size:12px}.ed-privacy dt{flex:1;overflow-wrap:anywhere}.ed-privacy dd{flex:0 0 auto;font:16px var(--mono);margin:0}.ed-export-actions{display:flex;flex-wrap:wrap;gap:8px}.ed-outputs dl{margin:0}.ed-outputs dl>div{display:grid;grid-template-columns:112px minmax(0,1fr);gap:16px;border-bottom:1px solid var(--line);padding:12px 0;font-size:12px}.ed-outputs dd{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0}.ed-outputs code{font:12px/1.5 var(--mono);overflow-wrap:anywhere;user-select:all}.ed-outputs dd button{border:0;flex:0 0 40px}.ed-notice{min-height:20px;font-size:12px;margin:8px 0 0}.ed-footer{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;border-top:1px solid var(--ink);padding:16px 0 24px;font:10px/1.6 var(--mono);color:var(--muted)}
.dijiang-console{visibility:visible}@keyframes ed-lateral-reveal{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
.loader.loader--field{--paper:#141414;--ink:#fff;--muted:#b3b3b3;--line:#424242;--inset:#353535;--contour:#fff;position:fixed;z-index:50;inset:0;background:transparent;color:var(--ink);overflow:hidden;animation:dijiang-reference-exit 2.4s step-end both}.field-loader-sheet{position:absolute;inset:0;display:grid;grid-template-rows:auto minmax(0,1fr) auto;padding:24px 48px;background:var(--paper);overflow:hidden;animation:ed-loader-sheet-exit 2.4s step-end both}.field-loader-sheet:before{content:'';position:absolute;inset:0;background-image:radial-gradient(var(--muted) .65px,transparent .65px);background-size:16px 16px;opacity:.15;pointer-events:none}.field-loader-sheet>.ed-contours{width:75%;opacity:.12;z-index:0}.field-loader-mast,.field-loader-center,.field-loader-statusbar{position:relative;z-index:1}.field-loader-mast{display:flex;align-items:center;justify-content:space-between;gap:24px;border-bottom:1px solid var(--line);padding-bottom:16px;font:11px var(--mono)}.field-loader-id{font-weight:700}.field-loader-project{max-width:60%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.field-loader-center{display:grid;grid-template-columns:minmax(0,1fr) minmax(240px,400px);gap:48px;align-items:center;width:min(100%,1200px);margin:auto}.field-loader-copy{min-width:0}.field-loader-kicker{display:block;color:var(--signal);font:12px var(--mono);margin-bottom:24px}.field-loader-copy strong{display:block;font-size:96px;font-weight:900;line-height:.98;overflow-wrap:anywhere;max-width:10ch;animation:ed-lateral-reveal .65s cubic-bezier(.16,1,.3,1) both}.field-loader-copy p{color:var(--muted);font-size:13px;margin:24px 0 0;max-width:60ch;overflow-wrap:anywhere}.field-loader-instrument{width:100%;height:auto;max-height:400px;overflow:visible;fill:none;stroke:var(--ink);stroke-width:1}.field-loader-instrument .instrument-halo,.field-loader-instrument .instrument-ring,.field-loader-instrument .instrument-ticks,.field-loader-instrument .instrument-sweep,.field-loader-instrument .instrument-cross{transform-box:view-box;transform-origin:160px 160px}.instrument-halo{stroke-dasharray:1 8;animation:dijiang-instrument-spin 36s linear infinite}.instrument-ring--outer{stroke-dasharray:220 50 40 40;stroke-width:2;animation:dijiang-instrument-spin 12s linear infinite}.instrument-ring--inner{stroke-dasharray:120 35;animation:dijiang-instrument-spin-reverse 8s linear infinite}.instrument-ring--core{stroke-width:8;stroke-dasharray:50 35;stroke:var(--signal);animation:dijiang-instrument-core-spin 3s linear infinite}.instrument-ticks{stroke-width:1}.instrument-tick--major{stroke-width:3}.instrument-cross{stroke:var(--line);stroke-dasharray:2 5}.instrument-sweep{stroke:var(--signal);stroke-width:2;animation:dijiang-loader-sweep-rotate 3s linear infinite}.instrument-node{fill:var(--signal);stroke:var(--ink)}.instrument-label{fill:var(--ink);stroke:none;text-anchor:middle;font:8px Arial,sans-serif}.field-loader-statusbar{border-top:1px solid var(--line);padding-top:16px}.field-loader-readout{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-bottom:16px}.field-loader-status{font-size:12px}.field-loader-readout>b{font:48px var(--mono);color:var(--signal)}.field-loader-progress{position:relative;display:block;width:100%;height:20px;background:var(--inset);border:1px solid var(--line);overflow:hidden}.field-loader-progress em{position:absolute;inset:0;background:var(--signal);transform:scaleX(0);transform-origin:left}.field-loader-progress:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 39px,#141414 39px 40px);opacity:.2}.field-loader-stages{display:flex;justify-content:space-between;gap:16px;margin-top:12px;font:10px var(--mono);color:var(--muted)}.field-loader-stages b{font-weight:400}.field-loader-topband{position:absolute;z-index:3;top:-8%;left:-25%;width:150%;height:116%;bottom:auto;border:0;background:var(--signal);transform:translateX(-120%) skewX(-14deg);animation:dijiang-yellow-transfer 2.4s cubic-bezier(.65,0,.25,1) both;pointer-events:none}@keyframes dijiang-yellow-transfer{0%,64%{transform:translateX(-120%) skewX(-14deg)}79%{transform:translateX(0) skewX(-14deg)}100%{transform:translateX(120%) skewX(-14deg)}}@keyframes ed-loader-sheet-exit{0%,79%{visibility:visible}79.1%,100%{visibility:hidden}}@keyframes dijiang-reference-exit{0%,99.9%{visibility:visible}100%{visibility:hidden;pointer-events:none}}@keyframes dijiang-instrument-spin{to{transform:rotate(360deg)}}@keyframes dijiang-instrument-spin-reverse{to{transform:rotate(-360deg)}}@keyframes dijiang-instrument-core-spin{to{transform:rotate(360deg)}}@keyframes dijiang-loader-sweep-rotate{to{transform:rotate(360deg)}}
html[data-dijiang-motion=accessible]{scroll-behavior:auto}html[data-dijiang-motion=accessible] .loader.loader--field{animation:dijiang-reference-reduced-exit .15s linear both}html[data-dijiang-motion=accessible] .loader.loader--field *{animation:none!important}html[data-dijiang-motion=accessible] .field-loader-topband{display:none}html[data-dijiang-motion=accessible] .dijiang-console *,html[data-dijiang-motion=accessible] .dijiang-console *::before,html[data-dijiang-motion=accessible] .dijiang-console *::after{animation:none!important;transition:none!important}@keyframes dijiang-reference-reduced-exit{to{opacity:0;visibility:hidden}}
@media(min-width:761px){.ed-captures:has(>details:only-child){grid-template-columns:1fr;max-width:960px}.ed-captures:has(>details:only-child) .ed-shot{height:auto;aspect-ratio:16/10;max-height:480px}.ed-captures:has(>details:nth-child(2):last-child){grid-template-columns:repeat(2,minmax(0,1fr))}}

@media(max-width:1100px){.ed-shell{padding:0 24px}.ed-ledger.delivery-manifest{gap:24px}.ed-receipts summary{grid-template-columns:16px minmax(0,1fr) 12px}.ed-receipt-result{grid-column:2;text-align:left;display:flex;align-items:baseline;gap:8px}.ed-receipts summary:after{grid-column:3;grid-row:1}.ed-side{grid-template-columns:minmax(0,1.4fr) minmax(0,1fr)}.ed-scope{display:none}.field-loader-copy strong{font-size:72px}.field-loader-center{gap:24px}.ed-files .ed-delta{font-size:11px}}
@media(max-width:760px){:root{--topbar:56px;--rail:0px}html{scroll-padding-top:76px}.poster.dijiang-console{padding-bottom:72px}.ed-mast{padding:0 16px}.ed-brand{gap:8px}.ed-brand>b{width:32px;height:32px;font-size:16px}.ed-brand>span{font-size:12px}.ed-brand small{font-size:8px}.ed-mast-meta{gap:8px}.ed-mast-meta>span:first-child{display:none}.ed-mast-meta>span:last-of-type{font-size:9px}.ed-stages.current-route{inset:auto 0 0;width:100%;height:64px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));padding:0;border-right:0;border-top:1px solid var(--ink);background:var(--paper);overflow:visible}.ed-stages a{min-height:0;border-left:0;border-top:3px solid transparent;border-bottom:0;border-right:1px solid var(--line);gap:2px}.ed-stages a[aria-current]{border-top-color:var(--ink)}.ed-stages a:last-child{border-right:0}.ed-stages b{font-size:12px}.ed-stages span{font-size:11px}.ed-stages:after{display:none}.ed-shell{padding:0 16px}.ed-side{gap:16px;padding:16px 0;margin-bottom:24px;grid-template-columns:1fr}.ed-meta{grid-template-columns:1fr 1fr;padding:12px 0 0;border-left:0;border-top:1px solid var(--line)}.ed-review ul{margin-top:4px}.ed-overview dd,.ed-overview .ed-delta{font-size:16px}.ed-overview dl>div{padding:12px 8px 12px 0}.ed-section{margin-bottom:24px}.ed-section-head h2{font-size:15px}.ed-ledger.delivery-manifest{display:block}.ed-captures{grid-template-columns:1fr;gap:16px}.ed-captures .ed-shot{height:256px}.ed-comparison-stage{aspect-ratio:1.2}.ed-captures button,.ed-outputs button{min-height:44px}.ed-privacy dl{grid-template-columns:1fr}.ed-outputs dl>div{grid-template-columns:1fr;gap:4px}.ed-outputs code{font-size:11px}.ed-section-head>span{font-size:10px}.ed-receipts summary{grid-template-columns:16px minmax(0,1fr) 12px}.ed-preferences{right:0}.field-loader-sheet{padding:16px}.field-loader-mast{font-size:9px;gap:12px;padding-bottom:12px}.field-loader-center{grid-template-columns:1fr;gap:16px;padding:24px 0}.field-loader-copy strong{font-size:56px}.field-loader-kicker{font-size:10px;margin-bottom:16px}.field-loader-copy p{font-size:11px;margin-top:16px}.field-loader-instrument{max-height:240px}.field-loader-readout>b{font-size:28px}.field-loader-stages{font-size:9px;gap:8px}.field-loader-status{font-size:11px}.field-loader-project{max-width:45%}}
@media(max-width:760px){.ed-option-row{min-height:44px}.ed-options span{min-height:44px}.ed-settings>summary{width:44px;height:44px}}
@media(max-width:760px) and (max-height:700px){.field-loader-center{grid-template-columns:minmax(0,1fr) 112px;gap:16px}.field-loader-copy strong{font-size:40px}.field-loader-instrument{max-height:112px}.field-loader-copy p{max-height:48px;overflow:hidden}}

@media(min-width:761px) and (max-height:650px){.field-loader-sheet{padding:16px 32px}.field-loader-instrument{max-height:260px}.field-loader-copy strong{font-size:64px}.field-loader-center{grid-template-columns:minmax(0,1fr) 260px}.ed-heading{padding:20px 0}}
@media(prefers-reduced-motion:reduce){html:not([data-dijiang-motion=full]){scroll-behavior:auto}html:not([data-dijiang-motion=full]) *{animation:none!important;transition:none!important}}
.ed-receipt-mark{display:grid;place-items:center;width:16px;height:16px;color:#191919;background:var(--signal);font-size:11px;font-weight:900}.ed-receipts [data-status=failed] .ed-receipt-result{color:var(--ink);font-weight:700}.ed-receipts [data-status=failed] .ed-receipt-mark{color:var(--ink);background:var(--surface);border:1px solid var(--ink)}
@media print{.loader,.ed-mast,.ed-stages,.ed-settings,.ed-skip,.ed-export-actions,.ed-outputs button,.ed-captures button,.ed-contours{display:none!important}body{background:#fff;color:#191919}.poster.dijiang-console{padding:0;min-height:0}.ed-shell{padding:0}.ed-ledger.delivery-manifest{display:block}.ed-diff-panel[hidden]{display:block!important}.ed-diff-code,.ed-receipts pre{max-height:none}.ed-side{display:block}.ed-meta{border:0;padding:0}.ed-comparison{display:none}.ed-captures{grid-template-columns:1fr}*{animation:none!important;transition:none!important}}
`;

export const dijiangRefinementCss = `
.poster.dijiang-console{
  --paper:#e8e8e2;--ink:#101110;--muted:#53595c;--line:#b9bcb9;--surface:#f4f4ee;--inset:#d4d8d5;
  --positive:var(--ink);--negative:var(--muted);--shell:#111518;--signal:#fff500;
}
:root[data-ed-palette=dark] .poster.dijiang-console{
  --paper:#191c1e;--ink:#f5f5f0;--muted:#b6bfbe;--line:#505658;--surface:#303438;--inset:#383d40;
}
:root[data-ed-accent=cyan] .poster.dijiang-console{--signal:#14d0d0}
html[data-loader-ready=false]:has(.loader--field){overflow:hidden;scrollbar-gutter:stable}
.ed-mast,.ed-stages.current-route{background:var(--shell);color:#f6f7f4;border-color:#40464b}
.ed-mast{padding-left:20px}
.ed-brand>b{color:var(--signal);background:none}
.ed-brand small,.ed-mast-meta>span,.ed-stages:after{color:#b6c1cb}
.ed-mast-meta>span:last-of-type,.ed-settings>summary{border-color:#565f66}
.ed-preferences{color:var(--ink)}
.ed-settings>summary{min-width:44px;min-height:44px}
.ed-settings>summary:hover,.ed-brand:hover,.ed-settings>summary:focus-visible{outline:1px solid var(--signal);outline-offset:3px}
.ed-stages.current-route{padding-top:0}
.ed-stages a{min-height:82px;gap:7px;border-color:transparent;color:#c9d0d4}
.ed-stages svg{width:23px;height:23px;stroke-linecap:square;stroke-linejoin:miter}
.ed-stages a:hover,.ed-stages a:focus-visible{background:#2f353b;color:white;outline-offset:-3px;outline-color:var(--signal)}
.ed-stages a[aria-current]{background:var(--signal);color:#141414;border-color:transparent}
.ed-stages a[aria-current] b { color:inherit; }
.ed-stages:after{margin-top:auto;padding-top:30px;letter-spacing:.18em}
.ed-shell{max-width:1680px;padding-inline:clamp(26px,4.6vw,86px)}
.ed-bridge{
  position:relative;isolation:isolate;overflow:hidden;color:#fafbf9;
  background:radial-gradient(ellipse 42% 100% at 73% 47%,#415362a1,transparent 82%),linear-gradient(116deg,#161a20,#1a2129 52%,#0e1318);
}
.ed-bridge:before{
  content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;
  background:radial-gradient(#fff5 .75px,transparent 1px) 0 0/16px 16px;
  mask-image:linear-gradient(90deg,transparent 22%,#0007 55%,#0003);
}
.ed-contours{position:absolute;inset:0 0 0 auto;width:88%;height:100%;--contour:#d8e6f4;z-index:-1;pointer-events:none;opacity:.19;mask-image:linear-gradient(90deg,transparent,#000 60%)}
.ed-heading{display:grid;grid-template-columns:1fr 1fr;gap:2%;align-items:center;min-height:clamp(330px,27vw,460px);padding:24px 0}
.ed-brief{position:relative;z-index:1;padding:1.4rem 0}
.ed-heading-code{display:flex;gap:12px;align-items:center;margin:0;font-size:15px;font-weight:700}
.ed-heading-code:before{content:"";width:8px;height:17px;background:var(--signal);transform:skew(-25deg);box-shadow:5px 0 0 -2px var(--shell),8px 0 0 -2px var(--signal);margin-right:8px}
.ed-heading-code span{color:#b2bbc4;font:12px var(--mono);letter-spacing:.12em}
.ed-heading-code:after{content:"";flex:auto;height:1px;background:linear-gradient(90deg,#ffffff60,transparent)}
.ed-heading h1{font:900 clamp(2.4rem,5.2vw,5.8rem)/1.05 "Helvetica Neue",Arial,'Microsoft YaHei',sans-serif;letter-spacing:-.038em;overflow-wrap:anywhere;margin:.32em 0 .27em;text-wrap:balance}
.ed-heading h1[data-long=true]{font-size:clamp(1.6rem,2.8vw,3rem);letter-spacing:-.015em;line-height:1.22}
.ed-task{font-size:clamp(.95rem,1.2vw,1.25rem);line-height:1.7;color:#d6dde0;max-width:55ch;margin:0;overflow-wrap:anywhere}
.ed-verdict{display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin-top:clamp(24px,2.6vw,40px);font-size:16px}
.ed-verdict>span{display:grid;place-items:center;width:24px;height:24px;font-weight:900;color:#141414;background:#f5f5f0}
.dijiang-console[data-status=partial] .ed-verdict>span{background:var(--signal)}
.dijiang-console[data-status=failed] .ed-verdict>span{background:var(--signal);color:#191919;border:1px solid var(--ink)}
.ed-verdict strong{overflow-wrap:anywhere}
.dijiang-console[data-demo=true] .ed-verdict strong{font-size:.92em}
.ed-verdict small{font:12px/1.35 var(--mono);color:#b5c0c9;padding-left:14px;border-left:1px solid #697078}
.ed-station{--ink:#fff;--paper:#191919;position:relative;isolation:isolate;width:100%;height:clamp(272px,22vw,374px);margin:auto;container-type:inline-size}
.ed-station:before{
  content:"";position:absolute;inset:-40% -50% -65%;z-index:-1;
  background:linear-gradient(90deg,#bddfff27 1px,transparent 1px) center/56px 56px,linear-gradient(#bddfff27 1px,transparent 1px) center/56px 56px;
  transform:perspective(560px) rotateX(60deg);mask-image:radial-gradient(ellipse closest-side,#000 28%,transparent);
}
.ed-links{position:absolute;width:100%;height:100%;overflow:visible;fill:none;stroke:#c4dbeba1;stroke-width:1}
.ed-wire{vector-effect:non-scaling-stroke}
.ed-station:has([href="#ed-changes"]:is(:hover,:focus-visible)) [data-to=changes],
.ed-station:has([href="#ed-tests"]:is(:hover,:focus-visible)) [data-to=tests],
.ed-station:has([href="#ed-captures"]:is(:hover,:focus-visible)) [data-to=captures]{
  stroke:var(--signal);stroke-width:2;animation:ed-relay .36s cubic-bezier(.22,.7,.22,1)
}
.ed-station:has(.ed-node:is(:hover,:focus-visible)) .ed-core>svg{color:var(--signal);transform:translateY(-4px)}
.ed-core>svg{transition:color .18s,transform .24s ease-out}
.ed-node:after{content:"";position:absolute;pointer-events:none;inset:0;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--signal) 21%,transparent));opacity:0}
.ed-node:is(:hover,:focus-visible):after{animation:ed-scan .38s ease-out}
.ed-core{position:absolute;left:50%;top:53%;display:grid;place-items:center;translate:-50% -50%;width:42%;max-width:305px;aspect-ratio:1;pointer-events:none}
.ed-core>svg{width:27%;height:auto;position:absolute;top:27%;color:#fff;filter:drop-shadow(0 6px 10px #0008)}
.ed-platform{
  width:78%;aspect-ratio:1;transform:rotateX(56deg);position:absolute;
  background:radial-gradient(circle,#a1c0d03b,#23313a 52%,#09121a 53% 61%,#424e5b 62% 66%,#0e171e 67%);
  border:1px solid #bfcfdf;border-radius:50%;box-shadow:0 6px 0 #141c23,0 8px 0 #90a8bc,0 24px 0 #1a2229,0 26px 0 #64727c,0 35px 26px #000b;
}
.ed-platform:before,.ed-platform:after,.ed-platform i{content:'';position:absolute;inset:-21%;border-radius:50%;border:1px solid #d6edff7a}
.ed-platform:before{inset:-36%;border-style:dashed;opacity:.55;animation:ed-turn 110s linear infinite}
.ed-platform:after{inset:2%;background:repeating-conic-gradient(#f5f8ff 0 .55deg,transparent .6deg 3deg);mask-image:radial-gradient(closest-side,transparent 89%,#000 90%)}
.ed-platform i:nth-child(2){inset:-13%;border:0;background:repeating-conic-gradient(from 13deg,var(--signal) 0 24deg,transparent 24deg 120deg);mask-image:radial-gradient(closest-side,transparent 95%,#000 96%);animation:ed-turn 34s linear infinite reverse}
.ed-platform i:last-child{inset:16%;border:3px solid #d7ebff85;outline:1px solid #ffffff65;outline-offset:8px}
.ed-node{
  position:absolute;display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:10px;
  background:#0c121ae0;border:1px solid #92a7ba8a;color:#fff;text-decoration:none;padding:9px 13px 9px 10px;
  min-width:24%;max-width:36%;align-items:center;box-shadow:0 7px 14px #0d141947;transition:transform .19s,background .19s;
}
.ed-node i{grid-row:1/3;background:#dfe6ea;color:#121921;display:grid;place-items:center;width:36px;height:36px}
.ed-node span{font-size:12px;line-height:1.35;color:#d4dee7;overflow-wrap:anywhere}
.ed-node b{font:700 21px/1.1 var(--mono);overflow-wrap:anywhere}
.ed-node:nth-of-type(1){left:0;top:24%;translate:0 -50%}
.ed-node:nth-of-type(2){right:1%;top:28%;translate:0 -50%}
.ed-node:nth-of-type(3){left:55%;top:86%;translate:0 -50%}
.ed-node[data-priority] i,.ed-node[data-highlight] i{background:var(--signal)}
.ed-node[data-priority]{border-color:var(--signal)}
.ed-node[data-priority] span{color:var(--signal)}
.ed-node[data-highlight] i{transition:background .18s}
.ed-node:hover,.ed-node:focus-visible{outline:2px solid var(--signal);outline-offset:3px;background:#141a20;transform:translateY(-3px)}
.ed-node:not([data-highlight]):is(:hover,:focus-visible) i{background:#fff}
@keyframes ed-turn{to{rotate:1turn}}
@keyframes ed-relay{from{stroke-dasharray:0 100}to{stroke-dasharray:100 100}}
@keyframes ed-scan{from{clip-path:inset(0 100% 0 0);opacity:1}65%{clip-path:inset(0);opacity:1}to{opacity:0}}
@container(max-width:510px){
  .ed-node{column-gap:6px;padding:6px;max-width:39%}
  .ed-node i{width:28px;height:28px}
  .ed-node svg{width:17px}
  .ed-node span{font-size:11px}
  .ed-node b{font-size:17px}
}
.ed-review h2,.ed-review li,.ed-review p,.ed-meta dd,.ed-scope p{font-size:13px}
.ed-meta dt,.ed-scope,.ed-review header>span,.ed-section-head>span{font-size:12px}
.ed-review h2,.ed-scope>span{font-weight:bold;color:var(--ink)}
.ed-side{margin-bottom:0;align-items:baseline}
.ed-overview dl{grid-template-columns:repeat(4,minmax(0,1fr))}
.ed-overview dl>div{display:flex;align-items:baseline;flex-wrap:wrap;justify-content:space-between;gap:4px 14px}
.ed-overview dt{font-size:13px}
.ed-overview dd,.ed-overview .ed-delta{font:600 17px/1.5 var(--mono);margin:0}
.ed-overview a{text-decoration:none}
.ed-section-head h2{font-size:18px}
.ed-files code,.ed-receipts code,.ed-diff-code,.ed-receipts pre{font-size:13px}
.ed-files button[aria-pressed=true]{background:var(--ink);color:var(--paper);--positive:var(--paper);--negative:var(--paper);box-shadow:inset 5px 0 var(--signal)}
.ed-files button[aria-pressed=true] .ed-index{color:inherit}
.ed-ledger[data-test-state=failed] .ed-files button[aria-pressed=true]{box-shadow:none}
.ed-diff-panel:not([hidden]),.ed-receipts details[open] pre{animation:ed-lateral-reveal .24s ease-out}
.ed-diff-line.hunk{background:var(--inset);font-weight:700}
.ed-receipts [data-status=passed] .ed-receipt-mark{background:var(--ink);color:var(--paper)}
.ed-section:target>.ed-section-head h2:before{background:var(--signal);box-shadow:0 0 0 1px var(--ink)}
.ed-receipts [data-status=failed] .ed-receipt-mark{background:var(--signal);color:#101110}
.ed-captures:has(>details:nth-child(4):last-child){grid-template-columns:repeat(2,minmax(0,1fr))}
.ed-captures:has(>details:nth-child(4):last-child) .ed-shot{height:clamp(240px,23vw,390px)}
.ed-captures figcaption{font-size:12px}
.ed-receipts .ed-receipt-result{font-size:12px}
.ed-receipt-result small{min-width:0}
.ed-overview a:hover{text-decoration:underline}
.ed-diff-code,.ed-receipts pre{tab-size:2}
.ed-preferences{box-shadow:4px 5px 0 #0003}
.ed-review[data-notice=review] header span{background:var(--signal);color:#101110;padding:2px 8px}
.ed-review ul{padding:0;list-style:none}
.ed-review li+li{margin-top:.45rem}
.ed-review li:before{content:'//';font:600 12px var(--mono);margin-right:8px}
.ed-section-head{border-bottom:2px solid var(--ink);padding-bottom:10px}
.ed-section-head h2:before{width:8px;height:8px;flex-basis:8px;transform:rotate(45deg)}
.ed-section-head>span{font-weight:bold;color:var(--ink)}
.ed-section:target>.ed-section-head h2:before{box-shadow:0 0 0 2px var(--ink)}
.ed-ledger[data-test-state=failed] #ed-tests .ed-section-head{background:var(--ink);color:var(--paper);padding:9px 12px}
.ed-ledger[data-test-state=failed] #ed-tests .ed-section-head h2:before{background:var(--signal)}
.ed-ledger[data-test-state=failed] #ed-tests .ed-section-head>span{background:var(--signal);color:#101110;padding:2px 7px}
@media(min-width:761px){
  .ed-ledger[data-test-state=failed] #ed-changes .ed-section-head{padding-top:8px}
}
.ed-receipts summary,.ed-files button{min-height:46px;align-items:center}
.ed-receipts details[open]>summary:after{content:'−'}
.ed-outputs button{font-size:13px;min-height:42px}
.ed-outputs button[data-ed-download]{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.ed-outputs button:hover,.ed-outputs button:focus-visible{background:var(--signal);color:#101110}
.ed-overview dl{border-bottom:1px solid var(--ink)}
@media(min-width:761px) and (max-height:560px){
  .ed-stages a{min-height:calc((100svh - var(--topbar))/5);gap:2px}
  .ed-stages:after{display:none}
}
@media(max-width:760px){
  .ed-captures:has(>details:nth-child(4):last-child){grid-template-columns:1fr}
  .ed-stages a:focus-visible{outline-color:currentColor}
}
.field-loader-sheet{background:radial-gradient(ellipse 48% 68% at 76% 44%,#2d3944,transparent),linear-gradient(120deg,#161a20,#0e1318)}
.field-loader-instrument{filter:drop-shadow(0 0 14px #e4f1ff23)}
.field-loader-kicker{letter-spacing:.06em}
.field-loader-copy strong{letter-spacing:-.035em}
@media(min-width:1101px){
  .ed-meta{grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);gap:14px}
  .ed-side{grid-template-columns:1.5fr 1.3fr 1fr;gap:24px;padding:24px 0}
}
@media(max-width:1100px){
  .ed-shell{padding-inline:24px}
  .ed-heading h1{font-size:5.15vw}
  .ed-overview dl>div{padding:12px 14px}
  .ed-meta{grid-template-columns:1fr 1.7fr;gap:12px}
  .ed-side{grid-template-columns:1.3fr 1fr}
  .ed-scope{display:flex;grid-column:1/-1;gap:12px;align-items:baseline;border:none;padding:0}
  .ed-scope>span{flex-shrink:0}
  .ed-scope p{margin:0}
}
@media(max-width:760px){
  .ed-mast{padding-left:14px}
  .ed-brand>b svg{width:30px}
  .ed-stages.current-route{padding:0 0 env(safe-area-inset-bottom);height:calc(64px + env(safe-area-inset-bottom))}
  .ed-stages a{min-height:0;gap:3px}
  .ed-stages span{font-size:clamp(10px,2.9vw,12px)}
  .ed-stages svg{width:20px;height:20px}
  .ed-shell{padding-inline:5vw}
  .ed-heading{grid-template-columns:minmax(0,1fr);gap:0;padding:0}
  .ed-brief{padding:1.65rem 0 0}
  .ed-heading-code{font-size:.8rem}
  .ed-heading h1{font-size:clamp(2rem,11vw,3.2rem)}
  .ed-verdict{margin-top:15px;font-size:14px}
  .ed-verdict small{font-size:11px}
  .ed-contours{width:100%;mask-image:linear-gradient(transparent,#000 60%)}
  .ed-station{max-width:520px;height:clamp(234px,56vw,285px)}
  .ed-side{margin-bottom:0;gap:14px;grid-template-columns:1fr}
  .ed-scope{display:block;padding:0;border-left:none}
  .ed-scope p{margin-top:3px}
  .ed-overview dl{grid-template-columns:repeat(2,minmax(0,1fr))}
  .ed-overview dl>div{padding:10px 12px 10px 0}
  .ed-overview dl>div:nth-child(even){border-right:0;padding-left:12px;padding-right:0}
  .ed-overview dd,.ed-overview .ed-delta{font-size:14px}
  .ed-outputs header,.ed-export-actions{flex-wrap:wrap}
}
@media print{
  .ed-bridge{color:#111;background:white}
  .ed-station,.ed-bridge:before,.ed-heading-code:after{display:none}
  .ed-heading{display:block;min-height:0;padding:0}
  .ed-brief *{color:#111}
}
`;
