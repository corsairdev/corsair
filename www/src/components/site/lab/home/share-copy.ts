import { comparisonBySlug, vsName } from '@/content/compare/gateway';
import { getClientPage } from '@/lib/client-pages';
import { getGatewayContent } from '@/lib/gateway-content';
import { skillApps, skillBySlug } from '@/lib/gateway-skills';
import { withMcp } from '@/lib/integration-seo';
import { getUseCase } from '@/lib/use-cases';
import { counts } from './counts';
import { heroes, stories } from './drawings/subjects';
import { integration } from './integrations/data';
import { article } from './journal';
import { creditLabel, format, free } from './plans';
import { pages } from './product-copy';
import { slugs } from './products';
import { managedProviders } from './rates';

type Card = {
	title: string;
	detail: string;
	drawing: string;
	marks?: string[];
};
const fixed = new Map<string, Card>([
	[
		'home',
		{
			title: 'One gateway. ' + counts.apps + ' apps.',
			detail: counts.operations + ' API operations',
			drawing: 'hall',
		},
	],
	[
		'pricing',
		{
			title: 'App calls are\nunlimited.',
			detail: free.name + ' · ' + creditLabel(free) + ' credits / month',
			drawing: 'slider',
		},
	],
	[
		'paid-apis',
		{
			title: 'One balance for ' + managedProviders.size + ' paid APIs.',
			detail: 'Firecrawl · Exa · Deepgram',
			drawing: 'jack',
			marks: ['firecrawl', 'deepgram'],
		},
	],
	[
		'developers',
		{
			title: 'Build with the Corsair SDK.',
			detail: 'TypeScript · Apache 2.0',
			drawing: 'apps',
		},
	],
	[
		'connect',
		{
			title: 'Connect your\nAI agent.',
			detail: 'Claude · ChatGPT · Cursor · Codex',
			drawing: 'agents',
		},
	],
	[
		'integrations',
		{
			title: 'Find your apps.',
			detail: counts.operations + ' API operations',
			drawing: 'jack',
			marks: ['github', 'slack'],
		},
	],
	[
		'approvals',
		{
			title: 'You decide when\nto ask for approval.',
			detail: 'Read · Cautious · Strict · Open',
			drawing: 'approval',
		},
	],
	[
		'security',
		{
			title: 'Security in\nCorsair Cloud.',
			detail: 'Account keys · Access · Retention',
			drawing: 'safe',
		},
	],
	[
		'use-cases',
		{
			title: 'Ask your agent to work across apps.',
			detail: 'Gmail · Slack · Linear',
			drawing: 'jack',
			marks: ['gmail', 'slack'],
		},
	],
	[
		'skills',
		{
			title: 'Skills for your agent.',
			detail: 'Prompts for connected apps',
			drawing: 'board',
		},
	],
	[
		'compare',
		{
			title: 'Compare Corsair.',
			detail: 'MCP gateways and SDKs',
			drawing: 'agents',
		},
	],
	[
		'blog',
		{
			title: 'The Corsair blog.',
			detail: 'Apps · Agents · MCP',
			drawing: 'archive',
		},
	],
]);
export async function shareCopy(path: string[]): Promise<Card | undefined> {
	const [section, slug, client, other] = path;
	if (path.length === 1) {
		const product = slugs.find((id) => id === section);
		if (!product) return fixed.get(section);
		const page = pages[product];
		return {
			title: page.title.join('\n'),
			drawing: heroes[product],
			detail: page.stats[0].join(' ').toLowerCase(),
		};
	}
	if (section === 'integrations') {
		const app = await integration(slug);
		if (!app || path.length > 4) return;
		const label = (n: number) =>
			format(n) + (n === 1 ? ' operation' : ' operations');
		const card = {
			title: app.sdkOnly ? app.name + ' SDK' : withMcp(app.name),
			detail: label(app.count),
			drawing: 'jack',
			marks: [app.id],
		};
		if (path.length === 2) return card;
		if (path.length === 3) {
			const guide = await getClientPage(slug, client);
			if (!guide) return;
			return { ...card, title: app.name + ' in ' + guide.client.name };
		}
		if (client !== 'and') return;
		const second = await integration(other);
		if (!second) return;
		return {
			...card,
			title: app.name + ' and ' + second.name,
			detail: label(app.count) + ' + ' + label(second.count),
			marks: [slug, other],
		};
	}
	if (path.length !== 2) return;
	if (section === 'use-cases') {
		const job = getUseCase(slug);
		if (job)
			return {
				title: job.name,
				detail: 'Agent use case',
				drawing: stories[slug] ?? 'catalogue',
			};
	}
	if (section === 'skills') {
		const skill = skillBySlug((await getGatewayContent()).skills, slug);
		if (skill) {
			const marks = skillApps(skill).slice(0, 2);
			return {
				title: skill.name,
				detail: 'Agent skill',
				drawing: marks.length ? 'jack' : 'board',
				marks,
			};
		}
	}
	if (section === 'blog') {
		const post = await article(slug);
		if (post)
			return {
				title: post.title,
				detail: post.publishedAt.slice(0, 10),
				drawing: stories[slug] ?? 'catalogue',
			};
	}
	if (section === 'compare') {
		const item = comparisonBySlug(slug);
		if (item || slug === 'nango')
			return {
				title: 'Corsair vs ' + (item ? vsName(item) : 'Nango'),
				detail: 'Compare integrations',
				drawing: 'agents',
			};
	}
}
