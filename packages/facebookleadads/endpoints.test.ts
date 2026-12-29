// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import {
	facebookleadads,
	facebookleadadsEndpointSchemas as schemas,
} from './index';

const plugin = facebookleadads({ key: 'fixture' });
const api = createCorsair({ plugins: [plugin] }).facebookleadads.api;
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
async function invoke(id: Id, args: unknown): Promise<unknown> {
	if (id === 'pages.list' || id === 'permissions.list') {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'facebookleadads');
			const app = createCorsair({
				plugins: [facebookleadads({ authType: 'oauth_2' })],
				database: db,
				kek: Buffer.alloc(32, 2).toString('base64'),
			});
			await app.facebookleadads.keys.issue_new_dek();
			await app.facebookleadads.keys.set_access_token('fixture');
			// Both discovery operations accept the same optional page limit.
			// The fixture intentionally includes invalid input, so the bound endpoint must validate it.
			const input = args as { limit?: number };
			return await (id === 'pages.list'
				? app.facebookleadads.api.pages.list(input)
				: app.facebookleadads.api.permissions.list(input));
		} finally {
			cleanup();
		}
	}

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
		'https://graph.facebook.com/v27.0/' + expected.path,
	);
	expect(Object.fromEntries(request.searchParams)).toEqual(expected.query);
	expect(init).toMatchObject({
		method: expected.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Bearer fixture',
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
it('requests standard fields with Messenger eligibility, filters the current page and keeps safe cursors', async () => {
	const eligible = {
		id: '10',
		name: 'Newsletter',
		status: 'ACTIVE',
		created_time: '2026-01-01T00:00:00Z',
		leads_count: 2,
		is_eligible_for_in_thread_forms: true,
	};
	const cursors = { before: 'first', after: 'last' };
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: [
				{ ...eligible, access_token: 'omitted' },
				{ id: '11', is_eligible_for_in_thread_forms: false },
				{ id: '12', is_eligible_for_in_thread_forms: null },
				{ id: '13', name: 'Unknown' },
			],
			paging: {
				cursors,
				next: 'https://graph.facebook.com/?access_token=omitted',
			},
		}),
	);
	const page = await api.forms.list({
		pageId: '15',
		eligibleForMessenger: true,
		after: 'start',
		limit: 4,
	});
	expect(page).toEqual({ data: [eligible], paging: { cursors } });
	expect(fetch).toHaveBeenCalledTimes(1);
	const url = new URL(String(fetch.mock.calls[0]?.[0]));
	expect(Object.fromEntries(url.searchParams)).toEqual({
		after: 'start',
		limit: '4',
		fields:
			'id,name,status,created_time,leads_count,is_eligible_for_in_thread_forms',
	});
});
it('retains the ID-only eligible results documented by Meta and leaves unfiltered pages unchanged', async () => {
	const ids = [{ id: '10' }, { id: '11' }];
	const forms = [
		{ id: '10', name: 'General', is_eligible_for_in_thread_forms: false },
	];
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: ids }))
		.mockResolvedValueOnce(Response.json({ data: forms }));
	await expect(
		api.forms.list({ pageId: '15', eligibleForMessenger: true }),
	).resolves.toEqual({ data: ids });
	await expect(
		api.forms.list({ pageId: '15', eligibleForMessenger: false }),
	).resolves.toEqual({ data: forms });
	const url = new URL(String(fetch.mock.calls[1]?.[0]));
	expect(url.searchParams.get('fields')).toBe(
		'id,name,status,created_time,leads_count',
	);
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
