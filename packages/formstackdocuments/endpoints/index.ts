import type { CorsairEndpoint } from 'corsair/core';
import { FileOutputSchema, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import {
	MAX_RESPONSE_BYTES,
	RESPONSE_LIMIT_MESSAGE,
	responseBytes,
	scrubOutput,
	send,
} from '../client';
import type { FormstackDocumentsContext } from '../index';

const acknowledgement = z.object({
	ok: z.literal(true),
	status: z.number(),
	responseVerified: z.literal(false).optional(),
	responseError: z.literal(RESPONSE_LIMIT_MESSAGE).optional(),
	response: z.unknown().optional(),
});
type Request = Parameters<typeof send>[1];
type Risk = 'read' | 'write' | 'destructive';

function actionableIssues(
	issues: readonly z.core.$ZodIssue[],
): z.core.$ZodIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union') return [issue];
		const nested = issue.errors
			.flat()
			.filter(
				(entry) => entry.code === 'unrecognized_keys' || entry.path.length > 0,
			);
		return nested.length
			? actionableIssues(nested).map((entry) => ({
					...entry,
					path: [...issue.path, ...entry.path],
				}))
			: [issue];
	});
}

function issueSummary(error: z.ZodError) {
	return actionableIssues(error.issues)
		.slice(0, 5)
		.map((issue) => {
			// Unknown input keys and keys in caller-defined JSON are arbitrary text.
			const path = issue.path.filter(
				(part) =>
					typeof part === 'number' || /^[a-z_\[\]-]{1,64}$/.test(String(part)),
			);
			return `${path.join('.') || 'input'}: ${issue.code === 'unrecognized_keys' ? 'contains unknown fields' : issue.message}`;
		})
		.join(', ');
}

async function decode(response: Response): Promise<unknown> {
	const bytes = await responseBytes(response);
	const text = Buffer.from(bytes).toString('utf8');
	return text.trim() ? JSON.parse(text) : undefined;
}

function isProviderFailure(value: unknown): boolean {
	if (typeof value !== 'object' || !value || Array.isArray(value)) return false;
	const { success, error } = value as Record<string, unknown>;
	return (
		success === false || success === 0 || success === '0' || Boolean(error)
	);
}

function removeMergeCredentials(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(removeMergeCredentials);
	if (typeof value !== 'object' || !value) return value;
	const item = value as Record<string, unknown>;
	if (!Object.hasOwn(item, 'id') || !Object.hasOwn(item, 'key')) return item;
	const { key: _mergeKey, url: _mergeUrl, ...rest } = item;
	return rest;
}

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: Risk,
	description: string,
	input: Input,
	documented: Output,
	wire: (input: z.output<Input>) => Request,
) {
	const output =
		riskLevel === 'read' ? documented : z.union([documented, acknowledgement]);
	const endpoint: CorsairEndpoint<
		FormstackDocumentsContext,
		z.input<Input>,
		z.output<Output> | z.output<typeof acknowledgement>
	> = async (ctx, raw) => {
		const valid = input.safeParse(raw ?? {});
		if (!valid.success)
			throw new Error(
				`Invalid Formstack Documents input for ${id}. ${issueSummary(valid.error)}`,
			);
		const request = wire(valid.data);
		const [key = '', ...secret] = ctx.key.split('\n');
		const credentials = { key, secret: secret.join('\n') };
		let mergeKey: string | undefined;
		if (request.merge) {
			const { collection, id: mergeId } = request.merge;
			const metadata = await send(credentials, {
				method: 'GET',
				path: `/api/${collection}/${mergeId}`,
				errorPath: `/api/${collection}/{id}`,
			});
			const key = z
				.object({ key: z.string().regex(/^[a-zA-Z0-9_-]+$/) })
				.safeParse(await decode(metadata).catch(() => undefined));
			if (!key.success)
				throw new Error(
					'Formstack Documents did not provide a valid merge key.',
				);
			mergeKey = key.data.key;
		}
		const response = await send(
			credentials,
			mergeKey
				? {
						...request,
						path: `${request.path}/${mergeKey}`,
						mergeKey,
					}
				: request,
		);
		const authorization = Buffer.from(
			`${credentials.key}:${credentials.secret}`,
		).toString('base64');
		const secrets = [
			credentials.key,
			credentials.secret,
			authorization,
			...(mergeKey ? [mergeKey] : []),
		];
		let data: unknown;
		let readable = true;
		let responseTooLarge = false;
		try {
			const file =
				request.file && !response.headers.get('Content-Type')?.includes('json');
			if (file) {
				const bytes = await responseBytes(response);
				readable = bytes.length > 0;
				data = readable
					? toFileOutput(bytes, response.headers.get('Content-Type'), {
							maxBytes: MAX_RESPONSE_BYTES,
						})
					: undefined;
			} else {
				data = scrubOutput(await decode(response), secrets);
			}
			if (!file) data = removeMergeCredentials(data);
		} catch (error) {
			responseTooLarge =
				error instanceof Error && error.message === RESPONSE_LIMIT_MESSAGE;
			if (riskLevel === 'read') {
				const reason = responseTooLarge
					? RESPONSE_LIMIT_MESSAGE
					: 'The Formstack Documents response could not be decoded';
				throw new Error(reason);
			}
			readable = false;
		}
		const parsed = documented.safeParse(data);
		const accepted = { ok: true as const, status: response.status };
		let result: z.output<Output> | z.output<typeof acknowledgement>;
		if (isProviderFailure(data)) {
			throw new Error(`Formstack Documents ${id} returned a failure result`);
		}
		if (parsed.success) {
			result = parsed.data;
		} else if (data === undefined && readable && riskLevel !== 'read') {
			result = accepted;
		} else if (riskLevel !== 'read') {
			result = {
				...accepted,
				responseVerified: false,
				...(responseTooLarge ? { responseError: RESPONSE_LIMIT_MESSAGE } : {}),
				...(data === undefined
					? {}
					: { response: scrubOutput(data, secrets, true) }),
			};
		} else if (data === undefined) {
			throw new Error(
				`Formstack Documents ${id} returned an empty response body`,
			);
		} else {
			throw new Error(
				`Formstack Documents ${id} response did not match its documented schema. ${issueSummary(parsed.error)}`,
			);
		}

		return result;
	};
	return { endpoint, input, output, riskLevel, description };
}

