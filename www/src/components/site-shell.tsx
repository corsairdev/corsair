import { GoogleAnalytics } from '@next/third-parties/google';
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';

// What every page on corsair.dev carries, whichever root layout renders it:
// the legacy pages under app/(legacy) and the redesigned ones under app/(site).

const googleAnalyticsId = process.env.NEXT_PUBLIC_GA_ID;

// Ahrefs Web Analytics for the "Corsair" Ahrefs project. The key is public:
// it ships in the page HTML. Production only, so previews and local runs
// don't count as corsair.dev visits.
const ahrefsAnalyticsKey = 'crwd3fDrSyDxBeS+avatNw';
const isProduction = process.env.VERCEL_ENV === 'production';

export const SITE_VIEWPORT: Viewport = {
	width: 'device-width',
	initialScale: 1,
};

export const SITE_METADATA: Metadata = {
	metadataBase: new URL('https://corsair.dev'),
	title: {
		default: 'Corsair: MCP gateway, one URL for every app and agent',
		template: '%s | Corsair',
	},
	description:
		'One MCP URL for Claude, ChatGPT, Cursor and Codex. Connect Gmail, Slack, GitHub and 1,000+ apps once, with your rules on every change. Free to start.',
	icons: {
		icon: '/corsair-logo.ico',
		shortcut: '/corsair-logo.ico',
		apple: '/corsair-logo.ico',
	},
	openGraph: {
		title: 'Corsair: MCP gateway, one URL for every app and agent',
		description:
			'One MCP URL for Claude, ChatGPT, Cursor and Codex. Connect Gmail, Slack, GitHub and 1,000+ apps once, with your rules on every change. Free to start.',
		url: 'https://corsair.dev',
		siteName: 'Corsair',
		images: [
			{
				url: '/og-image.png',
				width: 1200,
				height: 630,
				alt: 'Corsair — Open Source Integration Layer for AI Agents',
			},
		],
		locale: 'en_US',
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Corsair: MCP gateway, one URL for every app and agent',
		description:
			'One MCP URL for Claude, ChatGPT, Cursor and Codex. Connect Gmail, Slack, GitHub and 1,000+ apps once, with your rules on every change. Free to start.',
		images: ['/og-image.png'],
	},
};

const jsonLd = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Organization',
			'@id': 'https://corsair.dev/#organization',
			name: 'Corsair',
			url: 'https://corsair.dev',
			logo: 'https://corsair.dev/corsair-logo.png',
			sameAs: [
				'https://github.com/corsairdev/corsair',
				'https://x.com/corsairdotdev',
			],
		},
		{
			'@type': 'WebSite',
			'@id': 'https://corsair.dev/#website',
			url: 'https://corsair.dev',
			name: 'Corsair',
			publisher: {
				'@id': 'https://corsair.dev/#organization',
			},
		},
		{
			'@type': 'SoftwareApplication',
			'@id': 'https://corsair.dev/#software',
			name: 'Corsair',
			applicationCategory: 'DeveloperApplication',
			operatingSystem: 'All',
			description:
				'One MCP URL for Claude, ChatGPT, Cursor and Codex. Connect Gmail, Slack, GitHub and 1,000+ apps once, with your rules on every change. Free to start.',
			offers: {
				'@type': 'Offer',
				price: '0',
				priceCurrency: 'USD',
			},
		},
	],
};

/** The site-wide Organization, WebSite and SoftwareApplication graph. */
export function SiteJsonLd() {
	return (
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{
				__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
			}}
		/>
	);
}

/** GA4 and Ahrefs. PostHog starts from instrumentation-client.ts. */
export function SiteAnalytics() {
	return (
		<>
			{googleAnalyticsId ? <GoogleAnalytics gaId={googleAnalyticsId} /> : null}
			{isProduction ? (
				<Script
					src="https://analytics.ahrefs.com/analytics.js"
					data-key={ahrefsAnalyticsKey}
					strategy="afterInteractive"
				/>
			) : null}
		</>
	);
}
