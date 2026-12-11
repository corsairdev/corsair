import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { ChiliPiperEndpointOutputs } from './endpoints/types';
import { chilipiper } from './index';

const base = 'https://fire.chilipiper.com/api/fire-edge';
const routingId = '123e4567-e89b-12d3-a456-426614174000';
const startTime = '2026-04-14T17:00:00Z';
const api = () =>
	createCorsair({ plugins: [chilipiper({ key: 'mock-inline' })] });

it('routes a Concierge form and schedules the selected slot', async () => {
	const corsair = api();
	const route = {
		form: { PersonEmail: 'lead@example.com', PersonFirstName: 'Jamie' },
		options: { trigger: 'InAppButton' as const },
		interval: { startsAt: '2026-04-14T00:00:00Z', duration: '7 days' },
	};
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				routeId: routingId,
				schedulingAllowed: true,
				routingLink: 'https://example.com/demo',
				schedulingData: { startTimes: [{ startTime }] },
			}),
		)
		.mockResolvedValueOnce(Response.json({ meetingId: 'meeting-demo' }));
	await expect(
		corsair.chilipiper.api.concierge.routeBySlug({
			routerSlug: 'demo-router',
			...route,
		}),
	).resolves.toMatchObject({
		routeId: routingId,
		schedulingData: { startTimes: [{ startTime }] },
	});
	await expect(
		corsair.chilipiper.api.concierge.schedule({ routingId, startTime }),
	).resolves.toMatchObject({ meetingId: 'meeting-demo' });
	expect(
		mock.mock.calls.map(([url, request]) => [
			url,
			request?.method,
			new Headers(request?.headers).get('authorization'),
			JSON.parse(String(request?.body)),
		]),
	).toEqual([
		[
			base + '/v1/org/concierge/routers/demo-router/rest',
			'POST',
			'Bearer mock-inline',
			route,
		],
		[
			base + '/v1/org/concierge/routing/' + routingId + '/schedule-simple',
			'POST',
			'Bearer mock-inline',
			{ startTime },
		],
	]);
});

it('reports a successful HTTP write with an unexpected body separately', async () => {
	const { api: operations } = api().chilipiper;
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json([{ accessToken: 'mock-private-value' }]),
		)
		.mockResolvedValueOnce(
			new Response('{', {
				headers: { 'Content-Type': 'application/json' },
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(
			new Response('{', {
				headers: { 'Content-Type': 'application/json' },
			}),
		);
	const args = { routingId, startTime };
	await expect(operations.concierge.schedule(args)).resolves.toEqual({
		success: true,
		unconfirmedResponse: true,
		rawResponse: [{}],
	});
	await expect(operations.concierge.schedule(args)).resolves.toEqual({
		success: true,
		unconfirmedResponse: true,
	});
	await expect(operations.concierge.schedule(args)).resolves.toEqual({
		success: true,
	});
	await expect(
		operations.meetings.list({
			start: '2026-04-14T00:00:00Z',
			end: '2026-04-15T00:00:00Z',
		}),
	).rejects.toThrow(/non-JSON response/);
	expect(mock).toHaveBeenCalledTimes(4);
});

it('pages through the meetings envelope using the next zero-based index', async () => {
	const corsair = api();
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				data: { list: [{ id: 'meeting-a' }] },
				hasMore: 'Yes',
				hasMoreItems: true,
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				data: { list: [{ id: 'meeting-b' }] },
				hasMore: 'No',
				hasMoreItems: false,
			}),
		);
	const window = {
		start: '2026-04-14T00:00:00Z',
		end: '2026-04-15T00:00:00Z',
		pageSize: 1,
	};
	await expect(
		corsair.chilipiper.api.meetings.list({ ...window, page: 0 }),
	).resolves.toMatchObject({ hasMoreItems: true });
	await expect(
		corsair.chilipiper.api.meetings.list({ ...window, page: 1 }),
	).resolves.toMatchObject({
		data: { list: [{ id: 'meeting-b' }] },
		hasMoreItems: false,
	});
	expect(
		mock.mock.calls.map(([url, request]) => [
			url,
			request?.method,
			JSON.parse(String(request?.body)),
		]),
	).toEqual([
		[base + '/v2/org/meetings/meetings', 'PUT', { ...window, page: 0 }],
		[base + '/v2/org/meetings/meetings', 'PUT', { ...window, page: 1 }],
	]);
});

