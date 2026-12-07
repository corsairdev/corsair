import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// ── Vault Schemas ────────────────────────────────────────────────────────────

export const VaultSchema = z.object({
	id: z.string(),
	name: z.string(),
	description: z.string().optional(),
	attributeVersion: z.number().optional(),
	contentVersion: z.number().optional(),
	type: z.string().optional(),
});

export type Vault = z.infer<typeof VaultSchema>;

export const VaultsListInputSchema = z.object({});
export type VaultsListInput = z.infer<typeof VaultsListInputSchema>;

export const VaultsListResponseSchema = z.array(VaultSchema);
export type VaultsListResponse = z.infer<typeof VaultsListResponseSchema>;

export const VaultsGetInputSchema = z.object({
	id: z.string(),
});
export type VaultsGetInput = z.infer<typeof VaultsGetInputSchema>;

export const VaultsGetResponseSchema = VaultSchema;
export type VaultsGetResponse = z.infer<typeof VaultsGetResponseSchema>;

// ── Item Schemas ─────────────────────────────────────────────────────────────

export const ItemFieldSchema = z.object({
	id: z.string().optional(),
	label: z.string().optional(),
	type: z.string(),
	value: z.string().optional(),
	section: z.object({ id: z.string() }).optional(),
});

export const ItemUrlSchema = z.object({
	primary: z.boolean().optional(),
	href: z.string(),
});

export const VaultItemSchema = z.object({
	id: z.string(),
	title: z.string(),
	vault: z.object({
		id: z.string(),
	}),
	category: z.string(),
	urls: z.array(ItemUrlSchema).optional(),
	fields: z.array(ItemFieldSchema).optional(),
	// Set only on items that aren't active (ARCHIVED), as Connect does.
	state: z.string().optional(),
});

export type VaultItem = z.infer<typeof VaultItemSchema>;

export const ItemsListInputSchema = z.object({
	vaultId: z.string(),
	limit: z.number().int().positive().optional(),
	offset: z.number().int().nonnegative().optional(),
	/**
	 * active (the default), archived or all. Service account mode only: the
	 * Connect API lists active items.
	 */
	state: z.enum(['active', 'archived', 'all']).optional(),
});
export type ItemsListInput = z.infer<typeof ItemsListInputSchema>;

export const ItemsListResponseSchema = z.array(VaultItemSchema);
export type ItemsListResponse = z.infer<typeof ItemsListResponseSchema>;

export const ItemsGetInputSchema = z.object({
	vaultId: z.string(),
	id: z.string(),
});
export type ItemsGetInput = z.infer<typeof ItemsGetInputSchema>;

export const ItemsGetResponseSchema = VaultItemSchema;
export type ItemsGetResponse = z.infer<typeof ItemsGetResponseSchema>;

// The item categories 1Password Connect documents, except DOCUMENT (an item
// built around a file) and CUSTOM. The service account path maps each one to
// the SDK's category.
export const ItemCategorySchema = z.enum([
	'LOGIN',
	'PASSWORD',
	'SECURE_NOTE',
	'DATABASE',
	'CREDIT_CARD',
	'MEMBERSHIP',
	'PASSPORT',
	'SOFTWARE_LICENSE',
	'OUTDOOR_LICENSE',
	'API_CREDENTIAL',
	'IDENTITY',
	'SERVER',
	'WIRELESS_ROUTER',
	'BANK_ACCOUNT',
	'DRIVER_LICENSE',
	'REWARD_PROGRAM',
	'EMAIL_ACCOUNT',
	'SOCIAL_SECURITY_NUMBER',
	'MEDICAL_RECORD',
	'SSH_KEY',
]);

export const ItemsCreateInputSchema = z.object({
	vaultId: z.string(),
	title: z.string(),
	category: ItemCategorySchema,
	urls: z.array(ItemUrlSchema).optional(),
	fields: z.array(ItemFieldSchema).optional(),
});
export type ItemsCreateInput = z.infer<typeof ItemsCreateInputSchema>;

export const ItemsCreateResponseSchema = VaultItemSchema;
export type ItemsCreateResponse = z.infer<typeof ItemsCreateResponseSchema>;

