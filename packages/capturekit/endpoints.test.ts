import type { KeyBuilderContext } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { scrubErrorText, scrubOutput } from './client';
import type { CaptureKitPluginOptions, capturekitAuthConfig } from './index';
import { capturekit, capturekitEndpointSchemas } from './index';

type Fixture = {
	id: string;
	args: Record<string, unknown>;
	method: string;
	path: string;
	status: number;
	headers?: Record<string, string>;
	raw?: string;
	body?: unknown; // Provider request bodies have different shapes for each fixture.
	response?: unknown; // Fixture payloads model the provider wire response.
	expected?: unknown; // Optional sanitized form if the response contains credential-shaped fields.
};
const cases = require('./wire-cases.json') as readonly Fixture[];

const key = 'mock-credential';
const origin = 'https://api.capturekit.dev';
function api(credential = key) {
	return createCorsair({ plugins: [capturekit({ key: credential })] })
		.capturekit.api;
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

describe('CaptureKit HTTP API', () => {
	it('covers every registered operation with a wire fixture', () => {
		expect(cases.map((item) => item.id).sort()).toEqual(
			Object.keys(capturekitEndpointSchemas).sort(),
		);
	});

	it.each(cases)(
		'$id sends the documented request and retains the response',
		async (fixture) => {
			const { id, args, method, path, body, response, status, expected } =
				fixture;
			const reply =
				fixture.raw !== undefined
					? new Response(new Uint8Array(Buffer.from(fixture.raw, 'base64')), {
							status,
							headers: fixture.headers,
						})
					: response === undefined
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
			expect(new Headers(options?.headers).get('x-api-key')).toBe(key);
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
			const plugin = capturekit({ key });
			type Context = KeyBuilderContext<
				CaptureKitPluginOptions,
				typeof capturekitAuthConfig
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
		const plugin = capturekit({ key });
		type Context = KeyBuilderContext<
			CaptureKitPluginOptions,
			typeof capturekitAuthConfig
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
});

it('surfaces a monthly quota error without replaying a billed capture', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error: 'Rate limit exceeded for the API key: quota monthly' },
				{ status: 429, headers: { 'Retry-After': '3600' } },
			),
		);
	await expect(
		api().pages.capture({ url: 'https://example.com/' }),
	).rejects.toMatchObject({ status: 429, retryAfter: 3_600_000 });
	expect(fetcher).toHaveBeenCalledTimes(1);
});

it('retains the asynchronous capture handle for polling', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ job_id: 'capture-job' }, { status: 202 }),
		);
	await expect(
		api().pages.capture({ url: 'https://example.com/', is_async: true }),
	).resolves.toEqual({ job_id: 'capture-job' });
	expect(String(fetcher.mock.calls[0]?.[0])).toBe(
		'https://api.capturekit.dev/v1/capture?url=https%3A%2F%2Fexample.com%2F&is_async=true',
	);
});

it('retains the documented quota summary without the API key value', async () => {
	const apiKeyInfo = {
		alias: 'development',
		active: true,
		quotas: { total: null, daily: 10, weekly: 50, monthly: 100 },
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			remaining: 100,
			total_used: 0,
			api_key: { ...apiKeyInfo, key, password: 'mock-private-value' },
		}),
	);
	await expect(api().account.getUsage({})).resolves.toEqual({
		remaining: 100,
		total_used: 0,
		api_key: apiKeyInfo,
	});
});

it('returns requested analysis contact fields and keeps credentials out of result data', async () => {
	const email = 'contact@example.test';
	const resource = 'https://www.example.test/item?key=article';
	const data = {
		email,
		emails: [email],
		resource,
		x_api_key: key,
		credential_echo: key,
	};
	const expected = {
		email,
		emails: [email],
		resource,
		credential_echo: '[REDACTED]',
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ success: true, data, email: 'operator@example.test' }),
		)
		.mockResolvedValueOnce(
			Response.json({
				id: 'job-1',
				status: 'CompletedJob',
				args: { url: resource },
				result: { data },
			}),
		);
	await expect(
		api().pages.analyze({
			url: resource,
			custom_response: { email: 'Public contact email' },
		}),
	).resolves.toEqual({ success: true, data: expected });
	await expect(api().jobs.get({ id: 'job-1' })).resolves.toEqual({
		id: 'job-1',
		status: 'CompletedJob',
		result: { data: expected },
	});
});

it('returns a documented terminal job status', async () => {
	const job = { id: 'job-1', status: 'Error', success: false };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(job));
	await expect(api().jobs.get({ id: 'job-1' })).resolves.toEqual(job);
});

it('fails a metered content read when the body is malformed', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('invalid JSON', { status: 200 }));
	await expect(
		api().pages.getContent({ url: 'https://example.com/' }),
	).rejects.toThrow(/cannot|could not|schema/i);
});
