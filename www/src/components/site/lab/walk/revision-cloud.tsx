'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

/**
 * The architect's red pen: a scalloped revision cloud drawn around whatever
 * it wraps. The page's one red, used for the call that waits for your OK.
 */
export function RevisionCloud({
	children,
	label,
	className,
}: {
	children: ReactNode;
	label?: string;
	className?: string;
}) {
	const ref = useRef<HTMLSpanElement>(null);
	const [box, setBox] = useState({ w: 0, h: 0 });

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const ro = new ResizeObserver(([entry]) => {
			const { width, height } = entry.contentRect;
			setBox({ w: Math.round(width), h: Math.round(height) });
		});
		ro.observe(el);
		return () => ro.disconnect();
	}, []);

	const pad = 7;
	const w = box.w + pad * 2;
	const h = box.h + pad * 2;
	const path = w > 0 ? scallops(w, h, 14) : '';

	return (
		<span ref={ref} className={`wk-cloud ${className ?? ''}`}>
			{children}
			{path ? (
				<svg
					className="wk-cloud-line"
					width={w}
					height={h}
					viewBox={`0 0 ${w} ${h}`}
					style={{ left: -pad, top: -pad }}
					aria-hidden
				>
					<path d={path} />
				</svg>
			) : null}
			{label ? <span className="wk-cloud-label">{label}</span> : null}
		</span>
	);
}

/** Arcs bulging outward along each side of a w×h rectangle. */
function scallops(w: number, h: number, size: number) {
	const side = (len: number) => Math.max(2, Math.round(len / size));
	const parts: string[] = [`M 0 0`];
	const run = (x0: number, y0: number, x1: number, y1: number) => {
		const n = side(Math.hypot(x1 - x0, y1 - y0));
		const r = Math.hypot(x1 - x0, y1 - y0) / n / 2 + 0.5;
		for (let i = 1; i <= n; i++) {
			const x = x0 + ((x1 - x0) * i) / n;
			const y = y0 + ((y1 - y0) * i) / n;
			parts.push(
				`A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`,
			);
		}
	};
	run(0, 0, w, 0);
	run(w, 0, w, h);
	run(w, h, 0, h);
	run(0, h, 0, 0);
	return parts.join(' ');
}