export const ItemsUpdateInputSchema = z.object({
	vaultId: z.string(),
	id: z.string(),
	title: z.string(),
	category: ItemCategorySchema,
	urls: z.array(ItemUrlSchema).optional(),
	fields: z.array(ItemFieldSchema).optional(),
});
export type ItemsUpdateInput = z.infer<typeof ItemsUpdateInputSchema>;

export const ItemsUpdateResponseSchema = VaultItemSchema;
export type ItemsUpdateResponse = z.infer<typeof ItemsUpdateResponseSchema>;

export const ItemsDeleteInputSchema = z.object({
	vaultId: z.string(),
	id: z.string(),
});
export type ItemsDeleteInput = z.infer<typeof ItemsDeleteInputSchema>;

export const ItemsDeleteResponseSchema = z.object({
	success: z.boolean(),
});
export type ItemsDeleteResponse = z.infer<typeof ItemsDeleteResponseSchema>;

// ── Batch item schemas ───────────────────────────────────────────────────────

/** Why one item in a batch failed: 1Password's error type and message. */
export const BatchErrorSchema = z.object({
	/**
	 * 1Password's error type, or: stopped (this item hit an error that ended
	 * the batch) and notAttempted (not sent because the batch stopped).
	 */
	type: z.string(),
	message: z.string().optional(),
	/** The HTTP status that stopped a Connect batch. */
	status: z.number().optional(),
});
export type BatchError = z.infer<typeof BatchErrorSchema>;

export const ItemsArchiveInputSchema = z.object({
	vaultId: z.string(),
	id: z.string(),
});
export type ItemsArchiveInput = z.infer<typeof ItemsArchiveInputSchema>;

export const ItemsArchiveResponseSchema = z.object({
	success: z.boolean(),
});
export type ItemsArchiveResponse = z.infer<typeof ItemsArchiveResponseSchema>;

export const ItemsGetAllInputSchema = z.object({
	vaultId: z.string(),
	ids: z.array(z.string()).min(1),
});
export type ItemsGetAllInput = z.infer<typeof ItemsGetAllInputSchema>;

export const ItemsGetAllResponseSchema = z.array(
	z.object({
		id: z.string(),
		item: VaultItemSchema.optional(),
		error: BatchErrorSchema.optional(),
	}),
);
export type ItemsGetAllResponse = z.infer<typeof ItemsGetAllResponseSchema>;

export const ItemsCreateAllInputSchema = z.object({
	vaultId: z.string(),
	items: z
		.array(
			z.object({
				title: z.string(),
				category: ItemCategorySchema,
				urls: z.array(ItemUrlSchema).optional(),
				fields: z.array(ItemFieldSchema).optional(),
			}),
		)
		.min(1),
});
export type ItemsCreateAllInput = z.infer<typeof ItemsCreateAllInputSchema>;

export const ItemsCreateAllResponseSchema = z.array(
	z.object({
		item: VaultItemSchema.optional(),
		error: BatchErrorSchema.optional(),
	}),
);
export type ItemsCreateAllResponse = z.infer<
	typeof ItemsCreateAllResponseSchema
>;

export const ItemsDeleteAllInputSchema = z.object({
	vaultId: z.string(),
	ids: z.array(z.string()).min(1),
});
export type ItemsDeleteAllInput = z.infer<typeof ItemsDeleteAllInputSchema>;

export const ItemsDeleteAllResponseSchema = z.array(
	z.object({
		id: z.string(),
		success: z.boolean(),
		error: BatchErrorSchema.optional(),
	}),
);
export type ItemsDeleteAllResponse = z.infer<
	typeof ItemsDeleteAllResponseSchema
>;

// ── Secret reference schemas ─────────────────────────────────────────────────

const SecretReferenceSchema = z
	.string()
	.describe(
		'A secret reference: op://<vault>/<item>[/<section>]/<field>, by name or ID',
	);

export const SecretsResolveInputSchema = z.object({
	reference: SecretReferenceSchema,
});
export type SecretsResolveInput = z.infer<typeof SecretsResolveInputSchema>;

