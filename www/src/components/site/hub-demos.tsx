'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

// The three interactive demos from corsair.dev ("Auth in chat", "Permissions for sensitive actions",
// "Triggers & workflows"), redrawn in the brand. A demo is a list of beats; it plays forward on timers
// and stops at a gate until the visitor clicks (Send, a link in the reply, or a sheet's button).

const reduceQuery = '(prefers-reduced-motion: reduce)';
function useReducedMotion() {
	return useSyncExternalStore(
		(cb) => {
			const m = window.matchMedia(reduceQuery);
			m.addEventListener('change', cb);
			return () => m.removeEventListener('change', cb);
		},
		() => window.matchMedia(reduceQuery).matches,
		() => false,
	);
}

const CHAR_MS = 14;

/** Reveals text a few characters at a time, then shows `after` (a link, say). */
function Stream({ text, after }: { text: string; after?: React.ReactNode }) {
	const reduced = useReducedMotion();
	const [n, setN] = useState(0);
	useEffect(() => {
		if (reduced) return;
		const id = window.setInterval(
			() => setN((v) => (v >= text.length ? v : v + 2)),
			CHAR_MS * 2,
		);
		return () => window.clearInterval(id);
	}, [reduced, text]);
	const done = reduced || n >= text.length;
	return (
		<>
			{done ? text : text.slice(0, n)}
			{done && after}
		</>
	);
}

type App = { name: string; shape: string };
type Beat =
	| { kind: 'user'; text: string }
	| { kind: 'typing'; delay: number }
	| {
			kind: 'agent';
			text: string;
			delay: number;
			link?: string;
			tail?: string;
			gate?: boolean;
	  }
	| { kind: 'tool'; apps: App[]; text: string; delay: number }
	| { kind: 'ok'; text: string; delay: number; alt?: string };

function waitFor(beats: Beat[], i: number) {
	const b = beats[i]!;
	const prev = beats[i - 1];
	const streaming =
		prev && prev.kind === 'agent' ? prev.text.length * CHAR_MS : 0;
	return ('delay' in b ? b.delay : 0) + streaming;
}

function useDemo(beats: Beat[]) {
	const [n, setN] = useState(0); // beats shown
	const [sheet, setSheet] = useState(false);
	const [alt, setAlt] = useState(false); // the visitor took the other branch (Deny)
	const last = beats[n - 1];
	const gated = last && last.kind === 'agent' && last.gate;

	useEffect(() => {
		if (n === 0 || n >= beats.length || gated) return;
		const id = window.setTimeout(() => setN(n + 1), waitFor(beats, n));
		return () => window.clearTimeout(id);
	}, [n, beats, gated]);

	return {
		n,
		sheet,
		alt,
		done: n >= beats.length,
		send: () => setN(1),
		openSheet: () => setSheet(true),
		closeSheet: () => setSheet(false),
		pass: (branch = false) => {
			setSheet(false);
			setAlt(branch);
			setN((v) => v + 1);
		},
		reset: () => {
			setSheet(false);
			setAlt(false);
			setN(0);
		},
	};
}

function Glyphs({ apps }: { apps: App[] }) {
	return (
		<span className="glyphs">
			{apps.map((a) => (
				<span key={a.name} className={`app xs ${a.shape}`} title={a.name} />
			))}
		</span>
	);
}

