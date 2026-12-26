import { Hatch, Trace } from '../drawing/drawing';
import { ClockHands } from './clock-hands';
import { Crowd } from './crowd';

// Perspective section. The origin is the vanishing point at eye height.
// All sections, mullions and paving joints share the same depth projection.
function series(n: number, draw: (index: number) => string) {
	return Array.from({ length: n }, (_, i) => draw(i)).join(' ');
}
const depths = Array.from({ length: 7 }, (_, i) => 1 / (1 + i * 0.42));
const round = (v: number) => Math.round(v * 100) / 100;
function polar(radius: number, i: number, n: number): [number, number] {
	const angle = (Math.PI * i) / n;
	return [
		round(radius * Math.cos(angle)),
		round(-130 - radius * Math.sin(angle)),
	];
}
function arc(r: number, y = -130) {
	return `M${-r} ${y}a${r} ${r} 0 0 1 ${r * 2} 0`;
}
function truss(r: number, thickness: number, n: number) {
	return series(
		n,
		(i) =>
			`M${polar(r, i, n)}L${polar(r - thickness, i + 0.5, n)} ${polar(r, i + 1, n)} ${polar(r - thickness, i + 1, n)}`,
	);
}
function ray(x: number, y: number, f: number, b: number) {
	return `M${round(x * f)},${round(y * f)}L${round(x * b)},${round(y * b)}`;
}
const last = depths[depths.length - 1];
const glazing = series(81, (i) => {
	const [x, y] = polar(321, i, 80);
	return ray(x, y, 1, last);
});
const bracing = series(depths.length - 1, (i) =>
	series(10, (j) => {
		const a = polar(321, j, 10);
		const b = polar(321, j + 1, 10);
		const p = (point: number[], k: number) =>
			point.map((v) => round(v * depths[k]));
		return `M${p(a, i)}L${p(b, i + 1)}M${p(b, i)}L${p(a, i + 1)}`;
	}),
);

function Clock() {
	return (
		<g transform="translate(0 -169)">
			<path
				d="M-3 -269V-44H3V-269M-7 -205H7M-7 -84H7M-11 -39H11L4 -45H-4Z"
				fill="var(--background)"
				strokeWidth="2"
			/>
			<circle r="42" fill="currentColor" />
			<circle r="38.5" fill="var(--background)" />
			<circle r="36" />
			<path
				d={series(60, (i) => {
					const t = (i * Math.PI) / 30;
					const at = (d: number) => [
						round(d * Math.cos(t)),
						round(d * Math.sin(t)),
					];
					return `M${at(34)}L${at(i % 5 ? 32 : 27)}`;
				})}
				strokeWidth="1.8"
			/>
			<ClockHands />
			<circle r="3.5" fill="currentColor" />
		</g>
	);
}

