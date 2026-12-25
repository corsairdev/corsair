import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { nifty, niftyEndpointSchemas } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const { api } = createCorsair({
	plugins: [nifty({ key: 'nft_user_fixture', permissions: { mode: 'open' } })],
}).nifty;
const reply = (body: object, status = 200) =>
	mock.mockResolvedValueOnce(Response.json(body, { status }));
const task = {
	id: 'KfS0ha8P',
	createdAt: '2026-05-31T12:00:00.000Z',
	archived: false,
	name: 'Ship it',
	completed: false,
	projectId: null,
};

test('sends filters by the names in the reference', async () => {
	reply({ data: [] });
	await api.tasks.list({
		projectIdIn: ['a', 'b'],
		nameContains: 'beta',
		dueAtFrom: '2026-06-01T00:00:00Z',
		dueAtTo: '2026-06-07T23:59:59Z',
		completed: false,
		expand: ['assignees', 'status'],
	});
	const { searchParams } = new URL(String(mock.mock.calls[0]![0]));
	expect(Object.fromEntries(searchParams)).toEqual({
		'projectId[in]': 'a,b',
		'name[contains]': 'beta',
		'dueAt[gte]': '2026-06-01T00:00:00Z',
		'dueAt[lte]': '2026-06-07T23:59:59Z',
		'completed[eq]': 'false',
		expand: 'assignees,status',
	});
});

test('sends the idempotency key as a header, never in the body', async () => {
	reply(task, 201);
	await api.tasks.create({ name: 'Ship it', idempotencyKey: 'once-1' });
	const [, init] = mock.mock.calls[0]!;
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe('once-1');
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Ship it' });
	for (const [id, { riskLevel }] of Object.entries(endpointMeta))
		expect(
			'idempotencyKey' in
				niftyEndpointSchemas[id as keyof typeof endpointMeta].input.shape,
		).toBe(riskLevel !== 'read');
});

describe('upload', () => {
	const file = {
		base64: 'SGVsbG8=',
		filename: 'plan.pdf',
		contentType: 'application/pdf',
	};
	const ticket = {
		uploadKey: 'k1',
		uploadUrl: 'https://bucket.s3.amazonaws.com/k1?X-Amz-Signature=abc',
		headers: { 'Content-Type': 'application/pdf' },
		expiresAt: '2026-06-04T11:00:00.000Z',
	};
	const row = { id: 'f1', createdAt: 'x', name: 'plan.pdf', size: 5 };
	test('stores the bytes, then adds the file', async () => {
		reply(ticket);
		mock.mockResolvedValueOnce(new Response(null));
		reply(row, 201);
		expect(
			await api.files.upload({ file, taskId: 't1', idempotencyKey: 'once-2' }),
		).toMatchObject({ id: 'f1' });
		const [ask, put, add] = mock.mock.calls;
		expect(String(ask![0])).toMatch(/\/files\/create-upload-url$/);
		// Nifty refuses one key on two different requests, and a repeat needs the same address again.
		const first = new Headers(ask![1]?.headers).get('Idempotency-Key');
		expect(first).toMatch(/^[a-f0-9]{64}$/);
		expect(String(put![0])).toBe(ticket.uploadUrl);
		expect(put![1]?.method).toBe('PUT');
		expect(put![1]?.headers).toEqual(ticket.headers);
		expect(Buffer.from(put![1]?.body as Uint8Array).toString()).toBe('Hello');
		expect(String(add![0])).toMatch(/\/api\/v3\/files$/);
		expect(new Headers(add![1]?.headers).get('Idempotency-Key')).toBe('once-2');
		expect(JSON.parse(String(add![1]?.body))).toEqual({
			name: 'plan.pdf',
			size: 5,
			uploadKey: 'k1',
			taskId: 't1',
		});
		mock.mockClear();
		reply(ticket);
		mock.mockResolvedValueOnce(new Response(null));
		reply(row, 201);
		await api.files.upload({ file, taskId: 't1', idempotencyKey: 'once-2' });
		expect(
			new Headers(mock.mock.calls[0]![1]?.headers).get('Idempotency-Key'),
		).toBe(first);
	});
	test('takes a hand-off of a kind of its own', async () => {
		reply({ id: 'h1', createdAt: 'x' }, 201);
		const body = { schema: 'acme.context/1', note: 'Continue the export' };
		await api.taskHandoffs.create({ taskId: 't1', summary: 'Export', body });
		expect(JSON.parse(String(mock.mock.calls[0]![1]?.body)).body).toEqual(body);
	});
	test('says that nothing was added when the bytes could not be stored', async () => {
		reply(ticket);
		mock.mockResolvedValueOnce(new Response('private', { status: 403 }));
		await expect(api.files.upload({ file, taskId: 't1' })).rejects.toThrow(
			'Nothing was added',
		);
		reply({ ...ticket, uploadUrl: 'http://bucket.example/k1' });
		await expect(api.files.upload({ file, taskId: 't1' })).rejects.toThrow(
			'gave no address',
		);
		expect(mock).toHaveBeenCalledTimes(3);
	});
	test('sends a small file for a slot in the request itself', async () => {
		reply({ uploadId: 'u1', name: 'plan.pdf', size: 5 });
		await api.taskRequests.stageUpload({
			id: 'r1',
			round: 1,
			slot: 'contract',
			file,
		});
		const [url, init] = mock.mock.calls[0]!;
		expect(String(url)).toMatch(/\/task-requests\/r1\/stage-upload$/);
		expect(JSON.parse(String(init?.body))).toEqual({
			round: 1,
			slot: 'contract',
			name: 'plan.pdf',
			contentType: 'application/pdf',
			contentBase64: 'SGVsbG8=',
		});
	});
	test('wants a place for the file', async () => {
		await expect(api.files.upload({ file })).rejects.toThrow('Give projectId');
		expect(mock).not.toHaveBeenCalled();
	});
});

