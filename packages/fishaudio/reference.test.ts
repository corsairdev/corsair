import { createHmac } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import type { FishaudioContext } from './index';
import { fishaudio } from './index';
import { fishaudioWebhooksNested, matchFishaudioTenant } from './webhooks';

function connect() {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	return {
		fetchMock,
		api: createCorsair({
			plugins: [fishaudio({ key: 'mock-fishaudio-api-key' })],
		}).fishaudio.api,
	};
}
afterEach(() => jest.restoreAllMocks());

it('sends the Fish Audio TTS request and retains the generated file', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		new Response(new Uint8Array([0x49, 0x44, 0x33, 4]), {
			headers: { 'Content-Type': 'audio/mpeg' },
		}),
	);
	await expect(
		api.speech.synthesize({ text: 'Welcome to Fish Audio.', format: 'mp3' }),
	).resolves.toBeDefined();
	const [url, request] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://api.fish.audio/v1/tts');
	expect(request?.method).toBe('POST');
	expect(new Headers(request?.headers).get('authorization')).toBe(
		'Bearer mock-fishaudio-api-key',
	);
	expect(JSON.parse(String(request?.body))).toEqual({
		text: 'Welcome to Fish Audio.',
		format: 'mp3',
	});
});

it('retains the Fish Audio quota error message', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{ status: 402, message: 'Insufficient API credit' },
			{ status: 402 },
		),
	);
	await expect(
		api.speech.synthesize({ text: 'Welcome to Fish Audio.' }),
	).rejects.toMatchObject({
		status: 402,
		message: 'Fishaudio 402: Insufficient API credit',
	});
});

it('uses the documented voice deletion method', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(Response.json({}));
	await api.voices.delete({ id: 'a1b2c3d4e5f60718293a4b5c6d7e8f90' });
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://api.fish.audio/model/a1b2c3d4e5f60718293a4b5c6d7e8f90',
	);
	expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('DELETE');
});

it('checks Fish Audio webhook HMAC and the Hub path without a key', async () => {
	const event = {
		event: 'call.ended' as const,
		event_id: 'evt_5f3e9c6d',
		session: {
			agent_id: 'a1b2c3d4e5f60718293a4b5c6d7e8f90',
			session_id: 'sess_5f3e9c6d',
		},
		ended_reason: 'user_hangup',
	};
	const rawBody = JSON.stringify(event);
	const secret = 'mock-fish-webhook-secret';
	const timestamp = Math.floor(Date.now() / 1000);
	const signature = createHmac('sha256', secret)
		.update(`${timestamp}.${rawBody}`)
		.digest('hex');
	const headers = {
		'X-Fish-Webhook-Signature': `t=${timestamp},v1=${signature}`,
	};
	const handler = fishaudioWebhooksNested.calls.ended.handler;
	const oldSignature = createHmac('sha256', 'rotated-mock-secret')
		.update(`${timestamp}.${rawBody}`)
		.digest('hex');
	const rotatingHeaders = {
		'X-Fish-Webhook-Signature': `t=${timestamp},v1=${oldSignature},v1=${signature}`,
	};
	await expect(
		handler({ key: secret } as FishaudioContext, {
			payload: event,
			rawBody,
			headers: rotatingHeaders,
		}),
	).resolves.toMatchObject({ statusCode: 200, data: event });
	await expect(
		handler({ key: secret } as FishaudioContext, {
			payload: event,
			rawBody,
			headers,
		}),
	).resolves.toMatchObject({ statusCode: 200, data: event });
	await expect(
		handler({ key: secret } as FishaudioContext, {
			payload: event,
			rawBody: rawBody + ' ',
			headers,
		}),
	).resolves.toMatchObject({ statusCode: 401 });
	await expect(
		handler({} as FishaudioContext, {
			payload: event,
			headers: {},
			hubVerified: true,
		}),
	).resolves.toMatchObject({ statusCode: 200, data: event });
	expect(matchFishaudioTenant({ headers, body: event })).toEqual({
		linkType: 'fish_agent_id',
		externalId: event.session.agent_id,
	});
});

it('requests the next voice page when has_more is true', async () => {
	const { api, fetchMock } = connect();
	const first = {
		total: 2,
		items: [
			{ _id: 'a1b2c3d4e5f60718293a4b5c6d7e8f90', title: 'Support voice' },
		],
		has_more: true,
	};
	fetchMock
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(
			Response.json({ total: 2, items: [], has_more: false }),
		);
	await expect(
		api.voices.list({ page_number: 1, page_size: 1 }),
	).resolves.toEqual(first);
	await expect(
		api.voices.list({ page_number: 2, page_size: 1 }),
	).resolves.toMatchObject({ has_more: false });
	expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
		'https://api.fish.audio/model?page_size=1&page_number=1',
		'https://api.fish.audio/model?page_size=1&page_number=2',
	]);
});

it('sends a nullable knowledge source upload as a multipart file', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(Response.json({}));
	await api.knowledgeSources.update({
		source_id: 'a1b2c3d4e5f60718293a4b5c6d7e8f90',
		source: {
			base64: Buffer.from('Support hours are 9 to 5.').toString('base64'),
			filename: 'support-hours.txt',
			contentType: 'text/plain',
		},
	});
	const [url, request] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://api.fish.audio/v1/agent/knowledge-sources/a1b2c3d4e5f60718293a4b5c6d7e8f90',
	);
	expect(request?.method).toBe('PATCH');
	const file = (request?.body as FormData).get('source');
	expect(file).toBeInstanceOf(File);
	expect((file as File).name).toBe('support-hours.txt');
	await expect((file as File).text()).resolves.toBe(
		'Support hours are 9 to 5.',
	);
});

it('redacts a workspace origin echoed in a session rejection', async () => {
	const { api, fetchMock } = connect();
	const origin = 'https://private-voice-workspace.example';
	fetchMock.mockResolvedValueOnce(
		Response.json({ detail: `Origin ${origin} is denied` }, { status: 403 }),
	);
	await expect(
		api.sessions.create({
			agent_id: 'a1b2c3d4e5f60718293a4b5c6d7e8f90',
			origin,
		}),
	).rejects.toMatchObject({
		status: 403,
		message: 'Fishaudio 403: Origin [REDACTED] is denied',
		body: { detail: 'Origin [REDACTED] is denied' },
	});
});
