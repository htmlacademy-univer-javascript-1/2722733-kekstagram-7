const createPictureElement = (picture) => {
  const template = document.querySelector('#picture').content.cloneNode(true);
  const element = template.querySelector('.picture');

  element.querySelector('.picture__img').src = picture.url;
  element.querySelector('.picture__img').alt = picture.description;
  element.querySelector('.picture__likes').textContent = picture.likes;
  element.querySelector('.picture__comments').textContent = picture.comments.length;
  element.dataset.id = picture.id;

  return element;
};

const renderPictures = (pictures, onPictureClick) => {
  const container = document.querySelector('.pictures');
  const fragment = document.createDocumentFragment();

  pictures.forEach((picture) => {
    const element = createPictureElement(picture);
    element.addEventListener('click', (evt) => {
      evt.preventDefault();
      onPictureClick(picture);
    });
    fragment.appendChild(element);
  });

  container.querySelectorAll('.picture').forEach((picture) => picture.remove());
  container.appendChild(fragment);
};

export { renderPictures };
