// Generated with endpoints/operation-types.ts from Payfit's OpenAPI spec:
// one entry per operation in payfit-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { payfitSchemaEntry } from './openapi-schema';
import { createPayfitOperation as op } from './operations';

export const payfitEndpointsNested = {
	absences: {
		create: op('absences.create'),
		delete: op('absences.delete'),
		list: op('absences.list'),
	},
	accounting: {
		list: op('accounting.list'),
	},
	billingDeclarations: {
		create: op('billingDeclarations.create'),
	},
	collaborators: {
		create: op('collaborators.create'),
		get: op('collaborators.get'),
		list: op('collaborators.list'),
	},
	companies: {
		get: op('companies.get'),
		getFrench: op('companies.getFrench'),
	},
	contractTime: {
		list: op('contractTime.list'),
	},
	contracts: {
		create: op('contracts.create'),
		get: op('contracts.get'),
		getFrench: op('contracts.getFrench'),
		list: op('contracts.list'),
		listFrench: op('contracts.listFrench'),
	},
	healthInsurance: {
		regularize: op('healthInsurance.regularize'),
		updateAffiliation: op('healthInsurance.updateAffiliation'),
	},
	healthInsuranceContracts: {
		list: op('healthInsuranceContracts.list'),
	},
	incomeTaxDocuments: {
		list: op('incomeTaxDocuments.list'),
	},
	mealVouchers: {
		list: op('mealVouchers.list'),
	},
	netPay: {
		get: op('netPay.get'),
	},
	payrollStatus: {
		get: op('payrollStatus.get'),
	},
	payslips: {
		list: op('payslips.list'),
	},
	pensionDocuments: {
		list: op('pensionDocuments.list'),
	},
	providentFund: {
		updateAffiliation: op('providentFund.updateAffiliation'),
	},
	providentFundContracts: {
		list: op('providentFundContracts.list'),
	},
} as const;

export const payfitEndpointSchemas = {
	'absences.create': payfitSchemaEntry('absences.create'),
	'absences.delete': payfitSchemaEntry('absences.delete'),
	'absences.list': payfitSchemaEntry('absences.list'),
	'accounting.list': payfitSchemaEntry('accounting.list'),
	'billingDeclarations.create': payfitSchemaEntry('billingDeclarations.create'),
	'collaborators.create': payfitSchemaEntry('collaborators.create'),
	'collaborators.get': payfitSchemaEntry('collaborators.get'),
	'collaborators.list': payfitSchemaEntry('collaborators.list'),
	'companies.get': payfitSchemaEntry('companies.get'),
	'companies.getFrench': payfitSchemaEntry('companies.getFrench'),
	'contractTime.list': payfitSchemaEntry('contractTime.list'),
	'contracts.create': payfitSchemaEntry('contracts.create'),
	'contracts.get': payfitSchemaEntry('contracts.get'),
	'contracts.getFrench': payfitSchemaEntry('contracts.getFrench'),
	'contracts.list': payfitSchemaEntry('contracts.list'),
	'contracts.listFrench': payfitSchemaEntry('contracts.listFrench'),
	'healthInsurance.regularize': payfitSchemaEntry('healthInsurance.regularize'),
	'healthInsurance.updateAffiliation': payfitSchemaEntry(
		'healthInsurance.updateAffiliation',
	),
	'healthInsuranceContracts.list': payfitSchemaEntry(
		'healthInsuranceContracts.list',
	),
	'incomeTaxDocuments.list': payfitSchemaEntry('incomeTaxDocuments.list'),
	'mealVouchers.list': payfitSchemaEntry('mealVouchers.list'),
	'netPay.get': payfitSchemaEntry('netPay.get'),
	'payrollStatus.get': payfitSchemaEntry('payrollStatus.get'),
	'payslips.list': payfitSchemaEntry('payslips.list'),
	'pensionDocuments.list': payfitSchemaEntry('pensionDocuments.list'),
	'providentFund.updateAffiliation': payfitSchemaEntry(
		'providentFund.updateAffiliation',
	),
	'providentFundContracts.list': payfitSchemaEntry(
		'providentFundContracts.list',
	),
} satisfies RequiredPluginEndpointSchemas<typeof payfitEndpointsNested>;

