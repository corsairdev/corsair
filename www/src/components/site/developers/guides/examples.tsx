'use client';

import { useState } from 'react';
import { Choices } from '../../kit/choices';
import { Answer } from '../../kit/kit';

const runs = [
	{
		name: 'Agent',
		start: 'Someone writes in Slack',
		says: 'The CSV export drops the last row.',
		app: 'github',
		title: 'Issue #458 matches',
		calls: [
			{
				app: 'slack',
				call: 'channels.getReplies',
				did: 'Read the thread',
			},
			{ app: 'github', call: 'search.issues', did: 'Search open issues' },
		],
		rows: [
			['It proposes', 'A comment on #458 with the steps from Slack.'],
			['It waits', 'You approve each change before it runs.'],
		],
	},
	{
		name: 'Knowledge base',
		start: 'Someone asks a question',
		says: 'What could block the Atlas launch?',
		app: 'slack',
		title: 'Two sources, each with a link',
		calls: [
			{
				app: 'github',
				call: 'db.issues.search',
				did: 'Search issue titles',
			},
			{ app: 'slack', call: 'db.messages.search', did: 'Search messages' },
		],
		rows: [
			['GitHub #458', 'Atlas export drops a row.'],
			['Slack message', 'Atlas launch waits on the export fix.'],
		],
	},
	{
		name: 'Dashboard',
		start: 'Someone presses a button',
		says: 'Close #458 in the review queue.',
		app: 'github',
		title: '#458 is closed',
		calls: [
			{ app: 'github', call: 'issues.update', did: 'Close the issue' },
			{
				app: 'github',
				call: 'db.issues.search',
				did: 'Read the queue again',
			},
		],
		rows: [
			['In GitHub', 'The issue is closed.'],
			['In your app', 'CSV export drops a row leaves the queue.'],
		],
	},
	{
		name: 'Workflow',
		start: 'Something happens in GitHub',
		says: 'A maintainer merges “Fix CSV export”.',
		app: 'slack',
		title: 'Posted in #releases',
		calls: [
			{
				app: 'github',
				call: 'pullRequest.closed',
				did: 'GitHub sends the event',
			},
			{ app: 'slack', call: 'messages.post', did: 'Post the note' },
		],
		rows: [
			['Message', 'Merged Fix CSV export'],
			['Next line', 'A link to the pull request.'],
		],
	},
] as const;

// What starts each guide, and what comes out of it.
export function GuideRuns() {
	const [at, setAt] = useState(0);
	return (
		<div className="cg-jobs cg-runs">
			<Choices label="Guide" options={[...runs]} chosen={at} pick={setAt} />
			<div className="cg-cases">
				{runs.map(({ name, start, says, calls, ...run }, i) => (
					<div
						key={name + (at === i)}
						className="cg"
						data-on={at === i}
						inert={at !== i}
					>
						<figure className="k-panel k-prompt">
							<figcaption>
								<strong>{start}</strong>
							</figcaption>
							<blockquote>{says}</blockquote>
						</figure>
						<Answer {...run} calls={[...calls]} kind="Example run" />
					</div>
				))}
			</div>
		</div>
	);
}
