<script setup>
import { computed, ref } from 'vue'
import { hexPattern, toHex, tokenKey, tokenLabel } from '../theme.js'

const props = defineProps({
  token: { type: String, required: true },
  color: { type: String, required: true },
  changed: Boolean,
  selected: Boolean,
})
const emit = defineEmits(['edit', 'reset'])

const draft = ref(null)
const hex = computed(() => toHex(props.color))
const invalid = computed(
  () => draft.value !== null && !hexPattern.test(draft.value),
)
const label = computed(() => tokenLabel(props.token))

function editText(event) {
  draft.value = event.target.value
  if (hexPattern.test(draft.value))
    emit('edit', props.token, draft.value.toLowerCase())
}

function editColor(event) {
  draft.value = null
  emit('edit', props.token, event.target.value)
}

function reset() {
  draft.value = null
  emit('reset', props.token)
}
</script>

<template>
  <div
    class="token"
    :class="{ changed, invalid, selected }"
    :data-token="token"
    :title="color"
  >
    <input type="color" :aria-label="token" :value="hex" @input="editColor" />
    <label :for="'hex-' + token">
      {{ label }}
      <small>{{ tokenKey(token) }}</small>
    </label>
    <input
      :id="'hex-' + token"
      type="text"
      maxlength="7"
      spellcheck="false"
      :aria-label="'HEX ' + token"
      :aria-invalid="invalid"
      :value="draft ?? hex"
      @input="editText"
      @blur="draft = null"
    />
    <button class="reset" :title="'Сбросить ' + token" @click="reset">↺</button>
  </div>
</template>
