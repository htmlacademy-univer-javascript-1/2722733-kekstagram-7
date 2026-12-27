const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
const picturesContainer = document.querySelector('.pictures__list');

const createPictureElement = (picture) => {
  const element = pictureTemplate.cloneNode(true);
  const image = element.querySelector('.picture__img');

  element.dataset.id = picture.id;
  image.src = picture.url;
  image.alt = picture.description;
  element.querySelector('.picture__likes').textContent = picture.likes;
  element.querySelector('.picture__comments').textContent = picture.comments.length;

  return element;
};

const initGallery = (pictures, onPictureClick) => {
  const thumbnails = {};

  pictures.forEach((picture) => {
    thumbnails[picture.id] = { picture, element: createPictureElement(picture) };
  });

  const onGalleryClick = (evt) => {
    const thumbnail = evt.target.closest('.picture');
    if (thumbnail) {
      evt.preventDefault();
      onPictureClick(thumbnails[thumbnail.dataset.id].picture);
    }
  };

  const renderPictures = (filteredPictures) => {
    const fragment = document.createDocumentFragment();
    picturesContainer.textContent = '';
    filteredPictures.forEach((picture) => {
      fragment.append(thumbnails[picture.id].element);
    });
    picturesContainer.append(fragment);
  };

  picturesContainer.addEventListener('click', onGalleryClick);
  renderPictures(pictures);
  return renderPictures;
};

export { picturesContainer, initGallery };
