import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { snykErrorMessage } from './client';
import { snykEndpointMeta } from './endpoints/catalog';
import type { SnykContext, SnykKeyBuilderContext } from './index';
import { createSnykOperation, snyk } from './index';

// Hand-written wire cases with literal URLs, bodies and answers from Snyk's API
// docs: the REST spec (https://api.snyk.io/rest/openapi/2026-09-09), the v1 API
// reference (https://docs.snyk.io/developer-tools/snyk-api/reference) and the
// webhook pages. Ids are the docs' own sample ids.

const KEY = 'snyk-test-token-5c1e9a';
const ORG = '4a18d42f-0706-4ad0-b127-24078731fbed';
const PROJECT = 'af137b96-6966-46c1-826b-2e79ac49bbd9';
const SERVICE_ACCOUNT = '9a46d918-8764-458c-8fea-1a3b2f9c7e42';

const ctx = (extra: Partial<SnykContext> = {}) =>
	({
		key: KEY,
		options: {},
		$getAccountId: async () => 'test-account',
		...extra,
	}) as SnykContext;

function answer(
	status: number,
	body?: unknown,
	type = 'application/vnd.api+json',
) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: body === undefined ? {} : { 'content-type': type },
	});
}

const headersOf = (call: unknown[] | undefined) =>
	new Headers((call?.[1] as RequestInit | undefined)?.headers);
const urlOf = (call: unknown[] | undefined) => String(call?.[0]);
const bodyOf = (call: unknown[] | undefined) =>
	JSON.parse(String((call?.[1] as RequestInit | undefined)?.body));

afterEach(() => jest.restoreAllMocks());

const orgsPage = (names: string[], next?: string) => ({
	jsonapi: { version: '1.0' },
	data: names.map((name, i) => ({
		type: 'org',
		id: `0d0f1d43-6c39-4b5e-9a3e-0f4b2c1d7a6${i}`,
		attributes: { name, slug: name.toLowerCase(), is_personal: false },
	})),
	links: next ? { next } : {},
});

