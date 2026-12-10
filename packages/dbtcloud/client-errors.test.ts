import { ApiError } from 'corsair/http';
import {
	DBTCLOUD_API_BASE,
	DBTCLOUD_RATE_LIMIT_CONFIG,
	dbtcloudErrorMessage,
	dbtcloudRetryWaitMs,
	withoutRequestData,
} from './client';

const KEY = 'dbtc_test-token-5e1a9f';

function failed(
	request: ConstructorParameters<typeof ApiError>[0],
	body: unknown,
	status = 400,
) {
	return new ApiError(
		request,
		{
			url: `${DBTCLOUD_API_BASE}${request.url}`,
			ok: false,
			status,
			statusText: 'Bad Request',
			body,
		},
		'Bad Request',
	);
}

/** dbt Cloud's error envelope (v2 and v3). */
function envelope(
	code: number,
	userMessage: string,
	developerMessage = '',
	data: unknown = null,
) {
	return {
		status: {
			code,
			is_success: false,
			user_message: userMessage,
			developer_message: developerMessage,
		},
		data,
	};
}

describe('rebuilt errors', () => {
	it('scrubs a sent name where it stands alone and keeps the words it is part of (Y79)', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/api/v3/accounts/{account_id}/projects/',
					query: { limit: 25 },
					body: { name: 'pay', description: 'is' },
				},
				envelope(
					400,
					'Project pay already exists; payments and repay are free, the name is taken (25 max).',
				),
			),
			KEY,
		);
		expect(error.message).toContain(
			'Project [REDACTED] already exists; payments and repay are free, the name is taken (25 max).',
		);
	});

	it('drops phone numbers the call never sent', () => {
		const error = withoutRequestData(
			failed(
				{ method: 'GET', url: '/api/v2/accounts/{account_id}/runs/' },
				envelope(
					503,
					'Contact support (+1 415-555-0142, (415) 555-0199, 415.555.0123); retry in 30 seconds on 2026-12-08',
				),
				503,
			),
			KEY,
		);
		expect(error.message).not.toMatch(/555/);
		expect(error.message).toContain('[phone]');
		expect(error.message).toContain('retry in 30 seconds on 2026-12-08');
	});

	it('drops a sent value whole when it holds an email', () => {
		const description =
			'Owned by maya.okafor@acmeanalytics.dev for the churn study';
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/api/v3/accounts/{account_id}/projects/',
					body: { name: 'Churn study', description },
				},
				envelope(400, 'The request was invalid.', '', {
					description: [`"${description}" is too long.`],
				}),
			),
			KEY,
		);
		expect(error.message).not.toContain('maya.okafor');
		expect(error.message).not.toContain('churn study');
		expect(error.message).toBe(
			'dbt Cloud 400: The request was invalid.: description: "[REDACTED]" is too long.',
		);
	});

	it('drops an email the call never sent whole when it holds a sent value', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/api/v3/accounts/{account_id}/invites/',
					body: { email: 'new.analyst@acmeanalytics.dev' },
				},
				envelope(409, 'ops.lead@Acmeanalytics.dev is already a member'),
				409,
			),
			KEY,
		);
		expect(error.message).not.toContain('ops.lead');
		expect(error.message).not.toContain('Acmeanalytics');
		expect(error.message).toBe('dbt Cloud 409: [email] is already a member');
	});

	it('keeps the route and drops the ids and the token', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'GET',
					url: '/api/v2/accounts/{account_id}/runs/{id}/',
					path: { account_id: '43786', id: '41250733' },
				},
				envelope(404, `Run 41250733 not found for token ${KEY}`),
				404,
			),
			KEY,
		);
		expect(error.url).toBe(
			`${DBTCLOUD_API_BASE}/api/v2/accounts/{account_id}/runs/{id}/`,
		);
		expect(error.message).toBe(
			'dbt Cloud 404: Run [REDACTED] not found for token [REDACTED]',
		);
		expect(JSON.stringify(error)).not.toContain(KEY);
	});
});

