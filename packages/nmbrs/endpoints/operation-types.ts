// Generated from Nmbrs's OpenAPI spec (https://stoplight.io/api/v1/projects/nmbrs/nmbrs-restapi/nodes/api-design/nmbrs-api-Global.v1.yaml?deref=optimizedBundle&fromExportButton=true&snapshotType=http_service,
// fetched 2026-12-11); nmbrs-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type NmbrsJsonValue =
	| null
	| boolean
	| number
	| string
	| NmbrsJsonValue[]
	| { [key: string]: NmbrsJsonValue | undefined };

export const NMBRS_OPERATION_IDS = [
	'absenceManagers.listByDebtor',
	'absenceRegistrations.create',
	'absenceRegistrations.update',
	'absences.create',
	'absences.listByCompany',
	'accountantContacts.getByDebtor',
	'addresses.create',
	'addresses.listCompany',
	'addresses.listEmployees',
	'bankAccounts.create',
	'bankAccounts.listCompany',
	'bankAccounts.listEmployees',
	'bankAccounts.update',
	'children.listByCompany',
	'companies.list',
	'companies.listByDebtor',
	'companyCars.listByCompany',
	'contactPersons.listByCompany',
	'contracts.create',
	'contracts.delete',
	'contracts.listByCompany',
	'contracts.update',
	'costCenters.listByCompany',
	'costCenters.listCompany',
	'costCenters.update',
	'costPerHour.listByCompany',
	'costUnits.listByCompany',
	'countries.list',
	'days.create',
	'days.listByEmployee',
	'debtors.get',
	'debtors.list',
	'debtors.listByDebtor',
	'departments.listByCompany',
	'departments.listByDebtor',
	'departments.update',
	'documentFolders.list',
	'documentTypes.list',
	'documents.upload',
	'employeeTemplates.listByCompany',
	'employees.create',
	'employees.get',
	'employees.listByCompany',
	'employees.listByPayrollRun',
	'employments.clearEndOfService',
	'employments.create',
	'employments.delete',
	'employments.get',
	'employments.listByCompany',
	'employments.update',
	'extraFieldSettings.listByCompany',
	'extraFields.listByCompany',
	'fixedHours.create',
	'fixedHours.listByEmployee',
	'fixedHours.update',
	'fixedWageComponents.create',
	'fixedWageComponents.listCompany',
	'fixedWageComponents.listEmployees',
	'fixedWageComponents.update',
	'functions.listByCompany',
	'functions.listByDebtor',
	'functions.update',
	'hourCodes.listByCompany',
	'hours.delete',
	'labourAgreementSettings.listByCompany',
	'leaveBalances.listByCompany',
	'leaveGroups.listByCompany',
	'leaveRequests.create',
	'leaveRequests.delete',
	'leaveRequests.listByCompany',
	'managers.listByCompany',
	'managers.listByDebtor',
	'managers.update',
	'parentalLeave.listByCompany',
	'partners.listByCompany',
	'payrollRuns.listByCompany',
	'payrollWorkflows.get',
	'pensionExports.listByCompany',
	'periods.getCurrent',
	'personalInfo.listByCompany',
	'personalInfo.update',
	'privateInfo.listByCompany',
	'privateInfo.updateSocialSecurityNumber',
	'salaries.create',
	'salaries.listByCompany',
	'salaryTables.getContent',
	'salaryTables.listByCompany',
	'salaryTables.listVersions',
	'schedules.create',
	'schedules.listCompany',
	'schedules.listEmployees',
	'subscriptions.get',
	'svwSettings.create',
	'svwSettings.getCompany',
	'svwSettings.listEmployees',
	'userAccounts.getCurrent',
	'userAccounts.listEmployees',
	'userAccounts.listManagers',
	'variableDays.create',
	'variableDays.listByEmployee',
	'variableHours.create',
	'variableHours.listByEmployee',
	'variableHours.update',
	'variableWageComponents.create',
	'variableWageComponents.createMany',
	'variableWageComponents.listCompany',
	'variableWageComponents.listEmployees',
	'variableWageComponents.update',
	'wageComponents.delete',
	'wageModels.listByCompany',
	'wageTaxSettings.create',
	'wageTaxSettings.listByCompany',
	'wageTaxes.listByCompany',
	'workCosts.listByCompany',
] as const;

export type NmbrsOperationId = (typeof NMBRS_OPERATION_IDS)[number];

/** Payroll employees are created to be used on the payroll run */
export type NmbrsAdditionalEmployeeInfoInput = {
	inServiceDate?: string;
	/** Default employee template unique identifier to be only used for employee's of type Payrol. */
	defaultEmployeeTemplate?: string | null;
};

/** List of available address types */
export type NmbrsAddressTypeInput =
	| 'homeAddress'
	| 'postAddress'
	| 'absenceAddress'
	| 'holidaysAddress'
	| 'weekendAddress'
	| 'workAddress';

/** List of available bank account types */
export type NmbrsBankAccountTypeInput =
	| 'bankAccount1'
	| 'bankAccount2'
	| 'bankAccount3'
	| 'bankAccount4'
	| 'bankAccount5'
	| 'salarySavings'
	| 'lifecycleSavingSchemes'
	| 'standard';

/** 30 percent ruling setttings */
export type NmbrsCalc30PercentRulingInput = {
	Calc30PercentRuling?: NmbrsCalc30PercentRulingTypeInput;
	endPeriod?: number;
	endYear?: number;
};

/** List of available 30 Percent Ruling Calculation types */
export type NmbrsCalc30PercentRulingTypeInput =
	| 'None'
	| 'Gross deduction'
	| 'Reduced salary';

/** List of available color table values for wage tax settings. None means no color table is set. */
export type NmbrsColorTableInput = 'White' | 'Green' | 'None';

/** Birth information */
export type NmbrsCreateEmployeeBirthInput = {
	/** The employee birth date */
	birthDate?: string | null;
	/** The birth country to be inserted in the format ISO code */
	birthCountryCodeISO?: string | null;
	/** The nationality to be inserted in the format ISO code */
	nationalityCodeISO?: string | null;
	/** The employee deceased date */
	deceasedOn?: string | null;
	gender?: NmbrsGenderInput;
};

/** Detailed employee object */
export type NmbrsCreatePersonalInfoInput = {
	basicInfo?: NmbrsEmployeeBasicInput;
	birthInfo?: NmbrsCreateEmployeeBirthInput;
	contactInfo?: NmbrsEmployeeContactInput;
	partnerInfo?: NmbrsUpdatePartnerInfoInput;
	period?: NmbrsPeriodInput;
};

/** One repetition of a variable wage component to create. The period comes from the parent employee entry's periodDetails. */
export type NmbrsCreateVariableWageComponentBatchItemInput = {
	/** Optional client value to correlate the item with its outcome. It is echoed back in the item result and not stored. */
	reference?: string | null;
	/** Wage component code. */
	code: number;
	/** Value of the wage component. */
	value: number | null;
	/** Optional comment on the wage component. */
	comment?: string | null;
	/** Unique identifier of the cost center to book the component on. */
	costCenterId?: string | null;
	/** Unique identifier of the cost unit to book the component on. */
	costUnitId?: string | null;
};

/** Variable wage components to create for one employee in one period. */
export type NmbrsCreateVariableWageComponentsBatchEmployeeInput = {
	/** Unique identifier of the employee. The employee must belong to the company in the path. */
	employeeId: string;
	/** Year and period in which every wage component of this entry is created. */
	periodDetails: NmbrsPeriodInput;
	/** Variable wage components to create for this employee. Every item is created in the entry's periodDetails. Minimum 1 item. */
	wageComponentItems: Array<NmbrsCreateVariableWageComponentBatchItemInput>;
};

/** Absence cause for the dossier. Matches `absenceCause` on dossiers returned by GET employee absences. | Value | Description | | --- | --- | | unknown | Unknown, Insufficient Information | | trafficAccident | Traffic accident with recourse possibilities | | workRelatedAccident | Work related… */
export type NmbrsEmployeeAbsenceCauseInput =
	| 'unknown'
	| 'trafficAccident'
	| 'workRelatedAccident';

/** Absence dossier type identifier (SIVI 2017 / SIVI 2022). Matches `absenceDossierType` on dossiers returned by GET employee absences. | Value | Description | | --- | --- | | 8 | Geen vangnetgeval / Ziekte | | 9 | Verzuim a.g.v. van zwangerschap en/of bevalling | | 10 | Verzuim a.g.v. van… */
export type NmbrsEmployeeAbsenceDossierTypeInput =
	| 8
	| 9
	| 10
	| 11
	| 12
	| 13
	| 14
	| 15
	| 16
	| 17
	| 18
	| 19;

/** Basic information */
export type NmbrsEmployeeBasicInput = {
	/** The employee number. Defined by the user, not unique. */
	employeeNumber?: number;
	/** The employee's first name */
	firstName?: string | null;
	/** First name In full */
	firstNameInFull?: string | null;
	/** NL-only. The employee's prefix of the surname */
	prefix?: string | null;
	initials?: string | null;
	/** The employee's last name */
	lastName: string;
	employeeType: NmbrsEmployeeTypeInput;
};

/** Contact information */
export type NmbrsEmployeeContactInput = {
	/** The employee private email */
	privateEmail?: string | null;
	/** The employee business email */
	businessEmail?: string | null;
	/** The employee business phone */
	businessPhone?: string | null;
	/** The employee business mobile phone */
	businessMobilePhone?: string | null;
	/** The employee private phone */
	privatePhone?: string | null;
	/** The employee private mobile phone */
	privateMobilePhone?: string | null;
	/** The employee other phone */
	otherPhone?: string | null;
};

export type NmbrsEmployeeCostCentersForUpdateInput = {
	costCenterId?: string;
	costUnitId?: string | null;
	percentage?: number;
	default?: boolean;
};

/** Type of the employee */
export type NmbrsEmployeeTypeInput =
	| 'applicant'
	| 'newHire'
	| 'payroll'
	| 'formerPayroll'
	| 'external'
	| 'formerExternal'
	| 'rejectedApplicant';

/** Gender of the employee */
export type NmbrsGenderInput =
	| 'unspecified'
	| 'male'
	| 'female'
	| 'unknown'
	| null;

/** Status of the leave request */
export type NmbrsLeaveStatusInput =
	| 'pending'
	| 'approved'
	| 'rejected'
	| 'cancelled';

/** Usage type of the leave request */
export type NmbrsLeaveUsageTypeInput = 'takeUp' | 'buildUp' | 'expired';

/** List of available marital status */
export type NmbrsMaritalStatusInput =
	| 'married'
	| 'unmarried'
	| 'livingTogether'
	| 'divorced'
	| 'registeredPartner'
	| 'widowWidower'
	| 'notSpecified';

export type NmbrsPeriodInput = {
	year?: number;
	period?: number;
};

/** If no period is specified, it will be added to the current period. */
export type NmbrsPeriodPostInput = {
	period?: NmbrsPeriodInput;
	/** Unprotected Mode need to be set to true when making changes in the past. Default is false. */
	unprotectedMode?: boolean | null;
};

/** List of available period table values for wage tax settings */
export type NmbrsPeriodTableInput = 'Month' | 'Week' | '4Week' | 'Day';

/** Type of the salary. Read more about it: https://support.nmbrs.com/hc/en-us/articles/360011891091-Register-salary */
export type NmbrsSalaryTypeInput =
	| 'grossFulltimeSalary'
	| 'grossParttimeSalary'
	| 'grossHourlyWage'
	| 'netParttimeSalaryInclWageComp'
	| 'netParttimeSalaryExclWageComp'
	| 'netHourlyWageExclWageComp'
	| 'netHourlyWageInclWageComp'
	| 'employerCosts';

/** Schedule hours */
export type NmbrsScheduleHoursInput = {
	/** Monday */
	hoursMonday?: number;
	/** Tuesday */
	hoursTuesday?: number;
	/** Wednesday */
	hoursWednesday?: number;
	/** Thursday */
	hoursThursday?: number;
	/** Friday */
	hoursFriday?: number;
	/** Saturday */
	hoursSaturday?: number;
	/** Sunday */
	hoursSunday?: number;
};

/** Basic information */
export type NmbrsUpdateEmployeeBasicInput = {
	/** The employee number. Defined by the user, not unique. */
	employeeNumber?: number | null;
	/** The employee's first name */
	firstName?: string | null;
	/** First name In full */
	firstNameInFull?: string | null;
	/** NL-only. The employee's prefix of the surname */
	prefix?: string | null;
	initials?: string | null;
	/** The employee's last name */
	lastName: string | null;
};

