import { run } from './transport';

test('never repeats the key in an error, also as part of a longer name', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response('{}', { status: 422 }));
	for (const name of ['private-key', 'items.private-key.name', 'private']) {
		const failed = run(
			'things.get',
			{ method: 'GET', path: '/', riskLevel: 'read', description: '' },
			{
				base: 'https://example.org',
				headers: {},
				secrets: ['', 'private-key'],
			},
			{},
			() => ({ code: name, fields: [name, 'amount'] }),
		);
		await expect(failed).rejects.toThrow(/\(422\): [^:]*\. Check amount\.$/);
		await expect(failed).rejects.not.toThrow('private');
	}
	mock.mockRestore();
});

test('gives the content of a large file', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(new Uint8Array(800_000)));
	const file = await run(
		'things.download',
		{
			method: 'GET',
			path: '/',
			reply: 'file',
			riskLevel: 'read',
			description: '',
		},
		{ base: 'https://example.org', headers: {}, secrets: [] },
		{},
		() => ({}),
	);
	expect(file).toMatchObject({ byteLength: 800_000 });
	expect(file).toHaveProperty('contentBase64');
	mock.mockRestore();
});

test('says that the address has to be open to the internet when nothing answers', async () => {
	const ask = (riskLevel: 'read' | 'write') =>
		run(
			'things.get',
			{ method: 'GET', path: '/', riskLevel, description: '' },
			{ base: 'https://pve.example.org', headers: {}, secrets: [] },
			{},
			() => ({}),
		);
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new TypeError('fetch failed'));
	await expect(ask('read')).rejects.toMatchObject({
		status: 504,
		body: { message: expect.stringContaining('open to the internet') },
	});
	await expect(ask('write')).rejects.toThrow(
		/open to the internet.* Check the outcome before retrying\.$/,
	);
	// A server that was reached but is slow does not need a new address.
	mock.mockRejectedValue(new DOMException('timed out', 'TimeoutError'));
	await expect(ask('read')).rejects.toThrow(/no answer from the server\.$/);
	mock.mockRestore();
});
