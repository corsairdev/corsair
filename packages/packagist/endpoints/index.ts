import type { CorsairEndpoint } from 'corsair/core';
import { get, mutate } from '../client';
import type { PackagistContext } from '../index';
import type {
	PackagistEndpointInputs,
	PackagistEndpointOutputs,
	PackagistOperation,
} from './types';
import {
	PackagistEndpointInputSchemas,
	PackagistEndpointOutputSchemas,
} from './types';

type Endpoint<K extends PackagistOperation> = CorsairEndpoint<
	PackagistContext,
	PackagistEndpointInputs[K],
	PackagistEndpointOutputs[K]
>;
function operation<K extends PackagistOperation>(
	id: K,
	run: (
		args: PackagistEndpointInputs[K],
		key: string | undefined,
		// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	) => Promise<unknown>,
): Endpoint<K> {
	return async (ctx, args) => {
		const input = PackagistEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for Packagist ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as PackagistEndpointInputs[K], ctx.key);
		const output = PackagistEndpointOutputSchemas[id].safeParse(data);
		if (!output.success)
			throw new Error('Unexpected response for Packagist ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as PackagistEndpointOutputs[K];
	};
}

import { z } from 'zod';

const packagePath = (name: string) => '/packages/' + name.toLowerCase();
function continuation(name: string, link: string) {
	const parsed = new URL(link);
	if (
		parsed.origin !== 'https://packagist.org' ||
		parsed.username ||
		parsed.password ||
		parsed.hash ||
		parsed.pathname !== packagePath(name) + '/dependents.json' ||
		[...parsed.searchParams.keys()].some((field) =>
			/^(?:username|apiToken)$/i.test(field),
		) ||
		!parsed.search
	)
		throw new Error('Invalid Packagist dependents cursor');
	return parsed.pathname + parsed.search;
}
const metadata = z.object({
	minified: z.literal('composer/2.0').optional(),
	// Composer metadata is sparse and inherits keys from preceding versions before validation.
	packages: z.record(z.string(), z.array(z.record(z.string(), z.unknown()))),
});
async function releases(
	input: string,
	dev = false,
	include: (index: number, version: string) => boolean,
) {
	const name = input.toLowerCase();
	const parsed = metadata.safeParse(
		await get(
			'/p2/' + name + (dev ? '~dev' : '') + '.json',
			{},
			'https://repo.packagist.org',
		),
	);
	if (!parsed.success) throw new Error('Invalid Composer 2 metadata');
	const rows = parsed.data.packages[name];
	if (!rows) throw new Error('Package missing from Composer 2 metadata');
	// Each minified record stores the fields that changed since the preceding release.
	const fields = new Map<string, unknown>();
	const versions: Record<string, unknown>[] = [];
	rows.forEach((row, index) => {
		if (!parsed.data.minified) fields.clear();
		for (const [k, v] of Object.entries(row)) {
			if (parsed.data.minified && v === '__unset') fields.delete(k);
			else fields.set(k, v);
		}
		const pkg = fields.get('name');
		const version = fields.get('version');
		if (
			typeof pkg !== 'string' ||
			pkg.toLowerCase() !== name ||
			typeof version !== 'string'
		)
			throw new Error('Invalid Composer release');
		// Expand the requested slice only. Older versions can inherit large manifests.
		if (include(index, version)) versions.push(Object.fromEntries(fields));
	});
	return { versions, total: rows.length };
}

const maintainerPath = ({
	name,
	username,
}: PackagistEndpointInputs['maintainers.add']) =>
	'/api' + packagePath(name) + '/maintainers/' + encodeURIComponent(username);
export const packagistEndpoints = {
	maintainers: {
		add: operation('maintainers.add', (a, key) =>
			mutate(maintainerPath(a), { method: 'PUT', key }),
		),
		remove: operation('maintainers.remove', (a, key) =>
			mutate(maintainerPath(a), { method: 'DELETE', key }),
		),
	},
	packages: {
		create: operation('packages.create', ({ repository }, key) =>
			mutate('/api/create-package', { method: 'POST', key, repository }),
		),
		edit: operation('packages.edit', ({ name, repository }, key) =>
			mutate('/api' + packagePath(name), { method: 'PUT', key, repository }),
		),
		update: operation('packages.update', ({ repository }, key) =>
			mutate('/api/update-package', { method: 'POST', key, repository }),
		),
		get: operation('packages.get', (a) => get(packagePath(a.name) + '.json')),
		search: operation('packages.search', (a) => get('/search.json', a)),
		popular: operation('packages.popular', (a) =>
			get('/explore/popular.json', a),
		),
		names: operation('packages.names', (a) => get('/packages/list.json', a)),
		directory: operation('packages.directory', (a) =>
			get('/packages/list.json', {
				...a,
				'fields[]': ['type', 'repository', 'abandoned'],
			}),
		),
		dependents: operation('packages.dependents', (a) =>
			get(
				a.next
					? continuation(a.name, a.next)
					: packagePath(a.name) + '/dependents.json',
				a.next ? {} : { order_by: a.order_by ?? 'none', requires: a.requires },
			),
		),
	},
	stats: {
		package: operation('stats.package', (a) =>
			get(packagePath(a.name) + '/stats.json'),
		),
		registry: operation('stats.registry', () => get('/statistics.json')),
	},
	versions: {
		delete: operation('versions.delete', ({ name, version }, key) =>
			mutate(
				'/api' +
					packagePath(name) +
					'/versions/' +
					version.split('/').map(encodeURIComponent).join('/'),
				{ method: 'DELETE', key, noContent: true },
			),
		),
		list: operation(
			'versions.list',
			async ({ name, dev, offset = 0, limit = 25 }) => {
				const end = offset + limit;
				const { versions, total } = await releases(
					name,
					dev,
					(i) => i >= offset && i < end,
				);
				return { versions, total, nextOffset: end < total ? end : null };
			},
		),
		get: operation('versions.get', async (a) => {
			const {
				versions: [item],
			} = await releases(a.name, a.dev, (_i, v) => v === a.version);
			if (!item)
				throw new Error('Version not found in this Packagist release channel');
			return item;
		}),
	},
	changes: {
		start: operation('changes.start', () => get('/metadata/changes.json')),
		list: operation('changes.list', (a) => get('/metadata/changes.json', a)),
	},
} as const;