// A use element clones its children into a shadow tree. Keep the animated
// geometry in the document so scoped stroke timing reaches every line.
function Rib({ step }: { step: number }) {
	return (
		<g>
			{[-1, 1].map((dir) => (
				<g key={dir} transform={`scale(${dir} 1)`}>
					<Trace at={940 + step * 74} length={515} duration={1120}>
						{[311, 321, 301, 317, 304].map((r) => (
							<path
								key={r}
								d={`M${r} -130a${r} ${r} 0 0 0 ${-r} ${-r}`}
								strokeWidth={
									r === 311 ? 19 : r === 321 || r === 301 ? 2.6 : 1.3
								}
								stroke={r === 311 ? 'var(--background)' : undefined}
							/>
						))}
					</Trace>
				</g>
			))}
			<Trace at={1860 + step * 40} length={60} duration={520}>
				<path d={truss(317, 13, 52)} strokeWidth="1.3" />
			</Trace>
			<Trace at={1560 + step * 75} length={610}>
				<path
					d="M-304 -130H304M-302 -126H302M-285 -130V-227L-177 -130M285 -130V-227L177 -130M-235 -130V-301M235 -130V-301"
					strokeWidth="1.4"
				/>
			</Trace>
		</g>
	);
}
function Pier() {
	return (
		<g fill="var(--background)">
			<Trace at={470} length={515} duration={780}>
				<path
					d="M305 75V-111L293 -129V-138H335V-129L322 -110V75Z"
					strokeWidth="2.5"
				/>
				<path d="M306 -109H322V74H306Z" fill="url(#ah-cut)" />
				<path
					d="M312 -108V74M317 -108V73M296 -126H332M299 -122H329M291 -131H338M304 -107H324"
					strokeWidth="2"
				/>
				<path d="M302 75V47H326V75ZM300 75V69H328V75ZM299 44H329V48H299Z" />
				<path
					d="M306 -57Q299 -92 263 -92H306V-106H249V-92H263M306 -73L283 -92M305 -84L296 -92M274 -88L303 -60"
					strokeWidth="2"
				/>
				<path d="M251 -104L263 -94L275 -104L287 -94L299 -104M250 -89H305" />
			</Trace>
		</g>
	);
}
function Side() {
	return (
		<g>
			<Trace at={610} length={300}>
				<path
					d={[
						-134, -130, -122, -110, -93, -72, -66, -60, -12, -4, 1, 8, 60, 70,
						75,
					]
						.map((v) => ray(321, v, 1, last))
						.join(' ')}
					strokeWidth="1.5"
				/>
				<path
					d={series(37, (i) => {
						const k = 1 / (1 + i * 0.07);
						return `M${round(321 * k)},${round(-130 * k)}v${round(203 * k)}`;
					})}
					strokeWidth=".85"
				/>
				<path
					d={
						ray(250, -105, 1, last) +
						ray(250, -93, 1, last) +
						ray(251, -90, 1, last)
					}
					strokeWidth="1.9"
				/>
				<path
					d={series(32, (i) => ray(250 + i * 2, -94, 1, last))}
					strokeWidth=".72"
				/>
			</Trace>
			{depths.toReversed().map((k) => (
				<g key={k} transform={`scale(${k})`}>
					<Pier />
				</g>
			))}
			<Trace at={0} length={390} duration={900}>
				<path
					d={series(42, (i) => {
						const k = 1 / (0.64 + i * 0.07);
						return `M${round(124 * k)} ${round(82 * k)}h${round(118 * k)}`;
					})}
				/>
				<path
					d={series(8, (i) => ray(129 + i * 15, 82, 1.56, last))}
					opacity=".4"
				/>
				{[125, 241].map((x) => (
					<path
						key={x}
						d={
							ray(x, 82, 1.56, last) +
							ray(x, 75, 1.68, last) +
							ray(x - 5, 75, 1.68, last)
						}
						strokeWidth="1.7"
					/>
				))}
				{[156, 201].map((x) => (
					<path
						key={x}
						d={
							ray(x, 78, 1.6, last) +
							ray(x - 5, 78, 1.6, last) +
							ray(x, 82, 1.55, last)
						}
						strokeWidth="2"
					/>
				))}
				<path
					d={ray(117, 75, 1.67, last) + ray(248, 75, 1.62, last)}
					strokeDasharray="4 2"
					strokeWidth="2"
				/>
			</Trace>
			<Trace at={760} length={390}>
				<path
					d="M321 -130H389M321 -124H412M322 -107H399M322 75H405M322 70H395M322 61H369"
					strokeWidth="2"
				/>
				<path
					d="M329 -122H384L358 -109H329ZM330 70V-110H339V70Z"
					fill="url(#ah-cut)"
				/>
			</Trace>
		</g>
	);
}

// The hall once it's built: the same geometry with paint on it, and an app's
// sign at every bay. Back to front, so nearer parts cover farther ones.
const quad = (
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	f: number,
	b: number,
) =>
	`M${round(x1 * f)} ${round(y1 * f)}L${round(x1 * b)} ${round(y1 * b)}L${round(x2 * b)} ${round(y2 * b)}L${round(x2 * f)} ${round(y2 * f)}Z`;
