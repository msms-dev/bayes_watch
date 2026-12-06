// Decision trees: Ava's chocolate subscription. Script: video/scripts/decision-trees.md
(() => {
  const { C, F, Z, lerp, ease, back, quad, prog, at, beat, text, dot, roundRect } = E;
  const CX = Z.cx, win = E.window;
  const CHOC = '#3B2A22', CHOC_EDGE = '#7A5640';

  const T = {
    ava: at('ava', 1), month: at('every'), cancel: at('cancel'), where: at('where'),
    b2: beat(2), green: at('green', 14), red: at('red', 15), mess: at('mess', 17),
    b3: beat(3), question: at('question', 21), have: at('have', 22), months: at('months', 24), yes: at('yeses'), no: at('nos'),
    most: at('most', 28), stayed: at('stayed', 31), tidier: at('tidier', 34),
    b4: beat(4), luck: at('luck'), best: at('best', 40), measure: at('measure', 43), trick: at('trick', 45), box: at('box', 48),
    pull: at('pull', 49), same: at('same', 52), coin: at('coin', 55), mess2: at('mess', 56),
    b5: beat(5), gini: at('gini'), zero: at('zero'), half: at('half'), tries: at('tries', 66), keeps: at('keeps', 68),
    b6: beat(6), did: at('did', 74), when: at('when', 76), branches: at('branches', 80),
    b7: beat(7), catch_: at('catch'), quirks: at('quirks'), grows: at('grows', 87), vote: at('vote', 90), reliable: at('reliable', 92),
  };

  // Seeded random numbers, so every frame agrees.
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const sunflower = (i, n, cx, cy, R) => { const r = R * Math.sqrt((i + 0.5) / n), a = i * 2.39996; return [cx + r * Math.cos(a), cy + r * Math.sin(a) * 0.85]; };

  // 100 subscribers: the first 40 are new (30 of them left), the other 60 are long-standing (5 left).
  const people = Array.from({ length: 100 }, (_, i) => ({ newbie: i < 40, left: i < 30 || (i >= 40 && i < 45) }));
  const shuffled = people.map((_, i) => i).sort(() => rnd() - 0.5);
  const placeGroup = (members, cx, cy, R) => {
    const spots = members.map((_, j) => sunflower(j, members.length, cx, cy, R));
    const byX = [...spots].sort((a, b) => a[0] - b[0]);
    const lefts = members.filter((p) => p.left), stays = members.filter((p) => !p.left);
    members.forEach((p, j) => (p.group = spots[j]));
    [...lefts, ...stays].forEach((p, j) => (p.sorted = byX[j])); // tidy layout: red on one side, green on the other
  };
  people.forEach((p, i) => {
    p.scatter = [110 + rnd() * 860, 500 + rnd() * 640];
    p.phase = rnd() * 6.28;
    p.cloud = sunflower(shuffled.indexOf(i), 100, CX, 820, 330);
    p.delay = rnd();
  });
  placeGroup(people.filter((p) => p.newbie), 290, 940, 170);
  placeGroup(people.filter((p) => !p.newbie), 800, 940, 215);

  // ---------- small drawing helpers ----------
  const strokeOn = (ctx, pts, k, color, width = 4, glow = 12, alpha = 1) => {
    if (k <= 0 || alpha <= 0) return;
    const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    let left = segs.reduce((a, b) => a + b, 0) * Math.min(k, 1);
    ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
    ctx.beginPath(); ctx.moveTo(...pts[0]);
    for (let i = 0; i < segs.length && left > 0; i++) {
      const f = Math.min(1, left / segs[i]); ctx.lineTo(lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)); left -= segs[i];
    }
    ctx.stroke(); ctx.restore();
  };
  const curve = (a, b, bend = 80, n = 24) => { const c = [b[0], a[1] + bend]; return Array.from({ length: n + 1 }, (_, i) => quad(a, c, b, i / n)); };
  const rectPts = (x, y, w, h) => [[x + w / 2, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y], [x + w / 2, y]];
  /** A card whose border draws itself on, then its text types in. */
  function card(ctx, s, x, y, { k = 1, typed = 1, size = 40, color = C.ink, border = '#4A5263', glow = 0, alpha = 1, scale = 1 } = {}) {
    if (k <= 0 || alpha <= 0 || scale <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.font = F.mono(size); const tw = ctx.measureText(s).width, w = tw + 56, h = size + 44;
    ctx.save(); ctx.globalAlpha *= Math.min(1, k * 2); roundRect(ctx, -w / 2, -h / 2, w, h, 20); ctx.fillStyle = '#161A21'; ctx.fill(); ctx.restore();
    strokeOn(ctx, rectPts(-w / 2, -h / 2, w, h), k, border, 3, glow);
    ctx.font = F.mono(size); ctx.fillStyle = color; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(s.slice(0, Math.round(s.length * Math.min(1, typed))), -tw / 2, 2);
    ctx.restore();
  }
  const ring = (ctx, x, y, rx, ry, color, k, alpha = 1) => {
    if (k <= 0 || alpha <= 0) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.shadowColor = color; ctx.shadowBlur = 22;
    ctx.beginPath(); ctx.ellipse(x, y, rx * k, ry * k, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha *= 0.08; ctx.fillStyle = color; ctx.fill(); ctx.restore();
  };
  const truffle = (ctx, x, y, r, color, alpha = 1, spin = 0) => {
    if (alpha <= 0 || r <= 0) return;
    dot(ctx, x, y, r, color, alpha);
    ctx.save(); ctx.globalAlpha *= 0.55 * alpha; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = r * 0.18; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x, y, r * 0.55, -2.4 + spin, -1.1 + spin); ctx.stroke(); ctx.restore();
  };
  const tick = (ctx, x, y, k) => strokeOn(ctx, [[x - 26, y], [x - 6, y + 22], [x + 30, y - 24]], k, C.green, 9, 18);
  const cross = (ctx, x, y, k) => { strokeOn(ctx, [[x - 22, y - 22], [x + 22, y + 22]], Math.min(1, k * 2), C.coral, 9, 18); strokeOn(ctx, [[x + 22, y - 22], [x - 22, y + 22]], Math.max(0, k * 2 - 1), C.coral, 9, 18); };
  const chocBox = (ctx, w, h, alpha, lid) => {
    ctx.save(); ctx.globalAlpha *= alpha;
    roundRect(ctx, -w / 2, -h / 2 - lid, w, h, 26); ctx.fillStyle = CHOC; ctx.fill(); ctx.strokeStyle = CHOC_EDGE; ctx.lineWidth = 5; ctx.stroke();
    ctx.strokeStyle = C.amber; ctx.lineWidth = 8; ctx.shadowColor = C.amber; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.moveTo(0, -h / 2 - lid); ctx.lineTo(0, h / 2 - lid); ctx.moveTo(-w / 2, -lid); ctx.lineTo(w / 2, -lid); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-22, -h / 2 - lid - 14, 24, 14, -0.4, 0, 6.28); ctx.ellipse(22, -h / 2 - lid - 14, 24, 14, 0.4, 0, 6.28); ctx.stroke();
    ctx.restore();
  };

  // ---------- Beats 1–3: the crowd ----------
  function crowdPos(p, t) {
    const kOut = back(prog(t, T.month + p.delay * 1.2, 0.9, E.clamp));
    let x = lerp(CX, p.scatter[0] + Math.sin(t * 0.8 + p.phase) * 16, kOut);
    let y = lerp(820, p.scatter[1] + Math.cos(t * 0.7 + p.phase) * 12, kOut);
    if (p.left) { const d = win(t, T.cancel, T.b2 + 0.6, 0.8); x += (x - CX) * 0.12 * d; y += (y - 820) * 0.12 * d; }
    const kc = ease(prog(t, T.b2 - 0.2 + p.delay * 0.5, 1.2, E.clamp));
    x = lerp(x, p.cloud[0], kc); y = lerp(y, p.cloud[1], kc);
    const sh = win(t, T.mess - 0.1, T.mess + 0.9, 0.2) * 6;
    x += Math.sin(t * 40 + p.phase) * sh; y += Math.cos(t * 37 + p.phase) * sh;
    const go = p.newbie ? T.yes : T.no, kg = ease(prog(t, go - 0.2 + p.delay * 0.9, 1.1, E.clamp));
    if (kg > 0) [x, y] = quad([x, y], [CX, 560], p.group, kg);
    const ks = kg >= 1 ? ease(prog(t, T.tidier - 0.3 + p.delay * 0.4, 1.0, E.clamp)) : 0;
    return [lerp(x, p.sorted[0], ks), lerp(y, p.sorted[1], ks)];
  }
  function crowd(ctx, t) {
    const out = (1 - prog(t, T.box - 1.0, 0.7)) * (1 - 0.7 * win(t, T.best - 0.3, T.measure + 0.3, 0.5));
    if (t < T.month || out <= 0) return;
    const waveG = prog(t, T.green - 0.2, 1.2, E.clamp) * 1500 - 200, waveR = prog(t, T.red - 0.2, 1.2, E.clamp) * 1500 - 200;
    people.forEach((p) => {
      const [x, y] = crowdPos(p, t);
      const col = (p.left ? x < waveR : x < waveG) ? (p.left ? C.coral : C.green) : '#8A93A6';
      const fade = p.left ? 1 - 0.55 * win(t, T.cancel, T.b2 + 0.6, 0.8) : 1;
      const r = 13 * Math.min(1, prog(t, T.month + p.delay * 1.2, 0.4) * 1.2);
      dot(ctx, x, y, r, col, out * fade);
    });
  }
  function hook(ctx, t) {
    const kb = back(prog(t, T.ava - 0.5, 0.8, E.clamp)), gone = prog(t, T.month + 0.9, 0.6);
    if (kb > 0 && gone < 1) {
      const shake = win(t, T.month - 0.6, T.month + 0.1, 0.15) * Math.sin(t * 50) * 9;
      const s = kb * (1 - gone * 0.6);
      ctx.save(); ctx.translate(CX + shake, 820); ctx.scale(s, s); chocBox(ctx, 300, 220, 1 - gone, win(t, T.month - 0.2, T.month + 0.8, 0.2) * 50); ctx.restore();
      text(ctx, "Ava's chocolate club", CX, 1010, { font: F.mono(40), color: C.amber, alpha: Math.min(kb, 1) * (1 - gone) });
    }
    const kq = prog(t, T.where - 0.1, 0.9), qOut = prog(t, T.b2 + 0.5, 0.5);
    if (kq > 0 && qOut < 1) {
      const s = back(kq) * (1 + 0.06 * Math.sin(t * 3));
      ctx.save(); ctx.translate(CX, 440); ctx.scale(s, s);
      text(ctx, '?', 0, 0, { font: F.monoBold(150), color: C.teal, alpha: 1 - qOut, glow: 30 }); ctx.restore();
    }
    const leg = 1 - prog(t, T.most - 0.4, 0.5);
    const kg = back(prog(t, T.green, 0.6, E.clamp)) * leg, kr = back(prog(t, T.red, 0.6, E.clamp)) * leg;
    if (kg > 0) { dot(ctx, CX - 250, 1190, 13 * kg, C.green); text(ctx, 'stayed', CX - 222, 1191, { font: F.mono(38), color: C.green, align: 'left', alpha: Math.min(1, kg) }); }
    if (kr > 0) { dot(ctx, CX + 70, 1190, 13 * kr, C.coral); text(ctx, 'left', CX + 98, 1191, { font: F.mono(38), color: C.coral, align: 'left', alpha: Math.min(1, kr) }); }
  }

  // ---------- Beat 3: the first question ----------
  function firstSplit(ctx, t) {
    let a = 1 - prog(t, T.box - 1.0, 0.6);
    if (a <= 0 || t < T.question - 0.4) return;
    const typed = prog(t, T.have, T.months - T.have + 0.3, E.clamp);
    const wobble = win(t, T.luck - 0.2, T.measure, 0.3) * Math.sin(t * 7) * 0.035;
    ctx.save(); ctx.translate(CX, 470); ctx.rotate(wobble); ctx.translate(-CX, -470);
    card(ctx, 'subscribed < 3 months?', CX, 470, { k: prog(t, T.question - 0.4, 0.9), typed, size: 42, alpha: a });
    ctx.restore();
    const kq = back(prog(t, T.luck - 0.2, 0.5, E.clamp)) * (1 - prog(t, T.measure, 0.4));
    if (kq > 0.02) text(ctx, '?', CX + 330, 400, { font: F.monoBold(70 * kq), color: C.amber, alpha: Math.min(1, kq) * a, glow: 16 });
    const dimG = 1 - 0.75 * win(t, T.best - 0.3, T.measure + 0.3, 0.5);
    a *= dimG;
    strokeOn(ctx, curve([CX - 110, 525], [300, 730], 60), prog(t, T.yes - 0.3, 0.8), '#4A5263', 4, 0, a);
    strokeOn(ctx, curve([CX + 110, 525], [790, 700], 60), prog(t, T.no - 0.3, 0.8), '#4A5263', 4, 0, a);
    text(ctx, 'yes', 355, 600, { font: F.mono(36), color: C.ink, alpha: prog(t, T.yes, 0.4) * a });
    text(ctx, 'no', 735, 595, { font: F.mono(36), color: C.ink, alpha: prog(t, T.no, 0.4) * a });
    const kl = back(prog(t, T.most - 0.1, 0.8, E.clamp)), kr = back(prog(t, T.stayed - 0.3, 0.8, E.clamp));
    ring(ctx, 290, 940, 210, 175, C.coral, kl, a);
    ring(ctx, 800, 940, 255, 210, C.green, kr, a);
    const n1 = Math.round(30 * prog(t, T.most, 1.2, E.clamp)), n2 = Math.round(55 * prog(t, T.stayed, 1.2, E.clamp));
    const cnt = 1 - prog(t, T.measure - 0.4, 0.4);
    text(ctx, `${n1} of 40 left`, 290, 1150, { font: F.mono(36), color: C.coral, alpha: Math.min(1, kl) * a * cnt });
    text(ctx, `${n2} of 60 stayed`, 800, 1185, { font: F.mono(36), color: C.green, alpha: Math.min(1, kr) * a * cnt });
  }

  // "Was it the best question?" Other questions float in.
  function ghosts(ctx, t) {
    const a = win(t, T.best - 0.3, T.measure + 0.3, 0.5);
    if (a <= 0) return;
    [['likes dark chocolate?', 250, 610], ['lives in a city?', 850, 600], ['ordered a gift box?', 540, 1215]].forEach(([s, x, y], i) => {
      card(ctx, s, x + Math.sin(t * 1.3 + i) * 10, y + Math.cos(t * 1.1 + i) * 8, { size: 32, color: C.muted, alpha: 0.85 * a, scale: back(prog(t, T.best - 0.3 + i * 0.2, 0.6, E.clamp)) });
    });
  }

  // ---------- Beats 4–5: boxes of chocolates ----------
  const tidyBox = Array(12).fill(false), mixedBox = [0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0].map(Boolean);
  function gauge(ctx, x, y, R, value, show, alpha) {
    if (R <= 1) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.lineCap = 'round';
    ctx.strokeStyle = '#262C36'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(x, y, R, Math.PI, 2 * Math.PI); ctx.stroke();
    const end = Math.PI + Math.PI * Math.max(0, value / 0.5);
    ctx.strokeStyle = C.lav; ctx.shadowColor = C.lav; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(x, y, R, Math.PI, Math.max(Math.PI + 0.001, end)); ctx.stroke();
    ctx.shadowBlur = 0; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(end) * R * 0.8, y + Math.sin(end) * R * 0.8); ctx.stroke();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    text(ctx, value < 0.01 ? '0' : Math.min(value, 0.5).toFixed(1), x, y + 44, { font: F.monoBold(44), color: C.lav, alpha: alpha * show, glow: 12 });
  }
  function boxes(ctx, t) {
    const a = Math.min(prog(t, T.box - 0.7, 0.6), 1 - prog(t, T.tries - 0.2, 0.6));
    if (a <= 0) return;
    const slide = ease(prog(t, T.tries - 0.2, 0.8)) * -700;
    [[tidyBox, 290, 'tidy', C.green], [mixedBox, 790, 'mixed', C.coral]].forEach(([g, cx0, label, col], gi) => {
      const cx = cx0 + slide, pop = back(prog(t, T.box - 0.7 + gi * 0.2, 0.8, E.clamp));
      if (pop <= 0.01) return;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(cx, 800); ctx.scale(pop, pop); ctx.translate(-cx, -800);
      roundRect(ctx, cx - 215, 640, 430, 330, 26); ctx.fillStyle = CHOC; ctx.fill(); ctx.strokeStyle = CHOC_EDGE; ctx.lineWidth = 4; ctx.stroke();
      text(ctx, label, cx, 600, { font: F.semi(50), color: col });
      const pulled = ease(prog(t, T.pull + gi * 0.3, 0.9)) * (1 - prog(t, T.b5, 0.7));
      g.forEach((left, i) => {
        const r = Math.floor(i / 4), c = i % 4, home = [cx - 135 + c * 90, 710 + r * 95];
        let [x, y] = home, spin = 0;
        if (i < 2) { const dest = [cx - 55 + i * 110, 480]; [x, y] = quad(home, [home[0], 380], dest, pulled); spin = pulled * 6.28; }
        let fill = left ? C.coral : C.green;
        if (gi === 1 && i === 1 && t > T.coin - 0.1 && t < T.coin + 1.0) fill = Math.floor((t - T.coin) * 7) % 2 ? C.green : C.coral;
        truffle(ctx, x, y, 24, fill, 1, spin);
      });
      if (gi === 0) tick(ctx, cx + 150, 482, prog(t, T.same, 0.5) * (1 - prog(t, T.b5, 0.5)));
      else cross(ctx, cx + 150, 482, prog(t, T.mess2 - 0.2, 0.6) * (1 - prog(t, T.b5, 0.5)));
      ctx.restore();
      if (gi === 1) {
        const kc = win(t, T.coin - 0.2, T.mess2, 0.2);
        if (kc > 0) {
          const flip = Math.cos((t - T.coin) * 16), up = Math.sin(Math.min(1, Math.max(0, (t - T.coin + 0.2) / 1.1)) * Math.PI) * 80;
          ctx.save(); ctx.globalAlpha = kc * a; ctx.translate(cx, 470 - up); ctx.scale(Math.max(0.08, Math.abs(flip)), 1);
          ctx.fillStyle = flip > 0 ? C.amber : '#B7791F'; ctx.shadowColor = C.amber; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(0, 0, 36, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
      }
      const kg = back(prog(t, T.gini + 0.6 + gi * 0.2, 0.7, E.clamp));
      gauge(ctx, cx, 1105, 100 * kg, gi === 0 ? 0 : back(prog(t, T.half - 0.1, 1.0, E.clamp)) * 0.5, prog(t, gi === 0 ? T.zero - 0.1 : T.half - 0.1, 0.5), a);
    });
    const kgini = prog(t, T.gini - 0.1, 0.9);
    if (kgini > 0) { const s = 'Gini impurity'; text(ctx, s.slice(0, Math.round(s.length * kgini)), CX + slide, 420, { font: F.semi(74), color: C.lav, alpha: a, glow: 22 }); }
  }
  /** "Measure how tidy": a sweeping tape across the two groups. */
  function measuring(ctx, t) {
    const k = win(t, T.measure - 0.1, T.box - 0.6, 0.4);
    if (k <= 0) return;
    const sweep = prog(t, T.measure, 1.4);
    strokeOn(ctx, [[90, 1205], [990, 1205]], sweep, C.amber, 6, 14, k);
    for (let i = 0; i <= 18; i++) if (i / 18 <= sweep) strokeOn(ctx, [[90 + i * 50, 1205], [90 + i * 50, 1205 + (i % 3 ? 14 : 26)]], 1, C.amber, 3, 0, k);
    text(ctx, 'how tidy is each group?', CX, 1168, { font: F.mono(36), color: C.amber, alpha: k });
  }

  // ---------- Beat 5: which question tidies best? ----------
  const candidates = [['likes dark chocolate?', 0.46], ['lives in a city?', 0.43], ['ordered a gift box?', 0.47], ['subscribed < 3 months?', 0.24]];
  function race(ctx, t) {
    const a = Math.min(prog(t, T.tries - 0.1, 0.4), 1 - prog(t, T.b6 - 0.2, 0.4));
    if (a <= 0) return;
    text(ctx, 'how mixed after the split?', CX, 450, { font: F.sans(40), color: C.muted, alpha: a });
    candidates.forEach(([q, s], i) => {
      const y = 570 + i * 150, fly = ease(prog(t, T.tries + i * 0.22, 0.6));
      const winK = i === 3 ? prog(t, T.keeps, 0.5) : 0, dim = i === 3 ? 1 : 1 - 0.6 * prog(t, T.keeps, 0.5);
      const x0 = 80 + (1 - fly) * 1000;
      text(ctx, q, x0, y, { font: F.mono(40), color: winK ? C.teal : C.ink, align: 'left', alpha: a * dim, glow: winK * 18 });
      const grow = back(prog(t, T.tries + 0.6 + i * 0.15, 1.1, E.clamp));
      ctx.save(); ctx.globalAlpha = a * dim; ctx.fillStyle = '#262C36'; roundRect(ctx, x0, y + 36, 760, 22, 11); ctx.fill();
      ctx.fillStyle = winK ? C.teal : C.lav; if (winK) { ctx.shadowColor = C.teal; ctx.shadowBlur = 18; }
      roundRect(ctx, x0, y + 36, Math.max(22, 760 * (s / 0.5) * Math.max(0, grow)), 22, 11); ctx.fill(); ctx.restore();
      text(ctx, (s * Math.min(Math.max(grow, 0), 1)).toFixed(2), x0 + 900, y + 47, { font: F.monoBold(40), color: winK ? C.teal : C.lav, align: 'right', alpha: a * dim });
    });
    text(ctx, 'tidiest', 980, 570 + 3 * 150 - 2, { font: F.semi(42), color: C.teal, align: 'right', alpha: a * prog(t, T.keeps + 0.2, 0.4) });
  }

  // ---------- Beats 6–7: the tree ----------
  const N = { root: [CX, 460], q2: [300, 700], stay1: [810, 700], stay2: [150, 950], cancel: [460, 950] };
  function tree(ctx, t, alpha) {
    if (alpha <= 0) return;
    const pop = (t0) => back(prog(t, t0, 0.7, E.clamp));
    const k1 = prog(t, T.b6 + 0.2, 0.8), k2 = prog(t, T.did - 0.2, 0.8), lit = prog(t, T.branches - 0.1, 0.5);
    strokeOn(ctx, curve([CX - 80, 510], [N.q2[0], N.q2[1] - 45]), k1, '#4A5263', 4, 0, alpha);
    strokeOn(ctx, curve([CX + 80, 510], [N.stay1[0], N.stay1[1] - 40]), k1, '#4A5263', 4, 0, alpha);
    strokeOn(ctx, curve([N.q2[0] - 60, 745], [N.stay2[0], N.stay2[1] - 40]), k2, '#4A5263', 4, 0, alpha);
    strokeOn(ctx, curve([N.q2[0] + 60, 745], [N.cancel[0], N.cancel[1] - 40]), k2, '#4A5263', 4, 0, alpha);
    card(ctx, 'subscribed < 3 months?', ...N.root, { size: 40, alpha });
    text(ctx, 'yes', 340, 560, { font: F.mono(32), color: C.muted, alpha: alpha * k1 });
    text(ctx, 'no', 740, 555, { font: F.mono(32), color: C.muted, alpha: alpha * k1 });
    card(ctx, 'likely to stay', ...N.stay1, { size: 34, color: C.green, border: C.green, alpha, scale: pop(T.b6 + 0.6) });
    card(ctx, 'skipped a box?', ...N.q2, { size: 38, alpha, scale: pop(T.did - 0.3), typed: prog(t, T.did - 0.2, 1.0, E.clamp) });
    text(ctx, 'no', 185, 820, { font: F.mono(30), color: C.muted, alpha: alpha * k2 });
    text(ctx, 'yes', 420, 820, { font: F.mono(30), color: C.muted, alpha: alpha * k2 });
    card(ctx, 'stay', ...N.stay2, { size: 36, color: C.green, border: C.green, alpha, scale: pop(T.did + 0.4) });
    card(ctx, 'likely to cancel', ...N.cancel, { size: 34, color: C.coral, border: C.coral, alpha, glow: 30 * lit, scale: pop(T.did + 0.6) * (1 + 0.08 * win(t, T.branches - 0.1, T.branches + 0.8, 0.2)) });
    const kq = prog(t, T.quirks - 0.3, 1.0) * (1 - prog(t, T.grows - 0.2, 0.4));
    if (kq > 0) [N.stay1, N.stay2, N.cancel].forEach(([x, y], li) => {
      for (let j = 0; j < 4; j++) {
        const ang = Math.PI / 2 + (j - 1.5) * 0.45, pts = [[x, y + 40]];
        for (let s = 1; s <= 5; s++) pts.push([x + Math.cos(ang) * s * 16 + Math.sin(s * 3 + j + li) * 7, y + 40 + Math.sin(ang) * s * 16]);
        strokeOn(ctx, pts, kq, C.coral, 3, 6, 0.75 * alpha);
      }
    });
  }
  const path = [[CX, 300], [CX, 430], [N.q2[0], N.q2[1] - 40], [N.cancel[0], N.cancel[1] - 40]];
  function travellerPos(t) {
    const k = prog(t, T.when + 0.2, T.branches - T.when - 0.3, E.clamp);
    const seg = Math.min(2, Math.floor(k * 3)), u = ease(k * 3 - seg);
    return [lerp(path[seg][0], path[seg + 1][0], u), lerp(path[seg][1], path[seg + 1][1], u)];
  }
  function traveller(ctx, t) {
    const a = 1 - prog(t, T.b7 - 0.2, 0.4);
    if (t < T.when - 0.2 || a <= 0) return;
    const [x, y] = travellerPos(t), drop = back(prog(t, T.when - 0.2, 0.5, E.clamp));
    truffle(ctx, x, y - 10, 20 * drop, C.ink, a, t * 3);
    const kb = prog(t, T.branches - 0.05, 0.9, E.clamp);
    if (kb > 0 && kb < 1) for (let j = 0; j < 14; j++) { const ang = (j / 14) * 6.28, r = 30 + kb * 130; dot(ctx, N.cancel[0] + Math.cos(ang) * r, N.cancel[1] + Math.sin(ang) * r * 0.6, 7 * (1 - kb), C.coral, 1 - kb); }
    text(ctx, 'new subscriber', CX + 40, 300, { font: F.mono(32), color: C.ink, align: 'left', alpha: a * win(t, T.when, T.when + 1.6, 0.3) });
  }

  // ---------- Beat 7: a forest that votes ----------
  function miniTree(ctx, cx, cy, s, v, a, sway) {
    if (s <= 0.01) return;
    const leaves = [[C.green, C.coral, C.coral], [C.coral, C.green, C.coral], [C.green, C.coral, C.coral]][v % 3];
    const nodes = [[0, 0], [-62 + v * 4, 72], [62 - v * 3, 72], [-98 + v * 8, 145], [-28 + v * 3, 145], [92 - v * 6, 145]];
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(sway); ctx.scale(s, s);
    [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]].forEach(([i, j]) => strokeOn(ctx, [nodes[i], nodes[j]], 1, '#4A5263', 3, 0, a));
    [0, 1, 2].forEach((n) => dot(ctx, ...nodes[n], 11, n ? C.muted : C.ink, a));
    [3, 4, 5].forEach((n, i) => dot(ctx, ...nodes[n], 11, leaves[i], a));
    ctx.restore();
  }
  const spots = [[230, 450], [540, 450], [850, 450], [230, 700], [540, 700], [850, 700]];
  const votes = [C.coral, C.coral, C.green, C.coral, C.coral, C.coral];
  function forest(ctx, t) {
    const a = 1 - prog(t, E.duration + 0.3, 0.5);
    if (t < T.grows - 0.4 || a <= 0) return;
    spots.forEach(([x, y], i) => {
      const k = back(prog(t, T.grows - 0.3 + i * 0.12, 0.8, E.clamp));
      miniTree(ctx, lerp(CX, x, Math.min(k, 1)), lerp(700, y, Math.min(k, 1)), 1.25 * k, i, a, Math.sin(t * 1.6 + i) * 0.05);
    });
    const ballot = [CX, 1080];
    let landed = 0;
    spots.forEach(([x, y], i) => {
      const k = ease(prog(t, T.vote - 0.3 + i * 0.18, 0.9));
      if (k >= 1) landed++;
      if (k > 0 && k < 1) dot(ctx, ...quad([x, y + 190], [x, 1000], ballot, k), 13, votes[i], a);
    });
    const kb = back(prog(t, T.vote - 0.5, 0.6, E.clamp));
    if (kb > 0.01) {
      ctx.save(); ctx.globalAlpha = a; ctx.translate(...ballot); ctx.scale(kb, kb);
      ctx.fillStyle = '#161A21'; ctx.beginPath(); ctx.arc(0, 0, 80, 0, 6.28); ctx.fill();
      for (let j = 0; j < landed; j++) { ctx.fillStyle = votes[j]; ctx.globalAlpha = 0.85 * a; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 80, -Math.PI / 2 + (j / 6) * 6.28, -Math.PI / 2 + ((j + 1) / 6) * 6.28); ctx.fill(); }
      ctx.globalAlpha = a; ctx.strokeStyle = C.teal; ctx.lineWidth = 4; ctx.shadowColor = C.teal; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(0, 0, 80, 0, 6.28); ctx.stroke();
      ctx.restore();
      text(ctx, 'vote', CX, 960, { font: F.monoBold(42), color: C.teal, alpha: Math.min(kb, 1) * a * (1 - prog(t, T.reliable - 0.3, 0.4)) });
      text(ctx, '5 of 6 say: cancel', CX, 960, { font: F.monoBold(42), color: C.coral, alpha: prog(t, T.reliable - 0.3, 0.5) * a, glow: 14 });
    }
  }

  window.SCENE = {
    title: 'Decision trees',
    takeaway: 'Ask the question that tidies things up most. Then ask again.',
    keywords: { green: C.green, red: C.coral, stayed: C.green, cancel: C.coral, mess: C.coral, tidy: C.green, tidier: C.green, gini: C.lav, impurity: C.lav, zero: C.lav, half: C.lav, vote: C.teal, chocolate: C.amber, chocolates: C.amber, flavour: C.amber },
    camera(t) {
      // Start close on Ava's box and ease out; push in on the question; follow the new subscriber down the tree.
      const intro = 1 - ease(prog(t, T.month - 0.2, 1.6));
      const cam = { x: CX, y: lerp(760, 810, intro), z: 1 + 0.6 * intro };
      const push = win(t, T.question - 0.2, T.yes, 0.8) * 0.06;
      cam.z += push; cam.y -= push * 1200;
      const follow = win(t, T.when, T.branches + 1.0, 0.8);
      if (follow > 0) { const [x, y] = travellerPos(t); cam.x = lerp(cam.x, lerp(CX, x, 0.25), follow); cam.y = lerp(cam.y, lerp(760, y, 0.2), follow); cam.z += 0.08 * follow; }
      return cam;
    },
    draw(ctx, t) {
      hook(ctx, t);
      ghosts(ctx, t);
      firstSplit(ctx, t);
      crowd(ctx, t);
      measuring(ctx, t);
      boxes(ctx, t);
      race(ctx, t);
      const ta = Math.min(prog(t, T.b6 - 0.1, 0.4), 1 - prog(t, T.grows - 0.5, 0.4));
      if (ta > 0) {
        const sc = lerp(1, 0.6, prog(t, T.catch_ - 0.3, 1.0));
        ctx.save(); ctx.translate(CX, 700); ctx.scale(sc, sc); ctx.rotate(win(t, T.catch_ - 0.3, T.quirks, 0.3) * Math.sin(t * 9) * 0.03); ctx.translate(-CX, -700);
        tree(ctx, t, ta); ctx.restore();
      }
      traveller(ctx, t);
      forest(ctx, t);
    },
  };
})();
