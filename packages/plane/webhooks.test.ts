import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { plane } from './index';
import { webhookContract as contract } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('routes signed v2 events by the original bytes', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			plane({
				webhookSecret: secret,
				webhookHooks: { workItem: { created: { after } } },
			}),
		],
	});
	const rawBody = JSON.stringify({
		event: 'workitem.created',
		version: 'v2',
		entity_id: 'abc',
		event_id: 'delivery',
		data: { name: 'private title' },
	});
	// https://developers.plane.so/dev-tools/intro-webhooks
	const headers = {
		'x-plane-signature': createHmac('sha256', secret)
			.update(Buffer.from(rawBody))
			.digest('hex'),
	};
	const req = {
		headers,
		rawBody,
		query: {},
		url: 'https://example.org/receiver',
	};
	expect(await contract.verify(req, secret)).toBe(true);
	expect(
		await contract.verify({ ...req, rawBody: rawBody + ' ' }, secret),
	).toBe(false);
	expect(contract.eventName(req)).toBe('workItem.created');
	await processWebhook(app, headers, rawBody);
	expect(after.mock.calls[0]?.[1].data).toEqual({
		kind: 'workitem.created',
		entityId: 'abc',
		eventId: 'delivery',
	});
});
it('creates and reuses a v2 hook and removes only its own registration', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));
	const key = JSON.stringify({ key: secret, baseUrl: 'https://app.plane.so' });
	const req = {
		target: 'https://example.org/hook',
		secret,
		resource: 'engineering',
	};
	try {
		mock
			.mockResolvedValueOnce(Response.json({ data: [], next: null }))
			.mockResolvedValueOnce(Response.json({ id: 'hook', secret_key: secret }));
		const current = await contract.subscribe!({ key }, req);
		expect(current.secret).toBe(secret);
		const hook = {
			id: 'hook',
			...JSON.parse(String(mock.mock.calls[1]![1]?.body)),
		};
		expect(hook.scopes).toContain('workitem.created');
		hook.pql_filters = { json: {}, stripped: '' };
		mock.mockResolvedValueOnce(Response.json({ data: [hook] }));
		expect(await contract.subscribe!({ key }, { ...req, current })).toEqual({
			vendorId: 'hook',
		});
		mock.mockResolvedValueOnce(
			Response.json({ data: [{ ...hook, name: 'other' }] }),
		);
		await contract.unsubscribe!(
			{ key },
			{ vendorId: 'hook', resource: 'engineering' },
		);
		expect(mock).toHaveBeenCalledTimes(4);
		mock
			.mockResolvedValueOnce(
				Response.json({
					data: [
						{ ...hook, content_type: 'application/x-www-form-urlencoded' },
					],
				}),
			)
			.mockResolvedValueOnce(Response.json(hook));
		expect(await contract.subscribe!({ key }, { ...req, current })).toEqual({
			vendorId: 'hook',
		});
		expect(mock.mock.calls[5]![1]?.method).toBe('PATCH');
		mock
			.mockResolvedValueOnce(Response.json({ data: [hook] }))
			.mockResolvedValueOnce(new Response(null, { status: 403 }));
		await expect(
			contract.subscribe!(
				{ key },
				{ ...req, current, target: req.target + '/new' },
			),
		).rejects.toThrow();
		expect(mock.mock.calls[7]![1]?.method).toBe('POST');
		mock
			.mockResolvedValueOnce(Response.json({ data: [hook] }))
			.mockResolvedValueOnce(Response.json({ id: 'next', secret_key: secret }))
			.mockResolvedValueOnce(new Response(null, { status: 404 }));
		expect(
			await contract.subscribe!(
				{ key },
				{ ...req, current, target: req.target + '/new' },
			),
		).toEqual({ vendorId: 'next', secret });
		expect(mock.mock.calls.slice(-3).map((c) => c[1]?.method)).toEqual([
			'GET',
			'POST',
			'DELETE',
		]);
	} finally {
		mock.mockRestore();
	}
});

it.each([
	'workitem.page_link.created',
	'workitem.page_link.deleted',
	'WebhookScope.ScopeChoices.WORK_ITEM_PAGE_LINK_CREATED',
])('accepts %s', async (event) => {
	const rawBody = JSON.stringify({
		version: 'v2',
		event,
		data: { issue_id: 'i', comment: { id: 'c' } },
		previous_attributes: { project_id: 'p' },
	});
	const headers = {
		'x-plane-signature': createHmac('sha256', secret)
			.update(rawBody)
			.digest('hex'),
	};
	const req = { headers, rawBody, url: 'https://example.org/hook', query: {} };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(contract.eventName(req)).toMatch(/^workItemPageLink/);
	const { webhooks } = await import('./webhooks');
	const result = await (event.endsWith('deleted')
		? webhooks.workItemPageLink.deleted
		: webhooks.workItemPageLink.created
	).handler({ key: secret } as never, { ...req, payload: JSON.parse(rawBody) });
	expect(result.data).toMatchObject({
		workItemId: 'i',
		projectId: 'p',
		commentId: 'c',
	});
});
