import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { VerifiedEmailContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		VerifiedEmailContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid VerifiedEmail ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(`Invalid VerifiedEmail ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: ['emails.verifyBatch'].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const id = z
	.string()
	.regex(/^(?:[a-f0-9]{32}|[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12})$/i);
const lookup = z.strictObject({ id });
const page = z.strictObject({
	offset: z.int().nonnegative().optional(),
	limit: z.int().positive().max(10).optional(),
	sortField: z.string().trim().min(1).optional(),
	sortOrder: z.enum(['asc', 'desc']).optional(),
});
const credits = z.object({ credits: z.int(), needed: z.int().nullish() });
const entitlement = z.object({
	entitlements: z.object({
		payAsYouGo: credits,
		autoVerify: credits.nullish(),
	}),
});

const schemaemail = z.string();

const schemadateAdded = z.string();

const schemadateLastVerified = z.string();

const schemaverificationObject = z.object({
	email: schemaemail.nullish(),
	score: z.int().nullish(),
	result: z.string().nullish(),
	role: z.string().nullish(),
	alias: z.string().nullish(),
	canonical: z.string().nullish(),
	isGhost: z.boolean().nullish(),
	isMX: z.boolean().nullish(),
	isSubdomain: z.boolean().nullish(),
	isCatchAll: z.boolean().nullish(),
	isFree: z.boolean().nullish(),
	isDisposable: z.boolean().nullish(),
	isGovernment: z.boolean().nullish(),
	isAcademic: z.boolean().nullish(),
	isMilitary: z.boolean().nullish(),
	isGoogleWorkspace: z.boolean().nullish(),
	isOutlook365: z.boolean().nullish(),
	dateAdded: schemadateAdded.nullish(),
	dateLastVerified: schemadateLastVerified.nullish(),
	dateLastValid: z.string().nullish(),
});

const schemaid = z.string();

const schemalist = z.object({
	id: schemaid.nullish(),
	title: z.string().nullish(),
	status: z.string().nullish(),
	isAutoRefill: z.boolean().nullish(),
	score: z.int().nullish(),
	type: z.string().nullish(),
	autoVerify: z.string().nullish(),
	records: z
		.object({
			isOverlapping: z.boolean().nullish(),
			total: z.int().nullish(),
			duplicate: z.int().nullish(),
			malformed: z.int().nullish(),
			billable: z.int().nullish(),
			pending: z.int().nullish(),
			unknown: z.int().nullish(),
			nonexistent: z.int().nullish(),
			inactive: z.int().nullish(),
			full: z.int().nullish(),
			ghosts: z.int().nullish(),
			failed: z.int().nullish(),
			undeliverable: z.int().nullish(),
			deliverable: z.int().nullish(),
			free: z.int().nullish(),
			government: z.int().nullish(),
			academic: z.int().nullish(),
			military: z.int().nullish(),
			disposable: z.int().nullish(),
			catchall: z.int().nullish(),
			role: z.int().nullish(),
			googleworkspace: z.int().nullish(),
			outlook365: z.int().nullish(),
		})
		.nullish(),
	dateAdded: schemadateAdded.nullish(),
	dateLastVerified: schemadateLastVerified.nullish(),
});

const schemalistId = z.string();

const schemadownload = z.object({
	id: schemaid.nullish(),
	listId: schemalistId.nullish(),
	include: z.array(z.string()).nullish(),
	status: z.string().nullish(),
	dateAdded: schemadateAdded.nullish(),
	dateReady: z.string().nullish(),
});

const schemacount = z.int();

const schemalimit = z.int();

const schemaoffset = z.int();

const schemasortField = z.string();

const schemasortOrder = z.string();

const schemametadata = z.object({
	count: schemacount.nullish(),
	limit: schemalimit.nullish(),
	offset: schemaoffset.nullish(),
	sortField: schemasortField.nullish(),
	sortOrder: schemasortOrder.nullish(),
});

const schemametadataVerification = z.object({
	listId: schemalistId.nullish(),
	count: schemacount.nullish(),
});

const result = schemaverificationObject.extend({
	email: z.string().min(1),
	result: z.string().min(1),
});
const verified = z.object({
	verifications: z.array(result).min(1).max(10),
	metadata: schemametadataVerification.nullish(),
});
const list = schemalist.extend({
	id: z.string().min(1),
	status: z.string().min(1),
});
const download = schemadownload.extend({
	id: z.string().min(1),
	status: z.string().min(1),
});

const operations = {
	'account.entitlements': operation(
		'account.entitlements',
		'GET',
		'/v1/entitlements',
		z.strictObject({}),
		entitlement,
		'Check standard verification credits and automatic verification allowances.',
	),
	'emails.verify': operation(
		'emails.verify',
		'GET',
		'/v1/verifications',
		z.strictObject({ email: z.email() }),
		verified,
		'Verify one address using account credits.',
	),
	'emails.verifyBatch': operation(
		'emails.verifyBatch',
		'GET',
		'/v1/verifications',
		z.strictObject({ email: z.array(z.email()).min(2).max(10) }),
		verified,
		'Verify two to ten addresses in one request. Uses credits per address and requires approval in the default cautious mode.',
	),
	'lists.list': operation(
		'lists.list',
		'GET',
		'/v1/lists',
		page,
		z.object({ lists: z.array(list), metadata: schemametadata.nullish() }),
		'Page through lists with offset, a limit of 1 to 10 and sorting.',
	),
	'lists.get': operation(
		'lists.get',
		'GET',
		'/v1/lists/{id}',
		lookup,
		z.object({ list }),
		'Read one list and its processing status.',
	),
	'downloads.list': operation(
		'downloads.list',
		'GET',
		'/v1/downloads',
		page,
		z.object({
			downloads: z.array(download),
			metadata: schemametadata.nullish(),
		}),
		'Page through downloads with offset, a limit of 1 to 10 and sorting.',
	),
	'downloads.get': operation(
		'downloads.get',
		'GET',
		'/v1/downloads/{id}',
		lookup,
		z.object({ download }),
		'Read one download and its processing status.',
	),
};
export const verifiedemailEndpoints = {
	account: { entitlements: operations['account.entitlements'].endpoint },
	emails: {
		verify: operations['emails.verify'].endpoint,
		verifyBatch: operations['emails.verifyBatch'].endpoint,
	},
	lists: {
		list: operations['lists.list'].endpoint,
		get: operations['lists.get'].endpoint,
	},
	downloads: {
		list: operations['downloads.list'].endpoint,
		get: operations['downloads.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// Every ID keeps its own field. fromEntries loses this key/value relationship.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Each pair comes from the same operation. fromEntries widens the keys to string.
export const verifiedemailEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// No IDs are filtered or renamed, so restore the per-ID metadata lost by fromEntries.
export const verifiedemailEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const verifiedemailEndpointInputSchemas = project('input');
export const verifiedemailEndpointOutputSchemas = project('output');
