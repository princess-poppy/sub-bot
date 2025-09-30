// src/utils/utils.mjs

/**
 * Full month names for human-readable formatting.
 */
export const monthNames = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];

/**
 * Format a birthday as either ISO (YYYY-MM-DD) or "Month D" if no year.
 * @param {number} month 1–12
 * @param {number} day   1–31
 * @param {number|null} year full year, or null/undefined
 * @returns {string}
 */
export function formatDate(month, day, year = null) {
  //if (typeof year === 'number') {
  //  const mm = String(month).padStart(2, '0');
  //  const dd = String(day).padStart(2, '0');
  //  return `${year}-${mm}-${dd}`;
  //}
  return `${monthNames[month - 1]} ${day}`;
}

/**
 * Given a birthday entry with { handle, month, day, year? },
 * returns a line like "Alice: 1987-04-23" or "Bob: May 5".
 * @param {{ handle:string, month:number, day:number, year?:number }} entry
 * @returns {string}
 */
export function formatBirthdayEntry(entry) {
  const dateStr = formatDate(entry.month, entry.day, null); // force no year
  return `${entry.handle}: ${dateStr}`;
}
