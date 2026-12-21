const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
const picturesContainer = document.querySelector('.pictures');
const thumbnails = new WeakMap();

let visibleThumbnails = [];

const createPictureElement = (picture, onPictureClick) => {
  const element = pictureTemplate.cloneNode(true);
  const image = element.querySelector('.picture__img');

  element.dataset.id = picture.id;
  image.src = picture.url;
  image.alt = picture.description;
  element.querySelector('.picture__likes').textContent = picture.likes;
  element.querySelector('.picture__comments').textContent = picture.comments.length;

  const onThumbnailClick = (evt) => {
    evt.preventDefault();
    onPictureClick(picture);
  };

  element.addEventListener('click', onThumbnailClick);
  return element;
};

const renderPictures = (pictures, onPictureClick) => {
  visibleThumbnails.forEach((thumbnail) => thumbnail.remove());
  visibleThumbnails = pictures.map((picture) => {
    if (!thumbnails.has(picture)) {
      thumbnails.set(picture, createPictureElement(picture, onPictureClick));
    }
    return thumbnails.get(picture);
  });

  picturesContainer.append(...visibleThumbnails);
};

export { picturesContainer, renderPictures };
