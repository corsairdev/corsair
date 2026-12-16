'use client';

import type { CSSProperties, ReactNode } from 'react';

import { extrusion } from './art';
import { OPS } from './data';
import { useCycle } from './live';

const BAR = { x0: 64, pitch: 80, w: 52, top: 172, ground: 560 };
const REST = [236, 280, 212, 300, 256, 224];
const FULL = BAR.ground - BAR.top;

/**
 * Plate 02, Facade: six ink bars under a red slab, one per operation. The bar
 * of the call that is running rises to the slab and its name lights up in the
 * list beside it; the two windows trade places with each call.
 */
export function ActField({ children }: { children: ReactNode }) {
	const { ref, index } = useCycle<HTMLOListElement>(OPS.length, 2400);
	return (
		<>
			<div className="pst-type">
				{children}
				<ol
					ref={ref}
					className="pst-ops"
					style={{ '--i': index } as CSSProperties}
				>
					{OPS.map((o, i) => (
						<li key={o.op} data-on={i === index || undefined}>
							<span className="pst-ops-app">{o.app}</span>
							<code>{o.op}</code>
						</li>
					))}
				</ol>
			</div>
			<div className="pst-art pst-art--facade">
				<svg viewBox="0 0 560 600" role="img" aria-labelledby="pst-fac-t">
					<title id="pst-fac-t">
						Six ink bars stand under a red slab, one for each operation in the
						list; the bar of the call that is running rises to meet the slab.
					</title>
					<polygon
						className="pst-f-ink"
						points={extrusion(56, 48, 464, 96, 16)}
					/>
					<rect className="pst-f-red" x={56} y={48} width={464} height={96} />
					<rect
						className={index % 2 ? 'pst-f-paper' : 'pst-f-amber'}
						x={392}
						y={74}
						width={44}
						height={44}
					/>
					<rect
						className={index % 2 ? 'pst-f-amber' : 'pst-f-paper'}
						x={452}
						y={74}
						width={44}
						height={44}
					/>
					{OPS.map((o, i) => (
						<rect
							key={o.op}
							className="pst-f-ink pst-bar"
							x={BAR.x0 + BAR.pitch * i}
							y={BAR.top}
							width={BAR.w}
							height={FULL}
							style={{
								transform: `scaleY(${i === index ? 1 : REST[i]! / FULL})`,
							}}
						/>
					))}
					<rect
						className="pst-f-ink"
						x={24}
						y={BAR.ground}
						width={512}
						height={2}
					/>
				</svg>
			</div>
		</>
	);
}
