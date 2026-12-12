import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { datascopeEndpointMeta } from './endpoints/catalog';
import {
	DatascopeManifestSchema,
	datascopeManifest,
} from './endpoints/manifest';
import { getDatascopeOutputSchema } from './endpoints/openapi-schema';
import type { DatascopeContext, DatascopeOperationId } from './index';
import { createDatascopeOperation, datascope } from './index';
import type { Echo } from './privacy';
import { collectEcho, maskOutput, scrubText } from './privacy';
import examples from './response-examples.json';
import fixtures from './wire-fixtures.json';

const key = 'mock-datascope-connection';
const ctx = { key: key } as DatascopeContext;

function response(body: unknown = null, status = 200) {
	return new Response(body === null ? null : JSON.stringify(body), { status });
}

it('has a wire fixture for every operation and gates list replacement', () => {
	expect(
		DatascopeManifestSchema.parse(datascopeManifest).operations.map(
			(op) => op.id,
		),
	).toEqual(fixtures.map((fixture) => fixture.id));
	expect(datascopeEndpointMeta['lists.replaceItems'].riskLevel).toBe(
		'destructive',
	);
	expect(
		datascopeManifest.operations
			.filter((op) => op.method !== 'GET')
			.every(
				(op) =>
					String(
						datascopeEndpointMeta[op.id as DatascopeOperationId].riskLevel,
					) !== 'read',
			),
	).toBe(true);
});

it.each(fixtures)(
	'$id sends the documented request',
	async ({ id, method, url, media, args, body, status, response: result }) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response(result, status));
		const output = await createDatascopeOperation(id as DatascopeOperationId)(
			ctx,
			args as never,
		);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [actual, init] = fetch.mock.calls[0] ?? [];
		expect(String(actual)).toBe(url);
		expect(init?.method).toBe(method);
		const headers = new Headers(init?.headers);
		const bearer = id.startsWith('assets.') || id.startsWith('measurements.');
		expect(headers.get('Authorization')).toBe(bearer ? `Bearer ${key}` : key);
		expect(new URL(String(actual)).searchParams.has('token')).toBe(false);
		if (media === 'application/json') {
			expect(headers.get('Content-Type')).toBe(media);
			expect(JSON.parse(String(init?.body))).toEqual(body);
		} else if (
			media === 'application/x-www-form-urlencoded' &&
			body &&
			typeof body === 'object'
		) {
			expect(headers.get('Content-Type')).toBe(media);
			expect(
				Object.fromEntries(new URLSearchParams(String(init?.body))),
			).toEqual(
				Object.fromEntries(
					Object.entries(body).map(([name, value]) => [name, String(value)]),
				),
			);
		} else if (media === 'text/plain') {
			expect(headers.get('Content-Type')).toBe(media);
			expect(init?.body).toBe(body);
		} else expect(init?.body).toBeUndefined();
		expect(getDatascopeOutputSchema(id).safeParse(output).success).toBe(true);
	},
);

it('scrubs credential echoes and handles blank and punctuation-only values', () => {
	const echoes: Echo[] = [];
	for (const [name, value] of [
		['password', ''],
		['name', ''],
		['name', ' '],
		['password', '--..'],
	] as const) {
		collectEcho(value, {}, name, echoes);
	}
	expect(scrubText('Bad input: --..', echoes)).toBe('Bad input: [REDACTED]');
});

it('uses the stored credential and uses the default option when storage is empty', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'datascope', 'default');
		const corsair = createCorsair({
			plugins: [datascope({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response([]))
			.mockResolvedValueOnce(response([]));
		await corsair.datascope.api.answers.list({});
		await corsair.datascope.keys.issue_new_dek();
		await corsair.datascope.keys.set_api_key('stored-datascope-connection');
		await corsair.datascope.api.answers.list({});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual([`${key}`, 'stored-datascope-connection']);
	} finally {
		db.cleanup();
	}
});

it.each(examples)(
	'$id parses its documented success response',
	({ id, body }) => {
		expect(getDatascopeOutputSchema(id).safeParse(body).success).toBe(true);
	},
);

it('masks numeric and punctuation-only credentials while retaining unrelated values', () => {
	const echoes: Echo[] = [];
	collectEcho(862451, {}, 'PIN', echoes);
	collectEcho('--..', {}, 'password', echoes);
	expect(
		scrubText('Invalid PIN 862451 and --.. with 130000 remaining', echoes),
	).toBe('Invalid PIN [REDACTED] and [REDACTED] with 130000 remaining');
	expect(maskOutput({ diagnostic: 862451, count: 130000 }, '862451')).toEqual({
		diagnostic: '[REDACTED]',
		count: 130000,
	});
	expect(scrubText('x'.repeat(80_000) + ' private@example.com', echoes)).toBe(
		'[REDACTED]',
	);
});

it('rejects HTTP 200 task errors and incomplete asset confirmations', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({ result: 'Failure for mock-datascope-connection' }),
		)
		.mockResolvedValueOnce(response({}, 201));
	await expect(
		createDatascopeOperation('tasks.assign')(ctx, { form_id: 1, user_id: 2 }),
	).rejects.toThrow(
		'DataScope tasks.assign response did not match its documented schema',
	);
	await expect(
		createDatascopeOperation('assets.create')(ctx, {
			name: 'Warehouse meter',
			asset_type_id: 1,
			custom_fields: [],
		}),
	).rejects.toThrow(
		'DataScope assets.create response did not match its documented schema',
	);
});

it('redacts numeric and string location coordinates in vendor diagnostics', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				message: 'Invalid latitude -33.398803 and longitude 70.559834',
			},
			422,
		),
	);
	await expect(
		createDatascopeOperation('locations.create')(ctx, {
			location: {
				name: 'Sample location',
				latitude: -33.398803,
				longitude: '70.559834',
			},
		}),
	).rejects.toMatchObject({
		status: 422,
		message:
			'DataScope HTTP 422: Invalid latitude [REDACTED] and longitude [REDACTED]',
	});
});

it('preserves form question names alongside the known flat answer fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response([{ form_code: 'CHECK-102', Inspection: 'Complete' }]),
		);
	const rows = await createDatascopeOperation('answers.listFlat')(ctx, {});
	expect(rows[0]?.form_code).toBe('CHECK-102');
	expect(rows[0]?.Inspection).toBe('Complete');
});

it('does not treat an empty task assignment response as successful', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(response([]));
	await expect(
		createDatascopeOperation('tasks.assign')(ctx, { form_id: 1, user_id: 2 }),
	).rejects.toThrow(
		'DataScope tasks.assign response did not match its documented schema',
	);
});
