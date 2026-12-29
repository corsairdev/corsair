'use client';

import { useEffect, useRef } from 'react';
import { calm } from '../kit/motion';

// The wordmark set in outline, standing on the bottom
// edge of the page. The i is dotless (ı) and its dot is a
// rust square. Michroma at 100 units: cap height 75, x-height 56.25.
const wide = 682.77;

// The letters fill with light where the pointer is. When they come into view
// the light passes over them once, so a phone sees it too.
export function Lettering() {
	const svg = useRef<SVGSVGElement>(null);
	const lamp = useRef<SVGRadialGradientElement>(null);
	useEffect(() => {
		const node = svg.current;
		const light = lamp.current;
		if (!node || !light || calm()) return;
		const goal = { x: -160, y: -30 };
		const now = { x: -160, y: -30 };
		let frame = 0;
		let last = 0;
		let sweep = 0;
		const tick = (time: number) => {
			const passed = Math.min(0.05, (time - last) / 1000);
			last = time;
			if (sweep) goal.x += passed * 420;
			if (sweep && goal.x > wide + 200) sweep = 0;
			const ease = 1 - Math.exp(-passed * 9);
			now.x += (goal.x - now.x) * ease;
			now.y += (goal.y - now.y) * ease;
			light.setAttribute('cx', now.x.toFixed(1));
			light.setAttribute('cy', now.y.toFixed(1));
			light.setAttribute('fx', now.x.toFixed(1));
			light.setAttribute('fy', now.y.toFixed(1));
			frame =
				sweep || Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) > 0.4
					? requestAnimationFrame(tick)
					: 0;
		};
		const wake = () => {
			if (frame) return;
			last = performance.now();
			frame = requestAnimationFrame(tick);
		};
		const footer = node.closest('footer') ?? node;
		const move = (event: Event) => {
			const e = event as PointerEvent;
			if (e.pointerType !== 'mouse') return;
			const box = node.getBoundingClientRect();
			const scale = (wide + 4) / box.width;
			sweep = 0;
			goal.x = (e.clientX - box.left) * scale - 2;
			goal.y = (e.clientY - box.top) * scale - 80;
			wake();
		};
		const seen = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				seen.disconnect();
				sweep = 1;
				wake();
			},
			{ threshold: 0.5 },
		);
		seen.observe(node);
		footer.addEventListener('pointermove', move);
		return () => {
			cancelAnimationFrame(frame);
			seen.disconnect();
			footer.removeEventListener('pointermove', move);
		};
	}, []);
	return (
		<svg
			ref={svg}
			className="as-lettering as-width"
			viewBox={`-2 -80 ${wide + 4} 82.4`}
			aria-hidden="true"
		>
			<defs>
				<radialGradient
					ref={lamp}
					id="word-light"
					gradientUnits="userSpaceOnUse"
					cx="-160"
					cy="-30"
					r="130"
				>
					<stop offset="0" stopColor="var(--primary)" />
					<stop offset=".45" stopColor="var(--primary)" stopOpacity=".55" />
					<stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
				</radialGradient>
			</defs>
			<text className="as-word-shape" fill="url(#word-light)">
				corsaır.dev
			</text>
			<text className="as-word">
				corsaır<tspan>.</tspan>dev
			</text>
			<rect x="363.08" y="-75" width="9.38" height="9.38" />
		</svg>
	);
}
