import { PICTURES_COUNT, getData } from './data.js';

const AVATAR_COUNT = 6;
const COMMENTS_COUNT_MAX = 30;

const createPictures = (count) => getData().slice(0, count).map((picture) => ({
  ...picture,
  url: `photos/${picture.id}.jpg`,
  comments: picture.comments.map((comment, index) => ({
    id: (picture.id - 1) * COMMENTS_COUNT_MAX + index + 1,
    name: comment.name,
    avatar: `img/avatar-${index % AVATAR_COUNT + 1}.svg`,
    message: comment.text,
  })),
}));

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

  container.appendChild(fragment);
};

export { PICTURES_COUNT, createPictures, createPictureElement, renderPictures };
