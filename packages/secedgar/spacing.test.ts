import { request } from './client';

afterEach(() => jest.restoreAllMocks());

it('sends calls made together at most 8 a second', async () => {
	const at: number[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		at.push(Date.now());
		return Response.json({});
	});
	await Promise.all(
		Array.from({ length: 9 }, () =>
			request({ path: '/x.json' }, 'Corsair fixture@corsair.dev'),
		),
	);
	expect(at).toHaveLength(9);
	// Eight gaps of 125 ms. A timer may fire a few ms early.
	expect(at[8]! - at[0]!).toBeGreaterThanOrEqual(950);
});
