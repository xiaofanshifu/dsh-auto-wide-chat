window.__ModuleLoader__.load({
  id: 'dsh-auto-wide-chat',
  factory(require) {
    // The built-in width axis (dsh-client-ui-conversation) resolves the
    // transcript width from the preference saved under
    // localStorage['dsh.conversation.contentWidth'] — the same key the
    // transcript's side drag handles write — clamped to
    // [640, column - 176], where the column is re-measured live by a
    // ResizeObserver. Seeding that key with a value above any column width
    // yields the widest width the handles allow, recomputed for every window
    // size, and a first drag that starts from exactly the displayed width
    // (no snap).
    //
    // The seed is written only while the key is absent, so a width the user
    // saved by dragging is never overwritten. The effect cleanup runs when
    // this plugin is disabled or removed: it deletes the key only while the
    // key still holds the seed value, so removing the plugin restores the
    // built-in width automatically, while a user-dragged width is left
    // untouched.
    const WIDTH_PREF_KEY = 'dsh.conversation.contentWidth';
    const SEED_VALUE = '99999';
    return {
      apply(ctx) {
        ctx.effect(() => {
          try {
            if (localStorage.getItem(WIDTH_PREF_KEY) === null) {
              localStorage.setItem(WIDTH_PREF_KEY, SEED_VALUE);
            }
          } catch {
            // Storage may be unavailable (private mode or a blocked origin);
            // the built-in width simply remains in effect.
          }
          return () => {
            try {
              if (localStorage.getItem(WIDTH_PREF_KEY) === SEED_VALUE) {
                localStorage.removeItem(WIDTH_PREF_KEY);
              }
            } catch {
              // Storage unavailable; nothing to clean up.
            }
          };
        }, 'auto-wide-chat: width preference');
      },
    };
  },
});