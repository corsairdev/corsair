import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { MathpixContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	output: O,
	description: string,
	route: (args: z.output<I>) => Request,
	riskLevel: 'read' | 'write' | 'destructive',
) {
	const endpoint: CorsairEndpoint<
		MathpixContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Mathpix input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'request'),
			);
		// A lost acceptance reply can also lead to duplicate charges on a metered POST.
		const req = route(parsed.data);
		const changing = riskLevel !== 'read' || req.method === 'POST';
		const value = await request(ctx, req, changing);
		const result = output.safeParse(value);
		if (!result.success)
			throw new Error(
				'Invalid Mathpix response.' +
					(changing ? ' Check the outcome before retrying.' : ''),
			);
		return result.data;
	};
	return { input, output, description, riskLevel, endpoint };
}
const text = z.string().min(1),
	flag = z.boolean().optional(),
	empty = z.strictObject({});
const segment = text.refine(
	(v) => v !== '.' && v !== '..' && !/[\\/\p{Cc}]/u.test(v),
);
const part = encodeURIComponent;
const customId = z
	.string()
	.regex(/^[a-zA-Z0-9_.:-]{1,256}$/)
	.refine((v) => v !== '.' && v !== '..');
const https = z.url({ protocol: /^https$/ }).refine((s) => {
	if (!URL.canParse(s)) return false;
	const u = new URL(s);
	return !u.username && !u.password && !s.includes('\\');
});
const source = z.union([
	https,
	z.string().regex(/^(s3|gs):\/\/[a-zA-Z0-9._-]+\/.+/),
]);
const metadata = z.strictObject({ improve_mathpix: flag }).optional();
const pair = z.tuple([z.string(), z.string()]);
const common = {
	metadata,
	rm_spaces: flag,
	rm_fonts: flag,
	idiomatic_eqn_arrays: flag,
	include_equation_tags: flag,
	include_chemistry: flag,
	include_smiles: flag,
	disable_itemize: flag,
	disable_lstlisting: flag,
	fullwidth_punctuation: z.boolean().nullish(),
	numbers_default_to_math: flag,
	math_inline_delimiters: pair.optional(),
	math_display_delimiters: pair.optional(),
	alphabets_allowed: z.record(text, z.boolean()).optional(),
	include_page_info: z.union([z.boolean(), text.array()]).optional(),
};
const imageOptions = {
	...common,
	formats: z.array(z.enum(['text', 'latex_styled', 'html', 'data'])).optional(),
	tags: text.array().optional(),
	include_detected_alphabets: flag,
	enable_blue_hsv_filter: flag,
	enable_document_layout: flag,
	include_line_data: flag,
	include_lines_json: flag,
	include_word_data: flag,
	include_inchi: flag,
	idiomatic_braces: flag,
	math_fonts_default_to_math: flag,
	auto_rotate_confidence_threshold: z.number().optional(),
	confidence_threshold: z.number().optional(),
	confidence_rate_threshold: z.number().optional(),
	region: z
		.strictObject({
			top_left_x: z.int(),
			top_left_y: z.int(),
			width: z.int().positive(),
			height: z.int().positive(),
		})
		.optional(),
	data_options: z
		.strictObject({
			include_svg: flag,
			include_table_html: flag,
			include_latex: flag,
			include_tsv: flag,
			include_asciimath: flag,
			include_mathml: flag,
			include_sub_math: flag,
		})
		.optional(),
};
const coordinates = z.array(z.number().array().min(1)).min(1);
const strokes = z
	.strictObject({ x: coordinates, y: coordinates })
	.refine(
		(a) =>
			a.x.length === a.y.length &&
			a.x.every((row, i) => row.length === a.y[i]?.length),
		{ path: ['y'] },
	);