export type NmbrsUpdateEmployeeBirthInput = {
	birthDate?: string | null;
	birthCountryCodeISO?: string | null;
	nationalityCodeISO?: string | null;
	deceasedOn?: string | null;
	gender?: NmbrsGenderInput;
};

export type NmbrsUpdatePartnerInfoInput = {
	partnerPrefix?: string | null;
	partnerName?: string | null;
	maritalStatus?: NmbrsMaritalStatusInput | null;
	ascriptionCode?: number | null;
};

/** Absence case manager object */
export type NmbrsAbsenceCaseManager = {
	/** Absence case manager unique identifier */
	caseManagerId?: string | null;
	/** The absence case manager's number */
	number?: number | null;
	/** The absence case manager's first name */
	firstName?: string | null;
	/** The absence case manager's last name */
	lastName?: string | null;
	/** The absence case manager's gender */
	gender?: string | null;
	department?: NmbrsDepartment | null;
	function?: NmbrsFunction | null;
	/** The absence case manager's phone number */
	phoneNumber?: string | null;
	/** The absence case manager's cellphone */
	cellphone?: string | null;
	/** The absence case manager's fax */
	fax?: string | null;
	/** The absence case manager's email */
	email?: string | null;
};

/** List of all absence case managers */
export type NmbrsAbsenceCaseManagersListResponse = {
	pagination?: NmbrsPagination | null;
	/** List of all absence case managers available for this debtor */
	data?: Array<NmbrsAbsenceCaseManager> | null;
};

export type NmbrsAccountantContactPerson = {
	name?: string | null;
	phoneNumber?: string | null;
	email?: string | null;
};

export type NmbrsAccountantContactPersonsResponse = {
	pagination?: NmbrsPagination | null;
	/** Get list of all accountant contact persons set to the debtor */
	data?: Array<NmbrsAccountantContactPerson> | null;
};

/** Address object */
export type NmbrsAddress = {
	/** Address unique identifier */
	addressId?: string | null;
	isDefault?: (boolean | null | string) | null;
	type?: NmbrsAddressType | null;
	/** Name of the street */
	street?: string | null;
	/** NL-only - House number */
	houseNumber?: string | null;
	/** NL-only - Additional house number information */
	houseNumberAddition?: string | null;
	/** Postal code */
	postalCode?: string | null;
	/** City */
	city?: string | null;
	/** State/province name */
	stateProvince?: string | null;
	/** Two-letter ISO country code */
	countryISOCode?: string | null;
	period?: NmbrsPeriod | null;
	/** Time at which the object was created, timezone CET */
	createdAt?: string | null;
};

/** List of available address types */
export type NmbrsAddressType = string;

/** BankAccount Object */
export type NmbrsBankAccount = {
	bankAccountId?: string | null;
	number?: string | null;
	description?: string | null;
	IBAN?: string | null;
	city?: string | null;
	name?: string | null;
	bankAccountType?: NmbrsBankAccountType | null;
	/** Time at which the object was created, timezone CET */
	createdAt?: string | null;
};

/** List of available bank account types */
export type NmbrsBankAccountType = string;

/** 30 percent ruling setttings */
export type NmbrsCalc30PercentRuling = {
	Calc30PercentRuling?: NmbrsCalc30PercentRulingType | null;
	endPeriod?: number | null;
	endYear?: number | null;
};

/** List of available 30 Percent Ruling Calculation types */
export type NmbrsCalc30PercentRulingType = string;

/** List of available color table values for wage tax settings. None means no color table is set. */
export type NmbrsColorTable = string;

export type NmbrsCompany = {
	/** Company unique identifier */
	companyId?: string | null;
	/** Company number */
	number?: string | null;
	/** Company name */
	name?: string | null;
	/** Debtor unique identifier. Used to deal with resources as functions, departments, etc. */
	debtorId?: string | null;
};

/** Address object */
export type NmbrsCompanyAddress = {
	/** Address unique identifier */
	addressId?: string | null;
	/** Wheter the address is select as the default address */
	isDefault?: boolean | null;
	/** Name of the street */
	street?: string | null;
	/** House number */
	houseNumber?: string | null;
	/** Additional house number information */
	houseNumberAddition?: string | null;
	/** Postal code */
	postalCode?: string | null;
	/** City */
	city?: string | null;
	/** State/province name */
	stateProvince?: string | null;
	/** Two-letter ISO country code */
	countryISOCode?: string | null;
	period?: NmbrsPeriod | null;
	/** Time at which the object was created, timezone CET */
	createdAt?: string | null;
	type?: NmbrsCompanyAddressType | null;
};

export type NmbrsCompanyAddressResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsCompanyAddress> | null;
};

/** List of available company address types */
export type NmbrsCompanyAddressType = string;

export type NmbrsCompanyBankAccount = {
	bankAccountNumber?: string | null;
	IBAN?: string | null;
	BIC?: string | null;
	bankName?: string | null;
	createdAt?: string | null;
	period?: NmbrsPeriod | null;
};

export type NmbrsCompanyBankAccountResponse = {
	pagination?: NmbrsPagination | null;
	companyId?: string | null;
	data?: Array<NmbrsCompanyBankAccount> | null;
};

export type NmbrsCompanyContactPerson = {
	email?: string | null;
	name?: string | null;
	gender?: NmbrsGender | null;
	department?: NmbrsDepartment | null;
	function?: NmbrsFunction | null;
	phoneNumber?: string | null;
	mobilePhoneNumber?: string | null;
	isDefault?: boolean | null;
};

export type NmbrsCompanyContactPersonResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsCompanyContactPerson> | null;
};

export type NmbrsCompanyFixedWageComponent = {
	fixedWageComponentId?: string | null;
	code?: number | null;
	value?: number | null;
	startPeriod?: NmbrsPeriod | null;
	endPeriod?: NmbrsPeriod | null;
	createdAt?: string | null;
};

export type NmbrsCompanyFixedWageComponentResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsCompanyFixedWageComponent> | null;
};

export type NmbrsCompanyListResponse = {
	pagination?: NmbrsPagination | null;
	/** List of companies the user has access to */
	data?: Array<NmbrsCompany> | null;
};

/** Current period of the company */
export type NmbrsCompanyPeriod = {
	period?: NmbrsPeriod | null;
	periodType?: NmbrsCompanyPeriodType | null;
	/** Concatenated period information that is show on the Nmbrs webapp, useful for partners to display on their side */
	displayPeriod?: string | null;
};

export type NmbrsCompanyPeriodResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsCompanyPeriod> | null;
};

/** Period type of a company, which can be: month, 1-week or 4-week. */
export type NmbrsCompanyPeriodType = string;

/** SVW settings of the company */
export type NmbrsCompanySVWSettings = {
	SVWSettingsId?: string | null;
	ownRiskDifWGA?: boolean | null;
	ownRiskHealthCare?: boolean | null;
	AOF?: string | null;
	diffWGAWn?: number | null;
	diffWGAWg?: number | null;
	zwWg?: number | null;
	sector?: {
		sectorCode?: string | null;
		description?: string | null;
	} | null;
	CAO?: {
		CAOCode?: string | null;
		description?: string | null;
	} | null;
	period?: NmbrsPeriod | null;
	createdAt?: string | null;
};

export type NmbrsCompanySVWSettingsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsCompanySVWSettings> | null;
};

export type NmbrsCompanySalaryTable = {
	salaryTableId?: string | null;
	tableCode?: number | null;
	tableName?: string | null;
	period?: NmbrsPeriod | null;
	createdAt?: string | null;
};

export type NmbrsCompanySalaryTableResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsCompanySalaryTable> | null;
};

export type NmbrsCompanySchedule = {
	scheduleNumber?: number | null;
	scheduleCalcMethod?: {
		calcMethod?: number | null;
		calcMethodDescription?: string | null;
	} | null;
	hours?: {
		monday?: number | null;
		tuesday?: number | null;
		wednesday?: number | null;
		thursday?: number | null;
		friday?: number | null;
		saturday?: number | null;
		sunday?: number | null;
		monday2?: number | null;
		tuesday2?: number | null;
		wednesday2?: number | null;
		thursday2?: number | null;
		friday2?: number | null;
		saturday2?: number | null;
		sunday2?: number | null;
	} | null;
	createdAt?: string | null;
};

export type NmbrsCompanyVariableWageComponent = {
	variableWageComponentId?: string | null;
	code?: number | null;
	value?: number | null;
	period?: NmbrsPeriod | null;
	createdAt?: string | null;
};

export type NmbrsCompanyVariableWageComponentResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsCompanyVariableWageComponent> | null;
};

export type NmbrsCompanyWageModelResponse = {
	pagination?: NmbrsPagination | null;
	data?: (Array<NmbrsWageModel> | NmbrsWageModel) | null;
};

/** Contract object */
export type NmbrsContract = {
	/** Contract unique identifier */
	contractId?: string | null;
	/** Start date of the contract */
	startDate?: string | null;
	/** Trial period of the contract */
	trialPeriod?: string | null;
	/** End date of the contract. Mandatory when it's a permanent contract */
	endDate?: string | null;
	/** When true, contract is permanent. Else, contract is temporary */
	indefinite?: boolean | null;
	/** NL-only. Wheter the contract is written. New field available from 2021 onwards due to WAB changes */
	writtenContract?: boolean | null;
	/** NL-only. Contract hours per week. New field available from 2021 onwards due to WAB changes */
	hoursPerWeek?: number | null;
	/** Time at which the object was created, timezone CET */
	createdAt?: string | null;
};

export type NmbrsContributionPrivatePercentage = {
	contributionNumber?: number | null;
	contributionPercentage?: string | null;
};

/** CostCenter Object */
export type NmbrsCostCenter = {
	costCenterId?: string | null;
	code?: string | null;
	description?: string | null;
};

export type NmbrsCostCenterCompanyResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsCostCenter> | null;
};

/** CostUnit Object */
export type NmbrsCostUnit = {
	costUnitId?: string | null;
	code?: string | null;
	description?: string | null;
};

export type NmbrsCostUnitCompanyResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsCostUnit> | null;
};

/** List of all countries and it's ISO code */
export type NmbrsCountriesResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsCountryInformation> | null;
};

/** Country object */
export type NmbrsCountry = {
	codeISO?: string | null;
	description?: string | null;
};

/** Country information object, defines the country and nationality associated with a codeISO */
export type NmbrsCountryInformation = {
	codeISO?: string | null;
	country?: string | null;
	nationality?: string | null;
};

export type NmbrsCreateBankAccountResponse = {
	bankAccountId?: string | null;
};

export type NmbrsCreateContractResponse = {
	contractId?: string | null;
};

export type NmbrsCreateEmployeeAbsenceRegistrationResponse = {
	/** Identifier of the created absence registration; matches absenceId in employeeAbsences of GET employee absences history. */
	absenceId?: string | null;
};

export type NmbrsCreateEmployeeAbsenceResponse = {
	/** Identifier of the created absence dossier; matches absenceDossierId in GET employee absences history. */
	absenceDossierId?: string | null;
	/** Identifier of the first absence registration within the dossier; matches absenceId in employeeAbsences of the GET response. */
	absenceId?: string | null;
};

export type NmbrsCreateEmployeeDocumentResponse = {
	documentId?: string | null;
};

export type NmbrsCreateEmployeeResponse = {
	/** Created Employee Id */
	employeeId?: string | null;
};

export type NmbrsCreateEmployeeSVWSettingsResponse = {
	/** Employee SVW settings id */
	employeeSVWSettingsId?: string | null;
};

export type NmbrsCreateEmployeeWageTaxResponse = {
	wageTaxId?: string | null;
};

export type NmbrsCreateEmploymentResponse = {
	employmentId?: string | null;
};

export type NmbrsCreateFixedHourComponentResponse = {
	/** Created hour component Id */
	hourComponentId?: string | null;
};

export type NmbrsCreateFixedWageComponentResponse = {
	fixedWageComponentId?: string | null;
};

export type NmbrsCreateLeaveRequestResponse = {
	/** Created hour component Id */
	leaveRequestId?: string | null;
};

export type NmbrsCreateVariableHourComponentResponse = {
	/** Created hour component Id */
	hourComponentId?: string | null;
};

/** Outcome of a single employee entry. */
export type NmbrsCreateVariableWageComponentBatchEmployeeResult = {
	/** 0-based position of the entry in the request `employees` array. */
	employeeIndex?: number | null;
	/** The employeeId supplied on the request employee entry. */
	employeeId?: string | null;
	/** Set when the whole employee entry failed (employee not found in the company, or invalid period). The same error is repeated on every item. */
	error?: NmbrsErrorResponse | null;
	/** One outcome per wage component in the request wageComponentItems array, in request order. A created item includes variableWagecomponentId. A failed item includes error. */
	wageComponentItems?: Array<NmbrsCreateVariableWageComponentBatchResult> | null;
};

