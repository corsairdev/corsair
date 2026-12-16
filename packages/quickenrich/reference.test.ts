import { createCorsair } from 'corsair/core';
import {
	quickenrichEndpointMeta,
	quickenrichEndpointsNested,
} from './endpoints/catalog';
import type { QuickenrichContext } from './index';
import { quickenrich } from './index';
import recipes from './wire-fixtures.json';

const key = 'mock-quickenrich-key';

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
	let candidate: unknown = quickenrichEndpointsNested;
	for (const part of id.split('.'))
		candidate = (candidate as Record<string, unknown>)[part];
	return candidate as (
		ctx: QuickenrichContext,
		args: unknown,
	) => Promise<unknown>;
}

it.each(recipes)(
	'$id sends the documented request and returns vendor results',
	async ({ id, path, method, args, body, query, responses, risk }) => {
		for (const example of responses) {
			const fetcher = jest
				.spyOn(globalThis, 'fetch')
				.mockClear()
				.mockResolvedValueOnce(
					json(example, id === 'employees.startBulkVerification' ? 202 : 200),
				);
			await expect(
				endpoint(id)({ key } as QuickenrichContext, args),
			).resolves.toEqual(example);
			expect(fetcher).toHaveBeenCalledTimes(1);
			const [input, request] = fetcher.mock.calls[0] ?? [];
			const url = new URL(String(input));
			expect(url.origin).toBe('https://app.quickenrich.io');
			expect(url.pathname).toBe(path);
			expect(Object.fromEntries(url.searchParams)).toEqual(
				Object.fromEntries(
					Object.entries(query).map(([k, v]) => [k, String(v)]),
				),
			);
			expect(request?.method).toBe(method);
			expect(request?.redirect).toBe('manual');
			expect(new Headers(request?.headers).get('authorization')).toBe(
				id.startsWith('lookups.') ? null : `Bearer ${key}`,
			);
			expect(request?.body ? JSON.parse(String(request.body)) : null).toEqual(
				body,
			);
			expect(
				quickenrichEndpointMeta[id as keyof typeof quickenrichEndpointMeta]
					.riskLevel,
			).toBe(risk);
		}
	},
);

it('supports unauthenticated lookups independently of API credentials', async () => {
	const client = createCorsair({ plugins: [quickenrich()] });
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			json({ success: true, message: 'OK', code: 200, data: ['US'] }),
		);
	await expect(
		client.quickenrich.api.lookups.countries({}),
	).resolves.toMatchObject({ data: ['US'] });
	await expect(
		client.quickenrich.api.contacts.search({
			country_code: { include: ['US'] },
		}),
	).rejects.toThrow(/api_key/);
	expect(fetcher).toHaveBeenCalledTimes(1);
});

it.each(['', '---'])(
	'keeps the input validation reason for an invalid reverse email lookup',
	async (email) => {
		const client = createCorsair({ plugins: [quickenrich({ key })] });
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			json(
				{
					success: false,
					message: 'Provide a valid email address',
					code: 422,
				},
				422,
			),
		);
		await expect(
			client.quickenrich.api.employees.reverseEmail({ email }),
		).rejects.toThrow('Provide a valid email address');
	},
);

it.each(['792101', '!!+-'])(
	'masks an API key in both success and error responses',
	async (secret) => {
		const client = createCorsair({ plugins: [quickenrich({ key: secret })] });
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				json({
					success: true,
					message: 'OK',
					code: 200,
					data: [],
					echo: /^\d+$/.test(secret) ? Number(secret) : secret,
				}),
			)
			.mockResolvedValueOnce(
				json(
					{ success: false, message: `Key ${secret} is invalid`, code: 401 },
					401,
				),
			);
		const args = { country_code: { include: ['US'] } };
		await expect(
			client.quickenrich.api.contacts.search(args),
		).resolves.toMatchObject({ echo: '[REDACTED]' });
		await expect(client.quickenrich.api.contacts.search(args)).rejects.toThrow(
			'Key [REDACTED] is invalid',
		);
	},
);

it('prefers stored keys and confines the option to the default tenant', async () => {
	const build = quickenrich({ key }).keyBuilder as (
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
	await expect(build({ tenantId: 'other' }, 'endpoint')).resolves.toBe('');
	await expect(build({ tenantId: 'default' }, 'endpoint')).resolves.toBe(key);
});

it('does not retry billable GET failures, while retrying a parameterized status read', async () => {
	const client = createCorsair({ plugins: [quickenrich({ key })] });
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			json({ success: false, code: 500, message: 'Synthetic failure' }, 500),
		)
		.mockResolvedValueOnce(
			json({ success: false, code: 500, message: 'Synthetic failure' }, 500),
		)
		.mockResolvedValueOnce(
			json({
				success: true,
				code: 200,
				message: 'OK',
				data: { status: 'pending' },
			}),
		);
	await expect(
		client.quickenrich.api.employees.reverseEmail({
			email: 'team@example.com',
		}),
	).rejects.toMatchObject({ status: 500 });
	expect(transport).toHaveBeenCalledTimes(1);
	await expect(
		client.quickenrich.api.employees.getBulkVerification({
			task_id: 'a1b2c3d4e5f6789012345678abcdef01',
			page: 1,
		}),
	).resolves.toMatchObject({ data: { status: 'pending' } });
	expect(transport).toHaveBeenCalledTimes(3);
});

it('masks short customer names in vendor diagnostics', async () => {
	const client = createCorsair({ plugins: [quickenrich({ key })] });
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		json(
			{
				message: 'No employee Al Li at example.com',
				success: false,
				code: 422,
			},
			422,
		),
	);
	await expect(
		client.quickenrich.api.contacts.reveal({
			first_name: 'Al',
			last_name: 'Li',
			company_url: 'example.com',
		}),
	).rejects.toThrow('No employee [REDACTED] [REDACTED] at [REDACTED]');
});

it('validates bulk verification fields on every response', async () => {
	const client = createCorsair({ plugins: [quickenrich({ key })] });
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json({ data: { status: 'completed', results: [] } }))
		.mockResolvedValueOnce(
			json({ data: { status: 'completed', results: 'invalid' } }),
		);
	const args = { task_id: 'a1b2c3d4e5f6789012345678abcdef01' };
	expect(
		(await client.quickenrich.api.employees.getBulkVerification(args)).data
			?.results,
	).toEqual([]);
	await expect(
		client.quickenrich.api.employees.getBulkVerification(args),
	).rejects.toThrow('response did not match');
});

it('keeps a key that cannot be sent as a header out of the error', async () => {
	const badKey = 'qe-live\nSECRET-TAIL-123';
	const client = createCorsair({ plugins: [quickenrich({ key: badKey })] });
	const fetcher = jest.spyOn(globalThis, 'fetch');
	const failure = client.quickenrich.api.companies
		.search({ company_url: 'example.com' })
		.catch((error: unknown) => error);
	const error = (await failure) as Error;
	expect(error).toBeInstanceOf(Error);
	expect(error.message).toContain('cannot be sent in a header');
	expect(String(error.stack)).not.toContain('SECRET-TAIL-123');
	expect(JSON.stringify(error)).not.toContain('SECRET-TAIL-123');
	expect(fetcher).not.toHaveBeenCalled();
});
