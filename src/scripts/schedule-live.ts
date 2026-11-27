// Kyiv-time helpers and live highlighting of the schedule tables.
export function kyivNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Kyiv', weekday: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)!.value;
  const day = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(get('weekday')) + 1; // 1..7
  const h = +get('hour') % 24, m = +get('minute'), sec = +get('second');
  return { day, min: h * 60 + m, sec, hhmm: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}` };
}

export const toMin = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

// Marks today's column, the training on now (.live) and the next one today (.next).
export function highlight() {
  const { day, min } = kyivNow();
  document.querySelectorAll('.tt [data-day]').forEach((el) => el.classList.toggle('today', +(el as HTMLElement).dataset.day! === day));
  document.querySelectorAll('.ttc-days [data-wd]').forEach((el) => el.classList.toggle('today', +(el as HTMLElement).dataset.wd! === day));
  const cells = [...document.querySelectorAll<HTMLElement>('[data-from][data-day]')];
  cells.forEach((c) => c.classList.remove('live', 'next'));
  const today = cells.filter((c) => +c.dataset.day! === day);
  today.forEach((c) => { if (toMin(c.dataset.from!) <= min && min < toMin(c.dataset.to!)) c.classList.add('live'); });
  const upcoming = today.filter((c) => toMin(c.dataset.from!) > min);
  const first = Math.min(...upcoming.map((c) => toMin(c.dataset.from!)));
  upcoming.forEach((c) => { if (toMin(c.dataset.from!) === first) c.classList.add('next'); });
  return day;
}
