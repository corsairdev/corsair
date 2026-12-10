import { dbtcloudEndpointMeta } from './endpoints/catalog';
import { dbtcloudOperations } from './endpoints/manifest';
import type { DbtcloudContext } from './index';
import { createDbtcloudOperation, dbtcloudSecretFieldsOf } from './index';

// Hand-written wire cases with literal URLs, bodies and answers from dbt
// Cloud's docs: the Administrative API v2/v3 specs
// (github.com/dbt-labs/dbt-cloud-openapi-spec), "Access URLs", "API rate
// limits", "Service account tokens" and "Webhooks for your jobs". Ids are the
// docs' own samples where they give one.

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> } | undefined>;
};

const TOKEN = 'dbtc_test-token-5e1a9f';
const ACCOUNT = 43786;
const EMEA = JSON.stringify({ key: TOKEN, accessUrl: 'https://emea.dbt.com' });

const ctx = (key: string = TOKEN) =>
	({
		key,
		options: {},
		$getAccountId: async () => 'test-account',
	}) as unknown as DbtcloudContext;

/** dbt Cloud's success envelope. */
const ok = (data: unknown) => ({
	status: {
		code: 200,
		is_success: true,
		user_message: 'Success!',
		developer_message: '',
	},
	data,
});

function answer(
	status: number,
	body?: unknown,
	headers: Record<string, string> = {},
) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers:
			body === undefined
				? headers
				: { 'content-type': 'application/json', ...headers },
	});
}

const headersOf = (call: unknown[] | undefined) =>
	new Headers((call?.[1] as RequestInit | undefined)?.headers);
const urlOf = (call: unknown[] | undefined) => String(call?.[0]);
const methodOf = (call: unknown[] | undefined) =>
	(call?.[1] as RequestInit | undefined)?.method ?? 'GET';
const bodyOf = (call: unknown[] | undefined) =>
	JSON.parse(String((call?.[1] as RequestInit | undefined)?.body));

afterEach(() => jest.restoreAllMocks());

describe('access URLs and auth (Y22)', () => {
	it('sends a bare token to cloud.getdbt.com as `Authorization: Bearer`', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(answer(200, ok([])));
		await createDbtcloudOperation('runs.list')(ctx(), {
			account_id: ACCOUNT,
			limit: 5,
		});
		expect(urlOf(fetch.mock.calls[0])).toBe(
			`https://cloud.getdbt.com/api/v2/accounts/${ACCOUNT}/runs/?limit=5`,
		);
		expect(headersOf(fetch.mock.calls[0]).get('authorization')).toBe(
			`Bearer ${TOKEN}`,
		);
	});

	it("sends a bound token to its account's own access URL", async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(answer(200, ok({ id: ACCOUNT, name: 'Acme' })));
		await createDbtcloudOperation('accounts.get')(ctx(EMEA), {
			account_id: ACCOUNT,
		});
		expect(urlOf(fetch.mock.calls[0])).toBe(
			`https://emea.dbt.com/api/v2/accounts/${ACCOUNT}/`,
		);
		expect(headersOf(fetch.mock.calls[0]).get('authorization')).toBe(
			`Bearer ${TOKEN}`,
		);
	});

	it('refuses a bound access URL outside getdbt.com and dbt.com before sending', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		const forged = JSON.stringify({
			key: TOKEN,
			accessUrl: 'https://cloud.getdbt.com.attacker.example',
		});
		await expect(
			createDbtcloudOperation('accounts.get')(ctx(forged), {
				account_id: ACCOUNT,
			}),
		).rejects.toThrow('Invalid dbt Cloud access URL');
		expect(fetch).not.toHaveBeenCalled();
	});
});

describe('jobs and runs', () => {
	it('triggers a run with its cause (POST /api/v2/accounts/{id}/jobs/{job_id}/run/)', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				answer(200, ok({ id: 41250733, job_definition_id: 908811, status: 1 })),
			);
		const run = await createDbtcloudOperation('jobs.run')(ctx(), {
			account_id: ACCOUNT,
			job_id: 908811,
			cause: 'Triggered by the nightly scheduler',
		});
		expect(methodOf(fetch.mock.calls[0])).toBe('POST');
		expect(urlOf(fetch.mock.calls[0])).toBe(
			`https://cloud.getdbt.com/api/v2/accounts/${ACCOUNT}/jobs/908811/run/`,
		);
		expect(bodyOf(fetch.mock.calls[0])).toEqual({
			cause: 'Triggered by the nightly scheduler',
		});
		expect(run).toMatchObject({ data: { id: 41250733 } });
	});

	it('never sends `state` (2 deletes the record): job updates refuse it', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		const error = await createDbtcloudOperation('jobs.update')(ctx(), {
			...docs.apiExamples['jobs.update']?.args,
			state: 2,
		} as never).then(
			() => new Error('the call was sent'),
			(e: unknown) => e as Error,
		);
		expect(error.message).toContain('1 unknown field');
		// The fields the operation takes leave `state` out.
		expect(error.message).not.toMatch(/\bstate\b/);
		expect(fetch).not.toHaveBeenCalled();
	});
});

describe('429 (five-minute cooldown)', () => {
	it('fails at once without Retry-After', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			answer(429, {
				status: {
					code: 429,
					is_success: false,
					user_message: 'Too many requests.',
					developer_message: '',
				},
				data: null,
			}),
		);
		await expect(
			createDbtcloudOperation('runs.list')(ctx(), { account_id: ACCOUNT }),
		).rejects.toMatchObject({ status: 429 });
		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it('retries after a short Retry-After (SCIM user writes: 20 per 5 seconds)', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(
					429,
					{ detail: 'Too many requests' },
					{
						'retry-after': '0',
						'x-rate-limit-retry-after-seconds': '0',
					},
				),
			)
			.mockResolvedValueOnce(answer(200, ok([])));
		await createDbtcloudOperation('runs.list')(ctx(), { account_id: ACCOUNT });
		expect(fetch).toHaveBeenCalledTimes(2);
	});
});

