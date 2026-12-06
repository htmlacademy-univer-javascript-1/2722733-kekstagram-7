const PICTURES_COUNT = 25;

const DESCRIPTIONS = [
  'Солнце садится над морем',
  'Горная тропа утром',
  'Верный друг и лучшие кадры',
  'Кофе и круассан',
  'Ночной город',
  'Прогулка в лесу',
  'Яркие краски заката',
  'Старые улочки города',
  'Пикник на берегу',
  'Первый снег',
];

const NAMES = [
  'Мария', 'Дмитрий', 'Алексей', 'Анна', 'Сергей',
  'Ольга', 'Иван', 'Наталья', 'Пётр', 'Екатерина',
];

const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const getRandomArrayElement = (items) => items[getRandomInt(0, items.length - 1)];

const createComments = () => {
  const count = getRandomInt(0, 30);
  const comments = [];
  for (let i = 0; i < count; i++) {
    comments.push({
      id: getRandomInt(1, 100000),
      name: getRandomArrayElement(NAMES),
      text: 'Отличный кадр',
    });
  }
  return comments;
};

const createPicture = (id) => ({
  id,
  url: `https://26.objects.htmlacademy.pro/static/photos/${getRandomInt(1, 25)}.jpeg`,
  description: getRandomArrayElement(DESCRIPTIONS),
  likes: getRandomInt(15, 240),
  comments: createComments(),
});

const getData = () => {
  const pictures = [];
  for (let i = 0; i < PICTURES_COUNT; i++) {
    pictures.push(createPicture(i + 1));
  }
  return pictures;
};

export { PICTURES_COUNT, getData };
