/* APEX CAD 9.0.0 - modul browser mandiri (Fase 1 APEX NEXUS Super-App)
   Persen jujur mesin: 93,3%. Tanpa dependensi/CDN. Jalan penuh offline.
   API: window.ApexCAD.mount(el, opts) -> {unmount(), getProject(), ...}
   opts: {sb?: supabase client, userId?: string, onSaveArchive?: fn, onHeavyJob?: fn}
   Inti geometri murni dipisah dari DOM dan diekspor untuk uji Node. */
(function (global) {
'use strict';
/* ================= INTI MURNI (tanpa DOM) ================= */
var uidC = 1;
function uid(p) { return (p || 'e') + Date.now().toString(36) + (uidC++).toString(36) + Math.floor(Math.random() * 1e4).toString(36); }
function clone(o) { return JSON.parse(JSON.stringify(o)); }
function uuid() { try { if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16); }); }
function isUuid(v) { return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(v || '')); }
/* Warna terbaca di kanvas gelap: warna terlalu gelap diangkat terang, hue dipertahankan. */
function contrastColor(hex) { var rgb = hexRgb(hex || '#e8ecf4');
  var lum = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
  if (lum >= 0.42) return hex;
  var f = lum < 0.02 ? 0 : 0.42 / Math.max(lum, 0.02);
  var out = rgb.map(function (v) { return Math.min(1, lum < 0.02 ? 0.85 : v * f + 0.12); });
  return '#' + out.map(function (v) { return Math.round(v * 255).toString(16).padStart(2, '0'); }).join(''); }
function zoomFactor(deltaY) { var d = Math.max(-120, Math.min(120, deltaY || 0));
  return Math.exp(-d * 0.0012); } /* roda: langkah kecil, tidak melompat masuk model */
/* Pas 3D: jarak kamera dari bola pembatas model + aspek layar (potret sempit ikut dihitung). */
function fit3d(entities, aspect, pitch) { var bb = bboxOf(entities || []);
  var solids = (entities || []).filter(function (e) { return e.type === 'solid'; });
  var maxZ = 0; solids.forEach(function (e) { maxZ = Math.max(maxZ, (e.z || 0) + (e.h || 0)); });
  var cx = (bb.minx + bb.maxx) / 2, cy = (bb.miny + bb.maxy) / 2, cz = maxZ / 2;
  var rad = Math.max(1.5, Math.hypot(bb.maxx - bb.minx, bb.maxy - bb.miny, maxZ) / 2);
  var vfov = 0.84, hfov = 2 * Math.atan(Math.tan(vfov / 2) * Math.max(0.3, aspect || 1));
  var dist = rad / Math.sin(Math.min(vfov, hfov) / 2) * 1.08;
  return { tx: cx, ty: cy, tz: cz, dist: Math.max(6, Math.min(220, dist)), radius: rad, bbox: bb }; }
function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
function lerp(a, b, t) { return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }; }
function ang(a, b) { return Math.atan2(b.y - a.y, b.x - a.x); }
function normAng(a) { while (a < 0) a += Math.PI * 2; while (a >= Math.PI * 2) a -= Math.PI * 2; return a; }
function ptSeg(p, a, b) { var dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy || 1e-12;
  var t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / L2));
  var q = { x: a.x + dx * t, y: a.y + dy * t }; return { d: dist(p, q), t: t, q: q }; }
function lineIntersect(p1, p2, p3, p4) { var d = (p2.x - p1.x) * (p4.y - p3.y) - (p2.y - p1.y) * (p4.x - p3.x);
  if (Math.abs(d) < 1e-12) return null;
  var t = ((p3.x - p1.x) * (p4.y - p3.y) - (p3.y - p1.y) * (p4.x - p3.x)) / d;
  var u = ((p3.x - p1.x) * (p2.y - p1.y) - (p3.y - p1.y) * (p2.x - p1.x)) / d;
  return { x: p1.x + (p2.x - p1.x) * t, y: p1.y + (p2.y - p1.y) * t, t: t, u: u }; }
function segIntersections(a, b) { var out = [], sa = entitySegments(a), sb = entitySegments(b);
  sa.forEach(function (s) { sb.forEach(function (t) { var r = lineIntersect(s[0], s[1], t[0], t[1]);
    if (r && r.t >= -1e-9 && r.t <= 1 + 1e-9 && r.u >= -1e-9 && r.u <= 1 + 1e-9) out.push({ x: r.x, y: r.y }); }); });
  if (a.type === 'circle' || b.type === 'circle') { var c = a.type === 'circle' ? a : b, o = a.type === 'circle' ? b : a;
    entitySegments(o).forEach(function (s) { circleSeg(c, s[0], s[1]).forEach(function (p) { out.push(p); }); }); }
  return out; }
function circleSeg(c, a, b) { var dx = b.x - a.x, dy = b.y - a.y, fx = a.x - c.cx, fy = a.y - c.cy;
  var A = dx * dx + dy * dy, B = 2 * (fx * dx + fy * dy), C = fx * fx + fy * fy - c.r * c.r, disc = B * B - 4 * A * C;
  if (disc < 0 || A === 0) return []; var out = [], sq = Math.sqrt(disc);
  [(-B - sq) / (2 * A), (-B + sq) / (2 * A)].forEach(function (t) { if (t >= 0 && t <= 1) out.push({ x: a.x + dx * t, y: a.y + dy * t }); });
  return out; }
function entityPoints(e) { switch (e.type) {
  case 'line': case 'dim': return [{ x: e.x1, y: e.y1 }, { x: e.x2, y: e.y2 }];
  case 'polyline': case 'spline': case 'hatch': return (e.pts || []).map(function (p) { return { x: p[0], y: p[1] }; });
  case 'circle': case 'arc': return [{ x: e.cx, y: e.cy }];
  case 'text': case 'block': return [{ x: e.x, y: e.y }];
  case 'solid': return [{ x: e.x || 0, y: e.y || 0 }, { x: (e.x || 0) + (e.w || 1), y: (e.y || 0) + (e.d || 1) }];
  default: return []; } }
function splinePoints(pts, seg) { seg = seg || 12; if (!pts || pts.length < 2) return (pts || []).slice();
  var P = pts.map(function (p) { return { x: p[0], y: p[1] }; }), out = [];
  var ext = [P[0]].concat(P, [P[P.length - 1]]);
  for (var i = 1; i < ext.length - 2; i++) for (var j = 0; j < seg; j++) { var t = j / seg, t2 = t * t, t3 = t2 * t;
    out.push({ x: 0.5 * ((2 * ext[i].x) + (-ext[i - 1].x + ext[i + 1].x) * t + (2 * ext[i - 1].x - 5 * ext[i].x + 4 * ext[i + 1].x - ext[i + 2].x) * t2 + (-ext[i - 1].x + 3 * ext[i].x - 3 * ext[i + 1].x + ext[i + 2].x) * t3),
               y: 0.5 * ((2 * ext[i].y) + (-ext[i - 1].y + ext[i + 1].y) * t + (2 * ext[i - 1].y - 5 * ext[i].y + 4 * ext[i + 1].y - ext[i + 2].y) * t2 + (-ext[i - 1].y + 3 * ext[i].y - 3 * ext[i + 1].y + ext[i + 2].y) * t3) }); }
  out.push(P[P.length - 1]); return out; }
function entitySegments(e) { var pts = [], i;
  if (e.type === 'line' || e.type === 'dim') return [[{ x: e.x1, y: e.y1 }, { x: e.x2, y: e.y2 }]];
  if (e.type === 'polyline' || e.type === 'hatch') { pts = entityPoints(e);
    var s = []; for (i = 0; i < pts.length - 1; i++) s.push([pts[i], pts[i + 1]]);
    if (e.closed && pts.length > 2) s.push([pts[pts.length - 1], pts[0]]); return s; }
  if (e.type === 'spline') { pts = splinePoints(e.pts, 8); var s2 = [];
    for (i = 0; i < pts.length - 1; i++) s2.push([pts[i], pts[i + 1]]); return s2; }
  if (e.type === 'arc') { var s3 = [], a1 = e.a1, a2 = e.a2; if (a2 < a1) a2 += Math.PI * 2;
    for (i = 0; i < 24; i++) { var t1 = a1 + (a2 - a1) * i / 24, t2 = a1 + (a2 - a1) * (i + 1) / 24;
      s3.push([{ x: e.cx + e.r * Math.cos(t1), y: e.cy + e.r * Math.sin(t1) }, { x: e.cx + e.r * Math.cos(t2), y: e.cy + e.r * Math.sin(t2) }]); } return s3; }
  if (e.type === 'solid' && e.pts) { pts = e.pts.map(function (p) { return { x: p[0], y: p[1] }; }); var s4 = [];
    for (i = 0; i < pts.length; i++) s4.push([pts[i], pts[(i + 1) % pts.length]]); return s4; }
  return []; }
function hitEntity(e, p, tol) { tol = tol || 0.15;
  if (e.type === 'circle') return Math.abs(dist(p, { x: e.cx, y: e.cy }) - e.r) <= tol;
  if (e.type === 'text' || e.type === 'block') return dist(p, { x: e.x, y: e.y }) <= Math.max(tol, (e.size || 0.4));
  if (e.type === 'solid' && !e.pts) return p.x >= e.x - tol && p.x <= e.x + (e.w || 1) + tol && p.y >= e.y - tol && p.y <= e.y + (e.d || 1) + tol;
  var segs = entitySegments(e); for (var i = 0; i < segs.length; i++) if (ptSeg(p, segs[i][0], segs[i][1]).d <= tol) return true;
  return false; }
function bboxOf(entities) { var minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9, any = false;
  (entities || []).forEach(function (e) { entityPoints(e).forEach(function (p) { any = true;
    minx = Math.min(minx, p.x); miny = Math.min(miny, p.y); maxx = Math.max(maxx, p.x); maxy = Math.max(maxy, p.y); });
    if (e.type === 'circle' || e.type === 'arc') { any = true; minx = Math.min(minx, e.cx - e.r); maxx = Math.max(maxx, e.cx + e.r);
      miny = Math.min(miny, e.cy - e.r); maxy = Math.max(maxy, e.cy + e.r); }
    if (e.type === 'solid' && e.pts) e.pts.forEach(function (p) { any = true; minx = Math.min(minx, p[0]); maxx = Math.max(maxx, p[0]); miny = Math.min(miny, p[1]); maxy = Math.max(maxy, p[1]); }); });
  return any ? { minx: minx, miny: miny, maxx: maxx, maxy: maxy } : { minx: 0, miny: 0, maxx: 10, maxy: 10 }; }
/* --- snap / ortho / polar --- */
function snapPoint(p, entities, opt) { opt = opt || {}; var tol = opt.tol || 0.25, best = null;
  function cand(q, kind) { var d = dist(p, q); if (d <= tol && (!best || d < best.d)) best = { x: q.x, y: q.y, kind: kind, d: d }; }
  (entities || []).forEach(function (e) { if (opt.skip && opt.skip[e.id]) return;
    if (e.type === 'circle' || e.type === 'arc') { cand({ x: e.cx, y: e.cy }, 'pusat');
      [0, Math.PI / 2, Math.PI, 3 * Math.PI / 2].forEach(function (a) { cand({ x: e.cx + e.r * Math.cos(a), y: e.cy + e.r * Math.sin(a) }, 'kuadran'); }); }
    entitySegments(e).forEach(function (s) { cand(s[0], 'ujung'); cand(s[1], 'ujung');
      cand({ x: (s[0].x + s[1].x) / 2, y: (s[0].y + s[1].y) / 2 }, 'tengah'); }); });
  if (opt.intersections !== false) { var list = (entities || []).filter(function (e) { return !(opt.skip && opt.skip[e.id]); });
    for (var i = 0; i < list.length && i < 60; i++) for (var j = i + 1; j < list.length && j < 60; j++)
      segIntersections(list[i], list[j]).forEach(function (q) { cand(q, 'perpotongan'); }); }
  if (best) return best;
  if (opt.grid) { var g = opt.gridSize || 0.5; var q2 = { x: Math.round(p.x / g) * g, y: Math.round(p.y / g) * g };
    if (dist(p, q2) <= tol) return { x: q2.x, y: q2.y, kind: 'grid', d: dist(p, q2) }; }
  return { x: p.x, y: p.y, kind: null, d: 0 }; }
function applyOrthoPolar(from, p, opt) { opt = opt || {}; if (!from) return p;
  if (opt.ortho) { return Math.abs(p.x - from.x) >= Math.abs(p.y - from.y) ? { x: p.x, y: from.y } : { x: from.x, y: p.y }; }
  if (opt.polar) { var step = (opt.polarDeg || 15) * Math.PI / 180, a = Math.atan2(p.y - from.y, p.x - from.x);
    var snapped = Math.round(a / step) * step;
    if (Math.abs(normAng(a - snapped + Math.PI) - Math.PI) < 0.06) { var L = dist(from, p);
      return { x: from.x + L * Math.cos(snapped), y: from.y + L * Math.sin(snapped) }; } }
  return p; }
/* --- transformasi --- */
function mapEntity(e, fn) { var c = clone(e);
  if (c.type === 'line' || c.type === 'dim') { var a = fn({ x: c.x1, y: c.y1 }), b = fn({ x: c.x2, y: c.y2 });
    c.x1 = a.x; c.y1 = a.y; c.x2 = b.x; c.y2 = b.y; }
  else if (c.pts) c.pts = c.pts.map(function (p) { var q = fn({ x: p[0], y: p[1] }); return [q.x, q.y]; });
  else if (c.type === 'circle' || c.type === 'arc') { var q2 = fn({ x: c.cx, y: c.cy }); c.cx = q2.x; c.cy = q2.y; }
  else if (c.x !== undefined) { var q3 = fn({ x: c.x, y: c.y }); c.x = q3.x; c.y = q3.y; }
  return c; }
function moveEntity(e, dx, dy) { return mapEntity(e, function (p) { return { x: p.x + dx, y: p.y + dy }; }); }
function rotateEntity(e, c, deg) { var a = deg * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a);
  var r = mapEntity(e, function (p) { var x = p.x - c.x, y = p.y - c.y;
    return { x: c.x + x * cs - y * sn, y: c.y + x * sn + y * cs }; });
  if (r.type === 'arc') { r.a1 += a; r.a2 += a; } if (r.type === 'block' || r.type === 'text') r.rot = (r.rot || 0) + deg;
  if (r.type === 'solid') r.rot = (r.rot || 0) + deg; return r; }
function mirrorEntity(e, a, b) { var dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy || 1;
  var r = mapEntity(e, function (p) { var t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / L2;
    var qx = a.x + dx * t, qy = a.y + dy * t; return { x: 2 * qx - p.x, y: 2 * qy - p.y }; });
  if (r.type === 'arc') { var base = Math.atan2(dy, dx); var na1 = 2 * base - r.a2, na2 = 2 * base - r.a1; r.a1 = na1; r.a2 = na2; }
  return r; }
function scaleEntity(e, c, f) { var r = mapEntity(e, function (p) { return { x: c.x + (p.x - c.x) * f, y: c.y + (p.y - c.y) * f }; });
  if (r.r) r.r *= Math.abs(f); if (r.size) r.size *= Math.abs(f);
  if (r.type === 'solid') { if (r.w) r.w *= Math.abs(f); if (r.d) r.d *= Math.abs(f); } return r; }
function arrayEntities(entities, opt) { opt = opt || {}; var out = [];
  if (opt.mode === 'polar') { var n = opt.count || 6, c = opt.center || { x: 0, y: 0 }, total = opt.angle || 360;
    for (var i = 1; i < n; i++) entities.forEach(function (e) { var r = rotateEntity(e, c, total * i / (total >= 360 ? n : (n - 1 || 1))); r.id = uid(); out.push(r); }); }
  else { var rows = opt.rows || 1, cols = opt.cols || 3, dx = opt.dx || 2, dy = opt.dy || 2;
    for (var r2 = 0; r2 < rows; r2++) for (var c2 = 0; c2 < cols; c2++) { if (!r2 && !c2) continue;
      entities.forEach(function (e) { var m = moveEntity(e, dx * c2, dy * r2); m.id = uid(); out.push(m); }); } }
  return out; }
/* --- edit klik: trim / extend / fillet / chamfer / offset --- */
function trimEntity(target, cutters, click) { /* potong bagian target di sisi klik, dibatasi perpotongan terdekat */
  if (target.type === 'circle') return null;
  var segs = entitySegments(target); if (!segs.length) return null;
  /* untuk garis/polyline: cari segmen terdekat klik */
  var bestI = 0, bestD = 1e18, bestT = 0;
  segs.forEach(function (s, i) { var r = ptSeg(click, s[0], s[1]); if (r.d < bestD) { bestD = r.d; bestI = i; bestT = r.t; } });
  var seg = segs[bestI], cuts = [];
  /* klik tepat di perpotongan (snap): geser titik acuan sedikit ke sisi klik mentah agar ada ruas yang dibuang */
  if (click.raw && dist(click, click.raw) > 1e-9) { var rr0 = ptSeg(click.raw, seg[0], seg[1]); bestT = rr0.t; }
  (cutters || []).forEach(function (c) { if (c.id === target.id) return;
    entitySegments(c).forEach(function (s) { var r = lineIntersect(seg[0], seg[1], s[0], s[1]);
      if (r && r.t > 1e-9 && r.t < 1 - 1e-9 && r.u >= -1e-9 && r.u <= 1 + 1e-9) cuts.push(r.t); });
    if (c.type === 'circle') circleSeg(c, seg[0], seg[1]).forEach(function (p) { cuts.push(ptSeg(p, seg[0], seg[1]).t); }); });
  if (!cuts.length) return null;
  cuts.sort(function (a, b) { return a - b; });
  var lo = 0, hi = 1;
  cuts.forEach(function (t) { if (t < bestT) lo = Math.max(lo, t); if (t > bestT) hi = Math.min(hi, t); });
  var A = lerp(seg[0], seg[1], lo), B = lerp(seg[0], seg[1], hi);
  /* bangun sisa: bagian sebelum A dan sesudah B */
  var pts = entityPoints(target), closed = !!target.closed;
  var before = [], after = [], i;
  if (target.type === 'line') { if (lo > 1e-9) before = [[target.x1, target.y1], [A.x, A.y]];
    if (hi < 1 - 1e-9) after = [[B.x, B.y], [target.x2, target.y2]]; }
  else { for (i = 0; i <= bestI; i++) before.push([pts[i].x, pts[i].y]); before.push([A.x, A.y]);
    after.push([B.x, B.y]); for (i = bestI + 1; i < pts.length; i++) after.push([pts[i].x, pts[i].y]);
    if (lo <= 1e-9) before = []; if (hi >= 1 - 1e-9 && bestI === segs.length - 1) after = []; }
  var out = [];
  [before, after].forEach(function (pp) { if (pp.length >= 2) { var e = clone(target); e.id = uid();
    if (target.type === 'line' && pp.length === 2) { e.x1 = pp[0][0]; e.y1 = pp[0][1]; e.x2 = pp[1][0]; e.y2 = pp[1][1]; }
    else { e.type = 'polyline'; e.pts = pp; e.closed = false; } out.push(e); } });
  return out.length ? out : null; }
function extendEntity(target, boundaries, click) { if (target.type !== 'line' && target.type !== 'polyline') return null;
  var pts = entityPoints(target); if (pts.length < 2) return null;
  var atStart = dist(click, pts[0]) < dist(click, pts[pts.length - 1]);
  var end = atStart ? pts[0] : pts[pts.length - 1], prev = atStart ? pts[1] : pts[pts.length - 2];
  var dir = { x: end.x - prev.x, y: end.y - prev.y }, L = Math.hypot(dir.x, dir.y) || 1; dir.x /= L; dir.y /= L;
  var far = { x: end.x + dir.x * 1e4, y: end.y + dir.y * 1e4 }, best = null;
  (boundaries || []).forEach(function (b) { if (b.id === target.id) return;
    entitySegments(b).forEach(function (s) { var r = lineIntersect(end, far, s[0], s[1]);
      if (r && r.t > 1e-9 && r.u >= -1e-9 && r.u <= 1 + 1e-9 && (!best || r.t < best.t)) best = r; });
    if (b.type === 'circle') circleSeg(b, end, far).forEach(function (p) { var t = dist(end, p) / 1e4;
      if (t > 1e-9 && (!best || t < best.t)) best = { x: p.x, y: p.y, t: t }; }); });
  if (!best) return null;
  var e = clone(target);
  if (e.type === 'line') { if (atStart) { e.x1 = best.x; e.y1 = best.y; } else { e.x2 = best.x; e.y2 = best.y; } }
  else { if (atStart) e.pts[0] = [best.x, best.y]; else e.pts[e.pts.length - 1] = [best.x, best.y]; }
  return e; }
function filletLines(l1, l2, radius) { var a = { x: l1.x1, y: l1.y1 }, b = { x: l1.x2, y: l1.y2 };
  var c = { x: l2.x1, y: l2.y1 }, d = { x: l2.x2, y: l2.y2 };
  var X = lineIntersect(a, b, c, d); if (!X) return null;
  function nearEnd(p1, p2) { return dist(X, p1) < dist(X, p2) ? { near: p1, far: p2, isFirst: true } : { near: p2, far: p1, isFirst: false }; }
  var e1 = nearEnd(a, b), e2 = nearEnd(c, d);
  var u1 = { x: e1.far.x - X.x, y: e1.far.y - X.y }, u2 = { x: e2.far.x - X.x, y: e2.far.y - X.y };
  var L1 = Math.hypot(u1.x, u1.y), L2 = Math.hypot(u2.x, u2.y); if (!L1 || !L2) return null;
  u1.x /= L1; u1.y /= L1; u2.x /= L2; u2.y /= L2;
  var cosT = Math.max(-1, Math.min(1, u1.x * u2.x + u1.y * u2.y)), theta = Math.acos(cosT);
  if (theta < 1e-6 || theta > Math.PI - 1e-6) return null;
  var tanD = radius / Math.tan(theta / 2);
  if (tanD > L1 || tanD > L2) return null;
  var T1 = { x: X.x + u1.x * tanD, y: X.y + u1.y * tanD }, T2 = { x: X.x + u2.x * tanD, y: X.y + u2.y * tanD };
  var bis = { x: u1.x + u2.x, y: u1.y + u2.y }, bl = Math.hypot(bis.x, bis.y) || 1;
  var dc = radius / Math.sin(theta / 2);
  var C = { x: X.x + bis.x / bl * dc, y: X.y + bis.y / bl * dc };
  var nl1 = clone(l1), nl2 = clone(l2);
  if (e1.isFirst) { nl1.x1 = T1.x; nl1.y1 = T1.y; } else { nl1.x2 = T1.x; nl1.y2 = T1.y; }
  if (e2.isFirst) { nl2.x1 = T2.x; nl2.y1 = T2.y; } else { nl2.x2 = T2.x; nl2.y2 = T2.y; }
  var arc = { id: uid(), type: 'arc', layer: l1.layer, color: l1.color, cx: C.x, cy: C.y, r: radius,
    a1: Math.atan2(T1.y - C.y, T1.x - C.x), a2: Math.atan2(T2.y - C.y, T2.x - C.x) };
  /* pastikan busur sisi pendek menghadap sudut */
  var sweep = normAng(arc.a2 - arc.a1);
  if (sweep > Math.PI) { var tmp = arc.a1; arc.a1 = arc.a2; arc.a2 = tmp; }
  return { lines: [nl1, nl2], arc: arc, t1: T1, t2: T2, center: C }; }
