import { getPictures } from './api.js';
import { renderPictures } from './pictures.js';
import { openBigPicture } from './big-picture.js';
import { showGalleryError } from './messages.js';
import { initFilters } from './filters.js';
import './upload-form.js';

const renderGallery = (pictures) => renderPictures(pictures, openBigPicture);

getPictures()
  .then((pictures) => {
    renderGallery(pictures);
    initFilters(pictures, renderGallery);
  })
  .catch(showGalleryError);
