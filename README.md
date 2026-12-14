# Theme Editor

Theme Editor — универсальный веб-редактор цветовых тем интерфейса и подсветки кода. Изменения сразу видны в предпросмотре чата, настроек, терминала и кода.

Сейчас редактор импортирует и экспортирует темы в формате T3 Code JSON v1. [Открыть редактор](https://snipjest.github.io/Theme-Editor/)

## Как редактировать тему

1. Выберите тему в меню **Темы** или откройте **Импорт темы**. В диалоге импорта можно выбрать встроенный пресет, перетащить JSON-файл или вставить JSON текстом.
2. Найдите нужный цвет в списке токенов или нажмите **Выбрать цвет на экране** и щёлкните по элементу в предпросмотре. Исходный цвет можно восстановить для отдельного токена или для всей темы.
3. Нажмите **Копировать JSON** или **Скачать JSON**, чтобы сохранить изменения и импортировать тему в T3 Code.

Браузер запоминает список тем и последнюю открытую тему. Чтобы сохранить правки перед перезагрузкой страницы или сменой темы, экспортируйте JSON.

## Локальный запуск

Понадобятся Node.js 22.12 или новее в ветке 22 и npm. Установите зависимости и запустите Vite из корня проекта.

```sh
npm ci
npm run dev
```

По умолчанию редактор доступен по адресу [http://localhost:5173/](http://localhost:5173/).

## Темы

В папке `themes/` находятся два встроенных пресета.

- [Eva Dark Custom](themes/eva-dark-custom.json) — тема, которую редактор загружает при запуске.
- [Eva Dark Custom — Graphite](themes/eva-dark-custom-graphite.json) — второй встроенный пресет.

## Сборка

```sh
npm run build
npm run preview
```

Vite сохраняет сборку в `dist/`. Локальный предпросмотр по умолчанию доступен по адресу [http://localhost:4173/Theme-Editor/](http://localhost:4173/Theme-Editor/).

## Публикация на GitHub Pages

В репозитории `snipjest/Theme-Editor` откройте **Settings → Pages** и выберите **GitHub Actions** в поле **Source**. [Документация GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

После отправки изменений в `main` workflow **Deploy to GitHub Pages** выполняет `npm ci`, `npm run build` и публикует `dist/`. Для ручной публикации откройте этот workflow на вкладке **Actions**, нажмите **Run workflow** и выберите `main`. [Конфигурация workflow](.github/workflows/deploy.yml)

Адрес сайта — [snipjest.github.io/Theme-Editor/](https://snipjest.github.io/Theme-Editor/). Базовый путь сборки `/Theme-Editor/` совпадает с именем репозитория с учётом регистра.
