import {
  groups,
  labels,
  suffixLabels,
  syntaxGroups,
  syntaxLabels,
} from './data/tokens.js'

export const hexPattern = /^#[\da-f]{6}$/i
const syntaxHexPattern = /^#[\da-f]{6}(?:[\da-f]{2})?$/i
export const isSyntax = (token) => token.startsWith('syntax:')
export const tokenKey = (token) => (isSyntax(token) ? token.slice(7) : token)

export function tokenLabel(token) {
  if (!isSyntax(token))
    return Object.hasOwn(labels, token) ? labels[token] : token

  const [base, ...suffixes] = tokenKey(token).split('.')
  return [
    Object.hasOwn(syntaxLabels, base) ? syntaxLabels[base] : base,
    ...suffixes.map((suffix) =>
      Object.hasOwn(suffixLabels, suffix) ? suffixLabels[suffix] : suffix,
    ),
  ].join(' · ')
}

function makeGroups(tokens, definitions, kind, classify, restTitle) {
  const used = new Set()
  const result = []
  for (const [title, matches, initiallyOpen = false] of definitions) {
    const keys = tokens.filter((token) => matches.includes(classify(token)))
    for (const token of keys) used.add(token)
    if (keys.length) result.push({ title, kind, keys, initiallyOpen })
  }

  const rest = tokens.filter((token) => !used.has(token))
  if (rest.length) {
    result.push({
      title: restTitle,
      kind,
      keys: rest,
      initiallyOpen: kind === 'ui',
    })
  }

  return result
}

export function groupTokens(colors, syntax) {
  const known = groups.flatMap(([, keys]) => keys)
  const uiTokens = [
    ...known.filter((key) => Object.hasOwn(colors, key)),
    ...Object.keys(colors).filter((key) => !known.includes(key)),
  ]
  const syntaxTokens = Object.keys(syntax).map((key) => 'syntax:' + key)
  return [
    ...makeGroups(
      uiTokens,
      groups,
      'ui',
      (token) => token,
      'Другие токены интерфейса',
    ),
    ...makeGroups(
      syntaxTokens,
      syntaxGroups,
      'syntax',
      (token) => tokenKey(token).split('.')[0],
      'Код · остальные токены',
    ),
  ]
}

let context

export function toHex(color, { preserveTransparency = false } = {}) {
  if (hexPattern.test(color)) return color.toLowerCase()
  if (!context) {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    context = canvas.getContext('2d', { willReadFrequently: true })
  }

  context.clearRect(0, 0, 1, 1)
  context.fillStyle = '#000'
  context.fillStyle = color
  context.fillRect(0, 0, 1, 1)
  const rgba = context.getImageData(0, 0, 1, 1).data
  const channels =
    preserveTransparency && rgba[3] !== 255 ? rgba : rgba.subarray(0, 3)
  return (
    '#' +
    Array.from(channels, (channel) => channel.toString(16).padStart(2, '0')).join('')
  )
}

export function toOklch(hex) {
  const [r, g, b] = hex
    .match(/[\da-f]{2}/gi)
    .map((channel) => parseInt(channel, 16) / 255)
    .map((channel) =>
      channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
    )

  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)

  const lightness = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const bAxis = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  const chroma = Math.hypot(a, bAxis)
  const hue = ((Math.atan2(bAxis, a) * 180) / Math.PI + 360) % 360

  return `oklch(${lightness.toFixed(6)} ${chroma.toFixed(6)} ${chroma < 1e-6 ? 0 : hue.toFixed(3)})`
}

const isObject = (value) =>
  value !== null && typeof value === 'object' && !Array.isArray(value)
const isMode = (mode) => mode === 'dark' || mode === 'light'
const isTokenKey = (key) => /^[A-Za-z][A-Za-z0-9_.-]*$/.test(key)
const isColor = (value) =>
  typeof value === 'string' &&
  !/^(?:currentcolor|inherit|initial|unset|revert(?:-layer)?)$/i.test(
    value.trim(),
  ) &&
  !/\bvar\s*\(/i.test(value) &&
  CSS.supports('color', value)

export function validateTheme(theme) {
  if (
    !isObject(theme) ||
    theme.version !== 1 ||
    !isMode(theme.appearance) ||
    !isObject(theme.colors) ||
    !Object.keys(theme.colors).length
  ) {
    throw new Error(
      'Нужен JSON T3 Code версии 1 с appearance и colors.',
    )
  }

  if (
    typeof theme.name !== 'string' ||
    !theme.name.trim() ||
    theme.name.trim().length > 48
  ) {
    throw new Error('В теме нужно указать name длиной до 48 символов.')
  }

  for (const [key, value] of Object.entries(theme.colors)) {
    if (!isTokenKey(key) || !isColor(value)) {
      throw new Error('Некорректный цвет интерфейса: ' + key)
    }
  }

  if (theme.syntax === undefined) return
  if (!isObject(theme.syntax)) throw new Error('Некорректный раздел syntax.')

  for (const [mode, entries] of Object.entries(theme.syntax)) {
    if (!isMode(mode) || !isObject(entries)) {
      throw new Error('Некорректный вариант syntax: ' + mode)
    }
    for (const [key, token] of Object.entries(entries)) {
      if (!isTokenKey(key) || !isObject(token)) {
        throw new Error('Некорректный токен синтаксиса: ' + key)
      }
      if (
        token.color !== undefined &&
        (typeof token.color !== 'string' || !syntaxHexPattern.test(token.color))
      ) {
        throw new Error('Цвет токена ' + key + ' должен быть в формате HEX RGB или RGBA.')
      }
    }
  }
}

export function themeName(theme) {
  for (const value of [theme.name, theme.id]) {
    if (typeof value === 'string' && value.trim()) return value
  }
  return 'Без названия'
}
