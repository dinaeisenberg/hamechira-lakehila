// דשבורד הלקוח, לאזור השני בדף הבית, על לוח 720x500 כמו ההירו (2026-12-22). אופציה 3 (השילוב) בשתי גרסאות, 3א ו-3ג, ולהשוואה 1א ו-2 (הדוכן)
// קצוות: כל קו, חץ, גרף ופס נגמר ישר, כמו פסי השורות. מעוגלים נשארים: הכרטיסים, "שלום, ישראל", העיגולים והאוכל (דינה)
// מקור אחד: מפת העיצוב (אזור האלמנטים) ודף ההדגמה /dashboard קוראים מכאן. המצב הסופי הוא העיצוב עצמו, וכל אנימציה רק מגיעה אליו
(() => {
document.head.append(Object.assign(document.createElement('style'), { textContent: `.dash{position:absolute;left:0;top:0;width:720px;height:500px;transform-origin:0 0;--d-sh:0 8px 20px #0f16281a;--d-pop:cubic-bezier(.34,1.56,.64,1);--d-soft:cubic-bezier(.45,0,.25,1)}
.dash *{position:absolute}.dash svg{display:block;overflow:visible}.dash svg *{position:static}
.dash b{font:700 26px/1 "Tel Aviv",sans-serif;letter-spacing:-.03em;white-space:nowrap}
.dash .d-card{background:#fff;border-radius:12px;box-shadow:var(--d-sh)}.dash .d-flat{background:#F1F2F5;border-radius:12px}.dash .d-navy{background:#1D273F;border-radius:12px;box-shadow:var(--d-sh)}
.dash .d-l{height:8px;background:#CDD2DC}.dash .d-navy .d-l{background:#596071}
.dash .d-dot{border-radius:50%}
.dash .d-ar{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;color:#1D273F}.dash .d-ar svg{position:static;width:24px;height:24px}
.dash .d-up{background:#30BA9D}.dash .d-dn{background:#F04F52}
/* כניסה: כמו בהירו. האלמנט כבר על המסך, קצת מחוץ למקום, ומתיישב */
.dash .d-in{inset:0;animation:d-in .75s cubic-bezier(.25,1.35,.4,1) calc(var(--i)*.09s) both}@keyframes d-in{from{translate:var(--x,0) var(--y,0);rotate:var(--r,0deg)}}
.dash .d-pop{animation:d-pop .5s var(--d-pop) var(--d) both}@keyframes d-pop{from{scale:0}}
.dash .d-draw{stroke-dasharray:100 200;animation:d-draw var(--t,1.3s) var(--d-soft) var(--d) both}@keyframes d-draw{from{stroke-dasharray:0 200}}
.dash .d-grow{transform-origin:50% 100%;animation:d-grow .9s cubic-bezier(.25,1.25,.4,1) var(--d) both}@keyframes d-grow{from{transform:scaleY(.12)}}
.dash .d-live{animation:d-live 1.8s ease-in-out 2s 4}@keyframes d-live{50%{scale:.6}}
.dash .d-a-up{animation:d-aup .9s var(--d-soft) var(--d) both}@keyframes d-aup{from{translate:0 7px}50%{translate:0 -5px}}
.dash .d-a-dn{animation:d-adn .9s var(--d-soft) var(--d) both}@keyframes d-adn{from{translate:0 -7px}50%{translate:0 5px}}
.dash .d-fall{animation:d-fall .55s cubic-bezier(.4,0,.75,1) var(--d) both,d-sq .3s ease-out calc(var(--d) + .55s)}@keyframes d-fall{from{translate:0 -330px}}
@keyframes d-sq{40%{transform:scale(1.07,.9)}}
.dash .d-swing{transform-origin:50% -20px;animation:d-swing 2.6s ease-in-out .5s both}@keyframes d-swing{0%{rotate:0deg}15%{rotate:7deg}38%{rotate:-5deg}60%{rotate:3deg}80%{rotate:-1.5deg}100%{rotate:0deg}}
/* העגבנייה גולשת על הקו: נוטה רק לפי השיפוע, בלי להתגלגל */
.dash .d-slide{offset-path:path("M80 22C87.1 22 94.4 23.1 101.1 25.6C106 27.4 110.7 30 115.2 32.7C118.4 34.7 121.7 36.6 125.2 37.9C129.3 39.4 133.7 40 138 40C144.9 40 151.9 40.8 158.4 42.9C163.2 44.4 167.7 46.6 172.1 49C174.9 50.6 177.7 52.3 180.8 53.4C182.7 54.2 184.8 54.6 186.9 54.8");offset-distance:100%;offset-rotate:auto;animation:d-slide 1.9s cubic-bezier(.5,0,.25,1) 1.5s both}@keyframes d-slide{from{offset-distance:0%}}
.d-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,max(400px,45%)),1fr));gap:36px 26px}.d-grid figure{margin:0}.d-tile{padding:6% 5%;border-radius:12px;background:#F1F1F1;box-shadow:inset 0 0 0 2px #DCE0E7;overflow:hidden}.d-fit{position:relative;aspect-ratio:720/500}
.d-sub{font:700 26px/1 "Tel Aviv",sans-serif;color:#1D273F;margin:0 0 24px}.d-grid+.d-sub{margin-top:64px}
.d-grid h3{font-size:28px;line-height:1;letter-spacing:.01em;margin:20px 0 8px}.d-grid figcaption p{font-size:18px;color:#596071;margin:0}
.d-again{margin-top:14px;font:500 16px Ploni,sans-serif;color:#1D273F;background:none;border:1px solid #1d273f40;border-radius:8px;padding:7px 14px;cursor:pointer}.d-again:hover{background:#1d273f0f}.d-again:focus-visible{outline:3px solid #1D273F;outline-offset:3px}

/* "המכירה פתוחה" נדלקת: אפור, שני הבהובים, ירוק, וטבעת אור אחת. אחר כך העיגול הלבן פועם כרגיל (דינה, 2026-12-22) */
.dash .d-on{animation:d-on 1.2s step-end 1.1s both,d-glow .8s ease-out 1.85s}@keyframes d-on{0%,20%,46%{background:#CDD2DC}12%{background:#8FD8C8}38%{background:#5CC9B1}62%,100%{background:#30BA9D}}
@keyframes d-glow{0%{box-shadow:0 0 0 0 #30ba9d99;scale:1}35%{scale:1.14}100%{box-shadow:0 0 0 16px #30ba9d00;scale:1}}
.dash .d-on>.d-live{animation-delay:2.7s}
.dash,.dash *{animation-play-state:var(--play,running)!important}.dash.hold,.dash.hold *{animation-play-state:paused!important}.dash.hold.done .d-live{animation-play-state:var(--play,running)!important}
@media(prefers-reduced-motion:reduce){.dash *{animation:none!important}}` }));
const box = (x, y, w, h, more = '') => `style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${more}"`;
const l = (x, y, w, more = '') => `<i class="d-l" ${box(x, y, w, 8, more)}></i>`;
const land = (i, x, y, r, ox, oy, h) => `<div class="d-in" style="--i:${i};--x:${x}px;--y:${y}px;--r:${r}deg;transform-origin:${ox}px ${oy}px">${h}</div>`;
const arrow = (dir, x, y, d) => `<i class="d-ar d-${dir}" style="left:${x}px;top:${y}px"><svg class="d-a-${dir}" style="--d:${d}s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="miter"><path d="${dir === 'up' ? 'M12 20V4M5 11l7-7 7 7' : 'M12 4v16M5 13l7 7 7-7'}"/></svg></i>`;
const face = (s, bg = '#CDD2DC', body = '#1D273F') => `<svg width="${s}" height="${s}" viewBox="0 0 60 60"><clipPath id="d-f${s}"><circle cx="30" cy="30" r="30"/></clipPath><g clip-path="url(#d-f${s})"><path fill="${bg}" d="M0 0h60v60H0z"/><circle cx="30" cy="62" r="22" fill="${body}"/><circle cx="30" cy="25" r="11" fill="#fff"/></g></svg>`;
const carrot = '<svg width="50" height="70" viewBox="380 36 360 501"><path d="M542 38c34 24 48 92 28 156l-25 22c-20-30-42-122-3-178z" fill="#CDD2DC"/><path d="M387 126c44-8 90 8 114 44l29 44-15 14c-66-6-120-44-128-102z" fill="#CDD2DC"/><path d="M443 47c57 16 112 94 106 158l-20 11c-50-31-94-96-86-169z" fill="#8D95A3"/><path d="M527 214c25-18 53-28 78-28 27 0 43 10 55 30 40 69 62 184 72 298 1 19-17 25-31 15C615 465 530 385 486 320c-24-35-8-75 41-106z" fill="#fff"/><path d="m528 315 59-31m35 41 45-24m-71 110 41-23" stroke="#B4BAC6" stroke-width="15" fill="none"/></svg>';
const tomato = '<path d="M24 5c12-3 20 4 20 15 0 10-8 17-20 17S4 30 4 20C4 9 12 2 24 5z" fill="#F04F52"/><path d="M22 0h4v5.500c5-1.500 10 0 13 3.500-4 .5-7 1.500-9 3 .5 2.500.5 4 0 6-2.500-1.500-4.500-3.200-6-5-1.500 1.800-3.500 3.500-6 5-.5-2-.5-3.500 0-6-2-1.500-5-2.500-9-3 3-3.500 8-5 13-3.500z" fill="#1D273F"/>';

/* אופציה 2: הדוכן. אותם נתונים, אבל בנויים ממוצרים: ערימות = עמודות, פרוסת לימון = טבעת, גבעול שגדל = עלייה, עגבנייה שמתגלגלת = ירידה */
const goods = {
  tin: '<rect x="6" y="1" width="36" height="37" rx="4" fill="#B4BAC6"/><path d="M6 12h36v15H6z" fill="#E4E7ED"/>',
  loaf: '<path d="M3 26C3 12 12 6 24 6s21 6 21 20v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z" fill="#CDD2DC"/><path d="m16 13 5 11m6-11 5 11" stroke="#fff" stroke-width="3.500"/>',
  jar: '<path d="M10 1h28v9H10z" fill="#596071"/><rect x="5" y="10" width="38" height="28" rx="7" fill="#CDD2DC"/>',
  box: '<rect x="4" y="1" width="40" height="37" rx="4" fill="#8D95A3"/><path d="M18 1h12v15H18z" fill="#E4E7ED"/>', tomato };
const stacks = [['tin', 3], ['loaf', 2], ['jar', 4], ['box', 3], ['tomato', 5]]; // מימין לשמאל
let k = 0; const drops = Array.from({ length: 5 }, (_, r) => stacks.map(([n, c], i) => r < c ? `<svg class="d-fall" ${box(272 - i * 59, 262 - r * 37 - 38, 48, 38, `transform-origin:50% 100%;--d:${(.35 + k++ * .085).toFixed(2)}s`)} viewBox="0 0 48 38">${goods[n]}</svg>` : '').join('')).join('');
const P = (r, a) => [80 + r * Math.sin(a), 80 - r * Math.cos(a)].map(n => n.toFixed(1)).join(' '), N = 8, full = 5;
const slice = Array.from({ length: N }, (_, i) => { const m = (i + .5) * 2 * Math.PI / N, on = i < full, c = on ? '#FFD02E' : '#596071'; return `<path class="d-pop" style="--d:${1 + i * .11}s;transform-origin:80px 80px" d="M${P(17, m)}L${P(55, m - .27)}A55 55 0 0 1 ${P(55, m + .27)}z" fill="${c}" stroke="${c}" stroke-width="9" stroke-linejoin="round"/>`; }).join('');
const W = 34, awn = Array.from({ length: 12 }, (_, i) => `<path d="M${i * W} 0h${W}v44a17 17 0 0 1-${W} 0z" fill="${i % 2 ? '#fff' : '#F04F52'}"/>`).join('');
const roll = land(6, -30, 24, 5, 200, 440, `<div class="d-card" ${box(92, 400, 262, 80, 'transform:rotate(-4deg)')}>${arrow('dn', 16, 17, 2.2)}<svg ${box(0, 14, 262, 60)} viewBox="0 0 262 60" fill="none" stroke="#CDD2DC" stroke-width="5"><path d="M80 20C108 20 110 38 138 38S168 53 190 53H200"/></svg><div class="d-slide" style="left:0;top:0;width:30px;height:26px"><svg width="30" height="26" viewBox="0 0 48 40">${tomato}</svg></div>${l(212, 30, 34)}${l(224, 46, 22)}</div>`); // הירידה: עגבנייה שגולשת במורד הקו
const o2 = land(0, 0, 30, 0, 230, 250, `<div class="d-card" ${box(34, 60, 380, 372)}><div ${box(10, 30, 360, 312, 'overflow:hidden')}><div ${box(0, 24, 360, 288)}>${drops}</div></div><i ${box(20, 316, 340, 12, 'background:#E4E7ED')}></i></div>`)
 + land(2, 0, -26, 0, 90, 130, `<div class="d-swing" ${box(50, 114, 232, 52, 'border-radius:12px;background:#30BA9D;box-shadow:var(--d-sh)')}><i ${box(42, -28, 3, 28, 'background:#8D95A3')}></i><i ${box(187, -28, 3, 28, 'background:#8D95A3')}></i><b style="left:0;right:0;text-align:center;top:14px;font-size:24px">המכירה פתוחה</b></div>`)
 + land(1, 0, -30, 0, 224, 60, `<svg ${box(20, 34, 408, 62, 'filter:drop-shadow(0 8px 8px #0f16281a)')} viewBox="0 0 408 62"><clipPath id="d-aw"><path d="M12 0h384a12 12 0 0 1 12 12v50H0V12A12 12 0 0 1 12 0z"/></clipPath><g clip-path="url(#d-aw)">${awn}</g></svg>`)
 + land(3, 34, -10, 2, 580, 60, `<div class="d-card" ${box(438, 22, 268, 78, 'border-radius:39px')}><div ${box(199, 9, 60, 60)}>${face(60)}<i class="d-dot d-live" ${box(44, 43, 16, 16, 'background:#30BA9D;box-shadow:0 0 0 3px #fff')}></i></div><b style="right:84px;top:20px;font-size:21px">שלום, ישראל</b>${l(90, 50, 94)}</div>`)
 + land(4, 40, 0, -3, 570, 170, `<div class="d-card" ${box(396, 122, 292, 96)}>${arrow('up', 18, 25, 1.9)}<svg ${box(78, 14, 118, 68, 'transform:scaleX(-1)')} viewBox="0 0 118 68" fill="none"><path class="d-draw" style="--d:.9s;--t:1.2s" pathLength="100" d="M114 62C92 64 88 44 68 44S40 22 8 10" stroke="#30BA9D" stroke-width="5"/>${[[91, 53, 38, 1.2], [66, 44, -120, 1.45], [44, 32, 48, 1.65], [24, 17, -118, 1.85]].map(([x, y, r, d]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path class="d-pop" style="--d:${d}s;transform-origin:0 0" d="M0 0C2-13 13-17 24-14 23-3 13 4 0 0z" fill="#30BA9D"/></g>`).join('')}</svg>${l(214, 36, 58)}${l(236, 52, 36)}</div>`)
 + land(5, 36, 28, 3, 550, 350, `<div class="d-navy" ${box(376, 240, 312, 212)}><svg ${box(20, 24, 164, 164)} viewBox="0 0 160 160"><circle cx="80" cy="80" r="66" fill="#fff"/><g fill="none" stroke-width="10" transform="rotate(-90 80 80)"><circle cx="80" cy="80" r="73" stroke="#596071"/><circle cx="80" cy="80" r="73" stroke="#FFD02E" pathLength="100" style="stroke-dasharray:62.5 200;animation:d-draw 1s var(--d-soft) 1s both"/></g>${slice}</svg>${['#FFD02E', '#CDD2DC', '#596071'].map((c, i) => `<i class="d-dot d-pop" ${box(270, 58 + i * 40, 20, 20, `--d:${1.2 + i * .15}s;background:${c}`)}></i>${l([204, 220, 210][i], 64 + i * 40, [54, 38, 48][i])}`).join('')}</div>`)
 + roll;

/* אופציה 1א: הכרטיסים עומדים אחד ליד השני, בלי ריבוע מאחד מאחור (דינה, 2026-12-22) */
const ring = [[0, 46, '#B4BAC6'], [49, 24, '#596071'], [76, 21, '#596071']];
const line = (x, y, c, p, t) => `<svg ${box(x, y, 104, 46)} viewBox="0 0 104 46" fill="none" stroke="${c}" stroke-width="4"><path class="d-draw" style="--d:${t}s" pathLength="100" d="${p}"/></svg>`;
const hello = (x, y, words = true) => land(1, 34, -10, 2, x + 134, y + 40, `<div class="d-card" ${box(x, y, words ? 278 : 184, 80, 'border-radius:40px')}><div ${box(words ? 208 : 114, 10, 60, 60)}>${face(60)}<i class="d-dot d-live" ${box(44, 43, 16, 16, 'background:#30BA9D;box-shadow:0 0 0 3px #fff')}></i></div>${words ? `<b style="right:84px;top:20px;font-size:22px">שלום, ישראל</b>${l(94, 51, 100)}` : l(28, 27, 72) + l(52, 45, 48)}</div>`);
const down = (x, y) => land(3, -34, 10, -2, x + 150, y + 45, `<div class="d-card" ${box(x, y, 306, 90)}>${arrow('dn', 20, 22, 1.5)}${line(88, 22, '#8D95A3', 'M2 5C15 4 20 20 36 18S56 15 68 29 86 40 102 41', .9)}${l(214, 32, 72)}${l(242, 48, 44)}</div>`);
const upc = (x, y, w, r) => land(4, 36, 14, 4, x + 160, y + 45, `<div class="d-card" ${box(x, y, w, 90, `transform:rotate(${r}deg)`)}>${arrow('up', 20, 22, 1.3)}${line(88, 22, '#1D273F', 'M2 41C16 42 20 26 34 28S54 34 66 20 88 6 101 5', .7)}${l(w - 96, 32, 76)}${l(w - 66, 48, 46)}</div>`);
const donut = (x, y, mid = carrot) => land(5, 40, 26, 3, x + 163, y + 112, `<div class="d-navy" ${box(x, y, 326, 224)}><svg ${box(24, 30, 164, 164)} viewBox="0 0 164 164" fill="none" stroke-width="24">${ring.map(([s, n, c], i) => `<g transform="rotate(${s * 3.6 - 90} 82 82)"><circle cx="82" cy="82" r="68" stroke="${c}" pathLength="100" style="stroke-dasharray:${n} 200;animation:d-draw .7s var(--d-soft) ${.8 + i * .4}s both"/></g>`).join('')}</svg><div class="d-pop" ${mid === carrot ? box(81, 77, 50, 70, "--d:1.5s") : box(76, 79, 60, 66, "--d:1.5s")}>${mid}</div>${ring.map(([, , c], i) => `<i class="d-dot d-pop" ${box(280, 62 + i * 40, 20, 20, `--d:${.9 + i * .4}s;background:${c}`)}></i>${l([200, 220, 208][i], 68 + i * 40, [66, 46, 58][i])}`).join('')}</div>`);
const cols = [62, 100, 78, 126, 92, 54];
const bars = (x, y) => land(2, -30, 28, -2, x + 163, y + 112, `<div class="d-card" ${box(x, y, 326, 224)}>${cols.map((h, i) => { const X = 34 + i * 46, hot = i === 3; return `<i class="d-grow" ${box(X, 198 - h, 28, h, `--d:${.6 + i * .08}s;background:${hot ? '#F04F52' : '#CDD2DC'}`)}></i>` + (hot ? `<div class="d-dot d-pop" ${box(X - 12, 198 - h - 62, 52, 52, '--d:1.6s;background:#fff;box-shadow:var(--d-sh)')}><svg ${box(10, 11, 32, 30)} viewBox="0 0 48 40">${tomato}</svg></div>` : ''); }).join('')}</div>`);
const open = land(6, -34, -14, -7, 170, 60, `<div ${box(28, 20, 290, 66, 'border-radius:33px;background:#30BA9D;box-shadow:var(--d-sh);transform:rotate(-5deg)')}><b style="right:70px;top:19px;font-size:25px">המכירה פתוחה</b><i class="d-dot" ${box(233, 9, 48, 48, 'background:#fff')}><i class="d-dot d-live" ${box(15, 15, 18, 18, 'background:#30BA9D')}></i></i></div>`);
const o1a = hello(418, 12) + down(34, 124) + upc(368, 118, 326, -3) + bars(20, 240) + donut(374, 240) + open;

/* אופציה 3: הקומפוזיציה של הדוכן (כרטיס גדול משמאל וקטן שעולה עליו מלמטה, ומימין כרטיסים שעולים אחד על השני), בלי סוכך ובלי שלט. תפוח בטבעת.
   "המכירה פתוחה" = כרטיס לבן נפרד מעל המאכלים, באותה שורה ובאותו גובה של אזור המשתמש, בלי פס
   3א = אזור המשתמש עם "שלום, ישראל". 3ג = אזור המשתמש עם תמונה ושני פסים, בלי מילים, וכרטיס העלייה שמאלה ולמטה, קרוב לכחול, כדי שהפינה של כרטיס המאכלים תציץ. רווח אנכי אחד, 16, בין הכרטיסים. אזור המשתמש צמוד לימין ו"המכירה פתוחה" בשתי שורות צמודה לשמאל, והמקום הריק ביניהם שמור לאלמנט שעוד לא נבחר. ממשיכים עם 3ג (דינה, 2026-12-22) */
const apple = '<svg width="60" height="66" viewBox="0 0 60 66"><path d="M30 21C25 14 4 13 4 36c0 16 10 28 18 28 4 0 5-2 8-2s4 2 8 2c8 0 18-12 18-28 0-23-21-22-26-15z" fill="#fff"/><path d="M28 6h4v16h-4z" fill="#8D95A3"/><path d="M34 13C34 4 41 0 51 1c0 9-7 13-17 12z" fill="#30BA9D"/></svg>';
/* רעיונות למקום הריק בין "המכירה פתוחה" לאזור המשתמש (x 240 עד 502, y 14 עד 94), 24 מכל צד */
const mids = [
  // 1. הקהילה: שכנים שעומדים אחד על השני, ופלוס להצטרפות
  land(3, 0, -22, 0, 371, 54, [['#CDD2DC', '#596071'], ['#B4BAC6', '#1D273F'], ['#E4E7ED', '#8D95A3'], 0].map((c, i) => `<div class="d-dot d-pop" ${box(407 - i * 44, 24, 60, 60, `--d:${(.5 + i * .15).toFixed(2)}s;background:#30BA9D;box-shadow:0 0 0 4px #fff,var(--d-sh)`)}>${c ? face(60, ...c) : '<svg width="60" height="60" viewBox="0 0 60 60"><path d="M30 19v22M19 30h22" stroke="#1D273F" stroke-width="4"/></svg>'}</div>`).join('')),
  // 2. חיפוש מוצר
  land(3, 0, -22, 0, 371, 54, `<div class="d-card" ${box(264, 26, 214, 56, 'border-radius:28px')}><svg ${box(168, 15, 26, 26)} viewBox="0 0 26 26" fill="none" stroke="#1D273F" stroke-width="4"><circle cx="15" cy="11" r="8.500"/><path d="m9 17-7 7"/></svg>${l(66, 24, 86)}<i class="d-live" ${box(54, 16, 3, 24, 'background:#30BA9D')}></i></div>`),
  // 3. השקית: מוצרים שמציצים ממנה
  land(3, 0, -22, 0, 371, 94, ['loaf', 'jar', 'tomato'].map((n, i) => `<svg class="d-pop" ${box(383 - i * 30, 13, 38, 30, `transform-origin:50% 100%;--d:${(.8 + i * .15).toFixed(2)}s`)} viewBox="0 0 48 38">${goods[n]}</svg>`).join('') + `<svg ${box(321, 40, 100, 54, 'filter:drop-shadow(0 8px 8px #0f16281a)')} viewBox="0 0 100 54"><path d="M0 0h100l-7 54H7z" fill="#1D273F"/><path d="M34 13c0 21 32 21 32 0" fill="none" stroke="#CDD2DC" stroke-width="5"/></svg>`),
  // 4. נקודת האיסוף: ההזמנה בדרך אליה
  land(3, 0, -22, 0, 371, 54, `<div class="d-card" ${box(264, 14, 214, 80)}><svg ${box(150, 26, 44, 35)} viewBox="0 0 48 38">${goods.box}</svg>${Array.from({ length: 5 }, (_, i) => `<i class="d-pop" ${box(130 - i * 17, 54, 11, 5, `--d:${(.7 + i * .15).toFixed(2)}s;background:#CDD2DC`)}></i>`).join('')}<svg class="d-pop" ${box(18, 17, 36, 45, 'transform-origin:50% 100%;--d:1.500s')} viewBox="0 0 32 40"><path d="M16 40C6 28 0 22 0 15a16 16 0 0 1 32 0c0 7-6 13-16 25z" fill="#F04F52"/><circle cx="16" cy="15.500" r="6" fill="#fff"/></svg></div>`)];
const o3 = (words, mid = '') => (words ? '' : land(0, 0, 18, 0, 359, 242, `<div ${box(58, 36, 602, 412, 'border-radius:12px;background:#F1F1F1;box-shadow:0 14px 34px #0f162829')}></div>`)) /* הריבוע המאחד: בצבע הרקע, קטן מהאלמנטים, והם יוצאים ממנו (דינה) */ + land(0, 0, 30, 0, 224, 276, `<div class="d-card" ${box(34, words ? 118 : 110, 380, 316)}><div ${box(10, 14, 360, 244, 'overflow:hidden')}><div ${box(0, -18, 360, 262)}>${drops}</div></div><i ${box(20, 258, 340, 12, 'background:#E4E7ED')}></i></div>`)
 + land(2, -34, -10, -2, 209, 54, `<div class="d-card" ${box(34, 14, words ? 350 : 206, 80)}><i class="d-dot d-on" ${box(words ? 286 : 142, 16, 48, 48, 'background:#30BA9D')}><i class="d-dot d-live" ${box(17, 17, 14, 14, 'background:#fff')}></i></i><b style="right:80px;font-size:25px;${words ? 'top:28px">המכירה פתוחה' : 'top:50%;translate:0 -50%;line-height:var(--lh-sub);letter-spacing:var(--ls-sub);white-space:pre">המכירה\nפתוחה'}</b></div>`)
 + hello(words ? 408 : 502, 14, words) + (words ? upc(386, 118, 310, 0) : upc(364, 130, 310, 0)) + donut(370, 236, apple) + roll + mid;

const all = { ...Object.fromEntries(mids.map((m, i) => ['3c' + (i + 1), o3(false, m)])), '3a': o3(true), '3c': o3(false), '1a': o1a, 2: o2 }, fit = new ResizeObserver(es => es.forEach(e => { e.target.firstElementChild.style.transform = `scale(${e.contentRect.width / 720})`; }));
// הרשת עם כל האופציות זו ליד זו. גם המפה וגם /dashboard מציגים אותה
const grid = list => `<div class="d-grid">${list.map(([k, n, d]) => `<figure><div class="d-tile"><div class="d-fit" data-dash="${k}" role="img" aria-label="דשבורד של לקוח: שלום ישראל, המכירה פתוחה, עלייה, ירידה ותרשימים"></div></div><figcaption><h3>${n}</h3><p>${d}</p><button class="d-again" type="button" data-again="${k}">להפעיל שוב</button></figcaption></figure>`).join('')}</div>`;
window.dashGrid = '<p class="d-sub">3ג, רעיונות למקום הריק</p>' + grid([['3c1', 'רעיון 1: הקהילה', 'השכנים שקונים יחד, ופלוס להצטרפות.'], ['3c2', 'רעיון 2: חיפוש', 'שורת חיפוש של מוצר, עם סמן ירוק מהבהב.'], ['3c3', 'רעיון 3: השקית', 'שקית קניות שמוצרים מציצים ממנה.'], ['3c4', 'רעיון 4: נקודת האיסוף', 'ההזמנה בדרך לנקודת האיסוף.']]) + '<p class="d-sub">האופציות הקיימות</p>' + grid([['3a', 'אופציה 3א: עם "שלום, ישראל"', '"המכירה פתוחה" בכרטיס נפרד מעל המאכלים.'], ['3c', 'אופציה 3ג: אזור משתמש בלי מילים', 'ממשיכים איתה. באזור המשתמש רק תמונה ושני פסים, וכרטיס העלייה קרוב לכחול.'], ['1a', 'אופציה 1א: זה ליד זה', 'להשוואה. כרטיסים אחד ליד השני, בלי ריבוע מאחד.'], ['2', 'אופציה 2: הדוכן', 'להשוואה. אותם נתונים, בנויים ממוצרים.']]);
const play = (el, hold) => { el.innerHTML = `<div class="dash${hold ? ' hold' : ''}" aria-hidden="true">${all[el.dataset.dash]}</div>`; el.firstElementChild.style.transform = `scale(${el.clientWidth / 720})`; };
/* בדף הבית (data-scroll) הגלילה מנהלת את הסיפור, כמו ב-50,000: גוללים למטה והוא מתקדם, גוללים למעלה והוא חוזר אחורה (דינה, 2026-12-22).
   הסיפור רודף אחרי הגלילה, אבל אף פעם לא מהר מדי, כדי שגם מי שגולל מהר יראה אותו. LAG = כמה הוא מחכה אחרי שהגיעו, FWD ו-BACK = המהירות המרבית קדימה ובחזרה, פי הקצב המקורי */
const END = 3400, LAG = 150, FWD = 1.3, BACK = 2.2;
const scrub = el => {
  const dash = el.firstElementChild, all = el.getAnimations({ subtree: true }); if (!all.length) return; // בלי תנועה: נשאר המצב הסופי
  const pulse = all.filter(a => a.animationName === 'd-live'), story = all.filter(a => a.animationName !== 'd-live');
  let cur = 0, last = 0, since = 0, raf = 0, near = false;
  const paint = () => {
    story.forEach(a => { a.currentTime = cur; });
    const done = cur >= END; if (done === dash.classList.contains('done')) return;
    pulse.forEach(a => { a.currentTime = done ? a.effect.getTiming().delay : 0; }); dash.classList.toggle('done', done); // הנקודות פועמות רק כשהסיפור נגמר
  };
  // מתחיל כשמרכז הוויז'ואל ב-88% מגובה המסך, ונגמר ב-73% (או במקום שאליו מגיעים מהקישור בתפריט, מה שקודם)
  const target = () => {
    const r = el.getBoundingClientRect(), mid = r.top + r.height / 2, link = mid - el.closest('section').getBoundingClientRect().top + (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) + 8;
    return END * Math.max(0, Math.min(1, 1 - (mid - Math.max(innerHeight * .73, link)) / (innerHeight * .15)));
  };
  const step = now => {
    const to = target(), dt = Math.min(50, now - last); last = now;
    if (!cur && to) since ||= now; else since = 0;
    if (!since || now - since >= LAG) cur = to > cur ? Math.min(to, cur + dt * FWD) : Math.max(to, cur - dt * BACK);
    paint(); raf = near && cur !== to ? requestAnimationFrame(step) : 0; if (!raf) since = 0;
  };
  const follow = () => { if (near && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
  new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) return follow(); cur = e.boundingClientRect.top < 0 ? END : 0; paint(); }).observe(el);
  addEventListener('scroll', follow, { passive: true }); addEventListener('resize', follow); paint();
};
// כל [data-dash] מקבל את האופציה שלו, ומחכה בפריים הראשון. האנימציה רצה פעם אחת, רק כשהגולש הגיע: 60% מהקומפוזיציה מעל 15% התחתונים של המסך (דינה, 2026-12-22)
window.dashStart = () => {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); e.target.firstElementChild.classList.remove('hold'); } }), { threshold: .6, rootMargin: '0px 0px -15%' });
  document.querySelectorAll('[data-dash]').forEach(e => { play(e, true); fit.observe(e); 'scroll' in e.dataset ? scrub(e) : io.observe(e); });
  document.querySelectorAll('[data-again]').forEach(b => b.addEventListener('click', () => play(document.querySelector(`[data-dash="${b.dataset.again}"]`))));
};
})();
