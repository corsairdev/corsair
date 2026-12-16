import { leadsforgeEndpointsNested as api } from './endpoints/catalog';
import { getLeadsforgeOutputSchema } from './endpoints/openapi-schema';
import type { LeadsforgeContext } from './index';
import { leadsforge } from './index';
import responseExamples from './response-examples.json';

const key = 'mock-leadsforge-key';
const context = { key, options: {} } as LeadsforgeContext;
const fetchMock = jest.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>();
const jobID = '5f1c2e3a-0b1d-4c2e-9f3a-1b2c3d4e5f60';
const personID = '6f1e2d3c-4b5a-5968-8776-a5b4c3d2e1f0';
const linkedinURL = 'https://www.linkedin.com/in/example-profile';
const companyUrl = 'https://www.linkedin.com/company/hubspot';

function reply(body: unknown, status = 200, headers?: Record<string, string>) {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), { status, headers }),
	);
}

function expectRequest(
	path: string,
	method: 'GET' | 'POST',
	body?: object,
	idempotencyKey?: string,
) {
	const [url, request] = fetchMock.mock.calls.at(-1) ?? [];
	const actual = new URL(String(url));
	const expected = new URL(`https://api.leadsforge.ai/public${path}`);
	actual.searchParams.sort();
	expected.searchParams.sort();
	expect(actual.href).toBe(expected.href);
	expect(request).toMatchObject({
		method,
		headers: {
			Authorization: key,
			...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
		},
	});
	if (body) expect(JSON.parse(String(request?.body))).toEqual(body);
	else expect(request?.body).toBeUndefined();
}

beforeEach(() => {
	fetchMock.mockReset();
	fetchMock.mockRejectedValue(new Error('Unexpected vendor request'));
	jest.spyOn(globalThis, 'fetch').mockImplementation(fetchMock);
});

afterEach(() => jest.restoreAllMocks());

it('sends the raw API key and reads account-specific prices', async () => {
	const balance = {
		availableCredits: 150,
		reservedCredits: 25,
		emailEnrichmentPrice: 1,
		phoneNumberEnrichmentPrice: 10,
	};
	reply(balance);
	expect(await api.account.getBalance(context, {})).toEqual(balance);
	expectRequest('/v1/balance', 'GET');
});

it('sends the documented nested search filters and pages by cursor only', async () => {
	const filters = {
		limit: 100,
		leadJobTitles: { include: ['Head of Sales'] },
		companyLocations: { include: ['Germany'] },
		companyEmployeeNumberRange: { min: 11, max: 200 },
		maxContactsPerCompany: 3,
	};
	const page = {
		leads: [{ id: personID, company: null, location: null }],
		cursor: 'page+2==',
	};
	reply(page);
	expect(await api.search.findPeople(context, filters)).toEqual(page);
	expectRequest('/v1/search', 'POST', filters);
	reply({ leads: [] });
	await api.search.findPeople(context, {
		cursor: 'page+2==',
		limit: undefined,
	});
	expectRequest('/v1/search?cursor=page%2B2%3D%3D', 'POST');
});

it('counts filtered leads without a per-page limit', async () => {
	const filters = { companyDomains: { include: ['salesforge.ai'] } };
	reply({ totalCount: 42, warnings: [] });
	await expect(
		api.search.countPeople(context, filters),
	).resolves.toHaveProperty('totalCount', 42);
	expectRequest('/v1/search/count', 'POST', filters);
});

it('uses the documented synchronous contact shape', async () => {
	reply({
		status: 'succeeded',
		channel: 'email',
		personID,
		email: 'jane@example.test',
	});
	await expect(
		api.enrichment.findEmail(context, { linkedinURL }),
	).resolves.toHaveProperty('email', 'jane@example.test');
	expectRequest('/v1/enrichment/email', 'POST', { linkedinURL });
});

