import { createCorsair } from 'corsair/core';
import { docupotion } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [docupotion({ key, permissions: { mode: 'open' } })],
}).docupotion.api;

it('account.get sends the documented GET request', async () => {
	const fixture = { success: true, documents_used: 108, documents_limit: 1500 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.get({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.docupotion.com/v1/account',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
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
		templates: [{ templateId: 'h2h5rsap2rb3opc', templateName: 'Invoice' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.templates.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.docupotion.com/v1/templates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('templates.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.templates.list({})).rejects.toThrow(/response/);
});

it('documents.create sends the documented POST request', async () => {
	const fixture = { success: true, url: 'https://example.org/INV-001.pdf' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.documents.create({
			templateId: 'h2h5rsap2rb3opc',
			data: { number: 'INV-001' },
			format: 'pdf',
			output: 'url',
			expiration: 60,
			s3_bucket: true,
			s3_key: 'invoices/INV-001',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.docupotion.com/v1/create',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		templateId: 'h2h5rsap2rb3opc',
		data: { number: 'INV-001' },
		format: 'pdf',
		output: 'url',
		expiration: 60,
		s3_bucket: true,
		s3_key: 'invoices/INV-001',
	});
});
it('documents.create rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.documents.create({
			templateId: 'h2h5rsap2rb3opc',
			data: { number: 'INV-001' },
			format: 'pdf',
			output: 'url',
			expiration: 60,
			s3_bucket: true,
			s3_key: 'invoices/INV-001',
		}),
	).rejects.toThrow(/response/);
});
