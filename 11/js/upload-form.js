import { resetImageEditor } from './image-editor.js';

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{N}]{1,19}$/u;

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const cancelButton = form.querySelector('.img-upload__cancel');
const hashtags = form.querySelector('.text__hashtags');
const description = form.querySelector('.text__description');

const pristine = new window.Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--error',
  successClass: 'img-upload__field-wrapper--success',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__field-error',
});

const getHashtags = (value) => value.trim().toLowerCase().split(/\s+/).filter(Boolean);

const isValidHashtagFormat = (value) => getHashtags(value).every((tag) => HASHTAG_PATTERN.test(tag));

const hasValidHashtagCount = (value) => getHashtags(value).length <= MAX_HASHTAGS;

const hasUniqueHashtags = (value) => {
  const tags = getHashtags(value);
  return new Set(tags).size === tags.length;
};

const isValidDescription = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(hashtags, isValidHashtagFormat,
  'Хэш-тег должен начинаться с # и содержать от 1 до 19 букв или цифр', 3, true);
pristine.addValidator(hashtags, hasValidHashtagCount,
  'Можно указать не более пяти хэш-тегов', 2, true);
pristine.addValidator(hashtags, hasUniqueHashtags,
  'Хэш-теги не должны повторяться', 1, true);
pristine.addValidator(description, isValidDescription,
  'Комментарий не должен превышать 140 символов', 1, true);

function closeForm () {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  form.reset();
  resetImageEditor();
  fileInput.value = '';
  pristine.reset();
  [fileInput, hashtags, description].forEach((field) => {
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
  });
}

function onDocumentKeydown (evt) {
  if (evt.key === 'Escape' && evt.target !== hashtags && evt.target !== description) {
    evt.preventDefault();
    closeForm();
  }
}

const openForm = () => {
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

fileInput.addEventListener('change', () => {
  if (fileInput.files.length > 0) {
    openForm();
  }
});

cancelButton.addEventListener('click', closeForm);

form.addEventListener('submit', (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
});
