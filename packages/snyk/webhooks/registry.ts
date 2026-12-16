// Snyk's webhook events (beta): https://docs.snyk.io/developer-tools/snyk-api/using-specific-snyk-apis/webhooks-apis/webhooks
import * as payloads from './events';
import { webhook } from './handler';

export const snykWebhooks = {
	projects: {
		snapshotCreated: webhook(
			'project_snapshot',
			payloads.snykProjectSnapshotPayload,
		),
	},
	webhooks: {
		pinged: webhook('ping', payloads.snykPingPayload),
	},
};

export const snykWebhookSchemas = {
	'projects.snapshotCreated': {
		description:
			'project_snapshot: an existing project was tested and a new snapshot was taken, with the issues it added and removed (sent on every test, not when a project is imported).',
		payload: payloads.snykProjectSnapshotPayload,
	},
	'webhooks.pinged': {
		description:
			'ping: sent when a webhook is created, and by webhooks.ping to test an endpoint.',
		payload: payloads.snykPingPayload,
	},
};
