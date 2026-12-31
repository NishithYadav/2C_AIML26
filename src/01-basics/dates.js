/**
 * Date and time formatting utilities.
 */
export function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function formatISODate(date) {
    const y = date.getUTCFullYear();
    const m = String(date.getUTCMonth() + 1).padStart(2, "0");
    const d = String(date.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}

export function daysBetween(start, end) {
    const msPerDay = 86_400_000;
    const utcA = Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate());
    const utcB = Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate());
    return Math.round((utcB - utcA) / msPerDay);
}

export function relativeTime(targetDate, now = new Date()) {
    const diffSec = Math.round((targetDate.getTime() - now.getTime()) / 1000);
    const abs = Math.abs(diffSec);
    if (abs < 60) return "just now";
    const suffix = diffSec < 0 ? "ago" : "from now";
    if (abs < 3600) return `${Math.floor(abs / 60)}m ${suffix}`;
    if (abs < 86400) return `${Math.floor(abs / 3600)}h ${suffix}`;
    return `${Math.floor(abs / 86400)}d ${suffix}`;
}
