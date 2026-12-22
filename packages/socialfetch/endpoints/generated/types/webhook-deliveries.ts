// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type WebhookDeliveriesInputs = {
	'webhookDeliveries.redeliver': {
		id: string | number;
	};
};
export type WebhookDeliveriesOutputs = {
	'webhookDeliveries.redeliver': SocialfetchResult<{
		attempt?: number | null;
	}>;
};
