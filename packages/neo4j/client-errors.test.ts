import { ApiError } from 'corsair/http';
import {
	NEO4J_API_BASE,
	NEO4J_RATE_LIMIT_CONFIG,
	neo4jErrorMessage,
	neo4jRetryWaitMs,
	withoutRequestData,
} from './client';

const PROJECT = '9aa289f6-1ccf-57c8-bc90-a0c3cecc82ac';
const ORG = 'c4ea09e5-44b2-418e-9aae-0c98c37d1f38';

function failed(
	request: ConstructorParameters<typeof ApiError>[0],
	body: unknown,
	status = 400,
) {
	return new ApiError(
		request,
		{
			url: `${NEO4J_API_BASE}${request.url}`,
			ok: false,
			status,
			statusText: 'Bad Request',
			body,
		},
		'Bad Request',
	);
}

describe('rebuilt errors', () => {
	it('scrubs a sent name where it stands alone and keeps the words it is part of (Y79)', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/v2beta1/organizations/{organization_id}/projects',
					query: { page_size: 25 },
					body: { name: 'pay', region: 'eu' },
				},
				{
					errors: [
						{
							message:
								'project pay exists; payments and repay are free in eu, 25 per page',
							reason: 'conflict',
						},
					],
				},
				409,
			),
			'aura-token-7d1e9c',
		);
		expect(error.message).toBe(
			'Neo4j 409: project [REDACTED] exists; payments and repay are free in eu, 25 per page (conflict)',
		);
	});

	it('drops phone numbers the call never sent', () => {
		const error = withoutRequestData(
			failed(
				{ method: 'GET', url: '/v1/tenants' },
				{
					errors: [
						{
							message:
								'Contact support (+1 415-555-0142, (415) 555-0199, 415.555.0123, 415 555 0177); retry in 30 seconds on 2026-12-08',
							reason: 'rate-limited',
						},
					],
				},
			),
			'aura-token-7d1e9c',
		);
		expect(error.message).not.toMatch(/555/);
		expect(error.message).toContain('[phone]');
		expect(error.message).toContain('retry in 30 seconds on 2026-12-08');
	});

	it('drops a sent value whole when it holds an email', () => {
		const description =
			'Owned by maya.okafor@acmegraph.example for the churn study';
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/v2beta1/organizations/{organization_id}/projects',
					body: { name: 'churn-study', description },
				},
				{
					errors: [
						{
							field: 'description',
							message: `description "${description}" is too long`,
							reason: 'invalid_field',
						},
					],
				},
			),
			'aura-token-7d1e9c',
		);
		expect(error.message).not.toContain('maya.okafor');
		expect(error.message).not.toContain('churn study');
		expect(error.message).toBe(
			'Neo4j 400: description: description "[REDACTED]" is too long (invalid_field)',
		);
	});

	it('drops an email the call never sent whole when it holds a sent value', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/v2beta1/organizations/{organization_id}/invites',
					path: { organization_id: ORG },
					body: { email: 'new.analyst@acmegraph.example' },
				},
				{
					errors: [
						{
							message: 'ops.lead@Acmegraph.example is already a member',
							reason: 'already_member',
						},
					],
				},
				409,
			),
			'aura-token-7d1e9c',
		);
		expect(error.message).not.toContain('ops.lead');
		expect(error.message).not.toContain('Acmegraph');
		expect(error.message).toBe(
			'Neo4j 409: [email] is already a member (already_member)',
		);
	});

	it('keeps the route and drops the ids sent in it', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'GET',
					url: '/v2beta1/organizations/{organization_id}/projects/{project_id}',
					path: { organization_id: ORG, project_id: PROJECT },
				},
				{
					errors: [
						{ message: `Project ${PROJECT} not found`, reason: 'not_found' },
					],
				},
				404,
			),
			'aura-token-7d1e9c',
		);
		expect(error.url).toBe(
			`${NEO4J_API_BASE}/v2beta1/organizations/{organization_id}/projects/{project_id}`,
		);
		expect(error.message).toBe(
			'Neo4j 404: Project [REDACTED] not found (not_found)',
		);
	});
});

describe('error bodies (Y30, Y51)', () => {
	it('reads the GDS session error {id, message, reason}', () => {
		expect(
			neo4jErrorMessage(404, 'Not Found', {
				id: '0c7b3f5e',
				message: 'Session not found',
				reason: 'SESSION_NOT_FOUND',
			}),
		).toBe('Neo4j 404: Session not found (SESSION_NOT_FOUND)');
	});

	it('reads the agent invocation error {message, type, status_code}', () => {
		expect(
			neo4jErrorMessage(502, 'Bad Gateway', {
				message: 'The agent tool call failed',
				type: 'EXECUTION_ERROR',
				status_code: 500,
			}),
		).toBe('Neo4j 502: The agent tool call failed (EXECUTION_ERROR)');
	});

	it('reads an OAuth-style body {error, error_description}', () => {
		expect(
			neo4jErrorMessage(401, 'Unauthorized', {
				error: 'invalid_token',
				error_description: 'The access token expired',
			}),
		).toBe('Neo4j 401: invalid_token: The access token expired');
	});
});

describe('429 retries (core would sleep any Retry-After in full)', () => {
	function limited(retryAfter?: number) {
		return new ApiError(
			{ method: 'GET', url: '/v1/instances' },
			{
				url: `${NEO4J_API_BASE}/v1/instances`,
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: { error: 'Too Many Requests' },
			},
			'Too Many Requests',
			retryAfter === undefined ? undefined : { retryAfter },
		);
	}

	it('sends each request once through core', () => {
		expect(NEO4J_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
	});

	it('waits a short Retry-After, else 1, 2 and 4 seconds, three times at most', () => {
		expect(neo4jRetryWaitMs(limited(12_000), 1)).toBe(12_000);
		expect(neo4jRetryWaitMs(limited(), 1)).toBe(1000);
		expect(neo4jRetryWaitMs(limited(), 2)).toBe(2000);
		expect(neo4jRetryWaitMs(limited(), 3)).toBe(4000);
		expect(neo4jRetryWaitMs(limited(), 4)).toBeUndefined();
	});

	it('fails at once when the reset is more than a minute away', () => {
		expect(neo4jRetryWaitMs(limited(60_000), 1)).toBe(60_000);
		expect(neo4jRetryWaitMs(limited(60_001), 1)).toBeUndefined();
	});

	it('never retries another status', () => {
		const notFound = new ApiError(
			{ method: 'GET', url: '/v1/instances/2f49c2b3' },
			{
				url: `${NEO4J_API_BASE}/v1/instances/2f49c2b3`,
				ok: false,
				status: 404,
				statusText: 'Not Found',
				body: {},
			},
			'Not Found',
		);
		expect(neo4jRetryWaitMs(notFound, 1)).toBeUndefined();
	});
});
