import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { makeSkyfireRequest, SkyfireAPIError } from './client';
import { skyfire } from './index';

describe('skyfire against the shared HTTP boundary', () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');

	async function setup(options?: { key?: string; sandbox?: boolean }) {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'skyfire', 'default');
		const corsair = createCorsair({
			plugins: [skyfire(options)],
			database: testDb.db,
			kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		});
		return { corsair, testDb };
	}

	afterEach(() => {
		fetchMock.mockReset();
	});

	it('sends skyfire-api-key (never Bearer) against production base and forwards pagination', async () => {
		const { corsair, testDb } = await setup({ key: 'sky-prod-key' });
		try {
			fetchMock.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						data: [
							{
								id: '906fc259-ef0a-4736-bdcd-c1d5a78db483',
								organizationId: '1f6c2f8e-9a45-4f7b-bd21-3c0e5a9d7412',
								email: 'ada@example.com',
								isAdmin: false,
								orgMemberRole: 'MEMBER',
								isActive: true,
								agents: [],
								createdAt: '2026-08-14T09:12:33.000Z',
							},
						],
						nextPageCursor: 'ada@example.com',
					}),
					{ status: 200, headers: { 'Content-Type': 'application/json' } },
				),
			);

			const res = await corsair.skyfire.api.organizationUsers.list({
				pageSize: 25,
				pageCursor: 'aaron@example.com',
				filter: { active: true },
			});

			expect(res.data).toHaveLength(1);
			expect(res.nextPageCursor).toBe('ada@example.com');
			const [url, init] = fetchMock.mock.calls[0] ?? [];
			const parsedUrl = new URL(String(url));
			expect(parsedUrl.origin).toBe('https://api.skyfire.xyz');
			expect(parsedUrl.pathname).toBe('/api/v1/organizations/users');
			expect(parsedUrl.searchParams.get('pageSize')).toBe('25');
			expect(parsedUrl.searchParams.get('pageCursor')).toBe(
				'aaron@example.com',
			);
			expect(parsedUrl.searchParams.get('filter')).toBe('{"active":true}');
			const headers = new Headers(init?.headers);
			expect(headers.get('skyfire-api-key')).toBe('sky-prod-key');
			expect(headers.get('authorization')).toBeNull();
		} finally {
			await testDb.cleanup();
		}
	});

	it('targets api-sandbox.skyfire.xyz when sandbox: true', async () => {
		const { corsair, testDb } = await setup({
			key: 'sky-sandbox-key',
			sandbox: true,
		});
		try {
			fetchMock.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						available: '10.00',
						heldAmount: '0',
						pendingCharges: '0',
						pendingDeposits: '0',
					}),
					{ status: 200, headers: { 'Content-Type': 'application/json' } },
				),
			);

			const balance = await corsair.skyfire.api.agent.getBalance({});
			expect(balance.available).toBe('10.00');
			const [url, init] = fetchMock.mock.calls[0] ?? [];
			expect(String(url)).toBe(
				'https://api-sandbox.skyfire.xyz/api/v1/agents/balance',
			);
			expect(new Headers(init?.headers).get('skyfire-api-key')).toBe(
				'sky-sandbox-key',
			);
		} finally {
			await testDb.cleanup();
		}
	});

	it('handles 204 No Content with JSON array body (agent.setSourceIps) and bare JSON string (createSessionToken)', async () => {
		const { corsair, testDb } = await setup({ key: 'sky-key' });
		try {
			fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
			const setIpsRes = await corsair.skyfire.api.agent.setSourceIps({
				sourceIps: ['1.1.1.1', '2.2.2.2'],
			});
			expect(setIpsRes).toBeUndefined();
			const [putUrl, putInit] = fetchMock.mock.calls[0] ?? [];
			expect(String(putUrl)).toBe(
				'https://api.skyfire.xyz/api/v1/agents/source-ips',
			);
			expect(putInit?.method).toBe('PUT');
			expect(putInit?.body).toBe(JSON.stringify(['1.1.1.1', '2.2.2.2']));

			fetchMock.mockResolvedValueOnce(
				new Response(JSON.stringify('rADl8Cfi5AkaZXXlkMUuWdBKsvn3_uOM'), {
					status: 200,
					headers: { 'Content-Type': 'application/json' },
				}),
			);
			const sessionToken =
				await corsair.skyfire.api.organizationUsers.createSessionToken({
					userId: '906fc259-ef0a-4736-bdcd-c1d5a78db483',
				});
			expect(sessionToken).toBe('rADl8Cfi5AkaZXXlkMUuWdBKsvn3_uOM');

			fetchMock.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						id: '906fc259-ef0a-4736-bdcd-c1d5a78db483',
						organizationId: '1f6c2f8e-9a45-4f7b-bd21-3c0e5a9d7412',
						email: 'ada@example.com',
						isAdmin: false,
						orgMemberRole: 'MEMBER',
						isActive: true,
						agents: [],
						createdAt: '2026-08-14T09:12:33.000Z',
					}),
					{ status: 200, headers: { 'Content-Type': 'application/json' } },
				),
			);
			await corsair.skyfire.api.organizationUsers.getByEmail({
				email: 'ada@example.com',
			});
			const [emailUrl] = fetchMock.mock.calls[2] ?? [];
			expect(String(emailUrl)).toBe(
				'https://api.skyfire.xyz/api/v1/organizations/users/email/ada%40example.com',
			);
		} finally {
			await testDb.cleanup();
		}
	});

	it('keeps an email path segment out of a failed request error', async () => {
		fetchMock.mockResolvedValueOnce(
			new Response(JSON.stringify({ message: 'User not found' }), {
				status: 404,
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		const error = await makeSkyfireRequest(
			'/api/v1/organizations/users/email/ada%40example.com',
			'test-key',
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(Error);
		const seen = JSON.stringify(error, Object.getOwnPropertyNames(error));
		expect(seen).not.toContain('ada');
		expect(seen).toContain('/users/email/[redacted]');
		expect((error as { status?: number }).status).toBe(404);
	});

	it('rejects a key containing whitespace or control characters without echoing it', async () => {
		const error = await makeSkyfireRequest(
			'/api/v1/agents/balance',
			'abc\nsecret-part',
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(SkyfireAPIError);
		if (!(error instanceof SkyfireAPIError)) throw error;
		expect(error.message).toBe(
			'Skyfire API key contains whitespace or control characters',
		);
		const seen = `${error.message} ${error.stack}`;
		expect(seen).not.toContain('secret-part');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('fails closed with AuthMissingError when no key is configured', async () => {
		const { corsair, testDb } = await setup();
		try {
			await expect(
				corsair.skyfire.api.agent.getBalance({}),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(fetchMock).not.toHaveBeenCalled();
		} finally {
			await testDb.cleanup();
		}
	});

	it('throws AuthMissingError when neither key nor database key store exists', async () => {
		const corsair = createCorsair({ plugins: [skyfire()] });
		await expect(
			corsair.skyfire.api.agent.getBalance({}),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});
