// Generated with endpoints/operation-types.ts from Paylocity's OpenAPI spec:
// one entry per operation in paylocity-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { paylocitySchemaEntry } from './openapi-schema';
import { createPaylocityOperation as op } from './operations';

export const paylocityEndpointsNested = {
	additionalRates: {
		upsert: op('additionalRates.upsert'),
	},
	benefitSetup: {
		upsert: op('benefitSetup.upsert'),
	},
	companyCodes: {
		list: op('companyCodes.list'),
	},
	companySchemas: {
		get: op('companySchemas.get'),
	},
	customFields: {
		list: op('customFields.list'),
	},
	deductions: {
		delete: op('deductions.delete'),
		list: op('deductions.list'),
		listByCode: op('deductions.listByCode'),
		upsert: op('deductions.upsert'),
	},
	directDeposits: {
		list: op('directDeposits.list'),
	},
	earnings: {
		delete: op('earnings.delete'),
		get: op('earnings.get'),
		list: op('earnings.list'),
		listByCode: op('earnings.listByCode'),
		upsert: op('earnings.upsert'),
	},
	emergencyContacts: {
		upsert: op('emergencyContacts.upsert'),
	},
	employees: {
		create: op('employees.create'),
		get: op('employees.get'),
		list: op('employees.list'),
		searchStatuses: op('employees.searchStatuses'),
		update: op('employees.update'),
	},
	localTaxes: {
		create: op('localTaxes.create'),
		delete: op('localTaxes.delete'),
		get: op('localTaxes.get'),
		list: op('localTaxes.list'),
		update: op('localTaxes.update'),
	},
	onboardingEmployees: {
		create: op('onboardingEmployees.create'),
	},
	payRates: {
		search: op('payRates.search'),
	},
	payStatements: {
		listDetailsByCheckDate: op('payStatements.listDetailsByCheckDate'),
		listDetailsByYear: op('payStatements.listDetailsByYear'),
		listSummariesByCheckDate: op('payStatements.listSummariesByCheckDate'),
		listSummariesByYear: op('payStatements.listSummariesByYear'),
	},
	sensitiveData: {
		get: op('sensitiveData.get'),
		upsert: op('sensitiveData.upsert'),
	},
	stagedEmployees: {
		create: op('stagedEmployees.create'),
	},
	stateTaxes: {
		upsertNonPrimary: op('stateTaxes.upsertNonPrimary'),
		upsertPrimary: op('stateTaxes.upsertPrimary'),
	},
} as const;

export const paylocityEndpointSchemas = {
	'additionalRates.upsert': paylocitySchemaEntry('additionalRates.upsert'),
	'benefitSetup.upsert': paylocitySchemaEntry('benefitSetup.upsert'),
	'companyCodes.list': paylocitySchemaEntry('companyCodes.list'),
	'companySchemas.get': paylocitySchemaEntry('companySchemas.get'),
	'customFields.list': paylocitySchemaEntry('customFields.list'),
	'deductions.delete': paylocitySchemaEntry('deductions.delete'),
	'deductions.list': paylocitySchemaEntry('deductions.list'),
	'deductions.listByCode': paylocitySchemaEntry('deductions.listByCode'),
	'deductions.upsert': paylocitySchemaEntry('deductions.upsert'),
	'directDeposits.list': paylocitySchemaEntry('directDeposits.list'),
	'earnings.delete': paylocitySchemaEntry('earnings.delete'),
	'earnings.get': paylocitySchemaEntry('earnings.get'),
	'earnings.list': paylocitySchemaEntry('earnings.list'),
	'earnings.listByCode': paylocitySchemaEntry('earnings.listByCode'),
	'earnings.upsert': paylocitySchemaEntry('earnings.upsert'),
	'emergencyContacts.upsert': paylocitySchemaEntry('emergencyContacts.upsert'),
	'employees.create': paylocitySchemaEntry('employees.create'),
	'employees.get': paylocitySchemaEntry('employees.get'),
	'employees.list': paylocitySchemaEntry('employees.list'),
	'employees.searchStatuses': paylocitySchemaEntry('employees.searchStatuses'),
	'employees.update': paylocitySchemaEntry('employees.update'),
	'localTaxes.create': paylocitySchemaEntry('localTaxes.create'),
	'localTaxes.delete': paylocitySchemaEntry('localTaxes.delete'),
	'localTaxes.get': paylocitySchemaEntry('localTaxes.get'),
	'localTaxes.list': paylocitySchemaEntry('localTaxes.list'),
	'localTaxes.update': paylocitySchemaEntry('localTaxes.update'),
	'onboardingEmployees.create': paylocitySchemaEntry(
		'onboardingEmployees.create',
	),
	'payRates.search': paylocitySchemaEntry('payRates.search'),
	'payStatements.listDetailsByCheckDate': paylocitySchemaEntry(
		'payStatements.listDetailsByCheckDate',
	),
	'payStatements.listDetailsByYear': paylocitySchemaEntry(
		'payStatements.listDetailsByYear',
	),
	'payStatements.listSummariesByCheckDate': paylocitySchemaEntry(
		'payStatements.listSummariesByCheckDate',
	),
	'payStatements.listSummariesByYear': paylocitySchemaEntry(
		'payStatements.listSummariesByYear',
	),
	'sensitiveData.get': paylocitySchemaEntry('sensitiveData.get'),
	'sensitiveData.upsert': paylocitySchemaEntry('sensitiveData.upsert'),
	'stagedEmployees.create': paylocitySchemaEntry('stagedEmployees.create'),
	'stateTaxes.upsertNonPrimary': paylocitySchemaEntry(
		'stateTaxes.upsertNonPrimary',
	),
	'stateTaxes.upsertPrimary': paylocitySchemaEntry('stateTaxes.upsertPrimary'),
} satisfies RequiredPluginEndpointSchemas<typeof paylocityEndpointsNested>;

