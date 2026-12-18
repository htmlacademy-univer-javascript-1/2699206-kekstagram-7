import { renderThumbnails } from './thumbnails.js';
import { openBigPicture } from './big-picture.js';
import { FILTER_ID, RANDOM_COUNT, DEBOUNCE_DELAY } from './data.js';

const filtersContainer = document.querySelector('.img-filters');
const filterButtons = filtersContainer.querySelectorAll('.img-filters__button');

const debounce = (callback, timeoutDelay = DEBOUNCE_DELAY) => {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...rest), timeoutDelay);
  };
};

const getRandomPhotos = (photos, count) => {
  const availablePhotos = [...photos];
  const randomPhotos = [];

  while (randomPhotos.length < count && availablePhotos.length) {
    const index = Math.floor(Math.random() * availablePhotos.length);
    randomPhotos.push(availablePhotos.splice(index, 1)[0]);
  }

  return randomPhotos;
};

const getDiscussedPhotos = (photos) =>
  [...photos].sort((a, b) => b.comments.length - a.comments.length);

const getFilteredPhotos = (photos, filterId) => {
  switch (filterId) {
    case FILTER_ID.RANDOM:
      return getRandomPhotos(photos, RANDOM_COUNT);
    case FILTER_ID.DISCUSSED:
      return getDiscussedPhotos(photos);
    default:
      return photos;
  }
};

const initFilters = (photos) => {
  const render = (filterId) => {
    renderThumbnails(getFilteredPhotos(photos, filterId), openBigPicture);
  };

  const debouncedRender = debounce(render);

  const onClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');

    if (!button) {
      return;
    }

    filterButtons.forEach((btn) => btn.classList.remove('img-filters__button--active'));

    button.classList.add('img-filters__button--active');
    debouncedRender(button.id);
  };

  filtersContainer.classList.remove('img-filters--inactive');
  filtersContainer.addEventListener('click', onClick);
};

export { initFilters };
