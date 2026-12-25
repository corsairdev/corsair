import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { pipefy } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
let made = 0;
// Every account is new, so no test meets the token of another.
const app = () =>
	createCorsair({
		plugins: [
			pipefy({
				key: 'fixture-secret',
				clientId: `client-${++made}`,
				permissions: { mode: 'open' },
			}),
		],
	}).pipefy.api;
const token = (access_token = 'one', expires_in = 3600) =>
	Response.json({ access_token, expires_in });
const me = () => Response.json({ data: { me: { id: '1' } } });
const auth = (call: number) =>
	new Headers(mock.mock.calls[call]![1]?.headers).get('Authorization');
// Only the failure is looked at, so any reply counts.
const caught = (promise: Promise<unknown>) =>
	promise.then(
		() => new Error('no failure'),
		(error: Error) => error,
	);

it('signs in once and keeps the token', async () => {
	const api = app();
	mock.mockResolvedValueOnce(token());
	mock.mockResolvedValueOnce(me()).mockResolvedValueOnce(me());
	mock.mockResolvedValueOnce(me());
	await Promise.all([api.users.me({}), api.users.me({})]);
	await api.users.me({});
	expect(mock).toHaveBeenCalledTimes(4);
	const [address, init] = mock.mock.calls[0]!;
	expect(address).toBe('https://app.pipefy.com/oauth/token');
	expect(Object.fromEntries(init?.body as URLSearchParams)).toEqual({
		grant_type: 'client_credentials',
		client_id: `client-${made}`,
		client_secret: 'fixture-secret',
	});
	expect([1, 2, 3].map(auth)).toEqual(Array(3).fill('Bearer one'));
});

it('signs in again when the token ran out or was refused', async () => {
	const api = app();
	mock.mockResolvedValueOnce(token('short', 1)).mockResolvedValueOnce(me());
	mock.mockResolvedValueOnce(token('one')).mockResolvedValueOnce(me());
	await api.users.me({});
	await api.users.me({});
	expect(auth(3)).toBe('Bearer one');
	mock.mockResolvedValueOnce(new Response(null, { status: 401 }));
	mock.mockResolvedValueOnce(token('two')).mockResolvedValueOnce(me());
	await api.users.me({});
	expect(auth(4)).toBe('Bearer one');
	expect(auth(6)).toBe('Bearer two');
	mock.mockResolvedValueOnce(new Response(null, { status: 401 }));
	mock.mockResolvedValueOnce(token('three'));
	mock.mockResolvedValueOnce(new Response(null, { status: 401 }));
	expect(await caught(api.users.me({}))).toMatchObject({ status: 401 });
	expect(mock).toHaveBeenCalledTimes(10);
});

it('signs in again when the refusal comes inside a good reply', async () => {
	const api = app();
	const refused = () =>
		Response.json({
			data: null,
			errors: [{ message: 'x', extensions: { code: 'UNAUTHORIZED' } }],
		});
	mock.mockResolvedValueOnce(token('one')).mockResolvedValueOnce(me());
	await api.users.me({});
	mock.mockResolvedValueOnce(refused());
	mock.mockResolvedValueOnce(token('two')).mockResolvedValueOnce(me());
	expect(await api.users.me({})).toEqual({ id: '1' });
	expect(auth(4)).toBe('Bearer two');
	mock.mockResolvedValueOnce(refused());
	mock.mockResolvedValueOnce(token('three')).mockResolvedValueOnce(refused());
	expect(await caught(api.users.me({}))).toMatchObject({ status: 401 });
});

it('says when the service account is not accepted, and tries afresh next time', async () => {
	const api = app();
	mock.mockResolvedValueOnce(
		Response.json({ error: 'invalid_client fixture-secret' }, { status: 401 }),
	);
	const error = await caught(api.users.me({}));
	expect(error).toMatchObject({ status: 401 });
	expect(error.message).toContain('Client Secret of the service account');
	expect(error.message).not.toContain('fixture');
	mock.mockResolvedValueOnce(Response.json({ token: 'x' }));
	await expect(api.users.me({})).rejects.toThrow('held no token');
	mock.mockResolvedValueOnce(token()).mockResolvedValueOnce(me());
	expect(await api.users.me({})).toEqual({ id: '1' });
});

