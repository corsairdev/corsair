// The wordmark set in outline on its construction lines, standing on the bottom
// edge of the page. The i is dotless (ı) and its dot is a
// rust square. Michroma at 100 units: cap height 75, x-height 56.25.
const wide = 682.77;

export function Lettering() {
	return (
		<svg
			className="as-lettering as-width"
			viewBox={`-2 -92 ${wide + 4} 92.6`}
			aria-hidden="true"
		>
			{[
				[-75, 'Cap height'],
				[-56.25, 'x-height'],
			].map(([y, label]) => (
				<g key={label}>
					<path d={`M-2 ${y}H${wide + 2}`} />
					<text x={wide} y={Number(y) - 4} textAnchor="end">
						{label}
					</text>
				</g>
			))}
			<text className="as-word">
				corsaır<tspan>.</tspan>dev
			</text>
			<rect x="363.08" y="-75" width="9.38" height="9.38" />
		</svg>
	);
}
