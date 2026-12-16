'use client';

import { THEME_KEY } from '@/lib/site/theme';

/**
 * Light/dark switch for the header. Which icon shows is pure CSS off the
 * `.dark` class, which THEME_INIT sets before paint, so server and client
 * render the same markup.
 */
export function ThemeToggle() {
	const toggle = () => {
		const dark = !document.documentElement.classList.contains('dark');
		document.documentElement.classList.toggle('dark', dark);
		try {
			localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
		} catch {}
	};
	return (
		<button
			type="button"
			className="theme-toggle"
			onClick={toggle}
			aria-label="Switch between light and dark mode"
			title="Light / dark"
		>
			{/* moon: shown in light mode */}
			<svg className="tt-moon" viewBox="0 0 24 24" aria-hidden="true">
				<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
			</svg>
			{/* sun: shown in dark mode */}
			<svg className="tt-sun" viewBox="0 0 24 24" aria-hidden="true">
				<circle cx="12" cy="12" r="4.5" />
				<path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
			</svg>
		</button>
	);
}
