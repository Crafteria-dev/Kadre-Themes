// Écrit le theme.json des thèmes maintenus dans sources.mjs (transitions, intros, titres et couleurs écrits à la main).
// Les fichiers sons listés dans « sons » sont rangés dans <thème>/sons.
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { themes } from './sources.mjs'

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
for (const t of Object.values(themes)) {
  const dir = path.join(racine, t.id)
  fs.mkdirSync(dir, { recursive: true })
  const { sons = [], ...m } = t
  if (sons.length) {
    const chemin = (s) => `${s.d ?? 'sons'}/${s.f}`
    m.files = sons.map((s) => ({ p: chemin(s), cat: 'sfx', sub: s.sub ?? 'Sons', name: s.name, size: fs.statSync(path.join(dir, chemin(s))).size, vol: s.vol ?? 0.7 }))
    m.sounds = sons.map((s) => ({ id: `${t.id}:${s.f.replace(/\.\w+$/, '')}`, name: s.name, file: chemin(s) }))
  }
  fs.writeFileSync(path.join(dir, 'theme.json'), JSON.stringify(m, null, 1) + '\n')
}
console.log(Object.keys(themes).join(', '))
