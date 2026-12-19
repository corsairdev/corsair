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
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (args: NuGetEndpointInputs[K], ctx: NuGetContext) => Promise<unknown>,
): Endpoint<K> {
	return async (ctx, args) => {
		const input = NuGetEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for NuGet ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as NuGetEndpointInputs[K], ctx);
		const output = NuGetEndpointOutputSchemas[id].safeParse(data);
		if (!output.success) throw new Error('Unexpected response for NuGet ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as NuGetEndpointOutputs[K];
	};
}

// NuGet catalog timestamps include fractions finer than Date's millisecond
// precision. Parse only whole seconds and compare the fractional digits separately.
function timestamp(value: string) {
	const whole = Date.parse(value.replace(/\.\d+/, ''));
	const fraction = value.match(/\.(\d+)/)?.[1]?.replace(/0+$/, '') ?? '';
	return { whole, fraction };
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
		suggest: operation(
			'versions.suggest',
			async ({ skip = 0, take, ...params }) => {
				// With an id, NuGet returns all versions regardless of skip and take.
				const response = await get(
					'/autocomplete',
					{ ...params, semVerLevel: '2.0.0' },
					search,
				);
				const parsed =
					NuGetEndpointOutputSchemas['versions.suggest'].safeParse(response);
				if (!parsed.success)
					throw new Error('Unexpected response for NuGet versions.suggest');
				return {
					...parsed.data,
					data: parsed.data.data.slice(
						skip,
						take === undefined ? undefined : skip + take,
					),
				};
			},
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
				const cutoff = after && timestamp(after);
				const rows = parsed.data.items.filter((item) => {
					if (!cutoff) return true;
					const commit = timestamp(item.commitTimeStamp);
					return (
						commit.whole > cutoff.whole ||
						(commit.whole === cutoff.whole &&
							commit.fraction >= cutoff.fraction)
					);
				});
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
