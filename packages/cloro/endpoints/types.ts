import { z } from 'zod';
import {
	BingAiModeResultSchema,
	BingSearchResultSchema,
	ChatgptResultSchema,
	GeminiResultSchema,
	GoogleAiModeResultSchema,
	GoogleNewsResultSchema,
	GoogleProductResultSchema,
	GoogleSearchResultSchema,
	MetaAiResultSchema,
} from './responses';

// Inputs follow cloro's OpenAPI description:
// https://cloro.com/docs/api-reference/openapi.json
// Results are in ./responses.

const CountryCode = z
	.string()
	.regex(/^[A-Za-z]{2}$/, 'Expected an ISO 3166-1 alpha-2 code')
	.describe('ISO 3166-1 alpha-2 country code; see utility.countries');

const UsStateCode = z
	.string()
	.regex(/^[A-Z]{2}$/, 'Expected a USPS state code')
	.describe(
		'US state for state-level targeting (+2 credits); see utility.states',
	);

const Prompt = z.string().min(1).max(10000);

const AssistantPromptInput = z.object({
	prompt: Prompt,
	country: CountryCode,
	state: UsStateCode.optional(),
});

const ResponseFormats = {
	html: z.boolean().optional(),
	markdown: z.boolean().optional(),
};

const RawEvents = {
	...ResponseFormats,
	rawResponse: z.boolean().optional(),
};

const GoogleTargeting = z.object({
	country: CountryCode.optional(),
	gl: CountryCode.optional(),
	hl: z.string().min(1).optional(),
});

const GoogleLocation = {
	location: z.string().min(1).optional(),
	uule: z.string().min(1).optional(),
};

const Pages = z.number().int().min(1).max(10).optional();

// The shape cloro documents, or the plain boolean it also takes.
const AiOverview = <T extends z.ZodRawShape>(shape: T) =>
	z.union([
		z.boolean(),
		z.object({ markdown: z.boolean().optional(), ...shape }),
	]);

function requireGeography<T extends { country?: string; gl?: string }>(
	input: T,
): boolean {
	return input.country !== undefined || input.gl !== undefined;
}

const geographyMessage = { message: 'Provide country or gl' };

const exclusiveLocation = (input: { location?: string; uule?: string }) =>
	!(input.location && input.uule);

const locationMessage = { message: 'location and uule are mutually exclusive' };

const ChatgptInputSchema = AssistantPromptInput.extend({
	prompt: z
		.union([Prompt, z.array(Prompt).min(1).max(5)])
		.describe(
			'One prompt, or up to 5 for a conversation: result is then an array with one answer per prompt (+1 credit for each after the first)',
		),
	include: z
		.object({
			...RawEvents,
			searchQueries: z.boolean().optional(),
			ads: z
				.boolean()
				.optional()
				.describe(
					'Ads in the answer. ChatGPT shows them on follow-up prompts, far more often with legacy: true',
				),
			shopping: z
				.boolean()
				.optional()
				.describe(
					'Shopping cards and inline products with offers (+0.5 credits for each product whose offers load)',
				),
			productDetails: z
				.boolean()
				.optional()
				.describe(
					"Each product's rationale and reviews; needs shopping (+2 credits)",
				),
			maps: z
				.boolean()
				.optional()
				.describe(
					'A place profile for each map entry, in result.mapsSidebars; needs legacy: true (+1 credit per profile)',
				),
		})
		.optional(),
	legacy: z
		.boolean()
		.optional()
		.describe(
			"ChatGPT's older desktop interface, which fills in model and searchQueries; best effort",
		),
	disableWebSearch: z
		.boolean()
		.optional()
		.describe('Let ChatGPT decide whether to search instead of forcing it'),
});

const GeminiInputSchema = AssistantPromptInput.extend({
	include: z.object(RawEvents).optional(),
});

const MetaAiInputSchema = AssistantPromptInput.extend({
	include: z
		.object({
			...RawEvents,
			placeDetails: z
				.boolean()
				.optional()
				.describe('Details of each place in places and map (+2 credits)'),
		})
		.optional(),
});

// Bing puts the prompt or query in the page URL, so cloro caps it at 3,500
// characters after URL encoding (fewer for non-Latin scripts) and answers a
// longer one with a 400 before charging.
const BingText = z.string().min(1).max(3500);