/** Outcome of a single wage component item. */
export type NmbrsCreateVariableWageComponentBatchResult = {
	/** 0-based position of the item in the `wageComponentItems` array of its employee entry. */
	index?: number | null;
	/** The `reference` supplied on the request item, if any. */
	reference?: string | null;
	/** Outcome of the item. */
	status?: string | null;
	/** HTTP status the item would have returned on the single create endpoint (201 on success; 400, 403, 404 or 500 on failure). */
	httpStatus?: number | null;
	/** Identifier of the created variable wage component. Only set when status is created. */
	variableWagecomponentId?: string | null;
	/** Error detail. Only set when status is failed. */
	error?: NmbrsErrorResponse | null;
};

export type NmbrsCreateVariableWageComponentResponse = {
	variableWagecomponentId?: string | null;
};

/** Outcome of a variable wage component batch. One result per employee entry, and one outcome per wage component item. Partial success is possible. */
export type NmbrsCreateVariableWageComponentsBatchResponse = {
	/** Number of wage components received across all employee entries. */
	totalCount?: number | null;
	/** Number of wage components created. */
	successCount?: number | null;
	/** Number of wage components that failed. */
	failureCount?: number | null;
	/** One entry per request employee entry, in request order. */
	results?: Array<NmbrsCreateVariableWageComponentBatchEmployeeResult> | null;
};

export type NmbrsDebtor = {
	/** Debtor unique identifier */
	debtorId?: string | null;
	/** Debtor number */
	number?: string | null;
	/** Debtor name */
	name?: string | null;
};

/** Address object */
export type NmbrsDebtorAddress = {
	/** Address unique identifier */
	addressId?: string | null;
	/** Wheter the address is the default */
	isDefault?: boolean | null;
	type?: NmbrsDebtorAddressType | null;
	/** Name of the street */
	street?: string | null;
	/** NL-only - House number */
	houseNumber?: string | null;
	/** NL-only - Additional house number information */
	houseNumberAddition?: string | null;
	/** Postal code */
	postalCode?: string | null;
	/** City */
	city?: string | null;
	/** State/province name */
	stateProvince?: string | null;
	/** Two-letter ISO country code */
	countryISOCode?: string | null;
	period?: NmbrsPeriod | null;
	/** Time at which the object was created, timezone CET */
	createdAt?: string | null;
};

/** List of available address types */
export type NmbrsDebtorAddressType = string;

export type NmbrsDebtorInfo = {
	debtor?: NmbrsDebtor | null;
	address?: NmbrsDebtorAddress | null;
};

export type NmbrsDebtorInfoResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsDebtorInfo> | null;
};

export type NmbrsDebtorListResponse = {
	pagination?: NmbrsPagination | null;
	/** List of companies the user has access to */
	data?: Array<NmbrsDebtor> | null;
};

export type NmbrsDebtorTag = {
	tagNumber?: string | null;
	description?: string | null;
};

/** List of all debtor tags */
export type NmbrsDebtorTagsListResponse = {
	pagination?: NmbrsPagination | null;
	/** List of all tags available for this debtor */
	data?: Array<NmbrsDebtorTag> | null;
};

export type NmbrsDefaultEmployeeTemplate = {
	defaultEmployeeTemplateId?: string | null;
	/** description of the default employee template */
	description?: string | null;
};

export type NmbrsDefaultEmployeeTemplateResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsDefaultEmployeeTemplate> | null;
};

/** Department object */
export type NmbrsDepartment = {
	/** Department unique identifier */
	departmentId?: string | null;
	/** Department number that is set on the webapp */
	code?: number | null;
	/** Department description */
	description?: string | null;
};

/** List of all departments */
export type NmbrsDepartmentListResponse = {
	pagination?: NmbrsPagination | null;
	/** List of all departments available for this debtor */
	data?: Array<NmbrsDepartmentWithManagers> | null;
};

export type NmbrsDepartmentWithManagers = {
	departmentId?: string | null;
	code?: number | null;
	description?: string | null;
	createdAt?: string | null;
	managers?: Array<NmbrsManagerBasic> | null;
};

export type NmbrsDocumentFolder = {
	id?: string | null;
	name?: string | null;
};

export type NmbrsDocumentFolderResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsDocumentFolder> | null;
};

export type NmbrsDocumentType = {
	documentTypeId?: string | null;
	name?: string | null;
};

/** List of all employee absence dossiers */
export type NmbrsEmployeeAbsenceDossierList = {
	employeeId?: string | null;
	employeeAbsenceDossiers?: Array<NmbrsEmployeesAbsenceDossier> | null;
};

/** Absence registrations of employees within a dossier */
export type NmbrsEmployeeAbsences = {
	absenceId?: string | null;
	percentage?: number | null;
	startDate?: string | null;
	registrationStartDate?: string | null;
	endDate?: string | null;
	registrationEndDate?: string | null;
	remark?: string | null;
	createdAt?: string | null;
	changedAt?: string | null;
};

/** History of addresses, per employee */
export type NmbrsEmployeeAddressess = {
	/** Employee unique identifier */
	employeeId?: string | null;
	/** History of addresses */
	addresses?: Array<NmbrsAddress> | null;
};

/** History of bank accounts, per employee */
export type NmbrsEmployeeBankAccounts = {
	employeeId?: string | null;
	bankAccounts?: Array<NmbrsBankAccount> | null;
};

/** Basic information */
export type NmbrsEmployeeBasic = {
	/** The employee number. Defined by the user, not unique. */
	employeeNumber?: number | null;
	/** The employee's first name */
	firstName?: string | null;
	/** First name In full */
	firstNameInFull?: string | null;
	/** NL-only. The employee's prefix of the surname */
	prefix?: string | null;
	initials?: string | null;
	/** The employee's last name */
	lastName?: string | null;
	employeeType?: NmbrsEmployeeType | null;
};

/** Birth information */
export type NmbrsEmployeeBirth = {
	/** The employee birth date */
	birthDate?: string | null;
	birthCountry?: NmbrsCountry | null;
	nationality?: NmbrsNationality | null;
	/** The employee deceased date */
	deceasedOn?: string | null;
	gender?: NmbrsGender | null;
};

export type NmbrsEmployeeChild = {
	name?: string | null;
	firstName?: string | null;
	initials?: string | null;
	gender?: string | null;
	birthday?: string | null;
};

export type NmbrsEmployeeChildren = {
	employeeId?: string | null;
	children?: Array<NmbrsEmployeeChild> | null;
};

export type NmbrsEmployeeChildrenResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeChildren> | null;
};

/** Contact information */
export type NmbrsEmployeeContact = {
	/** The employee private email */
	privateEmail?: string | null;
	/** The employee business email */
	businessEmail?: string | null;
	/** The employee business phone */
	businessPhone?: string | null;
	/** The employee business mobile phone */
	businessMobilePhone?: string | null;
	/** The employee private phone */
	privatePhone?: string | null;
	/** The employee private mobile phone */
	privateMobilePhone?: string | null;
	/** The employee other phone */
	otherPhone?: string | null;
};

/** History of contracts, per employee */
export type NmbrsEmployeeContracts = {
	/** Employee unique identifier */
	employeeId?: string | null;
	/** History of contracts */
	contracts?: Array<NmbrsContract> | null;
};

/** History of cost centers, per employee */
export type NmbrsEmployeeCostCenters = {
	employeeCostCenterId?: string | null;
	costCenters?: NmbrsCostCenter | null;
	costUnits?: NmbrsCostUnit | null;
	percentage?: number | null;
	default?: boolean | null;
	period?: NmbrsPeriod | null;
	createdAt?: string | null;
};

export type NmbrsEmployeeCostCentersList = {
	employeeId?: string | null;
	employeeCostCenters?: Array<NmbrsEmployeeCostCenters> | null;
};

/** Estimated cost per hour, per employee */
export type NmbrsEmployeeCostPerHour = {
	employeeId?: string | null;
	costPerHour?: (string | null | number) | null;
};

/** EmployeeDepartment object */
export type NmbrsEmployeeDepartment = {
	/** Department unique identifier */
	departmentId?: string | null;
	/** Department number that is set on the webapp */
	code?: number | null;
	/** Department description */
	description?: string | null;
	createdAt?: string | null;
	period?: NmbrsPeriod | null;
};

/** History of departments, per employee */
export type NmbrsEmployeeDepartments = {
	/** Employee unique identifier */
	employeeId?: string | null;
	/** History of addresses */
	departments?: Array<NmbrsEmployeeDepartment> | null;
};

/** List of all departments */
export type NmbrsEmployeeDocumentTypesResponse = {
	pagination?: NmbrsPagination | null;
	/** List of all departments available for this debtor */
	data?: Array<NmbrsDocumentType> | null;
};

/** Contact information in case of emergency */
export type NmbrsEmployeeEmergencyInfo = {
	emergencyContact?: string | null;
	emergencyPhone?: string | null;
	emergencyRelationship?: string | null;
};

/** History of employments, per employee */
export type NmbrsEmployeeEmployments = {
	employeeId?: string | null;
	employments?: Array<NmbrsEmployment> | null;
};

export type NmbrsEmployeeExtraField = {
	extraField?: NmbrsExtraField | null;
	value?: string | null;
	startDate?: string | null;
};

export type NmbrsEmployeeExtraFields = {
	employeeId?: string | null;
	extraFields?: Array<NmbrsEmployeeExtraField> | null;
};

export type NmbrsEmployeeExtraFieldsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeExtraFields> | null;
};

export type NmbrsEmployeeFixedWageComponents = {
	employeeId?: string | null;
	fixedWageComponents?: Array<NmbrsFixedWageComponent> | null;
};

/** Function object */
export type NmbrsEmployeeFunction = {
	/** Function unique identifier */
	functionId?: string | null;
	/** Function number that shows on the webapp */
	code?: number | null;
	/** Function description */
	description?: string | null;
	createdAt?: string | null;
	period?: NmbrsPeriod | null;
};

/** History of functions, per employee */
export type NmbrsEmployeeFunctions = {
	/** Employee unique identifier */
	employeeId?: string | null;
	/** History of addresses */
	functions?: Array<NmbrsEmployeeFunction> | null;
};

export type NmbrsEmployeeInPayrollRun = {
	employeeId?: string | null;
	employeeNumber?: number | null;
};

/** Generic Get Employee Call Response */
export type NmbrsEmployeeInfo = {
	employeeId?: string | null;
	personalInfo?: NmbrsPersonalInfo | null;
	manager?: NmbrsManager | null;
	department?: NmbrsDepartment | null;
	function?: NmbrsFunction | null;
	address?: NmbrsAddress | null;
};

export type NmbrsEmployeeInfoResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeInfo> | null;
};

/** Employee labour agreement object */
export type NmbrsEmployeeLabourAgreement = {
	labourAgreementId?: string | null;
	number?: string | null;
	description?: string | null;
	period?: NmbrsPeriod | null;
	createdAt?: string | null;
};

/** History of labour agreement settings, per employee */
export type NmbrsEmployeeLabourAgreements = {
	/** Employee unique identifier */
	employeeId?: string | null;
	/** History of wage tax settings */
	labourAgreementSettings?: Array<NmbrsEmployeeLabourAgreement> | null;
};

export type NmbrsEmployeeLeaseCars = {
	employeeId?: string | null;
	leaseCars?: Array<NmbrsLeaseCar> | null;
};

export type NmbrsEmployeeLeaveBalance = {
	leaveGroupId?: string | null;
	leaveBalance?: number | null;
};

export type NmbrsEmployeeLeaveBalances = {
	employeeId?: string | null;
	leaveBalances?: Array<NmbrsEmployeeLeaveBalance> | null;
};

export type NmbrsEmployeeLeaveBalancesResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeLeaveBalances> | null;
};

/** leave requests of employees */
export type NmbrsEmployeeLeaveRequests = {
	leaveRequestsId?: string | null;
	leaveGroupId?: string | null;
	status?: string | null;
	type?: string | null;
	startDate?: string | null;
	endDate?: string | null;
	hours?: number | null;
	createdAt?: string | null;
	changedAt?: string | null;
};

export type NmbrsEmployeeLeaveRequestsList = {
	employeeId?: string | null;
	EmployeeLeaveRequests?: Array<NmbrsEmployeeLeaveRequests> | null;
};

export type NmbrsEmployeeList = {
	/** Employee unique identifier */
	employeeId?: string | null;
	employeeBasicInfo?: NmbrsEmployeeBasic | null;
};

export type NmbrsEmployeeListResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeList> | null;
};

