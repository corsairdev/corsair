// Sheet A-301: longitudinal section 1-1, cut along the request's lane,
// looking north. The main floor where calls are checked, the vault below it
// with no way down, and the sealed duct that takes a key to the app's bay.

import {
	Drawing,
	GridBubbles,
	GridLines,
	Hatches,
	Keynote,
	Leader,
	Level,
} from './drafting';
import { BAYS, bayMid, cloudPath, GRID, VAULT, VOLUMES } from './geometry';
import { Clerestory } from './revisions';

const T = 3;

/** A cut element: solid poché. */
function Cut({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
	return <rect x={x} y={y} width={w} height={h} className="lv-poche" />;
}

/** What the check saw in Cautious mode. The last row waits. */
const LOG = [
	{ op: 'stripe.invoices.list', kind: 'Read', verdict: 'Runs' },
	{ op: 'linear.issues.update', kind: 'Write', verdict: 'Runs' },
	{ op: 'slack.messages.post', kind: 'Write', verdict: 'Runs' },
	{
		op: 'stripe.refunds.create',
		kind: 'Can’t be undone',
		verdict: 'Waits for your OK',
	},
];

export function Section() {
	const { entrance: en, check: ck, concourse: cc, archive: ar } = VOLUMES;
	const ductTop = 24;
	const ductBot = 32;
	const logX = 330;
	const logY = -272;
	const row = 21;
	const held = LOG.length - 1;
	const heldY = logY + 34 + held * row + 8;

	return (
		<Drawing
			y={-290}
			h={436}
			label="Section through the building, looking north. On the main floor, calls pass a check booth: three run, and a refund waits for your OK. Below the check hall, a concrete key vault with no stair or lift. A sealed duct runs from the vault under the concourse and rises into each app's bay."
		>
			<Hatches id="se" />
			<GridLines y1={-226} y2={106} />

			{/* earth, cut */}
			<rect
				x={-100}
				y={4}
				width={1200}
				height={84}
				fill="url(#se-earth)"
				className="lv-earth"
			/>
			<line x1={-100} x2={0} y1={0} y2={0} className="w2" />
			<line x1={1000} x2={1100} y1={0} y2={0} className="w2" />

			{/* the vault: concrete walls, cut; key lockers inside */}
			<rect
				x={VAULT.x1}
				y={VAULT.top}
				width={VAULT.x2 - VAULT.x1}
				height={VAULT.floor + VAULT.wall - VAULT.top}
				className="lv-bg"
			/>
			<rect
				x={VAULT.x1}
				y={VAULT.top}
				width={VAULT.x2 - VAULT.x1}
				height={VAULT.floor + VAULT.wall - VAULT.top}
				fill="url(#se-concrete)"
				className="w1 lv-vaultwall"
			/>
			<rect
				x={VAULT.x1 + VAULT.wall}
				y={VAULT.top}
				width={VAULT.x2 - VAULT.x1 - VAULT.wall * 2}
				height={VAULT.floor - VAULT.top}
				className="w05 lv-bg"
			/>
			{[14, 24, 34].map((y) =>
				Array.from({ length: 12 }, (_, i) => (
					<rect
						key={`${y}-${i}`}
						x={134 + i * 8}
						y={y}
						width={6}
						height={8}
						className="w05 lv-nofill"
					/>
				)),
			)}

			{/* the duct: from the vault, under the concourse, rising into each bay */}
			<rect
				x={VAULT.x2}
				y={ductTop}
				width={cc.x2 - 8 - VAULT.x2}
				height={ductBot - ductTop}
				className="w05 lv-bg"
			/>
			{BAYS.map((b) => {
				const m = bayMid(b);
				return (
					<g key={b.id}>
						<rect
							x={m - 3}
							y={0}
							width={6}
							height={ductTop}
							className="w05 lv-bg"
						/>
						<rect x={m - 7} y={-3} width={14} height={3} className="lv-poche" />
					</g>
				);
			})}

			{/* floor slab, cut, continuous over the vault: no stair, no lift */}
			<Cut x={0} y={0} w={1000} h={4} />

			{/* entrance */}
			<Cut x={0} y={en.roof} w={T} h={-en.roof} />
			<Cut x={0} y={en.roof - 4} w={en.x2} h={4} />
			<Cut x={en.x2 - T / 2} y={ck.roof} w={T} h={-ck.roof - 30} />
			<line x1={4} x2={en.x2 - 2} y1={-40} y2={-40} className="w05 lv-faint" />

			{/* check hall: roof, clerestory beyond, booths beyond */}
			<Cut x={ck.x1} y={ck.roof - 4} w={ck.x2 - ck.x1} h={4} />
			<rect
				x={126}
				y={-100}
				width={108}
				height={14}
				className="w05 lv-nofill"
			/>
			{[138, 150, 162, 174, 186, 198, 210, 222].map((x) => (
				<line
					key={x}
					x1={x}
					x2={x}
					y1={-100}
					y2={-86}
					className="w05 lv-faint"
				/>
			))}
			<rect x={198} y={-11} width={14} height={11} className="w1 lv-nofill" />
			<Cut x={ck.x2 - T / 2} y={ck.roof} w={T} h={-ck.roof} />

			{/* concourse: roof, bay partitions cut, bay names */}
			<Cut x={cc.x1} y={cc.roof - 4} w={cc.x2 - cc.x1} h={4} />
			{GRID.filter((g) => g.x > cc.x1 && g.x < cc.x2).map((g) => (
				<Cut key={g.id} x={g.x - T / 2} y={cc.roof} w={T} h={-cc.roof} />
			))}
			{BAYS.map((b) => (
				<text
					key={b.id}
					x={bayMid(b)}
					y={-30}
					textAnchor="middle"
					className="lv-t-sign"
				>
					{b.name}
				</text>
			))}

			<Clerestory section />
			{/* archive: shelving beyond */}
			<Cut x={ar.x1 - T / 2} y={ar.roof} w={T} h={-ar.roof} />
			<Cut x={ar.x2 - T} y={ar.roof} w={T} h={-ar.roof} />
			<Cut x={ar.x1} y={ar.roof - 4} w={ar.x2 - ar.x1} h={4} />
			{[-66, -52, -38, -24, -10].map((y) => (
				<line key={y} x1={892} x2={988} y1={y} y2={y} className="w05" />
			))}
			{[892, 924, 956, 988].map((x) => (
				<line key={x} x1={x} x2={x} y1={-70} y2={0} className="w05" />
			))}

			{/* the check log, with a leader to the booth */}
			<g className="lv-log">
				<text x={logX} y={logY} className="lv-t-label">
					At the check · mode: Cautious
				</text>
				<line
					x1={logX}
					x2={logX + 420}
					y1={logY + 8}
					y2={logY + 8}
					className="w1"
				/>
				{LOG.map((r, i) => {
					const y = logY + 30 + i * row + (i === held ? 8 : 0);
					const wait = i === held;
					return (
						<g key={r.op} className={wait ? 'lv-wait' : undefined}>
							<text x={logX} y={y} className="lv-t-log">
								{r.op}
							</text>
							<text x={logX + 190} y={y} className="lv-t-meta">
								{r.kind}
							</text>
							<text
								x={logX + 300}
								y={y}
								className={wait ? 'lv-t-waitword' : 'lv-t-meta'}
							>
								{r.verdict}
							</text>
						</g>
					);
				})}
				<path
					d={cloudPath(logX - 12, heldY - 17, 444, 26, 11)}
					className="lv-cloud"
				/>
				<Leader
					d={[
						[logX - 16, logY + 26],
						[205, logY + 26],
						[205, -13],
					]}
				/>
			</g>

			{/* keynotes */}
			<Keynote x={186} y={-24} n={1} />
			<Keynote x={96} y={18} n={2} />
			<Leader
				d={[
					[105, 18],
					[140, 2],
				]}
			/>
			<Keynote x={180} y={66} n={3} />
			<Keynote x={520} y={48} n={4} />
			<Keynote x={600} y={-14} n={5} />

			<Level x={-92} y={ck.roof} label="+11.00" to={ck.x1} />
			<Level x={-92} y={en.roof} label="+7.00" to={-2} />
			<Level x={-92} y={-0.5} label="±0.00" />
			<Level x={-92} y={VAULT.floor} label="−4.50" to={VAULT.x1} />

			<GridBubbles y={118} />
		</Drawing>
	);
}
