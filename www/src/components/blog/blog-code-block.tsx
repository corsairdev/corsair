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
		<figure className="my-6 overflow-hidden rounded-lg border border-border bg-muted/50">
			<div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2">
				<figcaption className="min-w-0 truncate font-[family-name:var(--font-code)] text-xs text-muted-foreground">
					{filename || language}
				</figcaption>
				<button
					type="button"
					onClick={() => {
						void copy();
					}}
					className="inline-flex shrink-0 items-center gap-1 rounded-sm px-1.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
					aria-label={
						status === 'copied'
							? 'Copied'
							: status === 'failed'
								? 'Copy failed'
								: 'Copy code'
					}
				>
					{status === 'copied' ? (
						<Check className="size-3.5 text-primary" weight="bold" />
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
				className="overflow-x-auto px-4 py-3 font-[family-name:var(--font-code)] text-[13px] leading-relaxed text-foreground"
			>
				<code translate="no">{code}</code>
			</pre>
		</figure>
	);
}
