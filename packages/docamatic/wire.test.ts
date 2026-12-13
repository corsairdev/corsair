import { createCorsair } from 'corsair/core';
import { docamatic } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [docamatic({ key, permissions: { mode: 'open' } })],
}).docamatic.api;

it('credits.get sends the documented GET request', async () => {
	const fixture = {
		production: { limit: 1000, used: 250, remaining: 750 },
		test: { limit: 1000, used: 0, remaining: 1000 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.credits.get({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://docamatic.com/api/v1/credits',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('credits.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.credits.get({})).rejects.toThrow(/response/);
});

it('documents.generate sends the documented POST request', async () => {
	const fixture = {
		success: true,
		document: 'https://example.org/document.pdf',
		size: '85.79 KB',
		transaction_id: '341d581a-fe8c-425b-9c8c-e6cf341a364e',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.documents.generate({
			source: '  <h1>Invoice</h1>\n',
			media: 'print',
			format: 'A4',
			margin_top: 2,
			test: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://docamatic.com/api/v1/pdf');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		source: '  <h1>Invoice</h1>\n',
		media: 'print',
		format: 'A4',
		margin_top: 2,
		test: true,
	});
});
it('documents.generate rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.documents.generate({
			source: '  <h1>Invoice</h1>\n',
			media: 'print',
			format: 'A4',
			margin_top: 2,
			test: true,
		}),
	).rejects.toThrow(/response/);
});

it('images.generate sends the documented POST request', async () => {
	const fixture = {
		success: true,
		document: 'https://example.org/document.png',
		size: '85.79 KB',
		transaction_id: '341d581a-fe8c-425b-9c8c-e6cf341a364e',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.images.generate({
			source: 'https://example.org',
			file_type: 'png',
			full_page: true,
			test: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://docamatic.com/api/v1/image');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		source: 'https://example.org',
		file_type: 'png',
		full_page: true,
		test: true,
	});
});
it('images.generate rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.images.generate({
			source: 'https://example.org',
			file_type: 'png',
			full_page: true,
			test: true,
		}),
	).rejects.toThrow(/response/);
});

it('templates.generate sends the documented POST request', async () => {
	const fixture = {
		success: true,
		document: 'https://example.org/document.pdf',
		size: '85.79 KB',
		transaction_id: '341d581a-fe8c-425b-9c8c-e6cf341a364e',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.templates.generate({
			template: 'conference_badge',
			file_type: 'pdf',
			data: { first_name: 'Alex', attendee_type: 'Speaker' },
			test: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://docamatic.com/api/v1/template',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		template: 'conference_badge',
		file_type: 'pdf',
		data: { first_name: 'Alex', attendee_type: 'Speaker' },
		test: true,
	});
});
it('templates.generate rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.templates.generate({
			template: 'conference_badge',
			file_type: 'pdf',
			data: { first_name: 'Alex', attendee_type: 'Speaker' },
			test: true,
		}),
	).rejects.toThrow(/response/);
});

it('documents.writeText sends the documented POST request', async () => {
	const fixture = {
		success: true,
		document: 'https://example.org/document.pdf',
		size: '85.79 KB',
		transaction_id: '341d581a-fe8c-425b-9c8c-e6cf341a364e',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.documents.writeText({
			source: 'https://example.org/form.pdf',
			text: [
				{ text_value: '  Draft  ', text_x: 18, text_y: 100, font_size: 24 },
			],
			test: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://docamatic.com/api/v1/write');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		source: 'https://example.org/form.pdf',
		text: [{ text_value: '  Draft  ', text_x: 18, text_y: 100, font_size: 24 }],
		test: true,
	});
});
it('documents.writeText rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.documents.writeText({
			source: 'https://example.org/form.pdf',
			text: [
				{ text_value: '  Draft  ', text_x: 18, text_y: 100, font_size: 24 },
			],
			test: true,
		}),
	).rejects.toThrow(/response/);
});

it('documents.merge sends the documented POST request', async () => {
	const fixture = {
		success: true,
		document: 'https://example.org/document.pdf',
		size: '85.79 KB',
		transaction_id: '341d581a-fe8c-425b-9c8c-e6cf341a364e',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.documents.merge({
			files: [
				'https://example.org/first.pdf',
				'https://example.org/second.pdf',
			],
			test: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://docamatic.com/api/v1/merge');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		files: ['https://example.org/first.pdf', 'https://example.org/second.pdf'],
		test: true,
	});
});
it('documents.merge rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.documents.merge({
			files: [
				'https://example.org/first.pdf',
				'https://example.org/second.pdf',
			],
			test: true,
		}),
	).rejects.toThrow(/response/);
});