export type NmbrsEmployeeManagers = {
	employeeId?: string | null;
	managers?: Array<NmbrsManagerHistoricBasic> | null;
};

export type NmbrsEmployeeParentalLeave = {
	parentalLeaveId?: string | null;
	parentalLeaveType?: {
		code?: string | null;
		description?: string | null;
	} | null;
	startBalance?: number | null;
	taxSequenceNumber?: number | null;
	startDate?: string | null;
	endDate?: string | null;
	createdAt?: string | null;
};

export type NmbrsEmployeeParentalLeaveList = {
	employeeId?: string | null;
	EmployeeParentalLeaves?: Array<NmbrsEmployeeParentalLeave> | null;
};

/** Partner information per employee */
export type NmbrsEmployeePartner = {
	/** Employee unique identifier */
	employeeId?: string | null;
	partner?: NmbrsPartner | null;
};

export type NmbrsEmployeePartnerAscription = {
	code?: number | null;
	ascription?: string | null;
};

export type NmbrsEmployeePartnerInfo = {
	partnerPrefix?: string | null;
	partnerName?: string | null;
	ascription?: NmbrsEmployeePartnerAscription | null;
	maritalStatus?: NmbrsMaritalStatus | null;
};

/** Employee private information */
export type NmbrsEmployeePrivateInfo = {
	BSN?: string | null;
	createdAt?: string | null;
};

/** History of Private Infos, per employee */
export type NmbrsEmployeePrivateInfos = {
	/** Employee unique identifier */
	employeeId?: string | null;
	/** History of addresses */
	privateInfos?: Array<NmbrsEmployeePrivateInfo> | null;
};

export type NmbrsEmployeeSVWSettingList = {
	employeeId?: string | null;
	employeeSVWSettings?: Array<NmbrsEmployeeSVWSettings> | null;
};

export type NmbrsEmployeeSVWSettings = {
	employeeId?: string | null;
	ZW?: boolean | null;
	WW?: boolean | null;
	waoWia?: boolean | null;
	natureOfEmployment?: string | null;
	phaseClassification?: string | null;
	taxSequenceNumber?: number | null;
	codeZvw?: string | null;
	incomeRelatedContributionZvw?: string | null;
	influenceObligedInsurance?: string | null;
	wageCostBenefit?: {
		code?: number | null;
		description?: string | null;
		endPeriod?: number | null;
		endYear?: number | null;
	} | null;
	CAO?: {
		code?: number | null;
		CAODescription?: string | null;
	} | null;
	hirerCAO?: {
		code?: number | null;
		CAODescription?: string | null;
	} | null;
	period?: {
		year?: number | null;
		period?: number | null;
	} | null;
	createdAt?: string | null;
};

/** History of salaries, per employee */
export type NmbrsEmployeeSalaries = {
	/** The Employee Id */
	employeeId?: string | null;
	/** History of salaries */
	salaries?: Array<NmbrsSalary> | null;
};

/** History of schedules, per employee */
export type NmbrsEmployeeSchedules = {
	/** The Employee Id */
	employeeId?: string | null;
	/** History of schedules */
	schedules?: Array<NmbrsSchedule> | null;
};

/** Type of the employee */
export type NmbrsEmployeeType = string;

export type NmbrsEmployeeUserAccount = {
	employeeId?: string | null;
	userAccount?: NmbrsUserAccount | null;
};

export type NmbrsEmployeeVariableWageComponents = {
	employeeId?: string | null;
	variablewagecomponents?: Array<NmbrsVariableWageComponent> | null;
};

/** Wage tax settings */
export type NmbrsEmployeeWageTax = {
	wageTaxSettingsId?: string | null;
	wageTax?: (boolean | null | string) | null;
	wageTaxRebate?: (boolean | null | string) | null;
	singleElderlyDiscount?: (boolean | null | string) | null;
	colorTable?: NmbrsColorTable | null;
	periodTable?: NmbrsPeriodTable | null;
	incomeType?: string | null;
	/** Loonheffing BT */
	specialAnnualSalaryRate?: number | null;
	specialTable?: string | null;
	/** Afwijkend Bijzonder tarief % */
	differentSpecialRate?: string | null;
	Calc30PercentRuling?: (NmbrsCalc30PercentRuling | string) | null;
	period?: NmbrsPeriod | null;
	createdAt?: string | null;
};

/** History of wage tax settings, per employee */
export type NmbrsEmployeeWageTaxes = {
	/** Employee unique identifier */
	employeeId?: string | null;
	/** History of wage tax settings */
	wageTaxSettings?: Array<NmbrsEmployeeWageTax> | null;
};

export type NmbrsEmployeesAbsenceDossier = {
	absenceDossierId?: string | null;
	absenceDossierType?: string | null;
	absenceCause?: string | null;
	caseManager?: string | null;
	mobilityIssues?: boolean | null;
	createdAt?: string | null;
	changedAt?: string | null;
	employeeAbsences?: Array<NmbrsEmployeeAbsences> | null;
};

export type NmbrsEmployeesAbsencesResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeAbsenceDossierList> | null;
};

export type NmbrsEmployeesAddressessResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeAddressess> | null;
};

export type NmbrsEmployeesBankAccountsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeBankAccounts> | null;
};

export type NmbrsEmployeesContractsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeContracts> | null;
};

export type NmbrsEmployeesCostCentersResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeCostCentersList> | null;
};

export type NmbrsEmployeesCostPerHourResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeCostPerHour> | null;
};

export type NmbrsEmployeesDepartmentsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeDepartments> | null;
};

export type NmbrsEmployeesEmploymentsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeEmployments> | null;
};

export type NmbrsEmployeesFixedWageComponentResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeFixedWageComponents> | null;
};

export type NmbrsEmployeesFunctionsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeFunctions> | null;
};

export type NmbrsEmployeesInPayrollRunResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeInPayrollRun> | null;
};

export type NmbrsEmployeesLabourAgreementsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeLabourAgreements> | null;
};

export type NmbrsEmployeesLeaseCarsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeLeaseCars> | null;
};

export type NmbrsEmployeesLeaveRequestsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeLeaveRequestsList> | null;
};

export type NmbrsEmployeesManagersResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeManagers> | null;
};

export type NmbrsEmployeesParentalLeaveResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeParentalLeaveList> | null;
};

export type NmbrsEmployeesPartnersResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeePartner> | null;
};

export type NmbrsEmployeesPersonalInfoResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsPersonalInfos> | null;
};

export type NmbrsEmployeesPrivateInfosResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeePrivateInfos> | null;
};

export type NmbrsEmployeesSVWSettingsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeSVWSettingList> | null;
};

export type NmbrsEmployeesSalariesResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeSalaries> | null;
};

export type NmbrsEmployeesSchedulesResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeSchedules> | null;
};

export type NmbrsEmployeesUserAccountsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeUserAccount> | null;
};

export type NmbrsEmployeesVariableWageComponentResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeVariableWageComponents> | null;
};

export type NmbrsEmployeesWageTaxesResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEmployeeWageTaxes> | null;
};

/** Employment Object */
export type NmbrsEmployment = {
	employmentId?: string | null;
	creationDate?: string | null;
	startDate?: string | null;
	endDate?: string | null;
	seniorityDate?: string | null;
	endContractReason?: NmbrsEndContractReason | null;
	changedDate?: string | null;
};

export type NmbrsEndContractReason = {
	code?: number | null;
	reason?: string | null;
};

export type NmbrsEndContractReasonsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsEndContractReason> | null;
};

/** Error response object */
export type NmbrsErrorResponse = {
	/** Type of the error */
	type?: string | null;
	/** HTTP status returned */
	httpStatus?: number | null;
	/** Code that identifies the error */
	code?: number | null;
	/** Title of the error */
	title?: string | null;
	/** Further details about the error */
	detail?: string | null;
	/** Detailed description of what parameters are causing the error */
	'invalid-params'?: Array<{
		/** Name of the parameter failling */
		name?: string | null;
		/** Reason of why the parameter failed */
		reason?: string | null;
	}> | null;
	/** Url to documentation that supports the user on understanding and fixing the error */
	docUrl?: string | null;
};

export type NmbrsExtraField = {
	extraFieldId?: string | null;
	name?: string | null;
	extraFieldType?: string | null;
};

export type NmbrsExtraFieldSettingsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsExtraField> | null;
};

export type NmbrsFixedDaysWorked = {
	days?: number | null;
	daysForWageComponentsPerDay?: number | null;
	endPeriod?: number | null;
	endYear?: number | null;
};

export type NmbrsFixedDaysWorkedResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsFixedDaysWorked> | null;
};

export type NmbrsFixedWageComponent = {
	fixedWageComponentId?: string | null;
	code?: number | null;
	value?: number | null;
	endYear?: number | null;
	endPeriod?: number | null;
	comment?: string | null;
	costCenterId?: string | null;
	costUnitId?: string | null;
	createdAt?: string | null;
};

/** Function object */
export type NmbrsFunction = {
	/** Function unique identifier */
	functionId?: string | null;
	/** Function number that shows on the webapp */
	code?: number | null;
	/** Function description */
	description?: string | null;
};

/** List of all functions */
export type NmbrsFunctionListResponse = {
	pagination?: NmbrsPagination | null;
	/** List of all functions available for this debtor */
	data?: Array<NmbrsFunction> | null;
};

/** Gender of the employee */
export type NmbrsGender = string | null;

export type NmbrsHATEOAS = {
	rel?: string | null;
	href?: string | null;
	method?: string | null;
};

/** Hour code object */
export type NmbrsHourCode = {
	/** Description of the hour code */
	code?: number | null;
	/** Hour code description */
	description?: string | null;
};

export type NmbrsHourCodesResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsHourCode> | null;
};

/** Fixed hour component object */
export type NmbrsHourComponentFixed = {
	/** Hour component unique identifier */
	hourComponentId?: string | null;
	/** Code of the hour component */
	hourCode?: number | null;
	/** Description of the hour component */
	hourCodeDescription?: string | null;
	/** Amount of hours to be registered on this hour component */
	hours?: number | null;
	costCenterId?: string | null;
	costUnitId?: string | null;
	/** Comment of the hour component */
	comment?: string | null;
	/** End year. Only applicable for fixed hour components */
	endYear?: number | null;
	/** End period. Only applicable for fixed hour components */
	endPeriod?: number | null;
	/** Time at which the object was created, timezone CET */
	createdAt?: string | null;
};

export type NmbrsHourComponentFixedResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsHourComponentFixed> | null;
};

/** Fixed hour component object */
export type NmbrsHourComponentVariable = {
	/** Hour component unique identifier */
	hourComponentId?: string | null;
	/** Code of the hour component */
	hourCode?: number | null;
	/** Description of the hour component */
	hourCodeDescription?: string | null;
	/** Amount of hours to be registered on this hour component */
	hours?: number | null;
	costCenterId?: string | null;
	costUnitId?: string | null;
	/** Comment of the hour component */
	comment?: string | null;
	/** Time at which the object was created, timezone CET */
	createdAt?: string | null;
};

export type NmbrsHourComponentVariableResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsHourComponentVariable> | null;
};

export type NmbrsLeaseCar = {
	id?: string | null;
	brand?: string | null;
	model?: string | null;
	contractLeaseCompany?: string | null;
	contractNumber?: string | null;
	contractDuration?: number | null;
	leasingPriceMonth?: number | null;
	maxMileage?: number | null;
	priceMoreMileage?: number | null;
	priceLessMileage?: number | null;
	firstRegistrationDate?: string | null;
	co2Emissions?: number | null;
	licensePlate?: string | null;
	catalogValue?: number | null;
	startDate?: string | null;
	endDate?: string | null;
	createdAt?: string | null;
	changedAt?: string | null;
	reasonNoContribution?: NmbrsReasonNoContribution | null;
	contributionPrivatePercentage?: NmbrsContributionPrivatePercentage | null;
	contributionPrivateUse?: number | null;
	contributionNotDeductible?: number | null;
};

/** LeaveGroup Object */
export type NmbrsLeaveGroup = {
	leaveGroupId?: string | null;
	group?: string | null;
	description?: string | null;
};

export type NmbrsLeaveGroupsCompanyResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsLeaveGroup> | null;
};

/** Manager object */
export type NmbrsManager = {
	/** Manager unique identifier */
	managerId?: string | null;
	/** The manager's number */
	number?: number | null;
	/** The manager's first name */
	firstName?: string | null;
	/** The manager's last name */
	lastName?: string | null;
	/** The manager's gender */
	gender?: string | null;
	department?: NmbrsDepartment | null;
	function?: NmbrsFunction | null;
	/** The manager's phone number */
	phoneNumber?: string | null;
	/** The manager's cellphone */
	cellphone?: string | null;
	/** The manager's fax */
	fax?: string | null;
	/** The manager's email */
	email?: string | null;
};

