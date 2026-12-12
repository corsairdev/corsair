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
	await invoke?.(fixture.args);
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
