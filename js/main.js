import { getData } from './api.js';
import { renderThumbnails } from './thumbnails.js';
import { openBigPicture } from './big-picture.js';
import { initFilters } from './filters.js';
import './form.js';

const showLoadError = () => {
  const template = document.querySelector('#error');
  const fragment = template.content.cloneNode(true);
  const errorElement = fragment.querySelector('.error');

  errorElement.querySelector('.error__title').textContent = 'Не удалось загрузить фотографии';

  const button = errorElement.querySelector('.error__button');
  button.textContent = 'Закрыть';
  button.addEventListener('click', () => errorElement.remove());

  document.body.append(errorElement);
};

getData()
  .then((photos) => {
    renderThumbnails(photos, openBigPicture);
    initFilters(photos);
  })
  .catch(() => {
    showLoadError();
  });
