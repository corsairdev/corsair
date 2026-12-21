// Typed contracts for Oneflow. Manage contracts, participants, workspaces, contacts, templates and contract data.
import { z } from 'zod';

const accountsGetIntegrationExtensionsResultDataItem = z.object({
	enabled: z.boolean(),
	extension_type: z.string(),
	id: z.int().nullable().optional(),
});
const accountsGetIntegrationExtensionsResult = z.object({
	count: z.int(),
	data: z.array(accountsGetIntegrationExtensionsResultDataItem),
});
const accountsGetAccountRelatedInformationResultLinksComments = z.object({
	href: z.string().nullable().optional(),
});
const accountsGetAccountRelatedInformationResultLinks = z.object({
	comments: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	contracts: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	contract: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	create: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	data_field:
		accountsGetAccountRelatedInformationResultLinksComments.optional(),
	data_fields:
		accountsGetAccountRelatedInformationResultLinksComments.optional(),
	events: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	event: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	files: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	file: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	next: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	parties: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	party: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	previous: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	publish: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	self: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	template_types:
		accountsGetAccountRelatedInformationResultLinksComments.optional(),
	template_type:
		accountsGetAccountRelatedInformationResultLinksComments.optional(),
	template: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	templates: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	workspaces:
		accountsGetAccountRelatedInformationResultLinksComments.optional(),
	workspace: accountsGetAccountRelatedInformationResultLinksComments.optional(),
	playbooks: accountsGetAccountRelatedInformationResultLinksComments.optional(),
});
const accountsGetAccountRelatedInformationResultTokenInfoIntegration = z.object(
	{ id: z.int().nullable().optional(), key: z.string().optional() },
);
const accountsGetAccountRelatedInformationResultTokenInfo = z.object({
	integration:
		accountsGetAccountRelatedInformationResultTokenInfoIntegration.optional(),
});
const accountsGetAccountRelatedInformationResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	country_code: z.string(),
	created_time: z.string().nullable(),
	date_format: z.string().optional(),
	id: z.int(),
	name: z.string(),
	registration_number: z.string(),
	token_info: accountsGetAccountRelatedInformationResultTokenInfo,
	updated_time: z.string().nullable(),
});
const contactsCreateContactBody = z.strictObject({
	company_name: z.string().max(100).optional(),
	company_registration_number: z.string().max(25).optional(),
	country_code: z.string().optional(),
	date_of_birth: z.string().max(25).optional(),
	email: z.string().email(),
	name: z.string().min(1).max(100),
	notes: z.string().max(1000).optional(),
	phone_number: z.string().max(50).nullable().optional(),
	title: z.string().max(100).optional(),
	workspace_id: z.int(),
});
const contactsCreateContactResult = z.object({
	company_name: z.string(),
	company_registration_number: z.string(),
	country_code: z.string(),
	created_time: z.string().nullable(),
	date_of_birth: z.string(),
	email: z.string(),
	id: z.int(),
	name: z.string(),
	notes: z.string(),
	phone_number: z.string().nullable(),
	title: z.string(),
	updated_time: z.string().nullable(),
	workspace_id: z.int(),
});
const contactsGetContactsInWorkspaceResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(contactsCreateContactResult),
});
const contactsUpdateContactBody = z.strictObject({
	company_name: z.string().max(100).optional(),
	company_registration_number: z.string().max(25).optional(),
	country_code: z.string().optional(),
	date_of_birth: z.string().max(25).optional(),
	email: z.string().email().optional(),
	name: z.string().min(1).max(100).optional(),
	notes: z.string().max(1000).optional(),
	phone_number: z.string().max(50).nullable().optional(),
	title: z.string().max(100).optional(),
});
const contractsGetContractsResultDataItemPermissions = z.object({
	'contract:connected_app_action:create': z.boolean(),
	'contract:delete': z.boolean(),
	'contract:download:pdf': z.boolean(),
	'contract:send': z.boolean(),
});
const contractsGetContractsResultDataItemIntegrationPermissionsItem = z.object({
	key: z.string(),
	value: z.string(),
});
const contractsGetContractsResultDataItemPrivateValue = z.object({
	amount: z.string(),
	currency: z.string(),
});
const contractsGetContractsResultDataItemPrivateFolder = z.object({
	id: z.int(),
	name: z.string(),
	parent_id: z.int().nullable(),
	path: z.array(z.int()),
});
const contractsGetContractsResultDataItemPrivateSigningPeriodExpirationOption1 =
	z.object({ type: z.enum(['never']) });
const contractsGetContractsResultDataItemPrivateSigningPeriodExpirationOption2 =
	z.object({
		type: z.enum(['days_after_publish']),
		expire_days_after_publish: z.int(),
	});
const contractsGetContractsResultDataItemPrivateSigningPeriodExpirationOption3 =
	z.object({ type: z.enum(['fixed_date']), expire_date: z.string() });
const contractsGetContractsResultDataItemPrivate = z.object({
	date_format: z.string(),
	value: contractsGetContractsResultDataItemPrivateValue.nullable(),
	folder: contractsGetContractsResultDataItemPrivateFolder,
	language: z.string().optional(),
	name: z.string(),
	signing_period_expiration: z.union([
		contractsGetContractsResultDataItemPrivateSigningPeriodExpirationOption1,
		contractsGetContractsResultDataItemPrivateSigningPeriodExpirationOption2,
		contractsGetContractsResultDataItemPrivateSigningPeriodExpirationOption3,
	]),
	workspace_id: z.int().nullable(),
	single_sign: z.boolean().optional(),
});
const contractsGetContractsResultDataItemPrivateOwnerside = z.object({
	created_time: z.string(),
	template_id: z.int().nullable(),
	template_type_id: z.int().nullable(),
	playbook_id: z.int().nullable().optional(),
	blueprint_ids: z.array(z.int()).nullable().optional(),
});
const contractsGetContractsResultDataItemDraftApprovalWorkflow = z.object({
	status: z.string().nullable().optional(),
});
const contractsGetContractsResultDataItemLifecycleSettings = z.object({
	duration: z.string().nullable(),
	end_date: z.string().nullable(),
	initial_duration: z.string().nullable(),
	notice_period: z.string().nullable(),
	start_date: z.string().nullable(),
	type: z.enum([
		'no_duration',
		'single_period',
		'recurring',
		'recurring_two_periods',
		'unknown',
	]),
});
const contractsGetContractsResultDataItemLifecycleState = z.object({
	composite: z.enum([
		'awaiting',
		'awaiting-recurring',
		'active',
		'active-recurring',
		'active-canceled-recurring',
		'ended',
		'ended-terminated',
		'ended-terminated-recurring',
	]),
	contract_end_time: z.string().nullable(),
	contract_start_time: z.string().nullable(),
	cancel_time: z.string().nullable(),
	has_ended_by_termination: z.boolean(),
	has_passed_notice_period_start_time: z.boolean(),
	is_canceled: z.boolean(),
	is_recurring: z.boolean(),
	lifecycle_state: z.enum(['awaiting', 'active', 'ended', 'unknown']),
	lifecycle_state_updated_time: z.string(),
	notice_period_start_time: z.string().nullable(),
	period: z.int().nullable(),
	period_end_time: z.string().nullable(),
	period_start_time: z.string().nullable(),
});
const contractsGetContractsResultDataItemPartiesItemOption1PrivateOwnerside =
	z.object({
		created_time: z.string(),
		custom_id: z.string().nullable(),
		updated_time: z.string().nullable(),
	});
const contractsGetContractsResultDataItemPartiesItemOption1ParticipantPermissions =
	z.object({ 'contract:update': z.boolean() });
const contractsGetContractsResultDataItemPartiesItemOption1ParticipantPrivateOwner =
	z.object({
		created_time: z.string(),
		custom_id: z.string().nullable(),
		first_visited_time: z.string().nullable(),
		last_visited_time: z.string().nullable(),
		updated_time: z.string().nullable(),
		visits: z.int(),
	});
const contractsGetContractsResultDataItemPartiesItemOption1Participant =
	z.object({
		_links: accountsGetAccountRelatedInformationResultLinks.optional(),
		_permissions:
			contractsGetContractsResultDataItemPartiesItemOption1ParticipantPermissions,
		_private_ownerside:
			contractsGetContractsResultDataItemPartiesItemOption1ParticipantPrivateOwner.nullable(),
		delivery_channel: z.enum([
			'email',
			'sms',
			'email_and_sms',
			'same_device',
			'none',
			'unknown',
		]),
		delivery_status: z.enum([
			'not_sent',
			'pending',
			'failure',
			'bounce',
			'success',
			'opened',
			'unknown',
		]),
		draft_approver: z.boolean().optional(),
		email: z.string(),
		id: z.int(),
		identification_number: z.string(),
		my_participant: z.boolean(),
		name: z.string().nullable(),
		organizer: z.boolean(),
		pending_approver: z.boolean().optional(),
		phone_number: z.string().nullable(),
		sign_method: z.enum([
			'standard_esign',
			'sms',
			'swedish_bankid',
			'norwegian_bankid',
			'danish_mitid',
			'finnish_bankid',
			'handwritten_signature',
			'eid_sign',
			'unknown',
		]),
		sign_state: z.enum(['undecided', 'signed', 'declined', 'unknown']),
		sign_state_updated_time: z.string().nullable(),
		signatory: z.boolean(),
		title: z.string(),
		two_step_authentication_method: z.enum([
			'email',
			'sms',
			'personal_identification',
			'none',
			'unknown',
		]),
	});
const contractsGetContractsResultDataItemPartiesItemOption1 = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	_private_ownerside:
		contractsGetContractsResultDataItemPartiesItemOption1PrivateOwnerside.nullable(),
	country_code: z.string(),
	id: z.int(),
	identification_number: z.string(),
	my_party: z.boolean(),
	name: z.string().nullable(),
	participant: contractsGetContractsResultDataItemPartiesItemOption1Participant,
	type: z.enum(['individual']),
});
const contractsGetContractsResultDataItemPartiesItemOption2 = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	_private_ownerside:
		contractsGetContractsResultDataItemPartiesItemOption1PrivateOwnerside.nullable(),
	country_code: z.string(),
	id: z.int(),
	identification_number: z.string(),
	my_party: z.boolean(),
	name: z.string(),
	participants: z.array(
		contractsGetContractsResultDataItemPartiesItemOption1Participant,
	),
	type: z.enum(['company']),
});
const contractsGetContractsResultDataItemSignOrderItem = z.object({
	participant_id: z.int(),
	order: z.int(),
});
const contractsGetContractsResultDataItemTagsItem = z.object({
	id: z.int(),
	name: z.string(),
});
const contractsGetContractsResultDataItem = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	_permissions: contractsGetContractsResultDataItemPermissions,
	_integration_permissions: z
		.array(contractsGetContractsResultDataItemIntegrationPermissionsItem)
		.optional(),
	_private: contractsGetContractsResultDataItemPrivate,
	_private_ownerside:
		contractsGetContractsResultDataItemPrivateOwnerside.nullable(),
	draft_approval_workflow:
		contractsGetContractsResultDataItemDraftApprovalWorkflow
			.nullable()
			.optional(),
	id: z.int(),
	imported: z.boolean().nullable().optional(),
	lifecycle_settings:
		contractsGetContractsResultDataItemLifecycleSettings.nullable(),
	lifecycle_state: contractsGetContractsResultDataItemLifecycleState.nullable(),
	marked_as_signed: z.boolean().nullable().optional(),
	parties: z.array(
		z.union([
			contractsGetContractsResultDataItemPartiesItemOption1,
			contractsGetContractsResultDataItemPartiesItemOption2,
		]),
	),
	pending_approval_workflow:
		contractsGetContractsResultDataItemDraftApprovalWorkflow
			.nullable()
			.optional(),
	published_time: z.string().nullable(),
	sign_later: z.boolean().optional(),
	sign_order: z
		.array(contractsGetContractsResultDataItemSignOrderItem)
		.optional(),
	signing_period_expiry_time: z.string().nullable(),
	state: z.enum([
		'draft',
		'pending',
		'overdue',
		'signed',
		'declined',
		'unknown',
	]),
	state_updated_time: z.string(),
	tags: z.array(contractsGetContractsResultDataItemTagsItem),
	updated_time: z.string().nullable(),
});
const contractsGetContractsResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(contractsGetContractsResultDataItem),
});
const contractsCreateContractBodyDataFieldsItem = z.strictObject({
	custom_id: z.string().min(1).max(100),
	value: z.string().max(1024).nullable(),
});
const contractsCreateContractBodyMyPartyPrivateOwnerside = z.strictObject({
	custom_id: z.string().min(1).max(100).nullable().optional(),
});
const contractsCreateContractBodyMyPartyParticipantsItemPermissions =
	z.strictObject({ 'contract:update': z.boolean() });
