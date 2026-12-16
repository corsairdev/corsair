import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { blockrun } from './index';

const KEY = 'mock-blockrun-account';
const cleanups: Array<() => void> = [];
async function api(key = KEY) {
	const { db, cleanup } = createTestDatabase();
	cleanups.push(cleanup);
	await createIntegrationAndAccount(db, 'blockrun');
	const { blockrun: account } = createCorsair({
		plugins: [blockrun({ permissions: { mode: 'open' } })],
		database: db,
		kek: Buffer.alloc(32, 77).toString('base64'),
	});
	await account.keys.issue_new_dek();
	await account.keys.set_api_key(key);
	return account.api;
}

afterEach(() => {
	jest.restoreAllMocks();
	for (const cleanup of cleanups.splice(0)) cleanup();
});

it('uses the enterprise host, Bearer authorization, and JSON for a completion', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'chat_demo',
			choices: [
				{
					message: {
						role: 'assistant',
						content: 'Rain forms from condensed water vapor.',
					},
				},
			],
		}),
	);
	const input = {
		model: 'openai/gpt-5.5',
		messages: [{ role: 'user' as const, content: 'How does rain form?' }],
		max_tokens: 80,
	};
	await expect((await api()).chat.create(input)).resolves.toMatchObject({
		id: 'chat_demo',
		choices: [{ message: { role: 'assistant' } }],
	});
	const [url, init] = wire.mock.calls[0] ?? [];
	const headers = new Headers(init?.headers);
	expect([
		url,
		init?.method,
		headers.get('authorization'),
		headers.get('content-type'),
	]).toEqual([
		'https://api.blockrun.ai/v1/chat/completions',
		'POST',
		`Bearer ${KEY}`,
		'application/json',
	]);
	expect(JSON.parse(String(init?.body))).toEqual(input);
});

it('prefers the stored account key to the default option', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'blockrun', 'default');
		const corsair = createCorsair({
			plugins: [blockrun({ key: KEY, permissions: { mode: 'open' } })],
			database: db.db,
			kek: Buffer.alloc(32, 77).toString('base64'),
		});
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ data: [] }));
		await corsair.blockrun.keys.issue_new_dek();
		await corsair.blockrun.keys.set_api_key('stored-key');
		await corsair.blockrun.api.models.list({});
		expect(
			new Headers(wire.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe('Bearer stored-key');
	} finally {
		db.cleanup();
	}
});

it('uses the opaque job ID for a video status read after a queued response', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id: 'demo_vid', status: 'queued' }, { status: 202 }),
		)
		.mockResolvedValueOnce(
			Response.json({
				id: 'demo_vid',
				status: 'completed',
				data: [{ url: 'https://example.org/video.mp4' }],
			}),
		);
	const client = await api();
	const accepted = await client.videos.generate({
		prompt: 'Clouds moving over a harbor',
		duration_seconds: 5,
	});
	expect(accepted.status).toBe('queued');
	if (!accepted.id) throw new Error('Expected queued job ID');
	await expect(
		client.videos.getJob({ id: accepted.id }),
	).resolves.toMatchObject({ status: 'completed' });
	expect(wire.mock.calls.map(([url]) => url)).toEqual([
		'https://api.blockrun.ai/v1/videos/generations',
		'https://api.blockrun.ai/v1/videos/generations/demo_vid',
	]);
});

it('queries the ledger with an opaque cursor, then returns CSV as a file', async () => {
	const csv = 'request_id,cost_usd\r\ndemo,0.0041\r\n';
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [], next_cursor: 'value+/=' }))
		.mockResolvedValueOnce(Response.json({ data: [], next_cursor: null }))
		.mockResolvedValueOnce(
			new Response(csv, {
				headers: { 'Content-Type': 'text/csv; charset=utf-8' },
			}),
		);
	const client = await api();
	const page = await client.billing.listUsage({ window: '24h', limit: 25 });
	await expect(
		client.billing.listUsage({
			window: '24h',
			limit: 25,
			cursor: page.next_cursor ?? undefined,
		}),
	).resolves.toMatchObject({ next_cursor: null });
	await expect(
		client.billing.exportUsage({ window: '30d' }),
	).resolves.toMatchObject({
		filename: 'blockrun-usage.csv',
		text: csv,
	});
	expect(wire.mock.calls.map(([url]) => url)).toEqual([
		'https://api.blockrun.ai/v1/usage?window=24h&limit=25',
		'https://api.blockrun.ai/v1/usage?window=24h&limit=25&cursor=value%2B%2F%3D',
		'https://api.blockrun.ai/v1/usage.csv?window=30d',
	]);
});