it('deletes a meeting webhook using the trigger and URL in the JSON body', async () => {
	const corsair = api();
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const args = {
		triggerType: 'MeetingCreated' as const,
		url: 'https://example.com/chilipiper',
	};
	await expect(corsair.chilipiper.api.webhooks.delete(args)).resolves.toEqual({
		success: true,
	});
	const [url, request] = mock.mock.calls[0] ?? [];
	expect(url).toBe(base + '/v1/org/webhook');
	expect(request?.method).toBe('DELETE');
	expect(JSON.parse(String(request?.body))).toEqual(args);
});

it.each(['', ' '])(
	'keeps the vendor diagnostic when the guest name is %j',
	async (guestFirstName) => {
		const corsair = api();
		const mock = jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
			Response.json(
				{
					errorCode: 'edge.meeting-create-slot-unavailable',
					errorMessage: 'This meeting slot is unavailable',
				},
				{ status: 409 },
			),
		);
		await expect(
			corsair.chilipiper.api.meetings.create({
				hostUserId: 'demo-host',
				meetingTypeId: 'demo-type',
				startTime,
				guestEmail: 'lead@example.com',
				guestFirstName,
			}),
		).rejects.toMatchObject({
			status: 409,
			message:
				'ChiliPiper 409: This meeting slot is unavailable (edge.meeting-create-slot-unavailable)',
		});
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

it('reports the documented provider reason for a late booking conflict', async () => {
	const { api: operations } = api().chilipiper;
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ reason: 'The slot was taken during booking' },
				{ status: 412 },
			),
		);
	await expect(
		operations.meetings.create({
			hostUserId: 'demo-host',
			meetingTypeId: 'demo-type',
			startTime,
			guestEmail: 'lead@example.com',
		}),
	).rejects.toMatchObject({
		status: 412,
		message: 'ChiliPiper 412: The slot was taken during booking',
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('represents the empty acknowledgment for a map-valued response', async () => {
	const { api: operations } = api().chilipiper;
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const expected: ChiliPiperEndpointOutputs['integrations.replaceGongUserMappings'] =
		{
			success: true,
		};
	await expect(
		operations.integrations.replaceGongUserMappings({}),
	).resolves.toEqual(expected);
});

it('uses default options with an empty key store and prefers stored API and webhook credentials', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'chilipiper', 'default');
		const corsair = createCorsair({
			plugins: [
				chilipiper({
					key: 'mock-inline',
					webhookWorkspaceId: 'workspace-option',
					webhookSecret: 'mock-hook-option',
				}),
			],
			database: testDb.db,
			kek: Buffer.alloc(32, 39).toString('base64'),
		});
		await corsair.keys.chilipiper.issue_new_dek();
		await corsair.chilipiper.keys.issue_new_dek();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(
				async () =>
					new Response('pong', { headers: { 'content-type': 'text/plain' } }),
			);
		await expect(corsair.chilipiper.api.health.ping({})).resolves.toMatchObject(
			{ text: 'pong' },
		);
		const event = {
			type: 'Created',
			meetingIdChili: 'meeting-a',
			workspaceIdChili: 'workspace-option',
		};
		await expect(
			deliver(corsair, event, 'mock-hook-option'),
		).resolves.toMatchObject({ response: { success: true } });
		await corsair.chilipiper.keys.set_api_key('mock-saved');
		await corsair.chilipiper.keys.set_workspace_id('workspace-saved');
		await corsair.chilipiper.keys.set_webhook_secret('mock-hook-saved');
		await corsair.chilipiper.api.health.ping({});
		await expect(
			deliver(corsair, event, 'mock-hook-option'),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			deliver(
				corsair,
				{ ...event, workspaceIdChili: 'workspace-saved' },
				'mock-hook-saved',
			),
		).resolves.toMatchObject({ response: { success: true } });
		expect(
			mock.mock.calls.map(([url, init]) => [
				url,
				new Headers(init?.headers).get('authorization'),
			]),
		).toEqual([
			[base + '/v1/org/health/ping', 'Bearer mock-inline'],
			[base + '/v1/org/health/ping', 'Bearer mock-saved'],
		]);
	} finally {
		testDb.cleanup();
	}
});

