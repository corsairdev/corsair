import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta } from './endpoints';
import { aikido } from './index';

const random = () => randomBytes(12).toString('hex');
const key = random(),
	clientId = random();
const connect = (region: 'eu' | 'au' | 'me' | 'us' = 'eu') =>
	createCorsair({
		plugins: [aikido({ key, clientId, region, permissions: { mode: 'open' } })],
	}).aikido.api;
const api = connect();
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('offline')));
afterAll(() => mock.mockRestore());
const grant = (access_token: string) =>
	Response.json({ access_token, expires_in: 3600, token_type: 'bearer' });
beforeAll(async () => {
	mock
		.mockResolvedValueOnce(grant('standalone'))
		.mockResolvedValueOnce(Response.json([]));
	await api.teams.list({});
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
// The vendor examples and sample values span separate endpoint-specific schemas.
type Case = {
	id: keyof typeof endpointMeta;
	args: { body?: unknown };
	path: string;
	query: Record<string, string>;
	method: string;
	risk: string;
	reply: unknown;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
it('covers all operations', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	));
it.each(cases)(
	'$id sends the documented request and parses the response',
	async (c) => {
		const [group, action] = c.id.split('.');
		const isolated = createCorsair({
			plugins: [
				aikido({ key: random(), clientId, permissions: { mode: 'open' } }),
			],
		}).aikido.api;
		const token = random();
		mock.mockResolvedValueOnce(grant(token)).mockResolvedValueOnce(
			c.reply === 'pdf'
				? new Response('%PDF-demo', {
						headers: { 'content-type': 'application/pdf' },
					})
				: c.reply === null
					? new Response(null, { status: 204 })
					: Response.json(c.reply),
		);
		const result = await Reflect.get(
			Reflect.get(isolated, group!),
			action!,
		)(c.args);
		if (c.reply === 'pdf') expect(result).toHaveProperty('filename');
		else if (c.id === 'subscriptions.list')
			expect(result[0].target_url).toBe('https://example.com');
		else if (
			[
				'issues.listOpenGroups',
				'autofix.listAutofixHistory',
				'autofix.listAikidoImages',
				'quality.listCodeQualityFullRepoFindings',
				'requests.listUserRequests',
			].includes(c.id)
		)
			expect(result).toEqual({ data: c.reply });
		else expect(result).toEqual(c.reply);
		const [uri, init] = mock.mock.calls[1]!;
		const url = new URL(String(uri));
		expect(url.origin + url.pathname).toBe(
			'https://app.aikido.dev/api/public/v1' + c.path,
		);
		expect(Object.fromEntries(url.searchParams)).toEqual(c.query);
		expect(init).toMatchObject({ method: c.method, redirect: 'manual' });
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Bearer ' + token);
		if (c.method !== 'GET')
			expect(h.get('content-type')).toBe('application/json');
		expect(
			init?.body === undefined ? undefined : JSON.parse(String(init.body)),
		).toEqual(c.args.body);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
	},
);
it('shares an exchange, handles a refusal once and pins the region', async () => {
	const testKey = random();
	const local = createCorsair({
		plugins: [aikido({ key: testKey, clientId, region: 'us' })],
	}).aikido.api;
	mock
		.mockResolvedValueOnce(grant('one'))
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(grant('two'))
		.mockResolvedValueOnce(Response.json([]));
	await Promise.all([local.teams.list({}), local.teams.list({})]);
	await local.teams.list({});
	expect(mock).toHaveBeenCalledTimes(6);
	const [url, init] = mock.mock.calls[0]!;
	expect(url).toBe('https://app.us.aikido.dev/api/oauth/token');
	expect(init?.body).toBe('grant_type=client_credentials');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic ' + Buffer.from(clientId + ':' + testKey).toString('base64'),
	);
	expect(mock.mock.calls[5]?.[0]).toBe(
		'https://app.us.aikido.dev/api/public/v1/teams',
	);
	expect(
		new Headers(mock.mock.calls[5]?.[1]?.headers).get('Authorization'),
	).toBe('Bearer two');
});
it('sends CSV asset filters and query booleans without dropping false', async () => {
	mock.mockResolvedValueOnce(Response.json({ assets: [], hasMore: false }));
	await api.clouds.listAssets({
		region: ['us-east-1', 'eu-west-1'],
		include_metadata: false,
		cloud_id: [1, 2],
	});
	expect(String(mock.mock.calls[0]?.[0])).toContain(
		'?include_metadata=false&region=us-east-1%2Ceu-west-1&cloud_id=1%2C2',
	);
});
it('keeps customer metadata but removes leaked secrets at their documented path', async () => {
	mock.mockResolvedValueOnce(
		Response.json([
			{
				id: 1,
				issue_type_metadata: {
					leaked_secret: key,
					description: 'column',
					token: 'label',
				},
			},
		]),
	);
	expect(await api.issues.getMany({ issue_ids: [1, 2] })).toEqual([
		{ id: 1, issue_type_metadata: { description: 'column', token: 'label' } },
	]);
	expect(mock.mock.calls[0]?.[0]).toContain('issue_ids=1%2C2');
});
it('returns a CSV export as text', async () => {
	mock.mockResolvedValueOnce(
		new Response('id,name\n1,item', {
			headers: { 'content-type': 'text/csv' },
		}),
	);
	expect(await api.issues.export({ format: 'csv' })).toMatchObject({
		filename: 'issues.export.csv',
		text: 'id,name\n1,item',
	});
});
it('reports safe vendor codes, retries short read limits and never repeats an interrupted change', async () => {
	mock
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'retry-after': '0' } }),
		)
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(
			Response.json({ error: 'bad_team', message: key }, { status: 422 }),
		)
		.mockRejectedValueOnce(new Error(key));
	await api.teams.list({});
	await expect(api.teams.delete({ team_id: 1 })).rejects.toThrow(/bad_team$/);
	await expect(api.teams.delete({ team_id: 2 })).rejects.toThrow(
		/Check the outcome before retrying/,
	);
	expect(mock).toHaveBeenCalledTimes(4);
});
it('rejects a malformed key and unsafe path before network access', async () => {
	const bad = createCorsair({
		plugins: [aikido({ key: key + '\n', clientId })],
	}).aikido.api;
	await expect(bad.workspace.get({})).rejects.toThrow();
	await expect(api.issues.get({ issue_id: '..' })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it.each(['read', 'delete', 'rejected delete'])(
	'refreshes once on %s via app.aikido.dev and persists the rotated token',
	async (kind) => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'aikido', 'north');
			const provider = aikido({
				authType: 'oauth_2',
				permissions: { mode: 'open' },
			});
			expect(provider.oauthConfig).toMatchObject({
				authUrl: 'https://app.aikido.dev/oauth/authorize',
				tokenAuthMethod: 'basic',
			});
			const app = createCorsair({
				plugins: [provider],
				database: db,
				kek: Buffer.alloc(32, 5).toString('base64'),
				multiTenancy: true,
			});
			await app.keys.aikido.issue_new_dek();
			await app.keys.aikido.set_client_id('local');
			await app.keys.aikido.set_client_secret('test');
			await app.keys.aikido.set_redirect_url('https://corsair.dev/callback');
			const account = app.withTenant('north').aikido;
			await account.keys.issue_new_dek();
			await account.keys.set_access_token('first');
			await account.keys.set_refresh_token('previous');
			const wire = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json({}, { status: 401 }))
				.mockResolvedValueOnce(
					Response.json({
						access_token: 'second',
						refresh_token: 'rotated',
						expires_in: 86400,
					}),
				)
				.mockResolvedValueOnce(
					kind === 'read'
						? Response.json({ id: 1, name: 'Example' })
						: new Response(null, { status: kind === 'delete' ? 204 : 401 }),
				);
			if (kind === 'read') await account.api.workspace.get({});
			else {
				const removal = account.api.teams.delete({ team_id: 1 });
				if (kind === 'delete') await expect(removal).resolves.toBeNull();
				else await expect(removal).rejects.toMatchObject({ status: 401 });
				expect(wire.mock.calls[2]?.[1]?.method).toBe('DELETE');
				expect(wire.mock.calls[2]?.[0]).toEqual(wire.mock.calls[0]?.[0]);
			}
			expect(wire).toHaveBeenCalledTimes(3);
			expect(String(wire.mock.calls[1]![0])).toBe(
				'https://app.aikido.dev/api/oauth/token',
			);
			expect(
				Object.fromEntries(
					new URLSearchParams(String(wire.mock.calls[1]![1]?.body)),
				),
			).toMatchObject({
				grant_type: 'refresh_token',
				refresh_token: 'previous',
			});
			expect(
				wire.mock.calls.map(([, init]) =>
					new Headers(init?.headers).get('authorization'),
				),
			).toEqual([
				'Bearer first',
				'Basic ' + Buffer.from('local:test').toString('base64'),
				'Bearer second',
			]);
			expect(await account.keys.get_refresh_token()).toBe('rotated');
		} finally {
			cleanup();
		}
	},
);

