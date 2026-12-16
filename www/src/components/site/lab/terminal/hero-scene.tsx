import { Ext, GateSign, PLANE_HALF, PLANE_SCALE, Plane, Runway } from './parts';
import { Taxi } from './taxi';

// The hero: a Saarinen-like terminal seen from the airside. A cantilevered wing
// roof (one plane in DESIGN.md's sense) over a glass facade, agents parked at
// gates whose signs name apps, the tower on the right, the runway along the
// bottom. Drawn on a 1440 × 600 stage; the page crops it on narrow screens.

const GROUND = 520;
const SIGN_Y = 346;
const PARKED = [
	{ cx: 372, gate: 'A1', app: 'GMAIL', agent: 'CLAUDE' },
	{ cx: 600, gate: 'A3', app: 'NOTION', agent: 'CHATGPT' },
	{ cx: 828, gate: 'B2', app: 'STRIPE', agent: 'CURSOR' },
] as const;
const TAXI_CX = 1056;

function Mullions() {
	const xs = [];
	for (let x = 274; x < 1130; x += 30) xs.push(x);
	return (
		<g className="tml-joint">
			{xs.map((x) => (
				<rect key={x} x={x} y="330" width="1.5" height={GROUND - 330} />
			))}
			<rect x="250" y="400" width="880" height="1.5" />
		</g>
	);
}

function Tower() {
	const glass = [1302, 1322, 1342, 1362, 1382];
	return (
		<g>
			<rect className="tml-ink" x="1338.5" y="44" width="3" height="76" />
			<rect className="tml-cobalt" x="1333.5" y="34" width="13" height="13" />
			<Ext depth={8} face="tml-concrete">
				<rect x="1320" y="196" width="40" height={GROUND - 196} />
			</Ext>
			<Ext depth={8} face="tml-amber">
				<path d="M1278 130 H1402 L1392 178 H1288 Z" />
			</Ext>
			<g className="tml-ink">
				{glass.map((x) => (
					<rect key={x} x={x} y="130" width="2.5" height="48" />
				))}
				<rect x="1272" y="118" width="136" height="12" />
				<path d="M1288 178 H1392 L1380 198 H1300 Z" />
			</g>
		</g>
	);
}

export function HeroScene() {
	return (
		<svg
			className="tml-scene"
			viewBox="0 0 1440 600"
			role="img"
			aria-label="An airport terminal from the side: agents parked at gates named Gmail, Notion and Stripe, one more taxiing in to the Slack gate, and the control tower beside them."
		>
			{/* the apron and the runway */}
			<rect
				className="tml-concrete"
				x="0"
				y={GROUND}
				width="1440"
				height="80"
			/>
			<Runway y={552} from={-20} to={1460} />

			{/* glass facade under the roof */}
			<rect
				className="tml-concrete"
				x="250"
				y="330"
				width="880"
				height={GROUND - 330}
			/>
			<Mullions />

			{/* Dulles-style piers, leaning out to carry the wing */}
			<g className="tml-ink">
				<path d={`M222 ${GROUND} H246 L214 306 L186 302 Z`} />
				<path d={`M1134 ${GROUND} H1158 L1194 302 L1166 306 Z`} />
			</g>

			{/* the cantilevered wing roof */}
			<Ext depth={10} face="tml-cobalt">
				<path d="M130 278 L360 312 H1020 L1250 278 V292 L1020 330 H360 L130 292 Z" />
			</Ext>

			<Tower />

			{PARKED.map((p) => (
				<g key={p.gate}>
					<GateSign x={p.cx} y={SIGN_Y} gate={p.gate} name={p.app} />
					<g
						transform={`translate(${p.cx - PLANE_HALF} ${GROUND}) scale(${PLANE_SCALE})`}
					>
						<Plane livery={p.agent} />
					</g>
				</g>
			))}

			<Taxi cx={TAXI_CX} signY={SIGN_Y} groundY={GROUND} />

			{/* the ground line every gate stands on */}
			<rect className="tml-ink" x="-20" y={GROUND} width="1480" height="4" />
		</svg>
	);
}
