// What the brush needs to know about a pen drawing.

/** The shapes of a drawing that can hold colour. */
export const shapes = 'path, rect, circle, ellipse, polygon';

/** Every pen drawing on the page, without the ones under the lens. */
export const drawings = () =>
	[...document.querySelectorAll<SVGSVGElement>('.ah main svg.as-draft')].filter(
		(svg) => !svg.closest('.station-lens'),
	);

/** Its middle is on the screen, and not at the very edge. */
export function inView(box: DOMRect) {
	const x = box.left + box.width / 2;
	const y = box.top + box.height / 2;
	return (
		x > 0 &&
		x < window.innerWidth &&
		y > window.innerHeight * 0.1 &&
		y < window.innerHeight * 0.8
	);
}

/** Some of it is on the screen. */
export function onScreen(el: Element) {
	const { top, bottom } = el.getBoundingClientRect();
	return bottom > 0 && top < window.innerHeight;
}

/** The line round a shape. */
export function outline(el: SVGGraphicsElement): Path2D | undefined {
	const n = (name: string) => Number.parseFloat(el.getAttribute(name) ?? '0');
	const path = new Path2D();
	switch (el.tagName) {
		case 'path':
			return new Path2D(el.getAttribute('d') ?? '');
		case 'rect':
			path.roundRect(
				n('x'),
				n('y'),
				n('width'),
				n('height'),
				n('rx') || n('ry') || 0,
			);
			return path;
		case 'circle':
			path.arc(n('cx'), n('cy'), n('r'), 0, 7);
			return path;
		case 'ellipse':
			path.ellipse(n('cx'), n('cy'), n('rx'), n('ry'), 0, 0, 7);
			return path;
		case 'polygon':
			return new Path2D('M' + (el.getAttribute('points') ?? '') + 'Z');
	}
}

/** The pen has stopped. Some drawings never stop moving, and those count too. */
export const isDrawn = (svg: SVGSVGElement) =>
	!svg
		.getAnimations({ subtree: true })
		.some(
			(one) =>
				one.playState === 'running' &&
				one.effect?.getComputedTiming().endTime !== Number.POSITIVE_INFINITY,
		);
