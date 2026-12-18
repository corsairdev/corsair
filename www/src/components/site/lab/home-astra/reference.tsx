'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { Copy } from '../home/controls';
import { Insignia } from '../home/marks';

const install = 'npm install corsair @corsair-dev/github better-sqlite3';
const samples = [
	[
		'Configure',
		`import Database from 'better-sqlite3';
import { createCorsair } from 'corsair';
import { github } from '@corsair-dev/github';

export const corsair = createCorsair({
  plugins: [github({ authType: 'managed' })],
  database: new Database('corsair.db'),
  kek: process.env.CORSAIR_KEK!,
  multiTenancy: true,
  hub: {
    projectApiKey: process.env.CORSAIR_API_KEY!,
    signingSecret: process.env.CORSAIR_SIGNING_SECRET!,
  },
});`,
	],
	[
		'Connect',
		`import { corsair } from './corsair';

// Example tenant
const { connectUrl } =
  await corsair.manage.connect.createLink({
    plugin: 'github',
    tenantId: 'acme',
  });

// Redirect the user to connectUrl.`,
	],
	[
		'Call',
		`import { corsair } from './corsair';

// After the user connects GitHub
const user = corsair.withTenant('acme');

const repos =
  await user.github.api.repositories.list({});`,
	],
];
function highlight(text: string) {
	const pieces = text.split(
		/(\/\/[^\n]+|'[^']+'|\b(?:const|import|from|await|export|true|new)\b)/g,
	);
	let position = 0;
	return pieces.map((piece) => {
		position += piece.length;
		if (!piece) return null;
		if (piece.startsWith('//')) return <span key={position}>{piece}</span>;
		if (piece.startsWith("'")) return <b key={position}>{piece}</b>;
		if (/^\w+$/.test(piece)) return <em key={position}>{piece}</em>;
		return piece;
	});
}
export function QuickStart() {
	const [sample, select] = useState(samples[0]);
	return (
		<div className="ra-ink ra-code" data-lead="">
			<div className="ra-legend" role="group" aria-label="SDK example">
				{samples.map((item) => (
					<button
						type="button"
						key={item[0]}
						onClick={() => select(item)}
						aria-pressed={sample === item}
					>
						{item[0]}
					</button>
				))}
				<Copy text={sample[1]} key={sample[0]} label="Copy code" />
			</div>
			<pre>
				<code>{highlight(sample[1])}</code>
			</pre>
			<div className="ra-install">
				<code>{install}</code>
				<Copy text={install} label="Copy" />
			</div>
		</div>
	);
}

