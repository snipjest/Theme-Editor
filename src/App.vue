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

const original = shallowRef(defaultTheme)
const colors = ref(structuredClone(defaultTheme.colors))
const syntax = ref(structuredClone(defaultTheme.syntax))
const branch = ref(defaultTheme.appearance)
const search = ref('')
const scope = ref('all')
const selected = ref('')
const status = ref('')
const tokenPanel = ref(null)
const importDialog = ref(null)
const themeRevision = ref(0)

const name = computed(() => themeName(original.value))
const branches = computed(() => Object.keys(syntax.value ?? {}))
const activeSyntax = computed(() => syntax.value?.[branch.value] ?? {})
const originalSyntax = computed(
  () => original.value.syntax?.[branch.value] ?? {},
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
  colors.value = structuredClone(original.value.colors)
  syntax.value = structuredClone(original.value.syntax)
}

function resetAll() {
  if (!window.confirm('Вернуть исходные цвета загруженной темы?')) return
  resetState()
  status.value = 'Исходные цвета восстановлены.'
}

function loadTheme(theme) {
  validateTheme(theme)
  const edited =
    JSON.stringify(colors.value) !== JSON.stringify(original.value.colors) ||
    JSON.stringify(syntax.value) !== JSON.stringify(original.value.syntax)
  if (
    edited &&
    !window.confirm(
      'Несохранённые изменения будут заменены новой темой. Продолжить?',
    )
  )
    return false

  original.value = theme
  resetState()
  branch.value = branches.value.includes(theme.appearance)
    ? theme.appearance
    : (branches.value[0] ?? theme.appearance)
  search.value = ''
  scope.value = 'all'
  selected.value = ''
  themeRevision.value += 1
  status.value = 'Загружена тема — ' + name.value
  return true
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
    <div>
      <h1>{{ name }} <span class="title-suffix">/ Theme Editor</span></h1>
      <div class="sub">
        T3 Code · {{ original.appearance }} ·
        {{ Object.keys(colors).length }} UI + {{ syntaxCount }} токенов
        синтаксиса
      </div>
    </div>
    <div class="actions">
      <button @click="importDialog.open()">Импорт темы</button>
      <button @click="resetAll">Сбросить всё</button>
      <button @click="copyTheme">Копировать JSON</button>
      <button class="primary" @click="downloadTheme">Скачать JSON</button>
    </div>
  </header>

  <div class="layout">
    <TokenPanel
      :key="themeRevision"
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

  <ThemeImport ref="importDialog" :load="loadTheme" />
</template>
