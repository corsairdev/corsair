'use client';

import { Check, Copy } from '@phosphor-icons/react';
import { useCallback, useState } from 'react';

export const LANDING_CTA_BOX_CLASS =
	'inline-flex max-w-full items-center rounded-sm border border-border bg-background px-2 py-0.5 font-[family-name:var(--font-code)] text-[12px] font-normal leading-none text-foreground no-underline transition-colors hover:border-foreground/20 hover:text-primary md:text-[13px]';

export function CopyableCodeSnippet({
	code,
	inline = false,
	cta = false,
	className = '',
}: {
	code: string;
	inline?: boolean;
	cta?: boolean;
	className?: string;
}) {
	const [copied, setCopied] = useState(false);

	const copy = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(code);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2000);
		} catch {
			setCopied(false);
		}
	}, [code]);

	const iconClass = inline ? 'size-3.5' : 'size-4';

	if (cta) {
		return (
			<button
				type="button"
				onClick={() => {
					void copy();
				}}
				className={`${LANDING_CTA_BOX_CLASS} cursor-pointer ${className}`}
				aria-label={copied ? 'Copied' : `Copy ${code}`}
			>
				{copied ? 'Copied!' : code}
			</button>
		);
	}

	return (
		<span
			className={
				inline
					? `inline-flex max-w-full items-center gap-1 rounded-sm border border-border bg-background px-2 py-0.5 align-middle ${className}`
					: `flex w-full items-center gap-2 rounded-sm border border-border bg-muted/50 px-3 py-2.5 ${className}`
			}
		>
			<code
				translate="no"
				className={
					inline
						? 'font-[family-name:var(--font-code)] text-[12px] font-normal leading-none text-foreground md:text-[13px]'
						: 'min-w-0 flex-1 truncate text-left font-[family-name:var(--font-code)] text-[13px] text-foreground md:text-sm'
				}
			>
				{code}
			</code>
			<button
				type="button"
				onClick={() => {
					void copy();
				}}
				className={
					inline
						? 'inline-flex shrink-0 items-center justify-center rounded-sm p-0.5 text-foreground/40 transition-colors hover:text-foreground'
						: 'inline-flex shrink-0 items-center justify-center rounded-sm p-1.5 text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground'
				}
				aria-label={copied ? 'Copied' : `Copy ${code}`}
			>
				{copied ? (
					<Check
						className={`${iconClass} text-primary`}
						weight="bold"
						aria-hidden
					/>
				) : (
					<Copy className={iconClass} aria-hidden />
				)}
			</button>
		</span>
	);
}
