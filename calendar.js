const DOW = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function pad(n) {
  return String(n).padStart(2, '0');
}

function isoDate(year, month, day) {
  return `${year}-${pad(month + 1)}-${pad(day)}`;
}

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export async function renderCalendar(container, year, month) {
  if (!container) return;
  container.innerHTML = '';

  for (const d of DOW) {
    const head = document.createElement('div');
    head.className = 'dm-cal-dow';
    head.textContent = d;
    container.appendChild(head);
  }

  const firstDay = new Date(year, month, 1);
  const startWeekday = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  const isoKeys = [];
  for (let day = 1; day <= daysInMonth; day++) {
    isoKeys.push(isoDate(year, month, day));
  }

  const verdictKeys = isoKeys.map((iso) => `aiVerdict_${iso}`);
  const stored = await chrome.storage.local.get(verdictKeys);

  for (let i = 0; i < startWeekday; i++) {
    const blank = document.createElement('div');
    blank.className = 'dm-cal-cell is-empty';
    container.appendChild(blank);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const cell = document.createElement('div');
    cell.className = 'dm-cal-cell';
    cell.textContent = String(day);

    const cellDate = new Date(year, month, day);
    const iso = isoDate(year, month, day);
    const verdict = stored[`aiVerdict_${iso}`]?.verdict;

    if (cellDate > today && !isSameDay(cellDate, today)) {
      cell.classList.add('is-future');
    } else if (verdict === 'productive') {
      cell.classList.add('is-productive');
    } else if (verdict === 'mixed') {
      cell.classList.add('is-mixed');
    } else if (verdict === 'lazy') {
      cell.classList.add('is-lazy');
    }

    if (isSameDay(cellDate, today)) {
      cell.classList.add('is-today');
    }

    const score = stored[`aiVerdict_${iso}`]?.score;
    if (verdict) {
      cell.title =
        `${MONTH_NAMES[month]} ${day}: ${verdict}` +
        (typeof score === 'number' ? ` (${score})` : '');
    }

    container.appendChild(cell);
  }
}

export function monthLabel(year, month) {
  return `${MONTH_NAMES[month]} ${year}`;
}
