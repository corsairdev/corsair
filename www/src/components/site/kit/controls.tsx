'use client';

import { useEffect, useState } from 'react';
import { MCP_URL } from '@/lib/site-links';
import type { CtaProperties } from '../tracked-link';
import { trackCta } from '../tracked-link';

// Without HTTPS a browser has no clipboard, but it still knows the old command.
function copyWithoutClipboard(text: string) {
	const field = document.createElement('textarea');
	field.value = text;
	field.style.position = 'fixed';
	field.style.opacity = '0';
	document.body.append(field);
	field.select();
	const copied = document.execCommand('copy');
	field.remove();
	return copied;
}

export function Copy({
	text,
	label,
	sign = false,
	cta,
}: {
	text: string;
	label?: string;
	// On a station sign: larger, with an icon instead of the word "Copy".
	sign?: boolean;
	// Counts the copy as one of the page's calls to action.
	cta?: CtaProperties;
}) {
	const address = !label && !sign && text === MCP_URL;
	const [state, setState] = useState<'ready' | 'copied' | 'manual'>('ready');
	useEffect(() => {
		if (state !== 'copied') return;
		const id = setTimeout(() => setState('ready'), 2200);
		return () => clearTimeout(id);
	}, [state]);
	if (state === 'manual' && text.includes('\n'))
		return (
			<textarea
				readOnly
				aria-label="Select and copy script"
				value={text}
				onFocus={(e) => e.currentTarget.select()}
				onClick={(e) => e.currentTarget.select()}
			/>
		);
	if (state === 'manual')
		return (
			<input
				aria-label="Select and copy"
				readOnly
				value={text}
				onFocus={(e) => e.currentTarget.select()}
				onClick={(e) => e.currentTarget.select()}
			/>
		);
	return (
		<button
			type="button"
			className={
				label
					? 'as-copy'
					: address || sign
						? 'as-field mcp-address'
						: 'as-field'
			}
			onClick={async () => {
				if (cta) trackCta(cta);
				try {
					await navigator.clipboard.writeText(text);
					setState('copied');
				} catch {
					setState(copyWithoutClipboard(text) ? 'copied' : 'manual');
				}
			}}
			aria-label={
				state === 'copied'
					? 'Copied'
					: label || (text === MCP_URL ? 'Copy MCP URL' : `Copy ${text}`)
			}
			title={text}
		>
			{label ? (
				<span aria-live="polite">{state === 'copied' ? 'Copied' : label}</span>
			) : (
				<code>{text}</code>
			)}
			{address ? (
				<span aria-live="polite">{state === 'copied' ? 'Copied' : 'Copy'}</span>
			) : (
				<svg
					aria-hidden="true"
					viewBox="0 0 20 20"
					width="17"
					height="17"
					stroke="currentColor"
					strokeWidth="1.6"
					fill="none"
				>
					{state === 'copied' ? (
						<path d="M2 10L8 16L18 4" />
					) : (
						<path d="M7 7H17V18H7ZM3 13V2H13" />
					)}
				</svg>
			)}
		</button>
	);
}
