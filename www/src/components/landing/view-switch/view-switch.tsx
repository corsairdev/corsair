'use client';

import { Check, Copy } from '@phosphor-icons/react';
import type { ReactNode } from 'react';
import { Fragment, useCallback, useEffect, useState } from 'react';

import { cn } from '@/lib/utils';

type View = 'human' | 'machine';

const HASH = '#machine';

function Toggle({
	view,
	onChange,
	className,
}: {
	view: View;
	onChange: (view: View) => void;
	className?: string;
}) {
	return (
		<div
			role="group"
			aria-label="Show this page for"
			className={cn(
				'inline-flex rounded-full border border-foreground/10 bg-card p-0.5 font-[family-name:var(--font-code)] text-[12px]',
				className,
			)}
		>
			{(['human', 'machine'] as const).map((option) => (
				<button
					key={option}
					type="button"
					aria-pressed={view === option}
					onClick={() => onChange(option)}
					className={cn(
						'rounded-full px-3 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
						view === option
							? 'bg-primary/10 text-primary/85'
							: 'text-muted-foreground hover:text-foreground',
					)}
				>
					{option}
				</button>
			))}
		</div>
	);
}

function MachineView({
	markdown,
	onChange,
}: {
	markdown: string;
	onChange: (view: View) => void;
}) {
	const [copied, setCopied] = useState(false);
	const copy = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(markdown);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2000);
		} catch {
			setCopied(false);
		}
	}, [markdown]);

	return (
		<main className="mx-auto max-w-3xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<Toggle view="machine" onChange={onChange} />
				<div className="flex items-center gap-4 text-[13px]">
					<a
						href="/index.md"
						className="font-medium text-primary no-underline hover:underline"
					>
						index.md
					</a>
					<a
						href="/skill.md"
						className="font-medium text-primary no-underline hover:underline"
					>
						skill.md
					</a>
					<a
						href="/auth.md"
						className="font-medium text-primary no-underline hover:underline"
					>
						auth.md
					</a>
					<button
						type="button"
						onClick={() => {
							void copy();
						}}
						className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-primary"
					>
						{copied ? (
							<Check size={14} weight="bold" aria-hidden />
						) : (
							<Copy size={14} aria-hidden />
						)}
						{copied ? 'Copied' : 'Copy'}
					</button>
				</div>
			</div>
			<pre
				translate="no"
				className="mt-4 overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-foreground/10 bg-card p-5 font-[family-name:var(--font-code)] text-[13px] leading-relaxed text-foreground sm:p-6"
			>
				{markdown}
			</pre>
		</main>
	);
}

/**
 * The homepage for people, or the same page as markdown for agents
 * (okibi.ai's human/machine switch). `#machine` opens the markdown view.
 */
export function ViewSwitch({
	children,
	footer,
	markdown,
}: {
	children: ReactNode;
	/** Shown in both views, above the switch. */
	footer: ReactNode;
	markdown: string;
}) {
	const [view, setView] = useState<View>('human');

	useEffect(() => {
		const sync = () =>
			setView(window.location.hash === HASH ? 'machine' : 'human');
		sync();
		window.addEventListener('hashchange', sync);
		return () => window.removeEventListener('hashchange', sync);
	}, []);

	const change = useCallback((next: View) => {
		setView(next);
		const url = `${window.location.pathname}${window.location.search}${next === 'machine' ? HASH : ''}`;
		window.history.replaceState(null, '', url);
		window.scrollTo({ top: 0 });
	}, []);

	return (
		<>
			{/* Keyed: children and footer are server elements, which reach this client component without React's key check done. */}
			{view === 'machine' ? (
				<MachineView key="machine" markdown={markdown} onChange={change} />
			) : (
				<Fragment key="human">{children}</Fragment>
			)}
			<Fragment key="footer">{footer}</Fragment>
			<div className="flex justify-center pb-8">
				<Toggle view={view} onChange={change} />
			</div>
		</>
	);
}
