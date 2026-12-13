const inactiveElements = new Set();
let previousFocus;

const disableBackground = (modal) => {
  let branch = modal;

  while (branch !== document.body) {
    const parent = branch.parentElement;
    for (const element of parent.children) {
      if (element !== branch && !element.inert) {
        element.inert = true;
        inactiveElements.add(element);
      }
    }
    branch = parent;
  }
};

const showModal = (modal) => {
  previousFocus = document.activeElement;
  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
  disableBackground(modal);
  modal.tabIndex = -1;
  modal.focus({ preventScroll: true });
};

const hideModal = (modal) => {
  modal.classList.add('hidden');
  document.body.classList.remove('modal-open');
  inactiveElements.forEach((element) => {
    element.inert = false;
  });
  inactiveElements.clear();
  if (previousFocus && previousFocus.isConnected) {
    previousFocus.focus({ preventScroll: true });
  }
  previousFocus = undefined;
};

const isEscapeKey = (evt) => evt.key === 'Escape' && !evt.defaultPrevented;

export { showModal, hideModal, isEscapeKey };
