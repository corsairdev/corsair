import { createCorsair, logEventFromContext } from 'corsair/core';
import { pagerduty } from '../index';
import { PagerdutyEndpointOutputSchemas } from './types';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

const { api } = createCorsair({
	plugins: [pagerduty({ key: 'test-key' })],
}).pagerduty;

const ref = (id: string, type: string, summary: string | null = id) => ({
	id,
	type: `${type}_reference`,
	summary,
	self: `https://api.pagerduty.com/${type}s/${id}`,
	html_url: null,
});
const page = { limit: 25, offset: 0, more: false, total: null };

// Shapes from the sample answers in PagerDuty's REST API reference.
const service = {
	id: 'PIJ90N7',
	type: 'service',
	summary: 'My Application Service',
	name: 'My Application Service',
	description: null,
	auto_resolve_timeout: null,
	acknowledgement_timeout: 600,
	created_at: '2015-11-06T11:12:51-05:00',
	status: 'active',
	last_incident_timestamp: null,
	escalation_policy: ref('PT20YPA', 'escalation_policy'),
	teams: [ref('PQ9K7I8', 'team')],
	incident_urgency_rule: { type: 'constant', urgency: 'high' },
};
const shift = {
	start: '2015-11-09T08:00:00-05:00',
	end: '2015-11-09T17:00:00-05:00',
	user: ref('PXPGF42', 'user'),
};
const schedule = {
	id: 'PI7DH85',
	type: 'schedule',
	summary: 'Daily Engineering Rotation',
	name: 'Daily Engineering Rotation',
	time_zone: 'America/New_York',
	description: null,
	users: [ref('PXPGF42', 'user')],
	schedule_layers: [
		{
			id: 'PG68P1M',
			name: 'Layer 1',
			start: '2015-11-06T21:00:00-05:00',
			end: null,
			rotation_turn_length_seconds: 86400,
			rendered_schedule_entries: [shift],
			rendered_coverage_percentage: 37.5,
		},
	],
	final_schedule: {
		name: 'Final Schedule',
		rendered_schedule_entries: [shift],
		rendered_coverage_percentage: null,
	},
};
const escalationPolicy = {
	id: 'PT20YPA',
	type: 'escalation_policy',
	summary: 'Another Escalation Policy',
	name: 'Another Escalation Policy',
	description: null,
	num_loops: 2,
	escalation_rules: [
		{
			id: 'PGHDV41',
			escalation_delay_in_minutes: 30,
			targets: [ref('PAM4FGS', 'user'), ref('PI7DH85', 'schedule')],
		},
	],
	services: [ref('PIJ90N7', 'service', null)],
	teams: [],
};
const user = {
	id: 'PXPGF42',
	type: 'user',
	summary: 'Regina Phalange',
	name: 'Regina Phalange',
	email: 'regina@example.com',
	role: 'admin',
	job_title: null,
	description: null,
	time_zone: 'America/New_York',
	teams: [ref('PQ9K7I8', 'team')],
};
const onCalls = [
	{
		user: ref('PT23IWX', 'user'),
		schedule: ref('PI7DH85', 'schedule'),
		escalation_policy: ref('PT20YPA', 'escalation_policy'),
		escalation_level: 2,
		start: '2015-03-06T15:28:51-05:00',
		end: '2015-03-07T15:28:51-05:00',
	},
	// Named on the policy directly: always on call, on no schedule.
	{
		user: ref('PXPGF42', 'user'),
		schedule: null,
		escalation_policy: ref('PT20YPA', 'escalation_policy'),
		escalation_level: 1,
		start: null,
		end: null,
	},
];

const range = {
	since: '2026-12-23T00:00:00Z',
	until: '2026-12-24T00:00:00Z',
};
const rangeQuery = 'since=2026-12-23T00:00:00Z&until=2026-12-24T00:00:00Z';

