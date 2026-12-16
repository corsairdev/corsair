'use client';

import { Check, Copy } from '@phosphor-icons/react';
import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

/** A command or address to copy, set on the departure board. */
export function CodeLine({
	code,
	className,
}: {
	code: string;
	className?: string;
}) {
	const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
	const timer = useRef<number | undefined>(undefined);
	useEffect(() => () => window.clearTimeout(timer.current), []);

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(code);
			setStatus('copied');
		} catch {
			// The browser can refuse the clipboard; the text stays selectable.
			setStatus('failed');
		}
		window.clearTimeout(timer.current);
		timer.current = window.setTimeout(() => setStatus('idle'), 2000);
	};

	return (
		<div className={cn('reading-code', className)}>
			<pre translate="no">
				<code>{code}</code>
			</pre>
			<button
				type="button"
				onClick={() => {
					void copy();
				}}
				aria-label={status === 'copied' ? 'Copied' : `Copy ${code}`}
			>
				{status === 'copied' ? (
					<Check size={14} weight="bold" aria-hidden />
				) : (
					<Copy size={14} aria-hidden />
				)}
				<span aria-live="polite">
					{status === 'copied'
						? 'Copied'
						: status === 'failed'
							? 'Select to copy'
							: 'Copy'}
				</span>
			</button>
		</div>
	);
}
