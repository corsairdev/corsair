import { readFileSync } from 'node:fs';
import type { ApiError } from 'corsair/http';
import type { z } from 'zod';
import {
	endpointMeta,
	endpointSchemas,
	endpoints as endpointTree,
} from './endpoints';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';

// Requests and replies differ by operation. Each one goes through its own schema.
type Value = z.infer<ReturnType<typeof z.json>>;
type Json = Record<string, Value>;
type Case = {
	id: string;
	path: string;
	args: Json;
	form: Record<string, string>;
	response: Value;
	result: Value;
};
const cases: Case[] = JSON.parse(
	readFileSync(__dirname + '/wire.json', 'utf8'),
);
const key = 'mock-access';
const byId: Record<string, Route> = routes;
const mock = () => jest.spyOn(globalThis, 'fetch');
function call(id: string, args: Json, ctx: object = { key }): Promise<Value> {
	const [group, action] = id.split('.') as [string, string];
	// The fixture names the operation, so its input type is only known at run time.
	const tree = endpointTree as unknown as Record<
		string,
		Record<string, (ctx: object, args: Json) => Promise<Value>>
	>;
	return tree[group]![action]!(ctx, args);
}
const refusal = (id: string, args: Json, ctx?: object): Promise<ApiError> =>
	call(id, args, ctx).then(
		() => {
			throw new Error(id + ' was not refused');
		},
		(error: ApiError) => error,
	);
const sent = (call?: Parameters<typeof fetch>) =>
	Object.fromEntries(new URLSearchParams(String(call?.[1]?.body)));
// The order of names inside a JSON field does not matter.
const records = (form: Record<string, string>) =>
	Object.fromEntries(
		Object.entries(form).map(([name, value]) => [
			name,
			value.startsWith('[') ? JSON.parse(value) : value,
		]),
	);

it('has a request fixture for every route', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(Object.keys(routes).sort());
	expect(Object.keys(endpointMeta).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	);
});
// The replies are the examples on Toodledo's pages.
it.each(cases)('$id sends its form and reads the reply', async (c) => {
	const spy = mock().mockResolvedValueOnce(Response.json(c.response));
	expect(await call(c.id, c.args)).toEqual(c.result);
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe('https://api.toodledo.com/3' + c.path);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(records(sent(spy.mock.calls[0]))).toEqual(
		records({ access_token: key, ...c.form }),
	);
});

