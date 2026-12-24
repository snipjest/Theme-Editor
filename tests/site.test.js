import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'

const root = new URL('../', import.meta.url)
const read = (path) => readFileSync(new URL(path, root), 'utf8')

test('главная — навигация по приложениям, а не редактор', () => {
  const html = read('index.html')
  assert.match(html, /<title>Basna Dark — Graphite<\/title>/)
  assert.match(html, /href="\.\/editor\/"/)
  assert.doesNotMatch(html, /src="\/src\/main\.js"/)

  const links = [...html.matchAll(/class="app-link" href="([^"]+)"[^>]*>\s*<span>([^<]+)<\/span>/g)]
  assert.deepEqual(links.map(([, , name]) => name), [
    'T3 Code', 'OpenCode', 'VS Code', 'Zed', 'Warp', 'Orca', 'Claude Code', 'Терминалы',
  ])
  for (const [, href] of links) {
    const url = new URL(href)
    assert.equal(url.origin, 'https://github.com')
    assert.match(url.pathname, /^\/snipjest\/Theme-Editor\/(?:tree|blob)\/main\/themes\//)
    const path = url.pathname.replace(/^\/snipjest\/Theme-Editor\/(?:tree|blob)\/main\//, '')
    assert.ok(existsSync(new URL(path, root)), `Нет файла или каталога: ${path}`)
  }
})

test('редактор сохранён отдельной страницей с прежним приложением', () => {
  const html = read('editor/index.html')
  assert.match(html, /<div id="app"><\/div>/)
  assert.match(html, /src="\/src\/main\.js"/)
  assert.match(read('src/main.js'), /import '\.\/styles\.css'/)
})

test('исходная тема T3 Code лежит рядом с другими адаптациями', () => {
  const path = 'themes/t3-code/basna-dark-graphite.json'
  const theme = JSON.parse(read(path))
  assert.equal(theme.id, 'basna-dark-graphite')
  assert.equal(theme.version, 1)
  assert.match(read('src/themeLibrary.js'), /themes\/t3-code\/basna-dark-graphite\.json/)
})
