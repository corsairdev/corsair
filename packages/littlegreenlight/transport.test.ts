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

test('reads the name of a file in either form', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	for (const [header, filename] of [
		['attachment; filename="report+2026.csv"', 'report+2026.csv'],
		[
			"attachment; filename*=UTF-8''%C3%9Cbersicht%202026.csv",
			'Übersicht 2026.csv',
		],
		[
			'attachment; filename="plain.csv"; filename*=UTF-8\'\'%E0%A4%A',
			'plain.csv',
		],
		['attachment; filename="../up.csv"', undefined],
	] as const) {
		mock.mockResolvedValueOnce(
			new Response('a,b', { headers: { 'Content-Disposition': header } }),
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
		expect((file as { filename?: string }).filename).toBe(filename);
	}
	mock.mockRestore();
});
