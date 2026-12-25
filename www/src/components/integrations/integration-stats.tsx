import type { IntegrationCounts } from '@/lib/integrations-catalog.types';

export function IntegrationStats({
	counts,
}: {
	counts: Pick<IntegrationCounts, 'api' | 'webhooks'>;
}) {
	return (
		<p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-[family-name:var(--font-code)] text-[13px] tabular-nums text-muted-foreground">
			<span className="inline-flex items-center gap-1">
				<span className="icon-plugs" aria-hidden />
				{counts.api} {counts.api === 1 ? 'operation' : 'operations'}
			</span>
			{counts.webhooks > 0 ? (
				<span className="inline-flex items-center gap-1">
					<span className="icon-lightning" aria-hidden />
					{counts.webhooks} {counts.webhooks === 1 ? 'webhook' : 'webhooks'}
				</span>
			) : null}
		</p>
	);
}
