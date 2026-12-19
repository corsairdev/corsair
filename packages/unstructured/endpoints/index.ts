import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { UnstructuredContext } from '../index';
import * as s from './schemas';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		UnstructuredContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Unstructured input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Unstructured response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

export const operations = {
	'jobs.list': operation(
		'List recent jobs by operation or status',
		'read',
		s.list,
		s.page,
		(query) => ({ method: 'GET', path: 'jobs', query }),
	),
	'jobs.get': operation(
		'Get job progress and the available result',
		'read',
		s.get,
		s.job,
		({ jobId, ...query }) => ({
			method: 'GET',
			path: 'jobs/' + encodeURIComponent(jobId),
			query,
		}),
	),
	'jobs.cancel': operation(
		'Request cancellation of an unfinished job',
		'destructive',
		s.jobId,
		s.job,
		({ jobId }) => ({
			method: 'POST',
			path: 'jobs/' + encodeURIComponent(jobId) + '/cancel',
		}),
	),
	'jobs.delete': operation(
		'Remove a finished job asynchronously',
		'destructive',
		s.jobId,
		z.object({ status: z.literal(202) }),
		({ jobId }) => ({
			method: 'DELETE',
			path: 'jobs/' + encodeURIComponent(jobId),
			empty: 202,
		}),
	),
	'files.upload': operation(
		'Upload a document for reuse in Transform',
		'write',
		s.upload,
		s.uploaded,
		({ filename, base64 }) => ({
			method: 'POST',
			path: 'upload',
			form: { file: new File([Buffer.from(base64, 'base64')], filename) },
		}),
	),
	'files.get': operation(
		'Download an uploaded document as base64',
		'read',
		s.fileId,
		s.download,
		({ fileId }) => ({
			method: 'GET',
			path: 'upload/' + encodeURIComponent(fileId),
			binary: true,
		}),
	),
	'files.delete': operation(
		'Delete an uploaded document before expiry',
		'destructive',
		s.fileId,
		z.object({ status: z.literal(204) }),
		({ fileId }) => ({
			method: 'DELETE',
			path: 'upload/' + encodeURIComponent(fileId),
			empty: 204,
		}),
	),
	'documents.parse': operation(
		'Parse a previously uploaded document',
		'destructive',
		s.parse,
		s.submission,
		({ include, waitSeconds = 0, ...form }) => ({
			method: 'POST',
			path: 'parse',
			form,
			query: { include },
			waitSeconds,
		}),
	),
	'documents.extract': operation(
		'Extract structured data from a previously uploaded document',
		'destructive',
		s.extract,
		s.submission,
		({ waitSeconds = 0, ...form }) => ({
			method: 'POST',
			path: 'extract',
			form,
			waitSeconds,
		}),
	),
	'extractions.fromParse': operation(
		'Extract fields from a completed parse using JSON Schema',
		'destructive',
		s.fromParse,
		s.submission,
		({ waitSeconds = 0, ...json }) => ({
			method: 'POST',
			path: 'extract',
			json,
			waitSeconds,
		}),
	),
};
export const unstructuredEndpoints = {
	jobs: {
		list: operations['jobs.list'].endpoint,
		get: operations['jobs.get'].endpoint,
		cancel: operations['jobs.cancel'].endpoint,
		delete: operations['jobs.delete'].endpoint,
	},
	files: {
		upload: operations['files.upload'].endpoint,
		get: operations['files.get'].endpoint,
		delete: operations['files.delete'].endpoint,
	},
	documents: {
		parse: operations['documents.parse'].endpoint,
		extract: operations['documents.extract'].endpoint,
	},
	extractions: { fromParse: operations['extractions.fromParse'].endpoint },
};
type Operation = typeof operations;
type Field = keyof Operation[keyof Operation];

// Object.entries erases the link between a route and its own schemas. Each
// projection below copies the named fields from that same route, so the
// result can retain the per-route types without widening them to a union.
function project<K extends Field, L extends Field>(first: K, second: L) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [
			name,
			{ [first]: op[first], [second]: op[second] },
		]),
	) as { [Id in keyof Operation]: Pick<Operation[Id], K | L> };
}
function schemas<K extends 'input' | 'output'>(field: K) {
	// Only the selected field is extracted. Object.fromEntries loses its key-specific type.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as { [Id in keyof Operation]: Operation[Id][K] };
}

export const unstructuredEndpointSchemas = project('input', 'output');
export const unstructuredEndpointMeta = project('riskLevel', 'description');
export const unstructuredEndpointInputSchemas = schemas('input');
export const unstructuredEndpointOutputSchemas = schemas('output');
