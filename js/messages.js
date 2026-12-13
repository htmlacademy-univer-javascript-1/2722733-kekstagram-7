const showGalleryError = () => {
  const message = document.createElement('p');
  message.classList.add('data-error', 'gallery-error');
  message.setAttribute('role', 'alert');
  message.textContent = 'Не удалось загрузить фотографии. Обновите страницу, чтобы попробовать снова.';
  document.querySelector('.pictures').append(message);
};

const showUploadMessage = (type) => {
  const template = document.querySelector(`#${type}`);
  const message = template.content.firstElementChild.cloneNode(true);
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
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      close();
    }
    if (evt.key === 'Tab') {
      evt.preventDefault();
      button.focus();
    }
  }

  message.addEventListener('click', (evt) => {
    if (evt.target === message || evt.target === button) {
      close();
    }
  });
  document.addEventListener('keydown', onKeydown, true);
  document.body.append(message);
  button.focus();
};

export { showGalleryError, showUploadMessage };
