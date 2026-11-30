import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { makeSemrushRequest, SemrushAPIError } from './client';
import { semrush } from './index';

describe('semrush against the shared HTTP boundary', () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');

	async function setup(key?: string) {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'semrush', 'default');
		const corsair = createCorsair({
			plugins: [semrush({ key })],
			database: testDb.db,
			kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		});
		return { corsair, testDb };
	}

	afterEach(() => {
		fetchMock.mockReset();
	});

	it('sends Authorization: Apikey (never Bearer) and forwards list pagination', async () => {
		const { corsair, testDb } = await setup('v4-api-key');
		try {
			fetchMock.mockResolvedValue(
				new Response(
					JSON.stringify({
						meta: {
							request_id: 'req-list-1',
							status_code: 200,
							success: true,
							scope: 'SHARED',
							limit: 25,
							offset: 50,
							total_count: 51,
						},
						data: [
							{
								project_id: 643526670283248,
								project_name: 'Client site',
								domain: 'example.com',
								domain_unicode: 'example.com',
								owner_id: 123456780,
								permissions: {
									read: true,
									edit: true,
									delete: false,
									share: false,
									downgraded: false,
								},
								tools: [],
							},
						],
					}),
					{ status: 200, headers: { 'Content-Type': 'application/json' } },
				),
			);

			const result = await corsair.semrush.api.projects.list({
				scope: 'SHARED',
				limit: 25,
				offset: 50,
			});

			expect(result.data).toHaveLength(1);
			expect(result.meta.total_count).toBe(51);
			const [url, init] = fetchMock.mock.calls[0] ?? [];
			expect(String(url)).toBe(
				'https://api.semrush.com/apis/v4/projects/v1/projects?scope=SHARED&limit=25&offset=50',
			);
			expect(new Headers(init?.headers).get('authorization')).toBe(
				'Apikey v4-api-key',
			);
		} finally {
			await testDb.cleanup();
		}
	});

	it('handles HTTP 201 on projects.create and HTTP 200 JSON on projects.delete', async () => {
		const { corsair, testDb } = await setup('v4-api-key');
		try {
			fetchMock.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						meta: {
							request_id: 'req-create-1',
							status_code: 201,
							success: true,
						},
						data: {
							project_id: 643526670283999,
							project_name: 'New project',
							domain: 'example.com',
							domain_unicode: 'example.com',
							owner_id: 123456780,
							permissions: {
								read: true,
								edit: true,
								delete: true,
								share: true,
								downgraded: false,
							},
							tools: [],
						},
					}),
					{ status: 201, headers: { 'Content-Type': 'application/json' } },
				),
			);

			const created = await corsair.semrush.api.projects.create({
				domain: 'example.com',
				project_name: 'New project',
			});
			expect(created.data.project_id).toBe(643526670283999);

			fetchMock.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						meta: {
							request_id: 'req-delete-1',
							status_code: 200,
							success: true,
						},
						data: {
							project_id: 643526670283999,
						},
					}),
					{ status: 200, headers: { 'Content-Type': 'application/json' } },
				),
			);

			const deleted = await corsair.semrush.api.projects.delete({
				project_id: 643526670283999,
			});
			expect(deleted.data.project_id).toBe(643526670283999);
			expect(fetchMock.mock.calls[1]?.[1]?.method).toBe('DELETE');
		} finally {
			await testDb.cleanup();
		}
	});

	it('rejects a key containing whitespace or control characters without echoing it', async () => {
		const error = await makeSemrushRequest(
			'/projects',
			'abc\nsecret-part',
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(SemrushAPIError);
		if (!(error instanceof SemrushAPIError)) throw error;
		expect(error.message).toBe(
			'Semrush API key contains whitespace or control characters',
		);
		const seen = `${error.message} ${error.stack}`;
		expect(seen).not.toContain('secret-part');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('fails closed with AuthMissingError when no key is configured', async () => {
		const { corsair, testDb } = await setup();
		try {
			await expect(
				corsair.semrush.api.projects.list({}),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(fetchMock).not.toHaveBeenCalled();
		} finally {
			await testDb.cleanup();
		}
	});

	it('throws AuthMissingError when neither key nor database key store exists', async () => {
		const corsair = createCorsair({ plugins: [semrush()] });
		await expect(corsair.semrush.api.projects.list({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});
