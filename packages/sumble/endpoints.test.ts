import { createCorsair } from 'corsair/core';
import { getSumbleOutputSchema } from './endpoints';
import { sumble } from './index';
import samples from './response-examples.json';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const key = 'mock-sumble-key';
const { api } = createCorsair({ plugins: [sumble({ key })] }).sumble;
let fetchMock: jest.SpyInstance<
	ReturnType<typeof fetch>,
	Parameters<typeof fetch>
>;

beforeEach(() => {
	fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected fetch in a build-only test'));
});
afterEach(() => jest.restoreAllMocks());

function wire(
	method: string,
	path: string,
	response: unknown,
	payload?: unknown,
	init?: ResponseInit,
) {
	return async (url: string | URL | Request, request?: RequestInit) => {
		expect(String(url)).toBe(`https://api.sumble.com${path}`);
		expect(request?.method).toBe(method);
		expect(request?.redirect).toBe('manual');
		expect(new Headers(request?.headers).get('Authorization')).toBe(
			`Bearer ${key}`,
		);
		if (payload === undefined) expect(request?.body).toBeUndefined();
		else {
			expect(new Headers(request?.headers).get('Content-Type')).toBe(
				'application/json',
			);
			expect(JSON.parse(String(request?.body))).toEqual(payload);
		}
		return Response.json(response, init);
	};
}

function example(id: string, code = 200): unknown {
	const result = samples.find(
		(sample) => sample.id === id && sample.code === code,
	);
	if (!result) throw new Error(`Missing response example for ${id}`);
	return result.response;
}

it.each(samples)(
	'parses the published $id HTTP $code example',
	({ id, response }) => {
		expect(
			getSumbleOutputSchema(id).safeParse(response).error?.issues ?? [],
		).toEqual([]);
	},
);

