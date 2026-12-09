import { getPictures } from './api.js';
import { renderPictures } from './pictures.js';
import { openBigPicture } from './big-picture.js';
import { showGalleryError } from './messages.js';
import './upload-form.js';

getPictures()
  .then((pictures) => renderPictures(pictures, openBigPicture))
  .catch(showGalleryError);
