import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { keap } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER). A Keap delivery routes on the body's
// `event_key`, so a retry still finds its event; only the X-Hook-Secret check carries a header,
// and Keap sends that once, when the hook is created.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const kept = (headers: Record<string, string>) =>
	Object.fromEntries(
		Object.entries(headers).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
	);

it('drops X-Hook-Secret and keeps the content type on a Hub retry', () => {
	expect(
		kept({ 'content-type': 'application/json', 'x-hook-secret': 'abc' }),
	).toEqual({ 'content-type': 'application/json' });
});

it.each([
	['contact.add', 'contact.add', 'contact'],
	['opportunity.stage_move', 'opportunity.stageMove', 'opportunity'],
	['invoice.payment.add', 'invoicePayment.add', 'invoice.payment'],
	['contactGroup.applied', 'contactGroup.applied', 'contactGroup'],
])(
	'routes a Hub retry of %s on its body alone',
	async (eventKey, action, objectType) => {
		// success means the handler parsed the delivery; processWebhook answers with the status only.
		const result = await processWebhook(
			createCorsair({ plugins: [keap()] }),
			kept({ 'content-type': 'application/json' }),
			JSON.stringify({
				event_key: eventKey,
				object_type: objectType,
				object_keys: [
					{
						id: 41,
						apiUrl: '',
						timestamp: '2026-12-10T05:12:44.000Z',
					},
				],
			}),
			undefined,
			{ plugin: 'keap', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'keap',
			action,
			response: { success: true },
		});
	},
);
