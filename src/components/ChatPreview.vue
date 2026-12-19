<script setup>
import { chatExample } from '../data/examples.js'
import ProjectPreview from './ProjectPreview.vue'
import SyntaxPiece from './SyntaxPiece.vue'

defineProps({
  syntax: { type: Object, required: true },
  appearance: { type: String, required: true },
  solidProjectSurface: Boolean,
})
</script>

<template>
  <div class="screen chat-screen" id="chat">
    <div class="chat-preview-layout">
      <ProjectPreview
        :appearance="appearance"
        :solid-surface="solidProjectSurface"
      />

      <section class="conversation" aria-label="Пример переписки">
        <div class="message" data-role="messageSurface">
          <span data-role="messageForeground">
            Сделай фон чуть темнее и сохрани подсветку кода.
          </span>
          <div class="chat-attachment" data-role="surfaceRaised">
            <span class="chat-icon" data-role="iconMuted" aria-hidden="true">{ }</span>
            <span data-role="text">graphite.json</span>
            <span class="muted" data-role="textMuted">8,4 КБ</span>
          </div>
        </div>

        <div class="message" data-role="messageSurface">
          <blockquote class="message-quote" data-role="surface">
            <span data-role="textMuted">
              Сделай фон чуть темнее и сохрани <mark data-role="surfaceRaised"><span data-role="text">подсветку кода</span></mark>.
            </span>
          </blockquote>
          <span data-role="messageForeground">Проверь также читаемость второстепенного текста.</span>
        </div>

        <div class="answer" data-role="text">
          <span class="muted" data-role="textMuted">✧ Codex · 12 с</span>
          <p>Затемнил фон чата, настроил контраст подписей и проверил сборку.</p>

          <details class="card chat-tool" data-role="surface" open>
            <summary>
              <span class="chat-icon" data-role="iconMuted" aria-hidden="true">›_</span>
              <code data-role="text">npm run build</code>
              <span class="tag" data-role="muted"><span data-role="mutedForeground">Готово</span></span>
            </summary>
            <div class="chat-tool-output" data-role="terminalBackground">
              <code data-role="terminalForeground">✓ Сборка прошла за 96 мс</code>
            </div>
          </details>

          <div class="card chat-file" data-role="muted">
            <span class="chat-icon" data-role="iconMuted" aria-hidden="true">▤</span>
            <strong data-role="text">theme.ts</strong>
            <span class="chat-diff-counts" aria-label="Добавлено 2 строки, удалена 1 строка">
              <SyntaxPiece token="diff.plus" text="+2" :style-token="syntax['diff.plus']" />
              <SyntaxPiece token="diff.minus" text="−1" :style-token="syntax['diff.minus']" />
            </span>
          </div>

          <div class="code" data-role="codeBackground">
            <div class="code-head" data-role="surfaceRaised">
              <span data-role="textMuted">theme.ts</span>
              <span class="spacer"></span>
              <span data-role="textMuted">TypeScript</span>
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

          <div class="status chat-warning" data-role="warningSurface">
            <span data-role="warning" aria-hidden="true">▲</span>
            <span data-role="warningForeground">Осталось проверить контраст подписей на светлом фоне.</span>
          </div>

          <div class="chat-actions">
            <button type="button" class="message-action" data-role="messageAction">
              <span data-role="messageActionForeground">Применить</span>
            </button>
            <button type="button" class="secondary" data-role="secondary">
              <span data-role="secondaryForeground">Сравнить изменения</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
