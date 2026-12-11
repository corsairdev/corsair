import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import {
	createJibbleOperation,
	getJibbleOutputSchema,
	JIBBLE_OPERATION_IDS,
} from './endpoints';
import { JibbleManifestSchema } from './endpoints/manifest';
import type { JibbleOperationId } from './endpoints/operation-types';
import type { JibbleContext } from './index';
import { jibble } from './index';
import manifest from './jibble-manifest.json';
import type { Echo } from './privacy';
import { collectEcho, maskOutput, scrubText } from './privacy';
import contracts from './reference-fixtures.json';

const token = 'mock-jibble-access';
const ctx = { key: token } as JibbleContext;
const minted = (value = token) =>
	Response.json({
		access_token: value,
		expires_in: 3600,
		token_type: 'Bearer',
	});

it('validates the operation manifest and tests every documented operation', () => {
	expect(JibbleManifestSchema.safeParse(manifest).success).toBe(true);
	expect(contracts.map(({ id }) => id).sort()).toEqual(
		[...JIBBLE_OPERATION_IDS].sort(),
	);
});

it('sends the automatic clock-out time as a timestamp', async () => {
	const id = '3bfaa111-12a1-4257-a898-2ba5fe18cd30';
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id }, { status: 201 }));
	const input = {
		id,
		personId: 'fbb1572e-e9fc-46bc-9d28-c28828a61400',
		clientType: 'Web',
		autoClockOutTime: '2026-12-11T22:35:45Z',
	};
	await createJibbleOperation('timeEntries.clockIn')(ctx, input);
	expect(JSON.parse(String(send.mock.calls[0]?.[1]?.body))).toEqual({
		...input,
		type: 'In',
	});
});

it('sends fractional latitude when creating a location and clocking in', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}, { status: 201 }))
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	const coordinates = { latitude: 37.5, longitude: -122.25 };
	const location = { name: 'Fixture location', coordinates };
	const clockIn = {
		id: '3bfaa111-12a1-4257-a898-2ba5fe18cd30',
		personId: 'fbb1572e-e9fc-46bc-9d28-c28828a61400',
		clientType: 'Web',
		coordinates,
	};

	await createJibbleOperation('locations.create')(ctx, location);
	await createJibbleOperation('timeEntries.clockIn')(ctx, clockIn);

	expect(JSON.parse(String(send.mock.calls[0]?.[1]?.body))).toEqual(location);
	expect(JSON.parse(String(send.mock.calls[1]?.[1]?.body))).toEqual({
		...clockIn,
		type: 'In',
	});
});

it('sends the documented hourly leave interval with its start date', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}, { status: 201 }));
	const input = {
		startDate: '2026-12-11',
		personId: 'fbb1572e-e9fc-46bc-9d28-c28828a61400',
		policyId: '3bfaa111-12a1-4257-a898-2ba5fe18cd30',
		startTime: '2026-12-11T09:00:00.000+00:00',
	};
	const create = createJibbleOperation('timeOff.create');
	await expect(create(ctx, input)).rejects.toThrow(
		'both startTime and endTime',
	);
	expect(send).not.toHaveBeenCalled();
	const interval = { ...input, endTime: '2026-12-11T13:00:00.000+00:00' };
	await create(ctx, interval);
	expect(JSON.parse(String(send.mock.calls[0]?.[1]?.body))).toEqual(interval);
});

