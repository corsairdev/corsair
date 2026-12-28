import { endpoints } from './endpoints';
import { routes } from './endpoints/routes';

// Contexts in these tests hold the key alone, which is all the client reads.
const ctx = { key: 'mock' } as Parameters<typeof endpoints.deals.update>[0];
const mock = () => jest.spyOn(globalThis, 'fetch');
const sent = (spy: ReturnType<typeof mock>) => [
	...new URLSearchParams(String(spy.mock.calls.at(-1)![1]?.body)),
];

it('keeps a deal in its pipeline', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json({ id: 'd1', pipeline: { id: 'p1' } }))
		.mockResolvedValueOnce(Response.json({ id: 'd1' }));
	await endpoints.deals.update(ctx, {
		deal_id: 'd1',
		body: { tags: ['a', 'b'], remove_tags: true },
	});
	expect(sent(spy)).toEqual([
		['remove_tags', 'true'],
		['tags[]', 'a'],
		['tags[]', 'b'],
		['pipeline_id', 'p1'],
	]);
});
it.each([
	{ pipeline_id: 'p1' },
	{ pipeline_id: 123 },
	{ pipeline: { id: 'p1' } },
	{ pipeline: { id: 123 } },
	{ pipeline_id: null, pipeline: { id: 123 } },
	{ pipeline_id: 'p1', pipeline: {} },
])('reads the pipeline of a deal from %j', async (place) => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json({ id: 'd1', ...place }))
		.mockResolvedValueOnce(Response.json({ id: 'd1', ...place }));
	await endpoints.deals.update(ctx, { deal_id: 'd1', body: { name: 'Sam' } });
	const id = place.pipeline_id ?? place.pipeline?.id;
	expect(sent(spy)).toContainEqual(['pipeline_id', String(id)]);
});
it('says so when the deal is in another pipeline afterwards', async () => {
	for (const moved of [
		{ pipeline: { id: 124 } },
		{ pipeline_id: 124, pipeline: {} },
	]) {
		mock()
			.mockResolvedValueOnce(Response.json({ id: 'd1', pipeline_id: 123 }))
			.mockResolvedValueOnce(Response.json({ id: 'd1', ...moved }));
		await expect(
			endpoints.deals.update(ctx, { deal_id: 'd1', body: { name: 'Sam' } }),
		).rejects.toThrow('now in the pipeline 124 and was in 123 before');
	}
});
it.each([{}, [], { id: 'd1', pipeline_id: null }])(
	'changes nothing when the deal reads as %j',
	async (reply) => {
		const spy = mock().mockResolvedValueOnce(Response.json(reply));
		await expect(
			endpoints.deals.update(ctx, { deal_id: 'd1', body: { name: 'Sam' } }),
		).rejects.toThrow('Nothing was changed');
		expect(spy).toHaveBeenCalledTimes(1);
	},
);
it('sends every phone number as a record of its own', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({ id: 'd1' }, { status: 201 }),
	);
	await endpoints.deals.create(ctx, {
		body: {
			contact: {
				phone_numbers: [{ phone: '+1360' }, { kind: 'office', phone: '+1361' }],
			},
			deal: { pipeline_id: 'p1' },
		},
	});
	// The phone comes first, or the kind would end up with the number before it.
	expect(sent(spy)).toEqual([
		['contact[phone_numbers][][phone]', '+1360'],
		['contact[phone_numbers][][phone]', '+1361'],
		['contact[phone_numbers][][kind]', 'office'],
		['deal[pipeline_id]', 'p1'],
	]);
});
it('keeps the stage and consent to texts out of the plain operations', async () => {
	const spy = mock();
	await expect(
		endpoints.deals.create(ctx, {
			body: {
				contact: {
					phone_numbers: [
						// @ts-expect-error consent has an operation of its own
						{ phone: '+1360', consent_to_text: true },
					],
				},
				deal: { pipeline_id: 'p1' },
			},
		}),
	).rejects.toThrow('It does not take consent_to_text.');
	await expect(
		// @ts-expect-error a new stage starts a workflow, so deals.move does that
		endpoints.deals.update(ctx, { deal_id: 'd1', body: { stage_id: 's1' } }),
	).rejects.toThrow('It does not take stage_id.');
	expect(spy).not.toHaveBeenCalled();
	for (const id of [
		'deals.create',
		'deals.move',
		'processes.create',
		'processes.move',
	] as const)
		expect(routes[id].riskLevel).toBe('destructive');
});
it('says so when a deal stayed in its stage', async () => {
	const move = () =>
		endpoints.deals.move(ctx, {
			deal_id: 'd1',
			body: { pipeline_id: 'p1', stage_id: 's2' },
		});
	mock()
		.mockResolvedValueOnce(Response.json({ id: 'd1', stage: { id: 's2' } }))
		.mockResolvedValueOnce(Response.json({ id: 'd1', stage: { id: 's1' } }));
	await expect(move()).resolves.toMatchObject({ id: 'd1' });
	await expect(move()).rejects.toThrow('stage.id is s1 and not s2');
});
it('reads a list with and without its frame', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json([{ id: 'd1' }]))
		.mockResolvedValueOnce(
			Response.json({ data: [], meta: { total_pages: 0 } }),
		)
		.mockResolvedValueOnce(Response.json({ meta: {} }));
	expect(await endpoints.deals.list(ctx, {})).toEqual([{ id: 'd1' }]);
	expect(await endpoints.deals.list(ctx, {})).toMatchObject({ data: [] });
	await expect(endpoints.deals.list(ctx, {})).rejects.toThrow(
		'Invalid or empty',
	);
	expect(spy).toHaveBeenCalledTimes(3);
});
