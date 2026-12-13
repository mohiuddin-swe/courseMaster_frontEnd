// Helpers for <input type="datetime-local"> which works in the user's LOCAL time.
// Using toISOString() (UTC) for its value shifts the shown time by the timezone offset.
export const toDateTimeLocalValue = (value) => {
    if (!value) return "";
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return "";
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

// value from datetime-local ("YYYY-MM-DDTHH:mm") is parsed as local time
export const fromDateTimeLocalValue = (value) => (value ? new Date(value).toISOString() : "");
