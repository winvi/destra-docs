# Отрисовка в мире

Функция `world()` рисует вокруг своего персонажа, а [`target()`](./world.md#target) следует за целью под прицелом. Координаты задаются в блоках относительно ног.

## Положение и камера {#camera}

Для `world()` переключите камеру на вид от третьего лица. Нулевая точка находится у ног персонажа, ось Y направлена вверх. Оси X и Z совпадают с осями мира. В первом лице, при невидимости и в режиме наблюдателя клиент пропускает этот обработчик.

::: tip Совет
Проверка глубины включена всегда. Если между камерой и эффектом находится непрозрачный блок, он закроет часть эффекта.
:::

## Эффект на цели {#target}

Выберите **Tools → Эффект на цели** и нажмите <kbd>Ctrl + Enter</kbd>. Закройте редактор и наведите прицел на видимого игрока или моба. Кольцо появится у ног, а [шейдер](./assets.md#shader) в центре цели. В настройках созданного модуля можно менять шейдер, размер, скорость, частоту и второй цвет во время работы.

Клиент вызывает `target()` от первого и третьего лица. Точка `(0, 0, 0)` находится у ног цели. После отвода прицела эффект сохраняется до двух секунд. Цель сбрасывается, если она скрылась за стеной, стала невидимой, перешла в режим наблюдателя или погибла.

В обработчиках доступны поля только для чтения. Без цели `target.present` и `target.onScreen` равны `false`, числа равны нулю.

| Поля | Значение |
| --- | --- |
| `target.present` | Есть цель, в том числе за краем экрана. |
| `target.onScreen` | Центр цели попадает в область HUD. Проверяйте перед рисованием в `hud()`. |
| `target.screenX`, `target.screenY` | Центр цели на HUD. За краем экрана обе координаты равны нулю. |
| `target.x`, `target.y`, `target.z` | Координаты ног в мире с учётом движения между тиками. |
| `target.width`, `target.height`, `target.distance` | Ширина, высота и расстояние до цели в блоках. |
| `target.health`, `target.maxHealth`, `target.hurtTime` | Здоровье, максимум здоровья и оставшееся время анимации получения урона в тиках. |

::: code-group

```lua [Lua]
function target()
    local radius = target.width * 0.7 + 0.08
    local h = 0.08 + 0.14 * oscillate(1.6)
    ring(0, h, 0, radius, 2, accent)
end

function hud()
    if target.onScreen then
        local size = slider("Размер", 72, 32, 180, 2)
        local speed = slider("Скорость", 1, 0, 4, 0.1)
        local style = mode("Шейдер", "Aura", "Ripple", "Plasma", "Aurora")
        local freq = slider("Частота", 4, 1, 12, 0.5)
        local shade = tint("Второй цвет", 0xFF8C6EFF)
        local x = target.screenX - size / 2
        local y = target.screenY - size / 2
        shader(x, y, size, size, time * speed, freq, accent, shade, style)
    end
end
```

```java [Jumper]
void target() {
    dyn radius = target.width * 0.7 + 0.08;
    dyn h = 0.08 + 0.14 * oscillate(1.6);
    ring(0, h, 0, radius, 2, accent);
}

void hud() {
    if (target.onScreen) {
        dyn size = slider("Размер", 72, 32, 180, 2);
        dyn speed = slider("Скорость", 1, 0, 4, 0.1);
        dyn style = mode("Шейдер", "Aura", "Ripple", "Plasma", "Aurora");
        dyn freq = slider("Частота", 4, 1, 12, 0.5);
        dyn shade = tint("Второй цвет", 0xFF8C6EFF);
        dyn x = target.screenX - size / 2.0;
        dyn y = target.screenY - size / 2.0;
        shader(x, y, size, size, time * speed, freq, accent, shade, style);
    }
}
```

:::

## `line` {#line}

`line(x, y, z, x2, y2, z2, width, color)`

Соединяет две точки. Координаты X и Z обеих точек ограничиваются диапазоном от −1,5 до 1,5, а Y — от 0 до 2,8. Для высоких целей верхняя граница Y увеличивается до `target.height + 1`. Толщина `width` для линий и колец лежит в диапазоне от 1 до 4 с округлением до шага 0,5.

## `ring` {#ring}

`ring(x, y, z, radius, width, color)`

Рисует горизонтальное кольцо из 32 отрезков. Первые три параметра задают центр с теми же ограничениями, что у `line`. Радиус ограничен диапазоном 0,01–1,5 блока.

Для эффекта разлетающихся искр вокруг игрока используйте [`sparks`](./motion.md#sparks).

## Кольцо и луч {#example}

Вращайте луч в плоскости кольца. Ускорить движение можно, увеличив множитель у `time`.

::: code-group

```lua [Lua]
function world()
    local a = time * 2
    local x = cos(a) * 0.7
    local z = sin(a) * 0.7
    ring(0, 0.15, 0, 0.7, 2, alpha(accent, 160))
    line(0, 0.15, 0, x, 0.15, z, 3, accent)
end
```

```java [Jumper]
void world() {
    dyn a = time * 2;
    dyn x = cos(a) * 0.7;
    dyn z = sin(a) * 0.7;
    ring(0, 0.15, 0, 0.7, 2, alpha(accent, 160));
    line(0, 0.15, 0, x, 0.15, z, 3, accent);
}
```

:::
