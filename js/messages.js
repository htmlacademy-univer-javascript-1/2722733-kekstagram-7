import { isEscapeKey } from './modal.js';

const picturesContainer = document.querySelector('.pictures');
const errorTemplate = document.querySelector('#error').content.firstElementChild;
const successTemplate = document.querySelector('#success').content.firstElementChild;
const uploadTemplates = { error: errorTemplate, success: successTemplate };

const showGalleryError = () => {
  const message = document.createElement('p');
  message.classList.add('data-error', 'gallery-error');
  message.setAttribute('role', 'alert');
  message.textContent = 'Не удалось загрузить фотографии. Обновите страницу, чтобы попробовать снова.';
  picturesContainer.append(message);
};

const showUploadMessage = (type) => {
  const message = uploadTemplates[type].cloneNode(true);
  const button = message.querySelector(`.${type}__button`);
  const title = message.querySelector(`.${type}__title`);
  const previousFocus = document.activeElement;
  title.id = `upload-${type}-title`;
  message.setAttribute('role', 'dialog');
  message.setAttribute('aria-modal', 'true');
  message.setAttribute('aria-labelledby', title.id);

  const close = () => {
    document.removeEventListener('keydown', onKeydown, true);
    message.remove();
    if (previousFocus && !previousFocus.closest('.hidden')) {
      previousFocus.focus();
    }
  };

  function onKeydown (evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      evt.stopPropagation();
      close();
    }
    if (evt.key === 'Tab') {
      evt.preventDefault();
      button.focus();
    }
  }

  const onMessageClick = (evt) => {
    if (evt.target === message || evt.target === button) {
      close();
    }
  };
  message.addEventListener('click', onMessageClick);
  document.addEventListener('keydown', onKeydown, true);
  document.body.append(message);
  button.focus();
};

export { showGalleryError, showUploadMessage };
