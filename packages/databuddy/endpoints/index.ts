import type { z } from 'zod';
import type { DatabuddyContext } from '..';
import { DATABUDDY_BASKET_URL, requestDatabuddy } from '../client';
import { generatedEndpoints, generatedMeta } from './generated';
import {
	BasketOutputSchema,
	CompileInputSchema,
	CompileOutputSchema,
	databuddyEndpointSchemaMap,
	GroupInputSchema,
	IdentifyInputSchema,
	ListQueryTypesInputSchema,
	ListQueryTypesOutputSchema,
	ListWebsitesInputSchema,
	ListWebsitesOutputSchema,
	QueryInputSchema,
	QueryOutputSchema,
	TrackInputSchema,
	TrackOutputSchema,
} from './types';

async function listWebsites(
	ctx: DatabuddyContext,
	input: z.input<typeof ListWebsitesInputSchema>,
) {
	ListWebsitesInputSchema.parse(input ?? {});
	return requestDatabuddy(
		ctx.key,
		{ method: 'GET', url: '/v1/query/websites' },
		ListWebsitesOutputSchema,
	);
}

async function listQueryTypes(
	ctx: DatabuddyContext,
	input: z.input<typeof ListQueryTypesInputSchema>,
) {
	const args = ListQueryTypesInputSchema.parse(input ?? {});
	return requestDatabuddy(
		ctx.key,
		{
			method: 'GET',
			url: '/v1/query/types',
			query: { include_meta: args.includeMeta },
		},
		ListQueryTypesOutputSchema,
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

async function compile(
	ctx: DatabuddyContext,
	input: z.input<typeof CompileInputSchema>,
) {
	const args = CompileInputSchema.parse(input);
	return requestDatabuddy(
		ctx.key,
		{
			method: 'POST',
			url: '/v1/query/compile',
			body: args,
			mediaType: 'application/json',
		},
		CompileOutputSchema,
	);
}

async function track(
	ctx: DatabuddyContext,
	input: z.input<typeof TrackInputSchema>,
) {
	const args = TrackInputSchema.parse(input);
	return requestDatabuddy(
		ctx.key,
		{
			method: 'POST',
			url: '/track',
			body: args.events,
			mediaType: 'application/json',
		},
		TrackOutputSchema,
		DATABUDDY_BASKET_URL,
	);
}

async function identify(
	ctx: DatabuddyContext,
	input: z.input<typeof IdentifyInputSchema>,
) {
	const args = IdentifyInputSchema.parse(input);
	return requestDatabuddy(
		ctx.key,
		{
			method: 'POST',
			url: '/identify',
			body: args,
			mediaType: 'application/json',
		},
		BasketOutputSchema,
		DATABUDDY_BASKET_URL,
	);
}

async function group(
	ctx: DatabuddyContext,
	input: z.input<typeof GroupInputSchema>,
) {
	const args = GroupInputSchema.parse(input);
	return requestDatabuddy(
		ctx.key,
		{
			method: 'POST',
			url: '/group',
			body: args,
			mediaType: 'application/json',
		},
		BasketOutputSchema,
		DATABUDDY_BASKET_URL,
	);
}

export const endpoints = {
	...generatedEndpoints,
	analytics: { listWebsites, listQueryTypes, query, compile },
	events: { track, identify, group },
} as const;

export const endpointSchemas = databuddyEndpointSchemaMap;

export const endpointMeta = {
	...generatedMeta,
	'analytics.listWebsites': {
		riskLevel: 'read',
		description:
			'List the websites this API key can query, with their IDs for analytics.query. API key scope: read:data.',
	},
	'analytics.listQueryTypes': {
		riskLevel: 'read',
		description:
			'List the analytics query types (summary_metrics, top_pages, …), their allowed filters and the date presets.',
	},
	'analytics.query': {
		riskLevel: 'read',
		description:
			'Run one analytics report, or a batch of up to 25, for a website, link, uptime monitor or organization, with a date range or preset, filters, granularity, sorting and page/limit pagination. Check each parameter’s success field: one can fail while the others succeed. API key scope: read:data.',
	},
	'analytics.compile': {
		riskLevel: 'read',
		description:
			'Validate and compile one analytics query without running it, returning the SQL it would run. API key scope: read:data.',
	},
	'events.track': {
		riskLevel: 'write',
		description:
			'Record custom events through the Basket API (basket.databuddy.cc/track), one or many in one request. Events that fail validation come back in rejected; the others are stored. API key scope: track:events.',
	},
	'events.identify': {
		riskLevel: 'write',
		description:
			'Link a visitor to your own user ID and set the profile’s traits (Basket /identify). API key scope: track:events.',
	},
	'events.group': {
		riskLevel: 'write',
		description:
			'Set traits on an account such as a company or workspace (Basket /group). API key scope: track:events.',
	},
} as const;
