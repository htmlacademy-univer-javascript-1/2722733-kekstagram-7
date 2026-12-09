const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const request = async (path, options) => {
  const response = await fetch(`${SERVER_URL}${path}`, options);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response;
};

const getPictures = async () => {
  const response = await request('/data');
  const pictures = await response.json();
  if (!Array.isArray(pictures)) {
    throw new Error('Сервер не вернул список фотографий');
  }
  return pictures;
};

const sendPicture = (body) => request('', { method: 'POST', body });

export { getPictures, sendPicture };