describe('Snyk REST (JSON:API, pinned version)', () => {
	it('sends a sparse fieldset map as fields[<type>]=a,b (the spec: `fields[<type>]=field1,field2`)', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(200, { jsonapi: { version: '1.0' }, data: [], links: {} }),
			);
		await createSnykOperation('inventoryAssets.list')(ctx(), {
			org_id: ORG,
			fields: { container_images: 'registry,repository' },
		});
		expect(urlOf(fetch.mock.calls[0])).toBe(
			`https://api.snyk.io/rest/orgs/${ORG}/inventory/assets?fields%5Bcontainer_images%5D=registry%2Crepository&version=2026-09-09~beta`,
		);
	});

	it('lists organizations page by page, following links.next (starting_after)', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(
					200,
					orgsPage(
						['Acme Web'],
						'/orgs?version=2026-09-09&limit=10&starting_after=v1.eyJpZCI6MTAwMH0%3D',
					),
				),
			)
			.mockResolvedValueOnce(answer(200, orgsPage(['Acme Mobile'])));
		const list = createSnykOperation('orgs.list');

		const first = await list(ctx(), { limit: 10 });
		expect(first.data?.map((org) => org.attributes?.name)).toEqual([
			'Acme Web',
		]);
		const next = new URL(
			String(first.links?.next),
			'https://api.snyk.io/rest/',
		).searchParams.get('starting_after');
		expect(next).toBe('v1.eyJpZCI6MTAwMH0=');

		const second = await list(ctx(), {
			limit: 10,
			starting_after: next ?? '',
		});
		expect(second.data?.map((org) => org.attributes?.name)).toEqual([
			'Acme Mobile',
		]);
		expect(second.links?.next).toBeUndefined();

		expect(urlOf(fetch.mock.calls[0])).toBe(
			'https://api.snyk.io/rest/orgs?limit=10&version=2026-09-09',
		);
		expect(urlOf(fetch.mock.calls[1])).toBe(
			'https://api.snyk.io/rest/orgs?starting_after=v1.eyJpZCI6MTAwMH0%3D&limit=10&version=2026-09-09',
		);
		const headers = headersOf(fetch.mock.calls[0]);
		expect(headers.get('authorization')).toBe(`token ${KEY}`);
		expect(headers.get('accept')).toBe(
			'application/vnd.api+json, application/json',
		);
	});

	it('sends a JSON:API body with its media type to a REST write (projects.update)', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(200, {
				jsonapi: { version: '1.0' },
				data: {
					type: 'project',
					id: PROJECT,
					attributes: {
						name: 'snyk/goof',
						type: 'maven',
						target_file: 'pom.xml',
						target_reference: 'main',
						origin: 'github',
						created: '2018-10-29T09:50:54.014Z',
						status: 'active',
						business_criticality: ['high'],
						environment: ['backend'],
						lifecycle: ['production'],
						tags: [{ key: 'team', value: 'payments' }],
						read_only: false,
						settings: {},
					},
				},
				links: {},
			}),
		);
		const update = createSnykOperation('projects.update');
		await update(ctx(), {
			org_id: ORG,
			project_id: PROJECT,
			data: {
				type: 'project',
				id: PROJECT,
				attributes: {
					business_criticality: ['high'],
					environment: ['backend'],
					lifecycle: ['production'],
					tags: [{ key: 'team', value: 'payments' }],
				},
				relationships: {},
			},
		});
		const [url, init] = fetch.mock.calls[0] ?? [];
		expect(String(url)).toBe(
			`https://api.snyk.io/rest/orgs/${ORG}/projects/${PROJECT}?version=2026-09-09`,
		);
		expect((init as RequestInit).method).toBe('PATCH');
		expect(headersOf(fetch.mock.calls[0]).get('content-type')).toBe(
			'application/vnd.api+json',
		);
		expect(bodyOf(fetch.mock.calls[0])).toEqual({
			data: {
				type: 'project',
				id: PROJECT,
				attributes: {
					business_criticality: ['high'],
					environment: ['backend'],
					lifecycle: ['production'],
					tags: [{ key: 'team', value: 'payments' }],
				},
				relationships: {},
			},
		});
	});

	it('deletes a project (204, no body) and needs approval for it', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(204));
		const result = await createSnykOperation('projects.delete')(ctx(), {
			org_id: ORG,
			project_id: PROJECT,
		});
		expect(result).toEqual({ success: true });
		expect(urlOf(fetch.mock.calls[0])).toBe(
			`https://api.snyk.io/rest/orgs/${ORG}/projects/${PROJECT}?version=2026-09-09`,
		);
		expect((fetch.mock.calls[0]?.[1] as RequestInit).method).toBe('DELETE');
		expect(snykEndpointMeta['projects.delete'].riskLevel).toBe('destructive');
	});

	it("reads a JSON:API error's detail into the message (the body arrives as text)", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(403, {
				jsonapi: { version: '1.0' },
				errors: [
					{ status: '403', detail: 'Permission denied for this resource' },
				],
			}),
		);
		const error = await createSnykOperation('projects.get')(ctx(), {
			org_id: ORG,
			project_id: PROJECT,
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(403);
		expect((error as ApiError).message).toBe(
			'Snyk 403: Permission denied for this resource',
		);
		expect(JSON.stringify(error)).not.toContain(KEY);
	});

	it('keeps a listed value the call sent in the reason, and scrubs free text (Y49)', async () => {
		// Snyk documents the error shape (Error: status, detail, source.parameter)
		// but not this text: the detail quotes the `sort` value (an enum) and the
		// `name` filter (free text) the call sent.
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(400, {
				jsonapi: { version: '1.0' },
				errors: [
					{
						status: '400',
						detail:
							'Collections named payments-ledger cannot be sorted by issues',
						source: { parameter: 'sort' },
					},
				],
			}),
		);
		const error = await createSnykOperation('collections.list')(ctx(), {
			org_id: ORG,
			sort: 'issues',
			name: 'payments-ledger',
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const message = (error as ApiError).message;
		expect(message).toContain('cannot be sorted by issues');
		expect(message).not.toContain('payments-ledger');
	});

	it("keeps a JSON:API error's code (the spec's Error example fields)", () => {
		expect(
			snykErrorMessage(404, 'Not Found', {
				jsonapi: { version: '1.0' },
				errors: [
					{ status: '404', detail: 'Not Found', code: 'entity-not-found' },
				],
			}),
		).toBe('Snyk 404: Not Found (entity-not-found)');
	});

	it('reads an OAuth-style error_description (the RFC 6750 example)', () => {
		expect(
			snykErrorMessage(401, 'Unauthorized', {
				error: 'invalid_token',
				error_description: 'The access token expired',
			}),
		).toBe('Snyk 401: invalid_token: The access token expired');
	});

	it('refuses an unknown key inside a JSON body before sending (projects.update)', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createSnykOperation('projects.update')(ctx(), {
				org_id: ORG,
				project_id: PROJECT,
				data: {
					id: PROJECT,
					type: 'project',
					attributes: { business_criticality: ['high'], owner_email: 'x' },
					relationships: {},
				},
			} as never),
			// The message names the path, never the key: a key can be customer data.
		).rejects.toThrow(
			'Invalid input for snyk projects.update: data.attributes: 1 unknown field',
		);
		expect(fetch).not.toHaveBeenCalled();
	});

	it("keeps zod's reason in a local validation error, never the value (projects.update)", async () => {
		const error = await createSnykOperation('projects.update')(ctx(), {
			org_id: ORG,
			project_id: PROJECT,
			data: {
				id: PROJECT,
				type: 'project',
				attributes: { business_criticality: 'payments-critical' },
				relationships: {},
			},
		} as never).catch((e: unknown) => e);
		expect(String(error)).toContain(
			'data.attributes.business_criticality: Invalid input: expected array, received string',
		);
		expect(String(error)).not.toContain('payments-critical');
	});

	it('pins a beta route to the beta version', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(200, {
				jsonapi: { version: '1.0' },
				data: [],
				links: {},
			}),
		);
		await createSnykOperation('cloud.environments.list')(ctx(), {
			org_id: ORG,
		});
		expect(urlOf(fetch.mock.calls[0])).toBe(
			`https://api.snyk.io/rest/orgs/${ORG}/cloud/environments?version=2026-09-09~beta`,
		);
	});

	it("removes a service account's credentials from a read", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(200, {
				jsonapi: { version: '1.0' },
				data: {
					type: 'service_account',
					id: SERVICE_ACCOUNT,
					attributes: {
						name: 'ci-scanner',
						auth_type: 'api_key',
						role_id: '5d8e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a',
						api_key: 'b1e3a7c9-5f2d-4e8b-a6c4-0d9f2e1b3a7c',
					},
				},
				links: {},
			}),
		);
		const result = await createSnykOperation('serviceAccounts.get')(ctx(), {
			org_id: ORG,
			serviceaccount_id: SERVICE_ACCOUNT,
		});
		expect(result.data?.attributes).toEqual({
			name: 'ci-scanner',
			auth_type: 'api_key',
			role_id: '5d8e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a',
		});
		expect(JSON.stringify(result)).not.toContain('b1e3a7c9');
	});
});

