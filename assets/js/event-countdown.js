(function () {
  // Days-to-go badges, counted by Pacific calendar date.
  //   One event:      <time data-event-date datetime="YYYY-MM-DD"> + one [data-event-countdown]
  //   Several events: each badge carries its own date, data-event-countdown="YYYY-MM-DD"
  //   [data-event-until="YYYY-MM-DD"] hides its element once that day has passed; a
  //   [data-event-group] hides when every such element inside it is hidden.
  // ?today=YYYY-MM-DD in the URL fakes the date for testing.
  const single = document.querySelector('time[data-event-date]');
  const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || '');
  const day = (s) => Date.parse(s + 'T00:00:00Z');
  const badges = [];
  document.querySelectorAll('[data-event-countdown]').forEach((badge) => {
    const own = badge.getAttribute('data-event-countdown');
    const when = isDate(own) ? own : single ? single.dateTime : '';
    const eventDay = day(when);
    if (!Number.isFinite(eventDay)) return;
    badges.push({ badge, eventDay, number: badge.querySelector('strong'), label: badge.querySelector('span') });
  });
  const until = [];
  document.querySelectorAll('[data-event-until]').forEach((el) => {
    const last = day(el.getAttribute('data-event-until'));
    if (Number.isFinite(last)) until.push({ el, last });
  });
  if (!badges.length && !until.length) return;

  // Compare calendar dates, so 23- and 25-hour Pacific days each count as one.
  const pacific = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles', year: 'numeric', month: 'numeric', day: 'numeric'
  });
  const fake = new URLSearchParams(location.search).get('today');
  let timer;

  function update() {
    clearTimeout(timer);
    const now = Date.now();
    let today;
    if (isDate(fake)) {
      today = day(fake);
    } else {
      const parts = {};
      for (const { type, value } of pacific.formatToParts(now)) parts[type] = value;
      today = Date.UTC(parts.year, parts.month - 1, parts.day);
    }

    for (const { badge, eventDay, number, label } of badges) {
      const days = (eventDay - today) / 86400000;
      if (days < 0) {
        badge.hidden = true;
        continue;
      }
      const value = days === 0 ? 'Today' : String(days);
      if (number.textContent !== value) {
        number.textContent = value;
        label.textContent = days === 0 ? '' : days === 1 ? 'day to go' : 'days to go';
        badge.classList.toggle('is-today', days === 0);
      }
      badge.hidden = false;
    }

    for (const { el, last } of until) el.hidden = today > last;
    document.querySelectorAll('[data-event-group]').forEach((group) => {
      const items = group.querySelectorAll('[data-event-until]');
      if (items.length) group.hidden = Array.from(items).every((item) => item.hidden);
    });

    // Pacific midnight is always on a UTC hour boundary, even when the offset changes.
    timer = setTimeout(update, 3600000 - now % 3600000);
  }

  update();
  window.addEventListener('pageshow', update);
  document.addEventListener('visibilitychange', update);
}());
