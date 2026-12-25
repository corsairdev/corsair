import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { base44, base44EndpointSchemas as schemas } from './index';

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
	// Fixtures hold whatever the vendor's example holds, so their type is open.
	full?: Record<string, unknown>[];
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const examples: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const opts = { key: 'fixture' };
const plugin = base44({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.base44.api as unknown as Record<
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
// Files and company sign-in have their own tests.
it.each(
	wire.filter(
		(t) =>
			!('file' in routes[t.id]) &&
			!('upload' in routes[t.id]) &&
			!['sso.get', 'sso.update', 'payments.getStripeStatus'].includes(t.id),
	),
)('$id sends the documented request', async (t) => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		t.response === null
			? new Response(null, { status: t.status })
			: Response.json(t.response, { status: t.status }),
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
		'preset' in routes[t.id]
			? { ...(t.args.body as object), content: '' }
			: t.args.body,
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
const first = wire.find((t) => t.id === 'apps.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: { code: 'slow_down', message: 'private', details: {} } },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	// A rejection can be anything, so it stays unknown until the check that follows.
	const e: unknown = await call(first.id, {}).catch((err: unknown) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e).toMatchObject({ status: 429, retryAfter: 90000 });
	expect(e.message).toContain('slow_down');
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
	const keys = { get_api_key: async () => 'stored' };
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
const reply = (...responses: Response[]) => {
	const mock = intercept();
	for (const r of responses) mock.mockResolvedValueOnce(r);
	return mock;
};
const app_id = '68b0c1d2e3f4a5b6c7d8e9f0';
it('sends files as form data', async () => {
	const uploads = wire.filter((t) => 'upload' in routes[t.id]);
	expect(uploads.map((t) => t.id).sort()).toEqual([
		'apps.deployBuiltSite',
		'assets.upload',
		'records.importCsv',
	]);
	for (const t of uploads) {
		const mock = reply(Response.json(t.response, { status: t.status }));
		await call(t.id, t.args);
		const [url, init] = mock.mock.calls[0]!;
		expect(String(url)).toBe(t.url);
		expect(new Headers(init?.headers).get('content-type')).toBeNull();
		expect(((init?.body as FormData).get('file') as File).name).toBe(
			(t.args.body as { file: { filename: string } }).file.filename,
		);
		mock.mockRestore();
	}
});
it('returns code and payment exports as files', async () => {
	let mock = reply(
		new Response('PK', {
			headers: {
				'Content-Type': 'application/zip',
				'Content-Disposition': 'attachment; filename="app.zip"',
			},
		}),
	);
	expect(await app.base44.api.apps.exportCode({ app_id })).toMatchObject({
		contentType: 'application/zip',
		filename: 'app.zip',
	});
	expect(new Headers(mock.mock.calls[0]![1]?.headers).get('accept')).toBe(
		'*/*',
	);
	mock.mockRestore();
	mock = reply(
		new Response('id,amount\n1,5', { headers: { 'Content-Type': 'text/csv' } }),
	);
	expect(
		await app.base44.api.payments.exportTransactions({
			app_id,
			provider: 'stripe',
		}),
	).toMatchObject({ contentType: 'text/csv', text: 'id,amount\n1,5' });
});
it('passes the retry key as a header', async () => {
	const t = wire.find((x) => x.id === 'chat.send')!,
		mock = reply(Response.json(t.response));
	await call(t.id, { ...t.args, idempotencyKey: 'turn-1' });
	expect(
		new Headers(mock.mock.calls[0]![1]?.headers).get('idempotency-key'),
	).toBe('turn-1');
	expect(String(mock.mock.calls[0]![0])).not.toContain('turn-1');
});
it('never takes an empty filter, body or file for everything', () => {
	const e = { app_id, entity_name: 'Task' };
	const refused: [Id, object][] = [
		['records.removeWhere', { ...e, body: {} }],
		['records.updateWhere', { ...e, body: { query: {}, data: { a: 1 } } }],
		['records.updateWhere', { ...e, body: { query: { a: 1 }, data: {} } }],
		['records.createMany', { ...e, body: [] }],
		['records.updateMany', { ...e, body: [{ status: 'x' }] }],
		['records.list', { app_id, entity_name: 'User' }],
		['records.create', { app_id, entity_name: 'User', body: { a: 1 } }],
		['domains.setRedirect', { app_id, domain_id: 'd', body: {} }],
		['accessRequests.decide', { app_id, request_id: 'r', action: 'maybe' }],
		['code.saveFile', { app_id, body: { file_path: 'a.js', content: '' } }],
		['secrets.set', { app_id, body: {} }],
		['apps.update', { app_id, body: {} }],
		['workflows.setStatus', { app_id, workflow_id: 'w' }],
	];
	for (const [id, args] of refused)
		expect([id, schemas[id].input.safeParse(args).success]).toEqual([
			id,
			false,
		]);
});
it('keeps credits, visibility and secrets out of the plain writes', () => {
	const refused: [Id, object][] = [
		['apps.create', { body: { initial_message: { content: 'x' } } }],
		['apps.create', { body: { public_settings: 'public_without_login' } }],
		['apps.create', { body: { secrets: [] } }],
		...[
			'public_settings',
			'auth_config',
			'is_remixable',
			'hide_entity_created_by',
		].map(
			(k) =>
				['apps.update', { app_id, body: { name: 'a', [k]: true } }] as [
					Id,
					object,
				],
		),
		['branches.create', { app_id, body: { prompt: 'x' } }],
		[
			'agents.create',
			{
				app_id,
				body: {
					description: 'a',
					instructions: 'b',
					allow_anonymous_access: true,
				},
			},
		],
		['apps.remix', { app_id, body: { secret_values: { A: 'b' } } }],
	];
	for (const [id, args] of refused)
		expect([
			id,
			schemas[id].input
				.safeParse(args)
				.error?.issues.some((i) => i.code === 'unrecognized_keys'),
		]).toEqual([id, true]);
	expect(
		schemas['apps.create'].input.safeParse({ body: { name: 'Studio' } })
			.success,
	).toBe(true);
});
it('leaves the client secret of company sign-in out', async () => {
	const t = wire.find((x) => x.id === 'sso.get')!;
	const secret = 's3cret-value';
	reply(
		Response.json({
			...(t.response as object),
			client_secret: secret,
			settings: { client_id: 'c', client_secret: secret },
		}),
	);
	expect(JSON.stringify(await call(t.id, t.args))).not.toContain(secret);
	const u = wire.find((x) => x.id === 'sso.update')!;
	reply(Response.json({ ...(u.response as object), client_secret: secret }));
	expect(JSON.stringify(await call(u.id, u.args))).not.toContain(secret);
});
it('gives the reason of a refusal and what to do', async () => {
	reply(
		Response.json(
			{
				error: {
					code: 'read_only_credential_route_not_allowed',
					message: 'private',
				},
			},
			{ status: 403 },
		),
	);
	await expect(
		app.base44.api.records.create({
			app_id,
			entity_name: 'Task',
			body: { a: 1 },
		}),
	).rejects.toThrow(
		'Base44 records.create permission denied 403 (read_only_credential_route_not_allowed). This token is read-only.',
	);
});
it('keeps the link that takes over the Stripe test account out of status reads', async () => {
	const t = wire.find((x) => x.id === 'payments.getStripeStatus')!;
	reply(
		Response.json({
			...(t.response as object),
			sandbox_claim_url: 'https://example.org/claim',
		}),
	);
	expect(await call(t.id, t.args)).not.toHaveProperty('sandbox_claim_url');
});
it('returns only documented fields of an app', async () => {
	const t = wire.find((x) => x.id === 'apps.get')!;
	reply(Response.json({ ...(t.response as object), internal_key: 'x' }));
	expect(await call(t.id, t.args)).toEqual(t.response);
});
it('never reports a saved record as unread, whatever its error field holds', async () => {
	const odd = {
		id: 'r',
		error: { message: 'x', details: { errors: [{ loc: 'field' }] } },
	};
	for (const id of [
		'records.create',
		'records.get',
		'records.update',
	] as Id[]) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json(odd));
		expect(await call(id, wire.find((t) => t.id === id)!.args)).toMatchObject(
			odd,
		);
		mock.mockRestore();
	}
});
it('returns a video that failed with its reason', async () => {
	const failed = {
		id: 'video_1',
		status: 'failed',
		error: { code: 'content_blocked', message: 'The prompt was refused.' },
	};
	for (const id of ['media.getVideo', 'media.generateVideo'] as Id[]) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json(failed));
		expect(await call(id, wire.find((t) => t.id === id)!.args)).toMatchObject(
			failed,
		);
		mock.mockRestore();
	}
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: { code: 'not_found', message: 'x' } },
			{ status: 404 },
		),
	);
	await expect(
		call('media.getVideo', wire.find((t) => t.id === 'media.getVideo')!.args),
	).rejects.toMatchObject({ status: 404 });
});
it('keeps the token that opens an unpublished app', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({
			preview_url: 'p.base44.app',
			preview_token: 'private',
			bridge_injected: true,
		}),
	);
	const said = await app.base44.api.apps.getPreviewUrl(
		wire.find((t) => t.id === 'apps.getPreviewUrl')!.args as { app_id: string },
	);
	expect(said).toEqual({ preview_url: 'p.base44.app', bridge_injected: true });
});
it('takes back an entity as the read returns it', async () => {
	const read = {
		name: 'Invoice',
		type: 'object',
		properties: { amount: { type: 'number' } },
		required: ['amount'],
		rls: { read: { created_by_id: '{{user.id}}' } },
		'x-other': [1, { a: null }],
	};
	const mock = intercept();
	mock
		.mockResolvedValueOnce(Response.json(read))
		.mockResolvedValueOnce(Response.json(read));
	const entity_schema = await call(
		'entities.get',
		wire.find((t) => t.id === 'entities.get')!.args,
	);
	await call('entities.replace', {
		app_id: 'a',
		entity_name: 'Invoice',
		body: { entity_schema },
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
		entity_schema: read,
	});
	expect(endpointMeta['entities.replace'].description).toMatch(
		/as entity_schema/,
	);
});
it('reads upserted records with any type of field', () => {
	expect(
		schemas['records.upsert'].output.safeParse({
			created: 1,
			updated: 0,
			records: [{ id: 'r', status: false, amount: '12', order_number: 7 }],
		}).success,
	).toBe(true);
});
it('refuses a filter without a condition, however it is wrapped', () => {
	const ok = (query: object) => [
		schemas['records.removeWhere'].input.safeParse({
			app_id: 'a',
			entity_name: 'Log',
			body: query,
		}).success,
		schemas['records.updateWhere'].input.safeParse({
			app_id: 'a',
			entity_name: 'Log',
			body: { query, data: { done: true } },
		}).success,
	];
	for (const query of [
		{},
		{ $and: [] },
		{ $or: [{}] },
		{ $and: [{ status: 'open' }, {}] },
		{ $and: [{ $or: [] }] },
		{ $and: [null] },
		{ $or: [true] },
		{ $and: { status: 'open' } },
		{ $or: [['open']] },
	])
		expect([query, ok(query)]).toEqual([query, [false, false]]);
	for (const query of [
		{ status: 'open' },
		{ $and: [{ status: 'open' }, { age: { $gt: 3 } }] },
		{ status: { $in: ['a'] } },
		{ $or: [{ status: 'open' }] },
	])
		expect([query, ok(query)]).toEqual([query, [true, true]]);
	for (const [id, body] of [
		['users.invite', { user_emails: [] }],
		['dataHistory.restore', { entity_names: [] }],
	] as [Id, object][]) {
		const args = wire.find((t) => t.id === id)!.args;
		expect([
			id,
			schemas[id].input.safeParse({
				...args,
				body: { ...(args.body as object), ...body },
			}).success,
		]).toEqual([id, false]);
	}
});
it('asks for approval before an agent is opened to visitors or a waiting instruction changes', () => {
	for (const extra of [
		{ access: { visitors: true } },
		{ allow_anonymous_access: true },
	])
		expect(
			schemas['agents.create'].input.safeParse({
				app_id: 'a',
				body: {
					name: 'helper',
					description: 'd',
					instructions: 'i',
					definition_version: 1,
					...extra,
				},
			}).success,
		).toBe(false);
	for (const id of [
		'agents.replace',
		'chat.updateQueued',
		'code.saveFile',
		'functions.deploy',
	] as Id[])
		expect([id, endpointMeta[id].riskLevel]).toEqual([id, 'destructive']);
});
it('says what Base44 does by itself', () => {
	for (const [id, text] of [
		[
			'functions.deploy',
			/Workflows and automations use the new code right away/,
		],
		[
			'code.saveFile',
			/function, entity, agent or workflow takes effect right away/,
		],
		['checkpoints.restore', /dropped and do not come back/],
		['apps.remove', /custom domains/],
		['apps.restore', /reconnect_needed/],
		['records.importCsv', /read status first/],
		['records.importCsv', /workflows do not run/],
		['records.createMany', /workflows do not run/],
		['records.updateMany', /workflows do not run/],
		['records.upsert', /workflows do not run/],
		['records.restore', /workflows do not run/],
		['records.create', /can run on it and message people/],
		['records.remove', /can run on it and message people/],
		['users.invite', /Check success/],
		['agents.replace', /access\.visitors/],
		['ownership.start', /lose access/],
	] as [Id, RegExp][])
		expect([id, endpointMeta[id].description]).toEqual([
			id,
			expect.stringMatching(text),
		]);
});
it('keeps a saved record whose own fields look like an error', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({
			id: 'r',
			error_type: 'validation',
			error: { code: 'x', message: 'y' },
		}),
	);
	expect(
		await app.base44.api.records.create({
			app_id: 'a',
			entity_name: 'Log',
			body: { error_type: 'validation' },
		}),
	).toMatchObject({ id: 'r', error_type: 'validation' });
});
it('takes names of nested functions, one safe part at a time', async () => {
	const mock = intercept();
	mock.mockResolvedValue(Response.json([]));
	await call('functions.remove', {
		app_id: 'a',
		function_name: 'billing/re fund',
	}).catch(() => {});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://app.base44.com/api/apps/a/backend-functions/billing/re%20fund',
	);
	for (const function_name of ['billing/../x', '/x', 'x/', 'a//b', 'a\\b'])
		expect([
			function_name,
			schemas['functions.remove'].input.safeParse({
				app_id: 'a',
				function_name,
			}).success,
		]).toEqual([function_name, false]);
});
it('waits as long as a command may run', async () => {
	const timer = jest.spyOn(AbortSignal, 'timeout'),
		mock = intercept();
	mock.mockResolvedValue(Response.json({}));
	for (const timeout_ms of [1000, 600000])
		await call('code.runCommand', {
			app_id: 'a',
			body: { command: 'ls', timeout_ms },
		}).catch(() => {});
	expect(timer.mock.calls.map(([ms]) => ms)).toEqual([300000, 630000]);
	timer.mockRestore();
});
it('sends back an agent of the newer format with all its settings', async () => {
	const read = {
		name: 'helper',
		description: 'd',
		instructions: 'i',
		definition_version: 1,
		access: { visitors: false },
		capabilities: { tools: ['search'] },
		channels: [{ type: 'whatsapp' }],
		something_new: { a: 1 },
	};
	const mock = intercept();
	mock
		.mockResolvedValueOnce(Response.json(read))
		.mockResolvedValueOnce(Response.json(read));
	const args = wire.find((t) => t.id === 'agents.replace')!.args;
	const body = (await call(
		'agents.get',
		wire.find((t) => t.id === 'agents.get')!.args,
	)) as object;
	await call('agents.replace', { ...args, body });
	const { name: _, ...sent } = read;
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual(sent);
});
it('takes one way to choose, where Base44 allows one', () => {
	for (const [id, body] of [
		['apps.deploy', { checkpoint_id: 'a', git_commit_hash: 'b' }],
		['connectors.start', { integration_type: 'slack', connector_id: 'c' }],
	] as [Id, object][]) {
		const args = wire.find((t) => t.id === id)!.args;
		expect([
			id,
			schemas[id].input.safeParse(args).success,
			schemas[id].input.safeParse({
				...args,
				body: { ...(args.body as object), ...body },
			}).success,
		]).toEqual([id, true, false]);
	}
});
it('does not pass an error page or nothing off as an export', async () => {
	const downloads = Object.keys(routes).filter(
		(id) => 'file' in routes[id as Id],
	) as Id[];
	expect(downloads.length).toBeGreaterThan(1);
	for (const id of downloads)
		for (const answer of [
			() =>
				new Response('<html>Bad gateway</html>', {
					headers: { 'content-type': 'text/html' },
				}),
			() => new Response(''),
			() =>
				new Response('<!DOCTYPE html>x', {
					headers: { 'content-type': 'text/csv' },
				}),
		]) {
			const mock = intercept();
			mock.mockResolvedValueOnce(answer());
			await expect(
				call(id, wire.find((t) => t.id === id)!.args),
			).rejects.toThrow();
			mock.mockRestore();
		}
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'apps.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error_type: 'HTTPException',
				message: 'Unauthorized. 401: Unauthorized',
				detail: 'Unauthorized. 401: Unauthorized',
				traceback: '',
				request_id: null,
			},
			{ status: 401 },
		),
	);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});
