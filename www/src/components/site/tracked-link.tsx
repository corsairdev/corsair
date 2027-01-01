'use client';

import posthog from 'posthog-js';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

/**
 * Which call to action someone pressed, so a page's visitors can be followed to
 * a signup by surface (integration hero, setup step, blog post). Ids only:
 * never a handle, an address or the page's text.
 */
export type CtaProperties = {
	surface:
		| 'integration_hero'
		| 'integration_setup'
		| 'blog_top'
		| 'blog_end'
		| 'skill_hero'
		| 'skill_end';
	plugin?: string;
	/** The skill's slug, on /skills/<slug>. */
	skill?: string;
	/** lib/connect-method.ts, or "unknown" when Hub couldn't be asked. */
	connect_method?: string;
	/** The hero's agent shortcut pressed: claude, chatgpt or prompt. None for the main button. */
	agent?: string;
	post?: string;
};

export function TrackedLink({
	cta,
	children,
	...anchor
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
	cta: CtaProperties;
	children: ReactNode;
}) {
	return (
		<a
			{...anchor}
			onClick={(event) => {
				try {
					// The link opens Hub; send now rather than in the next batch.
					if (posthog.__loaded)
						posthog.capture('www_cta_clicked', cta, { send_instantly: true });
				} catch {
					// Analytics must never stop the link.
				}
				anchor.onClick?.(event);
			}}
		>
			{children}
		</a>
	);
}