const BingAiModeInputSchema = AssistantPromptInput.extend({
	prompt: BingText.describe(
		'Cannot contain "site:" or "url:", which Bing reads as search operators; a space before the colon avoids it',
	),
	include: z
		.object({
			...ResponseFormats,
			ads: z
				.boolean()
				.optional()
				.describe(
					'Sponsored products and text ads above the answer (+1 credit)',
				),
		})
		.optional(),
});

const BingSearchInputSchema = z.object({
	query: BingText.describe('Cannot start with the "ip:" operator'),
	country: CountryCode,
	pages: Pages.describe(
		'Results pages, 1-10 (+2 credits each after the first)',
	),
	first: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe("The result to start at, as in Bing's own first parameter"),
	include: z
		.object({
			html: z.boolean().optional(),
			aioverview: AiOverview({})
				.optional()
				.describe("Bing's AI summary as result.aioverview (+2 credits)"),
		})
		.optional(),
});

const GoogleAiModeInputSchema = GoogleTargeting.extend({
	prompt: Prompt,
	...GoogleLocation,
	device: z.enum(['desktop', 'mobile']).optional(),
	include: z.object(ResponseFormats).optional(),
})
	.refine(requireGeography, geographyMessage)
	.refine(exclusiveLocation, locationMessage);

const GoogleSearchInputSchema = GoogleTargeting.extend({
	query: Prompt.optional(),
	url: z
		.url()
		.optional()
		.describe(
			"A full Google web search URL to run instead of query; the URL's own num sets the depth",
		),
	...GoogleLocation,
	device: z.enum(['desktop', 'mobile', 'ios', 'android']).optional(),
	pages: Pages.describe(
		'Results pages (+2 credits each after the first). Google stops at 3 unless udm is 54, 57 or 61, or infiniteScroll is on; those go to 10',
	),
	infiniteScroll: z
		.boolean()
		.optional()
		.describe(
			'Phones only: load the pages below page 1 and return them as one page',
		),
	udm: z
		.union([z.literal(14), z.literal(54), z.literal(57), z.literal(61)])
		.optional()
		.describe(
			"Google's udm parameter: 14 is the Web tab (links only); 54, 57 and 61 allow up to 10 pages",
		),
	include: z
		.object({
			html: z.boolean().optional(),
			aioverview: AiOverview({
				expand: z
					.boolean()
					.optional()
					.describe('Expand the AI Overview in the html page; desktop only'),
			})
				.optional()
				.describe(
					"Google's AI Overview as result.aioverview (+2 credits, shared with paaAioverview)",
				),
			paaAioverview: z
				.boolean()
				.optional()
				.describe(
					'Load the AI answers in People Also Ask (+2 credits, shared with aioverview)',
				),
		})
		.optional(),
})
	.refine(
		(input) =>
			input.url !== undefined
				? input.query === undefined &&
					input.pages === undefined &&
					input.location === undefined &&
					input.uule === undefined
				: input.query !== undefined && requireGeography(input),
		{
			message:
				'Provide query with country or gl, or a Google search url without query, pages, location or uule',
		},
	)
	.refine(exclusiveLocation, locationMessage);

const GoogleProductInputSchema = z.object({
	productResultToken: z
		.string()
		.min(1)
		.max(512)
		.describe(
			'productResultToken from a shopping card or inline product that monitor.googleSearch or monitor.googleAiMode returned. It expires 5 minutes after that call',
		),
});

const ResolveGoogleLinkInputSchema = z.object({
	url: z
		.url()
		.describe(
			'A Google redirect link (google.com/goto or /url), as returned in redirectLink',
		),
});

const GoogleNewsInputSchema = GoogleTargeting.extend({
	query: Prompt,
	device: z.enum(['desktop', 'mobile', 'ios', 'android']).optional(),
	pages: Pages,
	include: z.object({ html: z.boolean().optional() }).optional(),
}).refine(requireGeography, geographyMessage);

const MonitorModel = z.enum([
	'aimode',
	'aioverview',
	'bing',
	'bing_aimode',
	'chatgpt',
	'gemini',
	'google',
	'meta_ai',
]);

const CountriesInputSchema = z.object({ model: MonitorModel.optional() });