function chamferLines(l1, l2, d1, d2) { d2 = (d2 === undefined ? d1 : d2);
  var a = { x: l1.x1, y: l1.y1 }, b = { x: l1.x2, y: l1.y2 }, c = { x: l2.x1, y: l2.y1 }, d = { x: l2.x2, y: l2.y2 };
  var X = lineIntersect(a, b, c, d); if (!X) return null;
  function cut(p1, p2, dd) { var far = dist(X, p1) < dist(X, p2) ? p2 : p1, isFirst = far === p2;
    var u = { x: far.x - X.x, y: far.y - X.y }, L = Math.hypot(u.x, u.y); if (!L || dd > L) return null;
    return { p: { x: X.x + u.x / L * dd, y: X.y + u.y / L * dd }, isFirst: isFirst }; }
  var c1 = cut(a, b, d1), c2 = cut(c, d, d2); if (!c1 || !c2) return null;
  var nl1 = clone(l1), nl2 = clone(l2);
  if (c1.isFirst) { nl1.x1 = c1.p.x; nl1.y1 = c1.p.y; } else { nl1.x2 = c1.p.x; nl1.y2 = c1.p.y; }
  if (c2.isFirst) { nl2.x1 = c2.p.x; nl2.y1 = c2.p.y; } else { nl2.x2 = c2.p.x; nl2.y2 = c2.p.y; }
  var seg = { id: uid(), type: 'line', layer: l1.layer, color: l1.color, x1: c1.p.x, y1: c1.p.y, x2: c2.p.x, y2: c2.p.y };
  return { lines: [nl1, nl2], seg: seg, t1: c1.p, t2: c2.p }; }
function offsetEntity(e, d, sidePoint) { var c = clone(e); c.id = uid();
  if (e.type === 'circle' || e.type === 'arc') { var inside = sidePoint && dist(sidePoint, { x: e.cx, y: e.cy }) < e.r;
    c.r = Math.max(0.001, e.r + (inside ? -Math.abs(d) : Math.abs(d))); return c; }
  var pts = entityPoints(e); if (pts.length < 2) return null;
  var closed = !!e.closed, n = pts.length, out = [];
  function segNormal(p, q) { var dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1; return { x: -dy / L, y: dx / L }; }
  var sign = 1;
  if (sidePoint) { var s0 = ptSeg(sidePoint, pts[0], pts[1]), nr = segNormal(pts[0], pts[1]);
    sign = ((sidePoint.x - s0.q.x) * nr.x + (sidePoint.y - s0.q.y) * nr.y) >= 0 ? 1 : -1; }
  var dd = d * sign;
  for (var i = 0; i < n; i++) { var prev = pts[(i - 1 + n) % n], cur = pts[i], next = pts[(i + 1) % n];
    if (!closed && i === 0) { var n0 = segNormal(cur, next); out.push([cur.x + n0.x * dd, cur.y + n0.y * dd]); continue; }
    if (!closed && i === n - 1) { var n1 = segNormal(prev, cur); out.push([cur.x + n1.x * dd, cur.y + n1.y * dd]); continue; }
    var na = segNormal(prev, cur), nb = segNormal(cur, next);
    var pA = { x: prev.x + na.x * dd, y: prev.y + na.y * dd }, pB = { x: cur.x + na.x * dd, y: cur.y + na.y * dd };
    var pC = { x: cur.x + nb.x * dd, y: cur.y + nb.y * dd }, pD = { x: next.x + nb.x * dd, y: next.y + nb.y * dd };
    var X = lineIntersect(pA, pB, pC, pD);
    out.push(X ? [X.x, X.y] : [cur.x + (na.x + nb.x) / 2 * dd, cur.y + (na.y + nb.y) / 2 * dd]); }
  if (e.type === 'line') { c.x1 = out[0][0]; c.y1 = out[0][1]; c.x2 = out[1][0]; c.y2 = out[1][1]; }
  else { c.type = 'polyline'; c.pts = out; c.closed = closed; }
  return c; }
function hatchLines(pts, spacing, angleDeg) { spacing = spacing || 0.3; var a = (angleDeg || 45) * Math.PI / 180;
  var dir = { x: Math.cos(a), y: Math.sin(a) }, nrm = { x: -dir.y, y: dir.x };
  var P = pts.map(function (p) { return { x: p[0], y: p[1] }; });
  var vals = P.map(function (p) { return p.x * nrm.x + p.y * nrm.y; });
  var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals), out = [];
  for (var v = mn + spacing; v < mx; v += spacing) { var hits = [];
    for (var i = 0; i < P.length; i++) { var p = P[i], q = P[(i + 1) % P.length];
      var vp = p.x * nrm.x + p.y * nrm.y - v, vq = q.x * nrm.x + q.y * nrm.y - v;
      if ((vp <= 0 && vq > 0) || (vq <= 0 && vp > 0)) { var t = vp / (vp - vq);
        hits.push({ x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t }); } }
    hits.sort(function (x, y) { return (x.x * dir.x + x.y * dir.y) - (y.x * dir.x + y.y * dir.y); });
    for (var j = 0; j + 1 < hits.length; j += 2) out.push([hits[j], hits[j + 1]]); }
  return out; }
function gripsOf(e) { if (e.type === 'circle' || e.type === 'arc') return [{ x: e.cx, y: e.cy, k: 'c' },
    { x: e.cx + e.r, y: e.cy, k: 'r' }];
  return entityPoints(e).map(function (p, i) { return { x: p.x, y: p.y, k: 'p' + i }; }); }
function setGrip(e, grip, p) { var c = clone(e);
  if (grip.k === 'c') { c.cx = p.x; c.cy = p.y; }
  else if (grip.k === 'r') { c.r = Math.max(0.01, dist(p, { x: c.cx, y: c.cy })); }
  else { var i = parseInt(grip.k.slice(1), 10);
    if (c.type === 'line' || c.type === 'dim') { if (i === 0) { c.x1 = p.x; c.y1 = p.y; } else { c.x2 = p.x; c.y2 = p.y; } }
    else if (c.pts) c.pts[i] = [p.x, p.y];
    else if (c.x !== undefined) { c.x = p.x; c.y = p.y; } }
  return c; }
/* --- 3D: mesh dari entitas --- */
function hexRgb(h) { h = String(h || '#cccccc').replace('#', '');
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  var n = parseInt(h, 16); if (isNaN(n)) return [0.8, 0.8, 0.8];
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; }
function face(pts, color, tex) { return { pts: pts, color: color || '#cccccc', tex: tex || null }; }
function boxFaces(x, y, z, w, d, h, color, tex) { var x2 = x + w, y2 = y + d, z2 = z + h;
  return [face([[x,y,z2],[x2,y,z2],[x2,y2,z2],[x,y2,z2]], color),
    face([[x,y,z],[x,y2,z],[x2,y2,z],[x2,y,z]], color),
    face([[x,y,z],[x2,y,z],[x2,y,z2],[x,y,z2]], color, tex),
    face([[x2,y2,z],[x,y2,z],[x,y2,z2],[x2,y2,z2]], color),
    face([[x,y2,z],[x,y,z],[x,y,z2],[x,y2,z2]], color),
    face([[x2,y,z],[x2,y2,z],[x2,y2,z2],[x2,y,z2]], color)]; }
function cylFaces(cx, cy, z, r, h, color, seg) { seg = seg || 24; var out = [], top = [], bot = [], i, a, a2;
  for (i = 0; i < seg; i++) { a = i / seg * Math.PI * 2; a2 = (i + 1) / seg * Math.PI * 2;
    out.push(face([[cx + r * Math.cos(a), cy + r * Math.sin(a), z], [cx + r * Math.cos(a2), cy + r * Math.sin(a2), z],
      [cx + r * Math.cos(a2), cy + r * Math.sin(a2), z + h], [cx + r * Math.cos(a), cy + r * Math.sin(a), z + h]], color));
    top.push([cx + r * Math.cos(a), cy + r * Math.sin(a), z + h]); bot.push([cx + r * Math.cos(a), cy + r * Math.sin(a), z]); }
  out.push(face(top, color)); out.push(face(bot.reverse(), color)); return out; }
function extrudeFaces(pts, z, h, color) { var out = [], n = pts.length, i;
  out.push(face(pts.map(function (p) { return [p[0], p[1], z + h]; }), color));
  out.push(face(pts.map(function (p) { return [p[0], p[1], z]; }).reverse(), color));
  for (i = 0; i < n; i++) { var p = pts[i], q = pts[(i + 1) % n];
    out.push(face([[p[0], p[1], z], [q[0], q[1], z], [q[0], q[1], z + h], [p[0], p[1], z + h]], color)); }
  return out; }
/* dinding lurus dari (x1,y1) ke (x2,y2), tebal t, tinggi h, bukaan [{at: jarak dari awal, w, sill, h}] */
function wallFaces(e) { var x1 = e.x1, y1 = e.y1, x2 = e.x2, y2 = e.y2, t = e.thick || 0.15, h = e.h || 3, z = e.z || 0;
  var L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy * t / 2, ny = ux * t / 2;
  var ops = (e.openings || []).slice().sort(function (a, b) { return a.at - b.at; });
  var spans = [], cur = 0;
  ops.forEach(function (o) { if (o.at > cur) spans.push({ a: cur, b: o.at, z0: 0, z1: h });
    if ((o.sill || 0) > 0) spans.push({ a: o.at, b: o.at + o.w, z0: 0, z1: o.sill });
    var top = (o.sill || 0) + o.h; if (top < h) spans.push({ a: o.at, b: o.at + o.w, z0: top, z1: h });
    cur = Math.max(cur, o.at + o.w); });
  if (cur < L) spans.push({ a: cur, b: L, z0: 0, z1: h });
  var out = [];
  spans.forEach(function (s) { if (s.b - s.a < 1e-6 || s.z1 - s.z0 < 1e-6) return;
    var ax = x1 + ux * s.a, ay = y1 + uy * s.a, bx = x1 + ux * s.b, by = y1 + uy * s.b, z0 = z + s.z0, z1 = z + s.z1;
    var tex = e.tex || null;
    out.push(face([[ax + nx, ay + ny, z0], [bx + nx, by + ny, z0], [bx + nx, by + ny, z1], [ax + nx, ay + ny, z1]], e.color, tex));
    out.push(face([[bx - nx, by - ny, z0], [ax - nx, ay - ny, z0], [ax - nx, ay - ny, z1], [bx - nx, by - ny, z1]], e.color));
    out.push(face([[ax - nx, ay - ny, z1], [bx - nx, by - ny, z1], [bx + nx, by + ny, z1], [ax + nx, ay + ny, z1]], e.color));
    out.push(face([[ax + nx, ay + ny, z0], [ax - nx, ay - ny, z0], [ax - nx, ay - ny, z1], [ax + nx, ay + ny, z1]], e.color));
    out.push(face([[bx - nx, by - ny, z0], [bx + nx, by + ny, z0], [bx + nx, by + ny, z1], [bx - nx, by - ny, z1]], e.color)); });
  /* isian kaca/pintu pada bukaan */
  ops.forEach(function (o) { var ax = x1 + ux * o.at, ay = y1 + uy * o.at, bx = x1 + ux * (o.at + o.w), by = y1 + uy * (o.at + o.w);
    var z0 = z + (o.sill || 0), z1 = z0 + o.h, col = o.kind === 'pintu' ? '#8a5a33' : '#9fd4e8';
    out.push(face([[ax, ay, z0], [bx, by, z0], [bx, by, z1], [ax, ay, z1]], col)); });
  return out; }
function roofFaces(e) { var x = e.x, y = e.y, w = e.w, d = e.d, z = e.z || 0, h = e.h || 1.5, ov = e.overhang || 0.4;
  var x0 = x - ov, x1 = x + w + ov, y0 = y - ov, y1 = y + d + ov, col = e.color || '#b5533c', out = [];
  if (e.roofType === 'limas') { var inset = Math.min(w, d) / 2;
    var rx0 = x + inset, rx1 = x + w - inset, ry = y + d / 2;
    if (w < d) { rx0 = x + w / 2; rx1 = rx0; ry = 0; }
    var ridge = w >= d ? [[rx0, ry, z + h], [rx1, ry, z + h]] : [[x + w / 2, y + inset, z + h], [x + w / 2, y + d - inset, z + h]];
    out.push(face([[x0, y0, z], [x1, y0, z], ridge[1], ridge[0]], col));
    out.push(face([[x1, y1, z], [x0, y1, z], ridge[0], ridge[1]], col));
    out.push(face([[x0, y1, z], [x0, y0, z], ridge[0]], col));
    out.push(face([[x1, y0, z], [x1, y1, z], ridge[1]], col));
  } else { /* pelana: bubungan sejajar sumbu panjang */
    if (w >= d) { var ry2 = y + d / 2;
      out.push(face([[x0, y0, z], [x1, y0, z], [x1, ry2, z + h], [x0, ry2, z + h]], col));
      out.push(face([[x1, y1, z], [x0, y1, z], [x0, ry2, z + h], [x1, ry2, z + h]], col));
      out.push(face([[x, y, z], [x, y + d, z], [x, ry2, z + h]], e.gableColor || '#e8e0d0'));
      out.push(face([[x + w, y + d, z], [x + w, y, z], [x + w, ry2, z + h]], e.gableColor || '#e8e0d0'));
    } else { var rx = x + w / 2;
      out.push(face([[x0, y1, z], [x0, y0, z], [rx, y0, z + h], [rx, y1, z + h]], col));
      out.push(face([[x1, y0, z], [x1, y1, z], [rx, y1, z + h], [rx, y0, z + h]], col));
      out.push(face([[x, y, z], [x + w, y, z], [rx, y, z + h]], e.gableColor || '#e8e0d0'));
      out.push(face([[x + w, y + d, z], [x, y + d, z], [rx, y + d, z + h]], e.gableColor || '#e8e0d0')); } }
  return out; }
function meshFromEntities(entities) { var out = [];
  (entities || []).forEach(function (e) { if (e.hidden3d) return;
    if (e.type === 'solid') {
      if (e.shape === 'box') out = out.concat(boxFaces(e.x, e.y, e.z || 0, e.w || 1, e.d || 1, e.h || 1, e.color, e.tex));
      else if (e.shape === 'cylinder') out = out.concat(cylFaces(e.x, e.y, e.z || 0, e.r || 0.5, e.h || 1, e.color));
      else if (e.shape === 'extrude' && e.pts) out = out.concat(extrudeFaces(e.pts, e.z || 0, e.h || 1, e.color));
      else if (e.shape === 'wall') out = out.concat(wallFaces(e));
      else if (e.shape === 'roof') out = out.concat(roofFaces(e));
      else if (e.shape === 'slab') out = out.concat(boxFaces(e.x, e.y, e.z || 0, e.w, e.d, e.h || 0.15, e.color));
    } else if (e.extrudeH) { /* entitas 2D diekstrusi */
      if (e.type === 'polyline' && e.closed) out = out.concat(extrudeFaces(e.pts, 0, e.extrudeH, e.color));
      else if (e.type === 'circle') out = out.concat(cylFaces(e.cx, e.cy, 0, e.r, e.extrudeH, e.color));
      else if (e.type === 'line') out = out.concat(wallFaces({ x1: e.x1, y1: e.y1, x2: e.x2, y2: e.y2, h: e.extrudeH, thick: 0.15, color: e.color }));
    } });
  return out; }
/* boolean balok sederhana: kurang = pecah A jadi maks 6 balok; gabung = kelompok */
function boxOf(e) { return { x: e.x, y: e.y, z: e.z || 0, x2: e.x + (e.w || 1), y2: e.y + (e.d || 1), z2: (e.z || 0) + (e.h || 1) }; }
function booleanSubtractBox(a, b) { var A = boxOf(a), B = boxOf(b);
  var ix1 = Math.max(A.x, B.x), iy1 = Math.max(A.y, B.y), iz1 = Math.max(A.z, B.z);
  var ix2 = Math.min(A.x2, B.x2), iy2 = Math.min(A.y2, B.y2), iz2 = Math.min(A.z2, B.z2);
  if (ix1 >= ix2 || iy1 >= iy2 || iz1 >= iz2) return [clone(a)];
  var pieces = [];
  function add(x, y, z, x2, y2, z2) { if (x2 - x > 1e-9 && y2 - y > 1e-9 && z2 - z > 1e-9) { var c = clone(a); c.id = uid();
    c.x = x; c.y = y; c.z = z; c.w = x2 - x; c.d = y2 - y; c.h = z2 - z; pieces.push(c); } }
  add(A.x, A.y, A.z, ix1, A.y2, A.z2); add(ix2, A.y, A.z, A.x2, A.y2, A.z2);
  add(ix1, A.y, A.z, ix2, iy1, A.z2); add(ix1, iy2, A.z, ix2, A.y2, A.z2);
  add(ix1, iy1, A.z, ix2, iy2, iz1); add(ix1, iy1, iz2, ix2, iy2, A.z2);
  return pieces; }
function boxVolume(e) { var b = boxOf(e); return Math.max(0, b.x2 - b.x) * Math.max(0, b.y2 - b.y) * Math.max(0, b.z2 - b.z); }
function booleanUnionBox(a, b) { var A = boxOf(a), B = boxOf(b);
  var overlap = A.x <= B.x2 + 1e-9 && B.x <= A.x2 + 1e-9 && A.y <= B.y2 + 1e-9 && B.y <= A.y2 + 1e-9 &&
    A.z <= B.z2 + 1e-9 && B.z <= A.z2 + 1e-9;
  if (overlap) { var m = clone(a); m.id = uid(); m.boolOp = 'gabung'; m.name = 'Gabungan';
    m.x = Math.min(A.x, B.x); m.y = Math.min(A.y, B.y); m.z = Math.min(A.z, B.z);
    m.w = Math.max(A.x2, B.x2) - m.x; m.d = Math.max(A.y2, B.y2) - m.y; m.h = Math.max(A.z2, B.z2) - m.z;
    return [m]; }
  var g = uid('grp'); var ca = clone(a), cb = clone(b);
  ca.group = g; cb.group = g; ca.boolOp = 'gabung'; cb.boolOp = 'gabung'; return [ca, cb]; }
/* --- Wizard rumah 1 lantai parametrik --- */
function wizardHouse(p) { p = p || {}; var W = p.width || 8, D = p.depth || 10, H = p.wallH || 3.2, t = 0.15;
  var roofType = p.roofType || 'pelana', roofH = p.roofH || 1.8, col = p.wallColor || '#e8e0d0';
  var doorW = p.doorW || 0.9, doorH = p.doorH || 2.1, winW = p.winW || 1.2, winH = p.winH || 1.2, sill = p.sill || 0.9;
  var nWinFront = (p.windowsFront === undefined ? 2 : p.windowsFront), nWinSide = (p.windowsSide === undefined ? 2 : p.windowsSide);
  var terrace = p.terrace === undefined ? true : p.terrace, terD = p.terraceDepth || 1.8;
  var E = [];
  function add(e) { e.id = uid(); E.push(e); return e; }
  add({ type: 'solid', shape: 'slab', layer: 'Lantai', color: '#b8b0a0', x: -0.3, y: -0.3, z: -0.15, w: W + 0.6, d: D + 0.6 + (terrace ? terD : 0), h: 0.15 });
  var frontOps = [{ at: W / 2 - doorW / 2, w: doorW, sill: 0, h: doorH, kind: 'pintu' }];
  for (var i = 0; i < nWinFront; i++) { var fx = nWinFront === 1 ? W * 0.22 : (i === 0 ? W * 0.16 : W * 0.84 - winW);
    if (nWinFront > 2) fx = W * (i + 0.5) / nWinFront - winW / 2;
    if (Math.abs(fx + winW / 2 - W / 2) > (doorW + winW) / 2 + 0.2)
      frontOps.push({ at: Math.max(0.3, Math.min(W - winW - 0.3, fx)), w: winW, sill: sill, h: winH, kind: 'jendela' }); }
  var sideOps = []; for (var j = 0; j < nWinSide; j++)
    sideOps.push({ at: D * (j + 0.5) / Math.max(1, nWinSide) - winW / 2, w: winW, sill: sill, h: winH, kind: 'jendela' });
  var backOps = [{ at: W / 2 - doorW / 2, w: doorW, sill: 0, h: doorH, kind: 'pintu' }];
  if (nWinFront > 0) backOps.push({ at: W * 0.18, w: winW, sill: sill, h: winH, kind: 'jendela' });
  add({ type: 'solid', shape: 'wall', layer: 'Dinding', color: col, x1: 0, y1: 0, x2: W, y2: 0, h: H, thick: t, openings: frontOps, name: 'Dinding depan' });
  add({ type: 'solid', shape: 'wall', layer: 'Dinding', color: col, x1: W, y1: D, x2: 0, y2: D, h: H, thick: t, openings: backOps, name: 'Dinding belakang' });
  add({ type: 'solid', shape: 'wall', layer: 'Dinding', color: col, x1: 0, y1: D, x2: 0, y2: 0, h: H, thick: t, openings: sideOps, name: 'Dinding kiri' });
  add({ type: 'solid', shape: 'wall', layer: 'Dinding', color: col, x1: W, y1: 0, x2: W, y2: D, h: H, thick: t, openings: clone(sideOps), name: 'Dinding kanan' });
  /* sekat dalam sederhana */
  add({ type: 'solid', shape: 'wall', layer: 'Dinding', color: col, x1: W * 0.55, y1: D * 0.45, x2: W * 0.55, y2: D, h: H, thick: 0.1,
    openings: [{ at: 0.6, w: 0.8, sill: 0, h: 2.1, kind: 'pintu' }], name: 'Sekat kamar' });
  add({ type: 'solid', shape: 'wall', layer: 'Dinding', color: col, x1: 0, y1: D * 0.45, x2: W * 0.55, y2: D * 0.45, h: H, thick: 0.1,
    openings: [{ at: W * 0.3, w: 0.8, sill: 0, h: 2.1, kind: 'pintu' }], name: 'Sekat ruang' });
  add({ type: 'solid', shape: 'roof', layer: 'Atap', color: p.roofColor || '#b5533c', gableColor: col,
    x: 0, y: 0, w: W, d: D, z: H, h: roofH, roofType: roofType, overhang: 0.5 });
  if (terrace) { add({ type: 'solid', shape: 'slab', layer: 'Teras', color: '#c9c0ae', x: W * 0.15, y: -terD, z: 0, w: W * 0.7, d: terD, h: 0.12 });
    [W * 0.18, W * 0.82].forEach(function (cx) { add({ type: 'solid', shape: 'cylinder', layer: 'Teras', color: '#ddd5c4',
      x: cx, y: -terD + 0.25, z: 0.12, r: 0.09, h: H - 0.35 }); });
    add({ type: 'solid', shape: 'slab', layer: 'Teras', color: p.roofColor || '#b5533c', x: W * 0.12, y: -terD - 0.2, z: H - 0.25, w: W * 0.76, d: terD + 0.35, h: 0.1 }); }
  /* denah 2D yang bisa dilanjutkan manual */
  add({ type: 'polyline', layer: 'Denah', color: '#22d3ee', closed: true, pts: [[0, 0], [W, 0], [W, D], [0, D]] });
  add({ type: 'dim', layer: 'Dimensi', color: '#ff7a6b', x1: 0, y1: -1.2, x2: W, y2: -1.2 });
  add({ type: 'dim', layer: 'Dimensi', color: '#ff7a6b', x1: W + 1.2, y1: 0, x2: W + 1.2, y2: D });
  add({ type: 'text', layer: 'Teks', color: '#f5f7fa', x: W / 2 - 1.6, y: D / 2, text: 'RUMAH 1 LANTAI ' + W + 'x' + D + ' m', size: 0.35 });
  return E; }
