'use client';

import { useState } from 'react';

export function CopyButton({
	text,
	label = 'Copy',
}: {
	text: string;
	label?: string;
}) {
	const [copied, setCopied] = useState(false);
	return (
		<button
			type="button"
			className="copy-btn"
			onClick={() => {
				void navigator.clipboard.writeText(text).then(() => {
					setCopied(true);
					window.setTimeout(() => setCopied(false), 1600);
				});
			}}
		>
			{copied ? 'Copied' : label}
		</button>
	);
}

/** A line of code with a copy button beside it. */
export function CodeLine({ code }: { code: string }) {
	return (
		<div className="code-line">
			<code>{code}</code>
			<CopyButton text={code} />
		</div>
	);
}
