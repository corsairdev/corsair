'use client';

import type { CSSProperties } from 'react';
import { Fragment, useEffect, useRef, useState } from 'react';
import type { Stroke } from './twa-geometry';
import { DRAW_END, GLASS, LAYERS, MIRROR } from './twa-geometry';
import './twa-live.css';

/*
 * The TWA Flight Center's west elevation, drawn while you watch.
 *
 * Every line is traced by hand over the HABS measured drawing (3500 × 670,
 * the same frame as the scan) and kept as one vector path. The building is
 * symmetric about its entrance, so the left half is authored and mirrored;
 * both halves are drawn at once, the way a draftsman works out from an axis.
 *
 * Order: ground, low wings, piers, the two wing shells, the dome, glazing,
 * doors. When the glazing is in, the panes take a quiet glass tint and a
 * reflection passes over them now and then.
 */

const timing = (s: Stroke) =>
	({ '--at': `${s.at}s`, '--dur': `${s.dur}s` }) as CSSProperties;

function Line({ s, id }: { s: Stroke; id: string }) {
	if (s.dash) {
		// a dashed line can't also be drawn with its dash array, so a solid
		// copy of it is drawn into a mask and the dashes show through
		return (
			<path
				d={s.d}
				className={`twl-dash twl-${s.w}`}
				strokeDasharray={s.dash}
				mask={`url(#${id})`}
			/>
		);
	}
	return (
		<path
			d={s.d}
			className={`twl-ln twl-${s.w}`}
			pathLength={1}
			style={timing(s)}
		/>
	);
}

export function TwaLiveElevation() {
	const ref = useRef<HTMLElement>(null);
	const [seen, setSeen] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(
			(entries) => {
				if (entries.some((e) => e.isIntersecting)) {
					setSeen(true);
					io.disconnect();
				}
			},
			{ threshold: 0.2 },
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);

	const dashed = LAYERS.flatMap((l, li) =>
		l.paths
			.map((s, pi) => ({ s, id: `twl-m-${li}-${pi}` }))
			.filter(({ s }) => s.dash),
	);

	return (
		<figure
			ref={ref}
			className="bp-elevation twl"
			data-seen={seen ? '' : undefined}
			style={{ '--twl-end': `${DRAW_END}s` } as CSSProperties}
		>
			<div className="bp-elev-stage">
				<svg
					viewBox="0 0 3500 670"
					preserveAspectRatio="xMidYMax slice"
					role="img"
					aria-label="Line drawing of the TWA Flight Center’s west elevation: two concrete wing roofs on canted piers, meeting over a domed shell and a glass entrance."
				>
					<defs>
						<clipPath id="twl-glass-clip">
							{GLASS.map((d) => (
								<Fragment key={d}>
									<path d={d} />
									<path d={d} transform={MIRROR} />
								</Fragment>
							))}
						</clipPath>
						<linearGradient
							id="twl-tint"
							x1="0"
							y1="0"
							x2="0"
							y2="670"
							gradientUnits="userSpaceOnUse"
						>
							<stop offset="0" className="twl-tint-top" />
							<stop offset="1" className="twl-tint-low" />
						</linearGradient>
						<linearGradient id="twl-sheen" x1="0" y1="0" x2="1" y2="0">
							<stop offset="0" className="twl-sheen-0" />
							<stop offset="0.42" className="twl-sheen-1" />
							<stop offset="0.5" className="twl-sheen-2" />
							<stop offset="0.55" className="twl-sheen-1" />
							<stop offset="0.62" className="twl-sheen-3" />
							<stop offset="0.66" className="twl-sheen-1" />
							<stop offset="1" className="twl-sheen-0" />
						</linearGradient>
						{dashed.map(({ s, id }) => (
							<mask
								key={id}
								id={id}
								maskUnits="userSpaceOnUse"
								x="0"
								y="0"
								width="3500"
								height="670"
							>
								<path
									d={s.d}
									className="twl-ln twl-mask"
									pathLength={1}
									style={timing(s)}
								/>
							</mask>
						))}
					</defs>

					{/* the glass, behind the mullions */}
					<g className="twl-glass" clipPath="url(#twl-glass-clip)">
						<rect width="3500" height="670" fill="url(#twl-tint)" />
						<g className="twl-sheen">
							<rect
								x="-260"
								width="520"
								height="670"
								fill="url(#twl-sheen)"
								transform="skewX(-24)"
							/>
						</g>
					</g>

					{LAYERS.map((layer, li) => (
						<g key={layer.id} className={`twl-layer twl-${layer.id}`}>
							{[false, true].map((mirrored) => (
								<g
									key={String(mirrored)}
									transform={mirrored ? MIRROR : undefined}
								>
									{layer.paths.map((s, pi) =>
										mirrored && !s.mirror ? null : (
											<Line key={s.d} s={s} id={`twl-m-${li}-${pi}`} />
										),
									)}
								</g>
							))}
						</g>
					))}
				</svg>
			</div>
			<figcaption>
				<span>West elevation · TWA Flight Center, Eero Saarinen, 1962</span>
				<span>Traced after the Historic American Buildings Survey</span>
			</figcaption>
		</figure>
	);
}
