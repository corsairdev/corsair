import type { ReactNode } from 'react';

import { IntegrationsTopFade } from '@/components/integrations/integrations-top-fade';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import '@/components/landing/theme.css';

export function IntegrationsLayout({ children }: { children: ReactNode }) {
	return (
		<div className="landing min-h-screen overflow-x-clip bg-background">
			<IntegrationsTopFade />
			<SiteHeader />
			{children}
			<SiteFooter />
		</div>
	);
}