export type NmbrsManagerBasic = {
	managerId?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
};

export type NmbrsManagerHistoricBasic = {
	managerId?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
	createdAt?: string | null;
	period?: NmbrsPeriod | null;
};

export type NmbrsManagerUserAccount = {
	managerId?: string | null;
	userAccount?: NmbrsUserAccount | null;
};

/** List of all managers */
export type NmbrsManagersListResponse = {
	pagination?: NmbrsPagination | null;
	/** List of all departments available for this debtor */
	data?: Array<NmbrsManager> | null;
};

export type NmbrsManagersUserAccountsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsManagerUserAccount> | null;
};

/** List of available marital status */
export type NmbrsMaritalStatus = string;

/** Nationality object */
export type NmbrsNationality = {
	codeISO?: string | null;
	description?: string | null;
};

export type NmbrsPagination = {
	pageNumber?: number | null;
	pageSize?: number | null;
	firstPage?: string | null;
	lastPage?: string | null;
	totalPages?: number | null;
	totalRecords?: number | null;
	nextPage?: string | null;
	previousPage?: string | null;
};

/** Partner information of an employee */
export type NmbrsPartner = {
	lastName?: string | null;
	firstName?: string | null;
	initials?: string | null;
	gender?: NmbrsGender | null;
	dateOfBirth?: string | null;
	typeOfRelationship?: NmbrsMaritalStatus | null;
	/** Start date of the relationship or wedding date */
	relationshipStartDate?: string | null;
	phoneNumber?: string | null;
	email?: string | null;
};

/** Payroll run object */
export type NmbrsPayrollRun = {
	payrollRunId?: string | null;
	number?: number | null;
	description?: string | null;
	year?: number | null;
	periodStart?: number | null;
	periodEnd?: number | null;
	createdAt?: string | null;
	type?: NmbrsRunType | null;
	locked?: boolean | null;
	control?: boolean | null;
	visibleEmployeeLogin?: boolean | null;
	visibleDocumentViewer?: boolean | null;
};

export type NmbrsPayrollRunResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsPayrollRun> | null;
};

/** Payroll workflow of a company for a given year. */
export type NmbrsPayrollWorkflow = {
	/** Year the workflow applies to. */
	year?: number | null;
	/** Workflow state for each period in the year. Contains a single entry when a specific period is requested. */
	periods?: Array<NmbrsPayrollWorkflowPeriod> | null;
};

/** A single action within a payroll workflow track. */
export type NmbrsPayrollWorkflowAction = {
	action?: NmbrsPayrollWorkflowCodeLabel | null;
	status?: NmbrsPayrollWorkflowCodeLabel | null;
	/** ISO-8601 UTC timestamp at which the action was executed. Returns null if the action has not run yet or if SOAP returned a sentinel/MinValue datetime. */
	runAt?: string | null;
};

/** The workflow action or status, identified by a stable numeric code and its label. Action codes are 1–12 and 16–23 (including 22 Create and Send Journal Entries). Status codes are 0–5 (None, Pending, Complete, Error, Waiting, Ignored). */
export type NmbrsPayrollWorkflowCodeLabel = {
	/** Numeric code identifying the action type or status. Action codes: 1–12, 16–23 (including 22). Status codes: 0–5. */
	code?: number | null;
	/** Label describing the action or status. */
	label?: string | null;
};

/** Workflow state of a single payroll period. */
export type NmbrsPayrollWorkflowPeriod = {
	/** Period number within the year. */
	period?: number | null;
	/** Tracks that make up the payroll workflow for this period. */
	tracks?: Array<NmbrsPayrollWorkflowTrack> | null;
};

export type NmbrsPayrollWorkflowResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsPayrollWorkflow> | null;
};

/** A single track of the payroll workflow, grouping related actions. */
export type NmbrsPayrollWorkflowTrack = {
	/** Name of the track, for example: Payroll run, Wage tax declaration, Pension export, Period. */
	name?: string | null;
	/** Overall status of the track. Allowed values: None, InProgress, Complete, Error, Waiting, Ignored. InProgress corresponds to SOAP Pending. A track with status None has no applicable actions for this period and an empty actions array. Tracks with status Complete and no actions are omitted by SOAP. */
	status?: string | null;
	/** Actions that belong to this track. Returns an empty array when the track has no actions. */
	actions?: Array<NmbrsPayrollWorkflowAction> | null;
};

export type NmbrsPensionExport = {
	pensionExportId?: string | null;
	serialNumber?: number | null;
	period?: number | null;
	year?: number | null;
	status?: string | null;
	sentAt?: string | null;
	correctionStartDate?: string | null;
	correctionEndDate?: string | null;
};

export type NmbrsPensionExportResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsPensionExport> | null;
};

export type NmbrsPeriod = {
	year?: number | null;
	period?: number | null;
};

/** List of available period table values for wage tax settings */
export type NmbrsPeriodTable = string;

/** Detailed employee object */
export type NmbrsPersonalInfo = {
	personalInfoId?: string | null;
	basicInfo?: NmbrsEmployeeBasic | null;
	birthInfo?: NmbrsEmployeeBirth | null;
	contactInfo?: NmbrsEmployeeContact | null;
	partnerInfo?: NmbrsEmployeePartnerInfo | null;
	emergencyInfo?: NmbrsEmployeeEmergencyInfo | null;
	period?: NmbrsPeriod | null;
	/** Time at which the object was created, timezone CET */
	createdAt?: string | null;
};

/** Employees list */
export type NmbrsPersonalInfos = {
	employeeId?: string | null;
	info?: Array<NmbrsPersonalInfo> | null;
};

export type NmbrsPricingTier = {
	title?: string | null;
	description?: string | null;
	maxItemsForTier?: number | null;
	isRecommended?: boolean | null;
};

export type NmbrsReasonNoContribution = {
	reasonNumber?: number | null;
	reason?: string | null;
};

/** Type of the run */
export type NmbrsRunType = string;

/** Salary object */
export type NmbrsSalary = {
	/** Salary unique identifier */
	salaryId?: string | null;
	/** Start date of the salary */
	startDate?: string | null;
	type?: NmbrsSalaryType | null;
	/** Value of the salary */
	value?: number | null;
	createdAt?: string | null;
	salaryTable?: NmbrsSalaryTable | null;
};

/** Salary table object */
export type NmbrsSalaryTable = {
	/** Salary table unique identifier */
	tableId?: string | null;
	/** Code of the salary table */
	tableCode?: number | null;
	/** Name of the salary table */
	tableName?: string | null;
	/** Scale of the salary table */
	scale?: {
		scaleId?: string | null;
		/** Code of the scale */
		scaleCode?: string | null;
		/** Description of the scale */
		scaleDescription?: string | null;
	} | null;
	/** Step of the salary table */
	step?: {
		stepId?: string | null;
		/** Code of the step */
		stepCode?: string | null;
		/** Description of the step */
		stepDescription?: string | null;
	} | null;
	/** Automatically increase step during this defined period */
	increaseStep?: {
		period?: number | null;
		year?: number | null;
	} | null;
	links?: Array<NmbrsHATEOAS> | null;
};

export type NmbrsSalaryTableContentResponse = {
	pagination?: NmbrsPagination | null;
	/** Display name of the salary table. */
	salaryTableName?: string | null;
	/** Year of the salary table version. */
	year?: number | null;
	/** Period number within the year of the salary table version. */
	period?: number | null;
	/** List of scales for this salary table version. Each scale contains its steps. */
	data?: Array<NmbrsSalaryTableVersionScale> | null;
};

/** Each salary table can have multiple versions, in which the value of the salary according to the CAOs. */
export type NmbrsSalaryTableObjectVersionsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsSalaryTableVersion> | null;
};

/** Version details */
export type NmbrsSalaryTableVersion = {
	versionId?: string | null;
	version?: number | null;
	year?: number | null;
	month?: number | null;
};

/** A salary scale within a salary table version, containing one or more steps. */
export type NmbrsSalaryTableVersionScale = {
	/** Unique identifier of this salary scale within the salary table version. */
	scaleId?: string | null;
	/** Code identifying the salary scale (e.g. "C 1", "C 2"). */
	scaleCode?: string | null;
	/** Display name of the salary scale (e.g. "Personeel commercie Schaal 1"). */
	scaleDescription?: string | null;
	/** List of steps within this scale, each with wage amounts per period. */
	steps?: Array<NmbrsSalaryTableVersionStep> | null;
};

/** A single step within a salary scale for a salary table version, with wage amounts per pay period. */
export type NmbrsSalaryTableVersionStep = {
	/** Unique identifier of this step within the salary table version scale. */
	stepId?: string | null;
	/** Code identifying the step within the scale, typically based on age or years of service (e.g. "16j", "0", "3"). */
	stepCode?: string | null;
	/** Human-readable label for the step code (e.g. "16 jaar", "0 functiejaren", "3 functiejaren"). */
	stepDescription?: string | null;
	/** Gross wage amount per calendar month in the company's currency. Returns null if not applicable. */
	amountMonth?: number | null;
	/** Gross wage amount per four-week period in the company's currency. Returns null if not applicable. */
	amountFourWeeks?: number | null;
	/** Gross wage amount per week in the company's currency. Returns null if not applicable. */
	amountWeek?: number | null;
	/** Gross wage amount per hour in the company's currency. Returns null if not applicable. */
	amountHour?: number | null;
};

/** Type of the salary. Read more about it: https://support.nmbrs.com/hc/en-us/articles/360011891091-Register-salary */
export type NmbrsSalaryType = string;

/** Schedule object */
export type NmbrsSchedule = {
	/** Schedule identifier */
	scheduleId?: string | null;
	/** Schedule Start Date */
	startDate?: string | null;
	/** Partime Percentage */
	parttimePercentage?: number | null;
	/** Hour per week */
	hoursPerWeek?: number | null;
	/** Days per week */
	daysPerWeek?: number | null;
	week1?: NmbrsScheduleHours | null;
	week2?: NmbrsScheduleHours | null;
	/** Time at which the object was created, timezone CET */
	createdAt?: string | null;
};

export type NmbrsScheduleCompanyResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsCompanySchedule> | null;
};

/** Schedule hours */
export type NmbrsScheduleHours = {
	/** Monday */
	hoursMonday?: number | null;
	/** Tuesday */
	hoursTuesday?: number | null;
	/** Wednesday */
	hoursWednesday?: number | null;
	/** Thursday */
	hoursThursday?: number | null;
	/** Friday */
	hoursFriday?: number | null;
	/** Saturday */
	hoursSaturday?: number | null;
	/** Sunday */
	hoursSunday?: number | null;
};

export type NmbrsSubscription = {
	userId?: string | null;
	status?: string | null;
	pricingTier?: NmbrsPricingTier | null;
	itemName?: string | null;
};

export type NmbrsSubscriptionResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsSubscription> | null;
};

export type NmbrsUpdateAddressResponse = {
	/** Address identifier */
	addressId?: string | null;
};

export type NmbrsUpdateBankAccountResponse = {
	bankAccountId?: string | null;
};

export type NmbrsUpdateEmployeeContractResponse = {
	employeeContractId?: string | null;
};

export type NmbrsUpdateEmployeeDepartmentResponse = {
	employeeDepartmentId?: string | null;
};

export type NmbrsUpdateEmployeeFunctionResponse = {
	employeeFunctionId?: string | null;
};

export type NmbrsUpdateEmployeeManagerResponse = {
	employeeManagerId?: string | null;
};

export type NmbrsUpdateEmploymentResponse = {
	employmentId?: string | null;
};

export type NmbrsUpdateFixedHourComponentResponse = {
	/** Updated hour component Id */
	hourComponentId?: string | null;
};

export type NmbrsUpdateFixedWageComponentResponse = {
	fixedWageComponentId?: string | null;
};

export type NmbrsUpdatePersonalInfoResponse = {
	personalInfoId?: string | null;
};

export type NmbrsUpdateSalaryResponse = {
	/** Salary history identifier */
	salaryId?: string | null;
};

export type NmbrsUpdateScheduleResponse = {
	scheduleId?: string | null;
};

export type NmbrsUpdateSocialSecurityNumberResponse = {
	personalnfoId?: string | null;
};

export type NmbrsUpdateVariableHourComponentResponse = {
	/** Updated hour component Id */
	hourComponentId?: string | null;
};

export type NmbrsUpdateVariableWageComponentResponse = {
	variableWagecomponentId?: string | null;
};

