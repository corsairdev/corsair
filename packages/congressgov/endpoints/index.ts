import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { CongressGovContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		CongressGovContext,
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
				`Invalid CongressGov ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid CongressGov ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const text = z.string().min(1);
const optional = z.string().nullish();
const positive = z.int().positive();
const number = z.union([positive, z.string().regex(/^[1-9]\d*$/)]);
const billType = z
	.enum([
		'hr',
		's',
		'hjres',
		'sjres',
		'hconres',
		'sconres',
		'hres',
		'sres',
		'HR',
		'S',
		'HJRES',
		'SJRES',
		'HCONRES',
		'SCONRES',
		'HRES',
		'SRES',
	])
	.transform((value) => value.toLowerCase());
const billKey = { congress: positive, billType, billNumber: number };
const paging = {
	offset: z.int().nonnegative().optional(),
	limit: positive.max(250).optional(),
};
const timestamp = z.iso.datetime({ precision: 0 }).optional();
const filters = { ...paging, fromDateTime: timestamp, toDateTime: timestamp };
function ordered(range: { fromDateTime?: string; toDateTime?: string }) {
	return (
		!range.fromDateTime ||
		!range.toDateTime ||
		range.fromDateTime <= range.toDateTime
	);
}
const child = z.strictObject({ ...billKey, ...paging });
const updatedChild = z
	.strictObject({ ...billKey, ...filters })
	.refine(ordered, 'Invalid update date range');
const pagination = z
	.object({
		count: z.int().nonnegative(),
		countIncludingWithdrawnCosponsors: z.int().nonnegative().nullish(),
	})
	.nullish();
const action = z.object({
	actionDate: text,
	actionTime: optional,
	text: optional,
	actionCode: optional,
	type: optional,
});
const subject = z.object({ name: text, updateDate: optional });
const sponsor = z.object({
	bioguideId: optional,
	fullName: text,
	firstName: optional,
	lastName: optional,
	state: optional,
	district: z.union([z.int(), z.string()]).nullish(),
	party: optional,
	isOriginalCosponsor: z.union([z.boolean(), z.string()]).nullish(),
	sponsorshipDate: optional,
	sponsorshipWithdrawnDate: optional,
});
const bill = z.object({
	congress: positive,
	type: text,
	number,
	title: optional,
	introducedDate: optional,
	updateDate: optional,
	updateDateIncludingText: optional,
	originChamber: optional,
	originChamberCode: optional,
	latestAction: action.nullish(),
	policyArea: subject.nullish(),
	sponsors: z.array(sponsor).nullish(),
	laws: z.array(z.object({ number: text, type: text })).nullish(),
});
const bills = z.object({ pagination, bills: z.array(bill) });
const amendment = z.object({
	number,
	congress: positive,
	type: text,
	description: optional,
	purpose: optional,
	latestAction: action.nullish(),
	updateDate: optional,
});
const committee = z.object({
	name: text,
	chamber: optional,
	systemCode: optional,
	type: optional,
	activities: z.array(z.object({ date: optional, name: optional })).nullish(),
});
const related = z.object({
	number,
	congress: positive,
	type: optional,
	title: optional,
	latestAction: action.nullish(),
	relationshipDetails: z
		.array(z.object({ identifiedBy: optional, type: optional }))
		.nullish(),
});
const subjects = z.object({
	legislativeSubjects: z.array(subject).nullish(),
	policyArea: subject.nullish(),
});
const summary = z.object({
	actionDate: optional,
	actionDesc: optional,
	text: z.string(),
	updateDate: optional,
	versionCode: z.union([z.string(), z.int()]).nullish(),
});
const version = z.object({
	type: text,
	date: optional,
	formats: z.array(z.object({ type: text, url: text })).nullish(),
});
const title = z.object({
	title: text,
	titleType: optional,
	chamberCode: optional,
	chamberName: optional,
	billTextVersionName: optional,
	billTextVersionCode: optional,
	updateDate: optional,
});

const operations = {
	'bills.list': operation(
		'bills.list',
		'GET',
		'/v3/bill',
		z.strictObject({ ...filters }).refine(ordered, 'Invalid update date range'),
		bills,
		'List bills and resolutions across Congresses.',
	),
	'bills.byCongress': operation(
		'bills.byCongress',
		'GET',
		'/v3/bill/{congress}',
		z
			.strictObject({ ...filters, congress: positive })
			.refine(ordered, 'Invalid update date range'),
		bills,
		'Browse legislation from one Congress.',
	),
	'bills.byType': operation(
		'bills.byType',
		'GET',
		'/v3/bill/{congress}/{billType}',
		z
			.strictObject({ ...filters, congress: positive, billType })
			.refine(ordered, 'Invalid update date range'),
		bills,
		'List a single type of bill or resolution in a Congress.',
	),
	'bills.get': operation(
		'bills.get',
		'GET',
		'/v3/bill/{congress}/{billType}/{billNumber}',
		z.strictObject(billKey),
		z.object({ bill }),
		'Read a bill, its latest action and sponsors.',
	),
	'bills.actions': operation(
		'bills.actions',
		'GET',
		'/v3/bill/{congress}/{billType}/{billNumber}/actions',
		updatedChild,
		z.object({ pagination, actions: z.array(action) }),
		'Follow legislative actions in the bill history.',
	),
	'bills.amendments': operation(
		'bills.amendments',
		'GET',
		'/v3/bill/{congress}/{billType}/{billNumber}/amendments',
		updatedChild,
		z.object({ pagination, amendments: z.array(amendment) }),
		'List amendments and their latest actions.',
	),
	'bills.committees': operation(
		'bills.committees',
		'GET',
		'/v3/bill/{congress}/{billType}/{billNumber}/committees',
		child,
		z.object({ pagination, committees: z.array(committee) }),
		'Read committee referrals and activity dates.',
	),
	'bills.cosponsors': operation(
		'bills.cosponsors',
		'GET',
		'/v3/bill/{congress}/{billType}/{billNumber}/cosponsors',
		updatedChild,
		z.object({ pagination, cosponsors: z.array(sponsor) }),
		'Read cosponsors and sponsorship or withdrawal dates.',
	),
	'bills.related': operation(
		'bills.related',
		'GET',
		'/v3/bill/{congress}/{billType}/{billNumber}/relatedbills',
		child,
		z.object({ pagination, relatedBills: z.array(related) }),
		'Identify related legislation and the basis for each match.',
	),
	'bills.subjects': operation(
		'bills.subjects',
		'GET',
		'/v3/bill/{congress}/{billType}/{billNumber}/subjects',
		updatedChild,
		z.object({ pagination, subjects }),
		'Read the policy area and legislative subjects assigned by CRS.',
	),
	'bills.summaries': operation(
		'bills.summaries',
		'GET',
		'/v3/bill/{congress}/{billType}/{billNumber}/summaries',
		child,
		z.object({ pagination, summaries: z.array(summary) }),
		'Read CRS summaries and their corresponding legislative stages.',
	),
	'bills.textVersions': operation(
		'bills.textVersions',
		'GET',
		'/v3/bill/{congress}/{billType}/{billNumber}/text',
		child,
		z.object({ pagination, textVersions: z.array(version) }),
		'Find published bill text versions and document links.',
	),
	'bills.titles': operation(
		'bills.titles',
		'GET',
		'/v3/bill/{congress}/{billType}/{billNumber}/titles',
		updatedChild,
		z.object({ pagination, titles: z.array(title) }),
		'Compare short, official and popular titles.',
	),
};
export const congressgovEndpoints = {
	bills: {
		list: operations['bills.list'].endpoint,
		byCongress: operations['bills.byCongress'].endpoint,
		byType: operations['bills.byType'].endpoint,
		get: operations['bills.get'].endpoint,
		actions: operations['bills.actions'].endpoint,
		amendments: operations['bills.amendments'].endpoint,
		committees: operations['bills.committees'].endpoint,
		cosponsors: operations['bills.cosponsors'].endpoint,
		related: operations['bills.related'].endpoint,
		subjects: operations['bills.subjects'].endpoint,
		summaries: operations['bills.summaries'].endpoint,
		textVersions: operations['bills.textVersions'].endpoint,
		titles: operations['bills.titles'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const congressgovEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const congressgovEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const congressgovEndpointInputSchemas = project('input');
export const congressgovEndpointOutputSchemas = project('output');
