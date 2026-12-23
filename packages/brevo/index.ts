import type {
	AuthTypes,
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	Account,
	Attributes,
	Automations,
	Contacts,
	EmailCampaigns,
	EmailTemplates,
	Folders,
	Lists,
	Processes,
	Segments,
	Senders,
} from './endpoints';
import type {
	BrevoEndpointInputs,
	BrevoEndpointOutputs,
} from './endpoints/types';
import {
	BrevoEndpointInputSchemas,
	BrevoEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BrevoSchema } from './schema';

export type BrevoPluginOptions = {
	/** Authentication method. Only api_key is supported. */
	authType?: PickAuth<'api_key'>;
	/** Optional: pass the API key directly (bypasses key manager) */
	key?: string;
	/** Optional: lifecycle hooks for endpoints */
	hooks?: InternalBrevoPlugin['hooks'];
	/** Optional: custom error handlers (merged with defaults) */
	errorHandlers?: CorsairErrorHandler;
	/** Permission configuration for the Brevo plugin. */
	permissions?: PluginPermissionsConfig<typeof brevoEndpointsNested>;
};

export type BrevoContext = CorsairPluginContext<
	typeof BrevoSchema,
	BrevoPluginOptions
>;

export type BrevoKeyBuilderContext = KeyBuilderContext<BrevoPluginOptions>;

export type BrevoBoundEndpoints = BindEndpoints<typeof brevoEndpointsNested>;

type BrevoEndpoint<K extends keyof BrevoEndpointOutputs> = CorsairEndpoint<
	BrevoContext,
	BrevoEndpointInputs[K],
	BrevoEndpointOutputs[K]
>;

export type BrevoEndpoints = {
	accountGet: BrevoEndpoint<'accountGet'>;
	contactsList: BrevoEndpoint<'contactsList'>;
	contactsGet: BrevoEndpoint<'contactsGet'>;
	contactsCreate: BrevoEndpoint<'contactsCreate'>;
	contactsUpdate: BrevoEndpoint<'contactsUpdate'>;
	contactsDelete: BrevoEndpoint<'contactsDelete'>;
	emailCampaignsList: BrevoEndpoint<'emailCampaignsList'>;
	emailCampaignsGet: BrevoEndpoint<'emailCampaignsGet'>;
	emailCampaignsCreate: BrevoEndpoint<'emailCampaignsCreate'>;
	emailCampaignsUpdate: BrevoEndpoint<'emailCampaignsUpdate'>;
	emailCampaignsDelete: BrevoEndpoint<'emailCampaignsDelete'>;
	emailCampaignsSendNow: BrevoEndpoint<'emailCampaignsSendNow'>;
	emailCampaignsSendTest: BrevoEndpoint<'emailCampaignsSendTest'>;
	contactsCreateDoubleOptIn: BrevoEndpoint<'contactsCreateDoubleOptIn'>;
	contactsImport: BrevoEndpoint<'contactsImport'>;
	listsList: BrevoEndpoint<'listsList'>;
	listsGet: BrevoEndpoint<'listsGet'>;
	listsCreate: BrevoEndpoint<'listsCreate'>;
	listsUpdate: BrevoEndpoint<'listsUpdate'>;
	listsDelete: BrevoEndpoint<'listsDelete'>;
	listsListContacts: BrevoEndpoint<'listsListContacts'>;
	listsAddContacts: BrevoEndpoint<'listsAddContacts'>;
	listsRemoveContacts: BrevoEndpoint<'listsRemoveContacts'>;
	foldersList: BrevoEndpoint<'foldersList'>;
	foldersGet: BrevoEndpoint<'foldersGet'>;
	foldersCreate: BrevoEndpoint<'foldersCreate'>;
	foldersUpdate: BrevoEndpoint<'foldersUpdate'>;
	foldersDelete: BrevoEndpoint<'foldersDelete'>;
	foldersListLists: BrevoEndpoint<'foldersListLists'>;
	attributesList: BrevoEndpoint<'attributesList'>;
	attributesCreate: BrevoEndpoint<'attributesCreate'>;
	attributesUpdate: BrevoEndpoint<'attributesUpdate'>;
	attributesDelete: BrevoEndpoint<'attributesDelete'>;
	segmentsList: BrevoEndpoint<'segmentsList'>;
	sendersList: BrevoEndpoint<'sendersList'>;
	emailTemplatesList: BrevoEndpoint<'emailTemplatesList'>;
	emailTemplatesGet: BrevoEndpoint<'emailTemplatesGet'>;
	emailTemplatesCreate: BrevoEndpoint<'emailTemplatesCreate'>;
	emailTemplatesUpdate: BrevoEndpoint<'emailTemplatesUpdate'>;
	emailTemplatesDelete: BrevoEndpoint<'emailTemplatesDelete'>;
	automationsGetCatalog: BrevoEndpoint<'automationsGetCatalog'>;
	automationsGetStepSchema: BrevoEndpoint<'automationsGetStepSchema'>;
	automationsList: BrevoEndpoint<'automationsList'>;
	automationsGet: BrevoEndpoint<'automationsGet'>;
	automationsValidate: BrevoEndpoint<'automationsValidate'>;
	automationsCreate: BrevoEndpoint<'automationsCreate'>;
	automationsUpdate: BrevoEndpoint<'automationsUpdate'>;
	automationsUpdateStatus: BrevoEndpoint<'automationsUpdateStatus'>;
	automationsGetMetrics: BrevoEndpoint<'automationsGetMetrics'>;
	processesGet: BrevoEndpoint<'processesGet'>;
};

