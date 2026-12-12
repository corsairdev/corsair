import { createCorsair } from 'corsair/core';
import { resolveFileInput } from 'corsair/http';
import fixtures from './fixtures.json';
import { cloudtalk, cloudtalkEndpointSchemas } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

const key = 'cloudtalk-test-id';
const secret = 'cloudtalk-test-secret';
const api = () =>
	createCorsair({ plugins: [cloudtalk({ key, secret })] }).cloudtalk.api;

it.each(fixtures)('serializes $name as $method $url', async (fixture) => {
	const args = fixture.multipart
		? {
				...fixture.args,
				file: {
					base64: 'iVBORw0KGgo=',
					filename: 'unit.png',
					contentType: 'image/png',
				},
			}
		: fixture.args;
	const name = fixture.name as keyof typeof cloudtalkEndpointSchemas;
	expect(cloudtalkEndpointSchemas[name].input.safeParse(args)).toMatchObject({
		success: true,
	});
	const reply =
		fixture.reply === null
			? new Response(null, { status: fixture.status })
			: Response.json(fixture.reply, { status: fixture.status });
	jest.mocked(fetch).mockResolvedValueOnce(reply);
	const [group, action] = name.split('.') as [string, string];
	const invoke = (
		api() as unknown as Record<
			string,
			Record<string, (args: unknown) => Promise<unknown>>
		>
	)[group]?.[action];
	const result = await invoke?.(args);
	if (
		[
			'contacts.addNote',
			'campaigns.addCampaign',
			'contacts.addActivity',
			'utilities.addNumberToBlacklist',
			'sms.sendSms',
		].includes(name)
	)
		expect(result).toEqual(fixture.reply);
	const call = jest.mocked(fetch).mock.lastCall;
	expect(String(call?.[0])).toBe(fixture.url);
	expect(call?.[1]).toMatchObject({
		method: fixture.method,
		redirect: 'manual',
	});
	const headers = new Headers(call?.[1]?.headers);
	expect(headers.get('Authorization')).toBe(
		'Basic ' + Buffer.from(`${key}:${secret}`).toString('base64'),
	);
	if (fixture.multipart) {
		const form = call?.[1]?.body;
		expect(form).toBeInstanceOf(FormData);
		const file = (form as FormData).get('file') as File;
		expect(file).toMatchObject({ size: 8 });
		expect(Buffer.from(await file.arrayBuffer())).toEqual(
			Buffer.from('iVBORw0KGgo=', 'base64'),
		);
		expect(headers.has('Content-Type')).toBe(false);
	} else if ('body' in fixture.args) {
		expect(JSON.parse(String(call?.[1]?.body))).toEqual(fixture.args.body);
	} else {
		expect(call?.[1]?.body).toBeUndefined();
	}
});

it('preserves request safety for calls and publishes the documented HTTP failure', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json(
			{
				code: 'CALL_FORBIDDEN',
				message: 'Calls are disabled for this account.',
			},
			{ status: 403 },
		),
	);
	const body = {
		call_number: '+12025550125',
		voice_agent_id: '681b0639876543cfbc3d6b55',
	};
	await expect(
		api().voiceAgents.initiateVoiceAgentCall({ body }),
	).rejects.toMatchObject({
		status: 403,
		message: expect.stringContaining('Calls are disabled for this account.'),
	});
	expect(jest.mocked(fetch)).toHaveBeenCalledTimes(1);
	expect(jest.mocked(fetch).mock.lastCall?.[1]?.body).toBe(
		JSON.stringify(body),
	);
	expect(String(jest.mocked(fetch).mock.lastCall?.[0])).toBe(
		'https://api.cloudtalk.io/v1/voice-agent/calls',
	);
});

it('redacts numeric and punctuation-only secrets from vendor text and numeric echoes', () => {
	const scrub = errorRedactor(['87654'], {
		options: { PIN: 63214, password: '!?%', limit: 42 },
	});
	expect(scrub('87654 63214 !?% %21%3F%25 42')).toBe(
		'[REDACTED] [REDACTED] [REDACTED] [REDACTED] 42',
	);
	expect(scrub('echo=' + encodeURIComponent('!?%'))).toBe('echo=[REDACTED]');
	expect(cleanVendorOutput({ result: 87654, count: 42 }, ['87654'])).toEqual({
		result: '[REDACTED]',
		count: 42,
	});
});

it('redacts the complete submitted text before rewriting URLs', () => {
	const value =
		'Appointment request for Test Person https://example.com/?token=opaque';
	const scrub = errorRedactor([], { content: value });
	expect(scrub('Invalid text: ' + value)).toBe('Invalid text: [REDACTED]');
	expect(scrub('See https://example.com/?token=opaque')).toBe(
		'See https://example.com/?token=[REDACTED]',
	);
});