it('does not take an empty answer or a refused token for a working sign-in', async () => {
	// What Toodledo answers to a wrong token.
	const refused = {
		errorCode: 2,
		errorDesc: 'Unauthorized',
		errors: [{ status: '2', message: 'Unauthorized' }],
	};
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(Response.json(refused, { status: 401 }));
	for (let i = 0; i < 2; i++)
		await expect(call('account.get', {})).rejects.toThrow('Invalid or empty');
	expect(await refusal('account.get', {})).toMatchObject({ status: 401 });
});
it('returns what worked and what did not', async () => {
	// The answer to three tasks on Toodledo's "Adding Tasks" page.
	mock().mockResolvedValueOnce(
		Response.json([
			{ id: 1234, title: 'My Task', modified: 1281990824, completed: 0 },
			{ errorCode: 601, errorDesc: 'private', ref: '1234' },
		]),
	);
	expect(
		await call('tasks.create', {
			tasks: [{ title: 'My Task' }, { title: 'x' }],
		}),
	).toEqual({
		done: [{ id: 1234, title: 'My Task', modified: 1281990824, completed: 0 }],
		failed: [
			{
				index: 1,
				code: 601,
				reason: 'Your task must have a title',
				ref: '1234',
			},
		],
	});
});
it('fails when nothing worked', async () => {
	mock().mockResolvedValueOnce(
		Response.json([{ errorCode: 605, errorDesc: 'private', ref: '9' }]),
	);
	const error = await refusal('tasks.delete', { tasks: [9] });
	expect(error).toMatchObject({ status: 400 });
	expect(error.message).toContain('Invalid task (605)');
	expect(error.message).not.toContain('private');
});
it('finds a refusal inside status 200', async () => {
	mock()
		.mockResolvedValueOnce(
			Response.json({ errorCode: 202, errorDesc: 'private' }),
		)
		.mockResolvedValueOnce(Response.json({ errorCode: 2 }));
	const taken = await refusal('folders.create', { name: 'Shopping' });
	expect(taken).toMatchObject({ status: 400 });
	expect(taken.message).toContain('A folder with that name already exists');
	expect(await refusal('folders.list', {})).toMatchObject({ status: 401 });
});
it('takes an empty account and refuses a malformed one', async () => {
	mock()
		.mockResolvedValueOnce(Response.json([{ num: 0, total: 0 }]))
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(new Response(''));
	expect(await call('tasks.list', {})).toEqual({
		items: [],
		count: 0,
		total: 0,
	});
	expect(await call('outlines.list', {})).toEqual({ items: [], count: 0 });
	expect(await call('folders.list', {})).toEqual([]);
	for (const id of ['tasks.list', 'folders.list'])
		await expect(call(id, {})).rejects.toThrow('Invalid or empty Toodledo');
});
it('sends dates as noon GMT, yes and no as 1 and 0, and text as written', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json([{ id: 1, title: '2026-01-15' }]),
	);
	const note =
		'https://example.com/reset-password/{{token}}?token=abc code 123456';
	await call('tasks.create', {
		tasks: [{ title: '2026-01-15', duedate: '2026-01-15', star: true, note }],
	});
	expect(JSON.parse(sent(spy.mock.calls[0]).tasks!)).toEqual([
		{ title: '2026-01-15', duedate: 1768478400, star: 1, note },
	]);
});
it('renews a token that has used up its 100 calls, once', async () => {
	const fresh = 'fresh';
	const refresh = jest.fn(async () => fresh);
	const ctx = { key, _refreshAuth: refresh };
	const spy = mock()
		.mockResolvedValueOnce(Response.json({ errorCode: 3 }, { status: 429 }))
		.mockResolvedValueOnce(Response.json([]))
		.mockImplementation(async () =>
			Response.json({ errorCode: 3 }, { status: 429 }),
		);
	expect(await call('folders.list', {}, ctx)).toEqual([]);
	expect(sent(spy.mock.calls[1]).access_token).toBe('fresh');
	expect(await refusal('folders.list', {}, ctx)).toMatchObject({ status: 429 });
	expect(refresh).toHaveBeenCalledTimes(2);
	expect(spy).toHaveBeenCalledTimes(4);
});
it('renews a rejected write once and never repeats an uncertain one', async () => {
	const fresh = 'fresh';
	const refresh = jest.fn(async () => fresh);
	const ctx = { key, _refreshAuth: refresh };
	const spy = mock()
		.mockResolvedValueOnce(Response.json({ errorCode: 2 }, { status: 401 }))
		.mockResolvedValueOnce(Response.json({ deleted: 5 }))
		.mockRejectedValueOnce(new Error('private'))
		.mockResolvedValueOnce(new Response('', { status: 502 }));
	expect(await call('folders.delete', { id: 5 }, ctx)).toEqual({ deleted: 5 });
	for (let i = 0; i < 2; i++)
		await expect(call('folders.delete', { id: 5 }, ctx)).rejects.toThrow(
			'Check the outcome before retrying',
		);
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(spy).toHaveBeenCalledTimes(4);
});
it('leaves other limits to the caller', async () => {
	const fresh = 'fresh';
	const refresh = jest.fn(async () => fresh);
	const spy = mock().mockImplementation(
		async () => new Response('', { status: 429 }),
	);
	const ctx = { key, _refreshAuth: refresh };
	const error = await refusal('folders.delete', { id: 5 }, ctx);
	expect(error).toMatchObject({ status: 429 });
	expect(refresh).not.toHaveBeenCalled();
	expect(spy).toHaveBeenCalledTimes(1);
	expect(await errorHandlers.RATE_LIMIT.handler()).toEqual({ maxRetries: 0 });
});
it('never reports a finished change as failed', async () => {
	for (const [body, text] of [
		['"text"', 'but its reply was unexpected'],
		['{"deleted":', "but its reply couldn't be read"],
		['<html>', "but its reply couldn't be read"],
	] as const) {
		mock().mockResolvedValueOnce(new Response(body));
		const { message } = await refusal('folders.delete', { id: 5 });
		expect(message).toContain('Toodledo answered folders.delete');
		expect(message).toContain('Check the outcome before retrying');
		expect(message).toContain(text);
	}
});
it('says who sees a new record', () => {
	for (const id of [
		'folders.create',
		'contexts.create',
		'goals.create',
	] as const)
		expect(endpointMeta[id].description).toContain('Set private to hide it');
});
it('does not call an empty answer a success', async () => {
	mock().mockResolvedValueOnce(Response.json([]));
	await expect(
		call('tasks.create', { tasks: [{ title: 'My Task' }] }),
	).rejects.toThrow('Check the outcome before retrying');
});
it('refuses a malformed token, an unknown field and more than 50 records', async () => {
	const spy = mock();
	for (const bad of ['bad key', 'bad\nkey', 'clé', '']) {
		const error = await refusal('folders.list', {}, { key: bad });
		if (bad) expect(String(error)).not.toContain(bad);
	}
	await expect(call('folders.list', { nope: 1 })).rejects.toThrow('Invalid');
	await expect(
		call('tasks.delete', { tasks: Array.from({ length: 51 }, (_, i) => i) }),
	).rejects.toThrow('input at tasks');
	await expect(
		call('folders.update', { id: 1, private: false }),
	).rejects.toThrow('Invalid Toodledo folders.update input');
	await expect(
		call('outlines.update', {
			outlines: [{ id: 'a', version: 1, outline: { children: [] } }],
		}),
	).rejects.toThrow('Invalid Toodledo outlines.update input');
	expect(spy).not.toHaveBeenCalled();
	expect(byId['outlines.replaceNodes']?.riskLevel).toBe('destructive');
});

