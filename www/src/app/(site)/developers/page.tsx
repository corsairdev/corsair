import type { Metadata } from 'next';

import { DevelopersHero } from '@/components/landing/developers/developers-hero';
import { LANDING_BACKGROUND } from '@/components/landing/landing-page';
import { PricingSection } from '@/components/landing/pricing/pricing-section';
import { ProblemStatementSection } from '@/components/landing/problem-statement/problem-statement-section';
import { SolutionFramingSection } from '@/components/landing/solution-framing/solution-framing-section';
import { TerminalTrioSection } from '@/components/landing/terminal-trio/terminal-trio-section';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { socialMetadata } from '@/lib/social-metadata';
import { getGithubStarCount } from '@/server/github-stars';

const TITLE = 'Hub: Corsair for developers';
const DESCRIPTION =
	'Add any integration to your product in minutes. Open-source TypeScript SDK for OAuth, token refresh, webhooks, per-user credentials and approvals, self-hosted or hosted on Corsair Hub.';

export const metadata: Metadata = {
	title: TITLE,
	description: DESCRIPTION,
	alternates: { canonical: '/developers' },
	...socialMetadata({
		title: TITLE,
		description: DESCRIPTION,
		path: '/developers',
	}),
};

export default async function DevelopersPage() {
	const starCount = await getGithubStarCount();
	return (
		<div
			className="landing min-h-screen overflow-x-clip bg-background"
			style={LANDING_BACKGROUND}
		>
			<SiteHeader />
			<DevelopersHero starCount={starCount} />
			<TerminalTrioSection />
			<ProblemStatementSection />
			<SolutionFramingSection />
			<PricingSection />
			<SiteFooter />
		</div>
	);
}
