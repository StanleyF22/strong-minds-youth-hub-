// Clear, multi-screen logic so each choice opens a real, interactive screen

const step1Screen = document.getElementById('step1Screen');
const activityScreen = document.getElementById('activityScreen');
const backBtn = document.getElementById('backBtn');
const focusToggle = document.getElementById('focusToggle');

const modeIcon = document.getElementById('modeIcon');
const modeTitle = document.getElementById('modeTitle');
const modeHelper = document.getElementById('modeHelper');

const views = {
  listen: document.getElementById('view-listen'),
  look: document.getElementById('view-look'),
  play: document.getElementById('view-play')
};

const modeMeta = {
  listen: {
    icon: '🔊',
    title: 'Listen',
    helper: 'Tap a button to hear a calm voice.'
  },
  look: {
    icon: '🖼️',
    title: 'Look',
    helper: 'Use Next or Last to view calm pictures.'
  },
  play: {
    icon: '🎮',
    title: 'Play',
    helper: 'Match the shape shown in the blue box.'
  }
};

// Switch from Step 1 to the chosen screen
document.querySelectorAll('.big-choice[data-choice]').forEach((button) => {
  button.addEventListener('click', () => {
    const choice = button.getAttribute('data-choice');
    const meta = modeMeta[choice];
    if (!meta) return;

    // Hide Step 1, show Step 2
    step1Screen.classList.add('hidden');
    activityScreen.classList.remove('hidden');

    // Update header
    modeIcon.textContent = meta.icon;
    modeTitle.textContent = meta.title;
    modeHelper.textContent = meta.helper;

    // Show only the selected mode view
    Object.keys(views).forEach((key) => {
      views[key].classList.toggle('hidden', key !== choice);
    });

    if (choice === 'play') {
      newRound();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// Go Back to Step 1
backBtn.addEventListener('click', () => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  activityScreen.classList.add('hidden');
  step1Screen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Focus Mode toggle
focusToggle.addEventListener('click', () => {
  const isPressed = focusToggle.getAttribute('aria-pressed') === 'true';
  focusToggle.setAttribute('aria-pressed', String(!isPressed));
  document.body.classList.toggle('focus-mode', !isPressed);
});

// --- LISTEN MODE (Built-in browser SpeechSynthesis + text fallback) ---
const listenFeedback = document.getElementById('listenFeedback');
document.querySelectorAll('.action-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const phrase = btn.getAttribute('data-sound');
    listenFeedback.textContent = '🔊 "' + phrase + '"';
    listenFeedback.classList.add('success');

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(phrase);
      utterance.rate = 0.9; // Slightly slower pace for clarity
      window.speechSynthesis.speak(utterance);
    }
  });
});

// --- LOOK MODE (Simple picture gallery) ---
const pictures = [
  { emoji: '🌊', label: 'Calm Ocean' },
  { emoji: '🌲', label: 'Quiet Forest' },
  { emoji: '🐢', label: 'Slow Turtle' },
  { emoji: '🌙', label: 'Night Moon' }
];
let picIndex = 0;

const pictureEmoji = document.getElementById('pictureEmoji');
const pictureLabel = document.getElementById('pictureLabel');

function renderPicture() {
  pictureEmoji.textContent = pictures[picIndex].emoji;
  pictureLabel.textContent = pictures[picIndex].label;
}

document.getElementById('prevPicBtn').addEventListener('click', () => {
  picIndex = (picIndex - 1 + pictures.length) % pictures.length;
  renderPicture();
});

document.getElementById('nextPicBtn').addEventListener('click', () => {
  picIndex = (picIndex + 1) % pictures.length;
  renderPicture();
});

// --- PLAY MODE (Simple low-stress shape match) ---
const shapes = [
  { emoji: '🟥', name: 'Red Square' },
  { emoji: '🟦', name: 'Blue Square' },
  { emoji: '🟨', name: 'Yellow Square' }
];
let currentTarget = shapes[1];

const targetShape = document.getElementById('targetShape');
const targetName = document.getElementById('targetName');
const gameFeedback = document.getElementById('gameFeedback');

function newRound() {
  const randomIdx = Math.floor(Math.random() * shapes.length);
  currentTarget = shapes[randomIdx];
  targetShape.textContent = currentTarget.emoji;
  targetName.textContent = currentTarget.name;
  gameFeedback.textContent = 'Pick the matching color above.';
  gameFeedback.classList.remove('success');
}

document.querySelectorAll('.shape-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const picked = btn.getAttribute('data-shape');
    if (picked === currentTarget.emoji) {
      gameFeedback.textContent = '✅ Great match! Here is a new one.';
      gameFeedback.classList.add('success');
      setTimeout(newRound, 1200);
    } else {
      gameFeedback.textContent = 'Try again — look at the color in the blue box.';
      gameFeedback.classList.remove('success');
    }
  });
});