const glass = [
	'#bf522d',
	'#d36838',
	'#e58851',
	'#eda470',
	'#f3c097',
	'#f7d9b7',
	'#fff1de',
];
const brick = [
	'#a8452d',
	'#b5533a',
	'#c16449',
	'#cc775d',
	'#d78b73',
	'#e1a08a',
];
const signs = [
	['slack', 'gmail'],
	['notion', 'github'],
	['figma', 'hubspot'],
	['googledrive', 'stripe'],
	['jira', 'airtable'],
];
// Left sign, right sign, depth, distance from the centre, height.
const banners = [
	['zoom', 'asana', 0.94, 214, -250],
	['googlecalendar', 'linear', 0.84, 112, -292],
	['shopify', 'discord', 0.6, 128, -268],
] as const;
function Sign({
	id,
	x,
	y,
	s,
}: {
	id: string;
	x: number;
	y: number;
	s: number;
}) {
	return (
		<g transform={`translate(${round(x)} ${round(y)}) scale(${round(s)})`}>
			<path d="M-16 -40V-26M16 -40V-26" strokeWidth="2" />
			<rect
				x="-26"
				y="-26"
				width="52"
				height="52"
				fill="#fff"
				strokeWidth="2"
			/>
			<image href={'/marks/' + id} x="-18" y="-18" width="36" height="36" />
		</g>
	);
}
function Paint() {
	return (
		<g stroke="none">
			<path d="M-470 -560H470V200H-470Z" fill="var(--background)" />
			<path d={arc(337) + 'V75H-337Z'} fill="#392b25" />
			{depths.map((k, i) => (
				<path
					key={k}
					d={arc(round(305 * k), round(-130 * k)) + 'Z'}
					fill={glass[i]}
				/>
			))}
			{depths.slice(0, -1).map((k, i) => (
				<path
					key={k}
					d={
						quad(321, -130, 321, 75, k, depths[i + 1]) +
						quad(-321, -130, -321, 75, k, depths[i + 1])
					}
					fill={brick[i]}
				/>
			))}
			<path
				d={`M${-321 * last} ${-130 * last}H${321 * last}V${75 * last}H${-321 * last}Z`}
				fill="#fffaf0"
			/>
			<path
				d={
					quad(242, 75, 330, 75, 1.62, last) +
					quad(-242, 75, -330, 75, 1.62, last)
				}
				fill="#dcc79c"
			/>
			<path
				d={
					quad(122, 82, 244, 82, 1.6, last) +
					quad(-122, 82, -244, 82, 1.6, last)
				}
				fill="#70503d"
			/>
			<path d={quad(-122, 75, 122, 75, 1.62, last)} fill="#f0dcb0" />
		</g>
	);
}

