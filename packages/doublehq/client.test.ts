import { createCorsair } from 'corsair/core';
import { doublehq, doublehqEndpointInputSchemas as inputs } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
let next = 0;
/** A new API key each time, so no test sees the token of another. */
const connect = () =>
	createCorsair({
		plugins: [
			doublehq({
				clientId: `client-${next++}`,
				clientSecret: 'private-secret',
				permissions: { mode: 'open' },
			}),
		],
	}).doublehq.api;
const SIGN_IN = 'https://api.doublehq.com/oauth/token';
const urls = () => mock.mock.calls.map(([address]) => String(address));
const signIns = () => urls().filter((url) => url === SIGN_IN).length;
const sent = (n = -1) => JSON.parse(String(mock.mock.calls.at(n)![1]?.body));
const bearer = (n: number) =>
	new Headers(mock.mock.calls[n]![1]?.headers).get('Authorization');
/** Answers the sign-in with a token and everything else with `reply`. */
const serve = (
	reply: (url: string, init?: RequestInit) => Response,
	value = 'granted',
) =>
	mock.mockImplementation(async (address, init) =>
		String(address) === SIGN_IN
			? Response.json({ access_token: value, expires_in: 86400 })
			: reply(String(address), init),
	);

test('calls at the same time share one sign-in', async () => {
	const api = connect();
	serve(() => Response.json({ count: 2 }));
	await Promise.all([
		api.clients.count({}),
		api.users.count({}),
		api.timers.count({}),
	]);
	await api.clients.count({});
	expect(signIns()).toBe(1);
	expect(urls()).toHaveLength(5);
});

test('a refused token is replaced once, for a change too', async () => {
	const api = connect();
	let value = 0;
	mock.mockImplementation(async (address, init) => {
		if (String(address) === SIGN_IN)
			return Response.json({ access_token: `t${++value}`, expires_in: 86400 });
		const used = new Headers(init?.headers).get('Authorization');
		return new Response(null, { status: used === 'Bearer t2' ? 204 : 401 });
	});
	await expect(api.users.delete({ userId: 12 })).resolves.toBeNull();
	expect([bearer(1), bearer(3)]).toEqual(['Bearer t1', 'Bearer t2']);
	mock.mockClear();
	serve(() => new Response(null, { status: 401 }), 'bad');
	await expect(connect().users.delete({ userId: 12 })).rejects.toMatchObject({
		status: 401,
	});
	expect(urls()).toHaveLength(4);
});

test('a wrong key is a failed sign-in, and a busy server is not', async () => {
	// The answer of https://api.doublehq.com/oauth/token to a made-up pair.
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					statusCode: 400,
					status: 400,
					code: 400,
					name: 'invalid_client',
				},
			},
			{ status: 400 },
		),
	);
	const wrong = await connect()
		.clients.count({})
		.catch((error: Error) => error);
	expect(wrong).toMatchObject({ status: 401 });
	expect(String(wrong)).toContain(
		'client ID or client secret was not accepted',
	);
	expect(String(wrong)).not.toContain('private-secret');
	mock.mockResolvedValueOnce(
		new Response('', { status: 429, headers: { 'Retry-After': '120' } }),
	);
	await expect(connect().clients.count({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 120_000,
	});
	mock.mockResolvedValueOnce(Response.json({ access_token: 'bad token' }));
	await expect(connect().clients.count({})).rejects.toThrow('gave no token');
});

