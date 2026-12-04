'use client';

import { useEffect, useState } from 'react';

// The /hub page's slower sections: one idea at a time, each with room and a picture of its own.

/* The other 20%: an accordion on the left, the chore it names playing out on the right.
   It steps through on its own until the visitor picks one. */
const CHORES = [
	{
		title: 'Token refresh',
		body: 'Access tokens expire mid-task. Corsair refreshes them before they do, for every user.',
		log: [
			['11:58:02', 'gmail · acme-co', 'token expires in 2m', 'warn'],
			['11:58:02', 'gmail · acme-co', 'refreshed', 'ok'],
			['11:58:03', 'gmail.messages.list', '200', 'ok'],
		],
	},
	{
		title: 'Webhook signatures',
		body: 'Every inbound event is verified before it reaches your code, and routed to the right user.',
		log: [
			['09:14:40', 'POST /webhooks/slack', 'received', 'off'],
			['09:14:40', 'x-slack-signature', 'verified', 'ok'],
			['09:14:40', '→ tenant globex', 'delivered', 'ok'],
		],
	},
	{
		title: 'API changes',
		body: 'Providers deprecate routes and rename fields. The typed actions you call stay the same.',
		log: [
			['v1', 'linear.issues.list', 'deprecated', 'warn'],
			['v2', 'linear.issues.list', 'migrated', 'ok'],
			['you', 'no code change', '', 'ok'],
		],
	},
	{
		title: 'Rate limits',
		body: 'Calls back off and retry, and repeat reads come from the cache instead of the API.',
		log: [
			['14:02:11', 'hubspot.contacts.list', '429', 'warn'],
			['14:02:13', 'retry after 2s', '200', 'ok'],
			['14:02:20', 'hubspot.contacts.list', 'cache', 'ok'],
		],
	},
	{
		title: 'Tenant isolation',
		body: "Each user's credentials and data are kept apart, so one tenant's call can't reach another's.",
		log: [
			['acme-co', 'gmail · drive · slack', 'own keys', 'ok'],
			['globex', 'gmail · linear', 'own keys', 'ok'],
			['acme-co → globex', 'read', 'denied', 'warn'],
		],
	},
] as const;

export function OtherTwenty() {
	const [open, setOpen] = useState(0);
	const [picked, setPicked] = useState(false);
	useEffect(() => {
		if (picked) return;
		const id = window.setInterval(
			() => setOpen((i) => (i + 1) % CHORES.length),
			5000,
		);
		return () => window.clearInterval(id);
	}, [picked]);
	const c = CHORES[open]!;

	return (
		<div className="twenty">
			<ul className="acc">
				{CHORES.map((ch, i) => (
					<li key={ch.title} className={i === open ? 'open' : undefined}>
						<button
							type="button"
							aria-expanded={i === open}
							onClick={() => {
								setOpen(i);
								setPicked(true);
							}}
						>
							<span className="acc-n">{String(i + 1).padStart(2, '0')}</span>
							{ch.title}
						</button>
						{i === open && <p>{ch.body}</p>}
					</li>
				))}
			</ul>
			<div className="twenty-stage">
				<div className="log" key={open}>
					<div className="screen-bar">
						<i className="r" />
						<i className="a" />
						<i className="b" />
						<span>hub · {c.title.toLowerCase()}</span>
					</div>
					<ul>
						{c.log.map(([when, what, result, tone], i) => (
							<li key={i} style={{ animationDelay: `${i * 450}ms` }}>
								<span>{when}</span>
								<b>{what}</b>
								<em className={tone}>{result}</em>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}

/* Feature rows: text on one side, its picture on the other, alternating. */
export function McpVisual() {
	const rows = [
		{ u: 'acme-co', apps: ['sq r', 'ci a', 'tri b'] },
		{ u: 'globex', apps: ['sq r', 'tri b'] },
		{ u: 'initech', apps: ['ci a', 'ci k', 'sq b', 'sq k'] },
	];
	return (
		<div className="pane">
			{rows.map((r) => (
				<div className="mcp-row" key={r.u}>
					<code>
						mcp.acme.com/<b>{r.u}</b>
					</code>
					<span className="glyphs">
						{r.apps.map((a) => (
							<span key={a} className={`app sm ${a}`} />
						))}
					</span>
				</div>
			))}
		</div>
	);
}

export function KeysVisual() {
	return (
		<div className="pane keys">
			<div className="keys-col">
				<span className="s-sign">Your agent sees</span>
				<code>gmail.messages.send(&#123; to, subject &#125;)</code>
				<code>→ &#123; id: &quot;msg_19a&quot; &#125;</code>
			</div>
			<div className="keys-col dim">
				<span className="s-sign">Your database holds</span>
				<code>access_token ••••••••••••</code>
				<code>refresh_token ••••••••</code>
				<code>encrypted with your key</code>
			</div>
		</div>
	);
}

export function CacheVisual() {
	return (
		<div className="pane cache">
			<div className="bar-row">
				<span>From cache</span>
				<i style={{ width: '4%' }} className="ok" />
				<code>12 ms</code>
			</div>
			<div className="bar-row">
				<span>From the API</span>
				<i style={{ width: '70%' }} />
				<code>840 ms</code>
			</div>
			<p>Synced 2s ago by webhook · per tenant</p>
		</div>
	);
}

export function ActivityVisual() {
	const rows = [
		['ok', 'acme-co', 'slack.chat.post', '120 ms'],
		['ok', 'globex', 'linear.issues.create', '310 ms'],
		['warn', 'initech', 'gmail · sign-in expired', 'link sent'],
		['ok', 'hooli', 'hubspot.deals.list', 'cache'],
	];
	return (
		<div className="pane">
			{rows.map(([tone, u, what, r], i) => (
				<div className="act-row" key={i}>
					<i className={`sq-${tone}`} />
					<span>{u}</span>
					<code>{what}</code>
					<em>{r}</em>
				</div>
			))}
		</div>
	);
}
