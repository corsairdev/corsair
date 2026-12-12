import type { LeapsomeRequest } from './client';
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
