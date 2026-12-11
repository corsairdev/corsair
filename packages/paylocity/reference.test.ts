import type { CorsairEndpoint } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createPaylocityOperation } from './endpoints';
import {
	PaylocityManifestSchema,
	paylocityManifest,
} from './endpoints/manifest';
import type { PaylocityOperationId } from './endpoints/operation-types';
import type { PaylocityContext } from './index';
import { paylocity } from './index';
import wire from './wire-fixtures.json';

const HOST = 'https://api.paylocity.com';
const COMPANY = 'GC3456789';
const EMPLOYEE = '12345';
const TOKEN = 'mock-weblink-access-token';
const EMPLOYEES = `${HOST}/api/v2/companies/${COMPANY}/employees`;
const token = () =>
	Response.json({
		access_token: TOKEN,
		token_type: 'Bearer',
		expires_in: 3600,
	});
const client = () =>
	createCorsair({
		plugins: [
			paylocity({
				clientId: 'mock-weblink-client',
				clientSecret: 'mock-weblink-secret',
			}),
		],
	});

describe('published WebLink route table', () => {
	it('validates the manifest and has a wire fixture for each operation', () => {
		expect(
			PaylocityManifestSchema.parse(paylocityManifest)
				.operations.map(({ id }) => id)
				.sort(),
		).toEqual(wire.map(({ id }) => id).sort());
	});

	it.each(wire)(
		'sends $method $url',
		async ({ id, input, method, url, body }) => {
			const fetch = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(new Response(null, { status: 204 }));
			const invoke: CorsairEndpoint<PaylocityContext, unknown, unknown> =
				createPaylocityOperation(id as PaylocityOperationId) as CorsairEndpoint<
					PaylocityContext,
					unknown,
					unknown
				>;
			const context = {
				key: JSON.stringify(['production', TOKEN]),
			} as PaylocityContext;
			await expect(invoke(context, input)).resolves.toEqual({
				ok: true,
				status: 204,
			});
			expect(fetch).toHaveBeenCalledTimes(1);
			const [address, request] = fetch.mock.calls[0] ?? [];
			expect(address).toBe(`${HOST}${url}`);
			expect(request?.method).toBe(method);
			expect(new Headers(request?.headers).get('Authorization')).toBe(
				`Bearer ${TOKEN}`,
			);
			expect(
				request?.body === undefined ? null : JSON.parse(String(request.body)),
			).toEqual(body);
		},
	);
});

