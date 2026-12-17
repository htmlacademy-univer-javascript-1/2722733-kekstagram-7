import { addImageEditorListeners, removeImageEditorListeners, resetImageEditor } from './image-editor.js';
import { sendPicture } from './api.js';
import { showUploadMessage } from './messages.js';
import { hideModal, isEscapeKey, showModal } from './modal.js';

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{N}]{1,19}$/u;
const HASHTAG_ERRORS = {
  format: 'Хэш-тег должен начинаться с # и содержать от 1 до 19 букв или цифр',
  count: 'Можно указать не более пяти хэш-тегов',
  duplicate: 'Хэш-теги не должны повторяться',
};
const DESCRIPTION_ERROR = 'Комментарий не должен превышать 140 символов';

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const imagePreview = overlay.querySelector('.img-upload__preview img');
const effectPreviews = overlay.querySelectorAll('.effects__preview');
const defaultImage = imagePreview.getAttribute('src');
const cancelButton = form.querySelector('.img-upload__cancel');
const submitButton = form.querySelector('.img-upload__submit');
const hashtagsInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');
const validationInputs = [fileInput, hashtagsInput, descriptionInput];
let previewUrl;
let submissionController;
let hashtagError = '';

const pristine = new window.Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--error',
  successClass: 'img-upload__field-wrapper--success',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__field-error',
}, false);

const getHashtagError = (value) => {
  const hashtags = value.match(/\S+/g) || [];
  if (hashtags.length > MAX_HASHTAGS) {
    return HASHTAG_ERRORS.count;
  }

  const uniqueHashtags = new Set();
  for (const hashtag of hashtags) {
    if (!HASHTAG_PATTERN.test(hashtag)) {
      return HASHTAG_ERRORS.format;
    }

    const normalizedHashtag = hashtag.toLowerCase();
    if (uniqueHashtags.has(normalizedHashtag)) {
      return HASHTAG_ERRORS.duplicate;
    }
    uniqueHashtags.add(normalizedHashtag);
  }

  return '';
};

const validateHashtags = (value) => {
  hashtagError = getHashtagError(value);
  return !hashtagError;
};

const hasValidDescriptionLength = (value) => Array.from(value).length <= MAX_COMMENT_LENGTH;

pristine.addValidator(hashtagsInput, validateHashtags, () => hashtagError);
pristine.addValidator(descriptionInput, hasValidDescriptionLength, DESCRIPTION_ERROR);

const resetValidation = () => {
  pristine.reset();
  validationInputs.forEach((input) => {
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  });
};

const validateForm = () => {
  resetValidation();
  // Сначала проверяем значения, чтобы Pristine добавлял сообщения только для полей с ошибками.
  const invalidInputs = validationInputs.filter((input) => !pristine.validate(input, true));
  return invalidInputs.length === 0 || pristine.validate(invalidInputs);
};

const onTextInput = () => validateForm();

const resetPreview = () => {
  if (previewUrl) {
    imagePreview.src = defaultImage;
    effectPreviews.forEach((effectPreview) => effectPreview.style.removeProperty('background-image'));
    URL.revokeObjectURL(previewUrl);
    previewUrl = undefined;
  }
};

const showPreview = (file) => {
  resetPreview();
  previewUrl = URL.createObjectURL(file);
  imagePreview.src = previewUrl;
  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = `url("${previewUrl}")`;
  });
};

const resetForm = () => {
  form.reset();
  resetImageEditor();
  resetPreview();
  resetValidation();
};

function closeForm () {
  if (submissionController) {
    submissionController.abort();
  }
  submissionController = undefined;
  submitButton.disabled = false;
  hideModal(overlay);
  removeImageEditorListeners();
  document.removeEventListener('keydown', onDocumentKeydown);
  cancelButton.removeEventListener('click', onCancelButtonClick);
  form.removeEventListener('submit', onFormSubmit);
  hashtagsInput.removeEventListener('input', onTextInput);
  descriptionInput.removeEventListener('input', onTextInput);
  resetForm();
  fileInput.focus();
}

function onDocumentKeydown (evt) {
  if (isEscapeKey(evt) && evt.target !== hashtagsInput && evt.target !== descriptionInput) {
    evt.preventDefault();
    closeForm();
  }
}

function onCancelButtonClick () {
  closeForm();
}

async function onFormSubmit (evt) {
  evt.preventDefault();
  if (submissionController || !validateForm()) {
    return;
  }

  const formData = new FormData(form);
  const controller = new AbortController();
  submissionController = controller;
  submitButton.disabled = true;

  const success = await sendPicture(formData, controller.signal).then(() => true, () => false);
  if (submissionController !== controller) {
    return;
  }

  submissionController = undefined;
  submitButton.disabled = false;
  if (success) {
    closeForm();
    showUploadMessage('success');
  } else {
    submitButton.focus();
    showUploadMessage('error');
  }
}

const openForm = () => {
  showModal(overlay);
  addImageEditorListeners();
  document.addEventListener('keydown', onDocumentKeydown);
  cancelButton.addEventListener('click', onCancelButtonClick);
  form.addEventListener('submit', onFormSubmit);
  hashtagsInput.addEventListener('input', onTextInput);
  descriptionInput.addEventListener('input', onTextInput);
  cancelButton.focus();
};

const onFileChange = () => {
  const [file] = fileInput.files;
  if (file) {
    showPreview(file);
    if (overlay.classList.contains('hidden')) {
      openForm();
    }
  }
};

fileInput.addEventListener('change', onFileChange);
