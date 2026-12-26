function repeat(n: number, fn: (i: number) => string) {
	return Array.from({ length: n }, (_, i) => fn(i)).join(' ');
}
export function Junction() {
	return (
		<svg
			className="as-draft as-junction"
			viewBox="0 0 224 280"
			preserveAspectRatio="none"
			aria-hidden="true"
		>
			<path
				d="M9 20V260M56 20V260M170 20V260M208 20V260M0 42H224M0 140H224M0 238H224"
				opacity=".48"
				strokeDasharray="12 5 2 5"
			/>
			<path
				d="M9 98V80H170V98M9 182V200H170V182M4 85l10 -10M51 85l10 -10M165 85l10 -10M4 205l10 -10M51 205l10 -10M165 205l10 -10"
				opacity=".55"
			/>
			<path
				d="M9 136H213M9 144H213M9 136C89 136 91 38 170 38H213M9 144C89 144 91 46 170 46H213M9 144C89 144 91 242 170 242H213M9 136C89 136 91 234 170 234H213"
				strokeWidth="1.65"
			/>
			<path d={repeat(25, (i) => `M${10 + i * 8} 131v18`)} />
			{[1, -1].map((scale) => (
				<g key={scale} transform={`translate(0 140) scale(1 ${scale})`}>
					<path d="M39 1L32 -15M47 -2L39 -18M56 -7L46 -22M63 -12L51 -27M69 -18L56 -32M75 -24L62 -37M81 -31L67 -43M86 -37L72 -49M91 -43L77 -55M96 -49L82 -61M101 -55L87 -67M106 -61L92 -73M111 -67L98 -79M117 -72L104 -86M123 -76L112 -91M130 -80L120 -96M138 -84L130 -100M146 -87L141 -104M155 -89L152 -106M164 -89L163 -107M172 -89V-107M180 -89V-107M188 -89V-107M196 -89V-107M204 -89V-107" />
				</g>
			))}
		</svg>
	);
}

export function Arch() {
	return (
		<svg className="as-draft" viewBox="0 0 200 130" aria-hidden="true">
			<path d="M0 6H200M0 10H200M0 14H200M0 121H32M168 121H200M0 116H32M168 116H200M0 108H32M168 108H200M0 126H27M173 126H200" />
			<path
				d="M12 109A88 88 0 0 1 188 109M17 109A83 83 0 0 1 183 109M28 109A72 72 0 0 1 172 109M32 109A68 68 0 0 1 168 109"
				strokeWidth="1.75"
			/>
			<path
				d={repeat(25, (i) => {
					const a = (Math.PI * i) / 24;
					const point = (r: number) => [
						100 + Math.cos(a) * r,
						109 - Math.sin(a) * r,
					];
					return `M${point(83)}L${point(72)}`;
				})}
			/>
			<path
				d="M0 2V130M200 2V130M100 0V54M100 102V130M0 80H66M134 80H200"
				strokeDasharray="8 3 1 3"
				opacity=".56"
			/>
			<path
				d="M5 19H62Q24 34 5 77ZM195 19H138Q176 34 195 77Z"
				fill="currentColor"
				fillOpacity=".09"
			/>
		</svg>
	);
}
