import {
  form,
  preview as imagePreview,
  addImageEditorListeners,
  resetImageEditor,
} from './image-editor.js';
import { sendPicture } from './api.js';
import { showUploadMessage } from './messages.js';
import { openModal } from './modal.js';

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{N}]{1,19}$/u;
const HashtagError = {
  FORMAT: 'Хэш-тег должен начинаться с # и содержать от 1 до 19 букв или цифр',
  COUNT: 'Можно указать не более пяти хэш-тегов',
  DUPLICATE: 'Хэш-теги не должны повторяться',
};
const DESCRIPTION_ERROR = 'Комментарий не должен превышать 140 символов';

const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const effectPreviews = overlay.querySelectorAll('.effects__preview');
const defaultImage = imagePreview.getAttribute('src');
const cancelButton = form.querySelector('.img-upload__cancel');
const submitButton = form.querySelector('.img-upload__submit');
const hashtagsInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');
const textInputs = [hashtagsInput, descriptionInput];
const validationInputs = [fileInput, ...textInputs];

let previewUrl;
let closeForm;
let pendingRequest;
let hashtagError = '';

const pristine = new window.Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--error',
  successClass: 'img-upload__field-wrapper--success',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__field-error',
}, false);

const validateHashtags = (value) => {
  const hashtags = value.match(/\S+/g) || [];
  if (hashtags.length > MAX_HASHTAGS) {
    hashtagError = HashtagError.COUNT;
    return false;
  }

  const uniqueHashtags = [];
  return hashtags.every((hashtag) => {
    if (!HASHTAG_PATTERN.test(hashtag)) {
      hashtagError = HashtagError.FORMAT;
      return false;
    }

    const normalizedHashtag = hashtag.toLowerCase();
    if (uniqueHashtags.includes(normalizedHashtag)) {
      hashtagError = HashtagError.DUPLICATE;
      return false;
    }

    uniqueHashtags.push(normalizedHashtag);
    return true;
  });
};

const hasValidDescriptionLength = (value) => Array.from(value).length <= MAX_COMMENT_LENGTH;

const resetValidation = () => {
  pristine.reset();
  validationInputs.forEach((input) => {
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  });
};

const onTextInput = (evt) => {
  pristine.validate(evt.target);
};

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

const resetSubmission = () => {
  pendingRequest = null;
  submitButton.disabled = false;
};

const finishSubmission = (request, isSuccessful) => {
  // За время запроса пользователь мог закрыть форму и выбрать другой файл.
  if (pendingRequest !== request) {
    return;
  }

  if (isSuccessful) {
    closeForm();
    showUploadMessage('success');
  } else {
    resetSubmission();
    submitButton.focus();
    showUploadMessage('error');
  }
};

const onFormSubmit = (evt) => {
  evt.preventDefault();
  if (pendingRequest || !pristine.validate(validationInputs)) {
    return;
  }

  submitButton.disabled = true;
  const request = sendPicture(new FormData(form));
  pendingRequest = request;
  request.then(
    () => finishSubmission(request, true),
    () => finishSubmission(request, false)
  );
};

const onFormClose = () => {
  form.removeEventListener('submit', onFormSubmit);
  textInputs.forEach((input) => input.removeEventListener('input', onTextInput));
  resetSubmission();
  form.reset();
  fileInput.value = '';
  resetImageEditor();
  resetPreview();
  resetValidation();
};

const openForm = () => {
  closeForm = openModal(overlay, cancelButton, onFormClose, textInputs);
  addImageEditorListeners();
  form.addEventListener('submit', onFormSubmit);
  textInputs.forEach((input) => input.addEventListener('input', onTextInput));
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

const initUploadForm = () => {
  pristine.addValidator(hashtagsInput, validateHashtags, () => hashtagError);
  pristine.addValidator(descriptionInput, hasValidDescriptionLength, DESCRIPTION_ERROR);
  fileInput.addEventListener('change', onFileChange);
};

export { initUploadForm };
