<script setup>
import { ref } from 'vue'
import { examples, samples } from '../data/examples.js'
import SyntaxPiece from './SyntaxPiece.vue'

defineProps({
  syntax: { type: Object, required: true },
  branch: { type: String, required: true },
})

const activeExample = ref('TypeScript')
</script>

<template>
  <div class="syntax-header">
    <strong>Подсветка синтаксиса</strong>
    <small
      >Нажми на любой фрагмент кода или образец цвета, чтобы открыть его
      токен.</small
    >
  </div>
  <div class="tabs languages" aria-label="Примеры подсветки">
    <button
      v-for="name in Object.keys(examples)"
      :key="name"
      :class="{ active: activeExample === name }"
      :aria-pressed="activeExample === name"
      @click="activeExample = name"
    >
      {{ name }}
    </button>
  </div>
  <div class="syntax-code" aria-label="Пример кода" tabindex="0">
    <div
      v-for="(line, index) in examples[activeExample]"
      :key="index"
      class="syntax-line"
    >
      <span class="line-number" aria-hidden="true">{{ index + 1 }}</span>
      <span>
        <SyntaxPiece
          v-for="([token, text], part) in line"
          :key="part"
          :token="token"
          :text="text"
          :style-token="
            Object.hasOwn(syntax, token) ? syntax[token] : undefined
          "
        />
      </span>
    </div>
  </div>
  <div class="syntax-header">
    <strong
      >Токены синтаксиса ({{ branch }}):
      {{ Object.keys(syntax).length }}</strong
    >
    <small>Отдельные образцы, включая редкие токены.</small>
  </div>
  <div class="syntax-grid">
    <button
      v-for="(styleToken, token) in syntax"
      :key="token"
      class="syntax-sample"
      :data-role="'syntax:' + token"
    >
      <small>{{ token }}</small>
      <code>
        <SyntaxPiece
          :token="token"
          :text="Object.hasOwn(samples, token) ? samples[token] : token"
          :style-token="styleToken"
        />
      </code>
    </button>
  </div>
</template>
