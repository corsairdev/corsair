'use client';

import { useEffect, useRef, useState } from 'react';

import { integrationIconUrl } from '@/lib/integrations-catalog';

import { RevisionCloud } from './revision-cloud';

const STEPS = [
	{
		app: 'stripe',
		name: 'Stripe',
		op: 'invoices.list',
		said: '3 unpaid, past due',
		ask: false,
	},
	{
		app: 'gmail',
		name: 'Gmail',
		op: 'messages.send',
		said: '3 reminders sent',
		ask: false,
	},
	{
		app: 'slack',
		name: 'Slack',
		op: 'messages.post',
		said: 'Posted to #finance',
		ask: false,
	},
	{
		app: 'stripe',
		name: 'Stripe',
		op: 'refunds.create',
		said: '$1,200 to Acme Ltd',
		ask: true,
	},
] as const;

/**
 * Detail 1: one request, the calls Corsair made for it, and the one that waits
 * for you, marked in red pen. Calls arrive one by one when the detail is seen.
 */
export function RunDetail() {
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
				if (n < STEPS.length) timer = window.setTimeout(next, 620);
			};
			timer = window.setTimeout(next, 600);
		});
		io.observe(el);
		return () => {
			io.disconnect();
			window.clearTimeout(timer);
		};
	}, []);

	return (
		<div ref={ref} className="bp-detail" aria-label="A request through Corsair">
			<p className="bp-detail-title">
				<span className="bp-callout-dot">1</span>
				<span>Detail · one request</span>
				<span className="bp-detail-scale">Scale 1 : 1 request</span>
			</p>
			<p className="bp-detail-ask">
				<span>Asked in Claude</span>
				Chase the unpaid invoices in Stripe and tell #finance.
			</p>
			<ol className="bp-detail-calls">
				{STEPS.map((s, i) => {
					const row = (
						<>
							<span className="bp-detail-tag" aria-hidden>
								<img
									src={integrationIconUrl(s.app)}
									alt=""
									width={16}
									height={16}
								/>
							</span>
							<span className="bp-detail-op">
								<span className="bp-detail-app">{s.name}</span>
								<code>{s.op}</code>
							</span>
							<span className="bp-detail-said">{s.said}</span>
							{s.ask && !approved ? (
								<button type="button" onClick={() => setApproved(true)}>
									Approve
								</button>
							) : (
								<span className="bp-detail-ran">Ran</span>
							)}
						</>
					);
					return (
						<li key={s.app + s.op} data-on={i < shown || undefined}>
							{s.ask && !approved ? (
								<RevisionCloud label="Waits for your OK">
									<span className="bp-detail-row">{row}</span>
								</RevisionCloud>
							) : (
								<span className="bp-detail-row">{row}</span>
							)}
						</li>
					);
				})}
			</ol>
			<p className="bp-detail-foot">
				<span className="bp-detail-count">
					{approved
						? '4 ran'
						: `${Math.min(shown, 3)} ran · ${shown > 3 ? 1 : 0} waits for you`}
				</span>
				{approved
					? 'Refund sent. Corsair held the Stripe key; Claude never saw it.'
					: 'Reads and writes run on their own. A refund can’t be undone, so it waits.'}
			</p>
		</div>
	);
}