const brevoEndpointsNested = {
	account: {
		get: Account.get,
	},
	contacts: {
		list: Contacts.list,
		get: Contacts.get,
		create: Contacts.create,
		update: Contacts.update,
		delete: Contacts.deleteContact,
		createDoubleOptIn: Contacts.createDoubleOptIn,
		import: Contacts.importContacts,
	},
	emailCampaigns: {
		list: EmailCampaigns.list,
		get: EmailCampaigns.get,
		create: EmailCampaigns.create,
		update: EmailCampaigns.update,
		delete: EmailCampaigns.deleteCampaign,
		sendNow: EmailCampaigns.sendNow,
		sendTest: EmailCampaigns.sendTest,
	},
	lists: {
		list: Lists.list,
		get: Lists.get,
		create: Lists.create,
		update: Lists.update,
		delete: Lists.deleteList,
		listContacts: Lists.listContacts,
		addContacts: Lists.addContacts,
		removeContacts: Lists.removeContacts,
	},
	folders: {
		list: Folders.list,
		get: Folders.get,
		create: Folders.create,
		update: Folders.update,
		delete: Folders.deleteFolder,
		listLists: Folders.listLists,
	},
	attributes: {
		list: Attributes.list,
		create: Attributes.create,
		update: Attributes.update,
		delete: Attributes.deleteAttribute,
	},
	segments: {
		list: Segments.list,
	},
	senders: {
		list: Senders.list,
	},
	emailTemplates: {
		list: EmailTemplates.list,
		get: EmailTemplates.get,
		create: EmailTemplates.create,
		update: EmailTemplates.update,
		delete: EmailTemplates.deleteTemplate,
	},
	automations: {
		getCatalog: Automations.getCatalog,
		getStepSchema: Automations.getStepSchema,
		list: Automations.list,
		get: Automations.get,
		validate: Automations.validate,
		create: Automations.create,
		update: Automations.update,
		updateStatus: Automations.updateStatus,
		getMetrics: Automations.getMetrics,
	},
	processes: {
		get: Processes.get,
	},
} as const;

const brevoWebhooksNested = {} as const;