const cases: Array<{
	op: keyof typeof PagerdutyEndpointOutputSchemas;
	// unknown: each operation answers with its own type, and the test only compares it with `answer`.
	call: () => Promise<unknown>;
	url: string;
	// unknown: the sample answers of ten operations share no fields.
	answer: Record<string, unknown>;
}> = [
	{
		op: 'servicesList',
		call: () =>
			api.services.list({
				query: 'app',
				limit: 5,
				offset: 10,
				total: true,
				sort_by: 'name:desc',
				team_ids: ['PQ9K7I8', 'PTEAM2'],
				include: ['escalation_policies', 'teams'],
			}),
		url: 'services?query=app&limit=5&offset=10&total=true&sort_by=name:desc&team_ids[]=PQ9K7I8&team_ids[]=PTEAM2&include[]=escalation_policies&include[]=teams',
		answer: { services: [service], ...page },
	},
	{
		op: 'servicesGet',
		call: () => api.services.get({ id: 'PIJ90N7', include: ['integrations'] }),
		url: 'services/PIJ90N7?include[]=integrations',
		answer: { service },
	},
	{
		op: 'schedulesList',
		call: () =>
			api.schedules.list({
				query: 'daily',
				include_next_oncall_for_user: 'PXPGF42',
				include: ['final_schedule'],
				...range,
			}),
		url: `schedules?query=daily&${rangeQuery}&include_next_oncall_for_user=PXPGF42&include[]=final_schedule`,
		answer: {
			schedules: [{ ...schedule, next_oncall_for_user: shift }],
			...page,
		},
	},
	{
		op: 'schedulesGet',
		call: () =>
			api.schedules.get({
				id: 'PI7DH85',
				time_zone: 'UTC',
				overflow: true,
				...range,
			}),
		url: `schedules/PI7DH85?time_zone=UTC&${rangeQuery}&overflow=true`,
		answer: { schedule },
	},
	{
		op: 'schedulesListUsers',
		call: () => api.schedules.listUsers({ id: 'PI7DH85', ...range }),
		url: `schedules/PI7DH85/users?${rangeQuery}`,
		answer: { users: [user] },
	},
	{
		op: 'onCallsList',
		call: () =>
			api.onCalls.list({
				earliest: true,
				schedule_ids: ['PI7DH85'],
				escalation_policy_ids: ['PT20YPA'],
				user_ids: ['PT23IWX', 'PXPGF42'],
				include: ['users'],
			}),
		url: 'oncalls?earliest=true&user_ids[]=PT23IWX&user_ids[]=PXPGF42&escalation_policy_ids[]=PT20YPA&schedule_ids[]=PI7DH85&include[]=users',
		answer: { oncalls: onCalls, ...page },
	},
	{
		op: 'escalationPoliciesList',
		call: () =>
			api.escalationPolicies.list({
				query: 'another',
				user_ids: ['PAM4FGS'],
				include: ['targets'],
			}),
		url: 'escalation_policies?query=another&user_ids[]=PAM4FGS&include[]=targets',
		answer: { escalation_policies: [escalationPolicy], ...page },
	},
	{
		op: 'escalationPoliciesGet',
		call: () =>
			api.escalationPolicies.get({ id: 'PT20YPA', include: ['services'] }),
		url: 'escalation_policies/PT20YPA?include[]=services',
		answer: { escalation_policy: escalationPolicy },
	},
	{
		op: 'usersList',
		call: () => api.users.list({ query: 'regina', limit: 1 }),
		url: 'users?query=regina&limit=1',
		answer: { users: [user], ...page },
	},
	{
		op: 'usersGetCurrent',
		call: () => api.users.getCurrent({}),
		url: 'users/me',
		answer: { user },
	},
];