/* --- Foto 4 sisi: deteksi bukaan dari kontras (murni, terima {width,height,data}) --- */
function detectOpenings(img, opt) { opt = opt || {}; var w = img.width, h = img.height, data = img.data;
  var gw = opt.gridW || 80, gh = Math.max(10, Math.round(gw * h / w));
  var lum = new Float32Array(gw * gh), i, x, y;
  for (y = 0; y < gh; y++) for (x = 0; x < gw; x++) { var sx = Math.floor(x / gw * w), sy = Math.floor(y / gh * h);
    var k = (sy * w + sx) * 4; lum[y * gw + x] = (0.299 * data[k] + 0.587 * data[k + 1] + 0.114 * data[k + 2]) / 255; }
  var sorted = Array.prototype.slice.call(lum).sort(function (a, b) { return a - b; });
  var median = sorted[Math.floor(sorted.length / 2)] || 0.5;
  var thr = Math.max(0.08, median - (opt.contrast || 0.22));
  var dark = new Uint8Array(gw * gh);
  for (i = 0; i < lum.length; i++) dark[i] = lum[i] < thr ? 1 : 0;
  var seen = new Uint8Array(gw * gh), blobs = [];
  for (i = 0; i < dark.length; i++) { if (!dark[i] || seen[i]) continue;
    var stack = [i], minx = gw, maxx = 0, miny = gh, maxy = 0, cnt = 0; seen[i] = 1;
    while (stack.length) { var cur = stack.pop(), cx = cur % gw, cy = Math.floor(cur / gw); cnt++;
      minx = Math.min(minx, cx); maxx = Math.max(maxx, cx); miny = Math.min(miny, cy); maxy = Math.max(maxy, cy);
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(function (dd) { var nx2 = cx + dd[0], ny2 = cy + dd[1];
        if (nx2 < 0 || ny2 < 0 || nx2 >= gw || ny2 >= gh) return; var ni = ny2 * gw + nx2;
        if (dark[ni] && !seen[ni]) { seen[ni] = 1; stack.push(ni); } }); }
    var bw = (maxx - minx + 1) / gw, bh = (maxy - miny + 1) / gh, area = cnt / (gw * gh);
    var fill = cnt / ((maxx - minx + 1) * (maxy - miny + 1));
    if (bw > 0.03 && bw < 0.45 && bh > 0.08 && bh < 0.95 && area > 0.004 && fill > 0.45 &&
        !(minx === 0 && maxx === gw - 1) && maxy < gh - 1 || (bw > 0.03 && bw < 0.3 && bh > 0.35 && maxy >= gh - 2 && fill > 0.5))
      blobs.push({ x: minx / gw, y: miny / gh, w: bw, h: bh, area: area }); }
  blobs.sort(function (a, b) { return b.area - a.area; });
  return blobs.slice(0, opt.max || 8).map(function (b) {
    var isDoor = (b.y + b.h) > 0.92 && b.h > 0.4;
    return { x: b.x, y: b.y, w: b.w, h: b.h, kind: isDoor ? 'pintu' : 'jendela', accept: true }; }); }
/* bukaan ternormalisasi foto -> bukaan dinding (meter) */
function openingsToWall(ops, wallLen, wallH) { return (ops || []).filter(function (o) { return o.accept !== false; })
  .map(function (o) { var sill = Math.max(0, (1 - (o.y + o.h)) * wallH);
    return { at: Math.max(0.05, o.x * wallLen), w: Math.max(0.3, o.w * wallLen),
      sill: o.kind === 'pintu' ? 0 : sill, h: Math.max(0.4, o.h * wallH), kind: o.kind || 'jendela' }; })
  .filter(function (o) { return o.at + o.w < wallLen; }); }
function fotoToModel(p) { p = p || {}; var W = p.width || 8, H = p.wallH || 3.2;
  var D = p.depth || Math.max(4, W * 0.9), col = '#e2d9c8', E = [];
  function add(e) { e.id = uid(); E.push(e); return e; }
  var sides = p.sides || {}; /* {depan:{tex,openings}, belakang, kiri, kanan} */
  add({ type: 'solid', shape: 'slab', layer: 'Lantai', color: '#b8b0a0', x: -0.3, y: -0.3, z: -0.15, w: W + 0.6, d: D + 0.6, h: 0.15 });
  function wall(name, x1, y1, x2, y2, len, side) { var s = sides[side] || {};
    add({ type: 'solid', shape: 'wall', layer: 'Dinding', color: col, x1: x1, y1: y1, x2: x2, y2: y2, h: H, thick: 0.15,
      openings: openingsToWall(s.openings, len, H), tex: s.tex || null, name: name }); }
  wall('Dinding depan (foto)', 0, 0, W, 0, W, 'depan');
  wall('Dinding belakang (foto)', W, D, 0, D, W, 'belakang');
  wall('Dinding kiri (foto)', 0, D, 0, 0, D, 'kiri');
  wall('Dinding kanan (foto)', W, 0, W, D, D, 'kanan');
  add({ type: 'solid', shape: 'roof', layer: 'Atap', color: p.roofColor || '#b5533c', gableColor: col,
    x: 0, y: 0, w: W, d: D, z: H, h: p.roofH || 1.8, roofType: p.roofType || 'pelana', overhang: 0.5 });
  add({ type: 'polyline', layer: 'Denah', color: '#22d3ee', closed: true, pts: [[0, 0], [W, 0], [W, D], [0, D]] });
  add({ type: 'text', layer: 'Teks', color: '#f5f7fa', x: 0.3, y: D + 0.6, text: 'HASIL FOTO 4 SISI ' + W + 'x' + D.toFixed(1) + ' m', size: 0.35 });
  return E; }
/* --- ekspor / impor --- */
function fnum(n) { return (Math.round(n * 10000) / 10000).toString(); }
function exportDXF(project) { var E = project.entities || [], L = [];
  function pair(c, v) { L.push(c); L.push(v); }
  pair(0, 'SECTION'); pair(2, 'HEADER'); pair(9, '$ACADVER'); pair(1, 'AC1015'); pair(0, 'ENDSEC');
  pair(0, 'SECTION'); pair(2, 'TABLES'); pair(0, 'TABLE'); pair(2, 'LAYER');
  (project.layers || []).forEach(function (ly) { pair(0, 'LAYER'); pair(2, ly.name); pair(70, 0); pair(62, 7); pair(6, 'Continuous'); });
  pair(0, 'ENDTAB'); pair(0, 'ENDSEC');
  pair(0, 'SECTION'); pair(2, 'ENTITIES');
  E.forEach(function (e) { var ly = e.layer || '0';
    if (e.type === 'line') { pair(0, 'LINE'); pair(8, ly); pair(10, fnum(e.x1)); pair(20, fnum(e.y1)); pair(30, 0);
      pair(11, fnum(e.x2)); pair(21, fnum(e.y2)); pair(31, 0); }
    else if (e.type === 'circle') { pair(0, 'CIRCLE'); pair(8, ly); pair(10, fnum(e.cx)); pair(20, fnum(e.cy)); pair(30, 0); pair(40, fnum(e.r)); }
    else if (e.type === 'arc') { pair(0, 'ARC'); pair(8, ly); pair(10, fnum(e.cx)); pair(20, fnum(e.cy)); pair(30, 0);
      pair(40, fnum(e.r)); pair(50, fnum(e.a1 * 180 / Math.PI)); pair(51, fnum(e.a2 * 180 / Math.PI)); }
    else if (e.type === 'polyline' || e.type === 'spline' || e.type === 'hatch') {
      var pts = e.type === 'spline' ? splinePoints(e.pts, 6).map(function (p) { return [p.x, p.y]; }) : e.pts;
      pair(0, 'LWPOLYLINE'); pair(8, ly); pair(90, pts.length); pair(70, e.closed ? 1 : 0);
      pts.forEach(function (p) { pair(10, fnum(p[0])); pair(20, fnum(p[1])); }); }
    else if (e.type === 'text') { pair(0, 'TEXT'); pair(8, ly); pair(10, fnum(e.x)); pair(20, fnum(e.y)); pair(30, 0);
      pair(40, fnum(e.size || 0.3)); pair(1, String(e.text || '').replace(/[\n\r]/g, ' ')); }
    else if (e.type === 'dim') { pair(0, 'LINE'); pair(8, ly); pair(10, fnum(e.x1)); pair(20, fnum(e.y1)); pair(30, 0);
      pair(11, fnum(e.x2)); pair(21, fnum(e.y2)); pair(31, 0);
      pair(0, 'TEXT'); pair(8, ly); pair(10, fnum((e.x1 + e.x2) / 2)); pair(20, fnum((e.y1 + e.y2) / 2)); pair(30, 0);
      pair(40, 0.25); pair(1, dist({ x: e.x1, y: e.y1 }, { x: e.x2, y: e.y2 }).toFixed(2) + ' m'); }
    else if (e.type === 'block') { pair(0, 'INSERT'); pair(8, ly); pair(2, e.name); pair(10, fnum(e.x)); pair(20, fnum(e.y)); pair(30, 0);
      pair(41, fnum(e.scale || 1)); pair(42, fnum(e.scale || 1)); pair(50, fnum(e.rot || 0)); }
    else if (e.type === 'solid') { var bb = bboxOf([e]);
      pair(0, 'LWPOLYLINE'); pair(8, ly); pair(90, 4); pair(70, 1);
      [[bb.minx, bb.miny], [bb.maxx, bb.miny], [bb.maxx, bb.maxy], [bb.minx, bb.maxy]].forEach(function (p) { pair(10, fnum(p[0])); pair(20, fnum(p[1])); }); }
  });
  pair(0, 'ENDSEC'); pair(0, 'EOF'); return L.join('\n') + '\n'; }
function importDXF(text) { var lines = String(text).split(/\r?\n/), pairs = [], i;
  for (i = 0; i + 1 < lines.length; i += 2) pairs.push([lines[i].trim(), lines[i + 1]]);
  var entities = [], cur = null;
  function flush() { if (!cur) return; var e = null, g = cur.g;
    if (cur.type === 'LINE') e = { type: 'line', x1: +g[10] || 0, y1: +g[20] || 0, x2: +g[11] || 0, y2: +g[21] || 0 };
    else if (cur.type === 'CIRCLE') e = { type: 'circle', cx: +g[10] || 0, cy: +g[20] || 0, r: +g[40] || 1 };
    else if (cur.type === 'ARC') e = { type: 'arc', cx: +g[10] || 0, cy: +g[20] || 0, r: +g[40] || 1,
      a1: (+g[50] || 0) * Math.PI / 180, a2: (+g[51] || 0) * Math.PI / 180 };
    else if (cur.type === 'TEXT' || cur.type === 'MTEXT') e = { type: 'text', x: +g[10] || 0, y: +g[20] || 0,
      size: +g[40] || 0.3, text: g[1] || '' };
    else if (cur.type === 'LWPOLYLINE') e = { type: 'polyline', pts: cur.pts, closed: (parseInt(g[70], 10) & 1) === 1 };
    else if (cur.type === 'INSERT') e = { type: 'block', name: g[2] || 'block', x: +g[10] || 0, y: +g[20] || 0, scale: +g[41] || 1, rot: +g[50] || 0 };
    if (e) { e.id = uid(); e.layer = g[8] || '0'; e.color = '#e8ecf4'; entities.push(e); }
    cur = null; }
  pairs.forEach(function (pr) { var code = pr[0], val = pr[1];
    if (code === '0') { flush();
      if (['LINE', 'CIRCLE', 'ARC', 'TEXT', 'MTEXT', 'LWPOLYLINE', 'INSERT'].indexOf(val.trim()) >= 0)
        cur = { type: val.trim(), g: {}, pts: [], pendingX: null };
      return; }
    if (!cur) return;
    if (cur.type === 'LWPOLYLINE' && code === '10') { cur.pendingX = parseFloat(val); return; }
    if (cur.type === 'LWPOLYLINE' && code === '20' && cur.pendingX !== null) { cur.pts.push([cur.pendingX, parseFloat(val)]); cur.pendingX = null; return; }
    if (!(code in cur.g)) cur.g[code] = val; });
  flush(); return entities; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function exportSVG(project) { var E = project.entities || [], bb = bboxOf(E);
  var pad = 1, W = Math.max(1, bb.maxx - bb.minx + pad * 2), H = Math.max(1, bb.maxy - bb.miny + pad * 2);
  var sc = 80, out = ['<svg xmlns="http://www.w3.org/2000/svg" width="' + Math.round(W * sc) + '" height="' + Math.round(H * sc) +
    '" viewBox="' + (bb.minx - pad) + ' ' + (-(bb.maxy + pad)) + ' ' + W + ' ' + H + '">',
    '<rect x="' + (bb.minx - pad) + '" y="' + (-(bb.maxy + pad)) + '" width="' + W + '" height="' + H + '" fill="white"/>',
    '<g transform="scale(1,-1)" stroke-linecap="round">'];
  E.forEach(function (e) { var col = e.color || '#222', sw = 0.03;
    if (e.type === 'line') out.push('<line x1="' + e.x1 + '" y1="' + e.y1 + '" x2="' + e.x2 + '" y2="' + e.y2 + '" stroke="' + col + '" stroke-width="' + sw + '"/>');
    else if (e.type === 'circle') out.push('<circle cx="' + e.cx + '" cy="' + e.cy + '" r="' + e.r + '" fill="none" stroke="' + col + '" stroke-width="' + sw + '"/>');
    else if (e.type === 'arc') { var s = entitySegments(e); var d = s.map(function (sg, i) { return (i ? 'L' : 'M') + sg[0].x.toFixed(3) + ' ' + sg[0].y.toFixed(3); }).join(' ') +
        ' L' + s[s.length - 1][1].x.toFixed(3) + ' ' + s[s.length - 1][1].y.toFixed(3);
      out.push('<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + sw + '"/>'); }
    else if (e.type === 'polyline' || e.type === 'spline' || e.type === 'hatch') {
      var pts = e.type === 'spline' ? splinePoints(e.pts, 8).map(function (p) { return [p.x, p.y]; }) : e.pts;
      out.push('<' + (e.closed ? 'polygon' : 'polyline') + ' points="' + pts.map(function (p) { return p[0].toFixed(3) + ',' + p[1].toFixed(3); }).join(' ') +
        '" fill="' + (e.type === 'hatch' ? col + '" fill-opacity="0.25' : 'none') + '" stroke="' + col + '" stroke-width="' + sw + '"/>');
      if (e.type === 'hatch') hatchLines(e.pts, e.spacing || 0.3, e.angle || 45).forEach(function (sg) {
        out.push('<line x1="' + sg[0].x.toFixed(3) + '" y1="' + sg[0].y.toFixed(3) + '" x2="' + sg[1].x.toFixed(3) + '" y2="' + sg[1].y.toFixed(3) + '" stroke="' + col + '" stroke-width="0.015"/>'); }); }
    else if (e.type === 'text') out.push('<text x="' + e.x + '" y="' + (-e.y) + '" font-size="' + (e.size || 0.3) + '" fill="' + col +
      '" transform="scale(1,-1) translate(0 ' + (-2 * e.y) + ')" font-family="sans-serif">' + esc(e.text || '') + '</text>');
    else if (e.type === 'dim') { out.push('<line x1="' + e.x1 + '" y1="' + e.y1 + '" x2="' + e.x2 + '" y2="' + e.y2 + '" stroke="' + col + '" stroke-width="0.02"/>');
      out.push('<text x="' + ((e.x1 + e.x2) / 2) + '" y="' + (-(e.y1 + e.y2) / 2) + '" font-size="0.25" fill="' + col +
        '" transform="scale(1,-1) translate(0 ' + (-(e.y1 + e.y2)) + ')" text-anchor="middle" font-family="sans-serif">' +
        dist({ x: e.x1, y: e.y1 }, { x: e.x2, y: e.y2 }).toFixed(2) + ' m</text>'); }
    else if (e.type === 'solid') { var b2 = bboxOf([e]);
      out.push('<rect x="' + b2.minx + '" y="' + b2.miny + '" width="' + (b2.maxx - b2.minx) + '" height="' + (b2.maxy - b2.miny) +
        '" fill="' + col + '" fill-opacity="0.35" stroke="' + col + '" stroke-width="' + sw + '"/>'); }
    else if (e.type === 'block') out.push('<circle cx="' + e.x + '" cy="' + e.y + '" r="0.15" fill="none" stroke="' + col + '" stroke-width="' + sw + '"/>');
  });
  out.push('</g></svg>'); return out.join('\n'); }
function exportIFC(project) { var id = 1, L = [];
  function E(s) { L.push('#' + (id++) + '=' + s + ';'); return id - 1; }
  L.push('ISO-10303-21;', 'HEADER;', "FILE_DESCRIPTION(('APEX CAD IFC dasar'),'2;1');",
    "FILE_NAME('" + esc(project.name || 'apex') + ".ifc','" + new Date().toISOString() + "',('APEX CAD'),('APEX NEXUS'),'APEX CAD 9.0.0','','');",
    "FILE_SCHEMA(('IFC4'));", 'ENDSEC;', 'DATA;');
  var org = E("IFCORGANIZATION($,'APEX NEXUS',$,$,$)"), app = E("IFCAPPLICATION(#" + org + ",'9.0.0','APEX CAD','APEXCAD')");
  var len = E('IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)'), angU = E('IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.)');
  var units = E('IFCUNITASSIGNMENT((#' + len + ',#' + angU + '))');
  var pt0 = E('IFCCARTESIANPOINT((0.,0.,0.))'), ax = E('IFCAXIS2PLACEMENT3D(#' + pt0 + ',$,$)');
  var ctx = E("IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.0E-5,#" + ax + ',$)');
  var proj = E("IFCPROJECT('" + uid('ifc').slice(0, 22) + "',$, '" + esc(project.name || 'Proyek APEX CAD') + "',$,$,$,$,(#" + ctx + '),#' + units + ')');
  var sitePl = E('IFCLOCALPLACEMENT($,#' + ax + ')');
  var site = E("IFCSITE('" + uid('s').slice(0, 22) + "',$,'Tapak',$,$,#" + sitePl + ',$,$,.ELEMENT.,$,$,$,$,$)');
  var bld = E("IFCBUILDING('" + uid('b').slice(0, 22) + "',$,'Bangunan',$,$,#" + sitePl + ',$,$,.ELEMENT.,$,$,$)');
  var storey = E("IFCBUILDINGSTOREY('" + uid('st').slice(0, 22) + "',$,'Lantai 1',$,$,#" + sitePl + ',$,$,.ELEMENT.,0.)');
  E('IFCRELAGGREGATES($,$,$,$,#' + proj + ',(#' + site + '))');
  E('IFCRELAGGREGATES($,$,$,$,#' + site + ',(#' + bld + '))');
  E('IFCRELAGGREGATES($,$,$,$,#' + bld + ',(#' + storey + '))');
  var contained = [];
  function boxRep(x, y, z, w, d, h) { var p = E('IFCCARTESIANPOINT((' + fnum(x) + ',' + fnum(y) + ',' + fnum(z) + '))');
    var a2 = E('IFCAXIS2PLACEMENT3D(#' + p + ',$,$)');
    var profPt = E('IFCCARTESIANPOINT((0.,0.))'), profAx = E('IFCAXIS2PLACEMENT2D(#' + profPt + ',$)');
    var prof = E('IFCRECTANGLEPROFILEDEF(.AREA.,$,#' + profAx + ',' + fnum(Math.max(w, 0.01)) + ',' + fnum(Math.max(d, 0.01)) + ')');
    var dirZ = E('IFCDIRECTION((0.,0.,1.))');
    var solid = E('IFCEXTRUDEDAREASOLID(#' + prof + ',#' + a2 + ',#' + dirZ + ',' + fnum(Math.max(h, 0.01)) + ')');
    var rep = E("IFCSHAPEREPRESENTATION(#" + ctx + ",'Body','SweptSolid',(#" + solid + '))');
    return E('IFCPRODUCTDEFINITIONSHAPE($,$,(#' + rep + '))'); }
  (project.entities || []).forEach(function (e) { if (e.type !== 'solid') return;
    var name = esc(e.name || e.shape), shapeId = null, cls = 'IFCBUILDINGELEMENTPROXY';
    if (e.shape === 'wall') { cls = 'IFCWALL'; var L2 = Math.hypot(e.x2 - e.x1, e.y2 - e.y1);
      shapeId = boxRep(Math.min(e.x1, e.x2), Math.min(e.y1, e.y2), e.z || 0,
        Math.max(Math.abs(e.x2 - e.x1), e.thick || 0.15), Math.max(Math.abs(e.y2 - e.y1), e.thick || 0.15), e.h || 3);
      name = name || 'Dinding'; void L2; }
    else if (e.shape === 'roof') { cls = 'IFCROOF'; shapeId = boxRep(e.x, e.y, e.z || 0, e.w, e.d, e.h || 1.5); }
    else if (e.shape === 'slab') { cls = 'IFCSLAB'; shapeId = boxRep(e.x, e.y, e.z || 0, e.w, e.d, e.h || 0.15); }
    else if (e.shape === 'box' || e.shape === 'extrude') { var bb = bboxOf([e]);
      shapeId = boxRep(bb.minx, bb.miny, e.z || 0, bb.maxx - bb.minx, bb.maxy - bb.miny, e.h || 1); }
    else if (e.shape === 'cylinder') { cls = 'IFCCOLUMN'; shapeId = boxRep(e.x - e.r, e.y - e.r, e.z || 0, e.r * 2, e.r * 2, e.h || 1); }
    if (!shapeId) return;
    var el = E(cls + "('" + uid('e').slice(0, 22) + "',$,'" + name + "',$,$,#" + sitePl + ',#' + shapeId + ',$)');
    contained.push(el);
    (e.openings || []).forEach(function (o) { var opRep = boxRep((e.x1 || 0), (e.y1 || 0), o.sill || 0, o.w, e.thick || 0.15, o.h);
      var op = E("IFCOPENINGELEMENT('" + uid('o').slice(0, 22) + "',$,'Bukaan " + (o.kind || '') + "',$,$,#" + sitePl + ',#' + opRep + ',$)');
      E('IFCRELVOIDSELEMENT($,$,$,$,#' + el + ',#' + op + ')'); }); });
  if (contained.length) E('IFCRELCONTAINEDINSPATIALSTRUCTURE($,$,$,$,(' +
    contained.map(function (c) { return '#' + c; }).join(',') + '),#' + storey + ')');
  L.push('ENDSEC;', 'END-ISO-10303-21;'); return L.join('\n') + '\n'; }
function exportSTL(project) { var faces = meshFromEntities(project.entities || []), L = ['solid apex-cad'];
  faces.forEach(function (f) { for (var i = 1; i + 1 < f.pts.length; i++) {
    var a = f.pts[0], b = f.pts[i], c = f.pts[i + 1];
    var u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    var n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    var ln = Math.hypot(n[0], n[1], n[2]) || 1;
    L.push(' facet normal ' + n.map(function (x) { return (x / ln).toFixed(6); }).join(' '), '  outer loop');
    [a, b, c].forEach(function (p) { L.push('   vertex ' + p.map(function (x) { return (+x).toFixed(6); }).join(' ')); });
    L.push('  endloop', ' endfacet'); } });
  L.push('endsolid apex-cad'); return L.join('\n') + '\n'; }
function exportGLB(project) { var faces = meshFromEntities(project.entities || []);
  var pos = [], col = [], idx = [], vi = 0, mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
  faces.forEach(function (f) { var rgb = hexRgb(f.color);
    for (var i = 1; i + 1 < f.pts.length; i++) [f.pts[0], f.pts[i], f.pts[i + 1]].forEach(function (p) {
      pos.push(p[0], p[2], -p[1]); col.push(rgb[0], rgb[1], rgb[2]);
      for (var k = 0; k < 3; k++) { var vv = [p[0], p[2], -p[1]][k];
        mn[k] = Math.min(mn[k], vv); mx[k] = Math.max(mx[k], vv); }
      idx.push(vi++); }); });
  if (!vi) { pos = [0, 0, 0, 1, 0, 0, 0, 1, 0]; col = [1, 1, 1, 1, 1, 1, 1, 1, 1]; idx = [0, 1, 2]; vi = 3; mn = [0, 0, 0]; mx = [1, 1, 0]; }
  var binLen = pos.length * 4 + col.length * 4 + idx.length * 4;
  var bin = new ArrayBuffer(binLen), dv = new DataView(bin), off = 0;
  pos.forEach(function (v) { dv.setFloat32(off, v, true); off += 4; });
  var colOff = off; col.forEach(function (v) { dv.setFloat32(off, v, true); off += 4; });
  var idxOff = off; idx.forEach(function (v) { dv.setUint32(off, v, true); off += 4; });
  var gltf = { asset: { version: '2.0', generator: 'APEX CAD' }, scene: 0, scenes: [{ nodes: [0] }],
    nodes: [{ mesh: 0, name: project.name || 'APEX CAD' }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0, COLOR_0: 1 }, indices: 2, material: 0 }] }],
    materials: [{ pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 1], metallicFactor: 0, roughnessFactor: 0.9 },
      doubleSided: true }],
    accessors: [
      { bufferView: 0, componentType: 5126, count: vi, type: 'VEC3', min: mn, max: mx },
      { bufferView: 1, componentType: 5126, count: vi, type: 'VEC3' },
      { bufferView: 2, componentType: 5125, count: idx.length, type: 'SCALAR' }],
    bufferViews: [
      { buffer: 0, byteOffset: 0, byteLength: pos.length * 4 },
      { buffer: 0, byteOffset: colOff, byteLength: col.length * 4 },
      { buffer: 0, byteOffset: idxOff, byteLength: idx.length * 4 }],
    buffers: [{ byteLength: binLen }] };
  var json = JSON.stringify(gltf); while (json.length % 4) json += ' ';
  var total = 12 + 8 + json.length + 8 + binLen;
  var out = new ArrayBuffer(total), od = new DataView(out), u8 = new Uint8Array(out);
  od.setUint32(0, 0x46546C67, true); od.setUint32(4, 2, true); od.setUint32(8, total, true);
  od.setUint32(12, json.length, true); od.setUint32(16, 0x4E4F534A, true);
  for (var i = 0; i < json.length; i++) u8[20 + i] = json.charCodeAt(i);
  var bo = 20 + json.length; od.setUint32(bo, binLen, true); od.setUint32(bo + 4, 0x004E4942, true);
  u8.set(new Uint8Array(bin), bo + 8); return out; }
