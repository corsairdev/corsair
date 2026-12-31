'use client';

import { Check, Copy } from '@phosphor-icons/react';
import { useCallback, useState } from 'react';

export function BlogCodeBlock({
	code,
	filename,
	language,
}: {
	code: string;
	filename?: string;
	language?: string;
}) {
	const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

	const copy = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(code);
			setStatus('copied');
		} catch {
			// The browser can deny clipboard access; the code stays selectable.
			setStatus('failed');
		}
		window.setTimeout(() => setStatus('idle'), 2000);
	}, [code]);

	return (
		// Code sits on the departure board, as on the app and client pages.
		<figure className="my-7 overflow-hidden rounded-[3px] bg-[var(--board)] text-[var(--flap-ink)]">
			<div className="flex items-center justify-between gap-3 border-b border-[color-mix(in_srgb,var(--flap-ink)_14%,transparent)] px-4 py-2">
				<figcaption className="!m-0 min-w-0 truncate font-[family-name:var(--font-code)] text-[12.5px] text-[color-mix(in_srgb,var(--flap-ink)_70%,transparent)]">
					{filename || language}
				</figcaption>
				<button
					type="button"
					onClick={() => {
						void copy();
					}}
					className="inline-flex shrink-0 items-center gap-1.5 rounded-sm px-2 py-1 text-[12.5px] text-[color-mix(in_srgb,var(--flap-ink)_75%,transparent)] transition-colors hover:text-[var(--flap-ink)]"
					aria-label={
						status === 'copied'
							? 'Copied'
							: status === 'failed'
								? 'Copy failed'
								: 'Copy code'
					}
				>
					{status === 'copied' ? (
						<Check className="size-3.5" weight="bold" />
					) : (
						<Copy className="size-3.5" />
					)}
					{status === 'copied'
						? 'Copied'
						: status === 'failed'
							? 'Copy failed'
							: 'Copy'}
				</button>
			</div>
			<pre
				translate="no"
				className="!m-0 overflow-x-auto px-4 py-3.5 font-[family-name:var(--font-code)] text-[13.5px] leading-relaxed text-[var(--flap-ink)]"
			>
				<code translate="no">{code}</code>
			</pre>
		</figure>
	);
}
