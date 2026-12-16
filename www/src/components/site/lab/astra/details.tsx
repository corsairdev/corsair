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

export function Safe() {
	return (
		<svg className="as-draft" viewBox="-190 -110 380 220" aria-hidden="true">
			<path
				d="M-132 -89H132V89H-132ZM-126 -82H126V82H-126ZM-124 -80H124V80H-124Z"
				strokeWidth="1.6"
			/>
			<path d="M-123 -79H123V79H-123Z" fill="url(#as-cut)" fillOpacity=".28" />
			<path
				d="M-175 0H175M0 -108V108M-148 -88V88M-155 -89H156M-155 89H156M-153 -84l10 -10M-153 94l10 -10"
				strokeDasharray="9 3 2 3"
			/>
			<circle r="76" fill="var(--background)" strokeWidth="3" />
			{[70, 58, 54, 50, 27, 10, 7].map((r) => (
				<circle key={r} r={r} strokeWidth={r === 54 ? 3 : 1.2} />
			))}
			{Array.from({ length: 24 }, (_, i) => i * 15).map((a) => (
				<g key={a} transform={`rotate(${a})`}>
					<circle cy="-64" r="2.8" />
					<circle cy="-64" r="1" fill="currentColor" />
					<path d="M0 -45V-41" />
					{a % 60 === 0 ? (
						<path
							d="M-3 -48H3L2 -10H-2Z"
							fill="var(--background)"
							strokeWidth="2"
						/>
					) : null}
				</g>
			))}
			<path
				d="M-114 -56H-92V56H-114ZM-107 -56V56M-113 -49H-46V-33H-113ZM-113 49H-46V33H-113ZM-106 -43H-51M-106 43H-51M86 -14H116V14H86ZM91 -10H111V10H91Z"
				fill="var(--background)"
				strokeWidth="2"
			/>
			<circle cx="101" r="6" />
		</svg>
	);
}

export function Archive() {
	return (
		<svg className="as-draft" viewBox="-190 -110 380 220" aria-hidden="true">
			<path
				d="M-155 -89H155M-155 89H155M-146 -103V103M146 -103V103M0 -105V105M-174 0H174"
				strokeDasharray="8 3 2 3"
			/>
			<path
				d="M-151 -83H151V-77H-151ZM-151 77H151V85H-151ZM-145 -77V77H145V-77ZM-140 -77V77H140V-77Z"
				strokeWidth="2"
			/>
			{[-92, 0, 92].map((x) => (
				<g key={x} transform={`translate(${x} 0)`}>
					<path
						d="M-45 -76V76M45 -76V76M-45 -71H45M-45 -22H45V-17H-45ZM-45 28H45V33H-45Z"
						strokeWidth="1.6"
					/>
					{[0, 50, 100].map((y) => (
						<g key={y} transform={`translate(0 ${y})`}>
							<path d="M-42 -69H42V-24H-42ZM-40 -67H40V-63H-40ZM-18 -58H18V-44H-18ZM-15 -55H15V-47H-15ZM-12 -36H12V-31H-12Z" />
							<path d="M-10 -31H10M-38 -26H38" strokeWidth="2.4" />
						</g>
					))}
				</g>
			))}
			<path d="M-163 -83V85M-168 -78l10 -10M-168 90l10 -10M-170 -83H-148M-170 85H-148" />
		</svg>
	);
}

// End elevation. The platform canopy repeats in bays beyond the crop.
export function Terminus() {
	return (
		<svg
			viewBox="-720 -170 1440 180"
			className="as-draft as-terminus"
			aria-hidden="true"
		>
			<defs>
				<g id="as-bay">
					<path
						d="M0 -56H118M0 -51H118M0 -49H118M0 -41H118M0 -39H118M0 -2H118M0 3H118"
						strokeWidth="1.3"
					/>
					<path d={repeat(8, (i) => `M${14.75 * i} -49l7.375 8l7.375 -8`)} />
					<path d="M0 -66V8M118 -66V8" strokeDasharray="4 3" />
					<path
						d="M-2 0V-32L-9 -39H9L2 -32V0ZM-17 -39Q-2 -34 -2 -16M17 -39Q2 -34 2 -16M-4 -5H4V0H-4Z"
						fill="var(--background)"
						strokeWidth="1.7"
					/>
					<path
						d="M16 -40V0M97 -40V0M102 -40V0M16 -33H100M16 -6H100M16 -29H100M16 -20H100M21 -39V0"
						opacity=".68"
					/>
					<path d={repeat(8, (i) => `M${21 + 9.5 * i} -38v35`)} opacity=".7" />
				</g>
				<g id="as-wing">
					{Array.from({ length: 6 }, (_, i) => 150 + i * 118).map((x) => (
						<use key={x} href="#as-bay" x={x} />
					))}
					<path
						d="M102 -85H164V-79H160V0H102ZM106 -74H156V-71H106M112 -60H152V-35H112ZM112 -28H152V-5H112Z"
						fill="var(--background)"
						strokeWidth="2"
					/>
					<path
						d={repeat(
							7,
							(i) => `M${116 + i * 5} -60V-35M${116 + i * 5} -28V-5`,
						)}
					/>
					<path d="M112 -48H152M112 -39H152M112 -24H152M112 -20H152M105 -5H159M105 -81H160M132 -97V6" />
				</g>
			</defs>
			<use href="#as-wing" />
			<use href="#as-wing" transform="scale(-1 1)" />
			<path
				d="M0 -164V9M-192 -130H192M-124 -29H124M-101 -148V9M101 -148V9M-720 -56H720"
				strokeDasharray="10 5 2 5"
				opacity=".5"
			/>
			<path
				d="M-108 0V-29A108 108 0 0 1 108 -29V0Z"
				strokeWidth="2"
				fill="var(--background)"
			/>
			{[104, 96, 91, 83, 40, 32].map((r) => (
				<path
					key={r}
					d={`M${-r} -29a${r} ${r} 0 0 1 ${r * 2} 0`}
					strokeWidth="1.6"
				/>
			))}
			<path
				d={repeat(33, (i) => {
					const a = (Math.PI * i) / 32;
					const at = (r: number) => [
						Math.round(Math.cos(a) * r),
						-29 - Math.round(Math.sin(a) * r),
					];
					return `M${at(32)}L${at(91)}M${at(96)}L${at(104)}`;
				})}
			/>
			<path d={repeat(23, (i) => `M${i * 9 - 99} -29V0`)} />
			<path
				d="M-109 -29H109M-109 -26H109M-109 -20H109M-109 -5H109M-720 0H720"
				strokeWidth="2"
			/>
			<circle cy="-42" r="11" />
			<circle cy="-42" r="9" />
			<path d="M-5 -45L0 -42L5 -46" strokeWidth="1.8" />
		</svg>
	);
}
