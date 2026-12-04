import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Manrope, Michroma } from 'next/font/google';
import type { ReactNode } from 'react';

import {
	SITE_METADATA,
	SITE_VIEWPORT,
	SiteAnalytics,
	SiteJsonLd,
} from '@/components/site-shell';

import './site.css';

// The redesigned corsair.dev (hub packages/brand DESIGN.md). Pages move here
// from app/(legacy) one route at a time; moving between the two root layouts
// is a full page load.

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

// The theme's dark tokens hang off `.dark`; follow the OS setting before first paint.
const THEME_INIT = `try{var m=matchMedia("(prefers-color-scheme: dark)");var s=function(){document.documentElement.classList.toggle("dark",m.matches)};s();m.addEventListener("change",s)}catch(e){}`;

export const viewport: Viewport = SITE_VIEWPORT;

export const metadata: Metadata = SITE_METADATA;

export default function SiteLayout({ children }: { children: ReactNode }) {
	return (
		<html
			lang="en"
			className={`${display.variable} ${body.variable} ${mono.variable}`}
			suppressHydrationWarning
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
			</head>
			<body>
				<SiteJsonLd />
				{children}
			</body>
			<SiteAnalytics />
		</html>
	);
}
