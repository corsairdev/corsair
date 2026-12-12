import { createCorsair } from 'corsair/core';
import { blockrun } from './index';

const KEY = 'mock-blockrun-account';
function api(key = KEY) {
	return createCorsair({
		plugins: [blockrun({ key, permissions: { mode: 'open' } })],
	}).blockrun.api;
}

afterEach(() => jest.restoreAllMocks());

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
	await expect(api().chat.create(input)).resolves.toMatchObject({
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
	const client = api();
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
	const client = api();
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
	await expect(api('42').billing.getCredits({})).rejects.toThrow(
		'answered without a valid JSON body',
	);
	await expect(api('42').billing.getCredits({})).resolves.toMatchObject({
		remaining_usd: 42,
		blocked: false,
	});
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
		api().chat.create({
			model: 'openai/gpt-5.5',
			messages: [{ role: 'user', content: secretText }],
		}),
	).rejects.toMatchObject({
		body: { code: 'BALANCE_EXHAUSTED' },
		message: 'BlockRun HTTP 402: The account has run out of prepaid credit',
	});
	expect(wire).toHaveBeenCalledTimes(1);
});
