import { runInNewContext } from 'node:vm';
import { createCorsair } from 'corsair/core';
import { downloadPublicFile } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { fiberai } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

jest.mock('corsair/http', () => ({
	...jest.requireActual<typeof import('corsair/http')>('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

const key = 'mock-fiber-key';
const { api } = createCorsair({ plugins: [fiberai({ key })] }).fiberai;
let mock: jest.SpyInstance<ReturnType<typeof fetch>, Parameters<typeof fetch>>;

beforeEach(() => {
	mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected fetch in a build-only test'));
});
afterEach(() => jest.restoreAllMocks());

function wire(method: string, path: string, output: unknown, body?: unknown) {
	return async (url: string | URL | Request, init?: RequestInit) => {
		expect(String(url)).toBe(`https://api.fiber.ai${path}`);
		expect(init?.method).toBe(method);
		expect(init?.redirect).toBe('manual');
		expect(new Headers(init?.headers).get('x-api-key')).toBe(key);
		if (body) expect(JSON.parse(String(init?.body))).toEqual(body);
		else expect(init?.body).toBeUndefined();
		return Response.json(output);
	};
}

it('reads the credit balance through x-api-key and preserves the charge metadata', async () => {
	const result = {
		output: [{ available: 100, used: 0, max: 100 }],
		chargeInfo: { method: 'charged-now', creditsCharged: 0 },
	};
	mock.mockImplementationOnce(wire('GET', '/v1/get-org-credits', result));
	await expect(api.account.getOrgCredits({})).resolves.toEqual(result);
});

it('sends nested company query filters as JSON without duplicating the key', async () => {
	const input = {
		searchParams: {
			exactCompanyV2: {
				anyOf: [{ identifier: 'domain' as const, domain: 'google.com' }],
			},
		},
		pageSize: 5,
	};
	const result = {
		output: { data: [], nextCursor: null },
		chargeInfo: { method: 'charged-now', creditsCharged: 0 },
	};
	mock.mockImplementationOnce(
		wire('POST', '/v1/company-search', result, input),
	);
	await expect(api.search.companySearch(input)).resolves.toMatchObject(result);
});

it('starts a batch and polls with the same task ID', async () => {
	const input = {
		personDetails: [
			{ linkedinUrl: { value: 'https://www.linkedin.com/in/williamhgates' } },
		],
	};
	const taskId = 'task_1a2b3c4d';
	mock
		.mockImplementationOnce(
			wire(
				'POST',
				'/v1/contact-details/batch/start',
				{
					output: { taskId, numPeopleEnqueued: 1 },
					chargeInfo: { method: 'charging-later' },
				},
				input,
			),
		)
		.mockImplementationOnce(
			wire(
				'POST',
				'/v1/contact-details/batch/poll',
				{
					output: { status: 'in_progress' },
					chargeInfo: { method: 'charged-now', creditsCharged: 0 },
				},
				{ taskId, take: 100 },
			),
		);
	await expect(
		api.contactDetails.startBatchContactDetails(input),
	).resolves.toMatchObject({ output: { taskId } });
	await expect(
		api.contactDetails.pollBatchContactDetails({ taskId }),
	).resolves.toHaveProperty('output');
	expect(mock).toHaveBeenCalledTimes(2);
});

it('drops signed download URLs and nested credentials while preserving charge totals', async () => {
	const data = {
		output: [
			{
				available: 100,
				apiKey: 'mock-hidden-response-key',
				downloadUrl: 'https://files.example.com/signed',
			},
		],
		chargeInfo: { method: 'charged-now', creditsCharged: 0 },
	};
	mock.mockImplementationOnce(wire('GET', '/v1/get-org-credits', data));
	await expect(api.account.getOrgCredits({})).resolves.toEqual({
		output: [{ available: 100 }],
		chargeInfo: data.chargeInfo,
	});
});

it.each([
	['companies', 'COMPANY_GENERIC_CSV', api.audiences.exportCompanies],
	['prospects', 'PROSPECT_GENERIC_CSV', api.audiences.exportProspects],
] as const)(
	'requests email delivery for a %s CSV export',
	async (kind, format, sendExport) => {
		const input = { audienceId: 'aud_1a2b3c4d', format };
		await expect(sendExport(input as never)).rejects.toThrow('userEmail');
		expect(mock).not.toHaveBeenCalled();

		const userEmail = 'exports@example.com';
		const output = {
			output: {
				message: 'Export started',
				estimatedRows: 85,
				maxRowsAllowed: 1000,
			},
		};
		mock.mockImplementationOnce(
			wire('POST', `/v1/audiences/aud_1a2b3c4d/export/${kind}`, output, {
				format,
				userEmail,
				...(kind === 'prospects' ? { onlyWithContacts: false } : {}),
			}),
		);
		await expect(sendExport({ ...input, userEmail })).resolves.toMatchObject(
			output,
		);
	},
);

it('rejects unknown nested filters locally before a charged search', async () => {
	await expect(
		api.search.companySearch({
			searchParams: { unrelatedFilter: true } as never,
		}),
	).rejects.toThrow('Invalid');
	expect(mock).not.toHaveBeenCalled();
});

it(
	'honors a short Retry-After and preserves the rate error when the limit is longer',
	async () => {
		const error = { message: 'Rate limit exceeded' };
		mock
			.mockResolvedValueOnce(
				Response.json(error, { status: 429, headers: { 'Retry-After': '0' } }),
			)
			.mockResolvedValueOnce(Response.json({ output: [] }))
			.mockResolvedValueOnce(
				Response.json(error, { status: 429, headers: { 'Retry-After': '61' } }),
			);
		await expect(api.account.getOrgCredits({})).resolves.toMatchObject({
			output: [],
		});
		await expect(api.account.getOrgCredits({})).rejects.toMatchObject({
			status: 429,
			retryAfter: 61000,
			body: { detail: error.message },
		});
	},
	process.env.CI ? 10_000 : 5_000,
);

it('uses the documented analysis window when fetching talent flow rivals', async () => {
	const timeout = jest.spyOn(AbortSignal, 'timeout');
	const body = {
		company: {
			identifier: 'linkedinUrl' as const,
			value: 'https://www.linkedin.com/company/google',
		},
		dateRange: {},
	};
	mock.mockImplementationOnce(
		wire(
			'POST',
			'/v1/talent-flow/rivals',
			{ output: {} },
			{ ...body, numCompaniesPerSide: 10 },
		),
	);
	await api.companyInfo.getTalentFlowRivals(body);
	expect(timeout).toHaveBeenCalledWith(270_000);
});

it('sends a school filter on a stealth founders search', async () => {
	const body = {
		stealthConfig: { mode: 'in-stealth' as const },
		searchParams: {
			educationV2: {
				anyOf: [
					{
						school: {
							exact: {
								anyOf: [
									{ identifier: 'domain' as const, domain: 'harvard.edu' },
								],
							},
						},
					},
				],
			},
		},
	};
	mock.mockImplementationOnce(
		wire(
			'POST',
			'/v1/stealth-founders/search',
			{ output: { data: [] } },
			{
				...body,
				pageSize: 25,
				searchParams: {
					...body.searchParams,
					getDetailedEducation: false,
					getDetailedWorkExperience: false,
				},
			},
		),
	);
	await expect(api.stealth.stealthFoundersSearch(body)).resolves.toHaveProperty(
		'output.data',
		[],
	);
});

it('enforces the 25-entry caps on both profile URLs and company IDs', async () => {
	await expect(
		api.profileInfo.bulkProfilePic({
			linkedinUrls: Array.from(
				{ length: 26 },
				() => 'https://www.linkedin.com/in/williamhgates',
			),
		}),
	).rejects.toThrow(/linkedinUrls.*<=25/);
	await expect(
		api.companyInfo.bulkCompanyLogos({
			companiesIdentifier: {
				type: 'liOrgIds',
				liOrgIds: Array.from({ length: 26 }, (_, i) => String(i)),
			},
		}),
	).rejects.toThrow(/companiesIdentifier.*<=25/);
	expect(mock).not.toHaveBeenCalled();
});

it('rejects a tracker rule typo locally', async () => {
	await expect(
		api.tracker.previewTrackerSignal({
			config: {
				type: 'new_funding_round',
				entityType: 'company',
				minAmount: 'abc',
			},
		} as never),
	).rejects.toThrow(/config: 1 unknown field; config takes .*minAmountUsd/);
	expect(mock).not.toHaveBeenCalled();
});

it('keeps allowed enum labels, Fastify advice and credit metadata in vendor errors', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json(
				{
					message: 'Allowed values: COMPANY, PROFILE.',
					statusCode: 400,
					error: 'Bad Request',
					advice: ['Choose the entity type that matches the submitted URL.'],
				},
				{ status: 400 },
			),
		)
		.mockResolvedValueOnce(
			Response.json(
				{
					message: 'Not enough credits',
					outOfCreditsAlert: {
						availableCredits: 3,
						message: 'Add more credits',
					},
					reason: 'CREDITS_EXHAUSTED',
				},
				{ status: 402 },
			),
		);
	await expect(
		api.liveFetch.startBatchLiveEnrich({
			type: 'COMPANY',
			identifiers: ['https://www.linkedin.com/company/google'],
		} as never),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('Allowed values: COMPANY, PROFILE.'),
		body: {
			advice: ['Choose the entity type that matches the submitted URL.'],
		},
	});
	await expect(api.account.getOrgCredits({})).rejects.toMatchObject({
		status: 402,
		message: expect.stringContaining('Available credits: 3'),
		body: {
			reason: 'CREDITS_EXHAUSTED',
			outOfCreditsAlert: { availableCredits: 3 },
		},
	});
});

it('classifies the invalid credential error as authentication', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ message: 'Invalid API key provided!' }, { status: 403 }),
	);
	const error = await api.account
		.getOrgCredits({})
		.catch((failure: Error) => failure);
	expect(error).toMatchObject({ status: 403 });
	expect(errorHandlers.AUTH_ERROR.match(error as Error)).toBe(true);
});

