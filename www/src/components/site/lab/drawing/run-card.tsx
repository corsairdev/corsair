'use client';

import { useEffect, useRef, useState } from 'react';

const STEPS = [
	{
		app: 'stripe',
		op: 'invoices.list',
		said: '3 unpaid, past due',
		state: 'ran',
	},
	{ app: 'gmail', op: 'messages.send', said: '3 reminders sent', state: 'ran' },
	{
		app: 'slack',
		op: 'messages.post',
		said: 'Posted to #finance',
		state: 'ran',
	},
	{
		app: 'stripe',
		op: 'refunds.create',
		said: '$1,200 to Acme Ltd',
		state: 'ask',
	},
] as const;

/**
 * The product, plainly: one request, the calls Corsair made for it, and the
 * one that waits for you. Rows arrive one by one when the card comes into view.
 */
export function RunCard() {
	const ref = useRef<HTMLDivElement>(null);
	const [shown, setShown] = useState(0);
	const [approved, setApproved] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setShown(STEPS.length);
			return;
		}
		let timer = 0;
		const io = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			io.disconnect();
			let n = 0;
			const next = () => {
				n += 1;
				setShown(n);
				if (n < STEPS.length) timer = window.setTimeout(next, 650);
			};
			timer = window.setTimeout(next, 500);
		});
		io.observe(el);
		return () => {
			io.disconnect();
			window.clearTimeout(timer);
		};
	}, []);

	return (
		<div
			ref={ref}
			className="dw-card"
			aria-label="An agent run through Corsair"
		>
			<div className="dw-card-ask">
				<span className="dw-card-who">You, in Claude</span>
				<p>Chase the unpaid invoices in Stripe and tell #finance.</p>
			</div>
			<ol className="dw-card-calls">
				{STEPS.map((s, i) => {
					const state = s.state === 'ask' && approved ? 'ran' : s.state;
					return (
						<li
							key={s.op + s.app}
							data-on={i < shown || undefined}
							data-state={state}
						>
							<code>
								<span>{s.app}</span> {s.op}
							</code>
							<span className="dw-card-said">{s.said}</span>
							{state === 'ask' ? (
								<button type="button" onClick={() => setApproved(true)}>
									Approve
								</button>
							) : (
								<span className="dw-card-ran">Ran</span>
							)}
						</li>
					);
				})}
			</ol>
			<p className="dw-card-foot">
				{approved
					? 'Refund sent. Corsair held the Stripe key; Claude never saw it.'
					: 'Reads and writes run. The refund waits for your OK.'}
			</p>
		</div>
	);
}
