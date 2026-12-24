# Basna Dark — Graphite для Claude Code

Тема **Basna Dark Graphite CLI** для интерфейса Claude Code. В основе — [тема T3 Code](../t3-code/basna-dark-graphite.json), база `dark-ansi` и тёплый акцент `#ff9070`.

Файл темы: [`basna-dark-graphite-cli.json`](basna-dark-graphite-cli.json). Имя и идентификатор темы сохранены для совместимости с существующими настройками.

Самостоятельные [схемы терминалов](../terminal/README.md) хранятся отдельно и работают без Claude Code.

## Установка и выбор темы Claude Code

Для установки или обновления из корня репозитория:

```sh
mkdir -p ~/.claude/themes
cp themes/claude-code/basna-dark-graphite-cli.json ~/.claude/themes/basna-dark-graphite-cli.json
shasum -a 256 themes/claude-code/basna-dark-graphite-cli.json ~/.claude/themes/basna-dark-graphite-cli.json
```

Обе копии должны совпадать по SHA-256. Каноничной считается копия в репозитории: при правках меняйте её и синхронизируйте установленную. Claude Code следит за папкой `~/.claude/themes/` и подхватывает изменения.

1. Запустите Claude Code и выполните `/theme`.
2. Выберите **Basna Dark Graphite CLI** — выбор сохранится как `custom:basna-dark-graphite-cli`.
3. Если пункт не появился, выполните `/reload-plugins` или начните новую сессию.

Если у вас есть отдельная тема `~/.claude/themes/basna-dark-graphite.json` («Basna Dark Graphite»), установка её не затрагивает.

## Ограничение: терминал и ANSI

Claude Code управляет только собственным TUI. Фон окна терминала, курсор, выделение и 16 ANSI-цветов задаёт эмулятор терминала, поэтому JSON-тема Claude Code их не меняет. Для согласованного оформления установите [схему своего терминала](../terminal/README.md). Её установка необязательна для работы темы Claude Code.

## Маппинг токенов темы Claude Code

Тема **Basna Dark Graphite CLI** использует базу `dark-ansi` и 63 ключа `overrides`.

| Токены | Цвет | Источник |
| --- | --- | --- |
| `claude`, `suggestion`, `fastMode`, `rate_limit_fill`, `briefLabelClaude` | `#ff9070` | тёплый акцент |
| `claudeShimmer`, `fastModeShimmer` | `#ffb39b` | осветлённый акцент |
| `text`, `briefLabelYou` | `#d0d0d0` | UI `text` / syntax `variable` |
| `inverseText` | `#1d1f25` | UI `terminalBackground` |
| `inactive`, `inactiveShimmer` | `#757780` | приглушённый цвет |
| `subtle`, `rate_limit_empty` | `#303339` | UI `border` |
| `permission`, `merged`, `planMode`, `effortUltra` | `#ff9070` | тёплый акцент |
| `permissionShimmer` | `#ffb39b` | осветлённый акцент |
| `remember`, `ide` | `#ffb36b` | тёплый оттенок |
| `success`, `autoAccept` | `#98c379` | syntax `string` |
| `error` | `#e06c75` | syntax `tag`/`variable.member` |
| `warning` | `#e4bf7f` | syntax `emphasis.strong` |
| `warningShimmer` | `#dcc69f` | производный |
| `promptBorder` | `#3a3f4f` | UI `sidebarControlSurface`/`sidebarRowSelected` |
| `promptBorderShimmer` | `#767983` | производный |
| `bashBorder`, `orange_FOR_SUBAGENTS_ONLY`, `rainbow_orange` | `#ffae70` | syntax `number`/`variable.parameter` |
| `rainbow_orange_shimmer` | `#f1b88d` | производный |
| `diffAdded` | `#323c31` | производный тёмно-зелёный |
| `diffRemoved` | `#38242a` | производный тёмно-красный |
| `diffAddedDimmed` | `#272d29` | производный |
| `diffRemovedDimmed` | `#2c1e23` | производный |
| `diffAddedWord` | `#3e4c38` | производный (отклонение от плана, см. ниже) |
| `diffRemovedWord` | `#3c2226` | производный (отклонение от плана, см. ниже) |
| `bashMessageBackgroundColor`, `memoryBackgroundColor` | `#23242a` | UI `surfaceOverlay` |
| `userMessageBackground` | `#333744` | фон сообщения |
| `userMessageBackgroundHover` | `#3b4050` | фон сообщения при наведении |
| `selectionBg` | `#8a4426` | выделение в Claude Code |
| `composerSidebarBackground` | `#1d1f25` | UI `canvas` |
| `red_FOR_SUBAGENTS_ONLY`, `rainbow_red` | `#e06c75` | syntax `tag` |
| `rainbow_red_shimmer` | `#db8a90` | производный |
| `blue_FOR_SUBAGENTS_ONLY`, `rainbow_blue` | `#ff9070` | тёплый акцент |
| `rainbow_blue_shimmer` | `#ffb39b` | осветлённый акцент |
| `green_FOR_SUBAGENTS_ONLY`, `rainbow_green` | `#98c379` | syntax `string` |
| `rainbow_green_shimmer` | `#a9c793` | производный |
| `yellow_FOR_SUBAGENTS_ONLY`, `rainbow_yellow` | `#e4bf7f` | syntax `emphasis.strong` |
| `rainbow_yellow_shimmer` | `#dec497` | производный |
| `purple_FOR_SUBAGENTS_ONLY` | `#ff9070` | тёплый акцент |
| `rainbow_indigo` | `#ffa37a` | тёплый оттенок |
| `rainbow_indigo_shimmer` | `#ffbe9c` | производный |
| `pink_FOR_SUBAGENTS_ONLY` | `#ff6ab3` | syntax `property.custom` |
| `cyan_FOR_SUBAGENTS_ONLY` | `#ffb36b` | тёплый оттенок |
| `rainbow_violet` | `#ff7a59` | тёплый оттенок |
| `rainbow_violet_shimmer` | `#ffb09a` | производный |

