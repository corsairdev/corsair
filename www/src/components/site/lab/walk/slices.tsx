import {
	Datum,
	Earth,
	GridLines,
	Key,
	Leader,
	LevelDim,
	Slab,
	Slice,
	Walls,
} from './drafting';
import type { LaneKind } from './geometry';
import {
	APPS,
	DUCT,
	dim,
	EXIT_X,
	fmt,
	GRID,
	IN,
	LANES,
	LEVELS,
	MAIN_X,
	PIERS,
	roofSoffit,
	roofTop,
	SLAB,
	WALL_L,
	WALL_R,
} from './geometry';

const H = Object.fromEntries(LEVELS.map((l) => [l.id, l])) as Record<
	(typeof LEVELS)[number]['id'],
	(typeof LEVELS)[number]
>;

/** Where each branch leaves the main lane in the hall, and where it runs straight. */
const FAN: Record<number, { from: number; to: number }> = {
	2: { from: 70, to: 160 },
	3: { from: 95, to: 235 },
	4: { from: 120, to: 310 },
};

function fanPath(n: number, x: number, bottom: number) {
	if (n === 1) return `M${MAIN_X} 0V${bottom}`;
	const f = FAN[n];
	const k = (f.to - f.from) * 0.55;
	return `M${MAIN_X} ${f.from}C${MAIN_X} ${f.from + k} ${x} ${f.to - k} ${x} ${f.to}V${bottom}`;
}

/** A lane of the request: a dashed line, classed by the kind of call so the check can stop it. */
export function Lane({
	d,
	kind,
	after,
	main,
}: {
	d: string;
	kind?: LaneKind;
	after?: boolean;
	main?: boolean;
}) {
	return (
		<path
			d={d}
			className={`wk-thr${main ? ' wk-thr-main' : ''}${kind ? ` wk-lane-${kind}` : ''}${after ? ' wk-after' : ''}`}
		/>
	);
}

/** Railway track along a path: ties, two rails, ties again between them. */
function Track({ d }: { d: string }) {
	return (
		<g className="wk-track">
			<path d={d} className="wk-ties" />
			<path d={d} className="wk-rail-o" />
			<path d={d} className="wk-rail-i" />
			<path d={d} className="wk-ties wk-ties-in" />
		</g>
	);
}

/* ── 1. the door ─────────────────────────────────────────────── */

function roofPath() {
	const xs: number[] = [];
	for (let x = 26; x <= 784; x += 6) xs.push(x);
	const top = xs.map((x) => `${x} ${roofTop(x).toFixed(1)}`);
	const under = [...xs]
		.reverse()
		.map((x) => `${x} ${roofSoffit(x).toFixed(1)}`);
	return `M${top.join('L')}L${under.join('L')}Z`;
}

const DOOR = { top: 261, bottom: 501, y: 381 };
const AGENTS = ['Claude', 'ChatGPT', 'Cursor', 'Codex'];
const AGENT_Y = [327, 363, 399, 435];