// A task takes its engine's own request, checked by the same schema as the
// matching monitor call.
const TaskInputSchema = z
	.discriminatedUnion('taskType', [
		z.object({ taskType: z.literal('CHATGPT'), payload: ChatgptInputSchema }),
		z.object({ taskType: z.literal('GEMINI'), payload: GeminiInputSchema }),
		z.object({
			taskType: z.literal('AIMODE'),
			payload: GoogleAiModeInputSchema,
		}),
		z.object({
			taskType: z.literal('GOOGLE'),
			payload: GoogleSearchInputSchema,
		}),
		z.object({
			taskType: z.literal('GOOGLE_NEWS'),
			payload: GoogleNewsInputSchema,
		}),
		z.object({
			taskType: z.literal('GOOGLE_PRODUCT'),
			payload: GoogleProductInputSchema,
		}),
		z.object({ taskType: z.literal('BING'), payload: BingSearchInputSchema }),
		z.object({
			taskType: z.literal('BING_AIMODE'),
			payload: BingAiModeInputSchema,
		}),
		z.object({ taskType: z.literal('META_AI'), payload: MetaAiInputSchema }),
	])
	.and(
		z.object({
			priority: z
				.number()
				.int()
				.min(1)
				.max(10)
				.optional()
				.describe('1-10, higher runs first; 1 when left out'),
			idempotencyKey: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Your own unique id. A second task with the same key is refused with the first task id, so a lost answer can be recovered without paying twice',
				),
			deliverWithinMinutes: z
				.number()
				.int()
				.min(1)
				.max(1440)
				.optional()
				.describe(
					'Drop the task, free of charge, when it has no result by then',
				),
			webhook: z
				.object({ url: z.url() })
				.optional()
				.describe('Where cloro posts the finished task'),
		}),
	);

const TasksCreateBatchInputSchema = z.object({
	tasks: z.array(TaskInputSchema).min(1).max(500),
});

const TasksGetInputSchema = z.object({ taskId: z.uuid() });

const EmptyInputSchema = z.object({});

const StatesInputSchema = z.object({ country: z.string().regex(/^[A-Z]{2}$/) });

const CreditsInputSchema = EmptyInputSchema;

const CreditsCharged = z
	.number()
	.optional()
	.describe(
		'Credits cloro charged for the call, from its X-Credits-Charged header',
	);

function monitorResponse<T extends z.ZodType>(result: T) {
	return z.object({
		success: z.literal(true),
		result,
		creditsCharged: CreditsCharged,
	});
}

const ChatgptResponseSchema = monitorResponse(ChatgptResultSchema);
const GeminiResponseSchema = monitorResponse(GeminiResultSchema);
const GoogleAiModeResponseSchema = monitorResponse(GoogleAiModeResultSchema);
const GoogleSearchResponseSchema = monitorResponse(GoogleSearchResultSchema);
const GoogleNewsResponseSchema = monitorResponse(GoogleNewsResultSchema);
const GoogleProductResponseSchema = monitorResponse(GoogleProductResultSchema);
const BingSearchResponseSchema = monitorResponse(BingSearchResultSchema);
const BingAiModeResponseSchema = monitorResponse(BingAiModeResultSchema);
const MetaAiResponseSchema = monitorResponse(MetaAiResultSchema);

const ResolveGoogleLinkResponseSchema = z.object({
	url: z.string().describe('The destination the redirect link points to'),
	creditsCharged: CreditsCharged,
});

const TaskSchema = z.looseObject({
	id: z.string(),
	taskType: z.string(),
	status: z.string().describe('QUEUED, PROCESSING, COMPLETED or FAILED'),
	priority: z.number().nullish(),
	createdAt: z.string().nullish(),
	latencyMs: z.number().nullish(),
	idempotencyKey: z.string().nullish(),
});

const TaskCreditsSchema = z.looseObject({
	creditsToCharge: z.number().nullish(),
	creditsCharged: z
		.number()
		.nullish()
		.describe('null until the task finishes; 0 for a failed task'),
});

const TasksCreateResponseSchema = z.looseObject({
	success: z.literal(true),
	task: TaskSchema,
	credits: TaskCreditsSchema.nullish(),
});

const TasksCreateBatchResponseSchema = z.looseObject({
	success: z.literal(true),
	summary: z.looseObject({
		total: z.number(),
		succeeded: z.number(),
		failed: z.number(),
	}),
	results: z.array(
		z.discriminatedUnion('success', [
			z.looseObject({
				success: z.literal(true),
				index: z.number(),
				task: TaskSchema,
				credits: TaskCreditsSchema.nullish(),
			}),
			z.looseObject({
				success: z.literal(false),
				index: z.number(),
				error: z.looseObject({
					code: z.string(),
					message: z.string().nullish(),
					// unknown: extra context whose fields depend on the error.
					details: z.record(z.string(), z.unknown()).nullish(),
					timestamp: z.string().nullish(),
				}),
			}),
		]),
	),
});

