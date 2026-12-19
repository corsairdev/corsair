import { defer, scheduled } from './pace';

it('serializes concurrent requests and honors backoff after a failure', async () => {
	jest.useFakeTimers();
	try {
		const start = Date.now();
		const work = jest.fn(async () => Date.now() - start);
		const first = scheduled(async () => {
			await new Promise<void>((resolve) => setTimeout(resolve, 10));
			defer(5000);
			throw new Error('rate limit');
		});
		const failure = expect(first).rejects.toThrow('rate limit');
		const second = scheduled(work);
		const third = scheduled(work);
		await jest.advanceTimersByTimeAsync(5009);
		expect(work).not.toHaveBeenCalled();
		await jest.advanceTimersByTimeAsync(1);
		await failure;
		await expect(second).resolves.toBe(5010);
		expect(work).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(1050);
		await expect(third).resolves.toBe(5010 + 1050);
	} finally {
		jest.useRealTimers();
	}
});
