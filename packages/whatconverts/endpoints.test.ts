// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { whatconvertsEndpointSchemas as schemas, whatconverts } from './index';

const plugin = whatconverts({ key: 'fixture', secret: 'sample' });
const api = createCorsair({ plugins: [plugin] }).whatconverts.api;
type Id = keyof typeof schemas;
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<Id, { args: unknown }>;
};
const replies = require('./response-examples.json') as Record<Id, unknown>;
const wire = require('./wire-cases.json') as Record<
	Id,
	{
		path: string;
		method: string;
		query: Record<string, string>;
		body?: unknown;
	}
>;
const ids = Object.keys(schemas) as Id[];
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function invoke(id: Id, args: unknown): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
it('covers every operation with a documented invocation and fixture', () => {
	for (const set of [wire, replies, docs.apiExamples, plugin.endpointMeta])
		expect(Object.keys(set ?? {}).sort()).toEqual([...ids].sort());
});
it.each(ids)('validates and runs %s through createCorsair', async (id) => {
	const args = docs.apiExamples[id].args;
	const schema = schemas[id];
	const fixture = replies[id];
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			fixture === null
				? new Response(null, { status: 204 })
				: Response.json(fixture),
		);
	const expected = wire[id];
	expect(schema.input.safeParse(args).success).toBe(true);
	const result = await invoke(id, args);
	expect(result).toEqual(schema.output.parse(fixture ?? { status: 204 }));
	expect(mock).toHaveBeenCalledTimes(1);
	const [url, init] = mock.mock.calls[0]!;
	const request = new URL(String(url));
	expect(request.origin + request.pathname).toBe(
		'https://app.whatconverts.com/api/v1/' + expected.path,
	);
	expect(Object.fromEntries(request.searchParams)).toEqual(expected.query);
	expect(init).toMatchObject({
		method: expected.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Basic ' + Buffer.from('fixture:sample').toString('base64'),
	);
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		expected.body,
	);
	if (expected.method === 'DELETE')
		expect(plugin.endpointMeta?.[id]?.riskLevel).toBe('destructive');
	expect(schema.output.safeParse({ error: 'invalid' }).success).toBe(false);
	await expect(invoke(id, { unexpected: 'private' })).rejects.toThrow(
		/Invalid .* request/,
	);
	expect(mock).toHaveBeenCalledTimes(1);
});
const change = ids.find((id) => wire[id].method === 'POST')!;
it.each([302, 401, 403, 429, 500, 503])(
	'preserves status %i and Retry-After, removes echoed data and never repeats a write',
	async (status) => {
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('sensitive', {
				status,
				statusText: 'sensitive',
				headers: {
					'Retry-After': '3',
					Location: 'https://example.com/sensitive',
				},
			}),
		);
		const error: unknown = await invoke(
			change,
			docs.apiExamples[change].args,
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 3000 });
		expect(JSON.stringify(error) + String(error)).not.toMatch(
			/sensitive|fixture|example\.com/,
		);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);
it('rejects malformed success, transport errors and invalid JSON without leaking the body or retrying', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ error: 'sensitive' }))
		.mockRejectedValueOnce(new Error('sensitive'))
		.mockResolvedValueOnce(new Response('sensitive'));
	for (let i = 1; i <= 3; i++) {
		await expect(invoke(change, docs.apiExamples[change].args)).rejects.toThrow(
			/^Invalid .* response\. Check the account before resubmitting a change\.$/,
		);
		expect(fetcher).toHaveBeenCalledTimes(i);
	}
});

it('retains per-account notification preferences separately from new account defaults', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(replies['users.get']));
	const result = await api.users.get({ user_id: 5411295 });
	if (!('users' in result))
		throw new Error('Expected a paginated user response');
	expect(result.users[0]?.accounts?.[0]).toEqual({
		account_id: 83490437,
		account_name: 'WhatConverts',
		notifications: {
			reports: true,
			phone_calls: false,
			transactions: false,
			events: false,
			chats: false,
			emails: false,
			other: false,
			text_messages: false,
		},
	});
});
