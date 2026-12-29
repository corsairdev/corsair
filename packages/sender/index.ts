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
import type { SenderContext } from './context';
import {
	campaignsCancelFollowup,
	campaignsCancelSchedule,
	campaignsClicks,
	campaignsComplaints,
	campaignsCopy,
	campaignsCreate,
	campaignsDelete,
	campaignsErrors,
	campaignsGet,
	campaignsGroupStats,
	campaignsHardBounces,
	campaignsList,
	campaignsOpens,
	campaignsSchedule,
	campaignsSend,
	campaignsSent,
	campaignsSoftBounces,
	campaignsUnsubscribes,
	eventsCreate,
	fieldsCreate,
	fieldsDelete,
	fieldsList,
	fieldsUpdate,
	groupsCreate,
	groupsDelete,
	groupsGet,
	groupsList,
	groupsSubscribers,
	groupsUpdate,
	messagesSend,
	segmentsDelete,
	segmentsGet,
	segmentsList,
	segmentsSubscribers,
	subscribersAddToGroup,
	subscribersCreate,
	subscribersDelete,
	subscribersEvents,
	subscribersGet,
	subscribersList,
	subscribersRemoveFromGroup,
	subscribersRemovePhone,
	subscribersUpdate,
	transactionalBounces,
	transactionalClicks,
	transactionalComplaints,
	transactionalCreate,
	transactionalDelete,
	transactionalGet,
	transactionalList,
	transactionalOpens,
	transactionalReport,
	transactionalSend,
	transactionalSent,
	transactionalUpdate,
	webhooksCreate,
	webhooksDelete,
	webhooksGet,
	webhooksList,
	webhooksUpdate,
	workflowsGet,
	workflowsList,
	workflowsPerformance,
	workflowsStart,
	workflowsStatistics,
	workflowsSteps,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SenderSchema } from './schema';
import {
	matchSenderWebhook,
	senderWebhookSchemas,
	senderWebhooksNested,
} from './webhooks';

export type { SenderContext };
export type {
	SenderEndpointInputs,
	SenderEndpointOutputs,
	SenderOperationId,
} from './endpoints/types';
export { SenderSchema } from './schema';
export type { SenderWebhookPayload, SenderWebhookTopic } from './webhooks';
export { verifySenderSignature } from './webhooks';

const senderEndpointsNested = {
	subscribers: {
		list: subscribersList,
		get: subscribersGet,
		create: subscribersCreate,
		update: subscribersUpdate,
		delete: subscribersDelete,
		events: subscribersEvents,
		addToGroup: subscribersAddToGroup,
		removeFromGroup: subscribersRemoveFromGroup,
		removePhone: subscribersRemovePhone,
	},
	groups: {
		list: groupsList,
		get: groupsGet,
		create: groupsCreate,
		update: groupsUpdate,
		delete: groupsDelete,
		subscribers: groupsSubscribers,
	},
	segments: {
		list: segmentsList,
		get: segmentsGet,
		delete: segmentsDelete,
		subscribers: segmentsSubscribers,
	},
	fields: {
		list: fieldsList,
		create: fieldsCreate,
		update: fieldsUpdate,
		delete: fieldsDelete,
	},
	campaigns: {
		list: campaignsList,
		get: campaignsGet,
		create: campaignsCreate,
		copy: campaignsCopy,
		send: campaignsSend,
		schedule: campaignsSchedule,
		cancelSchedule: campaignsCancelSchedule,
		cancelFollowup: campaignsCancelFollowup,
		delete: campaignsDelete,
		errors: campaignsErrors,
		opens: campaignsOpens,
		clicks: campaignsClicks,
		sent: campaignsSent,
		unsubscribes: campaignsUnsubscribes,
		hardBounces: campaignsHardBounces,
		softBounces: campaignsSoftBounces,
		complaints: campaignsComplaints,
		groupStats: campaignsGroupStats,
	},
	transactional: {
		list: transactionalList,
		get: transactionalGet,
		create: transactionalCreate,
		update: transactionalUpdate,
		delete: transactionalDelete,
		send: transactionalSend,
		sent: transactionalSent,
		opens: transactionalOpens,
		clicks: transactionalClicks,
		bounces: transactionalBounces,
		complaints: transactionalComplaints,
		report: transactionalReport,
	},
	messages: {
		send: messagesSend,
	},
	workflows: {
		list: workflowsList,
		get: workflowsGet,
		steps: workflowsSteps,
		statistics: workflowsStatistics,
		performance: workflowsPerformance,
		start: workflowsStart,
	},
	events: {
		create: eventsCreate,
	},
	webhooks: {
		list: webhooksList,
		get: webhooksGet,
		create: webhooksCreate,
		update: webhooksUpdate,
		delete: webhooksDelete,
	},
} as const;

