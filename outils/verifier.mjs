// Vérifie chaque thème avec les mêmes règles que Kadre, puis écrit catalogue.json et les fichiers .kadretheme manquants.
//   node outils/verifier.mjs            vérifie et met à jour catalogue.json
//   node outils/verifier.mjs --controle vérifie seulement (pull request)
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { cleanManifest } from './regles.mjs'

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const controle = process.argv.includes('--controle')
// noms de marques : on ne partage pas ici les images et les sons d'un jeu ou d'un film
const MARQUES = /nintendo|mario|zelda|pok[eé]mon|kirby|splatoon|minecraft|fortnite|disney|marvel|star ?wars|sega|sonic|playstation|xbox/i
const erreurs = []
const themes = []

const lister = (d, base = '') =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? lister(path.join(d, e.name), base + e.name + '/') : [base + e.name]))

for (const d of fs.readdirSync(racine, { withFileTypes: true })) {
  if (!d.isDirectory() || d.name.startsWith('.') || d.name === 'outils') continue
  const dir = path.join(racine, d.name)
  const err = (m) => erreurs.push(`${d.name} : ${m}`)
  let m
  try {
    m = cleanManifest(JSON.parse(fs.readFileSync(path.join(dir, 'theme.json'), 'utf8')))
  } catch (e) {
    err(e.message)
    continue
  }
  if (m.id !== d.name) err(`l’identifiant « ${m.id} » doit être le nom du dossier`)
  if (!m.author) err('« author » manque')
  for (const f of m.files) {
    const p = path.join(dir, f.p)
    if (!fs.existsSync(p)) err(`fichier absent : ${f.p}`)
    else if (fs.statSync(p).size !== f.size) err(`${f.p} : taille ${fs.statSync(p).size}, ${f.size} annoncée`)
  }
  const connus = new Set([...m.files.map((f) => f.p), 'theme.json', 'CREDITS.md', 'LISEZMOI.md'])
  for (const f of lister(dir)) if (!connus.has(f)) err(`fichier non déclaré dans theme.json : ${f}`)
  if (m.files.length && !fs.existsSync(path.join(dir, 'CREDITS.md'))) err('CREDITS.md manque : indique d’où vient chaque fichier et sa licence')
  for (const x of [...m.transitions, ...m.intros, ...m.titles, ...m.sounds]) if (!x.id.startsWith(m.id + '-') && !x.id.startsWith(m.id + ':')) err(`« ${x.id} » doit commencer par « ${m.id}- »`)
  const marque = MARQUES.exec(JSON.stringify([m.name, m.desc, m.files.map((f) => [f.p, f.name]), m.titles, m.transitions.map((t) => t.name), m.intros.map((t) => t.name), m.sounds]))
  if (marque) err(`le nom « ${marque[0]} » est une marque : pas de contenu protégé dans ce catalogue`)
  const n = (k, un, des) => (k ? [`${k} ${k > 1 ? des : un}`] : [])
  const nb = (...c) => m.files.filter((f) => c.includes(f.cat)).length
  themes.push({
    id: m.id, name: m.name, author: m.author, desc: m.desc, version: m.version,
    size: m.files.reduce((a, f) => a + f.size, 0),
    tags: [...n(m.transitions.length, 'transition', 'transitions'), ...n(m.intros.length, 'intro', 'intros'), ...n(m.titles.length, 'style de titre', 'styles de titres'), ...n(nb('sfx', 'jingle'), 'son', 'sons'), ...n(nb('music'), 'musique', 'musiques'), ...n(nb('image', 'anim'), 'image', 'images'), ...n(m.fonts.length, 'police', 'polices'), ...(m.ui ? ['couleurs'] : [])],
    ...(m.ui ? { colors: [m.ui.bg, m.ui.elev2, m.ui.accent].filter(Boolean) } : {})
  })
}
if (erreurs.length) {
  console.error('À corriger :\n- ' + erreurs.join('\n- '))
  process.exit(1)
}
themes.sort((a, b) => a.name.localeCompare(b.name, 'fr'))
if (!controle) fs.writeFileSync(path.join(racine, 'catalogue.json'), JSON.stringify({ themes }, null, 1) + '\n')
console.log(`${themes.length} thèmes vérifiés : ${themes.map((t) => t.name).join(', ')}`)