it.each([
	['emails', 'email', api.enrichment.startEmails],
	['phones', 'phone', api.enrichment.startPhones],
	['linkedin', 'linkedin', api.enrichment.startLinkedIn],
] as const)(
	'starts a bounded %s job with idempotency and polls its results',
	async (route, channel, start) => {
		const body = {
			people: [{ linkedinURL, externalID: 'crm-42' }],
			clientRequestID: 'crm-import-42',
		};
		reply(
			{
				jobID,
				channel,
				status: 'in_progress',
				reservedCredits: 25,
				webhookURL: 'https://hooks.example.test/private',
			},
			202,
		);
		const started = await start(context, {
			...body,
			idempotencyKey: 'import-42',
		});
		expect(started).toMatchObject({ jobID, reservedCredits: 25 });
		expect(started).not.toHaveProperty('webhookURL');
		expectRequest(`/v1/enrichment/${route}`, 'POST', body, 'import-42');
		reply({ jobID, channel, status: 'completed', consumedCredits: 1 });
		await expect(
			api.enrichment.getJob(context, { jobID }),
		).resolves.toMatchObject({ consumedCredits: 1 });
		expectRequest(`/v1/enrichment/jobs/${jobID}`, 'GET');
		reply({
			jobID,
			limit: 10,
			offset: 0,
			total: 1,
			results: [{ jobID, personID, status: 'succeeded' }],
		});
		await expect(
			api.enrichment.listResults(context, { jobID, limit: 10, offset: 0 }),
		).resolves.toHaveProperty('results.0.personID', personID);
		expectRequest(
			`/v1/enrichment/jobs/${jobID}/results?limit=10&offset=0`,
			'GET',
		);
	},
);

it('sends domains and filters to both lookalike endpoints', async () => {
	const domains = { domains: ['salesforge.ai'], employeeRanges: ['11-50'] };
	reply({ companies: [], page: 1, totalCount: 0, totalPages: 0 });
	await api.lookalikes.preview(context, domains);
	expectRequest('/v1/lookalikes/preview', 'POST', domains);
	const page = { ...domains, page: 1, pageSize: 10 };
	reply({ companies: [], page: 1, totalCount: 0, totalPages: 0 });
	await api.lookalikes.search(context, {
		...page,
		idempotencyKey: 'lookalikes-1',
	});
	expectRequest('/v1/lookalikes/search', 'POST', page, 'lookalikes-1');
});

it('starts both versions of the follower job on their own routes', async () => {
	reply({ jobID, status: 'in_progress', reservedCredits: 10 }, 202);
	await expect(
		api.followers.start(context, { linkedinUrl: companyUrl, limit: 10 }),
	).resolves.toHaveProperty('jobID', jobID);
	expectRequest('/v1/company-followers/search', 'POST', {
		linkedinUrl: companyUrl,
		limit: 10,
	});
	reply({ jobID, status: 'in_progress', companyUrl }, 202);
	await expect(
		api.followersV2.start(context, { companyUrl, limit: 10 }),
	).resolves.toHaveProperty('jobID', jobID);
	expectRequest('/v2/company-followers/search', 'POST', {
		companyUrl,
		limit: 10,
	});
});

it('drafts v2 audience filters without starting an export', async () => {
	const body = { description: 'VPs of engineering in Germany' };
	reply({ icpFilters: [], assumptions: [] });
	await expect(
		api.followersV2.draftFilters(context, body),
	).resolves.toHaveProperty('icpFilters', []);
	expectRequest('/v2/company-followers/filters/draft', 'POST', body);
});

it('starts a maps discovery job and retains the job result count', async () => {
	const body = {
		lat: 40.758,
		lng: -73.9855,
		radiusKm: 5,
		limit: 100,
		categories: ['dentist', 'dental clinic'],
	};
	reply({ jobID, status: 'in_progress', limit: 100, foundCount: 0 }, 202);
	await expect(api.maps.startSearch(context, body)).resolves.toMatchObject({
		jobID,
		foundCount: 0,
	});
	expectRequest('/v1/maps-discovery/search', 'POST', body);
});

