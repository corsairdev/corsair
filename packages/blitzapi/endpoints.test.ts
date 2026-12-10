import { blitzapiEndpointsNested } from './endpoints/catalog';
import { createBlitzApiOperation } from './endpoints/operations';
import type { BlitzApiContext } from './index';
import { blitzapi } from './index';
import API_FIXTURES from './wire-fixtures.json';

const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, never> }>;
};
const key = 'mock-blitz-api-key';
const context = { key, options: {} } as BlitzApiContext;
const fetchMock = jest.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>();

const ERROR_EXAMPLES = {
	'402': {
		success: false,
		message:
			'Fair Use limit reached. Upgrade your plan at app.blitz-api.ai/billing or contact support to increase your monthly capacity.',
		fair_usage: {
			records_used: 0,
			records_remaining: 0,
			next_reset_at: '2026-09-29T10:25:23.155Z',
			rate_limit: {
				requests_per_second: 10,
				remaining_this_second: 9,
			},
			request_id: '019bae09-0055-7441-b2ea-16086e499219',
		},
	},
	'422': {
		success: false,
		message:
			'Invalid request body. company.industry.include[0]: Invalid value "Software". Did you mean "Computer Software", "Software Development" or "Embedded Software Products"?',
		errors: [
			{
				field: 'company.industry.include[0]',
				message:
					'Invalid value "Software". Did you mean "Computer Software", "Software Development" or "Embedded Software Products"?',
			},
		],
		fair_usage: {
			records_used: 0,
			request_id: '019bae09-0055-7441-b2ea-16086e499219',
		},
	},
	'423': {
		blocked: true,
		message:
			'Your account was locked, we detected unusual behavior. Please contact our support to unlock your account.',
	},
	'429': {
		success: false,
		message: 'Rate limit exceeded, please try again later',
		fair_usage: {
			records_used: 0,
			request_id: '019bae09-0055-7441-b2ea-16086e499219',
		},
	},
	'503': {
		success: false,
		found: false,
		message: 'Service temporarily unavailable, please try again',
		fair_usage: {
			records_used: 0,
			request_id: '019bae09-0055-7441-b2ea-16086e499219',
		},
	},
} as const;

function json(body: unknown, status = 200, headers?: Record<string, string>) {
	return new Response(JSON.stringify(body), { status, headers });
}

beforeEach(() => {
	fetchMock.mockReset();
	fetchMock.mockRejectedValue(new Error('Unexpected vendor request'));
	jest.spyOn(globalThis, 'fetch').mockImplementation(fetchMock);
});

afterEach(() => jest.restoreAllMocks());

// Verify the documented wire paths independently from the manifest.
const routes: Record<string, readonly [string, string]> = {
	'account.getKeyInfo': ['GET', '/v2/account/key-info'],
	'account.listChangelog': ['GET', '/changelog?limit=50'],
	'companies.enrich': ['POST', '/v2/enrichment/company'],
	'companies.getCountryDistribution': [
		'POST',
		'/v2/enrichment/company-distribution-by-country',
	],
	'companies.getDepartmentDistribution': [
		'POST',
		'/v2/enrichment/company-distribution-by-department',
	],
	'companies.match': ['POST', '/v2/identity/company-match'],
	'companies.resolveDomain': ['POST', '/v2/enrichment/domain-to-linkedin'],
	'companies.resolveLinkedIn': ['POST', '/v2/enrichment/linkedin-to-domain'],
	'companies.tamByJobs': ['POST', '/v2/company/tam-by-jobs'],
	'companies.tamByPeople': ['POST', '/v2/company/tam-by-people'],
	'feedback.send': ['POST', '/v2/feedback'],
	'jobs.listCompanyJobs': ['POST', '/v2/jobs/company'],
	'jobs.search': ['POST', '/v2/jobs/search'],
	'people.enrich': ['POST', '/v2/enrichment/person'],
	'people.findPhone': ['POST', '/v2/enrichment/phone'],
	'people.findWorkEmail': ['POST', '/v2/enrichment/email'],
	'people.match': ['POST', '/v2/identity/person-match'],
	'people.resolveEmail': ['POST', '/v2/enrichment/email-to-person'],
	'people.resolvePhone': ['POST', '/v2/enrichment/phone-to-person'],
	'privacy.listOptOuts': ['GET', '/v2/privacy/opt-outs?max_results=50'],
	'search.findCompanies': ['POST', '/v2/search/companies'],
	'search.findEmployees': ['POST', '/v2/search/employee-finder'],
	'search.findPeople': ['POST', '/v2/search/people'],
	'search.waterfall': ['POST', '/v2/search/waterfall-icp-keyword'],
	'utils.getCurrentDate': ['POST', '/v2/utils/current-date'],
};