const recognition = z.object({
	request_id: z.string().nullish(),
	confidence: z.number().nullish(),
	file: FileOutputSchema,
});
const pageFile = z.object({
	count: z.int(),
	next_page_token: text.nullish(),
	file: FileOutputSchema,
});
const dates = { from_date: text.optional(), to_date: text.optional() };
const page = {
	...dates,
	page: z.int().min(1).max(10000).optional(),
	per_page: z.int().positive().optional(),
	app_id: text.optional(),
};
const formats = z.enum([
	'docx',
	'html',
	'html.zip',
	'jpg',
	'latex',
	'latex.pdf',
	'md',
	'md.zip',
	'mmd.zip',
	'pdf',
	'png',
	'pptx',
	'tex.zip',
	'xlsx',
]);
const docFormats = z.enum([...formats.options, 'mmd.overlay.pdf']);
const download = z.enum([...formats.options, 'mmd']);
const docDownload = z.enum([
	...docFormats.options,
	'mmd',
	'lines.json',
	'lines.mmd.json',
]);
const fileDownload = docDownload.exclude(['jpg', 'latex', 'png']);
// Each export format defines its own open set of conversion settings.
const conversion_options = z
	.partialRecord(docFormats, z.record(text, z.json()))
	.optional();
const ocr = {
	...common,
	conversion_formats: z.partialRecord(docFormats, z.boolean()).optional(),
	conversion_options,
	include_chemistry_as_image: flag,
	include_page_breaks: flag,
	include_hyperlinks: flag,
	include_footnotes: flag,
	auto_number_sections: flag,
	remove_section_numbering: flag,
	preserve_section_numbering: flag,
};
const documentOptions = {
	...ocr,
	page_ranges: text.optional(),
	streaming: flag,
};
const callback = {
	callback_url: https,
	callback_events: z
		.array(z.enum(['file.completed', 'file.error', 'job.completed']))
		.optional(),
};
const fileFields = {
	source_uri: source,
	custom_id: customId.optional(),
	filename: text.optional(),
	page_ranges: text.optional(),
};
const destination = {
	destination_uri: source,
	destination_basename: text.optional(),
	s3_region: text.optional(),
};

const fileOptions = { ...ocr, job_id: segment.optional() };
const uriFields = {
	...fileFields,
	...fileOptions,
	idempotencyKey: customId.optional(),
};
const batchOptions = {
	...imageOptions,
	ocr_behavior: z.enum(['text', 'latex']).optional(),
	formats: z
		.array(
			z.enum([
				'text',
				'data',
				'html',
				'latex_styled',
				'latex_simplified',
				'text_display',
				'latex_normal',
				'latex_list',
				'mathml',
				'asciimath',
				'wolfram',
			]),
		)
		.optional(),
};
function needsLatex(formats?: string[]) {
	return formats?.some(
		(f) => !['text', 'html', 'data', 'latex_styled'].includes(f),
	);
}
const batchFields = {
	...fileOptions,
	files: z.strictObject(fileFields).array().min(1).max(200000),
};
const jobDelivery = {
	...fileOptions,
	...z.strictObject(callback).partial().shape,
	image_output_mode: z.literal('local').optional(),
	files: z
		.strictObject({
			...fileFields,
			...z.strictObject(destination).partial().shape,
		})
		.array()
		.min(1)
		.max(200000),
};
const checkJob = (a: { job_id?: string; files: { custom_id?: string }[] }) =>
	a.job_id !== undefined || !a.files.some((f) => f.custom_id);