it('preserves query credential redaction when a submitted field matches the parameter name', () => {
	const ambiguous = errorRedactor([], { description: 'token' });
	expect(ambiguous('See https://example.com/?token=secret-value')).toBe(
		'See https://example.com/?[REDACTED]=[REDACTED]',
	);
	const encoded = errorRedactor(['!?%'], {});
	expect(encoded('Reflected %21%3f%25')).toBe('Reflected [REDACTED]');
});

jest.mock('corsair/http', () => {
	const http =
		jest.requireActual<typeof import('corsair/http')>('corsair/http');
	return { ...http, resolveFileInput: jest.fn(http.resolveFileInput) };
});

it('reads modern contacts and legacy agents from their distinct documented origins', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json({ data: [] }))
		.mockResolvedValueOnce(Response.json({ responseData: { data: [] } }));
	await api().contacts.list({});
	expect(String(jest.mocked(fetch).mock.lastCall?.[0])).toBe(
		'https://api.cloudtalk.io/v1/contacts',
	);
	await api().agents.list({});
	expect(String(jest.mocked(fetch).mock.lastCall?.[0])).toBe(
		'https://my.cloudtalk.io/api/agents/index.json',
	);
});

it('handles a bodyless conditional read and reports an empty HTTP 200 as an error', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(new Response(null, { status: 304 }))
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(
		api().callFlows.getANumbersCallFlow({
			numberId: '123',
			'If-None-Match': '"etag"',
		}),
	).resolves.toEqual({ ok: true, status: 304 });
	await expect(api().contacts.list({})).rejects.toThrow(
		'did not return a body',
	);
	expect(
		new Headers(jest.mocked(fetch).mock.calls[0]?.[1]?.headers).get(
			'If-None-Match',
		),
	).toBe('"etag"');
});

it('reports an SMS rejection returned inside the legacy HTTP 200 envelope', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json({
			responseData: { success: false, data: 'Messaging has been disabled.' },
		}),
	);
	await expect(
		api().sms.sendSms({
			body: {
				recipient: '+12025550125',
				sender: '+12025550143',
				message: 'Test delivery',
			},
		}),
	).rejects.toMatchObject({
		status: 200,
		message: expect.stringContaining('Messaging has been disabled.'),
	});
	expect(String(jest.mocked(fetch).mock.lastCall?.[0])).toBe(
		'https://my.cloudtalk.io/api/sms/send.json',
	);
});

it('keeps legacy passwords private and preserves a provider redacted header flag', () => {
	expect(
		errorRedactor([], { body: { pass: '!?%' } })(
			'Rejected credential %21%3f%25',
		),
	).toBe('Rejected credential [REDACTED]');
	expect(
		cleanVendorOutput(
			{
				type: 'httpRequest',
				headers: [
					{ name: 'Authorization', value: 'a-private-header', valueSet: true },
				],
			},
			[],
		),
	).toEqual({
		type: 'httpRequest',
		headers: [{ name: 'Authorization', value: null, valueSet: true }],
	});
});

it('downloads sound bytes without returning a signed audio URL', async () => {
	const audioUrl =
		'https://media.example.com/greeting.mp3?signature=sample-only';
	const body = { id: 'snd_123', status: 'ready', audioUrl };
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(body))
		.mockResolvedValueOnce(Response.json(body));
	const bytes = Buffer.alloc(800_000, 7);
	jest.mocked(resolveFileInput).mockResolvedValueOnce({
		bytes,
		contentType: 'audio/mpeg',
		filename: 'greeting.mp3',
		file: new File([bytes], 'greeting.mp3'),
	});
	await expect(
		api().sounds.getASound({ soundId: 'snd_123' }),
	).resolves.toMatchObject({ audioUrl: null });
	await expect(
		api().sounds.download({ soundId: 'snd_123' }),
	).resolves.toMatchObject({
		contentType: 'audio/mpeg',
		byteLength: 800_000,
		contentBase64: bytes.toString('base64'),
	});
	expect(resolveFileInput).toHaveBeenCalledWith(
		{ url: audioUrl },
		{ maxBytes: 10_000_000 },
	);
});

it('requires exactly the matching knowledge-base source', () => {
	const schema =
		cloudtalkEndpointSchemas['knowledgeBases.createAKnowledgeBase'].input;
	const name = 'Test manual';
	expect(schema.safeParse({ body: { name, sourceType: 'URL' } }).success).toBe(
		false,
	);
	expect(
		schema.safeParse({ body: { name, sourceType: 'CUSTOM' } }).success,
	).toBe(false);
	expect(
		schema.safeParse({
			body: {
				name,
				sourceType: 'CUSTOM',
				text: 'Approved support instructions.',
			},
		}).success,
	).toBe(true);
	expect(
		schema.safeParse({
			body: {
				name,
				sourceType: 'URL',
				url: 'https://example.com/manual',
				text: 'Mixed source',
			},
		}).success,
	).toBe(false);
});

it('serializes a legacy campaign ID returned as a string', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json({ responseData: { status: 200 } }));
	await api().campaigns.deleteCampaign({ id: '12345' });
	expect(String(jest.mocked(fetch).mock.lastCall?.[0])).toContain(
		'/12345.json',
	);
});
