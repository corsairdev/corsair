import { CORSAIR, MCP_SERVERS, MEASURED_ON } from '@/lib/site/mcp-cost';

/**
 * The three gains, right under the hero. No percentages until the benchmark
 * settles (hub bench/lug-vs-mcp/NOTES.md): the figures are a measured token
 * count, Corsair's own search time, and benchmark medians for tool calls.
 * End-to-end answer time is left out on purpose; across benchmark runs it is
 * not reliably shorter than plain MCP, so it is not claimed here.
 */

const PLAIN_TOKENS = MCP_SERVERS.reduce((n, s) => n + s.tokens, 0);
const k = (n: number) =>
	n < 10_000 ? `${(n / 1000).toFixed(1)}K` : `${Math.round(n / 1000)}K`;
const names = MCP_SERVERS.map((s) => s.name);
const listed = `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;

const METRICS = [
	{
		label: 'Faster',
		figure: '<200 ms',
		unit: 'search',
		body: 'Corsair searches every connected app in one call, so your agent asks once instead of calling each app in turn.',
		vs: ['3 tool calls', 'a question, against 7 through separate MCP servers'],
	},
	{
		label: 'Fewer tokens',
		figure: k(CORSAIR.tokens),
		unit: 'tokens up front',
		body: `${CORSAIR.tools} tools however many apps you connect. Fewer turns too, so less is re-read on every one.`,
		vs: [k(PLAIN_TOKENS), `for ${listed}’s own MCP servers`],
	},
	{
		label: 'More accurate',
		figure: 'One',
		unit: 'index, every app',
		body: 'People are matched across apps and records stay current through webhooks, so answers come from what is true now.',
		vs: ['The whole API', 'not the slice an app’s own MCP server exposes'],
	},
] as const;

export function HomeMetrics() {
	return (
		<div className="mx">
			<ul className="mx-grid">
				{METRICS.map((m) => (
					<li key={m.label}>
						<span className="mx-label">{m.label}</span>
						<p className="mx-figure">
							{m.figure} <small>{m.unit}</small>
						</p>
						<p className="mx-body">{m.body}</p>
						<p className="mx-vs">
							<b>{m.vs[0]}</b> {m.vs[1]}
						</p>
					</li>
				))}
			</ul>
			<p className="mx-note">
				Token counts measured in Claude Code on {MEASURED_ON}. Tool calls are
				medians from our benchmark. Search time is Corsair’s own, before your
				agent’s.
			</p>
		</div>
	);
}
