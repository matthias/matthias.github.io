// Writes the site to `dist`: a folder for each repository, complete in itself, with its page and one for each plugin
// made from its README. The repositories are read from `sources` (GitHub Actions) or from beside this one (at home).

import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, posix } from "node:path";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";
import { format, line } from "./src/formats.mjs";
import { icon } from "./src/icons.mjs";
import { DRIVE, GMAIL } from "./src/logos.mjs";
import { ON, OVERVIEW, PAGES, RELEASED, ROAM, SITE } from "./src/plugins.mjs";

const ROOT = fileURLToPath(new URL("./", import.meta.url));
const DIST = join(ROOT, "dist");
const read = (...path) => readFileSync(join(...path), "utf8");
const json = (...path) => JSON.parse(read(...path));
const esc = (text) =>
	String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/** A page with what its repository says about it and its plugins. */
function described(page) {
	// Nothing of it is out yet: its words are all in `src/plugins.mjs`.
	if (!RELEASED[page.id] && page.pi) return page;
	const at = [join(ROOT, "sources", page.slug), join(ROOT, "..", page.folder)].find(existsSync);
	if (at === undefined) throw new Error(`No checkout of ${page.slug}`);
	// A plugin that installs from GitHub without npm has no package.json.
	const manifest = json(at, existsSync(join(at, "package.json")) ? "package.json" : "plugin.json");
	const github = `${page.owner}/${page.repo ?? page.slug}`;
	const url = `https://github.com/${github}`;
	// The README's word counts: it can ask for more than the package does.
	const pi =
		read(at, "README.md").match(/^(?:It needs )?\[?Pi Roam\b\S* (\d+\.\d+) or newer/m)?.[1] ??
		manifest.peerDependencies["@earendil-works/pi-roam"].replace(/^\^(\d+\.\d+).*$/, "$1");
	const plugin = (one) => {
		const readme = one.readme ?? `${one.folder}/README.md`;
		// Without the title, and the package's name, which stands beside the text.
		const rest = read(at, readme)
			.trim()
			.split(/\n{2,}/)
			.slice(1)
			.filter((part) => !part.startsWith("The package is "));
		const first = rest[0].replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[`*]/g, "");
		const own = one.folder === "" || one.readme ? {} : json(at, one.folder, "plugin.json");
		return {
			...one,
			version: own.version ?? manifest.version,
			text: one.text ?? first,
			licence: one.licence ?? "MIT",
			// The first paragraph, or this site's own words, stand above the README's text.
			body: rest.slice(1).join("\n\n"),
			readme,
			source: `${url}${one.folder === "" ? "" : `/tree/main/${one.folder}`}`,
		};
	};
	return { ...page, at, github, url, pi, topics: page.topics.map((topic) => ({ ...topic, plugins: topic.plugins.map(plugin) })) };
}
const pages = PAGES.filter((page) => ON[page.id]).map(described);
const pluginsOf = (page) => page.topics.flatMap((topic) => topic.plugins.map((plugin) => ({ ...plugin, topic })));

/** The colors of Themes, as on its settings page: the ground and its accent. */
const COLORS = [["#102f7f", "#fd6d3b"], ["#3d0e82", "#fcb52c"], ["#710045", "#38deda"], ["#014551", "#ff8162"], ["#781c00", "#a2cfff"], ["#edf2ea", "#2c5a48"]];

const command = (name) => `pi-roam plugin install npm:${name}`;
const copyable = (text, label, kind = "") =>
	`<div class="command${kind}"><code tabindex="0">${esc(text)}</code><button type="button" data-copy="${esc(text)}" aria-label="${esc(label)}">Copy</button></div>`;
/** Stands in place of the ways to install until a repository is out. */
const LATER = "Not released yet. You can look around, and install it here once it is out.";
const SOON = `<p class="soon">${LATER}</p>`;
/** Links to code and packages that aren't out lead nowhere: their text stays. */
const reachable = (html) =>
	PAGES.filter((page) => !RELEASED[page.id]).reduce((all, page) => {
		const packages = page.topics.flatMap((topic) => topic.plugins.map((plugin) => plugin.package)).concat(page.start.package).filter(Boolean);
		const to = [`github\\.com/${page.owner}/${page.slug}`, ...packages.map((name) => `www\\.npmjs\\.com/package/${name}`)].join("|");
		return all.replace(new RegExp(`<a [^>]*href="https://(?:${to})(?:[/#?][^"]*)?"[^>]*>([\\s\\S]*?)</a>`, "g"), "$1");
	}, html);

