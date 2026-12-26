'use client';
import type { CSSProperties, ReactNode } from 'react';
import { useState } from 'react';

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

	return (
		<button
			type="button"
			className="station-lens"
			data-used={used}
			data-intro={intro}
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
			aria-pressed={used}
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
