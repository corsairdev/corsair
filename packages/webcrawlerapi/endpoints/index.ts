import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { responseBytes, scrubOutput, send } from '../client';
import type { WebCrawlerAPIContext } from '../index';

const acknowledgement = z.object({
	ok: z.literal(true),
	status: z.number(),
	responseVerified: z.literal(false).optional(),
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
					typeof part === 'number' || /^[a-z_]{1,32}$/.test(String(part)),
			);
			return `${path.join('.') || 'input'}: ${issue.code === 'unrecognized_keys' ? 'contains unknown fields' : issue.message}`;
		})
		.join(', ');
}

async function decode(
	response: Response,
	markdown?: boolean,
): Promise<unknown> {
	const bytes = await responseBytes(response);
	if (!bytes.byteLength) return undefined;
	const text = Buffer.from(bytes).toString('utf8');
	if (
		markdown &&
		/^text\/(?:markdown|plain)(?:;|$)/i.test(
			response.headers.get('Content-Type') ?? '',
		)
	)
		return text;
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: Risk,
	description: string,
	input: Input,
	documented: Output,
	wire: (input: z.output<Input>) => Request,
) {
	const output = z.union([documented, acknowledgement]);
	const endpoint: CorsairEndpoint<
		WebCrawlerAPIContext,
		z.input<Input>,
		z.output<Output> | z.output<typeof acknowledgement>
	> = async (ctx, raw) => {
		const valid = input.safeParse(raw ?? {});
		if (!valid.success)
			throw new Error(
				`Invalid WebCrawlerAPI input for ${id}. ${issueSummary(valid.error)}`,
			);
		const request = wire(valid.data);
		const response = await send({ key: ctx.key }, request);
		const secrets = [ctx.key];
		let data: unknown;
		let readable = true;
		try {
			const decoded = await decode(response, request.markdown);
			data = scrubOutput(decoded, secrets);
		} catch (error) {
			if (riskLevel === 'read') {
				const reason =
					error instanceof Error &&
					error.message === 'WebCrawlerAPI response exceeds the 25 MiB limit'
						? error.message
						: 'The WebCrawlerAPI response could not be decoded';
				throw new Error(reason);
			}
			readable = false;
		}
		const parsed = documented.safeParse(data);
		const accepted = { ok: true as const, status: response.status };
		let result: z.output<Output> | z.output<typeof acknowledgement>;
		if (parsed.success) {
			result = parsed.data;
		} else if (data === undefined && readable) {
			result = accepted;
		} else if (riskLevel !== 'read') {
			result = {
				...accepted,
				responseVerified: false,
				...(data === undefined
					? {}
					: { response: scrubOutput(data, secrets, true) }),
			};
		} else {
			throw new Error(
				`WebCrawlerAPI ${id} response did not match its documented schema. ${issueSummary(parsed.error)}`,
			);
		}

		return result;
	};
	return { endpoint, input, output, riskLevel, description };
}

const url = z.url({ protocol: /^https?$/ }).refine((value) => {
	const parsed = new URL(value);
	return !parsed.username && !parsed.password;
}, 'Use a page URL without embedded credentials');
const jobId = z.string().regex(/^[A-Za-z0-9_-]{1,128}$/);
const idInput = z.strictObject({ id: jobId });
const idResult = z.looseObject({ id: jobId });
const formats = z
	.array(z.enum(['markdown', 'text', 'html', 'links', 'cleaned']))
	.min(1)
	.optional();