function Chat({
	title,
	apps,
	beats,
	demo,
	sheetTitle,
	sheet,
}: {
	title: string;
	apps: App[];
	beats: Beat[];
	demo: ReturnType<typeof useDemo>;
	sheetTitle: string;
	sheet: React.ReactNode;
}) {
	const scroller = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const el = scroller.current;
		if (!el) return;
		const keep = () => (el.scrollTop = el.scrollHeight);
		keep();
		const obs = new MutationObserver(keep); // streaming text grows the log between beats
		obs.observe(el, { childList: true, subtree: true, characterData: true });
		return () => obs.disconnect();
	}, []);
	const prompt = beats[0]!.kind === 'user' ? beats[0]!.text : '';

	return (
		<div className="chat">
			<div className="screen-bar">
				<i className="r" />
				<i className="a" />
				<i className="b" />
				<span>{title}</span>
			</div>
			<div className="chat-log" ref={scroller} aria-live="polite">
				{demo.n === 0 && <p className="chat-empty">Press Send to try it.</p>}
				{beats.slice(0, demo.n).map((b, i) => {
					const isLast = i === demo.n - 1;
					switch (b.kind) {
						case 'user':
							return (
								<div key={i} className="msg user">
									{b.text}
								</div>
							);
						case 'typing':
							return isLast ? (
								<div key={i} className="msg typing" aria-label="Thinking">
									<i />
									<i />
									<i />
								</div>
							) : null;
						case 'agent':
							return (
								<div key={i} className="msg agent">
									<Stream
										text={b.text}
										after={
											b.link ? (
												<>
													{isLast || !b.gate ? (
														<button
															type="button"
															className="chat-link"
															onClick={demo.openSheet}
														>
															{b.link}
														</button>
													) : (
														<span className="chat-link used">{b.link}</span>
													)}
													{b.tail}
												</>
											) : null
										}
									/>
								</div>
							);
						case 'tool': {
							const running = isLast && !demo.done;
							return (
								<div key={i} className={`tool${running ? ' running' : ''}`}>
									<Glyphs apps={b.apps} />
									<span>{b.text}</span>
									<em>{running ? 'running' : 'done'}</em>
								</div>
							);
						}
						case 'ok':
							return (
								<div key={i} className={`msg ${demo.alt ? 'agent' : 'ok'}`}>
									<Stream text={demo.alt && b.alt ? b.alt : b.text} />
								</div>
							);
					}
				})}
			</div>
			<div className="chat-input">
				<div className="chat-meta">
					<i />
					Corsair connected <Glyphs apps={apps} />
				</div>
				<div className="chat-field">
					<span className={demo.n === 0 ? undefined : 'sent'}>
						{demo.n === 0 ? prompt : 'Message your agent'}
					</span>
					{demo.n === 0 ? (
						<button type="button" className="chat-send" onClick={demo.send}>
							Send
						</button>
					) : demo.done ? (
						<button
							type="button"
							className="chat-send ghost"
							onClick={demo.reset}
						>
							Replay
						</button>
					) : null}
				</div>
			</div>
			{demo.sheet && (
				<div className="sheet-scrim" onClick={demo.closeSheet}>
					<div
						className="sheet"
						role="dialog"
						aria-label={sheetTitle}
						onClick={(e) => e.stopPropagation()}
					>
						<div className="sheet-head">
							<span className="s-sign">{sheetTitle}</span>
							<button
								type="button"
								className="sheet-x"
								aria-label="Close"
								onClick={demo.closeSheet}
							>
								×
							</button>
						</div>
						{sheet}
					</div>
				</div>
			)}
		</div>
	);
}

const AIRTABLE = { name: 'Airtable', shape: 'sq a' };
const SHEETS = { name: 'Sheets', shape: 'sq b' };
const SLACK = { name: 'Slack', shape: 'ci a' };
const GMAIL = { name: 'Gmail', shape: 'sq r' };
const NOTION = { name: 'Notion', shape: 'sq k' };
const DRIVE = { name: 'Drive', shape: 'tri a' };
const HUBSPOT = { name: 'HubSpot', shape: 'ci r' };
const LINEAR = { name: 'Linear', shape: 'tri b' };
const STRIPE = { name: 'Stripe', shape: 'ci b' };

/* 1. Auth in chat: the user hasn't connected Airtable, so the agent hands them a sign-in link. */
const AUTH: Beat[] = [
	{ kind: 'user', text: "Pull all orders that haven't shipped from Airtable." },
	{ kind: 'typing', delay: 300 },
	{
		kind: 'agent',
		delay: 1100,
		text: "You haven't connected Airtable yet. ",
		link: 'Connect Airtable',
		tail: " and I'll pull those orders.",
		gate: true,
	},
	{ kind: 'typing', delay: 200 },
	{
		kind: 'tool',
		apps: [AIRTABLE],
		text: 'List unshipped orders in Fulfillment',
		delay: 1200,
	},
	{
		kind: 'ok',
		delay: 1300,
		text: 'Found 14 unshipped orders. Want them in Sheets, or should I message ops in Slack?',
	},
];

export function AuthDemo() {
	const demo = useDemo(AUTH);
	return (
		<Chat
			title="acme · agent"
			apps={[AIRTABLE, SHEETS, SLACK]}
			beats={AUTH}
			demo={demo}
			sheetTitle="Connect"
			sheet={
				<div className="consent">
					<div className="consent-brand">
						<span className="consent-logo" />
						Acme
					</div>
					<h4>Sign in to Airtable</h4>
					<p>Acme will be able to:</p>
					<ul>
						<li>Read records in your bases</li>
						<li>Create and update records you approve</li>
					</ul>
					<button
						type="button"
						className="sheet-btn"
						onClick={() => demo.pass()}
					>
						<span className={`app xs ${AIRTABLE.shape}`} />
						Continue with Airtable
					</button>
					<small>Secured by Corsair</small>
				</div>
			}
		/>
	);
}

