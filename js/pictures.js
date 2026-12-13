const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
const picturesContainer = document.querySelector('.pictures');

const createPictureElement = (picture) => {
  const element = pictureTemplate.cloneNode(true);
  const image = element.querySelector('.picture__img');

  image.src = picture.url;
  image.alt = picture.description;
  element.querySelector('.picture__likes').textContent = picture.likes;
  element.querySelector('.picture__comments').textContent = picture.comments.length;
  element.dataset.id = picture.id;

  return element;
};

const renderPictures = (pictures, onPictureClick) => {
  const fragment = document.createDocumentFragment();

  pictures.forEach((picture) => {
    const element = createPictureElement(picture);
    const onThumbnailClick = (evt) => {
      evt.preventDefault();
      onPictureClick(picture);
    };
    element.addEventListener('click', onThumbnailClick);
    fragment.append(element);
  });

  picturesContainer.querySelectorAll('.picture').forEach((picture) => picture.remove());
  picturesContainer.append(fragment);
};

export { renderPictures };
