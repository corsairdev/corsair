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
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { GranolaContext } from './context';
import {
	foldersList,
	legalHoldsAddCustodians,
	legalHoldsCreate,
	legalHoldsGet,
	legalHoldsList,
	legalHoldsListCustodians,
	legalHoldsRelease,
	legalHoldsRemoveCustodian,
	legalHoldsUpdate,
	notesDelete,
	notesGet,
	notesList,
	notesSearch,
	spacesList,
	transcriptsDelete,
	transcriptsGet,
	transcriptsSearch,
	webhookEndpointsCreate,
	webhookEndpointsDelete,
	webhookEndpointsList,
	webhookEndpointsUpdate,
	workspaceAnalytics,
	workspaceAuditEvents,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GranolaSchema } from './schema';
import {
	granolaWebhookSchemas,
	granolaWebhooksNested,
	matchGranolaWebhook,
} from './webhooks';

export type { GranolaContext };
export type {
	GranolaEndpointInputs,
	GranolaEndpointOutputs,
	GranolaOperationId,
} from './endpoints/types';
export { GranolaSchema } from './schema';
export type { GranolaWebhookPayload, GranolaWebhookTopic } from './webhooks';
export { verifyGranolaSignature } from './webhooks';

const granolaEndpointsNested = {
	workspace: {
		analytics: workspaceAnalytics,
		auditEvents: workspaceAuditEvents,
	},
	notes: {
		list: notesList,
		get: notesGet,
		delete: notesDelete,
		search: notesSearch,
	},
	transcripts: {
		get: transcriptsGet,
		delete: transcriptsDelete,
		search: transcriptsSearch,
	},
	folders: {
		list: foldersList,
	},
	spaces: {
		list: spacesList,
	},
	webhookEndpoints: {
		create: webhookEndpointsCreate,
		list: webhookEndpointsList,
		update: webhookEndpointsUpdate,
		delete: webhookEndpointsDelete,
	},
	legalHolds: {
		create: legalHoldsCreate,
		list: legalHoldsList,
		get: legalHoldsGet,
		update: legalHoldsUpdate,
		release: legalHoldsRelease,
		addCustodians: legalHoldsAddCustodians,
		listCustodians: legalHoldsListCustodians,
		removeCustodian: legalHoldsRemoveCustodian,
	},
} as const;

