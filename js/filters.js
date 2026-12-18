import { renderThumbnails } from './thumbnails.js';
import { openBigPicture } from './big-picture.js';
import { RANDOM_COUNT, DEBOUNCE_DELAY } from './data.js';

const filtersContainer = document.querySelector('.img-filters');

const debounce = (callback, timeoutDelay = DEBOUNCE_DELAY) => {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
};

const getRandomPhotos = (photos, count) => {
  const copy = [...photos];
  const result = [];

  while (result.length < count && copy.length) {
    const index = Math.floor(Math.random() * copy.length);
    result.push(copy.splice(index, 1)[0]);
  }

  return result;
};

const getDiscussedPhotos = (photos) =>
  [...photos].sort((a, b) => b.comments.length - a.comments.length);

const getFilteredPhotos = (photos, filterId) => {
  switch (filterId) {
    case 'filter-random':
      return getRandomPhotos(photos, RANDOM_COUNT);
    case 'filter-discussed':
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

    filtersContainer
      .querySelectorAll('.img-filters__button')
      .forEach((btn) => btn.classList.remove('img-filters__button--active'));

    button.classList.add('img-filters__button--active');
    debouncedRender(button.id);
  };

  filtersContainer.classList.remove('img-filters--inactive');
  filtersContainer.addEventListener('click', onClick);
};

export { initFilters };
