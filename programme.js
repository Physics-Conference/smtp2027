(() => {
  const tabs = [...document.querySelectorAll('[data-day]')];
  const panels = [...document.querySelectorAll('.daypanel')];
  const abstracts = [...document.querySelectorAll('.abstract')];
  const search = document.querySelector('#search');
  const normal = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function selectDay(day) {
    for (const tab of tabs) {
      if (tab.dataset.day === day) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
    }
    for (const panel of panels) panel.hidden = panel.id !== 'day-' + day;
  }
  function filter() {
    const term = normal(search.value.trim());
    let count = 0;
    for (const item of abstracts) {
      item.hidden = !normal(item.textContent).includes(term);
      if (!item.hidden) count += 1;
    }
    document.querySelector('#count').textContent = count + (count === 1 ? ' talk' : ' talks');
    document.querySelector('#empty').hidden = count !== 0;
  }
  function visit(hash, scroll) {
    const id = hash.slice(1);
    const panel = panels.find(p => p.id === id);
    const abstract = abstracts.find(p => p.id === id);
    if (panel) {
      selectDay(id.slice(4));
      if (scroll) document.querySelector('.days').scrollIntoView({block: 'start'});
    } else if (abstract) {
      if (abstract.hidden) { search.value = ''; filter(); }
      abstract.open = true;
      if (scroll) abstract.scrollIntoView({block:'start'});
    }
  }
  document.querySelector('#searchwrap').hidden = false;
  search.addEventListener('input', filter);
  document.querySelector('#clear').addEventListener('click', () => { search.value = ''; filter(); search.focus(); });
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#day-"], a[href^="#abstract-"]');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    visit(link.hash, true);
    if (link.hash.startsWith('#abstract-')) document.querySelector(link.hash + ' summary').focus({preventScroll:true});
    else if (link.classList.contains('backslot')) tabs.find(t => t.hash === link.hash).focus({preventScroll:true});
  });
  window.addEventListener('hashchange', () => visit(location.hash, true));
  selectDay(tabs[0].dataset.day);
  visit(location.hash, Boolean(location.hash));
})();