export const SecretsResolveResponseSchema = z.object({
	value: z.string(),
});
export type SecretsResolveResponse = z.infer<
	typeof SecretsResolveResponseSchema
>;

export const SecretsResolveAllInputSchema = z.object({
	references: z.array(SecretReferenceSchema).min(1),
});
export type SecretsResolveAllInput = z.infer<
	typeof SecretsResolveAllInputSchema
>;

export const SecretsResolveAllResponseSchema = z.array(
	z.object({
		reference: z.string(),
		value: z.string().optional(),
		itemId: z.string().optional(),
		vaultId: z.string().optional(),
		error: BatchErrorSchema.optional(),
	}),
);
export type SecretsResolveAllResponse = z.infer<
	typeof SecretsResolveAllResponseSchema
>;

export const SecretsValidateReferenceInputSchema = z.object({
	reference: z.string(),
});
export type SecretsValidateReferenceInput = z.infer<
	typeof SecretsValidateReferenceInputSchema
>;

export const SecretsValidateReferenceResponseSchema = z.object({
	valid: z.boolean(),
	error: z.string().optional(),
});
export type SecretsValidateReferenceResponse = z.infer<
	typeof SecretsValidateReferenceResponseSchema
>;

// ── Password generation schemas ──────────────────────────────────────────────

export const PasswordsGenerateInputSchema = z.object({
	/** random (the default), pin or memorable (words). */
	type: z.enum(['random', 'pin', 'memorable']).optional(),
	/** random: 8 to 100 characters (default 20). pin: 4 to 12 digits (default 6). */
	length: z.number().int().optional(),
	/** random: include digits (default true). */
	includeDigits: z.boolean().optional(),
	/** random: include symbols (default true). */
	includeSymbols: z.boolean().optional(),
	/** memorable: 3 to 15 words (default 4). */
	wordCount: z.number().int().optional(),
	/** memorable: what goes between words (default hyphens). */
	separator: z
		.enum([
			'digits',
			'digitsAndSymbols',
			'spaces',
			'hyphens',
			'underscores',
			'periods',
			'commas',
		])
		.optional(),
	/** memorable: capitalize words (default true). */
	capitalize: z.boolean().optional(),
	/** memorable: word list (default fullWords). */
	wordList: z.enum(['fullWords', 'syllables', 'threeLetters']).optional(),
});
export type PasswordsGenerateInput = z.infer<
	typeof PasswordsGenerateInputSchema
>;

export const PasswordsGenerateResponseSchema = z.object({
	password: z.string(),
});
export type PasswordsGenerateResponse = z.infer<
	typeof PasswordsGenerateResponseSchema
>;

// ── Item sharing schemas ─────────────────────────────────────────────────────

export const ShareDurationSchema = z.enum([
	'OneHour',
	'OneDay',
	'SevenDays',
	'FourteenDays',
	'ThirtyDays',
]);

export const ShareAccountPolicySchema = z.object({
	maxExpiry: z.string(),
	defaultExpiry: z.string(),
	maxViews: z.number().optional(),
	allowedTypes: z.array(z.string()),
	allowedRecipientTypes: z.array(z.string()),
	files: z.object({
		allowed: z.boolean(),
		maxSize: z.number(),
		allowedTypes: z.array(z.string()).optional(),
		allowedRecipientTypes: z.array(z.string()).optional(),
		maxExpiry: z.string().optional(),
		defaultExpiry: z.string().optional(),
		maxViews: z.number().optional(),
	}),
});

export const ValidRecipientSchema = z.discriminatedUnion('type', [
	z.object({
		type: z.literal('Email'),
		parameters: z.object({ email: z.string() }),
	}),
	z.object({
		type: z.literal('Domain'),
		parameters: z.object({ domain: z.string() }),
	}),
]);

export const SharesGetAccountPolicyInputSchema = z.object({
	vaultId: z.string(),
	itemId: z.string(),
});
export type SharesGetAccountPolicyInput = z.infer<
	typeof SharesGetAccountPolicyInputSchema
>;

export const SharesGetAccountPolicyResponseSchema = ShareAccountPolicySchema;
export type SharesGetAccountPolicyResponse = z.infer<
	typeof SharesGetAccountPolicyResponseSchema
