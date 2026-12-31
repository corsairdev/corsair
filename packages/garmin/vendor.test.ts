// Literal wire tests for the Garmin Connect Personal API (rule 1, Y13): the
// token exchange and data calls as Garmin's own client sends them
// (github.com/garmin/connect-personal-api-python auth.py / client.py), error
// bodies from a no-key probe (12-10), examples from the client's README.
import { ApiError } from 'corsair/http';
import { retryAfterHeaderMs } from './client';
import { createGarminOperation } from './endpoints';
import { garminEndpointMeta } from './endpoints/catalog';
import type { GarminContext } from './index';
import { garmin } from './index';
import { resetGarminTokens } from './target';

const API_KEY = 'mock-garmin-personal-api-key';

function jwt(expiresInSeconds: number, marker = 'a'): string {
	const part = (value: object) =>
		Buffer.from(JSON.stringify(value)).toString('base64url');
	return `${part({ alg: 'RS256' })}.${part({ exp: Math.floor(Date.now() / 1000) + expiresInSeconds, sub: marker })}.c2lnbmF0dXJl`;
}

function context(
	options: {
		tenantId?: string;
		region?: 'global' | 'china';
		storedRegion?: string;
	} = {},
): GarminContext {
	return {
		key: API_KEY,
		tenantId: options.tenantId,
		options: options.region ? { region: options.region } : {},
		keys: { get_region: async () => options.storedRegion ?? null },
		db: {},
		$getAccountId: async () => '',
	} as unknown as GarminContext;
}

type Sent = { url: string; init: RequestInit };

function reply(
	...answers: {
		status?: number;
		body?: unknown;
		text?: string;
		headers?: Record<string, string>;
	}[]
): Sent[] {
	const sent: Sent[] = [];
	const spy = jest.mocked(globalThis.fetch);
	for (const answer of answers) {
		spy.mockImplementationOnce(async (input, init) => {
			sent.push({ url: String(input), init: init ?? {} });
			const payload =
				answer.text ??
				(answer.body === undefined ? null : JSON.stringify(answer.body));
			return new Response(payload, {
				status: answer.status ?? 200,
				headers: { 'content-type': 'application/json', ...answer.headers },
			});
		});
	}
	return sent;
}

const header = (sent: Sent | undefined, name: string) =>
	(sent?.init.headers as Record<string, string> | undefined)?.[name];
const TOKEN_URL =
	'https://personal.connectapi.garmin.com/personalapitoken-service/personal-api/personal-api-key/token';

beforeEach(() => resetGarminTokens());

