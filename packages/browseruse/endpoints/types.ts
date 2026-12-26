import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import {
	BrowserUseBrowser,
	BrowserUseProfile,
	QueuedMessage,
	RunAttachment,
	RunCreated,
	RunEvent,
	RunStatusBody,
	RunSummary,
	SessionInfo,
	SessionShare,
	StoredFile,
	WorkspaceInfo,
} from '../schema/database';

const PROXY_COUNTRY_CODES = [
	'ad',
	'ae',
	'af',
	'ag',
	'ai',
	'al',
	'am',
	'an',
	'ao',
	'aq',
	'ar',
	'as',
	'at',
	'au',
	'aw',
	'az',
	'ba',
	'bb',
	'bd',
	'be',
	'bf',
	'bg',
	'bh',
	'bi',
	'bj',
	'bl',
	'bm',
	'bn',
	'bo',
	'bq',
	'br',
	'bs',
	'bt',
	'bv',
	'bw',
	'by',
	'bz',
	'ca',
	'cc',
	'cd',
	'cf',
	'cg',
	'ch',
	'ci',
	'ck',
	'cl',
	'cm',
	'co',
	'cr',
	'cs',
	'cu',
	'cv',
	'cw',
	'cx',
	'cy',
	'cz',
	'de',
	'dj',
	'dk',
	'dm',
	'do',
	'dz',
	'ec',
	'ee',
	'eg',
	'eh',
	'er',
	'es',
	'et',
	'fi',
	'fj',
	'fk',
	'fm',
	'fo',
	'fr',
	'ga',
	'gd',
	'ge',
	'gf',
	'gg',
	'gh',
	'gi',
	'gl',
	'gm',
	'gn',
	'gp',
	'gq',
	'gr',
	'gs',
	'gt',
	'gu',
	'gw',
	'gy',
	'hk',
	'hm',
	'hn',
	'hr',
	'ht',
	'hu',
	'id',
	'ie',
	'il',
	'im',
	'in',
	'iq',
	'ir',
	'is',
	'it',
	'je',
	'jm',
	'jo',
	'jp',
	'ke',
	'kg',
	'kh',
	'ki',
	'km',
	'kn',
	'kp',
	'kr',
	'kw',
	'ky',
	'kz',
	'la',
	'lb',
	'lc',
	'li',
	'lk',
	'lr',
	'ls',
	'lt',
	'lu',
	'lv',
	'ly',
	'ma',
	'mc',
	'md',
	'me',
	'mf',
	'mg',
	'mh',
	'mk',
	'ml',
	'mm',
	'mn',
	'mo',
	'mp',
	'mq',
	'mr',
	'ms',
	'mt',
	'mu',
	'mv',
	'mw',
	'mx',
	'my',
	'mz',
	'na',
	'nc',
	'ne',
	'nf',
	'ng',
	'ni',
	'nl',
	'no',
	'np',
	'nr',
	'nu',
	'nz',
	'om',
	'pa',
	'pe',
	'pf',
	'pg',
	'ph',
	'pk',
	'pl',
	'pm',
	'pn',
	'pr',
	'ps',
	'pt',
	'pw',
	'py',
	'qa',
	're',
	'ro',
	'rs',
	'ru',
	'rw',
	'sa',
	'sb',
	'sc',
	'sd',
	'se',
	'sg',
	'sh',
	'si',
	'sj',
	'sk',
	'sl',
	'sm',
	'sn',
	'so',
	'sr',
	'ss',
	'st',
	'sv',
	'sx',
	'sy',
	'sz',
	'tc',
	'td',
	'tf',
	'tg',
	'th',
	'tj',
	'tk',
	'tl',
	'tm',
	'tn',
	'to',
	'tr',
	'tt',
	'tv',
	'tw',
	'tz',
	'ua',
	'ug',
	'uk',
	'us',
	'uy',
	'uz',
	'va',
	'vc',
	've',
	'vg',
	'vi',
	'vn',
	'vu',
	'wf',
	'ws',
	'xk',
	'ye',
	'yt',
	'za',
	'zm',
	'zw',
] as const; // as is necessary: this must stay a literal. A wider type is not practical.

