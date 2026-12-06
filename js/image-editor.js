const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;

const EFFECTS = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

const preview = document.querySelector('.img-upload__preview img');
const scaleValue = document.querySelector('.scale__control--value');
const smaller = document.querySelector('.scale__control--smaller');
const bigger = document.querySelector('.scale__control--bigger');
const effects = document.querySelector('.img-upload__effects');
const original = effects.querySelector('#effect-none');
const effectLevel = document.querySelector('.img-upload__effect-level');
const effectValue = effectLevel.querySelector('.effect-level__value');
const slider = effectLevel.querySelector('.effect-level__slider');

let scale = MAX_SCALE;
let currentEffect = 'none';

const setScale = (value) => {
  scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
  scaleValue.value = `${scale}%`;
  preview.style.transform = `scale(${scale / 100})`;
};

smaller.addEventListener('click', () => setScale(scale - SCALE_STEP));
bigger.addEventListener('click', () => setScale(scale + SCALE_STEP));

window.noUiSlider.create(slider, {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower',
});

slider.noUiSlider.on('update', (values) => {
  if (currentEffect === 'none') {
    return;
  }
  const effect = EFFECTS[currentEffect];
  const value = Number(values[0]);
  effectValue.value = String(value);
  preview.style.filter = `${effect.filter}(${value}${effect.unit})`;
});

const setEffect = (name) => {
  currentEffect = name;
  if (name === 'none') {
    effectLevel.classList.add('hidden');
    effectValue.value = '';
    preview.style.removeProperty('filter');
    return;
  }

  const effect = EFFECTS[name];
  effectLevel.classList.remove('hidden');
  slider.noUiSlider.updateOptions({
    range: { min: effect.min, max: effect.max },
    step: effect.step,
    start: effect.max,
  });
};

effects.addEventListener('change', (evt) => {
  if (evt.target.matches('.effects__radio')) {
    setEffect(evt.target.value);
  }
});

const resetImageEditor = () => {
  setScale(MAX_SCALE);
  original.checked = true;
  setEffect('none');
};

resetImageEditor();

export { resetImageEditor };
