import { createCorsair } from 'corsair/core';
import { qwilrEndpointMeta } from './endpoints/index.js';
import { qwilr } from './index.js';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [qwilr({ key, permissions: { mode: 'open' } })],
}).qwilr.api;
it('pages.list sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [], nextCursor: null }));
	expect(
		await api.pages.list({
			limit: 10,
			status: ['draft', 'live'],
			expand: ['metadata'],
		}),
	).toEqual({ data: [], nextCursor: null });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.qwilr.com/v1/pages?limit=10&status=draft%2Clive&expand=metadata',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(qwilrEndpointMeta['pages.list'].riskLevel).toBe('read');
});
it('pages.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.pages.list({
			limit: 10,
			status: ['draft', 'live'],
			expand: ['metadata'],
		}),
	).rejects.toThrow(/response/);
});
it('pages.create sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			name: 'Pilot',
			status: 'draft',
			tags: [],
			folderId: null,
			ownerId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			links: {
				publicUrl: 'https://example.com/proposal',
				editorUrl: 'https://example.com/proposal',
				collaboratorUrl: 'https://example.com/proposal',
				pdfUrl: 'https://example.com/proposal',
			},
			expiry: { enabled: false },
		}),
	);
	expect(
		await api.pages.create({
			name: 'Pilot',
			templateId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			published: false,
		}),
	).toEqual({
		id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		name: 'Pilot',
		status: 'draft',
		tags: [],
		folderId: null,
		ownerId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		links: {
			publicUrl: 'https://example.com/proposal',
			editorUrl: 'https://example.com/proposal',
			collaboratorUrl: 'https://example.com/proposal',
			pdfUrl: 'https://example.com/proposal',
		},
		expiry: { enabled: false },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.qwilr.com/v1/pages');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Pilot',
		templateId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		published: false,
	});
	expect(qwilrEndpointMeta['pages.create'].riskLevel).toBe('destructive');
});
it('pages.create rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.pages.create({
			name: 'Pilot',
			templateId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			published: false,
		}),
	).rejects.toThrow(/response/);
});
it('pages.get sends GET with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			name: 'Pilot',
			status: 'draft',
			tags: [],
			folderId: null,
			ownerId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			links: {
				publicUrl: 'https://example.com/proposal',
				editorUrl: 'https://example.com/proposal',
				collaboratorUrl: 'https://example.com/proposal',
				pdfUrl: 'https://example.com/proposal',
			},
			expiry: { enabled: false },
		}),
	);
	expect(
		await api.pages.get({
			pageId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			expand: ['metadata', 'acceptance'],
		}),
	).toEqual({
		id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		name: 'Pilot',
		status: 'draft',
		tags: [],
		folderId: null,
		ownerId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		links: {
			publicUrl: 'https://example.com/proposal',
			editorUrl: 'https://example.com/proposal',
			collaboratorUrl: 'https://example.com/proposal',
			pdfUrl: 'https://example.com/proposal',
		},
		expiry: { enabled: false },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.qwilr.com/v1/pages/aaaaaaaaaaaaaaaaaaaaaaaa?expand=metadata%2Cacceptance',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(qwilrEndpointMeta['pages.get'].riskLevel).toBe('read');
});
it('pages.get rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.pages.get({
			pageId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			expand: ['metadata', 'acceptance'],
		}),
	).rejects.toThrow(/response/);
});
it('pages.update sends PUT with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			name: 'Pilot',
			status: 'live',
			tags: [],
			folderId: null,
			ownerId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			links: {
				publicUrl: 'https://example.com/proposal',
				editorUrl: 'https://example.com/proposal',
				collaboratorUrl: 'https://example.com/proposal',
				pdfUrl: 'https://example.com/proposal',
			},
			expiry: { enabled: false },
		}),
	);
	expect(
		await api.pages.update({
			pageId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			published: true,
		}),
	).toEqual({
		id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		name: 'Pilot',
		status: 'live',
		tags: [],
		folderId: null,
		ownerId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		links: {
			publicUrl: 'https://example.com/proposal',
			editorUrl: 'https://example.com/proposal',
			collaboratorUrl: 'https://example.com/proposal',
			pdfUrl: 'https://example.com/proposal',
		},
		expiry: { enabled: false },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.qwilr.com/v1/pages/aaaaaaaaaaaaaaaaaaaaaaaa',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ published: true });
	expect(qwilrEndpointMeta['pages.update'].riskLevel).toBe('destructive');
});
it('pages.update rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.pages.update({ pageId: 'aaaaaaaaaaaaaaaaaaaaaaaa', published: true }),
	).rejects.toThrow(/response/);
});
it('blocks.list sends GET with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json([
			{
				id: 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
				name: 'Pricing',
				type: 'quote',
			},
		]),
	);
	expect(await api.blocks.list({})).toEqual([
		{ id: 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb', name: 'Pricing', type: 'quote' },
	]);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.qwilr.com/v1/blocks/saved');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(qwilrEndpointMeta['blocks.list'].riskLevel).toBe('read');
});
it('blocks.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.blocks.list({})).rejects.toThrow(/response/);
});
it('taxes.list sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json([{ id: 'gst', name: 'GST', rate: 10 }]),
		);
	expect(await api.taxes.list({})).toEqual([
		{ id: 'gst', name: 'GST', rate: 10 },
	]);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.qwilr.com/v1/taxes');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(qwilrEndpointMeta['taxes.list'].riskLevel).toBe('read');
});
it('taxes.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.taxes.list({})).rejects.toThrow(/response/);
});
it('taxes.create sends POST with write permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 'gst', name: 'GST', rate: 10 }));
	expect(await api.taxes.create({ id: 'gst', name: 'GST', rate: 10 })).toEqual({
		id: 'gst',
		name: 'GST',
		rate: 10,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.qwilr.com/v1/taxes');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		id: 'gst',
		name: 'GST',
		rate: 10,
	});
	expect(qwilrEndpointMeta['taxes.create'].riskLevel).toBe('write');
});
it('taxes.create rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.taxes.create({ id: 'gst', name: 'GST', rate: 10 }),
	).rejects.toThrow(/response/);
});
it('taxes.update sends PATCH with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.taxes.update({ taxId: 'gst', rate: 8 })).toEqual({
		status: 204,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.qwilr.com/v1/taxes/gst');
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ rate: 8 });
	expect(qwilrEndpointMeta['taxes.update'].riskLevel).toBe('destructive');
});
it('taxes.update rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.taxes.update({ taxId: 'gst', rate: 8 })).rejects.toThrow(
		/response/,
	);
});
it('taxes.delete sends DELETE with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.taxes.delete({ taxId: 'gst' })).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.qwilr.com/v1/taxes/gst');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(qwilrEndpointMeta['taxes.delete'].riskLevel).toBe('destructive');
});
it('taxes.delete rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.taxes.delete({ taxId: 'gst' })).rejects.toThrow(/response/);
});
it('paymentGateways.list sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json([{ id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Checkout' }]),
		);
	expect(await api.paymentGateways.list({})).toEqual([
		{ id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Checkout' },
	]);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.qwilr.com/v1/payment-gateways');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(qwilrEndpointMeta['paymentGateways.list'].riskLevel).toBe('read');
});
it('paymentGateways.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.paymentGateways.list({})).rejects.toThrow(/response/);
});
it('subscriptions.list sends GET with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json([
			{
				id: 'sub_1',
				url: 'https://example.com/events',
				event: 'pageAccepted',
			},
		]),
	);
	expect(await api.subscriptions.list({})).toEqual([
		{ id: 'sub_1', url: 'https://example.com/events', event: 'pageAccepted' },
	]);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.qwilr.com/v1/webhooks');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(qwilrEndpointMeta['subscriptions.list'].riskLevel).toBe('read');
});
it('subscriptions.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.subscriptions.list({})).rejects.toThrow(/response/);
});
it('subscriptions.create sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'sub_1',
			url: 'https://example.com/events',
			event: 'pageAccepted',
		}),
	);
	expect(
		await api.subscriptions.create({
			event: 'pageAccepted',
			targetUrl: 'https://example.com/events',
		}),
	).toEqual({
		id: 'sub_1',
		url: 'https://example.com/events',
		event: 'pageAccepted',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.qwilr.com/v1/webhooks');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		event: 'pageAccepted',
		targetUrl: 'https://example.com/events',
	});
	expect(qwilrEndpointMeta['subscriptions.create'].riskLevel).toBe(
		'destructive',
	);
});
it('subscriptions.create rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.subscriptions.create({
			event: 'pageAccepted',
			targetUrl: 'https://example.com/events',
		}),
	).rejects.toThrow(/response/);
});
it('subscriptions.delete sends DELETE with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.subscriptions.delete({ subscriptionId: 'sub_1' })).toEqual({
		status: 204,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.qwilr.com/v1/webhooks/sub_1');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(qwilrEndpointMeta['subscriptions.delete'].riskLevel).toBe(
		'destructive',
	);
});
it('subscriptions.delete rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.subscriptions.delete({ subscriptionId: 'sub_1' }),
	).rejects.toThrow(/response/);
});
it('users.list sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([]));
	expect(await api.users.list({})).toEqual([]);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.qwilr.com/v1/users');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(qwilrEndpointMeta['users.list'].riskLevel).toBe('read');
});
it('users.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.users.list({})).rejects.toThrow(/response/);
});

