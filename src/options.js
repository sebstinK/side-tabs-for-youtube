/* Side Tabs for YouTube – MIT License. Options page: reads and saves the settings. */
(() => {
  'use strict';

  const S = globalThis.ytsSettings;
  const store = chrome.storage.sync;
  const msg = (id) => chrome.i18n.getMessage(id);
  const LABELS = { related: 'tabRelated', description: 'tabDescription', comments: 'tabComments' };
  const $ = (id) => document.getElementById(id);
  let cfg = S.normalize();

  for (const el of document.querySelectorAll('[data-i18n]')) {
    const text = msg(el.dataset.i18n);
    if (text) el.textContent = text;
  }

  function save() {
    cfg = S.normalize(cfg);
    store.set({ [S.KEY]: cfg });
    render();
  }

  function move(i, by) {
    const order = [...cfg.order];
    [order[i], order[i + by]] = [order[i + by], order[i]];
    cfg.order = order;
    save();
  }

  function arrow(text, name, disabled, onClick) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = text;
    btn.title = btn.ariaLabel = name;
    btn.disabled = disabled;
    btn.addEventListener('click', onClick);
    return btn;
  }

  function render() {
    const list = $('order');
    list.textContent = '';
    cfg.order.forEach((key, i) => {
      const li = document.createElement('li');
      const label = document.createElement('label');
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.checked = !cfg.hidden.includes(key);
      // The last visible tab can't be hidden.
      box.disabled = box.checked && cfg.hidden.length === cfg.order.length - 1;
      box.addEventListener('change', () => {
        cfg.hidden = box.checked ? cfg.hidden.filter((k) => k !== key) : [...cfg.hidden, key];
        save();
      });
      label.append(box, ' ', msg(LABELS[key]) || key);

      li.append(
        label,
        arrow('↑', msg('optMoveUp') || 'Move up', i === 0, () => move(i, -1)),
        arrow('↓', msg('optMoveDown') || 'Move down', i === cfg.order.length - 1, () => move(i, 1))
      );
      list.appendChild(li);
    });
    $('startTab').value = cfg.startTab;
    $('autoOpen').checked = cfg.autoOpen;
    $('theater').checked = cfg.theater;
  }

  $('startTab').addEventListener('change', (e) => { cfg.startTab = e.target.value; save(); });
  $('autoOpen').addEventListener('change', (e) => { cfg.autoOpen = e.target.checked; save(); });
  $('theater').addEventListener('change', (e) => { cfg.theater = e.target.checked; save(); });

  store.get(S.KEY, (res) => {
    cfg = S.normalize(res?.[S.KEY]);
    render();
  });
})();