it('says when there were too many sign-ins', async () => {
	mock.mockResolvedValueOnce(new Response(null, { status: 429 }));
	const error = await caught(app().users.me({}));
	expect(error).toMatchObject({ status: 429 });
	expect(error.message).toContain('too many requests');
});

it('never repeats a name that holds the key or the token', async () => {
	const api = app();
	mock.mockResolvedValueOnce(token('one-token'));
	for (const secret of ['fixture-secret', 'one-token']) {
		mock.mockResolvedValueOnce(
			Response.json({
				data: { moveCardToPhase: null },
				errors: [
					{
						message: 'x',
						extensions: { code: `E_${secret}`, argumentName: `a.${secret}.b` },
					},
				],
			}),
		);
		const error = await caught(
			api.cards.move({ card_id: '1', destination_phase_id: '2' }),
		);
		expect(error.message).toContain('failed (422)');
		expect(error.message).not.toContain(secret);
	}
});

it('leaves who can find a pipe out of its other settings', async () => {
	const preferences = { findable: true, inboxEmailEnabled: true };
	await expect(app().pipes.update({ id: '1', preferences })).rejects.toThrow(
		'findable',
	);
	expect(mock).not.toHaveBeenCalled();
});

it('turns an error inside a good reply into words', async () => {
	const api = app();
	mock.mockResolvedValueOnce(token());
	for (const [message, extensions, status, words] of [
		[
			'Pipe not found with id: 7',
			{ code: 'RESOURCE_NOT_FOUND' },
			404,
			'no such record',
		],
		[
			'Permission denied',
			{ code: 'PERMISSION_DENIED' },
			403,
			'was added to the pipe',
		],
		['Permission denied', undefined, 403, 'was added to the pipe'],
		[
			'Card could not be moved to phase id: 316983122',
			undefined,
			422,
			'required fields',
		],
		['Query timeout', undefined, 504, 'smaller page'],
		['Secret words', { code: 'RECORD_INVALID' }, 422, 'RECORD_INVALID'],
		['Slow down', { code: 'USAGE_LIMIT_EXCEEDED' }, 429, 'wait'],
		[
			'Secret words',
			{ code: 'missingRequiredInputObjectAttribute', argumentName: 'phase_id' },
			422,
			'Check phase_id.',
		],
		[
			'Secret words',
			{ code: 'INVALID_INPUT', problems: [{ path: ['values', 0] }] },
			422,
			'Check values.0.',
		],
	] as const) {
		mock.mockResolvedValueOnce(
			Response.json({
				data: { moveCardToPhase: null },
				errors: [{ message, extensions, path: ['moveCardToPhase'] }],
			}),
		);
		const error = await caught(
			api.cards.move({ card_id: '1', destination_phase_id: '2' }),
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, body: undefined });
		expect(error.message).toContain(words);
		expect(error.message).not.toMatch(/Secret|316983122/);
	}
});

it('gives what could be read and names what could not', async () => {
	const api = app();
	// A path holds names, numbers and, in these tests, things that do not belong there.
	const denied = (path: unknown[]) => ({
		message: 'Permission denied',
		path,
		extensions: { code: 'PERMISSION_DENIED' },
	});
	mock.mockResolvedValueOnce(token());
	mock.mockResolvedValueOnce(
		Response.json({
			data: { card: { id: '1', title: 'Invoice', createdBy: null } },
			errors: [denied(['card', 'createdBy'])],
		}),
	);
	expect(await api.cards.get({ id: '1' })).toEqual({
		id: '1',
		title: 'Invoice',
		createdBy: null,
		unreadable: ['createdBy'],
	});
	mock.mockResolvedValueOnce(
		Response.json({
			data: { pipe: { id: '1', name: 'Sales', webhooks: null } },
			errors: [denied(['pipe', 'webhooks'])],
		}),
	);
	await expect(api.webhooks.list({ pipeId: '1' })).rejects.toMatchObject({
		status: 403,
	});
});

