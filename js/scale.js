import { MIN_SCALE, MAX_SCALE, SCALE_STEP, DEFAULT_SCALE } from './data.js';

const previewImage = document.querySelector('.img-upload__preview img');
const scaleContainer = document.querySelector('.scale');

const scaleValue = scaleContainer.querySelector('.scale__control--value');
const smallerButton = scaleContainer.querySelector('.scale__control--smaller');
const biggerButton = scaleContainer.querySelector('.scale__control--bigger');

let scale = DEFAULT_SCALE;

const applyScale = () => {
  scaleValue.value = `${scale}%`;
  previewImage.style.transform = `scale(${scale / 100})`;
};

const resetScale = () => {
  scale = DEFAULT_SCALE;
  applyScale();
};

smallerButton.addEventListener('click', () => {
  scale = Math.max(MIN_SCALE, scale - SCALE_STEP);
  applyScale();
});

biggerButton.addEventListener('click', () => {
  scale = Math.min(MAX_SCALE, scale + SCALE_STEP);
  applyScale();
});

export { resetScale };