export function DoorSlice() {
	const l = H.door;
	const s = (x: number) => roofSoffit(x).toFixed(1);
	const win = { x0: 568, x1: 662 };
	const mullions: number[] = [];
	for (let x = win.x0; x <= win.x1; x += 18.8) mullions.push(x);
	return (
		<Slice
			level="door"
			label="Section through the door: a thin shell roof, the glazed entrance in the left wall, and a sign hung inside reading mcp.corsair.dev/mcp."
			art={
				<>
					<GridLines h={l.h} from={30} />
					{/* grid bubbles and the overall dimension */}
					<g className="wk-bubbles">
						{GRID.map((g) => (
							<g key={g.id}>
								<circle cx={g.x} cy={16} r={11} />
								<text x={g.x} y={20} textAnchor="middle">
									{g.id}
								</text>
							</g>
						))}
					</g>
					<g className="wk-dim">
						<path
							className="wk-fine"
							d={`M${GRID[0].x - 8} 52H${GRID[2].x + 8}${GRID.map((g) => `M${g.x - 4} 56l8 -8M${g.x} 44V60`).join('')}`}
						/>
						<text
							x={(GRID[0].x + GRID[1].x) / 2}
							y={47}
							textAnchor="middle"
							className="wk-t wk-data wk-minor"
						>
							{dim((GRID[1].x - GRID[0].x) * 10)}
						</text>
						<text
							x={(GRID[1].x + GRID[2].x) / 2}
							y={47}
							textAnchor="middle"
							className="wk-t wk-data wk-minor"
						>
							{dim((GRID[2].x - GRID[1].x) * 10)}
						</text>
					</g>

					{/* the window wall beyond, under the shell */}
					<g className="wk-beyond">
						<path
							d={`M${win.x0} ${l.floor}V${s(win.x0)}${mullions.map((x) => `M${x} ${s(x)}V${l.floor}`).join('')}M${win.x0} 341H${win.x1}M${win.x0} 421H${win.x1}M${win.x0} 349H${win.x1}`}
						/>
					</g>

					{/* walls, cut, up to the shell; the door is an opening in the left one */}
					<path
						className="wk-cutfill"
						d={`M${WALL_L.x0} ${s(WALL_L.x0)}L${WALL_L.x1} ${s(WALL_L.x1)}V${DOOR.top}H${WALL_L.x0}Z`}
					/>
					<path
						className="wk-cut"
						d={`M${WALL_L.x0} ${s(WALL_L.x0)}V${DOOR.top}H${WALL_L.x1}V${s(WALL_L.x1)}`}
					/>
					<path
						className="wk-cutfill"
						d={`M${WALL_R.x0} ${s(WALL_R.x0)}L${WALL_R.x1} ${s(WALL_R.x1)}V${l.h}H${WALL_R.x0}Z`}
					/>
					<path
						className="wk-cut"
						d={`M${WALL_R.x0} ${s(WALL_R.x0)}V${l.h}M${WALL_R.x1} ${s(WALL_R.x1)}V${l.h}`}
					/>
					{/* glazed doors in the opening */}
					<path
						className="wk-seen"
						d={`M${WALL_L.x0 + 7} ${DOOR.top}V${DOOR.bottom}M${WALL_L.x1 - 7} ${DOOR.top}V${DOOR.bottom}M${WALL_L.x0 + 7} ${DOOR.top + 6}H${WALL_L.x1 - 7}`}
					/>
					<path
						className="wk-fine"
						d={`M${WALL_L.x0 + 9} ${DOOR.top + 30}l4 -8M${WALL_L.x0 + 9} ${DOOR.top + 44}l4 -8`}
					/>

					{/* the shell, cut */}
					<path className="wk-cutfill wk-paperfill" d={roofPath()} />
					<path className="wk-cut" d={roofPath()} />

					{/* two Y-piers carry the vault, seen */}
					{PIERS.map((c) => (
						<path
							key={c}
							className="wk-seen wk-paperfill"
							d={`M${c - 9} ${l.floor}V330C${c - 9} 292 ${c - 30} 264 ${c - 44} ${s(c - 44)}L${c - 14} ${s(c - 14)}C${c - 10} 252 ${c - 4} 262 ${c} 262C${c + 4} 262 ${c + 10} 252 ${c + 14} ${s(c + 14)}L${c + 44} ${s(c + 44)}C${c + 30} 264 ${c + 9} 292 ${c + 9} 330V${l.floor}Z`}
						/>
					))}

					{/* the sign hung inside the door */}
					<g className="wk-sign">
						<path
							className="wk-seen"
							d={`M372 ${s(372)}V284M438 ${s(438)}V284`}
						/>
						<rect x={285} y={284} width={240} height={34} />
						<text
							x={405}
							y={306}
							textAnchor="middle"
							className="wk-t wk-data wk-signtext"
						>
							mcp.corsair.dev/mcp
						</text>
					</g>

					{/* ground outside, and the floor */}
					<path className="wk-cut" d={`M0 ${l.floor}H${WALL_L.x0}`} />
					<Earth y0={l.floor} y1={l.h} />
					<Slab y={l.floor} openings={[[MAIN_X, 18]]} />
					<Datum level="door" y={l.floor} />
				</>
			}
			thread={
				<>
					<g className="wk-minor">
						{AGENTS.map((name, i) => {
							const y = AGENT_Y[i];
							return (
								<g key={name}>
									<path
										d={`M0 ${y}H40C78 ${y} 72 ${DOOR.y} ${WALL_L.x0 + 2} ${DOOR.y}`}
										className="wk-thr wk-thr-in"
									/>
									<text x={0} y={y - 6} className="wk-t wk-agent">
										{name}
									</text>
								</g>
							);
						})}
					</g>
					<Lane
						main
						d={`M${WALL_L.x0} ${DOOR.y}H${MAIN_X - 10}Q${MAIN_X} ${DOOR.y} ${MAIN_X} ${DOOR.y + 10}V${l.h}`}
					/>
				</>
			}
		/>
	);
}

