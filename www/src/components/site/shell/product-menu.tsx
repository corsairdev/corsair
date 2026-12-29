import { MCP_URL } from '@/lib/site-links';
import { agentLogo } from '../kit/agent-mark';
import { DataIcon } from '../kit/data-icons';
import { IntegrationIndex } from './integration-index';
import { MenuIcon } from './menu-icons';
import type { MenuLink, MenuRow } from './menu-parts';
import { MenuList, MenuMarks, MenuSign } from './menu-parts';

const product: MenuRow[] = [
	[
		'Integrations',
		'Connect your accounts',
		'/integrations',
		<IntegrationIndex key="apps" />,
	],
	[
		'Agents',
		'See what each one did',
		'/agents',
		<MenuIcon key="agents" name="agents" />,
	],
	['Team', 'Share one account', '/team', <MenuIcon key="team" name="team" />],
	[
		'Board',
		'Assign and track tasks',
		'/board',
		<MenuIcon key="board" name="board" />,
	],
	[
		'Approvals',
		'Say yes to risky calls',
		'/approvals',
		<MenuIcon key="approvals" name="approvals" />,
	],
];
// The page with every provider comes first, then the four tools of our own.
const paid: MenuRow[] = [
	[
		'Paid APIs',
		'Every provider and price',
		'/paid-apis',
		<MenuIcon key="paid" name="paid" />,
	],
	...(
		[
			['People', 'Find a work email'],
			['Phone', 'Find a phone number'],
			['Social', 'Find creators and posts'],
			['X', 'Read posts and trends'],
		] as const
	).map(
		([name, line]): MenuRow => [
			'Corsair ' + name,
			line,
			'/paid-tools/' + name.toLowerCase(),
			<DataIcon key={name} name={'Corsair ' + name} />,
		],
	),
];
const more: MenuLink[] = [
	['MCP gateway', '/mcp-gateway'],
	['Skills', '/skills'],
	['Search', '/search'],
	['Call history', '/history'],
	['Files', '/files'],
	['Security', '/security'],
];
const agents = ['claude', 'chatgpt', 'cursor', 'codex', 'openclaw'].map(
	agentLogo,
);

export function ProductMenu() {
	return (
		<div className="as-panel pm" data-lists="3">
			<div className="pm-front">
				<MenuSign text={MCP_URL} />
				<strong>One URL for every agent</strong>
				<p>Connect your apps once, then paste this into any agent.</p>
				<div className="pm-row">
					<MenuMarks marks={agents} />
					<a className="pm-go" href="/agents#connect">
						Connect yours
					</a>
				</div>
			</div>
			<MenuList title="Product" rows={product} />
			<MenuList title="Pay per call" path="/paid-apis" rows={paid} />
			<MenuList title="More" links={more} />
		</div>
	);
}
