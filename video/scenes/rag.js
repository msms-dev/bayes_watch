// Retrieval augmented generation: Monty helps a hardware store's chatbot. Pastel Lab style.
// Script: video/scripts/rag.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, tick, cross, montyAt, back, arrow, quad } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    up: at('up', 1.6), business: at('business?'), monty: at("monty's"), chatbot: at('chatbot', 5.5),
    b2: beat(2), asks: at('asks:'), drill: at('drill?'), plain: at('plain'), manuals: at('manuals.'), guesses: at('guesses.'), two: at('two'), three: at('three.'),
    b3: beat(3), step: at('step.'), search: at('search'), relevant: at('relevant'), manuals3: at('manuals,', 29), policy: at('policy,'), product: at('product'), finds: at('finds'), turbo3: at('turbo', 34),
    b4: beat(4), paste: at('paste'), prompt: at('prompt,'), alongside: at('alongside'), answer4: at('answer', 41.5), only: at('only', 42.5),
    b5: beat(5), writes: at('writes'), three5: at('three', 48.5), labour: at('labour.'), show: at('show'), came: at('came'),
    b6: beat(6), retrieval: at('retrieval'), retrieve: at('retrieve'), add: at('add', 58), generate: at('generate.', 59), change: at('change,'), documents: at('documents.', 62), retraining: at('retraining'),
  };
  function doc(ctx, x, y, s, title, fill, a, glow = 0) {
    if (a <= 0 || s <= 0.01) return;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
    if (glow > 0) { ctx.shadowColor = C.teal; ctx.shadowBlur = 30 * glow; } else { ctx.shadowColor = 'rgba(60,50,30,0.12)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; }
    ctx.beginPath(); ctx.moveTo(-80, -100); ctx.lineTo(50, -100); ctx.lineTo(80, -70); ctx.lineTo(80, 100); ctx.lineTo(-80, 100); ctx.closePath(); ctx.fillStyle = C.surface; ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.strokeStyle = glow > 0 ? C.tealDeep : C.border; ctx.lineWidth = glow > 0 ? 4 : 2; ctx.stroke();
    ctx.fillStyle = fill; roundRect(ctx, -64, -84, 128, 34, 8); ctx.fill();
    ctx.fillStyle = C.tile; for (let i = 0; i < 5; i++) { roundRect(ctx, -64, -30 + i * 24, i % 2 ? 100 : 128, 10, 5); ctx.fill(); }
    ctx.restore();
    text(ctx, title, x, y - 125 * s, { font: F.semi(22 * s), color: C.ink, alpha: a });
  }
  function bubble(ctx, s, x, y, w, fill, a, size = 34, align = 'left') {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = fill; roundRect(ctx, x, y, w, size + 50, 26); ctx.fill(); ctx.restore();
    text(ctx, s, align === 'left' ? x + 28 : x + w / 2, y + (size + 50) / 2 + 2, { font: F.semi(size), color: C.ink, align, alpha: a });
  }
  const typed = (s, t, t0, dur) => s.slice(0, Math.round(s.length * prog(t, t0, dur, clamp)));
  const model = (ctx, t, x, y, a, k) => { if (k <= 0.01 || a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); card(ctx, -160, -55, 320, 110, { alpha: a, fill: C.lavender, stroke: C.lavDeep }); text(ctx, 'language model', 0, 2, { font: F.semi(32), color: C.ink, alpha: a }); ctx.restore(); };

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'RAG', CX, 440, { font: F.semi(130), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    text(ctx, 'retrieval augmented generation', CX, 530, { font: F.mono(30), color: C.muted, alpha: a * prog(t, 0.3, 0.5) });
    bubble(ctx, 'Sure! It\'s 2 years.', 140, 700, 480, C.tealTint, a * pop(t, 0.4, 0.5), 38);
    cross(ctx, 580, 742, prog(t, T.up - 0.2, 0.5), 1.1, a);
    [0, 1, 2].forEach((i) => doc(ctx, 800 + i * 26, 900 - i * 26, 1.1 * pop(t, T.business - 0.6 + i * 0.15, 0.5), ['manual', 'warranty', 'products'][i], [C.blue, C.peach, C.greenFill][i], a));
  }

  function store(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The hardware store', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.three, T.finds, T.labour, T.retraining] });
    if (k < 0.9) return;
    const ia = a * fadeOut(t, T.b2 - 0.3, 0.4);
    if (ia > 0) { const kc = pop(t, T.chatbot - 0.2, 0.6); if (kc > 0.01) { ctx.save(); ctx.translate(CX, 800); ctx.scale(kc, kc); card(ctx, -260, -200, 520, 400, { alpha: ia, stroke: C.teal }); text(ctx, 'store chatbot', 0, -150, { font: F.semi(32), color: C.tealDeep, alpha: ia }); bubble(ctx, 'Hi! How can I help?', -220, -90, 380, C.tealTint, ia, 30); bubble(ctx, '…', 60, 30, 160, C.peach, ia, 30, 'center'); ctx.restore(); } }
    // Beat 2: the guess.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      bubble(ctx, typed("What's the warranty on the Turbo 500 drill?", t, T.asks + 0.4, T.drill - T.asks), 110, 540, 860, C.peach, b2 * prog(t, T.asks - 0.2, 0.3), 32);
      model(ctx, t, 380, 760, b2, pop(t, T.plain - 0.2, 0.5));
      const km = pop(t, T.manuals - 0.6, 0.5);
      doc(ctx, 780, 760, 0.9 * km, 'store manuals', C.blue, b2 * 0.6);
      cross(ctx, 780, 760, prog(t, T.manuals - 0.1, 0.5), 1.4, b2);
      text(ctx, 'never seen', 780, 880, { font: F.semi(28), color: C.salmonDeep, alpha: b2 * prog(t, T.manuals, 0.3) });
      bubble(ctx, '2 years', 420, 950, 260, C.tealTint, b2 * pop(t, T.two - 0.2, 0.4), 40, 'center');
      cross(ctx, 720, 992, prog(t, T.two + 0.6, 0.4), 1.1, b2);
      text(ctx, 'real answer: 3 years', CX, 1115, { font: F.semi(34), color: C.greenDeep, alpha: b2 * prog(t, T.three - 0.2, 0.4) });
    }
    // Beat 3: retrieve.
    const b3 = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.3, 0.4));
    const docs = [['Turbo 500 manual', C.blue, T.manuals3], ['warranty policy', C.peach, T.policy], ['product page', C.greenFill, T.product], ['returns', C.lavender, 0], ['Saw X2 manual', C.blue, 0], ['Turbo 500 warranty', C.peach, T.finds], ['delivery', C.lavender, 0], ['Drill Pro page', C.greenFill, 0]];
    if (b3 > 0) {
      tile(ctx, '1 · retrieve', 870, 475, { fill: C.teal, color: C.ink, size: 30, alpha: b3, scale: pop(t, T.step - 0.1, 0.5) });
      const beamX = lerp(80, 1000, prog(t, T.search, T.relevant - T.search + 0.8, clamp));
      if (t > T.search && t < T.relevant + 0.9) { ctx.save(); ctx.globalAlpha = b3 * 0.18; ctx.fillStyle = C.teal; ctx.fillRect(beamX - 60, 540, 120, 520); ctx.restore(); }
      docs.forEach(([title, fill, th], i) => {
        if (i === 5 && t > T.finds - 0.1) return;
        const x = 190 + (i % 4) * 233, y = 680 + Math.floor(i / 4) * 280;
        const g = th ? win(t, th - 0.3, th + 1.1, 0.3) : 0;
        doc(ctx, x, y, 0.95 * pop(t, T.search - 0.4 + i * 0.07, 0.4), title, fill, b3 * (t > T.finds ? 0.4 : 1), g);
      });
      const kf = ease(prog(t, T.finds - 0.1, 0.9));
      if (t > T.finds - 0.1) { const [x, y] = [lerp(190 + 233, CX, kf), lerp(960, 800, kf)]; doc(ctx, x, y, lerp(0.95, 1.7, kf), 'Turbo 500 warranty', C.peach, b3, 1); text(ctx, '3 years, parts & labour', x, y + 210, { font: F.semi(32), color: C.ink, alpha: b3 * prog(t, T.turbo3, 0.4) }); }
    }
    // Beat 4: augment.
    const b4 = a * Math.min(prog(t, T.b4 - 0.1, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) {
      tile(ctx, '2 · augment', 870, 475, { fill: C.peach, color: C.ink, size: 30, alpha: b4 });
      card(ctx, 110, 540, 860, 560, { alpha: b4, stroke: C.lavender });
      text(ctx, 'prompt', 150, 580, { font: F.mono(24), color: C.lavDeep, align: 'left', alpha: b4 });
      text(ctx, typed('Answer using only this information:', t, T.answer4 - 0.2, 1.6), 150, 640, { font: F.semi(32), color: C.lavDeep, align: 'left', alpha: b4 });
      const ks = ease(prog(t, T.paste - 0.2, 0.9));
      ctx.save(); ctx.globalAlpha = b4 * ks; ctx.fillStyle = C.peach; roundRect(ctx, 150, lerp(1180, 690, ks), 780, 190, 18); ctx.fill(); ctx.restore();
      text(ctx, 'Turbo 500 warranty: 3 years,', 180, lerp(1180, 690, ks) + 70, { font: F.semi(32), color: C.ink, align: 'left', alpha: b4 * ks });
      text(ctx, 'covers parts and labour.', 180, lerp(1180, 690, ks) + 120, { font: F.semi(32), color: C.ink, align: 'left', alpha: b4 * ks });
      const kq = ease(prog(t, T.alongside - 0.3, 0.7));
      text(ctx, "Q: What's the warranty on the Turbo 500?", 150, lerp(1150, 960, kq), { font: F.semi(32), color: C.ink, align: 'left', alpha: b4 * kq });
    }
    // Beat 5: generate.
    const b5 = a * Math.min(prog(t, T.b5 - 0.1, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      tile(ctx, '3 · generate', 870, 475, { fill: C.lavender, color: C.ink, size: 30, alpha: b5 });
      bubble(ctx, "What's the warranty on the Turbo 500 drill?", 110, 540, 860, C.peach, b5, 32);
      model(ctx, t, CX, 760, b5, 1);
      arrow(ctx, CX, 820, CX, 880, C.muted, { k: prog(t, T.writes - 0.3, 0.4), width: 5, head: 16, alpha: b5 });
      bubble(ctx, typed('3 years, parts and labour.', t, T.three5 - 0.2, T.labour - T.three5 + 0.5), 230, 900, 620, C.tealTint, b5 * prog(t, T.writes, 0.3), 40);
      tick(ctx, 900, 942, prog(t, T.labour, 0.4), 1.1, b5);
      tile(ctx, 'source: Turbo 500 warranty page', CX, 1080, { fill: C.peach, color: C.ink, size: 28, alpha: b5, scale: pop(t, T.show - 0.1, 0.5) });
    }
    // Beat 6: name it.
    const b6 = a * prog(t, T.b6, 0.4);
    if (b6 > 0) {
      text(ctx, 'Retrieval augmented generation', CX, 580, { font: F.semi(48), color: C.lavDeep, alpha: b6 * prog(t, T.retrieval - 0.1, 0.4) });
      [['retrieve', C.teal, T.retrieve, 240], ['augment', C.peach, T.add, CX], ['generate', C.lavender, T.generate, 840]].forEach(([s, fill, t0, x], i) => {
        tile(ctx, s, x, 720, { fill, color: C.ink, size: 40, alpha: b6, scale: pop(t, t0 - 0.2, 0.5) });
        if (i < 2) arrow(ctx, x + 115, 720, x + 185, 720, C.muted, { k: prog(t, t0 + 0.3, 0.4), width: 5, head: 16, alpha: b6 });
      });
      const kv = prog(t, T.change - 0.3, 0.5);
      doc(ctx, 360, 950, 1.0 * pop(t, T.change - 0.6, 0.5), t > T.documents - 0.2 ? 'warranty v2' : 'warranty v1', C.peach, b6, win(t, T.documents - 0.3, T.documents + 1, 0.3));
      text(ctx, 'update the documents', 600, 930, { font: F.semi(32), color: C.ink, align: 'left', alpha: b6 * kv });
      tile(ctx, 'no retraining', 700, 1010, { fill: C.tealTint, color: C.tealDeep, size: 34, alpha: b6, scale: pop(t, T.retraining - 0.3, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Retrieval augmented generation',
    takeaway: 'Retrieve the facts, add them to the prompt, then generate.',
    section(t) {
      if (t < T.b2) return 'RAG';
      if (t < T.b3) return 'The guess';
      if (t < T.b4) return '1 · Retrieve';
      if (t < T.b5) return '2 · Augment';
      if (t < T.b6) return '3 · Generate';
      return 'RAG';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { retrieval: C.tealDeep, retrieve: C.tealDeep, search: C.tealDeep, augmented: C.peachDeep, prompt: C.peachDeep, paste: C.peachDeep, generation: C.lavDeep, generate: C.lavDeep, guesses: C.salmonDeep, documents: C.tealDeep, manuals: C.blueDeep, warranty: C.peachDeep },
    draw(ctx, t) { hook(ctx, t); store(ctx, t); },
  };
})();
