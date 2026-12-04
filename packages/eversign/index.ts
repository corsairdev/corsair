import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { EversignContext } from './context';
import {
	bulkJobsCreate,
	bulkJobsGet,
	bulkJobsGetStatus,
	bulkJobsList,
	bulkJobsListDocuments,
	bulkSendingGetBlankCsv,
	bulkSendingValidateCsv,
	businessEmailsCreate,
	businessEmailsDelete,
	businessEmailsGet,
	businessEmailsList,
	businessEmailsSendVerification,
	businessEmailsVerify,
	businessesList,
	documentsAuditLog,
	documentsCancel,
	documentsCreate,
	documentsDelete,
	documentsDownloadFinal,
	documentsDownloadOriginal,
	documentsGet,
	documentsList,
	documentsReassignSigner,
	documentsSendReminder,
	documentsTrash,
	documentsUseTemplate,
	filesUpload,
	templatesCreate,
	templatesList,
} from './endpoints';
import type { EversignOperationName } from './endpoints/types';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { EversignSchema } from './schema';
import {
	eversignWebhookSchemas,
	eversignWebhooksNested,
	matchEversignWebhook,
} from './webhooks';

export type { EversignContext };
export {
	EndpointInputSchemas,
	EndpointOutputSchemas,
	type EversignInputs,
	type EversignOperationName,
	type EversignOutputs,
} from './endpoints/types';
export {
	EVERSIGN_EVENT_MAX_AGE_SECONDS,
	EVERSIGN_WEBHOOK_EVENTS,
	type EversignWebhookDelivery,
	type EversignWebhookEvent,
	EversignWebhookEventSchema,
	EversignWebhookResultSchema,
	eversignEventHash,
	verifyEversignEventHash,
} from './webhooks';

const endpointsNested = {
	businesses: { list: businessesList },
	documents: {
		create: documentsCreate,
		useTemplate: documentsUseTemplate,
		get: documentsGet,
		list: documentsList,
		sendReminder: documentsSendReminder,
		reassignSigner: documentsReassignSigner,
		cancel: documentsCancel,
		trash: documentsTrash,
		delete: documentsDelete,
		downloadOriginal: documentsDownloadOriginal,
		downloadFinal: documentsDownloadFinal,
		auditLog: documentsAuditLog,
	},
	templates: { create: templatesCreate, list: templatesList },
	files: { upload: filesUpload },
	bulkSending: {
		getBlankCsv: bulkSendingGetBlankCsv,
		validateCsv: bulkSendingValidateCsv,
	},
	bulkJobs: {
		create: bulkJobsCreate,
		get: bulkJobsGet,
		getStatus: bulkJobsGetStatus,
		listDocuments: bulkJobsListDocuments,
		list: bulkJobsList,
	},
	businessEmails: {
		list: businessEmailsList,
		create: businessEmailsCreate,
		get: businessEmailsGet,
		delete: businessEmailsDelete,
		sendVerification: businessEmailsSendVerification,
		verify: businessEmailsVerify,
	},
} as const;

const names = Object.keys(EndpointInputSchemas) as EversignOperationName[];

export const endpointSchemas = Object.fromEntries(
	names.map((name) => [
		name,
		{ input: EndpointInputSchemas[name], output: EndpointOutputSchemas[name] },
	]),
) as {
	[K in EversignOperationName]: {
		input: (typeof EndpointInputSchemas)[K];
		output: (typeof EndpointOutputSchemas)[K];
	};
} satisfies RequiredPluginEndpointSchemas<typeof endpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

