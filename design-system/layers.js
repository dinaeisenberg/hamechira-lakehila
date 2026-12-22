// מצב שכבות: אזור, רשת אזור, אזור פנימי. נפתח בכתובת עם ?layers, או ב-Shift+G.
// מסמנים בדף: data-zone="שם" על אזור, data-box="שם" על אזור פנימי, data-nogap על קופסה או אזור שלא מודדים בהם רווחים (כמו התפריט).
// הרווחים נמדדים בדף עצמו ומושווים לטוקנים מ-tokens.css: ירוק = טוקן, אדום = מספר שלא שייך לשום טוקן.
(() => {
const TOK = ['in-xs', 'in-s', 'in-m', 'in-l', 'gap'];
const css = `
#lyr{position:fixed;inset:0;z-index:2147483000;pointer-events:none;direction:rtl;font:700 12px/1 system-ui,sans-serif}
#lyr *{position:absolute;box-sizing:border-box}
#lyr .zl{height:3px;background:#2F6BFF}
#lyr .zb{background:repeating-linear-gradient(45deg,#2F6BFF33 0 6px,#2F6BFF12 6px 12px);border-block:1px dashed #2F6BFF}
#lyr .col{background:#F04F5214;border-inline:1px solid #F04F5233}
#lyr .sd{background:repeating-linear-gradient(-45deg,#F04F5226 0 4px,transparent 4px 8px)}
#lyr .bx{outline:2px dashed #7B3FE4;outline-offset:-1px}
#lyr .nb{outline:2px dotted #8A90A0;outline-offset:-1px}
#lyr .gp{background:repeating-linear-gradient(45deg,#F04F5266 0 5px,#F04F5226 5px 10px)}
#lyr .gp.ok{background:repeating-linear-gradient(45deg,#12A37F66 0 5px,#12A37F26 5px 10px)}
#lyr .t{position:absolute;white-space:nowrap;padding:4px 7px;border-radius:10px;color:#fff;box-shadow:0 2px 6px #0003}
#lyr .t.z{background:#2F6BFF}#lyr .t.b{background:#7B3FE4}#lyr .t.n{background:#5A6070}
#lyr .t.g{background:#C42F38}#lyr .t.g.ok{background:#0E8A6B}
#lyr .key{position:fixed;right:14px;bottom:14px;display:flex;gap:12px;align-items:center;background:#fff;color:#1D273F;padding:10px 14px;border-radius:12px;box-shadow:0 8px 24px #0f162840;font-weight:600}
#lyr .key i{position:static;display:inline-block;width:14px;height:14px;border-radius:3px;vertical-align:-2px;margin-inline-end:5px}`;

let on = false, root, raf = 0, tk = {};
const T = (cls, x, y, txt) => `<span class="t ${cls}" style="left:${x}px;top:${y}px">${txt}</span>`;
const box = (cls, r) => `<div class="${cls}" style="left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px"></div>`;

// הערכים של הטוקנים בפיקסלים, ברוחב הנוכחי
const readTokens = () => {
  const p = document.createElement('div'); p.style.cssText = 'position:absolute;visibility:hidden;height:0'; document.body.append(p);
  const o = {}; for (const n of TOK.concat('col-gap', 'in-box')) { p.style.width = `var(--${n})`; o[n] = p.getBoundingClientRect().width; }
  o['in-box'] = o['in-box'] ? o['in-box'] + o['col-gap'] : -99; // בין קופסאות זו ליד זו: בין עמודות, ועוד in-box
  p.remove(); o.cols = +getComputedStyle(document.documentElement).getPropertyValue('--cols') || 12; return o;
};
// בין אזורים משווים רק ל-gap, ובתוך אזור רק לריווחים הפנימיים
const match = (v, list = TOK.slice(0, 4).concat('in-box')) => { for (const n of list) if (Math.abs(tk[n] - v) <= 1.5) return n; return null; };
const visible = r => r.top + r.height > -40 && r.top < innerHeight + 40 && r.height > 0;
const flow = el => [...el.children].filter(c => { const s = getComputedStyle(c);
  return s.display !== 'none' && s.position !== 'absolute' && s.position !== 'fixed' && c.getBoundingClientRect().height > 0; });

// הרווחים בין ילדים צמודים: מלמעלה למטה, או מצד לצד
const gaps = (el, out) => {
  const k = flow(el), spread = /space|stretch/.test(getComputedStyle(el).justifyContent);
  for (let i = 1; i < k.length; i++) {
    const a = k[i - 1].getBoundingClientRect(), b = k[i].getBoundingClientRect();
    let r, g;
    if (b.top >= a.bottom - .5) { g = b.top - a.bottom; r = { left: Math.min(a.right, b.right) - 26, top: a.bottom, width: 26, height: g }; }
    else { if (spread) continue; // רווח שנוצר מ-space-between הוא לא ריווח שבוחרים
      g = a.left >= b.right ? a.left - b.right : b.left - a.right; if (g <= 0) continue;
      const y = Math.max(a.top, b.top); r = { left: Math.min(a.left, b.left) === a.left ? a.right : b.right, top: y, width: g, height: 26 }; }
    if (g < 1 || !visible(r)) continue;
    const n = match(g); if (!n) continue; // מסמנים רק רווח שהוא טוקן
    out.push(box('gp ok', r), T('g ok', r.left + r.width + 4, r.top + r.height / 2 - 10, `${n} · ${Math.round(g)}`));
  }
};

const draw = () => {
  raf = 0; if (!on) return; tk = readTokens(); const out = [];
  // אזור: קו עליון, תווית, והרווח מהאזור הקודם
  document.querySelectorAll('[data-zone]').forEach(z => {
    const r = z.getBoundingClientRect(), s = getComputedStyle(z), mt = parseFloat(s.marginTop), pt = parseFloat(s.paddingTop);
    if (!visible({ top: r.top - mt, bottom: r.bottom, height: r.height + mt })) return;
    if (!z.hasAttribute('data-nogap')) for (const [h, top] of [[mt, r.top - mt], [pt, r.top]]) if (h > 1) {
      const n = match(h, ['gap']); if (!n) continue;
      out.push(box('zb', { left: 0, top, width: innerWidth, height: h }), T('g ok', 14, top + h / 2 - 10, `בין אזורים: ${n} · ${Math.round(h)}`));
    }
    out.push(box('zl', { left: 0, top: r.top, width: innerWidth, height: 3 }), `<span class="t z" style="right:14px;top:${r.top + 8}px">אזור · ${z.dataset.zone}</span>`);
  });
  // רשת אזור: שוליים בצד, ו---cols עמודות (12 / 8 / 4)
  document.querySelectorAll('.wrap').forEach(w => {
    const wr = w.getBoundingClientRect(); if (!visible(wr)) return;
    // אזור עם שוליים משלו (כמו התפריט הצף): הרשת לרוחב נלקחת מהאזור הראשון בדף, כדי שתהיה באותו קו עם כולם
    const own = parseFloat(getComputedStyle(w.parentElement).paddingLeft) > 0, ref = own && document.querySelector('main .wrap') || w;
    const rr = ref.getBoundingClientRect(), s = getComputedStyle(ref), pl = parseFloat(s.paddingLeft), pr = parseFloat(s.paddingRight);
    const r = { left: rr.left, right: rr.right, width: rr.width, top: wr.top, height: wr.height }, x0 = r.left + pl, cw = r.width - pl - pr;
    out.push(box('sd', { left: r.left, top: r.top, width: pl, height: r.height }), box('sd', { left: r.right - pr, top: r.top, width: pr, height: r.height }));
    const g = tk['col-gap'], c = (cw - g * (tk.cols - 1)) / tk.cols;
    for (let i = 0; i < tk.cols; i++) out.push(box('col', { left: x0 + i * (c + g), top: r.top, width: c, height: r.height }));
    w._grid = { x0, cw, c, g };
    if (!w.closest('[data-nogap]')) gaps(w, out);
  });
  // אזור פנימי: מסגרת, כמה עמודות הוא תופס, והרווחים בתוכו
  document.querySelectorAll('[data-box]').forEach(b => {
    const r = b.getBoundingClientRect(); if (!visible(r)) return;
    const w = b.closest('.wrap'), G = w && w._grid;
    let span = '';
    if (G) { const m = getComputedStyle(b), mw = r.width + parseFloat(m.marginLeft) + parseFloat(m.marginRight), n = (mw + G.g) / (G.c + G.g), k = Math.round(n); span = Math.abs(n - k) < .08 ? ` · ${k} עמודות ✓` : ` · ≈${n.toFixed(1)} עמודות`; }
    out.push(box('bx', r), T('b', r.left + 6, r.top + 6, `${b.dataset.box}${span}`));
    if (!b.hasAttribute('data-nogap')) gaps(b, out);
  });
  // אלמנט שיושב ישר ברשת, בלי קופסה
  document.querySelectorAll('.wrap').forEach(w => flow(w).forEach(c => {
    if (c.hasAttribute('data-box') || c.hasAttribute('data-zone') || w.closest('[data-nogap]')) return;
    const r = c.getBoundingClientRect(); if (!visible(r)) return;
    out.push(box('nb', r), T('n', r.left + 6, r.bottom - 28, 'בלי קופסה'));
  }));
  out.push(`<div class="key"><span><i style="background:#2F6BFF"></i>אזור</span><span><i style="background:#F04F5266"></i>רשת</span><span><i style="outline:2px dashed #7B3FE4;outline-offset:-2px"></i>אזור פנימי</span><span><i style="background:#12A37F"></i>טוקן</span><span style="font-weight:400">Shift+G לסגירה</span></div>`);
  root.innerHTML = out.join('');
  // כשפס הגלילה בצד שמאל (עמוד בעברית בתוך iframe), השכבה מתחילה אחריו והסימון זז ימינה. מחזירים אותה לקו של הדף
  root.style.transform = 'none'; root.style.transform = `translateX(${-root.getBoundingClientRect().left}px)`;
};
const later = () => { if (on && !raf) raf = requestAnimationFrame(draw); };

const set = v => {
  on = v;
  if (on && !root) { document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
    root = Object.assign(document.createElement('div'), { id: 'lyr' }); root.setAttribute('aria-hidden', 'true'); document.body.append(root); }
  if (root) root.hidden = !on;
  if (on) draw();
};
addEventListener('scroll', later, { passive: true }); addEventListener('resize', later);
setInterval(later, 400); // אנימציות שמזיזות דברים בלי גלילה
addEventListener('keydown', e => { if (e.shiftKey && e.code === 'KeyG' && !e.target.closest('input,textarea,[contenteditable]')) set(!on); });
window.layers = set;
if (new URLSearchParams(location.search).has('layers')) addEventListener('load', () => set(true));
})();
