function queue() {
	jest.resetModules();
	return jest.requireActual<typeof import('./client')>('./client');
}

it.each([false, true])(
	'never dispatches an expired change behind a long-running lookup with clock rollback %s',
	async (rollback) => {
		jest.useFakeTimers();
		const { request } = queue();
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
			await jest.advanceTimersByTimeAsync(65000);
			await lookup;
			expect(fetcher).toHaveBeenCalledTimes(1);
		} finally {
			fetcher.mockRestore();
			jest.useRealTimers();
		}
	},
);

it('preserves request spacing when the wall clock advances', async () => {
	jest.useFakeTimers();
	const { request } = queue();
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}));
	try {
		await request('', { path: 'genre/all' });
		jest.setSystemTime(Date.now() + 60_000);
		const second = request('', { path: 'genre/all' });
		await jest.advanceTimersByTimeAsync(1099);
		expect(fetcher).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(1);
		await second;
		expect(fetcher).toHaveBeenCalledTimes(2);
	} finally {
		fetcher.mockRestore();
		jest.useRealTimers();
	}
});
