import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { LlamaCloudContext } from '../index';
import * as s from './schemas';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		LlamaCloudContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid LlamaCloud input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected LlamaCloud response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

export const operations = {
	'projects.list': operation(
		'List available projects',
		'read',
		s.projects,
		s.list(s.project),
		(query) => ({ method: 'GET', path: 'v2/projects', query }),
	),
	'projects.get': operation(
		'Get project details',
		'read',
		s.projectId,
		s.project,
		({ project_id, ...query }) => ({
			method: 'GET',
			path: 'v2/projects/' + project_id,
			query,
		}),
	),
	'organizations.list': operation(
		'List organizations visible to the key',
		'read',
		s.orgs,
		s.list(s.organization),
		(query) => ({ method: 'GET', path: 'v2/organizations', query }),
	),
	'organizations.get': operation(
		'Read organization metadata',
		'read',
		s.org,
		s.organization,
		({ organization_id, ...query }) => ({
			method: 'GET',
			path: 'v2/organizations/' + organization_id,
			query,
		}),
	),
	'files.list': operation(
		'List uploaded files',
		'read',
		s.files,
		s.list(s.file),
		(query) => ({ method: 'GET', path: 'v1/beta/files', query }),
	),
	'files.get': operation(
		'Read file metadata without a signed download link',
		'read',
		s.fileId,
		s.file,
		({ file_id, ...query }) => ({
			method: 'GET',
			path: 'v1/beta/files/' + file_id,
			query,
		}),
	),
	'files.upload': operation(
		'Upload a base64 document for processing',
		'write',
		s.upload,
		s.file,
		({ project_id, organization_id, ...file }) => ({
			method: 'POST',
			path: 'v1/beta/files',
			query: { project_id, organization_id },
			file,
		}),
	),
	'directories.list': operation(
		'List project directories',
		'read',
		s.directories,
		s.list(s.directory),
		(query) => ({ method: 'GET', path: 'v1/beta/directories', query }),
	),
	'directories.get': operation(
		'Get a directory by ID',
		'read',
		s.directoryId,
		s.directory,
		({ directory_id, ...query }) => ({
			method: 'GET',
			path: 'v1/beta/directories/' + directory_id,
			query,
		}),
	),
	'directories.create': operation(
		'Create a directory for project files',
		'write',
		s.newDirectory,
		s.directory,
		({ project_id, organization_id, ...body }) => ({
			method: 'POST',
			path: 'v1/beta/directories',
			query: { project_id, organization_id },
			body,
		}),
	),
	'directories.rename': operation(
		'Rename a directory',
		'write',
		s.rename,
		s.directory,
		({ directory_id, project_id, organization_id, ...body }) => ({
			method: 'PATCH',
			path: 'v1/beta/directories/' + directory_id,
			query: { project_id, organization_id },
			body,
		}),
	),
	'directories.listFiles': operation(
		'Page through directory entries',
		'read',
		s.contents,
		s.list(s.directoryFile),
		({ directory_id, ...query }) => ({
			method: 'GET',
			path: 'v1/beta/directories/' + directory_id + '/files',
			query,
		}),
	),
	'directories.getFile': operation(
		'Get metadata for one directory entry',
		'read',
		s.entry,
		s.directoryFile,
		({ directory_id, directory_file_id, ...query }) => ({
			method: 'GET',
			path:
				'v1/beta/directories/' + directory_id + '/files/' + directory_file_id,
			query,
		}),
	),
	'parse.list': operation(
		'List parsing jobs',
		'read',
		s.jobs,
		s.list(s.parseJob),
		(query) => ({ method: 'GET', path: 'v2/parse', query }),
	),
	'parse.get': operation(
		'Get parsing status and available results',
		'read',
		s.parseGet,
		s.parseResult,
		({ job_id, ...query }) => ({
			method: 'GET',
			path: 'v2/parse/' + job_id,
			query,
		}),
	),
	'parse.create': operation(
		'Start a billable parsing job',
		'destructive',
		s.parseCreate,
		s.parseJob,
		({ project_id, organization_id, ...body }) => ({
			method: 'POST',
			path: 'v2/parse',
			query: { project_id, organization_id },
			body,
		}),
	),
	'parse.cancel': operation(
		'Request cancellation of a parsing job',
		'destructive',
		s.jobId,
		s.parseJob,
		({ job_id, ...query }) => ({
			method: 'POST',
			path: 'v2/parse/' + job_id + '/cancel',
			query,
		}),
	),
	'extract.list': operation(
		'List extraction jobs',
		'read',
		s.extract,
		s.list(s.extractJob),
		(query) => ({ method: 'GET', path: 'v2/extract', query }),
	),
	'extract.get': operation(
		'Get extraction status and available results',
		'read',
		s.jobId,
		s.extractJob,
		({ job_id, ...query }) => ({
			method: 'GET',
			path: 'v2/extract/' + job_id,
			query,
		}),
	),
	'extract.create': operation(
		'Start a billable extraction job',
		'destructive',
		s.configured,
		s.extractJob,
		({ project_id, organization_id, ...body }) => ({
			method: 'POST',
			path: 'v2/extract',
			query: { project_id, organization_id },
			body,
		}),
	),
	'extract.cancel': operation(
		'Request cancellation of a extraction job',
		'destructive',
		s.jobId,
		s.extractJob,
		({ job_id, ...query }) => ({
			method: 'POST',
			path: 'v2/extract/' + job_id + '/cancel',
			query,
		}),
	),
	'classify.list': operation(
		'List classification jobs',
		'read',
		s.classify,
		s.list(s.classifyJob),
		(query) => ({ method: 'GET', path: 'v2/classify', query }),
	),
	'classify.get': operation(
		'Get classification status and available results',
		'read',
		s.jobId,
		s.classifyJob,
		({ job_id, ...query }) => ({
			method: 'GET',
			path: 'v2/classify/' + job_id,
			query,
		}),
	),
	'classify.create': operation(
		'Start a billable classification job',
		'destructive',
		s.configured,
		s.classifyJob,
		({ project_id, organization_id, ...body }) => ({
			method: 'POST',
			path: 'v2/classify',
			query: { project_id, organization_id },
			body,
		}),
	),
	'classify.cancel': operation(
		'Request cancellation of a classification job',
		'destructive',
		s.jobId,
		s.classifyJob,
		({ job_id, ...query }) => ({
			method: 'POST',
			path: 'v2/classify/' + job_id + '/cancel',
			query,
		}),
	),
	'batches.list': operation(
		'List batch processing jobs',
		'read',
		s.batches,
		s.list(s.batch),
		(query) => ({ method: 'GET', path: 'v2/batches', query }),
	),
	'batches.get': operation(
		'Get batch processing status and available results',
		'read',
		s.batchGet,
		s.batch,
		({ batch_id, ...query }) => ({
			method: 'GET',
			path: 'v2/batches/' + batch_id,
			query,
		}),
	),
	'batches.cancel': operation(
		'Request cancellation of a batch processing job',
		'destructive',
		s.batchId,
		s.batch,
		({ batch_id, ...query }) => ({
			method: 'POST',
			path: 'v2/batches/' + batch_id + '/cancel',
			query,
		}),
	),
	'parse.delete': operation(
		'Delete a parse job and its results',
		'destructive',
		s.jobId,
		s.deleted,
		({ job_id, ...query }) => ({
			method: 'DELETE',
			path: 'v2/parse/' + job_id,
			query,
		}),
	),
	'webhookConfigs.list': operation(
		'List webhook configuration metadata',
		'read',
		s.webhookList,
		s.list(s.webhook),
		(query) => ({ method: 'GET', path: 'v2/webhook-configs', query }),
	),
	'webhookConfigs.get': operation(
		'Inspect a saved configuration without credentials',
		'read',
		s.configId,
		s.webhook,
		({ config_id, ...query }) => ({
			method: 'GET',
			path: 'v1/beta/webhook-configs/' + config_id,
			query,
		}),
	),
};
export const llamacloudEndpoints = {
	projects: {
		list: operations['projects.list'].endpoint,
		get: operations['projects.get'].endpoint,
	},
	organizations: {
		list: operations['organizations.list'].endpoint,
		get: operations['organizations.get'].endpoint,
	},
	files: {
		list: operations['files.list'].endpoint,
		get: operations['files.get'].endpoint,
		upload: operations['files.upload'].endpoint,
	},
	directories: {
		list: operations['directories.list'].endpoint,
		get: operations['directories.get'].endpoint,
		create: operations['directories.create'].endpoint,
		rename: operations['directories.rename'].endpoint,
		listFiles: operations['directories.listFiles'].endpoint,
		getFile: operations['directories.getFile'].endpoint,
	},
	parse: {
		list: operations['parse.list'].endpoint,
		get: operations['parse.get'].endpoint,
		create: operations['parse.create'].endpoint,
		cancel: operations['parse.cancel'].endpoint,
		delete: operations['parse.delete'].endpoint,
	},
	extract: {
		list: operations['extract.list'].endpoint,
		get: operations['extract.get'].endpoint,
		create: operations['extract.create'].endpoint,
		cancel: operations['extract.cancel'].endpoint,
	},
	classify: {
		list: operations['classify.list'].endpoint,
		get: operations['classify.get'].endpoint,
		create: operations['classify.create'].endpoint,
		cancel: operations['classify.cancel'].endpoint,
	},
	batches: {
		list: operations['batches.list'].endpoint,
		get: operations['batches.get'].endpoint,
		cancel: operations['batches.cancel'].endpoint,
	},
	webhookConfigs: {
		list: operations['webhookConfigs.list'].endpoint,
		get: operations['webhookConfigs.get'].endpoint,
	},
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

export const llamacloudEndpointSchemas = project('input', 'output');
export const llamacloudEndpointMeta = project('riskLevel', 'description');
export const llamacloudEndpointInputSchemas = schemas('input');
export const llamacloudEndpointOutputSchemas = schemas('output');
