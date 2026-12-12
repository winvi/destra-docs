# Готовые примеры

Каждый фрагмент можно целиком вставить в пустую вкладку. Переключатель над кодом меняет язык всех примеров.

## Полоса здоровья {#hp}

Ширина заливки зависит от доли текущего здоровья. Чтобы сделать полоску длиннее, замените 120 в обоих вызовах `rect`.

::: code-group

```lua [Lua]
function hud()
    local t = clamp(health / max(1, maxHealth), 0, 1)
    rect(16, 16, 120, 6, 3, rgba(20, 20, 24, 200))
    rect(16, 16, 120 * t, 6, 3, accent)
end
```

```java [Jumper]
void hud() {
    dyn t = clamp(health / max(1, maxHealth), 0, 1);
    rect(16, 16, 120, 6, 3, rgba(20, 20, 24, 200));
    rect(16, 16, 120 * t, 6, 3, accent);
}
```

:::

## Световая волна {#wave}

Каждая из 27 полос меняет высоту в своей фазе. Переменная `fade` уменьшает высоту и непрозрачность крайних полос.

::: code-group

```lua [Lua]
function hud()
    for i = 0, 26 do
        local x = width / 2 + (i - 13) * 4
        local wave = sin(i * 0.45 - time * 3) + cos(i * 0.27 + time * 2)
        local bar = 3 + abs(wave) * 6
        local fade = 1 - abs(i - 13) / 16
        rect(x - 1, 18 - bar * fade / 2, 2, bar * fade, 1,
            alpha(accent, 240 * fade))
    end
end
```

```java [Jumper]
void hud() {
    for (int i = 0; i < 27; i++) {
        dyn x = width / 2.0 + (i - 13) * 4;
        dyn wave = sin(i * 0.45 - time * 3) + cos(i * 0.27 + time * 2);
        dyn bar = 3 + abs(wave) * 6;
        dyn fade = 1 - abs(i - 13) / 16.0;
        rect(x - 1, 18 - bar * fade / 2, 2, bar * fade, 1,
            alpha(accent, 240 * fade));
    }
}
```

:::

## Орбита {#orbit}

Три следа состоят из 16 отрезков каждый. Попробуйте поменять `1.6` у `time` для изменения скорости. Переключитесь на вид от третьего лица.

::: code-group

```lua [Lua]
function world()
    for i = 1, 3 do
        for j = 0, 15 do
            local a = time * 1.6 + i * pi * 2 / 3 - j * 0.065
            local b = a - 0.068
            local y = 1 + sin(a * 2) * 0.38
            local h = 1 + sin(b * 2) * 0.38
            line(cos(a) * 0.83, y, sin(a) * 0.83,
                 cos(b) * 0.83, h, sin(b) * 0.83,
                 3.5 - j * 0.16, alpha(accent, 245 - j * 15))
        end
    end
end
```

```java [Jumper]
void world() {
    for (int i = 1; i <= 3; i++) {
        for (int j = 0; j < 16; j++) {
            dyn a = time * 1.6 + i * pi * 2 / 3 - j * 0.065;
            dyn b = a - 0.068;
            dyn y = 1 + sin(a * 2) * 0.38;
            dyn h = 1 + sin(b * 2) * 0.38;
            line(cos(a) * 0.83, y, sin(a) * 0.83,
                 cos(b) * 0.83, h, sin(b) * 0.83,
                 3.5 - j * 0.16, alpha(accent, 245 - j * 15));
        }
    }
}
```

:::

## HUD и мир вместе {#both}

Точка на экране и кольцо вокруг персонажа пульсируют синхронно. В первом лице останется только точка.

::: code-group

```lua [Lua]
function hud()
    circle(18, 18, 4 + sin(time * 3), accent)
end

function world()
    local r = 0.55 + 0.1 * sin(time * 3)
    ring(0, 0.1, 0, r, 2, accent)
end
```

```java [Jumper]
void hud() {
    circle(18, 18, 4 + sin(time * 3), accent);
}

void world() {
    dyn r = 0.55 + 0.1 * sin(time * 3);
    ring(0, 0.1, 0, r, 2, accent);
}
```

:::
