'use strict';

const halfWidth = 50;
const halfHeight = 50;
let mouseX = 0;
let mouseY = 0;

function allowDrop(ev) {
  ev.preventDefault();
}

function drag(evt) {
  evt.target.classList.toggle('--selected');
  mouseX = evt.offsetX;
  mouseY = evt.offsetY;
}

function drop(evt) {
  const draggable = document.querySelector('[draggable]');
  draggable.classList.toggle('--selected');
  draggable.style.top = `${evt.offsetY - mouseY}px`;
  draggable.style.left = `${evt.offsetX - mouseX}px`;
}

function togglePopup() {
  const dropZone = document.querySelector('.dropzone');
  const draggable = document.querySelector('[draggable]');
  const popup = document.querySelector('.popup');
  const horzOffset =
    parseInt(draggable.style.left, 10) + halfWidth >
    parseInt(dropZone.offsetWidth, 10) / 2
      ? -1
      : 1;
  const vertOffset =
    parseInt(draggable.style.top, 10) + halfHeight >
    parseInt(dropZone.offsetHeight, 10) / 2
      ? -1
      : 1;
  console.log(
    parseInt(dropZone.offsetWidth, 10) / 2,
    parseInt(dropZone.offsetHeight, 10) / 2,
    draggable.style.left,
    draggable.style.top,
    horzOffset,
    vertOffset
  );
  popup.style.left = `${halfWidth * horzOffset}px`;
  popup.style.top = `${halfHeight * vertOffset}px`;
  popup.classList.toggle('--show');
}