const endpointMeta = {
	'businesses.list': read('List the businesses on the account.'),
	'documents.create': destructive(
		'Create a document and send it to its signers by email (unless isDraft, or embeddedSigningEnabled without deliverEmail). Sandbox mode makes it a non-binding test; production documents count against the plan quota.',
	),
	'documents.useTemplate': destructive(
		'Create a document from a template and send it to the signers given for its roles.',
	),
	'documents.get': read(
		'Get a document or template: status, signers (with embedded signing URLs), files, fields and log.',
	),
	'documents.list': read(
		'List documents by status: all, my_action_required, waiting_for_others, completed, drafts or cancelled.',
	),
	'documents.sendReminder': destructive('Email a signer a reminder.'),
	'documents.reassignSigner': destructive(
		'Replace a signer; the owner, the old and the new signer are emailed.',
	),
	'documents.cancel': destructive(
		'Cancel a pending document; signers can no longer sign it.',
	),
	'documents.trash': destructive('Move a document or template to the trash.'),
	'documents.delete': destructive(
		'Delete a document or template for good. Cancel a pending one and trash a completed or draft one first.',
	),
	'documents.downloadOriginal': read('Download the original PDF.'),
	'documents.downloadFinal': read(
		'Download the signed PDF, optionally with the audit trail, or only its URL. Fails until the document is completed.',
	),
	'documents.auditLog': read("A document's audit log, oldest event first."),
	'templates.create': write('Create a template with signer roles and fields.'),
	'templates.list': read('List templates, archived templates or drafts.'),
	'files.upload': write(
		'Upload a file; its file_id can be used in documents for 30 days.',
	),
	'bulkSending.getBlankCsv': read(
		"A template's blank bulk-sending CSV (headers to fill).",
	),
	'bulkSending.validateCsv': read(
		'Check a filled bulk-sending CSV; returns the rows for bulkJobs.create or the problems.',
	),
	'bulkJobs.create': destructive(
		'Create and send up to 250 documents from a template; each counts against the API quota and may bill overages.',
	),
	'bulkJobs.get': read('Get a bulk job.'),
	'bulkJobs.getStatus': read(
		"A bulk job's counts of completed, cancelled and in-progress documents.",
	),
	'bulkJobs.listDocuments': read("List a bulk job's documents."),
	'bulkJobs.list': read('List bulk jobs.'),
	'businessEmails.list': read(
		'List business emails (custom requester addresses) and whether they are verified.',
	),
	'businessEmails.create': write(
		'Add a custom requester email address (unverified until confirmed).',
	),
	'businessEmails.get': read('Get a business email.'),
	'businessEmails.delete': destructive('Remove a business email.'),
	'businessEmails.sendVerification': destructive(
		'Email a verification code to a business email address.',
	),
	'businessEmails.verify': write(
		'Submit the verification code from that email.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof endpointsNested>;

const webhookSchemas =
	eversignWebhookSchemas satisfies RequiredPluginWebhookSchemas<
		typeof eversignWebhooksNested
	>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const authConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type EversignPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	/** Business to act in when a call gives none; else the primary business. */
	businessId?: number;
	/** Create documents and templates in sandbox mode unless a call says otherwise. */
	sandbox?: boolean;
	hooks?: InternalEversignPlugin['hooks'];
	webhookHooks?: InternalEversignPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpointsNested>;
};

export type EversignKeyBuilderContext =
	KeyBuilderContext<EversignPluginOptions>;

export type BaseEversignPlugin<T extends EversignPluginOptions> = CorsairPlugin<
	'eversign',
	typeof EversignSchema,
	typeof endpointsNested,
	typeof eversignWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalEversignPlugin = BaseEversignPlugin<EversignPluginOptions>;
export type ExternalEversignPlugin<T extends EversignPluginOptions> =
	BaseEversignPlugin<T>;

export function eversign<const T extends EversignPluginOptions>(
	incomingOptions: EversignPluginOptions & T = {} as EversignPluginOptions & T,
): ExternalEversignPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'eversign',
		authConfig,
		schema: EversignSchema,
		options,
		hooks: options.hooks,
		endpoints: endpointsNested,
		webhooks: eversignWebhooksNested,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		pluginWebhookMatcher: matchEversignWebhook,
		endpointMeta,
		endpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		// Event hashes are keyed with the API key, so one key serves both.
		keyBuilder: async (ctx: EversignKeyBuilderContext, _source) => {
			if (options.key) return options.key;
			const key =
				ctx.authType === 'api_key' ? await ctx.keys.get_api_key() : null;
			if (!key) throw new AuthMissingError('eversign', 'api_key');
			return key;
		},
	} satisfies InternalEversignPlugin;
}
