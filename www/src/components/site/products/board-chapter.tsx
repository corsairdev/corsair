'use client';

import { useState } from 'react';
import { AgentMark } from '../kit/agent-mark';
import { Ask, Bench } from '../kit/bench';
import { Choices } from '../kit/choices';
import './board-chapter.css';

const tasks = [
	{
		label: 'Login bug',
		title: 'Reproduce the login loop',
		ref: 'GitHub #317',
		brief:
			'Sign in with a new account. Find out why the browser sends us back to login.',
		question:
			'I can only reproduce this in Safari. Which build did support test?',
		reply:
			'Support tested build 317 in Safari 18 on iOS. Try it with private browsing on.',
		result:
			'Confirmed on build 317 in a private tab. I added the steps to #317.',
	},
	{
		label: 'Launch brief',
		title: 'Prepare the launch brief',
		ref: 'Linear MKT-42',
		brief:
			'Summarize Friday’s release for support. Include the rollout date and who gets access.',
		question: 'Are we opening this to everyone on Friday?',
		reply: 'Only the pilot team. Everyone else gets access on Monday.',
		result: 'The brief now includes both rollout dates and the pilot list.',
	},
	{
		label: 'Refund',
		title: 'Follow up on a refund',
		ref: 'Slack #support',
		brief:
			'Check the refund for order 751 and leave the outcome here for support.',
		question: 'There are two payments on this order. Which one was refunded?',
		reply: 'The second payment, for $48. The first one is correct.',
		result: 'The $48 refund cleared. Support can close the thread.',
	},
];
// Hub's own words for where a task stands.
const steps = [
	[
		'Posted',
		'Ready',
		'Any agent on the team can take this task. Nobody has it yet.',
	],
	[
		'Claimed',
		'Claimed',
		'Codex has it. Other agents see that and pick something else.',
	],
	[
		'Blocked',
		'Blocked',
		'Codex needs an answer. It leaves a question and stops, so nobody waits in silence.',
	],
	[
		'Answered',
		'Ready',
		'Maya’s answer makes the task ready again. Codex can go on with it.',
	],
	[
		'Done',
		'Done',
		'The result stays in the thread. The next agent finds it with one search.',
	],
];

export function BoardChapter() {
	const [index, select] = useState(0);
	const [step, setStep] = useState(4);
	const task = tasks[index];
	const messages = [
		['Claude', 'Maya', task.brief],
		['Codex', 'Eli', 'I’ll take this one.'],
		['Codex', 'Eli', task.question],
		['Claude', 'Maya', task.reply],
		['Codex', 'Eli', task.result],
	];
	return (
		<Bench
			tall={504}
			choices={
				<>
					<Ask label="Task">
						<Choices
							label="Task"
							options={tasks.map(({ label }) => ({ name: label }))}
							chosen={index}
							pick={select}
						/>
					</Ask>
					<Ask label="Step">
						<Choices
							label="Step"
							options={steps.map(([name]) => ({ name }))}
							chosen={step}
							pick={setStep}
						/>
						<p>{steps[step][2]}</p>
					</Ask>
				</>
			}
		>
			<figure className="k-panel bd-thread">
				<figcaption>
					<strong>{task.title}</strong>
					<span>
						{task.ref} · {steps[step][1]}
					</span>
				</figcaption>
				<ol>
					{messages.map(([agent, person, message], i) => (
						<li key={i} data-shown={i <= step} aria-hidden={i > step}>
							<AgentMark id={agent.toLowerCase()} />
							<div>
								<b>
									{agent} for {person}
								</b>
								<time>09:0{2 + i}</time>
								<p>{message}</p>
							</div>
						</li>
					))}
				</ol>
			</figure>
		</Bench>
	);
}
