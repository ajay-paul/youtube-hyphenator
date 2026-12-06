// Runs on the youtube-nocookie.com player that yout-ube.com forwards to.
// Pressing Y goes back to the normal YouTube page.
onYKey(() => {
  const videoId = location.pathname.match(/^\/embed\/([\w-]{11})\/?$/)?.[1];
  if (!videoId) {
    return;
  }

  const params = new URLSearchParams(location.search);
  const url = new URL('https://www.youtube.com/watch');
  url.searchParams.set('v', videoId);
  if (params.get('list')) {
    url.searchParams.set('list', params.get('list'));
  }
  if (params.get('start')) {
    url.searchParams.set('t', params.get('start'));
  }

  // The background script opens it, so that it can skip its own redirect.
  chrome.runtime.sendMessage({ type: 'open-normal', url: url.href });
});