export function Station({ painted = false }: { painted?: boolean }) {
	return (
		<svg
			viewBox="-425 -535 850 707"
			className={'as-draft as-station' + (painted ? ' as-painted' : '')}
			role="img"
			aria-label="People walking through a vaulted hall beneath a suspended clock. Through a magnifying glass, some of them are AI agents."
		>
			<defs>{!painted && <Hatch />}</defs>
			{painted && <Paint />}
			<g className="as-tone" fill="currentColor" stroke="none">
				<path
					opacity=".055"
					d={arc(321) + 'L92 -37' + 'A92 92 0 0 0 -92 -37Z'}
				/>
				<path
					opacity=".09"
					d="M-410 124H-197L-35 21H-105ZM410 124H197L35 21H105Z"
				/>
			</g>
			<Trace at={2840} length={1060} duration={520}>
				<g opacity=".48" strokeWidth=".84">
					<path
						d="M-410 -451H410M-406 -431H407M-410 -130H410M-413 0H413M-421 75H421M-321 -492V143M321 -492V143M-301 -480V147M301 -480V147M0 -530V158"
						strokeDasharray="14 5 2 5"
					/>
					<path d={series(9, (i) => ray(...polar(321, i, 8), 1.105, 0.12))} />
					<path d="M-370 -15V-489M370 -470V-489M-380 -451H-360M-380 -130H-360M-376 -124L-364 -136M-376 -445L-364 -457" />
					<path d={arc(337) + arc(295)} />
				</g>
				<g fill="currentColor" stroke="none" fontSize="12" textAnchor="middle">
					<text x="-379" y="-290" transform="rotate(-90 -379 -290)">
						R 8 000
					</text>
					<text x="355" y="-460">
						+11.20
					</text>
					<text x="370" y="-150">
						+3.20
					</text>
					<text y="-499">CL</text>
				</g>
				<path d="M316 -451H396M333 -451L342 -441L351 -451H333M368 -129L359 -139H377Z" />
			</Trace>
			<Trace at={1770} length={840} duration={660}>
				<g className="as-fine" opacity=".65">
					<path d={glazing} strokeWidth=".84" />
					<path d={bracing} strokeWidth=".42" />
					<path
						d={series(depths.length - 1, (i) => {
							const k = 1 / (1 + (i + 0.5) * 0.42);
							return arc(round(321 * k), round(-130 * k));
						})}
						strokeWidth=".72"
					/>
				</g>
			</Trace>
			<Trace at={1460} length={940} duration={670}>
				<g transform={`scale(${last})`}>
					<path
						d={
							series(33, (i) => `M0 -130L${polar(305, i, 32)}`) +
							series(6, (i) => arc((i + 1) * 49))
						}
						strokeWidth="2.6"
					/>
					<path
						d={
							series(25, (i) => `M${i * 25 - 300} -130V75`) +
							series(8, (i) => `M-300 ${i * 25 - 130}h600`)
						}
						strokeWidth="2.3"
					/>
				</g>
			</Trace>
			{depths.toReversed().map((k, i) => (
				<g key={k} transform={`scale(${k})`}>
					<Rib step={depths.length - 1 - i} />
				</g>
			))}
			<Trace at={1990} length={1025} duration={520}>
				<path d={arc(325) + arc(297)} strokeWidth="2.4" />
				<path d={arc(312) + truss(317, 13, 104)} />
			</Trace>
			<Trace at={0} length={420} duration={900}>
				<path
					d={
						series(11, (i) => ray(i * 22, 75, 1.62, last)) +
						series(11, (i) => ray(-i * 22, 75, 1.62, last))
					}
					opacity=".48"
				/>
				<path
					d={series(18, (i) => {
						const k = 1 / (0.626 + i * 0.17);
						return `M${round(-122 * k)},${round(75 * k)}h${round(244 * k)}`;
					})}
					opacity=".65"
				/>
			</Trace>
			<Side />
			<g transform="scale(-1 1)">
				<Side />
			</g>
			<Trace at={2380} length={460} duration={560}>
				<Clock />
				{[-1, 1].map((s) => (
					<g key={s} transform={`translate(${s * 217} -106)`}>
						<path d="M-18 -22V4M18 -22V4" strokeWidth="2" />
						<rect x="-26" width="52" height="43" fill="currentColor" />
						<text
							y="31"
							fontSize="28"
							stroke="none"
							textAnchor="middle"
							fill="var(--background)"
						>
							{s === 1 ? '02' : '01'}
						</text>
					</g>
				))}
			</Trace>
			{painted &&
				banners.toReversed().map(([left, right, k, x, y]) => (
					<g key={left}>
						<Sign id={left} x={-x * k} y={y * k} s={1.6 * k} />
						<Sign id={right} x={x * k} y={y * k} s={1.6 * k} />
					</g>
				))}
			{painted &&
				signs.toReversed().map(([left, right], i) => {
					const k = depths[signs.length - 1 - i];
					return (
						<g key={left}>
							<Sign id={left} x={-272 * k} y={-42 * k} s={1.05 * k} />
							<Sign id={right} x={272 * k} y={-42 * k} s={1.05 * k} />
						</g>
					);
				})}
			<g className="as-tone" style={{ animationDelay: '2600ms' }}>
				<Crowd revealed={painted} />
			</g>
			<Trace at={2810} length={790} duration={530}>
				<g strokeWidth=".9">
					<path d="M-392 125H392M-350 119H350M-332 143H332M-122 104V155M122 104V155" />
					{[-321, -122, 122, 321].map((x) => (
						<path key={x} d={`M${x - 6} 149l12 -12`} strokeWidth="2.1" />
					))}
				</g>
				<g textAnchor="middle" fill="currentColor" stroke="none" fontSize="12">
					<text y="160">6 100</text>
					<text x="-220" y="160">
						4 950
					</text>
					<text x="220" y="160">
						4 950
					</text>
				</g>
			</Trace>
		</svg>
	);
}
