import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import '@/components/landing/theme.css';
import {
	SITE_METADATA,
	SITE_VIEWPORT,
	SiteAnalytics,
	SiteJsonLd,
} from '@/components/site-shell';
import { cn } from '@/lib/utils';
import { aleo, azeretMono, hostGrotesk } from './fonts';

export const viewport: Viewport = SITE_VIEWPORT;

export const metadata: Metadata = SITE_METADATA;

export default function RootLayout({
	children,
}: Readonly<{
	children: ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={cn(
				'scroll-smooth',
				hostGrotesk.variable,
				aleo.variable,
				azeretMono.variable,
			)}
		>
			<body className="min-h-screen antialiased">
				<SiteJsonLd />
				{children}
			</body>
			<SiteAnalytics />
		</html>
	);
}
