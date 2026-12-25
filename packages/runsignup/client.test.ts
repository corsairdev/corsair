import { connect } from './connect-test-helper';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const ready = connect({ permissions: { mode: 'open' } }).then(
	(app) => app.runsignup.api,
);
const answer = (body: object) =>
	mock.mockResolvedValueOnce(Response.json(body));
const failure = (call: Promise<object | null>) =>
	call.then(
		() => new Error('no failure'),
		(error: Error & { status?: number }) => error,
	);

// Answers of the live API on 25 December 2026. Every one came with status 200.
it.each([
	[{ error: { error_code: 7, error_msg: 'Permission Denied' } }, 403, '7'],
	[{ error: { error_code: 201, error_msg: 'Race not found.' } }, 404, '201'],
	[{ error: { error_code: 14, error_msg: 'Request throttled.' } }, 429, '14'],
	[{ error: { error_code: 17, error_msg: 'Invalid' } }, 403, 'callerToken'],
])('gives %j the status it means', async (body, status, words) => {
	const api = await ready;
	mock.mockImplementation(async () => Response.json(body));
	const error = await failure(
		api.races.setSafeSync({ race_id: 1, safe_sync_enabled: 'T' }),
	);
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('names the fields a newer method misses, without repeating its sentence', async () => {
	const api = await ready;
	mock.mockImplementation(async () =>
		Response.json({
			exception: 'There was an error with your request.',
			details: [
				{
					code: 'field_required',
					message: 'GET field “page” is required for ann@example.com.',
				},
			],
		}),
	);
	const error = await failure(api.volunteers.list({ race_id: 1 } as never));
	expect(error.message).not.toContain('ann@');
	mock.mockClear();
	const change = await failure(
		api.volunteers.update({ race_id: 1, volunteers: [{ assignment_id: 1 }] }),
	);
	expect(change.message).toContain('field_required');
	expect(change.message).toContain('Check page.');
	expect(change.message).not.toContain('ann@');
});

it('sends the request as one JSON text, with the caller credentials when there are any', async () => {
	const app = await connect({
		permissions: { mode: 'open' },
		callerToken: 'caller',
		callerSecret: 'password',
	});
	answer({ participants: [{ registration_id: 123 }] });
	await app.runsignup.api.participants.delete({
		race_id: 1,
		registrations: [{ registration_id: 123 }],
	});
	const [address, init] = mock.mock.calls[0]!;
	const url = new URL(String(address));
	expect(Object.fromEntries(url.searchParams)).toEqual({
		rsu_api_reg: 'caller',
		format: 'json',
	});
	expect(new Headers(init?.headers).get('X-RSU-API-REG-SECRET')).toBe(
		'password',
	);
	expect(Object.fromEntries(init?.body as URLSearchParams)).toEqual({
		request_format: 'json',
		request: '{"registrations":[{"registration_id":123}]}',
	});
	const api = await ready;
	answer({ participants: [{ registration_id: 123 }] });
	await api.participants.delete({
		race_id: 1,
		registrations: [{ registration_id: 123 }],
	});
	const [plain, bare] = mock.mock.calls[1]!;
	expect(String(plain)).not.toContain('rsu_api_reg');
	expect(new Headers(bare?.headers).has('X-RSU-API-REG-SECRET')).toBe(false);
});

it('never has more than two calls on the way', async () => {
	const api = await ready;
	let busy = 0;
	let most = 0;
	mock.mockImplementation(async (address) => {
		busy++;
		most = Math.max(most, busy);
		await new Promise((resolve) => setTimeout(resolve, 5));
		busy--;
		// One call fails, and still gives its place to the next.
		if (String(address).includes('/race/3')) throw new Error('offline');
		return Response.json({ race: { race_id: 1 } });
	});
	const done = await Promise.allSettled(
		[1, 2, 3, 4, 5, 6].map((race_id) => api.races.get({ race_id })),
	);
	expect(most).toBe(2);
	expect(done.map(({ status }) => status)).toEqual([
		'fulfilled',
		'fulfilled',
		'rejected',
		'fulfilled',
		'fulfilled',
		'fulfilled',
	]);
});

it('counts calls with a renewed token in the same line', async () => {
	const { send } = await import('./client');
	let busy = 0;
	let most = 0;
	mock.mockImplementation(async () => {
		most = Math.max(most, ++busy);
		await new Promise((resolve) => setTimeout(resolve, 5));
		busy--;
		return Response.json({ timers: [] });
	});
	await Promise.all(
		['old', 'old', 'new', 'new'].map((token) =>
			send(JSON.stringify({ token, lane: 'default' }), 'users.listTimers', {}),
		),
	);
	expect(most).toBe(2);
});

it('takes a refusal that comes only as a list of details for a refusal', async () => {
	// A client of its own, because its token is renewed here.
	const { api } = (await connect({ permissions: { mode: 'open' } })).runsignup;
	mock.mockImplementation(async (address) =>
		String(address).includes('refresh-token')
			? Response.json({ access_token: 'next', expires_in: 60 })
			: Response.json({ details: [{ code: 'auth_failure', message: 'a' }] }),
	);
	await expect(
		api.resultSets.hide({
			race_id: 1,
			event_id: 2,
			individual_result_set_id: 3,
		}),
	).rejects.toMatchObject({ status: 401 });
});

it('takes every gender and kind of pace', async () => {
	const api = await ready;
	for (const gender of ['F', 'M', 'X']) {
		answer({ participants: [] });
		await api.participants.save({
			race_id: 1,
			event_id: 2,
			restrict_potential_dup: 'T',
			participants: [
				{ user: { first_name: 'Sam', last_name: 'Example', gender } },
			],
		});
	}
	for (const pace_type of ['T', 't', 'M', 'K', 'N'] as const) {
		answer({ individual_result_set_id: 1 });
		await api.resultSets.create({
			race_id: 1,
			event_id: 2,
			individual_result_set_name: 'Live',
			public_results: 'F',
			disable_notifications: 'T',
			alt_event_ids: [],
			pace_type,
		});
	}
	expect(mock).toHaveBeenCalledTimes(8);
});

// The calls are wrong on purpose, so the typed inputs are left aside.
type Loose = Record<string, Record<string, (args: object) => Promise<object>>>;
const set = { race_id: 1, event_id: 2, individual_result_set_id: 3 };
it.each([
	['notifications.setSetting', { race_id: 1 }],
	['races.setSafeSync', { race_id: 1 }],
	['results.clearAllExcept', { ...set, registration_ids: [] }],
	['results.clearFor', { ...set, registration_ids: [] }],
	['participants.delete', { race_id: 1, registrations: [] }],
	['registration.saveQuestions', { race_id: 1, questions: [{}] }],
	[
		'resultSets.create',
		{ race_id: 1, event_id: 2, individual_result_set_name: 'Live' },
	],
	['results.importCsv', { race_id: 1, event_id: 2, csv: 'a' }],
	['teams.save', { race_id: 1, event_ids: '2' }],
	[
		'virtualRaces.deleteActivity',
		{ race_id: 1, event_id: 2, registration_id: 3 },
	],
	[
		'virtualRaces.deleteActivity',
		{
			race_id: 1,
			event_id: 2,
			registration_id: 3,
			bib_num: 4,
			tally_split_num: 1,
		},
	],
	[
		'participants.list',
		{ race_id: 1, event_id: 2, modified_after_timestamp: 1766600000000 },
	],
])('%s refuses %j', async (id, args) => {
	const api = (await ready) as unknown as Loose;
	const [group, verb] = id.split('.');
	await expect(api[group!]![verb!]!(args)).rejects.toThrow('Invalid RunSignup');
	expect(mock).not.toHaveBeenCalled();
});
