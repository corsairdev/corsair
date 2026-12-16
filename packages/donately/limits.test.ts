import { donatelyEndpointsNested } from './endpoints/catalog';
import type { DonatelyContext } from './index';
import { cleanDonatelyError, protectDonatelyOutput } from './privacy';

const ctx = {
	endpoints: {},
	key: 'mock-donately-key',
	options: {},
	$getAccountId: async () => 'test-account',
} as DonatelyContext;

function rateLimited() {
	return new Response('{"message":"Too many requests"}', {
		status: 429,
		headers: { 'Retry-After': '0' },
	});
}

it('retries a short 429 and returns the account', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(rateLimited())
		.mockResolvedValueOnce(
			Response.json({ object: 'account', title: 'My Nonprofit' }),
		);
	await expect(
		donatelyEndpointsNested.accounts.getCurrent(ctx, {}),
	).resolves.toMatchObject({ title: 'My Nonprofit' });
	expect(send).toHaveBeenCalledTimes(2);
});

it('stops at the fourth 429', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => rateLimited());
	await expect(
		donatelyEndpointsNested.accounts.getCurrent(ctx, {}),
	).rejects.toMatchObject({ status: 429 });
	expect(send).toHaveBeenCalledTimes(4);
});

it('redacts phone numbers which were not in the request', () => {
	const reason = cleanDonatelyError(
		{ message: 'Contact +34 666 666 666 or (415) 555-0100.' },
		'',
		new Set(),
		[],
		undefined,
	);
	expect(reason.message).toBe('Contact [REDACTED] or [REDACTED].');
});

it('bounds work when a large error contains mailbox-like text', () => {
	const filler = 'a'.repeat(200_000);
	const start = performance.now();
	const reason = cleanDonatelyError(
		{ message: `${filler}@ ${filler}` },
		'',
		new Set(),
		[],
		undefined,
	);
	expect(reason.message).toHaveLength(480);
	expect(performance.now() - start).toBeLessThan(
		process.env.CI ? 10_000 : 2_000,
	);
});

it('keeps an unrelated resource ID containing a numeric input secret', () => {
	expect(
		protectDonatelyOutput({ id: 'dnt_a123456f9e8d', message: 'PIN: 123456' }, [
			'123456',
		]),
	).toEqual({ id: 'dnt_a123456f9e8d', message: 'PIN: [REDACTED]' });
});