describe('stored credentials never leave in an answer (secrets.ts)', () => {
	it('strips the OAuth secrets and key from a connection read', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			answer(
				200,
				ok({
					id: 213409,
					name: 'Snowflake prod',
					adapter_version: 'snowflake_v0',
					config: {
						account: 'ab12345.us-east-1',
						database: 'ANALYTICS',
						warehouse: 'TRANSFORMING',
						oauth_client_id: 'sf-oauth-client',
						oauth_client_secret: 'sf-oauth-secret-3c9a',
						private_key: '-----BEGIN PRIVATE KEY-----MIIEv',
						client_secret: 'bq-client-secret',
						application_secret: 'fabric-app-secret',
					},
				}),
			),
		);
		const connection = await createDbtcloudOperation('connections.get')(ctx(), {
			account_id: ACCOUNT,
			id: 213409,
		});
		const text = JSON.stringify(connection);
		expect(text).toContain('sf-oauth-client');
		for (const secret of [
			'sf-oauth-secret-3c9a',
			'BEGIN PRIVATE KEY',
			'bq-client-secret',
			'fabric-app-secret',
		]) {
			expect(text).not.toContain(secret);
		}
	});

	it("strips a credential's refresh token and password", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			answer(
				200,
				ok([
					{
						id: 361870,
						type: 'snowflake',
						user: 'DBT_TRANSFORMER',
						_refresh_token: 'sf-refresh-77aa',
						password: 'warehouse-pass-1',
					},
				]),
			),
		);
		const credentials = await createDbtcloudOperation('credentials.list')(
			ctx(),
			{
				account_id: ACCOUNT,
				project_id: 270542,
			},
		);
		const text = JSON.stringify(credentials);
		expect(text).toContain('DBT_TRANSFORMER');
		expect(text).not.toContain('sf-refresh-77aa');
		expect(text).not.toContain('warehouse-pass-1');
	});

	it('strips token values from token lists, and keeps the one a create returns on purpose', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(
					200,
					ok([
						{
							id: 9021,
							name: 'Local CLI',
							token_string: 'dbtu_listed-secret',
							token: 'dbtu_listed-secret',
						},
					]),
				),
			)
			.mockResolvedValueOnce(
				answer(
					201,
					ok({ id: 9022, name: 'Local CLI', token_string: 'dbtu_new-token' }),
				),
			);
		const list = await createDbtcloudOperation('personalAccessTokens.list')(
			ctx(),
			{ account_id: ACCOUNT, user_id: 82041 },
		);
		expect(JSON.stringify(list)).not.toContain('dbtu_listed-secret');
		const created = await createDbtcloudOperation(
			'personalAccessTokens.create',
		)(ctx(), { account_id: ACCOUNT, user_id: 82041, name: 'Local CLI' });
		expect(JSON.stringify(created)).toContain('dbtu_new-token');
	});

	it('names only operations that exist, and gates every creator that returns a credential', () => {
		const ids = new Set(dbtcloudOperations.map((o) => o.id));
		const stripped = dbtcloudOperations
			.map((o) => o.id)
			.filter((id) => dbtcloudSecretFieldsOf(id).length > 0);
		expect(stripped).toHaveLength(18);
		expect(stripped.filter((id) => !ids.has(id))).toEqual([]);
		for (const id of [
			'serviceTokens.create',
			'personalAccessTokens.create',
			'personalAccessTokens.rotate',
			'scimConfig.createToken',
			'webhooks.create',
		] as const) {
			expect(dbtcloudSecretFieldsOf(id)).toEqual([]);
			expect(dbtcloudEndpointMeta[id].riskLevel).toBe('destructive');
		}
	});
});

describe('risk levels that need a reason (R8, Y26, Y60)', () => {
	const level = (id: keyof typeof dbtcloudEndpointMeta) =>
		dbtcloudEndpointMeta[id].riskLevel;

	it('rates every run start destructive, with the models-built spend (Y88)', () => {
		// dbt: a rerun or retry enqueues a new run; every run rebuilds models
		// and counts toward the plan's monthly models-built quota.
		for (const id of ['jobs.run', 'jobs.rerun', 'runs.retry'] as const) {
			expect(level(id)).toBe('destructive');
			expect(dbtcloudEndpointMeta[id].description).toContain(
				"counts toward the plan's monthly models-built quota",
			);
		}
		expect(level('runs.cancel')).toBe('write');
	});

	it('rates account-wide defaults and bulk variable writes destructive (Y87, X6)', () => {
		for (const id of [
			'accounts.patch',
			'accounts.update',
			'environmentVariables.createBulk',
			'environmentVariables.updateBulk',
		] as const) {
			expect(level(id)).toBe('destructive');
		}
		expect(dbtcloudEndpointMeta['accounts.update'].description).not.toContain(
			'run slots',
		);
	});

	it('rates access, network and notification controls destructive', () => {
		for (const id of [
			'ipRestrictions.enable',
			'serviceTokens.update',
			'licenses.updatePermissions',
			'groups.assignPermissions',
			'notifications.unsubscribe',
			'webhooks.update',
		] as const) {
			expect(level(id)).toBe('destructive');
		}
	});

	it('rates the cache clear write and the webhook test write', () => {
		expect(level('environments.clearSaoCache')).toBe('write');
		expect(level('webhooks.test')).toBe('write');
	});
});
