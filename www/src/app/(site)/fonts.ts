import { IBM_Plex_Mono, Manrope, Michroma } from 'next/font/google';

import { THEME_KEY } from '@/lib/site/theme';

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

// The theme's dark tokens hang off `.dark`. A choice made with the header's
// toggle (localStorage "theme") wins; otherwise follow the OS. Runs before
// first paint so the page never flashes the other theme.
// Storage can throw (blocked cookies, some private modes): then the OS decides.
export const THEME_INIT = `try{var m=matchMedia("(prefers-color-scheme: dark)");var s=function(){var t=null;try{t=localStorage.getItem("${THEME_KEY}")}catch(e){}document.documentElement.classList.toggle("dark",t==="dark"||t==="light"?t==="dark":m.matches)};s();m.addEventListener("change",s)}catch(e){}`;
