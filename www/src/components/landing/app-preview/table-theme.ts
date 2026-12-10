export const TABLE = {
	font: 'var(--landing-font-sans), Inter, system-ui, sans-serif',
	cellPadding: 8,
	rowHeight: 32,
	colors: {
		// --mock-* (site.css): the light values the mocks were drawn with, and dark ones for .dark.
		bg: 'var(--mock-surface)',
		bgSecondary: 'var(--mock-surface-2)',
		borderLight: 'var(--mock-line)',
		borderStrong: 'var(--mock-line-strong)',
		text: 'var(--mock-text)',
		textSecondary: 'var(--mock-text-2)',
		textTertiary: 'var(--mock-text-3)',
		accent: 'var(--primary)',
		accentSoft: 'color-mix(in oklab, var(--primary) 8%, transparent)',
		accentBorder: 'var(--primary)',
	},
} as const;

export const AVATAR_TONES: Record<
	string,
	{ background: string; color: string }
> = {
	amber: { background: '#f6e6d7', color: '#7a4f2a' },
	blue: { background: '#dbeafe', color: '#1d4ed8' },
	gray: { background: '#e5e7eb', color: '#4b5563' },
	green: { background: '#dcfce7', color: '#15803d' },
	orange: { background: '#ffdcc3', color: '#ed5f00' },
	pink: { background: '#ffe4e6', color: '#be123c' },
	purple: { background: '#ede9fe', color: '#6d28d9' },
	red: { background: '#fee2e2', color: '#b91c1c' },
	teal: { background: '#ccfbf1', color: '#0f766e' },
};
