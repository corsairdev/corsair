// The homepage as markdown: served at /index.md and shown by the
// human/machine switch. Built from the same data the page renders.

import { AGENT_ROLES } from '@/lib/agent-roles';
import { GATEWAY_PLANS } from '@/lib/gateway-plans';
import {
	AGENT_SETUP_PROMPT,
	BUILT_INS,
	CONNECT_APPS,
	DEVELOPER_POINTS,
	HERO_CLIENTS,
	HERO_SUBTITLE,
	HERO_TITLE,
	LINK_MODES,
	PILLARS,
	ROUTINE_EXAMPLE,
} from '@/lib/home-content';
import { FAQ_ITEMS } from '@/lib/home-faq';
import {
	CORSAIR_TOOLS,
	MANAGED_TOOLS,
	MONTHLY_FREE_CREDITS,
	priceText,
} from '@/lib/managed-tools';
import {
	AGENT_SIGNUP_URL,
	APP_URL,
	DOCS_URL,
	GITHUB_URL,
	MCP_URL,
	SKILL_URL,
} from '@/lib/site-links';

const SITE = 'https://corsair.dev';

/** Collapse the indentation template strings carry, keep paragraph breaks. */
function prose(text: string): string {
	return text
		.split(/\n\s*\n/)
		.map((para) => para.replace(/\s+/g, ' ').trim())
		.filter(Boolean)
		.join('\n\n');
}

function pillarExtra(id: (typeof PILLARS)[number]['id']): string[] {
	if (id === 'connect') {
		return [
			`Some of the apps: ${CONNECT_APPS.map((app) => app.name).join(', ')}, and 1,000+ more.`,
		];
	}
	if (id === 'control') {
		return [
			...LINK_MODES.map(
				(mode) =>
					`- ${mode.name}${'isDefault' in mode ? ' (default)' : ''}: ${mode.note}`,
			),
			`Change the mode at ${APP_URL}/me.`,
		];
	}
	return [`Example: "${ROUTINE_EXAMPLE}"`];
}

export function buildHomeMarkdown(): string {
	const lines: string[] = [
		'---',
		'title: Corsair',
		`description: ${HERO_SUBTITLE}`,
		`canonical: ${SITE}/`,
		`agent_skill: ${SKILL_URL}`,
		`agent_signup: ${AGENT_SIGNUP_URL}`,
		'---',
		'',
		`# ${HERO_TITLE}`,
		'',
		HERO_SUBTITLE,
		'',
		`Works in ${HERO_CLIENTS.join(', ')}, and any MCP client.`,
		'',
		'## For agents',
		'',
		`Read ${SKILL_URL} and follow it: it adds Corsair's MCP server (your person's own yourname.lug.dev URL, or ${MCP_URL}) to the client you run in, and your person signs in once in the browser. With no person there to sign in, follow ${AGENT_SIGNUP_URL} instead: one POST with your person's email returns an MCP URL and a key that work right away with the built-in apps, and they get an email to claim the account. A user can hand you this line: "${AGENT_SETUP_PROMPT}".`,
		'',
		'## For people',
		'',
		`Sign up at ${APP_URL}/me to claim yourname.lug.dev, connect your apps once, and add that one URL to every AI tool you use. Manage paths, modes and apps on the same page. Setup for every client: ${SITE}/connect.`,
		'',
		'## One URL. Every app. Your rules.',
		'',
	];

	for (const pillar of PILLARS) {
		lines.push(
			`### ${pillar.eyebrow}: ${pillar.title}`,
			'',
			pillar.body,
			'',
			...pillarExtra(pillar.id),
			'',
			`${pillar.cta}: ${SITE}${pillar.href}`,
			'',
		);
	}

	lines.push('## Turn Claude into a teammate', '');
	for (const role of AGENT_ROLES) {
		lines.push(
			`### ${role.title.replace(/^an? /, '').replace(/^./, (c) => c.toUpperCase())}`,
			'',
			`Apps: ${role.apps.map((app) => app.name).join(', ')}`,
			'',
			`> ${role.prompt}`,
			'',
		);
		if (role.useCase) {
			lines.push(`More: ${SITE}/use-cases/${role.useCase}`, '');
		}
	}

	lines.push('## Built in', '');
	for (const item of BUILT_INS) {
		lines.push(`- ${item.name}: ${item.body}`);
	}
	lines.push('');

	lines.push(
		'## Tools with no API key, paid per call',
		'',
		`These run on Corsair's own key and bill each call to your credits. ${MONTHLY_FREE_CREDITS.toLocaleString('en')} credits are free every month. When a call fails at the app, Corsair gives its credits back on a best-effort basis.`,
		'',
	);
	for (const tool of CORSAIR_TOOLS) {
		lines.push(`- ${tool.name}: ${tool.does} (${tool.cost})`);
	}
	for (const tool of MANAGED_TOOLS.filter((t) => t.live)) {
		const calls = tool.calls
			.filter((call) => call.price)
			.map((call) => {
				const price = call.price ? priceText(call.price) : null;
				return `${call.label} (${price?.credits}, ${price?.usd})`;
			});
		lines.push(`- ${tool.name}: ${calls.join('; ')}`);
	}

	lines.push(
		'',
		'## For developers',
		'',
		'Building your own product? Put the same layer inside it.',
		'',
		...DEVELOPER_POINTS.map((point) => `- ${point}`),
		'',
		'```bash',
		'npm install corsair',
		'npx skills add corsairdev/corsair',
		'```',
		'',
		`Docs: ${DOCS_URL} · Source: ${GITHUB_URL} · More: ${SITE}/developers`,
		'',
		'## Pricing',
		'',
		...GATEWAY_PLANS.map(
			(plan) =>
				`- ${plan.name}: ${plan.price}${plan.per ?? ''}${plan.yearNote ? ` (or ${plan.yearPrice}/month, ${plan.yearNote.toLowerCase()})` : ''}. ${plan.features.join(', ')}.`,
		),
		'',
		`Plans and questions: ${SITE}/pricing. SDK plans: ${SITE}/developers#pricing.`,
		'',
		'## FAQ',
		'',
	);
	for (const item of FAQ_ITEMS) {
		lines.push(`### ${item.question}`, '', prose(item.answer), '');
	}

	lines.push(
		'## Links',
		'',
		`- Agent skill: ${SKILL_URL}`,
		`- Agent signup: ${AGENT_SIGNUP_URL}`,
		`- Agent index: ${SITE}/llms.txt`,
		`- How it works: ${SITE}/#how-it-works`,
		`- Connect a client: ${SITE}/connect`,
		`- Skills: ${SITE}/skills`,
		`- Pricing: ${SITE}/pricing`,
		`- Integrations: ${SITE}/integrations`,
		`- Use cases: ${SITE}/use-cases`,
		`- Security: ${SITE}/security`,
		`- Docs: ${DOCS_URL}`,
		'',
	);

	return lines.join('\n');
}
