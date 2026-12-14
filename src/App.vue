<script setup>
import { computed, nextTick, ref, shallowRef, watch } from 'vue'
import defaultTheme from '../themes/eva-dark-custom.json'
import ThemeImport from './components/ThemeImport.vue'
import ThemePreview from './components/ThemePreview.vue'
import TokenPanel from './components/TokenPanel.vue'
import {
  groupTokens,
  isSyntax,
  themeName,
  toHex,
  tokenKey,
  tokenLabel,
  toOklch,
  validateTheme,
} from './theme.js'
import { readLibrary, saveLibrary } from './themeLibrary.js'

const library = shallowRef(readLibrary())
const original = computed(
  () =>
    library.value.themes.find(({ id }) => id === library.value.activeId)?.theme,
)
const colors = ref(structuredClone(original.value?.colors ?? {}))
const syntax = ref(structuredClone(original.value?.syntax))
const branch = ref(initialBranch(original.value))
const search = ref('')
const scope = ref('all')
const selected = ref('')
const status = ref('')
const storageFailed = ref(false)
const tokenPanel = ref(null)
const importDialog = ref(null)
const libraryDialog = ref(null)
const closeLibraryButton = ref(null)

const name = computed(() => (original.value ? themeName(original.value) : ''))
const branches = computed(() => Object.keys(syntax.value ?? {}))
const activeSyntax = computed(() => syntax.value?.[branch.value] ?? {})
const originalSyntax = computed(
  () => original.value?.syntax?.[branch.value] ?? {},
)
const codeForeground = computed(
  () =>
    colors.value.codeForeground ??
    colors.value.text ??
    defaultTheme.colors.codeForeground,
)
const groups = computed(() => groupTokens(colors.value, activeSyntax.value))
const syntaxCount = computed(() =>
  branches.value.reduce(
    (sum, mode) => sum + Object.keys(syntax.value[mode]).length,
    0,
  ),
)

const allColors = computed(() => ({
  ...colors.value,
  ...Object.fromEntries(
    Object.entries(activeSyntax.value).map(([key, token]) => [
      'syntax:' + key,
      token.color ??
        (key === 'background'
          ? colors.value.codeBackground ?? defaultTheme.colors.codeBackground
          : codeForeground.value),
    ]),
  ),
}))
const changed = computed(
  () =>
    new Set(
      Object.keys(allColors.value).filter(
        (token) => currentColor(token) !== initialColor(token),
      ),
    ),
)

watch(branch, () => {
  if (isSyntax(selected.value)) selected.value = ''
})

function initialColor(token) {
  return isSyntax(token)
    ? originalSyntax.value[tokenKey(token)].color
    : original.value.colors[token]
}

function currentColor(token) {
  return isSyntax(token)
    ? activeSyntax.value[tokenKey(token)].color
    : colors.value[token]
}

function assign(token, color) {
  if (!isSyntax(token)) {
    colors.value[token] = color
    return
  }
  const entry = activeSyntax.value[tokenKey(token)]
  if (color === undefined) delete entry.color
  else entry.color = color
}

function editColor(token, hex) {
  const baseline = initialColor(token)
  if (
    baseline !== undefined &&
    hex === toHex(baseline, { preserveTransparency: true })
  ) {
    assign(token, baseline)
    return
  }
  const color = isSyntax(token) ? hex : toOklch(hex)
  assign(token, color)
}

function resetColor(token) {
  assign(token, initialColor(token))
}

async function selectToken(token) {
  if (!Object.hasOwn(allColors.value, token)) {
    status.value = 'В загруженной теме нет токена ' + token + '.'
    return
  }

  search.value = ''
  if (scope.value !== 'all') scope.value = isSyntax(token) ? 'syntax' : 'ui'
  selected.value = token
  status.value = 'Выбран ' + token + ' — ' + tokenLabel(token)
  await nextTick()
  tokenPanel.value.revealToken(token)
}

function changeTab(tab) {
  if (tab === 'syntax') scope.value = 'syntax'
  else if (scope.value === 'syntax') scope.value = 'all'
}

function resetState() {
  colors.value = structuredClone(original.value?.colors ?? {})
  syntax.value = structuredClone(original.value?.syntax)
}

function resetAll() {
  if (!window.confirm('Вернуть исходные цвета загруженной темы?')) return
  resetState()
  status.value = 'Исходные цвета восстановлены.'
}

function initialBranch(theme) {
  if (!theme) return ''

  const modes = Object.keys(theme.syntax ?? {})
  return modes.includes(theme.appearance)
    ? theme.appearance
    : (modes[0] ?? theme.appearance)
}

function hasEdits() {
  if (!original.value) return false

  return (
    JSON.stringify(colors.value) !== JSON.stringify(original.value.colors) ||
    JSON.stringify(syntax.value) !== JSON.stringify(original.value.syntax)
  )
}

function confirmSwitch() {
  return (
    !hasEdits() ||
    window.confirm(
      'При смене темы несохранённые изменения будут потеряны. Продолжить?',
    )
  )
}

function updateLibrary(themes, activeId) {
  const switched = activeId !== library.value.activeId
  library.value = { themes, activeId }
  storageFailed.value = !saveLibrary(library.value)
  if (!switched) return

  resetState()
  branch.value = initialBranch(original.value)
  search.value = ''
  scope.value = 'all'
  selected.value = ''
  status.value = name.value ? 'Открыта тема «' + name.value + '».' : ''
}

function switchTheme(id) {
  if (id !== library.value.activeId) {
    if (!confirmSwitch()) return false
    updateLibrary(library.value.themes, id)
  }
  return true
}

