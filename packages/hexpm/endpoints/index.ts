import type { CorsairEndpoint } from 'corsair/core';
import type { Query } from '../client';
import { get, write } from '../client';
import type { HexPMContext } from '../index';
import type {
	HexPMEndpointInputs,
	HexPMEndpointOutputs,
	HexPMOperation,
} from './types';
import {
	HexPMEndpointInputSchemas,
	HexPMEndpointOutputSchemas,
	releaseIndex,
} from './types';

type Endpoint<K extends HexPMOperation> = CorsairEndpoint<
	HexPMContext,
	HexPMEndpointInputs[K],
	HexPMEndpointOutputs[K]
>;
function operation<K extends HexPMOperation>(
	id: K,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (args: HexPMEndpointInputs[K], ctx: HexPMContext) => Promise<unknown>,
): Endpoint<K> {
	return async (ctx, args) => {
		const input = HexPMEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for HexPM ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as HexPMEndpointInputs[K], ctx);
		const output = HexPMEndpointOutputSchemas[id].safeParse(data);
		if (!output.success) throw new Error('Unexpected response for HexPM ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as HexPMEndpointOutputs[K];
	};
}

const orgPath = (a: { organization: string }) => '/orgs/' + a.organization;
const basePath = (repo?: string) => (repo ? '/repos/' + repo : '');
const packagePath = (a: HexPMEndpointInputs['packages.get']) =>
	basePath(a.repository) + '/packages/' + a.name;
const releasePath = (a: HexPMEndpointInputs['releases.get']) =>
	packagePath(a) + '/releases/' + encodeURIComponent(a.version);
const ownerPath = (a: HexPMEndpointInputs['owners.get']) =>
	packagePath(a) + '/owners/' + a.username;
const memberPath = (a: HexPMEndpointInputs['organizations.member']) =>
	orgPath(a) + '/members/' + a.username;
const personal = (ctx: HexPMContext, path: string, q?: Query) =>
	get(path, q, ctx.key || '');
function read(
	repo: string | undefined,
	ctx: HexPMContext,
	path: string,
	q?: Query,
) {
	return repo && repo !== 'hexpm' ? personal(ctx, path, q) : get(path, q);
}

export const hexpmEndpoints = {
	packages: {
		get: operation('packages.get', (a, ctx) =>
			read(a.repository, ctx, packagePath(a)),
		),
		list: operation('packages.list', ({ repository, ...q }, ctx) =>
			read(repository, ctx, basePath(repository) + '/packages', q),
		),
		audit: operation('packages.audit', (a, ctx) =>
			read(a.repository, ctx, packagePath(a) + '/audit-logs', { page: a.page }),
		),
		retireAll: operation('packages.retireAll', (a, ctx) =>
			write(packagePath(a) + '/retire', ctx.key, {
				method: 'POST',
				body: { reason: a.reason, message: a.message, replace: a.replace },
			}),
		),
	},
	releases: {
		get: operation('releases.get', (a, ctx) =>
			read(a.repository, ctx, releasePath(a), {
				downloads: a.downloads,
				downloads_after: a.downloads_after,
				downloads_before: a.downloads_before,
			}),
		),
		list: operation('releases.list', async (a, ctx) => {
			const parsed = releaseIndex.safeParse(
				await read(a.repository, ctx, packagePath(a)),
			);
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
		retire: operation('releases.retire', (a, ctx) =>
			write(releasePath(a) + '/retire', ctx.key, {
				method: 'POST',
				body: { reason: a.reason, message: a.message },
			}),
		),
		unretire: operation('releases.unretire', (a, ctx) =>
			write(releasePath(a) + '/retire', ctx.key, { method: 'DELETE' }),
		),
		revert: operation('releases.revert', (a, ctx) =>
			write(releasePath(a), ctx.key, { method: 'DELETE' }),
		),
		deleteDocs: operation('releases.deleteDocs', (a, ctx) =>
			write(releasePath(a) + '/docs', ctx.key, { method: 'DELETE' }),
		),
	},
	owners: {
		list: operation('owners.list', (a, ctx) =>
			read(a.repository, ctx, packagePath(a) + '/owners'),
		),
		get: operation('owners.get', (a, ctx) =>
			read(a.repository, ctx, ownerPath(a)),
		),
		set: operation('owners.set', (a, ctx) =>
			write(ownerPath(a), ctx.key, { method: 'PUT', body: { level: a.level } }),
		),
		remove: operation('owners.remove', (a, ctx) =>
			write(ownerPath(a), ctx.key, { method: 'DELETE' }),
		),
	},
	users: {
		get: operation('users.get', (a) => get('/users/' + a.username)),
	},
	repositories: {
		list: operation('repositories.list', (_, ctx) =>
			ctx.key ? personal(ctx, '/repos') : get('/repos'),
		),
		get: operation('repositories.get', (a, ctx) =>
			read(a.repository, ctx, basePath(a.repository)),
		),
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
			personal(ctx, memberPath(a)),
		),
		inviteMember: operation('organizations.inviteMember', (a, ctx) =>
			write(orgPath(a) + '/members', ctx.key, {
				method: 'POST',
				status: 202,
				body: { name: a.username, role: a.role },
			}),
		),
		updateMember: operation('organizations.updateMember', (a, ctx) =>
			write(memberPath(a), ctx.key, {
				method: 'POST',
				status: 200,
				body: { role: a.role },
			}),
		),
		removeMember: operation('organizations.removeMember', (a, ctx) =>
			write(memberPath(a), ctx.key, { method: 'DELETE' }),
		),
		audit: operation('organizations.audit', (a, ctx) =>
			personal(ctx, orgPath(a) + '/audit-logs', { page: a.page }),
		),
	},
	staging: {
		release: operation('staging.release', (a, ctx) =>
			personal(ctx, releasePath(a) + '/staged'),
		),
		docs: operation('staging.docs', (a, ctx) =>
			personal(ctx, releasePath(a) + '/docs/staged'),
		),
	},
} as const;
