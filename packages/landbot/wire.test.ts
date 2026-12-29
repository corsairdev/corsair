import { createCorsair } from 'corsair/core';
import { landbot } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [landbot({ key })] }).landbot.api;

it('channels.list sends the documented GET request', async () => {
	const fixture = {
		success: true,
		total: 1,
		channels: [{ id: 42, name: 'Help', type: 'landbot' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.channels.list({ limit: 10, offset: 0 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.landbot.io/v1/channels/');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Token ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
	});
	expect(init?.body).toBeUndefined();
});
it('channels.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.channels.list({ limit: 10, offset: 0 })).rejects.toThrow(
		/response/,
	);
});

it('channels.get sends the documented GET request', async () => {
	const fixture = {
		success: true,
		channel: { id: 42, name: 'Help', type: 'landbot' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.channels.get({ channel_id: 42 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.landbot.io/v1/channels/42/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Token ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('channels.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.channels.get({ channel_id: 42 })).rejects.toThrow(
		/response/,
	);
});

it('channels.listTemplates sends the documented GET request', async () => {
	const fixture = { success: true, templates: [{ id: 1, text: 'Welcome' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.channels.listTemplates({ channel_id: 42 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.landbot.io/v1/channels/whatsapp/templates/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Token ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ channel_id: '42' });
	expect(init?.body).toBeUndefined();
});
it('channels.listTemplates rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.channels.listTemplates({ channel_id: 42 })).rejects.toThrow(
		/response/,
	);
});

it('customers.list sends the documented GET request', async () => {
	const fixture = {
		success: true,
		total: 6,
		customers: [{ id: 7, channel_id: 42, archived: false }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.customers.list({
			channel_id: 42,
			limit: 10,
			offset: 5,
			archived: false,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.landbot.io/v1/customers/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Token ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		channel_id: '42',
		limit: '10',
		offset: '5',
		archived: 'false',
	});
	expect(init?.body).toBeUndefined();
});
it('customers.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.customers.list({
			channel_id: 42,
			limit: 10,
			offset: 5,
			archived: false,
		}),
	).rejects.toThrow(/response/);
});

it('customers.get sends the documented GET request', async () => {
	const fixture = {
		success: true,
		customer: { id: 7, channel_id: 42, archived: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.customers.get({ customer_id: 7 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.landbot.io/v1/customers/7/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Token ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('customers.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.customers.get({ customer_id: 7 })).rejects.toThrow(
		/response/,
	);
});

it('customers.listMessages sends the documented GET request', async () => {
	const fixture = {
		success: true,
		messages: [{ type: 'text', message: 'Hello' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.customers.listMessages({ customer_id: 7 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.landbot.io/v1/customers/7/messages/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Token ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('customers.listMessages rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.customers.listMessages({ customer_id: 7 })).rejects.toThrow(
		/response/,
	);
});

it('widgets.list sends the documented GET request', async () => {
	const fixture = {
		success: true,
		widgets: [{ id: 11, channel_id: 42, name: 'Newsletter' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.widgets.list({ channel_id: 42 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.landbot.io/v1/channels/42/widgets/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Token ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('widgets.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.widgets.list({ channel_id: 42 })).rejects.toThrow(
		/response/,
	);
});

it('widgets.get sends the documented GET request', async () => {
	const fixture = {
		success: true,
		widget: { id: 11, channel_id: 42, name: 'Newsletter' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.widgets.get({ channel_id: 42, widget_id: 11 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.landbot.io/v1/channels/42/widgets/11/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Token ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('widgets.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.widgets.get({ channel_id: 42, widget_id: 11 }),
	).rejects.toThrow(/response/);
});
