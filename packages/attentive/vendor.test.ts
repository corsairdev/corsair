// Literal wire tests for Attentive (rule 1, Y13): method, URL, headers and
// body written out by hand from docs.attentive.com, answers and error bodies
// from the specs' examples and error schemas (ErrorDto, v2 ErrorDto).
import type { ApiError } from 'corsair/http';
import { createAttentiveOperation } from './endpoints';
import { attentiveEndpointMeta } from './endpoints/catalog';
import type { AttentiveContext } from './index';
import { attentive } from './index';

const KEY = 'mock-attentive-api-key';

function context(): AttentiveContext {
	return {
		key: KEY,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as AttentiveContext;
}

type Sent = { url: string; init: RequestInit };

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

const header = (sent: Sent | undefined, name: string) =>
	(sent?.init.headers as Record<string, string> | undefined)?.[name];

describe('wire', () => {
	it('subscribes a person on /v1 with the key as Bearer and the literal body', async () => {
		const sent = reply({ status: 202 });
		await createAttentiveOperation('subscriptions.subscribe')(context(), {
			user: { phone: '+13115552368' },
			signUpSourceId: '123456',
		} as never);
		expect(sent[0]?.url).toBe(
			'https://api.attentivemobile.com/v1/subscriptions',
		);
		expect(sent[0]?.init.method).toBe('POST');
		expect(header(sent[0], 'Authorization')).toBe(`Bearer ${KEY}`);
		expect(JSON.parse(String(sent[0]?.init.body))).toEqual({
			user: { phone: '+13115552368' },
			signUpSourceId: '123456',
		});
	});

	it('lists v2 segments on the /v2 path', async () => {
		const sent = reply({ body: { segments: [] } });
		await createAttentiveOperation('segments.list')(context(), {} as never);
		expect(sent[0]?.url).toBe('https://api.attentivemobile.com/v2/segments');
		expect(sent[0]?.init.method).toBe('GET');
	});

	it('never replays a subscribe on a 503, and retries a read', async () => {
		const once = reply({
			status: 503,
			body: { message: 'Service unavailable' },
			headers: { 'retry-after': '0' },
		});
		await expect(
			createAttentiveOperation('subscriptions.subscribe')(context(), {
				user: { phone: '+13115552368' },
				signUpSourceId: '123456',
			} as never),
		).rejects.toMatchObject({ status: 503 });
		expect(once).toHaveLength(1);
		const twice = reply(
			{
				status: 503,
				body: { message: 'Service unavailable' },
				headers: { 'retry-after': '0' },
			},
			{ body: { id: 'company' } },
		);
		await createAttentiveOperation('me.get')(context(), {});
		expect(twice).toHaveLength(2);
	});
});

describe('errors (Y10, Y49, Y51, Y91, Y105)', () => {
	it("keeps Attentive's message and error id, scrubbing the email the call sent", async () => {
		reply({
			status: 400,
			body: {
				error: {
					id: 482193,
					message: 'User jane.doe@example.com has no subscription to remove',
				},
			},
		});
		const error = (await createAttentiveOperation('subscriptions.unsubscribe')(
			context(),
			{
				user: { email: 'jane.doe@example.com' },
			} as never,
		).catch((caught) => caught)) as ApiError;
		expect(error.message).toBe(
			'Attentive 400: User [email] has no subscription to remove (error 482193)',
		);
		expect(JSON.stringify(error)).not.toContain(KEY);
	});

	it('reads the v2 error body and survives an empty string', async () => {
		reply({
			status: 400,
			body: { message: 'at least one identifier is required', errorId: 7 },
		});
		const error = (await createAttentiveOperation('identity.addIdentifiers')(
			context(),
			{
				email: 'jane.doe@example.com',
				clientUserId: '',
			} as never,
		).catch((caught) => caught)) as ApiError;
		expect(error.message).toBe(
			'Attentive 400: at least one identifier is required (error 7)',
		);
	});

	it('answers an empty 2xx read as no data, and an empty 2xx write as done', async () => {
		reply({ status: 200 }, { status: 202 });
		await expect(
			createAttentiveOperation('segments.list')(context(), {} as never),
		).resolves.toEqual({ noData: true, status: 200 });
		await expect(
			createAttentiveOperation('segments.create')(context(), {
				name: 'VIP',
			} as never),
		).resolves.toEqual({ success: true, status: 202 });
	});

	it('refuses an unknown key before any request (Y36)', async () => {
		await expect(
			createAttentiveOperation('segments.create')(context(), {
				name: 'VIP',
				nmae: 'x',
			} as never),
		).rejects.toThrow(/unknown field nmae; this operation takes /);
	});
});

describe('plugin', () => {
	it('rates subscribing, journeys-triggering events, opt-outs, deletes and webhooks destructive', () => {
		for (const id of [
			'subscriptions.subscribe',
			'subscriptions.unsubscribe',
			'events.custom',
			'events.purchase',
			'privacy.createDeleteRequest',
			'webhooks.create',
			'segments.clear',
		]) {
			expect(
				attentiveEndpointMeta[id as keyof typeof attentiveEndpointMeta]
					.riskLevel,
			).toBe('destructive');
		}
		expect(attentiveEndpointMeta['privacy.createDeleteRequest']).toMatchObject({
			irreversible: true,
		});
		expect(attentiveEndpointMeta['segments.list'].riskLevel).toBe('read');
	});

	it('uses the key option for the default tenant only (X54)', async () => {
		const keyBuilder = attentive({ key: 'default-key' }).keyBuilder as (
			ctx: unknown,
			source: string,
		) => Promise<string>;
		await expect(keyBuilder({ tenantId: 'default' }, 'endpoint')).resolves.toBe(
			'default-key',
		);
		await expect(
			keyBuilder(
				{ tenantId: 'acme', keys: { get_api_key: async () => null } },
				'endpoint',
			),
		).rejects.toThrow();
	});
});
