import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { prefect, prefectEndpointSchemas as schemas } from './index';

type Id = keyof typeof schemas;
// The fixtures span different operations. Each uses its own schema below.
type Sample = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	url: string;
	method: string;
	status: number;
	risk: string;
	// What the vendor sends, where the reply leaves a credential out.
	raw?: unknown;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const examples: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const opts = {
	key: 'fixture',
	workspace:
		'https://app.prefect.cloud/account/0d4e5ab6-8f9e-4a7b-9c1d-2e3f4a5b6c7d/workspace/7c9e6679-7425-40de-944b-e07fc1f90ae7/dashboard',
};
const plugin = prefect({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.prefect.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: Id, args: object) {
	const [g, v] = id.split('.');
	return api[g!]![v!]!(args);
}
function intercept() {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));

	return mock;
}
it('covers each registered operation once', () =>
	expect(wire.map((t) => t.id).sort()).toEqual(Object.keys(schemas).sort()));
it.each(wire)('$id sends the documented request', async (t) => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		t.response === null
			? new Response(null, { status: t.status })
			: Response.json(t.raw ?? t.response, { status: t.status }),
	);
	const result = await call(t.id, t.args);
	expect(result).toEqual(t.response);
	expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(t.url);
	expect(init).toMatchObject({ method: t.method, redirect: 'error' });
	const headers = new Headers(init?.headers);
	expect(headers.get('accept')).toBe('application/json');
	expect(headers.get('content-type')).toBe(
		t.args.body === undefined ? null : 'application/json',
	);
	expect(headers.get('authorization')).toBe('Bearer fixture');
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		t.args.body,
	);
});
it('parses the published request and response examples', () => {
	const failures: string[] = [];
	for (const t of examples) {
		const r = t.args
			? schemas[t.id].input.safeParse(t.args)
			: schemas[t.id].output.safeParse(t.response);
		if (!r.success)
			failures.push(
				t.id +
					' ' +
					(t.args ? 'input' : 'output') +
					' ' +
					r.error.issues.map((e) => e.path.join('.') + ' ' + e.code).join(','),
			);
	}
	expect(failures).toEqual([]);
});
const first = wire.find((t) => t.id === 'flows.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ detail: 'private' },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	const e = await call(first.id, {}).catch((err) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e).toMatchObject({ status: 429, retryAfter: 90000 });
	expect(e.message).not.toContain('private');
});
it('does not replay or expose an ambiguous change', async () => {
	const mock = intercept();
	const t = wire.find((x) => x.risk !== 'read')!;
	mock.mockRejectedValueOnce(new Error('private'));
	await expect(call(t.id, t.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
	expect(mock.mock.calls.filter(([url]) => String(url) === t.url)).toHaveLength(
		1,
	);
});
it('honors stored fields and permits per-field fallback only in confirmed default scope', async () => {
	const build = plugin.keyBuilder!;
	const keys = {
		get_api_key: async () => 'stored',
		get_workspace: async () => null,
	};
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys,
		authType: 'api_key',
	};
	expect(JSON.parse(await build(ctx as never, 'endpoint'))).toMatchObject({
		...opts,
		key: 'stored',
	});
	for (const c of [
		{ tenantId: 'default' },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'other', hasExplicitAccount: false },
	]) {
		await expect(build(c as never, 'endpoint')).rejects.toThrow();
	}
	for (const key of ['', '\nprivate', 'é', 'has space']) {
		await expect(
			build(
				{ ...ctx, keys: { ...keys, get_api_key: async () => key } } as never,
				'endpoint',
			),
		).rejects.toThrow();
	}
});

const ids =
	'/accounts/0d4e5ab6-8f9e-4a7b-9c1d-2e3f4a5b6c7d/workspaces/7c9e6679-7425-40de-944b-e07fc1f90ae7';
