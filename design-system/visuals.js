// שלושת הסיפורים המונפשים. כל סצנה מצוירת על לוח של 460x460 ומתכווננת לרוחב שלה.
// כל התנועות בסצנה באותו אורך (T), ולכן הן תמיד מסונכרנות. הזמנים בטבלאות הם בשניות.
(() => {
const css = [], E = 'cubic-bezier(.4,0,.2,1)', OUT = 'cubic-bezier(.16,1,.3,1)', POP = 'cubic-bezier(.34,1.56,.64,1)';
let id = 0;
const scene = T => (steps, extra = '') => { // מחזיר style עם תנועה. צעד = [שנייה, סגנון, קצב עד הצעד הבא]
  const n = 'v' + (++id), s = steps.slice();
  if (s[0][0] > 0) s.unshift([0, s[0][1]]);
  if (s.at(-1)[0] < T) s.push([T, s.at(-1)[1]]);
  css.push(`@keyframes ${n}{${s.map(([t, c, e]) => `${+(t / T * 100).toFixed(3)}%{${c};animation-timing-function:${e || E}}`).join('')}}`);
  return `style="animation-name:${n};animation-duration:${T}s;${extra}"`;
};
const at = (x, y, w, h) => `left:${x}px;top:${y}px;width:${w}px${h ? `;height:${h}px` : ''}`;
const bar = (w, h = 8) => `<i class="v-bar" style="width:${w}px;height:${h}px"></i>`;
const check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="miter"><path d="m3 12.4 6.2 6.2L21 6.2"/></svg>';
const bag = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8.5h14l1 11.5H4zM8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5"/></svg>';
// העיגול הקטן שלוחץ
const tap = (a, x, y, ...ts) => ts.map(t => `<i class="v-tap v-a" ${a([[t - .25, 'opacity:0;transform:scale(1.7)'], [t, 'opacity:1;transform:scale(1)'], [t + .12, 'opacity:1;transform:scale(.82)'], [t + .45, 'opacity:0;transform:scale(1.5)']], at(x - 18, y - 18, 36, 36))}></i>`).join('');

/* 1. סל הקניות */
const basket = () => {
  const T = 7.8, a = scene(T), thumbs = [
    '<path d="M13 15 18 8h10l5 7v23H13z" fill="#1D273F"/><path d="M13 22h20v9H13z" fill="#fff"/>',
    '<path d="M14 17h18v19a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z" fill="#F04F52"/><path d="M13 10h20v6H13z" fill="#1D273F"/>',
    '<path d="M10 30c0-9 5-14 13-14s13 5 13 14v2a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="#C8CCD6"/><path d="m17 20 3 5m3-6 3 6" stroke="#1D273F" stroke-width="2.4" stroke-linecap="round"/>'];
  const inner = (k, w, done) => `<span class="v-thumb"><svg viewBox="0 0 46 46">${thumbs[k]}</svg></span><span class="v-lines">${bar(w[0])}${bar(w[1])}</span><span class="v-plus">+${done || ''}</span>`;
  const row = (k, y, w, t) => `<div class="v-row" style="${at(88, y, 284, 68)}">${inner(k, w, t && `<i class="v-done v-a" ${a([[t + .1, 'opacity:0;transform:scale(.4)', POP], [t + .4, 'opacity:1;transform:scale(1)'], [7.1, 'opacity:1;transform:scale(1)'], [7.4, 'opacity:0;transform:scale(1)']])}>${check}</i>`)}</div>`;
  const fly = (k, y, w, t) => `<div class="v-row v-fly v-a" ${a([[t, 'opacity:0;transform:none'], [t + .05, 'opacity:1;transform:none', OUT], [t + .42, 'opacity:1;transform:translate(-6px,-10px) rotate(-4deg) scale(1.05)'], [t + .62, 'opacity:1;transform:translate(-6px,-10px) rotate(-4deg) scale(1.05)', 'cubic-bezier(.5,0,.75,.4)'], [t + 1.08, `opacity:1;transform:translate(101px,${361 - y - 34}px) rotate(0deg) scale(.16)`], [t + 1.12, `opacity:0;transform:translate(101px,${361 - y - 34}px) scale(.16)`]], at(88, y, 284, 68))}>${inner(k, w)}</div>`;
  const t1 = .7, t2 = 2.7, l1 = t1 + 1.08, l2 = t2 + 1.08, go = 4.9, bump = [[l1, 'transform:none'], [l1 + .14, 'transform:scale(1.22)', OUT], [l1 + .5, 'transform:none'], [l2, 'transform:none'], [l2 + .14, 'transform:scale(1.22)', OUT], [l2 + .5, 'transform:none']];
  return { T, rest: 6.2, t: 'סל הקניות', d: 'לוחצים על מוצר, והוא עובר לסל. הסכום רץ, וההזמנה נקלטת.', alt: 'מוצרים עוברים מהרשימה אל הסל, הסכום גדל, ומופיע אישור שההזמנה נקלטה', h:
    `<div class="v-card" style="${at(70, 58, 320, 290)}"></div>${row(0, 76, [112, 70], t1)}${row(1, 160, [90, 120])}${row(2, 244, [126, 60], t2)}
     <div class="v-pill v-a" ${a([[go, 'transform:none'], [go + .12, 'transform:scale(.96)'], [go + .4, 'transform:none']], at(90, 322, 280, 78))}>
       <span class="v-ic v-a" ${a(bump)}>${bag}</span><b class="v-num v-sum v-a" ${a([[l1, '--n:186', OUT], [l1 + .6, '--n:218'], [l2, '--n:218', OUT], [l2 + .6, '--n:250'], [7.2, '--n:250', 'step-end'], [7.3, '--n:186']])}></b>
       <span class="v-count v-a" ${a(bump)}><b class="v-num v-a" ${a([[l1, '--n:12', 'step-end'], [l1 + .05, '--n:13'], [l2, '--n:13', 'step-end'], [l2 + .05, '--n:14'], [7.2, '--n:14', 'step-end'], [7.3, '--n:12']])}></b></span>
       <div class="v-ok v-a" ${a([[go + .3, 'clip-path:circle(0% at 86% 50%)'], [go + .85, 'clip-path:circle(125% at 86% 50%)'], [7.3, 'clip-path:circle(125% at 86% 50%);opacity:1'], [7.6, 'clip-path:circle(125% at 86% 50%);opacity:0'], [7.61, 'clip-path:circle(0% at 86% 50%);opacity:0'], [7.8, 'clip-path:circle(0% at 86% 50%);opacity:1']])}><span class="v-ic v-a" ${a([[go + .5, 'transform:scale(.3)', POP], [go + .95, 'transform:none']])}>${check}</span>ההזמנה נקלטה</div></div>
     ${fly(0, 76, [112, 70], t1)}${fly(2, 244, [126, 60], t2)}${tap(a, 115, 110, t1)}${tap(a, 115, 278, t2)}${tap(a, 190, 361, go)}` };
};

/* 2. מד החיסכון */
const meter = () => {
  const T = 6.4, a = scene(T), arc = 'M26 134a104 104 0 0 1 208 0', drop = 1.5, end = 2.9, out = 5.7;
  const ln = (y, n, b) => `<div class="v-cmp" style="top:${y}px"><span>${n}</span><i>${b}</i></div>`;
  return { T, rest: 4.5, t: 'מד החיסכון', d: 'המחיר שלכם מתקצר, והמד עולה יחד איתו. בסוף רואים כמה נחסך.', alt: 'פס המחיר של המכירה לקהילה מתקצר לעומת המחיר הרגיל, ומד אחוזי החיסכון עולה', h:
    `<div class="v-card v-dark" style="${at(64, 50, 332, 336)}"><p class="v-title">חיסכון בקניה</p>
       <svg class="v-arc" viewBox="0 0 260 150"><defs><mask id="v-m" maskUnits="userSpaceOnUse" x="0" y="0" width="260" height="150"><path class="v-a" ${a([[drop, 'stroke-dashoffset:100'], [end, 'stroke-dashoffset:40.6', OUT], [out, 'stroke-dashoffset:40.6'], [T - .1, 'stroke-dashoffset:100']])} d="${arc}" fill="none" stroke="#fff" stroke-width="30" pathLength="100" stroke-dasharray="100 100"/></mask></defs>
         <path d="${arc}" fill="none" stroke="#fff" stroke-opacity=".17" stroke-width="24" pathLength="278" stroke-dasharray="5 5.5"/><path d="${arc}" mask="url(#v-m)" fill="none" stroke="#30BA9D" stroke-width="24" pathLength="278" stroke-dasharray="5 5.5"/></svg>
       <b class="v-num v-pct v-a" ${a([[drop, '--n:0'], [end, '--n:18', OUT], [out, '--n:18'], [T - .1, '--n:0']])}></b>
       ${ln(244, 'מחיר רגיל', `<u class="v-a" ${a([[.2, 'transform:scaleX(0)', OUT], [.9, 'transform:scaleX(1)'], [out, 'transform:scaleX(1)'], [T - .1, 'transform:scaleX(0)']])}></u>`)}
       ${ln(278, 'אצלנו', `<u class="v-us v-a" ${a([[.45, 'transform:scaleX(0)', OUT], [1.15, 'transform:scaleX(1)'], [drop, 'transform:scaleX(1)'], [end, 'transform:scaleX(.82)'], [out, 'transform:scaleX(.82)'], [T - .1, 'transform:scaleX(0)']])}></u>`)}</div>
     <div class="v-tag v-a" ${a([[end - .1, 'opacity:0;transform:rotate(0deg) scale(.4)', POP], [end + .35, 'opacity:1;transform:rotate(-5deg) scale(1)'], [out - .1, 'opacity:1;transform:rotate(-5deg) scale(1)'], [out + .15, 'opacity:0;transform:rotate(-5deg) scale(.85)']], 'left:30px;top:364px')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14m-6-6 6 6 6-6"/></svg><b class="v-num v-off v-a" ${a([[end + .1, '--n:0', OUT], [end + .9, '--n:45'], [out + .3, '--n:45', 'step-end'], [out + .35, '--n:0']])}></b></div>` };
};

/* 3. מוצר בודד */
const product = () => {
  const T = 6.6, a = scene(T), plus = .8, add = 2.6, out = 5.7;
  const bottle = (g, cap) => `<svg viewBox="0 0 80 240"><rect x="29" width="22" height="24" rx="4" fill="${cap}"/><path d="M32 22h16v44c0 28 24 28 24 58v100a12 12 0 0 1-12 12H20a12 12 0 0 1-12-12V124c0-30 24-30 24-58z" fill="${g}"/><path d="M17 122c1-16 18-22 20-48" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="4" stroke-linecap="round"/><path d="M8 138h64v66H8z" fill="#fff"/><path d="M40 190c-1-14 2-24 12-34" fill="none" stroke="#1D273F" stroke-width="2.4" stroke-linecap="round"/><path d="M41 178c-11 1-17-4-19-12 10-1 17 3 19 12zM47 163c-2-8 1-14 8-18 3 8 0 14-8 18z" fill="#30BA9D"/><ellipse cx="51" cy="180" rx="7" ry="9" fill="#1D273F"/></svg>`;
  return { T, rest: 4.4, t: 'מוצר בודד', d: 'לחיצה על הפלוס, ועוד בקבוק מצטרף. לחיצה על הכפתור, והוא בסל.', alt: 'כרטיס של בקבוק שמן זית. הכמות עולה לשניים, בקבוק שני יוצא מאחורי הראשון, והכפתור מאשר שהמוצר בסל', h:
    `<div class="v-card" style="${at(90, 70, 280, 342)}"><div class="v-panel"></div><p class="v-name">שמן זית כתית</p><p class="v-unit">750 מ"ל</p>
       <b class="v-num v-price v-a" ${a([[plus + .25, '--n:32', OUT], [plus + .85, '--n:64'], [out, '--n:64', OUT], [out + .5, '--n:32']])}></b>
       <div class="v-step"><span>+</span><b class="v-num v-a" ${a([[plus + .1, '--n:1', 'step-end'], [plus + .15, '--n:2'], [out + .1, '--n:2', 'step-end'], [out + .15, '--n:1']])}></b><span>−</span></div>
       <div class="v-add v-a" ${a([[add, 'transform:none'], [add + .12, 'transform:scale(.94)'], [add + .4, 'transform:none']])}>הוספה לסל<div class="v-in v-a" ${a([[add + .15, 'clip-path:circle(0% at 50% 50%);opacity:1'], [add + .6, 'clip-path:circle(80% at 50% 50%);opacity:1'], [out, 'clip-path:circle(80% at 50% 50%);opacity:1'], [out + .3, 'clip-path:circle(80% at 50% 50%);opacity:0']])}><i class="v-a" ${a([[add + .3, 'transform:scale(.3)', POP], [add + .75, 'transform:none']])}>${check}</i>בסל</div></div></div>
     <div class="v-bt v-a" ${a([[plus + .25, 'transform:none;opacity:0'], [plus + .3, 'transform:none;opacity:1', OUT], [plus + 1.05, 'transform:translate(-40px,-4px) scale(.94);opacity:1'], [out, 'transform:translate(-40px,-4px) scale(.94);opacity:1'], [out + .5, 'transform:none;opacity:1'], [out + .55, 'transform:none;opacity:0']], at(191, 34, 78, 234))}>${bottle('#1D273F', '#fff')}</div>
     <div class="v-bt v-a" ${a([[plus + .25, 'transform:none', OUT], [plus + 1.05, 'transform:translateX(30px)'], [add + .15, 'transform:translateX(30px)', OUT], [add + .4, 'transform:translate(30px,-9px)'], [add + .75, 'transform:translateX(30px)'], [out, 'transform:translateX(30px)'], [out + .5, 'transform:none']], at(191, 34, 78, 234))}>${bottle('#1D273F', '#30BA9D')}</div>
     ${tap(a, 331, 372, plus)}${tap(a, 160, 372, add)}` };
};

/* אלמנטים מפורקים: חתיכות שיצאו מהסיפורים ועומדות לבד. לפי השראה קומפוזיצהי/02 */
const days = ['ד','ה','ו','ש','א','ב','ג'];
const ok = k => `<div class="p-ok ${k}"><i>${check}</i>קונים חכם</div>`;
const parts = [
  { n: 'פלוס', u: 'הוספה לסל', h: '<div class="p-plus"><svg viewBox="0 0 128 128" fill="none"><rect x="20" y="20" width="88" height="88" rx="25" fill="#F04F52" transform="rotate(45 64 64)"/><circle cx="64" cy="64" r="32" stroke="#B3262F" stroke-width="8"/><path d="M64 49v30M49 64h30" stroke="#B3262F" stroke-width="8" stroke-linecap="round"/></svg></div>' },
  { n: 'אישור פתוח', u: 'קו עבה, והעיגול יוצא מהמסגרת', h: ok('c') },
  { n: 'תווית', u: 'מה חדש השבוע', h: '<div class="p-new"><b>14</b><span>מוצרים חדשים<small>השבוע</small></span></div>' },
  { n: 'מחיר', u: 'לפני ואחרי', h: '<div class="p-price"><b>₪32</b><s>₪39</s><em>-18%</em></div>' },
  { n: 'סל בטבעת', u: 'סמל שחוזר לאורך הדף', h: `<div class="p-ring">${bag}</div>` },
  { n: 'ימי המכירה', u: 'מרביעי בערב עד ראשון ב-09:00', h: `<div class="p-week"><p>פתוח להזמנות</p><div>${days.map((d, i) => `<i${i < 5 ? ' class="on"' : ''}>${d}</i>`).join('')}</div></div>` },
  { n: 'אישור כהה', u: 'כשצריך אלמנט רגוע', h: ok('a') },
  { n: 'אישור במנטה', u: 'לרגע אחד של הצלחה', h: ok('b') }];
const spot = [[216, 166], [562, 22], [126, 308], [96, 396], [652, 334], [634, 152]];

const list = [basket(), meter(), product()], mixed = basket();
css.push(`@property --n{syntax:"<integer>";inherits:false;initial-value:0}
.v-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:26px}
.v-st{position:relative;aspect-ratio:1;border-radius:12px;overflow:hidden;background:linear-gradient(#F6F7F9,#E1E5EC)}
.v-sc{position:absolute;left:0;top:0;width:460px;height:460px;transform-origin:0 0;direction:rtl;font:500 16px/1.1 Ploni,sans-serif;color:#1D273F}
.v-sc *{position:absolute;box-sizing:border-box;margin:0}.v-sc svg{position:static;display:block;width:100%;height:100%}.v-sc svg *{position:static}
.v-a{animation:none infinite linear both;animation-play-state:var(--play,running);animation-delay:var(--from,0s)}
/* כללי פינות, מסגרת וצל: brand.md. המסגרת היא inset, כדי שלא תזיז את התוכן */
.v-card{background:#fff;border-radius:12px;box-shadow:inset 0 0 0 2px #DCE0E7}
.v-dark{background:#1D273F;color:#fff;box-shadow:none}
.v-bar{display:block;background:#CDD2DC;right:0}.v-bar+.v-bar{top:16px}
.v-row{background:#F1F2F5;border-radius:12px}.v-fly{background:#fff;box-shadow:inset 0 0 0 2px #DCE0E7,0 8px 24px #0f16281a}
.v-thumb{right:11px;top:11px;width:46px;height:46px;background:#fff;border-radius:12px}.v-fly .v-thumb{background:#F1F2F5}
.v-lines{right:74px;top:22px;width:130px;height:24px}
.v-plus{left:12px;top:19px;width:30px;height:30px;border-radius:50%;background:#1D273F;color:#fff;display:grid;place-items:center;font-size:22px;line-height:1}
.v-done{inset:-1px;border-radius:50%;background:#30BA9D;color:#1D273F;padding:5px}
.v-tap{border-radius:50%;background:#1d273f40;border:2px solid #1d273f99;z-index:5}
.v-pill{background:#1D273F;color:#fff;border-radius:39px}
.v-ic{right:13px;top:13px;width:52px;height:52px;border-radius:50%;background:#fff;color:#1D273F;padding:13px}
.v-num{font-family:"Tel Aviv";font-weight:700;letter-spacing:-.03em;direction:ltr;counter-reset:n var(--n);white-space:nowrap}.v-num::before{content:counter(n)}
.v-sum{right:82px;top:23px;font-size:32px;line-height:1}.v-sum::before,.v-price::before{content:"₪" counter(n)}
.v-count{left:16px;top:17px;width:44px;height:44px;border-radius:50%;background:#F04F52;color:#1D273F;display:grid;place-items:center;font-size:17px}.v-count b{position:static}
.v-ok{inset:0;border-radius:39px;background:#30BA9D;color:#1D273F;font-size:23px;font-weight:700;display:flex;align-items:center;padding-right:82px}.v-ok .v-ic{background:#1D273F;color:#30BA9D;padding:8px}
.v-title{left:0;right:0;top:26px;text-align:center;font-size:18px}
.v-sc .v-arc{position:absolute;left:36px;top:62px;width:260px;height:150px}
.v-pct{left:0;right:0;top:142px;text-align:center;font-size:58px;line-height:1}.v-pct::before{content:counter(n) "%"}
.v-cmp{left:28px;right:28px;height:18px}.v-cmp span{right:0;top:0;font-size:15px;line-height:18px}.v-cmp i{left:0;top:3px;width:188px;height:12px}
.v-cmp u{inset:0;background:#fff;opacity:.38;transform-origin:100% 50%}.v-cmp .v-us{background:#30BA9D;opacity:1}
.v-tag{display:flex;align-items:center;gap:8px;background:#F04F52;color:#1D273F;border-radius:12px;padding:11px 16px;font-size:20px;font-weight:700;white-space:nowrap}.v-tag svg,.v-in svg{width:20px;height:20px}.v-sc .v-tag svg{width:24px;height:24px}.v-tag .v-off{position:static;font-size:34px;line-height:1;min-width:84px}.v-off::before{content:"₪" counter(n)}
.v-panel{left:0;right:0;top:0;height:198px;background:#F04F52;border-radius:12px}
.v-bt svg{overflow:visible}
.v-name{right:20px;top:216px;font-size:21px;font-weight:700}.v-unit{right:20px;top:243px;font-size:15px;color:#596071}
.v-price{left:20px;top:219px;font-size:30px;line-height:1}
.v-step{right:18px;top:280px;width:112px;height:44px;border-radius:22px;background:#F1F2F5;display:flex;align-items:center;justify-content:space-between;padding:0 15px;font-size:22px}.v-step *{position:static}.v-step b{font-size:17px}
.v-add{left:18px;top:280px;width:124px;height:44px;border-radius:22px;background:#1D273F;color:#fff;display:grid;place-items:center;font-weight:600;font-size:17px;overflow:hidden}
.v-in{inset:0;background:#30BA9D;color:#1D273F;display:flex;align-items:center;justify-content:center;gap:7px;font-weight:700}.v-in i{position:static}
.p-in{direction:rtl;font:500 18px/1.1 Ploni,sans-serif;color:#1D273F}.p-in *{box-sizing:border-box;margin:0}.p-in svg{display:block;width:100%;height:100%}.p-in b{font-family:"Tel Aviv";font-weight:700;letter-spacing:-.03em;line-height:1}
.v-grid.p-grid{grid-template-columns:repeat(4,1fr)}@media(max-width:1300px){.v-grid.p-grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))}}
.p-tile{display:grid;place-items:center;height:260px;border-radius:12px;background:linear-gradient(#F6F7F9,#E1E5EC)}
.p-plus{width:128px;height:128px}
.p-ok{display:flex;align-items:center;gap:18px;height:88px;border-radius:44px;white-space:nowrap;font-family:"Tel Aviv";font-weight:700;letter-spacing:-.03em;font-size:28px}.p-ok i{width:64px;height:64px;border-radius:50%;background:#30BA9D;color:#1D273F;padding:10px}
.p-ok.a,.p-ok.b{padding:0 12px 0 32px}.p-ok.a{background:#1D273F;color:#fff}.p-ok.b{background:#30BA9D;color:#1D273F}.p-ok.b i{background:#1D273F;color:#30BA9D}
.p-ok.c{border:6px solid #1D273F;height:80px;padding:0 0 0 30px;gap:16px}.p-ok.c i{width:104px;height:104px;margin-right:-20px;padding:17px}
.p-new{display:flex;align-items:center;gap:13px;height:68px;padding:0 18px;border-radius:12px;background:#1D273F;color:#fff;transform:rotate(6deg);white-space:nowrap}.p-new b{font-size:40px}.p-new span{color:#30BA9D;font-size:19px}.p-new small{display:block;color:#fff;font-size:15px;margin-top:3px}
.p-price{display:flex;align-items:center;gap:12px;height:68px;padding:0 24px 0 10px;border-radius:34px;background:#fff;box-shadow:inset 0 0 0 2px #DCE0E7;white-space:nowrap;direction:rtl}.p-price b{font-size:33px;direction:ltr}.p-price s{color:#596071;font-size:19px}.p-price em{font-style:normal;font-weight:700;font-size:18px;background:#F04F52;color:#1D273F;border-radius:24px;padding:14px 13px;direction:ltr}
.p-ring{width:122px;height:122px;border:7px solid #F04F52;border-radius:50%;color:#F04F52;padding:24px}
.p-week{width:262px;padding:20px 20px 22px;border-radius:12px;background:#fff;box-shadow:inset 0 0 0 2px #DCE0E7}.p-week p{font-size:20px;font-weight:700}.p-week div{display:flex;justify-content:space-between;margin-top:16px;position:relative}.p-week div::before{content:"";position:absolute;inset:0 0 0 64px;border-radius:15px;background:#30BA9D}.p-week i{position:relative;font-style:normal;width:28px;height:28px;display:grid;place-items:center;font-size:15px;color:#596071}.p-week .on{color:#1D273F;font-weight:700}
.p-mix{position:relative;aspect-ratio:1000/500;border-radius:12px;overflow:hidden;background:linear-gradient(#F6F7F9,#E1E5EC)}.p-board{position:absolute;left:0;top:0;width:1000px;height:500px;transform-origin:0 0}.p-board>.v-sc{left:252px;top:34px}.p-board>.p-in{position:absolute}
#parts h3.sub{scroll-margin-top:80px;font-size:clamp(26px,2.6vw,40px);margin:46px 0 16px}@media(max-width:700px){.p-wrap{overflow-x:auto}.p-mix{width:680px}}
.v-grid h3{font-size:28px;line-height:1;letter-spacing:.01em;margin:20px 0 8px}.v-grid figcaption p{font-size:18px;color:#596071;max-width:26em}
.v-grid figure{margin:0}.v-stop{font:500 16px Ploni,sans-serif;color:var(--navy);background:none;border:1px solid #1d273f40;border-radius:8px;padding:7px 14px;cursor:pointer}.v-stop:hover{background:#1d273f0f}`);
document.head.append(Object.assign(document.createElement('style'), { textContent: css.join('\n') }));

window.visualsHTML = `<section id="vis"><div class="head"><h2>שלושה סיפורים</h2><p>הוויז'ואלים של האתר, בנויים מחלקי ממשק. כל המספרים והמחירים להמחשה.</p><button class="v-stop" type="button"></button></div>
<div class="v-grid">${list.map((s, i) => `<figure><div class="v-st" role="img" aria-label="${s.alt}"><div class="v-sc" data-rest="${s.rest}" aria-hidden="true">${s.h}</div></div><figcaption><h3>${i + 1}. ${s.t}</h3><p>${s.d}</p></figcaption></figure>`).join('')}</div></section>`;

window.visualsHTML += `<section id="parts"><div class="head"><h2>שמונה אלמנטים</h2><p>חתיכות שיצאו מתוך הסיפורים. כל אחת עומדת לבד, ומקשטת קומפוזיציות לאורך האתר.</p></div>
<div class="v-grid p-grid">${parts.map((p, i) => `<figure><div class="p-tile" aria-hidden="true"><div class="p-in">${p.h}</div></div><figcaption><h3>${i + 1}. ${p.n}</h3><p>${p.u}</p></figcaption></figure>`).join('')}</div>
<h3 class="sub">ביחד, סביב סל הקניות</h3><div class="p-wrap"><div class="p-mix" role="img" aria-label="סל הקניות במרכז ושישה אלמנטים מסביבו"><div class="p-board" aria-hidden="true"><div class="v-sc" data-rest="${mixed.rest}">${mixed.h}</div>${parts.slice(0, 6).map((p, i) => `<div class="p-in" style="left:${spot[i][0]}px;top:${spot[i][1]}px">${p.h}</div>`).join('')}</div></div></div>
<h3 class="sub" id="dash">דשבורד הלקוח, לאזור השני בדף הבית</h3>${window.dashGrid}</section>`;

window.V = { css, scene, at, bar, tap, check, bag, basket, meter, product, parts, ok, E, OUT, POP }; // לשימוש בדף הבית (home/)
window.visualsStart = () => {
  const box = document.querySelector('main'), stop = box.querySelector('.v-stop'), sc = [...box.querySelectorAll('.v-sc')], areas = new Map(['#vis', '#parts'].map(q => [box.querySelector(q), false]));
  const fit = new ResizeObserver(es => es.forEach(e => { e.target.firstElementChild.style.transform = `scale(${e.contentRect.width / e.target.firstElementChild.offsetWidth})`; }));
  box.querySelectorAll('.v-st,.p-mix').forEach(e => fit.observe(e));
  let on = !matchMedia('(prefers-reduced-motion:reduce)').matches;
  const draw = () => { areas.forEach((seen, a) => a.style.setProperty('--play', on && seen ? 'running' : 'paused')); stop.textContent = on ? 'לעצור את התנועה' : 'להפעיל את התנועה'; };
  if (!on) sc.forEach(s => s.style.setProperty('--from', `-${s.dataset.rest}s`)); // בלי תנועה: מוצג הרגע שבו הסיפור הושלם
  stop.addEventListener('click', () => { on = !on; draw(); });
  const look = new IntersectionObserver(es => { es.forEach(e => areas.set(e.target, e.isIntersecting)); draw(); });
  areas.forEach((_, a) => look.observe(a));
  draw();
  window.visualsAt = t => { on = false; draw(); sc.forEach(s => s.style.setProperty('--from', `-${t}s`)); }; // לבדיקה: עצירה בשנייה מסוימת
};
})();
