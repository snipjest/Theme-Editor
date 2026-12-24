# Basna Dark — Graphite для терминалов

Самостоятельные цветовые схемы для терминалов и встроенного терминала VS Code. Работают без Claude Code: меняют фон, текст, курсор, выделение и 16 ANSI-цветов для любых программ, запущенных в терминале.

Раньше эти файлы лежали рядом с темой Claude Code. Историческое имя **Basna Dark Graphite CLI** сохранено в файлах для совместимости с существующими настройками; это не зависимость от Claude Code.

Если конфиг терминала ссылался прямо на файлы репозитория, замените в нём старый путь `themes/claude-code/basna-dark-graphite-cli/terminal/` на `themes/terminal/`. Скопированные или импортированные пресеты переустанавливать не нужно.

Основа палитры — [тема T3 Code](../t3-code/basna-dark-graphite.json). [Тема Claude Code](../claude-code/README.md) оформляет только его интерфейс и устанавливается отдельно. Для [Warp](../warp/) есть отдельная адаптация, а схема терминала [Orca](../orca/basna-dark-graphite/README.md) входит в пакет Orca.

## Файлы

| Терминал | Файл |
| --- | --- |
| iTerm2 | [`iterm2.itermcolors`](iterm2.itermcolors) |
| Ghostty | [`ghostty`](ghostty) |
| kitty | [`kitty.conf`](kitty.conf) |
| Alacritty | [`alacritty.toml`](alacritty.toml) |
| WezTerm | [`wezterm.toml`](wezterm.toml) |
| Windows Terminal | [`windows-terminal.json`](windows-terminal.json) |
| VS Code | [`vscode-settings.json`](vscode-settings.json) |

## Установка

В командах ниже замените `/path/to/themes/terminal/` на абсолютный путь к этой папке в репозитории.

### iTerm2

`Settings → Profiles → Colors → Color Presets… → Import…` → выберите `iterm2.itermcolors`, затем выберите пресет **iterm2**.

iTerm2 берёт имя пресета из имени файла. Чтобы он назывался **Basna Dark Graphite CLI**, перед импортом переименуйте файл в `Basna Dark Graphite CLI.itermcolors`. Также можно открыть файл двойным кликом.

### Ghostty

Добавьте в `~/.config/ghostty/config`:

```ini
config-file = /path/to/themes/terminal/ghostty
```

Перезагрузите конфиг (`Cmd+Shift+,` на macOS) или перезапустите Ghostty.

### kitty

Добавьте в `~/.config/kitty/kitty.conf`:

```conf
include /path/to/themes/terminal/kitty.conf
```

### Alacritty

Подключите файл в `~/.config/alacritty/alacritty.toml` (Alacritty 0.14+):

```toml
[general]
import = ["/path/to/themes/terminal/alacritty.toml"]
```

Если секция `[general]` уже есть, добавьте `import` в неё. В Alacritty 0.13 импорт задаётся ключом `import = [...]` верхнего уровня; также можно перенести секции `[colors.*]` в свой конфиг.

### WezTerm

Добавьте в существующий конфиг `~/.config/wezterm/wezterm.lua`, сохранив остальные настройки:

```lua
local wezterm = require 'wezterm'
local config = wezterm.config_builder()
config.color_schemes = {
  ['Basna Dark Graphite CLI'] = wezterm.color.load_scheme('/path/to/themes/terminal/wezterm.toml'),
}
config.color_scheme = 'Basna Dark Graphite CLI'
return config
```

Если `config` и `config.color_schemes` уже определены, добавьте схему в существующую таблицу вместо её замены и задайте `config.color_scheme` перед имеющимся `return config`.

### Windows Terminal

Откройте `Settings → Open JSON file`, добавьте содержимое `windows-terminal.json` элементом массива `"schemes": [...]` и укажите `"colorScheme": "Basna Dark Graphite CLI"` в нужном профиле или в `profiles.defaults`. Остальные схемы и настройки сохраните.

### VS Code

Скопируйте ключи из `vscode-settings.json` в существующий объект `"workbench.colorCustomizations"` в `settings.json`, сохранив остальные настройки.

Если для активной темы редактора есть блок `"[Имя темы]"` с ключом `terminal.background`, он перекрывает глобальный. Задайте в нём то же значение `#191a1f` или удалите только это переопределение.

Это отдельный фрагмент настроек терминала, а не [полная тема VS Code](../vscode/README.md). Применять оба варианта одновременно необязательно.

## Палитра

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

Фон и текст под курсором — `#1d1f25`; в пресете VS Code фон — `#191a1f`. Цвет текста — `#d0d0d0`, курсора — `#ff9070`, фон выделения — `#273e6a`, выделенный текст — `#eaeff8`.

ANSI-палитра собрана из цветов интерфейса и синтаксиса T3 Code, где отдельной 16-цветной палитры нет. `brightBlue` и `brightCyan` дополнительно осветлены. Палитры других адаптаций, в том числе Warp и Orca, могут отличаться.

Контраст выделенного текста — 9.18, текста под курсором — 7.43.
