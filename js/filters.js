import { debounce, getRandomInteger } from './utils.js';

const RANDOM_PICTURE_COUNT = 10;
const RENDER_DELAY = 500;
const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';

const filters = document.querySelector('.img-filters');
const form = filters.querySelector('.img-filters__form');

const getRandomPictures = (pictures) => {
  const shuffledPictures = pictures.slice();
  const count = Math.min(RANDOM_PICTURE_COUNT, shuffledPictures.length);

  for (let index = 0; index < count; index++) {
    const randomIndex = getRandomInteger(index, shuffledPictures.length - 1);
    const picture = shuffledPictures[randomIndex];
    shuffledPictures[randomIndex] = shuffledPictures[index];
    shuffledPictures[index] = picture;
  }

  return shuffledPictures.slice(0, count);
};

const getDiscussedPictures = (pictures) => pictures.slice()
  .sort((first, second) => second.comments.length - first.comments.length);

const initFilters = (pictures, onFilterChange) => {
  const discussedPictures = getDiscussedPictures(pictures);
  const pictureLists = {
    [Filter.DEFAULT]: () => pictures,
    [Filter.RANDOM]: () => getRandomPictures(pictures),
    [Filter.DISCUSSED]: () => discussedPictures,
  };
  const renderFilteredPictures = debounce((filter) => onFilterChange(pictureLists[filter]()), RENDER_DELAY);
  let activeButton = form.querySelector(`.${ACTIVE_BUTTON_CLASS}`);

  const onFilterClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button) {
      return;
    }

    if (button !== activeButton) {
      activeButton.classList.remove(ACTIVE_BUTTON_CLASS);
      activeButton = button;
      activeButton.classList.add(ACTIVE_BUTTON_CLASS);
    } else if (button.id !== Filter.RANDOM) {
      return;
    }
    renderFilteredPictures(button.id);
  };

  form.addEventListener('click', onFilterClick);
  filters.classList.remove('img-filters--inactive');
};

export { initFilters };
