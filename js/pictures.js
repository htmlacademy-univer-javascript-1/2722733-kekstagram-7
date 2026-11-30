import { getData } from './data.js';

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

const renderPictures = (pictures) => {
  const container = document.querySelector('.pictures');
  const fragment = document.createDocumentFragment();

  pictures.forEach((picture) => {
    fragment.appendChild(createPictureElement(picture));
  });

  container.appendChild(fragment);
};

renderPictures(getData());
