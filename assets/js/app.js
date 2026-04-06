const SMALL_CAPS = {
  a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ',
  h: 'ʜ', i: 'ɪ', j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ',
  o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ', s: 'ꜱ', t: 'ᴛ', u: 'ᴜ',
  v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ',
};

function toSmallCaps(text) {
  return text
    .toLowerCase()
    .split('')
    .map(ch => SMALL_CAPS[ch] ?? ch)
    .join('');
}

const input      = document.getElementById('textInput');
const outputText = document.getElementById('outputText');
const outputWrap = document.getElementById('outputWrapper');
const copyBtn    = document.getElementById('copyBtn');
const toast      = document.getElementById('toast');
const glowPulse  = document.getElementById('glowPulse');

let currentConverted = '';

function updateOutput(val) {
  if (!val.trim()) {
    outputText.innerHTML = '<span class="placeholder-text">ᴛᴜ ᴛᴇxᴛᴏ ᴀᴘᴀʀᴇᴄᴇʀᴀ ᴀǫᴜɪ...</span>';
    outputWrap.classList.remove('has-content');
    currentConverted = '';
    return;
  }

  const converted = toSmallCaps(val);
  currentConverted = converted;

  outputText.classList.remove('pop');
  void outputText.offsetWidth;
  outputText.textContent = converted;
  outputText.classList.add('pop');

  outputWrap.classList.add('has-content');
  spawnParticleBurst();
}

input.addEventListener('input', () => updateOutput(input.value));

copyBtn.addEventListener('click', async () => {
  if (!currentConverted) return;

  try {
    await navigator.clipboard.writeText(currentConverted);
    showToast();
    copyBtn.classList.add('copied');
    setTimeout(() => copyBtn.classList.remove('copied'), 1500);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = currentConverted;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast();
  }
});

let toastTimeout;
function showToast() {
  clearTimeout(toastTimeout);
  toast.classList.add('show');
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2000);
}

const particlesContainer = document.getElementById('particles');

function createParticle() {
  const p = document.createElement('div');
  p.className = 'particle';

  const x   = Math.random() * 100;
  const dur  = 6 + Math.random() * 8;
  const del  = Math.random() * 6;
  const size = 1 + Math.random() * 2;

  p.style.cssText = `
    left: ${x}%;
    bottom: ${Math.random() * 20}%;
    width: ${size}px;
    height: ${size}px;
    --dur: ${dur}s;
    --delay: ${del}s;
  `;

  particlesContainer.appendChild(p);
}

for (let i = 0; i < 30; i++) createParticle();

function spawnParticleBurst() {
  const rect = outputWrap.getBoundingClientRect();
  const cx   = rect.left + rect.width / 2;
  const cy   = rect.top  + rect.height / 2;

  for (let i = 0; i < 6; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position: fixed;
      left: ${cx + (Math.random() - 0.5) * rect.width * 0.8}px;
      top:  ${cy + (Math.random() - 0.5) * rect.height}px;
      width: ${1 + Math.random() * 3}px;
      height: ${1 + Math.random() * 3}px;
      border-radius: 50%;
      background: #FFD700;
      pointer-events: none;
      z-index: 50;
      animation: burstFade 0.8s ease forwards;
    `;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 900);
  }
}

const style = document.createElement('style');
style.textContent = `
  @keyframes burstFade {
    0%   { opacity: 1; transform: translateY(0) scale(1); }
    100% { opacity: 0; transform: translateY(-${30 + Math.random() * 20}px) scale(0); }
  }
`;
document.head.appendChild(style);

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    copyBtn.click();
  }
});

window.addEventListener('load', () => {
  setTimeout(() => input.focus(), 600);
});