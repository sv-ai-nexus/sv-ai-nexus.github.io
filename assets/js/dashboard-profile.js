---
layout: null
sitemap: false
---
/* Share the site's real menu, search form and profile with the standalone dashboard. */
{% capture masthead %}{% include masthead.html %}{% endcapture %}
{% capture site_search %}{% include search/search_form.html %}{% endcapture %}
{% capture profile %}{% include author-profile.html %}{% endcapture %}
(() => {
  const bar = document.querySelector('.nexus-nav');
  if (!bar) return;
  bar.innerHTML = {{ masthead | strip | jsonify }};
  const nav = bar.querySelector('#site-nav');
  const current = location.pathname.replace(/\/(index\.html)?$/, '');
  nav.querySelectorAll('a').forEach(link => {
    if (link.origin === location.origin && link.pathname.replace(/\/$/, '') === current) {
      link.setAttribute('aria-current', 'page');
    }
  });
  const menu = nav.querySelector('.greedy-nav__toggle');
  const more = nav.querySelector('.hidden-links');
  more.id = 'more-site-links';
  menu.setAttribute('aria-controls', more.id);
  const syncMenu = () => menu.setAttribute('aria-expanded', String(!more.classList.contains('hidden')));
  syncMenu();
  new MutationObserver(syncMenu).observe(more, { attributes: true, attributeFilter: ['class'] });
  function closeMenu() {
    more.classList.add('hidden');
    menu.classList.remove('close');
  }
  document.addEventListener('click', e => { if (!menu.contains(e.target)) closeMenu(); });
  nav.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !more.classList.contains('hidden')) {
      closeMenu();
      menu.focus();
    }
  });

  const search = nav.querySelector('.search__toggle');
  if (search) {
    const dialog = document.createElement('dialog');
    dialog.className = 'nexus-site-search';
    dialog.setAttribute('aria-label', 'Search the site');
    dialog.innerHTML = '<button type="button" aria-label="Close search">×</button>' +
      {{ site_search | strip | jsonify }};
    document.body.append(dialog);
    search.setAttribute('aria-label', 'Search the site');
    search.setAttribute('aria-haspopup', 'dialog');
    search.addEventListener('click', () => {
      dialog.showModal();
      dialog.querySelector('input').focus();
    });
    dialog.querySelector('button').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  }

  const profile = document.querySelector('.nexus-profile');
  if (!profile) return;
  profile.innerHTML = {{ profile | strip | jsonify }};
  profile.querySelectorAll('.author__avatar a, .author__name a').forEach(link => {
    link.setAttribute('href', '/');
  });
  const button = profile.querySelector('.author__urls-wrapper button');
  const links = profile.querySelector('.author__urls');
  if (button && links) {
    links.id = 'nexus-links';
    button.type = 'button';
    button.setAttribute('aria-controls', links.id);
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => {
      button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') !== 'true'));
    });
    profile.addEventListener('keydown', event => {
      if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
        button.setAttribute('aria-expanded', 'false');
        button.focus();
      }
    });
  }
  profile.hidden = false;
})();