describe('Paylocity WebLink contract', () => {
	it('mints a scoped bearer token and uses the count header across two employee pages', async () => {
		const firstEmployee = { employeeId: '12345', statusCode: 'A' };
		const secondEmployee = { employeeId: '14326', statusCode: 'L' };
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(
				Response.json([firstEmployee], {
					headers: { 'X-Pcty-Total-Count': '2' },
				}),
			)
			.mockResolvedValueOnce(
				Response.json([secondEmployee], {
					headers: { 'X-Pcty-Total-Count': '2' },
				}),
			);
		const corsair = client();
		await expect(
			corsair.paylocity.api.employees.list({
				companyId: COMPANY,
				pagesize: 1,
				pagenumber: 0,
				includetotalcount: true,
			}),
		).resolves.toEqual({ items: [firstEmployee], totalCount: 2 });
		await expect(
			corsair.paylocity.api.employees.list({
				companyId: COMPANY,
				pagesize: 1,
				pagenumber: 1,
				includetotalcount: true,
			}),
		).resolves.toEqual({ items: [secondEmployee], totalCount: 2 });
		expect(fetch).toHaveBeenCalledTimes(3);
		const [tokenUrl, exchange] = fetch.mock.calls[0] ?? [];
		const [pageOne, api] = fetch.mock.calls[1] ?? [];
		const [pageTwo] = fetch.mock.calls[2] ?? [];
		expect(tokenUrl).toBe(
			'https://api.paylocity.com/IdentityServer/connect/token',
		);
		expect(exchange?.method).toBe('POST');
		expect(new Headers(exchange?.headers).get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		expect(Object.fromEntries(exchange?.body as URLSearchParams)).toEqual({
			client_id: 'mock-weblink-client',
			client_secret: 'mock-weblink-secret',
			grant_type: 'client_credentials',
			scope: 'WebLinkAPI',
		});
		expect(pageOne).toBe(
			`${EMPLOYEES}?pagesize=1&pagenumber=0&includetotalcount=true`,
		);
		expect(pageTwo).toBe(
			`${EMPLOYEES}?pagesize=1&pagenumber=1&includetotalcount=true`,
		);
		expect(new Headers(api?.headers).get('authorization')).toBe(
			`Bearer ${TOKEN}`,
		);
	});

	it('sends the emergency-contact fields as a JSON object and accepts an empty 200', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(new Response(null, { status: 200 }));
		await expect(
			client().paylocity.api.emergencyContacts.upsert({
				companyId: COMPANY,
				employeeId: EMPLOYEE,
				firstName: 'Jane',
				lastName: 'Doe',
			}),
		).resolves.toEqual({ ok: true, status: 200 });
		const [url, request] = fetch.mock.calls[1] ?? [];
		expect(url).toBe(`${EMPLOYEES}/12345/emergencyContacts`);
		expect(request?.method).toBe('PUT');
		expect(JSON.parse(String(request?.body))).toEqual({
			firstName: 'Jane',
			lastName: 'Doe',
		});
	});

	it('deletes an earning by employee, earning code, and start date', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await expect(
			client().paylocity.api.earnings.delete({
				companyId: COMPANY,
				employeeId: EMPLOYEE,
				earningCode: 'REG',
				startDate: '2022-01-27',
			}),
		).resolves.toEqual({ ok: true, status: 204 });
		expect(fetch).toHaveBeenLastCalledWith(
			`${EMPLOYEES}/12345/earnings/REG/2022-01-27`,
			expect.objectContaining({ method: 'DELETE', body: undefined }),
		);
	});

	it('preserves the vendor field, message and option descriptions while scrubbing request and contact data', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(
				Response.json(
					[
						{
							field: 'ssn',
							message:
								'The SSN 999-01-2345 for Jane was invalid. Contact webservices@paylocity.com or personal@work.com.',
							path: 'ssn',
							options: [
								{ code: 'FORMAT', description: 'Expected nine digits' },
							],
						},
					],
					{ status: 400 },
				),
			);
		const promise = client().paylocity.api.employees.update({
			companyId: COMPANY,
			employeeId: EMPLOYEE,
			ssn: '999-01-2345',
			firstName: 'Jane',
		});
		await expect(promise).rejects.toBeInstanceOf(ApiError);
		await expect(promise).rejects.toThrow(
			'ssn: The SSN [REDACTED] for [REDACTED] was invalid. Contact webservices@paylocity.com or [REDACTED].: FORMAT Expected nine digits',
		);
		expect(fetch).toHaveBeenCalledTimes(2);
	});

	it.each(['', ' '])(
		'keeps the complete vendor reason with blank secret and person-name fields (%j)',
		async (blank) => {
			jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(token())
				.mockResolvedValueOnce(
					Response.json(
						[
							{
								field: 'ssn',
								message: 'A value is required for this field.',
								path: 'ssn',
							},
						],
						{ status: 400 },
					),
				);
			await expect(
				client().paylocity.api.employees.update({
					companyId: COMPANY,
					employeeId: EMPLOYEE,
					ssn: blank,
					firstName: blank,
				}),
			).rejects.toThrow(
				'Paylocity HTTP 400: ssn: A value is required for this field.',
			);
		},
	);

	it('keeps accepted enum-like diagnostic values in the vendor error', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(
				Response.json(
					[
						{
							field: 'relationship',
							message: 'Accepted relationship values: Parent, Spouse.',
						},
					],
					{ status: 400 },
				),
			);
		await expect(
			client().paylocity.api.emergencyContacts.upsert({
				companyId: COMPANY,
				employeeId: EMPLOYEE,
				firstName: 'Jane',
				lastName: 'Doe',
				relationship: 'Parent',
			}),
		).rejects.toThrow(
			'Paylocity HTTP 400: relationship: Accepted relationship values: Parent, Spouse.',
		);
	});

	it('keeps the OAuth error code and description', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{
					error: 'invalid_client',
					error_description: 'Client authentication failed.',
				},
				{ status: 400 },
			),
		);
		await expect(
			client().paylocity.api.employees.get({
				companyId: COMPANY,
				employeeId: EMPLOYEE,
			}),
		).rejects.toThrow(
			'Paylocity HTTP 400: invalid_client: Client authentication failed.',
		);
	});

	it('strips bank and tax identifiers at every depth on normal and unexpected write successes', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(
				Response.json({
					employeeId: EMPLOYEE,
					ssn: '999-01-2345',
					birthDate: '1992-01-27',
					mainDirectDeposit: {
						accountNumber: '123456789',
						routingNumber: '012345890',
						accountType: 'Checking',
					},
				}),
			)
			.mockResolvedValueOnce(
				Response.json([{ ssn: '999-01-2345', apiKey: TOKEN }]),
			);
		const corsair = client();
		await expect(
			corsair.paylocity.api.employees.get({
				companyId: COMPANY,
				employeeId: EMPLOYEE,
			}),
		).resolves.toEqual({
			employeeId: EMPLOYEE,
			birthDate: '1992-01-27',
			mainDirectDeposit: { accountType: 'Checking' },
		});
		await expect(
			corsair.paylocity.api.employees.update({
				companyId: COMPANY,
				employeeId: EMPLOYEE,
				preferredName: 'Jane',
			}),
		).resolves.toEqual({ ok: true, status: 200, body: [{}] });
	});

	it('refuses unknown nested write fields and reports the expected keys', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token());
		const args = {
			companyId: COMPANY,
			employeeId: EMPLOYEE,
			homeAddress: { city: 'Chicago', ctiy: 'Chicago' },
		};
		await expect(client().paylocity.api.employees.update(args)).rejects.toThrow(
			/homeAddress: unrecognized input fields. Accepted fields: .*city/,
		);
		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it('retries a short 429 and preserves a Retry-After outside the retry budget', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(
				new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
			)
			.mockResolvedValueOnce(
				new Response(null, { status: 429, headers: { 'Retry-After': '600' } }),
			);
		await expect(
			client().paylocity.api.employees.get({
				companyId: COMPANY,
				employeeId: EMPLOYEE,
			}),
		).rejects.toMatchObject({ status: 429, retryAfter: 600_000 });
		expect(fetch).toHaveBeenCalledTimes(3);
	});
});

