import { createCorsair } from 'corsair/core';
import { mailchannelsEndpointMeta } from './endpoints';
import { mailchannels } from './index';

const key = 'fixture';
const api = createCorsair({
	plugins: [mailchannels({ key, permissions: { mode: 'open' } })],
}).mailchannels.api;
const cautious = createCorsair({
	plugins: [mailchannels({ key, permissions: { mode: 'cautious' } })],
}).mailchannels.api;
const readonly = createCorsair({
	plugins: [mailchannels({ key, permissions: { mode: 'readonly' } })],
}).mailchannels.api;
it('email.activateSubAccount sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.email.activateSubAccount>[0] = {
		handle: 'handle_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailchannelsEndpointMeta['email.activateSubAccount'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.email.activateSubAccount(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.activateSubAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/sub-account/handle_1/activate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.checkDomain sends POST with read permissions', async () => {
	const args: Parameters<typeof api.email.checkDomain>[0] = {
		body: { domain: 'domain_1' },
	};
	const expected = { check_results: { dkim: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailchannelsEndpointMeta['email.checkDomain'].riskLevel).toBe('read');
	expect(await api.email.checkDomain(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/check-domain',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.createDKIMKeyPair sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.email.createDKIMKeyPair>[0] = {
		domain: 'domain_1',
		body: { selector: 'selector_1' },
	};
	const expected = {
		algorithm: 'algorithm_1',
		domain: 'domain_1',
		public_key: 'public_key_1',
		selector: 'selector_1',
		status: 'active',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailchannelsEndpointMeta['email.createDKIMKeyPair'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.email.createDKIMKeyPair(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.createDKIMKeyPair(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/domains/domain_1/dkim-keys',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.createSubAccount sends POST with write permissions', async () => {
	const args: Parameters<typeof api.email.createSubAccount>[0] = {
		body: { company_name: 'company_name_1' },
	};
	const expected = { enabled: false, handle: 'handle_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailchannelsEndpointMeta['email.createSubAccount'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.email.createSubAccount(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.createSubAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/sub-account',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.createSuppressionEntries sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.email.createSuppressionEntries>[0] = {
		body: { suppression_entries: [{ recipient: 'recipient_1' }] },
	};
	const expected = { status: 201 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	expect(
		mailchannelsEndpointMeta['email.createSuppressionEntries'].riskLevel,
	).toBe('destructive');
	await expect(readonly.email.createSuppressionEntries(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.createSuppressionEntries(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/suppression-list',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.deleteCustomTrackingDomain sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.email.deleteCustomTrackingDomain>[0] = {
		hostname: 'hostname_1',
		scope: 'click',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		mailchannelsEndpointMeta['email.deleteCustomTrackingDomain'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.email.deleteCustomTrackingDomain(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.deleteCustomTrackingDomain(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/custom-tracking-domains/hostname_1/click',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.deleteCustomerWebhooks sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.email.deleteCustomerWebhooks>[0] = {};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		mailchannelsEndpointMeta['email.deleteCustomerWebhooks'].riskLevel,
	).toBe('destructive');
	await expect(readonly.email.deleteCustomerWebhooks(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.deleteCustomerWebhooks(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/webhook',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.deleteSubAccount sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.email.deleteSubAccount>[0] = {
		handle: 'handle_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailchannelsEndpointMeta['email.deleteSubAccount'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.email.deleteSubAccount(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.deleteSubAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/sub-account/handle_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.deleteSubAccountLimit sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.email.deleteSubAccountLimit>[0] = {
		handle: 'handle_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		mailchannelsEndpointMeta['email.deleteSubAccountLimit'].riskLevel,
	).toBe('destructive');
	await expect(readonly.email.deleteSubAccountLimit(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.deleteSubAccountLimit(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/sub-account/handle_1/limit',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.deleteSuppressionEntry sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.email.deleteSuppressionEntry>[0] = {
		recipient: 'recipient_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		mailchannelsEndpointMeta['email.deleteSuppressionEntry'].riskLevel,
	).toBe('destructive');
	await expect(readonly.email.deleteSuppressionEntry(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.deleteSuppressionEntry(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/suppression-list/recipients/recipient_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.preview sends POST with read permissions', async () => {
	const args: Parameters<typeof api.email.preview>[0] = {
		'dry-run': true,
		body: {
			content: [{ type: 'type_1', value: 'value_1' }],
			from: { email: 'member@example.com' },
			personalizations: [{ to: [{ email: 'member@example.com' }] }],
			subject: 'subject_1',
		},
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailchannelsEndpointMeta['email.preview'].riskLevel).toBe('read');
	expect(await api.email.preview(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ 'dry-run': ['true'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.registerCustomTrackingDomain sends POST with write permissions', async () => {
	const args: Parameters<typeof api.email.registerCustomTrackingDomain>[0] = {
		body: { hostname: 'hostname_1', name: 'Example', scope: 'click' },
	};
	const expected = {
		created_at: '2026-01-02T00:00:00Z',
		hostname: 'hostname_1',
		name: 'Example',
		scope: 'click',
		status: 'active',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(
		mailchannelsEndpointMeta['email.registerCustomTrackingDomain'].riskLevel,
	).toBe('write');
	await expect(
		readonly.email.registerCustomTrackingDomain(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.registerCustomTrackingDomain(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/custom-tracking-domains',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.removeWebhookFailureThreshold sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.email.removeWebhookFailureThreshold>[0] = {
		endpoint: 'endpoint_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		mailchannelsEndpointMeta['email.removeWebhookFailureThreshold'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.email.removeWebhookFailureThreshold(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.removeWebhookFailureThreshold(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/webhook/failure-threshold',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ endpoint: ['endpoint_1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.resendEvents sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.email.resendEvents>[0] = { batch_id: 1 };
	const expected = {
		batch_id: 1,
		created_at: '2026-01-02T00:00:00Z',
		customer_handle: 'customer_handle_1',
		event_count: 1,
		webhook: 'webhook_1',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailchannelsEndpointMeta['email.resendEvents'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.email.resendEvents(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.resendEvents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/webhook-batch/1/resend',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.retrieveCustomTrackingDomains sends GET with read permissions', async () => {
	const args: Parameters<typeof api.email.retrieveCustomTrackingDomains>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { custom_tracking_domains: [], total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['email.retrieveCustomTrackingDomains'].riskLevel,
	).toBe('read');
	expect(await api.email.retrieveCustomTrackingDomains(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/custom-tracking-domains',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.retrieveCustomerWebhooks sends GET with read permissions', async () => {
	const args: Parameters<typeof api.email.retrieveCustomerWebhooks>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['email.retrieveCustomerWebhooks'].riskLevel,
	).toBe('read');
	expect(await api.email.retrieveCustomerWebhooks(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/webhook',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.retrieveDKIMKeys sends GET with read permissions', async () => {
	const args: Parameters<typeof api.email.retrieveDKIMKeys>[0] = {
		domain: 'domain_1',
		offset: 1,
		limit: 1,
	};
	const expected = { keys: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailchannelsEndpointMeta['email.retrieveDKIMKeys'].riskLevel).toBe(
		'read',
	);
	expect(await api.email.retrieveDKIMKeys(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/domains/domain_1/dkim-keys',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ offset: ['1'], limit: ['1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.retrieveEngagementMetrics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.email.retrieveEngagementMetrics>[0] = {};
	const expected = {
		buckets: {
			click: [],
			click_tracking_delivered: [],
			open: [],
			open_tracking_delivered: [],
		},
		click: 1,
		click_tracking_delivered: 1,
		open: 1,
		open_tracking_delivered: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['email.retrieveEngagementMetrics'].riskLevel,
	).toBe('read');
	expect(await api.email.retrieveEngagementMetrics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/metrics/engagement',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.retrievePerformanceMetrics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.email.retrievePerformanceMetrics>[0] = {};
	const expected = {
		bounced: 1,
		buckets: { bounced: [], complained: [], delivered: [], processed: [] },
		complained: 1,
		delivered: 1,
		processed: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['email.retrievePerformanceMetrics'].riskLevel,
	).toBe('read');
	expect(await api.email.retrievePerformanceMetrics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/metrics/performance',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.retrieveRecipientBehaviourMetrics sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.email.retrieveRecipientBehaviourMetrics
	>[0] = {};
	const expected = {
		buckets: { unsubscribe_delivered: [], unsubscribed: [] },
		unsubscribe_delivered: 1,
		unsubscribed: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['email.retrieveRecipientBehaviourMetrics']
			.riskLevel,
	).toBe('read');
	expect(await api.email.retrieveRecipientBehaviourMetrics(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/metrics/recipient-behaviour',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.retrieveSenderMetrics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.email.retrieveSenderMetrics>[0] = {
		sender_type: 'campaigns',
		limit: 1,
		offset: 1,
	};
	const expected = { limit: 1, offset: 1, senders: [], total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['email.retrieveSenderMetrics'].riskLevel,
	).toBe('read');
	expect(await api.email.retrieveSenderMetrics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/metrics/senders/campaigns',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.retrieveSubAccountLimit sends GET with read permissions', async () => {
	const args: Parameters<typeof api.email.retrieveSubAccountLimit>[0] = {
		handle: 'handle_1',
	};
	const expected = { sends: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['email.retrieveSubAccountLimit'].riskLevel,
	).toBe('read');
	expect(await api.email.retrieveSubAccountLimit(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/sub-account/handle_1/limit',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.retrieveSubAccountUsageStats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.email.retrieveSubAccountUsageStats>[0] = {
		handle: 'handle_1',
	};
	const expected = { monthly_limit: 1, total_usage: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['email.retrieveSubAccountUsageStats'].riskLevel,
	).toBe('read');
	expect(await api.email.retrieveSubAccountUsageStats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/sub-account/handle_1/usage',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.retrieveSubAccounts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.email.retrieveSubAccounts>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailchannelsEndpointMeta['email.retrieveSubAccounts'].riskLevel).toBe(
		'read',
	);
	expect(await api.email.retrieveSubAccounts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/sub-account',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.retrieveSuppressionList sends GET with read permissions', async () => {
	const args: Parameters<typeof api.email.retrieveSuppressionList>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { suppression_list: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['email.retrieveSuppressionList'].riskLevel,
	).toBe('read');
	expect(await api.email.retrieveSuppressionList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/suppression-list',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.retrieveVolumeMetrics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.email.retrieveVolumeMetrics>[0] = {};
	const expected = {
		buckets: { delivered: [], dropped: [], processed: [] },
		delivered: 1,
		dropped: 1,
		processed: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['email.retrieveVolumeMetrics'].riskLevel,
	).toBe('read');
	expect(await api.email.retrieveVolumeMetrics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/metrics/volume',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.retrieveWebhookBatches sends GET with read permissions', async () => {
	const args: Parameters<typeof api.email.retrieveWebhookBatches>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { webhook_batches: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['email.retrieveWebhookBatches'].riskLevel,
	).toBe('read');
	expect(await api.email.retrieveWebhookBatches(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/webhook-batch',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.rotateDKIMKeyPair sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.email.rotateDKIMKeyPair>[0] = {
		domain: 'domain_1',
		selector: 'selector_1',
		body: { new_key: { selector: 'selector_1' } },
	};
	const expected = {
		new_key: {
			algorithm: 'algorithm_1',
			domain: 'domain_1',
			public_key: 'public_key_1',
			selector: 'selector_1',
			status: 'active',
		},
		rotated_key: {
			algorithm: 'algorithm_1',
			domain: 'domain_1',
			public_key: 'public_key_1',
			selector: 'selector_1',
			status: 'active',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailchannelsEndpointMeta['email.rotateDKIMKeyPair'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.email.rotateDKIMKeyPair(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.rotateDKIMKeyPair(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/domains/domain_1/dkim-keys/selector_1/rotate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.send sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.email.send>[0] = {
		body: {
			content: [{ type: 'type_1', value: 'value_1' }],
			from: { email: 'member@example.com' },
			personalizations: [{ to: [{ email: 'member@example.com' }] }],
			subject: 'subject_1',
		},
	};
	const expected = { results: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 202 }));
	expect(mailchannelsEndpointMeta['email.send'].riskLevel).toBe('destructive');
	await expect(readonly.email.send(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.send(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.sendAsync sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.email.sendAsync>[0] = {
		body: {
			content: [{ type: 'type_1', value: 'value_1' }],
			from: { email: 'member@example.com' },
			personalizations: [{ to: [{ email: 'member@example.com' }] }],
			subject: 'subject_1',
		},
	};
	const expected = {
		queued_at: '2026-01-02T00:00:00Z',
		request_id: 'request_1',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 202 }));
	expect(mailchannelsEndpointMeta['email.sendAsync'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.email.sendAsync(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.sendAsync(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/send-async',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.setSubAccountLimit sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.email.setSubAccountLimit>[0] = {
		handle: 'handle_1',
		body: { sends: 1 },
	};
	const expected = { limit: { sends: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailchannelsEndpointMeta['email.setSubAccountLimit'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.email.setSubAccountLimit(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.setSubAccountLimit(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/sub-account/handle_1/limit',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.suspendSubAccount sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.email.suspendSubAccount>[0] = {
		handle: 'handle_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailchannelsEndpointMeta['email.suspendSubAccount'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.email.suspendSubAccount(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.suspendSubAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/sub-account/handle_1/suspend',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.updateCustomTrackingDomain sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.email.updateCustomTrackingDomain>[0] = {
		hostname: 'hostname_1',
		scope: 'click',
		body: { name: 'Example' },
	};
	const expected = {
		created_at: '2026-01-02T00:00:00Z',
		hostname: 'hostname_1',
		name: 'Example',
		scope: 'click',
		status: 'active',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['email.updateCustomTrackingDomain'].riskLevel,
	).toBe('write');
	await expect(
		readonly.email.updateCustomTrackingDomain(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.updateCustomTrackingDomain(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/custom-tracking-domains/hostname_1/click',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.updateDKIMKeyStatus sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.email.updateDKIMKeyStatus>[0] = {
		domain: 'domain_1',
		selector: 'selector_1',
		body: { status: 'revoked' },
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailchannelsEndpointMeta['email.updateDKIMKeyStatus'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.email.updateDKIMKeyStatus(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.updateDKIMKeyStatus(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/domains/domain_1/dkim-keys/selector_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.updateWebhookSettings sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.email.updateWebhookSettings>[0] = {
		endpoint: 'endpoint_1',
		body: { failure_threshold: 1 },
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		mailchannelsEndpointMeta['email.updateWebhookSettings'].riskLevel,
	).toBe('destructive');
	await expect(readonly.email.updateWebhookSettings(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.updateWebhookSettings(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/webhook',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ endpoint: ['endpoint_1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.usage sends GET with read permissions', async () => {
	const args: Parameters<typeof api.email.usage>[0] = {};
	const expected = { monthly_limit: 1, total_usage: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailchannelsEndpointMeta['email.usage'].riskLevel).toBe('read');
	expect(await api.email.usage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/usage',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('email.validateEnrolledWebhook sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.email.validateEnrolledWebhook>[0] = {
		body: { request_id: 'request_1' },
	};
	const expected = { all_passed: false, results: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['email.validateEnrolledWebhook'].riskLevel,
	).toBe('destructive');
	await expect(readonly.email.validateEnrolledWebhook(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.validateEnrolledWebhook(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/tx/v1/webhook/validate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('inbound.addDomainListEntry sends POST with write permissions', async () => {
	const args: Parameters<typeof api.inbound.addDomainListEntry>[0] = {
		domain: 'domain_1',
		listname: 'blocklist',
		body: { item: 'item_1' },
	};
	const expected = { item: 'item_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailchannelsEndpointMeta['inbound.addDomainListEntry'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.inbound.addDomainListEntry(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.inbound.addDomainListEntry(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/domains/domain_1/lists/blocklist',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('inbound.addItemToCustomerList sends POST with write permissions', async () => {
	const args: Parameters<typeof api.inbound.addItemToCustomerList>[0] = {
		listname: 'blocklist',
		body: { item: 'item_1' },
	};
	const expected = { item: 'item_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(
		mailchannelsEndpointMeta['inbound.addItemToCustomerList'].riskLevel,
	).toBe('write');
	await expect(readonly.inbound.addItemToCustomerList(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.inbound.addItemToCustomerList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/lists/blocklist',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('inbound.addItemToRecipientList sends POST with write permissions', async () => {
	const args: Parameters<typeof api.inbound.addItemToRecipientList>[0] = {
		email: 'member@example.com',
		listname: 'blocklist',
		body: { item: 'item_1' },
	};
	const expected = { item: 'item_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(
		mailchannelsEndpointMeta['inbound.addItemToRecipientList'].riskLevel,
	).toBe('write');
	await expect(readonly.inbound.addItemToRecipientList(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.inbound.addItemToRecipientList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/users/member%40example.com/lists/blocklist',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('inbound.bulkProvisionDomains sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.inbound.bulkProvisionDomains>[0] = {
		subscriptionHandle: 'subscriptionhandle_1',
		body: { domains: [{ domain: 'domain_1' }] },
	};
	const expected = { successes: [], errors: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['inbound.bulkProvisionDomains'].riskLevel,
	).toBe('destructive');
	await expect(readonly.inbound.bulkProvisionDomains(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.inbound.bulkProvisionDomains(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/domains/batch',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ subscriptionHandle: ['subscriptionhandle_1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('inbound.createDomainAlias sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.inbound.createDomainAlias>[0] = {
		domain: 'domain_1',
		alias: 'alias_1',
	};
	const expected = {
		domain: {
			domain: 'domain_1',
			subscriptionHandle: 'subscriptionhandle_1',
			admins: [],
			downstreamAddresses: [],
			aliases: [],
		},
		alias: 'alias_1',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailchannelsEndpointMeta['inbound.createDomainAlias'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.inbound.createDomainAlias(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.inbound.createDomainAlias(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/domains/domain_1/alias/alias_1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('inbound.deleteDomainListEntry sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.inbound.deleteDomainListEntry>[0] = {
		domain: 'domain_1',
		listname: 'blocklist',
		item: 'item_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		mailchannelsEndpointMeta['inbound.deleteDomainListEntry'].riskLevel,
	).toBe('destructive');
	await expect(readonly.inbound.deleteDomainListEntry(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.inbound.deleteDomainListEntry(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/domains/domain_1/lists/blocklist',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ item: ['item_1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('inbound.deleteItemFromCustomerList sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.inbound.deleteItemFromCustomerList>[0] = {
		listname: 'blocklist',
		item: 'item_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		mailchannelsEndpointMeta['inbound.deleteItemFromCustomerList'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.inbound.deleteItemFromCustomerList(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.inbound.deleteItemFromCustomerList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/lists/blocklist',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ item: ['item_1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('inbound.deleteItemFromRecipientList sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.inbound.deleteItemFromRecipientList>[0] = {
		email: 'member@example.com',
		listname: 'blocklist',
		item: 'item_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		mailchannelsEndpointMeta['inbound.deleteItemFromRecipientList'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.inbound.deleteItemFromRecipientList(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.inbound.deleteItemFromRecipientList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/users/member%40example.com/lists/blocklist',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ item: ['item_1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('inbound.fetchDownstreamAddresses sends GET with read permissions', async () => {
	const args: Parameters<typeof api.inbound.fetchDownstreamAddresses>[0] = {
		domain: 'domain_1',
		limit: 1,
		offset: 1,
	};
	const expected = { records: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['inbound.fetchDownstreamAddresses'].riskLevel,
	).toBe('read');
	expect(await api.inbound.fetchDownstreamAddresses(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/domains/domain_1/downstream-address',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('inbound.getCustomerListEntries sends GET with read permissions', async () => {
	const args: Parameters<typeof api.inbound.getCustomerListEntries>[0] = {
		listname: 'blocklist',
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['inbound.getCustomerListEntries'].riskLevel,
	).toBe('read');
	expect(await api.inbound.getCustomerListEntries(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/lists/blocklist',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('inbound.getDomainListEntries sends GET with read permissions', async () => {
	const args: Parameters<typeof api.inbound.getDomainListEntries>[0] = {
		domain: 'domain_1',
		listname: 'blocklist',
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['inbound.getDomainListEntries'].riskLevel,
	).toBe('read');
	expect(await api.inbound.getDomainListEntries(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/domains/domain_1/lists/blocklist',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('inbound.getRecipientListEntries sends GET with read permissions', async () => {
	const args: Parameters<typeof api.inbound.getRecipientListEntries>[0] = {
		email: 'member@example.com',
		listname: 'blocklist',
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['inbound.getRecipientListEntries'].riskLevel,
	).toBe('read');
	expect(await api.inbound.getRecipientListEntries(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/users/member%40example.com/lists/blocklist',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('inbound.listDomains sends GET with read permissions', async () => {
	const args: Parameters<typeof api.inbound.listDomains>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { domains: [], total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailchannelsEndpointMeta['inbound.listDomains'].riskLevel).toBe(
		'read',
	);
	expect(await api.inbound.listDomains(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/domains',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('inbound.listSubscriptions sends GET with read permissions', async () => {
	const args: Parameters<typeof api.inbound.listSubscriptions>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailchannelsEndpointMeta['inbound.listSubscriptions'].riskLevel).toBe(
		'read',
	);
	expect(await api.inbound.listSubscriptions(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/subscriptions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('inbound.provisionDomain sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.inbound.provisionDomain>[0] = {
		overwrite: true,
		body: {
			domain: 'domain_1',
			subscriptionHandle: 'subscriptionhandle_1',
			admins: ['admins_1'],
			downstreamAddresses: [
				{ priority: 1, weight: 1, port: 1, target: 'target_1' },
			],
			aliases: ['aliases_1'],
		},
	};
	const expected = {
		domain: 'domain_1',
		subscriptionHandle: 'subscriptionhandle_1',
		admins: [],
		downstreamAddresses: [],
		aliases: [],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailchannelsEndpointMeta['inbound.provisionDomain'].riskLevel).toBe(
		'destructive',
	);
	await expect(cautious.inbound.provisionDomain(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.inbound.provisionDomain(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/domains',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ overwrite: ['true'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('inbound.removeDomain sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.inbound.removeDomain>[0] = {
		domain: 'domain_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailchannelsEndpointMeta['inbound.removeDomain'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.inbound.removeDomain(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.inbound.removeDomain(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/domains/domain_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('inbound.removeDomainAlias sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.inbound.removeDomainAlias>[0] = {
		domain: 'domain_1',
		alias: 'alias_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailchannelsEndpointMeta['inbound.removeDomainAlias'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.inbound.removeDomainAlias(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.inbound.removeDomainAlias(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/domains/domain_1/alias/alias_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('inbound.setDownstreamAddress sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.inbound.setDownstreamAddress>[0] = {
		domain: 'domain_1',
		body: {
			records: [{ priority: 1, weight: 1, port: 1, target: 'target_1' }],
		},
	};
	const expected = { records: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(
		mailchannelsEndpointMeta['inbound.setDownstreamAddress'].riskLevel,
	).toBe('destructive');
	await expect(readonly.inbound.setDownstreamAddress(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.inbound.setDownstreamAddress(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/domains/domain_1/downstream-address',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('inbound.status sends GET with read permissions', async () => {
	const args: Parameters<typeof api.inbound.status>[0] = {};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(mailchannelsEndpointMeta['inbound.status'].riskLevel).toBe('read');
	expect(await api.inbound.status(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/status',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('inbound.submitReport sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.inbound.submitReport>[0] = {
		report_type: 'false_negative',
		body: { messageContent: 'messagecontent_1' },
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailchannelsEndpointMeta['inbound.submitReport'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.inbound.submitReport(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.inbound.submitReport(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/report',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ report_type: ['false_negative'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('inbound.updateDomainSettings sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.inbound.updateDomainSettings>[0] = {
		domain: 'domain_1',
		body: { abusePolicy: 'block' },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['inbound.updateDomainSettings'].riskLevel,
	).toBe('destructive');
	await expect(readonly.inbound.updateDomainSettings(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.inbound.updateDomainSettings(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/inbound/v1/domains/domain_1/settings',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('outbound.getAlertCounts sends POST with read permissions', async () => {
	const args: Parameters<typeof api.outbound.getAlertCounts>[0] = {
		body: {
			end_date: 'end_date_1',
			sender_id: 'sender_1',
			start_date: 'start_date_1',
		},
	};
	const expected = {} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailchannelsEndpointMeta['outbound.getAlertCounts'].riskLevel).toBe(
		'read',
	);
	expect(await api.outbound.getAlertCounts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/outbound/v1/alertcount',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('outbound.getAlerts sends POST with read permissions', async () => {
	const args: Parameters<typeof api.outbound.getAlerts>[0] = {
		body: {
			end_date: 'end_date_1',
			sender_id: 'sender_1',
			start_date: 'start_date_1',
		},
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailchannelsEndpointMeta['outbound.getAlerts'].riskLevel).toBe('read');
	expect(await api.outbound.getAlerts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/outbound/v1/alerts',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('outbound.getSenderProfile sends POST with read permissions', async () => {
	const args: Parameters<typeof api.outbound.getSenderProfile>[0] = {
		body: {
			end_date: 'end_date_1',
			senderid: 'senderid_1',
			start_date: 'start_date_1',
		},
	};
	const expected = {
		counts: {},
		policyDisposition: 'policydisposition_1',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailchannelsEndpointMeta['outbound.getSenderProfile'].riskLevel).toBe(
		'read',
	);
	expect(await api.outbound.getSenderProfile(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/outbound/v1/senderprofile',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('outbound.requestSenderDelisting sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.outbound.requestSenderDelisting>[0] = {};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		mailchannelsEndpointMeta['outbound.requestSenderDelisting'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.outbound.requestSenderDelisting(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.outbound.requestSenderDelisting(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/outbound/v1/remediation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('outbound.searchTrafficLogs sends POST with read permissions', async () => {
	const args: Parameters<typeof api.outbound.searchTrafficLogs>[0] = {
		body: { delivered: 'Y' },
	};
	const expected = { notice: 'notice_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailchannelsEndpointMeta['outbound.searchTrafficLogs'].riskLevel).toBe(
		'read',
	);
	expect(await api.outbound.searchTrafficLogs(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailchannels.net/outbound/v1/search',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
