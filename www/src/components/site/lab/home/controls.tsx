'use client';

import { useEffect, useState } from 'react';
import { Barrier } from './instruments';
import { OnView } from './on-view';

export function Copy({ text, label }: { text: string; label?: string }) {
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
			className={label ? 'as-copy' : 'as-field'}
			onClick={async () => {
				try {
					await navigator.clipboard.writeText(text);
					setState('copied');
				} catch {
					setState('manual');
				}
			}}
			aria-label={state === 'copied' ? 'Copied' : label || `Copy ${text}`}
			title={text}
		>
			{label ? (
				<span aria-live="polite">{state === 'copied' ? 'Copied' : label}</span>
			) : (
				<code>{text}</code>
			)}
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
		</button>
	);
}

const modes = [
	{
		name: 'Read',
		note: 'Reads only. Writes are refused.',
		actions: ['Runs', 'Blocked', 'Blocked'],
	},
	{
		name: 'Cautious',
		note: 'Writes go through. A destructive call needs approval.',
		actions: ['Runs', 'Runs', 'Ask first'],
	},
	{
		name: 'Strict',
		note: 'A write needs approval. Destructive calls are refused.',
		actions: ['Runs', 'Ask first', 'Blocked'],
	},
	{
		name: 'Open',
		note: 'New links start Open and run actions without asking.',
		actions: ['Runs', 'Runs', 'Runs'],
	},
];
const examples = ['List charges', 'Update issue', 'Issue refund'];

export function Approvals({ hero = false }: { hero?: boolean }) {
	const [mode, setMode] = useState(modes[3]);
	return (
		<div
			className={hero ? 'as-mode-preview' : 'as-width as-half as-slice'}
			id="modes"
		>
			<div>
				{!hero && <h2>You decide when your agent must ask.</h2>}
				<div
					className="as-options"
					role="group"
					aria-label="Preview approval modes"
				>
					{modes.map((m) => (
						<button
							type="button"
							key={m.name}
							aria-pressed={m.name === mode.name}
							onClick={() => setMode(m)}
						>
							{m.name}
						</button>
					))}
				</div>
				<p className="as-explanation" aria-live="polite">
					{mode.note}
				</p>
			</div>
			<div className="as-gates" aria-live="polite">
				{mode.actions.map((state, i) => (
					<div key={examples[i]}>
						<OnView className="as-sketch">
							<Barrier state={state} />
						</OnView>
						<strong>{examples[i]}</strong>
						<span data-status={state}>{state}</span>
					</div>
				))}
			</div>
		</div>
	);
}