>;

export const SharesValidateRecipientsInputSchema = z.object({
	vaultId: z.string(),
	itemId: z.string(),
	/** Email addresses or domains (example.com). */
	recipients: z.array(z.string()).min(1),
});
export type SharesValidateRecipientsInput = z.infer<
	typeof SharesValidateRecipientsInputSchema
>;

export const SharesValidateRecipientsResponseSchema =
	z.array(ValidRecipientSchema);
export type SharesValidateRecipientsResponse = z.infer<
	typeof SharesValidateRecipientsResponseSchema
>;

export const SharesCreateInputSchema = z.object({
	vaultId: z.string(),
	itemId: z.string(),
	/**
	 * Email addresses or domains that may open the link. Leave out for a link
	 * anyone can open, if the account's policy allows it.
	 */
	recipients: z.array(z.string()).optional(),
	/** How long the link works. Default: the account policy's default. */
	expireAfter: ShareDurationSchema.optional(),
	/** The link works for one view only (default false). */
	oneTimeOnly: z.boolean().optional(),
});
export type SharesCreateInput = z.infer<typeof SharesCreateInputSchema>;

export const SharesCreateResponseSchema = z.object({
	url: z.string(),
	expireAfter: z.string(),
	oneTimeOnly: z.boolean(),
	recipients: z.array(ValidRecipientSchema),
});
export type SharesCreateResponse = z.infer<typeof SharesCreateResponseSchema>;

// ── File schemas ─────────────────────────────────────────────────────────────

export const FileInfoSchema = z.object({
	id: z.string(),
	name: z.string(),
	size: z.number(),
	/** The section and field holding an attached file. */
	section: z.object({ id: z.string() }).optional(),
	fieldId: z.string().optional(),
	/** True for the file of a DOCUMENT item. */
	document: z.boolean().optional(),
});
export type FileInfo = z.infer<typeof FileInfoSchema>;

export const FilesListInputSchema = z.object({
	vaultId: z.string(),
	itemId: z.string(),
});
export type FilesListInput = z.infer<typeof FilesListInputSchema>;

export const FilesListResponseSchema = z.array(FileInfoSchema);
export type FilesListResponse = z.infer<typeof FilesListResponseSchema>;

export const FilesReadInputSchema = z.object({
	vaultId: z.string(),
	itemId: z.string(),
	fileId: z.string(),
});
export type FilesReadInput = z.infer<typeof FilesReadInputSchema>;

/**
 * The file's details and its content: `text` for a UTF-8 text file,
 * `contentBase64` otherwise. A file over the inline limit comes back as a
 * `fileId` (a Files id on Corsair) instead of its content.
 */
export const FilesReadResponseSchema = FileOutputSchema.extend(
	FileInfoSchema.shape,
);
export type FilesReadResponse = z.infer<typeof FilesReadResponseSchema>;

export const FilesAttachInputSchema = z.object({
	vaultId: z.string(),
	itemId: z.string(),
	file: FileInputSchema.describe(
		'The file: a public URL, {url, filename?}, or {base64, filename?}. On Corsair, a Files id from upload_file works wherever a URL does.',
	),
	/** File name, e.g. config.json. Default: the file's own name. */
	name: z.string().optional(),
	/** Section to put the file in (default: attachments, created if missing). */
	sectionId: z.string().optional(),
	/** Title for a section this call creates (default: Attachments). */
	sectionTitle: z.string().optional(),
	/** Field id for the file (default: from the file name). */
	fieldId: z.string().optional(),
});
export type FilesAttachInput = z.infer<typeof FilesAttachInputSchema>;

export const FileWriteResponseSchema = z.object({
	item: VaultItemSchema,
	file: FileInfoSchema.optional(),
});

export const FilesAttachResponseSchema = FileWriteResponseSchema;
export type FilesAttachResponse = z.infer<typeof FilesAttachResponseSchema>;

export const FilesDeleteInputSchema = z.object({
	vaultId: z.string(),
	itemId: z.string(),
	fileId: z.string(),
});
export type FilesDeleteInput = z.infer<typeof FilesDeleteInputSchema>;

