import { ApiError } from 'corsair/http';
import { snykRetryWaitMs, withoutRequestData } from './client';
import { snykEndpointMeta } from './endpoints/catalog';
import { customerMapKeys } from './endpoints/openapi-schema';
import { errorHandlers } from './error-handlers';
import type { SnykContext } from './index';
import { createSnykOperation } from './index';
import { snykLinkPages } from './link-paging';

// Fixes from review 4 of corsairdev/corsair#3299, each against a literal
// answer: the 401 body is the one api.snyk.io sent to a no-key probe.

const KEY = 'snyk-test-token-5c1e9a';
const ORG = '4a18d42f-0706-4ad0-b127-24078731fbed';
const GROUP = 'a060a49f-636e-480f-9e14-38e773b2a97f';
const PROJECT = 'af137b96-6966-46c1-826b-2e79ac49bbd9';
const REQUEST_ID = '4b58e274-ec62-4fab-917b-1d2c48d6bdef';

/** What api.snyk.io answered to a call with no key (probed 12-09). */
const PROBED_401 = {
	jsonapi: { version: '1.0' },
	errors: [{ status: '401', details: 'Unauthorized' }],
};

const ctx = () =>
	({
		key: KEY,
		options: {},
		$getAccountId: async () => 'test-account',
	}) as unknown as SnykContext;

function answer(
	status: number,
	body: unknown,
	headers: Record<string, string> = {},
) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/vnd.api+json', ...headers },
	});
}

async function failureOf(call: Promise<unknown>): Promise<ApiError> {
	const error = await call.then(
		() => new Error('the call succeeded'),
		(caught: unknown) => caught,
	);
	expect(error).toBeInstanceOf(ApiError);
	return error as ApiError;
}

afterEach(() => jest.restoreAllMocks());

describe('error reasons', () => {
	it("reads the `details` field of Snyk's 401", async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(401, PROBED_401));
		const error = await failureOf(
			createSnykOperation('projects.get')(ctx(), {
				org_id: ORG,
				project_id: PROJECT,
			}),
		);
		expect(error.status).toBe(401);
		expect(error.message).toBe('Snyk 401: Unauthorized');
	});

	it("keeps Snyk's request id on a call the plugin sends itself", async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(401, PROBED_401, { 'snyk-request-id': REQUEST_ID }),
			);
		const error = await failureOf(
			createSnykOperation('groups.tags.list')(ctx(), { groupId: GROUP }),
		);
		expect(error.message).toBe(
			`Snyk 401: Unauthorized (snyk-request-id ${REQUEST_ID})`,
		);
	});

	it('keeps the v1 error reference when there is no snyk-request-id', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(
					404,
					{ code: 404, message: 'Group was not found', error: 'Not Found' },
					{ 'x-error-reference': 'b5bc0f6e-7c0e-4b8a-9d3f-1a2b3c4d5e6f' },
				),
			);
		const error = await failureOf(
			createSnykOperation('groups.tags.list')(ctx(), { groupId: GROUP }),
		);
		expect(error.message).toContain('b5bc0f6e-7c0e-4b8a-9d3f-1a2b3c4d5e6f');
	});

	it('drops the strings a call sent, joined list items too, and keeps listed values', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(400, {
				jsonapi: { version: '1.0' },
				errors: [
					{
						status: '400',
						detail:
							'no production project named payments-ledger-api or refunds-worker',
					},
				],
			}),
		);
		const error = await failureOf(
			createSnykOperation('projects.list')(ctx(), {
				org_id: ORG,
				names: ['payments-ledger-api', 'refunds-worker'],
				lifecycle: ['production'],
			}),
		);
		expect(String(fetch.mock.calls[0]?.[0])).toContain(
			'names=payments-ledger-api%2Crefunds-worker',
		);
		expect(error.message).not.toContain('payments-ledger-api');
		expect(error.message).not.toContain('refunds-worker');
		expect(error.message).toContain('no production project named');
	});

	it('keeps numbers in the reason unless they were sent under a secret-looking key (Y49)', () => {
		const error = withoutRequestData(
			new ApiError(
				{ method: 'POST', url: `/v1/org/${ORG}/invite` },
				{
					url: `https://api.snyk.io/v1/org/${ORG}/invite`,
					ok: false,
					status: 422,
					statusText: 'Unprocessable Entity',
					body: {
						code: 422,
						message: 'limit 20 is above 10; pin 4417 refused',
					},
				},
				'Unprocessable Entity',
			),
			KEY,
			'https://api.snyk.io',
			[],
			[],
			{ sent: { body: { limit: 20, pin_code: 4417 } } },
		);
		expect(error.message).toContain('limit 20 is above 10');
		expect(error.message).not.toContain('4417');
	});
});

