import { ApiError } from 'corsair/http';
import { send, sendAuthorized } from './client';
import { endpointSchemas, endpoints } from './endpoints';
import { subscribe } from './subscriptions';

type Call = Parameters<typeof send>[1];
const invalid = () =>
	Response.json(
		{ int_err_code: 'InvalidToken', msg: 'private detail' },
		{ status: 403 },
	);
const reply = (value: object) => Response.json(value);
afterEach(() => jest.restoreAllMocks());

it.each([
	['a read', 'meetings.upcoming', false],
	['a change', 'registrants.register', false],
	['webhook setup', 'webinarHooks.list', true],
] as const)(
	'reports GoTo’s 403 for a dead token as a sign-in failure on %s',
	async (_, id, setup) => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(async () => invalid());
		const error = await send('dead', id as Call, {}, setup).catch((e) => e);
		expect(error).toBeInstanceOf(ApiError);
		if (!(error instanceof ApiError)) throw error;
		// Core renews reads on 401, so this is the status it has to see.
		expect(error.status).toBe(401);
		expect(error.message).toContain('403 InvalidToken');
		expect(error.message).not.toContain('private');
	},
);

it('renews once and resends a change that GoTo refused for its token', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async () => invalid())
		.mockImplementation(async () => reply({ registrantKey: '1' }));
	const refresh = jest.fn(async () => 'fresh');
	await sendAuthorized(
		{ key: 'dead', _refreshAuth: refresh },
		'registrants.register',
		{ organizerKey: '1', webinarKey: '2', body: {} },
	);
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(fetch).toHaveBeenCalledTimes(2);
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Bearer fresh');
});

it('keeps any other 403 as a refusal with its reason', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({ int_err_code: 'NoPermission' }, { status: 403 }),
		);
	const refresh = jest.fn(async () => 'fresh');
	await expect(
		sendAuthorized(
			{ key: 'k', _refreshAuth: refresh },
			'registrants.register',
			{},
		),
	).rejects.toMatchObject({ status: 403 });
	await expect(send('k', 'registrants.register', {})).rejects.toThrow(
		'NoPermission',
	);
	expect(refresh).not.toHaveBeenCalled();
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('never touches the app’s signing key in a one-click connection', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => reply({ value: 'app-wide' }));
	const run = endpoints.webinarHooks.createSigningKey;
	const input = { body: {} } as Parameters<typeof run>[1];
	const as = (authType: string) =>
		// Only the two fields this operation reads.
		({ key: 'k', options: { authType } }) as unknown as Parameters<
			typeof run
		>[0];
	await expect(run(as('managed'), input)).rejects.toThrow('your own GoTo app');
	expect(fetch).not.toHaveBeenCalled();
	await run(as('oauth_2'), input);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it.each([
	['webinars.list', 'webinars'],
	['webinars.listForAccount', 'webinars'],
	['webinars.attendees', 'attendeeParticipationResponses'],
	['webinarSessions.list', 'sessionInfoResources'],
	['webinarSessions.listForOrganizer', 'sessionInfoResources'],
	['recordings.search', 'recordingAssets'],
	['recordings.searchForAccount', 'recordingAssets'],
] as const)(
	'reads an empty %s page as empty, and a page without a count as broken',
	async (id, list) => {
		const mock = jest.spyOn(globalThis, 'fetch');
		mock.mockImplementationOnce(async () =>
			reply({ page: { totalElements: 0 } }),
		);
		const empty = await send('k', id, {});
		expect(endpointSchemas[id].output.parse(empty)).toMatchObject({
			_embedded: { [list]: [] },
		});
		for (const value of [{}, { page: { totalElements: 3 } }]) {
			mock.mockImplementationOnce(async () => reply(value));
			expect(
				endpointSchemas[id].output.safeParse(await send('k', id, {})).success,
			).toBe(false);
		}
	},
);

it('leaves webhooks alone, without an alert, when no signing key is saved', async () => {
	await expect(
		subscribe({ key: 'k', authType: 'oauth_2' }, {
			target: 'https://example.org/hook',
			resource: '',
		} as Parameters<typeof subscribe>[1]),
	).rejects.toMatchObject({ code: 'not_supported' });
});

