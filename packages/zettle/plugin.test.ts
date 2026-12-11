import { createCorsair } from 'corsair/core';
import { zettle } from './index';

const clientId = '89f9d200-fb8a-11ea-adc1-0242ac120002';

describe('Zettle assertion authentication', () => {
	afterEach(() => jest.restoreAllMocks());

	it('exchanges the JWT assertion just once for concurrent requests and reuses the bearer', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (url) => {
				if (String(url) === 'https://oauth.zettle.com/token') {
					return Response.json({
						access_token: 'mock-access-token',
						expires_in: 7_200,
					});
				}
				return Response.json({ organizationUuid: clientId });
			});
		const c = createCorsair({
			plugins: [zettle({ key: 'mock-assertion', clientId })],
		});
		await Promise.all([
			c.zettle.api.account.get({}),
			c.zettle.api.account.get({}),
		]);
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		expect(String(url)).toBe('https://oauth.zettle.com/token');
		expect(init?.body).toBeInstanceOf(URLSearchParams);
		const parameters = init?.body as URLSearchParams;
		expect(parameters.get('grant_type')).toBe(
			'urn:ietf:params:oauth:grant-type:jwt-bearer',
		);
		expect(parameters.get('client_id')).toBe(clientId);
		expect(parameters.get('assertion')).toBe('mock-assertion');
		expect(fetchMock).toHaveBeenCalledTimes(3);
		for (const [, opts] of fetchMock.mock.calls.slice(1)) {
			expect(new Headers(opts?.headers).get('Authorization')).toBe(
				'Bearer mock-access-token',
			);
		}
	});

	it('returns a sanitized assertion failure without forwarding it', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{
					error: 'invalid_grant',
					error_description: 'invalid mock-assertion',
				},
				{ status: 400 },
			),
		);
		const c = createCorsair({
			plugins: [zettle({ key: 'mock-assertion', clientId })],
		});
		const error = await c.zettle.api.account
			.get({})
			.catch((failure: unknown) => failure);
		expect(error).toMatchObject({
			status: 400,
			message: 'Zettle token exchange 400: invalid_grant',
		});
		expect(JSON.stringify(error)).not.toContain('mock-assertion');
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});
