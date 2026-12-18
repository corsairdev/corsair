import {
	blue,
	box,
	paper,
	polar,
	repeat,
	ring,
	ticks,
} from '../home/drawings/line';

const cx = 330;
const cy = 262;
const spin = (n: number, r1: number, r2: number, start = 0) =>
	repeat(n, (i) => {
		const a = start + (i * 360) / n;
		return `M${polar(cx, cy, r1, a)}L${polar(cx, cy, r2, a)}`;
	});

/** The Cloud's strongroom door in elevation, shut. */
export function Vault() {
	return (
		<svg
			className="as-draft ho-vault"
			viewBox="0 0 720 524"
			role="img"
			aria-label="A closed vault door."
			strokeLinejoin="round"
		>
			<defs>
				<pattern id="ho-cut" width="9" height="9" patternUnits="userSpaceOnUse">
					<path d="M0 9L9 0" strokeWidth="1.3" stroke="currentColor" />
				</pattern>
			</defs>
			<path
				d={box(34, 18, 652, 488) + box(64, 48, 592, 428)}
				fill="url(#ho-cut)"
				fillRule="evenodd"
				strokeWidth="2.6"
			/>
			<path d={box(64, 48, 592, 428)} strokeWidth="2.6" fill={paper} />
			<path
				d={repeat(
					20,
					(i) =>
						ring(80 + (i % 10) * 62.2, i < 10 ? 62 : 462, 4) +
						(i < 12 ? ring(i < 6 ? 78 : 642, 100 + (i % 6) * 65, 4) : ''),
				)}
				strokeWidth="1.6"
			/>
			<path
				d={`M0 ${cy}H720M${cx} 0V524`}
				strokeDasharray="16 5 2 5"
				opacity=".5"
			/>
			<path d={ring(cx, cy, 204)} fill={paper} strokeWidth="3" />
			<path d={ring(cx, cy, 197)} strokeWidth="1.4" />
			<path d={ring(cx, cy, 188)} fill={blue} strokeWidth="3" />
			{/* Hinge and straps on the right. */}
			<path
				d="M486 168H606V204H500ZM500 320H606V356H486Z"
				fill={paper}
				strokeWidth="3"
			/>
			<path d={box(582, 144, 34, 236)} fill={blue} strokeWidth="3" />
			<path
				d={repeat(5, (i) => `M582 ${190 + i * 36}h34`)}
				stroke={paper}
				strokeWidth="2.4"
			/>
			<path
				d={
					ring(516, 186, 5) +
					ring(552, 186, 5) +
					ring(516, 338, 5) +
					ring(552, 338, 5)
				}
				strokeWidth="2"
			/>
			<g stroke={paper}>
				<path d={ring(cx, cy, 176) + ring(cx, cy, 150)} strokeWidth="2" />
				<path d={ticks(cx, cy, 148, 120)} strokeWidth="1.2" />
				<path
					d={repeat(24, (i) => {
						const [x, y] = polar(cx, cy, 163, i * 15)
							.split(' ')
							.map(Number);
						return ring(x, y, 6);
					})}
					fill={paper}
				/>
				{/* Bolt work: five bars thrown out to the rim. */}
				<path d={spin(5, 66, 130, 36)} strokeWidth="13" />
				<path d={spin(5, 66, 130, 36)} strokeWidth="5" stroke={blue} />
				<path d={ring(cx, cy, 70)} strokeWidth="9" />
				<path d={spin(5, 0, 92)} strokeWidth="9" strokeLinecap="round" />
				<path
					d={repeat(5, (i) => {
						const [x, y] = polar(cx, cy, 96, i * 72)
							.split(' ')
							.map(Number);
						return ring(x, y, 9);
					})}
					fill={paper}
				/>
				<path d={ring(cx, cy, 24)} fill={paper} />
			</g>
			<path d={ring(cx, cy, 10)} fill={blue} stroke="none" />
		</svg>
	);
}