export const payfitEndpointMeta = {
	'absences.create': {
		riskLevel: 'destructive',
		description:
			'Creates a validated absence for a collaborator in a company and returns the new absence ID.  **Required scopes**: *time:write*.',
	},
	'absences.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancels an existing absence in a company.  **Required scopes**: *time:write*.',
	},
	'absences.list': {
		riskLevel: 'read',
		description:
			'Returns the absences in a company. This list is paginated. The output can be filtered given some fields like contractId. By default, only approved absences are returned, but this can be changed by setting `status` filter.  **Required scopes**: *time:read*.',
	},
	'accounting.list': {
		riskLevel: 'read',
		description:
			'Only available for FR. Returns accounting data of the company for a given month. For French companies, the data returned is the same than the one in the automatic accounting exports, so the company accounting exports have to be configured properly in order to get details by analytical code, and by employee.  **Required scopes**: *accounting:read*.',
	},
	'billingDeclarations.create': {
		riskLevel: 'destructive',
		description:
			'Create declaration on a partner company for billing. (Only for partners)  **Required scopes**: None.',
	},
	'collaborators.create': {
		riskLevel: 'destructive',
		description:
			"Create a collaborator and return its ID. The created collaborator won't have a contract, and therefore won't appear in the collaborators list in the PayFit app. In order to create a contract, use the create contract endpoint.  **Required scopes**: *collaborators:write*.",
	},
	'collaborators.get': {
		riskLevel: 'read',
		description:
			'Returns the collaborator by ID.  **Required scopes**: *collaborators:read*.',
	},
	'collaborators.list': {
		riskLevel: 'read',
		description:
			'Returns the collaborators of the company. This list is paginated. The output can be filtered given some fields. ⚠️ Pay attention that only collaborators with a working agreement will be returned.  **Required scopes**: *collaborators:read*.',
	},
	'companies.get': {
		riskLevel: 'read',
		description:
			'Returns the basic information of the company.  **Required scopes**: None.',
	},
	'companies.getFrench': {
		riskLevel: 'read',
		description:
			'Returns the basic information of the company with french specific data.  **Required scopes**: None.',
	},
	'contractTime.list': {
		riskLevel: 'read',
		description:
			'Returns the worked time for every contract for the given pay period. This list is paginated.  **Required scopes**: *time:read*.',
	},
	'contracts.create': {
		riskLevel: 'destructive',
		description:
			"Create a basic contract on a collaborator and return its ID. Important notes: 1. **Contract completion**: the created contract won't be finalized, and the employee won't be available for payroll while their information is not set by an admin in the PayFit app. 2. **Multiple Contracts**: While it is technically possible to create multiple contracts for an employee, it is strongly recommended to avoid this during the initialization phase. It will be difficult for the HR manager to identify which contract needs to be updated. We encourage implementing a control to prevent initializing a new contract if one is already in progress. If your use case requires multiple contracts, proceed with caution and ensure proper identification and management. 3. **Country availability**: Currently, this functionality is only available for France. It will be made available for Spain and the United Kingdom in the future.  **Required scopes**: *collaborators:contracts:write*.",
	},
	'contracts.get': {
		riskLevel: 'read',
		description:
			'Returns a contract information by ID.  **Required scopes**: *contracts:read*.',
	},
	'contracts.getFrench': {
		riskLevel: 'read',
		description:
			'Returns a contract information by ID with french specific data.  **Required scopes**: *contracts:read*.',
	},
	'contracts.list': {
		riskLevel: 'read',
		description:
			'Returns all Contracts. This list is paginated.  **Required scopes**: *contracts:read*.',
	},
	'contracts.listFrench': {
		riskLevel: 'read',
		description:
			'Returns all Contracts with french specific data. This list is paginated.  **Required scopes**: *contracts:read*.',
	},
	'healthInsurance.regularize': {
		riskLevel: 'destructive',
		description:
			'In case an affiliation was applied too late in PayFit, a regularization can be requested. Note: this endpoint is only available for PayFit partners  **Required scopes**: *health-insurance:write*.',
	},
	'healthInsurance.updateAffiliation': {
		riskLevel: 'destructive',
		description:
			'Allows the affiliation of an health insurance to an employee contract.  **Required scopes**: *health-insurance:write*.',
	},
	'healthInsuranceContracts.list': {
		riskLevel: 'read',
		description:
			'Returns all Health Insurance contracts.  **Required scopes**: *health-insurance:read*.',
	},
	'incomeTaxDocuments.list': {
		riskLevel: 'read',
		description:
			'Returns all the documents related to income taxes (P45, P60, P11D). This endpoint should only be used for UK companies.  **Required scopes**: *contracts:payslips:read*.',
	},
	'mealVouchers.list': {
		riskLevel: 'read',
		description:
			'Returns all Collaborators Meal Vouchers for a given month. Only available for french companies.  **Required scopes**: *collaborators:meal-vouchers:read*.',
	},
	'netPay.get': {
		riskLevel: 'read',
		description:
			"Returns the sum of available current payslip preview net pay values for the collaborator's active contracts in the company's open pay period. Values from other periods are excluded. Missing values contribute zero. A valid value of zero is returned as zero. Past or definitive payslips are not used. Supported countries are France, Spain and Great Britain. Currency is derived from the country. Preview amounts reflect values at the time of the request and may change before payroll is finalized.  **Required scopes**: *contracts:compensation:read*.",
	},
	'payrollStatus.get': {
		riskLevel: 'read',
		description:
			'Returns the payroll status on a given pay period.  **Required scopes**: None.',
	},
	'payslips.list': {
		riskLevel: 'read',
		description:
			'Returns all the payslips of a collaborator by ID.  **Required scopes**: *contracts:payslips:read*.',
	},
	'pensionDocuments.list': {
		riskLevel: 'read',
		description:
			'Returns the all documents related to auto enrolment. This endpoint should only be used for UK companies.  **Required scopes**: *pension:read*.',
	},
	'providentFund.updateAffiliation': {
		riskLevel: 'destructive',
		description:
			'Allows the affiliation of a provident fund to an employee contract.  **Required scopes**: *health-insurance:write*.',
	},
	'providentFundContracts.list': {
		riskLevel: 'read',
		description:
			'Returns all Provident Fund contracts.  **Required scopes**: *health-insurance:read*.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof payfitEndpointsNested>;