export const granolaEndpointSchemas = {
	'workspace.analytics': {
		input: EndpointInputSchemas['workspace.analytics'],
		output: EndpointOutputSchemas['workspace.analytics'],
	},
	'notes.list': {
		input: EndpointInputSchemas['notes.list'],
		output: EndpointOutputSchemas['notes.list'],
	},
	'notes.get': {
		input: EndpointInputSchemas['notes.get'],
		output: EndpointOutputSchemas['notes.get'],
	},
	'notes.delete': {
		input: EndpointInputSchemas['notes.delete'],
		output: EndpointOutputSchemas['notes.delete'],
	},
	'transcripts.get': {
		input: EndpointInputSchemas['transcripts.get'],
		output: EndpointOutputSchemas['transcripts.get'],
	},
	'transcripts.delete': {
		input: EndpointInputSchemas['transcripts.delete'],
		output: EndpointOutputSchemas['transcripts.delete'],
	},
	'folders.list': {
		input: EndpointInputSchemas['folders.list'],
		output: EndpointOutputSchemas['folders.list'],
	},
	'spaces.list': {
		input: EndpointInputSchemas['spaces.list'],
		output: EndpointOutputSchemas['spaces.list'],
	},
	'workspace.auditEvents': {
		input: EndpointInputSchemas['workspace.auditEvents'],
		output: EndpointOutputSchemas['workspace.auditEvents'],
	},
	'webhookEndpoints.create': {
		input: EndpointInputSchemas['webhookEndpoints.create'],
		output: EndpointOutputSchemas['webhookEndpoints.create'],
	},
	'webhookEndpoints.list': {
		input: EndpointInputSchemas['webhookEndpoints.list'],
		output: EndpointOutputSchemas['webhookEndpoints.list'],
	},
	'webhookEndpoints.update': {
		input: EndpointInputSchemas['webhookEndpoints.update'],
		output: EndpointOutputSchemas['webhookEndpoints.update'],
	},
	'webhookEndpoints.delete': {
		input: EndpointInputSchemas['webhookEndpoints.delete'],
		output: EndpointOutputSchemas['webhookEndpoints.delete'],
	},
	'legalHolds.create': {
		input: EndpointInputSchemas['legalHolds.create'],
		output: EndpointOutputSchemas['legalHolds.create'],
	},
	'legalHolds.list': {
		input: EndpointInputSchemas['legalHolds.list'],
		output: EndpointOutputSchemas['legalHolds.list'],
	},
	'legalHolds.get': {
		input: EndpointInputSchemas['legalHolds.get'],
		output: EndpointOutputSchemas['legalHolds.get'],
	},
	'legalHolds.update': {
		input: EndpointInputSchemas['legalHolds.update'],
		output: EndpointOutputSchemas['legalHolds.update'],
	},
	'legalHolds.release': {
		input: EndpointInputSchemas['legalHolds.release'],
		output: EndpointOutputSchemas['legalHolds.release'],
	},
	'legalHolds.addCustodians': {
		input: EndpointInputSchemas['legalHolds.addCustodians'],
		output: EndpointOutputSchemas['legalHolds.addCustodians'],
	},
	'legalHolds.listCustodians': {
		input: EndpointInputSchemas['legalHolds.listCustodians'],
		output: EndpointOutputSchemas['legalHolds.listCustodians'],
	},
	'legalHolds.removeCustodian': {
		input: EndpointInputSchemas['legalHolds.removeCustodian'],
		output: EndpointOutputSchemas['legalHolds.removeCustodian'],
	},
	'notes.search': {
		input: EndpointInputSchemas['notes.search'],
		output: EndpointOutputSchemas['notes.search'],
	},
	'transcripts.search': {
		input: EndpointInputSchemas['transcripts.search'],
		output: EndpointOutputSchemas['transcripts.search'],
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof granolaEndpointsNested
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const granolaEndpointMeta = {
	'workspace.analytics': read(
		"Usage snapshot of the workspace's current members over the last 30, 90 or 120 days. Needs an analytics API key. include_users=true adds a page of members with their activity counts.",
	),
	'notes.list': read(
		'List the notes the key can read, newest first, with filters for creation and update dates, folder and space. Only notes with a generated summary are listed. Page with cursor while hasMore is true.',
	),
	'notes.get': read(
		'Get one note: its AI summary (text and Markdown), private notes, attendees, calendar event, folders and attachments. Pass include="transcript" to add the transcript; a very long one returns TRANSCRIPT_TOO_LARGE, so read it with transcripts.get.',
	),
	'notes.delete': destructive(
		'Move a note to the trash, as deleting it in Granola does. permanent=true deletes it now with its transcript and attachments, which cannot be undone. Needs a key with the delete permission.',
	),
	'transcripts.get': read(
		'Read a meeting transcript in pages, each line with its speaker and start and end time. Pass from_time (for example an excerpt start_time from transcripts.search) to start partway through.',
	),
	'transcripts.delete': destructive(
		"Permanently delete a note's transcript; the note and its summary stay. Cannot be undone.",
	),
	'folders.list': read(
		'Lists the folders the API key can read, ordered by name.',
	),
	'spaces.list': read(
		'Lists the spaces the API key can access, ordered by name.',
	),
	'workspace.auditEvents': read(
		"List the workspace's audit events, newest first, filtered by action or date. Needs an Audit API key.",
	),
	'webhookEndpoints.create': write(
		'Register an HTTPS URL to receive note events (note.generated, note.edited, note.access_granted). The signing secret is returned only in this response.',
	),
	'webhookEndpoints.list': read(
		'Lists the webhook endpoints the API key can manage, oldest first. A Workspace API key limited to selected spaces only lists endpoints created with that exact key. An unrestricted Workspace API key can also list endpoints created by other keys in the same workspace.',
	),
	'webhookEndpoints.update': write(
		"Changes an endpoint's URL, scopes, events, folder filter or enabled state. Fields you leave out stay as they are. A space-limited Workspace API key can only update endpoints created with that exact key. A workspace-managed endpoint keeps its creating key's space limits, regardless of which authorized key edits it.",
	),
	'webhookEndpoints.delete': destructive(
		'Delete a webhook endpoint; Granola stops sending it events at once.',
	),
	'legalHolds.create': write(
		"Places a named legal hold on custodians in your workspace. Granola preserves a custodian's notes, transcripts and attachments while any hold covering them is active. Custodians see no change in the product.",
	),
	'legalHolds.list': read(
		'Lists every legal hold in your workspace, newest first. Released holds are returned alongside active ones, each carrying `released_at`.',
	),
	'legalHolds.get': read(
		'Returns one legal hold. A released hold is still returned, carrying `released_at`.',
	),
	'legalHolds.update': destructive(
		"Rename or re-describe a hold, or widen or narrow its workspace-wide coverage. Narrowing ends this hold's preservation for members it covered only through that coverage, so the operation is destructive: in cautious permission mode it waits for approval, and strict mode refuses it. The custodians the hold names are never touched. A released hold cannot be updated.",
	),
	'legalHolds.release': destructive(
		"Release a legal hold, ending its preservation of the custodians' notes. Release is final: there is no un-release, and a reopened matter needs a new hold.",
	),
	'legalHolds.addCustodians': write(
		"Names users on a hold, by email or by Granola user id. Idempotent: the response carries the request's full resolved set, whether each entry was newly added or already present.",
	),
	'legalHolds.listCustodians': read(
		'Lists the users a hold names, oldest first. Removed custodians are returned alongside active ones, each carrying `removed_at`.',
	),
	'legalHolds.removeCustodian': destructive(
		"Remove a custodian from a hold, so this hold no longer preserves that person's notes. The entry stays listed with removed_at.",
	),
	'notes.search': read(
		'Search notes by keywords in titles and summaries, or filter by participant (name, email, company or domain on the invite), folder, space or date. Private notes and transcripts are not searched.',
	),
	'transcripts.search': read(
		'Search meeting transcripts for where something was said. Each result is a note with up to two short excerpts; pass an excerpt start_time to transcripts.get as from_time to read on from there.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof granolaEndpointsNested>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const granolaAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type GranolaPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Granola API key (grn_..., Settings > Connectors > API keys in the desktop app; Business and Enterprise plans), sent as a Bearer token. A personal key reads the notes its scopes allow; a workspace key reads the spaces it was limited to. */
	key?: string;
	/**
	 * The account's webhook signing secret. Left out, the plugin reads the
	 * stored webhook_signature.
	 */
	webhookSecret?: string;
	webhookHooks?: InternalGranolaPlugin['webhookHooks'];
	hooks?: InternalGranolaPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof granolaEndpointsNested>;
};

export type GranolaKeyBuilderContext = KeyBuilderContext<GranolaPluginOptions>;

export type BaseGranolaPlugin<T extends GranolaPluginOptions> = CorsairPlugin<
	'granola',
	typeof GranolaSchema,
	typeof granolaEndpointsNested,
	typeof granolaWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalGranolaPlugin = BaseGranolaPlugin<GranolaPluginOptions>;
export type ExternalGranolaPlugin<T extends GranolaPluginOptions> =
	BaseGranolaPlugin<T>;

export function granola<const T extends GranolaPluginOptions>(
	// Safe: every option is optional, so an empty object satisfies the type.
	incomingOptions: GranolaPluginOptions & T = {} as GranolaPluginOptions & T,
): ExternalGranolaPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'granola',
		authConfig: granolaAuthConfig,
		schema: GranolaSchema,
		options,
		hooks: options.hooks,
		endpoints: granolaEndpointsNested,
		webhooks: granolaWebhooksNested,
		webhookSchemas: granolaWebhookSchemas,
		webhookHooks: options.webhookHooks,
		pluginWebhookMatcher: matchGranolaWebhook,
		endpointMeta: granolaEndpointMeta,
		endpointSchemas: granolaEndpointSchemas,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error and
			// DEFAULT matches everything, so DEFAULT stays last.
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: GranolaKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (options.webhookSecret) return options.webhookSecret;
				const secret = await ctx.keys.get_webhook_signature();
				if (!secret) throw new AuthMissingError('granola', 'webhook_signature');
				return secret;
			}
			if (options.key) return options.key;
			if (ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('granola', 'api_key');
				return key;
			}
			throw new AuthMissingError('granola', 'api_key');
		},
	} satisfies InternalGranolaPlugin;
}