describe('upload', () => {
	const store =
		'https://bucket.s3.us-east-1.amazonaws.com/q/1?X-Amz-Signature=s3cr3t';
	const file = {
		base64: 'SGVsbG8=',
		filename: 'may.pdf',
		contentType: 'application/pdf',
	};
	const place = [
		{
			fileName: 'may.pdf',
			uploadUrl: store,
			quarantineKey: 'q/1',
			expiresInSeconds: 900,
		},
	];
	const done = {
		successfulFiles: [{ id: 101, name: 'may.pdf' }],
		failedFiles: [],
	};

	test('asks for a place, stores the file without the token, then adds it', async () => {
		serve((url) => {
			if (url.endsWith('/upload-urls')) return Response.json(place);
			if (url === store) return new Response(null, { status: 200 });
			return Response.json(done, { status: 201 });
		});
		await expect(
			connect().files.upload({ clientId: 311, parentId: 12, file }),
		).resolves.toEqual(done);
		expect(urls()).toEqual([
			SIGN_IN,
			'https://api.doublehq.com/api/files/upload-urls',
			store,
			'https://api.doublehq.com/api/clients/311/file-nodes',
		]);
		expect(sent(1)).toEqual({ files: [{ fileName: 'may.pdf' }] });
		const [, put] = mock.mock.calls[2]!;
		expect(put?.method).toBe('PUT');
		expect(Buffer.from(put?.body as Uint8Array).toString()).toBe('Hello');
		expect(bearer(2)).toBeNull();
		expect(sent()).toEqual({
			type: 'file',
			parentId: 12,
			files: [{ fileName: 'may.pdf', quarantineKey: 'q/1' }],
		});
	});

	test.each([
		['a store that refuses', store, 403, 'could not be stored'],
		[
			'a place elsewhere',
			'https://amazonaws.com.example/q',
			200,
			'no place for the file',
		],
		[
			'a place without encryption',
			'http://bucket.s3.amazonaws.com/q',
			200,
			'no place for the file',
		],
	])('adds nothing after %s', async (_, uploadUrl, status, words) => {
		serve((url) =>
			url.endsWith('/upload-urls')
				? Response.json([{ ...place[0], uploadUrl }])
				: new Response(null, { status }),
		);
		const error = await connect()
			.files.upload({ clientId: 311, file })
			.catch((e: Error) => e);
		expect(String(error)).toContain(words);
		expect(String(error)).not.toContain('s3cr3t');
		expect(urls().filter((url) => url.endsWith('/file-nodes'))).toEqual([]);
	});
});

test('a draft stays a draft, and publishing is a call of its own', async () => {
	const api = connect();
	const reply = {
		templateId: 9,
		status: 'draft',
		created: [{ clientId: 311 }],
		failed: [{ clientId: 312, reason: 'x' }],
	};
	serve(() => Response.json(reply, { status: 207 }));
	await expect(
		api.organizers.applyTemplate({ templateId: 9, clientIds: [311, 312] }),
	).resolves.toEqual(reply);
	expect(sent()).toEqual({ clientIds: [311, 312], published: false });
	await api.organizers.applyTemplateAndPublish({
		templateId: 9,
		clientIds: [311],
	});
	expect(sent()).toEqual({ clientIds: [311], published: true });
	await api.organizers.complete({ organizerId: 88 });
	expect(sent()).toEqual({ completed: true });
	const template = inputs['organizers.applyTemplate'];
	expect(
		template.safeParse({ templateId: 9, clientIds: [1], published: true })
			.success,
	).toBe(false);
	expect(
		template.safeParse({ templateId: 9, clientIds: Array(11).fill(1) }).success,
	).toBe(false);
});

test('plain edits cannot change access, content or place', () => {
	expect(
		inputs['users.rename'].safeParse({
			userId: 1,
			name: 'A',
			role: 'practiceAdmin',
		}).success,
	).toBe(false);
	expect(
		inputs['contacts.rename'].safeParse({
			contactId: 1,
			firstName: 'A',
			clientIds: [1],
		}).success,
	).toBe(false);
	expect(
		inputs['organizers.rename'].safeParse({
			organizerId: 1,
			name: 'A',
			completed: true,
		}).success,
	).toBe(false);
	expect(
		inputs['files.rename'].safeParse({
			clientId: 1,
			nodeId: 1,
			name: 'A',
			parentId: 2,
		}).success,
	).toBe(false);
	expect(
		inputs['files.createFolder'].safeParse({
			clientId: 1,
			name: 'A',
			files: [],
		}).success,
	).toBe(false);
	expect(
		inputs['users.setAccess'].safeParse({
			userId: 1,
			role: 'practiceAdmin',
			selectedAccounts: [1],
		}).success,
	).toBe(false);
});