it('counts and starts a Sales Navigator search only with an explicit limit', async () => {
	const salesnavUrl =
		'https://www.linkedin.com/sales/search/people?keywords=cto';
	reply({ count: 42 });
	await expect(
		api.salesNavigator.count(context, { salesnavUrl }),
	).resolves.toHaveProperty('count', 42);
	expectRequest('/v1/salesnav/total-count', 'POST', { salesnavUrl });
	reply({ jobID, status: 'in_progress' }, 202);
	await api.salesNavigator.start(context, { salesnavUrl, limit: 20 });
	expectRequest('/v1/salesnav/jobs', 'POST', { salesnavUrl, limit: 20 });
});

it('preserves the documented validation messages and excludes echoed credentials', async () => {
	reply(
		{
			message: 'invalid request body',
			code: 'bad_request',
			data: { validations: ['limit is a required field', `key: ${key}`] },
		},
		400,
	);
	await expect(
		api.search.findPeople(context, { limit: 10 }),
	).rejects.toMatchObject({
		status: 400,
		body: {
			code: 'bad_request',
			message: 'invalid request body',
			data: { validations: ['limit is a required field', 'key: [REDACTED]'] },
		},
	});
});

it('retries a 429 rejection with the same idempotency key, then stops on an empty 503', async () => {
	reply({ message: 'rate limited', code: 'rate_limited' }, 429, {
		'Retry-After': '0',
	});
	fetchMock.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.enrichment.startEmails(context, {
			people: [{ linkedinURL }],
			idempotencyKey: 'request-42',
		}),
	).rejects.toMatchObject({
		status: 503,
		message: expect.stringContaining(
			'Retry with the same idempotencyKey you sent.',
		),
	});
	expect(fetchMock).toHaveBeenCalledTimes(2);
	for (const [, request] of fetchMock.mock.calls) {
		expect(request?.headers).toMatchObject({ 'Idempotency-Key': 'request-42' });
	}
});