const checkFile = (a: {
	custom_id?: string;
	job_id?: string;
	idempotencyKey?: string;
}) => (!a.custom_id || !!a.job_id) && (!a.job_id || !a.idempotencyKey);
const formatStatus = z.record(
	text,
	z.looseObject({ status: text, error_info: z.object({ id: text }).nullish() }),
);
const conversion = z.looseObject({
	status: text,
	conversion_status: formatStatus.nullish(),
});
const documentStatus = conversion.extend({
	pdf_id: text.nullish(),
	num_pages: z.number().nullish(),
	num_pages_completed: z.number().nullish(),
	percent_done: z.number().nullish(),
	deleted_at: text.nullish(),
});
const fileStatus = z.looseObject({
	file_id: text,
	status: text,
	filename: text.nullish(),
	custom_id: text.nullish(),
	formats: z.record(text, text).nullish(),
	num_pages: z.number().nullish(),
	num_pages_completed: z.number().nullish(),
	percent_done: z.number().nullish(),
	destination_uri: text.nullish(),
	destination_basename: text.nullish(),
	error: text.nullish(),
});
const jobStatus = z.looseObject({
	job_id: text,
	status: text,
	file_count: z.number().nullish(),
	files_completed: z.number().nullish(),
	files_errored: z.number().nullish(),
	num_pages_sent: z.number().nullish(),
	num_pages_completed: z.number().nullish(),
	finalized_at: text.nullish(),
});
const pageArgs = {
	paging_state: text.optional(),
	limit: z.int().min(1).max(1000).optional(),
};
const output = z.union([
	FileOutputSchema,
	z.object({
		status: z.literal('pending'),
		retryAfterMs: z.number().optional(),
	}),
]);
const storage = {
	name: text.optional(),
	bucket: text,
	region: text.optional(),
	endpoint: https.optional(),
};
const registration = z.discriminatedUnion('provider', [
	z.strictObject({
		...storage,
		provider: z.literal('aws'),
		auth_method: z.literal('iam_role'),
		provider_specific_details: z.strictObject({
			iam_role_arn: text,
			aws_external_id: text,
		}),
	}),
	z.strictObject({
		...storage,
		provider: z.literal('azure'),
		auth_method: z.literal('azure_ad'),
		provider_specific_details: z.strictObject({
			azure_tenant_id: text,
			storage_account: text,
		}),
	}),
	z.strictObject({
		...storage,
		provider: z.literal('gcp'),
		auth_method: z.literal('service_account'),
		provider_specific_details: z.strictObject({
			gcp_project_id: text,
			target_sa_email: text,
		}),
	}),
]);