/* ── 2. the hall ─────────────────────────────────────────────── */

export function HallSlice() {
	const l = H.hall;
	return (
		<Slice
			level="hall"
			label="Section through the hall: the request comes down one track and splits at a junction into four tracks, one per call, under a board that lists the calls."
			art={
				<>
					<GridLines h={l.h} />
					<Earth y0={0} y1={l.h} />
					<Walls h={l.h} />
					{LANES.map((ln) => (
						<Track
							key={ln.n}
							d={ln.n === 1 ? `M${MAIN_X} 30V${l.h}` : fanPath(ln.n, ln.x, l.h)}
						/>
					))}

					{/* the board, hung from the slab: the calls this request became */}
					<g className="wk-board wk-minor">
						<path
							className="wk-seen"
							d="M678 164H572M678 188L654 164M590 164V196M646 164V196"
						/>
						<rect x={452} y={196} width={210} height={136} />
						<path className="wk-fine" d="M452 222H662" />
						<text x={464} y={214} className="wk-t wk-label wk-minor">
							Calls
						</text>
						{LANES.map((ln, i) => (
							<g key={ln.n} className="wk-minor">
								<text x={466} y={246 + i * 24} className="wk-t wk-data wk-n">
									{ln.n}
								</text>
								<text x={484} y={246 + i * 24} className="wk-t wk-data">
									<tspan className="wk-muted">{ln.app}.</tspan>
									{ln.op}
								</text>
							</g>
						))}
					</g>

					<Leader
						points={[
							[MAIN_X, 52],
							[440, 52],
						]}
						tx={452}
						ty={56}
						className="wk-minor"
					>
						<tspan className="wk-muted">Request, in Claude</tspan>
					</Leader>
					<text x={452} y={86} className="wk-t wk-big wk-minor">
						Chase the unpaid invoices
					</text>
					<text x={452} y={108} className="wk-t wk-big wk-minor">
						in Stripe and tell #finance.
					</text>

					{LANES.map((ln) => (
						<Key key={ln.n} x={ln.x} y={470} n={ln.n} />
					))}

					<Slab y={l.floor} openings={LANES.map((ln) => [ln.x, 18])} />
					<Datum level="hall" y={l.floor} />
					<LevelDim y1={l.floor} mm={l.h * 10} />
				</>
			}
			thread={
				<>
					{LANES.map((ln) => (
						<Lane
							key={ln.n}
							main={ln.n === 1}
							kind={ln.kind}
							d={fanPath(ln.n, ln.x, l.h)}
						/>
					))}
				</>
			}
		/>
	);
}

/* ── 4. the vault ───────────────────────────────────────────── */

