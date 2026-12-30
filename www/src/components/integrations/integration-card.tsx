import Link from 'next/link';

import { IntegrationLogo } from '@/components/integrations/integration-logo';
import { IntegrationStats } from '@/components/integrations/integration-stats';
import { integrationPageUrl } from '@/lib/integrations-catalog';
import type { IntegrationListItem } from '@/lib/integrations-listing';

export function IntegrationCard({
	integration,
}: {
	integration: Pick<
		IntegrationListItem,
		'id' | 'displayName' | 'description' | 'counts'
	>;
}) {
	return (
		<Link
			href={integrationPageUrl(integration.id)}
			className="group flex h-full flex-col rounded-sm border border-border bg-card p-4 no-underline transition-colors hover:border-foreground/35"
		>
			<div className="flex items-center gap-3">
				<IntegrationLogo
					id={integration.id}
					displayName={integration.displayName}
					size={40}
				/>
				<div className="min-w-0 flex-1">
					{/* A name, not a sign: the body face in the app's own case, which
					    the uppercase Michroma h3 default made hard to read. */}
					<h3
						className="truncate font-[family-name:var(--font-body)] text-[16px] font-semibold normal-case leading-snug tracking-[-0.005em] text-foreground group-hover:underline group-hover:decoration-foreground/30 group-hover:underline-offset-4"
						translate="no"
					>
						{integration.displayName}
					</h3>
					<IntegrationStats counts={integration.counts} />
				</div>
			</div>

			<p className="mt-3 line-clamp-2 text-pretty text-[15px] leading-[1.55] text-foreground/80">
				{integration.description}
			</p>
		</Link>
	);
}
