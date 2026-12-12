import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { corosEndpointMeta } from './endpoints/catalog';
import { CorosManifestSchema, corosManifest } from './endpoints/manifest';
import { getCorosOutputSchema } from './endpoints/openapi-schema';
import type { CorosContext, CorosOperationId } from './index';
import { coros, createCorosOperation, exchangeCorosCode } from './index';
import type { Echo } from './privacy';
import { collectEcho, maskOutput, scrubText } from './privacy';
import fixtures from './wire-fixtures.json';

const key = 'mock-coros-token';
const openId = 'mock-runner-id';
const ctx = {
	key: JSON.stringify(['production', openId, key]),
} as CorosContext;
const ok = { data: { bindState: 1 }, result: '0000', message: 'OK' };
function response(body: unknown = ok, status = 200) {
	return new Response(JSON.stringify(body), { status });
}

it('has a fixture for each operation and restricts schedule removal', () => {
	expect(
		CorosManifestSchema.parse(corosManifest).operations.map((op) => op.id),
	).toEqual(fixtures.map((fixture) => fixture.id));
	expect(corosEndpointMeta['training.deleteScheduleWorkouts']).toMatchObject({
		riskLevel: 'destructive',
		irreversible: true,
	});
});

it.each(fixtures)(
	'$id sends the documented request',
	async ({ id, method, url, media, args, body, status, response: result }) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response(result, status));
		const value = await createCorosOperation(id as CorosOperationId)(
			ctx,
			args as never,
		);
		const [actual, options] = fetch.mock.calls[0] ?? [];
		const headers = new Headers(options?.headers);
		const query = new URL(String(actual));
		const expected = new URL(url);
		expect(fetch).toHaveBeenCalledTimes(1);
		expect(options?.method).toBe(method);
		expect(query.origin + query.pathname).toBe(
			expected.origin + expected.pathname,
		);
		for (const [name, field] of expected.searchParams)
			expect(query.searchParams.get(name)).toBe(field);
		if (media === 'multipart/form-data') {
			expect(headers.get('token')).toBe(key);
			expect(options?.body).toBeInstanceOf(FormData);
			const form = options?.body as FormData;
			expect(form.get('openId')).toBe(openId);
			for (const [name, field] of Object.entries(body ?? {})) {
				const sent = form.get(name);
				if (typeof field === 'object' && field && 'filename' in field) {
					expect(sent).toBeInstanceOf(File);
					expect((sent as File).name).toBe(field.filename);
				} else expect(sent).toBe(String(field));
			}
		} else if (media === 'application/x-www-form-urlencoded') {
			const form = new URLSearchParams(String(options?.body));
			expect(headers.get('Content-Type')).toBe(media);
			expect(form.get('token')).toBe(key);
			expect(form.get('openId')).toBe(openId);
			for (const [name, field] of Object.entries(body ?? {}))
				expect(form.get(name)).toBe(
					typeof field === 'object' ? JSON.stringify(field) : String(field),
				);
		} else {
			expect(options?.body).toBeUndefined();
			expect(query.searchParams.get('openId')).toBe(openId);
			if (id === 'workouts.getUpload') expect(headers.get('token')).toBe(key);
			else expect(query.searchParams.get('token')).toBe(key);
		}
		expect(value).toEqual(result);
		expect(getCorosOutputSchema(id).safeParse(value).success).toBe(true);
	},
);

it('uses stored OAuth credentials and environment in preference to the default connection', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'coros', 'default');
		const corsair = createCorsair({
			plugins: [coros({ key, openId, environment: 'production' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response())
			.mockResolvedValueOnce(response());
		await corsair.coros.api.account.getBinding({});
		const keys = corsair.coros.keys;
		await keys.issue_new_dek();
		await keys.set_access_token('saved-token');
		await keys.set_open_id('saved-athlete');
		await keys.set_environment('test');
		await corsair.coros.api.account.getBinding({});
		expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
			'https://open.coros.com/coros/bindState?token=mock-coros-token&openId=mock-runner-id',
			'https://opentest.coros.com/coros/bindState?token=saved-token&openId=saved-athlete',
		]);
	} finally {
		db.cleanup();
	}
});