it.each(Object.entries(API_FIXTURES))(
	'parses the documented %s response',
	async (id, body) => {
		fetchMock.mockResolvedValueOnce(json(body));
		const run = createBlitzApiOperation(id as keyof typeof API_FIXTURES);
		const args = docs.apiExamples[id]?.args ?? {};
		expect(await run(context, args)).toEqual(body);
		expect(fetchMock).toHaveBeenCalledTimes(1);
		const [url, request] = fetchMock.mock.calls[0] ?? [];
		const [method, path] = routes[id] ?? [];
		expect(String(url)).toBe(`https://api.blitz-api.ai${path}`);
		expect(request?.method).toBe(method);
	},
);

const waterfallExample = docs.apiExamples['search.waterfall']?.args;
const waterfallCascade: unknown = waterfallExample?.cascade;
if (!Array.isArray(waterfallCascade)) {
	throw new Error(
		'Expected the documented waterfall example to have a cascade',
	);
}

const searchRequestBodies = {
	'search.findPeople': {
		max_results: 10,
		company: { employee_range: ['11-50'], min_linkedin_followers: 0 },
	},
	'companies.tamByJobs': {
		...docs.apiExamples['companies.tamByJobs']?.args,
		job: { min_per_company: 0, title: { include: ['Software Engineer'] } },
	},
	'companies.tamByPeople': {
		max_results: 10,
		company: { employee_range: ['11-50'], min_linkedin_followers: 0 },
	},
	'jobs.search': docs.apiExamples['jobs.search']?.args,
	'search.waterfall': {
		...waterfallExample,
		profile_min_connections: 0,
		cascade: waterfallCascade.map((entry: Record<string, unknown>) => ({
			...entry,
			include_active_jobs: true,
			include_past_jobs: false,
			is_recent_hire: false,
		})),
	},
} as const;

it.each(Object.entries(searchRequestBodies))(
	'sends the documented search body for %s',
	async (id, expected) => {
		fetchMock.mockResolvedValueOnce(
			json(API_FIXTURES[id as keyof typeof API_FIXTURES]),
		);
		await createBlitzApiOperation(id as keyof typeof API_FIXTURES)(
			context,
			docs.apiExamples[id]?.args ?? {},
		);
		expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual(
			expected,
		);
	},
);

it('uses x-api-key and passes the search cursor and nested filters through', async () => {
	fetchMock.mockResolvedValueOnce(json(API_FIXTURES['search.findCompanies']));
	const args = {
		...docs.apiExamples['search.findCompanies']?.args,
		max_results: 7,
		cursor: 'next-page',
	};
	const result = await blitzapiEndpointsNested.search.findCompanies(
		context,
		args,
	);
	const [url, request] = fetchMock.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api.blitz-api.ai/v2/search/companies');
	expect(request?.headers).toMatchObject({ 'x-api-key': key });
	expect(JSON.parse(String(request?.body))).toEqual(args);
	expect(result).toHaveProperty('fair_usage');
});

it('omits the key from the public changelog request', async () => {
	fetchMock.mockResolvedValueOnce(json(API_FIXTURES['account.listChangelog']));
	await blitzapiEndpointsNested.account.listChangelog(context, {});
	expect(fetchMock.mock.calls[0]?.[1]?.headers).not.toHaveProperty('x-api-key');
});