function loadTheme(theme) {
  validateTheme(theme)
  const { themes } = library.value
  const json = JSON.stringify(theme)
  const existing = themes.find((entry) => JSON.stringify(entry.theme) === json)
  if (existing) return switchTheme(existing.id)
  if (!confirmSwitch()) return false

  const id = themes.reduce((max, entry) => Math.max(max, entry.id), 0) + 1
  updateLibrary([...themes, { id, theme }], id)
  return true
}

function openTheme(id) {
  if (switchTheme(id)) libraryDialog.value.close()
}

function removeTheme(id, theme) {
  const { themes, activeId } = library.value
  const isActive = id === activeId
  const warning =
    isActive && hasEdits() ? ' Несохранённые изменения будут потеряны.' : ''
  if (!window.confirm('Удалить тему «' + themeName(theme) + '»?' + warning)) return

  const remaining = themes.filter((entry) => entry.id !== id)
  updateLibrary(remaining, isActive ? (remaining[0]?.id ?? null) : activeId)
  closeLibraryButton.value.focus()
}

function output() {
  return (
    JSON.stringify(
      { ...original.value, colors: colors.value, syntax: syntax.value },
      null,
      2,
    ) + '\n'
  )
}

async function copyTheme() {
  const json = output()
  let copied = false
  try {
    await navigator.clipboard.writeText(json)
    copied = true
  } catch {
    const field = document.createElement('textarea')
    field.value = json
    field.className = 'clipboard-field'
    field.readOnly = true
    document.body.append(field)
    field.select()
    try {
      copied = document.execCommand('copy')
    } catch {
      copied = false
    } finally {
      field.remove()
    }
  }
  status.value = copied
    ? 'JSON скопирован.'
    : 'Не удалось скопировать. Используй скачивание JSON.'
}

function downloadTheme() {
  const url = URL.createObjectURL(
    new Blob([output()], { type: 'application/json' }),
  )
  const link = document.createElement('a')
  const id =
    typeof original.value.id === 'string' ? original.value.id : name.value
  const filename =
    id.replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^[.-]+/, '') || 'theme'
  link.href = url
  link.download = filename + '.json'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  status.value = 'JSON сформирован. Импортируй его в T3 Code.'
}
</script>

<template>
  <header>
    <div class="editor-title">
      <h1 v-if="original" :title="name">
        {{ name }} <span class="title-suffix">/ Theme Editor</span>
      </h1>
      <h1 v-else>Theme Editor</h1>
      <div v-if="original" class="sub">
        T3 Code · {{ original.appearance }} ·
        {{ Object.keys(colors).length }} UI + {{ syntaxCount }} токенов
        синтаксиса
      </div>
    </div>
    <div class="actions">
      <button aria-haspopup="dialog" @click="libraryDialog.showModal()">
        Темы
      </button>
      <button @click="importDialog.open()">Импорт темы</button>
      <template v-if="original">
        <button @click="resetAll">Сбросить всё</button>
        <button @click="copyTheme">Копировать JSON</button>
        <button class="primary" @click="downloadTheme">Скачать JSON</button>
      </template>
    </div>
  </header>

  <p v-if="storageFailed" class="storage-error" role="alert">
    Не удалось сохранить список тем в браузере. Изменения списка действуют до перезагрузки.
  </p>

  <div v-if="original" class="layout">
    <TokenPanel
      :key="library.activeId"
      ref="tokenPanel"
      v-model:search="search"
      v-model:scope="scope"
      v-model:branch="branch"
      :groups="groups"
      :colors="allColors"
      :changed="changed"
      :selected="selected"
      :branches="branches"
      :token-count="Object.keys(allColors).length"
      @edit="editColor"
      @reset="resetColor"
    />
    <ThemePreview
      :colors="colors"
      :syntax="activeSyntax"
      :branch="branch"
      :name="name"
      :status="status"
      @select="selectToken"
      @change-tab="changeTab"
      @toggle-picking="
        status = $event ? 'Нажми на элемент в предпросмотре.' : ''
      "
    />
  </div>
  <section v-else class="empty-themes" aria-labelledby="empty-themes-title">
    <h2 id="empty-themes-title">Список тем пуст</h2>
    <p>Импортируй JSON или выбери встроенную тему, чтобы начать редактирование.</p>
    <button class="primary" @click="importDialog.open()">Импорт темы</button>
  </section>

  <dialog
    ref="libraryDialog"
    class="theme-dialog"
    aria-labelledby="library-title"
  >
    <h2 id="library-title">Темы редактора</h2>
    <ul v-if="library.themes.length" class="theme-list">
      <li v-for="{ id, theme } in library.themes" :key="id">
        <button
          class="theme-choice"
          :aria-current="id === library.activeId ? 'true' : undefined"
          @click="openTheme(id)"
        >
          {{ themeName(theme) }}
          <span v-if="id === library.activeId" class="sub">Текущая тема</span>
        </button>
        <button
          class="delete-theme"
          :aria-label="'Удалить тему «' + themeName(theme) + '»'"
          @click="removeTheme(id, theme)"
        >
          Удалить
        </button>
      </li>
    </ul>
    <p v-else class="sub">Импортируй тему, чтобы добавить её в список.</p>
    <div class="actions">
      <button ref="closeLibraryButton" autofocus @click="libraryDialog.close()">
        Закрыть
      </button>
    </div>
  </dialog>

  <ThemeImport ref="importDialog" :load="loadTheme" />
</template>
