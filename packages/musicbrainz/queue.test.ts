import { request } from './client';

it('never dispatches an expired change behind a long-running lookup', async () => {
	jest.useFakeTimers();
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			() =>
				new Promise<Response>((resolve) =>
					setTimeout(() => resolve(Response.json({})), 31_000),
				),
		);
	try {
		const lookup = request('', { path: 'genre/all' });
		const pending = request('fixture', {
			method: 'PUT',
			authenticated: true,
			path: 'collection/test',
			query: { client: 'test' },
		});
		const error = expect(pending).rejects.toThrow(/queue deadline/);
		await jest.advanceTimersByTimeAsync(30_000);
		await error;
		await jest.advanceTimersByTimeAsync(5000);
		await lookup;
		expect(fetcher).toHaveBeenCalledTimes(1);
	} finally {
		fetcher.mockRestore();
		jest.useRealTimers();
	}
});
