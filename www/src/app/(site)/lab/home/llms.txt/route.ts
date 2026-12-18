import { counts } from '@/components/site/lab/home/counts';
import { origin } from '@/components/site/lab/home/metadata';
import { products, slugs } from '@/components/site/lab/home/products';
import { DOCS_URL, GITHUB_URL, MCP_URL } from '@/lib/site-links';

export function GET() {
	const pages = [
		...slugs.map((id) => [id, products[id].name, products[id].line]),
		[
			'integrations',
			'Integration catalog',
			'Find an app, its API operations, risk levels and setup instructions.',
		],
		['connect', 'Connect an agent', 'Choose an MCP client and sign in.'],
		[
			'approvals',
			'Approval modes',
			'New links start Open. Read blocks writes. Strict asks before writes and blocks destructive actions. Cautious asks before destructive actions.',
		],
		[
			'paid-apis',
			'Paid APIs',
			'Check credit rates for calls using Corsair’s provider keys.',
		],
		[
			'pricing',
			'Pricing',
			'Unlimited app calls on every plan, with monthly credits for paid APIs.',
		],
		[
			'security',
			'Security',
			'Learn how Corsair Cloud handles account keys, files and access.',
		],
		['use-cases', 'Use cases', 'Try a task across apps.'],
		[
			'skills',
			'Skills',
			'Start with a prompt. Saving or scheduling a skill requires a Corsair repo.',
		],
		['compare', 'Comparisons', 'Compare MCP gateways and SDKs.'],
		['developers', 'Developers', 'Build with the open-source TypeScript SDK.'],
		['blog', 'Blog', 'Read guides and product updates.'],
	];
	const text = [
		'# Corsair',
		'',
		'> Connect an AI agent to ' +
			counts.apps +
			' apps through one MCP server. Corsair Cloud attaches the credential outside the agent’s script.',
		'',
		'## Setup',
		'',
		'- [Corsair](' + origin + '/)',
		'- [MCP server](' + MCP_URL + ')',
		'- [Setup instructions](' + origin + '/skill.md)',
		'- [Documentation](' + DOCS_URL + ')',
		'- [SDK source](' + GITHUB_URL + ')',
		'',
		'## Products and guides',
		'',
		...pages.map(
			([path, name, description]) =>
				'- [' + name + '](' + origin + '/' + path + ') — ' + description,
		),
		'',
		'## Using the gateway',
		'',
		'Use list_integrations to see connected accounts and the credit balance. Look up available actions and their arguments with list_operations. Use search for reads. On links with write access, run_script can make changes. If a call needs approval, pass the approval link to the person. Each approval covers one call.',
		'',
	].join('\n');
	return new Response(text, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'X-Robots-Tag': 'noindex',
		},
	});
}