export const brevoEndpointSchemas = {
	'account.get': {
		input: BrevoEndpointInputSchemas.accountGet,
		output: BrevoEndpointOutputSchemas.accountGet,
	},
	'contacts.list': {
		input: BrevoEndpointInputSchemas.contactsList,
		output: BrevoEndpointOutputSchemas.contactsList,
	},
	'contacts.get': {
		input: BrevoEndpointInputSchemas.contactsGet,
		output: BrevoEndpointOutputSchemas.contactsGet,
	},
	'contacts.create': {
		input: BrevoEndpointInputSchemas.contactsCreate,
		output: BrevoEndpointOutputSchemas.contactsCreate,
	},
	'contacts.update': {
		input: BrevoEndpointInputSchemas.contactsUpdate,
		output: BrevoEndpointOutputSchemas.contactsUpdate,
	},
	'contacts.delete': {
		input: BrevoEndpointInputSchemas.contactsDelete,
		output: BrevoEndpointOutputSchemas.contactsDelete,
	},
	'emailCampaigns.list': {
		input: BrevoEndpointInputSchemas.emailCampaignsList,
		output: BrevoEndpointOutputSchemas.emailCampaignsList,
	},
	'emailCampaigns.get': {
		input: BrevoEndpointInputSchemas.emailCampaignsGet,
		output: BrevoEndpointOutputSchemas.emailCampaignsGet,
	},
	'emailCampaigns.create': {
		input: BrevoEndpointInputSchemas.emailCampaignsCreate,
		output: BrevoEndpointOutputSchemas.emailCampaignsCreate,
	},
	'emailCampaigns.update': {
		input: BrevoEndpointInputSchemas.emailCampaignsUpdate,
		output: BrevoEndpointOutputSchemas.emailCampaignsUpdate,
	},
	'emailCampaigns.delete': {
		input: BrevoEndpointInputSchemas.emailCampaignsDelete,
		output: BrevoEndpointOutputSchemas.emailCampaignsDelete,
	},
	'emailCampaigns.sendNow': {
		input: BrevoEndpointInputSchemas.emailCampaignsSendNow,
		output: BrevoEndpointOutputSchemas.emailCampaignsSendNow,
	},
	'emailCampaigns.sendTest': {
		input: BrevoEndpointInputSchemas.emailCampaignsSendTest,
		output: BrevoEndpointOutputSchemas.emailCampaignsSendTest,
	},
	'contacts.createDoubleOptIn': {
		input: BrevoEndpointInputSchemas.contactsCreateDoubleOptIn,
		output: BrevoEndpointOutputSchemas.contactsCreateDoubleOptIn,
	},
	'contacts.import': {
		input: BrevoEndpointInputSchemas.contactsImport,
		output: BrevoEndpointOutputSchemas.contactsImport,
	},
	'lists.list': {
		input: BrevoEndpointInputSchemas.listsList,
		output: BrevoEndpointOutputSchemas.listsList,
	},
	'lists.get': {
		input: BrevoEndpointInputSchemas.listsGet,
		output: BrevoEndpointOutputSchemas.listsGet,
	},
	'lists.create': {
		input: BrevoEndpointInputSchemas.listsCreate,
		output: BrevoEndpointOutputSchemas.listsCreate,
	},
	'lists.update': {
		input: BrevoEndpointInputSchemas.listsUpdate,
		output: BrevoEndpointOutputSchemas.listsUpdate,
	},
	'lists.delete': {
		input: BrevoEndpointInputSchemas.listsDelete,
		output: BrevoEndpointOutputSchemas.listsDelete,
	},
	'lists.listContacts': {
		input: BrevoEndpointInputSchemas.listsListContacts,
		output: BrevoEndpointOutputSchemas.listsListContacts,
	},
	'lists.addContacts': {
		input: BrevoEndpointInputSchemas.listsAddContacts,
		output: BrevoEndpointOutputSchemas.listsAddContacts,
	},
	'lists.removeContacts': {
		input: BrevoEndpointInputSchemas.listsRemoveContacts,
		output: BrevoEndpointOutputSchemas.listsRemoveContacts,
	},
	'folders.list': {
		input: BrevoEndpointInputSchemas.foldersList,
		output: BrevoEndpointOutputSchemas.foldersList,
	},
	'folders.get': {
		input: BrevoEndpointInputSchemas.foldersGet,
		output: BrevoEndpointOutputSchemas.foldersGet,
	},
	'folders.create': {
		input: BrevoEndpointInputSchemas.foldersCreate,
		output: BrevoEndpointOutputSchemas.foldersCreate,
	},
	'folders.update': {
		input: BrevoEndpointInputSchemas.foldersUpdate,
		output: BrevoEndpointOutputSchemas.foldersUpdate,
	},
	'folders.delete': {
		input: BrevoEndpointInputSchemas.foldersDelete,
		output: BrevoEndpointOutputSchemas.foldersDelete,
	},
	'folders.listLists': {
		input: BrevoEndpointInputSchemas.foldersListLists,
		output: BrevoEndpointOutputSchemas.foldersListLists,
	},
	'attributes.list': {
		input: BrevoEndpointInputSchemas.attributesList,
		output: BrevoEndpointOutputSchemas.attributesList,
	},
	'attributes.create': {
		input: BrevoEndpointInputSchemas.attributesCreate,
		output: BrevoEndpointOutputSchemas.attributesCreate,
	},
	'attributes.update': {
		input: BrevoEndpointInputSchemas.attributesUpdate,
		output: BrevoEndpointOutputSchemas.attributesUpdate,
	},
	'attributes.delete': {
		input: BrevoEndpointInputSchemas.attributesDelete,
		output: BrevoEndpointOutputSchemas.attributesDelete,
	},
	'segments.list': {
		input: BrevoEndpointInputSchemas.segmentsList,
		output: BrevoEndpointOutputSchemas.segmentsList,
	},
	'senders.list': {
		input: BrevoEndpointInputSchemas.sendersList,
		output: BrevoEndpointOutputSchemas.sendersList,
	},
	'emailTemplates.list': {
		input: BrevoEndpointInputSchemas.emailTemplatesList,
		output: BrevoEndpointOutputSchemas.emailTemplatesList,
	},
	'emailTemplates.get': {
		input: BrevoEndpointInputSchemas.emailTemplatesGet,
		output: BrevoEndpointOutputSchemas.emailTemplatesGet,
	},
	'emailTemplates.create': {
		input: BrevoEndpointInputSchemas.emailTemplatesCreate,
		output: BrevoEndpointOutputSchemas.emailTemplatesCreate,
	},
	'emailTemplates.update': {
		input: BrevoEndpointInputSchemas.emailTemplatesUpdate,
		output: BrevoEndpointOutputSchemas.emailTemplatesUpdate,
	},
	'emailTemplates.delete': {
		input: BrevoEndpointInputSchemas.emailTemplatesDelete,
		output: BrevoEndpointOutputSchemas.emailTemplatesDelete,
	},
	'automations.getCatalog': {
		input: BrevoEndpointInputSchemas.automationsGetCatalog,
		output: BrevoEndpointOutputSchemas.automationsGetCatalog,
	},
	'automations.getStepSchema': {
		input: BrevoEndpointInputSchemas.automationsGetStepSchema,
		output: BrevoEndpointOutputSchemas.automationsGetStepSchema,
	},
	'automations.list': {
		input: BrevoEndpointInputSchemas.automationsList,
		output: BrevoEndpointOutputSchemas.automationsList,
	},
	'automations.get': {
		input: BrevoEndpointInputSchemas.automationsGet,
		output: BrevoEndpointOutputSchemas.automationsGet,
	},
	'automations.validate': {
		input: BrevoEndpointInputSchemas.automationsValidate,
		output: BrevoEndpointOutputSchemas.automationsValidate,
	},
	'automations.create': {
		input: BrevoEndpointInputSchemas.automationsCreate,
		output: BrevoEndpointOutputSchemas.automationsCreate,
	},
	'automations.update': {
		input: BrevoEndpointInputSchemas.automationsUpdate,
		output: BrevoEndpointOutputSchemas.automationsUpdate,
	},
	'automations.updateStatus': {
		input: BrevoEndpointInputSchemas.automationsUpdateStatus,
		output: BrevoEndpointOutputSchemas.automationsUpdateStatus,
	},
	'automations.getMetrics': {
		input: BrevoEndpointInputSchemas.automationsGetMetrics,
		output: BrevoEndpointOutputSchemas.automationsGetMetrics,
	},
	'processes.get': {
		input: BrevoEndpointInputSchemas.processesGet,
		output: BrevoEndpointOutputSchemas.processesGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof brevoEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const brevoEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Get Brevo account details, plans, and relay settings',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'List Brevo contacts with filtering and pagination',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Get a Brevo contact by ID or email identifier',
	},
	'contacts.create': {
		riskLevel: 'write',
		description: 'Create a new Brevo contact',
	},
	'contacts.update': {
		riskLevel: 'write',
		description: 'Update an existing Brevo contact by ID or email identifier',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Brevo contact [DESTRUCTIVE · IRREVERSIBLE]',
	},
	'emailCampaigns.list': {
		riskLevel: 'read',
		description: 'List Brevo email campaigns with filtering and pagination',
	},
	'emailCampaigns.get': {
		riskLevel: 'read',
		description: 'Get a Brevo email campaign by campaign ID',
	},
	'emailCampaigns.create': {
		riskLevel: 'write',
		description: 'Create a new Brevo email campaign',
	},
	'emailCampaigns.update': {
		riskLevel: 'write',
		description: 'Update an existing Brevo email campaign',
	},
	'emailCampaigns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Brevo email campaign [DESTRUCTIVE · IRREVERSIBLE]',
	},
	'emailCampaigns.sendNow': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Send a Brevo email campaign immediately',
	},
	'emailCampaigns.sendTest': {
		riskLevel: 'write',
		description: 'Send a test email for a Brevo email campaign',
	},
	'contacts.createDoubleOptIn': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Email someone a double opt-in confirmation. They join the lists once they confirm. Use it behind your own sign-up form: Brevo has no API that creates forms',
	},
	'contacts.import': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Import contacts in bulk into lists from a file URL, CSV text or JSON. Updates existing contacts by default. Runs in the background',
	},
	'lists.list': {
		riskLevel: 'read',
		description: 'List contact lists with their folder and size',
	},
	'lists.get': {
		riskLevel: 'read',
		description: 'Get a contact list with its size and campaign statistics',
	},
	'lists.create': {
		riskLevel: 'write',
		description: 'Create a contact list in a folder',
	},
	'lists.update': {
		riskLevel: 'write',
		description: 'Rename a contact list or move it to another folder',
	},
	'lists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a contact list. Its contacts stay in the account [DESTRUCTIVE · IRREVERSIBLE]',
	},
	'lists.listContacts': {
		riskLevel: 'read',
		description: 'List the contacts in a contact list',
	},
	'lists.addContacts': {
		riskLevel: 'write',
		description:
			'Add up to 150 existing contacts to a contact list. Brevo needs a few seconds before they show in it or can be removed',
	},
	'lists.removeContacts': {
		riskLevel: 'destructive',
		description:
			'Remove up to 150 contacts, or all of them, from a contact list',
	},
	'folders.list': {
		riskLevel: 'read',
		description: 'List the folders that hold contact lists',
	},
	'folders.get': {
		riskLevel: 'read',
		description: 'Get a contact list folder',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Create a folder for contact lists',
	},
	'folders.update': {
		riskLevel: 'write',
		description: 'Rename a contact list folder',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a folder and every contact list in it [DESTRUCTIVE · IRREVERSIBLE]',
	},
	'folders.listLists': {
		riskLevel: 'read',
		description: 'List the contact lists in a folder',
	},
	'attributes.list': {
		riskLevel: 'read',
		description: 'List the contact attributes (custom fields) of the account',
	},
	'attributes.create': {
		riskLevel: 'write',
		description: 'Create a contact attribute (custom field)',
	},
	'attributes.update': {
		riskLevel: 'write',
		description: 'Change the values, options or formula of a contact attribute',
	},
	'attributes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contact attribute [DESTRUCTIVE · IRREVERSIBLE]',
	},
	'segments.list': {
		riskLevel: 'read',
		description: 'List contact segments with their ids',
	},
	'senders.list': {
		riskLevel: 'read',
		description: 'List the senders that campaigns and templates can send from',
	},
	'emailTemplates.list': {
		riskLevel: 'read',
		description: 'List email templates, automation templates included',
	},
	'emailTemplates.get': {
		riskLevel: 'read',
		description: 'Get an email template with its HTML',
	},
	'emailTemplates.create': {
		riskLevel: 'write',
		description:
			'Create an email template. It is inactive unless isActive is true',
	},
	'emailTemplates.update': {
		riskLevel: 'write',
		description: 'Update or activate an email template',
	},
	'emailTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an inactive email template [DESTRUCTIVE · IRREVERSIBLE]',
	},
	'automations.getCatalog': {
		riskLevel: 'read',
		description:
			'List the trigger and step types this account can use in an automation',
	},
	'automations.getStepSchema': {
		riskLevel: 'read',
		description: 'Get the fields of one automation trigger or step type',
	},
	'automations.list': {
		riskLevel: 'read',
		description: 'List marketing automations with their status',
	},
	'automations.get': {
		riskLevel: 'read',
		description: 'Get a marketing automation with its triggers and steps',
	},
	'automations.validate': {
		riskLevel: 'read',
		description: 'Check an automation without creating or changing anything',
	},
	'automations.create': {
		riskLevel: 'write',
		description:
			'Create a marketing automation as a draft. Start it with automations.updateStatus',
	},
	'automations.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Replace the triggers and steps of a marketing automation, running ones included',
	},
	'automations.updateStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Activate, pause or stop a marketing automation. Active ones message real contacts',
	},
	'automations.getMetrics': {
		riskLevel: 'read',
		description:
			'Get contacts, conversions and message results of a marketing automation',
	},
	'processes.get': {
		riskLevel: 'read',
		description:
			'Get the status of a background process, such as a contact import',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof brevoEndpointsNested>;

export const brevoAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type BaseBrevoPlugin<T extends BrevoPluginOptions> = CorsairPlugin<
	'brevo',
	typeof BrevoSchema,
	typeof brevoEndpointsNested,
	typeof brevoWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalBrevoPlugin = BaseBrevoPlugin<BrevoPluginOptions>;

export type ExternalBrevoPlugin<T extends BrevoPluginOptions> =
	BaseBrevoPlugin<T>;

export function brevo<const T extends BrevoPluginOptions>(
	incomingOptions: BrevoPluginOptions & T = {} as BrevoPluginOptions & T,
): ExternalBrevoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'brevo',
		authConfig: brevoAuthConfig,
		schema: BrevoSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: undefined,
		endpoints: brevoEndpointsNested,
		webhooks: brevoWebhooksNested,
		endpointMeta: brevoEndpointMeta,
		endpointSchemas: brevoEndpointSchemas,
		pluginWebhookMatcher: undefined,
		errorHandlers: (() => {
			const { DEFAULT: defaultHandler, ...specificDefaults } = errorHandlers;
			return {
				...specificDefaults,
				...(options.errorHandlers || {}),
				DEFAULT: options.errorHandlers?.DEFAULT || defaultHandler,
			};
		})(),
		keyBuilder: async (ctx: BrevoKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (!res) {
					throw new AuthMissingError('brevo', 'api_key');
				}
				return res;
			}

			throw new AuthMissingError('brevo', 'api_key');
		},
	} satisfies InternalBrevoPlugin;
}

export type {
	AccountGetInput,
	AccountGetResponse,
	BrevoEndpointInputs,
	BrevoEndpointOutputs,
	CampaignItem,
	Contact,
	ContactsCreateInput,
	ContactsCreateResponse,
	ContactsDeleteInput,
	ContactsDeleteResponse,
	ContactsGetInput,
	ContactsGetResponse,
	ContactsListInput,
	ContactsListResponse,
	ContactsUpdateInput,
	ContactsUpdateResponse,
	EmailCampaignsCreateInput,
	EmailCampaignsCreateResponse,
	EmailCampaignsDeleteInput,
	EmailCampaignsDeleteResponse,
	EmailCampaignsGetInput,
	EmailCampaignsGetResponse,
	EmailCampaignsListInput,
	EmailCampaignsListResponse,
	EmailCampaignsSendNowInput,
	EmailCampaignsSendNowResponse,
	EmailCampaignsSendTestInput,
	EmailCampaignsSendTestResponse,
	EmailCampaignsUpdateInput,
	EmailCampaignsUpdateResponse,
} from './endpoints/types';