export function VaultSlice() {
	const l = H.vault;
	const door = { x: 560, y: 220, r: 70 };
	const bolts = Array.from({ length: 16 }, (_, i) => (i * Math.PI) / 8);
	const keys = [488, 524, 560, 596, 632];
	const ductTop = 372;
	return (
		<Slice
			level="vault"
			label="Section through the vault, one level below the check: the lanes pass in a corridor; a wall with no door and no stair keeps them out of the vault, where the keys hang behind a round door, and a sealed duct leaves through the floor."
			art={
				<>
					<GridLines h={l.h} />
					<Earth y0={0} y1={l.h} />
					<Walls h={l.h} />
					{/* the partition: no door, no stair */}
					<rect
						x={420}
						y={0}
						width={20}
						height={l.floor}
						className="wk-cutfill"
					/>
					<path className="wk-cut" d={`M420 0V${l.floor}M440 0V${l.floor}`} />

					{/* the vault door, beyond */}
					<g className="wk-vaultdoor">
						<rect
							x={door.x - 96}
							y={door.y - 92}
							width={192}
							height={184}
							className="wk-beyond"
						/>
						<circle cx={door.x} cy={door.y} r={door.r} className="wk-seen" />
						<circle
							cx={door.x}
							cy={door.y}
							r={door.r - 8}
							className="wk-fine"
						/>
						<circle
							cx={door.x}
							cy={door.y}
							r={door.r - 14}
							className="wk-seen"
						/>
						<circle cx={door.x} cy={door.y} r={16} className="wk-seen" />
						<circle cx={door.x} cy={door.y} r={6} className="wk-fine" />
						{[0, 60, 120].map((a) => (
							<path
								key={a}
								className="wk-seen"
								transform={`rotate(${a} ${door.x} ${door.y})`}
								d={`M${door.x - 44} ${door.y}H${door.x - 16}M${door.x + 16} ${door.y}H${door.x + 44}`}
							/>
						))}
						{bolts.map((a) => (
							<circle
								key={a}
								cx={door.x + Math.cos(a) * (door.r - 4)}
								cy={door.y + Math.sin(a) * (door.r - 4)}
								r={1.6}
								className="wk-solid"
							/>
						))}
						<path
							className="wk-seen"
							d={`M${door.x - door.r - 10} ${door.y - 30}h10M${door.x - door.r - 10} ${door.y + 30}h10`}
						/>
					</g>

					{/* keys on a rail, one per connected app */}
					<g className="wk-keys">
						<path className="wk-seen" d="M470 334H650" />
						{keys.map((x) => (
							<g key={x}>
								<path className="wk-fine" d={`M${x} 334V342`} />
								<circle cx={x} cy={349} r={6} className="wk-seen" />
								<path
									className="wk-seen"
									d={`M${x} 355V382M${x} 375h6M${x} 381h5`}
								/>
							</g>
						))}
					</g>

					{/* the sealed duct, leaving through the floor */}
					<g className="wk-duct">
						<rect
							x={DUCT.x - DUCT.w / 2 - 5}
							y={ductTop - 8}
							width={DUCT.w + 10}
							height={8}
							className="wk-seen wk-paperfill"
						/>
						<path
							className="wk-seen"
							d={`M${DUCT.x - DUCT.w / 2} ${ductTop}V${l.h}M${DUCT.x + DUCT.w / 2} ${ductTop}V${l.h}`}
						/>
						<path
							className="wk-fine"
							d={[ductTop + 25, ductTop + 50]
								.map((y) => `M${DUCT.x - DUCT.w / 2 - 3} ${y}h${DUCT.w + 6}`)
								.join('')}
						/>
					</g>

					<Leader
						points={[
							[440, 54],
							[452, 54],
						]}
						tx={458}
						ty={58}
						className="wk-minor"
					>
						No door, no stair from the agent’s floor
					</Leader>
					<Leader
						points={[
							[488, 384],
							[488, 398],
						]}
						tx={470}
						ty={414}
						className="wk-minor"
					>
						Every key, held by Corsair
					</Leader>

					<Slab
						y={l.floor}
						openings={[
							...LANES.map((ln) => [ln.x, 18] as [number, number]),
							[DUCT.x, DUCT.w + 4],
						]}
					/>
					<Datum level="vault" y={l.floor} />
					<LevelDim y1={l.floor} mm={l.h * 10} />
				</>
			}
			thread={
				<>
					{LANES.map((ln) => (
						<Lane
							key={ln.n}
							main={ln.n === 1}
							kind={ln.kind}
							after
							d={`M${ln.x} 0V${l.h}`}
						/>
					))}
				</>
			}
		/>
	);
}

/* ── 5. the concourse ───────────────────────────────────────── */

const BAY = 100;
const PIER = 16;
const SPRING = 250;
const R = (BAY - PIER) / 2;

