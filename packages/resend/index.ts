import type {
	BindEndpoints,
	BindWebhooks,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	CorsairWebhook,
	KeyBuilderContext,
	OAuthConfig,
	PickAuth,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { Contacts, Domains, Emails } from './endpoints';
import {
	resendGeneratedEndpointMeta,
	resendGeneratedEndpointSchemas,
	resendGeneratedEndpointsNested,
} from './endpoints/generated/catalog';
import type {
	ResendEndpointInputs,
	ResendEndpointOutputs,
} from './endpoints/types';
import {
	ResendEndpointInputSchemas,
	ResendEndpointOutputSchemas,
} from './endpoints/types';
import { ResendSchema } from './schema';
import type {
	ContactCreatedEvent,
	ContactDeletedEvent,
	ContactUpdatedEvent,
	DomainCreatedEvent,
	DomainDeletedEvent,
	DomainUpdatedEvent,
	EmailBouncedEvent,
	EmailClickedEvent,
	EmailComplainedEvent,
	EmailDeliveredEvent,
	EmailFailedEvent,
	EmailOpenedEvent,
	EmailReceivedEvent,
	EmailScheduledEvent,
	EmailSentEvent,
	EmailSuppressedEvent,
	ResendWebhookOutputs,
} from './webhooks';
import { ContactWebhooks, DomainWebhooks, EmailWebhooks } from './webhooks';
import { matchResendTenantWebhook } from './webhooks/tenant-matcher';
import {
	ContactCreatedEventSchema,
	ContactDeletedEventSchema,
	ContactUpdatedEventSchema,
	DomainCreatedEventSchema,
	DomainDeletedEventSchema,
	DomainUpdatedEventSchema,
	EmailBouncedEventSchema,
	EmailClickedEventSchema,
	EmailComplainedEventSchema,
	EmailDeliveredEventSchema,
	EmailFailedEventSchema,
	EmailOpenedEventSchema,
	EmailReceivedEventSchema,
	EmailScheduledEventSchema,
	EmailSentEventSchema,
	EmailSuppressedEventSchema,
} from './webhooks/types';

export type ResendPluginOptions = {
	/**
	 * `api_key`: a key from the Resend dashboard. `managed`: sign in with Resend
	 * through Corsair. `oauth_2`: sign in through your own Resend OAuth client.
	 */
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** An API key. Read for `api_key` only. */
	key?: string;
	webhookSecret?: string;
	hooks?: InternalResendPlugin['hooks'];
	webhookHooks?: InternalResendPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	/**
	 * Permission configuration for the Resend plugin.
	 * Controls what the AI agent is allowed to do.
	 * Overrides use dot-notation paths from the Resend endpoint tree — invalid paths are type errors.
	 */
	permissions?: PluginPermissionsConfig<typeof resendEndpointsNested>;
};

export type ResendContext = CorsairPluginContext<
	typeof ResendSchema,
	ResendPluginOptions
>;
export type ResendKeyBuilderContext = KeyBuilderContext<ResendPluginOptions>;

export type ResendBoundEndpoints = BindEndpoints<typeof resendEndpointsNested>;

type ResendEndpoint<K extends keyof ResendEndpointOutputs> = CorsairEndpoint<
	ResendContext,
	ResendEndpointInputs[K],
	ResendEndpointOutputs[K]
>;

export type ResendEndpoints = {
	emailsSend: ResendEndpoint<'emailsSend'>;
	emailsGet: ResendEndpoint<'emailsGet'>;
	emailsList: ResendEndpoint<'emailsList'>;
	emailsBatch: ResendEndpoint<'emailsBatch'>;
	emailsCancel: ResendEndpoint<'emailsCancel'>;
	domainsCreate: ResendEndpoint<'domainsCreate'>;
	domainsGet: ResendEndpoint<'domainsGet'>;
	domainsList: ResendEndpoint<'domainsList'>;
	domainsDelete: ResendEndpoint<'domainsDelete'>;
	domainsVerify: ResendEndpoint<'domainsVerify'>;
	contactsCreate: ResendEndpoint<'contactsCreate'>;
	contactsGet: ResendEndpoint<'contactsGet'>;
	contactsList: ResendEndpoint<'contactsList'>;
	contactsUpdate: ResendEndpoint<'contactsUpdate'>;
	contactsDelete: ResendEndpoint<'contactsDelete'>;
};

type ResendWebhook<
	K extends keyof ResendWebhookOutputs,
	TEvent,
> = CorsairWebhook<ResendContext, TEvent, ResendWebhookOutputs[K]>;

export type ResendWebhooks = {
	emailSent: ResendWebhook<'emailSent', EmailSentEvent>;
	emailDelivered: ResendWebhook<'emailDelivered', EmailDeliveredEvent>;
	emailBounced: ResendWebhook<'emailBounced', EmailBouncedEvent>;
	emailOpened: ResendWebhook<'emailOpened', EmailOpenedEvent>;
	emailClicked: ResendWebhook<'emailClicked', EmailClickedEvent>;
	emailComplained: ResendWebhook<'emailComplained', EmailComplainedEvent>;
	emailFailed: ResendWebhook<'emailFailed', EmailFailedEvent>;
	emailReceived: ResendWebhook<'emailReceived', EmailReceivedEvent>;
	emailScheduled: ResendWebhook<'emailScheduled', EmailScheduledEvent>;
	emailSuppressed: ResendWebhook<'emailSuppressed', EmailSuppressedEvent>;
	domainCreated: ResendWebhook<'domainCreated', DomainCreatedEvent>;
	domainUpdated: ResendWebhook<'domainUpdated', DomainUpdatedEvent>;
	domainDeleted: ResendWebhook<'domainDeleted', DomainDeletedEvent>;
	contactCreated: ResendWebhook<'contactCreated', ContactCreatedEvent>;
	contactUpdated: ResendWebhook<'contactUpdated', ContactUpdatedEvent>;
	contactDeleted: ResendWebhook<'contactDeleted', ContactDeletedEvent>;
};

export type ResendBoundWebhooks = BindWebhooks<ResendWebhooks>;

const handWrittenEndpointsNested = {
	emails: {
		send: Emails.send,
		get: Emails.get,
		list: Emails.list,
		batch: Emails.batch,
		cancel: Emails.cancel,
	},
	domains: {
		create: Domains.create,
		get: Domains.get,
		list: Domains.list,
		delete: Domains.delete,
		verify: Domains.verify,
	},
	contacts: {
		create: Contacts.create,
		get: Contacts.get,
		list: Contacts.list,
		update: Contacts.update,
		delete: Contacts.delete,
	},
} as const;

// The rest of Resend's API, generated from its OpenAPI description
// (endpoints/generated). A route a hand-written operation already calls is not
// generated again, so those 15 keep their names, inputs and local tables.
const generated = resendGeneratedEndpointsNested;
const legacy = handWrittenEndpointsNested;
const resendEndpointsNested = {
	...generated,
	...legacy,
	emails: { ...generated.emails, ...legacy.emails },
	domains: { ...generated.domains, ...legacy.domains },
	contacts: { ...generated.contacts, ...legacy.contacts },
} as const;

export const resendEndpointSchemas = {
	...resendGeneratedEndpointSchemas,
	'emails.send': {
		input: ResendEndpointInputSchemas.emailsSend,
		output: ResendEndpointOutputSchemas.emailsSend,
	},
	'emails.get': {
		input: ResendEndpointInputSchemas.emailsGet,
		output: ResendEndpointOutputSchemas.emailsGet,
	},
	'emails.list': {
		input: ResendEndpointInputSchemas.emailsList,
		output: ResendEndpointOutputSchemas.emailsList,
	},
	'emails.batch': {
		input: ResendEndpointInputSchemas.emailsBatch,
		output: ResendEndpointOutputSchemas.emailsBatch,
	},
	'emails.cancel': {
		input: ResendEndpointInputSchemas.emailsCancel,
		output: ResendEndpointOutputSchemas.emailsCancel,
	},
	'domains.create': {
		input: ResendEndpointInputSchemas.domainsCreate,
		output: ResendEndpointOutputSchemas.domainsCreate,
	},
	'domains.get': {
		input: ResendEndpointInputSchemas.domainsGet,
		output: ResendEndpointOutputSchemas.domainsGet,
	},
	'domains.list': {
		input: ResendEndpointInputSchemas.domainsList,
		output: ResendEndpointOutputSchemas.domainsList,
	},
	'domains.delete': {
		input: ResendEndpointInputSchemas.domainsDelete,
		output: ResendEndpointOutputSchemas.domainsDelete,
	},
	'domains.verify': {
		input: ResendEndpointInputSchemas.domainsVerify,
		output: ResendEndpointOutputSchemas.domainsVerify,
	},
	'contacts.create': {
		input: ResendEndpointInputSchemas.contactsCreate,
		output: ResendEndpointOutputSchemas.contactsCreate,
	},
	'contacts.get': {
		input: ResendEndpointInputSchemas.contactsGet,
		output: ResendEndpointOutputSchemas.contactsGet,
	},
	'contacts.list': {
		input: ResendEndpointInputSchemas.contactsList,
		output: ResendEndpointOutputSchemas.contactsList,
	},
	'contacts.update': {
		input: ResendEndpointInputSchemas.contactsUpdate,
		output: ResendEndpointOutputSchemas.contactsUpdate,
	},
	'contacts.delete': {
		input: ResendEndpointInputSchemas.contactsDelete,
		output: ResendEndpointOutputSchemas.contactsDelete,
	},
} as const;

const resendWebhooksNested = {
	emails: {
		sent: EmailWebhooks.sent,
		delivered: EmailWebhooks.delivered,
		bounced: EmailWebhooks.bounced,
		opened: EmailWebhooks.opened,
		clicked: EmailWebhooks.clicked,
		complained: EmailWebhooks.complained,
		failed: EmailWebhooks.failed,
		received: EmailWebhooks.received,
		scheduled: EmailWebhooks.scheduled,
		suppressed: EmailWebhooks.suppressed,
	},
	domains: {
		created: DomainWebhooks.created,
		updated: DomainWebhooks.updated,
		deleted: DomainWebhooks.deleted,
	},
	contacts: {
		created: ContactWebhooks.created,
		updated: ContactWebhooks.updated,
		deleted: ContactWebhooks.deleted,
	},
} as const;

const resendWebhookSchemas = {
	'emails.sent': {
		description: 'An email was accepted and sent',
		payload: EmailSentEventSchema,
		response: EmailSentEventSchema,
	},
	'emails.delivered': {
		description: 'An email was delivered to the recipient',
		payload: EmailDeliveredEventSchema,
		response: EmailDeliveredEventSchema,
	},
	'emails.bounced': {
		description: 'An email bounced and was not delivered',
		payload: EmailBouncedEventSchema,
		response: EmailBouncedEventSchema,
	},
	'emails.opened': {
		description: 'A recipient opened an email',
		payload: EmailOpenedEventSchema,
		response: EmailOpenedEventSchema,
	},
	'emails.clicked': {
		description: 'A recipient clicked a link in an email',
		payload: EmailClickedEventSchema,
		response: EmailClickedEventSchema,
	},
	'emails.complained': {
		description: 'A recipient marked an email as spam',
		payload: EmailComplainedEventSchema,
		response: EmailComplainedEventSchema,
	},
	'emails.failed': {
		description: 'An email failed to send',
		payload: EmailFailedEventSchema,
		response: EmailFailedEventSchema,
	},
	'emails.received': {
		description: 'An inbound email was received',
		payload: EmailReceivedEventSchema,
		response: EmailReceivedEventSchema,
	},
	'emails.scheduled': {
		description: 'An email was scheduled to be sent',
		payload: EmailScheduledEventSchema,
		response: EmailScheduledEventSchema,
	},
	'emails.suppressed': {
		description: 'An email was suppressed',
		payload: EmailSuppressedEventSchema,
		response: EmailSuppressedEventSchema,
	},
	'domains.created': {
		description: 'A new sending domain was created',
		payload: DomainCreatedEventSchema,
		response: DomainCreatedEventSchema,
	},
	'domains.updated': {
		description: 'A sending domain was updated',
		payload: DomainUpdatedEventSchema,
		response: DomainUpdatedEventSchema,
	},
	'domains.deleted': {
		description: 'A sending domain was deleted',
		payload: DomainDeletedEventSchema,
		response: DomainDeletedEventSchema,
	},
	'contacts.created': {
		description: 'A new contact was created',
		payload: ContactCreatedEventSchema,
		response: ContactCreatedEventSchema,
	},
	'contacts.updated': {
		description: 'A contact was updated',
		payload: ContactUpdatedEventSchema,
		response: ContactUpdatedEventSchema,
	},
	'contacts.deleted': {
		description: 'A contact was deleted',
		payload: ContactDeletedEventSchema,
		response: ContactDeletedEventSchema,
	},
} as const;

const defaultAuthType = 'api_key' as const;

/**
 * Risk-level metadata for each Resend endpoint.
 * Used by the MCP server permission system to decide allow / deny / require_approval.
 */
const resendEndpointMeta = {
	...resendGeneratedEndpointMeta,
	// Sends a message: destructive (PLUGIN_PR_RULES R8), so cautious mode asks first.
	'emails.send': {
		riskLevel: 'destructive',
		description: 'Send an email to one or more recipients',
	},
	'emails.get': {
		riskLevel: 'read',
		description: 'Get info about a sent email',
	},
	'emails.list': { riskLevel: 'read', description: 'List sent emails' },
	// Sends a message: destructive (PLUGIN_PR_RULES R8), so cautious mode asks first.
	'emails.batch': {
		riskLevel: 'destructive',
		description: 'Send up to 100 emails in a single API call',
	},
	'emails.cancel': {
		riskLevel: 'write',
		description: 'Cancel a scheduled email',
	},
	'domains.create': {
		riskLevel: 'write',
		description: 'Add a new sending domain',
	},
	'domains.get': {
		riskLevel: 'read',
		description: 'Get info about a sending domain',
	},
	'domains.list': {
		riskLevel: 'read',
		description: 'List all sending domains',
	},
	'domains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a sending domain [DESTRUCTIVE · IRREVERSIBLE]',
	},
	'domains.verify': {
		riskLevel: 'write',
		description: 'Trigger DNS verification for a domain',
	},
	'contacts.create': {
		riskLevel: 'write',
		description: 'Create a new contact',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Get info about a contact',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'List all contacts',
	},
	'contacts.update': {
		riskLevel: 'write',
		description: 'Update an existing contact',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contact [DESTRUCTIVE · IRREVERSIBLE]',
	},
} satisfies RequiredPluginEndpointMeta<typeof resendEndpointsNested>;

