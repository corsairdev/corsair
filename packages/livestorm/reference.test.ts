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
	await expect(build({ tenantId: 'other' }, 'endpoint')).rejects.toMatchObject({
		name: 'AuthMissingError',
		authType: 'api_key',
	});
	await expect(build({ tenantId: 'default' }, 'endpoint')).resolves.toBe(key);
	expect(JSON.parse(await build({ tenantId: 'default' }, 'webhook'))).toEqual({
		organizationId: 'default-org',
		secret: 'default-signing',
	});
});

it('fills JSON:API resource types and forwards task paging', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ data: {} }, 201))
		.mockResolvedValueOnce(response({ data: [], meta: { current_page: 2 } }));
	await client.livestorm.api.events.create({
		data: { attributes: { title: 'Example' } },
	});
	const page = await client.livestorm.api.jobs.listTasks({
		id,
		'page[number]': '2',
		'page[size]': '10',
	});
	expect(JSON.parse(String(transport.mock.calls[0]?.[1]?.body))).toEqual({
		data: { type: 'events', attributes: { title: 'Example' } },
	});
	expect(
		Object.fromEntries(
			new URL(String(transport.mock.calls[1]?.[0])).searchParams,
		),
	).toEqual({
		'page[number]': '2',
		'page[size]': '10',
	});
	expect(page.meta?.current_page).toBe(2);
});

it('returns typed registration job counts and rejects a batch over the vendor limit', async () => {
	const transport = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				data: {
					id,
					type: 'jobs',
					attributes: {
						total_items: 50,
						total_processed_items: 1,
						total_succeeded: 1,
						total_failed: 0,
					},
				},
			},
			202,
		),
	);
	const task = { fields: [{ id: 'email', value: 'registrant@example.com' }] };
	const job = await client.livestorm.api.sessions.registerBulk({
		id,
		data: { attributes: { tasks: Array(50).fill(task) } },
	});
	expect(job.data?.attributes?.total_items).toBe(50);
	expect(job.data?.attributes?.total_succeeded).toBe(1);
	await expect(
		client.livestorm.api.sessions.registerBulk({
			id,
			data: { attributes: { tasks: Array(51).fill(task) } },
		}),
	).rejects.toThrow('Invalid input');
	expect(transport).toHaveBeenCalledTimes(1);
});

it('recognizes subscription and nested team-member fields and validates list shape', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({
				data: [{ id, type: 'users', attributes: { workspace_role: 'admin' } }],
			}),
		)
		.mockResolvedValueOnce(
			response({
				data: [
					{ id, type: 'webhooks', attributes: { event: 'people.registered' } },
				],
			}),
		)
		.mockResolvedValueOnce(response({ data: [] }))
		.mockResolvedValueOnce(response({ data: 'not a list' }));
	expect(
		(await client.livestorm.api.users.list({})).data?.[0]?.attributes
			?.workspace_role,
	).toBe('admin');
	expect(
		(await client.livestorm.api.webhooks.list({})).data[0]?.attributes?.event,
	).toBe('people.registered');
	await expect(client.livestorm.api.webhooks.list({})).resolves.toEqual({
		data: [],
	});
	await expect(client.livestorm.api.webhooks.list({})).rejects.toThrow(
		'response did not match',
	);
});

it('does not mistake an HTML proxy page for successful authentication', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('<html>Proxy</html>'))
		.mockResolvedValueOnce(response({ token: 'synthetic_token' }));
	await expect(client.livestorm.api.identity.ping({})).rejects.toThrow(
		'unexpected response body',
	);
	await expect(client.livestorm.api.identity.ping({})).rejects.toThrow(
		'unexpected response body',
	);
});

it('returns flat failed task outcomes from a documented 207 response', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				data: [
					{
						status: 'failed',
						errors: [
							{ code: 'already_registered', message: 'Already registered' },
						],
					},
				],
			},
			207,
		),
	);
	const page = await client.livestorm.api.jobs.listTasks({ id });
	expect(page.data?.[0]?.errors?.[0]?.code).toBe('already_registered');
});

it('reports a depleted monthly quota without retrying before the reset', async () => {
	const transport = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response({ errors: [{ detail: 'Monthly quota exhausted' }] }, 429, {
			'ratelimit-monthly-remaining': '0',
			'ratelimit-reset': String(Math.floor(Date.now() / 1000) + 20),
		}),
	);
	await expect(client.livestorm.api.events.list({})).rejects.toMatchObject({
		status: 429,
		message: expect.stringContaining('Monthly quota exhausted'),
	});
	expect(transport).toHaveBeenCalledTimes(1);
});

it('returns the direct registration link without a separate access key', async () => {
	const link =
		'https://app.livestorm.co/p/synthetic/live?key=synthetic-session-key';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				data: {
					id,
					type: 'people',
					attributes: {
						registrant_detail: {
							connection_link: link,
							password_key: 'synthetic-session-key',
						},
					},
				},
			},
			201,
		),
	);
	const result = await client.livestorm.api.sessions.register({
		id,
		data: {
			attributes: {
				fields: [{ id: 'email', value: 'registrant@example.com' }],
			},
		},
	});
	expect(result.data?.attributes?.registrant_detail?.connection_link).toBe(
		link,
	);
	expect(result.data?.attributes?.registrant_detail).not.toHaveProperty(
		'password_key',
	);
});

it('preserves an authenticated recording link and masks other signed links', async () => {
	const url = 'https://example.com/recording.mp4?X-Amz-Signature=synthetic';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response({
			data: [{ id, type: 'recordings', attributes: { url } }],
			echo: url,
		}),
	);
	const recordings = await client.livestorm.api.sessions.listRecordings({ id });
	expect(recordings.data?.[0]?.attributes?.url).toBe(url);
	expect(recordings).toHaveProperty('echo', '[REDACTED]');
});
