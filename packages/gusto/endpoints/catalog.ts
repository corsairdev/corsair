// Generated with endpoints/operation-types.ts from Gusto's OpenAPI spec:
// one entry per operation in gusto-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { gustoSchemaEntry } from './openapi-schema';
import { createGustoOperation as op } from './operations';

export const gustoEndpointsNested = {
	admins: {
		list: op('admins.list'),
	},
	benefits: {
		get: op('benefits.get'),
		getRequirements: op('benefits.getRequirements'),
		list: op('benefits.list'),
	},
	companies: {
		get: op('companies.get'),
		listCustomFields: op('companies.listCustomFields'),
		update: op('companies.update'),
	},
	companyBenefits: {
		create: op('companyBenefits.create'),
		delete: op('companyBenefits.delete'),
		get: op('companyBenefits.get'),
		getContributionExclusions: op('companyBenefits.getContributionExclusions'),
		getSummary: op('companyBenefits.getSummary'),
		list: op('companyBenefits.list'),
		listEmployeeBenefits: op('companyBenefits.listEmployeeBenefits'),
		update: op('companyBenefits.update'),
		updateContributionExclusions: op(
			'companyBenefits.updateContributionExclusions',
		),
		updateEmployeeBenefits: op('companyBenefits.updateEmployeeBenefits'),
	},
	compensations: {
		create: op('compensations.create'),
		delete: op('compensations.delete'),
		get: op('compensations.get'),
		list: op('compensations.list'),
		update: op('compensations.update'),
	},
	contractorPayments: {
		get: op('contractorPayments.get'),
		list: op('contractorPayments.list'),
	},
	contractors: {
		create: op('contractors.create'),
		get: op('contractors.get'),
		list: op('contractors.list'),
		update: op('contractors.update'),
	},
	departments: {
		addPeople: op('departments.addPeople'),
		create: op('departments.create'),
		delete: op('departments.delete'),
		get: op('departments.get'),
		list: op('departments.list'),
		removePeople: op('departments.removePeople'),
		update: op('departments.update'),
	},
	earningTypes: {
		create: op('earningTypes.create'),
		deactivate: op('earningTypes.deactivate'),
		list: op('earningTypes.list'),
		update: op('earningTypes.update'),
	},
	employeeBenefits: {
		create: op('employeeBenefits.create'),
		delete: op('employeeBenefits.delete'),
		get: op('employeeBenefits.get'),
		list: op('employeeBenefits.list'),
		update: op('employeeBenefits.update'),
	},
	employees: {
		create: op('employees.create'),
		delete: op('employees.delete'),
		get: op('employees.get'),
		getEmploymentHistory: op('employees.getEmploymentHistory'),
		list: op('employees.list'),
		listCustomFields: op('employees.listCustomFields'),
		listTimeOffActivities: op('employees.listTimeOffActivities'),
		update: op('employees.update'),
	},
	garnishments: {
		create: op('garnishments.create'),
		get: op('garnishments.get'),
		getChildSupportData: op('garnishments.getChildSupportData'),
		list: op('garnishments.list'),
		update: op('garnishments.update'),
	},
	homeAddresses: {
		create: op('homeAddresses.create'),
		delete: op('homeAddresses.delete'),
		get: op('homeAddresses.get'),
		list: op('homeAddresses.list'),
		update: op('homeAddresses.update'),
	},
	locations: {
		create: op('locations.create'),
		get: op('locations.get'),
		list: op('locations.list'),
		listMinimumWages: op('locations.listMinimumWages'),
		update: op('locations.update'),
	},
	notifications: {
		list: op('notifications.list'),
	},
	payPeriods: {
		list: op('payPeriods.list'),
		listUnprocessedTermination: op('payPeriods.listUnprocessedTermination'),
	},
	paySchedules: {
		get: op('paySchedules.get'),
		list: op('paySchedules.list'),
		listAssignments: op('paySchedules.listAssignments'),
	},
	payrollSyncs: {
		create: op('payrollSyncs.create'),
		get: op('payrollSyncs.get'),
	},
	payrolls: {
		calculateAccruingTimeOff: op('payrolls.calculateAccruingTimeOff'),
		get: op('payrolls.get'),
		list: op('payrolls.list'),
		listBlockers: op('payrolls.listBlockers'),
		prepare: op('payrolls.prepare'),
		update: op('payrolls.update'),
	},
	recurringReimbursements: {
		create: op('recurringReimbursements.create'),
		delete: op('recurringReimbursements.delete'),
		get: op('recurringReimbursements.get'),
		list: op('recurringReimbursements.list'),
		update: op('recurringReimbursements.update'),
	},
	rehires: {
		create: op('rehires.create'),
		delete: op('rehires.delete'),
		get: op('rehires.get'),
		update: op('rehires.update'),
	},
	reports: {
		createGeneralLedger: op('reports.createGeneralLedger'),
		get: op('reports.get'),
	},
	salaryEstimates: {
		accept: op('salaryEstimates.accept'),
		create: op('salaryEstimates.create'),
		get: op('salaryEstimates.get'),
		update: op('salaryEstimates.update'),
	},
	section603Statuses: {
		create: op('section603Statuses.create'),
		get: op('section603Statuses.get'),
		list: op('section603Statuses.list'),
		update: op('section603Statuses.update'),
	},
	terminations: {
		create: op('terminations.create'),
		delete: op('terminations.delete'),
		get: op('terminations.get'),
		list: op('terminations.list'),
		update: op('terminations.update'),
	},
	timeOffPolicies: {
		addEmployees: op('timeOffPolicies.addEmployees'),
		get: op('timeOffPolicies.get'),
		list: op('timeOffPolicies.list'),
	},
	timeOffRequests: {
		list: op('timeOffRequests.list'),
	},
	timeSheetBatches: {
		create: op('timeSheetBatches.create'),
		get: op('timeSheetBatches.get'),
	},
	timeSheets: {
		create: op('timeSheets.create'),
		delete: op('timeSheets.delete'),
		get: op('timeSheets.get'),
		list: op('timeSheets.list'),
		update: op('timeSheets.update'),
	},
	tokenInfo: {
		get: op('tokenInfo.get'),
	},
	workAddresses: {
		create: op('workAddresses.create'),
		delete: op('workAddresses.delete'),
		get: op('workAddresses.get'),
		list: op('workAddresses.list'),
		update: op('workAddresses.update'),
	},
	ytdBenefitAmounts: {
		create: op('ytdBenefitAmounts.create'),
		list: op('ytdBenefitAmounts.list'),
	},
} as const;

