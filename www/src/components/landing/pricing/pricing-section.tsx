import { TIERS } from '@/lib/pricing-tiers';
import { PlusCorner } from '../icons';
import { FeatureInfoPopover } from './feature-info-popover';
import { PRICING_FEATURE_INFO } from './pricing-feature-info';
import { PricingTierCta } from './pricing-tier-cta';

type TierId = 'hobby' | 'pro' | 'enterprise';

type FeatureRow = {
	id: string;
	label: string;
	values: Record<TierId, string>;
};

const FEATURE_ROWS: FeatureRow[] = [
	{
		id: 'tool-calls',
		label: 'Tool calls',
		values: {
			hobby: 'Unlimited',
			pro: 'Unlimited',
			enterprise: 'Unlimited',
		},
	},
	{
		id: 'connections',
		label: 'Connections',
		values: {
			hobby: '50',
			pro: 'Unlimited',
			enterprise: 'Custom',
		},
	},
	{
		id: 'webhooks',
		label: 'Webhooks',
		values: {
			hobby: '100k events',
			pro: 'Unlimited',
			enterprise: 'Custom',
		},
	},
	{
		id: 'permissions',
		label: 'Managed Permissions / Auth pages',
		values: {
			hobby: 'Unlimited',
			pro: 'Unlimited',
			enterprise: 'Custom',
		},
	},
	{
		id: 'team-members',
		label: 'Team members',
		values: {
			hobby: 'Up to 3',
			pro: 'Unlimited',
			enterprise: 'Custom',
		},
	},
	{
		id: 'consent-screen',
		label: 'Consent screen',
		values: {
			hobby: 'Corsair branding',
			pro: 'Custom branding',
			enterprise: 'Custom',
		},
	},
	{
		id: 'support',
		label: 'Support',
		values: {
			hobby: 'Discord community',
			pro: 'Slack',
			enterprise: 'Custom',
		},
	},
	{
		id: 'custom-integrations',
		label: 'Custom Integrations',
		values: {
			hobby: 'Community',
			pro: 'Corsair team',
			enterprise: 'Custom',
		},
	},
];

const GRID_COLS =
	'grid grid-cols-[minmax(9rem,1.15fr)_repeat(3,minmax(7rem,1fr))]';

function tierCellClass(_tierId: TierId, highlighted: boolean) {
	return highlighted ? 'border-x border-primary/25 bg-primary/[0.04]' : '';
}

function FeatureValue({ value }: { value: string }) {
	const isEmpty = value === '—' || value === '-';

	return (
		<span
			className={
				isEmpty
					? 'text-foreground/20'
					: 'text-sm font-medium text-foreground md:text-[15px]'
			}
		>
			{value}
		</span>
	);
}

export function PricingSection() {
	return (
		<section
			id="pricing"
			className="relative w-full scroll-mt-16 bg-background py-16 sm:py-20 md:py-28 lg:py-32"
			aria-labelledby="pricing-heading"
		>
			<div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10">
				<div className="mx-auto mb-10 flex max-w-[720px] flex-col items-center gap-6 text-center md:mb-14 md:max-w-[960px] md:gap-8">
					<p className="font-[family-name:var(--font-code)] text-xs font-medium uppercase tracking-[0.02em] text-muted-foreground">
						Pricing
					</p>
					<h2
						id="pricing-heading"
						className="w-full text-[clamp(1.75rem,3.8vw,2.75rem)] font-light leading-[1.12] tracking-[-0.02em] text-foreground"
					>
						<span className="font-[family-name:var(--font-sign)]">
							Try for free. No credit card required.
						</span>
					</h2>
				</div>

				<div className="relative mx-auto max-w-[1100px] border border-border bg-card">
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

					<div className="overflow-x-auto">
						<div className="min-w-[640px]">
							{/* Plan headers */}
							<div className={`${GRID_COLS} border-b border-border`}>
								<div className="border-r border-border p-4 md:p-5" />

								{TIERS.map((tier) => (
									<div
										key={tier.id}
										className={`flex flex-col gap-3 border-r border-border p-4 last:border-r-0 md:gap-4 md:p-5 ${tierCellClass(tier.id, tier.highlighted)} ${tier.highlighted ? 'border-t-2 border-t-primary' : ''}`}
									>
										{tier.highlighted ? (
											<span className="font-[family-name:var(--font-code)] text-[10px] font-medium uppercase tracking-[0.06em] text-primary">
												Most popular
											</span>
										) : (
											<span className="h-[15px]" aria-hidden />
										)}

										<div className="flex flex-col gap-1">
											<h3 className="text-base font-medium text-foreground md:text-lg">
												{tier.name}
											</h3>
											<div className="flex items-baseline gap-0.5">
												<span className="font-[family-name:var(--font-sign)] text-2xl tracking-[0.02em] text-foreground md:text-[1.75rem]">
													{tier.price}
												</span>
												{tier.priceSuffix ? (
													<span className="text-sm text-muted-foreground">
														{tier.priceSuffix}
													</span>
												) : null}
											</div>
											<p className="text-xs text-muted-foreground md:text-sm">
												{tier.description}
											</p>
										</div>

										<PricingTierCta
											label={tier.cta.label}
											href={'href' in tier.cta ? tier.cta.href : undefined}
											external={
												'external' in tier.cta ? tier.cta.external : undefined
											}
											variant={tier.cta.variant}
										/>
									</div>
								))}
							</div>

							{FEATURE_ROWS.map((row, rowIndex) => (
								<div
									key={row.id}
									className={`${GRID_COLS} ${rowIndex < FEATURE_ROWS.length - 1 ? 'border-b border-border' : ''}`}
								>
									<div className="flex items-center justify-between gap-2 border-r border-border px-4 py-3.5 md:px-5 md:py-4">
										<span className="text-sm text-muted-foreground md:text-[15px]">
											{row.label}
										</span>
										<FeatureInfoPopover
											label={row.label}
											content={PRICING_FEATURE_INFO[row.id]}
										/>
									</div>

									{TIERS.map((tier) => (
										<div
											key={tier.id}
											className={`flex items-center border-r border-border px-4 py-3.5 last:border-r-0 md:px-5 md:py-4 ${tierCellClass(tier.id, tier.highlighted)}`}
										>
											<FeatureValue value={row.values[tier.id]} />
										</div>
									))}
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
