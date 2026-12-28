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

it('keeps them apart after a pause, when every one of them is overdue', async () => {
	const at: number[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		at.push(Date.now());
		return Response.json({});
	});
	const calls = Promise.all(
		Array.from({ length: 6 }, () =>
			request({ path: '/x.json' }, 'Corsair fixture@corsair.dev'),
		),
	);
	await new Promise((resolve) => setTimeout(resolve, 10));
	// A script that reads a large reply holds everything up like this.
	const until = Date.now() + 900;
	while (Date.now() < until);
	await calls;
	const gaps = at.slice(1).map((time, i) => time - at[i]!);
	expect(Math.min(...gaps)).toBeGreaterThanOrEqual(115);
});