export const FilesDeleteResponseSchema = z.object({
	success: z.boolean(),
});
export type FilesDeleteResponse = z.infer<typeof FilesDeleteResponseSchema>;

export const FilesCreateDocumentInputSchema = z.object({
	vaultId: z.string(),
	/** Item title. */
	title: z.string(),
	file: FileInputSchema.describe(
		'The file: a public URL, {url, filename?}, or {base64, filename?}. On Corsair, a Files id from upload_file works wherever a URL does.',
	),
	/** File name, e.g. id_rsa.pem. Default: the file's own name. */
	name: z.string().optional(),
});
export type FilesCreateDocumentInput = z.infer<
	typeof FilesCreateDocumentInputSchema
>;

export const FilesCreateDocumentResponseSchema = FileWriteResponseSchema;
export type FilesCreateDocumentResponse = z.infer<
	typeof FilesCreateDocumentResponseSchema
>;

export const FilesReplaceDocumentInputSchema = z.object({
	vaultId: z.string(),
	/** A DOCUMENT item. */
	itemId: z.string(),
	file: FileInputSchema.describe(
		'The file: a public URL, {url, filename?}, or {base64, filename?}. On Corsair, a Files id from upload_file works wherever a URL does.',
	),
	/** File name. Default: the new file's own name. */
	name: z.string().optional(),
});
export type FilesReplaceDocumentInput = z.infer<
	typeof FilesReplaceDocumentInputSchema
>;

export const FilesReplaceDocumentResponseSchema = FileWriteResponseSchema;
export type FilesReplaceDocumentResponse = z.infer<
	typeof FilesReplaceDocumentResponseSchema
>;

// ── Vault management schemas ─────────────────────────────────────────────────

export const VaultPermissionSchema = z.enum([
	'READ_ITEMS',
	'REVEAL_ITEM_PASSWORD',
	'UPDATE_ITEMS',
	'CREATE_ITEMS',
	'ARCHIVE_ITEMS',
	'DELETE_ITEMS',
	'UPDATE_ITEM_HISTORY',
	'IMPORT_ITEMS',
	'EXPORT_ITEMS',
	'SEND_ITEMS',
	'PRINT_ITEMS',
	'MANAGE_VAULT',
	'RECOVER_VAULT',
]);
export type VaultPermission = z.infer<typeof VaultPermissionSchema>;

/**
 * Permissions a call can grant. RECOVER_VAULT belongs to 1Password's recovery
 * group and can't be granted or changed. 1Password Business needs each
 * permission's dependencies (UPDATE_ITEMS needs READ_ITEMS and
 * REVEAL_ITEM_PASSWORD, and so on); 1Password Teams takes whole levels: view
 * (READ_ITEMS, REVEAL_ITEM_PASSWORD, UPDATE_ITEM_HISTORY), edit (adds the
 * other item permissions) and MANAGE_VAULT.
 */
export const GrantableVaultPermissionSchema = VaultPermissionSchema.exclude([
	'RECOVER_VAULT',
]);

export const VaultsCreateInputSchema = z.object({
	name: z.string(),
	description: z.string().optional(),
	/** Let account administrators manage the vault (1Password's default: true). */
	allowAdminsAccess: z.boolean().optional(),
});
export type VaultsCreateInput = z.infer<typeof VaultsCreateInputSchema>;

export const VaultsCreateResponseSchema = VaultSchema;
export type VaultsCreateResponse = z.infer<typeof VaultsCreateResponseSchema>;

export const VaultsUpdateInputSchema = z.object({
	id: z.string(),
	name: z.string().optional(),
	description: z.string().optional(),
});
export type VaultsUpdateInput = z.infer<typeof VaultsUpdateInputSchema>;

export const VaultsUpdateResponseSchema = VaultSchema;
export type VaultsUpdateResponse = z.infer<typeof VaultsUpdateResponseSchema>;

export const VaultsDeleteInputSchema = z.object({
	id: z.string(),
});
export type VaultsDeleteInput = z.infer<typeof VaultsDeleteInputSchema>;

export const VaultsDeleteResponseSchema = z.object({
	success: z.boolean(),
});
export type VaultsDeleteResponse = z.infer<typeof VaultsDeleteResponseSchema>;

