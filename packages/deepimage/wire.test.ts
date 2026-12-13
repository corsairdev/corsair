import { createCorsair } from 'corsair/core';
import { deepimage } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [deepimage({ key, permissions: { mode: 'open' } })],
}).deepimage.api;

const defaultApi = createCorsair({ plugins: [deepimage({ key })] }).deepimage
	.api;

it('blocks images.submit before HTTP by default', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		defaultApi.images.submit({
			url: 'https://deep-image.ai/api-example.png',
			background: { remove: 'auto' },
			output_format: 'png',
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('blocks images.process before HTTP by default', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		defaultApi.images.process({
			url: 'https://deep-image.ai/api-example.png',
			width: 2000,
			enhancements: ['denoise', 'deblur', 'light'],
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('account.credits sends the documented GET request', async () => {
	const fixture = { credits: 3872 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.credits({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://deep-image.ai/rest_api/me');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.credits rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.credits({})).rejects.toThrow(/response/);
});

it('images.submit sends the documented POST request', async () => {
	const fixture = { job: '44d46e9a-c3d5-11ed-af64-0242ac1f000f' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.images.submit({
			url: 'https://deep-image.ai/api-example.png',
			background: { remove: 'auto' },
			output_format: 'png',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://deep-image.ai/rest_api/process',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		url: 'https://deep-image.ai/api-example.png',
		background: { remove: 'auto' },
		output_format: 'png',
	});
});
it('images.submit rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.images.submit({
			url: 'https://deep-image.ai/api-example.png',
			background: { remove: 'auto' },
			output_format: 'png',
		}),
	).rejects.toThrow(/response/);
});

it('images.process sends the documented POST request', async () => {
	const fixture = {
		job: '44d46e9a-c3d5-11ed-af64-0242ac1f000f',
		status: 'complete',
		result_url: 'https://example.org/product.png',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.images.process({
			url: 'https://deep-image.ai/api-example.png',
			width: 2000,
			enhancements: ['denoise', 'deblur', 'light'],
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://deep-image.ai/rest_api/process_result',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		url: 'https://deep-image.ai/api-example.png',
		width: 2000,
		enhancements: ['denoise', 'deblur', 'light'],
	});
});
it('images.process rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.images.process({
			url: 'https://deep-image.ai/api-example.png',
			width: 2000,
			enhancements: ['denoise', 'deblur', 'light'],
		}),
	).rejects.toThrow(/response/);
});

it('images.result sends the documented GET request', async () => {
	const fixture = {
		job: '44d46e9a-c3d5-11ed-af64-0242ac1f000f',
		status: 'complete',
		result_url: 'https://example.org/product.png',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.images.result({ job: '44d46e9a-c3d5-11ed-af64-0242ac1f000f' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://deep-image.ai/rest_api/result/44d46e9a-c3d5-11ed-af64-0242ac1f000f',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('images.result rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.images.result({ job: '44d46e9a-c3d5-11ed-af64-0242ac1f000f' }),
	).rejects.toThrow(/response/);
});

it('does not retry images.submit after an ambiguous error', async () => {
	expect(deepimage().endpointMeta?.['images.submit']?.riskLevel).toBe(
		'destructive',
	);
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.images.submit({
			url: 'https://deep-image.ai/api-example.png',
			background: { remove: 'auto' },
			output_format: 'png',
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});
