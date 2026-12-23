import { readFileSync } from 'node:fs';
import { endpointSchemas, endpoints } from './endpoints';

type Case = {
	id: string;
	method: string;
	url: string;
	// Keys depend on the selected route and its validated input schema.
	args: Record<string, unknown>;
	// Request and response shapes vary by operation and are checked at runtime.
	response: unknown;
};
const cases: Case[] = JSON.parse(
	readFileSync(__dirname + '/wire.json', 'utf8'),
);
const key = 'Basic ' + Buffer.from('mock-access:').toString('base64');
it('covers all operations', () =>
	expect(cases.map((x) => x.id).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	));
it.each(cases)(
	'$id sends the expected request and decodes the response',
	async (c) => {
		const [group, action] = c.id.split('.') as [keyof typeof endpoints, string];
		const run = (
			endpoints[group] as Record<
				string,
				// Each operation validates the decoded reply with its own response schema.
				(ctx: never, args: never) => Promise<unknown>
			>
		)[action]!;
		const upload = c.id === 'images.upload';
		const spy = jest.spyOn(globalThis, 'fetch');
		if (upload)
			spy
				.mockResolvedValueOnce(
					Response.json(
						JSON.parse(readFileSync(__dirname + '/upload.json', 'utf8')),
					),
				)
				.mockResolvedValueOnce(
					new Response('<PostResponse/>', { status: 201 }),
				);
		else
			spy.mockResolvedValueOnce(
				c.response === null ? new Response(null) : Response.json(c.response),
			);
		const result = await run({ key } as never, c.args as never);
		if (c.id.startsWith('webhooks.') && c.response) {
			const payload = c.response as { webhooks: { post_url: string }[] };
			expect(result).toEqual({
				...payload,
				webhooks: payload.webhooks.map((row) => ({
					...row,
					post_url: row.post_url,
				})),
			});
		} else expect(result).toEqual(c.response);
		expect(spy).toHaveBeenCalledTimes(upload ? 2 : 1);
		const [url, init] = spy.mock.calls[0]!;
		expect(String(url)).toBe(c.url);
		expect(init?.method).toBe(c.method);
		expect(init?.redirect).toBe('manual');
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe(key);
		expect(headers.get('Accept')).toBe('application/json');
		expect(headers.get('Content-Type')).toBe(
			c.method !== 'GET'
				? ['broadcasts.schedule', 'broadcasts.setAudience'].includes(c.id)
					? 'application/vnd.api+json'
					: 'application/json'
				: null,
		);
		if (upload) {
			const [target, post] = spy.mock.calls[1]!;
			expect(target).toBe('https://UPLOAD_URL');
			expect(new Headers(post?.headers).has('authorization')).toBe(false);
			expect((post?.body as FormData).get('file')).toBeInstanceOf(Blob);
			expect(JSON.parse(String(init?.body))).toEqual({
				filenames: ['spring-hero.png'],
			});
			return;
		}
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
	},
);
it('limits draft editing and avoids accidental audience changes', async () => {
	const ctx = { key } as never;
	await expect(
		endpoints.broadcasts.update(ctx, {
			account_id: 'a',
			broadcast_id: 'b',
			body: { broadcasts: [{ name: 'title', send_immediately: true }] },
		} as never),
	).rejects.toThrow('input');
	await expect(
		endpoints.subscribers.list(ctx, { account_id: '..' }),
	).rejects.toThrow('input');
});
it('keeps subscriber fields, including custom keys and text', async () => {
	const value = {
		subscribers: [
			{ custom_fields: { key: 'customer', token: 'saved', secret: 'notes' } },
		],
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(value));
	expect(
		await endpoints.subscribers.list({ key } as never, { account_id: 'a' }),
	).toEqual(value);
});
it('masks embedded passwords and preserves callback paths and queries', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			webhooks: [
				{
					id: '1',
					post_url: 'https://user:secret@example.com/private?list=vip',
				},
			],
		}),
	);
	expect(
		await endpoints.webhooks.list({ key } as never, { account_id: 'a' }),
	).toEqual({
		webhooks: [
			{ id: '1', post_url: 'https://user:***@example.com/private?list=vip' },
		],
	});
});
it('does not replay a throttle or echo vendor diagnostics', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ errors: [{ message: 'private' }] },
				{ status: 429, headers: { 'Retry-After': '123' } },
			),
		);
	await expect(
		endpoints.broadcasts.unschedule({ key } as never, {
			account_id: 'a',
			broadcast_id: 'b',
		}),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 123000,
		message: expect.not.stringContaining('private'),
	});
	expect(spy).toHaveBeenCalledTimes(1);
});
it('keeps merchant attributes on both the cart and its items', async () => {
	const body = {
		provider: 'shop',
		email: 'john@example.org',
		action: 'created' as const,
		cart_id: '123',
		cart_url: 'https://example.org/cart',
		local_id: 'A',
		items: [
			{
				name: 'Book',
				price: 12,
				product_id: '4',
				product_variant_id: '5',
				finish: 'matte',
			},
		],
	};
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ request_id: 'r' }));
	await endpoints.shopper.recordCart({ key } as never, {
		account_id: 'a',
		body,
	});
	expect(JSON.parse(String(spy.mock.calls[0]?.[1]?.body))).toEqual(body);
});

it('clears sender overrides and uses the original auto-resend subject by default', () => {
	const ids = { account_id: 'a', broadcast_id: 'b' };
	const body = {
		broadcasts: [
			{ from_email_address_id: null, reply_to_email_address_id: '' },
		],
	};
	expect(
		endpointSchemas['broadcasts.update'].input.parse({ ...ids, body }),
	).toEqual({ ...ids, body });
	expect(
		endpointSchemas['broadcasts.schedule'].input.safeParse({
			...ids,
			body: { send_immediately: true, auto_resend: true, resend_delay: 2 },
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['broadcasts.schedule'].input.safeParse({
			...ids,
			body: { send_immediately: true, auto_resend: true },
		}).success,
	).toBe(false);
});

it('encodes all metric lists with brackets and exposes only validation codes', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ emails: [] }))
		.mockResolvedValueOnce(
			Response.json(
				{ errors: [{ code: 'can_spam_compliance', message: 'private' }] },
				{ status: 422 },
			),
		);
	const ctx = { key } as never;
	await endpoints.metrics.email(ctx, {
		account_id: '1',
		broadcast_ids: ['2', '3'],
		workflow_ids: ['4', '5'],
		campaign_ids: ['6', '7'],
	});
	expect(new URL(String(spy.mock.calls[0]![0])).search).toBe(
		'?broadcast_ids%5B%5D=2&broadcast_ids%5B%5D=3&workflow_ids%5B%5D=4&workflow_ids%5B%5D=5&campaign_ids%5B%5D=6&campaign_ids%5B%5D=7',
	);
	await expect(endpoints.accounts.list(ctx, {})).rejects.toThrow(
		/422 can_spam_compliance\)$/,
	);
});
