// Monty video engine: shared drawing parts for every concept video (see docs/video-style.md).
// A scene file defines window.SCENE = { title, takeaway, keywords, draw(ctx, t, E) }.
// The renderer calls window.renderFrame(t) for each frame.
(() => {
  const W = 1080, H = 1920;
  // Pastel Lab palette (matches the app). Fills are pastel; *Deep shades are for text and strokes.
  const C = {
    bg: '#F4F2EC', surface: '#FFFFFF', border: '#E4DFD4', grid: '#E7E3D9',
    ink: '#1F2427', soft: '#3F4649', muted: '#7A776F',
    teal: '#8AC6C0', tealDeep: '#3F9C94', tealTint: '#D6EBE8',
    blue: '#AECCE4', blueDeep: '#4F7FA3',
    salmon: '#EAA296', salmonDeep: '#C9695B', salmonTint: '#F8DCD3',
    peach: '#F0BA90', peachDeep: '#C97A3C',
    lavender: '#C0B4DE', lavDeep: '#7466B8',
    greenFill: '#C4E4CD', greenDeep: '#4E9A68',
    tile: '#E6E2D9',
    // Older names, kept so earlier scenes still run.
    lav: '#7466B8', amber: '#C97A3C', coral: '#C9695B', green: '#4E9A68',
  };
  const F = {
    sans: (px, w = 400) => `${w} ${px}px "Plex"`,
    semi: (px) => `600 ${px}px "PlexSemi"`,
    mono: (px) => `500 ${px}px "Mono"`,
    monoBold: (px) => `700 ${px}px "MonoBold"`,
  };
  // Layout zones (social safe areas: top 220, bottom 420, right 140).
  const Z = { chipY: 270, stageTop: 340, stageBottom: 1180, capY: 1300, cx: 540, fadeTop: 1200, fadeBottom: 1250 };

  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = (k) => { k = clamp(k); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  const easeOut = (k) => 1 - Math.pow(1 - clamp(k), 3);
  /** Overshoots slightly, then settles: things "pop" into place. */
  const back = (k) => { k = clamp(k); const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
  /** Point on a quadratic curve. */
  const quad = (p0, p1, p2, k) => [(1 - k) ** 2 * p0[0] + 2 * (1 - k) * k * p1[0] + k * k * p2[0], (1 - k) ** 2 * p0[1] + 2 * (1 - k) * k * p1[1] + k * k * p2[1]];
  /** 0→1 over [start, start+dur], eased. */
  const prog = (t, start, dur = 0.6, fn = ease) => fn((t - start) / dur);
  /** Rises at `a`, falls at `b`. */
  const window_ = (t, a, b, fade = 0.5) => Math.min(prog(t, a, fade), 1 - prog(t, b - fade, fade));

  let WORDS = [], DURATION = 0, BEATS = [];
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
  /** Start time of the first spoken `word` at or after `after` seconds. */
  const at = (word, after = 0, which = 'start') => {
    const w = WORDS.find((x) => x.start >= after - 0.01 && norm(x.text) === norm(word));
    if (!w) throw new Error(`word "${word}" not found after ${after}`);
    return w[which];
  };
  const beat = (n) => BEATS[n - 1].start;

  function background(ctx) {
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    // Grid paper: faint, even squares.
    ctx.strokeStyle = C.grid; ctx.lineWidth = 1.5; ctx.beginPath();
    for (let x = 0; x <= W; x += 54) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); }
    for (let y = 0; y <= H; y += 54) { ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); }
    ctx.stroke();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  }

  function chip(ctx, label, alpha = 1) {
    if (!label || alpha <= 0) return;
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.font = F.semi(34); ctx.letterSpacing = '2px';
    const s = label.toUpperCase(), w = ctx.measureText(s).width + 64;
    roundRect(ctx, Z.cx - w / 2, Z.chipY - 34, w, 68, 34);
    ctx.fillStyle = C.tealTint; ctx.fill();
    ctx.fillStyle = C.tealDeep; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(s, Z.cx, Z.chipY + 2);
    ctx.restore();
  }

  /** Text with optional glow. */
  function text(ctx, s, x, y, { font = F.sans(40), color = C.ink, align = 'center', alpha = 1, glow = 0, base = 'middle', spacing = '0px' } = {}) {
    ctx.save(); ctx.globalAlpha *= alpha; ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = base; ctx.letterSpacing = spacing;
    if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
    ctx.fillText(s, x, y); ctx.restore();
  }

  function dot(ctx, x, y, r, color, alpha = 1) {
    ctx.save(); ctx.globalAlpha *= alpha;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2);
    g.addColorStop(0, color + '33'); g.addColorStop(1, color + '00');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  /** Arrow from (x1,y1) to (x2,y2), drawn on by `k` (0→1). */
  function arrow(ctx, x1, y1, x2, y2, color, { k = 1, width = 6, head = 22, alpha = 1 } = {}) {
    if (k <= 0) return;
    const x = lerp(x1, x2, k), y = lerp(y1, y2, k), a = Math.atan2(y - y1, x - x1);
    ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round';
    ctx.shadowColor = color; ctx.shadowBlur = 12;
    const len = Math.hypot(x - x1, y - y1), h = Math.min(head, len * 0.6);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x - Math.cos(a) * h * 0.6, y - Math.sin(a) * h * 0.6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x - Math.cos(a - 0.45) * h, y - Math.sin(a - 0.45) * h);
    ctx.lineTo(x - Math.cos(a + 0.45) * h, y - Math.sin(a + 0.45) * h);
    ctx.closePath(); ctx.fill(); ctx.restore();
  }

  /** A rounded panel. */
  function panel(ctx, x, y, w, h, { alpha = 1, stroke = C.border, fill = C.surface } = {}) {
    ctx.save(); ctx.globalAlpha *= alpha; roundRect(ctx, x, y, w, h, 24);
    ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  }

  /** 3D camera: yaw (around the vertical), elevation, perspective. Returns [sx, sy, depth]. */
  function camera({ cx, cy, scale, yaw = 0, elev = 0.5, persp = 9 }) {
    const cyw = Math.cos(yaw), syw = Math.sin(yaw), ce = Math.cos(elev), se = Math.sin(elev);
    return (x, y, z) => {
      const xr = x * cyw - y * syw, yr = x * syw + y * cyw;
      const sy = -yr * se - z * ce, d = yr * ce - z * se;
      const p = persp / (persp + d);
      return [cx + xr * scale * p, cy + sy * scale * p, d];
    };
  }

  /**
   * An equation that builds term by term.
   * terms: [{ s, color, t }] where t is when the term appears. pulse: [{ i, t }] makes term i glow.
   */
  function equation(ctx, terms, now, y, { size = 50, gap = 18, maxW = 960, pulse = [] } = {}) {
    let fs = size;
    const widthAt = (f) => { ctx.font = F.monoBold(f); return terms.reduce((s, x) => s + ctx.measureText(x.s).width, 0) + gap * (terms.length - 1); };
    while (widthAt(fs) > maxW && fs > 24) fs -= 2;
    ctx.font = F.monoBold(fs);
    let x = Z.cx - widthAt(fs) / 2;
    terms.forEach((term, i) => {
      const w = ctx.measureText(term.s).width, k = prog(now, term.t, 0.45, easeOut);
      const p = pulse.filter((q) => q.i === i).reduce((m, q) => Math.max(m, window_(now, q.t, q.t + 1.6, 0.35)), 0);
      if (k > 0) text(ctx, term.s, x + w / 2, y + (1 - k) * 24, { font: F.monoBold(fs * (1 + 0.12 * p)), color: term.color ?? C.ink, alpha: k, glow: 10 + 30 * p });
      x += w + gap;
    });
  }

  /** Word-by-word captions in the caption band. */
  function captions(ctx, t, keywords = {}, digits = {}) {
    // Group words into short phrases.
    if (!captions.phrases) {
      const ph = []; let cur = [];
      WORDS.forEach((w, i) => {
        cur.push(w);
        const next = WORDS[i + 1];
        if (/[.,?!;:]$/.test(w.text) || cur.length >= 4 || !next || next.start - w.end > 0.3) { ph.push(cur); cur = []; }
      });
      captions.phrases = ph.map((p, i) => ({ words: p, start: p[0].start - 0.05, end: ph[i + 1] ? ph[i + 1][0].start - 0.05 : p.at(-1).end + 0.6 }));
    }
    const ph = captions.phrases.find((p) => t >= p.start && t < p.end);
    if (!ph) return;
    const k = prog(t, ph.start, 0.18, easeOut);
    const shown = ph.words.map((w) => ({ w, s: w.text.replace(/[.,;:]$/, '') }));
    let fs = 56; ctx.font = F.semi(fs);
    const total = () => shown.reduce((s, x) => s + ctx.measureText(x.s).width, 0) + 16 * (shown.length - 1);
    while (total() > 900 && fs > 36) { fs -= 2; ctx.font = F.semi(fs); }
    let x = Z.cx - total() / 2;
    for (const { w, s } of shown) {
      const wd = ctx.measureText(s).width, active = t >= w.start - 0.03;
      const key = keywords[norm(w.text)];
      const color = key ?? (active ? C.ink : C.muted);
      text(ctx, s, x + wd / 2, Z.capY + (1 - k) * 14, { font: F.semi(fs), color, alpha: (active ? 1 : 0.45) * k });
      x += wd + 16;
    }
  }

  /** End card: takeaway, then the wordmark. */
  function endCard(ctx, t, start, takeaway) {
    const k1 = prog(t, start, 0.7), k2 = prog(t, start + 0.6, 0.7);
    if (k1 <= 0) return;
    ctx.save(); ctx.globalAlpha = k1; background(ctx); ctx.restore();
    // Wrap the takeaway.
    ctx.font = F.semi(56); const words = takeaway.split(' '), lines = []; let line = '';
    for (const w of words) { const tryL = line ? line + ' ' + w : w; if (ctx.measureText(tryL).width > 900) { lines.push(line); line = w; } else line = tryL; }
    lines.push(line);
    lines.forEach((l, i) => text(ctx, l, Z.cx, 720 + i * 76 + (1 - k1) * 20, { font: F.semi(56), color: C.ink, alpha: k1 }));
    const y = 720 + lines.length * 78 + 140;
    const km = back(prog(t, start + 0.5, 0.7, clamp));
    if (km > 0.01) monty(ctx, Z.cx, y + 10, 150 * km, (t - start) * 1.6, { alpha: k2 });
    text(ctx, 'MONTY', Z.cx, y + 150, { font: F.monoBold(64), color: C.tealDeep, alpha: k2, spacing: '10px' });
  }

  /** Monty, the app's guide: a teal data point with a peach satellite on a tilted lavender orbit. size is his box width in px. */
  function monty(ctx, x, y, size, angle = 0.9, { alpha = 1, blink = 1 } = {}) {
    const k = size / 100, tilt = -18 * Math.PI / 180;
    const sat = [42 * Math.cos(angle), 14 * Math.sin(angle)];
    const sx = sat[0] * Math.cos(tilt) - sat[1] * Math.sin(tilt), sy = sat[0] * Math.sin(tilt) + sat[1] * Math.cos(tilt);
    const front = Math.sin(angle) > 0;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(k, k);
    ctx.save(); ctx.rotate(tilt); ctx.beginPath(); ctx.ellipse(0, 0, 42, 14, 0, 0, Math.PI * 2); ctx.strokeStyle = C.lavender; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
    const satellite = () => { ctx.beginPath(); ctx.arc(sx, sy, 5.5, 0, Math.PI * 2); ctx.fillStyle = C.peach; ctx.fill(); };
    if (!front) satellite();
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fillStyle = C.teal; ctx.fill();
    ctx.fillStyle = C.ink;
    [-6.5, 6.5].forEach((dx) => { const h = 11 * blink; roundRect(ctx, dx - 2.8, -2 - h / 2, 5.6, Math.max(1.5, h), 2.8); ctx.fill(); });
    if (front) satellite();
    ctx.restore();
  }

  /** A white card with a soft shadow. */
  function card(ctx, x, y, w, h, { alpha = 1, r = 24, fill = C.surface, stroke = C.border, shadow = true } = {}) {
    if (alpha <= 0) return;
    ctx.save(); ctx.globalAlpha *= alpha;
    if (shadow) { ctx.shadowColor = 'rgba(60,50,30,0.10)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 6; }
    roundRect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  }
  /** A word tile: pastel fill, darker text, a slightly deeper bottom edge. */
  function tile(ctx, label, x, y, { fill = C.blue, color = C.ink, size = 34, alpha = 1, scale = 1, edge = null, ring = null, w: fixedW = 0, h: fixedH = 0 } = {}) {
    if (alpha <= 0 || scale <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.font = F.semi(size); const w = fixedW || ctx.measureText(label).width + size * 1.1, h = fixedH || size * 1.75;
    roundRect(ctx, -w / 2, -h / 2 + 4, w, h, h * 0.28); ctx.fillStyle = edge ?? 'rgba(0,0,0,0.10)'; ctx.fill();
    roundRect(ctx, -w / 2, -h / 2, w, h, h * 0.28); ctx.fillStyle = fill; ctx.fill();
    if (ring) { ctx.strokeStyle = ring; ctx.lineWidth = 4; ctx.stroke(); }
    if (label) { ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, 2); }
    ctx.restore();
  }

  // ---------- shared helpers for scenes ----------
  const pop = (t, t0, d = 0.6) => back(prog(t, t0, d, clamp));
  const fadeOut = (t, t0, d = 0.5) => 1 - prog(t, t0, d);
  /** Draws a polyline on, 0→1. */
  function strokeOn(ctx, pts, k, color, width = 4, alpha = 1, dash = null) {
    if (k <= 0 || alpha <= 0) return;
    const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    let left = segs.reduce((a, b) => a + b, 0) * Math.min(k, 1);
    ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(...pts[0]);
    for (let i = 0; i < segs.length && left > 0; i++) { const f = Math.min(1, left / segs[i]); ctx.lineTo(lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)); left -= segs[i]; }
    ctx.stroke(); ctx.restore();
  }
  const circlePts = (x, y, r, n = 48) => Array.from({ length: n + 1 }, (_, i) => [x + r * Math.cos(-Math.PI / 2 + (i / n) * 6.283), y + r * Math.sin(-Math.PI / 2 + (i / n) * 6.283)]);
  const tick = (ctx, x, y, k, s = 1, a = 1, color = C.greenDeep) => strokeOn(ctx, [[x - 22 * s, y], [x - 6 * s, y + 18 * s], [x + 26 * s, y - 20 * s]], k, color, 8 * s, a);
  const cross = (ctx, x, y, k, s = 1, a = 1) => { strokeOn(ctx, [[x - 20 * s, y - 20 * s], [x + 20 * s, y + 20 * s]], Math.min(1, k * 2), C.salmonDeep, 8 * s, a); strokeOn(ctx, [[x + 20 * s, y - 20 * s], [x - 20 * s, y + 20 * s]], Math.max(0, k * 2 - 1), C.salmonDeep, 8 * s, a); };
  /** A white card with a thick outline and centred, optionally typed, text. */
  function bigCard(ctx, label, x, y, { alpha = 1, scale = 1, size = 40, typed = 1, sub = '', outline = C.teal } = {}) {
    if (alpha <= 0 || scale <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.font = F.semi(size); const tw = ctx.measureText(label).width, w = tw + 80, h = sub ? size + 92 : size + 60;
    ctx.shadowColor = 'rgba(60,50,30,0.12)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 6;
    roundRect(ctx, -w / 2, -h / 2, w, h, 26); ctx.fillStyle = C.surface; ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.lineWidth = 7; ctx.strokeStyle = outline; ctx.stroke();
    ctx.fillStyle = C.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(label.slice(0, Math.round(label.length * clamp(typed))), -tw / 2, sub ? -16 : 2);
    if (sub) { ctx.font = F.mono(24); ctx.fillStyle = C.tealDeep; ctx.textAlign = 'center'; ctx.fillText(sub, 0, h / 2 - 32); }
    ctx.restore();
  }
  /** A business card header: white card with a title, plus Monty popping in beside it. */
  function montyAt(ctx, t, x, y, size, t0, { hops = [], alpha = 1 } = {}) {
    const k = pop(t, t0, 0.7);
    if (k <= 0.01 || alpha <= 0) return;
    const hop = hops.reduce((m, h) => Math.max(m, Math.sin(Math.PI * clamp((t - h) / 0.45))), 0);
    // The satellite's angle is the running total of its speed (not time × current speed), so it speeds up
    // and slows down smoothly when Monty gets excited instead of jumping ahead.
    const speed = (s) => 1.4 + 5 * hops.reduce((m, h) => Math.max(m, window_(s, h - 0.1, h + 1.2, 0.3)), 0);
    const dt = 1 / 120;
    let angle = 0;
    for (let s = 0; s < t; s += dt) angle += speed(s) * Math.min(dt, t - s);
    const blinkPh = (t % 3.3), blink = blinkPh < 0.12 ? 0.15 : 1;
    monty(ctx, x, y - hop * size * 0.25, size * k, angle, { alpha, blink });
  }
  window.E = { card, tile, W, H, C, F, Z, clamp, lerp, ease, easeOut, back, quad, prog, window: window_, at, beat, norm, background, chip, text, dot, arrow, panel, camera, equation, captions, endCard, roundRect, monty, pop, fadeOut, strokeOn, circlePts, tick, cross, bigCard, montyAt };
  window.loadTiming = (data) => { WORDS = data.words; DURATION = data.duration; BEATS = data.beats; E.duration = DURATION; E.words = WORDS; };

  window.renderFrame = (t) => {
    const cv = document.getElementById('c'); let ctx = cv.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
    background(ctx);
    const S = window.SCENE, end = DURATION + 0.5;
    if (t < end + 0.7) {
      // Draw the scene on its own layer, fading it out above the caption band so it never collides with captions.
      const layer = (window.__layer ??= Object.assign(document.createElement('canvas'), { width: W, height: H }));
      const lc = layer.getContext('2d'); lc.setTransform(1, 0, 0, 1, 0, 0); lc.globalAlpha = 1; lc.globalCompositeOperation = 'source-over'; lc.clearRect(0, 0, W, H);
      const outer = ctx; ctx = lc;
      ctx.save();
      // Optional camera: { x, y, z } is the world point shown at the stage centre, and the zoom.
      const cam = S.camera?.(t);
      if (cam) { ctx.translate(Z.cx, 760); ctx.scale(cam.z, cam.z); ctx.translate(-cam.x, -cam.y); }
      S.draw(ctx, t, E); ctx.restore();
      ctx.globalCompositeOperation = 'destination-in';
      const m = ctx.createLinearGradient(0, 0, 0, H);
      m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(Z.fadeTop / H, 'rgba(0,0,0,1)'); m.addColorStop(Z.fadeBottom / H, 'rgba(0,0,0,0)'); m.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = m; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
      ctx = outer; ctx.drawImage(layer, 0, 0);
      chip(ctx, S.section ? S.section(t) : S.title, S.sectionAlpha ? S.sectionAlpha(t) : 1);
      captions(ctx, t, S.keywords ?? {}, S.digits ?? {});
    }
    endCard(ctx, t, end, S.takeaway);
  };
  window.totalDuration = () => DURATION + 0.5 + 3.0;
})();
