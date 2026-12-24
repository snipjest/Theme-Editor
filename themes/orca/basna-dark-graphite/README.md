# Basna Dark — Graphite для Orca

Устанавливаемая тема для Orca Desktop (пакет валидирован в Orca 1.4.310; визуальная загрузка в окне Orca не проверялась): интерфейс, чат, diff, подсветка кода и терминал. Исходник — тема T3 Code v1 `themes/t3-code/basna-dark-graphite.json` (SHA-256 `629379b5acc021d1671ea945dca827ec6abca06e8dda29baa693a46679fa4a23`).

## Установка

Из корня проекта:

```sh
orca plugin install ./themes/orca/basna-dark-graphite
```

Пакет содержит только данные: `execution: "data"`, `capabilities: []`, доступы не запрашиваются. Проверка без установки:

```sh
orca plugin validate ./themes/orca/basna-dark-graphite
```

## Выбор темы

1. **Settings → Appearance → Interface → Dark theme** → `Basna Dark — Graphite`. Пакет содержит только тёмную тему (`base: "dark"`), поэтому он доступен в тёмном слоте.
2. **Settings → Appearance → Terminal → Terminal themes**: в **Theme mode** выберите **Dark**, затем в поле **Dark theme** → `Basna Dark — Graphite` (подпись поля в Orca: «Choose the terminal theme used in dark mode.»).
3. Редактор и diff по умолчанию следуют теме приложения (**Interface → Dark editor theme → Same as app theme**). Если тема редактора задана отдельно, выберите `Basna Dark — Graphite` в **Dark editor theme** или верните **Same as app theme**.

Для удаления: `orca plugin uninstall local.basna-dark-graphite`.

## Что перенесено

- **Интерфейс и чат.** Цвета перенесены в `tokens` с исходными значениями OKLCH там, где Orca принимает CSS-цвета; HEX использован только там, где он уже был в исходнике. Сообщение пользователя, фон чата/кода, выделение, diff и git-маркеры перенесены отдельными токенами.
- **Синтаксис.** Все 73 группы `syntax.dark` перенесены в `tokenColors` (цвета HEX, `italic` для комментариев/`emphasis`/`hint`/`predictive`, `bold` для `emphasis.strong`); дополнительно добавлен один алиас `support.type.property-name` для JSON-ключей (см. ниже).
- **Терминал.** Фон, текст, курсор и выделение сконвертированы из OKLCH в sRGB HEX (терминал Orca принимает только HEX): `#191a1f`, `#d0d0d0`, `#ff9070`, `#273e6a`. `cursorAccent` (`#191a1f`) производный от фона. 16-цветная ANSI-палитра в исходнике отсутствует и собрана из палитры Basna (см. ниже).

## Отличия и ограничения Orca

### Токены интерфейса

- **Смысловые пары.** `--accent`/`--accent-foreground` в Orca — поверхность наведения/выделения, поэтому они заполнены исходной парой `accentSurface`/`accentSurfaceForeground` (`#40475b`/`#eaeff8`), а не синим `accent`. Исходный синий `accent`/`focus` (`#4480f4`) назначен на `--primary`, `--ring`, `--sidebar-ring`, `--worktree-sidebar-ring` и `--text-link`; `--theme-accent-foreground` — на `accentForeground`.
- **Сообщение пользователя.** `--chat-user-message` задаёт только фон пузыря. Отдельного токена цвета текста сообщения пользователя в схеме Orca нет (в списке токенов отсутствует `--chat-user-message-foreground`): текст выводится производным общим цветом переднего плана (`--chat-foreground-strong`), который нельзя задать независимо.
- **Меню и оверлеи.** `--popover` — исходный `surfaceOverlay` (`#23242a`); `--card` — `surface`; `--sidebar` и `--worktree-sidebar` — исходный `sidebar`; `--input` — `input`; `--muted` — `muted`.
- **Вкладки.** `--tab-bar` — `toolbar`, `--tab-active` — `surfaceRaised`, `--tab-active-foreground` — `toolbarForeground`, `--tab-inactive` — `chrome`, `--tab-inactive-foreground` — `textMuted`. Устаревший `--tab-active-indicator` не задаётся (Orca его игнорирует).
- **Боковые панели.** `--sidebar-accent` — `sidebarRowHover`; `--worktree-sidebar-accent` — `#35363b` из CSS карточки проекта (`--theme-editor-project-row-hover`); `--worktree-sidebar-active` — `sidebarRowSelected`; `--host-badge` — `sidebarControlSurface`. Состояния карточки проекта `#44444a` (`project-hover`) и `#292a2f` (`project-menu-open`) не имеют отдельных токенов Orca и не переносятся; `sidebarRowActive` также не имеет отдельного слота.
- **Нет отдельных токенов в Orca:** `toolbar*` (кроме `toolbarForeground` у активной вкладки), `error*`, `warning*`, `update*`, `searchMatch*`, `terminalScrollbar*`, `messageActionHover`, `sidebarMutedForeground` (Orca использует общий `--muted-foreground`), а также `project-hover`/`project-menu-open`. Эти цвета не отображаются независимо.
- **Производные токены Orca:** `--chart-1…5` собраны из палитры синтаксиса (`#6495ee`, `#98c379`, `#ffae70`, `#cf68e1`, `#56b7c3`); `--split-divider`/`--split-divider-hover` — `border`/`toolbarControlHover`; `--chat-muted-foreground` — `textMuted`; `--chat-inline-code` — `muted`; `--chat-selection` и `--editor-selection` — единственный исходный цвет выделения `terminalSelection`; `--git-decoration-*` — из цветов синтаксиса; `--diff-added`/`--diff-removed` — `syntax.dark["diff.plus"/"diff.minus"]`. Фоны/акценты diff (`*-background`, `*-emphasis`, `*-gutter`) не заданы: Orca сам смешивает их из `--diff-added`/`--diff-removed` (в тёмной теме 16/20/30 % и 18/20/32 %).
- **Проверка контраста Orca.** Перед применением плагинной темы Orca отбрасывает токены, не проходящие порог 4.5:1 для текста (3:1 для git-маркеров, 2:1 для фокусных колец). В исходнике часть пар ниже порога: синий `#4480f4` с текстом `#eaeff8` — 3.23:1 (`--primary`/`--sidebar-primary`), `#4480f4` на фоне `#1d1f25` — 4.42:1 (`--text-link`), `textMuted` `#787d87` на `#1d1f25` — 3.99:1 (`--tab-inactive-foreground`, `--chat-muted-foreground`). Такие токены могут быть отброшены и заменены значениями Orca по умолчанию; это ограничение рендерера, а не значений в JSON. Значение `--muted-foreground` взято из одноимённого `mutedForeground` (`#d0d0d0`), поэтому `--muted-foreground` проходит порог, хотя исходные `textMuted`/`placeholder`/`iconMuted` (`#787d87`) остаются без отдельного слота.

