'use strict';

const roomsContainer = document.querySelector('.ex-rooms');
const rooms = [...roomsContainer.querySelectorAll('.ex-room')];
const worldNav = document.querySelector('.ex-world-nav');
const worldLinks = [...worldNav.querySelectorAll('a')];
const sound = document.querySelector('.ex-sound audio');
let activeRoom;

function findRoom(hash) {
  return rooms.find(room => hash === '#' + room.id);
}

function showRoom(room) {
  if (activeRoom === room) return;
  if (activeRoom?.contains(sound)) sound.pause();
  activeRoom = room;
  rooms.forEach(item => { item.hidden = item !== room; });
  worldLinks.forEach(link => {
    if (link.hash === '#' + room.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function selectFromHash() {
  const room = findRoom(window.location.hash);
  if (room) {
    showRoom(room);
    room.scrollIntoView({ block: 'start' });
  } else if (!window.location.hash || window.location.hash === '#worlds') {
    showRoom(rooms[0]);
  }
}

roomsContainer.classList.add('is-interactive');
showRoom(findRoom(window.location.hash) || rooms[0]);
window.addEventListener('hashchange', selectFromHash);

document.querySelectorAll('[data-world-link]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const room = findRoom(link.hash);
    if (!room) return;
    event.preventDefault();
    if (window.location.hash !== link.hash) history.pushState(null, '', link.hash);
    showRoom(room);

    // Keep navigation focus on desktop so visitors can move between adjacent links.
    if (!worldNav.contains(link) || matchMedia('(max-width: 880px)').matches) {
      room.querySelector('h3').focus({ preventScroll: true });
      room.scrollIntoView({ block: 'start' });
    }
  });
});

const viewer = document.querySelector('.ex-viewer');
const viewerStage = viewer.querySelector('.ex-viewer-stage');
const viewerImage = viewerStage.querySelector('img');
const zoomButton = viewer.querySelector('[data-zoom]');
let artworkLink;

if (typeof viewer.showModal === 'function') {
  document.querySelectorAll('[data-artwork]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      artworkLink = link;
      const figure = link.closest('figure');
      viewer.querySelector('h2').textContent = figure.querySelector('figcaption').textContent;
      viewerImage.alt = link.querySelector('img').alt;
      viewerImage.src = link.href;
      viewer.showModal();
      viewer.querySelector('[data-close]').focus();
    });
  });

  zoomButton.addEventListener('click', () => {
    const zoomed = viewerStage.classList.toggle('is-zoomed');
    zoomButton.setAttribute('aria-pressed', String(zoomed));
    zoomButton.textContent = zoomed ? 'Fit image' : 'Zoom in';
    if (!zoomed) viewerStage.scrollTo(0, 0);
  });

  viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => {
    viewerStage.classList.remove('is-zoomed');
    viewerStage.scrollTo(0, 0);
    viewerImage.removeAttribute('src');
    zoomButton.setAttribute('aria-pressed', 'false');
    zoomButton.textContent = 'Zoom in';
    artworkLink.focus();
  });
}

const wheel = document.querySelector('[data-wheel]');
const canvas = wheel.querySelector('canvas');
const context = canvas.getContext('2d');
const slider = wheel.querySelector('input');
const stepOutput = wheel.querySelector('[data-wheel-step]');
const description = wheel.querySelector('[data-wheel-description]');

function drawWheel() {
  const step = slider.valueAsNumber;
  const points = Array.from({ length: 60 }, (_, index) => {
    const angle = index * Math.PI / 30 - Math.PI / 2;
    return [140 + 121 * Math.cos(angle), 140 + 121 * Math.sin(angle)];
  });

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.beginPath();
  context.arc(140, 140, 121, 0, 2 * Math.PI);
  context.strokeStyle = '#5a4867';
  context.stroke();

  context.beginPath();
  context.moveTo(...points[0]);
  let position = 0;
  let count = 0;
  do {
    position = (position + step) % points.length;
    context.lineTo(...points[position]);
    count += 1;
  } while (position !== 0);
  context.strokeStyle = '#e0bf83';
  context.stroke();

  points.forEach(([x, y], index) => {
    context.beginPath();
    context.arc(x, y, index % 5 === 0 ? 2.8 : 1.6, 0, 2 * Math.PI);
    context.fillStyle = index === 0 ? '#f5eddd' : '#bea0df';
    context.fill();
  });

  stepOutput.value = String(step);
  description.textContent = `Visits ${count} of 60 positions before returning to the start.`;
}

if (context) {
  wheel.hidden = false;
  slider.addEventListener('input', drawWheel);
  drawWheel();
}

const petDemo = document.querySelector('[data-pet-demo]');
const petPose = petDemo.querySelector('select');
const petShape = petDemo.querySelector('.ex-pet-shape');
const petDescription = petDemo.querySelector('[data-pet-description]');
const poseDescriptions = {
  awake: 'The pet is awake and ready to interact.',
  cocoon: 'A pet with low energy can draw into its cocoon and rest.',
  awakening: 'As it wakes, the pet can move through an awakening pose before returning to its awake appearance.'
};

petDemo.hidden = false;
petPose.addEventListener('change', () => {
  petShape.dataset.pose = petPose.value;
  petDescription.textContent = poseDescriptions[petPose.value];
});
