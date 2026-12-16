import { ApiError } from 'corsair/http';
import { saucelabsEndpointMeta } from './endpoints/catalog';
import { withoutCredentials } from './endpoints/operations';
import type { SauceLabsContext } from './index';
import { createSauceLabsOperation } from './index';

// Hand-written wire cases with literal URLs, bodies and answers from Sauce
// Labs' REST reference (https://docs.saucelabs.com/dev/api/), ids replaced.

const KEY = 'jordan.lee:7c1f9a2e-4b3d-4e8f-a6c5-2d1e0f9b8a7c';
const ACCESS_KEY = '7c1f9a2e-4b3d-4e8f-a6c5-2d1e0f9b8a7c';
const US = 'https://api.us-west-1.saucelabs.com';
const EU = 'https://api.eu-central-1.saucelabs.com';
const JOB = '4ac8b7c2e9d54d2c9c6b2a1f3e7d8c90';
const TEAM = '9d3460738c28491a81d7ea16704a9edd';
const ORG = '5f436681bbfc4d9ca4aef1eba49ea3b7';
const FILE = 'c8511dd6-38ec-4f58-b8b9-4ec8c23ad882';
const SESSION = '7a1c3e5f-9b2d-4c6e-8f0a-1b3d5e7f9a2c';

const ctx = (options: Record<string, unknown> = {}) =>
	({
		key: KEY,
		options,
		$getAccountId: async () => 'test-account',
	}) as unknown as SauceLabsContext;

const urlOf = (fetch: jest.SpyInstance, n = 0) =>
	String(fetch.mock.calls[n]?.[0]);
const headersOf = (fetch: jest.SpyInstance, n = 0) =>
	new Headers((fetch.mock.calls[n]?.[1] as RequestInit | undefined)?.headers);

afterEach(() => {
	jest.restoreAllMocks();
});

describe('authentication and data centers', () => {
	it('sends the username and access key as HTTP Basic auth to us-west-1 by default', async () => {
		const identity = {
			sub: 'usr_7c21e3a0-5d2b-4f7e-9a41-3b8c2d6e1f90',
			username: 'jordan.lee',
			organization: ORG,
			auth_method: 'basic',
		};
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(identity));
		const result = await createSauceLabsOperation('identity.get')(ctx(), {});
		expect(result).toEqual(identity);
		expect(urlOf(fetch)).toBe(`${US}/auth/v1/identity`);
		expect(headersOf(fetch).get('authorization')).toBe(
			`Basic ${Buffer.from(KEY).toString('base64')}`,
		);
	});

	it('sends every call to the region the options name', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				status_message: 'Basic service status checks passed.',
				service_operational: true,
				wait_time: 0,
			}),
		);
		await createSauceLabsOperation('platform.getStatus')(
			ctx({ region: 'eu-central-1' }),
			{},
		);
		expect(urlOf(fetch)).toBe(`${EU}/rest/v1/info/status`);
	});

	it("uses a named tenant's stored region over the factory option", async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json([]));
		const tenant = {
			key: KEY,
			// The factory options belong to the default tenant only.
			options: { region: 'us-west-1' },
			tenantId: 'acme',
			keys: { get_region: async () => 'eu-central-1' },
			$getAccountId: async () => 'acme-account',
		} as unknown as SauceLabsContext;
		await createSauceLabsOperation('jobs.list')(tenant, {
			username: 'jordan.lee',
			limit: 5,
		});
		expect(urlOf(fetch)).toBe(`${EU}/rest/v1/jordan.lee/jobs?limit=5`);
	});

	it('refuses a region Sauce Labs does not have, before sending', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createSauceLabsOperation('identity.get')(
				ctx({ region: 'ap-southeast-1' }),
				{},
			),
		).rejects.toThrow(
			'Set region to one of us-west-1, us-east-4, eu-central-1, asia-south-2.',
		);
		expect(fetch).not.toHaveBeenCalled();
	});

	it('refuses a key without the username part, before sending', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createSauceLabsOperation('identity.get')(
				{ ...ctx(), key: ACCESS_KEY } as SauceLabsContext,
				{},
			),
		).rejects.toThrow(
			'Join the Sauce Labs username and access key with a colon.',
		);
		expect(fetch).not.toHaveBeenCalled();
	});
});

