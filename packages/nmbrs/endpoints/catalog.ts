// Generated with endpoints/operation-types.ts from Nmbrs's OpenAPI spec:
// one entry per operation in nmbrs-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { nmbrsSchemaEntry } from './openapi-schema.js';
import { createNmbrsOperation as op } from './operations.js';

export const nmbrsEndpointsNested = {
	absenceManagers: {
		listByDebtor: op('absenceManagers.listByDebtor'),
	},
	absenceRegistrations: {
		create: op('absenceRegistrations.create'),
		update: op('absenceRegistrations.update'),
	},
	absences: {
		create: op('absences.create'),
		listByCompany: op('absences.listByCompany'),
	},
	accountantContacts: {
		getByDebtor: op('accountantContacts.getByDebtor'),
	},
	addresses: {
		create: op('addresses.create'),
		listCompany: op('addresses.listCompany'),
		listEmployees: op('addresses.listEmployees'),
	},
	bankAccounts: {
		create: op('bankAccounts.create'),
		listCompany: op('bankAccounts.listCompany'),
		listEmployees: op('bankAccounts.listEmployees'),
		update: op('bankAccounts.update'),
	},
	children: {
		listByCompany: op('children.listByCompany'),
	},
	companies: {
		list: op('companies.list'),
		listByDebtor: op('companies.listByDebtor'),
	},
	companyCars: {
		listByCompany: op('companyCars.listByCompany'),
	},
	contactPersons: {
		listByCompany: op('contactPersons.listByCompany'),
	},
	contracts: {
		create: op('contracts.create'),
		delete: op('contracts.delete'),
		listByCompany: op('contracts.listByCompany'),
		update: op('contracts.update'),
	},
	costCenters: {
		listByCompany: op('costCenters.listByCompany'),
		listCompany: op('costCenters.listCompany'),
		update: op('costCenters.update'),
	},
	costPerHour: {
		listByCompany: op('costPerHour.listByCompany'),
	},
	costUnits: {
		listByCompany: op('costUnits.listByCompany'),
	},
	countries: {
		list: op('countries.list'),
	},
	days: {
		create: op('days.create'),
		listByEmployee: op('days.listByEmployee'),
	},
	debtors: {
		get: op('debtors.get'),
		list: op('debtors.list'),
		listByDebtor: op('debtors.listByDebtor'),
	},
	departments: {
		listByCompany: op('departments.listByCompany'),
		listByDebtor: op('departments.listByDebtor'),
		update: op('departments.update'),
	},
	documentFolders: {
		list: op('documentFolders.list'),
	},
	documentTypes: {
		list: op('documentTypes.list'),
	},
	documents: {
		upload: op('documents.upload'),
	},
	employeeTemplates: {
		listByCompany: op('employeeTemplates.listByCompany'),
	},
	employees: {
		create: op('employees.create'),
		get: op('employees.get'),
		listByCompany: op('employees.listByCompany'),
		listByPayrollRun: op('employees.listByPayrollRun'),
	},
	employments: {
		clearEndOfService: op('employments.clearEndOfService'),
		create: op('employments.create'),
		delete: op('employments.delete'),
		get: op('employments.get'),
		listByCompany: op('employments.listByCompany'),
		update: op('employments.update'),
	},
	extraFieldSettings: {
		listByCompany: op('extraFieldSettings.listByCompany'),
	},
	extraFields: {
		listByCompany: op('extraFields.listByCompany'),
	},
	fixedHours: {
		create: op('fixedHours.create'),
		listByEmployee: op('fixedHours.listByEmployee'),
		update: op('fixedHours.update'),
	},
	fixedWageComponents: {
		create: op('fixedWageComponents.create'),
		listCompany: op('fixedWageComponents.listCompany'),
		listEmployees: op('fixedWageComponents.listEmployees'),
		update: op('fixedWageComponents.update'),
	},
	functions: {
		listByCompany: op('functions.listByCompany'),
		listByDebtor: op('functions.listByDebtor'),
		update: op('functions.update'),
	},
	hourCodes: {
		listByCompany: op('hourCodes.listByCompany'),
	},
	hours: {
		delete: op('hours.delete'),
	},
	labourAgreementSettings: {
		listByCompany: op('labourAgreementSettings.listByCompany'),
	},
	leaveBalances: {
		listByCompany: op('leaveBalances.listByCompany'),
	},
	leaveGroups: {
		listByCompany: op('leaveGroups.listByCompany'),
	},
	leaveRequests: {
		create: op('leaveRequests.create'),
		delete: op('leaveRequests.delete'),
		listByCompany: op('leaveRequests.listByCompany'),
	},
	managers: {
		listByCompany: op('managers.listByCompany'),
		listByDebtor: op('managers.listByDebtor'),
		update: op('managers.update'),
	},
	parentalLeave: {
		listByCompany: op('parentalLeave.listByCompany'),
	},
	partners: {
		listByCompany: op('partners.listByCompany'),
	},
	payrollRuns: {
		listByCompany: op('payrollRuns.listByCompany'),
	},
	payrollWorkflows: {
		get: op('payrollWorkflows.get'),
	},
	pensionExports: {
		listByCompany: op('pensionExports.listByCompany'),
	},
	periods: {
		getCurrent: op('periods.getCurrent'),
	},
	personalInfo: {
		listByCompany: op('personalInfo.listByCompany'),
		update: op('personalInfo.update'),
	},
	privateInfo: {
		listByCompany: op('privateInfo.listByCompany'),
		updateSocialSecurityNumber: op('privateInfo.updateSocialSecurityNumber'),
	},
	salaries: {
		create: op('salaries.create'),
		listByCompany: op('salaries.listByCompany'),
	},
	salaryTables: {
		getContent: op('salaryTables.getContent'),
		listByCompany: op('salaryTables.listByCompany'),
		listVersions: op('salaryTables.listVersions'),
	},
	schedules: {
		create: op('schedules.create'),
		listCompany: op('schedules.listCompany'),
		listEmployees: op('schedules.listEmployees'),
	},
	subscriptions: {
		get: op('subscriptions.get'),
	},
	svwSettings: {
		create: op('svwSettings.create'),
		getCompany: op('svwSettings.getCompany'),
		listEmployees: op('svwSettings.listEmployees'),
	},
	userAccounts: {
		getCurrent: op('userAccounts.getCurrent'),
		listEmployees: op('userAccounts.listEmployees'),
		listManagers: op('userAccounts.listManagers'),
	},
	variableDays: {
		create: op('variableDays.create'),
		listByEmployee: op('variableDays.listByEmployee'),
	},
	variableHours: {
		create: op('variableHours.create'),
		listByEmployee: op('variableHours.listByEmployee'),
		update: op('variableHours.update'),
	},
	variableWageComponents: {
		create: op('variableWageComponents.create'),
		createMany: op('variableWageComponents.createMany'),
		listCompany: op('variableWageComponents.listCompany'),
		listEmployees: op('variableWageComponents.listEmployees'),
		update: op('variableWageComponents.update'),
	},
	wageComponents: {
		delete: op('wageComponents.delete'),
	},
	wageModels: {
		listByCompany: op('wageModels.listByCompany'),
	},
	wageTaxSettings: {
		create: op('wageTaxSettings.create'),
		listByCompany: op('wageTaxSettings.listByCompany'),
	},
	wageTaxes: {
		listByCompany: op('wageTaxes.listByCompany'),
	},
	workCosts: {
		listByCompany: op('workCosts.listByCompany'),
	},
} as const;

