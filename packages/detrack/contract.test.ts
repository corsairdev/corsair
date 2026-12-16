import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { detrackEndpointMeta } from './endpoints/catalog';
import { DetrackManifestSchema, detrackManifest } from './endpoints/manifest';
import { getDetrackOutputSchema } from './endpoints/openapi-schema';
import type { DetrackContext, DetrackOperationId } from './index';
import { createDetrackOperation, detrack } from './index';
import type { Echo } from './privacy';
import { collectEcho, maskOutput, scrubText } from './privacy';
import examples from './response-examples.json';
import fixtures from './wire-fixtures.json';

const key = 'mock-detrack-connection';
const ctx = { key: key } as DetrackContext;

function response(body: unknown = null, status = 200) {
	return new Response(body === null ? null : JSON.stringify(body), { status });
}

it('has a wire fixture for every operation and gates every delete', () => {
	expect(
		DetrackManifestSchema.parse(detrackManifest).operations.map((op) => op.id),
	).toEqual(fixtures.map((fixture) => fixture.id));
	expect(
		detrackManifest.operations
			.filter((op) => op.method === 'DELETE')
			.every(
				(op) =>
					String(detrackEndpointMeta[op.id as DetrackOperationId].riskLevel) ===
					'destructive',
			),
	).toBe(true);
	expect(
		detrackManifest.operations
			.filter((op) => op.method !== 'GET' && op.id !== 'jobs.search')
			.every(
				(op) =>
					String(detrackEndpointMeta[op.id as DetrackOperationId].riskLevel) !==
					'read',
			),
	).toBe(true);
});

it.each(fixtures)(
	'$id sends the documented request',
	async ({ id, method, url, media, args, body, status, response: result }) => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			id === 'jobs.downloadDocument' || id === 'contactImports.downloadSample'
				? new Response('Detrack file', {
						status,
						headers: { 'Content-Type': 'application/octet-stream' },
					})
				: response(result, status),
		);
		const output = await createDetrackOperation(id as DetrackOperationId)(
			ctx,
			args as never,
		);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [actual, init] = fetch.mock.calls[0] ?? [];
		expect(String(actual)).toBe(url);
		expect(init?.method).toBe(method);
		const headers = new Headers(init?.headers);
		expect(headers.get('X-API-KEY')).toBe(`${key}`);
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
		expect(getDetrackOutputSchema(id).safeParse(output).success).toBe(true);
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
		await createIntegrationAndAccount(db.db, 'detrack', 'default');
		const corsair = createCorsair({
			plugins: [detrack({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response({ data: [] }))
			.mockResolvedValueOnce(response({ data: [] }));
		await corsair.detrack.api.jobs.list({ page: 1, limit: 2 });
		await corsair.detrack.keys.issue_new_dek();
		await corsair.detrack.keys.set_api_key('stored-detrack-connection');
		await corsair.detrack.api.jobs.list({ page: 1, limit: 2 });
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('X-API-KEY'),
			),
		).toEqual([`${key}`, 'stored-detrack-connection']);
	} finally {
		db.cleanup();
	}
});

it.each(examples)(
	'$id parses its documented success response',
	({ id, body }) => {
		expect(getDetrackOutputSchema(id).safeParse(body).success).toBe(true);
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

it('continues listing jobs using the next listed page', async () => {
	const first = {
		data: [{ id: 'parcel-1' }],
		links: { next: 'https://app.detrack.com/api/v2/dn/jobs?page=2&limit=1' },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(first))
		.mockResolvedValueOnce(
			response({ data: [{ id: 'parcel-2' }], links: { next: null } }),
		);
	await expect(
		createDetrackOperation('jobs.list')(ctx, { page: 1, limit: 1 }),
	).resolves.toEqual(first);
	await createDetrackOperation('jobs.list')(ctx, { page: 2, limit: 1 });
	expect(fetch.mock.calls[1]?.[0]).toBe(first.links.next);
});

it('wraps a create in data and filters signed links from the returned job', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				data: {
					id: 'parcel-1',
					signature_file_url:
						'https://proof.example.com/signature.png?Signature=temporary',
					verification_code: 862451,
				},
			},
			201,
		),
	);
	const args = {
		data: {
			do_number: 'DELIVERY-102',
			date: '2026-12-14',
			address_2: '12 Sample Street',
			primary_job_status: 'in transit',
		},
	};
	await expect(
		createDetrackOperation('jobs.create')(ctx, args),
	).resolves.toEqual({ data: { id: 'parcel-1' } });
	expect(fetch).toHaveBeenCalledWith(
		'https://app.detrack.com/api/v2/dn/jobs',
		expect.objectContaining({
			method: 'POST',
			body: JSON.stringify(args),
		}),
	);
});

it('requires a full address or address line before creating a job', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createDetrackOperation('jobs.create')(ctx, {
			data: { do_number: 'DELIVERY-102', date: '2026-12-14' },
		}),
	).rejects.toThrow(/address/);
	expect(fetch).not.toHaveBeenCalled();
});

