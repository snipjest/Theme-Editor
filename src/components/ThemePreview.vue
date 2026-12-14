<script setup>
import { computed, ref } from 'vue'
import original from '../../themes/eva-dark-custom.json'
import { chatExample } from '../data/examples.js'
import { isSyntax, tokenLabel } from '../theme.js'
import SyntaxPiece from './SyntaxPiece.vue'
import SyntaxPreview from './SyntaxPreview.vue'

const props = defineProps({
  colors: { type: Object, required: true },
  syntax: { type: Object, required: true },
  branch: { type: String, required: true },
  name: { type: String, required: true },
  status: { type: String, required: true },
})
const emit = defineEmits(['select', 'change-tab', 'toggle-picking'])

const tabs = {
  chat: 'Чат',
  settings: 'Настройки',
  terminal: 'Терминал',
  syntax: 'Код',
}
const swatchKeys = [
  'sidebar',
  'canvas',
  'surface',
  'surfaceRaised',
  'input',
  'border',
  'text',
  'textMuted',
  'accent',
  'messageSurface',
  'secondary',
  'sidebarRowSelected',
]
const tab = ref('chat')
const picking = ref(false)

const swatches = computed(() =>
  swatchKeys.filter((key) => Object.hasOwn(props.colors, key)),
)
const previewStyle = computed(() => {
  const palette = { ...original.colors, ...props.colors }
  return {
    ...Object.fromEntries(
      Object.entries(palette).map(([key, color]) => ['--' + key, color]),
    ),
    '--syntax-background':
      props.syntax.background?.color ?? palette.codeBackground,
    '--syntax-foreground':
      props.syntax.foreground?.color ?? 'var(--syntax-fallback)',
    '--syntax-fallback':
      props.colors.codeForeground ??
      props.colors.text ??
      original.colors.codeForeground,
  }
})

function showTab(nextTab) {
  tab.value = nextTab
  emit('change-tab', nextTab)
}

function togglePicking() {
  picking.value = !picking.value
  emit('toggle-picking', picking.value)
}

function pickToken(event) {
  const target = event.target.closest('[data-role]')
  if (!target) return

  const token = target.dataset.role
  if (picking.value || isSyntax(token)) {
    event.preventDefault()
    emit('select', token)
  }
}
</script>

