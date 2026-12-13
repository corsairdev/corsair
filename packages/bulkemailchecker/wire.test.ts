import { createCorsair } from 'corsair/core';
import { bulkemailchecker } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [bulkemailchecker({ key, permissions: { mode: 'open' } })],
}).bulkemailchecker.api;

it('emails.verify sends the documented GET request', async () => {
	const fixture = {
		status: 'passed',
		event: 'mailbox_exists',
		details: 'The address provided passed all tests.',
		email: 'test+signup@example.com',
		emailSuggested: '',
		isDisposable: false,
		execution: '0.03',
		creditsRemaining: 99,
		hourlyQuotaRemaining: 2498,
		mxEnrichment: {
			mxIp: '192.0.2.1',
			mxCity: '',
			mxHostname: 'mx.example.com',
			mxAsn: 15169,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.emails.verify({
			email: 'test+signup@example.com',
			label: 'Signup & checkout',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.bulkemailchecker.com/real-time/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		email: 'test+signup@example.com',
		label: 'Signup & checkout',
	});
	expect(init?.body).toBeUndefined();
});
it('emails.verify rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.emails.verify({
			email: 'test+signup@example.com',
			label: 'Signup & checkout',
		}),
	).rejects.toThrow(/response/);
});
