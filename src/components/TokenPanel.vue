<script setup>
import { computed, ref, watch } from 'vue'
import { tokenLabel } from '../theme.js'
import TokenRow from './TokenRow.vue'

const props = defineProps({
  groups: { type: Array, required: true },
  colors: { type: Object, required: true },
  changed: { type: Set, required: true },
  selected: { type: String, required: true },
  branches: { type: Array, required: true },
  tokenCount: { type: Number, required: true },
})
const emit = defineEmits(['edit', 'reset'])
const search = defineModel('search', { type: String, required: true })
const scope = defineModel('scope', { type: String, required: true })
const branch = defineModel('branch', { type: String, required: true })

const scopes = { all: 'Все', ui: 'Интерфейс', syntax: 'Синтаксис' }
const list = ref(null)
const open = ref(
  new Set(
    props.groups.filter(({ initiallyOpen }) => initiallyOpen).map(({ title }) => title),
  ),
)
const query = computed(() => search.value.toLowerCase().trim())
const visibleGroups = computed(() =>
  props.groups
    .filter(({ kind }) => scope.value === 'all' || scope.value === kind)
    .map((group) => ({
      ...group,
      visibleKeys: group.keys.filter(
        (key) =>
          key.toLowerCase().includes(query.value) ||
          tokenLabel(key).toLowerCase().includes(query.value),
      ),
    }))
    .filter(({ visibleKeys }) => visibleKeys.length > 0),
)

watch([query, scope, branch], () => {
  if (query.value || scope.value === 'syntax') {
    for (const { title } of visibleGroups.value) open.value.add(title)
  }
})

function setOpen(title, value) {
  if (value) open.value.add(title)
  else open.value.delete(title)
}

function revealToken(token) {
  const group = props.groups.find(({ keys }) => keys.includes(token))
  if (!group) return

  setOpen(group.title, true)
  const element = list.value?.querySelector(
    '[data-token="' + CSS.escape(token) + '"]',
  )
  requestAnimationFrame(() =>
    element?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }),
  )
}

defineExpose({ revealToken })
</script>

<template>
  <aside>
    <strong>Цветовые токены</strong>
    <div class="sub count">
      {{ tokenCount }} токена · {{ changed.size }} изменено
    </div>
    <input
      v-model="search"
      class="filter"
      type="text"
      placeholder="Поиск: sidebar, accent, текст…"
      aria-label="Поиск цветовых токенов"
    />
    <div class="tabs filter-tabs" aria-label="Категории токенов">
      <button
        v-for="(label, kind) in scopes"
        :key="kind"
        :class="{ active: scope === kind }"
        :aria-pressed="scope === kind"
        @click="scope = kind"
      >
        {{ label }}
      </button>
    </div>
    <select
      v-if="branches.length > 1"
      v-model="branch"
      class="branch-select"
      aria-label="Вариант подсветки"
    >
      <option v-for="mode in branches" :key="mode" :value="mode">
        Подсветка: {{ mode }}
      </option>
    </select>
    <div ref="list">
      <details
        v-for="group in visibleGroups"
        :key="group.title"
        class="group"
        :class="{ 'syntax-group': group.kind === 'syntax' }"
        :open="open.has(group.title)"
        @toggle="setOpen(group.title, $event.currentTarget.open)"
      >
        <summary>{{ group.title }} ({{ group.keys.length }})</summary>
        <TokenRow
          v-for="token in group.visibleKeys"
          :key="token"
          :token="token"
          :color="colors[token]"
          :changed="changed.has(token)"
          :selected="selected === token"
          @edit="(...args) => emit('edit', ...args)"
          @reset="emit('reset', $event)"
        />
      </details>
      <p v-if="!visibleGroups.length" class="sub">Токены не найдены.</p>
    </div>
  </aside>
</template>
