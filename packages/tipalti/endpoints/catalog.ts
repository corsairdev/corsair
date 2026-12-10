// Generated with endpoints/operation-types.ts from Tipalti's OpenAPI spec:
// one entry per operation in tipalti-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { tipaltiSchemaEntry } from './openapi-schema';
import { createTipaltiOperation as op } from './operations';

export const tipaltiEndpointsNested = {
	customFields: {
		createValueOption: op('customFields.createValueOption'),
		get: op('customFields.get'),
		getValueOption: op('customFields.getValueOption'),
		list: op('customFields.list'),
		listValueOptions: op('customFields.listValueOptions'),
		updateValueOption: op('customFields.updateValueOption'),
	},
	glAccounts: {
		get: op('glAccounts.get'),
		list: op('glAccounts.list'),
	},
	invoiceBatches: {
		create: op('invoiceBatches.create'),
		get: op('invoiceBatches.get'),
	},
	invoices: {
		get: op('invoices.get'),
		getLine: op('invoices.getLine'),
		list: op('invoices.list'),
		listLines: op('invoices.listLines'),
	},
	payees: {
		create: op('payees.create'),
		createInvitation: op('payees.createInvitation'),
		get: op('payees.get'),
		getInvitation: op('payees.getInvitation'),
		list: op('payees.list'),
		update: op('payees.update'),
		updatePaymentMethod: op('payees.updatePaymentMethod'),
	},
	payerEntities: {
		get: op('payerEntities.get'),
		list: op('payerEntities.list'),
	},
	paymentBatches: {
		create: op('paymentBatches.create'),
		get: op('paymentBatches.get'),
		listInstructions: op('paymentBatches.listInstructions'),
	},
	paymentTerms: {
		create: op('paymentTerms.create'),
		get: op('paymentTerms.get'),
		list: op('paymentTerms.list'),
		update: op('paymentTerms.update'),
	},
	payments: {
		get: op('payments.get'),
		list: op('payments.list'),
	},
	taxCodes: {
		create: op('taxCodes.create'),
		get: op('taxCodes.get'),
		list: op('taxCodes.list'),
		update: op('taxCodes.update'),
	},
} as const;

export const tipaltiEndpointSchemas = {
	'customFields.createValueOption': tipaltiSchemaEntry(
		'customFields.createValueOption',
	),
	'customFields.get': tipaltiSchemaEntry('customFields.get'),
	'customFields.getValueOption': tipaltiSchemaEntry(
		'customFields.getValueOption',
	),
	'customFields.list': tipaltiSchemaEntry('customFields.list'),
	'customFields.listValueOptions': tipaltiSchemaEntry(
		'customFields.listValueOptions',
	),
	'customFields.updateValueOption': tipaltiSchemaEntry(
		'customFields.updateValueOption',
	),
	'glAccounts.get': tipaltiSchemaEntry('glAccounts.get'),
	'glAccounts.list': tipaltiSchemaEntry('glAccounts.list'),
	'invoiceBatches.create': tipaltiSchemaEntry('invoiceBatches.create'),
	'invoiceBatches.get': tipaltiSchemaEntry('invoiceBatches.get'),
	'invoices.get': tipaltiSchemaEntry('invoices.get'),
	'invoices.getLine': tipaltiSchemaEntry('invoices.getLine'),
	'invoices.list': tipaltiSchemaEntry('invoices.list'),
	'invoices.listLines': tipaltiSchemaEntry('invoices.listLines'),
	'payees.create': tipaltiSchemaEntry('payees.create'),
	'payees.createInvitation': tipaltiSchemaEntry('payees.createInvitation'),
	'payees.get': tipaltiSchemaEntry('payees.get'),
	'payees.getInvitation': tipaltiSchemaEntry('payees.getInvitation'),
	'payees.list': tipaltiSchemaEntry('payees.list'),
	'payees.update': tipaltiSchemaEntry('payees.update'),
	'payees.updatePaymentMethod': tipaltiSchemaEntry(
		'payees.updatePaymentMethod',
	),
	'payerEntities.get': tipaltiSchemaEntry('payerEntities.get'),
	'payerEntities.list': tipaltiSchemaEntry('payerEntities.list'),
	'paymentBatches.create': tipaltiSchemaEntry('paymentBatches.create'),
	'paymentBatches.get': tipaltiSchemaEntry('paymentBatches.get'),
	'paymentBatches.listInstructions': tipaltiSchemaEntry(
		'paymentBatches.listInstructions',
	),
	'paymentTerms.create': tipaltiSchemaEntry('paymentTerms.create'),
	'paymentTerms.get': tipaltiSchemaEntry('paymentTerms.get'),
	'paymentTerms.list': tipaltiSchemaEntry('paymentTerms.list'),
	'paymentTerms.update': tipaltiSchemaEntry('paymentTerms.update'),
	'payments.get': tipaltiSchemaEntry('payments.get'),
	'payments.list': tipaltiSchemaEntry('payments.list'),
	'taxCodes.create': tipaltiSchemaEntry('taxCodes.create'),
	'taxCodes.get': tipaltiSchemaEntry('taxCodes.get'),
	'taxCodes.list': tipaltiSchemaEntry('taxCodes.list'),
	'taxCodes.update': tipaltiSchemaEntry('taxCodes.update'),
} satisfies RequiredPluginEndpointSchemas<typeof tipaltiEndpointsNested>;