const RUN_MODELS = [
	'mimo-v2.6-pro',
	'mimo-v2.6-flash',
	'deepseek-v4.1-flash',
	'glm-5.2',
	'grok-4.5',
	'grok-4.6',
	'glm-5.3-flash',
	'kimi-k3',
	'minimax-m3',
	'claude-opus-4.7',
	'claude-opus-4.8',
	'claude-opus-5',
	'claude-opus-5-5',
	'claude-fable-5',
	'claude-sonnet-5',
	'claude-sonnet-5-5',
	'gpt-5.5',
	'gpt-5.6',
	'gpt-6-astra',
	'gpt-6-sol',
	'gpt-6.2-astra',
	'gpt-6.2-sol',
	'gpt-6.1-sol',
	'gpt-6.1-terra',
	'gpt-6-luna',
	'gpt-5.6-sol',
	'gpt-5.6-terra',
	'gpt-5.6-luna',
	'gemini-3.6-flash',
	'gemini-3.5-flash',
	'gemini-3.1-pro',
	'gemini-3-flash',
	'bu-ultrafast',
	'bu-fast',
	'bu-4.0-mini',
	'bu-4.0',
	'bu-4.0-pro',
] as const; // as is necessary: this must stay a literal. A wider type is not practical.

const ProxyCountryCode = z.enum(PROXY_COUNTRY_CODES).nullable();
const RunModel = z.enum(RUN_MODELS);

const Uuid = z.string().uuid();

const CustomProxy = z
	.object({
		host: z.string().min(1).max(255),
		port: z.number().int().min(1).max(65535),
		username: z.string().min(1).max(255).nullable().optional(),
		password: z.string().min(1).max(255).nullable().optional(),
		ignoreCertErrors: z.boolean().optional(),
	})
	.strict();

const BrowserSettings = z
	.object({
		profileId: Uuid.nullable()
			.optional()
			.describe(
				'Profile from profiles.create or profiles.list. The run starts with the logins saved in it',
			),
		proxyCountryCode: ProxyCountryCode.optional(),
		customProxy: CustomProxy.nullable().optional(),
		screenWidth: z.number().int().min(320).max(6144).nullable().optional(),
		screenHeight: z.number().int().min(320).max(3456).nullable().optional(),
		allowResizing: z.boolean().nullable().optional(),
		record: z.boolean().nullable().optional(),
		extensionIds: z.array(Uuid).max(3).optional(),
	})
	.strict();

const InlineSecret = z
	.object({
		type: z.literal('inline'),
		value: z.string().min(1),
	})
	.strict();

const OnePasswordSecret = z
	.object({
		type: z.literal('onepassword'),
		integrationId: Uuid,
		vaultId: z.string().min(1).max(64),
		itemId: z.string().min(1).max(64),
		fieldId: z.string().min(1).max(64),
	})
	.strict();

const SecretBinding = z
	.object({
		alias: z.string().min(1),
		source: z.discriminatedUnion('type', [InlineSecret, OnePasswordSecret]),
		allowedDomains: z.array(z.string()).min(1).max(20),
	})
	.strict();

const Id = z.object({ id: Uuid }).strict();

// The spec accepts a number or a numeric string.
const Usd = z.union([
	z.number().positive(),
	z.string().regex(/^(?!^[-+.]*$)[+-]?0*\d*\.?\d*$/),
]);

const Cursor = z
	.string()
	.nullable()
	.optional()
	.describe('nextCursor of the page before');
const PageLimit = z.number().int().min(1).max(100).optional();

