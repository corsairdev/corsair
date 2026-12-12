import type { LeapsomeRequest } from './client';
import { makeLeapsomeRequest } from './client';
import { vendorError } from './privacy';

const request: LeapsomeRequest = {
	method: 'GET',
	path: '/v1/employees',
	pathParameters: {},
	query: {},
};

it('keeps the reason and removes contacts that the call did not send', () => {
	const error = vendorError(
		{ message: 'Contact hr@example.test at +14155550100 for retry access.' },
		'',
		'employees.list',
		request,
		401,
	);
	expect(error.message).toBe(
		'Contact [REDACTED] at [REDACTED] for retry access.',
	);
});

it('bounds the contact scrub on 80,000 characters without an at sign', () => {
	const input = 'ab'.repeat(40_000);
	const started = performance.now();
	const error = vendorError(
		{ message: input },
		'',
		'employees.list',
		request,
		400,
	);
	expect(error.message).toEqual(input.slice(0, 1000));
	expect(performance.now() - started).toBeLessThan(
		process.env.CI ? 10_000 : 100,
	);
});

it('shares the in-flight and per-second request budget for the same credential', async () => {
	jest.useFakeTimers();
	let fetch: jest.SpyInstance | undefined;
	try {
		const release: Array<() => void> = [];
		fetch = jest.spyOn(globalThis, 'fetch').mockImplementation(
			() =>
				new Promise<Response>((resolve) => {
					release.push(() => resolve(Response.json({})));
				}),
		);
		const pending = Array.from({ length: 21 }, (_, i) =>
			makeLeapsomeRequest(
				'synthetic-shared-credential',
				'api.getInfo',
				{ ...request, path: '/v1' },
				`tenant-${i}`,
			),
		);
		await jest.advanceTimersByTimeAsync(0);
		expect(fetch).toHaveBeenCalledTimes(20);
		for (const finish of release.splice(0)) finish();
		await jest.advanceTimersByTimeAsync(999);
		expect(fetch).toHaveBeenCalledTimes(20);
		await jest.advanceTimersByTimeAsync(1);
		expect(fetch).toHaveBeenCalledTimes(21);
		for (const finish of release.splice(0)) finish();
		await Promise.all(pending);
		await jest.advanceTimersByTimeAsync(1000);
	} finally {
		fetch?.mockRestore();
		jest.useRealTimers();
	}
});
