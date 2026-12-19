import type { CorsairEndpoint } from 'corsair/core';
import { get } from '../client';
import type { HexPMContext } from '../index';
import type {
	HexPMEndpointInputs,
	HexPMEndpointOutputs,
	HexPMOperation,
} from './types';
import { HexPMEndpointInputSchemas, HexPMEndpointOutputSchemas } from './types';

type Endpoint<K extends HexPMOperation> = CorsairEndpoint<
	HexPMContext,
	HexPMEndpointInputs[K],
	HexPMEndpointOutputs[K]
>;
function operation<K extends HexPMOperation>(
	id: K,
	run: (args: HexPMEndpointInputs[K], ctx: HexPMContext) => Promise<unknown>,
): Endpoint<K> {
	return async (ctx, args) => {
		const input = HexPMEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for HexPM ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as HexPMEndpointInputs[K], ctx);
		const output = HexPMEndpointOutputSchemas[id].safeParse(data);
		if (!output.success) throw new Error('Unexpected response for HexPM ' + id);
		return output.data as HexPMEndpointOutputs[K];
	};
}

import { request } from '../client';
import { releaseIndex } from './types';

type Query = Record<string, string | number | undefined>;
const orgPath = (a: { organization: string }) => '/orgs/' + a.organization;
const basePath = (repo?: string) => (repo ? '/repos/' + repo : '');
const personal = (ctx: HexPMContext, path: string, q?: Query) =>
	request('/api' + path, q, undefined, 'GET', ctx.key || '');
function read(
	repo: string | undefined,
	ctx: HexPMContext,
	path: string,
	q?: Query,
) {
	const route = basePath(repo) + path;
	return repo && repo !== 'hexpm'
		? personal(ctx, route, q)
		: get('/api' + route, q);
}
function packageGet(
	a: { name: string; repository?: string },
	ctx: HexPMContext,
	suffix = '',
	q?: Query,
) {
	return read(a.repository, ctx, '/packages/' + a.name + suffix, q);
}

export const hexpmEndpoints = {
	packages: {
		get: operation('packages.get', (a, ctx) => packageGet(a, ctx)),
		list: operation('packages.list', ({ repository, ...q }, ctx) =>
			read(repository, ctx, '/packages', q),
		),
		audit: operation('packages.audit', (a, ctx) =>
			packageGet(a, ctx, '/audit-logs', { page: a.page }),
		),
	},
	releases: {
		get: operation('releases.get', ({ name, repository, version, ...q }, ctx) =>
			packageGet(
				{ name, repository },
				ctx,
				'/releases/' + encodeURIComponent(version),
				q,
			),
		),
		list: operation('releases.list', async (a, ctx) => {
			const parsed = releaseIndex.safeParse(await packageGet(a, ctx));
			if (!parsed.success) throw new Error('Invalid Hex.pm release list');
			const { releases, retirements } = parsed.data;
			const rows = releases.filter(
				(x) =>
					(a.hasDocs === undefined || a.hasDocs === x.has_docs) &&
					(a.retired === undefined ||
						a.retired === Boolean(retirements?.[x.version])),
			);
			const start = a.offset ?? 0,
				end = start + (a.limit ?? 25);
			return {
				releases: rows
					.slice(start, end)
					.map((r) => ({ ...r, retirement: retirements?.[r.version] ?? null })),
				total: rows.length,
				nextOffset: end < rows.length ? end : null,
			};
		}),
	},
	owners: {
		list: operation('owners.list', (a, ctx) => packageGet(a, ctx, '/owners')),
		get: operation('owners.get', (a, ctx) =>
			packageGet(a, ctx, '/owners/' + a.username),
		),
	},
	users: {
		get: operation('users.get', (a) => get('/api/users/' + a.username)),
	},
	repositories: {
		list: operation('repositories.list', (_, ctx) =>
			ctx.key ? personal(ctx, '/repos') : get('/api/repos'),
		),
		get: operation('repositories.get', (a, ctx) => read(a.repository, ctx, '')),
	},
	account: {
		me: operation('account.me', (_, ctx) => personal(ctx, '/users/me')),
		audit: operation('account.audit', (a, ctx) =>
			personal(ctx, '/users/me/audit-logs', a),
		),
	},
	organizations: {
		list: operation('organizations.list', (_, ctx) => personal(ctx, '/orgs')),
		get: operation('organizations.get', (a, ctx) => personal(ctx, orgPath(a))),
		members: operation('organizations.members', (a, ctx) =>
			personal(ctx, orgPath(a) + '/members'),
		),
		member: operation('organizations.member', (a, ctx) =>
			personal(ctx, orgPath(a) + '/members/' + a.username),
		),
		audit: operation('organizations.audit', (a, ctx) =>
			personal(ctx, orgPath(a) + '/audit-logs', { page: a.page }),
		),
	},
	staging: {
		release: operation('staging.release', (a, ctx) =>
			personal(
				ctx,
				basePath(a.repository) +
					'/packages/' +
					a.name +
					'/releases/' +
					encodeURIComponent(a.version) +
					'/staged',
			),
		),
		docs: operation('staging.docs', (a, ctx) =>
			personal(
				ctx,
				basePath(a.repository) +
					'/packages/' +
					a.name +
					'/releases/' +
					encodeURIComponent(a.version) +
					'/docs/staged',
			),
		),
	},
} as const;
