// Generated with endpoints/operation-types.ts from Wise's OpenAPI spec:
// one entry per operation in wise-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { wiseSchemaEntry } from './openapi-schema';
import { createWiseOperation as op } from './operations';

export const wiseEndpointsNested = {
	activities: {
		list: op('activities.list'),
	},
	addresses: {
		get: op('addresses.get'),
		getRequirements: op('addresses.getRequirements'),
		list: op('addresses.list'),
		upsert: op('addresses.upsert'),
		validateRequirements: op('addresses.validateRequirements'),
	},
	balances: {
		addExcessMoneyAccount: op('balances.addExcessMoneyAccount'),
		closeHoldLimitBreach: op('balances.closeHoldLimitBreach'),
		create: op('balances.create'),
		delete: op('balances.delete'),
		get: op('balances.get'),
		getDepositLimits: op('balances.getDepositLimits'),
		getStatement: op('balances.getStatement'),
		getTotalFunds: op('balances.getTotalFunds'),
		list: op('balances.list'),
		listHoldLimitBreaches: op('balances.listHoldLimitBreaches'),
		move: op('balances.move'),
	},
	bankAccountDetails: {
		createOrder: op('bankAccountDetails.createOrder'),
		listOrders: op('bankAccountDetails.listOrders'),
	},
	batchGroups: {
		create: op('batchGroups.create'),
		createTransfer: op('batchGroups.createTransfer'),
		fund: op('batchGroups.fund'),
		get: op('batchGroups.get'),
		getPaymentInitiation: op('batchGroups.getPaymentInitiation'),
		update: op('batchGroups.update'),
	},
	currencies: {
		list: op('currencies.list'),
	},
	profiles: {
		createPersonal: op('profiles.createPersonal'),
		get: op('profiles.get'),
		list: op('profiles.list'),
		updateBusiness: op('profiles.updateBusiness'),
		updatePersonal: op('profiles.updatePersonal'),
	},
	quotes: {
		compare: op('quotes.compare'),
		create: op('quotes.create'),
		createForProfile: op('quotes.createForProfile'),
	},
	rates: {
		list: op('rates.list'),
	},
	transfers: {
		cancel: op('transfers.cancel'),
		create: op('transfers.create'),
		fund: op('transfers.fund'),
		get: op('transfers.get'),
		getNoObjectionCertificate: op('transfers.getNoObjectionCertificate'),
		getPayoutInfo: op('transfers.getPayoutInfo'),
		getReceipt: op('transfers.getReceipt'),
		getUsReceipt: op('transfers.getUsReceipt'),
		list: op('transfers.list'),
		listPayments: op('transfers.listPayments'),
		validateRequirements: op('transfers.validateRequirements'),
	},
	users: {
		get: op('users.get'),
		getCurrent: op('users.getCurrent'),
	},
} as const;