export function ConcourseSlice() {
	const l = H.concourse;
	const centers = [0, 1, 2, 3, 4, 5].map((i) => IN.x0 + 50 + i * BAY);
	const arrive = 300;
	const run = DUCT.runY;
	return (
		<Slice
			level="concourse"
			label="Section through the concourse: an arcade of arches, one per app, with its number of operations. The calls arrive in their app's arch from above; keys rise into each arch from the sealed duct below."
			art={
				<>
					<defs>
						<clipPath id="wk-inside-concourse">
							<rect x={IN.x0} y={0} width={IN.x1 - IN.x0} height={l.h} />
						</clipPath>
					</defs>
					<GridLines h={l.h} />
					<Earth y0={0} y1={l.h} />

					{/* the arcade, beyond */}
					<g clipPath="url(#wk-inside-concourse)">
						<path
							className="wk-seen"
							d={`M${IN.x0} 116H${IN.x1}M${IN.x0} 138H${IN.x1}`}
						/>
						<path
							className="wk-fine"
							d={`M${IN.x0} 122H${IN.x1}M${IN.x0} 132H${IN.x1}`}
						/>
						{centers.map((c) => {
							const a = c - R;
							const b = c + R;
							const ticks = Array.from(
								{ length: 11 },
								(_, k) => (Math.PI * (k + 1)) / 12,
							);
							return (
								<g key={c}>
									<path
										className="wk-seen"
										d={`M${a} ${l.floor}V${SPRING}A${R} ${R} 0 0 1 ${b} ${SPRING}V${l.floor}`}
									/>
									<path
										className="wk-fine"
										d={`M${a - 12} ${SPRING}A${R + 12} ${R + 12} 0 0 1 ${b + 12} ${SPRING}${ticks
											.map((t) => {
												const x0 = c - Math.cos(t) * R;
												const y0 = SPRING - Math.sin(t) * R;
												const x1 = c - Math.cos(t) * (R + 12);
												const y1 = SPRING - Math.sin(t) * (R + 12);
												return `M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}`;
											})
											.join(
												'',
											)}M${a - 8} ${SPRING}h8M${b} ${SPRING}h8M${a - 8} ${SPRING + 8}h8M${b} ${SPRING + 8}h8`}
									/>
								</g>
							);
						})}
					</g>

					{/* app names and their operations, inside each arch */}
					{APPS.map((app, i) => (
						<g key={app.id} className="wk-app">
							<text
								x={centers[i]}
								y={428}
								textAnchor="middle"
								className="wk-t wk-name"
							>
								{app.name}
							</text>
							<text
								x={centers[i]}
								y={448}
								textAnchor="middle"
								className="wk-t wk-data wk-ops"
							>
								{fmt(app.ops)}
								<tspan className="wk-minor"> ops</tspan>
							</text>
							<text
								x={centers[i]}
								y={472}
								textAnchor="middle"
								className="wk-t wk-ops wk-phone"
							>
								ops
							</text>
						</g>
					))}

					{/* keys rising from the duct into each arch */}
					<g className="wk-duct">
						<path
							className="wk-seen"
							d={`M${DUCT.x - DUCT.w / 2} 0V${run}H${centers[0] - 8}V${run + DUCT.w}H${DUCT.x + DUCT.w / 2}V0`}
						/>
						<path
							className="wk-fine"
							d={[100, 200, 300, 400, 500]
								.map((y) => `M${DUCT.x - DUCT.w / 2 - 3} ${y}h${DUCT.w + 6}`)
								.join('')}
						/>
						{centers.slice(0, 5).map((c) => (
							<g key={c}>
								<path
									className="wk-fine"
									d={`M${c - 2} ${run}V494M${c + 2} ${run}V494`}
								/>
								<circle
									cx={c}
									cy={489}
									r={4.5}
									className="wk-seen wk-paperfill"
								/>
								<path
									className="wk-seen"
									d={`M${c} 484V468M${c} 470h4M${c} 475h3`}
								/>
							</g>
						))}
					</g>

					<text x={452} y={44} className="wk-t wk-minor">
						<tspan x={452}>Calls come down from the check,</tspan>
						<tspan x={452} dy={17}>
							keys come up from the vault.
						</tspan>
						<tspan x={452} dy={17}>
							They meet only at the app.
						</tspan>
					</text>
					<Walls h={l.h} />
					<text x={WALL_R.x1 + 10} y={300} className="wk-t wk-more">
						+1,000
					</text>
					<text x={WALL_R.x1 + 10} y={316} className="wk-t wk-more">
						more
					</text>

					<Slab y={l.floor} openings={[[EXIT_X, 18]]} />
					<Datum level="concourse" y={l.floor} />
					<LevelDim y1={l.floor} mm={l.h * 10} />
				</>
			}
			thread={
				<>
					{LANES.map((ln) => (
						<g key={ln.n}>
							<Lane
								main={ln.n === 1}
								kind={ln.kind}
								after
								d={
									ln.n === 1
										? `M${ln.x} 0V${arrive + 6}C${ln.x} ${arrive + 26} ${EXIT_X} ${arrive + 22} ${EXIT_X} ${arrive + 42}V${l.h}`
										: `M${ln.x} 0V${arrive}`
								}
							/>
							<circle
								cx={ln.x}
								cy={arrive}
								r={3.6}
								className={`wk-arrive wk-lane-${ln.kind} wk-after`}
							/>
						</g>
					))}
				</>
			}
		/>
	);
}

/* ── 6. the archive ─────────────────────────────────────────── */

