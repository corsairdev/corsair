'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * The hero's live board: one request run through Corsair, start to finish.
 * The prompt types in, each call lands on a departure board and its status
 * flips (DESIGN.md's Flap move), the write stops to ask you (Lift), then the
 * agent answers. It plays while on screen, three times, then holds the
 * finished board. Reduced motion, no JS, and anyone who pauses it get the
 * finished board. Every row and line keeps its space from the first frame, so nothing
 * below it moves.
 */

const PROMPT =
	'Find a time with Priya next week, send the invite and tell #design.';
const REPLY = 'You allowed the invite. Tue 10:00 is booked and #design knows.';

type Status = '' | 'RUNNING' | 'DONE' | 'ASKS YOU' | 'SENT';

/** The calls, named as the plugins name them (packages/gmail, googlecalendar, slack). */
const CALLS = [
	{ time: '09:41', app: 'GMAIL', op: 'messages.list', end: 'DONE' },
	{
		time: '09:41',
		app: 'CALENDAR',
		op: 'calendar.getAvailability',
		end: 'DONE',
	},
	{ time: '09:42', app: 'CALENDAR', op: 'events.create', end: 'SENT' },
	{ time: '09:42', app: 'SLACK', op: 'messages.post', end: 'DONE' },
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
	ask: Ask;
	reply: number;
};

const BLANK: Scene = {
	typed: 0,
	rows: CALLS.map(() => ({ on: false, status: '' })),
	ask: 'hidden',
	reply: 0,
};

const FINAL: Scene = {
	typed: PROMPT.length,
	rows: CALLS.map((c) => ({ on: true, status: c.end })),
	ask: 'hidden',
	reply: REPLY.length,
};

/** One step of the script: wait, then change the scene. */
type Step = [ms: number, change: (s: Scene) => Scene];

const row =
	(i: number, patch: Partial<Scene['rows'][number]>) => (s: Scene) => ({
		...s,
		rows: s.rows.map((r, j) => (j === i ? { ...r, ...patch } : r)),
	});

function typing(key: 'typed' | 'reply', text: string, perChar: number): Step[] {
	return Array.from({ length: text.length }, (_, i) => [
		perChar,
		(s: Scene) => ({ ...s, [key]: i + 1 }),
	]);
}

const SCRIPT: Step[] = [
	[600, (s) => s],
	...typing('typed', PROMPT, 32),
	[520, row(0, { on: true, status: 'RUNNING' })],
	[900, row(0, { status: 'DONE' })],
	[260, row(1, { on: true, status: 'RUNNING' })],
	[1150, row(1, { status: 'DONE' })],
	[260, row(2, { on: true, status: 'ASKS YOU' })],
	[620, (s) => ({ ...s, ask: 'open' })],
	[2300, (s) => ({ ...s, ask: 'allowed' })],
	[620, (s) => ({ ...s, ask: 'hidden' })],
	[200, row(2, { status: 'SENT' })],
	[420, row(3, { on: true, status: 'RUNNING' })],
	[900, row(3, { status: 'DONE' })],
	[400, (s) => s],
	...typing('reply', REPLY, 22),
	// Hold the finished board, then flip it blank and start over.
	[5200, (s) => ({ ...s, rows: s.rows.map(() => ({ on: true, status: '' })) })],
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
	const replying = scene.reply > 0 && scene.reply < REPLY.length;

	return (
		<figure
			className="hb"
			ref={box}
			data-live={live || undefined}
			aria-labelledby="hb-caption"
		>
			<figcaption id="hb-caption" className="sr-only">
				An agent asks: “{PROMPT}” Through corsair.dev it calls Gmail
				messages.list and Google Calendar calendar.getAvailability, then stops
				to ask you before Google Calendar events.create sends the invite. You
				allow it, it posts to Slack with messages.post and answers: “{REPLY}”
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
								</li>
							);
						})}
					</ol>
				</div>

				<div className="hb-ask" data-state={scene.ask} aria-hidden="true">
					<p className="hb-ask-sign">
						<span className="hb-dot" />
						{scene.ask === 'allowed' ? 'ALLOWED' : 'CALENDAR ASKS FIRST'}
					</p>
					<p className="hb-ask-what">
						Send the invite “Sync with Priya”, Tue 10:00?
					</p>
					<p className="hb-ask-btns">
						<span className="hb-btn">Deny</span>
						<span className="hb-btn hb-allow">Allow</span>
					</p>
				</div>
			</div>

			<div className="hb-line hb-agent" aria-hidden="true">
				<span className="hb-sign">AGENT</span>
				<p>
					{REPLY.slice(0, scene.reply)}
					{replying ? <i className="hb-caret" /> : null}
					<span className="hb-rest">{REPLY.slice(scene.reply)}</span>
				</p>
			</div>
		</figure>
	);
}