it.each([
	'https://app.prefect.cloud/account/0d4e5ab6-8f9e-4a7b-9c1d-2e3f4a5b6c7d/workspace/7c9e6679-7425-40de-944b-e07fc1f90ae7/runs?tab=flows#top',
	'https://api.prefect.cloud/api/accounts/0d4e5ab6-8f9e-4a7b-9c1d-2e3f4a5b6c7d/workspaces/7c9e6679-7425-40de-944b-e07fc1f90ae7',
	'app.prefect.cloud/account/0d4e5ab6-8f9e-4a7b-9c1d-2e3f4a5b6c7d/workspace/7c9e6679-7425-40de-944b-e07fc1f90ae7',
])('reads both IDs from %s', async (workspace) => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json([]));
	expect(
		await createCorsair({
			plugins: [prefect({ key: 'fixture', workspace })],
		}).prefect.api.flows.list({}),
	).toEqual([]);
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://api.prefect.cloud/api' + ids + '/flows/filter',
	);
});
it('explains an address that is not a workspace, before anything is sent', async () => {
	const mock = intercept();
	await expect(
		createCorsair({
			plugins: [
				prefect({
					key: 'fixture',
					workspace: 'https://app.prefect.cloud/account',
				}),
			],
		}).prefect.api.flows.list({}),
	).rejects.toThrow('Open the workspace in Prefect Cloud');
	expect(mock).not.toHaveBeenCalled();
});
it('takes next_page as Prefect returns it', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({ events: [], total: 0, next_page: null }),
	);
	await app.prefect.api.events.nextPage({
		pageToken:
			'https://api.prefect.cloud/api' +
			ids +
			'/events/filter/next?page-token=a%2Bb%3D',
	});
	expect(
		new URL(String(mock.mock.calls[0]![0])).searchParams.get('page-token'),
	).toBe('a+b=');
});
it('refuses a bulk change that would match everything', async () => {
	const mock = intercept();
	for (const filter of [
		{},
		{ id: { any_: [] } },
		{ operator: 'and_' },
		{ name: { like_: '' } },
		{ operator: 'or_', id: { any_: ['a'] }, name: {} },
		{ tags: { operator: 'or_', all_: ['x'], any_: [] } },
	]) {
		await expect(
			call('flowRuns.removeMany', { body: { flow_runs: filter } }),
		).rejects.toThrow('Invalid Prefect');
		await expect(
			call('flowRuns.setStateMany', {
				body: { flow_runs: filter, state: { type: 'CANCELLING' } },
			}),
		).rejects.toThrow('Invalid Prefect');
		await expect(
			call('flows.removeMany', { body: { flows: filter } }),
		).rejects.toThrow('Invalid Prefect');
		await expect(
			call('deployments.removeMany', { body: { deployments: filter } }),
		).rejects.toThrow('Invalid Prefect');
	}
	await expect(
		call('deployments.removeMany', {
			body: { deployments: { concurrency_limit: { ge_: 1 } } },
		}),
	).rejects.toThrow('Invalid Prefect');
	expect(mock).not.toHaveBeenCalled();
});
it('refuses bulk filters that nearly everything passes, and takes real ones', async () => {
	const mock = intercept();
	const open = [
		{ name: { like_: '%' } },
		{ name: { like_: ' _%' } },
		{ deployment_version_id: { deployment_id: 'd1' } },
		{ deployment_version_info: { deployment_id: 'd1' } },
		{ state: { type: { not_any_: ['RUNNING'] } } },
		{
			state: {
				type: {
					any_: [
						'SCHEDULED',
						'PENDING',
						'RUNNING',
						'COMPLETED',
						'FAILED',
						'CANCELLED',
						'CRASHED',
						'PAUSED',
						'CANCELLING',
					],
				},
			},
		},
		{ parent_task_run_id: { is_null_: true } },
		{ start_time: { after_: '1970-01-01T00:00:00Z' } },
		{ start_time: { before_: '2999-01-01T00:00:00Z' } },
		{ start_time: { before_: '2026-01-01T00:00:00' } },
		{ id: { any_: [''] } },
	];
	for (const flow_runs of open)
		await expect(
			call('flowRuns.removeMany', { body: { flow_runs } }),
		).rejects.toThrow('Invalid Prefect');
	await expect(
		call('flowRuns.removeMany', { body: { flow_runs: open[0] } }),
	).rejects.toThrow('Name what to change');
	await expect(
		call('deployments.removeMany', {
			body: { deployments: { flow_or_deployment_name: { like_: '%%' } } },
		}),
	).rejects.toThrow('Invalid Prefect');
	expect(mock).not.toHaveBeenCalled();
	for (const flow_runs of [
		{ name: { like_: 'old%' } },
		{ start_time: { before_: '2026-01-01T00:00:00Z' } },
		{ state: { type: { any_: ['CANCELLED'], not_any_: ['RUNNING'] } } },
		{ tags: { all_: ['backfill'] } },
	])
		expect(
			schemas['flowRuns.removeMany'].input.safeParse({ body: { flow_runs } })
				.error?.issues,
		).toBeUndefined();
});
it('asks for the field that decides, and never stores asterisks as a secret', async () => {
	const mock = intercept();
	for (const body of [undefined, {}])
		for (const [id, args] of [
			['automations.setEnabled', { id: 'a1' }],
			['webhooks.setEnabled', { webhook_id: 'w1' }],
			['managedAutomations.save', { automation_type: 'x' }],
			['rateLimits.saveAllocations', {}],
			['billing.updateSlots', {}],
		] as const)
			await expect(call(id, { ...args, body })).rejects.toThrow(
				'Invalid Prefect ' + id,
			);
	for (const data of [
		{ password: '********' },
		{ auth: { keys: ['ok', '********'] } },
	])
		await expect(
			call('blocks.create', {
				body: {
					name: 'copy',
					block_type_id: 't1',
					block_schema_id: 's1',
					data,
				},
			}),
		).rejects.toThrow('Give the real value');
	expect(mock).not.toHaveBeenCalled();
});
it('asks every automation action for its type', async () => {
	const mock = intercept();
	const sample = wire.find((t) => t.id === 'automations.create')!;
	for (const action of [{}, { force: true }, { source: 'inferred' }])
		await expect(
			call('automations.create', {
				body: { ...(sample.args.body as object), actions: [action] },
			}),
		).rejects.toThrow('Invalid Prefect automations.create');
	expect(mock).not.toHaveBeenCalled();
});
it('names the field Prefect refuses and explains a conflict, without quoting either', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ exception_detail: [{ loc: ['body', 'alice-at-example'] }] },
			{ status: 422 },
		),
	);
	await expect(
		call('flowRuns.updateLabels', { id: 'r1', body: { team: 'data' } }),
	).rejects.toThrow(/invalid fields 422$/);
	mock.mockResolvedValueOnce(
		Response.json(
			{
				exception_detail: [{ loc: ['body', 'parameters', 'alice-at-example'] }],
			},
			{ status: 422 },
		),
	);
	await expect(call('deployments.run', { id: 'd1', body: {} })).rejects.toThrow(
		/field parameters\)$/,
	);
	mock
		.mockResolvedValueOnce(
			Response.json(
				{
					exception_message: 'private',
					exception_detail: [{ loc: ['body', 'name'], msg: 'private' }],
				},
				{ status: 422 },
			),
		)
		.mockResolvedValueOnce(
			Response.json({ detail: 'private' }, { status: 409 }),
		);
	const said = async (id: Id) => {
		const t = wire.find((x) => x.id === id)!;
		return call(id, t.args).then(
			() => '',
			(err: Error) => err.message,
		);
	};
	const first422 = await said('variables.create');
	expect(first422).toContain('field name');
	expect(first422).not.toContain('private');
	const conflict = await said('flows.archive');
	expect(conflict).toContain('active schedule');
	expect(conflict).not.toContain('private');
});
it("leaves a storage block's data out of the account settings", async () => {
	const mock = intercept();
	const read = wire.find((t) => t.id === 'account.getSettings')!
		.response as object;
	mock.mockResolvedValueOnce(
		Response.json({
			...read,
			default_result_storage: {
				block_type_slug: 's3-bucket',
				data: { credentials: { key: 'private' } },
			},
		}),
	);
	const said = JSON.stringify(await call('account.getSettings', {}));
	expect(said).toContain('s3-bucket');
	expect(said).not.toContain('private');
	const account = wire.find((t) => t.id === 'account.get')!.response as object;
	mock.mockResolvedValueOnce(
		Response.json({
			...account,
			settings: {
				default_result_storage: {
					block_type_slug: 's3-bucket',
					data: { key: 'private' },
				},
			},
		}),
	);
	const all = JSON.stringify(await call('account.get', {}));
	expect(all).toContain('s3-bucket');
	expect(all).not.toContain('private');
});
it('never asks for the secrets in a block', async () => {
	const mock = intercept();
	await expect(
		call('blocks.list', { body: { include_secrets: true } }),
	).rejects.toThrow('Invalid Prefect');
	await expect(
		call('blocks.get', { id: 'b1', include_secrets: true }),
	).rejects.toThrow('Invalid Prefect');
	expect(mock).not.toHaveBeenCalled();
});
it("leaves the slug and the service account's key hash out of webhook reads", async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json([
			{
				id: 'w1',
				name: 'GitHub',
				template: '{}',
				account: 'a1',
				workspace: 'w1',
				slug: 'capability',
				service_account: {
					id: 's1',
					name: 'ci',
					api_key: { id: 'k1', hash: 'private' },
				},
			},
		]),
	);
	const result = JSON.stringify(await app.prefect.api.webhooks.list({}));
	expect(result).toContain('"s1"');
	expect(result).not.toContain('capability');
	expect(result).not.toContain('private');
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'flows.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({ detail: 'Unauthorized' }, { status: 401 }),
	);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});

