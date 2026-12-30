import { createCorsair } from 'corsair/core';
import { pdfgen } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [pdfgen({ key, permissions: { mode: 'open' } })],
}).pdfgen.api;

it('account.get sends the documented GET request', async () => {
	const fixture = {
		data: { id: 'clx123', plan: 'starter', usage: { used: 42, limit: 1000 } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.get({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://pdfgen.com/api/v1/me');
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

it('templates.list sends the documented GET request', async () => {
	const fixture = {
		data: [{ id: 'clx123', name: 'Invoice', engine: 'handlebars' }],
		total: 1,
		limit: 50,
		offset: 0,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.templates.list({ limit: 50, offset: 0 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://pdfgen.com/api/v1/templates');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '50',
		offset: '0',
	});
	expect(init?.body).toBeUndefined();
});
it('templates.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.templates.list({ limit: 50, offset: 0 })).rejects.toThrow(
		/response/,
	);
});

it('templates.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: 'clx123',
			name: 'Invoice',
			engine: 'handlebars',
			content: '<h1>{{title}}</h1>',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.templates.get({ id: 'clx123' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://pdfgen.com/api/v1/templates/clx123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('templates.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.templates.get({ id: 'clx123' })).rejects.toThrow(/response/);
});

it('logs.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 'log123',
				endpoint: '/api/v1/generate',
				method: 'POST',
				statusCode: 200,
				billed: true,
			},
		],
		limit: 50,
		offset: 0,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.logs.list({ limit: 50, offset: 0 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://pdfgen.com/api/v1/logs');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '50',
		offset: '0',
	});
	expect(init?.body).toBeUndefined();
});
it('logs.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.logs.list({ limit: 50, offset: 0 })).rejects.toThrow(
		/response/,
	);
});

it('pdf.fromTemplate sends the documented POST request', async () => {
	const fixture = { url: 'https://example.org/receipt.pdf' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.pdf.fromTemplate({
			template_id: 'clx123',
			data: { title: 'Invoice' },
			export_type: 'url',
			expiry_time: 60,
			format: 'Letter',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://pdfgen.com/api/v1/generate');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		template_id: 'clx123',
		data: { title: 'Invoice' },
		export_type: 'url',
		expiry_time: 60,
		format: 'Letter',
	});
});
it('pdf.fromTemplate rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.pdf.fromTemplate({
			template_id: 'clx123',
			data: { title: 'Invoice' },
			export_type: 'url',
			expiry_time: 60,
			format: 'Letter',
		}),
	).rejects.toThrow(/response/);
});

it('pdf.fromHtml sends the documented POST request', async () => {
	const fixture = { url: 'https://example.org/receipt.pdf' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.pdf.fromHtml({
			html: '<h1>{{title}}</h1>',
			data: { title: 'Receipt' },
			export_type: 'url',
			expiry_time: 60,
			format: 'Letter',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://pdfgen.com/api/v1/generate');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		html: '<h1>{{title}}</h1>',
		data: { title: 'Receipt' },
		export_type: 'url',
		expiry_time: 60,
		format: 'Letter',
	});
});
it('pdf.fromHtml rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.pdf.fromHtml({
			html: '<h1>{{title}}</h1>',
			data: { title: 'Receipt' },
			export_type: 'url',
			expiry_time: 60,
			format: 'Letter',
		}),
	).rejects.toThrow(/response/);
});

it('pdf.fromMarkdown sends the documented POST request', async () => {
	const fixture = { url: 'https://example.org/receipt.pdf' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.pdf.fromMarkdown({
			markdown: '# Report',
			export_type: 'url',
			expiry_time: 60,
			format: 'Letter',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://pdfgen.com/api/v1/generate');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		markdown: '# Report',
		export_type: 'url',
		expiry_time: 60,
		format: 'Letter',
	});
});
it('pdf.fromMarkdown rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.pdf.fromMarkdown({
			markdown: '# Report',
			export_type: 'url',
			expiry_time: 60,
			format: 'Letter',
		}),
	).rejects.toThrow(/response/);
});

it('pdf.fromPrompt sends the documented POST request', async () => {
	const fixture = { url: 'https://example.org/receipt.pdf' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.pdf.fromPrompt({
			prompt: 'A short product announcement for a new bicycle.',
			export_type: 'url',
			expiry_time: 60,
			format: 'Letter',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://pdfgen.com/api/v1/generate');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		prompt: 'A short product announcement for a new bicycle.',
		export_type: 'url',
		expiry_time: 60,
		format: 'Letter',
	});
});
it('pdf.fromPrompt rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.pdf.fromPrompt({
			prompt: 'A short product announcement for a new bicycle.',
			export_type: 'url',
			expiry_time: 60,
			format: 'Letter',
		}),
	).rejects.toThrow(/response/);
});