const id = z.union([z.string().regex(/^\d+$/), z.int().positive()]);
const responseId = id;
const text = z.string().min(1);
const flag = z.boolean();
const outputFormat = z.enum(['pdf', 'docx', 'xlsx', 'pptx', 'email']);
const templateType = z.enum(['html', 'pdf', 'docx', 'xlsx', 'pptx']);
const jsonFields = z.record(z.string(), z.json());
const httpsUrl = z.url({ protocol: /^https?$/ });
const base64 = z.base64().min(1);
const fileSource = z.union([
	z.strictObject({ name: text, url: httpsUrl }),
	z.strictObject({ name: text, contents: base64 }),
]);
const pdfPermission = z.enum([
	'Printing',
	'DegradedPrinting',
	'ModifyContents',
	'Assembly',
	'CopyContents',
	'FillIn',
	'AllFeatures',
]);
const pageRange = z.string().regex(/^\d+(?:-\d+)?(?:, *\d+(?:-\d+)?)*$/);
const notification = z.strictObject({
	to: text,
	from: text,
	subject: text,
	html: z.string(),
	security: z.enum(['low', 'medium', 'high']).optional(),
	password: text.optional(),
});
const documentSettings = z.strictObject({
	name: text.optional(),
	output: outputFormat.optional(),
	output_name: text.optional(),
	folder: text.optional(),
	html: z.string().optional(),
	size_width: z.number().positive().optional(),
	size_height: z.number().positive().optional(),
	file_contents: base64.optional(),
	file_url: httpsUrl.optional(),
	notification: notification.optional(),
});
const documentCreate = documentSettings
	.extend({ name: text, type: templateType, output: outputFormat })
	.superRefine((value, ctx) => {
		if (value.type === 'html' && value.html === undefined) {
			ctx.addIssue({
				code: 'custom',
				path: ['html'],
				message: 'HTML templates require their content',
			});
		}
		if (
			value.type !== 'html' &&
			Boolean(value.file_contents) === Boolean(value.file_url)
		) {
			ctx.addIssue({
				code: 'custom',
				path: ['file_contents'],
				message: 'Provide one file source',
			});
		}
	});
const condition = z.strictObject({
	field: text,
	exp: z.enum(['==', '!=', '<', '<=', '>', '>=', 'contains', '!contains']),
	value: z.union([z.string(), z.number(), z.boolean(), z.null()]),
});
const rule = z
	.strictObject({
		id: id.optional(),
		document_id: id.optional(),
		file: text.optional(),
		sort: z.int().nonnegative().optional(),
		combine: z.union([z.literal(0), z.literal(1)]).optional(),
		combine_docx: z.union([z.literal(0), z.literal(1)]).optional(),
		loop_field: text.optional(),
		conditions: z.array(condition).optional(),
	})
	.refine(
		(value) => value.document_id !== undefined || value.file !== undefined,
		{ path: ['file'], message: 'Provide a document ID or file source' },
	);
