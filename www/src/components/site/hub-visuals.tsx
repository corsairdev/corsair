'use client';

import { Screen, useTick } from '@/components/site/step-screens';

// Visuals for Corsair Hub, the multi-tenant product: a business's users, each connecting their own apps.
// Status words follow the console (Connected, Needs attention, Not connected); colors follow DESIGN.md
// status: healthy = stream, attention = amber, off = fieldstone, each a 15% tint with a round dot.

type Status = 'ok' | 'warn' | 'off';
const APPS = [
	{ name: 'Gmail', shape: 'sq r' },
	{ name: 'Slack', shape: 'ci a' },
	{ name: 'Linear', shape: 'tri b' },
	{ name: 'GitHub', shape: 'ci k' },
	{ name: 'HubSpot', shape: 'sq b' },
];
const USERS = ['acme-co', 'globex', 'initech', 'umbrella', 'hooli'];
const START: Status[][] = [
	['ok', 'ok', 'off', 'ok', 'warn'],
	['ok', 'off', 'ok', 'off', 'ok'],
	['warn', 'ok', 'ok', 'off', 'off'],
	['off', 'off', 'ok', 'ok', 'ok'],
	['ok', 'warn', 'off', 'ok', 'off'],
];
// [row, col, becomes] in order: mostly users connecting, now and then one needing attention; then reset
const CHANGES: [number, number, Status][] = [
	[0, 2, 'ok'],
	[2, 0, 'ok'],
	[1, 1, 'ok'],
	[3, 2, 'warn'],
	[0, 4, 'ok'],
	[4, 2, 'ok'],
	[3, 2, 'ok'],
	[1, 3, 'ok'],
	[2, 3, 'ok'],
	[4, 4, 'ok'],
];
const BEAT = 12; // ticks per change
const LABEL: Record<Status, string> = {
	ok: 'connected',
	warn: 'needs attention',
	off: 'not connected',
};

/** Users down, apps across, a square per connection: a graphic, labelled but with no status words. */
export function ConnectionField() {
	const { tick } = useTick(BEAT * 4);
	const done = Math.floor(tick / BEAT) % (CHANGES.length + 3);
	const grid = START.map((r) => r.slice());
	CHANGES.slice(0, Math.min(done, CHANGES.length)).forEach(([r, c, s]) => {
		grid[r]![c] = s;
	});
	const last =
		done > 0 && done <= CHANGES.length ? CHANGES[done - 1] : undefined;

	return (
		<div
			className="cfield"
			role="img"
			aria-label="Your users down the side, their apps across the top, and a square for each connection that fills in as users connect"
		>
			<span />
			{APPS.map((a) => (
				<span key={a.name} className="cfield-app">
					<span className={`app ${a.shape}`} />
					{a.name}
				</span>
			))}
			{USERS.map((u, r) => (
				<div key={u} className="cfield-row">
					<span className="cfield-user">{u}</span>
					{APPS.map((a, c) => {
						const st = grid[r]![c]!;
						const fresh = last && last[0] === r && last[1] === c;
						return (
							<i
								key={a.name}
								className={`sq-${st}${fresh ? ' fresh' : ''}`}
								title={`${u} · ${a.name}: ${LABEL[st]}`}
							/>
						);
					})}
				</div>
			))}
		</div>
	);
}

/* The home page's Hub teaser: the same grid as a cropped product screen, statuses as plain squares
   (stream = connected, amber = needs attention, outline = not connected), no words. */
const S_APPS = [
	{ name: 'Gmail', shape: 'sq r' },
	{ name: 'Slack', shape: 'ci a' },
	{ name: 'Linear', shape: 'tri b' },
	{ name: 'GitHub', shape: 'ci k' },
	{ name: 'HubSpot', shape: 'sq b' },
	{ name: 'Notion', shape: 'sq k' },
	{ name: 'Drive', shape: 'tri a' },
];
const S_USERS = [
	'acme-co',
	'globex',
	'initech',
	'umbrella',
	'hooli',
	'stark',
	'wayne',
];
const S_START: Status[][] = [
	['ok', 'ok', 'off', 'ok', 'warn', 'ok', 'off'],
	['ok', 'off', 'ok', 'off', 'ok', 'off', 'ok'],
	['warn', 'ok', 'ok', 'off', 'off', 'ok', 'ok'],
	['off', 'off', 'ok', 'ok', 'ok', 'warn', 'off'],
	['ok', 'warn', 'off', 'ok', 'off', 'ok', 'ok'],
	['off', 'ok', 'ok', 'warn', 'ok', 'off', 'ok'],
	['ok', 'off', 'off', 'ok', 'ok', 'ok', 'warn'],
];
// [row, col, becomes]: mostly users connecting, now and then one needing attention
const S_EVENTS: [number, number, Status][] = [
	[0, 2, 'ok'],
	[2, 0, 'ok'],
	[1, 1, 'ok'],
	[3, 1, 'warn'],
	[0, 4, 'ok'],
	[4, 2, 'ok'],
	[3, 1, 'ok'],
	[1, 3, 'ok'],
	[2, 4, 'warn'],
	[3, 0, 'ok'],
	[2, 4, 'ok'],
	[4, 1, 'ok'],
];
const S_BEAT = 12;

export function StatusScreen() {
	const { tick } = useTick(S_BEAT * 6);
	const done = Math.floor(tick / S_BEAT) % (S_EVENTS.length + 3);
	const grid = S_START.map((r) => r.slice());
	S_EVENTS.slice(0, Math.min(done, S_EVENTS.length)).forEach(([r, c, s]) => {
		grid[r]![c] = s;
	});
	const last =
		done > 0 && done <= S_EVENTS.length ? S_EVENTS[done - 1] : undefined;

	return (
		<Screen label="hub.corsair.dev">
			<div className="sgrid">
				<div className="sgrid-row head">
					<span />
					{S_APPS.map((a) => (
						<span key={a.name} className="sgrid-app">
							<span className={`app sm ${a.shape}`} />
							{a.name}
						</span>
					))}
				</div>
				{S_USERS.map((u, r) => (
					<div className="sgrid-row" key={u}>
						<span className="sgrid-user">{u}</span>
						{S_APPS.map((a, c) => {
							const fresh = last && last[0] === r && last[1] === c;
							return (
								<span key={a.name} className="sgrid-cell">
									<i className={`sq-${grid[r]![c]}${fresh ? ' fresh' : ''}`} />
								</span>
							);
						})}
					</div>
				))}
			</div>
		</Screen>
	);
}
