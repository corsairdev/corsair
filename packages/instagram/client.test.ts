import {
	InstagramAPIError,
	makeAuthenticatedInstagramRequest,
	makeInstagramRequest,
} from './client';

describe('graphPath sanitizer', () => {
	it('rejects braces that would hit the OpenAPI ReDoS regex', async () => {
		await expect(
			makeInstagramRequest('/{aaaaaaaaaaaaaaaa}/media', 'token'),
		).rejects.toBeInstanceOf(InstagramAPIError);
	});
});

describe('an expired token on a Page call', () => {
	it('is renewed when the Page-token lookup is what fails', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({ id: 'ok' }));
		const getToken = jest.fn(async (userToken?: string) => {
			if (!userToken) throw new InstagramAPIError('expired', 190);
			return `page-token-for-${userToken}`;
		});
		const refresh = jest.fn(async () => 'fresh');
		await expect(
			makeAuthenticatedInstagramRequest(
				'/me/messages',
				{ key: 'old', _refreshAuth: refresh },
				{ method: 'GET' },
				getToken,
			),
		).resolves.toEqual({ id: 'ok' });
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(getToken).toHaveBeenLastCalledWith('fresh');
		fetchSpy.mockRestore();
	});
});