export const gustoEndpointSchemas = {
	'admins.list': gustoSchemaEntry('admins.list'),
	'benefits.get': gustoSchemaEntry('benefits.get'),
	'benefits.getRequirements': gustoSchemaEntry('benefits.getRequirements'),
	'benefits.list': gustoSchemaEntry('benefits.list'),
	'companies.get': gustoSchemaEntry('companies.get'),
	'companies.listCustomFields': gustoSchemaEntry('companies.listCustomFields'),
	'companies.update': gustoSchemaEntry('companies.update'),
	'companyBenefits.create': gustoSchemaEntry('companyBenefits.create'),
	'companyBenefits.delete': gustoSchemaEntry('companyBenefits.delete'),
	'companyBenefits.get': gustoSchemaEntry('companyBenefits.get'),
	'companyBenefits.getContributionExclusions': gustoSchemaEntry(
		'companyBenefits.getContributionExclusions',
	),
	'companyBenefits.getSummary': gustoSchemaEntry('companyBenefits.getSummary'),
	'companyBenefits.list': gustoSchemaEntry('companyBenefits.list'),
	'companyBenefits.listEmployeeBenefits': gustoSchemaEntry(
		'companyBenefits.listEmployeeBenefits',
	),
	'companyBenefits.update': gustoSchemaEntry('companyBenefits.update'),
	'companyBenefits.updateContributionExclusions': gustoSchemaEntry(
		'companyBenefits.updateContributionExclusions',
	),
	'companyBenefits.updateEmployeeBenefits': gustoSchemaEntry(
		'companyBenefits.updateEmployeeBenefits',
	),
	'compensations.create': gustoSchemaEntry('compensations.create'),
	'compensations.delete': gustoSchemaEntry('compensations.delete'),
	'compensations.get': gustoSchemaEntry('compensations.get'),
	'compensations.list': gustoSchemaEntry('compensations.list'),
	'compensations.update': gustoSchemaEntry('compensations.update'),
	'contractorPayments.get': gustoSchemaEntry('contractorPayments.get'),
	'contractorPayments.list': gustoSchemaEntry('contractorPayments.list'),
	'contractors.create': gustoSchemaEntry('contractors.create'),
	'contractors.get': gustoSchemaEntry('contractors.get'),
	'contractors.list': gustoSchemaEntry('contractors.list'),
	'contractors.update': gustoSchemaEntry('contractors.update'),
	'departments.addPeople': gustoSchemaEntry('departments.addPeople'),
	'departments.create': gustoSchemaEntry('departments.create'),
	'departments.delete': gustoSchemaEntry('departments.delete'),
	'departments.get': gustoSchemaEntry('departments.get'),
	'departments.list': gustoSchemaEntry('departments.list'),
	'departments.removePeople': gustoSchemaEntry('departments.removePeople'),
	'departments.update': gustoSchemaEntry('departments.update'),
	'earningTypes.create': gustoSchemaEntry('earningTypes.create'),
	'earningTypes.deactivate': gustoSchemaEntry('earningTypes.deactivate'),
	'earningTypes.list': gustoSchemaEntry('earningTypes.list'),
	'earningTypes.update': gustoSchemaEntry('earningTypes.update'),
	'employeeBenefits.create': gustoSchemaEntry('employeeBenefits.create'),
	'employeeBenefits.delete': gustoSchemaEntry('employeeBenefits.delete'),
	'employeeBenefits.get': gustoSchemaEntry('employeeBenefits.get'),
	'employeeBenefits.list': gustoSchemaEntry('employeeBenefits.list'),
	'employeeBenefits.update': gustoSchemaEntry('employeeBenefits.update'),
	'employees.create': gustoSchemaEntry('employees.create'),
	'employees.delete': gustoSchemaEntry('employees.delete'),
	'employees.get': gustoSchemaEntry('employees.get'),
	'employees.getEmploymentHistory': gustoSchemaEntry(
		'employees.getEmploymentHistory',
	),
	'employees.list': gustoSchemaEntry('employees.list'),
	'employees.listCustomFields': gustoSchemaEntry('employees.listCustomFields'),
	'employees.listTimeOffActivities': gustoSchemaEntry(
		'employees.listTimeOffActivities',
	),
	'employees.update': gustoSchemaEntry('employees.update'),
	'garnishments.create': gustoSchemaEntry('garnishments.create'),
	'garnishments.get': gustoSchemaEntry('garnishments.get'),
	'garnishments.getChildSupportData': gustoSchemaEntry(
		'garnishments.getChildSupportData',
	),
	'garnishments.list': gustoSchemaEntry('garnishments.list'),
	'garnishments.update': gustoSchemaEntry('garnishments.update'),
	'homeAddresses.create': gustoSchemaEntry('homeAddresses.create'),
	'homeAddresses.delete': gustoSchemaEntry('homeAddresses.delete'),
	'homeAddresses.get': gustoSchemaEntry('homeAddresses.get'),
	'homeAddresses.list': gustoSchemaEntry('homeAddresses.list'),
	'homeAddresses.update': gustoSchemaEntry('homeAddresses.update'),
	'locations.create': gustoSchemaEntry('locations.create'),
	'locations.get': gustoSchemaEntry('locations.get'),
	'locations.list': gustoSchemaEntry('locations.list'),
	'locations.listMinimumWages': gustoSchemaEntry('locations.listMinimumWages'),
	'locations.update': gustoSchemaEntry('locations.update'),
	'notifications.list': gustoSchemaEntry('notifications.list'),
	'payPeriods.list': gustoSchemaEntry('payPeriods.list'),
	'payPeriods.listUnprocessedTermination': gustoSchemaEntry(
		'payPeriods.listUnprocessedTermination',
	),
	'paySchedules.get': gustoSchemaEntry('paySchedules.get'),
	'paySchedules.list': gustoSchemaEntry('paySchedules.list'),
	'paySchedules.listAssignments': gustoSchemaEntry(
		'paySchedules.listAssignments',
	),
	'payrollSyncs.create': gustoSchemaEntry('payrollSyncs.create'),
	'payrollSyncs.get': gustoSchemaEntry('payrollSyncs.get'),
	'payrolls.calculateAccruingTimeOff': gustoSchemaEntry(
		'payrolls.calculateAccruingTimeOff',
	),
	'payrolls.get': gustoSchemaEntry('payrolls.get'),
	'payrolls.list': gustoSchemaEntry('payrolls.list'),
	'payrolls.listBlockers': gustoSchemaEntry('payrolls.listBlockers'),
	'payrolls.prepare': gustoSchemaEntry('payrolls.prepare'),
	'payrolls.update': gustoSchemaEntry('payrolls.update'),
	'recurringReimbursements.create': gustoSchemaEntry(
		'recurringReimbursements.create',
	),
	'recurringReimbursements.delete': gustoSchemaEntry(
		'recurringReimbursements.delete',
	),
	'recurringReimbursements.get': gustoSchemaEntry(
		'recurringReimbursements.get',
	),
	'recurringReimbursements.list': gustoSchemaEntry(
		'recurringReimbursements.list',
	),
	'recurringReimbursements.update': gustoSchemaEntry(
		'recurringReimbursements.update',
	),
	'rehires.create': gustoSchemaEntry('rehires.create'),
	'rehires.delete': gustoSchemaEntry('rehires.delete'),
	'rehires.get': gustoSchemaEntry('rehires.get'),
	'rehires.update': gustoSchemaEntry('rehires.update'),
	'reports.createGeneralLedger': gustoSchemaEntry(
		'reports.createGeneralLedger',
	),
	'reports.get': gustoSchemaEntry('reports.get'),
	'salaryEstimates.accept': gustoSchemaEntry('salaryEstimates.accept'),
	'salaryEstimates.create': gustoSchemaEntry('salaryEstimates.create'),
	'salaryEstimates.get': gustoSchemaEntry('salaryEstimates.get'),
	'salaryEstimates.update': gustoSchemaEntry('salaryEstimates.update'),
	'section603Statuses.create': gustoSchemaEntry('section603Statuses.create'),
	'section603Statuses.get': gustoSchemaEntry('section603Statuses.get'),
	'section603Statuses.list': gustoSchemaEntry('section603Statuses.list'),
	'section603Statuses.update': gustoSchemaEntry('section603Statuses.update'),
	'terminations.create': gustoSchemaEntry('terminations.create'),
	'terminations.delete': gustoSchemaEntry('terminations.delete'),
	'terminations.get': gustoSchemaEntry('terminations.get'),
	'terminations.list': gustoSchemaEntry('terminations.list'),
	'terminations.update': gustoSchemaEntry('terminations.update'),
	'timeOffPolicies.addEmployees': gustoSchemaEntry(
		'timeOffPolicies.addEmployees',
	),
	'timeOffPolicies.get': gustoSchemaEntry('timeOffPolicies.get'),
	'timeOffPolicies.list': gustoSchemaEntry('timeOffPolicies.list'),
	'timeOffRequests.list': gustoSchemaEntry('timeOffRequests.list'),
	'timeSheetBatches.create': gustoSchemaEntry('timeSheetBatches.create'),
	'timeSheetBatches.get': gustoSchemaEntry('timeSheetBatches.get'),
	'timeSheets.create': gustoSchemaEntry('timeSheets.create'),
	'timeSheets.delete': gustoSchemaEntry('timeSheets.delete'),
	'timeSheets.get': gustoSchemaEntry('timeSheets.get'),
	'timeSheets.list': gustoSchemaEntry('timeSheets.list'),
	'timeSheets.update': gustoSchemaEntry('timeSheets.update'),
	'tokenInfo.get': gustoSchemaEntry('tokenInfo.get'),
	'workAddresses.create': gustoSchemaEntry('workAddresses.create'),
	'workAddresses.delete': gustoSchemaEntry('workAddresses.delete'),
	'workAddresses.get': gustoSchemaEntry('workAddresses.get'),
	'workAddresses.list': gustoSchemaEntry('workAddresses.list'),
	'workAddresses.update': gustoSchemaEntry('workAddresses.update'),
	'ytdBenefitAmounts.create': gustoSchemaEntry('ytdBenefitAmounts.create'),
	'ytdBenefitAmounts.list': gustoSchemaEntry('ytdBenefitAmounts.list'),
} satisfies RequiredPluginEndpointSchemas<typeof gustoEndpointsNested>;