/* 2. Permissions: sending email waits for the user's approval. */
const PERMISSION: Beat[] = [
	{
		kind: 'user',
		text: "Reply to Dana: we'd like to start this week, and ask her to send the agreement.",
	},
	{ kind: 'typing', delay: 300 },
	{ kind: 'agent', delay: 1000, text: "Let me find Dana's email." },
	{
		kind: 'tool',
		apps: [GMAIL],
		text: 'Find the latest thread from Dana',
		delay: 500,
	},
	{
		kind: 'agent',
		delay: 1200,
		text: 'Found it and drafted a reply. Sending needs your approval: ',
		link: 'Review the draft',
		tail: '.',
		gate: true,
	},
	{ kind: 'tool', apps: [GMAIL], text: 'Send to dana@globex.com', delay: 300 },
	{
		kind: 'ok',
		delay: 900,
		text: 'Sent.',
		alt: 'Not sent. The draft is saved if you change your mind.',
	},
];

export function PermissionDemo() {
	const demo = useDemo(PERMISSION);
	// Deny skips the send: jump straight to the closing line, in its "not sent" form.
	const deny = () => {
		demo.pass(true);
	};
	const beats = demo.alt ? PERMISSION.filter((b, i) => i !== 5) : PERMISSION;
	return (
		<Chat
			title="acme · agent"
			apps={[GMAIL, NOTION]}
			beats={beats}
			demo={demo}
			sheetTitle="Needs approval"
			sheet={
				<div className="approve">
					<div className="approve-head">
						<span className={`app xs ${GMAIL.shape}`} />
						Send via Gmail?
					</div>
					<dl>
						<dt>To</dt>
						<dd>dana@globex.com</dd>
						<dt>Subject</dt>
						<dd>Re: Corsair pilot</dd>
					</dl>
					<p>
						Hi Dana, we&apos;d like to start this week. Could you send over the
						agreement? Thanks!
					</p>
					<div className="approve-actions">
						<button
							type="button"
							className="sheet-btn"
							onClick={() => demo.pass()}
						>
							Approve and send
						</button>
						<button type="button" className="sheet-btn ghost" onClick={deny}>
							Deny
						</button>
					</div>
				</div>
			}
		/>
	);
}

/* 3. Triggers: the agent turns a request into a standing trigger. */
const TRIGGERS: Beat[] = [
	{
		kind: 'user',
		text: 'Message me in Slack when Dana uploads the Q4 financials to Drive.',
	},
	{ kind: 'typing', delay: 300 },
	{ kind: 'agent', delay: 1000, text: "I'll set up a trigger for that." },
	{
		kind: 'tool',
		apps: [DRIVE, SLACK],
		text: 'Dana uploads Q4 financials → DM you in Slack',
		delay: 500,
	},
	{
		kind: 'agent',
		delay: 1400,
		text: 'Trigger is live. ',
		link: 'See all your triggers',
		tail: '.',
	},
];

const TRIGGER_LIST = [
	{
		apps: [DRIVE, SLACK],
		kind: 'Trigger',
		title: 'Q4 financials uploaded',
		body: 'Dana uploads to Drive → DM you in Slack',
		fresh: true,
	},
	{
		apps: [HUBSPOT, SLACK],
		kind: 'Schedule',
		title: 'Weekly pipeline',
		body: 'Mondays 9:00 · post deals to #sales',
	},
	{
		apps: [LINEAR, NOTION],
		kind: 'Webhook',
		title: 'Issue closed',
		body: 'Linear issue closes → update the Notion doc',
	},
	{
		apps: [STRIPE, SLACK],
		kind: 'Webhook',
		title: 'Large payment',
		body: 'Charge over $10k → tell #finance',
	},
];

export function TriggersDemo() {
	const demo = useDemo(TRIGGERS);
	return (
		<Chat
			title="acme · agent"
			apps={[SLACK, DRIVE, HUBSPOT, LINEAR]}
			beats={TRIGGERS}
			demo={demo}
			sheetTitle="Triggers"
			sheet={
				<ul className="tlist">
					{TRIGGER_LIST.map((t) => (
						<li key={t.title} className={t.fresh ? 'fresh' : undefined}>
							<Glyphs apps={t.apps} />
							<div>
								<b>{t.title}</b>
								<span>{t.body}</span>
							</div>
							<em>{t.kind}</em>
						</li>
					))}
				</ul>
			}
		/>
	);
}
