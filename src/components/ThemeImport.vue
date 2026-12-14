<script setup>
import { ref } from 'vue'
import original from '../../themes/eva-dark-custom.json'
import graphite from '../../themes/eva-dark-custom-graphite.json'

const props = defineProps({
  load: { type: Function, required: true },
})

const dialog = ref(null)
const picker = ref(null)
const source = ref('')
const error = ref('')
const dragging = ref(false)
let request = 0

function open() {
  request += 1
  source.value = ''
  error.value = ''
  dragging.value = false
  picker.value.value = ''
  dialog.value.showModal()
}

function apply(readTheme) {
  request += 1
  error.value = ''
  try {
    if (props.load(readTheme())) dialog.value.close()
  } catch (failure) {
    error.value = failure.message
  }
}

function importText() {
  apply(() => {
    try {
      return JSON.parse(source.value.replace(/^\uFEFF/, ''))
    } catch (failure) {
      throw new Error('Некорректный JSON. ' + failure.message)
    }
  })
}

async function readFile(file) {
  if (!file) return
  const reading = ++request

  let text
  try {
    text = await file.text()
  } catch (failure) {
    if (reading === request)
      error.value = 'Не удалось прочитать файл: ' + failure.message
    return
  }

  if (reading !== request || !dialog.value.open) return
  source.value = text
  importText()
}

function chooseFile(event) {
  const input = event.currentTarget
  const file = input.files[0]
  input.value = ''
  readFile(file)
}

function dropFile(event) {
  dragging.value = false
  readFile(event.dataTransfer.files[0])
}

defineExpose({ open })
</script>

<template>
  <dialog
    ref="dialog"
    class="theme-dialog import-dialog"
    aria-labelledby="import-title"
    @close="request += 1"
  >
    <h2 id="import-title">Импорт темы T3 Code</h2>
    <div class="sub">
      Выбери JSON, перетащи его сюда или вставь содержимое. После импорта сброс
      будет возвращать цвета загруженной темы.
    </div>
    <button
      class="dropzone"
      :class="{ drag: dragging }"
      @click="picker.click()"
      @dragover.prevent="dragging = true"
      @dragleave="dragging = false"
      @drop.prevent="dropFile"
    >
      Выбрать или перетащить JSON-файл
    </button>
    <input
      ref="picker"
      type="file"
      accept=".json,application/json"
      hidden
      @change="chooseFile"
    />
    <textarea
      v-model="source"
      placeholder="Вставь JSON темы…"
      aria-label="JSON темы"
      @input="request += 1"
    ></textarea>
    <div class="sub">Встроенные темы</div>
    <div class="actions presets">
      <button @click="apply(() => original)">Eva Dark Custom</button>
      <button @click="apply(() => graphite)">Graphite</button>
    </div>
    <div class="import-error" role="alert">{{ error }}</div>
    <div class="actions">
      <button @click="dialog.close()">Отмена</button>
      <button class="primary" @click="importText">Загрузить тему</button>
    </div>
  </dialog>
</template>