describe('which sent values are scrubbed (Y49, Y78, Y79)', () => {
	const rejected = (message: string) =>
		new ApiError(
			{ method: 'POST', url: `/v1/org/${ORG}/invite` },
			{
				url: `https://api.snyk.io/v1/org/${ORG}/invite`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable Entity',
				body: { code: 422, message },
			},
			'Unprocessable Entity',
		);

	it('reads secret fields by whole name segment, not inside ordinary names', () => {
		const error = withoutRequestData(
			rejected(
				'page 3 of 5, 4000 tokens max, country 44: code 918273 expired for +1 phone 4155550142',
			),
			KEY,
			'https://api.snyk.io',
			[],
			[],
			{
				sent: {
					body: {
						page_number: 3,
						max_tokens: 4000,
						country_code: 44,
						otp_code: 918273,
						phoneNumber: 4155550142,
					},
				},
			},
		);
		expect(error.message).toBe(
			'Snyk 422: page 3 of 5, 4000 tokens max, country 44: code [REDACTED] expired for +1 phone [REDACTED]',
		);
	});

	// Y91: indexOf('') never moves on; an empty value must not reach the scrub.
	it('returns with an empty value under a secret-named field', () => {
		const error = withoutRequestData(
			rejected('api_key may not be blank'),
			KEY,
			'https://api.snyk.io',
			[],
			[],
			{ sent: { body: { api_key: '', token: '' } } },
		);
		expect(error.message).toBe('Snyk 422: api_key may not be blank');
	});

	it('returns with an empty value under a normal field', () => {
		const error = withoutRequestData(
			rejected('name may not be blank'),
			KEY,
			'https://api.snyk.io',
			[],
			[],
			{ sent: { body: { name: '', description: '' }, query: { names: '' } } },
		);
		expect(error.message).toBe('Snyk 422: name may not be blank');
	});

	it("keeps Snyk's support address when the call sent its name (Y97)", () => {
		const error = withoutRequestData(
			rejected('Group support is locked; contact support@snyk.io'),
			KEY,
			'https://api.snyk.io',
			[],
			[],
			{ sent: { body: { name: 'support' } } },
		);
		expect(error.message).toBe(
			'Snyk 422: Group [REDACTED] is locked; contact support@snyk.io',
		);
	});

	it('keeps a sent severity setting and a count in the reason (Y81, Y98)', () => {
		const error = withoutRequestData(
			rejected('severity_threshold high allows at most 25 ignores'),
			KEY,
			'https://api.snyk.io',
			[],
			[],
			{ sent: { body: { severity_threshold: 'high', ignore_count: 25 } } },
		);
		expect(error.message).toBe(
			'Snyk 422: severity_threshold high allows at most 25 ignores',
		);
	});

	it('scrubs a sent name where it stands alone and keeps the words it is part of', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(400, {
				jsonapi: { version: '1.0' },
				errors: [
					{
						status: '400',
						detail:
							'project pay is archived; payments and repay projects match, the name is in use',
					},
				],
			}),
		);
		const error = await failureOf(
			createSnykOperation('projects.list')(ctx(), {
				org_id: ORG,
				names: ['pay', 'is'],
			}),
		);
		expect(error.message).toBe(
			'Snyk 400: project [REDACTED] is archived; payments and repay projects match, the name is in use',
		);
	});
});

