// The search field of the Plugin Directory: suggestions while typing. Without them, or without a script, it searches on the directory's site.
for (const form of document.querySelectorAll("form.find")) {
	const site = new URL(form.action).origin;
	const field = form.querySelector("input");
	const list = form.querySelector("[role=listbox]");
	let asked = 0;
	let timer;
	let at = -1;

	const options = () => [...list.querySelectorAll("[role=option]")];
	const close = () => {
		list.hidden = true;
		at = -1;
		field.setAttribute("aria-expanded", "false");
		field.removeAttribute("aria-activedescendant");
	};
	const pick = (to) => {
		const all = options();
		at = to < -1 ? all.length - 1 : to >= all.length ? -1 : to;
		for (const [i, one] of all.entries()) one.setAttribute("aria-selected", String(i === at));
		if (at < 0) return field.removeAttribute("aria-activedescendant");
		field.setAttribute("aria-activedescendant", all[at].id);
		all[at].scrollIntoView({ block: "nearest" });
	};
	const option = (href, name, by, text) => {
		const link = document.createElement("a");
		link.href = site + href;
		link.tabIndex = -1;
		link.setAttribute("role", "option");
		link.setAttribute("aria-selected", "false");
		const top = document.createElement("span");
		top.append(Object.assign(document.createElement("b"), { textContent: name }));
		if (by) top.append(Object.assign(document.createElement("span"), { textContent: by }));
		link.append(top);
		if (text) link.append(Object.assign(document.createElement("small"), { textContent: text }));
		return link;
	};
	const suggest = async () => {
		const text = field.value.trim();
		const mine = ++asked;
		if (text.length < 2) return close();
		let found;
		try {
			const answer = await fetch(`${site}/api/pi/complete?q=${encodeURIComponent(text)}`, { credentials: "omit", referrerPolicy: "no-referrer" });
			if (!answer.ok) return;
			found = await answer.json();
		} catch {
			return;
		}
		if (mine !== asked || document.activeElement !== field) return;
		const path = (id) => id.split("/").map(encodeURIComponent).join("/");
		const all = [
			...found.plugins.map((one) => option(`/p/${path(one.id)}`, one.title, `by ${one.author}`, one.text)),
			...found.authors.slice(0, 4).map((one) => option(`/by/${encodeURIComponent(one.name)}`, `@${one.name}`, one.own ?? "", one.plugins === 1 ? "1 plugin" : `${one.plugins} plugins`)),
			...(found.plugins.length ? [] : found.words.map((word) => option(`/?q=${encodeURIComponent(word)}`, word))),
		];
		if (!all.length) return close();
		for (const [i, one] of all.entries()) one.id = `${list.id}-${i}`;
		list.replaceChildren(...all);
		list.scrollTop = 0;
		list.hidden = false;
		at = -1;
		field.removeAttribute("aria-activedescendant");
		field.setAttribute("aria-expanded", "true");
	};

	field.addEventListener("input", () => {
		clearTimeout(timer);
		timer = setTimeout(suggest, 160);
	});
	field.addEventListener("focus", () => {
		if (field.value.trim().length > 1) suggest();
	});
	field.addEventListener("keydown", (event) => {
		if (event.isComposing || list.hidden) return;
		if (event.key === "ArrowDown" || event.key === "ArrowUp") {
			event.preventDefault();
			pick(at + (event.key === "ArrowDown" ? 1 : -1));
		} else if (event.key === "Enter" && at >= 0) {
			event.preventDefault();
			options()[at].click();
		} else if (event.key === "Escape") {
			event.preventDefault();
			close();
		}
	});
	// A press on a suggestion keeps the field's focus, so the list is still there for the click.
	list.addEventListener("mousedown", (event) => event.preventDefault());
	field.addEventListener("blur", () => {
		asked++;
		clearTimeout(timer);
		close();
	});
}