it('uses a caller-supplied WebLink token without database configuration', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ employeeId: EMPLOYEE }));
	const corsair = createCorsair({ plugins: [paylocity({ key: TOKEN })] });
	await expect(
		corsair.paylocity.api.employees.get({
			companyId: COMPANY,
			employeeId: EMPLOYEE,
		}),
	).resolves.toMatchObject({ employeeId: EMPLOYEE });
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe(`Bearer ${TOKEN}`);
});

it('validates required additional-rate fields and both published calendar formats', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const api = createCorsair({ plugins: [paylocity({ key: TOKEN })] }).paylocity
		.api;
	const input = {
		companyId: COMPANY,
		employeeId: EMPLOYEE,
		rate: 25,
		rateCode: 'REG',
		ratePer: 'HOUR',
	};
	for (const effectiveDate of ['2026-04-15', '04-15-2026'])
		await api.additionalRates.upsert({ ...input, effectiveDate });
	await expect(
		api.additionalRates.upsert({ ...input, effectiveDate: '02-30-2026' }),
	).rejects.toThrow('valid MM-DD-YYYY or YYYY-MM-DD date');
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('propagates a successful response body interruption and redacts short names', async () => {
	const interrupted = new ReadableStream({
		start(controller) {
			controller.error(new Error('Mock body read failure'));
		},
	});
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(interrupted))
		.mockResolvedValueOnce(
			Response.json([{ field: 'firstName', message: 'Invalid name: Li Wu.' }], {
				status: 422,
			}),
		);
	const api = createCorsair({ plugins: [paylocity({ key: TOKEN })] }).paylocity
		.api;
	await expect(
		api.employees.get({ companyId: COMPANY, employeeId: EMPLOYEE }),
	).rejects.toThrow('Mock body read failure');
	await expect(
		api.emergencyContacts.upsert({
			companyId: COMPANY,
			employeeId: EMPLOYEE,
			firstName: 'Li',
			lastName: 'Wu',
		}),
	).rejects.toThrow('Invalid name: [REDACTED] [REDACTED].');
});

