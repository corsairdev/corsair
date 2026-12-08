/**
 * The three gains, right under the hero. No benchmark numbers until they
 * settle (hub bench/lug-vs-mcp/NOTES.md). The one figure is search time:
 * Corsair's own share of a search, before the agent's plumbing.
 */

const GAINS = [
	{
		label: 'More context',
		title: 'Context in <300\u00a0ms',
		body: 'A full index of your apps, so your agent finds what it needs in one search.',
	},
	{
		label: 'More capable',
		title: 'Every operation',
		body: 'Anything you can do in the app, your agent can do too. Like using the app itself.',
	},
	{
		label: 'Fewer tokens',
		title: 'Fewer turns',
		body: 'Clearer operations mean fewer tool calls, so fewer tokens and faster replies.',
	},
] as const;

export function HomeMetrics() {
	return (
		<ul className="mx-grid">
			{GAINS.map((g) => (
				<li key={g.label}>
					<span className="mx-label">{g.label}</span>
					<p className="mx-figure">{g.title}</p>
					<p className="mx-body">{g.body}</p>
				</li>
			))}
		</ul>
	);
}
