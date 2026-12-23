/* Wonder quest: pictures and lessons.
   window.illustrate(spec) returns a teaching picture as HTML (used when an answer is wrong).
   window.LESSONS is the list of interactive lessons, each with mount(el). */
(function () {
  const M = window.MAPS;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const NAMEFIX = { 'United States of America': 'United States', 'Somaliland': 'Somalia', 'N. Cyprus': 'Cyprus', 'Dem. Rep. Congo': 'DR Congo', 'Central African Rep.': 'Central African Republic',
    'S. Sudan': 'South Sudan', 'Bosnia and Herz.': 'Bosnia and Herzegovina', 'Dominican Rep.': 'Dominican Republic', 'Eq. Guinea': 'Equatorial Guinea', 'W. Sahara': 'Western Sahara',
    'Solomon Is.': 'Solomon Islands', 'Falkland Is.': 'Falkland Islands', 'Turkey': 'Türkiye', 'eSwatini': 'Eswatini', 'Fr. S. Antarctic Lands': 'French Southern Lands' };
  M.world.c.forEach(r => { r[0] = NAMEFIX[r[0]] || r[0]; });
  const X = lon => Math.round((lon + 170) * 1000 / 360), Y = lat => Math.round((85 - lat) * 1000 / 360);
  const flagOf = iso => iso ? String.fromCodePoint(...[...iso].map(c => 0x1F1E6 + c.charCodeAt(0) - 65)) : '';
  const PINS = { Singapore: [103.8, 1.35] };
  const CC = { Africa: '#FFB86B', Asia: '#FF8FA3', Europe: '#B79CFF', 'North America': '#7CCB7A', 'South America': '#FFD84D', Oceania: '#5CC8D6', Antarctica: '#F4F7FB' };
  const PALE = '#E3E8EF', HOT = '#FF6B5E', SEA = '#CFE8FA';
  const OCEANS = [['Pacific Ocean', -132, 2], ['Pacific Ocean', 163, 22], ['Atlantic Ocean', -36, 28], ['Indian Ocean', 78, -30], ['Southern Ocean', 30, -60], ['Arctic Ocean', 0, 81]];
  const CONT_AT = [['Africa', 20, 8], ['Asia', 92, 46], ['Europe', 18, 52], ['North America', -102, 46], ['South America', -60, -12], ['Oceania', 134, -25], ['Antarctica', 60, -80]];
  const contOf = n => (M.world.c.find(r => r[0] === n) || [])[1];
  const fig = (svg, cap) => `<figure class="illu">${svg}${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;

  /* ── world map ── */
  function worldSvg(o = {}) {
    const hi = o.hi, hc = hi && contOf(hi); let pin = '';
    const land = M.world.c.map(([n, c, iso, cx, cy, d]) => {
      let fill = CC[c], op = 1;
      if (hi) { if (n === hi) { fill = HOT; if (!pin) pin = `<circle cx="${cx}" cy="${cy}" r="16" fill="none" stroke="#182A4A" stroke-width="3"/>`; } else if (c === hc) op = .45; else fill = PALE; }
      else if (o.cont) { if (c !== o.cont) fill = PALE; }
      else if (o.ocean || o.equator) fill = '#EDE7D3';
      return `<path d="${d}" fill="${fill}" fill-opacity="${op}" data-n="${esc(n)}" data-c="${c}" data-i="${iso}"/>`;
    }).join('');
    if (hi && !pin && PINS[hi]) pin = `<circle cx="${X(PINS[hi][0])}" cy="${Y(PINS[hi][1])}" r="6" fill="${HOT}"/><circle cx="${X(PINS[hi][0])}" cy="${Y(PINS[hi][1])}" r="16" fill="none" stroke="#182A4A" stroke-width="3"/>`;
    let text = '';
    if (o.ocean || o.labels) text += OCEANS.map(([n, lo, la]) => `<text x="${X(lo)}" y="${Y(la)}" class="sea${o.ocean === n ? ' on' : ''}">${n}</text>`).join('');
    if (o.labels || (o.cont && !hi)) text += CONT_AT.filter(c => o.labels || c[0] === o.cont).map(([n, lo, la]) => `<text x="${X(lo)}" y="${Y(la)}" class="lab">${n === 'Oceania' ? 'Australia / Oceania' : n}</text>`).join('');
    if (o.equator) text += `<line x1="0" x2="1000" y1="${Y(0)}" y2="${Y(0)}" stroke="${HOT}" stroke-width="3" stroke-dasharray="10 6"/><text x="500" y="${Y(0) - 8}" class="lab" fill="${HOT}">Equator</text><text x="500" y="${Y(45)}" class="sea on">Northern Hemisphere</text><text x="500" y="${Y(-45)}" class="sea on">Southern Hemisphere</text>`;
    return `<svg class="map" viewBox="0 0 1000 486" role="img" aria-label="Map of the world"><rect width="1000" height="486" fill="${SEA}"/><g stroke="#fff" stroke-width=".6" stroke-linejoin="round">${land}</g>${pin}${text}</svg>`;
  }
  function worldCap(o) {
    if (o.hi) { const r = M.world.c.find(x => x[0] === o.hi), c = r ? r[1] : ''; const f = r ? flagOf(r[2]) : ''; return `${f} <b>${esc(o.hi)}</b>${c ? ` is in ${c === 'Oceania' ? 'Oceania, the same region as Australia' : c}` : ''}.`; }
    if (o.cont) return `<b>${o.cont === 'Oceania' ? 'Australia / Oceania' : o.cont}</b> is the coloured part of the map.`;
    if (o.ocean && o.ocean !== 'all') return `The <b>${o.ocean}</b> is labelled in red.`;
    if (o.ocean) return 'There are 5 oceans: Pacific, Atlantic, Indian, Southern and Arctic.';
    if (o.equator) return 'The equator is an imaginary line around the middle of the Earth. Australia is in the southern half.';
    return 'The 7 continents, each in its own colour.';
  }

  /* ── Australia ── */
  const SC = ['#FFD84D', '#FFB86B', '#B79CFF', '#FF8FA3', '#7CCB7A', '#5CC8D6', '#9CC2FF', '#FF6B5E'];
  const SFACT = { 'Western Australia': 'It is the biggest state. It covers about one third of Australia, and Perth is its capital.', 'Northern Territory': 'It is a territory, not a state. Uluru and Kakadu are here.',
    'South Australia': 'It is famous for its deserts and the long Murray River reaching the sea.', 'Queensland': 'The Great Barrier Reef runs along its coast.',
    'New South Wales': 'More people live here than in any other state. Sydney is Australia’s biggest city.', 'Victoria': 'It is the smallest state on the mainland.',
    'Tasmania': 'It is an island state, south of the mainland.', 'Australian Capital Territory': 'It is a small territory inside New South Wales. Canberra, the capital of Australia, is here.' };
  function ausSvg(o = {}) {
    const A = M.aus, hi = o.hi;
    const land = A.s.map(([n, ab, cap, cx, cy, lx, ly, d], i) => `<path d="${d}" fill="${hi ? (n === hi ? HOT : PALE) : SC[i]}" data-s="${n}"/>`).join('');
    const caps = A.s.map(([n, ab, cap, cx, cy]) => {
      const on = !hi || n === hi, left = cap === 'Perth' || cap === 'Adelaide' || cap === 'Melbourne';
      return `<g data-s="${n}"><circle cx="${cx}" cy="${cy}" r="${n === 'Australian Capital Territory' ? 11 : 9}" fill="transparent"/><circle cx="${cx}" cy="${cy}" r="5" fill="#182A4A" stroke="#fff" stroke-width="2"/>${o.caps && on ? `<text x="${cx + (left ? -9 : 9)}" y="${cy + (cap === 'Canberra' ? 16 : cap === 'Sydney' ? -4 : 5)}" class="cap" text-anchor="${left ? 'end' : 'start'}">${cap}</text>` : ''}</g>`;
    }).join('');
    const labs = o.labels ? A.s.filter(s => s[1] !== 'ACT').map(([n, ab, , , , lx, ly]) => `<text x="${lx}" y="${ly}" class="lab">${ab}</text>`).join('') : '';
    return `<svg class="map" viewBox="-40 -10 690 ${A.h + 30}" role="img" aria-label="Map of Australia"><rect x="-40" y="-10" width="690" height="${A.h + 30}" fill="${SEA}"/><g stroke="#fff" stroke-width="1.5" stroke-linejoin="round">${land}</g>${labs}${caps}
      <g transform="translate(12,${A.h - 50})"><circle r="24" cx="24" cy="24" fill="#fff" stroke="#182A4A" stroke-width="2"/><path d="M24 6l6 18h-12z" fill="${HOT}"/><path d="M24 42l6-18h-12z" fill="#182A4A"/><text x="24" y="-2" class="cap" text-anchor="middle">N</text></g></svg>`;
  }
  const ausCap = o => { const s = M.aus.s.find(x => x[0] === o.hi); return s ? `<b>${s[0]}</b> (${s[1]}). Capital city: <b>${s[2]}</b>.` : 'Australia has 6 states and 2 mainland territories. The dots are the capital cities.'; };

  /* ── clock ── */
  const timeWords = (h, m) => { const n = h % 12 === 0 ? 12 : h % 12, nx = n === 12 ? 1 : n + 1;
    return m === 0 ? `${n} o’clock` : m === 15 ? `quarter past ${n}` : m === 30 ? `half past ${n}` : m === 45 ? `quarter to ${nx}` : m < 30 ? `${m} minutes past ${n}` : `${60 - m} minutes to ${nx}`; };
  const digital = (h, m) => `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, '0')}`;
  function clockSvg(h, m, mins) {
    const pt = (deg, r) => [100 + r * Math.sin(deg * Math.PI / 180), 100 - r * Math.cos(deg * Math.PI / 180)];
    let s = '';
    for (let i = 0; i < 60; i++) { const [x1, y1] = pt(i * 6, i % 5 ? 76 : 72), [x2, y2] = pt(i * 6, 80); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#182A4A" stroke-width="${i % 5 ? 1 : 2.5}"/>`; }
    for (let n = 1; n <= 12; n++) { const [x, y] = pt(n * 30, 60); s += `<text x="${x}" y="${y + 6}" class="num">${n}</text>`; if (mins) { const [a, b] = pt(n * 30, 94); s += `<text x="${a}" y="${b + 3.5}" class="min">${n * 5 % 60 || '00'}</text>`; } }
    const [hx, hy] = pt((h % 12 + m / 60) * 30, 38), [mx, my] = pt(m * 6, 66);
    return `<svg class="clockface" viewBox="-6 -6 212 212" role="img" aria-label="Clock showing ${digital(h, m)}"><circle cx="100" cy="100" r="${mins ? 104 : 84}" fill="#FFF6D6" stroke="none"/><circle cx="100" cy="100" r="84" fill="#fff" stroke="#182A4A" stroke-width="4"/>${s}
      <line x1="100" y1="100" x2="${hx}" y2="${hy}" stroke="${HOT}" stroke-width="7" stroke-linecap="round"/><line x1="100" y1="100" x2="${mx}" y2="${my}" stroke="#2E90FA" stroke-width="4.5" stroke-linecap="round"/><circle cx="100" cy="100" r="5" fill="#182A4A"/></svg>`;
  }

  /* ── fractions, arrays, blocks, number line, shapes ── */
  const FR = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['quarter', 'quarters'], 5: ['fifth', 'fifths'], 8: ['eighth', 'eighths'], 10: ['tenth', 'tenths'] };
  const NW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  function fracSvg(d, on) {
    const set = typeof on === 'number' ? new Set(Array.from({ length: on }, (_, i) => i)) : on; let s = '';
    for (let k = 0; k < d; k++) { const a0 = k / d * 2 * Math.PI - Math.PI / 2, a1 = (k + 1) / d * 2 * Math.PI - Math.PI / 2;
      s += `<path data-slice="${k}" d="M100 100L${100 + 86 * Math.cos(a0)} ${100 + 86 * Math.sin(a0)}A86 86 0 0 1 ${100 + 86 * Math.cos(a1)} ${100 + 86 * Math.sin(a1)}Z" fill="${set.has(k) ? '#FFC83D' : '#fff'}" stroke="#182A4A" stroke-width="3" stroke-linejoin="round"/>`; }
    return `<svg class="pie" viewBox="0 0 200 200" role="img" aria-label="A circle cut into ${d} equal parts">${s}</svg>`;
  }
  const arrayHtml = (a, b) => `<div class="array" style="grid-template-columns:repeat(${b},14px)" aria-hidden="true">${'<i></i>'.repeat(a * b)}</div>`;
  function blocksSvg(n) {
    const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10, id = 'g' + Math.random().toString(36).slice(2, 8);
    let s = '', y = 4;
    for (let i = 0; i < h; i++) s += `<rect x="${4 + i * 56}" y="${y}" width="50" height="50" fill="url(#${id})" stroke="#182A4A" stroke-width="2"/>`;
    if (h) y += 62;
    for (let i = 0; i < t; i++) s += `<rect x="${4 + i * 12}" y="${y}" width="5" height="50" fill="url(#${id})" stroke="#182A4A" stroke-width="1.5"/>`;
    const ox = 4 + t * 12 + (t ? 14 : 0);
    for (let i = 0; i < o; i++) s += `<rect x="${ox + (i % 5) * 12}" y="${y + 30 + Math.floor(i / 5) * -14 + 12}" width="7" height="7" fill="#FFC83D" stroke="#182A4A" stroke-width="1.5"/>`;
    return `<svg class="blocks" viewBox="0 0 512 ${y + 56}" role="img" aria-label="${h} hundreds, ${t} tens and ${o} ones"><defs><pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#8FC7FF"/><path d="M5 0H0V5" fill="none" stroke="#182A4A" stroke-width=".5"/></pattern></defs>${s}</svg>`;
  }
  function lineSvg(n, step) {
    const lo = Math.floor(n / step) * step, hi = lo + step, x = v => 20 + (v - lo) / step * 260, r = Math.round(n / step) * step; let s = '';
    for (let i = 0; i <= 10; i++) { const v = lo + i * step / 10; s += `<line x1="${x(v)}" x2="${x(v)}" y1="${i % 5 ? 34 : 28}" y2="46" stroke="#182A4A" stroke-width="${i % 5 ? 1.5 : 3}"/>`; }
    return `<svg class="nline" viewBox="0 0 300 84" role="img" aria-label="Number line from ${lo} to ${hi}"><line x1="20" x2="280" y1="40" y2="40" stroke="#182A4A" stroke-width="3"/>${s}
      <text x="20" y="66" class="num">${lo}</text><text x="150" y="66" class="min">${lo + step / 2}</text><text x="280" y="66" class="num">${hi}</text>
      <circle cx="${x(n)}" cy="40" r="7" fill="${HOT}" stroke="#182A4A" stroke-width="2"/><text x="${x(n)}" y="20" class="num" fill="${HOT}">${n}</text>
      <path d="M${x(n)} 78H${x(r) + (r > n ? -6 : 6)}" stroke="${HOT}" stroke-width="3" fill="none"/><path d="M${x(r)} 78l${r > n ? -9 : 9} -5v10z" fill="${HOT}"/></svg>`;
  }
  function shapeSvg(sides, name) {
    let pts;
    if (name === 'rectangle') pts = '20,55 180,55 180,145 20,145';
    else pts = Array.from({ length: sides }, (_, i) => { const a = (i / sides) * 2 * Math.PI - Math.PI / 2 + (sides === 4 ? Math.PI / 4 : 0); return `${100 + 82 * Math.cos(a)},${104 + 82 * Math.sin(a)}`; }).join(' ');
    const p = pts.split(' ').map(q => q.split(',').map(Number));
    const nums = p.map((a, i) => { const b = p[(i + 1) % p.length], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = mx - 100, dy = my - 104, l = Math.hypot(dx, dy) || 1; return `<text x="${mx + dx / l * 14}" y="${my + dy / l * 14 + 6}" class="num" fill="${HOT}">${i + 1}</text>`; }).join('');
    return `<svg class="pie" viewBox="-10 -10 220 228" role="img" aria-label="A ${name}"><polygon points="${pts}" fill="#C9B8FF" stroke="#182A4A" stroke-width="4" stroke-linejoin="round"/>${nums}</svg>`;
  }

  /* ── human body ── */
  const BODY = {
    parts: { head: ['Head', 'Your head holds your brain, eyes, ears, nose and mouth.', 110, 40], neck: ['Neck', 'Your neck joins your head to your body and lets you turn your head.', 110, 74], shoulder: ['Shoulder', 'The joint where your arm joins your body. It can move in a circle.', 66, 96],
      elbow: ['Elbow', 'The joint in the middle of your arm. It bends like a hinge.', 41, 160], wrist: ['Wrist', 'The joint between your arm and your hand.', 35, 206], hand: ['Hand', 'You have 5 fingers on each hand, counting your thumb.', 33, 226], chest: ['Chest', 'Your heart and lungs are inside your chest.', 110, 116],
      tummy: ['Tummy (abdomen)', 'Your stomach and intestines are inside here.', 110, 172], hip: ['Hip', 'The joint where your leg joins your body.', 88, 214], knee: ['Knee', 'The joint in the middle of your leg. It bends when you walk.', 87, 300], ankle: ['Ankle', 'The joint between your leg and your foot.', 85, 376], foot: ['Foot', 'Your feet help you balance, walk and run. Each has 5 toes.', 78, 396] },
    bones: { skull: ['Skull', 'Your skull is a hard case that protects your brain.'], spine: ['Backbone (spine)', 'It holds you up and lets you bend. It is made of lots of small bones stacked together.'], ribs: ['Ribs', 'Your ribs make a cage that protects your heart and lungs.'],
      pelvis: ['Hip bone (pelvis)', 'It joins your legs to your body and holds up your tummy.'], humerus: ['Upper arm bone (humerus)', 'It runs from your shoulder to your elbow.'], forearm: ['Forearm bones', 'There are two bones side by side between your elbow and wrist.'],
      femur: ['Thigh bone (femur)', 'The longest and strongest bone in your body.'], kneecap: ['Kneecap', 'A small round bone that protects your knee.'], shin: ['Shin bone (tibia)', 'It runs from your knee to your ankle.'] },
    organs: { brain: ['Brain', 'Your brain is the boss. It thinks, remembers and tells your body what to do.'], lungs: ['Lungs', 'Your lungs fill with air when you breathe in. They take oxygen from the air.'], heart: ['Heart', 'Your heart is a muscle that pumps blood all around your body. It never stops.'],
      liver: ['Liver', 'Your liver cleans your blood and stores energy.'], stomach: ['Stomach', 'Your stomach mashes up your food.'], intestines: ['Intestines', 'They take the goodness out of your food and get rid of the waste.'] }
  };
  function bodySvg(layer, hi) {
    const skin = layer === 'parts' ? '#F6C9A8' : '#FBE9DD', ol = layer === 'parts' ? '#182A4A' : '#D9BFAE';
    const limb = (pts, w) => `<polyline points="${pts}" fill="none" stroke="${ol}" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${pts}" fill="none" stroke="${skin}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    let s = limb('68,100 42,160 35,214', 20) + limb('152,100 178,160 185,214', 20) + limb('92,214 87,300 85,384', 27) + limb('128,214 133,300 135,384', 27)
      + `<ellipse cx="78" cy="396" rx="17" ry="9" fill="${skin}" stroke="${ol}" stroke-width="2.5"/><ellipse cx="142" cy="396" rx="17" ry="9" fill="${skin}" stroke="${ol}" stroke-width="2.5"/>
         <circle cx="33" cy="225" r="11" fill="${skin}" stroke="${ol}" stroke-width="2.5"/><circle cx="187" cy="225" r="11" fill="${skin}" stroke="${ol}" stroke-width="2.5"/>
         <rect x="99" y="60" width="22" height="30" fill="${skin}" stroke="${ol}" stroke-width="2.5"/>
         <path d="M68 88Q110 76 152 88L147 214Q110 228 73 214Z" fill="${skin}" stroke="${ol}" stroke-width="2.5" stroke-linejoin="round"/>
         <circle cx="110" cy="40" r="30" fill="${skin}" stroke="${ol}" stroke-width="2.5"/>`;
    const g = (k, inner) => `<g class="hot${hi === k ? ' on' : ''}" data-k="${k}">${inner}</g>`;
    if (layer === 'parts') {
      s += '<circle cx="100" cy="36" r="3" fill="#182A4A"/><circle cx="120" cy="36" r="3" fill="#182A4A"/><path d="M99 50Q110 59 121 50" fill="none" stroke="#182A4A" stroke-width="2.5" stroke-linecap="round"/><path d="M82 14Q110 -6 138 14Q124 8 110 12Q96 8 82 14Z" fill="#5B3A29"/>';
      for (const k in BODY.parts) { const [, , x, y] = BODY.parts[k]; s += g(k, `<circle cx="${x}" cy="${y}" r="13" fill="rgba(255,255,255,.01)"/><circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#182A4A" stroke-width="2.5"/>`); }
    } else if (layer === 'bones') {
      const bone = (x1, y1, x2, y2, w = 7) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#182A4A" stroke-width="${w + 4}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="${w}" stroke-linecap="round"/>`;
      const both = f => f(1) + f(-1), mx = (x, sgn) => 110 + sgn * (110 - x);
      s += g('spine', `<line x1="110" y1="64" x2="110" y2="204" stroke="#182A4A" stroke-width="13" stroke-linecap="round"/><line x1="110" y1="64" x2="110" y2="204" stroke="#fff" stroke-width="9" stroke-dasharray="7 3"/>`);
      s += g('ribs', [94, 107, 120, 133].map(y => both(sg => `<path d="M${mx(108, sg)} ${y}Q${mx(80, sg)} ${y + 1} ${mx(84, sg)} ${y + 15}" fill="none" stroke="#182A4A" stroke-width="8" stroke-linecap="round"/><path d="M${mx(108, sg)} ${y}Q${mx(80, sg)} ${y + 1} ${mx(84, sg)} ${y + 15}" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`)).join(''));
      s += g('pelvis', '<path d="M82 198Q110 184 138 198Q134 224 110 214Q86 224 82 198Z" fill="#fff" stroke="#182A4A" stroke-width="2.5" stroke-linejoin="round"/>');
      s += g('humerus', both(sg => bone(mx(68, sg), 100, mx(45, sg), 156)));
      s += g('forearm', both(sg => bone(mx(42, sg), 166, mx(36, sg), 212, 6)));
      s += g('femur', both(sg => bone(mx(92, sg), 222, mx(88, sg), 290, 9)));
      s += g('kneecap', both(sg => `<circle cx="${mx(87, sg)}" cy="301" r="7" fill="#fff" stroke="#182A4A" stroke-width="2.5"/>`));
      s += g('shin', both(sg => bone(mx(87, sg), 313, mx(85, sg), 380, 7)));
      s += g('skull', '<path d="M86 38a24 24 0 1 1 48 0q0 12-8 16v8h-32v-8q-8-4-8-16z" fill="#fff" stroke="#182A4A" stroke-width="2.5" stroke-linejoin="round"/><circle cx="100" cy="38" r="5.5" fill="#182A4A"/><circle cx="120" cy="38" r="5.5" fill="#182A4A"/><path d="M104 58v-6M110 58v-6M116 58v-6" stroke="#182A4A" stroke-width="1.5"/>');
    } else {
      s += g('brain', '<path d="M90 34q0-18 20-18t20 18q0 12-20 12t-20-12z" fill="#F7A8C4" stroke="#182A4A" stroke-width="2.5"/><path d="M98 26q6 6 0 12M110 20q-5 8 2 16M121 26q-5 7 1 12" fill="none" stroke="#C2577F" stroke-width="2" stroke-linecap="round"/>');
      s += g('lungs', '<ellipse cx="92" cy="122" rx="14" ry="25" fill="#F4A6A0" stroke="#182A4A" stroke-width="2.5"/><ellipse cx="128" cy="122" rx="14" ry="25" fill="#F4A6A0" stroke="#182A4A" stroke-width="2.5"/><path d="M110 92v16M110 108l-10 8M110 108l10 8" stroke="#182A4A" stroke-width="2.5" fill="none" stroke-linecap="round"/>');
      s += g('liver', '<path d="M76 158q0-12 22-12t20 8q-4 12-24 14t-18-10z" fill="#9C5A3C" stroke="#182A4A" stroke-width="2.5"/>');
      s += g('stomach', '<path d="M116 152q18-4 20 10t-16 14q-8-2-6-12z" fill="#F2B36B" stroke="#182A4A" stroke-width="2.5"/>');
      s += g('intestines', '<rect x="84" y="178" width="52" height="34" rx="13" fill="#F0A6B8" stroke="#182A4A" stroke-width="2.5"/><path d="M92 188h34q4 0 4 5t-4 5H96q-4 0-4 4t4 4h30" fill="none" stroke="#C2577F" stroke-width="2.5" stroke-linecap="round"/>');
      s += g('heart', '<path d="M113 142C97 129 102 114 113 123C124 114 129 129 113 142Z" fill="#E0393E" stroke="#182A4A" stroke-width="2.5" stroke-linejoin="round"/>');
    }
    return `<svg class="body" viewBox="10 -8 200 420" role="img" aria-label="The human body: ${layer}">${s}</svg>`;
  }

  /* ── solar system, plant, solid liquid gas ── */
  const PLANETS = [['Sun', 0, 0, '#FFC83D', 'The Sun is a star: a giant ball of hot, glowing gas. All the planets travel around it.'], ['Mercury', 100, 5, '#A9A9A9', 'The closest planet to the Sun, and the smallest.'], ['Venus', 138, 9, '#E8C27A', 'The hottest planet. It is covered in thick clouds.'],
    ['Earth', 182, 10, '#3B82F6', 'Our home. It is the only planet we know that has life.'], ['Mars', 224, 7, '#D9573B', 'The Red Planet. Robots called rovers drive around on it.'], ['Jupiter', 300, 34, '#D9A066', 'The biggest planet. More than 1,000 Earths could fit inside it.'],
    ['Saturn', 410, 27, '#E3C88A', 'Famous for its big rings, which are made of ice and rock.'], ['Uranus', 500, 17, '#8FD9E0', 'A very cold planet that spins on its side.'], ['Neptune', 558, 16, '#4466DD', 'The farthest planet from the Sun. It is dark, cold and windy.']];
  function solarSvg(hi) {
    const s = PLANETS.map(([n, x, r, col]) => {
      const on = hi === n ? ' on' : '';
      if (n === 'Sun') return `<g class="hot${on}" data-k="Sun"><circle cx="-30" cy="80" r="95" fill="${col}" stroke="#182A4A" stroke-width="3"/><text x="32" y="150" class="cap" text-anchor="middle">Sun</text></g>`;
      let extra = n === 'Saturn' ? `<ellipse cx="${x}" cy="80" rx="44" ry="9" fill="none" stroke="#B89B5E" stroke-width="5"/>` : n === 'Earth' ? `<path d="M${x - 6} 74q5-5 9 0t-3 9q-7 0-6-9z" fill="#3CB55C"/>` : n === 'Jupiter' ? `<path d="M${x - 31} 70h62M${x - 33} 86h66" stroke="#B8763C" stroke-width="5"/>` : '';
      return `<g class="hot${on}" data-k="${n}"><circle cx="${x}" cy="80" r="${Math.max(r, 16)}" fill="transparent"/><circle cx="${x}" cy="80" r="${r}" fill="${col}" stroke="#182A4A" stroke-width="2"/>${extra}<text x="${x}" y="${n === 'Jupiter' || n === 'Saturn' ? 136 : 80 + r + 20 + (['Venus', 'Mars', 'Neptune'].includes(n) ? 14 : 0)}" class="cap" text-anchor="middle">${n}</text></g>`;
    }).join('');
    return `<svg class="solar space" viewBox="0 0 600 160" role="img" aria-label="The Sun and the eight planets in order"><rect width="600" height="160" fill="#182A4A" rx="12"/>${s}</svg>`;
  }
  const PLANT = { flower: ['Flower', 'Flowers make seeds so new plants can grow. Bees and butterflies visit them.'], leaf: ['Leaves', 'Leaves use sunlight, air and water to make food for the plant.'], stem: ['Stem', 'The stem holds the plant up and carries water to the leaves.'], roots: ['Roots', 'Roots hold the plant in the ground and drink up water from the soil.'] };
  function plantSvg(hi) {
    const g = (k, inner) => `<g class="hot${hi === k ? ' on' : ''}" data-k="${k}">${inner}</g>`;
    return `<svg class="body" viewBox="0 0 240 300" role="img" aria-label="A plant with roots, stem, leaves and a flower"><rect width="240" height="300" fill="#DFF3FF"/><circle cx="205" cy="38" r="22" fill="#FFC83D" stroke="#182A4A" stroke-width="2.5"/><rect y="205" width="240" height="95" fill="#9C6B43"/>
      ${g('roots', '<path d="M120 205q-4 30-30 50M120 205q2 34 0 70M120 205q8 30 34 46M104 236q-14 4-24-2M130 240q14 2 22-6" fill="none" stroke="#F3E3C8" stroke-width="6" stroke-linecap="round"/>')}
      ${g('stem', '<path d="M120 205V96" stroke="#182A4A" stroke-width="11" stroke-linecap="round"/><path d="M120 205V96" stroke="#3CB55C" stroke-width="7" stroke-linecap="round"/>')}
      ${g('leaf', '<path d="M120 168q-44-6-56-34q40-6 56 34z" fill="#3CB55C" stroke="#182A4A" stroke-width="2.5" stroke-linejoin="round"/><path d="M120 140q44-6 56-34q-40-6-56 34z" fill="#3CB55C" stroke="#182A4A" stroke-width="2.5" stroke-linejoin="round"/>')}
      ${g('flower', [0, 60, 120, 180, 240, 300].map(a => `<circle cx="${120 + 24 * Math.cos(a * Math.PI / 180)}" cy="${72 + 24 * Math.sin(a * Math.PI / 180)}" r="16" fill="#FF8FA3" stroke="#182A4A" stroke-width="2.5"/>`).join('') + '<circle cx="120" cy="72" r="14" fill="#FFC83D" stroke="#182A4A" stroke-width="2.5"/>')}</svg>`;
  }
  const matterState = t => t <= 0 ? 'solid' : t < 100 ? 'liquid' : 'gas';
  const MATTER = { solid: ['ice, a solid', 'The tiny particles are packed tightly and can only wiggle, so ice keeps its shape.'], liquid: ['water, a liquid', 'The particles slide past each other, so water can pour and takes the shape of the glass.'], gas: ['steam, a gas', 'The particles zoom around far apart, so steam spreads out into the air.'] };
  function matterSvg(t) {
    const st = matterState(t); let p = '';
    const rnd = i => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
    for (let i = 0; i < 20; i++) {
      let x, y;
      if (st === 'solid') { x = 112 + (i % 5) * 19; y = 96 + Math.floor(i / 5) * 19; }
      else if (st === 'liquid') { x = 84 + rnd(i) * 132; y = 112 + rnd(i + 50) * 52; }
      else { x = 30 + rnd(i) * 240; y = 14 + rnd(i + 50) * 150; }
      p += `<circle cx="${x}" cy="${y}" r="6.5" fill="#2E90FA" stroke="#182A4A" stroke-width="1.5"/>`;
    }
    const fill = st === 'solid' ? '<rect x="100" y="84" width="100" height="84" rx="8" fill="#DDF1FF" stroke="#182A4A" stroke-width="2.5"/>' : st === 'liquid' ? '<path d="M72 100h156v60q0 12-12 12H84q-12 0-12-12z" fill="#BFE0FF"/>' : '<path d="M72 162h156q0 10-12 10H84q-12 0-12-10z" fill="#BFE0FF"/>';
    return `<svg class="solar" viewBox="0 0 300 184" role="img" aria-label="Water as a ${st}"><rect width="300" height="184" rx="12" fill="#FFFDF5"/>${fill}<path d="M70 52v108q0 14 14 14h132q14 0 14-14V52" fill="none" stroke="#182A4A" stroke-width="4" stroke-linecap="round"/>${p}</svg>`;
  }

  /* ── pictures for wrong answers ── */
  window.illustrate = function (t) {
    try {
      switch (t.t) {
        case 'world': return fig(worldSvg(t), worldCap(t));
        case 'aus': return fig(ausSvg({ ...t, caps: true, labels: !t.hi }), ausCap(t));
        case 'clock': return fig(clockSvg(t.h, t.m, true), `The short red hand points just ${t.m ? 'past' : 'at'} the hour. The long blue hand shows the minutes. This is <b>${digital(t.h, t.m)}</b>, ${timeWords(t.h, t.m)}.`);
        case 'frac': return fig(fracSvg(t.d, 1), `Cut the whole into <b>${t.d}</b> equal parts. One part is one ${FR[t.d][0]}.${t.n ? ` Share ${t.n} into ${t.d} equal groups and each group has <b>${t.n / t.d}</b>.` : ''}`);
        case 'array': return t.a * t.b > 144 ? '' : fig(arrayHtml(t.a, t.b), `${t.a} rows of ${t.b} is ${t.a} × ${t.b} = <b>${t.a * t.b}</b>. Sharing ${t.a * t.b} into ${t.a} equal rows gives ${t.b} in each.`);
        case 'blocks': { const n = t.n; return fig(blocksSvg(n), `${n} is <b>${Math.floor(n / 100)}</b> hundreds, <b>${Math.floor(n / 10) % 10}</b> tens and <b>${n % 10}</b> ones.`); }
        case 'line': { const r = Math.round(t.n / t.step) * t.step; return fig(lineSvg(t.n, t.step), `${t.n} is closer to <b>${r}</b>, so it rounds to ${r}.`); }
        case 'shape': return fig(shapeSvg(t.n, t.name), `Count the sides: a ${t.name} has <b>${t.n}</b>.`);
        case 'body': { const b = BODY[t.layer][t.hi]; return fig(bodySvg(t.layer, t.hi), `<b>${b[0]}</b>. ${b[1]}`); }
        case 'solar': { const p = PLANETS.find(x => x[0] === t.hi); return fig(solarSvg(t.hi), p ? `<b>${p[0]}</b>. ${p[4]}` : 'The 8 planets in order from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.'); }
        case 'plant': return fig(plantSvg(t.hi), `<b>${PLANT[t.hi][0]}</b>. ${PLANT[t.hi][1]}`);
        case 'matter': { const st = matterState(t.temp); return fig(matterSvg(t.temp), `At ${t.temp} °C water is <b>${MATTER[st][0]}</b>. It freezes at 0 °C and boils at 100 °C.`); }
        case 'contr': return fig(`<div class="squeeze"><span>${esc(t.full)}</span><b>→</b><span>${esc(t.short).replace('’', '<em>’</em>')}</span></div>`, 'The apostrophe (’) sits where letters were left out.');
        default: return window.ILLU_EXTRA && window.ILLU_EXTRA[t.t] ? window.ILLU_EXTRA[t.t](t) : '';
      }
    } catch (e) {}
    return '';
  };
  window.flagOf = flagOf;

  /* ════════ lessons ════════ */
  const info = (el, html) => { el.querySelector('.info').innerHTML = html; };
  // A "find it" game shared by the two map lessons.
  function finder(el, names, label) {
    let target = null, left = [];
    const ask = () => { if (!left.length) left = [...names].sort(() => Math.random() - .5); target = left.pop(); info(el, `<b>Find: ${label(target)}</b>Tap it on the map.`); };
    return { on: () => target !== null, start: ask, stop: () => { target = null; },
      tap: (name, paint) => { if (name === target) { paint(name, true); info(el, `<b>Yes! That is ${label(name)}.</b>`); setTimeout(() => target !== null && ask(), 1300); } else info(el, `<b>That is ${label(name)}.</b>Try again. Find: ${label(target)}`); } };
  }
  const CFACT = { Africa: 'Africa has the biggest hot desert, the Sahara, and animals like lions, elephants and giraffes.', Asia: 'Asia is the biggest continent. More than half of all the people in the world live here.',
    Europe: 'Europe has many countries close together, like France, Italy and Spain.', 'North America': 'North America includes Canada, the United States and Mexico.', 'South America': 'South America has the Amazon, the biggest rainforest in the world.',
    Oceania: 'Australia is here! It is the smallest continent. The wider region, with New Zealand and the Pacific islands, is called Oceania.', Antarctica: 'Antarctica is the coldest place on Earth. It is covered in ice, and penguins live there.' };
  const cname = c => c === 'Oceania' ? 'Australia / Oceania' : c;

  const LESSONS = [
    { id: 'continents', subj: 'geo', icon: '🌍', title: 'Continents and oceans', blurb: 'The 7 big pieces of land and the 5 oceans',
      mount(el) {
        el.innerHTML = `<p class="lead">The land on Earth is split into <b>7 continents</b>. The huge areas of water between them are the <b>5 oceans</b>. Tap a continent to learn about it.</p>
          <div class="figwrap">${worldSvg({ labels: true })}</div><div class="info" aria-live="polite"><b>Tap a continent.</b></div>
          <div class="row"><button class="btn go" type="button" data-act="find">Play: find the continent</button><button class="btn" type="button" data-act="all">Show them all</button></div>`;
        const paint = (c) => el.querySelectorAll('path[data-c]').forEach(p => { p.setAttribute('fill', !c || p.dataset.c === c ? CC[p.dataset.c] : PALE); });
        const game = finder(el, Object.keys(CC), cname);
        el.onclick = e => {
          const act = e.target.closest('[data-act]'); if (act) { paint(null); if (act.dataset.act === 'find') game.start(); else { game.stop(); info(el, '<b>Tap a continent.</b>'); } return; }
          const p = e.target.closest('path[data-c]'); if (!p) return; const c = p.dataset.c;
          if (game.on()) return game.tap(c, paint);
          paint(c); info(el, `<b>${cname(c)}</b>${CFACT[c]}`);
        };
      } },
    { id: 'countries', subj: 'geo', icon: '🗺️', title: 'Countries on the map', blurb: 'Tap any country to see its name, flag and continent',
      mount(el) {
        el.innerHTML = `<p class="lead">Each continent is divided into <b>countries</b>. Tap a country to find out its name. Slide the map sideways to see more.</p>
          <div class="figwrap wide">${worldSvg({})}</div><div class="info" aria-live="polite"><b>Tap a country.</b>Can you find Australia, India and Japan?</div>`;
        el.onclick = e => { const p = e.target.closest('path[data-n]'); if (!p) return; const n = p.dataset.n;
          el.querySelectorAll('path[data-n]').forEach(q => { q.setAttribute('fill', q.dataset.n === n ? HOT : CC[q.dataset.c]); q.setAttribute('fill-opacity', q.dataset.n === n ? 1 : .55); });
          info(el, `<b>${flagOf(p.dataset.i)} ${esc(n)}</b>It is in ${cname(p.dataset.c)}.`); };
      } },
    { id: 'australia', subj: 'geo', icon: '🦘', title: 'Australia: states and capitals', blurb: '6 states, 2 territories and their capital cities',
      mount(el) {
        el.innerHTML = `<p class="lead">Australia has <b>6 states</b> and <b>2 mainland territories</b>. Each one has a capital city, shown by a dot. Tap a state.</p>
          <div class="figwrap narrow">${ausSvg({ labels: true, caps: true })}</div><div class="info" aria-live="polite"><b>Tap a state or a dot.</b>We live in Western Australia (WA).</div>
          <div class="row"><button class="btn go" type="button" data-act="find">Play: find the state</button><button class="btn" type="button" data-act="all">Show them all</button></div>`;
        const paint = s => el.querySelectorAll('path[data-s]').forEach((p, i) => { p.setAttribute('fill', !s ? SC[i] : p.dataset.s === s ? HOT : PALE); });
        const game = finder(el, M.aus.s.map(s => s[0]), s => s);
        el.onclick = e => {
          const act = e.target.closest('[data-act]'); if (act) { paint(null); if (act.dataset.act === 'find') game.start(); else { game.stop(); info(el, '<b>Tap a state or a dot.</b>'); } return; }
          const p = e.target.closest('[data-s]'); if (!p) return; const s = M.aus.s.find(x => x[0] === p.dataset.s);
          if (game.on()) return game.tap(s[0], paint);
          paint(s[0]); info(el, `<b>${s[0]} (${s[1]})</b>Capital city: <b style="display:inline;font-size:inherit">${s[2]}</b>. ${SFACT[s[0]]}`);
        };
      } },
    { id: 'flagmap', subj: 'flags', icon: '🚩', title: 'Flags and where they fly', blurb: 'Tap a flag to see its country on the map',
      mount(el) {
        const list = (window.WQ_FLAGS || []).map(([f, c]) => `<button class="flagbtn" type="button" data-f="${esc(c)}" aria-label="${esc(c)}">${f}</button>`).join('');
        el.innerHTML = `<p class="lead">Every country has its own <b>flag</b>. Tap a flag to see which country it belongs to and where that country is.</p>
          <div class="flaggrid">${list}</div><div class="info" aria-live="polite"><b>Tap a flag.</b></div><div class="figwrap" id="flagfig">${worldSvg({})}</div>`;
        el.onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; const c = b.dataset.f;
          el.querySelectorAll('.flagbtn').forEach(x => x.classList.toggle('on', x === b));
          el.querySelector('#flagfig').innerHTML = worldSvg({ hi: c }); info(el, `<b>${b.textContent} ${esc(c)}</b>${worldCap({ hi: c }).replace(/^.*?<\/b>/, 'It')}`); };
      } },
    { id: 'clock', subj: 'maths', icon: '🕒', title: 'How a clock works', blurb: 'Move the hands and read the time',
      mount(el) {
        let h = 3, m = 0;
        const draw = () => { el.querySelector('.figwrap').innerHTML = clockSvg(h, m, true); info(el, `<b>${digital(h, m)}</b>We say: ${timeWords(h, m)}.`); };
        el.innerHTML = `<p class="lead">The <b style="color:${HOT}">short red hand</b> shows the <b>hour</b>. The <b style="color:#2E90FA">long blue hand</b> shows the <b>minutes</b>. Each big number is 5 more minutes, so count in 5s around the outside. There are 60 minutes in an hour.</p>
          <div class="figwrap narrow"></div><div class="info" aria-live="polite"></div>
          <div class="row"><button class="btn" type="button" data-d="-60">− 1 hour</button><button class="btn" type="button" data-d="60">+ 1 hour</button><button class="btn" type="button" data-d="-5">− 5 minutes</button><button class="btn" type="button" data-d="5">+ 5 minutes</button><button class="btn go" type="button" data-d="r">Surprise me</button></div>`;
        el.onclick = e => { const b = e.target.closest('[data-d]'); if (!b) return;
          let t = b.dataset.d === 'r' ? (1 + Math.floor(Math.random() * 12)) * 60 + Math.floor(Math.random() * 12) * 5 : h * 60 + m + +b.dataset.d;
          t = ((t % 720) + 720) % 720; h = Math.floor(t / 60) || 12; m = t % 60; draw(); };
        draw();
      } },
    { id: 'arrays', subj: 'maths', icon: '✖️', title: 'What multiplying means', blurb: 'Rows of dots show how times tables work',
      mount(el) {
        let a = 3, b = 4;
        const draw = () => { el.querySelector('.figwrap').innerHTML = arrayHtml(a, b);
          info(el, `<b>${a} × ${b} = ${a * b}</b>${a} rows of ${b}. Count in ${b}s: ${Array.from({ length: a }, (_, i) => b * (i + 1)).join(', ')}.<br>Turn it around and it is the same: ${b} × ${a} = ${a * b}.`);
          el.querySelector('#av').textContent = a; el.querySelector('#bv').textContent = b; };
        el.innerHTML = `<p class="lead"><b>Multiplying</b> is a quick way to add equal groups. <b>3 × 4</b> means 3 rows with 4 in each row. Change the rows and the dots to see what happens.</p>
          <div class="row"><span class="step"><button class="btn small" type="button" data-s="a-">−</button><b><span id="av"></span> rows</b><button class="btn small" type="button" data-s="a+">+</button></span>
          <span class="step"><button class="btn small" type="button" data-s="b-">−</button><b><span id="bv"></span> in each row</b><button class="btn small" type="button" data-s="b+">+</button></span></div>
          <div class="figwrap left"></div><div class="info" aria-live="polite"></div>`;
        el.onclick = e => { const s = e.target.closest('[data-s]'); if (!s) return; const d = s.dataset.s[1] === '+' ? 1 : -1;
          if (s.dataset.s[0] === 'a') a = Math.min(12, Math.max(1, a + d)); else b = Math.min(12, Math.max(1, b + d)); draw(); };
        draw();
      } },
    { id: 'fractions', subj: 'maths', icon: '🍕', title: 'Fractions', blurb: 'Cut a pizza into equal parts',
      mount(el) {
        let d = 4, on = new Set([0]);
        const draw = () => { el.querySelector('.figwrap').innerHTML = fracSvg(d, on); const k = on.size;
          info(el, `<b>${k} out of ${d} equal parts</b>${k === 0 ? 'Tap a slice to colour it.' : k === d ? `That is the whole pizza: ${NW[d]} ${FR[d][1]} make one whole.` : `We say: ${NW[k]} ${FR[d][k === 1 ? 0 : 1]}. We write it as ${k}/${d}.`}${d === 4 && k === 2 ? ' Two quarters is the same as one half.' : ''}`);
          el.querySelectorAll('[data-den]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.den === d)); };
        el.innerHTML = `<p class="lead">A <b>fraction</b> is one or more <b>equal parts</b> of a whole. Choose how many parts to cut the pizza into, then tap the slices to colour them in.</p>
          <div class="row">${[2, 3, 4, 5, 8, 10].map(n => `<button class="btn small" type="button" data-den="${n}">${n} parts</button>`).join('')}</div>
          <div class="figwrap narrow"></div><div class="info" aria-live="polite"></div>`;
        el.onclick = e => { const b = e.target.closest('[data-den]'); if (b) { d = +b.dataset.den; on = new Set([0]); return draw(); }
          const s = e.target.closest('[data-slice]'); if (!s) return; const k = +s.dataset.slice; on.has(k) ? on.delete(k) : on.add(k); draw(); };
        draw();
      } },
    { id: 'place', subj: 'maths', icon: '🧱', title: 'Hundreds, tens and ones', blurb: 'Build a number with blocks',
      mount(el) {
        const v = [2, 4, 3], names = ['hundreds', 'tens', 'ones'];
        const draw = () => { const n = v[0] * 100 + v[1] * 10 + v[2]; el.querySelector('.figwrap').innerHTML = blocksSvg(n);
          info(el, `<b>${n}</b>${v[0]} hundreds + ${v[1]} tens + ${v[2]} ones = ${v[0] * 100} + ${v[1] * 10} + ${v[2]}`); v.forEach((x, i) => { el.querySelector('#pv' + i).textContent = x; }); };
        el.innerHTML = `<p class="lead">Every digit in a number has a <b>place</b>. A big square is <b>100</b>, a rod is <b>10</b> and a small cube is <b>1</b>. Ten ones make a ten, and ten tens make a hundred.</p>
          <div class="row">${names.map((n, i) => `<span class="step"><button class="btn small" type="button" data-s="${i}-">−</button><b><span id="pv${i}"></span> ${n}</b><button class="btn small" type="button" data-s="${i}+">+</button></span>`).join('')}</div>
          <div class="figwrap left"></div><div class="info" aria-live="polite"></div>`;
        el.onclick = e => { const s = e.target.closest('[data-s]'); if (!s) return; const i = +s.dataset.s[0]; v[i] = Math.min(9, Math.max(0, v[i] + (s.dataset.s[1] === '+' ? 1 : -1))); draw(); };
        draw();
      } },
    { id: 'contractions', subj: 'english', icon: '✂️', title: 'Contractions', blurb: 'Squash two words into one with an apostrophe',
      mount(el) {
        const C = [['do n|o|t', 'don’t'], ['I |a|m', 'I’m'], ['can|no|t', 'can’t'], ['we |wi|ll', 'we’ll'], ['they |a|re', 'they’re'], ['it |i|s', 'it’s'], ['did n|o|t', 'didn’t'], ['I |ha|ve', 'I’ve'], ['she |i|s', 'she’s'], ['let |u|s', 'let’s'], ['you |a|re', 'you’re'], ['could |ha|ve', 'could’ve']];
        const plain = s => s.replace(/\|/g, '');
        const showC = i => { const [f, s] = C[i], p = f.split('|');
          el.querySelector('.figwrap').innerHTML = `<div class="squeeze"><span>${esc(p[0])}<s>${esc(p[1])}</s>${esc(p[2])}</span><b>→</b><span>${esc(s).replace('’', '<em>’</em>')}</span></div>`;
          info(el, `<b>${plain(f)} → ${s}</b>We take out “${p[1]}”, push the words together and put an apostrophe where the letters were.`);
          el.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.c === i)); };
        el.innerHTML = `<p class="lead">A <b>contraction</b> is a short way of saying two words. We leave out some letters and put an <b>apostrophe (’)</b> in their place. Tap a pair of words to squash them.</p>
          <div class="row">${C.map((c, i) => `<button class="btn small" type="button" data-c="${i}">${plain(c[0])}</button>`).join('')}</div>
          <div class="figwrap"></div><div class="info" aria-live="polite"></div>
          <p class="note">Watch out: <b>will not</b> becomes <b>won’t</b>. It does not follow the pattern. And <b>its</b> with no apostrophe means “belonging to it”.</p>`;
        el.onclick = e => { const b = e.target.closest('[data-c]'); if (b) showC(+b.dataset.c); };
        showC(0);
      } },
    { id: 'body', subj: 'science', icon: '🫀', title: 'The human body', blurb: 'Body parts, bones and what is inside',
      mount(el) {
        let layer = 'parts';
        const tip = { parts: 'Tap a white dot.', bones: 'Tap a bone. A grown-up has 206 bones.', organs: 'Tap an organ.' };
        const draw = hi => { el.querySelector('.figwrap').innerHTML = bodySvg(layer, hi); const b = hi && BODY[layer][hi];
          info(el, b ? `<b>${b[0]}</b>${b[1]}` : `<b>${tip[layer]}</b>`); el.querySelectorAll('[data-l]').forEach(x => x.setAttribute('aria-pressed', x.dataset.l === layer)); };
        el.innerHTML = `<p class="lead">Your body has parts you can see on the <b>outside</b>, a frame of <b>bones</b> called the skeleton that holds you up, and soft <b>organs</b> inside that each do a job.</p>
          <div class="row"><button class="btn small" type="button" data-l="parts">Outside</button><button class="btn small" type="button" data-l="bones">Bones</button><button class="btn small" type="button" data-l="organs">Inside (organs)</button></div>
          <div class="figwrap tall"></div><div class="info" aria-live="polite"></div>`;
        el.onclick = e => { const l = e.target.closest('[data-l]'); if (l) { layer = l.dataset.l; return draw(); } const k = e.target.closest('[data-k]'); if (k) draw(k.dataset.k); };
        draw();
      } },
    { id: 'solar', subj: 'science', icon: '🪐', title: 'The solar system', blurb: 'The Sun and the 8 planets in order',
      mount(el) {
        const draw = hi => { el.querySelector('.figwrap').innerHTML = solarSvg(hi); const p = PLANETS.find(x => x[0] === hi); info(el, p ? `<b>${p[0]}</b>${p[4]}` : '<b>Tap the Sun or a planet.</b>'); };
        el.innerHTML = `<p class="lead">The <b>Sun</b> is a star in the middle of our solar system. <b>8 planets</b> travel around it. Earth is the third planet from the Sun. The picture shows them in order (they are really much, much further apart).</p>
          <div class="figwrap wide"></div><div class="info" aria-live="polite"></div><p class="note">A way to remember the order: <b>M</b>y <b>V</b>ery <b>E</b>xcited <b>M</b>um <b>J</b>ust <b>S</b>erved <b>U</b>s <b>N</b>oodles.</p>`;
        el.onclick = e => { const k = e.target.closest('[data-k]'); if (k) draw(k.dataset.k); };
        draw();
      } },
    { id: 'plant', subj: 'science', icon: '🌱', title: 'Parts of a plant', blurb: 'Roots, stem, leaves and flower',
      mount(el) {
        const draw = hi => { el.querySelector('.figwrap').innerHTML = plantSvg(hi); info(el, hi ? `<b>${PLANT[hi][0]}</b>${PLANT[hi][1]}` : '<b>Tap a part of the plant.</b>'); };
        el.innerHTML = `<p class="lead">A plant is a living thing. It needs <b>sunlight</b>, <b>water</b> and <b>air</b> to make its own food. Each part of the plant has a job.</p><div class="figwrap narrow"></div><div class="info" aria-live="polite"></div>`;
        el.onclick = e => { const k = e.target.closest('[data-k]'); if (k) draw(k.dataset.k); };
        draw();
      } },
    { id: 'matter', subj: 'science', icon: '🧊', title: 'Solid, liquid and gas', blurb: 'Heat water up and cool it down',
      mount(el) {
        const draw = t => { const st = matterState(t); el.querySelector('.figwrap').innerHTML = matterSvg(t); info(el, `<b>${t} °C: ${MATTER[st][0]}</b>${MATTER[st][1]}`); };
        el.innerHTML = `<p class="lead">Everything is made of tiny <b>particles</b>. Water can be a <b>solid</b> (ice), a <b>liquid</b> (water) or a <b>gas</b> (steam). It changes when it gets hotter or colder. Slide the temperature and watch the blue particles.</p>
          <div class="figwrap narrow"></div>
          <label class="slide" for="temp">Colder <input id="temp" type="range" min="-20" max="120" step="5" value="20"> Hotter</label>
          <div class="info" aria-live="polite"></div><p class="note">Water freezes at <b>0 °C</b> and boils at <b>100 °C</b>. Ice turning into water is <b>melting</b>. Water turning into steam is <b>evaporating</b>.</p>`;
        el.querySelector('#temp').oninput = e => draw(+e.target.value);
        el.onclick = null; draw(20);
      } }
  ];
  window.LESSONS = LESSONS;
  window.WQ = { fig, esc, info, HOT, PALE, SEA, ausSvg };   // shared with lessons2.js
})();
