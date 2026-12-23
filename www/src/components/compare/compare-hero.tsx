import { PlusCorner } from '@/components/landing/icons';

export function CompareHero({
	competitor,
	eyebrow,
	title,
	description,
}: {
	competitor: string;
	eyebrow?: string;
	title: string;
	description: string;
}) {
	return (
		<section className="relative w-full border-b border-border bg-background pt-10 pb-14 md:pt-14 md:pb-20">
			<div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10">
				<div className="mx-auto max-w-[880px]">
					<p className="mb-4 font-[family-name:var(--font-code)] text-xs font-medium uppercase tracking-[0.02em] text-muted-foreground">
						Compare
					</p>

					<h1 className="mb-5 text-[clamp(2rem,4.5vw,3.25rem)] font-light leading-[1.08] tracking-[-0.03em] text-foreground">
						<span className="font-[family-name:var(--font-sign)]">Corsair</span>{' '}
						<span className="font-[family-name:var(--font-body)] text-foreground/40">
							vs
						</span>{' '}
						<span className="font-[family-name:var(--font-body)]">
							{competitor}
						</span>
					</h1>

					<p className="max-w-[640px] text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-[1.65]">
						{description}
					</p>

					{eyebrow ? (
						<div className="relative mt-10 border border-border bg-card px-5 py-4 sm:px-6 md:px-8">
							<span className="pointer-events-none absolute -left-[7px] -top-[7px]">
								<PlusCorner />
							</span>
							<span className="pointer-events-none absolute -right-[7px] -top-[7px]">
								<PlusCorner />
							</span>
							<span className="pointer-events-none absolute -bottom-[7px] -left-[7px]">
								<PlusCorner />
							</span>
							<span className="pointer-events-none absolute -bottom-[7px] -right-[7px]">
								<PlusCorner />
							</span>

							<p className="font-[family-name:var(--font-code)] text-[11px] font-semibold uppercase tracking-wider text-primary">
								{eyebrow}
							</p>
						</div>
					) : null}
				</div>
			</div>
		</section>
	);
}
