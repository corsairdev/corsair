'use client';

import { useState } from 'react';
import { AgentMark } from '../kit/agent-mark';
import { Ask, Bench } from '../kit/bench';
import { Choices } from '../kit/choices';
import { Answer } from '../kit/kit';

// Everything that happened to one issue, one call at a time.
const calls = [
	{
		agent: 'Claude',
		id: 'claude',
		did: 'Closed it',
		title: 'Claude closed LIN-482',
		at: 'Monday, 10:02',
		asked: 'Close the issues that Friday’s release fixed.',
		change: 'In review → Done',
		next: 'The fix shipped, so the change was right at the time.',
		calls: [
			{
				app: 'github',
				call: 'pullRequests.get',
				did: 'Read the merged pull request',
			},
			{ app: 'linear', call: 'issues.update', did: 'Changed the status' },
		],
	},
	{
		agent: 'ChatGPT',
		id: 'chatgpt',
		did: 'Read it',
		title: 'ChatGPT read LIN-482',
		at: 'Tuesday, 09:15',
		asked: 'Is the checkout bug fixed?',
		change: 'Nothing. It only read the issue.',
		next: 'You can rule this one out.',
		calls: [
			{ app: 'linear', call: 'issues.search', did: 'Found the issue' },
			{ app: 'linear', call: 'issues.get', did: 'Read the issue' },
		],
	},
	{
		agent: 'Cursor',
		id: 'cursor',
		did: 'Reopened it',
		title: 'Cursor reopened LIN-482',
		at: 'Tuesday, 14:16',
		asked: 'Checkout still fails on mobile. Put the bug back in progress.',
		change: 'Done → In progress',
		next: 'This is the one. Someone asked for it, and the reason is here.',
		calls: [
			{ app: 'linear', call: 'issues.get', did: 'Read the issue' },
			{ app: 'linear', call: 'issues.update', did: 'Changed the status' },
		],
	},
];

export function AgentTrace() {
	const [open, setOpen] = useState(2);
	const [then, setThen] = useState(0);
	const call = calls[open];
	const advice = [
		'Nothing to do. The call says who asked for it and why.',
		call.change.includes('→')
			? 'Ask any agent to set LIN-482 back to “' +
				call.change.split(' →')[0] +
				'”. Name the issue, so it changes only that one.'
			: 'There is nothing to undo. This call only read the issue.',
		'Remove ' +
			call.agent +
			' from your link’s sign-in list. It must sign in again to use your apps.',
	];
	return (
		<Bench
			choices={
				<>
					<Ask label="Calls about LIN-482">
						<Choices
							label="Calls about LIN-482"
							options={calls.map(({ did, id }) => ({
								name: did,
								mark: <AgentMark id={id} />,
							}))}
							chosen={open}
							pick={setOpen}
						/>
						<p>{call.next}</p>
					</Ask>
					<Ask label="What do you want to do about it?">
						<Choices
							label="What next"
							options={['Keep it', 'Undo it', 'End the sign-in'].map(
								(name) => ({ name }),
							)}
							chosen={then}
							pick={setThen}
						/>
						<p>{advice[then]}</p>
					</Ask>
				</>
			}
		>
			<Answer
				app="linear"
				title={call.title}
				kind="Example call"
				calls={call.calls}
				rows={[
					['What you asked', '“' + call.asked + '”'],
					['What changed', call.change],
					['Who and when', call.agent + ' · ' + call.at],
				]}
			/>
		</Bench>
	);
}