export const wiseEndpointSchemas = {
	'activities.list': wiseSchemaEntry('activities.list'),
	'addresses.get': wiseSchemaEntry('addresses.get'),
	'addresses.getRequirements': wiseSchemaEntry('addresses.getRequirements'),
	'addresses.list': wiseSchemaEntry('addresses.list'),
	'addresses.upsert': wiseSchemaEntry('addresses.upsert'),
	'addresses.validateRequirements': wiseSchemaEntry(
		'addresses.validateRequirements',
	),
	'balances.addExcessMoneyAccount': wiseSchemaEntry(
		'balances.addExcessMoneyAccount',
	),
	'balances.closeHoldLimitBreach': wiseSchemaEntry(
		'balances.closeHoldLimitBreach',
	),
	'balances.create': wiseSchemaEntry('balances.create'),
	'balances.delete': wiseSchemaEntry('balances.delete'),
	'balances.get': wiseSchemaEntry('balances.get'),
	'balances.getDepositLimits': wiseSchemaEntry('balances.getDepositLimits'),
	'balances.getStatement': wiseSchemaEntry('balances.getStatement'),
	'balances.getTotalFunds': wiseSchemaEntry('balances.getTotalFunds'),
	'balances.list': wiseSchemaEntry('balances.list'),
	'balances.listHoldLimitBreaches': wiseSchemaEntry(
		'balances.listHoldLimitBreaches',
	),
	'balances.move': wiseSchemaEntry('balances.move'),
	'bankAccountDetails.createOrder': wiseSchemaEntry(
		'bankAccountDetails.createOrder',
	),
	'bankAccountDetails.listOrders': wiseSchemaEntry(
		'bankAccountDetails.listOrders',
	),
	'batchGroups.create': wiseSchemaEntry('batchGroups.create'),
	'batchGroups.createTransfer': wiseSchemaEntry('batchGroups.createTransfer'),
	'batchGroups.fund': wiseSchemaEntry('batchGroups.fund'),
	'batchGroups.get': wiseSchemaEntry('batchGroups.get'),
	'batchGroups.getPaymentInitiation': wiseSchemaEntry(
		'batchGroups.getPaymentInitiation',
	),
	'batchGroups.update': wiseSchemaEntry('batchGroups.update'),
	'currencies.list': wiseSchemaEntry('currencies.list'),
	'profiles.createPersonal': wiseSchemaEntry('profiles.createPersonal'),
	'profiles.get': wiseSchemaEntry('profiles.get'),
	'profiles.list': wiseSchemaEntry('profiles.list'),
	'profiles.updateBusiness': wiseSchemaEntry('profiles.updateBusiness'),
	'profiles.updatePersonal': wiseSchemaEntry('profiles.updatePersonal'),
	'quotes.compare': wiseSchemaEntry('quotes.compare'),
	'quotes.create': wiseSchemaEntry('quotes.create'),
	'quotes.createForProfile': wiseSchemaEntry('quotes.createForProfile'),
	'rates.list': wiseSchemaEntry('rates.list'),
	'transfers.cancel': wiseSchemaEntry('transfers.cancel'),
	'transfers.create': wiseSchemaEntry('transfers.create'),
	'transfers.fund': wiseSchemaEntry('transfers.fund'),
	'transfers.get': wiseSchemaEntry('transfers.get'),
	'transfers.getNoObjectionCertificate': wiseSchemaEntry(
		'transfers.getNoObjectionCertificate',
	),
	'transfers.getPayoutInfo': wiseSchemaEntry('transfers.getPayoutInfo'),
	'transfers.getReceipt': wiseSchemaEntry('transfers.getReceipt'),
	'transfers.getUsReceipt': wiseSchemaEntry('transfers.getUsReceipt'),
	'transfers.list': wiseSchemaEntry('transfers.list'),
	'transfers.listPayments': wiseSchemaEntry('transfers.listPayments'),
	'transfers.validateRequirements': wiseSchemaEntry(
		'transfers.validateRequirements',
	),
	'users.get': wiseSchemaEntry('users.get'),
	'users.getCurrent': wiseSchemaEntry('users.getCurrent'),
} satisfies RequiredPluginEndpointSchemas<typeof wiseEndpointsNested>;

