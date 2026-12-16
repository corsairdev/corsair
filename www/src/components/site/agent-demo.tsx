'use client';

import { Check } from '@phosphor-icons/react';
import { useEffect, useRef, useState } from 'react';

import { Mark } from '@/components/site/brand';
import { integrationIconUrl } from '@/lib/integrations-catalog';

const PROMPT =
	'Find a time with Priya next week, send the invite and tell #design.';
const ANSWER =
	'Booked Wednesday 9:30, since Priya prefers mornings, and told #design.';

type Call = {
	id: string;
	app: 'memory' | 'googlecalendar' | 'slack';
	label: string;
	call: string;
	result: string;
	asks?: boolean;
};

const CALLS: Call[] = [
	{
		id: 'memory',
		app: 'memory',
		label: 'Memory',
		call: 'search("Priya")',
		result: 'notes/priya.md: prefers mornings',
	},
	{
		id: 'free',
		app: 'googlecalendar',
		label: 'Google Calendar',
		call: 'calendar.getAvailability',
		result: 'Wed 9:30 is free for both of you',
	},
	{
		id: 'create',
		app: 'googlecalendar',
		label: 'Google Calendar',
		call: 'events.create',
		result: 'Invite sent: Design sync, Wed 9:30',
		asks: true,
	},
	{
		id: 'post',
		app: 'slack',
		label: 'Slack',
		call: 'chat.postMessage',
		result: '#design: Design sync with Priya, Wed 9:30',
	},
];

/*
 * The run, as one timeline in ms. Each beat sets how far the scene has got;
 * the component only draws a state, so reduced motion jumps to the end.
 */
type Scene = {
	typed: number; // characters of the prompt shown
	thinking: boolean;
	shown: number; // calls on screen
	done: number; // calls finished
	asking: boolean; // approval card open
	cursor: 'off' | 'enter' | 'press';
	approved: boolean;
	answer: number; // characters of the answer shown
};

const END: Scene = {
	typed: PROMPT.length,
	thinking: false,
	shown: CALLS.length,
	done: CALLS.length,
	asking: false,
	cursor: 'off',
	approved: true,
	answer: ANSWER.length,
};

const START: Scene = {
	typed: 0,
	thinking: false,
	shown: 0,
	done: 0,
	asking: false,
	cursor: 'off',
	approved: false,
	answer: 0,
};

function AppIcon({ app }: { app: Call['app'] }) {
	if (app === 'memory') {
		return (
			<span className="ad-icon ad-icon-mark">
				<Mark />
			</span>
		);
	}
	return (
		<span className="ad-icon">
			<img src={integrationIconUrl(app)} alt="" width={18} height={18} />
		</span>
	);
}

/**
 * "Watch an agent use it": a chat window plays one request end to end. Calls
 * appear as cards, the calendar write stops for approval, a cursor comes in
 * and approves it, then the answer streams. Plays while on screen, loops.
 */
