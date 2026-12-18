import { apps } from './catalog.json';
import { counts } from './counts';
import { Lookup } from './lookup';
import operations from './operations.json';
import { home } from './products';
import { unavailable } from './task';

const featured: Record<string, string[]> = {
	github: ['pullRequests.list', 'issues.create', 'pullRequests.merge'],
	gmail: ['threads.get', 'drafts.create', 'messages.send'],
	slack: ['messages.search', 'channels.list', 'messages.post'],
	stripe: ['charges.list', 'charges.get', 'refunds.create'],
	linear: ['issues.search', 'comments.create', 'issues.update'],
	notion: ['pages.get', 'comments.list', 'pages.update'],
};
// Send just three paths per app. The complete catalog stays on the server.
const index: Record<string, string> = operations;
const paths = Object.fromEntries(
	apps
		.filter((a) => !unavailable.has(a.id))
		.map(({ id }) => {
			const all = index[id].split(' ');
			const selected = featured[id]?.filter((path) => all.includes(path)) ?? [];
			if (!selected.length) {
				const sorted = all.sort((a, b) => a.length - b.length);
				const resources = new Set<string>();
				for (const path of sorted) {
					const resource = path.split('.')[0];
					if (resources.has(resource)) continue;
					selected.push(path);
					resources.add(resource);
					if (selected.length === 3) break;
				}
				for (const path of sorted) {
					if (selected.length === 3) break;
					if (!selected.includes(path)) selected.push(path);
				}
			}
			return [id, selected];
		}),
);
export function Coverage() {
	return (
		<section id="coverage" className="as-width as-slice">
			<h2>One MCP server, {counts.operations} API operations.</h2>
			<p>Look up an app to see what your agent can read or change.</p>
			<Lookup paths={paths} featured={Object.keys(featured)} />
			<a className="as-link" href={home + '/integrations'}>
				Browse all integrations
			</a>
		</section>
	);
}
