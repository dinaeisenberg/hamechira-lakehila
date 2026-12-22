// דף הבית, אופציה א'. משתמש בסיפורים ובאלמנטים של מערכת העיצוב (design-system/visuals.js)
(() => {
const { css, scene, at, bar, tap, check, bag, parts, E, OUT, POP } = V, from = css.length, $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const plus = parts[0].h.match(/<svg.*<\/svg>/)[0];
const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const bell = ic('<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>');

/* מוצרים מאוירים */
const goods = {
  oil: '<svg viewBox="0 0 80 240"><rect x="29" width="22" height="24" rx="4" fill="#30BA9D"/><path d="M32 22h16v44c0 28 24 28 24 58v100a12 12 0 0 1-12 12H20a12 12 0 0 1-12-12V124c0-30 24-30 24-58z" fill="#1D273F"/><path d="M17 122c1-16 18-22 20-48" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="4" stroke-linecap="round"/><path d="M8 138h64v66H8z" fill="#fff"/><path d="M40 190c-1-14 2-24 12-34" fill="none" stroke="#1D273F" stroke-width="2.4" stroke-linecap="round"/><path d="M41 178c-11 1-17-4-19-12 10-1 17 3 19 12zM47 163c-2-8 1-14 8-18 3 8 0 14-8 18z" fill="#30BA9D"/><ellipse cx="51" cy="180" rx="7" ry="9" fill="#1D273F"/></svg>',
  milk: '<svg viewBox="0 0 120 200"><path d="M28 12h64v24H28z" fill="#C8CCD6"/><path d="M28 34h64l20 38v116a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8V72z" fill="#1D273F"/><path d="M8 96h104v68H8z" fill="#fff"/><path d="M8 130c18-14 34 14 52 0s34 14 52 0v34H8z" fill="#30BA9D"/></svg>',
  jam: '<svg viewBox="0 0 130 180"><rect x="16" y="4" width="98" height="30" rx="7" fill="#1D273F"/><path d="M20 34h90c12 10 16 20 16 34v92a16 16 0 0 1-16 16H20a16 16 0 0 1-16-16V68c0-14 4-24 16-34z" fill="#F04F52"/><path d="M4 84h122v58H4z" fill="#fff"/><circle cx="54" cy="116" r="13" fill="#F04F52"/><circle cx="78" cy="120" r="13" fill="#F04F52"/><path d="M54 104c4-9 12-12 20-12-2 8-8 12-18 13" fill="#1D273F"/></svg>',
  rice: '<svg viewBox="0 0 140 190"><path d="M18 6h104l-6 22 14 24v122a12 12 0 0 1-12 12H22a12 12 0 0 1-12-12V52l14-24z" fill="#DDE1E8"/><path d="M24 28h92" stroke="#1D273F" stroke-width="7" stroke-linecap="round"/><path d="M10 78h120v64H10z" fill="#1D273F"/><g fill="#fff"><ellipse cx="50" cy="114" rx="6" ry="13" transform="rotate(35 50 114)"/><ellipse cx="72" cy="106" rx="6" ry="13" transform="rotate(-20 72 106)"/><ellipse cx="92" cy="118" rx="6" ry="13" transform="rotate(60 92 118)"/></g></svg>',
  soap: '<svg viewBox="0 0 130 200"><path d="M42 4h36v30H42z" fill="#F04F52"/><path d="M34 32h50c20 8 38 26 38 54v96a14 14 0 0 1-14 14H22a14 14 0 0 1-14-14V74c0-20 10-34 26-42z" fill="#30BA9D"/><path d="M92 62c10 8 13 18 13 34v14H88V74c0-7 1-10 4-12z" fill="#F1F1F1"/><path d="M8 122h114v50H8z" fill="#fff"/><g fill="none" stroke="#1D273F" stroke-width="5"><circle cx="48" cy="149" r="12"/><circle cx="74" cy="141" r="7"/><circle cx="84" cy="158" r="5"/></g></svg>' };

/* שלב 1: הרשמה */
const form = () => {
  const T = 6.4, a = scene(T), f = (y, n, w, t) => `<span style="right:26px;top:${y}px;font-size:16px;color:#596071">${n}</span><div style="${at(26, y + 22, 268, 50)};background:#F1F2F5;border-radius:14px"><i class="v-a" ${a([[t, 'transform:scaleX(0)', OUT], [t + .6, 'transform:scaleX(1)'], [5.7, 'transform:scaleX(1)'], [5.9, 'transform:scaleX(0)']], `right:16px;top:20px;width:${w}px;height:10px;border-radius:6px;background:#1D273F;transform-origin:100% 50%`)}></i></div>`;
  return { rest: 5, h: `<div class="v-card" style="${at(70, 34, 320, 392)}"><b style="right:26px;top:26px;font:700 27px/1 'Tel Aviv'">מצטרפים לקהילה</b>${f(78, 'שם', 130, .5)}${f(160, 'טלפון', 160, 1.3)}${f(242, 'עיר', 90, 2.1)}
    <div class="v-add v-a" ${a([[3.3, 'transform:none'], [3.42, 'transform:scale(.95)'], [3.7, 'transform:none']], at(26, 326, 268, 48))}>הרשמה<div class="v-in v-a" ${a([[3.45, 'clip-path:circle(0% at 50% 50%);opacity:1'], [4, 'clip-path:circle(75% at 50% 50%);opacity:1'], [5.7, 'clip-path:circle(75% at 50% 50%);opacity:1'], [6, 'clip-path:circle(75% at 50% 50%);opacity:0']])}><i class="v-a" ${a([[3.7, 'transform:scale(.3)', POP], [4.1, 'transform:none']])}>${check}</i>נרשמתם</div></div></div>${tap(a, 190, 384, 3.3)}` };
};
/* שלב 4: איסוף */
const pickup = () => {
  const T = 7, a = scene(T), out = 6.3;
  return { rest: 5, h: `<div class="v-card" style="${at(60, 92, 340, 320)};overflow:hidden"><svg viewBox="0 0 340 320"><path fill="#E7EAF0" d="M0 0h340v320H0z"/><g stroke="#fff" stroke-width="20" fill="none"><path d="M-10 96h360M-10 226h360M92-10v340M236-10v340"/></g><g fill="#D5DAE3"><rect x="112" y="116" width="104" height="90" rx="10"/><rect x="14" y="116" width="58" height="90" rx="10"/><rect x="256" y="20" width="70" height="56" rx="10"/><rect x="112" y="246" width="104" height="60" rx="10"/></g>
      <path d="M46 262V226h190V150" fill="none" stroke="#1D273F" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" pathLength="100" class="v-a" ${a([[2.59, 'stroke-dasharray:0 110;opacity:0'], [2.6, 'stroke-dasharray:0 110;opacity:1'], [3.8, 'stroke-dasharray:100 110;opacity:1'], [out, 'stroke-dasharray:100 110;opacity:1'], [out + .3, 'stroke-dasharray:100 110;opacity:0']])}/><g transform="translate(22 254)"><path d="M0 20 24 0l24 20v28H0z" fill="#1D273F"/><path d="M18 30h12v18H18z" fill="#fff"/></g></svg></div>
    <div class="v-a" ${a([[1.9, 'transform:translateY(-70px);opacity:0', OUT], [2.5, 'transform:none;opacity:1'], [3.8, 'transform:none;opacity:1'], [3.95, 'transform:translateY(-12px);opacity:1'], [4.2, 'transform:none;opacity:1'], [out, 'transform:none;opacity:1'], [out + .3, 'transform:none;opacity:0']], at(256, 148, 80, 100))}><svg viewBox="0 0 80 100"><path d="M40 98C20 74 4 60 4 38a36 36 0 0 1 72 0c0 22-16 36-36 60z" fill="#F04F52"/><g transform="translate(20 17) scale(1.66)" fill="none" stroke="#1D273F" stroke-width="2.2" stroke-linejoin="round"><path d="M5 8.5h14l1 11.5H4zM8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5"/></g></svg></div>
    <div class="v-card v-a" ${a([[.4, 'transform:translateY(-130px)', OUT], [1.1, 'transform:none'], [out, 'transform:none', E], [out + .5, 'transform:translateY(-130px)']], at(40, 40, 380, 88))}><span class="v-a" ${a([[1.1, 'transform:none'], [1.2, 'transform:rotate(16deg)'], [1.35, 'transform:rotate(-14deg)'], [1.5, 'transform:rotate(9deg)'], [1.65, 'transform:none']], 'right:14px;top:14px;width:60px;height:60px;border-radius:50%;background:#1D273F;color:#30BA9D;padding:14px')}>${bell}</span><b style="right:90px;top:31px;font-size:25px;white-space:nowrap">ההזמנה שלך מחכה לך</b></div>` };
};

/* ההירו, לפי "הירו - הצעה חדשה" בפיגמה (2026-12-21): סיכום קנייה, כרטיס הגזר, סכום, תווית ומתג.
   תנועה עדינה ואיטית: בכל רגע זז דבר אחד, מעברים של כשנייה, ומנוחה ארוכה לפני האיפוס */
const put = (x, y, s, i) => `<div class="p-in" style="position:absolute;left:${x}px;top:${y}px;transform:scale(${s});transform-origin:0 0">${parts[i].h}</div>`;
const SOFT = 'cubic-bezier(.45,0,.25,1)';
const hero = small => {
  const PACE = .7, end = 8.4 * PACE, T = end + 4, sc = scene(T), a = (keys, extra) => sc(keys.map(([t, ...k]) => [t * PACE, ...k]), extra); // PACE = קצב הסיפור כולו: 1 = 8.4 שניות, 0.7 = 5.9 שניות. כל השניות כאן למטה כתובות לפי 1
  // הסיפור נגמר ב-end, והלב ממשיך לפעום עוד 4 שניות. רץ פעם אחת בטעינה ונשאר במצב הסופי (2026-12-22, דינה)
  const thumbs = ['<path d="M13 15 18 8h10l5 7v23H13z" fill="#8D95A3"/><path d="M13 22h20v9H13z" fill="#fff"/>', '<path d="M14 17h18v19a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z" fill="#B4BAC6"/><path d="M13 10h20v6H13z" fill="#8D95A3"/>', '<path d="M10 30c0-9 5-14 13-14s13 5 13 14v2a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="#B4BAC6"/><path d="m17 20 3 5m3-6 3 6" stroke="#8D95A3" stroke-width="2.4" stroke-linecap="round"/>'];
  // כל המידות מהפיגמה, "הירו - הצעה חדשה", ב-1:1 (2026-12-22)
  const cross = (s, w, minus) => `<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"><path d="M${w / 2} ${s / 2}H${s - w / 2}${minus ? '' : `M${s / 2} ${w / 2}V${s - w / 2}`}"/></svg>`;
  const pl = `<i class="h-pl">${cross(12, 2)}</i>`;
  const inner = (k, w, at = '') => `<span class="h-th v-a" ${at}><svg viewBox="0 0 46 46">${thumbs[k]}</svg></span>${bar(w[0])}${bar(w[1])}`;
  // כניסה: האלמנט כבר על המסך, קצת מחוץ למקום, ומתיישב. n = הסדר, x/y/deg = מאיפה, ox/oy = מרכז הסיבוב. הקצב ב-home.css (.h-in)
  const land = (n, x, y, deg, ox, oy, html) => `<div class="h-in" style="--i:${n};--x:${x}px;--y:${y}px;--r:${deg}deg;transform-origin:${ox}px ${oy}px">${html}</div>`;
  // כמו בסיפור "סל הקניות": השורות ישרות, ורק העליונה לבנה, מורמת ובאלכסון קל, מההתחלה ועד הסוף. כל כרטיס בתורו מתרומם, עף אל המחיר ונבלע בו, ואז השורה מקבלת V והסכום עולה
  const put = [1.2, 2.7, 4.2], hit = put.map(t => t + .95), px = small ? -65 : -85; // מתי כל כרטיס יוצא, מתי הוא מגיע, וכמה המחיר שמאלה ממנו
  const up = (x, y, d, s = 1.035) => `transform:translate(${x}px,${y}px) rotate(${d}deg) scale(${s})`;
  const flat = 'transform:none;background:#F1F2F5;box-shadow:0 0 0 #0f162800', air = ';background:#fff;box-shadow:0 8px 20px #0f16281a', tilt = up(-1, -10, -3) + air;
  const base = (k, y, w) => `${k ? '' : `<div class="h-row" style="top:${y}px"></div>`}<div class="h-row${k ? '' : ' h-top'}" style="top:${y}px;${k ? '' : tilt}">${inner(k, w)}${pl}<i class="h-ok v-a" ${a([[hit[k], 'transform:scale(0)', POP], [hit[k] + .45, 'transform:none']])}>${check}</i></div>`;
  const fly = (k, y, w) => `<div class="h-row v-a" ${a([[put[k], k ? flat : tilt, OUT], [put[k] + .35, up(-5, -18, -3.6, 1.06) + air, 'cubic-bezier(.5,0,.75,.4)'], [hit[k], up(px, -y - 28.5, 0, .16) + air], [hit[k] + .06, up(px, -y - 28.5, 0, 0) + air]], `top:${y}px`)}>${inner(k, w, a([[put[k], `background:${k ? '#fff' : '#F1F2F5'}`, SOFT], [put[k] + .3, 'background:#F1F2F5']]))}${pl}</div>`;
  const goods = [[0, 87, [147, 92]], [1, 158, [118, 146]], [2, 229, [132, 78]]];
  const rows = goods.map((g, k) => land(1.5 + k * 1.6, 0, 22, 0, 215, g[1] + 30, base(...g) + fly(...g))).join(''); // כל שורה עולה ישר למקומה, אחת אחרי השנייה
  const bump = s => a(hit.flatMap(t => [[t, 'transform:none'], [t + .16, `transform:scale(${s})`, OUT], [t + .7, 'transform:none']]));
  const sum = (x, y) => land(0, 38, -8, 2, x + 215, y + 157, `<div class="h-sum" style="left:${x}px;top:${y}px"><small>משפחת ישראלי</small><p>סיכום קניה</p>${rows}</div>`);
  const tot = (x, y) => land(3, 0, -34, -3, x + 136, y + 34, `<div class="h-tot" style="left:${x}px;top:${y}px"><em>-36%</em><b class="v-a" ${bump(1.08)}><b class="v-num v-a" ${a([[hit[0], '--n:231', SOFT], [hit[0] + 1.3, '--n:243', SOFT], [hit[1] + 1.3, '--n:255', SOFT], [hit[2] + 1.3, '--n:267']])}></b>.50</b></div>`);
  const tog = (x, y) => land(7, 0, 0, 0, x + 123, y + 37, `<div class="h-tog" style="left:${x}px;top:${y}px"><span class="h-tg v-a" ${a([[1.5, 'background:#CDD2DC;color:#fff', SOFT], [4, 'background:#30BA9D;color:#1D273F']])}><b class="v-a" ${a([[1.5, 'transform:none', SOFT], [4, 'transform:translateX(58px)']])}>קונים חכם</b><i class="v-a" ${a([[1.5, 'transform:none', SOFT], [4, 'transform:translateX(-169px)']])}></i></span></div>`);
  const carrot = '<svg viewBox="380 36 360 501"><path d="M542 38c34 24 48 92 28 156l-25 22c-20-30-42-122-3-178z" fill="#B4BAC6"/><path d="M387 126c44-8 90 8 114 44l29 44-15 14c-66-6-120-44-128-102z" fill="#B4BAC6"/><path d="M443 47c57 16 112 94 106 158l-20 11c-50-31-94-96-86-169z" fill="#596071"/><path d="M527 214c25-18 53-28 78-28 27 0 43 10 55 30 40 69 62 184 72 298 1 19-17 25-31 15C615 465 530 385 486 320c-24-35-8-75 41-106z" fill="#8D95A3"/><path d="m528 315 59-31m35 41 45-24m-71 110 41-23" stroke="#B4BAC6" stroke-width="15" fill="none"/></svg>';
  const pale = carrot.replace(/#8D95A3|#596071|#B4BAC6/g, c => ({ '#8D95A3': '#B4BAC6', '#596071': '#8D95A3', '#B4BAC6': '#C9CDD7' })[c]);
  const st = 'm12 2.2 2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.4l-6.1 3.4L7.300 14 2.2 9.300l6.900-.8z';
  const stars = `<svg class="h-st" viewBox="0 0 133 24" stroke-width="1.6" stroke-linejoin="round"><path d="${st}" fill="#E0E4EA" stroke="#E0E4EA"/><g fill="#FFD02E" stroke="#FFD02E"><path d="${st}" style="clip-path:inset(-2px -2px -2px 30%)"/>${[1, 2, 3, 4].map(i => `<path d="${st}" transform="translate(${i * 27.2})"/>`).join('')}</g></svg>`;
  // התראה: יוצאת מתחת למחיר אחרי שהמוצר האחרון נכנס, והפעמון מצלצל. המיקום מהפיגמה, לפי דינה (node 18278-2)
  const note = (x, y) => `<div class="h-note v-a" ${a([[6.5, 'transform:scale(0)', POP], [7, 'transform:none']], `left:${x}px;top:${y}px`)}><i><svg class="v-a" viewBox="0 0 24 24" ${a([[7.10, 'transform:rotate(0deg)'], [7.27, 'transform:rotate(16deg)'], [7.44, 'transform:rotate(-13deg)'], [7.61, 'transform:rotate(10deg)'], [7.78, 'transform:rotate(-7deg)'], [7.95, 'transform:rotate(4deg)'], [8.12, 'transform:rotate(0deg)']])}><path d="M12 3a6 6 0 0 0-6 6v4.500L4 17h16l-2-3.500V9a6 6 0 0 0-6-6z" fill="currentColor" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round"/><path d="M9.500 20a2.600 2.600 0 0 0 5 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></i><span><b>הקניה הצליחה</b>היא תחכה בנקודת האיסוף</span><em class="h-x v-a" ${a([[7.9, 'transform:scale(0)', POP], [8.35, 'transform:none']])}><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m1.500 1.500 9 9m0-9-9 9"/></svg></em></div>`; // ה-X מופיע כשהסיפור נגמר. סוגר את ההתראה, ואחרי 2 שניות הכול רץ שוב
  const press = 2.3; // הלחיצה על הפלוס
  const beat = Array.from({ length: Math.floor((T - 1.3) / 1.4) }, (_, i) => 1.3 + i * 1.4).flatMap(t => [[t, 'transform:none', SOFT], [t + .45, 'transform:scale(1.1)', SOFT], [t + 1.2, 'transform:none']]).map(([t, ...k]) => [t / PACE, ...k]);
  const prod = (x, y) => land(1, -40, 12, -2.5, x + 140, y + 171, `<div class="h-prod" style="left:${x}px;top:${y}px"><div class="h-pic"></div>${bar(108)}${bar(66)}<b class="h-pr v-num v-a" ${a([[press, '--n:32', SOFT], [press + 2.4, '--n:64']])}></b>
     <div class="h-step">${cross(9, 2)}<b class="v-num v-a" ${a([[press, '--n:1', 'step-end'], [press + .05, '--n:2']])}></b>${cross(9, 2, 1)}</div><i class="h-add v-a" ${a([[press - .3, 'transform:none', SOFT], [press, 'transform:scale(.82)', OUT], [press + .22, 'transform:scale(1.14)', SOFT], [press + .6, 'transform:none']])}>${cross(22, 2.7)}</i></div>${tap(a, x + 38, y + 304, press)}`) + land(2, 6, -46, -12, x + 128, y + 60, `<div class="h-car v-a" ${a([[press + .7, 'transform:none', SOFT], [press + 1.4, 'transform:translate(-33px,17px) rotate(-3deg) scale(1.08)', SOFT], [press + 1.8, 'transform:translate(-30px,14px) scale(1.08)'], [6.3, 'transform:translate(-30px,14px) scale(1.08)', SOFT], [7.7, 'transform:translate(-8px,8px) scale(1)']], `left:${x + 67.7}px;top:${y - 24}px`)}>${carrot}</div><div class="h-car v-a" ${a([[press + .1, 'transform:translate(230px,-6px) rotate(24deg) scale(1.08)', SOFT], [press + 1.3, 'transform:translate(2px,-20px) rotate(-5deg) scale(1.14)', SOFT], [press + 1.7, 'transform:translate(8px,-12px) scale(1.08)'], [6.2, 'transform:translate(8px,-12px) rotate(0deg) scale(1.08)', SOFT], [7.5, 'transform:translate(230px,-6px) rotate(14deg) scale(1.08)']], `left:${x + 67.7}px;top:${y - 24}px`)}>${pale}</div>`) + land(5, -26, -18, -14, x, y + 38, `<div class="h-heart v-a" ${a(beat, `left:${x - 26}px;top:${y + 12}px`)}><svg viewBox="0 0 24 24"><path d="M12 21.500 3.400 13A5.500 5.500 0 0 1 11.200 5.200l.8.8.8-.8A5.500 5.500 0 0 1 20.600 13z" fill="#F04F52" stroke="#F04F52" stroke-width="1.200" stroke-linejoin="round"/><path d="M7.400 6.900A3.300 3.300 0 0 0 4.900 10" stroke="#FEB6C6" stroke-width="1.700" stroke-linecap="round" fill="none"/></svg></div>`) + land(4, -44, 0, -3, x + 33, y + 157, `<div class="h-rate" style="left:${x - 50}px;top:${y + 136}px"><b>4.8</b>${stars}</div>`);
  const sp = (x, y, d, s = 1) => `transform:translate(${x}px,${y}px) rotate(${d}deg) scale(${s})`;
  const neu = (x, y) => land(6, 42, 16, 3, x + 156, y + 48, `<div class="h-new" style="left:${x}px;top:${y}px"><b class="v-a" ${a([[1.2, 'transform:translate(0,-26px) scale(1.85)', 'cubic-bezier(.45,0,.2,1)'], [3.9, 'transform:none']])}><b class="v-num v-a" ${a([[.7, '--n:0', 'cubic-bezier(.3,.4,.6,1)'], [3, '--n:14']])}></b></b><span><small>עלו השבוע</small>מוצרים חדשים</span></div>`) + `<svg class="h-spark v-a" viewBox="0 0 24 24" ${a([[1.9, sp(-284, -48, 0, 0), POP], [2.4, sp(-284, -48, 0), 'cubic-bezier(.45,0,.75,.75)'], [5, sp(-12, -48, 290), 'linear'], [5.08, sp(-3.5, -44.5, 300), 'linear'], [5.16, sp(0, -36, 310), 'cubic-bezier(.25,.4,.3,1)'], [6, sp(0, 0, 360)]], `left:${x + 297}px;top:${y + 33}px`)}><path d="M12 1c1.200 6.800 4.200 9.800 11 11-6.800 1.200-9.800 4.200-11 11-1.200-6.800-4.200-9.800-11-11 6.800-1.200 9.800-4.200 11-11z" fill="#FFD02E" stroke="#FFD02E" stroke-width="2" stroke-linejoin="round"/></svg>`;
  const last = `<i class="h-end" style="animation-duration:${end}s"></i>`; // מסמן מתי הסיפור נגמר, ואז הקומפוזיציה נפתחת ללחיצות
  return small ? { rest: T - .05, w: 461, hh: 460, h: last + sum(30, 33) + tot(0, 0) + tog(150, 370) }
    : { rest: T - .05, w: 720, hh: 500, h: last + prod(50, 114) + sum(289, 33) + tot(240, 0) + note(193, 63) + neu(371, 314) + tog(344.5, 414.6) };
};

/* המסך של "מי אנחנו" */
const app = () => {
  const T = 9, a = scene(T), t1 = .8, t2 = 2.6, t3 = 4.6, out = 8.2, I = { h: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>', t: '<path d="M4 4h8l8 8-8 8-8-8zM8.5 8.5h.01"/>', b: '<path d="M5 8.5h14l1 11.5H4zM8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5"/>', l: '<path d="M5 4h14v16H5zM9 9h6M9 14h6"/>', p: '<path d="M12 21c-4-5-7-7.5-7-11.5a7 7 0 0 1 14 0C19 13.5 16 16 12 21z"/><circle cx="12" cy="9.5" r="2.3"/>' };
  return { rest: 7, h: `<div class="board app"><div class="pt m"></div><div class="pt c"></div><div class="pt n"></div><div class="frame"><div class="scr">
    <div class="menu"><b>הקניה שלי</b><div class="mi">${ic(I.h)}ראשי</div><div class="mi">${ic(I.t)}מבצעים</div>
      <div class="mi up v-a" ${a([[t1, 'transform:none;box-shadow:0 0 0 0 #0f162800', OUT], [t1 + .6, 'transform:translateX(34px) scale(1.06);box-shadow:0 24px 34px -16px #0f162880'], [out, 'transform:translateX(34px) scale(1.06);box-shadow:0 24px 34px -16px #0f162880'], [out + .5, 'transform:none;box-shadow:0 0 0 0 #0f162800']])}>${ic(I.b)}הסל שלי<u class="v-a" ${a([[t1 + .6, 'transform:none'], [t1 + .75, 'transform:scale(1.3)', OUT], [t1 + 1.1, 'transform:none']])}><span class="v-num v-a" ${a([[t1 + .65, '--n:2', 'step-end'], [t1 + .7, '--n:3'], [out + .4, '--n:3', 'step-end'], [out + .5, '--n:2']])}></span></u></div>
      <div class="mi">${ic(I.l)}ההזמנות שלי</div><div class="mi">${ic(I.p)}נקודת איסוף</div></div>
    <div class="main-s"><b>מה קונים השבוע?</b>
      <div class="r3"><div class="cd"><span>המכירה הבאה</span><b class="w">רביעי בערב</b></div><div class="cd k"><span>מוצרים חדשים</span><b>14</b></div>
        <div class="cd"><span>החיסכון שלי</span><svg class="gr" viewBox="0 0 340 78" preserveAspectRatio="none" fill="none" stroke-width="6" stroke-linecap="round"><path d="M340 60C300 70 280 44 240 50S190 72 150 58 90 40 60 52 20 60 0 48" stroke="#E1E5EC"/><path class="v-a" ${a([[t2 - .01, 'stroke-dasharray:0 110;opacity:0'], [t2, 'stroke-dasharray:0 110;opacity:1'], [t2 + 1, 'stroke-dasharray:100 110;opacity:1'], [out, 'stroke-dasharray:100 110;opacity:1'], [out + .4, 'stroke-dasharray:100 110;opacity:0']])} d="M340 66C290 62 280 40 235 46S165 34 110 14" pathLength="100" stroke="#F04F52"/></svg>
          <div class="bub v-a" ${a([[t2 + .9, 'transform:scale(.4);opacity:0', POP], [t2 + 1.3, 'transform:none;opacity:1'], [out, 'transform:none;opacity:1'], [out + .3, 'transform:none;opacity:0']], 'transform-origin:36px 110%')}>חסכתם ₪45</div></div></div>
      <div class="r4">${[['milk', 6], ['jam', 11], ['rice', 8], ['soap', 24]].map(([k, p]) => `<div class="cd pr"><i>${goods[k]}</i>${bar(90)}<b dir="ltr">₪${p}</b></div>`).join('')}</div></div></div></div>
    <div class="note v-a" ${a([[t3, 'transform:translateY(-36px) scale(.94);opacity:0', OUT], [t3 + .6, 'transform:none;opacity:1'], [out, 'transform:none;opacity:1'], [out + .4, 'transform:translateY(-20px);opacity:0']])}><i class="v-a" ${a([[t3 + .6, 'transform:none'], [t3 + .7, 'transform:rotate(16deg)'], [t3 + .85, 'transform:rotate(-14deg)'], [t3 + 1, 'transform:rotate(9deg)'], [t3 + 1.15, 'transform:none']])}>${bell}</i>ההזמנה מוכנה לאיסוף</div></div>` };
};

/* הרכבה */
const phone = matchMedia('(max-width:767px)');
const show = (el, s) => { el.innerHTML = s.w ? `<div class="board${s.hh ? '' : ' v-sc'}" style="width:${s.w}px;height:${s.hh || s.w}px">${s.h}</div>` : s.h; el.dataset.rest = s.rest; };
const steps = { form, product: V.product, meter: V.meter, pickup };
$$('[data-scene]').forEach(el => { const s = steps[el.dataset.scene](); show(el, { h: s.h, rest: s.rest, w: 460 }); el.setAttribute('aria-hidden', 'true'); });
const big = hero(false), small = hero(true), setHero = () => { $('#hero').classList.remove('live'); $('#hero').setAttribute('role', 'img'); show($('#hero'), phone.matches ? small : big); }; setHero();
show($('#app'), app());
$('.homes').innerHTML = Array.from({ length: 50 }, (_, k) => `<svg viewBox="0 0 40 40" style="--k:${k}"${k === 27 ? ' class="m"' : ''}><path d="M20 2 38 17v19a3 3 0 0 1-3 3H25V27H15v12H5a3 3 0 0 1-3-3V17z"/></svg>`).join('');
const wa = scene(6), P = ['M1000 0v30q0 35-35 35H635q-35 0-35 35v30', 'M600 0v130', 'M200 0v30q0 35 35 35h330q35 0 35 35v30'];
$('.join').innerHTML = `<svg class="lines" viewBox="0 0 1200 130" preserveAspectRatio="none">${P.map(d => `<path class="ln" d="${d}"/>`).join('')}${P.map((d, i) => `<path class="dot v-a" pathLength="100" ${wa([[i * 2, 'stroke-dasharray:10 200;stroke-dashoffset:10;opacity:0'], [i * 2 + .05, 'stroke-dasharray:10 200;stroke-dashoffset:8;opacity:1'], [i * 2 + 1.1, 'stroke-dasharray:10 200;stroke-dashoffset:-90;opacity:1'], [i * 2 + 1.15, 'stroke-dasharray:10 200;stroke-dashoffset:-90;opacity:0']])} d="${d}"/>`).join('')}</svg><div class="cart v-a" ${wa([0, 1, 2].flatMap(i => [[i * 2 + 1.05, 'transform:none'], [i * 2 + 1.2, 'transform:scale(1.1)', OUT], [i * 2 + 1.6, 'transform:none']]))}>${bag}</div>`;
$('.join').dataset.rest = 1.8;
$('.deals .grid').innerHTML = [['oil', 'שמן זית כתית', '750 מ"ל', 32, 39], ['milk', 'חלב טרי', '1 ליטר', 6, 8], ['jam', 'ריבת דובדבנים', '340 גרם', 11, 14], ['rice', 'אורז פרסי', '1 ק"ג', 8, 10], ['soap', 'נוזל כביסה', '3 ליטר', 24, 31]].map(([k, n, u, p, o], i) =>
  `<article class="item${i ? '' : ' main'}"><span class="off">-${Math.round((1 - p / o) * 100)}%</span><div class="pic" aria-hidden="true">${goods[k]}</div><h3>${n}</h3><p class="u">${u}</p><p class="p"><b>₪${p}</b><s dir="ltr">₪${o}</s></p><a class="add" href="#" data-missing aria-label="${n}, להזמנה במערכת">${i ? plus : plus.replaceAll('#F04F52', '#1D273F').replaceAll('#B3262F', '#30BA9D')}</a></article>`).join('');
$('.bigplus').innerHTML = plus;
document.head.append(Object.assign(document.createElement('style'), { textContent: css.slice(from).join('\n') }));

/* התאמת הלוחות לגודל המסך */
const fits = $$('.fit'), place = el => { const b = el.firstElementChild, w = b.offsetWidth, h = b.offsetHeight, s = Math.min(el.clientWidth / w, el.clientHeight / h); b.style.transform = `translate(${(el.clientWidth - w * s) / 2}px,${(el.clientHeight - h * s) / 2}px) scale(${s})`; };
const ro = new ResizeObserver(es => es.forEach(e => place(e.target))); fits.forEach(e => ro.observe(e));
phone.addEventListener('change', () => { clearTimeout(wait); setHero(); fits.forEach(place); });

/* תנועה: רק מה שנראה, עם כפתור עצירה */
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, stop = $('.stop'), live = [...fits, $('.join')], seen = new Set(); let on = !calm, again = false, wait = 0; // again = ההירו רץ שוב אחרי ה-X, גם אם שאר התנועה בדף נעצרה
const draw = () => { live.forEach(e => e.style.setProperty('--play', (on || (again && e.id === 'hero')) && seen.has(e) ? 'running' : 'paused')); stop.setAttribute('aria-label', on ? 'לעצור את התנועה' : 'להפעיל את התנועה'); stop.innerHTML = `<svg viewBox="0 0 18 18"><path d="${on ? 'M3 2h4v14H3zM11 2h4v14h-4z' : 'M4 1v16l12-8z'}"/></svg>`; };
if (calm) live.forEach(e => e.style.setProperty('--from', `-${e.dataset.rest}s`));
stop.addEventListener('click', () => { on = !on; draw(); });
const io = new IntersectionObserver(es => { es.forEach(e => seen[e.isIntersecting ? 'add' : 'delete'](e.target)); draw(); }, { threshold: .15 }); live.forEach(e => io.observe(e)); draw();

/* המספר והבתים */
const num = $('.count');
new IntersectionObserver(([e], o) => {
  if (!e.isIntersecting) return; o.disconnect(); $('.homes').classList.add('on'); if (calm) return;
  const t0 = performance.now(), go = t => { const p = Math.max(0, Math.min(1, (t - t0) / 1600)); num.textContent = Math.round(50000 * (1 - (1 - p) ** 3)).toLocaleString('en'); if (p < 1) requestAnimationFrame(go); };
  requestAnimationFrame(go);
}, { threshold: .4 }).observe($('.proof .wrap'));

/* ערימת השלבים: כל כרטיס שמתכסה קטן ומתכהה מעט */
const li = $$('.stack li'), roll = () => {
  const r = li.map(e => e.getBoundingClientRect().top), pin = li.map(e => parseFloat(getComputedStyle(e).top) || 0), h = li[0].offsetHeight;
  li.forEach((e, i) => { let p = 0; for (let j = i + 1; j < li.length; j++) p += Math.max(0, Math.min(1, 1 - (r[j] - pin[j]) / h)); e.firstElementChild.style.cssText = p && !calm ? `transform:scale(${1 - .035 * p});filter:brightness(${1 - .07 * p})` : ''; });
};
let tick = 0; addEventListener('scroll', () => { tick ||= requestAnimationFrame(() => { tick = 0; roll(); }); }, { passive: true }); roll();
$$('[data-missing]').forEach(e => e.addEventListener('click', ev => ev.preventDefault())); // הכתובות עוד חסרות
/* ההירו אחרי שהסיפור נגמר: הפלוס, המתג והלב לחיצים (2026-12-22, דינה) */
const scn = $('#hero'), acts = { '.h-add': 'להוסיף גזר לסל', '.h-tg': 'קונים חכם', '.h-heart': 'סימון כמועדף', '.h-x': 'לסגור את ההתראה ולהפעיל את ההדמיה שוב' };
const lead = [[-8, 8, 0], [12, 10, 6.4], [22, 11, 6.4], [34, 12, 6.4]]; // הגזר הקדמי זז מעט ימינה ככל שהערימה גדלה, כדי שהעלים לא ייכנסו מתחת ללב: x, y, סיבוב
const pile = [[-25, 18, 6.4, 1], [-30.5, -5.4, -3.1, 0], [-62.7, 15.5, -3.1, 1]]; // הגזרים שמאחוריו, מהקרוב לרחוק, ביחס אליו: x, y, סיבוב, בהיר. הזוויות והמרווחים מהפיגמה של דינה (node 18205-553, "ה. שני גזרים באלכסון")
let qty = 2, extra = [], busy = false;
const ms = n => calm ? 1 : n, setN = (q, v) => { const e = scn.querySelector(q); if (e) e.style.setProperty('--n', v); }, count = q => { qty = q; setN('.h-step b', q); setN('.h-pr', q * 32); };
const wake = () => {
  if (scn.classList.contains('live')) return;
  extra = []; busy = false; count(2); scn.classList.add('live'); scn.setAttribute('role', 'group'); if (again) { again = false; draw(); }
  const btns = Object.entries(acts).flatMap(([q, name]) => { const e = scn.querySelector(q); if (!e) return []; e.dataset.act = q.slice(3); e.setAttribute('role', 'button'); e.tabIndex = 0; e.setAttribute('aria-label', name); return [e]; });
  scn.querySelector('.h-tg').setAttribute('aria-pressed', 'true');
  Object.keys(toys).forEach(q => scn.querySelectorAll(q).forEach(e => { e.classList.add('toy'); e.dataset.toy = q; }));
  scn.querySelectorAll('.board *').forEach(e => { if (!btns.some(b => b === e || b.contains(e) || e.contains(b))) e.setAttribute('aria-hidden', 'true'); });
};
const act = {
  x: e => { // ההתראה חוזרת אל מתחת למחיר, ושתי שניות אחרי הלחיצה הסיפור רץ מההתחלה
    const n = e.closest('.h-note'); n.inert = true; n.animate({ scale: [1, 1.03, 0] }, { duration: ms(380), easing: 'ease-in', fill: 'forwards' });
    clearTimeout(wait); wait = setTimeout(() => { setHero(); place(scn); if (calm) return wake(); again = true; draw(); }, 2000);
  },
  tg: e => e.setAttribute('aria-pressed', String(!e.classList.toggle('is-off'))),
  heart: e => { // הלב והעיגול פועמים יחד פעם אחת, ולבבות קטנים יוצאים מאחוריהם ועפים למעלה. הם מצוירים בגודל מלא ורק קטנים, ולכן תמיד חדים
    go(e, { scale: [1, .92, 1.1, 1] }, 600);
    [[-34, -78, 24, -18], [4, -104, 30, 8], [40, -84, 20, 22], [-58, -40, 18, -30], [22, -58, 16, 14], [-14, -132, 18, -8]].forEach(([x, y, s, d], n) => {
      const t = document.createElement('i'); t.className = 'h-love'; t.setAttribute('aria-hidden', 'true');
      t.style.cssText = `left:${e.offsetLeft + 26 - s / 2}px;top:${e.offsetTop + 26 - s / 2}px;width:${s}px;height:${s}px`;
      t.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 21.500 3.400 13A5.500 5.500 0 0 1 11.200 5.200l.8.8.8-.8A5.500 5.500 0 0 1 20.600 13z" fill="${n % 3 === 1 ? '#FEB6C6' : '#F04F52'}"/></svg>`;
      e.before(t);
      const f = (k, z) => `translate(${x * k}px,${y * k}px) rotate(${d * k}deg) scale(${z})`;
      t.animate([{ transform: f(0, .4), easing: 'cubic-bezier(.2,.7,.4,1)' }, { transform: f(.72, 1), offset: .5, easing: 'cubic-bezier(.4,0,.7,.6)' }, { transform: f(1, 0) }], { duration: ms(1500), delay: ms(n * 90), fill: 'both' }).finished.then(() => t.remove());
    });
  },
  add: e => {
    if (busy) return;
    e.animate([{ transform: 'none' }, { transform: 'scale(.82)', offset: .3 }, { transform: 'scale(1.12)', offset: .65 }, { transform: 'none' }], { duration: ms(420) });
    const cars = scn.querySelectorAll('.h-car.v-a'), front = cars[0], at = ([x, y, d]) => `translate(${x}px,${y}px) rotate(${d}deg)`;
    const move = (e, to, k = {}) => { const from = k.from || getComputedStyle(e).transform; e.style.animation = 'none'; e.style.transform = to; return e.animate([{ transform: from }, { transform: to }], { duration: ms(k.d || 850), easing: 'cubic-bezier(.3,1.2,.45,1)' }); };
    const spread = () => { const l = lead[extra.length]; move(front, at(l)); extra.forEach((e, i) => { const p = pile[i], to = at([l[0] + p[0], l[1] + p[1], p[2]]); move(e, to, i === extra.length - 1 ? { from: 'translate(230px,-6px) rotate(24deg)' } : {}); }); };
    if (extra.length === pile.length) { // הערימה מלאה: הגזרים מתפזרים, וחוזרים להתחלה
      busy = true; count(2); const old = extra; extra = []; move(front, at(lead[0]), { d: 1000 });
      Promise.all(old.map((c, n) => c.animate([{ transform: c.style.transform }, { transform: `${c.style.transform} translateY(-22px)`, offset: .25 }, { transform: `translate(${[150, -170, 40][n]}px,${[-150, -90, 230][n]}px) rotate(${[140, -160, 200][n]}deg) scale(0)` }], { duration: ms(900), delay: ms(n * 60), easing: 'cubic-bezier(.45,0,.55,1)', fill: 'both' }).finished)).then(() => { old.forEach(c => c.remove()); busy = false; });
      return;
    }
    const c = cars[pile[extra.length][3]].cloneNode(true); // 0 = הכהה, 1 = הבהיר
    c.classList.remove('v-a'); c.classList.add('more'); (extra.at(-1) || front).before(c); extra.push(c); count(qty + 1); spread();
  },
};
/* כל שאר האלמנטים מגיבים ללחיצה בתנועה קטנה משלהם. translate/rotate/scale נפרדים, כדי לא לדרוס את transform של המצב הסופי */
const go = (e, k, d = 600, delay = 0) => e && e.animate(k, { duration: ms(d), delay: ms(delay), easing: 'ease-in-out' });
const toys = {
  '.h-prod': e => go(e, { rotate: ['0deg', '-1.6deg', '1.1deg', '-.5deg', '0deg'] }, 700),
  '.h-sum': e => go(e, { rotate: ['0deg', '1.4deg', '-1deg', '.4deg', '0deg'] }, 700),
  '.h-row:has(.h-ok)': e => { go(e, { translate: ['0 0', '-9px 0', '4px 0', '0 0'] }); go(e.querySelector('.h-ok'), { scale: [1, 1.35, .92, 1] }, 600, 120); },
  '.h-tot': e => { go(e, { scale: [1, .97, 1.04, 1] }); go(e.querySelector('em'), { rotate: ['0deg', '-14deg', '10deg', '-5deg', '0deg'] }, 700); },
  '.h-note': e => { go(e, { translate: ['0 0', '0 -6px', '0 1px', '0 0'] }); go(e.querySelector('svg'), { rotate: ['0deg', '20deg', '-17deg', '12deg', '-7deg', '0deg'] }, 900); },
  '.h-car': e => go(e, { rotate: ['0deg', '-11deg', '8deg', '-4deg', '0deg'], translate: ['0 0', '0 -8px', '0 0', '0 0', '0 0'] }, 800),
  '.h-rate': e => { go(e, { scale: [1, .97, 1.03, 1] }); e.querySelectorAll('g path').forEach((p, i) => go(p, { translate: ['0 0', '0 -8px', '0 1px', '0 0'] }, 520, i * 80)); },
  '.h-new': e => { go(e, { scale: [1, .98, 1.02, 1] }); go(e.querySelector('b'), { scale: [1, 1.3, .95, 1] }, 700); },
  '.h-spark': e => go(e, { rotate: ['0deg', '360deg'], scale: [1, 1.6, 1] }, 900),
};
/* הזמנה ללחוץ: כל 2.6 שניות אחד מהשלושה קופץ קפיצה קטנה, בתורו. מי שכבר לחצו עליו מפסיק להזמין. נעצר עם כפתור העצירה ומחוץ למסך */
let turn = 0; const tried = new Set();
if (!calm) setInterval(() => {
  if (!scn.classList.contains('live') || !on || !seen.has(scn) || document.hidden) return;
  const q = [...scn.querySelectorAll('[data-act]:not(.h-x)')].sort((x, y) => 'add tg heart'.indexOf(x.dataset.act) - 'add tg heart'.indexOf(y.dataset.act)).filter(e => !tried.has(e.dataset.act)); if (!q.length) return;
  const e = q[turn++ % q.length]; if (e.matches(':hover,:focus-visible')) return;
  if (e.dataset.act === 'tg') go(e.querySelector('i'), { translate: ['0 0', '20px 0', '0 0', '11px 0', '0 0'] }, 1100); else go(e, { translate: ['0 0', '0 2px', '0 -12px', '0 0', '0 -5px', '0 0'], scale: ['1 1', '1.07 .92', '.97 1.05', '1.05 .95', '1 1', '1 1'] }, 950);
}, 2600);
const press = ev => { const e = scn.classList.contains('live') && ev.target.closest('[data-act],.toy'); if (!e) return; if (e.dataset.act) { tried.add(e.dataset.act); act[e.dataset.act](e); } else toys[e.dataset.toy](e); return e; };
scn.addEventListener('animationend', e => { if (e.animationName === 'h-end') wake(); });
scn.addEventListener('click', press);
scn.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && press(e)) e.preventDefault(); });
if (calm) { wake(); phone.addEventListener('change', wake); }
window.homeAt = t => { on = false; draw(); live.forEach(e => e.style.setProperty('--from', `-${t}s`)); }; // לבדיקה: עצירה בשנייה מסוימת
})();