it('fails fast on insufficient credits', async () => {
	reply({ message: 'insufficient credits', code: 'insufficient_credits' }, 402);
	await expect(
		api.enrichment.findEmail(context, { personID }),
	).rejects.toMatchObject({
		status: 402,
		body: { code: 'insufficient_credits' },
	});
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('never uses the default account key for another tenant', async () => {
	const buildKey = leadsforge({ key }).keyBuilder;
	const tenant = {
		authType: 'api_key',
		options: {},
		tenantId: 'another-tenant',
		keys: { get_api_key: async () => null },
	};
	await expect(
		buildKey?.(
			tenant as Parameters<NonNullable<typeof buildKey>>[0],
			'endpoint',
		),
	).rejects.toThrow();
});

it('calls the synchronous phone endpoint and returns the documented number field', async () => {
	reply({
		status: 'succeeded',
		channel: 'phone',
		personID,
		phoneNumber: '+12025550123',
	});
	await expect(
		api.enrichment.findPhone(context, { personID }),
	).resolves.toHaveProperty('phoneNumber', '+12025550123');
	expectRequest('/v1/enrichment/phone', 'POST', { personID });
});

it('preserves a documented error code that happens to match a request value', async () => {
	reply(
		{
			code: 'bad_request',
			message: 'Invalid request',
			data: { validations: ['Duplicate clientRequestID bad_request'] },
		},
		400,
	);
	await expect(
		api.enrichment.startEmails(context, {
			personIDs: [personID],
			clientRequestID: 'bad_request',
		}),
	).rejects.toMatchObject({
		status: 400,
		body: {
			code: 'bad_request',
			data: { validations: ['Duplicate clientRequestID [REDACTED]'] },
		},
	});
});

it('starts owner enrichment with capped business IDs and a generated idempotency key', async () => {
	const args = {
		searchJobID: '5f1c2e3a-0b1d-4c2e-9f3a-1b2c3d4e5f60',
		businessIDs: ['3c1a2b4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d'],
		maxResults: 3,
		wantEmail: true,
	};
	reply(
		{ jobID: '7c2e4a1b-9d3f-4e6a-8b5c-0f1e2d3c4b5a', status: 'in_progress' },
		202,
	);
	await expect(
		api.maps.startOwnerEnrichment(context, args),
	).resolves.toHaveProperty('jobID');
	expectRequest('/v1/maps-discovery/enrich-owners', 'POST', args);
	expect(fetchMock.mock.calls[0]?.[1]?.headers).toMatchObject({
		'Idempotency-Key': expect.stringMatching(/^[a-f0-9-]{36}$/),
	});
	await expect(
		api.maps.startOwnerEnrichment(context, {
			...args,
			businessIDs: Array.from({ length: 26 }, () => args.businessIDs[0]!),
		}),
	).rejects.toThrow('<=25');
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('returns the generated job idempotency key on an ambiguous network failure', async () => {
	fetchMock.mockRejectedValueOnce(new Error('timeout'));
	const error = await api.enrichment
		.startEmails(context, { people: [{ linkedinURL }] })
		.catch((failure: Error) => failure);
	const headers = new Headers(fetchMock.mock.calls[0]?.[1]?.headers);
	const sent = headers.get('Idempotency-Key');
	expect(sent).toMatch(/^[a-f0-9-]{36}$/);
	expect((error as Error).message).toContain(`idempotencyKey ${sent}`);
});

it('reports cursor misuse and accepted input fields before sending anything', async () => {
	await expect(
		api.search.findPeople(context, { cursor: 'cursor', limit: 100 }),
	).rejects.toThrow('Send only the cursor when paging an existing search');
	const error = await api.search
		.findPeople(context, { leadJobTitle: ['CEO'] } as never)
		.catch((failure: Error) => failure);
	expect((error as Error).message).toContain('this operation takes');
	expect((error as Error).message).not.toContain('leadJobTitle:');
	expect(fetchMock).not.toHaveBeenCalled();
});

it('preserves a 429 Retry-After beyond the wait cap', async () => {
	reply({ message: 'rate limited', code: 'rate_limited' }, 429, {
		'Retry-After': '120',
	});
	await expect(api.search.countPeople(context, {})).rejects.toMatchObject({
		status: 429,
		retryAfter: 120000,
	});
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('parses a response for every route using the vendor field examples', () => {
	expect(responseExamples).toHaveLength(52);
	for (const { id, body } of responseExamples)
		expect(
			getLeadsforgeOutputSchema(id).safeParse(body).error?.issues ?? [],
		).toEqual([]);
});

it('backs off on a concurrent-job 429 without Retry-After and retains the job key', async () => {
	reply({ message: 'Too many concurrent jobs', code: 'rate_limited' }, 429);
	reply(
		{ jobID: '7c2e4a1b-9d3f-4e6a-8b5c-0f1e2d3c4b5a', status: 'in_progress' },
		202,
	);
	await expect(
		api.enrichment.startEmails(context, { people: [{ linkedinURL }] }),
	).resolves.toHaveProperty('jobID');
	expect(fetchMock).toHaveBeenCalledTimes(2);
	expect(
		new Headers(fetchMock.mock.calls[0]?.[1]?.headers).get('Idempotency-Key'),
	).toBe(
		new Headers(fetchMock.mock.calls[1]?.[1]?.headers).get('Idempotency-Key'),
	);
}, 10_000);

it.each([
	['{', '{'],
	['[]', []],
	['<html><body>Accepted</body></html>', '<html><body>Accepted</body></html>'],
	['', ''],
])(
	'returns a landed start and its retry key when a 202 body cannot be used: %s',
	async (body, raw) => {
		fetchMock.mockResolvedValueOnce(new Response(body, { status: 202 }));
		// The job was accepted: a throw would invite a second, billed start (Y90).
		const result = await api.enrichment.startEmails(context, {
			people: [{ linkedinURL }],
		});
		const sent = new Headers(fetchMock.mock.calls[0]?.[1]?.headers).get(
			'Idempotency-Key',
		);
		expect(sent).toMatch(/^[a-f0-9-]{36}$/);
		expect(result).toEqual({ status: 202, raw, idempotencyKey: sent });
		expect(fetchMock).toHaveBeenCalledTimes(1);
	},
);

it('returns the generated idempotency key on success', async () => {
	reply({ jobID, status: 'in_progress' }, 202);
	const result = await api.enrichment.startEmails(context, {
		people: [{ linkedinURL }],
	});
	const sent = new Headers(fetchMock.mock.calls[0]?.[1]?.headers).get(
		'Idempotency-Key',
	);
	expect(result.idempotencyKey).toBe(sent);
});

it('does not echo a caller-supplied idempotency key in a landed start', async () => {
	fetchMock.mockResolvedValueOnce(new Response('{', { status: 202 }));
	const result = await api.enrichment.startEmails(context, {
		people: [{ linkedinURL }],
		idempotencyKey: 'caller-private-retry-key',
	});
	expect(result).toEqual({ status: 202, raw: '{' });
});

it('keeps enum guidance and a bare ten-digit code in a vendor reason', async () => {
	reply(
		{ message: 'Status may be completed or failed. Reference 1234567890.' },
		400,
	);
	await expect(
		api.enrichment.listJobs(context, { limit: 10, status: 'completed' }),
	).rejects.toThrow('Status may be completed or failed. Reference 1234567890.');
});

it('preserves whole numbers and the support address in provider reasons', async () => {
	reply(
		{
			message: 'Radius must be between 0 and 40,000 meters; got 5000 at 40.0.',
		},
		400,
	);
	await expect(
		api.maps.startSearch(context, {
			lat: 40,
			lng: -74,
			radiusKm: 5,
			limit: 10,
			categories: ['dentist'],
		}),
	).rejects.toThrow(
		'Leadsforge HTTP 400: Radius must be between 0 and 40,000 meters; got 5000 at 40.0.',
	);
	reply({ message: 'Contact hey@salesforge.ai about salesforge.ai.' }, 400);
	await expect(
		api.enrichment.startEmails(context, {
			people: [
				{
					firstName: 'Jane',
					lastName: 'Smith',
					companyDomain: 'salesforge.ai',
				},
			],
		}),
	).rejects.toThrow(
		// The bare host is Leadsforge's own (Y97 addendum).
		'Leadsforge HTTP 400: Contact hey@salesforge.ai about salesforge.ai.',
	);
	reply(
		{
			message:
				'Jane Smith at salesforge.ai is unknown: see https://docs.salesforge.ai/errors.',
		},
		400,
	);
	await expect(
		api.enrichment.startEmails(context, {
			people: [
				{
					firstName: 'Jane',
					lastName: 'Smith',
					companyDomain: 'salesforge.ai',
				},
			],
		}),
	).rejects.toThrow(
		'Leadsforge HTTP 400: [REDACTED] [REDACTED] at salesforge.ai is unknown: see https://docs.salesforge.ai/errors.',
	);
});

it.each([
	[
		'an identifier',
		() =>
			api.enrichment.findEmail(context, {
				linkedinURL,
				externalID: ' ',
			} as never),
	],
	[
		'a person name',
		() =>
			api.enrichment.startEmails(context, {
				people: [{ linkedinURL, firstName: ' ', lastName: ' ' }],
			}),
	],
])(
	'keeps the vendor reason whole when %s is a lone space',
	async (_label, call) => {
		reply({ message: 'Name O is invalid: (a, b) - retry.' }, 400);
		await expect(call()).rejects.toThrow(
			'Leadsforge HTTP 400: Name O is invalid: (a, b) - retry.',
		);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	},
);
