// Simple, predictable interaction logic (no sudden popups or timers)

const choices = document.querySelectorAll('.big-choice');
const statusBox = document.getElementById('statusBox');
const statusIcon = document.getElementById('statusIcon');
const statusTitle = document.getElementById('statusTitle');
const statusMessage = document.getElementById('statusMessage');
const resetBtn = document.getElementById('resetBtn');
const focusToggle = document.getElementById('focusToggle');

const choiceDetails = {
  listen: {
    icon: '🔊',
    title: 'Listen Mode',
    message: 'Sound is ready. Tap Start Again to pick something else.'
  },
  look: {
    icon: '🖼️',
    title: 'Look Mode',
    message: 'Pictures are ready. Tap Start Again to pick something else.'
  },
  play: {
    icon: '🎮',
    title: 'Play Mode',
    message: 'Game is ready. Tap Start Again to pick something else.'
  }
};

choices.forEach((button) => {
  button.addEventListener('click', () => {
    // Clear previous selection
    choices.forEach((btn) => btn.classList.remove('selected'));
    button.classList.add('selected');

    const key = button.getAttribute('data-choice');
    const info = choiceDetails[key];

    if (info) {
      statusIcon.textContent = info.icon;
      statusTitle.textContent = info.title;
      statusMessage.textContent = info.message;
      statusBox.classList.remove('hidden');
      statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
});

resetBtn.addEventListener('click', () => {
  choices.forEach((btn) => btn.classList.remove('selected'));
  statusBox.classList.add('hidden');
});

focusToggle.addEventListener('click', () => {
  const isPressed = focusToggle.getAttribute('aria-pressed') === 'true';
  focusToggle.setAttribute('aria-pressed', String(!isPressed));
  document.body.classList.toggle('focus-mode', !isPressed);
});