/** Without npm: all plugins of a page from its download. */
const download = ({ url, folder }) => `<p>Paste this into Terminal. It downloads all plugins into a folder.</p>
${copyable(`curl -fL ${url} | tar xz -C ~`, "Copy the command for Terminal")}
<p>Then in Pi, press Cmd+K, type “plugins”, choose Add plugin and paste the folder.</p>
${copyable(folder, "Copy the folder")}
<p>Keep the folder: Pi runs the plugins from there. Tested on a Mac with Apple silicon.</p>`;
/** Without npm: a page with one plugin, from GitHub. */
const address = (git) => `${copyable(git, "Copy the address")}
<p>In Pi, press Cmd+K, type “plugins”, choose Add plugin and paste it. Press Look up, then Install.</p>
<p>It needs git. On a Mac without Apple’s Command Line Tools, run <code>xcode-select --install</code> in Terminal first.</p>`;
/** The ways to install a plugin of a page. Radio buttons, so they work without a script. */
const ways = ({ start }, name) => (start.downloads ? downloads(start) : name ? withNpm(start, name) : withoutNpm(start));
/** Plugins that come only as downloads, one after the other. */
const downloads = (start) => `<fieldset class="tabs"><legend>What to install</legend>
${start.downloads.map(({ name }, i) => `<label><input type="radio" name="way"${i === 0 ? " checked" : ""}>${esc(name)}</label>`).join("\n")}
${start.downloads
	.map(({ url, folder, text }) => `<div class="panel"><p>Paste this into Terminal. It downloads the plugin into a folder.</p>
${copyable(`curl -fL ${url} | tar xz -C ~`, "Copy the command for Terminal")}
<p>Then in Pi, press Cmd+K, type “plugins”, choose Add plugin and paste the folder.</p>
${copyable(folder, "Copy the folder")}
<p>${esc(text)}</p></div>`)
	.join("\n")}
</fieldset>`;
/** Without a package on npm: in Pi, or in a terminal. */
const withoutNpm = (start) => `<fieldset class="tabs"><legend>Ways to install</legend>
<label><input type="radio" name="way" checked>In Pi</label>
<label><input type="radio" name="way">Terminal</label>
<div class="panel">${address(start.git)}</div>
<div class="panel">${copyable(`pi-roam plugin install ${start.git}`, "Copy the command")}
<p>It needs git.</p></div>
</fieldset>`;
const withNpm = (start, name) => `<fieldset class="tabs"><legend>Ways to install</legend>
<label><input type="radio" name="way" checked>Mac</label>
<label><input type="radio" name="way">With npm</label>
<div class="panel">${start.git ? address(start.git) : download(start.download)}</div>
<div class="panel">${copyable(command(name), "Copy the command")}
<p>Only where your Pi Roam has npm. The Mac app doesn’t.</p>${start.npm ? `\n<p>${start.npm}</p>` : ""}</div>
</fieldset>`;
/** `up` leads to the folder of the page's repository. */
const shot = (pic, up) =>
	`<picture>${pic.phone ? `<source media="(max-width: 640px)" srcset="${up}shots/m-${pic.name}.webp" width="${pic.phone[0]}" height="${pic.phone[1]}">` : ""}<img src="${up}shots/${pic.phone ? "d-" : ""}${pic.name}.webp" width="${pic.width}" height="${pic.height}" alt="${esc(pic.alt)}" loading="lazy"></picture>`;
/** One of our figures in a square of `size` pixels; `src/figures.tsx` makes it move. */
const figure = (kind, size) =>
	`<span class="figure" data-figure="${kind}" style="--size: ${size}px" aria-hidden="true"><img src="./figures/${kind}.webp" width="${size}" height="${size}" alt=""></span>`;
