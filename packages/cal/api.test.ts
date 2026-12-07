import { calEndpointsNested as endpoints } from './endpoints/catalog';
import type { CalContext } from './index';

const key = process.env.CAL_API_KEY;
const writeEnabled = process.env.CAL_LIVE_WRITES === '1';
if (!key)
	console.warn('Cal live tests skipped because CAL_API_KEY is missing.');
const live = key ? describe : describe.skip;

live('Cal API v2', () => {
	const ctx = { key, db: {} } as CalContext;

	it('reads the current profile', async () => {
		const result = await endpoints.me.get(ctx, {});
		expect(result.status).toBe('success');
		expect(result.data).toBeDefined();
	});

	it('reads a page of bookings', async () => {
		const result = await endpoints.bookings.list(ctx, { limit: 1 });
		expect(result.status).toBe('success');
		expect(Array.isArray(result.data)).toBe(true);
	});

	it('lists schedules and event types', async () => {
		const [schedules, eventTypes] = await Promise.all([
			endpoints.schedules.list(ctx, {}),
			endpoints.eventTypes.list(ctx, {}),
		]);
		expect(schedules.status).toBe('success');
		expect(eventTypes.status).toBe('success');
	});

	(writeEnabled ? it : it.skip)(
		'creates, reads and deletes a test event type',
		async () => {
			const slug = `corsair-live-${Date.now()}`;
			const created = await endpoints.eventTypes.create(ctx, {
				title: 'Corsair live test',
				slug,
				lengthInMinutes: 15,
			});
			const id = created.data?.id;
			expect(typeof id).toBe('number');
			if (typeof id !== 'number')
				throw new Error('Cal did not return an event type id');
			try {
				const read = await endpoints.eventTypes.get(ctx, { eventTypeId: id });
				expect(read.data?.slug).toBe(slug);
				const updated = await endpoints.eventTypes.update(ctx, {
					eventTypeId: id,
					title: 'Corsair live test updated',
				});
				expect(updated.data?.title).toBe('Corsair live test updated');
			} finally {
				await endpoints.eventTypes.delete(ctx, { eventTypeId: id });
			}
		},
	);
});