it('masks the callback URL on webhook endpoint reads and updates, including HTTP 202', async () => {
	const endpointId = 'ep_example';
	const endpoint = {
		id: endpointId,
		url: 'https://hooks.example.com/private/key?token=synthetic',
	};
	mock
		.mockResolvedValueOnce(Response.json({ output: { endpoints: [endpoint] } }))
		.mockResolvedValueOnce(Response.json({ output: endpoint }))
		.mockResolvedValueOnce(
			Response.json(
				{ output: endpoint },
				{ status: 202, headers: { 'Retry-After': '5' } },
			),
		);
	await expect(api.webhooks.listWebhookEndpoints({})).resolves.toMatchObject({
		output: { endpoints: [{ url: 'https://hooks.example.com/redacted' }] },
	});
	await expect(
		api.webhooks.getWebhookEndpoint({ endpointId }),
	).resolves.toMatchObject({
		output: { url: 'https://hooks.example.com/redacted' },
	});
	await expect(
		api.webhooks.updateWebhookEndpoint({
			endpointId,
			url: 'https://hooks.example.com/incoming',
		} as never),
	).resolves.toMatchObject({
		output: { url: 'https://hooks.example.com/redacted' },
		retryAfterSeconds: 5,
	});
});

it('sends a 100-member cap only for dynamic tracker lists', async () => {
	const input = { name: 'SaaS company changes', refreshIntervalDays: 1 };
	const response = { output: {} };
	mock.mockImplementationOnce(
		wire('POST', '/v1/tracker/company-lists', response, {
			...input,
			companySearchParams: {},
			maxDynamicMembers: 100,
		}),
	);
	mock.mockImplementationOnce(
		wire('POST', '/v1/tracker/person-lists', response, input),
	);
	await api.tracker.createTrackerCompanyList({
		...input,
		companySearchParams: {},
	});
	await api.tracker.createTrackerPersonList(input);
});

