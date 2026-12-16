// One building, cut open from the roof to the foundation. Every stretch of the
// section shares this grid: the same walls, the same lanes, the same scale
// (1 unit = 10 mm), so the slices stack into one drawing with no seams.
// Slice heights are multiples of 75, so hatching and dash patterns (periods
// of 7.5, 12.5 and 25) meet themselves exactly at every joint.

/** Width of every slice, in drawing units. */
export const W = 800;

/** Outer walls, cut: the left one carries the door. */
export const WALL_L = { x0: 110, x1: 132 };
export const WALL_R = { x0: 678, x1: 700 };
/** Inside face to inside face. */
export const IN = { x0: 132, x1: 678 };
/** Floor slab thickness. */
export const SLAB = 24;

/** Structural grid lines, A to C. */
export const GRID = [
	{ id: 'A', x: 121 },
	{ id: 'B', x: 430 },
	{ id: 'C', x: 689 },
] as const;

export type LaneKind = 'read' | 'write' | 'undo';

/**
 * The four calls one request becomes, each on its own lane. The x of a lane is
 * set by the arch it ends in: both Stripe calls land in the Stripe arch.
 */
export const LANES = [
	{
		n: 1,
		x: 160,
		app: 'stripe',
		op: 'invoices.list',
		kind: 'read' as LaneKind,
	},
	{
		n: 2,
		x: 204,
		app: 'stripe',
		op: 'refunds.create',
		kind: 'undo' as LaneKind,
	},
	{
		n: 3,
		x: 282,
		app: 'gmail',
		op: 'messages.send',
		kind: 'write' as LaneKind,
	},
	{
		n: 4,
		x: 382,
		app: 'slack',
		op: 'messages.post',
		kind: 'write' as LaneKind,
	},
];
/** The lane the request walks the whole way: the read always runs. */
export const MAIN_X = LANES[0].x;
/** Past its app, the request keeps to the left pilaster on its way down to the archive. */
export const EXIT_X = 144;

/** The levels, top to bottom. `h` is the slice height, `floor` the top of its slab. */
export const LEVELS = [
	{ id: 'door', name: 'The door', h: 525, floor: 501 },
	{ id: 'hall', name: 'The hall', h: 600, floor: 576 },
	{ id: 'check', name: 'The check', h: 600, floor: 576 },
	{ id: 'vault', name: 'The vault', h: 450, floor: 426 },
	{ id: 'concourse', name: 'The concourse', h: 600, floor: 576 },
	{ id: 'archive', name: 'The archive', h: 600, floor: 501 },
] as const;

export type LevelId = (typeof LEVELS)[number]['id'];

/** Height of each floor in millimetres, ±0 at the door. */
export function levelMm(id: LevelId): number {
	let mm = 0;
	let prevFloor = 0;
	for (const [i, l] of LEVELS.entries()) {
		if (i > 0) mm -= (l.floor + (LEVELS[i - 1].h - prevFloor)) * 10;
		prevFloor = l.floor;
		if (l.id === id) return mm;
	}
	return mm;
}

/** A level as it is written on a datum: ±0.00, −6.00. */
export function datum(mm: number): string {
	if (mm === 0) return '±0.00';
	const v = (Math.abs(mm) / 1000).toFixed(2);
	return mm < 0 ? `−${v}` : `+${v}`;
}

/** A length as a dimension string writes it: 6 000. */
export function dim(mm: number): string {
	return Math.round(mm)
		.toString()
		.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

/**
 * The roof: a thin shell in the spirit of the TWA wings. A low vault rises
 * over the middle between two Y-piers, and the wings sweep up past the walls
 * to two cantilevered tips.
 */
export const PIERS = [300, 510];
export function roofTop(x: number): number {
	const dx = Math.abs(x - 405);
	const vault = 34 * Math.exp(-((dx / 62) ** 2));
	const wing = 0.00128 * Math.max(0, dx - 105) ** 2;
	return 196 - vault - wing;
}
export const ROOF_T = 14;
export function roofSoffit(x: number): number {
	return roofTop(x) + ROOF_T;
}

/** Arches on the concourse: one bay per app, cut by the right wall. */
export const ARCH = { x0: 132, bay: 100, pier: 16, spring: 250 };
export const APPS = [
	{ id: 'stripe', name: 'Stripe', ops: 557 },
	{ id: 'gmail', name: 'Gmail', ops: 24 },
	{ id: 'slack', name: 'Slack', ops: 142 },
	{ id: 'github', name: 'GitHub', ops: 1250 },
	{ id: 'linear', name: 'Linear', ops: 431 },
] as const;

/** The sealed duct: from the vault floor down the right side, under the arches. */
export const DUCT = { x: 668, w: 16, runY: 548 };

export function fmt(n: number): string {
	return n.toLocaleString('en-US');
}