export const BrowsersCreateInputSchema = z
	.object({
		profileId: Uuid.optional().describe(
			'Profile from profiles.create or profiles.list. Set it before a person logs in, so later runs can use that login; it cannot be added to a running browser',
		),
		proxyCountryCode: ProxyCountryCode.optional(),
		timeout: z.number().int().min(1).max(240).optional(),
		browserScreenWidth: z
			.number()
			.int()
			.min(320)
			.max(6144)
			.nullable()
			.optional(),
		browserScreenHeight: z
			.number()
			.int()
			.min(320)
			.max(3456)
			.nullable()
			.optional(),
		allowResizing: z.boolean().optional(),
		pdfRendererEnabled: z.boolean().optional(),
		solveCaptchas: z.boolean().optional(),
		enableRecording: z.boolean().optional(),
		metadata: z.record(z.string(), z.string()).optional(),
		customProxy: CustomProxy.nullable().optional(),
		extensionIds: z.array(Uuid).max(3).optional(),
	})
	.strict();

export const BrowsersGetInputSchema = Id;

export const BrowsersListInputSchema = z
	.object({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageNumber: z.number().int().min(1).optional(),
		filterBy: z.enum(['active', 'stopped']).optional(),
		// Repeated query param. `key` matches any value; `key=value` matches exactly.
		metadata: z.array(z.string()).nullable().optional(),
		agentSessionId: Uuid.nullable().optional(),
	})
	.strict();

export const BrowsersStopInputSchema = Id;

const ProfileFields = {
	name: z.string().max(100).nullable().optional(),
	userId: z
		.string()
		.max(255)
		.nullable()
		.optional()
		.describe('Your own id for the person this profile belongs to'),
};

export const ProfilesCreateInputSchema = z.object(ProfileFields).strict();
export const ProfilesGetInputSchema = Id;
export const ProfilesDeleteInputSchema = Id;
export const ProfilesUpdateInputSchema = z
	.object({ id: Uuid, ...ProfileFields })
	.strict();
export const ProfilesListInputSchema = z
	.object({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageNumber: z.number().int().min(1).optional(),
		query: z
			.string()
			.max(200)
			.nullable()
			.optional()
			.describe('Matches the profile name or userId'),
	})
	.strict();

export const RunsCreateInputSchema = z
	.object({
		task: z.string().min(1),
		// Closed list from the v4 spec on 2026-12-26. A typo must fail here, not as a billed 422.
		model: RunModel.optional(),
		// unknown: model params use each provider's own keys, so a fixed object is not practical.
		modelParams: z.record(z.string(), z.unknown()).nullable().optional(),
		// unknown: outputSchema is a caller JSON Schema, so a fixed object is not practical.
		outputSchema: z.record(z.string(), z.unknown()).nullable().optional(),
		sessionId: Uuid.nullable()
			.optional()
			.describe(
				'sessionId of an earlier run, to continue in its open browser. Not a browser id from browsers.create',
			),
		workspaceId: Uuid.nullable().optional(),
		browserSettings: BrowserSettings.nullable().optional(),
		keepAlive: z
			.number()
			.int()
			.min(120)
			.max(14400)
			.nullable()
			.optional()
			.describe(
				'Seconds the browser stays open after the run, for a person to log in or for a follow-up run. Default 120; billed as browser time; free-plan projects always get 120',
			),
		agentmail: z.boolean().optional(),
		agentcardWalletId: Uuid.nullable().optional(),
		stripeLinkConnectionId: Uuid.nullable().optional(),
		agenticAutofillGrantId: Uuid.nullable().optional(),
		attachedFileIds: z.array(Uuid).max(20).nullable().optional(),
		secretBindings: z.array(SecretBinding).max(20).nullable().optional(),
		opVaultId: z.string().min(1).max(64).nullable().optional(),
		opVaultAllowedDomains: z.array(z.string()).nullable().optional(),
		judge: z
			.object({ context: z.string().max(10000).nullable().optional() })
			.strict()
			.nullable()
			.optional(),
		maxCostUsd: Usd.nullable().optional(),
	})
	.strict();

export const RunsGetInputSchema = Id;
export const RunsStatusInputSchema = Id;
export const RunsCancelInputSchema = Id;

export const BrowsersListDownloadsInputSchema = z
	.object({
		id: Uuid,
		limit: PageLimit,
		cursor: Cursor,
		includeUrls: z
			.boolean()
			.optional()
			.describe('Add a download link to each file. It works for 15 minutes'),
	})
	.strict();