const contractsCreateContractBodyMyPartyParticipantsItem = z.strictObject({
	_permissions:
		contractsCreateContractBodyMyPartyParticipantsItemPermissions.optional(),
	_private_ownerside:
		contractsCreateContractBodyMyPartyPrivateOwnerside.optional(),
	email: z.string().email(),
	identification_number: z.string().max(25).optional(),
	name: z.string().min(1).max(100).optional(),
	organizer: z.boolean().optional(),
	phone_number: z.string().max(50).nullable().optional(),
	sign_method: z
		.enum([
			'standard_esign',
			'sms',
			'swedish_bankid',
			'norwegian_bankid',
			'danish_mitid',
			'finnish_bankid',
			'handwritten_signature',
			'eid_sign',
		])
		.optional(),
	signatory: z.boolean().optional(),
	title: z.string().max(100).optional(),
});
const contractsCreateContractBodyMyParty = z.strictObject({
	_private_ownerside:
		contractsCreateContractBodyMyPartyPrivateOwnerside.optional(),
	country_code: z.string().optional(),
	creator_inherit_settings_from_template: z.boolean().optional(),
	identification_number: z.string().max(25).optional(),
	name: z.string().min(1).max(100).optional(),
	participants: z.array(contractsCreateContractBodyMyPartyParticipantsItem),
});
const contractsCreateContractBodyPartiesItemOption1Participant = z.strictObject(
	{
		_permissions:
			contractsCreateContractBodyMyPartyParticipantsItemPermissions.optional(),
		_private_ownerside:
			contractsCreateContractBodyMyPartyPrivateOwnerside.optional(),
		delivery_channel: z.enum([
			'email',
			'sms',
			'email_and_sms',
			'same_device',
			'none',
			'unknown',
		]),
		email: z.string().email().optional(),
		identification_number: z.string().max(25).optional(),
		name: z.string().min(1).max(100),
		phone_number: z.string().max(50).nullable().optional(),
		sign_method: z
			.enum([
				'standard_esign',
				'sms',
				'swedish_bankid',
				'norwegian_bankid',
				'danish_mitid',
				'finnish_bankid',
				'handwritten_signature',
				'eid_sign',
			])
			.optional(),
		signatory: z.boolean().optional(),
		title: z.string().max(100).optional(),
		two_step_authentication_method: z
			.enum(['email', 'sms', 'personal_identification', 'none', 'unknown'])
			.optional(),
	},
);
const contractsCreateContractBodyPartiesItemOption1 = z.strictObject({
	_private_ownerside:
		contractsCreateContractBodyMyPartyPrivateOwnerside.optional(),
	country_code: z.string().optional(),
	participant: contractsCreateContractBodyPartiesItemOption1Participant,
	type: z.enum(['individual']),
});
const contractsCreateContractBodyPartiesItemOption2 = z.strictObject({
	_private_ownerside:
		contractsCreateContractBodyMyPartyPrivateOwnerside.optional(),
	country_code: z.string().optional(),
	identification_number: z.string().max(25).optional(),
	name: z.string().min(1).max(100),
	participants: z
		.array(contractsCreateContractBodyPartiesItemOption1Participant)
		.min(1),
	type: z.enum(['company']),
});
const contractsCreateContractBodyProductGroupsItemConfigurationColumnsItemTax1 =
	z.strictObject({
		label: z.string().max(15),
		incl_tax: z.boolean().optional(),
	});
const contractsCreateContractBodyProductGroupsItemConfigurationColumnsItem =
	z.strictObject({
		enabled: z.boolean().optional(),
		key: z.enum(['name', 'description', 'price_1', 'price_2', 'count']),
		label: z.string().max(130).optional(),
		tax_1:
			contractsCreateContractBodyProductGroupsItemConfigurationColumnsItemTax1.optional(),
	});
const contractsCreateContractBodyProductGroupsItemConfigurationName =
	z.strictObject({
		enabled: z.boolean().optional(),
		label: z.string().max(130).optional(),
	});
const contractsCreateContractBodyProductGroupsItemConfigurationPriceAffixes =
	z.strictObject({
		postfix: z.string().max(30).optional(),
		prefix: z.string().max(30).optional(),
	});
const contractsCreateContractBodyProductGroupsItemConfiguration =
	z.strictObject({
		columns: z
			.array(
				contractsCreateContractBodyProductGroupsItemConfigurationColumnsItem,
			)
			.optional(),
		counterpart_edit: z.boolean().optional(),
		hide_price_summation: z.boolean().optional(),
		name: contractsCreateContractBodyProductGroupsItemConfigurationName.optional(),
		price_affixes:
			contractsCreateContractBodyProductGroupsItemConfigurationPriceAffixes.optional(),
		price_precision: z.int().optional(),
		quantity_precision: z.int().optional(),
		tax_1:
			contractsCreateContractBodyProductGroupsItemConfigurationColumnsItemTax1.optional(),
	});
const contractsCreateContractBodyProductGroupsItemProductsItemPrice1BaseAmount =
	z.strictObject({ amount: z.string().nullable().optional() });
const contractsCreateContractBodyProductGroupsItemProductsItemPrice1Tax1 =
	z.strictObject({ key: z.enum(['percentage']), value: z.string() });
const contractsCreateContractBodyProductGroupsItemProductsItemPrice1 =
	z.strictObject({
		base_amount:
			contractsCreateContractBodyProductGroupsItemProductsItemPrice1BaseAmount.optional(),
		discount_amount:
			contractsCreateContractBodyProductGroupsItemProductsItemPrice1BaseAmount.optional(),
		discount_percent: z.string().nullable().optional(),
		tax_1: contractsCreateContractBodyProductGroupsItemProductsItemPrice1Tax1
			.nullable()
			.optional(),
	});
const contractsCreateContractBodyProductGroupsItemProductsItemQuantity =
	z.strictObject({
		amount: z.number().min(0).max(99999999).nullable().optional(),
		type: z.enum(['single_choice', 'multiple_choice', 'quantity']).optional(),
	});
const contractsCreateContractBodyProductGroupsItemProductsItem = z.strictObject(
	{
		_private_ownerside:
			contractsCreateContractBodyMyPartyPrivateOwnerside.optional(),
		counterparty_lock: z.boolean().optional(),
		description: z.string().max(3000).optional(),
		id: z.int().optional(),
		name: z.string().min(1).max(80).optional(),
		price_1: contractsCreateContractBodyProductGroupsItemProductsItemPrice1
			.nullable()
			.optional(),
		price_2: contractsCreateContractBodyProductGroupsItemProductsItemPrice1
			.nullable()
			.optional(),
		quantity:
			contractsCreateContractBodyProductGroupsItemProductsItemQuantity.optional(),
	},
);
const contractsCreateContractBodyProductGroupsItem = z.strictObject({
	_private_ownerside:
		contractsCreateContractBodyMyPartyPrivateOwnerside.optional(),
	configuration:
		contractsCreateContractBodyProductGroupsItemConfiguration.optional(),
	id: z.int().optional(),
	products: z
		.array(contractsCreateContractBodyProductGroupsItemProductsItem)
		.optional(),
});
const contractsCreateContractBodyTagsItem = z.strictObject({ id: z.int() });
const contractsCreateContractBodyValue = z.strictObject({ amount: z.string() });
const contractsCreateContractBody = z.strictObject({
	workspace_id: z.int(),
	template_id: z.int(),
	data_fields: z.array(contractsCreateContractBodyDataFieldsItem).optional(),
	folder_id: z.int().optional(),
	my_party: contractsCreateContractBodyMyParty.optional(),
	name: z.string().max(130).optional(),
	parties: z
		.array(
			z.union([
				contractsCreateContractBodyPartiesItemOption1,
				contractsCreateContractBodyPartiesItemOption2,
			]),
		)
		.max(40)
		.optional(),
	product_groups: z
		.array(contractsCreateContractBodyProductGroupsItem)
		.optional(),
	tags: z.array(contractsCreateContractBodyTagsItem).optional(),
	value: contractsCreateContractBodyValue.nullable().optional(),
});
const contractsCreateContractResultAttachmentFileGroupsItemPrivateOwnerside =
	z.object({ created_time: z.string(), updated_time: z.string().nullable() });
const contractsCreateContractResultAttachmentFileGroupsItemFilesItem = z.object(
	{
		_private_ownerside:
			contractsCreateContractResultAttachmentFileGroupsItemPrivateOwnerside.nullable(),
		extension: z.string().nullable(),
		id: z.int(),
		name: z.string().nullable(),
		size: z.int().nullable(),
	},
);
const contractsCreateContractResultAttachmentFileGroupsItem = z.object({
	_private_ownerside:
		contractsCreateContractResultAttachmentFileGroupsItemPrivateOwnerside.nullable(),
	files: z.array(
		contractsCreateContractResultAttachmentFileGroupsItemFilesItem,
	),
	id: z.int(),
	type: z.enum(['attachment', 'pdf']),
});
const contractsCreateContractResultAvailableOptionsDeliveryChannelsItem =
	z.object({
		name: z.enum([
			'email',
			'sms',
			'email_and_sms',
			'same_device',
			'none',
			'unknown',
		]),
		preferred: z.boolean(),
		required_participant_attributes: z.array(z.string()),
	});
const contractsCreateContractResultAvailableOptionsSignMethodsItem = z.object({
	name: z.enum([
		'standard_esign',
		'sms',
		'swedish_bankid',
		'norwegian_bankid',
		'danish_mitid',
		'finnish_bankid',
		'handwritten_signature',
		'eid_sign',
		'unknown',
	]),
	preferred: z.boolean(),
});
const contractsCreateContractResultAvailableOptionsTwoStepAuthenticationMethodsIte =
	z.object({
		name: z.enum([
			'email',
			'sms',
			'personal_identification',
			'none',
			'unknown',
		]),
		preferred: z.boolean(),
		required_participant_attributes: z.array(z.string()),
	});
const contractsCreateContractResultAvailableOptions = z.object({
	can_receive_attachments: z.boolean(),
	can_receive_expanded_pdf: z.boolean(),
	can_receive_products: z.boolean(),
	can_receive_product_tax: z.boolean(),
	delivery_channels: z.array(
		contractsCreateContractResultAvailableOptionsDeliveryChannelsItem,
	),
	sign_methods: z.array(
		contractsCreateContractResultAvailableOptionsSignMethodsItem,
	),
	two_step_authentication_methods: z.array(
		contractsCreateContractResultAvailableOptionsTwoStepAuthenticationMethodsIte,
	),
});
const contractsCreateContractResultConnectedAppsItemActionsItemConfigVisibilityIte =
	z.object({
		type: z.enum(['AUDIENCE']),
		values: z.array(z.enum(['ownerside', 'counterparty'])).min(1),
	});
const contractsCreateContractResultConnectedAppsItemActionsItemConfigVisibilityIteSchema63 =
	z.object({
		type: z.enum(['CONTRACT_STATE']),
		values: z
			.array(z.enum(['draft', 'pending', 'signed', 'overdue', 'declined']))
			.min(1),
	});
const contractsCreateContractResultConnectedAppsItemActionsItemConfigVisibilityIteSchema64 =
	z.object({
		visibility_rules: z
			.array(
				z.union([
					contractsCreateContractResultConnectedAppsItemActionsItemConfigVisibilityIte,
					contractsCreateContractResultConnectedAppsItemActionsItemConfigVisibilityIteSchema63,
				]),
			)
			.min(1),
	});
