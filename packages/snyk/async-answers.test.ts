import { ApiError } from 'corsair/http';
import { snykLocationId } from './async-answers';
import type { SnykContext } from './index';
import { createSnykOperation } from './index';

// Y58: Snyk answers asset searches with 302 Found, finished jobs with 303 See
// Other and v1 imports with 201 + Location (the REST spec 2026-09-09 and the
// v1 reference). Core's transport follows redirects and drops headers, so
// these operations must hand back the Location and the id it names, and never
// follow it.

const KEY = 'snyk-test-token-5c1e9a';
const ORG = '4a18d42f-0706-4ad0-b127-24078731fbed';
const GROUP = 'a060a49f-636e-480f-9e14-38e773b2a97f';
const JOB = '9f258322-7391-5f70-a2f0-483d02231642';
const SEARCH = '0b9d7e3c-5a1f-4c2e-8d6b-3f4a5b6c7d8e';
const TEST = '5e8a2c7f-1d4b-4f9e-b3a6-0c7d2e9f4b1a';
const REQUEST_ID = '4b58e274-ec62-4fab-917b-1d2c48d6bdef';

const ctx = () =>
	({
		key: KEY,
		options: {},
		$getAccountId: async () => 'test-account',
	}) as unknown as SnykContext;

function answer(
	status: number,
	body?: unknown,
	headers: Record<string, string> = {},
) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: {
			...(body === undefined
				? {}
				: { 'content-type': 'application/vnd.api+json' }),
			...headers,
		},
	});
}

const initOf = (call: unknown[] | undefined) =>
	(call?.[1] ?? {}) as RequestInit;

const testJob = (status: string, finished = false) => ({
	jsonapi: { version: '1.0' },
	data: {
		id: JOB,
		type: 'test_jobs',
		attributes: { status, created_at: '2026-12-09T14:02:11Z' },
		...(finished
			? { relationships: { test: { data: { id: TEST, type: 'tests' } } } }
			: {}),
	},
	links: { self: `/orgs/${ORG}/test_jobs/${JOB}` },
});

afterEach(() => jest.restoreAllMocks());

