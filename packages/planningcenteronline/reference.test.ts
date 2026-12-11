import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { planningcenteronline } from './index';

const key = 'mock-pco-access';
const base = 'https://api.planningcenteronline.com';
const headers = 'X-PCO-Webhooks-Authenticity';

afterEach(() => jest.restoreAllMocks());

it('maps filtering and pagination to the People query and returns the next link', async () => {
	const corsair = createCorsair({ plugins: [planningcenteronline({ key })] });
	const person = {
		type: 'Person',
		id: '42',
		attributes: { first_name: 'Casey' },
	};
	const next = base + '/people/v2/people?offset=1&per_page=1';
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ data: [person], links: { next } },
				{
					headers: { 'Content-Type': 'application/vnd.api+json' },
				},
			),
		)
		.mockResolvedValueOnce(Response.json({ data: [] }));
	const first = await corsair.planningcenteronline.api.people.person.list({
		perPage: 1,
		offset: 0,
		whereFirstName: 'Casey',
	});
	expect(first).toMatchObject({ data: [person], links: { next } });
	await corsair.planningcenteronline.api.people.person.list({
		perPage: 1,
		offset: 1,
		whereFirstName: 'Casey',
	});
	expect(
		mock.mock.calls.map(([url, init]) => {
			const route = new URL(String(url));
			return [
				route.origin + route.pathname,
				route.searchParams.get('per_page'),
				route.searchParams.get('offset'),
				route.searchParams.get('where[first_name]'),
				new Headers(init?.headers).get('authorization'),
			];
		}),
	).toEqual([
		[base + '/people/v2/people', '1', '0', 'Casey', 'Bearer ' + key],
		[base + '/people/v2/people', '1', '1', 'Casey', 'Bearer ' + key],
	]);
	expect(
		new Headers(mock.mock.calls[0]?.[1]?.headers).get('x-pco-api-version'),
	).toMatch(/^\d{4}-\d\d-\d\d$/);
});

it('writes a JSON:API resource, omits restricted response fields and accepts empty deletes', async () => {
	const corsair = createCorsair({
		plugins: [
			planningcenteronline({
				key,
				permissions: { mode: 'open' },
			}),
		],
	});
	const person = {
		type: 'Person' as const,
		attributes: { first_name: 'Casey', last_name: 'Jones' },
	};
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{
					data: {
						id: '42',
						...person,
						attributes: {
							...person.attributes,
							medical_notes: 'private fixture',
						},
					},
				},
				{ status: 201 },
			),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const created = await corsair.planningcenteronline.api.people.person.create({
		data: person,
	});
	expect(created).toMatchObject({ data: { ...person, id: '42' } });
	expect(JSON.stringify(created)).not.toContain('private fixture');
	expect(mock.mock.calls[0]?.[0]).toBe(base + '/people/v2/people');
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual({
		data: person,
	});
	await expect(
		corsair.planningcenteronline.api.people.person.delete({ id: '42' }),
	).resolves.toEqual({ success: true });
	expect(mock.mock.calls[1]?.[0]).toBe(base + '/people/v2/people/42');
});

it('rotates a stored OAuth refresh token and prefers it to the default token option', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'planningcenteronline', 'default');
		const corsair = createCorsair({
			database: db.db,
			kek: Buffer.alloc(32, 85).toString('base64'),
			plugins: [planningcenteronline({ key })],
		});
		const integration = corsair.keys.planningcenteronline;
		await integration.issue_new_dek();
		await integration.set_client_id('mock-client-id');
		await integration.set_client_secret('mock-client-secret');
		const account = corsair.planningcenteronline;
		await account.keys.issue_new_dek();
		await account.keys.set_access_token('mock-expired');
		await account.keys.set_refresh_token('mock-refresh');
		await account.keys.set_expires_at('2020-01-01T00:00:00Z');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'mock-renewed',
					refresh_token: 'mock-rotated',
					token_type: 'bearer',
					expires_in: 7200,
				}),
			)
			.mockResolvedValueOnce(Response.json({ data: [] }));
		await account.api.current.person.list({});
		expect(mock.mock.calls[0]?.[0]).toBe(base + '/oauth/token');
		expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual({
			grant_type: 'refresh_token',
			client_id: 'mock-client-id',
			client_secret: 'mock-client-secret',
			refresh_token: 'mock-refresh',
		});
		expect(
			new Headers(mock.mock.calls[1]?.[1]?.headers).get('authorization'),
		).toBe('Bearer mock-renewed');
		expect(await account.keys.get_refresh_token()).toBe('mock-rotated');
	} finally {
		db.cleanup();
	}
});

function delivery(organizationId: string) {
	return {
		type: 'EventDelivery',
		id: 'fixture-delivery',
		attributes: {
			name: 'people.v2.events.person.updated',
			attempt: 1,
			payload: JSON.stringify({
				data: {
					id: 'fixture-person',
					type: 'Person',
					attributes: { medical_notes: 'private fixture' },
				},
			}),
		},
		relationships: {
			organization: { data: { id: organizationId, type: 'Organization' } },
		},
	};
}

