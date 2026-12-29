import type {
	BindEndpoints,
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
import { dialMyCallsEndpointsNested } from './endpoints';
import {
	DialMyCallsEndpointInputSchemas,
	DialMyCallsEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DialMyCallsSchema } from './schema';

export type DialMyCallsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalDialMyCallsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dialMyCallsEndpointsNested>;
};

export type DialMyCallsContext = CorsairPluginContext<
	typeof DialMyCallsSchema,
	DialMyCallsPluginOptions
>;

export type DialMyCallsKeyBuilderContext =
	KeyBuilderContext<DialMyCallsPluginOptions>;
export type DialMyCallsBoundEndpoints = BindEndpoints<
	typeof dialMyCallsEndpointsNested
>;

const dialMyCallsEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Retrieve account credit balance and creation details',
	},
	'callerIds.add': {
		riskLevel: 'write',
		description: 'Add a caller ID to the account',
	},
	'callerIds.addUnverified': {
		riskLevel: 'destructive',
		description: 'Start caller ID verification by phone',
	},
	'callerIds.verify': {
		riskLevel: 'write',
		description: 'Verify a caller ID using its PIN',
	},
	'callerIds.get': { riskLevel: 'read', description: 'Retrieve one caller ID' },
	'callerIds.update': {
		riskLevel: 'write',
		description: 'Update a caller ID display name',
	},
	'callerIds.delete': {
		riskLevel: 'destructive',
		description: 'Delete a caller ID',
	},
	'callerIds.list': {
		riskLevel: 'read',
		description: 'List caller IDs with optional Range pagination',
	},
	'calls.create': {
		riskLevel: 'destructive',
		description: 'Schedule or send a credit-consuming outbound call broadcast',
	},
	'calls.get': {
		riskLevel: 'read',
		description: 'Retrieve an outbound call broadcast',
	},
	'calls.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel an outbound call broadcast',
	},
	'calls.listRecipients': {
		riskLevel: 'read',
		description: 'List recipients and delivery results for a call',
	},
	'calls.list': {
		riskLevel: 'read',
		description: 'List call broadcasts with optional Range pagination',
	},
	'contacts.add': {
		riskLevel: 'write',
		description: 'Add a contact and optional group memberships',
	},
	'contacts.get': { riskLevel: 'read', description: 'Retrieve one contact' },
	'contacts.update': { riskLevel: 'write', description: 'Update a contact' },
	'contacts.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a contact',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'List contacts with optional Range pagination',
	},
	'contacts.listInGroup': {
		riskLevel: 'read',
		description: 'List group contacts with optional Range pagination',
	},
	'groups.add': { riskLevel: 'write', description: 'Create a contact group' },
	'groups.get': {
		riskLevel: 'read',
		description: 'Retrieve one contact group',
	},
	'groups.update': {
		riskLevel: 'write',
		description: 'Rename a contact group',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a contact group',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'List groups with optional Range pagination',
	},
	'keywords.get': {
		riskLevel: 'read',
		description: 'Retrieve one SMS keyword',
	},
	'keywords.delete': {
		riskLevel: 'destructive',
		description: 'Delete an SMS keyword',
	},
	'keywords.list': {
		riskLevel: 'read',
		description: 'List keywords with optional Range pagination',
	},
	'recordings.createTts': {
		riskLevel: 'write',
		description: 'Create a text-to-speech recording from supplied text',
	},
	'recordings.createFromUrl': {
		riskLevel: 'write',
		description: 'Create a recording from an MP3 or WAV URL',
	},
	'recordings.createByPhone': {
		riskLevel: 'destructive',
		description: 'Place a recording prompt call to the supplied phone number',
	},
	'recordings.get': {
		riskLevel: 'read',
		description: 'Retrieve one recording',
	},
	'recordings.update': {
		riskLevel: 'write',
		description: 'Rename a recording',
	},
	'recordings.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a recording',
	},
	'recordings.list': {
		riskLevel: 'read',
		description: 'List recordings with optional Range pagination',
	},
	'texts.create': {
		riskLevel: 'destructive',
		description: 'Schedule or send a credit-consuming outbound text broadcast',
	},
	'texts.get': {
		riskLevel: 'read',
		description: 'Retrieve an outbound text broadcast',
	},
	'texts.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel an outbound text broadcast',
	},
	'texts.listRecipients': {
		riskLevel: 'read',
		description: 'List recipients and delivery results for a text',
	},
	'texts.list': {
		riskLevel: 'read',
		description: 'List outgoing text broadcasts with optional Range pagination',
	},
	'texts.getIncoming': {
		riskLevel: 'read',
		description: 'Retrieve one received text message',
	},
	'texts.deleteIncoming': {
		riskLevel: 'destructive',
		description: 'Delete one received text message',
	},
	'texts.listIncoming': {
		riskLevel: 'read',
		description: 'List received text messages with optional Range pagination',
	},
	'texts.listShortcodes': {
		riskLevel: 'read',
		description: 'List available shortcodes with optional Range pagination',
	},
	'vanityNumbers.get': {
		riskLevel: 'read',
		description: 'Retrieve one vanity number',
	},
	'vanityNumbers.update': {
		riskLevel: 'write',
		description: 'Change call handling options for a vanity number',
	},
	'vanityNumbers.delete': {
		riskLevel: 'destructive',
		description: 'Delete a vanity number',
	},
	'vanityNumbers.list': {
		riskLevel: 'read',
		description: 'List vanity numbers with optional Range pagination',
	},
	'vanityNumbers.listVoicemails': {
		riskLevel: 'read',
		description: 'List voicemail recordings for a vanity number',
	},
	'vanityNumbers.getVoicemail': {
		riskLevel: 'read',
		description:
			'Retrieve the documented voicemail result list for a vanity number',
	},
	'vanityNumbers.deleteVoicemail': {
		riskLevel: 'destructive',
		description: 'Delete a vanity number voicemail',
	},
	'accessAccounts.add': {
		riskLevel: 'write',
		description: 'Create a sub-account with account access',
	},
	'accessAccounts.get': {
		riskLevel: 'read',
		description: 'Retrieve one access account',
	},
	'accessAccounts.update': {
		riskLevel: 'write',
		description: 'Update an access account name, email, or password',
	},
	'accessAccounts.delete': {
		riskLevel: 'destructive',
		description: 'Delete an access account',
	},
	'accessAccounts.list': {
		riskLevel: 'read',
		description: 'List access accounts with optional Range pagination',
	},
	'doNotContacts.list': {
		riskLevel: 'read',
		description: 'List do-not-contact entries with optional Range pagination',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof dialMyCallsEndpointsNested
>;

export const dialMyCallsEndpointSchemas = {
	'account.get': {
		input: DialMyCallsEndpointInputSchemas.getAccount,
		output: DialMyCallsEndpointOutputSchemas.getAccount,
	},
	'callerIds.add': {
		input: DialMyCallsEndpointInputSchemas.addCallerId,
		output: DialMyCallsEndpointOutputSchemas.addCallerId,
	},
	'callerIds.addUnverified': {
		input: DialMyCallsEndpointInputSchemas.addUnverifiedCallerId,
		output: DialMyCallsEndpointOutputSchemas.addUnverifiedCallerId,
	},
	'callerIds.verify': {
		input: DialMyCallsEndpointInputSchemas.verifyCallerId,
		output: DialMyCallsEndpointOutputSchemas.verifyCallerId,
	},
	'callerIds.get': {
		input: DialMyCallsEndpointInputSchemas.getCallerId,
		output: DialMyCallsEndpointOutputSchemas.getCallerId,
	},
	'callerIds.update': {
		input: DialMyCallsEndpointInputSchemas.updateCallerId,
		output: DialMyCallsEndpointOutputSchemas.updateCallerId,
	},
	'callerIds.delete': {
		input: DialMyCallsEndpointInputSchemas.deleteCallerId,
		output: DialMyCallsEndpointOutputSchemas.deleteCallerId,
	},
	'callerIds.list': {
		input: DialMyCallsEndpointInputSchemas.listCallerIds,
		output: DialMyCallsEndpointOutputSchemas.listCallerIds,
	},
	'calls.create': {
		input: DialMyCallsEndpointInputSchemas.createCall,
		output: DialMyCallsEndpointOutputSchemas.createCall,
	},
	'calls.get': {
		input: DialMyCallsEndpointInputSchemas.getCall,
		output: DialMyCallsEndpointOutputSchemas.getCall,
	},
	'calls.cancel': {
		input: DialMyCallsEndpointInputSchemas.cancelCall,
		output: DialMyCallsEndpointOutputSchemas.cancelCall,
	},
	'calls.listRecipients': {
		input: DialMyCallsEndpointInputSchemas.listCallRecipients,
		output: DialMyCallsEndpointOutputSchemas.listCallRecipients,
	},
	'calls.list': {
		input: DialMyCallsEndpointInputSchemas.listCalls,
		output: DialMyCallsEndpointOutputSchemas.listCalls,
	},
	'contacts.add': {
		input: DialMyCallsEndpointInputSchemas.addContact,
		output: DialMyCallsEndpointOutputSchemas.addContact,
	},
	'contacts.get': {
		input: DialMyCallsEndpointInputSchemas.getContact,
		output: DialMyCallsEndpointOutputSchemas.getContact,
	},
	'contacts.update': {
		input: DialMyCallsEndpointInputSchemas.updateContact,
		output: DialMyCallsEndpointOutputSchemas.updateContact,
	},
	'contacts.delete': {
		input: DialMyCallsEndpointInputSchemas.deleteContact,
		output: DialMyCallsEndpointOutputSchemas.deleteContact,
	},
	'contacts.list': {
		input: DialMyCallsEndpointInputSchemas.listContacts,
		output: DialMyCallsEndpointOutputSchemas.listContacts,
	},
	'contacts.listInGroup': {
		input: DialMyCallsEndpointInputSchemas.listContactsInGroup,
		output: DialMyCallsEndpointOutputSchemas.listContactsInGroup,
	},
	'groups.add': {
		input: DialMyCallsEndpointInputSchemas.addGroup,
		output: DialMyCallsEndpointOutputSchemas.addGroup,
	},
	'groups.get': {
		input: DialMyCallsEndpointInputSchemas.getGroup,
		output: DialMyCallsEndpointOutputSchemas.getGroup,
	},
	'groups.update': {
		input: DialMyCallsEndpointInputSchemas.updateGroup,
		output: DialMyCallsEndpointOutputSchemas.updateGroup,
	},
	'groups.delete': {
		input: DialMyCallsEndpointInputSchemas.deleteGroup,
		output: DialMyCallsEndpointOutputSchemas.deleteGroup,
	},
	'groups.list': {
		input: DialMyCallsEndpointInputSchemas.listGroups,
		output: DialMyCallsEndpointOutputSchemas.listGroups,
	},
	'keywords.get': {
		input: DialMyCallsEndpointInputSchemas.getKeyword,
		output: DialMyCallsEndpointOutputSchemas.getKeyword,
	},
	'keywords.delete': {
		input: DialMyCallsEndpointInputSchemas.deleteKeyword,
		output: DialMyCallsEndpointOutputSchemas.deleteKeyword,
	},
	'keywords.list': {
		input: DialMyCallsEndpointInputSchemas.listKeywords,
		output: DialMyCallsEndpointOutputSchemas.listKeywords,
	},
	'recordings.createTts': {
		input: DialMyCallsEndpointInputSchemas.createRecordingTts,
		output: DialMyCallsEndpointOutputSchemas.createRecordingTts,
	},
	'recordings.createFromUrl': {
		input: DialMyCallsEndpointInputSchemas.createRecordingUrl,
		output: DialMyCallsEndpointOutputSchemas.createRecordingUrl,
	},
	'recordings.createByPhone': {
		input: DialMyCallsEndpointInputSchemas.createRecordingPhone,
		output: DialMyCallsEndpointOutputSchemas.createRecordingPhone,
	},
	'recordings.get': {
		input: DialMyCallsEndpointInputSchemas.getRecording,
		output: DialMyCallsEndpointOutputSchemas.getRecording,
	},
	'recordings.update': {
		input: DialMyCallsEndpointInputSchemas.updateRecording,
		output: DialMyCallsEndpointOutputSchemas.updateRecording,
	},
	'recordings.delete': {
		input: DialMyCallsEndpointInputSchemas.deleteRecording,
		output: DialMyCallsEndpointOutputSchemas.deleteRecording,
	},
	'recordings.list': {
		input: DialMyCallsEndpointInputSchemas.listRecordings,
		output: DialMyCallsEndpointOutputSchemas.listRecordings,
	},
	'texts.create': {
		input: DialMyCallsEndpointInputSchemas.createText,
		output: DialMyCallsEndpointOutputSchemas.createText,
	},
	'texts.get': {
		input: DialMyCallsEndpointInputSchemas.getText,
		output: DialMyCallsEndpointOutputSchemas.getText,
	},
	'texts.cancel': {
		input: DialMyCallsEndpointInputSchemas.cancelText,
		output: DialMyCallsEndpointOutputSchemas.cancelText,
	},
	'texts.listRecipients': {
		input: DialMyCallsEndpointInputSchemas.listTextRecipients,
		output: DialMyCallsEndpointOutputSchemas.listTextRecipients,
	},
	'texts.list': {
		input: DialMyCallsEndpointInputSchemas.listTexts,
		output: DialMyCallsEndpointOutputSchemas.listTexts,
	},
	'texts.getIncoming': {
		input: DialMyCallsEndpointInputSchemas.getIncomingText,
		output: DialMyCallsEndpointOutputSchemas.getIncomingText,
	},
	'texts.deleteIncoming': {
		input: DialMyCallsEndpointInputSchemas.deleteIncomingText,
		output: DialMyCallsEndpointOutputSchemas.deleteIncomingText,
	},
	'texts.listIncoming': {
		input: DialMyCallsEndpointInputSchemas.listIncomingTexts,
		output: DialMyCallsEndpointOutputSchemas.listIncomingTexts,
	},
	'texts.listShortcodes': {
		input: DialMyCallsEndpointInputSchemas.listShortcodes,
		output: DialMyCallsEndpointOutputSchemas.listShortcodes,
	},
	'vanityNumbers.get': {
		input: DialMyCallsEndpointInputSchemas.getVanityNumber,
		output: DialMyCallsEndpointOutputSchemas.getVanityNumber,
	},
	'vanityNumbers.update': {
		input: DialMyCallsEndpointInputSchemas.updateVanityNumber,
		output: DialMyCallsEndpointOutputSchemas.updateVanityNumber,
	},
	'vanityNumbers.delete': {
		input: DialMyCallsEndpointInputSchemas.deleteVanityNumber,
		output: DialMyCallsEndpointOutputSchemas.deleteVanityNumber,
	},
	'vanityNumbers.list': {
		input: DialMyCallsEndpointInputSchemas.listVanityNumbers,
		output: DialMyCallsEndpointOutputSchemas.listVanityNumbers,
	},
	'vanityNumbers.listVoicemails': {
		input: DialMyCallsEndpointInputSchemas.listVanityVoicemails,
		output: DialMyCallsEndpointOutputSchemas.listVanityVoicemails,
	},
	'vanityNumbers.getVoicemail': {
		input: DialMyCallsEndpointInputSchemas.getVanityVoicemail,
		output: DialMyCallsEndpointOutputSchemas.getVanityVoicemail,
	},
	'vanityNumbers.deleteVoicemail': {
		input: DialMyCallsEndpointInputSchemas.deleteVanityVoicemail,
		output: DialMyCallsEndpointOutputSchemas.deleteVanityVoicemail,
	},
	'accessAccounts.add': {
		input: DialMyCallsEndpointInputSchemas.addAccessAccount,
		output: DialMyCallsEndpointOutputSchemas.addAccessAccount,
	},
	'accessAccounts.get': {
		input: DialMyCallsEndpointInputSchemas.getAccessAccount,
		output: DialMyCallsEndpointOutputSchemas.getAccessAccount,
	},
	'accessAccounts.update': {
		input: DialMyCallsEndpointInputSchemas.updateAccessAccount,
		output: DialMyCallsEndpointOutputSchemas.updateAccessAccount,
	},
	'accessAccounts.delete': {
		input: DialMyCallsEndpointInputSchemas.deleteAccessAccount,
		output: DialMyCallsEndpointOutputSchemas.deleteAccessAccount,
	},
	'accessAccounts.list': {
		input: DialMyCallsEndpointInputSchemas.listAccessAccounts,
		output: DialMyCallsEndpointOutputSchemas.listAccessAccounts,
	},
	'doNotContacts.list': {
		input: DialMyCallsEndpointInputSchemas.listDoNotContacts,
		output: DialMyCallsEndpointOutputSchemas.listDoNotContacts,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof dialMyCallsEndpointsNested
>;

const defaultAuthType = 'api_key' as const;

export const dialMyCallsAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseDialMyCallsPlugin<T extends DialMyCallsPluginOptions> =
	CorsairPlugin<
		'dialmycalls',
		typeof DialMyCallsSchema,
		typeof dialMyCallsEndpointsNested,
		{},
		T,
		typeof defaultAuthType
	>;

export type InternalDialMyCallsPlugin =
	BaseDialMyCallsPlugin<DialMyCallsPluginOptions>;
export type ExternalDialMyCallsPlugin<T extends DialMyCallsPluginOptions> =
	BaseDialMyCallsPlugin<T>;

export function dialmycalls<const T extends DialMyCallsPluginOptions>(
	incomingOptions: DialMyCallsPluginOptions &
		T = {} as DialMyCallsPluginOptions & T,
): ExternalDialMyCallsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const { DEFAULT: builtInDefault, ...builtIns } = errorHandlers;
	const { DEFAULT: callerDefault, ...callerHandlers } =
		options.errorHandlers ?? {};

	return {
		id: 'dialmycalls',
		authConfig: dialMyCallsAuthConfig,
		schema: DialMyCallsSchema,
		options,
		hooks: options.hooks,
		endpoints: dialMyCallsEndpointsNested,
		webhooks: {},
		endpointMeta: dialMyCallsEndpointMeta,
		endpointSchemas: dialMyCallsEndpointSchemas,
		webhookSchemas: {},
		errorHandlers: {
			...callerHandlers,
			...builtIns,
			...callerHandlers,
			DEFAULT: callerDefault ?? builtInDefault,
		},
		keyBuilder: async (ctx: DialMyCallsKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key !== undefined) {
				if (!options.key) throw new AuthMissingError('dialmycalls', 'api_key');
				return options.key;
			}
			if (!ctx.keys) throw new AuthMissingError('dialmycalls', 'api_key');
			const apiKey = await ctx.keys.get_api_key();
			if (!apiKey) throw new AuthMissingError('dialmycalls', 'api_key');
			return apiKey;
		},
	} satisfies InternalDialMyCallsPlugin;
}

export type { DialMyCallsEndpoints } from './endpoints';
export type {
	DialMyCallsEndpointInputs,
	DialMyCallsEndpointOutputs,
} from './endpoints/types';
