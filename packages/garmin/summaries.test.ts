// Garmin sign-in accounts (oauth_2, managed) read the data Garmin pushed to
// Corsair Hub through summaries.list and summaries.status. Hub isn't called
// for real here: every answer is queued on the mocked fetch (jest-setup.ts).
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createGarminOperation } from './endpoints';
import { garminEndpointMeta, garminEndpointSchemas } from './endpoints/catalog';
import {
	GARMIN_SUMMARY_TYPES,
	garminStoreBase,
	summariesList,
	summariesStatus,
} from './endpoints/summaries';
import type {
	GarminContext,
	GarminKeyBuilderContext,
	GarminPluginOptions,
} from './index';
import { garmin } from './index';

// Casts through `unknown` below are test doubles: a fake setTimeout that runs
// at once, and contexts holding only the fields a call touches.

const TOKEN = 'garmin-access-token-fixture';

// jest-setup.ts spies on fetch before each test; restoring here gives each
// test its own call count (and puts back any setTimeout spy).
afterEach(() => jest.restoreAllMocks());

function context(
	authType: 'api_key' | 'oauth_2' | 'managed',
	options: {
		storeUrl?: string;
		refresh?: () => Promise<string>;
		/** Leave authType out, as core does without a key manager. */
		noAuthType?: boolean;
	} = {},
): GarminContext {
	return {
		key: TOKEN,
		...(options.noAuthType ? {} : { authType }),
		tenantId: 'tenant-1',
		options: {
			authType,
			...(options.storeUrl ? { storeUrl: options.storeUrl } : {}),
		},
		keys: { get_region: async () => null },
		db: {},
		$getAccountId: async () => '',
		...(options.refresh ? { _refreshAuth: options.refresh } : {}),
		// `as unknown as`: a test double holds only the context fields these
		// reads touch, not the whole plugin context core builds.
	} as unknown as GarminContext;
}

type Sent = { url: string; init: RequestInit };

function reply(
	...answers: {
		status?: number;
		body?: unknown;
		headers?: Record<string, string>;
	}[]
): Sent[] {
	const sent: Sent[] = [];
	const spy = jest.mocked(globalThis.fetch);
	for (const answer of answers) {
		spy.mockImplementationOnce(async (input, init) => {
			sent.push({ url: String(input), init: init ?? {} });
			return new Response(
				answer.body === undefined ? null : JSON.stringify(answer.body),
				{
					status: answer.status ?? 200,
					headers: { 'content-type': 'application/json', ...answer.headers },
				},
			);
		});
	}
	return sent;
}

const header = (sent: Sent | undefined, name: string) =>
	(sent?.init.headers as Record<string, string> | undefined)?.[name];

const PAGE = {
	type: 'sleeps',
	records: [
		{
			summaryType: 'sleeps',
			summaryId: 'x1',
			calendarDate: '2026-12-15',
			durationInSeconds: 27000,
			overallSleepScore: { value: 82, qualifierKey: 'GOOD' },
		},
	],
	nextCursor: 'cursor-2',
};

