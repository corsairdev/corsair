import { ApiError, request } from 'corsair/http';
import { plausibleEndpointsNested as api } from './endpoints';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);
const ctx = { key: 'test-key' };
const bearer = {
	Accept: 'application/json',
	Authorization: 'Bearer test-key',
};
const basic = {
	Accept: 'application/json',
	Authorization: `Basic ${Buffer.from(':test-key').toString('base64')}`,
};

const calls: {
	name: string;
	run: () => Promise<unknown>;
	method: string;
	url: string;
	query?: Record<string, unknown>;
	body?: Record<string, unknown>;
	headers: Record<string, string>;
	response: unknown;
	expect: unknown;
	hidden?: string;
}[] = [
	{
		name: 'checks health',
		run: () => api.health.get(ctx as never, {}),
		method: 'GET',
		url: '/api/health',
		headers: bearer,
		response: { status: 'ok' },
		expect: { ok: true },
	},
	{
		name: 'breaks down a property',
		run: () =>
			api.stats.breakdown(ctx as never, {
				site_id: 'example.com',
				period: '7d',
				property: 'visit:source',
				metrics: 'visitors',
				limit: 5,
			}),
		method: 'GET',
		url: '/api/v1/stats/breakdown',
		query: {
			site_id: 'example.com',
			period: '7d',
			property: 'visit:source',
			metrics: 'visitors',
			limit: 5,
		},
		headers: bearer,
		response: { results: [{ source: 'Google', visitors: 10 }] },
		expect: { results: [{ source: 'Google', visitors: 10 }] },
	},
	{
		name: 'reads realtime visitors',
		run: () => api.stats.realtime(ctx as never, { site_id: 'example.com' }),
		method: 'GET',
		url: '/api/v1/stats/realtime/visitors',
		query: { site_id: 'example.com' },
		headers: bearer,
		response: 21,
		expect: { visitors: 21 },
	},
	{
		name: 'reads a timeseries',
		run: () =>
			api.stats.timeseries(ctx as never, {
				site_id: 'example.com',
				period: '7d',
			}),
		method: 'GET',
		url: '/api/v1/stats/timeseries',
		query: { site_id: 'example.com', period: '7d' },
		headers: bearer,
		response: { results: [{ date: '2026-12-01', visitors: 4 }] },
		expect: { results: [{ date: '2026-12-01', visitors: 4 }] },
	},
	{
		name: 'queries stats',
		run: () =>
			api.stats.query(ctx as never, {
				site_id: 'example.com',
				metrics: ['visitors'],
				date_range: '7d',
				limit: 10,
			}),
		method: 'POST',
		url: '/api/v2/query',
		body: {
			site_id: 'example.com',
			metrics: ['visitors'],
			date_range: '7d',
			pagination: { limit: 10 },
		},
		headers: bearer,
		response: { results: [{ metrics: [10], dimensions: ['Google'] }] },
		expect: { results: [{ metrics: [10], dimensions: ['Google'] }] },
	},
	{
		name: 'keeps revenue metrics in their positions',
		run: () =>
			api.stats.query(ctx as never, {
				site_id: 'example.com',
				metrics: ['total_revenue', 'visitors', 'average_revenue'],
				date_range: '7d',
			}),
		method: 'POST',
		url: '/api/v2/query',
		headers: bearer,
		response: {
			results: [
				{
					metrics: [
						null,
						10,
						{
							short: '$1.2K',
							long: '$1,234.56',
							value: 1234.56,
							currency: 'USD',
						},
					],
				},
			],
		},
		expect: {
			results: [
				{
					metrics: [
						null,
						10,
						{
							short: '$1.2K',
							long: '$1,234.56',
							value: 1234.56,
							currency: 'USD',
						},
					],
				},
			],
		},
	},
	{
		name: 'reads plugin capabilities',
		run: () => api.plugins.capabilities(ctx as never, {}),
		method: 'GET',
		url: '/api/plugins/v1/capabilities',
		headers: basic,
		response: {
			authorized: true,
			data_domain: 'example.com',
			features: { Goals: true, Funnels: false },
		},
		expect: {
			authorized: true,
			data_domain: 'example.com',
			features: { Goals: true, Funnels: false },
		},
	},
	{
		name: 'reads a site without the tracker script',
		run: () => api.sites.get(ctx as never, { site_id: 'example.com' }),
		method: 'GET',
		url: '/api/v1/sites/example.com',
		headers: bearer,
		response: {
			domain: 'example.com',
			timezone: 'UTC',
			custom_properties: ['logged_in'],
			tracker_script_configuration: { id: 'pa-secret' },
		},
		expect: {
			domain: 'example.com',
			timezone: 'UTC',
			properties: ['logged_in'],
		},
		hidden: 'pa-secret',
	},
	{
		name: 'lists sites',
		run: () => api.sites.list(ctx as never, { limit: 2 }),
		method: 'GET',
		url: '/api/v1/sites',
		query: { limit: 2 },
		headers: bearer,
		response: {
			sites: [{ domain: 'example.com', timezone: 'UTC' }],
			meta: { after: 'cursor-1' },
		},
		expect: {
			sites: [{ domain: 'example.com', timezone: 'UTC' }],
			after: 'cursor-1',
		},
	},
	{
		name: 'lists custom properties',
		run: () => api.props.list(ctx as never, { site_id: 'example.com' }),
		method: 'GET',
		url: '/api/v1/sites/custom-props',
		query: { site_id: 'example.com' },
		headers: bearer,
		response: { custom_properties: [{ property: 'author' }] },
		expect: { properties: ['author'] },
	},
	{
		name: 'lists goals',
		run: () => api.goals.list(ctx as never, { site_id: 'example.com' }),
		method: 'GET',
		url: '/api/v1/sites/goals',
		query: { site_id: 'example.com' },
		headers: bearer,
		response: {
			goals: [{ id: '1', goal_type: 'event', display_name: 'Signup' }],
		},
		expect: {
			goals: [{ id: '1', goal_type: 'event', display_name: 'Signup' }],
		},
	},
	{
		name: 'lists guests',
		run: () => api.guests.list(ctx as never, { site_id: 'example.com' }),
		method: 'GET',
		url: '/api/v1/sites/guests',
		query: { site_id: 'example.com' },
		headers: bearer,
		response: {
			guests: [
				{ email: 'alice@example.com', role: 'viewer', status: 'accepted' },
			],
		},
		expect: {
			guests: [
				{ email: 'alice@example.com', role: 'viewer', status: 'accepted' },
			],
		},
	},
	{
		name: 'lists teams',
		run: () => api.teams.list(ctx as never, {}),
		method: 'GET',
		url: '/api/v1/sites/teams',
		headers: bearer,
		response: {
			teams: [{ id: 'team-1', name: 'Personal', api_available: true }],
			meta: { after: 'cursor-2', limit: 1 },
		},
		expect: {
			teams: [{ id: 'team-1', name: 'Personal', api_available: true }],
			after: 'cursor-2',
		},
	},
	{
		name: 'records an event without sending the API key',
		run: () =>
			api.events.record(ctx as never, {
				domain: 'example.com',
				name: 'pageview',
				url: 'https://example.com/',
				user_agent: 'Mozilla/5.0 test',
			}),
		method: 'POST',
		url: '/api/event',
		body: {
			domain: 'example.com',
			name: 'pageview',
			url: 'https://example.com/',
		},
		headers: {
			Accept: 'application/json',
			'User-Agent': 'Mozilla/5.0 test',
		},
		response: {},
		expect: { accepted: true },
		hidden: 'test-key',
	},
	{
		name: 'reports an event Plausible dropped',
		run: () =>
			api.events.record(ctx as never, {
				domain: 'example.com',
				name: 'pageview',
				url: 'https://example.com/',
				user_agent: 'Mozilla/5.0 test',
			}),
		method: 'POST',
		url: '/api/event',
		headers: {
			Accept: 'application/json',
			'User-Agent': 'Mozilla/5.0 test',
		},
		response: '1',
		expect: { accepted: false },
	},
];

