// The samples on /developers. Each one was compiled in strict mode against
// corsair 0.2.179 from npm on 23 December 2026. The first one was also run, and
// again on 24 December 2026 against 0.2.183.
export const install = `npm init -y && npm pkg set type=module
npm install corsair @corsair-dev/hackernews better-sqlite3 tsx

# Corsair's five tables
curl -sO \\
  https://raw.githubusercontent.com/corsairdev/corsair/main/demo/testing/migration.sql
sqlite3 corsair.db < migration.sql

# The key that locks every stored credential
export CORSAIR_KEK=$(openssl rand -base64 32)`;

export const run = 'npx tsx front-page.ts';

export const hello = `import Database from 'better-sqlite3';
import { createCorsair } from 'corsair';
import { hackernews } from '@corsair-dev/hackernews';

const corsair = createCorsair({
  plugins: [hackernews()],
  database: new Database('corsair.db'),
  kek: process.env.CORSAIR_KEK!,
});

// Calls Hacker News and saves the reply in your database.
const { posts } = await corsair.hackernews.api.search.getFrontpage({
  min_points: 100,
});
console.log(posts.length, 'posts from the API');

// Reads your database. No request leaves your machine.
const saved = await corsair.hackernews.db.items.search({
  data: { title: { contains: 'a' } },
  limit: 3,
});
for (const row of saved) console.log('-', row.data.title);`;

export const configure = `import { Pool } from 'pg';
import { createCorsair } from 'corsair';
import { github } from '@corsair-dev/github';

export const corsair = createCorsair({
  plugins: [github({ authType: 'managed' })], // Corsair's GitHub app
  database: new Pool({ connectionString: process.env.DATABASE_URL }),
  kek: process.env.CORSAIR_KEK!,
  multiTenancy: true,
  hub: {
    projectApiKey: process.env.CORSAIR_API_KEY!,
    signingSecret: process.env.CORSAIR_SIGNING_SECRET!,
  },
});`;

export const mount = `import { toNextJsHandler } from 'corsair';
import { getOrgId } from '@/server/auth'; // the signed-in customer, or null
import { corsair } from '@/server/corsair';

export const { GET, POST, OPTIONS } = toNextJsHandler(corsair, {
  basePath: '/api/corsair',
  resolveTenant: getOrgId,
});`;

export const connect = `const { connectUrl } = await corsair.manage.connect.createLink({
  plugin: 'github',
  tenantId: 'acme',
});
// Redirect the user to connectUrl. After they approve:

const acme = corsair.withTenant('acme');
const issue = await acme.github.api.issues.create({
  owner: 'acme',
  repo: 'app',
  title: 'Checkout fails in Safari',
});
issue.htmlUrl;`;

export const manual = `createCorsair({
  plugins: [github()],
  database: pool,
  kek: process.env.CORSAIR_KEK!,
  manual: {
    baseUrl: \`\${appUrl}/connect\`,
    redirectUri: \`\${appUrl}/api/oauth/callback\`,
    approvalBaseUrl: \`\${appUrl}/approve\`,
  },
});`;

export const skill =
	'npx skills add https://github.com/corsairdev/corsair --skill corsair';

// One call per app, for the track plan at the top of the page.
export const roads = [
	{
		app: 'github',
		name: 'GitHub',
		code: `await acme.github.api.issues.create({
  owner: 'acme',
  repo: 'app',
  title: 'Checkout fails in Safari',
});`,
	},
	{
		app: 'slack',
		name: 'Slack',
		code: `await acme.slack.api.messages.post({
  channel: 'C012AB3CD',
  text: 'The export fix is live.',
});`,
	},
	{
		app: 'stripe',
		name: 'Stripe',
		code: `await acme.stripe.api.refunds.create({
  charge: 'ch_3PqL2x',
  amount: 4900,
});`,
	},
	{
		app: 'notion',
		name: 'Notion',
		code: `await acme.notion.api.pages.searchPage({
  query: 'Refund policy',
});`,
	},
	{
		app: 'linear',
		name: 'Linear',
		code: `await acme.linear.api.issues.list({
  first: 20,
});`,
	},
];

