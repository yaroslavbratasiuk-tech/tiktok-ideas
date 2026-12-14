const fs = require('fs');
const path = require('path');

const ideas = {
  спорт: [
    "Сравнение формы за 30 дней домашних тренировок с залом (честный таймлапс)",
    "ТОП-3 упражнения для осанки, которые можно делать прямо за рабочим столом",
    "Реакция случайных людей на сложный элемент воркаута в парке",
    "Что будет с вашим телом, если делать по 100 приседаний каждый день в течение недели",
    "Разбор популярных мифов о похудении и сушке за 60 секунд"
  ],
  животные: [
    "Забавные моменты из жизни моего питомца под трендовую озвучку",
    "Озвучка мыслей кота/собаки, когда хозяин уходит на работу",
    "Топ-3 неожиданных факта о домашних животных, которые шокируют владельцев",
    "Учим питомца новому крутому трюку за 5 минут в день",
    "Реакция животных на зеркало впервые в жизни"
  ],
  мотивация: [
    "Как перестать откладывать жизнь на понедельник: правило 5 секунд",
    "Мой путь от полного выгорания до первых результатов за месяц",
    "3 привычки, которые полностью изменили моё утро и продуктивность",
    "Что сказать себе в момент, когда хочется всё бросить и сдаться",
    "Почему дисциплина всегда побеждает мимолетную мотивацию"
  ]
};

const args = process.argv.slice(2);
const topicArg = args[0] ? args[0].toLowerCase() : null;

function getRandomElement(arr) {
  const index = Math.floor(Math.random() * arr.length);
  return arr[index];
}

if (topicArg) {
  if (ideas[topicArg]) {
    const randomIdea = getRandomElement(ideas[topicArg]);
    console.log(`\n🎬 Случайная идея для TikTok [Тема: ${topicArg}]:\n-> "${randomIdea}"\n`);
  } else {
    console.log(`\n❌ Тема "${topicArg}" не найдена.`);
    console.log(`Доступные темы: ${Object.keys(ideas).join(', ')}\n`);
  }
} else {
  // Выбираем случайную тему и случайную идею
  const topics = Object.keys(ideas);
  const randomTopic = getRandomElement(topics);
  const randomIdea = getRandomElement(ideas[randomTopic]);
  console.log(`\n🎬 Случайная идея для TikTok [Тема: ${randomTopic}]:\n-> "${randomIdea}"\n`);
}
