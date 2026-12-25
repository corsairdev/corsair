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

test.each(['text/csv', 'application/json', ''])(
	'gives an empty file as it is: %s',
	async (type) => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				new Response('', { headers: { 'Content-Type': type } }),
			);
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
		expect(file).toMatchObject({
			byteLength: 0,
			contentType: type || 'application/octet-stream',
		});
		mock.mockRestore();
	},
);