it('names an unexpected field in an error, but never an address or a sentence', async () => {
	const check = wire.find((t) => t.id === 'apps.list')!;
	const said = (extra: object) =>
		call(check.id, { ...check.args, ...extra }).then(
			() => '',
			(e: Error) => e.message,
		);
	expect(await said({ pageCount: 1 })).toContain('pageCount');
	expect(await said({ 'jane@example.org': 1 })).toMatch(/^Invalid /);
	for (const key of ['jane@example.org', 'Call Jane Doe'])
		expect(await said({ [key]: 1 })).not.toContain(key);
});

it('treats an undefined field as left out, everywhere', async () => {
	for (const t of wire.filter(
		(t) =>
			t.risk !== 'read' &&
			t.args.body &&
			typeof t.args.body === 'object' &&
			!Array.isArray(t.args.body),
	)) {
		const plain = schemas[t.id].input.safeParse(t.args);
		const mock = intercept();
		mock.mockResolvedValue(new Response('', { status: 500 }));
		await call(t.id, {
			...t.args,
			nothing: undefined,
			body: { ...(t.args.body as object), nothing: undefined },
		}).catch(() => {});
		expect([t.id, plain.success, mock.mock.calls.length]).toEqual([
			t.id,
			true,
			1,
		]);
		expect(
			String(mock.mock.calls[0]![0]) + String(mock.mock.calls[0]![1]?.body),
		).not.toContain('nothing');
		mock.mockRestore();
	}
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
			![
				'functions.remove',
				'domains.setAutoRenew',
				'redirects.remove',
				'agents.remove',
				'superagents.removeMemory',
				'domains.link',
			].includes(t.id),
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// No documented reply: blank or any JSON is a finished change.
	for (const t of writes.filter((t) =>
		[
			'functions.remove',
			'domains.setAutoRenew',
			'redirects.remove',
			'agents.remove',
			'superagents.removeMemory',
		].includes(t.id),
	))
		for (const body of ['', '{}', 'true', '{"id":"1"}'])
			expect(await reply(t, body)).toBeNull();
});