/** The READMEs still say app for what Pi Roam calls a plugin; code stays as it is. In Connections an app is one of Google's. */
const plugins = (page, text) => (page.id === "connections" ? text : text.replace(/(`+)[\s\S]*?\1|\b(an )?(A|a)pp(s?)\b/g, (all, code, an, a, many) => (code ? all : `${an ? "a " : ""}${a === "A" ? "P" : "p"}lugin${many}`)));

/** What a README says that isn't for this site, and what stands there instead. */
const INSTEAD = [
	[/ for example, and all of them without Setup as `npm:@getwizards\/pi-roam-apps`\./g, " for example."],
	// The ways to install stand above the README.
	[/^It needs \[?Pi Roam\b\S* [\d.]+ or newer\.\n+/gm, ""],
	[/^## Install\n+### Ask Pi\n[\s\S]*?(?=^This is an early version)/m, ""],
	// What was tested with which accounts is nothing for this site.
	[/^\| \| Service \|.*\| Tested with \|\n(?:\|.*\n)+/gm, (table) => table.replace(/ [^|\n]+\|$/gm, "")],
	[/^We haven't tried each of these\. /gm, ""],
	[/^Whether Google lets private @gmail\.com accounts use its Chat server isn't tested yet\./gm, "Google may not let private @gmail.com accounts use its Chat server."],
	[/^\*\*In the Mac app\*\*.*\n+/gm, ""],
	[/^\*\*With npm\b.*\n+/gm, ""],
	// How to work on it is for the repository.
	[/^## Work on it\n[\s\S]*?(?=^MIT\b)/gm, "## License\n\n"],
	// Themes: the ways to install stand above, and the other plugins have pages of their own.
	[/^## Install\n+You need [\s\S]*?(?=^## Styles)/m, ""],
	[/^It needs no other plugin and works beside .*\n+/gm, ""],
	// The Plugin Directory: the ways to install and the picture stand above.
	[/^!\[The Plugin Directory in Pi:.*\n+/gm, ""],
	[/^## Install\n+In Pi Roam, open [\s\S]*?(?=^## What it does)/m, ""],
	// The download brings all of them, and then Setup is where one starts.
	[/^Then choose \*\*Start with/gm, "With all plugins, choose **Set up your organization** in the sidebar. With this one alone, choose **Start with"],
	// The inbox follows an example of Executor's.
	[/An inbox for Gmail with keyboard shortcuts comes ready: ask your agent for one\./g, "To start from an example, ask your agent for the inbox with keyboard shortcuts, built after the one on [executor.sh](https://executor.sh)."],
	[/, agents and \w+$/gm, " and agents"],
	[/who: "\w+", id: \w+,/g, 'who: "server", id: "",'],
];
const quiet = (text) => INSTEAD.reduce((all, [said, instead]) => all.replace(said, instead), text);

/** Our words with links to the other pages: `{apps}`. */
const linked = (text) => text.replace(/\{(\w+)\}/g, (_, id) => `../${pages.find((page) => page.id === id).slug}/`);

/** Pictures a README shows, kept in its repository. They are copied beside the pages. */
const PICTURES = ".github/readme/";
/** Those of Themes are on a branch of their own, checked out as `sources/themes-media`. */
const MEDIA = "https://raw.githubusercontent.com/matthias/pi-roam-wizards-themes/media/";
function pictured(html, at) {
	html = html.replaceAll(`<img src="${MEDIA}`, '<img loading="lazy" src="../readme/').replaceAll(/<img width="(\d+)" src="[^"]*\/media\/([^"]+)"/g, '<img loading="lazy" width="$1" src="../readme/$2"');
	return html.replaceAll(/<img src="\.github\/readme\/([^"]+)"([^>]*)>/g, (_, file, rest) => {
		if (!file.endsWith(".png")) return `<img src="../readme/${file}"${rest} loading="lazy">`;
		const png = readFileSync(join(at, PICTURES, file));
		return `<img src="../readme/${file}" width="${png.readUInt32BE(16)}" height="${png.readUInt32BE(20)}"${rest.replace(/ width="\d+"/, "")} loading="lazy">`;
	});
}