it.each(['webinars.create', 'webinars.schedule'] as const)(
	'%s takes a sequence by its recurrence and other types by their times',
	(id) => {
		const { input } = endpointSchemas[id];
		const accepts = (body: object) =>
			input.safeParse({
				organizerKey: '1',
				body: { subject: 'Course', ...body },
			}).success;
		// Values from GoTo's reference for "type".
		const slot = {
			startTime: '2012-06-12T16:00:00Z',
			endTime: '2012-06-12T17:00:00Z',
		};
		const sequence = {
			type: 'sequence',
			recurrenceStart: slot,
			recurrenceEnd: '2012-07-10',
			recurrencePattern: 'daily',
		};
		expect(accepts(sequence)).toBe(true);
		expect(accepts({ times: [slot] })).toBe(true);
		expect(accepts({ type: 'series', times: [slot, slot] })).toBe(true);
		expect(accepts({})).toBe(false);
		expect(accepts({ times: [] })).toBe(false);
		expect(accepts({ ...sequence, times: [slot] })).toBe(false);
		expect(accepts({ ...sequence, recurrenceEnd: undefined })).toBe(false);
		expect(accepts({ ...sequence, type: 'series' })).toBe(false);
		expect(accepts({ ...sequence, recurrencePattern: 'yearly' })).toBe(false);
	},
);

// Seen live: a trial account has no account key in its list of meetings.
it('accepts the empty text GoTo sends for a key it has none of', async () => {
	const meeting = {
		subject: 'Weekly',
		accountKey: '',
		organizerKey: '1',
		meetingId: 947208629,
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json([meeting]));
	// Only the key and the arguments are read here.
	const ctx = { key: 'k' } as never;
	await expect(endpoints.meetings.upcoming(ctx, {})).resolves.toEqual([
		meeting,
	]);
	await expect(
		endpoints.meetingReports.organizerUpcoming(ctx, { organizerKey: '1' }),
	).resolves.toEqual([meeting]);
	expect(
		endpointSchemas['registrants.list'].output.safeParse([
			{ registrantKey: '' },
		]).success,
	).toBe(true);
	// Without this one nothing else can be called, so it stays required.
	expect(
		endpointSchemas['identity.me'].output.safeParse({ id: '' }).success,
	).toBe(false);
});

it.each([
	[
		'meetings.upcoming',
		[{ subject: 'Private plan', passwordRequired: false }],
		' at 0.passwordRequired: expected string, received boolean',
	],
	['meetings.upcoming', null, ': expected array, received null'],
	[
		'meetings.upcoming',
		[{ meetingId: { private: 'Private plan' } }],
		' at 0.meetingId: expected string or number, received object',
	],
	[
		'meetings.upcoming',
		[
			{ subject: 'Private plan', passwordRequired: false, status: 1 },
			{ passwordRequired: true, meetingId: {} },
		],
		' at 0.passwordRequired: expected string, received boolean;' +
			' 0.status: expected string, received number;' +
			' 1.meetingId: expected string or number, received object',
	],
	// GoTo has two forms for these. The one the reply comes closest to counts.
	[
		'registrants.list',
		{ data: [{ email: 123, lastName: 'Private' }] },
		' at data.0.email: expected string, received number',
	],
	[
		'registrants.list',
		{ data: [{ email: 123, firstName: 456, lastName: 'Private' }] },
		' at data.0.email: expected string, received number;' +
			' data.0.firstName: expected string, received number',
	],
	[
		'meetings.get',
		[{ duration: {}, passwordRequired: false }],
		' at 0.duration: expected number or string, received object;' +
			' 0.passwordRequired: expected string, received boolean',
	],
	[
		'meetings.get',
		[{ duration: '60', passwordRequired: false }],
		' at 0.passwordRequired: expected string, received boolean',
	],
	[
		'meetings.get',
		[{ duration: {} }],
		' at 0.duration: expected number or string, received object',
	],
	[
		'registrants.list',
		'Private',
		': expected array or object, received string',
	],
] as const)(
	'names the field where a reply to %s differs, not its value',
	async (id, body, where) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json(body));
		const [group, name] = id.split('.') as ['meetings', 'get'];
		const error = await Promise.resolve(
			// Only the key and the arguments are read here.
			endpoints[group][name](
				{ key: 'k' } as never,
				{
					'meetings.upcoming': {},
					'meetings.get': { meetingId: '1' },
					'registrants.list': { organizerKey: '1', webinarKey: '2' },
				}[id] as never,
			),
			// unknown: a rejection has no declared type, and only its text is checked.
		).catch((e: unknown) => e);
		expect(String(error)).toContain(`${id} response${where}.`);
		expect(String(error)).not.toMatch(/private/i);
	},
);
