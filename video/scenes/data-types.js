// Data types: Monty helps a vet clinic tidy its records: numbers, labels and ordered labels. Pastel Lab style.
// Script: video/scripts/data-types.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, cross } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    cat0: at('cat?'), monty: at("monty's", 1.5), records: at('records.'),
    b2: beat(2), weight: at('weight,'), species: at('species', 6.5), size: at('size:'), small: at('small,'), medium: at('medium', 8.8), large: at('large.', 9.3),
    b3: beat(3), numeric: at('numeric.'), avg: at('average', 12.5), six: at('6', 13.5), two: at('2', 14.4), four: at('4.', 15),
    b4: beat(4), categorical: at('categorical.'), cat: at('cat,'), dog: at('dog'), rabbit: at('rabbit'), order: at('order.'), noavg: at('average', 23), count: at('count', 24),
    b5: beat(5), ordinal: at('ordinal.'), s: at('small', 28.5), m: at('medium,', 29.5), l: at('large.', 31), twice: at('twice'), middle: at('middle'), mean: at('mean.', 36),
    b6: beat(6), type: at('type', 37.8), sense: at('sense.'), wrong: at('wrong,'), breaks: at('breaks'), message: at('message.'),
  };

  function catFace(ctx, x, y, s, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = C.peach;
    ctx.beginPath(); ctx.moveTo(-70, -30); ctx.lineTo(-55, -100); ctx.lineTo(-15, -60); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(70, -30); ctx.lineTo(55, -100); ctx.lineTo(15, -60); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, 80, 0, 6.283); ctx.fill();
    ctx.fillStyle = C.ink; for (const dx of [-28, 28]) { ctx.beginPath(); ctx.ellipse(dx, -10, 7, 13, 0, 0, 6.283); ctx.fill(); }
    ctx.fillStyle = C.peachDeep; ctx.beginPath(); ctx.moveTo(-8, 18); ctx.lineTo(8, 18); ctx.lineTo(0, 28); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.4);
    if (a <= 0) return;
    text(ctx, 'average(', 300, 720, { font: F.monoBold(80), color: C.ink, alpha: a * prog(t, 0, 0.4) });
    catFace(ctx, 610, 730, 0.9, a * pop(t, T.cat0 - 0.3, 0.5));
    text(ctx, ')', 730, 720, { font: F.monoBold(80), color: C.ink, alpha: a * prog(t, 0, 0.4) });
    text(ctx, '= ?', 850, 720, { font: F.monoBold(80), color: C.salmonDeep, alpha: a * prog(t, T.cat0, 0.3) });
  }

  function clinic(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The vet clinic', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.records, T.four, T.message] });
    if (k < 0.9) return;
    // Beat 2: one record.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      card(ctx, 180, 560, 720, 420, { alpha: b2, fill: C.bg });
      text(ctx, 'Patient: Biscuit', 220, 610, { font: F.semi(34), color: C.muted, align: 'left', alpha: b2 });
      [['weight', '4.2 kg', C.tealDeep, T.weight, 700], ['species', 'cat', C.lavDeep, T.species, 800], ['size', 'small', C.peachDeep, T.size, 900]].forEach(([l, v, col, t0, y]) => {
        const r = b2 * prog(t, t0 - 0.3, 0.4);
        text(ctx, l, 230, y, { font: F.semi(38), color: C.ink, align: 'left', alpha: r });
        text(ctx, v, 860, y, { font: F.monoBold(44), color: col, align: 'right', alpha: r });
      });
      [['small', T.small], ['medium', T.medium], ['large', T.large]].forEach(([s, t0], i) => tile(ctx, s, 340 + i * 200, 1080, { fill: C.peach, color: C.ink, size: 32, alpha: b2, scale: pop(t, t0 - 0.2, 0.5) }));
    }
    // Beat 3: numeric.
    const b3 = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (b3 > 0) {
      tile(ctx, 'numeric', CX, 590, { fill: C.teal, color: C.ink, size: 44, alpha: b3, scale: pop(t, T.numeric - 0.4, 0.5) });
      const L = 190, R = 890, Y = 860, kx = (kg) => lerp(L, R, kg / 10);
      strokeOn(ctx, [[L, Y], [R, Y]], prog(t, T.b3 + 0.2, 0.6), C.ink, 4, b3);
      for (let kg = 0; kg <= 10; kg += 2) { text(ctx, `${kg}`, kx(kg), Y + 40, { font: F.mono(28), color: C.muted, alpha: b3 }); strokeOn(ctx, [[kx(kg), Y - 10], [kx(kg), Y + 10]], 1, C.ink, 3, b3); }
      text(ctx, 'kg', R + 20, Y + 40, { font: F.mono(28), color: C.muted, align: 'left', alpha: b3 });
      const ws = [3.1, 4.2, 5.5, 6.0, 8.4];
      ws.forEach((w, i) => dot(ctx, kx(w), Y - 40, 16, C.tealDeep, b3 * pop(t, T.numeric + i * 0.12, 0.4)));
      const mean = ws.reduce((s, w) => s + w, 0) / ws.length;
      const am = b3 * prog(t, T.avg - 0.2, 0.4);
      strokeOn(ctx, [[kx(mean), Y - 110], [kx(mean), Y - 60]], prog(t, T.avg - 0.2, 0.4), C.tealDeep, 5, b3);
      text(ctx, `average ${mean.toFixed(1)} kg`, kx(mean), Y - 140, { font: F.semi(32), color: C.tealDeep, alpha: am });
      const gk = prog(t, T.two - 0.4, 0.5);
      strokeOn(ctx, [[kx(4), Y + 90], [kx(6), Y + 90]], gk, C.peachDeep, 6, b3);
      text(ctx, '6 − 4 = 2 kg', (kx(4) + kx(6)) / 2, Y + 150, { font: F.monoBold(40), color: C.peachDeep, alpha: b3 * prog(t, T.four - 0.3, 0.4) });
    }
    // Beat 4: categorical.
    const b4 = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) {
      tile(ctx, 'categorical', CX, 590, { fill: C.lavender, color: C.ink, size: 44, alpha: b4, scale: pop(t, T.categorical - 0.5, 0.5) });
      const cats = [['cat', T.cat, 12], ['dog', T.dog, 9], ['rabbit', T.rabbit, 4]];
      cats.forEach(([s, t0], i) => tile(ctx, s, 300 + i * 240, 700, { fill: C.surface, color: C.lavDeep, size: 38, alpha: b4, scale: pop(t, t0 - 0.2, 0.5) }));
      text(ctx, 'just labels, no order', CX, 790, { font: F.semi(32), color: C.muted, alpha: b4 * prog(t, T.order - 0.4, 0.4) });
      const na = b4 * prog(t, T.noavg - 0.3, 0.4) * fadeOut(t, T.count - 0.1, 0.3);
      text(ctx, 'average species = ?', CX, 900, { font: F.monoBold(44), color: C.salmonDeep, alpha: na });
      strokeOn(ctx, [[300, 900], [780, 900]], prog(t, T.noavg + 0.3, 0.4), C.salmonDeep, 6, na);
      const ca = b4 * prog(t, T.count - 0.2, 0.4);
      cats.forEach(([s, , n], i) => {
        const y = 880 + i * 80, w = n * 40 * ease(prog(t, T.count + i * 0.15, 0.6));
        text(ctx, s, 340, y, { font: F.semi(32), color: C.ink, align: 'right', alpha: ca });
        ctx.save(); ctx.globalAlpha = ca; ctx.fillStyle = C.lavender; roundRect(ctx, 370, y - 22, Math.max(2, w), 44, 10); ctx.fill(); ctx.restore();
        text(ctx, `${n}`, 390 + w, y, { font: F.monoBold(32), color: C.lavDeep, align: 'left', alpha: ca });
      });
    }
    // Beat 5: ordinal.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      tile(ctx, 'ordinal', CX, 590, { fill: C.peach, color: C.ink, size: 44, alpha: b5, scale: pop(t, T.ordinal - 0.4, 0.5) });
      [['S', T.s, 1], ['M', T.m, 2], ['L', T.l, 3]].forEach(([s, t0, h], i) => {
        const kk = ease(prog(t, t0 - 0.2, 0.5)), x = 200 + i * 170, hh = h * 85 * kk;
        ctx.save(); ctx.globalAlpha = b5; ctx.fillStyle = C.peach; roundRect(ctx, x - 60, 1030 - hh, 120, hh, 12); ctx.fill(); ctx.restore();
        text(ctx, s, x, 1030 - hh - 36, { font: F.monoBold(48), color: C.peachDeep, alpha: b5 * kk });
      });
      for (let i = 0; i < 2; i++) arrow(ctx, 265 + i * 170, 1075, 305 + i * 170, 1075, C.peachDeep, { k: prog(t, [T.m, T.l][i] - 0.3, 0.4), width: 4, head: 14, alpha: b5 });
      const tw = b5 * prog(t, T.twice - 0.5, 0.4) * fadeOut(t, T.middle - 0.4, 0.3);
      text(ctx, 'L = 2 × S ?', 790, 700, { font: F.monoBold(40), color: C.salmonDeep, alpha: tw });
      cross(ctx, 790, 770, prog(t, T.twice, 0.4), 1, tw);
      tile(ctx, 'use the middle value', 790, 720, { fill: C.peach, color: C.ink, size: 28, alpha: b5, scale: pop(t, T.middle - 0.3, 0.5) });
      text(ctx, 'not the mean', 790, 790, { font: F.semi(28), color: C.salmonDeep, alpha: b5 * prog(t, T.mean - 0.4, 0.4) });
    }
    // Beat 6: the type decides the maths.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      [['numeric', 'average it', C.teal, T.type], ['categorical', 'count it', C.lavender, T.type + 0.2], ['ordinal', 'middle value', C.peach, T.type + 0.4]].forEach(([s, sub, fill, t0], i) => {
        const y = 600 + i * 120;
        tile(ctx, s, 330, y, { fill, color: C.ink, size: 36, alpha: b6, scale: pop(t, t0, 0.5) });
        text(ctx, `→ ${sub}`, 560, y, { font: F.semi(34), color: C.ink, align: 'left', alpha: b6 * prog(t, T.sense - 0.6 + i * 0.15, 0.4) });
      });
      const ma = b6 * prog(t, T.wrong - 0.3, 0.4);
      const shake = t > T.breaks && t < T.breaks + 0.6 ? Math.sin((t - T.breaks) * 60) * 8 : 0;
      ctx.save(); ctx.translate(shake, 0);
      card(ctx, 290, 960, 500, 140, { alpha: ma, fill: C.salmonTint, stroke: C.salmonDeep });
      text(ctx, 'model: quietly wrong', CX, 1010, { font: F.semi(34), color: C.salmonDeep, alpha: ma });
      text(ctx, 'no error message', CX, 1060, { font: F.mono(28), color: C.muted, alpha: b6 * prog(t, T.message - 0.6, 0.4) });
      ctx.restore();
    }
  }
  const arrow = E.arrow;

  window.SCENE = {
    title: 'Data types',
    takeaway: 'Numbers, labels and ordered labels each need handling differently.',
    section(t) {
      if (t < T.b2) return 'Data types';
      if (t < T.b3) return 'The record';
      if (t < T.b4) return 'Numeric';
      if (t < T.b5) return 'Categorical';
      if (t < T.b6) return 'Ordinal';
      return 'Why it matters';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { numeric: C.tealDeep, weight: C.tealDeep, categorical: C.lavDeep, species: C.lavDeep, ordinal: C.peachDeep, size: C.peachDeep, middle: C.peachDeep, breaks: C.salmonDeep, wrong: C.salmonDeep },
    draw(ctx, t) { hook(ctx, t); clinic(ctx, t); },
  };
})();