export const VaultAccessSchema = z.object({
	/** user, group or broker. */
	accessorType: z.string(),
	accessorId: z.string(),
	/** 1Password's permission bits. */
	permissions: z.number(),
	permissionNames: z.array(VaultPermissionSchema),
});

export const VaultsGetAccessInputSchema = z.object({
	id: z.string(),
});
export type VaultsGetAccessInput = z.infer<typeof VaultsGetAccessInputSchema>;

export const VaultsGetAccessResponseSchema = VaultSchema.extend({
	activeItemCount: z.number().optional(),
	access: z.array(VaultAccessSchema),
});
export type VaultsGetAccessResponse = z.infer<
	typeof VaultsGetAccessResponseSchema
>;

export const VaultsGrantGroupAccessInputSchema = z.object({
	vaultId: z.string(),
	groups: z
		.array(
			z.object({
				groupId: z.string(),
				permissions: z.array(GrantableVaultPermissionSchema).min(1),
			}),
		)
		.min(1),
});
export type VaultsGrantGroupAccessInput = z.infer<
	typeof VaultsGrantGroupAccessInputSchema
>;

export const VaultsGrantGroupAccessResponseSchema = z.object({
	success: z.boolean(),
});
export type VaultsGrantGroupAccessResponse = z.infer<
	typeof VaultsGrantGroupAccessResponseSchema
>;

export const VaultsUpdateGroupAccessInputSchema = z.object({
	access: z
		.array(
			z.object({
				vaultId: z.string(),
				groupId: z.string(),
				/** The group's full permission set on that vault after the call. */
				permissions: z.array(GrantableVaultPermissionSchema).min(1),
			}),
		)
		.min(1),
});
export type VaultsUpdateGroupAccessInput = z.infer<
	typeof VaultsUpdateGroupAccessInputSchema
>;

export const VaultsUpdateGroupAccessResponseSchema = z.object({
	success: z.boolean(),
});
export type VaultsUpdateGroupAccessResponse = z.infer<
	typeof VaultsUpdateGroupAccessResponseSchema
>;

export const VaultsRevokeGroupAccessInputSchema = z.object({
	vaultId: z.string(),
	groupId: z.string(),
});
export type VaultsRevokeGroupAccessInput = z.infer<
	typeof VaultsRevokeGroupAccessInputSchema
>;

export const VaultsRevokeGroupAccessResponseSchema = z.object({
	success: z.boolean(),
});
export type VaultsRevokeGroupAccessResponse = z.infer<
	typeof VaultsRevokeGroupAccessResponseSchema
>;

// ── Group schemas ────────────────────────────────────────────────────────────

export const GroupsGetInputSchema = z.object({
	id: z.string(),
	/** Also return the vaults the group can access, with its permissions. */
	includeVaultAccess: z.boolean().optional(),
});
export type GroupsGetInput = z.infer<typeof GroupsGetInputSchema>;

export const GroupsGetResponseSchema = z.object({
	id: z.string(),
	name: z.string(),
	description: z.string().optional(),
	/** owners, administrators, recovery, externalAccountManagers, teamMembers or userDefined. */
	type: z.string(),
	state: z.string(),
	vaultAccess: z
		.array(
			z.object({
				vaultId: z.string(),
				permissions: z.number(),
				permissionNames: z.array(VaultPermissionSchema),
			}),
		)
		.optional(),
});
export type GroupsGetResponse = z.infer<typeof GroupsGetResponseSchema>;

// ── Environment schemas ──────────────────────────────────────────────────────

export const EnvironmentsGetVariablesInputSchema = z.object({
	environmentId: z.string(),
});
export type EnvironmentsGetVariablesInput = z.infer<
	typeof EnvironmentsGetVariablesInputSchema
>;

export const EnvironmentsGetVariablesResponseSchema = z.object({
	variables: z.array(
		z.object({
			name: z.string(),
			value: z.string(),
			masked: z.boolean(),
		}),
	),
});
export type EnvironmentsGetVariablesResponse = z.infer<
	typeof EnvironmentsGetVariablesResponseSchema
>;

