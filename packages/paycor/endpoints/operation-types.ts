// Generated from Paycor's OpenAPI spec (https://developers.paycor.com/explore,
// fetched 2026-12-11); paycor-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type PaycorJsonValue =
	| null
	| boolean
	| number
	| string
	| PaycorJsonValue[]
	| { [key: string]: PaycorJsonValue | undefined };

export const PAYCOR_OPERATION_IDS = [
	'applicantTrackingSystem.create',
	'applicantTrackingSystem.getCandidates',
	'applicantTrackingSystem.getJobs',
	'applicantTrackingSystem.listAccounts',
	'applicantTrackingSystem.listCandidates',
	'applicantTrackingSystem.listJobs',
	'businessEntity.create',
	'businessEntity.getPayrollCustomFieldsValues',
	'businessEntity.getPayrollCustomFieldsValuesForLegalEntity',
	'employeeBenefitClassification.list',
	'employeeCertifications.create',
	'employeeCertifications.list',
	'employeeCertifications.update',
	'employeeCustomFields.list',
	'employeeCustomFields.update',
	'employeeDeductions.create',
	'employeeDeductions.get',
	'employeeDeductions.list',
	'employeeDeductions.update',
	'employeeDirectDeposits.createDirectDeposits',
	'employeeDirectDeposits.createHsaAccounts',
	'employeeDirectDeposits.get',
	'employeeDirectDeposits.listDirectDeposits',
	'employeeDirectDeposits.listHsaAccounts',
	'employeeDirectDeposits.updateDirectDeposits',
	'employeeDirectDeposits.updateHsaAccounts',
	'employeeDocuments.list',
	'employeeEarnings.create',
	'employeeEarnings.get',
	'employeeEarnings.list',
	'employeeEarnings.update',
	'employeeEmergencyContact.create',
	'employeeHours.get',
	'employeeOnboarding.create',
	'employeeOnboarding.listI9dElegateUsers',
	'employeeOnboarding.listOnboardingNotificationUsers',
	'employeeOnboarding.listOnboardingemployees',
	'employeePayRates.create',
	'employeePayRates.delete',
	'employeePayRates.listPayrates',
	'employeePayRates.listUnpaidPayrates',
	'employeePayRates.update',
	'employeePaySchedule.list',
	'employeePayStubs.get',
	'employeePayStubs.listPaystubs',
	'employeePayStubs.listPaystubsForLegalEntity',
	'employeePayStubs.listPaystubsytd',
	'employeePayrollHours.createPayrollHours',
	'employeePayrollHours.createPayrollHoursForEmployee',
	'employeePayrollHours.list',
	'employeePreProcessedCheckData.get',
	'employeeScheduling.create',
	'employeeScheduling.delete',
	'employeeScheduling.get',
	'employeeScheduling.listSchedulingJobs',
	'employeeScheduling.listSchedulingShifts',
	'employeeScheduling.update',
	'employeeTaxes.create',
	'employeeTaxes.getFilingStatus',
	'employeeTaxes.getTaxFields',
	'employeeTaxes.list',
	'employeeTaxes.updateFederalTaxWithholding',
	'employeeTaxes.updateTaxes',
	'employeeTimeCardHours.listTimeCard',
	'employeeTimeCardHours.listTimeCardForLegalEntity',
	'employeeTimeCardPunches.listPunches',
	'employeeTimeCardPunches.listPunchesForLegalEntity',
	'employeeTimeOffAccruals.listTimeoffaccruals',
	'employeeTimeOffAccruals.listTimeoffaccrualsForLegalEntity',
	'employeeTimeOffPlanAssignment.create',
	'employeeTimeOffPlanAssignment.deleteMany',
	'employeeTimeOffPlanAssignment.list',
	'employeeTimeOffPlanAssignment.updateStartingBalance',
	'employeeTimeOffPlanAssignment.updateTimeOffPlanAssignment',
	'employees.create',
	'employees.get',
	'employees.list',
	'employees.listEmployeesIdentifyingData',
	'employees.listTenants',
	'employees.updateContact',
	'employees.updateIdentifyingData',
	'employees.updatePayGroup',
	'employees.updatePersonalData',
	'employees.updatePosition',
	'employees.updatePositionAndStatus',
	'employees.updateStatus',
	'generalLedger.listGeneralledger',
	'generalLedger.listGeneralledgerbydepth',
	'generalLedger.listGeneralledgerwithemployee',
	'generalLedger.listGeneralledgerwithemployeebydepth',
	'generalLedgerJobCosting.listGeneralLedgerJobCostingWithEmployee',
	'generalLedgerJobCosting.listGeneralLedgerWorkLocationJobCostingData',
	'generalLedgerJobCosting.listGeneralLedgerWorkLocationJobCostingWithEmployee',
	'generalLedgerJobCosting.listLegalEntities',
	'jobTitles.list',
	'laborCategories.list',
	'laborCodes.create',
	'laborCodes.list',
	'laborCodes.update',
	'laborCodesWithRates.create',
	'laborCodesWithRates.list',
	'laborProfiles.listLaborcodes',
	'laborProfiles.listLaborprofiles',
	'legalEntities.getActivatedLegalEntityTenantList',
	'legalEntities.getBasiclocationinformation',
	'legalEntities.getLegalEntities',
	'legalEntities.getSettings',
	'legalEntityActivityTypes.list',
	'legalEntityCertifications.listCertificationOrganizations',
	'legalEntityCertifications.listCertifications',
	'legalEntityCustomFields.listForLegalEntities',
	'legalEntityCustomFields.listForLegalEntity',
	'legalEntityDeals.get',
	'legalEntityDeductions.list',
	'legalEntityDepartments.create',
	'legalEntityDepartments.get',
	'legalEntityDepartments.list',
	'legalEntityDepartments.update',
	'legalEntityEarnings.list',
	'legalEntityForecasting.createCalculateddemandforecasting',
	'legalEntityForecasting.createCalculatedforecasting',
	'legalEntityForecasting.createForecasting',
	'legalEntityForecasting.delete',
	'legalEntityForecasting.listCalculatedforecasting',
	'legalEntityForecasting.listForecasting',
	'legalEntityJobTitles.list',
	'legalEntityLocks.get',
	'legalEntityPayData.list',
	'legalEntityPayGroups.list',
	'legalEntityPayRates.list',
	'legalEntityPaySchedule.list',
	'legalEntityPayrollProcessingData.list',
	'legalEntityScheduleGroups.list',
	'legalEntityServices.get',
	'legalEntityStatusReason.list',
	'legalEntityTaxes.list',
	'legalEntityTimeData.approveTimeCards',
	'legalEntityTimeData.createHours',
	'legalEntityTimeData.createMissedPunchRequests',
	'legalEntityTimeData.createPayItems',
	'legalEntityTimeData.createPunches',
	'legalEntityTimeData.deleteHours',
	'legalEntityTimeData.deletePayItems',
	'legalEntityTimeData.deletePunches',
	'legalEntityTimeData.getEmployeePolicyGroupData',
	'legalEntityTimeData.getEmployeePunchProfileData',
	'legalEntityTimeData.listEmployeeHours',
	'legalEntityTimeData.listEmployeePunches',
	'legalEntityTimeData.listHourErrorLog',
	'legalEntityTimeData.listMissedPunchRequests',
	'legalEntityTimeData.listPayItemErrorLog',
	'legalEntityTimeData.listPayItems',
	'legalEntityTimeData.listPunchErrorLog',
	'legalEntityTimeData.listReasonCodes',
	'legalEntityTimeData.listTimeCardApprovalErrorLog',
	'legalEntityTimeData.listUnassignedpunches',
	'legalEntityTimeData.resolveMissedPunchRequests',
	'legalEntityTimeData.unapproveTimeCards',
	'legalEntityTimeData.unlockPayPeriod',
	'legalEntityTimeData.updateHours',
	'legalEntityTimeData.updatePayItems',
	'legalEntityTimeData.updatePunches',
	'legalEntityTimeOffPlans.list',
	'legalEntityTimeOffTypes.list',
	'legalEntityWorkLocations.create',
	'legalEntityWorkLocations.delete',
	'legalEntityWorkLocations.get',
	'legalEntityWorkLocations.list',
	'legalEntityWorkLocations.update',
	'legalEntityWorkSites.list',
	'managerProfiles.list',
	'perkDeductions.createPerkdeduction',
	'perkDeductions.createPerkdeductionForEmployee',
	'perkDeductions.listPerkdeduction',
	'perkDeductions.listPerkdeductionForEmployee',
	'perkDeductions.listPerksPaystubDeductionsByPartner',
	'perkDeductions.listPerksPaystubDeductionsByPartnerForLegalEntity',
	'perkDeductions.updatePerkdeduction',
	'perkDeductions.updatePerkdeductionForEmployee',
	'personStatusHistory.list',
	'persons.getEmployees',
	'persons.getTenants',
	'persons.listLegalEntities',
	'persons.listTenants',
	'retirementData.list',
	'tenants.get',
	'tenants.list',
	'timeOffRequests.create',
	'timeOffRequests.deleteMany',
	'timeOffRequests.get',
	'timeOffRequests.listTimeOffRequestsErrorLog',
	'timeOffRequests.listTimeoffrequests',
	'timeOffRequests.listTimeoffrequestsForLegalEntity',
	'timeOffRequests.update',
] as const;

export type PaycorOperationId = (typeof PAYCOR_OPERATION_IDS)[number];

/** Enumeration of valid Types of Account values. */
export type PaycorV1AccountTypeInput = 'Checking' | 'Savings';

/** Enumeration of valid Types of Address. */
export type PaycorV1AddressTypeInput = 'Physical' | 'Mailing';

/** Enumeration of valid Types of AdjustWithholdingType. */
export type PaycorV1AdjustWithholdingTypeInput = 'N' | 'A' | 'O';

/** Represents a custom field filter for custom field retrieval requests. */
export type PaycorV1CustomFieldFilterInput = {
	/** Name of the custom field to filter by. */
	fieldName?: string | null;
	/** Value of the custom field to filter by. */
	fieldValue?: string | null;
};

/** Enumeration of valid Types of Direct Deposit values. */
export type PaycorV1DirectDepositTypeInput = 'Net' | 'Partial';

/** Enumeration of valid Disability Status values. */
export type PaycorV1DisabilityStatusInput = 'Yes' | 'No' | 'DeclinedToIdentify';

export type PaycorV1EligibleForRehireInput = 'Yes' | 'No';

/** Represents an employee timecard approval or unapproval request */
export type PaycorV1EmployeeApprovalInput = {
	/** The unique identifier of the employee */
	employeeId: string;
	/** The start date of the timecard approval period. Format: YYYY-MM-DD */
	startDate: string;
	/** The end date of the timecard approval period. Format: YYYY-MM-DD */
	endDate: string;
};

/** Allows upserting (inserting or updating) a value for a specific Custom Field on a specific Employee. Calling this twice will replace the previously-supplied value. You must first call GET Employee Custom Fields, to identify a CustomFieldId and the datatype for its Value. */
export type PaycorV1EmployeeCustomField2Input = {
	/** Unique identifier of the Custom Field, available via GET Employee Custom Fields. Used to lookup which field value to update on this employee. Generated by Paycor. */
	customFieldId: string;
	/** Value of the custom field set for this employee. Expected Datatype could be string, float, or date - depending on the setup of the LegalEntity Custom Field. */
	value: string;
};

/** The Employee Deduction Amount model represents Employee Deductions Amount data. */
export type PaycorV1EmployeeDeductionAmount2Input = {
	/** Percentage value set by the user. */
	rate?: number | null;
	/** Fixed, recurring deduction dollar amount. */
	amount?: number | null;
	/** Date the employee deduction rates and amounts take effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate: string;
	/** This property is not in use and does not pass data Date is formatted as MM/DD/YYY */
	effectiveEndDate?: string | null;
};

/** The Employee Deduction Amount model represents Employee Deductions Amount data. */
export type PaycorV1EmployeeDeductionAmount3Input = {
	/** Percentage value set by the user. */
	rate?: number | null;
	/** Fixed, recurring deduction dollar amount. */
	amount?: number | null;
	/** Date the employee deduction rates and amounts take effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate: string;
	/** This property is not in use and does not pass data Date is formatted as MM/DD/YYY */
	effectiveEndDate?: string | null;
};

export type PaycorV1EmployeeDeductionLimit2Input = {
	/** Period associated with the limit (Year to date, Month to date, or Quarter to Date) */
	frequency?: PaycorV1LimitFrequencyInput;
	/** Maximum amount to withhold during the limit period */
	maxAmount?: number | null;
	/** Limit to be paid over the life of the deduction */
	totalToWithhold?: number | null;
};

export type PaycorV1EmployeeDeductionLimit3Input = {
	/** The unique identifier for the limit */
	id?: string | null;
	/** Period associated with the limit (Year to date, Month to date, or Quarter to Date) */
	frequency?: PaycorV1LimitFrequencyInput;
	/** Maximum amount to withhold during the limit period */
	maxAmount?: number | null;
	/** Limit to be paid over the life of the deduction */
	totalToWithhold?: number | null;
};

/** The Employee Earning Amount model represents Employee Earning Amount data. */
export type PaycorV1EmployeeEarningAmountInput = {
	/** Amount per hour the employee will obtain from this earning. */
	rate?: number | null;
	/** Fixed, recurring dollar amount. */
	amount?: number | null;
	/** Multiplier used with the hourly rate to calculate other earnings. Default value is 1, unless changed at the global level. */
	factor?: number | null;
	/** Date the employee earning rates and amounts take effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate: string;
	/** Date the employee earning rates and amounts are no longer in effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveEndDate?: string | null;
};

/** The Employee Exemptions Model represents the Employee's exemptions information. */
export type PaycorV1EmployeeExemptionsInput = {
	/** Number of tax exemptions claimed by employee. */
	exemptions?: number | null;
	/** Exemption amount For CO and MS tax codes */
	exemptionAmount?: number | null;
	/** Specifies whether an employee has low income exemption */
	employeeLowIncomeExemption?: boolean | null;
	/** Specifies whether an employee has current year exemption */
	currentYearExempt?: boolean | null;
	/** Specifies whether an employee has next year exemption */
	nextYearExempt?: boolean | null;
};

/** The Employee Tax Credit Model represents the Employee's Tax Credit information. */
export type PaycorV1EmployeeFederalTaxCreditInput = {
	/** Number of employee's dependents as specified on employee IRS' Form W-4. */
	numberOfDependents?: number | null;
	/** Number of employee's other dependents as specified on employee's IRS' Form W-4. */
	numberOfOtherDependents?: number | null;
	/** Whether or not employee's household has two incomes. */
	hasTwoIncomes?: boolean | null;
	/** Amount of employee's qualified dependent credit as specified on employee's IRS Form W-4. */
	qualifiedDependentCredit?: number | null;
	/** Amount of employee's other dependent tax credit as specified on employee's IRS Form W-4. */
	otherDependentCredit?: number | null;
	/** Total amount of employee's tax credit as specifies on employee's IRS Form W-4. */
	totalCredits?: number | null;
};

export type PaycorV1EmployeeHourInput = {
	/** Unique Identifier of the Employee in Paycor's system. Generated by Paycor. */
	employeeId: string;
	/** Unique identifier of the department in Paycor's system. Generated by Paycor. */
	departmentId: string;
	/** Unique identifier of the Legal Entity Earning in Paycor's system. Generated by Paycor. */
	legalEntityEarningId: string;
	/** The date and time the hour record begins. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	startDateTime: string;
	/** The total hours amount. */
	total: number;
	/** Enumeration of valid Activity values. */
	activityTypeId: string;
	/** Determines the type of Hour being created. When set to 'true' Hour Entry is created, if set to 'false' Hour Record is created. Existing client policies are only applied to Hour Entries. Default value will be false. */
	applyAllPolicies?: boolean;
	/** Comments to describe the Hour. ​Note when provided must be between 1 and 300 characters. */
	note?: string | null;
	/** ​LaborCodes must either be empty or contain an array of valid LaborCategoryIds and LaborCodeIds. */
	laborCodes?: Array<PaycorV1LaborCode3Input> | null;
	/** Unique identifier of the work location in Paycor's system. Generated by Paycor. */
	workLocationId?: string | null;
};

/** The Update EmployeeHour model includes fields that can be updated on an existing EmployeeHour. */
export type PaycorV1EmployeeHour3Input = {
	/** unique identifier of the Hour in Paycor's system. Generated by Paycor. */
	hourId: string;
	/** Unique identifier of the Legal Entity Earning in Paycor's system. Generated by Paycor. */
	legalEntityEarningId?: string | null;
	/** Unique identifier of the department in Paycor's system. Generated by Paycor. */
	departmentId?: string | null;
	/** The total hours amount. */
	total?: number | null;
	/** Comments to describe the Hour. ​Note when provided must be between 1 and 300 characters. */
	note?: string | null;
	/** Unique identifier of the activity type associated with the hour. */
	activityTypeId?: string | null;
	/** Unique Reference Identifier of the hour. If this property is not null and you are attempting to update or delete a hour, it is required to provide the HourRefId of the hour that is received from Get Employee Hours by EmployeeID. */
	hourRefId?: string | null;
	/** ​LaborCodes must either be empty or contain an array of valid LaborCategoryIds and LaborCodeIds. */
	laborCodes?: Array<PaycorV1LaborCodeV3Input> | null;
	/** Unique identifier of the work location in Paycor's system. Generated by Paycor. */
	workLocationId?: string | null;
};

export type PaycorV1EmployeeHour4Input = {
	/** Unique identifer of the Hour in Paycor's system. */
	hourId: string;
	/** Unique Reference Identifier of the hour. If this property is not null and you are attempting to update or delete a hour, it is required to provide the HourRefId of the hour that is received from Get Employee Hours by EmployeeID. */
	hourRefId?: string | null;
};

export type PaycorV1EmployeePayItemInput = {
	/** Unique identifer of the PayItem in Paycor's system. */
	payItemId: string;
	/** Unique Reference Identifier of the PayItem. If this property is not null and you are attempting to update or delete a PayItem, it is required to provide the PayItemRefId of the payItem that is received from Get Employee PayItems by EmployeeID. */
	payItemRefId?: string | null;
};

export type PaycorV1EmployeePayItem2Input = {
	/** Unique identifier of the PayItem in Paycor's system. Generated by Paycor. */
	payItemId: string;
	/** Unique Reference Identifier of the payitem. If this property is not null and you are attempting to update or delete a payitem, it is required to provide the RefId of the payitem that is received from View Employee Pay Items by Legal Entity ID. */
	payItemRefId?: string | null;
	/** Earning code ID of PayItem, assigned via LegalEntityEarning. */
	legalEntityEarningId?: string | null;
	/** PayItem's amount. */
	amount?: number | null;
	/** The Department ID that Employee belongs to. */
	departmentId?: string | null;
	/** Comments to describe the Pay Item. ​Note when provided must be between 1 and 300 characters. */
	note?: string | null;
	/** List of type labor association, containing the Laborcode details that is linked to the pay item. */
	laborCodes?: Array<PaycorV1LaborCode3Input> | null;
	/** Unique identifier of the work location in Paycor's system. Generated by Paycor. */
	workLocationId?: string | null;
};

export type PaycorV1EmployeePunchInput = {
	/** Unique Identifier of the Employee in Paycor's system. Generated by Paycor. */
	employeeId: string;
	/** Unique identifier of the department in Paycor's system. Generated by Paycor. */
	departmentId: string;
	/** Punch DateTime of the Employee. This is local time of the associated employee. Format: YYYY-MM-DDTHH:MM:SS */
	punchDateTime: string;
	/** Enumeration of valid Punch Status Type values. */
	punchStatusType: PaycorV1PunchStatusTypeInput;
	/** Unique identifier for the Activity Type. */
	activityTypeId: string;
	/** IsTransfer property serves as an indicator in identifying a transfer punch. When set to 'true' this property designates a punch as a transfer punch. To appropriately handle a transfer punch ensure that the 'PunchStatusType' is set to value 'Transfer' when sending a payload. If 'PunchStatusType'… */
	isTransfer: boolean;
	/** Comments to describe the Punch. ​Note when provided must be between 1 and 300 characters. */
	note?: string | null;
	/** ​LaborCodes must either be empty or contain an array of valid LaborCategoryIds and LaborCodeIds. */
	laborCodes?: Array<PaycorV1LaborCode3Input> | null;
	/** Unique identifier of the work location in Paycor's system. Generated by Paycor. */
	workLocationId?: string | null;
	/** Correlation ID for the Punch it can be unique or same. This is an optional field that can be used to track the punch across different systems or services. */
	correlationId?: string | null;
};

export type PaycorV1EmployeePunch3Input = {
	/** Unique identifer of the Punch in Paycor's system. */
	punchId: string;
	/** Unique Reference Identifier of the Punch. If this property is not null and you are attempting to update or delete a punch, it is required to provide the PunchRefId of the punch that is received from Get Employee Punches by EmployeeID. */
	punchRefId?: string | null;
};

/** The Update EmployeePunch model includes fields that can be updated on an existing EmployeePunch. */
export type PaycorV1EmployeePunch4Input = {
	/** unique identifier of the Punch in Paycor's system. Generated by Paycor. */
	punchId: string;
	/** Unique Reference Identifier of the Punch. If this property is not null and you are attempting to update or delete a punch, it is required to provide the PunchRefId of the punch that is received from Get Employee Punches by EmployeeID. */
	punchRefId?: string | null;
	/** Punch DateTime of the Employee.This is local time of the associated employee. Format: YYYY-MM-DDTHH:MM:SS */
	punchDateTime: string;
	/** Enumeration of Valid Type of Status values. Default value is 'Auto'. If not provided, the system will default to 'Auto'. */
	punchStatusType?: PaycorV1PunchStatusTypeInput | null;
	/** IsTransfer property serves as an indicator in identifying a transfer punch. When set to 'true' this property designates a punch as a transfer punch. To appropriately handle a transfer punch ensure that the 'PunchStatusType' is set to value 'Transfer' when sending a payload. If 'PunchStatusType'… */
	isTransfer?: boolean | null;
	/** Unique identifier of the activity type associated with the punch. Default guid value 00000000-0000-0000-0000-000000000000 is considered as Scheduled Activity if defined or default to Work Activity if not defined. */
	activityTypeId?: string | null;
	/** The Department ID that Employee belongs to. */
	departmentId?: string | null;
	/** Comments to describe the Punch. ​Note when provided must be between 1 and 300 characters. */
	note?: string | null;
	/** Labor Associations for the Employee Punch. */
	laborCodes?: Array<PaycorV1LaborCode3Input> | null;
	/** Unique identifier of the work location in Paycor's system. Generated by Paycor. */
	workLocationId?: string | null;
	/** Correlation ID for the Punch it can be unique or same. This is an optional field that can be used to track the punch across different systems or services. */
	correlationId?: string | null;
};

/** The Employee Tax Credit Model represents the Employee's Tax Credit information. */
export type PaycorV1EmployeeTaxCreditInput = {
	/** Number of employee's dependents as specified on employee IRS' Form W-4. */
	numberOfDependents?: number | null;
	/** Number of employee's other dependents as specified on employee's IRS' Form W-4. */
	numberOfOtherDependents?: number | null;
	/** Whether or not employee's household has two incomes. */
	hasTwoIncomes?: boolean | null;
	/** Amount of employee's additional income as specified on employee's IRS Form W-4. */
	additionalIncome?: number | null;
	/** Amount of employee's additional deductions as specified on employee's IRS Form W-4. */
	additionalDeduction?: number | null;
	/** Amount of employee's qualified dependent credit as specified on employee's IRS Form W-4. */
	qualifiedDependentCredit?: number | null;
	/** Amount of employee's other dependent tax credit as specified on employee's IRS Form W-4. */
	otherDependentCredit?: number | null;
	/** Total amount of employee's tax credit as specifies on employee's IRS Form W-4. */
	totalCredits?: number | null;
};

/** EmployeeTimeOffPlanAssignment model represents the request body object for assigning an employee to time off plans. */
export type PaycorV1EmployeeTimeOffPlanAssignmentInput = {
	/** Unique identifier of the time off type linked to the plan record in Paycor's system. Generated by Paycor. */
	timeOffTypeId?: string;
	/** Unique identifier of the time off plan record in Paycor's system. Generated by Paycor. */
	timeOffPlanId?: string;
	/** Date the employee plan assignment take effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate?: string | null;
	/** Date the employee plan assignment is no longer in effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveEndDate?: string | null;
	/** Date of the employee's anniversary if different from hire date or adjusted hire date. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	adjustedAccrualDate?: string | null;
	/** Employee’s start of year balance for this plan. */
	startingBalance?: number | null;
	/** Total number of hours carried over year to date within this plan to be applied on plan's effective start date. */
	carryOverYTDStart?: number | null;
	/** Total number of hours accrued year to date within this plan to be applied on plan's effective start date. */
	accruedYTDStart?: number | null;
	/** Total number of hours used year to date within this plan to be applied on plan's effective start date. */
	usedYTDStart?: number | null;
};

export type PaycorV1EmployeeTimeOffRequest2Input = {
	/** Unique identifier of this employee. */
	employeeId: string;
	/** Unique identifier used to represent the Time Off Type. TimeOffTypeID associated to an Employee. Sometimes called as Benefit Code. */
	timeOffTypeId: string;
	/** Status of this time off request. Status could be Pending, Approved, Denied, Removed, Canceled. */
	status: PaycorV1EmployeeTimeOffRequestStatusInput;
	/** Comments to describe the TimeOffRequest. */
	comment?: string | null;
	/** Collection of days for this time off request. */
	days: Array<PaycorV1TimeOffRequestDay2Input>;
};

export type PaycorV1EmployeeTimeOffRequest3Input = {
	/** Unique identifier of this time off request. */
	timeOffRequestId?: string;
};

export type PaycorV1EmployeeTimeOffRequest4Input = {
	/** Unique identifier of this time off request. */
	timeOffRequestId?: string;
	/** Status of this time off request. Status could be Approved, Denied. */
	status: PaycorV1EmployeeTimeOffRequestStatus2Input;
	/** Comments to describe the TimeOffRequest. */
	comment?: string | null;
};

export type PaycorV1EmployeeTimeOffRequestStatusInput =
	| 'Pending'
	| 'Approved'
	| 'Denied'
	| 'Canceled'
	| 'Removed';

export type PaycorV1EmployeeTimeOffRequestStatus2Input = 'Approved' | 'Denied';

/** Enumeration of valid Employment Status values. */
export type PaycorV1EmploymentStatusInput =
	| 'Active'
	| 'Deceased'
	| 'LongTermDisability'
	| 'ShortTermDisability'
	| 'Fmla'
	| 'LaidOff'
	| 'LeaveWithPay'
	| 'LeaveWithoutPay'
	| 'ThirdPartyPayable'
	| 'Resigned'
	| 'Retired'
	| 'Terminated'
	| 'WorkersCompensation';

/** Enumeration of valid Employment Status Update values. */
export type PaycorV1EmploymentStatus2Input = 'Active';

/** Enumeration of valid Employment Type values. */
export type PaycorV1EmploymentTypeInput =
	| 'Casual'
	| 'IndependentContractor'
	| 'Regular'
	| 'Seasonal'
	| 'Temporary'
	| 'Variable';

/** Enumeration of valid Ethnicity Type values. */
export type PaycorV1EthnicityTypeInput =
	| 'Unknown'
	| 'AmerIndorAKNative'
	| 'Asian'
	| 'BlackorAfricanAmerican'
	| 'MidEasternorNorthAfrican'
	| 'HispanicorLatino'
	| 'White'
	| 'NatHIorOthPacIsland'
	| 'TwoormoreRaces'
	| 'DeclinedToIdentify';

/** Enumeration of valid Federal Filing Status values. */
export type PaycorV1FederalFilingStatusInput = 'S' | 'M' | 'H';

/** Enumeration of valid Types of Fair Labor Standards Act (FLSA) employment values. */
export type PaycorV1FlsaTypeInput =
	| 'HourlyExempt'
	| 'HourlyNonExempt'
	| 'SalaryExempt'
	| 'SalaryNonExempt';

/** Enumeration of valid Gender values. */
export type PaycorV1GenderInput = 'Male' | 'Female';

/** The Generic Address model represents the Person's Address information (No type). */
export type PaycorV1GenericAddressInput = {
	/** First line of street address information. */
	streetLine1: string;
	/** Additional line of street address information. */
	streetLine2?: string | null;
	/** Suite information in the address. */
	suite?: string | null;
	/** City in the address. */
	city?: string | null;
	/** State in the address. */
	state?: string | null;
	/** Country in the address. */
	country?: string | null;
	/** County in the address. */
	county?: string | null;
	/** Zip code in the address. */
	zipCode: string;
};

/** Enumeration of valid IncludeInPay values indicating which pay run to include an Earning or Deduction. */
export type PaycorV1IncludeInPayInput =
	| 'AddtlPayOnly'
	| 'AllPay'
	| 'RegularOnly';

/** All - Include all data HiringManagers - Include the list of hiring managers in the response Recruiters - Include the list of recruiters in the response TeamMembers - Include the list of team members in the response Executives - Include the list of executives in the response */
export type PaycorV1IncludesInput =
	| 'All'
	| 'HiringManagers'
	| 'Recruiters'
	| 'TeamMembers'
	| 'Executives';

/** All - Include all data GrossAmount - Include gross amount NetAmount - Include net amount Earnings - Include earnings Taxes - Include taxes Deductions - Include deductions */
export type PaycorV1Includes10Input =
	| 'All'
	| 'GrossAmount'
	| 'NetAmount'
	| 'Earnings'
	| 'Taxes'
	| 'Deductions';

/** All - Include all data Earnings - Include earnings Taxes - Include taxes Deductions - Include deductions */
export type PaycorV1Includes11Input =
	| 'All'
	| 'Earnings'
	| 'Taxes'
	| 'Deductions';

/** All - Include all data Earnings - Include earnings Taxes - Include taxes Deductions - Include deductions */
export type PaycorV1Includes12Input =
	| 'All'
	| 'Earnings'
	| 'Taxes'
	| 'Deductions';

export type PaycorV1Includes16Input = 'All' | 'TaxCredits';

/** All - Include all data BusinessNames - Include business names (e.g. type, name) */
export type PaycorV1Includes19Input = 'All' | 'BusinessNames';

/** All - Include all data HiringManagers - Include the list of hiring managers in the response Recruiters - Include the list of recruiters in the response TeamMembers - Include the list of team members in the response Executives - Include the list of executives in the response */
export type PaycorV1Includes2Input =
	| 'All'
	| 'HiringManagers'
	| 'Recruiters'
	| 'TeamMembers'
	| 'Executives';

/** All - Include all payrun types A - Include Additional payrun types J - Include Adjustment payrun types */
export type PaycorV1Includes20Input = 'All' | 'A' | 'J';

/** All - Include all data Demographic - Include demographic data (e.g. BirthDate) Benefit - Include benefit data (e.g. Status, IsTobaccoUser) Military - Include military data (e.g. IsRecentlySeparatedVeteran) SocialMedia - Include social media data (e.g. TwitterUrl) Addresses - Include addresses… */
export type PaycorV1Includes21Input =
	| 'All'
	| 'Demographic'
	| 'Benefit'
	| 'Military'
	| 'SocialMedia'
	| 'Addresses'
	| 'EmployeeAssignments'
	| 'EmergencyContact'
	| 'SocialSecurityNumber'
	| 'Phones'
	| 'Email';

/** All - Include all data Demographic - Include demographic data (e.g. BirthDate) Benefit - Include benefit data (e.g. Status, IsTobaccoUser) Military - Include military data (e.g. IsRecentlySeparatedVeteran) SocialMedia - Include social media data (e.g. TwitterUrl) Addresses - Include addresses… */
export type PaycorV1Includes22Input =
	| 'All'
	| 'Demographic'
	| 'Benefit'
	| 'Military'
	| 'SocialMedia'
	| 'Addresses'
	| 'EmployeeAssignments'
	| 'EmergencyContact'
	| 'SocialSecurityNumber'
	| 'Phones'
	| 'Email'
	| 'CustomIdentifiers';

export type PaycorV1Includes3Input = 'All' | 'AmountData';

export type PaycorV1Includes4Input = 'All' | 'AmountData';

/** All - Include all data AmountData - Include amount data */
export type PaycorV1Includes5Input = 'All' | 'AmountData';

/** All - Include all data AmountData - Include amount data */
export type PaycorV1Includes6Input = 'All' | 'AmountData';

/** AdditionalRuns - Include additinal runs */
export type PaycorV1Includes8Input = 'AdditionalRuns';

/** All - Include all data GrossAmount - Include gross amount NetAmount - Include net amount Earnings - Include earnings Taxes - Include taxes Deductions - Include deductions */
export type PaycorV1Includes9Input =
	| 'All'
	| 'GrossAmount'
	| 'NetAmount'
	| 'Earnings'
	| 'Taxes'
	| 'Deductions';

/** All - Include all data Demographic - Include demographic data (e.g. BirthDate) Benefit - Include benefit data (e.g. Status, IsTobaccoUser) Military - Include military data (e.g. IsRecentlySeparatedVeteran) SocialMedia - Include social media data (e.g. TwitterUrl) Addresses - Include addresses… */
export type PaycorV1IncludesListInput =
	| 'All'
	| 'Demographic'
	| 'Benefit'
	| 'Military'
	| 'SocialMedia'
	| 'Addresses'
	| 'EmployeeAssignments'
	| 'SocialSecurityNumber'
	| 'Phones'
	| 'Email';

export type PaycorV1JobStatusInput =
	| 'ACTIVE'
	| 'ACTIVATING'
	| 'APPROVING'
	| 'CLOSED'
	| 'DENIED'
	| 'DRAFT'
	| 'FILLED'
	| 'REVIEWING';

export type PaycorV1LaborCode3Input = {
	/** Unique identifier of the Job Costing Labor Category of the Labor Code. */
	laborCategoryId?: string;
	/** Unique identifier for the Labor Code under the Labor Category. */
	laborCodeId?: string;
};

export type PaycorV1LaborCodeV3Input = {
	/** Unique identifier of the Job Costing Labor Category of the Labor Code. */
	laborCategoryId?: string;
	/** Unique identifier for the Labor Code under the Labor Category. */
	laborCodeId?: string;
};

/** Enumeration of valid Limit Frequency values. */
export type PaycorV1LimitFrequencyInput =
	| 'YearToDate'
	| 'QuarterToDate'
	| 'MonthToDate'
	| 'PerPay';

/** Enumeration of valid Marital Status values. */
export type PaycorV1MaritalStatusInput =
	| 'Single'
	| 'Married'
	| 'Divorced'
	| 'Separated'
	| 'StateRecognizedUnion'
	| 'Widowed';

export type PaycorV1MissedPunchRequest2Input = {
	/** Unique Identifier of the Employee in Paycor's system. Generated by Paycor. */
	employeeId: string;
	/** Unique identifier of the Punch in Paycor's system. Generated by Paycor. */
	punchId: string;
	/** Unique Reference Identifier of the Punch. If this property is not null and you are attempting to update or delete a punch, it is required to provide the PunchRefId of the punch that is received from Get Missed Punch Requests By Legal Entity Id. */
	punchRefId?: string | null;
	/** Status of this time off request. Status could be Approved, Denied. */
	status: PaycorV1MissedPunchRequestStatusInput;
	/** Comments to describe the Missed Punch. ​Note when provided must be between 1 and 300 characters. */
	note?: string | null;
	/** Unique identifier of the Reason Code in Paycor's system. Generated by Paycor. If you want to provide the value for Reason Category ID use the data returned from the endpoint Get Reason Codes By Legal Entity Id. */
	reasonCodeId?: string | null;
	/** Unique identifier of the work location in Paycor's system. Generated by Paycor. */
	workLocationId?: string | null;
};

export type PaycorV1MissedPunchRequest3Input = {
	/** Unique Identifier of the Employee in Paycor's system. Generated by Paycor. */
	employeeId: string;
	/** Unique identifier of the department in Paycor's system. Generated by Paycor. */
	departmentId: string;
	/** Punch DateTime of the Employee. This is local time of the associated employee. Format: YYYY-MM-DDTHH:MM:SS */
	punchDateTime: string;
	/** Enumeration of valid Punch Status Type values. */
	punchStatusType: PaycorV1PunchStatusTypeInput;
	/** Unique identifier for the Activity Type. */
	activityTypeId?: string | null;
	/** IsTransfer property serves as an indicator in identifying a transfer punch. */
	isTransfer: boolean;
	/** Comments to describe the Punch. ​Note when provided must be between 1 and 300 characters. */
	note?: string | null;
	/** ​LaborCodes must either be empty or contain an array of valid LaborCategoryIds and LaborCodeIds. */
	laborCodes?: Array<PaycorV1LaborCode3Input> | null;
	/** Unique identifier of the work location in Paycor's system. Generated by Paycor. */
	workLocationId?: string | null;
};

export type PaycorV1MissedPunchRequestStatusInput = 'Approve' | 'Deny';

/** Onboarding Invite Type Enum */
export type PaycorV1OnboardingInviteTypeInput =
	| 'AwaitingInvite'
	| 'Manual'
	| 'Invite';

/** Enumeration of valid Pay Frequency values. */
export type PaycorV1PayFrequencyInput =
	| 'EveryPayPeriod'
	| 'FirstPayPeriodOfMonth'
	| 'SecondPayPeriodOfMonth'
	| 'ThirdPayPeriodOfMonth'
	| 'FourthPayPeriodOfMonth'
	| 'EveryNotThirdNotFifth'
	| 'FirstAndThirdPayPeriod'
	| 'SecondAndFourthPayPeriod'
	| 'LastPayPeriod'
	| 'SpecialOccurrence'
	| 'FirstAndSecondPayPeriod';

/** PayItem Model to represents Employee Pay item details */
export type PaycorV1PayItem2Input = {
	/** Unique identifier of the employee in Paycor's system. Generated by Paycor. */
	employeeId: string;
	/** Earning code ID of PayItem, assigned via LegalEntityEarning. */
	legalEntityEarningId: string;
	/** PayItem's amount. Amount value should be greater than 0. */
	amount: number;
	/** The Department ID that Employee belongs to. */
	departmentId?: string | null;
	/** Comments to describe the Pay Item. ​Note when provided must be between 1 and 300 characters. */
	note?: string | null;
	/** List of type labor association, containing the Laborcode details that is linked to the pay item. */
	laborCodes?: Array<PaycorV1LaborCode3Input> | null;
	/** Date of the PayItem. Format: YYYY-MM-DD */
	date: string;
	/** Unique identifier of the work location in Paycor's system. Generated by Paycor. */
	workLocationId?: string | null;
};

/** Enumeration of valid Pay Type values. */
export type PaycorV1PayTypeInput = 'Salary' | 'Hourly' | 'Unpaid';

/** Represents a payroll custom field value request. */
export type PaycorV1PayrollCustomValueRequestInput = {
	/** The name of the custom field. */
	name?: string | null;
	/** The value of the custom field. */
	value?: string | null;
};

/** The Perks Employee Deduction Amount model represents Perks Employee Deductions Amount data. */
export type PaycorV1PerksEmployeeDeductionAmount2Input = {
	/** Fixed, recurring deduction dollar amount. */
	amount?: number | null;
	/** Date the employee deduction rates and amounts take effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate: string;
	/** This property is not in use and does not pass data Date is formatted as MM/DD/YYY */
	effectiveEndDate?: string | null;
};

/** The Perks Employee Deduction Amount model represents Perks Employee Deductions Amount data. */
export type PaycorV1PerksEmployeeDeductionAmount3Input = {
	/** Fixed, recurring deduction dollar amount. */
	amount?: number | null;
	/** Date the employee deduction rates and amounts take effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate: string;
	/** This property is not in use and does not pass data Date is formatted as MM/DD/YYY */
	effectiveEndDate?: string | null;
};

/** The Phone model represents Phone information. */
export type PaycorV1PhoneInput = {
	/** Country code for the phone number. */
	countryCode?: string | null;
	/** Area code for the phone number. This property is required if data is passed to the "PhoneNumber" property. */
	areaCode?: string | null;
	/** Local phone number. This property is required if data is passed to the "AreaCode" property. */
	phoneNumber?: string | null;
	/** Enumeration of valid phone type values. */
	type?: PaycorV1PhoneTypeInput;
	/** International Phone Number is a raw local number that can go beyond 10 digits */
	subscriberNumber?: string | null;
	/** Phone number extension. */
	extension?: string | null;
};

/** Enumeration of valid Types of phone number. */
export type PaycorV1PhoneNumberTypeInput = 'Voice' | 'Fax';

/** Enumeration of valid Phone Type values. */
export type PaycorV1PhoneTypeInput =
	| 'Unknown'
	| 'Work'
	| 'Home'
	| 'Pager'
	| 'Mobile'
	| 'Fax'
	| 'None'
	| 'WorkMobile';

/** Enumeration of valid Prefix values. */
export type PaycorV1PrefixInput =
	| 'None'
	| 'Dr'
	| 'DrWithSpace'
	| 'Fr'
	| 'Miss'
	| 'Mr'
	| 'Mrs'
	| 'Ms'
	| 'Prof'
	| 'Rev'
	| 'Sr';

/** Enumeration of Valid Type of Status values. Default value is 'Auto'. If not provided, the system will default to 'Auto'. */
export type PaycorV1PunchStatusTypeInput = 'Auto' | 'In' | 'Out' | 'Transfer';

/** Enumeration of valid Types of multi-state Reciprocity values. */
export type PaycorV1ReciprocityTypeInput = 'LiveIn' | 'WorkIn';

/** Enumeration of valid Types of Relationship values. */
export type PaycorV1RelationshipInput =
	| 'Daughter'
	| 'Father'
	| 'Friend'
	| 'Grandparent'
	| 'Mother'
	| 'Other'
	| 'Sibling'
	| 'Son'
	| 'Spouse';

/** Schedule Calculated Demand Forecasting Model to represent calculated demand forecasting data based on the LegalEntityId. */
export type PaycorV1ScheduleCalculatedDemandForecastingInput = {
	/** Date when the specific metric used for forecasting demand occurred. It should be in local Time. */
	date: string;
	/** Represents number of key metric used to forecast labor demand. */
	suggestedStaff: number;
	/** ScheduleGroupId can be retrieved using Get Schedules Groups for Legal Entity. */
	scheduleGroupId: string;
};

/** Schedule Calculated Forecasting Model to represent calculated forecasting data based on the LegalEntityId. */
export type PaycorV1ScheduleCalculatedForecasting2Input = {
	/** Forecast Date when the specific metric used for forecasting occurred. It should be in local Time. */
	forecastDate: string;
	/** Represents number of key metric used to forecast labor demand. */
	value: number;
	/** ScheduleGroupId can be retrieved using Get Schedules Groups for Legal Entity. */
	scheduleGroupId: string;
};

/** Schedule Forecasting Model to represent forecasting data based on the LegalEntityId. */
export type PaycorV1ScheduleForecasting2Input = {
	/** Transaction Date when the specific metric used for forecasting occurred. It should be in local Time. */
	transactionDate: string;
	/** Represents number of key metric used to forecast labor demand. */
	value: number;
	/** ScheduleGroupId can be retrieved from calling Get Schedules Groups for Legal Entity. */
	scheduleGroupId: string;
};

export type PaycorV1SchedulingShiftBreakInput = {
	/** Begin date and time of the break, in UTC. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	startTime?: string | null;
	/** End date and time of the break, in UTC. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	endTime?: string | null;
};

export type PaycorV1SchedulingShiftItemInput = {
	/** Indicates whether shift should be published */
	isPublished: boolean;
	/** Shift's name. */
	title?: string | null;
	/** Unique identifier of the employee associated with the shift. */
	employeeId?: string | null;
	/** Unique identifier of the schedule group associated with the shift. */
	scheduleGroupId: string;
	/** Unique identifier of the job associated with the shift. */
	schedulingJobId: string;
	/** Begin date and time of the shift, in UTC. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	startDateTime: string;
	/** End date and time of the shift, in UTC. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	endDateTime: string;
	/** Shift's notes. */
	notes?: string | null;
	/** Unique identifier of the department associated with the shift. */
	departmentId: string;
	/** Unique identifier of the work site associated with the shift. */
	workSiteId?: string | null;
	/** Unique identifier of the activity type associated with the shift. */
	activityTypeId?: string | null;
	/** List of shift's breaks */
	breaks?: Array<PaycorV1SchedulingShiftBreakInput> | null;
	/** ​LaborCodes must either be empty or contain an array of valid LaborCategoryIds and LaborCodeIds. */
	laborCodes?: Array<PaycorV1LaborCode3Input> | null;
	/** Unique identifier representing this Shift. This is not ID of the shift, but a unique identifier of the shift during the process of creation. Shift Model Id must be a unique value inside shift bach. */
	shiftModelId: string;
	/** Unique identifier of the work location associated with the shift, from the Paycor system. */
	workLocationId?: string | null;
	/** Minutes before shift start when a punch can be tied to this shift. */
	punchStartBuffer?: number | null;
	/** Minutes after shift end when a punch can be tied to this shift. */
	punchEndBuffer?: number | null;
	/** List of unique identifier of the skills associated with the shift, from the Paycor system. */
	skillIds?: Array<string> | null;
	/** List of unique identifier of the certificates associated with the shift, from the Paycor system. */
	certificateIds?: Array<string> | null;
};

/** TerminationReason LeaveReason ReturnReason */
export type PaycorV1StatusCategory2Input =
	| 'TerminationReason'
	| 'LeaveReason'
	| 'ReturnReason';

/** Enumeration of valid Suffix values. */
export type PaycorV1SuffixInput =
	| 'None'
	| 'II'
	| 'III'
	| 'IV'
	| 'V'
	| 'VI'
	| 'VII'
	| 'VIII'
	| 'IX'
	| 'X'
	| 'Jr'
	| 'Sr';

export type PaycorV1TimeOffRequestDay2Input = {
	/** Date for which Time Off is being requested. */
	date: string;
	/** Exact start date and time for this day. Time component is needed in case of partial time off (when IsPartial is true). This is local time of the associated employee. StartTime cannot be older than one year. */
	startTime?: string | null;
	/** Exact end date and time for this day. Time component is needed in case of partial time off (when IsPartial is true). This is local time of the associated employee. EndTime cannot be older than one year. */
	endTime?: string | null;
	/** Total amount of hours for this day. */
	hours?: number | null;
	/** This represents whether the Time Off is either Partial or Full Day. If true then StartTime and EndTime values would be required. */
	isPartial?: boolean | null;
};

/** Enumeration of valid Veteran Status values. */
export type PaycorV1VeteranStatusInput = 'Yes' | 'No' | 'DeclinedToIdentify';

export type PaycorV1WorkLocationAddressInput = {
	/** Enumeration of valid address type values. */
	type: PaycorV1AddressTypeInput;
	/** First line of street address information. */
	streetLine1: string;
	/** Additional line of street address information. */
	streetLine2?: string | null;
	/** State in the address. */
	state: string;
	/** City in the address. */
	city: string;
	/** Country in the address. */
	country: string;
	/** Zip code in the address. */
	zipCode: string;
};

export type PaycorV1WorkLocationPhoneNumberInput = {
	/** Enumeration of valid work location phone type values. */
	type?: PaycorV1PhoneNumberTypeInput | null;
	/** Local phone number. */
	phoneNumber?: string | null;
};

export type PaycorV1WorkerCategoryInput = 'Paid' | 'Unpaid';

/** Enumeration of valid Types of Address. */
export type PaycorV2AddressTypeInput = 'Physical' | 'Mailing';

/** Enumeration of valid Disability Status values. */
export type PaycorV2DisabilityStatusInput = 'Yes' | 'No' | 'DeclinedToIdentify';

export type PaycorV2EmailTypeOptionsInput = 'Work' | 'Home';

export type PaycorV2EmailTypeOptions2Input = 'Work' | 'Home';

/** Enumeration of valid Employment Status values. */
export type PaycorV2EmploymentStatusInput =
	| 'Active'
	| 'Deceased'
	| 'LongTermDisability'
	| 'ShortTermDisability'
	| 'Fmla'
	| 'LaidOff'
	| 'LeaveWithPay'
	| 'LeaveWithoutPay'
	| 'ThirdPartyPayable'
	| 'Resigned'
	| 'Retired'
	| 'Terminated'
	| 'WorkersCompensation';

/** Enumeration of valid Employment Type values. */
export type PaycorV2EmploymentTypeInput =
	| 'Casual'
	| 'IndependentContractor'
	| 'Regular'
	| 'Seasonal'
	| 'Temporary'
	| 'Variable';

/** Enumeration of valid Ethnicity Type values. */
export type PaycorV2EthnicityTypeInput =
	| 'Unknown'
	| 'AmerIndorAKNative'
	| 'Asian'
	| 'BlackorAfricanAmerican'
	| 'MidEasternorNorthAfrican'
	| 'HispanicorLatino'
	| 'White'
	| 'NatHIorOthPacIsland'
	| 'TwoormoreRaces'
	| 'DeclinedToIdentify';

/** Enumeration of valid Types of Fair Labor Standards Act (FLSA) employment values. */
export type PaycorV2FlsaTypeInput =
	| 'HourlyExempt'
	| 'HourlyNonExempt'
	| 'SalaryExempt'
	| 'SalaryNonExempt';

/** Enumeration of valid Gender values. */
export type PaycorV2GenderInput = 'Male' | 'Female';

/** The Generic Address model represents the Person's Address information (No type). */
export type PaycorV2GenericAddressInput = {
	/** First line of street address information. */
	streetLine1: string;
	/** Additional line of street address information. */
	streetLine2?: string | null;
	/** Suite information in the address. */
	suite?: string | null;
	/** City in the address. */
	city?: string | null;
	/** State in the address. */
	state?: string | null;
	/** Country in the address. */
	country?: string | null;
	/** County in the address. */
	county?: string | null;
	/** Zip code in the address. */
	zipCode: string;
};

/** Employee-specific Payroll Import row for a specific working date range. Includes all Pay-related info. */
export type PaycorV2ImportEarningInput = {
	/** Department code that the Hours should be paid under. You can use GET Legal Entity Departments to retrieve valid Code values. */
	departmentCode: number;
	/** Employee's earning Code. You can retrieve via Get Employee Earnings endpoints. */
	earningCode: string;
	/** Number of hours that Employee worked. */
	earningHours?: number;
	/** Dollar amount that Employee earned. */
	earningAmount?: number | null;
	/** Dollar rate to assign to the earning. */
	earningRate?: number | null;
	/** Start date of TimeCard */
	businessStartDate: string;
	/** End date of TimeCard */
	businessEndDate?: string | null;
	/** The date worked (associated with this earning). Optional. May be used by clients who have Workweek calculation feature enabled or by specific partner integrations. */
	dateWorked?: string | null;
	/** Optional. This allows supplying Labor Codes tied to this earning, used for Job Costing and other functionality. */
	laborCodes?: Array<PaycorV2LaborCodeInput> | null;
	/** Unique identifier of the pay group in Paycor's system. You can retrieve by calling 'Get Pay Groups by Legal Entity ID' */
	payGroupId: string;
	/** Optional, defaults to 1. Indicates which paycheck for this employee the earning will appear on (essentially a sort order for the particular Employee). Use sequential values such as 1, 2, 3... */
	payNumber?: number | null;
	/** Optional. This field allows passing in additional information used by specific partner integrations. */
	clientDefinedValue?: string | null;
};

export type PaycorV2ImportEarningExtendedInput = PaycorV2ImportEarningInput & {
	/** Unique identifier of the work location in Paycor's system. Generated by Paycor. Optional parameter. */
	workLocationId?: string | null;
};

export type PaycorV2ImportEmployeeInput = {
	/** Unique identifier of the employee in Paycor's system. Generated by Paycor. */
	employeeId: string;
	/** List of Earnings for this Employee. */
	importEarnings: Array<PaycorV2ImportEarningExtendedInput>;
	/** Department to be used when employee is being paid outside of their assigned payroll. All scheduled earnings for this employee will be paid in this department. */
	baseDepartmentCode?: string | null;
};

/** All - Include all data EmploymentDates - Include employment dates (e.g. hireDate) Position - Include employee position (e.g. job title and manager) Status - Include status data (e.g. Full time) WorkLocation - Include work location data */
export type PaycorV2IncludesInput =
	| 'All'
	| 'EmploymentDates'
	| 'Position'
	| 'Status'
	| 'WorkLocation';

/** All - Include all data EmploymentDates - Include employment dates (e.g. hireDate) Position - Include employee position (e.g. job title and manager) Status - Include status data (e.g. Full time) WorkLocation - Include work location data */
export type PaycorV2Includes2Input =
	| 'All'
	| 'EmploymentDates'
	| 'Position'
	| 'Status'
	| 'WorkLocation';

export type PaycorV2Includes3Input = 'Active' | 'Inactive';

/** Labor Code (also called Job Code) is used for Job Costing functionality. Note that both Category and Code are required in order to be unique. */
export type PaycorV2LaborCodeInput = {
	/** Job Category (also known as Labor Category) are used to organize Job Codes. This feature is used for Job Costing support, which not all clients will use. Categories must be configured in advance by an HR Admin in Perform. You can use GET Legal Entity Job Categories API to retrieve. */
	category?: string | null;
	/** Job Code is used for Job Costing functionality, to map paid amounts to a project. You can use GET Legal Entity Job Codes APIs to retrieve. This field expects the Code, not the Labor Code Name. Not all clients will use Job Costing. */
	code?: string | null;
};

/** A single rate record for a labor code item. ClientId, JobCategoryId, JobCategoryItemId, and UserKey are all derived server-side. JobCodeRateId is generated server-side on insert; supply EffectiveStartDate to identify a rate for deletion. */
export type PaycorV2LaborCodeRateImportItemInput = {
	/** Operation to perform: "A" = Add (insert new rate), "D" = Delete (soft-delete by EffectiveStartDate). Defaults to "A". Must match regex [adAD]. */
	action?: string | null;
	/** The hourly / unit rate. Must be between 0 and 999999 when provided. */
	rate?: number;
	/** Date from which this rate is effective. Required. */
	effectiveStartDate?: string;
	/** Date on which this rate expires. Null means no expiry. When provided, must be greater than or equal to EffectiveStartDate. */
	effectiveEndDate?: string | null;
	/** Numeric department codes this rate applies to (e.g. ["100", "200"]). When empty, the rate applies to all departments. Each value must be numeric and resolvable to a known DepartmentUId for the given ClientId. */
	departmentCodeList?: Array<string> | null;
};

/** Enumeration of valid Marital Status values. */
export type PaycorV2MaritalStatusInput =
	| 'Single'
	| 'Married'
	| 'Divorced'
	| 'Separated'
	| 'StateRecognizedUnion'
	| 'Widowed';

/** The Payroll Custom Values model represents information about custom field values. */
export type PaycorV2PayrollCustomValuesInput = {
	/** Custom Field Name */
	name?: string | null;
	/** Custom Field Value */
	value?: string | null;
};

/** The Phone model represents Phone information. */
export type PaycorV2PhoneInput = {
	/** Country code for the phone number. */
	countryCode?: string | null;
	/** Area code for the phone number. This property is required if data is passed to the "PhoneNumber" property. */
	areaCode?: string | null;
	/** Local phone number. This property is required if data is passed to the "AreaCode" property. */
	phoneNumber?: string | null;
	/** Enumeration of valid phone type values. */
	type?: PaycorV2PhoneTypeInput;
	/** International Phone Number is a raw local number that can go beyond 10 digits */
	subscriberNumber?: string | null;
};

/** Enumeration of valid Types of phone number. */
export type PaycorV2PhoneNumberTypeInput = 'Voice' | 'Fax';

/** Enumeration of valid Phone Type values. */
export type PaycorV2PhoneTypeInput =
	| 'Unknown'
	| 'Work'
	| 'Home'
	| 'Pager'
	| 'Mobile'
	| 'Fax'
	| 'None';

/** Enumeration of valid Prefix values. */
export type PaycorV2PrefixInput =
	| 'None'
	| 'Dr'
	| 'DrWithSpace'
	| 'Fr'
	| 'Miss'
	| 'Mr'
	| 'Mrs'
	| 'Ms'
	| 'Prof'
	| 'Rev'
	| 'Sr';

/** Enumeration of valid Suffix values. */
export type PaycorV2SuffixInput =
	| 'None'
	| 'II'
	| 'III'
	| 'IV'
	| 'V'
	| 'VI'
	| 'VII'
	| 'VIII'
	| 'IX'
	| 'X'
	| 'Jr'
	| 'Sr';

/** Employee's timecard with information about earnings, start and end dates. */
export type PaycorV2TimeCardDataInput = {
	/** Employee's earning Code. You can retrieve via Get Employee Earnings endpoints. */
	earningCode: string;
	/** Employee's earning hours */
	earningHours: number;
	/** Start date of TimeCard */
	businessStartDate: string;
	/** End date of TimeCard */
	businessEndDate?: string | null;
};

export type PaycorV2TimeCardDataExtendedInput = PaycorV2TimeCardDataInput & {
	/** Unique identifier of the work location in Paycor's system. Generated by Paycor. Optional parameter. */
	workLocationId?: string | null;
};

/** Enumeration of valid Veteran Status values. */
export type PaycorV2VeteranStatusInput = 'Yes' | 'No' | 'DeclinedToIdentify';

/** The Legal Entity Work Location Address update model represents information about a legal entity’s work location address. */
export type PaycorV2WorkLocationAddressUpdateInput = {
	/** Enumeration of valid address type values. */
	type: PaycorV2AddressTypeInput;
	/** First line of street address information. */
	streetLine1?: string | null;
	/** Additional line of street address information. */
	streetLine2?: string | null;
	/** State in the address. */
	state?: string | null;
	/** City in the address. */
	city?: string | null;
	/** Country in the address. */
	country?: string | null;
	/** Zip code in the address. */
	zipCode?: string | null;
};

export type PaycorV2WorkLocationPhoneNumberInput = {
	/** Enumeration of valid work location phone type values. */
	type?: PaycorV2PhoneNumberTypeInput | null;
	/** Local phone number. */
	phoneNumber?: string | null;
};

export type PaycorV2WorkerCategoryInput = 'Paid' | 'Unpaid';

/** Details about the ATS Account */
export type PaycorV1ATSAccount = {
	/** Unique identifier of the ATS Account. */
	id?: string | null;
	/** The ATS Account title. */
	title?: string | null;
};

/** Enumeration of valid Types of Account values. */
export type PaycorV1AccountType = string;

export type PaycorV1ActivityType = {
	/** Unique Identifier of Activity Type in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Name of the Activity Type. */
	name?: string | null;
	/** The Color used for the Activity Type. */
	color?: string | null;
	/** Enumeration of valid Type values. Describes the Activity Type as Productive or NonProductive. */
	type?: PaycorV1ProductivityType | null;
	/** Whether the Activity Type is a Custom Value or Default Value provided by Paycor. */
	isCustom?: boolean | null;
};

export type PaycorV1ActivityTypeBasic = {
	/** Unique identifier of the activity type in Paycor's system. Generated by Paycor. */
	activityTypeId?: string | null;
	/** Name of the activity type associated with the Punch Profile of the employee like Meal, Break, etc. */
	activityName?: string | null;
};

/** Enumeration of valid Type of Address values. */
export type PaycorV1AddressType2 = string;

/** Enumeration of valid Types of AdjustWithholdingType. */
export type PaycorV1AdjustWithholdingType = string;

/** Details about the ATS Candidate */
export type PaycorV1AtsCandidate = {
	/** The candidate's ID */
	id?: string | null;
	/** The candidate's job ID */
	jobId?: string | null;
	/** The candidate's Account ID */
	atsAccountId?: string | null;
	/** The candidate's email address */
	email?: string | null;
	/** The candidate's first name */
	firstName?: string | null;
	/** CThe candidate's last name */
	lastName?: string | null;
	/** The candidate's preferred name */
	preferredName?: string | null;
	/** The candidate's starting hiring stage */
	startingStage?: number | null;
	/** The candidate's starting hiring status */
	startingStatus?: number | null;
	/** The candidate's current hiring stage */
	stage?: number | null;
	/** The candidate's current hiring status */
	status?: number | null;
	/** The candidate's originating source */
	source?: string | null;
	/** The candidate's mobile phone number */
	mobilePhone?: string | null;
	/** The candidate's alternate phone number */
	altPhone?: string | null;
	/** The candidate's alternate email address */
	altEmail?: string | null;
	/** The candidate's street address */
	address?: string | null;
	/** The candidate's secondary street address */
	address2?: string | null;
	/** The candidate's city */
	city?: string | null;
	/** The candidate's state or province */
	state?: string | null;
	/** The candidate's zip or postal code */
	postalCode?: string | null;
	/** The candidate's country */
	country?: string | null;
	/** The date and time the candidate was created */
	createdDate?: string | null;
	/** The date and time the candidate was recently modified */
	modifiedDate?: string | null;
	/** The candidate's primary resume (JSON-escaped string contains HTML tags) */
	resumeText?: string | null;
};

/** Represents the effective date range for a benefit classification. */
export type PaycorV1BenefitClassificationDateRange = {
	/** Date when the benefit classification becomes effective. Format: YYYY-MM-DDTHH:MM:SS (ISO-8601 standard) */
	effectiveStartDate?: string | null;
	/** Date when the benefit classification is no longer effective. Format: YYYY-MM-DDTHH:MM:SS (ISO-8601 standard) */
	effectiveEndDate?: string | null;
};

/** Represents detailed information for a benefit classification including field name, value, and effective dates. */
export type PaycorV1BenefitClassificationDetail = {
	/** Name of the classification field. */
	fieldName?: string | null;
	/** Value of the classification field. */
	fieldValue?: string | null;
	/** Date when this classification becomes effective. Format: YYYY-MM-DDTHH:MM:SS (ISO-8601 standard) */
	effectiveStartDate?: string | null;
	/** Date when this classification is no longer effective. Format: YYYY-MM-DDTHH:MM:SS (ISO-8601 standard) For active record, the default value is "9999-12-31T00:00:00". */
	effectiveEndDate?: string | null;
};

/** The Benefit Data model represents a Person's Benefits Data. */
export type PaycorV1BenefitData = {
	/** Whether person is a tobacco user. */
	isTobaccoUser?: boolean | null;
	/** Enumeration of valid disability status values. */
	disability?: PaycorV1DisabilityStatus | null;
};

export type PaycorV1BreakRuleWithDates = {
	/** True/false based on whether the break is paid or not */
	paid?: boolean | null;
	/** Duration of break, in minutes. */
	breakInMinutes?: number | null;
	/** Begin date and time of the break, in UTC. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	startTime?: string | null;
	/** End date and time of the break, in UTC. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	endTime?: string | null;
};

/** The Business Name model represents Legal Entity Business Name information. */
export type PaycorV1BusinessName = {
	/** Type of the legal entity's business name. */
	type?: PaycorV1BusinessNameType | null;
	/** Name of legal entity. */
	name?: string | null;
	/** List of data of type Address containing all of the legal entity's business addresses. */
	addresses?: Array<PaycorV1LegalEntityAddress> | null;
};

/** Enumeration of valid Types of Business Name values. */
export type PaycorV1BusinessNameType = string;

/** Enumeration indicating types of paychecks */
export type PaycorV1CheckType = string;

/** Enumeration of valid Types of Corporation values. */
export type PaycorV1CorporationType = string;

export type PaycorV1CreateOrUpdateResponse = {
	/** URL to access the resource information about the entity that was created or updated. */
	resourceUrl?: PaycorV1ResourceReference | null;
};

/** Response for creating Scheduling Shifts */
export type PaycorV1CreateSchedulingShiftsResponse = {
	/** List of responses for individual Scheduling Shift */
	shifts?: Array<PaycorV1SchedulingShiftResponseItem> | null;
};

export type PaycorV1CustomFieldDataType = string;

export type PaycorV1CustomIdentifiersData = {
	/** Unique identifier of Custom Identifier */
	customIdentifierId?: string | null;
	/** Unique identifier of Field Id */
	xrefFieldId?: number | null;
	/** Name of Custom Identifier */
	fieldName?: string | null;
	/** Label of Custom Identifier */
	fieldLabel?: string | null;
	/** Value of Custom Identifier */
	fieldValue?: string | null;
	/** Custom Identifier's category */
	category?: string | null;
};

/** Response model returned by the Deals endpoint containing closed-won opportunity line item records retrieved from the Payactiv Integration API. */
export type PaycorV1DealsResponse = {
	/** The client identifier for which these deals were retrieved. */
	clientId?: string | null;
	/** Array of OpportunityLineItem records. */
	deals?: Array<PaycorV1OpportunityLineItem> | null;
	/** Total number of deals returned. */
	totalDeals?: number | null;
	/** UTC timestamp when the deals were retrieved. */
	retrievedAt?: string | null;
};

/** Enumeration of valid Types of Deduction values. */
export type PaycorV1DeductionType = string;

/** The Demographic Data model represents a Person's confidential Demographic Information. */
export type PaycorV1DemographicData = {
	/** Date of birth of the person following the ISO 8601 standard. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	birthDate?: string | null;
	/** Enumeration of valid gender values. */
	gender?: PaycorV1Gender | null;
	/** Enumeration of valid ethnicity type values. */
	ethnicity?: PaycorV1EthnicityType2 | null;
	/** Enumeration of valid marital status values. */
	maritalStatus?: PaycorV1MaritalStatus | null;
	/** Maiden name of the person. */
	maidenName?: string | null;
};

export type PaycorV1Department4 = {
	/** Unique identifier of the Department in Paycor's system. Generated by Paycor. */
	departmentId?: string | null;
	/** Name of the department associated with the punch profile of the employee. */
	departmentName?: string | null;
};

export type PaycorV1DepositFrequencyType = string;

/** Enumeration of valid Types of Direct Deposit values. */
export type PaycorV1DirectDepositType = string;

/** Enumeration of valid Disability Status values. */
export type PaycorV1DisabilityStatus = string;

/** Enumeration of valid Types of Earning values. */
export type PaycorV1EarningType = string;

/** The Email model represents Email information. */
export type PaycorV1Email = {
	/** Enumeration of valid email type values. */
	type?: PaycorV1EmailType | null;
	/** Email Address of the person. */
	emailAddress?: string | null;
};

/** Enumeration of valid Email Type values. */
export type PaycorV1EmailType = string;

/** The Emergency Contact Data model represents a Person's Emergency Contacts Data. */
export type PaycorV1EmergencyContactData = {
	/** Unique identifier of the emergency contact in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** First name of the emergency contact. */
	firstName?: string | null;
	/** Middle name of the emergency contact. */
	middleName?: string | null;
	/** Last name of the emergency contact. */
	lastName?: string | null;
	/** List of type Phone containing phone numbers for the emergency contact. */
	phones?: Array<PaycorV1Phone> | null;
	/** Emergency contacts priority. */
	order?: number | null;
	/** Relationship to the emergency contact. */
	relationship?: string | null;
};

/** The Employee Assignment model represents information regarding the legal entity or specific FEIN the employee is assigned too. Provides link to associated Employee information. */
export type PaycorV1EmployeeAssignment = {
	/** URL to access the Employee resource for information about the employees. */
	employees?: PaycorV1ResourceReference2 | null;
};

/** The Employee Benefit model represents Employee Benefit related information. Provides information about the employee's benefit eligibility, classifications, and assignments. */
export type PaycorV1EmployeeBenefit = {
	/** Unique identifier of the legal entity in Paycor's system. */
	legalEntityId?: number | null;
	/** Unique identifier of the employee in Paycor's system. */
	employeeId?: string | null;
	/** Primary assignment identifier for the employee. If employee has multiple assignments/positions/profiles then this property provides the employeeId of the primary assigned profile. If given employeeId is also primary assigned profile then it returns the same Id. */
	primaryAssignment?: string | null;
	/** Primary benefit classification for the employee. */
	benefitClassification?: string | null;
	/** Date range information for when the benefit classification is effective. */
	benefitClassificationDate?: PaycorV1BenefitClassificationDateRange | null;
	/** First additional benefit classification for the employee. */
	benefitClassification1?: PaycorV1BenefitClassificationDetail | null;
	/** Second additional benefit classification for the employee. */
	benefitClassification2?: PaycorV1BenefitClassificationDetail | null;
	/** Third additional benefit classification for the employee. */
	benefitClassification3?: PaycorV1BenefitClassificationDetail | null;
	/** Last assignment change reason. */
	assignmentChangeReason?: string | null;
};

export type PaycorV1EmployeeCertification = {
	/** Identifier of certification. */
	certificationId?: string | null;
	/** Name of certification */
	certificationName?: string | null;
	/** Number of certification */
	certificationNumber?: string | null;
	/** Name of certification organization */
	certificationOrganizationName?: string | null;
	/** Id of certification organization */
	certificationOrganizationId?: string | null;
	/** Id of employee certification */
	employeeCertificationId?: string | null;
	/** Certification notes */
	notes?: string | null;
	effectiveDate?: string | null;
	/** Expiration date of certification */
	expirationDate?: string | null;
};

export type PaycorV1EmployeeCustomField = PaycorV1EmployeeCustomFieldBase & {
	/** Valid list of values for a custom field (for appropriate types). */
	customFieldsOptions?: Array<string> | null;
};

/** Base contract for reading employee custom field values without options payload. */
export type PaycorV1EmployeeCustomFieldBase = {
	/** Unique identifier of the Custom Field. Generated by Paycor. */
	customFieldId?: string | null;
	/** LegalEntityId that created the Custom Field. */
	legalEntityId?: number | null;
	/** Name of the custom field, set at the Legal Entity level. */
	fieldName?: string | null;
	/** Data type for the custom field. Values submitted (in PUT Employee Custom Field) must be of this type. */
	dataType?: PaycorV1CustomFieldDataType | null;
	/** Value of the custom field set for this employee. Expected Datatype could be string, float, or date - depending on the setup of the LegalEntity Custom Field. */
	value?: string | null;
	/** Whether this custom field is required to be setup on each Employee. */
	isRequired?: boolean | null;
	/** Date when custom field value was last modified. */
	dateModified?: string | null;
	/** URL to access the Employees resource for information about the employee. */
	employee?: PaycorV1ResourceReference | null;
};

/** GeneralLedger represents an object that holds information about general ledger with employee details. */
export type PaycorV1EmployeeData = {
	/** Unique identifier of employee Only set for employee level general ledger data */
	employeeId?: string | null;
	/** Employee's first name */
	firstName?: string | null;
	lastName?: string | null;
	/** Employee's middle name */
	middleName?: string | null;
	/** Unique identifier of department Synonymous with OrganizationId */
	departmentId?: string | null;
	/** Description of department Synonymous with OrganizationDescription */
	departmentDescription?: string | null;
	/** Numeric code of department Synonymous with OrganizationCode */
	departmentCode?: number | null;
	/** Dollar amount on general ledger */
	debitAmount?: number | null;
	/** The Account Description */
	accountDescription?: string | null;
	/** The Account Number */
	accountNumber?: string | null;
	/** The Account Itemize */
	accountItemize?: string | null;
	/** Credit amount on general ledger */
	creditAmount?: string | null;
};

/** The Employee Deduction model represents Employee level Deduction information. Provides link to associated Employee information. */
export type PaycorV1EmployeeDeduction = {
	/** Unique identifier of the employee deduction in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Unique deduction code set at the legal entity or tenant level. */
	code?: string | null;
	/** Description of the employee deduction code. */
	description?: string | null;
	/** Enumeration of valid types of employee deduction values. */
	type?: PaycorV1DeductionType | null;
	/** Enumeration of valid employee deduction frequency values. */
	frequency?: PaycorV1PayFrequency | null;
	/** Enumeration of valid values indicating which pay run should include the employee deduction. */
	includeInPay?: PaycorV1IncludeInPay | null;
	/** Whether the employee deduction should be not deducted in a paycheck. This is specified by the 'Calculate' checkbox in the Paycor UI. Default is OnHold=false, meaning Calculate=true. */
	onHold?: boolean | null;
	/** Date the employee deduction takes effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate?: string | null;
	/** Date the employee deduction is no longer in effect (soft-delete flag). Null if deduction is still in effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveEndDate?: string | null;
	/** List of type EmployeeDeductionAmount containing the employee's deduction rates and amounts. */
	amountData?: Array<PaycorV1EmployeeDeductionAmount> | null;
	/** List of type EmployeeDeductionLimit containing the employee's deduction limit details. */
	limits?: Array<PaycorV1EmployeeDeductionLimit> | null;
	/** URL to access the Employee resource containing additional employee information. */
	employee?: PaycorV1ResourceReference | null;
	/** URL to access the Legal Entity Deduction resource for information about the legal entity's deductions. Currently returns the list. */
	legalEntityDeduction?: PaycorV1ResourceReference | null;
};

/** The Employee Deduction Amount model represents Employee Deductions Amount data. */
export type PaycorV1EmployeeDeductionAmount = {
	/** ID of record */
	id?: string | null;
	/** Percentage value set by the user. */
	rate?: number | null;
	/** Fixed, recurring deduction dollar amount. */
	amount?: number | null;
	factor?: number | null;
	/** Date the employee deduction rates and amounts take effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate?: string | null;
	/** Date the employee deduction rates and amounts are no longer in effect (soft-delete flag). Null if still active. Date is formatted as MM/DD/YYY */
	effectiveEndDate?: string | null;
};

export type PaycorV1EmployeeDeductionHistoryItem = {
	/** Unique identifier of this deduction item. */
	id?: string | null;
	/** Name of this deduction item. */
	name?: string | null;
	/** Total amount deducted from this deduction item. */
	totalDeductionAmount?: number | null;
	/** Total non memo hours hours of this deduction item. */
	deductionTotalNonMemoHours?: number | null;
	/** Taxable amount of this deduction item. */
	deductionTaxableAmount?: number | null;
	/** Taxable wages of this deduction item. */
	deductionTaxableWages?: number | null;
	/** Exempt wages of this deduction item. */
	deductionExemptWages?: number | null;
	/** Excess wages of this deduction item. */
	deductionExcessWages?: number | null;
	/** Total wages of this deduction item. */
	deductionTotalWages?: number | null;
	/** Total non memo amount of this deduction item. */
	deductionTotalNonMemoAmount?: number | null;
	/** Deduction code of this deduction item. */
	deductionCode?: string | null;
	/** Deduction description assigned by Legal Entity, assigned via LegalEntityDeduction. */
	deductionDescription?: string | null;
	/** Flag to Identify is it Employee Deduction */
	employeeDeduction?: boolean | null;
	/** Flag to Identify is it Employer Deduction */
	employerDeduction?: boolean | null;
	/** Deduction Type of this Deduction Item */
	deductionType?: string | null;
};

export type PaycorV1EmployeeDeductionLimit = {
	/** The unique identifier for the limit */
	id?: string | null;
	/** Period associated with the limit (Year to date, Month to date, or Quarter to Date) */
	frequency?: PaycorV1LimitFrequency | null;
	/** Maximum amount to withhold during the limit period */
	maxAmount?: number | null;
	/** Limit to be paid over the life of the deduction */
	totalToWithhold?: number | null;
	/** The hierarchy at which the limit is enforced */
	level?: string | null;
};

export type PaycorV1EmployeeDeductionsHistory = {
	/** Sum of all deduction amounts in DeductionHistoryItems collection. */
	totalDeductionsAmount?: number | null;
	/** List of Deductions. */
	deductionHistoryItems?: Array<PaycorV1EmployeeDeductionHistoryItem> | null;
};

/** The Employee Direct Deposit model represents an Employee's Direct Deposit information. */
export type PaycorV1EmployeeDirectDeposit = {
	/** Unique identifier of the employee direct deposit in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Enumeration of valid account type values. This specifies the type of account the employee's direct deposit is destined for. */
	accountType?: PaycorV1AccountType | null;
	/** The masked bank account number where the direct deposit is directed. */
	maskedAccountNumber?: string | null;
	/** The Unmasked bank account number where the direct deposit is directed. */
	unmaskedAccountNumber?: string | null;
	/** The name associated with the bank account where the direct deposit is directed. */
	accountName?: string | null;
	/** The bank routing number where the direct deposit is directed. */
	routingNumber?: string | null;
	/** Name of the bank receiving the employee's direct deposit. */
	bankName?: string | null;
	/** Enumeration of valid pay frequency values. */
	frequency?: PaycorV1PayFrequency | null;
	/** Unique deduction code set at the legal entity or tenant level. */
	deductionCode?: string | null;
	/** Enumeration of valid types of direct deposit values. */
	directDepositType?: PaycorV1DirectDepositType | null;
	/** Whether any money should be deposited into the direct deposit account. */
	onHold?: boolean | null;
	/** Fixed, recurring dollar amount. */
	amount?: number | null;
	/** Percentage of the paycheck to be deposited into the direct deposit account */
	rate?: number | null;
	/** URL to access the Employee resource for information about the employee. */
	employee?: PaycorV1ResourceReference | null;
};

/** A record of one specific earning that one particular employee has setup, including employee-specific details such as amount. Must be tied to an earning at the LegalEntity level. */
export type PaycorV1EmployeeEarning = {
	/** Unique identifier of the employee earning in Paycor's system. */
	id?: string | null;
	/** Descriptive earning identifier which appears on paychecks. Only set at the legal entity or tenant level. */
	code?: string | null;
	/** Description of the employee earning code. */
	description?: string | null;
	/** Enumeration of valid type of employee earning values. */
	type?: PaycorV1EarningType | null;
	/** Enumeration of valid Pay Frequency values. */
	frequency?: PaycorV1PayFrequency | null;
	/** Order earnings are calculated based on sequence values. This is needed so earnings dependent on other earnings are calculated in the proper sequence. */
	sequenceNumber?: number | null;
	/** Enumeration of valid values indicating which pay run should include the employee earning. */
	includeInPay?: PaycorV1IncludeInPay | null;
	/** Whether the employee earning should included in a paycheck. This is specified by the 'Calculate' checkbox in the Paycor UI. */
	onHold?: boolean | null;
	/** Date the employee earning take effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate?: string | null;
	/** Date the employee earning is no longer in effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveEndDate?: string | null;
	/** List of the employee's earning rates, factors and amounts of type EmployeeEarningAmount. */
	amountData?: Array<PaycorV1EmployeeEarningAmount> | null;
	/** URL to access the Employees resource for information about the employee. */
	employee?: PaycorV1ResourceReference | null;
	/** URL to access the Legal Entity Earning resource for information about the legal entity's earnings. */
	legalEntityEarning?: PaycorV1ResourceReference | null;
};

/** The Employee Earning Amount model represents Employee Earning Amount data. */
export type PaycorV1EmployeeEarningAmount = {
	/** Amount per hour the employee will obtain from this earning. */
	rate?: number | null;
	/** Fixed, recurring dollar amount. */
	amount?: number | null;
	/** Multiplier used with the hourly rate to calculate other earnings. Default value is 1, unless changed at the global level. */
	factor?: number | null;
	/** Date the employee earning rates and amounts take effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate?: string | null;
	/** Date the employee earning rates and amounts are no longer in effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveEndDate?: string | null;
};

export type PaycorV1EmployeeEarningHistoryItem = {
	/** Unique identifier of this tax item. */
	id?: string | null;
	/** Name of this earning item. */
	name?: string | null;
	/** Total earning amount. */
	totalEarningAmount?: number | null;
	/** Total earning hours. */
	totalEarningHours?: number | null;
	/** Amount deducted from this earning item. */
	deductionAmount?: number | null;
	/** Taxable amount of this earning item. */
	earningsTaxableAmount?: number | null;
	/** Taxable wages of this earning item. */
	earningsTaxableWages?: number | null;
	/** Exempt wages of this earning item. */
	earningsExemptWages?: number | null;
	/** Excess wages of this earning item. */
	earningsExcessWages?: number | null;
	/** Total wages of this earning item. */
	totalWages?: number | null;
	/** Total non memo amount of this earning item. */
	earningTotalNonMemoAmount?: number | null;
	/** Total non memo hours of this earning item. */
	earningTotalNonMemoHours?: number | null;
	/** Earning code of this item, assigned via LegalEntityEarning. */
	earningCode?: string | null;
	/** Earning description of this item, assigned by Legal Entity via LegalEntityEarning. */
	earningDescription?: string | null;
};

export type PaycorV1EmployeeEarningsHistory = {
	/** Sum of all earning amounts in EarningHistoryItems collection. */
	totalEarningsAmount?: number | null;
	/** List of Earnings. */
	earningHistoryItems?: Array<PaycorV1EmployeeEarningHistoryItem> | null;
};

/** The Employee Exemptions Model represents the Employee's exemptions information. */
export type PaycorV1EmployeeExemptions = {
	/** Number of tax exemptions claimed by employee. */
	exemptions?: number | null;
	/** Exemption amount For CO and MS tax codes */
	exemptionAmount?: number | null;
	/** Specifies whether an employee has low income exemption */
	employeeLowIncomeExemption?: boolean | null;
	/** Specifies whether an employee has current year exemption */
	currentYearExempt?: boolean | null;
	/** Specifies whether an employee has next year exemption */
	nextYearExempt?: boolean | null;
};

export type PaycorV1EmployeeHour2 = {
	/** unique identifier of the Hour in Paycor's system. Generated by Paycor. */
	hourId?: string | null;
	/** Unique identifier of the Legal Entity Earning in Paycor's system. Generated by Paycor. */
	legalEntityEarningId?: string | null;
	/** Unique identifier of the department in Paycor's system. Generated by Paycor. */
	departmentId?: string | null;
	/** The date and time the hour record begins. This is local time of the associated employee. Format: YYYY-MM-DDTHH:MM:SS */
	startDateTime?: string | null;
	/** The total hours amount. */
	total?: number | null;
	/** Comments to describe the Hour. ​Note when provided must be between 1 and 300 characters. */
	note?: string | null;
	/** Unique identifier of the activity type associated with the hour. */
	activityTypeId?: string | null;
	/** Unique Reference Identifier of the hour. If this property is not null and you are attempting to update or delete a hour, it is required to provide the HourRefId of the hour that is received from Get Employee Hours by EmployeeID. */
	hourRefId?: string | null;
	/** ​LaborCodes must either be empty or contain an array of valid LaborCategoryIds and LaborCodeIds. */
	laborCodes?: Array<PaycorV1LaborCodeV3> | null;
	/** Unique identifier of the work location in Paycor's system. Generated by Paycor. */
	workLocationId?: string | null;
};

/** The Pay Rates model represents information about the Employee's Pay Rate. Provides link to the Employee's information. */
export type PaycorV1EmployeePayRate = {
	/** Unique identifier of the employee pay rate in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Date when the employee pay rate takes effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate?: string | null;
	/** Date when the employee pay rate is no longer in effect, or NULL if rate is currently active. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveEndDate?: string | null;
	/** Orders how multiple earnings are calculated. Needed so earnings dependent on other earnings are calculated in the proper sequence. */
	sequenceNumber?: number | null;
	/** Employee's rate of pay (in dollars). If Pay Type is Hourly, then Pay Rate is a Per-Hour dollar amount and is required. If Pay Type is Salary, then Pay Rate is a Per-Pay dollar amount, and either Pay Rate or Annual Rate is required. Payrate can't have more than 6 decimal places and can't be negative. */
	payRate?: number | null;
	/** Employee's annual amount of pay (in dollars). */
	annualPayRate?: number | null;
	/** Brief description of the employee's pay rate. */
	description?: string | null;
	/** Employee's annual working hours. Value defaults to 2080. */
	annualHours?: number | null;
	/** Whether pay rate is: * Hourly (in which case PayRate will be per-hour) * Salary (in which case PayRate will be per-pay) */
	type?: PaycorV1PayType | null;
	/** Reason associated with the employee's pay rate. */
	reason?: string | null;
	/** Notes associated with the employee's pay rate, which will be displayed on Pay Rate History page. There is a known bug and would be fixed in coming release. Value is always null due to existing issue and actual values in Paycor system may or may not be null based on the user input. */
	notes?: string | null;
	/** URL to access the Employee resource for information about the employee. */
	employees?: PaycorV1ResourceReference | null;
};

export type PaycorV1EmployeePayStubHistory = {
	/** Unique identifier of the legal entity in Paycor's system. */
	legalEntityId?: number | null;
	/** Unique identifier of this employee. */
	employeeId?: string | null;
	/** Earning object which contains total amount of earnings and collection of earning items. */
	earnings?: PaycorV1EmployeeEarningsHistory | null;
	/** Deductions object which contains total amount of deductions and collection of deductions items. */
	deductions?: PaycorV1EmployeeDeductionsHistory | null;
	/** Tax object which contains total amount of taxes and collection of tax items. */
	taxes?: PaycorV1EmployeeTaxesHistory | null;
	/** URL to access the Employee resource for additional information. */
	employee?: PaycorV1ResourceReference | null;
	/** URL to access the Legal Entity resource. */
	legalEntity?: PaycorV1ResourceReference | null;
};

/** EmployeePlanDetails model represents the response object for the Employee TimeOffPlan Assignment. */
export type PaycorV1EmployeePlanDetails = {
	/** Unique Identifier of the Employee's plan assignment record in Paycor's system. Generated by Paycor. */
	planAssignmentId?: string | null;
	/** Unique Identifier of the Employee in Paycor's system. Generated by Paycor. */
	employeeId?: string | null;
	/** Unique number of the employee in the tenant. */
	employeeNumber?: number | null;
	/** Enhanced unique number of the employee in the tenant-up to 30 characters. */
	enhancedEmployeeNumber?: string | null;
	/** Unique identifier of the legal entity in Paycor's system. */
	legalEntityId?: string | null;
	/** Unique Identifier of the Tenant in Paycor's system. */
	tenantId?: number | null;
	/** Unique identifier of the time off plan record in Paycor's system. Generated by Paycor. */
	timeOffPlanId?: string | null;
	/** Name of the time off plan (admin-configured). */
	timeOffPlanName?: string | null;
	/** Date the employee plan assignment take effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	startDate?: string | null;
	/** Date the employee plan assignment is no longer in effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	endDate?: string | null;
	/** Date of the employee's anniversary if different from hire date or adjusted hire date. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	adjustedAccrualDate?: string | null;
	/** Unique identifier of the time off type linked to this plan record in Paycor's system. Generated by Paycor. */
	timeOffTypeId?: string | null;
	/** Abbreviated code of the time off type linked to this plan (admin-configured). */
	timeOffTypeCode?: string | null;
	/** Name of the time off type linked to this plan (admin-configured). */
	timeOffTypeName?: string | null;
	/** Employee’s start of year balance for this plan. */
	startingBalance?: number | null;
	/** Total number of hours carried over year to date within this plan to be applied on plan's effective start date. */
	carryOverYTDStart?: number | null;
	/** Total number of hours accrued year to date within this plan to be applied on plan's effective start date. */
	accruedYTDStart?: number | null;
	/** Total number of hours used year to date within this plan to be applied on plan's effective start date. */
	usedYTDStart?: number | null;
};

/** EmployeePunch model represents the response payload for the Employee Punches. */
export type PaycorV1EmployeePunch2 = {
	/** unique identifier of the Punch in Paycor's system. Generated by Paycor. */
	punchId?: string | null;
	/** Unique Reference Identifier of the Punch. If this property is not null and you are attempting to update or delete a punch, it is required to provide the PunchRefId of the punch that is received from Get Employee Punches by EmployeeID. */
	punchRefId?: string | null;
	/** Punch DateTime of the Employee.This is local time of the associated employee. Format: YYYY-MM-DDTHH:MM:SS */
	punchDateTime?: string | null;
	/** Enumeration of valid Punch Status Type values. */
	punchStatusType?: PaycorV1PunchStatusType | null;
	/** IsTransfer property serves as an indicator in identifying a transfer punch. When set to 'true' this property designates a punch as a transfer punch. To appropriately handle a transfer punch ensure that the 'PunchStatusType' is set to value 'Transfer' when sending a payload. If 'PunchStatusType'… */
	isTransfer?: boolean | null;
	/** Unique identifier of the activity type associated with the punch. Default guid value 00000000-0000-0000-0000-000000000000 is considered as Scheduled Activity if defined or default to Work Activity if not defined. */
	activityTypeId?: string | null;
	/** The Department ID that Employee belongs to. */
	departmentId?: string | null;
	/** Comments to describe the Punch. ​Note when provided must be between 1 and 300 characters. */
	note?: string | null;
	/** Labor Associations for the Employee Punch. */
	laborCodes?: Array<PaycorV1LaborCode3> | null;
	/** Unique identifier of the work location in Paycor's system. Generated by Paycor. */
	workLocationId?: string | null;
	/** Correlation ID for the Punch it can be unique or same. This is an optional field that can be used to track the punch across different systems or services. */
	correlationId?: string | null;
};

/** EmployeePunchProfileData model represents the response payload for the Employee Punch Profile. */
export type PaycorV1EmployeePunchProfileData = {
	/** Unique identifier of the punch profile in Paycor's system. Generated by Paycor. */
	punchProfileId?: string | null;
	/** If the value is true, then we don't return the Departments that are selected in the Punch Profile. To get the list of departments, you should be using this endpoint Get LegalEntity Departments By Legal Entity Id. */
	hasAllDeparmentsSelected?: boolean | null;
	/** If the value is true, then we don't return the WorkLocations that are selected in the Punch Profile. To get the list of work locations, you should be using this endpoint Get a list of Work Locations For a Legal Entity. */
	hasAllWorkLocationsSelected?: boolean | null;
	/** If the value is true, then we don't return the Activity Types that are selected in the Punch Profile. To get the list of activity types, you should be using this endpoint Get LegalEntity Activity Types By LegalEntity Id. */
	hasAllActivityTypesSelected?: boolean | null;
	/** If the Value is true, then it is Detail punch otherwise it is a Simple Punch. */
	hasDetailPunch?: boolean | null;
	/** List of Departments of the employee including Department Id and Department Name.Based on the HasAllDeparmentsSelected property, the list of departments will be returned. */
	departments?: Array<PaycorV1Department4> | null;
	/** List of Work Locations of the employee including Work Location Id and Work Location Name.Based on the HasAllWorkLocationsSelected property, the list of work locations will be returned. */
	workLocations?: Array<PaycorV1PunchProfileWorkLocation> | null;
	/** Returns the Labor Profile of the emmployee including Labor Profile Id and Labor Profile Name and Labor Categories. */
	laborProfile?: PaycorV1LaborProfile2 | null;
	/** Returns the Activity types of the emmployee including Activity Type Id and Activity Name in Paycor's system. Based on the HasAllActivityTypesSelected property, the list of activity types will be returned. */
	activityTypes?: Array<PaycorV1ActivityTypeBasic> | null;
};

export type PaycorV1EmployeeRetroPayPeriodUnlockResponse = {
	/** Unique identifier of legal entity */
	legalEntityId?: number | null;
	/** Unique Identifier of the Employee in Paycor's system. Generated by Paycor. */
	employeeId?: string | null;
	/** Indicates if the operation was successful */
	success?: boolean | null;
	/** Message describing the result */
	message?: string | null;
	/** Any error details if operation failed */
	errorDetails?: string | null;
};

export type PaycorV1EmployeeStatus = string;

/** The Employee Tax model represents Employee level Tax information. */
export type PaycorV1EmployeeTax = {
	/** Unique identifier of the employee tax in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Unique identifier of the legal entity tax in Paycor's system. Generated by Paycor. */
	legalEntityTaxId?: string | null;
	/** Tax code values set at the global level. */
	taxCode?: string | null;
	/** Description of tax code. */
	description?: string | null;
	/** Enumeration of valid types of tax values. */
	taxType?: PaycorV1TaxType | null;
	/** Enumeration of valid multi-state tax reciprocity values. */
	reciprocityType?: PaycorV1ReciprocityType | null;
	/** Information about Filing status including code and description. */
	filingStatus?: PaycorV1FilingStatus | null;
	/** Effective start date of withholding */
	withholdingEffectiveStartDate?: string | null;
	/** Withholding block date */
	blockDate?: string | null;
	/** Specifies whether an employee is NonResidentAlien */
	nonResidentAlien?: string | null;
	/** Specifies whether an employee is a probationary employee */
	isProbationaryEmployee?: boolean | null;
	/** Occupational code */
	occupationalCode?: string | null;
	/** Geographic code */
	geographicCode?: string | null;
	/** Standard occupational classification Code */
	socCode?: string | null;
	/** Seasonal Code */
	seasonalCode?: string | null;
	/** County Code */
	countyCode?: string | null;
	/** Specifies whether an employee's spouse is employed */
	spouseWork?: string | null;
	/** Dependent insurance eligibility status */
	dependentInsuranceEligible?: string | null;
	/** Dependent insurance eligibility date */
	dependentInsuranceEligibleDate?: string | null;
	/** Birth year */
	applicableBirthyear?: number | null;
	/** How to adjust the employee tax withholding. */
	adjustWithholding?: PaycorV1AdjustWithholdingType | null;
	/** Fixed, recurring deduction dollar amount. */
	amount?: number | null;
	/** Percentage value used in tax calculation. */
	percentage?: number | null;
	/** National Council on Compensation Insurance (NCCI) Code */
	ncciCode?: string | null;
	/** PA Residence PSD code- political subdivision code Required only for PA taxes */
	psdCode?: string | null;
	/** PA Residence PSD rate Required only for PA taxes */
	psdRate?: number | null;
	/** Specifies whether employee tax should appear on paychecks. */
	onHold?: boolean | null;
	/** Information related to Employee exemptions. */
	exemptions?: PaycorV1EmployeeExemptions | null;
	/** Information related to Employee Tax Credit including Depedent and other Tax Credits. */
	taxCredit?: PaycorV1EmployeeTaxCredit | null;
	/** URL to access the Employee resource for information about the person's employment. */
	employee?: PaycorV1ResourceReference | null;
};

/** The Employee Tax Credit Model represents the Employee's Tax Credit information. */
export type PaycorV1EmployeeTaxCredit = {
	/** Number of employee's dependents as specified on employee IRS' Form W-4. */
	numberOfDependents?: number | null;
	/** Number of employee's other dependents as specified on employee's IRS' Form W-4. */
	numberOfOtherDependents?: number | null;
	/** Whether or not employee's household has two incomes. */
	hasTwoIncomes?: boolean | null;
	/** Amount of employee's additional income as specified on employee's IRS Form W-4. */
	additionalIncome?: number | null;
	/** Amount of employee's additional deductions as specified on employee's IRS Form W-4. */
	additionalDeduction?: number | null;
	/** Amount of employee's qualified dependent credit as specified on employee's IRS Form W-4. */
	qualifiedDependentCredit?: number | null;
	/** Amount of employee's other dependent tax credit as specified on employee's IRS Form W-4. */
	otherDependentCredit?: number | null;
	/** Total amount of employee's tax credit as specifies on employee's IRS Form W-4. */
	totalCredits?: number | null;
};

export type PaycorV1EmployeeTaxHistoryItem = {
	/** Unique identifier of this tax item. */
	id?: string | null;
	/** Name of this tax item. */
	name?: string | null;
	/** Employer's tax amount. */
	employerTaxAmount?: number | null;
	/** Employee's tax amount. */
	employeeTaxAmount?: number | null;
	/** Employee's taxable wage. */
	taxableWages?: number | null;
	/** Employee's taxable exempt wage. */
	taxableExemptWages?: number | null;
	/** Employee's taxable excess wage. */
	taxableExcessWages?: number | null;
	/** Employee's total wage. */
	totalWages?: number | null;
	/** Tax code printed on paycheck, Paycor-assigned */
	taxCode?: string | null;
	/** Tax description, Paycor-assigned */
	taxDescription?: string | null;
	/** Amount withheld from check for tax */
	taxAmount?: number | null;
	/** Flag to Identify is it Employee Tax */
	employeeTax?: boolean | null;
	/** Flag to Identify is it Employer Tax */
	employerTax?: boolean | null;
};

export type PaycorV1EmployeeTaxesHistory = {
	/** Sum of all employee tax amounts in TaxHistoryItems collection. */
	totalEmployeeAmount?: number | null;
	/** Sum of all employer tax amounts in TaxHistoryItems collection. */
	totalEmployerAmount?: number | null;
	/** List of Taxes. */
	taxHistoryItems?: Array<PaycorV1EmployeeTaxHistoryItem> | null;
};

/** The EmployeeTimeCard model represents an employee's Timecard information. */
export type PaycorV1EmployeeTimeCard = {
	/** Unique number of the employee in the tenant. Generated by Paycor. */
	employeeNumber?: number | null;
	/** Employee's assigned badge number. */
	badgeNumber?: number | null;
	/** List of type Timecard containing the employee's timecard information. */
	details?: Array<PaycorV1TimeCard> | null;
};

/** Employee Time Off Request model represents information about time off requests for specific employee. */
export type PaycorV1EmployeeTimeOffRequest = {
	legalEntityId?: number | null;
	/** Unique identifier of this time off request. */
	timeOffRequestId?: string | null;
	benefitCode?: string | null;
	/** Total amount of hours inside this time off request. */
	totalHours?: number | null;
	/** Collection of days for this time off request. */
	days?: Array<PaycorV1TimeOffRequestDay> | null;
	/** Additional comment for this time off request. Optional. Currently not available in Get Employee Time Off Requests by EmployeeId. */
	comment?: string | null;
	/** Status of this time off request. Status could be Pending, Approved, Denied, Removed, Canceled or empty */
	status?: string | null;
	/** Date and time when this time off request is created. */
	createdDate?: string | null;
	/** Date and time when is the status of this time off request updated. */
	statusUpdateTime?: string | null;
	/** Unique identifier of employee who is updated status. */
	statusUpdateByEmployeeId?: string | null;
	/** Unique identifier of employee who is created this time off request. */
	createdByEmployeeId?: string | null;
	/** Unique identifier of this employee. */
	employeeId?: string | null;
};

/** Enumeration of valid Employment Status values. */
export type PaycorV1EmploymentStatus = string;

export type PaycorV1EmploymentType2 = string;

/** Enumeration of valid Ethnicity Type values. */
export type PaycorV1EthnicityType2 = string;

/** The Filing Status Model represents the filing status information. */
export type PaycorV1FilingStatus = {
	/** Filing Status code values set at the global level. */
	code?: string | null;
	/** Description of filing status code. */
	description?: string | null;
};

/** Enumeration of valid Gender values. */
export type PaycorV1Gender = string;

/** GeneralLedger represents an object that holds information about general ledger. */
export type PaycorV1GeneralLedger = {
	/** Unique identifier of employee Only set for employee level general ledger data */
	employeeId?: string | null;
	/** Unique identifier of department Synonymous with OrganizationId */
	departmentId?: string | null;
	/** Description of department Synonymous with OrganizationDescription */
	departmentDescription?: string | null;
	/** Numeric code of department Synonymous with OrganizationCode */
	departmentCode?: number | null;
	/** Dollar amount on general ledger */
	debitAmount?: number | null;
	/** The Account Description */
	accountDescription?: string | null;
	/** The Item Description */
	itemDescription?: string | null;
	/** The Account Number */
	accountNumber?: string | null;
	/** The Account Itemize */
	accountItemize?: string | null;
	/** Credit amount on general ledger */
	creditAmount?: string | null;
};

/** The Global Tax Form model represents required fields when creating/updating Employee tax. So that user can easily determine what data needs to be passed for each specific Tax Code. */
export type PaycorV1GlobalTaxForm = {
	/** Effective start date of withholding. */
	effectiveStartDate?: string | null;
	/** Effective end date of withholding. */
	effectiveEndDate?: string | null;
	/** Information whether global tax requires the Filing status. */
	hasFilingStatus?: boolean | null;
	/** Information whether global tax requires the adjust witholding field. */
	hasAdjustWithholding?: boolean | null;
	/** Information whether global tax requires the override witholding date field. */
	hasOverrideWithholdingDate?: boolean | null;
	/** Information whether global tax requires the applicable birth year field. */
	hasApplicableBirthYear?: boolean | null;
	/** Information whether global tax requires the amount field. */
	hasAmount?: boolean | null;
	/** Information whether global tax requires the rate field. */
	hasRate?: boolean | null;
	/** Information whether global tax requires exemption amount field. */
	hasExemptionAmount?: boolean | null;
	/** Information whether global tax requires non resident alien field. */
	hasNonResidentAlien?: boolean | null;
	/** Information whether global tax requires the number of qualified dependents field. */
	hasNumberOfQualifiedDependents?: boolean | null;
	/** Information whether global tax requires the Number Of Other Dependents field. */
	hasNumberOfOtherDependents?: boolean | null;
	/** Information whether global tax requires the Number Of Exemptions field. */
	hasNumberOfExemptions?: boolean | null;
	/** Information whether global tax requires the Spouse Working field. */
	hasSpouseWorking?: boolean | null;
	/** Information whether global tax requires the HasTwoIncomes field. */
	hasTwoIncomes?: boolean | null;
	/** Information whether global tax requires the AdditionalIncome field. Amount of employee's additional income as specified on employee's IRS Form W-4. */
	hasAdditionalIncome?: boolean | null;
	/** Information whether global tax requires the Additional Deduction field. */
	hasAdditionalDeduction?: boolean | null;
	/** Information whether global tax requires the Accuracy Confirmation field. */
	hasAccuracyConfirmation?: boolean | null;
	/** Information whether global tax requires the Qualified Dependent Credit field. */
	hasQualifiedDependentCredit?: boolean | null;
	/** Information whether global tax requires the Other Dependent Credit field. */
	hasOtherDependentCredit?: boolean | null;
	/** Information whether global tax requires Total Credits field. */
	hasTotalCredits?: boolean | null;
	/** Information whether global tax requires Qualified Dependent Credit field. */
	qualifiedDependentCredit?: number | null;
	/** Information whether global tax requires Other Dependent Credit field. */
	otherDependentCredit?: number | null;
	/** Enumeration of valid filing status values for this tax code. */
	filingStatuses?: Array<PaycorV1FilingStatus> | null;
	/** Information whether global tax requires the Income Tax field. */
	hasIncomeTax?: string | null;
};

export type PaycorV1HourErrorLog = PaycorV1TimeErrorLog & {
	/** Hour details EmployeeID and start date time of hour and total that failed while importing */
	hourDetail?: string | null;
};

export type PaycorV1I9OnboardingDelegateUsers = {
	/** Id of the I9 Onboarding Delegate User. */
	i9DelegateUserId?: string | null;
	/** Full name of I9 Onboarding Delegate User */
	fullName?: string | null;
};

/** Enumeration of valid IncludeInPay values indicating which pay run to include an Earning or Deduction. */
export type PaycorV1IncludeInPay = string;

/** Details about the Job. */
export type PaycorV1Job = {
	/** Unique identifier of the Job in Paycor's system. */
	id?: string | null;
	/** The ATS client ID. */
	atsAccountId?: string | null;
	/** The job's human readable job number. */
	number?: string | null;
	/** The job's name. */
	title?: string | null;
	/** The job's description in HTML format. */
	description?: string | null;
	/** Status of the job. Default is ACTIVE. */
	status?: PaycorV1JobStatus | null;
	/** The number of openings for the job. */
	openings?: number | null;
	/** The job's priority */
	priority?: PaycorV1JobPriority | null;
	/** If the job is confidential. */
	confidential?: boolean | null;
	/** If the job is an internal only job. */
	internal?: boolean | null;
	/** The targeted time to fill the job. */
	timeToFill?: number | null;
	/** The job's remote status. */
	remoteStatus?: PaycorV1JobRemoteStatus | null;
	/** The EEO (Equal Employment Opportunity) category specification for the job. Can be one of these values: Executive/Senior-Level Officials and Managers, First/Mid-Level Officials and Managers, Professionals, Technicians, Sales Workers, Administrative Support Workers, Craft Workers, Operatives,… */
	eeoCategory?: string | null;
	/** The job's Pay Range. */
	payRange?: PaycorV1JobPayRange | null;
	/** The job's location. */
	atsLocation?: PaycorV1JobLocation | null;
	/** The job's department. */
	atsDepartment?: PaycorV1JobDepartment | null;
	/** The hiring managers assigned to the job. */
	hiringManagers?: Array<PaycorV1JobUser> | null;
	/** The recruiters assigned to the job. */
	recruiters?: Array<PaycorV1JobUser> | null;
	/** The team members assigned to the job. */
	teamMembers?: Array<PaycorV1JobUser> | null;
	/** The executives assigned to the job. */
	executives?: Array<PaycorV1JobUser> | null;
	/** The date when the job was activated. */
	activatedDate?: string | null;
	/** The date when the job was created. */
	createdDate?: string | null;
	/** The date when the job was last modified. */
	modifiedDate?: string | null;
	/** Is the job posted to the company careers page. */
	postedToCareers?: boolean | null;
	/** Is the job posted to the free Indeed feed. */
	postedToIndeed?: boolean | null;
	/** Is the job posted to Smart Sourcing. */
	postedToSmartSourcing?: boolean | null;
	/** Is the job posted to the free LinkedIn. */
	postedToLinkedIn?: boolean | null;
	/** Is the job posted to the free ZipRecruiter feed. */
	postedToZipRecruiter?: boolean | null;
	/** Is the job posted to Gravity. */
	postedToGravity?: boolean | null;
};

/** GeneralLedger represents an object that holds information about general ledger job costing. */
export type PaycorV1JobCosting = {
	/** Description of department Synonymous with OrganizationDescription */
	departmentDescription?: string | null;
	/** Unique identifier of department Synonymous with OrganizationId */
	departmentId?: string | null;
	/** Pay number */
	payNumber?: number | null;
	/** The Account Description */
	accountDescription?: string | null;
	/** The Account Number */
	accountNumber?: string | null;
	/** Credited amount */
	debitAmount?: number | null;
	/** Credited amount */
	creditAmount?: number | null;
	/** Check Date Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	checkDate?: string | null;
	/** Process Date Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	processDate?: string | null;
	/** Labor category ID 1 */
	laborCategory1Id?: string | null;
	/** Labor category ID 2 */
	laborCategory2Id?: string | null;
	/** Labor category ID 3 */
	laborCategory3Id?: string | null;
	/** Labor category ID 4 */
	laborCategory4Id?: string | null;
	/** Labor category ID 5 */
	laborCategory5Id?: string | null;
	/** Labor category ID 6 */
	laborCategory6Id?: string | null;
	/** Description of labor category 1 */
	laborCategory1Description?: string | null;
	/** Description of labor category 2 */
	laborCategory2Description?: string | null;
	/** Description of labor category 3 */
	laborCategory3Description?: string | null;
	/** Description of labor category 4 */
	laborCategory4Description?: string | null;
	/** Description of labor category 5 */
	laborCategory5Description?: string | null;
	/** Description of labor category 6 */
	laborCategory6Description?: string | null;
	/** Labor Code 1 ID */
	laborCode1Id?: string | null;
	/** Labor Code 2 ID */
	laborCode2Id?: string | null;
	/** Labor Code 3 ID */
	laborCode3Id?: string | null;
	/** Labor Code 4 ID */
	laborCode4Id?: string | null;
	/** Labor Code 5 ID */
	laborCode5Id?: string | null;
	/** Labor Code 6 ID */
	laborCode6Id?: string | null;
	/** Description of labor category 1 */
	laborCode1Description?: string | null;
	/** Description of labor category 2 */
	laborCode2Description?: string | null;
	/** Description of labor category 3 */
	laborCode3Description?: string | null;
	/** Description of labor category 4 */
	laborCode4Description?: string | null;
	/** Description of labor category 5 */
	laborCode5Description?: string | null;
	/** Description of labor category 6 */
	laborCode6Description?: string | null;
};

/** GeneralLedger represents an object that holds information about general ledger job costing with employee details. */
export type PaycorV1JobCostingEmployeeData = {
	/** Unique identifier of employee Only set for employee level general ledger data */
	employeeId?: string | null;
	/** EMployee's first name */
	firstName?: string | null;
	lastName?: string | null;
	/** Employee's middle name */
	middleName?: string | null;
	/** Description of department Synonymous with OrganizationDescription */
	departmentDescription?: string | null;
	/** Unique identifier of department Synonymous with OrganizationId */
	departmentId?: string | null;
	/** Pay number */
	payNumber?: number | null;
	/** The Account Description */
	accountDescription?: string | null;
	/** The Account Number */
	accountNumber?: string | null;
	/** Credited amount */
	debitAmount?: number | null;
	/** Credited amount */
	creditAmount?: number | null;
	/** Check Date Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	checkDate?: string | null;
	/** Process Date Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	processDate?: string | null;
	/** Labor category ID 1 */
	laborCategory1Id?: string | null;
	/** Labor category ID 2 */
	laborCategory2Id?: string | null;
	/** Labor category ID 3 */
	laborCategory3Id?: string | null;
	/** Labor category ID 4 */
	laborCategory4Id?: string | null;
	/** Labor category ID 5 */
	laborCategory5Id?: string | null;
	/** Labor category ID 6 */
	laborCategory6Id?: string | null;
	/** Labor Code 1 ID */
	laborCode1Id?: string | null;
	/** Labor Code 2 ID */
	laborCode2Id?: string | null;
	/** Labor Code 3 ID */
	laborCode3Id?: string | null;
	/** Labor Code 4 ID */
	laborCode4Id?: string | null;
	/** Labor Code 5 ID */
	laborCode5Id?: string | null;
	/** Labor Code 6 ID */
	laborCode6Id?: string | null;
};

export type PaycorV1JobDepartment = {
	/** Id of Job Department. */
	id?: string | null;
	/** Title of Job Department. */
	title?: string | null;
};

export type PaycorV1JobLocation = {
	/** Id of Job Location. */
	id?: string | null;
	/** Address Line One of Job Location. */
	address1?: string | null;
	/** Address Line Two of Job Location. */
	address2?: string | null;
	/** City of Job Location. */
	city?: string | null;
	/** State of Job Location. */
	state?: string | null;
	/** Postal Code of Job Location. */
	postalCode?: string | null;
	/** Country of Job Location. */
	country?: string | null;
};

export type PaycorV1JobPayRange = {
	currency?: string | null;
	minimum?: number | null;
	maximum?: number | null;
	payPeriod?: string | null;
};

export type PaycorV1JobPriority = string;

export type PaycorV1JobRemoteStatus = string;

export type PaycorV1JobStatus = string;

export type PaycorV1JobUser = {
	/** Id of the User. */
	id?: number | null;
	/** Email Id of the User. */
	email?: string | null;
	/** First Name of the User. */
	firstName?: string | null;
	/** Last Name of the User. */
	lastName?: string | null;
};

/** Labor Category (also called Job Category) */
export type PaycorV1LaborCategories = {
	/** Id of the Labor Category */
	laborCategoryId?: string | null;
	/** Unique identifyer of legal entity */
	legalEntityId?: number | null;
	/** Name of labor category */
	laborCategoryName?: string | null;
	/** Order of categories */
	categoryLevel?: number | null;
	/** Nummber of labor code items linked to labor category */
	categoryItemCount?: number | null;
};

export type PaycorV1LaborCategory = {
	/** Unique identifier of the labor category in Paycor's system. Generated by Paycor. */
	laborCategoryId?: string | null;
	/** Name of the Labor Category associated with the punch profile of the employee. */
	laborCategoryName?: string | null;
	/** List of Labor Codes of the employee including Labor Code Id and Name in Paycor's system. */
	laborCodes?: Array<PaycorV1LaborCode7> | null;
};

/** The LaborCode model is used to define rules for Employees including minimum and maximum hours, overtime and benefits. */
export type PaycorV1LaborCode2 = {
	/** Labor category level */
	laborCategoryLevel?: number | null;
	/** Name of labor category */
	laborCategoryName?: string | null;
	/** Item code of labor category */
	laborCategoryItemCode?: string | null;
	/** Item name of labor category */
	laborCategoryItemName?: string | null;
};

export type PaycorV1LaborCode3 = {
	/** Unique identifier of the Job Costing Labor Category of the Labor Code. */
	laborCategoryId?: string | null;
	/** Unique identifier for the Labor Code under the Labor Category. */
	laborCodeId?: string | null;
};

export type PaycorV1LaborCode5 = {
	/** Id of the Labor Code */
	laborCodeId?: string | null;
	/** Id of the Labor Category */
	laborCategoryId?: string | null;
	/** Unique identifyer of legal entity */
	legalEntityId?: number | null;
	/** Unique name of labor code in the labor category */
	laborCodeName?: string | null;
	/** Description of labor code */
	description?: string | null;
	/** textual code of labor code */
	code?: string | null;
	/** Effective start date of labor code */
	effectiveStartDate?: string | null;
	/** Effective end date of labor code */
	effectiveEndDate?: string | null;
};

export type PaycorV1LaborCode7 = {
	/** Unique identifier of the labor code in Paycor's system. Generated by Paycor. */
	laborCodeId?: string | null;
	/** Name of the Labor Code associated with the punch profile of the employee. */
	laborCodeName?: string | null;
};

export type PaycorV1LaborCodeV3 = {
	/** Unique identifier of the Job Costing Labor Category of the Labor Code. */
	laborCategoryId?: string | null;
	/** Unique identifier for the Labor Code under the Labor Category. */
	laborCodeId?: string | null;
};

/** Labor Profile model represents Legal Entity level labor profile information. */
export type PaycorV1LaborProfile = {
	/** Id of the Labor Profile */
	laborProfileId?: string | null;
	/** Unique identifyer of legal entity */
	legalEntityId?: number | null;
	/** Labor profile name */
	laborProfileName?: string | null;
	/** Signifies if labor profile is active or inactive */
	status?: string | null;
	/** Number of employees assigned to Labor Profile */
	employeeCount?: number | null;
	/** Labor profile type */
	type?: string | null;
};

export type PaycorV1LaborProfile2 = {
	/** Unique identifier of the labor category in Paycor's system. Generated by Paycor. */
	laborProfileId?: string | null;
	/** Name of the Labor Profile associated with the punch profile of the employee. */
	laborProfileName?: string | null;
	/** List of Labor Categories of the employee including Labor Categor Id and Name and list of labor codes in Paycor's system. */
	laborCategories?: Array<PaycorV1LaborCategory> | null;
};

/** The Legal Entity (Client) model represents organization Legal Entity information. Provides links to the Legal Entity's associated Tenant, Employee, Person, Earning, Deduction, Taxes and Custom Field information. */
export type PaycorV1LegalEntity = {
	/** Unique identifier of the legal entity in Paycor's system. This is also known as the Client Id. */
	id?: number | null;
	/** Name of the legal entity. */
	name?: string | null;
	/** Tax Filing Name of the legal entity (special characters removed). */
	taxFilingName?: string | null;
	/** US Federal tax Identification Number/Employer Identification Number. */
	federalId?: string | null;
	/** Enumeration of valid types of corporation values specifying how the legal entity is registered with the US government. */
	type?: PaycorV1CorporationType | null;
	/** Flag that shows is the client active in Paycor system. Once a client is marked Lost, it will never reset to IsLost=false. A new LegalEntityId would be created instead */
	isLost?: boolean | null;
	/** List of type BusinessName containing the legal entity's name, addresses and types. */
	businessNames?: Array<PaycorV1BusinessName> | null;
	/** List of data of type Address containing all of the legal entity's business addresses with IRS rules applied. */
	taxFilingBusinessNames?: Array<PaycorV1BusinessName> | null;
	/** URL to access the Tenant resource for information about the legal entity's tenant. */
	tenant?: PaycorV1ResourceReference | null;
	/** URL to access the Employee resource for information about the legal entity's employees. */
	employees?: PaycorV1ResourceReference | null;
	/** URL to access the Person resource for person information for the employee. */
	persons?: PaycorV1ResourceReference | null;
	/** URL to access the Earning resource for information about the legal entity's earnings. */
	earnings?: PaycorV1ResourceReference | null;
	/** URL to access the Deduction resource for information about the legal entity's deductions. */
	deductions?: PaycorV1ResourceReference | null;
	/** URL to access the Taxes resource for information about the legal entity's taxes. */
	taxes?: PaycorV1ResourceReference | null;
	/** URL to access the Settings resource for information about the legal entity's settings. */
	settings?: PaycorV1ResourceReference | null;
};

/** The Legal Entity Address model represents Legal Entity Address information. */
export type PaycorV1LegalEntityAddress = {
	/** First line of street address information. */
	streetLine1?: string | null;
	/** Additional line of street address information. */
	streetLine2?: string | null;
	/** Suite information in the address. */
	suite?: string | null;
	/** City in the address. */
	city?: string | null;
	/** State in the address. */
	state?: string | null;
	/** Country in the address. */
	country?: string | null;
	/** County in the address. */
	county?: string | null;
	/** Zip code in the address. */
	zipCode?: string | null;
	/** Enumeration of valid legal entity address type values. */
	type?: PaycorV1LegalEntityAddressType | null;
};

/** Enumeration of valid Legal Entity Address Type values. */
export type PaycorV1LegalEntityAddressType = string;

/** Basic information about a Legal Entity Location. */
export type PaycorV1LegalEntityBasicLocationInfo = {
	/** ID of the Legal Entity. This is generated by Paycor. */
	legalEntityId?: number | null;
	/** City of the Legal Entity. */
	city?: string | null;
	/** Country of the Legal Entity. */
	country?: string | null;
	/** State of the Legal Entity. */
	state?: string | null;
	/** Flag that shows is the client active in Paycor system. Once a client is marked Lost, it will never reset to IsLost=false. A new LegalEntityId would be created instead. */
	isLost?: boolean | null;
};

/** Represents custom field values for a legal entity. */
export type PaycorV1LegalEntityCustomFieldValues = {
	/** Unique identifier of the person in Paycor's system. */
	personId?: string | null;
	/** Unique identifier for the person assignment. */
	personAssignmentId?: string | null;
	/** Unique identifier of the legal entity. */
	legalEntityId?: number | null;
	/** Unique identifier of the employee in Paycor's system. */
	employeeId?: string | null;
	/** List of custom field names and their values. */
	fieldValues?: Record<string, string> | null;
};

/** The Legal Entity Deduction model represents Legal Entity level Deduction information. Provides link to the associated Legal Entity information. */
export type PaycorV1LegalEntityDeduction = {
	/** Unique identifier of the legal entity deduction in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Unique deduction code set at legal entity or tenant level. */
	code?: string | null;
	/** Global deduction code. */
	globalDeductionCode?: string | null;
	/** Description of the deduction code. */
	description?: string | null;
	/** Enumeration of valid types of legal entity deduction values. */
	type?: PaycorV1DeductionType | null;
	/** List of linked deduction codes. */
	linkedDeductionCodes?: Array<string> | null;
	/** Fixed, recurring deduction dollar amount. */
	amount?: number | null;
	/** Percentage-based amount that may vary by deduction type. */
	rate?: number | null;
	/** Enumeration of valid legal entity deduction frequency values. */
	frequency?: PaycorV1PayFrequency | null;
	/** Whether legal entity deduction shows up on a W-2 tax form. */
	isOnW2?: boolean | null;
	/** Whether legal entity deduction should appear on paychecks. */
	onHold?: boolean | null;
	/** Date the legal entity deduction take effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate?: string | null;
	/** URL to access the Legal Entity resource for information about the legal entity. */
	legalEntity?: PaycorV1ResourceReference | null;
};

/** The Legal Entity Earning model represents Legal Entity level Earning information. */
export type PaycorV1LegalEntityEarning = {
	/** Unique identifier of the legal entity's earning in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Descriptive legal entity earning identifier set at the legal entity or tenant level. */
	code?: string | null;
	/** Global descriptive legal entity earning identifier. */
	globalEarningCode?: string | null;
	/** Description of the legal entity's earning code. */
	description?: string | null;
	/** Total hours worked for legal entity's earning. */
	hours?: number | null;
	/** Fixed, recurring dollar amount. */
	amount?: number | null;
	/** Percentage value set by the user. */
	rate?: number | null;
	/** Enumeration of valid legal entity earning frequency values. */
	frequency?: PaycorV1PayFrequency | null;
	/** Whether legal entity's earning shows up on a W-2 tax form. */
	isOnW2?: boolean | null;
	/** Whether legal entity's earning should appear on paychecks. */
	onHold?: boolean | null;
	/** Date the legal entity earning take effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate?: string | null;
	/** Value set by the user to multiply with the rate. */
	factor?: number | null;
	/** URL link to access the Legal Entity resource for additional information on the legal entity. */
	legalEntity?: PaycorV1ResourceReference | null;
};

/** The model represents Legal Entity locked status information. */
export type PaycorV1LegalEntityLockedDetails = {
	/** Client Id. */
	legalEntityId?: number | null;
	/** Indicates account is currently locked or not. */
	isLegalEntityLocked?: boolean | null;
	/** Timestamp indicating when the lock was applied or will be lifted. */
	lockUnlockDate?: string | null;
};

/** Each instance of this object represents an Employee being paid on a specific date. Provides link to the associated Legal Entity information. */
export type PaycorV1LegalEntityPayData = {
	/** Unique identifier of this employee who was paid. */
	employeeId?: string | null;
	/** The paycheck date for this employee. Also referred to as Pay Date. */
	checkDate?: string | null;
	/** The internal pay processing date for this employee. */
	processDate?: string | null;
	/** URL to access the Legal Entity resource for information about the legal entity. */
	legalEntity?: PaycorV1ResourceReference | null;
	/** URL to access the Employee Paystub information for these paychecks. */
	employeePaystub?: PaycorV1ResourceReference | null;
};

/** The Legal Entity Pay Rate model represents the current pay rate for an active employee within a Legal Entity. Provides a link to the associated Employee. */
export type PaycorV1LegalEntityPayRate = {
	/** Unique identifier of the employee pay rate in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Date when the pay rate takes effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate?: string | null;
	/** Date when the pay rate is no longer in effect, or NULL if the rate is currently active. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveEndDate?: string | null;
	/** Orders how multiple pay rates are calculated. Must be consecutive and unique. */
	sequenceNumber?: number | null;
	/** Employee's rate of pay (in dollars). If Pay Type is Hourly, this is a per-hour dollar amount. If Pay Type is Salary, this is a per-pay dollar amount. Cannot have more than 6 decimal places and cannot be negative. */
	payRate?: number | null;
	/** Employee's annual amount of pay (in dollars). */
	annualPayRate?: number | null;
	/** Brief description of the pay rate. */
	description?: string | null;
	/** Employee's annual working hours. Defaults to 2080. */
	annualHours?: number | null;
	/** Whether the pay rate is Hourly (per-hour) or Salary (per-pay). */
	type?: PaycorV1PayType | null;
	/** Reason associated with this pay rate. */
	reason?: string | null;
	/** Notes associated with this pay rate. */
	notes?: string | null;
	/** URL to access the Employee resource for the employee this pay rate belongs to. */
	employee?: PaycorV1ResourceReference | null;
};

/** Represents the settings for a legal entity, including configuration options. */
export type PaycorV1LegalEntitySettings = {
	/** Indicates whether assignment work location is enabled for the legal entity. */
	isAssignmentWorkLocationEnabled?: boolean | null;
};

/** The Legal Entity (Client) tax model represents organization Legal Entity Tax information. */
export type PaycorV1LegalEntityTax = {
	/** Unique identifier of the legal entity tax in Paycor's system. */
	legalEntityTaxId?: string | null;
	/** Unique identifier of the legal entity in Paycor's system. */
	legalEntityId?: number | null;
	/** Tax code values set at the client level. */
	taxCode?: string | null;
	/** Description of tax code. */
	description?: string | null;
	/** Enumeration of valid Types of Tax values */
	type?: PaycorV1TaxType | null;
	/** Tax authority code */
	taxAuthCode?: string | null;
	/** Frequency that the deposit will run */
	depositFrequency?: PaycorV1DepositFrequencyType | null;
	/** Specifies the effective start date of the tax */
	effectiveStartDate?: string | null;
	/** Specifies the sequence number of the tax */
	sequenceNumber?: number | null;
	/** Tax rate */
	rate?: number | null;
	/** Enumeration of valid multi-state tax reciprocity values. */
	reciprocityType?: PaycorV1ReciprocityType | null;
	/** Specifies whether dependent insurance is offered. */
	offerDependentInsurance?: boolean | null;
	/** Wage plan */
	wagePlan?: string | null;
	/** Specifies Item hold status on the tax Specifies tax status */
	itemHold?: string | null;
	/** URL to access the Legal Entity resource for information about the legal entity. */
	legalEntity?: PaycorV1ResourceReference | null;
};

export type PaycorV1LegalEntityTenant = {
	/** Unique identifier of the legal entity in Paycor's system. This is also known as the Client Id. */
	legalEntityId?: number | null;
	/** Id of the Tenant. */
	tenantId?: number | null;
};

/** The Legal Entity Work Location Address model represents Legal Entity Work Location Address information. */
export type PaycorV1LegalEntityWorkLocationAddress = {
	/** First line of street address information. */
	streetLine1?: string | null;
	/** Additional line of street address information. */
	streetLine2?: string | null;
	/** Suite information in the address. */
	suite?: string | null;
	/** City in the address. */
	city?: string | null;
	/** State in the address. */
	state?: string | null;
	/** Country in the address. */
	country?: string | null;
	/** County in the address. */
	county?: string | null;
	/** Zip code in the address. */
	zipCode?: string | null;
	/** Enumeration of valid legal entity address type values. */
	type?: PaycorV1WorkLocationAddressType2 | null;
};

/** Enumeration of valid Limit Frequency values. */
export type PaycorV1LimitFrequency = string;

/** Enumeration of valid Marital Status values. */
export type PaycorV1MaritalStatus = string;

export type PaycorV1MealBreakInfoModel = {
	mealBreakPolicyId?: string | null;
	breakConfigurationType?: number | null;
	isMealPaid?: boolean | null;
	isBreakPaid?: boolean | null;
	mealsAggregateCount?: number | null;
	mealsAggregateDurationMinutes?: number | null;
	breaksAggregateCount?: number | null;
	breaksAggregateDurationMinutes?: number | null;
	mealsWindows?: Array<PaycorV1MealBreakWindowModel> | null;
	breaksWindows?: Array<PaycorV1MealBreakWindowModel> | null;
};

export type PaycorV1MealBreakWindowModel = {
	startMinutes?: number | null;
	endMinutes?: number | null;
	durationMinutes?: number | null;
};

/** The Military Data model represents a Person's military information. */
export type PaycorV1MilitaryData = {
	/** Enumeration of valid veteran status values. */
	veteran?: PaycorV1VeteranStatus | null;
	/** Discharge date of the person from the military per US protected veteran definition. Available only if person's veteran status is 'true'. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	dischargeDate?: string | null;
	/** Whether person qualifies as a medal recipient per US protected veteran definitions. Available only if person's veteran status is 'true'. */
	isArmedForcesServiceMedalVeteran?: boolean | null;
	/** Whether person qualifies as a disabled veteran per US protected veteran definitions. Available only if person's veteran status is 'true'. */
	isDisabledVeteran?: boolean | null;
	/** Whether person qualifies as an other protected veteran per US protected veteran definitions. Available only if person's veteran status is 'true'. */
	isOtherProtectedVeteran?: boolean | null;
	/** Whether person qualifies as a recently separated veteran per US protected veteran definitions. Available only if person's veteran status is 'true'. */
	isRecentlySeparatedVeteran?: boolean | null;
	/** Whether person qualifies as a Vietnam era veteran per US protected veteran definitions. Available only if person's veteran status is 'true'. */
	isVietnamEra?: boolean | null;
	/** A special disabled veteran is an individual who is legally approved for financial compensation in accordance with laws provided by the Veterans Administration for disabilities that are rated at least 30 percent. . */
	isSpecialDisabled?: boolean | null;
};

export type PaycorV1MissedPunchRequest = {
	/** Unique Identifier of the Employee in Paycor's system. Generated by Paycor. */
	employeeId?: string | null;
	/** Unique identifier of the Punch in Paycor's system. Generated by Paycor. */
	punchId?: string | null;
	/** Unique Reference Identifier of the Punch. If this property is not null and you are attempting to update or delete a punch, it is required to provide the PunchRefId of the punch that is received from Get Employee Punches by EmployeeID. */
	punchRefId?: string | null;
	/** Punch DateTime of the Employee. This is local time of the associated employee. Format: YYYY-MM-DDTHH:MM:SS */
	punchDateTime?: string | null;
	/** Enumeration of valid Punch Status Type values. */
	punchStatusType?: PaycorV1PunchStatusType | null;
	/** IsTransfer property serves as an indicator in identifying a transfer punch. When set to 'true' this property designates a punch as a transfer punch. */
	isTransfer?: boolean | null;
	/** Unique identifier of the activity type associated with the punch. Default guid value 00000000-0000-0000-0000-000000000000 is considered as Scheduled Activity if defined or default to Work Activity if not defined. */
	activityTypeId?: string | null;
	/** The Department ID that Employee belongs to. */
	departmentId?: string | null;
	/** Comments to describe the Punch. ​Note when provided must be between 1 and 300 characters. */
	note?: string | null;
	/** Labor Associations for the Employee Punch. */
	laborCodes?: Array<PaycorV1LaborCode3> | null;
	/** Unique identifier of the work location in Paycor's system. Generated by Paycor. */
	workLocationId?: string | null;
};

export type PaycorV1OnboardingNotificationUser = {
	/** The User Id of the person to be notified after a new hire is imported successfully. Must be a valid, active Paycor User Id. User must have a Hiring Role, Limited Hiring Role, or relevant hiring privileges. User must have a valid email and/or phone number if notifications are sent via email or… */
	onboardingNotificationUserId?: string | null;
	/** Full Name of the user to whom onboarding notification is sent. */
	fullName?: string | null;
};

/** Public-facing representation of a single Salesforce OpportunityLineItem record returned by the Deals endpoint. */
export type PaycorV1OpportunityLineItem = {
	/** OpportunityLineItem Salesforce ID (required) */
	id?: string | null;
	/** Account name */
	accountName?: string | null;
	/** Paycor Client ID on the account */
	clientId?: string | null;
	/** Federal Employer ID Number on the account */
	fein?: string | null;
	/** Number of employees on the account */
	numberOfEmployees?: number | null;
	/** Employees in relationship on the account */
	employeesInRelationship?: number | null;
	/** Billing contact name on the account */
	billingContactName?: string | null;
	/** Billing contact email on the account */
	billingContactEmail?: string | null;
	/** Billing contact phone on the account */
	billingContactPhone?: string | null;
	/** Billing contact title on the account */
	billingContactTitle?: string | null;
	/** Account billing street */
	billingStreet?: string | null;
	/** Account billing city */
	billingCity?: string | null;
	/** Account billing state */
	billingState?: string | null;
	/** Account billing postal code */
	billingPostalCode?: string | null;
	/** Majority owner name on the account */
	majorityOwnerName?: string | null;
	/** Majority owner email on the account */
	majorityOwnerEmail?: string | null;
	/** Opportunity name */
	opportunityName?: string | null;
	/** Opportunity type */
	opportunityType?: string | null;
	/** Opportunity amount */
	opportunityAmount?: number | null;
	/** Date the opportunity was closed/won */
	closedWonDate?: string | null;
	/** Expected go-live date */
	expectedGoLiveDate?: string | null;
	/** Scheduled first processing date on the account */
	scheduledFirstProcessingDate?: string | null;
	/** Opportunity owner name */
	ownerName?: string | null;
	/** Opportunity owner email */
	ownerEmail?: string | null;
	/** Opportunity owner seller position */
	sellerPosition?: string | null;
	/** Product name */
	productName?: string | null;
	/** Product code (required, typically 'ODPAY') */
	productCode?: string | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfATSAccount = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1ATSAccount> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfActivityType = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1ActivityType> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfAtsCandidate = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1AtsCandidate> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfEmployeeBenefit = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1EmployeeBenefit> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfEmployeeCertification = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1EmployeeCertification> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfEmployeeCustomField = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1EmployeeCustomField> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfEmployeeCustomFieldBase = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1EmployeeCustomFieldBase> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfEmployeeData = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1EmployeeData> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfEmployeeDeduction = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1EmployeeDeduction> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfEmployeeDirectDeposit = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1EmployeeDirectDeposit> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfEmployeeEarning = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1EmployeeEarning> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfEmployeePayRate = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1EmployeePayRate> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfEmployeePayStubHistory = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1EmployeePayStubHistory> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfEmployeeTax = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1EmployeeTax> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfEmployeeTimeOffRequest = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1EmployeeTimeOffRequest> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfGeneralLedger = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1GeneralLedger> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfHourErrorLog = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1HourErrorLog> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfI9OnboardingDelegateUsers = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1I9OnboardingDelegateUsers> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfJob = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1Job> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfJobCosting = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1JobCosting> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfJobCostingEmployeeData = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1JobCostingEmployeeData> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfLaborCategories = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1LaborCategories> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfLaborCode = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1LaborCode5> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfLaborProfile = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1LaborProfile> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfLegalEntityCustomFieldValues = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1LegalEntityCustomFieldValues> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfLegalEntityDeduction = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1LegalEntityDeduction> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfLegalEntityEarning = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1LegalEntityEarning> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfLegalEntityPayData = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1LegalEntityPayData> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfLegalEntityPayRate = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1LegalEntityPayRate> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfLegalEntityTax = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1LegalEntityTax> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfMissedPunchRequest = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1MissedPunchRequest> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfOnboardingNotificationUser = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1OnboardingNotificationUser> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfPayGroup = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1PayGroup> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfPayItem = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1PayItem> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfPayItemErrorLog = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1PayItemErrorLog> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfPayPeriod = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1PayPeriod> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfPayPeriod2 = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1PayPeriod2> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfPayStub = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1PayStub> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfPayStub2 = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1PayStub2> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfPayStubFile = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1PayStubFile> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfPerson = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1Person> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfPersonList = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1PersonList> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfPersonStatusHistory = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1PersonStatusHistory> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfProfileSummary = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1ProfileSummary> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfPunchErrorLog = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1PunchErrorLog> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfReasonCode = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1ReasonCode> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfRetirementData = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1RetirementData> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfScheduleCalculatedForecasting = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1ScheduleCalculatedForecasting> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfScheduleForecasting = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1ScheduleForecasting> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfScheduleGroup = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1ScheduleGroup> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfSchedulingJob = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1SchedulingJob> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfSchedulingShift = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1SchedulingShift> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfTenantCertification = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1TenantCertification> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfTenantCertificationOrganization = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1TenantCertificationOrganization> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfTenantJobTitle = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1TenantJobTitle> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfTenantWorkLocation = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1TenantWorkLocation> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfTimeCardApprovalErrorLog = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1TimeCardApprovalErrorLog> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfTimeCardv2 = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1TimeCardv2> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfTimeOffPlan = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1TimeOffPlan> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfTimeOffType = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1TimeOffType> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfUnassignedTimeCardPunch = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1UnassignedTimeCardPunch> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfUnpaidEmployeePayRate = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1UnpaidEmployeePayRate> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfWorkLocationJobCosting = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1WorkLocationJobCosting> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfWorkLocationJobCostingEmployeeData = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1WorkLocationJobCostingEmployeeData> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV1PagedResultOfWorkSite = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV1WorkSite> | null;
};

export type PaycorV1PayCheckData = {
	/** Unique identifier of this employee */
	employeeId?: string | null;
	/** The paycheck Id for this employe */
	payCheckId?: number | null;
	/** The pay date for this employee */
	payDate?: string | null;
	/** Net pay amount for the employee */
	netPayAmount?: number | null;
	/** Period end date for the pay check */
	periodEndDate?: string | null;
	/** Unique identifier of the pay group in Paycor's system. Generated by Paycor. */
	payGroupId?: string | null;
	/** Pay check Type */
	type?: string | null;
	/** Is Net pay amount Direct deposit */
	isNetDirectDeposit?: boolean | null;
};

/** Enumeration of valid Pay Frequency values. */
export type PaycorV1PayFrequency = string;

export type PaycorV1PayGroup = {
	/** Unique identifier of the legal entity in Paycor's system. This is also known as the Client Id. */
	legalEntityId?: number | null;
	/** Unique identifier of the parent payroll in Paycor's system. Generated by Paycor. */
	payrollId?: string | null;
	/** Description of the parent payroll for the pay group */
	payrollDescription?: string | null;
	/** Code of the parent payroll for the pay group */
	payrollCode?: string | null;
	/** Unique identifier of the pay group in Paycor's system. Generated by Paycor. */
	payGroupId?: string | null;
	/** Name of the pay group */
	payGroupName?: string | null;
	/** Frequency that the pay group will run */
	payGroupFrequency?: string | null;
};

/** PayItem Model to represents Employee Pay item details */
export type PaycorV1PayItem = {
	/** Unique identifier of the PayItem in Paycor's system. Generated by Paycor. */
	payItemId?: string | null;
	/** Unique Reference Identifier of the payitem. If this property is not null and you are attempting to update or delete a payitem, it is required to provide the RefId of the payitem that is received from View Employee Pay Items by Legal Entity ID. */
	payItemRefId?: string | null;
	/** Unique identifier of the employee in Paycor's system. Generated by Paycor. */
	employeeId?: string | null;
	/** Earning code ID of PayItem, assigned via LegalEntityEarning. */
	legalEntityEarningId?: string | null;
	/** PayItem's amount. */
	amount?: number | null;
	/** The Department ID that Employee belongs to. */
	departmentId?: string | null;
	/** Comments to describe the Pay Item. ​Note when provided must be between 1 and 300 characters. */
	note?: string | null;
	/** List of type labor association, containing the Laborcode details that is linked to the pay item. */
	laborCodes?: Array<PaycorV1LaborCode3> | null;
	/** Date of the PayItem. Format: YYYY-MM-DD */
	date?: string | null;
	/** Unique identifier of the work location in Paycor's system. Generated by Paycor. */
	workLocationId?: string | null;
};

export type PaycorV1PayItemErrorLog = PaycorV1TimeErrorLog & {
	/** PayItem details LegalEntityId, EmployeeID and amount of Pay item that failed while importing */
	payItemDetail?: string | null;
};

export type PaycorV1PayPeriod = {
	/** Start date of the pay period */
	periodStartDate?: string | null;
	/** End date of the pay period */
	periodEndDate?: string | null;
	/** The paycheck date for this employee. Also referred to as Pay Date. */
	checkDate?: string | null;
	/** The pay process date for this employee. */
	processDate?: string | null;
	/** Planner id */
	plannerId?: string | null;
	/** B - Posted Sent to Billing, D - Payroll Distributed, E - Expected To Run, H - Payroll On Hold, I - Payroll In Process, P - Payroll Posted, R - Ready to Post, S - Payroll Skipped, W - Waiting for Wired Funds */
	payrollStatus?: PaycorV1PayrollStatus | null;
};

export type PaycorV1PayPeriod2 = {
	/** Planner id */
	plannerId?: string | null;
	/** The paycheck date. */
	checkDate?: string | null;
	/** The pay process date. */
	processDate?: string | null;
	/** Start date of the pay period */
	periodStartDate?: string | null;
	/** End date of the pay period */
	periodEndDate?: string | null;
	/** id of the pay group */
	payGroup?: string | null;
	/** Payrun type. Possible values "A" = Additional Payruns, "R" = Regular Payrun, and "J" = Adjustment Payrun. */
	runType?: string | null;
};

export type PaycorV1PayStub = {
	/** Unique identifier of this employee */
	employeeId?: string | null;
	/** Unique identifier of the legal entity in Paycor's system */
	clientId?: number | null;
	/** Check number. */
	checkNumber?: number | null;
	/** Unique identifier of the Planner Id for this Paystub. */
	plannerId?: string | null;
	/** The type of check: Regular, Manual, Void, ThirdPartySickPay, NetDirectDepositOverride */
	checkType?: PaycorV1CheckType | null;
	/** Start date of the pay period Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	periodStartDate?: string | null;
	/** End date of the pay period Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	periodEndDate?: string | null;
	/** Employee's grosspay */
	grossAmount?: number | null;
	/** Employee's netpay */
	netAmount?: number | null;
	/** Earning object which contains total amount of earnings and collection of earning items included on paycheck */
	earnings?: PaycorV1PayStubEarning | null;
	/** Tax object which contains total amount of taxes and collection of tax items included on paycheck */
	taxes?: PaycorV1PayStubTax | null;
	/** Deductions object which contains total amount of deductions and collection of deductions items included on paycheck */
	deductions?: PaycorV1PayStubDeduction | null;
	/** URL to access the Employee resource for additional information. */
	employee?: PaycorV1ResourceReference | null;
	/** URL to access the Legal Entity resource. */
	legalEntity?: PaycorV1ResourceReference | null;
};

/** Pay Stub model represents collection of information included on Employee's pay stub */
export type PaycorV1PayStub2 = {
	/** Unique identifier of employee */
	employeeId?: string | null;
	/** Unique identifier of the legal entity in Paycor's system */
	clientId?: number | null;
	/** Check number. */
	checkNumber?: number | null;
	/** Unique identifier of the Planner Id for this Paystub. */
	plannerId?: string | null;
	/** The type of check: Regular, Manual, Void, ThirdPartySickPay, NetDirectDepositOverride */
	checkType?: PaycorV1CheckType | null;
	/** Start date of the pay period Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	periodStartDate?: string | null;
	/** End date of the pay period Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	periodEndDate?: string | null;
	/** Employee's grosspay */
	grossAmount?: number | null;
	/** Employee's netpay */
	netAmount?: number | null;
	/** Earning object which contains total amount of earnings and collection of earning items included on paycheck */
	earnings?: PaycorV1PayStubEarning2 | null;
	/** Tax object which contains total amount of taxes and collection of tax items included on paycheck */
	taxes?: PaycorV1PayStubTax2 | null;
	/** Deductions object which contains total amount of deductions and collection of deductions items included on paycheck */
	deductions?: PaycorV1PayStubDeduction2 | null;
	/** URL to access the Employee resource for additional information. */
	employee?: PaycorV1ResourceReference | null;
	/** URL to access the Legal Entity resource. */
	legalEntity?: PaycorV1ResourceReference | null;
};

export type PaycorV1PayStubDeduction = {
	/** Sum of all deduction amounts in Deductions collection */
	totalDeductionsAmount?: number | null;
	/** List of Deductions included on the paycheck */
	deductions?: Array<PaycorV1PayStubDeductionItem> | null;
};

export type PaycorV1PayStubDeduction2 = {
	/** Sum of all deduction amounts in Deductions collection */
	totalDeductionsAmount?: number | null;
	/** Sum of all deduction amounts in Deductions collection for employers */
	totalEmployerDeductionsAmount?: number | null;
	/** Sum of all deduction amounts in Deductions collection for employees */
	totalEmployeeDeductionsAmount?: number | null;
	/** List of Deductions included */
	deductions?: Array<PaycorV1PayStubDeductionItem2> | null;
};

export type PaycorV1PayStubDeductionItem = {
	/** Deduction code printed on paycheck, assigned via LegalEntityDeduction */
	deductionCode?: string | null;
	/** Global deduction code */
	globalDeductionCode?: string | null;
	/** Deduction description assigned by Legal Entity, assigned via LegalEntityDeduction */
	deductionDescription?: string | null;
	/** Amount deducted from check */
	deductionAmount?: number | null;
};

export type PaycorV1PayStubDeductionItem2 = {
	/** Deduction code printed on paycheck, assigned via LegalEntityDeduction */
	deductionCode?: string | null;
	/** Global deduction code */
	globalDeductionCode?: string | null;
	/** Deduction description assigned by Legal Entity, assigned via LegalEntityDeduction */
	deductionDescription?: string | null;
	/** Amount deducted from check */
	deductionAmount?: number | null;
	/** Indicates if deduction is employee deduction */
	employeeDeduction?: boolean | null;
	/** Indicates if deduction is employer deduction */
	employerDeduction?: boolean | null;
};

export type PaycorV1PayStubEarning = {
	/** Sum of all earning amounts in Earnings collection */
	totalEarningsAmount?: number | null;
	/** Sum of all earning hours in Earnings collection */
	totalEarningsHours?: number | null;
	/** List of Earnings included on the paycheck */
	earnings?: Array<PaycorV1PayStubEarningItem> | null;
};

export type PaycorV1PayStubEarning2 = {
	/** Sum of all earning amounts in Earnings collection */
	totalEarningsAmount?: number | null;
	/** Sum of all earning hours in Earnings collection */
	totalEarningsHours?: number | null;
	/** List of Earnings included */
	earnings?: Array<PaycorV1PayStubEarningItem2> | null;
};

export type PaycorV1PayStubEarningItem = {
	/** Earning code printed on paycheck, assigned via LegalEntityEarning */
	earningCode?: string | null;
	/** Earning description assigned by Legal Entity, assigned via LegalEntityEarning */
	earningDescription?: string | null;
	/** Paycor's Global earning code that is linked to this LegalEntityEarning */
	globalEarningCode?: string | null;
	/** Amount paid via this earning (USD). Includes Hours*Rate and Salary income. */
	earningAmount?: number | null;
	/** Hours covered by this earning, if provided */
	earningHours?: number | null;
	/** Hourly rate paid by this earning, if provided */
	earningRate?: number | null;
};

export type PaycorV1PayStubEarningItem2 = {
	/** Earning code printed on paycheck, assigned via LegalEntityEarning */
	earningCode?: string | null;
	/** Earning description assigned by Legal Entity, assigned via LegalEntityEarning */
	earningDescription?: string | null;
	/** Paycor's Global earning code that is linked to this LegalEntityEarning */
	globalEarningCode?: string | null;
	/** Amount paid via this earning (USD). Includes Hours*Rate and Salary income. */
	earningAmount?: number | null;
	/** Hours covered by this earning */
	earningHours?: number | null;
	/** Hourly rate paid by this earning */
	earningRate?: number | null;
	/** Numeric code of department */
	departmentCode?: number | null;
};

/** PayStubFile represents an object that holds information about pay stub file. */
export type PaycorV1PayStubFile = {
	/** Unique identifier of the parent payroll in Paycor's system. Generated by Paycor. */
	payrollId?: string | null;
	/** Id of the planner for this payment */
	plannerId?: string | null;
	/** The paycheck date. Also referred to as Pay Date. */
	checkDate?: string | null;
	/** The internal pay processing date for this employee. */
	processDate?: string | null;
	/** Unique identifier of the Document. */
	documentId?: string | null;
	/** Unique identifier of the legal entity in Paycor's system. This is also known as the Client Id. */
	legalEntityId?: number | null;
	/** Name of the file. */
	fileName?: string | null;
	/** Resource url used for downloading the file. */
	payStubDocumentURL?: PaycorV1ResourceReference | null;
};

export type PaycorV1PayStubTax = {
	/** Sum of all tax amounts in Taxes collection */
	totalTaxesAmount?: number | null;
	/** List of Taxes included on the paycheck */
	taxes?: Array<PaycorV1PayStubTaxItem> | null;
};

export type PaycorV1PayStubTax2 = {
	/** Sum of all tax amounts in Taxes collection */
	totalTaxesAmount?: number | null;
	/** Sum of all tax amounts in Deductions collection for employees */
	totalEmployeeTaxAmount?: number | null;
	/** Sum of all tax amounts in Deductions collection for employers */
	totalEmployerTaxAmount?: number | null;
	/** List of Taxes included on the paycheck */
	taxes?: Array<PaycorV1PayStubTaxItem2> | null;
};

export type PaycorV1PayStubTaxItem = {
	/** Tax code printed on paycheck, Paycor-assigned */
	taxCode?: string | null;
	/** Paycor's Global tax code */
	globalTaxCode?: string | null;
	/** Tax description, Paycor-assigned */
	taxDescription?: string | null;
	/** Amount withheld from check for tax */
	taxAmount?: number | null;
};

export type PaycorV1PayStubTaxItem2 = {
	/** Tax code printed on paycheck, Paycor-assigned */
	taxCode?: string | null;
	/** Paycor's Global tax code */
	globalTaxCode?: string | null;
	/** Tax description, Paycor-assigned */
	taxDescription?: string | null;
	/** Amount withheld from check for tax */
	taxAmount?: number | null;
	/** Indicates if tax refers to employee */
	employeeTax?: boolean | null;
	/** Indicates if tax refers to employer */
	employerTax?: boolean | null;
};

/** Enumeration of valid Pay Type values. */
export type PaycorV1PayType = string;

/** Represents the response containing payroll custom field values for a business entity. */
export type PaycorV1PayrollCustomFieldResponse = {
	/** Gets or sets the collection of payroll custom field response values for the business entity. */
	payrollCustomFieldValues?: Array<PaycorV1PayrollCustomFieldResponseValue> | null;
};

/** Response payroll custom field response value for a business entity. */
export type PaycorV1PayrollCustomFieldResponseValue = {
	/** The identifier of the payroll custom field. */
	payrollCustomFieldId?: string | null;
	/** The name of the custom field. */
	name?: string | null;
	/** The value of the custom field. */
	value?: string | null;
};

/** Represents payroll custom field values for a business entity. */
export type PaycorV1PayrollCustomFieldsData = {
	/** The collection of payroll custom field values for the business entity. */
	payrollCustomValues?: Array<PaycorV1PayrollCustomValueRequest> | null;
};

/** Represents a payroll custom field value request. */
export type PaycorV1PayrollCustomValueRequest = {
	/** The name of the custom field. */
	name?: string | null;
	/** The value of the custom field. */
	value?: string | null;
};

/** B - Posted Sent to Billing, D - Payroll Distributed, E - Expected To Run, H - Payroll On Hold, I - Payroll In Process, P - Payroll Posted, R - Ready to Post, S - Payroll Skipped, W - Waiting for Wired Funds */
export type PaycorV1PayrollStatus = string;

/** The Perks Employee Deduction model represents employee-level Perks deduction information. Provides link to associated Employee information. */
export type PaycorV1PerksEmployeeDeduction = {
	/** Unique identifier of the employee deduction in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Unique deduction code set at the legal entity or tenant level. */
	code?: string | null;
	/** Enumeration of valid employee deduction frequency values. */
	frequency?: PaycorV1PayFrequency | null;
	/** Whether legal entity deduction shows up on a W-2 tax form. */
	isOnW2?: boolean | null;
	/** Whether the employee deduction should be not deducted in a paycheck. This is specified by the 'Calculate' checkbox in the Paycor UI. Default is OnHold=false, meaning Calculate=true. */
	onHold?: boolean | null;
	/** Date the employee deduction takes effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate?: string | null;
	/** This PerksEmployeeDeduction will not calculate if the date entered is prior to the period start date for the payrun or the Calculate property is not set to True. */
	calculateUntil?: string | null;
	/** List of type PerksEmployeeDeductionAmount containing the employee's perks deduction amounts. */
	amountData?: Array<PaycorV1PerksEmployeeDeductionAmount> | null;
	/** URL to access the Employee resource containing additional employee information. */
	employee?: PaycorV1ResourceReference | null;
	/** URL to access the Legal Entity Deduction resource for information about the legal entity's deductions. Currently returns the list. */
	legalEntityDeduction?: PaycorV1ResourceReference | null;
};

/** The Perks Employee Deduction Amount model represents Perks Employee Deductions Amount data. */
export type PaycorV1PerksEmployeeDeductionAmount = {
	/** Fixed, recurring deduction dollar amount. */
	amount?: number | null;
	/** Date the employee deduction rates and amounts take effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate?: string | null;
	/** Date the employee deduction rates and amounts are no longer in effect (soft-delete flag). Null if still active. Date is formatted as MM/DD/YYY */
	effectiveEndDate?: string | null;
};

/** The Perks Legal Entity Deduction model represents a deduction associated with a Perks Partner. */
export type PaycorV1PerksLegalEntityDeduction = {
	/** Unique identifier of the Perks Legal entity deduction in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Unique deduction code set at the legal entity or tenant level. */
	code?: string | null;
	/** Description of the deduction code. */
	description?: string | null;
	/** Fixed, recurring deduction dollar amount. */
	amount?: number | null;
	/** Enumeration of valid Perks Legal entity deduction frequency values. */
	frequency?: PaycorV1PayFrequency | null;
	/** Whether legal entity deduction shows up on a W-2 tax form. */
	isOnW2?: boolean | null;
	/** Whether the Perks Legal entity deduction is currently on hold. */
	onHold?: boolean | null;
	/** Date the Perks Legal entity deduction takes effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate?: string | null;
	/** URL to access the Legal Entity resource for information about the legal entity. */
	legalEntity?: PaycorV1ResourceReference | null;
};

/** The Perks Paystub Deduction By Partner model represents a perks deduction taken on a specific paystub for a partner. */
export type PaycorV1PerksPaystubDeductionByPartner = {
	/** Unique identifier of the planner the deduction was taken under. */
	plannerId?: string | null;
	/** Unique identifier of the employee in Paycor's system. */
	employeeId?: string | null;
	/** Unique deduction code set at the legal entity or tenant level. */
	code?: string | null;
	/** Description of the deduction code. */
	description?: string | null;
	/** Deduction amount taken on the paystub. */
	amount?: number | null;
	/** Check date of the paystub the deduction was taken on. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	checkDate?: string | null;
	/** Start date of the pay period the deduction was taken in. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	periodStartDate?: string | null;
	/** End date of the pay period the deduction was taken in. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	periodEndDate?: string | null;
	/** Name of the Perks partner providing the deduction. */
	perksProvider?: string | null;
	/** URL to access the Legal Entity resource for information about the legal entity. */
	legalEntity?: PaycorV1ResourceReference | null;
};

/** Each Person is associated with one or more Employees within one Tenant. An Employee works for a single Legal Entity within the Tenant. If a person works for multiple Legal Entities within a Tenant, they will be associated with multiple Employee records - but will only have a single Person record… */
export type PaycorV1Person = {
	/** Unique identifier of the person in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Enumeration of valid name prefix values. */
	prefix?: PaycorV1Prefix | null;
	/** First name of the person. */
	firstName?: string | null;
	/** Middle name of the person. */
	middleName?: string | null;
	/** Last name of the person. */
	lastName?: string | null;
	/** Enumeration of valid name suffix values. */
	suffix?: PaycorV1Suffix | null;
	/** First name used on the person's W-2 tax form. */
	legalFirstName?: string | null;
	/** Last name used on the person's W-2 tax form. */
	legalLastName?: string | null;
	/** Social security number of the person. */
	socialSecurityNumber?: string | null;
	/** Email Information of the person. */
	email?: PaycorV1PersonEmail | null;
	/** Person's demographic data of type DemographicData. */
	demographicData?: PaycorV1DemographicData | null;
	/** Person's benefits data of type BenefitData. */
	benefitData?: PaycorV1BenefitData | null;
	/** List of type EmergencyContactData containing a Person's emergency contacts data. This data will only be available for Get Person (returns single Person object) APIs and will always be null for Get Persons (returns list of Person) APIs. */
	emergencyContactData?: Array<PaycorV1EmergencyContactData> | null;
	/** Person's military data of type MilitaryData. */
	militaryData?: PaycorV1MilitaryData | null;
	/** List of type SocialMediaData containing the Person's social media information. */
	socialMediaData?: Array<PaycorV1SocialMediaData> | null;
	/** List of type EmployeeAssignment containing the person's employee assignments. */
	employeeAssignments?: Array<PaycorV1EmployeeAssignment> | null;
	/** List of type Address containing the person's addresses. */
	addresses?: Array<PaycorV1PersonAddress> | null;
	/** List of type Phone containing the person's phone numbers. */
	phones?: Array<PaycorV1Phone> | null;
	/** List of Custom Identifiers containing the person's identifying data. */
	customIdentifiers?: Array<PaycorV1CustomIdentifiersData> | null;
	/** URL to access the Tenant resource for information about the person's tenant. */
	tenants?: PaycorV1ResourceReference | null;
};

/** The Person Address model represents the Person's Address information. */
export type PaycorV1PersonAddress = {
	/** First line of street address information. */
	streetLine1?: string | null;
	/** Additional line of street address information. */
	streetLine2?: string | null;
	/** Suite information in the address. */
	suite?: string | null;
	/** City in the address. */
	city?: string | null;
	/** State in the address. */
	state?: string | null;
	/** Country in the address. */
	country?: string | null;
	/** County in the address. */
	county?: string | null;
	/** Zip code in the address. */
	zipCode?: string | null;
	/** Country Zip code in the address. */
	countryZipCode?: string | null;
	/** The +4 extension of the zip code. */
	zipCodePlusFour?: string | null;
	/** Enumeration of valid address type values. */
	type?: PaycorV1AddressType2 | null;
};

export type PaycorV1PersonEmail = PaycorV1Email & {
	type?: PaycorV1PersonEmailType | null;
};

export type PaycorV1PersonEmailType = string;

/** The Person List model represents general data returned for multiple Persons. Provides link to additional Person information. */
export type PaycorV1PersonList = {
	/** Unique identifier of the person list record in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Enumeration of valid name prefix values. */
	prefix?: PaycorV1Prefix | null;
	/** First name of the person. */
	firstName?: string | null;
	/** Middle name of the person. */
	middleName?: string | null;
	/** Last name of the person. */
	lastName?: string | null;
	/** Enumeration of valid name suffix values. */
	suffix?: PaycorV1Suffix | null;
	/** URL to access the Person resource for information about the person. */
	person?: PaycorV1ResourceReference2 | null;
};

/** Represents the employment status history for a person within a legal entity. Contains information about status changes, effective dates, reasons, and related employment details. */
export type PaycorV1PersonStatusHistory = {
	/** Unique identifier of the legal entity. */
	legalEntityId?: number | null;
	/** Unique identifier of the employee in Paycor's system. Generated by Paycor. */
	employeeId?: string | null;
	/** Unique identifier of the person in Paycor's system. */
	personId?: string | null;
	/** Unique identifier for the person assignment status history record. */
	personAssignmentStatusHistoryId?: string | null;
	/** Unique identifier for the person assignment. */
	personAssignmentId?: string | null;
	/** Status reason value. */
	reason?: string | null;
	/** Indicates whether the status is currently active. */
	isActive?: boolean | null;
	/** Description of the employment period. */
	employmentPeriod?: string | null;
	/** Duration of the employment status. */
	duration?: string | null;
	/** The date when the status became effective. */
	effectiveStartDate?: string | null;
	/** The date when the status ended, if applicable. */
	effectiveEndDate?: string | null;
	/** The date the person was rehired, if applicable. */
	rehireDate?: string | null;
	/** Identifier for the employment status. */
	statusId?: number | null;
	/** Unique identifier for the reason. */
	reasonId?: string | null;
	/** Indicates if the status change was voluntary by the employee. */
	isVoluntaryByEmployee?: boolean | null;
	/** Indicates if the event is COBRA eligible. */
	isCobraEligibleEvent?: boolean | null;
	/** Additional notes related to the status history. */
	notes?: string | null;
	/** Display value indicating rehire eligibility. */
	rehireEligibleDisplayValue?: string | null;
	/** Unique identifier for rehire eligibility. */
	rehireEligibleId?: string | null;
	/** Indicates if this is the first record in the status history. */
	isFirstRecord?: boolean | null;
	/** Counter for the person assignment ID. */
	personAssignmentIdCounter?: number | null;
	/** Description of the employee's status. */
	employeeStatusDescription?: string | null;
	/** Code representing the employee's status. */
	employeeStatusCode?: PaycorV1EmploymentStatus | null;
	/** Unique number of the employee in the tenant. Generated by Paycor. */
	employeeNumber?: number | null;
	/** Enhanced employee number. */
	enhancedEmployeeNumber?: string | null;
	/** Category of the employee's status. */
	employeeStatusCategory?: string | null;
};

/** The Phone model represents Phone information. */
export type PaycorV1Phone = {
	/** Country code for the phone number. */
	countryCode?: string | null;
	/** Area code for the phone number. This property is required if data is passed to the "PhoneNumber" property. */
	areaCode?: string | null;
	/** Local phone number. This property is required if data is passed to the "AreaCode" property. */
	phoneNumber?: string | null;
	/** Enumeration of valid phone type values. */
	type?: PaycorV1PhoneType | null;
	/** International Phone Number is a raw local number that can go beyond 10 digits */
	subscriberNumber?: string | null;
	/** Phone number extension. */
	extension?: string | null;
};

/** Enumeration of valid Phone Type values. */
export type PaycorV1PhoneType = string;

/** Policy model represents the response payload for the Policies. */
export type PaycorV1Policy = {
	/** Name of the Policy. */
	policyName?: string | null;
	/** Type of the Policy. */
	policyType?: string | null;
};

/** PolicyGroup model represents the response payload for the Employee Policy Group. */
export type PaycorV1PolicyGroup = {
	/** Unique identifier of the policy Group in Paycor's system. Generated by Paycor. */
	policyGroupId?: string | null;
	/** Name of the Policy Group. */
	policyGroupName?: string | null;
	/** List of Policies of the employee in the policy group including Policy Name and Policy Type. */
	policies?: Array<PaycorV1Policy> | null;
};

/** Enumeration of valid Prefix values. */
export type PaycorV1Prefix = string;

export type PaycorV1ProductivityType = string;

/** ProfileSummary Model represents the configurations of the Manager Profile created for a Legal entity. */
export type PaycorV1ProfileSummary = {
	/** Unique identifier of the manager profile record in Paycor's system. Generated by Paycor. */
	profileId?: string | null;
	/** Name of the manager profile (admin-configured). */
	profileName?: string | null;
	/** The date on which the manager profile was last edited. */
	lastEdited?: string | null;
	/** Name of the user who last edited the manager profile. */
	lastEditedBy?: string | null;
	/** Specifies whether the managers are restricted to only use selected departments when editing the Time Card (admin-configured). */
	useOnlySelectedDepartments?: boolean | null;
	/** Specifies whether the managers are restricted to add selected earnings to hours on the Time Card (admin-configured). */
	useOnlySelectedHours?: boolean | null;
	/** Specifies whether the managers are restricted to add selected earnings to Pay items on the Time Card (admin-configured). */
	useOnlySelectedPayItems?: boolean | null;
	/** Specifies whether the managers are restricted to only use the selected Labor Codes on the Time Card (admin-configured). */
	useOnlySelectedLaborCodes?: boolean | null;
	/** Specifies whether the managers are restricted to use selected work locations when editing the Time Card (admin-configured). */
	useOnlySelectedWorkLocations?: boolean | null;
	/** Specifies whether the managers are restricted to only use the selected activity types when editing the Time Card (admin-configured). */
	useOnlySelectedActivityTypes?: boolean | null;
	/** Number of employees assigned to this Manager Profile. */
	employeeAssigned?: number | null;
};

export type PaycorV1PunchErrorLog = PaycorV1TimeErrorLog & {
	/** Punch details EmployeeID and date of punch that failed while importing */
	punchDetail?: string | null;
};

export type PaycorV1PunchProfileWorkLocation = {
	/** Unique identifier of the work location in Paycor's system. Generated by Paycor. */
	workLocationId?: string | null;
	/** Name of the work location associated with the punch profile of the employee. */
	workLocationName?: string | null;
};

/** Enumeration of Valid Type of Status values. Default value is 'Auto'. If not provided, the system will default to 'Auto'. */
export type PaycorV1PunchStatusType = string;

/** ReasonCode Model to represent Reason Code details */
export type PaycorV1ReasonCode = {
	/** Unique identifier of the Reason Code in Paycor's system. Generated by Paycor. */
	reasonCodeId?: string | null;
	/** Name of the Reason Code */
	reasonCodeName?: string | null;
	/** Start Date of the Reason Code */
	effectiveStartDate?: string | null;
	/** End Date of the Reason Code */
	effectiveEndDate?: string | null;
};

/** Enumeration of valid Types of multi-state Reciprocity values. */
export type PaycorV1ReciprocityType = string;

/** The Resource Reference model is used to provide URL links to resources. */
export type PaycorV1ResourceReference = {
	/** ID of the resource being referenced. This is generated by Paycor. */
	id?: string | null;
	/** URL to reach the resource being referenced */
	url?: string | null;
};

export type PaycorV1ResourceReference2 = PaycorV1ResourceReference & {
	/** Employee's LegalEntityId. */
	legalEntityId?: string | null;
};

/** RetirementData represents an object that holds information about retirement related data. */
export type PaycorV1RetirementData = {
	/** Client Id */
	legalEntityId?: number | null;
	/** Name of the payee */
	payeeName?: string | null;
	/** Name of the business */
	businessName?: string | null;
	/** Pension Plan Identifier */
	pensionPlanId?: string | null;
	/** Date of the check */
	checkDate?: string | null;
	/** Period end date and time */
	periodEndDatetime?: string | null;
	/** Contact name of the payee */
	payeeContactName?: string | null;
	/** Contact phone number of the payee */
	payeeContactPhoneNumber?: string | null;
	/** Address line 1 of the payee */
	payeeAddress1?: string | null;
	/** Address line 2 of the payee */
	payeeAddress2?: string | null;
	/** Locality of the payee */
	payeeLocal?: string | null;
	/** State code of the payee */
	payeeStateCode?: string | null;
	/** ZIP code of the payee */
	payeeZipCode?: string | null;
	/** ZIP+4 code of the payee */
	payeeZipCode4?: string | null;
	/** Type of the payroll run */
	runType?: PaycorV1RunType | null;
	/** Period start date */
	periodStartDate?: string | null;
	/** Description of the payee's pay group */
	payeePaygroupDescription?: string | null;
	/** Payroll ID */
	payrollID?: number | null;
	/** Name of the payroll */
	payrollName?: string | null;
	/** Federal ID */
	federalID?: string | null;
	/** Fiscal year */
	fiscalYear?: number | null;
	/** Social Security Number */
	ssn?: string | null;
	/** Frequency code */
	frequencyCode?: string | null;
	/** Employee's last name */
	employeeLastName?: string | null;
	/** Employee's first name */
	employeeFirstName?: string | null;
	/** Employee's middle name */
	employeeMiddleName?: string | null;
	/** Employee's address line 1 */
	employeeAddress1?: string | null;
	/** Employee's address line 2 */
	employeeAddress2?: string | null;
	/** Suite number */
	suite?: string | null;
	/** County of the employee */
	county?: string | null;
	/** State code of the employee */
	employeeStateCode?: string | null;
	/** ZIP code of the employee */
	employeeZipCode?: string | null;
	/** ZIP+4 code of the employee */
	employeeZipCode4?: string | null;
	/** Employee account number */
	employeeAccountNumber?: string | null;
	/** Marital status code */
	maritalStatusCode?: string | null;
	/** Description of the employee's pay group */
	employeePayGroupDescription?: string | null;
	/** Vesting date */
	vestingDate?: string | null;
	/** Hire date */
	hireDate?: string | null;
	/** Birth date */
	birthDate?: string | null;
	/** Employee status */
	employeeStatus?: PaycorV1EmployeeStatus | null;
	/** 401k status */
	status401k?: string | null;
	/** Termination date */
	terminationDate?: string | null;
	/** Rehire date */
	rehireDate?: string | null;
	/** Withdraw date */
	withdrawDate?: string | null;
	/** Disability date */
	disabilityDate?: string | null;
	/** Inactive date */
	inactiveDate?: string | null;
	/** Officer indicator */
	officerInd?: string | null;
	/** Employment type */
	employmentType?: PaycorV1EmploymentType2 | null;
	/** Organization code */
	organizationCode?: number | null;
	/** Employee ID */
	employeeId?: string | null;
	/** Gender code */
	genderCode?: string | null;
	/** Work phone number */
	workPhone?: string | null;
	/** Home phone number */
	homePhoneNumber?: string | null;
	/** Mobile phone number */
	mobilePhone?: string | null;
	/** Pension Plan ID */
	planId?: string | null;
	/** Adjusted hire date */
	adjustedHireDate?: string | null;
	/** Home email address */
	homeEmail?: string | null;
	/** Rate */
	rate?: number | null;
	/** Current amount */
	currentAmount?: number | null;
	/** Year-to-date amount */
	ytdAmount?: number | null;
	/** Global deduction code */
	globalDeductionCode?: string | null;
	/** Client deduction code */
	clientDeductionCode?: string | null;
	/** Total gross amount */
	totalGross?: number | null;
	/** Target amount */
	targetAmount?: number | null;
	/** Current hours */
	currentHours?: number | null;
	/** Eligible wage */
	eligibleWage?: number | null;
	/** Year-to-date eligible wage */
	ytdEligibleWage?: number | null;
	/** Plan entry date */
	planEntryDate?: string | null;
	/** Employer plan wage */
	employerPlanWage?: number | null;
	/** Current plan compensation */
	currentPlanCompensation?: number | null;
	/** Year-to-date plan compensation */
	ytdPlanCompensation?: number | null;
	/** Employer plan year plan compensation */
	employerPlanYearPlanCompensation?: number | null;
	/** Annualized rate */
	annualizedRate?: number | null;
	/** Tax category code */
	taxCategoryCode?: string | null;
	/** Deduction link type */
	rDetailType?: string | null;
	/** Year-to-date gross amount */
	ytdGross?: number | null;
	/** Year-to-date hours */
	ytdHours?: number | null;
	/** Total non-taxable amount */
	totalNonTaxable?: number | null;
	/** Year-to-date non-taxable amount */
	ytdNonTaxable?: number | null;
	/** Pay rate */
	payrate?: number | null;
	/** Frequency */
	frequency?: string | null;
	/** Rate type */
	rateType?: string | null;
	/** Annual hours */
	annualHours?: number | null;
	/** Pays per year */
	paysPerYear?: number | null;
	/** Seniority date */
	seniorityDate?: string | null;
	/** Prior termination date */
	priorTermDate?: string | null;
	/** Email address */
	email?: string | null;
	/** Employee's country code */
	employeeCountryCode?: string | null;
	/** Employee's country ZIP code */
	employeeCountryZip?: string | null;
	/** Employee's country */
	employeeCountry?: string | null;
	/** Employee Transaction Indicator */
	employeeTransInd?: string | null;
	/** Number of Federal Exemptions */
	fedNumExemptions?: number | null;
	/** Net Check Amount */
	netCheck?: number | null;
	/** Employee Payroll Processing Unique Identifier */
	employeePPUID?: string | null;
	/** Locality of the Employee */
	local?: string | null;
	/** Spouse's Birth Date */
	spouceBD?: string | null;
	/** Employee Number */
	employeeNumber?: string | null;
	/** Full-Time Employment Flag */
	fullTimeFlag?: string | null;
	/** Anniversary Date */
	anniversary?: string | null;
	/** Percentage of Ownership */
	percOwner?: number | null;
	/** Employer Plan Entry Date Century Component */
	employerPlanEntryDateCC?: number | null;
	/** Employer Plan Entry Date Year Component */
	employerPlanEntryDateYY?: number | null;
	/** Employer Plan Entry Date Month Component */
	employerPlanEntryDateMM?: number | null;
	/** Employer Plan Entry Date Day Component */
	employerPlanEntryDateDD?: number | null;
	/** Employer Plan Year Wages */
	employerPlanYearWages?: number | null;
	/** Employer Plan Year Hours */
	employerPlanYearHours?: number | null;
	/** Source Identifier */
	source?: number | null;
	/** Batch Group Identifier */
	batchGroup?: string | null;
	/** Loan Identification Number */
	loanIdentification?: string | null;
	/** Reason for Adjustment */
	adjustmentReason?: string | null;
	/** Original Pay Date */
	originalPaydate?: string | null;
	/** Third Party Identifier */
	thirdPartyIdentifier?: string | null;
	/** Global Deduction Subtype */
	globalDeductionSubtype?: string | null;
	/** Deduction Description */
	deductionDescription?: string | null;
	/** Fund Code */
	fundCode?: string | null;
	/** Client Deduction Unique Identifier */
	clientDeductionUID?: string | null;
	/** Global Deduction Unique Identifier */
	globalDeductionUID?: string | null;
	/** Employee Deduction Start Date */
	rDetailStartDate?: string | null;
	/** Employee Deduction Unique Identifier */
	rDetailUID?: string | null;
};

export type PaycorV1RunType = string;

/** Schedule Calculated Forecasting Model to represents forecasting data based on the LegalEntityId. */
export type PaycorV1ScheduleCalculatedForecasting = {
	/** Forecast Date when the specific metric used for forecasting occurred. It uses UTC Time. */
	forecastDate?: string | null;
	/** Represents number of key metric used to forecast labor demand. */
	value?: number | null;
	/** Valid schedule group name for given Legal Entity. */
	scheduleGroupName?: string | null;
};

/** Schedule Forecasting Model to represents forecasting data based on the LegalEntityId */
export type PaycorV1ScheduleForecasting = {
	/** Transaction Date when the specific metric used for forecasting occurred. It uses UTC Time. */
	transactionDate?: string | null;
	/** Represents number of key metric used to forecast labor demand. */
	value?: number | null;
	/** Valid schedule group name for given Legal Entity. */
	scheduleGroupName?: string | null;
};

export type PaycorV1ScheduleGroup = {
	/** Schedule Group identifier */
	id?: string | null;
	/** Schedule Group name */
	name?: string | null;
	/** Is Schedule Group active */
	isActive?: boolean | null;
};

/** Paycor Scheduling Job. */
export type PaycorV1SchedulingJob = {
	/** Unique identifier of the Scheduling Job. */
	schedulingJobId?: string | null;
	/** Name of the Scheduling Job. */
	schedulingJobName?: string | null;
};

export type PaycorV1SchedulingShift = {
	/** Unique identifier of the shift, from the Paycor system. */
	id?: string | null;
	/** Unique identifier of the employee associated with the shift, from the Paycor system. */
	employeeId?: string | null;
	/** Full name of the employee associated with the shift. */
	employeeName?: string | null;
	/** Unique identifier of the job associated with the shift, from the Paycor system. */
	schedulingJobId?: string | null;
	/** Name of the Job associated with the shift. */
	schedulingJobName?: string | null;
	/** Unique identifier of the schedule group associated with the shift, from the Paycor system. */
	scheduleGroupId?: string | null;
	/** Name of the schedule group associated with the shift. */
	scheduleGroupName?: string | null;
	/** Indicates whether shift has been published or not. */
	isPublished?: boolean | null;
	/** Shift's name. */
	title?: string | null;
	/** Begin date and time of the shift, in UTC. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	startDateTime?: string | null;
	/** End date and time of the shift, in UTC. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	endDateTime?: string | null;
	/** Shift's color. */
	color?: string | null;
	/** Unique identifier of the department associated with the shift, from the Paycor system. */
	departmentId?: string | null;
	/** Name of the department associated with the shift. */
	departmentName?: string | null;
	/** Shift's notes. */
	notes?: string | null;
	/** List of shift's breaks */
	breakRules?: Array<PaycorV1BreakRuleWithDates> | null;
	/** Shift's length after the deduction of unpaid breaks, in minutes. */
	netPaidHoursOnly?: number | null;
	/** Unique identifier of the work site associated with the shift, from the Paycor system. */
	workSiteId?: string | null;
	/** Name of the work site associated with the shift. */
	workSiteName?: string | null;
	/** Distance between an employee and schedule group geo locations. */
	distance?: number | null;
	/** Status of shift acknowledgement i.e. Pending, Confirmed or Rejected. */
	acknowledgementStatus?: PaycorV1ShiftAcknowledgementStatus | null;
	/** Unique identifier of the activity type associated with the shift, from the Paycor system. */
	activityTypeId?: string | null;
	/** Name of the activity type associated with the shift. */
	activityTypeName?: string | null;
	/** Color of the activity type associated with the shift. */
	activityTypeColor?: string | null;
	/** List of labor categories associated with the shift with labor codes. */
	laborCodes?: Array<PaycorV1ShiftLaborCode> | null;
	/** Unique identifier of the work location associated with the shift, from the Paycor system. */
	workLocationId?: string | null;
	/** Name of the work location associated with the shift, from the Paycor system. */
	workLocationName?: string | null;
	/** Minutes before shift start when a punch can be tied to this shift. */
	punchStartBuffer?: number | null;
	/** Minutes after shift end when a punch can be tied to this shift. */
	punchEndBuffer?: number | null;
	/** List of skills associated with the shift. */
	skills?: Array<PaycorV1ShiftSkillModel> | null;
	/** List of certificates associated with the shift. */
	certificates?: Array<PaycorV1ShiftCertificateModel> | null;
	/** Meal and break policy details associated with the shift, from the Paycor system. */
	mealBreakInfo?: PaycorV1MealBreakInfoModel | null;
};

/** Response for the individual Scheduling Shift. */
export type PaycorV1SchedulingShiftResponseItem = {
	/** If shift is successfully created ShiftId will be returned. */
	shiftId?: string | null;
	/** Represents the ShiftModelId that was passed in payload and is used to identify individual shift. */
	shiftModelId?: string | null;
	/** If shift was not created this property will contain list of warnings or errors that occured. Warnings can be ignored by setting ignoreWarnings property to true in the payload. */
	warningsOrErrors?: Array<string> | null;
};

/** The Services model represents service offerings available to a Legal Entity. */
export type PaycorV1Services = {
	/** The name of the services that the Legal Entity has activated or "None" if no service has been activated. */
	timeService?: string | null;
	timeOnDemand?: boolean | null;
	performTime?: boolean | null;
	performTimeScheduling?: boolean | null;
	paycorScheduling?: boolean | null;
	paycorSchedulingPro?: boolean | null;
	performAccruals?: boolean | null;
	resellerAccruals?: boolean | null;
	performTimeOff?: boolean | null;
	integrationPayrollTimePartner?: boolean | null;
	workforceManagement?: boolean | null;
	jobCosting?: boolean | null;
	onboarding?: boolean | null;
	jobCostingReporting?: boolean | null;
	reporting?: boolean | null;
	healthandBenefitsEmployee?: boolean | null;
	healthandBenefits?: boolean | null;
	paychexPayments?: boolean | null;
	paychexBase?: boolean | null;
	paychexWorkersCompensation?: boolean | null;
	paychexIntegration?: boolean | null;
	paychex401kEmployee?: boolean | null;
	paychex401kProcessing?: boolean | null;
};

export type PaycorV1ShiftAcknowledgementStatus = string;

export type PaycorV1ShiftCertificateModel = {
	id?: string | null;
	name?: string | null;
};

export type PaycorV1ShiftLaborCode = PaycorV1LaborCode3 & {
	/** Code of the labor code associated with the labor category within the shift. */
	code?: string | null;
	/** Name of the labor code associated with the labor category within the shift. */
	laborCodeName?: string | null;
};

export type PaycorV1ShiftSkillModel = {
	id?: string | null;
	name?: string | null;
};

/** The Social Media Data model represents information about a Person's Social Media accounts. Provides links to Person's Social Media accounts. */
export type PaycorV1SocialMediaData = {
	/** Enumeration of valid social media type values. */
	type?: PaycorV1SocialMediaType | null;
	/** URL to access the person's social media account. */
	url?: string | null;
};

/** Enumeration of valid Social Media Type Values. */
export type PaycorV1SocialMediaType = string;

/** Enumeration of valid status categories. */
export type PaycorV1StatusCategory = string;

/** Legal Entity's status reason. Represents possible employee's statuses and it's categories. */
export type PaycorV1StatusReason = {
	/** Unique identifier of the status. */
	id?: string | null;
	/** Category of the status. */
	statusCategory?: PaycorV1StatusCategory | null;
	/** Status reason value. */
	value?: string | null;
};

/** Enumeration of valid Suffix values. */
export type PaycorV1Suffix = string;

/** Enumeration of valid Types of Tax values. */
export type PaycorV1TaxType = string;

/** The Tenant model represents information about Tenant (company) level organization information. Provides links to the associated Legal Entity information. */
export type PaycorV1Tenant = {
	/** Unique identifier of the tenant in Paycor's system. Generated by Paycor. */
	id?: number | null;
	/** Name of the tenant. */
	name?: string | null;
	/** URL to access the Legal Entity resource for information about the tenant's legal entities. */
	legalEntities?: Array<PaycorV1ResourceReference> | null;
};

export type PaycorV1TenantCertification = {
	/** Identifier of certification. */
	certificationId?: string | null;
	/** Name of certification */
	certificationName?: string | null;
};

export type PaycorV1TenantCertificationOrganization = {
	/** Identifier of certification organization. */
	certificationOrganizationId?: string | null;
	/** Name of the organization that is issuing the certification. */
	certificationOrganizationName?: string | null;
};

/** The Tenant Jo Title model represents information about Job Titles assigned by the Tenant. Provides link to the associated Tenant's information. */
export type PaycorV1TenantJobTitle = {
	/** Unique identifier of the tenant's job title in Paycor's system. Generated by Paycor. */
	jobTitleId?: string | null;
	/** Name of the tenant's job title. */
	jobTitle?: string | null;
	/** Setup by HR Admin in Job Code field. */
	jobCode?: string | null;
	/** The Job's EEO category. */
	jobCategory?: number | null;
	/** Whether the HR Admin has chosen to Archive the Job */
	isArchived?: boolean | null;
	/** URL to access the Tenant resource for information about the tenant. */
	tenant?: PaycorV1ResourceReference | null;
};

/** The Tenant Work Location model represents information about Work Locations assigned by the Tenant. Provides link to the associated Tenant's information. */
export type PaycorV1TenantWorkLocation = {
	/** Unique identifier of the tenant's work location in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Name of the tenant's work location. */
	name?: string | null;
	/** List of type of (to change) LegalEntityAddress containing the tenant's work location's addresses. */
	addresses?: Array<PaycorV1LegalEntityWorkLocationAddress> | null;
	/** List of type of Phone containing the tenant's work location's phone numbers. */
	phones?: Array<PaycorV1WorkLocationPhone> | null;
	/** URL to access the Tenant resource for information about the tenant. */
	tenant?: PaycorV1ResourceReference | null;
};

/** The Timecard model represents Employee level time, punch details and associated labor code information. */
export type PaycorV1TimeCard = {
	/** The date when the timecard was created. Format: YYYY-MM-DDTHH:MM:SS */
	displayDate?: string | null;
	/** Date and time when the employee punched in. Format: YYYY-MM-DDTHH:MM:SS */
	inActualPunch?: string | null;
	/** Date and time when the employee punched out. Format: YYYY-MM-DDTHH:MM:SS */
	outActualPunch?: string | null;
	/** Date and rounded time when the employee punched in. Format: YYYY-MM-DDTHH:MM:SS */
	inRoundedPunch?: string | null;
	/** Date and rounded time when the employee punched out. Format: YYYY-MM-DDTHH:MM:SS */
	outRoundedPunch?: string | null;
	/** Amount of hours entered for employee's timecard. */
	hoursAmount?: number | null;
	/** Department code where the employee's timecard was created. */
	departmentCode?: number | null;
	/** Department name where the employee's timecard was created. */
	departmentName?: string | null;
	/** Identifies the type of earning for this timecard. */
	earningCode?: string | null;
	/** List of type LaborCode containing the employee's labor code information. */
	laborCodes?: Array<PaycorV1LaborCode2> | null;
};

export type PaycorV1TimeCardApprovalErrorLog = PaycorV1TimeErrorLog & {
	/** TimeCard approval details including EmployeeID, StartDate, and EndDate that failed while processing */
	timeCardApprovalDetail?: string | null;
};

export type PaycorV1TimeCardv2 = PaycorV1TimeCard & {
	/** Unique identifier of this employee. */
	employeeId?: string | null;
	/** Unique number of the employee in a partner's tenant. */
	employeeNumber?: number | null;
	/** Employee's assigned badge number. */
	badgeNumber?: number | null;
};

/** Error log */
export type PaycorV1TimeErrorLog = {
	/** Unique identifier of the request. This is the output of creating bulk punch/hour/payitem request */
	trackingId?: string | null;
	/** Error details of failed request */
	errorDetail?: string | null;
};

export type PaycorV1TimeOffPlan = {
	/** Unique identifier of the time off plan record in Paycor's system. Generated by Paycor. */
	timeOffPlanId?: string | null;
	/** Name of the time off plan (admin-configured). */
	timeOffPlanName?: string | null;
	/** Unique identifier of the time off type linked to this plan record in Paycor's system. Generated by Paycor. */
	timeOffTypeId?: string | null;
	/** Unique Identifier of the Tenant in Paycor's system. */
	tenantId?: number | null;
};

export type PaycorV1TimeOffRequestDay = {
	/** Unique identifier of specific day inside time off request model. */
	timeOffRequestDayId?: string | null;
	/** Date for Time off request day */
	date?: string | null;
	/** Total amount of hours for this day. */
	hours?: number | null;
	/** Exact start date and time for this day */
	startTime?: string | null;
	/** Exact end date and time for this day */
	endTime?: string | null;
	isPartial?: boolean | null;
};

/** Time Off Request Error log model represents information about error logs in the create timeoff request api. */
export type PaycorV1TimeOffRequestsErrorLog = {
	/** Unique identifier of the request. This is the output of creating bulk Timeoff request */
	trackingId?: string | null;
	/** TimeOffRequest details LegalEntityId, EmployeeUID and date of timeoffrequest that failed while importing */
	torDetail?: string | null;
	/** Error details of failed request */
	errorDetail?: string | null;
};

export type PaycorV1TimeOffType = {
	/** Unique identifier used to represent the Time Off Type */
	id?: string | null;
	/** Friendly name used to identify the Time Off Type */
	name?: string | null;
	/** Short string used to identify the Time Off Type */
	code?: string | null;
};

/** Model represents information about Employee Unassigned Time Card Punch. */
export type PaycorV1UnassignedTimeCardPunch = {
	/** ID of the punch */
	punchId?: string | null;
	/** Employee's assigned badge number. */
	badgeNumber?: number | null;
	/** Unique identifier of the Employee in Paycor's system. */
	employeeId?: string | null;
	/** Date and time of the employee punch. Format: YYYY-MM-DDTHH:MM:SS */
	punchDateTime?: string | null;
	/** Id of Department where the Employee worked. */
	departmentId?: string | null;
	/** Descriptive reason why punch is unassigned. */
	reason?: string | null;
	/** Name of the associated activity type. */
	activityTypeName?: string | null;
	/** Unique identifier for the Activity Type in Paycor's system. Generated by Paycor. */
	activityTypeId?: string | null;
	/** Unique identifier of the legal entity's work location in Paycor's system. Generated by Paycor. */
	workLocationId?: string | null;
};

export type PaycorV1UnpaidEmployeePayRate = {
	/** Unique identifier of the employee pay rate in Paycor's system. Generated by Paycor. */
	employeeId?: string | null;
	/** Unique identifier of this pay rate. */
	payRateId?: string | null;
	/** Employee's unique identifier of his assignemnt. */
	assignmentId?: string | null;
	/** Orders how multiple earnings are calculated. Needed so earnings dependent on other earnings are calculated in the proper sequence. */
	sequence?: number | null;
	/** Currency code of this pay rate. */
	currencyCode?: string | null;
	/** Employee's rate of pay. Payrate can't have more than 6 decimal places and can't be negative. */
	rate?: number | null;
	/** Employee's annual amount of pay. */
	annualRate?: number | null;
	/** Brief description of the employee's pay rate. */
	description?: string | null;
	/** Whether pay rate is: * Hourly (in which case PayRate will be per-hour) * Salary (in which case PayRate will be per-pay) * Unpaid */
	type?: PaycorV1PayType | null;
	/** Frequency of this pay rate: * Weekly * Semi-Monthly * Semi-Annual * Quarterly * Monthly * Daily * Bi-Weekly * Annual */
	payFrequency?: string | null;
	/** Date when the employee pay rate takes effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate?: string | null;
	/** Date when the employee pay rate is no longer in effect, or NULL if rate is currently active. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveEndDate?: string | null;
	/** Notes associated with the employee's pay rate, which will be displayed on Pay Rate History page. */
	notes?: string | null;
};

/** The User Info provides a List of the Legal Entities and Tenants User has access to. */
export type PaycorV1UserInfo = {
	/** Provides a List of the Legal Entities and Tenants User has access to. */
	userLegalEntities?: Array<PaycorV1LegalEntityTenant> | null;
};

/** Enumeration of valid Veteran Status values. */
export type PaycorV1VeteranStatus = string;

export type PaycorV1WorkLocationAddressType2 = string;

/** WorkLocationJobCosting represents an object that holds information about general ledger work location job costing. */
export type PaycorV1WorkLocationJobCosting = {
	/** Unique identifier of employee Only set for employee level general ledger data */
	employeeId?: string | null;
	/** Unique identifier of the planner (payrun) */
	plannerId?: number | null;
	/** Unique identifier of department Synonymous with OrganizationId */
	departmentId?: string | null;
	/** Numeric code of department Synonymous with OrganizationCode */
	departmentCode?: number | null;
	/** Description of department Synonymous with OrganizationDescription */
	departmentDescription?: string | null;
	/** Unique identifier of work location */
	workLocationId?: number | null;
	/** Human-readable name of the work location, resolved from Snowflake */
	workLocationName?: string | null;
	/** Labor category ID 1 */
	laborCategory1Id?: string | null;
	/** Labor category ID 2 */
	laborCategory2Id?: string | null;
	/** Labor category ID 3 */
	laborCategory3Id?: string | null;
	/** Labor category ID 4 */
	laborCategory4Id?: string | null;
	/** Labor category ID 5 */
	laborCategory5Id?: string | null;
	/** Labor category ID 6 */
	laborCategory6Id?: string | null;
	/** Labor Code 1 ID */
	laborCode1Id?: string | null;
	/** Labor Code 2 ID */
	laborCode2Id?: string | null;
	/** Labor Code 3 ID */
	laborCode3Id?: string | null;
	/** Labor Code 4 ID */
	laborCode4Id?: string | null;
	/** Labor Code 5 ID */
	laborCode5Id?: string | null;
	/** Labor Code 6 ID */
	laborCode6Id?: string | null;
	/** Description of labor code 1 */
	laborCode1Description?: string | null;
	/** Description of labor code 2 */
	laborCode2Description?: string | null;
	/** Description of labor code 3 */
	laborCode3Description?: string | null;
	/** Description of labor code 4 */
	laborCode4Description?: string | null;
	/** Description of labor code 5 */
	laborCode5Description?: string | null;
	/** Description of labor code 6 */
	laborCode6Description?: string | null;
	/** The Account Number */
	accountNumber?: string | null;
	/** The Account Description */
	accountDescription?: string | null;
	/** The Master Account */
	masterAccount?: string | null;
	/** The Item Type */
	itemType?: string | null;
	/** Debit amount on general ledger */
	debitAmount?: number | null;
	/** Credit amount on general ledger */
	creditAmount?: number | null;
	/** Indicates whether the amount is a debit or a credit */
	debitOrCredit?: string | null;
	/** Check Date Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	checkDate?: string | null;
};

/** WorkLocationJobCostingEmployeeData represents an object that holds information about general ledger work location job costing with employee details. */
export type PaycorV1WorkLocationJobCostingEmployeeData = {
	/** Unique identifier of employee Only set for employee level general ledger data */
	employeeId?: string | null;
	/** Unique identifier of the planner (payrun) */
	plannerId?: number | null;
	/** Employee's first name */
	firstName?: string | null;
	/** Employee's last name */
	lastName?: string | null;
	/** Employee's middle name */
	middleName?: string | null;
	/** Unique identifier of department Synonymous with OrganizationId */
	departmentId?: string | null;
	/** Numeric code of department Synonymous with OrganizationCode */
	departmentCode?: number | null;
	/** Description of department Synonymous with OrganizationDescription */
	departmentDescription?: string | null;
	/** Unique identifier of work location */
	workLocationId?: number | null;
	/** Human-readable name of the work location, resolved from Snowflake */
	workLocationName?: string | null;
	/** Labor category ID 1 */
	laborCategory1Id?: string | null;
	/** Labor category ID 2 */
	laborCategory2Id?: string | null;
	/** Labor category ID 3 */
	laborCategory3Id?: string | null;
	/** Labor category ID 4 */
	laborCategory4Id?: string | null;
	/** Labor category ID 5 */
	laborCategory5Id?: string | null;
	/** Labor category ID 6 */
	laborCategory6Id?: string | null;
	/** Labor Code 1 ID */
	laborCode1Id?: string | null;
	/** Labor Code 2 ID */
	laborCode2Id?: string | null;
	/** Labor Code 3 ID */
	laborCode3Id?: string | null;
	/** Labor Code 4 ID */
	laborCode4Id?: string | null;
	/** Labor Code 5 ID */
	laborCode5Id?: string | null;
	/** Labor Code 6 ID */
	laborCode6Id?: string | null;
	/** Description of labor code 1 */
	laborCode1Description?: string | null;
	/** Description of labor code 2 */
	laborCode2Description?: string | null;
	/** Description of labor code 3 */
	laborCode3Description?: string | null;
	/** Description of labor code 4 */
	laborCode4Description?: string | null;
	/** Description of labor code 5 */
	laborCode5Description?: string | null;
	/** Description of labor code 6 */
	laborCode6Description?: string | null;
	/** The Account Number */
	accountNumber?: string | null;
	/** The Account Description */
	accountDescription?: string | null;
	/** The Master Account */
	masterAccount?: string | null;
	/** The Item Type */
	itemType?: string | null;
	/** Debit amount on general ledger */
	debitAmount?: number | null;
	/** Credit amount on general ledger */
	creditAmount?: number | null;
	/** Indicates whether the amount is a debit or a credit */
	debitOrCredit?: string | null;
	/** Check Date Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	checkDate?: string | null;
};

export type PaycorV1WorkLocationPhone = PaycorV1Phone & {
	/** Enumeration of valid work location phone type values. */
	type?: PaycorV1WorkLocationPhoneType | null;
};

export type PaycorV1WorkLocationPhoneType = string;

export type PaycorV1WorkSite = {
	/** Work Site identifier */
	id?: string | null;
	/** Work Site name */
	name?: string | null;
	/** First line of street address information. */
	streetLine1?: string | null;
	/** Additional line of street address information. */
	streetLine2?: string | null;
	/** City in the address. */
	city?: string | null;
	/** State in the address. */
	state?: string | null;
	/** Zip code in the address. */
	zipCode?: string | null;
	/** Country in the address. */
	country?: string | null;
	/** Worksite Phone */
	phoneNumber?: string | null;
};

export type PaycorV2CreateOrUpdateResponse = {
	/** URL to access the resource information about the entity that was created or updated. */
	resourceUrl?: PaycorV2ResourceReference | null;
};

export type PaycorV2CreateOrUpdateResponseExtended =
	PaycorV2CreateOrUpdateResponse & {
		resourceId?: string | null;
	};

/** The Client Department model represents client department information. */
export type PaycorV2Department = {
	/** Unique identifier of the department in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** User defined department code. */
	code?: string | null;
	/** User defined description of the department. */
	description?: string | null;
	/** Unique identifier of the department's parent department in Paycor's system. Value will be NULL for top level departments. Level 2 Departments do not have ParentID's. */
	parentId?: string | null;
	/** The level of the department in the department structure. Level 1 Department is the parent payroll for the pay group. Hence, Level will always be >= 2 for bulk/list api. */
	level?: number | null;
	/** Id of the parent payroll for the pay group. */
	payrollId?: string | null;
	/** Description of the parent payroll for the pay group. */
	payrollDescription?: string | null;
	/** Unique identifier of the legal entity's work location in Paycor's system. Generated by Paycor. */
	workLocationId?: string | null;
	/** Name of the legal entity's work location. */
	workLocationName?: string | null;
	/** Specific details of the custom fields vaues assigned to the department. */
	customFieldValues?: Record<string, string> | null;
};

export type PaycorV2EarningCodeLight = {
	/** Unique identifier of the earning record in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Id of the Legal Entity. */
	legalEntityId?: string | null;
	/** Id of the Tenant. */
	tenantId?: number | null;
	/** Descriptive earning identifier which appears on paychecks. Only set at the legal entity or tenant level. */
	code?: string | null;
	/** Description of the employee earning code. */
	description?: string | null;
	/** Date the employee earning take effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveStartDate?: string | null;
	/** Date the employee earning is no longer in effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveEndDate?: string | null;
};

/** The Email model represents Email information. */
export type PaycorV2Email = {
	/** Enumeration of valid email type values. */
	type?: PaycorV2EmailType | null;
	/** Email Address of the person. */
	emailAddress?: string | null;
};

/** Enumeration of valid Email Type values. */
export type PaycorV2EmailType = string;

export type PaycorV2Employee = PaycorV2EmployeeBase & {
	/** Data including the employee's position of type EmployeePositionData. */
	positionData?: PaycorV2EmployeePositionData | null;
	/** Unique number of the employee in the tenant. Generated by Paycor. */
	employeeNumber?: string | null;
	/** Provides Alpha 2 code for each country that should be used for WorkCountryCode filter. The exceptions are 1) It is USA instead of US for United States and 2) It is UK instead of GB for United Kingdom. */
	workCountryCode?: string | null;
	/** Additional last name of the employee. */
	lastName2?: string | null;
	/** Determines if an employee is paid via Paycor’s payroll system or unpaid. Options: Paid: Default value if left empty or invalid. Unpaid: Only if the client has the “Unpaid Worker” service enabled. Defaults to “Paid” if the service is not enabled. Choose “Unpaid” for third-party paid or volunteer… */
	workerCategory?: string | null;
};

/** The Employee Balance model represents Employee level Balance information for accrual balances. */
export type PaycorV2EmployeeBalance = {
	/** Full name of the employee. */
	employeeName?: string | null;
	/** Customer-assigned friendly unique number of the employee within the Tenant. */
	employeeNumber?: string | null;
	/** Unique identifier of the Employee in Paycor's system. Generated by Paycor. Used for other GET endpoints. */
	employeeId?: string | null;
	/** Employee accrual balances information, for each plan the Employee participates in. */
	typeBalances?: Array<PaycorV2TypeBalance> | null;
};

/** The Employee model represents all Employee related information. Provides links to the Employee's associated Person, Legal Entity, Department, Earning, Deduction, Tax, Direct Deposit, Pay Rate and Custom Field information. */
export type PaycorV2EmployeeBase = {
	/** Unique identifier of the employee in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** First name of the employee. */
	firstName?: string | null;
	/** Middle name of the employee. */
	middleName?: string | null;
	/** Last name of the employee. */
	lastName?: string | null;
	/** Email Information of an employee. */
	email?: PaycorV2Email | null;
	/** Data including the employee's employment dates of type EmploymentDateData. */
	employmentDateData?: PaycorV2EmploymentDateData | null;
	/** Data including the employee's status of type EmployeeStatusData. */
	statusData?: PaycorV2EmployeeStatusData | null;
	/** Data including the employee's work location of type EmployeeWorkLocationData. */
	workLocation?: PaycorV2EmployeeWorkLocationData | null;
	/** URL to access the Earnings resource for employee earnings information. */
	earnings?: PaycorV2ResourceReference | null;
	/** URL to access the Deductions resource for employee deductions information. */
	deductions?: PaycorV2ResourceReference | null;
	/** URL to access the Taxes resource for employee tax information. */
	taxes?: PaycorV2ResourceReference | null;
	/** URL to access the Direct Deposits resource for employee direct deposit information. */
	directDeposits?: PaycorV2ResourceReference | null;
	/** URL to access the PayRates resource for employee pay rate information. */
	payRates?: PaycorV2ResourceReference | null;
	/** URL to access the Legal Entity resource. */
	legalEntity?: PaycorV2ResourceReference | null;
	/** URL to access the Persons resource for employee information. */
	person?: PaycorV2ResourceReference | null;
	/** URL to access the Department resource for information about the employee's department. */
	department?: PaycorV2ResourceReference | null;
};

export type PaycorV2EmployeeEmailType = string;

/** The Employee List model represents information about multiple Employees. Provides link to additional Employee information. */
export type PaycorV2EmployeeList = {
	/** Unique identifier of the employee list record in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Unique number of the employee in a partner's tenant. */
	employeeNumber?: string | null;
	/** First name of the employee. */
	firstName?: string | null;
	/** Middle name of the employee. */
	middleName?: string | null;
	/** Last name of the employee. */
	lastName?: string | null;
	/** URL to access the Employee resource for additional information about the employee. */
	employee?: PaycorV2ResourceReference | null;
};

/** The Employee Position Data model represents the Employee's Position related data. */
export type PaycorV2EmployeePositionData = {
	/** Name of the employee's job title. */
	jobTitle?: string | null;
	/** Code of the employee's job. */
	jobCode?: string | null;
	/** Date the employee position data is no longer in effect. This property will not return values for Active employees Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	effectiveEndDate?: string | null;
	/** Date the employee's current department assignment took effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard, UTC). */
	departmentEffectiveDate?: string | null;
	/** Unique identifier of the pay group in Paycor's system. Generated by Paycor. */
	payGroupId?: string | null;
	/** Employee's Manager's data of type Manager. */
	manager?: PaycorV2Manager | null;
};

export type PaycorV2EmployeeReturnItem = PaycorV2Employee & {
	email?: PaycorV2WorkEmailExample | null;
};

export type PaycorV2EmployeeReturnItem2 = PaycorV2Employee & {
	email?: PaycorV2WorkEmailExample2 | null;
};

/** The Employee Status Data model represents Employee Employment Status information. */
export type PaycorV2EmployeeStatusData = {
	/** Whether employee is full time. */
	isFullTime?: boolean | null;
	/** Enumeration of valid employment status values. */
	status?: PaycorV2EmploymentStatus | null;
	/** Enumeration of valid Fair Labor Standards Act (FLSA) defined type values. */
	flsa?: PaycorV2FlsaType | null;
	/** Enumeration of valid employment type values. */
	type?: PaycorV2EmploymentType | null;
	/** Determines is employee eligible for rehire. */
	eligibleForRehire?: string | null;
	/** The date on which the employee's leave begins. */
	leaveStartDate?: string | null;
	/** The reason for the employee's leave. */
	leaveReason?: string | null;
};

/** The Employee Work Location Data model represents the Employee's Work Location related data. */
export type PaycorV2EmployeeWorkLocationData = {
	/** Unique identifier of the Employee's work location in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Name of the Employee's work location. */
	name?: string | null;
	/** First line of street address information. */
	streetLine1?: string | null;
	/** Address Type of Employee Work Location. */
	type?: PaycorV2WorkLocationAddressType | null;
	/** City in the address. */
	city?: string | null;
	/** County in the address. */
	county?: string | null;
	/** State in the address. */
	state?: string | null;
	/** Zip code in the address. */
	zipCode?: string | null;
	/** Country in the address. */
	country?: string | null;
};

export type PaycorV2EmployeesIdentifyingData = {
	/** First name of the employee. */
	firstName?: string | null;
	/** Last name of the employee. */
	lastName?: string | null;
	/** Social security number of the employee. */
	socialSecurityNumber?: string | null;
	/** Unique identifier of the employee in Paycor's system. Generated by Paycor. */
	employeeId?: string | null;
	/** Unique number of the employee in the client. */
	employeeNumber?: string | null;
	/** Date of birth of the employee. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	birthDate?: string | null;
	/** Employee status. Values are: Active and Inactive */
	status?: PaycorV2EmploymentStatusIdentifyingData | null;
};

/** The Employment Date Data represents the Employee's Employment Date information. */
export type PaycorV2EmploymentDateData = {
	/** Date the employee was hired. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	hireDate?: string | null;
	/** Adjusted hire date is used when the employee's hire date does not accurately reflect benefits eligibility because an employee may have left, been rehired or taken a Leave of Absence. This provides an alternative date for the employee's accruals to be calculated on. Format: YYYY-MM-DDTHH:MM:SSZ… */
	adjustedHireDate?: string | null;
	/** Date the employee was terminated. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	terminationDate?: string | null;
	/** Reason for the employee's termination. */
	terminationReason?: string | null;
	/** Re-hire date of the employee. Terminated employees can be rehired. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	reHireDate?: string | null;
	/** Date on which the calculation of an employee's seniority is based. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
	seniorityDate?: string | null;
};

/** Enumeration of valid Employment Status values. */
export type PaycorV2EmploymentStatus = string;

/** Enumeration of valid Employment Status values. */
export type PaycorV2EmploymentStatusIdentifyingData = string;

/** Enumeration of valid Employment Type values. */
export type PaycorV2EmploymentType = string;

/** Enumeration of valid Types of Fair Labor Standards Act (FLSA) employment values. */
export type PaycorV2FlsaType = string;

/** Employee-specific Payroll Import row for a specific working date range. Includes all Pay-related info. */
export type PaycorV2ImportEarning = {
	/** Department code that the Hours should be paid under. You can use GET Legal Entity Departments to retrieve valid Code values. */
	departmentCode?: number | null;
	/** Employee's earning Code. You can retrieve via Get Employee Earnings endpoints. */
	earningCode?: string | null;
	/** Number of hours that Employee worked. */
	earningHours?: number | null;
	/** Dollar amount that Employee earned. */
	earningAmount?: number | null;
	/** Dollar rate to assign to the earning. */
	earningRate?: number | null;
	/** Start date of TimeCard */
	businessStartDate?: string | null;
	/** End date of TimeCard */
	businessEndDate?: string | null;
	/** The date worked (associated with this earning). Optional. May be used by clients who have Workweek calculation feature enabled or by specific partner integrations. */
	dateWorked?: string | null;
	/** Optional. This allows supplying Labor Codes tied to this earning, used for Job Costing and other functionality. */
	laborCodes?: Array<PaycorV2LaborCode> | null;
	/** Unique identifier of the pay group in Paycor's system. You can retrieve by calling 'Get Pay Groups by Legal Entity ID' */
	payGroupId?: string | null;
	/** Optional, defaults to 1. Indicates which paycheck for this employee the earning will appear on (essentially a sort order for the particular Employee). Use sequential values such as 1, 2, 3... */
	payNumber?: number | null;
	/** Optional. This field allows passing in additional information used by specific partner integrations. */
	clientDefinedValue?: string | null;
};

export type PaycorV2ImportEarningExtended = PaycorV2ImportEarning & {
	/** Unique identifier of the work location in Paycor's system. Generated by Paycor. Optional parameter. */
	workLocationId?: string | null;
};

export type PaycorV2ImportEmployee = {
	/** Unique identifier of the employee in Paycor's system. Generated by Paycor. */
	employeeId?: string | null;
	/** List of Earnings for this Employee. */
	importEarnings?: Array<PaycorV2ImportEarningExtended> | null;
	/** Department to be used when employee is being paid outside of their assigned payroll. All scheduled earnings for this employee will be paid in this department. */
	baseDepartmentCode?: string | null;
};

/** Request body object for importing Payroll data into Paycor's Payroll system (not Time system). */
export type PaycorV2ImportPayrollHours = {
	/** Required freeform field for tracking purposes. You can input your company or application name. */
	integrationVendor?: string | null;
	/** Unique identifier of the transaction to prevent double-posting in Paycor's systems. Please generate a new GUID (using any method) for every API call. Use the same GUID only when you want to replace existing data. */
	processId?: string | null;
	/** List of Employees, with nested lists of Earnings, to import into Paycor's Paygrid system. */
	importEmployees?: Array<PaycorV2ImportEmployee> | null;
};

/** Labor Code (also called Job Code) is used for Job Costing functionality. Note that both Category and Code are required in order to be unique. */
export type PaycorV2LaborCode = {
	/** Job Category (also known as Labor Category) are used to organize Job Codes. This feature is used for Job Costing support, which not all clients will use. Categories must be configured in advance by an HR Admin in Perform. You can use GET Legal Entity Job Categories API to retrieve. */
	category?: string | null;
	/** Job Code is used for Job Costing functionality, to map paid amounts to a project. You can use GET Legal Entity Job Codes APIs to retrieve. This field expects the Code, not the Labor Code Name. Not all clients will use Job Costing. */
	code?: string | null;
};

/** Represents a department associated with a labor code rate. */
export type PaycorV2LaborCodeRateDepartments = {
	/** Unique identifier for the department. */
	departmentUId?: number | null;
	/** Display name of the department. */
	departmentName?: string | null;
};

/** Describes one or more rates rejected for the same reason, linked to their parent labor code item. Multiple rates that share the same Reason and HasOverlaps value are collapsed into a single entry; their 1-based positions within the submitted batch are listed in RowNumbers. */
export type PaycorV2LaborCodeRateFailure = {
	/** The LaborCode of the parent item these rates belong to. */
	laborCode?: string | null;
	/** 1-based row numbers within the rate batch submitted for this labor code. */
	rowNumbers?: Array<number> | null;
	/** True when the rates were rejected due to overlapping date ranges. */
	hasOverlaps?: boolean | null;
	/** Human-readable reason shared by all rows in this entry. */
	reason?: string | null;
};

/** Represents a pay rate for a labor code along with the departments it applies to. */
export type PaycorV2LaborCodeRateWithDepartments = {
	/** Unique identifier for the job code rate. */
	jobCodeRateId?: string | null;
	/** Pay rate value for the labor code. */
	rate?: number | null;
	/** Date when the rate becomes effective. */
	effectiveStartDate?: string | null;
	/** Date when the rate expires. */
	effectiveEndDate?: string | null;
	/** List of departments associated with this rate. */
	departmentList?: Array<PaycorV2LaborCodeRateDepartments> | null;
};

/** The LaborCode model is used to define rules for Employees including minimum and maximum hours, overtime and benefits. */
export type PaycorV2LaborCodeV2 = {
	/** This represents the Labor Category level the Labor Code is associated with. You can find the correlating Labor Category Level by calling GET Labor Categories by Legal Entity ID and matching on the "CategoryLevel" field (available values = 1-6). */
	laborCategoryLevel?: number | null;
	/** The labor code associated with the punch pair. */
	laborCode?: string | null;
	/** The labor code name associated with the punch pair. */
	laborCodeName?: string | null;
};

/** Represents a labor code and its associated pay rates. */
export type PaycorV2LaborCodeWithRates = {
	/** Unique identifier for the labor code. */
	id?: string | null;
	/** Unique identifier for the labor category. */
	laborCategoryId?: string | null;
	/** Display name of the labor code. */
	laborCodeName?: string | null;
	/** Short code identifying the labor code. */
	laborCode?: string | null;
	/** Description of the labor code. */
	laborCodeDescription?: string | null;
	/** Date when the labor code becomes effective. */
	effectiveStartDate?: string | null;
	/** Date when the labor code expires. */
	effectiveEndDate?: string | null;
	/** List of rates associated with this labor code. */
	rates?: Array<PaycorV2LaborCodeRateWithDepartments> | null;
};

/** Returned by the import endpoint when the domain responds HTTP 207 (Multi-Status). The labor code item itself was saved, but one or more of its submitted rates were rejected. Source is null for 207 responses; per-rate failures are listed in FailedRates. */
export type PaycorV2LaborCodeWithRatesImportErrorResponse = {
	/** Unique identifier used to correlate this response with server-side logs. */
	correlationId?: string | null;
	/** HTTP status code as a string (e.g. "207"). */
	status?: string | null;
	/** Short human-readable title describing the partial failure (e.g. "Partial import failure"). */
	title?: string | null;
	/** Detailed message explaining the overall failure reason. */
	detail?: string | null;
	/** Always null for 207 responses. Rate-level failures are reported in FailedRates instead. */
	source?: Record<string, string> | null;
	/** Individual rates that failed inside an otherwise-saved labor code. Null when there are no rate failures. */
	failedRates?: Array<PaycorV2LaborCodeRateFailure> | null;
};

/** The Legal Entity Work Location Address model represents Legal Entity Work Location Address information. */
export type PaycorV2LegalEntityWorkLocationAddress = {
	/** First line of street address information. */
	streetLine1?: string | null;
	/** Additional line of street address information. */
	streetLine2?: string | null;
	/** Suite information in the address. */
	suite?: string | null;
	/** City in the address. */
	city?: string | null;
	/** State in the address. */
	state?: string | null;
	/** Country in the address. */
	country?: string | null;
	/** County in the address. */
	county?: string | null;
	/** Zip code in the address. */
	zipCode?: string | null;
	/** Enumeration of valid legal entity work location address type values. */
	type?: PaycorV2WorkLocationAddressType2 | null;
};

/** Represents a legal entity's work location in Paycor's system, including its core details, addresses, phone numbers, custom field values. This model is typically returned by the API call Get a list of Work Locations for a Legal Entity. */
export type PaycorV2LegalEntityWorkLocationWithCustomFields = {
	/** Unique identifier of the legal entity's work location in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Name of the legal entity's work location. */
	name?: string | null;
	/** A list of legal entity's work location's addresses. */
	addresses?: Array<PaycorV2LegalEntityWorkLocationAddress> | null;
	/** A list of the legal entity's work location's phone numbers. */
	phones?: Array<PaycorV2WorkLocationPhone> | null;
	/** Location Number of the work location. */
	locationNumber?: string | null;
	/** Unique identifier of the work location store. StoreId is used for clients with WOTC Service only, defaults to Worklocation name if not provided. */
	storeId?: string | null;
	/** Flag which determines if work location is FMLA eligible (Family and Medical Leave Act). */
	isFmlaEligible?: boolean | null;
	/** Custom payroll values associated with the work location on the legal entity. Use API 'Get a list of Work Locations for a Legal Entity' to retrieve. */
	payrollCustomValues?: Record<string, string> | null;
};

/** The Manager model represents information about the Employee's Manager. Provides link to the Manager's Employee level information. */
export type PaycorV2Manager = {
	/** Unique identifier of the manager in Paycor's system. Generated by Paycor. */
	id?: string | null;
	/** Employee number of the employee's manager. */
	employeeNumber?: string | null;
	/** URL to access the Employee resource for additional information about the employee's manager. */
	employee?: PaycorV2ResourceReference | null;
};

export type PaycorV2OnboardingEmployeeBase = {
	/** Id of the employee in the onboarding state. */
	onboardingEmployeeId?: string | null;
	/** Id of the legal entity. */
	legalEntityId?: number | null;
	/** First name of the employee in the onboarding state. */
	firstName?: string | null;
	/** Last name of the employee in the onboarding state. */
	lastName?: string | null;
	/** First and last name of the employee in the onboarding state combined. */
	fullName?: string | null;
	/** Email address of the employee in the onboarding state. */
	emailAddress?: string | null;
	/** Date when employee was invited. */
	invitedDate?: string | null;
	/** Indicates if this is invited or manual hiring. */
	hasOnboardingAccess?: boolean | null;
	/** Date when the employee was hired. */
	hireDate?: string | null;
	/** Number of the total steps in the onboarding. */
	stepsTotal?: number | null;
	/** Number of the completed steps in the onboarding. */
	stepsCompleted?: number | null;
	/** Last step that was completed by the employee. */
	lastEmployeeStepCompleted?: number | null;
	/** Date when the last step was completed by employee. */
	lastEmployeeStepCompletedDate?: string | null;
	/** Last step that was completed by the admin. */
	lastAdminStepCompleted?: number | null;
	/** Date when the last step was completed by admin. */
	lastAdminStepCompletedDate?: string | null;
	/** Name of the work location. */
	workLocation?: string | null;
	/** Id of the work location. */
	workLocationId?: string | null;
	/** Full name of the employees manager. */
	manager?: string | null;
	/** Id of the employees manager. */
	managerId?: string | null;
};

export type PaycorV2OnboardingEmployeeV2 = PaycorV2OnboardingEmployeeBase & {
	/** Unique number of the employee. */
	employeeNumber?: string | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV2PagedResultOfDepartment = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV2Department> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV2PagedResultOfEmployeeBalance = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV2EmployeeBalance> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV2PagedResultOfEmployeeList = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV2EmployeeList> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV2PagedResultOfEmployeeReturnItem = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV2EmployeeReturnItem2> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV2PagedResultOfEmployeesIdentifyingData = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV2EmployeesIdentifyingData> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV2PagedResultOfLaborCodeWithRates = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV2LaborCodeWithRates> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV2PagedResultOfLegalEntityWorkLocationWithCustomFields = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV2LegalEntityWorkLocationWithCustomFields> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV2PagedResultOfOnboardingEmployeeV2 = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV2OnboardingEmployeeV2> | null;
};

/** The Paged Result model enables pagination of results if maximum of 100 records per response is exceeded. Additional results can be requested by providing calling the AdditionalResultsUrl endpoint containing the continuation token, or by building your own URL using the provided continuation token. */
export type PaycorV2PagedResultOfTimeCardV4 = {
	/** Whether additional API result records exist on the Paycor system. */
	hasMoreResults?: boolean | null;
	/** Paycor generated token string which may be provided in a subsequent request to release additional records past the maximum. Used when partner is building their own URL. */
	continuationToken?: string | null;
	/** Provides URL to call with the continuation token included for additional results. */
	additionalResultsUrl?: string | null;
	/** List of the API response records. */
	records?: Array<PaycorV2TimeCardV4> | null;
};

/** The Phone model represents Phone information. */
export type PaycorV2Phone = {
	/** Country code for the phone number. */
	countryCode?: string | null;
	/** Area code for the phone number. This property is required if data is passed to the "PhoneNumber" property. */
	areaCode?: string | null;
	/** Local phone number. This property is required if data is passed to the "AreaCode" property. */
	phoneNumber?: string | null;
	/** Enumeration of valid phone type values. */
	type?: PaycorV2PhoneType | null;
	/** International Phone Number is a raw local number that can go beyond 10 digits */
	subscriberNumber?: string | null;
};

/** Enumeration of valid Phone Type values. */
export type PaycorV2PhoneType = string;

/** The Resource Reference model is used to provide URL links to resources. */
export type PaycorV2ResourceReference = {
	/** ID of the resource being referenced. This is generated by Paycor. */
	id?: string | null;
	/** URL to reach the resource being referenced */
	url?: string | null;
};

/** The Timecard model represents Employee level time, punch details,pay rate (GROSSPAY) and associated labor code information. */
export type PaycorV2TimeCardBase = {
	/** Unique identifier of this employee. */
	employeeId?: string | null;
	/** Employee's assigned badge number. */
	badgeNumber?: number | null;
	/** The date when the timecard was created. Format: YYYY-MM-DDTHH:MM:SS */
	displayDate?: string | null;
	/** Date and time when the employee punched in. Format: YYYY-MM-DDTHH:MM:SS */
	punchIn?: string | null;
	/** Date and time when the employee punched out. Format: YYYY-MM-DDTHH:MM:SS */
	punchOut?: string | null;
	/** Amount of hours entered for employee's timecard. */
	hourAmount?: number | null;
	/** Department Code where the Employee worked. */
	departmentCode?: number | null;
	/** Department name where the Employee worked. */
	departmentName?: string | null;
	/** Identifies the type of earning for this timecard. */
	earningCode?: string | null;
	/** Employee's estimated pay for the entire Punch pair.. */
	estimatedGrossPay?: number | null;
	/** List of type LaborCode containing the employee's labor code information. */
	laborCodes?: Array<PaycorV2LaborCodeV2> | null;
	/** Identifies the Effect on Employee Earnings. */
	effectOnEmpEarnings?: string | null;
};

export type PaycorV2TimeCardV4 = PaycorV2TimeCardBase & {
	/** Unique number of the Employee in the Legal Entity. */
	employeeNumber?: string | null;
};

export type PaycorV2TypeBalance = {
	/** Name of the time off plan related to this balance. */
	timeOffPlanName?: string | null;
	/** Unique identifier of the time off plan record in Paycor's system. Generated by Paycor. */
	timeOffTypeId?: string | null;
	/** Abbreviated code of the time off type linked to this plan (admin-configured) */
	timeOffTypeCode?: string | null;
	/** Name of the time off type linked to this plan (admin-configured) */
	timeOffTypeName?: string | null;
	/** Date range this time off balance record covers. */
	activityStartDate?: string | null;
	/** Date range this time off balance record covers. */
	activityEndDate?: string | null;
	/** Current balance (in hours) within this plan and date range, including upcoming approved requests. */
	currentBalance?: number | null;
	/** Total number of hours accrued (earned) within this plan and date range. */
	accruedBalance?: number | null;
	/** Number of hours used (spent) so far within this plan and date range. */
	usedBalance?: number | null;
	/** Scheduled upcoming time off within this plan and date range, in hours. */
	scheduledBalance?: number | null;
	/** Earning information related to this time off plan. */
	defaultEarning?: PaycorV2EarningCodeLight | null;
};

export type PaycorV2WorkEmailExample = PaycorV2Email & {
	type?: PaycorV2EmployeeEmailType | null;
};

export type PaycorV2WorkEmailExample2 = PaycorV2Email & {
	type?: PaycorV2EmployeeEmailType | null;
};

/** Enumeration of valid Type of Work Location Address values. */
export type PaycorV2WorkLocationAddressType = string;

export type PaycorV2WorkLocationAddressType2 = string;

export type PaycorV2WorkLocationPhone = PaycorV2Phone & {
	/** Enumeration of valid work location phone type values. */
	type?: PaycorV2WorkLocationPhoneType | null;
};

export type PaycorV2WorkLocationPhoneType = string;

export type PaycorOperationInputs = {
	'applicantTrackingSystem.create': {
		/** Paycor Legal Entity ID of the legal entity for which you want to create the ATS Candidate */
		legalEntityId: number;
		/** The candidate's job ID */
		jobId: string;
		/** The candidate's Account ID */
		atsAccountId: string;
		/** The candidate's email address */
		email: string;
		/** The candidate's first name */
		firstName: string;
		/** The candidate's last name */
		lastName: string;
		/** The candidate's preferred name */
		preferredName?: string | null;
		/** The candidate's starting hiring stage */
		startingStage?: number | null;
		/** The candidate's starting hiring status */
		startingStatus?: number | null;
		/** The candidate's current hiring stage. Pass "0" for Passive Candidate and "1" for Job Seeker. */
		stage: number;
		/** The candidate's current hiring status. If "0" is passed to "Stage" property, then pass "0" for Recruiting Target, pass "1" for Confidental Resume, pass "2" for Employee Lead, pass "3" for Other, pass "9" for imported data. IF "1" is passed to "Stage" property, then pass "0" for Resume Bank, pass… */
		status: number;
		/** The candidate's originating source */
		source: string;
		/** The candidate's mobile phone number */
		mobilePhone?: string | null;
		/** The candidate's alternate phone number */
		altPhone?: string | null;
		/** The candidate's alternate email address */
		altEmail?: string | null;
		/** The candidate's street address */
		address?: string | null;
		/** The candidate's secondary street address */
		address2?: string | null;
		/** The candidate's city */
		city?: string | null;
		/** The candidate's state or province */
		state?: string | null;
		/** The candidate's zip or postal code */
		postalCode?: string | null;
		/** The candidate's country */
		country?: string | null;
	};
	'applicantTrackingSystem.getCandidates': {
		/** Paycor Legal Entity ID of the legal entity for which you want to get the ATS Candidate */
		legalEntityId: number;
		/** ATS account ID of for which you want to get the ATS Candidate */
		atsAccountId: string;
		/** ATS Job ID of for which you want to get the ATS Candidate */
		atsJobId: string;
		/** ATS Candidate ID */
		atsCandidateId: string;
	};
	'applicantTrackingSystem.getJobs': {
		/** Paycor Legal Entity ID of the legal entity for which you want to get the ATS account job */
		legalEntityId: number;
		/** ATS account ID of for which you want to get the ATS account job */
		atsAccountId: string;
		/** ATS Job ID */
		atsJobId: string;
		/** Options to include more data: All, Hiring managers, Recruiters, Team members, Executives */
		include?: Array<PaycorV1Includes2Input> | null;
	};
	'applicantTrackingSystem.listAccounts': {
		/** Paycor Legal Entity ID of the legal entity for which you want to get the ATS accounts */
		legalEntityId: number;
		continuationToken?: string | null;
	};
	'applicantTrackingSystem.listCandidates': {
		/** Paycor Legal Entity ID of the legal entity for which you want to get the ATS Candidates */
		legalEntityId: number;
		/** ATS Account ID for which you want to get the ATS Candidates */
		atsAccountId: string;
		/** ATS Job ID for which you want to get the ATS Candidates */
		atsJobId: string;
		createdOrModifiedStartDate?: string | null;
		createdOrModifiedEndDate?: string | null;
		continuationToken?: string | null;
	};
	'applicantTrackingSystem.listJobs': {
		/** Paycor Legal Entity ID of the legal entity for which you want to get the ATS account jobs */
		legalEntityId: number;
		/** ATS account ID of for which you want to get the ATS account jobs */
		atsAccountId: string;
		/** Options to include more data: All, Hiring managers, Recruiters, Team members, Executives */
		include?: Array<PaycorV1IncludesInput> | null;
		/** Option to filter jobs based on if they are posted to the careers page */
		postedToCareers?: boolean | null;
		/** Option to filter jobs by status */
		status?: PaycorV1JobStatusInput | null;
		continuationToken?: string | null;
	};
	'businessEntity.create': {
		legalEntityId: number;
		tenantId?: number | null;
		/** The identifier of the business entity type. This is the unique ID for a specific department or work location. */
		entityTypeId?: string | null;
		/** The business entity type. This defines whether the entity is a Department or Work Location. */
		entityType?: number;
		/** The collection of payroll custom field values for the business entity. */
		payrollCustomValues?: Array<PaycorV1PayrollCustomValueRequestInput> | null;
	};
	'businessEntity.getPayrollCustomFieldsValues': {
		legalEntityId: number;
		entityType: number;
		tenantId?: number | null;
		continuationToken?: string | null;
	};
	'businessEntity.getPayrollCustomFieldsValuesForLegalEntity': {
		legalEntityId: number;
		entityTypeId: string;
		entityType: number;
		tenantId?: number | null;
	};
	'employeeBenefitClassification.list': {
		/** ID of employee for whom you want to get Benefit Classification */
		employeeId: string;
	};
	'employeeCertifications.create': {
		/** ID of an Employee for whom you want to add the certification */
		employeeId: string;
		/** Effective date of certification */
		effectiveDate?: string | null;
		/** Expiration date of certification */
		expirationDate?: string | null;
		/** Name of certification */
		certificationName: string;
		/** Number of certification */
		certificationNumber?: string | null;
		/** Name of certification organization */
		certificationOrganizationName?: string | null;
		/** Note on certification */
		notes?: string | null;
	};
	'employeeCertifications.list': {
		/** ID of the employee for which you want to get the certifications */
		employeeId: string;
		continuationToken?: string | null;
	};
	'employeeCertifications.update': {
		/** ID of the employee for which you want to update the certifications */
		employeeId: string;
		/** Number of certification */
		certificationNumber?: string | null;
		/** Id of employee certification */
		employeeCertificationId: string;
		/** Effective date of certification */
		effectiveDate?: string | null;
		/** Expiration date of certification */
		expirationDate?: string | null;
		/** Note on certification */
		notes?: string | null;
	};
	'employeeCustomFields.list': {
		/** ID of the employee for whom you want to get the custom fields */
		employeeId: string;
		/** Token to get the next set of employee custom fields */
		continuationToken?: string | null;
	};
	'employeeCustomFields.update': {
		/** ID of an Employee for whom you want to update the custom field */
		employeeId: string;
		body: Array<PaycorV1EmployeeCustomField2Input>;
	};
	'employeeDeductions.create': {
		/** ID of an Employee for whom you want to add the deduction */
		employeeId: string;
		/** Unique deduction code set at the legal entity or tenant level. */
		code: string;
		/** Specifies whether the deduction should be deducted in a paycheck. */
		onHold?: boolean;
		/** Enumeration of valid employee deduction frequency values. */
		frequency?: PaycorV1PayFrequencyInput;
		/** Enumeration of valid values indicating which pay run should include the employee deduction. */
		includeInPay?: PaycorV1IncludeInPayInput;
		/** The date when the employee deduction will start calculating. The deduction code will calculate for the entire pay period that contains this date. */
		calculateStart?: string | null;
		/** This deduction will not calculate if the date entered is prior to the period start date for the payrun or the Calculate property is not set to True. */
		calculateUntil?: string | null;
		/** Specifies the rate and amount for the employee deduction. */
		amountData?: Array<PaycorV1EmployeeDeductionAmount2Input> | null;
		/** Specifies the limit for the employee deduction. */
		limits?: Array<PaycorV1EmployeeDeductionLimit2Input> | null;
	};
	'employeeDeductions.get': {
		/** ID of an Employee for whom you want to get the deduction. */
		employeeId: string;
		/** ID of the Employee Deduction you want to get. */
		employeeDeductionId: string;
		/** Options to include more data: All, AmountData Data Access required AmountData = View Employee Deduction Amounts */
		include?: Array<PaycorV1Includes3Input> | null;
	};
	'employeeDeductions.list': {
		/** ID of the employee for whom you want to get the deductions */
		employeeId: string;
		/** Options to include more data: All, AmountData Data Access required AmountData = View Employee Deductions Amounts */
		include?: Array<PaycorV1Includes4Input> | null;
		/** Token to get the next set of employee earnings */
		continuationToken?: string | null;
	};
	'employeeDeductions.update': {
		/** ID of an Employee that has the Deduction you wish to update */
		employeeId: string;
		/** The unique identifier of this employee deduction generated in Paycor's system. Used as the Key for Update (PUT) endpoint. */
		id: string;
		/** Enumeration of valid values indicating which pay run should include the employee deduction. */
		includeInPay?: PaycorV1IncludeInPayInput | null;
		/** Enumeration of valid employee deduction frequency values. */
		frequency?: PaycorV1PayFrequencyInput | null;
		/** Specifies whether the deduction should be deducted in a paycheck. Required, defaults to false (meaning it should be deducted). */
		onHold?: boolean | null;
		/** The date when the employee deduction will start calculating. The deduction code will calculate for the entire pay period that contains this date. */
		calculateStart?: string | null;
		/** This deduction will not calculate if the date entered is prior to the period start date for the payrun or the Calculate property is not set to True */
		calculateUntil?: string | null;
		/** Specifies the rate and amount for the employee deduction. */
		amountData?: Array<PaycorV1EmployeeDeductionAmount3Input> | null;
		/** Specifies the limit for the employee deduction. */
		limits?: Array<PaycorV1EmployeeDeductionLimit3Input> | null;
	};
	'employeeDirectDeposits.createDirectDeposits': {
		/** Id of employee for which you want to add Direct Deposits */
		employeeId: string;
		/** Enumeration of valid account type values. This specifies the type of account the employee's direct deposit is destined for. */
		accountType: PaycorV1AccountTypeInput;
		/** The bank account number where the direct deposit is directed. */
		accountNumber?: string | null;
		/** The name associated with the bank account where the direct deposit is directed. */
		accountName?: string | null;
		/** The bank routing number where the direct deposit is directed. */
		routingNumber?: string | null;
		/** Enumeration of valid pay frequency values. If DirectDepositType is Partial, Value is required. If DirectDepositType is Net, Value is required to be EveryPayPeriod. */
		frequency: PaycorV1PayFrequencyInput;
		deductionCode?: string | null;
		/** Enumeration of valid types of direct deposit values. */
		directDepositType?: PaycorV1DirectDepositTypeInput;
		/** Whether any money should be deposited into the direct deposit account. */
		onHold: boolean;
		/** Fixed, recurring dollar amount. */
		amount?: number | null;
		/** Percentage of the paycheck to be deposited into the direct deposit account */
		rate?: number | null;
	};
	'employeeDirectDeposits.createHsaAccounts': {
		/** ID of employee for which you want to add HSA Direct Deposits */
		employeeId: string;
		/** Enumeration of valid account type values. This specifies the type of account the employee's HSA direct deposit is destined for. */
		accountType: PaycorV1AccountTypeInput;
		/** The bank account number where the HSA direct deposit is directed. */
		accountNumber: string;
		/** The bank routing number where the HSA direct deposit is directed. */
		routingNumber?: string | null;
		/** Enumeration of valid pay frequency values. */
		frequency: PaycorV1PayFrequencyInput;
		/** Unique deduction code set at the legal entity or tenant level. */
		deductionCode: string;
		/** Whether any money should be deposited into the HSA direct deposit account. */
		onHold: boolean;
		/** Fixed, recurring dollar amount. */
		amount?: number | null;
		/** Percentage of the paycheck to be deposited into the HSA direct deposit account */
		rate?: number | null;
	};
	'employeeDirectDeposits.get': {
		/** ID of employee for which you want to get Direct Deposits */
		employeeId: string;
		/** ID of an employee direct deposit which you want to retrieve */
		directDepositId: string;
		/** Option to unmask account number if set to true. */
		includeUnmaskedAccountNumber?: boolean;
	};
	'employeeDirectDeposits.listDirectDeposits': {
		/** ID of employee for which you want to get Direct Deposits */
		employeeId: string;
		/** Token to get next set of direct deposits */
		continuationToken?: string | null;
	};
	'employeeDirectDeposits.listHsaAccounts': {
		/** ID of employee for whom you want to get HSA Direct Deposits */
		employeeId: string;
		/** Token to get next set of HSA Direct Deposits */
		continuationToken?: string | null;
	};
	'employeeDirectDeposits.updateDirectDeposits': {
		/** ID of employee for which you want to update Direct Deposit */
		employeeId: string;
		/** Unique identifier of the employee direct deposit in Paycor's system. Generated by Paycor. */
		id: string;
		/** Enumeration of valid account type values. This specifies the type of account the employee's direct deposit is destined for. */
		accountType: PaycorV1AccountTypeInput;
		/** The bank account number where the direct deposit is directed. */
		accountNumber?: string | null;
		/** The name associated with the bank account where the direct deposit is directed. */
		accountName?: string | null;
		/** The bank routing number where the direct deposit is directed. */
		routingNumber?: string | null;
		/** Enumeration of valid pay frequency values. If DirectDepositType is Partial, Value is required. If DirectDepositType is Net, Value is required to be EveryPayPeriod. */
		frequency: PaycorV1PayFrequencyInput;
		/** Enumeration of valid types of direct deposit values. */
		directDepositType?: PaycorV1DirectDepositTypeInput;
		/** Whether any money should be deposited into the direct deposit account. */
		onHold: boolean;
		/** Fixed, recurring dollar amount. */
		amount?: number | null;
		/** Percentage of the paycheck to be deposited into the direct deposit account */
		rate?: number | null;
	};
	'employeeDirectDeposits.updateHsaAccounts': {
		/** ID of employee for which you want to update HSA Direct Deposits */
		employeeId: string;
		/** Unique identifier of the employee hsa direct deposit in Paycor's system. Generated by Paycor. */
		id: string;
		/** Enumeration of valid account type values. This specifies the type of account the employee's HSA direct deposit is destined for. */
		accountType: PaycorV1AccountTypeInput;
		/** The bank account number where the HSA direct deposit is directed. */
		accountNumber?: string | null;
		/** The bank routing number where the HSA direct deposit is directed. */
		routingNumber?: string | null;
		/** Enumeration of valid pay frequency values. */
		frequency: PaycorV1PayFrequencyInput;
		/** Whether any money should be deposited into the HSA direct deposit account. */
		onHold: boolean;
		/** Fixed, recurring dollar amount. */
		amount?: number | null;
		/** Percentage of the paycheck to be deposited into the HSA direct deposit account */
		rate?: number | null;
	};
	'employeeDocuments.list': {
		/** ID of an Employee for whom you want to get the Pay Stubs Document Link */
		employeeId: string;
		/** Date that is earlier or equal to paycheck date */
		startDate: string;
		/** Date that is after or equal to paycheck date */
		endDate: string;
		/** Token to get the next set of Employee Pay Stubs Document Links */
		continuationToken?: string | null;
	};
	'employeeEarnings.create': {
		/** ID of an Employee for whom you want to add an Earning */
		employeeId: string;
		/** Descriptive earning identifier which appears on paychecks. Only set at the legal entity or tenant level. */
		code: string;
		/** Enumeration of valid Pay Frequency values. */
		frequency?: PaycorV1PayFrequencyInput;
		/** Order earnings are calculated based on sequence values. This is needed so earnings dependent on other earnings are calculated in the proper sequence. */
		sequenceNumber?: number | null;
		/** Enumeration of valid values indicating which pay run should include the employee earning. */
		includeInPay?: PaycorV1IncludeInPayInput;
		/** Whether the employee earning should included in a paycheck. This is specified by the 'Calculate' checkbox in the Paycor UI. */
		onHold?: boolean;
		/** This earning will not calculate if the date entered is prior to the period start date for the payrun or the Caluclate property is not set to True Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
		calculateUntil?: string | null;
		/** List of the employee's earning rates, factors and amounts of type EmployeeEarningAmount. */
		amountData: Array<PaycorV1EmployeeEarningAmountInput>;
	};
	'employeeEarnings.get': {
		/** ID of an Employee for whom you want to get the Earning */
		employeeId: string;
		/** ID of an Employee Earning you want to get */
		employeeEarningId: string;
		/** Options to include more data: All, AmountData Data Access required AmountData = View Employee Earning Amounts */
		include?: Array<PaycorV1Includes5Input> | null;
	};
	'employeeEarnings.list': {
		/** ID of an Employee for whom you want to get the Earnings */
		employeeId: string;
		/** Options to include more data: All, AmountData Data Access required AmountData = View Employee Earnings Amounts */
		include?: Array<PaycorV1Includes6Input> | null;
		/** Token to get the next set of Employee Earnings */
		continuationToken?: string | null;
	};
	'employeeEarnings.update': {
		/** ID of an Employee that has the Earning you wish to update */
		employeeId: string;
		/** The unique identifier of this employee earning generated in Paycor's system. */
		id: string;
		/** Descriptive earning identifier which appears on paychecks. Only set at the legal entity or tenant level. */
		code: string;
		/** Enumeration of valid Pay Frequency values. */
		frequency: PaycorV1PayFrequencyInput;
		/** Order earnings are calculated based on sequence values. This is needed so earnings dependent on other earnings are calculated in the proper sequence. */
		sequenceNumber?: number | null;
		/** Enumeration of valid values indicating which pay run should include the employee earning. */
		includeInPay: PaycorV1IncludeInPayInput;
		/** Whether the employee earning should included in a paycheck. This is specified by the 'Calculate' checkbox in the Paycor UI. */
		onHold: boolean;
		/** This earning will not calculate if the date entered is prior to the period start date for the payrun or the Caluclate property is not set to True Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
		calculateUntil?: string | null;
		/** List of the employee's earning rates, factors and amounts of type EmployeeEarningAmount. */
		amountData: Array<PaycorV1EmployeeEarningAmountInput>;
	};
	'employeeEmergencyContact.create': {
		employeeId: string;
		/** First name of the emergency contact. */
		firstName: string;
		/** Middle name of the emergency contact. */
		middleName?: string | null;
		/** Last name of the emergency contact. */
		lastName: string;
		/** Relationship of the emergency contact with the employee. */
		relationship?: PaycorV1RelationshipInput;
		/** Home Phone of the emergency contact. Must be 10 characters. */
		homePhone?: string | null;
		/** Work Phone of the emergency contact. Must be 10 characters. */
		workPhone?: string | null;
		/** Work Phone extension of the emergency contact. */
		workPhoneExtension?: string | null;
		/** Mobile Phone of the emergency contact. Must be 10 characters. */
		mobilePhone?: string | null;
		/** Email Address of the emergency contact. */
		emailAddress?: string | null;
	};
	'employeeHours.get': {
		/** ID of employee for which you want to get hours */
		employeeId: string;
		/** Date range filter, showing which records to return */
		startDate?: string;
		/** Date range filter, showing which records to return */
		endDate?: string;
	};
	'employeeOnboarding.create': {
		/** Legal Entity Id */
		legalEntityId: number;
		/** Email of the user exporting records */
		exportedByEmailAddress?: string | null;
		/** First name of the person. */
		firstName: string;
		/** Last name of the person. */
		lastName: string;
		/** Preferred Name of the Person */
		preferredName?: string | null;
		/** Country in the address. */
		countryCode?: string | null;
		/** Zip code in the address. */
		zip?: string | null;
		/** State in the address. */
		state?: string | null;
		/** City in the address. */
		city?: string | null;
		/** First line of street address information. */
		address1?: string | null;
		/** Additional line of street address information. */
		address2?: string | null;
		/** Mobile phone number. */
		mobilePhone?: string | null;
		/** Home phone number. */
		homePhone?: string | null;
		/** Email Information of the person. */
		homeEmailAddress: string;
		/** Employee's Gender (enumeration) */
		gender?: PaycorV1GenderInput | null;
		/** Employee's Ethnicity (enumeration) */
		ethnicity?: PaycorV1EthnicityTypeInput | null;
		/** Employee's VeteranStatus (enumeration) */
		veteranStatus?: PaycorV1VeteranStatusInput | null;
		/** Date the employement start. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
		startDate?: string;
		/** Name of the Job Title to associate with new hire. */
		jobTitle?: string | null;
		/** Code of the department in Paycor's system. Can be retrieved by calling 'Get Legal Entity Departments by Legal Entity ID' */
		departmentCode?: string | null;
		/** Disabiilty Status of new hire employee (enumeration) */
		disability?: PaycorV1DisabilityStatusInput | null;
		/** Base Salary of new hire employee */
		baseSalary?: number | null;
		/** Salary Frequency of new hire employee */
		salaryFrequency?: string | null;
		/** Worklocation Id of new hire employee */
		workLocationId?: string | null;
		/** This is the name of Onboarding group that is created at client level (this must be acquired via the UI of Paycor at this time). If OnboardingType is “Invite”, then this field is required or else the Onboarding Employee will be set to awaiting invite, if not passed, then the Onboarding Employee… */
		onboardingGroupName?: string | null;
		/** To send automatic invites it needs to be set to ‘Invite’, if no value is set, "Awaiting Invite" will be selected. */
		inviteType?: PaycorV1OnboardingInviteTypeInput;
		/** This is the ID acquired from GET I9 Delegate Users. For this field to be accepted, then InviteType needs to be “Invite” and OnboardingGroupName needs to be passed with a valid Group or else the Onboarding Employee will default to "AwaitingInvite". */
		i9DelegateUserId?: string | null;
		/** Determines if an employee is paid via Paycor’s payroll system or unpaid. Options: Paid: Default value if left empty or invalid. Unpaid: Only if the client has the “Unpaid Worker” service enabled. Defaults to “Paid” if the service is not enabled. Choose “Unpaid” for third-party paid or volunteer… */
		workerType?: PaycorV1WorkerCategoryInput | null;
		/** Determines if an employee is Full Time or Part Time. Values: True: Employee is Full Time. False: Employee is Part Time. Null: Selection can be made later during onboarding. */
		isFullTime?: boolean | null;
		/** The User Id of the person to be notified after a new hire is imported successfully. Must be a valid, active Paycor User Id. User must have a Hiring Role, Limited Hiring Role, or relevant hiring privileges. User must have a valid email and/or phone number if notifications are sent via email or… */
		onboardingNotificationUserId?: string | null;
	};
	'employeeOnboarding.listI9dElegateUsers': {
		/** ID of the legal entity for which you want to get the I9 delegate users */
		legalEntityId: number;
		/** Token to get next set of I9 delegate users records */
		continuationToken?: string | null;
	};
	'employeeOnboarding.listOnboardingNotificationUsers': {
		/** ID of the legal entity for which you want to get Onboarding Notification Users */
		legalEntityId: number;
		/** Token to get next set of Onboarding Notification Users */
		continuationToken?: string | null;
	};
	'employeeOnboarding.listOnboardingemployees': {
		/** ID of the legal entity for which you want to get the employees in the onboarding state */
		legalEntityId: number;
		/** Token to get next set of Onboarding Employee records */
		continuationToken?: string | null;
	};
	'employeePayRates.create': {
		/** ID of the Employee you wish to create the payrate for */
		employeeId: string;
		/** Represents the date that the payrate goes into effect. You can pass in future dates to take effect in future, or today's date to take effect immediately. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
		effectiveStartDate: string;
		/** Date when the employee pay rate is no longer in effect. Default to null. Only pass in a date if the payrate is no longer active. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
		effectiveEndDate?: string | null;
		/** Orders how multiple earnings are calculated. Needed so earnings dependent on other earnings are calculated in the proper sequence. Must be unique and be ascending without gaps (ie 1, 2, 3…). Use GET Payrates to identify existing sequences. */
		sequenceNumber: number;
		/** Employee's rate of pay (in dollars). If Pay Type is Hourly, then Pay Rate is a Per-Hour dollar amount and is required. If Pay Type is Salary, then Pay Rate is a Per-Pay dollar amount, and either Pay Rate or Annual Rate is required. Payrate can't have more than 6 decimal places and can't be negative. */
		payRate?: number | null;
		/** Employee's annual pay amount (in dollars). Only used if Type=Salary. * For Salary Type, AnnualPayRate overrides payRate if passed into API call. The value not provided will be calculated based on Employee's Annual Hours setup on Employee's Profile. * For Hourly Type, this parameter is ignored -… */
		annualPayRate?: number | null;
		/** Required. Brief description of the employee's pay rate. Defaults to "Rate {SequenceNumber}" Must be 20 characters or less */
		description: string;
		/** Whether pay rate is: * Hourly (in which case PayRate will be per-hour) * Salary (in which case PayRate will be per-pay) */
		type?: PaycorV1PayTypeInput;
		/** Reason associated with the employee's pay rate. Optional. */
		reason?: string | null;
		/** Notes associated with the employee's pay rate, which will be displayed on Pay Rate History page. Must be 512 characters or less. Optional. */
		notes?: string | null;
	};
	'employeePayRates.delete': {
		/** ID of an Employee that has the Payrate you wish to delete */
		employeeId: string;
		/** ID of the Payrate you wish to delete */
		payrateId: string;
	};
	'employeePayRates.listPayrates': {
		/** ID of employee for which you want to get payrates */
		employeeId: string;
		/** Token to get next set of payrates */
		continuationToken?: string | null;
	};
	'employeePayRates.listUnpaidPayrates': {
		/** ID of unpaid employee for which you want to get payrates */
		employeeId: string;
	};
	'employeePayRates.update': {
		/** ID of an Employee that has the Payrate you wish to update */
		employeeId: string;
		/** ID of the Payrate you wish to update */
		payrateId: string;
		/** Represents the date that the payrate goes into effect. PUT requires EffectiveStartDate value to be unique for this PayRateId. */
		effectiveStartDate: string;
		/** Orders how multiple earnings are calculated. Needed so earnings dependent on other earnings are calculated in the proper sequence. For PUT, this should match an existing SequenceNumber (retrieved via GET Employee PayRates). */
		sequenceNumber?: number;
		/** Employee's rate of pay (in dollars). If Pay Type is Hourly, then Pay Rate is a Per-Hour dollar amount and is required. If Pay Type is Salary, then Pay Rate is a Per-Pay dollar amount, and either Pay Rate or Annual Rate is required. Payrate can't have more than 6 decimal places and can't be negative. */
		payRate: number;
		/** Employee's annual pay amount (in dollars). Only used if Type=Salary. * For Salary Type, AnnualPayRate overrides payRate if passed into API call. The value not provided will be calculated based on Employee's Annual Hours setup on Employee's Profile. * For Hourly Type, this parameter is ignored -… */
		annualPayRate?: number | null;
		/** Required. Brief description of the employee's pay rate. Defaults to "Rate {SequenceNumber}" Must be 20 characters or less */
		description: string;
		/** Whether pay rate is: * Hourly (in which case PayRate will be per-hour) * Salary (in which case PayRate will be per-pay) */
		type?: PaycorV1PayTypeInput;
		/** Reason associated with the employee's pay rate. Optional. */
		reason?: string | null;
		/** Notes associated with the employee's pay rate, which will be displayed on Pay Rate History page. Must be 512 characters or less. Optional. */
		notes?: string | null;
	};
	'employeePaySchedule.list': {
		/** ID of the Employee for which you want to get the Pay Schedule */
		employeeId: string;
		/** Exact Period Start Date of Pay Schedule, to lookup specific payrun. */
		periodStartDate?: string | null;
		/** Exact Period End Date of Pay Schedule, if you wish to filter - defaults to showing upcoming (future) runs */
		periodEndDate?: string | null;
		/** Token to get the next set of Employee Pay Schedule */
		continuationToken?: string | null;
		/** Options to include more data: Additional Runs */
		include?: Array<PaycorV1Includes8Input> | null;
	};
	'employeePayStubs.get': {
		/** ID of an Employee for whom you want to get the Pay Stubs */
		employeeId: string;
		/** Check Date of latest Pay Stub for YTD data. */
		toCheckDate: string;
		/** Options to include more data: All, Earnings, Taxes, Deductions Data Access required Earnings = View Paystub Earning Information YTD Taxes = View Paystub Tax Information YTD Deductions = View Paystub Deduction Information YTD */
		include?: Array<PaycorV1Includes11Input> | null;
	};
	'employeePayStubs.listPaystubs': {
		/** ID of an Employee for whom you want to get the Pay Stubs */
		employeeId: string;
		/** Check Date of Pay Stubs - required (unless processDate, plannerId, or date range supplied) */
		checkDate?: string | null;
		/** Process Date of Pay Stubs - required (unless checkDate, plannerId, or date range supplied) */
		processDate?: string | null;
		/** ID of the Planner for which you want to get the Pay Stubs. */
		plannerId?: string | null;
		/** Start of the Check Date range (inclusive). Optional; if supplied without endCheckDate returns paystubs on or after this date. */
		startCheckDate?: string | null;
		/** End of the Check Date range (inclusive). Optional; if supplied without startCheckDate returns paystubs on or before this date. */
		endCheckDate?: string | null;
		/** Options to include more data: All, GrossAmount, NetAmount, Earnings, Taxes, Deductions Data Access required GrossAmount = View Paystub Gross Pay Information NetAmount = View Paystub Net Pay Information Earnings = View Paystub Earning Information Taxes = View Paystub Tax Information Deductions =… */
		include?: Array<PaycorV1Includes9Input> | null;
		/** Token to get the next set of Employee Pay Stubs */
		continuationToken?: string | null;
	};
	'employeePayStubs.listPaystubsForLegalEntity': {
		/** ID of a Legal entity for which you want to get the Pay Stubs */
		legalEntityId: number;
		/** Check Date of Pay Stubs - required (unless processDate supplied) */
		checkDate?: string | null;
		/** Process Date of Pay Stubs - required (unless checkDate supplied) */
		processDate?: string | null;
		/** ID of the Planner for which you want to get the Pay Stubs. */
		plannerId?: string | null;
		/** Options to include more data: All, GrossAmount, NetAmount, Earnings, Taxes, Deductions Data Access required GrossAmount = View Paystub Gross Pay Information NetAmount = View Paystub Net Pay Information Earnings = View Paystub Earning Information Taxes = View Paystub Tax Information Deductions =… */
		include?: Array<PaycorV1Includes10Input> | null;
		/** Token to get the next set of Employee Pay Stubs */
		continuationToken?: string | null;
	};
	'employeePayStubs.listPaystubsytd': {
		/** ID of a Legal entity for which you want to get the Pay Stubs */
		legalEntityId: number;
		/** Check Date of latest Pay Stub for YTD data. */
		toCheckDate: string;
		/** Options to include more data: All, Earnings, Taxes, Deductions Data Access required Earnings = View Paystub Earning Information YTD By Legal Entity Taxes = View Paystub Tax Information YTD By Legal Entity Deductions = View Paystub Deduction Information YTD By Legal Entity */
		include?: Array<PaycorV1Includes12Input> | null;
		continuationToken?: string | null;
	};
	'employeePayrollHours.createPayrollHours': {
		/** ID of the Legal Entity for which you want to set employee hours and earnings */
		legalEntityId: number;
		/** If "True" is passed for this query parameter and a matching ProcessID is passed, then the system will fully replace the entire record that was previously added. */
		replaceData?: boolean;
		/** If "True" is passed for this query parameter, then the system will NOT replace any record that was previously added. */
		appendData?: boolean;
		/** Required freeform field for tracking purposes. You can input your company or application name. */
		integrationVendor: string;
		/** Unique identifier of the transaction to prevent double-posting in Paycor's systems. Please generate a new GUID (using any method) for every API call. Use the same GUID only when you want to replace existing data. */
		processId: string;
		/** List of Employees, with nested lists of Earnings, to import into Paycor's Paygrid system. */
		importEmployees: Array<PaycorV2ImportEmployeeInput>;
	};
	'employeePayrollHours.createPayrollHoursForEmployee': {
		/** ID of an Employee for whom you want to add the payroll hours */
		employeeId: string;
		/** Optional field that can be used for tracking purposes. Not required for payroll processing. */
		appId?: string | null;
		/** Required freeform field for tracking purposes. You can input your company or application name. */
		integrationVendor: string;
		/** Unique identifier of the transaction to prevent double-posting in Paycor's systems. Please generate a new GUID (using any method) for every API call. */
		processId: string;
		/** Unique identifier of the Legal Entity in Paycor's system. */
		legalEntityId?: number;
		/** Department code that the Hours should be paid under. You can use GET Legal Entity Departments to retrieve valid Code values. */
		departmentCode: number;
		/** JobCode parameter is not currently used - included for future functionality. */
		jobCode?: string | null;
		/** List of the employee's earning rates, factors and amounts of type EmployeeEarningAmount. */
		timeCardData: Array<PaycorV2TimeCardDataExtendedInput>;
	};
	'employeePayrollHours.list': {
		/** ID of the Legal Entity */
		legalEntityId: number;
		/** Optional Process ID to filter results */
		processId?: string | null;
		/** Optional business start date to filter results */
		businessStartDate?: string | null;
		/** Optional business end date to filter results */
		businessEndDate?: string | null;
	};
	'employeePreProcessedCheckData.get': {
		/** ID of employee for which you want to get Pre-Processed check data */
		employeeId: string;
		/** PlannerID */
		plannerId: string;
	};
	'employeeScheduling.create': {
		/** ID of Legal Entity for which you want to add the Scheduling Shifts */
		legalEntityId: number;
		/** Indicates whether warnings should be ignored */
		ignoreWarnings: boolean;
		/** List od Shifts to be created */
		shifts: Array<PaycorV1SchedulingShiftItemInput>;
	};
	'employeeScheduling.delete': {
		/** Legal Entity ID */
		legalEntityId: number;
		/** Shift ID to delete */
		shiftId: string;
	};
	'employeeScheduling.get': {
		/** ID of the Legal Entity for which you want to get the Scheduling Shift */
		legalEntityId: number;
		/** ID of the Shift you want to get. */
		shiftId: string;
	};
	'employeeScheduling.listSchedulingJobs': {
		/** Legal Entity ID */
		legalEntityId: number;
		continuationToken?: string | null;
	};
	'employeeScheduling.listSchedulingShifts': {
		/** ID of the Legal Entity for which you want to get the Scheduling Shifts. */
		legalEntityId: number;
		/** Scheduling start date time */
		startDate: string;
		/** Scheduling end date time */
		endDate: string;
		continuationToken?: string | null;
	};
	'employeeScheduling.update': {
		/** ID of the Legal Entity for which you want to update the Scheduling Shifts */
		legalEntityId: number;
		/** ID of the Shift you want to update. */
		shiftId: string;
		/** Indicates wheather warnings should be ignored */
		ignoreWarnings: boolean;
		/** Indicates whether shift should be published */
		isPublished: boolean;
		/** Shift's name. */
		title?: string | null;
		/** Unique identifier of the employee associated with the shift. */
		employeeId?: string | null;
		/** Unique identifier of the schedule group associated with the shift. */
		scheduleGroupId: string;
		/** Unique identifier of the job associated with the shift. */
		schedulingJobId: string;
		/** Begin date and time of the shift, in UTC. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
		startDateTime: string;
		/** End date and time of the shift, in UTC. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
		endDateTime: string;
		/** Shift's notes. */
		notes?: string | null;
		/** Unique identifier of the department associated with the shift. */
		departmentId: string;
		/** Unique identifier of the work site associated with the shift. */
		workSiteId?: string | null;
		/** Unique identifier of the activity type associated with the shift. */
		activityTypeId?: string | null;
		/** List of shift's breaks */
		breaks?: Array<PaycorV1SchedulingShiftBreakInput> | null;
		/** ​LaborCodes must either be empty or contain an array of valid LaborCategoryIds and LaborCodeIds. */
		laborCodes?: Array<PaycorV1LaborCode3Input> | null;
		/** Unique identifier of the work location associated with the shift, from the Paycor system. */
		workLocationId?: string | null;
		/** Minutes before shift start when a punch can be tied to this shift. */
		punchStartBuffer?: number | null;
		/** Minutes after shift end when a punch can be tied to this shift. */
		punchEndBuffer?: number | null;
		/** List of unique identifier of the skills associated with the shift, from the Paycor system. */
		skillIds?: Array<string> | null;
		/** List of unique identifier of the certificates associated with the shift, from the Paycor system. */
		certificateIds?: Array<string> | null;
	};
	'employeeTaxes.create': {
		/** ID of an Employee for whom you want to add the tax */
		employeeId: string;
		/** Unique identifier of the legal entity tax in Paycor's system. Generated by Paycor. Retrieve a value by calling "Get Legal Entity Taxes by Legal Entity ID". */
		legalEntityTaxId: string;
		/** Enumeration of valid multi-state tax reciprocity values. */
		reciprocityType?: PaycorV1ReciprocityTypeInput | null;
		/** Filing status code. Retrieve a value by calling "Get Filing Status by Tax Code */
		filingStatus?: string | null;
		/** Effective start date of withholding Retrieve a value by calling "Get Filing Status by Tax Code". */
		withholdingEffectiveStartDate?: string | null;
		/** Withholding block date */
		blockDate?: string | null;
		/** Specifies whether an employee is NonResidentAlien */
		nonResidentAlien?: string | null;
		/** Specifies whether an employee is a probationary employee */
		isProbationaryEmployee?: boolean | null;
		/** Occupational code */
		occupationalCode?: string | null;
		/** Geographic code Required only for UNEAK tax */
		geographicCode?: string | null;
		/** Standard occupational classification Code */
		socCode?: string | null;
		/** Seasonal Code */
		seasonalCode?: string | null;
		/** County Code */
		countyCode?: string | null;
		/** Specifies whether an employee's spouse is employed */
		spouseWork?: string | null;
		/** Dependent insurance eligibility status */
		dependentInsuranceEligible?: string | null;
		/** Dependent insurance eligibility date */
		dependentInsuranceEligibleDate?: string | null;
		/** Birth year */
		applicableBirthyear?: number | null;
		/** How to adjust the employee tax withholding. */
		adjustWithholding?: PaycorV1AdjustWithholdingTypeInput | null;
		/** Fixed, recurring deduction dollar amount. */
		amount?: number | null;
		/** Percentage value used in tax calculation. */
		percentage?: number | null;
		/** National Council on Compensation Insurance (NCCI) Code */
		ncciCode?: string | null;
		/** PA Residence PSD code- political subdivision code */
		psdCode?: string | null;
		/** PA Residence PSD rate */
		psdRate?: number | null;
		/** Whether employee tax should appear on paychecks. */
		onHold?: boolean | null;
		/** Information related to Employee exemptions. */
		exemptions?: PaycorV1EmployeeExemptionsInput | null;
		/** Information related to Employee Tax Credit including Depedent and other Tax Credits. */
		taxCredit?: PaycorV1EmployeeTaxCreditInput | null;
	};
	'employeeTaxes.getFilingStatus': {
		/** You can retrieve a valid Tax Code via Get Legal Entity Taxes by Legal Entity ID */
		taxCode: string;
	};
	'employeeTaxes.getTaxFields': {
		/** You can retrieve a Tax fields by Tax Codes */
		taxCode: string;
	};
	'employeeTaxes.list': {
		/** ID of the employee for whom you want to get the taxes */
		employeeId: string;
		/** Options to include more data: All, TaxCredits Data Access required TaxCredits = View Employee Tax Credits */
		include?: Array<PaycorV1Includes16Input> | null;
		/** Token to get the next set of employee taxes */
		continuationToken?: string | null;
	};
	'employeeTaxes.updateFederalTaxWithholding': {
		/** ID of an Employee for whom you want to update the federal withholding */
		employeeId: string;
		/** Enumeration of valid federal filing status values. */
		filingStatus: PaycorV1FederalFilingStatusInput;
		/** Effective start date of withholding */
		effectiveStartDate: string;
		/** How to adjust the employee tax withholding. */
		adjustWithholding?: PaycorV1AdjustWithholdingTypeInput | null;
		/** Withholding block date */
		blockDate?: string | null;
		/** Fixed, recurring deduction dollar amount. */
		amount?: number | null;
		/** Percentage value used in tax calculation. */
		percentage?: number | null;
		/** Information related to Employee Tax Credit including Depedent and other Tax Credits. */
		taxCredit?: PaycorV1EmployeeFederalTaxCreditInput | null;
		/** Specifies whether an employee is NonResidentAlien */
		isNonResidentAlien?: boolean | null;
	};
	'employeeTaxes.updateTaxes': {
		/** ID of an Employee for whom you want to update the tax */
		employeeId: string;
		/** Unique identifier of the employee tax in Paycor's system. Generated by Paycor. */
		id: string;
		/** Unique identifier of the legal entity tax in Paycor's system. Generated by Paycor. */
		legalEntityTaxId: string;
		/** Enumeration of valid multi-state tax reciprocity values. */
		reciprocityType?: PaycorV1ReciprocityTypeInput | null;
		/** Filing status code. Retrieve a value by calling "Get Filing Status by Tax Code */
		filingStatus?: string | null;
		/** Effective start date of withholding */
		withholdingEffectiveStartDate?: string | null;
		/** Withholding block date */
		blockDate?: string | null;
		/** Specifies whether an employee is NonResidentAlien */
		nonResidentAlien?: string | null;
		/** Specifies whether an employee is a probationary employee */
		isProbationaryEmployee?: boolean | null;
		/** Occupational code */
		occupationalCode?: string | null;
		/** Geographic code Required only for UNEAK tax */
		geographicCode?: string | null;
		/** Standard occupational classification Code */
		socCode?: string | null;
		/** Seasonal Code */
		seasonalCode?: string | null;
		/** County Code */
		countyCode?: string | null;
		/** Specifies whether an employee's spouse is employed */
		spouseWork?: string | null;
		/** Dependent insurance eligibility status */
		dependentInsuranceEligible?: string | null;
		/** Dependent insurance eligibility date */
		dependentInsuranceEligibleDate?: string | null;
		/** Birth year */
		applicableBirthyear?: number | null;
		/** How to adjust the employee tax withholding. */
		adjustWithholding?: PaycorV1AdjustWithholdingTypeInput | null;
		/** Fixed, recurring deduction dollar amount. */
		amount?: number | null;
		/** Percentage value used in tax calculation. */
		percentage?: number | null;
		/** National Council on Compensation Insurance (NCCI) Code */
		ncciCode?: string | null;
		/** PA Residence PSD code- political subdivision code */
		psdCode?: string | null;
		/** PA Residence PSD rate */
		psdRate?: number | null;
		/** Whether employee tax should appear on paychecks. */
		onHold?: boolean | null;
		/** Information related to Employee exemptions. */
		exemptions?: PaycorV1EmployeeExemptionsInput | null;
		/** Information related to Employee Tax Credit including Depedent and other Tax Credits. */
		taxCredit?: PaycorV1EmployeeTaxCreditInput | null;
	};
	'employeeTimeCardHours.listTimeCard': {
		/** ID of employee for which you want to get hours */
		employeeId: string;
		/** Date range filter, showing which records to return */
		startDate?: string;
		/** Date range filter, showing which records to return */
		endDate?: string;
		/** Token to get next set of Employee Time Cards */
		continuationToken?: string | null;
	};
	'employeeTimeCardHours.listTimeCardForLegalEntity': {
		/** ID of legal entity for which you want to get hours */
		legalEntityId: number;
		/** Date range filter, showing which records to return */
		startDate?: string;
		/** Date range filter, showing which records to return */
		endDate?: string;
		/** Token to get next set of Employee Time Cards */
		continuationToken?: string | null;
	};
	'employeeTimeCardPunches.listPunches': {
		/** ID of employee for which you want to get hours */
		employeeId: string;
		/** Date range filter, showing which records to return */
		startDate?: string;
		/** Date range filter, showing which records to return */
		endDate?: string;
		/** Token to get next set of Employee Time Cards. ContinuationToken would be valid only for 24 hours. If a call is made after 24 hours with old continuationToken, no data will be retrieved. */
		continuationToken?: string | null;
	};
	'employeeTimeCardPunches.listPunchesForLegalEntity': {
		/** ID of legal entity for which you want to get hours */
		legalEntityId: number;
		/** Date range filter, showing which records to return */
		startDate: string;
		/** Date range filter, showing which records to return */
		endDate: string;
		/** Token to get next set of Employee Time Cards. ContinuationToken would be valid only for 24 hours. If a call is made after 24 hours with old continuationToken, no data will be retrieved. */
		continuationToken?: string | null;
	};
	'employeeTimeOffAccruals.listTimeoffaccruals': {
		/** ID of an Employee for whom you want to get the Balances */
		employeeId: string;
		/** Token to get the next set of Employee Balances */
		continuationToken?: string | null;
	};
	'employeeTimeOffAccruals.listTimeoffaccrualsForLegalEntity': {
		/** Legal entity ID for which you want to get the balances */
		legalEntityId: number;
		/** Token to get the next set of employee balances */
		continuationToken?: string | null;
	};
	'employeeTimeOffPlanAssignment.create': {
		/** Unique Identifier of the Employee in Paycor's system to which you want to assign Time Off Plans */
		employeeId: string;
		body: Array<PaycorV1EmployeeTimeOffPlanAssignmentInput>;
	};
	'employeeTimeOffPlanAssignment.deleteMany': {
		employeeId: string;
		body: Array<PaycorV1EmployeeTimeOffPlanAssignmentInput>;
	};
	'employeeTimeOffPlanAssignment.list': {
		employeeId: string;
	};
	'employeeTimeOffPlanAssignment.updateStartingBalance': {
		employeeId: string;
		body: Array<PaycorV1EmployeeTimeOffPlanAssignmentInput>;
	};
	'employeeTimeOffPlanAssignment.updateTimeOffPlanAssignment': {
		employeeId: string;
		body: Array<PaycorV1EmployeeTimeOffPlanAssignmentInput>;
	};
	'employees.create': {
		/** Employee's LegalEntityId. */
		legalEntityId: number;
		/** Enumeration of valid name prefix values. */
		prefix?: PaycorV2PrefixInput;
		/** First name of the employee. */
		firstName: string;
		/** Middle name of the employee. */
		middleName?: string | null;
		/** Last name of the employee. */
		lastName: string;
		/** Enumeration of valid name suffix values. */
		suffix?: PaycorV2SuffixInput;
		/** Home Email Information of an employee. */
		homeEmail?: string | null;
		/** Work Email Information of an employee. */
		workEmail?: string | null;
		/** List of type Phone containing phone numbers of the employee. Accepts home, mobile and work phone numbers, upto 1 of each type. Mobile phone is accepted only if home contact is provided. */
		phones?: Array<PaycorV2PhoneInput> | null;
		/** Social security number of the employee. */
		socialSecurityNumber?: string | null;
		/** Date of birth of the employee following the ISO 8601 standard. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
		birthDate?: string | null;
		/** Employee's Gender (enumeration) */
		gender?: PaycorV2GenderInput;
		/** Employee's Ethnicity (enumeration) */
		ethnicity?: PaycorV2EthnicityTypeInput | null;
		/** Employee's Marital Status (enumeration) */
		maritalStatus?: PaycorV2MaritalStatusInput;
		/** The name of the Work Location to associate with new hire. * Must be an existing Work Location. Use API 'GET Legal Entity Work Location by Legal Entity ID' to retrieve a list of valid names. */
		workLocation?: string | null;
		/** Name of the Job Title to associate with new hire. * Must be an existing Job setup on the Tenant. Use API 'GET Tenant Job Titles by TenantId' to retrieve a list of valid names. */
		jobTitle?: string | null;
		/** Date the employee was hired following the ISO 8601 standard. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
		hireDate: string;
		/** Re-hire date of the employee. Terminated employees can be rehired. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
		reHireDate?: string | null;
		/** New hire employee's Status (enumeration) */
		status: PaycorV2EmploymentStatusInput;
		/** Fair Labor Standards Act (FLSA) type value for employee (enumeration) */
		flsa?: PaycorV2FlsaTypeInput;
		/** New hire employee's Employment Type (enumeration) */
		type?: PaycorV2EmploymentTypeInput;
		/** Unique identifier of the manager in Paycor's system. Generated by Paycor. */
		managerEmpId?: string | null;
		/** The description of the paygroup that the employee belongs to. * Must be existing Paygroup. Call GET Pay Groups by LegalEntityID to lookup valid values in the field "PaygroupName". */
		paygroupDescription: string;
		/** The department code that the employee belongs to. * Must be existing Department. Call Get Legal Entity Departments by LegalEntityID to get valid Code value. */
		departmentCode: number;
		/** Veteran Status of new hire employee (enumeration) */
		veteran?: PaycorV2VeteranStatusInput;
		/** Disabiilty Status of new hire employee (enumeration) */
		disability?: PaycorV2DisabilityStatusInput;
		/** Primary address of employee. */
		primaryAddress: PaycorV2GenericAddressInput;
		/** Unique number of the employee in the tenant. Generated by Paycor if not provided. */
		employeeNumber?: string | null;
		/** Define if employee is full time or not. */
		isFullTime?: boolean | null;
	};
	'employees.get': {
		/** ID of the Employee you want to get */
		employeeId: string;
		/** Options to include more data: All, EmploymentDates, Status, Position, WorkLocation Data Access required EmploymentDates = View Employee Employment Dates Status = View Employee Status Position = View Employee Position WorkLocation = View Employee Work Location */
		include?: Array<PaycorV2IncludesInput> | null;
		/** Options to specify which email address to return. Work email type will be returned if none are specified: Home, Work */
		emailType?: PaycorV2EmailTypeOptionsInput | null;
	};
	'employees.list': {
		/** ID of the legal entity for which you want to get employees */
		legalEntityId: number;
		/** Options to include more data: All, EmploymentDates, Status, Position, WorkLocation Data Access required EmploymentDates = View Legal Entity Employees Employment Dates Status = View Legal Entity Employees Status Position = View Legal Entity Employees Position WorkLocation = View Legal Entity… */
		include?: Array<PaycorV2Includes2Input> | null;
		/** Options to specify which email address to return. Work email type will be returned if none are specified: Home, Work */
		emailType?: PaycorV2EmailTypeOptions2Input | null;
		/** Option to filter by employment status. */
		statusFilter?: PaycorV2EmploymentStatusInput;
		/** Option to filter by Employee Number. */
		employeeNumber?: string | null;
		/** Option to filter by Employee Last Name. */
		lastName?: string | null;
		/** Option to filter by Department Code. */
		departmentCode?: number | null;
		/** Option to filter by Work Location Name. */
		workLocationName?: string | null;
		/** Option to filter by Worker Category. */
		workerCategory?: PaycorV2WorkerCategoryInput | null;
		/** Option to filter by Work Country Code. This field only works when using the "Unpaid" WorkerCategory query param, av= https://www.iban.com/country-codes provides Alpha 2 code for each country that should be used for WorkCountryCode filter. The exceptions are 1) It is USA instead of US for United… */
		workCountryCode?: string | null;
		/** Token to get the next set of employees */
		continuationToken?: string | null;
	};
	'employees.listEmployeesIdentifyingData': {
		/** ID of the legal entity for which you want to get employees */
		legalEntityId: number;
		/** Options to filter employees by employment status: Active, Inactive */
		include?: Array<PaycorV2Includes3Input> | null;
		/** Token to get the next set of data */
		continuationToken?: string | null;
	};
	'employees.listTenants': {
		/** ID of the tenant for which you want to get employees */
		tenantId: number;
		/** Option to filter by employment status */
		statusFilter?: PaycorV2EmploymentStatusInput;
		/** Option to filter by Employee Number. This filtering capability is currently non-functional and is expected to be released by mid-January 2025, sorry for the inconvenience at this time. */
		employeeNumber?: string | null;
		/** Option to filter by Employee Last Name. */
		lastName?: string | null;
		/** Option to filter by Department Code. */
		departmentCode?: number | null;
		/** Option to filter by Work Location Name. */
		workLocationName?: string | null;
		/** Option to filter by Job Code. */
		jobCode?: string | null;
		/** Token to get the next set of employees */
		continuationToken?: string | null;
	};
	'employees.updateContact': {
		/** Id of the employee */
		employeeId: string;
		/** Home Email Address of an employee. */
		homeEmail?: string | null;
		/** Work Email Address of an employee. */
		workEmail?: string | null;
		/** List of type Phone containing phone numbers of the employee. Accepts Home, Mobile and Work phone numbers, upto 1 of each type. Only the specific number types passed in will be updated, existing phone numbers will remain unchanged. */
		phones?: Array<PaycorV1PhoneInput> | null;
		/** Primary address of employee. */
		primaryAddress?: PaycorV1GenericAddressInput | null;
	};
	'employees.updateIdentifyingData': {
		/** Id of the employee */
		employeeId: string;
		/** First name of the employee. */
		firstName: string;
		/** Last name of the employee. */
		lastName: string;
		/** Middle name of the employee. */
		middleName?: string | null;
		/** Enumeration of valid name suffix values. */
		suffix: PaycorV1SuffixInput;
		/** Social security number of the employee. */
		socialSecurityNumber: string;
		/** Date of birth of the employee. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
		birthDate: string;
	};
	'employees.updatePayGroup': {
		/** Id of the employee */
		employeeId: string;
		/** ID of the Paygroup for whom you want to get the Pay Schedule. Available via 'GET Legal Entity Pay Groups' */
		payGroupId: string;
	};
	'employees.updatePersonalData': {
		/** Id of the employee */
		employeeId: string;
		/** First name of the employee. */
		firstName?: string | null;
		/** Last name of the employee. */
		lastName?: string | null;
		/** Middle name of the employee. */
		middleName?: string | null;
		/** Enumeration of valid name prefix values. */
		prefix?: PaycorV1PrefixInput | null;
		/** Enumeration of valid name suffix values. */
		suffix?: PaycorV1SuffixInput | null;
		/** Social security number of the employee. */
		socialSecurityNumber?: string | null;
		/** Date of birth of the employee following the ISO 8601 standard. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
		birthDate?: string | null;
		/** Enumeration of valid Gender values. */
		gender?: PaycorV1GenderInput | null;
		/** Veteran Status of employee (enumeration) */
		veteranStatus?: PaycorV1VeteranStatusInput | null;
		/** Disability Status of employee (enumeration) */
		disabilityStatus?: PaycorV1DisabilityStatusInput | null;
		/** Employee's Marital Status (enumeration) */
		maritalStatus?: PaycorV1MaritalStatusInput | null;
		/** Employee's Ethnicity (enumeration) */
		ethnicity?: PaycorV1EthnicityTypeInput | null;
	};
	'employees.updatePosition': {
		/** Id of the employee */
		employeeId: string;
		/** Employee's Employment Type (enumeration) */
		employmentType: PaycorV1EmploymentTypeInput;
		/** The name of the Work Location to associate with Employee. * Must be an existing Work Location. Use API 'GET Legal Entity Work Location by Legal Entity ID' to retrieve a list of valid names. */
		workLocation: string;
		/** Name of the Job Title to associate with Employee. * Must be an existing Job setup on the Tenant. Use API 'GET Tenant Job Titles by TenantId' to retrieve a list of valid names. If null, existing value is retained. */
		jobTitle?: string | null;
		/** Fair Labor Standards Act (FLSA) type value for employee (enumeration) If null, existing value is retained. */
		flsa?: PaycorV1FlsaTypeInput | null;
		/** Unique identifier of Employee in Paycor's system. If null, existing value is retained. */
		managerId?: string | null;
		/** Identifier of Department. If null, existing value is retained. */
		departmentId?: string | null;
		/** Determines if an employee is Full Time or Part Time. Values: true: Employee is Full Time. false: Employee is Part Time. null: Existing value is retained. */
		isFullTime?: boolean | null;
	};
	'employees.updatePositionAndStatus': {
		/** Id of the employee */
		employeeId: string;
		/** Employment Status (only valid value is "Active") */
		employmentStatus: PaycorV1EmploymentStatus2Input;
		/** Re-hire date of the employee. Terminated employees can be rehired. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
		rehireDate: string;
		/** Employee's Employment Type (enumeration) */
		employmentType: PaycorV1EmploymentTypeInput;
		/** The name of the Work Location to associate with Employee. * Must be an existing Work Location, use Legal Entity Work Locations to retrieve a list of valid names. */
		workLocation: string;
		/** Name of the Job Title to associate with Employee. * Must be an existing Job setup on the Tenant. Use API 'GET Tenant Job Titles by TenantId' to retrieve a list of valid names. */
		jobTitle?: string | null;
		/** Fair Labor Standards Act (FLSA) type value for employee (enumeration) */
		flsa?: PaycorV1FlsaTypeInput | null;
		/** Unique identifier of Employee in Paycor's system. * Must be an existing Employee, use the EmployeeID provided from other GET Employee endpoints */
		managerId?: string | null;
		/** Identifier of Department. * Use API 'GET Legal Entity Departments by Legal Entity id' to retrieve a list of valid departments. */
		departmentId?: string | null;
	};
	'employees.updateStatus': {
		/** Id of the employee */
		employeeId: string;
		/** Date at which the employee status update takes effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
		effectiveDate: string;
		/** Enumeration of valid employment status values. */
		employeeStatus: PaycorV1EmploymentStatusInput;
		/** Unique Identifier for Employee Status Reason. All possible Status Reason Values can be found using Get Legal Entity Status Reason values endpoint. */
		employeeStatusReasonId?: string | null;
		/** Determines if an employee is eligible for rehire after termination. This is required when EmployeeStatus is updated to one of these values: Deceased, LaidOff, Resigned, Retired, Terminated. Otherwise optional. */
		eligibleForRehire?: PaycorV1EligibleForRehireInput | null;
		/** Determines if an employee termination is voluntary or not. This is required when EmployeeStatus is updated to one of these values: Deceased, LaidOff, Resigned, Retired, Terminated. Otherwise optional. */
		isVoluntaryByEmployee?: boolean | null;
		/** Notes associated with the employee's status update, which will be stored in Employee's Status History. */
		notes?: string | null;
	};
	'generalLedger.listGeneralledger': {
		/** ID of the legal entity for which you want to get the general ledger items */
		legalEntityId: number;
		/** ID of planner */
		plannerId: string;
		/** Token to get next set of General Ledger records */
		continuationToken?: string | null;
	};
	'generalLedger.listGeneralledgerbydepth': {
		/** ID of the legal entity for which you want to get the general ledger items */
		legalEntityId: number;
		/** ID of planner */
		plannerId: string;
		/** Org-hierarchy depth to filter by (1–99) */
		depth: number;
		/** Token to get next set of General Ledger records */
		continuationToken?: string | null;
	};
	'generalLedger.listGeneralledgerwithemployee': {
		/** ID of the legal entity for which you want to get the general ledger items */
		legalEntityId: number;
		/** ID of planner for which you want to get the general ledger items */
		plannerId: string;
		/** Token to get next set of General Ledger records */
		continuationToken?: string | null;
	};
	'generalLedger.listGeneralledgerwithemployeebydepth': {
		/** ID of the legal entity for which you want to get the general ledger items */
		legalEntityId: number;
		/** ID of planner */
		plannerId: string;
		/** Org-hierarchy depth to filter by (1–99) */
		depth: number;
		/** Token to get next set of General Ledger records */
		continuationToken?: string | null;
	};
	'generalLedgerJobCosting.listGeneralLedgerJobCostingWithEmployee': {
		/** ID of the legal entity for which you want to get the job costing items with employee data */
		legalEntityId: number;
		/** ID of planner */
		plannerId: string;
		/** Token to get next set of Job Costing records. */
		continuationToken?: string | null;
	};
	'generalLedgerJobCosting.listGeneralLedgerWorkLocationJobCostingData': {
		/** ID of the legal entity for which you want to get the work location job costing items */
		legalEntityId: number;
		/** ID of planner */
		plannerId: string;
		/** Token to get next set of Work Location Job Costing records. */
		continuationToken?: string | null;
	};
	'generalLedgerJobCosting.listGeneralLedgerWorkLocationJobCostingWithEmployee': {
		/** ID of the legal entity for which you want to get the work location job costing items with employee details */
		legalEntityId: number;
		/** ID of planner */
		plannerId: string;
		/** Token to get next set of records. */
		continuationToken?: string | null;
	};
	'generalLedgerJobCosting.listLegalEntities': {
		/** ID of the legal entity for which you want to get the job costing items */
		legalEntityId: number;
		/** ID of planner */
		plannerId: string;
		/** Token to get next set of Job Costing records. */
		continuationToken?: string | null;
	};
	'jobTitles.list': {
		/** ID of the Tenant you want to get Job Titles. */
		tenantId: number;
		/** Token to get the next set of Job Titles */
		continuationToken?: string | null;
	};
	'laborCategories.list': {
		/** ID of the Legal Entity for which you want to get labor categories (also known as job categories) */
		legalEntityId: number;
		continuationToken?: string | null;
	};
	'laborCodes.create': {
		/** ID of the Legal Entity for which you want to create Labor Code */
		legalEntityId: number;
		/** Id of the Labor Category */
		laborCategoryId: string;
		/** Unique name of labor code in the labor category */
		laborCodeName: string;
		/** Description of labor code */
		description?: string | null;
		/** textual code of labor code */
		code: string;
		/** Effective start date of labor code */
		effectiveStartDate?: string | null;
		/** Effective end date of labor code */
		effectiveEndDate?: string | null;
	};
	'laborCodes.list': {
		/** ID of the Legal Entity for which you want to get labor codes (also known as job codes) */
		legalEntityId: number;
		continuationToken?: string | null;
	};
	'laborCodes.update': {
		/** ID of the Legal Entity for which you want to update Labor Code */
		legalEntityId: number;
		/** Id of the Labor Code */
		laborCodeId: string;
		/** Unique name of labor code in the labor category */
		laborCodeName?: string | null;
		/** Description of labor code */
		description?: string | null;
		/** textual code of labor code */
		code?: string | null;
		/** Effective start date of labor code */
		effectiveStartDate?: string | null;
		/** Effective end date of labor code */
		effectiveEndDate?: string | null;
	};
	'laborCodesWithRates.create': {
		legalEntityId: number;
		/** Id of an existing labor category item (JobCategoryItemId). Omit or pass Guid.Empty to create a new item; supply a value to update an existing one. */
		id?: string;
		/** The Guid of the labor category this item belongs to (JobCategoryId). Must match an existing labor category for the given ClientId. */
		laborCategoryId?: string;
		/** Display name of the labor code. Must be unique within the labor category. */
		laborCodeName?: string | null;
		/** Short labor code identifier (JobIdentifier). Must be unique within the labor category. */
		laborCode?: string | null;
		/** Optional description of the labor code. */
		laborCodeDescription?: string | null;
		/** Date from which the labor code is effective. Defaults to today when omitted. */
		effectiveStartDate?: string | null;
		/** Date on which the labor code expires. Null means no expiry. Must be greater than or equal to EffectiveStartDate when provided. */
		effectiveEndDate?: string | null;
		/** Zero or more rate records to associate with this labor code item. ClientId, JobCategoryId, and JobCategoryItemId are derived from the parent request and this item — do not supply them on the rate. */
		rates?: Array<PaycorV2LaborCodeRateImportItemInput> | null;
	};
	'laborCodesWithRates.list': {
		/** ID of the Legal Entity for which you want to retrieve Labor Codes With Rates */
		legalEntityId: number;
		/** Token to get the next set of results */
		continuationToken?: string | null;
	};
	'laborProfiles.listLaborcodes': {
		/** ID of the Legal Entity for which you want to get labor codes (also known as job codes) */
		legalEntityId: number;
		/** ID of the Labor Profile for which you want to get labor codes (also known as job codes) */
		laborProfileId: string;
		/** Token to get the next set of results */
		continuationToken?: string | null;
	};
	'laborProfiles.listLaborprofiles': {
		/** ID of an Legal Entity for which you want to get the Labor Profiles */
		legalEntityId: number;
		/** Token to get the next set of results */
		continuationToken?: string | null;
	};
	'legalEntities.getActivatedLegalEntityTenantList': Record<string, never>;
	'legalEntities.getBasiclocationinformation': {
		/** ID of the Legal Entity you want to get (synonymous to Paycor's ClientID) */
		legalEntityId: number;
	};
	'legalEntities.getLegalEntities': {
		/** ID of the Legal Entity you want to get (synonymous to Paycor's ClientID) */
		legalEntityId: number;
		/** Options to include more data: All, BusinessNames Data Access required BusinessNames = View Legal Entity Business Names & Addresses */
		include?: Array<PaycorV1Includes19Input> | null;
	};
	'legalEntities.getSettings': {
		/** The ID of the Legal Entity to check for configured settings. */
		legalEntityId: number;
	};
	'legalEntityActivityTypes.list': {
		/** Legal Entity Id for whom you want to get the Activity Types */
		legalEntityId: number;
		continuationToken?: string | null;
	};
	'legalEntityCertifications.listCertificationOrganizations': {
		/** ID of the Legal Entity for which you want to get the certification organizations */
		legalEntityId: number;
		/** Token to get the next set of certification organizations */
		continuationToken?: string | null;
	};
	'legalEntityCertifications.listCertifications': {
		legalEntityId: number;
		continuationToken?: string | null;
	};
	'legalEntityCustomFields.listForLegalEntities': {
		/** Token to get the next set of results */
		continuationToken?: string | null;
		/** List of Legal Entity IDs for which custom fields are requested. */
		legalEntityIds?: Array<number> | null;
		/** List of custom field names to retrieve for the legal entities. */
		fieldNames?: Array<string> | null;
		/** List that representing custom field values for the legal entities. */
		fieldValues?: Array<Record<string, string>> | null;
	};
	'legalEntityCustomFields.listForLegalEntity': {
		/** Legal entity identifier */
		legalEntityId: number;
		/** Token to get the next set of results */
		continuationToken?: string | null;
		/** Optional filters for narrowing custom field results. */
		filters?: Array<PaycorV1CustomFieldFilterInput> | null;
	};
	'legalEntityDeals.get': {
		/** The Paycor legal entity legalEntityId. */
		legalEntityId: number;
		/** Number of days to look back for closed-won deals (default: 7). */
		closedWonDays?: number;
	};
	'legalEntityDeductions.list': {
		/** ID of the Legal Entity for which you want to get the deductions */
		legalEntityId: number;
		/** Token to get the next set of Legal Entity Deductions */
		continuationToken?: string | null;
	};
	'legalEntityDepartments.create': {
		/** ID of the Legal Entity for which you want to create the Departments With Custom Fields */
		legalEntityId: number;
		/** User defined department code. Only numeric characters are allowed and the limit is 14 characters. */
		code: string;
		/** Id of the parent department (or payroll) under which new department will be created. When creating top level departments, payroll id should be used as parent id */
		parentId: string;
		/** User defined description of the department. */
		description: string;
		/** The ID of the Work Location to associate with new department. * Must be an existing Work Location on the Legal Entity. Use API 'Get a list of Work Locations for a Legal Entity' to retrieve a list of valid IDs. */
		workLocationId?: string | null;
		payrollCustomValues?: Array<PaycorV2PayrollCustomValuesInput> | null;
	};
	'legalEntityDepartments.get': {
		/** ID of the Legal Entity for which you want to get the Departments */
		legalEntityId: number;
		/** ID of the Department */
		departmentId: string;
	};
	'legalEntityDepartments.list': {
		/** ID of the Legal Entity for which you want to get the Departments */
		legalEntityId: number;
		/** Token to get the next set of Legal Entity Departments */
		continuationToken?: string | null;
	};
	'legalEntityDepartments.update': {
		/** ID of the Legal Entity for which you want to update the Department */
		legalEntityId: number;
		/** Unique Identifier of the Department in Paycor's system. */
		departmentId: string;
		/** User defined department code. Only numeric characters are allowed and the limit is 14 characters. */
		code: string;
		/** Id of the parent department (or payroll) under which new department will be created. When updating top level departments, payroll id should be used as parent id */
		parentId: string;
		/** User defined description of the department. */
		description: string;
		/** The ID of the Work Location to associate with new department. * Must be an existing Work Location on the Legal Entity. Use API 'Get a list of Work Locations for a Legal Entity' to retrieve a list of valid IDs. */
		workLocationId?: string | null;
		/** A list of the department's custom field values. */
		payrollCustomValues?: Array<PaycorV2PayrollCustomValuesInput> | null;
	};
	'legalEntityEarnings.list': {
		legalEntityId: number;
		continuationToken?: string | null;
	};
	'legalEntityForecasting.createCalculateddemandforecasting': {
		/** ID of Legal Entity for which you want to add Calculated Demand Forecasting Data */
		legalEntityId: number;
		body: Array<PaycorV1ScheduleCalculatedDemandForecastingInput>;
	};
	'legalEntityForecasting.createCalculatedforecasting': {
		/** ID of Legal Entity for which you want to add Calculated Forecasting Data */
		legalEntityId: number;
		body: Array<PaycorV1ScheduleCalculatedForecasting2Input>;
	};
	'legalEntityForecasting.createForecasting': {
		/** ID of Legal Entity for which you want to add forecasting data */
		legalEntityId: number;
		body: Array<PaycorV1ScheduleForecasting2Input>;
	};
	'legalEntityForecasting.delete': {
		/** ID of Legal Entity for which you want to delete Calculated Demand Forecasting Data */
		legalEntityId: number;
		/** Schedule Group Id for which you want to delete the calculated demand forecasting data */
		scheduleGroupId?: string;
		/** Start date of the range for which forecasting data should be deleted */
		startDate: string;
		/** End date of the range for which forecasting data should be deleted */
		endDate: string;
	};
	'legalEntityForecasting.listCalculatedforecasting': {
		/** ID of the Legal Entity for which you want to get the schedule calculated forecasting data */
		legalEntityId: number;
		/** Date that is earlier or equal to get calculated forecasting data */
		startDate: string;
		/** Date that is after or equal to get calculated forecasting data */
		endDate: string;
		/** Schedule Group Id (optional) for which you want to get the schedule calculated forecasting data */
		scheduleGroupId?: string | null;
		continuationToken?: string | null;
	};
	'legalEntityForecasting.listForecasting': {
		/** ID of the Legal Entity for which you want to get the schedule forecasting data */
		legalEntityId: number;
		/** Date that is earlier or equal to get forecasting data */
		startDate: string;
		/** Date that is after or equal to get forecasting data */
		endDate: string;
		continuationToken?: string | null;
	};
	'legalEntityJobTitles.list': {
		/** ID of the Legal Entity you want to get Job Titles. */
		legalEntityId: number;
		/** Token to get the next set of Job Titles */
		continuationToken?: string | null;
	};
	'legalEntityLocks.get': {
		/** ID of the legal entity for which you want to get the lock details data */
		legalEntityId: number;
		/** Token to get next set of data records. */
		continuationToken?: string | null;
	};
	'legalEntityPayData.list': {
		/** ID of the Legal Entity for which you want to get the Pay Data */
		legalEntityId: number;
		/** ID of an Employee, if you want to filter to paydata from a specific Employee */
		employeeId?: string | null;
		/** Filter Option 1: Date Range, From Check Date of Payrun */
		fromCheckDate?: string | null;
		/** Filter Option 1: Date Range, To Check Date of Payrun */
		toCheckDate?: string | null;
		/** Filter Option 2: Process Date of Payrun */
		processDate?: string | null;
		/** Filter Option 3: ID of the Planner for which you want to get the Pay Data. */
		plannerId?: string | null;
		/** Token to get the next set of Legal Entity Pay Data */
		continuationToken?: string | null;
	};
	'legalEntityPayGroups.list': {
		/** ID of the Legal Entity for which you want to get the Pay Groups */
		legalEntityId: number;
		/** Token to get the next set of Legal Entity Pay Groups */
		continuationToken?: string | null;
	};
	'legalEntityPayRates.list': {
		/** ID of the Legal Entity (synonymous with Paycor's ClientID) */
		legalEntityId: number;
		/** Token to get the next set of pay rates */
		continuationToken?: string | null;
		/** When false (default), all active pay rates are returned, which may include multiple per employee. When true, only the pay rate currently effective for each employee is returned. */
		includeCurrentOnly?: boolean;
	};
	'legalEntityPaySchedule.list': {
		/** ID of the Legal Entity for which you want to get the Pay Schedule */
		legalEntityId: number;
		/** ID of the Paygroup for whom you want to get the Pay Schedule. Available via 'GET Legal Entity Pay Groups' */
		payGroupId?: string;
		/** Acts as a 'start date' filter - looks for Payruns that are in-progress or unpaid as of this date */
		asOfDate?: string;
		/** Acts as an 'end date' filter - looks for Payruns that are in-progress or unpaid until this date */
		untilDate?: string;
		/** Token to get the next set of Legal Entity Pay Schedule */
		continuationToken?: string | null;
	};
	'legalEntityPayrollProcessingData.list': {
		/** ID of the Legal Entity for which you want to get the Pay Groups */
		legalEntityId: number;
		/** Date range filter, From Check Date */
		fromCheckDate: string | null;
		/** Date range filter, To Check Date */
		toCheckDate?: string | null;
		/** Options to include other payruns: "All", "A" = Additional Payruns, "J" = Adjustment Payrun */
		includeOtherPayruns?: Array<PaycorV1Includes20Input> | null;
		/** Token to get the next set of Legal Entity Payroll Processing Data */
		continuationToken?: string | null;
	};
	'legalEntityScheduleGroups.list': {
		/** ID of the Legal Entity you want to get Schedule Groups */
		legalEntityId: number;
		/** A token to get next set of results */
		continuationToken?: string | null;
	};
	'legalEntityServices.get': {
		/** ID of the Legal Entity you want to get (synonymous to Paycor's ClientID) */
		legalEntityId: number;
	};
	'legalEntityStatusReason.list': {
		/** ID of the legal entity for which you want to get the status reasons items */
		legalEntityId: number;
		/** Status category of status reasons. */
		statusCategory: PaycorV1StatusCategory2Input;
	};
	'legalEntityTaxes.list': {
		/** ID of the Legal Entity you want to get (synonymous to Paycor's ClientID) the taxes */
		legalEntityId: number;
		/** Token to get the next set of Legal Entity taxes */
		continuationToken?: string | null;
	};
	'legalEntityTimeData.approveTimeCards': {
		/** ID of the Legal Entity for whose employees you want to approve time cards */
		legalEntityId: number;
		body: Array<PaycorV1EmployeeApprovalInput>;
	};
	'legalEntityTimeData.createHours': {
		/** ID of the Legal Entity for whose employees you want to create hours */
		legalEntityId: number;
		body: Array<PaycorV1EmployeeHourInput>;
	};
	'legalEntityTimeData.createMissedPunchRequests': {
		/** ID of the Legal Entity for whose employees you want to create missed punch requests */
		legalEntityId: number;
		body: Array<PaycorV1MissedPunchRequest3Input>;
	};
	'legalEntityTimeData.createPayItems': {
		/** ID of the Legal Entity for which you want to create the PayItems. */
		legalEntityId: number;
		body: Array<PaycorV1PayItem2Input>;
	};
	'legalEntityTimeData.createPunches': {
		/** ID of the Legal Entity for whose employees you want to create punches */
		legalEntityId: number;
		body: Array<PaycorV1EmployeePunchInput>;
	};
	'legalEntityTimeData.deleteHours': {
		/** ID of the employee for which you want to delete the hours. */
		employeeId: string;
		body: Array<PaycorV1EmployeeHour4Input>;
	};
	'legalEntityTimeData.deletePayItems': {
		/** ID of the employee for which you want to delete the PayItem. */
		employeeId: string;
		body: Array<PaycorV1EmployeePayItemInput>;
	};
	'legalEntityTimeData.deletePunches': {
		/** ID of the employee for which you want to delete the punches. */
		employeeId: string;
		body: Array<PaycorV1EmployeePunch3Input>;
	};
	'legalEntityTimeData.getEmployeePolicyGroupData': {
		/** ID of the Employee for which you want to get the employee policy group data. */
		employeeId: string;
	};
	'legalEntityTimeData.getEmployeePunchProfileData': {
		/** ID of the Employee for which you want to get the employee punch profile data. */
		employeeId: string;
	};
	'legalEntityTimeData.listEmployeeHours': {
		/** ID of the Employee for which you want to get the hours. */
		employeeId: string;
		/** Date that is earlier or equal to get hour data.No timestamp is needed, FORMAT: 2020-09-13 */
		startDate: string;
		/** Date that is after or equal to get hour data.No timestamp is needed, FORMAT: 2020-09-13 */
		endDate: string;
		continuationToken?: string | null;
	};
	'legalEntityTimeData.listEmployeePunches': {
		/** ID of the Employee for which you want to get the punches. */
		employeeId: string;
		/** Date that is earlier or equal to get punch data.No timestamp is needed, FORMAT: 2020-09-13 */
		startDate: string;
		/** Date that is after or equal to get punch data.No timestamp is needed, FORMAT: 2020-09-13 */
		endDate: string;
		continuationToken?: string | null;
	};
	'legalEntityTimeData.listHourErrorLog': {
		/** ID of the Legal Entity for which you want to get the Hour Error log. */
		legalEntityId: number;
		/** ID of the Hour Request Create api failure result. */
		trackingId: string;
		continuationToken?: string | null;
	};
	'legalEntityTimeData.listMissedPunchRequests': {
		/** ID of the Client for which you want to get the missed punches. */
		legalEntityId: number;
		/** Date that is earlier or equal to get punch data.No timestamp is needed, FORMAT: 2020-09-13 */
		startDate: string;
		/** Date that is after or equal to get punch data.No timestamp is needed, FORMAT: 2020-09-13 */
		endDate: string;
		/** Token to get the next set of missed custom punches */
		continuationToken?: string | null;
	};
	'legalEntityTimeData.listPayItemErrorLog': {
		/** ID of the Legal Entity for which you want to get the PayItem error logs. */
		legalEntityId: number;
		/** ID of the Employee PayItem Failure result. */
		trackingId: string;
		continuationToken?: string | null;
	};
	'legalEntityTimeData.listPayItems': {
		/** ID of the Legal Entity for which you want to get the PayItems. */
		legalEntityId: number;
		/** Date that is earlier or equal to get PayItems data. No timestamp is needed, FORMAT: 2020-09-13 */
		startDate: string;
		/** Date that is after or equal to get PayItems data. No timestamp is needed, FORMAT: 2020-09-13 */
		endDate: string;
		/** Token to get next set of Employee PayItems */
		continuationToken?: string | null;
	};
	'legalEntityTimeData.listPunchErrorLog': {
		/** ID of the Legal Entity for which you want to get the Punch Error log. */
		legalEntityId: number;
		/** ID of the Punch Create api failure result. */
		trackingId: string;
		continuationToken?: string | null;
	};
	'legalEntityTimeData.listReasonCodes': {
		/** ID of the Legal Entity for which you want to get the Reason Codes. */
		legalEntityId: number;
		/** Token to get next set of Reason Codes. */
		continuationToken?: string | null;
	};
	'legalEntityTimeData.listTimeCardApprovalErrorLog': {
		legalEntityId: number;
		trackingId: string;
		continuationToken?: string | null;
	};
	'legalEntityTimeData.listUnassignedpunches': {
		/** ID of legal entity for which you want to get unassigned punches */
		legalEntityId: number;
		/** Date range filter, showing which records to return */
		startDate: string;
		/** Date range filter, showing which records to return */
		endDate: string;
		/** Token to get next set of Employee Time Cards. ContinuationToken would be valid only for 24 hours. If a call is made after 24 hours with old continuationToken, no data will be retrieved. */
		continuationToken?: string | null;
	};
	'legalEntityTimeData.resolveMissedPunchRequests': {
		/** ID of the Client for which you want to approve or deny missed punch requests. */
		legalEntityId: number;
		body: Array<PaycorV1MissedPunchRequest2Input>;
	};
	'legalEntityTimeData.unapproveTimeCards': {
		/** ID of the Legal Entity for whose employees you want to unapprove time cards */
		legalEntityId: number;
		body: Array<PaycorV1EmployeeApprovalInput>;
	};
	'legalEntityTimeData.unlockPayPeriod': {
		/** The unique Paycor employee identifier (GUID) of the employee whose pay period should be unlocked. */
		employeeId: string;
		/** Date that is earlier or equal to get pay period data.No timestamp is needed, FORMAT: 2020-09-13 */
		startDate: string;
		/** Date that is after or equal to get pay period data.No timestamp is needed, FORMAT: 2020-09-13 */
		endDate: string;
	};
	'legalEntityTimeData.updateHours': {
		/** ID of the employee for which you want to update the hours. */
		employeeId: string;
		body: Array<PaycorV1EmployeeHour3Input>;
	};
	'legalEntityTimeData.updatePayItems': {
		/** ID of the employee for which you want to update the payItems. */
		employeeId: string;
		body: Array<PaycorV1EmployeePayItem2Input>;
	};
	'legalEntityTimeData.updatePunches': {
		/** ID of the employee for which you want to update the punches. */
		employeeId: string;
		body: Array<PaycorV1EmployeePunch4Input>;
	};
	'legalEntityTimeOffPlans.list': {
		/** ID of an Legal Entity for which you want to get the Time Off Plans */
		legalEntityId: number;
		/** Token to get the next set of results */
		continuationToken?: string | null;
	};
	'legalEntityTimeOffTypes.list': {
		/** ID of an Legal Entity for which you want to get the Time Off Types */
		legalEntityId: number;
		/** Token to get the next set of results */
		continuationToken?: string | null;
	};
	'legalEntityWorkLocations.create': {
		legalEntityId: number;
		/** Use Physical Address as mailing address? */
		addressData?: boolean;
		/** Name of the work location. */
		name: string;
		/** Unique identifier of the work location store. StoreId is used for clients with WOTC Service only, defaults to Worklocation name if not provided. */
		storeId?: string | null;
		/** Flag which determines if work location is FMLA eligible (Family and Medical Leave Act). */
		isFmlaEligible?: boolean | null;
		/** A list of work location's addresses. */
		addresses: Array<PaycorV1WorkLocationAddressInput>;
		/** A list of the work location's phone numbers. */
		phoneNumbers?: Array<PaycorV1WorkLocationPhoneNumberInput> | null;
	};
	'legalEntityWorkLocations.delete': {
		/** ID of the Legal Entity for which you want to delete Work Location */
		legalEntityId: number;
		/** ID of the Work Location */
		workLocationId: string;
	};
	'legalEntityWorkLocations.get': {
		/** ID of the Legal Entity for which you want to get the work location */
		legalEntityId: number;
		/** ID of the Work Location */
		workLocationId: string;
	};
	'legalEntityWorkLocations.list': {
		/** ID of the Legal Entity for which you want to get the work locations */
		legalEntityId: number;
		/** Token to get the next set of work locations */
		continuationToken?: string | null;
	};
	'legalEntityWorkLocations.update': {
		/** ID of the Legal Entity for which you want to get the work locations */
		legalEntityId: number;
		/** Unique identifier of the work location in Paycor's system. Generated by Paycor. */
		id: string;
		/** A list of work location's addresses. */
		addresses?: Array<PaycorV2WorkLocationAddressUpdateInput> | null;
		/** A list of the work location's phone numbers. */
		phoneNumbers?: Array<PaycorV2WorkLocationPhoneNumberInput> | null;
		/** Time zone. */
		timeZone?: string | null;
		/** Is FmlaEligible. */
		isFmlaEligible?: boolean | null;
		/** Is default */
		isDefault?: boolean | null;
		/** A list of the work location's custom fields values. */
		payrollCustomValues?: Array<PaycorV2PayrollCustomValuesInput> | null;
	};
	'legalEntityWorkSites.list': {
		/** ID of the Legal Entity you want to get Work Sites */
		legalEntityId: number;
		/** A token to get next set of results */
		continuationToken?: string | null;
	};
	'managerProfiles.list': {
		/** ID of an Legal Entity for which you want to get the Manager Profiles */
		legalEntityId: number;
		/** Token to get the next set of results */
		continuationToken?: string | null;
	};
	'perkDeductions.createPerkdeduction': {
		/** ID of the legal entity. */
		legalEntityId: number;
		/** Unique deduction code set at the legal entity or tenant level. */
		code?: string | null;
		/** Description of the deduction code. */
		description?: string | null;
		/** Fixed, recurring deduction dollar amount. */
		amount?: number;
		/** Enumeration of valid Perks legal entity deduction frequency values. */
		frequency?: PaycorV1PayFrequencyInput;
		/** Whether legal entity deduction shows up on a W-2 tax form. */
		isOnW2?: boolean;
		/** Whether the Perks legal entity deduction is currently on hold. */
		onHold?: boolean;
		/** Date the Perks legal entity deduction takes effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
		effectiveStartDate?: string;
	};
	'perkDeductions.createPerkdeductionForEmployee': {
		/** ID of the employee. */
		employeeId: string;
		/** Unique deduction code set at the legal entity or tenant level. */
		code: string;
		/** Specifies whether the deduction should be deducted in a paycheck. */
		onHold?: boolean;
		/** Enumeration of valid employee deduction frequency values. */
		frequency?: PaycorV1PayFrequencyInput;
		/** The date when the employee deduction will start calculating. The deduction code will calculate for the entire pay period that contains this date. */
		calculateStart?: string | null;
		/** This deduction will not calculate if the date entered is prior to the period start date for the payrun or the Calculate property is not set to True. */
		calculateUntil?: string | null;
		/** Specifies the amount for the employee perks deduction. */
		amountData?: Array<PaycorV1PerksEmployeeDeductionAmount2Input> | null;
	};
	'perkDeductions.listPerkdeduction': {
		/** ID of the legal entity. */
		legalEntityId: number;
	};
	'perkDeductions.listPerkdeductionForEmployee': {
		/** ID of the employee. */
		employeeId: string;
	};
	'perkDeductions.listPerksPaystubDeductionsByPartner': {
		/** ID of the Planner to constrain results to a single planner. */
		plannerId: string;
	};
	'perkDeductions.listPerksPaystubDeductionsByPartnerForLegalEntity': {
		/** ID of the legal entity. */
		legalEntityId: number;
		/** ID of the planner for which you want to get perks paystub deductions by partner. */
		plannerId: string;
	};
	'perkDeductions.updatePerkdeduction': {
		/** ID of the legal entity. */
		legalEntityId: number;
		/** Unique identifier of the Perks LegalEntity deduction in Paycor's system. Generated by Paycor. */
		id: string;
		/** Unique deduction code set at the legal entity or tenant level. */
		code?: string | null;
		/** Description of the deduction code. */
		description?: string | null;
		/** Fixed, recurring deduction dollar amount. */
		amount?: number;
		/** Enumeration of valid Perks legal entity deduction frequency values. */
		frequency?: PaycorV1PayFrequencyInput;
		/** Whether legal entity deduction shows up on a W-2 tax form. */
		isOnW2?: boolean;
		/** Whether the Perks legal entity deduction is currently on hold. */
		onHold?: boolean;
		/** Date the Perks legal entity deduction takes effect. Format: YYYY-MM-DDTHH:MM:SSZ (ISO-8601 standard) */
		effectiveStartDate?: string;
	};
	'perkDeductions.updatePerkdeductionForEmployee': {
		/** ID of the employee. */
		employeeId: string;
		/** The unique identifier of this employee deduction generated in Paycor's system. Used as the Key for Update (PUT) endpoint. */
		id: string;
		/** Enumeration of valid employee deduction frequency values. */
		frequency?: PaycorV1PayFrequencyInput | null;
		/** Specifies whether the deduction should be deducted in a paycheck. Required, defaults to false (meaning it should be deducted). */
		onHold?: boolean | null;
		/** The date when the employee deduction will start calculating. The deduction code will calculate for the entire pay period that contains this date. */
		calculateStart?: string | null;
		/** This deduction will not calculate if the date entered is prior to the period start date for the payrun or the Calculate property is not set to True */
		calculateUntil?: string | null;
		/** Specifies the amount for the perks employee deduction. */
		amountData?: Array<PaycorV1PerksEmployeeDeductionAmount3Input> | null;
	};
	'personStatusHistory.list': {
		/** ID of the Tenant that the Person is in */
		tenantId: number;
		/** ID of the Person whose status history you want to retrieve */
		personId: string;
		/** Token to get the next set of status history records */
		continuationToken?: string | null;
	};
	'persons.getEmployees': {
		/** EmployeeID linked to the Person you want to get */
		employeeId: string;
		/** Options to include more data: All, Demographic, Benefit, Military, SocialMedia, Addresses, EmployeeAssignments, EmergencyContact, SocialSecurityNumber, Phones Demographic = View Person Demographic Information Benefit = View Person Disability and Tobacco Status Military = View Person Military… */
		include?: Array<PaycorV1Includes22Input> | null;
	};
	'persons.getTenants': {
		/** ID of the Tenant that the Person is in */
		tenantId: number;
		/** ID of the Person you want to get */
		personId: string;
		/** Options to include more data: All, Demographic, Benefit, Military, SocialMedia, Addresses, EmployeeAssignments, EmergencyContact, SocialSecurityNumber, Phones Demographic = View Person Demographic Information Benefit = View Person Disability and Tobacco Status Military = View Person Military… */
		include?: Array<PaycorV1Includes21Input> | null;
	};
	'persons.listLegalEntities': {
		/** ID of the Legal Entity for which you want to get the persons */
		legalEntityId: number;
		/** Options to include more data: All, Demographic, Benefit, Military, SocialMedia, Addresses, EmployeeAssignments, SocialSecurityNumber, Phones Data Access required Demographic = View Person Demographic Information Benefit = View Person Disability and Tobacco Status Military = View Person Military… */
		include?: Array<PaycorV1IncludesListInput> | null;
		/** Token to get the next set of persons */
		continuationToken?: string | null;
		/** Indicates whether to include details of unpaid workers in the response. */
		includeUnpaidWorkersDetails?: boolean;
	};
	'persons.listTenants': {
		/** ID of the Tenant for which you want to get persons */
		tenantId: number;
		/** Token to get the next set of persons */
		continuationToken?: string | null;
	};
	'retirementData.list': {
		/** ID of the legal entity for which you want to get the retirement data */
		legalEntityId: number;
		/** ID of planner */
		plannerId: string;
		/** Token to get next set of Retirement data records. */
		continuationToken?: string | null;
	};
	'tenants.get': {
		/** ID of the Tenant you want to get */
		tenantId: number;
	};
	'tenants.list': {
		/** ID of the Tenant you want to get work locations. */
		tenantId: number;
		/** Token to get the next set of work locations */
		continuationToken?: string | null;
	};
	'timeOffRequests.create': {
		/** ID of Legal Entity for which you want to add the Employee Time Off Requests */
		legalEntityId: number;
		body: Array<PaycorV1EmployeeTimeOffRequest2Input>;
	};
	'timeOffRequests.deleteMany': {
		/** ID of the employee for which you want to delete Time Off Requests. */
		employeeId: string;
		body: Array<PaycorV1EmployeeTimeOffRequest3Input>;
	};
	'timeOffRequests.get': {
		/** ID of the Legal Entity for which you want to get the Timeoff Request. */
		legalEntityId: number;
		/** ID of the Employee Timeoff Request. */
		timeoffRequestId: string;
	};
	'timeOffRequests.listTimeOffRequestsErrorLog': {
		/** ID of the Legal Entity for which you want to get the Timeoff Request Error log. */
		legalEntityId: number;
		/** ID of the Timeoff Request Create api failure result. */
		trackingId: string;
		continuationToken?: string | null;
	};
	'timeOffRequests.listTimeoffrequests': {
		/** ID of the Employee for which you want to get the Time Off Requests. */
		employeeId: string;
		/** Date range filter, showing which records to return. */
		startDate: string;
		/** Date range filter, showing which records to return. */
		endDate: string;
		/** Token to get the next set of results. */
		continuationToken?: string;
	};
	'timeOffRequests.listTimeoffrequestsForLegalEntity': {
		/** ID of the Legal Entity for which you want to get the Time Off Requests. */
		legalEntityId: number;
		/** Date range filter, showing which records to return. */
		startDate: string;
		/** Date range filter, showing which records to return. */
		endDate: string;
		/** Token to get the next set of results. */
		continuationToken?: string | null;
	};
	'timeOffRequests.update': {
		/** ID of the employee for which you want to update Time Off Requests. */
		employeeId: string;
		body: Array<PaycorV1EmployeeTimeOffRequest4Input>;
	};
};

export type PaycorOperationOutputs = {
	'applicantTrackingSystem.create':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'applicantTrackingSystem.getCandidates':
		| PaycorV1AtsCandidate
		| { ok: true; status: number; body?: unknown };
	'applicantTrackingSystem.getJobs':
		| PaycorV1Job
		| { ok: true; status: number; body?: unknown };
	'applicantTrackingSystem.listAccounts':
		| PaycorV1PagedResultOfATSAccount
		| { ok: true; status: number; body?: unknown };
	'applicantTrackingSystem.listCandidates':
		| PaycorV1PagedResultOfAtsCandidate
		| { ok: true; status: number; body?: unknown };
	'applicantTrackingSystem.listJobs':
		| PaycorV1PagedResultOfJob
		| { ok: true; status: number; body?: unknown };
	'businessEntity.create':
		| PaycorV1PayrollCustomFieldsData
		| { ok: true; status: number; body?: unknown };
	'businessEntity.getPayrollCustomFieldsValues':
		| PaycorV1PayrollCustomFieldResponse
		| { ok: true; status: number; body?: unknown };
	'businessEntity.getPayrollCustomFieldsValuesForLegalEntity':
		| PaycorV1PayrollCustomFieldResponse
		| { ok: true; status: number; body?: unknown };
	'employeeBenefitClassification.list':
		| PaycorV1PagedResultOfEmployeeBenefit
		| { ok: true; status: number; body?: unknown };
	'employeeCertifications.create':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeeCertifications.list':
		| PaycorV1PagedResultOfEmployeeCertification
		| { ok: true; status: number; body?: unknown };
	'employeeCertifications.update':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeeCustomFields.list':
		| PaycorV1PagedResultOfEmployeeCustomField
		| { ok: true; status: number; body?: unknown };
	'employeeCustomFields.update':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeeDeductions.create':
		| Array<PaycorV1CreateOrUpdateResponse>
		| { ok: true; status: number; body?: unknown };
	'employeeDeductions.get':
		| PaycorV1EmployeeDeduction
		| { ok: true; status: number; body?: unknown };
	'employeeDeductions.list':
		| PaycorV1PagedResultOfEmployeeDeduction
		| { ok: true; status: number; body?: unknown };
	'employeeDeductions.update':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeeDirectDeposits.createDirectDeposits':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeeDirectDeposits.createHsaAccounts':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeeDirectDeposits.get':
		| PaycorV1EmployeeDirectDeposit
		| { ok: true; status: number; body?: unknown };
	'employeeDirectDeposits.listDirectDeposits':
		| PaycorV1PagedResultOfEmployeeDirectDeposit
		| { ok: true; status: number; body?: unknown };
	'employeeDirectDeposits.listHsaAccounts':
		| PaycorV1PagedResultOfEmployeeDirectDeposit
		| { ok: true; status: number; body?: unknown };
	'employeeDirectDeposits.updateDirectDeposits':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeeDirectDeposits.updateHsaAccounts':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeeDocuments.list':
		| PaycorV1PagedResultOfPayStubFile
		| { ok: true; status: number; body?: unknown };
	'employeeEarnings.create':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeeEarnings.get':
		| PaycorV1EmployeeEarning
		| { ok: true; status: number; body?: unknown };
	'employeeEarnings.list':
		| PaycorV1PagedResultOfEmployeeEarning
		| { ok: true; status: number; body?: unknown };
	'employeeEarnings.update':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeeEmergencyContact.create':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeeHours.get':
		| PaycorV1EmployeeTimeCard
		| { ok: true; status: number; body?: unknown };
	'employeeOnboarding.create':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeeOnboarding.listI9dElegateUsers':
		| PaycorV1PagedResultOfI9OnboardingDelegateUsers
		| { ok: true; status: number; body?: unknown };
	'employeeOnboarding.listOnboardingNotificationUsers':
		| PaycorV1PagedResultOfOnboardingNotificationUser
		| { ok: true; status: number; body?: unknown };
	'employeeOnboarding.listOnboardingemployees':
		| PaycorV2PagedResultOfOnboardingEmployeeV2
		| { ok: true; status: number; body?: unknown };
	'employeePayRates.create':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeePayRates.delete':
		| PaycorJsonValue
		| { ok: true; status: number; body?: unknown };
	'employeePayRates.listPayrates':
		| PaycorV1PagedResultOfEmployeePayRate
		| { ok: true; status: number; body?: unknown };
	'employeePayRates.listUnpaidPayrates':
		| PaycorV1PagedResultOfUnpaidEmployeePayRate
		| { ok: true; status: number; body?: unknown };
	'employeePayRates.update':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeePaySchedule.list':
		| PaycorV1PagedResultOfPayPeriod
		| { ok: true; status: number; body?: unknown };
	'employeePayStubs.get':
		| PaycorV1EmployeePayStubHistory
		| { ok: true; status: number; body?: unknown };
	'employeePayStubs.listPaystubs':
		| PaycorV1PagedResultOfPayStub
		| { ok: true; status: number; body?: unknown };
	'employeePayStubs.listPaystubsForLegalEntity':
		| PaycorV1PagedResultOfPayStub2
		| { ok: true; status: number; body?: unknown };
	'employeePayStubs.listPaystubsytd':
		| PaycorV1PagedResultOfEmployeePayStubHistory
		| { ok: true; status: number; body?: unknown };
	'employeePayrollHours.createPayrollHours':
		| PaycorJsonValue
		| { ok: true; status: number; body?: unknown };
	'employeePayrollHours.createPayrollHoursForEmployee':
		| PaycorJsonValue
		| { ok: true; status: number; body?: unknown };
	'employeePayrollHours.list':
		| Array<PaycorV2ImportPayrollHours>
		| { ok: true; status: number; body?: unknown };
	'employeePreProcessedCheckData.get':
		| PaycorV1PayCheckData
		| { ok: true; status: number; body?: unknown };
	'employeeScheduling.create':
		| PaycorV1CreateSchedulingShiftsResponse
		| { ok: true; status: number; body?: unknown };
	'employeeScheduling.delete':
		| (PaycorJsonValue | { ok: true; status: number; body?: unknown })
		| {
				/** Paycor accepted the call; it answered with no body. */ success: true;
		  };
	'employeeScheduling.get':
		| PaycorV1SchedulingShift
		| { ok: true; status: number; body?: unknown };
	'employeeScheduling.listSchedulingJobs':
		| PaycorV1PagedResultOfSchedulingJob
		| { ok: true; status: number; body?: unknown };
	'employeeScheduling.listSchedulingShifts':
		| PaycorV1PagedResultOfSchedulingShift
		| { ok: true; status: number; body?: unknown };
	'employeeScheduling.update':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeeTaxes.create':
		| Array<PaycorV1CreateOrUpdateResponse>
		| { ok: true; status: number; body?: unknown };
	'employeeTaxes.getFilingStatus':
		| PaycorV1FilingStatus
		| { ok: true; status: number; body?: unknown };
	'employeeTaxes.getTaxFields':
		| PaycorV1GlobalTaxForm
		| { ok: true; status: number; body?: unknown };
	'employeeTaxes.list':
		| PaycorV1PagedResultOfEmployeeTax
		| { ok: true; status: number; body?: unknown };
	'employeeTaxes.updateFederalTaxWithholding':
		| Array<PaycorV1CreateOrUpdateResponse>
		| { ok: true; status: number; body?: unknown };
	'employeeTaxes.updateTaxes':
		| Array<PaycorV1CreateOrUpdateResponse>
		| { ok: true; status: number; body?: unknown };
	'employeeTimeCardHours.listTimeCard':
		| PaycorV1PagedResultOfTimeCardv2
		| { ok: true; status: number; body?: unknown };
	'employeeTimeCardHours.listTimeCardForLegalEntity':
		| PaycorV1PagedResultOfTimeCardv2
		| { ok: true; status: number; body?: unknown };
	'employeeTimeCardPunches.listPunches':
		| PaycorV2PagedResultOfTimeCardV4
		| { ok: true; status: number; body?: unknown };
	'employeeTimeCardPunches.listPunchesForLegalEntity':
		| PaycorV2PagedResultOfTimeCardV4
		| { ok: true; status: number; body?: unknown };
	'employeeTimeOffAccruals.listTimeoffaccruals':
		| PaycorV2PagedResultOfEmployeeBalance
		| { ok: true; status: number; body?: unknown };
	'employeeTimeOffAccruals.listTimeoffaccrualsForLegalEntity':
		| PaycorV2PagedResultOfEmployeeBalance
		| { ok: true; status: number; body?: unknown };
	'employeeTimeOffPlanAssignment.create':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeeTimeOffPlanAssignment.deleteMany':
		| (
				| PaycorV1CreateOrUpdateResponse
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Paycor accepted the call; it answered with no body. */ success: true;
		  };
	'employeeTimeOffPlanAssignment.list':
		| Array<PaycorV1EmployeePlanDetails>
		| { ok: true; status: number; body?: unknown };
	'employeeTimeOffPlanAssignment.updateStartingBalance':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employeeTimeOffPlanAssignment.updateTimeOffPlanAssignment':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employees.create':
		| PaycorV2CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employees.get':
		| PaycorV2EmployeeReturnItem
		| { ok: true; status: number; body?: unknown };
	'employees.list':
		| PaycorV2PagedResultOfEmployeeReturnItem
		| { ok: true; status: number; body?: unknown };
	'employees.listEmployeesIdentifyingData':
		| PaycorV2PagedResultOfEmployeesIdentifyingData
		| { ok: true; status: number; body?: unknown };
	'employees.listTenants':
		| PaycorV2PagedResultOfEmployeeList
		| { ok: true; status: number; body?: unknown };
	'employees.updateContact':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employees.updateIdentifyingData':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employees.updatePayGroup':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employees.updatePersonalData':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employees.updatePosition':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employees.updatePositionAndStatus':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'employees.updateStatus':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'generalLedger.listGeneralledger':
		| PaycorV1PagedResultOfGeneralLedger
		| { ok: true; status: number; body?: unknown };
	'generalLedger.listGeneralledgerbydepth':
		| PaycorV1PagedResultOfGeneralLedger
		| { ok: true; status: number; body?: unknown };
	'generalLedger.listGeneralledgerwithemployee':
		| PaycorV1PagedResultOfEmployeeData
		| { ok: true; status: number; body?: unknown };
	'generalLedger.listGeneralledgerwithemployeebydepth':
		| PaycorV1PagedResultOfEmployeeData
		| { ok: true; status: number; body?: unknown };
	'generalLedgerJobCosting.listGeneralLedgerJobCostingWithEmployee':
		| PaycorV1PagedResultOfJobCostingEmployeeData
		| { ok: true; status: number; body?: unknown };
	'generalLedgerJobCosting.listGeneralLedgerWorkLocationJobCostingData':
		| PaycorV1PagedResultOfWorkLocationJobCosting
		| { ok: true; status: number; body?: unknown };
	'generalLedgerJobCosting.listGeneralLedgerWorkLocationJobCostingWithEmployee':
		| PaycorV1PagedResultOfWorkLocationJobCostingEmployeeData
		| { ok: true; status: number; body?: unknown };
	'generalLedgerJobCosting.listLegalEntities':
		| PaycorV1PagedResultOfJobCosting
		| { ok: true; status: number; body?: unknown };
	'jobTitles.list':
		| PaycorV1PagedResultOfTenantJobTitle
		| { ok: true; status: number; body?: unknown };
	'laborCategories.list':
		| PaycorV1PagedResultOfLaborCategories
		| { ok: true; status: number; body?: unknown };
	'laborCodes.create':
		| PaycorV2CreateOrUpdateResponseExtended
		| { ok: true; status: number; body?: unknown };
	'laborCodes.list':
		| PaycorV1PagedResultOfLaborCode
		| { ok: true; status: number; body?: unknown };
	'laborCodes.update':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'laborCodesWithRates.create':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: PaycorJsonValue | null;
				  }
				| PaycorV2LaborCodeWithRatesImportErrorResponse
		  )
		| { ok: true; status: number; body?: unknown };
	'laborCodesWithRates.list':
		| PaycorV2PagedResultOfLaborCodeWithRates
		| { ok: true; status: number; body?: unknown };
	'laborProfiles.listLaborcodes':
		| PaycorV1PagedResultOfLaborCode
		| { ok: true; status: number; body?: unknown };
	'laborProfiles.listLaborprofiles':
		| PaycorV1PagedResultOfLaborProfile
		| { ok: true; status: number; body?: unknown };
	'legalEntities.getActivatedLegalEntityTenantList':
		| PaycorV1UserInfo
		| { ok: true; status: number; body?: unknown };
	'legalEntities.getBasiclocationinformation':
		| PaycorV1LegalEntityBasicLocationInfo
		| { ok: true; status: number; body?: unknown };
	'legalEntities.getLegalEntities':
		| PaycorV1LegalEntity
		| { ok: true; status: number; body?: unknown };
	'legalEntities.getSettings':
		| PaycorV1LegalEntitySettings
		| { ok: true; status: number; body?: unknown };
	'legalEntityActivityTypes.list':
		| PaycorV1PagedResultOfActivityType
		| { ok: true; status: number; body?: unknown };
	'legalEntityCertifications.listCertificationOrganizations':
		| PaycorV1PagedResultOfTenantCertificationOrganization
		| { ok: true; status: number; body?: unknown };
	'legalEntityCertifications.listCertifications':
		| PaycorV1PagedResultOfTenantCertification
		| { ok: true; status: number; body?: unknown };
	'legalEntityCustomFields.listForLegalEntities':
		| PaycorV1PagedResultOfLegalEntityCustomFieldValues
		| { ok: true; status: number; body?: unknown };
	'legalEntityCustomFields.listForLegalEntity':
		| PaycorV1PagedResultOfEmployeeCustomFieldBase
		| { ok: true; status: number; body?: unknown };
	'legalEntityDeals.get':
		| PaycorV1DealsResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityDeductions.list':
		| PaycorV1PagedResultOfLegalEntityDeduction
		| { ok: true; status: number; body?: unknown };
	'legalEntityDepartments.create':
		| PaycorV2CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityDepartments.get':
		| PaycorV2Department
		| { ok: true; status: number; body?: unknown };
	'legalEntityDepartments.list':
		| PaycorV2PagedResultOfDepartment
		| { ok: true; status: number; body?: unknown };
	'legalEntityDepartments.update':
		| PaycorV2PagedResultOfDepartment
		| { ok: true; status: number; body?: unknown };
	'legalEntityEarnings.list':
		| PaycorV1PagedResultOfLegalEntityEarning
		| { ok: true; status: number; body?: unknown };
	'legalEntityForecasting.createCalculateddemandforecasting':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityForecasting.createCalculatedforecasting':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityForecasting.createForecasting':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityForecasting.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: PaycorJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Paycor accepted the call; it answered with no body. */ success: true;
		  };
	'legalEntityForecasting.listCalculatedforecasting':
		| PaycorV1PagedResultOfScheduleCalculatedForecasting
		| { ok: true; status: number; body?: unknown };
	'legalEntityForecasting.listForecasting':
		| PaycorV1PagedResultOfScheduleForecasting
		| { ok: true; status: number; body?: unknown };
	'legalEntityJobTitles.list':
		| PaycorV1PagedResultOfTenantJobTitle
		| { ok: true; status: number; body?: unknown };
	'legalEntityLocks.get':
		| PaycorV1LegalEntityLockedDetails
		| { ok: true; status: number; body?: unknown };
	'legalEntityPayData.list':
		| PaycorV1PagedResultOfLegalEntityPayData
		| { ok: true; status: number; body?: unknown };
	'legalEntityPayGroups.list':
		| PaycorV1PagedResultOfPayGroup
		| { ok: true; status: number; body?: unknown };
	'legalEntityPayRates.list':
		| PaycorV1PagedResultOfLegalEntityPayRate
		| { ok: true; status: number; body?: unknown };
	'legalEntityPaySchedule.list':
		| PaycorV1PagedResultOfPayPeriod
		| { ok: true; status: number; body?: unknown };
	'legalEntityPayrollProcessingData.list':
		| PaycorV1PagedResultOfPayPeriod2
		| { ok: true; status: number; body?: unknown };
	'legalEntityScheduleGroups.list':
		| PaycorV1PagedResultOfScheduleGroup
		| { ok: true; status: number; body?: unknown };
	'legalEntityServices.get':
		| PaycorV1Services
		| { ok: true; status: number; body?: unknown };
	'legalEntityStatusReason.list':
		| Array<PaycorV1StatusReason>
		| { ok: true; status: number; body?: unknown };
	'legalEntityTaxes.list':
		| PaycorV1PagedResultOfLegalEntityTax
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.approveTimeCards':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.createHours':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.createMissedPunchRequests':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.createPayItems':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.createPunches':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.deleteHours':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.deletePayItems':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.deletePunches':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.getEmployeePolicyGroupData':
		| PaycorV1PolicyGroup
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.getEmployeePunchProfileData':
		| PaycorV1EmployeePunchProfileData
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.listEmployeeHours':
		| Array<PaycorV1EmployeeHour2>
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.listEmployeePunches':
		| Array<PaycorV1EmployeePunch2>
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.listHourErrorLog':
		| PaycorV1PagedResultOfHourErrorLog
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.listMissedPunchRequests':
		| PaycorV1PagedResultOfMissedPunchRequest
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.listPayItemErrorLog':
		| PaycorV1PagedResultOfPayItemErrorLog
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.listPayItems':
		| PaycorV1PagedResultOfPayItem
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.listPunchErrorLog':
		| PaycorV1PagedResultOfPunchErrorLog
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.listReasonCodes':
		| PaycorV1PagedResultOfReasonCode
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.listTimeCardApprovalErrorLog':
		| PaycorV1PagedResultOfTimeCardApprovalErrorLog
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.listUnassignedpunches':
		| PaycorV1PagedResultOfUnassignedTimeCardPunch
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.resolveMissedPunchRequests':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.unapproveTimeCards':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.unlockPayPeriod':
		| PaycorV1EmployeeRetroPayPeriodUnlockResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.updateHours':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.updatePayItems':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeData.updatePunches':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeOffPlans.list':
		| PaycorV1PagedResultOfTimeOffPlan
		| { ok: true; status: number; body?: unknown };
	'legalEntityTimeOffTypes.list':
		| PaycorV1PagedResultOfTimeOffType
		| { ok: true; status: number; body?: unknown };
	'legalEntityWorkLocations.create':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityWorkLocations.delete':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityWorkLocations.get':
		| PaycorV2LegalEntityWorkLocationWithCustomFields
		| { ok: true; status: number; body?: unknown };
	'legalEntityWorkLocations.list':
		| PaycorV2PagedResultOfLegalEntityWorkLocationWithCustomFields
		| { ok: true; status: number; body?: unknown };
	'legalEntityWorkLocations.update':
		| PaycorV2CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'legalEntityWorkSites.list':
		| PaycorV1PagedResultOfWorkSite
		| { ok: true; status: number; body?: unknown };
	'managerProfiles.list':
		| PaycorV1PagedResultOfProfileSummary
		| { ok: true; status: number; body?: unknown };
	'perkDeductions.createPerkdeduction':
		| PaycorV1PerksLegalEntityDeduction
		| { ok: true; status: number; body?: unknown };
	'perkDeductions.createPerkdeductionForEmployee':
		| PaycorV1PerksEmployeeDeduction
		| { ok: true; status: number; body?: unknown };
	'perkDeductions.listPerkdeduction':
		| Array<PaycorV1PerksLegalEntityDeduction>
		| { ok: true; status: number; body?: unknown };
	'perkDeductions.listPerkdeductionForEmployee':
		| Array<PaycorV1PerksEmployeeDeduction>
		| { ok: true; status: number; body?: unknown };
	'perkDeductions.listPerksPaystubDeductionsByPartner':
		| Array<PaycorV1PerksPaystubDeductionByPartner>
		| { ok: true; status: number; body?: unknown };
	'perkDeductions.listPerksPaystubDeductionsByPartnerForLegalEntity':
		| Array<PaycorV1PerksPaystubDeductionByPartner>
		| { ok: true; status: number; body?: unknown };
	'perkDeductions.updatePerkdeduction':
		| PaycorV1PerksLegalEntityDeduction
		| { ok: true; status: number; body?: unknown };
	'perkDeductions.updatePerkdeductionForEmployee':
		| PaycorV1PerksEmployeeDeduction
		| { ok: true; status: number; body?: unknown };
	'personStatusHistory.list':
		| PaycorV1PagedResultOfPersonStatusHistory
		| { ok: true; status: number; body?: unknown };
	'persons.getEmployees':
		| PaycorV1Person
		| { ok: true; status: number; body?: unknown };
	'persons.getTenants':
		| PaycorV1Person
		| { ok: true; status: number; body?: unknown };
	'persons.listLegalEntities':
		| PaycorV1PagedResultOfPerson
		| { ok: true; status: number; body?: unknown };
	'persons.listTenants':
		| PaycorV1PagedResultOfPersonList
		| { ok: true; status: number; body?: unknown };
	'retirementData.list':
		| PaycorV1PagedResultOfRetirementData
		| { ok: true; status: number; body?: unknown };
	'tenants.get': PaycorV1Tenant | { ok: true; status: number; body?: unknown };
	'tenants.list':
		| PaycorV1PagedResultOfTenantWorkLocation
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.create':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.deleteMany':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.get':
		| PaycorV1EmployeeTimeOffRequest
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.listTimeOffRequestsErrorLog':
		| Array<PaycorV1TimeOffRequestsErrorLog>
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.listTimeoffrequests':
		| PaycorV1PagedResultOfEmployeeTimeOffRequest
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.listTimeoffrequestsForLegalEntity':
		| PaycorV1PagedResultOfEmployeeTimeOffRequest
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.update':
		| PaycorV1CreateOrUpdateResponse
		| { ok: true; status: number; body?: unknown };
};
