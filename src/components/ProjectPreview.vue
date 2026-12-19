<script setup>
import { nextTick, ref, useId } from 'vue'
import { projectHoverToken, projectMenuOpenToken, projectRowHoverToken } from '../projectAppearance.js'

defineProps({
  appearance: { type: String, required: true },
  solidSurface: Boolean,
})

const popupId = useId()
const openMenu = ref('')
const popup = ref(null)
const branchQuery = ref('')
let menuTrigger

async function toggleMenu(menu, event) {
  if (openMenu.value === menu) {
    closeMenu()
    return
  }
  menuTrigger = event.currentTarget
  branchQuery.value = ''
  openMenu.value = menu
  await nextTick()
  if (openMenu.value === menu) popup.value?.querySelector('[data-autofocus]')?.focus()
}

function closeMenu(event) {
  if (!openMenu.value) return
  if (event?.key === 'Escape') event.stopPropagation()
  openMenu.value = ''
  menuTrigger?.focus()
}

function dismissMenu(event) {
  if (openMenu.value && !menuTrigger?.contains(event.target) && !popup.value?.contains(event.target)) {
    openMenu.value = ''
  }
}

const meters = [
  { label: 'Session', percent: 49, value: '49%', marker: 31, fill: 'text' },
  { label: 'Weekly', percent: 65, value: '65%', marker: 71, fill: 'text' },
  { label: 'Контекст', percent: (64 / 475) * 100, value: '64k / 475k', fill: 'mutedForeground' },
]
</script>

