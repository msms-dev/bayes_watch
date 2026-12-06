// Functions: Monty helps a taxi firm price trips. Pastel Lab style.
// Script: video/scripts/functions.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, tick, cross, montyAt, equation, back, quad } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    machine: at('machine.'), monty: at("monty's"), trip: at('trip.'),
    b2: beat(2), exactly: at('exactly'), miles: at('miles', 13), fare: at('fare', 14), put: at('put'), out8: at('8'), five: at('5', 19), out14: at('14'),
    b3: beat(3), inside: at('inside'), rule: at('rule.'), fareEq: at('fare', 24.5), mile: at('mile.'), write: at('write'), f: at('f', 30), eq: at('equals', 30.5), four: at('4', 31), plus: at('plus', 31.3), twox: at('2', 31.6), xin: at('input.'), xout: at('output.'),
    b4: beat(4), feed: at('feed'), plot: at('plot'), join: at('join'), graph: at('graph'), every: at('every', 45), one: at('one', 46.5),
    b5: beat(5), two: at('two'), never: at('never'), not: at('not'), one5: at('one', 54.5), every5: at('every', 56),
    b6: beat(6), models: at('models'), data: at('data'), prediction: at('prediction'), training: at('training'), rule6: at('rule', 65),
  };
  const fare = (m) => 4 + 2 * m;

  /** The machine: a box with an input funnel on top and an output chute below. */
  function machine(ctx, x, y, s, a, { label = 'f', lid = 0, fill = C.peach, inside = '' } = {}) {
    if (s <= 0.01 || a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = C.tile; ctx.beginPath(); ctx.moveTo(-70, -150); ctx.lineTo(70, -150); ctx.lineTo(30, -110); ctx.lineTo(-30, -110); ctx.closePath(); ctx.fill();
    ctx.shadowColor = 'rgba(60,50,30,0.14)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
    roundRect(ctx, -160, -110, 320, 220, 30); ctx.fillStyle = fill; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.fillStyle = C.tile; roundRect(ctx, -30, 110, 60, 40, 8); ctx.fill();
    if (lid > 0) { ctx.fillStyle = C.surface; roundRect(ctx, -140, -90, 280, 180, 20); ctx.globalAlpha = a * lid; ctx.fill(); ctx.globalAlpha = a; }
    ctx.restore();
    if (inside && lid > 0.5) text(ctx, inside, x, y + 2, { font: F.semi(34 * s), color: C.ink, alpha: a });
    else text(ctx, label, x, y + 4, { font: F.semi((label.length > 1 ? 64 : 90) * s), color: label.length > 1 ? C.lavDeep : C.peachDeep, alpha: a * (1 - lid) });
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Functions', CX, 450, { font: F.semi(110), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    machine(ctx, CX, 820, 1.1 * pop(t, 0.2, 0.6), a);
    const kin = ease(prog(t, 0.9, 0.7)), kout = ease(prog(t, 1.9, 0.7));
    if (kin < 1) tile(ctx, '3', CX, lerp(560, 650, kin), { fill: C.blue, color: C.ink, size: 44, alpha: a * prog(t, 0.6, 0.3) });
    if (kout > 0) tile(ctx, '10', CX, lerp(960, 1060, kout), { fill: C.tealTint, color: C.tealDeep, size: 44, alpha: a });
    tile(ctx, 'a machine', 820, 640, { fill: C.lavender, color: C.ink, size: 34, alpha: a, scale: pop(t, T.machine - 0.2, 0.5) });
  }

  function taxi(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The taxi firm', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.trip, T.out14, T.graph, T.rule6] });
    if (k < 0.9) return;
    // Machine position: centre (beats 1–3), top-left (beats 4–5), centre again (beat 6).
    const toCorner = ease(prog(t, T.b4 - 0.2, 0.8)) * (1 - ease(prog(t, T.b6 - 0.2, 0.8)));
    const mx = lerp(CX, 240, toCorner), my = lerp(790, 640, toCorner), ms = lerp(1.3, 0.55, toCorner);
    const lid = ease(prog(t, T.inside, 0.6)) * fadeOut(t, T.b4 - 0.3, 0.4);
    const isModel = t > T.models - 0.3;
    machine(ctx, mx, my, ms * pop(t, T.monty + 0.6, 0.6), a, { label: isModel ? 'model' : 'f', lid, inside: t > T.fareEq - 0.2 ? '£4 + £2 per mile' : '', fill: isModel ? C.lavender : C.peach });
    // Beat 2: trips through the machine.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      tile(ctx, 'miles in', 250, 580, { fill: C.blue, color: C.ink, size: 34, alpha: b2, scale: pop(t, T.miles - 0.1, 0.4) });
      tile(ctx, 'fare out', 250, 1050, { fill: C.tealTint, color: C.tealDeep, size: 34, alpha: b2, scale: pop(t, T.fare - 0.1, 0.4) });
      [['2 miles', '£8', T.put, T.out8], ['5 miles', '£14', T.five - 0.2, T.out14]].forEach(([inp, out, t0, t1], i) => {
        const kin = ease(prog(t, t0, 0.7)), kout = ease(prog(t, t1 - 0.4, 0.7));
        const gone = i === 0 ? fadeOut(t, T.five - 0.4, 0.3) : 1;
        if (kin > 0 && kin < 1) tile(ctx, inp, CX, lerp(520, 610, kin), { fill: C.blue, color: C.ink, size: 38, alpha: b2 });
        if (kout > 0) tile(ctx, out, CX, lerp(1000, 1090, kout), { fill: C.tealTint, color: C.tealDeep, size: 48, alpha: b2 * gone });
      });
    }
    // Beat 3: the rule as an equation.
    const b3 = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (b3 > 0 && t > T.f - 0.4) {
      ctx.save(); ctx.globalAlpha = b3;
      equation(ctx, [{ s: 'f(x)', color: C.tealDeep, t: T.f }, { s: '=', color: C.muted, t: T.eq }, { s: '4', color: C.peachDeep, t: T.four }, { s: '+', color: C.muted, t: T.plus }, { s: '2x', color: C.lavDeep, t: T.twox }], t, 1060, { size: 72 });
      ctx.restore();
      tile(ctx, 'x = input', 300, 1135, { fill: C.blue, color: C.ink, size: 28, alpha: b3, scale: pop(t, T.xin - 0.5, 0.4) });
      tile(ctx, 'f(x) = output', 780, 1135, { fill: C.tealTint, color: C.tealDeep, size: 28, alpha: b3, scale: pop(t, T.xout - 0.5, 0.4) });
    }
    // Beats 4–5: the graph.
    const g = a * Math.min(prog(t, T.b4 + 0.2, 0.4), fadeOut(t, T.b6 - 0.2, 0.4));
    if (g > 0) {
      const P = { l: 430, r: 960, t: 560, b: 1090 }, X = (v) => P.l + (v / 10) * (P.r - P.l), Y = (v) => P.b - (v / 26) * (P.b - P.t);
      strokeOn(ctx, [[P.l, P.t - 10], [P.l, P.b], [P.r, P.b]], prog(t, T.b4 + 0.3, 0.6), C.muted, 3, g);
      text(ctx, 'miles →', (P.l + P.r) / 2, P.b + 40, { font: F.semi(26), color: C.blueDeep, alpha: g });
      text(ctx, '£ fare', P.l + 8, P.t - 28, { font: F.semi(26), color: C.tealDeep, align: 'left', alpha: g });
      strokeOn(ctx, [[X(0), Y(4)], [X(10), Y(24)]], prog(t, T.join - 0.2, 0.8), C.tealDeep, 6, g);
      for (let m = 1; m <= 10; m++) {
        const kd = ease(prog(t, T.plot - 0.4 + m * 0.18, 0.5));
        if (kd <= 0) continue;
        const [x, y] = quad([240, 760], [lerp(240, X(m), 0.5), 560], [X(m), Y(fare(m))], kd);
        E.dot(ctx, x, y, 11, C.tealDeep, g);
      }
      tile(ctx, 'the graph of f', X(3.2), Y(18), { fill: C.tealTint, color: C.tealDeep, size: 28, alpha: g * fadeOut(t, T.b5 - 0.2, 0.3), scale: pop(t, T.graph - 0.1, 0.5) });
      // Exactly one point above each input.
      const ke = win(t, T.every - 0.2, T.b5 - 0.2, 0.3);
      if (ke > 0) { strokeOn(ctx, [[X(7), P.b], [X(7), P.t]], 1, C.blueDeep, 3, g * ke, [8, 8]); strokeOn(ctx, E.circlePts(X(7), Y(fare(7)), 20), prog(t, T.one - 0.2, 0.5), C.tealDeep, 4, g * ke); }
      // Beat 5: two fares for 3 miles.
      const k5 = prog(t, T.two - 0.2, 0.4) * fadeOut(t, T.one5 - 0.2, 0.3);
      if (k5 > 0) { E.dot(ctx, X(3), Y(13), 13, C.salmonDeep, g * k5); strokeOn(ctx, [[X(3), P.b], [X(3), P.t]], 1, C.salmonDeep, 3, g * k5, [8, 8]); tile(ctx, '£10 or £13?', X(3) + 150, Y(15), { fill: C.salmonTint, color: C.salmonDeep, size: 28, alpha: g * k5 }); }
      cross(ctx, 240, 900, prog(t, T.not - 0.1, 0.5) * fadeOut(t, T.one5 - 0.2, 0.3), 1.4, g);
      text(ctx, 'not a function', 240, 980, { font: F.semi(30), color: C.salmonDeep, alpha: g * prog(t, T.not, 0.3) * fadeOut(t, T.one5 - 0.2, 0.3) });
      tick(ctx, 240, 900, prog(t, T.one5, 0.5), 1.4, g);
      text(ctx, 'one in, one out', 240, 980, { font: F.semi(30), color: C.greenDeep, alpha: g * prog(t, T.one5 + 0.2, 0.3) });
    }
    // Beat 6: models are functions.
    const b6 = a * prog(t, T.b6 + 0.4, 0.4);
    if (b6 > 0) {
      tile(ctx, 'data in', CX, 560, { fill: C.blue, color: C.ink, size: 34, alpha: b6, scale: pop(t, T.data - 0.1, 0.5) });
      tile(ctx, 'prediction out', CX, 1020, { fill: C.tealTint, color: C.tealDeep, size: 34, alpha: b6, scale: pop(t, T.prediction - 0.1, 0.5) });
      tile(ctx, 'training = finding the rule', CX, 1110, { fill: C.lavender, color: C.ink, size: 30, alpha: b6, scale: pop(t, T.training - 0.1, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Functions',
    takeaway: 'A function takes an input and gives exactly one output, every time.',
    section(t) {
      if (t < T.b2) return 'Functions';
      if (t < T.b3) return 'A machine';
      if (t < T.b4) return 'The rule';
      if (t < T.b5) return 'The graph';
      if (t < T.b6) return 'One in, one out';
      return 'Models are functions';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { function: C.tealDeep, functions: C.tealDeep, machine: C.peachDeep, input: C.blueDeep, output: C.tealDeep, miles: C.blueDeep, fare: C.tealDeep, rule: C.peachDeep, graph: C.tealDeep, x: C.lavDeep, f: C.tealDeep },
    draw(ctx, t) { hook(ctx, t); taxi(ctx, t); },
  };
})();
