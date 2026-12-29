import { createCorsair } from 'corsair/core';
import { kapsoEndpointInputSchemas, kapsoEndpointMeta } from './endpoints';
import { kapso } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [kapso({ key, permissions: { mode: 'open' } })],
}).kapso.api;

it('customers.list sends the documented GET request', async () => {
	const fixture = {
		data: [],
		meta: { per_page: 1, total_pages: 1, total_count: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['customers.list'].parse({
		per_page: 1,
		page: 1,
	});
	expect(await api.customers.list(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['customers.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/customers',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ per_page: ['1'], page: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('customers.create sends the documented POST request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			name: 'Weekly updates',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = kapsoEndpointInputSchemas['customers.create'].parse({
		body: { customer: { name: 'Weekly updates' } },
	});
	expect(await api.customers.create(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['customers.create'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/customers',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		customer: { name: 'Weekly updates' },
	});
});

it('customers.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			name: 'Weekly updates',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['customers.get'].parse({
		customer_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.customers.get(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['customers.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/customers/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('customers.update sends the documented PATCH request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			name: 'Weekly updates',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['customers.update'].parse({
		customer_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { customer: { name: 'Example Inc' } },
	});
	expect(await api.customers.update(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['customers.update'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/customers/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		customer: { name: 'Example Inc' },
	});
});

it('customers.delete sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = kapsoEndpointInputSchemas['customers.delete'].parse({
		customer_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.customers.delete(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['customers.delete'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/customers/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('setup.listCustomerSetupAttempts sends the documented GET request', async () => {
	const fixture = {
		data: [],
		paging: { cursors: {}, next: 'example', previous: 'example' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'setup.listCustomerSetupAttempts'
	].parse({ customer_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa', limit: 1 });
	expect(await api.setup.listCustomerSetupAttempts(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['setup.listCustomerSetupAttempts'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/customers/e85fe415-70f1-4aab-84b7-387ffa301ffa/setup_attempts',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('setup.listCustomerSetupLinks sends the documented GET request', async () => {
	const fixture = {
		data: [],
		meta: { per_page: 1, total_pages: 1, total_count: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['setup.listCustomerSetupLinks'].parse(
		{
			customer_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			per_page: 1,
			page: 1,
		},
	);
	expect(await api.setup.listCustomerSetupLinks(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['setup.listCustomerSetupLinks'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/customers/e85fe415-70f1-4aab-84b7-387ffa301ffa/setup_links',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ per_page: ['1'], page: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('setup.createCustomerSetupLink sends the documented POST request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			status: 'active',
			created_at: '2026-08-02T00:00:00Z',
			url: 'https://example.com/hook',
			meta_billing_mode: 'customer_managed',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = kapsoEndpointInputSchemas[
		'setup.createCustomerSetupLink'
	].parse({
		customer_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: {
			setup_link: { success_redirect_url: 'https://example.com/success' },
		},
	});
	expect(await api.setup.createCustomerSetupLink(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['setup.createCustomerSetupLink'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/customers/e85fe415-70f1-4aab-84b7-387ffa301ffa/setup_links',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		setup_link: { success_redirect_url: 'https://example.com/success' },
	});
});

it('setup.updateCustomerSetupLink sends the documented PATCH request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			status: 'active',
			created_at: '2026-08-02T00:00:00Z',
			url: 'https://example.com/hook',
			meta_billing_mode: 'customer_managed',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'setup.updateCustomerSetupLink'
	].parse({
		customer_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		setup_link_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: {
			setup_link: { success_redirect_url: 'https://example.com/success' },
		},
	});
	expect(await api.setup.updateCustomerSetupLink(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['setup.updateCustomerSetupLink'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/customers/e85fe415-70f1-4aab-84b7-387ffa301ffa/setup_links/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		setup_link: { success_redirect_url: 'https://example.com/success' },
	});
});

it('webhooks.listProjectWebhooks sends the documented GET request', async () => {
	const fixture = {
		data: [],
		meta: { per_page: 1, total_pages: 1, total_count: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['webhooks.listProjectWebhooks'].parse(
		{ page: 1, per_page: 1 },
	);
	expect(await api.webhooks.listProjectWebhooks(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['webhooks.listProjectWebhooks'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/webhooks',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ page: ['1'], per_page: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('webhooks.createProjectWebhook sends the documented POST request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			url: 'https://example.com/hook',
			events: [],
			active: true,
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
			project_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = kapsoEndpointInputSchemas[
		'webhooks.createProjectWebhook'
	].parse({ body: { whatsapp_webhook: { url: 'https://example.com/hook' } } });
	expect(await api.webhooks.createProjectWebhook(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['webhooks.createProjectWebhook'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/webhooks',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		whatsapp_webhook: { url: 'https://example.com/hook' },
	});
});

it('webhooks.getProjectWebhook sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			url: 'https://example.com/hook',
			events: [],
			active: true,
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
			project_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['webhooks.getProjectWebhook'].parse({
		webhook_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.webhooks.getProjectWebhook(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['webhooks.getProjectWebhook'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/webhooks/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('webhooks.updateProjectWebhook sends the documented PATCH request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			url: 'https://example.com/hook',
			events: [],
			active: true,
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
			project_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'webhooks.updateProjectWebhook'
	].parse({
		webhook_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { whatsapp_webhook: { url: 'https://example.com/hooks' } },
	});
	expect(await api.webhooks.updateProjectWebhook(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['webhooks.updateProjectWebhook'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/webhooks/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		whatsapp_webhook: { url: 'https://example.com/hooks' },
	});
});

it('webhooks.deleteProjectWebhook sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = kapsoEndpointInputSchemas[
		'webhooks.deleteProjectWebhook'
	].parse({ webhook_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' });
	expect(await api.webhooks.deleteProjectWebhook(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['webhooks.deleteProjectWebhook'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/webhooks/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('webhooks.testProjectWebhook sends the documented POST request', async () => {
	const fixture = { data: { success: true } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['webhooks.testProjectWebhook'].parse({
		webhook_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { event_type: 'project.event' },
	});
	expect(await api.webhooks.testProjectWebhook(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['webhooks.testProjectWebhook'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/webhooks/e85fe415-70f1-4aab-84b7-387ffa301ffa/test',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		event_type: 'project.event',
	});
});

it('phoneNumbers.list sends the documented GET request', async () => {
	const fixture = {
		data: [],
		meta: { per_page: 1, total_pages: 1, total_count: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['phoneNumbers.list'].parse({
		per_page: 1,
		page: 1,
	});
	expect(await api.phoneNumbers.list(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['phoneNumbers.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/phone_numbers',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ per_page: ['1'], page: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('phoneNumbers.createCustomerPhoneNumber sends the documented POST request', async () => {
	const fixture = {
		data: {
			id: 'example',
			internal_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			phone_number_id: 'example',
			name: 'Weekly updates',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = kapsoEndpointInputSchemas[
		'phoneNumbers.createCustomerPhoneNumber'
	].parse({
		customer_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: {
			whatsapp_phone_number: {
				name: 'Weekly updates',
				phone_number_id: 'example',
				business_account_id: 'example',
				access_token: 'example',
			},
		},
	});
	expect(await api.phoneNumbers.createCustomerPhoneNumber(input)).toEqual(
		fixture,
	);
	expect(
		kapsoEndpointMeta['phoneNumbers.createCustomerPhoneNumber'].riskLevel,
	).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/customers/e85fe415-70f1-4aab-84b7-387ffa301ffa/whatsapp/phone_numbers',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		whatsapp_phone_number: {
			name: 'Weekly updates',
			phone_number_id: 'example',
			business_account_id: 'example',
			access_token: 'example',
		},
	});
});

it('phoneNumbers.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: 'example',
			internal_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			phone_number_id: 'example',
			name: 'Weekly updates',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['phoneNumbers.get'].parse({
		phone_number_id: 'example',
	});
	expect(await api.phoneNumbers.get(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['phoneNumbers.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/phone_numbers/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('phoneNumbers.update sends the documented PATCH request', async () => {
	const fixture = {
		data: {
			id: 'example',
			internal_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			phone_number_id: 'example',
			name: 'Weekly updates',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['phoneNumbers.update'].parse({
		phone_number_id: 'example',
		body: { whatsapp_phone_number: { name: 'Support' } },
	});
	expect(await api.phoneNumbers.update(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['phoneNumbers.update'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/phone_numbers/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		whatsapp_phone_number: { name: 'Support' },
	});
});

it('phoneNumbers.delete sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = kapsoEndpointInputSchemas['phoneNumbers.delete'].parse({
		phone_number_id: 'example',
	});
	expect(await api.phoneNumbers.delete(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['phoneNumbers.delete'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/phone_numbers/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('phoneNumbers.getPhoneNumberHealth sends the documented GET request', async () => {
	const fixture = { status: 'healthy', timestamp: '2026-08-02T00:00:00Z' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'phoneNumbers.getPhoneNumberHealth'
	].parse({ phone_number_id: 'example' });
	expect(await api.phoneNumbers.getPhoneNumberHealth(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['phoneNumbers.getPhoneNumberHealth'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/phone_numbers/example/health',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('webhooks.listPhoneNumberWebhooks sends the documented GET request', async () => {
	const fixture = {
		data: [],
		meta: { per_page: 1, total_pages: 1, total_count: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'webhooks.listPhoneNumberWebhooks'
	].parse({ phone_number_id: 'example', per_page: 1, page: 1 });
	expect(await api.webhooks.listPhoneNumberWebhooks(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['webhooks.listPhoneNumberWebhooks'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/phone_numbers/example/webhooks',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ per_page: ['1'], page: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('webhooks.createPhoneNumberWebhook sends the documented POST request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			url: 'https://example.com/hook',
			events: [],
			active: true,
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
			project_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = kapsoEndpointInputSchemas[
		'webhooks.createPhoneNumberWebhook'
	].parse({
		phone_number_id: 'example',
		body: {
			whatsapp_webhook: {
				url: 'https://example.com/hook',
				secret_key: 'example',
			},
		},
	});
	expect(await api.webhooks.createPhoneNumberWebhook(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['webhooks.createPhoneNumberWebhook'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/phone_numbers/example/webhooks',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		whatsapp_webhook: {
			url: 'https://example.com/hook',
			secret_key: 'example',
		},
	});
});

it('webhooks.getPhoneNumberWebhook sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			url: 'https://example.com/hook',
			events: [],
			active: true,
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
			project_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'webhooks.getPhoneNumberWebhook'
	].parse({
		phone_number_id: 'example',
		webhook_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.webhooks.getPhoneNumberWebhook(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['webhooks.getPhoneNumberWebhook'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/phone_numbers/example/webhooks/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('webhooks.updatePhoneNumberWebhook sends the documented PATCH request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			url: 'https://example.com/hook',
			events: [],
			active: true,
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
			project_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'webhooks.updatePhoneNumberWebhook'
	].parse({
		phone_number_id: 'example',
		webhook_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { whatsapp_webhook: { url: 'https://example.com/hooks' } },
	});
	expect(await api.webhooks.updatePhoneNumberWebhook(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['webhooks.updatePhoneNumberWebhook'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/phone_numbers/example/webhooks/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		whatsapp_webhook: { url: 'https://example.com/hooks' },
	});
});

it('webhooks.deletePhoneNumberWebhook sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = kapsoEndpointInputSchemas[
		'webhooks.deletePhoneNumberWebhook'
	].parse({
		phone_number_id: 'example',
		webhook_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.webhooks.deletePhoneNumberWebhook(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['webhooks.deletePhoneNumberWebhook'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/phone_numbers/example/webhooks/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('broadcasts.list sends the documented GET request', async () => {
	const fixture = {
		data: [],
		meta: { per_page: 1, total_pages: 1, total_count: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['broadcasts.list'].parse({
		per_page: 1,
		page: 1,
	});
	expect(await api.broadcasts.list(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['broadcasts.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/broadcasts',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ per_page: ['1'], page: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('broadcasts.create sends the documented POST request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			name: 'Weekly updates',
			status: 'draft',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
			total_recipients: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = kapsoEndpointInputSchemas['broadcasts.create'].parse({
		body: {
			whatsapp_broadcast: {
				name: 'Weekly updates',
				phone_number_id: 'example',
				whatsapp_template_id: 'example',
			},
		},
	});
	expect(await api.broadcasts.create(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['broadcasts.create'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/broadcasts',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		whatsapp_broadcast: {
			name: 'Weekly updates',
			phone_number_id: 'example',
			whatsapp_template_id: 'example',
		},
	});
});

it('broadcasts.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			name: 'Weekly updates',
			status: 'draft',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
			total_recipients: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['broadcasts.get'].parse({
		broadcast_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.broadcasts.get(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['broadcasts.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/broadcasts/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('broadcasts.updateBroadcastStatus sends the documented PATCH request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			name: 'Weekly updates',
			status: 'draft',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
			total_recipients: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'broadcasts.updateBroadcastStatus'
	].parse({
		broadcast_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { whatsapp_broadcast: { status: 'draft' } },
	});
	expect(await api.broadcasts.updateBroadcastStatus(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['broadcasts.updateBroadcastStatus'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/broadcasts/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		whatsapp_broadcast: { status: 'draft' },
	});
});

it('broadcasts.listBroadcastRecipients sends the documented GET request', async () => {
	const fixture = {
		data: [],
		meta: { per_page: 1, total_pages: 1, total_count: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'broadcasts.listBroadcastRecipients'
	].parse({
		broadcast_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		per_page: 1,
		page: 1,
	});
	expect(await api.broadcasts.listBroadcastRecipients(input)).toEqual(fixture);
	expect(
		kapsoEndpointMeta['broadcasts.listBroadcastRecipients'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/broadcasts/e85fe415-70f1-4aab-84b7-387ffa301ffa/recipients',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ per_page: ['1'], page: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('broadcasts.addBroadcastRecipients sends the documented POST request', async () => {
	const fixture = { data: { added: 1, duplicates: 1, errors: [] } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = kapsoEndpointInputSchemas[
		'broadcasts.addBroadcastRecipients'
	].parse({
		broadcast_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: {
			whatsapp_broadcast: { recipients: [{ phone_number: '12025550120' }] },
		},
	});
	expect(await api.broadcasts.addBroadcastRecipients(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['broadcasts.addBroadcastRecipients'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/broadcasts/e85fe415-70f1-4aab-84b7-387ffa301ffa/recipients',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		whatsapp_broadcast: { recipients: [{ phone_number: '12025550120' }] },
	});
});

it('broadcasts.clearBroadcastRecipients sends the documented DELETE request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			name: 'Weekly updates',
			status: 'draft',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
			total_recipients: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'broadcasts.clearBroadcastRecipients'
	].parse({ broadcast_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' });
	expect(await api.broadcasts.clearBroadcastRecipients(input)).toEqual(fixture);
	expect(
		kapsoEndpointMeta['broadcasts.clearBroadcastRecipients'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/broadcasts/e85fe415-70f1-4aab-84b7-387ffa301ffa/recipients',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('broadcasts.send sends the documented POST request', async () => {
	const fixture = {
		data: { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa', status: 'example' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = kapsoEndpointInputSchemas['broadcasts.send'].parse({
		broadcast_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.broadcasts.send(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['broadcasts.send'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/broadcasts/e85fe415-70f1-4aab-84b7-387ffa301ffa/send',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('broadcasts.schedule sends the documented POST request', async () => {
	const fixture = {
		data: { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa', status: 'example' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = kapsoEndpointInputSchemas['broadcasts.schedule'].parse({
		broadcast_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { scheduled_at: '2026-08-02T00:00:00Z' },
	});
	expect(await api.broadcasts.schedule(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['broadcasts.schedule'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/broadcasts/e85fe415-70f1-4aab-84b7-387ffa301ffa/schedule',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		scheduled_at: '2026-08-02T00:00:00Z',
	});
});

it('broadcasts.cancel sends the documented POST request', async () => {
	const fixture = {
		data: { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa', status: 'example' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['broadcasts.cancel'].parse({
		broadcast_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.broadcasts.cancel(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['broadcasts.cancel'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/broadcasts/e85fe415-70f1-4aab-84b7-387ffa301ffa/cancel',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('messages.list sends the documented GET request', async () => {
	const fixture = { data: [], paging: {} };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['messages.list'].parse({ limit: 1 });
	expect(await api.messages.list(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['messages.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/messages',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('messages.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: 'example',
			timestamp: 'example',
			type: 'text',
			kapso: {
				direction: 'inbound',
				status: 'pending',
				whatsapp_conversation_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['messages.get'].parse({
		message_id: 'example',
	});
	expect(await api.messages.get(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['messages.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/messages/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('conversations.list sends the documented GET request', async () => {
	const fixture = { data: [], paging: {} };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['conversations.list'].parse({
		limit: 1,
	});
	expect(await api.conversations.list(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['conversations.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/conversations',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('conversations.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			status: 'active',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['conversations.get'].parse({
		conversation_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.conversations.get(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['conversations.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/conversations/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('conversations.update sends the documented PATCH request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			status: 'active',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['conversations.update'].parse({
		conversation_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { whatsapp_conversation: { status: 'active' } },
	});
	expect(await api.conversations.update(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['conversations.update'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/conversations/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		whatsapp_conversation: { status: 'active' },
	});
});

it('assignments.listConversationAssignments sends the documented GET request', async () => {
	const fixture = {
		data: [],
		meta: { per_page: 1, total_pages: 1, total_count: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'assignments.listConversationAssignments'
	].parse({
		conversation_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		per_page: 1,
		page: 1,
	});
	expect(await api.assignments.listConversationAssignments(input)).toEqual(
		fixture,
	);
	expect(
		kapsoEndpointMeta['assignments.listConversationAssignments'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/conversations/e85fe415-70f1-4aab-84b7-387ffa301ffa/assignments',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ per_page: ['1'], page: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('assignments.createConversationAssignment sends the documented POST request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			user_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			active: true,
			created_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = kapsoEndpointInputSchemas[
		'assignments.createConversationAssignment'
	].parse({
		conversation_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { assignment: { user_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' } },
	});
	expect(await api.assignments.createConversationAssignment(input)).toEqual(
		fixture,
	);
	expect(
		kapsoEndpointMeta['assignments.createConversationAssignment'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/conversations/e85fe415-70f1-4aab-84b7-387ffa301ffa/assignments',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		assignment: { user_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' },
	});
});

it('assignments.getConversationAssignment sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			user_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			active: true,
			created_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'assignments.getConversationAssignment'
	].parse({
		conversation_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.assignments.getConversationAssignment(input)).toEqual(
		fixture,
	);
	expect(
		kapsoEndpointMeta['assignments.getConversationAssignment'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/conversations/e85fe415-70f1-4aab-84b7-387ffa301ffa/assignments/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('assignments.updateConversationAssignment sends the documented PATCH request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			user_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			active: true,
			created_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'assignments.updateConversationAssignment'
	].parse({
		conversation_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { assignment: { notes: 'Follow up' } },
	});
	expect(await api.assignments.updateConversationAssignment(input)).toEqual(
		fixture,
	);
	expect(
		kapsoEndpointMeta['assignments.updateConversationAssignment'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/conversations/e85fe415-70f1-4aab-84b7-387ffa301ffa/assignments/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		assignment: { notes: 'Follow up' },
	});
});

it('displayNames.listDisplayNameRequests sends the documented GET request', async () => {
	const fixture = {
		data: [],
		meta: { per_page: 1, total_pages: 1, total_count: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'displayNames.listDisplayNameRequests'
	].parse({ phone_number_id: 'example', per_page: 1, page: 1 });
	expect(await api.displayNames.listDisplayNameRequests(input)).toEqual(
		fixture,
	);
	expect(
		kapsoEndpointMeta['displayNames.listDisplayNameRequests'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/phone_numbers/example/display_name_requests',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ per_page: ['1'], page: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('displayNames.createDisplayNameRequest sends the documented POST request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			requested_display_name: 'example',
			status: 'submitted',
			submitted_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = kapsoEndpointInputSchemas[
		'displayNames.createDisplayNameRequest'
	].parse({
		phone_number_id: 'example',
		body: { display_name_request: { new_display_name: 'example' } },
	});
	expect(await api.displayNames.createDisplayNameRequest(input)).toEqual(
		fixture,
	);
	expect(
		kapsoEndpointMeta['displayNames.createDisplayNameRequest'].riskLevel,
	).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/phone_numbers/example/display_name_requests',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		display_name_request: { new_display_name: 'example' },
	});
});

it('displayNames.getDisplayNameRequest sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			requested_display_name: 'example',
			status: 'submitted',
			submitted_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'displayNames.getDisplayNameRequest'
	].parse({
		phone_number_id: 'example',
		request_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.displayNames.getDisplayNameRequest(input)).toEqual(fixture);
	expect(
		kapsoEndpointMeta['displayNames.getDisplayNameRequest'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/phone_numbers/example/display_name_requests/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('contacts.list sends the documented GET request', async () => {
	const fixture = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['contacts.list'].parse({
		page: 1,
		per_page: 1,
		limit: 1,
	});
	expect(await api.contacts.list(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['contacts.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/contacts',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ page: ['1'], per_page: ['1'], limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('contacts.create sends the documented POST request', async () => {
	const fixture = { data: { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = kapsoEndpointInputSchemas['contacts.create'].parse({
		body: { contact: { wa_id: '12025550120' } },
	});
	expect(await api.contacts.create(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['contacts.create'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/contacts',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		contact: { wa_id: '12025550120' },
	});
});

it('contacts.get sends the documented GET request', async () => {
	const fixture = { data: { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['contacts.get'].parse({
		identifier: 'example',
	});
	expect(await api.contacts.get(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['contacts.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/contacts/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('contacts.update sends the documented PATCH request', async () => {
	const fixture = { data: { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['contacts.update'].parse({
		identifier: 'example',
		body: { contact: { display_name: 'Alex' } },
	});
	expect(await api.contacts.update(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['contacts.update'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/contacts/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		contact: { display_name: 'Alex' },
	});
});

it('contacts.erase sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = kapsoEndpointInputSchemas['contacts.erase'].parse({
		identifier: 'example',
	});
	expect(await api.contacts.erase(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['contacts.erase'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/contacts/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('contacts.listContactMarketingPreferences sends the documented GET request', async () => {
	const fixture = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'contacts.listContactMarketingPreferences'
	].parse({ identifier: 'example' });
	expect(await api.contacts.listContactMarketingPreferences(input)).toEqual(
		fixture,
	);
	expect(
		kapsoEndpointMeta['contacts.listContactMarketingPreferences'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/contacts/example/marketing_preferences',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('contacts.getContactMarketingPreference sends the documented GET request', async () => {
	const fixture = { data: { id: 'example' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'contacts.getContactMarketingPreference'
	].parse({ identifier: 'example', phone_number_id: 'example' });
	expect(await api.contacts.getContactMarketingPreference(input)).toEqual(
		fixture,
	);
	expect(
		kapsoEndpointMeta['contacts.getContactMarketingPreference'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/contacts/example/marketing_preferences/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('users.list sends the documented GET request', async () => {
	const fixture = {
		data: [],
		meta: { per_page: 1, total_pages: 1, total_count: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['users.list'].parse({
		per_page: 1,
		page: 1,
	});
	expect(await api.users.list(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['users.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/users',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ per_page: ['1'], page: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('webhooks.listWebhookDeliveries sends the documented GET request', async () => {
	const fixture = { data: [], paging: {} };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'webhooks.listWebhookDeliveries'
	].parse({ limit: 1 });
	expect(await api.webhooks.listWebhookDeliveries(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['webhooks.listWebhookDeliveries'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/webhook_deliveries',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('events.listProjectEventDefinitions sends the documented GET request', async () => {
	const fixture = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'events.listProjectEventDefinitions'
	].parse({});
	expect(await api.events.listProjectEventDefinitions(input)).toEqual(fixture);
	expect(
		kapsoEndpointMeta['events.listProjectEventDefinitions'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/event_definitions',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('events.createProjectEventDefinition sends the documented POST request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			name: 'Weekly updates',
			property_schema: {},
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
			archived_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'events.createProjectEventDefinition'
	].parse({ body: { name: 'order.ready' } });
	expect(await api.events.createProjectEventDefinition(input)).toEqual(fixture);
	expect(
		kapsoEndpointMeta['events.createProjectEventDefinition'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/event_definitions',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'order.ready' });
});

it('events.getProjectEventDefinition sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			name: 'Weekly updates',
			property_schema: {},
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
			archived_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'events.getProjectEventDefinition'
	].parse({ id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' });
	expect(await api.events.getProjectEventDefinition(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['events.getProjectEventDefinition'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/event_definitions/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('events.updateProjectEventDefinition sends the documented PATCH request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			name: 'Weekly updates',
			property_schema: {},
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
			archived_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'events.updateProjectEventDefinition'
	].parse({
		id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { name: 'order.ready' },
	});
	expect(await api.events.updateProjectEventDefinition(input)).toEqual(fixture);
	expect(
		kapsoEndpointMeta['events.updateProjectEventDefinition'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/event_definitions/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'order.ready' });
});

it('events.deleteProjectEventDefinition sends the documented DELETE request', async () => {
	const fixture = { status: 202 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	const input = kapsoEndpointInputSchemas[
		'events.deleteProjectEventDefinition'
	].parse({ id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' });
	expect(await api.events.deleteProjectEventDefinition(input)).toEqual(fixture);
	expect(
		kapsoEndpointMeta['events.deleteProjectEventDefinition'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/event_definitions/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('events.listProjectEvents sends the documented GET request', async () => {
	const fixture = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['events.listProjectEvents'].parse({
		limit: 1,
	});
	expect(await api.events.listProjectEvents(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['events.listProjectEvents'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/events',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('events.createProjectEvent sends the documented POST request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			name: 'Weekly updates',
			occurred_at: '2026-08-02T00:00:00Z',
			conversation_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			properties: {},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = kapsoEndpointInputSchemas['events.createProjectEvent'].parse({
		body: { name: 'order.ready' },
	});
	expect(await api.events.createProjectEvent(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['events.createProjectEvent'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/events',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'order.ready' });
});

it('flows.list sends the documented GET request', async () => {
	const fixture = {
		data: [],
		meta: { per_page: 1, total_pages: 1, total_count: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['flows.list'].parse({
		per_page: 1,
		page: 1,
	});
	expect(await api.flows.list(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['flows.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/flows',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ per_page: ['1'], page: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('flows.create sends the documented POST request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			meta_flow_id: 'example',
			name: 'Weekly updates',
			status: 'draft',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = kapsoEndpointInputSchemas['flows.create'].parse({
		body: { phone_number_id: 'example' },
	});
	expect(await api.flows.create(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['flows.create'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/flows',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		phone_number_id: 'example',
	});
});

it('flows.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			meta_flow_id: 'example',
			name: 'Weekly updates',
			status: 'draft',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['flows.get'].parse({
		flow_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.flows.get(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['flows.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/flows/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('flows.publish sends the documented POST request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			meta_flow_id: 'example',
			name: 'Weekly updates',
			status: 'draft',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['flows.publish'].parse({
		flow_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { phone_number_id: 'example' },
	});
	expect(await api.flows.publish(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['flows.publish'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/flows/e85fe415-70f1-4aab-84b7-387ffa301ffa/publish',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		phone_number_id: 'example',
	});
});

it('flows.listFlowVersions sends the documented GET request', async () => {
	const fixture = {
		data: [],
		meta: { per_page: 1, total_pages: 1, total_count: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['flows.listFlowVersions'].parse({
		flow_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		per_page: 1,
		page: 1,
	});
	expect(await api.flows.listFlowVersions(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['flows.listFlowVersions'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/flows/e85fe415-70f1-4aab-84b7-387ffa301ffa/versions',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ per_page: ['1'], page: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('flows.createFlowVersion sends the documented POST request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			version_label: 'example',
			status: 'draft',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = kapsoEndpointInputSchemas['flows.createFlowVersion'].parse({
		flow_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { flow_json: {} },
	});
	expect(await api.flows.createFlowVersion(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['flows.createFlowVersion'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/flows/e85fe415-70f1-4aab-84b7-387ffa301ffa/versions',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ flow_json: {} });
});

it('flows.getFlowVersion sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			version_label: 'example',
			status: 'draft',
			created_at: '2026-08-02T00:00:00Z',
			updated_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['flows.getFlowVersion'].parse({
		flow_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		version_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.flows.getFlowVersion(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['flows.getFlowVersion'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/platform/v1/whatsapp/flows/e85fe415-70f1-4aab-84b7-387ffa301ffa/versions/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('messages.send sends the documented POST request', async () => {
	const fixture = {
		messaging_product: 'whatsapp',
		contacts: [{ wa_id: '12025550120' }],
		messages: [{ id: 'wamid.123' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['messages.send'].parse({
		phone_number_id: 'example',
		body: {
			messaging_product: 'whatsapp',
			to: '12025550120',
			type: 'text',
			text: { body: 'Order ready' },
		},
	});
	expect(await api.messages.send(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['messages.send'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/messages',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		messaging_product: 'whatsapp',
		to: '12025550120',
		type: 'text',
		text: { body: 'Order ready' },
	});
});

it('messages.sendMarketingMessage sends the documented POST request', async () => {
	const fixture = {
		messaging_product: 'whatsapp',
		contacts: [{ wa_id: '12025550120' }],
		messages: [{ id: 'wamid.123' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'messages.sendMarketingMessage'
	].parse({
		phone_number_id: 'example',
		body: {
			messaging_product: 'whatsapp',
			type: 'template',
			template: { name: 'Weekly updates', language: { code: 'example' } },
			to: '12025550120',
		},
	});
	expect(await api.messages.sendMarketingMessage(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['messages.sendMarketingMessage'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/marketing_messages',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		messaging_product: 'whatsapp',
		type: 'template',
		template: { name: 'Weekly updates', language: { code: 'example' } },
		to: '12025550120',
	});
});

it('username.get sends the documented GET request', async () => {
	const fixture = { status: 'approved' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['username.get'].parse({
		phone_number_id: 'example',
	});
	expect(await api.username.get(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['username.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/username',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('username.set sends the documented POST request', async () => {
	const fixture = { status: 'approved' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['username.set'].parse({
		phone_number_id: 'example',
		body: { username: 'example' },
	});
	expect(await api.username.set(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['username.set'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/username',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ username: 'example' });
});

it('username.delete sends the documented DELETE request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['username.delete'].parse({
		phone_number_id: 'example',
	});
	expect(await api.username.delete(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['username.delete'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/username',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('username.getUsernameSuggestions sends the documented GET request', async () => {
	const fixture = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'username.getUsernameSuggestions'
	].parse({ phone_number_id: 'example' });
	expect(await api.username.getUsernameSuggestions(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['username.getUsernameSuggestions'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/username_suggestions',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('threadControl.threadControl sends the documented POST request', async () => {
	const fixture = { messaging_product: 'example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['threadControl.threadControl'].parse({
		phone_number_id: 'example',
		body: { messaging_product: 'whatsapp', action: 'take', to: '12025550120' },
	});
	expect(await api.threadControl.threadControl(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['threadControl.threadControl'].riskLevel).toBe(
		'write',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/thread_control',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		messaging_product: 'whatsapp',
		action: 'take',
		to: '12025550120',
	});
});

it('calls.list sends the documented GET request', async () => {
	const fixture = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['calls.list'].parse({
		phone_number_id: 'example',
		limit: 1,
	});
	expect(await api.calls.list(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['calls.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/calls',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('calls.performCallAction sends the documented POST request', async () => {
	const fixture = { messaging_product: 'whatsapp', success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['calls.performCallAction'].parse({
		phone_number_id: 'example',
		body: {
			messaging_product: 'whatsapp',
			action: 'reject',
			call_id: 'wacid.123',
		},
	});
	expect(await api.calls.performCallAction(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['calls.performCallAction'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/calls',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		messaging_product: 'whatsapp',
		action: 'reject',
		call_id: 'wacid.123',
	});
});

it('media.getMediaUrl sends the documented GET request', async () => {
	const fixture = { id: 'example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['media.getMediaUrl'].parse({
		media_id: 'example',
		phone_number_id: 'example',
	});
	expect(await api.media.getMediaUrl(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['media.getMediaUrl'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ phone_number_id: ['example'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('media.delete sends the documented DELETE request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['media.delete'].parse({
		media_id: 'example',
	});
	expect(await api.media.delete(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['media.delete'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('templates.list sends the documented GET request', async () => {
	const fixture = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['templates.list'].parse({
		business_account_id: 'example',
		limit: 1,
	});
	expect(await api.templates.list(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['templates.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/message_templates',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('templates.createOrUpdateTemplate sends the documented POST request', async () => {
	const fixture = { id: 'example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'templates.createOrUpdateTemplate'
	].parse({
		business_account_id: 'example',
		body: {
			name: 'weekly_updates',
			language: 'en_US',
			category: 'UTILITY',
			components: [{ type: 'BODY', text: 'Your order is ready for pickup.' }],
		},
	});
	expect(await api.templates.createOrUpdateTemplate(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['templates.createOrUpdateTemplate'].riskLevel).toBe(
		'write',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/message_templates',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'weekly_updates',
		language: 'en_US',
		category: 'UTILITY',
		components: [{ type: 'BODY', text: 'Your order is ready for pickup.' }],
	});
});

it('templates.delete sends the documented DELETE request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['templates.delete'].parse({
		business_account_id: 'example',
		name: 'weekly_updates',
	});
	expect(await api.templates.delete(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['templates.delete'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/message_templates',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ name: ['weekly_updates'] });
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('templates.get sends the documented GET request', async () => {
	const fixture = { id: 'example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['templates.get'].parse({
		business_account_id: 'example',
		template_id: 'example',
	});
	expect(await api.templates.get(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['templates.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/message_templates/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('whatsappBusinessProfile.getBusinessProfile sends the documented GET request', async () => {
	const fixture = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'whatsappBusinessProfile.getBusinessProfile'
	].parse({ phone_number_id: 'example' });
	expect(await api.whatsappBusinessProfile.getBusinessProfile(input)).toEqual(
		fixture,
	);
	expect(
		kapsoEndpointMeta['whatsappBusinessProfile.getBusinessProfile'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/whatsapp_business_profile',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('whatsappBusinessProfile.updateBusinessProfile sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas[
		'whatsappBusinessProfile.updateBusinessProfile'
	].parse({
		phone_number_id: 'example',
		body: { messaging_product: 'whatsapp' },
	});
	expect(
		await api.whatsappBusinessProfile.updateBusinessProfile(input),
	).toEqual(fixture);
	expect(
		kapsoEndpointMeta['whatsappBusinessProfile.updateBusinessProfile']
			.riskLevel,
	).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/whatsapp_business_profile',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		messaging_product: 'whatsapp',
	});
});

it('callPermissions.get sends the documented GET request', async () => {
	const fixture = {
		messaging_product: 'whatsapp',
		permission: { status: 'no_permission' },
		actions: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['callPermissions.get'].parse({
		phone_number_id: 'example',
		user_wa_id: '12025550120',
	});
	expect(await api.callPermissions.get(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['callPermissions.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/call_permissions',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ user_wa_id: ['12025550120'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('blockUsers.listBlockedUsers sends the documented GET request', async () => {
	const fixture = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['blockUsers.listBlockedUsers'].parse({
		phone_number_id: 'example',
	});
	expect(await api.blockUsers.listBlockedUsers(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['blockUsers.listBlockedUsers'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/block_users',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('blockUsers.blockUsers sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['blockUsers.blockUsers'].parse({
		phone_number_id: 'example',
		body: { block_users: [{ user: 'example' }] },
	});
	expect(await api.blockUsers.blockUsers(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['blockUsers.blockUsers'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/block_users',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		block_users: [{ user: 'example' }],
	});
});

it('blockUsers.unblockUsers sends the documented DELETE request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = kapsoEndpointInputSchemas['blockUsers.unblockUsers'].parse({
		phone_number_id: 'example',
		body: { block_users: [{ user: 'example' }] },
	});
	expect(await api.blockUsers.unblockUsers(input)).toEqual(fixture);
	expect(kapsoEndpointMeta['blockUsers.unblockUsers'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.kapso.ai/meta/whatsapp/v24.0/example/block_users',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		block_users: [{ user: 'example' }],
	});
});

it('rejects a send without either a phone number or recipient ID', () => {
	const body = {
		messaging_product: 'whatsapp',
		type: 'text',
		text: { body: 'Hello' },
	};
	expect(
		kapsoEndpointInputSchemas['messages.send'].safeParse({
			phone_number_id: '123',
			body,
		}).success,
	).toBe(false);
});
it.each(['before', 'after'] as const)(
	'templates.list forwards the %s cursor without losing its encoding',
	async (field) => {
		const cursor = 'opaque+/=';
		const args = { business_account_id: 'business', [field]: cursor };
		const result = {
			data: [],
			paging: { cursors: { before: 'first', after: 'last' } },
		};
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(result));
		expect(await api.templates.list(args)).toEqual(result);
		expect(
			new URL(String(wire.mock.calls[0]?.[0])).searchParams.getAll(field),
		).toEqual([cursor]);
	},
);
it('rejects two conflicting template cursors', () => {
	expect(
		kapsoEndpointInputSchemas['templates.list'].safeParse({
			business_account_id: 'example',
			before: 'first',
			after: 'last',
		}).success,
	).toBe(false);
});
it('returns a successful phone health check with an error status and still rejects error envelopes', async () => {
	const fixture = {
		status: 'error',
		timestamp: '2026-11-01T12:00:00Z',
		error: 'Check unavailable',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture))
		.mockResolvedValueOnce(Response.json({ error: key }));
	expect(
		await api.phoneNumbers.getPhoneNumberHealth({ phone_number_id: 'example' }),
	).toEqual(fixture);
	await expect(
		api.phoneNumbers.getPhoneNumberHealth({ phone_number_id: 'example' }),
	).rejects.toThrow(/API response/);
	expect(wire).toHaveBeenCalledTimes(2);
});
it('recognizes an empty readable 202 after deleting an event definition', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('', { status: 202 }));
	expect(
		await api.events.deleteProjectEventDefinition({
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		}),
	).toEqual({ status: 202 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('keeps degraded messaging health alongside checks without an overall status', async () => {
	const fixture = {
		status: 'degraded',
		timestamp: '2026-11-01T12:00:00Z',
		checks: {
			messaging_health: { passed: false, overall_status: 'LIMITED' },
			connection: { passed: true },
		},
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.phoneNumbers.getPhoneNumberHealth({ phone_number_id: 'example' }),
	).toEqual(fixture);
});
it('accepts unnamed locations on individual messages and message pages', async () => {
	const message = {
		id: 'example',
		timestamp: '1730093200',
		type: 'location',
		location: { latitude: 0, longitude: 0 },
		kapso: {
			direction: 'inbound',
			status: 'pending',
			whatsapp_conversation_id: 'conv_123',
		},
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: message }))
		.mockResolvedValueOnce(Response.json({ data: [message], paging: {} }));
	expect(await api.messages.get({ message_id: 'example' })).toEqual({
		data: message,
	});
	expect(await api.messages.list({})).toEqual({ data: [message], paging: {} });
});
it('checks receipts against the submitted message action', async () => {
	const ack = { success: true };
	const receipt = {
		messaging_product: 'whatsapp',
		contacts: [],
		messages: [{ id: 'msg_123' }],
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(ack))
		.mockResolvedValueOnce(Response.json(ack))
		.mockResolvedValueOnce(Response.json(receipt))
		.mockResolvedValueOnce(Response.json({ ...receipt, messages: [] }));
	const read = {
		phone_number_id: 'example',
		body: {
			messaging_product: 'whatsapp',
			status: 'read',
			message_id: 'msg_123',
		},
	} as const;
	const send = {
		phone_number_id: 'example',
		body: {
			messaging_product: 'whatsapp',
			type: 'text',
			text: { body: 'Order ready' },
			to: '12025550120',
		},
	} as const;
	expect(await api.messages.send(read)).toEqual(ack);
	await expect(api.messages.send(send)).rejects.toThrow(/response/);
	await expect(api.messages.send(read)).rejects.toThrow(/response/);
	await expect(api.messages.send(send)).rejects.toThrow(/response/);
});
it('blocks create-and-publish before transport in cautious mode', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	const cautious = createCorsair({
		plugins: [kapso({ key, permissions: { mode: 'cautious' } })],
	});
	await expect(
		cautious.kapso.api.flows.create({
			body: { phone_number_id: 'example', publish: true },
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it.each(['take', 'release', 'pass'] as const)(
	'requires the target for %s',
	async (action) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({}));
		const input = {
			phone_number_id: 'example',
			body: { messaging_product: 'whatsapp', action },
		} as const;
		await expect(api.threadControl.threadControl(input)).rejects.toThrow(
			/input/,
		);
		expect(wire).not.toHaveBeenCalled();
		expect(
			kapsoEndpointInputSchemas['threadControl.threadControl'].safeParse({
				...input,
				body: { ...input.body, recipient: 'US.123' },
			}).success,
		).toBe(true);
	},
);
it.each(['connect', 'pre_accept', 'accept', 'reject', 'terminate'])(
	'validates call target and session for %s',
	(action) => {
		const parse = (fields: {
			to?: string;
			call_id?: string;
			session?: { sdp_type: string; sdp: string };
		}) =>
			kapsoEndpointInputSchemas['calls.performCallAction'].safeParse({
				phone_number_id: 'example',
				body: { messaging_product: 'whatsapp', action, ...fields },
			}).success;
		const target =
			action === 'connect' ? { to: '12025550120' } : { call_id: 'wacid.123' };
		const session = {
			sdp_type: action === 'connect' ? 'offer' : 'answer',
			sdp: 'v=0',
		};
		const requiresSession = !['reject', 'terminate'].includes(action);
		expect(parse({ session })).toBe(false);
		expect(parse(target)).toBe(!requiresSession);
		if (requiresSession) {
			expect(parse({ ...target, session })).toBe(true);
			expect(
				parse({
					...target,
					session: {
						...session,
						sdp_type: session.sdp_type === 'offer' ? 'answer' : 'offer',
					},
				}),
			).toBe(false);
		}
	},
);
it('rejects partial template creation but allows targeted template edits', () => {
	const schema = kapsoEndpointInputSchemas['templates.createOrUpdateTemplate'];
	const input = {
		business_account_id: 'example',
		body: { category: 'UTILITY' },
	};
	expect(schema.safeParse(input).success).toBe(false);
	expect(schema.safeParse({ ...input, hsm_id: '123' }).success).toBe(true);
});
it('requires selectors for template deletion and call permission lookup', () => {
	const del = kapsoEndpointInputSchemas['templates.delete'];
	const perm = kapsoEndpointInputSchemas['callPermissions.get'];
	expect(del.safeParse({ business_account_id: 'example' }).success).toBe(false);
	expect(
		del.safeParse({ business_account_id: 'example', hsm_id: '123' }).success,
	).toBe(true);
	expect(perm.safeParse({ phone_number_id: 'example' }).success).toBe(false);
	expect(
		perm.safeParse({ phone_number_id: 'example', recipient: 'US.123' }).success,
	).toBe(true);
});

it.each(['take', 'release', 'pass'] as const)(
	'allows control_pass only on pass, checking %s',
	(action) => {
		const result = kapsoEndpointInputSchemas[
			'threadControl.threadControl'
		].safeParse({
			phone_number_id: 'example',
			body: {
				messaging_product: 'whatsapp',
				action,
				recipient: 'US.123',
				control_pass: { target_role: 'escalation' },
			},
		});
		expect(result.success).toBe(action === 'pass');
	},
);
it.each(['recording', 'transcription'] as const)(
	'requires announcement details when enabling %s',
	(field) => {
		for (const action of ['connect', 'accept']) {
			const input =
				action === 'connect' ? { to: '12025550120' } : { call_id: 'wacid.123' };
			const valid = (options: {
				status: string;
				purpose?: string;
				announcement_language?: string;
			}) =>
				kapsoEndpointInputSchemas['calls.performCallAction'].safeParse({
					phone_number_id: 'example',
					body: {
						messaging_product: 'whatsapp',
						action,
						...input,
						session: {
							sdp_type: action === 'connect' ? 'offer' : 'answer',
							sdp: 'v=0',
						},
						[field]: options,
					},
				}).success;
			const enabled = {
				status: 'ENABLED',
				purpose: 'Quality control',
				announcement_language: 'en_US',
			};
			expect(valid({ status: 'DISABLED' })).toBe(true);
			expect(valid(enabled)).toBe(true);
			expect(valid({ status: 'ENABLED' })).toBe(false);
			expect(valid({ status: 'ENABLED', purpose: 'Quality control' })).toBe(
				false,
			);
			expect(valid({ status: 'ENABLED', announcement_language: 'en_US' })).toBe(
				false,
			);
			expect(valid({ ...enabled, purpose: ' ' })).toBe(false);
			expect(valid({ ...enabled, announcement_language: ' ' })).toBe(false);
		}
	},
);
it.each(['pre_accept', 'reject', 'terminate'])(
	'prevents capture configuration on %s',
	(action) => {
		const session =
			action === 'pre_accept' ? { sdp_type: 'answer', sdp: 'v=0' } : undefined;
		for (const field of ['recording', 'transcription']) {
			expect(
				kapsoEndpointInputSchemas['calls.performCallAction'].safeParse({
					phone_number_id: 'example',
					body: {
						messaging_product: 'whatsapp',
						action,
						call_id: 'wacid.123',
						session,
						[field]: {
							status: 'ENABLED',
							purpose: 'Quality control',
							announcement_language: 'en_US',
						},
					},
				}).success,
			).toBe(false);
		}
	},
);
it('requires a BODY component when creating but allows category-only template updates', () => {
	const schema = kapsoEndpointInputSchemas['templates.createOrUpdateTemplate'];
	const base = { business_account_id: 'example' };
	const footer = { type: 'FOOTER', text: 'Help' };
	const create = {
		name: 'hello',
		language: 'en_US',
		category: 'UTILITY',
		components: [footer],
	};
	expect(schema.safeParse({ ...base, body: create }).success).toBe(false);
	expect(
		schema.safeParse({
			...base,
			body: {
				...create,
				components: [{ type: 'BODY', text: 'Hello' }, footer],
			},
		}).success,
	).toBe(true);
	expect(
		schema.safeParse({ ...base, hsm_id: '123', body: { category: 'UTILITY' } })
			.success,
	).toBe(true);
});
it('rejects ambiguous template targets before transport', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.templates.delete({
			business_account_id: 'example',
			name: 'weekly_updates',
			hsm_id: '123',
		}),
	).rejects.toThrow(/input/);
	expect(fetch).not.toHaveBeenCalled();
});
it('rejects ambiguous user selectors before transport', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.callPermissions.get({
			phone_number_id: 'example',
			recipient: 'US.123',
			user_wa_id: '12025550120',
		}),
	).rejects.toThrow(/input/);
	expect(fetch).not.toHaveBeenCalled();
});