it('reports ambiguous outcomes and clear refusals in 200 replies without replay', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json({ success: false, error: { code: 'timeout' } }),
		)
		.mockResolvedValueOnce(
			Response.json({ success: false, error_code: 'invalid_team' }),
		);
	await expect(api.teams.delete({ team_id: 1 })).rejects.toThrow(
		/timeout.*Check the outcome/,
	);
	await expect(api.teams.delete({ team_id: 2 })).rejects.toThrow(
		/invalid_team refused/,
	);
	expect(mock).toHaveBeenCalledTimes(2);
});

it('keeps the next page when a filtered issue page is short', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json([{ id: 17 }], { headers: { 'X-Has-Next-Page': 'true' } }),
		)
		.mockResolvedValueOnce(
			Response.json([], { headers: { 'X-Has-Next-Page': 'false' } }),
		);
	const first = await api.issues.listOpenGroups({ page: 3, per_page: 20 });
	expect(first).toEqual({ data: [{ id: 17 }], hasNextPage: true, nextPage: 4 });
	expect(
		await api.issues.listOpenGroups({ page: first.nextPage, per_page: 20 }),
	).toEqual({ data: [], hasNextPage: false });
	expect(String(mock.mock.calls[1]?.[0])).toContain('page=4&per_page=20');
});
it('selects CSV in the container body and virtual machine path', async () => {
	const file = () =>
		new Response('id,name', { headers: { 'content-type': 'text/csv' } });
	mock.mockResolvedValueOnce(file()).mockResolvedValueOnce(file());
	expect(
		await api.containers.generateContainerSBOM({
			body: { containers: [{ name: 'sample' }] },
		}),
	).toMatchObject({ text: 'id,name' });
	expect(
		await api.virtualMachines.exportVirtualMachineSBOM({
			virtual_machine_id: 1,
			format: 'csv',
		}),
	).toMatchObject({ text: 'id,name' });
	expect(String(mock.mock.calls[1]?.[0])).toContain('/1/export/csv');
	for (const [, init] of mock.mock.calls)
		expect(new Headers(init?.headers).get('Accept')).toBe('text/csv');
});
it('isolates token exchanges by workspace region for the same client', async () => {
	for (const region of ['us', 'au'] as const) {
		mock
			.mockResolvedValueOnce(grant(region))
			.mockResolvedValueOnce(Response.json([]));
		await connect(region).teams.list({});
		expect(mock.mock.calls.at(-2)?.[0]).toBe(
			'https://app.' + region + '.aikido.dev/api/oauth/token',
		);
		expect(
			new Headers(mock.mock.calls.at(-1)?.[1]?.headers).get('Authorization'),
		).toBe('Bearer ' + region);
	}
});
it.each(['invalid_request', 'invalid_client'])(
	'treats token rejection %s as a sign-in failure',
	async (error) => {
		const local = createCorsair({
			plugins: [aikido({ key: random(), clientId })],
		}).aikido.api;
		mock.mockResolvedValueOnce(Response.json({ error }, { status: 400 }));
		await expect(local.teams.list({})).rejects.toMatchObject({ status: 401 });
	},
);
it('requires a destructive operation for replacement of team responsibilities', async () => {
	await expect(
		api.teams.update({
			team_id: 1,
			body: { name: 'Ops', responsibilities: [] } as never,
		}),
	).rejects.toThrow(/Invalid Aikido/);
	expect(mock).not.toHaveBeenCalled();
	expect(
		Reflect.get(endpointMeta, 'teams.replaceResponsibilities'),
	).toMatchObject({ riskLevel: 'destructive' });
});
it.each([
	'repositories.removeCodeRepoLabel',
	'containers.removeContainerLabel',
	'containers.linkCodeRepoToContainer',
	'containers.unlinkCodeRepoToContainer',
] as const)('allows scoped edits for %s', (id) =>
	expect(endpointMeta[id].riskLevel).toBe('write'),
);
it('retains remediation coordinates for a leaked secret', async () => {
	const result = [
		{
			id: 1,
			issue_type_metadata: { leaked_secret: { commit: 'demo', line: 10 } },
		},
	];
	mock.mockResolvedValueOnce(Response.json(result));
	expect(await api.issues.getMany({ issue_ids: [1] })).toEqual(result);
});
it.each(['mapReposToProject', 'mapTeamsToProject'] as const)(
	'checks each project value in %s',
	async (name) => {
		const field =
			name === 'mapReposToProject' ? 'project_repos_map' : 'project_teams_map';
		await expect(
			api.tasks[name]({ body: { [field]: { '10000': 'invalid' } } } as never),
		).rejects.toThrow(/Invalid Aikido/);
		expect(mock).not.toHaveBeenCalled();
	},
);
it.each([
	[400, /input/i],
	[403, /teams:read/],
	[404, /not found/i],
] as const)(
	'explains %i responses with no vendor code',
	async (status, reason) => {
		mock.mockResolvedValueOnce(
			Response.json({ reason_phrase: key }, { status }),
		);
		await expect(api.teams.list({})).rejects.toThrow(reason);
	},
);
it.each([
	'issues.getReachability',
	'issues.getCveExploitability',
	'issues.getCveExploitabilityBulk',
	'research.getCveDetails',
	'research.listCweDescriptions',
	'research.listMalwarePackages',
	'zen.getEvent',
	'workspace.getLatestLocalScanInfo',
])('provides a passive read for %s', (id) =>
	expect(Reflect.get(endpointMeta, id)).toMatchObject({ riskLevel: 'read' }),
);

