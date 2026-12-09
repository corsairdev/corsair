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

const testKey = process.env.SUMBLE_API_KEY;
(testKey ? it : it.skip)(
	'runs a free live Sumble documentation search',
	async () => {
		jest.restoreAllMocks();
		const live = createCorsair({ plugins: [sumble({ key: testKey })] }).sumble;
		await expect(
			live.api.documentation.search({
				query: 'organization filters',
				limit: 1,
			}),
		).resolves.toHaveProperty('results');
	},
);
