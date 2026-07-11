const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export const isSameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export const addDays = (date, amount) => {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
};

// Monday-start week
export const startOfWeek = (date) => {
  const day = date.getDay(); // 0 = Sun, 1 = Mon, ...
  const diff = day === 0 ? -6 : 1 - day;
  return addDays(date, diff);
};

export const toISODate = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export const fromISODate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const formatWeekdayShort = (date) =>
  date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();

export const VIEW_DAY_COUNTS = {
  day: 1,
  '3days': 3,
  '5days': 5,
  week: 7,
};

export const getViewDates = (anchorDate, viewMode) => {
  if (viewMode === 'week') {
    const start = startOfWeek(anchorDate);
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  }
  const count = VIEW_DAY_COUNTS[viewMode] || 1;
  return Array.from({ length: count }, (_, i) => addDays(anchorDate, i));
};

export const shiftAnchor = (anchorDate, viewMode, direction) => {
  const count = viewMode === 'week' ? 7 : VIEW_DAY_COUNTS[viewMode] || 1;
  return addDays(anchorDate, count * direction);
};

export const snapAnchorForView = (anchorDate, viewMode) =>
  viewMode === 'week' ? startOfWeek(anchorDate) : anchorDate;

export const formatElapsedTime = (totalSeconds) => {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

export const formatRangeLabel = (dates) => {
  if (dates.length === 1) {
    const d = dates[0];
    return `${MONTHS[d.getMonth()]} ${d.getDate()} ${d.getFullYear()}`;
  }
  const start = dates[0];
  const end = dates[dates.length - 1];
  const startLabel =
    start.getMonth() === end.getMonth()
      ? `${MONTHS[start.getMonth()]} ${start.getDate()}`
      : `${MONTHS[start.getMonth()]} ${start.getDate()}`;
  const endLabel = `${MONTHS[end.getMonth()]} ${end.getDate()} ${end.getFullYear()}`;
  return `${startLabel} - ${endLabel}`;
};

export const formatDurationShort = (totalMinutes) => {
  if (!totalMinutes) return null;
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
};
