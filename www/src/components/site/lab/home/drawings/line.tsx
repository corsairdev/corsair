import type { CSSProperties, ReactNode } from 'react';

export type Cut = { small: boolean };
export const paper = 'var(--background)',
	blue = 'currentColor';
export function repeat(n: number, draw: (i: number) => string) {
	return Array.from({ length: n }, (_, i) => draw(i)).join(' ');
}
export const ring = (x: number, y: number, r: number) =>
	`M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`;
export const box = (x: number, y: number, w: number, h: number) =>
	`M${x} ${y}h${w}v${h}h-${w}Z`;
export const polar = (x: number, y: number, r: number, deg: number) =>
	[
		x + r * Math.sin((deg * Math.PI) / 180),
		y - r * Math.cos((deg * Math.PI) / 180),
	]
		.map((v) => +v.toFixed(2))
		.join(' ');
export const ticks = (
	x: number,
	y: number,
	r: number,
	n: number,
	start = 0,
	step = 360 / n,
) =>
	repeat(
		n,
		(i) =>
			`M${polar(x, y, r, start + i * step)}L${polar(x, y, r - (i % 5 ? 5 : 12), start + i * step)}`,
	);

export function Move({
	from,
	children,
}: {
	from: string;
	children: ReactNode;
}) {
	return (
		<g className="ad-move" style={{ '--from': from } as CSSProperties}>
			{children}
		</g>
	);
}
export function Measure({
	x,
	x2,
	y,
	y2,
	axis = (x + x2) / 2,
}: {
	x: number;
	x2: number;
	y: number;
	y2: number;
	axis?: number;
}) {
	return (
		<g opacity=".62" strokeWidth=".9" className="ad-guides">
			<path
				strokeDasharray="12 4 2 4"
				d={`M${axis} 4V386M12 ${y}H628M12 ${y2}H628`}
			/>
			<path
				d={
					`M${x - 12} ${y - 18}H${x2 + 12}M${x - 20} ${y - 9}V${y2 + 9}M${x - 25} ${y + 5}l10 -10M${x - 25} ${y2 + 5}l10 -10` +
					[x, x2]
						.map(
							(a) =>
								`M${a} ${y - 29}v25M${a - 5} ${y - 13}l10 -10M${a} ${y2 - 6}v23`,
						)
						.join('')
				}
			/>
		</g>
	);
}
export function Person({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`} fill={blue} stroke="none">
			<circle cy="-28" r="3" />
			<path d="M-5 -13L-4 -22Q0 -27 4 -22L6 -13L4 -12L3 -18L4 -10L3 0H1L0 -11L-2 0H-4L-3 -18L-4 -12Z" />
		</g>
	);
}
export function Water({ y }: { y: number }) {
	return (
		<g strokeWidth="1.2">
			<path d={`M14 ${y}H626`} />
			<path
				opacity=".66"
				d={repeat(
					40,
					(i) =>
						`M${20 + ((i * 97) % 532)} ${y + 5 + ((i * 7) % 29)}h${11 + ((i * 59) % 62)}`,
				)}
			/>
		</g>
	);
}

// Distant elevations share a horizon. Keep windows lighter than the section cut.
export function Waterfront({ y }: { y: number }) {
	return (
		<g transform={`translate(0 ${y})`} opacity=".52" strokeWidth=".85">
			<path d="M15 0H627M16 4H600M18 9H256M380 9H620" />
			{Array.from({ length: 22 }, (_, i) => 20 + 27 * i).map((x, i) => {
				const floors = 2 + ((i * 23 + Math.floor(i / 5) * 31) % 7);
				return (
					<g key={x} transform={`translate(${x} ${-floors * 6})`}>
						<path
							d={
								box(0, 0, 26, floors * 6) +
								'M4 0v-4h9v4M0 2h26M21 0v' +
								floors * 6 +
								repeat(floors, (j) => `M2 ${4 + 6 * j}h4m2 0h4m2 0h4`)
							}
						/>
					</g>
				);
			})}
		</g>
	);
}
