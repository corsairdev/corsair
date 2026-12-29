import { ApiError } from 'corsair/http';
import type { DbtcloudContext } from './index';
import { createDbtcloudOperation } from './index';

// Review 5 (12-10): the Discovery API query, the audit log export download,
// the group permission array body, credentials nested in answers and the
// error scrub. Literal URLs and bodies; dbt's own words where it gives them
// ("Discovery API", "Access URLs", "Audit log", the v2/v3 specs).

const TOKEN = 'dbtc_test-token-5e1a9f';
const ACCOUNT = 43786;
const PROJECT = 270542;
const at = (accessUrl: string) => JSON.stringify({ key: TOKEN, accessUrl });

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

/** dbt Cloud's error envelope, with a 400's field errors in `data`. */
const failed = (code: number, userMessage: string, data: unknown = null) => ({
	status: {
		code,
		is_success: false,
		user_message: userMessage,
		developer_message: '',
	},
	data,
});

function answer(
	status: number,
	body?: unknown,
	headers: Record<string, string> = {},
) {
	return new Response(
		body === undefined
			? null
			: body instanceof Uint8Array
				? body
				: JSON.stringify(body),
		{
			status,
			headers:
				body === undefined || body instanceof Uint8Array
					? headers
					: { 'content-type': 'application/json', ...headers },
		},
	);
}

const urlOf = (call: unknown[] | undefined) => String(call?.[0]);
const initOf = (call: unknown[] | undefined) =>
	call?.[1] as RequestInit | undefined;
const headersOf = (call: unknown[] | undefined) =>
	new Headers(initOf(call)?.headers);
const bodyOf = (call: unknown[] | undefined) =>
	JSON.parse(String(initOf(call)?.body));

afterEach(() => {
	jest.restoreAllMocks();
});

describe('discovery.query (Discovery API)', () => {
	const QUERY =
		'query ($environmentId: BigInt!) { environment(id: $environmentId) { applied { models(first: 5) { edges { node { name } } } } } }';

	it.each([
		['https://cloud.getdbt.com', 'https://metadata.cloud.getdbt.com/graphql'],
		['https://emea.dbt.com', 'https://metadata.emea.dbt.com/graphql'],
		['https://ab123.us1.dbt.com', 'https://ab123.metadata.us1.dbt.com/graphql'],
	])('sends the query from %s to %s with the token', async (access, url) => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(200, {
				data: {
					environment: {
						applied: { models: { edges: [{ node: { name: 'orders' } }] } },
					},
				},
			}),
		);
		const result = await createDbtcloudOperation('discovery.query')(
			ctx(at(access)),
			{ query: QUERY, variables: { environmentId: 218762 } },
		);
		expect(fetch).toHaveBeenCalledTimes(1);
		expect(urlOf(fetch.mock.calls[0])).toBe(url);
		expect(initOf(fetch.mock.calls[0])?.method).toBe('POST');
		expect(headersOf(fetch.mock.calls[0]).get('authorization')).toBe(
			`Bearer ${TOKEN}`,
		);
		expect(bodyOf(fetch.mock.calls[0])).toEqual({
			query: QUERY,
			variables: { environmentId: 218762 },
		});
		expect(JSON.stringify(result)).toContain('orders');
	});

	it('refuses a mutation before sending', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createDbtcloudOperation('discovery.query')(ctx(), {
				query: '# write\nmutation { deleteModel(id: 1) }',
			}),
		).rejects.toThrow(
			'dbt Cloud discovery.query runs queries only: the Discovery API has no mutations or subscriptions',
		);
		expect(fetch).not.toHaveBeenCalled();
	});

	it('keeps the token out of a failed answer', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(401, { errors: [{ message: `Invalid token ${TOKEN}` }] }),
			);
		const error = await createDbtcloudOperation('discovery.query')(ctx(), {
			query: QUERY,
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).not.toContain(TOKEN);
	});
});