const contractsCreateContractResultConnectedAppsItemActionsItemConfig =
	z.object({
		label: z.string(),
		url: z.string(),
		visibility: z.array(
			contractsCreateContractResultConnectedAppsItemActionsItemConfigVisibilityIteSchema64,
		),
	});
const contractsCreateContractResultConnectedAppsItemActionsItem = z.object({
	id: z.int(),
	key: z.enum(['link']),
	config: contractsCreateContractResultConnectedAppsItemActionsItemConfig,
});
const contractsCreateContractResultConnectedAppsItem = z.object({
	integration: contractsGetContractsResultDataItemTagsItem,
	actions: z.array(contractsCreateContractResultConnectedAppsItemActionsItem),
});
const contractsCreateContractResultDataFieldsItem = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	_private_ownerside:
		contractsGetContractsResultDataItemPartiesItemOption1PrivateOwnerside,
	description: z.string(),
	id: z.int(),
	name: z.string(),
	placeholder: z.string(),
	value: z.string(),
});
const contractsCreateContractResultImageFileGroupsItemFilesItem = z.object({
	_private_ownerside:
		contractsCreateContractResultAttachmentFileGroupsItemPrivateOwnerside.nullable(),
	alt_text: z.string().nullable(),
	extension: z.string().nullable(),
	id: z.int(),
	size: z.int().nullable(),
});
const contractsCreateContractResultImageFileGroupsItem = z.object({
	_private_ownerside:
		contractsGetContractsResultDataItemPartiesItemOption1PrivateOwnerside.nullable(),
	files: z.array(contractsCreateContractResultImageFileGroupsItemFilesItem),
	id: z.int(),
	type: z.enum(['image']),
});
const contractsCreateContractResultLinksItemOption1 = z.object({
	id: z.int(),
	linked_contract: z.int(),
	type: z.enum([
		'amends',
		'amended_by',
		'sub_contract',
		'main_contract',
		'replaced_by',
		'replaces',
		'relates_to',
	]),
});
const contractsCreateContractResultLinksItemOption2 = z.object({
	id: z.int(),
	type: z.enum(['external']),
	external_link: z.string(),
	external_title: z.string(),
});
const contractsCreateContractResultProductGroupsItemConfigurationColumnsItemTax1 =
	z.object({ label: z.string().optional(), incl_tax: z.boolean().optional() });
const contractsCreateContractResultProductGroupsItemConfigurationColumnsItem =
	z.object({
		enabled: z.boolean().optional(),
		key: z.enum(['name', 'description', 'price_1', 'price_2', 'count']),
		label: z.string().optional(),
		tax_1:
			contractsCreateContractResultProductGroupsItemConfigurationColumnsItemTax1.optional(),
	});
const contractsCreateContractResultProductGroupsItemConfigurationName =
	z.object({ enabled: z.boolean().optional(), label: z.string().optional() });
const contractsCreateContractResultProductGroupsItemConfigurationPriceAffixes =
	z.object({ postfix: z.string().optional(), prefix: z.string().optional() });
const contractsCreateContractResultProductGroupsItemConfiguration = z.object({
	columns: z
		.array(
			contractsCreateContractResultProductGroupsItemConfigurationColumnsItem,
		)
		.optional(),
	counterpart_edit: z.boolean().optional(),
	hide_price_summation: z.boolean().optional(),
	name: contractsCreateContractResultProductGroupsItemConfigurationName.optional(),
	price_affixes:
		contractsCreateContractResultProductGroupsItemConfigurationPriceAffixes.optional(),
	price_precision: z.int().nullable().optional(),
	quantity_precision: z.int().nullable().optional(),
	tax_1:
		contractsCreateContractResultProductGroupsItemConfigurationColumnsItemTax1.optional(),
});
const contractsCreateContractResultProductGroupsItemEnabledColumnsItem =
	z.object({ enabled: z.boolean(), key: z.string() });
const contractsCreateContractResultProductGroupsItemProductsItemPrice1Amount =
	z.object({ amount: z.string().nullable() });
const contractsCreateContractResultProductGroupsItemProductsItemPrice1Tax1 =
	z.object({ key: z.enum(['percentage']), value: z.string() });
const contractsCreateContractResultProductGroupsItemProductsItemPrice1 =
	z.object({
		amount:
			contractsCreateContractResultProductGroupsItemProductsItemPrice1Amount,
		base_amount:
			contractsCreateContractResultProductGroupsItemProductsItemPrice1Amount,
		discount_amount:
			contractsCreateContractResultProductGroupsItemProductsItemPrice1Amount,
		discount_percent: z.string().nullable(),
		tax_1: contractsCreateContractResultProductGroupsItemProductsItemPrice1Tax1
			.nullable()
			.optional(),
	});
const contractsCreateContractResultProductGroupsItemProductsItemQuantity =
	z.object({
		amount: z.number().nullable().optional(),
		type: z.enum(['single_choice', 'multiple_choice', 'quantity']).optional(),
	});
const contractsCreateContractResultProductGroupsItemProductsItem = z.object({
	_private_ownerside:
		contractsGetContractsResultDataItemPartiesItemOption1PrivateOwnerside.nullable(),
	counterparty_lock: z.boolean().optional(),
	created_from: z.int().nullable().optional(),
	description: z.string().optional(),
	id: z.int(),
	name: z.string(),
	price_1:
		contractsCreateContractResultProductGroupsItemProductsItemPrice1.nullable(),
	price_2:
		contractsCreateContractResultProductGroupsItemProductsItemPrice1.nullable(),
	quantity: contractsCreateContractResultProductGroupsItemProductsItemQuantity,
});
const contractsCreateContractResultProductGroupsItem = z.object({
	_private_ownerside:
		contractsGetContractsResultDataItemPartiesItemOption1PrivateOwnerside.nullable(),
	configuration: contractsCreateContractResultProductGroupsItemConfiguration,
	created_from: z.int().nullable().optional(),
	enabled_columns: z.array(
		contractsCreateContractResultProductGroupsItemEnabledColumnsItem,
	),
	id: z.int(),
	products: z.array(contractsCreateContractResultProductGroupsItemProductsItem),
});
const contractsCreateContractResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	_permissions: contractsGetContractsResultDataItemPermissions,
	_integration_permissions: z
		.array(contractsGetContractsResultDataItemIntegrationPermissionsItem)
		.optional(),
	_private: contractsGetContractsResultDataItemPrivate,
	_private_ownerside:
		contractsGetContractsResultDataItemPrivateOwnerside.nullable(),
	attachment_file_groups: z.array(
		contractsCreateContractResultAttachmentFileGroupsItem,
	),
	available_options: contractsCreateContractResultAvailableOptions,
	connected_apps: z
		.array(contractsCreateContractResultConnectedAppsItem)
		.optional(),
	data_fields: z.array(contractsCreateContractResultDataFieldsItem),
	draft_approval_workflow:
		contractsGetContractsResultDataItemDraftApprovalWorkflow
			.nullable()
			.optional(),
	id: z.int(),
	image_file_groups: z.array(contractsCreateContractResultImageFileGroupsItem),
	imported: z.boolean().nullable().optional(),
	lifecycle_settings:
		contractsGetContractsResultDataItemLifecycleSettings.nullable(),
	lifecycle_state: contractsGetContractsResultDataItemLifecycleState.nullable(),
	links: z
		.array(
			z.union([
				contractsCreateContractResultLinksItemOption1,
				contractsCreateContractResultLinksItemOption2,
			]),
		)
		.optional(),
	marked_as_signed: z.boolean().nullable().optional(),
	parties: z.array(
		z.union([
			contractsGetContractsResultDataItemPartiesItemOption1,
			contractsGetContractsResultDataItemPartiesItemOption2,
		]),
	),
	pdf_file_groups: z.array(
		contractsCreateContractResultAttachmentFileGroupsItem,
	),
	pending_approval_workflow:
		contractsGetContractsResultDataItemDraftApprovalWorkflow
			.nullable()
			.optional(),
	product_groups: z.array(contractsCreateContractResultProductGroupsItem),
	published_time: z.string().nullable(),
	sign_later: z.boolean().optional(),
	sign_order: z.array(contractsGetContractsResultDataItemSignOrderItem),
	signing_period_expiry_time: z.string().nullable(),
	state: z.enum([
		'draft',
		'pending',
		'overdue',
		'signed',
		'declined',
		'unknown',
	]),
	state_updated_time: z.string(),
	tags: z.array(contractsGetContractsResultDataItemTagsItem),
	updated_time: z.string().nullable(),
});
const contractsImportContractBodyMyPartyParticipantsItemOption1 =
	z.strictObject({
		_permissions:
			contractsCreateContractBodyMyPartyParticipantsItemPermissions.optional(),
		_private_ownerside:
			contractsCreateContractBodyMyPartyPrivateOwnerside.optional(),
		email: z.string().email(),
		identification_number: z.string().max(25).optional(),
		name: z.string().min(1).max(100).optional(),
		organizer: z.boolean().optional(),
		phone_number: z.string().max(50).nullable().optional(),
		sign_method: z
			.enum([
				'standard_esign',
				'sms',
				'swedish_bankid',
				'norwegian_bankid',
				'danish_mitid',
				'finnish_bankid',
				'handwritten_signature',
				'eid_sign',
			])
			.optional(),
		signatory: z.boolean().optional(),
		title: z.string().max(100).optional(),
		type: z.enum(['colleague']),
	});
const contractsImportContractBodyMyPartyParticipantsItemOption2 =
	z.strictObject({
		_permissions:
			contractsCreateContractBodyMyPartyParticipantsItemPermissions.optional(),
		_private_ownerside:
			contractsCreateContractBodyMyPartyPrivateOwnerside.optional(),
		email: z.string().email().optional(),
		name: z.string().min(1).max(100),
		phone_number: z.string().max(50).nullable().optional(),
		signatory: z.boolean().optional(),
		title: z.string().max(100).optional(),
		type: z.enum(['former_colleague']),
	});
const contractsImportContractBodyMyParty = z.strictObject({
	_private_ownerside:
		contractsCreateContractBodyMyPartyPrivateOwnerside.optional(),
	country_code: z.string().optional(),
	identification_number: z.string().max(25).optional(),
	name: z.string().min(1).max(100).optional(),
	participants: z.array(
		z.union([
			contractsImportContractBodyMyPartyParticipantsItemOption1,
			contractsImportContractBodyMyPartyParticipantsItemOption2,
		]),
	),
});
const contractsImportContractBody = z.strictObject({
	workspace_id: z.int(),
	folder_id: z.int().optional(),
	my_party: contractsImportContractBodyMyParty.optional(),
	name: z.string().max(130).optional(),
	parties: z
		.array(
			z.union([
				contractsCreateContractBodyPartiesItemOption1,
				contractsCreateContractBodyPartiesItemOption2,
			]),
		)
		.max(40)
		.optional(),
	playbook_id: z.int().nullable().optional(),
});
const contractsUpdateContractBodyPrivateSigningPeriodExpirationOption1 =
	z.strictObject({ type: z.enum(['never']) });
const contractsUpdateContractBodyPrivateSigningPeriodExpirationOption2 =
	z.strictObject({
		type: z.enum(['days_after_publish']),
		expire_days_after_publish: z.int().min(1).max(36500),
	});
const contractsUpdateContractBodyPrivateSigningPeriodExpirationOption3 =
	z.strictObject({ type: z.enum(['fixed_date']), expire_date: z.string() });
