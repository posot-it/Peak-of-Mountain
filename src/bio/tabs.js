function switchBioTab(tabCode) {
  document.querySelectorAll('.bio-panel').forEach((p) => {
    p.classList.add('hidden');
    p.classList.remove('grid');
  });
  const target = document.getElementById(`bioPanel-${tabCode}`);
  target.classList.remove('hidden');
  target.classList.add('grid');

  document.querySelectorAll('.bio-tab-btn').forEach((btn) => {
    const isTarget = btn.id === `bioTabBtn-${tabCode}`;
    btn.className = isTarget
      ? 'bio-tab-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-600 text-white'
      : 'bio-tab-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400';
  });
}

export { switchBioTab };
