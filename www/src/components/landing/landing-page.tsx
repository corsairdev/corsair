import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { AgentRolesSection } from './agent-roles/agent-roles-section';
import { BuiltInsSection } from './built-ins/built-ins-section';
import { DevelopersSection } from './developers/developers-section';
import { FaqSection } from './faq/faq-section';
import { LandingHero } from './hero/landing-hero';
import { buildHomeMarkdown } from './home-markdown';
import { ManagedToolsSection } from './managed-tools/managed-tools-section';
import { PillarsSection } from './pillars/pillars-section';
import { GatewayPricingSection } from './pricing/gateway-pricing-section';
import { ViewSwitch } from './view-switch/view-switch';

export const LANDING_BACKGROUND = {
	backgroundImage:
		'radial-gradient(circle at 2px 2px, color-mix(in oklab, var(--foreground) 12%, transparent) 1px, transparent 0)',
	backgroundSize: '12px 12px',
};

export function LandingPage({ starCount }: { starCount?: number | null }) {
	return (
		<div
			className="landing min-h-screen overflow-x-clip bg-background"
			style={LANDING_BACKGROUND}
		>
			<SiteHeader />
			<ViewSwitch markdown={buildHomeMarkdown()} footer={<SiteFooter />}>
				<>
					<LandingHero />
					<AgentRolesSection />
					<PillarsSection />
					<BuiltInsSection />
					<ManagedToolsSection />
					<DevelopersSection starCount={starCount} />
					<GatewayPricingSection />
					<FaqSection />
				</>
			</ViewSwitch>
		</div>
	);
}
