'use client';

import { ArrowRight } from '@phosphor-icons/react';
import { useEffect, useId, useRef, useState } from 'react';

import { useFlap } from '@/components/site/flap';
import type { TryStep } from '@/lib/try-plan';

const ROWS = 5;
const COLS = { app: 12, call: 24, status: 9 } as const;

type Mode = 'cautious' | 'strict';

/** Example runs the board plays until someone types their own. */
const EXAMPLES: { prompt: string; steps: TryStep[] }[] = [
	{
		prompt: 'Chase unpaid invoices in Stripe and post a summary in Slack',
		steps: [
			step('stripe', 'Stripe', 'invoices.list', 'read'),
			step('slack', 'Slack', 'messages.post', 'write'),
		],
	},
	{
		prompt: 'Refund the duplicate charge in Stripe',
		steps: [
			step('stripe', 'Stripe', 'charges.list', 'read'),
			step('stripe', 'Stripe', 'refunds.create', 'destructive'),
		],
	},
	{
		prompt:
			'Find a time with Priya next week, send the invite and tell #design',
		steps: [
			step('googlecalendar', 'Calendar', 'calendar.getAvailability', 'read'),
			step('googlecalendar', 'Calendar', 'events.create', 'write'),
			step('slack', 'Slack', 'messages.post', 'write'),
		],
	},
	{
		prompt: 'Merge the approved pull requests on GitHub',
		steps: [step('github', 'GitHub', 'pullRequests.merge', 'destructive')],
	},
	{
		prompt: 'Add the new leads from Gmail to HubSpot',
		steps: [
			step('gmail', 'Gmail', 'messages.list', 'read'),
			step('hubspot', 'HubSpot', 'deals.create', 'write'),
		],
	},
];

function step(
	app: string,
	appName: string,
	op: string,
	risk: TryStep['risk'],
): TryStep {
	return { app, appName, op, risk, description: '' };
}

function statusOf(risk: TryStep['risk'], mode: Mode) {
	if (risk === 'destructive') return 'ASKS YOU';
	if (risk === 'write' && mode === 'strict') return 'ASKS YOU';
	return 'RUNS';
}

/** One board field: a fixed number of character cells that flap to their text. */
function Cells({
	text,
	width,
	still,
	stagger,
	tone,
}: {
	text: string;
	width: number;
	still: boolean;
	stagger: number;
	tone?: string;
}) {
	const shown = useFlap(text.slice(0, width), width, still, stagger);
	return (
		<span className="ht-cells" data-tone={tone}>
			{Array.from(shown).map((ch, i) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: fixed character cells
				<span key={i} className="ht-cell">
					{ch === ' ' ? ' ' : ch}
				</span>
			))}
		</span>
	);
}

function Row({
	step,
	mode,
	still,
	index,
}: {
	step?: TryStep;
	mode: Mode;
	still: boolean;
	index: number;
}) {
	const status = step ? statusOf(step.risk, mode) : '';
	const stagger = 28 + index * 4;
	return (
		<li className="ht-row" data-empty={step ? undefined : true}>
			<Cells
				text={step ? step.appName.toUpperCase() : ''}
				width={COLS.app}
				still={still}
				stagger={stagger}
			/>
			<Cells
				text={step ? step.op : ''}
				width={COLS.call}
				still={still}
				stagger={stagger}
			/>
			<Cells
				text={status}
				width={COLS.status}
				still={still}
				stagger={stagger}
				tone={status === 'ASKS YOU' ? 'ask' : status ? 'go' : undefined}
			/>
		</li>
	);
}

/**
 * The landing hero's board: "What should your agent do?" Type a job and the
 * board flaps to the Corsair calls it would take (real operation names from
 * the catalog) and whether each runs or asks you first. Until then it plays
 * examples.
 */
export function HeroTry() {
	const inputId = useId();
	const [value, setValue] = useState('');
	const [placeholder, setPlaceholder] = useState(EXAMPLES[0].prompt);
	const [steps, setSteps] = useState<TryStep[]>(EXAMPLES[0].steps);
	const [mode, setMode] = useState<Mode>('cautious');
	const [state, setState] = useState<'examples' | 'working' | 'yours' | 'none'>(
		'examples',
	);
	const [still, setStill] = useState(true);
	const touched = useRef(false);

	// Play the examples until the visitor types.
	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		setStill(false);
		let i = 0;
		const timer = window.setInterval(() => {
			if (touched.current) return;
			i = (i + 1) % EXAMPLES.length;
			setPlaceholder(EXAMPLES[i].prompt);
			setSteps(EXAMPLES[i].steps);
		}, 5200);
		return () => window.clearInterval(timer);
	}, []);

	const run = async (text: string) => {
		touched.current = true;
		if (!text.trim()) return;
		setState('working');
		try {
			const res = await fetch('/api/try', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({ text }),
			});
			const data = (await res.json()) as { steps: TryStep[] };
			setSteps(data.steps);
			setState(data.steps.length ? 'yours' : 'none');
		} catch {
			setState('none');
			setSteps([]);
		}
	};

	const asks = steps.filter((s) => statusOf(s.risk, mode) === 'ASKS YOU');

	return (
		<div className="ht">
			<form
				className="ht-ask"
				onSubmit={(event) => {
					event.preventDefault();
					void run(value);
				}}
			>
				<label htmlFor={inputId} className="ht-ask-label">
					What should your agent do?
				</label>
				<div className="ht-ask-row">
					<input
						id={inputId}
						value={value}
						onChange={(event) => {
							touched.current = true;
							setValue(event.target.value);
						}}
						placeholder={placeholder}
						autoComplete="off"
						spellCheck={false}
					/>
					<button type="submit" disabled={state === 'working'}>
						Show the calls
						<ArrowRight size={16} weight="bold" aria-hidden />
					</button>
				</div>
			</form>

			<div className="ht-board" aria-live="polite">
				<div className="ht-head" aria-hidden>
					<span style={{ width: `calc(${COLS.app} * var(--cell))` }}>App</span>
					<span style={{ width: `calc(${COLS.call} * var(--cell))` }}>
						Corsair call
					</span>
					<span>Status</span>
				</div>
				<ol className="ht-rows">
					{Array.from({ length: ROWS }, (_, i) => (
						<Row
							// biome-ignore lint/suspicious/noArrayIndexKey: fixed board rows
							key={i}
							index={i}
							step={steps[i]}
							mode={mode}
							still={still}
						/>
					))}
				</ol>
				<p className="sr-only">
					{steps
						.map((s) => `${s.appName} ${s.op}: ${statusOf(s.risk, mode)}`)
						.join('. ')}
				</p>
				<div className="ht-foot">
					<div className="ht-mode" role="radiogroup" aria-label="Approval mode">
						{(['cautious', 'strict'] as const).map((m) => (
							<button
								key={m}
								type="button"
								role="radio"
								aria-checked={mode === m}
								onClick={() => setMode(m)}
							>
								{m === 'cautious' ? 'Cautious' : 'Strict'}
							</button>
						))}
					</div>
					<p className="ht-note">
						{state === 'none'
							? 'Name an app, like Gmail, Slack, Stripe or GitHub.'
							: asks.length
								? asks.length === steps.length
									? `${asks.length === 1 ? 'This step waits' : `All ${asks.length} steps wait`} for your OK.`
									: `${asks.length === 1 ? 'One step waits' : `${asks.length} steps wait`} for your OK. The rest run.`
								: mode === 'cautious'
									? 'Cautious, the default: reads and writes run, destructive calls ask you first.'
									: 'Strict: every write asks you first.'}
					</p>
				</div>
			</div>
		</div>
	);
}
