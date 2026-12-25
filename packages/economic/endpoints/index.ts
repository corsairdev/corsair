import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { EconomicContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	economicEndpointInputSchemas as inputs,
	economicEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<EconomicContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid e-conomic ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, and the transport has already
		// refused an error, so any other answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read')
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `e-conomic ${id} answered in a shape this operation does not know, at ${place}.`
					: `e-conomic accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	accountingPeriods: {
		list: operation('accountingPeriods.list'),
		count: operation('accountingPeriods.count'),
		get: operation('accountingPeriods.get'),
		listEntries: operation('accountingPeriods.listEntries'),
		listTotals: operation('accountingPeriods.listTotals'),
	},
	accountingYears: {
		get: operation('accountingYears.get'),
		delete: operation('accountingYears.delete'),
		count: operation('accountingYears.count'),
		create: operation('accountingYears.create'),
		listEntries: operation('accountingYears.listEntries'),
		listTotals: operation('accountingYears.listTotals'),
	},
	accounts: {
		list: operation('accounts.list'),
		create: operation('accounts.create'),
		update: operation('accounts.update'),
		count: operation('accounts.count'),
		get: operation('accounts.get'),
		delete: operation('accounts.delete'),
		listEntries: operation('accounts.listEntries'),
		getTotals: operation('accounts.getTotals'),
		listPeriodEntries: operation('accounts.listPeriodEntries'),
		getPeriodTotals: operation('accounts.getPeriodTotals'),
	},
	keyFigureCodes: {
		list: operation('keyFigureCodes.list'),
		count: operation('keyFigureCodes.count'),
		get: operation('keyFigureCodes.get'),
	},
	totalIntervals: {
		list: operation('totalIntervals.list'),
		create: operation('totalIntervals.create'),
		update: operation('totalIntervals.update'),
		count: operation('totalIntervals.count'),
		listOfAccount: operation('totalIntervals.listOfAccount'),
		get: operation('totalIntervals.get'),
		delete: operation('totalIntervals.delete'),
	},
	bookedEntries: {
		list: operation('bookedEntries.list'),
		count: operation('bookedEntries.count'),
		match: operation('bookedEntries.match'),
		listMatchedPairs: operation('bookedEntries.listMatchedPairs'),
	},
	budgetFigures: {
		get: operation('budgetFigures.get'),
		delete: operation('budgetFigures.delete'),
		list: operation('budgetFigures.list'),
		create: operation('budgetFigures.create'),
		update: operation('budgetFigures.update'),
		count: operation('budgetFigures.count'),
	},
	customerContacts: {
		list: operation('customerContacts.list'),
		create: operation('customerContacts.create'),
		update: operation('customerContacts.update'),
		count: operation('customerContacts.count'),
		get: operation('customerContacts.get'),
		delete: operation('customerContacts.delete'),
	},
	customers: {
		list: operation('customers.list'),
		create: operation('customers.create'),
		count: operation('customers.count'),
		get: operation('customers.get'),
		update: operation('customers.update'),
		delete: operation('customers.delete'),
		getDefaults: operation('customers.getDefaults'),
		getInvoiceTemplate: operation('customers.getInvoiceTemplate'),
		listLineTemplates: operation('customers.listLineTemplates'),
		getLineTemplate: operation('customers.getLineTemplate'),
		listDraftInvoices: operation('customers.listDraftInvoices'),
		listBookedInvoices: operation('customers.listBookedInvoices'),
	},
	deliveryLocations: {
		list: operation('deliveryLocations.list'),
		create: operation('deliveryLocations.create'),
		update: operation('deliveryLocations.update'),
		count: operation('deliveryLocations.count'),
		get: operation('deliveryLocations.get'),
		delete: operation('deliveryLocations.delete'),
	},
	accountDimensions: {
		list: operation('accountDimensions.list'),
		create: operation('accountDimensions.create'),
		update: operation('accountDimensions.update'),
		delete: operation('accountDimensions.delete'),
		count: operation('accountDimensions.count'),
		createMany: operation('accountDimensions.createMany'),
		updateMany: operation('accountDimensions.updateMany'),
	},
	bookedEntryDimensions: {
		list: operation('bookedEntryDimensions.list'),
		create: operation('bookedEntryDimensions.create'),
		update: operation('bookedEntryDimensions.update'),
		delete: operation('bookedEntryDimensions.delete'),
		count: operation('bookedEntryDimensions.count'),
		listChanges: operation('bookedEntryDimensions.listChanges'),
		createMany: operation('bookedEntryDimensions.createMany'),
		updateMany: operation('bookedEntryDimensions.updateMany'),
	},
	bookedLineDimensions: {
		list: operation('bookedLineDimensions.list'),
		count: operation('bookedLineDimensions.count'),
	},
	budgetDimensions: {
		list: operation('budgetDimensions.list'),
		create: operation('budgetDimensions.create'),
		update: operation('budgetDimensions.update'),
		delete: operation('budgetDimensions.delete'),
		count: operation('budgetDimensions.count'),
		createMany: operation('budgetDimensions.createMany'),
		updateMany: operation('budgetDimensions.updateMany'),
	},
	distributions: {
		get: operation('distributions.get'),
		list: operation('distributions.list'),
		count: operation('distributions.count'),
	},
	dimensions: {
		get: operation('dimensions.get'),
		delete: operation('dimensions.delete'),
		list: operation('dimensions.list'),
		create: operation('dimensions.create'),
		update: operation('dimensions.update'),
		count: operation('dimensions.count'),
	},
	dimensionValues: {
		get: operation('dimensionValues.get'),
		list: operation('dimensionValues.list'),
		create: operation('dimensionValues.create'),
		update: operation('dimensionValues.update'),
		delete: operation('dimensionValues.delete'),
		count: operation('dimensionValues.count'),
	},
	draftEntryDimensions: {
		list: operation('draftEntryDimensions.list'),
		create: operation('draftEntryDimensions.create'),
		update: operation('draftEntryDimensions.update'),
		delete: operation('draftEntryDimensions.delete'),
		count: operation('draftEntryDimensions.count'),
		createMany: operation('draftEntryDimensions.createMany'),
		updateMany: operation('draftEntryDimensions.updateMany'),
	},
	salesLineDimensions: {
		list: operation('salesLineDimensions.list'),
		create: operation('salesLineDimensions.create'),
		update: operation('salesLineDimensions.update'),
		delete: operation('salesLineDimensions.delete'),
		count: operation('salesLineDimensions.count'),
		createMany: operation('salesLineDimensions.createMany'),
		updateMany: operation('salesLineDimensions.updateMany'),
	},
	attachedDocuments: {
		list: operation('attachedDocuments.list'),
		upload: operation('attachedDocuments.upload'),
		count: operation('attachedDocuments.count'),
		get: operation('attachedDocuments.get'),
		delete: operation('attachedDocuments.delete'),
		download: operation('attachedDocuments.download'),
		deleteMany: operation('attachedDocuments.deleteMany'),
	},
	draftEntries: {
		list: operation('draftEntries.list'),
		create: operation('draftEntries.create'),
		update: operation('draftEntries.update'),
		count: operation('draftEntries.count'),
		get: operation('draftEntries.get'),
		delete: operation('draftEntries.delete'),
		createMany: operation('draftEntries.createMany'),
		updateMany: operation('draftEntries.updateMany'),
		deleteAllInJournal: operation('draftEntries.deleteAllInJournal'),
	},
	accruals: {
		get: operation('accruals.get'),
		list: operation('accruals.list'),
		create: operation('accruals.create'),
		update: operation('accruals.update'),
		delete: operation('accruals.delete'),
		count: operation('accruals.count'),
	},
	journals: {
		book: operation('journals.book'),
		bookDates: operation('journals.bookDates'),
		bookEntries: operation('journals.bookEntries'),
		list: operation('journals.list'),
		create: operation('journals.create'),
		update: operation('journals.update'),
		count: operation('journals.count'),
		get: operation('journals.get'),
		delete: operation('journals.delete'),
	},
	productGroups: {
		getAccrual: operation('productGroups.getAccrual'),
		updateAccrual: operation('productGroups.updateAccrual'),
		count: operation('productGroups.count'),
		get: operation('productGroups.get'),
		delete: operation('productGroups.delete'),
		list: operation('productGroups.list'),
		create: operation('productGroups.create'),
		update: operation('productGroups.update'),
		getProject: operation('productGroups.getProject'),
		updateProject: operation('productGroups.updateProject'),
	},
	priceGroups: {
		get: operation('priceGroups.get'),
		delete: operation('priceGroups.delete'),
		list: operation('priceGroups.list'),
		create: operation('priceGroups.create'),
		update: operation('priceGroups.update'),
		count: operation('priceGroups.count'),
	},
	products: {
		get: operation('products.get'),
		update: operation('products.update'),
		delete: operation('products.delete'),
		list: operation('products.list'),
		create: operation('products.create'),
		count: operation('products.count'),
	},
	productPrices: {
		get: operation('productPrices.get'),
		delete: operation('productPrices.delete'),
		create: operation('productPrices.create'),
		update: operation('productPrices.update'),
		list: operation('productPrices.list'),
		count: operation('productPrices.count'),
	},
	specialPrices: {
		get: operation('specialPrices.get'),
		delete: operation('specialPrices.delete'),
		list: operation('specialPrices.list'),
		create: operation('specialPrices.create'),
		update: operation('specialPrices.update'),
		count: operation('specialPrices.count'),
	},
	specialPriceCurrencies: {
		get: operation('specialPriceCurrencies.get'),
		delete: operation('specialPriceCurrencies.delete'),
		list: operation('specialPriceCurrencies.list'),
		create: operation('specialPriceCurrencies.create'),
		update: operation('specialPriceCurrencies.update'),
		count: operation('specialPriceCurrencies.count'),
	},
	productGroupZones: {
		count: operation('productGroupZones.count'),
		get: operation('productGroupZones.get'),
		delete: operation('productGroupZones.delete'),
		list: operation('productGroupZones.list'),
		create: operation('productGroupZones.create'),
		update: operation('productGroupZones.update'),
	},
	activities: {
		list: operation('activities.list'),
		create: operation('activities.create'),
		update: operation('activities.update'),
		count: operation('activities.count'),
		get: operation('activities.get'),
		listAllowed: operation('activities.listAllowed'),
	},
	activityGroups: {
		get: operation('activityGroups.get'),
		list: operation('activityGroups.list'),
		create: operation('activityGroups.create'),
		count: operation('activityGroups.count'),
	},
	costTypeGroups: {
		get: operation('costTypeGroups.get'),
		list: operation('costTypeGroups.list'),
		count: operation('costTypeGroups.count'),
	},
	costTypes: {
		get: operation('costTypes.get'),
		list: operation('costTypes.list'),
		count: operation('costTypes.count'),
	},
	employeeGroups: {
		list: operation('employeeGroups.list'),
		create: operation('employeeGroups.create'),
		update: operation('employeeGroups.update'),
		get: operation('employeeGroups.get'),
		delete: operation('employeeGroups.delete'),
		count: operation('employeeGroups.count'),
	},
	employees: {
		list: operation('employees.list'),
		create: operation('employees.create'),
		update: operation('employees.update'),
		get: operation('employees.get'),
		delete: operation('employees.delete'),
		count: operation('employees.count'),
		listCustomers: operation('employees.listCustomers'),
	},
	mileagePrices: {
		get: operation('mileagePrices.get'),
		list: operation('mileagePrices.list'),
	},
	mileages: {
		get: operation('mileages.get'),
		delete: operation('mileages.delete'),
		list: operation('mileages.list'),
		create: operation('mileages.create'),
		update: operation('mileages.update'),
		count: operation('mileages.count'),
		approve: operation('mileages.approve'),
	},
	projectActivities: {
		list: operation('projectActivities.list'),
		create: operation('projectActivities.create'),
		update: operation('projectActivities.update'),
		get: operation('projectActivities.get'),
		delete: operation('projectActivities.delete'),
		count: operation('projectActivities.count'),
	},
	projectCustomers: {
		get: operation('projectCustomers.get'),
		list: operation('projectCustomers.list'),
		count: operation('projectCustomers.count'),
	},
	projectEmployeeGroups: {
		list: operation('projectEmployeeGroups.list'),
		create: operation('projectEmployeeGroups.create'),
		update: operation('projectEmployeeGroups.update'),
		get: operation('projectEmployeeGroups.get'),
		delete: operation('projectEmployeeGroups.delete'),
		count: operation('projectEmployeeGroups.count'),
	},
	projectEmployees: {
		list: operation('projectEmployees.list'),
		create: operation('projectEmployees.create'),
		update: operation('projectEmployees.update'),
		count: operation('projectEmployees.count'),
		get: operation('projectEmployees.get'),
		delete: operation('projectEmployees.delete'),
	},
	projectGroups: {
		list: operation('projectGroups.list'),
		create: operation('projectGroups.create'),
		count: operation('projectGroups.count'),
		get: operation('projectGroups.get'),
	},
	projects: {
		list: operation('projects.list'),
		create: operation('projects.create'),
		update: operation('projects.update'),
		count: operation('projects.count'),
		get: operation('projects.get'),
		delete: operation('projects.delete'),
		listAllowed: operation('projects.listAllowed'),
	},
	projectStatuses: {
		list: operation('projectStatuses.list'),
		count: operation('projectStatuses.count'),
		get: operation('projectStatuses.get'),
	},
	timeEntries: {
		get: operation('timeEntries.get'),
		delete: operation('timeEntries.delete'),
		list: operation('timeEntries.list'),
		create: operation('timeEntries.create'),
		update: operation('timeEntries.update'),
		count: operation('timeEntries.count'),
		approve: operation('timeEntries.approve'),
	},
	timeEntryPrices: {
		get: operation('timeEntryPrices.get'),
		list: operation('timeEntryPrices.list'),
	},
	bookedInvoiceLines: {
		list: operation('bookedInvoiceLines.list'),
		count: operation('bookedInvoiceLines.count'),
		get: operation('bookedInvoiceLines.get'),
		listOfInvoice: operation('bookedInvoiceLines.listOfInvoice'),
	},
	draftInvoiceLines: {
		get: operation('draftInvoiceLines.get'),
		delete: operation('draftInvoiceLines.delete'),
		listOfInvoice: operation('draftInvoiceLines.listOfInvoice'),
		create: operation('draftInvoiceLines.create'),
		update: operation('draftInvoiceLines.update'),
		list: operation('draftInvoiceLines.list'),
		count: operation('draftInvoiceLines.count'),
		createMany: operation('draftInvoiceLines.createMany'),
	},
	draftInvoices: {
		get: operation('draftInvoices.get'),
		update: operation('draftInvoices.update'),
		delete: operation('draftInvoices.delete'),
		list: operation('draftInvoices.list'),
		create: operation('draftInvoices.create'),
		count: operation('draftInvoices.count'),
		setSensitiveData: operation('draftInvoices.setSensitiveData'),
		downloadPdf: operation('draftInvoices.downloadPdf'),
		book: operation('draftInvoices.book'),
		bookWithNumber: operation('draftInvoices.bookWithNumber'),
		getBookingTemplate: operation('draftInvoices.getBookingTemplate'),
		downloadAttachment: operation('draftInvoices.downloadAttachment'),
		uploadAttachment: operation('draftInvoices.uploadAttachment'),
		deleteAttachment: operation('draftInvoices.deleteAttachment'),
	},
	orderLines: {
		list: operation('orderLines.list'),
		count: operation('orderLines.count'),
		get: operation('orderLines.get'),
		listOfOrder: operation('orderLines.listOfOrder'),
	},
	quoteLines: {
		list: operation('quoteLines.list'),
		count: operation('quoteLines.count'),
		get: operation('quoteLines.get'),
		listOfQuote: operation('quoteLines.listOfQuote'),
	},
	subscribers: {
		get: operation('subscribers.get'),
		delete: operation('subscribers.delete'),
		list: operation('subscribers.list'),
		create: operation('subscribers.create'),
		update: operation('subscribers.update'),
		count: operation('subscribers.count'),
	},
	subscriptionLines: {
		list: operation('subscriptionLines.list'),
		count: operation('subscriptionLines.count'),
		get: operation('subscriptionLines.get'),
		delete: operation('subscriptionLines.delete'),
		listOfSubscription: operation('subscriptionLines.listOfSubscription'),
		create: operation('subscriptionLines.create'),
		update: operation('subscriptionLines.update'),
	},
	subscriptions: {
		get: operation('subscriptions.get'),
		delete: operation('subscriptions.delete'),
		list: operation('subscriptions.list'),
		create: operation('subscriptions.create'),
		update: operation('subscriptions.update'),
		count: operation('subscriptions.count'),
	},
	supplierContacts: {
		list: operation('supplierContacts.list'),
		create: operation('supplierContacts.create'),
		update: operation('supplierContacts.update'),
		count: operation('supplierContacts.count'),
		get: operation('supplierContacts.get'),
		delete: operation('supplierContacts.delete'),
	},
	supplierGroups: {
		list: operation('supplierGroups.list'),
		create: operation('supplierGroups.create'),
		update: operation('supplierGroups.update'),
		count: operation('supplierGroups.count'),
		get: operation('supplierGroups.get'),
		delete: operation('supplierGroups.delete'),
	},
	webhooks: {
		listEventTypes: operation('webhooks.listEventTypes'),
		get: operation('webhooks.get'),
		delete: operation('webhooks.delete'),
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		count: operation('webhooks.count'),
	},
	appRoles: {
		list: operation('appRoles.list'),
		get: operation('appRoles.get'),
	},
	currencies: {
		list: operation('currencies.list'),
		get: operation('currencies.get'),
	},
	customerGroups: {
		list: operation('customerGroups.list'),
		create: operation('customerGroups.create'),
		get: operation('customerGroups.get'),
		update: operation('customerGroups.update'),
		delete: operation('customerGroups.delete'),
		listCustomers: operation('customerGroups.listCustomers'),
	},
	departmentalDistributions: {
		list: operation('departmentalDistributions.list'),
		listDepartments: operation('departmentalDistributions.listDepartments'),
		getDepartment: operation('departmentalDistributions.getDepartment'),
		listDistributions: operation('departmentalDistributions.listDistributions'),
		getDistribution: operation('departmentalDistributions.getDistribution'),
	},
	departments: {
		list: operation('departments.list'),
		get: operation('departments.get'),
	},
	bookedInvoices: {
		list: operation('bookedInvoices.list'),
		get: operation('bookedInvoices.get'),
		downloadPdf: operation('bookedInvoices.downloadPdf'),
		listPaid: operation('bookedInvoices.listPaid'),
		listUnpaid: operation('bookedInvoices.listUnpaid'),
		listOverdue: operation('bookedInvoices.listOverdue'),
		listNotDue: operation('bookedInvoices.listNotDue'),
		listSent: operation('bookedInvoices.listSent'),
		getSent: operation('bookedInvoices.getSent'),
	},
	invoiceTotals: {
		get: operation('invoiceTotals.get'),
		getDrafts: operation('invoiceTotals.getDrafts'),
		getDraftsOfCustomer: operation('invoiceTotals.getDraftsOfCustomer'),
		getDraftsOfCustomerInYear: operation(
			'invoiceTotals.getDraftsOfCustomerInYear',
		),
		getDraftsOfCustomerInPeriod: operation(
			'invoiceTotals.getDraftsOfCustomerInPeriod',
		),
		getDraftsOfEmployee: operation('invoiceTotals.getDraftsOfEmployee'),
		getDraftsOfEmployeeInYear: operation(
			'invoiceTotals.getDraftsOfEmployeeInYear',
		),
		getDraftsOfEmployeeInPeriod: operation(
			'invoiceTotals.getDraftsOfEmployeeInPeriod',
		),
		getBooked: operation('invoiceTotals.getBooked'),
		getPaid: operation('invoiceTotals.getPaid'),
		getUnpaid: operation('invoiceTotals.getUnpaid'),
		getOverdue: operation('invoiceTotals.getOverdue'),
		getNotOverdue: operation('invoiceTotals.getNotOverdue'),
		listDraftsByCustomer: operation('invoiceTotals.listDraftsByCustomer'),
		listDraftsByEmployee: operation('invoiceTotals.listDraftsByEmployee'),
	},
	draftOrders: {
		downloadAttachment: operation('draftOrders.downloadAttachment'),
		uploadAttachment: operation('draftOrders.uploadAttachment'),
		deleteAttachment: operation('draftOrders.deleteAttachment'),
		list: operation('draftOrders.list'),
		create: operation('draftOrders.create'),
		get: operation('draftOrders.get'),
		update: operation('draftOrders.update'),
		delete: operation('draftOrders.delete'),
		getInvoiceTemplate: operation('draftOrders.getInvoiceTemplate'),
	},
	draftQuotes: {
		downloadAttachment: operation('draftQuotes.downloadAttachment'),
		uploadAttachment: operation('draftQuotes.uploadAttachment'),
		deleteAttachment: operation('draftQuotes.deleteAttachment'),
		list: operation('draftQuotes.list'),
		create: operation('draftQuotes.create'),
		get: operation('draftQuotes.get'),
		update: operation('draftQuotes.update'),
		delete: operation('draftQuotes.delete'),
		getInvoiceTemplate: operation('draftQuotes.getInvoiceTemplate'),
		getOrderTemplate: operation('draftQuotes.getOrderTemplate'),
	},
	vouchers: {
		list: operation('vouchers.list'),
		create: operation('vouchers.create'),
		get: operation('vouchers.get'),
		getAttachment: operation('vouchers.getAttachment'),
		downloadAttachment: operation('vouchers.downloadAttachment'),
		uploadAttachment: operation('vouchers.uploadAttachment'),
		addAttachmentPages: operation('vouchers.addAttachmentPages'),
		deleteAttachment: operation('vouchers.deleteAttachment'),
	},
	layouts: { list: operation('layouts.list'), get: operation('layouts.get') },
	sentOrders: {
		list: operation('sentOrders.list'),
		create: operation('sentOrders.create'),
		get: operation('sentOrders.get'),
		delete: operation('sentOrders.delete'),
	},
	archivedOrders: {
		list: operation('archivedOrders.list'),
		get: operation('archivedOrders.get'),
	},
	sentQuotes: {
		list: operation('sentQuotes.list'),
		create: operation('sentQuotes.create'),
		get: operation('sentQuotes.get'),
		delete: operation('sentQuotes.delete'),
	},
	archivedQuotes: {
		list: operation('archivedQuotes.list'),
		get: operation('archivedQuotes.get'),
	},
	paymentTerms: {
		list: operation('paymentTerms.list'),
		create: operation('paymentTerms.create'),
		get: operation('paymentTerms.get'),
		update: operation('paymentTerms.update'),
		delete: operation('paymentTerms.delete'),
	},
	paymentTypes: {
		list: operation('paymentTypes.list'),
		get: operation('paymentTypes.get'),
	},
	agreement: {
		get: operation('agreement.get'),
		updateUser: operation('agreement.updateUser'),
		updateCompany: operation('agreement.updateCompany'),
		updateBank: operation('agreement.updateBank'),
	},
	suppliers: {
		list: operation('suppliers.list'),
		create: operation('suppliers.create'),
		get: operation('suppliers.get'),
		update: operation('suppliers.update'),
		delete: operation('suppliers.delete'),
	},
	units: {
		list: operation('units.list'),
		create: operation('units.create'),
		get: operation('units.get'),
		update: operation('units.update'),
		delete: operation('units.delete'),
		listProducts: operation('units.listProducts'),
	},
	vatAccounts: {
		list: operation('vatAccounts.list'),
		get: operation('vatAccounts.get'),
	},
	vatTypes: {
		list: operation('vatTypes.list'),
		get: operation('vatTypes.get'),
		listReportSetups: operation('vatTypes.listReportSetups'),
		getReportSetup: operation('vatTypes.getReportSetup'),
	},
	vatZones: {
		list: operation('vatZones.list'),
		get: operation('vatZones.get'),
	},
};
