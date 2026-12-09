import { debounce, getRandomInt } from './utils.js';

const RANDOM_PICTURE_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';

const filters = document.querySelector('.img-filters');
const form = filters.querySelector('.img-filters__form');

const getRandomPictures = (pictures) => {
  const shuffled = pictures.slice();
  const count = Math.min(RANDOM_PICTURE_COUNT, shuffled.length);

  for (let index = 0; index < count; index++) {
    const randomIndex = getRandomInt(index, shuffled.length - 1);
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled.slice(0, count);
};

const getDiscussedPictures = (pictures) => pictures.slice()
  .sort((first, second) => second.comments.length - first.comments.length);

const filterPictures = {
  'filter-default': (pictures) => pictures,
  'filter-random': getRandomPictures,
  'filter-discussed': getDiscussedPictures,
};

const initFilters = (pictures, render) => {
  const renderFilteredPictures = debounce((filter) => render(filterPictures[filter](pictures)), RENDER_DELAY);
  let activeButton = form.querySelector(`.${ACTIVE_BUTTON_CLASS}`);

  form.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button || !Object.prototype.hasOwnProperty.call(filterPictures, button.id)) {
      return;
    }

    activeButton.classList.remove(ACTIVE_BUTTON_CLASS);
    activeButton = button;
    activeButton.classList.add(ACTIVE_BUTTON_CLASS);
    renderFilteredPictures(button.id);
  });

  filters.classList.remove('img-filters--inactive');
};

export { initFilters };
