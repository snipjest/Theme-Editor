# Theme Editor

Редактор тем T3 Code на Vue. Изменения цветов видны сразу в предпросмотре чата, настроек, терминала и подсветки кода.

## Локальный запуск

Понадобятся Node.js 22.12 или новее в ветке 22 и npm. Установите зависимости и запустите Vite из корня проекта.

```sh
npm ci
npm run dev
```

По умолчанию редактор доступен по адресу [http://localhost:5173/](http://localhost:5173/).

## Темы

В папке `themes/` находятся два встроенных пресета в формате T3 Code JSON v1.

- [Eva Dark Custom](themes/eva-dark-custom.json) — тема, которую редактор загружает при запуске.
- [Eva Dark Custom — Graphite](themes/eva-dark-custom-graphite.json) — второй встроенный пресет.

Кнопка **Темы** открывает список встроенных и импортированных тем. Из списка можно открыть или удалить любую тему. Браузер запоминает список и последнюю открытую тему.

В диалоге импорта можно добавить встроенную тему заново, перетащить JSON-файл или вставить JSON текстом. После редактирования скопируйте или скачайте JSON для импорта в T3 Code. Правки цветов хранятся до перезагрузки страницы или смены темы.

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
