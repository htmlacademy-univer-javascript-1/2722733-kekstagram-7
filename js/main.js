import { getPictures } from './api.js';
import { initGallery } from './pictures.js';
import { openBigPicture } from './big-picture.js';
import { showGalleryError } from './messages.js';
import { initFilters } from './filters.js';
import { initUploadForm } from './upload-form.js';

initUploadForm();

getPictures()
  .then((pictures) => {
    const renderGallery = initGallery(pictures, openBigPicture);
    initFilters(pictures, renderGallery);
  })
  .catch(showGalleryError);
