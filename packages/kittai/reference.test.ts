import { performance } from 'node:perf_hooks';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { kittai } from './index';
import { errorRedactor } from './privacy';

const key = 'unit-kitt-key';
const api = (credential = key) =>
	createCorsair({ plugins: [kittai({ key: credential })] }).kittai.api;
const mockFetch = () => jest.mocked(fetch);

it('passes the API key on the documented authentication route', async () => {
	mockFetch().mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(api().credentials.test({})).resolves.toEqual({
		ok: true,
		status: 200,
	});
	const [url, options] = mockFetch().mock.lastCall!;
	expect(String(url)).toBe('https://api.trykitt.ai/api/test-key');
	expect(options?.method).toBe('GET');
	expect(new Headers(options?.headers).get('x-api-key')).toBe(key);
	expect(options?.redirect).toBe('manual');
});

it('uses the find-email fields and defaults to real-time', async () => {
	const response = { result: { email: 'jamie@example.com' } };
	mockFetch().mockResolvedValueOnce(Response.json(response));
	const body = {
		fullName: 'Jamie Example',
		domain: 'example.com',
		linkedinStandardProfileURL: 'https://linkedin.com/in/example',
		strictNameMatches: true,
	};
	await expect(api().emails.find({ body })).resolves.toEqual(response);
	const [url, request] = mockFetch().mock.lastCall!;
	expect(String(url)).toBe('https://api.trykitt.ai/job/find_email');
	expect(request?.method).toBe('POST');
	expect(JSON.parse(String(request?.body))).toEqual({
		...body,
		realtime: true,
	});
});

it('submits an asynchronous verification and gets its job by exact query ID', async () => {
	const id = 'sample+job&1';
	const client = api();
	const body = {
		email: 'jamie@example.com',
		customData: 'unit-reference',
		realtime: false,
		treatAliasesAsValid: true,
	};
	mockFetch()
		.mockResolvedValueOnce(Response.json({ id }))
		.mockResolvedValueOnce(Response.json({ status: 'completed' }));
	await expect(client.emails.verify({ body })).resolves.toEqual({ id });
	await expect(client.jobs.get({ id })).resolves.toEqual({
		status: 'completed',
	});
	const [url, request] = mockFetch().mock.calls[0]!;
	expect(String(url)).toBe('https://api.trykitt.ai/job/verify_email');
	expect(request?.method).toBe('POST');
	expect(JSON.parse(String(request?.body))).toEqual(body);
	const [jobUrl, jobRequest] = mockFetch().mock.calls[1]!;
	expect(String(jobUrl)).toBe('https://api.trykitt.ai/job?id=sample%2Bjob%261');
	expect(jobRequest?.method).toBe('GET');
});

it('preserves a numeric output even when it equals the API key', async () => {
	mockFetch().mockResolvedValueOnce(Response.json({ balance: 402 }));
	await expect(api('402').credits.getBalance({})).resolves.toEqual({
		balance: 402,
	});
	expect(String(mockFetch().mock.lastCall?.[0])).toBe(
		'https://api.trykitt.ai/credit',
	);
});

it.each(['402', '!@#'])(
	'masks an error echo for a digit or punctuation only key',
	async (credential) => {
		mockFetch().mockResolvedValueOnce(
			Response.json(
				{ message: `Key ${credential} rejected`, response_code: credential },
				{ status: 401 },
			),
		);
		await expect(api(credential).credentials.test({})).rejects.toMatchObject({
			message: expect.stringContaining('Key [REDACTED] rejected'),
			body: { response_code: '[REDACTED]' },
		});
	},
);

it('retains useful vendor error text for empty optional values and leaves HTTP 402 to the caller', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json(
			{ message: 'Concurrency limit reached', response_code: 402 },
			{ status: 402 },
		),
	);
	await expect(
		api().emails.verify({
			body: { email: 'jamie@example.com', customData: '' },
		}),
	).rejects.toMatchObject({
		status: 402,
		body: { message: 'Concurrency limit reached', response_code: 402 },
	});
	expect(fetch).toHaveBeenCalledTimes(1);
	expect(
		errorRedactor([''], { fullName: '', api_key: '' })('Not authorized'),
	).toBe('Not authorized');
});

it('rejects an empty read and acknowledges an empty job response', async () => {
	mockFetch()
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(api().credits.getBalance({})).rejects.toThrow(
		'empty response for a read',
	);
	await expect(
		api().emails.verify({ body: { email: 'jamie@example.com' } }),
	).resolves.toMatchObject({
		ok: true,
		status: 200,
		warning: expect.stringContaining('job result could not be verified'),
	});
});

it('handles 80,000 characters with no email separator within budget', () => {
	const value = 'a'.repeat(80_000);
	const before = performance.now();
	expect(errorRedactor([], {})(value)).toBe(value);
	expect(performance.now() - before).toBeLessThan(1_000);
});

it('uses stored keys before default options and isolates custom tenants', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'kittai', 'default');
		const now = new Date();
		await db
			.insertInto('corsair_accounts')
			.values({
				id: 'kittai-account-other',
				integration_id: 'kittai-integration',
				tenant_id: 'other',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			})
			.execute();
		const app = createCorsair({
			plugins: [kittai({ key })],
			database: db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 6).toString('base64'),
		});
		const defaultTenant = app.withTenant('default').kittai;
		await app.keys.kittai.issue_new_dek();
		mockFetch().mockImplementation(
			async () => new Response(null, { status: 200 }),
		);
		await defaultTenant.api.credentials.test({});
		expect(
			new Headers(mockFetch().mock.lastCall?.[1]?.headers).get('x-api-key'),
		).toBe(key);
		await defaultTenant.keys.issue_new_dek();
		await defaultTenant.keys.set_api_key('unit-stored-key');
		await defaultTenant.api.credentials.test({});
		expect(
			new Headers(mockFetch().mock.lastCall?.[1]?.headers).get('x-api-key'),
		).toBe('unit-stored-key');
		await expect(
			app.withTenant('other').kittai.api.credentials.test({}),
		).rejects.toThrow();
		expect(fetch).toHaveBeenCalledTimes(2);
	} finally {
		cleanup();
	}
});

it('redacts credentials and contact data in an unexpected successful text response', async () => {
	mockFetch().mockResolvedValueOnce(
		new Response('unit-kitt-key sent jamie@example.com'),
	);
	await expect(
		api().emails.verify({ body: { email: 'jamie@example.com' } }),
	).resolves.toMatchObject({
		ok: true,
		status: 200,
		body: '[REDACTED] sent [REDACTED]',
	});
});

it('scrubs the full key before trimming rejected and unexpected successful text', async () => {
	const credential = 'unit-key-truncation-regression-0123456789';
	const message = `${'a'.repeat(4_065)} ${credential}`;
	mockFetch()
		.mockResolvedValueOnce(Response.json({ message }, { status: 400 }))
		.mockResolvedValueOnce(Response.json(message));
	const run = () =>
		api(credential).emails.verify({ body: { email: 'jamie@example.com' } });
	await expect(run()).rejects.toThrow('[REDACTED]');
	await expect(run()).resolves.toMatchObject({
		ok: true,
		body: expect.stringContaining('[REDACTED]'),
	});
});

it('preserves public vendor references while masking a caller value ending in the vendor domain', () => {
	const redacted = errorRedactor([], { customData: 'customer-482.trykitt.ai' })(
		'customer-482.trykitt.ai was rejected. See trykitt.ai for help.',
	);
	expect(redacted).toBe('[REDACTED] was rejected. See trykitt.ai for help.');
});