it('sends the capped saved-search defaults on the wire', async () => {
	const input = {
		name: 'SaaS in London',
		spawnFrequencyDays: 7,
		searchParams: { type: 'combined' as const, companySearchParams: {} },
	};
	mock.mockImplementationOnce(
		wire(
			'POST',
			'/v1/saved-search/create',
			{ output: {} },
			{
				...input,
				searchParams: {
					...input.searchParams,
					maxNewCompaniesPerRun: 100,
					maxNewProfilesPerRun: 100,
				},
			},
		),
	);
	await api.savedSearch.createSavedSearch(input);
});

it('uses the vendor’s four-minute work email timeout with a buffer', async () => {
	const timeout = jest.spyOn(AbortSignal, 'timeout');
	const input = {
		name: { mode: 'firstLast' as const, firstName: 'Jane', lastName: 'Doe' },
		company: { mode: 'domain' as const, domain: 'example.com' },
	};
	mock.mockResolvedValueOnce(Response.json({ output: {} }));
	await api.contactDetails.basicWorkEmailReveal(input);
	expect(timeout).toHaveBeenCalledWith(270_000);
});

it('preserves the wording of a vendor reason next to a named tracker list', async () => {
	const message =
		'This rule is not valid for a company list. changes require a person list.';
	mock.mockResolvedValueOnce(Response.json({ message }, { status: 400 }));
	await expect(
		api.tracker.createTrackerCompanyList({
			name: 'SaaS company changes',
			refreshIntervalDays: 1,
		}),
	).rejects.toThrow(message);
});

