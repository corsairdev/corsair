import { createCorsair } from 'corsair/core';
import {
	dropleadsEndpointMeta,
	dropleadsEndpointsNested,
} from './endpoints/catalog';
import type { DropleadsContext } from './index';
import { dropleads } from './index';
import recipes from './wire-fixtures.json';

const key = 'mock-dropleads-key';
const client = createCorsair({ plugins: [dropleads({ key })] });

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
	let candidate: unknown = dropleadsEndpointsNested;
	for (const part of id.split('.'))
		candidate = (candidate as Record<string, unknown>)[part];
	return candidate as (
		ctx: DropleadsContext,
		args: unknown,
	) => Promise<unknown>;
}

it.each(recipes)(
	'$id sends the documented method, host, route, and body',
	async ({ id, host, path, method, args, responses }) => {
		for (const example of responses) {
			const fetcher = jest
				.spyOn(globalThis, 'fetch')
				.mockClear()
				.mockResolvedValueOnce(json(example));
			await expect(
				endpoint(id)({ key } as DropleadsContext, args),
			).resolves.toEqual(example);
			expect(fetcher).toHaveBeenCalledTimes(1);
			const [url, request] = fetcher.mock.calls[0] ?? [];
			expect(String(url)).toBe(host + path);
			expect(request?.method).toBe(method);
			expect(request?.redirect).toBe('manual');
			expect(new Headers(request?.headers).get('x-api-key')).toBe(key);
			if (method === 'POST') {
				expect(new Headers(request?.headers).get('content-type')).toBe(
					'application/json',
				);
				expect(JSON.parse(String(request?.body))).toEqual(args);
			} else expect(request?.body).toBeUndefined();
		}
	},
);

it.each(['', '---'])(
	'preserves provider validation guidance for an invalid email value',
	async (email) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				json({ message: 'Provide a valid email address' }, 400),
			);
		await expect(client.dropleads.api.emails.verify({ email })).rejects.toThrow(
			'Provide a valid email address',
		);
	},
);

it.each(['792101', '!!+-'])(
	'masks an API key in success and error responses',
	async (secret) => {
		const corsair = createCorsair({
			plugins: [dropleads({ key: ` ${secret}\t` })],
		});
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				json({
					success: true,
					credits: {},
					echo: /^\d+$/.test(secret) ? Number(secret) : secret,
					id: 79210145,
				}),
			)
			.mockResolvedValueOnce(
				json({ message: `Invalid key ${secret} for team@example.com` }, 401),
			);
		await expect(
			corsair.dropleads.api.credits.getBalance({}),
		).resolves.toMatchObject({ echo: '[REDACTED]', id: 79210145 });
		await expect(corsair.dropleads.api.credits.getBalance({})).rejects.toThrow(
			'Invalid key [REDACTED] for [REDACTED]',
		);
		expect(
			new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('x-api-key'),
		).toBe(secret);
	},
);

it('rejects a malformed API key with a fixed message before sending it', async () => {
	const corsair = createCorsair({
		plugins: [dropleads({ key: 'mock-secret\r\ninvalid' })],
	});
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(
		corsair.dropleads.api.credits.getBalance({}),
	).rejects.toMatchObject({
		message: 'DropLeads API key contains invalid header characters',
	});
	expect(fetcher).not.toHaveBeenCalled();
});

it('masks short customer data in the provider error', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json({ message: 'No matches for Li' }, 400));
	await expect(
		client.dropleads.api.people.search({ filters: { keywords: ['Li'] } }),
	).rejects.toThrow('No matches for [REDACTED]');
});

it('retries credit-free reads and leaves paid rate limits to callers', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			json({ message: 'Rate limit' }, 429, { 'retry-after': '0' }),
		)
		.mockResolvedValueOnce(json({ success: true, credits: {} }))
		.mockResolvedValueOnce(
			json({ message: 'Rate limit' }, 429, { 'retry-after': '1' }),
		);
	await expect(
		client.dropleads.api.credits.getBalance({}),
	).resolves.toMatchObject({ success: true });
	await expect(
		client.dropleads.api.people.enrich({ id: 'lead_example' }),
	).rejects.toMatchObject({ status: 429, retryAfter: 1000 });
	expect(fetcher).toHaveBeenCalledTimes(3);
	expect(dropleadsEndpointMeta['companies.search'].riskLevel).toBe(
		'destructive',
	);
	expect(dropleadsEndpointMeta['people.estimateExportCost'].riskLevel).toBe(
		'read',
	);
});

it('prefers stored keys per tenant and confines the option to the default tenant', async () => {
	const builder = dropleads({ key }).keyBuilder as (
		ctx: unknown,
		source: 'endpoint',
	) => Promise<string>;
	await expect(
		builder(
			{ keys: { get_api_key: async () => 'stored-default' } },
			'endpoint',
		),
	).resolves.toBe('stored-default');
	await expect(
		builder(
			{
				tenantId: 'secondary',
				keys: { get_api_key: async () => 'stored-secondary' },
			},
			'endpoint',
		),
	).resolves.toBe('stored-secondary');
	await expect(builder({ tenantId: 'secondary' }, 'endpoint')).rejects.toThrow(
		/api_key/,
	);
	await expect(builder({ tenantId: 'default' }, 'endpoint')).resolves.toBe(key);
});
