const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const FULL_SCALE_PERCENT = 100;
const ORIGINAL_EFFECT = 'none';

const EFFECTS = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

const form = document.querySelector('.img-upload__form');
const preview = form.querySelector('.img-upload__preview img');
const scaleValue = form.querySelector('.scale__control--value');
const smallerButton = form.querySelector('.scale__control--smaller');
const biggerButton = form.querySelector('.scale__control--bigger');
const effects = form.querySelector('.img-upload__effects');
const effectLevel = form.querySelector('.img-upload__effect-level');
const effectValue = effectLevel.querySelector('.effect-level__value');
const slider = effectLevel.querySelector('.effect-level__slider');

let scale = MAX_SCALE;
let currentEffect = ORIGINAL_EFFECT;

const setScale = (value) => {
  scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
  scaleValue.value = `${scale}%`;
  preview.style.transform = `scale(${scale / FULL_SCALE_PERCENT})`;
};

const onSmallerButtonClick = () => setScale(scale - SCALE_STEP);
const onBiggerButtonClick = () => setScale(scale + SCALE_STEP);

const getSliderOptions = ({ min, max, step }) => ({
  range: { min, max },
  start: max,
  step,
});

window.noUiSlider.create(slider, {
  ...getSliderOptions(EFFECTS.chrome),
  connect: 'lower',
});

const onSliderUpdate = ([value]) => {
  if (currentEffect === ORIGINAL_EFFECT) {
    return;
  }
  const effect = EFFECTS[currentEffect];
  effectValue.value = value;
  preview.style.filter = `${effect.filter}(${value}${effect.unit})`;
};

const setEffect = (name) => {
  currentEffect = name;
  if (name === ORIGINAL_EFFECT) {
    effectLevel.classList.add('hidden');
    effectValue.value = '';
    preview.style.removeProperty('filter');
    return;
  }

  const effect = EFFECTS[name];
  effectLevel.classList.remove('hidden');
  slider.noUiSlider.updateOptions(getSliderOptions(effect));
};

const onEffectsChange = (evt) => {
  if (evt.target.matches('.effects__radio')) {
    setEffect(evt.target.value);
  }
};

const addImageEditorListeners = () => {
  smallerButton.addEventListener('click', onSmallerButtonClick);
  biggerButton.addEventListener('click', onBiggerButtonClick);
  effects.addEventListener('change', onEffectsChange);
  slider.noUiSlider.on('update', onSliderUpdate);
};

const resetImageEditor = () => {
  smallerButton.removeEventListener('click', onSmallerButtonClick);
  biggerButton.removeEventListener('click', onBiggerButtonClick);
  effects.removeEventListener('change', onEffectsChange);
  slider.noUiSlider.off('update');
  setScale(MAX_SCALE);
  setEffect(ORIGINAL_EFFECT);
};

export { form, preview, addImageEditorListeners, resetImageEditor };