const contractsUpdateContractBodyPrivate = z.strictObject({
	name: z.string().max(130).optional(),
	signing_period_expiration: z
		.union([
			contractsUpdateContractBodyPrivateSigningPeriodExpirationOption1,
			contractsUpdateContractBodyPrivateSigningPeriodExpirationOption2,
			contractsUpdateContractBodyPrivateSigningPeriodExpirationOption3,
		])
		.optional(),
	single_sign: z.boolean().optional(),
	value: contractsCreateContractBodyValue.nullable().optional(),
});
const contractsUpdateContractBodySignOrderItem = z.strictObject({
	participant_id: z.int(),
	order: z.int().min(1).max(1000),
});
const contractsUpdateContractBody = z.strictObject({
	_private: contractsUpdateContractBodyPrivate.optional(),
	sign_later: z.boolean().optional(),
	sign_order: z
		.array(contractsUpdateContractBodySignOrderItem)
		.nullable()
		.optional(),
	tags: z.array(contractsCreateContractBodyTagsItem).optional(),
});
const contractsCreateCommentBodyParticipantsItem = z.strictObject({
	participant_id: z.int(),
});
const contractsCreateCommentBody = z.strictObject({
	_private_ownerside:
		contractsCreateContractBodyMyPartyPrivateOwnerside.optional(),
	body: z.string().min(1).max(5000),
	parent_id: z.int().nullable().optional(),
	participants: z.array(contractsCreateCommentBodyParticipantsItem).optional(),
	private: z.boolean().optional(),
});
const contractsCreateCommentResultPrivateOwnerside = z.object({
	custom_id: z.string().nullable(),
});
const contractsCreateCommentResultParticipantsSender = z.object({
	participant_id: z.int(),
	participant_name: z.string(),
	party_id: z.int(),
	party_name: z.string(),
});
const contractsCreateCommentResultParticipants = z.object({
	sender: contractsCreateCommentResultParticipantsSender.optional(),
	recipients: z
		.array(contractsCreateCommentResultParticipantsSender)
		.optional(),
});
const contractsCreateCommentResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	_private_ownerside: contractsCreateCommentResultPrivateOwnerside.nullable(),
	body: z.string(),
	created_time: z.string(),
	id: z.int(),
	parent_id: z.int().nullable().optional(),
	participants: contractsCreateCommentResultParticipants.nullable().optional(),
	private: z.boolean(),
	updated_time: z.string().nullable().optional(),
});
const contractsListContractCommentsResult = z.object({
	count: z.int(),
	data: z.array(contractsCreateCommentResult),
});
const contractsCopyContractBody = z.strictObject({
	workspace_id: z.int().optional(),
	folder_id: z.int().optional(),
	name: z.string().max(130).optional(),
});
const contractsCreateTemplateFromContractBody = z.strictObject({
	name: z.string().max(130).optional(),
	workspace_id: z.int().optional(),
});
const contractsCreateTemplateFromContractResultPrivate = z.object({
	date_format: z.string(),
	language: z.string().optional(),
	name: z.string(),
	signing_period_expiration: z.union([
		contractsGetContractsResultDataItemPrivateSigningPeriodExpirationOption1,
		contractsGetContractsResultDataItemPrivateSigningPeriodExpirationOption2,
		contractsGetContractsResultDataItemPrivateSigningPeriodExpirationOption3,
	]),
	workspace_id: z.int().nullable(),
	single_sign: z.boolean().optional(),
});
const contractsCreateTemplateFromContractResultConfigurationDefaultCreatorRoles =
	z.object({
		_permissions:
			contractsGetContractsResultDataItemPartiesItemOption1ParticipantPermissions,
		organizer: z.boolean(),
		signatory: z.boolean(),
	});
const contractsCreateTemplateFromContractResultConfiguration = z.object({
	default_creator_roles:
		contractsCreateTemplateFromContractResultConfigurationDefaultCreatorRoles,
	default_counterparty_type: z.enum(['company', 'individual']).optional(),
});
const contractsCreateTemplateFromContractResultTemplateType = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	created_time: z.string().nullable(),
	description: z.string(),
	extension_type: z.string().nullable(),
	id: z.int(),
	name: z.string(),
	updated_time: z.string().nullable(),
});
const contractsCreateTemplateFromContractResultWorkspacesItem = z.object({
	id: z.int(),
	name: z.string().nullable(),
});
const contractsCreateTemplateFromContractResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	_private: contractsCreateTemplateFromContractResultPrivate.optional(),
	available_options: contractsCreateContractResultAvailableOptions,
	attachment_file_groups: z.array(
		contractsCreateContractResultAttachmentFileGroupsItem,
	),
	configuration:
		contractsCreateTemplateFromContractResultConfiguration.nullable(),
	created_time: z.string(),
	data_fields: z.array(contractsCreateContractResultDataFieldsItem),
	draft_approval_workflow:
		contractsGetContractsResultDataItemDraftApprovalWorkflow
			.nullable()
			.optional(),
	id: z.int(),
	name: z.string(),
	playbook: contractsGetContractsResultDataItemTagsItem.nullable(),
	blueprints: z
		.array(contractsGetContractsResultDataItemTagsItem.nullable())
		.nullable(),
	parties: z.array(
		z.union([
			contractsGetContractsResultDataItemPartiesItemOption1,
			contractsGetContractsResultDataItemPartiesItemOption2,
		]),
	),
	pdf_file_groups: z.array(
		contractsCreateContractResultAttachmentFileGroupsItem,
	),
	pending_approval_workflow:
		contractsGetContractsResultDataItemDraftApprovalWorkflow
			.nullable()
			.optional(),
	product_groups: z.array(contractsCreateContractResultProductGroupsItem),
	sign_later: z.boolean().optional(),
	sign_order: z
		.array(contractsGetContractsResultDataItemSignOrderItem)
		.optional(),
	source_contract_id: z.int().optional(),
	tags: z.array(contractsGetContractsResultDataItemTagsItem),
	template_active: z.boolean().optional(),
	template_type:
		contractsCreateTemplateFromContractResultTemplateType.nullable(),
	updated_time: z.string().nullable(),
	workspaces: z.array(contractsCreateTemplateFromContractResultWorkspacesItem),
});
const contractsGetContractDataFieldsResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(contractsCreateContractResultDataFieldsItem),
});
const contractsUpdateContractDataFieldValuesBodyDataFieldsItemPrivateOwnerside =
	z.strictObject({ custom_id: z.string().min(1).max(100).nullable() });
