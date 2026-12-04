(() => {
  const SEL = 'td[ng-bind="document.project_name"]';
  const fix = () => {
    if (!window.angular) return;
    document.querySelectorAll(SEL).forEach(td => {
      let name;
      try { name = angular.element(td).scope().document.project_name; } catch (e) {}
      if (name && td.textContent !== name) {
        td.textContent = name;
        td.classList.remove('truncated');
      }
    });
  };
  let t;
  new MutationObserver(() => { clearTimeout(t); t = setTimeout(fix, 100); })
    .observe(document.body, { childList: true, subtree: true, characterData: true });
  fix();
})();