it('keeps the error of each record when all are refused', async () => {
	mock().mockResolvedValueOnce(
		Response.json([
			{ errorCode: 605, errorDesc: 'private', ref: '9' },
			{ errorCode: 612, errorDesc: 'private', ref: '10' },
		]),
	);
	const error = await refusal('tasks.update', {
		tasks: [{ id: 9 }, { id: 10 }],
	});
	expect(error.body).toEqual({
		failed: [
			{ index: 0, code: 605, reason: 'Invalid task', ref: '9' },
			{ index: 1, code: 612, reason: 'Invalid parent id', ref: '10' },
		],
	});
	expect(error.message).toContain('Record 0: Invalid task (605)');
	expect(error.message).toContain('Record 1: Invalid parent id (612)');
});
it('finds a refusal inside a list', async () => {
	mock().mockResolvedValueOnce(Response.json([{ errorCode: 205 }]));
	expect(await refusal('folders.update', { id: 1, name: 'A' })).toMatchObject({
		status: 400,
	});
});
it('refuses dates that do not exist', async () => {
	const spy = mock();
	for (const duedate of ['2026-02-30', '2026-13-01', '2026-00-10'])
		await expect(
			call('tasks.create', { tasks: [{ title: 'x', duedate }] }),
		).rejects.toThrow('input at tasks.0.duedate');
	expect(spy).not.toHaveBeenCalled();
	spy.mockResolvedValueOnce(Response.json([{ id: 1, title: 'x' }]));
	await call('tasks.create', {
		tasks: [{ title: 'x', duedate: '2028-02-29' }],
	});
});
