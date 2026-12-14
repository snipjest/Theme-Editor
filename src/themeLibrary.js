import defaultTheme from '../themes/eva-dark-custom.json'
import graphite from '../themes/eva-dark-custom-graphite.json'
import { validateTheme } from './theme.js'

const storageKey = 'theme-editor.library'
const initialLibrary = {
  themes: [
    { id: 1, theme: defaultTheme },
    { id: 2, theme: graphite },
  ],
  activeId: 1,
}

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
      themes: saved.themes,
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
