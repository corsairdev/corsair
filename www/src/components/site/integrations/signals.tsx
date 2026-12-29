'use client';

import type { CSSProperties } from 'react';
import type { IntegrationRiskLevel } from '@/lib/integration-page.types';
import { edge, hair, outline, Shade } from '../drawing/ironwork';
import { repeat, ring } from '../drawing/line';
import { modes, operationOutcome } from '../products/access-modes';
import { useRule } from './rule';
import './signals.css';

// Railway semaphores: an arm that points up lets the train go, an arm halfway
// says wait, a flat arm says stop. The rule you pick sets all of them.
const paper = 'var(--background)';
const words: Record<IntegrationRiskLevel, string> = {
	read: 'Read',
	write: 'Write',
	destructive: 'Delete',
};
type Post = { x: number; y: number; is: string; name: string };

// A lattice post with a finial on top.
function Mast({ x, top, foot }: { x: number; top: number; foot: number }) {
	const steps = Math.round((foot - top - 14) / 22);
	const tall = (foot - top - 14) / steps;
	return (
		<g transform={`translate(${x} 0)`} fill={paper}>
			<path d={`M-9 ${top + 12}H9V${foot}H-9Z`} strokeWidth={edge} />
			<path
				d={repeat(steps, (i) => {
					const y = top + 13 + i * tall;
					return `M-9 ${y}L9 ${y + tall}M9 ${y}L-9 ${y + tall}`;
				})}
				strokeWidth={hair}
			/>
			<path
				d={`M-12 ${top + 12}v-6h24v6ZM0 ${top - 20}v9`}
				strokeWidth={edge}
			/>
			<circle cy={top - 1} r="7" strokeWidth={edge} />
		</g>
	);
}
function Arm({ x, y, is }: Post) {
	return (
		<g transform={`translate(${x} ${y})`} className="sg-arm" data-is={is}>
			<g className="sg-lamp" fill={paper}>
				<path d="M7 -10h18v20h-18Z" strokeWidth={edge} />
				<circle cx="16" r="6.5" strokeWidth={edge} />
			</g>
			<g className="sg-blade">
				<path d="M9 -8L-86 -12V12L9 8Z" strokeWidth={outline} />
				<path d="M-68 -11.2V11.2L-56 10.700V-10.700Z" />
			</g>
			<circle r="6" fill={paper} strokeWidth={edge} />
			<circle r="1.6" fill="currentColor" stroke="none" />
		</g>
	);
}
// The name of the arm and what it says now.
function Plate({ x, y, is, name, left }: Post & { left?: boolean }) {
	return (
		<g
			transform={`translate(${x} ${y})`}
			textAnchor={left ? 'start' : 'middle'}
			stroke="none"
			fill="currentColor"
		>
			<text className="sg-name">{name}</text>
			<text y="19" className="sg-is" data-is={is}>
				{is}
			</text>
		</g>
	);
}
function Board({ x, y, app }: { x: number; y: number; app: string }) {
	return (
		<g transform={`translate(${x} ${y})`}>
			<circle r="29" fill="#fff" strokeWidth={outline} />
			<circle r="24.500" fill="none" strokeWidth={hair} />
			<image
				href={'/marks/' + app}
				x="-14"
				y="-14"
				width="28"
				height="28"
				className="sg-app"
				data-app={app}
			/>
		</g>
	);
}
// Rails, sleepers and the ground, seen from the side.
function Ground({ y }: { y: number }) {
	return (
		<>
			<path d={`M0 ${y}H560`} strokeWidth={outline} />
			<path
				d={repeat(27, (i) => `M${12 + i * 20.5} ${y + 5}h12v5h-12Z`)}
				strokeWidth={hair}
			/>
		</>
	);
}