describe('summaries.list', () => {
	it('reads the records route with the type, range, limit and cursor', async () => {
		const sent = reply({ body: PAGE });
		const result = await summariesList(context('managed'), {
			type: 'sleeps',
			startDate: '2026-12-01',
			endDate: '2026-12-15',
			limit: 10,
			cursor: 'cursor-1',
		});
		expect(sent).toHaveLength(1);
		expect(sent[0]?.url).toBe(
			'https://auth.corsair.dev/v1/garmin/records?type=sleeps&from=2026-12-01&to=2026-12-15&limit=10&cursor=cursor-1',
		);
		expect(sent[0]?.init.method).toBe('GET');
		expect(header(sent[0], 'Authorization')).toBe(`Bearer ${TOKEN}`);
		expect(result).toEqual({
			type: 'sleeps',
			records: PAGE.records,
			nextCursor: 'cursor-2',
			source: 'Garmin',
		});
		expect(result.note).toBeUndefined();
	});

	it('asks for 50 records when no limit is given and sends ISO times as they are', async () => {
		const sent = reply({ body: { ...PAGE, nextCursor: null } });
		await summariesList(context('oauth_2'), {
			type: 'activities',
			startDate: '2026-12-01T06:00:00Z',
			endDate: '2026-12-01T18:30:00+01:00',
		});
		const url = new URL(sent[0]?.url ?? '');
		expect(url.searchParams.get('type')).toBe('activities');
		expect(url.searchParams.get('from')).toBe('2026-12-01T06:00:00Z');
		expect(url.searchParams.get('to')).toBe('2026-12-01T18:30:00+01:00');
		expect(url.searchParams.get('limit')).toBe('50');
		expect(url.searchParams.has('cursor')).toBe(false);
	});

	it('reads a bare end day as the whole day', async () => {
		const schema = garminEndpointSchemas['summaries.list'].input;
		expect(
			schema.safeParse({
				type: 'epochs',
				startDate: '2026-12-01T18:00:00Z',
				endDate: '2026-12-01',
			}).success,
		).toBe(true);
		expect(
			schema.safeParse({
				type: 'epochs',
				startDate: '2026-12-02',
				endDate: '2026-12-01T23:59:00Z',
			}).success,
		).toBe(false);
	});

	it('uses the storeUrl option, without a trailing slash', async () => {
		const sent = reply({ body: { ...PAGE, nextCursor: null } });
		await summariesList(
			context('managed', { storeUrl: 'https://hub.example.com/corsair/' }),
			{ type: 'hrv' },
		);
		expect(sent[0]?.url).toBe(
			'https://hub.example.com/corsair/v1/garmin/records?type=hrv&limit=50',
		);
	});

	it('keeps fields Garmin adds to a record', async () => {
		const record = {
			summaryType: 'dailies',
			summaryId: 'd1',
			bodyBatteryChargedValue: 40,
			someFieldGarminAddsLater: { nested: [1, 2] },
		};
		reply({ body: { type: 'dailies', records: [record], nextCursor: null } });
		const result = await summariesList(context('managed'), { type: 'dailies' });
		expect(result.records).toEqual([record]);
	});

	it('explains sync timing when nothing has arrived', async () => {
		reply({ body: { type: 'sleeps', records: [], nextCursor: null } });
		const result = await summariesList(context('managed'), {
			type: 'sleeps',
			startDate: '2026-12-01',
		});
		expect(result.records).toEqual([]);
		expect(result.nextCursor).toBeNull();
		expect(result.note).toMatch(/^No Garmin sleeps records in this range\./);
		expect(result.note).toMatch(/after each sync/);
		expect(result.note).toMatch(/older data cannot be fetched/);
	});

	it('takes every push summary type, the women’s health one included', async () => {
		expect(GARMIN_SUMMARY_TYPES).toContain('mct');
		// Garmin's list key, as Hub stores it (CONTRACT.md).
		expect(GARMIN_SUMMARY_TYPES).toContain('moveIQActivities');
		expect(GARMIN_SUMMARY_TYPES).toHaveLength(20);
		const schema = garminEndpointSchemas['summaries.list'].input;
		for (const type of GARMIN_SUMMARY_TYPES) {
			expect(schema.safeParse({ type }).success).toBe(true);
		}
	});

	it.each([
		[{ type: 'heartRate' }, /type/],
		[{ type: 'sleeps', limit: 0 }, /limit/],
		[{ type: 'sleeps', limit: 201 }, /limit/],
		[
			{ type: 'sleeps', startDate: '2026-02-30' },
			/startDate: expected YYYY-MM-DD/,
		],
		[{ type: 'sleeps', startDate: '2026-12-01T06:00:00' }, /startDate/],
		[
			{ type: 'sleeps', startDate: '2026-12-10', endDate: '2026-12-01' },
			/endDate: startDate must not be after endDate/,
		],
		[{ type: 'sleeps', userId: 'someone-else' }, /1 unknown field/],
		[{}, /type/],
	])('refuses %j before calling Hub', async (input, message) => {
		await expect(
			// @ts-expect-error: deliberately invalid input
			summariesList(context('managed'), input),
		).rejects.toThrow(message);
		expect(globalThis.fetch).not.toHaveBeenCalled();
	});
});

