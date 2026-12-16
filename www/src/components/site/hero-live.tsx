'use client';

import { useEffect, useState } from 'react';

import { Mark } from '@/components/site/brand';
import { integrationIconUrl } from '@/lib/integrations-catalog';
import { APP_URL } from '@/lib/site-links';

const AGENTS = [
	{ name: 'Claude', icon: '/clients/claude.svg' },
	{ name: 'ChatGPT', icon: '/clients/chatgpt.svg', invert: true },
	{ name: 'Cursor', icon: `${APP_URL}/icon/cursor.com`, invert: true },
	{ name: 'Codex', icon: `${APP_URL}/icon/openai.com`, invert: true },
] as const;

// Each app with the change Corsair asks you about first, and the call behind it.
const APPS = [
	{ id: 'gmail', name: 'Gmail', verb: 'sends', call: 'messages.send' },
	{ id: 'slack', name: 'Slack', verb: 'posts', call: 'messages.post' },
	{
		id: 'github',
		name: 'GitHub',
		verb: 'merges',
		call: 'pulls.merge',
		invert: true,
	},
	{ id: 'stripe', name: 'Stripe', verb: 'refunds', call: 'refunds.create' },
	{
		id: 'linear',
		name: 'Linear',
		verb: 'closes',
		call: 'issues.update',
		invert: true,
	},
	{
		id: 'notion',
		name: 'Notion',
		verb: 'edits',
		call: 'pages.update',
		invert: true,
	},
] as const;

const STEP_MS = 3200;

/** A chip in the sentence; it flaps to its new value when the key changes. */
function Chip({
	icon,
	label,
	invert,
	slot,
}: {
	icon: string;
	label: string;
	invert?: boolean;
	slot: 'agent' | 'app';
}) {
	return (
		<span className="hl-chip" data-slot={slot} key={label}>
			<img
				src={icon}
				alt=""
				width={22}
				height={22}
				data-invert={invert ? '' : undefined}
			/>
			{label}
		</span>
	);
}

// Diagram geometry, in the SVG's own units (1120 x 300).
const W = 1120;
const H = 300;
const HUB = { x: W / 2, y: H / 2 };
const agentY = (i: number) => 45 + i * 70;
const appY = (i: number) => 25 + i * 50;
const AGENT_X = 150;
const APP_X = W - 150;
const curve = (x1: number, y1: number, x2: number, y2: number) => {
	const mx = (x1 + x2) / 2;
	return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
};

/**
 * The hero: a sentence whose agent, app and verb change in step, and under it
 * the route that sentence takes, agent -> Corsair -> app, lit one at a time.
 */
export function HeroLive() {
	const [step, setStep] = useState(0);
	const [still, setStill] = useState(false);

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setStill(true);
			return;
		}
		const timer = window.setInterval(() => setStep((s) => s + 1), STEP_MS);
		return () => window.clearInterval(timer);
	}, []);

	const agentIndex = step % AGENTS.length;
	const appIndex = step % APPS.length;
	const agent = AGENTS[agentIndex];
	const app = APPS[appIndex];

	return (
		<>
			<h1 id="dark-hero-title" className="hl-title">
				<span className="hl-line">
					Your{' '}
					<Chip
						slot="agent"
						icon={agent.icon}
						label={agent.name}
						invert={'invert' in agent}
					/>{' '}
					works in{' '}
					<Chip
						slot="app"
						icon={integrationIconUrl(app.id)}
						label={app.name}
						invert={'invert' in app}
					/>
					.
				</span>{' '}
				<span className="hl-line">
					It asks before it{' '}
					<span className="hl-verb" key={app.verb}>
						{app.verb}
					</span>
					.
				</span>
			</h1>

			<div className="hl-hub" aria-hidden>
				<svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
					{AGENTS.map((a, i) => (
						<path
							key={a.name}
							d={curve(AGENT_X + 30, agentY(i), HUB.x - 46, HUB.y)}
							className="hl-wire"
						/>
					))}
					{APPS.map((a, i) => (
						<path
							key={a.id}
							d={curve(HUB.x + 46, HUB.y, APP_X - 30, appY(i))}
							className="hl-wire"
						/>
					))}
					{/* the live route: lit from the agent, then on to the app */}
					<path
						key={`in-${step}`}
						d={curve(AGENT_X + 30, agentY(agentIndex), HUB.x - 46, HUB.y)}
						className="hl-route hl-route-in"
						data-still={still ? '' : undefined}
					/>
					<path
						key={`out-${step}`}
						d={curve(HUB.x + 46, HUB.y, APP_X - 30, appY(appIndex))}
						className="hl-route hl-route-out"
						data-still={still ? '' : undefined}
					/>
				</svg>

				{AGENTS.map((a, i) => (
					<span
						key={a.name}
						className="hl-node hl-agent"
						data-on={i === agentIndex ? '' : undefined}
						style={{
							left: `${(AGENT_X / W) * 100}%`,
							top: `${(agentY(i) / H) * 100}%`,
						}}
					>
						<img
							src={a.icon}
							alt=""
							data-invert={'invert' in a ? '' : undefined}
						/>
						<b>{a.name}</b>
					</span>
				))}

				<span className="hl-node hl-core" style={{ left: '50%', top: '50%' }}>
					<Mark />
				</span>

				{APPS.map((a, i) => (
					<span
						key={a.id}
						className="hl-node hl-app"
						data-on={i === appIndex ? '' : undefined}
						style={{
							left: `${(APP_X / W) * 100}%`,
							top: `${(appY(i) / H) * 100}%`,
						}}
					>
						<img
							src={integrationIconUrl(a.id)}
							alt=""
							data-invert={'invert' in a ? '' : undefined}
						/>
						{i === appIndex ? (
							<code className="hl-call" key={`call-${step}`}>
								{a.id} · {a.call} · asked you ✓
							</code>
						) : null}
					</span>
				))}
			</div>
		</>
	);
}
