import { errorHandlers } from './error-handlers';

const retriesFor = async (operation: string) =>
	(
		await errorHandlers.NETWORK_ERROR.handler(new Error('fetch failed'), {
			pluginId: 'slack',
			operation,
			input: {},
			originalError: new Error('fetch failed'),
		})
	).maxRetries;

describe('Slack network retries', () => {
	it('retries reads, hand-written and generated', async () => {
		expect(await retriesFor('channels.getHistory')).toBe(3);
		expect(await retriesFor('pins.list')).toBe(3);
	});

	it('does not resend a write that may already have reached Slack', async () => {
		expect(await retriesFor('messages.schedule')).toBe(0);
		expect(await retriesFor('messages.post')).toBe(0);
		expect(await retriesFor('reminders.add')).toBe(0);
	});
});
