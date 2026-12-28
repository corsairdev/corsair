import { ApiError } from 'corsair/http';
import { partly, refusal, run } from './transport';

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

test('a refusal after a change has no status that says nothing has happened', () => {
	const error = partly(
		refusal('things.copy', 404, 'There is no such thing.'),
	) as Error;
	expect(error).not.toBeInstanceOf(ApiError);
	expect(error.message).toBe(
		'There is no such thing. An earlier step of this call went through. Check the outcome before retrying.',
	);
	const other = new Error('no answer');
	expect(partly(other)).toBe(other);
});

test('says when a request that changes something was accepted', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response('{}'));
	for (const [riskLevel, times] of [
		['read', 0],
		['write', 1],
		['destructive', 1],
	] as const) {
		const changed = jest.fn();
		await run(
			'things.touch',
			{ method: 'POST', path: '/', riskLevel, description: '' },
			{ base: 'https://example.org', headers: {}, secrets: [], changed },
			{},
			() => ({}),
		);
		expect(changed).toHaveBeenCalledTimes(times);
	}
	mock.mockRestore();
});
