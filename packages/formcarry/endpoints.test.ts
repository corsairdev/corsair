import { ApiError, request } from 'corsair/http';
import { FORMCARRY_LEGACY_BASE, FORMCARRY_V1_BASE } from './client';
import type { FormcarryContext } from './context';
import {
	authVerify,
	formsCreate,
	formsDelete,
	submissionsList,
} from './endpoints';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return {
		...actual,
		logEventFromContext: jest.fn().mockResolvedValue(undefined),
	};
});

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = jest.mocked(request);

function context(): FormcarryContext {
	return {
		key: 'sk_test',
		database: {},
		db: {
			records: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
		},
	} as unknown as FormcarryContext;
}

const calls = [
	{
		id: 'auth.verify',
		host: FORMCARRY_V1_BASE,
		headers: { Accept: 'application/json', Authorization: 'Bearer sk_test' },
		method: 'GET',
		path: '/v1/me',
		sample: {},
		fn: authVerify,
	},
	{
		id: 'forms.create',
		host: FORMCARRY_LEGACY_BASE,
		headers: { Accept: 'application/json', api_key: 'sk_test' },
		method: 'PUT',
		path: '/api/form',
		sample: { title: 'Contact' },
		body: { title: 'Contact' },
		fn: formsCreate,
	},
	{
		id: 'forms.delete',
		host: FORMCARRY_LEGACY_BASE,
		headers: { Accept: 'application/json', api_key: 'sk_test' },
		method: 'DELETE',
		path: '/api/form/form1',
		sample: { formId: 'form1' },
		fn: formsDelete,
	},
	{
		id: 'submissions.list',
		host: FORMCARRY_LEGACY_BASE,
		headers: { Accept: 'application/json', api_key: 'sk_test' },
		method: 'GET',
		path: '/api/form/form1/submissions',
		sample: { formId: 'form1' },
		fn: submissionsList,
	},
];

describe('formcarry endpoints', () => {
	beforeEach(() => jest.clearAllMocks());

	it('covers all 4 catalog operations', () => {
		expect(calls).toHaveLength(4);
	});

	it.each(calls)('$id calls $method $path and drops emails', async (call) => {
		mockRequest.mockResolvedValue({
			id: 'f1',
			title: 'Contact',
			email: 'hidden@example.com',
		});
		const run = call.fn as unknown as (
			ctx: FormcarryContext,
			input: unknown,
		) => Promise<{ records: { id: string; name?: string }[] }>;
		const result = await run(context(), call.sample);
		expect(JSON.stringify(result)).not.toContain('hidden@example.com');
		expect(result.records[0]).toEqual({ id: 'f1', name: 'Contact' });
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe(call.host);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual(call.headers);
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: call.method,
			url: call.path,
			...('body' in call ? { body: call.body } : {}),
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});

	it('stores submission ids and drops field values', async () => {
		mockRequest.mockResolvedValue({
			submissions: [
				{
					_id: 's1',
					email: 'hidden@example.com',
					fields: { message: 'secret note' },
				},
			],
		});
		const result = await submissionsList(context(), {
			formId: 'form1',
			limit: 25,
			page: 1,
		});
		expect(JSON.stringify(result)).not.toContain('hidden@example.com');
		expect(JSON.stringify(result)).not.toContain('secret note');
		expect(result.records).toEqual([{ id: 's1' }]);
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/api/form/form1/submissions?limit=25&page=1',
		});
	});

	it('strips the provider body from an HTTP 401', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'GET', url: '/v1/me' },
				{
					url: 'https://api.formcarry.com/v1/me',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'secret' },
				},
				'unauthorized',
			),
		);
		await expect(authVerify(context(), {})).rejects.toMatchObject({
			status: 401,
			body: undefined,
		});
	});
});
