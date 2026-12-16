'use client';

import { useEffect, useState } from 'react';

/** A sharp-cornered field holding one line to paste somewhere, with a Copy button. */
export function CopyField({
	label,
	value,
	copyLabel = 'Copy',
	className,
}: {
	label: string;
	value: string;
	copyLabel?: string;
	className?: string;
}) {
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		if (!copied) return;
		const id = window.setTimeout(() => setCopied(false), 1800);
		return () => window.clearTimeout(id);
	}, [copied]);

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(value);
			setCopied(true);
		} catch {
			// clipboard blocked: the text is still selectable in the field
		}
	};

	return (
		<div className={`tml-copy ${className ?? ''}`}>
			<span className="tml-copy-label">{label}</span>
			<code className="tml-copy-value">{value}</code>
			<button type="button" className="tml-copy-btn" onClick={copy}>
				<span aria-live="polite">{copied ? 'Copied' : copyLabel}</span>
			</button>
		</div>
	);
}
