import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { NotOnPreview } from '@/components/not-on-preview';
import { PageIntro } from '@/components/site/page-intro';
import { INTRO_SEEN_SCRIPT } from '@/components/site/page-intro-seen';

import {
	SITE_METADATA,
	SITE_VIEWPORT,
	SiteAnalytics,
	SiteJsonLd,
} from '@/components/site-shell';

import { CAMPAIGN_INIT } from '@/lib/claim-campaign';

import { siteFontClasses, THEME_INIT } from './fonts';
import './site.css';

// The redesigned corsair.dev (hub packages/brand DESIGN.md). Pages move here
// from app/(legacy) one route at a time; moving between the two root layouts
// is a full page load.

export const viewport: Viewport = SITE_VIEWPORT;

export const metadata: Metadata = SITE_METADATA;

export default function SiteLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="en" className={siteFontClasses} suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
				{/* Saves ?utm_* tags before any step rewrites the query; sign-up links read them back. */}
				<script dangerouslySetInnerHTML={{ __html: CAMPAIGN_INIT }} />
				<script dangerouslySetInnerHTML={{ __html: INTRO_SEEN_SCRIPT }} />
			</head>
			<body>
				<PageIntro />
				<SiteJsonLd />
				{children}
			</body>
			<NotOnPreview>
				<SiteAnalytics />
			</NotOnPreview>
		</html>
	);
}
