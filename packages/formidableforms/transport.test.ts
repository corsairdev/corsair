import { formidableformsEndpointInputSchemas as inputs } from './index';
import { fieldsOf, run } from './transport';

// Any operation with a field, so that there is a name an error may repeat.
const [id, field] = Object.entries(inputs)
	.map(([id, schema]) => [id, [...fieldsOf(schema)][0]!] as const)
	.find(([, field]) => field)!;

test('never repeats the key or a name the plugin does not know in an error', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response('{}', { status: 422 }));
	for (const name of ['private-key', 'items.private-key.name', 'private']) {
		const failed = run(
			id,
			{ method: 'GET', path: '/', riskLevel: 'read', description: '' },
			{
				base: 'https://example.org',
				headers: {},
				secrets: ['', 'private-key'],
			},
			{},
			() => ({ code: name, fields: [name, field, 'Robin', `${field}.Robin`] }),
		);
		await expect(failed).rejects.toMatchObject({
			status: 422,
			body: { message: expect.stringContaining(`. Check ${field}.`) },
		});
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