function exportPDF(project) { /* PDF 1 halaman berisi gambar vektor denah */
  var E = (project.entities || []).filter(function (e) { return e.type !== 'solid'; });
  var bb = bboxOf(E.length ? E : project.entities), pad = 1;
  var W = Math.max(1, bb.maxx - bb.minx + pad * 2), H = Math.max(1, bb.maxy - bb.miny + pad * 2);
  var pw = 842, ph = 595, sc = Math.min((pw - 40) / W, (ph - 40) / H);
  function X(x) { return (20 + (x - bb.minx + pad) * sc).toFixed(2); }
  function Y(y) { return (ph - 20 - (y - bb.miny + pad) * sc).toFixed(2); }
  var c = ['1 1 1 rg 0 0 ' + pw + ' ' + ph + ' re f', '0.8 w'];
  E.forEach(function (e) { var rgb = hexRgb(e.color || '#222222');
    c.push(rgb.map(function (v) { return v.toFixed(3); }).join(' ') + ' RG ' + rgb.map(function (v) { return v.toFixed(3); }).join(' ') + ' rg');
    if (e.type === 'line' || e.type === 'dim') c.push(X(e.x1) + ' ' + Y(e.y1) + ' m ' + X(e.x2) + ' ' + Y(e.y2) + ' l S');
    else if (e.type === 'circle' || e.type === 'arc') { var segs = entitySegments(e.type === 'circle' ?
      { type: 'arc', cx: e.cx, cy: e.cy, r: e.r, a1: 0, a2: Math.PI * 2 } : e);
      segs.forEach(function (s, i) { c.push((i ? '' : X(s[0].x) + ' ' + Y(s[0].y) + ' m ') + X(s[1].x) + ' ' + Y(s[1].y) + ' l'); }); c.push('S'); }
    else if (e.pts) { var pts = e.type === 'spline' ? splinePoints(e.pts, 6).map(function (p) { return [p.x, p.y]; }) : e.pts;
      pts.forEach(function (p, i) { c.push(X(p[0]) + ' ' + Y(p[1]) + (i ? ' l' : ' m')); });
      c.push(e.closed ? 'h S' : 'S'); }
    else if (e.type === 'text') c.push('BT /F1 ' + Math.max(6, (e.size || 0.3) * sc).toFixed(1) + ' Tf ' + X(e.x) + ' ' + Y(e.y) +
      ' Td (' + String(e.text || '').replace(/[()\\]/g, '') + ') Tj ET');
    if (e.type === 'dim') c.push('BT /F1 9 Tf ' + X((e.x1 + e.x2) / 2) + ' ' + Y((e.y1 + e.y2) / 2) + ' Td (' +
      dist({ x: e.x1, y: e.y1 }, { x: e.x2, y: e.y2 }).toFixed(2) + ' m) Tj ET'); });
  var stream = c.join('\n'), objs = [];
  objs.push('<< /Type /Catalog /Pages 2 0 R >>');
  objs.push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw + ' ' + ph + '] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>');
  objs.push('<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream');
  objs.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  var pdf = '%PDF-1.4\n', offsets = [];
  objs.forEach(function (o, i) { offsets.push(pdf.length); pdf += (i + 1) + ' 0 obj\n' + o + '\nendobj\n'; });
  var xref = pdf.length;
  pdf += 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n';
  offsets.forEach(function (o) { pdf += String(o).padStart(10, '0') + ' 00000 n \n'; });
  pdf += 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF';
  return pdf; }
/* --- block bawaan + proyek awal --- */
var BUILTIN_BLOCKS = {
  'Pintu 90': [{ type: 'line', x1: 0, y1: 0, x2: 0.9, y2: 0 }, { type: 'line', x1: 0, y1: 0, x2: 0, y2: 0.9 },
    { type: 'arc', cx: 0, cy: 0, r: 0.9, a1: 0, a2: Math.PI / 2 }],
  'Jendela 120': [{ type: 'polyline', closed: true, pts: [[0, -0.08], [1.2, -0.08], [1.2, 0.08], [0, 0.08]] },
    { type: 'line', x1: 0, y1: 0, x2: 1.2, y2: 0 }, { type: 'line', x1: 0.6, y1: -0.08, x2: 0.6, y2: 0.08 }],
  'Meja': [{ type: 'polyline', closed: true, pts: [[0, 0], [1.4, 0], [1.4, 0.8], [0, 0.8]] }],
  'Kursi': [{ type: 'polyline', closed: true, pts: [[0, 0], [0.45, 0], [0.45, 0.45], [0, 0.45]] },
    { type: 'line', x1: 0, y1: 0.45, x2: 0.45, y2: 0.45 }],
  'Pohon': [{ type: 'circle', cx: 0, cy: 0, r: 0.8 }, { type: 'circle', cx: 0, cy: 0, r: 0.15 }],
  'Utara': [{ type: 'line', x1: 0, y1: -0.5, x2: 0, y2: 0.5 }, { type: 'polyline', pts: [[-0.15, 0.25], [0, 0.55], [0.15, 0.25]] },
    { type: 'text', x: -0.1, y: 0.65, text: 'U', size: 0.3 }],
  'WC': [{ type: 'polyline', closed: true, pts: [[0, 0], [0.4, 0], [0.4, 0.15], [0, 0.15]] },
    { type: 'circle', cx: 0.2, cy: 0.42, r: 0.2 }],
  'Wastafel': [{ type: 'polyline', closed: true, pts: [[0, 0], [0.55, 0], [0.55, 0.45], [0, 0.45]] },
    { type: 'circle', cx: 0.275, cy: 0.225, r: 0.15 }] };
function expandBlock(e, blocks) { var def = (blocks && blocks[e.name]) || BUILTIN_BLOCKS[e.name]; if (!def) return [];
  var sc = e.scale || 1, rot = (e.rot || 0) * Math.PI / 180, cs = Math.cos(rot), sn = Math.sin(rot);
  return def.map(function (d) { var c = clone(d); c.id = uid(); c.layer = e.layer; c.color = e.color || '#222222';
    return mapEntity(c, function (p) { var x = p.x * sc, y = p.y * sc;
      return { x: e.x + x * cs - y * sn, y: e.y + x * sn + y * cs }; }); })
    .map(function (c, i) { if (c.type === 'arc') { c.r *= sc; c.a1 += rot; c.a2 += rot; }
      if (c.type === 'circle') c.r *= sc; if (c.type === 'text') c.size = (c.size || 0.3) * sc; void i; return c; }); }
function defaultLayers() { return [
  { name: '0', color: '#e8ecf4', visible: true, locked: false },
  { name: 'Denah', color: '#22d3ee', visible: true, locked: false },
  { name: 'Dinding', color: '#e0a458', visible: true, locked: false },
  { name: 'Atap', color: '#b5533c', visible: true, locked: false },
  { name: 'Dimensi', color: '#ff7a6b', visible: true, locked: false },
  { name: 'Teks', color: '#f5f7fa', visible: true, locked: false }]; }
function newProject(name) { return { id: uuid(), name: name || 'Proyek baru', version: 1, baseVersion: 0,
  updatedAt: new Date().toISOString(), deletedAt: null, layers: defaultLayers(), entities: [], blocks: {} }; }
var ALIASES = { L: 'line', LINE: 'line', GARIS: 'line', PL: 'polyline', POLYLINE: 'polyline', C: 'circle', CIRCLE: 'circle',
  LINGKARAN: 'circle', A: 'arc', ARC: 'arc', BUSUR: 'arc', SPL: 'spline', SPLINE: 'spline', REC: 'rect', RECT: 'rect',
  PERSEGI: 'rect', H: 'hatch', HATCH: 'hatch', T: 'text', TEXT: 'text', TEKS: 'text', DI: 'dim', DIM: 'dim', DIMENSI: 'dim',
  M: 'move', MOVE: 'move', PINDAH: 'move', CO: 'copy', COPY: 'copy', SALIN: 'copy', RO: 'rotate', ROTATE: 'rotate',
  PUTAR: 'rotate', MI: 'mirror', MIRROR: 'mirror', CERMIN: 'mirror', O: 'offset', OFFSET: 'offset', TR: 'trim', TRIM: 'trim',
  POTONG: 'trim', EX: 'extend', EXTEND: 'extend', F: 'fillet', FILLET: 'fillet', CHA: 'chamfer', CHAMFER: 'chamfer',
  AR: 'array', ARRAY: 'array', E: 'erase', ERASE: 'erase', HAPUS: 'erase', B: 'block', BLOCK: 'block', I: 'insert',
  INSERT: 'insert', SISIP: 'insert', U: 'undo', UNDO: 'undo', REDO: 'redo', Z: 'zoomfit', P: 'pan', '3D': 'view3d', '2D': 'view2d' };
var Core = { uid: uid, clone: clone, dist: dist, lineIntersect: lineIntersect, segIntersections: segIntersections,
  splinePoints: splinePoints, entitySegments: entitySegments, entityPoints: entityPoints, hitEntity: hitEntity,
  bboxOf: bboxOf, snapPoint: snapPoint, applyOrthoPolar: applyOrthoPolar, moveEntity: moveEntity,
  rotateEntity: rotateEntity, mirrorEntity: mirrorEntity, scaleEntity: scaleEntity, arrayEntities: arrayEntities,
  trimEntity: trimEntity, extendEntity: extendEntity, filletLines: filletLines, chamferLines: chamferLines,
  offsetEntity: offsetEntity, hatchLines: hatchLines, gripsOf: gripsOf, setGrip: setGrip,
  meshFromEntities: meshFromEntities, wallFaces: wallFaces, roofFaces: roofFaces, boxFaces: boxFaces,
  booleanSubtractBox: booleanSubtractBox, booleanUnionBox: booleanUnionBox, wizardHouse: wizardHouse,
  detectOpenings: detectOpenings, openingsToWall: openingsToWall, fotoToModel: fotoToModel,
  exportDXF: exportDXF, importDXF: importDXF, exportSVG: exportSVG, exportIFC: exportIFC, exportPDF: exportPDF,
  exportSTL: exportSTL, exportGLB: exportGLB, contrastColor: contrastColor, fit3d: fit3d, zoomFactor: zoomFactor,
  uuid: uuid, isUuid: isUuid, boxVolume: boxVolume,
  BUILTIN_BLOCKS: BUILTIN_BLOCKS, expandBlock: expandBlock, defaultLayers: defaultLayers, newProject: newProject,
  ALIASES: ALIASES };
if (typeof module !== 'undefined' && module.exports) module.exports = Core;
global.ApexCADCore = Core;
if (typeof document === 'undefined') { global.ApexCAD = { core: Core, mount: function () { throw new Error('APEX CAD mount butuh browser'); } }; return; }
/* ================= UI BROWSER ================= */
var CSS = '.acad{font-family:system-ui,sans-serif;display:flex;flex-direction:column;height:calc(100dvh - 150px);min-height:500px;background:#10141c;color:#e8ecf4;border-radius:12px;overflow:hidden}' +
'.acad .tabs{display:none}' +
'.acad *{box-sizing:border-box}.acad button{cursor:pointer;border:1px solid #2b3446;background:#1a2130;color:#e8ecf4;border-radius:8px;padding:5px 7px;font-size:12px}' +
'.acad button:hover{background:#24304a}.acad button.on{background:#0e6e8c;border-color:#22d3ee}.acad button:disabled{opacity:.45;cursor:default}' +
'.acad .bar{display:flex;flex-wrap:wrap;gap:8px;padding:6px 8px;background:#141a26;border-bottom:1px solid #2b3446;align-items:stretch}' +
'.acad .grp{display:flex;gap:3px;align-items:center;border-right:1px solid #2b3446;padding-right:8px}.acad .grp span{font-size:10px;color:#8fa0bb;writing-mode:vertical-rl;transform:rotate(180deg)}' +
'.acad .tool{display:flex;flex-direction:column;align-items:center;gap:1px;min-width:44px;padding:4px 3px}.acad .tool svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.7}' +
'.acad .tool i{font-style:normal;font-size:9px;color:#aebbd2}.acad .main{flex:1;display:flex;min-height:0;position:relative}' +
'.acad .stage{flex:1;position:relative;min-width:0}.acad canvas.cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block}' +
'.acad .side{width:210px;background:#141a26;border-left:1px solid #2b3446;padding:8px;overflow:auto;font-size:12px}' +
'.acad .side h4{margin:10px 0 4px;font-size:12px;color:#9fd8ef}.acad .side h4:first-child{margin-top:0}' +
'.acad select,.acad input[type=text],.acad input[type=number]{background:#0d1119;color:#e8ecf4;border:1px solid #2b3446;border-radius:6px;padding:4px 6px;width:100%;font-size:12px}' +
'.acad .row{display:flex;gap:4px;align-items:center;margin:3px 0}.acad .row>*{flex:1}.acad .row>button{flex:0 0 auto}' +
'.acad .lyr{display:flex;gap:3px;align-items:center;padding:2px 0}.acad .lyr b{flex:1;font-weight:400;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
'.acad .lyr.act b{color:#22d3ee}.acad .cmd{display:flex;gap:6px;padding:6px 8px;background:#141a26;border-top:1px solid #2b3446;align-items:center}' +
'.acad .toast{position:absolute;left:50%;transform:translateX(-50%);bottom:54px;z-index:12;background:rgba(10,16,26,.94);border:1px solid #22d3ee;color:#e8f6fb;border-radius:10px;padding:7px 12px;font-size:12px;max-width:92%;text-align:center;pointer-events:none;opacity:0;transition:opacity .18s}' +
'.acad .toast.show{opacity:1}' +
'.acad .cmd input{flex:1}.acad .st{font-size:11px;color:#9fb2cc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:46%}' +
'.acad .ovl{position:absolute;inset:0;background:rgba(8,11,17,.92);z-index:5;overflow:auto;padding:14px}.acad .card{max-width:760px;margin:0 auto;background:#161e2d;border:1px solid #2b3446;border-radius:14px;padding:16px}' +
'.acad .card h3{margin:0 0 10px}.acad .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}' +
'.acad label{font-size:12px;color:#aebbd2;display:block}.acad .big{background:#0e6e8c;border-color:#22d3ee;padding:9px 16px;font-size:14px}' +
/* Layar penuh: kanvas memenuhi layar, alat melayang di atasnya. */
'.acad.full{position:fixed;inset:0;width:100vw;height:100dvh;min-height:0;z-index:120;border-radius:0}' +
'.acad.full .bar{flex-direction:column;flex-wrap:nowrap;gap:4px}' +
'.acad.full .tabs{display:flex;gap:4px}.acad.full .tabs button{flex:1;padding:5px 2px}' +
'.acad.full .grp{display:none;border-right:0;padding-right:0}.acad.full .grp.act{display:flex;overflow-x:auto;overflow-y:hidden;scrollbar-width:none}' +
'.acad.full .grp>span{display:none}.acad.full .grp.tog{display:flex;overflow-x:auto;scrollbar-width:none}' +
'.acad.full .grp.tog button{white-space:nowrap;flex:0 0 auto}' +
'.acad .grp.tog{overflow-x:auto;scrollbar-width:none}.acad .grp.tog button{flex:0 0 auto;white-space:nowrap}' +
'.acad.full .main{position:absolute;inset:0}' +
'.acad.full .bar{position:absolute;top:0;left:0;right:0;z-index:8;background:rgba(20,26,38,.88);backdrop-filter:blur(6px)}' +
'.acad.full .cmd{position:absolute;left:0;right:0;bottom:0;z-index:8;background:rgba(20,26,38,.88);backdrop-filter:blur(6px)}' +
'.acad.full .side{z-index:9}.acad.full .ovl{z-index:10}' +
'.acad .exitbtn{display:none}.acad.full .exitbtn{display:inline-block;background:#7a2436;border-color:#f87171;font-weight:700}' +
'.acad .showtools{display:none;position:absolute;top:8px;right:8px;z-index:11;opacity:.75;font-size:16px;padding:6px 10px}' +
'.acad.tools-off .bar,.acad.tools-off .cmd{display:none}' +
'.acad.tools-off .showtools{display:block}' +
'.acad .foto{border:1px dashed #3a4763;border-radius:10px;padding:8px}.acad .foto canvas{width:100%;height:150px;background:#0d1119;border-radius:8px;touch-action:none}' +
'@media(max-width:720px){' +
'.acad{height:calc(100dvh - 158px);min-height:0;border-radius:10px}' +
'.acad .bar{flex-direction:column;flex-wrap:nowrap;gap:4px;padding:5px 6px}' +
'.acad .tabs{display:flex;gap:4px}.acad .tabs button{flex:1;padding:5px 2px;font-size:12px}' +
'.acad .grp{display:none;border-right:0;padding-right:0}.acad .grp.act{display:flex;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;padding-bottom:1px}' +
'.acad .grp.act::-webkit-scrollbar{display:none}.acad .grp>span{display:none}' +
'.acad .tool{min-width:42px;flex:0 0 auto;padding:3px 2px}.acad .tool svg{width:18px;height:18px}.acad .tool i{font-size:8px}' +
'.acad .grp.tog{display:flex;overflow-x:auto;scrollbar-width:none}.acad .grp.tog button{flex:1;padding:4px 6px;font-size:11px;white-space:nowrap}' +
'.acad .ttl{display:none}.acad .st{display:none}.acad .toast{bottom:50px}' +
'.acad .cmd{padding:5px 6px}.acad .cmd input{font-size:12px;padding:6px}' +
'.acad .side{display:none}.acad .side.open{display:block;position:absolute;left:0;right:0;top:auto;bottom:0;width:auto;max-height:55%;z-index:6;border-left:0;border-top:1px solid #2b3446;border-radius:16px 16px 0 0}' +
'.acad .ovl{top:auto;max-height:64%;padding:8px;border-radius:16px 16px 0 0;background:rgba(8,11,17,.96)}' +
'.acad .card{padding:12px;border-radius:12px}.acad .card h3{font-size:16px}' +
'.acad.full .bar{gap:3px;padding:4px 5px}.acad.full .tabs button{padding:4px 2px;font-size:11px}' +
'.acad.full .tool{min-width:40px;padding:2px 1px}.acad.full .tool svg{width:16px;height:16px}' +
'.acad.full .cmd{padding:4px 5px}.acad.full .cmd input{padding:5px}' +
'}';
var ICONS = { line: 'M4 20L20 4', polyline: 'M3 20L9 8l5 7 7-11', circle: 'M12 4a8 8 0 1 0 .01 0', arc: 'M4 19A9 9 0 0 1 20 12',
  spline: 'M3 18C7 6 11 22 15 8l6-3', rect: 'M4 6h16v12H4z', hatch: 'M4 20L20 4M4 14L14 4M10 20L20 10M4 20h16V4',
  text: 'M5 5h14M12 5v14', dim: 'M3 17h18M3 13v8M21 13v8M7 17l-3-2 3-2M17 17l3-2-3-2',
  move: 'M12 3v18M3 12h18M12 3l-3 3m3-3 3 3M12 21l-3-3m3 3 3-3M3 12l3-3m-3 3 3 3M21 12l-3-3m3 3-3 3',
  copy: 'M8 8h12v12H8zM4 16V4h12', rotate: 'M20 12a8 8 0 1 1-2.3-5.6M20 3v5h-5', mirror: 'M12 3v18M8 7L4 12l4 5M16 7l4 5-4 5',
  offset: 'M6 6h12v12H6zM3 3h18v18H3z', trim: 'M6 6l12 12M18 6L6 18M4 4h4M16 20h4', extend: 'M4 20L14 10M14 4h6v6M20 4L13 11',
  fillet: 'M4 20V9a5 5 0 0 1 5-5h11', chamfer: 'M4 20V10l6-6h10', array: 'M4 4h5v5H4zM15 4h5v5h-5zM4 15h5v5H4zM15 15h5v5h-5z',
  erase: 'M5 15L15 5l4 4-8 8H7l-2-2zM3 21h18', box: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',
  cyl: 'M6 5a6 3 0 0 0 12 0 6 3 0 0 0-12 0M6 5v14a6 3 0 0 0 12 0V5', extrude: 'M5 19V9l7-4 7 4v10M5 14l7 4 7-4',
  union: 'M8 8h11v11H8zM4 4h11v11H4z', minus: 'M4 12h16', view3d: 'M12 3l9 5v8l-9 5-9-5V8zM12 3v18M3 8l9 5 9-5',
  wizard: 'M4 20V10l8-6 8 6v10M9 20v-6h6v6', foto: 'M4 7h16v13H4zM8 7l2-3h4l2 3M12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7',
  save: 'M5 4h11l3 3v13H5zM8 4v5h8V4M8 20v-7h8v7', folder: 'M3 7a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  exp: 'M12 4v11M7 10l5 5 5-5M4 20h16', imp: 'M12 15V4M7 9l5-5 5 5M4 20h16', undo: 'M8 6L4 10l4 4M4 10h9a6 6 0 0 1 0 12h-3',
  redo: 'M16 6l4 4-4 4M20 10h-9a6 6 0 0 0 0 12h3', pan: 'M8 12V6a1.5 1.5 0 0 1 3 0V5a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0v6a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-4l-1.6-3A1.6 1.6 0 0 1 5 10l1 2V7a1.5 1.5 0 0 1 2-1z',
  block: 'M5 5h6v6H5zM13 13h6v6h-6zM13 5h6v6h-6zM5 13h6v6H5z', select: 'M6 3l13 9-7 1-3 7z', fit: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5' };
function icon(name) { return '<svg viewBox="0 0 24 24"><path d="' + (ICONS[name] || ICONS.select) + '"/></svg>'; }
/* IndexedDB sederhana + cadangan memori */
function idb() { return new Promise(function (res) { try {
  var req = indexedDB.open('apex-cad', 1);
  req.onupgradeneeded = function () { var db = req.result;
    ['projects', 'files', 'assets', 'queue'].forEach(function (s) { if (!db.objectStoreNames.contains(s)) db.createObjectStore(s, { keyPath: 'id' }); }); };
  req.onsuccess = function () { res(req.result); }; req.onerror = function () { res(null); };
} catch (e) { res(null); } }); }
var memStore = { projects: {}, files: {}, assets: {}, queue: {} };
function dbOp(store, mode, fn) { return idb().then(function (db) { if (!db) return fn(null);
  return new Promise(function (res) { var tx = db.transaction(store, mode), os = tx.objectStore(store);
    var r = fn(os); if (r && r.onsuccess !== undefined) { r.onsuccess = function () { res(r.result); }; r.onerror = function () { res(null); }; }
    else tx.oncomplete = function () { res(r); }; tx.onerror = function () { res(null); }; }); }); }
var DB = {
  put: function (s, v) { memStore[s][v.id] = clone(v); return dbOp(s, 'readwrite', function (os) { return os ? os.put(clone(v)) : v; }); },
  get: function (s, id) { return dbOp(s, 'readonly', function (os) { return os ? os.get(id) : memStore[s][id]; })
    .then(function (v) { return v || memStore[s][id] || null; }); },
  all: function (s) { return dbOp(s, 'readonly', function (os) { return os ? os.getAll() : Object.values(memStore[s]); })
    .then(function (v) { return (v && v.length ? v : Object.values(memStore[s])); }); },
  del: function (s, id) { delete memStore[s][id]; return dbOp(s, 'readwrite', function (os) { return os ? os.delete(id) : null; }); } };
function download(name, content, mime) { var blob = content instanceof Blob ? content : new Blob([content], { type: mime || 'text/plain' });
  var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400); }