it('sends the letter codes documented for a staged employee state-tax entry', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([]));
	const api = createCorsair({ plugins: [paylocity({ key: TOKEN })] }).paylocity
		.api;
	const tax = [
		{ specialCheckCalc: 'Supp', taxCalculationCode: 'F', taxCode: 'NY' },
	];
	await api.stagedEmployees.create({
		companyId: COMPANY,
		nonPrimaryStateTax: tax,
	});
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toHaveProperty(
		'nonPrimaryStateTax',
		tax,
	);
});

it('uses configured credentials with an empty database and prefers saved credentials', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'paylocity');
		const account = createCorsair({
			plugins: [paylocity({ key: TOKEN, environment: 'sandbox' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		}).paylocity;
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => new Response(null, { status: 204 }));
		await account.api.employees.get({
			companyId: COMPANY,
			employeeId: EMPLOYEE,
		});
		await account.keys.issue_new_dek();
		await expect(account.keys.get_api_key()).resolves.toBeNull();
		await account.api.employees.get({
			companyId: COMPANY,
			employeeId: EMPLOYEE,
		});
		await account.keys.set_api_key('   ');
		await account.api.employees.get({
			companyId: COMPANY,
			employeeId: EMPLOYEE,
		});
		await account.keys.set_api_key('mock-stored-credential');
		await account.api.employees.get({
			companyId: COMPANY,
			employeeId: EMPLOYEE,
		});
		expect(fetch).toHaveBeenCalledTimes(4);
		const origins = fetch.mock.calls.map(
			([url]) => new URL(String(url)).origin,
		);
		expect(origins).toEqual(Array(4).fill('https://dc1demogw.paylocity.com'));
		const [uninitialized, fallback, blank, saved] = fetch.mock.calls.map(
			([, init]) => new Headers(init?.headers),
		);
		expect(uninitialized?.get('Authorization')).toBe(`Bearer ${TOKEN}`);
		expect(fallback?.get('Authorization')).toBe(`Bearer ${TOKEN}`);
		expect(blank?.get('Authorization')).toBe(`Bearer ${TOKEN}`);
		expect(saved?.get('Authorization')).toBe('Bearer mock-stored-credential');
	} finally {
		db.cleanup();
	}
});

it('uses configured WebLink client credentials when the database has none', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'paylocity');
		const account = createCorsair({
			plugins: [
				paylocity({
					clientId: 'mock-configured-client',
					clientSecret: 'mock-configured-secret',
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		}).paylocity;
		await account.keys.issue_new_dek();
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(Response.json({ employeeId: EMPLOYEE }));
		await account.api.employees.get({
			companyId: COMPANY,
			employeeId: EMPLOYEE,
		});
		expect(
			Object.fromEntries(fetch.mock.calls[0]?.[1]?.body as URLSearchParams),
		).toMatchObject({
			client_id: 'mock-configured-client',
			client_secret: 'mock-configured-secret',
		});
		expect(
			new Headers(fetch.mock.calls[1]?.[1]?.headers).get('Authorization'),
		).toBe(`Bearer ${TOKEN}`);
	} finally {
		db.cleanup();
	}
});
