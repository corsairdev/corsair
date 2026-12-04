import type { Metadata } from 'next';

import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { StartFlow } from '@/components/start/start-flow';
import '@/components/landing/theme.css';
import { CAMPAIGN_INIT } from '@/lib/claim-campaign';
import { toStartSkills } from '@/lib/claim-skills';
import { getGatewayContent } from '@/lib/gateway-content';
import { socialMetadata } from '@/lib/social-metadata';

import { loadStartApps } from './start-apps';

const PATH = '/start';
const TITLE = 'Set up your MCP URL';
const DESCRIPTION =
	'Name your MCP URL, pick the apps your agents should reach and the agents that will use it. Then sign in and connect each app with your own account.';

export const metadata: Metadata = {
	title: TITLE,
	description: DESCRIPTION,
	alternates: { canonical: PATH },
	// A step-by-step flow, not a page to land on from search.
	robots: { index: false, follow: true },
	...socialMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

export default async function StartPage() {
	const [apps, gateway] = await Promise.all([
		loadStartApps(),
		getGatewayContent(),
	]);
	return (
		<div className="landing min-h-screen overflow-x-clip bg-background">
			{/* Saves ?utm_* before the steps rewrite the query; the hand-off reads them back. */}
			<script dangerouslySetInnerHTML={{ __html: CAMPAIGN_INIT }} />
			<SiteHeader />
			<main>
				<StartFlow
					apps={apps}
					skills={toStartSkills(gateway.skills)}
					appNames={gateway.appNames}
				/>
			</main>
			<SiteFooter />
		</div>
	);
}