export type BaseResendPlugin<T extends ResendPluginOptions> = CorsairPlugin<
	'resend',
	typeof ResendSchema,
	typeof resendEndpointsNested,
	typeof resendWebhooksNested,
	T,
	typeof defaultAuthType
>;

/**
 * We have to type the internal plugin separately from the external plugin
 * Because the internal plugin has to provide options for all possible auth methods
 * The external plugin has to provide options for the auth method the user has selected
 */
export type InternalResendPlugin = BaseResendPlugin<ResendPluginOptions>;

export type ExternalResendPlugin<T extends ResendPluginOptions> =
	BaseResendPlugin<T>;

/**
 * Sign in with Resend (OAuth 2.1, PKCE). `full_access` is the scope for every
 * route but sending; its tokens do what an API key with full access does.
 * https://resend.com/docs/guides/building-a-resend-oauth-client
 */
const RESEND_OAUTH = {
	providerName: 'Resend',
	authUrl: 'https://api.resend.com/oauth/authorize',
	tokenUrl: 'https://api.resend.com/oauth/token',
	scopes: ['full_access'],
	tokenAuthMethod: 'body',
	requiresRegisteredRedirect: true,
	pkce: true,
} satisfies OAuthConfig;

export function resend<const T extends ResendPluginOptions>(
	incomingOptions: ResendPluginOptions & T = {} as ResendPluginOptions & T,
): ExternalResendPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'resend',
		oauthConfig: RESEND_OAUTH,
		schema: ResendSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: resendEndpointsNested,
		webhooks: resendWebhooksNested,
		endpointMeta: resendEndpointMeta,
		endpointSchemas: resendEndpointSchemas,
		webhookSchemas: resendWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			const hasResendSignature =
				'svix-signature' in headers || 'x-resend-signature' in headers;
			return hasResendSignature;
		},
		pluginTenantWebhookMatcher: matchResendTenantWebhook,
		errorHandlers: options.errorHandlers,
		keyBuilder: async (ctx: ResendKeyBuilderContext, source) => {
			const authType = ctx.authType;

			if (source === 'webhook' && options.webhookSecret) {
				return options.webhookSecret;
			}

			if (source === 'webhook') {
				const res = await ctx.keys.get_webhook_signature();

				if (!res) {
					throw new Error(
						'[auth-missing:resend:webhook_signature]: Resend webhook signature is missing',
					);
				}

				return res;
			}

			// A sign-in never falls back to a key from the options.
			if (source === 'endpoint' && ctx.authType === 'managed') {
				return resolveManagedAccessToken(ctx, 'resend');
			}

			if (source === 'endpoint' && ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'resend',
					tokenUrl: RESEND_OAUTH.tokenUrl,
					tokenAuthMethod: RESEND_OAUTH.tokenAuthMethod,
				});
			}

			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();

				if (!res) {
					throw new AuthMissingError('resend', 'api_key');
				}

				return res;
			}

			throw new AuthMissingError('resend', 'api_key');
		},
	} satisfies InternalResendPlugin;
}

export {
	createResendEventMatch,
	verifyResendWebhookSignature,
} from './webhooks/types';

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	DomainCreatedEvent,
	DomainUpdatedEvent,
	EmailBouncedEvent,
	EmailClickedEvent,
	EmailComplainedEvent,
	EmailDeliveredEvent,
	EmailFailedEvent,
	EmailOpenedEvent,
	EmailReceivedEvent,
	EmailSentEvent,
	ResendEventMap,
	ResendEventName,
	ResendWebhookEvent,
	ResendWebhookOutputs,
	ResendWebhookPayload,
} from './webhooks/types';

// ─────────────────────────────────────────────────────────────────────────────
// Endpoint Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	Contact,
	ContactsCreateResponse,
	ContactsDeleteResponse,
	ContactsGetResponse,
	ContactsListResponse,
	ContactsUpdateResponse,
	CreateDomainResponse,
	DeleteDomainResponse,
	Domain,
	Email,
	EmailsBatchResponse,
	EmailsCancelResponse,
	GetDomainResponse,
	GetEmailResponse,
	ListDomainsResponse,
	ListEmailsResponse,
	ResendEndpointOutputs,
	SendEmailResponse,
	VerifyDomainResponse,
} from './endpoints/types';
