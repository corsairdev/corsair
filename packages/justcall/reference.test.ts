import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import fixtures from './fixtures.json';
import { justcall, justcallEndpointSchemas } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

const key = 'justcall-test-id';
const secret = 'justcall-test-secret';
const api = () =>
	createCorsair({ plugins: [justcall({ key, secret })] }).justcall.api;

it.each(fixtures)('serializes $name as $method $url', async (fixture) => {
	const name = fixture.name as keyof typeof justcallEndpointSchemas;
	expect(
		justcallEndpointSchemas[name].input.safeParse(fixture.args),
	).toMatchObject({ success: true });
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
	const result = await invoke?.(fixture.args);
	if (
		[
			'calls.list',
			'users.list',
			'sms.checkReply',
			'webhookSubscriptions.create',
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
	expect(headers.get('Authorization')).toBe(`${key}:${secret}`);
	if ('body' in fixture.args)
		expect(JSON.parse(String(call?.[1]?.body))).toEqual(fixture.args.body);
	else expect(call?.[1]?.body).toBeUndefined();
});

it('uses the paired tenant credentials and handles the documented authorization reason', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'justcall', 'default');
		const app = createCorsair({
			plugins: [justcall({ key, secret })],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.keys.justcall.issue_new_dek();
		await app.justcall.keys.issue_new_dek();
		await app.justcall.keys.set_api_key('87654');
		await app.justcall.keys.set_api_secret('!?%');
		jest.mocked(fetch).mockResolvedValueOnce(
			Response.json(
				{
					status: 'error',
					message: 'Incorrect API credentials: 87654 / !?%',
					errorCode: 87654,
				},
				{ status: 401 },
			),
		);
		await expect(app.justcall.api.contacts.list({})).rejects.toMatchObject({
			status: 401,
			message: expect.stringContaining(
				'Incorrect API credentials: [REDACTED] / [REDACTED]',
			),
		});
		expect(
			new Headers(jest.mocked(fetch).mock.lastCall?.[1]?.headers).get(
				'Authorization',
			),
		).toBe('87654:!?%');
	} finally {
		cleanup();
	}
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

it('passes numeric result identifiers back to get routes', async () => {
	jest.mocked(fetch).mockResolvedValue(Response.json({ id: 1204 }));
	await api().calls.get({ id: 1204 });
	expect(String(jest.mocked(fetch).mock.lastCall?.[0])).toBe(
		'https://api.justcall.io/v2.1/calls/1204',
	);
});

it('sends named RCS variables and rejects a malformed read-only POST result', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json({ id: 1204 }))
		.mockResolvedValueOnce(new Response('unexpected success body'));
	const template = {
		name: 'Test template',
		body: 'Hi {{firstname}}',
		variables: { firstname: 'Test' },
	};
	await api().rcsTemplates.createATextTemplate({ body: template });
	expect(
		JSON.parse(String(jest.mocked(fetch).mock.lastCall?.[1]?.body)),
	).toEqual(template);
	await expect(
		api().sms.checkReply({ body: { contact_number: '+12025550125' } }),
	).rejects.toThrow('does not match');
});

it('masks known numeric telephone values and short customer names in errors', () => {
	const redact = errorRedactor([], {
		body: {
			phone_number: 12025550125,
			first_name: 'Li',
			last_name: 'Wu',
			page: 42,
		},
	});
	expect(redact('Invalid contact Li Wu at 12025550125 on page 42')).toBe(
		'Invalid contact [REDACTED] [REDACTED] at [REDACTED] on page 42',
	);
});

it('keeps a saved callback with its query credential redacted', () => {
	expect(
		cleanVendorOutput(
			{ webhook_url: 'https://example.com/hook?token=private' },
			[],
			true,
		),
	).toEqual({
		webhook_url: 'https://example.com/hook?token=[REDACTED]',
	});
	expect(
		cleanVendorOutput(
			{ webhook_url: 'https://user:pass@example.com/hook' },
			[],
			true,
		),
	).toEqual({ webhook_url: null });
});
