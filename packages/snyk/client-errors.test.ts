import { ApiError } from 'corsair/http';
import {
	SNYK_API_BASE,
	SNYK_RATE_LIMIT_CONFIG,
	snykRetryWaitMs,
	withoutRequestData,
} from './client';

const KEY = 'snyk-key-7d1e9c';
const ORG = '4a1f9c2e-6b3d-4e8a-9c7f-2d5b8e1a3f60';
const PROJECT = 'c7e2a9d4-1f3b-4c6e-8a5d-9b2f7e4c1a38';

function failed(
	request: ConstructorParameters<typeof ApiError>[0],
	body: unknown,
	status = 422,
) {
	return new ApiError(
		request,
		{
			url: `${SNYK_API_BASE}${request.url}`,
			ok: false,
			status,
			statusText: 'Unprocessable Entity',
			body,
		},
		'Unprocessable Entity',
	);
}

describe('rebuilt errors', () => {
	it('drops phone numbers the call never sent', () => {
		const error = withoutRequestData(
			failed(
				{ method: 'GET', url: `/rest/orgs/${ORG}/projects` },
				{
					errors: [
						{
							status: '422',
							detail:
								'Org contact +1 415-555-0142, (415) 555-0199, 415.555.0123, 415 555 0177; retry in 30 seconds on 2026-12-08',
						},
					],
				},
			),
			KEY,
			SNYK_API_BASE,
		);
		expect(error.message).not.toMatch(/555/);
		expect(error.message).toContain('[phone]');
		expect(error.message).toContain('retry in 30 seconds on 2026-12-08');
	});

	it('drops a sent value whole when it holds an email', () => {
		const owner = 'appsec-oncall@payments.example owns this service';
		const error = withoutRequestData(
			failed(
				{
					method: 'PATCH',
					url: `/rest/orgs/${ORG}/projects/${PROJECT}`,
					body: {
						data: {
							id: PROJECT,
							type: 'project',
							attributes: { tags: [{ key: 'owner', value: owner }] },
						},
					},
				},
				{
					errors: [
						{ status: '422', detail: `tag value "${owner}" is too long` },
					],
				},
			),
			KEY,
			SNYK_API_BASE,
		);
		expect(error.message).not.toContain('appsec-oncall');
		expect(error.message).not.toContain('owns this service');
		expect(error.message).toContain('is too long');
	});

	it('drops an email the call never sent whole when it holds a sent value', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: `/v1/org/${ORG}/invite`,
					body: { email: 'new-hire@acmepay.example', isAdmin: false },
				},
				{
					code: 422,
					message: 'platform.team@Acmepay.example is already a member',
					error: 'Unprocessable Entity',
				},
			),
			KEY,
			SNYK_API_BASE,
		);
		expect(error.message).not.toContain('platform.team');
		expect(error.message).not.toContain('Acmepay');
		expect(error.message).toContain('[email] is already a member');
	});

	it('treats every field and file name of an upload as sent', () => {
		const form = new FormData();
		form.append('path', 'services/payments-ledger/handler.ts');
		form.append('file', new Blob(['export {}']), 'payments-ledger-handler.ts');
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: `/rest/orgs/${ORG}/upload_revisions/rev-1/files`,
					body: form,
				},
				{
					errors: [
						{
							status: '400',
							detail:
								'payments-ledger-handler.ts is too large; path "services/payments-ledger/handler.ts" kept',
						},
					],
				},
				400,
			),
			KEY,
			SNYK_API_BASE,
		);
		expect(error.message).not.toContain('payments-ledger-handler.ts');
		expect(error.message).not.toContain('services/payments-ledger');
		expect(error.message).toContain('is too large');
	});

	it('drops the key when the body echoes it', () => {
		const error = withoutRequestData(
			failed(
				{ method: 'GET', url: '/rest/self' },
				{ code: 401, message: `token ${KEY} is not valid`, error: 'x' },
				401,
			),
			KEY,
			SNYK_API_BASE,
		);
		expect(error.message).not.toContain(KEY);
		expect(JSON.stringify(error.body)).not.toContain(KEY);
	});
});

describe('429 retries (core would sleep any Retry-After in full)', () => {
	function limited(
		retryAfter?: number,
		// Snyk documents the 429 status but no body for it.
		body: unknown = '',
	) {
		return new ApiError(
			{ method: 'GET', url: '/rest/self' },
			{
				url: `${SNYK_API_BASE}/rest/self`,
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body,
			},
			'Too Many Requests',
			retryAfter === undefined ? undefined : { retryAfter },
		);
	}

	it('sends each request once through core', () => {
		expect(SNYK_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
	});

	it('waits a short Retry-After, else 1, 2 and 4 seconds, three times at most', () => {
		expect(snykRetryWaitMs(limited(12_000), 1)).toBe(12_000);
		expect(snykRetryWaitMs(limited(), 1)).toBe(1000);
		expect(snykRetryWaitMs(limited(), 2)).toBe(2000);
		expect(snykRetryWaitMs(limited(), 3)).toBe(4000);
		expect(snykRetryWaitMs(limited(), 4)).toBeUndefined();
	});

	it('fails at once when the reset is more than a minute away', () => {
		expect(snykRetryWaitMs(limited(60_000), 1)).toBe(60_000);
		expect(snykRetryWaitMs(limited(60_001), 1)).toBeUndefined();
		expect(snykRetryWaitMs(limited(3_600_000), 1)).toBeUndefined();
	});

	it('never retries another status', () => {
		const notFound = new ApiError(
			{ method: 'GET', url: `/v1/org/${ORG}` },
			{
				url: `${SNYK_API_BASE}/v1/org/${ORG}`,
				ok: false,
				status: 404,
				statusText: 'Not Found',
				body: {
					code: 404,
					message: `Org ${ORG} was not found or you may not have the correct permissions to access the org.`,
				},
			},
			'Not Found',
		);
		expect(snykRetryWaitMs(notFound, 1)).toBeUndefined();
	});
});
