import {
	SearchPanel,
	WebhookPanel,
	WrapPanel,
} from '@/components/site/home-panels';

/**
 * The engineering behind it: webhooks, the index, and tools wrapped from how
 * agents call them. Three columns, each over a small piece of the real
 * product showing it: a Slack message that just arrived, one search across
 * apps, and a chain of calls wrapped into one (components/site/home-panels.tsx).
 *
 * Facts behind the copy: people link only on a shared email or the same
 * login/provider id (hub packages/search/src/people.mjs); plugin webhook
 * handlers upsert the cached records search reads.
 */

const ROWS = [
	{
		id: 'webhooks',
		label: 'Webhooks',
		title: 'Always up to date',
		body: 'Anything your agent reads is completely up to date. Even a Slack message from a few seconds ago.',
		Panel: WebhookPanel,
	},
	{
		id: 'index',
		label: 'Index',
		title: 'One index, every app',
		body: 'Corsair indexes everything you connect and links the people in it. Bob in Slack, Gmail and Linear is one person, so “what did Bob send?” searches them all.',
		Panel: SearchPanel,
	},
	{
		id: 'wrapped',
		label: 'Wrapped tools',
		title: 'Shaped by how agents call',
		body: 'Millions of tool calls go through Corsair every day. When agents keep chaining the same calls, we wrap the chain into one tool and give it to every agent.',
		Panel: WrapPanel,
	},
] as const;

export function HomeEngineering() {
	return (
		<ol className="eng">
			{ROWS.map(({ id, label, title, body, Panel }, i) => (
				<li key={id}>
					<div className="eng-art">
						<Panel />
					</div>
					<span className="eng-label">
						<b>{String(i + 1).padStart(2, '0')}</b> {label}
					</span>
					<h3>{title}</h3>
					<p>{body}</p>
				</li>
			))}
		</ol>
	);
}
