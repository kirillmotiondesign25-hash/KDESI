# KDESI — Interactive Creative Portfolio

Локальный многостраничный сайт-портфолио Кирилла. Vite, HTML, CSS, JavaScript ES Modules, GSAP и ScrollTrigger. Без сервера, платных API и внешних шрифтов.

## Запуск

Требуется современная версия Node.js (22.12+ или 24+).

```powershell
npm.cmd ci
npm.cmd run dev
```

Откройте адрес, который напечатает Vite (обычно `http://127.0.0.1:5173`). На macOS/Linux можно использовать `npm` вместо `npm.cmd`. HTML генерируется автоматически перед запуском и сборкой. Не открывайте `index.html` через `file://`: модулям нужен HTTP-сервер.

```powershell
npm.cmd run build
npm.cmd run preview
npm.cmd test
```

Готовый статический сайт находится в `dist/`. При локальной работе не требуется подключение к Telegram, Behance или другим сервисам. Ссылки открываются только по нажатию.

## Что реализовано

- Главная, портфолио, услуги, обо мне, контакты, собственная 404 и семь страниц проектов — всего 13 отдельных HTML-документов.
- Русский и английский интерфейс. Выбор сохраняется в `localStorage`, язык можно передать как `?lang=ru` или `?lang=en`.
- Mouse parallax с инерцией, ограничением смещения и возвратом, magnetic buttons, раскрытие текста и изображений.
- ScrollTrigger showcase из четырёх проектов: pin, scrub, синхронная смена текста, графики и фонового цвета; ссылка пропускает закреплённую секцию.
- Пространственные трансформации галереи. На мобильных — обычный вертикальный поток.
- Cursor image trail в отдельной области: постоянный пул из восьми изображений, ограничение частоты и расстояния.
- Фильтры с плавным перестроением. Веб-раздел пока без работ: вместо пустых карточек показано приглашение обсудить сайт.
- Галерея на native `<dialog>`: Escape, предыдущая/следующая, клавиши влево/вправо, возвращение фокуса.
- Форма готовит текст для самостоятельной отправки в Telegram. Данные никуда автоматически не передаются. Есть копирование и ручной fallback.
- Доступное мобильное меню, видимый фокус, skip-link, `prefers-reduced-motion`, статический HTML при отключённом JavaScript. Анимации загружаются отдельным модулем; их сбой не блокирует контент.
- Локальный Manrope с кириллицей; WebP в трёх размерах, lazy loading, `srcset`, отдельные title/description, Open Graph, favicon и robots.txt.

## Структура

```text
src/
  data/projects.js      # проекты, категории, дисклеймер
  data/contacts.js      # контактные ссылки и Fiverr
  data/services.js      # услуги, цены, этапы
  data/images.json      # размеры и происхождение оригиналов
  templates.js          # HTML всех страниц и оба языка
  styles.css            # дизайн-система и адаптивные стили
  main.js               # запуск модулей и lifecycle
  modules/
    language.js
    navigation.js
    animations.js
    filters.js
    gallery.js
    contact.js
scripts/
  assets.mjs            # подготовка оригинальных изображений
  generate.mjs          # статическая генерация HTML
  build.mjs             # сборка, метаданные и sitemap
  test.mjs              # проверка данных, HTML и изображений
  qa.mjs                # браузерная проверка Chrome / Playwright
  check-publication.mjs # проверка разрешений перед публикацией
public/
  images/               # 22 оригинальных изображения, 3 размера каждого
  favicon.svg
  og-image.png
  robots.txt
```

Редактируйте `src/`, а не сгенерированные корневые HTML и `dist/`. Цвета, шрифт, отступы и базовый easing находятся в `:root` в `styles.css`. Обе версии встроены в HTML. Язык выбирается при разборе документа. Изображения с английскими надписями являются оригинальными работами и при смене интерфейса не изменяются.

## Материалы и точность описаний

Исходники найдены в `C:\Programs\Google`: 23 JPG, из них один точный повтор. Для сайта подготовлены 22 изображения, без замены случайными картинками. Оригиналы не изменены. В `images.json` сохранены исходные имена.

Серии сгруппированы в Night Rain, Добрососедство, Music + Talk, SALE / in motion, Summer frequency, Visual ecology и Artist spotlight. Описания сформулированы по видимому содержанию: это визуальный разбор, а не документированный клиентский бриф. Результаты, отзывы, даты, коммерческий опыт и показатели не придуманы. Все работы представлены как концептуальные или учебные. Подтверждения фактических инструментов каждого кейса нет — добавляйте только проверенные сведения.

Аватарка, обложка KDESI и PDF-брошюра в предоставленной папке отсутствовали. Вместо портрета используется типографическая композиция бренда; ссылка на несуществующий PDF не выводится. Если брошюра появится, положите её в `public/` и добавьте ссылку в `templates.js`.

Для Spotify добавлен дисклеймер о неофициальном учебном характере. Разрешение на публичный показ материалов курса не предоставлено: `permissionConfirmed` для проектов равно `false`. Перед публикацией проверьте права на фотографии, материалы курса и логотипы; установите этот флаг только для разрешённых работ или уберите остальные проекты из каталога.

Четыре YouTube-референса из задания были недоступны для просмотра. Анимации реализованы по подробным текстовым описаниям задания; просмотр видео не заявляется.

## Как добавить проект

