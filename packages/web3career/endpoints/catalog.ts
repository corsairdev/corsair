// Generated with endpoints/operation-types.ts from Web3Career's OpenAPI spec:
// one entry per operation in web3career-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { web3careerSchemaEntry } from './openapi-schema';
import { createWeb3CareerOperation as op } from './operations';

export const web3careerEndpointsNested = {
	jobs: {
		rss: op('jobs.rss'),
		search: op('jobs.search'),
	},
} as const;

export const web3careerEndpointSchemas = {
	'jobs.rss': web3careerSchemaEntry('jobs.rss'),
	'jobs.search': web3careerSchemaEntry('jobs.search'),
} satisfies RequiredPluginEndpointSchemas<typeof web3careerEndpointsNested>;

export const web3careerEndpointMeta = {
	'jobs.rss': {
		riskLevel: 'read',
		description:
			'Fetch the filtered RSS feed. Preserve the provider’s attribution links when displaying entries.',
	},
	'jobs.search': {
		riskLevel: 'read',
		description:
			'Search the latest job listings. Use apply_url unchanged for follow-link attribution.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof web3careerEndpointsNested
>;
