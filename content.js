// Adds a button next to the YouTube logo, and a Y key shortcut, that reopen the current video on yout-ube.com.
const button = document.createElement('button');
button.id = 'youtube-hyphenator-button';
button.type = 'button';
button.title = 'Reload as hyphenated link (y)';
button.setAttribute('aria-label', button.title);

const hyphen = document.createElement('span');
hyphen.textContent = '-';
button.append('yout', hyphen, 'ube');

function isVideoPage() {
  return /^\/(watch|shorts\/|live\/)/.test(location.pathname);
}

function openHyphenated() {
  // Changing only the hostname keeps the path, query and hash.
  location.hostname = location.hostname.replace('youtube.com', 'yout-ube.com');
}

button.addEventListener('click', openHyphenated);

onYKey(() => {
  if (isVideoPage()) {
    openHyphenated();
  }
});

// Places the button after the logo. Returns false if the header isn't rendered yet.
function mountButton() {
  if (!button.isConnected) {
    document.querySelector('ytd-masthead #start')?.append(button);
  }
  return button.isConnected;
}

function update() {
  button.hidden = !isVideoPage();
  mountButton();
}

// YouTube switches pages without a full load, so re-check after each one.
document.addEventListener('yt-navigate-finish', update);
update();

// YouTube builds its header with JavaScript, so it may not exist yet.
if (!button.isConnected) {
  const observer = new MutationObserver(() => {
    if (mountButton()) {
      observer.disconnect();
    }
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
}
