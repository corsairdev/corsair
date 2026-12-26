import type { NextConfig } from 'next';
import { REDIRECTED_INTEGRATIONS } from './src/lib/redirected-integrations';

const nextConfig: NextConfig = {
	// app/global-not-found.tsx: the 404 for URLs outside both root layouts.
	experimental: {
		globalNotFound: true,
	},
	// The icon route reads these by a computed path, which the build can't trace.
	outputFileTracingIncludes: {
		'/marks/[id]': ['../explorer/icons/*.png'],
		'/share/[...path]': [
			'../explorer/icons/*.png',
			'./src/components/site/share/assets/*',
			'../explorer/data/catalog.json',
		],
		'/plugin-icons/[id]': [
			'../explorer/icons/**/*',
			'../explorer/data/icon-manifest.json',
		],
		// The vendor links in each page's header: the icon manifest's domains and
		// the catalog's docsUrl.
		'/integrations/[slug]': [
			'../explorer/data/icon-manifest.json',
			'../explorer/data/catalog.json',
			'../explorer/data/categories.json',
			'../scripts/plugin-categories.json',
		],
		// The category filter, and the checked-in catalog when there's no database.
		'/integrations': [
			'../explorer/data/categories.json',
			'../scripts/plugin-categories.json',
			'../explorer/data/catalog.json',
		],
		// The listing's later pages and the full list its search fetches read the same files.
		'/integrations/page/[page]': [
			'../explorer/data/categories.json',
			'../scripts/plugin-categories.json',
			'../explorer/data/catalog.json',
		],
		'/api/integrations': [
			'../explorer/data/categories.json',
			'../scripts/plugin-categories.json',
			'../explorer/data/catalog.json',
		],
		// /start's app list when there's no database (previews, local runs).
		'/start': ['../explorer/data/catalog.json'],
	},
	// No page reads the per-plugin schemas (260 MB on 12-08, more with every
	// plugin). Kept out of every function so a read whose path the build can't
	// pin down can't pack them and push a function past Vercel's 250 MB limit.
	outputFileTracingExcludes: {
		'*': ['../explorer/data/plugins/**'],
	},
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'cdn.sanity.io',
			},
			// corsair.dev/built-with: each project's screenshot, kept in the awesome-corsair repo.
			{
				protocol: 'https',
				hostname: 'raw.githubusercontent.com',
				pathname: '/corsairdev/awesome-corsair/main/data/shots/**',
			},
		],
	},
	// Discovery files that registries (integrations.sh, agents) fetch: JSON, cacheable for an hour.
	async headers() {
		return [
			'/.well-known/integrations.json',
			'/.well-known/mcp/server-card.json',
		].map((source) => ({
			source,
			headers: [
				{ key: 'Content-Type', value: 'application/json; charset=utf-8' },
				{ key: 'Cache-Control', value: 'public, max-age=3600' },
				{ key: 'Access-Control-Allow-Origin', value: '*' },
			],
		}));
	},
	async redirects() {
		return [
			// Page 1 of the listing is /integrations itself. A config redirect keeps
			// the query (?category=), which a redirect from the page would drop.
			{
				source: '/integrations/page/1',
				destination: '/integrations',
				permanent: true,
			},
			// Deprecated plugins whose page now points at the replacement
			// (src/lib/redirected-integrations.ts).
			...Object.entries(REDIRECTED_INTEGRATIONS).flatMap(([from, to]) => [
				{
					source: `/integrations/${from}`,
					destination: `/integrations/${to}`,
					permanent: true,
				},
				{
					source: `/integrations/${from}/:path*`,
					destination: `/integrations/${to}`,
					permanent: true,
				},
			]),
			{
				source: '/partnerships',
				destination: '/partners',
				permanent: true,
			},
			{
				source: '/oss/waitlist',
				destination: '/oss',
				permanent: true,
			},
			// The MCP vs CLI benchmark page was removed; other sites still link to it.
			// The MCP vs API post covers the same comparison.
			{
				source: '/mcp-vs-cli',
				destination: '/blog/mcp-vs-api',
				permanent: true,
			},
			// The docs live on docs.corsair.dev. Some npm package homepages and
			// older links still point at corsair.dev/docs.
			{
				source: '/docs',
				destination: 'https://docs.corsair.dev',
				permanent: true,
			},
			{
				source: '/docs/:path*',
				destination: 'https://docs.corsair.dev/:path*',
				permanent: true,
			},
			// Lug, the MCP gateway, is one of Corsair's products (Products menu).
			{
				source: '/lug',
				destination: '/',
				permanent: true,
			},
			// Agents look for auth.md on the company's domain too; hub serves it.
			{
				source: '/auth.md',
				destination: 'https://hub.corsair.dev/auth.md',
				permanent: false,
			},
			// Old slug of this post, still linked from other pages.
			{
				source:
					'/blog/connecting-notion-jira-github-and-slack-to-your-ai-agent-without-separate-integrations',
				destination: '/blog/connect-notion-jira-github-slack-ai-agent-mcp',
				permanent: true,
			},
		];
	},
	// PostHog reverse proxy (US region): assets served from us-assets, everything
	// else (ingest, flags, recordings) from us.i. Specific rules must precede the
	// catch-all — first match wins.
	async rewrites() {
		return [
			// Each blog post as markdown, next to its page (app/blog-md).
			{
				source: '/blog/:slug.md',
				destination: '/blog-md/:slug',
			},
			// Agents are told to read SKILL.md as often as skill.md.
			{
				source: '/SKILL.md',
				destination: '/skill.md',
			},
			// The agent skills index (`npx skills add https://corsair.dev`) is served by
			// the gateway app on lug.dev, so there is one copy of it. lug.dev keeps
			// serving /.well-known after its pages move here.
			{
				source: '/.well-known/skills/:path*',
				destination: 'https://lug.dev/.well-known/skills/:path*',
			},
			{
				source: '/.well-known/agent-skills/:path*',
				destination: 'https://lug.dev/.well-known/agent-skills/:path*',
			},
			{
				source: '/ingest/static/:path*',
				destination: 'https://us-assets.i.posthog.com/static/:path*',
			},
			{
				source: '/ingest/array/:path*',
				destination: 'https://us-assets.i.posthog.com/array/:path*',
			},
			{
				source: '/ingest/:path*',
				destination: 'https://us.i.posthog.com/:path*',
			},
		];
	},
};

export default nextConfig;
