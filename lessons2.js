/* Wonder quest: technology and "our world" lessons (computers, coding, online safety, banks, government). */
(function () {
  const { fig, esc, info, HOT, PALE, ausSvg } = window.WQ;
  const g = (k, hi, inner) => `<g class="hot${hi === k ? ' on' : ''}" data-k="${k}">${inner}</g>`;

  /* ── parts of a computer ── */
  const PC = { screen: ['Screen (monitor)', 'It shows you pictures, words and videos. It is an output: the computer sending information to you.'], keyboard: ['Keyboard', 'You type letters and numbers with it. It is an input: you sending information to the computer.'],
    mouse: ['Mouse', 'You point and click with it. It is an input. On a tablet, your finger on the touchscreen does this job.'], cpu: ['Processor (CPU)', 'The brain of the computer. It follows instructions, billions of them every second.'],
    ram: ['Memory (RAM)', 'It holds what the computer is working on right now. It is wiped when the power goes off.'], storage: ['Storage', 'It keeps your photos, games and files, even when the computer is switched off.'] };
  function pcSvg(hi) {
    let keys = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) keys += `<rect x="${50 + c * 15.5}" y="${197 + r * 11}" width="11" height="7" rx="1.5" fill="#182A4A"/>`;
    return `<svg class="solar" viewBox="0 0 430 250" role="img" aria-label="A computer and its parts"><rect width="430" height="250" rx="12" fill="#FFFDF5"/>
      ${g('screen', hi, '<rect x="30" y="18" width="200" height="132" rx="10" fill="#182A4A"/><rect x="40" y="28" width="180" height="112" rx="4" fill="#8FC7FF"/><path d="M60 118l34-40 26 28 18-16 44 28z" fill="#3CB55C"/><circle cx="186" cy="56" r="12" fill="#FFC83D"/><rect x="118" y="150" width="24" height="18" fill="#182A4A"/><rect x="92" y="166" width="76" height="8" rx="4" fill="#182A4A"/>')}
      ${g('keyboard', hi, `<rect x="42" y="190" width="170" height="44" rx="7" fill="#fff" stroke="#182A4A" stroke-width="3"/>${keys}`)}
      ${g('mouse', hi, '<rect x="236" y="190" width="30" height="46" rx="15" fill="#fff" stroke="#182A4A" stroke-width="3"/><path d="M251 190v16" stroke="#182A4A" stroke-width="3"/>')}
      <rect x="290" y="18" width="120" height="216" rx="10" fill="#E3E8EF" stroke="#182A4A" stroke-width="3"/><circle cx="350" cy="214" r="7" fill="#fff" stroke="#182A4A" stroke-width="2.5"/>
      ${g('cpu', hi, '<path d="M312 46h-8M312 58h-8M312 70h-8M388 46h8M388 58h8M388 70h8" stroke="#182A4A" stroke-width="3"/><rect x="312" y="34" width="76" height="48" rx="5" fill="#7CCB7A" stroke="#182A4A" stroke-width="3"/><text x="350" y="64" class="cap" text-anchor="middle">CPU</text>')}
      ${g('ram', hi, '<rect x="312" y="96" width="76" height="24" rx="4" fill="#FFD84D" stroke="#182A4A" stroke-width="3"/><text x="350" y="113" class="cap" text-anchor="middle">Memory</text>')}
      ${g('storage', hi, '<rect x="312" y="134" width="76" height="52" rx="6" fill="#B79CFF" stroke="#182A4A" stroke-width="3"/><text x="350" y="165" class="cap" text-anchor="middle">Storage</text>')}</svg>`;
  }

  /* ── how a bank works ── */
  const BANK = [['You put money in', 'This is called a deposit. Your money goes into your own bank account.'], ['The bank lends money', 'The bank lends some money to people who need it, for example to buy a house. This is called a loan.'],
    ['They pay it back, plus extra', 'The borrower pays the loan back a bit at a time, plus extra money called interest. That is how the bank earns money.'], ['The bank pays you interest', 'To say thank you for saving, the bank adds a little extra money to your account. Your savings grow!']];
  function bankSvg(step) {
    const arrow = (i, d, lx, ly, txt) => `<g opacity="${step === undefined || step === i ? 1 : .2}"><path d="${d}" fill="none" stroke="${step === i ? HOT : '#182A4A'}" stroke-width="${step === i ? 6 : 4}" marker-end="url(#ah${step === i ? 'h' : ''})"/><circle cx="${lx}" cy="${ly}" r="13" fill="${step === i ? HOT : '#182A4A'}"/><text x="${lx}" y="${ly + 5}" text-anchor="middle" fill="#fff" class="cap">${i + 1}</text><text x="${lx}" y="${ly + (ly < 110 ? -20 : 32)}" text-anchor="middle" class="cap">${txt}</text></g>`;
    return `<svg class="solar" viewBox="0 0 620 250" role="img" aria-label="How money moves between you, the bank and a borrower"><rect width="620" height="250" rx="12" fill="#FFFDF5"/>
      <defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0l10 5-10 5z" fill="#182A4A"/></marker><marker id="ahh" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0l10 5-10 5z" fill="${HOT}"/></marker></defs>
      <text x="70" y="140" font-size="64" text-anchor="middle">🧒</text><text x="70" y="176" class="cap" text-anchor="middle">You</text>
      <g><path d="M250 92l60-40 60 40z" fill="#FFC83D" stroke="#182A4A" stroke-width="3" stroke-linejoin="round"/><rect x="254" y="92" width="112" height="10" fill="#fff" stroke="#182A4A" stroke-width="3"/>${[264, 290, 316, 342].map(x => `<rect x="${x}" y="102" width="14" height="50" fill="#fff" stroke="#182A4A" stroke-width="3"/>`).join('')}<rect x="246" y="152" width="128" height="12" fill="#fff" stroke="#182A4A" stroke-width="3"/><text x="310" y="84" class="cap" text-anchor="middle">$</text><text x="310" y="186" class="cap" text-anchor="middle">Bank</text></g>
      <text x="550" y="140" font-size="64" text-anchor="middle">🏠</text><text x="550" y="176" class="cap" text-anchor="middle">Borrower</text>
      ${arrow(0, 'M110 100Q175 60 238 96', 175, 62, 'deposit')}${arrow(1, 'M382 96Q450 60 512 100', 448, 62, 'loan')}${arrow(2, 'M512 160Q450 204 384 164', 448, 196, 'pays back + interest')}${arrow(3, 'M238 164Q175 204 110 160', 175, 196, 'interest')}</svg>`;
  }

  /* ── parliament ── */
  const GOV = { house: ['House of Representatives (the green room)', 'People in each local area vote for one person to sit here. The party with the most members forms the government.'], senate: ['The Senate (the red room)', 'Senators speak for their whole state or territory. They check and vote on the laws the House wants to make.'],
    pm: ['The Prime Minister', 'The leader of the Australian Government. The Prime Minister sits in the House of Representatives.'], gg: ['The Governor-General', 'The King’s representative in Australia. The Governor-General signs new laws to make them official.'] };
  function govSvg(hi) {
    const seats = (x, col) => [0, 1, 2].map(r => Array.from({ length: 6 }, (_, i) => `<circle cx="${x + 18 + i * 22}" cy="${150 + r * 20}" r="7" fill="${col}" stroke="#182A4A" stroke-width="1.5"/>`).join('')).join('');
    return `<svg class="solar" viewBox="0 0 620 260" role="img" aria-label="Parliament House with its two rooms"><rect width="620" height="260" rx="12" fill="#DFF3FF"/><path d="M0 230Q310 150 620 230V260H0z" fill="#7CCB7A"/>
      <path d="M40 232Q310 70 580 232z" fill="#A8D99C" stroke="#182A4A" stroke-width="3"/>
      <path d="M310 30v60M270 120L310 60l40 60" fill="none" stroke="#182A4A" stroke-width="4" stroke-linejoin="round"/><rect x="310" y="30" width="38" height="22" fill="#2E4FA8" stroke="#182A4A" stroke-width="2"/>
      ${g('house', hi, `<rect x="110" y="128" width="170" height="80" rx="8" fill="#DDF5E6" stroke="#182A4A" stroke-width="3"/>${seats(118, '#1F9D55')}<text x="195" y="224" class="cap" text-anchor="middle">House of Representatives</text>`)}
      ${g('senate', hi, `<rect x="340" y="128" width="170" height="80" rx="8" fill="#FDE3E4" stroke="#182A4A" stroke-width="3"/>${seats(348, '#D93B40')}<text x="425" y="224" class="cap" text-anchor="middle">Senate</text>`)}
      ${g('pm', hi, '<circle cx="80" cy="58" r="22" fill="#fff" stroke="#182A4A" stroke-width="3"/><text x="80" y="67" font-size="24" text-anchor="middle">🧑‍💼</text><text x="80" y="98" class="cap" text-anchor="middle">Prime Minister</text>')}
      ${g('gg', hi, '<circle cx="540" cy="58" r="22" fill="#fff" stroke="#182A4A" stroke-width="3"/><text x="540" y="67" font-size="24" text-anchor="middle">👑</text><text x="540" y="98" class="cap" text-anchor="middle">Governor-General</text>')}</svg>`;
  }
  const LEVELS = { federal: ['Federal government (Canberra)', 'It looks after the whole country: the army and navy, money, passports, the post and Medicare. Its leader is the Prime Minister.', {}],
    state: ['State government (for us, Western Australia)', 'It looks after one state: schools, hospitals, police, big roads and trains. Its leader is the Premier.', { hi: 'Western Australia' }],
    local: ['Local council', 'It looks after your suburb: parks, playgrounds, libraries, rubbish bins and local streets. Its leader is the Mayor.', { hi: 'Western Australia', local: true }] };
  function levelSvg(k) {
    let s = ausSvg({ ...LEVELS[k][2], labels: k === 'federal', caps: k !== 'local' });
    if (k === 'federal') s = s.replace(/fill="#(FFD84D|FFB86B|B79CFF|FF8FA3|7CCB7A|5CC8D6|9CC2FF|FF6B5E)" data-s/g, `fill="${HOT}" data-s`);
    if (k === 'local') s = s.replace('</svg>', `<circle cx="54" cy="356" r="22" fill="none" stroke="#182A4A" stroke-width="4"/><text x="84" y="398" class="cap">Your council area</text></svg>`);
    return s;
  }
  const LAW = [['1. An idea', 'Someone in Parliament has an idea for a new law. The written idea is called a bill.', null], ['2. The House votes', 'Members of the House of Representatives talk about the bill, then vote on it.', 'house'], ['3. The Senate votes', 'If the House says yes, the Senate talks about the bill and votes too.', 'senate'],
    ['4. It is signed', 'If both rooms say yes, the Governor-General signs it.', 'gg'], ['5. It is a law', 'Now it is a law, and everyone in Australia must follow it.', null]];

  window.ILLU_EXTRA = {
    pc: t => fig(pcSvg(t.hi), t.hi ? `<b>${PC[t.hi][0]}</b>. ${PC[t.hi][1]}` : 'Inputs send information in (keyboard, mouse). Outputs send it out (screen, speakers).'),
    bank: t => fig(bankSvg(t.step), t.step === undefined ? 'A bank keeps money safe, lends it to borrowers and pays savers a little interest.' : `<b>${BANK[t.step][0]}</b>. ${BANK[t.step][1]}`),
    gov: t => fig(govSvg(t.hi), t.hi ? `<b>${GOV[t.hi][0]}</b>. ${GOV[t.hi][1]}` : 'Parliament House is in Canberra. It has two rooms: the green House of Representatives and the red Senate.'),
    level: t => fig(levelSvg(t.k), `<b>${LEVELS[t.k][0]}</b>. ${LEVELS[t.k][1]}`)
  };

  /* ── lessons ── */
  const MAZES = [{ start: [0, 2], goal: [3, 2], walls: [] }, { start: [0, 4], goal: [3, 1], walls: [] }, { start: [0, 4], goal: [4, 0], walls: [[2, 4], [2, 3], [2, 2]] }, { start: [0, 0], goal: [4, 4], walls: [[1, 0], [1, 1], [3, 4], [3, 3], [3, 2]] }];
  const DIR = { U: [0, -1, '↑'], D: [0, 1, '↓'], L: [-1, 0, '←'], R: [1, 0, '→'] };
  const SAFE = [['🔑', 'Keep passwords secret', 'Only you and your parents should know them.'], ['🙋', 'Ask first', 'Ask a grown-up before you click a link, download something or buy anything.'], ['🏠', 'Keep private things private', 'Never share your full name, address, school or phone number online.'],
    ['😊', 'Be kind', 'Only write things you would say to someone’s face.'], ['🛑', 'Stop and tell', 'If something makes you feel worried or strange, stop and tell a grown-up you trust. You will not be in trouble.'], ['⏰', 'Take breaks', 'Rest your eyes, move your body and get plenty of sleep.']];

  window.LESSONS.push(
    { id: 'computer', subj: 'tech', icon: '🖥️', title: 'Parts of a computer', blurb: 'What each part does, inside and out',
      mount(el) {
        const draw = hi => { el.querySelector('.figwrap').innerHTML = pcSvg(hi); info(el, hi ? `<b>${PC[hi][0]}</b>${PC[hi][1]}` : '<b>Tap a part of the computer.</b>The grey box on the right is opened up so you can see inside.'); };
        el.innerHTML = `<p class="lead">A computer is a machine that follows instructions. You give it information with <b>inputs</b>, it works things out, and it shows you the answer with <b>outputs</b>. A tablet and a phone are computers too, with all the parts packed behind the screen.</p><div class="figwrap"></div><div class="info" aria-live="polite"></div>`;
        el.onclick = e => { const k = e.target.closest('[data-k]'); if (k) draw(k.dataset.k); };
        draw();
      } },
    { id: 'coding', subj: 'tech', icon: '🤖', title: 'Coding: tell the robot what to do', blurb: 'Write step-by-step instructions to reach the star',
      mount(el) {
        let lv = 0, prog = [], pos, timer;
        const cell = (x, y) => { const m = MAZES[lv]; return pos[0] === x && pos[1] === y ? '🤖' : m.goal[0] === x && m.goal[1] === y ? '⭐' : m.walls.some(w => w[0] === x && w[1] === y) ? '🧱' : ''; };
        const draw = () => { let s = ''; for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) s += `<span>${cell(x, y)}</span>`;
          el.querySelector('.maze').innerHTML = s; el.querySelector('.prog').innerHTML = prog.length ? prog.map(d => `<i>${DIR[d][2]}</i>`).join('') : '<small>Your instructions will appear here.</small>'; el.querySelector('#lvl').textContent = `Puzzle ${lv + 1} of ${MAZES.length}`; };
        const reset = () => { clearInterval(timer); pos = [...MAZES[lv].start]; draw(); };
        const run = () => { clearInterval(timer); pos = [...MAZES[lv].start]; draw(); let i = 0; const m = MAZES[lv];
          timer = setInterval(() => {
            if (i >= prog.length) { clearInterval(timer); const won = pos[0] === m.goal[0] && pos[1] === m.goal[1];
              info(el, won ? `<b>You did it!</b>Your list of steps is called an algorithm.${lv < MAZES.length - 1 ? ' <button class="btn small go" type="button" data-a="next">Next puzzle</button>' : ' You solved every puzzle!'}` : '<b>Not at the star yet.</b>Add more steps, or change them. Fixing your code is called debugging.'); return; }
            const [dx, dy] = DIR[prog[i++]], nx = pos[0] + dx, ny = pos[1] + dy;
            if (nx < 0 || ny < 0 || nx > 4 || ny > 4 || m.walls.some(w => w[0] === nx && w[1] === ny)) { clearInterval(timer); info(el, `<b>Bump! Step ${i} hit a wall.</b>That is a bug. Change your instructions and run them again.`); return; }
            pos = [nx, ny]; draw();
          }, 380); };
        el.innerHTML = `<p class="lead">A computer does <b>exactly</b> what it is told, one step at a time. <b>Coding</b> means writing those steps. Tap the arrows to write instructions for the robot, then press Run to see if it reaches the star.</p>
          <b id="lvl" style="font-family:var(--font-display);font-size:20px"></b><div class="maze"></div><div class="prog"></div>
          <div class="row">${Object.keys(DIR).map(d => `<button class="btn" type="button" data-a="${d}" aria-label="${{ U: 'Up', D: 'Down', L: 'Left', R: 'Right' }[d]}">${DIR[d][2]}</button>`).join('')}<button class="btn small" type="button" data-a="undo">Undo</button><button class="btn small" type="button" data-a="clear">Clear</button><button class="btn go" type="button" data-a="run">Run</button></div>
          <div class="info" aria-live="polite"><b>Write your instructions.</b>A mistake in code is called a bug.</div>`;
        el.onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a;
          if (a === 'run') return run(); if (a === 'next') { lv++; prog = []; info(el, '<b>Write your instructions.</b>'); return reset(); }
          if (a === 'undo') prog.pop(); else if (a === 'clear') prog = []; else if (prog.length < 16) prog.push(a); reset(); };
        reset();
      } },
    { id: 'safety', subj: 'tech', icon: '🛡️', title: 'Staying safe online', blurb: 'Six rules for the internet',
      mount(el) {
        el.innerHTML = `<p class="lead">The <b>internet</b> joins computers all over the world. It is great for learning and fun, but not everything or everyone online is what they seem. Tap each rule to read it.</p>
          <div class="rules">${SAFE.map((r, i) => `<button class="rule" type="button" data-r="${i}"><span aria-hidden="true">${r[0]}</span><b>${r[1]}</b><small hidden>${r[2]}</small></button>`).join('')}</div><div class="info" aria-live="polite"><b>Tap a rule.</b></div>`;
        el.onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; b.querySelector('small').hidden = false; b.classList.add('on'); info(el, `<b>${SAFE[b.dataset.r][0]} ${SAFE[b.dataset.r][1]}</b>${SAFE[b.dataset.r][2]}`); };
      } },
    { id: 'bank', subj: 'world', icon: '🏦', title: 'How a bank works', blurb: 'Saving, lending and interest',
      mount(el) {
        let wk = 5, weeks = 10;
        const draw = step => { el.querySelector('.figwrap').innerHTML = bankSvg(step); info(el, step === undefined ? '<b>Tap a step, 1 to 4.</b>' : `<b>${step + 1}. ${BANK[step][0]}</b>${BANK[step][1]}`);
          el.querySelectorAll('[data-st]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.st === step)); };
        const sav = () => { el.querySelector('#sav').innerHTML = `Save <b>$${wk}</b> every week for <b>${weeks}</b> weeks and you will have <b style="color:var(--good)">$${wk * weeks}</b>.<div class="meter"><i style="width:${Math.min(100, wk * weeks / 5.2)}%"></i></div>`;
          el.querySelectorAll('[data-wk]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.wk === wk)); el.querySelectorAll('[data-wn]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.wn === weeks)); };
        el.innerHTML = `<p class="lead">A <b>bank</b> is a safe place to keep money. It also <b>lends</b> money to people who need it. Follow the money around the picture.</p>
          <div class="figwrap"></div><div class="row">${BANK.map((b, i) => `<button class="btn small" type="button" data-st="${i}">Step ${i + 1}</button>`).join('')}</div><div class="info" aria-live="polite"></div>
          <p class="lead"><b>Try saving.</b> Small amounts add up when you save regularly.</p>
          <div class="row">${[2, 5, 10].map(n => `<button class="btn small" type="button" data-wk="${n}">$${n} a week</button>`).join('')}</div><div class="row">${[10, 26, 52].map(n => `<button class="btn small" type="button" data-wn="${n}">${n} weeks</button>`).join('')}</div>
          <p id="sav" class="lead"></p><p class="note">Interest example: keep $100 in a savings account that pays 4% a year, and after one year the bank adds $4.</p>`;
        el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.st) return draw(+b.dataset.st); if (b.dataset.wk) wk = +b.dataset.wk; else if (b.dataset.wn) weeks = +b.dataset.wn; else return; sav(); };
        draw(); sav();
      } },
    { id: 'gov', subj: 'world', icon: '🏛️', title: 'How Australia is run', blurb: 'Three levels of government and how a law is made',
      mount(el) {
        let law = -1;
        const lev = k => { el.querySelector('#levfig').innerHTML = levelSvg(k); el.querySelector('#levinfo').innerHTML = `<b>${LEVELS[k][0]}</b>${LEVELS[k][1]}`; el.querySelectorAll('[data-lv]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lv === k)); };
        const par = hi => { el.querySelector('#parfig').innerHTML = govSvg(hi); };
        el.innerHTML = `<p class="lead">Australia is a <b>democracy</b>. That means the people choose their leaders by <b>voting</b> in elections. Everyone aged 18 or over must vote. There are <b>3 levels</b> of government, and each one looks after different things.</p>
          <div class="row"><button class="btn small" type="button" data-lv="federal">Federal</button><button class="btn small" type="button" data-lv="state">State</button><button class="btn small" type="button" data-lv="local">Local council</button></div>
          <div class="figwrap narrow" id="levfig"></div><div class="info" id="levinfo" aria-live="polite"></div>
          <p class="lead"><b>Parliament House</b> in Canberra is where the federal government makes laws. A <b>law</b> is a rule everyone must follow. Tap the rooms and the people.</p>
          <div class="figwrap" id="parfig"></div><div class="info" id="parinfo" aria-live="polite"><b>Tap a room or a person.</b></div>
          <div class="row"><button class="btn go" type="button" data-law="1">How is a law made? Next step</button></div>`;
        el.onclick = e => { const b = e.target.closest('[data-lv],[data-k],[data-law]'); if (!b) return;
          if (b.dataset.lv) return lev(b.dataset.lv);
          if (b.dataset.law) { law = (law + 1) % LAW.length; par(LAW[law][2]); el.querySelector('#parinfo').innerHTML = `<b>${LAW[law][0]}</b>${LAW[law][1]}`; return; }
          par(b.dataset.k); el.querySelector('#parinfo').innerHTML = `<b>${GOV[b.dataset.k][0]}</b>${GOV[b.dataset.k][1]}`; };
        lev('federal'); par();
      } }
  );
})();
