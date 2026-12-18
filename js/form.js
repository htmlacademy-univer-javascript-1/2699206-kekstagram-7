import { MAX_HASHTAGS, MAX_HASHTAG_LENGTH, MAX_COMMENT_LENGTH } from './data.js';
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendData } from './api.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadCancel = uploadForm.querySelector('.img-upload__cancel');
const hashtagField = uploadForm.querySelector('.text__hashtags');
const commentField = uploadForm.querySelector('.text__description');
const uploadSubmit = uploadForm.querySelector('.img-upload__submit');
const uploadPreview = uploadForm.querySelector('.img-upload__preview img');
const effectPreviews = uploadForm.querySelectorAll('.effects__preview');

const DEFAULT_PREVIEW_SRC = uploadPreview.src;

let previewUrl = null;

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--invalid',
  successClass: 'img-upload__field-wrapper--valid',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__error',
});

const clearPreview = () => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }

  uploadPreview.src = DEFAULT_PREVIEW_SRC;

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = '';
  });
};

const setPreview = (file) => {
  clearPreview();
  previewUrl = URL.createObjectURL(file);
  uploadPreview.src = previewUrl;

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url(${previewUrl})`;
  });
};

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const validateHashtagsCount = (value) =>
  getHashtags(value).length <= MAX_HASHTAGS;

const validateHashtagsFormat = (value) =>
  getHashtags(value).every((hashtag) =>
    new RegExp(`^#[a-zа-яё0-9]{1,${MAX_HASHTAG_LENGTH - 1}}$`, 'i').test(hashtag)
  );

const validateHashtagUnique = (value) => {
  const hashtags = getHashtags(value).map((hashtag) => hashtag.toLowerCase());

  return hashtags.length === new Set(hashtags).size;
};

const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  uploadForm.reset();
  clearPreview();
  pristine.reset();
  resetScale();
  resetEffects();
};

const onUploadInputChange = () => {
  if (!uploadInput.files.length) {
    return;
  }

  setPreview(uploadInput.files[0]);
  resetScale();
  resetEffects();

  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

const onUploadButtonClick = (evt) => {
  evt.preventDefault();
  closeUploadForm();
};

const onDocumentKeydown = (evt) => {
  if (
    evt.key === 'Escape' &&
    !uploadOverlay.classList.contains('hidden') &&
    document.activeElement !== hashtagField &&
    document.activeElement !== commentField &&
    !document.querySelector('.success, .error')
  ) {
    closeUploadForm();
  }
};

const closeMessage = (message) => {
  if (!message) {
    return;
  }

  message.cleanup();
  message.remove();
};

const showMessage = (type) => {
  closeMessage(document.querySelector('.success, .error'));

  const template = document.querySelector(`#${type}`);
  const fragment = template.content.cloneNode(true);
  const message = fragment.querySelector(`.${type}`);

  message.style.zIndex = '20';

  const inner = message.querySelector(`.${type}__inner`);

  const onClickOutside = (evt) => {
    if (!inner.contains(evt.target)) {
      closeMessage(message);
    }
  };

  const onKeydown = (evt) => {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      closeMessage(message);
    }
  };

  const cleanup = () => {
    document.removeEventListener('click', onClickOutside);
    document.removeEventListener('keydown', onKeydown);
  };

  message.cleanup = cleanup;

  message
    .querySelector(`.${type}__button`)
    .addEventListener('click', () => closeMessage(message));

  document.body.append(message);

  setTimeout(() => {
    document.addEventListener('click', onClickOutside);
    document.addEventListener('keydown', onKeydown);
  }, 0);
};

const onFormSubmit = async (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  uploadSubmit.disabled = true;
  uploadSubmit.textContent = 'Отправляем...';

  try {
    await sendData(new FormData(uploadForm));
    closeUploadForm();
    showMessage('success');
  } catch(error) {
    showMessage('error');
  } finally {
    uploadSubmit.disabled = false;
    uploadSubmit.textContent = 'Опубликовать';
  }
};

pristine.addValidator(
  hashtagField,
  validateHashtagsCount,
  'Нельзя указывать больше пяти хэштегов.'
);

pristine.addValidator(
  hashtagField,
  validateHashtagsFormat,
  'Хэштег должен начинаться с # и содержать только буквы и цифры. Максимум 20 символов.'
);

pristine.addValidator(
  hashtagField,
  validateHashtagUnique,
  'Хэштеги не должны повторяться.'
);

pristine.addValidator(
  commentField,
  (value) => value.length <= MAX_COMMENT_LENGTH,
  'Комментарий не должен превышать 140 символов.'
);

uploadInput.addEventListener('change', onUploadInputChange);
uploadCancel.addEventListener('click', onUploadButtonClick);
document.addEventListener('keydown', onDocumentKeydown);
uploadForm.addEventListener('submit', onFormSubmit);
