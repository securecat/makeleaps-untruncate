(() => {
  const SEL = 'td[ng-bind="document.project_name"]';
  const TIP_EVENTS = ['mouseenter', 'mouseover', 'mousemove'];
  const blockTip = e => e.stopImmediatePropagation();

  const fix = () => {
    if (!window.angular) return;
    document.querySelectorAll(SEL).forEach(td => {
      let name;
      try { name = angular.element(td).scope().document.project_name; } catch (e) {}
      if (name && td.textContent !== name) {
        td.textContent = name;
        td.classList.remove('truncated');
      }
      // 全文表示にしたセルでは hover ツールチップを出さない
      if (name && !td.__noTip) {
        TIP_EVENTS.forEach(ev => td.addEventListener(ev, blockTip, true));
        td.removeAttribute('title');
        td.removeAttribute('data-original-title');
        td.__noTip = true;
      }
    });
  };

  let t;
  new MutationObserver(() => { clearTimeout(t); t = setTimeout(fix, 100); })
    .observe(document.body, { childList: true, subtree: true, characterData: true });
  fix();
})();