describe('plausible endpoints', () => {
	beforeEach(() => mockRequest.mockReset());

	it.each(calls)('$name', async (call) => {
		mockRequest.mockResolvedValue(call.response);
		const result = await call.run();
		expect(result).toEqual(call.expect);
		if (call.hidden) expect(JSON.stringify(result)).not.toContain(call.hidden);
		const sent = mockRequest.mock.calls[0];
		expect(sent?.[0]?.BASE).toBe('https://plausible.io');
		expect(sent?.[0]?.HEADERS).toEqual(call.headers);
		expect(sent?.[0]?.TOKEN).toBeUndefined();
		expect(sent?.[1]).toMatchObject({
			method: call.method,
			url: call.url,
			...(call.query ? { query: call.query } : {}),
			...(call.body ? { body: call.body } : {}),
		});
		if (call.hidden) {
			expect(JSON.stringify(sent?.[0]?.HEADERS)).not.toContain(call.hidden);
			expect(JSON.stringify(sent?.[1]?.body ?? {})).not.toContain(call.hidden);
		}
	});

	it('pages goals with a cursor', async () => {
		mockRequest.mockResolvedValue({
			goals: [{ id: '1', goal_type: 'event', display_name: 'Signup' }],
			meta: { after: 'g-2' },
		});
		await expect(
			api.goals.list(ctx as never, {
				site_id: 'example.com',
				limit: 1,
				after: 'g-1',
			}),
		).resolves.toMatchObject({ after: 'g-2' });
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			query: { site_id: 'example.com', limit: 1, after: 'g-1' },
		});
	});

	it('asks for the dropped-event header when recording', async () => {
		mockRequest.mockResolvedValue({});
		await api.events.record(ctx as never, {
			domain: 'example.com',
			name: 'pageview',
			url: 'https://example.com/',
			user_agent: 'Mozilla/5.0 test',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			responseHeader: 'x-plausible-dropped',
		});
	});

	it('reads a site with a Unicode domain', async () => {
		mockRequest.mockResolvedValue({ domain: 'münich.example' });
		await api.sites.get(ctx as never, { site_id: 'münich.example' });
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			url: `/api/v1/sites/${encodeURIComponent('münich.example')}`,
		});
	});

	it('rejects a site id that contains a slash', async () => {
		await expect(
			api.sites.get(ctx as never, { site_id: 'example.com/admin' }),
		).rejects.toThrow(/invalid site_id/);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips the provider body from a failed call', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'GET', url: 'https://plausible.io/api/v1/sites?key=secret' },
				{
					url: 'https://plausible.io/api/v1/sites?key=secret',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { error: 'bad key' },
				},
				'bad',
			),
		);
		await expect(api.sites.list(ctx as never, {})).rejects.toMatchObject({
			status: 401,
			body: undefined,
			url: '',
		});
	});
});
