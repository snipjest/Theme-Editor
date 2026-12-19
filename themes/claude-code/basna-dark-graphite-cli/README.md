# Basna Dark Graphite CLI

Пакет темы **Basna Dark Graphite CLI** для терминального Claude Code CLI и сопутствующих цветовых схем терминалов. В основе обеих палитр лежит T3 Code-тема `themes/basna-dark-graphite.json`. В Claude Code используется база `dark-ansi` и тёплый акцент `#ff9070`. Схемы терминалов используют отдельную ANSI-палитру с синим и фиолетовым цветами.

## Состав пакета

| Файл | Назначение |
| --- | --- |
| `basna-dark-graphite-cli.json` | Каноничная копия пользовательской темы Claude Code (ставится в `~/.claude/themes/`) |
| `terminal/iterm2.itermcolors` | Пресет iTerm2 (XML plist) |
| `terminal/ghostty` | Конфиг-фрагмент Ghostty |
| `terminal/kitty.conf` | Include-файл kitty |
| `terminal/alacritty.toml` | Схема Alacritty (TOML) |
| `terminal/wezterm.toml` | Схема WezTerm (TOML) |
| `terminal/windows-terminal.json` | Схема Windows Terminal (JSON) |
| `terminal/vscode-settings.json` | Фрагмент `workbench.colorCustomizations` для VS Code (21 ключ: 20 `terminal.*` + `terminalCursor.foreground`) |

## Установка и выбор темы Claude Code

Тема уже установлена в `~/.claude/themes/basna-dark-graphite-cli.json`. Чтобы установить её заново или обновить из пакета (пути относительно корня репозитория Theme Editor):

```sh
cp themes/claude-code/basna-dark-graphite-cli/basna-dark-graphite-cli.json ~/.claude/themes/basna-dark-graphite-cli.json
shasum -a 256 themes/claude-code/basna-dark-graphite-cli/basna-dark-graphite-cli.json ~/.claude/themes/basna-dark-graphite-cli.json
```

Обе копии должны совпадать по SHA-256. Каноничной считается копия в пакете: при правках меняйте её и синхронизируйте установленную. Claude Code следит за папкой `~/.claude/themes/` и подхватывает изменения.

1. Запустите Claude Code и выполните `/theme`.
2. Выберите **Basna Dark Graphite CLI** — выбор сохранится как `custom:basna-dark-graphite-cli`.
3. Если пункт не появился, выполните `/reload-plugins` или начните новую сессию.

Существующий черновик `~/.claude/themes/basna-dark-graphite.json` («Basna Dark Graphite») этим пакетом не затрагивается и остаётся доступен в `/theme` отдельным пунктом.

## Ограничение: терминал и ANSI

Claude Code управляет только собственным TUI. Фон окна терминала, курсор, выделение и 16 ANSI-цветов задаёт эмулятор терминала, поэтому JSON-тема Claude Code их не меняет. Для полного совпадения фона и ANSI установите соответствующую схему из `terminal/` в свой терминал (ниже). Одна и та же JSON-тема Claude Code при этом работает в любом терминале.

## Настройка терминалов

Во всех командах ниже замените `/path/to/terminal/` на абсолютный путь к папке `terminal/` этого пакета.

### iTerm2

`iTerm2 → Settings → Profiles → Colors → Color Presets… → Import…`, выберите `iterm2.itermcolors`, затем в `Color Presets…` выберите пресет **iterm2** — iTerm2 берёт имя пресета из имени файла (ключа `Name` в файле нет). Чтобы пресет назывался **Basna Dark Graphite CLI**, перед импортом переименуйте файл в `Basna Dark Graphite CLI.itermcolors`. Также можно открыть файл двойным кликом.

### Ghostty

Добавьте в `~/.config/ghostty/config`:

```ini
config-file = /path/to/terminal/ghostty
```

и перезагрузите конфиг (`Cmd+Shift+,` на macOS) или перезапустите Ghostty.

