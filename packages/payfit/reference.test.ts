import type { CorsairEndpoint } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createPayfitOperation } from './endpoints';
import { PayfitManifestSchema, payfitManifest } from './endpoints/manifest';
import type { PayfitOperationId } from './endpoints/operation-types';
import type { PayfitContext } from './index';
import { payfit } from './index';
import wire from './wire-fixtures.json';

const BASE = 'https://partner-api.payfit.com';
const TOKEN = 'mock-payfit-access-token';
const COMPANY = '602e441f3e724b4d74a9cc87';
const client = () => createCorsair({ plugins: [payfit({ key: TOKEN })] });

describe('published PayFit partner routes', () => {
	it('has a wire fixture for each operation', () => {
		expect(
			PayfitManifestSchema.parse(payfitManifest)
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
			const invoke = createPayfitOperation(
				id as PayfitOperationId,
			) as CorsairEndpoint<PayfitContext, unknown, unknown>;
			await expect(
				invoke({ key: TOKEN } as PayfitContext, input),
			).resolves.toEqual({ ok: true, status: 204 });
			expect(fetch).toHaveBeenCalledTimes(1);
			const [address, request] = fetch.mock.calls[0] ?? [];
			expect(address).toBe(`${BASE}${url}`);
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

describe('PayFit partner contract', () => {
	it('follows nextPageToken across collaborator list calls', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					collaborators: [
						{ id: '60338ee124967118913b745b', firstName: 'Jane' },
					],
					nextPageToken: 'page-two',
				}),
			)
			.mockResolvedValueOnce(Response.json({ collaborators: [] }));
		const api = client().payfit.api;
		await expect(
			api.collaborators.list({ companyId: COMPANY, maxResults: '1' }),
		).resolves.toMatchObject({ nextPageToken: 'page-two' });
		await expect(
			api.collaborators.list({
				companyId: COMPANY,
				maxResults: '1',
				nextPageToken: 'page-two',
			}),
		).resolves.toMatchObject({ collaborators: [] });
		expect(fetch.mock.calls[0]?.[0]).toBe(
			`${BASE}/companies/${COMPANY}/collaborators?maxResults=1`,
		);
		expect(
			new URL(String(fetch.mock.calls[1]?.[0])).searchParams.get(
				'nextPageToken',
			),
		).toBe('page-two');
	});

	it('writes the documented nested absence dates', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ id: '60338ee124967118913b745c' }, { status: 201 }),
			);
		const input = {
			contractId: '5b59e7b282ddef55f860d322',
			type: 'fr_conges_payes',
			startDate: { date: '2026-07-01', moment: 'beginning-of-day' },
			endDate: { date: '2026-07-02', moment: 'end-of-day' },
		} as const;
		await expect(
			client().payfit.api.absences.create({ companyId: COMPANY, ...input }),
		).resolves.toMatchObject({ id: '60338ee124967118913b745c' });
		const [address, request] = fetch.mock.calls[0] ?? [];
		expect(address).toBe(`${BASE}/companies/${COMPANY}/absences`);
		expect(request?.method).toBe('POST');
		expect(JSON.parse(String(request?.body))).toEqual(input);
	});

	it('sends the cancellation comment with the absence deletion', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await expect(
			client().payfit.api.absences.delete({
				companyId: COMPANY,
				absenceId: '60338ee124967118913b745c',
				comment: 'Cancelled by partner',
			}),
		).resolves.toEqual({ ok: true, status: 204 });
		const [address, request] = fetch.mock.calls[0] ?? [];
		expect(address).toBe(
			`${BASE}/companies/${COMPANY}/absences/60338ee124967118913b745c`,
		);
		expect(request?.method).toBe('DELETE');
		expect(JSON.parse(String(request?.body))).toEqual({
			comment: 'Cancelled by partner',
		});
	});

	it('preserves the documented rate limit message and Retry-After', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ message: 'API rate limit exceeded' },
					{ status: 429, headers: { 'Retry-After': '60' } },
				),
			);
		const promise = client().payfit.api.companies.get({ companyId: COMPANY });
		await expect(promise).rejects.toThrow(
			'PayFit HTTP 429: API rate limit exceeded',
		);
		await expect(promise).rejects.toMatchObject({ retryAfter: 60_000 });
		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it.each(['', ' '])(
		'preserves an error for a blank cancellation comment (%j)',
		async (comment) => {
			jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json(
						{ message: 'A cancellation comment is required.' },
						{ status: 400 },
					),
				);
			await expect(
				client().payfit.api.absences.delete({
					companyId: COMPANY,
					absenceId: '60338ee124967118913b745c',
					comment,
				}),
			).rejects.toThrow('PayFit HTTP 400: A cancellation comment is required.');
		},
	);

	it('rejects unknown nested absence inputs before calling the API', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		const startDate = {
			date: '2026-07-01',
			moment: 'beginning-of-day' as const,
			override: true,
		};
		await expect(
			client().payfit.api.absences.create({
				companyId: COMPANY,
				contractId: '5b59e7b282ddef55f860d322',
				type: 'fr_conges_payes',
				startDate,
				endDate: { date: '2026-07-02', moment: 'end-of-day' },
			}),
		).rejects.toThrow(/startDate: unrecognized input fields/);
		expect(fetch).not.toHaveBeenCalled();
	});
});

