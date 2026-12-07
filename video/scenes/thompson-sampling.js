// Thompson sampling: Monty helps a car wash pick between three offers while it learns. Pastel Lab style.
// Script: video/scripts/thompson-sampling.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, pop, fadeOut, strokeOn, montyAt, dot } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    show0: at('show?'), monty: at("monty's", 4), out: at('out', 5.4),
    b2: beat(2), wax: at('wax', 8.8), vacuum: at('vacuum'), stamp: at('stamp'), nobody: at('nobody'),
    b3: beat(3), belief: at('belief', 17.5), flat: at('flat'),
    b4: beat(4), draw: at('draw', 24), show: at('show', 26.8), highest: at('highest'), update: at('update', 29.5), happened: at('happened'),
    b5: beat(5), wax5: at('wax', 34.8), ahead: at('ahead'), narrow: at('narrow', 37.2), wins: at('wins', 38), others: at('others', 39.7),
    b6: beat(6), thompson: at('thompson', 44), each: at('each', 46.3), exploring: at('exploring'),
  };
  const lgamma = (z) => { const g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; let x = z, y = z, tmp = x + 5.5; tmp -= (x + 0.5) * Math.log(tmp); let ser = 1.000000000190015; for (const c of g) ser += c / ++y; return -tmp + Math.log((2.5066282746310005 * ser) / x); };
  const beta = (a, b, x) => Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) - (lgamma(a) + lgamma(b) - lgamma(a + b)));
  const OFFERS = [
    { name: 'free wax', fill: C.teal, deep: C.tealDeep, y: 700, end: [30, 12], draw: 0.55, share: '78%' },
    { name: 'half-price vacuum', fill: C.blue, deep: C.blueDeep, y: 880, end: [8, 10], draw: 0.7, share: '15%' },
    { name: 'loyalty stamp', fill: C.peach, deep: C.peachDeep, y: 1060, end: [5, 9], draw: 0.4, share: '7%' },
  ];
  const XL = 440, XR = 900, HH = 120, REF = 5.6;
  const X = (p) => lerp(XL, XR, p);

  function sign(ctx, t, a) {
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.blueDeep; roundRect(ctx, 200, 560, 680, 420, 28); ctx.fill(); ctx.restore();
    text(ctx, 'CAR WASH', CX, 620, { font: F.monoBold(54), color: C.surface, alpha: a });
    OFFERS.forEach((o, i) => tile(ctx, '?', 330 + i * 210, 800, { fill: o.fill, color: C.ink, size: 70, alpha: a, scale: pop(t, 0.6 + i * 0.3, 0.5), w: 160, h: 200 }));
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    sign(ctx, t, a * pop(t, 0.1, 0.5));
    text(ctx, 'which offer?', CX, 1080, { font: F.semi(60), color: C.ink, alpha: a * prog(t, T.show0 - 0.6, 0.4) });
  }

  function wash(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The car wash', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.out, T.highest, T.ahead, T.exploring] });
    if (k < 0.9) return;
    const m = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (m > 0) {
      const learn = ease(prog(t, T.wax5 - 0.6, 2.0));
      OFFERS.forEach((o, i) => {
        const t0 = [T.wax, T.vacuum, T.stamp][i];
        const la = m * pop(t, t0 - 0.4, 0.5);
        tile(ctx, o.name, 250, o.y - 50, { fill: o.fill, color: C.ink, size: 32, alpha: la, scale: 1, w: 300 });
        if (t < T.b3) { tile(ctx, '?', 670, o.y - 50, { fill: C.surface, color: o.deep, size: 48, alpha: m * pop(t, T.nobody - 0.3 + i * 0.15, 0.5) }); return; }
        const ca = m * prog(t, T.belief - 0.3 + i * 0.15, 0.5);
        // Curve parameters: flat start, one update for the vacuum, then learned shapes.
        let ab = [2, 2];
        if (i === 1 && t > T.update) ab = [lerp(2, 2, 1), lerp(2, 3, ease(prog(t, T.update, 0.8)))];
        ab = [lerp(ab[0], o.end[0], learn), lerp(ab[1], o.end[1], learn)];
        const mode = (ab[0] - 1) / (ab[0] + ab[1] - 2), peak = beta(ab[0], ab[1], mode) / REF * HH * 1.6, sc = peak > 140 ? 140 / peak : 1;
        const pts = Array.from({ length: 81 }, (_, j) => { const p = Math.min(0.99, Math.max(0.01, j / 80)); return [X(p), o.y - (beta(ab[0], ab[1], p) / REF) * HH * 1.6 * sc]; });
        strokeOn(ctx, [[XL, o.y], [XR, o.y]], 1, C.border, 3, ca);
        ctx.save(); ctx.globalAlpha = ca * 0.4; ctx.fillStyle = o.fill; ctx.beginPath(); ctx.moveTo(XL, o.y); pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(XR, o.y); ctx.closePath(); ctx.fill(); ctx.restore();
        strokeOn(ctx, pts, prog(t, T.belief - 0.3 + i * 0.15, 0.8), o.deep, 4, ca);
        // Beat 4: one random draw per curve.
        if (t > T.b4 && t < T.b5) {
          const da = m * pop(t, T.draw + 0.3 + i * 0.25, 0.4) * fadeOut(t, T.b5 - 0.4, 0.3);
          const win1 = i === 1 && t > T.highest - 0.4;
          dot(ctx, X(o.draw), o.y - 14, win1 ? 20 : 15, o.deep, da);
          if (win1) { ctx.save(); ctx.globalAlpha = da * 0.35; ctx.fillStyle = o.fill; ctx.beginPath(); ctx.arc(X(o.draw), o.y - 14, 38, 0, 6.283); ctx.fill(); ctx.restore(); }
          text(ctx, `${Math.round(o.draw * 100)}%`, X(o.draw), o.y + 26, { font: F.mono(24), color: o.deep, alpha: da });
        }
        if (t > T.b5) text(ctx, `shown ${o.share}`, 250, o.y + 6, { font: F.semi(28), color: o.deep, alpha: m * prog(t, (i ? T.others : T.wins) - 0.3 + i * 0.3, 0.4) });
      });
      text(ctx, 'success rate →', XR, 1110, { font: F.semi(24), color: C.muted, align: 'right', alpha: m * prog(t, T.belief, 0.4) });
      if (t > T.b4 && t < T.b5) {
        text(ctx, 'show: half-price vacuum', 660, 560, { font: F.semi(34), color: C.blueDeep, alpha: m * prog(t, T.highest - 0.3, 0.4) * fadeOut(t, T.b5 - 0.4, 0.3) });
        text(ctx, 'customer didn’t return → update', 660, 600, { font: F.semi(26), color: C.muted, alpha: m * prog(t, T.update, 0.4) * fadeOut(t, T.b5 - 0.4, 0.3) });
      }
    }
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      tile(ctx, 'Thompson sampling', CX, 620, { fill: C.lavender, color: C.ink, size: 54, alpha: b6, scale: pop(t, T.thompson - 0.2, 0.5) });
      text(ctx, 'shown as often as it’s', CX, 780, { font: F.semi(40), color: C.ink, alpha: b6 * prog(t, T.each - 0.2, 0.4) });
      text(ctx, 'likely to be the best', CX, 840, { font: F.semi(40), color: C.ink, alpha: b6 * prog(t, T.each + 0.6, 0.4) });
      tile(ctx, 'use the best', 370, 1000, { fill: C.teal, color: C.ink, size: 38, alpha: b6, scale: pop(t, T.exploring - 1.6, 0.5) });
      tile(ctx, 'keep exploring', 720, 1000, { fill: C.peach, color: C.ink, size: 38, alpha: b6, scale: pop(t, T.exploring - 0.3, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Thompson sampling',
    takeaway: 'Thompson sampling shows each option as often as it is likely to be the best.',
    section(t) {
      if (t < T.b2) return 'Thompson sampling';
      if (t < T.b3) return 'Three offers';
      if (t < T.b4) return 'A belief each';
      if (t < T.b5) return 'Draw and pick';
      if (t < T.b6) return 'It learns';
      return 'Name it';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { wax: C.tealDeep, vacuum: C.blueDeep, stamp: C.peachDeep, thompson: C.lavDeep, sampling: C.lavDeep, random: C.ink, exploring: C.peachDeep },
    draw(ctx, t) { hook(ctx, t); wash(ctx, t); },
  };
})();
