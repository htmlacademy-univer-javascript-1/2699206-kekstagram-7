const NAMES = [
  'Александр', 'Мария', 'Игорь', 'Константин', 'Елена',
  'Анна', 'Пётр', 'Галина', 'Клим', 'Екатерина'
];

const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

const DESCRIPTIONS = [
  'Обычный день и один кадр из него.',
  'Свет, тень и немного пространства.',
  'Просто момент из повседневности.',
  'Детали, которые легко пропустить.',
  'Тихая пауза среди дня.',
  'Один кадр без лишних слов.',
  'Наблюдаю и запоминаю.',
  'Всё как есть.',
  'Между делами и планами.',
  'Небольшая зарисовка без повода.'
];

const PHOTO_RULE = { MIN: 1, MAX: 25 };
const LIKES_RULE = { MIN: 15, MAX: 200 };
const COMMENTS_COUNT_RULE = { MIN: 0, MAX: 30 };
const COMMENT_ID_RULE = { MIN: 0, MAX: 1000 };
const COMMENT_AVATAR_RULE = { MIN: 1, MAX: 6 };
const COMMENT_LIMITATION_ON_PAGE = 5;

const MAX_HASHTAGS = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;

export { NAMES, MESSAGES, DESCRIPTIONS };
export { PHOTO_RULE, LIKES_RULE, COMMENTS_COUNT_RULE, COMMENT_ID_RULE, COMMENT_AVATAR_RULE };
export { COMMENT_LIMITATION_ON_PAGE };
export { MAX_HASHTAGS, MAX_HASHTAG_LENGTH, MAX_COMMENT_LENGTH };