function h(tag, cls, html) { var el = document.createElement(tag); if (cls) el.className = cls;
  if (html !== undefined) el.innerHTML = html; return el; }
function mount(el, opts) { opts = opts || {};
  if (!document.getElementById('acad-css')) { var st = h('style'); st.id = 'acad-css'; st.textContent = CSS; document.head.appendChild(st); }
  el.innerHTML = '';
  var S = { project: newProject('Proyek CAD'), tool: 'select', pts: [], sel: {}, view: { cx: 4, cy: 4, scale: 46 },
    mode: '2d', cam: { yaw: -0.7, pitch: 0.55, dist: 26, tx: 4, ty: 4, tz: 1 }, snap: true, ortho: false, polar: true,
    grid: true, activeLayer: 'Denah', undoStack: [], redoStack: [], hover: null, snapMark: null, pending: null,
    syncStatus: opts.sb ? 'Sinkron: memeriksa…' : 'Lokal (offline siap)', userBlocks: {}, destroyed: false };
  var root = h('div', 'acad'); el.appendChild(root);
  var bar = h('div', 'bar'), main = h('div', 'main'), stage = h('div', 'stage'), side = h('div', 'side');
  var cv = h('canvas', 'cv'), cv3 = h('canvas', 'cv'); cv3.style.display = 'none';
  stage.appendChild(cv); stage.appendChild(cv3); main.appendChild(stage); main.appendChild(side);
  var cmdBar = h('div', 'cmd');
  var cmdIn = h('input'); cmdIn.type = 'text'; cmdIn.placeholder = 'Perintah: L PL C REC M CO RO MI O TR EX F AR DI · BANTUAN · atau koordinat x,y';
  cmdIn.setAttribute('aria-label', 'Baris perintah');
  var statusEl = h('div', 'st', '');
  cmdBar.appendChild(cmdIn); cmdBar.appendChild(statusEl);
  root.appendChild(bar); root.appendChild(main); root.appendChild(cmdBar);
  var toast = h('div', 'toast', ''); toast.setAttribute('role', 'status'); root.appendChild(toast);
  var toastTimer = null;
  function status(msg) { statusEl.textContent = msg; statusEl.title = msg;
    toast.textContent = msg; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 3400); }
  function P() { return S.project; }
  function layerOf(name) { return P().layers.find(function (l) { return l.name === name; }) || { visible: true, locked: false, color: '#e8ecf4' }; }
  function visibleEntities() { return P().entities.filter(function (e) { return layerOf(e.layer).visible !== false; }); }
  function selected() { return P().entities.filter(function (e) { return S.sel[e.id]; }); }
  function snapshot() { S.undoStack.push(JSON.stringify({ e: P().entities, l: P().layers, b: P().blocks }));
    if (S.undoStack.length > 80) S.undoStack.shift(); S.redoStack = []; }
  function restore(json) { var o = JSON.parse(json); P().entities = o.e; P().layers = o.l; P().blocks = o.b || {};
    S.sel = {}; draw(); renderSide(); }
  function undo() { if (!S.undoStack.length) return status('Tidak ada yang bisa diurungkan.');
    S.redoStack.push(JSON.stringify({ e: P().entities, l: P().layers, b: P().blocks })); restore(S.undoStack.pop()); status('Urungkan.'); }
  function redo() { if (!S.redoStack.length) return status('Tidak ada yang bisa diulang.');
    S.undoStack.push(JSON.stringify({ e: P().entities, l: P().layers, b: P().blocks })); restore(S.redoStack.pop()); status('Ulangi.'); }
  function addEntity(e) { e.id = e.id || uid(); e.layer = e.layer || S.activeLayer;
    if (!e.color) e.color = layerOf(e.layer).color || '#e8ecf4'; P().entities.push(e); return e; }
  function commit(msg) { P().updatedAt = new Date().toISOString(); draw(); renderSide(); if (msg) status(msg); autosave(); }
  /* ---------- pita alat ---------- */
  var toolBtns = {};
  function toolBtn(grp, tool, label, tip, fn) { var b = h('button', 'tool', icon(tool === 'view3d' ? 'view3d' : tool) + '<i>' + label + '</i>');
    b.title = tip; b.setAttribute('aria-label', tip);
    b.onclick = function () { if (fn) fn(); else setTool(tool); };
    grp.appendChild(b); toolBtns[tool] = b; return b; }
  var groups = [];
  function group(name) { var g = h('div', 'grp' + (groups.length ? '' : ' act')); g.dataset.name = name;
    g.appendChild(h('span', '', name)); bar.appendChild(g); groups.push(g); return g; }
  var g1 = group('Gambar');
  toolBtn(g1, 'select', 'Pilih', 'Pilih objek (klik / kotak seret)');
  toolBtn(g1, 'line', 'Garis', 'Garis — L: klik titik awal, klik titik akhir');
  toolBtn(g1, 'polyline', 'Polyline', 'Polyline — PL: klik titik-titik, Enter selesai, C tutup');
  toolBtn(g1, 'circle', 'Lingkaran', 'Lingkaran — C: klik pusat, klik tepi');
  toolBtn(g1, 'arc', 'Busur', 'Busur — A: klik pusat, awal, akhir');
  toolBtn(g1, 'spline', 'Spline', 'Spline — SPL: klik titik kontrol, Enter selesai');
  toolBtn(g1, 'rect', 'Persegi', 'Persegi — REC: klik dua sudut');
  toolBtn(g1, 'hatch', 'Hatch', 'Hatch — H: klik titik batas, Enter selesai');
  toolBtn(g1, 'text', 'Teks', 'Teks — T: klik posisi lalu ketik');
  toolBtn(g1, 'dim', 'Dimensi', 'Dimensi — DI: klik dua titik ukur');
  var g2 = group('Edit');
  toolBtn(g2, 'move', 'Pindah', 'Pindah — M: pilih objek, klik titik asal, klik tujuan');
  toolBtn(g2, 'copy', 'Salin', 'Salin — CO: pilih objek, klik asal, klik tujuan');
  toolBtn(g2, 'rotate', 'Putar', 'Putar — RO: pilih objek, klik pusat, ketik sudut / klik arah');
  toolBtn(g2, 'mirror', 'Cermin', 'Cermin — MI: pilih objek, klik dua titik sumbu');
  toolBtn(g2, 'offset', 'Offset', 'Offset — O: klik objek, klik sisi tujuan (jarak 0,3 m; ketik angka untuk ubah)');
  toolBtn(g2, 'trim', 'Trim', 'Trim — TR: klik bagian garis yang dibuang');
  toolBtn(g2, 'extend', 'Extend', 'Extend — EX: klik ujung garis yang dipanjangkan');
  toolBtn(g2, 'fillet', 'Fillet', 'Fillet — F: klik dua garis (jari-jari 0,3 m; ketik angka untuk ubah)');
  toolBtn(g2, 'chamfer', 'Chamfer', 'Chamfer — CHA: klik dua garis (jarak 0,3 m)');
  toolBtn(g2, 'array', 'Array', 'Array — AR: pilih objek lalu atur jumlah');
  toolBtn(g2, 'erase', 'Hapus', 'Hapus — E: klik objek / objek terpilih');
  var g3 = group('3D');
  toolBtn(g3, 'view3d', '3D', 'Lihat 3D — seret untuk orbit, cubit/roda untuk zoom', function () { setMode(S.mode === '3d' ? '2d' : '3d'); });
  toolBtn(g3, 'extrude', 'Extrude', 'Extrude sketsa terpilih menjadi solid', doExtrude);
  toolBtn(g3, 'box', 'Balok', 'Balok 3D: klik posisi di denah', function () { setTool('box'); });
  toolBtn(g3, 'cyl', 'Silinder', 'Silinder 3D: klik posisi di denah', function () { setTool('cyl'); });
  toolBtn(g3, 'union', 'Gabung', 'Boolean gabung: pilih 2 balok', function () { doBoolean('gabung'); });
  toolBtn(g3, 'minus', 'Kurang', 'Boolean kurang: balok pertama dikurangi balok kedua terpilih', function () { doBoolean('kurang'); });
  var g4 = group('Proyek');
  toolBtn(g4, 'wizard', 'Wizard', 'Wizard Gambar 3D Arsitektur 7 langkah', openWizard);
  toolBtn(g4, 'foto', 'Foto 4 Sisi', 'Foto ke 3D mode 4 Sisi', openFoto);
  toolBtn(g4, 'save', 'Simpan', 'Simpan proyek ke perangkat (IndexedDB) + antrean sinkron', function () { saveProject(true); });
  toolBtn(g4, 'folder', 'Proyek', 'Daftar proyek: buka / hapus / ekspor / impor', openProjects);
  toolBtn(g4, 'undo', 'Urungkan', 'Urungkan (Ctrl+Z)', undo);
  toolBtn(g4, 'redo', 'Ulangi', 'Ulangi (Ctrl+Y)', redo);
  toolBtn(g4, 'fit', 'Pas', 'Pas-kan tampilan ke gambar (Z)', zoomFit);
  var tog = h('div', 'grp tog'); bar.appendChild(tog);
  [['snap', 'Snap'], ['ortho', 'Ortho'], ['polar', 'Polar'], ['grid', 'Grid']].forEach(function (t) {
    var b = h('button', S[t[0]] ? 'on' : '', t[1]); b.title = t[1] + ' hidup/mati';
    b.onclick = function () { S[t[0]] = !S[t[0]]; b.className = S[t[0]] ? 'on' : ''; draw(); }; tog.appendChild(b); });
  var sideBtn = h('button', '', 'Panel'); sideBtn.title = 'Panel layer, block, properti';
  sideBtn.onclick = function () { side.classList.toggle('open'); }; tog.appendChild(sideBtn);
  var exitBtn = h('button', 'exitbtn', '← Keluar'); exitBtn.title = 'Keluar dari layar penuh';
  exitBtn.setAttribute('aria-label', 'Keluar dari layar penuh');
  exitBtn.onclick = function () { setFull(false); }; tog.appendChild(exitBtn);
  var fullBtn = h('button', '', '⛶ Penuh'); fullBtn.title = 'Gambar layar penuh sampai penuh';
  fullBtn.setAttribute('aria-label', 'Gambar layar penuh');
  fullBtn.onclick = function () { setFull(true, true); }; tog.appendChild(fullBtn);
  var foldBtn = h('button', '', 'Lipat alat'); foldBtn.title = 'Sembunyikan semua alat, kanvas 100% penuh';
  foldBtn.setAttribute('aria-label', 'Lipat alat');
  foldBtn.onclick = function () { setTools(false); }; tog.appendChild(foldBtn);
  var showBtn = h('button', 'showtools', '⛶'); showBtn.title = 'Tampilkan alat lagi';
  showBtn.setAttribute('aria-label', 'Tampilkan alat lagi');
  showBtn.onclick = function () { setTools(true); }; root.appendChild(showBtn);
  /* Layar penuh: tata letak CSS tetap (jalan tanpa izin Fullscreen API,
     mis. PWA/iframe); Fullscreen API hanya penguat dari ketukan pengguna. */
  var prevOverflow = null;
  function setFull(on, gesture) {
    root.classList.toggle('full', !!on);
    fullBtn.classList.toggle('on', !!on);
    if (on) {
      if (prevOverflow === null) prevOverflow = document.body.style.overflow || '';
      document.body.style.overflow = 'hidden';
      if (gesture && root.requestFullscreen && !document.fullscreenElement) {
        try { var pr = root.requestFullscreen(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
      }
      status('Layar penuh. ← Keluar untuk kembali, Lipat alat untuk kanvas 100%.');
    } else {
      setTools(true);
      if (prevOverflow !== null) { document.body.style.overflow = prevOverflow; prevOverflow = null; }
      if (document.fullscreenElement && document.exitFullscreen) {
        try { var px = document.exitFullscreen(); if (px && px.catch) px.catch(function () {}); } catch (e) {}
      }
      status('Keluar layar penuh.');
    }
    if (window.requestAnimationFrame) requestAnimationFrame(resize); else resize();
  }
  function setTools(on) {
    root.classList.toggle('tools-off', !on);
    if (window.requestAnimationFrame) requestAnimationFrame(resize); else resize();
  }
  function onFsChange() { if (window.requestAnimationFrame) requestAnimationFrame(resize); }
  document.addEventListener('fullscreenchange', onFsChange);
  var titleEl = h('div', 'ttl', '<b>APEX CAD</b> 9.0.0 · 93,3%'); titleEl.style.cssText = 'font-size:12px;color:#9fd8ef;align-self:center';
  bar.appendChild(titleEl);
  /* Tab kelompok pita alat — hanya tampil di HP (CSS), desktop pita penuh. */
  var tabs = h('div', 'tabs');
  groups.forEach(function (g, i) { var b = h('button', i ? '' : 'on', g.dataset.name);
    b.setAttribute('aria-label', 'Kelompok alat ' + g.dataset.name);
    b.onclick = function () { groups.forEach(function (x) { x.classList.toggle('act', x === g); });
      Array.prototype.forEach.call(tabs.children, function (x) { x.classList.toggle('on', x === b); });
      resize(); };
    tabs.appendChild(b); });
  bar.insertBefore(tabs, bar.firstChild);
  function setTool(t) { S.tool = t; S.pts = []; S.pending = null;
    Object.keys(toolBtns).forEach(function (k) { toolBtns[k].classList.toggle('on', k === t); });
    var hints = { line: 'Garis: klik titik awal.', polyline: 'Polyline: klik titik, Enter selesai.', circle: 'Lingkaran: klik pusat.',
      arc: 'Busur: klik pusat.', spline: 'Spline: klik titik kontrol, Enter selesai.', rect: 'Persegi: klik sudut pertama.',
      hatch: 'Hatch: klik batas, Enter selesai.', text: 'Teks: klik posisi.', dim: 'Dimensi: klik titik pertama.',
      move: 'Pindah: klik titik asal (objek terpilih).', copy: 'Salin: klik titik asal.', rotate: 'Putar: klik pusat putar.',
      mirror: 'Cermin: klik titik pertama sumbu.', offset: 'Offset: klik objek.', trim: 'Trim: klik bagian yang dibuang.',
      extend: 'Extend: klik ujung yang dipanjangkan.', fillet: 'Fillet: klik garis pertama.', chamfer: 'Chamfer: klik garis pertama.',
      array: 'Array: atur di panel kanan.', erase: 'Hapus: klik objek.', box: 'Balok: klik posisi.', cyl: 'Silinder: klik posisi.',
      insert: 'Sisip block: klik posisi.', select: 'Pilih objek / seret kotak.' };
    status(hints[t] || t); draw(); }
  function setMode(m) { S.mode = m; cv.style.display = m === '2d' ? '' : 'none'; cv3.style.display = m === '3d' ? '' : 'none';
    toolBtns.view3d.classList.toggle('on', m === '3d');
    status(m === '3d' ? '3D: seret orbit · roda/cubit zoom · matahari + bayangan dasar.' : '2D: gambar manual.');
    resize(); draw(); }
  function zoomFit() { var bb = bboxOf(visibleEntities().concat(P().entities.filter(function (e) { return e.type === 'solid'; })));
    S.view.cx = (bb.minx + bb.maxx) / 2; S.view.cy = (bb.miny + bb.maxy) / 2;
    var r = stage.getBoundingClientRect();
    S.view.scale = Math.max(4, Math.min(r.width / Math.max(2, bb.maxx - bb.minx + 2), r.height / Math.max(2, bb.maxy - bb.miny + 2)));
    var fit = fit3d(P().entities, r.width / Math.max(1, r.height), S.cam.pitch);
    S.cam.tx = fit.tx; S.cam.ty = fit.ty; S.cam.tz = fit.tz; S.cam.dist = fit.dist; draw(); }
  /* ---------- gambar 2D ---------- */
  function w2s(p) { var r = cv.getBoundingClientRect();
    return { x: r.width / 2 + (p.x - S.view.cx) * S.view.scale, y: r.height / 2 - (p.y - S.view.cy) * S.view.scale }; }
  function s2w(px, py) { var r = cv.getBoundingClientRect();
    return { x: S.view.cx + (px - r.width / 2) / S.view.scale, y: S.view.cy - (py - r.height / 2) / S.view.scale }; }
  function drawEntity(ctx, e, ghost) { var col = ghost ? '#22d3ee' : (S.sel[e.id] ? '#ffb020' : contrastColor(e.color || layerOf(e.layer).color || '#e8ecf4'));
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = S.sel[e.id] ? 2.4 : 1.6;
    function line(a, b) { var A = w2s(a), B = w2s(b); ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke(); }
    function path(pts, closed) { if (!pts.length) return; ctx.beginPath();
      pts.forEach(function (p, i) { var q = w2s({ x: p[0] !== undefined ? p[0] : p.x, y: p[1] !== undefined ? p[1] : p.y });
        if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); });
      if (closed) ctx.closePath(); ctx.stroke(); }
    if (e.type === 'line') line({ x: e.x1, y: e.y1 }, { x: e.x2, y: e.y2 });
    else if (e.type === 'polyline') path(e.pts, e.closed);
    else if (e.type === 'spline') path(splinePoints(e.pts, 10), false);
    else if (e.type === 'hatch') { path(e.pts, true);
      ctx.save(); ctx.globalAlpha = 0.55; ctx.lineWidth = 1;
      hatchLines(e.pts, e.spacing || 0.3, e.angle || 45).forEach(function (s) { line(s[0], s[1]); }); ctx.restore(); }
    else if (e.type === 'circle' || e.type === 'arc') { var c = w2s({ x: e.cx, y: e.cy });
      ctx.beginPath();
      if (e.type === 'circle') ctx.arc(c.x, c.y, e.r * S.view.scale, 0, Math.PI * 2);
      else ctx.arc(c.x, c.y, e.r * S.view.scale, -e.a2, -e.a1);
      ctx.stroke(); }
    else if (e.type === 'text') { var q = w2s(e); ctx.font = Math.max(9, (e.size || 0.3) * S.view.scale) + 'px sans-serif';
      ctx.fillText(e.text || '', q.x, q.y); }
    else if (e.type === 'dim') { line({ x: e.x1, y: e.y1 }, { x: e.x2, y: e.y2 });
      var mid = w2s({ x: (e.x1 + e.x2) / 2, y: (e.y1 + e.y2) / 2 });
      ctx.font = '11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(dist({ x: e.x1, y: e.y1 }, { x: e.x2, y: e.y2 }).toFixed(2) + ' m', mid.x, mid.y - 4); ctx.textAlign = 'left'; }
    else if (e.type === 'block') { expandBlock(e, Object.assign({}, P().blocks, S.userBlocks)).forEach(function (d) {
      var keep = S.sel[e.id]; S.sel[d.id] = keep; drawEntity(ctx, d, ghost); delete S.sel[d.id]; }); }
    else if (e.type === 'solid') { ctx.save(); ctx.globalAlpha = 0.85;
      if (e.shape === 'wall') { ctx.lineWidth = Math.max(2, (e.thick || 0.15) * S.view.scale);
        line({ x: e.x1, y: e.y1 }, { x: e.x2, y: e.y2 });
        (e.openings || []).forEach(function (o) { var L = Math.hypot(e.x2 - e.x1, e.y2 - e.y1) || 1;
          var ux = (e.x2 - e.x1) / L, uy = (e.y2 - e.y1) / L;
          ctx.strokeStyle = o.kind === 'pintu' ? '#8a5a33' : '#9fd4e8';
          line({ x: e.x1 + ux * o.at, y: e.y1 + uy * o.at }, { x: e.x1 + ux * (o.at + o.w), y: e.y1 + uy * (o.at + o.w) }); }); }
      else if (e.shape === 'cylinder') { var cc = w2s(e); ctx.beginPath(); ctx.arc(cc.x, cc.y, (e.r || 0.5) * S.view.scale, 0, Math.PI * 2); ctx.stroke(); }
      else if (e.pts) path(e.pts, true);
      else { var bb = bboxOf([e]); path([[bb.minx, bb.miny], [bb.maxx, bb.miny], [bb.maxx, bb.maxy], [bb.minx, bb.maxy]], true); }
      ctx.restore(); } }
  function draw() { if (S.destroyed) return; if (S.mode === '3d') return draw3d();
    var ctx = cv.getContext('2d'), r = cv.getBoundingClientRect(); if (!ctx || !r.width) return;
    ctx.fillStyle = '#0d1119'; ctx.fillRect(0, 0, r.width, r.height);
    if (S.grid) { var step = S.view.scale > 90 ? 0.5 : 1, tl = s2w(0, 0), br = s2w(r.width, r.height);
      ctx.strokeStyle = '#1b2334'; ctx.lineWidth = 1; ctx.beginPath();
      for (var x = Math.floor(tl.x / step) * step; x <= br.x; x += step) { var a = w2s({ x: x, y: 0 }); ctx.moveTo(a.x, 0); ctx.lineTo(a.x, r.height); }
      for (var y = Math.floor(br.y / step) * step; y <= tl.y; y += step) { var b = w2s({ x: 0, y: y }); ctx.moveTo(0, b.y); ctx.lineTo(r.width, b.y); }
      ctx.stroke();
      var o = w2s({ x: 0, y: 0 }); ctx.strokeStyle = '#33415e'; ctx.beginPath();
      ctx.moveTo(o.x, 0); ctx.lineTo(o.x, r.height); ctx.moveTo(0, o.y); ctx.lineTo(r.width, o.y); ctx.stroke(); }
    visibleEntities().forEach(function (e) { drawEntity(ctx, e); });
    /* pratinjau titik alat */
    if (S.pts.length && S.hover) { ctx.strokeStyle = '#22d3ee'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4;
      var seq = S.pts.concat([S.hover]); ctx.beginPath();
      seq.forEach(function (p, i) { var q = w2s(p); if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.stroke(); ctx.setLineDash([]);
      if (S.tool === 'circle' && S.pts[0]) { var c0 = w2s(S.pts[0]); ctx.beginPath();
        ctx.arc(c0.x, c0.y, dist(S.pts[0], S.hover) * S.view.scale, 0, Math.PI * 2); ctx.stroke(); }
      if (S.tool === 'rect' && S.pts[0]) { var A = w2s(S.pts[0]), B = w2s(S.hover);
        ctx.strokeRect(Math.min(A.x, B.x), Math.min(A.y, B.y), Math.abs(B.x - A.x), Math.abs(B.y - A.y)); } }
    if (S.boxSel) { ctx.strokeStyle = '#22d3ee'; ctx.setLineDash([4, 3]);
      ctx.strokeRect(S.boxSel.x0, S.boxSel.y0, S.boxSel.x1 - S.boxSel.x0, S.boxSel.y1 - S.boxSel.y0); ctx.setLineDash([]); }
    selected().forEach(function (e) { gripsOf(e).forEach(function (g) { var q = w2s(g);
      ctx.fillStyle = '#ffb020'; ctx.fillRect(q.x - 4, q.y - 4, 8, 8); }); });
    if (S.snapMark && S.snapMark.kind) { var q2 = w2s(S.snapMark); ctx.strokeStyle = '#7CFC9A'; ctx.lineWidth = 2;
      ctx.strokeRect(q2.x - 6, q2.y - 6, 12, 12);
      ctx.fillStyle = '#7CFC9A'; ctx.font = '10px sans-serif'; ctx.fillText(S.snapMark.kind, q2.x + 9, q2.y - 8); } }
  /* ---------- 3D WebGL + cadangan kanvas ---------- */
  var gl = null, glProg = null, texCache = {};
  function initGL() { try { gl = cv3.getContext('webgl', { antialias: true }); } catch (e) { gl = null; }
    if (!gl) return false;
    var vs = 'attribute vec3 p;attribute vec3 c;attribute vec2 uv;varying vec3 vc;varying vec2 vuv;uniform mat4 m;' +
      'void main(){vc=c;vuv=uv;gl_Position=m*vec4(p,1.0);}';
    var fs = 'precision mediump float;varying vec3 vc;varying vec2 vuv;uniform sampler2D t;uniform float useTex;' +
      'void main(){vec4 col=vec4(vc,1.0);if(useTex>0.5){col=texture2D(t,vuv)*vec4(vc*1.6,1.0);}gl_FragColor=col;}';
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    glProg = gl.createProgram(); gl.attachShader(glProg, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(glProg, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(glProg);
    return gl.getProgramParameter(glProg, gl.LINK_STATUS); }
  function mvp() { var r = cv3.getBoundingClientRect(), asp = r.width / Math.max(1, r.height);
    var f = 1 / Math.tan(0.42), near = 0.1, far = 500;
    var proj = [f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0];
    var cy = Math.cos(S.cam.yaw), sy = Math.sin(S.cam.yaw), cp = Math.cos(S.cam.pitch), sp = Math.sin(S.cam.pitch);
    var eye = [S.cam.tx + S.cam.dist * cp * sy, S.cam.ty - S.cam.dist * cp * cy, S.cam.tz + S.cam.dist * sp];
    var fwd = norm3([S.cam.tx - eye[0], S.cam.ty - eye[1], S.cam.tz - eye[2]]);
    var right = norm3(cross3(fwd, [0, 0, 1])); var up = cross3(right, fwd);
    var view = [right[0], up[0], -fwd[0], 0, right[1], up[1], -fwd[1], 0, right[2], up[2], -fwd[2], 0,
      -dot3(right, eye), -dot3(up, eye), dot3(fwd, eye), 1];
    return { m: mul4(proj, view), eye: eye, fwd: fwd, right: right, up: up }; }
  function norm3(v) { var L = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / L, v[1] / L, v[2] / L]; }
  function cross3(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dot3(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function mul4(a, b) { var o = new Array(16); for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) {
    o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; } return o; }
  var SUN = norm3([-0.55, -0.35, 0.85]);
  function shadedFaces() { var faces = meshFromEntities(visibleEntities());
    var bb = bboxOf(P().entities), pad = 4;
    faces.push(face([[bb.minx - pad, bb.miny - pad, -0.16], [bb.maxx + pad, bb.miny - pad, -0.16],
      [bb.maxx + pad, bb.maxy + pad, -0.16], [bb.minx - pad, bb.maxy + pad, -0.16]], '#2c3a2e'));
    return faces.map(function (f) { var n = [0, 0, 1];
      if (f.pts.length >= 3) { var a = f.pts[0], b = f.pts[1], c = f.pts[2];
        n = norm3(cross3([b[0] - a[0], b[1] - a[1], b[2] - a[2]], [c[0] - a[0], c[1] - a[1], c[2] - a[2]])); }
      var li = 0.45 + 0.55 * Math.max(0, dot3(n, SUN));
      return { pts: f.pts, tex: f.tex, rgb: hexRgb(f.color).map(function (v) { return Math.min(1, v * li + 0.04); }) }; }); }
  function shadowFaces(faces) { return faces.filter(function (f) { return f.pts.some(function (p) { return p[2] > 0.05; }); })
    .map(function (f) { return { pts: f.pts.map(function (p) { var t = (p[2] + 0.15) / Math.max(0.2, SUN[2]);
      return [p[0] - SUN[0] * t * 0.6, p[1] - SUN[1] * t * 0.6, -0.14]; }), rgb: [0.05, 0.07, 0.05], tex: null }; }); }
  function getTex(dataUrl) { if (!gl || !dataUrl) return null; if (texCache[dataUrl]) return texCache[dataUrl];
    var tex = gl.createTexture(); texCache[dataUrl] = tex;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([200, 200, 200, 255]));
    var img = new Image(); img.onload = function () { if (!gl) return; gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); draw(); };
    img.src = dataUrl; return tex; }
  function draw3d() { var r = cv3.getBoundingClientRect(); if (!r.width) return;
    var faces = shadedFaces(), all = shadowFaces(faces).concat(faces);
    if (!gl && !initGL()) return draw3dCanvas(all, r);
    gl.viewport(0, 0, cv3.width, cv3.height);
    gl.clearColor(0.45, 0.62, 0.78, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST); gl.useProgram(glProg);
    gl.uniformMatrix4fv(gl.getUniformLocation(glProg, 'm'), false, mvp().m);
    var groups = {};
    all.forEach(function (f) { var k = f.tex || ''; (groups[k] = groups[k] || []).push(f); });
    Object.keys(groups).forEach(function (k) { var pos = [], col = [], uv = [];
      groups[k].forEach(function (f) { for (var i = 1; i + 1 < f.pts.length; i++) {
        [f.pts[0], f.pts[i], f.pts[i + 1]].forEach(function (p, vi) { pos.push(p[0], p[1], p[2]);
          col.push(f.rgb[0], f.rgb[1], f.rgb[2]);
          var src = vi === 0 ? f.pts[0] : (vi === 1 ? f.pts[i] : f.pts[i + 1]);
          var idx = f.pts.indexOf(src); uv.push(idx === 1 || idx === 2 ? 1 : 0, idx >= 2 ? 1 : 0); }); } });
      function buf(name, data, size) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STREAM_DRAW);
        var loc = gl.getAttribLocation(glProg, name); gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0); }
      buf('p', pos, 3); buf('c', col, 3); buf('uv', uv, 2);
      gl.uniform1f(gl.getUniformLocation(glProg, 'useTex'), k ? 1 : 0);
      if (k) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, getTex(k));
        gl.uniform1i(gl.getUniformLocation(glProg, 't'), 0); }
      gl.drawArrays(gl.TRIANGLES, 0, pos.length / 3); }); }
  function draw3dCanvas(all, r) { var ctx = cv3.getContext('2d'); if (!ctx) return;
    ctx.fillStyle = '#7aa3c4'; ctx.fillRect(0, 0, r.width, r.height);
    var cam = mvp(), f = (r.height / 2) / Math.tan(0.42);
    function proj(p) { var v = [p[0] - cam.eye[0], p[1] - cam.eye[1], p[2] - cam.eye[2]];
      var z = dot3(v, cam.fwd); if (z < 0.1) return null;
      return { x: r.width / 2 + dot3(v, cam.right) * f / z, y: r.height / 2 - dot3(v, cam.up) * f / z, z: z }; }
    var items = all.map(function (fc) { var ps = fc.pts.map(proj); if (ps.some(function (p) { return !p; })) return null;
      return { ps: ps, rgb: fc.rgb, z: ps.reduce(function (s, p) { return s + p.z; }, 0) / ps.length }; })
      .filter(Boolean).sort(function (a, b) { return b.z - a.z; });
    items.forEach(function (it) { ctx.beginPath();
      it.ps.forEach(function (p, i) { if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.closePath();
      ctx.fillStyle = 'rgb(' + it.rgb.map(function (v) { return Math.round(v * 255); }).join(',') + ')'; ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.stroke(); }); }
  /* ---------- interaksi penunjuk ---------- */
  var pointers = {}, drag = null;
  function evPos(e) { var r = (S.mode === '3d' ? cv3 : cv).getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function worldAt(e, useSnap) { var px = evPos(e), w = s2w(px.x, px.y);
    var from = S.pts[S.pts.length - 1];
    if (from) w = applyOrthoPolar(from, w, { ortho: S.ortho, polar: S.polar && !S.ortho });
    if (useSnap && S.snap) { var sn = snapPoint(w, visibleEntities(), { tol: 14 / S.view.scale, grid: S.grid, gridSize: 0.5 });
      S.snapMark = sn.kind ? sn : null; return { x: sn.x, y: sn.y }; }
    S.snapMark = null; return w; }
  function pickDist(e, w) { if (e.type === 'circle') return Math.abs(dist(w, { x: e.cx, y: e.cy }) - e.r);
    var segs = entitySegments(e), best = 1e18;
    segs.forEach(function (s) { best = Math.min(best, ptSeg(w, s[0], s[1]).d); });
    if (best < 1e17) return best;
    if (e.type === 'solid' && !e.pts) { var bb = bboxOf([e]);
      return (w.x >= bb.minx && w.x <= bb.maxx && w.y >= bb.miny && w.y <= bb.maxy) ? 0 : 1e18; }
    return dist(w, entityPoints(e)[0] || w); }
  function pick(w, types) { var tol = 18 / S.view.scale, list = visibleEntities(), best = null, bestD = 1e18;
    list.forEach(function (e) { if (layerOf(e.layer).locked) return;
      if (types && types.indexOf(e.type) < 0) return;
      var d = pickDist(e, w); if (d <= tol && d < bestD) { bestD = d; best = e; } });
    return best; }
  function needSelection() { if (!selected().length) { status('Pilih objek dulu (alat Pilih), lalu ulangi perintah.'); return false; } return true; }
  function finishPoints() { var t = S.tool, pts = S.pts; if (!pts.length) return;
    snapshot();
    if (t === 'polyline' && pts.length >= 2) addEntity({ type: 'polyline', pts: pts.map(function (p) { return [p.x, p.y]; }), closed: !!S.closeNext });
    else if (t === 'spline' && pts.length >= 2) addEntity({ type: 'spline', pts: pts.map(function (p) { return [p.x, p.y]; }) });
    else if (t === 'hatch' && pts.length >= 3) addEntity({ type: 'hatch', pts: pts.map(function (p) { return [p.x, p.y]; }),
      closed: true, spacing: 0.3, angle: 45, color: '#4a90d9' });
    else { S.undoStack.pop(); status('Titik belum cukup.'); return; }
    S.pts = []; S.closeNext = false; commit('Selesai. Klik untuk gambar lagi, Esc berhenti.'); }
  function toolClick(w, e) { var t = S.tool;
    if (t === 'select') { var hit = pick(w);
      if (hit) { if (!e.shiftKey) S.sel = {}; S.sel[hit.id] = true; status('Terpilih: ' + hit.type + ' (' + (hit.name || hit.layer) + ')'); }
      else if (!e.shiftKey) S.sel = {};
      draw(); renderSide(); return; }
    if (t === 'erase') { var h2 = pick(w); if (h2) { snapshot();
        P().entities = P().entities.filter(function (x) { return x.id !== h2.id; }); delete S.sel[h2.id]; commit('Objek dihapus.'); }
      else if (selected().length) { snapshot(); var ids = S.sel;
        P().entities = P().entities.filter(function (x) { return !ids[x.id]; }); S.sel = {}; commit('Objek terpilih dihapus.'); }
      return; }
    if (['line', 'polyline', 'circle', 'arc', 'spline', 'rect', 'hatch', 'dim'].indexOf(t) >= 0) {
      S.pts.push(w);
      if (t === 'line' && S.pts.length === 2) { snapshot();
        addEntity({ type: 'line', x1: S.pts[0].x, y1: S.pts[0].y, x2: w.x, y2: w.y });
        S.pts = [w]; commit('Garis dibuat. Klik titik berikutnya / Esc selesai.'); }
      else if (t === 'circle' && S.pts.length === 2) { snapshot();
        addEntity({ type: 'circle', cx: S.pts[0].x, cy: S.pts[0].y, r: Math.max(0.01, dist(S.pts[0], w)) });
        S.pts = []; commit('Lingkaran dibuat.'); }
      else if (t === 'arc' && S.pts.length === 3) { snapshot();
        addEntity({ type: 'arc', cx: S.pts[0].x, cy: S.pts[0].y, r: dist(S.pts[0], S.pts[1]),
          a1: ang(S.pts[0], S.pts[1]), a2: ang(S.pts[0], w) }); S.pts = []; commit('Busur dibuat.'); }
      else if (t === 'rect' && S.pts.length === 2) { snapshot(); var a = S.pts[0];
        addEntity({ type: 'polyline', closed: true, pts: [[a.x, a.y], [w.x, a.y], [w.x, w.y], [a.x, w.y]] });
        S.pts = []; commit('Persegi dibuat.'); }
      else if (t === 'dim' && S.pts.length === 2) { snapshot(); var d0 = S.pts[0];
        addEntity({ type: 'dim', layer: 'Dimensi', x1: d0.x, y1: d0.y, x2: w.x, y2: w.y });
        S.pts = []; commit('Dimensi ' + dist(d0, w).toFixed(2) + ' m.'); }
      else draw();
      return; }
    if (t === 'text') { var txt = window.prompt('Isi teks:', 'Ruang'); if (txt) { snapshot();
        addEntity({ type: 'text', layer: 'Teks', x: w.x, y: w.y, text: txt, size: 0.35 }); commit('Teks dibuat.'); } return; }
    if (t === 'box' || t === 'cyl') { snapshot();
      if (t === 'box') addEntity({ type: 'solid', shape: 'box', layer: '0', x: w.x, y: w.y, z: 0, w: 1.5, d: 1.5, h: 1.5, color: '#c9a86a', name: 'Balok' });
      else addEntity({ type: 'solid', shape: 'cylinder', layer: '0', x: w.x, y: w.y, z: 0, r: 0.6, h: 2, color: '#9ab8c9', name: 'Silinder' });
      commit('Solid dibuat. Atur ukuran di Properti, lihat tombol 3D.'); return; }
    if (t === 'insert') { if (!S.insertName) return status('Pilih block di panel kanan dulu.');
      snapshot(); addEntity({ type: 'block', name: S.insertName, x: w.x, y: w.y, scale: 1, rot: 0 });
      commit('Block ' + S.insertName + ' disisipkan.'); return; }
    if (t === 'trim') { var th = pick(w, ['line', 'polyline', 'arc', 'spline']); if (!th) return status('Klik tepat pada garis yang mau dipotong.');
      var res = trimEntity(th, visibleEntities(), w);
      if (!res) return status('Trim: tidak ada perpotongan pemotong pada ruas itu. Klik ruas di antara dua perpotongan.');
      snapshot(); P().entities = P().entities.filter(function (x) { return x.id !== th.id; }).concat(res);
      commit('Trim selesai (' + res.length + ' sisa).'); return; }
    if (t === 'extend') { var eh = pick(w, ['line', 'polyline']); if (!eh) return status('Klik ujung garis yang mau dipanjangkan.');
      var ex = extendEntity(eh, visibleEntities(), w);
      if (!ex) return status('Extend: tidak ada batas di arah ujung itu. Klik ujung yang menghadap garis batas.');
      snapshot(); P().entities = P().entities.map(function (x) { return x.id === eh.id ? ex : x; });
      commit('Extend selesai.'); return; }
    if (t === 'offset') { if (S.pending && S.pending.kind === 'offset') {
        var oe0 = P().entities.find(function (x) { return x.id === S.pending.id; }); S.pending = null;
        if (!oe0) return; var off0 = offsetEntity(oe0, S.offsetDist || 0.3, w);
        if (off0) { snapshot(); P().entities.push(off0); commit('Offset selesai.'); } return; }
      var oh = pick(w); if (!oh) return status('Klik objek yang mau di-offset.');
      S.pending = { kind: 'offset', id: oh.id }; status('Offset ' + (S.offsetDist || 0.3) + ' m: klik sisi tujuan.'); return; }
    if (t === 'fillet' || t === 'chamfer') { var fh = pick(w);
      if (!fh || fh.type !== 'line') return status('Klik garis lurus.');
      if (!S.pending) { S.pending = { kind: t, id: fh.id }; status('Klik garis kedua.'); return; }
      var l1 = P().entities.find(function (x) { return x.id === S.pending.id; }); S.pending = null;
      if (!l1 || l1.id === fh.id) return status('Pilih dua garis berbeda.');
      var rr = t === 'fillet' ? filletLines(l1, fh, S.filletR || 0.3) : chamferLines(l1, fh, S.filletR || 0.3);
      if (!rr) return status('Tidak bisa: garis sejajar / jarak terlalu besar.');
      snapshot();
      P().entities = P().entities.filter(function (x) { return x.id !== l1.id && x.id !== fh.id; })
        .concat(rr.lines, [rr.arc || rr.seg]);
      commit(t === 'fillet' ? 'Fillet selesai.' : 'Chamfer selesai.'); return; }
    if (['move', 'copy', 'rotate', 'mirror'].indexOf(t) >= 0) { if (!needSelection()) return;
      S.pts.push(w);
      if (t === 'rotate' && S.pts.length === 1) { status('Ketik sudut derajat di baris perintah + Enter, atau klik arah tujuan.'); draw(); return; }
      if (S.pts.length < 2) { draw(); return; }
      snapshot(); var a2 = S.pts[0], b2 = S.pts[1]; S.pts = [];
      var sel = selected();
      if (t === 'move') sel.forEach(function (x) { Object.assign(x, moveEntity(x, b2.x - a2.x, b2.y - a2.y)); });
      if (t === 'copy') sel.forEach(function (x) { var c = moveEntity(x, b2.x - a2.x, b2.y - a2.y); c.id = uid(); P().entities.push(c); });
      if (t === 'rotate') { var deg = (ang(a2, b2)) * 180 / Math.PI;
        sel.forEach(function (x) { Object.assign(x, rotateEntity(x, a2, deg)); }); }
      if (t === 'mirror') sel.forEach(function (x) { var c2 = mirrorEntity(x, a2, b2); c2.id = uid(); P().entities.push(c2); });
      commit('Selesai.'); return; }
    if (S.pending && S.pending.kind === 'offset') { var oe = P().entities.find(function (x) { return x.id === S.pending.id; });
      S.pending = null; if (!oe) return;
      var off = offsetEntity(oe, S.offsetDist || 0.3, w);
      if (off) { snapshot(); P().entities.push(off); commit('Offset selesai.'); } return; }
  }
  function onDown(e) { var c = S.mode === '3d' ? cv3 : cv; c.setPointerCapture && e.pointerId !== undefined && c.setPointerCapture(e.pointerId);
    pointers[e.pointerId] = evPos(e);
    var n = Object.keys(pointers).length;
    if (n === 2) { var ps = Object.values(pointers);
      drag = { kind: 'pinch', d0: dist(ps[0], ps[1]), scale0: S.view.scale, dist0: S.cam.dist,
        mid: { x: (ps[0].x + ps[1].x) / 2, y: (ps[0].y + ps[1].y) / 2 }, cx0: S.view.cx, cy0: S.view.cy }; return; }
    var px = evPos(e);
    if (S.mode === '3d') { drag = { kind: 'orbit', x: px.x, y: px.y, yaw: S.cam.yaw, pitch: S.cam.pitch }; return; }
    if (e.button === 1 || e.button === 2 || S.tool === 'pan') { drag = { kind: 'pan', x: px.x, y: px.y, cx: S.view.cx, cy: S.view.cy }; return; }
    var editTools = ['trim', 'extend', 'offset', 'fillet', 'chamfer', 'erase'];
    var w = editTools.indexOf(S.tool) >= 0 ? worldAt(e, false) : worldAt(e, true);
    w.raw = s2w(evPos(e).x, evPos(e).y);
    /* grip seret */
    var tol = 12 / S.view.scale, gripHit = null;
    selected().forEach(function (en) { gripsOf(en).forEach(function (g) { if (dist(w, g) <= tol) gripHit = { e: en, g: g }; }); });
    if (gripHit && S.tool === 'select') { drag = { kind: 'grip', id: gripHit.e.id, g: gripHit.g, snapped: false }; return; }
    if (S.tool === 'select') { drag = { kind: 'maybeBox', x0: px.x, y0: px.y, w: w, shift: e.shiftKey }; return; }
    toolClick(w, e); }
  function onMove(e) { if (pointers[e.pointerId]) pointers[e.pointerId] = evPos(e);
    var px = evPos(e);
    if (drag && drag.kind === 'pinch' && Object.keys(pointers).length >= 2) { var ps = Object.values(pointers);
      var d = dist(ps[0], ps[1]) || 1;
      if (S.mode === '3d') S.cam.dist = Math.max(6, Math.min(220, drag.dist0 * drag.d0 / d));
      else S.view.scale = Math.max(2, Math.min(600, drag.scale0 * d / drag.d0));
      draw(); return; }
    if (S.mode === '3d') { if (drag && drag.kind === 'orbit') {
        S.cam.yaw = drag.yaw - (px.x - drag.x) * 0.008;
        S.cam.pitch = Math.max(0.05, Math.min(1.45, drag.pitch + (px.y - drag.y) * 0.008)); draw(); } return; }
    S.hover = worldAt(e, true);
    if (drag && drag.kind === 'pan') { S.view.cx = drag.cx - (px.x - drag.x) / S.view.scale;
      S.view.cy = drag.cy + (px.y - drag.y) / S.view.scale; }
    else if (drag && drag.kind === 'grip') { var en = P().entities.find(function (x) { return x.id === drag.id; });
      if (en && dist(S.hover, drag.g) > 1e-9) { if (!drag.snapped) { snapshot(); drag.snapped = true; }
        Object.assign(en, setGrip(en, drag.g, S.hover)); } }
    else if (drag && drag.kind === 'maybeBox') { S.boxSel = { x0: drag.x0, y0: drag.y0, x1: px.x, y1: px.y }; }
    draw(); }
  function onUp(e) { delete pointers[e.pointerId];
    if (drag && drag.kind === 'maybeBox') { var px = evPos(e);
      if (Math.abs(px.x - drag.x0) > 6 || Math.abs(px.y - drag.y0) > 6) {
        var a = s2w(Math.min(drag.x0, px.x), Math.max(drag.y0, px.y)), b = s2w(Math.max(drag.x0, px.x), Math.min(drag.y0, px.y));
        if (!drag.shift) S.sel = {};
        visibleEntities().forEach(function (en) { if (layerOf(en.layer).locked) return;
          var pts = entityPoints(en); var bb = bboxOf([en]);
          if (pts.length && bb.minx >= a.x && bb.maxx <= b.x && bb.miny >= a.y && bb.maxy <= b.y) S.sel[en.id] = true;
          else if (hitEntity(en, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, Math.max(b.x - a.x, b.y - a.y) / 2) &&
                   bb.maxx >= a.x && bb.minx <= b.x && bb.maxy >= a.y && bb.miny <= b.y) S.sel[en.id] = true; });
        status(selected().length + ' objek terpilih.'); renderSide();
      } else toolClick(drag.w, e);
      S.boxSel = null; }
    if (drag && drag.kind === 'grip' && drag.snapped) commit('Grip digeser.');
    drag = null; draw(); }
  [cv, cv3].forEach(function (c) { c.addEventListener('pointerdown', onDown);
    c.addEventListener('pointermove', onMove); c.addEventListener('pointerup', onUp);
    c.addEventListener('pointercancel', onUp);
    c.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    c.addEventListener('wheel', function (e) { e.preventDefault();
      if (S.mode === '3d') S.cam.dist = Math.max(6, Math.min(220, S.cam.dist / zoomFactor(e.deltaY)));
      else { var before = s2w(evPos(e).x, evPos(e).y);
        S.view.scale = Math.max(2, Math.min(600, S.view.scale * zoomFactor(e.deltaY)));
        var after = s2w(evPos(e).x, evPos(e).y);
        S.view.cx += before.x - after.x; S.view.cy += before.y - after.y; }
      draw(); }, { passive: false });
    c.addEventListener('dblclick', function () { finishPoints(); }); });
  function doExtrude() { var sel = selected().filter(function (e) { return e.type === 'polyline' || e.type === 'circle' || e.type === 'line'; });
    if (!sel.length) return status('Pilih sketsa (polyline tertutup / lingkaran / garis) dulu, lalu Extrude.');
    var hh = parseFloat(window.prompt('Tinggi extrude (m):', '3')) || 3; snapshot();
    sel.forEach(function (e) { if (e.type === 'polyline' && e.closed)
        addEntity({ type: 'solid', shape: 'extrude', layer: e.layer, pts: clone(e.pts), z: 0, h: hh, color: '#c9b896', name: 'Extrude' });
      else e.extrudeH = hh; });
    commit('Extrude ' + hh + ' m selesai. Lihat tombol 3D.'); }
  function doBoolean(kind) { var sel = selected().filter(function (e) { return e.type === 'solid' && e.shape === 'box'; });
    if (sel.length < 2) return status('Pilih 2 balok dulu (Shift+klik untuk tambah pilihan).');
    snapshot();
    if (kind === 'gabung') { var g = booleanUnionBox(sel[0], sel[1]);
      P().entities = P().entities.filter(function (x) { return x.id !== sel[0].id && x.id !== sel[1].id; }).concat(g);
      commit(g.length === 1 ? 'Gabung: 2 solid jadi 1 (volume ' + boxVolume(g[0]).toFixed(2) + ' m³).'
        : 'Gabung: 2 solid tidak bersentuhan, jadi 1 kelompok (2 solid).'); }
    else { var pieces = booleanSubtractBox(sel[0], sel[1]);
      P().entities = P().entities.filter(function (x) { return x.id !== sel[0].id && x.id !== sel[1].id; }).concat(pieces);
      commit('Kurang: sisa ' + pieces.length + ' balok (volume ' +
        pieces.reduce(function (s2, x) { return s2 + boxVolume(x); }, 0).toFixed(2) + ' m³).'); }
    S.sel = {}; draw(); renderSide(); }
  /* ---------- panel kanan: properti, layer, block, array, tugas kantor ---------- */
  function renderSide() { if (S.destroyed) return; side.innerHTML = '';
    var sel = selected();
    side.appendChild(h('h4', '', 'Properti' + (sel.length ? ' — ' + sel.length + ' objek' : '')));
    if (sel.length === 1) { var e = sel[0];
      side.appendChild(h('div', '', (e.name || e.type) + (e.shape ? ' · ' + e.shape : '')));
      var lr = h('div', 'row'); lr.appendChild(h('label', '', 'Layer'));
      var lsel = h('select'); P().layers.forEach(function (l) { var o = h('option', '', l.name); o.value = l.name;
        if (l.name === e.layer) o.selected = true; lsel.appendChild(o); });
      lsel.onchange = function () { snapshot(); e.layer = lsel.value; commit('Layer diubah.'); };
      lr.appendChild(lsel); side.appendChild(lr);
      var cr = h('div', 'row'); cr.appendChild(h('label', '', 'Warna / material'));
      var cin = h('input'); cin.type = 'color'; cin.value = /^#[0-9a-f]{6}$/i.test(e.color || '') ? e.color : '#cccccc';
      cin.onchange = function () { snapshot(); e.color = cin.value; commit('Warna diubah.'); };
      cr.appendChild(cin); side.appendChild(cr);
      [['h', 'Tinggi (m)'], ['w', 'Lebar (m)'], ['d', 'Dalam (m)'], ['r', 'Jari-jari (m)'], ['thick', 'Tebal dinding (m)'],
       ['size', 'Ukuran teks'], ['scale', 'Skala block'], ['rot', 'Putar block (°)'], ['extrudeH', 'Tinggi extrude (m)']]
      .forEach(function (f) { if (e[f[0]] === undefined) return;
        var r = h('div', 'row'); r.appendChild(h('label', '', f[1]));
        var inp = h('input'); inp.type = 'number'; inp.step = '0.1'; inp.value = e[f[0]];
        inp.onchange = function () { snapshot(); e[f[0]] = parseFloat(inp.value) || e[f[0]]; commit(f[1] + ' diubah.'); };
        r.appendChild(inp); side.appendChild(r); });
      if (e.type === 'text') { var tr = h('div', 'row'); var tin = h('input'); tin.type = 'text'; tin.value = e.text || '';
        tin.onchange = function () { snapshot(); e.text = tin.value; commit('Teks diubah.'); };
        tr.appendChild(tin); side.appendChild(tr); }
      if (e.openings) side.appendChild(h('div', '', 'Bukaan: ' + e.openings.map(function (o) {
        return o.kind + ' ' + o.w.toFixed(2) + '×' + o.h.toFixed(2); }).join(', ')));
    } else side.appendChild(h('div', '', sel.length ? sel.length + ' objek — pakai alat Edit.' : 'Klik objek untuk properti.'));
    side.appendChild(h('h4', '', 'Layer'));
    P().layers.forEach(function (l) { var row = h('div', 'lyr' + (S.activeLayer === l.name ? ' act' : ''));
      var dot = h('input'); dot.type = 'color'; dot.value = /^#[0-9a-f]{6}$/i.test(l.color || '') ? l.color : '#222222';
      dot.style.cssText = 'width:26px;height:20px;padding:0;border:none;background:none'; dot.title = 'Warna layer';
      dot.onchange = function () { l.color = dot.value; draw(); };
      var name = h('b', '', l.name); name.title = 'Klik: jadikan layer aktif';
      name.onclick = function () { S.activeLayer = l.name; renderSide(); status('Layer aktif: ' + l.name); };
      var eye = h('button', '', l.visible === false ? '🙈' : '👁'); eye.title = 'Sembunyi / tampil';
      eye.onclick = function () { l.visible = l.visible === false ? true : false; draw(); renderSide(); };
      var lock = h('button', '', l.locked ? '🔒' : '🔓'); lock.title = 'Kunci / buka';
      lock.onclick = function () { l.locked = !l.locked; renderSide(); };
      row.appendChild(dot); row.appendChild(name); row.appendChild(eye); row.appendChild(lock); side.appendChild(row); });
    var addL = h('button', '', '+ Layer'); addL.onclick = function () { var n = window.prompt('Nama layer baru:');
      if (n && !layerOf(n).name) { P().layers.push({ name: n, color: '#4a90d9', visible: true, locked: false }); renderSide(); }
      else if (n) status('Layer sudah ada.'); };
    side.appendChild(addL);
    side.appendChild(h('h4', '', 'Block / simbol'));
    var bsel = h('select');
    Object.keys(BUILTIN_BLOCKS).concat(Object.keys(P().blocks || {}), Object.keys(S.userBlocks)).forEach(function (n) {
      var o = h('option', '', n); o.value = n; bsel.appendChild(o); });
    side.appendChild(bsel);
    var brow = h('div', 'row');
    var ins = h('button', '', 'Sisip'); ins.onclick = function () { S.insertName = bsel.value; setTool('insert'); };
    var mk = h('button', '', 'Buat dari pilihan'); mk.title = 'Simpan objek terpilih jadi block pustaka pengguna';
    mk.onclick = function () { if (!selected().length) return status('Pilih objek dulu.');
      var n = window.prompt('Nama block:'); if (!n) return;
      var bb = bboxOf(selected());
      var def = selected().map(function (e) { return moveEntity(clone(e), -bb.minx, -bb.miny); });
      S.userBlocks[n] = def; P().blocks[n] = def;
      DB.put('assets', { id: 'block:' + n, kind: 'block', name: n, data: def, updatedAt: new Date().toISOString() });
      queueSync({ table: 'apex_user_assets', kind: 'block', name: n, data: def });
      renderSide(); status('Block ' + n + ' tersimpan di pustaka pengguna.'); };
    brow.appendChild(ins); brow.appendChild(mk); side.appendChild(brow);
    side.appendChild(h('h4', '', 'Array'));
    var arow = h('div', 'row');
    var aMode = h('select'); aMode.innerHTML = '<option value="rect">Persegi</option><option value="polar">Polar</option>';
    var aN = h('input'); aN.type = 'number'; aN.value = 3; aN.title = 'Kolom / jumlah polar';
    var aR = h('input'); aR.type = 'number'; aR.value = 2; aR.title = 'Baris';
    arow.appendChild(aMode); arow.appendChild(aN); arow.appendChild(aR); side.appendChild(arow);
    var aBtn = h('button', '', 'Jalankan array'); aBtn.onclick = function () { if (!needSelection()) return; snapshot();
      var copies = aMode.value === 'polar'
        ? arrayEntities(selected(), { mode: 'polar', count: parseInt(aN.value, 10) || 6, center: { x: S.view.cx, y: S.view.cy }, angle: 360 })
        : arrayEntities(selected(), { rows: parseInt(aR.value, 10) || 1, cols: parseInt(aN.value, 10) || 3, dx: 2, dy: 2 });
      P().entities = P().entities.concat(copies); commit('Array: +' + copies.length + ' salinan.'); };
    side.appendChild(aBtn);
    side.appendChild(h('h4', '', 'Simpan & sinkron'));
    side.appendChild(h('div', '', S.syncStatus));
    var srow = h('div', 'row');
    var sv = h('button', '', 'Simpan'); sv.onclick = function () { saveProject(true); };
    var ar = h('button', '', 'Ke Arsip'); ar.title = opts.onSaveArchive ? 'Simpan hasil ke Arsip APEX NEXUS' : 'Arsip belum tersambung dari cangkang';
    ar.onclick = function () { if (!opts.onSaveArchive) return status('Arsip belum tersambung dari cangkang. Proyek tetap tersimpan lokal.');
      opts.onSaveArchive({ name: P().name, kind: 'cad', data: clone(P()), svg: exportSVG(P()) });
      status('Dikirim ke Arsip.'); };
    srow.appendChild(sv); srow.appendChild(ar); side.appendChild(srow);
    side.appendChild(h('h4', '', 'Kerja berat — pintu tugas kantor'));
    side.appendChild(h('div', '', 'Belum jalan di browser; dikirim ke komputer kantor.'));
    ['OpenCascade (boolean B-Rep persis)', 'COLMAP (fotogrametri keliling padat)', 'DWG (baca/tulis LibreDWG)'].forEach(function (j) {
      var b = h('button', '', j); b.style.cssText = 'display:block;width:100%;margin:3px 0;text-align:left';
      b.onclick = function () { if (opts.onHeavyJob) { opts.onHeavyJob({ kind: j, project: clone(P()) });
          status('Tugas kantor terkirim: ' + j); }
        else status('Pintu tugas kantor belum tersambung. ' + j + ' tidak diklaim jalan di browser.'); };
      side.appendChild(b); }); }
  function openHelp() { overlay(function (card, close) {
    card.appendChild(h('h3', '', 'Bantuan perintah APEX CAD'));
    var rows = [['L', 'Garis'], ['PL', 'Polyline (Enter selesai, C tutup)'], ['C', 'Lingkaran'], ['A', 'Busur'],
      ['SPL', 'Spline'], ['REC', 'Persegi'], ['H', 'Hatch'], ['T', 'Teks'], ['DI', 'Dimensi'],
      ['M', 'Pindah'], ['CO', 'Salin'], ['RO', 'Putar (ketik sudut)'], ['MI', 'Cermin'], ['O', 'Offset (ketik jarak)'],
      ['TR', 'Trim: klik ruas yang dibuang'], ['EX', 'Extend: klik ujung yang dipanjangkan'],
      ['F', 'Fillet'], ['CHA', 'Chamfer'], ['AR', 'Array'], ['E', 'Hapus'], ['B', 'Block'], ['I', 'Sisip block'],
      ['U / Ctrl+Z', 'Urungkan'], ['REDO / Ctrl+Y', 'Ulangi'], ['Z', 'Pas tampilan'], ['3D / 2D', 'Ganti tampilan'],
      ['x,y', 'Koordinat titik'], ['angka', 'Jarak / sudut / offset saat alat aktif'], ['Esc', 'Berhenti / Pilih']];
    var grid = h('div', 'grid');
    rows.forEach(function (r) { grid.appendChild(h('div', '', '<b>' + r[0] + '</b> — ' + r[1])); });
    card.appendChild(grid);
    var ok = h('button', 'big', 'Tutup bantuan'); ok.style.marginTop = '12px'; ok.onclick = close;
    card.appendChild(ok); }); }
  /* ---------- baris perintah ---------- */
  function runCommand(raw) { var s = String(raw || '').trim(); if (!s) { finishPoints(); return; }
    var up = s.toUpperCase();
    if (up === 'BANTUAN' || up === 'HELP' || up === '?') { openHelp(); return; }
    var coord = s.match(/^(-?[\d.]+)\s*,\s*(-?[\d.]+)$/);
    if (coord) { toolClick({ x: parseFloat(coord[1]), y: parseFloat(coord[2]) }, {}); return; }
    var num = parseFloat(s.replace(',', '.'));
    if (!isNaN(num) && /^[-+]?[\d.,]+$/.test(s)) {
      if (S.tool === 'rotate' && S.pts.length === 1 && selected().length) { snapshot(); var c = S.pts[0]; S.pts = [];
        selected().forEach(function (x) { Object.assign(x, rotateEntity(x, c, num)); }); commit('Diputar ' + num + '°.'); return; }
      if (S.tool === 'offset') { S.offsetDist = Math.abs(num); status('Jarak offset ' + S.offsetDist + ' m. Klik objek lalu sisi.'); return; }
      if (S.tool === 'fillet' || S.tool === 'chamfer') { S.filletR = Math.abs(num);
        status((S.tool === 'fillet' ? 'Jari-jari fillet ' : 'Jarak chamfer ') + S.filletR + ' m.'); return; }
      if (S.pts.length && ['line', 'polyline', 'circle'].indexOf(S.tool) >= 0) { var from = S.pts[S.pts.length - 1];
        var dirA = S.hover ? ang(from, S.hover) : 0;
        toolClick({ x: from.x + Math.abs(num) * Math.cos(dirA), y: from.y + Math.abs(num) * Math.sin(dirA) }, {}); return; }
      status('Angka diterima: ' + num); return; }
    if (up === 'C' && S.tool === 'polyline' && S.pts.length >= 3) { S.closeNext = true; finishPoints(); return; }
    var tool = ALIASES[up];
    if (!tool) { status('Perintah tidak dikenal: ' + s + ' — ketik BANTUAN.'); return; }
    if (tool === 'undo') return undo(); if (tool === 'redo') return redo();
    if (tool === 'zoomfit') return zoomFit();
    if (tool === 'view3d') return setMode('3d'); if (tool === 'view2d') return setMode('2d');
    if (tool === 'array') { side.classList.add('open'); renderSide(); return status('Array: atur di panel kanan.'); }
    if (tool === 'block') { side.classList.add('open'); return status('Block: pilih objek lalu "Buat dari pilihan" di panel.'); }
    if (tool === 'insert') { side.classList.add('open'); return status('Sisip: pilih block di panel lalu tombol Sisip.'); }
    setTool(tool); }
  cmdIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') { runCommand(cmdIn.value); cmdIn.value = ''; }
    if (e.key === 'Escape') { S.pts = []; S.pending = null; setTool('select'); } });
  root.addEventListener('keydown', function (e) { if (e.target === cmdIn || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
    else if (e.key === 'Enter') finishPoints();
    else if (e.key === 'Escape') { S.pts = []; S.pending = null; setTool('select'); }
    else if (e.key === 'Delete' || e.key === 'Backspace') { if (selected().length) { snapshot();
      var ids = S.sel; P().entities = P().entities.filter(function (x) { return !ids[x.id]; }); S.sel = {}; commit('Terhapus.'); } } });
  root.tabIndex = 0;
  /* ---------- simpan lokal + sinkron Supabase ---------- */
  var saveTimer = null;
  function autosave() { clearTimeout(saveTimer); saveTimer = setTimeout(function () { saveProject(false); }, 900); }
  function projectRecord() { return { id: P().id, name: P().name, version: P().version, baseVersion: P().baseVersion,
    updatedAt: P().updatedAt, deletedAt: P().deletedAt, data: clone(P()) }; }
  function ensureUuid() { if (!isUuid(P().id)) P().id = uuid(); }
  function saveProject(announce) { ensureUuid(); P().updatedAt = new Date().toISOString();
    try { localStorage.setItem('apex-cad-last-id', P().id); } catch (e) {}
    return DB.put('projects', projectRecord()).then(function () {
      queueSync({ table: 'apex_cad_projects', projectId: P().id });
      if (announce) status('Tersimpan lokal: ' + P().name + ' · ' + S.syncStatus);
      return flushSync(); }); }
  function queueSync(item) { item.id = uid('q'); item.at = new Date().toISOString();
    return DB.put('queue', item); }
  function setSync(s) { S.syncStatus = s; renderSide(); }
  function flushSync() { if (!opts.sb || !opts.userId) {
      setSync('Sinkron: belum masuk — tersimpan lokal, antrean jalan sesudah masuk + online.');
      return Promise.resolve(false); }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setSync('Sinkron: offline — antrean lokal aman, jalan otomatis saat online.'); return Promise.resolve(false); }
    return DB.all('queue').then(function (q) { if (!q.length) { setSync('Sinkron: tersinkron ✓'); return true; }
      var chain = Promise.resolve(true);
      q.forEach(function (item) { chain = chain.then(function () { return syncItem(item); }); });
      return chain.then(function () { return DB.all('queue'); }).then(function (left) {
        if (!left.length) setSync('Sinkron: tersinkron ✓'); return !left.length; }); })
      .catch(function (err) { var m = String((err && err.message) || err || '');
        setSync(/jwt|auth|401|403|permission|rls/i.test(m)
          ? 'Sinkron: sesi masuk bermasalah — tersimpan lokal, masuk lagi lalu sinkron jalan.'
          : 'Sinkron: gagal jaringan (' + (m || 'tidak diketahui') + ') — antrean lokal aman, dicoba lagi saat online.');
        return false; }); }
  function syncItem(item) { var sb = opts.sb;
    function tableMissing(err) { return err && /does not exist|not find|schema cache|42P01|PGRST205/i.test(err.message || ''); }
    if (item.table === 'apex_user_assets') {
      return sb.from('apex_user_assets').upsert({ id: item.assetId || undefined, owner: opts.userId || undefined,
        kind: item.kind, name: item.name, data: item.data, updated_at: new Date().toISOString() })
        .then(function (r) { if (r.error) { if (tableMissing(r.error))
              setSync('Sinkron: tabel apex_user_assets belum ada — lokal tetap jalan.'); throw r.error; }
            return DB.del('queue', item.id); }); }
    return DB.get('projects', item.projectId).then(function (rec) { if (!rec) return DB.del('queue', item.id);
      return sb.from('apex_cad_projects').select('id,version,updated_at').eq('id', rec.id).maybeSingle()
        .then(function (r) { if (r.error) { if (tableMissing(r.error))
              setSync('Sinkron: tabel apex_cad_projects belum ada — lokal tetap jalan.'); throw r.error; }
          var remote = r.data;
          if (remote && remote.version > (rec.baseVersion || 0) && remote.version !== rec.version) {
            /* konflik: versi lokal disimpan sebagai salinan, tidak menimpa diam-diam */
            var copy = clone(rec); copy.id = uid('prj'); copy.name = rec.name + ' (konflik lokal)';
            copy.data.id = copy.id; copy.data.name = copy.name;
            return DB.put('projects', copy).then(function () { return DB.del('queue', item.id); })
              .then(function () { setSync('⚠ Konflik sinkron: versi lokal disimpan sebagai "' + copy.name + '". Buka daftar proyek untuk memilih.');
                status('Konflik sinkron — salinan lokal aman: ' + copy.name); }); }
          var nextVersion = (remote ? remote.version : 0) + 1;
          return sb.from('apex_cad_projects').upsert({ id: rec.id, owner: opts.userId || undefined, name: rec.name,
            data: rec.data, version: nextVersion, updated_at: new Date().toISOString(),
            deleted_at: rec.deletedAt || null }).then(function (r2) {
            if (r2.error) throw r2.error;
            rec.version = nextVersion; rec.baseVersion = nextVersion; rec.data.version = nextVersion; rec.data.baseVersion = nextVersion;
            if (P().id === rec.id) { P().version = nextVersion; P().baseVersion = nextVersion; }
            return DB.put('projects', rec).then(function () { return DB.del('queue', item.id); }); }); }); }); }
  function checkSync() { if (!opts.sb || !opts.userId) {
      setSync('Sinkron: belum masuk — tersimpan lokal, antrean jalan sesudah masuk + online.'); return; }
    opts.sb.from('apex_cad_projects').select('id').limit(1).then(function (r) {
      if (r.error) setSync(/does not exist|not find|schema cache|42P01|PGRST205/i.test(r.error.message || '')
        ? 'Sinkron: tabel apex_cad_projects belum ada — lokal tetap jalan penuh.'
        : 'Sinkron: belum bisa (' + (r.error.message || 'galat') + ') — lokal tetap jalan.');
      else { setSync('Sinkron: tersambung.'); flushSync(); } })
      .catch(function () { setSync('Sinkron: offline — antrean lokal aman.'); }); }
  window.addEventListener('online', flushSync);
  /* ---------- overlay umum ---------- */
  function overlay(build) { var ov = h('div', 'ovl'), card = h('div', 'card');
    ov.appendChild(card); stage.appendChild(ov);
    function close() { ov.remove(); }
    /* Di HP lembar bawah: geser turun dari bagian atas kartu untuk menutup. */
    var touchY = null;
    card.addEventListener('touchstart', function (e) { touchY = e.touches[0].clientY; }, { passive: true });
    card.addEventListener('touchend', function (e) { if (touchY === null) return;
      if (e.changedTouches[0].clientY - touchY > 80 && card.scrollTop <= 0) close(); touchY = null; }, { passive: true });
    var x = h('button', '', '✕ Tutup'); x.style.cssText = 'float:right'; x.onclick = close; card.appendChild(x);
    build(card, close); return ov; }
  function field(label, input) { var l = h('label', '', label); l.appendChild(input); return l; }
  function numIn(v, step) { var i = h('input'); i.type = 'number'; i.value = v; i.step = step || '0.1'; return i; }
  function selIn(options, v) { var s = h('select'); options.forEach(function (o) { var op = h('option', '', o[1]);
    op.value = o[0]; if (o[0] === v) op.selected = true; s.appendChild(op); }); return s; }
  function openProjects() { overlay(function (card, close) {
    card.appendChild(h('h3', '', 'Proyek'));
    var nameIn = h('input'); nameIn.type = 'text'; nameIn.value = P().name;
    var nr = h('div', 'row'); nr.appendChild(nameIn);
    var ren = h('button', '', 'Ganti nama'); ren.onclick = function () { P().name = nameIn.value || P().name;
      saveProject(true).then(renderList); }; nr.appendChild(ren);
    var baru = h('button', '', 'Proyek baru'); baru.onclick = function () {
      S.project = newProject('Proyek CAD'); S.sel = {}; S.pts = []; S.pending = null;
      S.undoStack = []; S.redoStack = []; S.activeLayer = 'Denah'; close(); setMode('2d'); zoomFit();
      commit('Proyek baru kosong (2D).'); };
    nr.appendChild(baru); card.appendChild(nr);
    var list = h('div', '', 'Memuat…'); card.appendChild(list);
    function renderList() { return DB.all('projects').then(function (rows) { list.innerHTML = '';
      rows.filter(function (r) { return !r.deletedAt; })
        .sort(function (a, b) { return String(b.updatedAt).localeCompare(String(a.updatedAt)); })
        .forEach(function (r) { var row = h('div', 'row');
          row.appendChild(h('span', '', '<b>' + esc(r.name) + '</b> · v' + (r.version || 1) + ' · ' +
            String(r.updatedAt || '').slice(0, 16).replace('T', ' ')));
          var open = h('button', '', 'Buka'); open.onclick = function () { S.project = clone(r.data);
            if (!isUuid(S.project.id)) S.project.id = r.id;
            try { localStorage.setItem('apex-cad-last-id', S.project.id); } catch (e) {}
            S.sel = {}; S.undoStack = []; S.redoStack = []; close();
            setMode(S.project.entities.some(function (x) { return x.type === 'solid'; }) ? S.mode : '2d');
            zoomFit(); commit('Dibuka: ' + r.name); };
          var del = h('button', '', 'Hapus'); del.title = 'Hapus lunak (soft delete, bisa dipulihkan dari data)';
          del.onclick = function () { r.deletedAt = new Date().toISOString(); r.data.deletedAt = r.deletedAt;
            DB.put('projects', r).then(function () { queueSync({ table: 'apex_cad_projects', projectId: r.id }); flushSync(); });
            row.remove(); status('Dihapus lunak: ' + r.name); };
          row.appendChild(open); row.appendChild(del); list.appendChild(row); });
      if (!list.children.length) list.textContent = 'Belum ada proyek tersimpan.'; }); }
    renderList();
    card.appendChild(h('h4', '', 'Ekspor'));
    var er = h('div', 'row');
    [['DXF', function () { download(P().name + '.dxf', exportDXF(P())); }],
     ['SVG', function () { download(P().name + '.svg', exportSVG(P()), 'image/svg+xml'); }],
     ['PNG', function () { var wasMode = S.mode; if (wasMode !== '2d') setMode('2d'); draw();
        cv.toBlob(function (b) { download(P().name + '.png', b); if (wasMode === '3d') setMode('3d'); }); }],
     ['PDF', function () { download(P().name + '.pdf', exportPDF(P()), 'application/pdf'); }],
     ['IFC', function () { download(P().name + '.ifc', exportIFC(P())); }],
     ['STL', function () { download(P().name + '.stl', exportSTL(P())); }],
     ['GLB', function () { download(P().name + '.glb', new Blob([exportGLB(P())], { type: 'model/gltf-binary' })); }],
     ['.apex JSON', function () { download(P().name + '.apex', JSON.stringify(P(), null, 1), 'application/json'); }]]
    .forEach(function (x) { var b = h('button', '', x[0]); b.onclick = x[1]; er.appendChild(b); });
    card.appendChild(er);
    card.appendChild(h('h4', '', 'Impor DXF dasar / .apex JSON'));
    var file = h('input'); file.type = 'file'; file.accept = '.dxf,.apex,.json';
    file.onchange = function () { var f = file.files[0]; if (!f) return;
      f.text().then(function (txt) { snapshot();
        if (/\.dxf$/i.test(f.name)) { var ents = importDXF(txt);
          ents.forEach(function (e) { if (!P().layers.find(function (l) { return l.name === e.layer; }))
            P().layers.push({ name: e.layer, color: '#888888', visible: true, locked: false }); });
          P().entities = P().entities.concat(ents); close(); zoomFit(); commit('Impor DXF: ' + ents.length + ' entitas.'); }
        else { try { var o = JSON.parse(txt); if (o.entities) { S.project = Object.assign(newProject(o.name), o);
            close(); zoomFit(); commit('Impor .apex selesai.'); } else status('Berkas .apex tidak dikenal.'); }
          catch (err) { status('Gagal membaca berkas: ' + err.message); } } }); };
    card.appendChild(file); }); }
  /* ---------- Wizard 7 langkah ---------- */
  function openWizard() { var step = 0;
    var v = { width: 8, depth: 10, wallH: 3.2, roofType: 'pelana', roofH: 1.8, doorW: 0.9, doorH: 2.1,
      winW: 1.2, winH: 1.2, sill: 0.9, windowsFront: 2, windowsSide: 2, terrace: true, terraceDepth: 1.8 };
    overlay(function (card, close) { var body = h('div'); card.appendChild(body);
      function render() { body.innerHTML = '';
        body.appendChild(h('h3', '', 'Wizard Gambar 3D Arsitektur — langkah ' + (step + 1) + ' / 7'));
        var grid = h('div', 'grid'); body.appendChild(grid);
        function nf(key, label, stepv) { var i = numIn(v[key], stepv);
          i.onchange = function () { v[key] = parseFloat(i.value) || v[key]; }; grid.appendChild(field(label, i)); }
        if (step === 0) { nf('width', 'Lebar rumah (m)'); nf('depth', 'Panjang rumah (m)');
          body.appendChild(h('p', '', 'Denah persegi 1 lantai. Hasilnya entitas biasa — bisa dilanjutkan manual.')); }
        if (step === 1) { nf('wallH', 'Tinggi dinding (m)'); }
        if (step === 2) { var rs = selIn([['pelana', 'Atap pelana'], ['limas', 'Atap limas']], v.roofType);
          rs.onchange = function () { v.roofType = rs.value; }; grid.appendChild(field('Jenis atap', rs));
          nf('roofH', 'Tinggi atap (m)'); }
        if (step === 3) { nf('doorW', 'Lebar pintu (m)'); nf('doorH', 'Tinggi pintu (m)'); }
        if (step === 4) { nf('windowsFront', 'Jendela depan (buah)', '1'); nf('windowsSide', 'Jendela tiap sisi (buah)', '1');
          nf('winW', 'Lebar jendela (m)'); nf('winH', 'Tinggi jendela (m)'); nf('sill', 'Ambang jendela (m)'); }
        if (step === 5) { var ts = selIn([['ya', 'Pakai teras'], ['tidak', 'Tanpa teras']], v.terrace ? 'ya' : 'tidak');
          ts.onchange = function () { v.terrace = ts.value === 'ya'; }; grid.appendChild(field('Teras depan', ts));
          nf('terraceDepth', 'Dalam teras (m)'); }
        if (step === 6) body.appendChild(h('p', '', 'Rumah ' + v.width + '×' + v.depth + ' m · dinding ' + v.wallH +
          ' m · atap ' + v.roofType + ' ' + v.roofH + ' m · pintu ' + v.doorW + '×' + v.doorH +
          ' · jendela depan ' + v.windowsFront + ', sisi ' + v.windowsSide + (v.terrace ? ' · teras ' + v.terraceDepth + ' m' : ' · tanpa teras') +
          '. Dinding berbukaan pintu/jendela + sekat dalam + denah + dimensi.'));
        var nav = h('div', 'row'); nav.style.marginTop = '12px';
        if (step > 0) { var back = h('button', '', '← Kembali'); back.onclick = function () { step--; render(); }; nav.appendChild(back); }
        if (step < 6) { var next = h('button', 'big', 'Lanjut →'); next.onclick = function () { step++; render(); }; nav.appendChild(next); }
        else { var go = h('button', 'big', 'Buat Rumah 3D'); go.onclick = function () { snapshot();
            P().entities = P().entities.concat(wizardHouse(v));
            ['Lantai', 'Teras'].forEach(function (n) { if (!P().layers.find(function (l) { return l.name === n; }))
              P().layers.push({ name: n, color: '#999999', visible: true, locked: false }); });
            close(); zoomFit(); setMode('3d'); commit('Rumah wizard jadi. Lanjutkan manual di 2D/3D sesuka hati.'); };
          nav.appendChild(go); }
        body.appendChild(nav); }
      render(); }); }
  /* ---------- Foto ke 3D 4 Sisi ---------- */
  function openFoto() { var sides = { depan: {}, belakang: {}, kiri: {}, kanan: {} };
    overlay(function (card, close) {
      card.appendChild(h('h3', '', 'Foto ke 3D — 4 Sisi'));
      card.appendChild(h('p', '', 'Unggah 4 foto, geser 4 titik sudut ke sudut bangunan, deteksi bukaan, lalu Jadikan 3D.'));
      var grid = h('div', 'grid'); card.appendChild(grid);
      ['depan', 'belakang', 'kiri', 'kanan'].forEach(function (sideName) { var s = sides[sideName];
        s.corners = [[0.08, 0.1], [0.92, 0.1], [0.92, 0.92], [0.08, 0.92]]; s.openings = [];
        var box = h('div', 'foto'); box.appendChild(h('b', '', 'Sisi ' + sideName));
        var file = h('input'); file.type = 'file'; file.accept = 'image/*';
        var cvs = h('canvas'); cvs.width = 320; cvs.height = 200;
        var listEl = h('div', '', ''); s.listEl = listEl;
        function paint() { var ctx = cvs.getContext('2d'); ctx.fillStyle = '#0d1119'; ctx.fillRect(0, 0, 320, 200);
          if (s.img) ctx.drawImage(s.img, 0, 0, 320, 200);
          ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 2; ctx.beginPath();
          s.corners.forEach(function (c, i) { var x = c[0] * 320, y = c[1] * 200;
            if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.closePath(); ctx.stroke();
          s.corners.forEach(function (c) { ctx.fillStyle = '#ffb020';
            ctx.beginPath(); ctx.arc(c[0] * 320, c[1] * 200, 8, 0, Math.PI * 2); ctx.fill(); });
          ctx.strokeStyle = '#7CFC9A';
          (s.openings || []).forEach(function (o) { if (o.accept === false) return;
            ctx.strokeRect(o.x * 320, o.y * 200, o.w * 320, o.h * 200); }); }
        s.paint = paint; paint();
        file.onchange = function () { var f = file.files[0]; if (!f) return;
          var rd = new FileReader();
          rd.onload = function () { s.tex = rd.result; var img = new Image();
            img.onload = function () { s.img = img; paint();
              DB.put('files', { id: uid('foto'), name: f.name, side: sideName, dataUrl: s.tex, at: new Date().toISOString() }); };
            img.src = s.tex; };
          rd.readAsDataURL(f); };
        var dragCorner = -1;
        cvs.addEventListener('pointerdown', function (e) { var r = cvs.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, best = 1e9;
          s.corners.forEach(function (c, i) { var d = Math.hypot(c[0] - x, c[1] - y); if (d < best) { best = d; dragCorner = i; } });
          cvs.setPointerCapture(e.pointerId); });
        cvs.addEventListener('pointermove', function (e) { if (dragCorner < 0) return;
          var r = cvs.getBoundingClientRect();
          s.corners[dragCorner] = [Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)),
            Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))]; paint(); });
        cvs.addEventListener('pointerup', function () { dragCorner = -1; });
        box.appendChild(file); box.appendChild(cvs); box.appendChild(listEl); grid.appendChild(box); });
      var opts2 = h('div', 'grid'); opts2.style.marginTop = '10px';
      var wIn = numIn(8), hIn = numIn(3.2), dIn = numIn(9);
      var roofSel = selIn([['pelana', 'Atap pelana'], ['limas', 'Atap limas']], 'pelana');
      opts2.appendChild(field('Lebar depan (m)', wIn)); opts2.appendChild(field('Tinggi dinding (m)', hIn));
      opts2.appendChild(field('Panjang / dalam (m)', dIn)); opts2.appendChild(field('Atap', roofSel));
      card.appendChild(opts2);
      var row = h('div', 'row'); row.style.marginTop = '12px';
      var det = h('button', '', 'Deteksi bukaan dari kontras');
      det.onclick = function () { var any = false;
        Object.keys(sides).forEach(function (sn) { var s = sides[sn]; if (!s.img) return; any = true;
          var off = document.createElement('canvas'); off.width = 320; off.height = 200;
          var ctx = off.getContext('2d'); ctx.drawImage(s.img, 0, 0, 320, 200);
          /* potong ke kotak sudut agar deteksi fokus fasad */
          var xs = s.corners.map(function (c) { return c[0]; }), ys = s.corners.map(function (c) { return c[1]; });
          var x0 = Math.min.apply(null, xs) * 320, x1 = Math.max.apply(null, xs) * 320;
          var y0 = Math.min.apply(null, ys) * 200, y1 = Math.max.apply(null, ys) * 200;
          var crop = ctx.getImageData(x0, y0, Math.max(8, x1 - x0), Math.max(8, y1 - y0));
          var ops = detectOpenings(crop);
          s.openings = ops.map(function (o) { return { x: (x0 + o.x * (x1 - x0)) / 320, y: (y0 + o.y * (y1 - y0)) / 200,
            w: o.w * (x1 - x0) / 320, h: o.h * (y1 - y0) / 200, kind: o.kind, accept: true }; });
          s.listEl.innerHTML = '';
          if (!s.openings.length) s.listEl.textContent = 'Tidak ada bukaan terdeteksi.';
          s.openings.forEach(function (o, i) { var lab = h('label', '');
            var cb = h('input'); cb.type = 'checkbox'; cb.checked = true;
            cb.onchange = function () { o.accept = cb.checked; s.paint(); };
            lab.appendChild(cb); lab.appendChild(document.createTextNode(' ' + o.kind + ' ' + (i + 1) + ' (terima/tolak)'));
            s.listEl.appendChild(lab); });
          s.paint(); });
        status(any ? 'Deteksi selesai — centang terima/tolak tiap bukaan.' : 'Unggah foto dulu.'); };
      var go = h('button', 'big', 'Jadikan 3D');
      go.onclick = function () { snapshot();
        var modelSides = {}; Object.keys(sides).forEach(function (sn) {
          modelSides[sn] = { tex: sides[sn].tex || null, openings: sides[sn].openings || [] }; });
        P().entities = P().entities.concat(fotoToModel({ width: parseFloat(wIn.value) || 8,
          depth: parseFloat(dIn.value) || 9, wallH: parseFloat(hIn.value) || 3.2,
          roofType: roofSel.value, sides: modelSides }));
        close(); zoomFit(); setMode('3d');
        commit('Model massa foto 4 sisi jadi (dinding + bukaan + atap bertekstur foto). Lanjutkan manual.'); };
      row.appendChild(det); row.appendChild(go); card.appendChild(row); }); }
  /* ---------- ukuran / awal ---------- */
  function resize() { [cv, cv3].forEach(function (c) { var r = stage.getBoundingClientRect();
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = Math.max(50, Math.round(r.width * dpr)); c.height = Math.max(50, Math.round(r.height * dpr));
      var ctx = c.getContext('2d'); if (ctx && c === cv) ctx.setTransform(dpr, 0, 0, dpr, 0, 0); });
    draw(); }
  var ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(stage); window.addEventListener('resize', resize);
  DB.all('assets').then(function (rows) { rows.forEach(function (r) { if (r.kind === 'block') S.userBlocks[r.name] = r.data; });
    renderSide(); });
  renderSide(); setTool('select'); resize(); checkSync();
  (function loadLast() { var lastId = null;
    try { lastId = localStorage.getItem('apex-cad-last-id'); } catch (e) {}
    DB.all('projects').then(function (rows) { if (S.destroyed) return;
      var alive = rows.filter(function (r) { return !r.deletedAt && r.data; })
        .sort(function (a, b) { return String(b.updatedAt).localeCompare(String(a.updatedAt)); });
      var rec = alive.find(function (r) { return r.id === lastId; }) || alive[0];
      if (!rec) return;
      S.project = clone(rec.data); if (!isUuid(S.project.id)) S.project.id = rec.id;
      S.sel = {}; S.undoStack = []; S.redoStack = [];
      setMode(S.project.entities.some(function (x) { return x.type === 'solid'; }) ? '3d' : '2d');
      zoomFit(); renderSide();
      status('Proyek terakhir dimuat: ' + S.project.name); }).catch(function () {}); })();
  /* Langsung layar penuh sampai penuh di SEMUA lebar (HP/tablet/komputer,
     termasuk HP yang terbaca lebar/desktop-site); ← Keluar untuk kembali. */
  setFull(true, false);
  status('APEX CAD siap. Wizard / Foto 4 Sisi / gambar manual. Ketik BANTUAN untuk alias.');
  var api = { unmount: function () { S.destroyed = true; if (ro) ro.disconnect();
      setFull(false); document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('resize', resize); window.removeEventListener('online', flushSync); el.innerHTML = ''; },
    getProject: function () { return clone(P()); },
    setProject: function (p) { S.project = Object.assign(newProject(p && p.name), p || {}); S.sel = {}; zoomFit(); commit('Proyek dimuat.'); },
    save: function () { return saveProject(true); }, core: Core };
  el._apexCAD = api; return api; }
global.ApexCAD = { mount: mount, core: Core, version: '9.0.0', percent: '93,3%' };
})(typeof window !== 'undefined' ? window : globalThis);
