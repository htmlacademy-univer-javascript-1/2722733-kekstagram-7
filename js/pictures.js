import { descriptions } from './data.js';
import { getRandomInt, getRandomItem, createComment } from './utils.js';

const PICTURES_COUNT = 25;

const COMMENTS_COUNT_MIN = 0;
const COMMENTS_COUNT_MAX = 30;
const LIKES_COUNT_MIN = 15;
const LIKES_COUNT_MAX = 240;

const createComments = (pictureId) => {
  const count = getRandomInt(COMMENTS_COUNT_MIN, COMMENTS_COUNT_MAX);
  const comments = [];
  for (let i = 0; i < count; i++) {
    comments.push(createComment((pictureId - 1) * COMMENTS_COUNT_MAX + i + 1));
  }
  return comments;
};

const createPicture = (id) => ({
  id,
  url: `photos/${id}.jpg`,
  description: getRandomItem(descriptions),
  likes: getRandomInt(LIKES_COUNT_MIN, LIKES_COUNT_MAX),
  comments: createComments(id),
});

const createPictures = (count) => {
  const pictures = [];
  for (let i = 0; i < count; i++) {
    pictures.push(createPicture(i + 1));
  }
  return pictures;
};

const createPictureElement = (picture) => {
  const template = document.querySelector('#picture').content.cloneNode(true);

  const pictureElement = template.querySelector('.picture');
  const img = pictureElement.querySelector('.picture__img');
  const likesElement = pictureElement.querySelector('.picture__likes');
  const commentsElement = pictureElement.querySelector('.picture__comments');

  img.src = picture.url;
  img.alt = picture.description;
  likesElement.textContent = picture.likes;
  commentsElement.textContent = picture.comments.length;

  pictureElement.dataset.id = picture.id;

  return pictureElement;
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
