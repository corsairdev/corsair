/**
 * The pixel world, built deterministically from a small map: every cell is one
 * block of the Block mark. Nothing here touches the DOM; the scene component
 * turns the grid into one SVG path per tone and the timeline into frames.
 */

/** Tones, in paint order. 0 is empty sky (the page shows through). */
export const EMPTY = 0;
export const G1 = 1; // joint: far apps, building faces, soil
export const G2 = 2; // fieldstone: shading
export const INK = 3; // structure, extrusions, glyphs, paths
export const RUST = 4; // the Corsair face
export const PAPER = 5; // a cut through something (cursor fill, path channel)

export type Glyph = readonly string[];

/** 7×7 app glyphs drawn in blocks ('#' = ink). */
export const GLYPHS: Record<string, Glyph> = {
	gmail: [
		'#.....#',
		'##...##',
		'#.#.#.#',
		'#..#..#',
		'#.....#',
		'#.....#',
		'#.....#',
	],
	slack: [
		'..#.#..',
		'..#.#..',
		'#######',
		'..#.#..',
		'#######',
		'..#.#..',
		'..#.#..',
	],
	github: [
		'#.....#',
		'##...##',
		'#######',
		'##.#.##',
		'#######',
		'.#####.',
		'..#.#..',
	],
	stripe: [
		'.######',
		'##.....',
		'##.....',
		'.#####.',
		'.....##',
		'.....##',
		'######.',
	],
	linear: [
		'..###..',
		'.#####.',
		'#.#####',
		'.#.####',
		'#.#.###',
		'.#.#.#.',
		'..#.#..',
	],
	notion: [
		'##...##',
		'###..##',
		'####.##',
		'##.####',
		'##..###',
		'##...##',
		'##...##',
	],
	googlecalendar: [
		'.#...#.',
		'#######',
		'#######',
		'#.#.#.#',
		'#######',
		'#.#.#.#',
		'#######',
	],
	hubspot: [
		'....#..',
		'....#..',
		'...###.',
		'..#...#',
		'..#...#',
		'..#...#',
		'.#.###.',
	],
};

/** The agent: an arrow cursor. 1 = ink outline, 2 = paper fill. */
const CURSOR = [
	'1......',
	'11.....',
	'121....',
	'1221...',
	'12221..',
	'122221.',
	'1222111',
	'1211...',
	'11.....',
];

export type App = {
	id: string;
	name: string;
	op: string;
	/** In Cautious mode this call can't be undone, so it waits for an OK. */
	held?: boolean;
};

export const APPS: Record<string, App> = {
	stripe: { id: 'stripe', name: 'stripe', op: 'invoices.list' },
	gmail: { id: 'gmail', name: 'gmail', op: 'messages.send' },
	linear: { id: 'linear', name: 'linear', op: 'issues.update' },
	slack: { id: 'slack', name: 'slack', op: 'messages.post' },
	notion: { id: 'notion', name: 'notion', op: 'pages.createPage' },
	googlecalendar: {
		id: 'googlecalendar',
		name: 'googlecalendar',
		op: 'events.create',
	},
	github: {
		id: 'github',
		name: 'github',
		op: 'pullRequests.merge',
		held: true,
	},
	hubspot: { id: 'hubspot', name: 'hubspot', op: 'deals.create' },
};

type TowerSpec = {
	app: string;
	offset: number;
	h: number;
	/** Where the caption hangs: centered, or ending at the tower's right edge. */
	tag?: 'center' | 'end';
};

export type LayoutSpec = {
	cols: number;
	rows: number;
	/** Row of the ground line. */
	base: number;
	face: number;
	depth: number;
	towers: TowerSpec[];
	/** Order the calls go out in. */
	order: string[];
	seed: number;
};

export const DESKTOP: LayoutSpec = {
	cols: 240,
	rows: 31,
	base: 22,
	face: 8,
	depth: 7,
	towers: [
		{ app: 'hubspot', offset: -21, h: 11 },
		{ app: 'slack', offset: -35, h: 13 },
		{ app: 'googlecalendar', offset: -49, h: 10 },
		{ app: 'gmail', offset: -63, h: 12 },
		{ app: 'stripe', offset: 24, h: 13 },
		{ app: 'linear', offset: 38, h: 17 },
		{ app: 'notion', offset: 52, h: 14 },
		{ app: 'github', offset: 66, h: 19 },
	],
	order: [
		'stripe',
		'slack',
		'notion',
		'gmail',
		'linear',
		'hubspot',
		'github',
		'googlecalendar',
	],
	seed: 7,
};