it('starts a people job and polls with only the accepted request ID', async () => {
	const requestId = '019980d2-bc85-7571-9d60-7bc1d3084249';
	const input = {
		filter: { organization_ids: [1726684] },
		select: { attributes: ['name', 'job_title'] as ('name' | 'job_title')[] },
		limit: 10,
	};
	fetchMock
		.mockImplementationOnce(
			wire(
				'POST',
				'/v9/people',
				{
					request_id: requestId,
					status: 'pending',
					credits_used: 0,
					credits_remaining: 6571,
				},
				input,
			),
		)
		.mockImplementationOnce(
			wire('POST', '/v9/people', example('people.enrich'), {
				request_id: requestId,
			}),
		);
	const started = await api.people.enrich(input);
	expect(started).toMatchObject({
		request_id: requestId,
		status: 'pending',
		credits_used: 0,
	});
	await expect(
		api.people.enrich({ request_id: requestId }),
	).resolves.toMatchObject({ credits_used: 8 });
	await expect(
		api.people.enrich({ request_id: requestId, limit: 10 }),
	).rejects.toThrow('by itself');
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('preserves the 202 intelligence brief status and retry interval', async () => {
	fetchMock.mockImplementationOnce(
		wire(
			'GET',
			'/v9/organizations/1726684/intelligence-brief',
			example('organizations.getIntelligenceBrief', 202),
			undefined,
			{ status: 202, headers: { 'Retry-After': '12' } },
		),
	);
	await expect(
		api.organizations.getIntelligenceBrief({ organization_id: 1726684 }),
	).resolves.toMatchObject({
		organization_id: 1726684,
		status: 'pending',
		retryAfterSeconds: 12,
	});
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('sends nested organization filters and selection without a body wrapper', async () => {
	const input = {
		organizations: [{ url: 'https://www.vanta.com' }],
		select: {
			attributes: ['name'] as 'name'[],
			entities: [
				{
					type: 'technology' as const,
					term: 'kubernetes',
					metrics: ['job_post_count'],
				},
			],
		},
	};
	fetchMock.mockImplementationOnce(
		wire('POST', '/v9/organizations', example('organizations.query'), input),
	);
	await expect(api.organizations.query(input)).resolves.toHaveProperty(
		'organizations',
	);
});

it('posts an organization-list soft-delete and restore with explicit booleans', async () => {
	fetchMock
		.mockImplementationOnce(
			wire(
				'POST',
				'/v9/organization-lists/14/deleted',
				{ id: 14, deleted: true },
				{ deleted: true },
			),
		)
		.mockImplementationOnce(
			wire(
				'POST',
				'/v9/organization-lists/14/deleted',
				{ id: 14, deleted: false },
				{ deleted: false },
			),
		);
	await expect(
		api.organizationLists.setDeleted({ list_id: 14, deleted: true }),
	).resolves.toMatchObject({ deleted: true });
	await expect(
		api.organizationLists.setDeleted({ list_id: 14, deleted: false }),
	).resolves.toMatchObject({ deleted: false });
});

it('forwards explicit null to clear priority signal relevance', async () => {
	fetchMock.mockImplementationOnce(
		wire(
			'POST',
			'/v9/signals/priority/14/relevance',
			{ id: 14, is_relevant: null },
			{ is_relevant: null },
		),
	);
	await expect(
		api.signals.setRelevance({ item_id: 14, is_relevant: null }),
	).resolves.toMatchObject({ is_relevant: null });
});

it('rejects nested unknown fields and file export options before fetch', async () => {
	await expect(
		api.organizations.query({
			organizations: [
				{ url: 'https://www.vanta.com', arbitrary: true } as never,
			],
			select: {},
		}),
	).rejects.toThrow('Invalid Sumble input');
	await expect(
		api.people.enrich({
			people: [{ person_id: 177409621 }],
			file_name: 'people.csv',
		} as never),
	).rejects.toThrow('Invalid Sumble input');
	expect(fetchMock).not.toHaveBeenCalled();
});

it('strips existing file artifacts and signed links from conversation reads', async () => {
	const conversationId = '019980d2-bc85-7571-9d60-7bc1d3084249';
	fetchMock.mockImplementationOnce(
		wire('GET', `/v9/conversations/${conversationId}`, {
			id: conversationId,
			messages: [
				{
					role: 'assistant',
					text: 'Your report is ready.',
					files: [{ download_url: 'https://files.example.com/signed' }],
				},
			],
		}),
	);
	const result = await api.conversations.get({
		conversation_id: conversationId,
	});
	expect(result.messages).toEqual([
		{ role: 'assistant', text: 'Your report is ready.' },
	]);
});

it(
	'retries the documented uncharged timeout on a read',
	async () => {
		const data = {
			detail:
				'The request took longer than 55 seconds and was stopped. No credits were charged. Retry it, or send fewer items per request.',
			type: 'request_timeout',
		};
		const path = '/v9/documentation/search?query=organization+filters';
		fetchMock
			.mockImplementationOnce(
				wire('GET', path, data, undefined, {
					status: 504,
					headers: { 'Retry-After': '0' },
				}),
			)
			.mockImplementationOnce(wire('GET', path, { results: [] }));
		await expect(
			api.documentation.search({ query: 'organization filters' }),
		).resolves.toEqual({ results: [] });
		expect(fetchMock).toHaveBeenCalledTimes(2);
	},
	process.env.CI ? 10_000 : 5_000,
);

it('preserves validation locations, types and messages without unsafe input echoes', async () => {
	fetchMock.mockImplementationOnce(
		wire(
			'GET',
			'/v9/documentation/search?query=Acme+Company',
			{
				detail: [
					{
						loc: ['query', 'query'],
						msg: 'Invalid query: Acme+Company',
						type: 'value_error',
						input: 'Acme Company',
					},
				],
			},
			undefined,
			{ status: 422 },
		),
	);
	const error = await api.documentation
		.search({ query: 'Acme Company' })
		.catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		status: 422,
		body: {
			detail: [
				{
					loc: ['query', 'query'],
					msg: 'Invalid query: [REDACTED]',
					type: 'value_error',
				},
			],
		},
	});
});

it('retains pending status and timing while dropping download fields', async () => {
	fetchMock.mockImplementationOnce(
		wire(
			'GET',
			'/v9/organizations/1726684/intelligence-brief',
			{
				organization_id: 1726684,
				status: 'pending',
				download_url: 'https://cdn.example.test/signed',
			},
			undefined,
			{ status: 202, headers: { 'Retry-After': '12' } },
		),
	);
	const result = await api.organizations.getIntelligenceBrief({
		organization_id: 1726684,
	});
	expect(result).toMatchObject({ retryAfterSeconds: 12, status: 'pending' });
	expect(result).not.toHaveProperty('download_url');
});

it('checks the completed brief type on a 200 response', async () => {
	fetchMock.mockImplementationOnce(
		wire('GET', '/v9/organizations/1726684/intelligence-brief', { body: 42 }),
	);
	await expect(
		api.organizations.getIntelligenceBrief({ organization_id: 1726684 }),
	).rejects.toThrow(/Invalid Sumble response/);
});

it('ignores an undefined field when polling person enrichment', async () => {
	const request_id = 'd84b8f9a-4cd3-4937-91a1-aa0f57f073fc';
	fetchMock.mockImplementationOnce(
		wire(
			'POST',
			'/v9/people',
			{ request_id, status: 'pending' },
			{ request_id },
		),
	);
	await expect(
		api.people.enrich({ request_id, limit: undefined }),
	).resolves.toHaveProperty('status', 'pending');
});

it('rejects mixed structured and plain-language job queries locally', async () => {
	await expect(
		api.jobs.query({
			filter: {
				query: { query: 'country:US' },
				search: { query: 'engineering' },
			},
			select: {},
		}),
	).rejects.toThrow(/Invalid Sumble input/);
	expect(fetchMock).not.toHaveBeenCalled();
});

it('does not expose the JSON-escaped content of a support message', async () => {
	const message = 'The contact "Jane Doe" is duplicated';
	fetchMock.mockImplementationOnce(
		wire(
			'POST',
			'/v9/support',
			{ detail: `Invalid message: ${JSON.stringify(message)}` },
			{ message },
			{ status: 400 },
		),
	);
	await expect(api.support.submitRequest({ message })).rejects.toMatchObject({
		status: 400,
		message: 'Sumble HTTP 400: Invalid message: "[REDACTED]"',
	});
});

it('lists conversation summaries with a next page', async () => {
	const response = { conversations: [], next_page: 2 };
	fetchMock.mockImplementationOnce(
		wire('GET', '/v9/conversations?page=1', response),
	);
	await expect(api.conversations.list({ page: 1 })).resolves.toEqual(response);
});

it('reads an event with its selected people', async () => {
	const body = {
		filter: { job_functions: ['Engineering'], job_levels: ['VP', 'Director'] },
	};
	fetchMock.mockImplementationOnce(
		wire(
			'POST',
			'/v9/events/6',
			{
				id: 'evt-6',
				event: { id: 6 },
				total_people: 0,
				credits_used: 0,
				credits_remaining: 50,
			},
			body,
		),
	);
	await expect(
		api.events.get({ event_id: 6, ...body }),
	).resolves.toHaveProperty('event.id', 6);
});

it('searches for events with location and sorting filters', async () => {
	const body = {
		filter: { locations: ['US:California'] },
		order_by_column: 'date' as const,
	};
	fetchMock.mockImplementationOnce(
		wire(
			'POST',
			'/v9/events',
			{
				id: 'events-1',
				events: [],
				total: 0,
				has_icp: false,
				credits_used: 0,
				credits_remaining: 50,
			},
			body,
		),
	);
	await expect(api.events.search(body)).resolves.toHaveProperty('events', []);
});

it('sends a data correction to the documented support endpoint', async () => {
	const body = {
		url: 'https://sumble.com/orgs/vanta',
		message: 'The company name on this page is outdated.',
	};
	fetchMock.mockImplementationOnce(
		wire(
			'POST',
			'/v9/support/data-quality',
			{ message: 'Request received' },
			body,
		),
	);
	await expect(api.support.reportDataQuality(body)).resolves.toHaveProperty(
		'message',
		'Request received',
	);
});

it('sends a support request to the documented route', async () => {
	const body = { message: 'Where can I review my API credit usage?' };
	fetchMock.mockImplementationOnce(
		wire('POST', '/v9/support', { message: 'Request received' }, body),
	);
	await expect(api.support.submitRequest(body)).resolves.toHaveProperty(
		'message',
		'Request received',
	);
});

it('queries teams using organization and attribute filters', async () => {
	const body = {
		filter: { organization_ids: [1726684] },
		select: { attributes: ['jobs_count' as const] },
		limit: 10,
	};
	fetchMock.mockImplementationOnce(
		wire(
			'POST',
			'/v9/teams',
			{
				id: 'teams-1',
				teams: [],
				total: 0,
				credits_used: 0,
				credits_remaining: 50,
			},
			body,
		),
	);
	await expect(api.teams.query(body)).resolves.toHaveProperty(
		'credits_remaining',
		50,
	);
});
