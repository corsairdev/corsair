import { createCorsair } from 'corsair/core';
import { listmonkEndpointMeta } from './endpoints';
import { listmonk } from './index';

const key = 'fixture';
const api = createCorsair({
	plugins: [
		listmonk({
			key,
			baseUrl: 'https://realm.example.org',
			secret: 'second',
			permissions: { mode: 'open' },
		}),
	],
}).listmonk.api;
const readonly = createCorsair({
	plugins: [
		listmonk({
			key,
			baseUrl: 'https://realm.example.org',
			secret: 'second',
			permissions: { mode: 'readonly' },
		}),
	],
}).listmonk.api;
it('bounces.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.bounces.delete>[0] = { id: 1 };
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['bounces.delete'].riskLevel).toBe('destructive');
	await expect(readonly.bounces.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bounces.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/bounces/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('bounces.deleteMany sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.bounces.deleteMany>[0] = { id: [4, 9] };
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['bounces.deleteMany'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bounces.deleteMany(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bounces.deleteMany(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/bounces',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['4', '9'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('bounces.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bounces.get>[0] = { id: 1 };
	const expected = { data: { id: 1, source: 'api' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['bounces.get'].riskLevel).toBe('read');
	expect(await api.bounces.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/bounces/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('bounces.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bounces.list>[0] = { per_page: 1 };
	const expected = { data: { results: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['bounces.list'].riskLevel).toBe('read');
	expect(await api.bounces.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/bounces',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ per_page: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaigns.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.campaigns.create>[0] = {
		body: {
			name: 'Example',
			subject: 'subject_1',
			send_at: '2030-01-02T10:00:00Z',
			lists: [1],
			body: 'Example',
		},
	};
	const expected = { data: { name: 'Example' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['campaigns.create'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.campaigns.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaigns.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/campaigns',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.createCampaignContentById sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.campaigns.createCampaignContentById>[0] = {
		id: 1,
		body: { id: 1 },
	};
	const expected = { data: 'data_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['campaigns.createCampaignContentById'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.createCampaignContentById(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaigns.createCampaignContentById(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/campaigns/1/content',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.campaigns.delete>[0] = { id: 1 };
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['campaigns.delete'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.campaigns.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaigns.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/campaigns/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaigns.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaigns.get>[0] = { id: 1 };
	const expected = { data: { id: 1, archive_template_id: null } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['campaigns.get'].riskLevel).toBe('read');
	expect(await api.campaigns.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/campaigns/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaigns.getCampaignAnalytics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaigns.getCampaignAnalytics>[0] = {
		type: 'links',
		from: '+12025550123',
		to: '+12025550123',
		id: [4, 9],
	};
	const expected = {
		data: [{ url: 'https://example.org', count: 2 }],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['campaigns.getCampaignAnalytics'].riskLevel).toBe(
		'read',
	);
	expect(await api.campaigns.getCampaignAnalytics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/campaigns/analytics/links',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({
		from: ['+12025550123'],
		to: ['+12025550123'],
		id: ['4', '9'],
	});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaigns.getRunningCampaignStats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaigns.getRunningCampaignStats>[0] = {
		campaign_id: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['campaigns.getRunningCampaignStats'].riskLevel,
	).toBe('read');
	expect(await api.campaigns.getRunningCampaignStats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/campaigns/running/stats',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ campaign_id: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaigns.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaigns.list>[0] = {
		status: ['running', 'paused'],
		tags: ['one', 'two'],
		per_page: 1,
	};
	const expected = {
		data: {
			results: [{ content_type: 'visual', send_at: '2030-01-02T10:00:00Z' }],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['campaigns.list'].riskLevel).toBe('read');
	expect(await api.campaigns.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/campaigns',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({
		status: ['running', 'paused'],
		tag: ['one', 'two'],
		per_page: ['1'],
	});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaigns.testCampaignById sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.campaigns.testCampaignById>[0] = {
		id: 1,
		body: {
			name: 'Test',
			subject: 'Test',
			body: 'Hello',
			lists: [1],
			subscribers: ['reader@example.org'],
		},
	};
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['campaigns.testCampaignById'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.campaigns.testCampaignById(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaigns.testCampaignById(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/campaigns/1/test',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.update sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.campaigns.update>[0] = {
		id: 1,
		body: {
			name: 'Example',
			subject: 'subject_1',
			lists: [1],
			body: 'Example',
		},
	};
	const expected = { data: { name: 'Example' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['campaigns.update'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.campaigns.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaigns.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/campaigns/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.updateCampaignArchiveById sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.campaigns.updateCampaignArchiveById>[0] = {
		id: 1,
		body: { archive: false },
	};
	const expected = { data: { archive: false } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['campaigns.updateCampaignArchiveById'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.updateCampaignArchiveById(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaigns.updateCampaignArchiveById(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/campaigns/1/archive',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.updateCampaignStatusById sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.campaigns.updateCampaignStatusById>[0] = {
		id: 1,
		body: { status: 'scheduled' },
	};
	const expected = { data: { id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['campaigns.updateCampaignStatusById'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.updateCampaignStatusById(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaigns.updateCampaignStatusById(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/campaigns/1/status',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('dashboard.getDashboardCharts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.dashboard.getDashboardCharts>[0] = {};
	const expected = { data: { link_clicks: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['dashboard.getDashboardCharts'].riskLevel).toBe(
		'read',
	);
	expect(await api.dashboard.getDashboardCharts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/dashboard/charts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('dashboard.getDashboardCounts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.dashboard.getDashboardCounts>[0] = {};
	const expected = { data: { data: { subscribers: { total: 1 } } } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['dashboard.getDashboardCounts'].riskLevel).toBe(
		'read',
	);
	expect(await api.dashboard.getDashboardCounts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/dashboard/counts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('health.getHealthCheck sends GET with read permissions', async () => {
	const args: Parameters<typeof api.health.getHealthCheck>[0] = {};
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['health.getHealthCheck'].riskLevel).toBe('read');
	expect(await api.health.getHealthCheck(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/health',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('imports.getImportSubscribers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.imports.getImportSubscribers>[0] = {};
	const expected = {
		data: { name: 'Example', status: 'running', imported: 1, total: 2 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['imports.getImportSubscribers'].riskLevel).toBe(
		'read',
	);
	expect(await api.imports.getImportSubscribers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/import/subscribers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('imports.stopImportSubscribers sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.imports.stopImportSubscribers>[0] = {};
	const expected = {
		data: { name: 'Example', status: 'running', imported: 1, total: 2 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['imports.stopImportSubscribers'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.imports.stopImportSubscribers(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.imports.stopImportSubscribers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/import/subscribers',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('lists.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.lists.create>[0] = {
		body: { name: 'Example', type: 'public', optin: 'single' },
	};
	const expected = { data: { id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['lists.create'].riskLevel).toBe('write');
	await expect(readonly.lists.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lists.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://realm.example.org/api/lists');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('lists.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.lists.delete>[0] = { list_id: 1 };
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['lists.delete'].riskLevel).toBe('destructive');
	await expect(readonly.lists.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lists.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/lists/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('lists.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.lists.get>[0] = { list_id: 1 };
	const expected = { data: { id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['lists.get'].riskLevel).toBe('read');
	expect(await api.lists.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/lists/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('lists.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.lists.list>[0] = {
		tag: ['one', 'two'],
		type: 'public',
		optin: 'double',
		per_page: 1,
	};
	const expected = { data: { results: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['lists.list'].riskLevel).toBe('read');
	expect(await api.lists.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://realm.example.org/api/lists');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({
		tag: ['one', 'two'],
		type: ['public'],
		optin: ['double'],
		per_page: ['1'],
	});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('lists.update sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.lists.update>[0] = {
		list_id: 1,
		body: { id: 1 },
	};
	const expected = { data: { id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['lists.update'].riskLevel).toBe('write');
	await expect(readonly.lists.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lists.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/lists/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('media.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.media.delete>[0] = { id: 1 };
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['media.delete'].riskLevel).toBe('destructive');
	await expect(readonly.media.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.media.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/media/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('media.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.media.get>[0] = { id: 1 };
	const expected = { data: { id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['media.get'].riskLevel).toBe('read');
	expect(await api.media.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/media/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('media.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.media.list>[0] = {};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['media.list'].riskLevel).toBe('read');
	expect(await api.media.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://realm.example.org/api/media');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('public.getPublicLists sends GET with read permissions', async () => {
	const args: Parameters<typeof api.public.getPublicLists>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['public.getPublicLists'].riskLevel).toBe('read');
	expect(await api.public.getPublicLists(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/public/lists',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('public.handlePublicSubscription sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.public.handlePublicSubscription>[0] = {
		body: { name: 'Example' },
	};
	const expected = { data: { has_optin: false } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['public.handlePublicSubscription'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.public.handlePublicSubscription(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.public.handlePublicSubscription(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/public/subscription',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('subscribers.blocklistSubscribersQuery sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.subscribers.blocklistSubscribersQuery>[0] =
		{ body: { query: 'subscribers.id = 1' } };
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['subscribers.blocklistSubscribersQuery'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.subscribers.blocklistSubscribersQuery(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscribers.blocklistSubscribersQuery(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers/query/blocklist',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('subscribers.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.subscribers.create>[0] = {
		body: { email: 'member@example.com', status: 'status_1' },
	};
	const expected = { data: { id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['subscribers.create'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.subscribers.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscribers.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('subscribers.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.subscribers.delete>[0] = { id: 1 };
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['subscribers.delete'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.subscribers.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscribers.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('subscribers.deleteMany sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.subscribers.deleteMany>[0] = {
		id: [4, 9],
	};
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['subscribers.deleteMany'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.subscribers.deleteMany(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscribers.deleteMany(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['4', '9'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('subscribers.deleteSubscriberBouncesById sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.subscribers.deleteSubscriberBouncesById
	>[0] = { id: 1 };
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['subscribers.deleteSubscriberBouncesById'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.subscribers.deleteSubscriberBouncesById(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscribers.deleteSubscriberBouncesById(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers/1/bounces',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('subscribers.deleteSubscriberByQuery sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.subscribers.deleteSubscriberByQuery>[0] = {
		body: { query: 'subscribers.id = 1' },
	};
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['subscribers.deleteSubscriberByQuery'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.subscribers.deleteSubscriberByQuery(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscribers.deleteSubscriberByQuery(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers/query/delete',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('subscribers.exportSubscriberDataByID sends GET with read permissions', async () => {
	const args: Parameters<typeof api.subscribers.exportSubscriberDataByID>[0] = {
		id: 1,
	};
	const expected = { email: 'member@example.com' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['subscribers.exportSubscriberDataByID'].riskLevel,
	).toBe('read');
	expect(await api.subscribers.exportSubscriberDataByID(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers/1/export',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('subscribers.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.subscribers.get>[0] = { id: 1 };
	const expected = { data: { id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['subscribers.get'].riskLevel).toBe('read');
	expect(await api.subscribers.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('subscribers.getSubscriberBouncesById sends GET with read permissions', async () => {
	const args: Parameters<typeof api.subscribers.getSubscriberBouncesById>[0] = {
		id: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['subscribers.getSubscriberBouncesById'].riskLevel,
	).toBe('read');
	expect(await api.subscribers.getSubscriberBouncesById(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers/1/bounces',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('subscribers.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.subscribers.list>[0] = {
		list_id: [4, 9],
		per_page: 1,
	};
	const expected = { data: { results: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['subscribers.list'].riskLevel).toBe('read');
	expect(await api.subscribers.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ list_id: ['4', '9'], per_page: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('subscribers.manageBlocklistBySubscriberList sends PUT with destructive permissions', async () => {
	const args: Parameters<
		typeof api.subscribers.manageBlocklistBySubscriberList
	>[0] = { body: { status: 'confirmed' } };
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['subscribers.manageBlocklistBySubscriberList']
			.riskLevel,
	).toBe('destructive');
	await expect(
		readonly.subscribers.manageBlocklistBySubscriberList(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscribers.manageBlocklistBySubscriberList(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers/blocklist',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('subscribers.manageBlocklistSubscribersById sends PUT with destructive permissions', async () => {
	const args: Parameters<
		typeof api.subscribers.manageBlocklistSubscribersById
	>[0] = { id: 1, body: { status: 'confirmed' } };
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['subscribers.manageBlocklistSubscribersById']
			.riskLevel,
	).toBe('destructive');
	await expect(
		readonly.subscribers.manageBlocklistSubscribersById(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscribers.manageBlocklistSubscribersById(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers/1/blocklist',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('subscribers.manageSubscriberListById sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.subscribers.manageSubscriberListById>[0] = {
		id: 1,
		body: { action: 'add', target_list_ids: [4, 9] },
	};
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['subscribers.manageSubscriberListById'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.subscribers.manageSubscriberListById(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscribers.manageSubscriberListById(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers/lists/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		...args.body,
		ids: [args.id],
	});
});
it('subscribers.manageSubscriberLists sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.subscribers.manageSubscriberLists>[0] = {
		body: { action: 'add', ids: [1], target_list_ids: [4, 9] },
	};
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['subscribers.manageSubscriberLists'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.subscribers.manageSubscriberLists(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscribers.manageSubscriberLists(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers/lists',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('subscribers.manageSubscriberListsByQuery sends PUT with destructive permissions', async () => {
	const args: Parameters<
		typeof api.subscribers.manageSubscriberListsByQuery
	>[0] = {
		body: {
			query: 'subscribers.id = 1',
			action: 'add',
			target_list_ids: [4, 9],
		},
	};
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['subscribers.manageSubscriberListsByQuery'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.subscribers.manageSubscriberListsByQuery(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscribers.manageSubscriberListsByQuery(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers/query/lists',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('subscribers.subscriberSendOptinById sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.subscribers.subscriberSendOptinById>[0] = {
		id: 1,
	};
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['subscribers.subscriberSendOptinById'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.subscribers.subscriberSendOptinById(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscribers.subscriberSendOptinById(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers/1/optin',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('subscribers.update sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.subscribers.update>[0] = {
		id: 1,
		body: { name: 'Example' },
	};
	const expected = { data: { id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['subscribers.update'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.subscribers.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscribers.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/subscribers/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('templates.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.templates.create>[0] = {
		body: { name: 'Example', type: 'campaign', body: 'Example' },
	};
	const expected = { data: { id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['templates.create'].riskLevel).toBe('write');
	await expect(readonly.templates.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.templates.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/templates',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('templates.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.templates.delete>[0] = { id: 1 };
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['templates.delete'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.templates.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.templates.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/templates/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('templates.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.templates.get>[0] = { id: 1 };
	const expected = { data: { id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['templates.get'].riskLevel).toBe('read');
	expect(await api.templates.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/templates/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('templates.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.templates.list>[0] = { no_body: false };
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['templates.list'].riskLevel).toBe('read');
	expect(await api.templates.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/templates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ no_body: ['false'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('templates.setDefaultTemplateById sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.templates.setDefaultTemplateById>[0] = {
		id: 1,
	};
	const expected = { data: [{ id: 1 }] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		listmonkEndpointMeta['templates.setDefaultTemplateById'].riskLevel,
	).toBe('write');
	await expect(
		readonly.templates.setDefaultTemplateById(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.templates.setDefaultTemplateById(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/templates/1/default',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('templates.update sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.templates.update>[0] = {
		id: 1,
		body: { name: 'Example' },
	};
	const expected = { data: { id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['templates.update'].riskLevel).toBe('write');
	await expect(readonly.templates.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.templates.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/templates/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('transactional.send sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.transactional.send>[0] = {
		body: { subscriber_email: 'reader@example.com', template_id: 1 },
	};
	const expected = { data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(listmonkEndpointMeta['transactional.send'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.transactional.send(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.transactional.send(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://realm.example.org/api/tx');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});

it('accepts an empty minimal list', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }));
	expect(await api.lists.list({ minimal: true })).toEqual({ data: [] });
});
