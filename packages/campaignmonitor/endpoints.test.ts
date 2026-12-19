import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	campaignmonitor,
	campaignmonitorEndpointSchemas as schemas,
} from './index';

const plugin = campaignmonitor({ key: 'fixture' });
const api = createCorsair({ plugins: [plugin] }).campaignmonitor.api;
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
function invoke(id: Id, args: unknown) {
	const [group, name] = id.split('.');
	if (!group || !name) throw new Error('Missing operation');
	const run = (
		api as unknown as Record<
			string,
			Record<string, (input: unknown) => Promise<unknown>>
		>
	)[group]?.[name];
	if (!run) throw new Error('Unbound operation');
	return run(args);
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
				? new Response(null, { status: 200 })
				: Response.json(fixture),
		);
	const expected = wire[id];
	expect(schema.input.safeParse(args).success).toBe(true);
	const result = await invoke(id, args);
	expect(result).toEqual(schema.output.parse(fixture ?? { status: 200 }));
	expect(mock).toHaveBeenCalledTimes(1);
	const [url, init] = mock.mock.calls[0]!;
	const request = new URL(String(url));
	expect(request.origin + request.pathname).toBe(
		'https://api.createsend.com/api/v3.3/' + expected.path,
	);
	expect(Object.fromEntries(request.searchParams)).toEqual(expected.query);
	expect(init).toMatchObject({
		method: expected.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Basic ' + Buffer.from('fixture:').toString('base64'),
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

it('returns both saved page settings on a list lookup', async () => {
	const settings = {
		UnsubscribePage: 'https://example.org/unsubscribed',
		ConfirmationSuccessPage: 'https://example.org/confirmed',
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ ListID: 'newsletter', ...settings }),
		);
	await expect(api.lists.get({ listId: 'newsletter' })).resolves.toMatchObject(
		settings,
	);
});
