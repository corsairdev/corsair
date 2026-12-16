'use client';

import { useEffect, useRef, useState } from 'react';

import { integrationIconUrl } from '@/lib/integrations-catalog';

const CALLS = [
	{
		app: 'stripe',
		op: 'invoices.list',
		said: '3 unpaid, past due',
		ask: false,
	},
	{ app: 'gmail', op: 'messages.send', said: '3 reminders sent', ask: false },
	{ app: 'slack', op: 'messages.post', said: 'Posted in #finance', ask: false },
	{
		app: 'stripe',
		op: 'refunds.create',
		said: 'Acme paid twice: refund $1,200',
		ask: true,
	},
] as const;

/**
 * The product, plainly: one request in Claude and the calls Corsair ran for it.
 * Calls arrive one by one; the refund waits for a person.
 */
export function RunCard() {
	const ref = useRef<HTMLDivElement>(null);
	const [shown, setShown] = useState(0);
	const [approved, setApproved] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setShown(CALLS.length);
			return;
		}
		let timer = 0;
		const io = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				io.disconnect();
				let n = 0;
				const next = () => {
					n += 1;
					setShown(n);
					if (n < CALLS.length) timer = window.setTimeout(next, 720);
				};
				timer = window.setTimeout(next, 700);
			},
			{ threshold: 0.3 },
		);
		io.observe(el);
		return () => {
			io.disconnect();
			window.clearTimeout(timer);
		};
	}, []);

	const done = shown >= CALLS.length;
	const status = !done
		? 'Running'
		: approved
			? '4 calls ran'
			: '3 ran · 1 waits for you';

	return (
		<div
			ref={ref}
			className="rs-card"
			aria-label="A request in Claude, run through Corsair"
		>
			<div className="rs-card-bar">
				<span>Claude</span>
				<span className="rs-card-via">
					via <code>mcp.corsair.dev/mcp</code>
				</span>
			</div>
			<p className="rs-card-ask">
				Chase the unpaid invoices in Stripe and tell #finance.
			</p>
			<ol className="rs-card-calls">
				{CALLS.map((c, i) => {
					const waiting = c.ask && !approved;
					return (
						<li
							key={c.app + c.op}
							data-on={i < shown || undefined}
							data-wait={waiting || undefined}
						>
							<img
								src={`${integrationIconUrl(c.app)}&theme=dark`}
								alt=""
								width={16}
								height={16}
							/>
							<code>
								<span>{c.app}</span> {c.op}
							</code>
							<span className="rs-card-said">{c.said}</span>
							{waiting ? (
								<button type="button" onClick={() => setApproved(true)}>
									Approve
								</button>
							) : (
								<span className="rs-card-ran">Ran</span>
							)}
						</li>
					);
				})}
			</ol>
			<div className="rs-card-foot">
				<span>
					{approved
						? 'Refund sent. Corsair held the Stripe key; Claude never saw it.'
						: 'Reads and writes run. Anything it can’t undo waits for your OK.'}
				</span>
				<span className="rs-card-status" aria-live="polite">
					{status}
				</span>
			</div>
		</div>
	);
}
