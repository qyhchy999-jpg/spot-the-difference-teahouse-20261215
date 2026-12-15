// Twin Teahouse — every picture is painted here, in code, twice.
//
// paintScene(ctx, levelId, variant) draws one 560 x 500 picture at the
// current origin. variant 0 is the left picture, variant 1 the right one;
// the only things that change between them are the eight differences listed
// in config.js, each guarded by `if (v)` / `if (!v)` at its spot below.
// Everything else — steam, stars, waves, fireflies — is a pure function of
// the clock `t`, identical in both pictures, so motion never fakes a diff.

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 3) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

export function text(ctx, str, x, y, font, fill, align = "center") {
  ctx.font = font;
  ctx.fillStyle = fill;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
}

// Deterministic pseudo-random from a seed, so both pictures (and every
// frame) agree on where the stars and speckles sit.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function gradient(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

// ---------------------------------------------------------------- teahouse

function paintTeahouse(ctx, v, t) {
  gradient(ctx, 0, 0, 560, 500, [[0, "#3d2b52"], [0.62, "#5a3a5e"], [1, "#2c1e3e"]]);
  // wallpaper diamonds
  ctx.fillStyle = "rgba(255,214,165,0.07)";
  for (let x = 24; x < 560; x += 48)
    for (let y = 22; y < 380; y += 48) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4);
      ctx.fillRect(-5, -5, 10, 10); ctx.restore();
    }
  // floor boards
  gradient(ctx, 0, 392, 560, 108, [[0, "#6b4632"], [1, "#4a2d20"]]);
  ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = 2;
  for (let x = 0; x <= 560; x += 56) { ctx.beginPath(); ctx.moveTo(x, 392); ctx.lineTo(x - 18, 500); ctx.stroke(); }
  line(ctx, 0, 392, 560, 392, "#8a5f43", 4);
  // rug
  ellipse(ctx, 280, 466, 190, 30, "#7e3350");
  ellipse(ctx, 280, 466, 158, 22, "#96436a");
  ellipse(ctx, 280, 466, 110, 14, "#7e3350");
  for (let i = -4; i <= 4; i++) circle(ctx, 280 + i * 34, 466, 4, "#ffd166");

  // window with the moon (difference: full moon / crescent)
  rr(ctx, 392, 34, 122, 128, 10); ctx.fillStyle = "#241a3d"; ctx.fill();
  ctx.save(); rr(ctx, 392, 34, 122, 128, 10); ctx.clip();
  gradient(ctx, 392, 34, 122, 128, [[0, "#141b3d"], [1, "#2c3a6e"]]);
  const rnd = seeded(77);
  for (let i = 0; i < 26; i++) circle(ctx, 398 + rnd() * 110, 40 + rnd() * 116, 1.4, "rgba(255,255,255,0.85)");
  glow(ctx, 452, 92, 52, "rgba(255,240,190,0.35)");
  circle(ctx, 452, 92, 27, "#ffeec2");
  circle(ctx, 443, 84, 5, "rgba(214,190,140,0.7)");
  circle(ctx, 460, 100, 4, "rgba(214,190,140,0.7)");
  if (v) circle(ctx, 468, 82, 24, "#1c2752"); // the bite
  poly(ctx, [[392, 162], [430, 128], [466, 148], [492, 130], [514, 162]], "#10162f");
  ctx.restore();
  rr(ctx, 392, 34, 122, 128, 10); ctx.strokeStyle = "#8a5f43"; ctx.lineWidth = 7; ctx.stroke();
  line(ctx, 453, 34, 453, 162, "#8a5f43", 5);
  line(ctx, 392, 98, 514, 98, "#8a5f43", 5);

  // hanging lantern (difference: red / teal)
  line(ctx, 92, 0, 92, 52, "#1d1430", 4);
  glow(ctx, 92, 96, 78, v ? "rgba(80,220,200,0.30)" : "rgba(255,150,80,0.34)");
  ellipse(ctx, 92, 96, 40, 44, v ? "#1f9e8f" : "#d94f3d");
  ctx.strokeStyle = "rgba(0,0,0,0.22)"; ctx.lineWidth = 2;
  for (const dx of [-26, -13, 0, 13, 26]) {
    ctx.beginPath(); ctx.ellipse(92, 96, Math.abs(dx) + 6, 44, 0, 0, Math.PI * 2); ctx.stroke();
  }
  rr(ctx, 74, 48, 36, 10, 3); ctx.fillStyle = "#8a5f43"; ctx.fill();
  rr(ctx, 74, 134, 36, 10, 3); ctx.fillStyle = "#8a5f43"; ctx.fill();
  line(ctx, 92, 144, 92, 168, "#ffd166", 3);
  poly(ctx, [[84, 168], [100, 168], [92, 192]], "#ffd166");
  text(ctx, "茶", 92, 98, "bold 30px Georgia, serif", "rgba(255,244,214,0.92)");

  // wall scroll (difference: the word)
  rr(ctx, 282, 44, 72, 168, 6); ctx.fillStyle = "#f0e2c4"; ctx.fill();
  rr(ctx, 282, 44, 72, 168, 6); ctx.strokeStyle = "#8a5f43"; ctx.lineWidth = 5; ctx.stroke();
  line(ctx, 274, 44, 362, 44, "#6b4632", 8);
  line(ctx, 274, 212, 362, 212, "#6b4632", 8);
  text(ctx, v ? "山" : "茶", 318, 112, "bold 56px Georgia, serif", "#3a2a4a");
  text(ctx, v ? "mountain" : "tea", 318, 168, "italic 17px Georgia, serif", "#8a6a4a");
  circle(ctx, 336, 192, 9, "#c0392b");
  text(ctx, "印", 336, 193, "11px Georgia, serif", "#fff2df");

  // clock (difference: the time)
  circle(ctx, 512, 216, 34, "#f4e9d8");
  circle(ctx, 512, 216, 34, null);
  ctx.strokeStyle = "#8a5f43"; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(512, 216, 34, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 512 + Math.cos(a) * 27, 216 + Math.sin(a) * 27,
      512 + Math.cos(a) * 31, 216 + Math.sin(a) * 31, "#5a4632", 2);
  }
  const hourA = v ? -0.5 : -2.2, minA = v ? 2.6 : 0.9;
  line(ctx, 512, 216, 512 + Math.cos(hourA) * 17, 216 + Math.sin(hourA) * 17, "#3a2a4a", 5);
  line(ctx, 512, 216, 512 + Math.cos(minA) * 25, 216 + Math.sin(minA) * 25, "#3a2a4a", 3);
  circle(ctx, 512, 216, 4, "#c0392b");

  // shelf with cups and jars (difference: one cup missing)
  rr(ctx, 140, 222, 196, 12, 4); ctx.fillStyle = "#6b4632"; ctx.fill();
  poly(ctx, [[158, 234], [176, 234], [158, 256]], "#54382a");
  poly(ctx, [[300, 234], [318, 234], [318, 256]], "#54382a");
  const cup = (x, color) => {
    poly(ctx, [[x - 15, 196], [x + 15, 196], [x + 11, 222], [x - 11, 222]], color);
    ellipse(ctx, x, 196, 15, 4, "#fff6e6");
    ctx.beginPath(); ctx.arc(x + 17, 208, 7, -1.2, 1.2);
    ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.stroke();
  };
  cup(168, "#4a90b8");
  if (!v) cup(212, "#e08a3c");
  cup(256, "#7fb069");
  // tea jars
  for (const [x, c] of [[296, "#8e5ea2"], [322, "#c65d7b"]]) {
    rr(ctx, x - 11, 190, 22, 32, 6); ctx.fillStyle = c; ctx.fill();
    rr(ctx, x - 13, 184, 26, 9, 4); ctx.fillStyle = "#54382a"; ctx.fill();
  }
  // books under the shelf
  const bookColors = ["#c0392b", "#2e6f8e", "#e0a83c", "#5b8e4a", "#7a4a8e"];
  bookColors.forEach((c, i) => {
    rr(ctx, 150 + i * 24, 268 - (i % 2) * 6, 20, 44 + (i % 2) * 6, 3);
    ctx.fillStyle = c; ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.fillRect(154 + i * 24, 278 - (i % 2) * 6, 12, 3);
  });
  rr(ctx, 142, 312, 140, 10, 4); ctx.fillStyle = "#6b4632"; ctx.fill();

  // low table with the teapot (difference: glaze colour)
  ellipse(ctx, 292, 424, 128, 20, "rgba(0,0,0,0.30)");
  rr(ctx, 188, 388, 208, 16, 6); ctx.fillStyle = "#7a4f35"; ctx.fill();
  rr(ctx, 204, 404, 14, 34, 4); ctx.fillStyle = "#5d3b27"; ctx.fill();
  rr(ctx, 366, 404, 14, 34, 4); ctx.fillStyle = "#5d3b27"; ctx.fill();
  ellipse(ctx, 292, 388, 96, 10, "#8a5f43");
  const glaze = v ? "#3f7fbf" : "#c94f6d";
  ellipse(ctx, 292, 366, 46, 30, glaze);
  ellipse(ctx, 292, 344, 20, 8, glaze);
  circle(ctx, 292, 336, 7, "#ffd166");
  poly(ctx, [[252, 362], [218, 344], [226, 334], [256, 348]], glaze); // spout
  ctx.beginPath(); ctx.arc(340, 364, 20, -1.25, 1.25);
  ctx.strokeStyle = glaze; ctx.lineWidth = 9; ctx.stroke();
  circle(ctx, 278, 360, 5, "rgba(255,255,255,0.55)");
  circle(ctx, 300, 374, 4, "rgba(255,255,255,0.45)");
  // two cups on the table, steam curling (same in both pictures)
  for (const x of [222, 362]) {
    poly(ctx, [[x - 16, 372], [x + 16, 372], [x + 12, 390], [x - 12, 390]], "#f4e9d8");
    ellipse(ctx, x, 372, 16, 4, "#b87a45");
    ctx.strokeStyle = "rgba(255,255,255,0.65)"; ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 20; i++) {
      const yy = 366 - i * 1.7;
      const xx = x + Math.sin(i * 0.55 + t * 2.2) * 5;
      i === 0 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy);
    }
    ctx.stroke();
  }
  // plate of dumplings
  ellipse(ctx, 292, 392, 34, 7, "#e8dcc4");
  for (const dx of [-16, 0, 16]) ellipse(ctx, 292 + dx, 386, 11, 7, "#f7ead0");

  // the cat (difference: a bow appears)
  ellipse(ctx, 132, 448, 62, 14, "rgba(0,0,0,0.30)");
  ellipse(ctx, 132, 424, 52, 30, "#e8e2d4");            // body loaf
  circle(ctx, 102, 398, 27, "#efe9da");                  // head
  poly(ctx, [[82, 382], [88, 358], [102, 378]], "#e8e2d4");
  poly(ctx, [[108, 376], [124, 356], [128, 382]], "#e8e2d4");
  poly(ctx, [[87, 378], [90, 366], [98, 377]], "#f2a7bb");
  poly(ctx, [[113, 374], [121, 364], [123, 378]], "#f2a7bb");
  // ginger patches and tail
  ellipse(ctx, 152, 414, 20, 13, "#e09a4e", 0.4);
  ellipse(ctx, 118, 386, 12, 9, "#e09a4e", -0.4);
  ctx.beginPath(); ctx.arc(182, 430, 24, 0.4, 2.5);
  ctx.strokeStyle = "#e09a4e"; ctx.lineWidth = 13; ctx.stroke();
  ctx.beginPath(); ctx.arc(182, 430, 24, 0.4, 1.1);
  ctx.strokeStyle = "#efe9da"; ctx.lineWidth = 13; ctx.stroke();
  // sleeping face
  ctx.strokeStyle = "#4a3a3a"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(92, 398, 6, 0.25, Math.PI - 0.25); ctx.stroke();
  ctx.beginPath(); ctx.arc(114, 398, 6, 0.25, Math.PI - 0.25); ctx.stroke();
  poly(ctx, [[100, 406], [107, 406], [103, 411]], "#e07a8e");
  line(ctx, 72, 404, 86, 406, "rgba(74,58,58,0.6)", 2);
  line(ctx, 72, 412, 86, 410, "rgba(74,58,58,0.6)", 2);
  line(ctx, 122, 406, 136, 404, "rgba(74,58,58,0.6)", 2);
  line(ctx, 122, 410, 136, 412, "rgba(74,58,58,0.6)", 2);
  if (v) { // the bow
    poly(ctx, [[128, 372], [106, 358], [108, 384]], "#e5487c");
    poly(ctx, [[128, 372], [150, 358], [148, 384]], "#e5487c");
    circle(ctx, 128, 372, 7, "#c2185b");
  }
  // cushion under the cat
  ellipse(ctx, 132, 452, 70, 13, "#4a6fa5");
  ellipse(ctx, 132, 449, 70, 11, "#5b84bd");

  // potted plant (difference: white blooms / pink blooms)
  poly(ctx, [[462, 430], [522, 430], [512, 478], [472, 478]], "#b85c38");
  rr(ctx, 456, 418, 72, 16, 5); ctx.fillStyle = "#cf6f45"; ctx.fill();
  const leaf = (x, y, a, len, c) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    ellipse(ctx, 0, -len / 2, 10, len / 2, c); ctx.restore();
  };
  leaf(492, 424, -0.7, 86, "#3e7d4e");
  leaf(492, 424, -0.35, 104, "#4c945e");
  leaf(492, 424, 0, 116, "#3e7d4e");
  leaf(492, 424, 0.38, 100, "#57a86b");
  leaf(492, 424, 0.72, 80, "#4c945e");
  const bloom = v ? "#ff7fab" : "#f7f3e8";
  for (const [x, y] of [[466, 356], [492, 330], [518, 360], [480, 382], [506, 388]]) {
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(ctx, x + Math.cos(a) * 7, y + Math.sin(a) * 7, 6, bloom);
    }
    circle(ctx, x, y, 4, "#ffd166");
  }

  // string of small lights across the top (identical, gently twinkling)
  ctx.strokeStyle = "rgba(20,12,30,0.8)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(150, 8); ctx.quadraticCurveTo(280, 44, 392, 10); ctx.stroke();
  for (let i = 0; i <= 8; i++) {
    const u = i / 8;
    const x = 150 + (392 - 150) * u;
    const y = 8 + 36 * 2 * u * (1 - u) + 2 * u;
    const tw = 0.65 + 0.35 * Math.sin(t * 3 + i * 1.7);
    glow(ctx, x, y + 8, 16, `rgba(255,205,110,${0.35 * tw})`);
    circle(ctx, x, y + 8, 4.5, "#ffd98a");
  }
}