const age = z.int().min(0).optional();
const extraction = {
	output_formats: formats,
	main_content_only: z.boolean().optional(),
	clean_selectors: z.string().optional(),
	max_age: age,
};
const scrapeInput = z.strictObject({ url, ...extraction });
const scrapeResult = z.looseObject({
	success: z.boolean().optional(),
	status: z.string(),
	markdown: z.string().optional(),
	page_status_code: z.number().optional(),
	page_title: z.string().optional(),
	raw_content: z.string().optional(),
	text_content: z.string().optional(),
	cleaned_content: z.string().optional(),
	links: z.array(z.string()).optional(),
	recommended_pull_delay_ms: z.number().optional(),
});
const scrapeError = z.looseObject({
	success: z.literal(false),
	error_code: z.string(),
	error_message: z.string(),
	status: z.string().optional(),
});
const job = z.looseObject({
	id: jobId,
	url: z.string(),
	status: z.string(),
	finished_at: z.string().nullish(),
	output_formats: z.array(z.string()).optional(),
	recommended_pull_delay_ms: z.number().optional(),
	job_items: z
		.array(
			z.looseObject({
				id: jobId,
				original_url: z.string(),
				status: z.string(),
				page_status_code: z.number().optional(),
				title: z.string().optional(),
			}),
		)
		.nullish(),
});
const batchItem = z.looseObject({
	url: z.string(),
	status: z.string(),
	page_status_code: z.number().optional(),
	title: z.string().optional(),
});
const invalid = z.looseObject({
	url: z.string(),
	error_code: z.string(),
	error_message: z.string(),
});
const batch = z.looseObject({
	id: jobId,
	status: z.string(),
	total: z.number(),
	completed: z.number(),
	failed: z.number(),
	canceled: z.number(),
	data: z.array(batchItem),
	next: z.string().nullish(),
});
const batchPath = ({ id }: z.output<typeof idInput>) =>
	`/v2/batch/scrape/${id}`;
const crawlPath = ({ id }: z.output<typeof idInput>) => `/v1/job/${id}`;

