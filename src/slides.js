// The slideshows: names and arrows move the track, and the name of the picture in view is marked.
for (const show of document.querySelectorAll(".slides")) {
	const track = show.querySelector(".track");
	const names = [...show.querySelectorAll(".names a")];
	const still = matchMedia("(prefers-reduced-motion: reduce)");
	let now = 0;
	const mark = (at) => {
		now = at;
		names.forEach((name, i) => {
			if (i === at) name.setAttribute("aria-current", "true");
			else name.removeAttribute("aria-current");
		});
	};
	const go = (at) => {
		const to = (at + names.length) % names.length;
		track.scrollTo({ left: to * track.clientWidth, behavior: still.matches ? "instant" : "smooth" });
	};
	names.forEach((name, i) => {
		name.addEventListener("click", (event) => {
			event.preventDefault();
			go(i);
		});
	});
	track.addEventListener("scroll", () => {
		const at = Math.round(track.scrollLeft / track.clientWidth);
		if (at !== now) mark(at);
	});
	track.addEventListener("keydown", (event) => {
		const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
		if (by === undefined) return;
		event.preventDefault();
		go(now + by);
	});
	const arrows = document.createElement("li");
	arrows.className = "arrows";
	for (const [label, by, path] of [
		["Previous picture", -1, "M12 4l-6 6 6 6"],
		["Next picture", 1, "M8 4l6 6-6 6"],
	]) {
		const button = document.createElement("button");
		button.type = "button";
		button.setAttribute("aria-label", label);
		button.innerHTML = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
		button.addEventListener("click", () => go(now + by));
		arrows.append(button);
	}
	names[0].closest("ul").append(arrows);
}

// A film without sound plays once when it comes into view, unless the person wants less motion.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
	for (const film of document.querySelectorAll(".video video[muted]"))
		new IntersectionObserver(
			([entry], watch) => {
				if (!entry.isIntersecting) return;
				watch.disconnect();
				film.play().catch(() => {});
			},
			{ threshold: 0.6 },
		).observe(film);
