import './lettering.css';

/**
 * The closing wordmark: corsair.dev lettered in outline on construction lines,
 * cropped by the bottom edge of the page so it sits flush with no space under
 * it. The i is set dotless (ı) and its dot drawn as a rust square; with the
 * period, those are the only ink. Michroma metrics at 100 units (measured in
 * the browser): cap height 75, x-height 56.25, the i's dot a 9.38 square
 * 6.25 into the glyph; the word is 682.77 wide.
 */
const W = 682.77;
const CAP = 75;
const XH = 56.25;
const IDOT = { x: 356.83 + 6.25, size: 9.38 };
/** How much of the letters' foot the page edge cuts off, in font units. */
const CROP = 9;

export function Lettering({ className }: { className?: string }) {
	return (
		<div className={`lt ${className ?? ''}`} aria-hidden>
			<div className="lt-box">
				<svg
					className="lt-svg"
					viewBox={`-2 -92 ${W + 4} ${92 - CROP}`}
					preserveAspectRatio="xMidYMin meet"
				>
					<g className="lt-guides">
						<line x1={-2} x2={W + 2} y1={-CAP} y2={-CAP} />
						<line x1={-2} x2={W + 2} y1={-XH} y2={-XH} />
						<text x={W} y={-CAP - 4} textAnchor="end">
							Cap height
						</text>
						<text x={W} y={-XH - 4} textAnchor="end">
							x-height
						</text>
					</g>
					<text className="lt-word" x={0} y={0}>
						corsaır<tspan className="lt-dot">.</tspan>dev
					</text>
					<rect
						className="lt-idot"
						x={IDOT.x}
						y={-CAP}
						width={IDOT.size}
						height={IDOT.size}
					/>
				</svg>
			</div>
		</div>
	);
}