describe('auditLogs.getExportDownload', () => {
	const LINK =
		'https://dbt-audit-exports.s3.amazonaws.com/43786/9b2e.csv.gz?X-Amz-Signature=5f0c1e';

	it('downloads the file the signed link names and never returns the link', async () => {
		const bytes = new Uint8Array([31, 139, 8, 0]);
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(200, ok({ download_url: LINK })))
			.mockResolvedValueOnce(
				answer(200, bytes, { 'content-type': 'application/gzip' }),
			);
		const file = await createDbtcloudOperation('auditLogs.getExportDownload')(
			ctx(),
			{ account_id: ACCOUNT, job_identifier: '9b2e' },
		);
		expect(urlOf(fetch.mock.calls[0])).toBe(
			`https://cloud.getdbt.com/api/v3/accounts/${ACCOUNT}/audit-logs/export/9b2e/download/`,
		);
		expect(urlOf(fetch.mock.calls[1])).toBe(LINK);
		// The signed link works without a token: no Authorization goes with it.
		expect(headersOf(fetch.mock.calls[1]).get('authorization')).toBeNull();
		expect(JSON.stringify(file)).not.toContain('X-Amz-Signature');
		expect(file).toMatchObject({ contentType: 'application/gzip' });
	});

	it('says to check the export status when no link came back', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(200, ok({ status: 'pending' })));
		await expect(
			createDbtcloudOperation('auditLogs.getExportDownload')(ctx(), {
				account_id: ACCOUNT,
				job_identifier: '9b2e',
			}),
		).rejects.toThrow(
			'dbt Cloud auditLogs.getExportDownload answered without a download link; check the export with auditLogs.getExportStatus',
		);
	});

	it('keeps the link out of a failed download', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(200, ok({ download_url: LINK })))
			.mockResolvedValueOnce(answer(403));
		const error = await createDbtcloudOperation('auditLogs.getExportDownload')(
			ctx(),
			{ account_id: ACCOUNT, job_identifier: '9b2e' },
		).catch((e: unknown) => e);
		expect((error as Error).message).toBe(
			'dbt Cloud audit log export download failed: HTTP 403 Forbidden',
		);
	});
});

describe('groups.assignPermissions (spec fix: the body is the array)', () => {
	it('sends the permissions as the JSON body', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(200, ok([])));
		const permissions = [
			{
				account_id: ACCOUNT,
				group_id: 531,
				all_projects: true,
				permission_set: 'analyst' as const,
				writable_environment_categories: ['development' as const],
			},
		];
		await createDbtcloudOperation('groups.assignPermissions')(ctx(), {
			account_id: ACCOUNT,
			group_id: 531,
			permissions,
		});
		expect(urlOf(fetch.mock.calls[0])).toBe(
			`https://cloud.getdbt.com/api/v3/accounts/${ACCOUNT}/group-permissions/531/`,
		);
		expect(bodyOf(fetch.mock.calls[0])).toEqual(permissions);
	});
});

describe('path fields the body declares too (Y99)', () => {
	it('jobs.create sends account_id in the path and the body', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(201, ok({ id: 567183 })));
		await createDbtcloudOperation('jobs.create')(ctx(), {
			account_id: ACCOUNT,
			environment_id: 218762,
			errors_on_lint_failure: true,
			execution: { timeout_seconds: 3600 },
			generate_docs: true,
			lifecycle_webhooks: true,
			name: 'Nightly build',
			project_id: PROJECT,
			run_compare_changes: true,
			run_generate_sources: true,
			run_lint: true,
			settings: { target_name: 'prod', threads: 4 },
			triggers: { github_webhook: true, schedule: true },
		});
		expect(urlOf(fetch.mock.calls[0])).toBe(
			`https://cloud.getdbt.com/api/v2/accounts/${ACCOUNT}/jobs/`,
		);
		expect(bodyOf(fetch.mock.calls[0])).toMatchObject({
			account_id: ACCOUNT,
			project_id: PROJECT,
			environment_id: 218762,
		});
	});
});

