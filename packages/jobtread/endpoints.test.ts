import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { jobtreadEndpointSchemas } from './index';
import { jobtread } from './index';

// The independent request snapshots cover heterogeneous JSON bodies and replies.
type Case = {
	id: keyof typeof jobtreadEndpointSchemas;
	args: object;
	response: unknown;
	url: string;
	method: string;
	headers: Record<string, string>;
	risk: string;
	// The request body depends on the operation.
	body: unknown;
	status?: number;
	// What the caller gets, where it differs from the raw reply. Its shape depends on the operation too.
	result?: unknown;
};
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const options = { key: 'fixture' };
const plugin = jobtread({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has its own signature. The table invokes them by group and verb.
const api = app.jobtread.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: string, args: object) {
	const [g, v] = id.split('.');
	return api[g!]![v!]!(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('offline'));
afterEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
it.each(wire)('$id $method', async (c) => {
	mock.mockResolvedValueOnce(
		new Response(c.response === null ? null : JSON.stringify(c.response), {
			status: c.status ?? 200,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
	expect(await call(c.id, c.args)).toEqual(
		Object.hasOwn(c, 'result') ? c.result : c.response,
	);
	expect(mock).toHaveBeenCalledTimes(1);
	const [url, init] = mock.mock.calls[0]!;
	expect(String(url)).toBe(c.url);
	expect(init?.redirect).toBe('error');
	expect(init?.method).toBe(c.method);
	const h = new Headers(init?.headers);
	for (const [k, v] of Object.entries(c.headers)) expect(h.get(k)).toBe(v);
	expect(h.get('content-type')).toBe(c.headers['Content-Type'] ?? null);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});
it('covers every published operation', () =>
	expect(
		[...wire.map((c) => c.id), 'files.upload', 'files.download'].sort(),
	).toEqual(Object.keys(endpointMeta).sort()));
const readCase = wire.find((c) => c.risk === 'read')!;
const change = wire.find((c) => c.risk !== 'read')!;
it('rejects malformed replies and never replays an ambiguous change', async () => {
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(readCase.id, readCase.args)).rejects.toThrow();
	await expect(call(change.id, change.args)).rejects.toThrow(
		/check the outcome/i,
	);
	expect(mock).toHaveBeenCalledTimes(2);
});
it.each(['<html>Gateway</html>', '{"id":'])(
	'says that a change went through when only its reply %j is unreadable',
	async (body) => {
		mock.mockResolvedValueOnce(new Response(body));
		await expect(call(change.id, change.args)).rejects.toThrow(
			/accepted the change, but its reply couldn't be read\. Check the outcome/,
		);
		mock.mockResolvedValueOnce(new Response(body));
		const e = await call(readCase.id, readCase.args).catch((x: Error) => x);
		expect(e).toBeInstanceOf(Error);
		expect(String(e)).not.toContain('accepted the change');
	},
);
it.each([readCase, change])(
	'keeps status and Retry-After on $id without exposing request data',
	async (c) => {
		mock.mockResolvedValueOnce(
			new Response('private details', {
				status: 429,
				headers: { 'Retry-After': '61' },
			}),
		);
		const e = await call(c.id, c.args).catch((error: Error) => error);
		expect(e).toBeInstanceOf(ApiError);
		expect(e).toMatchObject({ status: 429, retryAfter: 61000 });
		expect(JSON.stringify(e)).not.toContain('private details');
		expect(await errorHandlers.RATE_LIMIT.handler(e as Error)).toMatchObject({
			maxRetries: 0,
		});
	},
);
it('refuses credentials for other accounts, tenants and older SDKs', async () => {
	for (const ctx of [
		{ tenantId: 'other', hasExplicitAccount: false },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'default' },
	])
		await expect(
			plugin.keyBuilder!(ctx as never, 'endpoint'),
		).rejects.toThrow();
	const broken = jobtread({ ...options, key: 'bad\nkey' });
	await expect(
		broken.keyBuilder!(
			{ tenantId: 'default', hasExplicitAccount: false } as never,
			'endpoint',
		),
	).rejects.toThrow();
});
it('refuses writes, aliases and credentials in read queries', async () => {
	for (const query of [
		{ $: { grantKey: 'someone else' }, version: {} },
		{ deleteJob: { $: { id: 'x' } } },
		{ x: { _: 'createAccount', $: {} } },
		{
			organization: {
				$: { id: 'x' },
				memberships: { nodes: { k: { _: 'grantKey' } } },
			},
		},
		{ t: { _: 'signQuery', $: { query: {} } } },
		{
			organization: {
				$: { id: 'x' },
				contacts: { $: { with: { a: { _: 'grantKey' } } } },
			},
		},
	])
		await expect(call('queries.read', { query })).rejects.toThrow(
			/may not use/,
		);
	await expect(
		call('members.get', { id: '1', fields: { grantKey: {} } }),
	).rejects.toThrow(/may not use grantKey/);
	await expect(
		call('contacts.list', { organizationId: '1', where: [['grantKey'], 'x'] }),
	).rejects.toThrow(/may not use/);
	expect(mock).not.toHaveBeenCalled();
});
it('returns chosen fields and always the id', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			job: { id: '1', location: { id: '2', address: '12750 Merit Dr' } },
		}),
	);
	expect(
		await call('jobs.get', {
			id: '1',
			fields: { location: { id: {}, address: {} } },
		}),
	).toEqual({ id: '1', location: { id: '2', address: '12750 Merit Dr' } });
	expect(JSON.parse(String(mock.mock.calls[0]![1]!.body)).query.job).toEqual({
		$: { id: '1' },
		location: { id: {}, address: {} },
		id: {},
	});
});
it('takes exactly one parent for a list and passes the next page back', async () => {
	await expect(call('tasks.list', {})).rejects.toThrow(/organizationId/);
	await expect(
		call('tasks.list', { jobId: '1', organizationId: '2' }),
	).rejects.toThrow(/input/);
	mock.mockResolvedValueOnce(
		Response.json({ job: { id: '1', tasks: { nodes: [], nextPage: null } } }),
	);
	expect(await call('tasks.list', { jobId: '1', page: 'cursor2' })).toEqual({
		nodes: [],
		nextPage: null,
	});
	expect(
		JSON.parse(String(mock.mock.calls[0]![1]!.body)).query.job.tasks.$,
	).toEqual({ size: 25, page: 'cursor2' });
	mock.mockResolvedValueOnce(Response.json({ job: null }));
	await expect(call('tasks.list', { jobId: '9' })).rejects.toThrow(
		/No job has that id/,
	);
});
it('never notifies from a plain create, and refuses the option', async () => {
	await expect(
		call('tasks.create', { name: 'Tile', notify: true }),
	).rejects.toThrow(/Invalid/);
	mock.mockResolvedValueOnce(
		Response.json({ createTask: { createdTask: { id: '1' } } }),
	);
	await call('tasks.create', { name: 'Tile' });
	expect(
		JSON.parse(String(mock.mock.calls[0]![1]!.body)).query.createTask.$,
	).toEqual({ name: 'Tile', notify: false });
});
it('uploads a file in three steps without sending the grant key to storage', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json({
				createUploadRequest: {
					createdUploadRequest: {
						id: 'u1',
						url: 'https://storage.example.com/put',
						method: 'PUT',
						headers: { 'Content-Type': 'text/plain' },
					},
				},
			}),
		)
		.mockResolvedValueOnce(new Response(null))
		.mockResolvedValueOnce(
			Response.json({
				createFile: { createdFile: { id: 'f1', name: 'a.txt' } },
			}),
		);
	expect(
		await call('files.upload', {
			organizationId: 'o',
			targetId: 'j',
			targetType: 'job',
			file: { url: 'data:text/plain;base64,aGVsbG8=', filename: 'a.txt' },
		}),
	).toEqual({ id: 'f1', name: 'a.txt' });
	expect(
		JSON.parse(String(mock.mock.calls[0]![1]!.body)).query.createUploadRequest
			.$,
	).toEqual({ organizationId: 'o', size: 5, type: 'text/plain' });
	expect(JSON.stringify(mock.mock.calls[1])).not.toContain('fixture');
	expect(
		JSON.parse(String(mock.mock.calls[2]![1]!.body)).query.createFile.$,
	).toEqual({
		targetId: 'j',
		targetType: 'job',
		name: 'a.txt',
		uploadRequestId: 'u1',
	});
});
it('says a missing file is missing', async () => {
	mock.mockResolvedValueOnce(Response.json({ file: null }));
	await expect(call('files.download', { id: '1' })).rejects.toThrow(
		/No file has that id/,
	);
});
it('takes any text as the value of a filter, and still refuses it as a field', async () => {
	const reply = {
		organization: { id: '1', accounts: { nodes: [], nextPage: null } },
	};
	for (const where of [
		['name', '=', 'createJob'],
		['name', 'in', ['createJob', 'signQuery']],
		{ and: [['name', 'like', 'grantKey']] },
		['name', '=', { value: 'createJob' }],
	]) {
		mock.mockResolvedValueOnce(Response.json(reply));
		await call('accounts.list', { organizationId: '1', where });
	}
	expect(mock).toHaveBeenCalledTimes(4);
	for (const where of [
		['grantKey', '=', 'x'],
		[['a', 'grantKey'], '=', 'x'],
		['name', '=', { field: 'grantKey' }],
		['name', '=', { value: { _: 'grantKey' } }],
		['name', 'is', 'grantKey'],
	])
		await expect(
			call('accounts.list', { organizationId: '1', where }),
		).rejects.toThrow(/may not use/);
	expect(mock).toHaveBeenCalledTimes(4);
});
it('does not let fields pick another record', async () => {
	await expect(
		call('jobs.update', {
			id: 'A',
			name: 'Updated',
			fields: { $: { id: 'B' } },
		}),
	).rejects.toThrow(/Invalid/);
	await expect(
		call('jobs.get', { id: 'A', fields: { $: { id: 'B' } } }),
	).rejects.toThrow(/Invalid/);
	expect(mock).not.toHaveBeenCalled();
});
it('sends each web form as its own type', async () => {
	for (const [id, type] of [
		['webForms.createForVendors', 'createVendor'],
		['webForms.createForCustomers', 'createCustomer'],
	] as const) {
		const args = wire.find((c) => c.id === id)!.args as { type?: string };
		expect(args.type).toBe(type);
		await expect(
			call(id, {
				...args,
				type: type === 'createVendor' ? 'createCustomer' : 'createVendor',
			}),
		).rejects.toThrow(/Invalid/);
	}
});
it('says how to finish when a stored file is not attached', async () => {
	const slot = {
		createUploadRequest: {
			createdUploadRequest: {
				id: 'u1',
				url: 'https://storage.example.com/put',
				method: 'PUT',
				headers: {},
			},
		},
	};
	for (const last of [
		new Response('private words', { status: 500 }),
		new Response('not json'),
		Response.json({ createFile: {} }),
	]) {
		mock
			.mockResolvedValueOnce(Response.json(slot))
			.mockResolvedValueOnce(new Response(null))
			.mockResolvedValueOnce(last);
		const e = await call('files.upload', {
			organizationId: 'o',
			targetId: 'j',
			targetType: 'job',
			file: { url: 'data:text/plain;base64,aGVsbG8=', filename: 'a.txt' },
		}).catch((x: Error) => x);
		expect(String(e)).toMatch(/files\.create with uploadRequestId u1/);
		// The query in the message works as it stands.
		const query = JSON.parse(
			/the query (\{.*\})\. Compare/.exec(String(e))![1]!,
		);
		expect(query).toEqual({
			job: {
				$: { id: 'j' },
				id: {},
				files: {
					$: { size: 100 },
					nextPage: {},
					nodes: { id: {}, name: {}, size: {}, createdAt: {} },
				},
			},
		});
		mock.mockResolvedValueOnce(
			Response.json({ job: { id: 'j', files: { nodes: [] } } }),
		);
		await call('queries.read', { query });
		expect(String(e)).not.toContain('private words');
	}
});
it('reads an empty grant as a wrong key, and a missing record as missing', async () => {
	mock.mockResolvedValueOnce(Response.json({ currentGrant: null }));
	await expect(call('account.current', {})).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(Response.json({ job: null }));
	await expect(call('jobs.get', { id: '1' })).rejects.toThrow(
		/No job has that id/,
	);
});
it('leaves out what a customer would see or get', async () => {
	const args = (id: string) => wire.find((c) => c.id === id)!.args;
	const scheduledDocuments = [{ name: 'Deposit', sendOnCreation: true }];
	for (const id of [
		'documents.create',
		'documentTemplates.create',
		'documentTemplates.update',
	])
		await expect(call(id, { ...args(id), scheduledDocuments })).rejects.toThrow(
			/Invalid/,
		);
	await expect(
		call('jobs.create', { ...args('jobs.create'), scheduleIsPublished: true }),
	).rejects.toThrow(/Invalid/);
	await expect(
		call('forms.update', { id: '1', submitterRoleIds: ['2'] }),
	).rejects.toThrow(/Invalid/);
	const outside = [{ emailAddress: 'ana@example.com', name: 'Ana' }];
	for (const id of ['tasks.create', 'tasks.update', 'dailyLogs.create'])
		await expect(call(id, { ...args(id), assignees: outside })).rejects.toThrow(
			/Invalid/,
		);
	expect(mock).not.toHaveBeenCalled();
});
it('takes any type of custom field value, and asks a web form for its fields', async () => {
	const c = wire.find((w) => w.id === 'customFields.listValues')!;
	const reply = JSON.parse(JSON.stringify(c.response), (k, v) =>
		k === 'value' ? true : v,
	);
	mock.mockResolvedValueOnce(Response.json(reply));
	await call(c.id, c.args);
	const { fields: _, ...rest } = wire.find(
		(w) => w.id === 'webForms.createForVendors',
	)!.args as { fields: object[] };
	await expect(call('webForms.createForVendors', rest)).rejects.toThrow(
		/fields/,
	);
	await expect(
		call('workflows.create', {
			...wire.find((w) => w.id === 'workflows.create')!.args,
			actions: [{ type: 'createTask', input: {} }],
		}),
	).rejects.toThrow(/Invalid/);
});
it('keeps the schedule of a new job unpublished, also when it is copied', async () => {
	const c = wire.find((w) => w.id === 'jobs.create')!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call('jobs.create', c.args);
	expect(
		JSON.parse(String(mock.mock.calls[0]![1]!.body)).query.createJob.$,
	).toMatchObject({ scheduleIsPublished: false });
});
it('takes a file link only over https', async () => {
	await expect(
		call('files.upload', {
			organizationId: 'o',
			targetId: 'j',
			targetType: 'job',
			file: 'http://example.com/a.txt',
		}),
	).rejects.toThrow(/https/);
	expect(mock).not.toHaveBeenCalled();
});