describe('redirect and Location answers (Y58)', () => {
	it('returns the search id from the 302 an asset search answers with, without following it', async () => {
		const location = `/rest/orgs/${ORG}/inventory/assets/searches/${SEARCH}/results?version=2026-09-09~beta`;
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(302, { jsonapi: { version: '1.0' } }, { location }),
			);
		const result = await createSnykOperation('inventoryAssets.createSearch')(
			ctx(),
			{
				org_id: ORG,
				data: {
					type: 'searches',
					attributes: { filter: 'type==container_images' },
				},
			},
		);
		expect(result).toEqual({ location, search_id: SEARCH });
		expect(fetch).toHaveBeenCalledTimes(1);
		expect(String(fetch.mock.calls[0]?.[0])).toBe(
			`https://api.snyk.io/rest/orgs/${ORG}/inventory/assets/searches?version=2026-09-09~beta`,
		);
		const init = initOf(fetch.mock.calls[0]);
		expect(init.method).toBe('POST');
		expect(init.redirect).toBe('manual');
		expect(new Headers(init.headers).get('authorization')).toBe(`token ${KEY}`);
		expect(JSON.parse(String(init.body))).toEqual({
			data: {
				type: 'searches',
				attributes: { filter: 'type==container_images' },
			},
		});
	});

	it('returns a search answer without a Location as landed, never as a search with no id (Y90)', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(302, { jsonapi: { version: '1.0' } }));
		const result = await createSnykOperation(
			'groups.inventoryAssets.createSearch',
		)(ctx(), {
			group_id: GROUP,
			data: { type: 'searches', attributes: {} },
		});
		expect(result).toMatchObject({ landed: true, status: '2xx' });
		expect(result).not.toHaveProperty('search_id');
		expect(String((result as { note?: unknown }).note)).toMatch(
			'302 without a Location that names the search_id',
		);
	});

	it('still fails a job read that answers an undocumented redirect', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(307, { jsonapi: { version: '1.0' } }));
		await expect(
			createSnykOperation('tests.getJob')(ctx(), {
				org_id: ORG,
				job_id: JOB,
			}),
		).rejects.toThrow('a redirect the route does not document');
	});

	it('returns a running test job with result_ready false (200)', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(200, testJob('started')));
		const result = await createSnykOperation('tests.getJob')(ctx(), {
			org_id: ORG,
			job_id: JOB,
		});
		expect(result).toEqual({ ...testJob('started'), result_ready: false });
	});

	it('returns a finished test job with its Location and test id (303), and never fetches the test', async () => {
		const location = `/orgs/${ORG}/tests/${TEST}?version=2026-09-09~beta`;
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(303, testJob('finished', true), { location }),
			);
		const result = await createSnykOperation('tests.getJob')(ctx(), {
			org_id: ORG,
			job_id: JOB,
		});
		expect(result).toEqual({
			...testJob('finished', true),
			result_ready: true,
			location,
			test_id: TEST,
		});
		expect(fetch).toHaveBeenCalledTimes(1);
		expect(initOf(fetch.mock.calls[0]).redirect).toBe('manual');
	});

	it('returns a finished AI-BOM job with the AI-BOM id (303, the spec: "redirecting to the getAiBom endpoint")', async () => {
		const AI_BOM = '8d2f6a1c-3e7b-4c9d-a5f0-2b6e8c1d4f7a';
		const location = `/orgs/${ORG}/ai_boms/${AI_BOM}`;
		const job = {
			jsonapi: { version: '1.0' },
			data: {
				id: JOB,
				type: 'ai_bom_job',
				attributes: { status: 'finished' },
			},
			links: { self: `/orgs/${ORG}/ai_bom_jobs/${JOB}` },
		};
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(303, job, { location }));
		await expect(
			createSnykOperation('aiBoms.getJob')(ctx(), {
				org_id: ORG,
				job_id: JOB,
			}),
		).resolves.toEqual({
			...job,
			result_ready: true,
			location,
			ai_bom_id: AI_BOM,
		});
	});

	it('returns the document id of a finished findings-document job; the document itself is not downloaded', async () => {
		const DOCUMENT = '1a7c3e9f-5b2d-4f8a-9c6e-0d3b7f1a5e2c';
		const location = `https://api.snyk.io/rest/orgs/${ORG}/documents/${DOCUMENT}?version=2026-09-09~beta`;
		const job = {
			jsonapi: { version: '1.0' },
			data: {
				id: JOB,
				type: 'findings_document_jobs',
				attributes: {
					status: 'finished',
					format: 'sarif',
					created_at: '2026-12-09T14:02:11Z',
					test_id: TEST,
				},
			},
			links: {},
		};
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(303, job, { location }));
		await expect(
			createSnykOperation('findingsDocuments.getJob')(ctx(), {
				org_id: ORG,
				job_id: JOB,
			}),
		).resolves.toEqual({
			...job,
			result_ready: true,
			location,
			document_id: DOCUMENT,
		});
		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it('returns result_ready and the results Location for a finished SAST test whose 303 has no body', async () => {
		const location = `/groups/${GROUP}/sast/rule_extensions/tests/${TEST}/results`;
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(303, undefined, { location }));
		await expect(
			createSnykOperation('groups.sastRuleExtensions.getTest')(ctx(), {
				group_id: GROUP,
				test_id: TEST,
			}),
		).resolves.toEqual({ result_ready: true, location });
	});

	it('returns the import job id from the v1 201 Location (no body)', async () => {
		const IMPORT_JOB = '2f6c1d9e-7b3a-4e8f-a5c2-6d1b9e0f3a7c';
		const INTEGRATION = '9a3e5d90-b782-468a-a042-9a2073736f0b';
		const location = `https://api.snyk.io/api/v1/org/${ORG}/integrations/${INTEGRATION}/import/${IMPORT_JOB}`;
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(201, undefined, { location }));
		const result = await createSnykOperation('integrations.importTargets')(
			ctx(),
			{
				orgId: ORG,
				integrationId: INTEGRATION,
				target: { owner: 'org-security', name: 'goof', branch: 'main' },
			},
		);
		expect(result).toEqual({ location, job_id: IMPORT_JOB });
		expect(String(fetch.mock.calls[0]?.[0])).toBe(
			`https://api.snyk.io/v1/org/${ORG}/integrations/${INTEGRATION}/import`,
		);
		expect(JSON.parse(String(initOf(fetch.mock.calls[0]).body))).toEqual({
			target: { owner: 'org-security', name: 'goof', branch: 'main' },
		});
	});

	it("raises a job poll's failure as a scrubbed ApiError with Snyk's request id", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				404,
				{
					jsonapi: { version: '1.0' },
					errors: [{ status: '404', detail: 'Job not found' }],
				},
				{ 'snyk-request-id': REQUEST_ID },
			),
		);
		const error = await createSnykOperation('tests.getJob')(ctx(), {
			org_id: ORG,
			job_id: JOB,
		}).then(
			() => new Error('the call succeeded'),
			(caught: unknown) => caught,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(404);
		expect((error as ApiError).message).toBe(
			`Snyk 404: Job not found (snyk-request-id ${REQUEST_ID})`,
		);
		expect(JSON.stringify(error)).not.toContain(KEY);
	});

	it('reads the id after its segment from a relative or absolute Location', () => {
		expect(
			snykLocationId(
				`/rest/orgs/${ORG}/inventory/assets/searches/${SEARCH}/results?version=2026-09-09`,
				'searches',
			),
		).toBe(SEARCH);
		expect(
			snykLocationId(`https://api.snyk.io/orgs/${ORG}/tests/${TEST}`, 'tests'),
		).toBe(TEST);
		expect(snykLocationId(`/orgs/${ORG}/tests`, 'tests')).toBeUndefined();
		expect(snykLocationId('/orgs/x/other/1', 'tests')).toBeUndefined();
	});
});