describe('credentials nested in answers (Y84)', () => {
	const environment = {
		id: 218762,
		name: 'Production',
		credentials: {
			id: 361870,
			type: 'snowflake',
			user: 'DBT_TRANSFORMER',
			password: 'warehouse-pass-1',
			private_key_passphrase: 'pk-pass-9',
		},
	};

	it.each([
		['jobs.get', { account_id: ACCOUNT, id: 567183 }],
		['runs.get', { account_id: ACCOUNT, id: 70403103 }],
	] as const)(
		'%s drops the password of an included environment',
		async (id, args) => {
			jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					answer(200, ok({ id: 1, account_id: ACCOUNT, environment })),
				);
			const result = await createDbtcloudOperation(id)(ctx(), args);
			const text = JSON.stringify(result);
			expect(text).toContain('DBT_TRANSFORMER');
			expect(text).not.toContain('warehouse-pass-1');
			expect(text).not.toContain('pk-pass-9');
		},
	);

	it('extendedAttributes.get drops a literal password and keeps a secret variable reference', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				200,
				ok({
					id: 92,
					project_id: PROJECT,
					extended_attributes: {
						password: 'literal-pass-44',
						token: "{{ env_var('DBT_ENV_SECRET_TOKEN') }}",
						schema: 'analytics',
					},
				}),
			),
		);
		const result = await createDbtcloudOperation('extendedAttributes.get')(
			ctx(),
			{ account_id: ACCOUNT, project_id: PROJECT, id: 92 },
		);
		const text = JSON.stringify(result);
		expect(text).not.toContain('literal-pass-44');
		expect(text).toContain('DBT_ENV_SECRET_TOKEN');
		expect(text).toContain('analytics');
	});

	it('semanticLayerCredentials.list drops the warehouse secrets', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				200,
				ok([
					{
						id: 12,
						name: 'SL Snowflake',
						values: {
							user: 'SL_USER',
							password: 'sl-pass-2',
							private_key: '-----BEGIN PRIVATE KEY-----MIIEv',
						},
					},
				]),
			),
		);
		const result = await createDbtcloudOperation(
			'semanticLayerCredentials.list',
		)(ctx(), { account_id: ACCOUNT });
		const text = JSON.stringify(result);
		expect(text).toContain('SL_USER');
		expect(text).not.toContain('sl-pass-2');
		expect(text).not.toContain('BEGIN PRIVATE KEY');
	});

	it('serviceTokens.get drops the token and the Semantic Layer credentials secrets', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				200,
				ok({
					id: 7,
					name: 'Semantic Layer',
					token_string: 'dbtc_listed-secret',
					semantic_layer_credentials: [
						{ id: 3, values: { user: 'SL_USER', password: 'sl-pass-3' } },
					],
				}),
			),
		);
		const result = await createDbtcloudOperation('serviceTokens.get')(ctx(), {
			account_id: ACCOUNT,
			id: 7,
		});
		const text = JSON.stringify(result);
		expect(text).not.toContain('dbtc_listed-secret');
		expect(text).not.toContain('sl-pass-3');
		expect(text).toContain('SL_USER');
	});

	it('webhooks.get masks a secret in the client URL and drops the HMAC secret', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				200,
				ok({
					id: 'wsu_12345abcde',
					name: 'Run alerts',
					client_url: 'https://hooks.acme.com/dbt?code=fn-key-88&team=data',
					hmac_secret: 'hmac-live-7',
					event_types: ['job.run.completed'],
				}),
			),
		);
		const result = await createDbtcloudOperation('webhooks.get')(ctx(), {
			account_id: ACCOUNT,
			subscription_id: 'wsu_12345abcde',
		});
		const text = JSON.stringify(result);
		expect(text).not.toContain('fn-key-88');
		expect(text).not.toContain('hmac-live-7');
		expect(text).toContain('code=REDACTED');
		expect(text).toContain('team=data');
	});
});

