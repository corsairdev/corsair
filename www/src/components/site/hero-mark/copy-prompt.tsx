'use client';

import { Check, Copy } from '@phosphor-icons/react';
import { useEffect, useRef, useState } from 'react';

/** "Set me up with Corsair": a prompt to paste into your agent, one click to copy. */
export function CopyPrompt({ prompt }: { prompt: string }) {
	const [copied, setCopied] = useState(false);
	const timer = useRef<number | undefined>(undefined);
	useEffect(() => () => window.clearTimeout(timer.current), []);
	return (
		<div className="hm-prompt">
			<code className="hm-prompt-text">{prompt}</code>
			<button
				type="button"
				onClick={async () => {
					try {
						await navigator.clipboard.writeText(prompt);
						setCopied(true);
						window.clearTimeout(timer.current);
						timer.current = window.setTimeout(() => setCopied(false), 1800);
					} catch {
						/* clipboard refused: the prompt stays on screen to select */
					}
				}}
			>
				{copied ? (
					<Check size={14} weight="bold" aria-hidden />
				) : (
					<Copy size={14} aria-hidden />
				)}
				{copied ? 'Copied' : 'Copy prompt'}
			</button>
		</div>
	);
}
