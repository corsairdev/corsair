import { makeHighLevelRequest } from './client';
import {
	agencyIdOf,
	HighLevelLocationTokenError,
	highlevelKeyForRequest,
	highlevelTokenClaims,
	locationIdOf,
	resetHighLevelLocationTokens,
} from './location-token';

// `unknown` because a test token's claims are free-form JSON.
function jwt(claims: Record<string, unknown>): string {
	// `unknown` because each part is any JSON value.
	const part = (value: unknown) =>
		Buffer.from(JSON.stringify(value)).toString('base64url');
	return `${part({ alg: 'RS256', typ: 'JWT' })}.${part(claims)}.signature`;
}

const AGENCY = jwt({
	authClass: 'Company',
	authClassId: 'Comp4ny1d',
	oauthMeta: { client: 'app123', clientKey: 'app123-abc' },
});
const SUB_ACCOUNT = jwt({ authClass: 'Location', authClassId: 'Loc4t10n1' });

type Call = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because fetch's body is a string, a form or nothing.
	body: unknown;
};
let calls: Call[] = [];

/** Answers each call with the first route whose prefix matches its URL. */
function routes(table: Record<string, (call: Call) => Response>) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		const url = String(input);
		const call = {
			url,
			method: init?.method ?? 'GET',
			headers,
			body: init?.body,
		};
		calls.push(call);
		for (const [prefix, answer] of Object.entries(table)) {
			if (url.startsWith(prefix)) return answer(call);
		}
		throw new Error(`unexpected call ${url}`);
	});
}

// `unknown` because each case answers its own JSON body.
const json = (status: number, body: unknown) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});

const BASE = 'https://services.leadconnectorhq.com';

beforeEach(() => {
	calls = [];
	resetHighLevelLocationTokens();
});
afterEach(() => jest.restoreAllMocks());

describe('highlevelTokenClaims', () => {
	it('reads the class, its id and the app', () => {
		expect(highlevelTokenClaims(AGENCY)).toEqual({
			authClass: 'Company',
			authClassId: 'Comp4ny1d',
			appId: 'app123',
		});
		expect(agencyIdOf(AGENCY)).toBe('Comp4ny1d');
		expect(agencyIdOf(SUB_ACCOUNT)).toBeNull();
	});

	it('leaves a Private Integration Token alone', () => {
		expect(highlevelTokenClaims('pit-1234-5678')).toBeNull();
		expect(highlevelTokenClaims('a.%%%.c')).toBeNull();
	});
});

describe('locationIdOf', () => {
	it('finds the sub-account in the path, query or body', () => {
		const base = { method: 'GET' as const, path: '/x' };
		expect(
			locationIdOf({ ...base, pathParameters: { locationId: 'L1' } }),
		).toBe('L1');
		expect(locationIdOf({ ...base, query: { location_id: 'L2' } })).toBe('L2');
		expect(
			locationIdOf({ ...base, query: { altType: 'location', altId: 'L3' } }),
		).toBe('L3');
		expect(locationIdOf({ ...base, body: { locationId: 'L4' } })).toBe('L4');
		expect(
			locationIdOf({ ...base, query: { locationId: '../x' } }),
		).toBeUndefined();
		expect(locationIdOf(base)).toBeUndefined();
	});

	it('finds it in a multipart form', () => {
		const form = new FormData();
		form.append('locationId', 'L5');
		expect(locationIdOf({ method: 'POST', path: '/x', body: form })).toBe('L5');
	});
});