test('a question says who asks', () => {
	const post = (type: string, message: object) =>
		inputs['posts.create'].safeParse({
			clientId: 1,
			type,
			initialClientPortalMessage: {
				message: 'Hi',
				type: 'question',
				...message,
			},
		}).success;
	expect(post('userToContactQuestion', { sentByUserId: 1 })).toBe(true);
	expect(post('contactToUserQuestion', { sentByContactId: 1 })).toBe(true);
	expect(post('userToContactQuestion', {})).toBe(false);
	expect(post('contactToUserQuestion', { sentByUserId: 1 })).toBe(false);
	expect(
		post('userToContactQuestion', { sentByUserId: 1, sentByContactId: 1 }),
	).toBe(false);
});

test('reads the details of a client as HTML or as a JSON text', async () => {
	const html = '<p>Say "hi"</p>';
	const api = connect();
	serve(() => new Response(html, { headers: { 'Content-Type': 'text/html' } }));
	await expect(api.clients.getDetails({ clientId: 311 })).resolves.toBe(html);
	serve(() => Response.json(html));
	await expect(api.clients.getDetails({ clientId: 311 })).resolves.toBe(html);
	serve(() => new Response(''));
	await expect(api.clients.getDetails({ clientId: 311 })).resolves.toBe('');
});

test('says what a refusal means without repeating it', async () => {
	serve(() =>
		Response.json(
			{ error: { name: 'Conflict', message: 'ana@example.com exists' } },
			{ status: 409 },
		),
	);
	const error = await connect()
		.metrics.renameTab({ clientId: 1, tabId: 'a', name: 'KPIs' })
		.catch((e: Error) => e);
	expect(String(error)).toContain('(409 Conflict): it exists already');
	expect(String(error)).not.toContain('ana@');
});

test('months are given the way Double keys them', () => {
	const close = inputs['closes.create'];
	expect(close.safeParse({ clientId: 1 }).success).toBe(true);
	expect(close.safeParse({ clientId: 1, monthDate: '05-2027' }).success).toBe(
		true,
	);
	expect(close.safeParse({ clientId: 1, monthDate: '13-2027' }).success).toBe(
		false,
	);
	const values = (month: string) =>
		inputs['metrics.createVariable'].safeParse({
			clientId: 1,
			tabId: 'a',
			name: 'A',
			type: 'number',
			values: { [month]: 1 },
		}).success;
	expect(values('2027-05-01')).toBe(true);
	expect(values('2027-05')).toBe(false);
	expect(values('2027-05-31')).toBe(false);
});

test('refuses the shown address of a webhook as a new one', async () => {
	for (const url of ['https://h.example/[set]', 'https://h.example/%5Bset%5D'])
		await expect(
			connect().webhooks.create({ url, type: 'clientCreation' }),
		).rejects.toThrow('Give the whole value');
	expect(mock).not.toHaveBeenCalled();
});

test('a new person of the practice comes with the clients they see', () => {
	const invite = (more: object) =>
		inputs['users.invite'].safeParse({
			email: 'ana@example.com',
			name: 'Ana',
			...more,
		}).success;
	expect(invite({ role: 'manager', selectedAccounts: [311] })).toBe(true);
	expect(invite({ role: 'practiceAdmin' })).toBe(true);
	expect(invite({ role: 'manager' })).toBe(false);
	expect(invite({ role: 'practiceEmployee', selectedAccounts: [] })).toBe(
		false,
	);
	expect(
		inputs['users.setAccess'].safeParse({ userId: 12, selectedAccounts: [] })
			.success,
	).toBe(false);
	expect(
		inputs['users.setAccess'].safeParse({ userId: 12, selectedAccounts: [311] })
			.success,
	).toBe(true);
});

