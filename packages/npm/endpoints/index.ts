import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { NpmRequest } from '../client';
import { send } from '../client';
import type { NpmContext } from '../index';
import type {
	NpmEndpointInputs,
	NpmEndpointOutputs,
	NpmOperation,
} from './types';
import {
	NpmEndpointInputSchemas,
	NpmEndpointOutputSchemas,
	versionIndex,
} from './types';

type Endpoint<K extends NpmOperation> = CorsairEndpoint<
	NpmContext,
	NpmEndpointInputs[K],
	NpmEndpointOutputs[K]
>;

function endpoint<K extends NpmOperation>(
	id: K,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (key: string, args: NpmEndpointInputs[K]) => Promise<unknown>,
): Endpoint<K> {
	return async (ctx, args) => {
		const parsed = NpmEndpointInputSchemas[id].safeParse(args);
		if (!parsed.success) throw new Error('Invalid input for npm ' + id);
		// Indexed access loses the operation-specific type when Zod parses a union.
		// The matching input schema just validated this ID's arguments.
		const value = await run(ctx.key, parsed.data as NpmEndpointInputs[K]);
		const result = NpmEndpointOutputSchemas[id].safeParse(value);
		if (!result.success) throw new Error('Unexpected response for npm ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return result.data as NpmEndpointOutputs[K];
	};
}

function read<K extends NpmOperation>(
	id: K,
	request: (args: NpmEndpointInputs[K]) => NpmRequest,
) {
	return endpoint(id, (key, args) => send(key, request(args)));
}

// npm treats the scoped package as a single path segment, including for access and tags.
const escapeName = (name: string) =>
	encodeURIComponent(name).replace(/^%40/, '@');
const tagsPath = (name: string) =>
	'/-/package/' + escapeName(name) + '/dist-tags';
const downloadPath = (
	kind: 'point' | 'range',
	period: string,
	names: string[] = [],
) =>
	'/downloads/' +
	kind +
	'/' +
	period +
	(names.length ? '/' + names.map(escapeName).join(',') : '');

async function changeTag(
	key: string,
	args:
		| NpmEndpointInputs['distTags.set']
		| NpmEndpointInputs['distTags.remove'],
) {
	const path = tagsPath(args.package);
	const target = 'version' in args ? args.version : undefined;
	if (!key) throw new AuthMissingError('npm', 'api_key');
	// As in the npm CLI, avoid a redundant mutation and refuse to remove a missing tag.
	const current = NpmEndpointOutputSchemas['distTags.list'].safeParse(
		await send(key, { path }),
	);
	if (!current.success) throw new Error('Unexpected npm tag map');
	if (target && current.data[args.tag] === target) return current.data;
	if (!target && !Object.hasOwn(current.data, args.tag))
		throw new Error('The requested npm tag does not exist');
	await send(key, {
		path: path + '/' + encodeURIComponent(args.tag),
		method: target ? 'PUT' : 'DELETE',
		body: target,
	});
	// Tag writes may already have committed. A failed confirmation must never
	// retry the mutation, even when a read normally could be retried.
	const message =
		'Could not confirm the npm tag change. Check distTags.list before trying again.';
	let tags: NpmEndpointOutputs['distTags.list'];
	try {
		tags = NpmEndpointOutputSchemas['distTags.list'].parse(
			await send(key, { path }),
		);
	} catch (error) {
		if (error instanceof ApiError) {
			error.message = message + ' ' + error.message;
			throw error;
		}
		throw new Error(message);
	}
	if (target ? tags[args.tag] !== target : Object.hasOwn(tags, args.tag))
		throw new Error(message);
	return tags;
}

export const npmEndpoints = {
	account: {
		whoami: read('account.whoami', () => ({
			path: '/-/whoami',
			auth: 'required',
		})),
	},
	packages: {
		search: read('packages.search', (query) => ({
			path: '/-/v1/search',
			query,
		})),
		get: read('packages.get', (a) => ({
			path: '/' + escapeName(a.package),
			abbreviated: a.abbreviated,
		})),
		listVersions: endpoint('packages.listVersions', async (key, a) => {
			const result = versionIndex.safeParse(
				await send(key, { path: '/' + escapeName(a.package) }),
			);
			if (!result.success) throw new Error('Unexpected npm version index');
			const index = result.data;
			return {
				name: index.name,
				'dist-tags': index['dist-tags'],
				versions: Object.values(index.versions).map(
					({ version, deprecated }) => ({
						version,
						deprecated,
						publishedAt: index.time?.[version],
					}),
				),
			};
		}),
		getVersion: read('packages.getVersion', (a) => ({
			path: '/' + escapeName(a.package) + '/' + encodeURIComponent(a.version),
		})),
		attestations: read('packages.attestations', (a) => ({
			path:
				'/-/npm/v1/attestations/' +
				escapeName(a.package) +
				'@' +
				encodeURIComponent(a.version),
		})),
	},
	distTags: {
		list: read('distTags.list', (a) => ({ path: tagsPath(a.package) })),
		set: endpoint('distTags.set', changeTag),
		remove: endpoint('distTags.remove', changeTag),
	},
	staged: {
		list: read('staged.list', ({ package: name, page = 0, perPage = 100 }) => ({
			path: '/-/stage',
			auth: 'required',
			query: { page, perPage, package: name },
		})),
		get: read('staged.get', (a) => ({
			path: '/-/stage/' + a.id,
			auth: 'required',
		})),
	},
	access: {
		trustedPublishers: read('access.trustedPublishers', (a) => ({
			path: '/-/package/' + escapeName(a.package) + '/trust',
			auth: 'required',
		})),
		visibility: read('access.visibility', (a) => ({
			path: '/-/package/' + escapeName(a.package) + '/visibility',
		})),
		collaborators: read('access.collaborators', (a) => ({
			path: '/-/package/' + escapeName(a.package) + '/collaborators',
		})),
	},
	users: {
		packages: read('users.packages', (a) => ({
			path: '/-/user/' + a.user + '/package',
		})),
	},
	organizations: {
		packages: read('organizations.packages', (a) => ({
			path: '/-/org/' + a.org + '/package',
		})),
		members: read('organizations.members', (a) => ({
			path: '/-/org/' + a.org + '/user',
		})),
		teams: read('organizations.teams', (a) => ({
			path: '/-/org/' + a.org + '/team',
			auth: 'required',
			query: { format: 'cli' },
		})),
	},
	teams: {
		members: read('teams.members', (a) => ({
			path: '/-/team/' + a.org + '/' + a.team + '/user',
			auth: 'required',
			query: { format: 'cli' },
		})),
		packages: read('teams.packages', (a) => ({
			path: '/-/team/' + a.org + '/' + a.team + '/package',
			auth: 'required',
		})),
	},
	downloads: {
		total: read('downloads.total', (a) => ({
			path: downloadPath('point', a.period, a.package ? [a.package] : []),
			downloads: true,
		})),
		daily: read('downloads.daily', (a) => ({
			path: downloadPath('range', a.period, a.package ? [a.package] : []),
			downloads: true,
		})),
		bulkTotals: read('downloads.bulkTotals', (a) => ({
			path: downloadPath('point', a.period, a.packages),
			downloads: true,
		})),
		bulkDaily: read('downloads.bulkDaily', (a) => ({
			path: downloadPath('range', a.period, a.packages),
			downloads: true,
		})),
		byVersion: read('downloads.byVersion', (a) => ({
			path: '/versions/' + escapeName(a.package) + '/last-week',
			downloads: true,
		})),
	},
} as const;
