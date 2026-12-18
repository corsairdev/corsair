'use client';

import { useEffect, useState } from 'react';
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

export function Barrier({ state }: { state: string }) {
	return (
		<svg className="as-draft" viewBox="-100 -120 200 164" aria-hidden="true">
			<path
				d="M-98 16H98M-98 23H98M-94 -5H94M-64 -113V40M64 -113V40M0 -114V40"
				opacity=".5"
				strokeDasharray="8 4 1 4"
			/>
			<path d="M-78 -100H78M-68 -96l8 -8M60 -96l8 -8M-96 19H96" />
			{[-64, 64].map((x) => (
				<g key={x} transform={`translate(${x} 0)`}>
					<path
						d="M-11 16V-39L-6 -46H6L11 -39V16ZM-11 -39H11M-11 -32H11M-11 10H11M-15 16H15V19H-15Z"
						fill="var(--background)"
						strokeWidth="1.6"
					/>
					<path d="M-6 -19H6V2H-6ZM-3 -19V2M0 -19V2M3 -19V2" />
					<circle cy="-26" r="3" fill="currentColor" />
				</g>
			))}
			<path
				d="M-64 -86A60 60 0 0 1 -4 -26M64 -86A60 60 0 0 0 4 -26"
				strokeDasharray="3 3"
			/>
			{[-1, 1].map((dir) => (
				<g key={dir} transform={`translate(${-dir * 64} -26) scale(${dir} 1)`}>
					<g
						className="as-arm"
						style={{
							transform: `rotate(${state === 'Runs' ? -82 : state === 'Ask first' ? -34 : 0}deg)`,
						}}
					>
						<path
							d="M0 -4H60V4H0Z"
							fill="var(--background)"
							strokeWidth="1.6"
						/>
						<path
							d="M10 3L14 -3M22 3L26 -3M34 3L38 -3M46 3L50 -3"
							strokeWidth="5"
						/>
						<circle r="5" fill="var(--background)" strokeWidth="2" />
						<circle r="2" fill="currentColor" />
					</g>
				</g>
			))}
		</svg>
	);
}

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