it('preserves the selected company search variant when its cap is exceeded', async () => {
	await expect(
		api.savedSearch.createSavedSearch({
			name: 'Company updates',
			spawnFrequencyDays: 7,
			searchParams: {
				type: 'companies',
				companySearchParams: {},
				maxNewCompaniesPerRun: 1000,
			},
		} as never),
	).rejects.toThrow(
		/^Invalid FiberAi input for savedSearch.createSavedSearch: searchParams\.maxNewCompaniesPerRun: .*100/,
	);
	expect(mock).not.toHaveBeenCalled();
});

it('keeps airport and currency codes in a flight search error', async () => {
	const message =
		'No flights from JFK to LHR. Prices are in USD for market USA.';
	mock.mockResolvedValueOnce(Response.json({ message }, { status: 400 }));
	await expect(
		api.marketIntelligence.flightSearch({
			trip: {
				flightType: 'one_way',
				departureAirports: 'JFK',
				arrivalAirports: 'LHR',
				outboundDate: '2027-03-01',
			},
		}),
	).rejects.toThrow('FiberAi HTTP 400: ' + message);
});

it('includes the documented card decline code in the reason', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ message: 'Your card was declined.', declineCode: 'insufficient_funds' },
			{ status: 402 },
		),
	);
	await expect(
		api.account.buyCredits({ creditsToBuy: 1000 } as never),
	).rejects.toThrow(
		'FiberAi HTTP 402: Your card was declined. (insufficient_funds)',
	);
});

it('sends a Mosaic row cap and keeps temporary result links server-side', async () => {
	const sourceUrl = 'https://example.com/contacts.csv';
	const runId = 'run_12345';
	const link = 'https://example.com/fiber-export.csv?signature=synthetic';
	const pollResult = {
		output: {
			run: { runId, status: 'done', outputCsvUrl: link, reportUrl: link },
		},
	};
	mock
		.mockResolvedValueOnce(Response.json({ output: { runId } }))
		.mockResolvedValueOnce(Response.json(pollResult))
		.mockResolvedValueOnce(Response.json(pollResult));
	jest.mocked(downloadPublicFile).mockResolvedValueOnce({
		url: link,
		bytes: Buffer.from('a,b'),
		filename: 'fiber-export.csv',
		contentType: 'text/csv',
	});
	await api.repairData.startMosaic({ sourceUrl });
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toMatchObject({
		sourceUrl,
		options: { maxRows: 25 },
	});
	await expect(api.repairData.pollMosaic({ runId })).resolves.toEqual({
		output: { run: { runId, status: 'done' } },
	});
	await expect(
		api.repairData.downloadMosaic({ runId, file: 'csv' }),
	).resolves.toMatchObject({ text: 'a,b', filename: 'fiber-export.csv' });
	expect(JSON.parse(String(mock.mock.calls[2]?.[1]?.body))).toEqual({ runId });
	expect(downloadPublicFile).toHaveBeenCalledWith(link);
});

