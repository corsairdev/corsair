import { cache } from 'react';
import { getAllPosts, getPostBySlug } from '@/lib/blog';

// Production always has the blog database, and a missing one must fail there.
const hasBlog =
	Boolean(process.env.DATABASE_URL) || process.env.VERCEL_ENV === 'production';

// Two opening paragraphs from three published posts, 2026-12-17, for preview
// builds and local runs without a database.
const excerpts = [
	{
		author: 'Corsair Team',
		description:
			"The best Claude connectors by job, with the tools we counted in six of them. Slack's page lists 11 tools. Our account got 33.",
		publishedAt: '2026-12-17T09:42:52.997Z',
		slug: 'best-claude-connectors',
		title: 'Best Claude connectors in 2026, and what each can change',
		excerpt: [
			'For most people the best Claude connectors are Gmail, Google Calendar, Google Drive and Slack, plus the one tool where your team tracks work: Notion, Linear, Asana or Atlassian. Add Figma for design, HubSpot for sales, Sentry for bugs and Granola for meeting notes. Turn on the ones you use every week and leave the rest off.',
			"Before you connect one, check what it can change. We connected six and counted their tools on December 16, 2026. Slack's directory page lists 11 tools, and our account got 33. Linear's page lists 22, and we got 81, including tools that delete comments and merge code changes.",
		],
	},
	{
		author: 'Corsair Team',
		description:
			'We asked GitHub the same question through MCP and the gh CLI. Default MCP cost 15,371 tokens. Scoped to one tool it cost 865, and gh cost 886.',
		publishedAt: '2026-12-17T09:42:22.997Z',
		slug: 'mcp-vs-cli',
		title: 'MCP vs CLI for AI agents: same task, tokens counted',
		excerpt: [
			"Use a CLI when your agent has a terminal and a good command-line tool exists for the job. Use MCP when the agent runs in a chat app, when other people need to sign in with their own accounts, or when you want to limit what the agent can change. The token gap people argue about mostly comes from loading tools you don't need.",
			"We tested that on December 16, 2026. We asked GitHub for the five newest open bugs in cli/cli, once through GitHub's official MCP server and once through the gh command. With default settings, MCP used 15,371 tokens. With one tool loaded and three fields requested, it used 865. gh, including reading its help page, used 886.",
		],
	},
	{
		author: 'Corsair Team',
		description:
			'ChatGPT connectors became apps in December 2025 and moved into plugins in July 2026. How to connect one, add a custom MCP server, and limit what it can do.',
		publishedAt: '2026-12-17T09:27:39.165Z',
		slug: 'chatgpt-connectors',
		title: 'ChatGPT connectors are now plugins: how to add one',
		excerpt: [
			'ChatGPT connectors link ChatGPT to your other apps, such as Google Drive, Slack and GitHub, so it can search them and take actions there. OpenAI no longer uses the name. Connectors became "apps" in December 2025, and since July 9, 2026 you find them in the plugin directory. To add one, open Settings > Plugins, pick the app, and choose Install plugin or Connect.',
			"The steps and limits below come from OpenAI's help pages, checked on December 16, 2026. We build Corsair, a ChatGPT plugin that connects many apps at once. We cover it near the end, with the cases where you don't need it.",
		],
	},
];
export const journal = cache(async () => {
	// With a real blog behind it, a failed read must stop the build. Falling back
	// would publish three posts and drop every other one.
	return hasBlog
		? getAllPosts()
		: excerpts.map(({ slug, title, description, author, publishedAt }) => ({
				slug,
				title,
				description,
				author,
				publishedAt,
				images: [] as string[],
			}));
});
// Only supplementary lists can be omitted. The blog index must surface failures.
export async function optionalPosts() {
	return journal().catch(() => []);
}
export const article = cache(async (slug: string) => {
	return hasBlog ? getPostBySlug(slug) : excerpts.find((s) => s.slug === slug);
});
