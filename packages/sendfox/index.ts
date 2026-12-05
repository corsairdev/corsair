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
import type { SendfoxContext } from './context';
import {
	accountMe,
	automationEmailActionsDelete,
	automationEmailsAddAction,
	automationEmailsDelete,
	automationEmailsUpdate,
	automationsAddEmail,
	automationsCreate,
	automationsDelete,
	automationsGet,
	automationsList,
	automationsUpdate,
	campaignSectionsGet,
	campaignSectionsList,
	campaignsBatchStats,
	campaignsCreate,
	campaignsDelete,
	campaignsEngagement,
	campaignsGet,
	campaignsList,
	campaignsResend,
	campaignsSend,
	campaignsSendTest,
	campaignsStats,
	campaignsUpdate,
	campaignTemplatesGet,
	campaignTemplatesList,
	contactsActivity,
	contactsAddTag,
	contactsBatchImport,
	contactsBulkAction,
	contactsCreate,
	contactsDelete,
	contactsGet,
	contactsGetBulkAction,
	contactsList,
	contactsRemoveTag,
	contactsTags,
	contactsUnsubscribe,
	contactsUnsubscribed,
	contactsUpdate,
	contactTagsCreate,
	contactTagsDelete,
	contactTagsGet,
	contactTagsList,
	contactTagsUpdate,
	domainsCreate,
	domainsDelete,
	domainsGet,
	domainsList,
	domainsValidate,
	fieldsCreate,
	fieldsDelete,
	fieldsGet,
	fieldsList,
	fieldsUpdate,
	formsCreate,
	formsDelete,
	formsGet,
	formsList,
	formsUpdate,
	listsAddContact,
	listsContacts,
	listsCreate,
	listsDelete,
	listsGet,
	listsList,
	listsRemoveContact,
	listsUnsubscribeContact,
	listsUnsubscribes,
	listsUpdate,
	transactionalGet,
	transactionalList,
	transactionalSend,
	transactionalSendBatch,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SendfoxSchema } from './schema';

export type { SendfoxContext };
export type {
	SendfoxEndpointInputs,
	SendfoxEndpointOutputs,
	SendfoxOperationId,
} from './endpoints/types';
export { SendfoxSchema } from './schema';

const sendfoxEndpointsNested = {
	contacts: {
		list: contactsList,
		create: contactsCreate,
		get: contactsGet,
		update: contactsUpdate,
		delete: contactsDelete,
		activity: contactsActivity,
		batchImport: contactsBatchImport,
		bulkAction: contactsBulkAction,
		getBulkAction: contactsGetBulkAction,
		unsubscribed: contactsUnsubscribed,
		unsubscribe: contactsUnsubscribe,
		tags: contactsTags,
		addTag: contactsAddTag,
		removeTag: contactsRemoveTag,
	},
	contactTags: {
		list: contactTagsList,
		create: contactTagsCreate,
		get: contactTagsGet,
		update: contactTagsUpdate,
		delete: contactTagsDelete,
	},
	campaigns: {
		list: campaignsList,
		create: campaignsCreate,
		batchStats: campaignsBatchStats,
		get: campaignsGet,
		update: campaignsUpdate,
		delete: campaignsDelete,
		send: campaignsSend,
		sendTest: campaignsSendTest,
		stats: campaignsStats,
		engagement: campaignsEngagement,
		resend: campaignsResend,
	},
	forms: {
		list: formsList,
		create: formsCreate,
		get: formsGet,
		update: formsUpdate,
		delete: formsDelete,
	},
	account: {
		me: accountMe,
	},
	campaignTemplates: {
		list: campaignTemplatesList,
		get: campaignTemplatesGet,
	},
	campaignSections: {
		list: campaignSectionsList,
		get: campaignSectionsGet,
	},
	fields: {
		list: fieldsList,
		create: fieldsCreate,
		get: fieldsGet,
		update: fieldsUpdate,
		delete: fieldsDelete,
	},
	lists: {
		list: listsList,
		create: listsCreate,
		get: listsGet,
		update: listsUpdate,
		delete: listsDelete,
		unsubscribes: listsUnsubscribes,
		unsubscribeContact: listsUnsubscribeContact,
		contacts: listsContacts,
		addContact: listsAddContact,
		removeContact: listsRemoveContact,
	},
	domains: {
		list: domainsList,
		create: domainsCreate,
		get: domainsGet,
		delete: domainsDelete,
		validate: domainsValidate,
	},
	automations: {
		list: automationsList,
		create: automationsCreate,
		get: automationsGet,
		update: automationsUpdate,
		delete: automationsDelete,
		addEmail: automationsAddEmail,
	},
	automationEmails: {
		update: automationEmailsUpdate,
		delete: automationEmailsDelete,
		addAction: automationEmailsAddAction,
	},
	automationEmailActions: {
		delete: automationEmailActionsDelete,
	},
	transactional: {
		send: transactionalSend,
		list: transactionalList,
		sendBatch: transactionalSendBatch,
		get: transactionalGet,
	},
} as const;

