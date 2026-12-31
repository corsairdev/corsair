import type { CSSProperties } from 'react';

// Six by three blocks on their ink extrusion. The colours step along the
// diagonals, one block every two seconds.
const POSTER_FILLS = ['cobalt', 'amber', 'rust'];
export function PosterBlocks() {
	const s = 40;
	const blocks = [];
	for (let r = 0; r < 3; r++)
		for (let c = 0; c < 6; c++) {
			const x = 40 + 80 * c;
			const y = 80 * r;
			const k = (c + r) % 3;
			const ext = [
				[x, y],
				[x, y + s],
				[x + s, y + s],
				[x + s - s, y + s + s],
				[x - s, y + s + s],
				[x - s, y + s],
			]
				.map((p) => p.join(','))
				.join(' ');
			blocks.push(
				<g key={`${r}-${c}`}>
					<polygon points={ext} fill="currentColor" />
					<rect
						x={x}
						y={y}
						width={s}
						height={s}
						className={POSTER_FILLS[k]}
						style={{ '--dly': `${-k * 2 + (r + c) * 0.08}s` } as CSSProperties}
					/>
				</g>,
			);
		}
	return (
		<svg className="poster-blocks" viewBox="0 0 480 240" aria-hidden="true">
			{blocks}
		</svg>
	);
}