// ── Plugin Mapping Types ──────────────────────────────────────────────────────

export type OnePasswordEndpointInputs = {
	vaultsList: VaultsListInput;
	vaultsGet: VaultsGetInput;
	itemsList: ItemsListInput;
	itemsGet: ItemsGetInput;
	itemsCreate: ItemsCreateInput;
	itemsUpdate: ItemsUpdateInput;
	itemsDelete: ItemsDeleteInput;
	itemsArchive: ItemsArchiveInput;
	itemsGetAll: ItemsGetAllInput;
	itemsCreateAll: ItemsCreateAllInput;
	itemsDeleteAll: ItemsDeleteAllInput;
	secretsResolve: SecretsResolveInput;
	secretsResolveAll: SecretsResolveAllInput;
	secretsValidateReference: SecretsValidateReferenceInput;
	passwordsGenerate: PasswordsGenerateInput;
	sharesGetAccountPolicy: SharesGetAccountPolicyInput;
	sharesValidateRecipients: SharesValidateRecipientsInput;
	sharesCreate: SharesCreateInput;
	filesList: FilesListInput;
	filesRead: FilesReadInput;
	filesAttach: FilesAttachInput;
	filesDelete: FilesDeleteInput;
	filesCreateDocument: FilesCreateDocumentInput;
	filesReplaceDocument: FilesReplaceDocumentInput;
	vaultsCreate: VaultsCreateInput;
	vaultsUpdate: VaultsUpdateInput;
	vaultsDelete: VaultsDeleteInput;
	vaultsGetAccess: VaultsGetAccessInput;
	vaultsGrantGroupAccess: VaultsGrantGroupAccessInput;
	vaultsUpdateGroupAccess: VaultsUpdateGroupAccessInput;
	vaultsRevokeGroupAccess: VaultsRevokeGroupAccessInput;
	groupsGet: GroupsGetInput;
	environmentsGetVariables: EnvironmentsGetVariablesInput;
};

export type OnePasswordEndpointOutputs = {
	vaultsList: VaultsListResponse;
	vaultsGet: VaultsGetResponse;
	itemsList: ItemsListResponse;
	itemsGet: ItemsGetResponse;
	itemsCreate: ItemsCreateResponse;
	itemsUpdate: ItemsUpdateResponse;
	itemsDelete: ItemsDeleteResponse;
	itemsArchive: ItemsArchiveResponse;
	itemsGetAll: ItemsGetAllResponse;
	itemsCreateAll: ItemsCreateAllResponse;
	itemsDeleteAll: ItemsDeleteAllResponse;
	secretsResolve: SecretsResolveResponse;
	secretsResolveAll: SecretsResolveAllResponse;
	secretsValidateReference: SecretsValidateReferenceResponse;
	passwordsGenerate: PasswordsGenerateResponse;
	sharesGetAccountPolicy: SharesGetAccountPolicyResponse;
	sharesValidateRecipients: SharesValidateRecipientsResponse;
	sharesCreate: SharesCreateResponse;
	filesList: FilesListResponse;
	filesRead: FilesReadResponse;
	filesAttach: FilesAttachResponse;
	filesDelete: FilesDeleteResponse;
	filesCreateDocument: FilesCreateDocumentResponse;
	filesReplaceDocument: FilesReplaceDocumentResponse;
	vaultsCreate: VaultsCreateResponse;
	vaultsUpdate: VaultsUpdateResponse;
	vaultsDelete: VaultsDeleteResponse;
	vaultsGetAccess: VaultsGetAccessResponse;
	vaultsGrantGroupAccess: VaultsGrantGroupAccessResponse;
	vaultsUpdateGroupAccess: VaultsUpdateGroupAccessResponse;
	vaultsRevokeGroupAccess: VaultsRevokeGroupAccessResponse;
	groupsGet: GroupsGetResponse;
	environmentsGetVariables: EnvironmentsGetVariablesResponse;
};