it('names unreadable parts by their place in the reply', async () => {
	const api = app();
	// A path holds names, numbers and, in these tests, things that do not belong there.
	const denied = (...path: unknown[]) => ({ message: 'x', path });
	mock.mockResolvedValueOnce(token());
	mock.mockResolvedValueOnce(
		Response.json({
			data: {
				cards: {
					edges: [{ node: { id: '1', assignees: null } }],
					pageInfo: { hasNextPage: false },
				},
			},
			errors: [
				denied('cards', 'edges', 0, 'node', 'assignees'),
				denied('cards', 'a b'),
				{ message: 'x' },
			],
		}),
	);
	expect(await api.cards.list({ pipe_id: '1' })).toMatchObject({
		nodes: [{ id: '1' }],
		unreadable: ['nodes.0.assignees', '2 more that are not named here'],
	});
	mock.mockResolvedValueOnce(
		Response.json({
			data: { organizations: [{ id: '1', name: null }] },
			errors: [denied('organizations', 0, 'name')],
		}),
	);
	expect(await api.organizations.list({})).toMatchObject({
		unreadable: ['items.0.name'],
	});
});

it('refuses a list reply without its list', async () => {
	const api = app();
	mock.mockResolvedValueOnce(token());
	for (const [list, reply] of [
		[() => api.cards.list({ pipe_id: '1' }), { cards: { pageInfo: {} } }],
		[() => api.organizations.list({}), { organizations: {} }],
		[
			() => api.pipes.search({ organizationId: '1' }),
			{ organization: { id: '1' } },
		],
	] as const) {
		mock.mockResolvedValueOnce(Response.json({ data: reply }));
		await expect(list()).rejects.toThrow('shape');
	}
});

it('does not pass off a refusal as done', async () => {
	const api = app();
	mock.mockResolvedValueOnce(token());
	mock.mockResolvedValueOnce(
		Response.json({ data: { deleteCard: { success: false } } }),
	);
	await expect(api.cards.delete({ id: '1' })).rejects.toThrow(
		'did not do this',
	);
	const answer = {
		success: false,
		userErrors: [{ field: ['due'], message: 'is not a date' }],
	};
	mock.mockResolvedValueOnce(
		Response.json({ data: { updateFieldsValues: answer } }),
	);
	const refused = await api.cards
		.updateFields({
			nodeId: '1',
			values: [{ fieldId: 'due', value: ['soon'] }],
		})
		.then(
			() => new Error('no failure'),
			(e) => e,
		);
	expect(refused.message).toContain('all or a part of this');
	expect(refused.message).toContain('Check due.');
	expect(refused.message).not.toContain('is not a date');
	mock.mockResolvedValueOnce(Response.json({ data: { card: null } }));
	await expect(api.cards.get({ id: '1' })).rejects.toMatchObject({
		status: 404,
	});
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(api.cards.get({ id: '1' })).rejects.toThrow('shape');
});

it('writes values into a document without letting them break out', async () => {
	const api = app();
	mock.mockResolvedValueOnce(token());
	mock.mockResolvedValueOnce(
		Response.json({ data: { tasks: { edges: [], pageInfo: {} } } }),
	);
	await api.tasks.list({
		organizationId: '1',
		status: 'open',
		search: '") { me } $args \n',
	});
	const { query } = JSON.parse(String(mock.mock.calls[1]![1]?.body));
	expect(query).toContain(
		'tasks(organizationId: "1", status: open, search: "\\") { me } $args \\n")',
	);
});

const file = {
	base64: 'SGVsbG8=',
	filename: 'offer.pdf',
	contentType: 'application/pdf',
};
const place = 'orgs/e0c83866/uploads/2f1a5703/offer%20letter.pdf';
const address = (url: string) =>
	Response.json({
		data: {
			createPresignedUrl: {
				url,
				downloadUrl: 'https://app.pipefy.com/storage/a',
			},
		},
	});

it('uploads a file without the token and gives the path a card takes', async () => {
	const api = app();
	const url = `https://pipefy.s3.sa-east-1.amazonaws.com/${place}?X-Amz-Signature=b`;
	mock.mockResolvedValueOnce(token()).mockResolvedValueOnce(address(url));
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await api.files.upload({ organizationId: '2', file })).toEqual({
		path: 'orgs/e0c83866/uploads/2f1a5703/offer letter.pdf',
		downloadUrl: 'https://app.pipefy.com/storage/a',
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).variables).toEqual({
		input: {
			organizationId: '2',
			fileName: 'offer.pdf',
			contentType: 'application/pdf',
			contentLength: 5,
		},
	});
	const [to, init] = mock.mock.calls[2]!;
	expect(String(to)).toBe(url);
	expect(init?.method).toBe('PUT');
	expect([...new Headers(init?.headers)]).toEqual([
		['content-type', 'application/pdf'],
	]);
	expect(await (init?.body as File).text()).toBe('Hello');
});