describe('reads and paging', () => {
	it("lists a user's jobs with limit and skip", async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json([{ id: JOB }]));
		const result = await createSauceLabsOperation('jobs.list')(ctx(), {
			username: 'jordan.lee',
			limit: 25,
			skip: 50,
		});
		expect(result).toEqual([{ id: JOB }]);
		expect(urlOf(fetch)).toBe(`${US}/rest/v1/jordan.lee/jobs?limit=25&skip=50`);
	});

	it('follows the next link of a storage list to page 2', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					items: [{ id: FILE, name: 'checkout-app.apk' }],
					links: {
						prev: null,
						next: '?page=2&per_page=1',
						self: '?page=1&per_page=1',
					},
					page: 1,
					per_page: 1,
					total_items: 2,
				}),
			)
			.mockResolvedValueOnce(
				Response.json({
					items: [
						{
							id: '0f2d8c1a-5b7e-4c39-9a16-3e8b4d2f7c05',
							name: 'checkout-app.ipa',
						},
					],
					links: {
						prev: '?page=1&per_page=1',
						next: null,
						self: '?page=2&per_page=1',
					},
					page: 2,
					per_page: 1,
					total_items: 2,
				}),
			);
		const names: string[] = [];
		let page = 1;
		for (;;) {
			const answer = await createSauceLabsOperation('storage.listFiles')(
				ctx(),
				{
					page,
					per_page: '1',
				},
			);
			names.push(...(answer.items ?? []).map((item) => String(item.name)));
			if (!answer.links?.next) break;
			page += 1;
		}
		expect(names).toEqual(['checkout-app.apk', 'checkout-app.ipa']);
		expect(fetch).toHaveBeenCalledTimes(2);
		expect(urlOf(fetch, 0)).toBe(`${US}/v1/storage/files?page=1&per_page=1`);
		expect(urlOf(fetch, 1)).toBe(`${US}/v1/storage/files?page=2&per_page=1`);
	});

	it('repeats a list filter key for each value', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ items: [] }));
		await createSauceLabsOperation('performance.list')(ctx(), {
			metric_names: ['speedIndex', 'firstContentfulPaint'],
		});
		expect(urlOf(fetch)).toBe(
			`${US}/v2/performance/metrics/?metric_names=speedIndex&metric_names=firstContentfulPaint`,
		);
	});

	it('reads the tunnel list in both of its shapes', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(['a1b2c3d4e5f60718293a4b5c6d7e8f90']),
			)
			.mockResolvedValueOnce(
				Response.json({ 'jordan.lee': ['a1b2c3d4e5f60718293a4b5c6d7e8f90'] }),
			);
		await expect(
			createSauceLabsOperation('tunnels.list')(ctx(), {
				username: 'jordan.lee',
			}),
		).resolves.toEqual(['a1b2c3d4e5f60718293a4b5c6d7e8f90']);
		// With `all`, Sauce Labs groups the ids by the user who started each tunnel.
		await expect(
			createSauceLabsOperation('tunnels.list')(ctx(), {
				username: 'jordan.lee',
				all: true,
			}),
		).resolves.toEqual({ 'jordan.lee': ['a1b2c3d4e5f60718293a4b5c6d7e8f90'] });
		expect(urlOf(fetch, 1)).toBe(`${US}/rest/v1/jordan.lee/tunnels?all=true`);
	});

	it('downloads an Insights export as a CSV file', async () => {
		const csv = 'test_name,passed,failed\ncheckout,12,1\n';
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(csv, {
				status: 200,
				headers: { 'content-type': 'text/csv' },
			}),
		);
		const result = (await createSauceLabsOperation(
			'insights.exportTestCasesCsv',
		)(ctx(), { source: 'vdc', org_id: ORG, interval: '1d' })) as {
			byteLength?: number;
			contentType?: string;
		};
		expect(urlOf(fetch)).toBe(
			`${US}/v2/insights/vdc/test-cases/csv?org_id=${ORG}&interval=1d`,
		);
		expect(result.byteLength).toBe(new TextEncoder().encode(csv).length);
		expect(result.contentType).toBe('text/csv');
	});

	it('keeps the slashes of a device proxy target path', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ ok: true }));
		await createSauceLabsOperation('deviceAccess.proxy.get')(ctx(), {
			sessionId: SESSION,
			targetHost: 'localhost',
			targetPort: '8080',
			targetPath: 'api/v1/health check',
		});
		expect(urlOf(fetch)).toBe(
			`${US}/rdc/v2/sessions/${SESSION}/device/proxy/http/localhost/8080/api/v1/health%20check`,
		);
	});

	it('refuses a device proxy target path that climbs out of the route', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createSauceLabsOperation('deviceAccess.proxy.get')(ctx(), {
				sessionId: SESSION,
				targetHost: 'localhost',
				targetPort: '8080',
				targetPath: '../../../keys',
			}),
		).rejects.toThrow();
		expect(fetch).not.toHaveBeenCalled();
	});
});

