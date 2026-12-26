// Copie des règles de Kadre (src/shared/theme.ts) : ne pas modifier ici.
// ../kadre/src/shared/theme.ts
const UI_KEYS = [
	"accent",
	"bg",
	"panel",
	"panel2",
	"elev",
	"elev2",
	"line",
	"line2",
	"text",
	"text2",
	"muted"
];
const THEME_LIMITS = {
	files: 800,
	total: 7e8,
	glsl: 3e4,
	manifest: 2e6
};
const EXT = {
	image: [
		"png",
		"jpg",
		"jpeg",
		"webp",
		"gif"
	],
	anim: [
		"mp4",
		"webm",
		"mov",
		"gif",
		"webp",
		"png"
	],
	sfx: [
		"mp3",
		"ogg",
		"wav",
		"m4a",
		"flac"
	],
	music: [
		"mp3",
		"ogg",
		"wav",
		"m4a",
		"flac"
	],
	jingle: [
		"mp3",
		"ogg",
		"wav",
		"m4a",
		"flac"
	],
	font: [
		"ttf",
		"otf",
		"woff",
		"woff2"
	]
};
const ID = /^[a-z0-9][a-z0-9-]{1,47}$/;
const ITEM = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
const SOUND = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,95}$/;
const HEX = /^#[0-9a-fA-F]{6}$/;
const RESERVED = /^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i;
var ThemeError = class extends Error {};
const fail = (m) => {
	throw new ThemeError(m);
};
const obj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
const list = (v, what, max) => {
	if (v === void 0 || v === null) return [];
	if (!Array.isArray(v)) return fail(`« ${what} » doit être une liste`);
	if (v.length > max) fail(`« ${what} » : ${max} éléments maximum`);
	return v.filter(obj);
};
const str = (v, max) => typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";
const num = (v, min, max, def) => typeof v === "number" && isFinite(v) ? Math.min(max, Math.max(min, v)) : def;
/** chemin relatif sans piège : ni « .. », ni chemin absolu, ni nom réservé de Windows */
function safeRel(p) {
	if (typeof p !== "string" || !p || p.length > 200) return fail("nom de fichier incorrect");
	for (const part of p.split("/")) if (!part || part === "." || part === ".." || /[\\:*?"<>|\u0000-\u001f]/.test(part) || /[. ]$/.test(part) || RESERVED.test(part)) fail(`nom de fichier refusé : ${p.slice(0, 80)}`);
	return p;
}
/** GLSL sans préprocesseur ni boucle libre : un shader ne doit pas pouvoir bloquer la carte graphique */
function checkGlsl(src, fn, what) {
	if (typeof src !== "string" || !src.trim()) return fail(`${what} : code GLSL manquant`);
	if (src.length > THEME_LIMITS.glsl) fail(`${what} : code GLSL trop long`);
	const code = src.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/\/\/[^\n]*/g, " ");
	if (code.includes("#")) fail(`${what} : les directives « # » sont interdites`);
	if (/\b(while|do)\b/.test(code)) fail(`${what} : seules les boucles « for » bornées sont autorisées`);
	const loops = code.match(/\bfor\b/g)?.length ?? 0;
	const ok = [...code.matchAll(/\bfor\s*\(\s*int\s+(\w+)\s*=\s*-?\d+\s*;\s*\1\s*<=?\s*(\d+)\s*;\s*\1\s*(?:\+\+|\+=\s*[1-9]\d*)\s*\)/g)];
	if (ok.length !== loops || ok.some((m) => Number(m[2]) > 128)) fail(`${what} : boucle « for » non bornée (128 tours maximum, écrite « for (int i = 0; i < 12; i++) »)`);
	if (!new RegExp(`\\bvec4\\s+${fn}\\s*\\(\\s*vec2\\s+\\w+\\s*\\)`).test(code)) fail(`${what} : la fonction « vec4 ${fn}(vec2 uv) » est introuvable`);
	return src;
}
const lum = (hex) => {
	const c = [
		1,
		3,
		5
	].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
	return c[0] * .2126 + c[1] * .7152 + c[2] * .0722;
};
const contrast = (a, b) => {
	const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
	return (x + .05) / (y + .05);
};
/** vérifie et nettoie un manifeste ; lève une erreur lisible s'il est refusé */
function cleanManifest(raw) {
	if (!obj(raw)) return fail("ce fichier n’est pas un thème Kadre");
	const id = typeof raw.id === "string" && ID.test(raw.id) ? raw.id : fail("identifiant du thème manquant ou incorrect (lettres minuscules, chiffres et tirets)");
	const name = str(raw.name, 60) || fail("le thème n’a pas de nom");
	const version = typeof raw.version === "number" && Number.isInteger(raw.version) && raw.version > 0 ? raw.version : fail("la version doit être un nombre entier (1, 2, 3…)");
	let total = 0;
	const files = list(raw.files, "files", THEME_LIMITS.files).map((f) => {
		const p = safeRel(f.p);
		const cat = f.cat;
		if (!EXT[cat]) fail(`${p} : catégorie inconnue`);
		if (!EXT[cat].includes(p.split(".").pop().toLowerCase())) fail(`${p} : type de fichier non autorisé`);
		if (typeof f.size !== "number" || !Number.isInteger(f.size) || f.size <= 0) fail(`${p} : taille manquante`);
		total += f.size;
		return {
			p,
			cat,
			sub: str(f.sub, 60),
			name: str(f.name, 80) || p.split("/").pop(),
			size: f.size,
			...f.vol !== void 0 ? { vol: num(f.vol, 0, 2, 1) } : {},
			...f.chroma === true ? { chroma: true } : {},
			...f.full === true ? { full: true } : {}
		};
	});
	if (total > THEME_LIMITS.total) fail("thème trop lourd (700 Mo maximum)");
	const byPath = new Map(files.map((f) => [f.p, f]));
	const fonts = list(raw.fonts, "fonts", 40).map((f) => {
		const file = safeRel(f.file);
		if (byPath.get(file)?.cat !== "font") fail(`police absente de la liste des fichiers : ${file}`);
		return {
			family: str(f.family, 60) || fail(`${file} : nom de police manquant`),
			file
		};
	});
	const titles = list(raw.titles, "titles", 120).map((t) => {
		if (typeof t.id !== "string" || !ITEM.test(t.id)) fail("titre : identifiant incorrect");
		if (!obj(t.text)) fail(`titre ${String(t.id)} : style manquant`);
		const text = {};
		for (const [k, v] of Object.entries(t.text)) {
			if (!/^[a-zA-Z0-9]{1,30}$/.test(k)) continue;
			if (typeof v === "boolean" || typeof v === "number" && isFinite(v)) text[k] = v;
			else if (typeof v === "string") text[k] = v.slice(0, 400);
		}
		const out = {
			id: t.id,
			name: str(t.name, 60) || t.id,
			text
		};
		if (t.cat) out.cat = str(t.cat, 40);
		if (t.sub === true) out.sub = true;
		if (t.x !== void 0) out.x = num(t.x, -1, 1, 0);
		if (t.y !== void 0) out.y = num(t.y, -1, 1, 0);
		if (t.duration !== void 0) out.duration = num(t.duration, .2, 60, 3);
		for (const k of [
			"animIn",
			"animOut",
			"animLoop"
		]) if (typeof t[k] === "string" && ITEM.test(t[k])) out[k] = t[k];
		return out;
	});
	const sounds = list(raw.sounds, "sounds", 500).map((s) => {
		const file = safeRel(s.file);
		if (typeof s.id !== "string" || !SOUND.test(s.id)) fail(`son ${file} : identifiant incorrect`);
		const f = byPath.get(file);
		if (!f || f.cat !== "sfx" && f.cat !== "jingle" && f.cat !== "music") fail(`son absent de la liste des fichiers : ${file}`);
		return {
			id: s.id,
			name: str(s.name, 80) || f.name,
			file
		};
	});
	const sound = (v) => typeof v === "string" && SOUND.test(v) ? { sound: v } : {};
	const transitions = list(raw.transitions, "transitions", 80).map((t) => {
		if (typeof t.id !== "string" || !ITEM.test(t.id)) fail("transition : identifiant incorrect");
		return {
			id: t.id,
			name: str(t.name, 60) || t.id,
			...t.cat ? { cat: str(t.cat, 40) } : {},
			glsl: checkGlsl(t.glsl, "transition", `transition ${String(t.id)}`),
			...sound(t.sound),
			...t.thumb !== void 0 ? { thumb: num(t.thumb, 0, 1, .4) } : {}
		};
	});
	const shaders = {};
	if (obj(raw.shaders)) {
		for (const [k, v] of Object.entries(raw.shaders).slice(0, 20)) if (ITEM.test(k)) shaders[k] = checkGlsl(v, "intro", `shader ${k}`);
	}
	const intros = list(raw.intros, "intros", 40).map((t) => {
		if (typeof t.id !== "string" || !ITEM.test(t.id)) fail("intro : identifiant incorrect");
		const what = `intro ${String(t.id)}`;
		const ref = typeof t.glslRef === "string" ? t.glslRef : "";
		if (ref && !Object.hasOwn(shaders, ref)) fail(`${what} : shader « ${ref} » introuvable`);
		return {
			id: t.id,
			name: str(t.name, 60) || t.id,
			...ref ? { glslRef: ref } : { glsl: checkGlsl(t.glsl, "intro", what) },
			param: num(t.param, -1e3, 1e3, 0),
			...sound(t.sound),
			dur: num(t.dur, .2, 10, 2),
			powerAt: num(t.powerAt, 0, 1, 0),
			colors: list(t.colors, "colors", 16).map((c) => typeof c.hex === "string" && HEX.test(c.hex) ? {
				name: str(c.name, 30),
				hex: c.hex
			} : fail(`${what} : couleur incorrecte (attendu #rrggbb)`))
		};
	});
	let ui;
	if (obj(raw.ui)) {
		ui = {};
		for (const k of UI_KEYS) {
			const v = raw.ui[k];
			if (v === void 0) continue;
			if (typeof v !== "string" || !HEX.test(v)) fail(`couleur d’interface « ${k} » incorrecte (attendu #rrggbb)`);
			ui[k] = v.toLowerCase();
		}
		if (!Object.keys(ui).length) ui = void 0;
		else {
			const t = ui.text ?? "#e7e9ef";
			for (const k of [
				"bg",
				"panel",
				"panel2",
				"elev",
				"elev2"
			]) if (ui[k] && contrast(t, ui[k]) < 4.5) fail(`texte illisible sur la couleur « ${k} » (contraste trop faible)`);
		}
	}
	const m = {
		id,
		name,
		version,
		desc: str(raw.desc, 500),
		fonts,
		files,
		titles,
		transitions,
		intros,
		sounds,
		shaders
	};
	if (raw.author) m.author = str(raw.author, 40);
	if (raw.warn) m.warn = str(raw.warn, 300);
	if (ui) m.ui = ui;
	if (!files.length && !titles.length && !transitions.length && !intros.length && !ui) fail("ce thème est vide");
	return m;
}
/** liste des thèmes d'un catalogue (catalogue.json) */
function cleanCatalog(raw) {
	if (!obj(raw)) return null;
	const l = Array.isArray(raw.themes) ? raw.themes : Array.isArray(raw.kits) ? raw.kits : null;
	if (!l) return null;
	return l.slice(0, 300).filter((e) => obj(e) && typeof e.id === "string" && ID.test(e.id) && Number.isInteger(e.version)).map((e) => ({
		id: e.id,
		name: str(e.name, 60) || e.id,
		desc: str(e.desc, 500),
		version: e.version,
		size: num(e.size, 0, 1e10, 0),
		...e.author ? { author: str(e.author, 40) } : {},
		...Array.isArray(e.tags) ? { tags: e.tags.map((t) => str(t, 30)).filter(Boolean).slice(0, 6) } : {},
		...Array.isArray(e.colors) ? { colors: e.colors.filter((c) => typeof c === "string" && HEX.test(c)).slice(0, 6) } : {}
	}));
}
export { THEME_LIMITS, UI_KEYS, checkGlsl, cleanCatalog, cleanManifest, contrast, safeRel };