<template>
  <section class="preview-wrap" aria-label="Предпросмотр">
    <div class="preview-head">
      <div>
        <strong>Предпросмотр</strong>
        <div class="sub">Изменения применяются сразу</div>
      </div>
      <div class="tabs" aria-label="Экраны предпросмотра">
        <button
          :class="{ active: picking }"
          :aria-pressed="picking"
          @click="togglePicking"
        >
          ◎ Выбрать цвет на экране
        </button>
        <button
          v-for="(label, name) in tabs"
          :key="name"
          :class="{ active: tab === name }"
          :aria-pressed="tab === name"
          :data-tab="name"
          @click="showTab(name)"
        >
          {{ label }}
        </button>
      </div>
    </div>

    <div
      class="app"
      :class="{ pick: picking }"
      :style="previewStyle"
      @click="pickToken"
    >
      <div class="toolbar" data-role="toolbar">
        <span class="dots"><i></i><i></i><i></i></span>
        <strong data-role="toolbarForeground">T3 Code</strong>
        <span class="spacer"></span>
        <button class="tool" data-role="toolbarControl">⌘ K</button>
        <button class="tool" data-role="toolbarControlForeground">Git ▾</button>
      </div>
      <div class="app-body">
        <div class="side" data-role="sidebar">
          <button class="sidebutton" data-role="sidebarControlSurface">
            ＋ New thread
          </button>
          <span class="muted" data-role="sidebarMutedForeground">PROJECTS</span>
          <strong data-role="sidebarForeground">⌄ nuxt-app</strong>
          <div class="item selected-row" data-role="sidebarRowSelected">
            ◉ Update theme colors
          </div>
          <div class="item active-row" data-role="sidebarRowActive">
            ◉ Refactor components
          </div>
          <div class="item hover" data-role="sidebarRowHover">
            ○ Review layout
          </div>
          <div class="item">○ Fix TypeScript types</div>
          <span class="muted" data-role="sidebarMutedForeground"
            >WORKSPACES</span
          >
          <div class="item">⌄ personal</div>
          <div class="spacer"></div>
          <div class="item">⚙ Settings</div>
        </div>

        <div class="main" data-role="canvas">
          <div class="chathead" data-role="chrome">
            <strong>Update theme colors</strong>
            <span class="spacer"></span>
            <span class="muted" data-role="textMuted">main ⌄</span>
            <button class="secondary" data-role="secondary">Changes 3</button>
          </div>

          <div v-show="tab === 'chat'" class="screen" id="chat">
            <div class="message" data-role="messageSurface">
              <span data-role="messageForeground"
                >Скорректируй палитру интерфейса, сохрани подсветку кода.</span
              >
            </div>
            <div class="message quoted-message" data-role="messageSurface">
              <blockquote class="message-quote" data-role="surface">
                <span data-role="textMuted"
                  >… публичный репозиторий snipjest/<mark
                    data-role="surfaceRaised"
                    ><span data-role="text">eva-dark-editor</span></mark
                  >
                  с автоматическим деплоем на Git…</span
                >
              </blockquote>
              <span data-role="messageForeground"
                >название будет Theme Editor</span
              >
            </div>
            <div class="answer" data-role="text">
              <span class="muted" data-role="textMuted">✧ Codex · 12s</span>
              <p>Обновлю базовые цвета и сохраню текущую структуру темы.</p>
              <div class="card" data-role="surface">
                ⌄ <strong>Updated theme.ts</strong>
                <span class="tag" data-role="muted">2 edits</span>
              </div>
              <div class="code" data-role="codeBackground">
                <div class="code-head" data-role="surfaceRaised">
                  theme.ts <span class="spacer"></span>Copy
                </div>
                <pre
                  data-role="codeForeground"
                ><template v-for="(line, row) in chatExample" :key="row"><SyntaxPiece
                  v-for="([token, text], part) in line"
                  :key="part"
                  :token="token"
                  :text="text"
                  :style-token="syntax[token]"
                />{{ row < chatExample.length - 1 ? '\n' : '' }}</template></pre>
              </div>
              <button class="message-action" data-role="messageAction">
                Apply changes
              </button>
              {{ ' '
              }}<button class="secondary" data-role="secondary">
                Review diff
              </button>
              <p class="muted" data-role="textMuted">
                ✓ Completed · 3 files changed
              </p>
            </div>
          </div>

          <div v-show="tab === 'settings'" class="screen" id="settings">
            <strong>Appearance</strong>
            <div class="settings-row">
              <div>
                Color theme<br /><small
                  style="color: var(--secondaryLabel)"
                  data-role="secondaryLabel"
                  >Customize appearance</small
                >
              </div>
              <button class="secondary" data-role="secondary">
                {{ name }} ▾
              </button>
            </div>
            <div class="settings-row">
              <span>Search themes</span>
              <div class="focus-demo" data-role="focus">
                <span style="color: var(--placeholder)" data-role="placeholder"
                  >Search…</span
                >
              </div>
            </div>
            <div class="overlay" data-role="surfaceOverlay">
              <strong>Theme selector</strong>
              <div
                class="card"
                data-role="accentSurface"
                style="
                  background: var(--accentSurface);
                  color: var(--accentSurfaceForeground);
                "
              >
                ✓ <span data-role="accentSurfaceForeground">{{ name }}</span>
              </div>
              <div class="card" data-role="surface">Tokyo Night</div>
              <button class="accent" data-role="accent">Save theme</button>
            </div>
            <div
              class="status"
              data-role="errorSurface"
              style="
                background: var(--errorSurface);
                color: var(--errorForeground);
              "
            >
              <span data-role="error" style="color: var(--error)">●</span>
              <span data-role="errorForeground"> Connection failed</span>
            </div>
            <div
              class="status"
              data-role="warningSurface"
              style="
                background: var(--warningSurface);
                color: var(--warningForeground);
              "
            >
              <span data-role="warning" style="color: var(--warning)">▲</span>
              <span data-role="warningForeground"> Review changes</span>
            </div>
            <div
              class="status"
              data-role="updateSurface"
              style="
                background: var(--updateSurface);
                color: var(--updateForeground);
              "
            >
              <span data-role="updateForeground">New version available</span>
              <button
                data-role="update"
                style="
                  background: var(--update);
                  color: var(--updateForeground);
                "
              >
                Update
              </button>
            </div>
          </div>

          <div v-show="tab === 'terminal'" class="screen" id="terminal">
            <div class="card" data-role="surface">
              <span style="color: var(--iconMuted)" data-role="iconMuted"
                >⌕</span
              >
              Search results:
              <span
                data-role="searchMatchBackground"
                style="
                  background: var(--searchMatchBackground);
                  color: var(--searchMatchForeground);
                "
                >theme</span
              >
              <span
                data-role="searchMatchActiveBackground"
                style="
                  background: var(--searchMatchActiveBackground);
                  color: var(--searchMatchActiveForeground);
                "
                >theme</span
              >
            </div>
            <div class="terminal" data-role="terminalBackground">
              <pre data-role="terminalForeground">❯ cd nuxt-app
❯ npm run dev

<span style="color: #98c379">✔ Nuxt ready</span>
  Local: http://localhost:3000
  Network: use --host to expose

<span data-role="terminalSelection" style="background: var(--terminalSelection)">Ready in 420 ms</span>

❯ <span data-role="terminalCursor" style="background: var(--terminalCursor)"> </span></pre>
              <div class="scrollbar" data-role="terminalScrollbar"></div>
            </div>
          </div>

          <div v-show="tab === 'syntax'" class="screen" id="syntax">
            <SyntaxPreview :syntax="syntax" :branch="branch" />
          </div>

          <div v-show="tab !== 'syntax'" class="composer" data-role="input">
            <div class="placeholder" data-role="placeholder">Ask anything…</div>
            <div class="composer-bar">
              <span style="color: var(--iconMuted)" data-role="iconMuted"
                >＋</span
              >
              <button class="secondary" data-role="secondary">Codex ▾</button>
              <span
                style="color: var(--mutedForeground)"
                data-role="mutedForeground"
                >High ▾</span
              >
              <span class="spacer"></span>
              <button class="accent" data-role="accent">↑</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="swatches">
      <button
        v-for="key in swatches"
        :key="key"
        :style="{ background: colors[key] }"
        :title="tokenLabel(key) + ' (' + key + ')'"
        :aria-label="tokenLabel(key)"
        @click="emit('select', key)"
      ></button>
    </div>
    <div class="note">
      Предпросмотр воспроизводит внешний вид T3 Code. Для редких состояний
      используй вкладки и список токенов. Неизменённые значения OKLCH, исходные
      стили шрифта и остальные поля JSON сохраняются. Примеры кода размечены
      вручную.
    </div>
    <div class="note preview-status" role="status">{{ status }}</div>
  </section>
</template>
