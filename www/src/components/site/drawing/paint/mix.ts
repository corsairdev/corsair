import { metal, night, palettes, silver, wash } from './colours';
import { outline, shapes } from './shapes';
import type { Sheet } from './sheet';

/** One shape of a drawing, with its place on the canvas. */
type Part = {
	path: Path2D;
	to: DOMMatrix;
	box: DOMRect;
	/** Its area. Without one it keeps the colour it has. */
	size?: number;
	rule: CanvasFillRule;
};

/** The shapes you can see, in the order they were drawn. */
function partsOf({ svg, scale }: Sheet): Part[] {
	const paper = getComputedStyle(
		document.querySelector('.ah') ?? document.body,
	).backgroundColor;
	const from = svg.getBoundingClientRect();
	const all = [...svg.querySelectorAll<SVGGraphicsElement>(shapes)]
		.filter((el) => !el.closest('defs, clipPath, mask, pattern'))
		.map((el) => {
			const { fill, fillRule } = getComputedStyle(el);
			const isPaper = fill === paper || el.matches('.ls-bag .ls-face');
			return { el, fill, fillRule, isPaper };
		});
	// A drawing of lines only: take every closed line as a part.
	const lines = !all.some(({ isPaper }) => isPaper);
	return all.flatMap(({ el, fill, fillRule, isPaper }) => {
		const closed =
			lines &&
			fill === 'none' &&
			(el.tagName !== 'path' || /z\s*$/i.test(el.getAttribute('d') ?? ''));
		if ((fill === 'none' && !closed) || fill.startsWith('url')) return [];
		if (
			!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })
		)
			return [];
		const to = el.getScreenCTM();
		const path = outline(el);
		const box = el.getBBox();
		if (!to || !path || !box.width || !box.height) return [];
		return {
			path,
			// From the drawing's own units to the pixels of the canvas.
			to: new DOMMatrix([
				to.a * scale,
				to.b * scale,
				to.c * scale,
				to.d * scale,
				(to.e - from.left) * scale,
				(to.f - from.top) * scale,
			]),
			box,
			size: closed || isPaper ? box.width * box.height : undefined,
			rule:
				fillRule === 'evenodd' ? ('evenodd' as const) : ('nonzero' as const),
		};
	});
}

/** The biggest first. Two sizes within 4% are one kind of part. */
function kindsOf(parts: Part[]) {
	const kinds: number[] = [];
	for (const size of parts
		.flatMap((part) => part.size ?? [])
		.sort((x, y) => y - x))
		if (!kinds.length || kinds[kinds.length - 1] / size > 1.04)
			kinds.push(size);
	return (size: number) => kinds.findIndex((one) => one / size <= 1.04);
}

/** Light from the upper left, shade at the lower right. */
function shaded(
	pen: CanvasRenderingContext2D,
	{ x, y, width, height }: DOMRect,
	day: string,
	dark: boolean,
) {
	const shiny = day === silver;
	const light = pen.createLinearGradient(
		x,
		y,
		x + width * (shiny ? 0.8 : 0.35),
		y + height,
	);
	if (shiny) {
		metal[dark ? 'night' : 'day'].forEach((tone, i, all) => {
			light.addColorStop(i / (all.length - 1), tone);
		});
		return light;
	}
	const colour = dark ? night(day) : day;
	light.addColorStop(0, `color-mix(in oklab, ${colour}, white 20%)`);
	light.addColorStop(0.45, colour);
	light.addColorStop(1, `color-mix(in oklab, ${colour}, black 16%)`);
	return light;
}

/**
 * Mixes the colours of a drawing. Every part that is bare paper gets one. Parts
 * of the same size get the same one, so both locks and all four corners match.
 * The sizes are in the drawing's own units, so the colours are the same on
 * every screen.
 */
export function mix(sheet: Sheet, dark: boolean) {
	const { colour: canvas, svg } = sheet;
	const pen = canvas.getContext('2d');
	if (!pen) return;
	pen.setTransform(1, 0, 0, 1, 0, 0);
	pen.clearRect(0, 0, canvas.width, canvas.height);
	const parts = partsOf(sheet);
	const kindOf = kindsOf(parts);
	const label = svg.getAttribute('aria-label') ?? '';
	const colours = palettes.find(([is]) => is.test(label))?.[1] ?? wash;
	const seen = new Map<number, number>();
	for (const { path, to, box, size, rule } of parts) {
		pen.setTransform(to);
		if (size === undefined) pen.fillStyle = dark ? '#000' : '#fff';
		else {
			const kind = kindOf(size);
			const pick = colours[kind % colours.length];
			const turn = seen.get(kind) ?? 0;
			seen.set(kind, turn + 1);
			const day = typeof pick === 'string' ? pick : pick[turn % pick.length];
			pen.fillStyle = shaded(pen, box, day, dark);
		}
		pen.fill(path, rule);
	}
	sheet.at = performance.now();
}

/**
 * The part that gets its colour before you come: the one nearest to three
 * hundredths of the drawing, and never the whole of it.
 */
export function firstPart(sheet: Sheet) {
	const pen = sheet.colour.getContext('2d');
	if (!pen) return;
	const whole = sheet.colour.width * sheet.colour.height;
	// How much of its box a part fills: a pen line fills nothing.
	pen.setTransform(1, 0, 0, 1, 0, 0);
	const full = ({ path, box, rule }: Part) => {
		let hits = 0;
		for (let i = 0; i < 36; i++)
			if (
				pen.isPointInPath(
					path,
					box.x + (((i % 6) + 0.5) / 6) * box.width,
					box.y + ((Math.floor(i / 6) + 0.5) / 6) * box.height,
					rule,
				)
			)
				hits += 1;
		return hits / 36;
	};
	const far = (share: number) => Math.abs(Math.log(share / 0.03));
	return partsOf(sheet)
		.filter((part) => part.size !== undefined && full(part) > 0.3)
		.map((part) => {
			const { a, b, c, d } = part.to;
			const area = part.box.width * part.box.height * Math.abs(a * d - b * c);
			return { path: part.path, to: part.to, share: area / whole };
		})
		.filter(({ share }) => share > 0.004 && share < 0.45)
		.sort((a, b) => far(a.share) - far(b.share))[0];
}
