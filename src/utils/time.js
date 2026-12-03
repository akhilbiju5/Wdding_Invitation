// Converts a wedding date/time in a given IANA timezone to a UTC timestamp (ms).
// Returns null for missing/invalid input, so the UI never shows NaN.
function offsetMs(ts, timeZone) {
  const p = new Intl.DateTimeFormat("en-US", {
    timeZone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit"
  }).formatToParts(new Date(ts)).reduce((a, x) => ((a[x.type] = x.value), a), {});
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - Math.floor(ts / 1000) * 1000;
}

export function getTargetTimestamp({ weddingDate, weddingTime, timeZone }) {
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(weddingDate || "");
  const t = /^(\d{2}):(\d{2})$/.exec(weddingTime || "00:00");
  if (!d || !t) return null;
  const [y, mo, day, h, mi] = [+d[1], +d[2], +d[3], +t[1], +t[2]];
  const guess = Date.UTC(y, mo - 1, day, h, mi);
  const c = new Date(guess);
  if (h > 23 || mi > 59 || c.getUTCFullYear() !== y || c.getUTCMonth() !== mo - 1 || c.getUTCDate() !== day) return null;
  try {
    const first = guess - offsetMs(guess, timeZone);
    return guess - offsetMs(first, timeZone);
  } catch {
    return null; // invalid timezone
  }
}