const TasksGetResponseSchema = z.looseObject({
	task: TaskSchema,
	credits: TaskCreditsSchema.nullish(),
	webhook: z
		.looseObject({
			url: z.string().nullish(),
			deliveredAt: z.string().nullish(),
			delivered: z.boolean().nullish(),
		})
		.nullish(),
	// unknown: the engine's result, or { error } for a failed task.
	response: z
		.union([
			z.record(z.string(), z.unknown()),
			z.array(z.record(z.string(), z.unknown())),
		])
		.nullish()
		.describe(
			'The result of the matching monitor call once COMPLETED, or { error } when FAILED',
		),
});

const TasksQueueStatusResponseSchema = z.looseObject({
	queuedTasks: z.number(),
	processingTasks: z.number(),
	priorityBreakdown: z
		.array(z.looseObject({ priority: z.number(), count: z.number() }))
		.nullish(),
	concurrency: z
		.looseObject({ used: z.number().nullish(), max: z.number().nullish() })
		.nullish(),
});

const TasksClearQueueResponseSchema = z.looseObject({
	success: z.literal(true),
	cleared: z.number(),
});

const CountriesResponseSchema = z.array(z.string());

const StatesResponseSchema = z.array(
	z.object({ code: z.string(), name: z.string() }),
);

const CreditsResponseSchema = z.object({
	remaining: z.number(),
	perCycle: z.number().nullable(),
	cycleResetsAt: z.string().nullable(),
});

export type ChatgptInput = z.infer<typeof ChatgptInputSchema>;
export type ChatgptResponse = z.infer<typeof ChatgptResponseSchema>;
export type GeminiInput = z.infer<typeof GeminiInputSchema>;
export type GeminiResponse = z.infer<typeof GeminiResponseSchema>;
export type GoogleAiModeInput = z.infer<typeof GoogleAiModeInputSchema>;
export type GoogleAiModeResponse = z.infer<typeof GoogleAiModeResponseSchema>;
export type GoogleSearchInput = z.infer<typeof GoogleSearchInputSchema>;
export type GoogleSearchResponse = z.infer<typeof GoogleSearchResponseSchema>;
export type GoogleNewsInput = z.infer<typeof GoogleNewsInputSchema>;
export type GoogleNewsResponse = z.infer<typeof GoogleNewsResponseSchema>;
export type BingSearchInput = z.infer<typeof BingSearchInputSchema>;
export type BingSearchResponse = z.infer<typeof BingSearchResponseSchema>;
export type BingAiModeInput = z.infer<typeof BingAiModeInputSchema>;
export type BingAiModeResponse = z.infer<typeof BingAiModeResponseSchema>;
export type MetaAiInput = z.infer<typeof MetaAiInputSchema>;
export type MetaAiResponse = z.infer<typeof MetaAiResponseSchema>;
export type CountriesInput = z.infer<typeof CountriesInputSchema>;
export type CountriesResponse = z.infer<typeof CountriesResponseSchema>;
export type StatesInput = z.infer<typeof StatesInputSchema>;
export type StatesResponse = z.infer<typeof StatesResponseSchema>;
export type CreditsInput = z.infer<typeof CreditsInputSchema>;
export type CreditsResponse = z.infer<typeof CreditsResponseSchema>;

export type GoogleProductInput = z.infer<typeof GoogleProductInputSchema>;
export type GoogleProductResponse = z.infer<typeof GoogleProductResponseSchema>;
export type ResolveGoogleLinkInput = z.infer<
	typeof ResolveGoogleLinkInputSchema
>;
export type ResolveGoogleLinkResponse = z.infer<
	typeof ResolveGoogleLinkResponseSchema
>;
export type TasksCreateInput = z.infer<typeof TaskInputSchema>;
export type TasksCreateResponse = z.infer<typeof TasksCreateResponseSchema>;
export type TasksCreateBatchInput = z.infer<typeof TasksCreateBatchInputSchema>;
export type TasksCreateBatchResponse = z.infer<
	typeof TasksCreateBatchResponseSchema
>;
export type TasksGetInput = z.infer<typeof TasksGetInputSchema>;
export type TasksGetResponse = z.infer<typeof TasksGetResponseSchema>;
export type TasksQueueStatusInput = z.infer<typeof EmptyInputSchema>;
export type TasksQueueStatusResponse = z.infer<
	typeof TasksQueueStatusResponseSchema
