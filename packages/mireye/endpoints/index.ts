import type { z } from 'zod';
import type { MireyeContext } from '..';
import { requestMireye } from '../client';
import {
	additionalEndpoints,
	additionalMeta,
	additionalSchemas,
} from './additional';
import {
	CatalogInputSchema,
	CatalogOutputSchema,
	FetchInputSchema,
	FetchOutputSchema,
	GeocodeInputSchema,
	GeocodeOutputSchema,
	MireyeEndpointInputSchemas,
	MireyeEndpointOutputSchemas,
} from './types';

async function list(
	ctx: MireyeContext,
	input: z.input<typeof CatalogInputSchema>,
) {
	CatalogInputSchema.parse(input);
	return requestMireye(
		ctx.key,
		{ method: 'GET', url: '/v1/meta/fields' },
		CatalogOutputSchema,
	);
}
async function geocode(
	ctx: MireyeContext,
	input: z.input<typeof GeocodeInputSchema>,
) {
	const args = GeocodeInputSchema.parse(input);
	return requestMireye(
		ctx.key,
		{
			method: 'POST',
			url: '/v1/geocode',
			body: args,
			mediaType: 'application/json',
		},
		GeocodeOutputSchema,
	);
}
async function fetch(
	ctx: MireyeContext,
	input: z.input<typeof FetchInputSchema>,
) {
	const args = FetchInputSchema.parse(input);
	return requestMireye(
		ctx.key,
		{
			method: 'POST',
			url: '/v1/fetch',
			body: args,
			mediaType: 'application/json',
		},
		FetchOutputSchema,
	);
}

export const endpoints = {
	...additionalEndpoints,
	fields: { ...additionalEndpoints.fields, list },
	locations: { ...additionalEndpoints.locations, geocode, fetch },
} as const;

export const endpointSchemas = {
	...additionalSchemas,
	'fields.list': {
		input: MireyeEndpointInputSchemas.listFields,
		output: CatalogOutputSchema,
	},
	'locations.geocode': {
		input: MireyeEndpointInputSchemas.geocode,
		output: MireyeEndpointOutputSchemas.geocode,
	},
	'locations.fetch': {
		input: MireyeEndpointInputSchemas.fetch,
		output: FetchOutputSchema,
	},
} as const;

export const endpointMeta = {
	...additionalMeta,
	'fields.list': {
		riskLevel: 'read',
		description:
			'List the Fetch fields and presets, with sources and units (free, no key needed).',
	},
	'locations.geocode': {
		riskLevel: 'read',
		description:
			'Resolve a US street address to a coordinate, with its match accuracy (free). A coordinate is not parcel identity: use locations.enrich for that.',
	},
	'locations.fetch': {
		riskLevel: 'read',
		description:
			'Fetch free public, source-cited fields (flood, fire, terrain, power, broadband…) for a US address or coordinate. Check partial_failures and each field status.',
	},
} as const;
