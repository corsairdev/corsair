// Generated with endpoints/operation-types.ts from Scrubby's OpenAPI spec:
// one entry per operation in scrubby-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { scrubbySchemaEntry } from './openapi-schema';
import { createScrubbyOperation as op } from './operations';

export const scrubbyEndpointsNested = {
	batches: {
		getResults: op('batches.getResults'),
		submit: op('batches.submit'),
	},
	deepBatches: {
		getResults: op('deepBatches.getResults'),
		submit: op('deepBatches.submit'),
	},
	emails: {
		validate: op('emails.validate'),
	},
} as const;

export const scrubbyEndpointSchemas = {
	'batches.getResults': scrubbySchemaEntry('batches.getResults'),
	'batches.submit': scrubbySchemaEntry('batches.submit'),
	'deepBatches.getResults': scrubbySchemaEntry('deepBatches.getResults'),
	'deepBatches.submit': scrubbySchemaEntry('deepBatches.submit'),
	'emails.validate': scrubbySchemaEntry('emails.validate'),
} satisfies RequiredPluginEndpointSchemas<typeof scrubbyEndpointsNested>;

export const scrubbyEndpointMeta = {
	'batches.getResults': {
		riskLevel: 'read',
		description:
			'Check results for a batch using its `identifier`. Poll every 30-60 seconds. When `status` is `completed`, all results are final, so stop polling.',
	},
	'batches.submit': {
		riskLevel: 'destructive',
		description:
			'Send a list of emails. The API queues them and returns an `identifier`. Next: save the `identifier`, wait `retry_after_seconds`, then call POST /fetch_bulk_results.',
	},
	'deepBatches.getResults': {
		riskLevel: 'read',
		description:
			'Poll for results using the `identifier` from step 1. Results are returned in three time windows: `results_24` (24 hrs), `results_48` (48 hrs), and `results_72` (72 hrs). When `status` is `completed`, all windows are final, so stop polling.',
	},
	'deepBatches.submit': {
		riskLevel: 'destructive',
		description:
			'Submit a list of emails for deep verification. More thorough than quick bulk. Next: save the `identifier`, wait `retry_after_seconds` (up to 86400s), then call POST /fetch_bulk_results/deep to poll for results.',
	},
	'emails.validate': {
		riskLevel: 'destructive',
		description:
			'Send one email, get the result back immediately. No polling. Server timeout is 100 seconds. If it times out, you get a 408, and the credit is deducted. within 24 hours of the initial request, resending the same request is free and returns the same verification.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof scrubbyEndpointsNested>;
