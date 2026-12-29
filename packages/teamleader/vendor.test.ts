import { ApiError } from 'corsair/http';
import { createTeamleaderOperation } from './endpoints';
import type { TeamleaderOperationInputs } from './endpoints/operation-types';
import type { TeamleaderContext } from './index';

// Hand-written contract tests: literal requests and responses from Teamleader's
// General Principles page (https://developer.focus.teamleader.eu/docs/general-principles)
// and the endpoint pages, sent through the real client and core transport with
// only fetch faked.

type Sent = {
	url: string;
	method: string;
	headers: Record<string, string>;
	body: string | undefined;
};

let sent: Sent[] = [];

function answer(
	...replies: Array<{
		status: number;
		// `unknown` because each reply is a literal JSON body from the docs.
		body?: unknown;
		headers?: Record<string, string>;
	}>
) {
	let i = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		sent.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers,
			body: typeof init?.body === 'string' ? init.body : undefined,
		});
		const reply = replies[Math.min(i++, replies.length - 1)];
		return new Response(
			reply?.body === undefined ? null : JSON.stringify(reply.body),
			{
				status: reply?.status ?? 200,
				headers: {
					...(reply?.body === undefined
						? {}
						: { 'content-type': 'application/json' }),
					...reply?.headers,
				},
			},
		);
	});
}

const TOKEN = 'fixture-access-token';

function ctx(): TeamleaderContext {
	return {
		key: TOKEN,
		options: {},
		tenantId: 'acme',
		keys: {},
		db: {},
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		// `unknown` because a test context fills only the fields endpoints read.
	} as unknown as TeamleaderContext;
}

beforeEach(() => {
	sent = [];
});

afterEach(() => {
	jest.useRealTimers();
	jest.restoreAllMocks();
});

