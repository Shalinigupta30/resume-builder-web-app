(() => {
'use strict';
const KEY = 'resume-builder:v1';
const $ = s => document.querySelector(s);
const uid = () => Math.random().toString(36).slice(2, 10);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- icons ---------- */
const I = {
  chev:'<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  up:'<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  down:'<svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  eye:'<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff:'<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
  trash:'<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  mail:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  phone:'<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  pin:'<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  globe:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  in:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>',
  gh:'<svg viewBox="0 0 24 24"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>'
};

/* ---------- schema ---------- */
const PERSONAL = [
  {k:'name', l:'Full name', ph:'Your name'},
  {k:'title', l:'Headline', ph:'Python Developer'},
  {k:'email', l:'Email', ph:'you@example.com', t:'email', half:1},
  {k:'phone', l:'Phone', ph:'+91 98765 43210', t:'tel', half:1},
  {k:'location', l:'Location', ph:'New Delhi, India', half:1},
  {k:'website', l:'Website / portfolio', ph:'yoursite.com', half:1},
  {k:'linkedin', l:'LinkedIn', ph:'linkedin.com/in/you', half:1},
  {k:'github', l:'GitHub', ph:'github.com/you', half:1}
];
const SEC = {
  summary:{label:'Summary'},
  experience:{label:'Experience', one:'position', title:['role','org'], fields:[
    {k:'role', l:'Job title', ph:'Software Developer Intern'},
    {k:'org', l:'Company / organisation', ph:'Company name', half:1},
    {k:'loc', l:'Location', ph:'Remote', half:1},
    {k:'start', l:'Start', ph:'Jun 2025', half:1},
    {k:'end', l:'End', ph:'Present', half:1},
    {k:'bullets', l:'Highlights', ph:'One point per line. Start with a verb and add numbers where you can.', ta:1, hint:'Each line becomes a bullet point.'}]},
  projects:{label:'Projects', one:'project', title:['name','stack'], fields:[
    {k:'name', l:'Project name', ph:'Project name', half:1},
    {k:'link', l:'Link', ph:'github.com/you/project', half:1},
    {k:'stack', l:'Tech stack', ph:'Python, Django, SQLite'},
    {k:'bullets', l:'What it does', ph:'One point per line.', ta:1, hint:'Each line becomes a bullet point.'}]},
  education:{label:'Education', one:'education', title:['degree','school'], fields:[
    {k:'degree', l:'Degree / course', ph:'B.Sc. Computer Science'},
    {k:'school', l:'School / university', ph:'University of Delhi', half:1},
    {k:'loc', l:'Location', ph:'New Delhi', half:1},
    {k:'start', l:'Start', ph:'2023', half:1},
    {k:'end', l:'End', ph:'2026', half:1},
    {k:'detail', l:'Details', ph:'CGPA, relevant coursework, honours', ta:1}]},
  skills:{label:'Skills', one:'skill group', title:['group','items'], fields:[
    {k:'group', l:'Category', ph:'Languages'},
    {k:'items', l:'Skills', ph:'Python, SQL, C++', hint:'Separate with commas.'}]},
  achievements:{label:'Achievements', one:'achievement', title:['title','org'], fields:[
    {k:'title', l:'Achievement', ph:'Finalist, Smart India Hackathon'},
    {k:'org', l:'Organisation', ph:'Organiser', half:1},
    {k:'year', l:'Year', ph:'2025', half:1}]},
  certifications:{label:'Certifications', one:'certification', title:['name','issuer'], fields:[
    {k:'name', l:'Certification', ph:'Certificate name'},
    {k:'issuer', l:'Issuer', ph:'Issuer', half:1},
    {k:'year', l:'Year', ph:'2025', half:1}]}
};
const ORDER = ['summary','experience','projects','education','skills','achievements','certifications'];
const SIDE = ['skills','education','certifications']; // modern template sidebar
const TEMPLATES = [['classic','Classic'],['modern','Modern'],['minimal','Minimal']];
const ACCENTS = ['#6d28d9','#1d4ed8','#0f766e','#b91c1c','#c2410c','#1f2937'];

const blank = () => ({
  personal:Object.fromEntries(PERSONAL.map(f => [f.k,''])), summary:'',
  experience:[], projects:[], education:[], skills:[], achievements:[], certifications:[],
  order:[...ORDER], hidden:[], design:{template:'classic', accent:'#6d28d9', font:'inter', size:'m'}
});
const item = (sec, o = {}) => ({id:uid(), ...Object.fromEntries(SEC[sec].fields.map(f => [f.k,''])), ...o});

const example = () => {
  const d = blank();
  d.example = true;
  d.design.size = 's';
  d.personal = {name:'Shalini Gupta', title:'Python & Django Developer · MCA Student', email:'guptashalini.554433@gmail.com', phone:'',
    location:'New Delhi, India', website:'shalinigupta-portfolio.vercel.app', linkedin:'linkedin.com/in/shalinigupta35', github:'github.com/Shalinigupta30'};
  d.summary = 'Computer Science graduate from the University of Delhi, now pursuing an MCA. I build useful web applications with Python, Django and SQL, and I am exploring how AI and machine learning fit into them, from computer vision to AI agents that browse the web.';
  d.experience = [
    item('experience',{role:'Artificial Intelligence Industrial Training', org:'InternVision', loc:'', start:'2025', end:'2025',
      bullets:'Completed industrial training in artificial intelligence and machine learning fundamentals.\nApplied the concepts in personal projects using the Gemini API for vision and recommendations.'})
  ];
  d.projects = [
    item('projects',{name:'EchoLens — AI Aerial Investigator', link:'echolens-aerial-investigator.vercel.app', stack:'Node.js, Express, Gemini Vision, SQLite, Redis, Docker',
      bullets:'Turns drone and satellite photos into labelled object boxes, scene insights and exportable reports.\nValidates every model-generated box on the server; rate-limited to 10 analyses per hour per IP.'}),
    item('projects',{name:'EchoMyShow — Cinema & Live Events Platform', link:'echomyshow.vercel.app', stack:'Node.js, Three.js, SQLite, Gemini, Vanilla JS',
      bullets:'19-page platform with a 3D film wall, Gemini-powered recommendations and a Three.js seat preview.\nConflict-checked 10-minute seat holds, sessions with CSRF protection and 14 rate-limiting policies.'}),
    item('projects',{name:'ScoutBot — AI Browser Agent', link:'scoutbot-agent.vercel.app', stack:'Puppeteer, Gemini, SerpApi, Vercel Functions',
      bullets:'Agent that searches live prices or drives headless Chrome, choosing one structured action per step.\nAnswers only from text it actually saw on a page; every decision is logged.'})
  ];
  d.education = [
    item('education',{degree:'MCA (Master of Computer Applications)', school:'', loc:'', start:'2026', end:'Present', detail:''}),
    item('education',{degree:'B.Sc. Computer Science', school:'University of Delhi', loc:'New Delhi', start:'2023', end:'2026', detail:''})
  ];
  d.skills = [
    item('skills',{group:'Languages', items:'Python, C++, C, SQL, JavaScript'}),
    item('skills',{group:'Web & databases', items:'Django, Node.js, Express, HTML, CSS, Bootstrap, MySQL, SQLite'}),
    item('skills',{group:'AI & tools', items:'Gemini API, Three.js, Puppeteer, Redis, Docker, Git, Linux'}),
    item('skills',{group:'Foundations', items:'DSA, OOP, DBMS, Operating Systems'})
  ];
  d.achievements = [
    item('achievements',{title:'Finalist, Internal Smart India Hackathon', org:'ENIAC Society, Dept. of Computer Science', year:'2025'}),
    item('achievements',{title:'Campus Ambassador', org:'AICTE MSME Initiative', year:''}),
    item('achievements',{title:'Student volunteer, 12-Week Computer Literacy Programme', org:'Dept. of Computer Science', year:''})
  ];
  d.certifications = [
    item('certifications',{name:'From Zero to SDE Pro: DSA and System Design', issuer:'GUVI × HCL', year:''}),
    item('certifications',{name:'SQL for Analyst', issuer:'', year:''})
  ];
  return d;
};

/* ---------- state & storage ---------- */
const normalize = raw => {
  const d = blank();
  if (!raw || typeof raw !== 'object') return d;
  Object.assign(d.personal, raw.personal || {});
  d.summary = typeof raw.summary === 'string' ? raw.summary : '';
  for (const k of ORDER) if (k !== 'summary' && Array.isArray(raw[k])) d[k] = raw[k].filter(x => x && typeof x === 'object').map(x => item(k, {...x, id:x.id || uid()}));
  if (Array.isArray(raw.order)) { const o = raw.order.filter(k => ORDER.includes(k)); d.order = [...new Set([...o, ...ORDER])]; }
  if (Array.isArray(raw.hidden)) d.hidden = raw.hidden.filter(k => ORDER.includes(k));
  Object.assign(d.design, raw.design || {});
  if (!TEMPLATES.some(t => t[0] === d.design.template)) d.design.template = 'classic';
  if (!/^#[0-9a-f]{6}$/i.test(d.design.accent)) d.design.accent = '#6d28d9';
  d.example = !!raw.example;
  return d;
};
let S;
try { const v = localStorage.getItem(KEY); S = v ? normalize(JSON.parse(v)) : example(); } catch { S = example(); }

let saveT;
const save = () => {
  const el = $('#saved'); el.classList.add('busy'); el.lastChild.textContent = 'Saving…';
  clearTimeout(saveT);
  saveT = setTimeout(() => {
    let ok = true;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { ok = false; }
    el.classList.remove('busy'); el.lastChild.textContent = ok ? 'Saved in this browser' : 'Not saved (storage blocked)';
  }, 350);
};

const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 3200); };

/* ---------- editor ---------- */
const openPanels = new Set(['personal','experience']);
const openItems = new Set();

const field = (f, val, attrs) => {
  const ctl = f.ta
    ? `<textarea ${attrs} placeholder="${esc(f.ph || '')}" rows="4">${esc(val)}</textarea>`
    : `<input type="${f.t || 'text'}" ${attrs} value="${esc(val)}" placeholder="${esc(f.ph || '')}" autocomplete="off">`;
  return `<label class="f${f.half ? ' half' : ''}"><span>${f.l}</span>${ctl}${f.hint ? `<small>${f.hint}</small>` : ''}</label>`;
};

const itemTitle = (sec, it) => {
  const [a, b] = SEC[sec].title, A = (it[a] || '').trim(), B = (it[b] || '').trim();
  return A || B ? `${esc(A || 'Untitled')}${B ? ` <em>· ${esc(B)}</em>` : ''}` : `<em>New ${SEC[sec].one}</em>`;
};

const panelShell = (key, label, count, body, tools) => `
  <section class="panel${openPanels.has(key) ? ' open' : ''}${S.hidden.includes(key) ? ' off' : ''}" data-panel="${key}">
    <header>
      <button class="ph" type="button" data-act="toggle" aria-expanded="${openPanels.has(key)}">${I.chev}<span class="ph-t">${label}</span>${count != null ? `<span class="cnt">${count}</span>` : ''}${S.hidden.includes(key) ? '<span class="off-tag">hidden</span>' : ''}</button>
      ${tools || ''}
    </header>
    <div class="pb">${body}</div>
  </section>`;

const renderEditor = () => {
  let h = panelShell('personal', 'Personal details', null,
    `<div class="grid">${PERSONAL.map(f => field(f, S.personal[f.k], `data-p="${f.k}"`)).join('')}</div>`);
  S.order.forEach((key, idx) => {
    const sec = SEC[key], hid = S.hidden.includes(key);
    const tools = `<div class="tools">
      <button class="ib" type="button" data-act="sec-up" title="Move section up" aria-label="Move ${sec.label} up" ${idx === 0 ? 'disabled' : ''}>${I.up}</button>
      <button class="ib" type="button" data-act="sec-down" title="Move section down" aria-label="Move ${sec.label} down" ${idx === S.order.length - 1 ? 'disabled' : ''}>${I.down}</button>
      <button class="ib" type="button" data-act="sec-hide" title="${hid ? 'Show' : 'Hide'} on resume" aria-label="${hid ? 'Show' : 'Hide'} ${sec.label}" aria-pressed="${hid}">${hid ? I.eyeOff : I.eye}</button></div>`;
    let body;
    if (key === 'summary') {
      body = `<label class="f"><span>A short introduction (2–4 sentences)</span><textarea data-sum rows="5" placeholder="Who you are, what you are good at, and what you are looking for.">${esc(S.summary)}</textarea><small id="sumCount"></small></label>`;
    } else {
      const list = S[key];
      body = (list.length ? '' : `<p class="empty">No ${sec.label.toLowerCase()} yet.</p>`) + list.map((it, i) => `
        <details class="item" data-sec="${key}" data-i="${i}" ${openItems.has(it.id) ? 'open' : ''}>
          <summary>${I.chev}<span class="it">${itemTitle(key, it)}</span>
            <button class="ib" type="button" data-act="it-up" aria-label="Move up" ${i === 0 ? 'disabled' : ''}>${I.up}</button>
            <button class="ib" type="button" data-act="it-down" aria-label="Move down" ${i === list.length - 1 ? 'disabled' : ''}>${I.down}</button>
            <button class="ib del" type="button" data-act="it-del" aria-label="Delete">${I.trash}</button>
          </summary>
          <div class="grid">${sec.fields.map(f => field(f, it[f.k], `data-f="${f.k}"`)).join('')}</div>
        </details>`).join('') + `<button class="btn add" type="button" data-act="add">${I.plus}Add ${sec.one}</button>`;
    }
    h += panelShell(key, sec.label, key === 'summary' ? null : S[key].length, body, tools);
  });
  $('#panels').innerHTML = h;
  sumCount();
};
const sumCount = () => { const c = $('#sumCount'); if (c) { const w = S.summary.trim() ? S.summary.trim().split(/\s+/).length : 0; c.textContent = `${w} words${w > 90 ? ' · try to keep it under 90' : ''}`; } };

const renderDesign = () => {
  const D = S.design;
  $('#tpls').innerHTML = TEMPLATES.map(([k, n]) => {
    const th = k === 'modern'
      ? `<div class="th modern"><div class="sb"><i class="a"></i><i></i><i></i><i class="a"></i><i></i></div><div class="mn"><i class="h" style="width:80%"></i><i></i><i></i><i class="a"></i><i></i><i></i></div></div>`
      : k === 'minimal'
      ? `<div class="th minimal"><i class="h" style="width:55%"></i><div class="ln"><i></i><i></i></div><div class="ln"><i></i><i></i></div><div class="ln"><i></i><i></i></div><div class="ln"><i></i><i></i></div></div>`
      : `<div class="th classic"><i class="h"></i><i style="width:70%;margin:0 auto"></i><i class="a"></i><i></i><i></i><i class="a"></i><i></i><i></i></div>`;
    return `<button type="button" class="tpl" role="radio" aria-checked="${D.template === k}" data-tpl="${k}" style="--tc:${D.accent}">${th}<span class="n">${n}</span></button>`;
  }).join('');
  const custom = !ACCENTS.includes(D.accent.toLowerCase());
  $('#swatches').innerHTML = ACCENTS.map(c => `<button type="button" role="radio" aria-label="Accent ${c}" aria-checked="${D.accent.toLowerCase() === c}" data-accent="${c}" style="--c:${c}"></button>`).join('')
    + `<label title="Custom colour" ${custom ? `style="box-shadow:0 0 0 2px #fff"` : ''}><input type="color" id="accCustom" value="${D.accent}" aria-label="Custom accent colour"></label>`;
  $('#fontSel').value = D.font;
  document.querySelectorAll('#sizeSeg button').forEach(b => b.setAttribute('aria-checked', b.dataset.size === D.size));
};

/* ---------- resume rendering ---------- */
const href = u => { u = String(u || '').trim(); if (!u) return ''; if (/^mailto:|^tel:/i.test(u)) return u; if (!/^https?:\/\//i.test(u)) u = 'https://' + u; try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch { return ''; } };
const bare = u => String(u || '').trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/$/, '');
const lines = s => String(s || '').split('\n').map(x => x.replace(/^\s*[-•*–]\s*/, '').trim()).filter(Boolean);
const dates = (a, b) => { a = (a || '').trim(); b = (b || '').trim(); return a && b ? (a === b ? esc(a) : `${esc(a)} – ${esc(b)}`) : esc(a || b); };
const sub = (...parts) => parts.filter(x => x && String(x).trim()).map(esc).join('<span class="dot">·</span>');
const ul = s => { const L = lines(s); return L.length ? `<ul>${L.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''; };
const filled = (sec, it) => SEC[sec].fields.some(f => String(it[f.k] || '').trim());

const contact = p => {
  const c = [];
  if (p.email) c.push(`<span>${I.mail}<a href="mailto:${esc(p.email.trim())}">${esc(p.email)}</a></span>`);
  if (p.phone) c.push(`<span>${I.phone}<a href="tel:${esc(p.phone.replace(/[^\d+]/g, ''))}">${esc(p.phone)}</a></span>`);
  if (p.location) c.push(`<span>${I.pin}${esc(p.location)}</span>`);
  for (const [k, ic] of [['website', I.globe], ['linkedin', I.in], ['github', I.gh]]) if (p[k]) { const h = href(p[k]); c.push(`<span>${ic}${h ? `<a href="${esc(h)}">${esc(bare(p[k]))}</a>` : esc(p[k])}</span>`); }
  return c.length ? `<div class="contact">${c.join('')}</div>` : '';
};

const SECTION_HTML = {
  summary: () => S.summary.trim() ? `<p class="sum">${esc(S.summary.trim()).replace(/\n+/g, '<br>')}</p>` : '',
  experience: () => S.experience.filter(x => filled('experience', x)).map(x => `<div class="entry"><div class="e-h"><span class="e-t">${esc(x.role) || '<span class="ph-empty">Job title</span>'}</span><span class="e-d">${dates(x.start, x.end)}</span></div>${x.org || x.loc ? `<div class="e-s">${sub(x.org, x.loc)}</div>` : ''}${ul(x.bullets)}</div>`).join(''),
  projects: () => S.projects.filter(x => filled('projects', x)).map(x => { const h = href(x.link); return `<div class="entry proj"><div class="e-h"><span class="e-t">${h ? `<a href="${esc(h)}">${esc(x.name || bare(x.link))}</a>` : esc(x.name) || '<span class="ph-empty">Project</span>'}</span>${x.link ? `<span class="e-d">${h ? `<a href="${esc(h)}">${esc(bare(x.link))}</a>` : esc(x.link)}</span>` : ''}</div>${x.stack ? `<div class="stack">${esc(x.stack)}</div>` : ''}${ul(x.bullets)}</div>`; }).join(''),
  education: () => S.education.filter(x => filled('education', x)).map(x => `<div class="entry"><div class="e-h"><span class="e-t">${esc(x.degree) || '<span class="ph-empty">Degree</span>'}</span><span class="e-d">${dates(x.start, x.end)}</span></div>${x.school || x.loc ? `<div class="e-s">${sub(x.school, x.loc)}</div>` : ''}${ul(x.detail)}</div>`).join(''),
  skills: () => { const L = S.skills.filter(x => (x.items || '').trim()); return L.length ? `<div class="sk">${L.map(x => `<b>${esc(x.group || 'Skills')}</b><span>${x.items.split(',').map(s => s.trim()).filter(Boolean).map(esc).join(', ')}</span>`).join('')}</div>` : ''; },
  achievements: () => S.achievements.filter(x => filled('achievements', x)).map(x => `<div class="entry"><div class="e-h"><span><span class="e-t">${esc(x.title)}</span>${x.org ? `<span class="e-s"> — ${esc(x.org)}</span>` : ''}</span><span class="e-d">${esc(x.year)}</span></div></div>`).join(''),
  certifications: () => S.certifications.filter(x => filled('certifications', x)).map(x => `<div class="entry"><div class="e-h"><span><span class="e-t">${esc(x.name)}</span>${x.issuer ? `<span class="e-s"> — ${esc(x.issuer)}</span>` : ''}</span><span class="e-d">${esc(x.year)}</span></div></div>`).join('')
};
const secBlock = k => { if (S.hidden.includes(k)) return ''; const body = SECTION_HTML[k](); return body ? `<section><h2>${SEC[k].label}</h2><div>${body}</div></section>` : ''; };

const renderResume = () => {
  const D = S.design, p = S.personal, page = $('#resume');
  page.className = `page t-${D.template} f-${D.font} s-${D.size}`;
  page.style.setProperty('--acc', D.accent);
  const head = `<header><h1>${esc(p.name) || '<span class="ph-empty">Your name</span>'}</h1>${p.title ? `<p class="role">${esc(p.title)}</p>` : ''}${contact(p)}</header>`;
  if (D.template === 'modern') {
    page.innerHTML = head + `<div class="side">${S.order.filter(k => SIDE.includes(k)).map(secBlock).join('')}</div><div class="main">${S.order.filter(k => !SIDE.includes(k)).map(secBlock).join('')}</div>`;
  } else {
    page.innerHTML = head + S.order.map(secBlock).join('');
  }
  const nm = (p.name || '').trim();
  document.title = nm ? `${nm} – Resume` : 'Resume Builder | Shalini Gupta';
  requestAnimationFrame(layout);
};

/* scale page to fit and mark page breaks */
const PAGE_H = 1123;
const layout = () => {
  const page = $('#resume'), fit = $('#fit'), sc = $('#scaler');
  page.querySelectorAll('.pbreak').forEach(n => n.remove());
  const h = page.offsetHeight, n = Math.max(1, Math.ceil((h - 4) / PAGE_H));
  for (let i = 1; i < n; i++) { const b = document.createElement('div'); b.className = 'pbreak'; b.style.top = (i * PAGE_H) + 'px'; b.innerHTML = `<span>Page ${i + 1}</span>`; page.appendChild(b); }
  const pill = $('#pages'); pill.textContent = n === 1 ? '1 page' : `${n} pages`; pill.classList.toggle('warn', n > 2);
  const w = fit.clientWidth; if (!w) return;
  const s = Math.min(1, w / 794);
  sc.style.transform = `scale(${s})`; sc.style.height = (h * s) + 'px'; sc.style.width = '794px';
  fit.style.height = (h * s) + 'px';
};
addEventListener('resize', () => { clearTimeout(layout.t); layout.t = setTimeout(layout, 80); });

/* ---------- strength meter ---------- */
const score = () => {
  const p = S.personal, has = k => S[k].some(x => filled(k, x));
  const checks = [
    [!!p.name.trim(), 'Add your full name.'],
    [!!p.title.trim(), 'Add a headline under your name, like “Python Developer”.'],
    [!!p.email.trim(), 'Add an email address so recruiters can reach you.'],
    [!!(p.phone.trim() || p.linkedin.trim()), 'Add a phone number or LinkedIn profile.'],
    [S.summary.trim().split(/\s+/).length >= 15, 'Write a 2–4 sentence summary.'],
    [has('experience') || has('projects'), 'Add at least one experience or project.'],
    [S.experience.concat(S.projects).some(x => lines(x.bullets).length >= 2), 'Give your main role or project at least two bullet points.'],
    [has('education'), 'Add your education.'],
    [S.skills.some(x => (x.items || '').split(',').filter(s => s.trim()).length >= 3), 'List at least three skills.'],
    [/\d/.test(S.experience.concat(S.projects).map(x => x.bullets).join(' ')), 'Add a number to a bullet (users, %, time saved) to show impact.']
  ];
  const done = checks.filter(c => c[0]).length, pct = Math.round(done / checks.length * 100);
  $('#score').textContent = pct + '%'; $('#scoreBar').style.width = pct + '%';
  const next = checks.find(c => !c[0]);
  $('#tip').textContent = next ? 'Next: ' + next[1] : 'Looks complete. Download the PDF and proofread it once more.';
};

const refresh = () => { renderResume(); score(); save(); };
const full = () => { renderDesign(); renderEditor(); refresh(); $('#banner').hidden = !S.example; };

/* ---------- events ---------- */
const panels = $('#panels');
panels.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.p) S.personal[t.dataset.p] = t.value;
  else if ('sum' in t.dataset) { S.summary = t.value; sumCount(); }
  else if (t.dataset.f) {
    const d = t.closest('.item'), sec = d.dataset.sec, it = S[sec][+d.dataset.i];
    it[t.dataset.f] = t.value; d.querySelector('.it').innerHTML = itemTitle(sec, it);
  } else return;
  if (S.example) { S.example = false; }
  refresh();
});
panels.addEventListener('toggle', e => { const d = e.target; if (d.classList?.contains('item')) { const it = S[d.dataset.sec][+d.dataset.i]; d.open ? openItems.add(it.id) : openItems.delete(it.id); } }, true);
panels.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act, pn = b.closest('.panel'), key = pn?.dataset.panel;
  if (act === 'toggle') { openPanels.has(key) ? openPanels.delete(key) : openPanels.add(key); pn.classList.toggle('open'); b.setAttribute('aria-expanded', openPanels.has(key)); return; }
  e.preventDefault();
  const swap = (arr, i, j) => { if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; };
  if (act === 'sec-up' || act === 'sec-down') { const i = S.order.indexOf(key); swap(S.order, i, act === 'sec-up' ? i - 1 : i + 1); }
  else if (act === 'sec-hide') { S.hidden = S.hidden.includes(key) ? S.hidden.filter(k => k !== key) : [...S.hidden, key]; toast(S.hidden.includes(key) ? `${SEC[key].label} hidden from the resume` : `${SEC[key].label} shown on the resume`); }
  else if (act === 'add') { const it = item(key); S[key].push(it); openItems.add(it.id); openPanels.add(key); }
  else {
    const d = b.closest('.item'), sec = d.dataset.sec, i = +d.dataset.i;
    if (act === 'it-up') swap(S[sec], i, i - 1);
    else if (act === 'it-down') swap(S[sec], i, i + 1);
    else if (act === 'it-del') {
      const gone = S[sec].splice(i, 1)[0];
      if (filled(sec, gone)) { lastDeleted = {sec, i, gone}; toastUndo(`Deleted ${SEC[sec].one}`); }
    }
  }
  S.example = false;
  renderEditor(); refresh(); $('#banner').hidden = true;
  if (act === 'add') { const last = panels.querySelector(`[data-panel="${key}"] .item:last-of-type input, [data-panel="${key}"] .item:last-of-type textarea`); last && last.focus(); }
});

let lastDeleted = null;
const toastUndo = msg => {
  const t = $('#toast'); t.innerHTML = `${esc(msg)} <button class="btn small" type="button" id="undo" style="margin-left:10px">Undo</button>`; t.style.pointerEvents = 'auto'; t.classList.add('on');
  clearTimeout(toast.t); toast.t = setTimeout(() => { t.classList.remove('on'); t.style.pointerEvents = ''; }, 5000);
  $('#undo').onclick = () => { if (lastDeleted) { S[lastDeleted.sec].splice(lastDeleted.i, 0, lastDeleted.gone); lastDeleted = null; renderEditor(); refresh(); } t.classList.remove('on'); t.style.pointerEvents = ''; };
};

$('#tpls').addEventListener('click', e => { const b = e.target.closest('[data-tpl]'); if (!b) return; S.design.template = b.dataset.tpl; renderDesign(); refresh(); });
$('#swatches').addEventListener('click', e => { const b = e.target.closest('[data-accent]'); if (!b) return; S.design.accent = b.dataset.accent; renderDesign(); refresh(); });
$('#swatches').addEventListener('input', e => { if (e.target.id === 'accCustom') { S.design.accent = e.target.value; renderResume(); save(); document.querySelectorAll('.tpl').forEach(t => t.style.setProperty('--tc', e.target.value)); document.querySelectorAll('#swatches [data-accent]').forEach(b => b.setAttribute('aria-checked', 'false')); } });
$('#swatches').addEventListener('change', e => { if (e.target.id === 'accCustom') renderDesign(); });
$('#fontSel').addEventListener('change', e => { S.design.font = e.target.value; refresh(); });
$('#sizeSeg').addEventListener('click', e => { const b = e.target.closest('[data-size]'); if (!b) return; S.design.size = b.dataset.size; renderDesign(); refresh(); });

const startBlank = () => {
  const keep = {...S.design}; S = blank(); S.design = keep;
  S.experience.push(item('experience')); S.education.push(item('education')); S.skills.push(item('skills'));
  openItems.clear(); S.experience.concat(S.education, S.skills).forEach(x => openItems.add(x.id));
  openPanels.clear(); openPanels.add('personal');
  full(); toast('Blank resume ready. Start with your name.');
  setTimeout(() => panels.querySelector('[data-p="name"]')?.focus(), 50);
};
const hasContent = () => !S.example && (S.personal.name.trim() || S.summary.trim() || ORDER.some(k => k !== 'summary' && S[k].some(x => filled(k, x))));
$('#btnNew').onclick = () => { if (hasContent() && !confirmReplace('Start a blank resume? Your current one will be replaced. Use Save file first if you want to keep it.')) return; startBlank(); };
$('#bannerNew').onclick = startBlank;
$('#bannerX').onclick = () => { $('#banner').hidden = true; };
$('#btnExample').onclick = () => { if (hasContent() && !confirmReplace('Load the example? Your current resume will be replaced. Use Save file first if you want to keep it.')) return; const keep = S.design; S = example(); S.design = keep; openItems.clear(); full(); toast('Example loaded'); };
const confirmReplace = msg => { try { return window.confirm(msg); } catch { return true; } };

$('#btnExport').onclick = () => {
  const data = JSON.stringify({...S, example:undefined, app:'resume-builder', version:1}, null, 2);
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], {type:'application/json'}));
  a.download = ((S.personal.name || 'resume').trim().replace(/[^\w\- ]+/g, '').replace(/\s+/g, '-').toLowerCase() || 'resume') + '.json';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast('Saved as a .json file. Use Import to open it again.');
};
$('#btnImport').onclick = () => $('#fileIn').click();
$('#fileIn').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try { const raw = JSON.parse(await f.text()); if (!raw.personal) throw 0; S = normalize(raw); S.example = false; openItems.clear(); full(); toast(`Imported ${f.name}`); }
  catch { toast('That file is not a resume saved from this app.'); }
};
$('#btnPdf').onclick = () => {
  const go = () => { toast('In the print window, choose “Save as PDF” as the destination.'); setTimeout(() => window.print(), 250); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
};
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); $('#btnExport').click(); } });

/* mobile tabs */
document.querySelectorAll('.tabs [data-view]').forEach(b => b.onclick = () => {
  $('#app').dataset.view = b.dataset.view;
  document.querySelectorAll('.tabs [data-view]').forEach(x => x.setAttribute('aria-selected', x === b));
  scrollTo(0, 0); requestAnimationFrame(layout);
});

full();
document.fonts && document.fonts.ready.then(layout);
})();