### kitty

Скопируйте файл и подключите его в `~/.config/kitty/kitty.conf`:

```conf
include /path/to/terminal/kitty.conf
```

### Alacritty

Подключите файл в `~/.config/alacritty/alacritty.toml` (Alacritty 0.14+):

```toml
[general]
import = ["/path/to/terminal/alacritty.toml"]
```

В Alacritty 0.13 импорт задаётся ключом `import = [...]` верхнего уровня; также можно просто перенести секции `[colors.*]` в свой конфиг.

### WezTerm

В `~/.config/wezterm/wezterm.lua`:

```lua
local wezterm = require 'wezterm'
local config = wezterm.config_builder()
config.color_schemes = {
  ['Basna Dark Graphite CLI'] = wezterm.color.load_scheme('/path/to/terminal/wezterm.toml'),
}
config.color_scheme = 'Basna Dark Graphite CLI'
return config
```

### Windows Terminal

Откройте `Settings → Open JSON file`, добавьте содержимое `terminal/windows-terminal.json` элементом массива `"schemes": [...]` и укажите `"colorScheme": "Basna Dark Graphite CLI"` в нужном профиле (или в `profiles.defaults`).

### VS Code

Скопируйте ключи из `terminal/vscode-settings.json` в глобальный объект `"workbench.colorCustomizations"` в `settings.json`. Если для активной темы редактора есть блок `"[Имя темы]"` с ключом `terminal.background`, он перекрывает глобальный — задайте в нём то же значение `#191a1f` или удалите ключ из блока.

На текущей машине схема уже применена в `~/Library/Application Support/Code/User/settings.json` (21 глобальный ключ `terminal.*`/`terminalCursor.*`, а также `"[Eva Dark]".terminal.background = "#191a1f"`); перед правкой создана резервная копия рядом с файлом.

## Палитра терминала (производная)

| Слот | Обычный | Яркий |
| --- | --- | --- |
| black | `#2e3136` (UI `muted`) | `#676e95` (syntax `comment`) |
| red | `#e06c75` (syntax `tag`) | `#f14c4c` (syntax `diff.minus`) |
| green | `#98c379` (syntax `string`) | `#4ec150` (syntax `diff.plus`) |
| yellow | `#e4bf7f` (syntax `emphasis.strong`) | `#ffb900` (UI `warningForeground`) |
| blue | `#6495ee` (syntax `function`) | `#84a7e5` (производный) |
| magenta | `#a78cfa` (syntax `keyword.declaration`) | `#cf68e1` (syntax `keyword.control`) |
| cyan | `#56b7c3` (syntax `keyword`) | `#74c2ce` (производный) |
| white | `#d0d0d0` (UI `text`) | `#eaeff8` (UI `toolbarForeground`) |

Общие цвета: background `#191a1f`, foreground `#d0d0d0`, cursor `#ff9070`, cursor text `#191a1f`, selection background `#273e6a`, selection foreground `#eaeff8`. В исходной T3-теме ANSI-палитры нет — она выведена из её синтаксической/UI-палитры и потому считается производной.

## Маппинг токенов темы Claude Code

Тема **Basna Dark Graphite CLI** использует базу `dark-ansi` и 63 ключа `overrides`.

| Токены | Цвет | Источник |
| --- | --- | --- |
| `claude`, `suggestion`, `fastMode`, `rate_limit_fill`, `briefLabelClaude` | `#ff9070` | тёплый акцент |
| `claudeShimmer`, `fastModeShimmer` | `#ffb39b` | осветлённый акцент |
| `text`, `briefLabelYou` | `#d0d0d0` | UI `text` / syntax `variable` |
| `inverseText` | `#191a1f` | UI `terminalBackground` |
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