describe('General Principles', () => {
	it('posts JSON to https://api.focus.teamleader.eu/resource.action', async () => {
		// "Data is passed as JSON data in a POST request."
		answer({ status: 200, body: { data: [] } });
		await createTeamleaderOperation('invoices.list')(ctx(), {
			filter: { department_id: '9d4096c3-813f-4bd5-b3c4-4091807b5b74' },
			page: { size: 50, number: 3 },
		});
		expect(sent).toEqual([
			{
				url: 'https://api.focus.teamleader.eu/invoices.list',
				method: 'POST',
				headers: expect.objectContaining({
					authorization: `Bearer ${TOKEN}`,
					'content-type': 'application/json',
				}),
				body: JSON.stringify({
					filter: { department_id: '9d4096c3-813f-4bd5-b3c4-4091807b5b74' },
					page: { size: 50, number: 3 },
				}),
			},
		]);
	});

	it('returns a collection with its pagination meta', async () => {
		const page = {
			data: [
				{
					id: 'f1dfb84c-3c29-4548-9b9b-9090a080742a',
					first_name: 'Erlich',
					last_name: 'Bachman',
					salutation: 'Mr',
					email: 'info@piedpiper.eu',
				},
				{
					id: 'f1dfb84c-3c29-4548-9b9b-9090a080742b',
					first_name: 'John',
					last_name: 'Doe',
					salutation: 'Mr',
					email: 'john@piedpiper.eu',
				},
			],
			meta: { page: { size: 20, number: 2 }, matches: 200 },
		};
		answer({ status: 200, body: page });
		await expect(
			createTeamleaderOperation('contacts.list')(ctx(), {
				page: { size: 20, number: 2 },
			}),
		).resolves.toEqual(page);
	});

	it('replaces collections on update and returns { success: true } for the 204', async () => {
		// "Collections are replaced entirely during updates."
		const update = {
			id: 'f79a44dc-ec94-0d3c-b63e-8dcf41bba54e',
			tags: ['existing tag', 'a new tag'],
			custom_fields: [
				{ id: '0da89a10-794d-021d-9b2c-1f71dcd22489', value: 'existing value' },
				{ id: 'fe50d0c5-49ba-0c12-8a34-d63becc7049e', value: 'a new value' },
			],
		};
		answer({ status: 204 });
		await expect(
			createTeamleaderOperation('contacts.update')(ctx(), update),
		).resolves.toEqual({ success: true });
		expect(sent[0]?.url).toBe(
			'https://api.focus.teamleader.eu/contacts.update',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual(update);
	});

	it('reports the title of each error, without retrying a 400', async () => {
		answer({
			status: 400,
			body: { errors: [{ title: 'Company name must not be empty' }] },
		});
		const error = await createTeamleaderOperation('companies.create')(ctx(), {
			name: ' ',
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(400);
		expect((error as ApiError).message).toBe(
			'Teamleader 400: Company name must not be empty',
		);
		expect(sent).toHaveLength(1);
	});

	it('reports a 401 for a missing or expired token', async () => {
		// "401 - Unauthorized, invalid or missing access token"; the page shows no body, so the title is a stand-in.
		answer({
			status: 401,
			body: { errors: [{ title: 'Access token is invalid' }] },
		});
		const error = await createTeamleaderOperation('users.getMe')(
			ctx(),
			{},
		).catch((e: unknown) => e);
		expect((error as ApiError).status).toBe(401);
		expect((error as ApiError).message).toBe(
			'Teamleader 401: Access token is invalid',
		);
		expect(sent).toHaveLength(1);
	});

	it('waits on a 429 and tries again, reading the rate-limit headers', async () => {
		jest.useFakeTimers();
		// The three headers as the page lists them; the 429 body is a stand-in.
		answer(
			{
				status: 429,
				body: { errors: [{ title: 'Too Many Requests' }] },
				headers: {
					'x-ratelimit-limit': '200',
					'x-ratelimit-reset': '2021-06-15T10:51:23.035+0100',
					'x-ratelimit-remaining': '0',
				},
			},
			{ status: 200, body: { data: [] } },
		);
		const call = createTeamleaderOperation('deals.list')(ctx(), {});
		// The reset is an ISO time core can't read: the first wait is 10 seconds.
		await jest.advanceTimersByTimeAsync(9_999);
		expect(sent).toHaveLength(1);
		await jest.advanceTimersByTimeAsync(1);
		await expect(call).resolves.toEqual({ data: [] });
		expect(sent).toHaveLength(2);
	});
});

describe('endpoint pages', () => {
	it('contacts.add: sends the page example and returns the new type and id (201)', async () => {
		const contact: TeamleaderOperationInputs['contacts.create'] = {
			first_name: 'John',
			last_name: 'Smith',
			emails: [{ type: 'primary', email: 'info@piedpiper.eu' }],
			salutation: 'Mr',
			telephones: [{ type: 'phone', number: '092980615' }],
			website: 'http://example.com',
			addresses: [
				{
					type: 'invoicing',
					address: {
						addressee: 'Teamleader HQ',
						line_1: 'Dok Noord 3A 101',
						postal_code: '9000',
						city: 'Ghent',
						country: 'BE',
						area_level_two_id: 'db232cf8-ad4a-024b-941f-15a7a74f0fd2',
					},
				},
			],
			language: 'en',
			gender: 'unknown',
			birthdate: '1989-08-19',
			iban: 'BE12123412341234',
			bic: 'BICBANK',
			national_identification_number: '01234567-X',
			remarks: 'Met at expo',
			tags: ['prospect', 'expo'],
			custom_fields: [
				{ id: 'bf6765de-56eb-40ec-ad14-9096c5dc5fe1', value: '092980616' },
			],
			marketing_mails_consent: false,
			price_list_id: '5a37d173-78d3-05f3-b018-d51fadc1c5d2',
		};
		answer({
			status: 201,
			body: {
				data: { type: 'contact', id: '7c1d8672-f502-4333-9ea4-7a45add15115' },
			},
		});
		await expect(
			createTeamleaderOperation('contacts.create')(ctx(), contact),
		).resolves.toEqual({
			data: { type: 'contact', id: '7c1d8672-f502-4333-9ea4-7a45add15115' },
		});
		expect(sent[0]?.url).toBe('https://api.focus.teamleader.eu/contacts.add');
		expect(JSON.parse(String(sent[0]?.body))).toEqual(contact);
	});

	it('users.me: sends {} and returns the signed-in user', async () => {
		const me = {
			data: {
				id: 'cb8da52a-ce89-4bf6-8f7e-8ee6cb85e3b5',
				account: {
					type: 'account',
					id: '0fc55513-7f68-4865-aba0-de5da9e4e43d',
				},
				first_name: 'John',
				last_name: 'Smith',
				email: 'john@teamleader.eu',
				email_verification_status: 'confirmed',
				telephones: [{ type: 'phone', number: '092980615' }],
				language: 'nl-BE',
				function: 'Sales',
				time_zone: 'Europe/Brussels',
				preferences: {
					invoiceable: true,
					historic_time_tracking_limit: { unit: 'hour', value: 24 },
					whitelabeling: true,
				},
			},
		};
		answer({ status: 200, body: me });
		await expect(
			createTeamleaderOperation('users.getMe')(ctx(), {}),
		).resolves.toEqual(me);
		expect(sent[0]?.url).toBe('https://api.focus.teamleader.eu/users.me');
		expect(sent[0]?.body).toBe('{}');
	});

	it('timers.stop: takes no fields and returns the new time tracking', async () => {
		answer({
			status: 201,
			body: {
				data: {
					type: 'timeTracking',
					id: '4ff475b2-f45b-4803-800e-350b9c02aeca',
				},
			},
		});
		await expect(
			createTeamleaderOperation('timers.stop')(ctx(), {}),
		).resolves.toEqual({
			data: {
				type: 'timeTracking',
				id: '4ff475b2-f45b-4803-800e-350b9c02aeca',
			},
		});
		expect(sent[0]?.url).toBe('https://api.focus.teamleader.eu/timers.stop');
	});
});