export const tipaltiEndpointMeta = {
	'customFields.createValueOption': {
		riskLevel: 'write',
		description:
			'The create custom field value option action creates a new value option for a custom field using the provided request body data, and returns the newly created value option object. Required scope: tipalti.api.custom-field.write.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description:
			'The get custom field by ID action retrieves information about a specific custom field by using its given ID. Required scope: tipalti.api.custom-field.read.',
	},
	'customFields.getValueOption': {
		riskLevel: 'read',
		description:
			'The get custom field value option by ID action retrieves information about a specific custom field value option by using its given ID. Required scope: tipalti.api.custom-field.read.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'The get list of custom fields action retrieves a list of custom fields according to specific search/ filtering criteria. If a filter is not specified, the API response will include all custom fields. Required scope: tipalti.api.custom-field.read.',
	},
	'customFields.listValueOptions': {
		riskLevel: 'read',
		description:
			'The get list of custom field value options action retrieves a list of custom field value options according to specific search/ filtering criteria. If a filter is not specified, the API response will include all custom field value options for the given custom field. Required scope: tipalti.api.custom-field.read.',
	},
	'customFields.updateValueOption': {
		riskLevel: 'write',
		description:
			'The update custom field value option action updates an existing value option for a custom field using the provided request body data, and returns the updated value option object. Required scope: tipalti.api.custom-field.write.',
	},
	'glAccounts.get': {
		riskLevel: 'read',
		description:
			'Retrieves information about a specific GL account by using its given ID. Required scope: tipalti.api.gl-account.read.',
	},
	'glAccounts.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of GL accounts according to specific search/filtering criteria. If a filter is not specified, the API response will include all GL accounts. Required scope: tipalti.api.gl-account.read.',
	},
	'invoiceBatches.create': {
		riskLevel: 'destructive',
		description:
			'Initiates an asynchronous process for creating a batch of invoices. Important: Batches containing over 200 invoices or individual invoices exceeding 100 lines will return errors. Required scope: tipalti.api.invoice-batch.write. The invoices become payables that Tipalti payment runs pay once they are approved. Track the batch with invoiceBatches.get.',
	},
	'invoiceBatches.get': {
		riskLevel: 'read',
		description:
			'Returns the processing status of the entire batch and the processing statuses of each invoice within the batch. Required scope: tipalti.api.invoice-batch.read.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description:
			'Retrieves information about a specific invoice by using its given ID. Required scope: tipalti.api.invoice.read.',
	},
	'invoices.getLine': {
		riskLevel: 'read',
		description:
			'Retrieves information about a specific invoice line by using its given invoice line ID. Required scope: tipalti.api.invoice.read.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of invoices according to pre-defined search/filtering criteria. If a filter is not specified, the API response will include all invoices. Required scope: tipalti.api.invoice.read.',
	},
	'invoices.listLines': {
		riskLevel: 'read',
		description:
			"Retrieves a list of invoice lines by using the invoice's given ID. Required scope: tipalti.api.invoice.read.",
	},
	'payees.create': {
		riskLevel: 'destructive',
		description:
			'The Create Payee action creates a new payee using the provided request body data, and returns the newly created payee information. Required scope: tipalti.api.payee.write. Bank account, routing, IBAN and VAT numbers in the answer are masked to their last 4 characters, and a date of birth is masked whole; a masked value sent back in a write is refused.',
	},
	'payees.createInvitation': {
		riskLevel: 'destructive',
		description:
			"The Create Supplier Hub invitation by payee ID creates a payee invitation to Supplier Hub using the provided payee ID. The API returns any info related to the payee's newly created Supplier Hub invitation. Required scope: tipalti.api.payee.write.",
	},
	'payees.get': {
		riskLevel: 'read',
		description:
			'The Get Payee by ID action retrieves information about a specific payee by using its given ID. Required scope: tipalti.api.payee.read. Bank account, routing, IBAN and VAT numbers in the answer are masked to their last 4 characters, and a date of birth is masked whole; a masked value sent back in a write is refused.',
	},
	'payees.getInvitation': {
		riskLevel: 'read',
		description:
			"The Get invitation to the Supplier Hub by payee ID retrieves a specific payee's invitation to the Supplier Hub. Required scope: tipalti.api.payee.read.",
	},
	'payees.list': {
		riskLevel: 'read',
		description:
			'The Get List of Payees action retrieves a list of payees according to specific search/ filtering criteria. If a filter is not specified, the API response will include all payees. Required scope: tipalti.api.payee.read. Bank account, routing, IBAN and VAT numbers in the answer are masked to their last 4 characters, and a date of birth is masked whole; a masked value sent back in a write is refused.',
	},
	'payees.update': {
		riskLevel: 'destructive',
		description:
			"Updates a specific payee based on the data provided in the request body, and returns the updated payee information. Note: If a parameter is omitted, the value will not be changed. If a parameter is null or empty, the value will be deleted. The following parameters can't be null or empty: entityType, status, contactInformation and customFieldValues. Required scope: tipalti.api.payee.write. `status` BLOCKED or SUSPENDED stops payments to the payee, ACTIVE allows them again, and `isAccountClosed: true` closes the account for good and can't be undone (Tipalti: closed accounts are uneditable), so the call needs approval. Bank account, routing, IBAN and VAT numbers in the answer are masked to their last 4 characters, and a date of birth is masked whole; a masked value sent back in a write is refused.",
	},
	'payees.updatePaymentMethod': {
		riskLevel: 'destructive',
		description:
			"Updates a specific payee's payment method based on the data provided in the request body, and returns the updated payee's payment method information. Required scope: tipalti.api.payee.write. Future payments to this payee go to the new account: a wrong or attacker's account receives them, so the call needs approval. Bank account, routing, IBAN and VAT numbers in the answer are masked to their last 4 characters, and a date of birth is masked whole; a masked value sent back in a write is refused.",
	},
	'payerEntities.get': {
		riskLevel: 'read',
		description:
			"The Get payer entity action retrieves a specific payer entity's information by using its given ID. Required scope: tipalti.api.payer-entity.read.",
	},
	'payerEntities.list': {
		riskLevel: 'read',
		description:
			'The Get list of payer entities action retrieves a list of payer entities according to specific search/filtering criteria. If a filter is not specified, the API response will include all payer entities. Required scope: tipalti.api.payer-entity.read.',
	},
	'paymentBatches.create': {
		riskLevel: 'destructive',
		description:
			"The Create payment batch action joins together a list of payments into a single request. Important: A payment batch with more than 5,000 instructions will return an error. Required scope: tipalti.api.payment-batch.write. Payments go out once the batch is approved in Tipalti (at once when the account auto-approves), to each payee's payment method on file. `isThresholdIgnored` overrides the payee's payment threshold and `isTaxValidationIgnored` overrides Tipalti's TIN check, so a payment goes out that those checks would hold. On a timeout, send the batch again with the same `refCode`s: Tipalti refuses a reused refCode (PYMTB-010008), so a retry can't pay twice. Track the batch with paymentBatches.get and paymentBatches.listInstructions. Each payment carries Tipalti's per-payment fees (and FX fees for a currency change), charged to the payer's account.",
	},
	'paymentBatches.get': {
		riskLevel: 'read',
		description:
			"The Get payment batch upload summary by ID action retrieves the payment batch's creation status by using its tracking batch ID. Upon successful batch creation, verify the status of each individual payment instruction within the batch via the 'Get payment instructions by ID' endpoint. Required scope: tipalti.api.payment-batch.read.",
	},
	'paymentBatches.listInstructions': {
		riskLevel: 'read',
		description:
			'The Get payment batch instructions by ID action retrieves information about all of the individual payment instructions in the batch, by using its tracking batch ID. Required scope: tipalti.api.payment-batch.read.',
	},
	'paymentTerms.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new payment term. Required scope: tipalti.api.payment-term.write. `isDefault: true` makes it the term new invoices and payees get, so the call needs approval.',
	},
	'paymentTerms.get': {
		riskLevel: 'read',
		description:
			'Retrieves information about a specific payment term identified by its ID. Required scope: tipalti.api.payment-term.read.',
	},
	'paymentTerms.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of payment terms based on your search or filter selection. If no filter is applied, all payment terms are returned. Required scope: tipalti.api.payment-term.read.',
	},
	'paymentTerms.update': {
		riskLevel: 'destructive',
		description:
			'Partially updates an existing payment term with your requested changes, returning the updated details. Required scope: tipalti.api.payment-term.write. `days` moves the due date of every invoice on the term and `isDefault` changes the default term, so the call needs approval.',
	},
	'payments.get': {
		riskLevel: 'read',
		description:
			"The Get payment by ID action retrieves a specific payment's information by using its given ID. Required scope: tipalti.api.payment.read.",
	},
	'payments.list': {
		riskLevel: 'read',
		description:
			'The Get list of payments action retrieves a list of payments according to pre-defined search/filtering criteria. If a filter is not specified, the API response will include all payments. Required scope: tipalti.api.payment.read.',
	},
	'taxCodes.create': {
		riskLevel: 'write',
		description:
			'Creates a new tax code and returns the tax code details. Required scope: tipalti.api.tax-code.write.',
	},
	'taxCodes.get': {
		riskLevel: 'read',
		description:
			'Retrieves information about a specific tax code by using its given ID. Required scope: tipalti.api.tax-code.read.',
	},
	'taxCodes.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of tax codes according to a specific search/filtering criteria. If a filter is not specified, the API response will include all tax codes. Required scope: tipalti.api.tax-code.read.',
	},
	'taxCodes.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing tax code and returns the updated details. Required scope: tipalti.api.tax-code.write. `rate` and `isActive` change the tax on invoices that use the code, so the call needs approval.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof tipaltiEndpointsNested>;
