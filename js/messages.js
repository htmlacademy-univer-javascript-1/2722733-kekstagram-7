import { openModal } from './modal.js';
import { picturesContainer } from './pictures.js';

const createMessage = (type) => {
  const template = document.querySelector(`#${type}`).content;
  const element = template.firstElementChild.cloneNode(true);
  const button = element.querySelector(`.${type}__button`);
  return { element, button };
};

const messages = {
  error: createMessage('error'),
  success: createMessage('success'),
};

const showGalleryError = () => {
  const message = document.createElement('p');
  message.classList.add('data-error', 'gallery-error');
  message.setAttribute('role', 'alert');
  message.textContent = 'Не удалось загрузить фотографии. Обновите страницу, чтобы попробовать снова.';
  picturesContainer.append(message);
};

const showUploadMessage = (type) => {
  const { element, button } = messages[type];

  const onMessageClick = (evt) => {
    if (evt.target === element) {
      button.click();
    }
  };

  const onMessageClose = () => {
    element.removeEventListener('click', onMessageClick);
    element.remove();
  };

  document.body.append(element);
  openModal(element, button, onMessageClose);
  element.addEventListener('click', onMessageClick);
};

export { showGalleryError, showUploadMessage };
