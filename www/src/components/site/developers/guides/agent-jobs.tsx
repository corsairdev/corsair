'use client';

import { useState } from 'react';
import { Choices } from '../../kit/choices';
import { Code } from '../../kit/code';
import { Prompt } from '../../kit/kit';
import { discover } from './agent-code';

const jobs = [
	{
		name: 'Sales brief',
		request:
			'What should I know before my 10 o’clock with Northwind? Include the open deal and anything we promised by email.',
		operations: [
			'googlecalendar.api.events.getMany',
			'gmail.api.threads.list',
			'gmail.api.threads.get',
			'hubspot.api.companies.searchByDomain',
			'hubspot.api.deals.search',
		],
		policy:
			'Set all three plugins to readonly. Ask for a link or a date beside each claim, so the salesperson can check it.',
	},
	{
		name: 'Duplicate issues',
		request:
			'Is #458 the same bug as #12? If it is, link to #12 and close #458.',
		operations: [
			'github.api.issues.get',
			'github.api.comments.listForIssue',
			'github.api.issues.createComment',
			'github.api.issues.update',
		],
		policy:
			'Use strict. Test two issues with similar titles and different causes. Both must stay open.',
	},
	{
		name: 'Stalled work',
		request:
			'Find issues in progress with no update for a week. Ask each owner what’s blocking them.',
		operations: [
			'linear.api.issues.list',
			'linear.api.issues.get',
			'linear.api.comments.list',
			'linear.api.comments.create',
		],
		policy:
			'Use strict and read the comments first. The agent must skip an issue if someone has already asked.',
	},
	{
		name: 'Release notes',
		request:
			'Summarize the pull requests we merged this week. Group them by customer impact and post the list in #releases.',
		operations: [
			'github.api.pullRequests.list',
			'github.api.pullRequests.get',
			'slack.api.channels.list',
			'slack.api.messages.post',
		],
		policy:
			'Keep Slack on strict. A closed pull request without a merge date must stay out of the list.',
	},
];

const list = (operations: string[]) =>
	`const operations = [\n${operations.map((name) => `  '${name}',`).join('\n')}\n];`;

// What changes in the agent when its job changes: the request, the operation
// list and the rule. The last choice has no list.
export function Jobs() {
	const [at, setAt] = useState(0);
	return (
		<div className="cg-jobs">
			<Choices
				label="Job"
				options={[...jobs, { name: 'Any question' }]}
				chosen={at}
				pick={setAt}
			/>
			{jobs.map(({ name, request, operations, policy }, i) => (
				<div key={name} className="cg" hidden={at !== i}>
					<Prompt title="A user asks" text={request} note={policy} />
					<Code
						file="src/server/agent.ts"
						line="The new operation list. Add the plugins to corsair.ts too."
						code={list(operations)}
					/>
				</div>
			))}
			<div className="cg" hidden={at !== jobs.length}>
				<div className="k-panel cg-care">
					<h3>Only use this with people you trust.</h3>
					<p>
						The model gets three tools. One lists operations, one shows their
						arguments and one runs a script.
					</p>
					<p>
						The script runs inside your Node.js process without a sandbox. It
						can reach environment variables and the tenant’s saved credentials.
						Read-only mode limits calls to apps, but nothing else in the script.
					</p>
					<p>
						For public users, or text from strangers, use a fixed operation
						list.
					</p>
				</div>
				<Code
					file="src/server/discover.ts"
					line="Install @corsair-dev/mcp and use these in place of the tools in agent.ts."
					code={discover}
				/>
			</div>
		</div>
	);
}