export const PHONE: LayoutSpec = {
	cols: 96,
	rows: 33,
	base: 26,
	face: 8,
	depth: 7,
	towers: [
		{ app: 'github', offset: -15, h: 14 },
		{ app: 'slack', offset: -27, h: 19 },
		{ app: 'gmail', offset: 21, h: 17, tag: 'end' },
	],
	// only the towers whose caption fits the phone get calls
	order: ['gmail', 'github'],
	seed: 11,
};

const TOWER_W = 9;
const TOWER_D = 2;

export type Tower = {
	app: App;
	/** Face rectangle. */
	x: number;
	y: number;
	w: number;
	h: number;
	/** Glyph cells, absolute. */
	glyph: [number, number][];
	/** Column the path rises into. */
	door: number;
	tag: 'center' | 'end';
};

export type World = {
	spec: LayoutSpec;
	grid: Uint8Array;
	towers: Tower[];
	/** Where every call leaves from. */
	source: [number, number];
	/** Row the paths run along, under the ground. */
	lane: number;
};

const BAYER = [
	[0, 8, 2, 10],
	[12, 4, 14, 6],
	[3, 11, 1, 9],
	[15, 7, 13, 5],
];
const dither = (x: number, y: number, density: number) =>
	density > (BAYER[y & 3][x & 3] + 0.5) / 16;

function rng(seed: number) {
	let s = seed >>> 0;
	return () => {
		s = (s * 1664525 + 1013904223) >>> 0;
		return s / 2 ** 32;
	};
}

export function buildWorld(spec: LayoutSpec): World {
	const { cols, rows, base, face, depth } = spec;
	const grid = new Uint8Array(cols * rows);
	const center = Math.floor(cols / 2);
	const set = (x: number, y: number, tone: number) => {
		if (x < 0 || y < 0 || x >= cols || y >= rows) return;
		grid[y * cols + x] = tone;
	};
	const rect = (x: number, y: number, w: number, h: number, tone: number) => {
		for (let j = y; j < y + h; j++)
			for (let i = x; i < x + w; i++) set(i, j, tone);
	};
	/** A face with the hard 45° extrusion down-left, in blocks. */
	const block = (
		x: number,
		y: number,
		w: number,
		h: number,
		d: number,
		tone: number,
	) => {
		for (let t = d; t >= 1; t--) rect(x - t, y + t, w, h, INK);
		rect(x, y, w, h, tone);
	};

	// 1. Far apps: past the last tower the skyline goes on, half-toned (wide screens).
	const rand = rng(spec.seed);
	const reach = Math.max(...spec.towers.map((t) => Math.abs(t.offset))) + 8;
	for (let x = 0; x < cols; ) {
		const w = 3 + Math.floor(rand() * 4);
		const far = x + w < center - reach || x > center + reach;
		const h = far ? 2 + Math.floor(rand() * rand() * 12) : 0;
		for (let j = base - h; j < base; j++)
			for (let i = x; i < x + w; i++) if ((i + j) % 2 === 0) set(i, j, G1);
		x += w + 1 + Math.floor(rand() * 3);
	}

	// 2. Ground: one line, then soil that thins out into the page.
	rect(0, base, cols, 1, G2);
	for (let j = base + 1; j < rows; j++) {
		const density = Math.max(0, 0.5 - (j - base) * 0.07);
		for (let i = 0; i < cols; i++) if (dither(i, j, density)) set(i, j, G1);
	}

	// 3. Towers: one per app, each a block with its own small extrusion.
	const towers: Tower[] = spec.towers.map(({ app, offset, h, tag }) => {
		const cx = center + offset;
		const x = cx - Math.floor(TOWER_W / 2) + 1;
		const y = base - TOWER_D - h;
		block(x, y, TOWER_W, h, TOWER_D, G1);
		// windows under the sign, a quiet grid
		for (let j = y + 10; j < y + h - 1; j += 2)
			for (let i = x + 1; i < x + TOWER_W - 1; i += 2) set(i, j, G2);
		const glyph: [number, number][] = [];
		GLYPHS[app].forEach((line, gy) => {
			for (let gx = 0; gx < line.length; gx++)
				if (line[gx] === '#') glyph.push([x + 1 + gx, y + 1 + gy]);
		});
		for (const [gx, gy] of glyph) set(gx, gy, INK);
		return {
			app: APPS[app],
			x,
			y,
			w: TOWER_W,
			h,
			glyph,
			door: x - TOWER_D + Math.floor(TOWER_W / 2),
			tag: tag ?? 'center',
		};
	});

	// 4. The Corsair mark, standing on the ground at the center.
	const fx = center + Math.round((depth - face + 1) / 2);
	const fy = base - face - depth;
	block(fx, fy, face, face, depth, RUST);
	const source: [number, number] = [fx - depth + Math.floor(face / 2), base];

	// 5. Paths: a lane of blocks under the ground, risers to every door.
	const lane = base + 3;
	const doors = [source[0], ...towers.map((t) => t.door)];
	const lo = Math.min(...doors);
	const hi = Math.max(...doors);
	rect(lo - 1, lane - 1, hi - lo + 3, 3, PAPER);
	for (const d of doors) rect(d - 1, base, 3, lane - base, PAPER);
	for (let i = lo; i <= hi; i++) if ((i - lo) % 2 === 0) set(i, lane, G2);
	for (const d of doors) {
		for (let j = base; j < lane; j++) if ((lane - j) % 2 === 0) set(d, j, G2);
		set(d, lane, G2);
	}

	// 6. The agent: a cursor that has just reached the face.
	const tipX = fx + face - 1;
	const tipY = fy + face - 2;
	CURSOR.forEach((line, cy) => {
		for (let cx = 0; cx < line.length; cx++) {
			if (line[cx] === '1') set(tipX + cx, tipY + cy, INK);
			if (line[cx] === '2') set(tipX + cx, tipY + cy, PAPER);
		}
	});

	return { spec, grid, towers, source, lane };
}