### Синтаксис

- Orca поддерживает в `fontStyle` только `italic`, `bold`, `underline`, `strikethrough`; веса `400`/`700` сведены к обычному/жирному.
- Встроенный набор токенов Orca не содержит `variable.builtin`, `variable.member` и `property.custom`. Соответствующие правила сохранены в `tokenColors`; в контекстах с фиксированным набором токенов они могут не применяться.
- **Блоки кода в нативном чате.** Orca подсвечивает ограждённые блоки встроенным токенизатором с темами Dark+/Light+ (выбор зависит от светлой/тёмной схемы), а не `tokenColors` пакета. Отличается не только набор поддерживаемых scope: даже комментарии и строки внутри таких блоков получают цвета Dark+/Light+. Тема задаёт каркас чата и поверхность блока кода (`--chat-code-block`), но не синтаксис внутри ограждённых блоков.
- **JSON-ключи.** В Monaco-редакторе и diff активный маппер Orca сопоставляет токен ключа `string.key.json` со scope `support.type.property-name`, а токен значения `string.value.json` — со scope `string`. Поэтому в `tokenColors` добавлен точный алиас `support.type.property-name` с цветом `#e06c75`; исходный `property.json_key` (`#e06c75`) сохранён, значение остаётся `#98c379`. В `pierre-token-provider` исходный `property.json_key` уже отображается в ключ `key`. Фактический рендер в живом окне Orca не наблюдался.
- `background` и `foreground` в T3 — базовые цвета синтаксиса; в Orca фон и базовый текст редактора/чата задаются токенами `--editor-surface`, `--chat-code-block` и `--foreground`. Правила для этих scope сохранены, но базовый цвет кода определяется токенами приложения.

### Терминал

- Схема терминала Orca не поддерживает отдельные цвета полосы прокрутки, поэтому `terminalScrollbar`/`terminalScrollbarHover` не переносятся.
- Производная 16-цветная ANSI-палитра (значения взяты из палитры Basna; `brightCyan` — задокументированный производный оттенок):

| ANSI | HEX | Источник |
| --- | --- | --- |
| black | `#2e3136` | `colors.muted` |
| red | `#fc3824` | `colors.error` |
| green | `#4ec150` | `syntax.dark["diff.plus"]` |
| yellow | `#e4bf7f` | `syntax.dark["emphasis.strong"]` |
| blue | `#4480f4` | `colors.accent`/`focus` |
| magenta | `#cf68e1` | `syntax.dark["keyword.control"]` |
| cyan | `#56b7c3` | `syntax.dark["type"]` |
| white | `#d0d0d0` | `colors.text` |
| brightBlack | `#676e95` | `syntax.dark["comment"]` |
| brightRed | `#f14c4c` | `syntax.dark["diff.minus"]` |
| brightGreen | `#98c379` | `syntax.dark["string"]` |
| brightYellow | `#ffb900` | `colors.warningForeground` |
| brightBlue | `#6495ee` | `syntax.dark["function"]` |
| brightMagenta | `#ff6ab3` | `syntax.dark["property.custom"]` |
| brightCyan | `#74c2ce` | производный: 20% сдвиг `cyan` (`#56b7c3`, `syntax.dark["type"]`) к `brightWhite` (`#eaeff8`, `colors.toolbarForeground`) |
| brightWhite | `#eaeff8` | `colors.toolbarForeground` |

- Палитра содержит 16 различных значений ANSI; `cyan` и `brightCyan` теперь различаются. Схема терминала Orca задаёт только эти 16 слотов, поэтому они используются xterm и для переднего плана (SGR 36/96), и для фона (SGR 46/106); отдельных фоновых слотов нет.
- Orca xterm по умолчанию применяет авто-контраст (цель 4.5:1) к цветам переднего плана; цвета ниже порога (например, `brightBlack #676e95`) могут визуально осветляться рендерером. Настройка контраста терминала пользователя имеет приоритет.