it('sends the documented delete and parses a bodyless 204', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(null, 204));
	await expect(
		createDetrackOperation('jobs.delete')(ctx, { do_number: 'DELIVERY-102' }),
	).resolves.toMatchObject({ success: true, status: 204 });
	expect(fetch).toHaveBeenCalledWith(
		'https://app.detrack.com/api/v2/dn/jobs/delete?do_number=DELIVERY-102',
		expect.objectContaining({ method: 'DELETE' }),
	);
});

it('retains a vendor validation error without echoing API credentials or addresses', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				code: 'invalid_data',
				message: 'Rejected 12 Sample Street with token 862451',
			},
			422,
		),
	);
	await expect(
		createDetrackOperation('jobs.create')(
			{ ...ctx, key: '862451' },
			{
				data: {
					do_number: 'DELIVERY-102',
					date: '2026-12-14',
					address: '12 Sample Street',
				},
			},
		),
	).rejects.toMatchObject({
		status: 422,
		message:
			'Detrack HTTP 422: invalid_data: Rejected [REDACTED] with token [REDACTED]',
	});
});

it('allows a route plan to continue asynchronously without resending the request', async () => {
	const route = { name: 'Sample route', date: '2026-12-14', jobs: [] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(route, 202));
	await expect(
		createDetrackOperation('routes.plan')(ctx, {
			data: {
				name: 'Sample route',
				date: '2026-12-14',
				vehicles: ['Vehicle 1'],
				job_ids: ['parcel-1'],
			},
		}),
	).resolves.toEqual(route);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('downloads PDF bytes and sends an explicit format', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('%PDF-1.7\n', {
			headers: { 'Content-Type': 'application/pdf' },
		}),
	);
	await expect(
		createDetrackOperation('jobs.downloadDocument')(ctx, {
			do_number: 'DELIVERY-102',
		}),
	).resolves.toMatchObject({
		filename: 'detrack-document.pdf',
		contentType: 'application/pdf',
		byteLength: 9,
	});
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://app.detrack.com/api/v2/dn/jobs/export?do_number=DELIVERY-102&format=pdf',
	);
});

it('rejects incomplete route settings before replacing a plan', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const plan = createDetrackOperation('routes.plan');
	const base = {
		name: 'Sample route',
		date: '2026-12-14',
		vehicles: ['Vehicle 1'],
		job_ids: ['parcel-1'],
	};
	await expect(
		plan(ctx, { data: { ...base, manual_time_windows: true } }),
	).rejects.toThrow('time_window_from');
	await expect(
		plan(ctx, { data: { ...base, manual_depot: true } }),
	).rejects.toThrow('depot_location');
	expect(fetch).not.toHaveBeenCalled();
});

it('rejects a malformed completed route envelope', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ data: 'unexpected' }));
	await expect(
		createDetrackOperation('routes.plan')(ctx, {
			data: {
				name: 'Sample route',
				date: '2026-12-14',
				vehicles: ['Vehicle 1'],
				job_ids: ['parcel-1'],
			},
		}),
	).rejects.toThrow('Detrack routes.plan response did not match');
});

it('allows clearing a contractor group and returns customer reference numbers', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({ data: { id: 'job-1', account_number: 'customer-ref' } }),
		);
	const job = await createDetrackOperation('jobs.update')(ctx, {
		do_number: 'DELIVERY-102',
		data: { pick_up_contractor_group: null, delivery_contractor_group: null },
	});
	expect(job).toMatchObject({ data: { account_number: 'customer-ref' } });
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toMatchObject({
		data: { pick_up_contractor_group: null, delivery_contractor_group: null },
	});
});

it('clamps contact and vehicle-check limit to the documented maximum', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ data: [] }))
		.mockResolvedValueOnce(response({ data: [] }));
	await createDetrackOperation('contacts.list')(ctx, { limit: 101 });
	await createDetrackOperation('vehicleChecks.list')(ctx, { limit: 200 });
	expect(
		fetch.mock.calls.map(([url]) =>
			new URL(String(url)).searchParams.get('limit'),
		),
	).toEqual(['100', '100']);
});

it('redacts a short recipient name and preserves HTTP status for malformed Unicode', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				message: 'Rejected recipient Li on aisle A\ud800B',
			},
			422,
		),
	);
	await expect(
		createDetrackOperation('contacts.create')(ctx, {
			data: { deliver_to_collect_from: 'Li', address: 'aisle A\ud800B' },
		}),
	).rejects.toMatchObject({
		status: 422,
		message: 'Detrack HTTP 422: Rejected recipient [REDACTED] on [REDACTED]',
	});
});

it('bounds traversal through deeply nested vendor diagnostics', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('['.repeat(4000) + '"inner"' + ']'.repeat(4000), {
			status: 422,
		}),
	);
	await expect(
		createDetrackOperation('contacts.list')(ctx, {}),
	).rejects.toMatchObject({ status: 422, message: 'Detrack HTTP 422' });
});

it('keeps exact job locations out of the provider error', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				message: 'Coordinates 1.361772 and 103.886441 were rejected',
			},
			422,
		),
	);
	await expect(
		createDetrackOperation('jobs.update')(ctx, {
			do_number: 'DELIVERY-102',
			data: { address_lat: 1.361772, address_lng: 103.886441 },
		}),
	).rejects.toMatchObject({
		status: 422,
		message:
			'Detrack HTTP 422: Coordinates [REDACTED] and [REDACTED] were rejected',
	});
});
