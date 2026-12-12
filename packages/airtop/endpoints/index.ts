import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { responseBytes, scrubOutput, send } from '../client';
import type { AirtopContext } from '../index';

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

async function decode(response: Response): Promise<unknown> {
	const bytes = await responseBytes(response);
	if (!bytes.byteLength) return undefined;
	const text = Buffer.from(bytes).toString('utf8');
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
		AirtopContext,
		z.input<Input>,
		z.output<Output> | z.output<typeof acknowledgement>
	> = async (ctx, raw) => {
		const valid = input.safeParse(raw ?? {});
		if (!valid.success)
			throw new Error(
				`Invalid Airtop input for ${id}. ${issueSummary(valid.error)}`,
			);
		const request = wire(valid.data);
		const response = await send({ key: ctx.key }, request);
		const secrets = [ctx.key];
		let data: unknown;
		let readable = true;
		try {
			const decoded = await decode(response);
			data = scrubOutput(decoded, secrets);
		} catch (error) {
			if (riskLevel === 'read') {
				const reason =
					error instanceof Error &&
					error.message === 'Airtop response exceeds the 25 MiB limit'
						? error.message
						: 'The Airtop response could not be decoded';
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
				`Airtop ${id} response did not match its documented schema. ${issueSummary(parsed.error)}`,
			);
		}

		return result;
	};
	return { endpoint, input, output, riskLevel, description };
}

const id = z.string().regex(/^[A-Za-z0-9_-]{1,128}$/);
const sessionsPath = '/v1/sessions';
const sessionInput = z.strictObject({ sessionId: id });
const windowInput = z.strictObject({ ...sessionInput.shape, windowId: id });
const sessionPath = ({ sessionId }: z.output<typeof sessionInput>) =>
	`${sessionsPath}/${sessionId}`;
const windowsPath = (input: z.output<typeof sessionInput>) =>
	`${sessionPath(input)}/windows`;
const windowPath = (input: z.output<typeof windowInput>) =>
	`${windowsPath(input)}/${input.windowId}`;
const status = z.enum([
	'awaitingCapacity',
	'initializing',
	'running',
	'ended',
	'completed',
	'cancelled',
	'all',
]);
const session = z.looseObject({
	id,
	status: z.string(),
	configuration: z.looseObject({}),
});
const window = z.looseObject({ windowId: id });
const meta = z.looseObject({ requestId: z.string().optional() });
const issue = z.looseObject({
	message: z.string(),
	code: z.string().optional(),
});
const optionalIssues = {
	errors: z.array(issue).optional(),
	warnings: z.array(issue).optional(),
};
function envelope<T extends z.ZodType>(data: T) {
	return z.looseObject({ data, meta, ...optionalIssues });
}
const pagination = z.looseObject({
	nextOffset: z.number(),
	hasMore: z.boolean(),
	totalItems: z.number(),
});
const outcome = envelope(z.looseObject({ success: z.boolean() }));
const budget = {
	clientRequestId: z.string().min(1).optional(),
	costThresholdCredits: z.number().positive().optional(),
	timeThresholdSeconds: z.number().positive().max(300).optional(),
};
const markup = z.looseObject({ contentType: z.string(), text: z.string() });
const aiMeta = meta.extend({
	status: z.enum(['success', 'partial', 'failure']),
	usage: z.looseObject({ credits: z.number(), id: z.string() }),
	screenshots: z
		.array(
			z.looseObject({
				dataUrl: z.string().optional(),
				fileId: z.string().optional(),
			}),
		)
		.optional(),
});
function extraction<T extends z.ZodType>(modelResponse: T) {
	return z.looseObject({
		data: z.looseObject({ modelResponse }),
		meta: aiMeta,
		...optionalIssues,
	});
}
const completion = extraction(z.string());
const outputSchema = z.string().min(2).optional();
const prompt = z.string().min(1);
const pageUrl = z.url({ protocol: /^https?$/ }).refine((value) => {
	const url = new URL(value);
	return !url.username && !url.password;
}, 'Use a web URL without embedded credentials');
const wait = {
	waitUntil: z
		.enum([
			'load',
			'domContentLoaded',
			'domcontentloaded',
			'complete',
			'noWait',
		])
		.optional(),
	waitUntilTimeoutSeconds: z.number().positive().max(120).optional(),
};
const normalizeWaitUntil = (value: z.output<typeof wait.waitUntil>) =>
	value === 'domcontentloaded' ? 'domContentLoaded' : value;
