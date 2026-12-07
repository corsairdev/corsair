import { processWebhook } from '../webhooks/index';

const googHeaders = {
	'x-goog-channel-id': 'chan-1',
	'x-goog-resource-id': 'res-1',
	'x-goog-resource-state': 'exists',
	'x-goog-resource-uri':
		'https://www.googleapis.com/calendar/v3/calendars/primary/events',
};

function makeCorsair(seen: unknown[]) {
	return {
		googlecalendar: {
			webhooks: {
				events: {
					changed: {
						match: (req: { body: unknown }) => {
							seen.push(req.body);
							return true;
						},
						handler: async () => ({}),
					},
				},
			},
		},
	} as any;
}

describe('processWebhook empty body (Google channel pushes)', () => {
	it('builds the body from x-goog-* headers when the body is ""', async () => {
		const seen: unknown[] = [];
		const result = await processWebhook(makeCorsair(seen), googHeaders, '');
		expect(result.plugin).toBe('googlecalendar');
		expect((seen[0] as any).message.data).toEqual(expect.any(String));
	});

	it('returns a 400 failure for a malformed JSON string instead of throwing', async () => {
		const result = await processWebhook(makeCorsair([]), {}, '{not json');
		expect(result.plugin).toBeNull();
		expect(result.response).toMatchObject({ success: false, statusCode: 400 });
	});
});