it('requests only the partner-approved OAuth scopes', () => {
	expect(payfit({ scopes: ['contracts:read'] }).oauthConfig?.scopes).toEqual([
		'contracts:read',
	]);
});

it('sends a note-free absence cancellation with a JSON body', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const corsair = createCorsair({
		plugins: [payfit({ key: 'mock-payfit-token' })],
	});
	await expect(
		corsair.payfit.api.absences.delete({
			companyId: '602e441f3e724b4d74a9cc87',
			absenceId: '60338ee124967118913b745c',
		}),
	).resolves.toEqual({ ok: true, status: 204 });
	expect(fetch.mock.calls[0]?.[1]?.body).toBe('{}');
});

it('propagates an interrupted read after successful headers', async () => {
	const broken = new ReadableStream({
		start(controller) {
			controller.error(new Error('Mock body read failure'));
		},
	});
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(broken));
	const corsair = createCorsair({
		plugins: [payfit({ key: 'mock-payfit-token' })],
	});
	await expect(
		corsair.payfit.api.companies.get({ companyId: '602e441f3e724b4d74a9cc87' }),
	).rejects.toThrow('Mock body read failure');
});

it('removes French social-security identifiers from the contracts response', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			contracts: [
				{
					id: '60338ee124967118913b745a',
					numeroSecuriteSociale: 'mock-sensitive-ssn',
					numeroTechniqueTemporaire: 'mock-sensitive-temporary-id',
				},
			],
		}),
	);
	const corsair = createCorsair({
		plugins: [payfit({ key: 'mock-payfit-token' })],
	});
	const response = await corsair.payfit.api.contracts.listFrench({
		companyId: COMPANY,
	});
	expect(JSON.stringify(response)).not.toContain('mock-sensitive-');
});

it('uses configured credentials with an empty database and prefers saved credentials', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'payfit');
		const account = createCorsair({
			plugins: [payfit({ key: TOKEN })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		}).payfit;
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => new Response(null, { status: 204 }));
		await account.api.companies.get({ companyId: COMPANY });
		await account.keys.issue_new_dek();
		await expect(account.keys.get_access_token()).resolves.toBeNull();
		await account.api.companies.get({ companyId: COMPANY });
		await account.keys.set_access_token('   ');
		await account.api.companies.get({ companyId: COMPANY });
		await account.keys.set_access_token('mock-stored-credential');
		await account.api.companies.get({ companyId: COMPANY });
		expect(fetch).toHaveBeenCalledTimes(4);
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