describe('Snyk v1', () => {
	it('ignores an issue with the documented body (no version query on v1)', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				200,
				{
					'*': {
						reason: 'No user input reaches this code path',
						reasonType: 'not-vulnerable',
						disregardIfFixable: false,
						created: '2026-04-09T10:00:00.000Z',
					},
				},
				'application/json',
			),
		);
		const result = await createSnykOperation('ignores.create')(ctx(), {
			orgId: ORG,
			projectId: PROJECT,
			issueId: 'npm:ms:20170412',
			reason: 'No user input reaches this code path',
			reasonType: 'not-vulnerable',
			disregardIfFixable: false,
		});
		expect(urlOf(fetch.mock.calls[0])).toBe(
			`https://api.snyk.io/v1/org/${ORG}/project/${PROJECT}/ignore/npm%3Ams%3A20170412`,
		);
		expect(headersOf(fetch.mock.calls[0]).get('content-type')).toBe(
			'application/json',
		);
		expect(bodyOf(fetch.mock.calls[0])).toEqual({
			reason: 'No user input reaches this code path',
			reasonType: 'not-vulnerable',
			disregardIfFixable: false,
		});
		// An ignore is keyed by the path it covers (`*` for every path).
		expect(result).toMatchObject({ '*': { reasonType: 'not-vulnerable' } });
	});

	// The v1 error bodies from docs.snyk.io ("V1 API": Authentication and Errors), word for word.
	it('returns the page numbers from the Link header on groups.tags.list (the documented header)', async () => {
		const group = '4a18d42f-0706-4ad0-b127-24078731fbed';
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(
				JSON.stringify({
					tags: [
						{ key: 'meta', value: 'Alfa' },
						{ key: 'meta', value: 'Bravo' },
					],
				}),
				{
					status: 200,
					headers: {
						'content-type': 'application/json',
						link: `<https://api.snyk.io/v1/group/${group}/tags?page=3&perPage=10>; rel=last, <https://api.snyk.io/v1/group/${group}/tags?page=2&perPage=10>; rel=next`,
					},
				},
			),
		);
		const page = await createSnykOperation('groups.tags.list')(ctx(), {
			groupId: group,
			perPage: 10,
			page: 1,
		});
		expect(page.paging).toEqual({ next: 2, last: 3 });
		expect(page.tags).toHaveLength(2);
		const url = new URL(urlOf(fetch.mock.calls[0]));
		expect(url.origin + url.pathname).toBe(
			`https://api.snyk.io/v1/group/${group}/tags`,
		);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			perPage: '10',
			page: '1',
		});
		expect(headersOf(fetch.mock.calls[0]).get('authorization')).toBe(
			`token ${KEY}`,
		);
	});

	it('retries a 429 and scrubs a failure on the Link-paged route', async () => {
		const group = '4a18d42f-0706-4ad0-b127-24078731fbed';
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response('', { status: 429, headers: { 'retry-after': '0' } }),
			)
			.mockResolvedValueOnce(
				answer(
					404,
					{
						code: 404,
						message: `Group ${group} was not found, token ${KEY}`,
						error: 'Not Found',
					},
					'application/json',
				),
			);
		const error = await createSnykOperation('groups.tags.list')(ctx(), {
			groupId: group,
		}).catch((e: unknown) => e);
		expect(fetch).toHaveBeenCalledTimes(2);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(404);
		expect((error as ApiError).message).not.toContain(KEY);
		expect((error as ApiError).message).not.toContain(group);
		expect(JSON.stringify(error)).not.toContain(KEY);
	});

	it("reads a v1 error's message", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				404,
				{
					code: 404,
					message:
						'Org 39db46b1-ad57-47e6-a87d-e34f6968030b was not found or you may not have the correct permissions to access the org.',
					error:
						'Org 39db46b1-ad57-47e6-a87d-e34f6968030b was not found or you may not have the correct permissions to access the org.',
				},
				'application/json; charset=utf-8',
			),
		);
		await expect(
			createSnykOperation('webhooks.list')(ctx(), { orgId: ORG }),
		).rejects.toThrow(
			'Snyk 404: Org 39db46b1-ad57-47e6-a87d-e34f6968030b was not found or you may not have the correct permissions to access the org.',
		);
	});

	it('reads the documented v1 401 body', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(
					401,
					{ code: 401, error: 'Not authorised', message: 'Not authorised' },
					'application/json',
				),
			);
		await expect(
			createSnykOperation('webhooks.list')(ctx(), { orgId: ORG }),
		).rejects.toThrow('Snyk 401: Not authorised');
	});

	it("sends the account's stored webhook secret on webhooks.create, never one from the input", async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(
				200,
				{
					id: 'd3cf26b3-2d77-497b-bce2-23b33cc15362',
					url: 'https://my.app.com/webhook-handler/snyk123',
				},
				'application/json',
			),
		);
		const create = createSnykOperation('webhooks.create');
		const keys = {
			// Used whole, as stored: a space is part of the secret (Y90).
			get_webhook_signature: async () => 'acme-snyk webhook secret',
		};
		await create(ctx({ keys } as Partial<SnykContext>), {
			orgId: ORG,
			url: 'https://my.app.com/webhook-handler/snyk123',
		});
		expect(urlOf(fetch.mock.calls[0])).toBe(
			`https://api.snyk.io/v1/org/${ORG}/webhooks`,
		);
		expect(bodyOf(fetch.mock.calls[0])).toEqual({
			url: 'https://my.app.com/webhook-handler/snyk123',
			secret: 'acme-snyk webhook secret',
		});
		await expect(
			create(ctx({ keys } as Partial<SnykContext>), {
				orgId: ORG,
				url: 'https://my.app.com/webhook-handler/snyk123',
				secret: 'from-the-agent',
			} as never),
		).rejects.toThrow('unknown field');
		expect(snykEndpointMeta['webhooks.create'].riskLevel).toBe('destructive');
	});

	it('refuses webhooks.create when the account stores no webhook secret', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createSnykOperation('webhooks.create')(
				ctx({ keys: { get_webhook_signature: async () => null } } as never),
				{ orgId: ORG, url: 'https://my.app.com/webhook-handler/snyk123' },
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetch).not.toHaveBeenCalled();
	});
});