export const senderEndpointSchemas = {
	'subscribers.list': {
		input: EndpointInputSchemas['subscribers.list'],
		output: EndpointOutputSchemas['subscribers.list'],
	},
	'subscribers.get': {
		input: EndpointInputSchemas['subscribers.get'],
		output: EndpointOutputSchemas['subscribers.get'],
	},
	'subscribers.create': {
		input: EndpointInputSchemas['subscribers.create'],
		output: EndpointOutputSchemas['subscribers.create'],
	},
	'subscribers.update': {
		input: EndpointInputSchemas['subscribers.update'],
		output: EndpointOutputSchemas['subscribers.update'],
	},
	'subscribers.delete': {
		input: EndpointInputSchemas['subscribers.delete'],
		output: EndpointOutputSchemas['subscribers.delete'],
	},
	'subscribers.events': {
		input: EndpointInputSchemas['subscribers.events'],
		output: EndpointOutputSchemas['subscribers.events'],
	},
	'subscribers.addToGroup': {
		input: EndpointInputSchemas['subscribers.addToGroup'],
		output: EndpointOutputSchemas['subscribers.addToGroup'],
	},
	'subscribers.removeFromGroup': {
		input: EndpointInputSchemas['subscribers.removeFromGroup'],
		output: EndpointOutputSchemas['subscribers.removeFromGroup'],
	},
	'subscribers.removePhone': {
		input: EndpointInputSchemas['subscribers.removePhone'],
		output: EndpointOutputSchemas['subscribers.removePhone'],
	},
	'groups.list': {
		input: EndpointInputSchemas['groups.list'],
		output: EndpointOutputSchemas['groups.list'],
	},
	'groups.get': {
		input: EndpointInputSchemas['groups.get'],
		output: EndpointOutputSchemas['groups.get'],
	},
	'groups.create': {
		input: EndpointInputSchemas['groups.create'],
		output: EndpointOutputSchemas['groups.create'],
	},
	'groups.update': {
		input: EndpointInputSchemas['groups.update'],
		output: EndpointOutputSchemas['groups.update'],
	},
	'groups.delete': {
		input: EndpointInputSchemas['groups.delete'],
		output: EndpointOutputSchemas['groups.delete'],
	},
	'groups.subscribers': {
		input: EndpointInputSchemas['groups.subscribers'],
		output: EndpointOutputSchemas['groups.subscribers'],
	},
	'segments.list': {
		input: EndpointInputSchemas['segments.list'],
		output: EndpointOutputSchemas['segments.list'],
	},
	'segments.get': {
		input: EndpointInputSchemas['segments.get'],
		output: EndpointOutputSchemas['segments.get'],
	},
	'segments.delete': {
		input: EndpointInputSchemas['segments.delete'],
		output: EndpointOutputSchemas['segments.delete'],
	},
	'segments.subscribers': {
		input: EndpointInputSchemas['segments.subscribers'],
		output: EndpointOutputSchemas['segments.subscribers'],
	},
	'fields.list': {
		input: EndpointInputSchemas['fields.list'],
		output: EndpointOutputSchemas['fields.list'],
	},
	'fields.create': {
		input: EndpointInputSchemas['fields.create'],
		output: EndpointOutputSchemas['fields.create'],
	},
	'fields.update': {
		input: EndpointInputSchemas['fields.update'],
		output: EndpointOutputSchemas['fields.update'],
	},
	'fields.delete': {
		input: EndpointInputSchemas['fields.delete'],
		output: EndpointOutputSchemas['fields.delete'],
	},
	'campaigns.list': {
		input: EndpointInputSchemas['campaigns.list'],
		output: EndpointOutputSchemas['campaigns.list'],
	},
	'campaigns.get': {
		input: EndpointInputSchemas['campaigns.get'],
		output: EndpointOutputSchemas['campaigns.get'],
	},
	'campaigns.create': {
		input: EndpointInputSchemas['campaigns.create'],
		output: EndpointOutputSchemas['campaigns.create'],
	},
	'campaigns.copy': {
		input: EndpointInputSchemas['campaigns.copy'],
		output: EndpointOutputSchemas['campaigns.copy'],
	},
	'campaigns.send': {
		input: EndpointInputSchemas['campaigns.send'],
		output: EndpointOutputSchemas['campaigns.send'],
	},
	'campaigns.schedule': {
		input: EndpointInputSchemas['campaigns.schedule'],
		output: EndpointOutputSchemas['campaigns.schedule'],
	},
	'campaigns.cancelSchedule': {
		input: EndpointInputSchemas['campaigns.cancelSchedule'],
		output: EndpointOutputSchemas['campaigns.cancelSchedule'],
	},
	'campaigns.cancelFollowup': {
		input: EndpointInputSchemas['campaigns.cancelFollowup'],
		output: EndpointOutputSchemas['campaigns.cancelFollowup'],
	},
	'campaigns.delete': {
		input: EndpointInputSchemas['campaigns.delete'],
		output: EndpointOutputSchemas['campaigns.delete'],
	},
	'campaigns.errors': {
		input: EndpointInputSchemas['campaigns.errors'],
		output: EndpointOutputSchemas['campaigns.errors'],
	},
	'campaigns.opens': {
		input: EndpointInputSchemas['campaigns.opens'],
		output: EndpointOutputSchemas['campaigns.opens'],
	},
	'campaigns.clicks': {
		input: EndpointInputSchemas['campaigns.clicks'],
		output: EndpointOutputSchemas['campaigns.clicks'],
	},
	'campaigns.sent': {
		input: EndpointInputSchemas['campaigns.sent'],
		output: EndpointOutputSchemas['campaigns.sent'],
	},
	'campaigns.unsubscribes': {
		input: EndpointInputSchemas['campaigns.unsubscribes'],
		output: EndpointOutputSchemas['campaigns.unsubscribes'],
	},
	'campaigns.hardBounces': {
		input: EndpointInputSchemas['campaigns.hardBounces'],
		output: EndpointOutputSchemas['campaigns.hardBounces'],
	},
	'campaigns.softBounces': {
		input: EndpointInputSchemas['campaigns.softBounces'],
		output: EndpointOutputSchemas['campaigns.softBounces'],
	},
	'campaigns.complaints': {
		input: EndpointInputSchemas['campaigns.complaints'],
		output: EndpointOutputSchemas['campaigns.complaints'],
	},
	'campaigns.groupStats': {
		input: EndpointInputSchemas['campaigns.groupStats'],
		output: EndpointOutputSchemas['campaigns.groupStats'],
	},
	'transactional.list': {
		input: EndpointInputSchemas['transactional.list'],
		output: EndpointOutputSchemas['transactional.list'],
	},
	'transactional.get': {
		input: EndpointInputSchemas['transactional.get'],
		output: EndpointOutputSchemas['transactional.get'],
	},
	'transactional.create': {
		input: EndpointInputSchemas['transactional.create'],
		output: EndpointOutputSchemas['transactional.create'],
	},
	'transactional.update': {
		input: EndpointInputSchemas['transactional.update'],
		output: EndpointOutputSchemas['transactional.update'],
	},
	'transactional.delete': {
		input: EndpointInputSchemas['transactional.delete'],
		output: EndpointOutputSchemas['transactional.delete'],
	},
	'transactional.send': {
		input: EndpointInputSchemas['transactional.send'],
		output: EndpointOutputSchemas['transactional.send'],
	},
	'transactional.sent': {
		input: EndpointInputSchemas['transactional.sent'],
		output: EndpointOutputSchemas['transactional.sent'],
	},
	'transactional.opens': {
		input: EndpointInputSchemas['transactional.opens'],
		output: EndpointOutputSchemas['transactional.opens'],
	},
	'transactional.clicks': {
		input: EndpointInputSchemas['transactional.clicks'],
		output: EndpointOutputSchemas['transactional.clicks'],
	},
	'transactional.bounces': {
		input: EndpointInputSchemas['transactional.bounces'],
		output: EndpointOutputSchemas['transactional.bounces'],
	},
	'transactional.complaints': {
		input: EndpointInputSchemas['transactional.complaints'],
		output: EndpointOutputSchemas['transactional.complaints'],
	},
	'transactional.report': {
		input: EndpointInputSchemas['transactional.report'],
		output: EndpointOutputSchemas['transactional.report'],
	},
	'messages.send': {
		input: EndpointInputSchemas['messages.send'],
		output: EndpointOutputSchemas['messages.send'],
	},
	'workflows.list': {
		input: EndpointInputSchemas['workflows.list'],
		output: EndpointOutputSchemas['workflows.list'],
	},
	'workflows.get': {
		input: EndpointInputSchemas['workflows.get'],
		output: EndpointOutputSchemas['workflows.get'],
	},
	'workflows.steps': {
		input: EndpointInputSchemas['workflows.steps'],
		output: EndpointOutputSchemas['workflows.steps'],
	},
	'workflows.statistics': {
		input: EndpointInputSchemas['workflows.statistics'],
		output: EndpointOutputSchemas['workflows.statistics'],
	},
	'workflows.performance': {
		input: EndpointInputSchemas['workflows.performance'],
		output: EndpointOutputSchemas['workflows.performance'],
	},
	'workflows.start': {
		input: EndpointInputSchemas['workflows.start'],
		output: EndpointOutputSchemas['workflows.start'],
	},
	'events.create': {
		input: EndpointInputSchemas['events.create'],
		output: EndpointOutputSchemas['events.create'],
	},
	'webhooks.list': {
		input: EndpointInputSchemas['webhooks.list'],
		output: EndpointOutputSchemas['webhooks.list'],
	},
	'webhooks.get': {
		input: EndpointInputSchemas['webhooks.get'],
		output: EndpointOutputSchemas['webhooks.get'],
	},
	'webhooks.create': {
		input: EndpointInputSchemas['webhooks.create'],
		output: EndpointOutputSchemas['webhooks.create'],
	},
	'webhooks.update': {
		input: EndpointInputSchemas['webhooks.update'],
		output: EndpointOutputSchemas['webhooks.update'],
	},
	'webhooks.delete': {
		input: EndpointInputSchemas['webhooks.delete'],
		output: EndpointOutputSchemas['webhooks.delete'],
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof senderEndpointsNested
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const senderEndpointMeta = {
	'subscribers.list': read('List subscribers, newest first, a page at a time.'),
	'subscribers.get': read(
		'Get one subscriber by id, email address or phone number, with group memberships and field values.',
	),
	'subscribers.create': write(
		'Add a subscriber (or update the one with that email), optionally into groups. Can start automations unless trigger_automation is false.',
	),
	'subscribers.update': write(
		"Update a subscriber's name, groups, field values, phone or email/SMS/transactional status.",
	),
	'subscribers.delete': destructive(
		'Delete subscribers by email address (soft delete, processed in the background).',
	),
	'subscribers.events': read(
		"List a subscriber's email activity: campaigns received, opened, clicked, bounced or unsubscribed from.",
	),
	'subscribers.addToGroup': write(
		'Add existing subscribers (by email) to a group. Can start automations unless trigger_automation is false.',
	),
	'subscribers.removeFromGroup': write(
		'Remove subscribers (by email) from a group.',
	),
	'subscribers.removePhone': write(
		'Remove the phone number from a subscriber.',
	),
	'groups.list': read('List subscriber groups with their subscriber counts.'),
	'groups.get': read('Get a group with its subscriber counts.'),
	'groups.create': write('Create a subscriber group.'),
	'groups.update': write('Rename a group.'),
	'groups.delete': destructive(
		'Delete a group, and optionally soft-delete its subscribers.',
	),
	'groups.subscribers': read('List the subscribers in a group.'),
	'segments.list': read(
		'List segments with their conditions and subscriber counts.',
	),
	'segments.get': read('Get a segment with its conditions.'),
	'segments.delete': destructive('Delete a segment (its subscribers stay).'),
	'segments.subscribers': read('List the subscribers that match a segment.'),
	'fields.list': read('List subscriber fields, built-in and custom.'),
	'fields.create': write('Create a custom subscriber field.'),
	'fields.update': write(
		'Rename a custom field or show/hide it as a filter in the subscribers list.',
	),
	'fields.delete': destructive('Delete a custom field and its values.'),
	'campaigns.list': read('List email campaigns, optionally by status.'),
	'campaigns.get': read('Get a campaign with its content, groups and counts.'),
	'campaigns.create': write(
		'Create a draft email campaign (plain text or HTML content). It is not sent until campaigns.send or campaigns.schedule.',
	),
	'campaigns.copy': write('Copy a campaign into a new draft.'),
	'campaigns.send': destructive(
		'Send a campaign now to its groups and segments. Emails real subscribers and cannot be undone.',
	),
	'campaigns.schedule': destructive(
		'Schedule a campaign to send at a set time (it then emails its groups and segments).',
	),
	'campaigns.cancelSchedule': write(
		'Cancel a scheduled campaign; it goes back to draft.',
	),
	'campaigns.cancelFollowup': write("Cancel a campaign's automatic follow-up."),
	'campaigns.delete': destructive(
		'Delete campaigns by id ("all" deletes every campaign, optionally narrowed by status or title).',
	),
	'campaigns.errors': read(
		'Check a campaign before sending: blocking errors and warnings.',
	),
	'campaigns.opens': read('List who opened a sent campaign.'),
	'campaigns.clicks': read('List link clicks of a sent campaign.'),
	'campaigns.sent': read('List the recipients a campaign was sent to.'),
	'campaigns.unsubscribes': read('List who unsubscribed from a campaign.'),
	'campaigns.hardBounces': read("List a campaign's hard bounces."),
	'campaigns.softBounces': read("List a campaign's soft bounces."),
	'campaigns.complaints': read('List spam complaints for a campaign.'),
	'campaigns.groupStats': read('Opens and clicks of a campaign per group.'),
	'transactional.list': read(
		'List transactional campaigns (templates for one-to-one emails).',
	),
	'transactional.get': read(
		'Get a transactional campaign with its send, open and click counts.',
	),
	'transactional.create': write(
		'Create a transactional campaign (a template sent later with transactional.send).',
	),
	'transactional.update': write(
		"Update a transactional campaign's title, subject, sender or editor.",
	),
	'transactional.delete': destructive(
		'Delete transactional campaigns by id ("all" deletes every one).',
	),
	'transactional.send': destructive(
		'Send one email from a transactional campaign to one recipient, filling its {{variables}}.',
	),
	'transactional.sent': read('List emails sent from a transactional campaign.'),
	'transactional.opens': read(
		"List opens of a transactional campaign's emails.",
	),
	'transactional.clicks': read(
		"List link clicks in a transactional campaign's emails.",
	),
	'transactional.bounces': read(
		"List bounces of a transactional campaign's emails.",
	),
	'transactional.complaints': read(
		"List spam complaints about a transactional campaign's emails.",
	),
	'transactional.report': read(
		'Sent, opens, clicks, bounces, unsubscribes and complaints of a transactional campaign per day, week, month or year.',
	),
	'messages.send': destructive(
		'Send one transactional email without a template: sender, recipient, subject and body.',
	),
	'workflows.list': read(
		'List automation workflows with their send and open counts.',
	),
	'workflows.get': read('Get a workflow with its report.'),
	'workflows.steps': read(
		"Get a workflow's steps (trigger, delays, emails, conditions), each with its parent_id, a batch at a time: pass next_batch as batch_no for the next one.",
	),
	'workflows.statistics': read(
		"Get a workflow's sent, open, click, unsubscribe and bounce totals and rates.",
	),
	'workflows.performance': read(
		"Get a workflow's e-commerce results: revenue, orders and ROI.",
	),
	'workflows.start': destructive(
		'Start an active workflow for one subscriber; its emails go to that address.',
	),
	'events.create': write(
		'Record a custom event for a subscriber (e.g. product_viewed); it can start workflows.',
	),
	'webhooks.list': read("List the account's webhooks with delivery counts."),
	'webhooks.get': read('Get a webhook.'),
	'webhooks.create': write(
		"Create a webhook: Sender POSTs the topic's events to the URL, signed with the account's signing secret. Add ?topic=<topic> to the URL so the plugin can tell subscriber topics apart.",
	),
	'webhooks.update': write(
		"Change a webhook's URL, topic or group, or pause/resume it.",
	),
	'webhooks.delete': destructive('Delete a webhook.'),
} as const satisfies RequiredPluginEndpointMeta<typeof senderEndpointsNested>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const senderAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type SenderPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Sender API access token (Settings > API access tokens), sent as a Bearer token. */
	key?: string;
	/**
	 * The account's webhook signing secret. Left out, the plugin reads the
	 * stored webhook_signature.
	 */
	webhookSecret?: string;
	webhookHooks?: InternalSenderPlugin['webhookHooks'];
	hooks?: InternalSenderPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof senderEndpointsNested>;
};

export type SenderKeyBuilderContext = KeyBuilderContext<SenderPluginOptions>;

export type BaseSenderPlugin<T extends SenderPluginOptions> = CorsairPlugin<
	'sender',
	typeof SenderSchema,
	typeof senderEndpointsNested,
	typeof senderWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalSenderPlugin = BaseSenderPlugin<SenderPluginOptions>;
export type ExternalSenderPlugin<T extends SenderPluginOptions> =
	BaseSenderPlugin<T>;

export function sender<const T extends SenderPluginOptions>(
	// Safe: every option is optional, so an empty object satisfies the type.
	incomingOptions: SenderPluginOptions & T = {} as SenderPluginOptions & T,
): ExternalSenderPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'sender',
		authConfig: senderAuthConfig,
		schema: SenderSchema,
		options,
		hooks: options.hooks,
		endpoints: senderEndpointsNested,
		webhooks: senderWebhooksNested,
		webhookSchemas: senderWebhookSchemas,
		webhookHooks: options.webhookHooks,
		pluginWebhookMatcher: matchSenderWebhook,
		endpointMeta: senderEndpointMeta,
		endpointSchemas: senderEndpointSchemas,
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
		keyBuilder: async (ctx: SenderKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (options.webhookSecret) return options.webhookSecret;
				const secret = await ctx.keys.get_webhook_signature();
				if (!secret) throw new AuthMissingError('sender', 'webhook_signature');
				return secret;
			}
			if (options.key) return options.key;
			if (ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('sender', 'api_key');
				return key;
			}
			throw new AuthMissingError('sender', 'api_key');
		},
	} satisfies InternalSenderPlugin;
}
