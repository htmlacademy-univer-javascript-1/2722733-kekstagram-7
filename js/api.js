const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const checkResponse = (response) => {
  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status}`);
  }
  return response;
};

const isValidComment = (comment) => comment
  && typeof comment.avatar === 'string'
  && typeof comment.name === 'string'
  && typeof comment.message === 'string';

const isValidPicture = (picture) => picture
  && Number.isInteger(picture.id)
  && typeof picture.url === 'string'
  && typeof picture.description === 'string'
  && Number.isFinite(picture.likes)
  && Array.isArray(picture.comments)
  && picture.comments.every(isValidComment);

const checkPictures = (pictures) => {
  if (!Array.isArray(pictures) || !pictures.every(isValidPicture)) {
    throw new Error('Неверный формат данных галереи');
  }
  return pictures;
};

const getPictures = () => fetch(`${SERVER_URL}/data`)
  .then(checkResponse)
  .then((response) => response.json())
  .then(checkPictures);

const sendPicture = (body) => fetch(SERVER_URL, { method: 'POST', body })
  .then(checkResponse);

export { getPictures, sendPicture };