it('sends a file only to Pipefy storage and says when it did not arrive', async () => {
	const api = app();
	mock.mockResolvedValueOnce(token());
	for (const url of [
		`http://pipefy.s3.amazonaws.com/${place}`,
		`https://amazonaws.com.example.org/${place}`,
		'not a url',
	]) {
		mock.mockResolvedValueOnce(address(url));
		await expect(
			api.files.upload({ organizationId: '2', file }),
		).rejects.toThrow('no address');
	}
	expect(mock).toHaveBeenCalledTimes(4);
	mock.mockResolvedValueOnce(address(`https://a.amazonaws.com/${place}`));
	mock.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(api.files.upload({ organizationId: '2', file })).rejects.toThrow(
		'did not arrive',
	);
});

it('hides what the address and headers of a webhook or automation hold', async () => {
	const api = app();
	mock.mockResolvedValueOnce(token());
	const url = 'https://example.org/hook?token=private';
	mock.mockResolvedValueOnce(
		Response.json({
			data: { pipe: { id: '1', webhooks: [{ id: '2', url }] } },
		}),
	);
	expect(await api.webhooks.list({ pipeId: '1' })).toEqual({
		id: '1',
		webhooks: [{ id: '2', url: 'https://example.org/hook?token=[set]' }],
	});
	const action_params = { url, headers: '{"X-Token":"private"}' };
	mock.mockResolvedValueOnce(
		Response.json({ data: { automation: { id: '3', action_params } } }),
	);
	expect(await api.automations.get({ id: '3' })).toMatchObject({
		action_params: {
			url: 'https://example.org/hook?token=[set]',
			headers: '[set]',
		},
	});
	for (const refused of [
		() =>
			api.webhooks.update({
				id: '2',
				url: 'https://example.org/hook?token=[set]',
			}),
		() =>
			api.webhooks.update({ id: '2', url: 'https://example.org/?a=%5Bset%5D' }),
		() => api.webhooks.update({ id: '2', headers: '[set]' }),
		() =>
			api.automations.update({
				id: '3',
				action_params: { url: '//[set]@a.org' },
			}),
	])
		await expect(refused()).rejects.toThrow('stands for a value');
	expect(mock).toHaveBeenCalledTimes(3);
	// Only the address and the headers are ever shown with the mark.
	mock.mockResolvedValueOnce(
		Response.json({ data: { updateWebhook: { webhook: { id: '2' } } } }),
	);
	await api.webhooks.update({ id: '2', name: 'Cards [set] today' });
	expect(mock).toHaveBeenCalledTimes(4);
});

it('gives saved JSON back as it is, and takes it back', async () => {
	const api = app();
	const responseSchema = {
		type: 'object',
		properties: { url: 'https://a.org/?a=b', headers: { type: 'object' } },
		examples: [{ edges: [{ node: { id: 1 } }], headers: '[set]' }],
	};
	mock.mockResolvedValueOnce(token());
	mock.mockResolvedValueOnce(
		Response.json({ data: { automation: { id: '3', responseSchema } } }),
	);
	expect(await api.automations.get({ id: '3' })).toEqual({
		id: '3',
		responseSchema,
	});
	mock.mockResolvedValueOnce(
		Response.json({ data: { updateAutomation: { automation: { id: '3' } } } }),
	);
	await api.automations.update({ id: '3', responseSchema });
	const { variables } = JSON.parse(String(mock.mock.calls[2]?.[1]?.body));
	expect(variables.input).toEqual({ id: '3', responseSchema });
	const filters = { edges: [{ node: 1 }], url: 'https://a.org/?a=b' };
	mock.mockResolvedValueOnce(
		Response.json({
			data: { pipe: { id: '1', webhooks: [{ id: '2', filters }] } },
		}),
	);
	expect(await api.webhooks.list({ pipeId: '1' })).toMatchObject({
		webhooks: [{ filters }],
	});
});

it('asks before people get a message or automations are copied', () => {
	const { endpointMeta } = pipefy({});
	for (const id of ['comments.create', 'pipes.clone'] as const)
		expect(endpointMeta?.[id]?.riskLevel).toBe('destructive');
});