it.each(contracts)(
	'sends the Postman wire contract for $id',
	async (contract) => {
		const sample = contract.responses[0];
		if (!sample) throw new Error('Expected a response for the operation');
		const [status, value] = sample;
		if (typeof status !== 'number')
			throw new Error('Expected a response status');
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				value === null
					? new Response(null, { status })
					: Response.json(value, { status }),
			);
		const op = createJibbleOperation(contract.id as JibbleOperationId) as (
			ctx: JibbleContext,
			args: object,
		) => Promise<unknown>;
		const result = await op(ctx, contract.args);
		const [url, init] = send.mock.calls[0] ?? [];
		const parsed = new URL(String(url));
		expect(parsed.hostname).toBe(`${contract.site}.prod.jibble.io`);
		expect(decodeURIComponent(parsed.pathname)).toBe(contract.path);
		expect(init?.method).toBe(contract.method);
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			`Bearer ${token}`,
		);
		for (const [key, expected] of Object.entries(contract.query)) {
			expect(parsed.searchParams.getAll(key)).toEqual(
				(Array.isArray(expected) ? expected : [expected]).map(String),
			);
		}
		expect([...new Set(parsed.searchParams.keys())].sort()).toEqual(
			Object.keys(contract.query).sort(),
		);
		expect(init?.body ? JSON.parse(String(init.body)) : {}).toEqual(
			contract.body,
		);
		expect(result).toEqual(
			value === null ? { ok: true, status } : maskOutput(value, token),
		);
	},
);

it('parses each published successful response', () => {
	const failures = contracts.flatMap(({ id, responses }) =>
		responses
			.filter(
				([, value]) =>
					value !== null &&
					!getJibbleOutputSchema(id).safeParse(maskOutput(value, token))
						.success,
			)
			.map(() => id),
	);
	expect(failures).toEqual([]);
});

it('uses OAuth client credentials and queries the next People page with OData keys', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(minted())
		.mockResolvedValueOnce(
			Response.json({
				value: [{ fullName: 'John Doe' }],
				'@odata.nextLink':
					'https://workspace.prod.jibble.io/v1/People?$skip=5&$top=5',
			}),
		)
		.mockResolvedValueOnce(Response.json({ value: [] }));
	const api = createCorsair({
		plugins: [jibble({ clientId: 'mock-client', clientSecret: 'mock-secret' })],
	}).jibble.api;
	await expect(
		api.members.list({ top: 5, skip: 0, filter: "role eq 'Member'" }),
	).resolves.toMatchObject({
		'@odata.nextLink': expect.stringContaining('$skip=5'),
	});
	await api.members.list({ top: 5, skip: 5, filter: "role eq 'Member'" });
	expect(
		send.mock.calls.map(([url, init]) => [
			new URL(String(url)).origin + new URL(String(url)).pathname,
			init?.method,
		]),
	).toEqual([
		['https://identity.prod.jibble.io/connect/token', 'POST'],
		['https://workspace.prod.jibble.io/v1/People', 'GET'],
		['https://workspace.prod.jibble.io/v1/People', 'GET'],
	]);
	expect(
		Object.fromEntries(
			new URLSearchParams(String(send.mock.calls[0]?.[1]?.body)),
		),
	).toEqual({
		client_id: 'mock-client',
		client_secret: 'mock-secret',
		grant_type: 'client_credentials',
	});
	expect(
		new URL(String(send.mock.calls[2]?.[0])).searchParams.get('$skip'),
	).toBe('5');
});

it('removes face templates from member results and rejects biometric field selection', async () => {
	const member = {
		id: 'fixture-member',
		'IPersonSetting/Embedding': 'mock-template',
		'IFaceDataSettings/Embeddings': ['mock-template'],
		'IFaceDataSettings/Embeddings@odata.type': '#Collection(String)',
		settings: { Embedding: 'mock-template', Embeddings: ['mock-template'] },
	};
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ value: [member] }));
	const list = createJibbleOperation('members.list');

	await expect(list(ctx, {})).resolves.toEqual({
		value: [{ id: member.id, settings: {} }],
	});
	for (const field of [
		'IPersonSetting/Embedding',
		'IFaceDataSettings/Embeddings',
	]) {
		await expect(list(ctx, { select: field })).rejects.toThrow(
			'restricted field',
		);
	}
	expect(send).toHaveBeenCalledTimes(1);
});

