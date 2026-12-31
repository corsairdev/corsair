// Literal wire tests for the Google Health API (rule 1, Y13): method, URL,
// headers and body written out from https://developers.google.com/health/endpoints,
// answers and the error body copied from the same page.
import type { ApiError } from 'corsair/http';
import docs from './__fixtures__/spec-response-examples.json';
import { retryAfterHeaderMs } from './client';
import { createFitbitOperation } from './endpoints';
import { fitbitEndpointMeta } from './endpoints/catalog';
import type { FitbitLandedWrite } from './endpoints/operation-types';
import type { FitbitContext } from './index';
import {
	FITBIT_DEFAULT_SCOPES,
	fitbit,
	resolveFitbitTenantLink,
} from './index';

const TOKEN = 'mock-google-health-token';
const ACCOUNT_NOT_LINKED = {
	error: {
		code: 400,
		message: 'The account is not linked to Google Health.',
		status: 'FAILED_PRECONDITION',
		details: [
			{
				'@type': 'type.googleapis.com/google.rpc.ErrorInfo',
				reason: 'ACCOUNT_NOT_LINKED',
				domain: 'health.googleapis.com',
				metadata: { redirect_uri: 'https://fitbit.google.com/auth/signup' },
			},
		],
	},
};

function context(): FitbitContext {
	return {
		key: TOKEN,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as FitbitContext;
}

type Sent = { url: string; init: RequestInit };

/** A write's documented answer; fails when it came back as the landed-write fallback (Y90). */
function documented<T>(result: T | FitbitLandedWrite): T {
	if (
		typeof result === 'object' &&
		result !== null &&
		('schemaMismatch' in result || ('success' in result && 'status' in result))
	) {
		throw new Error(
			`expected the documented answer, got ${JSON.stringify(result)}`,
		);
	}
	return result as T;
}

/** Queues answers on top of jest-setup.ts's reject-by-default fetch; returns what was sent. */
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

const header = (sent: Sent, name: string) =>
	(sent.init.headers as Record<string, string>)[name];

describe('wire', () => {
	it("lists the user's steps with a filter and the Bearer token", async () => {
		const sent = reply({ body: docs['dataPoints.list'].body });
		const result = await createFitbitOperation('dataPoints.list')(context(), {
			user: 'me',
			dataType: 'steps',
			filter: 'steps.interval.civil_start_time >= "2026-03-04T00:00:00"',
			pageSize: 10,
		});
		expect(sent[0]?.init.method).toBe('GET');
		expect(sent[0]?.url).toBe(
			'https://health.googleapis.com/v4/users/me/dataTypes/steps/dataPoints?filter=steps.interval.civil_start_time%20%3E%3D%20%222026-03-04T00%3A00%3A00%22&pageSize=10',
		);
		expect(header(sent[0] as Sent, 'Authorization')).toBe(`Bearer ${TOKEN}`);
		expect(result.dataPoints?.[0]?.steps?.count).toBe('40');
		expect(result.nextPageToken).toBe(
			'Xm5h-6L0viZxIlRuWjx5bmvy98zj85uG34tuMn16mu2pntsnZI32iqhq',
		);
	});

	it('follows the next page with pageToken', async () => {
		const sent = reply({ body: { dataPoints: [] } });
		await createFitbitOperation('dataPoints.list')(context(), {
			user: 'me',
			dataType: 'steps',
			pageToken: 'Xm5h-6L0viZxIlRuWjx5bmvy98zj85uG34tuMn16mu2pntsnZI32iqhq',
		});
		expect(sent[0]?.url).toBe(
			'https://health.googleapis.com/v4/users/me/dataTypes/steps/dataPoints?pageToken=Xm5h-6L0viZxIlRuWjx5bmvy98zj85uG34tuMn16mu2pntsnZI32iqhq',
		);
	});

	it.each([
		['0', 0],
		[' -0.5 ', -0.5],
		['', null],
		[' ', null],
		['Infinity', null],
		['-Infinity', null],
		['1e999', null],
		['0x20', null],
		['32°C', null],
	])('reads sleep temperature %j as %j', async (raw, expected) => {
		const point = (baselineTemperatureCelsius: string | number | null) => ({
			dailySleepTemperatureDerivations: { baselineTemperatureCelsius },
		});
		reply({ body: { dataPoints: [point(raw)] } });
		const page = await createFitbitOperation('dataPoints.list')(context(), {
			user: 'me',
			dataType: 'daily-sleep-temperature-derivations',
		});
		expect(page).toStrictEqual({ dataPoints: [point(expected)] });
	});

	it('normalizes sleep temperatures on single and reconciled points too', async () => {
		const input = {
			user: 'me',
			dataType: 'daily-sleep-temperature-derivations',
		} as const;
		const point = {
			dailySleepTemperatureDerivations: { nightlyTemperatureCelsius: '32.5' },
		};
		const expected = {
			dailySleepTemperatureDerivations: { nightlyTemperatureCelsius: 32.5 },
		};
		reply({ body: point }, { body: { dataPoints: [point] } });
		await expect(
			createFitbitOperation('dataPoints.get')(context(), {
				...input,
				dataPointId: '123',
			}),
		).resolves.toStrictEqual(expected);
		await expect(
			createFitbitOperation('dataPoints.reconcile')(context(), input),
		).resolves.toStrictEqual({ dataPoints: [expected] });
	});

	it('keeps a sleep temperature continuation page with quoted and unavailable readings', async () => {
		const reading = {
			date: { year: 2026, month: 12, day: 10 },
			nightlyTemperatureCelsius: '33.45',
			baselineTemperatureCelsius: 'NaN',
			relativeNightlyStddev30dCelsius: '2.5e-1',
		};
		const otherPoint = {
			dailySleepTemperatureDerivations: {
				date: { ...reading.date, day: 9 },
				nightlyTemperatureCelsius: 33.2,
				baselineTemperatureCelsius: null,
			},
		};
		const sent = reply({
			body: {
				dataPoints: [{ dailySleepTemperatureDerivations: reading }, otherPoint],
				nextPageToken: 'third',
			},
		});
		const page = await createFitbitOperation('dataPoints.list')(context(), {
			user: 'me',
			dataType: 'daily-sleep-temperature-derivations',
			pageToken: 'second',
		});
		expect(sent[0]?.url).toBe(
			'https://health.googleapis.com/v4/users/me/dataTypes/daily-sleep-temperature-derivations/dataPoints?pageToken=second',
		);
		expect(page).toStrictEqual({
			dataPoints: [
				{
					dailySleepTemperatureDerivations: {
						date: reading.date,
						nightlyTemperatureCelsius: 33.45,
						baselineTemperatureCelsius: null,
						relativeNightlyStddev30dCelsius: 0.25,
					},
				},
				otherPoint,
			],
			nextPageToken: 'third',
		});
	});

	it('logs a nutrition entry with the documented body and gets the Operation back', async () => {
		const sent = reply({ body: docs['dataPoints.create'].body });
		const result = await createFitbitOperation('dataPoints.create')(context(), {
			user: 'me',
			dataType: 'nutrition-log',
			nutritionLog: {
				interval: {
					startTime: '2026-06-16T12:00:00Z',
					startUtcOffset: '3600s',
					endTime: '2026-06-16T12:30:00Z',
					endUtcOffset: '3600s',
				},
				foodDisplayName: 'Banana',
				mealType: 'LUNCH',
				energy: { kcal: 105 },
			},
		});
		expect(sent[0]?.init.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			'https://health.googleapis.com/v4/users/me/dataTypes/nutrition-log/dataPoints',
		);
		expect(JSON.parse(String(sent[0]?.init.body))).toEqual({
			nutritionLog: {
				interval: {
					startTime: '2026-06-16T12:00:00Z',
					startUtcOffset: '3600s',
					endTime: '2026-06-16T12:30:00Z',
					endUtcOffset: '3600s',
				},
				foodDisplayName: 'Banana',
				mealType: 'LUNCH',
				energy: { kcal: 105 },
			},
		});
		expect(documented(result).done).toBe(true);
	});

	it('deletes data points by name with POST :batchDelete', async () => {
		const sent = reply({ body: docs['dataPoints.deleteMany'].body });
		const result = await createFitbitOperation('dataPoints.deleteMany')(
			context(),
			{
				user: 'me',
				dataType: 'body-fat',
				names: ['users/me/dataTypes/body-fat/dataPoints/1234567890'],
			},
		);
		expect(sent[0]?.init.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			'https://health.googleapis.com/v4/users/me/dataTypes/body-fat/dataPoints:batchDelete',
		);
		expect(JSON.parse(String(sent[0]?.init.body))).toEqual({
			names: ['users/me/dataTypes/body-fat/dataPoints/1234567890'],
		});
		expect(documented(result).done).toBe(true);
		expect(fitbitEndpointMeta['dataPoints.deleteMany']).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
	});

	it('rolls up steps per hour as a POST read', async () => {
		const sent = reply({ body: docs['dataPoints.rollUp'].body });
		const result = await createFitbitOperation('dataPoints.rollUp')(context(), {
			user: 'me',
			dataType: 'steps',
			range: {
				startTime: '2026-07-29T00:00:00Z',
				endTime: '2026-07-29T23:59:59Z',
			},
			windowSize: '3600s',
		});
		expect(sent[0]?.url).toBe(
			'https://health.googleapis.com/v4/users/me/dataTypes/steps/dataPoints:rollUp',
		);
		expect(JSON.parse(String(sent[0]?.init.body))).toEqual({
			range: {
				startTime: '2026-07-29T00:00:00Z',
				endTime: '2026-07-29T23:59:59Z',
			},
			windowSize: '3600s',
		});
		expect(result.rollupDataPoints?.[1]?.steps?.countSum).toBe('3450');
		expect(fitbitEndpointMeta['dataPoints.rollUp'].riskLevel).toBe('read');
	});

	it('exports an exercise as TCX through the JSON form (no alt=media)', async () => {
		const sent = reply({
			body: { tcxData: '<?xml version="1.0"?><TrainingCenterDatabase/>' },
		});
		const result = await createFitbitOperation('dataPoints.exportTcx')(
			context(),
			{
				user: 'me',
				dataType: 'exercise',
				dataPointId: '2026443605080188808',
				partialData: true,
			},
		);
		expect(sent[0]?.url).toBe(
			'https://health.googleapis.com/v4/users/me/dataTypes/exercise/dataPoints/2026443605080188808:exportExerciseTcx?partialData=true',
		);
		expect(result.tcxData).toContain('TrainingCenterDatabase');
	});
});

describe('personal data (Y42)', () => {
	it('drops macAddress from the device list and keeps it on the single read', async () => {
		reply(
			{ body: docs['pairedDevices.list'].body },
			{
				body: {
					name: 'users/me/pairedDevices/123456',
					macAddress: '00:11:22:33:44:55',
				},
			},
		);
		const listed = await createFitbitOperation('pairedDevices.list')(
			context(),
			{
				user: 'me',
			},
		);
		expect(listed.pairedDevices?.[0]).not.toHaveProperty('macAddress');
		expect(listed.pairedDevices?.[0]?.deviceVersion).toBe('Charge 6');
		const one = await createFitbitOperation('pairedDevices.get')(context(), {
			user: 'me',
			deviceId: '123456',
		});
		expect(one.macAddress).toBe('00:11:22:33:44:55');
	});
});

describe('errors', () => {
	it("keeps Google's message, status, ErrorInfo reason and sign-up hint", async () => {
		reply({ status: 400, body: ACCOUNT_NOT_LINKED });
		const error = (await createFitbitOperation('identity.get')(context(), {
			user: 'me',
		}).catch((caught) => caught)) as ApiError;
		expect(error.status).toBe(400);
		expect(error.message).toBe(
			'Fitbit 400: The account is not linked to Google Health. (FAILED_PRECONDITION; ACCOUNT_NOT_LINKED; redirect_uri: https://fitbit.google.com/auth/signup)',
		);
		expect(JSON.stringify(error)).not.toContain(TOKEN);
	});

	it('keeps the data type the call sent in the reason (Y49)', async () => {
		reply({
			status: 400,
			body: {
				error: {
					code: 400,
					message: 'Data type sleep does not support rollUp.',
					status: 'INVALID_ARGUMENT',
				},
			},
		});
		await expect(
			createFitbitOperation('dataPoints.rollUp')(context(), {
				user: 'me',
				dataType: 'sleep',
				windowSize: '3600s',
			}),
		).rejects.toThrow(
			'Fitbit 400: Data type sleep does not support rollUp. (INVALID_ARGUMENT)',
		);
	});

	it('retries a per-minute 429 and hands back a daily-quota 429 at once', async () => {
		const perMinute = {
			error: {
				code: 429,
				message: 'Quota exceeded for quota metric per minute per user.',
				status: 'RESOURCE_EXHAUSTED',
				details: [
					{
						'@type': 'type.googleapis.com/google.rpc.ErrorInfo',
						reason: 'RATE_LIMIT_EXCEEDED',
						domain: 'googleapis.com',
						metadata: { quota_limit: 'ReadRequestsPerMinutePerUser' },
					},
				],
			},
		};
		const sent = reply(
			{ status: 429, body: perMinute, headers: { 'retry-after': '1' } },
			{ body: docs['identity.get'].body },
		);
		const identity = await createFitbitOperation('identity.get')(context(), {
			user: 'me',
		});
		expect(sent).toHaveLength(2);
		expect(identity.healthUserId).toBe('111111256096816351');

		const daily = JSON.parse(
			JSON.stringify(perMinute).replace(
				'ReadRequestsPerMinutePerUser',
				'RequestsPerDayPerProject',
			),
		);
		const once = reply({
			status: 429,
			body: daily,
			headers: { 'retry-after': '1' },
		});
		const error = (await createFitbitOperation('identity.get')(context(), {
			user: 'me',
		}).catch((caught) => caught)) as ApiError;
		expect(once).toHaveLength(1);
		expect(error.status).toBe(429);
		expect(error.message).toContain('RATE_LIMIT_EXCEEDED');
	});
});

describe('inputs', () => {
	it('lists the data types when one is unknown (Y17, Y47)', async () => {
		await expect(
			createFitbitOperation('dataPoints.list')(context(), {
				user: 'me',
				dataType: 'step',
			} as never),
		).rejects.toThrow(
			/dataType: Invalid option: expected one of "active-energy-burned"/,
		);
	});

	it('refuses an unknown key inside a data point (Y36)', async () => {
		await expect(
			createFitbitOperation('dataPoints.create')(context(), {
				user: 'me',
				dataType: 'hydration-log',
				hydrationLog: { amountConsumed: { mililiters: 350 } },
			} as never),
		).rejects.toThrow(
			/hydrationLog\.amountConsumed: unknown field mililiters; this object takes milliliters/,
		);
	});

	it('takes exactly the data field named after dataType (Y36)', async () => {
		const write = (data: Record<string, unknown>) =>
			createFitbitOperation('dataPoints.create')(context(), {
				user: 'me',
				...data,
			} as never);
		await expect(
			write({ dataType: 'steps', nutritionLog: { foodDisplayName: 'Banana' } }),
		).rejects.toThrow(
			'Invalid input for fitbit dataPoints.create: nutritionLog: a steps data point takes only steps',
		);
		await expect(write({ dataType: 'body-fat' })).rejects.toThrow(
			'Invalid input for fitbit dataPoints.create: bodyFat: required for dataType body-fat',
		);
		await expect(write({ dataType: 'total-calories' })).rejects.toThrow(
			"dataType: total-calories data points come from devices and can't be written",
		);
		await expect(
			createFitbitOperation('dataPoints.update')(context(), {
				user: 'me',
				dataType: 'hydration-log',
				dataPointId: '4093039283164890826',
			} as never),
		).rejects.toThrow('hydrationLog: required for dataType hydration-log');
	});

	it('needs 1 to 10,000 names to delete (Y36)', async () => {
		const remove = (names?: string[]) =>
			createFitbitOperation('dataPoints.deleteMany')(context(), {
				user: 'me',
				dataType: 'body-fat',
				...(names ? { names } : {}),
			} as never);
		await expect(remove()).rejects.toThrow(
			/^Invalid input for fitbit dataPoints\.deleteMany: names: /,
		);
		await expect(remove([])).rejects.toThrow(
			/names: Too small: expected array to have >=1 items/,
		);
		const many = Array.from(
			{ length: 10_001 },
			(_, at) => `users/me/dataTypes/body-fat/dataPoints/${at}`,
		);
		await expect(remove(many)).rejects.toThrow(
			/names: Too big: expected array to have <=10000 items/,
		);
	});

	it('never reaches the network for an unqueued call (Y43)', async () => {
		await expect(
			createFitbitOperation('settings.get')(context(), { user: 'me' }),
		).rejects.toThrow(
			'unmocked fetch: https://health.googleapis.com/v4/users/me/settings',
		);
	});
});

describe('plugin', () => {
	it('asks Google for offline access and every Health scope the operations use', () => {
		const plugin = fitbit();
		expect(plugin.oauthConfig?.authParams).toEqual({
			access_type: 'offline',
			prompt: 'consent',
		});
		expect(plugin.oauthConfig?.scopes).toEqual(FITBIT_DEFAULT_SCOPES);
		expect(FITBIT_DEFAULT_SCOPES).toHaveLength(21);
		// Without it Google refuses to read food, water and meals (MISSING_OAUTH_SCOPE).
		expect(FITBIT_DEFAULT_SCOPES).toContain(
			'https://www.googleapis.com/auth/googlehealth.nutrition.readonly',
		);
		expect(
			fitbit({
				scopes: ['https://www.googleapis.com/auth/googlehealth.sleep.readonly'],
			}).oauthConfig?.scopes,
		).toEqual(['https://www.googleapis.com/auth/googlehealth.sleep.readonly']);
	});

	it('uses the key option for the default tenant only (X54)', async () => {
		const keyBuilder = fitbit({ key: 'default-tenant-token' }).keyBuilder as (
			ctx: unknown,
			source: string,
		) => Promise<string>;
		await expect(keyBuilder({ tenantId: 'default' }, 'endpoint')).resolves.toBe(
			'default-tenant-token',
		);
		await expect(
			keyBuilder({ tenantId: 'acme' }, 'endpoint'),
		).rejects.toThrow();
	});

	it("stores the account's healthUserId at sign-in (X48)", async () => {
		const sent = reply({ body: docs['identity.get'].body });
		await expect(
			resolveFitbitTenantLink({ access_token: 'fresh-access-token' } as never),
		).resolves.toEqual({
			linkType: 'health_user_id',
			externalId: '111111256096816351',
		});
		expect(sent[0]?.url).toBe(
			'https://health.googleapis.com/v4/users/me/identity',
		);
		expect(header(sent[0] as Sent, 'Authorization')).toBe(
			'Bearer fresh-access-token',
		);
	});
});

describe('retries (Y61, Y64, Y67, Y72)', () => {
	it('retries a 503 on a GET and never on a write', async () => {
		const sent = reply(
			{
				status: 503,
				body: {
					error: {
						code: 503,
						message: 'The service is currently unavailable.',
						status: 'UNAVAILABLE',
					},
				},
				headers: { 'retry-after': '0' },
			},
			{ body: docs['identity.get'].body },
		);
		await createFitbitOperation('identity.get')(context(), { user: 'me' });
		expect(sent).toHaveLength(2);
		const once = reply({
			status: 503,
			body: {
				error: {
					code: 503,
					message: 'The service is currently unavailable.',
					status: 'UNAVAILABLE',
				},
			},
			headers: { 'retry-after': '0' },
		});
		await expect(
			createFitbitOperation('settings.update')(context(), {
				user: 'me',
				updateMask: 'timeZone',
				timeZone: 'America/New_York',
			}),
		).rejects.toMatchObject({ status: 503 });
		expect(once).toHaveLength(1);
	});

	it('stops once the waits would pass a minute in all', async () => {
		jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
		try {
			const sent = reply(
				{
					status: 429,
					body: {
						error: {
							code: 429,
							message: 'Quota exceeded.',
							status: 'RESOURCE_EXHAUSTED',
						},
					},
					headers: { 'retry-after': '40' },
				},
				{
					status: 429,
					body: {
						error: {
							code: 429,
							message: 'Quota exceeded.',
							status: 'RESOURCE_EXHAUSTED',
						},
					},
					headers: { 'retry-after': '40' },
				},
			);
			const call = createFitbitOperation('identity.get')(context(), {
				user: 'me',
			}).catch((caught: unknown) => caught);
			await jest.advanceTimersByTimeAsync(40_000);
			const error = (await call) as { status: number; retryAfter?: number };
			expect(sent).toHaveLength(2);
			expect(error.status).toBe(429);
			expect(error.retryAfter).toBe(40_000);
		} finally {
			jest.useRealTimers();
		}
	});

	it('reads a Unix-time Retry-After as a time, not seconds', () => {
		jest.spyOn(Date, 'now').mockReturnValue(1_796_875_000_000);
		expect(retryAfterHeaderMs('1796875030')).toBe(30_000);
		expect(retryAfterHeaderMs('30')).toBe(30_000);
	});
});

describe('errors keep the reason (Y49, Y78, Y91)', () => {
	function badRequest(message: string) {
		return {
			status: 400,
			body: { error: { code: 400, message, status: 'INVALID_ARGUMENT' } },
		};
	}

	it('keeps small numbers, `me` and the updateMask field name in the reason', async () => {
		reply(
			badRequest(
				'Range must span at least 1 full day and at most 30 days. range.end: must be at least 1 day after range.start',
			),
		);
		const rollUp = (await createFitbitOperation('dataPoints.dailyRollUp')(
			context(),
			{
				user: 'me',
				dataType: 'steps',
				range: {
					start: { date: { year: 2026, month: 7, day: 30 } },
					end: { date: { year: 2026, month: 7, day: 30 } },
				},
				windowSizeDays: 1,
			},
		).catch((caught) => caught)) as ApiError;
		expect(rollUp.message).toBe(
			'Fitbit 400: Range must span at least 1 full day and at most 30 days. range.end: must be at least 1 day after range.start (INVALID_ARGUMENT)',
		);

		reply(
			badRequest(
				'userConfiguredWalkingStrideLengthMm must be between 1 and 3000 for user me.',
			),
		);
		const profile = (await createFitbitOperation('profile.update')(context(), {
			user: 'me',
			updateMask: 'userConfiguredWalkingStrideLengthMm',
			userConfiguredWalkingStrideLengthMm: 4000,
		}).catch((caught) => caught)) as ApiError;
		expect(profile.message).toBe(
			'Fitbit 400: userConfiguredWalkingStrideLengthMm must be between 1 and 3000 for user me. (INVALID_ARGUMENT)',
		);
	});

	it('still scrubs the free text and ids the call sent', async () => {
		reply(
			badRequest(
				'Food Banana split with oat milk is not in the catalog for data point 4093039283164890826.',
			),
		);
		const error = (await createFitbitOperation('dataPoints.update')(context(), {
			user: 'me',
			dataType: 'nutrition-log',
			dataPointId: '4093039283164890826',
			nutritionLog: { foodDisplayName: 'Banana split with oat milk' },
		} as never).catch((caught) => caught)) as ApiError;
		expect(error.message).toBe(
			'Fitbit 400: Food [REDACTED] is not in the catalog for data point [REDACTED]. (INVALID_ARGUMENT)',
		);
	});

	it('survives empty strings in the call (Y91)', async () => {
		reply(badRequest('Food display name must not be empty.'));
		const error = (await createFitbitOperation('dataPoints.create')(context(), {
			user: 'me',
			dataType: 'nutrition-log',
			name: '',
			nutritionLog: { foodDisplayName: '' },
		} as never).catch((caught) => caught)) as ApiError;
		expect(error.message).toBe(
			'Fitbit 400: Food display name must not be empty. (INVALID_ARGUMENT)',
		);
	});
});

describe('landed writes (Y90)', () => {
	it('reports a 2xx create whose body is not the documented Operation as done', async () => {
		reply({ body: ['queued'] });
		const result = await createFitbitOperation('dataPoints.create')(context(), {
			user: 'me',
			dataType: 'body-fat',
			bodyFat: { percentage: 21.5 },
		} as never);
		expect(result).toMatchObject({ status: 200, body: ['queued'] });
		expect(
			(result as { schemaMismatch?: string }).schemaMismatch,
		).toBeDefined();
	});

	it('reports a 2xx delete with no body as done', async () => {
		reply({ status: 200 });
		const result = await createFitbitOperation('dataPoints.deleteMany')(
			context(),
			{
				user: 'me',
				dataType: 'body-fat',
				names: ['users/me/dataTypes/body-fat/dataPoints/1234567890'],
			},
		);
		expect(result).toEqual({ success: true, status: 200 });
	});
});

describe('identity lookup at sign-in (Y104)', () => {
	it('retries once after a 429, and fails loudly when it still fails', async () => {
		jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
		try {
			const sent = reply(
				{
					status: 429,
					body: {
						error: {
							code: 429,
							message: 'Too many requests',
							status: 'RESOURCE_EXHAUSTED',
						},
					},
				},
				{ body: { healthUserId: '111111256096816351' } },
			);
			const link = resolveFitbitTenantLink({
				access_token: 'fresh-token',
			} as never);
			await jest.advanceTimersByTimeAsync(1_000);
			await expect(link).resolves.toEqual({
				linkType: 'health_user_id',
				externalId: '111111256096816351',
			});
			expect(sent).toHaveLength(2);
			reply({ status: 503, body: {} }, { status: 503, body: {} });
			const failed = resolveFitbitTenantLink({
				access_token: 'fresh-token',
			} as never).catch((caught) => caught);
			await jest.advanceTimersByTimeAsync(1_000);
			expect(((await failed) as Error).message).toContain(
				'Google Health identity lookup failed (HTTP 503)',
			);
		} finally {
			jest.useRealTimers();
		}
	});
});

describe('CodeRabbit follow-ups (review of 091173719 and ba061291b)', () => {
	it('scrubs a health reading and a record time the call sent, keeping the rest of the reason', async () => {
		reply({
			status: 400,
			body: {
				error: {
					code: 400,
					message:
						'Value 412 at 2026-06-16T12:00:00Z is outside the allowed range of 1 to 600.',
					status: 'INVALID_ARGUMENT',
				},
			},
		});
		const error = (await createFitbitOperation('dataPoints.create')(context(), {
			user: 'me',
			dataType: 'blood-glucose',
			bloodGlucose: {
				bloodGlucoseMilligramsPerDeciliter: 412,
				sampleTime: { physicalTime: '2026-06-16T12:00:00Z' },
			},
		} as never).catch((caught) => caught)) as ApiError;
		expect(error.message).toBe(
			'Fitbit 400: Value [REDACTED] at [REDACTED] is outside the allowed range of 1 to 600. (INVALID_ARGUMENT)',
		);
	});

	it('fails a read whose 2xx body broke off instead of answering no data', async () => {
		jest.mocked(globalThis.fetch).mockImplementationOnce(
			async () =>
				new Response(
					new ReadableStream({
						start(controller) {
							controller.error(new Error('socket hang up'));
						},
					}),
					{ status: 200, headers: { 'content-type': 'application/json' } },
				),
		);
		await expect(
			createFitbitOperation('identity.get')(context(), { user: 'me' }),
		).rejects.toThrow(
			'Fitbit identity.get answered 200, but its body could not be read; call it again',
		);
	});

	it('scrubs a key quoted back cut at a line break by fetch', async () => {
		jest.mocked(globalThis.fetch).mockImplementationOnce(async () => {
			throw new TypeError(
				'Headers.append: "Bearer dis-posable" is an invalid header value.',
			);
		});
		const ctx = Object.assign(context(), { key: 'dis-posable\n' });
		const error = (await createFitbitOperation('identity.get')(ctx, {
			user: 'me',
		}).catch((caught) => caught)) as Error;
		expect(error.message).toBe(
			'Fitbit identity.get could not be sent: Headers.append: "Bearer [REDACTED]" is an invalid header value.',
		);
	});
});
