'use client';

import { useEffect } from 'react';
import { calm } from '../../kit/motion';

// Look again on every scroll, tap and change of size, once a frame at most.
function watch(see: () => void) {
	let frame = 0;
	let over = false;
	const look = () => {
		if (over) return;
		frame ||= requestAnimationFrame(() => {
			frame = 0;
			see();
		});
	};
	// A tap can bring in another drawing.
	const tap = () => window.setTimeout(look, 320);
	const first = window.setTimeout(look, 400);
	// The rows you swipe scroll too, and only a capture hears them.
	const scroll = { passive: true, capture: true };
	document.addEventListener('scroll', look, scroll);
	document.addEventListener('click', tap);
	window.addEventListener('resize', look);
	return () => {
		over = true;
		window.clearTimeout(first);
		cancelAnimationFrame(frame);
		document.removeEventListener('scroll', look, scroll);
		document.removeEventListener('click', tap);
		window.removeEventListener('resize', look);
	};
}

type Painter = ReturnType<typeof import('./painter').paint>;

function withoutMouse(painter: Painter) {
	const rest = watch(() => painter.look(calm()));
	return () => {
		rest();
		painter.stop();
	};
}

function withMouse(painter: Painter) {
	const rest = watch(painter.tempt);
	const move = (e: PointerEvent) => painter.move(e.clientX, e.clientY);
	const edge = document.documentElement;
	window.addEventListener('pointermove', move, { passive: true });
	edge.addEventListener('pointerleave', painter.leave);
	return () => {
		rest();
		painter.stop();
		window.removeEventListener('pointermove', move);
		edge.removeEventListener('pointerleave', painter.leave);
	};
}

// The mouse is a brush for the pen drawings, and only for them: nothing follows
// it over the page. One part of each drawing has its colour already, so you can
// guess what the mouse does. On a phone each drawing is painted once, when you
// scroll to it. The painter comes after the page itself works.
export function Brush() {
	useEffect(() => {
		const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
		if (mouse && calm()) return;
		let left = false;
		let stop: (() => void) | undefined;
		import('./painter')
			.then(({ paint }) => {
				if (!left) stop = (mouse ? withMouse : withoutMouse)(paint());
			})
			// Without it the drawings stay uncoloured. Nothing else depends on it.
			.catch(() => {});
		return () => {
			left = true;
			stop?.();
		};
	}, []);
	return null;
}
