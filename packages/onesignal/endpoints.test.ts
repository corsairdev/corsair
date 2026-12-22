import { ApiError, request } from 'corsair/http';
import { onesignalEndpointsNested as api } from './endpoints';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);
const ctx = { key: 'test-key' };
const app = '11111111-1111-1111-1111-111111111111';

const calls: {
	name: string;
	run: () => Promise<unknown>;
	method: string;
	url: string;
	query?: Record<string, unknown>;
	body?: Record<string, unknown>;
	response: unknown;
	expect: unknown;
}[] = [
	{
		name: 'creates a notification',
		run: () =>
			api.notifications.create(ctx as never, {
				app_id: app,
				included_segments: ['Subscribed Users'],
				contents: { en: 'Hello' },
			}),
		method: 'POST',
		url: '/notifications',
		body: {
			app_id: app,
			included_segments: ['Subscribed Users'],
			contents: { en: 'Hello' },
		},
		response: { id: 'n1', recipients: 2, contents: { en: 'Hello' } },
		expect: { id: 'n1', recipients: 2 },
	},
	{
		name: 'lists notifications without message bodies',
		run: () => api.notifications.list(ctx as never, { app_id: app, limit: 10 }),
		method: 'GET',
		url: '/notifications',
		query: { app_id: app, limit: 10 },
		response: {
			total_count: 1,
			notifications: [
				{
					id: 'n1',
					successful: 2,
					failed: 0,
					queued_at: 1557946098,
					contents: { en: 'secret' },
				},
			],
		},
		expect: {
			total_count: 1,
			notifications: [
				{ id: 'n1', successful: 2, failed: 0, queued_at: 1557946098 },
			],
		},
	},
	{
		name: 'creates a template',
		run: () =>
			api.templates.create(ctx as never, {
				app_id: app,
				name: 'Welcome',
				contents: { en: 'Hi' },
			}),
		method: 'POST',
		url: '/templates',
		body: { app_id: app, name: 'Welcome', contents: { en: 'Hi' } },
		response: { id: 't1', name: 'Welcome' },
		expect: { id: 't1', name: 'Welcome' },
	},
	{
		name: 'creates a user and drops subscription tokens',
		run: () =>
			api.users.create(ctx as never, {
				app_id: app,
				identity: { external_id: 'user-1' },
				subscriptions: [{ type: 'Email', token: 'person@example.com' }],
			}),
		method: 'POST',
		url: `/apps/${app}/users`,
		body: {
			identity: { external_id: 'user-1' },
			subscriptions: [{ type: 'Email', token: 'person@example.com' }],
		},
		response: {
			identity: { external_id: 'user-1', onesignal_id: 'os-1' },
			subscriptions: [{ id: 's1', token: 'person@example.com' }],
		},
		expect: { identity: { external_id: 'user-1', onesignal_id: 'os-1' } },
	},
	{
		name: 'deletes an alias',
		run: () =>
			api.aliases.delete(ctx as never, {
				app_id: app,
				alias_label: 'external_id',
				alias_id: 'user-1',
				alias_label_to_delete: 'shop_id',
			}),
		method: 'DELETE',
		url: `/apps/${app}/users/by/external_id/user-1/identity/shop_id`,
		response: { success: true },
		expect: { success: true },
	},
	{
		name: 'reads user identity',
		run: () =>
			api.identity.get(ctx as never, {
				app_id: app,
				alias_label: 'external_id',
				alias_id: 'user-1',
			}),
		method: 'GET',
		url: `/apps/${app}/users/by/external_id/user-1/identity`,
		response: { identity: { external_id: 'user-1' } },
		expect: { identity: { external_id: 'user-1' } },
	},
	{
		name: 'counts eligible in-app messages',
		run: () =>
			api.messages.eligible(ctx as never, {
				app_id: app,
				subscription_id: 'sub-1',
			}),
		method: 'GET',
		url: `/apps/${app}/subscriptions/sub-1/iams`,
		response: { iams: [{ id: 'm1', html: '<b>secret</b>' }] },
		expect: { count: 1 },
	},
	{
		name: 'reads a device without the push token',
		run: () =>
			api.devices.get(ctx as never, { app_id: app, player_id: 'player-1' }),
		method: 'GET',
		url: '/players/player-1',
		query: { app_id: app },
		response: {
			id: 'player-1',
			device_type: 0,
			identifier: 'push-token',
			invalid_identifier: false,
		},
		expect: { id: 'player-1', device_type: 0, invalid_identifier: false },
	},
	{
		name: 'lists devices without push tokens',
		run: () => api.devices.list(ctx as never, { app_id: app, limit: 10 }),
		method: 'GET',
		url: '/players',
		query: { app_id: app, limit: 10 },
		response: {
			total_count: 1,
			players: [{ id: 'player-1', device_type: 1, identifier: 'push-token' }],
		},
		expect: { total_count: 1, players: [{ id: 'player-1', device_type: 1 }] },
	},
	{
		name: 'updates a device',
		run: () =>
			api.devices.update(ctx as never, {
				app_id: app,
				player_id: 'player-1',
				language: 'en',
			}),
		method: 'PUT',
		url: '/players/player-1',
		body: { app_id: app, language: 'en' },
		response: { success: true },
		expect: { success: true },
	},
	{
		name: 'deletes a device',
		run: () =>
			api.devices.delete(ctx as never, { app_id: app, player_id: 'player-1' }),
		method: 'DELETE',
		url: '/players/player-1',
		query: { app_id: app },
		response: { success: true },
		expect: { success: true },
	},
	{
		name: 'updates a subscription',
		run: () =>
			api.subscriptions.update(ctx as never, {
				app_id: app,
				subscription_id: 'sub-1',
				type: 'Email',
				token: 'jane@example.org',
				enabled: false,
			}),
		method: 'PATCH',
		url: `/apps/${app}/subscriptions/sub-1`,
		body: {
			subscription: {
				type: 'Email',
				token: 'jane@example.org',
				enabled: false,
			},
		},
		response: { id: 'sub-1' },
		expect: { id: 'sub-1' },
	},
	{
		name: 'reads an app',
		run: () => api.apps.get(ctx as never, { app_id: app }),
		method: 'GET',
		url: `/apps/${app}`,
		response: { id: app, name: 'Shop', players: 4, basic_auth_key: 'secret' },
		expect: { id: app, name: 'Shop', players: 4 },
	},
	{
		name: 'lists segments',
		run: () => api.segments.list(ctx as never, { app_id: app }),
		method: 'GET',
		url: `/apps/${app}/segments`,
		response: { total_count: 1, segments: [{ id: 'seg-1', name: 'Active' }] },
		expect: { total_count: 1, segments: [{ id: 'seg-1', name: 'Active' }] },
	},
	{
		name: 'starts a live activity',
		run: () =>
			api.activities.start(ctx as never, {
				app_id: app,
				activity_type: 'order_status',
				activity_id: 'order-1',
				name: 'Order',
				contents: { en: 'Out for delivery' },
				headings: { en: 'Your order' },
				event_attributes: { order: 'order-1' },
				event_updates: { status: 'shipped' },
			}),
		method: 'POST',
		url: `/apps/${app}/activities/activity/order_status`,
		body: {
			event: 'start',
			activity_id: 'order-1',
			name: 'Order',
			contents: { en: 'Out for delivery' },
			headings: { en: 'Your order' },
			event_attributes: { order: 'order-1' },
			event_updates: { status: 'shipped' },
		},
		response: { id: 'act-1' },
		expect: { id: 'act-1' },
	},
];

