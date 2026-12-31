import localFont from 'next/font/local';

import { THEME_KEY } from '@/lib/site/theme';

// Shared by the (site) root layout and app/global-not-found.tsx.

const display = localFont({
	src: './fonts/Michroma-Regular.woff2',
	weight: '400',
	variable: '--font-michroma',
	display: 'swap',
});
const body = localFont({
	src: './fonts/Manrope.woff2',
	weight: '400 600',
	variable: '--font-manrope',
	display: 'swap',
});
const mono = localFont({
	src: [
		{ path: './fonts/IBMPlexMono-Regular.woff2', weight: '400' },
		{ path: './fonts/IBMPlexMono-Medium.woff2', weight: '500' },
	],
	variable: '--font-plex-mono',
	display: 'swap',
	// Small labels and code only, so it lets the page itself go first. The
	// system's mono fonts (see theme.css) are as wide, so nothing moves later.
	preload: false,
	adjustFontFallback: false,
});

// A pixel font for the homepage as a machine sees it. Loaded when it is shown.
const pixel = localFont({
	src: './fonts/DepartureMono.woff2',
	weight: '400',
	variable: '--font-departure',
	display: 'swap',
	preload: false,
	adjustFontFallback: false,
});

export const siteFontClasses = `${display.variable} ${body.variable} ${mono.variable} ${pixel.variable}`;

// The theme's dark tokens hang off `.dark`. A choice made with the header's
// toggle (localStorage "theme") wins; otherwise follow the OS. Runs before
// first paint so the page never flashes the other theme.
// Storage can throw (blocked cookies, some private modes): then the OS decides.
export const THEME_INIT = `try{var m=matchMedia("(prefers-color-scheme: dark)");var s=function(){var t=null;try{t=localStorage.getItem("${THEME_KEY}")}catch(e){}document.documentElement.classList.toggle("dark",t==="dark"||t==="light"?t==="dark":m.matches)};s();m.addEventListener("change",s)}catch(e){}`;