export const BrowsersDownloadFileInputSchema = z
	.object({
		id: Uuid.describe('Browser id'),
		path: z.string().min(1).describe('path of a file from listDownloads'),
	})
	.strict();

export const RunsListInputSchema = z
	.object({
		limit: PageLimit,
		cursor: Cursor,
		sessionId: Uuid.nullable().optional(),
	})
	.strict();

export const RunsListEventsInputSchema = z
	.object({
		id: Uuid,
		limit: z.number().int().min(1).optional().describe('Default 200'),
		after: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Highest event id already read, to get only newer ones'),
		includeOutput: z
			.boolean()
			.optional()
			.describe('false leaves out the output of each step, for a short list'),
	})
	.strict();

export const RunsListAttachmentsInputSchema = Id;

const SessionId = z.object({ sessionId: Uuid }).strict();
const SessionMessageId = SessionId.extend({
	messageId: z.number().int().min(1).max(2147483647),
}).strict();

export const SessionsListInputSchema = z
	.object({ limit: PageLimit, cursor: Cursor })
	.strict();
export const SessionsUpdateInputSchema = SessionId.extend({
	title: z
		.string()
		.max(255)
		.nullable()
		.describe('null clears it, and the session shows its first task'),
}).strict();
export const SessionsUpdateCostCapInputSchema = SessionId.extend({
	maxCostUsd: Usd.describe(
		'New total budget for the session in USD. What it already spent counts against it',
	),
}).strict();
export const SessionsQueueMessageInputSchema = SessionId.extend({
	text: z.string().min(1).optional().describe('The next instruction'),
	interrupt: z
		.boolean()
		.optional()
		.describe('Cancel the active run and start this now, instead of after it'),
	attachedFileIds: z
		.array(Uuid)
		.max(20)
		.nullable()
		.optional()
		.describe('ids from workspaces.uploadFile'),
	confirmInputId: z
		.number()
		.int()
		.min(1)
		.max(2147483647)
		.optional()
		.describe(
			'In place of text: run a queued message that has needsConfirmation. It may have run before, and running it again can cost again',
		),
})
	.strict()
	.refine(
		(input) =>
			input.confirmInputId === undefined
				? input.text !== undefined
				: input.text === undefined &&
					input.interrupt === undefined &&
					input.attachedFileIds == null,
		'Give text, or confirmInputId on its own.',
	);
export const SessionsUpdateShareInputSchema = SessionId.extend({
	isActive: z.boolean(),
}).strict();

const WorkspaceName = z.string().max(100).nullable();
/** Browser Use takes files up to 50 MB. */
export const MAX_FILE_BYTES = 50 * 1024 * 1024;

export const WorkspacesCreateInputSchema = z
	.object({ name: WorkspaceName.optional() })
	.strict();
export const WorkspacesUpdateInputSchema = z
	.object({ id: Uuid, name: WorkspaceName })
	.strict();
export const WorkspacesListFilesInputSchema = z
	.object({
		id: Uuid,
		prefix: z
			.string()
			.optional()
			.describe('Only paths that start with this, such as uploads/'),
		limit: PageLimit,
		cursor: Cursor,
		includeUrls: z
			.boolean()
			.optional()
			.describe(
				'Add a download link to each file. It works for 60 seconds; use downloadFile to get the file itself',
			),
	})
	.strict();
const WorkspaceFile = z
	.object({
		id: Uuid.describe('Workspace id'),
		path: z.string().min(1).describe('path of a file from listFiles'),
	})
	.strict();
export const WorkspacesDownloadFileInputSchema = WorkspaceFile;
export const WorkspacesDeleteFileInputSchema = WorkspaceFile;
export const WorkspacesUploadFileInputSchema = z
	.object({
		id: Uuid.describe('Workspace id'),
		file: FileInputSchema,
		allowOverrides: z
			.boolean()
			.optional()
			.describe(
				'false refuses the upload when a file with this name exists. By default it is replaced',
			),
	})
	.strict();

