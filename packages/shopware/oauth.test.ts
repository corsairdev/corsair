import { invalidate, resolveAccess } from './oauth';

const key = JSON.stringify(['fixture', 'client', 'https://shop.example.org']);
afterEach(() => invalidate(key));
it('exchanges credentials on the configured host and reuses a fresh token', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: 'temporary', expires_in: 3600 }),
		);
	expect(await resolveAccess(key)).toBe('temporary');
	expect(await resolveAccess(key)).toBe('temporary');
	expect(fetcher).toHaveBeenCalledTimes(1);
	expect(fetcher).toHaveBeenCalledWith(
		'https://shop.example.org/api/oauth/token',
		expect.objectContaining({
			method: 'POST',
			redirect: 'manual',
			body: JSON.stringify({
				grant_type: 'client_credentials',
				client_id: 'client',
				client_secret: 'fixture',
			}),
			headers: { 'Content-Type': 'application/json' },
		}),
	);
});
it('rejects untrusted origins before sending credentials', async () => {
	const fields = JSON.parse(key);
	fields[2] = 'https://shop.example.org@untrusted.invalid';
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(resolveAccess(JSON.stringify(fields))).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});
it('preserves rate limits and never follows redirects', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '2' } }),
		)
		.mockResolvedValueOnce(new Response(null, { status: 307 }));
	await expect(resolveAccess(key)).rejects.toMatchObject({
		status: 429,
		retryAfter: 2000,
	});
	await expect(resolveAccess(key)).rejects.toMatchObject({ status: 307 });
	expect(fetcher).toHaveBeenCalledTimes(2);
});
