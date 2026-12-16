import Link from 'next/link';

import { IntegrationLogo } from '@/components/integrations/integration-logo';
import { ReadingSection } from '@/components/site/reading/reading-frame';
import type { getWorksWith } from '@/lib/combined-integrations';

type WorksWithItem = Awaited<ReturnType<typeof getWorksWith>>[number];

/** Apps this one is often paired with, each linking to the pair's page. */
export function WorksWithSection({
	displayName,
	items,
}: {
	displayName: string;
	items: WorksWithItem[];
}) {
	if (items.length === 0) return null;

	return (
		<ReadingSection id="works-with" title={`${displayName} works with`}>
			<ul className="grid gap-x-10 sm:grid-cols-2">
				{items.map((item) => (
					<li key={item.id} className="border-t border-[var(--read-line)]">
						<Link
							href={item.href}
							className="group flex items-start gap-3.5 py-4 no-underline"
						>
							<IntegrationLogo
								id={item.id}
								displayName={item.displayName}
								size={32}
								className="mt-0.5 shrink-0 rounded-md"
							/>
							<span className="min-w-0">
								<span className="block text-[15px] font-semibold text-[var(--read-ink)] group-hover:underline">
									{item.displayName}
								</span>
								<span className="mt-0.5 block text-[14px] leading-relaxed text-[var(--read-muted)]">
									{item.blurb}
								</span>
							</span>
						</Link>
					</li>
				))}
			</ul>
		</ReadingSection>
	);
}
