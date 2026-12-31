'use client';

import { useState } from 'react';
import { AppMark } from '../kit/app-mark';
import { Choices } from '../kit/choices';
import { Outcomes, Switches } from '../kit/rows';
import { modes } from '../products/access-modes';
import { KeyBox } from './key-box';
import { Story } from './story';

// What the agent asked for, and what stays in the box. Each has one thing to
// read and one change, with its real risk.
const requests = [
	{
		id: 'stripe',
		name: 'Stripe',
		read: 'The $49 charge and its date',
		key: 'Your Stripe API key',
		look: 'Look up the charge',
		change: 'Refund the charge',
		risk: 2,
	},
	{
		id: 'gmail',
		name: 'Gmail',
		read: 'The thread with Maya',
		key: 'Your Google sign-in',
		look: 'Read the thread',
		change: 'Email Maya',
		risk: 1,
	},
	{
		id: 'github',
		name: 'GitHub',
		read: 'Issue #214 and its comments',
		key: 'Your GitHub token',
		look: 'Read the issue',
		change: 'Close the issue',
		risk: 1,
	},
];
const boxIcons = {
	limit:
		'M12 3l8 3v6c0 5-3.5 7.7-8 9c-4.5-1.3-8-4-8-9V6ZM8.6 12l2.5 2.500l4.5-5',
	lock: 'M8 11V8a4 4 0 0 1 8 0v3M5 11h14v9H5ZM12 14.5v2.5',
	save: 'M5 7c0-3.5 14-3.5 14 0s-14 3.5-14 0M5 7v10c0 3.5 14 3.5 14 0V7M5 12c0 3.5 14 3.5 14 0',
};
export function SecurityStory() {
	const [open, setOpen] = useState(0);
	const [turn, setTurn] = useState(0);
	const [mode, setMode] = useState(0);
	const [saved, setSaved] = useState(false);
	const { name, read, key, look, change, risk } = requests[turn];
	return (
		<Story
			open={open}
			setOpen={setOpen}
			title="What can your agent see?"
			lead="It sees the answer to a call. It never sees your password, your token or your key."
			link={['How security works', '/security']}
			hint="Example data."
			figure={<KeyBox turn={turn} />}
			steps={[
				{
					title: 'Keep the key locked',
					icon: boxIcons.lock,
					now: name,
					body: (
						<>
							<Choices
								label="App"
								options={requests.map((one) => ({
									name: one.name,
									mark: <AppMark id={one.id} />,
								}))}
								chosen={turn}
								pick={setTurn}
							/>
							<Outcomes
								rows={[
									{ name: read, is: 'Visible' },
									{ name: key, is: 'Locked' },
								]}
							/>
						</>
					),
				},
				{
					title: 'Decide what can change',
					icon: boxIcons.limit,
					now: modes[mode].name,
					body: (
						<>
							<Choices
								label="Rule"
								options={modes}
								chosen={mode}
								pick={setMode}
							/>
							<Outcomes
								rows={[
									{ name: look, is: modes[mode].actions[0] },
									{ name: change, is: modes[mode].actions[risk] },
								]}
							/>
						</>
					),
				},
				{
					title: 'Choose what is saved',
					icon: boxIcons.save,
					now: saved ? 'My GitHub repo' : 'Nothing',
					body: (
						<>
							<Switches
								label="Saving"
								options={[
									{
										name: 'Save files to my GitHub repo',
										mark: <AppMark id="github" />,
									},
								]}
								on={[saved]}
								flip={() => setSaved(!saved)}
							/>
							<p aria-live="polite">
								{saved
									? 'Files your agent reads from an app go to a repo you own.'
									: 'Your agent reads a file and answers. Nothing goes to your repo.'}
							</p>
						</>
					),
				},
			]}
		/>
	);
}
