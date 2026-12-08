document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('.pill-btn');
  const siteTitleLink = document.querySelector('.site-title');
  const tabViews = document.querySelectorAll('.tab-view');

  function switchTab(targetName) {
    tabViews.forEach((view) => {
      const isMatch = view.id === `view-${targetName}`;
      view.hidden = !isMatch;
      view.classList.toggle('active', isMatch);
    });

    tabButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === targetName);
    });

    window.scrollTo({ top: 0 });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      switchTab(btn.dataset.tab);
    });
  });

  if (siteTitleLink) {
    siteTitleLink.addEventListener('click', (event) => {
      event.preventDefault();
      switchTab('illustrations');
    });
  }
});