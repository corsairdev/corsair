'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { AgentMark } from '../kit/agent-mark';
import { AppMark } from '../kit/app-mark';
import { Ask, Bench, Said } from '../kit/bench';
import { Choices } from '../kit/choices';
import { Answer, Steps } from '../kit/kit';
import { count } from '../kit/numbers';
import type { ActivityRow } from './feature-copy';
import './feature-page.css';

const log: ActivityRow[] = [
	[
		'Today, 11:08',
		'Claude',
		'Stripe',
		'Asked for a $49 refund',
		'Didn’t finish',
		'Look at the payment in Stripe before you ask again. The refund can be there already.',
	],
	[
		'Today, 10:42',
		'Claude Code',
		'Linear',
		'Closed ACME-41',
		'Done',
		'The issue moved to Done. You asked: “Close the issue when the tests pass.”',
	],
	[
		'Today, 10:40',
		'ChatGPT',
		'Gmail',
		'Drafted a reply to Maya',
		'Done',
		'The agent saved a draft. No email was sent.',
	],
	[
		'Today, 09:15',
		'Cursor',
		'GitHub',
		'Opened issue #214',
		'Done',
		'Go on in issue #214, so nobody opens a second one.',
	],
	[
		'Yesterday, 17:20',
		'Claude',
		'Stripe',
		'Refunded $49',
		'Done',
		'Stripe confirmed this refund. The one from today is a second request.',
	],
];

export function ActivityExample() {
	const [query, setQuery] = useState('');
	const found = log.filter((row) =>
		row.join(' ').toLowerCase().includes(query.trim().toLowerCase()),
	);
	return (
		<div className="k-panel activity-example">
			<label>
				<span className="sr-only">Find a call in this example</span>
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<path d="M10.5 17a6.5 6.5 0 1 0 0-13a6.5 6.5 0 0 0 0 13M15.5 15.5L20 20" />
				</svg>
				<input
					type="search"
					placeholder="Search for $49, Linear or Maya"
					value={query}
					onChange={(e) => setQuery(e.target.value)}
				/>
				<small aria-live="polite">{count(found.length, 'call')}</small>
			</label>
			{found.length === 0 && <p>No call matches. Try another app or agent.</p>}
			{found.map(([time, agent, app, action, outcome, detail]) => (
				<details key={time}>
					<summary>
						<AppMark id={app.toLowerCase()} />
						<span>
							<b>{action}</b>
							<small>
								<AgentMark id={agent.toLowerCase().replace(' ', '-')} />
								{agent} · {time}
							</small>
						</span>
						<em data-is={outcome}>{outcome}</em>
					</summary>
					<p>{detail}</p>
				</details>
			))}
		</div>
	);
}

const places = [
	{
		app: 'slack',
		name: 'Slack',
		where: '#finance',
		title: 'Post the Q4 report in #finance',
		call: 'files.upload',
		did: 'Posted the file',
		there: 'Q4 report.pdf is in the channel.',
		empty: 'No file yet.',
	},
	{
		app: 'gmail',
		name: 'Gmail',
		where: 'Drafts',
		title: 'Attach the Q4 report to a draft',
		call: 'drafts.create',
		did: 'Saved a draft',
		there: 'A draft to Maya, with Q4 report.pdf attached.',
		empty: 'No draft yet.',
	},
	{
		app: 'dropbox',
		name: 'Dropbox',
		where: 'Board pack',
		title: 'Copy the Q4 report to Dropbox',
		call: 'files.upload',
		did: 'Copied the file',
		there: 'Q4 report.pdf is in the folder.',
		empty: 'No file yet.',
	},
];

export function FileExample() {
	const [to, setTo] = useState(0);
	const [strict, setStrict] = useState(1);
	const [said, setSaid] = useState<number>();
	const { app, name, where, title, call, did, there, empty } = places[to];
	const sent = !strict || said === 0;
	return (
		<Bench
			tall={424}
			choices={
				<>
					<Ask label="Where does it go?">
						<Choices
							label="Destination"
							options={places.map((place) => ({
								name: place.name,
								mark: <AppMark id={place.app} />,
							}))}
							chosen={to}
							pick={(i) => {
								setTo(i);
								setSaid(undefined);
							}}
						/>
					</Ask>
					<Ask label="Which rule does your link have?">
						<Choices
							label="Rule"
							options={[{ name: 'Open' }, { name: 'Strict' }]}
							chosen={strict}
							pick={(i) => {
								setStrict(i);
								setSaid(undefined);
							}}
						/>
						{!strict && <p>Open doesn’t ask. The file goes at once.</p>}
					</Ask>
					{strict === 1 && (
						<Ask label="Your answer">
							<Choices
								label="Your answer"
								options={[{ name: 'Approve once' }, { name: 'Deny' }]}
								chosen={said}
								pick={setSaid}
							/>
						</Ask>
					)}
				</>
			}
		>
			<Answer
				title={title}
				kind="Example"
				calls={[
					{
						app: 'googledrive',
						call: 'files.download',
						did: 'Took the file from Drive',
					},
					...(sent ? [{ app, call, did }] : []),
				]}
				rows={[
					['Google Drive · Finance', 'Q4 report.pdf. The original stays here.'],
					[
						name + ' · ' + where,
						<Said
							key="there"
							is={sent ? 'Done' : said === 1 ? 'Blocked' : 'Ask first'}
						>
							{sent
								? there
								: said === 1
									? 'You said no. ' + empty
									: 'Waiting for your yes. ' + empty}
						</Said>,
					],
					[
						'In the chat',
						'Only a file ID. The file itself never goes through the chat.',
					],
				]}
			/>
		</Bench>
	);
}