it('exchanges a code on the selected environment and reads the returned open ID', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response({
			access_token: 'mock-access',
			refresh_token: 'mock-refresh',
			expires_in: 2592000,
			openId: 'runner-2',
		}),
	);
	await expect(
		exchangeCorosCode({
			clientId: 'sample-app',
			clientSecret: 'mock-client-secret',
			code: 'mock-code',
			redirectUri: 'https://app.example.com/coros',
			environment: 'test',
		}),
	).resolves.toMatchObject({ openId: 'runner-2' });
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://opentest.coros.com/oauth2/accesstoken');
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		client_id: 'sample-app',
		client_secret: 'mock-client-secret',
		code: 'mock-code',
		redirect_uri: 'https://app.example.com/coros',
		grant_type: 'authorization_code',
	});
});

it('rejects a JSON authorization failure and redacts the query credential', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({ result: '5006', message: `Invalid credential ${key}` }),
		);
	await expect(
		createCorosOperation('account.getBinding')(ctx, {}),
	).rejects.toMatchObject({
		status: 401,
		message: 'COROS HTTP 401: 5006: Invalid credential [REDACTED]',
	});
});

it('preserves large IDs in workout upload results', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(
				'{"message":"OK","result":"0000","data":[{"uploadId":9223372036854775807}]}',
			),
		);
	await expect(
		createCorosOperation('workouts.startUpload')(ctx, {
			fileType: 4,
			sportFile: {
				base64: 'LkZJVA==',
				filename: 'file.fit',
				contentType: 'application/octet-stream',
			},
		}),
	).resolves.toMatchObject({ data: [{ uploadId: '9223372036854775807' }] });
});

it('scrubs only explicit credentials and bounds diagnostic scanning', () => {
	const echoes: Echo[] = [];
	collectEcho('', {}, 'password', echoes);
	collectEcho('--..', {}, 'password', echoes);
	collectEcho(862451, {}, 'PIN', echoes);
	expect(scrubText('Invalid 862451 and --.. with 130000 left', echoes)).toBe(
		'Invalid [REDACTED] and [REDACTED] with 130000 left',
	);
	expect(maskOutput({ raw: 862451, count: 130000 }, '862451')).toEqual({
		raw: '[REDACTED]',
		count: 130000,
	});
	expect(scrubText('x'.repeat(80_000), echoes)).toBe('[REDACTED]');
});

it('extends the saved access token when the refresh returns only the documented acknowledgement', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'coros', 'default');
		const corsair = createCorsair({
			plugins: [
				coros({ clientId: 'sample-app', clientSecret: 'mock-client-secret' }),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const keys = corsair.coros.keys;
		await keys.issue_new_dek();
		await keys.set_environment('test');
		await keys.set_open_id(openId);
		await keys.set_access_token(key);
		await keys.set_refresh_token('mock-refresh');
		await keys.set_expires_at('1');
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response({ result: '0000', message: 'OK' }))
			.mockResolvedValueOnce(response());
		await expect(corsair.coros.api.account.getBinding({})).resolves.toEqual(ok);
		expect(String(fetch.mock.calls[0]?.[0])).toBe(
			'https://opentest.coros.com/oauth2/refresh-token',
		);
		expect(
			Object.fromEntries(
				new URLSearchParams(String(fetch.mock.calls[0]?.[1]?.body)),
			),
		).toMatchObject({
			grant_type: 'refresh_token',
			refresh_token: 'mock-refresh',
		});
		expect(await keys.get_access_token()).toBe(key);
		expect(Number(await keys.get_expires_at())).toBeGreaterThan(
			Date.now() / 1000,
		);
	} finally {
		db.cleanup();
	}
});

it('clears a rejected stored token after a write without resending it', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'coros', 'default');
		const corsair = createCorsair({
			plugins: [coros()],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const keys = corsair.coros.keys;
		await keys.issue_new_dek();
		await keys.set_access_token(key);
		await keys.set_open_id(openId);
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				response({ result: '5006', message: 'Invalid authorization' }),
			);
		await expect(
			corsair.coros.api.training.deleteScheduleWorkouts({
				workoutIds: [10001],
			}),
		).rejects.toMatchObject({ status: 401 });
		expect(await keys.get_access_token()).toBeNull();
		expect(fetch).toHaveBeenCalledTimes(1);
	} finally {
		db.cleanup();
	}
});
