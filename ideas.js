const fs = require('fs');
const path = require('path');

const CUSTOM_IDEAS_PATH = path.join(__dirname, 'my-ideas.json');

const defaultIdeas = {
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

function loadCustomIdeas() {
  try {
    if (fs.existsSync(CUSTOM_IDEAS_PATH)) {
      const data = fs.readFileSync(CUSTOM_IDEAS_PATH, 'utf8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Ошибка при чтении пользовательских идей:', err.message);
  }
  return {};
}

function saveCustomIdeas(customIdeas) {
  try {
    fs.writeFileSync(CUSTOM_IDEAS_PATH, JSON.stringify(customIdeas, null, 2), 'utf8');
  } catch (err) {
    console.error('Ошибка при сохранении пользовательских идей:', err.message);
  }
}

function getAllIdeas() {
  const customIdeas = loadCustomIdeas();
  const all = {};

  const topics = new Set([...Object.keys(defaultIdeas), ...Object.keys(customIdeas)]);

  topics.forEach(topic => {
    const defaults = defaultIdeas[topic] || [];
    const customs = customIdeas[topic] || [];
    all[topic] = [...defaults, ...customs];
  });

  return all;
}

function getRandomElement(arr) {
  const index = Math.floor(Math.random() * arr.length);
  return arr[index];
}

const args = process.argv.slice(2);
const command = args[0] ? args[0].toLowerCase() : null;

if (command === 'add') {
  const topic = args[1] ? args[1].toLowerCase() : null;
  const ideaText = args[2];

  if (!topic || !ideaText) {
    console.log('\n❌ Ошибка: Укажите тему и текст идеи.');
    console.log('Использование: node ideas.js add <тема> "текст идеи"\n');
    process.exit(1);
  }

  const customIdeas = loadCustomIdeas();
  if (!customIdeas[topic]) {
    customIdeas[topic] = [];
  }

  customIdeas[topic].push(ideaText);
  saveCustomIdeas(customIdeas);

  console.log(`\n✅ Успешно добавлена новая идея в тему "${topic}":\n-> "${ideaText}"\n`);

} else if (command === 'list') {
  const allIdeas = getAllIdeas();
  console.log('\n📋 Все доступные идеи для TikTok:\n');

  Object.entries(allIdeas).forEach(([topic, ideasList]) => {
    console.log(`[Тема: ${topic}] (${ideasList.length} идей):`);
    ideasList.forEach((idea, index) => {
      console.log(`  ${index + 1}. ${idea}`);
    });
    console.log('');
  });

} else {
  // Генерация случайной идеи (по теме или общая)
  const allIdeas = getAllIdeas();
  const topicArg = command; // Если передан аргумент, это тема

  if (topicArg) {
    if (allIdeas[topicArg]) {
      const randomIdea = getRandomElement(allIdeas[topicArg]);
      console.log(`\n🎬 Случайная идея для TikTok [Тема: ${topicArg}]:\n-> "${randomIdea}"\n`);
    } else {
      console.log(`\n❌ Тема "${topicArg}" не найдена.`);
      console.log(`Доступные темы: ${Object.keys(allIdeas).join(', ')}\n`);
    }
  } else {
    const topics = Object.keys(allIdeas);
    const randomTopic = getRandomElement(topics);
    const randomIdea = getRandomElement(allIdeas[randomTopic]);
    console.log(`\n🎬 Случайная идея для TikTok [Тема: ${randomTopic}]:\n-> "${randomIdea}"\n`);
  }
}
