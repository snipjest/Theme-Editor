export const chatFontSizeLimits = { min: 8, max: 48 }

export const chatFontSizeLabels = {
  user: 'Сообщения пользователя',
  assistant: 'Ответы ассистента',
  code: 'Блоки кода',
  composer: 'Поле ввода',
}

const start = '/* Theme Editor: chat font sizes */'
const end = '/* Theme Editor: end chat font sizes */'
const block = /(\n\n)?\/\* Theme Editor: chat font sizes \*\/([\s\S]*?)\/\* Theme Editor: end chat font sizes \*\//

const rules = {
  user: (size) => `.chat-markdown.user-message-markdown {
  font-size: ${size};
}`,
  assistant: (size) => `[data-assistant-citation-source] .chat-markdown {
  font-size: ${size};
}`,
  code: (size) => `.chat-markdown {
  --font-size-code: ${size};
  --diffs-font-size: ${size};
}`,
  composer: (size) => `[data-chat-composer-surface] {
  --font-size-prompt: ${size};
  --font-size-prompt-touch: max(${size}, 16px);
}`,
}

function property(key) {
  return `--theme-editor-chat-${key}-size`
}

export function chatFontSizeStyle(sizes) {
  return Object.fromEntries(
    Object.keys(rules)
      .filter((key) => sizes[key] !== undefined)
      .map((key) => [property(key), `${sizes[key]}px`]),
  )
}

export function readChatFontSizes(css) {
  const contents = typeof css === 'string' ? css.match(block)?.[2] : undefined
  const sizes = {}
  if (!contents) return sizes

  for (const key of Object.keys(rules)) {
    const declaration = new RegExp(`^[ \\t]*${property(key)}:\\s*(\\d+)px\\s*;`, 'm')
    const size = Number(contents.match(declaration)?.[1])
    if (size >= chatFontSizeLimits.min && size <= chatFontSizeLimits.max) {
      sizes[key] = size
    }
  }
  return sizes
}

export function writeChatFontCss(css, sizes) {
  const saved = readChatFontSizes(css)
  const keys = Object.keys(rules)
  if (keys.every((key) => saved[key] === sizes[key])) return css

  const active = keys.filter((key) => sizes[key] !== undefined)
  let replacement = ''
  if (active.length) {
    const declarations = Object.entries(chatFontSizeStyle(sizes))
      .map(([name, value]) => `  ${name}: ${value};`)
      .join('\n')
    replacement = [
      start,
      `:root {\n${declarations}\n}`,
      ...active.map((key) => rules[key](`var(${property(key)})`)),
      end,
    ].join('\n')
  }

  if (typeof css === 'string' && block.test(css)) {
    return css.replace(block, (_, separator = '') =>
      replacement ? separator + replacement : '',
    ) || undefined
  }
  return typeof css === 'string' && css ? css + '\n\n' + replacement : replacement
}