// ------------------------------------------------------------------ harbor

function paintHarbor(ctx, v, t) {
  gradient(ctx, 0, 0, 560, 320, [[0, "#2e4a7a"], [0.55, "#7a6aa8"], [1, "#f2a65e"]]);
  // sun (difference: clear / behind a cloud)
  glow(ctx, 104, 88, 90, "rgba(255,190,110,0.45)");
  circle(ctx, 104, 88, 36, "#ffd98a");
  circle(ctx, 104, 88, 30, "#ffe9b0");
  if (v) {
    ctx.fillStyle = "rgba(244,238,250,0.96)";
    ellipse(ctx, 84, 96, 44, 20, "rgba(244,238,250,0.96)");
    ellipse(ctx, 122, 84, 38, 24, "rgba(244,238,250,0.96)");
    ellipse(ctx, 104, 104, 52, 18, "rgba(226,218,240,0.96)");
  }
  // drifting clouds (identical in both)
  const cloud = (x, y, s, a) => {
    ctx.fillStyle = `rgba(250,240,235,${a})`;
    ellipse(ctx, x, y, 46 * s, 16 * s, `rgba(250,240,235,${a})`);
    ellipse(ctx, x - 26 * s, y + 5 * s, 30 * s, 12 * s, `rgba(250,240,235,${a})`);
    ellipse(ctx, x + 28 * s, y + 5 * s, 32 * s, 13 * s, `rgba(250,240,235,${a})`);
  };
  cloud(300 + Math.sin(t * 0.11) * 6, 58, 0.9, 0.75);
  cloud(492, 44, 0.7, 0.6);
  cloud(196, 128, 0.6, 0.5);

  // far peak (difference: snow cap)
  poly(ctx, [[-10, 300], [60, 168], [132, 300]], "#4a5a8a");
  poly(ctx, [[60, 168], [132, 300], [88, 300]], "#3d4c78");
  if (!v) poly(ctx, [[44, 196], [60, 168], [78, 198], [68, 190], [58, 202], [50, 190]], "#f4f7ff");
  poly(ctx, [[110, 300], [176, 214], [240, 300]], "#55679c");

  // sea
  gradient(ctx, 0, 300, 560, 200, [[0, "#3d7ea6"], [1, "#1e4a6e"]]);
  // sun path sparkle
  const rnd = seeded(31);
  ctx.fillStyle = "rgba(255,214,150,0.55)";
  for (let i = 0; i < 40; i++) {
    const y = 308 + rnd() * 150;
    const spread = 16 + (y - 300) * 0.35;
    const x = 104 + (rnd() - 0.5) * 2 * spread + Math.sin(t * 2 + i) * 3;
    ctx.fillRect(x, y, 10 + rnd() * 16, 3);
  }
  // waves
  ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 3;
  for (let row = 0; row < 4; row++) {
    ctx.beginPath();
    for (let x = 0; x <= 560; x += 14) {
      const y = 336 + row * 40 + Math.sin(x * 0.045 + t * 1.6 + row * 1.9) * 4;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // lighthouse on its rock (difference: stripe colour)
  poly(ctx, [[408, 330], [440, 282], [512, 282], [540, 330]], "#3a3f52");
  poly(ctx, [[408, 330], [440, 282], [478, 282], [470, 330]], "#4a5068");
  const stripe = v ? "#3f7fbf" : "#d94f3d";
  poly(ctx, [[452, 282], [458, 168], [492, 168], [498, 282]], "#f4efe2");
  ctx.save();
  poly(ctx, [[452, 282], [458, 168], [492, 168], [498, 282]], null);
  ctx.clip();
  ctx.fillStyle = stripe;
  ctx.fillRect(450, 196, 52, 24);
  ctx.fillRect(450, 244, 52, 24);
  ctx.restore();
  rr(ctx, 466, 224, 16, 22, 7); ctx.fillStyle = "#2c3550"; ctx.fill();
  circle(ctx, 474, 224, 3, "#ffd98a");
  rr(ctx, 452, 150, 46, 20, 4); ctx.fillStyle = "#2c3550"; ctx.fill();
  glow(ctx, 475, 160, 44, "rgba(255,225,150,0.55)");
  circle(ctx, 475, 160, 9, "#ffe9b0");
  poly(ctx, [[448, 150], [475, 126], [502, 150]], "#8e3b34");
  // light beam sweeping (identical)
  const beamA = -0.5 + Math.sin(t * 0.5) * 0.22;
  ctx.save(); ctx.translate(475, 160); ctx.rotate(beamA);
  const bg = ctx.createLinearGradient(0, 0, -230, 0);
  bg.addColorStop(0, "rgba(255,233,176,0.35)"); bg.addColorStop(1, "rgba(255,233,176,0)");
  ctx.fillStyle = bg;
  poly(ctx, [[0, -6], [-230, -34], [-230, 34], [0, 6]], null); ctx.fill();
  ctx.restore();

  // big sailing boat (difference: sail emblem star / circle)
  const bob = Math.sin(t * 1.3) * 3;
  ctx.save(); ctx.translate(0, bob);
  line(ctx, 252, 150, 252, 316, "#5d3b27", 7);
  // mainsail
  poly(ctx, [[260, 160], [260, 300], [344, 300]], "#f7ead0");
  poly(ctx, [[260, 160], [260, 300], [300, 300]], "#efe0c2");
  if (v) {
    circle(ctx, 282, 252, 17, "#3f7fbf");
    circle(ctx, 282, 252, 10, "#f7ead0");
  } else {
    ctx.fillStyle = "#d94f3d";
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? 20 : 8.5;
      const x = 282 + Math.cos(a) * r, y = 252 + Math.sin(a) * r;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.fill();
  }
  // jib
  poly(ctx, [[244, 176], [244, 300], [178, 300]], "#f2d8a8");
  // pennant
  poly(ctx, [[252, 150], [286, 158], [252, 168]], "#e5487c");
  // hull
  poly(ctx, [[176, 300], [356, 300], [330, 340], [204, 340]], "#8e4a34");
  poly(ctx, [[176, 300], [356, 300], [348, 316], [186, 316]], "#a85a40");
  for (const x of [216, 252, 288]) { circle(ctx, x, 326, 8, "#ffe9b0"); ctx.strokeStyle = "#5d3b27"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, 326, 8, 0, Math.PI * 2); ctx.stroke(); }
  // crates on deck
  rr(ctx, 300, 272, 30, 28, 3); ctx.fillStyle = "#b87a45"; ctx.fill();
  line(ctx, 300, 272, 330, 300, "#8a5a30", 3); line(ctx, 330, 272, 300, 300, "#8a5a30", 3);
  ctx.restore();
  ellipse(ctx, 266, 352 + bob * 0.4, 96, 9, "rgba(255,255,255,0.30)");

  // little fishing boat (difference: flag colour)
  const bob2 = Math.sin(t * 1.7 + 2) * 2.5;
  ctx.save(); ctx.translate(0, bob2);
  line(ctx, 128, 286, 128, 356, "#5d3b27", 5);
  poly(ctx, [[128, 286], [164, 296], [128, 308]], v ? "#57a86b" : "#e0a83c");
  poly(ctx, [[134, 300], [134, 348], [178, 348]], "#e8f0f4");
  poly(ctx, [[78, 348], [188, 348], [168, 380], [98, 380]], "#2e6f8e");
  poly(ctx, [[78, 348], [188, 348], [182, 360], [86, 360]], "#3a84a6");
  circle(ctx, 112, 332, 10, "#f2c49b");               // fisher head
  poly(ctx, [[98, 328], [126, 328], [118, 318], [106, 318]], "#e0a83c"); // hat
  rr(ctx, 100, 342, 24, 14, 5); ctx.fillStyle = "#c65d7b"; ctx.fill();
  line(ctx, 122, 348, 176, 316, "#5d3b27", 3);        // rod
  line(ctx, 176, 316, 176, 356, "rgba(255,255,255,0.7)", 1.5);
  ctx.restore();

  // dock with crates and barrels (difference: a barrel missing)
  rr(ctx, 356, 404, 204, 14, 3); ctx.fillStyle = "#7a4f35"; ctx.fill();
  for (const x of [372, 436, 500, 540]) rr(ctx, x, 418, 12, 44, 3), ctx.fillStyle = "#5d3b27", ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = 2;
  for (let x = 380; x < 560; x += 36) { ctx.beginPath(); ctx.moveTo(x, 404); ctx.lineTo(x, 418); ctx.stroke(); }
  const barrel = (x) => {
    rr(ctx, x - 17, 362, 34, 44, 9); ctx.fillStyle = "#9a6538"; ctx.fill();
    ctx.fillStyle = "#5d3b27";
    ctx.fillRect(x - 17, 372, 34, 5); ctx.fillRect(x - 17, 392, 34, 5);
    ellipse(ctx, x, 362, 17, 5, "#b87a45");
  };
  barrel(392);
  if (!v) barrel(430);
  rr(ctx, 470, 366, 40, 40, 3); ctx.fillStyle = "#b87a45"; ctx.fill();
  line(ctx, 470, 366, 510, 406, "#8a5a30", 3); line(ctx, 510, 366, 470, 406, "#8a5a30", 3);
  rr(ctx, 480, 332, 34, 34, 3); ctx.fillStyle = "#c98d52"; ctx.fill();
  text(ctx, "鱼", 497, 350, "bold 19px Georgia, serif", "#6b4632");
  // lantern post on the dock
  line(ctx, 538, 404, 538, 330, "#3a3f52", 6);
  glow(ctx, 538, 322, 34, "rgba(255,205,110,0.45)");
  rr(ctx, 526, 306, 24, 30, 5); ctx.fillStyle = "#ffd98a"; ctx.fill();
  poly(ctx, [[522, 306], [538, 292], [554, 306]], "#8e3b34");

  // buoy (difference: colour)
  const bob3 = Math.sin(t * 2.1 + 1) * 3;
  ctx.save(); ctx.translate(0, bob3);
  poly(ctx, [[300, 452], [332, 452], [324, 420], [308, 420]], v ? "#3f7fbf" : "#d94f3d");
  ctx.fillStyle = "#f4efe2"; ctx.fillRect(304, 434, 24, 8);
  circle(ctx, 316, 414, 7, "#ffd98a");
  ctx.restore();
  ellipse(ctx, 316, 458, 30, 6, "rgba(255,255,255,0.35)");

  // gulls (difference: one extra)
  const gull = (x, y, s, flap) => {
    ctx.strokeStyle = "#f4f7ff"; ctx.lineWidth = 3.5 * s; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - 16 * s, y + Math.sin(flap) * 5 * s);
    ctx.quadraticCurveTo(x - 6 * s, y - 8 * s, x, y);
    ctx.quadraticCurveTo(x + 6 * s, y - 8 * s, x + 16 * s, y + Math.sin(flap) * 5 * s);
    ctx.stroke();
  };
  gull(330, 74, 1, t * 6);
  gull(382, 104, 0.8, t * 6 + 2);
  gull(292, 112, 0.7, t * 6 + 4);
  if (v) gull(368, 62, 0.9, t * 6 + 1);
  // fish jumping, identical
  const jump = Math.abs(Math.sin(t * 0.9));
  ctx.save(); ctx.translate(96, 452 - jump * 26); ctx.rotate(-0.6 + jump * 0.9);
  ellipse(ctx, 0, 0, 20, 8, "#a8d8e8");
  poly(ctx, [[-18, 0], [-30, -9], [-30, 9]], "#7ab8d0");
  circle(ctx, 12, -2, 2.6, "#1e3a4e");
  ctx.restore();
  ellipse(ctx, 96, 456, 26, 5, "rgba(255,255,255,0.4)");
}

