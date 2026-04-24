import { runAIAnalysis } from './ai.js';

const STATE_KEY = 'tracker_state';
const IDLE_DETECTION_SECONDS = 60;
const ALARM_AI = 'daymirror_ai_analysis';
const ALARM_FLUSH = 'daymirror_flush';

function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `data_${y}-${m}-${d}`;
}

function extractDomain(url) {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (!/^https?:$/.test(u.protocol)) return null;
    return u.hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
}

async function getState() {
  const obj = await chrome.storage.local.get(STATE_KEY);
  return obj[STATE_KEY] || { domain: null, startedAt: null, paused: false };
}

async function setState(state) {
  await chrome.storage.local.set({ [STATE_KEY]: state });
}

async function flushElapsed(state, now = Date.now()) {
  if (!state || !state.domain || !state.startedAt || state.paused) return;
  const elapsedSec = Math.floor((now - state.startedAt) / 1000);
  if (elapsedSec <= 0) return;

  const key = todayKey(new Date(state.startedAt));
  const obj = await chrome.storage.local.get(key);
  const dayData = obj[key] || {};
  dayData[state.domain] = (dayData[state.domain] || 0) + elapsedSec;
  await chrome.storage.local.set({ [key]: dayData });
}

async function switchTo(domain) {
  const state = await getState();
  const now = Date.now();
  await flushElapsed(state, now);
  await setState({
    domain,
    startedAt: domain ? now : null,
    paused: false,
  });
}

async function pauseTracking() {
  const state = await getState();
  await flushElapsed(state, Date.now());
  await setState({ domain: state.domain, startedAt: null, paused: true });
}

async function resumeTracking() {
  const state = await getState();
  if (!state.paused) return;
  let domain = state.domain;
  try {
    const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
    if (tab && tab.url) {
      const d = extractDomain(tab.url);
      if (d) domain = d;
    }
  } catch {}
  await setState({
    domain,
    startedAt: domain ? Date.now() : null,
    paused: false,
  });
}

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  try {
    const tab = await chrome.tabs.get(activeInfo.tabId);
    const d = extractDomain(tab.url);
    await switchTo(d);
  } catch {}
});

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (!changeInfo.url && changeInfo.status !== 'complete') return;
  if (!tab.active) return;
  const d = extractDomain(tab.url);
  await switchTo(d);
});

chrome.windows.onFocusChanged.addListener(async (windowId) => {
  if (windowId === chrome.windows.WINDOW_ID_NONE) {
    await pauseTracking();
    return;
  }
  try {
    const [tab] = await chrome.tabs.query({ active: true, windowId });
    if (tab) {
      const d = extractDomain(tab.url);
      await switchTo(d);
    }
  } catch {}
});

chrome.idle.setDetectionInterval(IDLE_DETECTION_SECONDS);
chrome.idle.onStateChanged.addListener(async (newState) => {
  if (newState === 'idle' || newState === 'locked') {
    await pauseTracking();
  } else if (newState === 'active') {
    await resumeTracking();
  }
});

chrome.alarms.create(ALARM_AI, { periodInMinutes: 30, delayInMinutes: 1 });
chrome.alarms.create(ALARM_FLUSH, { periodInMinutes: 1 });

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === ALARM_FLUSH) {
    const state = await getState();
    if (state.domain && state.startedAt && !state.paused) {
      const now = Date.now();
      await flushElapsed(state, now);
      await setState({ ...state, startedAt: now });
    }
    return;
  }
  if (alarm.name === ALARM_AI) {
    try {
      await runAIAnalysis();
    } catch (e) {
      console.warn('DayMirror AI analysis failed:', e);
    }
  }
});

chrome.runtime.onInstalled.addListener(async () => {
  await setState({ domain: null, startedAt: null, paused: false });
});

chrome.runtime.onStartup.addListener(async () => {
  await setState({ domain: null, startedAt: null, paused: false });
});

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg && msg.type === 'RUN_AI_NOW') {
    (async () => {
      try {
        const result = await runAIAnalysis();
        sendResponse({ ok: true, result });
      } catch (e) {
        sendResponse({ ok: false, error: String(e?.message || e) });
      }
    })();
    return true;
  }
  if (msg && msg.type === 'FLUSH_NOW') {
    (async () => {
      const state = await getState();
      if (state.domain && state.startedAt && !state.paused) {
        const now = Date.now();
        await flushElapsed(state, now);
        await setState({ ...state, startedAt: now });
      }
      sendResponse({ ok: true });
    })();
    return true;
  }
});
