// Literal wire tests for the WHOOP API v2 (rule 1, Y13): URLs and paging from
// the OpenAPI spec, answers from its property examples, the 401 body from a
// no-key probe (12-10), rate-limit headers from developer.whoop.com.
import type { ApiError } from 'corsair/http';
import { retryAfterHeaderMs } from './client';
import { createWhoopOperation } from './endpoints';
import { whoopEndpointMeta } from './endpoints/catalog';
import type { WhoopContext } from './index';
import { resolveWhoopTenantLink, WHOOP_SCOPES, whoop } from './index';

const TOKEN = 'mock-whoop-access-token';

function context(): WhoopContext {
	return {
		key: TOKEN,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as WhoopContext;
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

const CYCLE = {
	id: 93845,
	user_id: 10129,
	created_at: '2022-04-24T11:25:44.774Z',
	updated_at: '2022-04-24T14:25:44.774Z',
	start: '2022-04-24T02:25:44.774Z',
	end: '2022-04-24T10:25:44.774Z',
	timezone_offset: '-05:00',
	score_state: 'SCORED',
	score: {
		strain: 5.2951527,
		kilojoule: 8288.297,
		average_heart_rate: 68,
		max_heart_rate: 141,
	},
};

describe('wire', () => {
	it('lists cycles with the Bearer token, the paging fields and next_token', async () => {
		const sent = reply({
			body: { records: [CYCLE], next_token: 'MTIzOjEyMzEyMw' },
		});
		const result = await createWhoopOperation('cycles.list')(context(), {
			limit: 10,
			start: '2022-04-24T11:25:44.774Z',
			nextToken: 'MTIzOjEyMzEyMw',
		});
		expect(sent[0]?.init.method).toBe('GET');
		expect(sent[0]?.url).toBe(
			'https://api.prod.whoop.com/developer/v2/cycle?limit=10&start=2022-04-24T11%3A25%3A44.774Z&nextToken=MTIzOjEyMzEyMw',
		);
		expect(header(sent[0], 'Authorization')).toBe(`Bearer ${TOKEN}`);
		expect(result.records?.[0]?.score?.strain).toBe(5.2951527);
		expect(result.next_token).toBe('MTIzOjEyMzEyMw');
	});

	it('reads one sleep and the recovery of a cycle', async () => {
		const sent = reply(
			{
				body: {
					id: 'ecfc6a15-4661-442f-a9a4-f160dd7afae8',
					cycle_id: 93845,
					user_id: 10129,
					nap: false,
				},
			},
			{
				body: {
					cycle_id: 93845,
					sleep_id: '123e4567-e89b-12d3-a456-426614174000',
					user_id: 10129,
					score_state: 'SCORED',
				},
			},
		);
		await createWhoopOperation('sleeps.get')(context(), {
			sleepId: 'ecfc6a15-4661-442f-a9a4-f160dd7afae8',
		});
		await createWhoopOperation('recoveries.getForCycle')(context(), {
			cycleId: 93845,
		});
		expect(sent.map((call) => call.url)).toEqual([
			'https://api.prod.whoop.com/developer/v2/activity/sleep/ecfc6a15-4661-442f-a9a4-f160dd7afae8',
			'https://api.prod.whoop.com/developer/v2/cycle/93845/recovery',
		]);
	});

	it('revokes access with DELETE /v2/user/access and answers { success: true } for the 204', async () => {
		const sent = reply({ status: 204 });
		await expect(
			createWhoopOperation('access.revoke')(context(), {}),
		).resolves.toEqual({
			success: true,
		});
		expect(sent[0]?.init.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(
			'https://api.prod.whoop.com/developer/v2/user/access',
		);
		expect(whoopEndpointMeta['access.revoke']).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
	});
});

describe('errors and limits', () => {
	it("keeps WHOOP's 401 text from the probe", async () => {
		reply({ status: 401, text: 'Authorization was not valid' });
		const error = (await createWhoopOperation('profile.get')(
			context(),
			{},
		).catch((caught) => caught)) as ApiError;
		expect(error.status).toBe(401);
		expect(error.message).toBe('WHOOP 401: Authorization was not valid');
		expect(JSON.stringify(error)).not.toContain(TOKEN);
	});

	it('retries a 429 when the minute window resets and hands back the daily one at once', async () => {
		const sent = reply(
			{
				status: 429,
				headers: {
					'X-RateLimit-Limit': '100, 100;window=60, 10000;window=86400',
					'X-RateLimit-Remaining': '0',
					'X-RateLimit-Reset': '1',
				},
			},
			{
				body: {
					user_id: 10129,
					email: 'jsmith123@whoop.com',
					first_name: 'John',
					last_name: 'Smith',
				},
			},
		);
		await createWhoopOperation('profile.get')(context(), {});
		expect(sent).toHaveLength(2);

		const once = reply({
			status: 429,
			headers: {
				'X-RateLimit-Limit': '10000, 100;window=60, 10000;window=86400',
				'X-RateLimit-Remaining': '0',
				'X-RateLimit-Reset': '3600',
			},
		});
		const error = (await createWhoopOperation('profile.get')(
			context(),
			{},
		).catch((caught) => caught)) as ApiError;
		expect(once).toHaveLength(1);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(3_600_000);
	});

	it('retries a 503 on a read, never on the revoke', async () => {
		const sent = reply({ status: 503 }, { body: { records: [] } });
		await createWhoopOperation('workouts.list')(context(), {});
		expect(sent).toHaveLength(2);
		const once = reply({ status: 503 });
		await expect(
			createWhoopOperation('access.revoke')(context(), {}),
		).rejects.toMatchObject({
			status: 503,
		});
		expect(once).toHaveLength(1);
		jest.spyOn(Date, 'now').mockReturnValue(1_796_875_000_000);
		expect(retryAfterHeaderMs('1796875030')).toBe(30_000);
	});

	it('says which field is wrong (Y47) and never reaches the network unqueued (Y43)', async () => {
		await expect(
			createWhoopOperation('cycles.list')(context(), { limit: 50 }),
		).rejects.toThrow(/limit: Too big: expected number to be <=25/);
		await expect(
			createWhoopOperation('profile.get')(context(), {}),
		).rejects.toThrow(
			'unmocked fetch: https://api.prod.whoop.com/developer/v2/user/profile/basic',
		);
	});
});

describe('plugin', () => {
	it('asks for the read scopes and offline, with the client secret in the body', () => {
		const plugin = whoop();
		expect(plugin.oauthConfig?.scopes).toEqual([...WHOOP_SCOPES]);
		expect(WHOOP_SCOPES).toContain('offline');
		expect(plugin.oauthConfig?.tokenAuthMethod).toBe('body');
	});

	it('uses the key option for the default tenant only (X54)', async () => {
		const keyBuilder = whoop({ key: 'default-tenant-token' }).keyBuilder as (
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

	it('retries the sign-in lookup once after a 429 and fails loudly after a second failure (Y104)', async () => {
		const sent = reply(
			{
				status: 429,
				text: 'Too Many Requests',
				headers: { 'x-ratelimit-reset': '0' },
			},
			{ body: { user_id: 10129 } },
		);
		await expect(
			resolveWhoopTenantLink({ access_token: 'fresh-access-token' } as never),
		).resolves.toEqual({ linkType: 'whoop_user_id', externalId: '10129' });
		expect(sent).toHaveLength(2);
		reply(
			{
				status: 503,
				text: 'unavailable',
				headers: { 'x-ratelimit-reset': '0' },
			},
			{
				status: 503,
				text: 'unavailable',
				headers: { 'x-ratelimit-reset': '0' },
			},
		);
		await expect(
			resolveWhoopTenantLink({ access_token: 'fresh-access-token' } as never),
		).rejects.toThrow('WHOOP profile lookup failed (HTTP 503)');
	});

	it("stores the member's WHOOP user_id at sign-in (X48)", async () => {
		const sent = reply({
			body: { user_id: 10129, email: 'jsmith123@whoop.com' },
		});
		await expect(
			resolveWhoopTenantLink({ access_token: 'fresh-access-token' } as never),
		).resolves.toEqual({ linkType: 'whoop_user_id', externalId: '10129' });
		expect(sent[0]?.url).toBe(
			'https://api.prod.whoop.com/developer/v2/user/profile/basic',
		);
	});
});

describe('echo scrub (Y49, Y79, Y91)', () => {
	it('returns with the vendor message whole when the call sent an empty string', async () => {
		reply({ status: 400, text: 'Invalid nextToken value' });
		const error = (await createWhoopOperation('cycles.list')(context(), {
			nextToken: '',
		}).catch((caught) => caught)) as ApiError;
		expect(error.message).toBe('WHOOP 400: Invalid nextToken value');
	});

	it('scrubs a sent token-like value and keeps the rest of the message whole', async () => {
		reply({
			status: 400,
			text: 'nextToken MTIzOjEyMzEyMw is not valid for this end of the list',
		});
		const error = (await createWhoopOperation('cycles.list')(context(), {
			nextToken: 'MTIzOjEyMzEyMw',
			end: '2022-04-24T11:25:44.774Z',
		}).catch((caught) => caught)) as ApiError;
		expect(error.message).toBe(
			'WHOOP 400: nextToken [REDACTED] is not valid for this end of the list',
		);
	});
});

describe('review 6', () => {
	it('refreshes once and replays the revoke after a 401 (Y94)', async () => {
		const sent = reply(
			{ status: 401, text: 'Authorization was not valid' },
			{ status: 204 },
		);
		const refresh = jest.fn().mockResolvedValue('refreshed-access-token');
		const ctx = Object.assign(context(), { _refreshAuth: refresh });
		await expect(
			createWhoopOperation('access.revoke')(ctx, {}),
		).resolves.toEqual({ success: true });
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(sent).toHaveLength(2);
		expect(
			(sent[1]?.init.headers as Record<string, string>).Authorization,
		).toBe('Bearer refreshed-access-token');
	});

	it('keeps v2 UUIDs and ISO times, and points v1 ids at activityIds.getV2 (Y103)', async () => {
		await expect(
			createWhoopOperation('sleeps.get')(context(), { sleepId: '1234' }),
		).rejects.toThrow(
			'sleepId: Invalid UUID: WHOOP v2 ids are UUIDs; look up a v1 integer id with activityIds.getV2',
		);
		await expect(
			createWhoopOperation('cycles.list')(context(), { start: 'yesterday' }),
		).rejects.toThrow(/start: Invalid date-time/);
	});
});