const sendfoxWebhooksNested = {} as const;

export const sendfoxEndpointSchemas = {
	'contacts.list': {
		input: EndpointInputSchemas['contacts.list'],
		output: EndpointOutputSchemas['contacts.list'],
	},
	'contacts.create': {
		input: EndpointInputSchemas['contacts.create'],
		output: EndpointOutputSchemas['contacts.create'],
	},
	'contacts.get': {
		input: EndpointInputSchemas['contacts.get'],
		output: EndpointOutputSchemas['contacts.get'],
	},
	'contacts.update': {
		input: EndpointInputSchemas['contacts.update'],
		output: EndpointOutputSchemas['contacts.update'],
	},
	'contacts.delete': {
		input: EndpointInputSchemas['contacts.delete'],
		output: EndpointOutputSchemas['contacts.delete'],
	},
	'contacts.activity': {
		input: EndpointInputSchemas['contacts.activity'],
		output: EndpointOutputSchemas['contacts.activity'],
	},
	'contacts.batchImport': {
		input: EndpointInputSchemas['contacts.batchImport'],
		output: EndpointOutputSchemas['contacts.batchImport'],
	},
	'contacts.bulkAction': {
		input: EndpointInputSchemas['contacts.bulkAction'],
		output: EndpointOutputSchemas['contacts.bulkAction'],
	},
	'contacts.getBulkAction': {
		input: EndpointInputSchemas['contacts.getBulkAction'],
		output: EndpointOutputSchemas['contacts.getBulkAction'],
	},
	'contacts.unsubscribed': {
		input: EndpointInputSchemas['contacts.unsubscribed'],
		output: EndpointOutputSchemas['contacts.unsubscribed'],
	},
	'contacts.unsubscribe': {
		input: EndpointInputSchemas['contacts.unsubscribe'],
		output: EndpointOutputSchemas['contacts.unsubscribe'],
	},
	'contactTags.list': {
		input: EndpointInputSchemas['contactTags.list'],
		output: EndpointOutputSchemas['contactTags.list'],
	},
	'contactTags.create': {
		input: EndpointInputSchemas['contactTags.create'],
		output: EndpointOutputSchemas['contactTags.create'],
	},
	'contactTags.get': {
		input: EndpointInputSchemas['contactTags.get'],
		output: EndpointOutputSchemas['contactTags.get'],
	},
	'contactTags.update': {
		input: EndpointInputSchemas['contactTags.update'],
		output: EndpointOutputSchemas['contactTags.update'],
	},
	'contactTags.delete': {
		input: EndpointInputSchemas['contactTags.delete'],
		output: EndpointOutputSchemas['contactTags.delete'],
	},
	'contacts.tags': {
		input: EndpointInputSchemas['contacts.tags'],
		output: EndpointOutputSchemas['contacts.tags'],
	},
	'contacts.addTag': {
		input: EndpointInputSchemas['contacts.addTag'],
		output: EndpointOutputSchemas['contacts.addTag'],
	},
	'contacts.removeTag': {
		input: EndpointInputSchemas['contacts.removeTag'],
		output: EndpointOutputSchemas['contacts.removeTag'],
	},
	'campaigns.list': {
		input: EndpointInputSchemas['campaigns.list'],
		output: EndpointOutputSchemas['campaigns.list'],
	},
	'campaigns.create': {
		input: EndpointInputSchemas['campaigns.create'],
		output: EndpointOutputSchemas['campaigns.create'],
	},
	'campaigns.batchStats': {
		input: EndpointInputSchemas['campaigns.batchStats'],
		output: EndpointOutputSchemas['campaigns.batchStats'],
	},
	'campaigns.get': {
		input: EndpointInputSchemas['campaigns.get'],
		output: EndpointOutputSchemas['campaigns.get'],
	},
	'campaigns.update': {
		input: EndpointInputSchemas['campaigns.update'],
		output: EndpointOutputSchemas['campaigns.update'],
	},
	'campaigns.delete': {
		input: EndpointInputSchemas['campaigns.delete'],
		output: EndpointOutputSchemas['campaigns.delete'],
	},
	'campaigns.send': {
		input: EndpointInputSchemas['campaigns.send'],
		output: EndpointOutputSchemas['campaigns.send'],
	},
	'campaigns.sendTest': {
		input: EndpointInputSchemas['campaigns.sendTest'],
		output: EndpointOutputSchemas['campaigns.sendTest'],
	},
	'campaigns.stats': {
		input: EndpointInputSchemas['campaigns.stats'],
		output: EndpointOutputSchemas['campaigns.stats'],
	},
	'campaigns.engagement': {
		input: EndpointInputSchemas['campaigns.engagement'],
		output: EndpointOutputSchemas['campaigns.engagement'],
	},
	'campaigns.resend': {
		input: EndpointInputSchemas['campaigns.resend'],
		output: EndpointOutputSchemas['campaigns.resend'],
	},
	'forms.list': {
		input: EndpointInputSchemas['forms.list'],
		output: EndpointOutputSchemas['forms.list'],
	},
	'forms.create': {
		input: EndpointInputSchemas['forms.create'],
		output: EndpointOutputSchemas['forms.create'],
	},
	'forms.get': {
		input: EndpointInputSchemas['forms.get'],
		output: EndpointOutputSchemas['forms.get'],
	},
	'forms.update': {
		input: EndpointInputSchemas['forms.update'],
		output: EndpointOutputSchemas['forms.update'],
	},
	'forms.delete': {
		input: EndpointInputSchemas['forms.delete'],
		output: EndpointOutputSchemas['forms.delete'],
	},
	'account.me': {
		input: EndpointInputSchemas['account.me'],
		output: EndpointOutputSchemas['account.me'],
	},
	'campaignTemplates.list': {
		input: EndpointInputSchemas['campaignTemplates.list'],
		output: EndpointOutputSchemas['campaignTemplates.list'],
	},
	'campaignTemplates.get': {
		input: EndpointInputSchemas['campaignTemplates.get'],
		output: EndpointOutputSchemas['campaignTemplates.get'],
	},
	'campaignSections.list': {
		input: EndpointInputSchemas['campaignSections.list'],
		output: EndpointOutputSchemas['campaignSections.list'],
	},
	'campaignSections.get': {
		input: EndpointInputSchemas['campaignSections.get'],
		output: EndpointOutputSchemas['campaignSections.get'],
	},
	'fields.list': {
		input: EndpointInputSchemas['fields.list'],
		output: EndpointOutputSchemas['fields.list'],
	},
	'fields.create': {
		input: EndpointInputSchemas['fields.create'],
		output: EndpointOutputSchemas['fields.create'],
	},
	'fields.get': {
		input: EndpointInputSchemas['fields.get'],
		output: EndpointOutputSchemas['fields.get'],
	},
	'fields.update': {
		input: EndpointInputSchemas['fields.update'],
		output: EndpointOutputSchemas['fields.update'],
	},
	'fields.delete': {
		input: EndpointInputSchemas['fields.delete'],
		output: EndpointOutputSchemas['fields.delete'],
	},
	'lists.list': {
		input: EndpointInputSchemas['lists.list'],
		output: EndpointOutputSchemas['lists.list'],
	},
	'lists.create': {
		input: EndpointInputSchemas['lists.create'],
		output: EndpointOutputSchemas['lists.create'],
	},
	'lists.get': {
		input: EndpointInputSchemas['lists.get'],
		output: EndpointOutputSchemas['lists.get'],
	},
	'lists.update': {
		input: EndpointInputSchemas['lists.update'],
		output: EndpointOutputSchemas['lists.update'],
	},
	'lists.delete': {
		input: EndpointInputSchemas['lists.delete'],
		output: EndpointOutputSchemas['lists.delete'],
	},
	'lists.unsubscribes': {
		input: EndpointInputSchemas['lists.unsubscribes'],
		output: EndpointOutputSchemas['lists.unsubscribes'],
	},
	'lists.unsubscribeContact': {
		input: EndpointInputSchemas['lists.unsubscribeContact'],
		output: EndpointOutputSchemas['lists.unsubscribeContact'],
	},
	'lists.contacts': {
		input: EndpointInputSchemas['lists.contacts'],
		output: EndpointOutputSchemas['lists.contacts'],
	},
	'lists.addContact': {
		input: EndpointInputSchemas['lists.addContact'],
		output: EndpointOutputSchemas['lists.addContact'],
	},
	'lists.removeContact': {
		input: EndpointInputSchemas['lists.removeContact'],
		output: EndpointOutputSchemas['lists.removeContact'],
	},
	'domains.list': {
		input: EndpointInputSchemas['domains.list'],
		output: EndpointOutputSchemas['domains.list'],
	},
	'domains.create': {
		input: EndpointInputSchemas['domains.create'],
		output: EndpointOutputSchemas['domains.create'],
	},
	'domains.get': {
		input: EndpointInputSchemas['domains.get'],
		output: EndpointOutputSchemas['domains.get'],
	},
	'domains.delete': {
		input: EndpointInputSchemas['domains.delete'],
		output: EndpointOutputSchemas['domains.delete'],
	},
	'domains.validate': {
		input: EndpointInputSchemas['domains.validate'],
		output: EndpointOutputSchemas['domains.validate'],
	},
	'automations.list': {
		input: EndpointInputSchemas['automations.list'],
		output: EndpointOutputSchemas['automations.list'],
	},
	'automations.create': {
		input: EndpointInputSchemas['automations.create'],
		output: EndpointOutputSchemas['automations.create'],
	},
	'automations.get': {
		input: EndpointInputSchemas['automations.get'],
		output: EndpointOutputSchemas['automations.get'],
	},
	'automations.update': {
		input: EndpointInputSchemas['automations.update'],
		output: EndpointOutputSchemas['automations.update'],
	},
	'automations.delete': {
		input: EndpointInputSchemas['automations.delete'],
		output: EndpointOutputSchemas['automations.delete'],
	},
	'automations.addEmail': {
		input: EndpointInputSchemas['automations.addEmail'],
		output: EndpointOutputSchemas['automations.addEmail'],
	},
	'automationEmails.update': {
		input: EndpointInputSchemas['automationEmails.update'],
		output: EndpointOutputSchemas['automationEmails.update'],
	},
	'automationEmails.delete': {
		input: EndpointInputSchemas['automationEmails.delete'],
		output: EndpointOutputSchemas['automationEmails.delete'],
	},
	'automationEmails.addAction': {
		input: EndpointInputSchemas['automationEmails.addAction'],
		output: EndpointOutputSchemas['automationEmails.addAction'],
	},
	'automationEmailActions.delete': {
		input: EndpointInputSchemas['automationEmailActions.delete'],
		output: EndpointOutputSchemas['automationEmailActions.delete'],
	},
	'transactional.send': {
		input: EndpointInputSchemas['transactional.send'],
		output: EndpointOutputSchemas['transactional.send'],
	},
	'transactional.list': {
		input: EndpointInputSchemas['transactional.list'],
		output: EndpointOutputSchemas['transactional.list'],
	},
	'transactional.sendBatch': {
		input: EndpointInputSchemas['transactional.sendBatch'],
		output: EndpointOutputSchemas['transactional.sendBatch'],
	},
	'transactional.get': {
		input: EndpointInputSchemas['transactional.get'],
		output: EndpointOutputSchemas['transactional.get'],
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof sendfoxEndpointsNested
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const sendfoxEndpointMeta = {
	'contacts.list': read(
		'List contacts with their lists, filtered by search text, email, status, engagement dates, lists or tags; count_only returns just the count.',
	),
	'contacts.create': write(
		'Add a contact, or update the one with that email. Never resubscribes anyone unless resubscribe is true, which emails them a confirmation.',
	),
	'contacts.get': read('Get a specific contact'),
	'contacts.update': write('Update a contact'),
	'contacts.delete': destructive('Delete a contact'),
	'contacts.activity': read('Get email activity for a contact'),
	'contacts.batchImport': write('Batch import contacts'),
	'contacts.bulkAction': destructive(
		'Apply or remove a tag, or add to or remove from a list, for every contact matching a filter (queued). dry_run: true only counts the matches. Bulk writes cannot be undone: removing a tag again also strips it from contacts that had it before.',
	),
	'contacts.getBulkAction': read('Check the progress of a bulk contact action'),
	'contacts.unsubscribed': read('List unsubscribed contacts'),
	'contacts.unsubscribe': destructive(
		"Unsubscribe a contact from all of the account's email. There is no resubscribe call: only the person can rejoin (contacts.create with resubscribe emails them to confirm).",
	),
	'contactTags.list': read('List contact tags'),
	'contactTags.create': write('Create a contact tag'),
	'contactTags.get': read('Get a contact tag'),
	'contactTags.update': write('Update a contact tag'),
	'contactTags.delete': destructive('Delete a contact tag'),
	'contacts.tags': read("List a contact's tags"),
	'contacts.addTag': write('Attach a tag to a contact'),
	'contacts.removeTag': write('Remove a tag from a contact'),
	'campaigns.list': read('List campaigns'),
	'campaigns.create': destructive(
		'Create a campaign. Without scheduled_at it stays a draft; with scheduled_at it is scheduled and emails its lists and tags at that time.',
	),
	'campaigns.batchStats': read('Get statistics for multiple campaigns'),
	'campaigns.get': read('Get a specific campaign'),
	'campaigns.update': destructive(
		'Update a draft campaign. Setting scheduled_at schedules it to email its lists and tags.',
	),
	'campaigns.delete': destructive('Delete a draft campaign'),
	'campaigns.send': destructive(
		'Send a campaign now to its lists and tags. Emails real subscribers and cannot be undone.',
	),
	'campaigns.sendTest': destructive('Send a test of a campaign'),
	'campaigns.stats': read('Get campaign performance statistics'),
	'campaigns.engagement': read(
		"List the contacts behind a campaign's engagement",
	),
	'campaigns.resend': destructive(
		'Clone a sent campaign for part of its audience (non-openers, openers or clickers). Without scheduled_at the clone stays a draft; with it, SendFox schedules the clone to send at that time.',
	),
	'forms.list': read('List forms'),
	'forms.create': write('Create a new form'),
	'forms.get': read('Get a specific form'),
	'forms.update': write('Update a form'),
	'forms.delete': destructive('Delete a form'),
	'account.me': read(
		'The account the token belongs to: name, contact count and limit.',
	),
	'campaignTemplates.list': read('List saved campaign templates'),
	'campaignTemplates.get': read('Get a saved campaign template'),
	'campaignSections.list': read('List saved campaign sections'),
	'campaignSections.get': read('Get a saved campaign section'),
	'fields.list': read('List user contact fields'),
	'fields.create': write('Create a custom contact field'),
	'fields.get': read('Get a specific contact field'),
	'fields.update': write('Update a contact field label'),
	'fields.delete': destructive('Delete a contact field'),
	'lists.list': read('List contact lists'),
	'lists.create': write('Create a new contact list'),
	'lists.get': read('Get a specific contact list'),
	'lists.update': write('Update a contact list'),
	'lists.delete': destructive('Delete a contact list'),
	'lists.unsubscribes': read('Get everyone who has stopped this list'),
	'lists.unsubscribeContact': destructive(
		'Unsubscribe a contact from one list. There is no resubscribe call: adding them back does not restart sending.',
	),
	'lists.contacts': read('Get contacts in a list'),
	'lists.addContact': write('Add a contact to a list'),
	'lists.removeContact': write('Remove a contact from a list'),
	'domains.list': read('List sender domains'),
	'domains.create': write('Add a sender domain'),
	'domains.get': read('Get domain with DNS records'),
	'domains.delete': destructive('Delete a sender domain'),
	'domains.validate': read(
		"Check a sender domain's DNS records now and return what is still missing.",
	),
	'automations.list': read('List automations'),
	'automations.create': write('Create an automation'),
	'automations.get': read('Get a specific automation'),
	'automations.update': write('Update an automation'),
	'automations.delete': destructive('Delete an automation'),
	'automations.addEmail': write('Add an email to an automation'),
	'automationEmails.update': write('Update an automation email'),
	'automationEmails.delete': destructive('Remove an email from an automation'),
	'automationEmails.addAction': write('Add an action to an automation email'),
	'automationEmailActions.delete': destructive(
		'Remove an action from an automation email',
	),
	'transactional.send': destructive(
		"Send one transactional email (up to 10 addresses across to, cc and bcc). The sandbox sender onboarding@sendfoxmail.com only delivers to the account's own addresses.",
	),
	'transactional.list': read('List emails'),
	'transactional.sendBatch': destructive('Send a batch of emails'),
	'transactional.get': read('Get an email'),
} as const satisfies RequiredPluginEndpointMeta<typeof sendfoxEndpointsNested>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const sendfoxAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type SendfoxPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A SendFox personal access token (Settings > API tokens), sent as a Bearer token. The Free plan answers 402 on most routes. */
	key?: string;
	hooks?: InternalSendfoxPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sendfoxEndpointsNested>;
};

export type SendfoxKeyBuilderContext = KeyBuilderContext<SendfoxPluginOptions>;

export type BaseSendfoxPlugin<T extends SendfoxPluginOptions> = CorsairPlugin<
	'sendfox',
	typeof SendfoxSchema,
	typeof sendfoxEndpointsNested,
	typeof sendfoxWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalSendfoxPlugin = BaseSendfoxPlugin<SendfoxPluginOptions>;
export type ExternalSendfoxPlugin<T extends SendfoxPluginOptions> =
	BaseSendfoxPlugin<T>;

export function sendfox<const T extends SendfoxPluginOptions>(
	// Safe: every option is optional, so an empty object satisfies the type.
	incomingOptions: SendfoxPluginOptions & T = {} as SendfoxPluginOptions & T,
): ExternalSendfoxPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'sendfox',
		authConfig: sendfoxAuthConfig,
		schema: SendfoxSchema,
		options,
		hooks: options.hooks,
		endpoints: sendfoxEndpointsNested,
		webhooks: sendfoxWebhooksNested,
		endpointMeta: sendfoxEndpointMeta,
		endpointSchemas: sendfoxEndpointSchemas,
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
		keyBuilder: async (ctx: SendfoxKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) return options.key;
			if (ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('sendfox', 'api_key');
				return key;
			}
			throw new AuthMissingError('sendfox', 'api_key');
		},
	} satisfies InternalSendfoxPlugin;
}
