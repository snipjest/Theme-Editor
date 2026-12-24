import defaultTheme from '../themes/t3-code/basna-dark-graphite.json'
import { validateTheme } from './theme.js'

export { defaultTheme }

const storageKey = 'theme-editor.library'
const initialLibrary = {
  themes: [{ id: 1, theme: defaultTheme }],
  activeId: 1,
}

const previousDefaultJson = JSON.stringify({
  ...defaultTheme,
  css: undefined,
  colors: {
    ...defaultTheme.colors,
    surfaceOverlay: 'oklch(0.264943 0.011551 270.952)',
    muted: 'oklch(0.369584 0.028366 271.379)',
  },
})

export function readLibrary() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey))
    if (!Array.isArray(saved?.themes)) return initialLibrary

    const ids = new Set()
    for (const { id, theme } of saved.themes) {
      if (!Number.isSafeInteger(id) || id < 1 || ids.has(id)) {
        return initialLibrary
      }
      validateTheme(theme)
      ids.add(id)
    }

    return {
      themes: saved.themes.map((entry) =>
        JSON.stringify(entry.theme) === previousDefaultJson
          ? { ...entry, theme: defaultTheme }
          : entry,
      ),
      activeId: ids.has(saved.activeId)
        ? saved.activeId
        : (saved.themes[0]?.id ?? null),
    }
  } catch {
    return initialLibrary
  }
}

export function saveLibrary(library) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(library))
    return true
  } catch {
    return false
  }
}
