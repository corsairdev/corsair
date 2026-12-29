'use client';
import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { hasMouse } from '../kit/motion';

type Point = [number, number];
export function Lens({
	children,
	under,
	land,
	park,
	delay,
}: {
	children: ReactNode;
	under: ReactNode;
	land: Point;
	park: Point;
	delay: number;
}) {
	const [at, setAt] = useState(land);
	const [used, setUsed] = useState(false);
	const [intro, setIntro] = useState(true);
	// Without a mouse, the whole drawing takes its colour when you come to it.
	const [coloured, setColoured] = useState<boolean>();
	const lens = useRef<HTMLButtonElement>(null);
	useEffect(() => {
		if (!lens.current || hasMouse()) return;
		setColoured(false);
		const seen = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				setColoured(true);
				seen.disconnect();
			},
			{ threshold: 0.6 },
		);
		seen.observe(lens.current);
		return () => seen.disconnect();
	}, []);

	return (
		<button
			ref={lens}
			type="button"
			className="station-lens"
			data-used={used}
			data-intro={intro}
			data-coloured={coloured}
			onFocus={() => setIntro(false)}
			onPointerEnter={() => {
				setIntro(false);
				setUsed(true);
			}}
			onBlur={() => {
				setAt(park);
				setUsed(false);
			}}
			aria-label="Inspect the station in color"
			aria-pressed={coloured ?? used}
			style={
				{
					'--x': at[0] * 100 + '%',
					'--y': at[1] * 100 + '%',
					'--delay': delay + 'ms',
				} as CSSProperties
			}
			onPointerMove={(e) => {
				if (e.pointerType === 'touch') return;
				setUsed(true);
				const b = e.currentTarget.getBoundingClientRect();
				setAt([(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]);
			}}
			onPointerLeave={(e) => {
				if (e.pointerType === 'touch') return;
				setAt(park);
				setUsed(false);
			}}
			onClick={(e) => {
				if (coloured !== undefined) {
					setColoured(!coloured);
					return;
				}
				const b = e.currentTarget.getBoundingClientRect();
				setAt(
					e.detail
						? [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]
						: land,
				);
				setUsed(e.detail ? true : !used);
			}}
		>
			{children}
			<span className="station-paint" aria-hidden="true">
				{under}
			</span>
			<span className="station-glass" aria-hidden="true" />
		</button>
	);
}
