export const l = (en, ru) => ({ en, ru });
export const categories = {
  all: l('All work', 'Все работы'), graphic: l('Graphic design', 'Графический дизайн'),
  social: l('Social media', 'Соцсети'), typography: l('Typography', 'Типографика'),
  web: l('Web design', 'Веб-дизайн'), visual: l('Visual concepts', 'Визуальные концепции'),
};
// Add a project here and place its images in public/images. See README.md.
// Permissions are intentionally unconfirmed: this is a local, unpublished portfolio.
export const projects = [
  { slug: 'night-rain', title: l('Night Rain', 'Night Rain'), category: 'graphic', tags: ['graphic', 'visual'], color: '#225dff', ink: '#ffffff', cover: 'night-rain', images: ['night-rain', 'jazz-for-sleep', 'floating-space'], selected: true, brand: 'Spotify', type: 'educational',
    summary: l('A visual rhythm for quieter moments.', 'Визуальный ритм для спокойных моментов.'),
    task: l('Explore a graphic language for a series of music playlist covers.', 'Исследование графического языка для серии музыкальных обложек.'),
    concept: l('Rounded forms turn rain, drifting and rest into a simple visual rhythm. Each cover has its own atmosphere, held together by a shared vocabulary of shapes.', 'Округлые формы превращают дождь, движение и отдых в простой визуальный ритм. У каждой обложки своё настроение, объединённое общим языком геометрии.'),
    design: l('Electric blue and soft pink create a strong contrast. Repetition gives the composition a pulse, while a restrained sans serif leaves the shapes in focus.', 'Яркий синий и мягкий розовый создают контраст. Повторение задаёт ритм композиции, а сдержанный гротеск оставляет геометрию в центре внимания.') },
  { slug: 'good-neighbours', title: l('Good neighbours', 'Добрососедство'), category: 'social', tags: ['social', 'graphic'], color: '#a4ab95', ink: '#171717', cover: 'volunteer-02', images: ['volunteer-02', 'volunteer-01', 'animals-02', 'animals-01', 'arabella-02', 'arabella-01'], selected: true, type: 'concept',
    summary: l('Warm stories. A shared sense of care.', 'Тёплые истории. Общее чувство заботы.'),
    task: l('Develop social media story compositions introducing volunteers and the animals they care for.', 'Разработать композиции сторис о волонтёрах и животных, которым они помогают.'),
    concept: l('People and animals take the lead. Soft green shapes and a warm background make room for their stories, with alternate layouts exploring the same visual language.', 'Главные герои — люди и животные. Зелёные формы и тёплый фон поддерживают их истории. Альтернативные макеты исследуют один визуальный язык.'),
    design: l('Clear headings, rounded photo frames and a green palette bring the series together. The vertical format keeps each story easy to follow.', 'Ясные заголовки, скруглённые фоторамки и зелёная палитра объединяют серию. Вертикальный формат помогает последовательно раскрыть каждую историю.') },
  { slug: 'music-and-talk', title: l('Music + Talk', 'Music + Talk'), category: 'typography', tags: ['typography', 'graphic', 'visual'], color: '#cfef81', ink: '#171717', cover: 'music-talk-03', images: ['music-talk-03', 'music-talk-01', 'music-talk-02', 'music-talk-04'], selected: true, brand: 'Spotify', type: 'educational',
    summary: l('Type that starts a conversation.', 'Типографика, которая начинает разговор.'),
    task: l('Explore how typography can unite music and conversation in a series of promotional graphics.', 'Исследовать, как типографика объединяет музыку и разговор в серии промоматериалов.'),
    concept: l('Words become the main visual element. Tilting, stacking and connecting the title creates a flexible identity across four compositions.', 'Слова становятся главным визуальным элементом. Наклоны, наложения и соединения заголовка создают гибкий образ в четырёх композициях.'),
    design: l('Dark label-like shapes frame light lettering. Acid green, blue, pink and muted brown offer different moods without losing the typographic connection.', 'Тёмные формы-плашки обрамляют светлые буквы. Салатовый, синий, розовый и приглушённый коричневый задают разные настроения, сохраняя связь через типографику.') },
  { slug: 'sale-stories', title: l('SALE / in motion', 'SALE / в движении'), category: 'social', tags: ['social', 'graphic', 'typography'], color: '#c8795e', ink: '#171717', cover: 'sale-01', images: ['sale-01', 'sale-02'], selected: true, type: 'concept',
    summary: l('Big type. Immediate impact.', 'Крупный шрифт. Мгновенный акцент.'),
    task: l('Create two expressive promotional story layouts for sale announcements.', 'Создать два выразительных рекламных макета сторис для анонса распродажи.'),
    concept: l('Repetition, oversized lettering and orbit-like shapes give the still compositions a sense of movement.', 'Повторение, крупные буквы и формы-орбиты придают статичным композициям ощущение движения.'),
    design: l('A black background anchors saturated accents. Discount figures and product cutouts establish the hierarchy.', 'Чёрный фон объединяет насыщенные акценты. Проценты скидки и изображения товаров задают иерархию.') },
  { slug: 'summer-frequency', title: l('Summer frequency', 'Летняя частота'), category: 'visual', tags: ['visual', 'graphic'], color: '#f4f000', ink: '#171717', cover: 'summertime', images: ['summertime', 'disco-dancer', 'we-will-rock-you'], selected: true, brand: 'Spotify', type: 'educational',
    summary: l('Sound translated into colour and shape.', 'Звук на языке цвета и формы.'),
    task: l('Translate the mood of different music themes into geometric cover concepts.', 'Передать настроение разных музыкальных тем через геометрические обложки.'),
    concept: l('Circles, diagonal bands and rotating squares suggest summer, rock and disco without illustrating them literally.', 'Круги, диагональные полосы и повёрнутые квадраты передают настроение лета, рока и диско без буквальных иллюстраций.'),
    design: l('Yellow, red and pink work as confident colour fields. Simple forms and compact titles keep the series recognisable at small sizes.', 'Жёлтый, красный и розовый работают крупными цветовыми пятнами. Простые формы и компактные заголовки сохраняют узнаваемость в небольшом размере.') },
  { slug: 'visual-ecology', title: l('Visual ecology', 'Визуальная экология'), category: 'visual', tags: ['visual', 'graphic'], color: '#a4ab95', ink: '#171717', cover: 'ecology', images: ['ecology'], selected: true, type: 'concept',
    summary: l('A study in green, structure and meaning.', 'Исследование зелёного, структуры и смысла.'),
    task: l('Gather an ecological visual direction into a single research board.', 'Собрать экологическое визуальное направление в единую исследовательскую доску.'),
    concept: l('A visual research board connects references, a palette and typography around an environmental theme.', 'Исследовательская доска объединяет референсы, палитру и типографику вокруг экологической темы.'),
    design: l('Green tones and a modular structure organise the references. Contrast between headings and supporting notes guides the reading order.', 'Зелёные оттенки и модульная структура организуют референсы. Контраст заголовков и пояснений помогает считывать материал.') },
  { slug: 'artist-spotlight', title: l('Artist spotlight', 'В центре — артист'), category: 'graphic', tags: ['graphic', 'social', 'typography'], color: '#d7a8ab', ink: '#171717', cover: 'top-artist', images: ['top-artist', 'year-end', 'promo-14'], brand: 'Spotify', type: 'educational',
    summary: l('Editorial layouts with a musical accent.', 'Редакционные композиции с музыкальным акцентом.'),
    task: l('Explore promotional layouts for artists, playlists and a year-end music selection.', 'Исследовать промокомпозиции для артистов, плейлистов и музыкальных итогов года.'),
    concept: l('Photography and bold editorial typography share the stage. Each layout explores a different balance of image and information.', 'Фотография и выразительная типографика делят внимание. Каждый макет исследует собственный баланс изображения и информации.'),
    design: l('Large titles establish the hierarchy; smaller captions support the photography. The palette changes with the image rather than following a single formula.', 'Крупные заголовки задают иерархию, небольшие подписи поддерживают фотографию. Палитра меняется вместе с изображением.') },
].map(p => ({ tools: [], permissionConfirmed: false, ...p }));

export const spotifyDisclaimer = l('This is an unofficial educational design concept created for portfolio purposes. It is not affiliated with, commissioned by, or endorsed by Spotify. Third-party photographs, logos and trademarks belong to their respective rights holders.', 'Неофициальный учебный дизайн-концепт для портфолио. Проект не связан со Spotify, не создан по заказу компании и не одобрен ею. Сторонние фотографии, логотипы и товарные знаки принадлежат их правообладателям.');
export const socials = { Telegram: 'https://t.me/kdesi_ee', Behance: 'https://www.behance.net/kirillpopov25', Dribbble: 'https://dribbble.com/letter22211', GitHub: 'https://github.com/kirillmotiondesign25-hash' };