<template>
  <section
    class="project-preview"
    aria-label="Карточка проекта"
    data-role="surfaceOverlay"
    :data-appearance="appearance"
    :data-solid-surface="solidSurface || undefined"
    @keydown.esc="closeMenu"
    @pointerdown="dismissMenu"
  >
    <div class="project-section">
      <div class="project-split" :data-role="projectRowHoverToken">
        <button type="button" class="project-control project-command" :data-role="projectHoverToken">
          <span class="project-editor-icon" aria-hidden="true">‹›</span>
          <span class="project-label" data-role="text">Открыть в VS Code</span>
        </button>
        <button type="button" class="project-control project-arrow" :data-role="projectHoverToken" aria-label="Выбрать редактор">
          <span class="project-icon" data-role="mutedForeground" aria-hidden="true">⌄</span>
        </button>
      </div>
      <div class="project-split" :data-role="projectRowHoverToken">
        <button
          type="button"
          class="project-control project-command"
          :data-role="projectHoverToken"
          data-tooltip="Запустить dev"
        >
          <span class="project-icon" data-role="mutedForeground" aria-hidden="true">▷</span>
          <span class="project-label" data-role="text">dev</span>
        </button>
        <button
          type="button"
          class="project-control project-arrow"
          :data-role="openMenu === 'scripts' ? projectMenuOpenToken : projectHoverToken"
          aria-label="Действия со скриптом"
          :aria-expanded="openMenu === 'scripts'"
          :aria-controls="openMenu === 'scripts' ? popupId + '-scripts' : undefined"
          data-tooltip="Действия скриптов"
          @click="toggleMenu('scripts', $event)"
        >
          <span class="project-icon" data-role="mutedForeground" aria-hidden="true">⌄</span>
        </button>
        <div
          v-if="openMenu === 'scripts'"
          :id="popupId + '-scripts'"
          ref="popup"
          class="project-popover"
          role="group"
          aria-label="Скрипты проекта"
          data-role="surfaceOverlay"
        >
          <button type="button" class="project-menu-item project-script-current" data-role="accentSurface" data-autofocus @click="closeMenu">
            <span class="project-icon" data-role="mutedForeground" aria-hidden="true">▷</span>
            dev
          </button>
          <button type="button" class="project-menu-item" data-role="text" @click="closeMenu">
            <span class="project-icon" data-role="mutedForeground" aria-hidden="true">＋</span>
            Добавить скрипт проекта
          </button>
        </div>
      </div>
    </div>

    <div class="project-section">
      <div class="project-branch-wrap">
        <button
          type="button"
          class="project-control project-branch"
          :data-role="openMenu === 'branches' ? projectMenuOpenToken : projectRowHoverToken"
          aria-label="Ветка main"
          :aria-expanded="openMenu === 'branches'"
          :aria-controls="openMenu === 'branches' ? popupId + '-branches' : undefined"
          @click="toggleMenu('branches', $event)"
        >
          <span class="project-command" :data-role="projectHoverToken">
            <span class="project-icon" data-role="mutedForeground" aria-hidden="true">⑂</span>
            <span class="project-label" data-role="text">main</span>
          </span>
          <span class="project-arrow" :data-role="projectHoverToken">
            <span class="project-icon" data-role="mutedForeground" aria-hidden="true">⌄</span>
          </span>
        </button>
        <div
          v-if="openMenu === 'branches'"
          :id="popupId + '-branches'"
          ref="popup"
          class="project-popover"
          role="group"
          aria-label="Список веток"
          data-role="surfaceOverlay"
        >
          <label class="project-branch-search" data-role="focus">
            <span class="project-icon" data-role="iconMuted" aria-hidden="true">⌕</span>
            <input
              v-model="branchQuery"
              type="search"
              placeholder="Поиск ссылок…"
              aria-label="Поиск веток и ссылок Git"
              data-role="placeholder"
              data-autofocus
            />
          </label>
          <button
            v-if="'main'.includes(branchQuery.trim().toLowerCase())"
            type="button"
            class="project-menu-item project-branch-current"
            data-role="muted"
            @click="closeMenu"
          >
            main
            <span data-role="textMuted">текущая</span>
          </button>
          <p v-else class="project-no-branches" data-role="textMuted">Ссылки не найдены</p>
        </div>
      </div>
      <div class="project-split" :data-role="projectRowHoverToken">
        <button type="button" class="project-control project-command" :data-role="projectHoverToken">
          <span class="project-icon" data-role="mutedForeground" aria-hidden="true">⇧</span>
          <span class="project-label" data-role="text">Коммит и пуш</span>
        </button>
        <button type="button" class="project-control project-arrow" :data-role="projectHoverToken" aria-label="Действия Git">
          <span class="project-icon" data-role="mutedForeground" aria-hidden="true">⌄</span>
        </button>
      </div>
      <button type="button" class="project-control project-row" :data-role="projectHoverToken">
        <span class="project-icon" data-role="mutedForeground" aria-hidden="true">±</span>
        <span class="project-label" data-role="text" title="Изменения относительно origin/main">Изменения vs origin/main</span>
        <code class="project-diff" aria-label="Добавлено 336 строк, удалено 80 строк">
          <span class="project-diff-added">+336</span>
          <span class="project-diff-removed" data-role="error">−80</span>
        </code>
      </button>
    </div>

    <div class="project-section">
      <div class="project-server-heading" data-role="mutedForeground">Серверы</div>
      <button type="button" class="project-control project-row" :data-role="projectHoverToken">
        <span class="project-icon" data-role="mutedForeground" aria-hidden="true">◎</span>
        <span class="project-server">
          <span data-role="text">localhost:5173</span>
          <span class="project-server-meta" data-role="mutedForeground">Терминал · node</span>
        </span>
      </button>
    </div>

    <div class="project-usage">
      <div v-for="meter in meters" :key="meter.label" class="project-meter">
        <span class="project-meter-label" data-role="mutedForeground">{{ meter.label }}</span>
        <div
          class="project-meter-track"
          data-role="mutedForeground"
          role="progressbar"
          :aria-label="meter.label"
          :aria-valuenow="Math.round(meter.percent)"
          :aria-valuetext="meter.value"
        >
          <div
            class="project-meter-fill"
            :data-role="meter.fill"
            :style="{ width: meter.percent + '%' }"
          ></div>
          <div
            v-if="meter.marker !== undefined"
            class="project-meter-marker"
            data-role="text"
            :style="{ left: meter.marker + '%' }"
          ></div>
        </div>
        <span class="project-value" data-role="text">{{ meter.value }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.project-preview {
  --project-surface: var(--surfaceOverlay);
  --project-blur: 12px;
  --project-text: color-mix(in srgb, var(--text) 80%, transparent);
  --project-hover: rgb(0 0 0 / 3.5%);
  --project-active-hover: var(--theme-editor-project-hover, var(--project-hover));
  --project-neighbor-hover: var(--theme-editor-project-row-hover, var(--project-hover));
  --project-open: var(--theme-editor-project-menu-open, var(--project-hover));
  --project-divider: color-mix(in srgb, var(--border) 65%, transparent);
  --project-track: color-mix(in srgb, var(--mutedForeground) 30%, transparent);
  --project-diff-addition: oklch(50.8% 0.118 165.612);
  min-width: 0;
  background-color: var(--project-surface);
  border: 1px solid color-mix(in srgb, var(--text) 10%, transparent);
  border-radius: 12px;
  overflow: hidden;
  color: var(--text);
  font-size: 12px;
}
@supports (color: oklch(from white l c h / 1)) {
  .project-preview:not([data-solid-surface]) {
    --project-surface: oklch(from var(--surfaceOverlay) l c h / 1);
  }
}
@supports (backdrop-filter: blur(1px)) {
  .project-preview:not([data-solid-surface]) {
    background-color: color-mix(in srgb, var(--project-surface) 83.6%, transparent);
    backdrop-filter: blur(var(--project-blur));
  }
}
.project-preview[data-appearance='dark'] {
  --project-blur: 16px;
  --project-hover: rgb(255 255 255 / 8%);
  --project-track: color-mix(in srgb, var(--mutedForeground) 20%, transparent);
  --project-diff-addition: oklch(76.5% 0.177 163.223);
}
.project-section,
.project-usage {
  padding: 6px 10px;
}
.project-section {
  border-bottom: 1px solid color-mix(in srgb, var(--border) 60%, transparent);
}
.project-control {
  min-width: 0;
  width: 100%;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background-color: transparent;
  color: var(--project-text);
  text-align: left;
}
.project-control:focus-visible {
  background-color: var(--project-active-hover);
  outline: 2px solid var(--focus);
  outline-offset: -2px;
}
.project-row,
.project-command {
  display: grid;
  grid-template-columns: 16px minmax(0, 1fr);
  align-items: center;
  gap: 6px;
  padding: 7px 6px;
}
.project-row {
  grid-template-columns: 16px minmax(0, 1fr) auto;
}
.project-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.project-icon {
  color: var(--mutedForeground);
  font-size: 15px;
  line-height: 1;
  text-align: center;
}
.project-editor-icon {
  color: #22a8ef;
  font-size: 18px;
  line-height: 1;
  text-align: center;
}
.project-split,
.project-branch {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 30px;
  border-radius: 7px;
}
.project-split,
.project-branch-wrap,
.project-control[data-tooltip] {
  position: relative;
}
.project-split:has(> .project-control:is(:focus-visible, [aria-expanded='true'])) {
  background-color: var(--project-neighbor-hover);
}
.project-branch:focus-visible {
  background-color: var(--project-neighbor-hover);
}
.project-split > .project-command,
.project-branch > .project-command {
  border-radius: 7px 0 0 7px;
}
.project-arrow {
  position: relative;
  display: grid;
  place-items: center;
  border-radius: 0 7px 7px 0;
}
.project-popover {
  position: absolute;
  z-index: 1;
  inset: calc(100% + 4px) 0 auto;
  display: grid;
  gap: 2px;
  padding: 4px;
  border: 1px solid var(--project-divider);
  border-radius: 8px;
  background: var(--surfaceOverlay);
  box-shadow: 0 5px 12px rgb(0 0 0 / 22%);
}
.project-menu-item {
  display: flex;
  align-items: center;
  width: 100%;
  min-width: 0;
  gap: 7px;
  padding: 5px 7px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--text);
  text-align: left;
}
.project-menu-item:is(:hover, :focus-visible),
.project-popover:not(:has(.project-menu-item:is(:hover, :focus-visible))) .project-script-current {
  background: var(--accentSurface);
  color: var(--accentSurfaceForeground);
}
.project-branch-search {
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 3px 4px 7px;
  border-bottom: 1px solid var(--project-divider);
}
.project-branch-search:focus-within {
  border-color: var(--focus);
}
.project-branch-search .project-icon {
  color: var(--iconMuted);
}
.project-branch-search input {
  width: 100%;
  min-width: 0;
  padding: 5px 0;
  border: 0;
  background: transparent;
  color: var(--text);
  outline: 0;
}
.project-branch-search input::placeholder {
  color: var(--placeholder);
}
.project-branch-current {
  justify-content: space-between;
  background: var(--muted);
}
.project-branch-current span,
.project-no-branches {
  color: var(--textMuted);
}
.project-no-branches {
  margin: 4px 7px;
}
.project-diff {
  display: flex;
  gap: 4px;
  white-space: nowrap;
}
.project-diff-added {
  color: var(--project-diff-addition);
}
.project-diff-removed {
  color: var(--error);
}
.project-server-heading,
.project-server-meta {
  color: var(--mutedForeground);
}
.project-server-heading {
  padding: 4px 6px;
}
.project-server {
  display: grid;
  gap: 2px;
  color: color-mix(in srgb, var(--text) 85%, transparent);
  overflow-wrap: anywhere;
}
.project-server-meta {
  font-size: 11px;
}
.project-meter {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 7px;
  padding: 5px 6px;
  border-radius: 7px;
}
.project-meter:last-child {
  margin-top: 11px;
  position: relative;
}
.project-meter:last-child::before {
  content: '';
  position: absolute;
  inset: -6px 0 auto;
  border-top: 1px solid color-mix(in srgb, var(--border) 60%, transparent);
}
.project-meter-track {
  position: relative;
  background: var(--project-track);
  height: 3px;
  border-radius: 4px;
}
.project-meter-fill {
  background: var(--project-text);
  height: 100%;
  border-radius: inherit;
}
.project-meter-fill[data-role='mutedForeground'] {
  background: var(--mutedForeground);
}
.project-meter-marker {
  position: absolute;
  top: -2px;
  bottom: -2px;
  width: 1px;
  background: color-mix(in srgb, var(--text) 75%, transparent);
}
.project-meter-label {
  color: var(--mutedForeground);
}
.project-value {
  color: var(--project-text);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
@media (hover: hover) {
  .project-split:has(> .project-control:hover),
  .project-branch:hover {
    background-color: var(--project-neighbor-hover);
  }
  .project-meter:hover {
    background-color: var(--project-hover);
  }
  .project-control:not(.project-branch):hover,
  .project-branch > :hover {
    background-color: var(--project-active-hover);
  }
  .project-split:not(:has(> [aria-expanded='true'])) > [data-tooltip]:hover::after {
    content: attr(data-tooltip);
    position: absolute;
    z-index: 2;
    inset-block-end: calc(100% + 4px);
    inset-inline-end: 0;
    width: max-content;
    padding: 4px 7px;
    border: 1px solid var(--project-divider);
    border-radius: 6px;
    background: var(--surfaceOverlay);
    color: var(--text);
    pointer-events: none;
  }
  .project-split > .project-command[data-tooltip]:hover::after {
    inset-inline: 8px auto;
  }
  .project-meter:not(:last-child):hover .project-meter-label {
    color: var(--text);
  }
}
.project-control[aria-expanded='true'] {
  background-color: var(--project-open);
}
.project-split > .project-control[aria-expanded='true']:hover {
  background-color: var(--project-open);
}
.project-split:has(> .project-control:is(:hover, :focus-visible, [aria-expanded='true'])) > .project-arrow::before,
.project-branch:is(:hover, :focus-visible, [aria-expanded='true']) > .project-arrow::before {
  content: '';
  position: absolute;
  inset-inline-start: 0;
  width: 1px;
  height: 16px;
  background-color: var(--project-divider);
}
</style>