it('returns a populated OData calendar page', async () => {
	const page = {
		value: [{ id: 'fixture-calendar', name: 'Fixture calendar' }],
		'@odata.count': 1,
		'@odata.nextLink': 'https://workspace.prod.jibble.io/v1/Calendars?$skip=1',
	};
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(page));

	await expect(
		createJibbleOperation('calendars.list')(ctx, { count: true, top: 1 }),
	).resolves.toEqual(page);
	expect(send).toHaveBeenCalledWith(
		'https://workspace.prod.jibble.io/v1/Calendars?%24count=true&%24top=1',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('deletes a holiday with an OData UUID key and treats a 204 as success', async () => {
	const id = '56dcc932-43fc-435e-b449-1be8dfd03c70';
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		createJibbleOperation('holidays.delete')(ctx, { holidayId: id }),
	).resolves.toEqual({ ok: true, status: 204 });
	expect(send).toHaveBeenCalledWith(
		`https://workspace.prod.jibble.io/v1/CalendarDays(${id})`,
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('puts the archived status in the PATCH body without replaying the write', async () => {
	const id = '4055ee3d-b2a1-45b2-add4-0363a71edee6';
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error: { code: 'InternalError', message: 'Request failed.' } },
				{ status: 500 },
			),
		);
	await expect(
		createJibbleOperation('timeEntries.archive')(ctx, {
			timeEntryId: id,
			status: 'Archived',
		}),
	).rejects.toMatchObject({ status: 500 });
	expect(send).toHaveBeenCalledTimes(1);
	expect(send).toHaveBeenCalledWith(
		`https://time-tracking.prod.jibble.io/v1/TimeEntries/${id}`,
		expect.objectContaining({ method: 'PATCH', body: '{"status":"Archived"}' }),
	);
});

it('rejects an invalid fixed schedule without sending it', async () => {
	await expect(
		createJibbleOperation('schedules.create')(ctx, {
			name: 'Morning schedule',
			workArrangement: 'Fixed',
			daySchedules: [{ day: 'Monday', duration: 'PT8H' }],
		}),
	).rejects.toThrow('Fixed days require from and to');
});

it.each(['', ' '])(
	'skips blank ordinary and credential echo values (%p)',
	(blank) => {
		const values: Echo[] = [];
		collectEcho(blank, {}, 'masterPinCode', values);
		collectEcho(blank, {}, 'note', values);
		expect(values).toEqual([]);
		expect(
			scrubText('Enter a valid value.', [{ text: blank, exact: false }]),
		).toBe('Enter a valid value.');
	},
);

it('uses stored credentials first and remints when one saved field changes', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'jibble');
		const corsair = createCorsair({
			plugins: [
				jibble({
					clientId: 'fallback-client',
					clientSecret: 'fallback-secret',
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const connection = corsair.jibble;
		await connection.keys.issue_new_dek();
		const reply = () => Response.json({ value: [] });
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(minted())
			.mockResolvedValueOnce(reply())
			.mockResolvedValueOnce(minted())
			.mockResolvedValueOnce(reply())
			.mockResolvedValueOnce(minted())
			.mockResolvedValueOnce(reply());
		await connection.api.positions.list({});
		await connection.keys.set_client_id('stored-client');
		await connection.api.positions.list({});
		await connection.keys.set_client_secret('stored-secret');
		await connection.api.positions.list({});
		expect(
			[0, 2, 4].map((index) =>
				Object.fromEntries(
					new URLSearchParams(String(send.mock.calls[index]?.[1]?.body)),
				),
			),
		).toEqual([
			{
				client_id: 'fallback-client',
				client_secret: 'fallback-secret',
				grant_type: 'client_credentials',
			},
			{
				client_id: 'stored-client',
				client_secret: 'fallback-secret',
				grant_type: 'client_credentials',
			},
			{
				client_id: 'stored-client',
				client_secret: 'stored-secret',
				grant_type: 'client_credentials',
			},
		]);
	} finally {
		db.cleanup();
	}
});
