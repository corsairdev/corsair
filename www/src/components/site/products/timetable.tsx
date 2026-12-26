'use client';

import { useEffect, useState } from 'react';
import { AgentMark } from '../kit/agent-mark';
import { Choices } from '../kit/choices';
import type { Outcome } from '../kit/kit';
import { Tag } from '../kit/kit';
import '../drawing/ironwork.css';
import './timetable.css';

// A railway timetable as they were drawn in the 1880s. Time runs across, the
// apps are the stations, and each request is a train: where it stopped, when,
// and in what order.
type Agent = 'claude' | 'chatgpt' | 'cursor';
type Call = [at: string, app: string, did: string, failed?: true];
type Run = { agent: Agent; asked: string; calls: Call[] };

const agents: Record<Agent, string> = {
	claude: 'Claude',
	chatgpt: 'ChatGPT',
	cursor: 'Cursor',
};
const ids = Object.keys(agents) as Agent[];
const stations: [id: string, name: string][] = [
	['gmail', 'Gmail'],
	['googlecalendar', 'Calendar'],
	['slack', 'Slack'],
	['notion', 'Notion'],
	['linear', 'Linear'],
	['github', 'GitHub'],
	['stripe', 'Stripe'],
];
const runs: Run[] = [
	{
		agent: 'claude',
		asked: 'plan my morning',
		calls: [
			['9:02', 'googlecalendar', 'Listed events in Google Calendar'],
			['9:06', 'gmail', 'Searched mail in Gmail'],
		],
	},
	{
		agent: 'chatgpt',
		asked: 'answer Maya about the invoice',
		calls: [
			['9:08', 'gmail', 'Read a thread in Gmail'],
			['9:11', 'stripe', 'Read an invoice in Stripe'],
			['9:14', 'gmail', 'Created a draft in Gmail'],
		],
	},
	{
		agent: 'cursor',
		asked: 'close the checkout bug',
		calls: [
			['9:18', 'github', 'Read a pull request in GitHub'],
			['9:22', 'slack', 'Read a thread in Slack'],
			['9:26', 'linear', 'Updated an issue in Linear'],
		],
	},
	{
		agent: 'chatgpt',
		asked: 'share the launch date',
		calls: [
			['9:34', 'googlecalendar', 'Read an event in Google Calendar'],
			['9:38', 'notion', 'Read a page in Notion'],
			['9:41', 'slack', 'Posted a message in Slack', true],
		],
	},
	{
		agent: 'claude',
		asked: 'refund the double charge',
		calls: [
			['9:50', 'gmail', 'Read a thread in Gmail'],
			['10:01', 'stripe', 'Searched charges in Stripe'],
			['10:03', 'stripe', 'Created a refund in Stripe'],
			['10:08', 'slack', 'Posted a message in Slack'],
		],
	},
	{
		agent: 'cursor',
		asked: 'prepare the release notes',
		calls: [
			['10:14', 'linear', 'Listed issues in Linear'],
			['10:17', 'github', 'Listed merged pull requests in GitHub'],
			['10:24', 'notion', 'Created a page in Notion'],
		],
	},
	{
		agent: 'chatgpt',
		asked: 'find a time with Tom',
		calls: [
			['10:27', 'gmail', 'Read a thread in Gmail'],
			['10:31', 'googlecalendar', 'Listed events in Google Calendar'],
			['10:34', 'gmail', 'Created a draft in Gmail'],
		],
	},
	{
		agent: 'claude',
		asked: 'write up the outage',
		calls: [
			['10:38', 'slack', 'Read a thread in Slack'],
			['10:43', 'github', 'Read a pull request in GitHub'],
			['10:47', 'linear', 'Read an issue in Linear'],
			['10:52', 'notion', 'Created a page in Notion'],
		],
	},
];
const minute = (at: string) => {
	const [hours, minutes] = at.split(':').map(Number);
	return hours * 60 + minutes;
};
const start = minute('9:00');
// A phone shows the first hour.
const phoneEnd = '10:00';
const endOf = (run: (typeof runs)[number]) =>
	minute(run.calls[run.calls.length - 1][0]);
const failure = runs.findIndex((run) => run.calls.some((call) => call[3]));

