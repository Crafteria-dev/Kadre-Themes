# Thèmes de Kadre

Le catalogue des thèmes de [Kadre](https://platogames.fr/telechargement), l'éditeur vidéo gratuit de PlatoGame. Un thème peut ajouter des transitions, des intros, des styles de titres, des sons, des musiques, des images, des polices et des couleurs pour l'interface.

Dans Kadre : onglet **Thèmes**, puis **Découvrir** pour ce catalogue, ou **Lien ou fichier** pour ajouter un thème qui vient d'ailleurs.

## Créer un thème

Un thème est un dossier avec un fichier `theme.json`. Aucune installation : un éditeur de texte suffit.

```json
{
  "id": "mon-theme",
  "name": "Mon thème",
  "version": 1,
  "author": "Ton pseudo",
  "desc": "Une phrase qui dit ce qu'il apporte.",
  "ui": { "accent": "#c2410c", "bg": "#14100d" },
  "transitions": [
    { "id": "mon-theme-fondu", "name": "Fondu chaud", "glsl": "vec4 transition(vec2 uv){ vec4 c = mix(getFrom(uv), getTo(uv), progress); return vec4(c.rgb + vec3(0.3, 0.1, 0.0) * sin(progress * PI), c.a); }" }
  ],
  "titles": [
    { "id": "mon-theme-titre", "name": "Gros titre", "animIn": "pop", "text": { "content": "TON TITRE", "size": 120, "bold": true, "color": "#ffffff" } }
  ]
}
```

Tout est facultatif, sauf `id`, `name` et `version`. L'identifiant s'écrit en minuscules, avec des chiffres et des tirets.

### Ce qu'on peut mettre dedans

| Clé | Contenu |
|---|---|
| `ui` | Couleurs de Kadre en `#rrggbb` : `accent`, `bg`, `panel`, `panel2`, `elev`, `elev2`, `line`, `line2`, `text`, `text2`, `muted`. Le texte doit rester lisible sur le fond, sinon le thème est refusé. |
| `transitions` | `id`, `name`, `glsl`, et en option `sound` (un son de Kadre ou du thème). Le code contient `vec4 transition(vec2 uv)` et dispose de `getFrom(uv)`, `getTo(uv)`, `progress` (0 à 1), `aspect()`, `ease(t)`, `hash(v)`, `noise(v)` et `PI`. |
| `intros` | Comme une transition, avec `vec4 intro(vec2 uv)`, `tex(uv)` pour l'image du clip et `uColor` pour la couleur choisie. `dur` donne la durée, `colors` les couleurs proposées. |
| `titles` | Styles de titres. `sub: true` les propose aussi pour les sous-titres automatiques. |
| `files` | Sons, musiques et images du thème : `p` (chemin), `cat` (`sfx`, `jingle`, `music`, `image` ou `anim`), `sub`, `name`, `size` (taille exacte en octets). |
| `sounds` | Sons à utiliser dans les transitions et intros : `id` (`mon-theme:pop`), `name`, `file`. |
| `fonts` | Polices : `family` et `file`. |

Pour des exemples complets : [`cinema`](cinema/theme.json) (transitions, intros et titres), [`arcade`](arcade/theme.json) (avec des sons) et [`ocean`](ocean/theme.json) (couleurs seules).

Un thème ne contient jamais de programme : Kadre n'exécute que l'effet d'image, sur la carte graphique, après l'avoir vérifié. Les boucles `while` et les lignes `#` sont refusées.

### L'essayer

Compresse le dossier en `.zip` et ouvre-le dans Kadre avec **Thèmes, Lien ou fichier**. Tu peux aussi renommer le `.zip` en `.kadretheme`.

### Le partager

- **Chez toi** : mets le dossier sur GitHub et donne le lien du dossier. Il se colle dans **Lien ou fichier**.
- **Dans ce catalogue** : ouvre une *pull request* avec ton dossier, au même nom que son `id`. Le contrôle se lance tout seul ; tu peux aussi le lancer avec `node outils/verifier.mjs`.

Le catalogue n'accepte que ce que tu as le droit de partager : pas d'image, de son, de musique ou de logo tiré d'un jeu, d'un film ou d'une marque. Si ton thème contient des fichiers, ajoute un `CREDITS.md` qui dit d'où vient chacun et sous quelle licence.

## Pour ceux qui tiennent le catalogue

- `node outils/verifier.mjs` vérifie tous les thèmes et réécrit `catalogue.json`. Sur `main`, GitHub le fait après chaque changement.
- Pour qu'un thème se mette à jour chez les gens, augmente son `version`.
- Les thèmes de Crafteria-dev s'écrivent dans `outils/sources.mjs`, puis `node outils/construire.mjs`.
- `outils/regles.mjs` est une copie des règles de Kadre (`src/shared/theme.ts`).

## Licence

Le code des thèmes de Crafteria-dev est en [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.fr) : tu peux le reprendre dans le tien. Pour les autres thèmes, voir leur `CREDITS.md`.
