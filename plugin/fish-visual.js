export const fishVisualCss = `
/* The legacy React cover remains available behind ?legacy=1. */
@media(max-width:760px){
  .fish-poster .fish-poster__portrait { top:27%;right:-18%;width:108%;height:76%;opacity:.26; }
  .fish-poster .fish-poster__pop.pop-one { left:auto;width:max-content;max-width:calc(100% - 2rem); }
}
html:has(.poster[data-theme="blue-big-fish"]){
  --navy:#0a2d60;--blue:#0965dd;--ice:#edf7ff;--line:#dceaf5;--dim:#4e6b8a;
  --wide:min(88vw,85rem);--mono:Consolas,"Cascadia Mono","Microsoft YaHei",monospace;
  font:16px/1.55 "Segoe UI",Arial,"Microsoft YaHei",sans-serif;color:var(--navy);background:#f6fbff;
  font-variant-numeric:tabular-nums;scroll-behavior:smooth;scroll-padding-top:1.6rem;
}
body:has(.poster[data-theme="blue-big-fish"]){margin:0}
:where(.poster[data-theme="blue-big-fish"],.evidence-page,.loader--fish) *{box-sizing:border-box;min-width:0;overflow-wrap:anywhere}
:where(.poster[data-theme="blue-big-fish"],.evidence-page) :is(a,button,summary,input):focus-visible{outline:3px solid #1265d6;outline-offset:4px}
.poster[data-theme="blue-big-fish"] :is(a,button,summary){color:inherit;text-decoration:none;cursor:pointer}
.poster[data-theme="blue-big-fish"] button{font:inherit}
.poster[data-theme="blue-big-fish"] :is(svg,img){display:block}
.fish-mast,.fish-actions,.fish-brand,.fish-motion-control,.fish-jump,.fish-status-wrap,.fish-status-wrap .verified,.metrics,.fish-exports{display:flex;align-items:center}
.fish-mast,.fish-brief,.current-route,.evidence-warnings,.delivery-manifest,.evidence-page__frame{width:var(--wide);margin-inline:auto}
.fish-mast{height:4.6rem;gap:1rem;justify-content:space-between}
.fish-brand{gap:.65rem;color:var(--blue)!important}
.fish-brand b{font-size:1.14rem;font-weight:800}
.fish-brand span{font:700 .69rem/1.3 var(--mono);letter-spacing:.08em;border-left:1px solid #a0bccf;padding-left:.8rem;color:var(--dim)}
.fish-actions{gap:1.8rem;font-size:.88rem;font-weight:600}
.fish-motion-control{min-height:44px;gap:.55rem;color:var(--dim);cursor:pointer}
.fish-motion-control[hidden]{display:none}
.fish-motion-control input{appearance:none;width:2.25rem;height:1.3rem;border-radius:1rem;cursor:pointer;background:#7891ac;margin:0}
.fish-motion-control input:checked{background:var(--blue)}
.fish-motion-control input:before{content:"";display:block;width:.94rem;height:.94rem;background:#fff;border-radius:50%;margin:.18rem;transition:transform .18s}
.fish-motion-control input:checked:before{transform:translateX(.94rem)}
.fish-jump,.fish-exports button{min-height:44px;gap:.5rem;padding:.65rem 1.2rem;border-radius:3rem;border:0;background:var(--blue);color:white!important;transition:background .2s}
.fish-jump:hover,.fish-exports button:hover{background:#073f99}
.fish-jump svg{width:17px}
.copy{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(white 0 4.6rem,transparent 4.6rem),linear-gradient(115deg,#f1fbff 6%,#d9f4ff 44%,#8fdbff 80%,#65baff)}
.fish-brief{position:relative;display:grid;grid-template-columns:minmax(0,57fr) minmax(0,43fr);grid-template-areas:'message portrait' 'metrics portrait';align-content:center;min-height:clamp(23rem,29vw,31rem);padding:clamp(2rem,3.6vw,4rem) 0 clamp(5rem,6.6vw,7.2rem);row-gap:clamp(1.3rem,2.3vw,2.6rem)}
.fish-brief__message{grid-area:message;align-self:end;padding-right:5%}
.fish-status-wrap{gap:1rem;flex-wrap:wrap;font-size:.9rem;font-weight:700}
.fish-kind{color:#175393;display:flex;align-items:center;gap:.6rem}
.fish-kind:before{content:"";width:1.45rem;height:.25rem;border-radius:1rem;background:var(--blue)}
.fish-status-wrap .verified{gap:.45rem;padding:.28rem .85rem;background:white;color:var(--navy);border-radius:2rem;font-size:.82rem}
.fish-status-wrap .verified span{width:1.06rem;height:1.06rem;display:grid;place-items:center;background:#08726c;color:white;font:800 .82rem/1 Arial;border-radius:50%}
.fish-status-wrap .verified[data-status=partial] span{background:#ffcb45;color:#432800}
.fish-status-wrap .verified[data-status=failed] span{background:#b4394b}
.fish-brief .title{font:800 clamp(2.9rem,5.3vw,5.25rem)/1.12 "Segoe UI",Arial,"Microsoft YaHei",sans-serif;color:#072d67;letter-spacing:-.052em;margin:.16em 0 .22em}
.fish-brief .title[data-long=true]{font-size:clamp(1.65rem,2.65vw,3rem);letter-spacing:-.015em;line-height:1.22}
.fish-brief .task{margin:0;color:#204d7d;font-size:clamp(1rem,1.23vw,1.3rem);line-height:1.65;max-width:52ch}
.metrics{grid-area:metrics;align-self:start;align-items:stretch;flex-wrap:wrap;row-gap:1rem}
.metrics .metric{position:relative;display:flex;align-items:center;gap:.72rem;padding-inline:clamp(.8rem,1.65vw,2rem);border-left:1px solid #93bedc;transition:color .2s,transform .2s}
.metrics .metric:first-child{padding-left:0;border:none}
.metric b{font:700 clamp(1.5rem,2.45vw,2.5rem)/1.1 "Segoe UI",sans-serif;letter-spacing:-.04em}
.metric small{font-size:.88rem;font-weight:600;color:#365679}
.metric small:after{content:"";display:inline-block;width:.4em;height:.4em;border:solid currentColor;border-width:0 1.5px 1.5px 0;rotate:45deg;vertical-align:.24em;margin-left:.6em;transition:translate .2s}
.metric:is(:focus-visible,[data-fish-active]) small{color:var(--blue)}
.metric[data-metric-state=failed] :is(b,small){color:#99253f}
[data-fish-motion=full] .metric[data-fish-active] small:after{translate:0 3px}
.metrics .metric{min-height:44px}
.metrics .metric:last-child{padding-right:0}
.metrics .metric[data-fish-active]{color:var(--blue)}
.portrait-field{grid-area:portrait;position:relative;align-self:stretch;z-index:1}
.fish-companion{display:block;position:absolute;inset:auto -2% clamp(-5.5rem,calc(4rem - 7.4vw),-2.9rem) 0;max-height:32rem;height:143%}
.fish-companion__body{position:absolute;inset:0;display:block;translate:var(--fish-look-x,0) var(--fish-look-y,0);rotate:var(--fish-look-turn,0deg);transform-origin:55% 85%}
.fish-companion img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%;transition:opacity .24s ease}
.fish-companion .art-response{opacity:0}
.fish-brief[data-fish-attention] .art-response{opacity:1}
.fish-brief[data-fish-attention] .art{opacity:0}
.fish-companion__cue{position:absolute;top:20%;right:65%;width:max-content;max-width:35%;text-wrap:balance;line-height:1.45;background:white;border-radius:1.5rem 1.5rem .28rem 1.5rem;font-weight:600;padding:.78rem 1.1rem;box-shadow:0 6px 18px #126db21a;font-size:.89rem;transition:transform .22s}
[data-fish-motion=full] .fish-brief[data-fish-attention] .fish-companion__cue{transform:translateY(-5px) rotate(-3deg)}
.fish-tide{position:absolute;pointer-events:none;width:104%;left:-2%;height:clamp(6rem,9vw,10rem);bottom:-1px;z-index:2}
.fish-tide path:first-child{fill:#ffffff8c}
.fish-tide path:nth-child(2){fill:#55bafaad}
.fish-tide path:last-child{fill:#fff}
.shoal{position:absolute;inset:0 -6vw 0 50%;z-index:-1;pointer-events:none}
.whale-school,.bubbles{position:absolute;inset:0}
.whale-school svg{position:absolute;fill:#fff9;width:10%;right:4%;top:28%;rotate:-12deg}
.whale-school .whale-two{width:6%;right:12%;top:20%}
.whale-school .whale-three{width:7%;right:84%;top:65%;rotate:12deg}
.whale-eye{fill:#2980c5}.whale-spout{fill:none;stroke:white;stroke-width:2}
.bubbles i{position:absolute;width:1.1rem;aspect-ratio:1;border-radius:50%;border:1px solid white;box-shadow:inset 2px 3px 2px #fff9;background:#fff2}
.bubbles i:nth-child(1){left:20%;top:43%;width:2.1rem}
.bubbles i:nth-child(2){left:17%;top:55%;width:.75rem}
.bubbles i:nth-child(3){left:50%;top:8%}
.bubbles i:nth-child(4){left:85%;top:56%;width:2.7rem}
.bubbles i:nth-child(5){left:83%;top:62%;width:.7rem}
.bubbles i:nth-child(6){left:32%;top:14%;width:.55rem}
.bubbles i:nth-child(n+7){background:#fff;clip-path:polygon(50% 0,63% 37%,100% 50%,63% 63%,50% 100%,37% 63%,0 50%,37% 37%);left:25%;top:62%;width:1.4rem}
.bubbles i:nth-child(8){left:68%;top:15%;width:2rem}
.bubbles i:nth-child(9){left:76%;top:22%;width:.76rem}
.bubbles i:nth-child(10){left:8%;top:39%;width:1.8rem}
.bubbles i:nth-child(11){left:90%;top:42%}
.bubbles i:nth-child(12){left:92%;top:52%;width:.8rem}
.current-route{display:flex;align-items:center;gap:6%;background:white;border-radius:0 0 1.35rem 1.35rem;padding:1rem 2.5% 1.6rem;box-shadow:0 14px 30px #377cb80d}
.current-route header{display:flex;flex-direction:column-reverse;gap:.24rem}
.current-route header b{font-size:1.15rem}
.current-route header small{font-size:.76rem;color:var(--dim)}
.route-nodes{display:flex;align-items:center;flex:1}
.route-nodes span{display:flex;align-items:center;flex:1}
.route-nodes span:last-child{flex:0 0 auto}
.route-nodes span:not(:last-child):after{content:"";flex:1;height:2px;background:repeating-linear-gradient(90deg,#b0d5f4 0 4px,transparent 4px 9px);margin:0 1vw}
.route-nodes a{min-height:44px;min-width:44px;justify-content:center;display:flex;align-items:center;gap:.55rem;font-size:.94rem;font-weight:600}
.route-nodes b{transition:color .18s,background .18s;width:2.1rem;height:2.1rem;display:grid;place-items:center;font:700 .92rem var(--mono);border-radius:50%;background:#e8f5ff;color:#1a61b5}
.route-nodes em{font-style:normal}
.route-nodes :is(a:hover,a[aria-current]) b{background:var(--blue);color:#fff}
.route-nodes :is(a:hover,a[aria-current]) em{color:var(--blue)}
.evidence-warnings{display:flex;gap:1rem;align-items:baseline;padding:1.15rem 0 0;color:var(--dim);font-size:.88rem}
.evidence-warnings[data-review]{background:#fff3da;color:#694513;padding:1rem 1.25rem;margin-top:1.25rem;border-radius:12px}
.evidence-warnings[data-review] b{color:inherit}
.evidence-warnings li+li{margin-top:.4rem}
.evidence-warnings b{color:#125587;flex:none}
.evidence-warnings ul{list-style:none;margin:0;padding:0}
.delivery-manifest{margin-top:1.65rem}
.delivery-manifest>header b,.fish-detail-ledger__head b{letter-spacing:.01em}
.delivery-manifest>header,.manifest-block__head,.manifest-output__meta,.fish-detail-comparison header,.fish-detail-ledger__head,.evidence-page__head{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap}
.delivery-manifest>header b,.fish-detail-ledger__head b,.evidence-page__head h2{font-size:1.52rem;letter-spacing:-.03em;margin:0}
.delivery-manifest>header small,.fish-detail-ledger__head span,.fish-evidence-title small{display:none}
.delivery-manifest>header>span,.manifest-block__head>span{display:flex;gap:.52rem;align-items:center}
.delivery-manifest>header>span{color:var(--dim);font-size:.9rem}
.manifest-grid,.fish-detail-columns,.fish-detail-comparison>div,.evidence-page__grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.4rem;margin-top:1.2rem}
.manifest-grid{grid-template-columns:minmax(0,1fr) minmax(0,1.23fr);gap:0;background:white;border:1px solid #cedff1;border-radius:16px;overflow:hidden}
.manifest-block{padding:1.35rem 1.65rem .85rem}
.manifest-block+.manifest-block{border-left:1px solid #cfe1f1;background:#e9f5ff}
.manifest-block[data-block-state=failed]{background:#fff1f4}
.manifest-block[data-block-state=failed] .manifest-block__head :is(span,svg,small){color:#9f2541}
.manifest-block:target .manifest-block__head>span{color:var(--blue)}
.manifest-block li>a{display:flex;align-items:center;gap:.75rem;max-width:100%}
.manifest-block li>a:before{content:'';width:.45rem;height:.45rem;border:solid var(--blue);border-width:0 2px 2px 0;transform:rotate(-45deg);flex:none}
.manifest-receipt-output summary{width:fit-content;padding:.25rem 0}
.manifest-receipt-output[open] pre{background:var(--navy);color:#f6fbff}
.fish-detail-columns>section,.fish-detail-comparison{padding:0}
.fish-detail-columns>section>h3{padding-bottom:.85rem;border-bottom:1px solid #b4cfe7}
.fish-detail-comparison--empty{padding-top:1.1rem;border-top:1px solid #b4cfe7}
.fish-detail-columns h3,.fish-detail-comparison header b{color:#174b85}
.fish-detail-privacy li{padding:.72rem 0}
.evidence-page__item,.evidence-page__guard{background:white;border:1px solid var(--line);border-radius:14px;padding:1.25rem}
.manifest-output{width:var(--wide);margin:2rem auto 0;background:var(--navy);color:white;padding:1.6rem 1.9rem;border-radius:16px}
.manifest-block__head{font-weight:700;font-size:1.08rem;border-bottom:1px solid var(--line);padding-bottom:1rem}
.manifest-block__head svg{color:var(--blue)}
.manifest-block__head small,.manifest-output small,.fish-more,.fish-detail-empty,.fish-detail-file small,.fish-detail-comparison small,.fish-detail-comparison p,.evidence-page__head>span{font-size:.83rem;color:var(--dim);font-weight:500}
.manifest-block ul,.fish-detail-privacy,.evidence-page__guard-list{list-style:none;margin:0;padding:0}
.manifest-block li,.fish-detail-privacy li,.fish-detail-file summary{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.4rem 1rem;padding:1rem 0;font-size:.93rem;font-weight:600}
.manifest-block li+li,.fish-detail-privacy li+li,.fish-detail-file+.fish-detail-file{border-top:1px dashed var(--line)}
.manifest-block li>a,.manifest-block li[data-status]>span,.fish-detail-file summary>span{font:600 .94rem var(--mono)}
.manifest-block li>a:hover,.fish-detail-file summary:hover{color:var(--blue);text-decoration:underline!important}
.manifest-block li>b,.fish-detail-file b{font:600 .84rem var(--mono);color:var(--blue)}
.manifest-block li[data-status=passed]>b{color:#09766b}
.manifest-block li[data-status=failed]>b{color:#ae3645}
.manifest-empty small,.evidence-page__guard-empty>*{display:block;margin-top:.4rem;font-weight:400;color:var(--dim)}
.manifest-receipt-output{width:100%;font-size:.83rem;color:var(--blue)}
.manifest-receipt-output pre,.fish-detail-diff{white-space:pre-wrap;max-height:22rem;overflow:auto;background:#eff7ff;color:var(--navy);font: .85rem/1.75 var(--mono);padding:1rem;border-radius:.8rem}
.manifest-scope{display:flex;gap:1rem;color:var(--dim);align-items:baseline;padding:1.4rem 0;font-size:.85rem}
.manifest-scope small{font-size:inherit;flex:none;font-weight:700}
.manifest-scope div,.fish-exports,.manifest-output__label{display:flex;align-items:center;gap:.6rem 1.5rem;flex-wrap:wrap}
.manifest-scope span:before{content:"";display:inline-block;width:.36rem;height:.36rem;border-radius:50%;background:#4694e9;margin:0 .45rem .14rem 0}
.manifest-output__label span,.fish-detail-columns h3,.fish-detail-comparison header b{font-size:1.08rem;font-weight:700;margin:0}
.manifest-output__path,.fish-detail-overview{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:1.15rem 0 0;gap:1.2rem}
.manifest-output__empty{grid-column:1/-1}
.manifest-output__path,.fish-detail-overview{padding-block:1.12rem;border-block:1px solid #b4cfe7}
.manifest-output__path{border-color:#ffffff38}
.manifest-output__path span+span,.fish-detail-overview div+div{padding-left:1.25rem;border-left:1px solid #b4cfe7}
.manifest-output__path span+span{border-color:#ffffff38}
.manifest-output .manifest-output__path i,.manifest-output small{color:#badaff}
.manifest-output .manifest-output__label span{font-size:1.3rem}
.manifest-output .fish-exports button:first-child{background:#a4e3ff;color:#07356d!important}
.manifest-output .fish-exports button:first-child:hover{background:white}
.manifest-output .fish-exports button:not(:first-child){background:transparent;border:1px solid #81afd9;color:white!important}
.manifest-output .fish-exports button:not(:first-child):hover{background:#184680}
.manifest-output__path i,.fish-detail-overview dt{font:500 .85rem/1.6 "Segoe UI","Microsoft YaHei",sans-serif;color:var(--dim)}
.manifest-output__path strong{display:block;font: .88rem/1.65 var(--mono);user-select:all}
.fish-exports{gap:.55rem;margin-top:1.2rem;font-size:.88rem}
.fish-exports button{display:flex;align-items:center}
.fish-detail-ledger{margin-top:1.5rem}
.fish-detail-columns{column-gap:clamp(1.2rem,4vw,4rem)}
.fish-detail-columns{align-items:start;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)}
.fish-detail-columns>section:first-child{grid-row:span 2}
.fish-detail-file summary{min-height:48px}
.fish-detail-file[open] summary{color:var(--blue)}
.fish-detail-file .fish-detail-diff{background:#e6f3ff;margin:0 0 1rem;line-height:1.8}
.fish-detail-columns .fish-detail-comparison{margin:0}
.fish-detail-columns:has([data-fish-comparison])>section:first-child{grid-row:auto}
.fish-detail-columns [data-fish-comparison]{grid-column:1/-1}
.fish-detail-comparison--empty p{line-height:1.7}
.fish-detail-overview dd{margin:0;font-size:1.3rem;font-weight:700}
.fish-detail-overview i{font-style:normal;margin-left:.7rem;color:var(--dim)}
.fish-detail-file summary:before{content:"+";color:var(--blue)}
.fish-detail-file[open] summary:before{content:"−"}
.fish-detail-file summary span{flex:1}
.fish-detail-comparison{margin-top:1.4rem}
.fish-detail-comparison figure,.fish-detail-comparison p{margin:.6rem 0 0}
.fish-detail-comparison img,.shot img{width:100%;display:block;object-fit:contain}
.fish-detail-comparison img{max-height:24rem}
.fish-evidence-title{display:flex;align-items:center;gap:.8rem}
.fish-evidence-companion{width:6rem;height:5rem;object-fit:contain}
.evidence-page__frame{padding-top:2rem}
.evidence-page__item{margin:0;padding:1rem}
.shot{background:var(--ice);border-radius:.6rem;overflow:hidden}
.shot img{height:clamp(14rem,22vw,28rem)}
.evidence-page__item figcaption{display:flex;flex-wrap:wrap;align-items:center;gap:.7rem;margin-top:.7rem;font-size:.9rem}
.evidence-page__item figcaption button{display:flex;align-items:center;gap:.45rem;margin-left:auto;color:var(--blue);background:none;padding:.55rem .6rem;border:0;font:600 .86rem/1.4 "Segoe UI","Microsoft YaHei",sans-serif;cursor:pointer}
.evidence-page__item figcaption button:hover{background:var(--ice);border-radius:.7rem}
.evidence-page__item figcaption b{color:var(--blue)}
.evidence-page__footer{text-align:center;margin:2.5rem 0;color:var(--dim);font-size:.85rem}
.evidence-page__guard{grid-column:1/-1}
.evidence-page__guard-meta,.evidence-page__guard-list li,.evidence-page__guard-action{display:flex;align-items:baseline;flex-wrap:wrap;gap:.8rem;margin-top:1rem}
.evidence-page__guard :is(small,p){color:var(--dim);font-size:.88rem}
.evidence-page__guard-copy b,.evidence-page__guard-action strong{display:block;font-size:1.07rem}
.evidence-page__guard-list li{border-top:1px solid var(--line);padding-top:1rem}
.evidence-page__guard-empty{margin-top:1rem}

html[data-loader-ready=false]:has(.loader--fish){overflow:hidden;scrollbar-gutter:stable}
.loader--fish{position:fixed;inset:0;z-index:100;background:#e5f7ff;color:#093974;display:grid;place-content:center;justify-items:center;gap:1rem;text-align:center;font:600 16px/1.5 "Segoe UI","Microsoft YaHei",sans-serif;animation:fish-surface 1.45s cubic-bezier(.6,0,.3,1) forwards}
.load-whale svg{width:86px;height:auto;color:#0965dd;animation:fish-breach 1.2s both}
.load-brand strong{display:block;max-width:85vw;text-overflow:ellipsis;white-space:nowrap;overflow:hidden;font-size:clamp(1.85rem,4.4vw,4.8rem);line-height:1.3;letter-spacing:-.05em}
.load-brand small{display:block;color:#396385;font-size:.94rem;margin-top:.5rem}
.load-progress{width:min(52vw,19rem);height:6px;background:#c0e4fa;border-radius:1rem;overflow:hidden;margin-top:1rem}
.load-progress:before{content:"";display:block;height:100%;background:#0965dd;transform-origin:left;animation:fish-fill 1.1s ease-out}
@keyframes fish-breach{0%{transform:translate(-2rem,2rem) rotate(-30deg);opacity:0}45%{transform:translateY(-1rem) rotate(12deg)}}
@keyframes fish-fill{from{transform:scaleX(.02)}}
@keyframes fish-surface{0%,76%{clip-path:ellipse(110% 120% at 50% 0%)}100%{clip-path:ellipse(100% 0 at 50% 0%);visibility:hidden}}
@keyframes fish-lift{50%{transform:translateY(-7px) rotate(-1deg)}}
@keyframes fish-swell{50%{transform:translate(1.5%,5px)}}
@keyframes fish-rise{50%{transform:translate(-6px,-15px);opacity:.55}}
[data-fish-motion=full] .fish-companion__body{animation:fish-lift 5s ease-in-out infinite}
/* Use the portrait's own baseline as a pivot so the sleeves stay at the waterline. */
.fish-companion .art-response{transform-origin:52% 88%}
@keyframes fish-cheer{0%{transform:translateY(5px)}40%{transform:translateY(-9px) rotate(-2deg)}72%{transform:translateY(1px) rotate(1deg)}}
@keyframes fish-listen{0%{transform:rotate(1deg)}55%{transform:rotate(-2.2deg) translateY(-3px)}}
@keyframes fish-check{0%{transform:translateY(6px)}42%{transform:translateY(-3px)}70%{transform:translateY(2px)}}
[data-fish-motion=full] .fish-brief[data-fish-attention] .art-response{animation:var(--fish-reaction,fish-listen) .54s cubic-bezier(.22,.7,.22,1)}
[data-fish-motion=full][data-status=completed]{--fish-reaction:fish-cheer}
[data-fish-motion=full][data-status=failed]{--fish-reaction:fish-check}
[data-fish-motion=full][data-status=failed] .fish-companion__body{animation-duration:8s}
[data-fish-motion=full] .fish-brief[data-fish-attention] .fish-companion__body{animation-play-state:paused}
[data-fish-motion=full] .fish-tide path{animation:fish-swell 8s ease-in-out infinite}
[data-fish-motion=full] .fish-tide path:nth-child(2){animation-delay:-3s;animation-duration:6s}
[data-fish-motion=full] .bubbles i,[data-fish-motion=full] .whale{animation:fish-rise 6s ease-in-out infinite}
[data-fish-motion=full] .bubbles i:nth-child(odd),[data-fish-motion=full] .whale-two{animation-delay:-3s}
[data-fish-motion=full] .metric:hover{transform:translateY(-3px);color:var(--blue)}
[data-fish-motion=quiet] *{transition:none!important}
html:has([data-fish-motion=quiet]){scroll-behavior:auto}
html:has([data-fish-motion=quiet]) .loader--fish{animation-duration:.1s}
html:has([data-fish-motion=quiet]) .loader--fish *{animation:none}
@media(max-width:1100px){
  html:has(.poster[data-theme="blue-big-fish"]){--wide:92vw}
  .metrics .metric{flex-direction:column;align-items:flex-start;gap:.2rem;padding-right:3vw}
  .fish-companion{inset:auto -4% -2.65rem 0;height:131%;max-height:24rem}
  .fish-companion__cue{top:11%;right:51%;max-width:47%;font-size:.82rem}
  .current-route header small{display:none}
  .fish-detail-columns,.evidence-page__grid{gap:.9rem}
  .manifest-block,.manifest-output,.evidence-page__item,.evidence-page__guard{padding:1.15rem}
  .manifest-block__head{gap:.55rem}
}
@media(max-width:760px){
  .fish-mast{height:3.9rem;gap:.5rem}
  .copy{background:linear-gradient(white 0 3.9rem,transparent 3.9rem),linear-gradient(145deg,#f6fcff 20%,#c5efff 66%,#75caff)}
  .fish-brand span,.current-route header,.fish-jump svg{display:none!important}
  .fish-brand{gap:.35rem}
  .fish-brand b{font-size:.94rem}
  .fish-mark{width:2rem}
  .fish-actions{gap:.9rem;font-size:.8rem}
  .fish-motion-control{gap:.3rem}
  .fish-jump{padding:.5rem .85rem}
  .fish-brief{grid-template-columns:36fr 64fr;grid-template-areas:"message message" "metrics portrait";padding:1.6rem 0 4rem;row-gap:1.4rem}
  .fish-status-wrap{gap:.5rem;font-size:.82rem}
  .fish-status-wrap .verified{font-size:.75rem}
  .fish-brief .title{font-size:clamp(2.3rem,11vw,3.4rem)}
  .fish-brief__message{padding:0}
  .fish-brief .task{font-size:.96rem}
  .metrics{flex-direction:column;gap:.75rem}
  .metrics .metric{border:0;padding:0;gap:0}
  .metric small{font-size:.8rem}
  .fish-companion{inset:auto -4% -2.1rem 0;height:127%;max-height:16rem}
  .fish-companion__cue{top:8%;right:7%;font-size:.76rem;padding:.44rem .8rem;max-width:85%;border-radius:1rem 1rem 1rem .22rem}
  .fish-companion__body{top:4%;left:-16%;pointer-events:none}
  .fish-detail-columns>section:first-child{grid-row:auto}
  .fish-tide{height:4.6rem}
  .shoal{inset:34% 0 0 20%}
  .current-route{padding:.35rem .7rem 1rem;border-radius:0 0 1rem 1rem}
  .route-nodes a{flex-direction:column;font-size:.78rem;gap:.15rem}
  .route-nodes span:not(:last-child):after{align-self:flex-start;margin-top:.95rem}
  .route-nodes b{width:1.9rem;height:1.9rem;font-size:.78rem}
  .evidence-warnings,.manifest-scope,.manifest-scope div{gap:.5rem;font-size:.79rem}
  .manifest-grid,.fish-detail-columns,.fish-detail-comparison>div,.evidence-page__grid,.manifest-output__path{grid-template-columns:minmax(0,1fr)}
  .fish-detail-overview{grid-template-columns:1.2fr 1fr .75fr;gap:.55rem}
  .fish-detail-overview div+div{padding-left:.6rem}
  .fish-detail-overview dd{font-size:1rem}
  .manifest-block+.manifest-block{border-left:0;border-top:1px solid #cfe1f1}
  .manifest-output__path span+span{padding:0;border:none}
  .manifest-block__head small{font-size:.79rem}
  .manifest-block,.manifest-block+.manifest-block{padding:1.05rem 1.15rem .65rem}
  .manifest-scope,.evidence-warnings{flex-direction:column;align-items:flex-start}
  .evidence-warnings{gap:.32rem}
  .evidence-warnings:not([data-review]){display:block}
  .evidence-warnings:not([data-review]) :is(ul,li){display:inline}
  .evidence-warnings:not([data-review]) b{margin-right:.62rem}
  .manifest-output__meta{gap:.55rem}
  .fish-detail-overview dt{font-size:.75rem}
  .fish-detail-overview i{margin-left:.35rem}
  .fish-detail-ledger{margin-top:1rem}
  .delivery-manifest>header b,.fish-detail-ledger__head b,.evidence-page__head h2{font-size:1.23rem}
  .fish-exports button{padding:.6rem .82rem}
  .manifest-output,.evidence-page__item{padding:.95rem}
  .evidence-page__guard-meta,.evidence-page__guard-list li,.evidence-page__guard-action{flex-wrap:wrap}
}
@media(max-width:420px){
  .fish-motion-control input{flex-shrink:0}
  .fish-motion-control span,.fish-jump{white-space:nowrap}
  .fish-actions{flex-shrink:0}
  .route-nodes span:not(:last-child):after{margin-inline:.15rem}
  .fish-brand b{font-size:.85rem}
  .fish-mark{width:1.75rem}
  .fish-actions{gap:.7rem}
  .fish-jump{padding:.5rem 1rem}
  .fish-jump .fish-export-extra{display:none}
  .fish-companion{right:-5%}
  .fish-exports{font-size:.8rem}
}
@media(max-width:350px){
  .fish-brand{gap:.24rem}
  .fish-mark{width:1.44rem}
  .fish-actions{gap:.4rem}
  .fish-jump{padding-inline:.55rem}
  .fish-exports{gap:.35rem}
  .fish-exports button{padding-inline:.62rem}
  .fish-detail-overview{gap:.35rem}
  .fish-detail-overview div+div{padding-left:.4rem}
}
@media(prefers-reduced-motion:reduce){
  .loader--fish{animation-duration:.1s}
  .loader--fish *{animation:none}
}
@media print{
  .loader--fish,.fish-actions,.current-route,.fish-exports,.shoal,.fish-tide{display:none}
  .manifest-output{background:white;color:var(--navy)}
  .manifest-output .manifest-output__path i,.manifest-output small{color:var(--dim)}
  .fish-brief{min-height:auto;padding:2rem 0}
  .fish-companion{inset:0;height:100%}
  .manifest-block,.fish-detail-file,.evidence-page__item{break-inside:avoid;box-shadow:none}
  .manifest-receipt-output pre,.fish-detail-diff{max-height:none}
  *{animation:none!important}
}
`;