it('rejects changes on readonly accounts before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const client = createCorsair({
		plugins: [qwilr({ key, permissions: { mode: 'readonly' } })],
	});
	await expect(
		client.qwilr.api.pages.create({
			name: 'Pilot',
			templateId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			published: false,
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('does not replay a mutation on server failure', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.pages.create({
			name: 'Pilot',
			templateId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			published: false,
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('rejects unexpected fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.pages.create>[0] = {
		name: 'Pilot',
		templateId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		published: false,
	};
	const input = { ...valid, unexpected: true };
	await expect(api.pages.create(input)).rejects.toThrow(/input/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects conflicting creation sources, empty updates and insecure callbacks', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.pages.create({
			templateId: 'a'.repeat(24),
			blocks: [{ id: 'b'.repeat(30) }],
		}),
	).rejects.toThrow(/input/);
	await expect(api.pages.update({ pageId: 'a'.repeat(24) })).rejects.toThrow(
		/input/,
	);
	await expect(
		api.subscriptions.create({
			event: 'pageViewed',
			targetUrl: 'http://example.com',
		}),
	).rejects.toThrow(/input/);
	await expect(api.taxes.delete({ taxId: '..' })).rejects.toThrow(/path/);
	expect(wire).not.toHaveBeenCalled();
});

it.each([{ templateId: 'a'.repeat(24) }, { blocks: [{ id: 'b'.repeat(30) }] }])(
	'passes case-sensitive tags for either page creation source (%#)',
	async (source) => {
		const args = { ...source, tags: ['Alpha', 'alpha'] };
		const link = 'https://example.org/pilot';
		const page = {
			id: 'a'.repeat(24),
			name: 'Pilot',
			status: 'draft',
			tags: args.tags,
			folderId: null,
			ownerId: 'b'.repeat(24),
			links: {
				publicUrl: link,
				editorUrl: link,
				collaboratorUrl: link,
				pdfUrl: link,
			},
			expiry: { enabled: false },
		};
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(page));
		await expect(api.pages.create(args)).resolves.toEqual(page);
		expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual(args);
	},
);
it.each([
	['PAGE_USES_TEMPLATE_DEFAULT_FOLDER', 'PAGE_USES_TEMPLATE_DEFAULT_FOLDER'],
	['ConflictError', 'Unexpected HTTP response'],
	['other', 'Unexpected HTTP response'],
])(
	'distinguishes template folder conflicts safely (%s)',
	async (type, reason) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ type, message: 'do-not-echo' },
					{ status: 409, headers: { 'Retry-After': '9' } },
				),
			);
		const action = api.pages.update({
			pageId: 'a'.repeat(24),
			folderId: 'b'.repeat(24),
			skipIfTemplateDefaultFolder: true,
		});
		await expect(action).rejects.toMatchObject({
			status: 409,
			retryAfter: 9000,
		});
		await expect(action).rejects.toThrow(reason);
		await expect(action).rejects.not.toThrow(/do-not-echo/);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