describe('auth and region', () => {
	type KeyBuilder = (
		ctx: Partial<SnykKeyBuilderContext>,
		source: 'endpoint' | 'webhook',
	) => Promise<string>;
	const keyBuilderOf = (plugin: ReturnType<typeof snyk>) =>
		plugin.keyBuilder as unknown as KeyBuilder;

	it("binds the stored token to the account's stored region and calls that region's host", async () => {
		const key = await keyBuilderOf(snyk())(
			{
				tenantId: 'globex',
				keys: {
					get_api_key: async () => KEY,
					get_region: async () => 'SNYK-EU-01',
				},
			} as never,
			'endpoint',
		);
		expect(JSON.parse(key)).toEqual({ key: KEY, region: 'SNYK-EU-01' });
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(200, orgsPage(['Globex'])));
		await createSnykOperation('orgs.list')(
			ctx({ key, tenantId: 'globex' }),
			{},
		);
		expect(urlOf(fetch.mock.calls[0])).toBe(
			'https://api.eu.snyk.io/rest/orgs?version=2026-09-09',
		);
		expect(headersOf(fetch.mock.calls[0]).get('authorization')).toBe(
			`token ${KEY}`,
		);
	});

	it('uses the key and region options for the default tenant only (X54)', async () => {
		const plugin = snyk({ key: 'option-token', region: 'api.au.snyk.io' });
		await expect(
			keyBuilderOf(plugin)(
				{ tenantId: 'default', keys: {} } as never,
				'endpoint',
			),
		).resolves.toBe(
			JSON.stringify({ key: 'option-token', region: 'SNYK-AU-01' }),
		);
		// Another tenant never gets the options: its own stored token, default region.
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'globex',
					keys: {
						get_api_key: async () => 'globex-token',
						get_region: async () => null,
					},
				} as never,
				'endpoint',
			),
		).resolves.toBe(
			JSON.stringify({ key: 'globex-token', region: 'SNYK-US-01' }),
		);
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(200, orgsPage(['Globex'])));
		await createSnykOperation('orgs.list')(
			ctx({
				key: 'globex-token',
				tenantId: 'globex',
				options: { region: 'SNYK-AU-01' },
			}),
			{},
		);
		expect(urlOf(fetch.mock.calls[0])).toBe(
			'https://api.snyk.io/rest/orgs?version=2026-09-09',
		);
	});

	it('pairs the key option with the region option, never with a stored region (Y37)', async () => {
		// A US token in the options and an EU region stored on the account: the
		// token goes to its own host, not to the stored region's.
		await expect(
			keyBuilderOf(snyk({ key: 'option-token' }))(
				{
					tenantId: 'default',
					keys: {
						get_api_key: async () => KEY,
						get_region: async () => 'SNYK-EU-01',
					},
				} as never,
				'endpoint',
			),
		).resolves.toBe(
			JSON.stringify({ key: 'option-token', region: 'SNYK-US-01' }),
		);
		// The stored token keeps the stored region even when a region option is set.
		await expect(
			keyBuilderOf(snyk({ region: 'SNYK-AU-01' }))(
				{
					tenantId: 'default',
					keys: {
						get_api_key: async () => KEY,
						get_region: async () => 'SNYK-EU-01',
					},
				} as never,
				'endpoint',
			),
		).resolves.toBe(JSON.stringify({ key: KEY, region: 'SNYK-EU-01' }));
	});

	it('refuses a region that is not a Snyk region', async () => {
		await expect(
			keyBuilderOf(snyk())(
				{
					keys: {
						get_api_key: async () => KEY,
						get_region: async () => 'api.snyk.io.attacker.net',
					},
				} as never,
				'endpoint',
			),
		).rejects.toThrow('Invalid Snyk region');
	});

	it('asks for a connection when no token is stored', async () => {
		await expect(
			keyBuilderOf(snyk())(
				{
					tenantId: 'globex',
					keys: { get_api_key: async () => null },
				} as never,
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
