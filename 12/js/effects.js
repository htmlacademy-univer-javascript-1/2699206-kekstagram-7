import { EFFECTS } from './data.js';

const previewImage = document.querySelector('.img-upload__preview img');
const effectLevelContainer = document.querySelector('.img-upload__effect-level');

const effectLevelValue = effectLevelContainer.querySelector('.effect-level__value');
const sliderElement = effectLevelContainer.querySelector('.effect-level__slider');

const effectsBlock = document.querySelector('.effects');
const effectRadios = effectsBlock.querySelectorAll('.effects__radio');

const applyEffect = (effectName) => {
  if (sliderElement.noUiSlider) {
    sliderElement.noUiSlider.destroy();
  }

  const effect = EFFECTS[effectName];

  if (effectName === 'none') {
    effectLevelContainer.classList.add('hidden');
    previewImage.style.filter = '';
    effectLevelValue.value = '';
    return;
  }

  effectLevelContainer.classList.remove('hidden');

  noUiSlider.create(sliderElement, {
    range: { min: effect.min, max: effect.max },
    start: effect.max,
    step: effect.step,
    connect: [true, false],
  });

  sliderElement.noUiSlider.on('update', (values) => {
    const value = values[0];
    effectLevelValue.value = value;
    previewImage.style.filter = `${effect.filter}(${value}${effect.unit})`;
  });
};

const resetEffects = () => {
  applyEffect('none');
};

effectRadios.forEach((radio) => {
  radio.addEventListener('change', () => {
    applyEffect(radio.value);
  });
});

export { resetEffects };