describe("dbt Cloud's error envelope (Y30, Y51)", () => {
	it('reads the user message, then the developer message', () => {
		expect(
			dbtcloudErrorMessage(
				401,
				'Unauthorized',
				envelope(
					401,
					'Invalid token.',
					'Authentication credentials were not provided.',
				),
			),
		).toBe(
			'dbt Cloud 401: Invalid token.; Authentication credentials were not provided.',
		);
		expect(
			dbtcloudErrorMessage(
				403,
				'Forbidden',
				envelope(403, '', 'Not permitted: job_admin'),
			),
		).toBe('dbt Cloud 403: Not permitted: job_admin');
	});

	it('names the fields a 400 refused', () => {
		expect(
			dbtcloudErrorMessage(
				400,
				'Bad Request',
				envelope(
					400,
					'The request was invalid. Please double check the provided data and try again.',
					'',
					{
						name: ['This field is required.'],
						execute_steps: ['Ensure this field has at least 1 elements.'],
					},
				),
			),
		).toBe(
			'dbt Cloud 400: The request was invalid. Please double check the provided data and try again.: name: This field is required.; execute_steps: Ensure this field has at least 1 elements.',
		);
	});

	it('says the same message once', () => {
		expect(
			dbtcloudErrorMessage(
				404,
				'Not Found',
				envelope(404, 'Not found.', 'Not found.'),
			),
		).toBe('dbt Cloud 404: Not found.');
	});

	it('falls back to the status text for an empty envelope or an HTML page', () => {
		expect(
			dbtcloudErrorMessage(500, 'Internal Server Error', envelope(500, '')),
		).toBe('dbt Cloud 500: Internal Server Error');
		expect(dbtcloudErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'dbt Cloud 502: Bad Gateway',
		);
	});
});

describe('429 retries (dbt Cloud: a five-minute cooldown, SCIM sends Retry-After)', () => {
	function limited(retryAfter?: number) {
		return new ApiError(
			{ method: 'GET', url: '/api/v2/accounts/{account_id}/runs/' },
			{
				url: `${DBTCLOUD_API_BASE}/api/v2/accounts/{account_id}/runs/`,
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: envelope(429, 'Too many requests.'),
			},
			'Too Many Requests',
			retryAfter === undefined ? undefined : { retryAfter },
		);
	}

	it('sends each request once through core', () => {
		expect(DBTCLOUD_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
		expect(DBTCLOUD_RATE_LIMIT_CONFIG.headerNames).toEqual({
			retryAfter: 'retry-after',
		});
	});

	it('waits a short Retry-After, three times at most', () => {
		expect(dbtcloudRetryWaitMs(limited(5000), 1)).toBe(5000);
		expect(dbtcloudRetryWaitMs(limited(5000), 3)).toBe(5000);
		expect(dbtcloudRetryWaitMs(limited(5000), 4)).toBeUndefined();
	});

	it('fails at once without Retry-After: the cooldown is five minutes', () => {
		expect(dbtcloudRetryWaitMs(limited(), 1)).toBeUndefined();
	});

	it('fails at once when one wait, or all of them together, pass a minute (Y64)', () => {
		expect(dbtcloudRetryWaitMs(limited(60_000), 1)).toBe(60_000);
		expect(dbtcloudRetryWaitMs(limited(60_001), 1)).toBeUndefined();
		expect(dbtcloudRetryWaitMs(limited(25_000), 2, 25_000)).toBe(25_000);
		expect(dbtcloudRetryWaitMs(limited(25_000), 3, 50_000)).toBeUndefined();
	});

	it('never retries another status', () => {
		const notFound = new ApiError(
			{ method: 'GET', url: '/api/v2/accounts/{account_id}/runs/{id}/' },
			{
				url: `${DBTCLOUD_API_BASE}/api/v2/accounts/{account_id}/runs/{id}/`,
				ok: false,
				status: 404,
				statusText: 'Not Found',
				body: envelope(404, 'Not found.'),
			},
			'Not Found',
			{ retryAfter: 1000 },
		);
		expect(dbtcloudRetryWaitMs(notFound, 1)).toBeUndefined();
	});
});
