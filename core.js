var W = { brake: 3, accel: 2, over: 0.5, phone: 4 };
var TIP = { brake: 'Harsh braking: coach following distance and anticipation.', accel: 'Harsh acceleration: coach smooth starts and gentler throttle.', over: 'Overspeed: review speed limits on their routes and set in-cab alerts.', phone: 'Phone use while driving: reinforce the policy and review device settings.' };
function parse(text) {
  var rows = [], bad = 0;
  String(text || '').split(/\r?\n/).forEach(function (l, i) {
    if (!l.trim()) return; var p = l.split(',').map(function (x) { return x.trim(); }), n = p.slice(1, 6).map(Number);
    if (i === 0 && isNaN(n[0])) return;
    if (!p[0] || p.length < 6 || n.some(isNaN) || n[0] <= 0) { bad++; return; }
    rows.push({ d: p[0], km: n[0], brake: n[1], accel: n[2], over: n[3], phone: n[4] });
  });
  return { rows: rows, bad: bad };
}
function score(t) {
  var f = 100 / t.km, terms = { brake: W.brake * t.brake * f, accel: W.accel * t.accel * f, over: W.over * t.over * f, phone: W.phone * t.phone * f };
  var pen = terms.brake + terms.accel + terms.over + terms.phone, top = Object.keys(terms).sort(function (a, b) { return terms[b] - terms[a]; })[0];
  return { score: Math.round(Math.max(0, 100 - pen) * 10) / 10, top: top, terms: terms };
}
function drivers(rows) {
  var m = {}; rows.forEach(function (r) { var x = m[r.d] = m[r.d] || { d: r.d, km: 0, brake: 0, accel: 0, over: 0, phone: 0, trips: 0 }; x.km += r.km; x.brake += r.brake; x.accel += r.accel; x.over += r.over; x.phone += r.phone; x.trips++; });
  return Object.keys(m).map(function (k) { var x = m[k], s = score(x); return { d: x.d, km: x.km, trips: x.trips, score: s.score, top: s.top, tier: s.score >= 80 ? 'Good' : s.score >= 60 ? 'Coach' : 'Urgent' }; }).sort(function (a, b) { return a.score - b.score; });
}
function run(inputs) {
  var p = parse(inputs[0]); if (!p.rows.length) return { error: 'Use: driver, km, harsh_brake, harsh_accel, overspeed_min, phone_min' };
  var r = drivers(p.rows), urgent = r.filter(function (x) { return x.tier === 'Urgent'; }).length, avg = Math.round(r.reduce(function (a, x) { return a + x.score; }, 0) / r.length * 10) / 10;
  return {
    stats: [['drivers', r.length], ['urgent', urgent], ['coach', r.filter(function (x) { return x.tier === 'Coach'; }).length], ['average score', avg]],
    table: { head: ['Driver', 'Trips', 'Km', 'Score', 'Tier'], rows: r.map(function (x) { return [x.d, x.trips, x.km, x.score, x.tier]; }) },
    items: r.filter(function (x) { return x.tier !== 'Good'; }).map(function (x) { return { sev: x.tier === 'Urgent' ? 'high' : 'medium', title: x.d + ' (' + x.score + ', ' + x.tier + ')', text: TIP[x.top] }; }).concat(r.every(function (x) { return x.tier === 'Good'; }) ? [{ sev: 'ok', title: 'Every driver is in the good tier', text: 'Keep monitoring trends week to week.' }] : [])
  };
}
var SAMPLE_INPUTS = ['driver,km,harsh_brake,harsh_accel,overspeed_min,phone_min\nAsha,120,1,1,5,0\nAsha,80,0,1,0,0\nRavi,100,6,4,30,10\nMeena,150,2,2,10,2\nKaran,60,3,2,12,3'];
