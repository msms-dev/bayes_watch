// Neural networks: Monty helps a craft brewery judge each batch. Pastel Lab style.
// Script: video/scripts/mlp.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, tick, cross, montyAt, back } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    decision: at('decision?'), monty: at("monty's"), temperature: at('temperature,'), sugar: at('sugar'), acidity: at('acidity.'), good: at('good,'), poured: at('poured'),
    b2: beat(2), neuron: at('neuron.'), multiplies: at('multiplies'), adds: at('adds'), squashes: at('squashes'), score: at('score'), straight: at('straight'),
    b3: beat(3), several: at('several'), warm: at('warm.'), sweet: at('sweet.'), sour: at('sour.'), layer: at('layer.'), pattern: at('pattern.'),
    b4: beat(4), second: at('second'), combines: at('combines'), warm2: at('warm', 48), bad: at('bad'), stack: at('stack'), curvy: at('curvy'),
    b5: beat(5), random: at('random,'), compares: at('compares'), verdict: at('verdict,'), nudges: at('nudges'), backprop: at('backpropagation.'), thousands: at('thousands'), gets: at('gets'),
    b6: beat(6), neural2: at('neural', 73.5), perceptron: at('perceptron.'), simple: at('simple'), image: at('image'), speech: at('speech'),
  };
  const IN = [[215, 610, 'temperature', C.salmon], [215, 820, 'sugar', C.peach], [215, 1030, 'acidity', C.greenFill]];
  const L1y = [610, 820, 1030], L1x = 480, L2 = [[710, 715], [710, 925]], OUT = [905, 820];
  let seed = 51; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const W1 = IN.map(() => L1y.map(() => 0.3 + rnd())), W2 = L1y.map(() => L2.map(() => 0.3 + rnd())), W3 = L2.map(() => 0.3 + rnd());
  const J = Array.from({ length: 30 }, () => rnd() * 6.28);

  function node(ctx, x, y, r, fill, a, glow = 0, label = '') {
    if (a <= 0 || r <= 0.5) return;
    ctx.save(); ctx.globalAlpha = a; if (glow > 0) { ctx.shadowColor = C.teal; ctx.shadowBlur = 30 * glow; }
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.28); ctx.fillStyle = fill; ctx.fill(); ctx.shadowColor = 'transparent'; ctx.strokeStyle = C.tealDeep; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    if (label) text(ctx, label, x, y + 2, { font: F.semi(r * 0.7), color: C.ink, alpha: a });
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Neural networks', CX, 450, { font: F.semi(100), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    const cols = [[260, [700, 860, 1020]], [540, [640, 780, 920, 1060]], [820, [780, 920]]];
    cols.forEach(([x, ys], c) => { if (c < 2) cols[c + 1][1].forEach((y2) => ys.forEach((y) => strokeOn(ctx, [[x, y], [cols[c + 1][0], y2]], prog(t, 0.4 + c * 0.6, 0.5), C.border, 3, a))); });
    cols.forEach(([x, ys], c) => ys.forEach((y) => node(ctx, x, y, 30 * pop(t, 0.2 + c * 0.6, 0.4), C.surface, a, win(t, 1.2 + c * 0.6, 2 + c * 0.6, 0.3))));
  }

  function brewery(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The brewery', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.poured, T.gets, T.speech] });
    if (k < 0.9) return;
    const tr = prog(t, T.random - 0.3, 0.5);
    const wj = (w, i) => (tr > 0 && t < T.gets ? Math.max(0.2, w + 0.5 * Math.sin(J[i % 30] + t * 1.5) * (1 - prog(t, T.thousands, 1.5))) : w);
    const show1 = t > T.b2 - 0.3, many = prog(t, T.several - 0.2, 0.8), show2 = prog(t, T.second - 0.3, 0.6);
    const outX = lerp(OUT[0] - 100, OUT[0], show2) + (show1 ? 0 : 0);
    // Edges input → layer 1 (one neuron in beat 2, three from beat 3).
    if (show1) IN.forEach(([x, y], i) => L1y.forEach((y1, j) => {
      const vis = j === 1 ? 1 : many;
      if (vis <= 0) return;
      const w = wj(W1[i][j], i * 3 + j);
      const k1 = prog(t, T.multiplies - 0.4 + i * 0.25, 0.5);
      const hot = (j === 0 && i === 0 ? win(t, T.warm - 0.4, T.warm + 1, 0.3) : 0) + (j === 1 && i === 1 ? win(t, T.sweet - 0.4, T.sweet + 1, 0.3) : 0) + (j === 2 && i === 2 ? win(t, T.sour - 0.4, T.sour + 1, 0.3) : 0);
      strokeOn(ctx, [[x + 70, y], [L1x - 44, j === 1 && many < 1 ? lerp(820, y1, many) : y1]], k1, hot > 0 ? C.tealDeep : C.lavender, 2 + w * 6, a * vis);
    }));
    if (show2 > 0) L1y.forEach((y1, j) => L2.forEach(([x2, y2], m) => { const hot = m === 0 && j < 2 ? win(t, T.warm2 - 0.3, T.bad + 1, 0.3) : 0; strokeOn(ctx, [[L1x + 44, y1], [x2 - 40, y2]], show2, hot > 0 ? C.salmonDeep : C.lavender, 2 + wj(W2[j][m], 9 + j * 2 + m) * 6, a); }));
    // Edges to output.
    if (show1) {
      const src = show2 > 0.5 ? L2.map(([x, y]) => [x, y]) : [[L1x, 820]];
      src.forEach(([x, y], i) => strokeOn(ctx, [[x + 36, y], [outX - 40, OUT[1]]], prog(t, T.score - 0.3, 0.5), C.lavender, 2 + wj(W3[i] || 1, 20 + i) * 5, a));
    }
    // Error pulse backwards (beat 5).
    const pk = prog(t, T.nudges - 0.4, 1.6, clamp);
    if (pk > 0 && pk < 1) {
      const path = [[outX, OUT[1]], [L2[0][0], L2[0][1]], [L1x, L1y[0]], [IN[0][0], IN[0][1]]];
      const seg = Math.min(2, Math.floor(pk * 3)), f = pk * 3 - seg;
      [0, 1, 2].forEach((o) => { const p2 = [[outX, OUT[1]], L2[o % 2], [L1x, L1y[o]], [IN[o][0], IN[o][1]]]; const s = Math.min(2, seg); E.dot(ctx, lerp(p2[s][0], p2[s + 1][0], f), lerp(p2[s][1], p2[s + 1][1], f), 12, C.salmonDeep, a); });
      void path;
    }
    // Inputs.
    IN.forEach(([x, y, s, fill], i) => tile(ctx, s, x, y, { fill, color: C.ink, size: 30, alpha: a, scale: pop(t, [T.temperature, T.sugar, T.acidity][i] - 0.2, 0.4) }));
    // Layer 1.
    if (show1) L1y.forEach((y, j) => {
      const vis = j === 1 ? pop(t, T.neuron - 0.3, 0.5) : many;
      const ny = j === 1 ? 820 : lerp(820, y, many);
      const g = (j === 0 ? win(t, T.warm - 0.4, T.warm + 1, 0.3) : j === 1 ? win(t, T.sweet - 0.4, T.sweet + 1, 0.3) : win(t, T.sour - 0.4, T.sour + 1, 0.3)) + win(t, T.b6, T.b6 + 2.5, 0.4);
      node(ctx, L1x, ny, 44 * clamp(vis * 1.2), C.surface, a * clamp(vis * 2), g, many < 0.5 && j === 1 ? (t > T.adds - 0.2 ? (t > T.squashes - 0.2 ? 'σ' : 'Σ') : '') : '');
    });
    // Layer 2.
    if (show2 > 0) L2.forEach(([x, y], m) => node(ctx, x, y, 40 * pop(t, T.second - 0.2 + m * 0.15, 0.5), C.surface, a, (m === 0 ? win(t, T.bad - 0.4, T.bad + 1, 0.3) : 0) + win(t, T.b6 + 0.3, T.b6 + 2.8, 0.4)));
    // Output.
    if (show1) {
      node(ctx, outX, OUT[1], 48 * pop(t, T.score - 0.3, 0.5), C.tealTint, a, win(t, T.b6 + 0.6, T.b6 + 3, 0.4));
      let sc = '0.72';
      if (t > T.compares) sc = '0.81';
      text(ctx, sc, outX, OUT[1] + 2, { font: F.monoBold(30), color: C.tealDeep, alpha: a * prog(t, T.score, 0.3) });
    }
    // Labels by beat.
    const b1a = a * fadeOut(t, T.b2 - 0.3, 0.4);
    tile(ctx, 'good ✓', 860, 700, { fill: C.greenFill, color: C.greenDeep, size: 32, alpha: b1a, scale: pop(t, T.good - 0.1, 0.5) });
    tile(ctx, 'pour away ✗', 860, 940, { fill: C.salmonTint, color: C.salmonDeep, size: 32, alpha: b1a, scale: pop(t, T.poured - 0.1, 0.5) });
    const b2a = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    tile(ctx, '× weights, then add', 600, 1120, { fill: C.lavender, color: C.ink, size: 28, alpha: b2a, scale: pop(t, T.multiplies, 0.5) });
    tile(ctx, 'score 0 → 1', OUT[0] - 10, 920, { fill: C.tealTint, color: C.tealDeep, size: 26, alpha: b2a, scale: pop(t, T.score + 0.4, 0.5) });
    // The dividing-line inset (beats 2 and 4).
    const ia = a * Math.max(win(t, T.straight - 0.5, T.b3, 0.3), win(t, T.curvy - 0.8, T.b5, 0.3));
    if (ia > 0) {
      card(ctx, 640, 500, 340, 170, { alpha: ia });
      const pts = Array.from({ length: 26 }, (_, i) => [660 + ((i * 53) % 300), 520 + ((i * 37) % 130)]);
      const curve = (x) => (t > T.b4 ? 585 + 45 * Math.sin((x - 660) / 45) : 660 - (x - 660) * 0.5);
      void 0;
      pts.forEach(([x, y]) => E.dot(ctx, x, y, 6, y > curve(x) ? C.greenDeep : C.salmonDeep, ia));
      strokeOn(ctx, Array.from({ length: 31 }, (_, i) => { const x = 650 + i * 10.6; return [x, clamp(curve(x), 505, 665)]; }), 1, C.tealDeep, 4, ia);
    }
    const b3a = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    [['too warm?', T.warm, 610], ['too sweet?', T.sweet, 820], ['too sour?', T.sour, 1030]].forEach(([s, t0, y]) => tile(ctx, s, 650, y, { fill: C.tealTint, color: C.tealDeep, size: 28, alpha: b3a, scale: pop(t, t0 - 0.2, 0.5) }));
    tile(ctx, 'a layer', L1x, 530, { fill: C.lavender, color: C.ink, size: 30, alpha: a * fadeOut(t, T.b5 - 0.2, 0.3), scale: pop(t, T.layer - 0.1, 0.5) });
    tile(ctx, 'second layer', 710, 630, { fill: C.lavender, color: C.ink, size: 28, alpha: a * fadeOut(t, T.curvy - 1.1, 0.3), scale: pop(t, T.second, 0.5) });
    tile(ctx, 'warm + sweet = bad', 760, 1120, { fill: C.salmonTint, color: C.salmonDeep, size: 28, alpha: a * fadeOut(t, T.stack, 0.3), scale: pop(t, T.bad - 0.3, 0.5) });
    // Beat 5: training.
    const b5a = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5a > 0) {
      tile(ctx, 'random weights', 480, 1125, { fill: C.peach, color: C.ink, size: 28, alpha: b5a * fadeOut(t, T.compares - 0.3, 0.3), scale: pop(t, T.random - 0.2, 0.5) });
      tile(ctx, 'guess: good', 880, 690, { fill: C.greenFill, color: C.greenDeep, size: 26, alpha: b5a * fadeOut(t, T.thousands - 0.3, 0.3), scale: pop(t, T.compares - 0.1, 0.5) });
      tile(ctx, 'brewer: bad', 880, 950, { fill: C.salmonTint, color: C.salmonDeep, size: 26, alpha: b5a * fadeOut(t, T.thousands - 0.3, 0.3), scale: pop(t, T.verdict - 0.3, 0.5) });
      tile(ctx, 'backpropagation', 480, 1125, { fill: C.lavender, color: C.ink, size: 30, alpha: b5a * fadeOut(t, T.thousands - 0.3, 0.3), scale: pop(t, T.backprop, 0.5) });
      const kt = prog(t, T.thousands - 0.3, 0.4);
      if (kt > 0) {
        const n = Math.round(5000 * ease(prog(t, T.thousands - 0.2, 1.6)));
        text(ctx, `${n.toLocaleString('en-GB')} batches`, 330, 1127, { font: F.monoBold(30), color: C.ink, alpha: b5a * kt });
        ctx.save(); ctx.globalAlpha = b5a * kt; ctx.fillStyle = C.tile; roundRect(ctx, 540, 1113, 380, 28, 14); ctx.fill(); ctx.fillStyle = C.teal; roundRect(ctx, 540, 1113, 380 * lerp(0.5, 0.95, ease(prog(t, T.thousands - 0.2, 1.6))), 28, 14); ctx.fill(); ctx.restore();
      }
    }
    // Beat 6.
    const b6a = a * prog(t, T.b6, 0.4);
    if (b6a > 0) {
      text(ctx, 'multi-layer perceptron', CX, 1125, { font: F.semi(40), color: C.lavDeep, alpha: b6a * prog(t, T.perceptron - 0.6, 0.4) * fadeOut(t, T.image - 0.4, 0.3) });
      tile(ctx, 'images', 380, 1125, { fill: C.blue, color: C.ink, size: 34, alpha: b6a, scale: pop(t, T.image - 0.1, 0.5) });
      tile(ctx, 'speech', 700, 1125, { fill: C.peach, color: C.ink, size: 34, alpha: b6a, scale: pop(t, T.speech - 0.1, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Neural networks',
    takeaway: 'Simple neurons, stacked in layers, learning their weights from examples.',
    section(t) {
      if (t < T.b2) return 'Neural networks';
      if (t < T.b3) return 'One neuron';
      if (t < T.b4) return 'A layer';
      if (t < T.b5) return 'More layers';
      if (t < T.b6) return 'Training';
      return 'Neural networks';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { neuron: C.tealDeep, neurons: C.tealDeep, weight: C.lavDeep, weights: C.lavDeep, layer: C.lavDeep, layers: C.lavDeep, backpropagation: C.salmonDeep, warm: C.salmonDeep, sweet: C.peachDeep, sour: C.greenDeep, network: C.tealDeep, perceptron: C.lavDeep },
    draw(ctx, t) { hook(ctx, t); brewery(ctx, t); },
  };
})();
