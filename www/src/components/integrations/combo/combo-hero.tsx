import Link from 'next/link';

import { IntegrationLogo } from '@/components/integrations/integration-logo';
import type { ComboData } from '@/lib/combo-types';

export function ComboHero({ combo }: { combo: ComboData }) {
	return (
		<section className="pb-4 pt-8 md:pb-5 md:pt-10">
			<div className="mx-auto max-w-[960px] px-4 sm:px-6 md:px-10">
				<nav
					aria-label="Breadcrumb"
					className="mb-8 flex flex-wrap items-center gap-1.5 font-[family-name:var(--font-code)] text-[11px] text-foreground/40"
				>
					<Link
						href="/integrations"
						className="no-underline transition-colors hover:text-foreground"
					>
						Integrations
					</Link>
					<span aria-hidden>/</span>
					<Link
						href={`/integrations/${combo.slugA}`}
						className="no-underline transition-colors hover:text-foreground"
					>
						{combo.displayA}
					</Link>
					<span aria-hidden>/</span>
					<span aria-current="page" className="text-foreground">
						{combo.displayB}
					</span>
				</nav>

				<div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-5">
					<div className="flex shrink-0 items-center gap-4" aria-hidden>
						<IntegrationLogo
							id={combo.slugA}
							displayName={combo.displayA}
							size={64}
							className="rounded-md shadow-[0_1px_2px_rgba(28,28,28,0.06)]"
						/>
						<IntegrationLogo
							id={combo.slugB}
							displayName={combo.displayB}
							size={64}
							className="rounded-md shadow-[0_1px_2px_rgba(28,28,28,0.06)]"
						/>
					</div>
					<div className="min-w-0 flex-1">
						<h1 className="font-[family-name:var(--font-sign)] text-[clamp(2rem,4vw,2.75rem)] leading-[1.08] tracking-[0.02em] text-foreground">
							Create your own {combo.displayA} and {combo.displayB} integration
						</h1>
					</div>
				</div>
			</div>
		</section>
	);
}
