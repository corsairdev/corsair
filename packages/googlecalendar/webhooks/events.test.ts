import { onEventChanged } from './events';

const notify = (resourceState: string) => ({
	payload: {
		message: {
			data: Buffer.from(
				JSON.stringify({
					channelId: 'ch-1',
					resourceId: 'res-1',
					resourceState,
					resourceUri:
						'https://www.googleapis.com/calendar/v3/calendars/primary/events?alt=json',
				}),
			).toString('base64'),
		},
	},
});

describe('onEventChanged', () => {
	const originalFetch = global.fetch;
	afterEach(() => {
		global.fetch = originalFetch;
	});

	// Google sends `sync` once when a channel is created; there is no change to fetch.
	it('acknowledges a sync message without calling Google', async () => {
		const fetchSpy = jest.fn();
		global.fetch = fetchSpy as unknown as typeof fetch;
		const ctx = { key: 'tok', db: {} } as never;

		const result = await onEventChanged.handler(ctx, notify('sync') as never);

		expect(result).toEqual(expect.objectContaining({ success: true }));
		expect(fetchSpy).not.toHaveBeenCalled();
	});
});