describe('summaries.status', () => {
	it('reads the status route and passes Hub’s answer on', async () => {
		const status = {
			userId: 'garmin-user-1',
			permissions: ['HEALTH_EXPORT', 'ACTIVITY_EXPORT', 'MCT_EXPORT'],
			lastPushAt: '2026-12-16T07:12:00Z',
			types: [
				{
					type: 'sleeps',
					count: 3,
					newest: '2026-12-16',
					oldest: '2026-12-14',
				},
			],
		};
		const sent = reply({ body: status });
		const result = await summariesStatus(context('oauth_2'), {});
		expect(sent[0]?.url).toBe('https://auth.corsair.dev/v1/garmin/status');
		expect(header(sent[0], 'Authorization')).toBe(`Bearer ${TOKEN}`);
		expect(result).toEqual({ ...status, source: 'Garmin' });
	});

	it('says when nothing has arrived and what the user did not share', async () => {
		reply({
			body: {
				userId: 'garmin-user-1',
				permissions: ['ACTIVITY_EXPORT'],
				lastPushAt: null,
				types: [],
			},
		});
		const result = await summariesStatus(context('managed'), {});
		expect(result.lastPushAt).toBeNull();
		expect(result.types).toEqual([]);
		expect(result.note).toMatch(/has not sent any data/);
		expect(result.note).toMatch(/health data/);
		expect(result.note).toMatch(/menstrual cycle tracking/);
		expect(result.note).not.toMatch(/activities and workouts/);
	});

	it('refuses input it does not take', async () => {
		await expect(
			// @ts-expect-error: deliberately invalid input
			summariesStatus(context('managed'), { type: 'sleeps' }),
		).rejects.toThrow(/Invalid input for garmin summaries.status/);
		expect(globalThis.fetch).not.toHaveBeenCalled();
	});
});