const requests = [
	{
		title: 'Inbox',
		apps: ['gmail'],
		prompt:
			'Find unread Gmail messages that need a reply. Draft a response to each and leave them unsent.',
	},
	{
		title: 'Standup',
		apps: ['github', 'slack'],
		prompt:
			'Find yesterday’s merged pull requests on GitHub. Draft a summary for Slack, grouped by project, with links.',
	},
	{
		title: 'Bug report',
		apps: ['slack', 'linear'],
		prompt:
			'Ask me for a Slack thread link. Turn the bug report into a Linear issue and reply in the thread with the issue link.',
	},
];
export function Examples() {
	const [job, pick] = useState(requests[1]);
	return (
		<section id="examples" className="ra-warm">
			<div className="as-width">
				<h2>What would you ask?</h2>
				<p>Copy a request into your agent.</p>
				<div className="ra-ticket" data-lead="">
					<div className="ra-titles" role="group" aria-label="Request examples">
						{requests.map((x) => (
							<button
								type="button"
								key={x.title}
								aria-pressed={x === job}
								onClick={() => pick(x)}
							>
								{x.title}
							</button>
						))}
					</div>
					<div className="ra-prompt">
						<blockquote aria-live="polite">{job.prompt}</blockquote>
						<div>
							{job.apps.map((x) => (
								<Insignia key={x} app={x} />
							))}
							<Copy text={job.prompt} key={job.title} label="Copy request" />
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

// Verified on 18 December after the metering change. These are unit
// rates, not the temporary holds placed while requests are running.
const prices = [
	['TinyFish', 'Web search', 10],
	['Reducto', 'PDF page', 10],
	['Apollo', 'People search', 10],
	['Apollo', 'Person enriched', 40],
	['Firecrawl', 'Firecrawl credit', 10],
] as const;
export function Prices() {
	const [budget, choose] = useState(1000);
	return (
		<section id="pricing">
			<div className="as-width ra-split">
				<div>
					<span className="as-sign">Pricing</span>
					<h2>
						One balance for
						<br />
						paid APIs.
					</h2>
					<p>
						Start free. Optional APIs use Corsair’s keys and draw from one
						credit balance.
					</p>
					<label className="ra-budget">
						Example budget
						<select
							// The parent lab listens for arrow and number shortcuts on window.
							onKeyDown={(event) => event.stopPropagation()}
							value={budget}
							onChange={(e) => choose(Number(e.target.value))}
						>
							{[100, 500, 1000, 5000].map((x) => (
								<option key={x} value={x}>
									{x.toLocaleString('en-US')} credits
								</option>
							))}
						</select>
					</label>
				</div>
				<div className="ra-ink ra-prices" data-lead="">
					<div className="ra-legend">
						<h3>API prices</h3>
						<time dateTime="2026-12-18">18 Dec 2026</time>
					</div>
					<table>
						<thead>
							<tr>
								<th scope="col">API</th>
								<th scope="col">Unit</th>
								<th scope="col">
									Credits
									<br />
									per unit
								</th>
								<th scope="col">
									Units for
									<br />
									{budget.toLocaleString('en-US')} credits
								</th>
							</tr>
						</thead>
						<tbody>
							{prices.map(([name, unit, rate]) => (
								<tr key={unit}>
									<th scope="row">
										{name}
										<span>{unit}</span>
									</th>
									<td>{unit}</td>
									<td>{rate}</td>
									<td>
										<span key={budget}>
											{Math.floor(budget / rate).toLocaleString('en-US')}
										</span>
									</td>
								</tr>
							))}
						</tbody>
					</table>
					<span className="sr-only" role="status">
						Showing units for {budget} credits.
					</span>
				</div>
			</div>
		</section>
	);
}

const groups = [
	{
		name: 'Setup',
		answers: [
			[
				'Do I need to write code?',
				'No. Paste the prompt below and follow the sign-in link.',
			],
			[
				'Will I need an API key?',
				'Some apps let you sign in directly. Many require an API key from the provider.',
			],
			[
				'Can I connect two Gmail accounts?',
				'Yes. Choose a default account or tell your agent which one to use.',
			],
		],
	},
	{
		name: 'Access',
		answers: [
			[
				'Can I start with read-only access?',
				'New links start Open. Select Read before connecting your agent to block writes across the link.',
			],
			[
				'What does one approval cover?',
				'One retry of that call with the exact arguments you reviewed.',
			],
			[
				'How long does Corsair keep files?',
				'Corsair Cloud keeps a copy from an app for an hour after last use, up to a day. A file you explicitly keep stays until you delete it.',
			],
		],
	},
	{
		name: 'Credits',
		answers: [
			[
				'When do I spend credits?',
				'Paid API calls on Corsair’s provider keys use credits. Scanned documents can also use credits for parsing.',
			],
			[
				'Do I need a separate balance per API?',
				'No. The same credits work across the paid APIs.',
			],
		],
	},
];
export function Answers({ drawing }: { drawing: ReactNode }) {
	const [group, select] = useState(groups[0]);
	return (
		<section className="ra-warm" id="faq">
			<div className="as-width ra-split">
				<div className="ra-questions">
					<h2>Before you connect.</h2>
					<div role="group" className="ra-titles" aria-label="Question topics">
						{groups.map((x) => (
							<button
								type="button"
								key={x.name}
								aria-pressed={x === group}
								onClick={() => select(x)}
							>
								{x.name}
							</button>
						))}
					</div>
					<div key={group.name}>
						{group.answers.map(([q, a], index) => (
							<details name="astra-faq" key={q} open={index === 0}>
								<summary>{q}</summary>
								<p>{a}</p>
							</details>
						))}
					</div>
				</div>
				<div className="ra-exchange" data-lead="">
					{drawing}
				</div>
			</div>
		</section>
	);
}
