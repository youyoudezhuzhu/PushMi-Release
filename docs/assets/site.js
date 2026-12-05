'use strict';

const screens = {
  speakers: { src: 'assets/shot-speakers.webp', alt: '音箱页：查找并选择家里的小爱音箱', caption: '音箱 · 扫描与选择', width: 720, height: 1202 },
  home: { src: 'assets/shot-home.webp', alt: '首页：查看播放状态、暂停或静音，并选择要传送的声音', caption: '首页 · 推送与控制', width: 820, height: 1116 },
  settings: { src: 'assets/shot-settings.webp', alt: '设置页：调整音质、播放延迟和通知', caption: '设置 · 按你的习惯', width: 720, height: 1146 },
};
const tabs = [...document.querySelectorAll('[data-screen]')];
const panel = document.querySelector('#screen-panel');
const image = document.querySelector('#screen-image');
const caption = document.querySelector('#screen-caption');
const captionTitle = caption?.querySelector('.screen-title');

function selectScreen(tab, focus = false) {
  const screen = screens[tab.dataset.screen];
  if (!screen) return;
  for (const item of tabs) {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  }
  image.src = screen.src;
  image.alt = screen.alt;
  image.width = screen.width;
  image.height = screen.height;
  if (captionTitle) captionTitle.textContent = screen.caption;
  panel.setAttribute('aria-labelledby', tab.id);
  if (focus) tab.focus();
}

for (const tab of tabs) {
  tab.addEventListener('click', () => selectScreen(tab));
  tab.addEventListener('keydown', (event) => {
    const index = tabs.indexOf(tab);
    let next;
    if (event.key === 'ArrowDown') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    selectScreen(tabs[next], true);
  });
}

// A small, honest demo of the per-room volume control. The values are local
// illustration only; nothing is sent to a speaker or server.
for (const input of document.querySelectorAll('[data-room-volume]')) {
  const label = input.closest('.mixer-room')?.querySelector('[data-volume-label]');
  const paint = () => {
    const value = Math.min(100, Math.max(0, Number(input.value) || 0));
    input.style.setProperty('--level', `${value}%`);
    if (label) label.textContent = `${value}%`;
  };
  input.addEventListener('input', paint);
  paint();
}

// Show the two capture modes without pretending the site controls a phone.
const captureBlock = document.querySelector('.capture-block');
const captureButtons = [...document.querySelectorAll('[data-capture-mode]')];
const captureLabel = document.querySelector('[data-capture-label]');
const captureNote = document.querySelector('[data-capture-note]');
for (const button of captureButtons) {
  button.addEventListener('click', () => {
    const mode = button.dataset.captureMode;
    if (!captureBlock || (mode !== 'all' && mode !== 'single')) return;
    captureBlock.dataset.mode = mode;
    for (const item of captureButtons) item.setAttribute('aria-pressed', String(item === button));
    if (captureLabel) captureLabel.textContent = mode === 'single' ? '正在传送：音乐' : '正在传送：全部应用';
    if (captureNote) captureNote.textContent = mode === 'single'
      ? '只有选中的 App 会把声音送到音箱。'
      : '音乐、视频和游戏的声音都会送到音箱。';
  });
}

// Download links work without JavaScript; metadata only adds the current version
// and a cache-busting version code to the fixed, same-origin APK URL.
const checksum = document.querySelector('#checksum-value');
const copyButton = document.querySelector('#copy-checksum');
const downloadStatus = document.querySelector('#download-status');
let checksumValue = '';

async function loadRelease() {
  try {
    const response = await fetch('dl/stable.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error('Release metadata unavailable');
    const release = await response.json();
    if (release.published !== true || release.channel !== 'stable' ||
        typeof release.version_name !== 'string' || !/^\d+\.\d+\.\d+[\w.-]*$/.test(release.version_name) ||
        !Number.isSafeInteger(release.version_code) || release.version_code < 1) return;
    document.querySelectorAll('[data-version]').forEach((element) => {
      element.textContent = `v${release.version_name} · 稳定版`;
    });
    document.querySelectorAll('[data-download]').forEach((element) => {
      element.href = `dl/latest.apk?v=${release.version_code}`;
    });
    if (typeof release.sha256 === 'string' && /^[a-f\d]{64}$/i.test(release.sha256)) {
      checksumValue = release.sha256;
      if (checksum) checksum.textContent = checksumValue;
      if (copyButton) copyButton.disabled = false;
    }
    if (typeof release.apk_url_alt === 'string') {
      const mirror = new URL(release.apk_url_alt);
      if (mirror.protocol === 'https:' && mirror.hostname === 'github.com' &&
          mirror.pathname.startsWith('/youyoudezhuzhu/PushMi-Release/releases/download/')) {
        const mirrorLink = document.querySelector('#mirror-download');
        if (mirrorLink) mirrorLink.href = mirror.href;
      }
    }
  } catch {
    // Preserve the fixed download and GitHub fallback if metadata cannot load.
  }
}

copyButton?.addEventListener('click', async () => {
  if (!checksumValue) return;
  try {
    await navigator.clipboard.writeText(checksumValue);
    downloadStatus.textContent = 'SHA-256 校验值已复制。';
    copyButton.textContent = '已复制';
    window.setTimeout(() => { copyButton.textContent = '复制校验值'; }, 2000);
  } catch {
    downloadStatus.textContent = '复制未完成，请选中校验值后手动复制。';
    copyButton.textContent = '请手动复制';
  }
});

loadRelease();
