'use client';

import { Check, Copy, Warning } from '@phosphor-icons/react';
import { useCallback, useEffect, useRef, useState } from 'react';

type CopyState = 'idle' | 'copied' | 'failed';

/** Copies `text`; reports copied or failed for 1.6 s, one reset timer per control. */
function useCopy(text: string) {
	const [state, setState] = useState<CopyState>('idle');
	const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
	useEffect(
		() => () => {
			if (timer.current) clearTimeout(timer.current);
		},
		[],
	);
	const copy = useCallback(async () => {
		let next: CopyState = 'copied';
		try {
			await navigator.clipboard.writeText(text);
		} catch {
			next = 'failed';
		}
		setState(next);
		if (timer.current) clearTimeout(timer.current);
		timer.current = setTimeout(
			() => setState('idle'),
			next === 'failed' ? 3200 : 1600,
		);
	}, [text]);
	return { state, copy };
}

const STATUS_TEXT: Record<CopyState, string> = {
	idle: '',
	copied: 'Copied',
	failed: 'Couldn’t copy; select the text instead',
};

/** A small "Copy" control for a block of text (boilerplate, badge snippets). */
export function CopyButton({ text, label }: { text: string; label: string }) {
	const { state, copy } = useCopy(text);
	return (
		<span className="inline-flex items-center gap-2">
			{state === 'failed' ? (
				<span className="text-xs text-muted-foreground">
					{STATUS_TEXT.failed}
				</span>
			) : null}
			<button
				type="button"
				onClick={() => {
					void copy();
				}}
				className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
				aria-label={`Copy ${label}`}
			>
				{state === 'copied' ? (
					<Check className="size-3.5 text-success" weight="bold" aria-hidden />
				) : state === 'failed' ? (
					<Warning className="size-3.5" aria-hidden />
				) : (
					<Copy className="size-3.5" aria-hidden />
				)}
				{state === 'copied' ? 'Copied' : 'Copy'}
			</button>
			<span role="status" className="sr-only">
				{state === 'idle' ? '' : `${STATUS_TEXT[state]}: ${label}`}
			</span>
		</span>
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
	const announce =
		l.state !== 'idle'
			? `${STATUS_TEXT[l.state]}: ${name} light, ${light}`
			: d.state !== 'idle'
				? `${STATUS_TEXT[d.state]}: ${name} Night concrete, ${dark}`
				: '';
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
					<SwatchTag value={light} state={l.state} ground={light} />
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
					<SwatchTag value={dark} state={d.state} ground={dark} />
				</button>
			</div>
			<div className="flex flex-1 flex-col gap-1 border-t border-border p-3">
				<div className="flex items-baseline justify-between gap-2">
					<span className="text-sm font-medium text-foreground">{name}</span>
					<code translate="no" className="text-[11px] text-muted-foreground">
						{token}
					</code>
				</div>
				<p className="text-[13px] leading-snug text-muted-foreground">{role}</p>
			</div>
			<span role="status" className="sr-only">
				{announce}
			</span>
		</div>
	);
}

function SwatchTag({
	value,
	state,
	ground,
}: {
	value: string;
	state: CopyState;
	ground: string;
}) {
	return (
		<span
			className="absolute bottom-1.5 left-2 font-mono text-[11px] uppercase"
			style={{ color: labelColor(ground) }}
		>
			{state === 'copied' ? 'Copied' : state === 'failed' ? 'Failed' : value}
		</span>
	);
}

const LABEL_INK = '#16181b';
const LABEL_FLAP = '#f2eee3';

/** Ink or Flap White, whichever has the higher WCAG contrast on `ground`. */
function labelColor(ground: string) {
	const g = luminance(ground);
	const vsInk = contrast(g, luminance(LABEL_INK));
	const vsFlap = contrast(g, luminance(LABEL_FLAP));
	return vsInk >= vsFlap ? LABEL_INK : LABEL_FLAP;
}

function luminance(hex: string) {
	const n = Number.parseInt(hex.slice(1), 16);
	const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
		const s = c / 255;
		return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
	}) as [number, number, number];
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: number, b: number) {
	const [hi, lo] = a > b ? [a, b] : [b, a];
	return (hi + 0.05) / (lo + 0.05);
}
