import { createCorsair } from 'corsair/core';
import { eledopdf } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [eledopdf({ key, permissions: { mode: 'open' } })],
}).eledopdf.api;

it('templates.list sends the documented GET request', async () => {
	const fixture = {
		templates: [{ id: 'invoice', name: 'Invoice', version: 1 }],
		total: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.templates.list({ scope: 'Mine', page: 1, limit: 10 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://eledo.online/api/RESTv1/List',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		scope: 'Mine',
		page: '1',
		limit: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('templates.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.templates.list({ scope: 'Mine', page: 1, limit: 10 }),
	).rejects.toThrow(/response/);
});

it('profile.get sends the documented GET request', async () => {
	const fixture = { account: 'user@example.com' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.profile.get({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://eledo.online/api/RESTv1/Profile',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('profile.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.profile.get({})).rejects.toThrow(/response/);
});

it('templates.getSchema sends the documented GET request', async () => {
	const fixture = { schema: [{ key: 'name', type: 'string' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.templates.getSchema({
			template_id: 'invoice',
			template_version: 1,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://eledo.online/api/RESTv1/Schema/invoice/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('templates.getSchema rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.templates.getSchema({ template_id: 'invoice', template_version: 1 }),
	).rejects.toThrow(/response/);
});

it('documents.generate sends the documented POST request', async () => {
	const fixture = { base64: 'JVBERi0xLjQ=' };
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('%PDF-1.4', {
			headers: { 'Content-Type': 'application/pdf' },
		}),
	);
	expect(
		await api.documents.generate({
			templateId: 'invoice',
			file: { name: 'Demo' },
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://eledo.online/api/RESTv1/Generate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		templateId: 'invoice',
		file: { name: 'Demo' },
	});
});
it('documents.generate rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.documents.generate({ templateId: 'invoice', file: { name: 'Demo' } }),
	).rejects.toThrow(/response/);
});

it('documents.createFile sends the documented POST request', async () => {
	const fixture = { url: 'https://eledo.online/download/demo', errors: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.documents.createFile({
			templateId: 'invoice',
			file: null,
			temporary: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://eledo.online/api/RESTv1/CreateFile',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		templateId: 'invoice',
		file: null,
		temporary: true,
	});
});
it('documents.createFile rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.documents.createFile({
			templateId: 'invoice',
			file: null,
			temporary: true,
		}),
	).rejects.toThrow(/response/);
});
