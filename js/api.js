const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';
const REQUEST_TIMEOUT = 15000;

const request = async (path, { signal, ...options } = {}) => {
  const controller = new AbortController();
  const onRequestAbort = () => controller.abort();
  const timeoutId = setTimeout(onRequestAbort, REQUEST_TIMEOUT);

  if (signal) {
    if (signal.aborted) {
      onRequestAbort();
    }
    signal.addEventListener('abort', onRequestAbort, { once: true });
  }

  try {
    const response = await fetch(`${SERVER_URL}${path}`, { ...options, signal: controller.signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    if (!options.method) {
      return await response.json();
    }
  } finally {
    clearTimeout(timeoutId);
    if (signal) {
      signal.removeEventListener('abort', onRequestAbort);
    }
  }
};

const isComment = (comment) => comment && typeof comment.avatar === 'string'
  && typeof comment.name === 'string' && typeof comment.message === 'string';

const isPicture = (picture) => picture && Number.isInteger(picture.id)
  && typeof picture.url === 'string' && typeof picture.description === 'string'
  && Number.isFinite(picture.likes) && Array.isArray(picture.comments) && picture.comments.every(isComment);

const getPictures = async () => {
  const pictures = await request('/data');
  if (!Array.isArray(pictures) || !pictures.every(isPicture)) {
    throw new Error('Некорректный список фотографий');
  }
  return pictures;
};

const sendPicture = (body, signal) => request('', { method: 'POST', body, signal });

export { getPictures, sendPicture };
