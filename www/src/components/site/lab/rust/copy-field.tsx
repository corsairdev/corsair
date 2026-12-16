'use client';

import { useEffect, useState } from 'react';

const PROMPT = 'Set me up with Corsair: corsair.dev/skill.md';

/** The prompt to paste into an agent, set into the rust as a darker inset. */
export function CopyField() {
	const [copied, setCopied] = useState(false);
	useEffect(() => {
		if (!copied) return;
		const t = window.setTimeout(() => setCopied(false), 1600);
		return () => window.clearTimeout(t);
	}, [copied]);
	return (
		<div className="rs-field">
			<code>{PROMPT}</code>
			<button
				type="button"
				onClick={async () => {
					try {
						await navigator.clipboard.writeText(PROMPT);
						setCopied(true);
					} catch {
						/* the prompt stays on screen to select */
					}
				}}
			>
				<span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
			</button>
		</div>
	);
}
