// Fake monotonic clocks restart at zero. Give each test a fresh queue.
function queue() {
	jest.resetModules();
	return jest.requireActual<typeof import('./pace')>('./pace');
}

it('serializes concurrent requests and honors backoff after a failure', async () => {
	jest.useFakeTimers();
	try {
		const { defer, scheduled } = queue();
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

it('fails queued reads without sending when login sets a long cooldown', async () => {
	jest.useFakeTimers({ now: Date.now() + 60_000 });
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '120' } }),
		);
	try {
		const { defer, scheduled } = queue();
		const { checkAccount, get } = await import('./client');
		const login = checkAccount(
			JSON.stringify({ access: 'fixture', secret: 'fixture' }),
		);
		const read = get('/works/OL1W.json');
		await expect(login).rejects.toMatchObject({
			status: 429,
			retryAfter: 120000,
		});
		await expect(read).rejects.toThrow(/queue deadline/);
		await jest.advanceTimersByTimeAsync(120_000);
		expect(fetcher).toHaveBeenCalledTimes(1);
		fetcher.mockResolvedValueOnce(Response.json({ title: 'Example' }));
		await expect(get('/works/OL1W.json')).resolves.toEqual({
			title: 'Example',
		});
	} finally {
		fetcher.mockRestore();
		jest.useRealTimers();
	}
});

it.each([false, true])(
	'expires behind an active request and never starts the expired work with clock rollback %s',
	async (rollback) => {
		jest.useFakeTimers({ now: Date.now() + (rollback ? 480_000 : 240_000) });
		try {
			const { scheduled } = queue();
			const work = jest.fn(async () => 1);
			const first = scheduled(
				() => new Promise<void>((resolve) => setTimeout(resolve, 31_000)),
			);
			const expired = expect(scheduled(work)).rejects.toThrow(/queue deadline/);
			await jest.advanceTimersByTimeAsync(30_000);
			if (rollback) jest.setSystemTime(Date.now() - 60_000);
			await expired;
			await jest.advanceTimersByTimeAsync(5000);
			await first;
			expect(work).not.toHaveBeenCalled();
		} finally {
			jest.useRealTimers();
		}
	},
);

it.each([-60000, 60000])(
	'keeps the cooldown across a %i ms clock correction',
	async (shift) => {
		jest.useFakeTimers();
		try {
			const { defer, scheduled } = queue();
			const start = jest.fn(async () => 1);
			defer(3000);
			jest.setSystemTime(Date.now() + shift);
			const task = scheduled(start);
			const result = expect(task).resolves.toBe(1);
			await jest.advanceTimersByTimeAsync(2999);
			expect(start).not.toHaveBeenCalled();
			await jest.advanceTimersByTimeAsync(1);
			await result;
		} finally {
			jest.useRealTimers();
		}
	},
);