export const nmbrsEndpointSchemas = {
	'absenceManagers.listByDebtor': nmbrsSchemaEntry(
		'absenceManagers.listByDebtor',
	),
	'absenceRegistrations.create': nmbrsSchemaEntry(
		'absenceRegistrations.create',
	),
	'absenceRegistrations.update': nmbrsSchemaEntry(
		'absenceRegistrations.update',
	),
	'absences.create': nmbrsSchemaEntry('absences.create'),
	'absences.listByCompany': nmbrsSchemaEntry('absences.listByCompany'),
	'accountantContacts.getByDebtor': nmbrsSchemaEntry(
		'accountantContacts.getByDebtor',
	),
	'addresses.create': nmbrsSchemaEntry('addresses.create'),
	'addresses.listCompany': nmbrsSchemaEntry('addresses.listCompany'),
	'addresses.listEmployees': nmbrsSchemaEntry('addresses.listEmployees'),
	'bankAccounts.create': nmbrsSchemaEntry('bankAccounts.create'),
	'bankAccounts.listCompany': nmbrsSchemaEntry('bankAccounts.listCompany'),
	'bankAccounts.listEmployees': nmbrsSchemaEntry('bankAccounts.listEmployees'),
	'bankAccounts.update': nmbrsSchemaEntry('bankAccounts.update'),
	'children.listByCompany': nmbrsSchemaEntry('children.listByCompany'),
	'companies.list': nmbrsSchemaEntry('companies.list'),
	'companies.listByDebtor': nmbrsSchemaEntry('companies.listByDebtor'),
	'companyCars.listByCompany': nmbrsSchemaEntry('companyCars.listByCompany'),
	'contactPersons.listByCompany': nmbrsSchemaEntry(
		'contactPersons.listByCompany',
	),
	'contracts.create': nmbrsSchemaEntry('contracts.create'),
	'contracts.delete': nmbrsSchemaEntry('contracts.delete'),
	'contracts.listByCompany': nmbrsSchemaEntry('contracts.listByCompany'),
	'contracts.update': nmbrsSchemaEntry('contracts.update'),
	'costCenters.listByCompany': nmbrsSchemaEntry('costCenters.listByCompany'),
	'costCenters.listCompany': nmbrsSchemaEntry('costCenters.listCompany'),
	'costCenters.update': nmbrsSchemaEntry('costCenters.update'),
	'costPerHour.listByCompany': nmbrsSchemaEntry('costPerHour.listByCompany'),
	'costUnits.listByCompany': nmbrsSchemaEntry('costUnits.listByCompany'),
	'countries.list': nmbrsSchemaEntry('countries.list'),
	'days.create': nmbrsSchemaEntry('days.create'),
	'days.listByEmployee': nmbrsSchemaEntry('days.listByEmployee'),
	'debtors.get': nmbrsSchemaEntry('debtors.get'),
	'debtors.list': nmbrsSchemaEntry('debtors.list'),
	'debtors.listByDebtor': nmbrsSchemaEntry('debtors.listByDebtor'),
	'departments.listByCompany': nmbrsSchemaEntry('departments.listByCompany'),
	'departments.listByDebtor': nmbrsSchemaEntry('departments.listByDebtor'),
	'departments.update': nmbrsSchemaEntry('departments.update'),
	'documentFolders.list': nmbrsSchemaEntry('documentFolders.list'),
	'documentTypes.list': nmbrsSchemaEntry('documentTypes.list'),
	'documents.upload': nmbrsSchemaEntry('documents.upload'),
	'employeeTemplates.listByCompany': nmbrsSchemaEntry(
		'employeeTemplates.listByCompany',
	),
	'employees.create': nmbrsSchemaEntry('employees.create'),
	'employees.get': nmbrsSchemaEntry('employees.get'),
	'employees.listByCompany': nmbrsSchemaEntry('employees.listByCompany'),
	'employees.listByPayrollRun': nmbrsSchemaEntry('employees.listByPayrollRun'),
	'employments.clearEndOfService': nmbrsSchemaEntry(
		'employments.clearEndOfService',
	),
	'employments.create': nmbrsSchemaEntry('employments.create'),
	'employments.delete': nmbrsSchemaEntry('employments.delete'),
	'employments.get': nmbrsSchemaEntry('employments.get'),
	'employments.listByCompany': nmbrsSchemaEntry('employments.listByCompany'),
	'employments.update': nmbrsSchemaEntry('employments.update'),
	'extraFieldSettings.listByCompany': nmbrsSchemaEntry(
		'extraFieldSettings.listByCompany',
	),
	'extraFields.listByCompany': nmbrsSchemaEntry('extraFields.listByCompany'),
	'fixedHours.create': nmbrsSchemaEntry('fixedHours.create'),
	'fixedHours.listByEmployee': nmbrsSchemaEntry('fixedHours.listByEmployee'),
	'fixedHours.update': nmbrsSchemaEntry('fixedHours.update'),
	'fixedWageComponents.create': nmbrsSchemaEntry('fixedWageComponents.create'),
	'fixedWageComponents.listCompany': nmbrsSchemaEntry(
		'fixedWageComponents.listCompany',
	),
	'fixedWageComponents.listEmployees': nmbrsSchemaEntry(
		'fixedWageComponents.listEmployees',
	),
	'fixedWageComponents.update': nmbrsSchemaEntry('fixedWageComponents.update'),
	'functions.listByCompany': nmbrsSchemaEntry('functions.listByCompany'),
	'functions.listByDebtor': nmbrsSchemaEntry('functions.listByDebtor'),
	'functions.update': nmbrsSchemaEntry('functions.update'),
	'hourCodes.listByCompany': nmbrsSchemaEntry('hourCodes.listByCompany'),
	'hours.delete': nmbrsSchemaEntry('hours.delete'),
	'labourAgreementSettings.listByCompany': nmbrsSchemaEntry(
		'labourAgreementSettings.listByCompany',
	),
	'leaveBalances.listByCompany': nmbrsSchemaEntry(
		'leaveBalances.listByCompany',
	),
	'leaveGroups.listByCompany': nmbrsSchemaEntry('leaveGroups.listByCompany'),
	'leaveRequests.create': nmbrsSchemaEntry('leaveRequests.create'),
	'leaveRequests.delete': nmbrsSchemaEntry('leaveRequests.delete'),
	'leaveRequests.listByCompany': nmbrsSchemaEntry(
		'leaveRequests.listByCompany',
	),
	'managers.listByCompany': nmbrsSchemaEntry('managers.listByCompany'),
	'managers.listByDebtor': nmbrsSchemaEntry('managers.listByDebtor'),
	'managers.update': nmbrsSchemaEntry('managers.update'),
	'parentalLeave.listByCompany': nmbrsSchemaEntry(
		'parentalLeave.listByCompany',
	),
	'partners.listByCompany': nmbrsSchemaEntry('partners.listByCompany'),
	'payrollRuns.listByCompany': nmbrsSchemaEntry('payrollRuns.listByCompany'),
	'payrollWorkflows.get': nmbrsSchemaEntry('payrollWorkflows.get'),
	'pensionExports.listByCompany': nmbrsSchemaEntry(
		'pensionExports.listByCompany',
	),
	'periods.getCurrent': nmbrsSchemaEntry('periods.getCurrent'),
	'personalInfo.listByCompany': nmbrsSchemaEntry('personalInfo.listByCompany'),
	'personalInfo.update': nmbrsSchemaEntry('personalInfo.update'),
	'privateInfo.listByCompany': nmbrsSchemaEntry('privateInfo.listByCompany'),
	'privateInfo.updateSocialSecurityNumber': nmbrsSchemaEntry(
		'privateInfo.updateSocialSecurityNumber',
	),
	'salaries.create': nmbrsSchemaEntry('salaries.create'),
	'salaries.listByCompany': nmbrsSchemaEntry('salaries.listByCompany'),
	'salaryTables.getContent': nmbrsSchemaEntry('salaryTables.getContent'),
	'salaryTables.listByCompany': nmbrsSchemaEntry('salaryTables.listByCompany'),
	'salaryTables.listVersions': nmbrsSchemaEntry('salaryTables.listVersions'),
	'schedules.create': nmbrsSchemaEntry('schedules.create'),
	'schedules.listCompany': nmbrsSchemaEntry('schedules.listCompany'),
	'schedules.listEmployees': nmbrsSchemaEntry('schedules.listEmployees'),
	'subscriptions.get': nmbrsSchemaEntry('subscriptions.get'),
	'svwSettings.create': nmbrsSchemaEntry('svwSettings.create'),
	'svwSettings.getCompany': nmbrsSchemaEntry('svwSettings.getCompany'),
	'svwSettings.listEmployees': nmbrsSchemaEntry('svwSettings.listEmployees'),
	'userAccounts.getCurrent': nmbrsSchemaEntry('userAccounts.getCurrent'),
	'userAccounts.listEmployees': nmbrsSchemaEntry('userAccounts.listEmployees'),
	'userAccounts.listManagers': nmbrsSchemaEntry('userAccounts.listManagers'),
	'variableDays.create': nmbrsSchemaEntry('variableDays.create'),
	'variableDays.listByEmployee': nmbrsSchemaEntry(
		'variableDays.listByEmployee',
	),
	'variableHours.create': nmbrsSchemaEntry('variableHours.create'),
	'variableHours.listByEmployee': nmbrsSchemaEntry(
		'variableHours.listByEmployee',
	),
	'variableHours.update': nmbrsSchemaEntry('variableHours.update'),
	'variableWageComponents.create': nmbrsSchemaEntry(
		'variableWageComponents.create',
	),
	'variableWageComponents.createMany': nmbrsSchemaEntry(
		'variableWageComponents.createMany',
	),
	'variableWageComponents.listCompany': nmbrsSchemaEntry(
		'variableWageComponents.listCompany',
	),
	'variableWageComponents.listEmployees': nmbrsSchemaEntry(
		'variableWageComponents.listEmployees',
	),
	'variableWageComponents.update': nmbrsSchemaEntry(
		'variableWageComponents.update',
	),
	'wageComponents.delete': nmbrsSchemaEntry('wageComponents.delete'),
	'wageModels.listByCompany': nmbrsSchemaEntry('wageModels.listByCompany'),
	'wageTaxSettings.create': nmbrsSchemaEntry('wageTaxSettings.create'),
	'wageTaxSettings.listByCompany': nmbrsSchemaEntry(
		'wageTaxSettings.listByCompany',
	),
	'wageTaxes.listByCompany': nmbrsSchemaEntry('wageTaxes.listByCompany'),
	'workCosts.listByCompany': nmbrsSchemaEntry('workCosts.listByCompany'),
} satisfies RequiredPluginEndpointSchemas<typeof nmbrsEndpointsNested>;

