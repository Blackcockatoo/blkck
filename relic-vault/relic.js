const faces = [
  {
    id: 'front', position: 'Front', name: 'Raven Gate', rotation: 'rotateY(0deg)',
    rows: ['GRAVE', 'RAVEN', 'AVERT', 'VERSE', 'ENTER'], answer: 'RAVEN',
    clue: 'A black wing crosses the grave. Name the one that cast the shadow.',
    hint: 'Look for the bird among the five words.',
    memory: 'A feather falls through the stone.',
  },
  {
    id: 'right', position: 'Right', name: 'The Blade', rotation: 'rotateY(90deg)',
    rows: ['BLADE', 'LADEN', 'ADULT', 'DELVE', 'ENTER'], answer: 'DELVE',
    clue: 'The blade has done its work. Which word asks you to dig deeper?',
    hint: 'It rhymes with “twelve”.',
    memory: 'Something answers from beneath the floor.',
  },
  {
    id: 'back', position: 'Back', name: 'The Turning', rotation: 'rotateY(180deg)',
    rows: ['BRAVE', 'RAVEN', 'AVERT', 'VERSE', 'ENTER'], answer: 'AVERT',
    clue: 'An omen approaches. Which word means to turn it aside before it reaches you?',
    hint: 'Think of the expression “to avert a disaster”.',
    memory: 'The omen changes course.',
  },
  {
    id: 'left', position: 'Left', name: 'The Shelter', rotation: 'rotateY(270deg)',
    rows: ['SHADE', 'HAVEN', 'AVANT', 'DENSE', 'ENTER'], answer: 'HAVEN',
    clue: 'Night closes in. Find the word for a place where you can take refuge.',
    hint: 'Change the first letter of RAVEN to H.',
    memory: 'A light comes on somewhere in the dark.',
  },
  {
    id: 'top', position: 'Top', name: 'The Sky Vault', rotation: 'rotateX(90deg)',
    rows: ['ABOVE', 'BARON', 'ORBIT', 'VOICE', 'ENTER'], answer: 'ORBIT',
    clue: 'The sky turns. Name the path the moon follows around the Earth.',
    hint: 'Satellites follow one too.',
    memory: 'The stars return to where they began.',
  },
  {
    id: 'bottom', position: 'Base', name: 'The Root', rotation: 'rotateX(-90deg)',
    rows: ['CRANE', 'RAVEN', 'AVERT', 'NERVE', 'ENTER'], answer: 'NERVE',
    clue: 'The stone shivers under your hand. What carries the feeling from your fingertips?',
    hint: 'The same word can mean the courage to try.',
    memory: 'The stone has a pulse.',
  },
];

const saveKey = 'blkck2.memory-cube.v1';
const q = (selector) => document.querySelector(selector);
const cube = q('.cube');
const scene = q('.scene');
const progress = q('.progress');
const indicators = [...document.querySelectorAll('.meter i')];
const words = q('.words');
const feedback = q('.feedback');
const hint = q('.hint');
const hintText = q('.hint-text');
const sound = q('.sound');
const sealNodes = new Map();
const faceButtons = new Map();
const sealed = loadSeals();
let selected = 0;
let level = 0;
let compass = 0;
let yaw = -23;
let pitch = -17;
let hold;
let audio;

function loadSeals() {
  try {
    const saved = JSON.parse(localStorage.getItem(saveKey) ?? '[]');
    if (Array.isArray(saved)) {
      return new Set(faces.filter(({ id }) => saved.includes(id)).map(({ id }) => id));
    }
  } catch {
    // The chamber is still playable when browser storage is disabled.
  }
  return new Set();
}

function saveSeals() {
  try {
    localStorage.setItem(saveKey, JSON.stringify([...sealed]));
  } catch {
    // Progress lives in this page until the player leaves.
  }
}

for (const [index, face] of faces.entries()) {
  const side = document.createElement('div');
  side.className = 'side';
  side.style.setProperty('--rotation', face.rotation);
  for (const row of face.rows) {
    for (const character of row) {
      const tile = document.createElement('span');
      tile.className = 'letter';
      tile.textContent = character;
      if (row === face.answer) tile.dataset.answer = 'true';
      side.append(tile);
    }
  }
  cube.append(side);
  sealNodes.set(face.id, side);

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'face';
  const mark = document.createElement('span');
  mark.className = 'face-mark';
  mark.setAttribute('aria-hidden', 'true');
  button.append(mark, face.position);
  button.addEventListener('click', () => enterFace(index));
  faceButtons.set(face.id, { button, mark });
  q('.faces').append(button);
}

function pose(x = pitch, y = yaw) {
  cube.style.transform = 'rotateX(' + x + 'deg) rotateY(' + y + 'deg)';
}

function enterFace(index) {
  const changed = selected !== index;
  selected = index;
  level = index === 4 ? 1 : index === 5 ? -1 : 0;
  if (level === 0) compass = index;
  const targetYaw = -90 * compass - 23;
  yaw = targetYaw + 360 * Math.round((yaw - targetYaw) / 360);
  pitch = level === 1 ? -73 : level === -1 ? 73 : -17;
  pose();
  if (changed) renderFace();
}

