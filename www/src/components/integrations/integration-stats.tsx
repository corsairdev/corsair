import type { IntegrationCatalogEntry } from '@/lib/integrations-catalog.types';

export function IntegrationStats({
	counts,
}: {
	counts: IntegrationCatalogEntry['counts'];
}) {
	return (
		<p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-[family-name:var(--font-code)] text-[11px] text-foreground/40">
			<span className="inline-flex items-center gap-1">
				<span className="icon-plugs" aria-hidden />
				{counts.api} {counts.api === 1 ? 'operation' : 'operations'}
			</span>
			<span className="inline-flex items-center gap-1">
				<span className="icon-lightning" aria-hidden />
				{counts.webhooks} {counts.webhooks === 1 ? 'webhook' : 'webhooks'}
			</span>
		</p>
	);
}
