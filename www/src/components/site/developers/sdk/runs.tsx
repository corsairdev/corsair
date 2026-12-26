'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { DOCS_URL } from '@/lib/site-links';
import './runs.css';

type Side = 'you' | 'corsair';
const ways: {
	pick: string;
	name: string;
	fits: string;
	write: string;
	link: [label: string, href: string];
	// Who has the sign-in page, the tokens and the calls.
	sides: [Side, Side, Side];
}[] = [
	{
		pick: 'Nothing',
		name: 'SDK alone',
		fits: 'Choose this when your data must not touch an outside service.',
		write: 'TypeScript, and three small pages',
		link: ['Host it yourself', '#self-host'],
		sides: ['you', 'you', 'you'],
	},
	{
		pick: 'Only the sign-in page',
		name: 'SDK with Hub',
		fits: 'Most products start here. You can take over the sign-in page later and keep your code.',
		write: 'TypeScript',
		link: ['Connect a user', '#connect'],
		sides: ['corsair', 'you', 'you'],
	},
	{
		pick: 'All of it',
		name: 'Corsair Cloud',
		fits: 'Choose this when you don’t want to run it, or you don’t write TypeScript.',
		write: 'Any language, over HTTP',
		link: ['Read the Cloud docs', DOCS_URL + '/cloud/overview'],
		sides: ['corsair', 'corsair', 'corsair'],
	},
	{
		pick: 'I only have an agent',
		name: 'MCP URL',
		fits: 'You have no product to build. Your own agent needs your own apps.',
		write: 'No code',
		link: ['See the MCP gateway', '/mcp-gateway'],
		sides: ['corsair', 'corsair', 'corsair'],
	},
];
const pieces: [name: string, you: string, corsair: string, icon: string][] = [
	[
		'Sign-in page',
		'You build and host it',
		'Hub hosts it',
		'M4 5h16v14H4ZM4 9h16M9 14h6',
	],
	[
		'Users’ tokens',
		'Encrypted in your database',
		'Encrypted at Corsair',
		'M9 14a4 4 0 1 1 3.6-5.700H21v3.400h-2.500V14H15v-2.300h-2.400A4 4 0 0 1 9 14ZM8.5 10h.01',
	],
	[
		'Calls to the apps',
		'Run in your process',
		'Run at Corsair',
		'M4 8h13l-3-3.500M20 16H7l3 3.5',
	],
];

// Two platforms and three pieces. Each way of running Corsair puts the pieces
// on one side or the other.
export function Runs({ own }: { own: ReactNode }) {
	const [at, setAt] = useState(1);
	const way = ways[at];
	return (
		<div className="rn">
			<fieldset>
				<legend>What should Corsair run for you?</legend>
				<div>
					{ways.map(({ pick, name }, i) => (
						<button
							key={name}
							type="button"
							aria-pressed={at === i}
							onClick={() => setAt(i)}
						>
							{pick}
							<small>{name}</small>
						</button>
					))}
				</div>
			</fieldset>
			<div className="rn-map" aria-live="polite">
				<strong className="rn-you">In your app</strong>
				<strong className="rn-corsair">At Corsair</strong>
				<ul>
					{pieces.map(([name, you, corsair, icon], i) => (
						<li key={name} data-side={way.sides[i]}>
							<div>
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<path d={icon} />
								</svg>
								<b>{name}</b>
								<span>{way.sides[i] === 'you' ? you : corsair}</span>
							</div>
						</li>
					))}
				</ul>
			</div>
			<dl>
				<div>
					<dt>{way.name}</dt>
					<dd>{way.fits}</dd>
				</div>
				<div>
					<dt>You write</dt>
					<dd>{way.write}</dd>
				</div>
				<div>
					<dt>Start here</dt>
					<dd>
						<a className="as-link" href={way.link[1]}>
							{way.link[0]}
						</a>
					</dd>
				</div>
			</dl>
			<div hidden={at !== 0}>{own}</div>
		</div>
	);
}
