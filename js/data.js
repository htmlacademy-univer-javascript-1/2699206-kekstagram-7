const COMMENT_LIMITATION_ON_PAGE = 5;

const MAX_HASHTAGS = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;

const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;
const DEFAULT_SCALE = 100;

const EFFECTS = {
  none: { min: 0, max: 100, step: 1, filter: '', unit: '' },
  chrome: { min: 0, max: 1, step: 0.1, filter: 'grayscale', unit: '' },
  sepia: { min: 0, max: 1, step: 0.1, filter: 'sepia', unit: '' },
  marvin: { min: 0, max: 100, step: 1, filter: 'invert', unit: '%' },
  phobos: { min: 0, max: 3, step: 0.1, filter: 'blur', unit: 'px' },
  heat: { min: 1, max: 3, step: 0.1, filter: 'brightness', unit: '' }
};

const FILTER_ID = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const RANDOM_COUNT = 10;
const DEBOUNCE_DELAY = 500;

export { COMMENT_LIMITATION_ON_PAGE };
export { MAX_HASHTAGS, MAX_HASHTAG_LENGTH, MAX_COMMENT_LENGTH };
export { MIN_SCALE, MAX_SCALE, SCALE_STEP, DEFAULT_SCALE };
export { EFFECTS };
export { FILTER_ID };
export { RANDOM_COUNT, DEBOUNCE_DELAY};
