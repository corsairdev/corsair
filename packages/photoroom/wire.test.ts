import { createCorsair } from 'corsair/core';
import { photoroom } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [photoroom({ key, permissions: { mode: 'open' } })],
}).photoroom.api;

const defaultApi = createCorsair({ plugins: [photoroom({ key })] }).photoroom
	.api;

it('blocks images.edit before HTTP by default', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		defaultApi.images.edit({
			imageUrl: 'https://example.org/item.png',
			removeBackground: true,
			'background.color': 'FFFFFF',
			padding: 0.1,
			outputSize: '800x800',
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('account.get sends the documented GET request', async () => {
	const fixture = {
		plan: 'Plus',
		images: { available: 123, subscription: 500 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.get({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://image-api.photoroom.com/v2/account',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.get({})).rejects.toThrow(/response/);
});

it('images.edit sends the documented GET request', async () => {
	const fixture = {
		pngBase64:
			'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
	};
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(Buffer.from(fixture.pngBase64, 'base64'), {
			headers: { 'Content-Type': 'image/png' },
		}),
	);
	expect(
		await api.images.edit({
			imageUrl: 'https://example.org/item.png',
			removeBackground: true,
			'background.color': 'FFFFFF',
			padding: 0.1,
			outputSize: '800x800',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://image-api.photoroom.com/v2/edit',
	);
	expect(new Headers(init?.headers).get('accept')).toBe('image/png');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		imageUrl: 'https://example.org/item.png',
		removeBackground: 'true',
		'background.color': 'FFFFFF',
		padding: '0.1',
		outputSize: '800x800',
	});
	expect(init?.body).toBeUndefined();
});
it('images.edit rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.images.edit({
			imageUrl: 'https://example.org/item.png',
			removeBackground: true,
			'background.color': 'FFFFFF',
			padding: 0.1,
			outputSize: '800x800',
		}),
	).rejects.toThrow(/response/);
});

it('does not retry images.edit after an ambiguous error', async () => {
	expect(photoroom().endpointMeta?.['images.edit']?.riskLevel).toBe(
		'destructive',
	);
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.images.edit({
			imageUrl: 'https://example.org/item.png',
			removeBackground: true,
			'background.color': 'FFFFFF',
			padding: 0.1,
			outputSize: '800x800',
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});