const DRAWERS = [
	['notes/', 'memory/'],
	['people/', 'inbox/'],
	['log/', 'files/'],
];

export function ArchiveSlice() {
	const l = H.archive;
	const cab = { x0: 250, x1: 590, y0: 170, row: 110 };
	const colW = (cab.x1 - cab.x0) / 2;
	const found = l.floor + 48;
	const fileY = cab.y0 + 55;
	return (
		<Slice
			level="archive"
			label="Section through the archive: a cabinet of drawers named for the folders of your memory repo. The request ends at the notes drawer."
			art={
				<>
					<GridLines h={found} />
					<Earth y0={0} y1={found} />
					<Walls h={found} />

					{/* the cabinet, seen */}
					<g className="wk-cabinet">
						<rect
							x={cab.x0 - 6}
							y={cab.y0 - 12}
							width={cab.x1 - cab.x0 + 12}
							height={12}
							className="wk-seen"
						/>
						<rect
							x={cab.x0}
							y={cab.y0}
							width={cab.x1 - cab.x0}
							height={l.floor - cab.y0}
							className="wk-seen"
						/>
						<path
							className="wk-seen"
							d={`M${cab.x0 + colW} ${cab.y0}V${l.floor}`}
						/>
						{DRAWERS.map((row, r) =>
							row.map((name, c) => {
								const x = cab.x0 + c * colW + 8;
								const y = cab.y0 + r * cab.row + 8;
								const w = colW - 16;
								const h = cab.row - 12;
								return (
									<g key={name}>
										<rect
											x={x}
											y={y}
											width={w}
											height={h}
											className="wk-seen"
										/>
										<rect
											x={x + w / 2 - 44}
											y={y + 16}
											width={88}
											height={26}
											className="wk-fine"
										/>
										<text
											x={x + w / 2}
											y={y + 34}
											textAnchor="middle"
											className="wk-t wk-data wk-drawer"
										>
											{name}
										</text>
										<path
											className="wk-seen"
											d={`M${x + w / 2 - 18} ${y + 80}h36`}
										/>
										<path
											className="wk-fine"
											d={`M${x + w / 2 - 18} ${y + 80}v-5M${x + w / 2 + 18} ${y + 80}v-5`}
										/>
									</g>
								);
							}),
						)}
					</g>
					<text
						x={cab.x0 + colW / 2}
						y={cab.y0 + 70}
						textAnchor="middle"
						className="wk-t wk-data wk-muted wk-minor"
					>
						acme.md
					</text>

					<Leader
						points={[
							[cab.x1 - 60, cab.y0 - 12],
							[cab.x1 - 60, 108],
						]}
						tx={cab.x1 - 60}
						ty={80}
						anchor="middle"
						className="wk-minor"
					>
						<tspan x={cab.x1 - 60} dy={0}>
							A git repo in your name.
						</tspan>
						<tspan x={cab.x1 - 60} dy={17}>
							Clone it, read it, take it anywhere.
						</tspan>
					</Leader>

					{/* foundation and the ground under it */}
					<rect
						x={WALL_L.x0}
						y={l.floor}
						width={WALL_R.x1 - WALL_L.x0}
						height={48}
						className="wk-cutfill"
					/>
					<path
						className="wk-cut"
						d={`M${WALL_L.x0} ${l.floor}H${WALL_R.x1}M${WALL_L.x0 - 34} ${found}H${WALL_R.x1 + 18}M${WALL_L.x0} ${found - 48}V${found}M${WALL_R.x1} ${found - 48}V${found}`}
					/>
					<rect
						x={WALL_L.x0 - 34}
						y={found}
						width={WALL_R.x1 - WALL_L.x0 + 52}
						height={l.h - found}
						className="wk-earth"
					/>
					<Datum level="archive" y={l.floor} />
					<LevelDim y1={l.floor} mm={(l.floor + SLAB) * 10} />
				</>
			}
			thread={
				<>
					<Lane
						main
						d={`M${EXIT_X} 0V${fileY - 10}Q${EXIT_X} ${fileY} ${EXIT_X + 10} ${fileY}H${cab.x0 + 22}`}
					/>
					<circle cx={cab.x0 + 24} cy={fileY} r={7} className="wk-end-ring" />
					<circle cx={cab.x0 + 24} cy={fileY} r={3.4} className="wk-end" />
				</>
			}
		/>
	);
}