const contractsUpdateContractDataFieldValuesBodyDataFieldsItem = z.strictObject(
	{
		_private_ownerside:
			contractsUpdateContractDataFieldValuesBodyDataFieldsItemPrivateOwnerside.optional(),
		id: z.int().optional(),
		value: z.string().max(1024).nullable().optional(),
	},
);
const contractsUpdateContractDataFieldValuesBody = z.strictObject({
	data_fields: z.array(
		contractsUpdateContractDataFieldValuesBodyDataFieldsItem,
	),
});
const contractsDeclineContractBody = z.strictObject({});
const contractsDeclineContractResultDeclinedBy = z.object({
	name: z.string(),
	email: z.string(),
});
const contractsDeclineContractResult = z.object({
	declined_by: contractsDeclineContractResultDeclinedBy,
	declined_date: z.string(),
	contract: contractsCreateContractResult,
});
const contractsStartDraftApprovalWorkflowOfContractBody = z.strictObject({
	auto_publish: z.boolean(),
	subject: z.string().min(1).max(150).optional(),
	message: z.string().min(1).max(5000).optional(),
});
const contractsStartDraftApprovalWorkflowOfContractResult = z.object({
	_permissions: contractsGetContractsResultDataItemPermissions,
	_integration_permissions: z
		.array(contractsGetContractsResultDataItemIntegrationPermissionsItem)
		.optional(),
	auto_publish: z.boolean().optional(),
	draft_approval_workflow:
		contractsGetContractsResultDataItemDraftApprovalWorkflow
			.nullable()
			.optional(),
	id: z.int(),
	parties: z.array(
		z.union([
			contractsGetContractsResultDataItemPartiesItemOption1,
			contractsGetContractsResultDataItemPartiesItemOption2,
		]),
	),
});
const contractsGetContractEventResultActorParty = z.object({
	id: z.int().optional(),
	name: z.string().optional(),
});
const contractsGetContractEventResultActor = z.object({
	id: z.int().optional(),
	name: z.string().optional(),
	party: contractsGetContractEventResultActorParty.nullable().optional(),
});
const contractsGetContractEventResultDataSubjectOption1 = z.object({
	id: z.int(),
});
const contractsGetContractEventResultDataSubjectOption2 = z.object({
	id: z.int(),
	name: z.string(),
	is_draft_approver: z.boolean().optional(),
	is_pending_approver: z.boolean().optional(),
	party: contractsGetContractsResultDataItemTagsItem.nullable(),
});
const contractsGetContractEventResultDataSubjectOption5 = z.object({
	contract_id: z.int(),
	custom_id: z.string().nullable(),
	id: z.int(),
	name: z.string(),
});
const contractsGetContractEventResultDataSubjectOption6 = z.object({
	contract_id: z.int(),
	id: z.int(),
});
const contractsGetContractEventResultDataSubjectOption7 = z.object({
	id: z.int(),
	result_id: z.int().optional(),
	status: z.enum(['ready', 'failed']).optional(),
});
const contractsGetContractEventResultDataSubject = z.union([
	contractsGetContractEventResultDataSubjectOption1,
	contractsGetContractEventResultDataSubjectOption2,
	contractsGetContractsResultDataItemTagsItem.nullable(),
	contractsGetContractsResultDataItemTagsItem,
	contractsGetContractEventResultDataSubjectOption5,
	contractsGetContractEventResultDataSubjectOption6,
	contractsGetContractEventResultDataSubjectOption7,
]);
const contractsGetContractEventResultDataChangesItem = z.object({
	attribute: z.string().optional(),
	from: z.string().nullable().optional(),
	to: z.string().nullable().optional(),
});
const contractsGetContractEventResultData = z.object({
	subject: contractsGetContractEventResultDataSubject,
	changes: z.array(contractsGetContractEventResultDataChangesItem),
});
const contractsGetContractEventResultType = z.enum([
	'contract:content_update',
	'contract:create',
	'contract:decline',
	'contract:delete',
	'contract:draft_approval_flow:start',
	'contract:draft_approval_flow:complete',
	'contract:draft_approval_flow:reset',
	'contract:lifecycle_settings:update',
	'contract:lifecycle_state:cancel',
	'contract:lifecycle_state:end',
	'contract:lifecycle_state:new_period',
	'contract:lifecycle_state:start',
	'contract:lifecycle_state:terminate',
	'contract:lifecycle_reminder:end',
	'contract:lifecycle_reminder:new',
	'contract:ai_extract:complete',
	'reminder:expire',
	'contract:publish',
	'contract:restore',
	'contract:sign',
	'contract:signature_reset',
	'contract:signing_period_expire',
	'contract:signing_period_revive',
	'contract:workspace_update',
	'comment:create',
	'participant:create',
	'participant:decline',
	'participant:delegate',
	'participant:delete',
	'participant:delivery_failure',
	'participant:draft_approval_flow:approve',
	'participant:draft_approval_flow:reset',
	'participant:first_visit',
	'participant:publish',
	'participant:sign',
	'participant:signature_reset',
	'participant:update',
	'party:create',
	'party:delete',
	'party:update',
	'product:create',
	'product:delete',
	'product:update',
	'data_field:update',
]);
const contractsGetContractEventResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	actor: contractsGetContractEventResultActor.nullable(),
	created_time: z.string(),
	data: contractsGetContractEventResultData,
	id: z.int(),
	type: contractsGetContractEventResultType,
});
const contractsGetContractFilesResultDataItemPrivateOwnerside = z.object({
	created_time: z.string().nullable(),
});
const contractsGetContractFilesResultDataItem = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	_private_ownerside: contractsGetContractFilesResultDataItemPrivateOwnerside
		.nullable()
		.optional(),
	extension: z.string().nullable(),
	id: z.int(),
	name: z.string().nullable(),
	type: z.enum(['contract', 'verification', 'attachment', 'pdf', 'unknown']),
});
const contractsGetContractFilesResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(contractsGetContractFilesResultDataItem),
});
const contractsGetContractImageGroupsWithImagesResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(contractsCreateContractResultImageFileGroupsItem),
});
const contractsUpdateImageGroupBody = z.strictObject({
	_private_ownerside:
		contractsUpdateContractDataFieldValuesBodyDataFieldsItemPrivateOwnerside.optional(),
});
const contractsCreateLinkBodyOption1 = z.strictObject({
	linked_contract: z.int(),
	type: z.enum([
		'amends',
		'amended_by',
		'sub_contract',
		'main_contract',
		'replaced_by',
		'replaces',
		'relates_to',
	]),
});
const contractsCreateLinkBodyOption2 = z.strictObject({
	type: z.enum(['external']),
	external_link: z.string().min(1).max(1024),
	external_title: z.string().min(1).max(130),
});
const contractsMarkContractAsSignedBody = z.strictObject({
	mark_as_signed_date: z.string(),
});
const contractsMarkContractAsSignedResult = z.object({
	signed_by: contractsDeclineContractResultDeclinedBy,
	signed_date: z.string(),
	contract: contractsCreateContractResult,
});
const contractsMoveContractBody = z.strictObject({
	workspace_id: z.int(),
	folder_id: z.int().optional(),
});
const contractsCreateAccessLinkResult = z.object({ access_link: z.string() });
const contractsGetPartiesResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(
		z.union([
			contractsGetContractsResultDataItemPartiesItemOption1,
			contractsGetContractsResultDataItemPartiesItemOption2,
		]),
	),
});
const contractsUpdatePartyBody = z.strictObject({
	_private_ownerside:
		contractsCreateContractBodyMyPartyPrivateOwnerside.optional(),
	country_code: z.string().optional(),
	identification_number: z.string().max(25).optional(),
	name: z.string().min(1).max(100).optional(),
});
const contractsCreateParticipantBodyOptionsMessage = z.strictObject({
	body: z.string().min(1).max(5000),
	subject: z.string().min(1).max(150),
});
const contractsCreateParticipantBodyOptions = z.strictObject({
	invite: z.boolean().optional(),
	message: contractsCreateParticipantBodyOptionsMessage.nullable().optional(),
});
const contractsCreateParticipantBody = z.strictObject({
	_options: contractsCreateParticipantBodyOptions.optional(),
	_permissions:
		contractsCreateContractBodyMyPartyParticipantsItemPermissions.optional(),
	_private_ownerside:
		contractsCreateContractBodyMyPartyPrivateOwnerside.optional(),
	delivery_channel: z.enum([
		'email',
		'sms',
		'email_and_sms',
		'same_device',
		'none',
		'unknown',
	]),
	email: z.string().email().optional(),
	identification_number: z.string().max(25).optional(),
	name: z.string().min(1).max(100),
	organizer: z.boolean().optional(),
	phone_number: z.string().max(50).nullable().optional(),
	sign_method: z
		.enum([
			'standard_esign',
			'sms',
			'swedish_bankid',
			'norwegian_bankid',
			'danish_mitid',
			'finnish_bankid',
			'handwritten_signature',
			'eid_sign',
		])
		.optional(),
	signatory: z.boolean().optional(),
	title: z.string().max(100).optional(),
	two_step_authentication_method: z
		.enum(['email', 'sms', 'personal_identification', 'none', 'unknown'])
		.optional(),
	type: z.enum(['colleague', 'former_colleague']).optional(),
});
const contractsUpdateParticipantBody = z.strictObject({
	_permissions:
		contractsCreateContractBodyMyPartyParticipantsItemPermissions.optional(),
	_private_ownerside:
		contractsCreateContractBodyMyPartyPrivateOwnerside.optional(),
	delivery_channel: z
		.enum(['email', 'sms', 'email_and_sms', 'same_device', 'none', 'unknown'])
		.optional(),
	email: z.string().email().optional(),
	identification_number: z.string().max(25).optional(),
	name: z.string().min(1).max(100).optional(),
	organizer: z.boolean().optional(),
	phone_number: z.string().max(50).nullable().optional(),
	sign_method: z
		.enum([
			'standard_esign',
			'sms',
			'swedish_bankid',
			'norwegian_bankid',
			'danish_mitid',
			'finnish_bankid',
			'handwritten_signature',
			'eid_sign',
		])
		.optional(),
	signatory: z.boolean().optional(),
	title: z.string().max(100).optional(),
	two_step_authentication_method: z
		.enum(['email', 'sms', 'personal_identification', 'none', 'unknown'])
		.optional(),
});
const contractsGetProductGroupsInContractResult = z.object({
	count: z.int(),
	data: z.array(contractsCreateContractResultProductGroupsItem),
});
const contractsUpdateListOfProductGroupsBody = z.strictObject({
	product_groups: z.array(contractsCreateContractBodyProductGroupsItem),
});
const contractsGetProductsInContractResult = z.object({
	count: z.int(),
	data: z.array(contractsCreateContractResultProductGroupsItemProductsItem),
});
const contractsPublishContractBody = z.strictObject({
	subject: z.string().min(1).max(150),
	message: z.string().min(1).max(5000),
});
const contractsCreateReminderBody = z.strictObject({
	date_time: z.string(),
	message: z.string().min(1).max(5000),
	subject: z.string().min(1).max(150),
	reminder_recipients: z.array(contractsCreateContractBodyTagsItem).max(40),
});
const contractsGetRemindersResultDataItemUsersCreatedBy = z.object({
	email: z.string(),
	id: z.int(),
	name: z.string(),
});
const contractsGetRemindersResultDataItemUsers = z.object({
	created_by: contractsGetRemindersResultDataItemUsersCreatedBy,
	recipients: z.array(contractsGetRemindersResultDataItemUsersCreatedBy),
});
const contractsGetRemindersResultDataItem = z.object({
	contract_id: z.int(),
	date_time: z.string(),
	id: z.int(),
	message: z.string(),
	subject: z.string(),
	users: contractsGetRemindersResultDataItemUsers,
});
const contractsGetRemindersResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(contractsGetRemindersResultDataItem),
});
const contractsUpdateReminderBody = z.strictObject({
	date_time: z.string().optional(),
	message: z.string().min(1).max(5000).optional(),
	subject: z.string().min(1).max(150).optional(),
	reminder_recipients: z
		.array(contractsCreateContractBodyTagsItem)
		.max(40)
		.optional(),
});
const foldersCreateFolderBody = z.strictObject({
	workspace_id: z.int(),
	name: z.string().min(1).max(130),
	parent_id: z.int().nullable().optional(),
});
const foldersCreateFolderResultPermissions = z.object({
	'folder:contract': z.boolean(),
	'folder:delete': z.boolean(),
	'folder:sub_folder:create': z.boolean(),
	'folder:update': z.boolean(),
});
const foldersCreateFolderResult = z.object({
	_permissions: foldersCreateFolderResultPermissions,
	id: z.int(),
	name: z.string(),
	parent_id: z.int().nullable(),
	path: z.array(z.int()),
	workspace_id: z.int(),
});
const foldersGetFoldersResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(foldersCreateFolderResult),
});
const foldersUpdateFolderBody = z.strictObject({
	name: z.string().min(1).max(130),
});
const integrationBlueprintsCreateIntegrationBlueprintBodyIntegrationBlueprintField =
	z.strictObject({
		custom_id: z.string().min(1).max(100),
		data_type: z.enum(['string']).optional(),
		description: z.string().min(1).max(1024).optional(),
		mapping_required: z.boolean().optional(),
		name: z.string().min(1).max(100),
	});
const integrationBlueprintsCreateIntegrationBlueprintBody = z.strictObject({
	enabled: z.boolean(),
	description: z.string().max(100).optional(),
	integration_blueprint_fields: z
		.array(
			integrationBlueprintsCreateIntegrationBlueprintBodyIntegrationBlueprintField,
		)
		.optional(),
	integration_id: z.int(),
	name: z.string().min(1).max(100),
});
const integrationBlueprintsCreateIntegrationBlueprintResultIntegrationBlueprintFie =
	z.object({
		created_time: z.string(),
		custom_id: z.string(),
		data_type: z.string().optional(),
		description: z.string().nullable(),
		id: z.int(),
		mapping_required: z.boolean(),
		name: z.string(),
		updated_time: z.string().nullable(),
	});
const integrationBlueprintsCreateIntegrationBlueprintResult = z.object({
	created_time: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	enabled: z.boolean(),
	id: z.int(),
	integration_blueprint_fields: z.array(
		integrationBlueprintsCreateIntegrationBlueprintResultIntegrationBlueprintFie,
	),
	integration_id: z.int().nullable(),
	name: z.string(),
	updated_time: z.string().nullable().optional(),
});
const integrationBlueprintsGetIntegrationBlueprintsResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks,
	count: z.int(),
	data: z.array(integrationBlueprintsCreateIntegrationBlueprintResult),
});
const integrationBlueprintsUpdateIntegrationBlueprintBodyIntegrationBlueprintField =
	z.strictObject({
		custom_id: z.string().min(1).max(100),
		description: z.string().min(1).max(1024).optional(),
		data_type: z.enum(['string']).optional(),
		mapping_required: z.boolean().optional(),
		name: z.string().min(1).max(100),
	});
const integrationBlueprintsUpdateIntegrationBlueprintBodyIntegrationBlueprintFieldSchema170 =
	z.strictObject({
		custom_id: z.string().min(1).max(100).optional(),
		data_type: z.enum(['string']).optional(),
		description: z.string().min(1).max(1024).optional(),
		id: z.int(),
		mapping_required: z.boolean().optional(),
		name: z.string().min(1).max(100).optional(),
	});
const integrationBlueprintsUpdateIntegrationBlueprintBodyIntegrationBlueprintFieldSchema171 =
	z.strictObject({ id: z.int(), remove: z.literal([true]) });
const integrationBlueprintsUpdateIntegrationBlueprintBodyIntegrationBlueprintFieldSchema172 =
	z.union([
		integrationBlueprintsUpdateIntegrationBlueprintBodyIntegrationBlueprintField,
		integrationBlueprintsUpdateIntegrationBlueprintBodyIntegrationBlueprintFieldSchema170,
		integrationBlueprintsUpdateIntegrationBlueprintBodyIntegrationBlueprintFieldSchema171,
	]);
const integrationBlueprintsUpdateIntegrationBlueprintBody = z.strictObject({
	description: z.string().max(100).optional(),
	enabled: z.boolean().optional(),
	integration_blueprint_fields: z
		.array(
			integrationBlueprintsUpdateIntegrationBlueprintBodyIntegrationBlueprintFieldSchema172,
		)
		.optional(),
	name: z.string().min(1).max(100).optional(),
});
const integrationBlueprintsGetIntegrationBlueprintFieldsResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(
		integrationBlueprintsCreateIntegrationBlueprintResultIntegrationBlueprintFie,
	),
});
const integrationBlueprintsUpdateIntegrationBlueprintFieldsBody =
	z.strictObject({
		integration_blueprint_fields: z.array(
			integrationBlueprintsUpdateIntegrationBlueprintBodyIntegrationBlueprintFieldSchema172,
		),
	});
