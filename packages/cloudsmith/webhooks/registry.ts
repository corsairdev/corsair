// One webhook per Cloudsmith repository event (https://docs.cloudsmith.com/developer-tools/webhooks).
import * as payloads from './events';
import { webhook } from './handler';

export const cloudsmithWebhooks = {
	packages: {
		created: webhook('package.created', payloads.cloudsmithPackageEventPayload),
		deleted: webhook('package.deleted', payloads.cloudsmithPackageEventPayload),
		downloaded: webhook(
			'package.downloaded',
			payloads.cloudsmithPackageEventPayload,
		),
		failed: webhook('package.failed', payloads.cloudsmithPackageEventPayload),
		quarantined: webhook(
			'package.quarantined',
			payloads.cloudsmithPackageEventPayload,
		),
		released: webhook(
			'package.released',
			payloads.cloudsmithPackageEventPayload,
		),
		restored: webhook(
			'package.restored',
			payloads.cloudsmithPackageEventPayload,
		),
		securityScanned: webhook(
			'package.security_scanned',
			payloads.cloudsmithPackageEventPayload,
		),
		synced: webhook('package.synced', payloads.cloudsmithPackageEventPayload),
		syncing: webhook('package.syncing', payloads.cloudsmithPackageEventPayload),
		tagsUpdated: webhook(
			'package.tags_updated',
			payloads.cloudsmithTagsUpdatedPayload,
		),
	},
	webhooks: {
		pinged: webhook('ping', payloads.cloudsmithPingPayload),
	},
};

export const cloudsmithWebhookSchemas = {
	'packages.created': {
		description:
			'package.created: a package was uploaded and is not processed yet.',
		payload: payloads.cloudsmithPackageEventPayload,
	},
	'packages.deleted': {
		description: 'package.deleted: a package was deleted.',
		payload: payloads.cloudsmithPackageEventPayload,
	},
	'packages.downloaded': {
		description: 'package.downloaded: a package was downloaded.',
		payload: payloads.cloudsmithPackageEventPayload,
	},
	'packages.failed': {
		description: 'package.failed: a package failed to process.',
		payload: payloads.cloudsmithPackageEventPayload,
	},
	'packages.quarantined': {
		description: 'package.quarantined: a package was quarantined.',
		payload: payloads.cloudsmithPackageEventPayload,
	},
	'packages.released': {
		description: 'package.released: a package was released from quarantine.',
		payload: payloads.cloudsmithPackageEventPayload,
	},
	'packages.restored': {
		description: 'package.restored: a deleted package was restored.',
		payload: payloads.cloudsmithPackageEventPayload,
	},
	'packages.securityScanned': {
		description:
			'package.security_scanned: a security scan of a package finished (deprecated by Cloudsmith, available until 2027-03-31).',
		payload: payloads.cloudsmithPackageEventPayload,
	},
	'packages.synced': {
		description:
			'package.synced: a package was fully processed and can be downloaded.',
		payload: payloads.cloudsmithPackageEventPayload,
	},
	'packages.syncing': {
		description: 'package.syncing: a package started processing.',
		payload: payloads.cloudsmithPackageEventPayload,
	},
	'packages.tagsUpdated': {
		description:
			"package.tags_updated: a package's tags changed (context holds old_tags and new_tags).",
		payload: payloads.cloudsmithTagsUpdatedPayload,
	},
	'webhooks.pinged': {
		description:
			'ping: sent when a webhook is created, and to test an endpoint.',
		payload: payloads.cloudsmithPingPayload,
	},
};
