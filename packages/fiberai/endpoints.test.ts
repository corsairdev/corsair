import { createCorsair } from 'corsair/core';
import { fiberai } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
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
			{ linkedinUrl: { value: 'https://www.linkedin.com/in/jane-doe' } },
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
				{ taskId },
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
		const error = { detail: 'Rate limit exceeded' };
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
			body: error,
		});
	},
	process.env.CI ? 10_000 : 5_000,
);

const liveKey = process.env.FIBER_API_KEY;
(liveKey ? it : it.skip)('reads the live credit balance', async () => {
	jest.restoreAllMocks();
	const live = createCorsair({ plugins: [fiberai({ key: liveKey })] }).fiberai;
	await expect(live.api.account.getOrgCredits({})).resolves.toHaveProperty(
		'output',
	);
});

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
		wire('POST', '/v1/talent-flow/rivals', { output: {} }, body),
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
		wire('POST', '/v1/stealth-founders/search', { output: { data: [] } }, body),
	);
	await expect(api.stealth.stealthFoundersSearch(body)).resolves.toHaveProperty(
		'output.data',
		[],
	);
});
