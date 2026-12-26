'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { ProductPlate } from '../drawing/product-plate';
import { AgentMark } from '../kit/agent-mark';
import { AppMark } from '../kit/app-mark';
import { Choices } from '../kit/choices';
import { Outcomes, Switches } from '../kit/rows';
import type { Item } from '../kit/slip';
import { Asked, Slip } from '../kit/slip';
import { slips } from '../kit/slips';
import { Agents } from '../products/product-drawings';
import { Story } from './story';

// The three agents in the visitors' book, in the order they signed.
const signed: {
	name: string;
	mark: ReactNode;
	app: string;
	did: string;
	call: string;
	asked: string;
	at: string;
	end: string;
	// What it read or changed.
	left: Item;
}[] = [
	{
		name: 'Claude',
		mark: <AgentMark id="claude" />,
		app: 'slack',
		did: 'Read #launch',
		call: 'channels.getHistory',
		asked: 'What did #launch decide?',
		at: '9:14 AM',
		end: 'Done',
		left: slips.slack[0],
	},
	{
		name: 'ChatGPT',
		mark: <AgentMark id="chatgpt" />,
		app: 'gmail',
		did: 'Sent the launch date',
		call: 'messages.send',
		asked: 'Email Ren the launch date.',
		at: '9:41 AM',
		end: 'Failed',
		left: {
			app: 'gmail',
			place: 'Not sent',
			kind: 'mail',
			from: 'To Ren Ito',
			subject: 'We launch on Thursday',
			text: 'The launch is at 10 AM.',
		},
	},
	{
		name: 'Cursor',
		mark: <AgentMark id="cursor" />,
		app: 'linear',
		did: 'Reopened LIN-482',
		call: 'issues.update',
		asked: 'Put the checkout bug back in progress.',
		at: '2:16 PM',
		end: 'Done',
		left: {
			app: 'linear',
			place: 'Northpine',
			kind: 'issue',
			ref: 'LIN-482',
			title: 'Checkout bug on phones',
			was: 'Closed',
			is: 'In progress',
		},
	},
];
const bookIcons = {
	find: 'M10.5 17a6.5 6.5 0 1 0 0-13a6.5 6.5 0 0 0 0 13M15.5 15.500L20 20',
	check: 'M5 4h14v16H5ZM8.5 12.500l2.5 2.500l4.5-5',
	end: 'M10 4H5v16h5M14 8l4 4l-4 4M18 12H9',
};
export function AgentsStory() {
	const [open, setOpen] = useState(0);
	const [row, setRow] = useState(2);
	const [here, setHere] = useState([true, true, true]);
	const call = signed[row];
	const gone = here.flatMap((is, i) => (is ? [] : [i]));
	return (
		<Story
			open={open}
			setOpen={setOpen}
			title="See what each agent did."
			lead="When something changes and you don’t know why, look up the call. You see which agent made it and when."
			link={['Explore agents and setup guides', '/agents']}
			hint="Example data."
			figure={
				<ProductPlate label="A visitors’ book signed by Claude, ChatGPT and Cursor. The chosen agent is marked, and one that signed out is crossed out.">
					<Agents chosen={row} gone={gone} />
				</ProductPlate>
			}
			steps={[
				{
					title: 'Find the call',
					icon: bookIcons.find,
					now: call.name,
					body: (
						<>
							<Choices
								label="Calls"
								options={signed.map(({ did, mark: logo }) => ({
									name: did,
									mark: logo,
								}))}
								chosen={row}
								pick={setRow}
							/>
							<Asked logo={call.mark}>{call.asked}</Asked>
							<Slip item={call.left} note={call.at} />
						</>
					),
				},
				{
					title: 'Check how it ended',
					icon: bookIcons.check,
					now: call.end,
					body: (
						<>
							<Outcomes
								rows={[
									{
										name: call.did,
										mark: <AppMark id={call.app} />,
										is: call.end,
									},
								]}
							/>
							<p>
								{call.end === 'Failed'
									? 'It failed. Look in the app first, then ask again.'
									: 'It worked. Open the call to see the exact input and answer.'}{' '}
								<code>{call.call}</code>
							</p>
						</>
					),
				},
				{
					title: 'End a session',
					icon: bookIcons.end,
					now: here.filter(Boolean).length + ' signed in',
					body: (
						<>
							<Switches
								label="Signed in"
								options={signed}
								on={here}
								flip={(i) => setHere(here.map((is, j) => (j === i ? !is : is)))}
							/>
							<p aria-live="polite">
								{gone.length === 0
									? 'Turn one off and it loses access to your apps.'
									: gone.map((i) => signed[i].name).join(' and ') +
										' must sign in again to use your apps.'}
							</p>
						</>
					),
				},
			]}
		/>
	);
}
