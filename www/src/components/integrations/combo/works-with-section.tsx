import Link from 'next/link';

import { IntegrationLogo } from '@/components/integrations/integration-logo';
import { getWorksWith } from '@/lib/combined-integrations';

export async function WorksWithSection({
	integrationId,
	displayName,
}: {
	integrationId: string;
	displayName: string;
}) {
	const items = await getWorksWith(integrationId);

	if (items.length === 0) return null;

	return (
		<section className="pt-7 pb-10 md:pt-8 md:pb-12">
			<div className="mx-auto max-w-[960px] px-4 sm:px-6 md:px-10">
				<h2 className="font-[family-name:var(--font-sign)] text-[clamp(1.5rem,3vw,2rem)] tracking-[0.02em] text-foreground">
					{displayName} works with
				</h2>
				<div className="mt-6 grid gap-3 sm:grid-cols-2">
					{items.map((item) => (
						<Link
							key={item.id}
							href={item.href}
							className="flex items-center gap-3 rounded-md border border-foreground/10 bg-card px-4 py-4 no-underline transition-colors hover:border-foreground/25"
						>
							<IntegrationLogo
								id={item.id}
								displayName={item.displayName}
								size={44}
								className="rounded-md"
							/>
							<span>
								<span className="block text-[15px] font-semibold text-foreground">
									{item.displayName}
								</span>
								<span className="mt-0.5 block text-[13px] leading-relaxed text-foreground/40">
									{item.blurb}
								</span>
							</span>
						</Link>
					))}
				</div>
			</div>
		</section>
	);
}