export type Part = {
	title: string;
	// The work this saves, then what Corsair does.
	without: string;
	body: string;
	icon: string;
	file: string;
	code: string;
	note?: string;
	link: [label: string, path: string];
};
export const parts: Part[] = [
	{
		title: 'Sign-in for every app',
		without:
			'For each app: register an OAuth client, build a callback route, check the state and store what comes back.',
		body: 'One setting per app. Use Corsair’s OAuth app, your own, or the user’s API key.',
		icon: 'M8 11V8a4 4 0 0 1 8 0v3M5 11h14v9H5ZM12 14.5v2.5',
		file: 'corsair.ts',
		code: `github({ authType: 'managed' }) // Corsair's OAuth app
linear({ authType: 'oauth_2' }) // your OAuth app
stripe({ authType: 'api_key' }) // each user's key`,
		note: 'Not every app takes all three. Its docs page lists what it takes.',
		link: ['Authentication', '/concepts/auth'],
	},
	{
		title: 'Tokens that stay fresh',
		without:
			'Track every expiry, stop two requests from refreshing at once, and find out about lost access from a support ticket.',
		body: 'Corsair renews an expired token before the call. If a read still comes back 401, it renews once more and tries again. When the user has removed access, the error carries a link to reconnect.',
		icon: 'M19 8a8 8 0 1 0 1 6M20 4v5h-5M12 8v4.500l3 2',
		file: 'issues.ts',
		code: `try {
  await acme.github.api.issues.list({ owner: 'acme', repo: 'app' });
} catch (error) {
  const lost = error instanceof AuthMissingError;
  if (!lost || !error.connectUrl) throw error;
  redirect(error.connectUrl);
}`,
		note: 'connectUrl can be null, for example in a background job.',
		link: ['Error handling', '/concepts/error-handling'],
	},
	{
		title: 'One customer at a time',
		without:
			'Pass the right token by hand in every query, job and webhook, and hope no one mixes two customers up.',
		body: 'withTenant picks whose account a call uses. With multiTenancy on, a call that forgets it doesn’t compile.',
		icon: 'M8 11a3 3 0 1 0 0-6a3 3 0 0 0 0 6M2.5 19c0-7 11-7 11 0M16 11a2.5 2.5 0 1 0-1-4.800M15.5 13.500c3.5-.5 6 1.5 6 5.5',
		file: 'repositories.ts',
		code: `await corsair.withTenant('acme').github.api.repositories.list({});
await corsair.withTenant('globex').github.api.repositories.list({});

await corsair.github.api.repositories.list({});
//            ^ Property 'github' does not exist`,
		note: 'Take the tenant ID from your own session, never from the browser.',
		link: ['Multi-tenancy', '/concepts/multi-tenancy'],
	},
	{
		title: 'Calls your editor checks',
		without:
			'Read each app’s API reference, write your own types and fix them when the app changes.',
		body: 'Arguments and results have types. A missing field fails in your editor, not in production.',
		icon: 'M9 7l-5 5l5 5M15 7l5 5l-5 5',
		file: 'issues.ts',
		code: `await acme.github.api.issues.create({ owner: 'acme', title: 'Bug' });
//                                  ^ Property 'repo' is missing`,
		link: ['TypeScript', '/concepts/typescript'],
	},
	{
		title: 'One route for all webhooks',
		without:
			'For each app: a route, a signature check, and a lookup to find out which customer the event is about.',
		body: 'Point every app at one route. Corsair finds the app and the customer, checks the signature, updates the saved record and runs your code.',
		icon: 'M4 12h6M14 12h6M12 4v4M12 16v4M12 15a3 3 0 1 0 0-6a3 3 0 0 0 0 6',
		file: 'corsair.ts',
		code: `slack({
  webhookHooks: {
    messages: {
      message: {
        after: async (ctx, result) => {
          await queue.add('slack-message', { tenant: ctx.tenantId, result });
        },
      },
    },
  },
});`,
		note: 'queue stands for your own job queue.',
		link: ['Webhooks', '/concepts/webhooks'],
	},
	{
		title: 'A copy you can query',
		without:
			'Design tables, write a sync job and stay under each app’s rate limit whenever someone opens a list.',
		body: 'Calls and webhooks save records in your own database. Lists and search read from there, so they don’t use up an app’s rate limit.',
		icon: 'M5 6c0-3 14-3 14 0s-14 3-14 0M5 6v12c0 3 14 3 14 0V6M5 12c0 3 14 3 14 0',
		file: 'search.ts',
		code: `const open = await acme.github.db.issues.search({
  data: { state: 'open' },
  limit: 50,
});`,
		link: ['Database', '/concepts/database'],
	},
	{
		title: 'A yes before risky calls',
		without:
			'Decide what counts as risky in every app, hold the call, show it to someone and run it exactly once.',
		body: 'Every operation is marked read, write or destructive. Pick a mode, then change single operations. A blocked call waits for a person and then runs once with the same arguments.',
		icon: 'M12 3l8 3v6c0 5-3.5 7.7-8 9c-4.5-1.3-8-4-8-9V6ZM8.6 12l2.5 2.500l4.5-5',
		file: 'corsair.ts',
		code: `github({
  permissions: {
    mode: 'cautious', // destructive calls need a yes
    overrides: { 'repositories.delete': 'deny' },
  },
});`,
		link: ['Permissions', '/concepts/permissions'],
	},
	{
		title: 'Tools for your agent',
		without:
			'Write one tool for each endpoint and fill the model’s context with hundreds of definitions.',
		body: 'Your model gets three tools for every app you add: list the operations, read one’s arguments, and run a short script.',
		icon: 'M7 8h10v10H7ZM12 8V4M4 12v3M20 12v3M10 12v1.500M14 12v1.5',
		file: 'agent.ts',
		code: `import Anthropic from '@anthropic-ai/sdk';
import { AnthropicProvider } from '@corsair-dev/mcp';

const tools = new AnthropicProvider().build({
  corsair: corsair.withTenant('acme'), // one customer per agent
});

const message = await new Anthropic().beta.messages.toolRunner({
  model: 'claude-sonnet-5-6',
  max_tokens: 4096,
  tools,
  messages: [{ role: 'user', content: 'Which open issues mention checkout?' }],
});`,
		note: 'There are adapters for the Claude Agent SDK, OpenAI, Vercel AI SDK, Mastra, LangChain and LlamaIndex too.',
		link: ['Agent frameworks', '/mcp-adapters/mcp-adapters'],
	},
];
