import type {
	AuthTypes,
	BindEndpoints,
	BindWebhooks,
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
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import {
	Environments,
	Files,
	Groups,
	Items,
	Passwords,
	Secrets,
	Shares,
	Vaults,
} from './endpoints';
import type {
	OnePasswordEndpointInputs,
	OnePasswordEndpointOutputs,
} from './endpoints/types';
import {
	OnePasswordEndpointInputSchemas,
	OnePasswordEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OnePasswordSchema } from './schema';

export type OnePasswordPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * A 1Password Connect server (e.g. https://connect.example.com). When set,
	 * the key is that server's access token. When not set, the key is a
	 * 1Password service account token (ops_…) and calls go through the
	 * 1Password SDK.
	 */
	connectUrl?: string;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalOnePasswordPlugin['hooks'];
	webhookHooks?: InternalOnePasswordPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof onePasswordEndpointsNested>;
};

export type OnePasswordContext = CorsairPluginContext<
	typeof OnePasswordSchema,
	OnePasswordPluginOptions
>;

export type OnePasswordKeyBuilderContext =
	KeyBuilderContext<OnePasswordPluginOptions>;

export type OnePasswordBoundEndpoints = BindEndpoints<
	typeof onePasswordEndpointsNested
>;

type OnePasswordEndpoint<K extends keyof OnePasswordEndpointOutputs> =
	CorsairEndpoint<
		OnePasswordContext,
		OnePasswordEndpointInputs[K],
		OnePasswordEndpointOutputs[K]
	>;

export type OnePasswordEndpoints = {
	vaultsList: OnePasswordEndpoint<'vaultsList'>;
	vaultsGet: OnePasswordEndpoint<'vaultsGet'>;
	itemsList: OnePasswordEndpoint<'itemsList'>;
	itemsGet: OnePasswordEndpoint<'itemsGet'>;
	itemsCreate: OnePasswordEndpoint<'itemsCreate'>;
	itemsUpdate: OnePasswordEndpoint<'itemsUpdate'>;
	itemsDelete: OnePasswordEndpoint<'itemsDelete'>;
	itemsArchive: OnePasswordEndpoint<'itemsArchive'>;
	itemsGetAll: OnePasswordEndpoint<'itemsGetAll'>;
	itemsCreateAll: OnePasswordEndpoint<'itemsCreateAll'>;
	itemsDeleteAll: OnePasswordEndpoint<'itemsDeleteAll'>;
	secretsResolve: OnePasswordEndpoint<'secretsResolve'>;
	secretsResolveAll: OnePasswordEndpoint<'secretsResolveAll'>;
	secretsValidateReference: OnePasswordEndpoint<'secretsValidateReference'>;
	passwordsGenerate: OnePasswordEndpoint<'passwordsGenerate'>;
	sharesGetAccountPolicy: OnePasswordEndpoint<'sharesGetAccountPolicy'>;
	sharesValidateRecipients: OnePasswordEndpoint<'sharesValidateRecipients'>;
	sharesCreate: OnePasswordEndpoint<'sharesCreate'>;
	filesList: OnePasswordEndpoint<'filesList'>;
	filesRead: OnePasswordEndpoint<'filesRead'>;
	filesAttach: OnePasswordEndpoint<'filesAttach'>;
	filesDelete: OnePasswordEndpoint<'filesDelete'>;
	filesCreateDocument: OnePasswordEndpoint<'filesCreateDocument'>;
	filesReplaceDocument: OnePasswordEndpoint<'filesReplaceDocument'>;
	vaultsCreate: OnePasswordEndpoint<'vaultsCreate'>;
	vaultsUpdate: OnePasswordEndpoint<'vaultsUpdate'>;
	vaultsDelete: OnePasswordEndpoint<'vaultsDelete'>;
	vaultsGetAccess: OnePasswordEndpoint<'vaultsGetAccess'>;
	vaultsGrantGroupAccess: OnePasswordEndpoint<'vaultsGrantGroupAccess'>;
	vaultsUpdateGroupAccess: OnePasswordEndpoint<'vaultsUpdateGroupAccess'>;
	vaultsRevokeGroupAccess: OnePasswordEndpoint<'vaultsRevokeGroupAccess'>;
	groupsGet: OnePasswordEndpoint<'groupsGet'>;
	environmentsGetVariables: OnePasswordEndpoint<'environmentsGetVariables'>;
};

export type OnePasswordWebhooks = Record<string, never>;

export type OnePasswordBoundWebhooks = BindWebhooks<OnePasswordWebhooks>;

const onePasswordEndpointsNested = {
	vaults: {
		list: Vaults.list,
		get: Vaults.get,
		create: Vaults.create,
		update: Vaults.update,
		delete: Vaults.delete,
		getAccess: Vaults.getAccess,
		grantGroupAccess: Vaults.grantGroupAccess,
		updateGroupAccess: Vaults.updateGroupAccess,
		revokeGroupAccess: Vaults.revokeGroupAccess,
	},
	items: {
		list: Items.list,
		get: Items.get,
		create: Items.create,
		update: Items.update,
		delete: Items.delete,
		archive: Items.archive,
		getAll: Items.getAll,
		createAll: Items.createAll,
		deleteAll: Items.deleteAll,
	},
	secrets: {
		resolve: Secrets.resolve,
		resolveAll: Secrets.resolveAll,
		validateReference: Secrets.validateReference,
	},
	passwords: {
		generate: Passwords.generate,
	},
	shares: {
		getAccountPolicy: Shares.getAccountPolicy,
		validateRecipients: Shares.validateRecipients,
		create: Shares.create,
	},
	files: {
		list: Files.list,
		read: Files.read,
		attach: Files.attach,
		delete: Files.delete,
		createDocument: Files.createDocument,
		replaceDocument: Files.replaceDocument,
	},
	groups: {
		get: Groups.get,
	},
	environments: {
		getVariables: Environments.getVariables,
	},
} as const;

const onePasswordWebhooksNested = {} as const;

export const onePasswordEndpointSchemas = {
	'vaults.list': {
		input: OnePasswordEndpointInputSchemas.vaultsList,
		output: OnePasswordEndpointOutputSchemas.vaultsList,
	},
	'vaults.get': {
		input: OnePasswordEndpointInputSchemas.vaultsGet,
		output: OnePasswordEndpointOutputSchemas.vaultsGet,
	},
	'items.list': {
		input: OnePasswordEndpointInputSchemas.itemsList,
		output: OnePasswordEndpointOutputSchemas.itemsList,
	},
	'items.get': {
		input: OnePasswordEndpointInputSchemas.itemsGet,
		output: OnePasswordEndpointOutputSchemas.itemsGet,
	},
	'items.create': {
		input: OnePasswordEndpointInputSchemas.itemsCreate,
		output: OnePasswordEndpointOutputSchemas.itemsCreate,
	},
	'items.update': {
		input: OnePasswordEndpointInputSchemas.itemsUpdate,
		output: OnePasswordEndpointOutputSchemas.itemsUpdate,
	},
	'items.delete': {
		input: OnePasswordEndpointInputSchemas.itemsDelete,
		output: OnePasswordEndpointOutputSchemas.itemsDelete,
	},
	'items.archive': {
		input: OnePasswordEndpointInputSchemas.itemsArchive,
		output: OnePasswordEndpointOutputSchemas.itemsArchive,
	},
	'items.getAll': {
		input: OnePasswordEndpointInputSchemas.itemsGetAll,
		output: OnePasswordEndpointOutputSchemas.itemsGetAll,
	},
	'items.createAll': {
		input: OnePasswordEndpointInputSchemas.itemsCreateAll,
		output: OnePasswordEndpointOutputSchemas.itemsCreateAll,
	},
	'items.deleteAll': {
		input: OnePasswordEndpointInputSchemas.itemsDeleteAll,
		output: OnePasswordEndpointOutputSchemas.itemsDeleteAll,
	},
	'secrets.resolve': {
		input: OnePasswordEndpointInputSchemas.secretsResolve,
		output: OnePasswordEndpointOutputSchemas.secretsResolve,
	},
	'secrets.resolveAll': {
		input: OnePasswordEndpointInputSchemas.secretsResolveAll,
		output: OnePasswordEndpointOutputSchemas.secretsResolveAll,
	},
	'secrets.validateReference': {
		input: OnePasswordEndpointInputSchemas.secretsValidateReference,
		output: OnePasswordEndpointOutputSchemas.secretsValidateReference,
	},
	'passwords.generate': {
		input: OnePasswordEndpointInputSchemas.passwordsGenerate,
		output: OnePasswordEndpointOutputSchemas.passwordsGenerate,
	},
	'shares.getAccountPolicy': {
		input: OnePasswordEndpointInputSchemas.sharesGetAccountPolicy,
		output: OnePasswordEndpointOutputSchemas.sharesGetAccountPolicy,
	},
	'shares.validateRecipients': {
		input: OnePasswordEndpointInputSchemas.sharesValidateRecipients,
		output: OnePasswordEndpointOutputSchemas.sharesValidateRecipients,
	},
	'shares.create': {
		input: OnePasswordEndpointInputSchemas.sharesCreate,
		output: OnePasswordEndpointOutputSchemas.sharesCreate,
	},
	'files.list': {
		input: OnePasswordEndpointInputSchemas.filesList,
		output: OnePasswordEndpointOutputSchemas.filesList,
	},
	'files.read': {
		input: OnePasswordEndpointInputSchemas.filesRead,
		output: OnePasswordEndpointOutputSchemas.filesRead,
	},
	'files.attach': {
		input: OnePasswordEndpointInputSchemas.filesAttach,
		output: OnePasswordEndpointOutputSchemas.filesAttach,
	},
	'files.delete': {
		input: OnePasswordEndpointInputSchemas.filesDelete,
		output: OnePasswordEndpointOutputSchemas.filesDelete,
	},
	'files.createDocument': {
		input: OnePasswordEndpointInputSchemas.filesCreateDocument,
		output: OnePasswordEndpointOutputSchemas.filesCreateDocument,
	},
	'files.replaceDocument': {
		input: OnePasswordEndpointInputSchemas.filesReplaceDocument,
		output: OnePasswordEndpointOutputSchemas.filesReplaceDocument,
	},
	'vaults.create': {
		input: OnePasswordEndpointInputSchemas.vaultsCreate,
		output: OnePasswordEndpointOutputSchemas.vaultsCreate,
	},
	'vaults.update': {
		input: OnePasswordEndpointInputSchemas.vaultsUpdate,
		output: OnePasswordEndpointOutputSchemas.vaultsUpdate,
	},
	'vaults.delete': {
		input: OnePasswordEndpointInputSchemas.vaultsDelete,
		output: OnePasswordEndpointOutputSchemas.vaultsDelete,
	},
	'vaults.getAccess': {
		input: OnePasswordEndpointInputSchemas.vaultsGetAccess,
		output: OnePasswordEndpointOutputSchemas.vaultsGetAccess,
	},
	'vaults.grantGroupAccess': {
		input: OnePasswordEndpointInputSchemas.vaultsGrantGroupAccess,
		output: OnePasswordEndpointOutputSchemas.vaultsGrantGroupAccess,
	},
	'vaults.updateGroupAccess': {
		input: OnePasswordEndpointInputSchemas.vaultsUpdateGroupAccess,
		output: OnePasswordEndpointOutputSchemas.vaultsUpdateGroupAccess,
	},
	'vaults.revokeGroupAccess': {
		input: OnePasswordEndpointInputSchemas.vaultsRevokeGroupAccess,
		output: OnePasswordEndpointOutputSchemas.vaultsRevokeGroupAccess,
	},
	'groups.get': {
		input: OnePasswordEndpointInputSchemas.groupsGet,
		output: OnePasswordEndpointOutputSchemas.groupsGet,
	},
	'environments.getVariables': {
		input: OnePasswordEndpointInputSchemas.environmentsGetVariables,
		output: OnePasswordEndpointOutputSchemas.environmentsGetVariables,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof onePasswordEndpointsNested
>;

const onePasswordWebhookSchemas =
	{} as const satisfies RequiredPluginWebhookSchemas<
		typeof onePasswordWebhooksNested
	>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const onePasswordEndpointMeta = {
	'vaults.list': {
		riskLevel: 'read',
		description: 'List all vaults the integration can access',
	},
	'vaults.get': {
		riskLevel: 'read',
		description: 'Get details of a specific vault by ID',
	},
	'items.list': {
		riskLevel: 'read',
		description:
			'List items inside a specific vault (active items by default; archived or all with a service account)',
	},
	'items.get': {
		riskLevel: 'read',
		description: 'Get details of a vault item (e.g. login credentials, notes)',
	},
	'items.create': {
		riskLevel: 'write',
		description: 'Create a new item in a vault',
	},
	'items.update': {
		riskLevel: 'write',
		description: 'Update details of an existing vault item',
	},
	'items.delete': {
		riskLevel: 'destructive',
		description: 'Delete an item from a vault',
	},
	'items.archive': {
		riskLevel: 'write',
		description:
			"Archive an item (moves it out of the vault's active items; it stays restorable in 1Password). Service account only",
	},
	'items.getAll': {
		riskLevel: 'read',
		description:
			'Get several items from one vault in a single call, with field values; reports each item found or not',
	},
	'items.createAll': {
		riskLevel: 'write',
		description:
			"Create several items in one vault in a single call; reports each item's result",
	},
	'items.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete several items from one vault in a single call; reports each item's result",
	},
	'secrets.resolve': {
		riskLevel: 'read',
		description:
			'Read one secret value by its secret reference (op://vault/item[/section]/field). Service account only',
	},
	'secrets.resolveAll': {
		riskLevel: 'read',
		description:
			"Read several secret values by secret reference in one call; reports each reference's value or error. Service account only",
	},
	'secrets.validateReference': {
		riskLevel: 'read',
		description:
			"Check a secret reference's syntax (op://vault/item[/section]/field) without contacting 1Password",
	},
	'passwords.generate': {
		riskLevel: 'read',
		description:
			'Generate a random, PIN or memorable password locally; nothing is saved to 1Password',
	},
	'shares.getAccountPolicy': {
		riskLevel: 'read',
		description:
			"Get the account's item sharing policy (allowed expiries, view limits, recipient types). Service account only",
	},
	'shares.validateRecipients': {
		riskLevel: 'read',
		description:
			'Check which email addresses or domains an item share link may be sent to. Service account only',
	},
	'shares.create': {
		riskLevel: 'destructive',
		description:
			'Create a share link that lets people outside the account open an item, with an expiry and optional one-time view. Service account only',
	},
	'files.list': {
		riskLevel: 'read',
		description:
			"List the files attached to an item, and a DOCUMENT item's file",
	},
	'files.read': {
		riskLevel: 'read',
		description:
			"Read a file attached to an item, or a DOCUMENT item's file, as base64 or text",
	},
	'files.attach': {
		riskLevel: 'write',
		description: 'Attach a file to an item. Service account only',
	},
	'files.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a file attached to an item. Service account only',
	},
	'files.createDocument': {
		riskLevel: 'write',
		description:
			'Create a DOCUMENT item holding one file. Service account only',
	},
	'files.replaceDocument': {
		riskLevel: 'write',
		description: 'Replace the file of a DOCUMENT item. Service account only',
	},
	'vaults.create': {
		riskLevel: 'write',
		description:
			'Create a vault. The service account needs permission to create vaults. Service account only',
	},
	'vaults.update': {
		riskLevel: 'write',
		description:
			'Rename a vault or change its description. Service account only',
	},
	'vaults.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a vault. Service account only',
	},
	'vaults.getAccess': {
		riskLevel: 'read',
		description:
			'Get a vault with the users and groups that can access it and their permissions. Service account only',
	},
	'vaults.grantGroupAccess': {
		riskLevel: 'destructive',
		description:
			'Give groups access to a vault with the listed permissions. Service account only',
	},
	'vaults.updateGroupAccess': {
		riskLevel: 'destructive',
		description:
			'Change the permissions groups have on vaults. Service account only',
	},
	'vaults.revokeGroupAccess': {
		riskLevel: 'destructive',
		description: "Remove a group's access to a vault. Service account only",
	},
	'groups.get': {
		riskLevel: 'read',
		description:
			'Get a group by ID, optionally with the vaults it can access. Service account only',
	},
	'environments.getVariables': {
		riskLevel: 'read',
		description:
			'Read the variables (with values) of a 1Password Environment (beta in 1Password). Service account only',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof onePasswordEndpointsNested
>;

export const onePasswordAuthConfig = {
	api_key: {
		account: ['one'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseOnePasswordPlugin<T extends OnePasswordPluginOptions> =
	CorsairPlugin<
		'onepassword',
		typeof OnePasswordSchema,
		typeof onePasswordEndpointsNested,
		typeof onePasswordWebhooksNested,
		T,
		typeof defaultAuthType
	>;

export type InternalOnePasswordPlugin =
	BaseOnePasswordPlugin<OnePasswordPluginOptions>;

export type ExternalOnePasswordPlugin<T extends OnePasswordPluginOptions> =
	BaseOnePasswordPlugin<T>;

export function onepassword<const T extends OnePasswordPluginOptions>(
	// Cast required: `{}` cannot statically satisfy `OnePasswordPluginOptions & T`
	// because T is a generic const extension; all options have defaults so this is safe.
	incomingOptions: OnePasswordPluginOptions &
		T = {} as OnePasswordPluginOptions & T,
): ExternalOnePasswordPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'onepassword',
		schema: OnePasswordSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: onePasswordEndpointsNested,
		webhooks: onePasswordWebhooksNested,
		endpointMeta: onePasswordEndpointMeta,
		endpointSchemas: onePasswordEndpointSchemas,
		webhookSchemas: onePasswordWebhookSchemas,
		pluginWebhookMatcher: () => {
			return false;
		},
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: OnePasswordKeyBuilderContext, source) => {
			if (source === 'webhook' && options.webhookSecret) {
				return options.webhookSecret;
			}

			if (source === 'webhook') {
				const res = await ctx.keys.get_webhook_signature();
				return res ?? '';
			}

			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				return res ?? '';
			}

			return '';
		},
	} satisfies InternalOnePasswordPlugin;
}

export type {
	EnvironmentsGetVariablesInput,
	EnvironmentsGetVariablesResponse,
	FilesAttachInput,
	FilesAttachResponse,
	FilesCreateDocumentInput,
	FilesCreateDocumentResponse,
	FilesDeleteInput,
	FilesDeleteResponse,
	FilesListInput,
	FilesListResponse,
	FilesReadInput,
	FilesReadResponse,
	FilesReplaceDocumentInput,
	FilesReplaceDocumentResponse,
	GroupsGetInput,
	GroupsGetResponse,
	ItemsArchiveInput,
	ItemsArchiveResponse,
	ItemsCreateAllInput,
	ItemsCreateAllResponse,
	ItemsCreateInput,
	ItemsCreateResponse,
	ItemsDeleteAllInput,
	ItemsDeleteAllResponse,
	ItemsDeleteInput,
	ItemsDeleteResponse,
	ItemsGetAllInput,
	ItemsGetAllResponse,
	ItemsGetInput,
	ItemsGetResponse,
	ItemsListInput,
	ItemsListResponse,
	ItemsUpdateInput,
	ItemsUpdateResponse,
	OnePasswordEndpointInputs,
	OnePasswordEndpointOutputs,
	PasswordsGenerateInput,
	PasswordsGenerateResponse,
	SecretsResolveAllInput,
	SecretsResolveAllResponse,
	SecretsResolveInput,
	SecretsResolveResponse,
	SecretsValidateReferenceInput,
	SecretsValidateReferenceResponse,
	SharesCreateInput,
	SharesCreateResponse,
	SharesGetAccountPolicyInput,
	SharesGetAccountPolicyResponse,
	SharesValidateRecipientsInput,
	SharesValidateRecipientsResponse,
	VaultsCreateInput,
	VaultsCreateResponse,
	VaultsDeleteInput,
	VaultsDeleteResponse,
	VaultsGetAccessInput,
	VaultsGetAccessResponse,
	VaultsGetInput,
	VaultsGetResponse,
	VaultsGrantGroupAccessInput,
	VaultsGrantGroupAccessResponse,
	VaultsListInput,
	VaultsListResponse,
	VaultsRevokeGroupAccessInput,
	VaultsRevokeGroupAccessResponse,
	VaultsUpdateGroupAccessInput,
	VaultsUpdateGroupAccessResponse,
	VaultsUpdateInput,
	VaultsUpdateResponse,
} from './endpoints/types';