export type NmbrsUserAccount = {
	userAccountId?: string | null;
	userAccountType?: string | null;
	email?: string | null;
	name?: string | null;
	debtorId?: string | null;
	tenantId?: string | null;
	language?: string | null;
};

export type NmbrsUserInfo = {
	name?: string | null;
	email?: string | null;
	language?: string | null;
	debtorId?: string | null;
	userId?: string | null;
};

export type NmbrsUserInfoResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsUserInfo> | null;
};

export type NmbrsVariableDaysWorked = {
	days?: number | null;
	daysForWageComponentsPerDay?: number | null;
};

export type NmbrsVariableDaysWorkedResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsVariableDaysWorked> | null;
};

export type NmbrsVariableWageComponent = {
	variableWageComponentId?: string | null;
	code?: number | null;
	value?: number | null;
	comment?: string | null;
	costCenterId?: string | null;
	costUnitId?: string | null;
	createdAt?: string | null;
};

export type NmbrsWageCode = {
	wageCodeId?: string | null;
	code?: number | null;
	description?: string | null;
	continuityType?: string | null;
};

export type NmbrsWageModel = {
	id?: string | null;
	number?: number | null;
	name?: string | null;
	wageCodes?: Array<NmbrsWageCode> | null;
};

export type NmbrsWageTax = {
	wageTaxId?: string | null;
	serialNumber?: number | null;
	totalGeneral?: number | null;
	paymentReference?: string | null;
	period?: number | null;
	year?: number | null;
	status?: string | null;
	sentAt?: string | null;
	periodStart?: string | null;
	periodEnd?: string | null;
	correctionPeriodStart?: string | null;
	correctionPeriodEnd?: string | null;
};

export type NmbrsWageTaxResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsWageTax> | null;
};

export type NmbrsWorkCost = {
	period?: {
		year?: number | null;
		period?: number | null;
	} | null;
	workCostPayroll?: number | null;
	workCostFinancial?: number | null;
	fiscalWage?: number | null;
	workCostAvailable?: number | null;
	workCostBase?: number | null;
	workCostToPay?: number | null;
	workCostEstimated?: number | null;
	workCostPaid?: number | null;
};

export type NmbrsWorkCostsResponse = {
	pagination?: NmbrsPagination | null;
	data?: Array<NmbrsWorkCost> | null;
};