const routeSettings = z.strictObject({
	name: text.optional(),
	rules: z.array(rule).optional(),
	output_name: text.optional(),
	folder: text.optional(),
});
const field = z.looseObject({ key: text, name: text });
const ruleResult = z.looseObject({
	id: responseId,
	document_id: responseId.nullish(),
	file: z.string().nullish(),
});
const route = z.looseObject({
	id: responseId,
	name: text.optional(),
	rules: z.array(ruleResult).optional(),
});
const document = z.looseObject({
	id: responseId,
	name: text.optional(),
	type: z.string().optional(),
	output: z.string().optional(),
	fields: z.array(field).optional(),
});
const delivery = z.looseObject({
	id: responseId,
	type: text,
	settings: jsonFields.optional(),
});
const templateFile = z.looseObject({
	type: text,
	last_update: z.string().optional(),
	contents: base64,
});
const job = z.looseObject({
	success: z.union([z.literal(1), z.literal('1'), z.literal(true)]),
});
const mergeInput = z.strictObject({
	id,
	data: jsonFields,
	test: flag.optional(),
	download: flag.optional(),
});
const mergeResult = z.union([
	job.extend({
		files: z
			.array(z.looseObject({ name: text, file_contents: base64 }))
			.optional(),
	}),
	FileOutputSchema,
]);

