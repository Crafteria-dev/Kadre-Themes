// Thèmes « code » du catalogue : transitions, intros, titres et couleurs écrits à la main.
// node outils/construire.mjs les transforme en <thème>/theme.json.
const texte = (o) => ({ bold: true, shadowOpacity: 0, ...o })

export const themes = {
  arcade: {
    id: 'arcade', name: 'Arcade', version: 1, author: 'Crafteria-dev',
    desc: 'Gros pixels, écran cathodique, sons 8 bits et couleurs de borne d’arcade.',
    sons: [
      { f: 'piece.ogg', name: 'Pièce' }, { f: 'saut.ogg', name: 'Saut' }, { f: 'laser.ogg', name: 'Laser' }, { f: 'explosion.ogg', name: 'Explosion' }, { f: 'bonus.ogg', name: 'Bonus' },
      { f: 'vie.ogg', name: 'Vie en plus' }, { f: 'niveau.ogg', name: 'Niveau supérieur' }, { f: 'victoire.ogg', name: 'Victoire' }, { f: 'defaite.ogg', name: 'Perdu' }, { f: 'valider.ogg', name: 'Valider' }
    ],
    ui: { accent: '#ff4f9a', bg: '#0b0716', panel: '#130c24', panel2: '#190f30', elev: '#22153f', elev2: '#2d1c52', line: '#2a1b4b', line2: '#3b2768', text: '#f2ecff', text2: '#c9bce6', muted: '#9a89c0' },
    transitions: [
      { id: 'arcade-pixels', name: 'Pixels au hasard', sound: 'arcade:bonus', glsl: `vec4 transition(vec2 uv){ float n = 18.0; vec2 g = vec2(floor(n * aspect()), n); vec2 c = floor(uv * g); float r = hash(c); float k = smoothstep(r - 0.05, r + 0.05, progress * 1.1 - 0.05);
  float flash = k * (1.0 - k) * 4.0; vec4 a = getFrom(uv), b = getTo(uv); vec4 m = mix(a, b, step(0.5, k)); return vec4(m.rgb + flash * vec3(1.0, 0.3, 0.6) * 0.7, max(m.a, flash)); }` },
      { id: 'arcade-chute', name: 'Colonnes qui tombent', sound: 'arcade:laser', glsl: `vec4 transition(vec2 uv){ float n = floor(14.0 * aspect()); float c = floor(uv.x * n); float d = hash(vec2(c, 3.0)) * 0.45; float p = clamp((progress - d) / 0.55, 0.0, 1.0); p = p * p;
  vec2 q = vec2(uv.x, uv.y - p); return q.y >= 0.0 ? getFrom(q) : getTo(uv); }` },
      { id: 'arcade-cathodique', name: 'Écran cathodique', sound: 'glitch-vhs', glsl: `vec4 transition(vec2 uv){ float k = sin(progress * PI); vec2 d = uv - 0.5; vec2 q = 0.5 + d * (1.0 + dot(d, d) * k * 0.7); float s = 0.006 * k;
  vec4 a = vec4(getFrom(q + vec2(s, 0.0)).r, getFrom(q).g, getFrom(q - vec2(s, 0.0)).b, getFrom(q).a); vec4 b = vec4(getTo(q + vec2(s, 0.0)).r, getTo(q).g, getTo(q - vec2(s, 0.0)).b, getTo(q).a);
  vec4 c = mix(a, b, smoothstep(0.42, 0.58, progress)); float ln = 0.75 + 0.25 * sin(uv.y * 540.0); return vec4(c.rgb * mix(1.0, ln, k) * (1.0 + 0.35 * k), c.a); }` },
      { id: 'arcade-serpentin', name: 'Serpentin', sound: 'arcade:saut', glsl: `vec4 transition(vec2 uv){ float rows = 8.0; float cols = floor(rows * aspect()); vec2 c = floor(uv * vec2(cols, rows)); float x = mod(c.y, 2.0) < 1.0 ? c.x : cols - 1.0 - c.x; float i = (c.y * cols + x) / (rows * cols);
  float t = progress * 1.08; float head = smoothstep(0.05, 0.0, abs(t - i - 0.02)); vec4 m = i < t ? getTo(uv) : getFrom(uv); return vec4(mix(m.rgb, vec3(0.35, 1.0, 0.75), head * step(i, t)), m.a); }` },
      { id: 'arcade-etoile', name: 'Étoile qui s’ouvre', sound: 'arcade:piece', thumb: 0.35, glsl: `float etoile(vec2 p, float r){ float a = atan(p.x, p.y); float k = PI / 5.0; float s = abs(mod(a + k, 2.0 * k) - k); float e = length(p); return e * (cos(s) + sin(s) * 1.35) - r; }
vec4 transition(vec2 uv){ vec2 q = (uv - 0.5) * vec2(aspect(), 1.0); float e = ease(progress); float a = e * 1.2; q = vec2(cos(a) * q.x - sin(a) * q.y, sin(a) * q.x + cos(a) * q.y); float R = e * length(vec2(aspect(), 1.0)) * 1.3; float d = etoile(q, R);
  vec4 c = mix(getTo(uv), getFrom(uv), smoothstep(-0.003, 0.003, d)); float bord = smoothstep(0.03, 0.0, abs(d)) * step(0.001, progress) * step(progress, 0.999); return vec4(mix(c.rgb, vec3(1.0, 0.85, 0.3), bord), max(c.a, bord)); }` }
    ],
    titles: [
      { id: 'arcade-score', name: 'Meilleur score', cat: 'Arcade', y: -0.32, animIn: 'pop', animOut: 'zoomIn', text: texte({ content: 'MEILLEUR SCORE', size: 96, font: 'Bebas Neue', bold: false, letterSpacing: 6, color: '#ffe45c', strokeWidth: 8, strokeColor: '#2b0f52' }) },
      { id: 'arcade-pret', name: 'Prêt ?', cat: 'Arcade', animIn: 'bounce', animOut: 'zoomIn', duration: 1.5, text: texte({ content: 'PRÊT ?', size: 180, font: 'Bebas Neue', bold: false, color: '#ffffff', strokeWidth: 10, strokeColor: '#ff4f9a' }) },
      { id: 'arcade-sous', name: 'Sous-titre arcade', cat: 'Arcade', sub: true, y: 0.3, animIn: 'pop', text: texte({ content: 'Ton sous-titre', size: 64, color: '#7dffd4', strokeWidth: 7, strokeColor: '#1b0c33' }) }
    ]
  },

  cinema: {
    id: 'cinema', name: 'Cinéma', version: 1, author: 'Crafteria-dev',
    desc: 'Rideau rouge, vieille télé, bandes noires et titres sobres de film.',
    transitions: [
      { id: 'cinema-bandes', name: 'Bandes noires', sound: 'whoosh-grave', glsl: `vec4 transition(vec2 uv){ float k = progress < 0.5 ? ease(progress * 2.0) : 1.0 - ease(progress * 2.0 - 1.0); vec4 c = progress < 0.5 ? getFrom(uv) : getTo(uv); float d = abs(uv.y - 0.5) * 2.0; float m = smoothstep(1.0 - k - 0.004, 1.0 - k, d); return mix(c, vec4(0.0, 0.0, 0.0, 1.0), m); }` },
      { id: 'cinema-reflet', name: 'Reflet d’objectif', sound: 'whoosh-inverse', glsl: `vec4 transition(vec2 uv){ float k = sin(progress * PI); vec4 c = mix(getFrom(uv), getTo(uv), smoothstep(0.35, 0.65, progress)); float x = mix(-0.2, 1.2, progress); float d = abs(uv.x - x);
  float raie = exp(-abs(uv.y - 0.5) * 60.0) * exp(-d * 2.2); float halo = exp(-length((uv - vec2(x, 0.5)) * vec2(aspect(), 1.0)) * 5.0); vec3 l = vec3(0.45, 0.7, 1.0) * raie * 1.6 + vec3(1.0, 0.92, 0.8) * halo; float g = k * clamp(raie + halo, 0.0, 1.0); return vec4(c.rgb + l * k, max(c.a, g)); }` },
      { id: 'cinema-bobine', name: 'Fin de bobine', sound: 'glitch', glsl: `vec4 transition(vec2 uv){ float k = sin(progress * PI); float s = floor(progress * 24.0); vec2 q = uv + vec2(hash(vec2(s, 1.0)) - 0.5, hash(vec2(s, 2.0)) - 0.5) * 0.02 * k; vec4 c = progress < 0.5 ? getFrom(q) : getTo(q);
  float b = noise(uv * vec2(aspect(), 1.0) * 3.0 + s * 0.7); float brule = smoothstep(1.0 - k * 0.9, 1.15 - k * 0.7, b + 0.25 * k); vec3 feu = mix(vec3(1.0, 0.45, 0.08), vec3(1.0, 0.97, 0.85), brule); float ray = step(0.997, hash(vec2(floor(uv.x * 400.0), s))) * k * 0.5; return vec4(mix(c.rgb, feu, brule) + ray, max(c.a, brule)); }` },
      { id: 'cinema-volet', name: 'Volet doux', sound: 'whoosh', glsl: `vec4 transition(vec2 uv){ float a = (uv.x * aspect() + uv.y * 0.35) / (aspect() + 0.35); float m = smoothstep(progress * 1.3 - 0.3, progress * 1.3, a); vec4 f = getFrom(uv - vec2(0.03 * (1.0 - m), 0.0)); return mix(getTo(uv), f, m); }` }
    ],
    shaders: {
      tele: `float boite(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
float doux(float t){ t = clamp(t, 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
vec4 intro(vec2 uv){ float A = aspect(); float z = doux((progress - 0.5) / 0.5); vec2 p = (uv - 0.5) * vec2(A, 1.0); float px = 1.5 / uRes.y; float demi = 0.26 * min(1.0, A * 0.95); vec2 ec = vec2(demi * 1.25, demi); vec2 ce = vec2(-demi * 0.22, 0.0);
  float zf = max(A * 0.5 / ec.x, 0.5 / ec.y) * 1.05; float Z = mix(1.0, zf, z); vec2 s = ce * z + p / Z; float a = px / Z; vec3 mur = mix(vec3(0.16, 0.13, 0.12), vec3(0.08, 0.06, 0.07), uv.y); vec3 c = mur;
  vec2 co = vec2(demi * 1.75, demi * 1.28); float ant = min(abs(s.x * 0.8 + (s.y + co.y) * 0.9 - 0.0), abs(s.x * -0.8 + (s.y + co.y) * 0.9)) - 0.004; if (s.y < -co.y && s.y > -co.y - demi * 0.7) c = mix(c, vec3(0.6), smoothstep(a, -a, ant));
  float d = boite(s, co, demi * 0.16); vec3 bois = uColor * (0.8 + 0.2 * noise(vec2(s.x * 14.0, s.y * 120.0))) * (0.85 + 0.25 * smoothstep(co.y, -co.y, s.y)); c = mix(c * (1.0 - 0.5 * exp(-max(d, 0.0) * 14.0)), bois, smoothstep(a, -a, d));
  float cadre = boite(s - ce, ec + demi * 0.09, demi * 0.2); c = mix(c, vec3(0.07, 0.07, 0.08), smoothstep(a, -a, cadre));
  for (int i = 0; i < 2; i++) { vec2 b = s - vec2(co.x - demi * 0.26, -demi * 0.75 + float(i) * demi * 0.5); float r = length(b) - demi * 0.13; c = mix(c, vec3(0.82, 0.78, 0.7) * (0.75 + 0.25 * smoothstep(0.1, -0.1, b.y)), smoothstep(a, -a, r)); c = mix(c, vec3(0.15), smoothstep(a, -a, boite(b, vec2(demi * 0.02, demi * 0.1), 0.0))); }
  for (int i = 0; i < 5; i++) { float g = boite(s - vec2(co.x - demi * 0.26, demi * 0.35 + float(i) * demi * 0.13), vec2(demi * 0.17, demi * 0.022), 0.004); c = mix(c, vec3(0.1), smoothstep(a, -a, g)); }
  float on = clamp((progress - 0.25) / 0.12, 0.0, 1.0); vec2 e = s - ce; float ecr = boite(e, ec, demi * 0.16 * (1.0 - z)); vec2 q = 0.5 + e / (vec2(A, 1.0) * mix(max(ec.x * 2.0 / A, ec.y * 2.0), 1.0 / zf, z)); vec4 v = texc(q);
  vec3 im = unpre(v) * v.a; float neige = hash(floor(q * uRes / 3.0) + floor(progress * 90.0)); im = mix(vec3(neige), im, smoothstep(0.35, 0.95, on)); im *= mix(0.88 + 0.12 * sin(q.y * 700.0), 1.0, z); float ligne = smoothstep(on * ec.y + 0.002, on * ec.y - 0.002, abs(e.y)); im = mix(vec3(0.03, 0.035, 0.04), im + (1.0 - on) * 0.8, ligne * step(0.001, on));
  c = mix(c, im, smoothstep(a, -a, ecr)); c = mix(c, c + 0.12 * (1.0 - z), smoothstep(a, -a, ecr) * smoothstep(0.02, 0.0, abs(e.x + e.y * 0.6 + demi * 0.5) - 0.03)); vec4 fin = tex(uv); return mix(vec4(c, 1.0), fin, smoothstep(0.93, 1.0, progress)); }`,
      rideau: `vec4 intro(vec2 uv){ vec4 v = tex(uv); float p = clamp((progress - 0.12) / 0.88, 0.0, 1.0); p = p * p * (3.0 - 2.0 * p); float x = abs(uv.x - 0.5) * 2.0; float bord = p * 1.12 - (1.0 - uv.y) * 0.04 * sin(p * PI); float larg = max(1.0 - bord, 0.02); float u = (x - bord) / larg;
  float plis = 0.5 + 0.5 * sin(u * 34.0 + sin(uv.y * 5.0 + p * 6.0) * 0.6); vec3 t = uColor * (0.35 + 0.75 * plis * plis) * (0.75 + 0.3 * (1.0 - uv.y)); float bas = smoothstep(0.93, 0.945, uv.y); t = mix(t, vec3(0.85, 0.66, 0.25) * (0.6 + 0.5 * plis), bas); float m = smoothstep(bord - 0.002, bord + 0.002, x);
  float ombre = 1.0 - 0.45 * smoothstep(0.14, 0.0, bord - x) * step(x, bord) * (1.0 - p); vec4 fond = vec4(v.rgb * ombre, v.a); return mix(fond, vec4(t, 1.0), m); }`
    },
    intros: [
      { id: 'cinema-tele', name: 'Vieille télé', glslRef: 'tele', dur: 2.6, powerAt: 0.25, sound: 'glitch-vhs', colors: [{ name: 'Noyer', hex: '#7a4a2b' }, { name: 'Rouge', hex: '#b3322e' }, { name: 'Vert d’eau', hex: '#5f9c8f' }, { name: 'Crème', hex: '#d8c7a0' }] },
      { id: 'cinema-rideau', name: 'Rideau de théâtre', glslRef: 'rideau', dur: 2.2, sound: 'whoosh-swing', colors: [{ name: 'Rouge', hex: '#a3141d' }, { name: 'Bleu nuit', hex: '#1c2f6b' }, { name: 'Vert', hex: '#1f5a3c' }, { name: 'Noir', hex: '#26262b' }] }
    ],
    titles: [
      { id: 'cinema-ouverture', name: 'Titre d’ouverture', cat: 'Cinéma', animIn: 'blur', animOut: 'blur', duration: 4, text: texte({ content: 'LE TITRE', size: 120, font: 'Georgia', bold: false, letterSpacing: 26, color: '#f4efe4' }) },
      { id: 'cinema-lieu', name: 'Lieu et date', cat: 'Cinéma', x: -0.28, y: 0.34, animIn: 'typewriter', animOut: 'fade', duration: 4, text: texte({ content: 'PARIS\n6 h 42', size: 46, align: 'left', font: 'Courier New', letterSpacing: 4, shadowOpacity: 0.6, shadowBlur: 10 }) },
      { id: 'cinema-dialogue', name: 'Sous-titre de film', cat: 'Cinéma', sub: true, y: 0.42, text: texte({ content: 'Ton dialogue ici', size: 50, bold: false, italic: true, color: '#fff3c4', shadowOpacity: 0.9, shadowBlur: 8 }) }
    ]
  },

  neon: {
    id: 'neon', name: 'Néon', version: 1, author: 'Crafteria-dev',
    desc: 'Tubes lumineux, halos et interface bleu nuit.',
    ui: { accent: '#0a94d6', bg: '#050914', panel: '#0a1122', panel2: '#0d162b', elev: '#132038', elev2: '#1a2b4a', line: '#172644', line2: '#22365c', text: '#e8f4ff', text2: '#b3c9e4', muted: '#7f97b8' },
    transitions: [
      { id: 'neon-balayage', name: 'Tube lumineux', sound: 'whoosh', glsl: `vec4 transition(vec2 uv){ float e = ease(progress); float x = mix(-0.15, 1.15, e); float d = uv.x + (uv.y - 0.5) * 0.18 - x; vec4 c = d < 0.0 ? getTo(uv) : getFrom(uv); float g = exp(-abs(d) * 26.0); float t = exp(-abs(d) * 220.0); vec3 l = vec3(0.1, 0.75, 1.0) * g + vec3(1.0) * t; return vec4(c.rgb + l, max(c.a, clamp(g + t, 0.0, 1.0))); }` },
      { id: 'neon-anneaux', name: 'Anneaux', sound: 'whoosh-inverse', glsl: `vec4 transition(vec2 uv){ float r = length((uv - 0.5) * vec2(aspect(), 1.0)); float R = ease(progress) * (length(vec2(aspect(), 1.0)) * 0.5 + 0.35); vec4 c = r < R - 0.24 ? getTo(uv) : getFrom(uv); vec3 l = vec3(0.0); float a = 0.0;
  for (int i = 0; i < 4; i++) { float d = abs(r - R + float(i) * 0.08); float g = exp(-d * 60.0); vec3 t = i < 1 ? vec3(0.1, 0.8, 1.0) : i < 2 ? vec3(0.45, 0.4, 1.0) : i < 3 ? vec3(1.0, 0.2, 0.75) : vec3(1.0, 0.75, 0.3); l += t * g * 1.3; a += g; } float k = smoothstep(0.0, 0.05, progress) * smoothstep(1.0, 0.95, progress); return vec4(c.rgb + l * k, max(c.a, clamp(a * k, 0.0, 1.0))); }` },
      { id: 'neon-gresille', name: 'Enseigne qui grésille', sound: 'glitch', glsl: `vec4 transition(vec2 uv){ float s = floor(progress * 22.0); float h = hash(vec2(s, 4.0)); float choix = step(1.0 - smoothstep(0.1, 0.9, progress), h); if (progress < 0.06) choix = 0.0; if (progress > 0.94) choix = 1.0; vec4 c = mix(getFrom(uv), getTo(uv), choix); float k = sin(progress * PI); float eclat = (0.5 + 0.8 * hash(vec2(s, 9.0))) ; return vec4(mix(c.rgb, c.rgb * eclat + vec3(0.02, 0.09, 0.14) * c.a, k), c.a); }` }
    ],
    titles: [
      { id: 'neon-enseigne', name: 'Enseigne', cat: 'Néon', animIn: 'fade', animOut: 'fade', animLoop: 'blink', text: texte({ content: 'OUVERT', size: 150, color: '#eafcff', shadowColor: '#19c8ff', shadowBlur: 46, shadowY: 0, shadowOpacity: 1, letterSpacing: 8 }) },
      { id: 'neon-rose', name: 'Néon rose', cat: 'Néon', animIn: 'zoomOut', animOut: 'fade', text: texte({ content: 'CE SOIR', size: 140, color: '#fff0fb', shadowColor: '#ff2bb5', shadowBlur: 46, shadowY: 0, shadowOpacity: 1, letterSpacing: 6 }) },
      { id: 'neon-sous', name: 'Sous-titre néon', cat: 'Néon', sub: true, y: 0.32, animIn: 'pop', text: texte({ content: 'Ton sous-titre', size: 62, color: '#ffffff', shadowColor: '#19c8ff', shadowBlur: 26, shadowY: 0, shadowOpacity: 1 }) }
    ]
  },

  bruitages: {
    id: 'bruitages', name: 'Bruitages', version: 1, author: 'Crafteria-dev',
    desc: 'Souffles, impacts, clics, papier et appareil photo, libres de droits même pour une vidéo payée.',
    sons: [
      { d: 'sons', f: 'souffle-court.ogg', name: 'Souffle court', sub: 'Souffles' },
      { d: 'sons', f: 'souffle-doux.ogg', name: 'Souffle doux', sub: 'Souffles' },
      { d: 'sons', f: 'envoi.ogg', name: 'Envoi', sub: 'Souffles' },
      { d: 'enregistrements', f: 'souffle-profond.mp3', name: 'Souffle profond', sub: 'Souffles' },
      { d: 'enregistrements', f: 'glissement.mp3', name: 'Glissement', sub: 'Souffles' },
      { d: 'enregistrements', f: 'souffles-cartoon.mp3', name: 'Souffles de dessin animé', sub: 'Souffles' },
      { d: 'enregistrements', f: 'baton.mp3', name: 'Bâton dans l’air', sub: 'Souffles' },
      { d: 'enregistrements', f: 'coup-epee.mp3', name: 'Coup d’épée', sub: 'Souffles' },
      { d: 'enregistrements', f: 'impact-doux.mp3', name: 'Impact doux', sub: 'Impacts' },
      { d: 'enregistrements', f: 'impact-cinema.mp3', name: 'Impact de cinéma', sub: 'Impacts' },
      { d: 'sons', f: 'coup-sourd.ogg', name: 'Coup sourd', sub: 'Impacts' },
      { d: 'sons', f: 'choc.ogg', name: 'Choc', sub: 'Impacts' },
      { d: 'sons', f: 'revelation.ogg', name: 'Révélation', sub: 'Impacts' },
      { d: 'sons', f: 'montee.ogg', name: 'Montée', sub: 'Impacts' },
      { d: 'sons', f: 'montee-choc.ogg', name: 'Montée puis choc', sub: 'Impacts' },
      { d: 'sons', f: 'lame.ogg', name: 'Éclat de lame', sub: 'Impacts' },
      { d: 'sons', f: 'clic-souris.ogg', name: 'Clic de souris', sub: 'Écran' },
      { d: 'sons', f: 'touche.ogg', name: 'Touche', sub: 'Écran' },
      { d: 'sons', f: 'clavier.ogg', name: 'Clavier', sub: 'Écran' },
      { d: 'sons', f: 'tic.ogg', name: 'Tic', sub: 'Écran' },
      { d: 'sons', f: 'erreur.ogg', name: 'Erreur', sub: 'Écran' },
      { d: 'sons', f: 'toc-toc.ogg', name: 'Toc toc', sub: 'Écran' },
      { d: 'sons', f: 'photo.ogg', name: 'Appareil photo', sub: 'Objets' },
      { d: 'sons', f: 'rafale-photo.ogg', name: 'Rafale photo', sub: 'Objets' },
      { d: 'sons', f: 'papier.ogg', name: 'Papier qui glisse', sub: 'Objets' },
      { d: 'sons', f: 'page-suivante.ogg', name: 'Page suivante', sub: 'Objets' },
      { d: 'sons', f: 'page-retour.ogg', name: 'Page précédente', sub: 'Objets' },
      { d: 'sons', f: 'tiroir-ouvert.ogg', name: 'Tiroir ouvert', sub: 'Objets' },
      { d: 'sons', f: 'tiroir-ferme.ogg', name: 'Tiroir fermé', sub: 'Objets' },
      { d: 'sons', f: 'bouchon.ogg', name: 'Bouchon', sub: 'Objets' },
      { d: 'sons', f: 'ciseaux.ogg', name: 'Ciseaux', sub: 'Objets' },
    ]
  },

  ocean: { id: 'ocean', name: 'Océan', version: 1, author: 'Crafteria-dev', desc: 'Interface bleu profond et turquoise.', ui: { accent: '#0f9384', bg: '#071318', panel: '#0c1c23', panel2: '#10242c', elev: '#163039', elev2: '#1d3e49', line: '#193640', line2: '#254a56', text: '#e6f4f4', text2: '#b2cdd0', muted: '#7d9ea3' } },
  foret: { id: 'foret', name: 'Forêt', version: 1, author: 'Crafteria-dev', desc: 'Interface vert sombre et mousse, douce pour les yeux.', ui: { accent: '#478f40', bg: '#0b120c', panel: '#111a12', panel2: '#152117', elev: '#1c2c1f', elev2: '#253a29', line: '#203324', line2: '#2f4934', text: '#eaf3e8', text2: '#bccfb9', muted: '#879e85' } }
}