export type NmbrsOperationInputs = {
	'absenceManagers.listByDebtor': {
		/** Unique identifier of the debtor */
		debtorId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'absenceRegistrations.create': {
		/** Unique identifier of the company */
		companyId: string;
		/** Unique identifier of the employee */
		employeeId: string;
		/** Unique identifier of the absence dossier */
		absenceDossierId: string;
		/** The date the absence takes effect. Must be on or after the start date of the currently active registration. Distinct from registrationStartDate, which is the date the registration was recorded. No time component. */
		startDate: string;
		/** The date the registration was recorded. Must be on or after the start date of the currently active registration. No time component. */
		registrationStartDate: string;
		/** New absence percentage. Must be greater than 0 (use the recovery endpoint for full recovery); 100 is valid. */
		percentage: number;
		endDate?: string | null;
		registrationEndDate?: string | null;
		/** Optional remark; must not contain medical information. */
		remark?: string | null;
	};
	'absenceRegistrations.update': {
		/** Unique identifier of the company */
		companyId: string;
		/** Unique identifier of the employee */
		employeeId: string;
		/** Unique identifier of the absence dossier */
		absenceDossierId: string;
		/** Unique identifier of the absence registration within the dossier; matches absenceId in employeeAbsences of GET employee absences history */
		absenceId: string;
		/** The date the absence registration takes effect. No time component. */
		startDate: string;
		/** The date the registration was recorded. No time component. */
		registrationStartDate: string;
		/** The absence percentage. Must be greater than 0. Not reset on recovery; historical record keeps the value (e.g. 50%). */
		percentage: number;
		/** Last day of absence. Null to keep the registration open (correction only). When closing, must be provided together with registrationEndDate. */
		endDate?: string | null;
		/** Reporting date for closing the registration. Null to keep the registration open (correction only). When closing, must be provided together with endDate. */
		registrationEndDate?: string | null;
		/** Optional remark; must not contain medical information. */
		remark?: string | null;
	};
	'absences.create': {
		/** Unique identifier of the company */
		companyId: string;
		/** Unique identifier of the employee */
		employeeId: string;
		startDate: string;
		registrationStartDate: string;
		percentage: number;
		/** Optional remark; must not contain medical information. */
		remark?: string | null;
		dossierType: NmbrsEmployeeAbsenceDossierTypeInput;
		cause: NmbrsEmployeeAbsenceCauseInput;
		/** Optional case manager; null when no case manager is assigned. */
		caseManagerId?: string | null;
		mobilityIssues: boolean;
	};
	'absences.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this changedAt date */
		changedFrom?: string;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'accountantContacts.getByDebtor': {
		/** Unique identifier of the debtor */
		debtorId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'addresses.create': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** Wheter the address is the default */
		isDefault?: boolean | null;
		type: NmbrsAddressTypeInput;
		/** Name of the street */
		street: string;
		/** NL-only - House number */
		houseNumber?: string | null;
		/** NL-only - Additional house number information */
		houseNumberAddition?: string | null;
		/** Postal code */
		postalCode?: string | null;
		/** City */
		city: string;
		/** State/province name */
		stateProvince?: string | null;
		/** Two-letter ISO country code */
		countryISOCode: string;
		period?: NmbrsPeriodInput;
	};
	'addresses.listCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'addresses.listEmployees': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'bankAccounts.create': {
		/** Unique identifier of the employee */
		employeeId: string;
		number?: string;
		description?: string;
		IBAN: string;
		city?: string;
		name?: string;
		bankAccountType?: NmbrsBankAccountTypeInput;
	};
	'bankAccounts.listCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'bankAccounts.listEmployees': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'bankAccounts.update': {
		/** Unique identifier of the employee */
		employeeId: string;
		bankAccountId: string;
		number?: string;
		description?: string;
		IBAN?: string;
		city?: string;
		name?: string;
		countryCode?: string;
	};
	'children.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'companies.list': {
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'companies.listByDebtor': {
		/** Unique identifier of the debtor */
		debtorId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'companyCars.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results starting from this changedAt date */
		changedFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'contactPersons.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'contracts.create': {
		/** Unique identifier of the employee */
		employeeId: string;
		startDate: string;
		trialPeriod?: string | null;
		endDate?: string | null;
		indefinite: boolean;
		writtenContract?: boolean | null;
		hoursPerWeek?: number | null;
	};
	'contracts.delete': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** Unique identifier of the employee contract */
		contractId: string;
	};
	'contracts.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'contracts.update': {
		/** Unique identifier of the employee */
		employeeId: string;
		contractId?: string;
		trialPeriod?: string | null;
		endDate?: string | null;
		indefinite: boolean | null;
		writtenContract?: boolean | null;
		hoursPerWeek?: number | null;
	};
	'costCenters.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'costCenters.listCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Number of the page to be retrieved */
		pageNumber?: number;
	};
	'costCenters.update': {
		/** Unique identifier of the employee */
		employeeId: string;
		employeeCostCenters?: Array<NmbrsEmployeeCostCentersForUpdateInput>;
		period?: NmbrsPeriodInput;
	};
	'costPerHour.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results for a specific employee */
		employeeId?: string;
		/** Year of the search (use together with the period). If empty, returns the current period. */
		year?: number;
		/** Period of the search (use together with the year). If empty, returns the current period. */
		period?: number;
	};
	'costUnits.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Number of the page to be retrieved */
		pageNumber?: number;
	};
	'countries.list': {
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'days.create': {
		/** Unique identifier of the employee */
		employeeId: string;
		days: number;
		daysForWageComponentsPerDay?: number | null;
		endPeriod?: number | null;
		endYear?: number | null;
		periodDetails?: NmbrsPeriodPostInput;
	};
	'days.listByEmployee': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** Year of the search (use together with the period). If empty, returns the current period. */
		year?: number;
		/** Period of the search (use together with the year). If empty, returns the current period. */
		period?: number;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'debtors.get': {
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'debtors.list': {
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'debtors.listByDebtor': {
		/** Unique identifier of the debtor */
		debtorId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'departments.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'departments.listByDebtor': {
		/** Unique identifier of the debtor */
		debtorId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'departments.update': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** Department unique identifier */
		departmentId: string;
		periodDetails?: NmbrsPeriodInput;
	};
	'documentFolders.list': {
		/** Unique identifier of the employee */
		employeeId: string;
	};
	'documentTypes.list': {
		/** Unique identifier of the employee */
		employeeId: string;
	};
	'documents.upload': {
		/** Unique identifier of the employee */
		employeeId: string;
		number?: string | null;
		description?: string | null;
		isVisibleForEmployee?: boolean;
		type?: string | null;
		folder?: string | null;
		validFrom?: string | null;
		validTo?: string | null;
		file: FileInput;
		fileName: string;
		fileExtension: string;
	};
	'employeeTemplates.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Number of the page to be retrieved */
		pageNumber?: number;
	};
	'employees.create': {
		/** Unique identifier of the company */
		companyId: string;
		PersonalInfo?: NmbrsCreatePersonalInfoInput;
		AdditionalEmployeeInfo?: NmbrsAdditionalEmployeeInfoInput;
	};
	'employees.get': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'employees.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Type of the employee. You can send a list of types to be retrieved. Possible types: applicant, newHire, payroll, formerPayroll, external, formerExternal, rejectedApplicant */
		employeeType?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
	};
	'employees.listByPayrollRun': {
		/** Unique identifier of the company */
		companyId: string;
		/** Unique identifier of the payroll run */
		payrollRunId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Year of the search (use together with the period). If empty, returns the current period. */
		year?: number;
	};
	'employments.clearEndOfService': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** Unique identifier of the employment */
		employmentId: string;
	};
	'employments.create': {
		/** Unique identifier of the employee */
		employeeId: string;
		startDate: string;
		seniorityDate?: string | null;
	};
	'employments.delete': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** Unique identifier of the employment */
		employmentId: string;
	};
	'employments.get': {
		/** year */
		Year: number;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'employments.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
		/** Filter for results starting from this changedAt date */
		changedFrom?: string;
	};
	'employments.update': {
		/** Unique identifier of the employee */
		employeeId: string;
		employmentId?: string;
		seniorityDate?: string | null;
		endOfServiceDate?: string | null;
		endOfContractReason?: number | null;
	};
	'extraFieldSettings.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'extraFields.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** filter employees that have extra fields of the given type */
		extraFieldType?:
			| 'text'
			| 'decimal'
			| 'number'
			| 'date'
			| 'yesNo'
			| 'textDate';
	};
	'fixedHours.create': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** Code of the hour component */
		hourCode: number;
		/** Amount of hours to be registered on this hour component */
		hours: number;
		costCenterId?: string | null;
		costUnitId?: string | null;
		/** Comment of the hour component */
		comment?: string | null;
		/** End year. Until which year the hour component is valid. */
		endYear?: number;
		/** End period. Until which period the hour component is valid. */
		endPeriod?: number;
		periodDetails?: NmbrsPeriodPostInput;
	};
	'fixedHours.listByEmployee': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** Year of the search (use together with the period). If empty, returns the current period. */
		year?: number;
		/** Period of the search (use together with the year). If empty, returns the current period. */
		period?: number;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
	};
	'fixedHours.update': {
		/** Unique identifier of the employee */
		employeeId: string;
		hourComponentId: string;
		/** Code of the hour component */
		hourCode?: number | null;
		/** Amount of hours to be registered on this hour component */
		hours?: number | null;
		costCenterId?: string | null;
		costUnitId?: string | null;
		/** Comment of the hour component */
		comment?: string | null;
		/** End year. Until which year the hour component is valid. */
		endYear?: number | null;
		/** End period. Until which period the hour component is valid. */
		endPeriod?: number | null;
		periodDetails?: NmbrsPeriodPostInput;
	};
	'fixedWageComponents.create': {
		/** Unique identifier of the employee */
		employeeId: string;
		code: number;
		value: number | null;
		endYear?: number | null;
		endPeriod?: number | null;
		comment?: string | null;
		costCenterId?: string | null;
		costUnitId?: string | null;
		periodDetails?: NmbrsPeriodInput;
		unprotectedMode?: boolean;
	};
	'fixedWageComponents.listCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Year of the search. If empty, returns the current year. */
		year?: number;
		/** Period of the search (use together with the year) */
		period?: number;
	};
	'fixedWageComponents.listEmployees': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
		/** Period of the search (use together with the year). If empty, returns the current period. */
		period?: number;
		/** Year of the search (use together with the period). If empty, returns the current period. */
		year?: number;
	};
	'fixedWageComponents.update': {
		/** Unique identifier of the employee */
		employeeId: string;
		fixedWageComponentId: string;
		code?: number | null;
		value?: number | null;
		endYear?: number | null;
		endPeriod?: number | null;
		comment?: string | null;
		costCenterId?: string | null;
		costUnitId?: string | null;
		periodDetails?: NmbrsPeriodPostInput;
	};
	'functions.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'functions.listByDebtor': {
		/** Unique identifier of the debtor */
		debtorId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'functions.update': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** Function unique identifier */
		functionId: string;
		periodDetails?: NmbrsPeriodInput;
	};
	'hourCodes.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'hours.delete': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** unique identifier of hour component */
		hourComponentId: string;
	};
	'labourAgreementSettings.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'leaveBalances.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results for a specific employee */
		employeeId?: string;
		/** Filter for results for a specific leave group */
		leaveGroupId?: string;
	};
	'leaveGroups.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'leaveRequests.create': {
		/** Unique identifier of the employee */
		employeeId: string;
		startDate: string;
		endDate: string;
		/** Amount of hours to be registered on this hour component */
		hours: number;
		leaveGroupId: string;
		description?: string;
		status: NmbrsLeaveStatusInput;
		type: NmbrsLeaveUsageTypeInput;
	};
	'leaveRequests.delete': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** Unique identifier of a leave request */
		leaverequestId: string;
	};
	'leaveRequests.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this changedAt date */
		changedFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
		/** Year of the search, takes the current year of the company when left empty */
		year?: number;
		/** Filter based on the status of leave requests */
		status?: 'Approved' | 'Pending' | 'Rejected' | 'Cancelled';
		/** Filter based on the usage type of leave requests */
		type?: 'Withdrawal' | 'Store' | 'Expired';
		/** Filter for results for a specific leave group */
		leaveGroupId?: string;
	};
	'managers.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'managers.listByDebtor': {
		/** Unique identifier of the debtor */
		debtorId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'managers.update': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** Manager unique identifier */
		managerId: string;
		periodDetails?: NmbrsPeriodInput;
	};
	'parentalLeave.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
		/** Year of the search, takes the current year of the company when left empty */
		year?: number;
	};
	'partners.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'payrollRuns.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Year of the search. If empty, returns the current year. */
		year?: number;
	};
	'payrollWorkflows.get': {
		/** Unique identifier of the company */
		companyId: string;
		/** Year of the search. If empty, returns the current year. */
		year?: number;
		/** Period of the search (use together with the year). If empty, returns all periods of the year. */
		period?: number;
	};
	'pensionExports.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Year of the search. If empty, returns the current year. */
		year?: number;
	};
	'periods.getCurrent': {
		/** Unique identifier of the company */
		companyId: string;
	};
	'personalInfo.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'personalInfo.update': {
		/** Unique identifier of the employee */
		employeeId: string;
		basicInfo?: NmbrsUpdateEmployeeBasicInput;
		birthInfo?: NmbrsUpdateEmployeeBirthInput;
		contactInfo?: NmbrsEmployeeContactInput;
		partnerInfo?: NmbrsUpdatePartnerInfoInput;
		period?: NmbrsPeriodInput;
	};
	'privateInfo.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
	};
	'privateInfo.updateSocialSecurityNumber': {
		/** Unique identifier of the employee */
		employeeId: string;
		socialSecurityNumber?: string;
	};
	'salaries.create': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** Start date of the salary */
		startDate: string;
		type?: NmbrsSalaryTypeInput;
		/** Value of the salary */
		value?: number;
		salaryTable?: {
			/** Unique identifier of the salary table */
			salaryTableId?: string;
			/** Unique identifier of the scale */
			scaleId?: string;
			/** Unique identifier of the step */
			stepId?: string;
			/** Automatically increase step during this defined period */
			increaseStep?: {
				/** 12 */
				period?: number;
				/** 2021 */
				year?: number;
			};
		};
	};
	'salaries.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'salaryTables.getContent': {
		/** Unique identifier of the company */
		companyId: string;
		/** Unique identifier of the salary table version whose scales, steps, and wage amounts are returned. */
		salaryTableVersionId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'salaryTables.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'salaryTables.listVersions': {
		/** Salary table to be retrieved */
		salaryTableId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'schedules.create': {
		/** Unique identifier of the employee */
		employeeId: string;
		startDate: string;
		hoursPerWeek?: number | null;
		week1?: NmbrsScheduleHoursInput;
		week2?: NmbrsScheduleHoursInput;
	};
	'schedules.listCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Year of the search (use together with the period). If empty, returns the current period. */
		year?: number;
		/** Period of the search (use together with the year). If empty, returns the current period. */
		period?: number;
	};
	'schedules.listEmployees': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'subscriptions.get': {
		/** name of the subscription/add-on */
		subscriptionName: 'hire' | 'perform';
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'svwSettings.create': {
		/** Unique identifier of the employee */
		employeeId: string;
		ZW?: boolean;
		WW?: boolean;
		waoWia?: boolean;
		/** - 1 - 4 - 6 - 7 - 11 - 18 - 21 - 22 - 23 - 24 - 79 - 81 - 82 - 83 */
		natureOfEmployment: number;
		/** Only applied when nature of employment is 11 | Temporary worker - 1 - 3 - 4 - 5 - 6 - 17 - 18 - 19 - 38 - 40 - 41 - 43 */
		phaseClassification?: number;
		codeZvw: 'A' | 'B' | 'G' | 'H' | 'I' | 'K' | 'L' | 'M' | 'N';
		taxSequenceNumber: number;
		/** - 0 - 1 - 2 - 3 */
		incomeRelatedContributionZvw: number;
		influenceObligedInsurance: 0 | 'A' | 'B' | 'D' | 'E';
		wageCostBenefit?: {
			/** By default no wage cost benefit is applied - 0 - 14 - 15 - 16 - 17 */
			code?: number;
			endPeriod?: number;
			endYear?: number;
		};
		CAO?: number;
		/** Only applied in case nature of employment is Payrolling */
		hirerCAO?: number;
		period?: NmbrsPeriodInput;
	};
	'svwSettings.getCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Period of the search (use together with the year). If empty, returns the current period. */
		period?: number;
		/** Year of the search (use together with the period). If empty, returns the current period. */
		year?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
	};
	'svwSettings.listEmployees': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'userAccounts.getCurrent': {
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'userAccounts.listEmployees': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'userAccounts.listManagers': {
		/** Unique identifier of the debtor */
		debtorId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'variableDays.create': {
		/** Unique identifier of the employee */
		employeeId: string;
		days: number;
		daysForWageComponentsPerDay?: number | null;
		periodDetails?: NmbrsPeriodPostInput;
	};
	'variableDays.listByEmployee': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** Year of the search (use together with the period). If empty, returns the current period. */
		year?: number;
		/** Period of the search (use together with the year). If empty, returns the current period. */
		period?: number;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
	};
	'variableHours.create': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** Code of the hour component */
		hourCode: number;
		/** Amount of hours to be registered on this hour component */
		hours: number;
		/** Comment of the hour component */
		comment?: string | null;
		costCenterId?: string | null;
		costUnitId?: string | null;
		periodDetails?: NmbrsPeriodPostInput;
	};
	'variableHours.listByEmployee': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** Year of the search (use together with the period). If empty, returns the current period. */
		year?: number;
		/** Period of the search (use together with the year). If empty, returns the current period. */
		period?: number;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
	};
	'variableHours.update': {
		/** Unique identifier of the employee */
		employeeId: string;
		hourComponentId: string;
		/** Code of the hour component */
		hourCode?: number | null;
		/** Amount of hours to be registered on this hour component */
		hours?: number | null;
		costCenterId?: string | null;
		costUnitId?: string | null;
		/** Comment of the hour component */
		comment?: string | null;
		periodDetails?: NmbrsPeriodPostInput;
	};
	'variableWageComponents.create': {
		/** Unique identifier of the employee */
		employeeId: string;
		code: number;
		value: number | null;
		comment?: string | null;
		costCenterId?: string | null;
		costUnitId?: string | null;
		periodDetails?: NmbrsPeriodInput;
		unprotectedMode?: boolean;
	};
	'variableWageComponents.createMany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Employee entries to process. Each entry is employeeId, periodDetails, and wageComponentItems. Minimum 1 entry. */
		employees: Array<NmbrsCreateVariableWageComponentsBatchEmployeeInput>;
	};
	'variableWageComponents.listCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Year of the search. If empty, returns the current year. */
		year?: number;
	};
	'variableWageComponents.listEmployees': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
		/** Period of the search (use together with the year). If empty, returns the current period. */
		period?: number;
		/** Year of the search (use together with the period). If empty, returns the current period. */
		year?: number;
	};
	'variableWageComponents.update': {
		/** Unique identifier of the employee */
		employeeId: string;
		variableWagecomponentId: string | null;
		code?: number | null;
		value?: number | null;
		comment?: string | null;
		costCenterId?: string | null;
		costUnitId?: string | null;
		periodDetails?: NmbrsPeriodPostInput;
	};
	'wageComponents.delete': {
		/** Unique identifier of the employee */
		employeeId: string;
		/** unique identifier of the employee wagecomponent */
		wagecomponentId: string;
	};
	'wageModels.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Period of the search (use together with the year). If empty, returns the current period. */
		period?: number;
		/** Year of the search (use together with the period). If empty, returns the current period. */
		year?: number;
	};
	'wageTaxSettings.create': {
		/** Unique identifier of the employee */
		employeeId: string;
		wageTax: boolean;
		wageTaxRebate: boolean;
		singleElderlyDiscount: boolean;
		colorTable: NmbrsColorTableInput;
		periodTable: NmbrsPeriodTableInput;
		/** See Nmbrs UI for available values */
		incomeType: string;
		specialAnnualSalaryRate?: number;
		/** See Nmbrs UI for available values */
		specialTable: string;
		differentSpecialRate?: number | null;
		Calc30PercentRuling?: NmbrsCalc30PercentRulingInput;
		period: NmbrsPeriodInput;
	};
	'wageTaxSettings.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Filter for results starting from this createdAt date */
		createdFrom?: string;
		/** Filter for results for a specific employee */
		employeeId?: string;
	};
	'wageTaxes.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Year of the search (use together with the period). If empty, returns the current period. */
		year?: number;
	};
	'workCosts.listByCompany': {
		/** Unique identifier of the company */
		companyId: string;
		/** Size of the page. Max 100. */
		pageSize?: number;
		/** Number of the page to be retrieved */
		pageNumber?: number;
		/** Year of the search. If empty, uses the company current year. */
		year?: number;
	};
};

