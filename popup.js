import { renderCalendar, monthLabel } from './calendar.js';

const SOCIAL_DOMAINS = new Set([
  'facebook.com', 'twitter.com', 'x.com', 'instagram.com', 'tiktok.com',
  'reddit.com', 'snapchat.com', 'pinterest.com', 'tumblr.com', 'threads.net',
  'youtube.com', 'twitch.tv', '9gag.com', 'imgur.com', 'netflix.com',
  'hulu.com', 'disneyplus.com', 'hbomax.com',
]);

const PRODUCTIVE_DOMAINS = new Set([
  'github.com', 'gitlab.com', 'bitbucket.org', 'stackoverflow.com',
  'stackexchange.com', 'developer.mozilla.org', 'docs.google.com',
  'sheets.google.com', 'slides.google.com', 'drive.google.com',
  'mail.google.com', 'calendar.google.com', 'notion.so', 'linear.app',
  'asana.com', 'trello.com', 'jira.com', 'atlassian.net', 'slack.com',
  'figma.com', 'replit.com', 'vercel.com', 'netlify.com', 'aws.amazon.com',
  'console.cloud.google.com', 'azure.com', 'chatgpt.com', 'claude.ai',
  'arxiv.org', 'medium.com', 'substack.com', 'leetcode.com',
]);

function classify(domain) {
  if (SOCIAL_DOMAINS.has(domain)) return 'social';
  if (PRODUCTIVE_DOMAINS.has(domain)) return 'productive';
  return 'neutral';
}

function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function formatTime(sec) {
  if (sec < 60) return `${sec}s`;
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

async function loadDomains() {
  const key = `data_${todayIso()}`;
  const obj = await chrome.storage.local.get(key);
  return obj[key] || {};
}

function renderDomains(domains) {
  const list = document.getElementById('dm-domain-list');
  const totalEl = document.getElementById('dm-total-time');
  list.innerHTML = '';

  const entries = Object.entries(domains)
    .filter(([, s]) => s > 0)
    .sort((a, b) => b[1] - a[1]);

  const total = entries.reduce((acc, [, s]) => acc + s, 0);
  totalEl.textContent = total > 0 ? formatTime(total) : '0m';

  if (entries.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'dm-empty';
    empty.textContent = 'No activity tracked yet today.';
    list.appendChild(empty);
    return;
  }

  const max = entries[0][1];
  for (const [domain, sec] of entries.slice(0, 12)) {
    const row = document.createElement('div');
    row.className = 'dm-domain-row';

    const name = document.createElement('div');
    name.className = 'dm-domain-name';
    name.textContent = domain;
    name.title = domain;

    const time = document.createElement('div');
    time.className = 'dm-domain-time';
    time.textContent = formatTime(sec);

    const track = document.createElement('div');
    track.className = 'dm-bar-track';
    const fill = document.createElement('div');
    const cls = classify(domain);
    fill.className = `dm-bar-fill is-${cls}`;
    const pct = max > 0 ? Math.max(2, Math.round((sec / max) * 100)) : 0;
    fill.style.width = `${pct}%`;
    track.appendChild(fill);

    row.appendChild(name);
    row.appendChild(time);
    row.appendChild(track);
    list.appendChild(row);
  }
}

async function loadVerdict() {
  const key = `aiVerdict_${todayIso()}`;
  const obj = await chrome.storage.local.get(key);
  return obj[key];
}

function renderVerdict(v) {
  const labelEl = document.getElementById('dm-verdict-label');
  const scoreEl = document.getElementById('dm-verdict-score');
  const summaryEl = document.getElementById('dm-verdict-summary');
  const projectionEl = document.getElementById('dm-verdict-projection');

  labelEl.classList.remove(
    'dm-verdict-productive',
    'dm-verdict-mixed',
    'dm-verdict-lazy',
  );

  if (!v) {
    labelEl.textContent = '—';
    labelEl.classList.add('dm-verdict-mixed');
    scoreEl.textContent = '—';
    projectionEl.textContent = '';
    return;
  }

  labelEl.textContent = v.verdict;
  labelEl.classList.add(`dm-verdict-${v.verdict}`);
  scoreEl.textContent = String(v.score);
  summaryEl.textContent = v.summary || '';
  projectionEl.textContent = v.projection || '';
}

let calYear;
let calMonth;

async function refreshCalendar() {
  const titleEl = document.getElementById('dm-calendar-title');
  titleEl.textContent = monthLabel(calYear, calMonth);
  await renderCalendar(document.getElementById('dm-calendar'), calYear, calMonth);
}

async function refreshAll() {
  const [domains, verdict] = await Promise.all([loadDomains(), loadVerdict()]);
  renderDomains(domains);
  renderVerdict(verdict);
  await refreshCalendar();
}

async function init() {
  const now = new Date();
  calYear = now.getFullYear();
  calMonth = now.getMonth();

  try {
    await new Promise((resolve) => {
      chrome.runtime.sendMessage({ type: 'FLUSH_NOW' }, () => resolve());
      setTimeout(resolve, 250);
    });
  } catch {}

  try {
    await new Promise((resolve) => {
      chrome.runtime.sendMessage({ type: 'RUN_AI_NOW' }, () => resolve());
      setTimeout(resolve, 400);
    });
  } catch {}

  await refreshAll();
}

function bindEvents() {
  const refreshBtn = document.getElementById('dm-refresh-ai');
  const calPrev = document.getElementById('dm-cal-prev');
  const calNext = document.getElementById('dm-cal-next');

  refreshBtn.addEventListener('click', async () => {
    refreshBtn.classList.add('is-spinning');
    chrome.runtime.sendMessage({ type: 'RUN_AI_NOW' }, async () => {
      await refreshAll();
      refreshBtn.classList.remove('is-spinning');
    });
  });

  calPrev.addEventListener('click', async () => {
    calMonth -= 1;
    if (calMonth < 0) {
      calMonth = 11;
      calYear -= 1;
    }
    await refreshCalendar();
  });
  calNext.addEventListener('click', async () => {
    calMonth += 1;
    if (calMonth > 11) {
      calMonth = 0;
      calYear += 1;
    }
    await refreshCalendar();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  bindEvents();
  init().catch((e) => console.error('How Online Are U? popup init error:', e));
});