it('does not take an error in a success reply for a finished change', async () => {
	const t = wire.find((x) => x.id === 'functions.remove')!;
	for (const body of [{ error: 'private' }, { success: false }]) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json(body));
		await expect(call(t.id, t.args)).rejects.toThrow();
	}
});

// These descriptions say to read the record first and send it back, so everything a read returns has to be accepted.
it.each(wire.filter((t) => t.full))(
	'$id takes back everything the read returns',
	async (t) => {
		for (const body of t.full!) {
			expect(
				schemas[t.id].input.safeParse({ ...t.args, body }).error?.issues ?? [],
			).toEqual([]);
			const mock = intercept();
			mock.mockResolvedValueOnce(
				t.response === null
					? new Response(null, { status: 204 })
					: Response.json(t.response, { status: t.status }),
			);
			await call(t.id, { ...t.args, body });
			const sent = JSON.parse(
				String(mock.mock.calls.at(-1)![1]?.body),
				// The value is JSON whose fields differ per operation or account, so no stricter type fits.
			) as Record<string, unknown>;
			const { fromRead = {} } = routes[t.id] as {
				fromRead?: Record<string, unknown>;
			};
			for (const name of Object.keys(body)) {
				const rule = fromRead[name];
				// Left out, saved under the name the change uses, or sent.
				if (rule === 1) expect(sent).not.toHaveProperty([name]);
				else
					expect(sent).toHaveProperty([
						typeof rule === 'string' && rule.startsWith('=')
							? rule.slice(1)
							: name,
					]);
			}
			mock.mockRestore();
		}
	},
);
