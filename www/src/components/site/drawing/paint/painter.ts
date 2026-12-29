import { firstPart, mix } from './mix';
import { drawings, inView, isDrawn, onScreen } from './shapes';
import type { Sheet } from './sheet';
import { fits, layOver, place, show } from './sheet';

const reach = 36;
// Without a mouse the brush does a whole drawing by itself: this many rows, in
// this many milliseconds.
const rows = 5;
const time = 1400;
// With a mouse, one part has its colour before you come: a drawing somebody
// began to colour. It takes this many milliseconds.
const start = 900;
// A drawing that is smaller than this stays as it is.
const smallest = 140;

/** One touch of the brush: a blot with an uneven edge, never twice the same. */
function dab({ mask, scale }: Sheet, x: number, y: number, wide = reach) {
	const pen = mask.getContext('2d');
	if (!pen) return;
	pen.setTransform(scale, 0, 0, scale, 0, 0);
	for (const [size, alpha] of [
		[1, 0.16],
		[0.86, 0.3],
		[0.68, 0.6],
	]) {
		pen.globalAlpha = alpha;
		pen.beginPath();
		for (let i = 0; i <= 14; i++) {
			const turn = (i / 14) * Math.PI * 2;
			const far = wide * size * (0.86 + Math.random() * 0.22);
			pen.lineTo(x + Math.cos(turn) * far, y + Math.sin(turn) * far);
		}
		pen.fill();
	}
}

/**
 * The pen drawings are uncoloured. The pointer is a brush: where it goes, the
 * parts of a drawing take their colour, and they keep it while you are on the
 * page. The colour lies under the ink, as in a painted plan.
 */
