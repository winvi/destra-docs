# API скриптов

В Destra 2.1.0 для Minecraft 1.21.11 и 26.3 можно рисовать на HUD, вокруг своего персонажа и на видимой цели. Для анимации доступны данные кадра и шейдеры.

## Обработчики кадра {#events}

| Обработчик | Когда вызывается |
| --- | --- |
| [`hud()`](./hud.md) | На кадре игрового интерфейса при наличии игрока и мира. Доступны фигуры, текст, градиенты, изображения и частицы. |
| [`target()`](./world.md#target) | При наличии видимой цели. Линии, кольца и искры следуют за целью от первого и третьего лица. |
| [`world()`](./world.md) | На кадре мира от третьего лица для своего видимого персонажа вне режима наблюдателя. Можно рисовать линии, кольца и искры. |

Все три обработчика вызываются без аргументов. Достаточно одного. Каждый объявленный обработчик должен содержать рисование для своего режима, напрямую или через вспомогательные функции. Клиент вызывает их сам.

## Данные кадра {#inputs}

| Имя | Значение |
| --- | --- |
| `deltaTime` | Время между кадрами в секундах. При 60 FPS это около 0,0167. Для движения на 90 единиц за секунду прибавляйте `90 * deltaTime` к позиции в одном обработчике. |
| `time` | Секунды с момента запуска подсистемы скриптов клиента. Общий таймер продолжает идти, пока модуль выключен. |
| `width` | Ширина интерфейса с учётом масштаба GUI. |
| `height` | Высота интерфейса с учётом масштаба GUI. |
| `fps` | Текущее значение FPS клиента. |
| `health` | Текущее здоровье собственного персонажа в единицах здоровья. |
| `maxHealth` | Максимальное здоровье персонажа. Для доли используйте `health / max(1, maxHealth)`. |
| `accent` | Текущий цвет интерфейса клиента в формате ARGB. |
| `pi` | Число π. Полный оборот равен `2 * pi` радиан. |

## Свой игрок {#player}

В Lua и Jumper поля `clientPlayer` доступны только для чтения. Например, `clientPlayer.x - clientPlayer.prevX` даёт смещение по X с предыдущего тика. Для имени используйте `text(20, 20, 10, accent, clientPlayer.name)`. Имя учитывает режим стримера.

| Данные | Поля после `clientPlayer.` |
| --- | --- |
| Позиция | `x`, `y`, `z`, `prevX`, `prevY`, `prevZ` |
| Скорость | `velocityX`, `velocityY`, `velocityZ`, `speed` (длина вектора), `bps` (блоки в секунду). Компоненты также доступны как `velocity.x`, `velocity.y`, `velocity.z`. |
| Поворот и размер | `yaw`, `pitch`, `prevYaw`, `prevPitch`, `headYaw`, `bodyYaw`, `eyeHeight`, `width`, `height` |
| Показатели | `health`, `maxHealth`, `absorption`, `armor`, `food`, `saturation`, `air`, `maxAir`, `hurtTime`, `age`, `fallDistance`, `experienceLevel`, `experienceProgress`, `attackCooldown`, `name` |
| Условия | `onGround`, `sprinting`, `sneaking`, `swimming`, `inWater`, `underwater`, `flying`, `gliding`, `usingItem`, `onFire`, `invisible`, `alive`, `spectator`, `creative`, `riding` |

Скрипт не получает объект Java или доступ к `serverPlayer`. Для сохранения данных между кадрами используйте [глобальные переменные](./code.md#memory).

## Все функции {#methods}

| Раздел | Команды |
| --- | --- |
| [HUD](./hud.md) | [`rect`](./hud.md#rect)  [`border`](./hud.md#border)  [`circle`](./hud.md#circle)  [`text`](./hud.md#text)  [`hudPart`, `measure`, `blurRect`, `glowBorder`](./hud.md#panels) |
| [Фигуры 2D](./hud.md#shapes) | `line`, `ring`, `ellipse`, `elipse`, `arc`, `triangle` |
| [Шейдеры](./assets.md#shader) | `shader` рисует анимированное свечение, волны, плазму или сияние. |
| [Преобразования](./hud.md#transform) | `pushMatrix`, `popMatrix`, `identity`, `translate`, `scale`, `rotate`, `rotateAxis`, `quaternion`, `matrix` |
| [Мир](./world.md) | [`line`](./world.md#line)  [`ring`](./world.md#ring) |
| [Графика и шрифты](./assets.md) | [`gradient`](./assets.md#gradient)  [`conic`](./assets.md#conic)  [`image`](./assets.md#image)  [`svg`](./assets.md#svg)  [`fontText`](./assets.md#fontText) |
| [Анимации и частицы](./motion.md) | [`progress`](./motion.md#progress)  [`oscillate`](./motion.md#oscillate)  [`ease`](./motion.md#ease)  [`bezier`](./motion.md#bezier)  [`animate`](./motion.md#animate)  [`particles`](./motion.md#particles)  [`sparks`](./motion.md#sparks)  [`emit2D`, `emit3D`](./motion.md#emit) |
| [Настройки ClickGUI](./config.md) | [`slider`](./config.md#slider)  [`toggle`](./config.md#toggle)  [`tint`](./config.md#tint)  [`mode`](./config.md#mode) |
| [Цвет](./color.md) | [`rgb`](./color.md#rgb)  [`rgba`](./color.md#rgba)  [`alpha`](./color.md#alpha) |
| [Математика](./math.md) | [`sin`](./math.md#sin)  [`cos`](./math.md#cos)  [`abs`](./math.md#abs)  [`sqrt`](./math.md#sqrt)  [`floor`](./math.md#floor)  [`ceil`](./math.md#ceil)  [`min`](./math.md#min)  [`max`](./math.md#max)  [`clamp`](./math.md#clamp)  [`lerp`](./math.md#lerp) |

## Границы API {#scope}

API предназначен для визуальных эффектов. Скрипт может читать поля [одной видимой цели](./world.md#target). Ему недоступны список игроков, инвентарь, управление, чат, сеть, произвольные файлы и вызовы Java. Разрешены только изображения из папки ресурсов и встроенные картинки. Нет обработчиков тиков и клавиатуры или доступа к настройкам других модулей. Бинды назначаются в клиенте.

Перечень допустимых конструкций есть в разделе [Синтаксис](./code.md). Максимальные размеры и стоимость команд — в разделе [Лимиты](./limits.md).
