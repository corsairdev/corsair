'use client';

import type { CSSProperties } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Frame, LayoutSpec } from './world';
import {
	buildWorld,
	G1,
	G2,
	INK,
	PAPER,
	RUST,
	restFrame,
	timeline,
	tonePaths,
} from './world';

const TONES = [
	[G1, 'g1'],
	[G2, 'g2'],
	[INK, 'ink'],
	[PAPER, 'paper'],
	[RUST, 'rust'],
] as const;

/**
 * The world for one layout (desktop or phone). The static scene is one path per
 * tone; the one motion is a rust block stepping along the paths to an app.
 */
export function PixelScene({
	spec,
	className,
}: {
	spec: LayoutSpec;
	className: string;
}) {
	const world = useMemo(() => buildWorld(spec), [spec]);
	const paths = useMemo(() => tonePaths(world), [world]);
	const frames = useMemo(() => timeline(world), [world]);
	const rest = useMemo(() => restFrame(world), [world]);
	const [frame, setFrame] = useState<Frame>(rest);
	const root = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let i = 0;
		let timer = 0;
		const tick = () => {
			// the hidden layout (phone or desktop) doesn't animate
			if (root.current?.offsetParent === null) {
				timer = window.setTimeout(tick, 500);
				return;
			}
			const f = frames[i];
			setFrame(f);
			i = (i + 1) % frames.length;
			timer = window.setTimeout(tick, f.ms);
		};
		setFrame({ ms: 0 });
		timer = window.setTimeout(tick, 900);
		return () => window.clearTimeout(timer);
	}, [frames]);

	const lit = frame.tower !== undefined ? world.towers[frame.tower] : null;
	const litRows = frame.lit ?? 0;
	const litTop = lit ? lit.y + lit.h - litRows : 0;
	const tagged = frame.tag !== undefined ? world.towers[frame.tag] : null;
	// captions hang on one line above the tallest tower, so none overlaps a neighbour
	const tagRow = Math.min(...world.towers.map((t) => t.y));

	return (
		<div
			ref={root}
			className={`px-scene ${className}`}
			style={{ '--cols': spec.cols, '--rows': spec.rows } as CSSProperties}
		>
			<svg
				viewBox={`0 0 ${spec.cols} ${spec.rows}`}
				shapeRendering="crispEdges"
				aria-hidden="true"
			>
				{TONES.map(([tone, name]) =>
					paths[tone] ? (
						<path key={name} className={`px-${name}`} d={paths[tone]} />
					) : null,
				)}
				{lit && litRows > 0 ? (
					<g>
						<rect
							className="px-rust"
							x={lit.x}
							y={litTop}
							width={lit.w}
							height={litRows}
						/>
						<path
							className="px-paper"
							d={lit.glyph
								.filter(([, y]) => y >= litTop)
								.map(([x, y]) => `M${x} ${y}h1v1h-1z`)
								.join('')}
						/>
					</g>
				) : null}
				{frame.trail?.map(([x, y]) => (
					<rect
						key={`${x}-${y}`}
						className="px-rust"
						x={x}
						y={y}
						width={1}
						height={1}
					/>
				))}
				{frame.call ? (
					<rect
						className="px-rust"
						x={frame.call[0]}
						y={frame.call[1]}
						width={1}
						height={1}
					/>
				) : null}
			</svg>
			{tagged ? (
				<p
					className={`px-tag px-tag-${tagged.tag}`}
					aria-hidden="true"
					style={
						{
							'--c':
								tagged.tag === 'end'
									? tagged.x + tagged.w
									: tagged.x + tagged.w / 2 - 1,
							'--r': tagRow,
						} as CSSProperties
					}
				>
					<code>
						<span>{tagged.app.name}.</span>
						{tagged.app.op}
					</code>
					{tagged.app.held ? <em>Waits for your OK</em> : null}
				</p>
			) : null}
		</div>
	);
}
