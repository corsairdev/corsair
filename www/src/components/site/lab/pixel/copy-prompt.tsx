'use client';

import { useEffect, useState } from 'react';

const PROMPT = 'Set me up with Corsair: corsair.dev/skill.md';

/** The line to paste into an agent, with a Copy button. */
export function CopyPrompt() {
	const [copied, setCopied] = useState(false);
	useEffect(() => {
		if (!copied) return;
		const t = window.setTimeout(() => setCopied(false), 1600);
		return () => window.clearTimeout(t);
	}, [copied]);
	return (
		<div className="px-prompt">
			<p>
				Set me up with Corsair: <code>corsair.dev/skill.md</code>
			</p>
			<button
				type="button"
				onClick={async () => {
					try {
						await navigator.clipboard.writeText(PROMPT);
						setCopied(true);
					} catch {
						/* the line stays on screen to select */
					}
				}}
			>
				<span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
			</button>
		</div>
	);
}
