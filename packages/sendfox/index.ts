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
	automationsList,
	campaignsGet,
	campaignsList,
	contactsCreate,
	contactsGet,
	contactsGetByEmail,
	contactsList,
	contactsUnsubscribe,
	contactsUnsubscribed,
	fieldsGet,
	fieldsList,
	formsList,
	listsContacts,
	listsCreate,
	listsGet,
	listsList,
	listsRemoveContact,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SendfoxSchema } from './schema';

export type { SendfoxContext };

const endpointsNested = {
	contacts: {
		create: contactsCreate,
		getByEmail: contactsGetByEmail,
		get: contactsGet,
		list: contactsList,
		unsubscribed: contactsUnsubscribed,
		unsubscribe: contactsUnsubscribe,
	},
	lists: {
		create: listsCreate,
		removeContact: listsRemoveContact,
		contacts: listsContacts,
		get: listsGet,
		list: listsList,
	},
	automations: {
		list: automationsList,
	},
	campaigns: {
		get: campaignsGet,
		list: campaignsList,
	},
	fields: {
		get: fieldsGet,
		list: fieldsList,
	},
	account: {
		me: accountMe,
	},
	forms: {
		list: formsList,
	},
} as const;

const webhooksNested = {} as const;

export const endpointSchemas = {
	'contacts.create': {
		input: EndpointInputSchemas['contacts.create'],
		output: EndpointOutputSchemas['contacts.create'],
	},
	'lists.create': {
		input: EndpointInputSchemas['lists.create'],
		output: EndpointOutputSchemas['lists.create'],
	},
	'lists.removeContact': {
		input: EndpointInputSchemas['lists.removeContact'],
		output: EndpointOutputSchemas['lists.removeContact'],
	},
	'automations.list': {
		input: EndpointInputSchemas['automations.list'],
		output: EndpointOutputSchemas['automations.list'],
	},
	'campaigns.get': {
		input: EndpointInputSchemas['campaigns.get'],
		output: EndpointOutputSchemas['campaigns.get'],
	},
	'campaigns.list': {
		input: EndpointInputSchemas['campaigns.list'],
		output: EndpointOutputSchemas['campaigns.list'],
	},
	'fields.get': {
		input: EndpointInputSchemas['fields.get'],
		output: EndpointOutputSchemas['fields.get'],
	},
	'contacts.getByEmail': {
		input: EndpointInputSchemas['contacts.getByEmail'],
		output: EndpointOutputSchemas['contacts.getByEmail'],
	},
	'contacts.get': {
		input: EndpointInputSchemas['contacts.get'],
		output: EndpointOutputSchemas['contacts.get'],
	},
	'contacts.list': {
		input: EndpointInputSchemas['contacts.list'],
		output: EndpointOutputSchemas['contacts.list'],
	},
	'lists.contacts': {
		input: EndpointInputSchemas['lists.contacts'],
		output: EndpointOutputSchemas['lists.contacts'],
	},
	'account.me': {
		input: EndpointInputSchemas['account.me'],
		output: EndpointOutputSchemas['account.me'],
	},
	'forms.list': {
		input: EndpointInputSchemas['forms.list'],
		output: EndpointOutputSchemas['forms.list'],
	},
	'lists.get': {
		input: EndpointInputSchemas['lists.get'],
		output: EndpointOutputSchemas['lists.get'],
	},
	'lists.list': {
		input: EndpointInputSchemas['lists.list'],
		output: EndpointOutputSchemas['lists.list'],
	},
	'fields.list': {
		input: EndpointInputSchemas['fields.list'],
		output: EndpointOutputSchemas['fields.list'],
	},
	'contacts.unsubscribed': {
		input: EndpointInputSchemas['contacts.unsubscribed'],
		output: EndpointOutputSchemas['contacts.unsubscribed'],
	},
	'contacts.unsubscribe': {
		input: EndpointInputSchemas['contacts.unsubscribe'],
		output: EndpointOutputSchemas['contacts.unsubscribe'],
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof endpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

const endpointMeta = {
	'contacts.create': write(
		'Create a contact. The email address is not stored.',
	),
	'lists.create': write('Create a list.'),
	'lists.removeContact': destructive('Remove a contact from a list.'),
	'automations.list': read('List automations.'),
	'campaigns.get': read('Get a campaign by id.'),
	'campaigns.list': read('List campaigns.'),
	'fields.get': read('List contact fields.'),
	'contacts.getByEmail': read(
		'Find a contact by email. The email address is not stored.',
	),
	'contacts.get': read('Get a contact by id. The email address is not stored.'),
	'contacts.list': read('List contacts. Email addresses are not stored.'),
	'lists.contacts': read(
		'List contacts in a list. Email addresses are not stored.',
	),
	'account.me': read('Get the authenticated account.'),
	'forms.list': read('List forms.'),
	'lists.get': read('Get a list by id.'),
	'lists.list': read('List contact lists.'),
	'fields.list': read('List custom contact fields.'),
	'contacts.unsubscribed': read(
		'List unsubscribed contacts. Email addresses are not stored.',
	),
	'contacts.unsubscribe': write(
		'Unsubscribe a contact from the account. The email address is not stored.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof endpointsNested>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const authConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type SendfoxPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalSendfoxPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpointsNested>;
};

export type SendfoxKeyBuilderContext = KeyBuilderContext<SendfoxPluginOptions>;

export type BaseSendfoxPlugin<T extends SendfoxPluginOptions> = CorsairPlugin<
	'sendfox',
	typeof SendfoxSchema,
	typeof endpointsNested,
	typeof webhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalSendfoxPlugin = BaseSendfoxPlugin<SendfoxPluginOptions>;
export type ExternalSendfoxPlugin<T extends SendfoxPluginOptions> =
	BaseSendfoxPlugin<T>;

export function sendfox<const T extends SendfoxPluginOptions>(
	incomingOptions: SendfoxPluginOptions & T = {} as SendfoxPluginOptions & T,
): ExternalSendfoxPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'sendfox',
		authConfig,
		schema: SendfoxSchema,
		options,
		hooks: options.hooks,
		endpoints: endpointsNested,
		webhooks: webhooksNested,
		endpointMeta,
		endpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: SendfoxKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('sendfox', 'api_key');
				return key;
			}
			if (source === 'endpoint')
				throw new AuthMissingError('sendfox', 'api_key');
			return '';
		},
	} satisfies InternalSendfoxPlugin;
}