export const OnePasswordEndpointInputSchemas = {
	vaultsList: VaultsListInputSchema,
	vaultsGet: VaultsGetInputSchema,
	itemsList: ItemsListInputSchema,
	itemsGet: ItemsGetInputSchema,
	itemsCreate: ItemsCreateInputSchema,
	itemsUpdate: ItemsUpdateInputSchema,
	itemsDelete: ItemsDeleteInputSchema,
	itemsArchive: ItemsArchiveInputSchema,
	itemsGetAll: ItemsGetAllInputSchema,
	itemsCreateAll: ItemsCreateAllInputSchema,
	itemsDeleteAll: ItemsDeleteAllInputSchema,
	secretsResolve: SecretsResolveInputSchema,
	secretsResolveAll: SecretsResolveAllInputSchema,
	secretsValidateReference: SecretsValidateReferenceInputSchema,
	passwordsGenerate: PasswordsGenerateInputSchema,
	sharesGetAccountPolicy: SharesGetAccountPolicyInputSchema,
	sharesValidateRecipients: SharesValidateRecipientsInputSchema,
	sharesCreate: SharesCreateInputSchema,
	filesList: FilesListInputSchema,
	filesRead: FilesReadInputSchema,
	filesAttach: FilesAttachInputSchema,
	filesDelete: FilesDeleteInputSchema,
	filesCreateDocument: FilesCreateDocumentInputSchema,
	filesReplaceDocument: FilesReplaceDocumentInputSchema,
	vaultsCreate: VaultsCreateInputSchema,
	vaultsUpdate: VaultsUpdateInputSchema,
	vaultsDelete: VaultsDeleteInputSchema,
	vaultsGetAccess: VaultsGetAccessInputSchema,
	vaultsGrantGroupAccess: VaultsGrantGroupAccessInputSchema,
	vaultsUpdateGroupAccess: VaultsUpdateGroupAccessInputSchema,
	vaultsRevokeGroupAccess: VaultsRevokeGroupAccessInputSchema,
	groupsGet: GroupsGetInputSchema,
	environmentsGetVariables: EnvironmentsGetVariablesInputSchema,
} as const;

export const OnePasswordEndpointOutputSchemas = {
	vaultsList: VaultsListResponseSchema,
	vaultsGet: VaultsGetResponseSchema,
	itemsList: ItemsListResponseSchema,
	itemsGet: ItemsGetResponseSchema,
	itemsCreate: ItemsCreateResponseSchema,
	itemsUpdate: ItemsUpdateResponseSchema,
	itemsDelete: ItemsDeleteResponseSchema,
	itemsArchive: ItemsArchiveResponseSchema,
	itemsGetAll: ItemsGetAllResponseSchema,
	itemsCreateAll: ItemsCreateAllResponseSchema,
	itemsDeleteAll: ItemsDeleteAllResponseSchema,
	secretsResolve: SecretsResolveResponseSchema,
	secretsResolveAll: SecretsResolveAllResponseSchema,
	secretsValidateReference: SecretsValidateReferenceResponseSchema,
	passwordsGenerate: PasswordsGenerateResponseSchema,
	sharesGetAccountPolicy: SharesGetAccountPolicyResponseSchema,
	sharesValidateRecipients: SharesValidateRecipientsResponseSchema,
	sharesCreate: SharesCreateResponseSchema,
	filesList: FilesListResponseSchema,
	filesRead: FilesReadResponseSchema,
	filesAttach: FilesAttachResponseSchema,
	filesDelete: FilesDeleteResponseSchema,
	filesCreateDocument: FilesCreateDocumentResponseSchema,
	filesReplaceDocument: FilesReplaceDocumentResponseSchema,
	vaultsCreate: VaultsCreateResponseSchema,
	vaultsUpdate: VaultsUpdateResponseSchema,
	vaultsDelete: VaultsDeleteResponseSchema,
	vaultsGetAccess: VaultsGetAccessResponseSchema,
	vaultsGrantGroupAccess: VaultsGrantGroupAccessResponseSchema,
	vaultsUpdateGroupAccess: VaultsUpdateGroupAccessResponseSchema,
	vaultsRevokeGroupAccess: VaultsRevokeGroupAccessResponseSchema,
	groupsGet: GroupsGetResponseSchema,
	environmentsGetVariables: EnvironmentsGetVariablesResponseSchema,
} as const;