export function paint() {
	const sheets = new Map<SVGSVGElement, Sheet>();
	// Changed since the last frame, so they must be shown again.
	const wet = new Set<Sheet>();
	// Their colours are old, but nobody sees them now.
	const stale = new Set<Sheet>();
	// The drawings the brush is busy with, and how far it is.
	const busy = new Map<Sheet, { began: number; gone: number }>();
	// The drawings that get their first colour, and since when.
	const begun = new Map<
		Sheet,
		{
			asked: number;
			since: number;
			done: number;
			part?: ReturnType<typeof firstPart>;
		}
	>();
	let last: { x: number; y: number } | undefined;
	let frame = 0;
	let over = false;

	const isDark = () => document.documentElement.classList.contains('dark');
	const remix = (sheet: Sheet) => {
		mix(sheet, isDark());
		place(sheet);
	};
	const open = (svg: SVGSVGElement, box: DOMRect) => {
		const old = sheets.get(svg);
		if (old && fits(old, box)) return old;
		const sheet = layOver(svg, old);
		if (!sheet) return;
		if (old) {
			wet.delete(old);
			stale.delete(old);
			wet.add(sheet);
		}
		sheets.set(svg, sheet);
		return sheet;
	};
	// One part, a little more on every frame.
	const begin = (sheet: Sheet, now: number) => {
		const run = begun.get(sheet);
		if (!run) return;
		run.asked ||= now;
		// Wait until the pen has drawn it, but not for ever.
		if (!run.since && now - run.asked < 3000 && !isDrawn(sheet.svg)) return;
		run.since ||= now;
		if (!sheet.at) remix(sheet);
		run.part ??= firstPart(sheet);
		const pen = sheet.mask.getContext('2d');
		const goal = Math.min(1, (now - run.since) / start);
		if (run.part && pen) {
			// What is still missing, on top of what is there.
			pen.setTransform(run.part.to);
			pen.globalAlpha = run.done < 1 ? (goal - run.done) / (1 - run.done) : 0;
			pen.fill(run.part.path);
			run.done = goal;
			wet.add(sheet);
		}
		if (!run.part || goal === 1) begun.delete(sheet);
	};
	// All of it at once.
	const soak = (sheet: Sheet) => {
		const pen = sheet.mask.getContext('2d');
		if (!pen) return;
		pen.setTransform(1, 0, 0, 1, 0, 0);
		pen.globalAlpha = 1;
		pen.fillRect(0, 0, sheet.mask.width, sheet.mask.height);
		sheet.at = 0;
		wet.add(sheet);
	};
	// Down the drawing from side to side, slowly at both ends.
	const brush = (sheet: Sheet, now: number) => {
		const run = busy.get(sheet);
		if (!run) return;
		run.began ||= now;
		const part = Math.min(1, (now - run.began) / time);
		const goal = part * part * (3 - 2 * part) * rows * sheet.width;
		const gap = sheet.height / rows;
		for (; run.gone < goal; run.gone += 12) {
			const row = Math.floor(run.gone / sheet.width);
			const along = run.gone / sheet.width - row;
			dab(
				sheet,
				sheet.width * (row % 2 ? 1 - along : along),
				gap * (row + along),
				gap * 1.3,
			);
			wet.add(sheet);
		}
		if (part < 1) return;
		busy.delete(sheet);
		soak(sheet);
	};
	const draw = (now: number) => {
		frame = 0;
		for (const sheet of busy.keys()) brush(sheet, now);
		for (const sheet of [...begun.keys()]) begin(sheet, now);
		for (const sheet of wet) {
			// The drawing may have changed since the last touch.
			const quiet = !busy.has(sheet) && !begun.has(sheet);
			if (!sheet.at || (quiet && now - sheet.at > 240)) remix(sheet);
			show(sheet, isDark());
		}
		wet.clear();
		if (busy.size || begun.size) wake();
	};
	const wake = () => {
		if (!frame && !over) frame = requestAnimationFrame(draw);
	};
	// Mix the colours again: now for what you see, later for the rest.
	const fresh = () => {
		for (const sheet of sheets.values()) {
			if (!sheet.canvas.isConnected) continue;
			sheet.at = 0;
			(onScreen(sheet.svg) ? wet : stale).add(sheet);
		}
	};
	const catchUp = () => {
		for (const sheet of stale)
			if (onScreen(sheet.svg)) {
				stale.delete(sheet);
				wet.add(sheet);
			}
	};
	// A drawing that has left the page takes its paint with it.
	const prune = () => {
		for (const [svg, sheet] of sheets) {
			if (svg.isConnected) continue;
			sheet.canvas.remove();
			sheets.delete(svg);
			wet.delete(sheet);
			stale.delete(sheet);
			busy.delete(sheet);
			begun.delete(sheet);
		}
	};
	// The drawings that have come into view or have a new size, on a new sheet.
	const arrivals = () => {
		prune();
		catchUp();
		return drawings().flatMap((svg) => {
			const box = svg.getBoundingClientRect();
			const old = sheets.get(svg);
			if (box.width < smallest || (!old && !inView(box))) return [];
			const sheet = open(svg, box);
			return sheet && sheet !== old ? [{ sheet, old }] : [];
		});
	};

	// After a choice changes a drawing, its paint follows.
	const again = () => {
		window.setTimeout(() => {
			fresh();
			wake();
		}, 700);
	};
	document.addEventListener('click', again);
	// The lamp: the night colours are there in the same moment.
	const lamp = new MutationObserver(() => {
		cancelAnimationFrame(frame);
		fresh();
		draw(performance.now());
	});
	lamp.observe(document.documentElement, { attributeFilter: ['class'] });

	return {
		move(x: number, y: number) {
			const from = last ?? { x, y };
			last = { x, y };
			for (const svg of drawings()) {
				const box = svg.getBoundingClientRect();
				if (
					box.width < smallest ||
					x < box.left - reach ||
					x > box.right + reach ||
					y < box.top - reach ||
					y > box.bottom + reach
				)
					continue;
				const sheet = open(svg, box);
				if (!sheet) continue;
				const far = Math.hypot(x - from.x, y - from.y);
				const steps = Math.min(30, Math.max(1, Math.ceil(far / 9)));
				for (let i = 1; i <= steps; i++)
					dab(
						sheet,
						from.x + ((x - from.x) * i) / steps - box.left,
						from.y + ((y - from.y) * i) / steps - box.top,
					);
				wet.add(sheet);
			}
			if (wet.size) wake();
		},
		/** Gives each drawing that has come into view its first colour. */
		tempt() {
			for (const { sheet, old } of arrivals()) {
				const run = old ? begun.get(old) : { asked: 0, since: 0, done: 0 };
				if (old) begun.delete(old);
				// The place of its part has changed with the size.
				if (run) begun.set(sheet, { ...run, part: undefined });
			}
			if (begun.size || wet.size) wake();
		},
		/**
		 * Paints what has come into view. A drawing that is painted already only
		 * changes when its size does.
		 */
		look(still: boolean) {
			for (const { sheet, old } of arrivals()) {
				if (old) busy.delete(old);
				if (old || still) soak(sheet);
				else busy.set(sheet, { began: 0, gone: 0 });
			}
			if (wet.size || busy.size) wake();
		},
		leave() {
			last = undefined;
		},
		stop() {
			over = true;
			cancelAnimationFrame(frame);
			document.removeEventListener('click', again);
			lamp.disconnect();
			for (const { canvas } of sheets.values()) canvas.remove();
			sheets.clear();
		},
	};
}
