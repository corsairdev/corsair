// Sheet A-101: the south elevation, the hero. Every solid line carries
// pathLength=1 so the drawing can draw itself in once (cyanotype.css).

import type { SVGProps } from 'react';

import {
	DimString,
	Drawing,
	GridBubbles,
	GridLines,
	Hatches,
	Leader,
	Level,
} from './drafting';
import { BAYS, bayMid, DOOR, GRID, VAULT, VOLUMES } from './geometry';

const L = (p: SVGProps<SVGLineElement>) => <line pathLength={1} {...p} />;
const R = (p: SVGProps<SVGRectElement>) => <rect pathLength={1} {...p} />;
const P = (p: SVGProps<SVGPathElement>) => <path pathLength={1} {...p} />;

const range = (a: number, b: number, step: number) => {
	const out: number[] = [];
	for (let v = a; v <= b + 0.001; v += step) out.push(v);
	return out;
};

export function Elevation() {
	const { entrance: en, check: ck, concourse: cc, archive: ar } = VOLUMES;
	const silhouette = [
		[0, 0],
		[0, en.roof],
		[en.x2, en.roof],
		[en.x2, ck.roof],
		[ck.x2, ck.roof],
		[ck.x2, cc.roof],
		[cc.x2, cc.roof],
		[cc.x2, ar.roof],
		[ar.x2, ar.roof],
		[ar.x2, 0],
	]
		.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`)
		.join(' ');
	const columns = GRID.filter((g) => g.x > cc.x1 && g.x < cc.x2);

	return (
		<Drawing
			y={-180}
			h={330}
			className="cy-elev"
			label="South elevation of the Corsair gateway: an entrance hall with one door, a tall check hall, a long concourse with a bay for each app, and an archive. The key vault sits below grade, drawn hidden."
		>
			<Hatches id="el" />
			<GridLines y1={-168} y2={122} />

			{/* ground: profile line, a band of earth, broken at the vault */}
			<rect
				x={-100}
				y={0}
				width={VAULT.x1 + 100}
				height={7}
				fill="url(#el-earth)"
				className="cy-earth"
			/>
			<rect
				x={VAULT.x2}
				y={0}
				width={1100 - VAULT.x2}
				height={7}
				fill="url(#el-earth)"
				className="cy-earth"
			/>

			<g className="cy-draw cy-d0">
				<L x1={-100} x2={1100} y1={0} y2={0} className="w2" />
				<P d={silhouette} className="w2 cy-nofill" />
			</g>

			<g className="cy-draw cy-d1">
				{/* entrance: roof slab, cantilevered canopy, curtain wall, the door */}
				<R x={-4} y={en.roof - 4} width={128} height={4} className="w1" />
				<R x={-50} y={-53} width={110} height={4} className="w1" />
				<L x1={0} x2={120} y1={-66} y2={-66} className="w05" />
				<R
					x={DOOR.x1}
					y={-DOOR.h}
					width={DOOR.x2 - DOOR.x1}
					height={DOOR.h}
					className="w1"
				/>
				{/* check hall: coping and clerestory */}
				<R
					x={ck.x1 - 4}
					y={ck.roof - 4}
					width={128}
					height={4}
					className="w1"
				/>
				<R x={126} y={-100} width={108} height={14} className="w1" />
				{/* concourse: roof slab, columns, a gate per bay */}
				<R
					x={cc.x1 - 4}
					y={cc.roof - 4}
					width={cc.x2 - cc.x1 + 8}
					height={4}
					className="w1"
				/>
				{columns.map((g) => (
					<R
						key={g.id}
						x={g.x - 2}
						y={cc.roof}
						width={4}
						height={-cc.roof}
						className="w1"
					/>
				))}
				{BAYS.map((b) => (
					<R
						key={b.id}
						x={bayMid(b) - 20}
						y={-28}
						width={40}
						height={28}
						className="w1"
					/>
				))}
				{/* archive: coping and slot window */}
				<R
					x={ar.x1 - 4}
					y={ar.roof - 4}
					width={128}
					height={4}
					className="w1"
				/>
				<R x={936} y={-70} width={8} height={58} className="w1" />
			</g>

			<g className="cy-draw cy-d2">
				{/* curtain wall mullions and transom, skipping the door */}
				{range(10, 110, 10)
					.filter((x) => x <= DOOR.x1 || x >= DOOR.x2)
					.map((x) => (
						<L key={x} x1={x} x2={x} y1={-66} y2={0} className="w05" />
					))}
				<L x1={0} x2={DOOR.x1} y1={-40} y2={-40} className="w05" />
				<L x1={DOOR.x2} x2={120} y1={-40} y2={-40} className="w05" />
				<L x1={DOOR.x1} x2={DOOR.x2} y1={-40} y2={-40} className="w05" />
				<L x1={60} x2={60} y1={-DOOR.h} y2={0} className="w05" />
				{/* check hall: board-formed concrete joints, clerestory mullions */}
				{range(-74, -8, 11).map((y) => (
					<L
						key={y}
						x1={ck.x1}
						x2={ck.x2}
						y1={y}
						y2={y}
						className="w05 cy-faint"
					/>
				))}
				{range(138, 222, 12).map((x) => (
					<L key={x} x1={x} x2={x} y1={-100} y2={-86} className="w05" />
				))}
				{/* concourse: sign band, gate leaves */}
				<L x1={cc.x1} x2={cc.x2} y1={-34} y2={-34} className="w05" />
				{BAYS.map((b) => {
					const m = bayMid(b);
					return (
						<g key={b.id}>
							<L x1={m} x2={m} y1={-28} y2={0} className="w05" />
							<L
								x1={m - 10}
								x2={m - 10}
								y1={-24}
								y2={0}
								className="w05 cy-faint"
							/>
							<L
								x1={m + 10}
								x2={m + 10}
								y1={-24}
								y2={0}
								className="w05 cy-faint"
							/>
						</g>
					);
				})}
				{/* archive: stone courses */}
				{range(-72, -6, 8).map((y) => (
					<g key={y}>
						<L x1={ar.x1} x2={936} y1={y} y2={y} className="w05 cy-faint" />
						<L x1={944} x2={ar.x2} y1={y} y2={y} className="w05 cy-faint" />
					</g>
				))}
			</g>

			<g className="cy-annot">
				{/* the vault, below grade: hidden lines */}
				<rect
					x={VAULT.x1}
					y={VAULT.top}
					width={VAULT.x2 - VAULT.x1}
					height={VAULT.floor + VAULT.wall - VAULT.top}
					className="w1 cy-hidden cy-nofill"
				/>
				<text x={180} y={24} textAnchor="middle" className="cy-t-small">
					Key vault
				</text>
				<text x={180} y={36} textAnchor="middle" className="cy-t-small">
					below grade
				</text>

				{/* bay signs */}
				{BAYS.map((b) => (
					<text
						key={b.id}
						x={bayMid(b)}
						y={-38.5}
						textAnchor="middle"
						className="cy-t-sign"
					>
						{b.name}
					</text>
				))}

				{/* names of the parts */}
				<text x={-60} y={-152} className="cy-t-label">
					The one door
				</text>
				<text x={-60} y={-139} className="cy-t-data">
					mcp.corsair.dev/mcp
				</text>
				<Leader
					d={[
						[-60, -133],
						[22, -133],
						[56, -18],
					]}
				/>
				<text x={180} y={-126} textAnchor="middle" className="cy-t-label">
					Check hall
				</text>
				<text x={560} y={-82} textAnchor="middle" className="cy-t-label">
					Concourse · a bay for every app
				</text>
				<text x={560} y={-69} textAnchor="middle" className="cy-t-small">
					8 bays drawn of 1,000+
				</text>
				<text x={940} y={-112} textAnchor="middle" className="cy-t-label">
					Archive
				</text>
				<text x={940} y={-99} textAnchor="middle" className="cy-t-small">
					memory, in git
				</text>

				<Level x={-90} y={ck.roof} label="+11.00" to={ck.x1 - 4} />
				<Level x={-90} y={en.roof} label="+7.00" to={-4} />
				<Level x={-90} y={VAULT.floor} label="−4.50" to={VAULT.x1} />

				<DimString y={70} stops={GRID.map((g) => g.x)} />
				<DimString y={96} stops={[0, 1000]} />
			</g>
			<GridBubbles y={134} />
		</Drawing>
	);
}
