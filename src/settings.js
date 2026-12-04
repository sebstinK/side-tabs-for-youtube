/* Side Tabs for YouTube – MIT License.
   Settings shared by content.js and the options page. Stored in storage.sync under KEY. */
(() => {
  'use strict';

  const FIXED = ['related', 'description', 'comments'];
  const DEFAULTS = { startTab: 'last', order: FIXED, hidden: [], autoOpen: true, theater: true };

  // Whatever is stored (nothing, an older format, hand-edited values) becomes valid settings.
  function normalize(raw) {
    const s = raw && typeof raw === 'object' ? raw : {};
    const order = Array.isArray(s.order) ? s.order.filter((k, i) => FIXED.includes(k) && s.order.indexOf(k) === i) : [];
    for (const k of FIXED) if (!order.includes(k)) order.push(k);
    let hidden = Array.isArray(s.hidden) ? FIXED.filter((k) => s.hidden.includes(k)) : [];
    if (hidden.length === FIXED.length) hidden = []; // at least one tab stays visible
    return {
      startTab: s.startTab === 'last' || FIXED.includes(s.startTab) ? s.startTab : DEFAULTS.startTab,
      order,
      hidden,
      autoOpen: s.autoOpen !== false,
      theater: s.theater !== false,
    };
  }

  const api = { KEY: 'ytsSettings', FIXED, DEFAULTS, normalize };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else globalThis.ytsSettings = api;
})();
