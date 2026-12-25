import { endpoints } from './endpoints';

it('paginates campaigns, preserves validation fields and filters the raw token', async () => {
	const ctx = {
		key: 'Basic ' + Buffer.from('private:').toString('base64'),
		// This fixture exercises the runtime schema directly, bypassing the bound client’s input type.
	} as never;
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ errors: [{ code: 'validation_error', attribute: 'content.html' }] },
				{ status: 422 },
			),
		)
		.mockResolvedValueOnce(
			Response.json(
				{ errors: [{ code: 'private', attribute: 'private' }] },
				{ status: 422 },
			),
		);
	await expect(
		endpoints.campaigns.list(ctx, { account_id: '1', page: 2 }),
	).rejects.toThrow('validation_error content.html');
	expect(String(spy.mock.calls[0]![0])).toContain('?page=2');
	await expect(endpoints.accounts.list(ctx, {})).rejects.toThrow(/422\)$/);
});
it('renews a rejected OAuth write exactly once', async () => {
	const refresh = jest.fn(async () => 'new');
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(null, { status: 401 }));
	await expect(
		endpoints.webhooks.delete(
			// The test supplies only the credential and callbacks this handler reads from the bound context.
			{ key: 'old', _refreshAuth: refresh } as never,
			// This fixture exercises the runtime schema directly, bypassing the bound client’s input type.
			{ account_id: '1', webhook_id: '2' } as never,
		),
	).rejects.toMatchObject({ status: 401 });
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(new Headers(spy.mock.calls[1]![1]?.headers).get('authorization')).toBe(
		'Bearer new',
	);
});

import { routes } from './endpoints/routes';

it('keeps consequential actions and their approval text visible', () => {
	expect(routes['broadcasts.create'].description).toContain(
		'inline_postal_address or html_postal_address',
	);

	expect(routes['broadcasts.update'].description).toContain(
		'inline_postal_address or html_postal_address',
	);

	expect(routes['batches.recordCarts'].description).toContain(
		'nits such as 16.99 for monetary amounts.',
	);

	expect(routes['batches.recordOrders'].description).toContain(
		'nits such as 16.99 for monetary amounts.',
	);

	expect(routes['shopper.recordCart'].description).toContain(
		'nits such as 16.99 for monetary amounts.',
	);

	expect(routes['shopper.recordOrder'].description).toContain(
		'nits such as 16.99 for monetary amounts.',
	);

	expect(routes['legacyOrders.record'].description).toContain(
		'tary amounts in cents (4999 for $49.99).',
	);

	expect(routes['batches.recordLegacyOrders'].description).toContain(
		'tary amounts in cents (4999 for $49.99).',
	);

	expect(routes['legacyOrders.recordRefund'].description).toContain(
		'tary amounts in cents (4999 for $49.99).',
	);

	expect(routes['images.upload'].description).toContain(
		'equires the Images beta on this account.',
	);

	expect(routes['images.importUrl'].description).toContain(
		'equires the Images beta on this account.',
	);
});

it.each(['broadcasts.create', 'broadcasts.update'] as const)(
	'lists alternate unsubscribe tags for %s',
	(id) =>
		expect(routes[id].description).toContain(
			'unsubscribe_url or unsubscribe_link',
		),
);
