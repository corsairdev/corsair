import { integrationIconUrl } from '@/lib/integrations-catalog';

const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // grid letters skip I and O

/** The bay's grid lines, lettered from the app's name: Slack sits on S–T. */
function gridLetters(name: string): [string, string] {
	const c = name.trim().charAt(0).toUpperCase();
	let i = LETTERS.indexOf(c);
	if (i < 0) i = 0;
	if (i === LETTERS.length - 1) i -= 1;
	return [LETTERS[i], LETTERS[i + 1]];
}

/**
 * One bay of the Corsair concourse, drawn for one app: two columns on lettered
 * grid lines, a thin roof, the glazing and a door, the app's sign hung under
 * the roof. Its width is the app's operations; a mast on the roof carries its
 * events; below grade, in hidden line, the tables Corsair keeps for it.
 */
export function BayDrawing({
	id,
	name,
	ops,
	events,
	tables,
}: {
	id: string;
	name: string;
	ops: number;
	events: number;
	tables: number;
}) {
	const CL = 120;
	const CR = 400;
	const ROOF = 96;
	const SOFFIT = 110;
	const G = 320; // grade, ±0.00
	const BASE = 382;
	const panes = 6;
	const gl = CL + 7;
	const gr = CR - 7;
	const step = (gr - gl) / panes;
	const mullions = Array.from(
		{ length: panes - 1 },
		(_, k) => gl + step * (k + 1),
	);
	const DOOR_L = gl + step * 2;
	const DOOR_R = gl + step * 4;
	const DOOR_HEAD = 248;
	const TRANSOM = 196;
	const signName = name.toUpperCase();
	const signW = Math.max(128, Math.min(260, 58 + signName.length * 10.2));
	const sx = 260 - signW / 2;
	const [la, lb] = gridLetters(name);
	const fmt = (n: number) => n.toLocaleString('en-US');
	const hatch: number[] = [];
	for (let x = 44; x <= 476; x += 9) {
		if (x > CL - 12 && x < CR + 16) continue;
		hatch.push(x);
	}

	return (
		<figure className="ig-bay">
			<svg
				viewBox="0 0 520 440"
				role="img"
				aria-label={`Elevation of the ${name} bay: ${fmt(ops)} operations wide${events ? `, a mast with ${fmt(events)} events` : ''}${tables ? `, ${fmt(tables)} searchable tables below grade` : ''}.`}
			>
				{/* top dimension: the bay's width is its operations */}
				<g className="ig-bay-dim">
					<line x1={CL} y1={52} x2={CL} y2={88} />
					<line x1={CR} y1={52} x2={CR} y2={88} />
					<line x1={CL} y1={70} x2={CR} y2={70} />
					<line x1={CL - 5} y1={75} x2={CL + 5} y2={65} />
					<line x1={CR - 5} y1={75} x2={CR + 5} y2={65} />
					<text x={260} y={62} textAnchor="middle">
						{fmt(ops)} OPERATIONS
					</text>
				</g>

				{/* events: a mast on the roof's cantilever */}
				{events > 0 ? (
					<g className="ig-bay-mast">
						<line x1={84} y1={ROOF} x2={84} y2={34} />
						<polygon points={`84,34 112,41 84,48`} />
						<text x={64} y={24}>
							{fmt(events)} EVENTS
						</text>
					</g>
				) : null}

				{/* roof */}
				<rect
					className="ig-bay-solid"
					x={64}
					y={ROOF}
					width={392}
					height={SOFFIT - ROOF}
				/>
				<line
					className="ig-bay-fine"
					x1={64}
					y1={ROOF + 4}
					x2={456}
					y2={ROOF + 4}
				/>

				{/* glazing, transom and door */}
				<g className="ig-bay-fine">
					{mullions.map((x) =>
						x > DOOR_L + 1 && x < DOOR_R - 1 ? (
							<line key={x} x1={x} y1={SOFFIT} x2={x} y2={DOOR_HEAD} />
						) : (
							<line key={x} x1={x} y1={SOFFIT} x2={x} y2={G} />
						),
					)}
					<line x1={gl} y1={TRANSOM} x2={gr} y2={TRANSOM} />
					{/* glass: short reflection strokes in two panes */}
					{[gl + 10, gr - step + 10].map((x) => (
						<g key={x} className="ig-bay-glass">
							<line x1={x} y1={150} x2={x + 14} y2={136} />
							<line x1={x + 6} y1={156} x2={x + 24} y2={138} />
							<line x1={x + 4} y1={262} x2={x + 18} y2={248} />
						</g>
					))}
				</g>
				<g className="ig-bay-door">
					<rect
						x={DOOR_L}
						y={DOOR_HEAD}
						width={DOOR_R - DOOR_L}
						height={G - DOOR_HEAD}
					/>
					<line x1={260} y1={DOOR_HEAD} x2={260} y2={G} />
					<line x1={254} y1={278} x2={254} y2={292} />
					<line x1={266} y1={278} x2={266} y2={292} />
				</g>

				{/* columns on the grid */}
				<rect
					className="ig-bay-solid"
					x={CL - 7}
					y={SOFFIT}
					width={14}
					height={G - SOFFIT}
				/>
				<rect
					className="ig-bay-solid"
					x={CR - 7}
					y={SOFFIT}
					width={14}
					height={G - SOFFIT}
				/>

				{/* the sign, hung under the roof */}
				<g className="ig-bay-sign">
					<line x1={sx + 18} y1={SOFFIT} x2={sx + 18} y2={128} />
					<line
						x1={sx + signW - 18}
						y1={SOFFIT}
						x2={sx + signW - 18}
						y2={128}
					/>
					<rect x={sx} y={128} width={signW} height={38} />
					<rect
						className="ig-bay-tag"
						x={sx + 7}
						y={135}
						width={24}
						height={24}
					/>
					<image
						className="ig-on-light"
						href={integrationIconUrl(id)}
						x={sx + 10}
						y={138}
						width={18}
						height={18}
					/>
					<image
						className="ig-on-dark"
						href={`/plugin-icons/${id}?theme=dark&v=4`}
						x={sx + 10}
						y={138}
						width={18}
						height={18}
					/>
					<text x={sx + 41} y={152.5}>
						{signName}
					</text>
				</g>

				{/* grade */}
				<line className="ig-bay-grade" x1={40} y1={G} x2={480} y2={G} />
				<g className="ig-bay-fine">
					{hatch.map((x) => (
						<line key={x} x1={x} y1={G} x2={x - 8} y2={G + 8} />
					))}
				</g>
				<g className="ig-bay-level">
					<polygon points={`470,${G} 464,${G - 9} 476,${G - 9}`} />
					<text x={482} y={G - 2}>
						±0.00
					</text>
				</g>

				{/* below grade, hidden line: the tables Corsair keeps */}
				{tables > 0 ? (
					<g className="ig-bay-hidden">
						<rect x={CL - 7} y={G} width={CR - CL + 14} height={BASE - G} />
						<text x={260} y={(G + BASE) / 2 + 4} textAnchor="middle">
							{fmt(tables)} SEARCHABLE {tables === 1 ? 'TABLE' : 'TABLES'}
						</text>
					</g>
				) : null}

				{/* grid lines and bubbles */}
				<g className="ig-bay-grid">
					{[
						[CL, la],
						[CR, lb],
					].map(([x, l]) => (
						<g key={String(l)}>
							<line x1={x} y1={BASE + 4} x2={x} y2={400} />
							<circle cx={x} cy={414} r={13} />
							<text x={x} y={418.5} textAnchor="middle">
								{l}
							</text>
						</g>
					))}
				</g>
			</svg>
			<figcaption>
				<span>
					Elevation · the {name} bay, grid {la}–{lb}
				</span>
				<span>Width {fmt(ops)} operations</span>
			</figcaption>
		</figure>
	);
}
