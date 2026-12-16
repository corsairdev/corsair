// One building, drawn in every view. Every drawing on the page reads from here,
// so the plan, the elevation and the section share one grid: 10 SVG units to
// the metre, grid line A at x = 0, M at x = 1000 (100 m), and every view uses
// the same horizontal viewBox so the grid bubbles line up down the page.

/** SVG units per metre. */
export const U = 10;

/** The shared horizontal extent of every full-width view. */
export const VIEW_X = -100;
export const VIEW_W = 1200;

export type GridLine = { id: string; x: number };

/** Structural grid. I is skipped, as on a real set. */
export const GRID: GridLine[] = [
	{ id: 'A', x: 0 },
	{ id: 'B', x: 120 },
	{ id: 'C', x: 240 },
	{ id: 'D', x: 320 },
	{ id: 'E', x: 400 },
	{ id: 'F', x: 480 },
	{ id: 'G', x: 560 },
	{ id: 'H', x: 640 },
	{ id: 'J', x: 720 },
	{ id: 'K', x: 800 },
	{ id: 'L', x: 880 },
	{ id: 'M', x: 1000 },
];

export const gx = (id: string) => GRID.find((g) => g.id === id)?.x ?? 0;

/** The four volumes, west to east, with their roof heights (units, up is negative). */
export const VOLUMES = {
	entrance: { x1: 0, x2: 120, roof: -70, depth: 160 },
	check: { x1: 120, x2: 240, roof: -110, depth: 200 },
	concourse: { x1: 240, x2: 880, roof: -50, depth: 120 },
	archive: { x1: 880, x2: 1000, roof: -80, depth: 140 },
} as const;

/** The one door, on the south face of the entrance hall. */
export const DOOR = { x1: 45, x2: 75, h: 30 };

/** The key vault, below grade under the check hall (outer walls). */
export const VAULT = { x1: 122, x2: 238, top: 4, floor: 45, wall: 6 };

/** Concourse plan: corridor along the south, bays to the north. */
export const CORRIDOR_DEPTH = 50;

export type Bay = {
	from: string;
	to: string;
	id: string;
	name: string;
	/** `counts.api` in explorer/data/catalog.json (12-16). */
	ops: number;
	examples: string[];
};

/** The eight bays drawn. Names, counts and operations are real (catalog.json, 12-16). */
export const BAYS: Bay[] = [
	{
		from: 'C',
		to: 'D',
		id: 'github',
		name: 'GitHub',
		ops: 1250,
		examples: ['pullRequests.merge', 'issues.create', 'search.code'],
	},
	{
		from: 'D',
		to: 'E',
		id: 'stripe',
		name: 'Stripe',
		ops: 557,
		examples: ['invoices.list', 'refunds.create', 'customers.search'],
	},
	{
		from: 'E',
		to: 'F',
		id: 'linear',
		name: 'Linear',
		ops: 431,
		examples: ['issues.update', 'cycles.list', 'comments.create'],
	},
	{
		from: 'F',
		to: 'G',
		id: 'salesforce',
		name: 'Salesforce',
		ops: 225,
		examples: ['leads.createLead', 'soqlSosl.query', 'tasks.logCall'],
	},
	{
		from: 'G',
		to: 'H',
		id: 'slack',
		name: 'Slack',
		ops: 142,
		examples: ['messages.post', 'files.upload', 'reactions.add'],
	},
	{
		from: 'H',
		to: 'J',
		id: 'notion',
		name: 'Notion',
		ops: 74,
		examples: ['pages.createPage', 'dataSources.query', 'comments.create'],
	},
	{
		from: 'J',
		to: 'K',
		id: 'hubspot',
		name: 'HubSpot',
		ops: 35,
		examples: ['deals.update', 'contacts.search', 'companies.create'],
	},
	{
		from: 'K',
		to: 'L',
		id: 'gmail',
		name: 'Gmail',
		ops: 24,
		examples: ['messages.send', 'threads.list', 'drafts.create'],
	},
];

export const bayX = (b: Bay) => ({ x1: gx(b.from), x2: gx(b.to) });
export const bayMid = (b: Bay) => (gx(b.from) + gx(b.to)) / 2;

/** 120 units -> "12 000" (millimetres, the way a set dimensions). */
export const mm = (units: number) =>
	String(Math.round(units * 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

export const fmt = (n: number) => n.toLocaleString('en-US');

/** A revision cloud: scallops around a rectangle, bulging outward. */
export function cloudPath(
	x: number,
	y: number,
	w: number,
	h: number,
	step = 12,
) {
	const pts: [number, number][] = [];
	const along = (ax: number, ay: number, bx: number, by: number) => {
		const len = Math.hypot(bx - ax, by - ay);
		const n = Math.max(2, Math.round(len / step));
		for (let i = 0; i < n; i++) {
			pts.push([ax + ((bx - ax) * i) / n, ay + ((by - ay) * i) / n]);
		}
	};
	along(x, y, x + w, y);
	along(x + w, y, x + w, y + h);
	along(x + w, y + h, x, y + h);
	along(x, y + h, x, y);
	let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
	for (let i = 1; i <= pts.length; i++) {
		const [px, py] = pts[i % pts.length];
		const [qx, qy] = pts[i - 1];
		const r = (Math.hypot(px - qx, py - qy) / 2) * 1.08;
		d += ` A${r.toFixed(1)},${r.toFixed(1)} 0 0 1 ${px.toFixed(1)},${py.toFixed(1)}`;
	}
	return d;
}
