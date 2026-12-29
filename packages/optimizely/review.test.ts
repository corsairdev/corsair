import { endpointSchemas, endpoints } from './endpoints';

// The test supplies only the credential and callbacks this handler reads from the bound context.
const ctx = { key: 'mock' } as never;
it.each(['start', 'publish', 'pause', 'resume', 'unarchive'] as const)(
	'sends an empty JSON object for %s',
	async (action) => {
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => new Response(null, { status: 204 }));
		await endpoints.experiments.update(ctx, {
			experiment_id: 1,
			action,
			body: {},
		});
		await endpoints.campaigns.update(ctx, { campaign_id: 1, action });
		for (const [url, init] of spy.mock.calls) {
			expect(String(url)).toContain('?action=' + action);
			expect(init?.body).toBe('{}');
		}
	},
);
it('limits allowed actions and excludes internal or incomplete overwrite routes', () => {
	for (const id of [
		'privacy.update',
		'privacy.listBySource',
		'privacy.postUpdate',
		'listAttributes.updateDescription',
	])
		expect(Object.keys(endpointSchemas)).not.toContain(id);
	for (const action of [undefined, 'wrong'])
		expect(
			endpointSchemas['experiments.update'].input.safeParse({
				experiment_id: 1,
				action,
				body: {},
			}).success,
		).toBe(false);
});
it('reports support UUIDs, preserves callback addresses and cancels oversize downloads', async () => {
	const response = new Response('csv', {
		headers: { 'Content-Length': String(129 * 1024 * 1024) },
	});
	const cancel = jest.spyOn(response.body!, 'cancel');
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response)
		.mockResolvedValueOnce(
			Response.json({ uuid: 'id-123', code: 400 }, { status: 400 }),
		)
		.mockResolvedValueOnce(
			Response.json({
				id: 1,
				url: 'https://u:pass@example.org/hook?q=1&token=private&token=duplicate&API_KEY=hidden',
			}),
		);
	await expect(
		endpoints.experiments.exportResults(ctx, { experiment_id: 1 }),
	).rejects.toThrow('too large');
	expect(cancel).toHaveBeenCalled();
	await expect(endpoints.projects.list(ctx, {})).rejects.toThrow('id-123');
	await expect(
		endpoints.webhooks.get(ctx, { webhook_id: 1 }),
	).resolves.toMatchObject({
		url: 'https://u:***@example.org/hook?q=1&token=***&API_KEY=***',
	});
});

import { routes } from './endpoints/routes';

it('keeps consequential actions and their approval text visible', () => {
	expect(routes['experiments.create'].description).toContain(
		'targeted visitors. Pause stops delivery.',
	);

	expect(routes['experiments.update'].description).toContain(
		'ivery. Unarchive requires an empty body.',
	);

	expect(routes['campaigns.create'].description).toContain(
		'targeted visitors. Pause stops delivery.',
	);

	expect(routes['campaigns.update'].description).toContain(
		'ivery. Unarchive requires an empty body.',
	);

	expect(routes['listAttributes.update'].description).toContain(
		'ious list and may change live targeting.',
	);

	expect(routes['projects.create'].description).toContain(
		'Create an empty project in this account.',
	);

	expect(routes['projects.create'].riskLevel).toBe('write');
});

it.each(['experiments.create', 'experiments.update'] as const)(
	'distinguishes staging from starting on %s',
	(id) =>
		expect(routes[id].description).toContain(
			'only while the experiment is running',
		),
);
