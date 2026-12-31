'use client';

import { useState } from 'react';
import { AppMark } from '../kit/app-mark';
import { Ask, Bench } from '../kit/bench';
import { Choices } from '../kit/choices';
import { Answer } from '../kit/kit';
import { Switches } from '../kit/rows';

// The first source holds the answer. Without its app, the question stays open.
// The second one can add to it: what it adds, and what is left without it.
const demos: {
	label: string;
	question: string;
	answer: string;
	second?: [adds: string, without: string];
	gap: string;
	sources: [id: string, name: string, found: string][];
}[] = [
	{
		label: 'Find a promise',
		question: 'What did we promise Acme on pricing?',
		answer: 'You told Acme you’d hold the price until March.',
		gap: 'I can’t find a promise to Acme in these apps.',
		sources: [
			['gmail', 'Gmail', 'Acme renewal: “We’ll hold the price until March.”'],
			['slack', 'Slack', '#deals: “Acme wants two years.”'],
			['notion', 'Notion', 'Call notes, last edited by Sam.'],
		],
	},
	{
		label: 'Prepare for a call',
		question: 'What do I need for my next call?',
		answer: 'It’s with Maya at 2 pm, about the renewal.',
		second: ['She asked about a longer term.', ''],
		gap: 'I can’t see your calendar, so I don’t know which call is next.',
		sources: [
			['googlecalendar', 'Google Calendar', 'Renewal call with Maya, 2 pm.'],
			['gmail', 'Gmail', 'Contract renewal: Maya asks about a longer term.'],
			[
				'notion',
				'Notion',
				'Notes from the last call, with two open questions.',
			],
		],
	},
	{
		label: 'Trace a bug',
		question: 'Which bug is blocking CSV exports?',
		answer: 'The CSV export times out.',
		second: [
			'The fix is in an open pull request.',
			'Somebody is working on it.',
		],
		gap: 'I can’t see your issues, so I don’t know which bug it is.',
		sources: [
			['linear', 'Linear', 'CSV export times out. In progress.'],
			['github', 'GitHub', 'Stream large CSV exports. Open pull request.'],
			['slack', 'Slack', '#support: “Export stuck again”, two reports.'],
		],
	},
];
const list = new Intl.ListFormat('en-US');

export function SearchExample() {
	const [topic, choose] = useState(0);
	const [on, setOn] = useState([true, true, true]);
	const { question, answer, second, gap, sources } = demos[topic];
	const full = [answer, second?.[on[1] ? 0 : 1]].filter(Boolean).join(' ');
	const searched = sources.filter((_, i) => on[i]);
	return (
		<Bench
			tall={480}
			choices={
				<>
					<Ask label="Your question">
						<Choices
							label="Example questions"
							options={demos.map(({ label }) => ({ name: label }))}
							chosen={topic}
							pick={(i) => {
								choose(i);
								setOn([true, true, true]);
							}}
						/>
					</Ask>
					<Ask label="Apps on your link">
						<Switches
							label="Apps on your link"
							options={sources.map(([id, name]) => ({
								name,
								mark: <AppMark id={id} />,
							}))}
							on={on}
							flip={(i) => setOn(on.map((is, j) => (i === j ? !is : is)))}
						/>
					</Ask>
				</>
			}
		>
			<Answer
				title={question}
				calls={
					searched.length
						? [
								{
									call: 'search',
									did:
										'Searched ' + list.format(searched.map(([, name]) => name)),
								},
							]
						: []
				}
				rows={[
					[
						'Answer',
						!searched.length
							? 'No app is on your link, so there is nothing to search.'
							: on[0]
								? full
								: gap,
					],
					...searched.map(
						([, name, found]) => ['Found in ' + name, found] as const,
					),
				]}
			/>
		</Bench>
	);
}
