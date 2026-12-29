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