UI-токены исходной T3-темы заданы в OKLCH и сконвертированы в sRGB HEX: canvas `#1d1f25`, surfaceOverlay `#23242a`, muted `#2e3136`, border `#303339`, text `#d0d0d0`, textMuted `#787d87`, terminalBackground `#191a1f`, terminalCursor `#ff9070`, terminalSelection `#273e6a`, toolbarForeground `#eaeff8`, sidebarControlSurface `#3a3f4f`. Синтаксические цвета взяты из `syntax.dark` напрямую в HEX.

### Производные цвета

- **Фоны diff**: `diffAdded`/`diffRemoved`, dimmed- и word-варианты получены затемнением/насыщением `#98c379` и `#e06c75`, в T3 их нет.
- **Shimmer-цвета**. `*Shimmer` для claude, permission и fastMode используют `#ffb39b`. `inactiveShimmer` совпадает с `inactive`.
- **ANSI-палитра**: 16 цветов терминала (см. таблицу выше), в T3 отсутствуют; blue-bright и cyan-bright дополнительно осветлены.

### Отклонения от плана

| Токен | План | Итог | Причина |
| --- | --- | --- | --- |
| `diffAddedWord` | `#45553e` | `#3e4c38` | контраст `#98c379` ≥ 4.5:1 (4.54) |
| `diffRemovedWord` | `#5f373d` | `#3c2226` | контраст `#e06c75` ≥ 4.5:1 (4.54) |

Значения `diffRemoved` `#38242a` и `diffRemovedDimmed` `#2c1e23` дают контраст 4.52 и 4.99 с цветом `#e06c75`.

## Контраст (R04)

Проверка на фоне canvas `#1d1f25` и фоне терминала `#191a1f`:

| Цвет | На `#1d1f25` | На `#191a1f` | Порог |
| --- | --- | --- | --- |
| text `#d0d0d0` | 10.68 | 11.26 | ≥ 4.5 |
| claude `#ff9070` | 7.43 | 7.84 | ≥ 3 |
| success `#98c379` | 8.17 | 8.62 | ≥ 3 |
| error `#e06c75` | 5.15 | 5.44 | ≥ 3 |
| warning `#e4bf7f` | 9.46 | 9.97 | ≥ 3 |
| inactive `#757780` | 3.69 | 3.89 | ≥ 3 (приглушённый текст) |

- `subtle` `#303339` и `promptBorder` `#3a3f4f` — цвета рамок, а не текста, критерий контраста текста к ним не применяется.
- На фоне сообщения `#333744` контраст основного текста составляет 7.69, а для акцентов claude, success, error, warning, permission и remember — 5.35, 5.88, 3.71, 6.81, 5.35 и 6.73 соответственно.
- Текст на фонах diff: added 5.70 на `#323c31` и 4.54 на `#3e4c38`; removed 4.52 на `#38242a` и 4.54 на `#3c2226`; dimmed 6.97 (`#272d29`) и 4.99 (`#2c1e23`).
- На фоне наведения `#3b4050` контраст `briefLabelYou` составляет 6.69, а для claude, error и rainbow_violet — 4.66, 3.23 и 4.02 соответственно.
- Цвет текста `#d0d0d0` на фоне выделения Claude Code `#8a4426` даёт контраст 4.64. В схеме терминала контраст выделенного текста составляет 9.18, а текста под курсором — 7.84.

## Версии и требования

- Тема выбрана в настройках Claude Code **v2.1.353**. Она использует формат пользовательских тем `~/.claude/themes/<slug>.json` (`name`, `base`, `overrides`).
- Неизвестные ключи и невалидные цвета Claude Code молча игнорирует, поэтому при правках проверяйте JSON и документированность токенов.
- Схемы терминалов: iTerm2 (любая актуальная версия), Ghostty, kitty, Alacritty 0.13+/0.14+, WezTerm, Windows Terminal, VS Code.
- Настройка схемы VS Code в `settings.json` требует активной темы редактора без конфликтующего theme-scoped `terminal.background` (учтено для Eva Dark).
