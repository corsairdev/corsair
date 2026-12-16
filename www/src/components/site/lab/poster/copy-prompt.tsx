'use client';

import { useEffect, useId, useState } from 'react';

import { PROMPT } from './data';

/** The setup prompt in a sharp field with a Copy button: paste it into any agent. */
export function CopyPrompt() {
	const id = useId();
	const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

	useEffect(() => {
		if (state === 'idle') return;
		const t = window.setTimeout(() => setState('idle'), 1800);
		return () => window.clearTimeout(t);
	}, [state]);

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(PROMPT);
			setState('copied');
		} catch {
			setState('failed');
		}
	};

	return (
		<div className="pst-prompt">
			<code id={id}>{PROMPT}</code>
			<button type="button" onClick={copy} aria-describedby={id}>
				<svg viewBox="0 0 16 16" aria-hidden="true">
					{state === 'copied' ? (
						<path d="M3 8.5 6.5 12 13 4.5" />
					) : (
						<>
							<rect x="5.5" y="5.5" width="8" height="8" />
							<path d="M10.5 5.5v-3h-8v8h3" />
						</>
					)}
				</svg>
				<span aria-live="polite">
					{state === 'copied' ? (
						'Copied'
					) : state === 'failed' ? (
						'Select and copy'
					) : (
						<>
							Copy<span className="pst-prompt-word"> prompt</span>
						</>
					)}
				</span>
			</button>
		</div>
	);
}