function signed(body: string, secret: string) {
	return { [headers]: createHmac('sha256', secret).update(body).digest('hex') };
}

it('routes a signed delivery with account settings before calling the event hook', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'planningcenteronline', 'harbor');
		const after = jest.fn();
		const corsair = createCorsair({
			database: db.db,
			kek: Buffer.alloc(32, 86).toString('base64'),
			multiTenancy: true,
			plugins: [
				planningcenteronline({
					webhookOrganizationId: 'default-organization',
					webhookSigningKey: 'default-secret',
					webhookHooks: { events: { received: { after } } },
				}),
			],
		});
		await corsair.keys.planningcenteronline.issue_new_dek();
		const account = corsair.withTenant('harbor').planningcenteronline;
		await account.keys.issue_new_dek();
		await account.keys.set_webhook_organization_id('fixture-organization');
		await account.keys.set_webhook_signing_key('mock-signing-secret');
		const raw = JSON.stringify(
			{ data: [delivery('fixture-organization')] },
			null,
			2,
		);
		await expect(
			processWebhook(corsair, signed(raw, 'mock-signing-secret'), raw),
		).resolves.toMatchObject({
			plugin: 'planningcenteronline',
			action: 'events.received',
			response: { success: true },
		});
		expect(after).toHaveBeenCalledTimes(1);
		expect(after.mock.calls[0]?.[1]?.data).toMatchObject({
			organizationId: 'fixture-organization',
			deliveries: [
				{
					name: 'people.v2.events.person.updated',
					resource: { type: 'Person', id: 'fixture-person' },
				},
			],
		});
		expect(JSON.stringify(after.mock.calls[0]?.[1]?.data)).not.toContain(
			'private fixture',
		);
		for (const [body, signature] of [
			[raw, signed(raw, 'default-secret')],
			[raw + '\n', signed(raw, 'mock-signing-secret')],
		] as const) {
			await expect(
				processWebhook(corsair, signature, body),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
		}
		expect(after).toHaveBeenCalledTimes(1);
	} finally {
		db.cleanup();
	}
});

it('accepts empty 2xx reads and writes and masks alternate mutation responses', async () => {
	const corsair = createCorsair({ plugins: [planningcenteronline({ key })] });
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('', { status: 200 }))
		.mockResolvedValueOnce(new Response('', { status: 201 }))
		.mockResolvedValueOnce(
			Response.json(
				{
					job: 'fixture-job',
					attributes: {
						authenticity_secret: 'mock-private-signing',
						state: 'queued',
					},
				},
				{ status: 202 },
			),
		);
	const api = corsair.planningcenteronline.api.people.person;
	await expect(api.list({})).resolves.toEqual({ success: true });
	const data = {
		type: 'Person' as const,
		attributes: { first_name: 'Casey', last_name: 'Jones' },
	};
	await expect(api.create({ data })).resolves.toEqual({ success: true });
	await expect(api.create({ data })).resolves.toEqual({
		success: true,
		unconfirmedResponse: true,
		rawResponse: { job: 'fixture-job', attributes: { state: 'queued' } },
	});
	expect(mock).toHaveBeenCalledTimes(3);
});

it('rejects an empty secret-named field and handles an empty regular field safely', async () => {
	const corsair = createCorsair({ plugins: [planningcenteronline({ key })] });
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ errors: [{ code: 'invalid' }] }, { status: 422 }),
		);
	const create = corsair.planningcenteronline.api.people.person.create;
	const input = {
		data: {
			type: 'Person' as const,
			attributes: { first_name: '', last_name: 'Jones' },
		},
	};
	const badInput = {
		data: {
			...input.data,
			attributes: { ...input.data.attributes, authenticity_secret: '' },
		},
	};
	await expect(create(badInput)).rejects.toThrow(/unknown field/);
	expect(mock).not.toHaveBeenCalled();
	await expect(create(input)).rejects.toThrow(
		'Planning Center Online HTTP 422: request failed',
	);
	expect(mock).toHaveBeenCalledTimes(1);
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual(input);
});

it('rejects provider JSON that masquerades as an empty acknowledgment', async () => {
	const corsair = createCorsair({ plugins: [planningcenteronline({ key })] });
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: 42, success: true }))
		.mockResolvedValueOnce(new Response('{', { status: 200 }));
	const api = corsair.planningcenteronline.api.people.person;
	await expect(api.list({})).rejects.toThrow(/documented schema/);
	await expect(
		api.create({
			data: {
				type: 'Person',
				attributes: { first_name: 'Casey', last_name: 'Jones' },
			},
		}),
	).resolves.toEqual({ success: true, unconfirmedResponse: true });
});
