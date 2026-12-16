'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * The hero's live board: one request run through Corsair, start to finish.
 * The prompt types in and each call lands on a departure board, its status
 * flipping (DESIGN.md's Flap move). Corsair's memory comes first: a note in
 * the user's repo says when Priya likes to meet. The write stops to ask, as
 * it does in the product: the agent's chat gets a link to approve on Hub and
 * Hub's Needs you bell lights. You approve (Lift), tell the agent to carry
 * on, and it finishes. It plays while on screen, three times, then holds the
 * finished board. Reduced motion, no JS, and anyone who pauses it get the
 * finished board. Every row and line keeps its space from the first frame, so nothing
 * below it moves.
 */

const PROMPT =
	'Find a time with Priya next week, send the invite and tell #design.';

/** Where the approval lives in the product: hub.corsair.dev/approve/<token>. */
const APPROVE_HOST = 'hub.corsair.dev/approve/…';

/** The chat under the board: the agent's link to approve, your go-ahead, its answer. */
const LINES = [
	{
		who: 'AGENT',
		text: `Calendar asks you first. Approve it at ${APPROVE_HOST}`,
	},
	{ who: 'YOU', text: 'Approved. Carry on.' },
	{
		who: 'AGENT',
		text: 'Booked Wed 9:30, since Priya prefers mornings, and told #design.',
	},
] as const;

/** The note Corsair's search found in the user's repo. */
const NOTE = 'notes/priya.md: prefers mornings';

type Status = '' | 'RUNNING' | 'DONE' | 'ASKS YOU' | 'SENT';

/**
 * The calls. Apps are named as the plugins name them (packages/googlecalendar,
 * slack); memory is Corsair's own search over the repo the user owns.
 */
const CALLS = [
	{ time: '09:41', app: 'MEMORY', op: 'search', end: 'DONE' },
	{
		time: '09:41',
		app: 'CALENDAR',
		op: 'calendar.getAvailability',
		end: 'DONE',
	},
	{ time: '09:42', app: 'CALENDAR', op: 'events.create', end: 'SENT' },
	{ time: '09:43', app: 'SLACK', op: 'messages.post', end: 'DONE' },
] as const satisfies readonly {
	time: string;
	app: string;
	op: string;
	end: Status;
}[];

const STATUS_WIDTH = 8;

type Ask = 'hidden' | 'open' | 'allowed';

type Scene = {
	typed: number;
	rows: { on: boolean; status: Status }[];
	note: boolean;
	ask: Ask;
	/** the Hub bell: one item waiting on you */
	bell: boolean;
	/** characters shown of each chat line */
	said: number[];
};

const BLANK: Scene = {
	typed: 0,
	rows: CALLS.map(() => ({ on: false, status: '' })),
	note: false,
	ask: 'hidden',
	bell: false,
	said: LINES.map(() => 0),
};

const FINAL: Scene = {
	typed: PROMPT.length,
	rows: CALLS.map((c) => ({ on: true, status: c.end })),
	note: true,
	ask: 'hidden',
	bell: false,
	said: LINES.map((l) => l.text.length),
};

/** One step of the script: wait, then change the scene. */
type Step = [ms: number, change: (s: Scene) => Scene];

const row =
	(i: number, patch: Partial<Scene['rows'][number]>) => (s: Scene) => ({
		...s,
		rows: s.rows.map((r, j) => (j === i ? { ...r, ...patch } : r)),
	});

function typing(text: string, perChar: number, line?: number): Step[] {
	return Array.from({ length: text.length }, (_, i) => [
		perChar,
		(s: Scene) =>
			line === undefined
				? { ...s, typed: i + 1 }
				: { ...s, said: s.said.map((n, j) => (j === line ? i + 1 : n)) },
	]);
}

const SCRIPT: Step[] = [
	[600, (s) => s],
	...typing(PROMPT, 32),
	// memory first: what Corsair already knows about Priya
	[520, row(0, { on: true, status: 'RUNNING' })],
	[620, (s) => ({ ...s, note: true })],
	[900, row(0, { status: 'DONE' })],
	[260, row(1, { on: true, status: 'RUNNING' })],
	[1100, row(1, { status: 'DONE' })],
	// the write stops: a link in the chat, an item in the Hub bell
	[260, row(2, { on: true, status: 'ASKS YOU' })],
	...typing(LINES[0].text, 16, 0),
	[160, (s) => ({ ...s, bell: true })],
	[1000, (s) => ({ ...s, ask: 'open' })],
	[2000, (s) => ({ ...s, ask: 'allowed' })],
	[620, (s) => ({ ...s, ask: 'hidden', bell: false })],
	[260, (s) => s],
	...typing(LINES[1].text, 34, 1),
	[420, row(2, { status: 'SENT' })],
	[420, row(3, { on: true, status: 'RUNNING' })],
	[900, row(3, { status: 'DONE' })],
	[360, (s) => s],
	...typing(LINES[2].text, 22, 2),
	// Hold the finished board, then flip it blank and start over.
	[
		5200,
		(s) => ({
			...s,
			note: false,
			rows: s.rows.map(() => ({ on: true, status: '' })),
		}),
	],
	[700, () => BLANK],
];

/** The step that clears the finished board; the last run stops before it. */
const HOLD_AT = SCRIPT.length - 2;
const RUNS = 3;

const GLYPHS =
	' ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz.:0123456789';

/**
 * Flap: each character steps through the alphabet to its new value. Characters
 * start 60ms apart and take a few steps each, so a word settles left to right.
 */
function useFlap(
	target: string,
	width: number,
	still: boolean,
	stagger = 60,
): string {
	const padded = target.padEnd(width, ' ');
	const [shown, setShown] = useState(padded);
	const from = useRef(padded);

	useEffect(() => {
		if (still) {
			from.current = padded;
			setShown(padded);
			return;
		}
		const start = from.current;
		const begun = performance.now();
		let frame = 0;
		const tick = (now: number) => {
			const t = now - begun;
			let done = true;
			let out = '';
			for (let i = 0; i < width; i++) {
				const want = padded[i] ?? ' ';
				const was = start[i] ?? ' ';
				// characters start `stagger` ms apart, then take 4 steps of 40ms each
				const steps = Math.floor((t - i * stagger) / 40);
				if (want === was || steps >= 4) {
					out += want;
					continue;
				}
				done = false;
				if (steps < 0) {
					out += was;
					continue;
				}
				const at = Math.max(GLYPHS.indexOf(want), 0);
				out += GLYPHS[(at - (4 - steps) + GLYPHS.length) % GLYPHS.length];
			}
			setShown(out);
			if (done) from.current = padded;
			else frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => {
			cancelAnimationFrame(frame);
			from.current = padded;
		};
	}, [padded, width, still, stagger]);

	return shown;
}

function StatusCells({ status, still }: { status: Status; still: boolean }) {
	const shown = useFlap(status, STATUS_WIDTH, still);
	return (
		<span className="hb-status" data-status={status || undefined}>
			{shown.split('').map((ch, i) => (
				<span key={i} className="flap">
					{ch}
				</span>
			))}
		</span>
	);
}

/** A board text field that flaps in when its row lights up and flaps out when the board clears. */
function FlapText({
	text,
	on,
	still,
	className,
}: {
	text: string;
	on: boolean;
	still: boolean;
	className: string;
}) {
	// Names are long, so they start 35ms apart and settle before the status flips.
	const shown = useFlap(on ? text : '', text.length, still, 35);
	return <span className={className}>{shown}</span>;
}

export function HeroBoard() {
	// The server renders the finished board: what reduced motion, no JS and crawlers get.
	const [scene, setScene] = useState<Scene>(FINAL);
	// Motion allowed and JS running: the board plays.
	const [live, setLive] = useState(false);
	const [paused, setPaused] = useState(false);
	const [ended, setEnded] = useState(false);
	const [visible, setVisible] = useState(false);
	const box = useRef<HTMLElement>(null);
	const at = useRef(0);
	const runs = useRef(0);

	useEffect(() => {
		const mq = matchMedia('(prefers-reduced-motion: reduce)');
		let frame = 0;
		const apply = () => {
			at.current = 0;
			runs.current = 0;
			setScene(mq.matches ? FINAL : BLANK);
			setLive(false);
			// Go live a frame later, so the board snaps blank instead of flapping its finished values away.
			if (!mq.matches) frame = requestAnimationFrame(() => setLive(true));
		};
		apply();
		mq.addEventListener('change', apply);
		return () => {
			cancelAnimationFrame(frame);
			mq.removeEventListener('change', apply);
		};
	}, []);

	// Play only while on screen.
	useEffect(() => {
		const el = box.current;
		if (!el) return;
		const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
			threshold: 0.25,
		});
		io.observe(el);
		return () => io.disconnect();
	}, []);

	const running = live && !paused && !ended && visible;

	useEffect(() => {
		if (!running) return;
		let timer: ReturnType<typeof setTimeout>;
		const next = () => {
			// After the last run, stay on the finished board instead of clearing it.
			if (at.current === HOLD_AT && runs.current >= RUNS - 1) {
				setEnded(true);
				return;
			}
			const [ms, change] = SCRIPT[at.current];
			timer = setTimeout(() => {
				if (!document.hidden) {
					setScene(change);
					at.current = (at.current + 1) % SCRIPT.length;
					if (at.current === 0) runs.current += 1;
				}
				next();
			}, ms);
		};
		next();
		return () => clearTimeout(timer);
	}, [running]);

	const restart = () => {
		at.current = 0;
		runs.current = 0;
		setScene(BLANK);
		setEnded(false);
		setPaused(false);
	};
	const control = ended
		? { label: 'Replay', act: restart }
		: paused
			? { label: 'Play', act: restart }
			: {
					label: 'Pause',
					// A paused board shows how the story ends, never half of it.
					act: () => {
						setPaused(true);
						setScene(FINAL);
					},
				};

	const typing = scene.typed > 0 && scene.typed < PROMPT.length;

	return (
		<figure
			className="hb"
			ref={box}
			data-live={live || undefined}
			aria-labelledby="hb-caption"
		>
			<figcaption id="hb-caption" className="sr-only">
				You ask an agent: “{PROMPT}” Through corsair.dev it searches your notes
				and finds that Priya prefers mornings, then checks Google Calendar with
				calendar.getAvailability. Sending the invite with events.create needs
				your approval, so the agent gives you a link to approve it on Hub, and
				the request shows in Hub’s Needs you bell. You approve and tell the
				agent to carry on. It sends the invite, posts to Slack with
				messages.post and answers: “{LINES[2].text}”
			</figcaption>

			<div className="hb-line hb-you" aria-hidden="true">
				<span className="hb-sign">YOU</span>
				<p>
					{PROMPT.slice(0, scene.typed)}
					{typing ? <i className="hb-caret" /> : null}
					<span className="hb-rest">{PROMPT.slice(scene.typed)}</span>
				</p>
			</div>

			<div className="hb-board">
				<div className="hb-title">
					<span className="hb-sign" aria-hidden="true">
						CORSAIR.DEV
					</span>
					<span
						className="hb-bell"
						data-on={scene.bell || undefined}
						aria-hidden="true"
					>
						<span className="hb-bell-sign">NEEDS YOU</span>
						<BellGlyph />
						<span className="hb-bell-count">1</span>
					</span>
					<button
						type="button"
						className="hb-control"
						onClick={control.act}
						tabIndex={live ? undefined : -1}
						aria-label={`${control.label} the example run`}
					>
						{control.label}
					</button>
				</div>
				<div className="hb-table" aria-hidden="true">
					<div className="hb-head">
						<span className="hb-time">TIME</span>
						<span className="hb-call">
							<span className="hb-app">APP</span>
							<span className="hb-op">CALL</span>
						</span>
						<span>STATUS</span>
					</div>
					<ol className="hb-rows">
						{CALLS.map((c, i) => {
							const r = scene.rows[i];
							return (
								<li key={c.op}>
									<FlapText
										className="hb-time"
										text={c.time}
										on={r.on}
										still={!live}
									/>
									<span className="hb-call">
										<FlapText
											className="hb-app"
											text={c.app}
											on={r.on}
											still={!live}
										/>
										<FlapText
											className="hb-op"
											text={c.op}
											on={r.on}
											still={!live}
										/>
									</span>
									<StatusCells status={r.status} still={!live} />
									{i === 0 ? (
										<FlapText
											className="hb-note"
											text={NOTE}
											on={scene.note}
											still={!live}
										/>
									) : null}
								</li>
							);
						})}
					</ol>
				</div>

				{/* the approval page the chat's link opens (hub /approve) */}
				<div className="hb-ask" data-state={scene.ask} aria-hidden="true">
					<p className="hb-ask-sign">
						<span className="hb-dot" />
						{scene.ask === 'allowed' ? 'APPROVED' : 'HUB · APPROVE'}
					</p>
					<p className="hb-ask-what">
						Google Calendar wants to send “Sync with Priya”, Wed 9:30.
					</p>
					<p className="hb-ask-btns">
						<span className="hb-btn">Deny</span>
						<span className="hb-btn hb-allow">Approve</span>
					</p>
				</div>
			</div>

			<ol className="hb-chat" aria-hidden="true">
				{LINES.map((l, i) => {
					const n = scene.said[i];
					const going = n > 0 && n < l.text.length;
					return (
						<li key={l.text} className="hb-line" data-who={l.who}>
							<span className="hb-sign">{l.who}</span>
							<p>
								<Said text={l.text.slice(0, n)} />
								{going ? <i className="hb-caret" /> : null}
								<span className="hb-rest">{l.text.slice(n)}</span>
							</p>
						</li>
					);
				})}
			</ol>
		</figure>
	);
}

/** A chat line, with the approval address set as the link it is in the product. */
function Said({ text }: { text: string }) {
	const at = text.indexOf('hub.corsair');
	if (at < 0) return <>{text}</>;
	return (
		<>
			{text.slice(0, at)}
			<span className="hb-link">{text.slice(at)}</span>
		</>
	);
}

/** Hub's Needs you bell, drawn small. */
function BellGlyph() {
	return (
		<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
			<path
				d="M8 2.2a3.6 3.6 0 0 0-3.6 3.6v2.6L3 10.6v.9h10v-.9l-1.4-2.2V5.8A3.6 3.6 0 0 0 8 2.2Z"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.3"
				strokeLinejoin="round"
			/>
			<path
				d="M6.4 12.8a1.7 1.7 0 0 0 3.2 0"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.3"
				strokeLinecap="round"
			/>
		</svg>
	);
}
