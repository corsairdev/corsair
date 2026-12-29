import { resolveFileInput } from 'corsair/http';
import { planday } from './index';

// It reads public addresses over its own connection, so the tests see what it is given.
jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	resolveFileInput: jest.fn(),
}));
const { resolveFileInput: read } =
	jest.requireActual<typeof import('corsair/http')>('corsair/http');
const opened = jest.mocked(resolveFileInput);
const mock = jest.spyOn(globalThis, 'fetch');
afterAll(() => {
	mock.mockRestore();
});

test('reads the file behind a link once, also when the change is sent again', async () => {
	const url = 'https://files.example.org/a.png';
	let version = 0;
	// The file behind the link is another one each time.
	opened.mockImplementation((input, options) =>
		read(
			typeof input === 'object' && 'url' in input
				? {
						base64: Buffer.from(`file ${++version}`).toString('base64'),
						filename: 'a.png',
						contentType: 'image/png',
					}
				: input,
			options,
		),
	);
	const bodies: string[] = [];
	mock.mockImplementation(async (_url, init) => {
		bodies.push(JSON.parse(String(init?.body)));
		return bodies.length === 1
			? new Response(null, { status: 401 })
			: Response.json('ok');
	});
	const renew = jest.fn(async () => JSON.stringify({ token: 'new' }));
	// Only what the endpoint reads from its context.
	const ctx = {
		key: JSON.stringify({ token: 'old' }),
		_refreshAuth: renew,
	} as never;
	const { endpoints } = planday({ authType: 'oauth_2' });
	await endpoints!.employeeImages.create(ctx, {
		employeeId: 1,
		customPropertyName: 'custom_1',
		image: { url },
	});
	expect(renew).toHaveBeenCalledTimes(1);
	expect(version).toBe(1);
	expect(bodies).toEqual([
		`data:image/png;base64,${Buffer.from('file 1').toString('base64')}`,
		`data:image/png;base64,${Buffer.from('file 1').toString('base64')}`,
	]);
});
