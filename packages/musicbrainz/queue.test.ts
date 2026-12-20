import { request } from './client';

it.each([false, true])(
	'never dispatches an expired change behind a long-running lookup with clock rollback %s',
	async (rollback) => {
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
			if (rollback) jest.setSystemTime(Date.now() - 60_000);
			await error;
			await jest.advanceTimersByTimeAsync(5000);
			await lookup;
			expect(fetcher).toHaveBeenCalledTimes(1);
		} finally {
			fetcher.mockRestore();
			jest.useRealTimers();
		}
	},
);
