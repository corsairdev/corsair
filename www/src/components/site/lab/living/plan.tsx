// Sheet A-201: the ground floor plan, and the route one request takes through it.

import { NorthWing } from './app-draft';
import {
	DimString,
	Drawing,
	GridBubbles,
	GridLines,
	Hatches,
	Keynote,
	Leader,
	NorthArrow,
	RoomTag,
	SectionMarker,
} from './drafting';
import {
	BAYS,
	bayMid,
	CORRIDOR_DEPTH,
	DOOR,
	fmt,
	GRID,
	gx,
	VAULT,
	VOLUMES,
} from './geometry';

const T = 3; // wall thickness: 0.3 m

/** A cut wall, poché, from (x1,y1) to (x2,y2) along one axis. */
function Wall({
	x1,
	y1,
	x2,
	y2,
}: {
	x1: number;
	y1: number;
	x2: number;
	y2: number;
}) {
	const horizontal = y1 === y2;
	const x = horizontal ? Math.min(x1, x2) - T / 2 : x1 - T / 2;
	const y = horizontal ? y1 - T / 2 : Math.min(y1, y2) - T / 2;
	const w = horizontal ? Math.abs(x2 - x1) + T : T;
	const h = horizontal ? T : Math.abs(y2 - y1) + T;
	return <rect x={x} y={y} width={w} height={h} className="lv-poche" />;
}

/** Curtain wall in plan: two thin lines with mullion ticks. */
function Glazing({ x1, x2 }: { x1: number; x2: number }) {
	const ticks: number[] = [];
	for (let x = x1 + 10; x < x2; x += 10) ticks.push(x);
	return (
		<g>
			<rect
				x={x1}
				y={-T / 2}
				width={x2 - x1}
				height={T}
				className="w05 lv-nofill"
			/>
			{ticks.map((x) => (
				<line key={x} x1={x} x2={x} y1={-T} y2={T} className="w05" />
			))}
		</g>
	);
}

const AGENTS = ['Claude', 'ChatGPT', 'Cursor', 'Codex'];