describe('highlevelKeyForRequest', () => {
	it('sends a sub-account token as it is', async () => {
		routes({});
		await expect(
			highlevelKeyForRequest(SUB_ACCOUNT, {
				method: 'GET',
				path: '/contacts/',
				query: { locationId: 'L1' },
			}),
		).resolves.toEqual({ key: SUB_ACCOUNT, agency: false });
		expect(calls).toHaveLength(0);
	});

	it('swaps an agency token for the named sub-account, once', async () => {
		routes({
			[`${BASE}/oauth/locationToken`]: () =>
				json(201, { access_token: 'loc-token', expires_in: 86399 }),
		});
		const request = {
			method: 'POST' as const,
			path: '/contacts/search',
			body: { locationId: 'L1', pageLimit: 5 },
		};
		await expect(highlevelKeyForRequest(AGENCY, request)).resolves.toEqual({
			key: 'loc-token',
			agency: true,
			locationId: 'L1',
		});
		await highlevelKeyForRequest(AGENCY, request);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		expect(calls[0]?.headers.authorization).toBe(`Bearer ${AGENCY}`);
		expect(calls[0]?.headers.version).toBe('2021-07-28');
		expect(String(calls[0]?.body)).toBe('companyId=Comp4ny1d&locationId=L1');
	});

	it('keeps the agency token on a call that names no sub-account', async () => {
		routes({});
		await expect(
			highlevelKeyForRequest(AGENCY, {
				method: 'GET',
				path: '/companies/{companyId}',
			}),
		).resolves.toEqual({ key: AGENCY, agency: true });
		expect(calls).toHaveLength(0);
	});

	it('retries a burst 429 on the swap', async () => {
		let n = 0;
		routes({
			[`${BASE}/oauth/locationToken`]: () =>
				n++ === 0
					? new Response('{}', {
							status: 429,
							headers: { 'retry-after': '0.01' },
						})
					: json(201, { access_token: 'loc-token', expires_in: 86399 }),
		});
		await expect(
			highlevelKeyForRequest(AGENCY, {
				method: 'GET',
				path: '/x',
				query: { locationId: 'L1' },
			}),
		).resolves.toMatchObject({ key: 'loc-token' });
		expect(calls).toHaveLength(2);
	});

	it('stops retrying once the daily quota is spent', async () => {
		routes({
			[`${BASE}/oauth/locationToken`]: () =>
				new Response('{}', {
					status: 429,
					headers: {
						'retry-after': '0.01',
						'x-ratelimit-daily-remaining': '0',
					},
				}),
		});
		await expect(
			highlevelKeyForRequest(AGENCY, {
				method: 'GET',
				path: '/x',
				query: { locationId: 'L1' },
			}),
		).rejects.toMatchObject({ status: 429 });
		expect(calls).toHaveLength(1);
	});

	it("doesn't keep a token that expires within the margin", async () => {
		routes({
			[`${BASE}/oauth/locationToken`]: () =>
				json(201, { access_token: 'short', expires_in: 30 }),
		});
		const request = {
			method: 'GET' as const,
			path: '/x',
			query: { locationId: 'L1' },
		};
		await highlevelKeyForRequest(AGENCY, request);
		await highlevelKeyForRequest(AGENCY, request);
		expect(calls).toHaveLength(2);
	});

	it('refuses a token response it cannot read', async () => {
		routes({
			[`${BASE}/oauth/locationToken`]: () =>
				json(201, { access_token: 'loc-token', expires_in: 'soon' }),
		});
		await expect(
			highlevelKeyForRequest(AGENCY, {
				method: 'GET',
				path: '/x',
				query: { locationId: 'L1' },
			}),
		).rejects.toThrow('HighLevel sent no usable token for sub-account L1');
	});

	it('says to reconnect when the agency token may not swap', async () => {
		routes({
			[`${BASE}/oauth/locationToken`]: () =>
				json(401, { message: 'The token is not authorized for this scope.' }),
		});
		await expect(
			highlevelKeyForRequest(AGENCY, {
				method: 'GET',
				path: '/x',
				query: { locationId: 'L1' },
			}),
		).rejects.toThrow(
			/agency connection could not open sub-account L1: The token is not authorized for this scope\. Reconnect HighLevel/,
		);
		// The status stays on the error, so core can refresh the agency token.
		await expect(
			highlevelKeyForRequest(AGENCY, {
				method: 'GET',
				path: '/x',
				query: { locationId: 'L1' },
			}),
		).rejects.toMatchObject({ status: 401, statusCode: 401 });
		await expect(
			highlevelKeyForRequest(AGENCY, {
				method: 'GET',
				path: '/x',
				query: { locationId: 'L1' },
			}),
		).rejects.toBeInstanceOf(HighLevelLocationTokenError);
	});
});

