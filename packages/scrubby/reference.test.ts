import { createCorsair } from 'corsair/core';
import {
	scrubbyEndpointMeta,
	scrubbyEndpointsNested,
} from './endpoints/catalog';
import type { ScrubbyContext } from './index';
import { scrubby } from './index';
import recipes from './wire-fixtures.json';

const key = 'mock-scrubby-key';
const client = createCorsair({ plugins: [scrubby({ key })] });

function json(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json', ...headers },
	});
}

function endpoint(id: string) {
	let candidate: unknown = scrubbyEndpointsNested;
	for (const part of id.split('.'))
		candidate = (candidate as Record<string, unknown>)[part];
	return candidate as (ctx: ScrubbyContext, args: unknown) => Promise<unknown>;
}

it.each(recipes)(
	'$id uses the documented path and response shapes',
	async ({ id, path, args, responses, status, risk }) => {
		for (const example of responses) {
			const transport = jest
				.spyOn(globalThis, 'fetch')
				.mockClear()
				.mockResolvedValueOnce(json(example, status));
			await expect(
				endpoint(id)({ key } as ScrubbyContext, args),
			).resolves.toEqual(example);
			expect(transport).toHaveBeenCalledTimes(1);
			const [url, request] = transport.mock.calls[0] ?? [];
			expect(String(url)).toBe('https://api.scrubby.io' + path);
			expect(request?.method).toBe('POST');
			expect(request?.redirect).toBe('manual');
			expect(new Headers(request?.headers).get('x-api-key')).toBe(key);
			expect(JSON.parse(String(request?.body))).toEqual(args);
			expect(
				scrubbyEndpointMeta[id as keyof typeof scrubbyEndpointMeta].riskLevel,
			).toBe(risk);
		}
	},
);

it('returns submission quota details without retrying a charged operation', async () => {
	const limit = {
		code: 'verification_limit_reached',
		limit: 4,
		used: 4,
		remaining: 0,
		requested: 1,
		resets_at: '2026-12-13T00:00:00Z',
	};
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			json({ ...limit, message: 'Daily verification limit reached' }, 400),
		);
	await expect(
		client.scrubby.api.deepBatches.submit({ email: ['team@example.com'] }),
	).rejects.toMatchObject({
		status: 400,
		body: limit,
		message: expect.stringContaining('Daily verification limit reached'),
	});
	expect(transport).toHaveBeenCalledTimes(1);
});

it('exposes each deep verification result window on the public endpoint', async () => {
	const email = 'team@example.com';
	const windows = {
		results_24: { [email]: { result: 'Valid' } },
		results_48: { [email]: { result: 'Risky' } },
		results_72: { [email]: { result: 'Invalid' } },
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json({ status: 'completed', ...windows }));
	const result = await client.scrubby.api.deepBatches.getResults({
		identifier: 'batch_example',
	});
	expect(result.results_24?.[email]?.result).toBe('Valid');
	expect(result.results_48?.[email]?.result).toBe('Risky');
	expect(result.results_72?.[email]?.result).toBe('Invalid');
});

it('does not retry the billable single verification on a timeout', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			json({ message: 'Timed out after 100 seconds' }, 408),
		);
	const timeout = jest.spyOn(AbortSignal, 'timeout');
	await expect(
		client.scrubby.api.emails.validate({ email: 'team@example.com' }),
	).rejects.toMatchObject({ status: 408 });
	expect(timeout).toHaveBeenCalledWith(110_000);
	expect(transport).toHaveBeenCalledTimes(1);
});

it.each(['', '---'])(
	'preserves the reason for a rejected batch identifier',
	async (identifier) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				json({ message: 'Batch identifier was not found' }, 404),
			);
		await expect(
			client.scrubby.api.batches.getResults({ identifier }),
		).rejects.toThrow('Batch identifier was not found');
	},
);

it.each(['792101', '!!+-'])(
	'masks numeric and punctuation API key echoes',
	async (secret) => {
		const client = createCorsair({ plugins: [scrubby({ key: secret })] });
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				json({
					status: 'completed',
					echo: /^\d+$/.test(secret) ? Number(secret) : secret,
				}),
			)
			.mockResolvedValueOnce(
				json({ message: `Invalid key ${secret} for team@example.com` }, 401),
			);
		await expect(
			client.scrubby.api.batches.getResults({ identifier: 'batch_example' }),
		).resolves.toMatchObject({ echo: '[REDACTED]' });
		await expect(
			client.scrubby.api.batches.getResults({ identifier: 'batch_example' }),
		).rejects.toThrow('Invalid key [REDACTED] for [REDACTED]');
	},
);

it('uses the stored tenant key in preference to the default option', async () => {
	const build = scrubby({ key }).keyBuilder as (
		ctx: unknown,
		source: 'endpoint',
	) => Promise<string>;
	await expect(
		build({ keys: { get_api_key: async () => 'stored-default' } }, 'endpoint'),
	).resolves.toBe('stored-default');
	await expect(
		build(
			{ tenantId: 'other', keys: { get_api_key: async () => 'stored-other' } },
			'endpoint',
		),
	).resolves.toBe('stored-other');
	await expect(build({ tenantId: 'other' }, 'endpoint')).rejects.toThrow(
		/api_key/,
	);
	await expect(build({ tenantId: 'default' }, 'endpoint')).resolves.toBe(key);
});