describe('onesignal endpoints', () => {
	beforeEach(() => mockRequest.mockReset());

	it.each(calls)('$name', async (call) => {
		mockRequest.mockResolvedValue(call.response);
		await expect(call.run()).resolves.toEqual(call.expect);
		expect(JSON.stringify(await call.run())).not.toMatch(
			/push-token|person@example.com|basic_auth_key|<b>secret/,
		);
		const sent = mockRequest.mock.calls.at(-1);
		expect(sent?.[0]?.BASE).toBe('https://api.onesignal.com');
		expect(sent?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Key test-key',
		});
		expect(sent?.[0]?.TOKEN).toBeUndefined();
		expect(sent?.[1]).toMatchObject({
			method: call.method,
			url: call.url,
			...(call.query ? { query: call.query } : {}),
			...(call.body ? { body: call.body } : {}),
		});
	});

	it('rejects a path id that contains a slash', async () => {
		await expect(
			api.apps.get(ctx as never, { app_id: 'app/../other' }),
		).rejects.toThrow(/invalid app_id/);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('accepts an email address as an alias id', async () => {
		mockRequest.mockResolvedValue({ identity: { external_id: 'a+b@x.io' } });
		await api.identity.get(ctx as never, {
			app_id: app,
			alias_label: 'external_id',
			alias_id: 'a+b@x.io',
		});
		expect(mockRequest.mock.calls.at(-1)?.[1]).toMatchObject({
			url: `/apps/${app}/users/by/external_id/a%2Bb%40x.io/identity`,
		});
		await expect(
			api.identity.get(ctx as never, {
				app_id: app,
				alias_label: 'external_id',
				alias_id: '..',
			}),
		).rejects.toThrow(/invalid alias_id/);
	});

	it('rejects a live activity without its required fields', async () => {
		await expect(
			api.activities.start(
				ctx as never,
				{
					app_id: app,
					activity_type: 'order_status',
					activity_id: 'order-1',
					name: 'Order',
					contents: { en: 'Out for delivery' },
				} as never,
			),
		).rejects.toThrow();
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('drops the alias id from a failed call', async () => {
		const url = `https://api.onesignal.com/apps/${app}/users/by/external_id/jane%40example.org/identity`;
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'GET', url },
				{ url, ok: false, status: 404, statusText: 'Not Found', body: {} },
				'missing',
			),
		);
		const error = await api.identity
			.get(ctx as never, {
				app_id: app,
				alias_label: 'external_id',
				alias_id: 'jane@example.org',
			})
			.catch((e: unknown) => e);
		expect(error).toMatchObject({ status: 404 });
		expect(JSON.stringify(error)).not.toMatch(/jane/);
		expect((error as ApiError).request.url).toBe(
			`https://api.onesignal.com/apps/${app}/users/by/external_id/{alias_id}/identity`,
		);
	});

	it('strips the provider body from a failed call', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: `https://api.onesignal.com/apps/${app}?key=secret`,
				},
				{
					url: `https://api.onesignal.com/apps/${app}?key=secret`,
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { errors: ['bad key'] },
				},
				'bad',
			),
		);
		await expect(
			api.apps.get(ctx as never, { app_id: app }),
		).rejects.toMatchObject({ status: 401, body: undefined, url: '' });
	});
});

describe('onesignal risk levels', () => {
	it('asks before sending anything to users', async () => {
		const { onesignalEndpointMeta } = await import('./index');
		expect(onesignalEndpointMeta['notifications.create'].riskLevel).toBe(
			'destructive',
		);
		expect(onesignalEndpointMeta['activities.start'].riskLevel).toBe(
			'destructive',
		);
		expect(onesignalEndpointMeta['devices.delete'].riskLevel).toBe(
			'destructive',
		);
	});
});
