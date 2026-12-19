import type { CorsairEndpoint } from 'corsair/core';
import { changeListing, get } from '../client';
import type { NuGetContext } from '../index';
import type {
	NuGetEndpointInputs,
	NuGetEndpointOutputs,
	NuGetOperation,
} from './types';
import {
	catalogIndex,
	NuGetEndpointInputSchemas,
	NuGetEndpointOutputSchemas,
} from './types';

type Endpoint<K extends NuGetOperation> = CorsairEndpoint<
	NuGetContext,
	NuGetEndpointInputs[K],
	NuGetEndpointOutputs[K]
>;
function operation<K extends NuGetOperation>(
	id: K,
	run: (args: NuGetEndpointInputs[K], ctx: NuGetContext) => Promise<unknown>,
): Endpoint<K> {
	return async (ctx, args) => {
		const input = NuGetEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for NuGet ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as NuGetEndpointInputs[K], ctx);
		const output = NuGetEndpointOutputSchemas[id].safeParse(data);
		if (!output.success) throw new Error('Unexpected response for NuGet ' + id);
		return output.data as NuGetEndpointOutputs[K];
	};
}

const root = (id: string) =>
	'/v3/registration5-gz-semver2/' + id.toLowerCase() + '/';
const search = 'https://azuresearch-usnc.nuget.org';
export const nugetEndpoints = {
	packages: {
		search: operation('packages.search', (a) =>
			get('/query', { ...a, semVerLevel: '2.0.0' }, search),
		),
		suggest: operation('packages.suggest', (a) =>
			get('/autocomplete', { ...a, semVerLevel: '2.0.0' }, search),
		),
	},
	versions: {
		suggest: operation('versions.suggest', (a) =>
			get('/autocomplete', { ...a, semVerLevel: '2.0.0' }, search),
		),
		list: operation('versions.list', (a) =>
			get('/v3-flatcontainer/' + a.id.toLowerCase() + '/index.json'),
		),
		get: operation('versions.get', (a) =>
			get(root(a.id) + a.version.toLowerCase() + '.json'),
		),
		unlist: operation('versions.unlist', (a, ctx) =>
			changeListing(a, 'DELETE', ctx.key),
		),
		relist: operation('versions.relist', (a, ctx) =>
			changeListing(a, 'POST', ctx.key),
		),
	},
	registrations: {
		index: operation('registrations.index', (a) =>
			get(root(a.id) + 'index.json'),
		),
		page: operation('registrations.page', (a) =>
			get(
				root(a.id) +
					'page/' +
					a.lower.toLowerCase() +
					'/' +
					a.upper.toLowerCase() +
					'.json',
			),
		),
	},
	catalog: {
		index: operation(
			'catalog.index',
			async ({ offset = 0, limit = 100, after }) => {
				const parsed = catalogIndex.safeParse(
					await get('/v3/catalog0/index.json'),
				);
				if (!parsed.success) throw new Error('Invalid NuGet catalog index');
				const rows = parsed.data.items.filter(
					(x) => !after || Date.parse(x.commitTimeStamp) >= Date.parse(after),
				);
				const end = offset + limit;
				return {
					...parsed.data,
					items: rows.slice(offset, end),
					count: rows.length,
					nextOffset: end < rows.length ? end : null,
				};
			},
		),
		page: operation('catalog.page', (a) =>
			get('/v3/catalog0/page' + a.page + '.json'),
		),
		entry: operation('catalog.entry', (a) => get(new URL(a.url).pathname)),
	},
	registry: {
		services: operation('registry.services', () => get('/v3/index.json')),
		signatures: operation('registry.signatures', () =>
			get('/v3-index/repository-signatures/5.0.0/index.json'),
		),
	},
	tools: {
		list: operation('tools.list', () =>
			get('/tools.json', {}, 'https://dist.nuget.org'),
		),
	},
} as const;
