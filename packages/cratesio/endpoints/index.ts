import type { CorsairEndpoint } from 'corsair/core';
import { get, request } from '../client';
import type { CratesIOContext } from '../index';
import type {
	CratesIOEndpointInputs,
	CratesIOEndpointOutputs,
	CratesIOOperation,
} from './types';
import {
	CratesIOEndpointInputSchemas,
	CratesIOEndpointOutputSchemas,
} from './types';

type Endpoint<K extends CratesIOOperation> = CorsairEndpoint<
	CratesIOContext,
	CratesIOEndpointInputs[K],
	CratesIOEndpointOutputs[K]
>;
function operation<K extends CratesIOOperation>(
	id: K,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (args: CratesIOEndpointInputs[K], key: string) => Promise<unknown>,
): Endpoint<K> {
	return async (ctx, args) => {
		const input = CratesIOEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for CratesIO ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as CratesIOEndpointInputs[K], ctx.key);
		const output = CratesIOEndpointOutputSchemas[id].safeParse(data);
		if (!output.success)
			throw new Error('Unexpected response for CratesIO ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as CratesIOEndpointOutputs[K];
	};
}

const path = (name: string) => '/api/v1/crates/' + encodeURIComponent(name);
const release = (a: { name: string; version: string }) =>
	path(a.name) + '/' + encodeURIComponent(a.version);
export const cratesioEndpoints = {
	invitations: {
		forCrate: operation('invitations.forCrate', (a, k) =>
			request('/api/v1/crate_owner_invitations', a, undefined, 'GET', {
				key: k,
			}),
		),
		received: operation('invitations.received', (a, k) =>
			request('/api/v1/crate_owner_invitations', a, undefined, 'GET', {
				key: k,
			}),
		),
		accept: operation('invitations.accept', (a, k) =>
			request(
				'/api/v1/crate_owner_invitations/' + a.id,
				{},
				undefined,
				'PATCH',
				{ key: k, body: { crate_owner_invitation: { state: 'accepted' } } },
			),
		),
		decline: operation('invitations.decline', (a, k) =>
			request(
				'/api/v1/crate_owner_invitations/' + a.id,
				{},
				undefined,
				'PATCH',
				{ key: k, body: { crate_owner_invitation: { state: 'declined' } } },
			),
		),
		revoke: operation('invitations.revoke', (a, k) =>
			request(
				'/api/v1/crate_owner_invitations/' + a.id,
				{},
				undefined,
				'PATCH',
				{ key: k, body: { crate_owner_invitation: { state: 'revoked' } } },
			),
		),
	},
	crates: {
		get: operation('crates.get', (a) =>
			get(path(a.name), {
				include: a.full
					? 'full'
					: 'default_version,keywords,categories,downloads',
			}),
		),
		search: operation('crates.search', ({ include_yanked, ids, ...a }) =>
			get('/api/v1/crates', {
				...a,
				include_yanked: include_yanked ? 'yes' : undefined,
				'ids[]': ids,
			}),
		),
	},
	versions: {
		yank: operation('versions.yank', (a, k) =>
			request(release(a) + '/yank', {}, undefined, 'DELETE', { key: k }),
		),
		unyank: operation('versions.unyank', (a, k) =>
			request(release(a) + '/unyank', {}, undefined, 'PUT', { key: k }),
		),
		list: operation(
			'versions.list',
			({ name, versions, tracks, per_page = 25, ...a }) =>
				get(path(name) + '/versions', {
					...a,
					per_page,
					include: tracks ? 'release_tracks' : undefined,
					'nums[]': versions,
				}),
		),
		get: operation('versions.get', (a) => get(release(a))),
	},
	dependencies: {
		list: operation('dependencies.list', (a) =>
			get(release(a) + '/dependencies'),
		),
		reverse: operation('dependencies.reverse', ({ name, ...a }) =>
			get(path(name) + '/reverse_dependencies', a),
		),
	},
	downloads: {
		crate: operation('downloads.crate', (a) =>
			get(path(a.name) + '/downloads', {
				include: a.versions ? 'versions' : undefined,
			}),
		),
		version: operation('downloads.version', (a) =>
			get(release(a) + '/downloads', { before_date: a.before_date }),
		),
	},
	owners: {
		add: operation('owners.add', (a, k) =>
			request(path(a.name) + '/owners', {}, undefined, 'PUT', {
				key: k,
				body: { owners: a.owners },
			}),
		),
		remove: operation('owners.remove', (a, k) =>
			request(path(a.name) + '/owners', {}, undefined, 'DELETE', {
				key: k,
				body: { owners: a.owners },
			}),
		),
		list: operation('owners.list', (a) => get(path(a.name) + '/owners')),
		users: operation('owners.users', (a) => get(path(a.name) + '/owner_user')),
		teams: operation('owners.teams', (a) => get(path(a.name) + '/owner_team')),
	},
	categories: {
		list: operation('categories.list', (a) => get('/api/v1/categories', a)),
		get: operation('categories.get', (a) =>
			get('/api/v1/categories/' + encodeURIComponent(a.slug)),
		),
		slugs: operation('categories.slugs', () => get('/api/v1/category_slugs')),
	},
	keywords: {
		list: operation('keywords.list', (a) => get('/api/v1/keywords', a)),
		get: operation('keywords.get', (a) =>
			get('/api/v1/keywords/' + encodeURIComponent(a.keyword)),
		),
	},
	users: {
		get: operation('users.get', (a) =>
			get('/api/v1/users/' + encodeURIComponent(a.login), {
				include: 'linked_accounts',
			}),
		),
		stats: operation('users.stats', (a) =>
			get('/api/v1/users/' + a.id + '/stats'),
		),
	},
	teams: {
		get: operation('teams.get', (a) =>
			get('/api/v1/teams/' + encodeURIComponent(a.team)),
		),
	},
	registry: {
		summary: operation('registry.summary', () => get('/api/v1/summary')),
		status: operation('registry.status', () => get('/api/v1/site_metadata')),
	},
} as const;
