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

test('gives the code of the API in the error and in its body', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response('{}', { status: 422 }));
	const failure = (code: string | number) =>
		run(
			id,
			{ method: 'GET', path: '/', riskLevel: 'read', description: '' },
			{ base: 'https://example.org', headers: {}, secrets: [] },
			{},
			() => ({ code }),
		).then(
			() => ({ message: '', body: { message: '' } }),
			(error: Error & { body: { message: string } }) => error,
		);
	const named = await failure('example_code');
	expect(named.message).toContain('(422 example_code)');
	expect(named.body.message).toContain(' (example_code).');
	// A code that is the status again says nothing new.
	expect((await failure(422)).body.message).not.toContain('422');
	mock.mockRestore();
});

test.each([
	[408, 'write', true],
	[503, 'write', true],
	[408, 'read', false],
	[422, 'write', false],
] as const)(
	'after a %i on a %s, says to check the outcome: %s',
	async (status, riskLevel, said) => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => new Response('{}', { status }));
		const error: Error & { body?: { message: string } } = await run(
			id,
			{ method: 'POST', path: '/', riskLevel, description: '' },
			{ base: 'https://example.org', headers: {}, secrets: [] },
			{},
			() => ({}),
		).then(
			() => new Error('no failure'),
			(error) => error,
		);
		for (const text of [error.message, error.body?.message])
			expect(text?.includes('Check the outcome before retrying.')).toBe(said);
		mock.mockRestore();
	},
);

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
