import { createCorsair } from 'corsair/core';
import { slazzer } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [slazzer({ key, permissions: { mode: 'open' } })],
}).slazzer.api;

const defaultApi = createCorsair({ plugins: [slazzer({ key })] }).slazzer.api;

it('blocks images.removeBackground before HTTP by default', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		defaultApi.images.removeBackground({
			source_image_url: 'https://example.com/image.png',
			preview: true,
			crop: true,
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('blocks images.enhance before HTTP by default', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		defaultApi.images.enhance({
			base64:
				'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('blocks images.upscale before HTTP by default', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		defaultApi.images.upscale({
			base64:
				'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
			scale: 4,
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('blocks images.colorize before HTTP by default', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		defaultApi.images.colorize({
			base64:
				'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
			render_factor: 20,
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('images.removeBackground sends the documented POST request', async () => {
	const fixture = {
		base64:
			'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
		mediaType: 'image/png',
	};
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(Buffer.from(fixture.base64, 'base64'), {
			headers: { 'content-type': 'image/png' },
		}),
	);
	expect(
		await api.images.removeBackground({
			source_image_url: 'https://example.com/image.png',
			preview: true,
			crop: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.slazzer.com/v2.0/remove_image_background',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(new Headers(init?.headers).has('Content-Type')).toBe(false);
	const data = init?.body;
	if (!(data instanceof FormData))
		throw new Error('Expected multipart request');
	expect(Object.fromEntries(data)).toEqual({
		source_image_url: 'https://example.com/image.png',
		preview: 'true',
		crop: 'true',
	});
});
it('images.removeBackground rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.images.removeBackground({
			source_image_url: 'https://example.com/image.png',
			preview: true,
			crop: true,
		}),
	).rejects.toThrow(/response/);
});

it('images.enhance sends the documented POST request', async () => {
	const fixture = {
		base64:
			'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
		mediaType: 'image/png',
	};
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(Buffer.from(fixture.base64, 'base64'), {
			headers: { 'content-type': 'image/png' },
		}),
	);
	expect(
		await api.images.enhance({
			base64:
				'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.slazzer.com/v2.0/color_enhance',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(new Headers(init?.headers).has('Content-Type')).toBe(false);
	const data = init?.body;
	if (!(data instanceof FormData))
		throw new Error('Expected multipart request');
	const upload = data.get('source_image_file');
	if (!(upload instanceof Blob)) throw new Error('Expected image file');
	expect(upload.type).toBe('image/png');
	expect(Buffer.from(await upload.arrayBuffer()).toString('base64')).toBe(
		fixture.base64,
	);
	data.delete('source_image_file');
	expect(Object.fromEntries(data)).toEqual({});
});
it('images.enhance rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.images.enhance({
			base64:
				'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
		}),
	).rejects.toThrow(/response/);
});

it('images.upscale sends the documented POST request', async () => {
	const fixture = {
		base64:
			'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
		mediaType: 'image/png',
	};
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(Buffer.from(fixture.base64, 'base64'), {
			headers: { 'content-type': 'image/png' },
		}),
	);
	expect(
		await api.images.upscale({
			base64:
				'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
			scale: 4,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.slazzer.com/v2.0/upscale',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(new Headers(init?.headers).has('Content-Type')).toBe(false);
	const data = init?.body;
	if (!(data instanceof FormData))
		throw new Error('Expected multipart request');
	const upload = data.get('source_image_file');
	if (!(upload instanceof Blob)) throw new Error('Expected image file');
	expect(upload.type).toBe('image/png');
	expect(Buffer.from(await upload.arrayBuffer()).toString('base64')).toBe(
		fixture.base64,
	);
	data.delete('source_image_file');
	expect(Object.fromEntries(data)).toEqual({ scale: '4' });
});
it('images.upscale rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.images.upscale({
			base64:
				'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
			scale: 4,
		}),
	).rejects.toThrow(/response/);
});

it('images.colorize sends the documented POST request', async () => {
	const fixture = {
		base64:
			'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
		mediaType: 'image/png',
	};
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(Buffer.from(fixture.base64, 'base64'), {
			headers: { 'content-type': 'image/png' },
		}),
	);
	expect(
		await api.images.colorize({
			base64:
				'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
			render_factor: 20,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.slazzer.com/v2.0/de-oldify',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(new Headers(init?.headers).has('Content-Type')).toBe(false);
	const data = init?.body;
	if (!(data instanceof FormData))
		throw new Error('Expected multipart request');
	const upload = data.get('source_image_file');
	if (!(upload instanceof Blob)) throw new Error('Expected image file');
	expect(upload.type).toBe('image/png');
	expect(Buffer.from(await upload.arrayBuffer()).toString('base64')).toBe(
		fixture.base64,
	);
	data.delete('source_image_file');
	expect(Object.fromEntries(data)).toEqual({ render_factor: '20' });
});
it('images.colorize rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.images.colorize({
			base64:
				'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
			render_factor: 20,
		}),
	).rejects.toThrow(/response/);
});

it('does not retry images.removeBackground after an ambiguous error', async () => {
	expect(slazzer().endpointMeta?.['images.removeBackground']?.riskLevel).toBe(
		'destructive',
	);
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.images.removeBackground({
			source_image_url: 'https://example.com/image.png',
			preview: true,
			crop: true,
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});
