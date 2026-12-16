import type { ReactNode } from 'react';

import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import '@/components/landing/theme.css';
import '@/components/site/read.css';

export function IntegrationsLayout({ children }: { children: ReactNode }) {
	return (
		<div className="landing read min-h-screen overflow-x-clip bg-background">
			<SiteHeader />
			{children}
			<SiteFooter />
		</div>
	);
}