/** One SVG path per tone: horizontal runs, one subpath each. */
export function tonePaths(world: World): Record<number, string> {
	const { grid, spec } = world;
	const out: Record<number, string[]> = {};
	for (let y = 0; y < spec.rows; y++) {
		let x = 0;
		while (x < spec.cols) {
			const tone = grid[y * spec.cols + x];
			let n = 1;
			while (x + n < spec.cols && grid[y * spec.cols + x + n] === tone) n++;
			if (tone !== EMPTY) {
				if (!out[tone]) out[tone] = [];
				out[tone].push(`M${x} ${y}h${n}v1h-${n}z`);
			}
			x += n;
		}
	}
	const paths: Record<number, string> = {};
	for (const [k, v] of Object.entries(out)) paths[Number(k)] = v.join('');
	return paths;
}

export type Frame = {
	ms: number;
	/** The call: one rust block, or none. */
	call?: [number, number];
	/** The two blocks it just left, so it reads as moving. */
	trail?: [number, number][];
	/** Which tower is lit and how many face rows, from the ground up. */
	tower?: number;
	lit?: number;
	/** Which tower's caption shows. */
	tag?: number;
};

const STEP = 42; // ms per block travelled
const ROW = 34; // ms per row lit

/** The whole loop as frames: a call travels block by block, its app lights up. */
export function timeline(world: World): Frame[] {
	const frames: Frame[] = [];
	const [sx, sy] = world.source;
	for (const id of world.spec.order) {
		const ti = world.towers.findIndex((t) => t.app.id === id);
		if (ti < 0) continue;
		const tower = world.towers[ti];
		const path: [number, number][] = [];
		for (let y = sy; y <= world.lane; y++) path.push([sx, y]);
		const dir = Math.sign(tower.door - sx);
		for (let x = sx + dir; x !== tower.door + dir; x += dir)
			path.push([x, world.lane]);
		for (let y = world.lane - 1; y >= sy; y--) path.push([tower.door, y]);
		path.forEach((cell, k) =>
			frames.push({
				ms: STEP,
				call: cell,
				trail: path.slice(Math.max(0, k - 2), k),
			}),
		);
		const at = path[path.length - 1];
		if (tower.app.held) {
			// waits at the door for an OK that, in this picture, doesn't come
			frames.push({ ms: 2600, call: at, tag: ti });
			frames.push({ ms: 700 });
			continue;
		}
		for (let r = 1; r <= tower.h; r++)
			frames.push({ ms: ROW, tower: ti, lit: r, tag: ti });
		frames.push({ ms: 1500, tower: ti, lit: tower.h, tag: ti });
		for (let r = tower.h - 1; r >= 1; r--)
			frames.push({ ms: ROW, tower: ti, lit: r });
		frames.push({ ms: 700 });
	}
	return frames;
}

/** What reduced motion shows: the first app, lit, with its caption. */
export function restFrame(world: World): Frame {
	const ti = world.towers.findIndex((t) => t.app.id === world.spec.order[0]);
	const t = world.towers[ti];
	return { ms: 0, tower: ti, lit: t.h, tag: ti };
}
