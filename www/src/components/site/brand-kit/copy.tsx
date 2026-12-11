'use client';

import { Check, Copy } from '@phosphor-icons/react';
import { useCallback, useState } from 'react';

function useCopy(text: string) {
	const [copied, setCopied] = useState(false);
	const copy = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(text);
			setCopied(true);
			setTimeout(() => setCopied(false), 1600);
		} catch {
			setCopied(false);
		}
	}, [text]);
	return { copied, copy };
}

/** A small "Copy" control for a block of text (boilerplate, badge snippets). */
export function CopyButton({ text, label }: { text: string; label: string }) {
	const { copied, copy } = useCopy(text);
	return (
		<button
			type="button"
			onClick={() => {
				void copy();
			}}
			className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
			aria-label={copied ? 'Copied' : `Copy ${label}`}
		>
			{copied ? (
				<Check className="size-3.5 text-success" weight="bold" aria-hidden />
			) : (
				<Copy className="size-3.5" aria-hidden />
			)}
			{copied ? 'Copied' : 'Copy'}
		</button>
	);
}

/** One palette color. Click to copy its hex; shows the light and Night concrete values. */
export function Swatch({
	name,
	token,
	role,
	light,
	dark,
}: {
	name: string;
	token: string;
	role: string;
	light: string;
	dark: string;
}) {
	const l = useCopy(light);
	const d = useCopy(dark);
	return (
		<div className="flex flex-col border border-border">
			<div className="grid h-20 grid-cols-2">
				<button
					type="button"
					onClick={() => {
						void l.copy();
					}}
					style={{ background: light }}
					className="relative text-left"
					aria-label={`Copy ${name} light, ${light}`}
				>
					<SwatchTag value={light} copied={l.copied} ground={light} />
				</button>
				<button
					type="button"
					onClick={() => {
						void d.copy();
					}}
					style={{ background: dark }}
					className="relative text-left"
					aria-label={`Copy ${name} Night concrete, ${dark}`}
				>
					<SwatchTag value={dark} copied={d.copied} ground={dark} />
				</button>
			</div>
			<div className="flex flex-1 flex-col gap-1 border-t border-border p-3">
				<div className="flex items-baseline justify-between gap-2">
					<span className="text-sm font-medium text-foreground">{name}</span>
					<code className="text-[11px] text-muted-foreground">{token}</code>
				</div>
				<p className="text-[13px] leading-snug text-muted-foreground">{role}</p>
			</div>
		</div>
	);
}

function SwatchTag({
	value,
	copied,
	ground,
}: {
	value: string;
	copied: boolean;
	ground: string;
}) {
	return (
		<span
			className="absolute bottom-1.5 left-2 font-mono text-[11px] uppercase"
			style={{ color: isLight(ground) ? '#16181b' : '#f2eee3' }}
		>
			{copied ? 'Copied' : value}
		</span>
	);
}

function isLight(hex: string) {
	const n = Number.parseInt(hex.slice(1), 16);
	const r = (n >> 16) & 255;
	const g = (n >> 8) & 255;
	const b = n & 255;
	return 0.2126 * r + 0.7152 * g + 0.0722 * b > 140;
}