it('keeps a finished change apart from a failed one, whatever the reply looks like', async () => {
	const reply = async (t: Sample, body: string) => {
		const mock = intercept();

		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		return call(t.id, t.args).finally(() => mock.mockRestore());
	};
	const writes = wire.filter((t) => t.risk !== 'read');
	// Cut off or not JSON: the change may have gone through.
	for (const t of writes)
		for (const body of ['<html>', '{"id":'])
			await expect(reply(t, body)).rejects.toThrow(
				/ accepted .+, but its reply couldn't be read\. Check the outcome before retrying/,
			);
	// Readable, but not what the reference describes.
	for (const t of writes.filter(
		(t) =>
			!schemas[t.id].output.safeParse([[]]).success &&
			![
				'account.update',
				'account.updateSettings',
				'account.replaceDomains',
				'billing.updateSlots',
				'teams.remove',
				'teams.removeMember',
				'members.updateRole',
				'members.setActive',
				'members.remove',
				'invitations.revoke',
				'serviceAccounts.update',
				'serviceAccounts.remove',
				'workspaces.update',
				'workspaces.updateSettings',
				'workspaceRoles.update',
				'workspaceRoles.remove',
				'access.removeUser',
				'access.removeServiceAccount',
				'access.removeTeam',
				'flows.update',
				'flows.archive',
				'flows.unarchive',
				'flows.remove',
				'deployments.update',
				'deployments.remove',
				'schedules.update',
				'schedules.remove',
				'deploymentVersions.remove',
				'deployments.replaceAccess',
				'flowRuns.update',
				'flowRuns.updateDetails',
				'flowRuns.updateLabels',
				'flowRuns.remove',
				'flowRunInputs.remove',
				'taskRuns.rename',
				'taskRuns.remove',
				'artifacts.update',
				'artifacts.remove',
				'workPools.update',
				'workPools.remove',
				'workPools.replaceAccess',
				'workers.remove',
				'workQueues.update',
				'workQueues.remove',
				'automations.replace',
				'automations.setEnabled',
				'automations.remove',
				'managedAutomations.remove',
				'webhooks.replace',
				'webhooks.setEnabled',
				'webhooks.remove',
				'events.create',
				'tags.remove',
				'assets.remove',
				'variables.update',
				'variables.updateByName',
				'variables.remove',
				'variables.removeByName',
				'concurrencyLimits.update',
				'concurrencyLimits.remove',
				'blocks.update',
				'blocks.remove',
				'blocks.replaceAccess',
				'savedSearches.remove',
				'publications.remove',
				'subscriptions.remove',
			].includes(t.id),
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// No documented reply: an empty one or a record is a finished change. 0, false or a sentence is not.
	for (const t of writes.filter((t) =>
		[
			'account.update',
			'account.updateSettings',
			'account.replaceDomains',
			'billing.updateSlots',
			'teams.remove',
			'teams.removeMember',
			'members.updateRole',
			'members.setActive',
			'members.remove',
			'invitations.revoke',
			'serviceAccounts.update',
			'serviceAccounts.remove',
			'workspaces.update',
			'workspaces.updateSettings',
			'workspaceRoles.update',
			'workspaceRoles.remove',
			'access.removeUser',
			'access.removeServiceAccount',
			'access.removeTeam',
			'flows.update',
			'flows.archive',
			'flows.unarchive',
			'flows.remove',
			'deployments.update',
			'deployments.remove',
			'schedules.update',
			'schedules.remove',
			'deploymentVersions.remove',
			'deployments.replaceAccess',
			'flowRuns.update',
			'flowRuns.updateDetails',
			'flowRuns.updateLabels',
			'flowRuns.remove',
			'flowRunInputs.remove',
			'taskRuns.rename',
			'taskRuns.remove',
			'artifacts.update',
			'artifacts.remove',
			'workPools.update',
			'workPools.remove',
			'workPools.replaceAccess',
			'workers.remove',
			'workQueues.update',
			'workQueues.remove',
			'automations.replace',
			'automations.setEnabled',
			'automations.remove',
			'managedAutomations.remove',
			'webhooks.replace',
			'webhooks.setEnabled',
			'webhooks.remove',
			'events.create',
			'tags.remove',
			'assets.remove',
			'variables.update',
			'variables.updateByName',
			'variables.remove',
			'variables.removeByName',
			'concurrencyLimits.update',
			'concurrencyLimits.remove',
			'blocks.update',
			'blocks.remove',
			'blocks.replaceAccess',
			'savedSearches.remove',
			'publications.remove',
			'subscriptions.remove',
		].includes(t.id),
	)) {
		for (const body of ['', '{}', 'true', '{"id":"1"}'])
			expect(await reply(t, body)).toBeNull();
		for (const body of ['0', 'false', '"Failed"'])
			await expect(reply(t, body)).rejects.toThrow(
				'Check the outcome before retrying',
			);
	}
});

it('does not take an error in a success reply for a finished change', async () => {
	const t = wire.find((x) => x.id === 'account.update')!;
	for (const body of [{ error: 'private' }, { success: false }]) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json(body));
		await expect(call(t.id, t.args)).rejects.toThrow();
	}
});