describe('Mosaic download failures', () => {
	beforeEach(() => jest.mocked(downloadPublicFile).mockClear());
	const runId = 'run_12345';
	const link = 'https://example.com/fiber-export.csv?signature=synthetic';
	const poll = (run: Record<string, unknown>) =>
		mock.mockResolvedValueOnce(
			Response.json({ output: { run: { runId, ...run } } }),
		);

	it.each([
		['failed', 'The Mosaic run is failed'],
		['pending', 'The Mosaic run is pending'],
		[undefined, 'The Mosaic run is not done'],
	])(
		'names the run status %s instead of downloading',
		async (status, start) => {
			poll({ status, outputCsvUrl: link });
			await expect(
				api.repairData.downloadMosaic({ runId, file: 'csv' }),
			).rejects.toThrow(
				`${start}: download its file once repairData.pollMosaic reports done.`,
			);
			expect(downloadPublicFile).not.toHaveBeenCalled();
		},
	);

	it('says which file a finished run lacks', async () => {
		poll({ status: 'done', outputCsvUrl: link });
		await expect(
			api.repairData.downloadMosaic({ runId, file: 'report' }),
		).rejects.toThrow('The finished Mosaic run has no report file.');
	});

	it.each([
		'http://example.com/fiber-export.csv',
		'https://user:secret@example.com/fiber-export.csv',
		'not a url',
	])('refuses the file link %s without fetching it', async (bad) => {
		poll({ status: 'done', outputCsvUrl: bad });
		await expect(
			api.repairData.downloadMosaic({ runId, file: 'csv' }),
		).rejects.toThrow('Fiber AI returned an invalid Mosaic file URL.');
		expect(downloadPublicFile).not.toHaveBeenCalled();
	});

	it('keeps core’s download reason and masks the signed link in it', async () => {
		poll({ status: 'done', outputCsvUrl: link });
		jest
			.mocked(downloadPublicFile)
			.mockRejectedValueOnce(
				new Error(`Could not download the file (403) from ${link}.`),
			);
		await expect(
			api.repairData.downloadMosaic({ runId, file: 'csv' }),
		).rejects.toThrow(
			new Error('Could not download the file (403) from [REDACTED]'),
		);
	});

	it('keeps the reason of a download error raised in another realm', async () => {
		poll({ status: 'done', outputCsvUrl: link });
		jest
			.mocked(downloadPublicFile)
			.mockRejectedValueOnce(
				runInNewContext(
					'new DOMException("The download timed out after 30 seconds", "TimeoutError")',
					{ DOMException },
				),
			);
		await expect(
			api.repairData.downloadMosaic({ runId, file: 'csv' }),
		).rejects.toThrow(new Error('The download timed out after 30 seconds'));
	});
});

describe('a write that returned 2xx', () => {
	const sourceUrl = 'https://example.com/contacts.csv';

	it.each([
		[200, '<html>Run started: https://cdn.example/x.csv?signature=abc</html>'],
		[202, ''],
	])(
		'returns status %i and the masked body instead of throwing',
		async (status, body) => {
			mock.mockResolvedValueOnce(new Response(body, { status }));
			await expect(api.repairData.startMosaic({ sourceUrl })).resolves.toEqual({
				status,
				raw: body.replace(/https:\S+?(?=<)/, '[REDACTED]'),
			});
		},
	);

	it('returns an answer of another shape as raw, with the same masks', async () => {
		const answer = {
			output: { runId: 123, outputCsvUrl: 'https://cdn.example/x.csv' },
		};
		mock.mockResolvedValueOnce(Response.json(answer));
		await expect(api.repairData.startMosaic({ sourceUrl })).resolves.toEqual({
			status: 200,
			raw: { output: { runId: 123 } },
		});
	});

	it('still throws for a read that returns HTML or another shape', async () => {
		mock
			.mockResolvedValueOnce(new Response('<html></html>'))
			.mockResolvedValueOnce(Response.json({ output: { run: { runId: 7 } } }));
		await expect(
			api.repairData.pollMosaic({ runId: 'run_12345' }),
		).rejects.toThrow('FiberAi returned invalid JSON');
		await expect(
			api.repairData.pollMosaic({ runId: 'run_12345' }),
		).rejects.toThrow(
			'Invalid FiberAi response for repairData.pollMosaic at output.run.runId',
		);
	});
});

it.each([
	[
		new DOMException(
			'The operation was aborted due to timeout',
			'TimeoutError',
		),
		'Fiber AI request timed out after 90 seconds. The request may have started a job: check its status before retrying.',
	],
	[
		new TypeError('fetch failed'),
		'Fiber AI request failed before receiving a response. The request may have started a job: check its status before retrying.',
	],
])(
	'warns that a paid start may have run when the network fails (%s)',
	async (error, message) => {
		mock.mockRejectedValueOnce(error);
		await expect(
			api.repairData.startMosaic({ sourceUrl: 'https://example.com/a.csv' }),
		).rejects.toThrow(new Error(message));
	},
);

