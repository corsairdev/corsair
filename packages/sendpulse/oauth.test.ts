import { access } from './oauth';

it('exchanges stored credentials, caches by pair and refuses redirects', async () => {
	const key = Buffer.from('fixture:second').toString('base64');
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: 'mock', expires_in: 3600 }),
		)
		.mockResolvedValueOnce(new Response(null, { status: 302 }));
	expect(await access(key)).toBe('mock');
	expect(await access(key)).toBe('mock');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(target).toBe('https://api.sendpulse.com/oauth/access_token');
	expect(init?.redirect).toBe('manual');
	expect(JSON.parse(String(init?.body))).toEqual({
		grant_type: 'client_credentials',
		client_id: 'fixture',
		client_secret: 'second',
	});
	await expect(
		access(Buffer.from('fixture:other').toString('base64')),
	).rejects.toMatchObject({ status: 302 });
});