describe('credentials Sauce Labs echoes in reads (X41 / X68)', () => {
	it("leaves a real-device job's proxy username and password out", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				id: JOB,
				status: 'passed',
				app_settings: {
					proxy: {
						enabled: true,
						hostname: 'proxy.example.com',
						port: 8080,
						username: 'corsair-plugin-test',
						password: 'proxy-password-from-app-settings',
					},
					locale: 'en_GB',
				},
			}),
		);
		const result = await createSauceLabsOperation('realDeviceJobs.get')(ctx(), {
			job_id: JOB,
		});
		expect(result.app_settings?.proxy).toEqual({
			enabled: true,
			hostname: 'proxy.example.com',
			port: 8080,
		});
		expect(result.app_settings?.locale).toBe('en_GB');
		expect(JSON.stringify(result)).not.toContain(
			'proxy-password-from-app-settings',
		);
	});

	it('drops base_config.accesskey from each listed job, masked or not', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json([
				{
					id: JOB,
					base_config: {
						username: 'jordan.lee',
						accesskey: '******',
						platform: 'macOS 10.12',
					},
				},
				{
					id: TEAM,
					base_config: {
						username: 'jordan.lee',
						accesskey: ACCESS_KEY,
						browserName: 'safari',
					},
				},
			]),
		);
		const result = await createSauceLabsOperation('jobs.list')(ctx(), {
			username: 'jordan.lee',
		});
		expect(result).toEqual([
			{
				id: JOB,
				base_config: { username: 'jordan.lee', platform: 'macOS 10.12' },
			},
			{
				id: TEAM,
				base_config: { username: 'jordan.lee', browserName: 'safari' },
			},
		]);
	});

	it("masks the connection's own access key inside a tunnel's open metadata", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				id: JOB,
				status: 'running',
				metadata: {
					hostname: 'ci-runner-7',
					command: `sc run -u jordan.lee -k ${ACCESS_KEY} --region us-west`,
				},
				tunnel_identifier: 'corsair-plugin-test',
			}),
		);
		const result = await createSauceLabsOperation('tunnels.get')(ctx(), {
			username: 'jordan.lee',
			tunnel_id: JOB,
		});
		expect(JSON.stringify(result)).not.toContain(ACCESS_KEY);
		expect(result.metadata).toEqual({
			hostname: 'ci-runner-7',
			command: 'sc run -u jordan.lee -k [REDACTED] --region us-west',
		});
	});

	it("drops a tunnel metadata property whose name holds the connection's access key", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				id: JOB,
				status: 'running',
				metadata: { hostname: 'ci-runner-7', [`sc-${ACCESS_KEY}`]: 'on' },
				tunnel_identifier: 'corsair-plugin-test',
			}),
		);
		const result = await createSauceLabsOperation('tunnels.get')(ctx(), {
			username: 'jordan.lee',
			tunnel_id: JOB,
		});
		expect(JSON.stringify(result)).not.toContain(ACCESS_KEY);
		expect(result.metadata).toEqual({ hostname: 'ci-runner-7' });
	});

	it('returns the access key itself from the access-key read (rated destructive)', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ access_key: ACCESS_KEY }));
		const result = await createSauceLabsOperation('users.getAccessKey')(ctx(), {
			user_id: TEAM,
		});
		expect(result).toEqual({ access_key: ACCESS_KEY });
	});

	it('leaves answers without credentials as they are, and ignores an empty secret', () => {
		expect(
			withoutCredentials({ name: 'job', tags: ['a', 'b'], n: 3 }, [
				'',
				ACCESS_KEY,
			]),
		).toEqual({
			name: 'job',
			tags: ['a', 'b'],
			n: 3,
		});
	});
});