export type NmbrsOperationOutputs = {
	'absenceManagers.listByDebtor':
		| NmbrsAbsenceCaseManagersListResponse
		| { ok: true; status: number; body?: unknown };
	'absenceRegistrations.create':
		| NmbrsCreateEmployeeAbsenceRegistrationResponse
		| { ok: true; status: number; body?: unknown };
	'absenceRegistrations.update':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: NmbrsJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'absences.create':
		| NmbrsCreateEmployeeAbsenceResponse
		| { ok: true; status: number; body?: unknown };
	'absences.listByCompany':
		| NmbrsEmployeesAbsencesResponse
		| { ok: true; status: number; body?: unknown };
	'accountantContacts.getByDebtor':
		| NmbrsAccountantContactPersonsResponse
		| { ok: true; status: number; body?: unknown };
	'addresses.create':
		| NmbrsUpdateAddressResponse
		| { ok: true; status: number; body?: unknown };
	'addresses.listCompany':
		| NmbrsCompanyAddressResponse
		| { ok: true; status: number; body?: unknown };
	'addresses.listEmployees':
		| NmbrsEmployeesAddressessResponse
		| { ok: true; status: number; body?: unknown };
	'bankAccounts.create':
		| NmbrsCreateBankAccountResponse
		| { ok: true; status: number; body?: unknown };
	'bankAccounts.listCompany':
		| NmbrsCompanyBankAccountResponse
		| { ok: true; status: number; body?: unknown };
	'bankAccounts.listEmployees':
		| NmbrsEmployeesBankAccountsResponse
		| { ok: true; status: number; body?: unknown };
	'bankAccounts.update':
		| NmbrsUpdateBankAccountResponse
		| { ok: true; status: number; body?: unknown };
	'children.listByCompany':
		| NmbrsEmployeeChildrenResponse
		| { ok: true; status: number; body?: unknown };
	'companies.list':
		| NmbrsCompanyListResponse
		| { ok: true; status: number; body?: unknown };
	'companies.listByDebtor':
		| NmbrsCompanyListResponse
		| { ok: true; status: number; body?: unknown };
	'companyCars.listByCompany':
		| NmbrsEmployeesLeaseCarsResponse
		| { ok: true; status: number; body?: unknown };
	'contactPersons.listByCompany':
		| NmbrsCompanyContactPersonResponse
		| { ok: true; status: number; body?: unknown };
	'contracts.create':
		| NmbrsCreateContractResponse
		| { ok: true; status: number; body?: unknown };
	'contracts.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: NmbrsJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Nmbrs accepted the call; it answered with no body. */ success: true;
		  };
	'contracts.listByCompany':
		| NmbrsEmployeesContractsResponse
		| { ok: true; status: number; body?: unknown };
	'contracts.update':
		| NmbrsUpdateEmployeeContractResponse
		| { ok: true; status: number; body?: unknown };
	'costCenters.listByCompany':
		| NmbrsEmployeesCostCentersResponse
		| { ok: true; status: number; body?: unknown };
	'costCenters.listCompany':
		| NmbrsCostCenterCompanyResponse
		| { ok: true; status: number; body?: unknown };
	'costCenters.update':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: NmbrsJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'costPerHour.listByCompany':
		| NmbrsEmployeesCostPerHourResponse
		| { ok: true; status: number; body?: unknown };
	'costUnits.listByCompany':
		| NmbrsCostUnitCompanyResponse
		| { ok: true; status: number; body?: unknown };
	'countries.list':
		| NmbrsCountriesResponse
		| { ok: true; status: number; body?: unknown };
	'days.create':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: NmbrsJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'days.listByEmployee':
		| NmbrsFixedDaysWorkedResponse
		| { ok: true; status: number; body?: unknown };
	'debtors.get':
		| NmbrsDebtorInfoResponse
		| { ok: true; status: number; body?: unknown };
	'debtors.list':
		| NmbrsDebtorListResponse
		| { ok: true; status: number; body?: unknown };
	'debtors.listByDebtor':
		| NmbrsDebtorTagsListResponse
		| { ok: true; status: number; body?: unknown };
	'departments.listByCompany':
		| NmbrsEmployeesDepartmentsResponse
		| { ok: true; status: number; body?: unknown };
	'departments.listByDebtor':
		| NmbrsDepartmentListResponse
		| { ok: true; status: number; body?: unknown };
	'departments.update':
		| NmbrsUpdateEmployeeDepartmentResponse
		| { ok: true; status: number; body?: unknown };
	'documentFolders.list':
		| NmbrsDocumentFolderResponse
		| { ok: true; status: number; body?: unknown };
	'documentTypes.list':
		| NmbrsEmployeeDocumentTypesResponse
		| { ok: true; status: number; body?: unknown };
	'documents.upload':
		| NmbrsCreateEmployeeDocumentResponse
		| { ok: true; status: number; body?: unknown };
	'employeeTemplates.listByCompany':
		| NmbrsDefaultEmployeeTemplateResponse
		| { ok: true; status: number; body?: unknown };
	'employees.create':
		| NmbrsCreateEmployeeResponse
		| { ok: true; status: number; body?: unknown };
	'employees.get':
		| NmbrsEmployeeInfoResponse
		| { ok: true; status: number; body?: unknown };
	'employees.listByCompany':
		| NmbrsEmployeeListResponse
		| { ok: true; status: number; body?: unknown };
	'employees.listByPayrollRun':
		| NmbrsEmployeesInPayrollRunResponse
		| { ok: true; status: number; body?: unknown };
	'employments.clearEndOfService':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: NmbrsJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Nmbrs accepted the call; it answered with no body. */ success: true;
		  };
	'employments.create':
		| NmbrsCreateEmploymentResponse
		| { ok: true; status: number; body?: unknown };
	'employments.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: NmbrsJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Nmbrs accepted the call; it answered with no body. */ success: true;
		  };
	'employments.get':
		| NmbrsEndContractReasonsResponse
		| { ok: true; status: number; body?: unknown };
	'employments.listByCompany':
		| NmbrsEmployeesEmploymentsResponse
		| { ok: true; status: number; body?: unknown };
	'employments.update':
		| NmbrsUpdateEmploymentResponse
		| { ok: true; status: number; body?: unknown };
	'extraFieldSettings.listByCompany':
		| NmbrsExtraFieldSettingsResponse
		| { ok: true; status: number; body?: unknown };
	'extraFields.listByCompany':
		| NmbrsEmployeeExtraFieldsResponse
		| { ok: true; status: number; body?: unknown };
	'fixedHours.create':
		| NmbrsCreateFixedHourComponentResponse
		| { ok: true; status: number; body?: unknown };
	'fixedHours.listByEmployee':
		| NmbrsHourComponentFixedResponse
		| { ok: true; status: number; body?: unknown };
	'fixedHours.update':
		| NmbrsUpdateFixedHourComponentResponse
		| { ok: true; status: number; body?: unknown };
	'fixedWageComponents.create':
		| NmbrsCreateFixedWageComponentResponse
		| { ok: true; status: number; body?: unknown };
	'fixedWageComponents.listCompany':
		| NmbrsCompanyFixedWageComponentResponse
		| { ok: true; status: number; body?: unknown };
	'fixedWageComponents.listEmployees':
		| NmbrsEmployeesFixedWageComponentResponse
		| { ok: true; status: number; body?: unknown };
	'fixedWageComponents.update':
		| NmbrsUpdateFixedWageComponentResponse
		| { ok: true; status: number; body?: unknown };
	'functions.listByCompany':
		| NmbrsEmployeesFunctionsResponse
		| { ok: true; status: number; body?: unknown };
	'functions.listByDebtor':
		| NmbrsFunctionListResponse
		| { ok: true; status: number; body?: unknown };
	'functions.update':
		| NmbrsUpdateEmployeeFunctionResponse
		| { ok: true; status: number; body?: unknown };
	'hourCodes.listByCompany':
		| NmbrsHourCodesResponse
		| { ok: true; status: number; body?: unknown };
	'hours.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: NmbrsJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Nmbrs accepted the call; it answered with no body. */ success: true;
		  };
	'labourAgreementSettings.listByCompany':
		| NmbrsEmployeesLabourAgreementsResponse
		| { ok: true; status: number; body?: unknown };
	'leaveBalances.listByCompany':
		| NmbrsEmployeeLeaveBalancesResponse
		| { ok: true; status: number; body?: unknown };
	'leaveGroups.listByCompany':
		| NmbrsLeaveGroupsCompanyResponse
		| { ok: true; status: number; body?: unknown };
	'leaveRequests.create':
		| NmbrsCreateLeaveRequestResponse
		| { ok: true; status: number; body?: unknown };
	'leaveRequests.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: NmbrsJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Nmbrs accepted the call; it answered with no body. */ success: true;
		  };
	'leaveRequests.listByCompany':
		| NmbrsEmployeesLeaveRequestsResponse
		| { ok: true; status: number; body?: unknown };
	'managers.listByCompany':
		| NmbrsEmployeesManagersResponse
		| { ok: true; status: number; body?: unknown };
	'managers.listByDebtor':
		| NmbrsManagersListResponse
		| { ok: true; status: number; body?: unknown };
	'managers.update':
		| NmbrsUpdateEmployeeManagerResponse
		| { ok: true; status: number; body?: unknown };
	'parentalLeave.listByCompany':
		| NmbrsEmployeesParentalLeaveResponse
		| { ok: true; status: number; body?: unknown };
	'partners.listByCompany':
		| NmbrsEmployeesPartnersResponse
		| { ok: true; status: number; body?: unknown };
	'payrollRuns.listByCompany':
		| NmbrsPayrollRunResponse
		| { ok: true; status: number; body?: unknown };
	'payrollWorkflows.get':
		| NmbrsPayrollWorkflowResponse
		| { ok: true; status: number; body?: unknown };
	'pensionExports.listByCompany':
		| NmbrsPensionExportResponse
		| { ok: true; status: number; body?: unknown };
	'periods.getCurrent':
		| NmbrsCompanyPeriodResponse
		| { ok: true; status: number; body?: unknown };
	'personalInfo.listByCompany':
		| NmbrsEmployeesPersonalInfoResponse
		| { ok: true; status: number; body?: unknown };
	'personalInfo.update':
		| NmbrsUpdatePersonalInfoResponse
		| { ok: true; status: number; body?: unknown };
	'privateInfo.listByCompany':
		| NmbrsEmployeesPrivateInfosResponse
		| { ok: true; status: number; body?: unknown };
	'privateInfo.updateSocialSecurityNumber':
		| NmbrsUpdateSocialSecurityNumberResponse
		| { ok: true; status: number; body?: unknown };
	'salaries.create':
		| NmbrsUpdateSalaryResponse
		| { ok: true; status: number; body?: unknown };
	'salaries.listByCompany':
		| NmbrsEmployeesSalariesResponse
		| { ok: true; status: number; body?: unknown };
	'salaryTables.getContent':
		| NmbrsSalaryTableContentResponse
		| { ok: true; status: number; body?: unknown };
	'salaryTables.listByCompany':
		| NmbrsCompanySalaryTableResponse
		| { ok: true; status: number; body?: unknown };
	'salaryTables.listVersions':
		| NmbrsSalaryTableObjectVersionsResponse
		| { ok: true; status: number; body?: unknown };
	'schedules.create':
		| NmbrsUpdateScheduleResponse
		| { ok: true; status: number; body?: unknown };
	'schedules.listCompany':
		| NmbrsScheduleCompanyResponse
		| { ok: true; status: number; body?: unknown };
	'schedules.listEmployees':
		| NmbrsEmployeesSchedulesResponse
		| { ok: true; status: number; body?: unknown };
	'subscriptions.get':
		| NmbrsSubscriptionResponse
		| { ok: true; status: number; body?: unknown };
	'svwSettings.create':
		| NmbrsCreateEmployeeSVWSettingsResponse
		| { ok: true; status: number; body?: unknown };
	'svwSettings.getCompany':
		| NmbrsCompanySVWSettingsResponse
		| { ok: true; status: number; body?: unknown };
	'svwSettings.listEmployees':
		| NmbrsEmployeesSVWSettingsResponse
		| { ok: true; status: number; body?: unknown };
	'userAccounts.getCurrent':
		| NmbrsUserInfoResponse
		| { ok: true; status: number; body?: unknown };
	'userAccounts.listEmployees':
		| NmbrsEmployeesUserAccountsResponse
		| { ok: true; status: number; body?: unknown };
	'userAccounts.listManagers':
		| NmbrsManagersUserAccountsResponse
		| { ok: true; status: number; body?: unknown };
	'variableDays.create':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: NmbrsJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'variableDays.listByEmployee':
		| NmbrsVariableDaysWorkedResponse
		| { ok: true; status: number; body?: unknown };
	'variableHours.create':
		| NmbrsCreateVariableHourComponentResponse
		| { ok: true; status: number; body?: unknown };
	'variableHours.listByEmployee':
		| NmbrsHourComponentVariableResponse
		| { ok: true; status: number; body?: unknown };
	'variableHours.update':
		| NmbrsUpdateVariableHourComponentResponse
		| { ok: true; status: number; body?: unknown };
	'variableWageComponents.create':
		| NmbrsCreateVariableWageComponentResponse
		| { ok: true; status: number; body?: unknown };
	'variableWageComponents.createMany':
		| NmbrsCreateVariableWageComponentsBatchResponse
		| { ok: true; status: number; body?: unknown };
	'variableWageComponents.listCompany':
		| NmbrsCompanyVariableWageComponentResponse
		| { ok: true; status: number; body?: unknown };
	'variableWageComponents.listEmployees':
		| NmbrsEmployeesVariableWageComponentResponse
		| { ok: true; status: number; body?: unknown };
	'variableWageComponents.update':
		| NmbrsUpdateVariableWageComponentResponse
		| { ok: true; status: number; body?: unknown };
	'wageComponents.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: NmbrsJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Nmbrs accepted the call; it answered with no body. */ success: true;
		  };
	'wageModels.listByCompany':
		| NmbrsCompanyWageModelResponse
		| { ok: true; status: number; body?: unknown };
	'wageTaxSettings.create':
		| NmbrsCreateEmployeeWageTaxResponse
		| { ok: true; status: number; body?: unknown };
	'wageTaxSettings.listByCompany':
		| NmbrsEmployeesWageTaxesResponse
		| { ok: true; status: number; body?: unknown };
	'wageTaxes.listByCompany':
		| NmbrsWageTaxResponse
		| { ok: true; status: number; body?: unknown };
	'workCosts.listByCompany':
		| NmbrsWorkCostsResponse
		| { ok: true; status: number; body?: unknown };
};
