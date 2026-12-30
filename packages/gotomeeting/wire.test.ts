import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { decode, send, sendAuthorized } from './client';
import { endpointSchemas, endpoints } from './endpoints';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';
import examples from './examples.json';
import { gotomeeting } from './index';
import cases from './wire.json';

type Id = keyof typeof routes;
// A fixture may represent any of the routes and the test only provides its bound key.
type Handler = (ctx: { key: string }, args: unknown) => Promise<unknown>;
afterEach(() => jest.restoreAllMocks());
it.each(cases)('$id sends the documented request', async (row) => {
	const [group, verb] = row.id.split('.');
	// The fixture selects the group and operation dynamically.
	const op = (endpoints as unknown as Record<string, Record<string, Handler>>)[
		group!
	]![verb!]!;
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		row.id === 'trainingRecordings.downloadUrl'
			? new Response(null, {
					status: 302,
					headers: { location: String(row.response) },
				})
			: row.response === null
				? new Response(null, { status: 204 })
				: Response.json(row.response),
	);
	const call = op({ key: 'bound' }, row.args);
	await expect(call).resolves.toEqual(row.response);
	expect(mock).toHaveBeenCalledTimes(1);
	const [url, init] = mock.mock.calls[0]!;
	expect(String(url)).toEqual(row.url);
	expect(init?.method).toEqual(row.method);
	const headers = new Headers(init?.headers);
	expect(headers.get('authorization')).toBe('Bearer bound');
	expect(headers.get('accept')).toBe('application/json');
	if (row.method !== 'GET')
		expect(headers.get('content-type')).toBe('application/json');
	expect(init?.body ? decode(String(init.body)) : undefined).toEqual(
		'body' in row.args ? row.args.body : undefined,
	);
});
it.each(examples)(
	'validates the documented $id response %#',
	({ id, value }) => {
		const result = endpointSchemas[id as Id].output.safeParse(value);
		if (!result.success)
			throw new Error(JSON.stringify(result.error.issues.slice(0, 3)));
		expect(result.success).toBe(true);
	},
);
const read = 'identity.me' as const;
const write = 'meetings.create' as const;
it('refuses control bytes before touching the network', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(send('bad\nkey', read, {})).rejects.toThrow('auth-missing');
	expect(mock).not.toHaveBeenCalled();
});
it.each([
	[429, '1', 3],
	[429, '75', 0],
	[503, '0', 0],
] as const)(
	'keeps status and delay for %s with %s seconds',
	async (status, delay, retries) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json(
					{ error_code: 'UPSTREAM_ERROR', message: 'private' },
					{ status, headers: { 'Retry-After': delay } },
				),
			);
		for (const id of [read, write]) {
			const err = await send('bound', id, {}).catch((e) => e);
			expect(err).toBeInstanceOf(ApiError);
			if (!(err instanceof ApiError)) throw err;
			expect(err.status).toBe(status);
			expect(err.message).toContain('UPSTREAM_ERROR');
			expect(err.message).not.toContain('private');
			expect((await errorHandlers.RATE_LIMIT.handler(err)).maxRetries).toEqual(
				id === read ? retries : 0,
			);
			if (status === 503 && id === write)
				expect(err.message).toContain('before retrying');
		}
	},
);
it('retries a rejected write once and never an uncertain outcome', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}, { status: 401 }));
	const refresh = jest.fn(async () => 'new');
	await expect(
		sendAuthorized({ key: 'old', _refreshAuth: refresh }, write, {}),
	).rejects.toMatchObject({ status: 401 });
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(fetch).toHaveBeenCalledTimes(2);
	fetch.mockRejectedValueOnce(new Error('private'));
	await expect(
		sendAuthorized({ key: 'old', _refreshAuth: refresh }, write, {}),
	).rejects.toThrow('before retrying');
	expect(fetch).toHaveBeenCalledTimes(3);
});
it.each(['oauth_2', 'managed'] as const)(
	'uses only a stored Hub token on %s reads',
	async (authType) => {
		const db = createTestDatabase();
		try {
			await createIntegrationAndAccount(db.db, 'gotomeeting', 'default');
			const app = createCorsair({
				plugins: [gotomeeting({ authType, ...{ key: 'ignored' } })],
				database: db.db,
				kek: randomBytes(32).toString('base64'),
				hub: {
					apiUrl: 'https://hub.test',
					projectApiKey: 'mock-project',
					signingSecret: 'mock-secret',
				},
			});
			const account = app.gotomeeting;
			await app.keys.gotomeeting.issue_new_dek();
			await account.keys.issue_new_dek();
			await account.keys.set_access_token('stored');
			await account.keys.set_expires_at(String(Date.now() + 3600000));
			const mock = jest
				.spyOn(globalThis, 'fetch')
				.mockImplementation(async () =>
					Response.json({ id: '710161738256079372' }),
				);
			await account.api.identity.me({});
			expect(
				new Headers(mock.mock.calls[0]![1]?.headers).get('authorization'),
			).toBe('Bearer stored');
		} finally {
			db.cleanup();
		}
	},
);
it('round trips 64-bit IDs without rounding or changing text that looks numeric', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(
				'{"id":710161738256079372,"name":{"givenName":"710161738256079372"}}',
			),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(Response.json({ registrantKey: '1' }));
	const me = endpointSchemas['identity.me'].output.parse(
		await send('bound', 'identity.me', {}),
	);
	expect(me.id).toBe('710161738256079372');
	expect(me.name?.givenName).toBe(me.id);
	await send('bound', 'trainings.replaceOrganizers', {
		organizerKey: me.id,
		trainingKey: '23',
		body: { organizers: [me.id] },
	});
	expect(mock.mock.calls[1]?.[1]?.body).toBe(
		'{"organizers":[710161738256079372]}',
	);
	await send('bound', 'registrants.register', {
		organizerKey: me.id,
		webinarKey: 1,
		body: {
			firstName: 'Alex',
			lastName: 'Lee',
			email: 'a@example.org',
			responses: [{ questionKey: me.id, responseText: '"1"' }],
		},
	});
	expect(String(mock.mock.calls[2]?.[1]?.body)).toContain(
		'"questionKey":710161738256079372',
	);
	expect(new Headers(mock.mock.calls[2]?.[1]?.headers).get('accept')).toBe(
		'application/json',
	);
});
it('keeps access and notifications behind approval', () => {
	expect(routes['meetings.create'].riskLevel).toBe('write');
	const body = {
		subject: 'Class',
		starttime: '2027-02-01T14:00:00Z',
		endtime: '2027-02-01T15:00:00Z',
		conferencecallinfo: 'VoIP',
		meetingtype: 'scheduled',
		passwordrequired: true,
	};
	expect(
		endpointSchemas['meetings.create'].input.safeParse({
			body: { ...body, coorganizerKeys: ['12'] },
		}).success,
	).toBe(false);
	for (const id of [
		'meetings.cancel',
		'meetings.createWithCoorganizers',
		'trainings.cancel',
		'registrants.register',
		'webinars.cancel',
		'panelists.invite',
		'coorganizers.resendInvitation',
		'trainingRegistrants.register',
	] as const)
		expect(routes[id].riskLevel).toBe('destructive');
});
it('accepts paged or unpaged registrants, refuses absent lists and rejects insecure downloads', async () => {
	const out = endpointSchemas['registrants.list'].output;
	expect(
		out.safeParse({ data: [], page: 0, limit: 10, total: 0 }).success,
	).toBe(true);
	expect(out.safeParse([]).success).toBe(true);
	expect(out.safeParse({}).success).toBe(false);
	expect(
		endpointSchemas['webinars.list'].output.safeParse({ _embedded: {} })
			.success,
	).toBe(false);
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response(null, {
			status: 302,
			headers: { location: 'http://example.org/download' },
		}),
	);
	await expect(
		send('key', 'trainingRecordings.downloadUrl', {}),
	).rejects.toThrow('secure recording');
});
it('returns a fixed GoTo error code and keeps message text private', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ errorCode: 'InvalidRequest', description: 'attendee@example.org' },
				{ status: 400 },
			),
		)
		.mockResolvedValueOnce(
			Response.json({ errorCode: 'TIMEOUT', description: 'private' }),
		);
	await expect(send('bound', 'registrants.register', {})).rejects.toThrow(
		'InvalidRequest',
	);
	await expect(send('bound', 'registrants.register', {})).rejects.toThrow(
		'before retrying',
	);
});