it('rejects an empty credit response and preserves a numeric balance equal to a short key', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(
			Response.json({ remaining_usd: 42, blocked: false }),
		);
	await expect((await api('42')).billing.getCredits({})).rejects.toThrow(
		'answered without a valid JSON body',
	);
	await expect((await api('42')).billing.getCredits({})).resolves.toMatchObject(
		{
			remaining_usd: 42,
			blocked: false,
		},
	);
});

it('reports a known billing refusal without an echoed private prompt or key', async () => {
	const secretText = 'example private prompt';
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 'BALANCE_EXHAUSTED',
					message: `Refused ${secretText} for ${KEY}`,
				},
			},
			{ status: 402 },
		),
	);
	await expect(
		(await api()).chat.create({
			model: 'openai/gpt-5.5',
			messages: [{ role: 'user', content: secretText }],
		}),
	).rejects.toMatchObject({
		body: { code: 'BALANCE_EXHAUSTED' },
		message: 'BlockRun HTTP 402: The account has run out of prepaid credit',
	});
	expect(wire).toHaveBeenCalledTimes(1);
});

it('returns the documented voice catalog under data', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ data: [{ voice_id: 'voice_fixture', alias: 'sarah' }] }),
		)
		.mockResolvedValueOnce(Response.json({ data: [] }));
	await expect((await api()).audio.listVoices({})).resolves.toMatchObject({
		data: [{ voice_id: 'voice_fixture', alias: 'sarah' }],
	});
	await expect((await api()).audio.listVoices({})).resolves.toMatchObject({
		data: [],
	});
});

it('uses a ten-minute timeout for Flex and keeps the standard timeout', async () => {
	const timeout = jest.spyOn(AbortSignal, 'timeout');
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ id: 'completion_demo' }));
	const request = {
		model: 'openai/gpt-5.5',
		messages: [{ role: 'user' as const, content: 'Describe rain.' }],
	};
	await (await api()).chat.create(request);
	expect(timeout).toHaveBeenLastCalledWith(300_000);
	await (await api()).chat.create({ ...request, service_tier: 'flex' });
	expect(timeout).toHaveBeenLastCalledWith(600_000);
	await (await api()).responses.create({
		model: 'openai/gpt-5.5',
		input: 'Describe rain.',
		service_tier: 'flex',
	});
	expect(timeout).toHaveBeenLastCalledWith(600_000);
});

it('rejects multiline credentials before header construction', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await expect(
		(await api('mock-prefix\nmock-suffix')).billing.getCredits({}),
	).rejects.toThrow(
		'BlockRun API key contains characters invalid in an Authorization header',
	);
	expect(wire).not.toHaveBeenCalled();
});

it('keeps 429 and server retry waits within the same budget', async () => {
	jest.useFakeTimers();
	try {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(null, { status: 429, headers: { 'Retry-After': '60' } }),
			)
			.mockResolvedValueOnce(new Response(null, { status: 503 }));
		const ended = expect(
			(await api()).billing.getCredits({}),
		).rejects.toMatchObject({
			status: 503,
		});
		await jest.advanceTimersByTimeAsync(60_000);
		await ended;
		expect(wire).toHaveBeenCalledTimes(2);
	} finally {
		jest.useRealTimers();
	}
});

it('honors a server retry delay and refuses waits above the remaining budget', async () => {
	jest.useFakeTimers();
	try {
		const unavailable = (seconds: string) =>
			new Response(null, { status: 503, headers: { 'Retry-After': seconds } });
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(unavailable('12'))
			.mockResolvedValueOnce(unavailable('49'));
		const ended = expect(
			(await api()).billing.getCredits({}),
		).rejects.toMatchObject({
			status: 503,
			retryAfter: 49_000,
		});
		await jest.advanceTimersByTimeAsync(11_999);
		expect(wire).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(1);
		await ended;
		expect(wire).toHaveBeenCalledTimes(2);
	} finally {
		jest.useRealTimers();
	}
});