export function Plan() {
	const { entrance: en, check: ck, concourse: cc, archive: ar } = VOLUMES;
	const front = -CORRIDOR_DEPTH;
	const stripe = BAYS.find((b) => b.id === 'stripe');
	const slack = BAYS.find((b) => b.id === 'slack');
	const sx = stripe ? bayMid(stripe) : 360;
	const kx = slack ? bayMid(slack) : 600;
	const routeY = -25;
	const booths = [-190, -150, -110, -70, -30];

	return (
		<Drawing
			y={-326}
			h={476}
			label="Ground floor plan. Four agents' paths meet at one door on the south face. The route runs through the entrance hall, between the check booths, into the concourse corridor and up into the Stripe bay, then on to the Slack bay. The key vault is below the check hall, drawn hidden, with a sealed duct running under the bays."
		>
			<Hatches id="pl" />
			<defs>
				<marker
					id="pl-arrow"
					viewBox="0 0 10 10"
					refX="8"
					refY="5"
					markerWidth="5"
					markerHeight="5"
					orient="auto-start-reverse"
				>
					<path d="M0,0 L10,5 L0,10 z" className="lv-fill" />
				</marker>
			</defs>
			<GridLines y1={-286} y2={96} />

			{/* hidden: the vault below, and the sealed key duct under the bays */}
			<rect
				x={VAULT.x1}
				y={-192}
				width={VAULT.x2 - VAULT.x1}
				height={184}
				className="w1 lv-hidden lv-nofill"
			/>
			<line
				x1={VAULT.x2}
				x2={cc.x2 - 4}
				y1={-114}
				y2={-114}
				className="w05 lv-hidden"
			/>
			<line
				x1={VAULT.x2}
				x2={cc.x2 - 4}
				y1={-108}
				y2={-108}
				className="w05 lv-hidden"
			/>
			{BAYS.map((b) => (
				<circle
					key={b.id}
					cx={bayMid(b)}
					cy={-111}
					r={4}
					className="w05 lv-nofill"
				/>
			))}

			{/* walls */}
			<g>
				<Glazing x1={0} x2={DOOR.x1} />
				<Glazing x1={DOOR.x2} x2={en.x2} />
				<Wall x1={en.x2} y1={0} x2={ar.x2} y2={0} />
				<Wall x1={0} y1={-en.depth} x2={en.x2} y2={-en.depth} />
				<Wall x1={ck.x1} y1={-ck.depth} x2={ck.x2} y2={-ck.depth} />
				<Wall x1={cc.x1} y1={-cc.depth} x2={cc.x2} y2={-cc.depth} />
				<Wall x1={ar.x1} y1={-ar.depth} x2={ar.x2} y2={-ar.depth} />
				<Wall x1={0} y1={-en.depth} x2={0} y2={0} />
				<Wall x1={120} y1={-ck.depth} x2={120} y2={-100} />
				<Wall x1={120} y1={-60} x2={120} y2={0} />
				<Wall x1={240} y1={-ck.depth} x2={240} y2={-44} />
				<Wall x1={240} y1={-6} x2={240} y2={0} />
				{GRID.filter((g) => g.x > cc.x1 && g.x < cc.x2).map((g) => (
					<Wall key={g.id} x1={g.x} y1={-cc.depth} x2={g.x} y2={front} />
				))}
				{BAYS.map((b, i) => {
					const m = bayMid(b);
					const a = gx(b.from);
					const z = gx(b.to);
					return (
						<g key={b.id}>
							<Wall
								x1={i === 0 ? a : a + 1.5}
								y1={front}
								x2={m - 20}
								y2={front}
							/>
							<Wall x1={m + 20} y1={front} x2={z} y2={front} />
						</g>
					);
				})}
				<Wall x1={ar.x1} y1={-ar.depth} x2={ar.x1} y2={-40} />
				<Wall x1={ar.x1} y1={-10} x2={ar.x1} y2={0} />
				<Wall x1={ar.x2} y1={-ar.depth} x2={ar.x2} y2={0} />
			</g>

			<NorthWing />
			{/* the door: a pair, swinging in */}
			<g className="lv-door">
				<line x1={DOOR.x1} x2={DOOR.x1} y1={0} y2={-15} className="w1" />
				<line x1={DOOR.x2} x2={DOOR.x2} y1={0} y2={-15} className="w1" />
				<path
					d={`M${DOOR.x1},-15 A15,15 0 0 1 60,0`}
					className="w05 lv-nofill"
				/>
				<path
					d={`M${DOOR.x2},-15 A15,15 0 0 0 60,0`}
					className="w05 lv-nofill"
				/>
			</g>

			{/* canopy over the door, overhead: dashed */}
			<rect
				x={-50}
				y={-2}
				width={110}
				height={34}
				className="w05 lv-hidden lv-nofill"
			/>

			{/* check booths */}
			{booths.map((y) => (
				<g key={y}>
					<rect x={198} y={y} width={14} height={20} className="w1 lv-nofill" />
					<line x1={198} x2={212} y1={y} y2={y + 20} className="w05" />
				</g>
			))}

			{/* archive shelving */}
			{[-130, -114, -98, -82, -66].map((y) => (
				<rect
					key={y}
					x={898}
					y={y}
					width={84}
					height={5}
					className="w05 lv-nofill"
				/>
			))}

			{/* the agents' approach: four paths, one door */}
			{AGENTS.map((a, i) => {
				const x = -60 + i * 80;
				return (
					<g key={a}>
						<path
							d={`M${x},102 C${x},58 60,62 60,14`}
							className="w05 lv-nofill lv-approach"
						/>
						<text x={x} y={118} textAnchor="middle" className="lv-t-label">
							{a}
						</text>
					</g>
				);
			})}

			{/* the request's route */}
			<path
				d={`M60,14 L60,-80 L226,-80 L226,${routeY} L${sx},${routeY} L${sx},-62`}
				className="w1 lv-nofill lv-route"
				markerEnd="url(#pl-arrow)"
			/>
			<path
				d={`M${sx},${routeY} L${kx},${routeY} L${kx},-62`}
				className="w1 lv-nofill lv-route"
				markerEnd="url(#pl-arrow)"
			/>
			<circle cx={sx} cy={routeY} r={2.4} className="lv-fill" />
			<text x={sx + 6} y={-8} className="lv-t-data">
				stripe.invoices.list
			</text>
			<text x={kx + 6} y={-8} className="lv-t-data">
				slack.messages.post
			</text>

			{/* room tags */}
			<RoomTag x={60} y={-130} name="Entrance" note="one door in" w={70} />
			<RoomTag x={160} y={-178} name="Check" note="your mode" w={56} />
			<text x={800} y={-21} textAnchor="middle" className="lv-t-room">
				Concourse
			</text>
			{BAYS.map((b) => (
				<RoomTag
					key={b.id}
					x={bayMid(b)}
					y={-90}
					name={b.name}
					note={`${fmt(b.ops)} ops`}
					mono
					w={60}
				/>
			))}
			<RoomTag x={940} y={-28} name="Archive" w={60} />

			{/* keynotes */}
			<Keynote x={92} y={14} n={1} />
			<Keynote x={205} y={-212} n={2} />
			<Leader
				d={[
					[205, -203],
					[205, -192],
				]}
			/>
			<Keynote x={150} y={-34} n={3} />
			<Keynote x={262} y={-135} n={4} />
			<Leader
				d={[
					[262, -126],
					[262, -114],
				]}
			/>

			{/* detail callout on the archive */}
			<circle cx={940} cy={-80} r={66} className="w05 lv-hidden lv-nofill" />
			<line x1={986} y1={-127} x2={1030} y2={-178} className="w05" />
			<SectionMarker x={1044} y={-192} num="4" sheet="A-501" look="up" />

			{/* section 1-1, cut along the request's lane, looking north */}
			<line x1={-62} x2={1062} y1={-80} y2={-80} className="w05 lv-cutline" />
			<SectionMarker x={-78} y={-80} num="1" sheet="A-301" />
			<SectionMarker x={1078} y={-80} num="1" sheet="A-301" />

			<NorthArrow x={-52} y={-200} />

			<DimString y={-266} stops={GRID.map((g) => g.x)} />
			<GridBubbles y={-296} />
		</Drawing>
	);
}
