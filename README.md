# Скрипты Destra

[Читать руководство](https://winvi.github.io/destra-docs/) · [Справочник API](https://winvi.github.io/destra-docs/api.html) · [Примеры](https://winvi.github.io/destra-docs/examples.html)

Страницы на русском языке для авторов скриптов Lua и Jumper в Destra 1.21.11 и 26.3.

## Локальный запуск

Установите Node.js 24 и выполните в папке проекта

```sh
npm ci
npm run dev
```

Команда `npm run build` собирает сайт в `docs/.vitepress/dist`. Для проверки готовой сборки запустите `npm run preview`.

## Публикация

Редактируйте Markdown в `docs/`. При обновлении ветки `main` GitHub Actions собирает VitePress и публикует результат на GitHub Pages.