Цвета интерфейса из темы T3 в sRGB HEX: canvas `#1d1f25`, surfaceOverlay `#23242a`, muted `#2e3136`, border `#303339`, text `#d0d0d0`, textMuted `#787d87`, terminalBackground `#1d1f25`, terminalCursor `#ff9070`, terminalSelection `#273e6a`, toolbarForeground `#eaeff8`, sidebarControlSurface `#3a3f4f`. Синтаксические цвета взяты из `syntax.dark` напрямую в HEX.

### Производные цвета

- **Фоны diff**: `diffAdded`/`diffRemoved`, dimmed- и word-варианты получены затемнением/насыщением `#98c379` и `#e06c75`, в T3 их нет.
- **Shimmer-цвета**. `*Shimmer` для claude, permission и fastMode используют `#ffb39b`. `inactiveShimmer` совпадает с `inactive`.

### Отклонения от плана

| Токен | План | Итог | Причина |
| --- | --- | --- | --- |
| `diffAddedWord` | `#45553e` | `#3e4c38` | контраст `#98c379` ≥ 4.5:1 (4.54) |
| `diffRemovedWord` | `#5f373d` | `#3c2226` | контраст `#e06c75` ≥ 4.5:1 (4.54) |

Значения `diffRemoved` `#38242a` и `diffRemovedDimmed` `#2c1e23` дают контраст 4.52 и 4.99 с цветом `#e06c75`.

## Контраст

Контраст текста на фоне терминала `#1d1f25`.

| Цвет | Контраст | Порог |
| --- | --- | --- |
| text `#d0d0d0` | 10.68 | ≥ 4.5 |
| claude `#ff9070` | 7.43 | ≥ 3 |
| success `#98c379` | 8.17 | ≥ 3 |
| error `#e06c75` | 5.15 | ≥ 3 |
| warning `#e4bf7f` | 9.46 | ≥ 3 |
| inactive `#757780` | 3.69 | ≥ 3 (приглушённый текст) |

- `subtle` `#303339` и `promptBorder` `#3a3f4f` — цвета рамок, а не текста, критерий контраста текста к ним не применяется.
- На фоне сообщения `#333744` контраст основного текста составляет 7.69, а для акцентов claude, success, error, warning, permission и remember — 5.35, 5.88, 3.71, 6.81, 5.35 и 6.73 соответственно.
- Текст на фонах diff: added 5.70 на `#323c31` и 4.54 на `#3e4c38`; removed 4.52 на `#38242a` и 4.54 на `#3c2226`; dimmed 6.97 (`#272d29`) и 4.99 (`#2c1e23`).
- На фоне наведения `#3b4050` контраст `briefLabelYou` составляет 6.69, а для claude, error и rainbow_violet — 4.66, 3.23 и 4.02 соответственно.
- Цвет текста `#d0d0d0` на фоне выделения Claude Code `#8a4426` даёт контраст 4.64.

## Версии и требования

- Тема выбрана в настройках Claude Code **v2.1.353**. Она использует формат пользовательских тем `~/.claude/themes/<slug>.json` (`name`, `base`, `overrides`).
- Неизвестные ключи и невалидные цвета Claude Code молча игнорирует, поэтому при правках проверяйте JSON и документированность токенов.