function Chart({
	small,
	chosen,
	agent,
	choose,
}: {
	small: boolean;
	chosen: number;
	agent: Agent | null;
	choose: (run: number) => void;
}) {
	const width = small ? 340 : 1240;
	const left = small ? 34 : 128;
	const row = small ? 40 : 52;
	const top = 32;
	const end = minute(small ? phoneEnd : '11:00');
	const bottom = top + row * (stations.length - 1);
	const x = (at: number) =>
		+(left + ((at - start) / (end - start)) * (width - left)).toFixed(2);
	const y = (app: string) =>
		top + stations.findIndex(([id]) => id === app) * row;
	const minutes = Array.from(
		{ length: (end - start) / 2 + 1 },
		(_, i) => start + i * 2,
	);
	const rulings = (step: (at: number) => boolean) =>
		minutes
			.filter(step)
			.map((at) => `M${x(at)} ${top}V${bottom}`)
			.join('');
	return (
		<svg
			className={'as-draft iron ' + (small ? 'iron-tall' : 'iron-wide')}
			viewBox={`0 0 ${width} ${bottom + 14}`}
			role="group"
			aria-label="Two hours of work by three agents, drawn as a train timetable"
		>
			<g strokeLinecap="butt">
				<path d={rulings((at) => at % 10 !== 0)} className="tt-minute" />
				<path
					d={rulings((at) => at % 10 === 0 && at % 30 !== 0)}
					className="tt-ten"
				/>
				<path d={rulings((at) => at % 30 === 0)} className="tt-half" />
				<path
					className="tt-line"
					d={stations
						.map(
							([id]) =>
								`M${left} ${y(id)}H${width}M${left} ${y(id) + 3}H${width}`,
						)
						.join('')}
				/>
			</g>
			{minutes
				.filter((at) => at % 30 === 0)
				.map((at) => (
					<text
						key={at}
						x={x(at)}
						y="13"
						textAnchor={at === start ? 'start' : at === end ? 'end' : 'middle'}
					>
						{Math.floor(at / 60)}:{String(at % 60).padStart(2, '0')}
					</text>
				))}
			{stations.map(([id, name]) => (
				<g key={id}>
					<rect
						className="tt-plate"
						x="-3"
						y={y(id) - 14}
						width="28"
						height="28"
					/>
					<image href={'/marks/' + id} y={y(id) - 11} width="22" height="22" />
					{!small && (
						<text x="35" y={y(id) + 5.5}>
							{name}
						</text>
					)}
				</g>
			))}
			{runs.map((run, i) => {
				if (endOf(run) > end) return null;
				const points = run.calls.map(([at, app]) => [x(minute(at)), y(app)]);
				const line = 'M' + points.map((p) => p.join(' ')).join('L');
				return (
					<g
						key={run.asked}
						className={'tt-run tt-' + run.agent}
						data-on={chosen === i}
						data-away={agent !== null && agent !== run.agent}
						role="button"
						tabIndex={agent !== null && agent !== run.agent ? -1 : 0}
						aria-pressed={chosen === i}
						aria-label={agents[run.agent] + ': ' + run.asked}
						onClick={() => choose(i)}
						onPointerEnter={(e) => e.pointerType === 'mouse' && choose(i)}
						onFocus={() => choose(i)}
						onKeyDown={(e) => {
							if (e.key !== 'Enter' && e.key !== ' ') return;
							e.preventDefault();
							choose(i);
						}}
					>
						<path d={line} className="tt-touch" />
						<path d={line} className="tt-track" pathLength="1" />
						{run.calls.map(([at, app, , failed]) => (
							<g key={at} transform={`translate(${x(minute(at))} ${y(app)})`}>
								<circle className="tt-stop" r={failed ? 9 : 5.4} />
								{failed && <path d="M-3.6 -3.6l7.2 7.2m0 -7.2l-7.2 7.2" />}
							</g>
						))}
					</g>
				);
			})}
		</svg>
	);
}

export function Timetable() {
	const [chosen, setChosen] = useState(failure);
	const [agent, setAgent] = useState<Agent | null>(null);
	// On a phone, never keep a run chosen that its shorter chart leaves out: take
	// the first one of the same agent.
	useEffect(() => {
		const phone = matchMedia('(max-width: 820px)');
		const fit = () => {
			if (!phone.matches) return;
			const fits = (run: Run) => endOf(run) <= minute(phoneEnd);
			setChosen((one) =>
				fits(runs[one])
					? one
					: runs.findIndex((run) => run.agent === runs[one].agent && fits(run)),
			);
		};
		fit();
		phone.addEventListener('change', fit);
		return () => phone.removeEventListener('change', fit);
	}, []);
	const run = runs[chosen];
	const end: Outcome = run.calls.some((call) => call[3]) ? 'Failed' : 'Done';
	return (
		<div className="tt">
			<Choices
				label="Show one agent"
				options={[
					{ name: 'All agents' },
					...ids.map((id) => ({
						name: agents[id],
						mark: <AgentMark id={id} />,
					})),
				]}
				chosen={agent ? ids.indexOf(agent) + 1 : 0}
				pick={(i) => {
					const id = ids[i - 1] ?? null;
					setAgent(id);
					if (id && run.agent !== id)
						setChosen(runs.findIndex((r) => r.agent === id));
				}}
			/>
			{[false, true].map((small) => (
				<Chart
					key={String(small)}
					small={small}
					chosen={chosen}
					agent={agent}
					choose={setChosen}
				/>
			))}
			<div className="tt-said" aria-live="polite">
				<span className="tt-who">
					<AgentMark id={run.agent} />
				</span>
				<div>
					<strong>“{run.asked}”</strong>
					<ol>
						{run.calls.map(([at, , did, bad]) => (
							<li key={at}>
								<time>{at}</time>
								{did}
								{bad && <em>Failed</em>}
							</li>
						))}
					</ol>
				</div>
				<Tag>{end}</Tag>
			</div>
			<p className="iron-note">Example data.</p>
		</div>
	);
}
