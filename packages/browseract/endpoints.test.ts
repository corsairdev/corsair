import type { KeyBuilderContext } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { scrubErrorText, scrubOutput } from './client';
import type { BrowserActPluginOptions, browseractAuthConfig } from './index';
import { browseract, browseractEndpointSchemas } from './index';

type Fixture = {
	id: string;
	args: Record<string, unknown>;
	method: string;
	path: string;
	status: number;
	body?: unknown; // Provider request bodies have different shapes for each fixture.
	response?: unknown; // Fixture payloads model the provider wire response.
	expected?: unknown; // Optional sanitized form if the response contains credential-shaped fields.
};
const cases = require('./wire-cases.json') as readonly Fixture[];

const key = 'mock-credential';
const origin = 'https://api.browseract.com';
function api(credential = key) {
	return createCorsair({ plugins: [browseract({ key: credential })] })
		.browseract.api;
}

// Entries are generated from independent wire fixtures and looked up by their
// documented operation IDs. Each public operation validates its own arguments.
type FixtureOperation = (args: Record<string, unknown>) => Promise<unknown>;
function invoke(id: string, args: Record<string, unknown>, credential = key) {
	const client = api(credential) as unknown as Record<
		string,
		Record<string, FixtureOperation>
	>;
	const [group, action] = id.split('.');
	const operation = group && action ? client[group]?.[action] : undefined;
	if (!operation) throw new Error('Missing fixture operation');
	return operation(args);
}

describe('BrowserAct HTTP API', () => {
	it('covers every registered operation with a wire fixture', () => {
		expect(cases.map((item) => item.id).sort()).toEqual(
			Object.keys(browseractEndpointSchemas).sort(),
		);
	});

	it.each(cases)(
		'$id sends the documented request and retains the response',
		async (fixture) => {
			const { id, args, method, path, body, response, status, expected } =
				fixture;
			const reply =
				response === undefined
					? new Response(null, { status })
					: Response.json(response, { status });
			const fetcher = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(reply);
			await expect(invoke(id, args)).resolves.toEqual(
				expected ?? response ?? { ok: true, status },
			);
			expect(fetcher).toHaveBeenCalledTimes(1);
			const [url, options] = fetcher.mock.calls[0] ?? [];
			expect(String(url)).toBe(origin + path);
			expect(options).toMatchObject({
				method,
				redirect: 'error',
				credentials: 'omit',
			});
			expect(new Headers(options?.headers).get('Authorization')).toBe(
				'Bearer ' + key,
			);
			expect(
				options?.body === undefined
					? undefined
					: JSON.parse(String(options.body)),
			).toEqual(body);
		},
	);

	it.each([
		['default', '', key],
		['default', 'saved-credential', 'saved-credential'],
		['named', 'named-credential', 'named-credential'],
	])(
		'uses the correct key for %s with stored value %s',
		async (tenantId, storedKey, expected) => {
			const plugin = browseract({ key });
			type Context = KeyBuilderContext<
				BrowserActPluginOptions,
				typeof browseractAuthConfig
			>;
			const build = plugin.keyBuilder as
				| ((ctx: Context, source: 'endpoint') => Promise<string>)
				| undefined;
			// Model the minimal stored key interface and tenant supplied by the runtime.
			const ctx = {
				tenantId,
				keys: { get_api_key: async () => storedKey },
			} as unknown as Context;
			await expect(build?.(ctx, 'endpoint')).resolves.toBe(expected);
		},
	);

	it('does not fall back to the default key for a named tenant', async () => {
		const plugin = browseract({ key });
		type Context = KeyBuilderContext<
			BrowserActPluginOptions,
			typeof browseractAuthConfig
		>;
		const build = plugin.keyBuilder as
			| ((ctx: Context, source: 'endpoint') => Promise<string>)
			| undefined;
		// The key manager exists but the selected account has no stored key.
		const ctx = {
			tenantId: 'named',
			keys: { get_api_key: async () => '' },
		} as unknown as Context;
		await expect(build?.(ctx, 'endpoint')).rejects.toThrow();
	});

	it('bounds oversized error text and masks numeric and punctuation credentials', () => {
		expect(scrubErrorText('A'.repeat(80_000), [])).toBe('[REDACTED]');
		expect(
			scrubErrorText('Rejected 120304 and !!!', [
				{ value: '120304', secret: true },
				{ value: '!!!', secret: true },
			]),
		).toBe('Rejected [REDACTED] and [REDACTED]');
		expect(scrubOutput({ echoed: 120304, id: 120305 }, ['120304'])).toEqual({
			echoed: '[REDACTED]',
			id: 120305,
		});
	});

	it('retains the provider status while masking the credential and ignoring blank echoes', async () => {
		const first = cases[0];
		if (!first) throw new Error('Missing fixture');
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ message: 'Key !!! rejected' }, { status: 401 }),
			);
		await expect(invoke(first.id, first.args, '!!!')).rejects.toThrow(
			'Key [REDACTED] rejected',
		);
		expect(fetcher).toHaveBeenCalledTimes(1);
	});

	it('accepts a successful empty response', async () => {
		const first = cases[0];
		if (!first) throw new Error('Missing fixture');
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await expect(invoke(first.id, first.args)).resolves.toEqual({
			ok: true,
			status: 204,
		});
	});

	it('returns public file links and download metadata without bearer URLs', async () => {
		const publicLink = 'https://files.example.test/public.csv?format=csv';
		const download = {
			guid: 'file-1',
			fileName: 'report.csv',
			status: 'uploaded',
		};
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				id: 'task-1',
				status: 'finished',
				output: {
					files: [
						publicLink,
						'https://files.example.test/private.csv?X-Amz-Signature=mock-signature',
						'https://files.example.test/hidden.csv?%74oken=mock-token',
						'https://account:mock-password@files.example.test/private.csv',
						'not-a-link',
					],
				},
				downloadFiles: [
					{
						...download,
						downloadUrl: 'https://files.example.test/private.csv',
					},
				],
			}),
		);
		await expect(invoke('tasks.get', { task_id: 'task-1' })).resolves.toEqual({
			id: 'task-1',
			status: 'finished',
			output: { files: [publicLink] },
			downloadFiles: [download],
		});
		expect(fetcher).toHaveBeenCalledTimes(1);
	});
});
