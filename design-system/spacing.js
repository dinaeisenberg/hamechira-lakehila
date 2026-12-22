// ריווחים ומקום על המסך. א: דף הבית ברוחב שבוחרים, עם מתג שכבות. ב: החלוקה לאזורים. ג: כרטיס לכל ריווח, עם שדות עריכה שנשמרים ל-tokens.css
(() => {
// רוחב, וגובה של מסך אמיתי ברוחב הזה
const W = [[375, 812, 'טלפון'], [768, 1024, 'טאבלט'], [1024, 768, 'לפטופ קטן'], [1366, 768, 'לפטופ'], [1440, 900, 'מחשב'], [1920, 1080, 'מסך גדול']];
const css = `
#space .sub{font-size:clamp(24px,2.2vw,34px);margin:44px 0 14px}
.sz-ws{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:18px}
.sz-ws button{font:700 22px/1 "Tel Aviv",sans-serif;padding:12px 20px;border-radius:30px;border:0;background:#fff;color:#1D273F;box-shadow:inset 0 0 0 2px #DCE0E7;cursor:pointer}
.sz-ws button[data-w]{padding:10px 20px 9px}.sz-ws button em{display:block;font:500 14px/1 Ploni,sans-serif;margin-top:4px}
.sz-in .inh{font:600 15px/1 Ploni,sans-serif;color:#1D273F;background:none;border:0;padding:6px 0;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.sz-in input.as{color:#7A8191;border-style:dashed}
.sz-ws button[aria-pressed=true]{background:#1D273F;color:#fff;box-shadow:none}
.sz-ws small{align-self:center;font-size:16px;color:#596071;margin-inline-start:8px}
.sz-view{direction:ltr;position:relative;overflow:hidden;border-radius:10px;background:#F1F1F1;box-shadow:0 0 0 1px #1d273f33,0 14px 30px -18px #0f162859;margin-inline:auto}
.sz-view>div{position:absolute;left:0;top:0;transform-origin:0 0}.sz-view iframe{border:0;display:block}
.sz-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(420px,100%),1fr));gap:18px;align-items:start}
.sz-c{background:#fff;border-radius:12px;box-shadow:inset 0 0 0 2px #DCE0E7;padding:20px 22px 24px 84px;display:flex;flex-direction:column;align-items:start;min-width:0}
.sz-c>h3{font:700 21px/1.1 "Tel Aviv",sans-serif;margin-bottom:12px;display:flex;gap:12px;align-items:center;justify-content:space-between;align-self:stretch}
.sz-c>h3 small{font:600 16px/1 Ploni,sans-serif;color:#596071}
.sz-c .h{font:700 30px/1 "Tel Aviv",sans-serif;letter-spacing:-.03em}
.sz-c .s{font:700 21px/1 "Tel Aviv",sans-serif}
.sz-c .t{font-size:17px;font-weight:500;line-height:1.1;color:#596071}
.sz-c .b{font-size:16px;font-weight:600;background:#1D273F;color:#fff;border-radius:32px;padding:11px 24px}.sz-c .b.full{align-self:stretch;text-align:center}
.sz-c .box{background:#F1F2F5;border-radius:10px;flex:1;height:64px}.sz-c .box.col{height:64px;background:#F04F5214;box-shadow:inset 0 0 0 1px #F04F5233}
.bd{position:relative;flex:none;background:repeating-linear-gradient(45deg,#F04F5259 0 5px,#F04F521f 5px 10px)}
.bd.y{align-self:stretch;border-block:1px dashed #F04F52}.bd.x{align-self:stretch;border-inline:1px dashed #F04F52}
.bd>span{position:absolute;font:700 14px/1 Ploni,sans-serif;color:#B3262F;white-space:nowrap;background:#fff;padding:4px 8px;border-radius:12px;box-shadow:inset 0 0 0 1px #F04F5280;z-index:1}
.bd.y>span{right:calc(100% + 12px);top:50%;transform:translateY(-50%)}
.bd.x>span{top:calc(100% + 8px);left:50%;transform:translateX(-50%)}
.sz-c .row{display:flex;align-self:stretch;align-items:center;gap:0;padding:0}
.sz-scr{align-self:stretch;display:flex;background:#F1F1F1;border-radius:8px;box-shadow:0 0 0 1px #1d273f26;height:120px;margin-bottom:28px}
.sz-scr>div:not(.bd){flex:1;padding:18px 14px;display:flex;flex-direction:column;gap:10px;align-items:start}.sz-scr .ln{display:block;height:8px;background:#CDD2DC}
.zn{align-self:stretch;border-radius:10px;height:48px;display:flex;align-items:center;padding:0 18px;font:700 18px/1 "Tel Aviv",sans-serif;background:#F1F1F1}.zn.k{background:#1D273F;color:#fff}
.sz-g{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-self:stretch}.sz-g.one{grid-template-columns:1fr}.sz-g small{font-size:14px;color:#596071}
.sz-g figure{margin:0;text-align:center}
.sz-g figure>div{display:grid;gap:5px;background:#F1F1F1;border-radius:8px;padding:8px;height:46px;margin-inline:auto;margin-bottom:8px}
.sz-g figure>div i{background:#fff;border-radius:4px;box-shadow:inset 0 0 0 1px #DCE0E7}
.sz-g b{font:700 18px/1 "Tel Aviv",sans-serif;display:block}
.sz-ws .lay{margin-inline-start:auto}.sz-ws .lay[aria-pressed=true]{background:#7B3FE4}
.sz-in{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin:0 0 22px;min-height:40px}
.sz-in label{display:flex;align-items:center;gap:8px;font-size:16px;font-weight:600;color:#596071}
.sz-in input{width:76px;font:700 18px Ploni,sans-serif;color:#1D273F;padding:7px 10px;border-radius:8px;border:2px solid #DCE0E7;background:#fff;direction:ltr;text-align:center}
.sz-in input[type=text]{width:220px;text-align:right;font-size:17px}
.sz-in input:focus{border-color:#1D273F;outline:none}.sz-in input[aria-invalid=true]{border-color:#F04F52}
.sz-in small{font-size:15px;color:#596071}
#sz-st{display:block;margin-top:10px;min-height:1.3em;font-weight:600}
.sz-ly{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.sz-ly figure{margin:0;background:#fff;border-radius:12px;box-shadow:inset 0 0 0 2px #DCE0E7;padding:18px 20px 20px}
.sz-ly h4{font:700 21px/1 "Tel Aviv",sans-serif;display:flex;gap:10px;align-items:center;margin-bottom:12px}
.sz-ly h4 i{width:22px;height:22px;border-radius:5px;flex:none}.sz-ly p{color:#596071}.sz-ly ul{margin:12px 0 0;padding-inline-start:20px}
.sz-ly+p{margin-top:18px;max-width:60em}
@media(max-width:1000px){.sz-ly{grid-template-columns:1fr}}
.ic{width:30px;height:30px;border-radius:50%;background:#F04F52;flex:none}
.sws{display:flex;gap:2px;background:#F1F2F5;border-radius:20px;padding:3px;flex:none}
.sws button{font:600 14px/1 Ploni,sans-serif;color:#1D273F;background:none;border:0;border-radius:16px;padding:6px 11px 7px;cursor:pointer}
.sws button[aria-pressed=true]{background:#1D273F;color:#fff}
.ph{align-self:center;width:260px;max-width:100%;border:3px solid #1D273F;border-radius:26px;padding:22px 14px 24px;display:flex;flex-direction:column;align-items:start;background:#fff}
.ph.flat{padding:0;overflow:hidden}.ph.flat .sz-scr{margin:0;border-radius:0;box-shadow:none;height:150px}
.ph .h{font-size:24px}.ph .bd.y>span{right:calc(100% + 24px)}
.sz-c.is-ph{background:#F8F8FA}.ph.tb{width:400px;border-radius:20px}.sz-c .note{color:#596071;font-size:16px}
@media(max-width:820px){.sz-c{padding:18px 16px 22px 70px}}`;

// כרטיס: כותרת, מתג מחשב/טאבלט/טלפון, שדה של המסך שנבחר (אחוז מרוחב המסך), ואיור. n = שם הטוקן, או מפתח לכרטיס בלי שדה
const MODES = [['d', 'מחשב', 'במחשב'], ['p', 'לפטופ', 'בלפטופ'], ['t', 'טאבלט', 'בטאבלט'], ['m', 'טלפון', 'בטלפון']];
const UP = { p: 'כמו מחשב', t: 'כמו לפטופ' }; // בלי ערך משלו, המסך יורש מהמסך שמעליו
const card = (T, n, title, md, body) => { const t = T[n], v = t && !(n === '--in-box' && 'tm'.includes(md)) ? t[md] : undefined, own = t && t.own.includes(md), w = MODES.find(o => o[0] === md)[2];
  const inp = v !== undefined ? `<label>${w}<input type="number" min="0" max="40" step="0.001" inputmode="decimal" value="${v}" data-f="${md}" aria-label="${t.l}, ${w}"${own ? '' : ' class="as"'}></label><small>% מרוחב המסך${own ? '' : ` · ${UP[md]}`}</small>${own && UP[md] ? `<button type="button" class="inh" data-f="${md}">להחזיר ל"${UP[md]}"</button>` : ''}` : '';
  const sw = `<span class="sws" role="group" aria-label="מסך">${MODES.map(([k, l]) => `<button type="button" data-m="${k}" aria-pressed="${k === md}">${l}</button>`).join('')}</span>`;
  return `<div class="sz-c${big(md) ? '' : ' is-ph'}" data-n="${n}"><h3>${t ? t.l : title}${sw}</h3><div class="sz-in">${inp}</div>${body}</div>`; };
const big = md => md === 'd' || md === 'p';
const ico = '<i class="ic"></i>';
const grid = (n, w, k) => `<figure><div style="grid-template-columns:repeat(${n},1fr);width:${k}%">${'<i></i>'.repeat(n)}</div><b>${n}</b><small>${w}</small></figure>`;
// טאבלט וטלפון: מסגרת, והתוכן בתוכה
const frame = (md, body, flat) => big(md) ? body : `<div class="ph${md === 't' ? ' tb' : ''}${flat ? ' flat' : ''}">${body}</div>`;

// הטוקנים מ-tokens.css: @vw N מחשב, @vw-l N לפטופ, @vw-t N טאבלט, @vw-m N טלפון. הכל אחוזים מרוחב המסך
const parse = txt => { const o = {};
  for (const [, n, k, rest] of txt.matchAll(/^[ \t]*(--[\w-]+):[^;]+;\s*\/\*\s*@(vw-m|vw-t|vw-l|vw)\s+(.*?)\s*\*\//gm)) {
    const [v, ...l] = rest.split(/\s+/), f = { vw: 'd', 'vw-l': 'p', 'vw-t': 't', 'vw-m': 'm' }[k]; o[n] = { ...o[n], [f]: +v, ...(f === 'd' ? { l: l.join(' ') } : {}) };
  }
  for (const t of Object.values(o)) { t.own = 'dptm'.split('').filter(k => t[k] !== undefined); t.p ??= t.d; t.t ??= t.p; } return o; };


// md = המסך שנבחר בכרטיס. במחשב הפס בגודל האמיתי במסך שלך. בטאבלט ובטלפון: הגודל ב-768 וב-375
const cards = (T, Md) => { const t = n => T[n] || {}, s = t('--side'), g = t('--gap'), i0 = t('--in-xs'), i1 = t('--in-s'), i2 = t('--in-m'), i3 = t('--in-l'), cg = t('--col-gap'), ib = t('--in-box');
  const lines = '<i class="ln" style="width:80%"></i><i class="ln" style="width:60%"></i>';
  const C = (n, title, f) => { const md = Md.get(n) || 'd';
    const len = o => md === 'd' ? o.d + 'vw' : Math.round(o[md] * { p: 13.66, t: 7.68, m: 3.75 }[md] * 10) / 10 + 'px', lab = o => o[md] + '%';
    const Y = o => `<div class="bd y" style="height:${len(o)}"><span>${lab(o)}</span></div>`;
    const X = (o, l = 1, w = len(o)) => `<div class="bd x" style="width:${w}">${l ? `<span>${lab(o)}</span>` : ''}</div>`;
    return card(T, n, title, md, f({ md, Y, X, F: (b, flat) => frame(md, b, flat), k: { d: 0, p: 0, t: 1, m: 2 }[md] })); };
  return [
  C('--gap', '', ({ Y, F }) => F(`<div class="zn">אזור</div>${Y(g)}<div class="zn k">האזור הבא</div>`)),
  C('--side', '', ({ md, X, F }) => { const w = s[md] + '%'; return F(`<div class="sz-scr">${X(s, 1, w)}<div><p class="s">קונים חכם</p>${lines}</div>${X(s, 1, w)}</div>`, 1); }),
  C('--col-gap', '', ({ X, F, k }) => F(`<div class="row cl">${Array.from({ length: [6, 5, 4][k] }, (_, j) => (j ? X(cg, j === 1) : '') + '<i class="box col"></i>').join('')}</div>`)),
  C('cols', 'כמה עמודות ברשת', ({ F, k }) => F(`<div class="sz-g one">${[grid(12, 'מחשב ולפטופ, 1024 ומעלה', 100), grid(8, 'טאבלט, 768–1023', 100), grid(4, 'טלפון, עד 767', 100)][k]}</div>`)),
  C('--in-box', '', ({ md, X }) => big(md)
    ? `<div class="row"><i class="box"></i>${X(cg, 0)}${X(ib)}<i class="box"></i></div><p class="note" style="margin-top:34px">מעבר לרווח בין העמודות. כל קופסה נשארת על העמודות שלה, למשל חצי-חצי, ורק האוויר באמצע גדל.</p>`
    : '<p class="note">בטאבלט ובטלפון הקופסאות אחת מתחת לשנייה, אז אין כאן ריווח כזה. הרווח ביניהן הוא "בין כותרת של אזור לתוכן שלו".</p>'),
  C('--in-l', '', ({ Y, X, F, k }) => F(`<p class="h">המבצעים של השבוע</p>${Y(i3)}<div class="row"><i class="box"></i>${X(cg)}<i class="box"></i>${k ? '' : X(cg) + '<i class="box"></i>'}</div>`)),
  C('--in-m', '', ({ Y, F, k }) => F(`<p class="h">איך זה עובד</p>${Y(i2)}<p class="t">מצטרפים פעם אחת, מזמינים בכל שבוע ואוספים ליד הבית.</p>${Y(i2)}<span class="b${k === 2 ? ' full' : ''}">כאן מצטרפים</span>`)),
  C('--in-s', '', ({ Y, F }) => F(`<p class="s">ההזמנה שלך</p>${Y(i1)}<p class="t">מחכה לך בנקודת האיסוף.</p>`)),
  C('--in-xs', '', ({ X, F }) => F(`<div class="row">${ico}${X(i0)}<p class="t">נקודת איסוף ליד הבית</p></div>`))].join('\n'); };

window.spaceHTML = `<section id="space"><div class="head"><h2>ריווחים ומקום על המסך</h2><span class="rec">נבחר</span></div>
<h3 class="sub" style="margin-top:10px">א. דף הבית ברוחב שבוחרים</h3>
<div class="sz-ws" role="group" aria-label="רוחב המסך">${W.map(([w, , nm]) => `<button type="button" data-w="${w}" aria-pressed="${w === 1440}">${w}<em>${nm}</em></button>`).join('')}<small id="sz-sc" role="status"></small><button type="button" class="lay" aria-pressed="false">להראות שכבות</button></div>
<div class="sz-view"><div><iframe title="דף הבית" src="../home/" tabindex="-1"></iframe></div></div>

<h3 class="sub">ב. חלוקה לאזורים</h3>
<div class="sz-ly">
<figure><h4><i style="background:#2F6BFF"></i>אזור</h4><p>קובע רק את הרקע ואת הריווח מהאזור הקודם. לא נוגע בתוכן.</p><ul><li>בקוד: <code>data-zone</code></li><li>ריווח: <code>--gap</code></li></ul></figure>
<figure><h4><i style="background:#F04F5266"></i>רשת אזור</h4><p>רוחב מקסימלי, שוליים בצד ועמודות: 12 במחשב ובלפטופ, 8 בטאבלט, 4 בטלפון. כאן נקבעת הקומפוזיציה: כמה עמודות כל קופסה תופסת.</p><ul><li>בקוד: <code>.wrap</code></li><li>ריווח: <code>--side</code>, <code>--col-gap</code>, ובין קופסאות זו ליד זו <code>--in-box</code></li></ul></figure>
<figure><h4><i style="outline:2px dashed #7B3FE4;outline-offset:-2px"></i>אזור פנימי</h4><p>מאחד כמה אלמנטים. כל אלמנט בתוכו ברוחב מלא, והרווחים ביניהם רק מהטוקנים.</p><ul><li>בקוד: <code>data-box</code></li><li>ריווח: <code>--in-xs</code> עד <code>--in-l</code></li></ul></figure>
</div>
<p>לא צריך אזור פנימי באזור שהוא רשת של פריטים (כל כרטיס הוא כבר קופסה), ובאזור עם אלמנט אחד. במצב שכבות מסומנים בירוק הריווחים מהכרטיסים שלמטה. בדף הבית עצמו: Shift+G, או <a href="../home/?layers">הכתובת עם ?layers</a>.</p>

<h3 class="sub">ג. הריווחים</h3>
<p style="margin-bottom:6px">כל הריווחים של האתר, לכל גודל מסך.</p><p style="margin-bottom:6px"><b>מחשב</b> 1440 ומעלה · <b>לפטופ</b> 1024–1439 · <b>טאבלט</b> 768–1023 · <b>טלפון</b> עד 767. לפטופ בלי ערך משלו הוא כמו מחשב, וטאבלט בלי ערך משלו הוא כמו לפטופ. מסגרת מקווקוות בשדה = ערך שעבר בירושה.</p><span id="sz-st" role="status"></span>
<div class="sz-cards" style="margin-top:16px"></div></section>`;

window.spaceStart = () => {
  document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
  const sec = document.querySelector('#space'), view = sec.querySelector('.sz-view'), inn = view.firstElementChild, fr = inn.querySelector('iframe'), sc = sec.querySelector('#sz-sc'),
    tok = sec.querySelector('.sz-cards'), st = sec.querySelector('#sz-st'), lay = sec.querySelector('.lay');
  let cur = W[4];
  // גודל אמיתי כשנכנס, אחרת מקטינים
  const fit = () => { const cs = getComputedStyle(sec), room = sec.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), [w, h] = cur, s = Math.min(1, room / w);
    fr.width = w; fr.height = h; inn.style.transform = `scale(${s})`; view.style.width = `${w * s}px`; view.style.height = `${h * s}px`;
    sc.textContent = s === 1 ? 'גודל אמיתי' : `מוקטן ל-${Math.round(s * 100)}%`; };
  sec.querySelector('.sz-ws').addEventListener('click', e => { const b = e.target.closest('button[data-w]'); if (!b) return;
    sec.querySelectorAll('.sz-ws button[data-w]').forEach(o => o.setAttribute('aria-pressed', o === b)); cur = W.find(([w]) => w === +b.dataset.w); fit(); });
  // שכבות בתוך התצוגה: אותו דף, עם ?layers
  lay.addEventListener('click', () => { const on = lay.getAttribute('aria-pressed') !== 'true'; lay.setAttribute('aria-pressed', on); fr.src = '../home/' + (on ? '?layers' : ''); });
  fit(); new ResizeObserver(fit).observe(sec);

  // T = הטוקנים מהקובץ, Md = המסך שנבחר בכל כרטיס (ברירת מחדל: מחשב)
  let T = {}; const Md = new Map();
  const draw = () => { const a = document.activeElement, keep = tok.contains(a) && a.closest('[data-n]') ? [a.closest('[data-n]').dataset.n, a.matches('.sws button') ? `.sws [data-m="${a.dataset.m}"]` : 'input'] : null;
    tok.innerHTML = cards(T, Md); if (keep) tok.querySelector(`[data-n="${keep[0]}"] ${keep[1]}`)?.focus(); }; // הסמן נשאר איפה שהיה
  const load = async () => { try { T = parse(await (await fetch('tokens.css', { cache: 'no-store' })).text()); draw(); }
    catch { st.textContent = 'לא הצלחתי לקרוא את tokens.css. השרת פועל?'; } };
  load();
  tok.addEventListener('click', e => { const b = e.target.closest('.sws button'); if (!b) return; Md.set(b.closest('[data-n]').dataset.n, b.dataset.m); draw(); });
  const save = async (n, f, v) => { const t = T[n];
    try { const r = await fetch('/tokens', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: n, f, v }) });
      if (!r.ok) throw 0; st.textContent = `נשמר: ${t.l}${{ d: ', במחשב', p: ', בלפטופ', t: ', בטאבלט', m: ', בטלפון' }[f]}${v === null ? ` ${UP[f]}` : ''}. דף הבית מתעדכן.`; fr.contentWindow.location.reload(); load(); }
    catch { st.textContent = 'לא נשמר. השרת פועל?'; } };
  tok.addEventListener('click', e => { const b = e.target.closest('.inh'); if (b) save(b.closest('[data-n]').dataset.n, b.dataset.f, null); });
  // שמירה כשיוצאים מהשדה או לוחצים Enter. נשמר רק המסך שרואים, והשאר נשארים כמו שהם
  tok.addEventListener('change', e => { const inp = e.target.closest('input'); if (!inp) return; const n = inp.closest('[data-n]').dataset.n, v = +inp.value;
    const bad = !(inp.value !== '' && v >= 0 && v <= 40); inp.setAttribute('aria-invalid', bad); if (bad) { st.textContent = 'הערך לא תקין, ולא נשמר.'; return; }
    save(n, inp.dataset.f, v); });
};
})();
