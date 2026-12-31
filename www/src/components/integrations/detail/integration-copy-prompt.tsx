'use client';

import posthog from 'posthog-js';
import { useState } from 'react';

import type { CtaProperties } from '@/components/site/tracked-link';

/** The hero's "Copy prompt": for an agent with no button of its own (Claude Code, Codex, Cursor). */
export function IntegrationCopyPrompt({
	prompt,
	cta,
}: {
	prompt: string;
	cta: CtaProperties;
}) {
	const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
	const copy = async () => {
		try {
			if (posthog.__loaded) posthog.capture('www_cta_clicked', cta);
		} catch {
			// Analytics must never stop the copy.
		}
		try {
			await navigator.clipboard.writeText(prompt);
			setState('copied');
		} catch {
			setState('failed');
		}
		window.setTimeout(() => setState('idle'), 2000);
	};
	return (
		<button
			type="button"
			onClick={() => void copy()}
			className="reading-button"
			data-variant="outline"
		>
			<span aria-live="polite">
				{state === 'copied'
					? 'Copied. Paste it to your agent'
					: state === 'failed'
						? "Couldn't copy"
						: 'Copy prompt'}
			</span>
		</button>
	);
}
