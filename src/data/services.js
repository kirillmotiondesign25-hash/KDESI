import { l } from './projects.js';
export const services = [
  { id: 'graphic', name: l('Graphic design', 'Графический дизайн'), description: l('Visuals that make your message clear — and memorable.', 'Визуальные материалы, которые делают ваше сообщение ясным и запоминающимся.'), items: [[l('Story design', 'Дизайн сторис'), '500 ₽'], [l('Advertising banner', 'Рекламный баннер'), '700 ₽'], [l('Price list', 'Прайс-лист'), '1 500–3 000 ₽'], [l('Digital menu', 'Электронное меню'), '3 000–5 000 ₽']] },
  { id: 'social', name: l('Social media design', 'Дизайн для соцсетей'), description: l('A consistent visual voice, from the first post to the next story.', 'Единый визуальный язык — от первого поста до следующей сторис.'), items: [[l('Social media package', 'Пакет для соцсетей'), '3 000 ₽']] },
  { id: 'web', name: l('Web design', 'Веб-дизайн'), description: l('Thoughtful layouts with a clear structure and a distinct personality.', 'Продуманные макеты с понятной структурой и собственным характером.'), items: [[l('Landing page design', 'Дизайн лендинга'), '4 000–7 000 ₽']] },
  { id: 'frontend', name: l('Frontend development', 'Frontend-разработка'), description: l('Responsive websites that bring the design to life.', 'Адаптивные сайты, которые оживляют дизайн.'), items: [[l('Landing page design + development', 'Лендинг с вёрсткой'), '10 000–15 000 ₽']] },
  { id: 'motion', name: l('Motion design', 'Моушн-дизайн'), description: l('Short animations that add rhythm to your visual story.', 'Короткие анимации, которые добавляют ритм вашей визуальной истории.'), items: [[l('Short animated video', 'Короткий ролик с анимацией'), '2 000–4 000 ₽']] },
];
export const process = [
  [l('A good conversation', 'Начнём с разговора'), l('We discuss your idea, audience and the materials you need.', 'Обсуждаем идею, аудиторию и необходимые материалы.')],
  [l('A shared direction', 'Найдём направление'), l('We agree on the visual concept, scope, price and timeline.', 'Согласовываем визуальную концепцию, объём, стоимость и сроки.')],
  [l('Design, then refine', 'Создадим и уточним'), l('I develop the design and make the agreed revisions.', 'Разрабатываю дизайн и вношу согласованные правки.')],
  [l('Ready for the world', 'Передадим результат'), l('You receive the finished materials in the agreed formats.', 'Вы получаете готовые материалы в согласованных форматах.')],
];