const ways = [
	{
		app: 'slack',
		name: 'Slack',
		way: 'One click',
		you: 'Choose the workspace and approve on Slack’s own page.',
		keeps: 'The sign-in, encrypted. Slack never tells Corsair your password.',
	},
	{
		app: 'stripe',
		name: 'Stripe',
		way: 'API key',
		you: 'Create a key in your Stripe account and paste it one time in Corsair.',
		keeps: 'The key, encrypted. You don’t paste it into the chat or a file.',
	},
	{
		app: 'zoom',
		name: 'Zoom',
		way: 'Your own OAuth app',
		you: 'Register an app with Zoom. Paste its client ID and secret in Corsair, then sign in.',
		keeps: 'Your app’s secret and the sign-in, both encrypted.',
	},
];

export function SignInExample() {
	const [at, setAt] = useState(0);
	const [from, setFrom] = useState(0);
	const { app, name, way, you, keeps } = ways[at];
	return (
		<Bench
			tall={420}
			choices={
				<>
					<Ask label="Which app do you connect?">
						<Choices
							label="App"
							options={ways.map((one) => ({
								name: one.name,
								mark: <AppMark id={one.app} />,
							}))}
							chosen={at}
							pick={setAt}
						/>
						<p>
							{name} connects with{' '}
							{way === 'One click'
								? 'one click. Corsair has already registered with it.'
								: way === 'API key'
									? 'an API key from your account.'
									: 'your own OAuth app. Allow about 20 minutes.'}
						</p>
					</Ask>
					<Ask label="Where do you start?">
						<Choices
							label="Start"
							options={[{ name: 'In the chat' }, { name: 'In Corsair' }]}
							chosen={from}
							pick={setFrom}
						/>
						<p>
							{from
								? 'Open Apps and choose ' + name + '.'
								: 'Say “Connect ' + name + '”. Your agent gives you a link.'}
						</p>
					</Ask>
				</>
			}
		>
			<Answer
				app={app}
				title={'Connect ' + name}
				kind={way}
				calls={
					from
						? []
						: [
								{
									call: 'get_connect_link',
									did: 'Your agent got a link for ' + name,
								},
							]
				}
				rows={[
					['What you do', you],
					['What Corsair keeps', keeps],
					[
						'What your agent gets',
						name + ' is ready to use. It never sees a password, key or token.',
					],
				]}
			/>
		</Bench>
	);
}

const repeats = [
	{ name: 'Once', on: (day: number) => day === 4 },
	{ name: 'Every Monday', on: (day: number) => day % 7 === 4 },
	{
		name: 'Every weekday',
		// January 2027 starts on a Friday.
		on: (day: number) => ![2, 3].includes(day % 7),
	},
];
const zones = [
	{
		name: '09:00 UTC',
		line: 'That is 04:00 in New York and 10:00 in Berlin.',
	},
	{
		name: '09:00 New York',
		line: 'That is 14:00 UTC in January and 13:00 UTC in summer.',
	},
];
const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function ScheduleExample() {
	const [repeat, setRepeat] = useState(1);
	const [zone, setZone] = useState(0);
	const { on } = repeats[repeat];
	const days = Array.from({ length: 31 }, (_, i) => i + 1);
	const posts = days.filter(on).length;
	return (
		<Bench
			choices={
				<>
					<Ask label="How often?">
						<Choices
							label="How often"
							options={repeats}
							chosen={repeat}
							pick={setRepeat}
						/>
						<p>
							{repeat === 0
								? 'One post, on Monday 4 January.'
								: posts + ' posts in January. It goes on until you stop it.'}
						</p>
					</Ask>
					<Ask label="At what time?">
						<Choices
							label="Time"
							options={zones}
							chosen={zone}
							pick={setZone}
						/>
						<p>{zones[zone].line}</p>
					</Ask>
				</>
			}
		>
			<figure className="k-panel cal">
				<figcaption>
					<AppMark id="slack" />
					<strong>Posts in #finance</strong>
					<span>Example</span>
				</figcaption>
				<ol
					aria-label={
						'January 2027. Posts on ' + days.filter(on).join(', ') + '.'
					}
				>
					{week.map((name) => (
						<li key={name} data-name="true" aria-hidden="true">
							{name}
						</li>
					))}
					{days.map((day) => (
						<li
							key={day}
							aria-hidden="true"
							data-on={on(day)}
							style={day === 1 ? { gridColumnStart: 5 } : undefined}
						>
							{day}
						</li>
					))}
				</ol>
				<p className="k-foot">
					{repeat === 2 ? 'Friday 1' : 'Monday 4'} January 2027,{' '}
					{zones[zone].name}: “Chase the late invoices.”
				</p>
			</figure>
		</Bench>
	);
}

export function WebhookExample({ children }: { children: ReactNode }) {
	const [fake, setFake] = useState(0);
	return (
		<Bench
			choices={
				<>
					<Ask label="Who sends the event?">
						<Choices
							label="Sender"
							options={[{ name: 'Stripe' }, { name: 'Someone else' }]}
							chosen={fake}
							pick={setFake}
						/>
					</Ask>
					<Steps
						steps={[
							{
								title: 'The event arrives',
								body: fake
									? 'Someone found your URL and sends “payment failed”.'
									: 'Stripe calls your webhook URL.',
								is: 'Done',
							},
							{
								title: 'Corsair checks the signature',
								body: fake
									? 'It doesn’t match your signing secret.'
									: 'It matches your signing secret.',
								is: fake ? 'Failed' : 'Done',
							},
							{
								title: 'Your handler posts in #billing',
								body: fake
									? 'It never starts. Your route answers 400.'
									: '“A payment just failed.”',
								is: fake ? 'Blocked' : 'Runs',
							},
						]}
					/>
				</>
			}
		>
			{children}
		</Bench>
	);
}
