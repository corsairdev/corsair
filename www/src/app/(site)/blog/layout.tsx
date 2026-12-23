import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import '@/components/landing/theme.css';
import '@/components/site/reading/reading.css';

// Without this, Google may show a post's pictures only as small thumbnails.
export const metadata: Metadata = {
	robots: { 'max-image-preview': 'large' },
};

export default function BlogLayout({ children }: { children: ReactNode }) {
	return (
		<div className="landing min-h-screen overflow-x-clip bg-background">
			<SiteHeader />
			{children}
			<SiteFooter />
		</div>
	);
}