export const gustoEndpointMeta = {
	'admins.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all the admins at a company. Gusto scope: company_admin:read.',
	},
	'benefits.get': {
		riskLevel: 'read',
		description:
			'Returns a benefit supported by Gusto. The benefit object in Gusto contains high level information about a particular benefit type and its tax considerations. When companies choose to offer a benefit, they are creating a Company Benefit object associated with a particular benefit. Gusto scope: benefits:read.',
	},
	'benefits.getRequirements': {
		riskLevel: 'read',
		description:
			'Returns the field requirements for a given benefit type. Gusto scope: benefits:read.',
	},
	'benefits.list': {
		riskLevel: 'read',
		description:
			'Returns all benefits supported by Gusto. The benefit object in Gusto contains high level information about a particular benefit type and its tax considerations. When companies choose to offer a benefit, they are creating a Company Benefit object associated with a particular benefit. Gusto scope: benefits:read.',
	},
	'companies.get': {
		riskLevel: 'read',
		description:
			"Get a company. The employees:read scope is required to return home_address and non-work locations. The company_admin:read scope is required to return primary_payroll_admin. The signatories:read scope is required to return primary_signatory. The company's full EIN is removed from the answer. Gusto scope: companies:read.",
	},
	'companies.listCustomFields': {
		riskLevel: 'read',
		description:
			'Returns a list of the custom fields of the company. Useful when you need to know the schema of custom fields for an entire company. Gusto scope: companies:read.',
	},
	'companies.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Update a company. `contractor_only` can only change from true to false: false starts onboarding the company for W-2 employees and can't be undone, so the call is rated destructive: with a permission policy set, it waits for approval. Gusto scope: companies:write.",
	},
	'companyBenefits.create': {
		riskLevel: 'write',
		description:
			'Company benefits represent the benefits that a company is offering to employees. This ties together a particular supported benefit with the company-specific information for the offering of that benefit. Note that company benefits can be deactivated only when no employees are enrolled. When the application has the `company_benefits:write:benefit_type_limited` data scope, the application can only create company benefits for benefit types that are permitted for the application. The benefit applies to no one until employees are enrolled with employeeBenefits.create, which is rated destructive. Gusto scope: company_benefits:write.',
	},
	'companyBenefits.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"The following must be true in order to delete a company benefit - There are no employee benefits associated with the company benefit - There are no payroll items associated with the company benefit - The benefit is not managed by a Partner or by Gusto (type must be 'External') When the application has the `company_benefits:write:benefit_type_limited` data scope, the application can only delete company benefits for benefit types that are permitted for the application. Gusto scope: company_benefits:write.",
	},
	'companyBenefits.get': {
		riskLevel: 'read',
		description:
			'Company benefits represent the benefits that a company is offering to employees. This ties together a particular supported benefit with the company-specific information for the offering of that benefit. Note that company benefits can be deactivated only when no employees are enrolled. When with_employee_benefits parameter with true value is passed, employee_benefits:read scope is required to return employee_benefits. Gusto scope: company_benefits:read.',
	},
	'companyBenefits.getContributionExclusions': {
		riskLevel: 'read',
		description:
			'Returns all contributions for a given company benefit and whether they are excluded or not. Currently this endpoint only works for 401-k and Roth 401-k benefit types. Gusto scope: company_benefits:read.',
	},
	'companyBenefits.getSummary': {
		riskLevel: 'read',
		description:
			'Returns summary benefit data for the requested company benefit id. Benefits containing PHI are only visible to applications with the `company_benefits:read:phi` scope. Gusto scope: company_benefits:read.',
	},
	'companyBenefits.list': {
		riskLevel: 'read',
		description:
			'Company benefits represent the benefits that a company is offering to employees. This ties together a particular supported benefit with the company-specific information for the offering of that benefit. Note that company benefits can be deactivated only when no employees are enrolled. Benefits containing PHI are only visible to applications with the `company_benefits:read:phi` scope. Gusto scope: company_benefits:read.',
	},
	'companyBenefits.listEmployeeBenefits': {
		riskLevel: 'read',
		description:
			"Employee benefits represent an employee enrolled in a particular company benefit. It includes information specific to that employee's enrollment. Returns an array of all employee benefits enrolled for this company benefit. Benefits containing PHI are only visible to applications with the `employee_benefits:read:phi` scope. Gusto scope: employee_benefits:read.",
	},
	'companyBenefits.update': {
		riskLevel: 'destructive',
		description:
			'Company benefits represent the benefits that a company is offering to employees. This ties together a particular supported benefit with the company-specific information for the offering of that benefit. Note that company benefits can be deactivated only when no employees are enrolled. When the application has the `company_benefits:write:benefit_type_limited` data scope, the application can only update company benefits for benefit types that are permitted for the application. `active: false` deactivates the benefit, which Gusto allows only once no employee is enrolled (end each enrollment with employeeBenefits first). The employer-tax and W-2 settings change how it is taxed, so the call is rated destructive: with a permission policy set, it waits for approval. Gusto scope: company_benefits:write.',
	},
	'companyBenefits.updateContributionExclusions': {
		riskLevel: 'destructive',
		description:
			'Updates contribution exclusions for a given company benefit. Currently this endpoint only works for 401-k and Roth 401-k benefit types. Gusto scope: company_benefits:write.',
	},
	'companyBenefits.updateEmployeeBenefits': {
		riskLevel: 'destructive',
		description:
			"Employee benefits represent an employee enrolled in a particular company benefit. It includes information specific to that employee's enrollment. Create or update(if the employee is already enrolled in the company benefit previously) an employee benefit for the company benefit. Benefits containing PHI are only visible to applications with the `employee_benefits:read:phi` scope. When the application has the `employee_benefits:write:benefit_type_limited` data scope, the application can only create or update employee benefits for benefit types that are permitted for the application. Gusto scope: employee_benefits:write.",
	},
	'compensations.create': {
		riskLevel: 'destructive',
		description:
			'Compensations contain information on how much is paid out for a job. Jobs may have many compensations, but only one that is active. The current compensation is the one with the most recent `effective_date`. Prerequisites Before calling this endpoint: 1. A job must exist for the employee Webhooks - `employee_job_compensation.created`: Fires when a compensation is successfully created. Gusto scope: compensations:write.',
	},
	'compensations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Compensations contain information on how much is paid out for a job. Jobs may have many compensations, but only one that is active. The current compensation is the one with the most recent `effective_date`. This endpoint deletes a compensation for a job that hasn't been processed on payroll. Webhooks - `employee_job_compensation.destroyed`: Fires when a compensation is successfully deleted. Gusto scope: compensations:write.",
	},
	'compensations.get': {
		riskLevel: 'read',
		description:
			'Compensations contain information on how much is paid out for a job. Jobs may have many compensations, but only one that is active. The current compensation is the one with the most recent `effective_date`. Gusto scope: compensations:read.',
	},
	'compensations.list': {
		riskLevel: 'read',
		description:
			'Compensations contain information on how much is paid out for a job. Jobs may have many compensations, but only one that is active. The current compensation is the one with the most recent `effective_date`. *Note: Currently the API does not support creating multiple compensations per job - creating a compensation with the same job_uuid as another will fail with a relevant error.* Use `flsa_status` to determine if an employee is eligible for overtime By default the API returns only the current compensation - use the `include` parameter to return all compensations. Gusto scope: compensations:read.',
	},
	'compensations.update': {
		riskLevel: 'destructive',
		description:
			"Compensations contain information on how much is paid out for a job. Jobs may have many compensations, but only one that is active. The current compensation is the one with the most recent `effective_date`. A compensation that has been processed on payroll can't be updated; create a new compensation to change pay going forward, or update the job to change its title. Webhooks - `employee_job_compensation.updated`: Fires when a compensation is successfully updated. Gusto scope: compensations:write.",
	},
	'contractorPayments.get': {
		riskLevel: 'read',
		description:
			'Returns a single contractor payment. Gusto scope: payrolls:read.',
	},
	'contractorPayments.list': {
		riskLevel: 'read',
		description:
			'Returns an object containing individual contractor payments, within a given time period, including totals. Results are returned in reverse chronological order (newest first). Gusto scope: payrolls:read.',
	},
	'contractors.create': {
		riskLevel: 'destructive',
		description:
			'Create an individual or business contractor. With `self_onboarding: true` Gusto emails the contractor an invitation, `file_new_hire_report: true` files a new-hire report with the state, and `wage_type` and `hourly_rate` set their pay, so the call is rated destructive: with a permission policy set, it waits for approval. Gusto scope: contractors:manage.',
	},
	'contractors.get': {
		riskLevel: 'read',
		description: 'Get a contractor. Gusto scope: contractors:read.',
	},
	'contractors.list': {
		riskLevel: 'read',
		description:
			'Get all contractors, active and inactive, individual and business, for a company. Gusto scope: contractors:read.',
	},
	'contractors.update': {
		riskLevel: 'destructive',
		description:
			"Update a contractor. Watch out when changing a contractor's type (when the contractor is finished onboarding). Specifically, changing contractor type can be dangerous since Gusto won't recognize and file two separate 1099s if they simply change from business to individual. With `self_onboarding: true` Gusto emails the contractor an invitation, `file_new_hire_report: true` files a new-hire report with the state, and `wage_type` and `hourly_rate` set their pay, so the call is rated destructive: with a permission policy set, it waits for approval. Gusto scope: contractors:write.",
	},
	'departments.addPeople': {
		riskLevel: 'write',
		description:
			'Add employees and contractors to a department. Gusto scope: departments:write.',
	},
	'departments.create': {
		riskLevel: 'write',
		description: 'Create a department. Gusto scope: departments:write.',
	},
	'departments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a department. You cannot delete a department until all employees and contractors have been removed. Gusto scope: departments:write.',
	},
	'departments.get': {
		riskLevel: 'read',
		description:
			'Get a department given the UUID. Gusto scope: departments:read.',
	},
	'departments.list': {
		riskLevel: 'read',
		description:
			'Get all of the departments for a given company with the employees and contractors assigned to that department. Gusto scope: departments:read.',
	},
	'departments.removePeople': {
		riskLevel: 'write',
		description:
			'Remove employees and contractors from a department. Gusto scope: departments:write.',
	},
	'departments.update': {
		riskLevel: 'write',
		description: 'Update a department. Gusto scope: departments:write.',
	},
	'earningTypes.create': {
		riskLevel: 'write',
		description:
			'Create a custom earning type. If an inactive earning type exists with the same name, this will reactivate it instead of creating a new one. A new earning type changes no pay until a payroll uses it. Gusto scope: payrolls:write.',
	},
	'earningTypes.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate an earning type. Gusto scope: payrolls:write.',
	},
	'earningTypes.list': {
		riskLevel: 'read',
		description:
			'A payroll item in Gusto is associated to an earning type to name the type of earning described by the payroll item. Default Earning Type Certain earning types are special because they have tax considerations. Those earning types are mostly the same for every company depending on its legal structure (LLC, Corporation, etc.) Custom Earning Type Custom earning types are all the other earning types added specifically for a company. Gusto scope: payrolls:read.',
	},
	'earningTypes.update': {
		riskLevel: 'destructive',
		description:
			'Update an earning type. `included_in_overtime_pay` changes overtime pay in every payroll that uses this earning type, so the call is rated destructive: with a permission policy set, it waits for approval. Gusto scope: payrolls:write.',
	},
	'employeeBenefits.create': {
		riskLevel: 'destructive',
		description:
			"Employee benefits represent an employee enrolled in a particular company benefit. It includes information specific to that employee's enrollment. When the application has the `employee_benefits:write:benefit_type_limited` data scope, the application can only create employee benefits for benefit types that are permitted for the application. Gusto scope: employee_benefits:write.",
	},
	'employeeBenefits.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Employee benefits represent an employee enrolled in a particular company benefit. It includes information specific to that employee's enrollment. When the application has the `employee_benefits:write:benefit_type_limited` data scope, the application can only delete employee benefits for benefit types that are permitted for the application. Gusto scope: employee_benefits:write.",
	},
	'employeeBenefits.get': {
		riskLevel: 'read',
		description:
			'Employee benefits represent an employee enrolled in a particular company benefit. It includes information specific to that employee’s enrollment. Benefits containing PHI are only visible to applications with the `employee_benefits:read:phi` scope. Gusto scope: employee_benefits:read.',
	},
	'employeeBenefits.list': {
		riskLevel: 'read',
		description:
			'Employee benefits represent an employee enrolled in a particular company benefit. It includes information specific to that employee’s enrollment. Returns an array of all employee benefits for this employee Benefits containing PHI are only visible to applications with the `employee_benefits:read:phi` scope. Gusto scope: employee_benefits:read.',
	},
	'employeeBenefits.update': {
		riskLevel: 'destructive',
		description:
			"Employee benefits represent an employee enrolled in a particular company benefit. It includes information specific to that employee's enrollment. When the application has the `employee_benefits:write:benefit_type_limited` data scope, the application can only update employee benefits for benefit types that are permitted for the application. Gusto scope: employee_benefits:write.",
	},
	'employees.create': {
		riskLevel: 'destructive',
		description:
			'Create an employee. With `self_onboarding: true` Gusto emails the person an invitation to finish onboarding, so the call is rated destructive: with a permission policy set, it waits for approval. Gusto scope: employees:manage.',
	},
	'employees.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete an employee who is in onboarding. Deleting an onboarded employee is not allowed and will return a 422 response. Please check out the Terminations api if you need to terminate an onboarded employee. Gusto scope: employees:manage.',
	},
	'employees.get': {
		riskLevel: 'read',
		description:
			'Get an employee. Note: Compensation data (pay rate, payment unit, and related fields) represents sensitive employee pay information. When retrieving employee job data, these fields (`rate`, `payment_unit`, `current_compensation_uuid`, `compensations`) are only returned when the `compensations:read` scope is included. This allows you to access employee and job metadata without exposing pay rates. Gusto scope: employees:read.',
	},
	'employees.getEmploymentHistory': {
		riskLevel: 'read',
		description:
			'Retrieve the employment history for a given employee, which includes termination and rehire. Gusto scope: employments:read.',
	},
	'employees.list': {
		riskLevel: 'read',
		description:
			'Get all of the employees, onboarding, active and terminated, for a given company. Note: Compensation data (pay rate, payment unit, and related fields) represents sensitive employee pay information. When retrieving employee job data, these fields (`rate`, `payment_unit`, `current_compensation_uuid`, `compensations`) are only returned when the `compensations:read` scope is included. This allows you to access employee and job metadata without exposing pay rates. Child-support case, order and remittance numbers are left out of this list, also where a garnishment description quotes them; employees.get returns them. Gusto scope: employees:read.',
	},
	'employees.listCustomFields': {
		riskLevel: 'read',
		description:
			"Returns a list of the employee's custom fields. Gusto scope: employees:read.",
	},
	'employees.listTimeOffActivities': {
		riskLevel: 'read',
		description:
			'Get employee time off activities. Gusto scope: employee_time_off_activities:read.',
	},
	'employees.update': {
		riskLevel: 'destructive',
		description:
			"Update an employee. `email` is the person's Gusto sign-in email, and `ssn` and `date_of_birth` go on tax filings, so the call is rated destructive: with a permission policy set, it waits for approval. Gusto scope: employees:write.",
	},
	'garnishments.create': {
		riskLevel: 'destructive',
		description:
			'Garnishments, or employee deductions, are fixed amounts or percentages deducted from an employee’s pay. They can be deducted a specific number of times or on a recurring basis. Garnishments can also have maximum deductions on a yearly or per-pay-period bases. Common uses for garnishments are court-ordered payments for child support or back taxes. Some companies provide loans to their employees that are repaid via garnishments. Gusto scope: garnishments:write.',
	},
	'garnishments.get': {
		riskLevel: 'read',
		description:
			'Garnishments, or employee deductions, are fixed amounts or percentages deducted from an employee’s pay. They can be deducted a specific number of times or on a recurring basis. Garnishments can also have maximum deductions on a yearly or per-pay-period bases. Common uses for garnishments are court-ordered payments for child support or back taxes. Some companies provide loans to their employees that are repaid via garnishments. Gusto scope: garnishments:read.',
	},
	'garnishments.getChildSupportData': {
		riskLevel: 'read',
		description:
			'Agency data and requirements to be used for creating child support garnishments. Gusto scope: garnishments:read.',
	},
	'garnishments.list': {
		riskLevel: 'read',
		description:
			'Garnishments, or employee deductions, are fixed amounts or percentages deducted from an employee’s pay. They can be deducted a specific number of times or on a recurring basis. Garnishments can also have maximum deductions on a yearly or per-pay-period bases. Common uses for garnishments are court-ordered payments for child support or back taxes. Some companies provide loans to their employees that are repaid via garnishments. Child-support case, order and remittance numbers are left out of this list, also where a garnishment description quotes them; garnishments.get returns them. Gusto scope: garnishments:read.',
	},
	'garnishments.update': {
		riskLevel: 'destructive',
		description:
			'Garnishments, or employee deductions, are fixed amounts or percentages deducted from an employee’s pay. They can be deducted a specific number of times or on a recurring basis. Garnishments can also have maximum deductions on a yearly or per-pay-period bases. Common uses for garnishments are court-ordered payments for child support or back taxes. Some companies provide loans to their employees that are repaid via garnishments. Gusto scope: garnishments:write.',
	},
	'homeAddresses.create': {
		riskLevel: 'destructive',
		description:
			"The home address of an employee is used to determine certain tax information about them. Addresses are geocoded on create and update to ensure validity. Supports home address effective dating and courtesy withholding. The address sets which state and local taxes are withheld from the employee's pay, so the call is rated destructive: with a permission policy set, it waits for approval. `courtesy_withholding: true` withholds and pays the employee's home-state taxes. Gusto scope: employees:write.",
	},
	'homeAddresses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Used for deleting an employee's home address. Cannot delete the employee's active home address. Gusto scope: employees:write.",
	},
	'homeAddresses.get': {
		riskLevel: 'read',
		description:
			'The home address of an employee is used to determine certain tax information about them. Addresses are geocoded on create and update to ensure validity. Supports home address effective dating and courtesy withholding. Gusto scope: employees:read.',
	},
	'homeAddresses.list': {
		riskLevel: 'read',
		description:
			'The home address of an employee is used to determine certain tax information about them. Addresses are geocoded on create and update to ensure validity. Supports home address effective dating and courtesy withholding. Gusto scope: employees:read.',
	},
	'homeAddresses.update': {
		riskLevel: 'destructive',
		description:
			"The home address of an employee is used to determine certain tax information about them. Addresses are geocoded on create and update to ensure validity. Supports home address effective dating and courtesy withholding. The address sets which state and local taxes are withheld from the employee's pay, so the call is rated destructive: with a permission policy set, it waits for approval. `courtesy_withholding: true` withholds and pays the employee's home-state taxes. Gusto scope: employees:write.",
	},
	'locations.create': {
		riskLevel: 'destructive',
		description:
			"Create a company location, which represents any address associated with a company: mailing addresses, filing addresses, or work locations. A single address may serve multiple, or all, purposes. Since all company locations are subsets of locations, use the Locations endpoints to get or update an individual record. `filing_address: true` makes this the company's address on tax filings, and a work location sets the state taxes of the employees who work there, so the call is rated destructive: with a permission policy set, it waits for approval. Gusto scope: companies:write.",
	},
	'locations.get': {
		riskLevel: 'read',
		description: 'Get a location. Gusto scope: companies:read.',
	},
	'locations.list': {
		riskLevel: 'read',
		description:
			'Retrieves all company locations (addresses) associated with a company: mailing addresses, filing addresses, or work locations. A single address may serve multiple, or all, purposes. Since all company locations are subsets of locations, use the Locations endpoints to get or update an individual record. Gusto scope: companies:read.',
	},
	'locations.listMinimumWages': {
		riskLevel: 'read',
		description:
			'Get minimum wages for a location. Gusto scope: companies:read.',
	},
	'locations.update': {
		riskLevel: 'destructive',
		description:
			"Update a location. `filing_address: true` makes this the company's address on tax filings, and a work location sets the state taxes of the employees who work there, so the call is rated destructive: with a permission policy set, it waits for approval. Gusto scope: companies:write.",
	},
	'notifications.list': {
		riskLevel: 'read',
		description:
			'Returns all notifications relevant for the given company. Gusto scope: notifications:read.',
	},
	'payPeriods.list': {
		riskLevel: 'read',
		description:
			'Pay periods are the foundation of payroll. Compensation, time & attendance, taxes, and expense reports all rely on when they happened. By default, this endpoint returns pay periods starting from 6 months ago to the date today. Use the `start_date` and `end_date` parameters to change the scope of the response. End dates can be up to 3 months in the future and there is no limit on start dates. Starting in version 2023-04-01, the `eligible_employees` attribute was removed from the response. The eligible employees for a payroll are determined by the employee_compensations returned from the PUT /v1/companies/{company_id}/payrolls/{payroll_id}/prepare endpoint. Gusto scope: payrolls:read.',
	},
	'payPeriods.listUnprocessedTermination': {
		riskLevel: 'read',
		description:
			'When a payroll admin terminates an employee and selects "Dismissal Payroll" as the employee\'s final payroll, their last pay period will appear on the list. This endpoint returns the unprocessed pay periods for past and future terminated employees in a given company. Gusto scope: payrolls:read.',
	},
	'paySchedules.get': {
		riskLevel: 'read',
		description:
			'Returns a single pay schedule by UUID. The pay schedule object in Gusto captures the details of when employees work and when they should be paid. A company can have multiple pay schedules. Gusto scope: pay_schedules:read.',
	},
	'paySchedules.list': {
		riskLevel: 'read',
		description:
			'Returns all pay schedules for a company. The pay schedule object captures the details of when employees work and when they should be paid. A company can have multiple pay schedules. Gusto scope: pay_schedules:read.',
	},
	'paySchedules.listAssignments': {
		riskLevel: 'read',
		description:
			'This endpoint returns the current pay schedule assignment for a company, with pay schedule and employee/department mappings depending on the pay schedule type. Gusto scope: pay_schedules:read.',
	},
	'payrollSyncs.create': {
		riskLevel: 'destructive',
		description:
			"Initiate a payroll sync for a company. A payroll sync takes approved time sheet data and syncs it to the company's payroll. Asynchronous processing: This endpoint triggers an asynchronous operation — the response will return immediately with a status of `pending` while the sync processes in the background. To track completion, read the sync with payrollSyncs.get. Gusto scope: payroll_syncs:write.",
	},
	'payrollSyncs.get': {
		riskLevel: 'read',
		description:
			'Fetch a payroll sync. A payroll sync represents the result of syncing approved time sheet data to payroll. Use this endpoint to check the status of a previously initiated sync. Gusto scope: payroll_syncs:read.',
	},
	'payrolls.calculateAccruingTimeOff': {
		riskLevel: 'read',
		description:
			'Returns a list of accruing time off for each time off policy associated with the employee. Factors affecting the accrued hours: - the time off policy accrual method (whether they get pay per hour worked, per hour paid, with / without overtime, accumulate time off based on pay period / calendar year / anniversary) - how many hours of work during this pay period - how many hours of PTO / sick hours taken during this pay period (for per hour paid policies only) - company pay schedule frequency (for per pay period) If none of the parameters is passed in, the accrued time off hour will be 0. Gusto scope: payrolls:read.',
	},
	'payrolls.get': {
		riskLevel: 'read',
		description:
			'Returns a payroll. If payroll is calculated or processed, will return employee_compensations and totals. Results are paginated, with a maximum page size of 100 employee_compensations. Notes: * Hour and dollar amounts are returned as string representations of numeric decimals. * Hours are represented to the thousands place; dollar amounts are represented to the cent. * Every eligible compensation is returned for each employee. If no data has yet be inserted for a given field, it defaults to "0.00" (for fixed amounts) or "0.000" (for hours ). Gusto scope: payrolls:read.',
	},
	'payrolls.list': {
		riskLevel: 'read',
		description:
			"Returns a list of payrolls for a company. You can change the payrolls returned by updating the processing_status, payroll_types, start_date, & end_date params. By default, will return processed, regular payrolls for the past 6 months. Notes: * Dollar amounts are returned as string representations of numeric decimals, are represented to the cent. * end_date can be at most 3 months in the future and start_date and end_date can't be more than 1 year apart. * Results are paginated. Maximum page size is 100 payrolls per request; the default page size is 25. Gusto scope: payrolls:read.",
	},
	'payrolls.listBlockers': {
		riskLevel: 'read',
		description:
			'Returns a list of reasons that prevent the company from running payrolls. See the Payroll Blockers guide for a complete list of reasons. The list is empty if there are no payroll blockers. Gusto scope: payrolls:read.',
	},
	'payrolls.prepare': {
		riskLevel: 'destructive',
		description:
			'Prepares an unprocessed payroll for update, including: adding eligible employees to off-cycle payrolls that support multiple employees (`Bonus`, `Correction`, and `Adhoc`), and updating `check_date`, `payroll_deadline`, and `payroll_status_meta` dates and times. Use this endpoint before calling PUT /v1/companies/{company_id}/payrolls/{payroll_id}. Notes * Nullifies `calculated_at` and `totals` if the payroll was previously calculated * Returns the `version` parameter required for updating the payroll * `employees:read` scope is required to include employee compensations data in the response. * Results are paginated, with a maximum page size of 100 employee compensations. Preparing discards the totals of a calculated payroll, can move its check date and deadline, and adds eligible employees, so the call is rated destructive: with a permission policy set, it waits for approval. Gusto scope: payrolls:write employees:read.',
	},
	'payrolls.update': {
		riskLevel: 'destructive',
		description:
			'This endpoint allows you to update information for one or more employees for a specific **unprocessed** payroll. You can think of the **unprocessed** payroll object as a template of fields that you can update. You cannot modify the structure of the payroll object through this endpoint, only values of the fields included in the payroll. If you do not include specific employee compensations, fixed/hourly compensations, or deductions in your request body, they will not be removed from the payroll. A maximum of 100 employee_compensations can be updated at a time. Only the employee compensation objects that were inputted will be returned. Gusto scope: payrolls:write.',
	},
	'recurringReimbursements.create': {
		riskLevel: 'destructive',
		description:
			'Create a recurring reimbursement for an employee. Gusto scope: reimbursements:write.',
	},
	'recurringReimbursements.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete (soft delete) a recurring reimbursement for an employee. Gusto scope: reimbursements:write.',
	},
	'recurringReimbursements.get': {
		riskLevel: 'read',
		description:
			'Get a specific recurring reimbursement. Gusto scope: reimbursements:read.',
	},
	'recurringReimbursements.list': {
		riskLevel: 'read',
		description:
			'Get all active recurring reimbursements for an employee. Gusto scope: reimbursements:read.',
	},
	'recurringReimbursements.update': {
		riskLevel: 'destructive',
		description:
			'Update a recurring reimbursement. Gusto scope: reimbursements:write.',
	},
	'rehires.create': {
		riskLevel: 'destructive',
		description:
			'Rehire is created whenever an employee is scheduled to return to the company. Gusto scope: employments:write.',
	},
	'rehires.delete': {
		riskLevel: 'destructive',
		description:
			"Delete an employee rehire. An employee rehire cannot be deleted if it's active (past effective date). Gusto scope: employments:write.",
	},
	'rehires.get': {
		riskLevel: 'read',
		description:
			"Retrieve an employee's rehire, which contains information on when the employee returns to work. Gusto scope: employments:read.",
	},
	'rehires.update': {
		riskLevel: 'destructive',
		description: "Update an employee's rehire. Gusto scope: employments:write.",
	},
	'reports.createGeneralLedger': {
		riskLevel: 'read',
		description:
			'Create a general ledger report for a payroll. The report can be aggregated by different dimensions such as job or department. Use the `request_uuid` in the response with the report GET endpoint to poll for the status and report URL upon completion. The retrieved report will be generated in a JSON format. Gusto scope: company_reports:write.',
	},
	'reports.get': {
		riskLevel: 'destructive',
		description:
			"Get a company's report given the `request_uuid`. The response will include the report request's status and, if complete, the report URL. Reports containing PHI are inaccessible with `company_reports:read:tier_2_only` data scope. `report_urls` are download links to the finished report (payroll and pay data); Gusto doesn't document whether a link needs a sign-in or expires, so this read is rated destructive: with a permission policy set, it waits for approval. Gusto scope: company_reports:read.",
	},
	'salaryEstimates.accept': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Accept and finalize a salary estimate. This associates the estimate with an employee job and marks it as accepted. Once accepted, the salary estimate becomes read-only for record-keeping purposes. The accepted salary can then be used to set up compensation for the employee. Gusto scope: salary_estimates:write.',
	},
	'salaryEstimates.create': {
		riskLevel: 'write',
		description:
			'Create a salary estimate for an employee. This endpoint helps calculate a reasonable salary for S Corp owners based on their occupation, experience level, location, and business revenue. A salary estimate must include: - Annual net revenue of the business - ZIP code for location-based salary data - One or more occupations with experience levels and time percentages (must sum to 100%) Only one in-progress salary estimate can exist per employee at a time. If an in-progress estimate already exists, you must either accept it or use the update endpoint. Gusto scope: salary_estimates:write.',
	},
	'salaryEstimates.get': {
		riskLevel: 'read',
		description:
			'Retrieve a salary estimate by its UUID. Returns the estimated salary calculation along with all occupation details, revenue, and location information. Gusto scope: salary_estimates:read.',
	},
	'salaryEstimates.update': {
		riskLevel: 'write',
		description:
			'Update an existing salary estimate. You can modify the annual net revenue, ZIP code, and occupations. The salary estimate must not be finalized (accepted). Once accepted, salary estimates become read-only for record-keeping purposes. Gusto scope: salary_estimates:write.',
	},
	'section603Statuses.create': {
		riskLevel: 'destructive',
		description:
			'Create a Section 603 high earner status for an employee for a specific year. Section 603 of the SECURE 2.0 Act applies to employees aged 50 or older whose prior-year FICA wages exceed the IRS threshold. These employees are classified as high earners, and their catch-up contributions to pre-tax retirement benefits must be designated as post-tax contributions. Gusto scope: employee_benefits:write.',
	},
	'section603Statuses.get': {
		riskLevel: 'read',
		description:
			'Get a Section 603 high earner status for an employee for a specific year. Section 603 of the SECURE 2.0 Act applies to employees aged 50 or older whose prior-year FICA wages exceed the IRS threshold. These employees are classified as high earners, and their catch-up contributions to pre-tax retirement benefits must be designated as post-tax contributions. Gusto scope: employee_benefits:read.',
	},
	'section603Statuses.list': {
		riskLevel: 'read',
		description:
			'Get all Section 603 high earner statuses for an employee across all years. Section 603 of the SECURE 2.0 Act applies to employees aged 50 or older whose prior-year FICA wages exceed the IRS threshold. These employees are classified as high earners, and their catch-up contributions to pre-tax retirement benefits must be designated as post-tax contributions. Gusto scope: employee_benefits:read.',
	},
	'section603Statuses.update': {
		riskLevel: 'destructive',
		description:
			'Update a Section 603 high earner status for an employee for a specific year. Section 603 of the SECURE 2.0 Act applies to employees aged 50 or older whose prior-year FICA wages exceed the IRS threshold. These employees are classified as high earners, and their catch-up contributions to pre-tax retirement benefits must be designated as post-tax contributions. Gusto scope: employee_benefits:write.',
	},
	'terminations.create': {
		riskLevel: 'destructive',
		description:
			'Create a termination for an employee. The only things required are an effective date (their last day of work) and whether they should receive their wages in a one-off termination payroll or with the rest of the company. Note that some states require employees to receive their final wages within 24 hours (unless they consent otherwise,) in which case running a one-off payroll may be the only option. Gusto scope: employments:write.',
	},
	'terminations.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an employee termination. Gusto scope: employments:write.',
	},
	'terminations.get': {
		riskLevel: 'read',
		description:
			'Terminations are created whenever an employee is scheduled to leave the company. The only things required are an effective date (their last day of work) and whether they should receive their wages in a one-off termination payroll or with the rest of the company. Note that some states require employees to receive their final wages within 24 hours (unless they consent otherwise,) in which case running a one-off payroll may be the only option. Gusto scope: employments:read.',
	},
	'terminations.list': {
		riskLevel: 'read',
		description:
			'Terminations are created whenever an employee is scheduled to leave the company. The only things required are an effective date (their last day of work) and whether they should receive their wages in a one-off termination payroll or with the rest of the company. Note that some states require employees to receive their final wages within 24 hours (unless they consent otherwise,) in which case running a one-off payroll may be the only option. Gusto scope: employments:read.',
	},
	'terminations.update': {
		riskLevel: 'destructive',
		description:
			'Terminations are created whenever an employee is scheduled to leave the company. The only things required are an effective date (their last day of work) and whether they should receive their wages in a one-off termination payroll or with the rest of the company. Note that some states require employees to receive their final wages within 24 hours (unless they consent otherwise,) in which case running a one-off payroll may be the only option. Gusto scope: employments:write.',
	},
	'timeOffPolicies.addEmployees': {
		riskLevel: 'destructive',
		description:
			"Add employees to a time off policy. Employees are required to have at least one job to be added to a time off policy. Accepts starting balances for non-unlimited policies. `balance` sets each employee's starting balance, and paid time off has a cash value, so the call is rated destructive: with a permission policy set, it waits for approval. Gusto scope: time_off_policies:write.",
	},
	'timeOffPolicies.get': {
		riskLevel: 'read',
		description: 'Get a time off policy. Gusto scope: time_off_policies:read.',
	},
	'timeOffPolicies.list': {
		riskLevel: 'read',
		description:
			'Get all time off policies for a company. Gusto scope: time_off_policies:read.',
	},
	'timeOffRequests.list': {
		riskLevel: 'read',
		description:
			'Get all time off requests, past and present, for a company. In order to reduce the number of time off requests returned in a single response, or to retrieve time off requests from a time period of interest, you may use the `start_date` and `end_date` parameters. You may provide both or either parameters to scope the returned data. For example: `?start_date=2019-01-01` Returns all time off requests where the request start date is equal to or after January 1, 2019. `?end_date=2019-01-01` Returns all time off requests where the request end date is equal to or before January 1, 2019. Gusto scope: time_off_requests:read.',
	},
	'timeSheetBatches.create': {
		riskLevel: 'destructive',
		description:
			'Create or update up to 500 time sheets for a company in one request. Set `batch_action` to `create` to create new time sheets, or to `update` to update existing time sheets. One action applies to the whole batch. Gusto validates every time sheet when it receives the request. If one time sheet is invalid, Gusto rejects the whole batch with a 422 response and processes no time sheets. Gusto also rejects the batch if two time sheets for the same employee or contractor have overlapping shifts. Asynchronous processing: This endpoint triggers an asynchronous operation—the response will return immediately with a status of `pending` while the batch processes in the background. A batch can mark time sheets approved, and approved hours are what payrollSyncs.create syncs into payroll, so the call is rated destructive: with a permission policy set, it waits for approval. The single time sheet routes take no status. Gusto scope: time_sheet:write.',
	},
	'timeSheetBatches.get': {
		riskLevel: 'read',
		description:
			'Fetch a batch of up to 500 time sheets. When the batch is completed, `results` contains the outcome of each time sheet, matched by `external_id`. Gusto scope: time_sheet:read.',
	},
	'timeSheets.create': {
		riskLevel: 'write',
		description:
			'Create a time sheet for a company. Time sheets represent the time worked by an employee or contractor for a given time range. Hours are classified by pay classification, and can be regular, overtime, or double overtime. Hours reach payroll only when someone syncs them in Gusto or calls payrollSyncs.create, which is rated destructive. Gusto scope: time_sheet:write.',
	},
	'timeSheets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a company's time sheet. Time sheets represent the time worked by an employee or contractor for a given time range. Hours are classified by pay classification, and can be regular, overtime, or double overtime. Gusto scope: time_sheet:write.",
	},
	'timeSheets.get': {
		riskLevel: 'read',
		description:
			'Fetch a time sheet. Time sheets represent the time worked by an employee or contractor for a given time range. Hours are classified by pay classification, and can be regular, overtime, or double overtime. Gusto scope: time_sheet:read.',
	},
	'timeSheets.list': {
		riskLevel: 'read',
		description:
			"Fetch all company's time sheets. Time sheets represent the time worked by an employee or contractor for a given time range. Hours are classified by pay classification, and can be regular, overtime, or double overtime. Gusto scope: time_sheet:read.",
	},
	'timeSheets.update': {
		riskLevel: 'write',
		description:
			'Update a time sheet. Time sheets represent the time worked by an employee or contractor for a given time range. Hours are classified by pay classification, and can be regular, overtime, or double overtime. Hours reach payroll only when someone syncs them in Gusto or calls payrollSyncs.create, which is rated destructive. Gusto scope: time_sheet:write.',
	},
	'tokenInfo.get': {
		riskLevel: 'read',
		description:
			"Returns scope and resource information associated with the current access token. Use this endpoint to verify the following for the current access token: * Resource (company, employee, contractor, or application) and resource owner * Access level. `resource.uuid` is the connected company's UUID, which most other operations take as `company_id` or `company_uuid`.",
	},
	'workAddresses.create': {
		riskLevel: 'destructive',
		description:
			"The work address of an employee describes when an employee began working at an associated company location. The address sets which state and local taxes are withheld from the employee's pay, so the call is rated destructive: with a permission policy set, it waits for approval. Gusto scope: employees:manage.",
	},
	'workAddresses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Used for deleting an employee's work address. Cannot delete the employee's active work address. Gusto scope: employees:manage.",
	},
	'workAddresses.get': {
		riskLevel: 'read',
		description:
			'The work address of an employee is used for payroll tax purposes. Gusto scope: employees:read.',
	},
	'workAddresses.list': {
		riskLevel: 'read',
		description:
			"Returns a list of an employee's work addresses. Each address includes its effective date and a boolean signifying if it is the currently active work address. Gusto scope: employees:read.",
	},
	'workAddresses.update': {
		riskLevel: 'destructive',
		description:
			"The work address of an employee is used for payroll tax purposes. The address sets which state and local taxes are withheld from the employee's pay, so the call is rated destructive: with a permission policy set, it waits for approval. Gusto scope: employees:manage.",
	},
	'ytdBenefitAmounts.create': {
		riskLevel: 'destructive',
		description:
			"Year-to-date benefit amounts from a different company represents the amount of money added to an employee's plan during a current year, made outside of the current contribution when they were employed at a different company. This endpoint only supports passing outside contributions for 401(k) benefits. Gusto scope: employee_benefits:write.",
	},
	'ytdBenefitAmounts.list': {
		riskLevel: 'read',
		description:
			'Retrieves year-to-date benefit amounts that were contributed at a different company for the specified employee. Returns benefit amounts for the requested tax year (defaults to current year if not specified). This endpoint only supports retrieving outside contributions for 401(k) benefits. Gusto scope: employee_benefits:read.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof gustoEndpointsNested>;
