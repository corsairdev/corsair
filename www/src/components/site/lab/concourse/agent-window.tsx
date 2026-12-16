'use client';

import { useEffect, useRef, useState } from 'react';

import { Mark } from '@/components/site/brand';

import { AppMark } from './app-mark';

// The hero picture: an agent conversation where every tool call goes through
// Corsair. Calls arrive one after another; the destructive one (refunds.create)
// stops and waits for the person. Approve and Deny work.

const CALLS = [
	{
		app: 'stripe',
		op: 'invoices.list',
		detail: '3 open, past due',
		ms: '412ms',
	},
	{ app: 'gmail', op: 'messages.send', detail: '3 reminders sent', ms: '1.1s' },
	{
		app: 'stripe',
		op: 'charges.list',
		detail: 'INV-0042 paid twice',
		ms: '388ms',
	},
	{ app: 'slack', op: 'messages.post', detail: '#finance', ms: '296ms' },
	{
		app: 'stripe',
		op: 'refunds.create',
		detail: '$1,200.00 to Acme',
		ms: '502ms',
	},
] as const;

const LAST = CALLS.length - 1;
const FIRST_AT = 700;
const EVERY = 950;
const RUN_FOR = 520;

type Decision = 'open' | 'approved' | 'denied';

const RECENTS = [
	'Chase unpaid invoices',
	'Prep for the Acme renewal call',
	'PRs waiting on review',
	'Find a time for the offsite',
];

export function AgentWindow() {
	const ref = useRef<HTMLDivElement>(null);
	// shown: how many calls are on screen; done: how many of them finished running
	const [shown, setShown] = useState(0);
	const [done, setDone] = useState(0);
	const [decision, setDecision] = useState<Decision>('open');

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setShown(CALLS.length);
			setDone(LAST);
			return;
		}
		const timers: number[] = [];
		const play = () => {
			CALLS.forEach((_, i) => {
				timers.push(
					window.setTimeout(() => setShown(i + 1), FIRST_AT + i * EVERY),
				);
				if (i < LAST) {
					timers.push(
						window.setTimeout(
							() => setDone(i + 1),
							FIRST_AT + i * EVERY + RUN_FOR,
						),
					);
				}
			});
		};
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry?.isIntersecting) {
					io.disconnect();
					play();
				}
			},
			{ threshold: 0.35 },
		);
		io.observe(el);
		return () => {
			io.disconnect();
			for (const t of timers) window.clearTimeout(t);
		};
	}, []);

	const waiting = shown === CALLS.length && done >= LAST;
	const finished = waiting && decision !== 'open';

	const statusOf = (i: number) => {
		if (i < done) return { tone: 'ok', text: 'Ran' } as const;
		if (i === LAST && waiting) {
			if (decision === 'approved') return { tone: 'ok', text: 'Ran' } as const;
			if (decision === 'denied')
				return { tone: 'off', text: 'Denied' } as const;
			return { tone: 'ask', text: 'Waiting for your OK' } as const;
		}
		return { tone: 'live', text: 'Running' } as const;
	};

	return (
		<div className="cc-win" ref={ref}>
			<div className="cc-win-bar">
				<span className="cc-win-dots" aria-hidden>
					<i />
					<i />
					<i />
				</span>
				<span className="cc-win-title">Chase unpaid invoices</span>
				<span className="cc-win-conn">
					<Mark className="cc-win-conn-mark" />
					Corsair connected
				</span>
			</div>

			<div className="cc-win-body">
				<aside className="cc-win-side" aria-hidden>
					<span className="cc-side-new">
						<svg viewBox="0 0 16 16">
							<path d="M8 3v10M3 8h10" />
						</svg>
						New chat
					</span>
					<span className="cc-side-head">Recents</span>
					{RECENTS.map((r, i) => (
						<span key={r} className="cc-side-item" data-active={i === 0}>
							{r}
						</span>
					))}
				</aside>

				<div className="cc-chat">
					<p className="cc-msg-user">
						Chase the unpaid invoices in Stripe and tell #finance.
					</p>
					<p className="cc-msg-agent">
						I’ll find the open invoices, send reminders, and post a summary to
						#finance.
					</p>

					<div className="cc-tool">
						<div className="cc-tool-head">
							<Mark className="cc-tool-mark" />
							<span className="cc-tool-name">Corsair</span>
							<code>run_script</code>
							<span className="cc-tool-count">
								{shown} of {CALLS.length} calls
							</span>
						</div>
						<ol className="cc-calls">
							{CALLS.map((c, i) => {
								const s = statusOf(i);
								const ask = i === LAST && waiting && decision === 'open';
								return (
									<li
										key={c.op}
										className="cc-call"
										data-on={i < shown}
										data-tone={s.tone}
									>
										<div className="cc-call-row">
											<AppMark id={c.app} />
											<code className="cc-call-op">
												<span className="cc-call-app">{c.app}</span> {c.op}
											</code>
											<span className="cc-call-detail">{c.detail}</span>
											<span className="cc-call-status">
												<i aria-hidden />
												{s.text}
											</span>
											<span className="cc-call-ms">
												{s.tone === 'ok' ? c.ms : ''}
											</span>
										</div>
										{ask && (
											<div className="cc-ask">
												<p>
													Refund <strong>$1,200.00</strong> to Acme Ltd, the
													second charge for{' '}
													<span className="cc-nw">INV-0042</span>.
													<span className="cc-ask-note">
														Refunds can’t be undone, so Cautious mode asks
														first.
													</span>
												</p>
												<div className="cc-ask-actions">
													<button
														type="button"
														className="cc-ask-ok"
														onClick={() => setDecision('approved')}
													>
														Approve
													</button>
													<button
														type="button"
														className="cc-ask-no"
														onClick={() => setDecision('denied')}
													>
														Deny
													</button>
												</div>
											</div>
										)}
									</li>
								);
							})}
						</ol>
					</div>

					<p className="cc-msg-agent cc-msg-end" data-on={waiting}>
						{decision === 'approved'
							? 'Done. Reminders went to 3 customers, #finance has the list, and Acme’s second charge is refunded.'
							: decision === 'denied'
								? 'Left the refund alone. Reminders went to 3 customers and #finance has the list.'
								: 'Reminders went to 3 customers and #finance has the list. Acme paid INV-0042 twice, so the refund is waiting for your OK.'}
					</p>
					{finished && (
						<button
							type="button"
							className="cc-replay"
							onClick={() => setDecision('open')}
						>
							Show the approval again
						</button>
					)}

					<div className="cc-composer" aria-hidden>
						<span>Reply…</span>
						<span className="cc-composer-send">
							<svg viewBox="0 0 16 16">
								<path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
							</svg>
						</span>
					</div>
				</div>
			</div>
		</div>
	);
}