export function AgentDemo() {
	const [scene, setScene] = useState<Scene>(START);
	const rootRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const root = rootRef.current;
		if (!root) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setScene(END);
			return;
		}

		let timers: number[] = [];
		const at = (ms: number, fn: () => void) =>
			timers.push(window.setTimeout(fn, ms));
		const patch = (p: Partial<Scene>) => setScene((s) => ({ ...s, ...p }));

		const play = () => {
			for (const t of timers) window.clearTimeout(t);
			timers = [];
			setScene(START);
			let t = 300;
			for (let i = 1; i <= PROMPT.length; i++) {
				at(t, () => patch({ typed: i }));
				t += 22;
			}
			t += 350;
			at(t, () => patch({ thinking: true }));
			t += 900;
			// memory, then availability
			at(t, () => patch({ thinking: false, shown: 1 }));
			t += 900;
			at(t, () => patch({ done: 1, shown: 2 }));
			t += 1000;
			at(t, () => patch({ done: 2, shown: 3 }));
			t += 700;
			// the write asks first; a cursor comes and approves
			at(t, () => patch({ asking: true }));
			t += 900;
			at(t, () => patch({ cursor: 'enter' }));
			t += 1000;
			at(t, () => patch({ cursor: 'press' }));
			t += 350;
			at(t, () => patch({ approved: true, asking: false, done: 3 }));
			t += 250;
			at(t, () => patch({ cursor: 'off', shown: 4 }));
			t += 900;
			at(t, () => patch({ done: 4 }));
			t += 300;
			for (let i = 1; i <= ANSWER.length; i++) {
				at(t, () => patch({ answer: i }));
				t += 18;
			}
			t += 4200;
			at(t, play);
		};

		// Only run while the window is on screen.
		let running = false;
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting && !running) {
					running = true;
					play();
				} else if (!entry.isIntersecting && running) {
					running = false;
					for (const t of timers) window.clearTimeout(t);
					timers = [];
				}
			},
			{ threshold: 0.35 },
		);
		io.observe(root);
		return () => {
			io.disconnect();
			for (const t of timers) window.clearTimeout(t);
		};
	}, []);

	const typing = scene.typed < PROMPT.length;

	return (
		<div
			ref={rootRef}
			className="ad-window"
			aria-label="An agent using Corsair"
		>
			<div className="ad-bar">
				<span className="ad-dots" aria-hidden>
					<i />
					<i />
					<i />
				</span>
				<span className="ad-title">Claude · Corsair connected</span>
			</div>

			<div className="ad-body">
				<div className="ad-user" data-show={scene.typed > 0 ? '' : undefined}>
					<p>
						{PROMPT.slice(0, scene.typed)}
						{typing && scene.typed > 0 ? <span className="ad-caret" /> : null}
					</p>
				</div>

				{scene.thinking ? (
					<p className="ad-thinking">Checking your notes and calendar…</p>
				) : null}

				<ol className="ad-calls">
					{CALLS.slice(0, scene.shown).map((call, i) => {
						const finished = i < scene.done;
						const waiting = call.asks && !finished;
						return (
							<li
								key={call.id}
								className="ad-call"
								data-state={finished ? 'done' : waiting ? 'ask' : 'run'}
							>
								<AppIcon app={call.app} />
								<div className="ad-call-text">
									<p>
										<b>{call.label}</b> <code>{call.call}</code>
									</p>
									<p className="ad-call-result">
										{finished
											? call.result
											: waiting
												? 'Waiting for your approval'
												: 'Running…'}
									</p>
								</div>
								<span className="ad-status" aria-hidden>
									{finished ? <Check size={13} weight="bold" /> : null}
								</span>

								{call.asks ? (
									<div
										className="ad-approve"
										data-open={scene.asking ? '' : undefined}
									>
										<p className="ad-approve-head">
											Corsair asks before this change
										</p>
										<p className="ad-approve-what">
											Create “Design sync” · Wed 9:30–10:00 · Priya and you
										</p>
										<div className="ad-approve-actions">
											<span className="ad-btn">Deny</span>
											<span
												className="ad-btn ad-btn-go"
												data-pressed={scene.cursor === 'press' ? '' : undefined}
											>
												Approve
											</span>
										</div>
										<span
											className="ad-cursor"
											data-at={scene.cursor}
											aria-hidden
										>
											<svg viewBox="0 0 24 24">
												<path d="M4 2l15 10-6.5 1.4L16.5 21l-3 1.3-3.6-7.6L4 19z" />
											</svg>
											<span className="ad-ripple" />
										</span>
									</div>
								) : null}
							</li>
						);
					})}
				</ol>

				{scene.answer > 0 ? (
					<p className="ad-answer">
						{ANSWER.slice(0, scene.answer)}
						{scene.answer < ANSWER.length ? (
							<span className="ad-caret" />
						) : null}
					</p>
				) : null}
			</div>
		</div>
	);
}
