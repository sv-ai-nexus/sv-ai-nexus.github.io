(function () {
  const date = document.querySelector('time[data-event-date]');
  const badge = document.querySelector('[data-event-countdown]');
  if (!date || !badge) return;

  // Compare calendar dates, so 23- and 25-hour Pacific days each count as one.
  const eventDay = Date.parse(date.dateTime + 'T00:00:00Z');
  if (!Number.isFinite(eventDay)) return;
  const pacific = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles', year: 'numeric', month: 'numeric', day: 'numeric'
  });
  const number = badge.querySelector('strong');
  const label = badge.querySelector('span');
  let timer;

  function update() {
    clearTimeout(timer);
    const now = Date.now();
    const parts = {};
    for (const { type, value } of pacific.formatToParts(now)) parts[type] = value;
    const today = Date.UTC(parts.year, parts.month - 1, parts.day);
    const days = (eventDay - today) / 86400000;
    if (days < 0) {
      badge.hidden = true;
      return;
    }

    const value = days === 0 ? 'Today' : String(days);
    if (number.textContent !== value) {
      number.textContent = value;
      label.textContent = days === 0 ? '' : days === 1 ? 'day to go' : 'days to go';
      badge.classList.toggle('is-today', days === 0);
    }
    badge.hidden = false;
    // Pacific midnight is always on a UTC hour boundary, even when the offset changes.
    timer = setTimeout(update, 3600000 - now % 3600000);
  }

  update();
  window.addEventListener('pageshow', update);
  document.addEventListener('visibilitychange', update);
}());