const webTimeout = (seconds?: number) =>
	Math.ceil((seconds ?? 60) * 1000) + 15_000;
const extractionTimeout = (seconds?: number) =>
	Math.ceil((seconds ?? 180) * 1000) + 15_000;
function windowBody<T extends z.output<typeof windowInput>>(input: T) {
	const { sessionId: _session, windowId: _window, ...body } = input;
	return body;
}

const operations = {
	'sessions.list': operation(
		'sessions.list',
		'read',
		'List browser sessions and return nextOffset, hasMore and the total count.',
		z.strictObject({
			status: status.optional(),
			sessionIds: z.array(id).min(1).optional(),
			offset: z.int().min(0).optional(),
			limit: z.int().min(1).optional(),
		}),
		envelope(
			z.looseObject({ sessions: z.array(session).optional(), pagination }),
		),
		(input) => ({ method: 'GET', path: sessionsPath, query: input }),
	),
	'sessions.get': operation(
		'sessions.get',
		'read',
		'Get a browser session\u2019s state and usage.',
		sessionInput,
		envelope(session),
		(input) => ({
			method: 'GET',
			path: sessionPath(input),
			errorPath: '/v1/sessions/:session',
		}),
	),
	'sessions.create': operation(
		'sessions.create',
		'destructive',
		'Start a billed browser session with a configurable inactivity timeout.',
		z.strictObject({
			configuration: z
				.strictObject({ timeoutMinutes: z.int().min(1).optional() })
				.optional(),
		}),
		envelope(session),
		(input) => ({
			method: 'POST',
			path: sessionsPath,
			body: input,
			timeoutMs: 120_000,
		}),
	),
	'sessions.terminate': operation(
		'sessions.terminate',
		'destructive',
		'End a browser session and close its windows.',
		sessionInput,
		acknowledgement,
		(input) => ({
			method: 'DELETE',
			path: sessionPath(input),
			errorPath: '/v1/sessions/:session',
		}),
	),
	'windows.list': operation(
		'windows.list',
		'read',
		'List the IDs of windows open in a session.',
		sessionInput,
		envelope(z.looseObject({ windows: z.array(window).optional() })),
		(input) => ({
			method: 'GET',
			path: windowsPath(input),
			errorPath: '/v1/sessions/:session/windows',
		}),
	),
	'windows.get': operation(
		'windows.get',
		'read',
		'Get one window\u2019s identifier and target metadata.',
		windowInput,
		envelope(window),
		(input) => ({
			method: 'GET',
			path: windowPath(input),
			errorPath: '/v1/sessions/:session/windows/:window',
		}),
	),
	'windows.create': operation(
		'windows.create',
		'destructive',
		'Open a new window in a browser session, optionally preloaded with a webpage.',
		z.strictObject({
			...sessionInput.shape,
			url: pageUrl.optional(),
			screenResolution: z
				.string()
				.regex(/^\d{2,5}x\d{2,5}$/)
				.optional(),
			...wait,
		}),
		envelope(window),
		(input) => ({
			method: 'POST',
			path: windowsPath(input),
			errorPath: '/v1/sessions/:session/windows',
			body: {
				url: input.url,
				screenResolution: input.screenResolution,
				waitUntil: normalizeWaitUntil(input.waitUntil),
				waitUntilTimeoutSeconds: input.waitUntilTimeoutSeconds,
			},
			timeoutMs: webTimeout(input.waitUntilTimeoutSeconds),
		}),
	),
	'windows.navigate': operation(
		'windows.navigate',
		'destructive',
		'Load a webpage in a browser window with an optional wait condition.',
		z.strictObject({ ...windowInput.shape, url: pageUrl, ...wait }),
		outcome,
		(input) => ({
			method: 'POST',
			path: windowPath(input),
			errorPath: '/v1/sessions/:session/windows/:window',
			body: windowBody({
				...input,
				waitUntil: normalizeWaitUntil(input.waitUntil),
			}),
			timeoutMs: webTimeout(input.waitUntilTimeoutSeconds),
		}),
	),
	'windows.close': operation(
		'windows.close',
		'destructive',
		'Close an open browser window.',
		windowInput,
		acknowledgement,
		(input) => ({
			method: 'DELETE',
			path: windowPath(input),
			errorPath: '/v1/sessions/:session/windows/:window',
		}),
	),
	'extraction.query': operation(
		'extraction.query',
		'read',
		'Ask Airtop to extract fields from the current page.',
		z.strictObject({
			...windowInput.shape,
			...budget,
			prompt,
			configuration: z.strictObject({ outputSchema }).optional(),
		}),
		completion,
		(input) => ({
			method: 'POST',
			path: `${windowPath(input)}/page-query`,
			errorPath: '/v1/sessions/:session/windows/:window/page-query',
			body: windowBody(input),
			timeoutMs: extractionTimeout(input.timeThresholdSeconds),
		}),
	),
	'extraction.paginate': operation(
		'extraction.paginate',
		'destructive',
		'Collect information across pages with optional output schema and processing limits.',
		z.strictObject({
			...windowInput.shape,
			...budget,
			prompt,
			configuration: z
				.strictObject({
					outputSchema,
					paginationMode: z
						.enum(['auto', 'paginated', 'infinite-scroll'])
						.optional(),
				})
				.optional(),
		}),
		completion,
		(input) => ({
			method: 'POST',
			path: `${windowPath(input)}/paginated-extraction`,
			errorPath: '/v1/sessions/:session/windows/:window/paginated-extraction',
			body: windowBody(input),
			timeoutMs: extractionTimeout(input.timeThresholdSeconds),
		}),
	),
	'extraction.summarize': operation(
		'extraction.summarize',
		'read',
		'Summarize the currently displayed page with a billed Airtop AI request.',
		z.strictObject({
			...windowInput.shape,
			...budget,
			prompt: prompt.optional(),
			configuration: z.strictObject({ outputSchema }).optional(),
		}),
		completion,
		(input) => ({
			method: 'POST',
			path: `${windowPath(input)}/summarize-content`,
			errorPath: '/v1/sessions/:session/windows/:window/summarize-content',
			body: windowBody(input),
			timeoutMs: extractionTimeout(input.timeThresholdSeconds),
		}),
	),
	'extraction.scrape': operation(
		'extraction.scrape',
		'read',
		'Extract the title and text content from the current page.',
		z.strictObject({ ...windowInput.shape, ...budget }),
		extraction(
			z.looseObject({
				title: z.string(),
				scrapedContent: markup,
				selectedText: z.string().optional(),
			}),
		),
		(input) => ({
			method: 'POST',
			path: `${windowPath(input)}/scrape-content`,
			errorPath: '/v1/sessions/:session/windows/:window/scrape-content',
			body: windowBody(input),
			timeoutMs: extractionTimeout(input.timeThresholdSeconds),
		}),
	),
	'extraction.screenshot': operation(
		'extraction.screenshot',
		'read',
		'Capture a browser viewport screenshot with inline image data.',
		z.strictObject({
			...windowInput.shape,
			...budget,
			configuration: z
				.strictObject({
					screenshot: z.strictObject({
						format: z.literal('base64').optional(),
						maxWidth: z.int().min(1).optional(),
						maxHeight: z.int().min(1).optional(),
					}),
				})
				.optional(),
		}),
		completion,
		(input) => ({
			method: 'POST',
			path: `${windowPath(input)}/screenshot`,
			errorPath: '/v1/sessions/:session/windows/:window/screenshot',
			body: windowBody(input),
			timeoutMs: extractionTimeout(input.timeThresholdSeconds),
		}),
	),
} as const;
export const airtopEndpoints = {
	sessions: {
		list: operations['sessions.list'].endpoint,
		get: operations['sessions.get'].endpoint,
		create: operations['sessions.create'].endpoint,
		terminate: operations['sessions.terminate'].endpoint,
	},
	windows: {
		list: operations['windows.list'].endpoint,
		get: operations['windows.get'].endpoint,
		create: operations['windows.create'].endpoint,
		navigate: operations['windows.navigate'].endpoint,
		close: operations['windows.close'].endpoint,
	},
	extraction: {
		query: operations['extraction.query'].endpoint,
		paginate: operations['extraction.paginate'].endpoint,
		summarize: operations['extraction.summarize'].endpoint,
		scrape: operations['extraction.scrape'].endpoint,
		screenshot: operations['extraction.screenshot'].endpoint,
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
export const airtopEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const airtopEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const airtopEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const airtopEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