// ------------------------------------------------------------- observatory

function paintObservatory(ctx, v, t) {
  gradient(ctx, 0, 0, 560, 500, [[0, "#101736"], [0.55, "#232a5e"], [1, "#17352e"]]);
  // starfield (identical)
  const rnd = seeded(1234);
  for (let i = 0; i < 130; i++) {
    const x = rnd() * 560, y = rnd() * 330, r = rnd() * 1.8 + 0.5;
    const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.4 + i * 2.3));
    circle(ctx, x, y, r, `rgba(255,255,255,${tw})`);
  }
  // milky way band
  ctx.save(); ctx.translate(280, 130); ctx.rotate(-0.42);
  const mw = ctx.createLinearGradient(0, -46, 0, 46);
  mw.addColorStop(0, "rgba(180,190,255,0)");
  mw.addColorStop(0.5, "rgba(180,190,255,0.16)");
  mw.addColorStop(1, "rgba(180,190,255,0)");
  ctx.fillStyle = mw; ctx.fillRect(-380, -46, 760, 92);
  ctx.restore();

  // comet (difference: only in the right picture)
  if (v) {
    const cg = ctx.createLinearGradient(120, 92, 196, 40);
    cg.addColorStop(0, "rgba(190,240,255,0.95)");
    cg.addColorStop(1, "rgba(190,240,255,0)");
    ctx.strokeStyle = cg; ctx.lineWidth = 7; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(120, 92); ctx.lineTo(196, 40); ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(120, 92); ctx.lineTo(182, 62); ctx.stroke();
    glow(ctx, 120, 92, 30, "rgba(190,240,255,0.6)");
    circle(ctx, 120, 92, 8, "#eaf9ff");
  } else {
    circle(ctx, 120, 92, 3, "rgba(255,255,255,0.8)");
  }

  // constellation (difference: an extra star joins it)
  const stars = [[238, 84], [268, 118], [300, 96], [326, 140], [356, 112]];
  ctx.strokeStyle = "rgba(255,233,176,0.55)"; ctx.lineWidth = 2;
  ctx.beginPath();
  stars.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  if (v) {
    line(ctx, 300, 96, 286, 158, "rgba(255,233,176,0.55)", 2);
    glow(ctx, 286, 158, 22, "rgba(255,233,176,0.5)");
    circle(ctx, 286, 158, 6, "#ffe9b0");
  }
  for (const [x, y] of stars) {
    glow(ctx, x, y, 18, "rgba(255,233,176,0.45)");
    circle(ctx, x, y, 5, "#ffe9b0");
    line(ctx, x - 10, y, x + 10, y, "rgba(255,233,176,0.7)", 2);
    line(ctx, x, y - 10, x, y + 10, "rgba(255,233,176,0.7)", 2);
  }

  // Saturn (difference: its ring)
  glow(ctx, 452, 86, 64, "rgba(240,200,150,0.30)");
  if (v) {
    ctx.save(); ctx.translate(452, 86); ctx.rotate(-0.32);
    ctx.strokeStyle = "rgba(232,201,160,0.9)"; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.ellipse(0, 0, 56, 16, 0, Math.PI * 0.95, Math.PI * 2.05); ctx.stroke();
    ctx.restore();
  }
  circle(ctx, 452, 86, 30, "#e8c9a0");
  ctx.save(); circle(ctx, 452, 86, 30, null); ctx.clip();
  ctx.fillStyle = "#d9ae7e"; ctx.fillRect(420, 74, 64, 9);
  ctx.fillStyle = "#c99a68"; ctx.fillRect(420, 92, 64, 7);
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(420, 62, 64, 6);
  ctx.restore();
  if (v) {
    ctx.save(); ctx.translate(452, 86); ctx.rotate(-0.32);
    ctx.strokeStyle = "#e8c9a0"; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.ellipse(0, 0, 56, 16, 0, Math.PI * -0.05, Math.PI * 1.05); ctx.stroke();
    ctx.strokeStyle = "rgba(180,140,95,0.8)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(0, 0, 64, 19, 0, Math.PI * -0.05, Math.PI * 1.05); ctx.stroke();
    ctx.restore();
  }
  // a small red planet and the moon
  circle(ctx, 66, 196, 15, "#c65d4a");
  ellipse(ctx, 60, 190, 6, 4, "rgba(255,255,255,0.35)", -0.5);
  glow(ctx, 512, 196, 40, "rgba(255,240,190,0.35)");
  circle(ctx, 512, 196, 21, "#ffeec2");
  circle(ctx, 505, 190, 4, "rgba(214,190,140,0.7)");
  circle(ctx, 518, 203, 3, "rgba(214,190,140,0.7)");

  // rolling hills
  poly(ctx, [[0, 500], [0, 372], [130, 330], [290, 368], [430, 338], [560, 376], [560, 500]], "#1e4a3a");
  poly(ctx, [[0, 500], [0, 424], [170, 392], [350, 424], [560, 404], [560, 500]], "#27604a");
  // path of stepping stones
  const rnd2 = seeded(9);
  for (let i = 0; i < 9; i++) {
    const x = 120 + i * 42 + (rnd2() - 0.5) * 14;
    const y = 468 - Math.abs(i - 4) * 3 + rnd2() * 8;
    ellipse(ctx, x, y, 17, 6, "rgba(220,228,210,0.55)");
  }
  // grass tufts and night flowers (identical)
  const rnd3 = seeded(55);
  for (let i = 0; i < 46; i++) {
    const x = rnd3() * 560, y = 400 + rnd3() * 92;
    line(ctx, x, y, x - 3, y - 10, "#3a8a5e", 2);
    line(ctx, x, y, x + 3, y - 12, "#46a06c", 2);
    if (i % 5 === 0) circle(ctx, x + 6, y - 4, 3.4, i % 10 === 0 ? "#c9a7ff" : "#ffd98a");
  }

  // apple tree (difference: fruit appears)
  poly(ctx, [[76, 404], [86, 322], [96, 404]], "#5d3b27");
  line(ctx, 86, 340, 52, 306, "#5d3b27", 9);
  line(ctx, 86, 332, 122, 300, "#5d3b27", 9);
  circle(ctx, 56, 282, 40, "#2e6b4a");
  circle(ctx, 116, 278, 42, "#357a54");
  circle(ctx, 86, 240, 46, "#2e6b4a");
  circle(ctx, 86, 286, 44, "#3a8a5e");
  circle(ctx, 64, 258, 12, "rgba(255,255,255,0.14)");
  if (v) {
    for (const [x, y] of [[58, 268], [96, 238], [124, 282], [78, 300], [112, 258], [46, 296]]) {
      circle(ctx, x, y, 8, "#e5484d");
      circle(ctx, x - 3, y - 3, 2.6, "rgba(255,255,255,0.7)");
      line(ctx, x, y - 8, x + 3, y - 14, "#5d3b27", 2);
    }
  }
  // swing hanging from the tree
  line(ctx, 122, 300, 116, 356, "rgba(240,230,210,0.8)", 2.5);
  line(ctx, 140, 308, 140, 356, "rgba(240,230,210,0.8)", 2.5);
  rr(ctx, 108, 356, 42, 8, 3); ctx.fillStyle = "#8a5f43"; ctx.fill();

  // telescope (difference: brass / violet)
  const tube = v ? "#8e6cc9" : "#c9973f";
  ellipse(ctx, 180, 412, 66, 12, "rgba(0,0,0,0.35)");
  line(ctx, 180, 356, 146, 410, "#4a3a2a", 8);
  line(ctx, 180, 356, 214, 410, "#4a3a2a", 8);
  line(ctx, 180, 356, 180, 412, "#5d4630", 8);
  ctx.save(); ctx.translate(180, 330); ctx.rotate(-0.62);
  rr(ctx, -78, -17, 156, 34, 14); ctx.fillStyle = tube; ctx.fill();
  rr(ctx, -78, -17, 156, 12, 6); ctx.fillStyle = "rgba(255,255,255,0.28)"; ctx.fill();
  rr(ctx, 52, -21, 30, 42, 8); ctx.fillStyle = "#3a2f4a"; ctx.fill();
  ellipse(ctx, 82, 0, 7, 18, "#a8d8e8");
  ellipse(ctx, 82, 0, 4, 11, "#dff4ff");
  rr(ctx, -96, -8, 22, 16, 6); ctx.fillStyle = "#3a2f4a"; ctx.fill();
  for (const dx of [-40, 6, 40]) { ctx.fillStyle = "#3a2f4a"; ctx.fillRect(dx, -19, 7, 38); }
  ctx.restore();
  circle(ctx, 180, 356, 11, "#3a2f4a");
  circle(ctx, 180, 356, 5, "#ffd98a");
  // star chart on a crate
  rr(ctx, 238, 386, 44, 34, 4); ctx.fillStyle = "#7a4f35"; ctx.fill();
  rr(ctx, 234, 362, 52, 28, 3); ctx.fillStyle = "#f0e2c4"; ctx.fill();
  const rnd4 = seeded(4);
  for (let i = 0; i < 10; i++) circle(ctx, 240 + rnd4() * 42, 366 + rnd4() * 20, 1.8, "#5a4a7a");
  ctx.strokeStyle = "rgba(90,74,122,0.6)"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(244, 382); ctx.lineTo(258, 370); ctx.lineTo(274, 380); ctx.stroke();

  // tent (difference: door closed / open with lamplight)
  ellipse(ctx, 420, 420, 84, 13, "rgba(0,0,0,0.35)");
  poly(ctx, [[420, 272], [500, 414], [340, 414]], "#c96f3f");
  poly(ctx, [[420, 272], [500, 414], [420, 414]], "#b85c32");
  poly(ctx, [[420, 272], [452, 414], [388, 414]], "#d97f4a");
  line(ctx, 420, 272, 420, 250, "#5d3b27", 5);
  poly(ctx, [[420, 250], [448, 258], [420, 268]], "#e5487c");
  if (v) {
    poly(ctx, [[420, 330], [452, 414], [388, 414]], "#ffe2a8");
    glow(ctx, 420, 392, 40, "rgba(255,205,110,0.55)");
    circle(ctx, 420, 392, 9, "#fff3d0");
    poly(ctx, [[420, 330], [452, 414], [438, 414]], "#a84e28");
    poly(ctx, [[420, 330], [388, 414], [402, 414]], "#a84e28");
  } else {
    poly(ctx, [[420, 330], [452, 414], [388, 414]], "#a84e28");
    line(ctx, 420, 330, 420, 414, "#7a3c1e", 4);
  }
  // bunting to a pole
  line(ctx, 512, 414, 512, 318, "#5d3b27", 5);
  ctx.strokeStyle = "rgba(240,230,210,0.7)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(448, 292); ctx.quadraticCurveTo(482, 316, 512, 320); ctx.stroke();
  const flagColors = ["#e5487c", "#ffd166", "#6fd3e7", "#7fb069"];
  for (let i = 0; i < 4; i++) {
    const u = 0.14 + i * 0.24;
    const x = 448 + (512 - 448) * u;
    const y = 292 + (320 - 292) * u + Math.sin(u * Math.PI) * 12;
    poly(ctx, [[x - 8, y], [x + 8, y + 2], [x, y + 18]], flagColors[i]);
  }

  // bench with the owl (difference: eyes shut / open)
  rr(ctx, 282, 448, 104, 12, 5); ctx.fillStyle = "#7a4f35"; ctx.fill();
  rr(ctx, 282, 424, 104, 10, 5); ctx.fillStyle = "#8a5f43"; ctx.fill();
  rr(ctx, 292, 460, 12, 26, 3); ctx.fillStyle = "#5d3b27"; ctx.fill();
  rr(ctx, 364, 460, 12, 26, 3); ctx.fillStyle = "#5d3b27"; ctx.fill();
  ellipse(ctx, 330, 402, 26, 30, "#8a6a4a");            // owl body
  ellipse(ctx, 330, 410, 17, 20, "#c9a878");
  poly(ctx, [[308, 382], [314, 364], [324, 380]], "#8a6a4a");
  poly(ctx, [[352, 382], [346, 364], [336, 380]], "#8a6a4a");
  circle(ctx, 319, 392, 11, "#f4e9d8");
  circle(ctx, 341, 392, 11, "#f4e9d8");
  if (v) {
    circle(ctx, 319, 392, 6, "#2c2438");
    circle(ctx, 341, 392, 6, "#2c2438");
    circle(ctx, 321, 390, 2, "#ffffff");
    circle(ctx, 343, 390, 2, "#ffffff");
  } else {
    ctx.strokeStyle = "#2c2438"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(319, 390, 6, 0.3, Math.PI - 0.3); ctx.stroke();
    ctx.beginPath(); ctx.arc(341, 390, 6, 0.3, Math.PI - 0.3); ctx.stroke();
  }
  poly(ctx, [[324, 402], [336, 402], [330, 410]], "#e0a83c");
  ellipse(ctx, 306, 406, 9, 20, "#75563a", 0.35);
  ellipse(ctx, 354, 406, 9, 20, "#75563a", -0.35);
  // a mug beside the owl
  rr(ctx, 366, 430, 20, 18, 4); ctx.fillStyle = "#c65d7b"; ctx.fill();
  ctx.beginPath(); ctx.arc(389, 439, 6, -1.2, 1.2);
  ctx.strokeStyle = "#c65d7b"; ctx.lineWidth = 4; ctx.stroke();

  // firefly jar (difference: a few / a crowd)
  rr(ctx, 478, 402, 44, 56, 10);
  ctx.fillStyle = "rgba(190,230,240,0.20)"; ctx.fill();
  ctx.strokeStyle = "rgba(220,245,250,0.75)"; ctx.lineWidth = 3; ctx.stroke();
  rr(ctx, 484, 390, 32, 14, 4); ctx.fillStyle = "#8a5f43"; ctx.fill();
  const flies = v ? 16 : 4;
  const rnd5 = seeded(21);
  for (let i = 0; i < flies; i++) {
    const x = 486 + rnd5() * 28;
    const y = 410 + rnd5() * 40 + Math.sin(t * 2.4 + i * 2.1) * 3;
    glow(ctx, x, y, 13, "rgba(255,240,150,0.55)");
    circle(ctx, x, y, 3.2, "#fff6b0");
  }
  // free fireflies drifting (identical)
  const rnd6 = seeded(88);
  for (let i = 0; i < 14; i++) {
    const x = 30 + rnd6() * 500 + Math.sin(t * 0.7 + i * 1.9) * 9;
    const y = 340 + rnd6() * 130 + Math.cos(t * 0.9 + i * 2.7) * 6;
    const a = 0.35 + 0.6 * Math.abs(Math.sin(t * 1.8 + i * 2.4));
    glow(ctx, x, y, 12, `rgba(255,240,150,${0.4 * a})`);
    circle(ctx, x, y, 2.6, `rgba(255,246,176,${a})`);
  }
}

export function paintScene(ctx, levelId, variant, t) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, 560, 500);
  ctx.clip();
  if (levelId === "teahouse") paintTeahouse(ctx, variant, t);
  else if (levelId === "harbor") paintHarbor(ctx, variant, t);
  else paintObservatory(ctx, variant, t);
  ctx.restore();
}
