// Puts the moving figures in the place of their pictures. Their eyes follow the pointer.
// Without WebGL2, without scripts, or where a person asks for less motion, the pictures stay.
import { render } from "preact";
import type { FigureKind } from "../figures/colors";
import { FluffyFigure } from "../figures/fluffy-figure";

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const able = !still && document.createElement("canvas").getContext("webgl2") !== null;

if (able)
	for (const place of document.querySelectorAll<HTMLElement>("[data-figure]")) {
		const picture = place.querySelector("img");
		const moving = document.createElement("span");
		place.append(moving);
		const kind = place.dataset.figure as FigureKind;
		// Also draws the first time.
		new ResizeObserver(() =>
			render(<FluffyFigure kind={kind} quality="medium" size={place.clientWidth} />, moving),
		).observe(place);
		// The first frame is drawn by then: no gap between the two.
		setTimeout(() => picture?.remove(), 250);
	}