const operations = {
	'organization.getBalance': operation(
		'organization.getBalance',
		'read',
		'Read the balance for the API key\u2019s organization in US dollars.',
		z.strictObject({}),
		z.looseObject({ org_id: z.string(), total_balance: z.number() }),
		() => ({ method: 'GET', path: '/organization/balance' }),
	),
	'pages.getCleanMarkdown': operation(
		'pages.getCleanMarkdown',
		'destructive',
		'Get LLM-cleaned Markdown for one webpage. This is a paid request.',
		z.strictObject({ url }),
		z.union([
			z.looseObject({ success: z.literal(true), markdown: z.string() }),
			scrapeError,
		]),
		(input) => ({
			method: 'POST',
			path: '/markdown',
			body: input,
			timeoutMs: 120_000,
		}),
	),
	'pages.scrape': operation(
		'pages.scrape',
		'destructive',
		'Scrape one page and wait for the selected output formats. This is a paid request.',
		scrapeInput,
		z.union([scrapeResult, scrapeError]),
		(input) => ({
			method: 'POST',
			path: '/v2/scrape',
			body: { ...input, respect_robots_txt: true },
			timeoutMs: 120_000,
		}),
	),
	'pages.start': operation(
		'pages.start',
		'destructive',
		'Start a paid asynchronous one-page scrape.',
		scrapeInput,
		idResult,
		(input) => ({
			method: 'POST',
			path: '/v2/scrape',
			query: { async: true },
			body: { ...input, respect_robots_txt: true },
		}),
	),
	'pages.get': operation(
		'pages.get',
		'read',
		'Poll an asynchronous single-page scrape for its status and available content.',
		idInput,
		z.union([scrapeResult, scrapeError]),
		(input) => ({
			method: 'GET',
			path: `/v2/scrape/${input.id}`,
			errorPath: '/v2/scrape/:id',
		}),
	),
	'jobs.start': operation(
		'jobs.start',
		'destructive',
		'Create a paid crawl with a crawl depth and page limit. The crawler respects robots.txt.',
		z.strictObject({
			url,
			output_formats: formats,
			items_limit: z.int().min(1).optional(),
			max_depth: z.int().min(0).optional(),
			main_content_only: z.boolean().optional(),
			whitelist_regexp: z.string().optional(),
			blacklist_regexp: z.string().optional(),
			max_age: age,
		}),
		idResult,
		(input) => ({
			method: 'POST',
			path: '/v1/crawl',
			body: { ...input, respect_robots_txt: true },
		}),
	),
	'jobs.get': operation(
		'jobs.get',
		'read',
		'Get a crawl job\u2019s state and page results.',
		idInput,
		job,
		(input) => ({
			method: 'GET',
			path: crawlPath(input),
			errorPath: '/v1/job/:id',
		}),
	),
	'jobs.listUrls': operation(
		'jobs.listUrls',
		'read',
		'Read URLs and path clusters from a completed crawl.',
		idInput,
		z.looseObject({
			clusters: z.array(z.looseObject({ path: z.string(), size: z.number() })),
			urls: z.array(z.string()),
		}),
		(input) => ({
			method: 'GET',
			path: `${crawlPath(input)}/urls`,
			errorPath: '/v1/job/:id/urls',
		}),
	),
	'jobs.getMarkdownLink': operation(
		'jobs.getMarkdownLink',
		'destructive',
		'Get the combined Markdown URL from a completed markdown crawl.',
		idInput,
		z.looseObject({ content_url: z.string() }),
		(input) => ({
			method: 'GET',
			path: `${crawlPath(input)}/markdown`,
			errorPath: '/v1/job/:id/markdown',
			timeoutMs: 120_000,
		}),
	),
	'jobs.downloadMarkdown': operation(
		'jobs.downloadMarkdown',
		'read',
		'Read the combined Markdown text from a completed markdown crawl.',
		idInput,
		z.string(),
		(input) => ({
			method: 'GET',
			path: `${crawlPath(input)}/markdown/content`,
			errorPath: '/v1/job/:id/markdown/content',
			accept: 'text/markdown',
			markdown: true,
			timeoutMs: 120_000,
		}),
	),
	'jobs.cancel': operation(
		'jobs.cancel',
		'destructive',
		'Cancel a running crawl and stop queued items from incurring charges.',
		idInput,
		z.looseObject({ message: z.string() }),
		(input) => ({
			method: 'PUT',
			path: `${crawlPath(input)}/cancel`,
			errorPath: '/v1/job/:id/cancel',
		}),
	),
	'batches.start': operation(
		'batches.start',
		'destructive',
		'Start a paid scrape across a list of explicit URLs.',
		z.strictObject({
			urls: z.array(url).min(1),
			...extraction,
			output_formats: z
				.array(
					z.enum(['markdown', 'text', 'html', 'links', 'cleaned', 'images']),
				)
				.min(1)
				.optional(),
			max_concurrency: z.int().min(0).optional(),
		}),
		idResult.extend({ status_url: z.string(), invalid_urls: z.array(invalid) }),
		(input) => ({
			method: 'POST',
			path: '/v2/batch/scrape',
			body: { ...input, respect_robots_txt: true },
		}),
	),
	'batches.get': operation(
		'batches.get',
		'read',
		'Get batch progress and one page of results. Pass next as cursor to get the following page.',
		z.strictObject({
			...idInput.shape,
			limit: z.int().min(1).max(500).optional(),
			cursor: z.string().min(1).optional(),
		}),
		batch,
		(input) => ({
			method: 'GET',
			path: batchPath(input),
			errorPath: '/v2/batch/scrape/:id',
			query: { limit: input.limit, cursor: input.cursor },
		}),
	),
	'batches.listErrors': operation(
		'batches.listErrors',
		'read',
		'Get failures and robot-blocked URLs from a batch scrape.',
		idInput,
		z.looseObject({
			errors: z.array(invalid),
			robots_blocked: z.array(z.string()),
		}),
		(input) => ({
			method: 'GET',
			path: `${batchPath(input)}/errors`,
			errorPath: '/v2/batch/scrape/:id/errors',
		}),
	),
	'batches.cancel': operation(
		'batches.cancel',
		'destructive',
		'Cancel outstanding work in a batch scrape.',
		idInput,
		z.looseObject({ status: z.string() }),
		(input) => ({
			method: 'DELETE',
			path: batchPath(input),
			errorPath: '/v2/batch/scrape/:id',
		}),
	),
} as const;
export const webcrawlerapiEndpoints = {
	organization: { getBalance: operations['organization.getBalance'].endpoint },
	pages: {
		getCleanMarkdown: operations['pages.getCleanMarkdown'].endpoint,
		scrape: operations['pages.scrape'].endpoint,
		start: operations['pages.start'].endpoint,
		get: operations['pages.get'].endpoint,
	},
	jobs: {
		start: operations['jobs.start'].endpoint,
		get: operations['jobs.get'].endpoint,
		listUrls: operations['jobs.listUrls'].endpoint,
		getMarkdownLink: operations['jobs.getMarkdownLink'].endpoint,
		downloadMarkdown: operations['jobs.downloadMarkdown'].endpoint,
		cancel: operations['jobs.cancel'].endpoint,
	},
	batches: {
		start: operations['batches.start'].endpoint,
		get: operations['batches.get'].endpoint,
		listErrors: operations['batches.listErrors'].endpoint,
		cancel: operations['batches.cancel'].endpoint,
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
export const webcrawlerapiEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const webcrawlerapiEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const webcrawlerapiEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const webcrawlerapiEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
