const showModal = (modal) => {
  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

const hideModal = (modal) => {
  modal.classList.add('hidden');
  document.body.classList.remove('modal-open');
};

const isEscapeKey = (evt) => evt.key === 'Escape' && !evt.defaultPrevented;

export { showModal, hideModal, isEscapeKey };