describe('error scrub (Y79, Y81, Y91, Y97, Y98)', () => {
	const JOB = {
		account_id: ACCOUNT,
		environment_id: 218762,
		errors_on_lint_failure: true,
		execution: { timeout_seconds: 3600 },
		generate_docs: true,
		lifecycle_webhooks: true,
		name: 'Nightly build',
		project_id: PROJECT,
		run_compare_changes: true,
		run_generate_sources: true,
		run_lint: true,
		settings: { target_name: 'default', threads: 4 },
		triggers: { github_webhook: true, schedule: true },
	};

	it('keeps the settings values the call sent and scrubs the name (Y79, Y81)', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				400,
				failed(400, 'The request was invalid.', {
					dbt_version: [
						'"latest-fusion" is not available for target default with 4 threads; job Nightly build was not saved.',
					],
				}),
			),
		);
		const error = await createDbtcloudOperation('jobs.create')(ctx(), {
			...JOB,
			dbt_version: 'latest-fusion',
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'dbt Cloud 400: The request was invalid.: dbt_version: "latest-fusion" is not available for target default with 4 threads; job [REDACTED] was not saved.',
		);
	});

	// Review 5 #4's own probes: a sent count and a release track inside dbt's words.
	it('keeps a sent state and thread count in the reason (Y98)', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				400,
				failed(400, 'The request was invalid.', {
					threads: ['Ensure this value is greater than or equal to 1.'],
				}),
			),
		);
		const error = await createDbtcloudOperation('credentials.create')(ctx(), {
			account_id: ACCOUNT,
			project_id: PROJECT,
			state: 1,
			target_name: 'default',
			threads: 0,
			type: 'postgres',
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'dbt Cloud 400: The request was invalid.: threads: Ensure this value is greater than or equal to 1.',
		);
	});

	it('keeps a sent release track inside a longer one (Y79)', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				400,
				failed(400, 'The request was invalid.', {
					dbt_version: [
						'"latest-fusion" is not a valid choice. Use latest, compatible or extended.',
					],
				}),
			),
		);
		const error = await createDbtcloudOperation('jobs.create')(ctx(), {
			...JOB,
			dbt_version: 'latest',
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'dbt Cloud 400: The request was invalid.: dbt_version: "latest-fusion" is not a valid choice. Use latest, compatible or extended.',
		);
	});

	it('scrubs a number sent under a secret name and keeps a count (Y98)', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				400,
				failed(400, 'The request was invalid.', {
					config: ['Code 918273 expired; retry after 5432 seconds.'],
				}),
			),
		);
		const error = await createDbtcloudOperation('analyticsCredentials.create')(
			ctx(),
			{
				account_id: ACCOUNT,
				connection_id: 213409,
				config: { otp_code: 918273, retry_seconds: 5432 },
			},
		).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'dbt Cloud 400: The request was invalid.: config: Code [REDACTED] expired; retry after 5432 seconds.',
		);
	});

	it('keeps a timeout the call sent (Y98)', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				400,
				failed(400, 'The request was invalid.', {
					timeout_seconds: ['90000 is above the 86400 second limit.'],
				}),
			),
		);
		const error = await createDbtcloudOperation('jobs.create')(ctx(), {
			...JOB,
			execution: { timeout_seconds: 90000 },
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'dbt Cloud 400: The request was invalid.: timeout_seconds: 90000 is above the 86400 second limit.',
		);
	});

	it("keeps dbt's own support address when the call sent its name (Y97)", async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(
					409,
					failed(
						409,
						'Project support already exists; contact support@getdbt.com',
					),
				),
			);
		const error = await createDbtcloudOperation('projects.create')(ctx(), {
			account_id: ACCOUNT,
			name: 'support',
			type: 0,
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'dbt Cloud 409: Project [REDACTED] already exists; contact support@getdbt.com',
		);
	});

	// A sent value that matches one of the body's own keys (`status`, or the
	// free-form key `user` inside `user_message`) leaves the envelope whole.
	it("keeps dbt's envelope when a sent value matches one of its keys", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				400,
				failed(400, 'The request was invalid.', {
					name: ['Project status already exists.'],
				}),
			),
		);
		const error = await createDbtcloudOperation('projects.create')(ctx(), {
			account_id: ACCOUNT,
			name: 'status',
			type: 0,
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'dbt Cloud 400: The request was invalid.: name: Project [REDACTED] already exists.',
		);
	});

	// Y91: indexOf('') never moves on; an empty value must not reach the scrub.
	// Typed string fields refuse '' (minLength 1), so the free-form objects
	// are the way in.
	it('returns with an empty value under a secret-named field', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				400,
				failed(400, 'The request was invalid.', {
					config: ['This value may not be blank.'],
				}),
			),
		);
		const error = await createDbtcloudOperation('analyticsCredentials.create')(
			ctx(),
			{
				account_id: ACCOUNT,
				connection_id: 213409,
				config: { user: 'DBT_TRANSFORMER', password: '', token: '' },
			},
		).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'dbt Cloud 400: The request was invalid.: config: This value may not be blank.',
		);
	});

	it('returns with an empty value under a normal field', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				400,
				failed(400, 'The request was invalid.', {
					metadata_json: ['This value may not be blank.'],
				}),
			),
		);
		const error = await createDbtcloudOperation('adapters.create')(ctx(), {
			account_id: ACCOUNT,
			project_id: PROJECT,
			adapter_version: 'databricks_v0',
			metadata_json: { type: 'databricks', catalog: '', http_path: '' },
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'dbt Cloud 400: The request was invalid.: metadata_json: This value may not be blank.',
		);
	});
});

