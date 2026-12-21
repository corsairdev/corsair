import { randomBytes } from 'node:crypto';
import { authorize } from './authorize';

const key = randomBytes(20).toString('hex'),
	token = randomBytes(24).toString('hex'),
	keyId = 'example-id';
const args = JSON.stringify({ key, keyId });
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('offline'));
afterAll(() => mock.mockRestore());
it('exchanges the application key only at the fixed B2 host', async () => {
	const apiUrl = 'https://api001.backblazeb2.com';
	mock.mockResolvedValueOnce(
		Response.json({
			accountId: 'a',
			authorizationToken: token,
			apiInfo: { storageApi: { apiUrl } },
		}),
	);
	expect(await authorize(args)).toEqual({ accountId: 'a', token, apiUrl });
	expect(mock).toHaveBeenCalledWith(
		'https://api.backblazeb2.com/b2api/v4/b2_authorize_account',
		expect.objectContaining({
			method: 'GET',
			redirect: 'manual',
			headers: {
				Authorization:
					'Basic ' + Buffer.from(keyId + ':' + key).toString('base64'),
			},
		}),
	);
});
it.each([
	'http://api001.backblazeb2.com',
	'https://api001.backblazeb2.com.example.org',
	'https://example.org',
])('refuses untrusted service URL %s', async (apiUrl) => {
	mock.mockResolvedValueOnce(
		Response.json({
			accountId: 'a',
			authorizationToken: token,
			apiInfo: { storageApi: { apiUrl } },
		}),
	);
	await expect(authorize(args)).rejects.toThrow('Invalid B2');
});
