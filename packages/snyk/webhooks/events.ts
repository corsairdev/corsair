import { z } from 'zod';

// Snyk webhook payloads (v0), as documented in "Webhook events and payloads":
// https://docs.snyk.io/developer-tools/snyk-api/using-specific-snyk-apis/webhooks-apis/webhooks
// The Webhooks API is in beta and Snyk may add fields at any time, so every
// object keeps fields it does not list.

const text = z.string().nullable().optional();

/** `ping`: sent when a webhook is created, and by webhooks.ping. */
export const snykPingPayload = z
	.object({
		/** The webhook that sent the ping. */
		webhookId: z.string(),
	})
	.passthrough();

/** The project a snapshot is about (the same fields as the v1 project answer). */
export const snykWebhookProject = z
	.object({
		id: z.string(),
		name: z.string(),
		created: text,
		origin: text,
		type: text,
		readOnly: z.boolean().optional(),
		testFrequency: text,
		totalDependencies: z.number().nullable().optional(),
		issueCountsBySeverity: z.record(z.string(), z.number()).optional(),
		imageId: text,
		imageTag: text,
		imageBaseImage: text,
		imagePlatform: text,
		imageCluster: text,
		hostname: text,
		remoteRepoUrl: text,
		lastTestedDate: text,
		browseUrl: text,
		importingUser: z
			.object({
				id: z.string(),
				name: text,
				username: text,
				email: text,
			})
			.passthrough()
			.nullable()
			.optional(),
		isMonitored: z.boolean().optional(),
		branch: text,
		targetReference: text,
		tags: z
			.array(z.object({ key: z.string(), value: z.string() }).passthrough())
			.optional(),
		attributes: z.record(z.string(), z.array(z.string())).optional(),
	})
	.passthrough();

/** The organization the project belongs to. Its `id` routes the delivery to the account that stored it as `org_id`. */
export const snykWebhookOrg = z
	.object({
		id: z.string(),
		name: z.string(),
		slug: text,
		url: text,
		created: text,
	})
	.passthrough();

/** The group the organization belongs to. */
export const snykWebhookGroup = z
	.object({ id: z.string(), name: z.string() })
	.passthrough();

/** One issue found (or no longer found) in the snapshot. */
export const snykWebhookIssue = z
	.object({
		id: z.string(),
		issueType: text,
		pkgName: text,
		pkgVersions: z.array(z.string()).optional(),
		issueData: z
			.object({
				id: z.string(),
				title: text,
				severity: text,
				url: text,
				description: text,
				identifiers: z.record(z.string(), z.array(z.string())).optional(),
				exploitMaturity: text,
				CVSSv3: text,
				cvssScore: z.number().nullable().optional(),
				language: text,
				publicationTime: text,
				disclosureTime: text,
			})
			.passthrough()
			.optional(),
		isPatched: z.boolean().optional(),
		isIgnored: z.boolean().optional(),
		fixInfo: z
			.object({
				isUpgradable: z.boolean().optional(),
				isPinnable: z.boolean().optional(),
				isPatchable: z.boolean().optional(),
				nearestFixedInVersion: text,
			})
			.passthrough()
			.optional(),
		priority: z
			.object({
				score: z.number().optional(),
				factors: z
					.array(
						z.object({ name: z.string(), description: text }).passthrough(),
					)
					.optional(),
			})
			.passthrough()
			.optional(),
	})
	.passthrough();

/**
 * `project_snapshot`: sent each time an existing project is tested (new
 * issues or not); not for a newly imported project.
 */
export const snykProjectSnapshotPayload = z
	.object({
		project: snykWebhookProject,
		org: snykWebhookOrg,
		group: snykWebhookGroup.nullable().optional(),
		newIssues: z.array(snykWebhookIssue),
		removedIssues: z.array(snykWebhookIssue),
	})
	.passthrough();

export type SnykPingPayload = z.infer<typeof snykPingPayload>;
export type SnykProjectSnapshotPayload = z.infer<
	typeof snykProjectSnapshotPayload
>;
