// QuickNode Streams and Webhooks deliveries (https://www.quicknode.com/docs/streams/destinations/webhooks).
import { quicknodeDeliveryPayload } from './events';
import { deliveryWebhook } from './handler';

export const quicknodeWebhooks = {
	deliveries: {
		received: deliveryWebhook(),
	},
};

export const quicknodeWebhookSchemas = {
	'deliveries.received': {
		description:
			'A Stream or Webhook delivered a batch of blockchain data (its filter output, or `{ data, metadata }`), with the stream it came from.',
		payload: quicknodeDeliveryPayload,
	},
} as const;
