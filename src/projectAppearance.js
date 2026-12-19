export const projectHoverToken = 'css:projectHover'
export const projectRowHoverToken = 'css:projectRowHover'
export const projectMenuOpenToken = 'css:projectMenuOpen'

export const projectColorProperties = {
  [projectHoverToken]: '--theme-editor-project-hover',
  [projectRowHoverToken]: '--theme-editor-project-row-hover',
  [projectMenuOpenToken]: '--theme-editor-project-menu-open',
}

const card = '[data-thread-details-card]'
const surfaceRule = `${card} { background-color: var(--app-theme-surface-overlay, var(--popover)) !important; }`
const legacyHoverRule = /\/\* Theme Editor: project hover \*\/\s*@layer components \{\s*[^{}]+\{\s*background-color: (#[\da-f]{6}) !important;\s*\}\s*\}/i
const projectColorBlock = /\/\* Theme Editor: project colors \*\/[\s\S]*?\/\* Theme Editor: end project colors \*\//

export function readProjectColors(css, appearance) {
  if (typeof css !== 'string') return {}

  const block = css.match(projectColorBlock)?.[0]
  if (block) {
    return Object.fromEntries(
      Object.entries(projectColorProperties).flatMap(([token, property]) => {
        const color = block.match(new RegExp(property + ':\\s*(#[\\da-f]{6})\\s*;', 'i'))?.[1]
        return color ? [[token, color]] : []
      }),
    )
  }

  const legacyHover = css.match(legacyHoverRule)?.[1]
  if (!legacyHover) return {}

  return appearance === 'dark'
    ? {
        [projectHoverToken]: legacyHover,
        [projectRowHoverToken]: '#35363b',
        [projectMenuOpenToken]: '#292a2f',
      }
    : { [projectHoverToken]: legacyHover }
}

export function hasProjectSurface(css) {
  return typeof css === 'string' && css.includes(surfaceRule)
}

export function defaultProjectColors(appearance, surface, canvas, solidSurface) {
  const background = solidSurface
    ? surface
    : `color-mix(in srgb, ${surface} 83.6%, ${canvas})`
  const dark = appearance === 'dark'
  const tint = dark ? 'white' : 'black'
  const mix = (base) => `color-mix(in srgb, ${background} ${base}%, ${tint})`
  const row = mix(dark ? 92 : 96.5)
  return {
    [projectHoverToken]: mix(dark ? 84.64 : 93.1225),
    [projectRowHoverToken]: row,
    [projectMenuOpenToken]: row,
  }
}

export function writeProjectCss(css, { colors, solidSurface, appearance }) {
  let result = typeof css === 'string' ? css : ''

  if (solidSurface && !hasProjectSurface(css)) {
    result = result ? result + '\n\n' + surfaceRule : surfaceRule
  }

  const saved = readProjectColors(css, appearance)
  const changed = Object.keys(projectColorProperties).some((token) => colors[token] !== saved[token])
  if (legacyHoverRule.test(result) || changed) {
    const declarations = Object.entries(projectColorProperties)
      .filter(([token]) => colors[token])
      .map(([token, property]) => `  ${property}: ${colors[token]};`)
      .join('\n')
    const split = 'div:has(> button + [aria-hidden="true"] + button)'
    const branch = 'button:has(> [data-slot="select-label"] + [data-slot="select-icon"])'
    const open = ':is([data-popup-open], [aria-expanded="true"])'
    const enabled = ':not(:disabled):not([aria-disabled="true"])'
    // The app ships its important hover rules in the utilities layer.
    const rule = `/* Theme Editor: project colors */
${card} {
${declarations}
  --theme-editor-project-tint: rgb(0 0 0 / 3.5%);
  --theme-editor-project-row: var(--theme-editor-project-row-hover, var(--theme-editor-project-tint));
}
.dark ${card} {
  --theme-editor-project-tint: rgb(255 255 255 / 8%);
}
@layer components {
  ${card} ${split}:is(:hover, :has(> button:focus-visible)),
  ${card} ${branch}:is(:hover, :focus-visible) {
    background-color: var(--theme-editor-project-row) !important;
  }
  ${card} :is(button:not(${branch}), a[href], [role="button"], [data-slot="select-label"], [data-slot="select-icon"])${enabled}:not(${open}):is(:hover, :focus-visible) {
    background-color: var(--theme-editor-project-hover, var(--theme-editor-project-tint)) !important;
  }
  ${card} ${split}:has(> button${open}) {
    background-color: var(--theme-editor-project-row) !important;
  }
  ${card} ${split} > button${open},
  ${card} ${branch}${open} {
    background-color: var(--theme-editor-project-menu-open, var(--theme-editor-project-tint)) !important;
  }
}
/* Theme Editor: end project colors */`
    if (projectColorBlock.test(result)) result = result.replace(projectColorBlock, rule)
    else if (legacyHoverRule.test(result)) result = result.replace(legacyHoverRule, rule)
    else result = (result ? result + '\n\n' : '') + rule
  }

  return result || css
}