const fetchMock = jest.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>();
const originalFetch = global.fetch;
// unknown: any JSON, wrong shapes included.
const answerWith = (body: unknown) =>
	fetchMock.mockResolvedValue(
		new Response(JSON.stringify(body), {
			status: 200,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
const sent = () => {
	const [url, init] = fetchMock.mock.calls[0]!;
	return {
		url: decodeURIComponent(String(url)),
		method: init?.method,
		from: new Headers(init?.headers).get('From'),
		authorization: new Headers(init?.headers).get('Authorization'),
		body: init?.body ? JSON.parse(String(init.body)) : undefined,
	};
};

beforeEach(() => {
	fetchMock.mockReset();
	jest.mocked(logEventFromContext).mockClear();
	global.fetch = fetchMock;
});
afterEach(() => {
	global.fetch = originalFetch;
});

describe('PagerDuty lookups', () => {
	it.each(cases)('$op asks for $url', async ({ op, call, url, answer }) => {
		answerWith(answer);
		const result = await call();
		expect(sent()).toMatchObject({
			url: `https://api.pagerduty.com/${url}`,
			method: 'GET',
			authorization: 'Token token=test-key',
		});
		expect(result).toEqual(answer);
		// The documented answer passes the schema with nothing dropped.
		expect(PagerdutyEndpointOutputSchemas[op].parse(answer)).toEqual(answer);
	});

	it('sends an OAuth token as a bearer token', async () => {
		answerWith({ oncalls: [] });
		const signedIn = createCorsair({
			plugins: [pagerduty({ key: 'test-token', authType: 'oauth_2' })],
		}).pagerduty;
		await signedIn.api.onCalls.list({});
		expect(sent().authorization).toBe('Bearer test-token');
	});

	it('refuses wrong input before asking PagerDuty', async () => {
		await expect(api.services.list({ limit: 0 })).rejects.toThrow('limit');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('refuses an answer without the list', async () => {
		answerWith({ limit: 25 });
		await expect(api.services.list({})).rejects.toThrow('services');
	});

	it('keeps an answer whose fields are null, and fields we do not know', async () => {
		const bare = {
			services: [
				{
					id: 'P1',
					type: null,
					name: null,
					status: null,
					teams: null,
					escalation_policy: null,
					added_later: { by: 'PagerDuty' },
				},
			],
			limit: null,
			more: null,
		};
		answerWith(bare);
		expect(await api.services.list({})).toEqual(bare);
	});

	it.each([
		['schedules.listUsers', (id: string) => api.schedules.listUsers({ id })],
		['schedules.get', (id: string) => api.schedules.get({ id })],
		['services.get', (id: string) => api.services.get({ id })],
		['users.get', (id: string) => api.users.get({ id })],
		['incidents.get', (id: string) => api.incidents.get({ id })],
		['logEntries.get', (id: string) => api.logEntries.get({ id })],
		[
			'escalationPolicies.get',
			(id: string) => api.escalationPolicies.get({ id }),
		],
		[
			'incidents.update',
			(id: string) => api.incidents.update({ id, status: 'resolved' }),
		],
		[
			'incidentNotes.list',
			(id: string) => api.incidentNotes.list({ incident_id: id }),
		],
		[
			'incidentNotes.create',
			(id: string) =>
				api.incidentNotes.create({ incident_id: id, content: 'x' }),
		],
	])('%s refuses an id that leads to another route', async (_name, call) => {
		for (const id of ['..', '.', '../users', 'P1/../..', 'P1?x=1', '']) {
			await expect(call(id)).rejects.toThrow('not a PagerDuty ID');
		}
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('PagerDuty From header', () => {
	const from = 'oncall@example.com';

	it('is sent when an incident is updated, and stays out of the body and log', async () => {
		answerWith({ incident: { id: 'PINC1' } });
		await api.incidents.update({ id: 'PINC1', status: 'resolved', from });
		expect(sent()).toMatchObject({ method: 'PUT', from });
		expect(sent().body).toEqual({
			incident: { type: 'incident', status: 'resolved' },
		});
		expect(
			JSON.stringify(jest.mocked(logEventFromContext).mock.calls[0]?.slice(1)),
		).not.toContain(from);
	});

	it('is sent when a note is added', async () => {
		answerWith({ note: { id: 'PNOTE1' } });
		await api.incidentNotes.create({
			incident_id: 'PINC1',
			content: 'Looking',
			from,
		});
		expect(sent()).toMatchObject({ method: 'POST', from });
		expect(sent().body).toEqual({ note: { content: 'Looking' } });
	});

	it('is left out when not given', async () => {
		answerWith({ incident: { id: 'PINC1' } });
		await api.incidents.update({ id: 'PINC1', status: 'resolved' });
		expect(sent().from).toBeNull();
	});
});

describe('PagerDuty rate limit', () => {
	it('is tried four times in all, not again by the plugin', async () => {
		// A new answer each time: a body can be read once.
		fetchMock.mockImplementation(
			async () =>
				new Response(JSON.stringify({ error: { message: 'Slow down' } }), {
					status: 429,
					headers: { 'Content-Type': 'application/json', 'Retry-After': '0' },
				}),
		);
		await expect(api.onCalls.list({})).rejects.toMatchObject({ status: 429 });
		expect(fetchMock).toHaveBeenCalledTimes(4);
	});
});
