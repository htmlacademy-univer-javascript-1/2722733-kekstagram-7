import { PICTURES_COUNT, createPictures, renderPictures } from './pictures.js';
import { openBigPicture } from './big-picture.js';

const pictures = createPictures(PICTURES_COUNT);
renderPictures(pictures, openBigPicture);
