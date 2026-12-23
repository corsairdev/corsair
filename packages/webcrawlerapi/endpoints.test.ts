import type { KeyBuilderContext } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { scrubErrorText, scrubOutput } from './client';
import type {
	WebCrawlerAPIPluginOptions,
	webcrawlerapiAuthConfig,
} from './index';
import { webcrawlerapi, webcrawlerapiEndpointSchemas } from './index';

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
const origin = 'https://api.webcrawlerapi.com';
function api(credential = key) {
	return createCorsair({ plugins: [webcrawlerapi({ key: credential })] })
		.webcrawlerapi.api;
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

describe('WebCrawlerAPI HTTP API', () => {
	it('covers every registered operation with a wire fixture', () => {
		expect(cases.map((item) => item.id).sort()).toEqual(
			Object.keys(webcrawlerapiEndpointSchemas).sort(),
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
			const plugin = webcrawlerapi({ key });
			type Context = KeyBuilderContext<
				WebCrawlerAPIPluginOptions,
				typeof webcrawlerapiAuthConfig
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
		const plugin = webcrawlerapi({ key });
		type Context = KeyBuilderContext<
			WebCrawlerAPIPluginOptions,
			typeof webcrawlerapiAuthConfig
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

it('preserves ordinary extracted links and redacts the actual API key', async () => {
	const content = {
		status: 'done',
		success: true,
		links: [
			'https://example.com/search?key=title',
			`https://example.com/search?key=${key}`,
		],
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(content));
	await expect(
		api().pages.scrape({ url: 'https://example.com' }),
	).resolves.toEqual({
		...content,
		links: [
			'https://example.com/search?key=title',
			'https://example.com/search?key=[REDACTED]',
		],
	});
});
