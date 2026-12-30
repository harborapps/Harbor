// Dirt Exotic Racing: the stages. Change a seed and you get a different road.
(function (G) {
  'use strict';
  const forest = {
    id: 'forest', name: 'Hollow Pines', where: 'Forest gravel, late afternoon', surface: 'Gravel', seed: 2207, length: 4300, hw: 3.4,
    mu: .8, muOff: .58, rollOff: .11, peak: [.17, .2], rough: .022, verge: -.16, roll: .075, climb: 0, jumps: 5, hill: [20, 120], valley: 0,
    trees: 135, rocks: 3, open: .16, birch: .3, barriers: false, snow: false, night: false
  };
  const pass = {
    id: 'pass', name: 'Kestrel Col', where: 'Mountain snow, night', surface: 'Snow', seed: 411, length: 4200, hw: 3.6,
    mu: .63, muOff: .46, rollOff: .14, peak: [.15, .19], rough: .012, verge: .5, roll: .03, climb: .075, jumps: 1, hill: [62, 170], valley: 14,
    trees: 48, rocks: 6, open: .42, birch: 0, barriers: true, snow: true, night: true, switchbacks: [[.14, .44], [.66, .84]]
  };
  function today(date) {
    const d = date || new Date(), key = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    const snow = key % 2 === 0, base = snow ? pass : forest;
    return Object.assign({}, base, { id: 'daily', key, name: "Today's road", where: snow ? 'Snow, moonlit. New at midnight' : 'Gravel, afternoon. New at midnight', seed: (key * 31) % 1000003, length: 2600, switchbacks: snow ? [[.35, .6]] : null, jumps: snow ? 2 : 3 });
  }
  // 1,000 points for matching the target time, more for beating it, plus up to 200 for bringing the car home clean
  const points = (par, secs, dmg) => Math.round(1000 * Math.pow(par * 1.02 / secs, 1.5) + 200 * (1 - Math.min(100, Math.max(0, dmg)) / 100));
  // Times to beat, in milliseconds. Set by the developer as goals, not driven, and always labelled that way.
  // 2:50 and 3:45 plus 0.025%. The daily road's is 14% under that day's Skarv R gold time, plus the same 0.025%.
  const TARGETS = { name: 'God', car: 'skarv', forest: 170043, pass: 225056 };
  const target = (cfg, par) => TARGETS[cfg.id] || Math.round(par * 1.02 * .86 * 1.00025 * 1000);
  G.Rally = Object.assign(G.Rally || {}, { STAGES: [forest, pass], today, points, TARGETS, target });
})(typeof globalThis !== 'undefined' ? globalThis : self);
