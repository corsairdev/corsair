'use client';

import { useEffect, useState } from 'react';

/** A line of text to hand an agent or paste into a client, with Copy. */
export function CopyText({
	text,
	label,
	className,
}: {
	text: string;
	/** Read by screen readers on the button: what gets copied. */
	label: string;
	className?: string;
}) {
	const [copied, setCopied] = useState(false);
	useEffect(() => {
		if (!copied) return;
		const t = window.setTimeout(() => setCopied(false), 1600);
		return () => window.clearTimeout(t);
	}, [copied]);
	return (
		<div className={`ig-copy ${className ?? ''}`}>
			<code translate="no">{text}</code>
			<button
				type="button"
				aria-label={`Copy ${label}`}
				onClick={async () => {
					try {
						await navigator.clipboard.writeText(text);
						setCopied(true);
					} catch {
						/* the text stays on screen to select */
					}
				}}
			>
				<span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
			</button>
		</div>
	);
}