/** README text as HTML; its links lead to the file on GitHub, commands can be copied. */
function html(plugin, page, needs) {
	const base = posix.dirname(plugin.readme);
	const marked = new Marked({
		renderer: {
			link({ href, tokens }) {
				const to = /^(?:https?:|#)/.test(href) ? href : `${page.url}/blob/main/${posix.join(base, href)}`;
				return `<a href="${esc(to)}">${this.parser.parseInline(tokens)}</a>`;
			},
			heading({ tokens, depth, text }) {
				// Only headings the text links to need a name.
				const id = text.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s/g, "-");
				return `<h${depth}${body.includes(`](#${id})`) ? ` id="${id}"` : ""}>${this.parser.parseInline(tokens)}</h${depth}>\n`;
			},
			code({ text, lang }) {
				// The ways to install it stand above the README.
				if (/^pi-roam plugin install npm:\S+$/.test(text)) return "";
				if (lang === "bash") return copyable(text, "Copy the command", " terminal");
				return `<pre tabindex="0"><code>${esc(text)}</code></pre>`;
			},
		},
	});
	const body = quiet(plugin.body).replace(/^.*install both:$/m, "");
	// Nobody should install by a name before the package is on npm.
	return pictured(marked.parse(plugins(page, RELEASED[page.id] ? body : body.replace(/, `npm:\S+` for example\./g, "."))), page.at)
		.replaceAll("<table>", '<div class="table" role="group" aria-label="Table" tabindex="0"><table>')
		.replaceAll("</table>", "</table></div>");
}

/** Where a page of this site is. */
const placeOf = (page) => (page === OVERVIEW ? SITE : `${SITE}${page.slug}/`);

/** What chats and social networks show for a link: a picture of the repository's plugins. They need its whole address. */
const shared = (page, path) => `<meta property="og:type" content="website">
<meta property="og:url" content="${placeOf(page)}${path}">
<meta property="og:image" content="${placeOf(page)}preview.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(page.preview)}">
<meta name="twitter:card" content="summary_large_image">`;