describe('writes and deletes', () => {
	it('creates a team with the documented JSON body', async () => {
		const team = {
			id: TEAM,
			name: 'corsair-plugin-test',
			settings: { virtual_machines: 1 },
		};
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(team, { status: 201 }));
		const result = await createSauceLabsOperation('teams.create')(ctx(), {
			name: 'corsair-plugin-test',
			settings: { virtual_machines: 1 },
			description: 'Docs QA Team',
		});
		expect(result).toEqual(team);
		expect(urlOf(fetch)).toBe(`${US}/team-management/v1/teams/`);
		expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
		expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
			name: 'corsair-plugin-test',
			settings: { virtual_machines: 1 },
			description: 'Docs QA Team',
		});
	});

	it('deletes a team: 204 is a success with no body', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(new Response(null, { status: 204 }));
		const result = await createSauceLabsOperation('teams.delete')(ctx(), {
			team_id: TEAM,
		});
		expect(result).toEqual({ success: true });
		expect(urlOf(fetch)).toBe(`${US}/team-management/v1/teams/${TEAM}/`);
		expect(fetch.mock.calls[0]?.[1]?.method).toBe('DELETE');
	});

	it('uploads an app to storage as multipart form data', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json(
					{ item: { id: FILE, name: 'checkout-app.apk', kind: 'android' } },
					{ status: 201 },
				),
			);
		await createSauceLabsOperation('storage.upload')(ctx(), {
			payload: {
				base64: 'UEsDBA==',
				filename: 'checkout-app.apk',
				contentType: 'application/vnd.android.package-archive',
			},
			name: 'checkout-app.apk',
			description: 'corsair-plugin-test',
		});
		expect(urlOf(fetch)).toBe(`${US}/v1/storage/upload`);
		const body = fetch.mock.calls[0]?.[1]?.body;
		expect(body).toBeInstanceOf(FormData);
		const form = body as FormData;
		expect(form.get('name')).toBe('checkout-app.apk');
		expect(form.get('description')).toBe('corsair-plugin-test');
		const file = form.get('payload') as File;
		expect(file.size).toBe(4);
		expect(file.name).toBe('checkout-app.apk');
	});

	it("updates a stored file's description and tags inside the item envelope", async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ item: { id: FILE } }));
		await createSauceLabsOperation('storage.updateFile')(ctx(), {
			file_id: FILE,
			item: { description: 'corsair-plugin-test', tags: 'nightly' },
		});
		expect(urlOf(fetch)).toBe(`${US}/v1/storage/files/${FILE}`);
		expect(fetch.mock.calls[0]?.[1]?.method).toBe('PUT');
		expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
			item: { description: 'corsair-plugin-test', tags: 'nightly' },
		});
	});
});

describe('error answers', () => {
	it("reads a 404's detail and keeps the access key out", async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json({ detail: 'Not found.' }, { status: 404 }),
			);
		const outcome = await createSauceLabsOperation('teams.get')(ctx(), {
			team_id: TEAM,
		}).catch((error: unknown) => error);
		expect(outcome).toBeInstanceOf(Error);
		expect(String((outcome as Error).message)).toContain('Not found.');
		expect(JSON.stringify(outcome)).not.toContain(ACCESS_KEY);
		expect(JSON.stringify(outcome)).not.toContain(
			Buffer.from(KEY).toString('base64'),
		);
	});
	it('puts Django REST field errors in the message', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json(
				{
					name: ['This field may not be blank.'],
					settings: ['This field is required.'],
				},
				{ status: 400 },
			),
		);
		const outcome = await createSauceLabsOperation('teams.create')(ctx(), {
			name: 'corsair-plugin-test',
			settings: {},
		}).catch((error: unknown) => error);
		expect(outcome).toBeInstanceOf(ApiError);
		expect((outcome as Error).message).toBe(
			'Sauce Labs 400: name: This field may not be blank.; settings: This field is required.',
		);
	});

	it('returns a 429 at once instead of sleeping out the hourly window (X59)', async () => {
		// 3,500 requests per hour: the reset can be up to an hour away.
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json(
					{ message: 'Too Many Requests' },
					{ status: 429, headers: { 'Retry-After': '1800' } },
				),
			);
		const outcome = await createSauceLabsOperation('jobs.list')(ctx(), {
			username: 'jordan.lee',
		}).catch((error: unknown) => error);
		expect(fetch).toHaveBeenCalledTimes(1);
		expect(outcome).toBeInstanceOf(ApiError);
		expect(outcome).toMatchObject({ status: 429, retryAfter: 1_800_000 });
	});
});

describe('risk', () => {
	it('rates the reads that return an access key as destructive (rule 15)', () => {
		expect(saucelabsEndpointMeta['users.getAccessKey'].riskLevel).toBe(
			'destructive',
		);
		expect(
			saucelabsEndpointMeta['serviceAccounts.resetAccessKey'].riskLevel,
		).toBe('destructive');
		// Job answers mask base_config.accesskey ("******"), so listing jobs stays a read.
		expect(saucelabsEndpointMeta['jobs.list'].riskLevel).toBe('read');
	});
});