>;
export type TasksClearQueueInput = z.infer<typeof EmptyInputSchema>;
export type TasksClearQueueResponse = z.infer<
	typeof TasksClearQueueResponseSchema
>;

export type CloroEndpointInputs = {
	monitorChatgpt: ChatgptInput;
	monitorGemini: GeminiInput;
	monitorGoogleAiMode: GoogleAiModeInput;
	monitorGoogleSearch: GoogleSearchInput;
	monitorGoogleNews: GoogleNewsInput;
	monitorBingSearch: BingSearchInput;
	monitorBingAiMode: BingAiModeInput;
	monitorMetaAi: MetaAiInput;
	utilityCountries: CountriesInput;
	utilityStates: StatesInput;
	utilityCredits: CreditsInput;
	monitorGoogleProduct: GoogleProductInput;
	utilityResolveGoogleLink: ResolveGoogleLinkInput;
	tasksCreate: TasksCreateInput;
	tasksCreateBatch: TasksCreateBatchInput;
	tasksGet: TasksGetInput;
	tasksQueueStatus: TasksQueueStatusInput;
	tasksClearQueue: TasksClearQueueInput;
};

export type CloroEndpointOutputs = {
	monitorChatgpt: ChatgptResponse;
	monitorGemini: GeminiResponse;
	monitorGoogleAiMode: GoogleAiModeResponse;
	monitorGoogleSearch: GoogleSearchResponse;
	monitorGoogleNews: GoogleNewsResponse;
	monitorBingSearch: BingSearchResponse;
	monitorBingAiMode: BingAiModeResponse;
	monitorMetaAi: MetaAiResponse;
	utilityCountries: CountriesResponse;
	utilityStates: StatesResponse;
	utilityCredits: CreditsResponse;
	monitorGoogleProduct: GoogleProductResponse;
	utilityResolveGoogleLink: ResolveGoogleLinkResponse;
	tasksCreate: TasksCreateResponse;
	tasksCreateBatch: TasksCreateBatchResponse;
	tasksGet: TasksGetResponse;
	tasksQueueStatus: TasksQueueStatusResponse;
	tasksClearQueue: TasksClearQueueResponse;
};

export const CloroEndpointInputSchemas = {
	monitorChatgpt: ChatgptInputSchema,
	monitorGemini: GeminiInputSchema,
	monitorGoogleAiMode: GoogleAiModeInputSchema,
	monitorGoogleSearch: GoogleSearchInputSchema,
	monitorGoogleNews: GoogleNewsInputSchema,
	monitorBingSearch: BingSearchInputSchema,
	monitorBingAiMode: BingAiModeInputSchema,
	monitorMetaAi: MetaAiInputSchema,
	utilityCountries: CountriesInputSchema,
	utilityStates: StatesInputSchema,
	utilityCredits: CreditsInputSchema,
	monitorGoogleProduct: GoogleProductInputSchema,
	utilityResolveGoogleLink: ResolveGoogleLinkInputSchema,
	tasksCreate: TaskInputSchema,
	tasksCreateBatch: TasksCreateBatchInputSchema,
	tasksGet: TasksGetInputSchema,
	tasksQueueStatus: EmptyInputSchema,
	tasksClearQueue: EmptyInputSchema,
} as const;

export const CloroEndpointOutputSchemas = {
	monitorChatgpt: ChatgptResponseSchema,
	monitorGemini: GeminiResponseSchema,
	monitorGoogleAiMode: GoogleAiModeResponseSchema,
	monitorGoogleSearch: GoogleSearchResponseSchema,
	monitorGoogleNews: GoogleNewsResponseSchema,
	monitorBingSearch: BingSearchResponseSchema,
	monitorBingAiMode: BingAiModeResponseSchema,
	monitorMetaAi: MetaAiResponseSchema,
	utilityCountries: CountriesResponseSchema,
	utilityStates: StatesResponseSchema,
	utilityCredits: CreditsResponseSchema,
	monitorGoogleProduct: GoogleProductResponseSchema,
	utilityResolveGoogleLink: ResolveGoogleLinkResponseSchema,
	tasksCreate: TasksCreateResponseSchema,
	tasksCreateBatch: TasksCreateBatchResponseSchema,
	tasksGet: TasksGetResponseSchema,
	tasksQueueStatus: TasksQueueStatusResponseSchema,
	tasksClearQueue: TasksClearQueueResponseSchema,
} as const;
