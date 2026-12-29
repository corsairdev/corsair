import { createCorsair } from 'corsair/core';
import { userstack } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [userstack({ key })] }).userstack.api;

it('agents.detect sends the documented GET request', async () => {
	const fixture = {
		ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/17.0 Safari/605.1.15',
		type: 'browser',
		browser: { name: 'Safari', version: '17.0', engine: 'WebKit' },
		device: { is_mobile_device: false, type: 'desktop', brand: null },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.agents.detect({
			ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/17.0 Safari/605.1.15',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.userstack.com/detect');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/17.0 Safari/605.1.15',
	});
	expect(init?.body).toBeUndefined();
});
it('agents.detect rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.agents.detect({
			ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/17.0 Safari/605.1.15',
		}),
	).rejects.toThrow(/response/);
});

it('agents.detectBatch sends the documented POST request', async () => {
	const fixture = [
		{
			ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/17.0 Safari/605.1.15',
			type: 'browser',
			browser: { name: 'Safari', version: '17.0', engine: 'WebKit' },
			device: { is_mobile_device: false, type: 'desktop', brand: null },
		},
		{ ua: 'curl/8.0', type: 'library', os: null },
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.agents.detectBatch({
			ua_batch: [
				'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/17.0 Safari/605.1.15',
				'curl/8.0',
			],
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.userstack.com/detect');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		ua_batch: [
			'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/17.0 Safari/605.1.15',
			'curl/8.0',
		],
	});
});
it('agents.detectBatch rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.agents.detectBatch({
			ua_batch: [
				'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/17.0 Safari/605.1.15',
				'curl/8.0',
			],
		}),
	).rejects.toThrow(/response/);
});
