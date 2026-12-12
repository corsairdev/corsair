import { createCorsair } from 'corsair/core';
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
	await invoke?.(args);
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
});

it('redacts numeric and punctuation-only secrets from vendor text and numeric echoes', () => {
	const scrub = errorRedactor(['87654'], {
		options: { PIN: 63214, password: '!?%', limit: 42 },
	});
	expect(scrub('87654 63214 !?% %21%3F%25 42')).toBe(
		'[REDACTED] [REDACTED] [REDACTED] %21%3F%25 42',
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
