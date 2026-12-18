'use client';

import { useEffect, useState } from 'react';
import { Checkpoint } from './drawings/checkpoint';
import './drawings/print.css';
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
		note: 'Only reads run. Writes and destructive calls are blocked.',
		actions: ['Runs', 'Blocked', 'Blocked'],
	},
	{
		name: 'Cautious',
		note: 'Reads and writes run. Destructive calls need approval.',
		actions: ['Runs', 'Runs', 'Ask first'],
	},
	{
		name: 'Strict',
		note: 'Reads run. Writes need approval. Destructive calls are blocked.',
		actions: ['Runs', 'Ask first', 'Blocked'],
	},
	{
		name: 'Open',
		note: 'New links start Open and run actions without asking.',
		actions: ['Runs', 'Runs', 'Runs'],
	},
];

export function Approvals({ hero = false }: { hero?: boolean }) {
	const [mode, setMode] = useState(modes[hero ? 3 : 1]);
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
				{!hero && (
					<p className="as-review">
						New links start Open. When Corsair asks, review the app, action and
						exact arguments. Approval covers one call, once.
					</p>
				)}
			</div>
			<OnView className="ad-access">
				<Checkpoint states={mode.actions} />
			</OnView>
		</div>
	);
}
