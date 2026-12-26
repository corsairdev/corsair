// The colours of the drawings, chosen as for an old travel poster: leather,
// walnut, brass, cork and cream, with teal and rust as the two accents.
export const ink = {
	leather: '#c67f3f',
	saddle: '#9c5428',
	bark: '#6a3d24',
	walnut: '#8a5733',
	oak: '#bd8548',
	brass: '#e3b341',
	cork: '#dba566',
	cream: '#f7ecd0',
	page: '#fbf3de',
	teal: '#2f7f79',
	mint: '#a9d3c4',
	rust: '#c2512c',
	blush: '#f0ab8f',
	butter: '#f6d667',
	steel: '#8ea3b0',
	slate: '#55708a',
	stone: '#cfc3ab',
	oxblood: '#8f3527',
} as const;

// By size, the biggest part first.
export const wash: string[] = [
	ink.leather,
	ink.teal,
	ink.cream,
	ink.brass,
	ink.rust,
	ink.steel,
	ink.walnut,
];
// Two colours in one place: parts of the same size take turns.
type Colour = string | string[];
// Polished metal takes the light in bands.
export const silver = 'silver';
export const metal = {
	day: ['#eef0f2', '#cfd4d9', '#f4f5f6', '#b9c0c7', '#dde1e4', '#a8b0b8'],
	night: ['#8d959d', '#5f676f', '#949ca4', '#4e565e', '#6d757d', '#434a51'],
};
export const palettes: [RegExp, Colour[]][] = [
	[
		/suitcase/i,
		// Case, lid, tag, handle, card in the tag, corners, clasps, strap, mounts, eye.
		[
			ink.leather,
			ink.saddle,
			ink.oxblood,
			ink.bark,
			ink.cream,
			ink.bark,
			ink.brass,
			ink.saddle,
			ink.brass,
			ink.brass,
		],
	],
	[
		/pinboard/i,
		// Frame, cork, two notes, the third note, then the pins and corners.
		[
			ink.walnut,
			ink.cork,
			[ink.blush, ink.butter],
			ink.mint,
			ink.rust,
			ink.brass,
			'#d98c70',
			'#86b8a6',
			ink.rust,
		],
	],
	[
		/book/i,
		// Cover, page block, pages, their edges, the spine, then the pen.
		[
			ink.oxblood,
			'#ecd9ae',
			ink.page,
			'#e0c48b',
			'#74291e',
			ink.teal,
			'#22605b',
			ink.rust,
			ink.brass,
			ink.brass,
		],
	],
	[
		/keys/i,
		// Rail, tag, card, the brass key, the steel key, the hooks.
		[
			ink.walnut,
			ink.rust,
			ink.cream,
			ink.brass,
			'#d3a033',
			ink.steel,
			'#a9bac4',
			ink.brass,
			'#b98a2c',
			ink.brass,
			ink.steel,
			ink.brass,
			ink.steel,
			ink.brass,
			ink.rust,
			ink.brass,
		],
	],
	[
		/printer/i,
		// The paper, the body, its front, the roller, the feet, the knob.
		[
			ink.page,
			ink.teal,
			'#58a29b',
			ink.cream,
			ink.rust,
			ink.steel,
			ink.bark,
			ink.brass,
			ink.brass,
			'#e6d3a5',
		],
	],
	[
		/clock/i,
		// Ring, face, feet, bells, posts, rims, hands, hammer.
		[
			ink.teal,
			ink.page,
			ink.bark,
			ink.brass,
			ink.rust,
			'#b98a2c',
			ink.rust,
			ink.slate,
			ink.steel,
			ink.rust,
			ink.brass,
		],
	],
	[
		/magnif/i,
		// Sheets, the ring, the glass, the handle, a folded corner, the collar.
		[
			[ink.page, '#f3dfae', '#ecd0b8', '#d9e2cf'],
			ink.brass,
			'#d3e8e3',
			ink.walnut,
			'#d9c08a',
			ink.brass,
			ink.oxblood,
		],
	],
	[
		/bell/i,
		// Bell, tag, wall plate, lever, disc, rim, clapper, pins.
		[
			ink.brass,
			ink.cream,
			ink.walnut,
			ink.steel,
			ink.rust,
			'#b98a2c',
			ink.bark,
			ink.bark,
			ink.teal,
			ink.brass,
			ink.brass,
		],
	],
	[/prepaid card/i, [silver]],
	[/connector/i, [[ink.teal, ink.rust]]],
	[/project windows/i, [[ink.mint, ink.blush, ink.page]]],
	[
		/calendar brief/i,
		[
			ink.leather,
			ink.page,
			ink.cream,
			ink.saddle,
			ink.steel,
			ink.rust,
			ink.teal,
		],
	],
	[/monitor/i, [ink.slate, ink.page, ink.steel]],
	[
		/sorting machine/i,
		// Machine, dial, desk, its face, the report, the outlets, the valves.
		[
			ink.leather,
			ink.teal,
			ink.walnut,
			ink.brass,
			ink.page,
			ink.steel,
			ink.mint,
			ink.rust,
			ink.bark,
			ink.brass,
			ink.steel,
			ink.rust,
			ink.oxblood,
		],
	],
	[/exchange/i, [ink.walnut, ink.rust, ink.brass, ink.cream]],
	[
		/on the scale/i,
		// Dial, its ring, the bag, the column, the belts, the platform.
		[
			ink.brass,
			ink.teal,
			ink.leather,
			ink.teal,
			ink.bark,
			ink.walnut,
			ink.oak,
			'#58a29b',
			ink.brass,
		],
	],
	[
		/^signals/i,
		// Beam, posts, plates, bases.
		[ink.oak, ink.cream, ink.steel, ink.steel, ink.brass, ink.stone, ink.brass],
	],
];

// The same colour by lamplight: as strong, but never so pale that the light
// lines and words on it get lost.
export function night(hex: string) {
	const [r, g, b] = [1, 3, 5].map(
		(i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255,
	);
	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	const l = (max + min) / 2;
	const d = max - min;
	const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
	const h = !d
		? 0
		: max === r
			? ((g - b) / d + 6) % 6
			: max === g
				? (b - r) / d + 2
				: (r - g) / d + 4;
	// Yellow goes olive when it is dark, so it leans to amber. Pale parts go down
	// to a warm mid tone, and deep ones keep their depth.
	const warm = h > 0.4 && h < 1.1 ? 0.42 + (h - 0.4) * 0.35 : h;
	const down = Math.min(0.42, 0.19 + l * 0.27);
	const strong = Math.min(0.72, s * (l > 0.75 ? 0.36 : 0.95));
	return `hsl(${Math.round(warm * 60)} ${Math.round(strong * 100)}% ${Math.round(down * 100)}%)`;
}
