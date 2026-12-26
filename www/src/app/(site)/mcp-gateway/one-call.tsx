'use client';

import { useState } from 'react';
import { Ask, Bench } from '@/components/site/kit/bench';
import { Choices } from '@/components/site/kit/choices';
import type { Outcome } from '@/components/site/kit/kit';
import { Steps } from '@/components/site/kit/kit';
import { modes } from '@/components/site/products/access-modes';

const rule: Record<string, string> = {
	Runs: ' lets a delete run without asking.',
	'Ask first': ' asks you before a delete.',
	Blocked: ' refuses a delete.',
};

// One request from start to end. The rule you pick decides how far it goes.
export function OneCall() {
	const [mode, setMode] = useState(1);
	const { name, note, actions } = modes[mode];
	const is = actions[2] as Outcome;
	return (
		<Bench
			choices={
				<Ask label="The rule on your link">
					<Choices label="Rule" options={modes} chosen={mode} pick={setMode} />
					<p>{note}</p>
				</Ask>
			}
		>
			<div className="gw-call">
				<Steps
					steps={[
						{
							title: 'Your agent asks',
							body: 'It finds the action it needs and sends the call to Corsair.',
							call: {
								app: 'googlecalendar',
								name: 'Google Calendar',
								call: 'events.delete',
							},
						},
						{
							title: 'Corsair checks your rule',
							body: name + rule[is],
							is,
						},
						...(is === 'Blocked'
							? [
									{
										title: 'The meeting stays',
										body: 'Google never receives the call. Your agent tells you why it stopped.',
									},
								]
							: [
									...(is === 'Ask first'
										? [
												{
													title: 'You decide',
													body: 'A page shows the event, Thursday 14:00. You approve this one call, or deny it.',
												},
											]
										: []),
									{
										title: 'Corsair makes the call',
										body: 'It adds your Google sign-in. Your agent never sees it.',
									},
									{
										title: 'You can look it up',
										body: 'Activity shows the agent, the action and how it ended.',
										is: 'Done' as Outcome,
									},
								]),
					]}
				/>
			</div>
		</Bench>
	);
}
