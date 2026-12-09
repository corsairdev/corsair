// Generated with endpoints/operation-types.ts from MillionVerifier's API reference:
// one entry per operation in millionverifier-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { millionverifierSchemaEntry } from './openapi-schema';
import { createMillionVerifierOperation as op } from './operations';

export const millionverifierEndpointsNested = {
	account: {
		getCredits: op('account.getCredits'),
	},
	emails: {
		verify: op('emails.verify'),
	},
	files: {
		delete: op('files.delete'),
		download: op('files.download'),
		get: op('files.get'),
		list: op('files.list'),
		stop: op('files.stop'),
		upload: op('files.upload'),
	},
} as const;

export const millionverifierEndpointSchemas = {
	'account.getCredits': millionverifierSchemaEntry('account.getCredits'),
	'emails.verify': millionverifierSchemaEntry('emails.verify'),
	'files.delete': millionverifierSchemaEntry('files.delete'),
	'files.download': millionverifierSchemaEntry('files.download'),
	'files.get': millionverifierSchemaEntry('files.get'),
	'files.list': millionverifierSchemaEntry('files.list'),
	'files.stop': millionverifierSchemaEntry('files.stop'),
	'files.upload': millionverifierSchemaEntry('files.upload'),
} satisfies RequiredPluginEndpointSchemas<
	typeof millionverifierEndpointsNested
>;

export const millionverifierEndpointMeta = {
	'account.getCredits': {
		riskLevel: 'read',
		description:
			'Read the credits left on the account (credits, bulk_credits, renewing_credits) and the plan number. Free.',
	},
	'emails.verify': {
		riskLevel: 'read',
		description:
			'Verify one email address in real time: result (ok, catch_all, unknown, disposable, invalid), quality, subresult, free/role flags, a did-you-mean suggestion and the credits left. Costs 1 credit, except risky results (catch_all, unknown).',
	},
	'files.delete': {
		riskLevel: 'destructive',
		description: 'Delete an uploaded file and its report.',
	},
	'files.download': {
		riskLevel: 'read',
		description:
			"Download a finished file's report as CSV text: all rows, the ok ones, ok and catch-all, unknown, invalid, or a custom mix of results and free/role flags.",
	},
	'files.get': {
		riskLevel: 'read',
		description:
			"Read one uploaded file's progress and counts: status, percent, unique emails, ok, catch_all, disposable, invalid, unknown, credits used and the estimated time left.",
	},
	'files.list': {
		riskLevel: 'read',
		description:
			'List uploaded files, newest first, up to 50 per page, filtered by id, name, state, dates, progress or errors.',
	},
	'files.stop': {
		riskLevel: 'write',
		description:
			'Stop a file that is being verified. Emails already verified stay in its report, which can be downloaded a few seconds later; the rest are not verified.',
	},
	'files.upload': {
		riskLevel: 'destructive',
		description:
			'Upload a list of emails for bulk verification, as a list or as the text of a .txt/.csv file, at most 10,000 emails per call. Verification starts at once and spends up to 1 credit per unique email (risky results are not charged), so at worst 10,000 credits a call. The list and its report stay stored at MillionVerifier until files.delete. The answer is the file record with its file_id.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof millionverifierEndpointsNested
>;