// Review 6 rules: a sent value with no letter or digit (Y106), dbt's exact
// addresses (Y117) and the spec's string formats on inputs (Y103).
describe('review 6 (Y103, Y106, Y117)', () => {
	it('keeps the reason whole when a person name is a dash and a space (Y106)', async () => {
		// Before Y106 the quoted ` - ` was scrubbed: "first_name: '[REDACTED]' ...".
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				400,
				failed(400, 'The request was invalid.', {
					first_name: ["' - ' is not a name: it needs a letter."],
				}),
			),
		);
		const error = await createDbtcloudOperation('users.updateProfile')(ctx(), {
			id: 98231,
			first_name: ' - ',
			last_name: ' ',
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			"dbt Cloud 400: The request was invalid.: first_name: ' - ' is not a name: it needs a letter.",
		);
	});

	it('keeps the reason whole with a space under a secret-named field and a dash under an identifier (Y106)', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(
					400,
					failed(
						400,
						"The request was invalid: the account ' - ' does not exist.",
						{ config: ['This value may not be blank.'] },
					),
				),
			);
		const error = await createDbtcloudOperation('analyticsCredentials.create')(
			ctx(),
			{
				account_id: ACCOUNT,
				connection_id: 213409,
				config: {
					user: 'DBT_TRANSFORMER',
					password: ' ',
					account_identifier: ' - ',
				},
			},
		).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			"dbt Cloud 400: The request was invalid: the account ' - ' does not exist.: config: This value may not be blank.",
		);
	});

	it("keeps only dbt's exact address and hosts (Y117)", async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(
					400,
					failed(
						400,
						'Webhook for bob@notgetdbt.com failed; name Private Client support@getdbt.com exists; https://getdbt.com.evil.net/hook is not https://cloud.getdbt.com; write to support@getdbt.com',
					),
				),
			);
		const error = await createDbtcloudOperation('webhooks.update')(ctx(), {
			account_id: ACCOUNT,
			subscription_id: 'wsl_3cGyd9',
			name: 'Private Client support@getdbt.com',
			description: 'bob',
			client_url: 'https://getdbt.com.evil.net/hook',
			event_types: ['job.run.completed'],
			active: true,
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'dbt Cloud 400: Webhook for [email] failed; name [REDACTED]support@getdbt.com exists; [REDACTED] is not https://cloud.getdbt.com; write to support@getdbt.com',
		);
	});

	it.each([
		[{ expires_at: 'next week' }, 'expires_at: Invalid date-time'],
		[{ expires_at: '2026-02-30T10:00:00Z' }, 'expires_at: Invalid date-time'],
	])(
		'refuses a service token whose %j its format rules out, before any call (Y103)',
		async (extra, reason) => {
			const fetch = jest.spyOn(globalThis, 'fetch');
			await expect(
				createDbtcloudOperation('serviceTokens.create')(ctx(), {
					account_id: ACCOUNT,
					name: 'ci',
					...extra,
				} as never),
			).rejects.toThrow(reason);
			expect(fetch).not.toHaveBeenCalled();
		},
	);
});

// Y90 + Y110: a write that got a 2xx returns what dbt sent, through the same
// masks as any answer, never as an error.
describe('a write that landed (Y90, Y110)', () => {
	it('masks a credential in an answer of an unexpected shape', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(200, [
				{
					id: 51,
					user: 'DBT_TRANSFORMER',
					password: 'pw-leak-7f3e',
					private_key: 'pk-leak-91',
				},
			]),
		);
		const result = await createDbtcloudOperation('analyticsCredentials.create')(
			ctx(),
			{
				account_id: ACCOUNT,
				connection_id: 213409,
				config: { user: 'DBT_TRANSFORMER', password: 'hunter2-long' },
			},
		);
		expect(result).toMatchObject({
			landed: true,
			status: '2xx',
			answer: [{ id: 51, user: 'DBT_TRANSFORMER' }],
		});
		expect(JSON.stringify(result)).not.toContain('leak');
	});

	it('returns an HTML answer to a webhook update as landed, with a note', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('<html><body>Saved</body></html>', {
				status: 200,
				headers: { 'content-type': 'text/html' },
			}),
		);
		const result = await createDbtcloudOperation('webhooks.update')(ctx(), {
			account_id: ACCOUNT,
			subscription_id: 'wsl_3cGyd9',
			name: 'Run alerts',
			client_url: 'https://hooks.example.org/dbt',
			event_types: ['job.run.completed'],
			active: true,
		});
		expect(result).toMatchObject({ landed: true, status: '2xx' });
		expect(String((result as { note?: unknown }).note)).toMatch(
			/an HTML page, not JSON/,
		);
	});
});

// Review 7: list filters go out as one JSON array literal (`pk__in=[1,2,3]`).
describe('list filters (review 7)', () => {
	it('sends each __in and __range list as one JSON array', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(200, ok([])));
		await createDbtcloudOperation('runs.list')(ctx(), {
			account_id: ACCOUNT,
			pk__in: [41250733, 41250734],
			status__in: [10, 20],
			created_at__range: ['2026-12-01T00:00:00Z', '2026-12-08T00:00:00Z'],
			limit: 10,
		});
		const sent = new URL(urlOf(fetch.mock.calls[0])).searchParams;
		expect(sent.getAll('pk__in')).toEqual(['[41250733,41250734]']);
		expect(sent.getAll('status__in')).toEqual(['[10,20]']);
		expect(sent.getAll('created_at__range')).toEqual([
			'["2026-12-01T00:00:00Z","2026-12-08T00:00:00Z"]',
		]);
		expect(sent.get('limit')).toBe('10');
	});
});
