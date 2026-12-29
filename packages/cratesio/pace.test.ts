import { get } from './client';

let release: () => void;
jest.mock('node:timers/promises', () => ({
	setTimeout: () =>
		new Promise<void>((resolve) => {
			release = resolve;
		}),
}));

it('starts the network deadline only when a queued request can leave', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ ok: true }));
	const deadline = jest.spyOn(AbortSignal, 'timeout');
	try {
		const first = get('/api/v1/summary');
		const second = get('/api/v1/summary');
		await first;
		expect(fetchMock).toHaveBeenCalledTimes(1);
		expect(deadline).toHaveBeenCalledTimes(1);
		release();
		await second;
		expect(fetchMock).toHaveBeenCalledTimes(2);
		expect(deadline).toHaveBeenCalledTimes(2);
	} finally {
		deadline.mockRestore();
		fetchMock.mockRestore();
	}
});