// One post with the arms above each other.
function Single({ arms, app }: { arms: Post[]; app: string }) {
	const top = 48;
	return (
		<>
			<path
				d={
					'M296 74V384M312 74V384' +
					repeat(20, (i) => `M296 ${84 + i * 15.2}h16`)
				}
				strokeWidth={hair}
			/>
			<Mast x={270} top={top} foot={384} />
			<path d="M246 384h48v-12h-48Z" fill={paper} strokeWidth={edge} />
			{arms.map((arm, i) => (
				<g key={arm.name}>
					<Arm {...arm} x={270} y={96 + i * 98} />
					<Plate {...arm} x={332} y={94 + i * 98} left />
				</g>
			))}
			<Board x={120} y={330} app={app} />
			<path d="M120 359V384M108 384h24" strokeWidth={edge} />
		</>
	);
}
// Short posts on a beam. The beam stands on one mast, or on two legs over the
// line.
function Beam({
	arms,
	app,
	legs,
}: {
	arms: Post[];
	app: string;
	legs: number[];
}) {
	const across = arms.length === 3 ? [128, 290, 452] : [180, 400];
	return (
		<>
			{legs.map((x) => (
				<g key={x}>
					<Mast x={x} top={232} foot={384} />
					<path
						d={`M${x - 22} 384h44v-12h-44Z`}
						fill={paper}
						strokeWidth={edge}
					/>
				</g>
			))}
			{legs.length === 1 && (
				<path
					d="M281 330L186 236M281 318L200 236M299 330L394 236M299 318L380 236"
					strokeWidth={edge}
				/>
			)}
			{across.map((x) => (
				<Mast key={x} x={x} top={66} foot={214} />
			))}
			<g fill={paper}>
				<path d="M30 214H530V238H30Z" strokeWidth={outline} />
				<path
					d={repeat(
						25,
						(i) => `M${30 + i * 20} 214l20 24M${50 + i * 20} 214l-20 24`,
					)}
					strokeWidth={hair}
				/>
				<path d="M30 214V188H530V214" fill="none" strokeWidth={hair} />
				<path
					d={repeat(11, (i) => `M${30 + i * 50} 214V188`)}
					strokeWidth={hair}
				/>
			</g>
			{arms.map((arm, i) => (
				<g key={arm.name}>
					<Arm {...arm} x={across[i]} y={118} />
					<rect
						x={across[i] - 46}
						y="250"
						width="92"
						height="50"
						rx="2"
						fill={paper}
						strokeWidth={edge}
					/>
					<path
						d={
							`M${across[i] - 30} 238v12M${across[i] + 30} 238v12` +
							ring(across[i] - 39, 257, 1.4) +
							ring(across[i] + 39, 257, 1.4)
						}
						strokeWidth={hair}
					/>
					<Plate {...arm} x={across[i]} y={271} />
				</g>
			))}
			<Board x={legs.length === 1 ? 128 : 290} y={345} app={app} />
			{legs.length === 1 && (
				<path d="M128 374V384M116 384h24" strokeWidth={edge} />
			)}
		</>
	);
}

// The same app always gets the same signals.
const kind = (id: string) =>
	[...id].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % 3;

export function Signals({
	app,
	levels,
}: {
	app: { id: string; name: string };
	// The kinds of calls this app has.
	levels: IntegrationRiskLevel[];
}) {
	const [mode] = useRule();
	const arms = levels.map((level) => ({
		x: 0,
		y: 0,
		name: words[level],
		is: operationOutcome(app.id, level, modes[mode].actions),
	}));
	if (!arms.length) return null;
	const shape = arms.length === 1 ? 0 : kind(app.id);
	return (
		<svg
			className="as-draft iron sg"
			viewBox="0 0 560 400"
			role="img"
			style={{ '--arms': arms.length } as CSSProperties}
			aria-label={
				'Signals for ' +
				app.name +
				'. ' +
				arms.map((arm) => arm.name + ': ' + arm.is).join('. ') +
				'.'
			}
		>
			<defs>
				<Shade id="sg-shade" />
			</defs>
			<Ground y={384} />
			{shape === 0 ? (
				<Single arms={arms} app={app.id} />
			) : (
				<Beam arms={arms} app={app.id} legs={shape === 1 ? [62, 512] : [290]} />
			)}
		</svg>
	);
}
