import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { centralstationcrm } from './index';

function crm() {
	return createCorsair({
		plugins: [
			centralstationcrm({
				accountName: 'accountname',
				key: 'mock-personal-key',
			}),
		],
	});
}

it('paginates people with page and perpage and uses Rails bracket filters', async () => {
	const corsair = crm();
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json([{ person: { id: 42, first_name: 'Jolly', name: 'Mäh' } }]),
		)
		.mockResolvedValueOnce(
			Response.json([{ person: { id: 324, name: 'Mäh' } }]),
		);
	for (const [page, expected] of [
		[1, 42],
		[2, 324],
	] as const) {
		const result = await corsair.centralstationcrm.api.people.list({
			page,
			perpage: 50,
			includes: 'companies tags',
			'filter[name]': { like: 'Mäh' },
		});
		expect(result[0]?.person?.id).toBe(expected);
	}
	for (const [index, [request, init]] of mock.mock.calls.entries()) {
		const url = new URL(String(request));
		expect(url.origin + url.pathname).toBe(
			'https://accountname.centralstationcrm.net/api/people',
		);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			page: String(index + 1),
			perpage: '50',
			includes: 'companies tags',
			'filter[name][like]': 'Mäh',
		});
		expect(init?.method).toBe('GET');
		expect(new Headers(init?.headers).get('X-apikey')).toBe(
			'mock-personal-key',
		);
	}
});

it('creates a vendor-shaped person record then deletes the chosen record', async () => {
	const corsair = crm();
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{
					person: {
						id: 42,
						first_name: 'Jolly',
						name: 'Mäh',
						country_code: 'de',
					},
				},
				{ status: 201 },
			),
		)
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	const person = { first_name: 'Jolly', name: 'Mäh', country_code: 'de' };
	await expect(
		corsair.centralstationcrm.api.people.create({ person }),
	).resolves.toMatchObject({ person: { id: 42 } });
	await expect(
		corsair.centralstationcrm.api.people.delete({ id: '42' }),
	).resolves.toEqual({ success: true });
	expect(
		mock.mock.calls.map(([url, init]) => [
			url,
			init?.method,
			init?.body === undefined ? undefined : JSON.parse(String(init.body)),
		]),
	).toEqual([
		[
			'https://accountname.centralstationcrm.net/api/people',
			'POST',
			{ person },
		],
		[
			'https://accountname.centralstationcrm.net/api/people/42',
			'DELETE',
			undefined,
		],
	]);
});

it('retains the documented search error code and description', async () => {
	const corsair = crm();
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: 'searchterm-missing',
				description:
					'a searchterm is missing. Please submit the desired search term',
			},
			{ status: 400 },
		),
	);
	await expect(
		corsair.centralstationcrm.api.people.search({}),
	).rejects.toMatchObject({
		message:
			'CentralStationCRM 400: a searchterm is missing. Please submit the desired search term (searchterm-missing)',
		status: 400,
	});
	expect(mock.mock.calls[0]?.[0]).toBe(
		'https://accountname.centralstationcrm.net/api/people/search',
	);
});

it('leaves the full validation reason intact for empty and space-only person fields', async () => {
	const corsair = crm();
	const body = {
		description: 'The record does not exist.',
		error: 'record-not-found',
	};
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async () => Response.json(body, { status: 404 }))
		.mockImplementationOnce(async () => Response.json(body, { status: 404 }));
	for (const value of ['', ' ']) {
		await expect(
			corsair.centralstationcrm.api.people.update({
				id: '42',
				person: { name: 'Mäh', first_name: value, background: value },
			}),
		).rejects.toMatchObject({
			message:
				'CentralStationCRM 404: The record does not exist. (record-not-found)',
		});
	}
	expect(mock).toHaveBeenCalledTimes(2);
});

it('uses default options for empty storage and prefers the stored key and account name', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'centralstationcrm', 'default');
		const corsair = createCorsair({
			plugins: [
				centralstationcrm({
					accountName: 'accountname',
					key: 'mock-inline-key',
				}),
			],
			database: db.db,
			kek: Buffer.alloc(32, 41).toString('base64'),
		});
		await corsair.keys.centralstationcrm.issue_new_dek();
		const account = corsair.centralstationcrm;
		await account.keys.issue_new_dek();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json([]));
		await account.api.people.list({});
		await account.keys.set_api_key('mock-stored-key');
		await account.api.people.list({});
		await account.keys.set_account_name('customer');
		await account.api.people.list({});
		expect(
			mock.mock.calls.map(([url, init]) => [
				url,
				new Headers(init?.headers).get('X-apikey'),
			]),
		).toEqual([
			[
				'https://accountname.centralstationcrm.net/api/people',
				'mock-inline-key',
			],
			[
				'https://accountname.centralstationcrm.net/api/people',
				'mock-stored-key',
			],
			['https://customer.centralstationcrm.net/api/people', 'mock-stored-key'],
		]);
	} finally {
		db.cleanup();
	}
});

it('returns global-search matches instead of dropping the JSON result', async () => {
	const matches = [{ person: { id: 42, name: 'Example' } }];
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(matches));
	await expect(
		crm().centralstationcrm.api.search.search({ term: 'Example' }),
	).resolves.toEqual(matches);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://accountname.centralstationcrm.net/api/search?term=Example',
	);
});

it('validates scope, date bounds, and protocol content before calling the API', async () => {
	const api = crm().centralstationcrm.api;
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(Response.json([]));
	await expect(api.activities.list({})).rejects.toThrow(/at least one of/);
	await expect(
		api.historicEvents.list({ date_from: '2026-12-01' }),
	).rejects.toThrow(/must be set together/);
	const invalid = { protocol: {} } as Parameters<
		typeof api.protocols.create
	>[0];
	await expect(api.protocols.create(invalid)).rejects.toThrow(/content/);
	expect(fetch).not.toHaveBeenCalled();
	await api.activities.list({ person_id: 42 });
	await api.historicEvents.list({
		date_from: '2026-12-01',
		date_to: '2026-12-02',
	});
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('accepts nested phone creation and a calendar attendee linked only to a user', async () => {
	const api = crm().centralstationcrm.api;
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ person: { id: 42 } }, { status: 201 }),
		)
		.mockResolvedValueOnce(
			Response.json({ cal_event_attendee: { id: 9 } }, { status: 201 }),
		);
	const person = {
		name: 'Example',
		tels_attributes: [{ atype: 'mobile', name: '+15550101000' }],
	};
	await api.people.create({ person });
	await api.calendarEvents.calEventAttendees.create({
		cal_event_id: '42',
		cal_event_attendee: { user_id: 7, status: 'new' },
	});
	expect(
		fetch.mock.calls.map(([, init]) => JSON.parse(String(init?.body))),
	).toEqual([
		{ person },
		{ cal_event_attendee: { user_id: 7, status: 'new' } },
	]);
});

it('uses the selected contact-detail result variant', async () => {
	const api = crm().centralstationcrm.api;
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([{ person: { id: 'bad' } }]))
		.mockResolvedValueOnce(Response.json([{ company: { id: 42 } }]));
	await expect(api.contactDetails.search({ name: 'Example' })).rejects.toThrow(
		/documented schema/,
	);
	await expect(api.contactDetails.search({ name: 'Example' })).resolves.toEqual(
		[{ company: { id: 42 } }],
	);
});

it('interprets an over-cap Retry-After on the wire as seconds', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({}, { status: 429, headers: { 'Retry-After': '3600' } }),
		);
	await expect(
		crm().centralstationcrm.api.people.list({}),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 3_600_000,
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});