export const paylocityEndpointMeta = {
	'additionalRates.upsert': {
		riskLevel: 'destructive',
		description:
			'Sends new or updated employee additional rates information directly to Paylocity Payroll/HR solution.',
	},
	'benefitSetup.upsert': {
		riskLevel: 'destructive',
		description:
			'Sends new or updated employee benefit setup information directly to Paylocity Payroll/HR solution.',
	},
	'companyCodes.list': {
		riskLevel: 'read',
		description: 'Get All Company Codes for the selected company and resource.',
	},
	'companySchemas.get': {
		riskLevel: 'read',
		description:
			"The company-specific Open API endpoint allows the client to GET an Open API document for the Paylocity API that is customized with company-specific resource schemas. These customized resource schemas define certain properties as enumerations of pre-defined values that correspond to the company's setup with Paylocity Payroll/HR solution. The customized schemas also indicate which properties are required by the company within Paylocity Payroll/HR solution. To learn more about Open API, click here.",
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'> :construction: IMPORTANT! > If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS WEB LINK ENDPOINT. Instead, please follow the bulk upload process described in PEAK article PCTY-148055 **Summary Description** Get All Custom Fields for the selected company.',
	},
	'deductions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Deduction API deletes an incorrect deduction from Paylocity Payroll/HR solution.',
	},
	'deductions.list': {
		riskLevel: 'read',
		description:
			'Get All Deductions returns all deductions for the selected employee.',
	},
	'deductions.listByCode': {
		riskLevel: 'read',
		description:
			'Get Deduction for Deduction Code returns records for a specific deduction for the selected employee.',
	},
	'deductions.upsert': {
		riskLevel: 'destructive',
		description:
			'Upsert Deduction API sends new or updated employee deduction information directly to Paylocity Payroll/HR solution.',
	},
	'directDeposits.list': {
		riskLevel: 'read',
		description:
			'Get All Direct Deposit returns main direct deposit and all additional direct deposits for the selected employee.',
	},
	'earnings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Earning by Earning Code and Start Date.',
	},
	'earnings.get': {
		riskLevel: 'read',
		description:
			'Get Earnings returns the single earning with the provided earning code and start date for the selected employee.',
	},
	'earnings.list': {
		riskLevel: 'read',
		description:
			'Get All Earnings returns all earnings for the selected employee.',
	},
	'earnings.listByCode': {
		riskLevel: 'read',
		description:
			'Get Earnings returns all earnings with the provided earning code for the selected employee.',
	},
	'earnings.upsert': {
		riskLevel: 'destructive',
		description:
			'Upsert Earning API sends new or updated employee earnings information directly to Paylocity Payroll/HR solution.',
	},
	'emergencyContacts.upsert': {
		riskLevel: 'destructive',
		description:
			'Sends new or updated employee emergency contacts directly to Paylocity Payroll/HR solution.',
	},
	'employees.create': {
		riskLevel: 'destructive',
		description:
			'Create New Employee API sends new employee data directly to Paylocity Payroll/HR solution. Companies who use the New Hire Template in Paylocity Payroll/HR solution may require additional fields when hiring employees. New Employee API Requests will honor these required fields.',
	},
	'employees.get': {
		riskLevel: 'read',
		description:
			'Get Employee API will return employee data currently available in Paylocity Payroll/HR solution.',
	},
	'employees.list': {
		riskLevel: 'read',
		description:
			'Get All Employees API will return employee data currently available in Paylocity Payroll/HR solution. Use pagenumber and pagesize to page through results. totalCount comes from X-Pcty-Total-Count when Paylocity returns it.',
	},
	'employees.searchStatuses': {
		riskLevel: 'write',
		description:
			'> 🚧 Beta Phase > > This resource is in closed beta. Paylocity Technology Partners interested may contact the marketplace team to explore early adopter opportunities at marketplaceapisupport@paylocity.com **Summary Description** Performs a employee status search for the specified company according to the search parameters passed in the request body.',
	},
	'employees.update': {
		riskLevel: 'destructive',
		description:
			'Update Employee API will update existing employee data in WebPay.',
	},
	'localTaxes.create': {
		riskLevel: 'destructive',
		description:
			'Sends new employee local tax information directly to Paylocity Payroll/HR solution.',
	},
	'localTaxes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete local tax by tax code.',
	},
	'localTaxes.get': {
		riskLevel: 'read',
		description:
			'Returns all local taxes with the provided tax code for the selected employee.',
	},
	'localTaxes.list': {
		riskLevel: 'read',
		description: 'Returns all local taxes for the selected employee.',
	},
	'localTaxes.update': {
		riskLevel: 'destructive',
		description:
			'Update Local Tax sends updated local tax code information for the selected employee.',
	},
	'onboardingEmployees.create': {
		riskLevel: 'destructive',
		description:
			'Onboarding API sends employee data into Paylocity Onboarding to help ensure an easy and accurate hiring process for subsequent completion into Paylocity Payroll/HR solution.',
	},
	'payRates.search': {
		riskLevel: 'write',
		description:
			'> 🚧 Beta Phase > > This resource is in closed beta. Paylocity Technology Partners interested may contact the marketplace team to explore early adopter opportunities at marketplaceapisupport@paylocity.com **Summary Description** Performs a pay rates search for the specified company according to the search parameters passed in the request body.',
	},
	'payStatements.listDetailsByCheckDate': {
		riskLevel: 'read',
		description:
			'Get pay statement details API will return employee pay statement detail data currently available in Paylocity Payroll/HR solution for the specified year and check date. Use pagenumber and pagesize to page through results. totalCount comes from X-Pcty-Total-Count when Paylocity returns it.',
	},
	'payStatements.listDetailsByYear': {
		riskLevel: 'read',
		description:
			'Get pay statement details API will return employee pay statement details data currently available in Paylocity Payroll/HR solution for the specified year. Use pagenumber and pagesize to page through results. totalCount comes from X-Pcty-Total-Count when Paylocity returns it.',
	},
	'payStatements.listSummariesByCheckDate': {
		riskLevel: 'read',
		description:
			'Get pay statement summary API will return employee pay statement summary data currently available in Paylocity Payroll/HR solution for the specified year and check date. Use pagenumber and pagesize to page through results. totalCount comes from X-Pcty-Total-Count when Paylocity returns it.',
	},
	'payStatements.listSummariesByYear': {
		riskLevel: 'read',
		description:
			'Get pay statement summary API will return employee pay statement summary data currently available in Paylocity Payroll/HR solution for the specified year. Use pagenumber and pagesize to page through results. totalCount comes from X-Pcty-Total-Count when Paylocity returns it.',
	},
	'sensitiveData.get': {
		riskLevel: 'read',
		description:
			'Gets employee sensitive data information directly from Paylocity Payroll/HR solution.',
	},
	'sensitiveData.upsert': {
		riskLevel: 'destructive',
		description:
			'Sends new or updated employee sensitive data information directly to Paylocity Payroll/HR solution.',
	},
	'stagedEmployees.create': {
		riskLevel: 'destructive',
		description:
			'Create New Employee in Web Link will send partially completed or potentially erroneous new hire record to Web Link, where it can be corrected and completed by company administrator or authorized Paylocity Service Bureau employee.',
	},
	'stateTaxes.upsertNonPrimary': {
		riskLevel: 'destructive',
		description:
			'Sends new or updated employee non-primary state tax information directly to Paylocity Payroll/HR solution.',
	},
	'stateTaxes.upsertPrimary': {
		riskLevel: 'destructive',
		description:
			'Sends new or updated employee primary state tax information directly to Paylocity Payroll/HR solution.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof paylocityEndpointsNested
>;
