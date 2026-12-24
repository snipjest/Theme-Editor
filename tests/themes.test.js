import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import test from 'node:test'

const themes = new URL('../themes/', import.meta.url)

test('тема Claude Code и самостоятельные схемы терминалов хранятся отдельно', () => {
  assert.deepEqual(readdirSync(new URL('claude-code/', themes)).filter((name) => name !== '.DS_Store').sort(), [
    'README.md',
    'basna-dark-graphite-cli.json',
  ])
  assert.deepEqual(readdirSync(new URL('terminal/', themes)).filter((name) => name !== '.DS_Store').sort(), [
    'README.md',
    'alacritty.toml',
    'ghostty',
    'iterm2.itermcolors',
    'kitty.conf',
    'vscode-settings.json',
    'wezterm.toml',
    'windows-terminal.json',
  ])
  const claude = JSON.parse(readFileSync(new URL('claude-code/basna-dark-graphite-cli.json', themes), 'utf8'))
  assert.equal(claude.name, 'Basna Dark Graphite CLI')
  assert.equal(claude.base, 'dark-ansi')
})

test('схема терминала Orca остаётся частью устанавливаемого пакета', () => {
  const orca = new URL('orca/basna-dark-graphite/', themes)
  const manifest = JSON.parse(readFileSync(new URL('orca-plugin.json', orca), 'utf8'))
  for (const contribution of [
    ...manifest.contributes.themes,
    ...manifest.contributes.terminalThemes,
  ]) {
    assert.ok(existsSync(new URL(contribution.path, orca)), contribution.path)
  }
})
