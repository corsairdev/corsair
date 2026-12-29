// Grounds, fixed so the artwork shows the same in either site theme.
export const PAPER = '#f2f1ec';
export const NIGHT = '#1a1917';
export const INK = '#16181b';
export const NIGHT_INK = '#ece9e2';
export const RUST = '#a3402a';
export const NIGHT_RUST = '#d0623f';
export const COBALT = '#24366b';

export const svg = (name: string) => `/brand/svg/corsair-${name}.svg`;
export const png = (name: string) => `/brand/png/corsair-${name}.png`;

export const forms = [
	{
		id: 'lockup',
		name: 'Lockup',
		line: 'The mark and the wordmark. Use it wherever there is room.',
	},
	{
		id: 'mark',
		name: 'Mark',
		line: 'The block alone, for avatars, app icons and square spaces.',
	},
	{
		id: 'wordmark',
		name: 'Wordmark',
		line: 'corsair.dev alone, where the mark is too much or Corsair is already clear.',
	},
	{
		id: 'avatar',
		name: 'Avatar',
		line: 'The mark on its own ground, 1024 px square. Light is the default profile picture.',
	},
] as const;
export const colors = [
	{
		id: 'light',
		name: 'On light',
		ground: PAPER,
		line: 'The default. Ink block, rust face.',
	},
	{
		id: 'dark',
		name: 'On dark',
		ground: NIGHT,
		line: 'The block turns light and the face gets brighter.',
	},
	{
		id: 'ink',
		name: 'One color, ink',
		ground: '#ffffff',
		line: 'For print, documents and gray rows of logos.',
	},
	{
		id: 'white',
		name: 'One color, white',
		ground: RUST,
		line: 'For photos and strong colors such as rust.',
	},
] as const;
// An avatar has its own ground, so it comes as a PNG in light and dark only.
export const made = (form: string, color: string) =>
	form !== 'avatar' || color === 'light' || color === 'dark';
