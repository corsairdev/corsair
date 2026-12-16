import type { ReactNode } from 'react';

import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import '@/components/landing/theme.css';
import '@/components/site/reading/reading.css';

export default function BlogLayout({ children }: { children: ReactNode }) {
	return (
		<div className="landing min-h-screen overflow-x-clip bg-background">
			<SiteHeader />
			{children}
			<SiteFooter />
		</div>
	);
}