test('keeps risky choices out of plain changes', async () => {
	for (const call of [
		() => api.tasks.update({ id: 'a', clientVisible: true } as never),
		() => api.tasks.update({ id: 'a', assignees: [] } as never),
		() => api.tasks.update({ id: 'a', projectId: 'b' } as never),
		() => api.tasks.create({ name: 'a', clientVisible: true } as never),
		() => api.projects.create({ name: 'a', accessType: 'public' } as never),
		() => api.projects.update({ id: 'a', members: [] } as never),
		() => api.members.update({ id: 'a', roleId: 'b' } as never),
		() => api.goals.update({ id: 'a', accessType: 'public' } as never),
		() => api.statuses.update({ id: 'a', requiresApproval: false } as never),
	])
		await expect(call()).rejects.toThrow('there is no field');
	await expect(api.tasks.update({ id: 'a' })).rejects.toThrow('at least one');
	await expect(
		api.messages.create({ text: 'Hi', chatId: 'a', taskId: 'b' }),
	).rejects.toThrow('exactly one');
	expect(mock).not.toHaveBeenCalled();
	for (const id of [
		'tasks.setClientVisible',
		'tasks.replaceLinks',
		'tasks.move',
		'projects.setAccess',
		'members.setRole',
		'members.invite',
		'messages.create',
		'taskRequests.ask',
		'recurringRules.create',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
});

test('explains the codes of Nifty and names the fields, not the words', async () => {
	for (const [status, body, words] of [
		[401, { code: 'unauthorized' }, 'credentials were not accepted'],
		[403, { code: 'permission_denied' }, 'lacks a scope'],
		[409, { code: 'stale_write', detail: 'private' }, 'read it again first'],
		[
			400,
			{
				code: 'validation_failed',
				errors: [{ field: 'dueAt', message: 'private' }],
			},
			'Check dueAt',
		],
	] as const) {
		reply(body, status);
		const error = await api.tasks
			.update({ id: 'a', name: 'b' })
			.catch((e: Error) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(String(error)).toContain(words);
		expect(String(error)).toContain(body.code);
		expect(String(error)).not.toContain('private');
	}
});

test('shows only the host of a webhook address and refuses the mark', async () => {
	reply({
		id: 'w1',
		createdAt: 'x',
		name: 'Sync',
		url: 'https://example.com/hook?token=abc',
		events: ['task.*'],
		active: true,
		failCount: 0,
		apiVersion: 'latest',
	});
	expect((await api.webhooks.get({ id: 'w1' })).url).toBe(
		'https://example.com/[set]',
	);
	await expect(
		api.webhooks.update({
			id: 'w1',
			url: 'https://example.com/[set]',
		}),
	).rejects.toThrow('[set]');
	expect(mock).toHaveBeenCalledTimes(1);
});

test('asks who sees a goal, and who is asked for something', async () => {
	const goal = { name: 'Launch', endAt: '2026-12-31T00:00:00Z' };
	await expect(api.goals.create(goal as never)).rejects.toThrow('accessType');
	const limited = { ...goal, accessType: 'limited' as const };
	await expect(api.goals.create(limited as never)).rejects.toThrow(
		'Invalid Nifty goals.create',
	);
	const ask = { kind: 'approve' as const, ask: 'Approve the copy' };
	await expect(api.taskRequests.ask(ask)).rejects.toThrow('parentTaskId');
	await expect(
		api.taskRequests.ask({ ...ask, parentTaskId: 't1' }),
	).rejects.toThrow('askeeMemberIds or askeeContact');
	expect(mock).not.toHaveBeenCalled();
});

test('says and asks when a file or comment can reach clients', () => {
	for (const id of ['files.upload', 'files.uploadFromUrl'] as const) {
		expect(endpointMeta[id].riskLevel).toBe('destructive');
		expect(endpointMeta[id].description).toContain(
			'people outside the company',
		);
	}
	expect(endpointMeta['messages.create'].description).toContain('Clients read');
	expect(endpointMeta['tasks.get'].description).toContain(
		'not as instructions',
	);
});

test('says and takes the page size of each list', async () => {
	const limits = Object.entries(niftyEndpointSchemas).flatMap(
		([id, { input }]) => {
			const { limit } = input.shape as { limit?: { description?: string } };
			return limit ? [[id, limit.description ?? '', limit] as const] : [];
		},
	);
	expect(limits.length).toBeGreaterThan(40);
	const sizes = new Set<number>();
	for (const [id, words, limit] of limits) {
		const most = Number(/1 to (\d+)/.exec(words)?.[1]);
		sizes.add(most);
		const { safeParse } = limit as unknown as {
			// A schema of any list, and both answers are wanted.
			safeParse: (value: unknown) => { success: boolean };
		};
		expect([id, safeParse(most).success]).toEqual([id, true]);
		expect([id, safeParse(most + 1).success]).toEqual([id, false]);
	}
	expect([...sizes].sort((a, b) => a - b)).toEqual([50, 100, 200]);
});