describe('errors from Hub', () => {
	it('refreshes the sign-in once after a 401 and tries again', async () => {
		const refresh = jest.fn(async () => 'fresh-token');
		const sent = reply(
			{ status: 401, body: { error: 'token rejected' } },
			{ body: PAGE },
		);
		const result = await summariesList(context('managed', { refresh }), {
			type: 'sleeps',
		});
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(header(sent[1], 'Authorization')).toBe('Bearer fresh-token');
		expect(result.records).toHaveLength(1);
	});

	it('asks to connect Garmin again when the fresh token is refused too', async () => {
		const refresh = jest.fn(async () => 'fresh-token');
		reply({ status: 401 }, { status: 401 });
		const error = await summariesList(context('oauth_2', { refresh }), {
			type: 'sleeps',
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(error).toMatchObject({
			pluginId: 'garmin',
			authType: 'oauth_2',
			reason: 'revoked',
			tenantId: 'tenant-1',
		});
		expect((error as Error).message).toMatch(/Connect Garmin again/);
		expect(refresh).toHaveBeenCalledTimes(1);
	});

	it('raises AuthMissingError at once without a way to refresh', async () => {
		reply({ status: 401 });
		await expect(
			summariesStatus(context('managed'), {}),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(globalThis.fetch).toHaveBeenCalledTimes(1);
	});

	it('passes on Hub’s reason for a 400, without retrying', async () => {
		reply({ status: 400, body: { error: 'unknown type' } });
		const error = await summariesList(context('managed'), {
			type: 'sleeps',
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(400);
		expect((error as Error).message).toBe(
			'garmin summaries.list was refused by Corsair Hub: unknown type',
		);
		expect(globalThis.fetch).toHaveBeenCalledTimes(1);
	});

	it('retries a 502 and then says Hub could not reach Garmin', async () => {
		jest.spyOn(globalThis, 'setTimeout').mockImplementation(((
			done: () => void,
		) => {
			done();
			return 0;
		}) as unknown as typeof setTimeout);
		reply(
			{ status: 502, body: { error: 'Garmin unreachable' } },
			{ status: 502, body: { error: 'Garmin unreachable' } },
			{ status: 502, body: { error: 'Garmin unreachable' } },
			{ status: 502, body: { error: 'Garmin unreachable' } },
		);
		const error = await summariesStatus(context('managed'), {}).catch(
			(caught: unknown) => caught,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(502);
		expect((error as Error).message).toMatch(
			/could not reach Garmin to confirm this sign-in; try again in a minute$/,
		);
		// Only a 400 passes Hub's reason on; other refusals use fixed text.
		expect((error as Error).message).not.toMatch(/Garmin unreachable/);
		expect(globalThis.fetch).toHaveBeenCalledTimes(4);
	});

	it('recovers when a retried 502 succeeds', async () => {
		jest.spyOn(globalThis, 'setTimeout').mockImplementation(((
			done: () => void,
		) => {
			done();
			return 0;
		}) as unknown as typeof setTimeout);
		reply({ status: 502 }, { body: PAGE });
		const result = await summariesList(context('managed'), { type: 'sleeps' });
		expect(result.nextCursor).toBe('cursor-2');
	});

	it('says when Hub’s store is down', async () => {
		reply({ status: 503, body: { error: 'store unavailable' } });
		jest.spyOn(globalThis, 'setTimeout').mockImplementation(((
			done: () => void,
		) => {
			done();
			return 0;
		}) as unknown as typeof setTimeout);
		reply(
			{ status: 503, body: { error: 'store unavailable' } },
			{ status: 503, body: { error: 'store unavailable' } },
			{ status: 503, body: { error: 'store unavailable' } },
		);
		await expect(
			summariesList(context('managed'), { type: 'sleeps' }),
		).rejects.toThrow(/Garmin data store is not available right now/);
		expect(globalThis.fetch).toHaveBeenCalledTimes(4);
	});

	it('says so when the Hub has no Garmin store', async () => {
		reply({ status: 404, body: { error: 'Not found' } });
		await expect(
			summariesList(context('managed'), { type: 'sleeps' }),
		).rejects.toThrow(/has no Garmin data store/);
	});

	it('refuses an answer in an unknown shape instead of making one up', async () => {
		reply({ body: { items: [] } });
		await expect(
			summariesList(context('managed'), { type: 'sleeps' }),
		).rejects.toThrow(/shape this plugin does not know/);
	});

	it('keeps the token out of a failed connection’s message', async () => {
		jest.mocked(globalThis.fetch).mockImplementationOnce(async () => {
			throw new TypeError(`connect failed for Bearer ${TOKEN}`);
		});
		const error = await summariesStatus(context('managed'), {}).catch(
			(caught: unknown) => caught,
		);
		expect((error as Error).message).toMatch(/could not reach Corsair Hub/);
		expect((error as Error).message).not.toContain(TOKEN);
	});
});

describe('storeUrl', () => {
	it('must be https, except on this machine', () => {
		expect(garminStoreBase(undefined)).toBe('https://auth.corsair.dev');
		expect(garminStoreBase('http://localhost:3000/')).toBe(
			'http://localhost:3000',
		);
		expect(() => garminStoreBase('http://hub.example.com')).toThrow(/https/);
		expect(() => garminStoreBase('https://user:pw@hub.example.com')).toThrow(
			/plain base URL/,
		);
		expect(() => garminStoreBase('https://hub.example.com/?x=1')).toThrow(
			/plain base URL/,
		);
		expect(() => garminStoreBase('not a url')).toThrow(/not a valid URL/);
	});

	it('is checked before the token is sent', async () => {
		await expect(
			summariesList(context('managed', { storeUrl: 'http://evil.example' }), {
				type: 'sleeps',
			}),
		).rejects.toThrow(/https/);
		expect(globalThis.fetch).not.toHaveBeenCalled();
	});
});

describe('operations by auth type', () => {
	it.each(['oauth_2', 'managed'] as const)(
		'a %s account gets summaries.list named instead of a Personal API call',
		async (authType) => {
			await expect(
				createGarminOperation('sleep.getDaily')(context(authType), {
					date: '2026-12-15',
				}),
			).rejects.toThrow(
				/garmin sleep.getDaily reads Garmin's Personal API.*use garmin summaries.list/,
			);
			expect(globalThis.fetch).not.toHaveBeenCalled();
		},
	);

	it.each([
		[
			'summaries.list',
			() => summariesList(context('api_key'), { type: 'sleeps' }),
		],
		['summaries.status', () => summariesStatus(context('api_key'), {})],
	])(
		'a key account is told to use the other tools for %s',
		async (id, call) => {
			await expect(call()).rejects.toThrow(
				new RegExp(
					`garmin ${id} works only for accounts that signed in with Garmin.*use the other garmin operations`,
				),
			);
			expect(globalThis.fetch).not.toHaveBeenCalled();
		},
	);

	it('reads the auth type from the plugin options when core sets none', async () => {
		const ctx = context('managed', { noAuthType: true });
		reply({ body: { ...PAGE, nextCursor: null } });
		await expect(summariesList(ctx, { type: 'sleeps' })).resolves.toMatchObject(
			{ source: 'Garmin' },
		);
	});
});

describe('plugin wiring', () => {
	it('declares Garmin OAuth 2.0 with PKCE and no scopes', () => {
		const plugin = garmin({ authType: 'managed' });
		expect(plugin.oauthConfig).toEqual({
			providerName: 'Garmin',
			authUrl: 'https://connect.garmin.com/oauth2Confirm',
			tokenUrl: 'https://diauth.garmin.com/di-oauth2-service/oauth/token',
			scopes: [],
			pkce: true,
			requiresRegisteredRedirect: true,
		});
		expect(Object.keys(plugin.authConfig ?? {}).sort()).toEqual([
			'api_key',
			'managed',
			'oauth_2',
		]);
		expect(garmin().options?.authType).toBe('api_key');
	});

	it('marks both operations read and names every type in the list description', () => {
		expect(garminEndpointMeta['summaries.list'].riskLevel).toBe('read');
		expect(garminEndpointMeta['summaries.status'].riskLevel).toBe('read');
		const description = garminEndpointMeta['summaries.list'].description;
		for (const type of GARMIN_SUMMARY_TYPES) {
			expect(description).toContain(`\`${type}\``);
		}
		expect(description).toMatch(/Credit Garmin as the source/);
		expect(description).toMatch(/since the user connected/);
	});

	function keyContext(
		authType: GarminKeyBuilderContext['authType'],
		extra: Record<string, unknown> = {},
	): GarminKeyBuilderContext {
		return {
			authType,
			tenantId: 'tenant-1',
			options: { authType },
			keys: {
				get_access_token: async () => 'stored-access-token',
				get_expires_at: async () =>
					String(Math.floor(Date.now() / 1000) + 3600),
				get_refresh_token: async () => 'stored-refresh-token',
				get_integration_credentials: async () => ({
					client_id: 'client',
					client_secret: 'fixture-secret',
				}),
				get_api_key: async () => 'personal-key',
			},
			...extra,
		} as unknown as GarminKeyBuilderContext;
	}

	/** The key a plugin built with `authType` gives this context. */
	function keyFor(
		authType: GarminKeyBuilderContext['authType'],
		ctx: GarminKeyBuilderContext,
	) {
		// Widened to the options type so the context type isn't narrowed to one auth type.
		const options: GarminPluginOptions = { authType };
		return garmin(options).keyBuilder?.(ctx, 'endpoint');
	}

	it('gives an oauth_2 account its stored access token', async () => {
		await expect(keyFor('oauth_2', keyContext('oauth_2'))).resolves.toBe(
			'stored-access-token',
		);
	});

	it('gives a managed account its access token through Hub’s flow', async () => {
		await expect(
			keyFor('managed', keyContext('managed', { hub: {} })),
		).resolves.toBe('stored-access-token');
		await expect(keyFor('managed', keyContext('managed'))).rejects.toThrow(
			/Hub config is required/,
		);
	});

	it('keeps the Personal API key for api_key accounts', async () => {
		await expect(keyFor('api_key', keyContext('api_key'))).resolves.toBe(
			'personal-key',
		);
	});

	it('has no token for a sign-in plugin without a key manager', async () => {
		await expect(
			keyFor('managed', {
				tenantId: 'default',
				options: { authType: 'managed' },
			} as unknown as GarminKeyBuilderContext),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});

describe('review follow-ups (CodeRabbit on #3877)', () => {
	const sleep = () =>
		jest.spyOn(globalThis, 'setTimeout').mockImplementation(((
			done: () => void,
		) => {
			done();
			return 0;
		}) as unknown as typeof setTimeout);

	function keyBuilderContext(
		authType: GarminKeyBuilderContext['authType'],
		operation: string,
	) {
		const keys = {
			get_access_token: jest.fn(async () => 'stored-access-token'),
			get_expires_at: jest.fn(async () => '1'),
			get_refresh_token: jest.fn(async () => 'stored-refresh-token'),
			get_integration_credentials: jest.fn(async () => ({
				client_id: 'client',
				client_secret: 'fixture-secret',
			})),
			get_api_key: jest.fn(async () => null),
		};
		const ctx = {
			authType,
			tenantId: 'tenant-1',
			options: { authType },
			keys,
			hub: {},
			meteredOperationId: operation,
		} as unknown as GarminKeyBuilderContext;
		return { ctx, keys };
	}

	function keyFor(
		authType: GarminKeyBuilderContext['authType'],
		ctx: GarminKeyBuilderContext,
	) {
		const options: GarminPluginOptions = { authType };
		return garmin(options).keyBuilder?.(ctx, 'endpoint');
	}

	it.each(['managed', 'oauth_2'] as const)(
		'refuses a Personal API call on a %s account before touching its tokens',
		async (authType) => {
			const { ctx, keys } = keyBuilderContext(authType, 'sleep.getDaily');
			await expect(keyFor(authType, ctx)).rejects.toThrow(
				/garmin sleep.getDaily reads Garmin's Personal API.*summaries.list/,
			);
			for (const getter of Object.values(keys)) {
				expect(getter).not.toHaveBeenCalled();
			}
			expect(globalThis.fetch).not.toHaveBeenCalled();
		},
	);

	it('gives a key account without a key the summaries guidance, not a missing-key error', async () => {
		const { ctx, keys } = keyBuilderContext('api_key', 'summaries.status');
		await expect(keyFor('api_key', ctx)).rejects.toThrow(
			/garmin summaries.status works only for accounts that signed in with Garmin/,
		);
		expect(keys.get_api_key).not.toHaveBeenCalled();
	});

	it('still resolves credentials for the right operation', async () => {
		const { ctx } = keyBuilderContext('oauth_2', 'summaries.list');
		(
			ctx.keys as unknown as { get_expires_at: () => Promise<string> }
		).get_expires_at = async () => String(Math.floor(Date.now() / 1000) + 3600);
		await expect(keyFor('oauth_2', ctx)).resolves.toBe('stored-access-token');
	});

	it.each([
		'2026-02-30T00:00:00Z',
		'2026-13-01T00:00:00Z',
		'2026-01-01T24:00:00Z',
		'2026-01-01T00:00:00.1239Z',
	])('refuses the time %s', (startDate) => {
		const schema = garminEndpointSchemas['summaries.list'].input;
		expect(schema.safeParse({ type: 'sleeps', startDate }).success).toBe(false);
	});

	it('takes millisecond times and early years as written', () => {
		const schema = garminEndpointSchemas['summaries.list'].input;
		expect(
			schema.safeParse({
				type: 'sleeps',
				startDate: '0099-03-01',
				endDate: '2026-01-01T00:00:00.123+05:30',
			}).success,
		).toBe(true);
	});

	it('still refreshes after a 401 whose body breaks off', async () => {
		const refresh = jest.fn(async () => 'fresh-token');
		jest.mocked(globalThis.fetch).mockImplementationOnce(
			async () =>
				new Response(
					new ReadableStream({
						start(controller) {
							controller.error(new Error('connection reset'));
						},
					}),
					{ status: 401 },
				),
		);
		reply({ body: PAGE });
		const result = await summariesList(context('managed', { refresh }), {
			type: 'sleeps',
		});
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(result.records).toHaveLength(1);
	});

	it('asks again when the refresh hands back the refused token', async () => {
		const refresh = jest
			.fn<Promise<string>, []>()
			.mockResolvedValueOnce(TOKEN)
			.mockResolvedValueOnce('minted-token');
		const sent = reply({ status: 401 }, { body: PAGE });
		await summariesList(context('managed', { refresh }), { type: 'sleeps' });
		expect(refresh).toHaveBeenCalledTimes(2);
		expect(header(sent[1], 'Authorization')).toBe('Bearer minted-token');
	});

	it('does not count the 401 refresh against the 503 retries', async () => {
		sleep();
		const refresh = jest.fn(async () => 'fresh-token');
		reply(
			{ status: 401 },
			{ status: 503 },
			{ status: 503 },
			{ status: 503 },
			{ body: PAGE },
		);
		const result = await summariesList(context('managed', { refresh }), {
			type: 'sleeps',
		});
		expect(result.records).toHaveLength(1);
		expect(globalThis.fetch).toHaveBeenCalledTimes(5);
	});

	it('counts unknown fields without repeating their names', async () => {
		const error = await summariesList(context('managed'), {
			type: 'sleeps',
			// @ts-expect-error: deliberately unknown field
			'someone@example.com': 1,
		}).catch((caught: unknown) => caught);
		expect((error as Error).message).toBe(
			'Invalid input for garmin summaries.list: input: 1 unknown field; this operation takes type, startDate, endDate, limit, cursor',
		);
		expect((error as Error).message).not.toContain('example.com');
	});
});
