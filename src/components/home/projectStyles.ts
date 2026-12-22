// Block color and artwork per project, shared by the homepage and project pages.
// `color` is the homepage block; `hero` is the title block on the project page.
export type ProjectStyle = { color: string; hero: string; wide?: boolean; art?: string; count?: string; soon?: boolean }

export const projectStyles: Record<string, ProjectStyle> = {
  'do-you-see-me': { color: 'pink', hero: 'lime', wide: true, art: 'eyes' },
  'genuary-2027': { color: 'forest', hero: 'purple', art: 'count', count: '27', soon: true },
  'genuary-2026': { color: 'purple', hero: 'orange', art: 'count', count: '26' },
  'sooper-grid': { color: 'orange', hero: 'lime', art: 'grid' },
  'moxtile-variable': { color: 'forest', hero: 'orange', art: 'moxtile' },
  'outpost-mono': { color: 'aqua', hero: 'forest', wide: true, art: 'outpost' }
}
