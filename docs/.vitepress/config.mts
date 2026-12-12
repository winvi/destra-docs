import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'ru-RU',
  base: '/destra-docs/',
  title: 'Скрипты Destra',
  description: 'Как написать скрипт для Destra на Lua или Jumper. Редактор, API, примеры и диагностика для версий 1.21.11 и 26.3.',
  head: [['link', { rel: 'icon', href: '/destra-docs/destra.svg' }]],
  themeConfig: {
    logo: '/destra.svg',
    nav: [
      { text: 'Руководство', link: '/', activeMatch: '^/(index|editor|code|modules)?(\\.html)?$' },
      { text: 'API', link: '/api', activeMatch: '^/(api|hud|world|assets|motion|config|color|math|limits)' },
      { text: 'Примеры', link: '/examples', activeMatch: '^/examples' }
    ],
    sidebar: [
      { text: 'С чего начать', items: [
        { text: 'Первый скрипт', link: '/' },
        { text: 'Редактор и клавиши', link: '/editor' },
        { text: 'Модули и бинды', link: '/modules' },
        { text: 'Синтаксис', link: '/code' }
      ] },
      { text: 'Справочник API', items: [
        { text: 'Обзор и данные', link: '/api' },
        { text: 'Отрисовка HUD', link: '/hud' },
        { text: 'Отрисовка в мире', link: '/world' },
        { text: 'Графика и шрифты', link: '/assets' },
        { text: 'Анимации и частицы', link: '/motion' },
        { text: 'Настройки ClickGUI', link: '/config' },
        { text: 'Цвет и прозрачность', link: '/color' },
        { text: 'Математика', link: '/math' },
        { text: 'Лимиты', link: '/limits' }
      ] },
      { text: 'Практика', items: [
        { text: 'Готовые примеры', link: '/examples' },
        { text: 'Диагностика', link: '/errors' }
      ] }
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Поиск', buttonAriaLabel: 'Поиск по руководству' },
          modal: {
            displayDetails: 'Показать фрагменты',
            resetButtonTitle: 'Очистить запрос',
            backButtonTitle: 'Назад',
            noResultsText: 'Ничего не найдено',
            footer: { selectText: 'выбрать', navigateText: 'перейти', closeText: 'закрыть' }
          }
        }
      }
    },
    outline: { label: 'На странице', level: 2 },
    docFooter: { prev: 'Назад', next: 'Дальше' },
    sidebarMenuLabel: 'Разделы',
    returnToTopLabel: 'Наверх',
    darkModeSwitchLabel: 'Оформление',
    lightModeSwitchTitle: 'Светлая тема',
    darkModeSwitchTitle: 'Тёмная тема',
    langMenuLabel: 'Язык',
    notFound: {
      title: 'Страница не найдена',
      quote: 'Проверьте ссылку или выберите раздел в меню.',
      linkLabel: 'К первому скрипту',
      linkText: 'К первому скрипту'
    }
  }
})