export const nmbrsEndpointMeta = {
	'absenceManagers.listByDebtor': {
		riskLevel: 'read',
		description: 'Get list of all absence case managers of a specific debtor.',
	},
	'absenceRegistrations.create': {
		riskLevel: 'destructive',
		description:
			'Add a new absence registration to an existing open absence dossier (partial recovery). When the absence percentage changes (e.g. from 100% to 50%), a new registration is added within the dossier and the previously active registration is closed automatically. Only registration-level data (start date, registration date, percentage, remark) is set here; dossier-level data (file type, case manager, task, cause, mobility issues) is set once when the dossier is created via POST /api/companies/{companyId}/employees/{employeeId}/absences. The returned absenceId matches absenceId in the employeeAbsences array of GET /api/companies/{companyId}/employees/absences. Use a percentage greater than 0; for full recovery (0%) use the recovery endpoint instead. remark must not contain medical information.',
	},
	'absenceRegistrations.update': {
		riskLevel: 'destructive',
		description:
			'Update an active absence registration within an open absence dossier. Two use cases, distinguished by whether endDate and registrationEndDate are filled: 1. In-place correction — update fields (e.g. percentage, remark, dates) on the currently active registration without closing it. Leave endDate and registrationEndDate null. 2. Full recovery — close the active registration and seal the absence case. Provide both endDate (last day of absence) and registrationEndDate (reporting date) together. The percentage is preserved; e.g. a 50% registration stays at 50% in the historical record. When closing, endDate and registrationEndDate must both be provided; providing only one returns 400 with invalid-params. endDate must be on or after startDate. percentage must be greater than 0. The absenceId path parameter matches absenceId in the employeeAbsences array of GET /api/companies/{companyId}/employees/absences.',
	},
	'absences.create': {
		riskLevel: 'destructive',
		description:
			'Create an employee absence: opens a new absence dossier and records the first absence registration. Covers both legacy Absence_Insert and Absence2_Insert operations. The returned absenceDossierId matches absenceDossierId on dossiers in GET /api/companies/{companyId}/employees/absences. The returned absenceId matches absenceId in the employeeAbsences array of that GET response. remark must not contain medical information. The first workflow action in Nmbrs is applied by default; selecting a task is out of scope for this API.',
	},
	'absences.listByCompany': {
		riskLevel: 'read',
		description:
			'Get absences (sickness) history of all employees within a company.',
	},
	'accountantContacts.getByDebtor': {
		riskLevel: 'read',
		description:
			'Get list of all accountant contact persons set to the debtor.',
	},
	'addresses.create': {
		riskLevel: 'destructive',
		description:
			'Update the address of a specific employee. A new address entry will be created in Nmbrs.',
	},
	'addresses.listCompany': {
		riskLevel: 'read',
		description: 'Get addresses history for a company.',
	},
	'addresses.listEmployees': {
		riskLevel: 'read',
		description:
			'Get addresses from all employees of a company. For each employee, this call returns the mutation history.',
	},
	'bankAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a new bank account for a specific employee for the current period.',
	},
	'bankAccounts.listCompany': {
		riskLevel: 'read',
		description: 'Get bank accounts history for a company.',
	},
	'bankAccounts.listEmployees': {
		riskLevel: 'read',
		description:
			'Get bank accounts from all employees of a company. For each employee, this call returns the bank account history.',
	},
	'bankAccounts.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing employee bank account. Only the provided fields will be updated.',
	},
	'children.listByCompany': {
		riskLevel: 'read',
		description:
			'Get employees children settings. Reflects the current settings of the employee(s).',
	},
	'companies.list': {
		riskLevel: 'read',
		description: 'Get list of companies the user has access to.',
	},
	'companies.listByDebtor': {
		riskLevel: 'read',
		description: 'Get companies inside the provided debtor.',
	},
	'companyCars.listByCompany': {
		riskLevel: 'read',
		description:
			'Get lease car data for employees of a company. For each employee, this call returns the mutation history.',
	},
	'contactPersons.listByCompany': {
		riskLevel: 'read',
		description:
			"Get the contact persons set for a company. There's no history on these values.",
	},
	'contracts.create': {
		riskLevel: 'destructive',
		description: 'Create a new contract for a specific employee.',
	},
	'contracts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific contract linked to an employee. The contract is permanently removed and cannot be recovered.',
	},
	'contracts.listByCompany': {
		riskLevel: 'read',
		description:
			'Get contracts from all employees of a company. For each employee, this call returns the mutation history.',
	},
	'contracts.update': {
		riskLevel: 'destructive',
		description: 'Update an existent contract for a specific employee.',
	},
	'costCenters.listByCompany': {
		riskLevel: 'read',
		description:
			'Get cost centers from all employees of a company. For each employee, this call returns the cost center history.',
	},
	'costCenters.listCompany': {
		riskLevel: 'read',
		description: 'Get cost centers available in a company.',
	},
	'costCenters.update': {
		riskLevel: 'write',
		description: "Update employee's cost center object.",
	},
	'costPerHour.listByCompany': {
		riskLevel: 'read',
		description: 'Get the estimated cost per hour of employees.',
	},
	'costUnits.listByCompany': {
		riskLevel: 'read',
		description: 'Get company cost units.',
	},
	'countries.list': {
		riskLevel: 'read',
		description: 'Get list of all countries according to ISO standard.',
	},
	'days.create': {
		riskLevel: 'destructive',
		description: 'Create fixed worked days for an employee.',
	},
	'days.listByEmployee': {
		riskLevel: 'read',
		description: 'Get fixed days of an employee.',
	},
	'debtors.get': {
		riskLevel: 'read',
		description: 'Get debtor info.',
	},
	'debtors.list': {
		riskLevel: 'read',
		description:
			'Get list of debtors the user has access to. On business environments, only one debtor is present.',
	},
	'debtors.listByDebtor': {
		riskLevel: 'read',
		description: 'Get list of all debtor tags added to the debtor.',
	},
	'departments.listByCompany': {
		riskLevel: 'read',
		description:
			'Get departments from all employees of a company. For each employee, this call returns the mutation history.',
	},
	'departments.listByDebtor': {
		riskLevel: 'read',
		description: 'Get list of all departments of a specific debtor.',
	},
	'departments.update': {
		riskLevel: 'write',
		description:
			'Update the department of a specific employee. Each employee can have only one department at a time.',
	},
	'documentFolders.list': {
		riskLevel: 'read',
		description:
			'Get available document folders of employee documents. Document folders are the same for all employees within the same company.',
	},
	'documentTypes.list': {
		riskLevel: 'read',
		description:
			'Get available document types for employee documents. Document types are the same for all employees within the same company.',
	},
	'documents.upload': {
		riskLevel: 'destructive',
		description: 'Upload employee document.',
	},
	'employeeTemplates.listByCompany': {
		riskLevel: 'read',
		description: 'Get available default employee templates by company.',
	},
	'employees.create': {
		riskLevel: 'destructive',
		description:
			'Create a new employee in a company. Using this call, you can create an employee with personal information added to the employee. An employeeId will be returned and can be used to update other employee endpoints as contracts, schedule, salary, etc.',
	},
	'employees.get': {
		riskLevel: 'read',
		description:
			'Get detailed information about a specific employee. The data returned is detailed and refers to the latest entry on current period of the company.',
	},
	'employees.listByCompany': {
		riskLevel: 'read',
		description:
			'Get list of all employees from a company. Returns the current period data of each employee. Useful to map the employees available.',
	},
	'employees.listByPayrollRun': {
		riskLevel: 'read',
		description:
			'Get the employees that are processed in a specific payroll run.',
	},
	'employments.clearEndOfService': {
		riskLevel: 'destructive',
		description:
			'Remove the end of service date and end of contract reason from a specific employment, reopening the employment as active. SOAP equivalent: Service_RemoveOutService.',
	},
	'employments.create': {
		riskLevel: 'destructive',
		description: 'Create a new employment for the employee.',
	},
	'employments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes an employment for the specified employee. The employment must exist and belong to the given employee; otherwise the request returns 404. Deleted employments cannot be recovered.',
	},
	'employments.get': {
		riskLevel: 'read',
		description:
			'Get the available end of contract reasons per the year provided.',
	},
	'employments.listByCompany': {
		riskLevel: 'read',
		description: 'Get employments from all employees of a company.',
	},
	'employments.update': {
		riskLevel: 'destructive',
		description:
			"Update the seniority date of an employee's employment object or the End of Service date and Reason.",
	},
	'extraFieldSettings.listByCompany': {
		riskLevel: 'read',
		description: "Get a company's extra field settings.",
	},
	'extraFields.listByCompany': {
		riskLevel: 'read',
		description:
			'Get employees extra fields from a company. Filter by extra field id.',
	},
	'fixedHours.create': {
		riskLevel: 'destructive',
		description:
			'Create fixed hours into an employee. The fixed hours components are applied to the period they are created and to further periods until the end year and end period is specified. For example, if the employee has some kind of travel allowance that must be on his payslip every period, it can be created as a fixed hour.',
	},
	'fixedHours.listByEmployee': {
		riskLevel: 'read',
		description:
			'Get fixed hour components of an employee. The fixed hours components are applied to the period they are added into and to further periods until the end year and end period is specified. For example, if the employee has some kind of travel allowance that must be on his payslip every period, it can be added as a fixed hour.',
	},
	'fixedHours.update': {
		riskLevel: 'destructive',
		description: 'Update an employee fixed hours component.',
	},
	'fixedWageComponents.create': {
		riskLevel: 'destructive',
		description: 'Create a new fixed wage component for a specific employee.',
	},
	'fixedWageComponents.listCompany': {
		riskLevel: 'read',
		description: 'Get fixed wagecomponents for the chosen company.',
	},
	'fixedWageComponents.listEmployees': {
		riskLevel: 'read',
		description:
			'Get Fixed Wage components from all employees of a company for a period.',
	},
	'fixedWageComponents.update': {
		riskLevel: 'destructive',
		description: 'Update fixed wage component for a specific employee.',
	},
	'functions.listByCompany': {
		riskLevel: 'read',
		description:
			'Get functions from all employees of a company. For each employee, this call returns the mutation history.',
	},
	'functions.listByDebtor': {
		riskLevel: 'read',
		description: 'Get list of all functions of a specific debtor.',
	},
	'functions.update': {
		riskLevel: 'write',
		description:
			'Update the function of a specific employee. Each employee can have only one function at a time.',
	},
	'hourCodes.listByCompany': {
		riskLevel: 'read',
		description:
			'Get list of hour codes available from the company. Those hour codes can be used to insert hour components on employee level. For example, if the hour code 3045 is available, you can use it to insert a Bonus to the employee.',
	},
	'hours.delete': {
		riskLevel: 'destructive',
		description: 'Delete employee hours.',
	},
	'labourAgreementSettings.listByCompany': {
		riskLevel: 'read',
		description:
			'Get labour agreement settings for employees of a company. For each employee, this call returns the mutation history.',
	},
	'leaveBalances.listByCompany': {
		riskLevel: 'read',
		description:
			'Get employees leave balances from a company. A company can have up to 4 leave groups.',
	},
	'leaveGroups.listByCompany': {
		riskLevel: 'read',
		description:
			'Get leave groups available in a company. A company can have up to 4 leave groups defined.',
	},
	'leaveRequests.create': {
		riskLevel: 'destructive',
		description:
			'Create a leave request for a specific employee, including the status of the request.',
	},
	'leaveRequests.delete': {
		riskLevel: 'destructive',
		description: 'To delete a leave request made by an employee.',
	},
	'leaveRequests.listByCompany': {
		riskLevel: 'read',
		description: 'Get leave request history of employees.',
	},
	'managers.listByCompany': {
		riskLevel: 'read',
		description:
			'Get managers from all employees of a company For each employee, this call returns the mutation history.',
	},
	'managers.listByDebtor': {
		riskLevel: 'read',
		description: 'Get list of all managers of a specific debtor.',
	},
	'managers.update': {
		riskLevel: 'write',
		description:
			'Update the managerof a specific employee. Each employee can have only one manager at a time.',
	},
	'parentalLeave.listByCompany': {
		riskLevel: 'read',
		description:
			'Retrieve the parental leave history for all employees in a company. Returns registered parental leave periods including start date, end date, and leave type. For general leave requests, use the leave requests endpoint.',
	},
	'partners.listByCompany': {
		riskLevel: 'read',
		description:
			'Get partner information for all employees of a company. When employeeId is provided, returns partner information for that employee only.',
	},
	'payrollRuns.listByCompany': {
		riskLevel: 'read',
		description:
			'Get payroll runs processed for a company within a certain year. A payroll run can span over multiple periods within the same year.',
	},
	'payrollWorkflows.get': {
		riskLevel: 'read',
		description:
			'Retrieve the payroll processing workflow of a company for a given year, including every track (payroll run, wage tax declaration, pension export, period) and the status of each action within it. Provide only the year to retrieve all periods of that year in a single call. Add a period to narrow the result to one period. If neither is provided, the current year is returned.',
	},
	'pensionExports.listByCompany': {
		riskLevel: 'read',
		description: 'Get pension exports of a company for a specific year.',
	},
	'periods.getCurrent': {
		riskLevel: 'read',
		description:
			'Get what is the current period of a company. This information is very important to know which period to send in hour components, for example.',
	},
	'personalInfo.listByCompany': {
		riskLevel: 'read',
		description:
			'Get detailed information from all employees of a company, including the historical changes.',
	},
	'personalInfo.update': {
		riskLevel: 'destructive',
		description: 'Update employee personal info (basic,birth and contact).',
	},
	'privateInfo.listByCompany': {
		riskLevel: 'read',
		description:
			'Get private information, like BSN, from all employees of a company. For each employee, this call returns the mutation history.',
	},
	'privateInfo.updateSocialSecurityNumber': {
		riskLevel: 'destructive',
		description: "Update an employee's social security number.",
	},
	'salaries.create': {
		riskLevel: 'destructive',
		description:
			'Update the salary of a specific employee. A new salary entry will be created in Nmbrs.',
	},
	'salaries.listByCompany': {
		riskLevel: 'read',
		description:
			'Get salaries from all employees of a company. For each employee, this call returns the mutation history.',
	},
	'salaryTables.getContent': {
		riskLevel: 'read',
		description:
			'Retrieve all scales for a specific salary table version linked to a company. Each scale includes its identifier, code, steps (each with step identifier and wage amounts per period).',
	},
	'salaryTables.listByCompany': {
		riskLevel: 'read',
		description: 'Get salary table settings history for a company.',
	},
	'salaryTables.listVersions': {
		riskLevel: 'read',
		description:
			'Get the version history of a salary table, as reflected in Nmbrs Payroll. Use in combination with Get salary table content to get the values of salary steps within a specific version.',
	},
	'schedules.create': {
		riskLevel: 'destructive',
		description:
			'Update the schedule of a specific employee. A new schedule entry will be created in Nmbrs.',
	},
	'schedules.listCompany': {
		riskLevel: 'read',
		description: 'Get fulltime schedules settings of a company.',
	},
	'schedules.listEmployees': {
		riskLevel: 'read',
		description:
			'Get schedules from all employees of a company. For each employee, this call returns the mutation history.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			'Get details from the subscription, status and tier purchased.',
	},
	'svwSettings.create': {
		riskLevel: 'destructive',
		description:
			'Create SVW settings of a specific employee. A new SVW settings entry will be created in Nmbrs, starting from the applied start period.',
	},
	'svwSettings.getCompany': {
		riskLevel: 'read',
		description:
			"Retrieve the company's SVW table (Dutch social insurance) settings, including sector classification, collective labour agreement (CAO) codes, and employer contribution rates for WGA, ZW, and AOF. These settings determine the employer's social insurance obligations for payroll processing.",
	},
	'svwSettings.listEmployees': {
		riskLevel: 'read',
		description: 'Get SVW settings of employees of a company.',
	},
	'userAccounts.getCurrent': {
		riskLevel: 'read',
		description: 'Get user information.',
	},
	'userAccounts.listEmployees': {
		riskLevel: 'read',
		description:
			"Get employees user accounts of the type 'employee login' in Nmbrs.",
	},
	'userAccounts.listManagers': {
		riskLevel: 'read',
		description:
			"Get managers user accounts of the type 'manager login' in Nmbrs.",
	},
	'variableDays.create': {
		riskLevel: 'destructive',
		description:
			'The variable days are applied only on the period they are added into.',
	},
	'variableDays.listByEmployee': {
		riskLevel: 'read',
		description: 'Get variable worked days per employee.',
	},
	'variableHours.create': {
		riskLevel: 'destructive',
		description:
			'Create variable hours into an employee. The variable hours components are applied only on the period they are added into.',
	},
	'variableHours.listByEmployee': {
		riskLevel: 'read',
		description:
			'Get variable hour components of an employee. The variable hours components are applied only on the period they are added into.',
	},
	'variableHours.update': {
		riskLevel: 'destructive',
		description: 'Update employee variable hours.',
	},
	'variableWageComponents.create': {
		riskLevel: 'destructive',
		description: 'Create a employee variable wage component.',
	},
	'variableWageComponents.createMany': {
		riskLevel: 'destructive',
		description:
			'Create variable wage components for one or more employees of a company in a single call. The request holds a list of employees. Each employee entry contains employeeId, periodDetails (year and period), and wageComponentItems. Every wage component in that list is created for the same period, taken from periodDetails. Every employee must belong to the company in the path. Limits: - employees and each wageComponentItems list must contain at least 1 entry. - The total number of wage components across all employees must not exceed 100. A request above this limit is rejected with 400 and nothing is created. The same employeeId may appear in more than one employee entry, for example to create components in two different periods. Each entry is processed independently and in request order. Each wage component follows the same business rules as POST /api/employees/{employeeId}/variablewagecomponent. If the employee entry fails (employee not found in the company, or invalid period), no component is created for that entry. The error is returned on the employee result and repeated on each of its wage component items. The response is 207 Multi-Status. results holds one entry per employee entry (in request order, identified by employeeIndex). Each entry holds one outcome per wage component in wageComponentItems (identified by index and the optional client-supplied reference). A created item returns variableWagecomponentId. A failed item returns error. A failed item or employee entry does not prevent the other items or entries from being processed. Partial success is possible. The whole request is rejected with 400 (and nothing is created) when the body cannot be parsed, a list is missing or empty, the 100-component limit is exceeded, or an employee entry or wage component item does not match its schema.',
	},
	'variableWageComponents.listCompany': {
		riskLevel: 'read',
		description: 'Get variable wagecomponents for the chosen company.',
	},
	'variableWageComponents.listEmployees': {
		riskLevel: 'read',
		description:
			'Get variable wagecomponents from all employees for a given period.',
	},
	'variableWageComponents.update': {
		riskLevel: 'destructive',
		description: 'Update variable wage component for a specific employee.',
	},
	'wageComponents.delete': {
		riskLevel: 'destructive',
		description: 'Delete employee wagecomponent.',
	},
	'wageModels.listByCompany': {
		riskLevel: 'read',
		description:
			'Get company wage models per period. Returns the available wage codes for employees of this company in the period consulted. If no period is used it returns the current period information.',
	},
	'wageTaxSettings.create': {
		riskLevel: 'destructive',
		description:
			"Create employee's wage tax settings. A new entry is created in Nmbrs, starting from the applied start period.",
	},
	'wageTaxSettings.listByCompany': {
		riskLevel: 'read',
		description:
			'Get wage tax settings for employees of a company For each employee, this call returns the mutation history.',
	},
	'wageTaxes.listByCompany': {
		riskLevel: 'read',
		description: 'Get wage taxes of a company for a specific year.',
	},
	'workCosts.listByCompany': {
		riskLevel: 'read',
		description:
			'Get the work-related costs scheme of a company for a specific year.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof nmbrsEndpointsNested>;