it.each([['automations.get', 'automations.replace', '']])(
	'takes the whole reply of %s back in %s',
	(from, to, path) => {
		const read = wire.find((t) => t.id === from)!;
		const save = wire.find((t) => t.id === to)!;
		let record = read.response;
		for (const part of path.split('.').filter(Boolean))
			record = Reflect.get(record as object, part);
		expect(
			schemas[to as Id].input.safeParse({ ...save.args, body: record }).error
				?.issues,
		).toBeUndefined();
	},
);

it('refuses an ID that could reach another address, whatever way it is written', async () => {
	const mock = intercept();
	let checked = 0;
	for (const t of wire)
		for (const [, name] of routes[t.id].path.matchAll(/\{([\w-]+)\}/g)) {
			if (!name || !(name in t.args)) continue;
			checked++;
			for (const bad of [
				'',
				'.',
				'..',
				'%2e%2e',
				'%252e%252e',
				'%2E.',
				'a/b',
				'../a',
				'a\\b',
				'a%2Fb',
				'a%252Fb',
				'a%5Cb',
				'a?b=1',
				'a#b',
				' ',
				'a\tb',
				'a\nb',
				' a',
			])
				await expect(call(t.id, { ...t.args, [name]: bad })).rejects.toThrow(
					'Invalid ',
				);
		}
	expect(checked).toBeGreaterThan(20);
	expect(mock).not.toHaveBeenCalled();
});
it("never names the customer's own keys in an error", async () => {
	// The fixtures mix records and lists, so each is walked as a tree.
	const spoil = (node: unknown, at: string[] = []): object[][] =>
		node && typeof node === 'object'
			? [
					[{ at }],
					...Object.entries(node).flatMap(([key, item]) =>
						spoil(item, [...at, key]),
					),
				]
			: [];
	const mock = intercept();
	let checked = 0;
	for (const t of wire)
		for (const [spot] of spoil(t.args)) {
			const args = structuredClone(t.args);
			const { at } = spot as { at: string[] };
			let node: object = args;
			for (const key of at) node = Reflect.get(node, key);
			// No JSON value, so an open field refuses it as well.
			Reflect.set(node, 'alice@example.org', Symbol('bad'));
			checked++;
			const said = await call(t.id, args).then(
				() => '',
				(err: Error) => err.message,
			);
			expect(said).not.toContain('alice');
		}
	expect(checked).toBeGreaterThan(wire.length);
	mock.mockRestore();
});
