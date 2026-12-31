/** A drawing with its paint: a canvas that lies exactly over it. */
export type Sheet = {
	svg: SVGSVGElement;
	canvas: HTMLCanvasElement;
	/** Where the brush has been. */
	mask: HTMLCanvasElement;
	/** The whole drawing in colour. */
	colour: HTMLCanvasElement;
	width: number;
	height: number;
	/** Pixels of the canvas for one of the page. */
	scale: number;
	/** When its colours were mixed, or 0 when that must happen again. */
	at: number;
};

function canvasOf(width: number, height: number, scale: number) {
	const canvas = document.createElement('canvas');
	canvas.width = Math.round(width * scale);
	canvas.height = Math.round(height * scale);
	return canvas;
}

/** True while the sheet still has the size of its drawing. */
export const fits = (sheet: Sheet, box: DOMRect) =>
	sheet.canvas.isConnected &&
	Math.abs(sheet.width - box.width) < 1 &&
	Math.abs(sheet.height - box.height) < 1;

/** Lays the canvas exactly over its drawing. */
export function place({ svg, canvas }: Sheet) {
	const host = canvas.parentElement;
	if (!host) return;
	const a = svg.getBoundingClientRect();
	const b = host.getBoundingClientRect();
	canvas.style.left = a.left - b.left - host.clientLeft + 'px';
	canvas.style.top = a.top - b.top - host.clientTop + 'px';
}

/** A new sheet. Paint from an old one stretches with the drawing. */
export function layOver(svg: SVGSVGElement, old?: Sheet): Sheet | undefined {
	const host = svg.parentElement;
	if (!host) return;
	old?.canvas.remove();
	const { width, height } = svg.getBoundingClientRect();
	const scale = Math.min(2, window.devicePixelRatio || 1);
	const canvas = canvasOf(width, height, scale);
	canvas.className = 'as-paint';
	canvas.setAttribute('aria-hidden', 'true');
	canvas.style.cssText = `position:absolute;pointer-events:none;width:${width}px;height:${height}px`;
	if (getComputedStyle(host).position === 'static')
		host.style.position = 'relative';
	host.append(canvas);
	const sheet = {
		svg,
		canvas,
		mask: canvasOf(width, height, scale),
		colour: canvasOf(width, height, scale),
		width,
		height,
		scale,
		at: 0,
	};
	if (old)
		sheet.mask
			.getContext('2d')
			?.drawImage(old.mask, 0, 0, sheet.mask.width, sheet.mask.height);
	place(sheet);
	return sheet;
}

/** Shows the colours where the brush has been, under the ink. */
export function show({ canvas, mask, colour }: Sheet, dark: boolean) {
	const pen = canvas.getContext('2d');
	if (!pen) return;
	pen.globalCompositeOperation = 'source-over';
	pen.clearRect(0, 0, canvas.width, canvas.height);
	pen.drawImage(mask, 0, 0);
	pen.globalCompositeOperation = 'source-in';
	pen.drawImage(colour, 0, 0);
	canvas.style.mixBlendMode = dark ? 'lighten' : 'multiply';
	canvas.style.opacity = dark ? '1' : '0.94';
}
