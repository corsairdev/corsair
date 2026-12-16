import Link from 'next/link';

import { IntegrationLogo } from '@/components/integrations/integration-logo';
import { IntegrationStats } from '@/components/integrations/integration-stats';
import { integrationPageUrl } from '@/lib/integrations-catalog';
import type { IntegrationCatalogEntry } from '@/lib/integrations-catalog.types';

export function IntegrationCard({
	integration,
}: {
	integration: IntegrationCatalogEntry;
}) {
	return (
		<Link
			href={integrationPageUrl(integration.id)}
			className="group flex h-full flex-col rounded-sm border border-foreground/10 bg-card p-4 no-underline transition-colors hover:border-foreground/20 hover:bg-muted"
		>
			<div className="flex items-start gap-3">
				<IntegrationLogo
					id={integration.id}
					displayName={integration.displayName}
					size={40}
				/>
				<div className="min-w-0 flex-1">
					<h3
						className="truncate text-[15px] font-medium text-foreground group-hover:text-primary"
						translate="no"
					>
						{integration.displayName}
					</h3>
					<IntegrationStats counts={integration.counts} />
				</div>
			</div>

			<p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
				{integration.description}
			</p>
		</Link>
	);
}