1. Подготовьте WebP в вариантах `name-480.webp`, `name-960.webp`, `name-1600.webp`, без кадрирования оригинала. Сохраните в `public/images/`.
2. Добавьте запись в `src/data/images.json` с оригинальной шириной, высотой и исходным именем.
3. Скопируйте объект из `src/data/projects.js`. Укажите уникальный `slug`, `title`, `summary`, `task`, `concept`, `design` на EN/RU; `category`, массив `tags`, `cover`, `images`, `color`, `ink`, тип `concept` или `educational`. `brand: 'Spotify'` включает дисклеймер.
4. Поле `selected: true` включает работу в подборку. Первые четыре выбранные работы идут в scroll showcase, следующие две — в обычную галерею. Новые категории можно добавить в `categories`.
5. При наличии подтверждённых сведений добавьте `tools: ['Figma', ...]`. Не выдавайте предположения об инструментах за факты.
6. Запустите `npm.cmd run build` и `npm.cmd test`. Страница и ссылки создадутся автоматически.

Для повторной подготовки текущих исходников:

```powershell
node scripts/assets.mjs 'C:\Programs\Google'
```

## Проверки

`npm.cmd test` проверяет существование всех изображений, целостность записей, оба языка, заголовки и статический контент. Для полной браузерной проверки запустите dev-сервер и во втором терминале:

```powershell
node scripts/qa.mjs
```

По умолчанию используется установленный Chrome: `C:/Program Files/Google/Chrome/Application/chrome.exe`. При другом расположении измените `executablePath` в скрипте. Скрипт проверяет все страницы в обеих языковых версиях на ширинах 320, 375, 390, 430, 768, 1024, 1440, 1920; фильтры, форму, lightbox, мобильное меню, сохранение языка, отключение анимаций и отсутствие JS. Результаты и скриншоты сохраняются в `.qa/` (исключена из Git).

Это проверки Chromium. Отдельные Safari/Firefox и измерение стабильных 60 FPS на физических устройствах не заявляются.

## Публикация на GitHub Pages

Репозиторий [kirillmotiondesign25-hash/KDESI](https://github.com/kirillmotiondesign25-hash/KDESI) подключён в GitHub Desktop. Сайт открывается по адресу [kirillmotiondesign25-hash.github.io/KDESI/](https://kirillmotiondesign25-hash.github.io/KDESI/). Имя папки в URL чувствительно к регистру.

1. В [Settings → Pages](https://github.com/kirillmotiondesign25-hash/KDESI/settings/pages) выберите **Build and deployment → Source → GitHub Actions**. Публикация корня ветки отдаёт исходники Vite. Для этого проекта нужен результат сборки.
2. В GitHub Desktop откройте KDESI, ветку main. Проверьте Changes, в том числе новый src/data/contacts.js и .github/workflows/pages.yml. Сохраните изменения через **Commit to main**, затем **Push origin**.
3. Откройте [Actions → Publish KDESI](https://github.com/kirillmotiondesign25-hash/KDESI/actions/workflows/pages.yml). После успешных build и deploy проверьте сайт. Если вы поменяли источник Pages уже после push, запустите Run workflow для main.
4. При следующих push в main сборка и публикация выполняются автоматически. Для повторной публикации без коммита есть Run workflow.

Workflow получает адрес через actions/configure-pages, задаёт SITE_URL, запускает npm ci, npm run build и npm test. На Pages отправляется **содержимое dist/** с index.html, 404.html, projects/, assets/, images/ и метаданными. Каталоги dist и node_modules исключены из Git. Вручную переносить файлы в корень или создавать gh-pages не нужно.

В проекте 13 HTML-страниц без клиентского роутера. Vite использует относительный base. Для 404 сборка берёт путь из SITE_URL, чтобы стили, ссылки и скрипты работали на любой глубине. SITE_URL также задаёт canonical, Open Graph и sitemap. Обычная локальная сборка без SITE_URL рассчитана на корень сайта.

### Проверка по пути опубликованного сайта в PowerShell

```powershell
Set-Location 'C:\Users\Kirill\Documents\GitHub\KDESI'
npm.cmd ci
$env:SITE_URL = 'https://kirillmotiondesign25-hash.github.io/KDESI'
npm.cmd run build
npm.cmd test
npm.cmd run preview -- --base /KDESI/ --port 4173 --strictPort
```

Откройте http://127.0.0.1:4173/KDESI/ и http://127.0.0.1:4173/KDESI/missing/deep/page для проверки 404. Во втором терминале из той же папки выполните

```powershell
$env:QA_URL = 'http://127.0.0.1:4173/KDESI'
npm.cmd run qa
```

Вместо кнопок GitHub Desktop можно использовать Git после проверки изменений в выбранной ветке main.

```powershell
git status --short
git add -- .github/workflows/pages.yml README.md package.json vite.config.js scripts src projects *.html
git diff --cached --stat
git commit -m "Build and deploy KDESI with Vite and fix stylesheet loading"
git push origin main
```

### Контактные ссылки

Отредактируйте src/data/contacts.js и пересоберите сайт. Пока поле Fiverr пустое, кнопка не выводится. Для включения укажите полный HTTPS-адрес публичного профиля с именем пользователя. Адрес личного кабинета не принимается.

Перед публичным показом учебных материалов убедитесь, что у вас есть разрешение. Команда node scripts/check-publication.mjs показывает неподтверждённые записи отдельно от технических проверок сборки. CI не меняет их статус и не проверяет права на материалы.

[Документация Vite для GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages) · [Собственная 404 на GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site) · [Лицензии](THIRD_PARTY_NOTICES.md)
