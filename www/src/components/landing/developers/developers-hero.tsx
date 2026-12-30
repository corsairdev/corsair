'use client';

import { Star } from '@phosphor-icons/react';
import { formatStarCount } from '@/lib/format-star-count';
import { DesktopPreview } from '../app-preview/desktop-preview';
import { HeroAppCta } from '../hero/hero-app-cta';
import { HeroBackground } from '../hero/hero-background';
import { YcBackedLink } from '../yc-backed-link';

/** The SDK pitch that used to open the homepage, now the top of /developers. */
export function DevelopersHero({ starCount }: { starCount?: number | null }) {
	return (
		<section className="relative w-full overflow-clip pb-3 md:pb-4">
			{/* Bottom fade — dots dissolve into the next section */}
			<div
				className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-32 bg-gradient-to-b from-transparent to-background"
				aria-hidden
			/>
			<HeroBackground />
			<div className="relative z-[1] mx-auto grid max-w-[1440px] grid-cols-1 justify-items-center gap-6 px-4 pt-12 text-center sm:gap-8 sm:px-6 sm:pt-20 md:px-10 md:pt-24">
				<div className="flex w-full flex-col items-center gap-4 sm:max-w-[360px] sm:gap-5 md:max-w-[720px]">
					<span className="animate-hero-fade-up inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-card/60 px-3 py-1 font-[family-name:var(--font-code)] text-[11px] font-semibold uppercase tracking-wider text-foreground/60">
						Hub · for developers
					</span>
					{/* High-Fidelity Typography Headline */}
					<h1 className="animate-hero-fade-up delay-[100ms] w-full text-[clamp(2.25rem,6vw,4.5rem)] font-light leading-[1.05] tracking-tight text-foreground">
						<span className="font-[family-name:var(--font-sign)] italic pr-1.5">
							Add any integration
						</span>{' '}
						<br className="hidden sm:block" />
						<span className="font-[family-name:var(--font-body)] tracking-[-0.04em]">
							in minutes
						</span>
					</h1>

					{/* Balanced Description */}
					<p className="animate-hero-fade-up delay-[200ms] w-full max-w-[360px] text-base leading-relaxed text-foreground/70 md:max-w-[591px] text-balance font-[family-name:var(--font-body)] font-medium">
						Connect to the apps your users rely on without maintaining the
						infrastructure that keeps it working.
					</p>
				</div>

				{/* Premium CTAs */}
				<div className="animate-hero-fade-up delay-[300ms] relative z-30 flex w-full max-w-sm flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4 mt-2">
					<a
						href="https://github.com/corsairdev/corsair/"
						target="_blank"
						rel="noopener noreferrer"
						className="star-button-shine group inline-flex items-center justify-center rounded-lg border border-amber-200/60 bg-gradient-to-b from-amber-50/80 to-card/60 dark:border-amber-300/25 dark:from-amber-300/10 dark:to-card/60 text-sm font-[family-name:var(--font-body)] font-medium text-foreground no-underline shadow-[0_2px_8px_rgba(251,191,36,0.12)] backdrop-blur-sm transition-all duration-300 ease-out hover:border-amber-300/80 hover:shadow-[0_4px_20px_rgba(251,191,36,0.22)] hover:-translate-y-0.5 active:translate-y-0"
					>
						<span className="inline-flex items-center gap-2 px-4 py-3">
							<Star weight="fill" className="star-icon-glow size-4" />
							Star on GitHub
						</span>
						{starCount != null ? (
							<>
								<span
									className="self-stretch w-px bg-amber-200/60 dark:bg-amber-300/25"
									aria-hidden
								/>
								<span className="px-3.5 py-3 font-[family-name:var(--font-code)] text-[13px] font-semibold text-amber-600 tabular-nums dark:text-amber-400">
									{formatStarCount(starCount)}
								</span>
							</>
						) : null}
					</a>
					<HeroAppCta />
				</div>

				<div className="animate-hero-fade-up delay-[400ms] relative z-0 flex w-full flex-col items-center gap-6 sm:gap-8 mt-4">
					<YcBackedLink
						height={56}
						className="inline-block mix-blend-multiply transition-transform duration-300 ease-out hover:-translate-y-0.5"
					/>
					<DesktopPreview />
				</div>
			</div>
		</section>
	);
}
