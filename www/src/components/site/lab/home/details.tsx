import { Hatch } from './drawing';

function repeat(n: number, fn: (i: number) => string) {
	return Array.from({ length: n }, (_, i) => fn(i)).join(' ');
}
export function Safe() {
	return (
		<svg className="as-draft" viewBox="-190 -110 380 220" aria-hidden="true">
			<defs>
				<Hatch id="ah-safe-cut" />
			</defs>
			<path
				d="M-132 -89H132V89H-132ZM-126 -82H126V82H-126ZM-124 -80H124V80H-124Z"
				strokeWidth="1.6"
			/>
			<path
				d="M-123 -79H123V79H-123Z"
				fill="url(#ah-safe-cut)"
				fillOpacity=".28"
			/>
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
				<g id="ah-bay">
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
				<g id="ah-wing">
					{Array.from({ length: 6 }, (_, i) => 150 + i * 118).map((x) => (
						<use key={x} href="#ah-bay" x={x} />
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
			<use href="#ah-wing" />
			<use href="#ah-wing" transform="scale(-1 1)" />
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
