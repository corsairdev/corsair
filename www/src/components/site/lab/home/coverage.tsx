import { GITHUB_URL, pluginDocsUrl } from '@/lib/site-links';
import { now } from './arrivals.json';
import { apps } from './catalog.json';

const google =
	'https://developers.google.com/workspace/guides/mcp-server-tools';
const checked = '2026-12-17';
// Count named tools across available groups. Stripe documents the underlying
// methods reachable by its general tools, which is a closer comparison.
export const comparisons = [
	[
		'github',
		'97 tools',
		'All local toolsets',
		'https://github.com/github/github-mcp-server/blob/f93e28a5369e3519df8a5edbad0cb7e1df10a76b/README.md',
	],
	[
		'stripe',
		'152 API methods',
		'Supported methods',
		'https://docs.stripe.com/mcp#apis',
	],
	[
		'sentry',
		'86 tools',
		'All skills',
		'https://github.com/getsentry/sentry-mcp/tree/a302b4b25ae36789bd127dcd035a53851ad2cf2f/packages/mcp-core/src',
	],
	[
		'supabase',
		'41 tools',
		'All documented groups',
		'https://supabase.com/docs/guides/ai-tools/mcp#available-tools',
	],
	['googlechat', '14 tools', 'Chat v1', google],
	['googledocs', '2 tools', 'Docs v1', google],
	['googleslides', '4 tools', 'Slides v1', google],
	['googlesheets', '9 tools', 'Sheets v1', google],
];
export function Coverage() {
	return (
		<section id="coverage" className="as-width as-slice">
			<div className="as-heading">
				<h2>What can your agent call?</h2>
				<a
					className="as-link"
					href={GITHUB_URL + '/blob/' + now.sha + '/explorer/data/catalog.json'}
				>
					SDK catalog · {now.date}
				</a>
			</div>
			<table>
				<thead>
					<tr>
						<th>App</th>
						<th>Corsair operations</th>
						<th>Official MCP</th>
						<th>Vendor source</th>
					</tr>
				</thead>
				<tbody>
					{comparisons.slice(0, 6).map(([id, tools, scope, url]) => {
						const app = apps.find((a) => a.id === id);
						if (!app) return null;
						return (
							<tr key={id}>
								<th scope="row">
									<a href={pluginDocsUrl(id)}>{app.name}</a>
								</th>
								<td>{app.count.toLocaleString('en-US')}</td>
								<td>{tools}</td>
								<td>
									<a
										href={url}
										aria-label={
											app.name + ' source, ' + scope + ', checked ' + checked
										}
									>
										{scope}
									</a>
									<time dateTime={checked}>{checked}</time>
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
			<p>
				Each Corsair operation is a callable API action. One MCP tool can cover
				several actions. Stripe lists the individual methods its tools can call,
				so we show those here.
			</p>
		</section>
	);
}
