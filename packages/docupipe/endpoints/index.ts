import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { DocuPipeContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		DocuPipeContext,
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
				`Invalid DocuPipe ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid DocuPipe ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}
const identifier = z.string().regex(/^[A-Za-z0-9_-]+$/);

const page = {
	limit: z.int().positive().optional(),
	offset: z.int().nonnegative().optional(),
};
const text = z.string().trim().min(1);
const opt = text.optional();
const exclude_payload = z.boolean().optional();
const job = z.object({
	jobId: text,
	jobType: opt,
	standardizationId: opt,
	schemaId: opt,
	reviewId: opt,
	analysisId: opt,
	documentIds: z.array(text).nullish(),
	classIds: z.array(text).nullish(),
	status: z.string(),
	documentId: z.string().nullish(),
	filename: z.string().nullish(),
	dataset: z.string().nullish(),
	credits: z.number().nullish(),
	timestamp: z.string().nullish(),
	progress: z.number().nullish(),
});
// The customer's extraction schema defines the field values, so no single
// document shape can describe the contents of every dataset.
const content = z.record(z.string(), z.unknown());
const section = z.object({
	type: text,
	text: z.string(),
	bbox: z.array(z.number()),
	header: z.string().nullish(),
	tableList: z.array(z.array(z.string())).nullish(),
});
const analyzedPage = z.object({
	pageNum: z.int().nullish(),
	orientation: z.string().nullish(),
	text: z.string().nullish(),
	sections: z.array(section).nullish(),
});
const documentSchema = z.object({
	documentId: text,
	filename: z.string().nullish(),
	dataset: z.string().nullish(),
	numPages: z.int().nullish(),
	status: z.string().nullish(),
	timestamp: z.string().nullish(),
	result: z
		.object({
			text: z.string().nullish(),
			language: z.string().nullish(),
			pages: z.array(analyzedPage).nullish(),
			numPages: z.int().nullish(),
		})
		.nullish(),
});
const extractionSchema = z.object({
	schemaId: text,
	schemaName: z.string().nullish(),
	jsonSchema: content.nullish(),
	guidelines: z.string().nullish(),
	timestamp: z.string().nullish(),
});
const resultFields = {
	standardizationId: text,
	documentId: text,
	schemaId: z.string().nullish(),
	schemaName: z.string().nullish(),
	dataset: z.string().nullish(),
	filename: z.string().nullish(),
	timestamp: z.string().nullish(),
	data: content.nullish(),
};
const standardization = z.object(resultFields);
const review = z.object({
	...resultFields,
	reviewId: z.string().nullish(),
	reviewState: z.string().nullish(),
});

const schemaGetDatasetsResponse = z.object({
	datasetNames: z.array(z.string()),
});

const schemaClassObject = z.object({
	classId: z.string(),
	className: z.string(),
	description: z.string().nullish(),
	timestamp: z.string().nullish(),
});

const operations = {
	'datasets.list': operation(
		'datasets.list',
		'GET',
		'/dataset-names',
		z.strictObject({}),
		schemaGetDatasetsResponse,
		'List dataset names for document filters.',
	),
	'account.get': operation(
		'account.get',
		'GET',
		'/account',
		z.strictObject({}),
		z.object({
			planName: text,
			pricingRegime: z.string().nullish(),
			upcomingInvoice: z
				.object({
					currency: z.string().nullish(),
					amountRemaining: z.string(),
					amountPaid: z.string(),
					total: z.string(),
					startDate: z.string(),
					endDate: z.string(),
				})
				.nullish(),
			remainingCredits: z.number(),
			overageCredits: z.number(),
			renewalDate: z.string().nullable(),
		}),
		'Read remaining credits and the plan renewal date.',
	),
	'classes.list': operation(
		'classes.list',
		'GET',
		'/classes',
		z.strictObject({ include_unknown: z.boolean().optional() }),
		z.array(schemaClassObject),
		'List document classes including optional unknown classes.',
	),
	'jobs.list': operation(
		'jobs.list',
		'GET',
		'/jobs',
		z.strictObject({
			...page,
			start_date: opt,
			end_date: opt,
			status: opt,
			job_type: opt,
			schema_id: opt,
			document_id: opt,
			new_document_id: opt,
		}),
		z.array(job),
		'Filter jobs by date, status, type, schema or document.',
	),
	'jobs.get': operation(
		'jobs.get',
		'GET',
		'/job/{job_id}',
		z.strictObject({ job_id: identifier }),
		job,
		'Inspect the status of a processing job.',
	),
	'documents.list': operation(
		'documents.list',
		'GET',
		'/documents',
		z.strictObject({
			...page,
			exclude_payload,
			dataset: opt,
			from_timestamp: opt,
			to_timestamp: opt,
		}),
		z.array(documentSchema),
		'Page through documents with an optional compact response.',
	),
	'documents.search': operation(
		'documents.search',
		'GET',
		'/documents/search',
		z.strictObject({ ...page, query: text, dataset: opt }),
		z.array(documentSchema),
		'Search documents by query and offset.',
	),
	'documents.get': operation(
		'documents.get',
		'GET',
		'/document/{document_id}',
		z.strictObject({ document_id: identifier }),
		documentSchema,
		'Retrieve one document by ID.',
	),
	'schemas.list': operation(
		'schemas.list',
		'GET',
		'/schemas',
		z.strictObject({ ...page, exclude_payload }),
		z.array(extractionSchema),
		'Page through schemas with an optional compact response.',
	),
	'schemas.search': operation(
		'schemas.search',
		'GET',
		'/schemas/search',
		z.strictObject({ ...page, query: text }),
		z.array(extractionSchema),
		'Search schemas by query and offset.',
	),
	'schemas.get': operation(
		'schemas.get',
		'GET',
		'/schema/{schema_id}',
		z.strictObject({ schema_id: identifier }),
		extractionSchema,
		'Retrieve one schema by ID.',
	),
	'standardizations.list': operation(
		'standardizations.list',
		'GET',
		'/standardizations',
		z.strictObject({
			...page,
			exclude_payload,
			schema_id: opt,
			document_id: opt,
			dataset: opt,
			standardization_ids: opt,
		}),
		z.array(standardization),
		'Page through standardizations with an optional compact response.',
	),
	'standardizations.search': operation(
		'standardizations.search',
		'GET',
		'/standardizations/search',
		z.strictObject({ ...page, query: text, schema_id: opt, dataset: opt }),
		z.array(standardization),
		'Search standardizations by query and offset.',
	),
	'standardizations.get': operation(
		'standardizations.get',
		'GET',
		'/standardization/{standardization_id}',
		z.strictObject({ standardization_id: identifier }),
		standardization,
		'Retrieve one standardization by ID.',
	),
	'reviews.list': operation(
		'reviews.list',
		'GET',
		'/reviews',
		z.strictObject({ ...page, include_data: z.boolean().optional() }),
		z.array(review),
		'Page through reviews and optionally include data.',
	),
	'reviews.get': operation(
		'reviews.get',
		'GET',
		'/review/{review_id}',
		z.strictObject({ review_id: identifier }),
		review,
		'Read review state and data.',
	),
};
export const docupipeEndpoints = {
	datasets: { list: operations['datasets.list'].endpoint },
	account: { get: operations['account.get'].endpoint },
	classes: { list: operations['classes.list'].endpoint },
	jobs: {
		list: operations['jobs.list'].endpoint,
		get: operations['jobs.get'].endpoint,
	},
	documents: {
		list: operations['documents.list'].endpoint,
		search: operations['documents.search'].endpoint,
		get: operations['documents.get'].endpoint,
	},
	schemas: {
		list: operations['schemas.list'].endpoint,
		search: operations['schemas.search'].endpoint,
		get: operations['schemas.get'].endpoint,
	},
	standardizations: {
		list: operations['standardizations.list'].endpoint,
		search: operations['standardizations.search'].endpoint,
		get: operations['standardizations.get'].endpoint,
	},
	reviews: {
		list: operations['reviews.list'].endpoint,
		get: operations['reviews.get'].endpoint,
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
export const docupipeEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const docupipeEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const docupipeEndpointInputSchemas = project('input');
export const docupipeEndpointOutputSchemas = project('output');