it('gives a read’s network failure no job warning', async () => {
	mock.mockRejectedValueOnce(new TypeError('fetch failed'));
	await expect(api.account.getOrgCredits({})).rejects.toThrow(
		new Error('Fiber AI request failed before receiving a response.'),
	);
});

it.each([
	{ type: 'company', companySearchParams: {} },
	{ type: 'company', maxNewCompaniesPerRun: 1000 },
])('names every search type when none matches (%o)', async (searchParams) => {
	await expect(
		api.savedSearch.createSavedSearch({
			name: 'Company updates',
			spawnFrequencyDays: 7,
			searchParams,
		} as never),
	).rejects.toThrow(
		new Error(
			'Invalid FiberAi input for savedSearch.createSavedSearch: searchParams.type: Invalid input: expected "combined", "companies" or "profiles"',
		),
	);
	expect(mock).not.toHaveBeenCalled();
});

it.each([
	{},
	{ companySearchParams: {} },
	{ companySearchParams: { domains: [] }, prospectSearchParams: null },
	{ prospectSearchParams: { jobTitleV2: null } },
])('refuses an audience search with no filter (%o)', async (filters) => {
	await expect(
		api.audiences.updateAudienceSearchParams({
			audienceId: 'aud_1',
			...filters,
		} as never),
	).rejects.toThrow(
		new Error(
			'Set at least one company or prospect filter: an audience with empty filters builds from the whole Fiber AI database.',
		),
	);
	expect(mock).not.toHaveBeenCalled();
});

it('sends an audience search with one filter', async () => {
	const input = { companySearchParams: { domains: ['acme.com'] } };
	mock.mockImplementationOnce(
		wire('PATCH', '/v1/audiences/aud_1/search-params', { output: {} }, input),
	);
	await expect(
		api.audiences.updateAudienceSearchParams({
			audienceId: 'aud_1',
			...input,
		} as never),
	).resolves.toEqual({ output: {} });
});

it('keeps a valid fiber_webhook_id in a masked endpoint URL and drops anything else', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			output: {
				endpoints: [
					{
						id: 'ep_1',
						url: 'https://hooks.example.com/private?token=synthetic&fiber_webhook_id=wh_123-AB',
					},
					{
						id: 'ep_2',
						url: 'https://hooks.example.com/private?fiber_webhook_id=wh%20123%3Cscript%3E',
					},
				],
			},
		}),
	);
	await expect(api.webhooks.listWebhookEndpoints({})).resolves.toMatchObject({
		output: {
			endpoints: [
				{
					url: 'https://hooks.example.com/redacted?fiber_webhook_id=wh_123-AB',
				},
				{ url: 'https://hooks.example.com/redacted' },
			],
		},
	});
});

describe('a blank sent value leaves the vendor reason intact (Y106)', () => {
	it('on an ID field', async () => {
		mock.mockResolvedValueOnce(
			Response.json(
				{ message: 'Audience not found: ( ) - check the ID, then retry.' },
				{ status: 404 },
			),
		);
		await expect(
			api.audiences.getAudienceStatus({ audienceId: ' ' }),
		).rejects.toThrow(
			new Error(
				'FiberAi HTTP 404: Audience not found: ( ) - check the ID, then retry.',
			),
		);
		expect(String(mock.mock.calls[0]?.[0])).toBe(
			'https://api.fiber.ai/v1/audiences/%20/status',
		);
	});

	it('on a person-name field', async () => {
		mock.mockResolvedValueOnce(
			Response.json(
				{ detail: 'Invalid name: (first) - send a name with letters.' },
				{ status: 400 },
			),
		);
		await expect(
			api.contactDetails.basicWorkEmailReveal({
				name: { mode: 'firstLast', firstName: ' ', lastName: 'Gates' },
				company: { mode: 'domain', domain: 'microsoft.com' },
			} as never),
		).rejects.toThrow(
			new Error(
				'FiberAi HTTP 400: Invalid name: (first) - send a name with letters.',
			),
		);
	});
});