export const BrowserUseEndpointInputSchemas = {
	browsersCreate: BrowsersCreateInputSchema,
	browsersGet: BrowsersGetInputSchema,
	browsersList: BrowsersListInputSchema,
	browsersStop: BrowsersStopInputSchema,
	profilesCreate: ProfilesCreateInputSchema,
	profilesGet: ProfilesGetInputSchema,
	profilesList: ProfilesListInputSchema,
	profilesUpdate: ProfilesUpdateInputSchema,
	profilesDelete: ProfilesDeleteInputSchema,
	runsCreate: RunsCreateInputSchema,
	runsGet: RunsGetInputSchema,
	runsGetStatus: RunsStatusInputSchema,
	runsCancel: RunsCancelInputSchema,
	browsersListDownloads: BrowsersListDownloadsInputSchema,
	browsersDownloadFile: BrowsersDownloadFileInputSchema,
	runsList: RunsListInputSchema,
	runsListEvents: RunsListEventsInputSchema,
	runsListAttachments: RunsListAttachmentsInputSchema,
	sessionsList: SessionsListInputSchema,
	sessionsGet: SessionId,
	sessionsUpdate: SessionsUpdateInputSchema,
	sessionsDelete: SessionId,
	sessionsGetCost: SessionId,
	sessionsGetCostCap: SessionId,
	sessionsUpdateCostCap: SessionsUpdateCostCapInputSchema,
	sessionsQueueMessage: SessionsQueueMessageInputSchema,
	sessionsListQueue: SessionId,
	sessionsGetQueuedMessage: SessionMessageId,
	sessionsCancelQueuedMessage: SessionMessageId,
	sessionsGetShare: SessionId,
	sessionsCreateShare: SessionId,
	sessionsUpdateShare: SessionsUpdateShareInputSchema,
	workspacesCreate: WorkspacesCreateInputSchema,
	workspacesGet: Id,
	workspacesUpdate: WorkspacesUpdateInputSchema,
	workspacesDelete: Id,
	workspacesGetSize: Id,
	workspacesListFiles: WorkspacesListFilesInputSchema,
	workspacesUploadFile: WorkspacesUploadFileInputSchema,
	workspacesDownloadFile: WorkspacesDownloadFileInputSchema,
	workspacesDeleteFile: WorkspacesDeleteFileInputSchema,
} as const; // as is necessary: this must stay a literal. A wider type is not practical.

export type BrowserUseEndpointInputs = {
	[K in keyof typeof BrowserUseEndpointInputSchemas]: z.input<
		(typeof BrowserUseEndpointInputSchemas)[K]
	>;
};

export const BrowsersCreateOutputSchema = BrowserUseBrowser;
export const BrowsersGetOutputSchema = BrowserUseBrowser;
export const BrowsersStopOutputSchema = BrowserUseBrowser;
export const RunsCreateOutputSchema = RunCreated;
export const RunsGetOutputSchema = RunSummary;
export const RunsStatusOutputSchema = RunStatusBody;
export const RunsCancelOutputSchema = RunSummary;

export const ProfilesCreateOutputSchema = BrowserUseProfile;
export const ProfilesGetOutputSchema = BrowserUseProfile;
export const ProfilesUpdateOutputSchema = BrowserUseProfile;
export const ProfilesDeleteOutputSchema = z.object({
	id: z.string(),
	deleted: z.boolean(),
});
export const ProfilesListOutputSchema = z
	.object({
		items: z.array(BrowserUseProfile),
		totalItems: z.number().int(),
		pageNumber: z.number().int(),
		pageSize: z.number().int(),
	})
	.loose();

export const BrowsersListOutputSchema = z
	.object({
		items: z.array(BrowserUseBrowser),
		totalItems: z.number().int(),
		pageNumber: z.number().int(),
		pageSize: z.number().int(),
	})
	.loose();

const Page = {
	nextCursor: z.string().nullable().optional(),
	hasMore: z.boolean().optional(),
};
const FilePage = z.object({ files: z.array(StoredFile), ...Page }).loose();
const SessionDeleted = z.object({
	sessionId: z.string(),
	deleted: z.boolean(),
});
const Deleted = z.object({ id: z.string(), deleted: z.boolean() });

