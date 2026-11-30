import type { z } from 'zod';
import type { DatabuddyContext } from '..';
import { requestDatabuddy } from '../client';
import {
	additionalEndpoints,
	additionalMeta,
	additionalSchemas,
} from './additional';
import {
	DatabuddyEndpointInputSchemas,
	DatabuddyEndpointOutputSchemas,
	QueryInputSchema,
	QueryOutputSchema,
	QueryTypesInputSchema,
	QueryTypesOutputSchema,
	WebsitesInputSchema,
	WebsitesOutputSchema,
} from './types';

async function list(
	ctx: DatabuddyContext,
	input: z.input<typeof WebsitesInputSchema>,
) {
	WebsitesInputSchema.parse(input);
	return requestDatabuddy(
		ctx.key,
		{ method: 'GET', url: '/v1/query/websites' },
		WebsitesOutputSchema,
	);
}
async function listQueryTypes(
	ctx: DatabuddyContext,
	input: z.input<typeof QueryTypesInputSchema>,
) {
	const args = QueryTypesInputSchema.parse(input);
	return requestDatabuddy(
		ctx.key,
		{
			method: 'GET',
			url: '/v1/query/types',
			query: { include_meta: args.includeMeta },
		},
		QueryTypesOutputSchema,
	);
}
async function query(
	ctx: DatabuddyContext,
	input: z.input<typeof QueryInputSchema>,
) {
	const args = QueryInputSchema.parse(input);
	return requestDatabuddy(
		ctx.key,
		{
			method: 'POST',
			url: '/v1/query',
			query: args.scope,
			body: args.report,
			mediaType: 'application/json',
		},
		QueryOutputSchema,
	);
}

export const endpoints = {
	...additionalEndpoints,
	websites: { ...additionalEndpoints.websites, list },
	analytics: { listQueryTypes, query },
} as const;

export const endpointSchemas = {
	...additionalSchemas,
	'websites.list': {
		input: DatabuddyEndpointInputSchemas.listWebsites,
		output: WebsitesOutputSchema,
	},
	'analytics.listQueryTypes': {
		input: DatabuddyEndpointInputSchemas.listQueryTypes,
		output: DatabuddyEndpointOutputSchemas.listQueryTypes,
	},
	'analytics.query': {
		input: DatabuddyEndpointInputSchemas.query,
		output: QueryOutputSchema,
	},
} as const;

export const endpointMeta = {
	...additionalMeta,
	'websites.list': {
		riskLevel: 'read',
		description: 'List websites the Databuddy API key can access.',
	},
	'analytics.listQueryTypes': {
		riskLevel: 'read',
		description: 'List available analytics query types and date presets.',
	},
	'analytics.query': {
		riskLevel: 'read',
		description:
			'Run Databuddy analytics queries with date ranges, filters, and pagination.',
	},
} as const;