const integrationBlueprintsUpdateIntegrationBlueprintFieldBody = z.strictObject(
	{
		custom_id: z.string().min(1).max(100).optional(),
		data_type: z.enum(['string']).optional(),
		description: z.string().min(1).max(1024).optional(),
		mapping_required: z.boolean().optional(),
		name: z.string().min(1).max(100).optional(),
	},
);
const logsGetLogsResultDataItem = z.object({
	api_version: z.int(),
	integration_key: z.string(),
	request_body: z.record(z.string(), z.json()).nullable(),
	request_duration: z.int(),
	request_endpoint: z.string(),
	request_headers: z.record(z.string(), z.json()).nullable(),
	request_id: z.string(),
	request_method: z.string(),
	request_path: z.string(),
	request_time: z.string(),
	response_body: z.record(z.string(), z.json()).nullable(),
	response_code: z.int(),
});
const logsGetLogsResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(logsGetLogsResultDataItem),
});
const playbooksGetPlaybooksResultDataItem = z.object({
	connected_integration_blueprints: z.array(
		contractsGetContractsResultDataItemTagsItem,
	),
	created_time: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	enabled: z.boolean(),
	id: z.int(),
	name: z.string(),
	updated_time: z.string().nullable().optional(),
});
const playbooksGetPlaybooksResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(playbooksGetPlaybooksResultDataItem),
});
const playbooksGetPlaybookResultDataFieldsItem = z.object({
	description: z.string(),
	id: z.int(),
	name: z.string(),
	default_value: z.string().nullable(),
	data_type: z.string(),
	custom_id: z.string().nullable(),
});
const playbooksGetPlaybookResult = z.object({
	connected_integration_blueprints: z.array(
		contractsGetContractsResultDataItemTagsItem,
	),
	created_time: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	data_fields: z.array(playbooksGetPlaybookResultDataFieldsItem),
	enabled: z.boolean(),
	id: z.int(),
	name: z.string(),
	updated_time: z.string().nullable().optional(),
});
const tagsCreateTagBody = z.strictObject({ name: z.string().min(1).max(30) });
const tagsCreateTagResult = z.object({
	created_time: z.string().nullable(),
	id: z.int(),
	is_global: z.boolean(),
	name: z.string(),
	shared_workspaces: z.array(contractsGetContractsResultDataItemTagsItem),
	system: z.boolean(),
	updated_time: z.string().nullable(),
});
const tagsGetTagsResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(tagsCreateTagResult),
});
const templateTypesCreateTemplateTypeBody = z.strictObject({
	name: z.string().min(1).max(100),
	description: z.string().max(300).optional(),
});
const templateTypesCreateTemplateTypeResultDataFieldsItem = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	active: z.boolean(),
	custom_id: z.string().nullable(),
	description: z.string(),
	id: z.int(),
	name: z.string(),
	placeholder: z.string().nullable(),
	source: z.enum(['system', 'user']),
	value: z.string().nullable(),
});
const templateTypesCreateTemplateTypeResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	active: z.boolean(),
	created_time: z.string(),
	data_fields: z.array(templateTypesCreateTemplateTypeResultDataFieldsItem),
	description: z.string().nullable(),
	extension_type: z.string().nullable(),
	id: z.int(),
	name: z.string(),
	updated_time: z.string().nullable(),
});
const templateTypesGetTemplateTypesResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(
		contractsCreateTemplateFromContractResultTemplateType.nullable(),
	),
});
const templateTypesUpdateTemplateTypeDataFieldsBodyDataFieldsItem =
	z.strictObject({
		custom_id: z.string().min(1).max(100),
		description: z.string().max(300).optional(),
		name: z.string().min(1).max(100),
		placeholder: z.string().max(100).nullable().optional(),
		value: z.string().max(1024).nullable().optional(),
	});
const templateTypesUpdateTemplateTypeDataFieldsBody = z.strictObject({
	data_fields: z.array(
		templateTypesUpdateTemplateTypeDataFieldsBodyDataFieldsItem,
	),
});
const templateTypesUpdateTemplateTypeDataFieldsResult = z.object({
	data_fields: z.array(templateTypesCreateTemplateTypeResultDataFieldsItem),
});
const templatesGetTemplatesResultDataItem = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	_private: contractsCreateTemplateFromContractResultPrivate.optional(),
	available_options: contractsCreateContractResultAvailableOptions,
	created_time: z.string(),
	configuration:
		contractsCreateTemplateFromContractResultConfiguration.nullable(),
	draft_approval_workflow:
		contractsGetContractsResultDataItemDraftApprovalWorkflow
			.nullable()
			.optional(),
	id: z.int(),
	name: z.string(),
	playbook: contractsGetContractsResultDataItemTagsItem.nullable().optional(),
	blueprints: z
		.array(contractsGetContractsResultDataItemTagsItem.nullable())
		.nullable()
		.optional(),
	pending_approval_workflow:
		contractsGetContractsResultDataItemDraftApprovalWorkflow
			.nullable()
			.optional(),
	source_contract_id: z.int().optional(),
	tags: z.array(contractsGetContractsResultDataItemTagsItem),
	template_active: z.boolean().optional(),
	template_type:
		contractsCreateTemplateFromContractResultTemplateType.nullable(),
	updated_time: z.string().nullable(),
	workspaces: z.array(contractsCreateTemplateFromContractResultWorkspacesItem),
});
const templatesGetTemplatesResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(templatesGetTemplatesResultDataItem),
});
const usersGetUsersInAccountResultDataItem = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	active: z.boolean(),
	email: z.string(),
	is_admin: z.boolean(),
	id: z.int(),
	name: z.string(),
	phone_number: z.string().nullable(),
	state: z.enum(['registered']),
	title: z.string(),
});
const usersGetUsersInAccountResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(usersGetUsersInAccountResultDataItem),
});
const webhooksCreateWebhookBodyConfiguration = z.strictObject({
	enable_draft_events: z.boolean().optional(),
});
const webhooksCreateWebhookBodyFiltersItemFilterRulesItemOption1 =
	z.strictObject({
		type: z.enum(['EVENT_TYPE']),
		values: z.array(contractsGetContractEventResultType).min(1).max(50),
	});
const webhooksCreateWebhookBodyFiltersItemFilterRulesItemOption2 =
	z.strictObject({
		type: z.enum(['WORKSPACE']),
		values: z.array(z.int()).min(1).max(50),
	});
const webhooksCreateWebhookBodyFiltersItemFilterRulesItemOption3 =
	z.strictObject({
		type: z.enum(['BLUEPRINT']),
		values: z.array(z.int()).min(1).max(50),
	});
const webhooksCreateWebhookBodyFiltersItemFilterRulesItemOption4 =
	z.strictObject({
		type: z.enum(['PLAYBOOK']),
		values: z.array(z.int()).min(1).max(50),
	});