it('keeps quota totals and redacts echoed request values without retrying a 402', async () => {
	const email = 'jane@example.test';
	fetchMock.mockResolvedValueOnce(
		json(
			{
				message: `Quota exhausted for ${email} using ${key}`,
				fair_usage: { records_remaining: 0 },
			},
			402,
		),
	);
	await expect(
		blitzapiEndpointsNested.people.resolveEmail(context, { email }),
	).rejects.toMatchObject({
		status: 402,
		message:
			'BlitzAPI HTTP 402: Quota exhausted for [REDACTED] using [REDACTED]',
		body: { fair_usage: { records_remaining: 0 } },
	});
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('retries an explicit 429 rejection', async () => {
	fetchMock.mockResolvedValueOnce(
		json(ERROR_EXAMPLES[429], 429, { 'Retry-After': '1' }),
	);
	fetchMock.mockResolvedValueOnce(json(API_FIXTURES['account.getKeyInfo']));
	await blitzapiEndpointsNested.account.getKeyInfo(context, {});
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('retries the documented uncharged 503 on a metered POST read', async () => {
	fetchMock
		.mockResolvedValueOnce(
			json(ERROR_EXAMPLES[503], 503, { 'Retry-After': '0' }),
		)
		.mockResolvedValueOnce(json(API_FIXTURES['search.findPeople']));
	await expect(
		blitzapiEndpointsNested.search.findPeople(
			context,
			docs.apiExamples['search.findPeople']!.args,
		),
	).resolves.toHaveProperty('fair_usage');
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('never falls back to the default account key for another tenant', async () => {
	const plugin = blitzapi({ key });
	const buildKey = plugin.keyBuilder;
	const tenant = {
		authType: 'api_key' as const,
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

it('sends a plain geographic filter list to the documented search route', async () => {
	const args = {
		company: {
			hq: {
				country_code: ['GB'],
				continent: ['Europe' as const],
				sales_region: ['EMEA' as const],
			},
		},
		max_results: 5,
	};
	fetchMock.mockResolvedValueOnce(json(API_FIXTURES['search.findCompanies']));
	await blitzapiEndpointsNested.search.findCompanies(context, args);
	const [url, request] = fetchMock.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api.blitz-api.ai/v2/search/companies');
	expect(JSON.parse(String(request?.body))).toEqual({
		...args,
		company: { ...args.company, min_linkedin_followers: 0 },
	});
});

it.each([
	[{ success: false, message: 'Not recorded' }, 'declined the feedback'],
])(
	'rejects a declined feedback acknowledgement without retry (%j)',
	async (body, reason) => {
		fetchMock.mockResolvedValueOnce(json(body));
		await expect(
			blitzapiEndpointsNested.feedback.send(context, {
				subject: 'Incorrect company name',
				message: 'Please check the displayed name.',
				contact: 'support@example.com',
			}),
		).rejects.toThrow(reason);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	},
);

it.each([402, 423] as const)(
	'preserves the documented %i fields',
	async (status) => {
		fetchMock.mockResolvedValueOnce(json(ERROR_EXAMPLES[status], status));
		await expect(
			blitzapiEndpointsNested.search.findPeople(context, {}),
		).rejects.toMatchObject({
			status,
			message: expect.stringContaining(
				status === 402
					? `resets at ${ERROR_EXAMPLES[402].fair_usage.next_reset_at}`
					: 'account locked',
			),
			body:
				status === 402
					? { fair_usage: ERROR_EXAMPLES[402].fair_usage }
					: { blocked: true, message: ERROR_EXAMPLES[423].message },
		});
	},
);

it('reaches provider normalization and preserves the 422 suggestion and request ID', async () => {
	const args = {
		company: { industry: { include: ['Software'] } },
		max_results: 1,
	};
	fetchMock.mockResolvedValueOnce(json(ERROR_EXAMPLES[422], 422));
	await expect(
		blitzapiEndpointsNested.search.findPeople(context, args),
	).rejects.toMatchObject({
		status: 422,
		message: expect.stringContaining('Did you mean "Computer Software"'),
		body: {
			fair_usage: ERROR_EXAMPLES[422].fair_usage,
			errors: [
				{
					field: 'company.industry.include[0]',
					message:
						'Invalid value "Software". Did you mean "Computer Software", "Software Development" or "Embedded Software Products"?',
				},
			],
		},
	});
	expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual({
		...args,
		company: { ...args.company, min_linkedin_followers: 0 },
	});
});

it('describes local limits and the accepted keys without echoing unknown keys', async () => {
	await expect(
		blitzapiEndpointsNested.search.findPeople(context, { max_results: 101 }),
	).rejects.toThrow('expected number to be <=100');
	await expect(
		blitzapiEndpointsNested.search.findPeople(context, {
			wrongKey: true,
		} as never),
	).rejects.toThrow('this operation takes');
	expect(fetchMock).not.toHaveBeenCalled();
});

it('adds validation details beyond the top-level summary', async () => {
	fetchMock.mockResolvedValueOnce(
		json(
			{
				message:
					'Invalid request body. field_one: First. field_two: Second. field_three: Third.',
				errors: [
					{ field: 'field_one', message: 'First' },
					{ field: 'field_two', message: 'Second' },
					{ field: 'field_three', message: 'Third' },
					{
						field: 'company.employee_range[0]',
						message: 'Choose a supported range',
					},
					{ field: 'bad@example.test', message: 'Check the value' },
				],
			},
			422,
		),
	);
	await expect(
		blitzapiEndpointsNested.search.findPeople(context, {}),
	).rejects.toMatchObject({
		message: expect.stringContaining(
			'company.employee_range[0]: Choose a supported range',
		),
		body: {
			errors: expect.arrayContaining([
				{ field: undefined, message: 'Check the value' },
			]),
		},
	});
});

it('keeps the vendor support address when the submitted company matches the support domain', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{ message: 'Write to support@blitz-api.ai about blitz-api.ai.' },
			{ status: 400 },
		),
	);
	await expect(
		blitzapiEndpointsNested.people.match(context, {
			first_name: 'Antoine',
			last_name: 'Blitz',
			company_domain: 'blitz-api.ai',
		}),
	).rejects.toThrow(
		// The bare host is BlitzAPI's own (Y97 addendum); the person's name is not.
		'BlitzAPI HTTP 400: Write to support@blitz-api.ai about blitz-api.ai.',
	);
});

it('keeps the BlitzAPI docs URL but masks the rest of an overlapping value', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{
				message:
					'Antoine Blitz at blitz-api.ai is unknown: see https://docs.blitz-api.ai/errors.',
			},
			{ status: 400 },
		),
	);
	await expect(
		blitzapiEndpointsNested.people.match(context, {
			first_name: 'Antoine',
			last_name: 'Blitz',
			company_domain: 'blitz-api.ai',
		}),
	).rejects.toThrow(
		'BlitzAPI HTTP 400: [REDACTED] [REDACTED] at blitz-api.ai is unknown: see https://docs.blitz-api.ai/errors.',
	);
});

it.each([
	[{ message: 'Missing success flag' }],
	['<html><body>Thanks</body></html>'],
	[''],
])('returns landed feedback with an unexpected answer (%j)', async (body) => {
	fetchMock.mockResolvedValueOnce(
		typeof body === 'string'
			? new Response(body, { status: 200 })
			: Response.json(body),
	);
	await expect(
		blitzapiEndpointsNested.feedback.send(context, {
			subject: 'Incorrect company name',
			message: 'Please check the displayed name.',
			contact: 'support@example.com',
		}),
	).resolves.toEqual({ status: 200, raw: body });
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it.each([
	[
		'a last name',
		() =>
			blitzapiEndpointsNested.people.match(context, {
				first_name: 'Jane',
				last_name: ' ',
				company_domain: 'acme.com',
			}),
	],
	[
		'a person name',
		() =>
			blitzapiEndpointsNested.people.match(context, {
				first_name: ' ',
				last_name: 'Doe',
				company_domain: 'acme.com',
			}),
	],
])(
	'keeps the vendor reason whole when %s is a lone space',
	async (_label, call) => {
		fetchMock.mockResolvedValueOnce(
			Response.json(
				{ message: 'Invalid company_domain: (acme) - use a bare domain.' },
				{ status: 422 },
			),
		);
		await expect(call()).rejects.toThrow(
			'BlitzAPI HTTP 422: Invalid company_domain: (acme) - use a bare domain.',
		);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	},
);

it('reports possible quota usage only for metered network failures', async () => {
	fetchMock.mockRejectedValueOnce(new Error('Network connection closed'));
	await expect(
		blitzapiEndpointsNested.account.getKeyInfo(context, {}),
	).rejects.toMatchObject({
		message: 'BlitzAPI request failed before receiving a response.',
	});
	fetchMock.mockRejectedValueOnce(new Error('Network connection closed'));
	await expect(
		blitzapiEndpointsNested.people.match(context, {
			first_name: 'Antoine',
			last_name: 'Blitz',
			company_domain: 'blitz-api.ai',
		}),
	).rejects.toMatchObject({
		message:
			'BlitzAPI request failed before receiving a response. The provider may have counted the request against the record quota.',
	});
	fetchMock.mockRejectedValueOnce(new Error('Network connection closed'));
	await expect(
		blitzapiEndpointsNested.privacy.listOptOuts(context, {}),
	).rejects.toMatchObject({
		message: 'BlitzAPI request failed before receiving a response.',
	});
});