describe('makeHighLevelRequest with an agency token', () => {
	it('sends the call with the sub-account token', async () => {
		routes({
			[`${BASE}/oauth/locationToken`]: () =>
				json(201, { access_token: 'loc-token', expires_in: 86399 }),
			[`${BASE}/contacts/search`]: () => json(200, { contacts: [], total: 0 }),
		});
		await expect(
			makeHighLevelRequest(
				{ key: AGENCY, options: {} },
				{
					method: 'POST',
					path: '/contacts/search',
					body: { locationId: 'L1' },
				},
			),
		).resolves.toEqual({ contacts: [], total: 0 });
		expect(calls[1]?.headers.authorization).toBe('Bearer loc-token');
	});

	it('names the way past a refusal when no sub-account was named', async () => {
		routes({
			[`${BASE}/oauth/installedLocations`]: () => json(200, { locations: [] }),
			[`${BASE}/contacts/C1`]: () =>
				json(401, {
					message:
						'This authClass type is not allowed to access this scope.  Please verify your IAM configuration if this is not the case.',
				}),
		});
		await expect(
			makeHighLevelRequest(
				{ key: AGENCY, options: {} },
				{
					method: 'GET',
					path: '/contacts/{contactId}',
					pathParameters: { contactId: 'C1' },
				},
			),
		).rejects.toThrow(
			/This HighLevel connection is an agency and this call names no sub-account/,
		);
	});

	const REFUSAL = {
		message:
			'This authClass type is not allowed to access this scope.  Please verify your IAM configuration if this is not the case.',
	};

	it('retries a refused call with the one sub-account the agency installed into', async () => {
		routes({
			[`${BASE}/oauth/installedLocations`]: () =>
				json(200, {
					locations: [{ _id: 'Only1', isInstalled: true }],
					count: 1,
				}),
			[`${BASE}/oauth/locationToken`]: () =>
				json(201, { access_token: 'only-token', expires_in: 86399 }),
			[`${BASE}/contacts/C1`]: (call) =>
				call.headers.authorization === 'Bearer only-token'
					? json(200, { contact: { id: 'C1' } })
					: json(401, REFUSAL),
		});
		await expect(
			makeHighLevelRequest(
				{ key: AGENCY, options: {} },
				{
					method: 'GET',
					path: '/contacts/{contactId}',
					pathParameters: { contactId: 'C1' },
				},
			),
		).resolves.toEqual({ contact: { id: 'C1' } });
		const list = new URL(
			calls.find((c) => c.url.includes('installedLocations'))?.url ?? '',
		);
		expect(list.searchParams.get('companyId')).toBe('Comp4ny1d');
		expect(list.searchParams.get('appId')).toBe('app123');
	});

	it('keeps agency routes on the agency token', async () => {
		routes({
			[`${BASE}/companies/Comp4ny1d`]: (call) =>
				json(call.headers.authorization === `Bearer ${AGENCY}` ? 200 : 401, {
					company: {},
				}),
		});
		await expect(
			makeHighLevelRequest(
				{ key: AGENCY, options: {} },
				{
					method: 'GET',
					path: '/companies/{companyId}',
					pathParameters: { companyId: 'Comp4ny1d' },
				},
			),
		).resolves.toEqual({ company: {} });
		expect(calls).toHaveLength(1);
	});

	it('asks for the installed sub-accounts again after a failed lookup', async () => {
		let lookups = 0;
		routes({
			[`${BASE}/oauth/installedLocations`]: () =>
				lookups++ === 0
					? json(503, { message: 'down' })
					: json(200, { locations: [{ _id: 'A1' }, { _id: 'B2' }] }),
			[`${BASE}/contacts/C1`]: () => json(401, REFUSAL),
		});
		const call = () =>
			makeHighLevelRequest(
				{ key: AGENCY, options: {} },
				{
					method: 'GET',
					path: '/contacts/{contactId}',
					pathParameters: { contactId: 'C1' },
				},
			);
		await expect(call()).rejects.toThrow(
			/is an agency and this call names no sub-account/,
		);
		await expect(call()).rejects.toThrow(
			/is an agency and this call names no sub-account/,
		);
		expect(lookups).toBe(2);
	});

	it('retries an agency route that names a sub-account with the agency token', async () => {
		routes({
			[`${BASE}/oauth/locationToken`]: () =>
				json(201, { access_token: 'loc-token', expires_in: 86399 }),
			[`${BASE}/locations/L1`]: (call) =>
				call.headers.authorization === `Bearer ${AGENCY}`
					? json(200, { location: { id: 'L1' } })
					: json(401, REFUSAL),
		});
		await expect(
			makeHighLevelRequest(
				{ key: AGENCY, options: {} },
				{
					method: 'PUT',
					path: '/locations/{locationId}',
					pathParameters: { locationId: 'L1' },
				},
			),
		).resolves.toEqual({ location: { id: 'L1' } });
	});

	it('adds the hint when the sole sub-account is refused too', async () => {
		routes({
			[`${BASE}/oauth/installedLocations`]: () =>
				json(200, { locations: [{ _id: 'Only1' }] }),
			[`${BASE}/oauth/locationToken`]: () =>
				json(201, { access_token: 'only-token', expires_in: 86399 }),
			[`${BASE}/contacts/C1`]: () => json(401, REFUSAL),
		});
		await expect(
			makeHighLevelRequest(
				{ key: AGENCY, options: {} },
				{
					method: 'GET',
					path: '/contacts/{contactId}',
					pathParameters: { contactId: 'C1' },
				},
			),
		).rejects.toThrow(/is an agency and this call names no sub-account/);
	});
});
