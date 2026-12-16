import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { GRAPH_URL, scrubErrorText, scrubOutput } from './client';
import { matterport, matterportEndpointSchemas } from './index';

const key = 'mock-matterport-token';
const apiSecret = 'mock-matterport-secret';
const token = Buffer.from(`${key}:${apiSecret}`).toString('base64');
const plugin = matterport({ key, apiSecret });
const { db, cleanup } = createTestDatabase();
const client = createCorsair({
	plugins: [plugin],
	database: db,
	kek: Buffer.alloc(32, 7).toString('base64'),
});
const api = client.matterport.api;
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'matterport');
	await client.matterport.keys.issue_new_dek();
	await client.matterport.keys.set_api_key(key);
	await client.matterport.keys.set_api_secret(apiSecret);
});
afterAll(cleanup);

type Case = {
	id: string;
	args: Record<string, unknown>;
	variables: object | null;
	query: string;
	body: object;
	result: unknown;
};
const cases = require('./wire-cases.json') as Case[];
type Endpoint = (args: Record<string, unknown>) => Promise<unknown>;

function invoke(test: Case) {
	const [group, name] = test.id.split('.');
	const tree = api as unknown as Record<string, Record<string, Endpoint>>;
	const endpoint = group && name ? tree[group]?.[name] : undefined;
	if (!endpoint) throw new Error('Missing fixture endpoint');
	return endpoint(test.args);
}