export const UploadGrants = z
	.object({
		files: z.array(
			z
				.object({
					id: z.string(),
					name: z.string(),
					storedName: z.string(),
					path: z.string(),
					willOverride: z.boolean(),
					uploadUrl: z.string(),
				})
				.loose(),
		),
	})
	.loose();

export const BrowserUseEndpointOutputSchemas = {
	browsersCreate: BrowserUseBrowser,
	browsersGet: BrowserUseBrowser,
	browsersList: BrowsersListOutputSchema,
	browsersStop: BrowserUseBrowser,
	profilesCreate: BrowserUseProfile,
	profilesGet: BrowserUseProfile,
	profilesList: ProfilesListOutputSchema,
	profilesUpdate: BrowserUseProfile,
	profilesDelete: ProfilesDeleteOutputSchema,
	runsCreate: RunCreated,
	runsGet: RunSummary,
	runsGetStatus: RunStatusBody,
	runsCancel: RunSummary,
	browsersListDownloads: FilePage,
	browsersDownloadFile: FileOutputSchema,
	runsList: z.object({ runs: z.array(RunSummary), ...Page }).loose(),
	runsListEvents: z
		.object({
			events: z.array(RunEvent),
			nextAfter: z.number().int().nullable().optional(),
			hasMore: z.boolean().optional(),
		})
		.loose(),
	runsListAttachments: z
		.object({ attachments: z.array(RunAttachment) })
		.loose(),
	sessionsList: z.object({ sessions: z.array(SessionInfo), ...Page }).loose(),
	sessionsGet: SessionInfo,
	sessionsUpdate: SessionInfo,
	sessionsDelete: SessionDeleted,
	sessionsGetCost: z
		.object({
			sessionId: z.string(),
			numRuns: z.number().int(),
			llmCostUsd: z.string(),
			searchCostUsd: z.string(),
			browserCostUsd: z.string(),
			proxyCostUsd: z.string(),
			proxyUsedMb: z.string(),
			totalCostUsd: z.string(),
		})
		.loose(),
	sessionsGetCostCap: z
		.object({
			sessionId: z.string(),
			spentUsd: z.string(),
			maxCostUsd: z.string().nullable(),
			budgetScope: z.string(),
		})
		.loose(),
	sessionsUpdateCostCap: z
		.object({ sessionId: z.string(), maxCostUsd: z.string() })
		.loose(),
	sessionsQueueMessage: QueuedMessage,
	sessionsListQueue: z
		.object({
			queue: z.array(QueuedMessage),
			steeringCutoffs: z
				.array(
					z.object({ sourceRunId: z.string(), createdAt: z.string() }).loose(),
				)
				.optional(),
		})
		.loose(),
	sessionsGetQueuedMessage: QueuedMessage,
	sessionsCancelQueuedMessage: QueuedMessage,
	sessionsGetShare: SessionShare.nullable(),
	sessionsCreateShare: SessionShare,
	sessionsUpdateShare: SessionShare,
	workspacesCreate: WorkspaceInfo,
	workspacesGet: WorkspaceInfo,
	workspacesUpdate: WorkspaceInfo,
	workspacesDelete: Deleted,
	workspacesGetSize: z
		.object({ usedBytes: z.number(), maxBytes: z.number() })
		.loose(),
	workspacesListFiles: FilePage,
	workspacesUploadFile: z.object({
		id: z
			.string()
			.describe(
				'Pass it in attachedFileIds of runs.create to show the file to that run',
			),
		path: z.string(),
		size: z.number(),
		replaced: z.boolean().describe('A file with this name was there before'),
	}),
	workspacesDownloadFile: FileOutputSchema,
	workspacesDeleteFile: z.object({ path: z.string(), deleted: z.boolean() }),
} as const; // as is necessary: this must stay a literal. A wider type is not practical.

export type BrowserUseEndpointOutputs = {
	[K in keyof typeof BrowserUseEndpointOutputSchemas]: z.infer<
		(typeof BrowserUseEndpointOutputSchemas)[K]
	>;
};
