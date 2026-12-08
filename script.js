document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('[data-tab]');
  const tabViews = document.querySelectorAll('.tab-view');

  function switchTab(targetName) {
    if (!targetName) return;

    const targetId = `view-${targetName}`;
    const targetView = document.getElementById(targetId);

    if (!targetView) {
      console.warn(`No section found with id="${targetId}"`);
      return;
    }

    tabViews.forEach((view) => {
      const isMatch = view.id === targetId;
      view.hidden = !isMatch;
      view.classList.toggle('active', isMatch);
    });

    document.querySelectorAll('.pill-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === targetName);
    });

    window.scrollTo({ top: 0 });
  }

  tabButtons.forEach((item) => {
    item.addEventListener('click', (event) => {
      if (item.tagName === 'A') {
        event.preventDefault();
      }
      switchTab(item.dataset.tab);
    });
  });
});