describe('token exchange', () => {
	it('trades the key for a bearer token once and reuses it', async () => {
		const token = jwt(24 * 3600);
		const sent = reply(
			{ text: token, headers: { 'content-type': 'text/plain' } },
			{ body: { calendarDate: '2026-08-24', totalSteps: 8123 } },
			{ body: { calendarDate: '2026-08-24', totalSteps: 8123 } },
		);
		await createGarminOperation('dailySummaries.get')(context(), {
			calendarDate: '2026-08-24',
		});
		await createGarminOperation('dailySummaries.get')(context(), {
			calendarDate: '2026-08-24',
		});
		expect(sent).toHaveLength(3);
		expect(sent[0]?.url).toBe(TOKEN_URL);
		expect(sent[0]?.init.method).toBe('POST');
		expect(header(sent[0], 'Authorization')).toBe(`ApiKey ${API_KEY}`);
		expect(sent[1]?.url).toBe(
			'https://personal.connectapi.garmin.com/usersummary-service/usersummary/daily?calendarDate=2026-08-24',
		);
		expect(header(sent[1], 'Authorization')).toBe(`Bearer ${token}`);
		expect(header(sent[2], 'Authorization')).toBe(`Bearer ${token}`);
	});

	it('mints a new token within an hour of its expiry', async () => {
		const sent = reply(
			{ text: jwt(30 * 60, 'old') },
			{ body: {} },
			{ text: jwt(24 * 3600, 'new') },
			{ body: {} },
		);
		await createGarminOperation('userSettings.get')(context(), {});
		await createGarminOperation('userSettings.get')(context(), {});
		expect(sent.map((call) => call.url === TOKEN_URL)).toEqual([
			true,
			false,
			true,
			false,
		]);
	});

	it('mints again once when a data call answers 401, with the reason from WWW-Authenticate', async () => {
		const sent = reply(
			{ text: jwt(24 * 3600, 'revoked') },
			{
				status: 401,
				headers: {
					'www-authenticate':
						'Bearer error="invalid_token", error_description="Token is not active"',
				},
			},
			{ text: jwt(24 * 3600, 'fresh') },
			{ body: { measurementSystem: 'metric' } },
		);
		await createGarminOperation('userSettings.get')(context(), {});
		expect(sent).toHaveLength(4);
		expect(sent[2]?.url).toBe(TOKEN_URL);

		resetGarminTokens();
		reply(
			{ text: jwt(24 * 3600) },
			{
				status: 401,
				headers: {
					'www-authenticate':
						'Bearer error="invalid_token", error_description="Token is not active"',
				},
			},
			{ text: jwt(24 * 3600) },
			{
				status: 401,
				headers: {
					'www-authenticate':
						'Bearer error="invalid_token", error_description="Token is not active"',
				},
			},
		);
		const error = (await createGarminOperation('userSettings.get')(
			context(),
			{},
		).catch((caught) => caught)) as ApiError;
		expect(error.status).toBe(401);
		expect(error.message).toBe(
			'Garmin 401: Token is not active (invalid_token)',
		);
	});

	it("keeps Garmin's reason when the key is refused, never the key (Y75)", async () => {
		reply({ status: 401, body: { error: 'Invalid API key', status: 401 } });
		const error = (await createGarminOperation('userSettings.get')(
			context(),
			{},
		).catch((caught) => caught)) as Error & { status?: number };
		expect(error.status).toBe(401);
		expect(error.message).toContain(
			'Garmin token exchange 401: Invalid API key',
		);
		expect(error.message).not.toContain(API_KEY);
	});

	it('reports a refused key as a 401 from Garmin, so the person is asked for a new one', async () => {
		// What Garmin answers a made-up key: 401, no body, a bare WWW-Authenticate.
		reply({ status: 401, headers: { 'www-authenticate': 'Bearer' } });
		const error = await createGarminOperation('userSettings.get')(
			context(),
			{},
		).catch((caught) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(401);
		expect(error.body.error.message).toBe(
			'the Personal API key was refused. A Garmin key expires or can be deleted: make a new one in Garmin Connect',
		);
		expect(JSON.stringify(error)).not.toContain(API_KEY);
	});

	it('does not blame the key when Garmin is down or silent', async () => {
		reply({ status: 503, body: { message: 'try later' } });
		const down = await createGarminOperation('userSettings.get')(
			context(),
			{},
		).catch((caught) => caught);
		expect(down).toMatchObject({ status: 503 });
		expect(down.body.error.message).toBe('try later');

		jest.mocked(globalThis.fetch).mockImplementationOnce(async () => {
			throw new DOMException('timed out', 'TimeoutError');
		});
		const silent = await createGarminOperation('userSettings.get')(
			context(),
			{},
		).catch((caught) => caught);
		expect(silent).toBeInstanceOf(ApiError);
		expect(silent.status).toBe(504);
	});
});

describe('region (rule 13, X19)', () => {
	it("uses the .cn host for the default tenant's region option", async () => {
		const sent = reply({ text: jwt(24 * 3600) }, { body: {} });
		await createGarminOperation('userSettings.get')(
			context({ region: 'china' }),
			{},
		);
		expect(sent[0]?.url).toBe(
			'https://personal.connectapi.garmin.cn/personalapitoken-service/personal-api/personal-api-key/token',
		);
		expect(sent[1]?.url).toBe(
			'https://personal.connectapi.garmin.cn/userprofile-service/userprofile/settings',
		);
	});

	it("uses a named tenant's stored region and ignores the option", async () => {
		const sent = reply(
			{ text: jwt(24 * 3600) },
			{ body: {} },
			{ text: jwt(24 * 3600) },
			{ body: {} },
		);
		await createGarminOperation('userSettings.get')(
			context({ tenantId: 'acme', region: 'global', storedRegion: 'china' }),
			{},
		);
		await createGarminOperation('userSettings.get')(
			context({ tenantId: 'globex', region: 'china' }),
			{},
		);
		expect(
			sent[1]?.url.startsWith('https://personal.connectapi.garmin.cn/'),
		).toBe(true);
		expect(
			sent[3]?.url.startsWith('https://personal.connectapi.garmin.com/'),
		).toBe(true);
	});
});

describe('wire', () => {
	it('searches activities with the documented paging and filters', async () => {
		const sent = reply(
			{ text: jwt(24 * 3600) },
			{ body: [{ activityId: 123456789, activityName: 'Morning Run' }] },
		);
		const result = await createGarminOperation('activities.search')(context(), {
			start: 0,
			limit: 20,
			startDate: '2026-08-01',
		});
		expect(sent[1]?.url).toBe(
			'https://personal.connectapi.garmin.com/activitylist-service/activities/search/activities?start=0&limit=20&startDate=2026-08-01',
		);
		expect(Array.isArray(result)).toBe(true);
	});

	it('downloads the activity file as a file output', async () => {
		const zip = Uint8Array.from([0x50, 0x4b, 0x03, 0x04, 0x14, 0x00]);
		reply({ text: jwt(24 * 3600) });
		jest.mocked(globalThis.fetch).mockImplementationOnce(
			async () =>
				new Response(zip, {
					status: 200,
					headers: {
						'content-type': 'application/x-zip-compressed',
						'content-disposition': 'attachment; filename="123456789.zip"',
					},
				}),
		);
		const file = await createGarminOperation('activities.download')(context(), {
			activityId: 123456789,
		});
		expect(file).toMatchObject({
			contentType: 'application/x-zip-compressed',
			byteLength: 6,
			filename: '123456789.zip',
			contentBase64: Buffer.from(zip).toString('base64'),
		});
	});

	it('answers { noData: true } for the documented 204 on HRV', async () => {
		const sent = reply({ text: jwt(24 * 3600) }, { status: 204 });
		const result = await createGarminOperation('hrv.get')(context(), {
			calendarDate: '2026-08-24',
		});
		expect(sent[1]?.url).toBe(
			'https://personal.connectapi.garmin.com/hrv-service/hrv/2026-08-24',
		);
		expect(result).toEqual({
			noData: true,
			status: 204,
			reason: expect.stringMatching(/^no data/i),
		});
	});

	it('rates every operation read: the Personal API only reads', () => {
		expect(
			Object.values(garminEndpointMeta).every(
				(meta) => meta.riskLevel === 'read',
			),
		).toBe(true);
	});
});

describe('errors and inputs', () => {
	it("keeps Garmin's error text from the probed body", async () => {
		reply(
			{ text: jwt(24 * 3600) },
			{ status: 400, body: { error: 'Authentication missing', status: 400 } },
		);
		await expect(
			createGarminOperation('userSettings.get')(context(), {}),
		).rejects.toThrow('Garmin 400: Authentication missing');
	});

	it('says which field is wrong (Y47) and never reaches the network unqueued (Y43)', async () => {
		await expect(
			createGarminOperation('activities.get')(context(), {
				activityId: 'abc',
			} as never),
		).rejects.toThrow(/activityId: Invalid input: expected number/);
		await expect(
			createGarminOperation('userSettings.get')(context(), {}),
		).rejects.toThrow(
			'unmocked fetch: https://personal.connectapi.garmin.com/personalapitoken-service',
		);
	});

	it('survives an empty string in the call, with the message intact (Y91)', async () => {
		reply(
			{ text: jwt(24 * 3600) },
			{
				status: 400,
				body: { error: 'Invalid sortOrder: expected asc or desc', status: 400 },
			},
		);
		const error = (await createGarminOperation('activities.search')(context(), {
			search: '',
			startDate: '2026-08-01',
		}).catch((caught) => caught)) as ApiError;
		expect(error.message).toBe(
			'Garmin 400: Invalid sortOrder: expected asc or desc',
		);
	});

	it('retries a 503 on a read and reads a Unix-time Retry-After as a time', async () => {
		const sent = reply(
			{ text: jwt(24 * 3600) },
			{ status: 503, headers: { 'retry-after': '0' } },
			{ body: { measurementSystem: 'metric' } },
		);
		await createGarminOperation('userSettings.get')(context(), {});
		expect(sent).toHaveLength(3);
		jest.spyOn(Date, 'now').mockReturnValue(1_796_875_000_000);
		expect(retryAfterHeaderMs('1796875030')).toBe(30_000);
	});
});

describe('plugin', () => {
	it('uses the key option for the default tenant only (X54)', async () => {
		const keyBuilder = garmin({ key: 'default-tenant-key' }).keyBuilder as (
			ctx: unknown,
			source: string,
		) => Promise<string>;
		await expect(keyBuilder({ tenantId: 'default' }, 'endpoint')).resolves.toBe(
			'default-tenant-key',
		);
		await expect(
			keyBuilder(
				{ tenantId: 'acme', keys: { get_api_key: async () => null } },
				'endpoint',
			),
		).rejects.toThrow();
	});
});

describe('review 6', () => {
	it('answers an empty 204 or 200 as no data, on any route (Y105)', async () => {
		reply({ text: jwt(24 * 3600) }, { status: 204 }, { status: 200 });
		await expect(
			createGarminOperation('sleep.getDaily')(context(), {
				date: '2026-08-24',
			}),
		).resolves.toEqual({ noData: true, status: 204 });
		await expect(
			createGarminOperation('dailySummaries.get')(context(), {
				calendarDate: '2026-08-24',
			}),
		).resolves.toEqual({ noData: true, status: 200 });
	});

	it('drops expiring image links, sensor serials and other people, and masks a signed video link', async () => {
		const signed =
			'https://s3.amazonaws.com/garmin-connect-prod/images/run.jpg?X-Amz-Signature=abc123&X-Amz-Expires=3600';
		reply(
			{ text: jwt(24 * 3600) },
			{
				body: {
					activityId: 123456789,
					activityName: 'Morning Run',
					metadataDTO: {
						activityImages: [
							{
								imageId: 'img1',
								url: signed,
								smallUrl: signed,
								mediumUrl: signed,
								expirationTimestamp: 1796875030000,
							},
							{
								imageId: 'img2',
								url: 'https://connect.garmin.com/static/forever.jpg',
								expirationTimestamp: null,
							},
						],
						sensors: [{ manufacturer: 'GARMIN', serialNumber: 3392840123 }],
						videoUrl:
							'https://cdn.garmin.com/v/run.mp4?Signature=xyz&Key-Pair-Id=K1&quality=hd',
					},
					activityLikeFullNames: ['Jane Doe'],
					comments: [
						{
							body: 'Nice run!',
							authorFullName: 'Jane Doe',
							authorImageUrl: 'https://x/p.jpg',
						},
					],
				},
			},
		);
		const result = (await createGarminOperation('activities.get')(context(), {
			activityId: 123456789,
		})) as Record<string, unknown>;
		const text = JSON.stringify(result);
		expect(text).not.toContain('X-Amz-Signature=abc123');
		expect(text).not.toContain('Jane Doe');
		expect(text).not.toContain('3392840123');
		expect(text).toContain('"expirationTimestamp":1796875030000');
		expect(text).toContain('https://connect.garmin.com/static/forever.jpg');
		expect(text).toContain('Signature=***');
		expect(text).toContain('quality=hd');
		expect(text).toContain('Nice run!');
	});

	it("keeps Garmin's own activity keys and the dates in the reason (Y49, Y79)", async () => {
		reply(
			{ text: jwt(24 * 3600) },
			{
				status: 400,
				body: {
					error:
						'activityType running is not valid with activitySubType trail_running for 2026-08-01',
					status: 400,
				},
			},
		);
		const error = (await createGarminOperation('activities.search')(context(), {
			activityType: 'running',
			activitySubType: 'trail_running',
			startDate: '2026-08-01',
			search: 'running club',
		}).catch((caught) => caught)) as ApiError;
		expect(error.message).toBe(
			'Garmin 400: activityType running is not valid with activitySubType trail_running for 2026-08-01',
		);
	});

	it('keeps a download whose file name has a stray %', async () => {
		reply({ text: jwt(24 * 3600) });
		jest.mocked(globalThis.fetch).mockImplementationOnce(
			async () =>
				new Response(Uint8Array.from([0x50, 0x4b, 0x03, 0x04]), {
					status: 200,
					headers: {
						'content-type': 'application/x-zip-compressed',
						'content-disposition': 'attachment; filename="run 100%.zip"',
					},
				}),
		);
		const file = await createGarminOperation('activities.download')(context(), {
			activityId: 123456789,
		});
		expect(file).toMatchObject({ filename: 'run 100%.zip', byteLength: 4 });
	});

	it('requires the day or range and its YYYY-MM-DD format, and the sort direction enum (Y12, Y17, Y103)', async () => {
		await expect(
			createGarminOperation('sleep.getDaily')(context(), {} as never),
		).rejects.toThrow(/date: /);
		await expect(
			createGarminOperation('steps.listDaily')(context(), {
				startDate: 'yesterday',
				endDate: '2026-08-24',
			}),
		).rejects.toThrow(
			'startDate: Invalid date: expected a calendar day as YYYY-MM-DD',
		);
		await expect(
			createGarminOperation('activities.search')(context(), {
				sortOrder: 'newest',
			} as never),
		).rejects.toThrow(
			/sortOrder: Invalid option: expected one of "asc"\|"desc"/,
		);
	});
});

describe('CodeRabbit follow-ups (review of dbbe87ea8)', () => {
	it('shares one token exchange between calls that start together', async () => {
		const sent = reply(
			{ text: jwt(24 * 3600) },
			{ body: { measurementSystem: 'metric' } },
			{ body: { measurementSystem: 'metric' } },
		);
		await Promise.all([
			createGarminOperation('userSettings.get')(context(), {}),
			createGarminOperation('userSettings.get')(context(), {}),
		]);
		expect(sent.filter((entry) => entry.url === TOKEN_URL)).toHaveLength(1);
	});

	it("keeps the key out of fetch's own error on the token exchange", async () => {
		jest.mocked(globalThis.fetch).mockImplementationOnce(async () => {
			throw new TypeError(
				'Headers.append: "ApiKey dis-posable-key" is an invalid header value.',
			);
		});
		const error = (await createGarminOperation('userSettings.get')(
			Object.assign(context(), { key: '\ndis-posable-key' }),
			{},
		).catch((caught) => caught)) as Error;
		expect(error.message).toBe(
			'Garmin token exchange could not be sent: Headers.append: "ApiKey [REDACTED]" is an invalid header value.',
		);
	});

	it('refuses a download that is not a zip, and an impossible calendar date', async () => {
		reply({ text: jwt(24 * 3600) });
		jest.mocked(globalThis.fetch).mockImplementationOnce(
			async () =>
				new Response('{"error":"gateway"}', {
					status: 200,
					headers: { 'content-type': 'application/json' },
				}),
		);
		await expect(
			createGarminOperation('activities.download')(context(), {
				activityId: 123456789,
			}),
		).rejects.toThrow(
			'Garmin activities.download answered 200 with something other than the file (application/json)',
		);
		await expect(
			createGarminOperation('heartRate.getDaily')(context(), {
				date: '2026-02-29',
			}),
		).rejects.toThrow(
			'date: Invalid date: expected a calendar day as YYYY-MM-DD',
		);
	});

	it('surfaces a region storage failure instead of guessing the global host', async () => {
		const ctx = Object.assign(context({ tenantId: 'acme' }), {
			keys: {
				get_region: async () => {
					throw new Error('database unavailable');
				},
			},
		});
		await expect(
			createGarminOperation('userSettings.get')(ctx, {}),
		).rejects.toThrow('database unavailable');
	});
});
