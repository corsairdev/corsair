import { createCorsair } from 'corsair/core';
import {
	livestormEndpointMeta,
	livestormEndpointsNested,
} from './endpoints/catalog';
import type { LivestormContext } from './index';
import { livestorm } from './index';
import records from './wire-fixtures.json';

const key = 'mock-livestorm-token';
const client = createCorsair({ plugins: [livestorm({ key })] });
const id = '030ed9d5-73d8-4dcb-a059-ece61da0ecd6';

function response(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return new Response(body == null ? null : JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/vnd.api+json', ...headers },
	});
}

function endpoint(id: string) {
	let action: unknown = livestormEndpointsNested;
	for (const part of id.split('.'))
		action = (action as Record<string, unknown>)[part];
	return action as (ctx: LivestormContext, args: unknown) => Promise<unknown>;
}

it.each(records)(
	'$id uses the documented request and response',
	async (record) => {
		for (const example of record.responses) {
			const transport = jest
				.spyOn(globalThis, 'fetch')
				.mockClear()
				.mockResolvedValueOnce(response(example, record.status));
			const result = await endpoint(record.id)(
				{ key } as LivestormContext,
				record.args,
			);
			expect(result).toBeDefined();
			const [url, init] = transport.mock.calls[0] ?? [];
			const parsed = new URL(String(url));
			expect(parsed.origin).toBe('https://api.livestorm.co');
			expect(parsed.pathname).toBe(record.route);
			expect(Object.fromEntries(parsed.searchParams)).toEqual(record.query);
			expect(init?.method).toBe(record.method);
			expect(init?.redirect).toBe('manual');
			const headers = new Headers(init?.headers);
			expect(headers.get('authorization')).toBe(key);
			expect(headers.get('accept')).toBe('application/vnd.api+json');
			if (record.body)
				expect(headers.get('content-type')).toBe('application/vnd.api+json');
			expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(
				record.body,
			);
			expect(
				livestormEndpointMeta[record.id as keyof typeof livestormEndpointMeta]
					.riskLevel,
			).toBe(record.risk);
		}
	},
);

it('joins JSON:API includes and encodes event path parameters independently', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ data: [] }))
		.mockResolvedValueOnce(response({ data: {} }));
	await client.livestorm.api.events.list({ include: ['sessions', 'tags'] });
	await client.livestorm.api.events.get({
		id: 'event/name',
		include: ['tags'],
	});
	expect(
		new URL(String(transport.mock.calls[0]?.[0])).searchParams.get('include'),
	).toBe('sessions,tags');
	expect(new URL(String(transport.mock.calls[1]?.[0])).pathname).toBe(
		'/v1/events/event%2Fname',
	);
});

it.each(['', '---'])(
	'keeps the JSON:API error reason for invalid event title %j',
	async (title) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			response(
				{
					errors: [{ detail: 'Provide an event title with words or numbers.' }],
				},
				422,
			),
		);
		await expect(
			client.livestorm.api.events.update({
				id,
				data: { type: 'events', attributes: { title } },
			}),
		).rejects.toThrow('Provide an event title with words or numbers.');
	},
);

it.each(['792101', '!!+-'])(
	'hides numeric and punctuation credential echoes',
	async (secret) => {
		const client = createCorsair({ plugins: [livestorm({ key: secret })] });
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				response({
					data: [],
					echo: /^\d+$/.test(secret) ? Number(secret) : secret,
				}),
			)
			.mockResolvedValueOnce(
				response(
					{ errors: [{ detail: `Bad token ${secret} for team@example.com` }] },
					401,
				),
			);
		await expect(client.livestorm.api.events.list({})).resolves.toMatchObject({
			echo: '[REDACTED]',
		});
		await expect(client.livestorm.api.events.list({})).rejects.toThrow(
			'Bad token [REDACTED] for [REDACTED]',
		);
	},
);

it('prefers stored API and webhook values, and limits option fallback to the default tenant', async () => {
	const build = livestorm({
		key,
		webhookOrganizationId: 'default-org',
		webhookSecret: 'default-signing',
	}).keyBuilder as (
		ctx: unknown,
		source: 'endpoint' | 'webhook',
	) => Promise<string>;
	const keys = {
		get_api_key: async () => 'stored-key',
		get_webhook_organization_id: async () => 'stored-org',
		get_webhook_signing_secret: async () => 'stored-signing',
	};
	for (const tenantId of ['default', 'other']) {
		await expect(build({ tenantId, keys }, 'endpoint')).resolves.toBe(
			'stored-key',
		);
		expect(JSON.parse(await build({ tenantId, keys }, 'webhook'))).toEqual({
			organizationId: 'stored-org',
			secret: 'stored-signing',
		});
	}
	expect(JSON.parse(await build({ tenantId: 'other' }, 'webhook'))).toEqual({});
	await expect(build({ tenantId: 'other' }, 'endpoint')).resolves.toBe('');
	await expect(build({ tenantId: 'default' }, 'endpoint')).resolves.toBe(key);
	expect(JSON.parse(await build({ tenantId: 'default' }, 'webhook'))).toEqual({
		organizationId: 'default-org',
		secret: 'default-signing',
	});
});