const settings = [
	'updateDependencyAutofixSettings',
	'updateSastAutofixSettings',
	'updateContainerAutofixSettings',
] as const;
it.each(settings)(
	'rejects unchecked enable and disable fields for %s',
	async (name) => {
		const field =
			name === 'updateContainerAutofixSettings' ? 'container_ids' : 'repo_ids';
		for (const body of [
			{ enabled: true },
			{ enabled: true, [field]: 'invalid' },
			{ enabled: false, [field]: [] },
		]) {
			await expect(api.autofix[name]({ body } as never)).rejects.toThrow(
				/Invalid Aikido/,
			);
		}
		expect(mock).not.toHaveBeenCalled();
	},
);
it('checks the complete enable shapes and documented enum values', async () => {
	const repos = {
		enabled: true,
		repos_scope: 'selected',
		repo_ids: [1],
		severity_filter: 'critical_issues_only',
	} as const;
	await expect(
		api.autofix.updateDependencyAutofixSettings({
			body: {
				...repos,
				repo_ids: ['invalid'],
				use_aikido_library_for_major: false,
			} as never,
		}),
	).rejects.toThrow(/Invalid Aikido/);
	await expect(
		api.autofix.updateSastAutofixSettings({
			body: { ...repos, severity_filter: 'bogus' } as never,
		}),
	).rejects.toThrow(/Invalid Aikido/);
	await expect(
		api.autofix.updateContainerAutofixSettings({
			body: {
				enabled: true,
				containers_scope: 'all',
				container_ids: [],
				unknown: true,
			} as never,
		}),
	).rejects.toThrow(/Invalid Aikido/);
	expect(mock).not.toHaveBeenCalled();
	mock
		.mockResolvedValueOnce(Response.json({ success: 1 }))
		.mockResolvedValueOnce(Response.json({ success: 1 }))
		.mockResolvedValueOnce(Response.json({ success: 1 }));
	await api.autofix.updateDependencyAutofixSettings({
		body: { ...repos, repo_ids: [1], use_aikido_library_for_major: false },
	});
	await api.autofix.updateSastAutofixSettings({
		body: { ...repos, repo_ids: [1] },
	});
	await api.autofix.updateContainerAutofixSettings({
		body: {
			enabled: true,
			containers_scope: 'all',
			container_ids: [],
			update_os_packages: false,
		},
	});
	expect(mock).toHaveBeenCalledTimes(3);
});
it('uses the dependency task id to read the typed pull request', async () => {
	const task = cases.find(
		(c) => c.id === 'autofix.getAutofixHistoryTask',
	)!.reply;
	mock
		.mockResolvedValueOnce(
			Response.json({ task_id: 12345, status: 'creating' }, { status: 202 }),
		)
		.mockResolvedValueOnce(Response.json(task));
	const result = await api.autofix.createDependencyAutofix({
		body: {
			code_repo_id: 1,
			target_path: 'package-lock.json',
			packages: [{ name: 'example' }],
		},
	});
	if (!result) throw new Error('Missing task');
	const taskId: number = result.task_id;
	const status: string = result.status;
	expect(status).toBe('creating');
	const detail = await api.autofix.getAutofixHistoryTask({
		autofix_task_id: taskId,
	});
	const url: string | undefined = detail.pull_request?.url;
	const state: string = detail.status;
	expect(state).toBe('pr_open');
	expect(url).toBe('https://github.com/org/repo/pull/123');
	expect(String(mock.mock.calls.at(-1)?.[0])).toContain(
		'/autofix/history/12345',
	);
});
it('checks task fields and accepts a pending task without a pull request', async () => {
	const base = cases.find((c) => c.id === 'autofix.getAutofixHistoryTask')!
		.reply as object;
	mock
		.mockResolvedValueOnce(
			Response.json({ ...base, pull_request: { url: 23 } }),
		)
		.mockResolvedValueOnce(Response.json({ ...base, pull_request: null }));
	await expect(
		api.autofix.getAutofixHistoryTask({ autofix_task_id: 1 }),
	).rejects.toThrow(/Invalid or empty/);
	await expect(
		api.autofix.getAutofixHistoryTask({ autofix_task_id: 1 }),
	).resolves.toMatchObject({ pull_request: null });
});
