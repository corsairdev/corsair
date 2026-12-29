import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { pushinator, pushinatorEndpointSchemas } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

const key = 'unit-push-token';
const channelId = 'a1b2c3d4-e5f6-4a5b-9c8d-1e2f3a4b5c6d';
const record = {
	id: channelId,
	name: 'Test Channel',
	description: 'A test channel',
	acknowledgment_enabled: false,
	created_at: '2024-01-01T00:00:00.000000Z',
	updated_at: '2024-01-01T00:00:00.000000Z',
};
const confirmation = {
	success: true,
	message: 'Notification created and being sent to subscribers',
};
const api = () =>
	createCorsair({ plugins: [pushinator({ key })] }).pushinator.api;

function wire(method: string, path: string, body?: unknown, token = key) {
	const call = jest.mocked(fetch).mock.lastCall;
	expect(call).toBeDefined();
	expect(String(call?.[0])).toBe(`https://api.pushinator.com/api/v2${path}`);
	expect(call?.[1]?.method).toBe(method);
	expect(call?.[1]?.redirect).toBe('manual');
	expect(new Headers(call?.[1]?.headers).get('authorization')).toBe(
		`Bearer ${token}`,
	);
	expect(new Headers(call?.[1]?.headers).get('content-type')).toBe(
		'application/json',
	);
	if (body === undefined) expect(call?.[1]?.body).toBeUndefined();
	else expect(JSON.parse(String(call?.[1]?.body))).toEqual(body);
}

it('lists channels using the PHP SDK request and response envelope', async () => {
	const page = { data: [record] };
	jest.mocked(fetch).mockResolvedValueOnce(Response.json(page));
	expect(await api().channels.list({})).toEqual(page);
	wire('GET', '/channels');
	expect(pushinatorEndpointSchemas['channels.list'].output.parse(page)).toEqual(
		page,
	);
});

it('reads a single channel and drops subscription credentials from its response', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json({
			data: {
				...record,
				subscription_url: 'https://pushinator.com/sub/join-token',
				qr_code: 'unit-qr-value',
			},
		}),
	);
	expect(await api().channels.get({ channelId })).toEqual({ data: record });
	wire('GET', `/channels/${channelId}`);
});

it('creates the channel with the SDK’s exact description field', async () => {
	const body = { name: 'Test Channel', description: 'A test channel' };
	jest.mocked(fetch).mockResolvedValueOnce(Response.json({ data: record }));
	expect(await api().channels.create({ body })).toEqual({ data: record });
	wire('POST', '/channels', body);
});

it('updates a channel with the documented name and description', async () => {
	const body = { name: 'Updated Channel', description: 'New description' };
	const response = { data: { ...record, ...body } };
	jest.mocked(fetch).mockResolvedValueOnce(Response.json(response));
	expect(await api().channels.update({ channelId, body })).toEqual(response);
	wire('PUT', `/channels/${channelId}`, body);
});

it('deletes one UUID and accepts an empty acknowledgment', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api().channels.delete({ channelId })).toEqual({
		ok: true,
		status: 204,
	});
	wire('DELETE', `/channels/${channelId}`);
});

it('sends a push with the published acknowledgment field', async () => {
	const body = {
		channel_id: channelId,
		content: 'Please confirm you received this',
		acknowledgment_required: true,
	};
	jest.mocked(fetch).mockResolvedValueOnce(Response.json(confirmation));
	expect(await api().notifications.send({ body })).toEqual(confirmation);
	wire('POST', '/notifications/send', body);
	expect(
		pushinatorEndpointSchemas['notifications.send'].output.parse(confirmation),
	).toEqual(confirmation);
});

it.each(['', '-'])(
	'preserves the complete message when the optional description is blank or punctuation (%p)',
	async (description) => {
		jest.mocked(fetch).mockResolvedValueOnce(
			Response.json(
				{
					message: 'Unauthorized',
					success: false,
				},
				{ status: 401 },
			),
		);
		await expect(
			api().channels.create({ body: { name: 'Test Channel', description } }),
		).rejects.toMatchObject({
			status: 401,
			message: 'Pushinator HTTP 401: Unauthorized',
		});
	},
);

it('redacts punctuation credentials and preserves the provider support host', async () => {
	const app = createCorsair({ plugins: [pushinator({ key: '!!!' })] });
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json(
			{
				message: 'Invalid token !!!. Visit https://pushinator.com/api.',
			},
			{ status: 401 },
		),
	);
	await expect(app.pushinator.api.channels.list({})).rejects.toMatchObject({
		message:
			'Pushinator HTTP 401: Invalid token [REDACTED]. Visit https://pushinator.com/api.',
	});
});

it('never replays a send after a server failure and caps rate-limit delays', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json({ message: 'Service unavailable' }, { status: 503 }),
		)
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'Too many requests' },
				{ status: 429, headers: { 'Retry-After': '90' } },
			),
		);
	const body = { channel_id: channelId, content: 'Test notification content' };
	await expect(api().notifications.send({ body })).rejects.toMatchObject({
		status: 503,
	});
	await expect(api().notifications.send({ body })).rejects.toMatchObject({
		status: 429,
		retryAfter: 90_000,
	});
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('uses the factory token when database keys are empty and then prefers the stored token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'pushinator', 'default');
		const app = createCorsair({
			plugins: [pushinator({ key })],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.keys.pushinator.issue_new_dek();
		await app.pushinator.keys.issue_new_dek();
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(Response.json({ data: [] }))
			.mockResolvedValueOnce(Response.json({ data: [] }));
		await app.pushinator.api.channels.list({});
		wire('GET', '/channels');
		await app.pushinator.keys.set_api_key('unit-stored-pushinator');
		await app.pushinator.api.channels.list({});
		wire('GET', '/channels', undefined, 'unit-stored-pushinator');
	} finally {
		db.cleanup();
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
