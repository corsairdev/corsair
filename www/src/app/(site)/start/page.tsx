import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Frame } from '@/components/site/shell/frame';

import { Setup } from '@/components/site/start/setup';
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
	// A retry must re-run failed gateway reads instead of serving a static outage.
	await connection();
	const [apps, gateway] = await Promise.all([
		loadStartApps().catch(() => []),
		getGatewayContent().catch(() => null),
	]);
	return (
		<Frame>
			<Setup
				apps={apps}
				skillsUnavailable={!gateway}
				skills={toStartSkills(gateway?.skills ?? [])}
				appNames={gateway?.appNames ?? {}}
			/>
		</Frame>
	);
}