const webhooksCreateWebhookBodyFiltersItemFilterRulesItem = z.union([
	webhooksCreateWebhookBodyFiltersItemFilterRulesItemOption1,
	webhooksCreateWebhookBodyFiltersItemFilterRulesItemOption2,
	webhooksCreateWebhookBodyFiltersItemFilterRulesItemOption3,
	webhooksCreateWebhookBodyFiltersItemFilterRulesItemOption4,
]);
const webhooksCreateWebhookBodyFiltersItem = z.strictObject({
	filter_rules: z
		.array(webhooksCreateWebhookBodyFiltersItemFilterRulesItem)
		.min(1)
		.max(4),
});
const webhooksCreateWebhookBody = z.strictObject({
	callback_url: z
		.string()
		.min(1)
		.max(1000)
		.refine((value) => z.url({ protocol: /^https$/ }).safeParse(value).success),
	configuration: webhooksCreateWebhookBodyConfiguration.optional(),
	filters: z
		.array(webhooksCreateWebhookBodyFiltersItem)
		.min(1)
		.max(10)
		.nullable()
		.optional(),
	sign_key: z.string().min(1).max(50).nullable().optional(),
	template_group_id: z.int().nullable().optional(),
});
const webhooksCreateWebhookResultConfiguration = z.object({
	enable_draft_events: z.boolean().optional(),
});
const webhooksCreateWebhookResultFiltersItemFilterRulesItemOption1 = z.object({
	type: z.enum(['EVENT_TYPE']),
	values: z.array(contractsGetContractEventResultType).min(1),
});
const webhooksCreateWebhookResultFiltersItemFilterRulesItemOption2 = z.object({
	type: z.enum(['WORKSPACE']),
	values: z.array(z.int()).min(1),
});
const webhooksCreateWebhookResultFiltersItemFilterRulesItemOption3 = z.object({
	type: z.enum(['BLUEPRINT']),
	values: z.array(z.int()).min(1),
});
const webhooksCreateWebhookResultFiltersItemFilterRulesItemOption4 = z.object({
	type: z.enum(['PLAYBOOK']),
	values: z.array(z.int()).min(1),
});
const webhooksCreateWebhookResultFiltersItemFilterRulesItem = z.union([
	webhooksCreateWebhookResultFiltersItemFilterRulesItemOption1,
	webhooksCreateWebhookResultFiltersItemFilterRulesItemOption2,
	webhooksCreateWebhookResultFiltersItemFilterRulesItemOption3,
	webhooksCreateWebhookResultFiltersItemFilterRulesItemOption4,
]);
const webhooksCreateWebhookResultFiltersItem = z.object({
	filter_rules: z
		.array(webhooksCreateWebhookResultFiltersItemFilterRulesItem)
		.min(1),
});
const webhooksCreateWebhookResult = z.object({
	callback_url: z.string().nullable(),
	configuration: webhooksCreateWebhookResultConfiguration.optional(),
	filters: z.array(webhooksCreateWebhookResultFiltersItem).nullable(),
	integration_instance: z.int().nullable(),
	legacy_webhook: z.boolean(),
	template_group_id: z.int().nullable(),
	webhook_id: z.int(),
});
const webhooksGetWebhooksResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(webhooksCreateWebhookResult),
});
const webhooksUpdateWebhookBody = z.strictObject({
	callback_url: z
		.string()
		.min(1)
		.max(1000)
		.refine((value) => z.url({ protocol: /^https$/ }).safeParse(value).success)
		.optional(),
	configuration: webhooksCreateWebhookBodyConfiguration.optional(),
	filters: z
		.array(webhooksCreateWebhookBodyFiltersItem)
		.min(1)
		.max(10)
		.nullable()
		.optional(),
	sign_key: z.string().min(1).max(50).nullable().optional(),
	template_group_id: z.int().nullable().optional(),
});
const workspacesGetWorkspacesResultDataItemPermissions = z.object({
	'contract:create': z.boolean(),
});
const workspacesGetWorkspacesResultDataItem = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	_permissions: workspacesGetWorkspacesResultDataItemPermissions,
	_integration_permissions: z
		.array(contractsGetContractsResultDataItemIntegrationPermissionsItem)
		.optional(),
	company_name: z.string().optional(),
	country_code: z.string().optional(),
	created_time: z.string().nullable().optional(),
	date_format: z.string().optional(),
	description: z.string().optional(),
	id: z.int(),
	name: z.string(),
	registration_number: z.string().optional(),
	type: z.string().optional(),
	updated_time: z.string().nullable(),
});
const workspacesGetWorkspacesResult = z.object({
	_links: accountsGetAccountRelatedInformationResultLinks.optional(),
	count: z.int(),
	data: z.array(workspacesGetWorkspacesResultDataItem),
});
export const oneflowEndpointInputSchemas = {
	'accounts.getIntegrationExtensions': z.strictObject({}),
	'accounts.getAccountRelatedInformation': z.strictObject({}),
	'contacts.createContact': z.strictObject({ body: contactsCreateContactBody }),
	'contacts.getContactsInWorkspace': z.strictObject({
		offset: z.int().min(0).max(19900).optional(),
		limit: z.int().min(1).max(100).optional(),
		'filter[company_name]': z.string().max(100).optional(),
		'filter[country_code]': z.string().optional(),
		'filter[email]': z.string().email().optional(),
		'filter[query]': z.string().max(100).optional(),
		workspace_id: z.int(),
		sort: z.string().optional(),
	}),
	'contacts.deleteContact': z.strictObject({ contact_id: z.int() }),
	'contacts.getContact': z.strictObject({ contact_id: z.int() }),
	'contacts.updateContact': z.strictObject({
		contact_id: z.int(),
		body: contactsUpdateContactBody,
	}),
	'contracts.getContracts': z.strictObject({
		offset: z.int().min(0).max(19900).optional(),
		limit: z.int().min(1).max(100).optional(),
		sort: z.string().optional(),
		'filter[canceled]': z.enum(['true', 'false']).optional(),
		'filter[closed_time]': z.string().max(60).optional(),
		'filter[created_time]': z.string().max(60).optional(),
		'filter[data_field_match]': z.string().max(160).optional(),
		'filter[email]': z.string().email().optional(),
		'filter[exact_match]': z.boolean().optional(),
		'filter[folder_ids]': z.string().max(100).optional(),
		'filter[id]': z.string().max(200).optional(),
		'filter[lifecycle_started_time]': z.string().max(60).optional(),
		'filter[lifecycle_states]': z.string().max(100).optional(),
		'filter[participant_custom_id]': z.string().max(100).optional(),
		'filter[participant_identification_number]': z.string().max(100).optional(),
		'filter[published_time]': z.string().max(60).optional(),
		'filter[query]': z.string().max(130).optional(),
		'filter[sections]': z.string().max(100).optional(),
		'filter[states]': z.string().max(100).optional(),
		'filter[upcoming_time]': z.string().max(60).optional(),
		'filter[updated_time]': z.string().max(60).optional(),
		'filter[workspace_ids]': z.string().max(100).optional(),
		'filter[tag_ids]': z.string().max(100).optional(),
		'filter[template_ids]': z.string().max(100).optional(),
		'filter[playbook_ids]': z.string().max(100).optional(),
		'filter[blueprint_ids]': z.string().max(100).optional(),
	}),
	'contracts.createContract': z.strictObject({
		body: contractsCreateContractBody,
	}),
	'contracts.importContract': z.strictObject({
		body: contractsImportContractBody,
	}),
	'contracts.deleteContract': z.strictObject({ contract_id: z.int() }),
	'contracts.getContract': z.strictObject({ contract_id: z.int() }),
	'contracts.updateContract': z.strictObject({
		contract_id: z.int(),
		body: contractsUpdateContractBody,
	}),
	'contracts.aiExtractInImportedContract': z.strictObject({
		contract_id: z.int(),
	}),
	'contracts.createComment': z.strictObject({
		contract_id: z.int(),
		body: contractsCreateCommentBody,
	}),
	'contracts.listContractComments': z.strictObject({ contract_id: z.int() }),
	'contracts.getContractComment': z.strictObject({
		contract_id: z.int(),
		comment_id: z.int(),
	}),
	'contracts.copyContract': z.strictObject({
		contract_id: z.int(),
		body: contractsCopyContractBody,
	}),
	'contracts.createTemplateFromContract': z.strictObject({
		contract_id: z.int(),
		body: contractsCreateTemplateFromContractBody,
	}),
	'contracts.getContractDataFields': z.strictObject({
		contract_id: z.int(),
		offset: z.int().min(0).max(19900).optional(),
		limit: z.string().optional(),
	}),
	'contracts.updateContractDataFieldValues': z.strictObject({
		contract_id: z.int(),
		body: contractsUpdateContractDataFieldValuesBody,
	}),
	'contracts.getContractDataField': z.strictObject({
		contract_id: z.int(),
		data_field_id: z.int(),
	}),
	'contracts.updateContractDataFieldValue': z.strictObject({
		contract_id: z.int(),
		data_field_id: z.string(),
		body: contractsUpdateContractDataFieldValuesBodyDataFieldsItem,
	}),
	'contracts.declineContract': z.strictObject({
		contract_id: z.int(),
		body: contractsDeclineContractBody,
	}),
	'contracts.startDraftApprovalWorkflowOfContract': z.strictObject({
		contract_id: z.int(),
		body: contractsStartDraftApprovalWorkflowOfContractBody,
	}),
	'contracts.getContractEvent': z.strictObject({
		contract_id: z.int(),
		event_id: z.int(),
	}),
	'contracts.getContractFiles': z.strictObject({
		contract_id: z.int(),
		offset: z.int().min(0).max(19900).optional(),
		limit: z.string().optional(),
		sort: z.string().optional(),
	}),
	'contracts.getContractFile': z.strictObject({
		contract_id: z.int(),
		file_id: z.int(),
		download: z.boolean().optional(),
		download_as: z.string().min(1).max(255).optional(),
	}),
	'contracts.getContractImageGroupsWithImages': z.strictObject({
		contract_id: z.int(),
		offset: z.int().min(0).max(19900).optional(),
		limit: z.string().optional(),
	}),
	'contracts.getContractImageGroup': z.strictObject({
		contract_id: z.int(),
		image_group_id: z.int(),
	}),
	'contracts.updateImageGroup': z.strictObject({
		contract_id: z.int(),
		image_group_id: z.int(),
		body: contractsUpdateImageGroupBody,
	}),
	'contracts.createLink': z.strictObject({
		contract_id: z.int(),
		body: z.union([
			contractsCreateLinkBodyOption1,
			contractsCreateLinkBodyOption2,
		]),
	}),
	'contracts.deleteContractLinkByLinkId': z.strictObject({
		contract_id: z.int(),
		link_id: z.int(),
	}),
	'contracts.markContractAsSigned': z.strictObject({
		contract_id: z.int(),
		body: contractsMarkContractAsSignedBody,
	}),
	'contracts.moveContract': z.strictObject({
		contract_id: z.int(),
		body: contractsMoveContractBody,
	}),
	'contracts.createAccessLink': z.strictObject({
		contract_id: z.int(),
		participant_id: z.int(),
	}),
	'contracts.createParty': z.strictObject({
		contract_id: z.int(),
		body: z.union([
			contractsCreateContractBodyPartiesItemOption2,
			contractsCreateContractBodyPartiesItemOption1,
		]),
	}),
	'contracts.getParties': z.strictObject({
		contract_id: z.int(),
		offset: z.int().min(0).max(19900).optional(),
		limit: z.string().optional(),
	}),
	'contracts.deleteParty': z.strictObject({
		contract_id: z.int(),
		party_id: z.int(),
	}),
	'contracts.getParty': z.strictObject({
		contract_id: z.int(),
		party_id: z.int(),
	}),
	'contracts.updateParty': z.strictObject({
		contract_id: z.int(),
		party_id: z.int(),
		body: contractsUpdatePartyBody,
	}),
	'contracts.createParticipant': z.strictObject({
		contract_id: z.int(),
		party_id: z.int(),
		body: contractsCreateParticipantBody,
	}),
	'contracts.deleteParticipant': z.strictObject({
		contract_id: z.int(),
		party_id: z.int(),
		participant_id: z.int(),
	}),
	'contracts.getParticipant': z.strictObject({
		contract_id: z.int(),
		party_id: z.int(),
		participant_id: z.int(),
	}),
	'contracts.updateParticipant': z.strictObject({
		contract_id: z.int(),
		party_id: z.int(),
		participant_id: z.int(),
		body: contractsUpdateParticipantBody,
	}),
	'contracts.getProductGroupsInContract': z.strictObject({
		contract_id: z.int(),
	}),
	'contracts.updateListOfProductGroups': z.strictObject({
		contract_id: z.int(),
		body: contractsUpdateListOfProductGroupsBody,
	}),
	'contracts.getProductGroup': z.strictObject({
		contract_id: z.int(),
		product_group_id: z.int(),
	}),
	'contracts.updateProductGroup': z.strictObject({
		contract_id: z.int(),
		product_group_id: z.int(),
		body: contractsCreateContractBodyProductGroupsItem,
	}),
	'contracts.addProductToProductGroup': z.strictObject({
		contract_id: z.int(),
		product_group_id: z.int(),
		body: contractsCreateContractBodyProductGroupsItemProductsItem,
	}),
	'contracts.deleteProductInProductGroup': z.strictObject({
		contract_id: z.int(),
		product_group_id: z.int(),
		product_id: z.int(),
	}),
	'contracts.getProductInProductGroup': z.strictObject({
		contract_id: z.int(),
		product_group_id: z.int(),
		product_id: z.int(),
	}),
	'contracts.updateProductInProductGroup': z.strictObject({
		contract_id: z.int(),
		product_group_id: z.int(),
		product_id: z.int(),
		body: contractsCreateContractBodyProductGroupsItemProductsItem,
	}),
	'contracts.getProductsInContract': z.strictObject({ contract_id: z.int() }),
	'contracts.getProduct': z.strictObject({
		contract_id: z.int(),
		product_id: z.int(),
	}),
	'contracts.updateProduct': z.strictObject({
		contract_id: z.int(),
		product_id: z.int(),
		body: contractsCreateContractBodyProductGroupsItemProductsItem,
	}),
	'contracts.publishContract': z.strictObject({
		contract_id: z.int(),
		body: contractsPublishContractBody,
	}),
	'contracts.createReminder': z.strictObject({
		contract_id: z.int(),
		body: contractsCreateReminderBody,
	}),
	'contracts.getReminders': z.strictObject({
		contract_id: z.int(),
		offset: z.int().min(0).max(19900).optional(),
		limit: z.int().min(1).max(100).optional(),
	}),
	'contracts.deleteReminder': z.strictObject({
		contract_id: z.int(),
		reminder_id: z.int(),
	}),
	'contracts.getReminder': z.strictObject({
		contract_id: z.int(),
		reminder_id: z.int(),
	}),
	'contracts.updateReminder': z.strictObject({
		contract_id: z.int(),
		reminder_id: z.int(),
		body: contractsUpdateReminderBody,
	}),
	'folders.createFolder': z.strictObject({ body: foldersCreateFolderBody }),
	'folders.getFolders': z.strictObject({
		offset: z.int().min(0).max(19900).optional(),
		limit: z.int().min(1).max(100).optional(),
		sort: z.string().optional(),
		'filter[name]': z.string().max(130).optional(),
		'filter[parent_ids]': z.string().optional(),
		'filter[workspace_ids]': z.string().max(200).optional(),
	}),
	'folders.deleteFolder': z.strictObject({ folder_id: z.int() }),
	'folders.updateFolder': z.strictObject({
		folder_id: z.int(),
		body: foldersUpdateFolderBody,
	}),
	'integrationBlueprints.createIntegrationBlueprint': z.strictObject({
		body: integrationBlueprintsCreateIntegrationBlueprintBody,
	}),
	'integrationBlueprints.getIntegrationBlueprints': z.strictObject({
		offset: z.int().min(0).max(19900).optional(),
		limit: z.int().min(1).max(100).optional(),
		sort: z.string().optional(),
		'filter[enabled]': z.enum(['true', 'false']).optional(),
	}),
	'integrationBlueprints.deleteIntegrationBlueprint': z.strictObject({
		integration_blueprint_id: z.int(),
	}),
	'integrationBlueprints.getIntegrationBlueprint': z.strictObject({
		integration_blueprint_id: z.int(),
	}),
	'integrationBlueprints.updateIntegrationBlueprint': z.strictObject({
		integration_blueprint_id: z.int(),
		body: integrationBlueprintsUpdateIntegrationBlueprintBody,
	}),
	'integrationBlueprints.createIntegrationBlueprintField': z.strictObject({
		integration_blueprint_id: z.int(),
		body: integrationBlueprintsCreateIntegrationBlueprintBodyIntegrationBlueprintField,
	}),
	'integrationBlueprints.getIntegrationBlueprintFields': z.strictObject({
		integration_blueprint_id: z.int(),
		offset: z.int().min(0).max(19900).optional(),
		limit: z.int().min(1).max(100).optional(),
		sort: z.string().optional(),
	}),
	'integrationBlueprints.updateIntegrationBlueprintFields': z.strictObject({
		integration_blueprint_id: z.int(),
		body: integrationBlueprintsUpdateIntegrationBlueprintFieldsBody,
	}),
	'integrationBlueprints.deleteIntegrationBlueprintField': z.strictObject({
		integration_blueprint_id: z.int(),
		integration_blueprint_field_id: z.int(),
	}),
	'integrationBlueprints.updateIntegrationBlueprintField': z.strictObject({
		integration_blueprint_id: z.int(),
		integration_blueprint_field_id: z.int(),
		body: integrationBlueprintsUpdateIntegrationBlueprintFieldBody,
	}),
	'logs.getLogs': z.strictObject({
		offset: z.int().min(0).max(19900).optional(),
		limit: z.int().min(1).max(100).optional(),
		'filter[created_time]': z.string().max(60).optional(),
		'filter[request_method]': z.string().min(1).max(30).optional(),
		'filter[response_code]': z.string().optional(),
		'filter[integration_key]': z.string().min(1).max(100).optional(),
		'filter[request_id]': z.string().min(1).max(64).optional(),
	}),
	'ping.checkApiAvailability': z.strictObject({}),
	'playbooks.getPlaybooks': z.strictObject({
		offset: z.int().min(0).max(19900).optional(),
		limit: z.int().min(1).max(100).optional(),
		sort: z.string().optional(),
		'filter[enabled]': z.enum(['true', 'false']).optional(),
		'filter[integration_blueprint_id]': z.string().optional(),
	}),
	'playbooks.getPlaybook': z.strictObject({ playbook_id: z.int() }),
	'tags.createTag': z.strictObject({ body: tagsCreateTagBody }),
	'tags.getTags': z.strictObject({
		offset: z.int().min(0).max(19900).optional(),
		limit: z.int().min(1).max(100).optional(),
		sort: z.string().optional(),
		'filter[name]': z.string().max(30).optional(),
	}),
	'tags.deleteTag': z.strictObject({ tag_id: z.int() }),
	'tags.getTag': z.strictObject({ tag_id: z.int() }),
	'tags.updateTag': z.strictObject({
		tag_id: z.int(),
		body: tagsCreateTagBody,
	}),
	'templateTypes.createTemplateType': z.strictObject({
		body: templateTypesCreateTemplateTypeBody,
	}),
	'templateTypes.getTemplateTypes': z.strictObject({
		extension_type: z.string().min(1).max(100).optional(),
		offset: z.int().min(0).max(19900).optional(),
		limit: z.int().min(1).max(100).optional(),
		sort: z.string().optional(),
	}),
	'templateTypes.getTemplateType': z.strictObject({
		template_type_id: z.int(),
	}),
	'templateTypes.updateTemplateTypeDataFields': z.strictObject({
		template_type_id: z.int(),
		body: templateTypesUpdateTemplateTypeDataFieldsBody,
	}),
	'templateTypes.deleteTemplateTypeDataField': z.strictObject({
		template_type_id: z.int(),
		data_field_id: z.int(),
	}),
	'templates.getTemplates': z.strictObject({
		offset: z.int().min(0).max(19900).optional(),
		limit: z.int().min(1).max(100).optional(),
		extension_type: z.string().min(1).max(100).optional(),
		template_type_id: z.int().optional(),
		'filter[workspace_ids]': z.string().max(100).optional(),
		'filter[active]': z.enum(['true', 'false', '']).optional(),
		'filter[playbook_ids]': z.string().max(100).optional(),
		'filter[blueprint_ids]': z.string().max(100).optional(),
		sort: z.string().optional(),
	}),
	'templates.getTemplate': z.strictObject({ template_id: z.int() }),
	'templates.getTemplateFile': z.strictObject({
		template_id: z.int(),
		file_id: z.int(),
		download: z.boolean().optional(),
	}),
	'users.getUsersInAccount': z.strictObject({
		offset: z.int().min(0).max(19900).optional(),
		limit: z.int().min(1).max(100).optional(),
		'filter[active]': z.enum(['true', 'false']).optional(),
		'filter[email]': z.string().email().optional(),
		'filter[id]': z.string().optional(),
		'filter[name]': z.string().min(1).max(100).optional(),
		sort: z.string().optional(),
	}),
	'webhooks.createWebhook': z.strictObject({ body: webhooksCreateWebhookBody }),
	'webhooks.getWebhooks': z.strictObject({}),
	'webhooks.deleteWebhook': z.strictObject({ webhook_id: z.int() }),
	'webhooks.getWebhook': z.strictObject({ webhook_id: z.int() }),
	'webhooks.updateWebhook': z.strictObject({
		webhook_id: z.int(),
		body: webhooksUpdateWebhookBody,
	}),
	'workspaces.getWorkspaces': z.strictObject({
		offset: z.int().min(0).max(19900).optional(),
		limit: z.int().min(1).max(100).optional(),
		sort: z.string().optional(),
		'filter[name]': z.string().max(50).optional(),
		'filter[id]': z.string().optional(),
		'filter[workspace_admin]': z.enum(['true', 'false']).optional(),
	}),
	'workspaces.getWorkspace': z.strictObject({ workspace_id: z.int() }),
};
export const oneflowEndpointOutputSchemas = {
	'accounts.getIntegrationExtensions': accountsGetIntegrationExtensionsResult,
	'accounts.getAccountRelatedInformation':
		accountsGetAccountRelatedInformationResult,
	'contacts.createContact': contactsCreateContactResult,
	'contacts.getContactsInWorkspace': contactsGetContactsInWorkspaceResult,
	'contacts.deleteContact': z.object({ status: z.literal(200) }),
	'contacts.getContact': contactsCreateContactResult,
	'contacts.updateContact': contactsCreateContactResult,
	'contracts.getContracts': contractsGetContractsResult,
	'contracts.createContract': contractsCreateContractResult,
	'contracts.importContract': contractsCreateContractResult,
	'contracts.deleteContract': z.object({ status: z.literal(200) }),
	'contracts.getContract': contractsCreateContractResult,
	'contracts.updateContract': contractsCreateContractResult,
	'contracts.aiExtractInImportedContract': z.object({ status: z.literal(200) }),
	'contracts.createComment': contractsCreateCommentResult,
	'contracts.listContractComments': contractsListContractCommentsResult,
	'contracts.getContractComment': contractsCreateCommentResult,
	'contracts.copyContract': contractsCreateContractResult,
	'contracts.createTemplateFromContract':
		contractsCreateTemplateFromContractResult,
	'contracts.getContractDataFields': contractsGetContractDataFieldsResult,
	'contracts.updateContractDataFieldValues':
		contractsGetContractDataFieldsResult,
	'contracts.getContractDataField': contractsCreateContractResultDataFieldsItem,
	'contracts.updateContractDataFieldValue':
		contractsCreateContractResultDataFieldsItem,
	'contracts.declineContract': contractsDeclineContractResult,
	'contracts.startDraftApprovalWorkflowOfContract':
		contractsStartDraftApprovalWorkflowOfContractResult,
	'contracts.getContractEvent': contractsGetContractEventResult,
	'contracts.getContractFiles': contractsGetContractFilesResult,
	'contracts.getContractFile': contractsGetContractFilesResultDataItem,
	'contracts.getContractImageGroupsWithImages':
		contractsGetContractImageGroupsWithImagesResult,
	'contracts.getContractImageGroup':
		contractsCreateContractResultImageFileGroupsItem,
	'contracts.updateImageGroup':
		contractsCreateContractResultImageFileGroupsItem,
	'contracts.createLink': z.union([
		contractsCreateContractResultLinksItemOption1,
		contractsCreateContractResultLinksItemOption2,
	]),
	'contracts.deleteContractLinkByLinkId': z.object({ status: z.literal(200) }),
	'contracts.markContractAsSigned': contractsMarkContractAsSignedResult,
	'contracts.moveContract': contractsCreateContractResult,
	'contracts.createAccessLink': contractsCreateAccessLinkResult,
	'contracts.createParty': z.union([
		contractsGetContractsResultDataItemPartiesItemOption2,
		contractsGetContractsResultDataItemPartiesItemOption1,
	]),
	'contracts.getParties': contractsGetPartiesResult,
	'contracts.deleteParty': z.object({ status: z.literal(200) }),
	'contracts.getParty': z.union([
		contractsGetContractsResultDataItemPartiesItemOption2,
		contractsGetContractsResultDataItemPartiesItemOption1,
	]),
	'contracts.updateParty': z.union([
		contractsGetContractsResultDataItemPartiesItemOption2,
		contractsGetContractsResultDataItemPartiesItemOption1,
	]),
	'contracts.createParticipant':
		contractsGetContractsResultDataItemPartiesItemOption1Participant,
	'contracts.deleteParticipant': z.object({ status: z.literal(200) }),
	'contracts.getParticipant':
		contractsGetContractsResultDataItemPartiesItemOption1Participant,
	'contracts.updateParticipant':
		contractsGetContractsResultDataItemPartiesItemOption1Participant,
	'contracts.getProductGroupsInContract':
		contractsGetProductGroupsInContractResult,
	'contracts.updateListOfProductGroups':
		contractsGetProductGroupsInContractResult,
	'contracts.getProductGroup': contractsCreateContractResultProductGroupsItem,
	'contracts.updateProductGroup':
		contractsCreateContractResultProductGroupsItem,
	'contracts.addProductToProductGroup':
		contractsCreateContractResultProductGroupsItemProductsItem,
	'contracts.deleteProductInProductGroup': z.object({ status: z.literal(200) }),
	'contracts.getProductInProductGroup':
		contractsCreateContractResultProductGroupsItemProductsItem,
	'contracts.updateProductInProductGroup':
		contractsCreateContractResultProductGroupsItemProductsItem,
	'contracts.getProductsInContract': contractsGetProductsInContractResult,
	'contracts.getProduct':
		contractsCreateContractResultProductGroupsItemProductsItem,
	'contracts.updateProduct':
		contractsCreateContractResultProductGroupsItemProductsItem,
	'contracts.publishContract': contractsCreateContractResult,
	'contracts.createReminder': z.object({ status: z.literal(200) }),
	'contracts.getReminders': contractsGetRemindersResult,
	'contracts.deleteReminder': z.object({ status: z.literal(200) }),
	'contracts.getReminder': contractsGetRemindersResultDataItem,
	'contracts.updateReminder': contractsGetRemindersResultDataItem,
	'folders.createFolder': foldersCreateFolderResult,
	'folders.getFolders': foldersGetFoldersResult,
	'folders.deleteFolder': z.object({ status: z.literal(200) }),
	'folders.updateFolder': foldersCreateFolderResult,
	'integrationBlueprints.createIntegrationBlueprint':
		integrationBlueprintsCreateIntegrationBlueprintResult,
	'integrationBlueprints.getIntegrationBlueprints':
		integrationBlueprintsGetIntegrationBlueprintsResult,
	'integrationBlueprints.deleteIntegrationBlueprint': z.object({
		status: z.literal(200),
	}),
	'integrationBlueprints.getIntegrationBlueprint':
		integrationBlueprintsCreateIntegrationBlueprintResult,
	'integrationBlueprints.updateIntegrationBlueprint':
		integrationBlueprintsCreateIntegrationBlueprintResult,
	'integrationBlueprints.createIntegrationBlueprintField':
		integrationBlueprintsCreateIntegrationBlueprintResultIntegrationBlueprintFie,
	'integrationBlueprints.getIntegrationBlueprintFields':
		integrationBlueprintsGetIntegrationBlueprintFieldsResult,
	'integrationBlueprints.updateIntegrationBlueprintFields':
		integrationBlueprintsGetIntegrationBlueprintFieldsResult,
	'integrationBlueprints.deleteIntegrationBlueprintField': z.object({
		status: z.literal(200),
	}),
	'integrationBlueprints.updateIntegrationBlueprintField':
		integrationBlueprintsCreateIntegrationBlueprintResultIntegrationBlueprintFie,
	'logs.getLogs': logsGetLogsResult,
	'ping.checkApiAvailability': z.object({ status: z.literal(200) }),
	'playbooks.getPlaybooks': playbooksGetPlaybooksResult,
	'playbooks.getPlaybook': playbooksGetPlaybookResult,
	'tags.createTag': tagsCreateTagResult,
	'tags.getTags': tagsGetTagsResult,
	'tags.deleteTag': z.object({ status: z.literal(200) }),
	'tags.getTag': tagsCreateTagResult,
	'tags.updateTag': tagsCreateTagResult,
	'templateTypes.createTemplateType': templateTypesCreateTemplateTypeResult,
	'templateTypes.getTemplateTypes': templateTypesGetTemplateTypesResult,
	'templateTypes.getTemplateType': templateTypesCreateTemplateTypeResult,
	'templateTypes.updateTemplateTypeDataFields':
		templateTypesUpdateTemplateTypeDataFieldsResult,
	'templateTypes.deleteTemplateTypeDataField': z.object({
		status: z.literal(200),
	}),
	'templates.getTemplates': templatesGetTemplatesResult,
	'templates.getTemplate': contractsCreateTemplateFromContractResult,
	'templates.getTemplateFile': contractsGetContractFilesResultDataItem,
	'users.getUsersInAccount': usersGetUsersInAccountResult,
	'webhooks.createWebhook': webhooksCreateWebhookResult,
	'webhooks.getWebhooks': webhooksGetWebhooksResult,
	'webhooks.deleteWebhook': z.object({ status: z.literal(200) }),
	'webhooks.getWebhook': webhooksCreateWebhookResult,
	'webhooks.updateWebhook': webhooksCreateWebhookResult,
	'workspaces.getWorkspaces': workspacesGetWorkspacesResult,
	'workspaces.getWorkspace': workspacesGetWorkspacesResultDataItem,
};
