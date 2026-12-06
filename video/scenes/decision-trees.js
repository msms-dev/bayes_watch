// Decision trees: 20 questions for subscribers. Script: video/scripts/decision-trees.md
(() => {
  const { C, F, Z, lerp, ease, easeOut, prog, at, beat, text, dot, panel, roundRect } = E;
  const CX = Z.cx;

  const T = {
    cancel: at('cancel', 5), q: at('where', 9), b2: beat(2), green: at('green', 9), red: at('red', 10),
    b3: beat(3), have: at('have', 15), yes: at('yeses', 18), most: at('most', 22), stayed: at('stayed', 24), tidier: at('tidier', 28),
    b4: beat(4), pull: at('pull', 44), same: at('match', 49), coin: at('coin', 52),
    b5: beat(5), gini: at('gini', 43.5), zero: at('zero', 46), half: at('half', 49), tries: at('tries', 50), keeps: at('keeps', 52),
    b6: beat(6), did: at('did', 68), now: at('when', 74), branches: at('branches', 63),
    b7: beat(7), grow: at('grows', 85), vote: at('vote', 87),
  };

  // Seeded random numbers, so every frame agrees.
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const sunflower = (i, n, cx, cy, R) => { const r = R * Math.sqrt((i + 0.5) / n), a = i * 2.39996; return [cx + r * Math.cos(a), cy + r * Math.sin(a) * 0.82]; };

  // 100 people: the first 40 are new (30 left), the other 60 are long-standing (5 left).
  const people = Array.from({ length: 100 }, (_, i) => ({ newbie: i < 40, left: i < 30 || (i >= 40 && i < 45) }));
  const order = people.map((_, i) => i).sort(() => rnd() - 0.5);
  people.forEach((p, i) => {
    p.scatter = [90 + rnd() * 900, 560 + rnd() * 590];
    p.phase = rnd() * 6.28;
    p.cloud = sunflower(order.indexOf(i), 100, CX, 830, 320);
    const g = people.slice(0, i).filter((q) => q.newbie === p.newbie).length;
    p.group = p.newbie ? sunflower(g, 40, 270, 900, 175) : sunflower(g, 60, 810, 900, 215);
  });

  const card = (ctx, s, x, y, { alpha = 1, size = 40, color = C.ink, border = C.borderStrong ?? '#3A4150', glow = 0, fill = '#161A21' } = {}) => {
    if (alpha <= 0) return;
    ctx.font = F.mono(size); const w = ctx.measureText(s).width + 56, h = size + 44;
    ctx.save(); ctx.globalAlpha *= alpha; roundRect(ctx, x - w / 2, y - h / 2, w, h, 20);
    ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = border; ctx.lineWidth = 3;
    if (glow) { ctx.shadowColor = border; ctx.shadowBlur = glow; }
    ctx.stroke(); ctx.restore();
    text(ctx, s, x, y + 2, { font: F.mono(size), color, alpha });
  };
  const line = (ctx, x1, y1, x2, y2, k, alpha = 1, color = '#3A4150', w = 4) => {
    if (k <= 0) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(lerp(x1, x2, k), lerp(y1, y2, k)); ctx.stroke(); ctx.restore();
  };
  const ring = (ctx, x, y, rx, ry, color, k) => {
    if (k <= 0) return;
    ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.shadowColor = color; ctx.shadowBlur = 24;
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  };
  const colorOf = (p) => (p.left ? C.coral : C.green);

  function crowd(ctx, t) {
    const out = 1 - prog(t, T.b4 - 0.1, 0.6);
    if (out <= 0) return;
    people.forEach((p, i) => {
      const drift = [Math.sin(t * 0.7 + p.phase) * 18, Math.cos(t * 0.6 + p.phase) * 14];
      const k1 = prog(t, T.b2 - 0.2, 1.4), stagger = (i % 20) * 0.03, k2 = prog(t, T.yes + stagger, 1.3);
      let [x, y] = [lerp(p.scatter[0] + drift[0], p.cloud[0], k1), lerp(p.scatter[1] + drift[1], p.cloud[1], k1)];
      const lift = Math.sin(Math.PI * k2) * -90;
      [x, y] = [lerp(x, p.group[0], k2), lerp(y, p.group[1], k2) + lift];
      const blink = p.left ? E.window(t, T.cancel, T.cancel + 1.6, 0.3) : 0;
      dot(ctx, x, y, 13 + 5 * blink, colorOf(p), out);
    });
  }

  function hookAndLegend(ctx, t) {
    const kq = Math.min(prog(t, T.q, 0.5, easeOut), 1 - prog(t, T.have - 0.6, 0.5));
    if (kq > 0) {
      ctx.save(); ctx.globalAlpha = kq; roundRect(ctx, CX - 90, 380, 180, 120, 30);
      ctx.strokeStyle = C.teal; ctx.lineWidth = 4; ctx.shadowColor = C.teal; ctx.shadowBlur = 20; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(CX - 20, 500); ctx.lineTo(CX, 530); ctx.lineTo(CX + 20, 500); ctx.stroke(); ctx.restore();
      text(ctx, '?', CX, 442, { font: F.monoBold(76), color: C.teal, alpha: kq, glow: 18 });
    }
    const leg = Math.min(1, 1 - prog(t, T.b4 - 0.2, 0.5));
    const kg = prog(t, T.green, 0.4) * leg, kr = prog(t, T.red, 0.4) * leg;
    if (kg > 0) { dot(ctx, CX - 250, 1185, 12, C.green, kg); text(ctx, 'stayed', CX - 220, 1186, { font: F.mono(36), color: C.green, align: 'left', alpha: kg }); }
    if (kr > 0) { dot(ctx, CX + 70, 1185, 12, C.coral, kr); text(ctx, 'left', CX + 100, 1186, { font: F.mono(36), color: C.coral, align: 'left', alpha: kr }); }
  }

  function firstSplit(ctx, t) {
    const a = 1 - prog(t, T.b4 - 0.1, 0.5);
    if (a <= 0) return;
    const kc = prog(t, T.have, 0.5, easeOut);
    card(ctx, 'subscribed < 3 months?', CX, 470 + (1 - kc) * -30, { alpha: kc * a, size: 42 });
    const kb = prog(t, T.yes - 0.3, 0.6);
    line(ctx, CX - 120, 525, 300, 700, kb, a); line(ctx, CX + 120, 525, 790, 680, kb, a);
    text(ctx, 'yes', 365, 600, { font: F.mono(36), color: C.ink, alpha: kb * a }); text(ctx, 'no', 715, 590, { font: F.mono(36), color: C.ink, alpha: kb * a });
    ring(ctx, 270, 900, 215, 175, C.coral, Math.min(prog(t, T.most, 0.4), 1 - prog(t, T.most + 2.2, 0.6)) * a);
    ring(ctx, 810, 900, 255, 205, C.green, Math.min(prog(t, T.stayed - 0.3, 0.4), 1 - prog(t, T.stayed + 2, 0.6)) * a);
    const kt = Math.min(prog(t, T.tidier - 0.2, 0.5), 1) * a;
    text(ctx, '30 of 40 left', 270, 1120, { font: F.mono(34), color: C.coral, alpha: kt });
    text(ctx, '55 of 60 stayed', 810, 1150, { font: F.mono(34), color: C.green, alpha: kt });
  }

  // Beat 4 and 5: tidy versus mixed.
  const tidy = Array(12).fill(false), mixed = [0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0].map(Boolean);
  function groupsPanel(ctx, t) {
    const a = Math.min(prog(t, T.b4 + 0.1, 0.6), 1 - prog(t, T.tries - 0.3, 0.5));
    if (a <= 0) return;
    [[tidy, 290, 'tidy', C.green], [mixed, 790, 'mixed', C.coral]].forEach(([g, cx, label, col], gi) => {
      panel(ctx, cx - 215, 580, 430, 400, { alpha: a });
      text(ctx, label, cx, 640, { font: F.semi(46), color: col, alpha: a });
      const pulled = prog(t, T.pull + gi * 0.25, 0.7) * (1 - prog(t, T.b5, 0.6));
      g.forEach((left, i) => {
        const r = Math.floor(i / 4), c = i % 4;
        let [x, y] = [cx - 135 + c * 90, 740 + r * 85];
        if (i < 2) { x = lerp(x, cx - 50 + i * 100, pulled); y = lerp(y, 500, pulled); }
        let col2 = left ? C.coral : C.green;
        if (gi === 1 && i === 1 && t > T.coin - 0.1 && t < T.coin + 0.9) col2 = Math.floor((t - T.coin) * 8) % 2 ? C.green : C.coral;
        dot(ctx, x, y, 17, col2, a);
      });
      const pairA = a * (1 - prog(t, T.b5 + 0.1, 0.4));
      if (gi === 0) text(ctx, '✓', cx + 120, 503, { font: F.monoBold(64), color: C.green, alpha: prog(t, T.same, 0.4) * pairA, glow: 16 });
      else text(ctx, '✗', cx + 120, 503, { font: F.monoBold(64), color: C.coral, alpha: prog(t, T.coin + 0.9, 0.4) * pairA, glow: 16 });
      // Meters for beat 5.
      const score = gi === 0 ? 0 : 0.5, km = prog(t, gi === 0 ? T.zero : T.half, 0.8);
      const mA = a * prog(t, gi === 0 ? T.zero - 0.3 : T.half - 0.3, 0.4);
      if (mA > 0) {
        panel(ctx, cx - 160, 1035, 320, 22, { alpha: mA, fill: '#0E1116' });
        ctx.save(); ctx.globalAlpha = mA; ctx.fillStyle = C.lav; ctx.shadowColor = C.lav; ctx.shadowBlur = 14;
        roundRect(ctx, cx - 160, 1035, Math.max(22, 320 * (score / 0.5) * km), 22, 11); ctx.fill(); ctx.restore();
        text(ctx, (score * km).toFixed(score ? 1 : 0), cx, 1100, { font: F.monoBold(46), color: C.lav, alpha: mA, glow: 12 });
      }
    });
    const kg = prog(t, T.gini, 0.6, easeOut) * a;
    text(ctx, 'Gini impurity', CX, 470 + (1 - kg) * 20, { font: F.semi(66), color: C.lav, alpha: kg, glow: 20 });
  }

  // Beat 5: which question tidies best?
  const candidates = [['age over 30?', 0.46], ['on the basic plan?', 0.41], ['uses a phone?', 0.47], ['subscribed < 3 months?', 0.24]];
  function candidatesPanel(ctx, t) {
    const a = Math.min(prog(t, T.tries, 0.5), 1 - prog(t, T.b6 - 0.3, 0.4));
    if (a <= 0) return;
    text(ctx, 'mix after the split', CX, 470, { font: F.sans(38), color: C.muted, alpha: a });
    candidates.forEach(([q, s], i) => {
      const y = 580 + i * 140, k = prog(t, T.tries + i * 0.35, 0.5, easeOut), win = i === 3 ? prog(t, T.keeps, 0.5) : 0;
      text(ctx, q, 90, y, { font: F.mono(38), color: win ? C.teal : C.ink, align: 'left', alpha: a * k, glow: win * 16 });
      ctx.save(); ctx.globalAlpha = a * k; ctx.fillStyle = '#262C36'; roundRect(ctx, 90, y + 34, 760, 18, 9); ctx.fill();
      ctx.fillStyle = win ? C.teal : C.lav; roundRect(ctx, 90, y + 34, 760 * (s / 0.5) * k, 18, 9); ctx.fill(); ctx.restore();
      text(ctx, s.toFixed(2), 990, y + 42, { font: F.monoBold(36), color: win ? C.teal : C.lav, align: 'right', alpha: a * k });
    });
    const kw = prog(t, T.keeps, 0.5);
    text(ctx, 'tidiest ✓', 990, 580 + 3 * 140 - 2, { font: F.semi(38), color: C.teal, align: 'right', alpha: a * kw });
  }

  // Beat 6: the full tree.
  const N = { root: [CX, 450], q2: [310, 680], stay1: [810, 680], stay2: [130, 930], cancel: [480, 930] };
  function tree(ctx, t, alpha = 1, scale = 1, ox = 0, oy = 0) {
    const P = (k) => [ox + N[k][0] * scale, oy + N[k][1] * scale];
    const k1 = prog(t, T.b6, 0.6), k2 = prog(t, T.did, 0.6), lit = prog(t, T.branches, 0.5);
    const sz = 38 * scale;
    line(ctx, ...P('root'), ...P('q2'), k1, alpha); line(ctx, ...P('root'), ...P('stay1'), k1, alpha);
    line(ctx, ...P('q2'), ...P('stay2'), k2, alpha); line(ctx, ...P('q2'), ...P('cancel'), k2, alpha);
    card(ctx, 'subscribed < 3 months?', ...P('root'), { alpha, size: sz });
    text(ctx, 'yes', ...[P('root')[0] - 210 * scale, P('root')[1] + 110 * scale], { font: F.mono(32 * scale), color: C.muted, alpha: alpha * k1 });
    text(ctx, 'no', ...[P('root')[0] + 200 * scale, P('root')[1] + 100 * scale], { font: F.mono(32 * scale), color: C.muted, alpha: alpha * k1 });
    card(ctx, 'likely to stay', ...P('stay1'), { alpha: alpha * k1, size: 34 * scale, color: C.green, border: C.green });
    card(ctx, 'watched this week?', ...P('q2'), { alpha: alpha * k2, size: 36 * scale });
    card(ctx, 'stay', ...P('stay2'), { alpha: alpha * k2, size: 36 * scale, color: C.green, border: C.green });
    card(ctx, 'likely to cancel', ...P('cancel'), { alpha: alpha * k2, size: 34 * scale, color: C.coral, border: C.coral, glow: 30 * lit });
    text(ctx, 'yes', P('q2')[0] - 120 * scale, P('q2')[1] + 135 * scale, { font: F.mono(30 * scale), color: C.muted, alpha: alpha * k2 });
    text(ctx, 'no', P('q2')[0] + 110 * scale, P('q2')[1] + 135 * scale, { font: F.mono(30 * scale), color: C.muted, alpha: alpha * k2 });
  }
  function traveller(ctx, t) {
    const a = 1 - prog(t, T.b7 - 0.1, 0.4);
    if (t < T.now || a <= 0) return;
    const path = [[CX, 345], N.root, N.q2, N.cancel], dur = T.branches - T.now - 0.1, k = ease(prog(t, T.now, dur, (x) => x));
    const seg = Math.min(2, Math.floor(k * 3)), u = ease(k * 3 - seg);
    const [x, y] = [lerp(path[seg][0], path[seg + 1][0], u), lerp(path[seg][1], path[seg + 1][1], u)];
    dot(ctx, x, y - 6, 18, C.ink, a);
    text(ctx, 'new subscriber', CX + 40, 345, { font: F.mono(30), color: C.ink, align: 'left', alpha: a * (1 - prog(t, T.now + 0.8, 0.4)) });
  }

  // Beat 7: a forest that votes.
  function miniTree(ctx, cx, cy, s, v, a) {
    const leafCols = [[C.green, C.coral, C.green], [C.coral, C.green, C.coral], [C.green, C.green, C.coral]][v % 3];
    const nodes = [[0, 0], [-60, 70], [60, 70], [-95 + v * 8, 140], [-25, 140], [90 - v * 6, 140]];
    const P = ([x, y]) => [cx + x * s, cy + y * s];
    [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]].forEach(([i, j]) => line(ctx, ...P(nodes[i]), ...P(nodes[j]), 1, a, '#3A4150', 3));
    dot(ctx, ...P(nodes[0]), 11 * s, C.ink, a); dot(ctx, ...P(nodes[1]), 10 * s, C.muted, a); dot(ctx, ...P(nodes[2]), 10 * s, C.muted, a);
    [3, 4, 5].forEach((n, i) => dot(ctx, ...P(nodes[n]), 10 * s, leafCols[i], a));
  }
  function forest(ctx, t) {
    const k = prog(t, T.grow - 0.2, 0.8), a = 1 - prog(t, E.duration + 0.3, 0.5);
    if (k <= 0) return;
    const spots = [[230, 470], [540, 470], [850, 470], [230, 720], [540, 720], [850, 720]];
    spots.forEach(([x, y], i) => miniTree(ctx, lerp(CX, x, k), lerp(600, y, k), 1.15, i, a * prog(t, T.grow - 0.2 + i * 0.12, 0.5)));
    const kv = prog(t, T.vote - 0.3, 0.6);
    spots.forEach(([x, y]) => E.arrow(ctx, x, y + 190, lerp(x, CX, 0.75), lerp(y + 190, 1040, 0.75), C.teal, { k: kv, width: 4, head: 16, alpha: 0.8 * a }));
    if (kv > 0) {
      ring(ctx, CX, 1080, 120, 62, C.teal, kv * a);
      text(ctx, 'vote', CX, 1082, { font: F.monoBold(44), color: C.teal, alpha: kv * a, glow: 16 });
    }
  }

  window.SCENE = {
    title: 'Decision trees',
    takeaway: 'Ask the question that tidies things up most. Then ask again.',
    keywords: { green: C.green, red: C.coral, stayed: C.green, cancel: C.coral, mess: C.coral, tidy: C.green, tidier: C.green, gini: C.lav, impurity: C.lav, zero: C.lav, half: C.lav, vote: C.teal },
    draw(ctx, t) {
      hookAndLegend(ctx, t);
      firstSplit(ctx, t);
      crowd(ctx, t);
      groupsPanel(ctx, t);
      candidatesPanel(ctx, t);
      const ta = Math.min(prog(t, T.b6 - 0.1, 0.5), 1 - prog(t, T.grow - 0.4, 0.5));
      if (ta > 0) {
        const sc = lerp(1, 0.55, prog(t, T.b7, 1.2)), wob = prog(t, T.b7, 1) * Math.sin(t * 9) * 4 * (1 - prog(t, T.grow - 1, 0.5));
        ctx.save(); ctx.globalAlpha = ta; tree(ctx, t, 1, sc, CX - CX * sc + wob, 690 - 690 * sc); ctx.restore();
      }
      traveller(ctx, t);
      forest(ctx, t);
    },
  };
})();
