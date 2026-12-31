import { DOCS_URL, GITHUB_URL } from '@/lib/site-links';
import { MenuIcon } from './menu-icons';
import type { MenuLink, MenuRow } from './menu-parts';
import { MenuList, MenuSign } from './menu-parts';

const guides: MenuRow[] = [
	[
		'Agent',
		'Match bug reports to issues',
		'/use-cases/agents',
		<MenuIcon key="agent" name="agent" />,
	],
	[
		'Knowledge base',
		'Search Slack and GitHub',
		'/use-cases/knowledge-base',
		<MenuIcon key="knowledge" name="knowledge" />,
	],
	[
		'Dashboard',
		'Review a queue of issues',
		'/use-cases/dashboards',
		<MenuIcon key="dashboard" name="dashboard" />,
	],
	[
		'Workflow',
		'Post merged work in Slack',
		'/use-cases/workflows',
		<MenuIcon key="workflow" name="workflow" />,
	],
];
const start: MenuLink[] = [
	['Overview', '/developers'],
	['Quick start', DOCS_URL + '/quick-start'],
	['MCP setup', DOCS_URL + '/cloud/mcp'],
	['All SDK guides', '/use-cases/build'],
	['GitHub, 15k+ stars', GITHUB_URL],
];

export function DeveloperMenu() {
	return (
		<div className="as-panel pm">
			<div className="pm-front">
				<MenuSign text="npm install corsair" />
				<strong>One SDK for every app</strong>
				<p>
					Open source, in TypeScript. Your users connect their own accounts.
				</p>
				<a className="pm-go" href="/developers">
					See the first call
				</a>
			</div>
			<MenuList title="Build something whole" rows={guides} />
			<MenuList title="Start here" links={start} />
		</div>
	);
}
