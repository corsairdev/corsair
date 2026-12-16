// Pipedream trigger webhooks: https://pipedream.com/docs/connect/webhooks
import * as payloads from './events';
import { webhook } from './handler';

export const pipedreamWebhooks = {
	triggers: {
		event: webhook('triggers.event', payloads.pipedreamTriggerEventPayload),
	},
};

export const pipedreamWebhookSchemas = {
	'triggers.event': {
		description:
			"An event a deployed trigger emitted (a new row, an issue, an HTTP request), delivered to the trigger's webhook URL or the project's default one and signed with that webhook's signing key.",
		payload: payloads.pipedreamTriggerEventPayload,
	},
};