test('counts the activity log by the same kinds of record as the list', () => {
	for (const id of ['activity.list', 'activity.count'] as const) {
		expect(inputs[id].safeParse({ entity: 'Client' }).success).toBe(true);
		expect(inputs[id].safeParse({ entity: 'file_copied' }).success).toBe(false);
	}
});

test('takes a variable by a name with spaces, encoded once', async () => {
	serve(() =>
		Response.json({
			deletedVariableId: 'KPIs.GrossMargin',
			deletedVariableName: 'Gross Margin',
		}),
	);
	const api = connect();
	const place = { clientId: 311, tabId: 'Key figures' };
	const path =
		'https://api.doublehq.com/api/clients/311/metrics/tabs/Key%20figures/variables/';
	await api.metrics.deleteVariable({ ...place, variableId: 'Gross Margin' });
	expect(urls().at(-1)).toBe(`${path}Gross%20Margin`);
	await api.metrics.deleteVariable({
		...place,
		variableId: 'Margin % (A&B?) #1',
	});
	expect(urls().at(-1)).toBe(`${path}Margin%20%25%20(A%26B%3F)%20%231`);
	serve(() =>
		Response.json({ variable: { id: 'KPIs.Margin', name: 'Margin' } }),
	);
	await api.metrics.updateVariable({
		...place,
		variableId: 'Gross Margin',
		name: 'Margin',
	});
	expect(urls().at(-1)).toBe(`${path}Gross%20Margin`);
	mock.mockClear();
	for (const variableId of [
		'',
		' ',
		'.',
		'..',
		' .. ',
		'a/b',
		'a\\b',
		'a\u0000b',
		'a\nb',
		'%2e%2e',
		'a%2Fb',
		'a%252Fb',
	])
		for (const id of [
			'metrics.updateVariable',
			'metrics.deleteVariable',
		] as const)
			expect([
				variableId,
				inputs[id].safeParse({
					...place,
					variableId,
					...(id === 'metrics.updateVariable' && { name: 'x' }),
				}).success,
			]).toEqual([variableId, false]);
	expect(mock).not.toHaveBeenCalled();
});

test('a task saved with the status "Failed" is a success', async () => {
	const api = connect();
	const saved = { id: 66, taskName: 'File 1099', status: 'Failed' };
	serve(() => Response.json(saved, { status: 201 }));
	await expect(
		api.customTasks.create({ taskName: 'File 1099', status: 'Failed' }),
	).resolves.toMatchObject(saved);
	await expect(
		api.customTasks.update({ taskId: 66, status: 'Failed' }),
	).resolves.toMatchObject(saved);
	serve(() => Response.json({ status: 'failed' }));
	await expect(
		api.customTasks.create({ taskName: 'File 1099' }),
	).rejects.toThrow('the answer reports an error');
	await expect(api.users.delete({ userId: 12 })).rejects.toThrow(
		'the answer reports an error',
	);
});

test('keeps stored keys apart from the options', async () => {
	const plugin = doublehq({ clientId: 'old-id', clientSecret: 'old-secret' });
	const build = async (stored: Record<string, string>) =>
		plugin.keyBuilder!(
			{
				tenantId: 'default',
				authType: 'api_key',
				hasExplicitAccount: false,
				keys: Object.fromEntries(
					['client_id', 'client_secret'].map((name) => [
						`get_${name}`,
						async () => stored[name] ?? null,
					]),
				),
			} as never,
			'endpoint',
		);
	expect(JSON.parse(String(await build({})))).toEqual({
		clientId: 'old-id',
		clientSecret: 'old-secret',
	});
	expect(
		JSON.parse(
			String(await build({ client_id: 'new-id', client_secret: 'new-secret' })),
		),
	).toEqual({ clientId: 'new-id', clientSecret: 'new-secret' });
	await expect(build({ client_id: 'new-id' })).rejects.toThrow(
		'doublehq:client_secret',
	);
	await expect(build({ client_secret: 'new-secret' })).rejects.toThrow(
		'doublehq:client_id',
	);
});
