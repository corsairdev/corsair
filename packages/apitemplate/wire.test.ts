import { createCorsair } from 'corsair/core';
import { apitemplate } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [apitemplate({ key, permissions: { mode: 'open' } })],
}).apitemplate.api;

it('account.get sends the documented GET request', async () => {
	const fixture = {
		status: 'success',
		api_quota: 1000,
		api_remaining: 900,
		api_used: '100.00',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.get({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://rest.apitemplate.io/v2/account-information',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.get({})).rejects.toThrow(/response/);
});

it('templates.list sends the documented GET request', async () => {
	const fixture = {
		status: 'success',
		templates: [
			{ template_id: '004271e0ee394', name: 'Invoice', format: 'PDF' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.templates.list({ limit: 10, offset: 0, format: 'PDF' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://rest.apitemplate.io/v2/list-templates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
		format: 'PDF',
	});
	expect(init?.body).toBeUndefined();
});
it('templates.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.templates.list({ limit: 10, offset: 0, format: 'PDF' }),
	).rejects.toThrow(/response/);
});

it('objects.list sends the documented GET request', async () => {
	const fixture = {
		status: 'success',
		objects: [
			{
				transaction_ref: 'c973f544-fb56-465d-a1bd-35ff0e4b77e7',
				transaction_type: 'PDF',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.objects.list({ limit: 10, offset: 0, transaction_type: 'PDF' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://rest.apitemplate.io/v2/list-objects',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
		transaction_type: 'PDF',
	});
	expect(init?.body).toBeUndefined();
});
it('objects.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.objects.list({ limit: 10, offset: 0, transaction_type: 'PDF' }),
	).rejects.toThrow(/response/);
});

it('pdf.fromTemplate sends the documented POST request', async () => {
	const fixture = {
		status: 'success',
		download_url: 'https://example.org/output.pdf',
		transaction_ref: 'a0430897-2c94-40e1-a09b-57403d811ceb',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.pdf.fromTemplate({
			data: { company_name: 'Acme', amount: '$500' },
			expiration: 60,
			template_id: '004271e0ee394',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://rest.apitemplate.io/v2/create-pdf',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		expiration: '60',
		template_id: '004271e0ee394',
	});
	expect(JSON.parse(String(init?.body))).toEqual({
		company_name: 'Acme',
		amount: '$500',
	});
});
it('pdf.fromTemplate rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.pdf.fromTemplate({
			data: { company_name: 'Acme', amount: '$500' },
			expiration: 60,
			template_id: '004271e0ee394',
		}),
	).rejects.toThrow(/response/);
});

it('images.generate sends the documented POST request', async () => {
	const fixture = {
		status: 'success',
		download_url: 'https://example.org/output.jpeg',
		transaction_ref: 'a0430897-2c94-40e1-a09b-57403d811ceb',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.images.generate({
			overrides: [{ name: 'title', text: 'Hello' }],
			expiration: 60,
			template_id: '12577b29420496',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://rest.apitemplate.io/v2/create-image',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		expiration: '60',
		template_id: '12577b29420496',
	});
	expect(JSON.parse(String(init?.body))).toEqual({
		overrides: [{ name: 'title', text: 'Hello' }],
	});
});
it('images.generate rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.images.generate({
			overrides: [{ name: 'title', text: 'Hello' }],
			expiration: 60,
			template_id: '12577b29420496',
		}),
	).rejects.toThrow(/response/);
});

it('pdf.fromHtml sends the documented POST request', async () => {
	const fixture = {
		status: 'success',
		download_url: 'https://example.org/output.pdf',
		transaction_ref: 'a0430897-2c94-40e1-a09b-57403d811ceb',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.pdf.fromHtml({ body: '<h1>Receipt</h1>', expiration: 60 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://rest.apitemplate.io/v2/create-pdf-from-html',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ expiration: '60' });
	expect(JSON.parse(String(init?.body))).toEqual({ body: '<h1>Receipt</h1>' });
});
it('pdf.fromHtml rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.pdf.fromHtml({ body: '<h1>Receipt</h1>', expiration: 60 }),
	).rejects.toThrow(/response/);
});

it('pdf.fromMarkdown sends the documented POST request', async () => {
	const fixture = {
		status: 'success',
		download_url: 'https://example.org/output.pdf',
		transaction_ref: 'a0430897-2c94-40e1-a09b-57403d811ceb',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.pdf.fromMarkdown({ body: '    echo hello\n', expiration: 60 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://rest.apitemplate.io/v2/create-pdf-from-markdown',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ expiration: '60' });
	expect(JSON.parse(String(init?.body))).toEqual({ body: '    echo hello\n' });
});
it('pdf.fromMarkdown rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.pdf.fromMarkdown({ body: '    echo hello\n', expiration: 60 }),
	).rejects.toThrow(/response/);
});

it('pdf.fromUrl sends the documented POST request', async () => {
	const fixture = {
		status: 'success',
		download_url: 'https://example.org/output.pdf',
		transaction_ref: 'a0430897-2c94-40e1-a09b-57403d811ceb',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.pdf.fromUrl({ url: 'https://example.org', expiration: 60 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://rest.apitemplate.io/v2/create-pdf-from-url',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ expiration: '60' });
	expect(JSON.parse(String(init?.body))).toEqual({
		url: 'https://example.org',
	});
});
it('pdf.fromUrl rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.pdf.fromUrl({ url: 'https://example.org', expiration: 60 }),
	).rejects.toThrow(/response/);
});

it('pdf.merge sends the documented POST request', async () => {
	const fixture = {
		status: 'success',
		primary_url: 'https://example.org/all.pdf',
		transaction_ref: 'a0430897-2c94-40e1-a09b-57403d811ceb',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.pdf.merge({
			urls: ['https://example.org/one.pdf', 'https://example.org/two.pdf'],
			expiration: 60,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://rest.apitemplate.io/v2/merge-pdfs',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		urls: ['https://example.org/one.pdf', 'https://example.org/two.pdf'],
		expiration: 60,
	});
});
it('pdf.merge rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.pdf.merge({
			urls: ['https://example.org/one.pdf', 'https://example.org/two.pdf'],
			expiration: 60,
		}),
	).rejects.toThrow(/response/);
});