function deliver(
	corsair: Parameters<typeof processWebhook>[0],
	event: Record<string, string>,
	secret: string,
	query?: { tenantId: string },
	time = Math.floor(Date.now() / 1000),
) {
	const raw = JSON.stringify(event, null, 2);
	const sig = createHmac('sha256', secret)
		.update(`${time}.${raw}`)
		.digest('hex');
	return processWebhook(
		corsair,
		{ 'X-Chili-Timestamp': String(time), 'X-Chili-Signature': sig },
		raw,
		query,
	);
}

it('selects each stored account before verifying a signed meeting event', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'chilipiper', 'north');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'chilipiper-account-south',
				tenant_id: 'south',
				integration_id: 'chilipiper-integration',
				config: {},
				created_at: now,
				updated_at: now,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [chilipiper()],
			database: testDb.db,
			kek: Buffer.alloc(32, 40).toString('base64'),
			multiTenancy: true,
		});
		await corsair.keys.chilipiper.issue_new_dek();
		for (const tenant of ['north', 'south']) {
			const keys = corsair.withTenant(tenant).chilipiper.keys;
			await keys.issue_new_dek();
			await keys.set_workspace_id(`workspace-${tenant}`);
			await keys.set_webhook_secret(`mock-signing-${tenant}`);
			const event = {
				type: 'Updated' as const,
				meetingIdChili: 'meeting-a',
				workspaceIdChili: `workspace-${tenant}`,
				guestEmail: 'guest@example.com',
				meetingTitle: 'Call with private@example.test',
				hostFullName: 'Private Name',
			};
			const result = await deliver(corsair, event, `mock-signing-${tenant}`);
			expect(result).toMatchObject({
				plugin: 'chilipiper',
				action: 'meetings.updated',
				response: { success: true },
			});
			const handler =
				corsair.withTenant(tenant).chilipiper.webhooks.meetings.updated.handler;
			const handled = await handler({
				payload: event,
				headers: {},
				hubVerified: true,
			});
			expect(handled.data).toMatchObject({
				workspaceIdChili: `workspace-${tenant}`,
			});
			expect(handled.data).not.toHaveProperty('guestEmail');
			expect(handled.data).not.toHaveProperty('meetingTitle');
			expect(handled.data).not.toHaveProperty('hostFullName');
		}
		const event = {
			type: 'Deleted',
			meetingIdChili: 'meeting-b',
			workspaceIdChili: 'workspace-north',
		};
		await expect(
			deliver(corsair, event, 'mock-signing-south'),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			deliver(
				corsair,
				event,
				'mock-signing-north',
				undefined,
				Math.floor(Date.now() / 1000) - 301,
			),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			processWebhook(
				corsair,
				{},
				event,
				{ tenantId: 'north' },
				{ plugin: 'chilipiper', hubVerified: true },
			),
		).resolves.toMatchObject({
			action: 'meetings.deleted',
			response: { success: true },
		});
	} finally {
		testDb.cleanup();
	}
});

it('validates provider mapping values and sends a flat replacement body', async () => {
	const client = api().chilipiper.api.integrations;
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await expect(
		client.replaceHubspotUserMappings({ [routingId]: 'bad' } as never),
	).rejects.toThrow(/Invalid input/);
	expect(mock).not.toHaveBeenCalled();
	const mappings = { [routingId]: 12345678 };
	await client.replaceHubspotUserMappings(mappings);
	expect(mock.mock.calls[0]?.[0]).toBe(
		base + '/v1/org/integration/hubspot/user-mappings',
	);
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual(mappings);
});

it('preserves complete CSV content even when a cell contains a URL', async () => {
	const csv = 'link,name\nhttps://example.test/?code=reference,Demo\n';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(csv, {
			headers: { 'Content-Type': 'text/csv; charset=utf-8' },
		}),
	);
	const result = await api().chilipiper.api.meetings.export({
		start: '2026-11-01',
		end: '2026-11-02',
	});
	expect(result).toMatchObject({ text: csv });
});
