<script setup>
defineProps({
  token: { type: String, required: true },
  text: { type: String, required: true },
  styleToken: Object,
})
</script>

<template>
  <span
    v-if="token"
    class="syntax-piece"
    :data-role="'syntax:' + token"
    :style="{
      color: styleToken?.color ?? 'var(--syntax-fallback)',
      fontStyle: styleToken?.font_style,
      fontWeight: styleToken?.font_weight,
    }"
    :title="token"
    >{{ text }}</span
  >
  <span v-else>{{ text }}</span>
</template>
