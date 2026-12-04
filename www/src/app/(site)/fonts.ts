import { IBM_Plex_Mono, Manrope, Michroma } from 'next/font/google';

// Shared by the (site) root layout and app/global-not-found.tsx.

const display = Michroma({
	subsets: ['latin'],
	weight: '400',
	variable: '--font-michroma',
	display: 'swap',
});
const body = Manrope({
	subsets: ['latin'],
	weight: ['400', '500', '600'],
	variable: '--font-manrope',
	display: 'swap',
});
const mono = IBM_Plex_Mono({
	subsets: ['latin'],
	weight: ['400', '500'],
	variable: '--font-plex-mono',
	display: 'swap',
});

export const siteFontClasses = `${display.variable} ${body.variable} ${mono.variable}`;

// The theme's dark tokens hang off `.dark`; follow the OS setting before first paint.
export const THEME_INIT = `try{var m=matchMedia("(prefers-color-scheme: dark)");var s=function(){document.documentElement.classList.toggle("dark",m.matches)};s();m.addEventListener("change",s)}catch(e){}`;
