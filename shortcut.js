// Runs the callback when Y is pressed on its own, outside text fields.
function onYKey(callback) {
  // Capture phase, so YouTube's own key handlers can't swallow the event first.
  window.addEventListener('keydown', (event) => {
    if (event.key?.toLowerCase() !== 'y' || event.repeat) {
      return;
    }
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey || event.isComposing) {
      return;
    }
    // Ignore typing in the search box, comments and other text fields.
    const target = event.composedPath()[0];
    if (target.isContentEditable || target.matches?.('input, textarea, select')) {
      return;
    }
    callback();
  }, true);
}
