'use client';

import { useState } from 'react';
import { ProductPlate } from '../drawing/product-plate';
import { AgentMark, agentLogo } from '../kit/agent-mark';
import { Choices } from '../kit/choices';
import { Switches } from '../kit/rows';
import type { Item } from '../kit/slip';
import { Slip } from '../kit/slip';
import { Board } from '../products/product-drawings';
import { Story } from './story';

const tasks: { name: string; post: Item; result: string }[] = [
	{
		name: 'Brief',
		post: {
			app: 'notion',
			place: 'Write the launch brief',
			kind: 'message',
			who: 'Maya',
			at: 'with Claude',
			text: 'One page. Put the open questions first.',
		},
		result: 'The brief is in Notion, with three open questions.',
	},
	{
		name: 'Login bug',
		post: {
			app: 'github',
			place: 'Fix the login loop, #317',
			kind: 'message',
			who: 'Eli',
			at: 'with Codex',
			text: 'It happens in Safari with a new account.',
		},
		result: 'Fixed in release 4.12. Support can tell the customer.',
	},
	{
		name: 'Refund',
		post: {
			app: 'stripe',
			place: 'Refund order 751',
			kind: 'message',
			who: 'Ren',
			at: 'with ChatGPT',
			text: 'The customer paid twice. Refund the second one.',
		},
		result: 'Refunded on Tuesday. The customer has the receipt.',
	},
];
const takers = [
	{ name: 'Claude', id: 'claude' },
	{ name: 'ChatGPT', id: 'chatgpt' },
	{ name: 'Codex', id: 'codex' },
];
const boardIcons = {
	post: 'M5 4h14v10l-5 6H5ZM14 20v-6h5M8.5 8.500h7M8.5 12h4',
	claim: 'M12 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8M4.5 20c0-7.5 15-7.5 15 0',
	done: 'M4 12.500l5 5L20 6.5',
};
export function BoardStory() {
	const [open, setOpen] = useState(0);
	const [note, setNote] = useState(1);
	const [who, setWho] = useState<(number | undefined)[]>([undefined, 0, 1]);
	const [done, setDone] = useState([false, false, true]);
	const taker = who[note];
	return (
		<Story
			open={open}
			setOpen={setOpen}
			title="Keep your agents in sync."
			lead="Agents check one board before they start. No two do the same job, and the result is there for the next one."
			link={['Explore the team board', '/board']}
			hint="Example data."
			figure={
				<ProductPlate label="A pinboard with three notes: a brief, a login bug and a refund. A note shows who took it, and a check mark when it is done.">
					<Board
						chosen={note}
						claims={who.map((i) =>
							i === undefined ? undefined : agentLogo(takers[i].id),
						)}
						finished={done}
					/>
				</ProductPlate>
			}
			steps={[
				{
					title: 'Post the task',
					icon: boardIcons.post,
					now: tasks[note].name,
					body: (
						<>
							<Choices
								label="Task"
								options={tasks}
								chosen={note}
								pick={setNote}
							/>
							<Slip item={tasks[note].post} note="On the board" />
						</>
					),
				},
				{
					title: 'Claim it',
					icon: boardIcons.claim,
					now: taker === undefined ? 'No one yet' : takers[taker].name,
					body: (
						<>
							<Choices
								label="Who takes it"
								options={takers.map(({ name, id }) => ({
									name,
									mark: <AgentMark id={id} />,
								}))}
								chosen={taker}
								pick={(i) => setWho(who.map((w, j) => (j === note ? i : w)))}
							/>
							<p aria-live="polite">
								{taker === undefined
									? 'No one has it. The first agent that claims it does the work.'
									: takers[taker].name +
										' has it. The others see that and pick something else.'}
							</p>
						</>
					),
				},
				{
					title: 'Leave the result',
					icon: boardIcons.done,
					now: done[note] ? 'Done' : 'Open',
					body: (
						<>
							<Switches
								label="Status"
								options={[{ name: tasks[note].name + ' is done' }]}
								on={[done[note]]}
								flip={() => setDone(done.map((d, j) => (j === note ? !d : d)))}
							/>
							<p aria-live="polite">
								{done[note]
									? tasks[note].result
									: 'Still open. The next agent reads the thread and goes on from there.'}
							</p>
						</>
					),
				},
			]}
		/>
	);
}