const operations = {
	'documents.list': operation(
		'documents.list',
		'read',
		'List templates and optionally filter by search term or folder.',
		z.strictObject({ search: text.optional(), folder: text.optional() }),
		z.array(document),
		(input) => ({
			method: 'GET',
			path: '/api/documents',
			query: { search: input.search, folder: input.folder },
		}),
	),
	'documents.get': operation(
		'documents.get',
		'read',
		'Read a template and its configuration.',
		z.strictObject({ id }),
		document,
		(input) => ({
			method: 'GET',
			path: `/api/documents/${input.id}`,
			errorPath: '/api/documents/{id}',
		}),
	),
	'documents.create': operation(
		'documents.create',
		'write',
		'Create an HTML or uploaded document template.',
		documentCreate,
		document,
		(input) => ({
			method: 'POST',
			path: '/api/documents',
			body: {
				type: input.type,
				name: input.name,
				output: input.output,
				html: input.html,
				output_name: input.output_name,
				folder: input.folder,
				size_width: input.size_width,
				size_height: input.size_height,
				file_contents: input.file_contents,
				file_url: input.file_url,
				notification: input.notification,
			},
		}),
	),
	'documents.update': operation(
		'documents.update',
		'write',
		'Change selected settings or replace the template contents.',
		documentSettings.extend({ id }),
		document,
		(input) => ({
			method: 'PUT',
			path: `/api/documents/${input.id}`,
			errorPath: '/api/documents/{id}',
			body: {
				name: input.name,
				output: input.output,
				output_name: input.output_name,
				folder: input.folder,
				html: input.html,
				size_width: input.size_width,
				size_height: input.size_height,
				file_contents: input.file_contents,
				file_url: input.file_url,
				notification: input.notification,
			},
		}),
	),
	'documents.listFields': operation(
		'documents.listFields',
		'read',
		'List the template merge fields.',
		z.strictObject({ id, attributes: flag.optional() }),
		z.array(field),
		(input) => ({
			method: 'GET',
			path: `/api/documents/${input.id}/fields`,
			errorPath: '/api/documents/{id}/fields',
			query: {
				attributes:
					input.attributes === undefined ? undefined : Number(input.attributes),
			},
		}),
	),
	'documents.getFile': operation(
		'documents.getFile',
		'read',
		'Retrieve the uploaded template as base64 with its last update timestamp.',
		z.strictObject({ id }),
		templateFile,
		(input) => ({
			method: 'GET',
			path: `/api/documents/${input.id}/file`,
			errorPath: '/api/documents/{id}/file',
		}),
	),
	'documents.copy': operation(
		'documents.copy',
		'write',
		'Copy the existing template under a new name.',
		z.strictObject({ id, name: text }),
		document,
		(input) => ({
			method: 'POST',
			path: `/api/documents/${input.id}/copy`,
			errorPath: '/api/documents/{id}/copy',
			body: { name: input.name },
		}),
	),
	'documents.listDeliveries': operation(
		'documents.listDeliveries',
		'read',
		'List configured deliveries for the template.',
		z.strictObject({ id }),
		z.array(delivery),
		(input) => ({
			method: 'GET',
			path: `/api/documents/${input.id}/deliveries`,
			errorPath: '/api/documents/{id}/deliveries',
		}),
	),
	'documents.createDelivery': operation(
		'documents.createDelivery',
		'write',
		'Add a delivery configuration to the template.',
		z.strictObject({ id, type: text, settings: jsonFields }),
		z.union([delivery, z.array(delivery)]),
		(input) => ({
			method: 'POST',
			path: `/api/documents/${input.id}/deliveries`,
			errorPath: '/api/documents/{id}/deliveries',
			body: { type: input.type, settings: input.settings },
		}),
	),
	'documents.delete': operation(
		'documents.delete',
		'destructive',
		'Delete a template.',
		z.strictObject({ id }),
		job,
		(input) => ({
			method: 'DELETE',
			path: `/api/documents/${input.id}`,
			errorPath: '/api/documents/{id}',
		}),
	),
	'documents.merge': operation(
		'documents.merge',
		'destructive',
		'Merge field data into the template. The vendor can deliver generated files and consume merge credits. Download mode returns the file or a data route file list, up to 25 MiB.',
		mergeInput,
		mergeResult,
		(input) => ({
			method: 'POST',
			path: `/merge/${input.id}`,
			errorPath: '/merge/{id}/{key}',
			body: input.data,
			query: {
				test: input.test ? 1 : undefined,
				download: input.download ? 1 : undefined,
			},
			merge: { collection: 'documents', id: String(input.id) },
			file: input.download,
		}),
	),
	'routes.listDeliveries': operation(
		'routes.listDeliveries',
		'read',
		'List configured deliveries for the data route.',
		z.strictObject({ id }),
		z.array(delivery),
		(input) => ({
			method: 'GET',
			path: `/api/routes/${input.id}/deliveries`,
			errorPath: '/api/routes/{id}/deliveries',
		}),
	),
	'routes.createDelivery': operation(
		'routes.createDelivery',
		'write',
		'Add a delivery configuration to the data route.',
		z.strictObject({ id, type: text, settings: jsonFields }),
		z.union([delivery, z.array(delivery)]),
		(input) => ({
			method: 'POST',
			path: `/api/routes/${input.id}/deliveries`,
			errorPath: '/api/routes/{id}/deliveries',
			body: { type: input.type, settings: input.settings },
		}),
	),
	'routes.delete': operation(
		'routes.delete',
		'destructive',
		'Delete a data route.',
		z.strictObject({ id }),
		job,
		(input) => ({
			method: 'DELETE',
			path: `/api/routes/${input.id}`,
			errorPath: '/api/routes/{id}',
		}),
	),
	'routes.merge': operation(
		'routes.merge',
		'destructive',
		'Merge field data into the data route. The vendor can deliver generated files and consume merge credits. Download mode returns the file or a data route file list, up to 25 MiB.',
		mergeInput,
		mergeResult,
		(input) => ({
			method: 'POST',
			path: `/route/${input.id}`,
			errorPath: '/route/{id}/{key}',
			body: input.data,
			query: {
				test: input.test ? 1 : undefined,
				download: input.download ? 1 : undefined,
			},
			merge: { collection: 'routes', id: String(input.id) },
			file: input.download,
		}),
	),
	'routes.list': operation(
		'routes.list',
		'read',
		'List the data routes in the connected account.',
		z.strictObject({}),
		z.array(route),
		() => ({ method: 'GET', path: '/api/routes' }),
	),
	'routes.get': operation(
		'routes.get',
		'read',
		'Read a data route and its configuration.',
		z.strictObject({ id }),
		route,
		(input) => ({
			method: 'GET',
			path: `/api/routes/${input.id}`,
			errorPath: '/api/routes/{id}',
		}),
	),
	'routes.create': operation(
		'routes.create',
		'write',
		'Create a data route with document selection rules.',
		routeSettings.extend({ name: text, rules: z.array(rule).min(1) }),
		route,
		(input) => ({
			method: 'POST',
			path: '/api/routes',
			body: {
				name: input.name,
				rules: input.rules,
				output_name: input.output_name,
				folder: input.folder,
			},
		}),
	),
	'routes.update': operation(
		'routes.update',
		'write',
		'Change the selected routing settings and rules.',
		routeSettings.extend({ id }),
		route,
		(input) => ({
			method: 'PUT',
			path: `/api/routes/${input.id}`,
			errorPath: '/api/routes/{id}',
			body: {
				name: input.name,
				rules: input.rules,
				output_name: input.output_name,
				folder: input.folder,
			},
		}),
	),
	'routes.listFields': operation(
		'routes.listFields',
		'read',
		'List merge fields from documents used by the data route.',
		z.strictObject({ id }),
		z.array(field),
		(input) => ({
			method: 'GET',
			path: `/api/routes/${input.id}/fields`,
			errorPath: '/api/routes/{id}/fields',
		}),
	),
	'routes.listRules': operation(
		'routes.listRules',
		'read',
		'List the data route rules.',
		z.strictObject({ id }),
		z.array(ruleResult),
		(input) => ({
			method: 'GET',
			path: `/api/routes/${input.id}/rules`,
			errorPath: '/api/routes/{id}/rules',
		}),
	),
	'tools.combine': operation(
		'tools.combine',
		'destructive',
		'Combine files into one PDF or Word file. This operation may consume credits and returns up to 25 MiB.',
		z.strictObject({
			output: z.enum(['pdf', 'docx']),
			files: z.array(fileSource).min(1),
		}),
		FileOutputSchema,
		(input) => ({
			method: 'POST',
			path: '/api/tools/combine',
			body: { output: input.output, files: input.files },
			file: true,
		}),
	),
	'tools.convertToPdf': operation(
		'tools.convertToPdf',
		'destructive',
		'Convert one file to PDF. This operation may consume credits and returns up to 25 MiB.',
		z.strictObject({ file: fileSource }),
		FileOutputSchema,
		(input) => ({
			method: 'POST',
			path: '/api/tools/convert_to_pdf',
			body: { file: input.file },
			file: true,
		}),
	),
	'tools.compressPdf': operation(
		'tools.compressPdf',
		'destructive',
		'Compress a PDF. This operation may consume credits and returns up to 25 MiB.',
		z.strictObject({ file: fileSource }),
		FileOutputSchema,
		(input) => ({
			method: 'POST',
			path: '/api/tools/compress_pdf',
			body: { file: input.file },
			file: true,
		}),
	),
	'tools.encryptPdf': operation(
		'tools.encryptPdf',
		'destructive',
		'Set PDF owner permissions and an optional open password. This operation may consume credits and returns up to 25 MiB.',
		z.strictObject({
			file: fileSource,
			password: text,
			user_password: text.optional(),
			permissions: z.array(pdfPermission).optional(),
		}),
		FileOutputSchema,
		(input) => ({
			method: 'POST',
			path: '/api/tools/encrypt_pdf',
			body: {
				file: input.file,
				password: input.password,
				permissions: input.permissions,
				user_password: input.user_password,
			},
			file: true,
		}),
	),
	'tools.splitPdf': operation(
		'tools.splitPdf',
		'destructive',
		'Split a PDF or extract or remove selected page ranges. This operation may consume credits and returns up to 25 MiB.',
		z.strictObject({
			file: fileSource,
			extract: pageRange.optional(),
			remove: pageRange.optional(),
		}),
		FileOutputSchema,
		(input) => ({
			method: 'POST',
			path: '/api/tools/split_pdf',
			body: { file: input.file, extract: input.extract, remove: input.remove },
			file: true,
		}),
	),
} as const;
export const formstackdocumentsEndpoints = {
	documents: {
		list: operations['documents.list'].endpoint,
		get: operations['documents.get'].endpoint,
		create: operations['documents.create'].endpoint,
		update: operations['documents.update'].endpoint,
		listFields: operations['documents.listFields'].endpoint,
		getFile: operations['documents.getFile'].endpoint,
		copy: operations['documents.copy'].endpoint,
		listDeliveries: operations['documents.listDeliveries'].endpoint,
		createDelivery: operations['documents.createDelivery'].endpoint,
		delete: operations['documents.delete'].endpoint,
		merge: operations['documents.merge'].endpoint,
	},
	routes: {
		listDeliveries: operations['routes.listDeliveries'].endpoint,
		createDelivery: operations['routes.createDelivery'].endpoint,
		delete: operations['routes.delete'].endpoint,
		merge: operations['routes.merge'].endpoint,
		list: operations['routes.list'].endpoint,
		get: operations['routes.get'].endpoint,
		create: operations['routes.create'].endpoint,
		update: operations['routes.update'].endpoint,
		listFields: operations['routes.listFields'].endpoint,
		listRules: operations['routes.listRules'].endpoint,
	},
	tools: {
		combine: operations['tools.combine'].endpoint,
		convertToPdf: operations['tools.convertToPdf'].endpoint,
		compressPdf: operations['tools.compressPdf'].endpoint,
		encryptPdf: operations['tools.encryptPdf'].endpoint,
		splitPdf: operations['tools.splitPdf'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const formstackdocumentsEndpointSchemas = selectOperations(
	({ input, output }) => ({ input, output }),
);
export const formstackdocumentsEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const formstackdocumentsEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const formstackdocumentsEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