describe('retries', () => {
	const failed = (
		method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE',
		status: number,
	) =>
		new ApiError(
			{ method, url: `/rest/orgs/${ORG}/test_jobs/x` },
			{
				url: `https://api.snyk.io/rest/orgs/${ORG}/test_jobs/x`,
				ok: false,
				status,
				statusText: 'Bad Gateway',
				body: '',
			},
			'Bad Gateway',
		);

	it('retries a 5xx only on a GET; a POST may have started a job (Y61)', async () => {
		const handler = errorHandlers.SERVER_ERROR.handler;
		await expect(handler(failed('GET', 502))).resolves.toMatchObject({
			maxRetries: 2,
		});
		for (const method of ['POST', 'PATCH', 'PUT', 'DELETE'] as const) {
			await expect(handler(failed(method, 502))).resolves.toEqual({
				maxRetries: 0,
			});
		}
	});

	it('keeps all the 429 waits of one call within a minute (Y64)', () => {
		const limited = new ApiError(
			{ method: 'GET', url: '/rest/self' },
			{
				url: 'https://api.snyk.io/rest/self',
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: '',
			},
			'Too Many Requests',
			{ retryAfter: 30_000 },
		);
		expect(snykRetryWaitMs(limited, 1, 0)).toBe(30_000);
		expect(snykRetryWaitMs(limited, 2, 30_000)).toBe(30_000);
		expect(snykRetryWaitMs(limited, 3, 60_000)).toBeUndefined();
	});
});

describe('schemas', () => {
	it('takes registry fields Snyk allows beyond the listed ones (additionalProperties: true)', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(200, { jsonapi: { version: '1.0' } }));
		const registry = {
			type: 'direct' as const,
			repository: 'https://npm.acme.example/registry/',
			scope: '@acme',
			always_auth: true,
		};
		await createSnykOperation('settings.openSourceLanguages.update')(ctx(), {
			org_id: ORG,
			language: 'javascript',
			data: {
				type: 'language_settings',
				id: ORG,
				attributes: {
					package_managers: {
						npm: {
							exclude_lockfile_in_pr: false,
							include_dev_dependencies: true,
							strict_out_of_sync: true,
							registries: [registry],
						},
					},
				},
			},
		});
		const sent = JSON.parse(
			String((fetch.mock.calls[0]?.[1] as RequestInit).body),
		);
		expect(sent.data.attributes.package_managers.npm.registries[0]).toEqual(
			registry,
		);
	});

	it('collects every key past the depth the declared schema is walked', () => {
		const nest = (depth: number): Record<string, unknown> =>
			depth === 0
				? { type: 'string' }
				: { type: 'object', properties: { level: nest(depth - 1) } };
		const value = (depth: number): unknown =>
			depth === 0 ? 'leaf' : { level: value(depth - 1) };
		expect(customerMapKeys(nest(5), value(5))).toEqual([]);
		expect(customerMapKeys(nest(14), value(14))).toContain('level');
	});

	it('reads a relative Link against the API host', () => {
		expect(
			snykLinkPages(
				'<?page=2&perPage=10>; rel=next, </v1/group/x/tags?page=5&perPage=10>; rel="last"',
			),
		).toEqual({ next: 2, last: 5 });
	});
});

describe('risk levels (Y60)', () => {
	it.each([
		'ignores.create',
		'policies.create',
		'policies.update',
		'groups.policies.create',
		'groups.policies.update',
		'projects.deactivate',
		'projects.activate',
		'projects.update',
		'orgs.create',
		'settings.broker.create',
		'groups.brokerSettings.create',
		'tenants.brokerConnections.createIntegration',
		'settings.privateRegistries.update',
		'settings.ecosystemBroker.update',
	] as const)('marks %s destructive', (id) => {
		expect(snykEndpointMeta[id].riskLevel).toBe('destructive');
	});

	it('keeps webhooks.ping a write: it sends a ping to our own webhook URL', () => {
		expect(snykEndpointMeta['webhooks.ping'].riskLevel).toBe('write');
	});
});
