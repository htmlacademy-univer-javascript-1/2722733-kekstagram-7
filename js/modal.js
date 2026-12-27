let activeModal;

const isEscapeKey = (evt) => evt.key === 'Escape';

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt) && !activeModal.textInputs.includes(evt.target)) {
    evt.preventDefault();
    activeModal.close();
  }
};

const onDocumentFocus = (evt) => {
  if (!activeModal.element.contains(evt.target)) {
    activeModal.button.focus();
  }
};

const onCloseButtonClick = () => activeModal.close();

const addModalListeners = () => {
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  document.addEventListener('focus', onDocumentFocus, true);
};

const removeModalListeners = () => {
  document.removeEventListener('keydown', onDocumentKeydown);
  document.removeEventListener('focus', onDocumentFocus, true);
  document.body.classList.remove('modal-open');
};

const openModal = (element, button, onClose, textInputs = []) => {
  const previousModal = activeModal;
  const previousFocus = document.activeElement;

  const close = () => {
    button.removeEventListener('click', onCloseButtonClick);
    element.classList.add('hidden');
    activeModal = previousModal;
    if (!activeModal) {
      removeModalListeners();
    }
    onClose();
    previousFocus.focus();
  };

  if (!previousModal) {
    addModalListeners();
  }
  activeModal = { element, button, textInputs, close };
  element.classList.remove('hidden');
  element.scrollTop = 0;
  button.addEventListener('click', onCloseButtonClick);
  button.focus();
  return close;
};

export { openModal };