/** `up` leads to the folder of the page's repository, `current` says whether this is its own page. */
function frame({ page, title, description, path, up, current, body }) {
	const to = (other) => (other === page ? up : page === OVERVIEW ? `${up}${other.slug}/` : other === OVERVIEW ? `${up}../` : `${up}../${other.slug}/`);
	return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${placeOf(page)}${path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
${shared(page, path)}
<meta name="color-scheme" content="light dark">
<link rel="icon" href="${up}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${up}site.css">
</head>
<body>
<header class="top"><div class="wrap">
<a class="brand" href="${to(OVERVIEW)}" aria-label="Matthias, all plugins"><img src="${up}favicon.svg" width="30" height="30" alt=""><span>Matthias</span></a>
<nav aria-label="Site">
${[OVERVIEW, ...pages].map((one) => `<a href="${to(one)}"${one === page ? ` aria-current="${current ? "page" : "true"}"` : ""}>${esc(one.menu ?? one.name)}</a>`).join("\n")}
${RELEASED[page.id] ? `<a class="github" href="${page.url}">GitHub</a>` : ""}
</nav>
</div></header>
${body}
<footer class="foot"><div class="wrap">
<ul>
${pages.map((one) => `<li><a href="${to(one)}">${esc(one.name)}</a></li>`).join("\n")}
</ul>
<p>Pi and Pi Roam are made by <a href="${ROAM}">Earendil</a>. We’re a separate company that makes plugins for Pi Roam. <a href="https://engenty.ai/imprint">Imprint</a></p>
</div></footer>
<script src="${up}copy.js" defer></script>
${body.includes('class="find"') ? `<script src="${up}search.js" defer></script>\n` : ""}${body.includes('class="slides"') ? `<script src="${up}slides.js" defer></script>\n` : ""}${current ? `<script src="${up}figures.js" defer></script>\n` : ""}</body>
</html>
`;
}

const row = (plugin) => `<li>
${icon(plugin.id, 64)}
<div class="what"><h3><a href="${plugin.id}/">${esc(plugin.name)}</a></h3>
<p>${esc(plugin.text)}</p></div>
</li>`;

/** Pictures side by side that tell one story. */
const show = ({ name, text, pictures }, id) => `<section class="show" aria-labelledby="${id}-show">
<h3 id="${id}-show">${esc(name)}</h3>
<p>${esc(text)}</p>
<div class="pair" style="--ratio: ${pictures.map((pic) => `${(pic.width / pic.height).toFixed(3)}fr`).join(" ")}">
${pictures.map((pic) => `<figure>${shot(pic, "./")}<figcaption>${esc(pic.says)}</figcaption></figure>`).join("\n")}
</div>
</section>`;

/** What a page has inside, shown on its card on the other pages. */
const INSIDE = {
	apps: () => ["contacts", "offers", "time", "invoices", "projects", "tasks", "knowledge"].map((id) => icon(id, 40)).join(""),
	connections: (page) =>
		[GMAIL, DRIVE, ...["github", "slack", "notion", "figma"].map((name) => logo(page, name))].map((svg) => `<span class="logo">${svg}</span>`).join(""),
	things: () => ["offers", "themes", "knowledge", "time", "tasks"].map((id) => icon(id, 40)).join(""),
	move: () => ["projects", "tasks", "knowledge", "directory"].map((id) => icon(id, 40)).join(""),
	directory: () => ["directory", "connections", "themes", "tasks", "knowledge", "time"].map((id) => icon(id, 40)).join(""),
	themes: () => COLORS.map(([ground, accent]) => `<span class="logo" style="background: ${ground}"><svg width="40" height="40" viewBox="0 0 40 40"><circle cx="14" cy="14" r="5" fill="${accent}"/></svg></span>`).join(""),
};
/** As a picture of its own, so its ids and styles stay in it. */
const logo = (page, name) =>
	`<img src="data:image/svg+xml;base64,${readFileSync(join(page.at, `plugins/connections/web/logos/${name}.svg`)).toString("base64")}" width="24" height="24" alt="">`;

/** Pictures side by side: swiped, or chosen by their names; `src/slides.js` adds the arrows. */
const slides = ({ id, name, slides }) => `<div class="slides" role="group" aria-label="${esc(name)} in pictures">
<ul class="names">
${slides.map((slide, i) => `<li><a href="#${id}-${i + 1}"${i === 0 ? ' aria-current="true"' : ""}>${esc(slide.name)}</a></li>`).join("\n")}
</ul>
<div class="track" tabindex="0" role="group" aria-label="Pictures">
${slides.map((slide, i) => `<figure id="${id}-${i + 1}">${shot(slide.picture, "./")}<figcaption>${esc(slide.text)}</figcaption></figure>`).join("\n")}
</div>
</div>`;

/** A short film. Without sound, `src/slides.js` starts it once it is in view; one with `sound` waits for the person. */
const video = ({ name, width, height, says, alt, sound }) => `<figure class="video"><video src="./videos/${name}.mp4" poster="./shots/${name}-video.webp" width="${width}" height="${height}" controls${sound ? "" : " muted"} playsinline preload="none" aria-label="${esc(alt)}"></video>
<figcaption>${esc(says)}</figcaption></figure>`;

/** The services an agent can work with, in groups, with their logos. */
const services = (groups) => `<ul class="services">
${groups.map(({ name, text, logos }) => `<li><h3>${esc(name)}</h3>
<p>${esc(text)}</p>
<ul>${Object.entries(logos).map(([file, label]) => `<li><span class="logo"><img src="./readme/logos/${file}.svg" width="24" height="24" alt="" loading="lazy"></span>${esc(label)}</li>`).join("")}</ul></li>`).join("\n")}
</ul>`;

/** The same in cards: numbered, as what follows one another, or each with its sign. */
const cards = ({ name, cards, list }) => `<div class="facts">
<h3>${esc(name)}</h3>
<${cards === "steps" ? "ol" : "ul"} class="cards ${cards}" style="--in-a-row: ${list.length}">${list.map(([what, text, sign]) => `<li>${sign ? format(sign) : ""}<h4>${esc(what)}</h4><p>${text}</p></li>`).join("\n")}</${cards === "steps" ? "ol" : "ul"}>
</div>`;

/** The page Things, drawn: two files of Open Things, and a poll of another plugin without and with a preview. */
const LIST = [
	{ name: "Bakery website", kind: "Slides", sign: "slides", shows: '<img src="./shots/list-deck.webp" width="322" height="213" alt="" loading="lazy">' },
	{ name: "Relaunch estimate", kind: "Excel file", sign: "excel", shows: '<img src="./shots/list-excel.webp" width="322" height="213" alt="" loading="lazy">' },
	{ name: "Friday lunch", kind: "Poll", sign: "poll", shows: line("poll"), says: "<strong>Without a preview</strong> Your kind’s icon" },
	{ name: "Friday lunch", kind: "Poll", sign: "poll", shows: "<b>Where do we eat on Friday?</b>", says: "<strong>With a preview</strong> What <code>PollCard</code> returns" },
];
const thingsList = () => `<figure class="things-list">
<p class="head-line">Things</p>
<ul>${LIST.map(({ name, kind, sign, shows, says }) => `<li${says ? ' class="yours"' : ""}><div class="card"><div class="shows">${shows}</div><p>${line(sign)}<span>${esc(name)}</span></p><small>${esc(kind)}</small></div>${says ? `<p class="says">${says}</p>` : ""}</li>`).join("\n")}</ul>
<figcaption>The page Things with files of Open Things and a poll from your plugin.</figcaption>
</figure>`;

/** What one can do, in short. `soon` marks what isn't released yet. */
const facts = ({ name, soon, list }) => `<div class="facts${soon ? " next" : ""}">
<h3>${esc(name)}</h3>
<dl>${list.map(([what, text, sign]) => `<div${sign ? ' class="sign"' : ""}><dt>${sign ? format(sign) : ""}${esc(what)}</dt><dd>${text}</dd></div>`).join("\n")}</dl>
</div>`;
const steps = ({ name, list }) => `<div class="facts">
<h3>${esc(name)}</h3>
<ol>${list.map((text) => `<li>${text}</li>`).join("\n")}</ol>
</div>`;

function start(page) {
	const { package: id, name, more, last } = page.start;
	return `<section class="start" id="start" aria-labelledby="start-name"><div class="wrap">
<h2 id="start-name">Get started</h2>
<ol>
<li><h3><a href="${ROAM}">Get Pi Roam</a></h3>
<p>You need version ${page.pi} or newer. If you have it, go on with step 2.</p></li>
<li><h3>${esc(name)}</h3>
${ways(page, id)}</li>
<li><h3>${esc(last.name)}</h3>
<p>${last.text}</p></li>
</ol>
${more ? `<p class="note">${linked(more)}</p>` : ""}
</div></section>`;
}

/** The site's other repositories, at the end of a page. */
const more = (others) => `<section class="wrap more" aria-labelledby="more-name">
<h2 id="more-name">More for your Pi</h2>
<ul>
${others.map((one) => `<li><a href="../${one.slug}/">${figure(one.figures.at(-1)[0], 130)}<h3>${esc(one.name)}</h3><p>${esc(one.short)}${RELEASED[one.id] ? "" : " Not released yet."}</p><span class="inside" aria-hidden="true">${INSIDE[one.id](one)}</span></a></li>`).join("\n")}
</ul>
</section>`;

/** The start of the site: every repository with its picture, as many as there are. */
const overview = () =>
	frame({
		page: OVERVIEW,
		title: OVERVIEW.headline,
		description: OVERVIEW.short,
		path: "",
		up: "./",
		current: true,
		body: `<main>
<section class="intro"><div class="wrap">
<div class="words">
<h1>${esc(OVERVIEW.headline)}</h1>
<p>${esc(OVERVIEW.lead)}</p>
</div>
<div class="figures">${OVERVIEW.figures.map(([kind, size]) => figure(kind, size)).join("")}</div>
</div></section>
<ul class="wrap all">
${pages.map((one) => `<li><a href="./${one.slug}/"><img src="./${one.slug}/preview.jpg" width="1200" height="630" alt=""><h2>${esc(one.name)}</h2><p>${esc(one.short)}${RELEASED[one.id] ? "" : " Not released yet."}</p></a></li>`).join("\n")}
</ul>
</main>`,
	});

function home(page) {
	const others = pages.filter((one) => one !== page);
	return frame({
		page,
		title: `${page.name}${page.headline.includes("Pi Roam") ? "" : " for Pi Roam"}: ${page.headline}`,
		description: page.short,
		path: "",
		up: "./",
		current: true,
		body: `<main>
<section class="intro"><div class="wrap">
<div class="words">
<h1>${esc(page.headline)}</h1>
<p>${page.leadHtml ?? esc(page.lead)}</p>
${page.site ? `<div class="to">
<form class="find" action="${page.site.url}/" role="search">
<input type="search" name="q" aria-label="${esc(page.site.search)}" placeholder="${esc(page.site.search)}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" maxlength="200" role="combobox" aria-expanded="false" aria-controls="found" aria-autocomplete="list">
<button>Search</button>
<div id="found" role="listbox" aria-label="Suggestions" hidden></div>
</form>
<a href="${page.site.url}">${esc(page.site.name)}</a>
</div>` : ""}
${page.note || !RELEASED[page.id] ? `<p class="testing">${esc(RELEASED[page.id] ? page.note : LATER)}</p>` : ""}
</div>
<div class="figures">${page.figures.map(([kind, size]) => figure(kind, size)).join("")}</div>
</div></section>
${RELEASED[page.id] ? start(page) : ""}
<div class="wrap list" id="plugins">
${page.topics
	.map(
		(topic) => `<section class="topic" id="${topic.id}" aria-labelledby="${topic.id}-name">
<div class="title"><h2 id="${topic.id}-name">${esc(topic.name)}</h2>
<p>${esc(topic.text)}</p></div>
<div class="body">
${topic.services ? services(topic.services) : ""}
${topic.intro ? `<p class="lead">${topic.intro}</p>` : ""}
${topic.video ? video(topic.video) : ""}
${topic.slides ? slides(topic) : ""}
${topic.list ? thingsList() : ""}
${topic.facts ? topic.facts.map((one) => (one.cards ? cards(one) : facts(one))).join("\n") : ""}
${topic.code ? `<figure class="code-block"><figcaption>${esc(topic.code.name)}</figcaption><pre tabindex="0"><code>${esc(topic.code.text)}</code></pre></figure>` : ""}
${topic.more ? facts(topic.more) : ""}
${topic.steps ? steps(topic.steps) : ""}
${topic.after ? `<p class="after">${esc(topic.after)}</p>` : ""}
${topic.plugins.length ? `<ul class="rows">
${topic.plugins.map((plugin) => row(plugin)).join("\n")}
</ul>` : ""}
</div>
</section>`,
	)
	.join("\n")}
${page.show ? show(page.show, page.id) : ""}
${RELEASED[page.id] ? `<p class="about code">The code is on GitHub in <a href="${page.url}">${esc(page.github)}</a>. Questions and bugs go to the <a href="${page.url}/issues">issues</a> there.</p>` : ""}
</div>
${others.length ? more(others) : ""}
</main>`,
	});
}

function detail(plugin, page) {
	const { picture: pic } = plugin;
	const all = pluginsOf(page);
	const beside = (plugin.topic.plugins.length > 1 ? plugin.topic.plugins : all).filter((other) => other.id !== plugin.id);
	const needs = all.find((one) => one.id === plugin.needs);
	return frame({
		page,
		title: `${plugin.name} for Pi Roam`,
		description: plugin.text,
		path: `${plugin.id}/`,
		up: "../",
		current: false,
		body: `<main class="wrap plugin">
<p class="back"><a href="../${page.topics.length > 1 ? `#${plugin.topic.id}` : ""}">${esc(page.topics.length > 1 ? `${page.name}: ${plugin.topic.name}` : `All about ${page.name}`)}</a></p>
<div class="head">${icon(plugin.id, 104)}<div><h1>${esc(plugin.name)}</h1>
<p class="says">${esc(plugin.text)}</p></div></div>
<div class="sides">
<article class="prose">
${pic ? shot(pic, "../") : ""}
${plugin.second ? shot(plugin.second, "../") : ""}
${plugin.ask ? `<h2>Ask an agent, for example</h2>\n${copyable(plugin.ask, "Copy the request", " request")}` : ""}
<h2 id="install">Install</h2>
${RELEASED[page.id] ? ways(page, plugin.package) : SOON}
${needs ? `<p>It needs <a href="../${needs.id}/">${esc(needs.name)}</a>, so install that first.</p>` : ""}
${html(plugin, page, needs)}
</article>
<aside aria-label="Facts"><dl>
${RELEASED[page.id] && plugin.package ? `<div><dt>Package</dt><dd><a href="https://www.npmjs.com/package/${plugin.package}">${esc(plugin.package)}</a></dd></div>` : ""}
<div><dt>Version</dt><dd>${esc(plugin.version)}</dd></div>
<div><dt>Needs</dt><dd>Pi Roam ${esc(page.pi)} or newer${needs ? ` and <a href="../${needs.id}/">${esc(needs.name)}</a>` : ""}</dd></div>
<div><dt>Licence</dt><dd>${esc(plugin.licence)}</dd></div>
${RELEASED[page.id] ? `<div><dt>Code</dt><dd><a href="${plugin.source}">${esc(page.github)}</a></dd></div>` : ""}
${beside.length ? `<div><dt>See also</dt><dd>${beside.map((other) => `<a href="../${other.id}/">${esc(other.name)}</a>`).join("<br>")}</dd></div>` : ""}
</dl></aside>
</div>
</main>`,
	});
}

rmSync(DIST, { recursive: true, force: true });
// The overview is the bare address, the others are folders in it.
for (const page of [OVERVIEW, ...pages]) {
	const to = join(DIST, page.slug);
	const files = new Map([["index.html", page === OVERVIEW ? overview() : home(page)]]);
	for (const plugin of page === OVERVIEW ? [] : pluginsOf(page)) files.set(`${plugin.id}/index.html`, detail(plugin, page));
	mkdirSync(join(to, "fonts"), { recursive: true });
	for (const [name, text] of files) {
		// What an off repository is called must not be read anywhere: say it differently above, or in `INSTEAD`.
		const words = text.replace(/<a class="brand"[\s\S]*?<\/a>/, "").replace(/<script[\s\S]*?<\/script>|<[^>]+>/g, " ").replace(/@?wizards[-/.][\w/.-]+|[\w-]+-wizards[\w/.-]*/g, "");
		for (const off of PAGES.filter((one) => !ON[one.id])) {
			const found = words.match(new RegExp(`.{0,60}\\b${off.name.slice(0, -1)}s?\\b.{0,60}`, "i"));
			if (found || text.includes(`/${off.slug}/`)) throw new Error(`${page.slug}/${name} mentions ${off.name}: ${found?.[0]}`);
		}
		mkdirSync(join(to, posix.dirname(name)), { recursive: true });
		writeFileSync(join(to, name), reachable(text));
	}
	// Only the pictures this repository's pages show.
	const used = new Set([...files.values()].flatMap((text) => text.match(/(?:shots|figures|videos)\/[\w-]+\.(?:webp|mp4)/g) ?? []));
	for (const file of [...used, "favicon.svg"]) cpSync(join(ROOT, "assets", file), join(to, file));
	for (const [, file] of [...files.values()].join("").matchAll(/"\.\.?\/readme\/([^"]+)"/g)) cpSync(page.id === "themes" ? join(ROOT, "sources/themes-media", file) : join(page.at, PICTURES, file), join(to, "readme", file));
	cpSync(join(ROOT, `assets/previews/${page.id}.jpg`), join(to, "preview.jpg"));
	for (const file of ["site.css", "copy.js", "slides.js", "search.js"]) cpSync(join(ROOT, "src", file), join(to, file));
	cpSync(join(ROOT, ".cache/figures.js"), join(to, "figures.js"));
	for (const font of ["geist", "space-grotesk"])
		cpSync(
			join(ROOT, `node_modules/@fontsource-variable/${font}/files/${font}-latin-wght-normal.woff2`),
			join(to, `fonts/${font}.woff2`),
		);
	console.log(`${page.slug || "overview"}: ${files.size - 1} plugins`);
}
// What has to lie at the bare address as it is, such as the file Google Search Console knows the site by. Never remove that one.
cpSync(join(ROOT, "assets/root"), DIST, { recursive: true });
const addresses = [SITE, ...pages.flatMap((page) => [placeOf(page), ...pluginsOf(page).map((plugin) => `${placeOf(page)}${plugin.id}/`)])];
writeFileSync(join(DIST, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${addresses.map((address) => `<url><loc>${address}</loc></url>`).join("\n")}
</urlset>
`);
writeFileSync(join(DIST, "robots.txt"), `User-agent: *
Allow: /

Sitemap: ${SITE}sitemap.xml
`);
// GitHub Pages serves the files as they are.
writeFileSync(join(DIST, ".nojekyll"), "");