describe('Matterport GraphQL', () => {
	it('covers all registered operations', () => {
		expect(cases.map(({ id }) => id).sort()).toEqual(
			Object.keys(matterportEndpointSchemas).sort(),
		);
	});
	it.each(cases)(
		'$id has the documented selection set and variables',
		async (test) => {
			const fetcher = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json(test.body));
			await expect(invoke(test)).resolves.toEqual(test.result);
			const [url, sent] = fetcher.mock.lastCall ?? [];
			expect(url).toBe(GRAPH_URL);
			expect(sent).toMatchObject({
				method: 'POST',
				redirect: 'error',
				credentials: 'omit',
			});
			expect(new Headers(sent?.headers).get('Authorization')).toBe(
				'Basic ' + token,
			);
			const payload = JSON.parse(String(sent?.body));
			expect(payload.query).toBe(test.query);
			if (test.variables) expect(payload.variables).toEqual(test.variables);
			if (test.id === 'callbacks.create') {
				expect(payload.variables.input).toMatchObject({
					version: 2,
					callback: { scheme: 'https', credType: 'basic' },
				});
			}
		},
	);
	it('never sends factory credentials for an explicit selection without storage', async () => {
		const provider = matterport({
			key,
			apiSecret,
			callbackUser: 'user',
			callbackSecret: 'pass',
		});
		const build = jest.spyOn(provider, 'keyBuilder');
		const selected = createCorsair({
			plugins: [provider],
			multiTenancy: true,
			multiAccount: true,
		}).withTenant('default', {
			accounts: { matterport: 'other' },
			connectLinks: false,
		}).matterport;
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json({ data: { models: { totalResults: 0, results: [] } } }),
			);
		await expect(selected.api.models.list({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(fetcher).not.toHaveBeenCalled();
		const context = build.mock.calls[0]?.[0];
		if (!context) throw new Error('Missing account context');
		await expect(provider.keyBuilder!(context, 'webhook')).resolves.toBe('');
		const standalone = createCorsair({ plugins: [provider] }).matterport.api;
		if (Object.hasOwn(context, 'hasExplicitAccount')) {
			await standalone.models.list({});
			expect(
				new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
			).toBe('Basic ' + token);
		} else {
			await expect(standalone.models.list({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(fetcher).not.toHaveBeenCalled();
		}
	});
	it('never completes partial saved pairs from factory defaults', async () => {
		const build = matterport({
			key,
			apiSecret,
			callbackUser: 'user',
			callbackSecret: 'pass',
		}).keyBuilder;
		if (!build) throw new Error('Missing key builder');
		const partial = {
			tenantId: 'default',
			hasExplicitAccount: false,
			keys: {
				get_api_key: async () => 'saved',
				get_callback_secret: async () => 'saved',
			},
		} as unknown as Parameters<typeof build>[0];
		await expect(build(partial, 'endpoint')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		await expect(build(partial, 'webhook')).resolves.toBe('');
	});
	it('takes the stored credential pair first and isolates named tenants', async () => {
		const build = plugin.keyBuilder;
		if (!build) throw new Error('Missing key builder');
		type Context = Parameters<typeof build>[0];
		const empty = {
			hasExplicitAccount: false,
			tenantId: 'default',
			keys: { get_api_key: async () => '', get_api_secret: async () => '' },
		};
		await expect(build(empty as unknown as Context, 'endpoint')).resolves.toBe(
			`${key}\n${apiSecret}`,
		);
		const stored = {
			...empty,
			keys: {
				get_api_key: async () => 'saved-id',
				get_api_secret: async () => 'saved-secret',
			},
		};
		await expect(build(stored as unknown as Context, 'endpoint')).resolves.toBe(
			'saved-id\nsaved-secret',
		);
		await expect(
			build({ ...empty, tenantId: 'named' } as unknown as Context, 'endpoint'),
		).rejects.toThrow();
	});
	it('uses the previous nextOffset and distinguishes empty HTTP reads', async () => {
		const data = { totalResults: 0, results: [] };
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ data: { models: data } }))
			.mockResolvedValueOnce(new Response(null));
		await expect(
			api.models.list({ offset: 'opaque-next-page' }),
		).resolves.toEqual(data);
		expect(
			JSON.parse(String(fetcher.mock.lastCall?.[1]?.body)).variables,
		).toEqual({ offset: 'opaque-next-page' });
		await expect(api.models.list({})).rejects.toThrow('empty response body');
	});
	it('reports GraphQL errors even when the transport returns HTTP 200', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				errors: [
					{
						message: `Invalid ${key} ${apiSecret} ${token} account@example.com`,
						extensions: { code: 'request.invalid' },
					},
				],
			}),
		);
		await expect(api.models.list({})).rejects.toThrow(
			'Matterport GraphQL (request.invalid): Invalid [REDACTED] [REDACTED] [REDACTED] [REDACTED]',
		);
	});
	it('keeps accepted partial writes with the HTTP status and masked result', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				data: { patchModel: { id: 'mock-model', secret: 'do-not-return' } },
				errors: [{ message: 'One field was unavailable' }],
			}),
		);
		await expect(
			api.models.update({ id: 'mock-model', patch: { name: 'New title' } }),
		).resolves.toEqual({
			ok: true,
			status: 200,
			responseVerified: false,
			response: { id: 'mock-model' },
		});
	});
	it('acknowledges a malformed callback response without returning provider fields', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				data: {
					addModelEventWebhookCallback: { diagnostic: 'mock-callback-secret' },
				},
			}),
		);
		await expect(
			api.callbacks.create({
				input: {
					eventTypes: ['processed'],
					callback: {
						host: 'example.com',
						credKey: 'mock-user',
						credSecret: 'mock-callback-secret',
					},
				},
			}),
		).resolves.toEqual({ ok: true, status: 200, responseVerified: false });
	});
	it('rejects folder requests exceeding the documented limits before fetching', async () => {
		const fetcher = jest.spyOn(globalThis, 'fetch');
		await expect(
			api.folders.listModels({ id: 'test', pageSize: 101 }),
		).rejects.toThrow('pageSize');
		await expect(
			api.folders.moveItems({
				destinationFolderId: 'test',
				modelIds: Array.from({ length: 25 }, (_, i) => `model-${i}`),
				folderIds: ['folder-1'],
			}),
		).rejects.toThrow('at most 25');
		expect(fetcher).not.toHaveBeenCalled();
	});
	it('bounds provider text and masks credential strings without changing numeric results', () => {
		expect(scrubErrorText('A'.repeat(80_000), [])).toBe('[REDACTED]');
		expect(scrubErrorText('Ordinary GraphQL error', [])).toBe(
			'Ordinary GraphQL error',
		);
		expect(
			scrubOutput({ numeric: 123456, echoed: '123456' }, ['123456']),
		).toEqual({ numeric: 123456, echoed: '[REDACTED]' });
	});
});
