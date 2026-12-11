// Toward — pick a goal you care about, get a ready-made session, start now.
// All data stays in this browser (localStorage). The activity library is data/library.js.
(() => {
  'use strict';

  const LIB = window.LIBRARY || { goals: [] };
  const KEY = 'toward.v1';

  const TIMES = [
    { id: 5, label: '5 min', sub: 'right here, right now' },
    { id: 15, label: '15 min', sub: 'a short session' },
    { id: 30, label: '30 min', sub: 'a proper session' },
  ];
  const EFFORTS = [
    { id: 'gentle', label: 'Gentle', sub: 'easy on the body' },
    { id: 'moderate', label: 'Steady', sub: 'some real work' },
    { id: 'strong', label: 'Strong', sub: 'a good push' },
  ];
  const PLACES = [
    { id: 'home', label: 'At home' },
    { id: 'outside', label: 'Outside' },
    { id: 'gym', label: 'At a gym' },
  ];
  const EFFORT_ORDER = { gentle: 0, moderate: 1, strong: 2 };
  const CP_LEVELS = ['Not yet', 'Getting there', 'Can do'];
  const FEELS = [
    { id: 'easier', label: 'Easier than I expected' },
    { id: 'right', label: 'About right' },
    { id: 'harder', label: 'Tougher than I expected' },
  ];
  const FEEL_TEXT = { easier: 'felt easier than expected', right: 'felt about right', harder: 'felt tougher than expected' };

  // ---------- saved state ----------
  const defaults = () => ({ activeGoals: [], last: null, gear: [], log: [], checkpoints: {}, current: null });
  function loadState() {
    try { return Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY)) || {}); }
    catch { return defaults(); }
  }
  let S = loadState();
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));

  // ---------- helpers ----------
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const goalById = (id) => LIB.goals.find((g) => g.id === id);
  const actById = (g, id) => g && g.activities.find((a) => a.id === id);
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const dayKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`; };
  const isToday = (t) => dayKey(t) === dayKey(Date.now());
  function niceDate(t) {
    if (isToday(t)) return 'Today';
    if (dayKey(t) === dayKey(Date.now() - 864e5)) return 'Yesterday';
    return new Date(t).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  }
  const todayMinutes = () => S.log.filter((r) => isToday(r.at)).reduce((n, r) => n + (r.minutes || 0), 0);
  const activeGoals = () => S.activeGoals.map(goalById).filter(Boolean);
  const placeLabel = (id) => (PLACES.find((p) => p.id === id) || {}).label || id;
  const effortLabel = (id) => (EFFORTS.find((e) => e.id === id) || {}).label || id;
  const goalGear = (g, where) => [...new Set(g.activities.filter((a) => a.kind !== 'outing' && a.where.includes(where)).flatMap((a) => a.gear || []))].sort();
  const cpLevel = (gid, cid) => ((S.checkpoints[gid] || {})[cid] || {}).level || 0;

  // ---------- the session builder ----------
  // A gym has the gear; elsewhere, only what she ticked as handy.
  const hasGear = (a, where) => where === 'gym' || (a.gear || []).every((x) => S.gear.includes(x));
  function allowedEfforts(effort) {
    if (effort === 'gentle') return ['gentle'];
    if (effort === 'moderate') return ['gentle', 'moderate'];
    return ['moderate', 'strong'];
  }

  function buildSession(g, opts, budget, exclude = []) {
    const lastRec = S.log.find((r) => r.goal === g.id && r.kind === 'session');
    const recent = new Set(lastRec ? lastRec.items : []);
    const fits = (a) => a.kind !== 'outing'
      && (a.where || []).includes(opts.where)
      && hasGear(a, opts.where)
      && !exclude.includes(a.id);
    let pool = g.activities.filter((a) => fits(a) && allowedEfforts(opts.effort).includes(a.effort));
    // If the chosen effort leaves too little to fill the time, let other efforts in.
    const poolMinutes = pool.reduce((n, a) => n + a.minutes, 0);
    if (poolMinutes < budget) pool = g.activities.filter(fits);

    const weight = (a) => (a.effort === opts.effort ? 3 : 1) * (recent.has(a.id) ? 0.4 : 1);
    const attempt = () => {
      const picked = [];
      let left = budget;
      for (;;) {
        const cands = pool.filter((a) => !picked.includes(a) && a.minutes <= left);
        if (!cands.length) break;
        const total = cands.reduce((n, a) => n + weight(a), 0);
        let r = Math.random() * total;
        const pick = cands.find((a) => (r -= weight(a)) <= 0) || cands[cands.length - 1];
        picked.push(pick);
        left -= pick.minutes;
      }
      return { picked, left };
    };
    // Random fills can strand a few minutes; try several and keep the closest fit.
    let best = attempt();
    for (let k = 0; k < 25 && best.left > 0; k++) {
      const next = attempt();
      if (next.left < best.left) best = next;
    }
    const chosen = best.picked;
    chosen.sort((a, b) => EFFORT_ORDER[a.effort] - EFFORT_ORDER[b.effort]);
    return chosen.map((a) => ({ id: a.id, done: false }));
  }

  function swapItem(idx) {
    const cur = S.current;
    const g = goalById(cur.goal);
    const old = actById(g, cur.items[idx].id);
    const used = cur.items.map((i) => i.id).concat(cur.exclude || []);
    const planned = cur.items.reduce((n, i) => n + actById(g, i.id).minutes, 0);
    const room = cur.minutes - planned + old.minutes;
    const fits = (a) => a.kind !== 'outing' && !used.includes(a.id)
      && (a.where || []).includes(cur.where)
      && hasGear(a, cur.where)
      && a.minutes <= Math.max(room, old.minutes);
    let cands = g.activities.filter((a) => fits(a) && allowedEfforts(cur.effort).includes(a.effort));
    if (!cands.length) cands = g.activities.filter(fits);
    if (!cands.length) { flash = 'Nothing else fits here right now. You can skip that one.'; return; }
    const pick = cands[Math.floor(Math.random() * cands.length)];
    cur.items[idx] = { id: pick.id, done: false };
    save();
  }

  // ---------- views ----------
  let view = { name: 'home' };
  let flash = '';
  const app = document.getElementById('app');

  function go(v) { view = v; render(); window.scrollTo(0, 0); }

  function render() {
    if (!LIB.goals.length) {
      app.innerHTML = '<div class="empty"><h1>No goals found</h1><p>The activity library (data/library.js) did not load.</p></div>';
      return;
    }
    if (!activeGoals().length && view.name !== 'goals') view = { name: 'goals', first: true };
    const fn = VIEWS[view.name] || VIEWS.home;
    app.innerHTML = fn(view);
    if (flash) {
      const f = app.querySelector('[data-flash]');
      if (f) { f.textContent = flash; f.hidden = false; }
      flash = '';
    }
  }

  const back = (label = 'Back', to = 'home') => `<div class="topbar"><button class="link" data-act="go" data-to="${to}">← ${esc(label)}</button><span class="brand">Toward</span></div>`;
  const flashBox = '<p class="card quick small" data-flash hidden></p>';

  function chips(name, list, current, opts = {}) {
    return `<div class="chips" role="group">${list.map((o) => {
      const on = opts.multi ? current.includes(o.id) : current === o.id;
      return `<button class="chip" data-act="${opts.act || 'opt'}" data-key="${name}" data-val="${esc(o.id)}" aria-pressed="${on}">${esc(o.label)}${o.sub ? `<span class="sub">${esc(o.sub)}</span>` : ''}</button>`;
    }).join('')}</div>`;
  }

  const VIEWS = {
    home() {
      const goals = activeGoals();
      const t = todayMinutes();
      const last = S.last && goalById(S.last.goal) && S.activeGoals.includes(S.last.goal) ? S.last : null;
      let html = `<div class="topbar"><span class="brand">Toward</span><button class="link" data-act="go" data-to="goals">Your goals</button></div>`;
      if (S.current) {
        const g = goalById(S.current.goal);
        if (g) html += `<div class="card quick"><p><b>You have a session open:</b> ${esc(g.emoji)} ${esc(g.title)}, ${S.current.minutes} min.</p><div class="row"><button class="primary" data-act="go" data-to="session">Back to it</button><button data-act="drop-current">Put it away</button></div></div>`;
      }
      html += `<h1>What feels interesting today?</h1>`;
      if (t > 0) html += `<p class="soft">Today so far: ${t} min of movement.</p>`;
      if (last && !S.current) {
        const g = goalById(last.goal);
        html += `<button class="card goal-card quick" data-act="quick"><span class="emoji">⚡</span><span><h3>Quick start</h3><span class="soft small">${esc(g.emoji)} ${esc(g.title)} · ${last.minutes} min · ${esc(effortLabel(last.effort).toLowerCase())} · ${esc(placeLabel(last.where).toLowerCase())}</span></span></button>`;
      }
      html += '<div class="stack">';
      for (const g of goals) {
        const n = S.log.filter((r) => r.goal === g.id).length;
        const can = g.checkpoints.filter((c) => cpLevel(g.id, c.id) === 2).length;
        const bits = [];
        if (n) bits.push(`${n} time${n === 1 ? '' : 's'} toward this`);
        if (can) bits.push(`${can} of ${g.checkpoints.length} signs of progress`);
        html += `<button class="card goal-card" data-act="setup" data-goal="${g.id}"><span class="emoji">${esc(g.emoji)}</span><span><h3>${esc(g.title)}</h3><span class="soft small">${esc(g.picture)}</span>${bits.length ? `<div class="meta">${bits.join(' · ')}</div>` : ''}</span></button>`;
      }
      html += '</div>';
      return html;
    },

    setup(v) {
      const g = goalById(v.goal);
      const o = v.opts;
      const gear = goalGear(g, o.where);
      const outings = g.activities.filter((a) => a.kind === 'outing' && a.where.includes(o.where));
      return `${back()}
        <h1>${esc(g.emoji)} ${esc(g.title)}</h1>
        <p class="soft">${esc(g.picture)}</p>
        <div class="card" style="margin-top:16px">
          <fieldset><legend>How much time?</legend>${chips('minutes', TIMES, o.minutes)}</fieldset>
          <fieldset><legend>How much effort?</legend>${chips('effort', EFFORTS, o.effort)}
            <p class="hint">Time and effort are separate. Thirty gentle minutes is a perfectly good session.</p></fieldset>
          <fieldset><legend>Where are you?</legend>${chips('where', PLACES, o.where)}</fieldset>
          ${gear.length && o.where !== 'gym' ? `<fieldset><legend>Anything handy?</legend>${chips('gear', gear.map((x) => ({ id: x, label: x })), S.gear, { multi: true, act: 'gear' })}
            <p class="hint">Activities that need nothing are always included.</p></fieldset>` : ''}
          <button class="primary wide" data-act="build">Make my session</button>
        </div>
        <p><button class="link" data-act="goal" data-goal="${g.id}">About this goal and your progress →</button></p>
        ${outings.length ? `<h2>Or do the real thing</h2><div class="stack">${outings.map((a) => `
          <div class="card"><h3>${esc(a.name)}</h3><p class="soft small">About ${a.minutes} min</p><p class="small">${esc(a.helps)}</p>
          <button data-act="outing" data-goal="${g.id}" data-id="${a.id}">I did this — log it</button></div>`).join('')}</div>` : ''}`;
    },

    session() {
      const cur = S.current;
      if (!cur) return VIEWS.home();
      const g = goalById(cur.goal);
      const planned = cur.items.reduce((n, i) => n + actById(g, i.id).minutes, 0);
      let html = `${back('Change the setup', 'setup-current')}
        <h1>${esc(g.emoji)} ${esc(g.title)}</h1>
        <p class="soft">${cur.extra ? `A little more: about ${planned} extra min` : `About ${planned} min`} · ${esc(effortLabel(cur.effort).toLowerCase())} · ${esc(placeLabel(cur.where).toLowerCase())}</p>
        ${cur.items.length && planned < cur.minutes - 2 ? `<p class="card quick small">That's everything that fits right now. Tick something handy on the setup screen, or try another place, for more.</p>` : ''}
        <p class="small soft">Do them in any order. Swap or skip anything that doesn't feel right today.</p>
        ${flashBox}`;
      if (!cur.items.length) {
        html += `<div class="card empty">Nothing in the library fits those choices yet. Try another place or effort, or tick something you have handy.</div>`;
      }
      cur.items.forEach((it, i) => {
        const a = actById(g, it.id);
        html += `<div class="card activity ${it.done ? 'done' : ''}">
          <div class="head"><h3>${esc(a.name)}</h3><span class="mins">~${a.minutes} min</span></div>
          ${(a.gear || []).map((x) => `<span class="tag">${esc(x)}</span>`).join('')}
          <ol>${a.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
          ${a.easier ? `<p class="adjust"><b>Easier:</b> ${esc(a.easier)}</p>` : ''}
          ${a.harder ? `<p class="adjust"><b>Harder:</b> ${esc(a.harder)}</p>` : ''}
          ${a.caution ? `<p class="caution">⚠ ${esc(a.caution)}</p>` : ''}
          <div class="helps"><b>How this helps:</b> ${esc(a.helps)}</div>
          <div class="row">
            <button class="${it.done ? 'primary' : ''}" data-act="toggle" data-i="${i}" aria-pressed="${it.done}">${it.done ? 'Done ✓' : 'Mark done'}</button>
            <button data-act="swap" data-i="${i}">Swap for another</button>
          </div></div>`;
      });
      html += `<div class="sticky-foot stack">
        <button class="primary wide" data-act="finish">Finish</button>
        <button class="link" data-act="drop-current">Stop here without logging</button>
      </div>`;
      return html;
    },

    finish(v) {
      const rec = S.log.find((r) => r.id === v.rec);
      if (!rec) return VIEWS.home();
      const g = goalById(rec.goal);
      const t = todayMinutes();
      const offered = (rec.offered || rec.items).map((id) => actById(g, id)).filter(Boolean);
      return `<div class="topbar"><span class="brand">Toward</span></div>
        <h1>${rec.extra ? 'Nice. That’s added on.' : 'That’s a complete session.'}</h1>
        <p class="soft">${rec.minutes} min toward <b>${esc(g.title)}</b>${t > rec.minutes ? `, ${t} min of movement today` : ''}.</p>
        <div class="card stack">
          <p class="small soft">What you did (untick anything you skipped):</p>
          ${offered.map((a) => `<label class="check"><input type="checkbox" data-did="${a.id}" ${rec.items.includes(a.id) ? 'checked' : ''}><span>${esc(a.name)} <span class="soft small">~${a.minutes} min</span></span></label>`).join('')}
        </div>
        <div class="card">
          <fieldset><legend>How did it feel? <span class="soft small">(optional)</span></legend>${chips('feel', FEELS, rec.feel, { act: 'feel' })}</fieldset>
          <label class="small soft" for="note">Anything you noticed? <span class="small">(optional)</span></label>
          <textarea id="note" data-note="${rec.id}" placeholder="e.g. the hang felt steadier than last week">${esc(rec.note)}</textarea>
        </div>
        <div class="stack">
          <button class="primary wide" data-act="go" data-to="home">That’s enough for today</button>
          ${v.more ? `
            <div class="card stack">
              <p><b>A little more of the same goal</b></p>
              <button data-act="more" data-add="5">Add 5 more minutes <span class="soft small">(about ${t + 5} min today)</span></button>
              <button data-act="more" data-add="10">Add 10 more minutes <span class="soft small">(about ${t + 10} min today)</span></button>
              <button data-act="go" data-to="home">Something for a different goal</button>
            </div>`
            : `<button class="wide" data-act="more-open" data-rec="${rec.id}">I feel like doing a little more</button>`}
        </div>`;
    },

    goal(v) {
      const g = goalById(v.goal);
      const recs = S.log.filter((r) => r.goal === g.id);
      const outings = g.activities.filter((a) => a.kind === 'outing');
      return `${back()}
        <h1>${esc(g.emoji)} ${esc(g.title)}</h1>
        <p class="soft">${esc(g.picture)}</p>
        <p>${esc(g.about)}</p>
        <button class="primary wide" style="margin:12px 0" data-act="setup" data-goal="${g.id}">Make a session for this</button>
        ${flashBox}
        <h2>Signs of progress</h2>
        <div class="card cp">
          <p class="small soft">Rate these whenever you like. They're for noticing, not for passing.</p>
          ${g.checkpoints.map((c) => {
            const lv = cpLevel(g.id, c.id);
            const when = ((S.checkpoints[g.id] || {})[c.id] || {}).at;
            return `<div class="cp-row"><div>${esc(c.text)}</div>
              ${chips(c.id, CP_LEVELS.map((l, i) => ({ id: String(i), label: l })), String(lv), { act: 'cp' })}
              ${when ? `<div class="hint">Updated ${esc(niceDate(when))}</div>` : ''}</div>`;
          }).join('')}
        </div>
        ${outings.length ? `<h2>Did the real thing?</h2><div class="card stack">
          ${outings.map((a) => `<button data-act="outing" data-goal="${g.id}" data-id="${a.id}">${esc(a.name)}</button>`).join('')}
          <button data-act="outing" data-goal="${g.id}" data-id="">Something else</button></div>` : ''}
        <h2>What you've done toward this</h2>
        <div class="card">${recs.length ? recs.slice(0, 40).map((r) => logItem(g, r)).join('') : '<p class="soft">Nothing logged yet. Five minutes counts.</p>'}</div>
        <details class="card"><summary><b>Every activity for this goal</b></summary>
          ${g.activities.map((a) => `<p class="small"><b>${esc(a.name)}</b> <span class="soft">· ~${a.minutes} min · ${esc(effortLabel(a.effort).toLowerCase())} · ${a.where.map(placeLabel).join(', ').toLowerCase()}${a.kind === 'outing' ? ' · the real thing' : ''}</span></p>`).join('')}
        </details>`;
    },

    outing(v) {
      const g = goalById(v.goal);
      const a = actById(g, v.id);
      return `${back('Back', 'goal-' + g.id)}
        <h1>${esc(g.emoji)} Log what you did</h1>
        <div class="card stack">
          ${a ? `<h3>${esc(a.name)}</h3><p class="small soft">${esc(a.helps)}</p>`
            : `<label for="o-name">What did you do?</label><input type="text" id="o-name" placeholder="e.g. walked the hill road with a friend">`}
          <label for="o-min">About how many minutes?</label>
          <input type="number" id="o-min" min="1" max="600" inputmode="numeric" value="${a ? a.minutes : 30}">
          <fieldset><legend>How did it feel? <span class="soft small">(optional)</span></legend>${chips('feel', FEELS, v.feel || null, { act: 'outing-feel' })}</fieldset>
          <label for="o-note">Anything you noticed? <span class="soft small">(optional)</span></label>
          <textarea id="o-note"></textarea>
          <button class="primary" data-act="save-outing">Save</button>
        </div>`;
    },

    goals(v) {
      return `${v.first ? '<div class="topbar"><span class="brand">Toward</span></div>' : back()}
        <h1>What would you like to work toward?</h1>
        <p class="soft">Pick a few things you'd genuinely like to be able to do. You can change these any time.</p>
        <div class="card stack">
          ${LIB.goals.map((g) => `<label class="check"><input type="checkbox" data-goalcheck="${g.id}" ${S.activeGoals.includes(g.id) ? 'checked' : ''}>
            <span><b>${esc(g.emoji)} ${esc(g.title)}</b><br><span class="small soft">${esc(g.picture)}</span></span></label>`).join('')}
        </div>
        ${flashBox}
        <button class="primary wide" data-act="save-goals">Done</button>
        <h2>Your data</h2>
        <p class="small soft">Everything stays on this device. Save a backup now and then.</p>
        <div class="row"><button data-act="export">Save a backup</button><button data-act="import">Restore a backup</button></div>`;
    },
  };

  function logItem(g, r) {
    const names = (r.items || []).map((id) => (actById(g, id) || {}).name).filter(Boolean);
    const what = r.kind === 'outing' ? `<b>${esc(r.title || 'The real thing')}</b>` : esc(names.join(', '));
    return `<div class="log-item"><div class="small soft">${esc(niceDate(r.at))} · ${r.minutes} min${r.feel ? ' · ' + FEEL_TEXT[r.feel] : ''}</div>
      <div>${what}</div>${r.note ? `<div class="small soft">“${esc(r.note)}”</div>` : ''}</div>`;
  }

  // ---------- actions ----------
  function startSession(goalId, opts, budget, extra = null) {
    const g = goalById(goalId);
    const exclude = extra ? extra.exclude : [];
    S.current = { goal: goalId, minutes: budget, effort: opts.effort, where: opts.where, items: buildSession(g, opts, budget, exclude), extra: !!extra, exclude };
    if (!extra) S.last = { goal: goalId, minutes: opts.minutes, effort: opts.effort, where: opts.where };
    save();
    go({ name: 'session' });
  }

  function setupOpts(goalId) {
    const base = S.last || { minutes: 5, effort: 'gentle', where: 'home' };
    return { minutes: base.minutes, effort: base.effort, where: base.where };
  }

  const ACTIONS = {
    go(d) {
      if (d.to === 'setup-current' && S.current) return go({ name: 'setup', goal: S.current.goal, opts: { minutes: S.current.extra ? 5 : S.current.minutes, effort: S.current.effort, where: S.current.where } });
      if (d.to.startsWith('goal-')) return go({ name: 'goal', goal: d.to.slice(5) });
      go({ name: d.to });
    },
    setup(d) { go({ name: 'setup', goal: d.goal, opts: setupOpts(d.goal) }); },
    goal(d) { go({ name: 'goal', goal: d.goal }); },
    opt(d) {
      view.opts[d.key] = d.key === 'minutes' ? Number(d.val) : d.val;
      render();
    },
    gear(d) {
      S.gear = S.gear.includes(d.val) ? S.gear.filter((x) => x !== d.val) : S.gear.concat(d.val);
      save(); render();
    },
    build() { startSession(view.goal, view.opts, view.opts.minutes); },
    quick() { startSession(S.last.goal, S.last, S.last.minutes); },
    toggle(d) { const it = S.current.items[d.i]; it.done = !it.done; save(); render(); },
    swap(d) { swapItem(Number(d.i)); render(); },
    'drop-current'() { S.current = null; save(); go({ name: 'home' }); },
    finish() {
      const cur = S.current;
      const g = goalById(cur.goal);
      const marked = cur.items.filter((i) => i.done);
      const items = (marked.length ? marked : cur.items).map((i) => i.id);
      const rec = {
        id: uid(), at: Date.now(), goal: cur.goal, kind: 'session', extra: cur.extra,
        minutes: items.reduce((n, id) => n + actById(g, id).minutes, 0),
        effort: cur.effort, where: cur.where, items, offered: cur.items.map((i) => i.id), feel: null, note: '',
      };
      S.log.unshift(rec);
      S.sitting = { goal: cur.goal, effort: cur.effort, where: cur.where, exclude: (cur.exclude || []).concat(cur.items.map((i) => i.id)) };
      S.current = null;
      save();
      go({ name: 'finish', rec: rec.id });
    },
    feel(d) {
      const rec = S.log.find((r) => r.id === view.rec);
      rec.feel = rec.feel === d.val ? null : d.val;
      save(); render();
    },
    'more-open'() { view.more = true; render(); },
    more(d) {
      const s = S.sitting;
      startSession(s.goal, s, Number(d.add), { exclude: s.exclude });
    },
    outing(d) { go({ name: 'outing', goal: d.goal, id: d.id }); },
    'outing-feel'(d) {
      // keep typed values across the re-render
      const keep = { min: val('o-min'), note: val('o-note'), name: val('o-name') };
      view.feel = view.feel === d.val ? null : d.val;
      render();
      setVal('o-min', keep.min); setVal('o-note', keep.note); setVal('o-name', keep.name);
    },
    'save-outing'() {
      const g = goalById(view.goal);
      const a = actById(g, view.id);
      const title = a ? a.name : (val('o-name') || '').trim() || 'Something real';
      const minutes = Math.max(1, Math.min(600, parseInt(val('o-min'), 10) || 0));
      S.log.unshift({ id: uid(), at: Date.now(), goal: g.id, kind: 'outing', title, items: a ? [a.id] : [], minutes, feel: view.feel || null, note: (val('o-note') || '').trim() });
      save();
      flash = `Logged: ${title}. The real thing counts most.`;
      go({ name: 'goal', goal: g.id });
    },
    cp(d) {
      const gid = view.goal;
      S.checkpoints[gid] = S.checkpoints[gid] || {};
      S.checkpoints[gid][d.key] = { level: Number(d.val), at: Date.now() };
      save(); render();
    },
    'save-goals'() {
      const picked = [...app.querySelectorAll('[data-goalcheck]')].filter((c) => c.checked).map((c) => c.dataset.goalcheck);
      if (!picked.length) { flash = 'Pick at least one to start with.'; render(); return; }
      S.activeGoals = picked;
      save();
      go({ name: 'home' });
    },
    export() {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `toward-backup-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    },
    import() {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'application/json,.json';
      input.onchange = async () => {
        try {
          const data = JSON.parse(await input.files[0].text());
          if (!Array.isArray(data.log)) throw new Error('not a backup');
          S = Object.assign(defaults(), data);
          save();
          flash = 'Backup restored.';
        } catch { flash = 'That file is not a Toward backup.'; }
        go({ name: 'goals' });
      };
      input.click();
    },
  };

  const val = (id) => { const el = document.getElementById(id); return el ? el.value : ''; };
  const setVal = (id, v) => { const el = document.getElementById(id); if (el && v != null) el.value = v; };

  app.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const fn = ACTIONS[el.dataset.act];
    if (fn) fn(el.dataset);
  });
  app.addEventListener('change', (e) => {
    const id = e.target.dataset && e.target.dataset.did;
    if (!id || view.name !== 'finish') return;
    const rec = S.log.find((r) => r.id === view.rec);
    const g = goalById(rec.goal);
    rec.items = [...app.querySelectorAll('[data-did]')].filter((c) => c.checked).map((c) => c.dataset.did);
    rec.minutes = rec.items.reduce((n, i) => n + actById(g, i).minutes, 0);
    if (S.sitting) S.sitting.exclude = [...new Set(S.sitting.exclude.concat(rec.offered))];
    save();
    const note = val('note');
    render();
    setVal('note', note);
  });
  app.addEventListener('input', (e) => {
    const id = e.target.dataset && e.target.dataset.note;
    if (!id) return;
    const rec = S.log.find((r) => r.id === id);
    if (rec) { rec.note = e.target.value; save(); }
  });

  // A session left open (closed tab, phone locked) comes back.
  if (S.current) view = { name: 'session' };
  render();

  // For quick checks in the console.
  window.toward = { state: () => S, buildSession, LIB };
})();