function refreshSeals() {
  progress.textContent = sealed.size + ' / ' + faces.length + ' seals';
  indicators.forEach((node, index) => { node.dataset.sealed = String(index < sealed.size); });
  for (const [index, face] of faces.entries()) {
    const open = sealed.has(face.id);
    const { button, mark } = faceButtons.get(face.id);
    button.setAttribute('aria-pressed', String(index === selected));
    button.setAttribute('aria-label', face.position + ' — ' + face.name + (open ? ', seal awake' : ''));
    button.dataset.sealed = String(open);
    mark.textContent = open ? '◆' : '◇';
    sealNodes.get(face.id).dataset.sealed = String(open);
  }
  const awake = sealed.size === faces.length;
  q('.relic').dataset.awakened = String(awake);
  q('.ending').hidden = !awake;
}

function renderFace() {
  const face = faces[selected];
  const open = sealed.has(face.id);
  q('#face-title').textContent = face.name;
  q('.clue').textContent = '“' + face.clue + '”';
  q('.word-label').textContent = open ? 'The word that woke this seal' : 'Choose a word carved on this face';
  words.replaceChildren();
  for (const word of face.rows) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'word';
    button.textContent = word;
    if (open && word === face.answer) button.dataset.state = 'right';
    button.disabled = open;
    button.addEventListener('click', () => chooseWord(word, button));
    words.append(button);
  }
  hint.hidden = open;
  toggleHint(false);
  feedback.textContent = open ? face.memory : '';
  refreshSeals();
}

function chooseWord(word, button) {
  const face = faces[selected];
  const side = sealNodes.get(face.id);
  if (sealed.has(face.id)) return;
  if (word !== face.answer) {
    words.querySelector('[data-state="wrong"]')?.removeAttribute('data-state');
    button.dataset.state = 'wrong';
    feedback.textContent = 'The stone stays silent. Try another word.';
    side.dataset.wrong = 'true';
    setTimeout(() => { delete side.dataset.wrong; }, 280);
    chime([131], .2);
    return;
  }
  sealed.add(face.id);
  saveSeals();
  renderFace();
  if (sealed.size === faces.length) {
    feedback.textContent = face.memory + ' All six seals are awake.';
    q('.replay').focus();
    chime([196, 262, 330, 392], .5);
  } else {
    feedback.textContent = face.memory + ' Choose another face.';
    faceButtons.get(face.id).button.focus();
    chime([196, 294, 392], .35);
  }
}

function toggleHint(show) {
  hint.setAttribute('aria-expanded', String(show));
  hint.textContent = show ? 'Hide hint' : 'Reveal a hint';
  hintText.hidden = !show;
  hintText.textContent = show ? faces[selected].hint : '';
}

hint.addEventListener('click', () => toggleHint(hintText.hidden));
q('.replay').addEventListener('click', () => {
  sealed.clear();
  saveSeals();
  enterFace(0);
  renderFace();
  faceButtons.get('front').button.focus();
});

scene.addEventListener('pointerdown', (event) => {
  if (hold || event.button !== 0) return;
  hold = { id: event.pointerId, x: event.clientX, y: event.clientY };
  scene.setPointerCapture(event.pointerId);
  scene.classList.add('dragging');
});

scene.addEventListener('pointermove', (event) => {
  if (hold?.id !== event.pointerId) return;
  pose(
    pitch - Math.max(-27, Math.min(27, (event.clientY - hold.y) * .35)),
    yaw + Math.max(-42, Math.min(42, (event.clientX - hold.x) * .42)),
  );
});

function release(event) {
  if (hold?.id !== event.pointerId) return;
  const dx = event.clientX - hold.x;
  const dy = event.clientY - hold.y;
  hold = undefined;
  scene.classList.remove('dragging');
  if (event.type !== 'pointerup' || Math.max(Math.abs(dx), Math.abs(dy)) < 23) {
    pose();
    return;
  }
  if (Math.abs(dx) >= Math.abs(dy)) {
    enterFace((compass + (dx > 0 ? 3 : 1)) % 4);
  } else {
    const nextLevel = Math.max(-1, Math.min(1, level + Math.sign(dy)));
    enterFace(nextLevel === 1 ? 4 : nextLevel === -1 ? 5 : compass);
  }
}

for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  scene.addEventListener(event, release);
}

sound.addEventListener('click', async () => {
  if (sound.getAttribute('aria-pressed') === 'true') {
    sound.setAttribute('aria-pressed', 'false');
    sound.textContent = 'Sound off';
    return;
  }
  sound.disabled = true;
  try {
    audio ??= new AudioContext();
    await audio.resume();
    sound.setAttribute('aria-pressed', 'true');
    sound.textContent = 'Sound on';
    chime([196, 294], .35);
  } catch {
    sound.textContent = 'Sound unavailable';
  } finally {
    sound.disabled = false;
  }
});

function chime(frequencies, duration) {
  if (audio?.state !== 'running' || sound.getAttribute('aria-pressed') !== 'true') return;
  frequencies.forEach((frequency, index) => {
    const tone = audio.createOscillator();
    const gain = audio.createGain();
    const start = audio.currentTime + index * .075;
    tone.type = 'sine';
    tone.frequency.value = frequency;
    gain.gain.setValueAtTime(.001, start);
    gain.gain.exponentialRampToValueAtTime(.1, start + .035);
    gain.gain.exponentialRampToValueAtTime(.001, start + duration);
    tone.connect(gain);
    gain.connect(audio.destination);
    tone.start(start);
    tone.stop(start + duration);
  });
}

pose();
renderFace();
