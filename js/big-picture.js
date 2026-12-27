import { openModal } from './modal.js';

const COMMENTS_STEP = 5;
const AVATAR_SIZE = 35;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const shownCount = bigPicture.querySelector('.social__comment-shown-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

let shownComments = 0;
let currentComments = [];

const createCommentElement = (comment) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const img = document.createElement('img');
  img.classList.add('social__picture');
  img.src = comment.avatar;
  img.alt = comment.name;
  img.width = AVATAR_SIZE;
  img.height = AVATAR_SIZE;

  const message = document.createElement('p');
  message.classList.add('social__text');
  message.textContent = comment.message;

  commentElement.append(img, message);

  return commentElement;
};

const renderNextComments = () => {
  const fragment = document.createDocumentFragment();
  const nextComments = currentComments.slice(shownComments, shownComments + COMMENTS_STEP);

  nextComments.forEach((comment) => {
    fragment.append(createCommentElement(comment));
  });

  socialComments.append(fragment);
  shownComments += nextComments.length;
  shownCount.textContent = shownComments;
  commentsLoader.classList.toggle('hidden', shownComments >= currentComments.length);
};

const onCommentsLoaderClick = () => {
  renderNextComments();
};

const onBigPictureClose = () => {
  commentsLoader.removeEventListener('click', onCommentsLoaderClick);
  currentComments = [];
  shownComments = 0;
};

const renderBigPicture = (picture) => {
  bigPictureImg.src = picture.url;
  bigPictureImg.alt = picture.description;
  likesCount.textContent = picture.likes;
  socialCaption.textContent = picture.description;

  currentComments = picture.comments;
  socialComments.textContent = '';
  commentsCount.textContent = picture.comments.length;

  renderNextComments();
};

const openBigPicture = (picture) => {
  renderBigPicture(picture);
  openModal(bigPicture, closeButton, onBigPictureClose);
  commentsLoader.addEventListener('click', onCommentsLoaderClick);
};

export { openBigPicture };