const operations = {
	'images.recognize': operation(
		z.strictObject({ file: FileInputSchema, ...imageOptions }),
		recognition,
		'Recognize printed or handwritten text, equations and tables. Returns a JSON file. Metered at $0.002 per image at the first tier, or the $0.005 page rate above 12 rows. Mathpix may keep the input to improve its service. Set metadata.improve_mathpix to false to opt out.',
		({ file, ...body }) => ({
			method: 'POST',
			path: 'v3/text',
			upload: file,
			body,
			archive: 'recognition',
		}),
		'read',
	),
	'images.recognizeUrl': operation(
		z.strictObject({ src: https, ...imageOptions }),
		recognition,
		'Have Mathpix fetch an HTTPS image. Recognize printed or handwritten text, equations and tables. Returns a JSON file. Metered at $0.002 per image at the first tier, or the $0.005 page rate above 12 rows. Mathpix may keep the input to improve its service. Set metadata.improve_mathpix to false to opt out.',
		(body) => ({
			method: 'POST',
			path: 'v3/text',
			body,
			archive: 'recognition',
		}),
		'read',
	),
	'images.queue': operation(
		z.strictObject({
			src: https,
			...imageOptions,
			tags: text.array().min(1),
			metadata: z
				.strictObject({ improve_mathpix: z.literal(true).optional() })
				.optional(),
		}),
		z.object({ request_id: text }),
		'Queue non-interactive OCR for $0.002 per image at the first tier ($0.005 above 12 rows). Find the result by tag with results.images. Mathpix may keep the image to improve its service, and a queued image can\u2019t opt out. Use images.recognize for private images.',
		(a) => ({ method: 'POST', path: 'v3/text', body: { ...a, async: true } }),
		'read',
	),
	'strokes.recognize': operation(
		z.strictObject({ strokes, ...imageOptions }),
		recognition,
		'Recognize digital ink from matching x and y coordinate arrays, one array per stroke. Returns a JSON file. First tier costs $0.002 per request. Mathpix may keep the input to improve its service. Set metadata.improve_mathpix to false to opt out.',
		({ strokes, ...options }) => ({
			method: 'POST',
			path: 'v3/strokes',
			body: { strokes: { strokes }, ...options },
			archive: 'recognition',
		}),
		'read',
	),
	'batches.submit': operation(
		z.strictObject({
			...batchOptions,
			urls: z
				.record(
					text,
					z.union([https, z.strictObject({ url: https, ...batchOptions })]),
				)
				.refine((v) => Object.keys(v).length > 0),
		}),
		z.object({ batch_id: z.union([z.int(), text]) }),
		'Start a legacy OCR batch of as many images as fit in 5 MB of JSON. Mathpix bills each image separately from $0.002 ($0.005 above 12 text rows). Poll batches.get. Prefer images.queue for new integrations.',
		(a) => ({
			method: 'POST',
			path: 'v3/batch',
			body: {
				...a,
				ocr_behavior:
					a.ocr_behavior ??
					(needsLatex(a.formats) ||
					Object.values(a.urls).some(
						(image) =>
							typeof image !== 'string' &&
							(image.ocr_behavior === 'latex' || needsLatex(image.formats)),
					)
						? 'latex'
						: 'text'),
			},
		}),
		'destructive',
	),
	'batches.get': operation(
		z.strictObject({ batch_id: z.union([z.int().nonnegative(), segment]) }),
		z.object({
			complete: z.boolean(),
			processed: z.int(),
			total: z.int(),
			file: FileOutputSchema,
		}),
		'Get a JSON file with partial or complete recognition results. Wait about one second per five images between polls.',
		(a) => ({ path: 'v3/batch/' + part(a.batch_id), archive: 'batch' }),
		'read',
	),
	'documents.submit': operation(
		z.strictObject({ file: FileInputSchema, ...documentOptions }),
		z.object({ pdf_id: text }),
		'Submit PDF, Word, PowerPoint or ebook OCR. First tier costs $0.005 per page. Poll documents.get, then documents.download.',
		({ file, ...body }) => ({
			method: 'POST',
			path: 'v3/pdf',
			upload: file,
			body,
		}),
		'read',
	),
	'documents.submitUrl': operation(
		z.strictObject({ url: https, ...documentOptions }),
		z.object({ pdf_id: text }),
		'Submit PDF, Word, PowerPoint or ebook OCR. First tier costs $0.005 per page. Poll documents.get, then documents.download.',
		(body) => ({ method: 'POST', path: 'v3/pdf', body }),
		'read',
	),
	'documents.submitWithCallback': operation(
		z.union([
			z.strictObject({
				file: FileInputSchema,
				...documentOptions,
				...callback,
			}),
			z.strictObject({ url: https, ...documentOptions, ...callback }),
		]),
		z.object({ pdf_id: text }),
		'Submit PDF, Word, PowerPoint or ebook OCR. First tier costs $0.005 per page. Poll documents.get, then documents.download. Sends document status to the specified callback.',
		(args) => {
			if ('url' in args) return { method: 'POST', path: 'v3/pdf', body: args };
			const { file, ...body } = args;
			return { method: 'POST', path: 'v3/pdf', upload: file, body };
		},
		'destructive',
	),
	'documents.stream': operation(
		z.strictObject({ pdf_id: segment }),
		FileOutputSchema,
		'Save the page event stream as a file for a document submitted with streaming enabled. Pages may arrive out of order.',
		(a) => ({ path: 'v3/pdf/' + part(a.pdf_id) + '/stream', download: 'sse' }),
		'read',
	),
	'conversions.submit': operation(
		z.strictObject({
			mmd: z.union([text, FileInputSchema]),
			formats: z
				.partialRecord(formats, z.boolean())
				.refine((v) => Object.values(v).some(Boolean)),
			conversion_options,
			metadata,
		}),
		z.object({ conversion_id: text }),
		'Convert Mathpix Markdown text or a file object to requested formats on your API plan. Poll conversions.get for each format before downloading.',
		({ mmd, ...opts }) => ({
			method: 'POST',
			path: 'v3/converter',
			...(typeof mmd === 'string'
				? { body: { ...opts, mmd } }
				: { body: opts, markdown: mmd }),
		}),
		'read',
	),
	'files.upload': operation(
		z.strictObject({
			file: FileInputSchema,
			...ocr,
			page_ranges: text.optional(),
		}),
		z.object({ file_id: text }),
		'Upload a document for asynchronous processing. First Files API tier costs $0.0015 per page. Poll files.get before files.download.',
		({ file, ...body }) => ({
			method: 'POST',
			path: 'files/v1',
			upload: file,
			body,
		}),
		'read',
	),
	'files.submitUri': operation(
		// Joining a job adds paid work to it, so that goes through jobs.submit.
		z
			.strictObject(uriFields)
			.omit({ job_id: true, custom_id: true }),
		z.object({ file_id: text }),
		'Submit one public HTTPS or connected bucket URI. To add files to a job, use jobs.submit. Pass idempotencyKey to avoid a repeated charge. First Files API tier costs $0.0015 per page. Poll files.get before files.download.',
		({ idempotencyKey, ...body }) => ({
			method: 'POST',
			path: 'files/v1/uri',
			body,
			idempotency: idempotencyKey,
		}),
		'read',
	),
	'files.deliver': operation(
		z
			.strictObject({
				...destination,
				image_output_mode: z.literal('local').optional(),
				...uriFields,
			})
			.refine(checkFile, { path: ['job_id'] }),
		z.object({ file_id: text }),
		'Write OCR outputs to connected storage. Existing objects with matching names may be replaced. First Files API tier costs $0.0015 per page. Poll files.get before files.download.',
		({ idempotencyKey, ...body }) => ({
			method: 'POST',
			path: 'files/v1/uri',
			body,
			idempotency: idempotencyKey,
		}),
		'destructive',
	),
	'files.submitWithCallback': operation(
		z.union([
			z
				.strictObject({ ...callback, ...uriFields })
				.refine(checkFile, { path: ['job_id'] }),
			z.strictObject({
				file: FileInputSchema,
				...ocr,
				page_ranges: text.optional(),
				...callback,
			}),
		]),
		z.object({ file_id: text }),
		'Send document status to the specified callback. First Files API tier costs $0.0015 per page. Poll files.get before files.download.',
		(args) => {
			if ('file' in args) {
				const { file, ...body } = args;
				return { method: 'POST', path: 'files/v1', upload: file, body };
			}
			const { idempotencyKey, ...body } = args;
			return {
				method: 'POST',
				path: 'files/v1/uri',
				body,
				idempotency: idempotencyKey,
			};
		},
		'destructive',
	),
	'documents.get': operation(
		z.strictObject({ pdf_id: segment }),
		documentStatus,
		'Check processing status. Wait for the requested format to complete independently of the overall status.',
		(a) => ({ path: 'v3/pdf/' + part(a.pdf_id), status: true }),
		'read',
	),
	'documents.download': operation(
		z.strictObject({ pdf_id: segment, format: docDownload }),
		output,
		'Download a result as a file. If pending, check documents.get before retrying. Request LaTeX with assets as tex.zip. Use lines.json in place of deprecated lines.mmd.json.',
		(a) => ({
			path: 'v3/pdf/' + part(a.pdf_id) + '.' + a.format,
			download: a.format,
		}),
		'read',
	),
	'documents.delete': operation(
		z.strictObject({ pdf_id: segment }),
		documentStatus,
		'Permanently delete the uploaded document and all OCR and conversion results.',
		(a) => ({
			path: 'v3/pdf/' + part(a.pdf_id),
			method: 'DELETE',
			status: true,
		}),
		'destructive',
	),
	'conversions.get': operation(
		z.strictObject({ conversion_id: segment }),
		conversion,
		'Check processing status. Wait for the requested format to complete independently of the overall status. Also accepts a pdf_id as conversion_id.',
		(a) => ({ path: 'v3/converter/' + part(a.conversion_id), status: true }),
		'read',
	),
	'conversions.download': operation(
		z.strictObject({ conversion_id: segment, format: download }),
		output,
		'Download a result as a file. If pending, check conversions.get before retrying. Request LaTeX with assets as tex.zip.',
		(a) => ({
			path: 'v3/converter/' + part(a.conversion_id) + '.' + a.format,
			download: a.format,
		}),
		'read',
	),
	'conversions.delete': operation(
		z.strictObject({ conversion_id: segment }),
		conversion,
		'Permanently delete stored input and converted results from Mathpix. Save needed files first.',
		(a) => ({
			path: 'v3/converter/' + part(a.conversion_id),
			method: 'DELETE',
			status: true,
		}),
		'destructive',
	),
	'files.get': operation(
		z.strictObject({ file_id: segment }),
		fileStatus,
		'Check processing status. Wait for the requested format to complete independently of the overall status.',
		(a) => ({ path: 'files/v1/' + part(a.file_id), status: true }),
		'read',
	),
	'files.download': operation(
		z.strictObject({ file_id: segment, format: fileDownload }),
		output,
		'Download a result as a file. If pending, check files.get before retrying. Request LaTeX with assets as tex.zip. Use lines.json in place of deprecated lines.mmd.json.',
		(a) => ({
			path: 'files/v1/' + part(a.file_id) + '.' + a.format,
			download: a.format,
		}),
		'read',
	),
	'files.delete': operation(
		z.strictObject({ file_id: segment }),
		z.object({ file_id: text, status: text }),
		'Permanently delete stored input and converted results from Mathpix. Save needed files first.',
		(a) => ({
			path: 'files/v1/' + part(a.file_id),
			method: 'DELETE',
			status: true,
		}),
		'destructive',
	),
	'jobs.submit': operation(
		z.strictObject(batchFields).refine(checkJob, { path: ['job_id'] }),
		z.object({ job_id: text, file_count: z.int().nullish() }),
		'Start OCR on up to 200,000 documents. Mathpix bills each document by page at $0.0015 per page in the first tier. An existing job_id appends files to that job. Use per-file custom_id for deduplication. Check jobs.get and jobs.listFiles.',
		(body) => ({ method: 'POST', path: 'files/v1/jobs', body }),
		'destructive',
	),
	'jobs.deliver': operation(
		z
			.strictObject(jobDelivery)
			.refine((a) => !!a.callback_url || !a.callback_events, {
				path: ['callback_url'],
			})
			.refine(checkJob, { path: ['job_id'] }),
		z.object({ job_id: text, file_count: z.int().nullish() }),
		'Start OCR on up to 200,000 documents. Mathpix bills each document by page at $0.0015 per page in the first tier. An existing job_id appends files to that job. Use per-file custom_id for deduplication. Check jobs.get and jobs.listFiles. Destination files may be overwritten. An optional callback receives status after jobs.finalize.',
		(body) => ({ method: 'POST', path: 'files/v1/jobs', body }),
		'destructive',
	),
	'jobs.list': operation(
		z.strictObject({
			...pageArgs,
			start: z.iso.date().optional(),
			end: z.iso.date().optional(),
		}),
		pageFile,
		'List processing jobs in a JSON file. Pass next_page_token as paging_state.',
		(query) => ({ path: 'files/v1/jobs', query, archive: 'jobs' }),
		'read',
	),
	'jobs.get': operation(
		z.strictObject({ job_id: segment }),
		jobStatus,
		'Check batch counts and failed files. A completed job can include failures.',
		(a) => ({ path: 'files/v1/jobs/' + part(a.job_id) }),
		'read',
	),
	'jobs.finalize': operation(
		z.strictObject({ job_id: segment }),
		z.looseObject({ job_id: text, finalized_at: text.nullish() }),
		'Permanently close the job to submissions and allow its completion notification. Poll jobs.get while outstanding files finish.',
		(a) => ({
			method: 'POST',
			path: 'files/v1/jobs/' + part(a.job_id) + '/finalize',
		}),
		'destructive',
	),
	'jobs.listFiles': operation(
		z.strictObject({
			job_id: segment,
			...pageArgs,
			status: z.enum(['pending', 'completed', 'error']).optional(),
		}),
		pageFile,
		'List file IDs and processing states as a JSON file. Return next_page_token as paging_state.',
		({ job_id, ...query }) => ({
			path: 'files/v1/jobs/' + part(job_id) + '/files',
			query,
			archive: 'files',
		}),
		'read',
	),
	'jobs.getFile': operation(
		z.strictObject({ job_id: segment, custom_id: customId }),
		fileStatus,
		'Look up the file_id and processing state by your own job and file identifiers.',
		(a) => ({
			path: 'files/v1/jobs/' + part(a.job_id) + '/files/' + part(a.custom_id),
			status: true,
		}),
		'read',
	),
	'usage.get': operation(
		z.strictObject({
			...dates,
			group_by: z.enum(['usage_type', 'request_args_hash', 'app_id']),
			timespan: text,
		}),
		pageFile,
		'Download usage counts grouped by type, request hash or application as JSON. Use month for monthly totals.',
		(query) => ({ path: 'v3/ocr-usage', query, archive: 'usage' }),
		'read',
	),
	'results.images': operation(
		z.strictObject({
			...page,
			tags: text.array().optional(),
			text: text.optional(),
			text_display: text.optional(),
			latex_styled: text.optional(),
			is_printed: flag,
			is_handwritten: flag,
			contains_table: flag,
			contains_chemistry: flag,
			contains_diagram: flag,
			contains_triangle: flag,
			contains_algorithm: flag,
		}),
		pageFile,
		'Download a page of OCR history as JSON. Records with improve_mathpix disabled are absent. Increment page until count is below per_page.',
		(query) => ({ path: 'v3/ocr-results', query, archive: 'history' }),
		'read',
	),
	'results.documents': operation(
		z.strictObject(page),
		pageFile,
		'Download a page of PDF IDs, timestamps and statuses as JSON. Increment page until count is below per_page.',
		(query) => ({ path: 'v3/pdf-results', query, archive: 'pdfs' }),
		'read',
	),
	'tokens.create': operation(
		z
			.strictObject({
				expires: z.int().min(30).max(43200).optional(),
				include_strokes_session_id: flag,
			})
			.refine(
				(a) => !a.include_strokes_session_id || !a.expires || a.expires <= 300,
				{ path: ['expires'] },
			),
		z.object({
			app_token: text,
			app_token_expires_at: z.number().nullish(),
			strokes_session_id: text.nullish(),
		}),
		'Issue a temporary client credential for billable image or stroke requests. Creation is free. The token is returned only here. With a stroke session, expiry cannot exceed 300 seconds.',
		(body) => ({ method: 'POST', path: 'v3/app-tokens', body }),
		'destructive',
	),
	'storage.identities': operation(
		empty,
		z.object({
			aws: z.object({ trust_account_id: text, external_id: text }),
			azure: z.object({ app_id: text, tenant_id: text }),
			gcp: z.object({ service_account_email: text, external_id: text }),
		}),
		'Get Mathpix storage identities and the non-secret external ID used to grant access.',
		() => ({ path: 'files/v1/onboarding/identities' }),
		'read',
	),
	'storage.register': operation(
		registration,
		z.object({ data_source_id: text }),
		'Register a bucket using an AWS role, Azure AD or Google service account. Enables access to the granted storage for your group.',
		(body) => ({ method: 'POST', path: 'files/v1/data-sources', body }),
		'destructive',
	),
	'storage.list': operation(
		empty,
		z.object({
			data_sources: z
				.object({
					data_source_id: text,
					name: text.nullish(),
					provider: text,
					bucket: text,
					region: text.nullish(),
					auth_method: text,
					created_at: text.nullish(),
				})
				.array(),
		}),
		'List bucket registrations and IDs for the account group.',
		() => ({ path: 'files/v1/data-sources' }),
		'read',
	),
	'storage.test': operation(
		z.strictObject({ data_source_id: segment }),
		z.object({
			result: text,
			message: z.string().nullish(),
			checks: z.object({ read: z.boolean(), write: z.boolean().optional() }),
		}),
		'Probe read and write access in the registered bucket. The write check can create a temporary object.',
		(a) => ({
			path: 'files/v1/data-sources/' + part(a.data_source_id) + '/test',
			method: 'POST',
		}),
		'write',
	),
	'storage.delete': operation(
		z.strictObject({ data_source_id: segment }),
		z.object({ data_source_id: text, status: text }),
		'Remove storage access for the group. Pending submissions that depend on this bucket can fail.',
		(a) => ({
			path: 'files/v1/data-sources/' + part(a.data_source_id),
			method: 'DELETE',
		}),
		'destructive',
	),
	'notifications.configure': operation(
		empty,
		z.object({
			saved: z.boolean(),
			previous_secret_expires_at: text.nullish(),
		}),
		'Fetch or initialize the signing key and save it to the selected stored account without exposing it. Supply the self-hosted SDK callback_url on each submission. Corsair Cloud cannot receive these events yet.',
		() => ({ path: 'files/v1/webhook-config', saveSecret: true }),
		'write',
	),
	'notifications.rotate': operation(
		z.strictObject({ force: flag }),
		z.object({
			saved: z.boolean(),
			previous_secret_expires_at: text.nullish(),
		}),
		'Replace the application signing key for every consumer and save it locally. Other receivers need the new key within 24 hours. Force ends the grace period.',
		(body) => ({
			path: 'files/v1/webhook-config/secret',
			saveSecret: true,
			method: 'POST',
			body,
		}),
		'destructive',
	),
	'notifications.test': operation(
		z.strictObject({ callback_url: https }),
		z.object({
			status: text,
			response_code: z.number().nullish(),
			detail: z.string().nullish(),
		}),
		'Send a signed test file.completed notification with a zero file ID to the HTTPS receiver.',
		(body) => ({ method: 'POST', path: 'files/v1/webhook-config/test', body }),
		'destructive',
	),
};
export const mathpixEndpoints = {
	images: {
		recognize: operations['images.recognize'].endpoint,
		recognizeUrl: operations['images.recognizeUrl'].endpoint,
		queue: operations['images.queue'].endpoint,
	},
	strokes: { recognize: operations['strokes.recognize'].endpoint },
	batches: {
		submit: operations['batches.submit'].endpoint,
		get: operations['batches.get'].endpoint,
	},
	documents: {
		submit: operations['documents.submit'].endpoint,
		submitUrl: operations['documents.submitUrl'].endpoint,
		submitWithCallback: operations['documents.submitWithCallback'].endpoint,
		stream: operations['documents.stream'].endpoint,
		get: operations['documents.get'].endpoint,
		download: operations['documents.download'].endpoint,
		delete: operations['documents.delete'].endpoint,
	},
	conversions: {
		submit: operations['conversions.submit'].endpoint,
		get: operations['conversions.get'].endpoint,
		download: operations['conversions.download'].endpoint,
		delete: operations['conversions.delete'].endpoint,
	},
	files: {
		upload: operations['files.upload'].endpoint,
		submitUri: operations['files.submitUri'].endpoint,
		deliver: operations['files.deliver'].endpoint,
		submitWithCallback: operations['files.submitWithCallback'].endpoint,
		get: operations['files.get'].endpoint,
		download: operations['files.download'].endpoint,
		delete: operations['files.delete'].endpoint,
	},
	jobs: {
		submit: operations['jobs.submit'].endpoint,
		deliver: operations['jobs.deliver'].endpoint,
		list: operations['jobs.list'].endpoint,
		get: operations['jobs.get'].endpoint,
		finalize: operations['jobs.finalize'].endpoint,
		listFiles: operations['jobs.listFiles'].endpoint,
		getFile: operations['jobs.getFile'].endpoint,
	},
	usage: { get: operations['usage.get'].endpoint },
	results: {
		images: operations['results.images'].endpoint,
		documents: operations['results.documents'].endpoint,
	},
	tokens: { create: operations['tokens.create'].endpoint },
	storage: {
		identities: operations['storage.identities'].endpoint,
		register: operations['storage.register'].endpoint,
		list: operations['storage.list'].endpoint,
		test: operations['storage.test'].endpoint,
		delete: operations['storage.delete'].endpoint,
	},
	notifications: {
		configure: operations['notifications.configure'].endpoint,
		rotate: operations['notifications.rotate'].endpoint,
		test: operations['notifications.test'].endpoint,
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
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const mathpixEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const mathpixEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const mathpixEndpointInputSchemas = project('input');
export const mathpixEndpointOutputSchemas = project('output');