export const wiseEndpointMeta = {
	'activities.list': {
		riskLevel: 'read',
		description:
			'List Activities for a Profile. Wise GET /profiles/{profileId}/activities.',
	},
	'addresses.get': {
		riskLevel: 'read',
		description: 'Retrieve an Address by ID. Wise GET /addresses/{addressId}.',
	},
	'addresses.getRequirements': {
		riskLevel: 'read',
		description: 'Get Address Requirements. Wise GET /address-requirements.',
	},
	'addresses.list': {
		riskLevel: 'read',
		description: 'List Addresses for a Profile. Wise GET /addresses.',
	},
	'addresses.upsert': {
		riskLevel: 'write',
		description: 'Create or Update an Address. Wise POST /addresses.',
	},
	'addresses.validateRequirements': {
		riskLevel: 'read',
		description:
			'Get Address Requirements (with context). Wise POST /address-requirements.',
	},
	'balances.addExcessMoneyAccount': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Add an Excess Money Account. Wise POST /profiles/{profileId}/excess-money-account.',
	},
	'balances.closeHoldLimitBreach': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Close a hold limit breach. Wise POST /profiles/{profileId}/balances/hold-limit-breach/{holdLimitBreachId}.',
	},
	'balances.create': {
		riskLevel: 'write',
		description:
			'Create a Balance Account. Wise POST /profiles/{profileId}/balances.',
	},
	'balances.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a Balance Account. Wise DELETE /profiles/{profileId}/balances/{balanceId}.',
	},
	'balances.get': {
		riskLevel: 'read',
		description:
			'Retrieve a Balance by ID. Wise GET /profiles/{profileId}/balances/{balanceId}.',
	},
	'balances.getDepositLimits': {
		riskLevel: 'read',
		description:
			'Retrieve Deposit Limits. Wise GET /profiles/{profileId}/balance-capacity.',
	},
	'balances.getStatement': {
		riskLevel: 'read',
		description:
			'Get Balance Statement. Wise GET /profiles/{profileId}/balance-statements/{balanceId}/statement.json.',
	},
	'balances.getTotalFunds': {
		riskLevel: 'read',
		description:
			'Get Total Funds. Wise GET /profiles/{profileId}/total-funds/{currency}.',
	},
	'balances.list': {
		riskLevel: 'read',
		description:
			'List Balances for a Profile. Wise GET /profiles/{profileId}/balances.',
	},
	'balances.listHoldLimitBreaches': {
		riskLevel: 'read',
		description:
			'List hold limit breaches. Wise GET /profiles/{profileId}/balances/hold-limit-breach.',
	},
	'balances.move': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Convert or Move Money Between Balances. Wise POST /profiles/{profileId}/balance-movements.',
	},
	'bankAccountDetails.createOrder': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create bank account details order. Wise POST /profiles/{profileId}/account-details-orders.',
	},
	'bankAccountDetails.listOrders': {
		riskLevel: 'read',
		description:
			'List bank account detail orders. Wise GET /profiles/{profileId}/account-details-orders.',
	},
	'batchGroups.create': {
		riskLevel: 'write',
		description:
			'Create a batch group. Wise POST /profiles/{profileId}/batch-groups.',
	},
	'batchGroups.createTransfer': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a batch group transfer. Wise POST /profiles/{profileId}/batch-groups/{batchGroupId}/transfers.',
	},
	'batchGroups.fund': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Fund a batch group via balance. Wise POST /profiles/{profileId}/batch-payments/{batchGroupId}/payments.',
	},
	'batchGroups.get': {
		riskLevel: 'read',
		description:
			'Retrieve a batch group. Wise GET /profiles/{profileId}/batch-groups/{batchGroupId}.',
	},
	'batchGroups.getPaymentInitiation': {
		riskLevel: 'read',
		description:
			'Retrieve a payment initiation. Wise GET /profiles/{profileId}/batch-groups/{batchGroupId}/payment-initiations/{paymentInitiationId}.',
	},
	'batchGroups.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update batch group status. Wise PATCH /profiles/{profileId}/batch-groups/{batchGroupId}.',
	},
	'currencies.list': {
		riskLevel: 'read',
		description:
			'Get all currencies allowed for transfers. Wise GET /currencies.',
	},
	'profiles.createPersonal': {
		riskLevel: 'write',
		description:
			'Create a personal profile. Wise POST /profiles/personal-profile.',
	},
	'profiles.get': {
		riskLevel: 'read',
		description: 'Retrieve a profile by ID. Wise GET /profiles/{profileId}.',
	},
	'profiles.list': {
		riskLevel: 'read',
		description: 'List profiles for a user account. Wise GET /profiles.',
	},
	'profiles.updateBusiness': {
		riskLevel: 'write',
		description:
			'Update a business profile. Wise PUT /profiles/{profileId}/business-profile.',
	},
	'profiles.updatePersonal': {
		riskLevel: 'write',
		description:
			'Update a personal profile. Wise PUT /profiles/{profileId}/personal-profile.',
	},
	'quotes.compare': {
		riskLevel: 'read',
		description: 'Request a comparison quote. Wise GET /comparisons.',
	},
	'quotes.create': {
		riskLevel: 'read',
		description: 'Create a quote (unauthenticated). Wise POST /quotes.',
	},
	'quotes.createForProfile': {
		riskLevel: 'write',
		description:
			'Create a profile quote for a transfer. Wise POST /profiles/{profileId}/quotes.',
	},
	'rates.list': {
		riskLevel: 'read',
		description: 'Retrieve current rates. Wise GET /rates.',
	},
	'transfers.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a transfer. Wise PUT /transfers/{transferId}/cancel.',
	},
	'transfers.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a transfer. Wise POST /transfers.',
	},
	'transfers.fund': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Fund a Transfer. Wise POST /profiles/{profileId}/transfers/{transferId}/payments.',
	},
	'transfers.get': {
		riskLevel: 'read',
		description: 'Get a transfer by ID. Wise GET /transfers/{transferId}.',
	},
	'transfers.getNoObjectionCertificate': {
		riskLevel: 'read',
		description:
			'Get a non objection certificate (INR). Wise GET /transfers/{transferId}/documents/noc.',
	},
	'transfers.getPayoutInfo': {
		riskLevel: 'read',
		description:
			'Get payout information. Wise GET /transfers/{transferId}/invoices/bankingpartner.',
	},
	'transfers.getReceipt': {
		riskLevel: 'read',
		description:
			'Get a transfer receipt. Wise GET /transfers/{transferId}/receipt.pdf.',
	},
	'transfers.getUsReceipt': {
		riskLevel: 'read',
		description:
			'Get a US combined disclosure receipt. Wise GET /transfers/{transferId}/us-combined-receipt.pdf.',
	},
	'transfers.list': {
		riskLevel: 'read',
		description: 'List transfers. Wise GET /transfers.',
	},
	'transfers.listPayments': {
		riskLevel: 'read',
		description:
			'List completed payments. Wise GET /transfers/{transferId}/payments.',
	},
	'transfers.validateRequirements': {
		riskLevel: 'read',
		description:
			'Validate transfer requirements. Wise POST /transfer-requirements.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieve a user by ID. Wise GET /users/{userId}.',
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description: 'Retrieve current user by token. Wise GET /me.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof wiseEndpointsNested>;
