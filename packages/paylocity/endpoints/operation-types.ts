// Generated from Paylocity's OpenAPI spec (https://developer.paylocity.com/integrations/reference/weblink-overview,
// fetched 2026-12-10); paylocity-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type PaylocityJsonValue =
	| null
	| boolean
	| number
	| string
	| PaylocityJsonValue[]
	| { [key: string]: PaylocityJsonValue | undefined };

export const PAYLOCITY_OPERATION_IDS = [
	'additionalRates.upsert',
	'benefitSetup.upsert',
	'companyCodes.list',
	'companySchemas.get',
	'customFields.list',
	'deductions.delete',
	'deductions.list',
	'deductions.listByCode',
	'deductions.upsert',
	'directDeposits.list',
	'earnings.delete',
	'earnings.get',
	'earnings.list',
	'earnings.listByCode',
	'earnings.upsert',
	'emergencyContacts.upsert',
	'employees.create',
	'employees.get',
	'employees.list',
	'employees.searchStatuses',
	'employees.update',
	'localTaxes.create',
	'localTaxes.delete',
	'localTaxes.get',
	'localTaxes.list',
	'localTaxes.update',
	'onboardingEmployees.create',
	'payRates.search',
	'payStatements.listDetailsByCheckDate',
	'payStatements.listDetailsByYear',
	'payStatements.listSummariesByCheckDate',
	'payStatements.listSummariesByYear',
	'sensitiveData.get',
	'sensitiveData.upsert',
	'stagedEmployees.create',
	'stateTaxes.upsertNonPrimary',
	'stateTaxes.upsertPrimary',
] as const;

export type PaylocityOperationId = (typeof PAYLOCITY_OPERATION_IDS)[number];

export type PaylocityDeductionsUpsertaddUpdateDeductionInput = {
	/** Used to produce third-party checks for a specific agency. Must match Company setup.<br />Max length: 5 */
	agency?: string;
	/** Year to Date dollar amount not to be exceeded for a deduction in the calendar year. <br />Decimal(12,2) */
	annualMaximum?: number;
	/** Defines how deductions are calculated. Common values are *% (percentage of gross), flat (flat dollar amount)*. Defaulted to the Company setup calcCode for deduction. <br />Max length: 15 */
	calcCode?: string;
	/** Child Support Case Identifier number, case number or court order number.<br />Max length: 20 */
	caseNo?: string;
	/** Paylocity assigned company number. <br />Max length: 9 */
	companyNumber?: string;
	/** Cost Center associated with deduction. Must match Company setup.<br /> Max length: 10 */
	costCenter1?: string;
	/** Cost Center associated with deduction. Must match Company setup.<br /> Max length: 10 */
	costCenter2?: string;
	/** Cost Center associated with deduction. Must match Company setup.<br /> Max length: 10 */
	costCenter3?: string;
	/** Deduction code. Must match Company setup. <br />Max length: 5 */
	dcode?: string;
	/** Date deduction or benefit is active. Defaulted to run date or check date based on Company setup. Common formats are MM-DD-CCYY, CCYY-MM-DD */
	effectiveDate?: string;
	/** Either employee ID or employee SSN is required.<br /> Max length: 10 */
	employeeId?: string;
	/** Stop date of a deduction or benefit. Common formats are MM-DD-CCYY, CCYY-MM-DD. */
	endDate?: string;
	/** Child support Federal Information Process Standard (FIPS) code. <br />Max length: 7 */
	fipsCode?: string;
	/** Needed if deduction is applied differently from the payroll frequency (one time deduction for example).<br /> Max length: 5 */
	frequency?: string;
	/** Dollar amount. The employee deduction will stop when the goal amount is reached.<br /> Decimal(12,2) */
	goal?: number;
	/** Used for ACA. If not entered, defaulted to Company deduction setup */
	isSelfInsuredPlan?: boolean;
	/** 401K loan first payment date. Common formats are MM-DD-CCYY, CCYY-MM-DD */
	loanFirstPaymentDate401K?: string;
	/** 401K loan issue date. Common formats are MM-DD-CCYY, CCYY-MM-DD */
	loanIssueDate401K?: string;
	/** 401K Loan number, required for 401K Loan deduction types. <br /> Max length: 50 */
	loanNumber?: string;
	/** Maximum amount of the deduction on a single paycheck. <br /> Decimal(12,2) */
	maximum?: number;
	/** Indicates if the employee qualifies for medical benefits that can be used to cover the child */
	medicalSupport?: boolean;
	/** Minimum amount of the deduction on a single paycheck. <br /> Decimal(12,2) */
	minimum?: number;
	/** Information to print on the check stub if agency check is set up for this deduction. <br />Max length: 50 */
	miscInfo?: string;
	/** Amount already paid toward goal.<br /> Decimal(12,2) */
	paidTowardsGoal?: number;
	/** Priority of a deduction within the deduction category. Common values are *0,1,2. <br /> Max length: 2 */
	priority?: number;
	/** Value to match the calcCode (percentage or amount). For example if calcCode = %, enter 10.00 to indicate 10%. <br /> Decimal(12,2) */
	rate?: number;
	/** Indicates whether agency needs to be reported on terminated employee */
	reportTerminated?: boolean;
	/** Either employee ID or employee SSN is required.<br /> Max length: 11 */
	ssn?: string;
	/** Start date of a deduction based on payroll calendar. Common formats are MM-DD-CCYY, CCYY-MM-DD */
	startDate?: string;
	/** State for child support.<br /> Max length: 2 */
	stateAbbrev?: string;
};

/** The Company Codes model */
export type PaylocityCompanycodesListcompanyCodes = {
	/** Code.<br /> Max length: 40 */
	code?: string | null;
	/** Description. <br /> Max length: 150 */
	description?: string | null;
};

export type PaylocityCustomfieldsListcustomFieldDefinition = {
	/** The custom field category. */
	category?: string | null;
	/** Specifies the default value of the custom field. */
	defaultValue?: string | null;
	/** Indicates whether the custom field is required. */
	isRequired?: boolean | null;
	/** The custom field label. */
	label?: string | null;
	/** The custom field type. */
	type?: string | null;
	/** A set of values that are applicable to the custom field. */
	values?: Array<{
		/** The custom field code. */
		code?: string | null;
		/** The custom field description. */
		description?: string | null;
	}> | null;
};

export type PaylocityDeductionsListbycodededuction = {
	/** Used to produce third-party checks for a specific agency. Must match Company setup.<br />Max length: 5 */
	agency?: string | null;
	/** Year to Date dollar amount not to be exceeded for a deduction in the calendar year. <br />Decimal(12,2) */
	annualMaximum?: number | null;
	/** Defines how deductions are calculated. Common values are *% (percentage of gross), flat (flat dollar amount)*. Defaulted to the Company setup calcCode for deduction. <br />Max length: 15 */
	calcCode?: string | null;
	/** Child Support Case Identifier number, case number or court order number.<br />Max length: 20 */
	caseNo?: string | null;
	/** Cost Center associated with deduction. Must match Company setup.<br /> Max length: 10 */
	costCenter1?: string | null;
	/** Cost Center associated with deduction. Must match Company setup.<br /> Max length: 10 */
	costCenter2?: string | null;
	/** Cost Center associated with deduction. Must match Company setup.<br /> Max length: 10 */
	costCenter3?: string | null;
	/** Deduction code. Must match Company setup. <br />Max length: 5 */
	dcode?: string | null;
	/** Date deduction or benefit is active. Defaulted to run date or check date based on Company setup. Common formats are MM-DD-CCYY, CCYY-MM-DD */
	effectiveDate?: string | null;
	/** Stop date of a deduction or benefit. Common formats are MM-DD-CCYY, CCYY-MM-DD. */
	endDate?: string | null;
	/** Child support Federal Information Process Standard (FIPS) code. <br />Max length: 7 */
	fipsCode?: string | null;
	/** Needed if deduction is applied differently from the payroll frequency (one time deduction for example).<br /> Max length: 5 */
	frequency?: string | null;
	/** Dollar amount. The employee deduction will stop when the goal amount is reached.<br /> Decimal(12,2) */
	goal?: number | null;
	/** Used for ACA. If not entered, defaulted to Company deduction setup */
	isSelfInsuredPlan?: boolean | null;
	/** 401K loan first payment date. Common formats are MM-DD-CCYY, CCYY-MM-DD */
	loanFirstPaymentDate401K?: string | null;
	/** 401K loan issue date. Common formats are MM-DD-CCYY, CCYY-MM-DD */
	loanIssueDate401K?: string | null;
	/** 401K Loan number, required for 401K Loan deduction types. <br /> Max length: 50 */
	loanNumber?: string | null;
	/** Maximum amount of the deduction on a single paycheck. <br /> Decimal(12,2) */
	maximum?: number | null;
	/** Indicates if the employee qualifies for medical benefits that can be used to cover the child */
	medicalSupport?: boolean | null;
	/** Minimum amount of the deduction on a single paycheck. <br /> Decimal(12,2) */
	minimum?: number | null;
	/** Information to print on the check stub if agency check is set up for this deduction. <br />Max length: 50 */
	miscInfo?: string | null;
	/** Amount already paid toward goal.<br /> Decimal(12,2) */
	paidTowardsGoal?: number | null;
	/** Priority of a deduction within the deduction category. Common values are *0,1,2. <br /> Max length: 2 */
	priority?: number | null;
	/** Value to match the calcCode (percentage or amount). For example if calcCode = %, enter 10.00 to indicate 10%. <br /> Decimal(12,2) */
	rate?: number | null;
	/** Indicates whether agency needs to be reported on terminated employee */
	reportTerminated?: boolean | null;
	/** Start date of a deduction based on payroll calendar. Common formats are MM-DD-CCYY, CCYY-MM-DD */
	startDate?: string | null;
	/** State for child support.<br /> Max length: 2 */
	stateAbbrev?: string | null;
};

export type PaylocityDeductionsListdeduction = {
	/** Used to produce third-party checks for a specific agency. Must match Company setup.<br />Max length: 5 */
	agency?: string | null;
	/** Year to Date dollar amount not to be exceeded for a deduction in the calendar year. <br />Decimal(12,2) */
	annualMaximum?: number | null;
	/** Defines how deductions are calculated. Common values are *% (percentage of gross), flat (flat dollar amount)*. Defaulted to the Company setup calcCode for deduction. <br />Max length: 15 */
	calcCode?: string | null;
	/** Child Support Case Identifier number, case number or court order number.<br />Max length: 20 */
	caseNo?: string | null;
	/** Cost Center associated with deduction. Must match Company setup.<br /> Max length: 10 */
	costCenter1?: string | null;
	/** Cost Center associated with deduction. Must match Company setup.<br /> Max length: 10 */
	costCenter2?: string | null;
	/** Cost Center associated with deduction. Must match Company setup.<br /> Max length: 10 */
	costCenter3?: string | null;
	/** Deduction code. Must match Company setup. <br />Max length: 5 */
	dcode?: string | null;
	/** Date deduction or benefit is active. Defaulted to run date or check date based on Company setup. Common formats are MM-DD-CCYY, CCYY-MM-DD */
	effectiveDate?: string | null;
	/** Stop date of a deduction or benefit. Common formats are MM-DD-CCYY, CCYY-MM-DD. */
	endDate?: string | null;
	/** Child support Federal Information Process Standard (FIPS) code. <br />Max length: 7 */
	fipsCode?: string | null;
	/** Needed if deduction is applied differently from the payroll frequency (one time deduction for example).<br /> Max length: 5 */
	frequency?: string | null;
	/** Dollar amount. The employee deduction will stop when the goal amount is reached.<br /> Decimal(12,2) */
	goal?: number | null;
	/** Used for ACA. If not entered, defaulted to Company deduction setup */
	isSelfInsuredPlan?: boolean | null;
	/** 401K loan first payment date. Common formats are MM-DD-CCYY, CCYY-MM-DD */
	loanFirstPaymentDate401K?: string | null;
	/** 401K loan issue date. Common formats are MM-DD-CCYY, CCYY-MM-DD */
	loanIssueDate401K?: string | null;
	/** 401K Loan number, required for 401K Loan deduction types. <br /> Max length: 50 */
	loanNumber?: string | null;
	/** Maximum amount of the deduction on a single paycheck. <br /> Decimal(12,2) */
	maximum?: number | null;
	/** Indicates if the employee qualifies for medical benefits that can be used to cover the child */
	medicalSupport?: boolean | null;
	/** Minimum amount of the deduction on a single paycheck. <br /> Decimal(12,2) */
	minimum?: number | null;
	/** Information to print on the check stub if agency check is set up for this deduction. <br />Max length: 50 */
	miscInfo?: string | null;
	/** Amount already paid toward goal.<br /> Decimal(12,2) */
	paidTowardsGoal?: number | null;
	/** Priority of a deduction within the deduction category. Common values are *0,1,2. <br /> Max length: 2 */
	priority?: number | null;
	/** Value to match the calcCode (percentage or amount). For example if calcCode = %, enter 10.00 to indicate 10%. <br /> Decimal(12,2) */
	rate?: number | null;
	/** Indicates whether agency needs to be reported on terminated employee */
	reportTerminated?: boolean | null;
	/** Start date of a deduction based on payroll calendar. Common formats are MM-DD-CCYY, CCYY-MM-DD */
	startDate?: string | null;
	/** State for child support.<br /> Max length: 2 */
	stateAbbrev?: string | null;
};

/** The Direct Deposit model */
export type PaylocityDirectdepositsListdirectDeposit = {
	/** Additional Direct Deposits that are not the main Direct Deposit. */
	additionalDirectDeposit?: Array<{
		/** Account number, entered without special characters and spaces. <br />Max length: 17<br /> */
		accountNumber?: string | null;
		/** Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br />Max length: 1<br /> */
		accountType?: string | null;
		/** Amount value to be deposited to the account.<br />Decimal (12,2)<br /> */
		amount?: number | null;
		/** Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br /> Max length: 5<br /> */
		amountType?: string | null;
		/** Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br /> */
		blockSpecial?: boolean | null;
		/** Indicates if account will not pre-note.<br /> */
		isSkipPreNote?: boolean | null;
		/** Name on the bank account. Defaults to employee's name. <br />Max length: 30<br /> */
		nameOnAccount?: string | null;
		/** Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br /> */
		preNoteDate?: string | null;
		/** ABA Transit Routing Number, entered without dashes or spaces. <br />Max length: 9<br /> */
		routingNumber?: string | null;
	}> | null;
	/** The main Direct Deposit account. */
	mainDirectDeposit?: {
		/** Account number, entered without special characters and spaces. <br />Max length: 17 */
		accountNumber?: string | null;
		/** Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br />Max length: 1 */
		accountType?: string | null;
		/** Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br /> */
		blockSpecial?: boolean | null;
		/** Indicates if account will not pre-note. */
		isSkipPreNote?: boolean | null;
		/** Name on the bank account. Defaults to employee's name. <br />Max length: 30<br /> */
		nameOnAccount?: string | null;
		/** Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		preNoteDate?: string | null;
		/** ABA Transit Routing Number, entered without dashes or spaces. <br />Max length: 9 */
		routingNumber?: string | null;
	} | null;
};

/** The employee earning model */
export type PaylocityEarningsGetearning = {
	/** Third-party agency associated with earning. Must match Company setup.<br />Max length: 10 */
	agency?: string | null;
	/** Value that matches CalculationCode to add to gross wages. For percentage (%), enter whole number (10 = 10%). <br />Decimal(12,2) */
	amount?: number | null;
	/** Year to Date dollar amount not to be exceeded for an earning in the calendar year. Used only with company driven maximums. <br />Decimal(12,2) */
	annualMaximum?: number | null;
	/** Defines how earnings are calculated. Common values are *% (percentage of gross), flat (flat dollar amount)*. Defaulted to the Company setup calcCode for earning. <br />Max length: 20 */
	calculationCode?: string | null;
	/** Cost Center associated with earning. Must match Company setup.<br /> Max length: 10 */
	costCenter1?: string | null;
	/** Cost Center associated with earning. Must match Company setup.<br /> Max length: 10 */
	costCenter2?: string | null;
	/** Cost Center associated with earning. Must match Company setup.<br /> Max length: 10 */
	costCenter3?: string | null;
	/** Earning code. Must match Company setup. <br />Max length: 10 */
	earningCode?: string | null;
	/** Date earning is active. Defaulted to run date or check date based on Company setup. Common formats are MM-DD-CCYY, CCYY-MM-DD. */
	effectiveDate?: string | null;
	/** Stop date of an earning. Common formats are MM-DD-CCYY, CCYY-MM-DD. */
	endDate?: string | null;
	/** Needed if earning is applied differently from the payroll frequency (one time earning for example).<br /> Max length: 5 */
	frequency?: string | null;
	/** Dollar amount. The employee earning will stop when the goal amount is reached.<br /> Decimal(12,2) */
	goal?: number | null;
	/** The value is used in conjunction with the Rate field. When entering Group Term Life Insurance (GTL), it should contain the full amount of the group term life insurance policy. <br /> Decimal(12,2) */
	hoursOrUnits?: number | null;
	/** Used for ACA. If not entered, defaulted to Company earning setup. */
	isSelfInsured?: boolean | null;
	/** Job code associated with earnings. Must match Company setup.<br /> Max length: 20 */
	jobCode?: string | null;
	/** Information to print on the check stub if agency is set up for this earning. <br />Max length: 50 */
	miscellaneousInfo?: string | null;
	/** Amount already paid to employee toward goal. <br /> Decimal(12,2) */
	paidTowardsGoal?: number | null;
	/** Maximum amount of the earning on a single paycheck. <br /> Decimal(12,2) */
	payPeriodMaximum?: number | null;
	/** Minimum amount of the earning on a single paycheck. <br /> Decimal(12,2) */
	payPeriodMinimum?: number | null;
	/** Rate is used in conjunction with the hoursOrUnits field. <br /> Decimal(12,2) */
	rate?: number | null;
	/** Rate Code applies to additional pay rates entered for an employee. Must match Company setup. <br /> Max length: 10 */
	rateCode?: string | null;
	/** Start date of an earning based on payroll calendar. Common formats are MM-DD-CCYY, CCYY-MM-DD. */
	startDate?: string | null;
};

/** The employee earning model */
export type PaylocityEarningsListbycodeearning = {
	/** Third-party agency associated with earning. Must match Company setup.<br />Max length: 10 */
	agency?: string | null;
	/** Value that matches CalculationCode to add to gross wages. For percentage (%), enter whole number (10 = 10%). <br />Decimal(12,2) */
	amount?: number | null;
	/** Year to Date dollar amount not to be exceeded for an earning in the calendar year. Used only with company driven maximums. <br />Decimal(12,2) */
	annualMaximum?: number | null;
	/** Defines how earnings are calculated. Common values are *% (percentage of gross), flat (flat dollar amount)*. Defaulted to the Company setup calcCode for earning. <br />Max length: 20 */
	calculationCode?: string | null;
	/** Cost Center associated with earning. Must match Company setup.<br /> Max length: 10 */
	costCenter1?: string | null;
	/** Cost Center associated with earning. Must match Company setup.<br /> Max length: 10 */
	costCenter2?: string | null;
	/** Cost Center associated with earning. Must match Company setup.<br /> Max length: 10 */
	costCenter3?: string | null;
	/** Earning code. Must match Company setup. <br />Max length: 10 */
	earningCode?: string | null;
	/** Date earning is active. Defaulted to run date or check date based on Company setup. Common formats are MM-DD-CCYY, CCYY-MM-DD. */
	effectiveDate?: string | null;
	/** Stop date of an earning. Common formats are MM-DD-CCYY, CCYY-MM-DD. */
	endDate?: string | null;
	/** Needed if earning is applied differently from the payroll frequency (one time earning for example).<br /> Max length: 5 */
	frequency?: string | null;
	/** Dollar amount. The employee earning will stop when the goal amount is reached.<br /> Decimal(12,2) */
	goal?: number | null;
	/** The value is used in conjunction with the Rate field. When entering Group Term Life Insurance (GTL), it should contain the full amount of the group term life insurance policy. <br /> Decimal(12,2) */
	hoursOrUnits?: number | null;
	/** Used for ACA. If not entered, defaulted to Company earning setup. */
	isSelfInsured?: boolean | null;
	/** Job code associated with earnings. Must match Company setup.<br /> Max length: 20 */
	jobCode?: string | null;
	/** Information to print on the check stub if agency is set up for this earning. <br />Max length: 50 */
	miscellaneousInfo?: string | null;
	/** Amount already paid to employee toward goal. <br /> Decimal(12,2) */
	paidTowardsGoal?: number | null;
	/** Maximum amount of the earning on a single paycheck. <br /> Decimal(12,2) */
	payPeriodMaximum?: number | null;
	/** Minimum amount of the earning on a single paycheck. <br /> Decimal(12,2) */
	payPeriodMinimum?: number | null;
	/** Rate is used in conjunction with the hoursOrUnits field. <br /> Decimal(12,2) */
	rate?: number | null;
	/** Rate Code applies to additional pay rates entered for an employee. Must match Company setup. <br /> Max length: 10 */
	rateCode?: string | null;
	/** Start date of an earning based on payroll calendar. Common formats are MM-DD-CCYY, CCYY-MM-DD. */
	startDate?: string | null;
};

/** The employee earning model */
export type PaylocityEarningsListearning = {
	/** Third-party agency associated with earning. Must match Company setup.<br />Max length: 10 */
	agency?: string | null;
	/** Value that matches CalculationCode to add to gross wages. For percentage (%), enter whole number (10 = 10%). <br />Decimal(12,2) */
	amount?: number | null;
	/** Year to Date dollar amount not to be exceeded for an earning in the calendar year. Used only with company driven maximums. <br />Decimal(12,2) */
	annualMaximum?: number | null;
	/** Defines how earnings are calculated. Common values are *% (percentage of gross), flat (flat dollar amount)*. Defaulted to the Company setup calcCode for earning. <br />Max length: 20 */
	calculationCode?: string | null;
	/** Cost Center associated with earning. Must match Company setup.<br /> Max length: 10 */
	costCenter1?: string | null;
	/** Cost Center associated with earning. Must match Company setup.<br /> Max length: 10 */
	costCenter2?: string | null;
	/** Cost Center associated with earning. Must match Company setup.<br /> Max length: 10 */
	costCenter3?: string | null;
	/** Earning code. Must match Company setup. <br />Max length: 10 */
	earningCode?: string | null;
	/** Date earning is active. Defaulted to run date or check date based on Company setup. Common formats are MM-DD-CCYY, CCYY-MM-DD. */
	effectiveDate?: string | null;
	/** Stop date of an earning. Common formats are MM-DD-CCYY, CCYY-MM-DD. */
	endDate?: string | null;
	/** Needed if earning is applied differently from the payroll frequency (one time earning for example).<br /> Max length: 5 */
	frequency?: string | null;
	/** Dollar amount. The employee earning will stop when the goal amount is reached.<br /> Decimal(12,2) */
	goal?: number | null;
	/** The value is used in conjunction with the Rate field. When entering Group Term Life Insurance (GTL), it should contain the full amount of the group term life insurance policy. <br /> Decimal(12,2) */
	hoursOrUnits?: number | null;
	/** Used for ACA. If not entered, defaulted to Company earning setup. */
	isSelfInsured?: boolean | null;
	/** Job code associated with earnings. Must match Company setup.<br /> Max length: 20 */
	jobCode?: string | null;
	/** Information to print on the check stub if agency is set up for this earning. <br />Max length: 50 */
	miscellaneousInfo?: string | null;
	/** Amount already paid to employee toward goal. <br /> Decimal(12,2) */
	paidTowardsGoal?: number | null;
	/** Maximum amount of the earning on a single paycheck. <br /> Decimal(12,2) */
	payPeriodMaximum?: number | null;
	/** Minimum amount of the earning on a single paycheck. <br /> Decimal(12,2) */
	payPeriodMinimum?: number | null;
	/** Rate is used in conjunction with the hoursOrUnits field. <br /> Decimal(12,2) */
	rate?: number | null;
	/** Rate Code applies to additional pay rates entered for an employee. Must match Company setup. <br /> Max length: 10 */
	rateCode?: string | null;
	/** Start date of an earning based on payroll calendar. Common formats are MM-DD-CCYY, CCYY-MM-DD. */
	startDate?: string | null;
};

/** The EmployeeId Response Model */
export type PaylocityEmployeesCreateemployeeIdResponse = {
	/** The EmployeeId */
	employeeId?: string | null;
};

/** The employee model */
export type PaylocityEmployeesGetemployee = {
	/** Add up to 19 direct deposit accounts in addition to the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with information provided on the request. GET API will not return direct deposit data. */
	additionalDirectDeposit?: Array<{
		/** Account number, entered without special characters and spaces. <br />Max length: 17<br /> */
		accountNumber?: string | null;
		/** Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br />Max length: 1<br /> */
		accountType?: string | null;
		/** Amount value to be deposited to the account.<br />Decimal (12,2)<br /> */
		amount?: number | null;
		/** Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br /> Max length: 5<br /> */
		amountType?: string | null;
		/** Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br /> */
		blockSpecial?: boolean | null;
		/** Indicates if account will not pre-note.<br /> */
		isSkipPreNote?: boolean | null;
		/** Name on the bank account. Defaults to employee's name. <br />Max length: 30<br /> */
		nameOnAccount?: string | null;
		/** Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br /> */
		preNoteDate?: string | null;
		/** ABA Transit Routing Number, entered without dashes or spaces. <br />Max length: 9<br /> */
		routingNumber?: string | null;
	}> | null;
	/** Add Additional Rates. */
	additionalRate?: Array<{
		/** Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br /> */
		changeReason?: string | null;
		/** Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br /> */
		costCenter1?: string | null;
		/** Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br /> */
		costCenter2?: string | null;
		/** Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br /> */
		costCenter3?: string | null;
		/** Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br /> */
		effectiveDate?: string | null;
		/** Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br /> */
		endCheckDate?: string | null;
		/** Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br /> */
		job?: string | null;
		/** Required. Enter dollar amount that corresponds to the Per selection.<br /> */
		rate?: number | null;
		/** Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br /> */
		rateCode?: string | null;
		/** Not required.<br />Max length: 4000<br /> */
		rateNotes?: string | null;
		/** Required. Valid values are HOUR or WEEK.<br /> */
		ratePer?: string | null;
		/** Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br /> */
		shift?: string | null;
	}> | null;
	/** Add or update setup values used for employee benefits integration, insurance plan settings, and ACA reporting. */
	benefitSetup?: {
		/** Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br />Max length: 30 */
		benefitClass?: string | null;
		/** Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		benefitClassEffectiveDate?: string | null;
		/** Salary used to configure benefits.<br />Decimal(12,2) */
		benefitSalary?: number | null;
		/** Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		benefitSalaryEffectiveDate?: string | null;
		/** Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time. */
		doNotApplyAdministrativePeriod?: boolean | null;
		/** Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time. */
		isMeasureAcaEligibility?: boolean | null;
	} | null;
	/** Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
	birthDate?: string | null;
	/** Unique identifier for SSO.<br />Max length: 20 */
	coEmpCode?: string | null;
	/** Company name as defined in Web Pay, applicable with GET requests only.<br /> Max length: 50 */
	companyName?: string | null;
	/** Employee is paid in this currency. <br />Max length: 30 */
	currency?: string | null;
	/** Up to 8 custom fields of boolean (checkbox) type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
	customBooleanFields?: Array<{
		/** The custom field category. Acceptable value is 'PayrollAndHR'. */
		category?: string | null;
		/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
		label?: string | null;
		/** The custom boolean field value. */
		value?: boolean | null;
	}> | null;
	/** Up to 8 custom fields of the date type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
	customDateFields?: Array<{
		/** The custom field category. Acceptable value is 'PayrollAndHR'. */
		category?: string | null;
		/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
		label?: string | null;
		/** The custom date field value. Common formats include MM-DD-CCYY, CCYY-MM-DD. */
		value?: string | null;
	}> | null;
	/** Up to 8 custom fields of the dropdown type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
	customDropDownFields?: Array<{
		/** The custom field category. Acceptable value is 'PayrollAndHR'. */
		category?: string | null;
		/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
		label?: string | null;
		/** The custom dropdown field value. Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR. Max length: 10. */
		value?: string | null;
	}> | null;
	/** Up to 8 custom fields of numeric type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
	customNumberFields?: Array<{
		/** The custom field category. Acceptable value is 'PayrollAndHR'. */
		category?: string | null;
		/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
		label?: string | null;
		/** The custom number field value. Decimal (18,6). */
		value?: number | null;
	}> | null;
	/** Up to 8 custom fields of text type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
	customTextFields?: Array<{
		/** The custom field category. Acceptable value is 'PayrollAndHR'. */
		category?: string | null;
		/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
		label?: string | null;
		/** The custom text field value. Max length: 255. */
		value?: string | null;
	}> | null;
	/** Add or update home department cost center, position, supervisor, reviewer, employment type, EEO class, pay settings, and union information. */
	departmentPosition?: {
		/** Employee department/position change reason. Must match Company setup. <br />Max length: 15 */
		changeReason?: string | null;
		/** Employee clock badge number. Defaults to employeeId. <br />Max length: 10 */
		clockBadgeNumber?: string | null;
		/** Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br />Max length: 10 */
		costCenter1?: string | null;
		/** Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br />Max length: 10 */
		costCenter2?: string | null;
		/** Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br />Max length: 10 */
		costCenter3?: string | null;
		/** The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		effectiveDate?: string | null;
		/** Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br />Max length: 10 */
		employeeType?: string | null;
		/** Values are configured in Company > Setup > HR > EEO Classes.<br /> Max length: 10 */
		equalEmploymentOpportunityClass?: string | null;
		/** Indicates if employee is exempt from minimum wage. */
		isMinimumWageExempt?: boolean | null;
		/** Indicates if employee is exempt from overtime. */
		isOvertimeExempt?: boolean | null;
		/** Indicates if employee is a supervisor or reviewer. */
		isSupervisorReviewer?: boolean | null;
		/** Indicates if union dues are collected. */
		isUnionDuesCollected?: boolean | null;
		/** Indicates if initiations fees are collected. */
		isUnionInitiationCollected?: boolean | null;
		/** Employee current job title. <br />Max length: 50 */
		jobTitle?: string | null;
		/** Employee pay group. Must match Company setup. <br /> Max length: 20 */
		payGroup?: string | null;
		/** Employee position code. Must match Company setup.<br />Max length: 20 */
		positionCode?: string | null;
		/** Company number of reviewer.<br />Max length: 9 */
		reviewerCompanyNumber?: string | null;
		/** Employee id of the reviewer.<br />Max length: 10 */
		reviewerEmployeeId?: string | null;
		/** Employee work shift.<br />Max length: 255 */
		shift?: string | null;
		/** Supervisor's company number. Defaults to employee company number.<br />Max length: 9 */
		supervisorCompanyNumber?: string | null;
		/** EmployeeId of the supervisor. <br />Max length: 10 */
		supervisorEmployeeId?: string | null;
		/** Indicates if employee receives tips. */
		tipped?: string | null;
		/** Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		unionAffiliationDate?: string | null;
		/** Employee union code. Must match Company setup. <br />Max length: 10 */
		unionCode?: string | null;
		/** Employee union position. Must match Company setup. <br />Max length: 30 */
		unionPosition?: string | null;
		/** Employee worker compensation code. Must match Company setup.<br /> Max length: 10 */
		workersCompensation?: string | null;
	} | null;
	/** Indicates if employee has disability status. */
	disabilityDescription?: string | null;
	/** Add or update Emergency Contacts. */
	emergencyContacts?: Array<{
		/** 1st address line. */
		address1?: string | null;
		/** 2nd address line. */
		address2?: string | null;
		/** City. */
		city?: string | null;
		/** County. */
		country?: string | null;
		/** Country. Must be a valid 3 character country code. Common values are *USA* (United States), *CAN* (Canada). */
		county?: string | null;
		/** Contact email. Must be valid email address format. */
		email?: string | null;
		/** Required. Contact first name. <br />Max length: 40 */
		firstName?: string | null;
		/** Contact Home Phone. Valid phone format *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed. */
		homePhone?: string | null;
		/** Required. Contact last name. <br />Max length: 40 */
		lastName?: string | null;
		/** Contact Mobile Phone. Valid phone format *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed. */
		mobilePhone?: string | null;
		/** Notes. <br />Max length: 1000 */
		notes?: string | null;
		/** Contact Pager. Valid phone format *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed. */
		pager?: string | null;
		/** Required. Contact primary phone type. Must match Company setup. Valid values are H (Home), M (Mobile), P (Pager), W (Work) */
		primaryPhone?: string | null;
		/** Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary). */
		priority?: string | null;
		/** Required. Contact relationship. Must match Company setup. Common values are Spouse, Mother, Father. */
		relationship?: string | null;
		/** State or Province. If U.S. address, must be valid 2 character state code. Common values are *IL* (Illinois), *CA* (California). */
		state?: string | null;
		/** Valid values are *true* or *false*. */
		syncEmployeeInfo?: boolean | null;
		/** Work Extension. */
		workExtension?: string | null;
		/** Contact Work Phone. Valid phone format *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed. */
		workPhone?: string | null;
		/** Postal code. If U.S. address, must be a valid zip code. */
		zip?: string | null;
	}> | null;
	/** Leave blank to have Web Pay automatically assign the next available employee ID.<br />Max length: 10 */
	employeeId?: string | null;
	/** Employee ethnicity.<br /> Max length: 10 */
	ethnicity?: string | null;
	/** Add or update federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions. */
	federalTax?: {
		/** Tax amount. <br />Decimal (12,2) */
		amount?: number | null;
		/** Federal tax exemptions value. <br />Decimal (12,2) */
		exemptions?: number | null;
		/** Employee federal filing status. Common values are *S* (Single), *M* (Married).<br />Max length: 50 */
		filingStatus?: string | null;
		/** Tax percentage. <br />Decimal (12,2) */
		percentage?: number | null;
		/** Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br />Max length: 10 */
		taxCalculationCode?: string | null;
	} | null;
	/** Employee first name. <br />Max length: 40 */
	firstName?: string | null;
	/** Employee gender. Common values *M* (Male), *F* (Female). <br />Max length: 1 */
	gender?: string | null;
	/** Add or update employee's home address, personal phone numbers, and personal email. */
	homeAddress?: {
		/** 1st address line.<br /> Max length: 40 */
		address1?: string | null;
		/** 2nd address line. <br /> Max length: 40 */
		address2?: string | null;
		/** City.<br /> Max length: 40 */
		city?: string | null;
		/** Country.<br /> Max length: 30 */
		country?: string | null;
		/** County.<br /> Max length: 30 */
		county?: string | null;
		/** Email. <br />Max length: 50 */
		emailAddress?: string | null;
		/** Mobile phone number.<br /> Max length: 12 */
		mobilePhone?: string | null;
		/** Phone number.<br /> Max length: 12 */
		phone?: string | null;
		/** Postal code.<br /> Max length: 10 */
		postalCode?: string | null;
		/** State or province.<br /> Max length: 2 */
		state?: string | null;
	} | null;
	/** Indicates if employee meets the highly compensated employee criteria. */
	isHighlyCompensated?: boolean | null;
	/** Indicates whether the employee has to make ROTH catch-up contributions for their retirement plan in the current year. Introduced by SECURE Act 2.0. */
	isRothCatchupRequiredEmployee?: boolean | null;
	/** Indicates if employee is a smoker. */
	isSmoker?: boolean | null;
	/** Employee last name. <br />Max length: 40 */
	lastName?: string | null;
	/** Add, update, or delete local tax code, filing status, and exemptions including PA-PSD taxes. */
	localTax?: Array<{
		/** Local tax exemptions value.<br />Decimal (12,2) */
		exemptions?: number | null;
		/** Local tax exemptions 2 value.<br />Decimal (12,2) */
		exemptions2?: number | null;
		/** Employee local tax filing status. Must match specific local tax setup. <br /> Max length: 50 */
		filingStatus?: string | null;
		/** Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br /> Max length: 9 */
		residentPSD?: string | null;
		/** Local tax code.<br />Max length: 50 */
		taxCode?: string | null;
		/** Work location PSD. Must match Company setup. <br /> Max length: 9 */
		workPSD?: string | null;
	}> | null;
	/** Add the main direct deposit account. After deposits are made to any additional direct deposit accounts, the remaining net check is deposited in the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay… */
	mainDirectDeposit?: {
		/** Account number, entered without special characters and spaces. <br />Max length: 17 */
		accountNumber?: string | null;
		/** Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br />Max length: 1 */
		accountType?: string | null;
		/** Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br /> */
		blockSpecial?: boolean | null;
		/** Indicates if account will not pre-note. */
		isSkipPreNote?: boolean | null;
		/** Name on the bank account. Defaults to employee's name. <br />Max length: 30<br /> */
		nameOnAccount?: string | null;
		/** Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		preNoteDate?: string | null;
		/** ABA Transit Routing Number, entered without dashes or spaces. <br />Max length: 9 */
		routingNumber?: string | null;
	} | null;
	/** Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br />Max length: 10 */
	maritalStatus?: string | null;
	/** Employee middle name.<br /> Max length: 20 */
	middleName?: string | null;
	/** Add or update non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information. */
	nonPrimaryStateTax?: {
		/** State tax code.<br /> Max length: 50 */
		amount?: number | null;
		/** State tax exemptions value.<br />Decimal (12,2) */
		exemptions?: number | null;
		/** State tax exemptions 2 value.<br />Decimal (12,2) */
		exemptions2?: number | null;
		/** Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br />Max length: 50 */
		filingStatus?: string | null;
		/** State Tax percentage. <br />Decimal (12,2) */
		percentage?: number | null;
		/** Non-primary state tax reciprocity code.<br /> Max length: 50 */
		reciprocityCode?: string | null;
		/** Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br />Max length: 10 */
		specialCheckCalc?: string | null;
		/** Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br />Max length: 10 */
		taxCalculationCode?: string | null;
		/** State tax code.<br /> Max length: 50 */
		taxCode?: string | null;
	} | null;
	/** Percentage of employee's ownership in the company, entered as a whole number. <br /> Decimal (12,2) */
	ownerPercent?: number | null;
	/** Employee preferred display name.<br /> Max length: 20 */
	preferredName?: string | null;
	/** Add or update hourly or salary pay rate, effective date, and pay frequency. */
	primaryPayRate?: {
		/** Employee annual salary.<br />Decimal (12,2) */
		annualSalary?: number | null;
		/** Employee base rate, used for Hourly employees. <br />Decimal (12,2) */
		baseRate?: number | null;
		/** The date of the first check on which the new pay rate will appear. This value is only applicable when updating an existing employee. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		beginCheckDate?: string | null;
		/** Pay rate change reason.<br /> Max length: 30 */
		changeReason?: string | null;
		/** Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br />Decimal (12,2) */
		defaultHours?: number | null;
		/** The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		effectiveDate?: string | null;
		/** If set to *True*, employee will be paid automatically using defaultHours. */
		isAutoPay?: boolean | null;
		/** Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br />Max length: 5 */
		payFrequency?: string | null;
		/** Employee pay grade. Must match Company setup. <br /> Max length: 10 */
		payGrade?: string | null;
		/** Pay rate notes regarding employee.<br /> Max length: 250 */
		payRateNote?: string | null;
		/** Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br />Max length: 10 */
		payType?: string | null;
		/** Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br />Max length: 10 */
		ratePer?: string | null;
		/** Employee gross salary per pay period used with payType Salary.<br />Decimal (12,2) */
		salary?: number | null;
	} | null;
	/** Add or update primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed. Sending an updated primary state will replace the current primary state. */
	primaryStateTax?: {
		/** State tax code.<br /> Max length: 50 */
		amount?: number | null;
		/** State tax exemptions value.<br />Decimal (12,2) */
		exemptions?: number | null;
		/** State tax exemptions 2 value.<br />Decimal (12,2) */
		exemptions2?: number | null;
		/** Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br />Max length: 50 */
		filingStatus?: string | null;
		/** State Tax percentage. <br />Decimal (12,2) */
		percentage?: number | null;
		/** Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br />Max length: 10 */
		specialCheckCalc?: string | null;
		/** Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br />Max length: 10 */
		taxCalculationCode?: string | null;
		/** State tax code.<br /> Max length: 50 */
		taxCode?: string | null;
	} | null;
	/** Prior last name if applicable.<br />Max length: 40 */
	priorLastName?: string | null;
	/** Employee preferred salutation. <br />Max length: 10 */
	salutation?: string | null;
	/** Employee social security number. Leave it blank if valid social security number not available. <br />Max length: 11 */
	ssn?: string | null;
	/** Add or update employee status, change reason, effective date, and adjusted seniority date. Note that companies that are still in Implementation cannot hire future employees. */
	status?: {
		/** Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		adjustedSeniorityDate?: string | null;
		/** Employee status change reason. Must match Company setup.<br /> Max length: 15 */
		changeReason?: string | null;
		/** Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		effectiveDate?: string | null;
		/** Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br />Max length: 20 */
		employeeStatus?: string | null;
		/** Employee hired date. Updates to hire date are not allowed and will be ignored. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		hireDate?: string | null;
		/** Indicates if employee eligible for rehire. */
		isEligibleForRehire?: boolean | null;
		/** Rehire date if employee is rehired. Updates to re-hire date are not allowed and will be ignored. Common formats are *MM-DD-CCYY, CCYY-MM-DD*. */
		reHireDate?: string | null;
	} | null;
	/** Employee name suffix. Common values are *Jr, Sr, II*.<br />Max length: 30 */
	suffix?: string | null;
	/** Add tax form, 1099 exempt reasons and notes, and 943 agricultural employee information. Once the employee receives wages, this information cannot be updated. Add or update SUI tax state, retirement plan, and statutory information. */
	taxSetup?: {
		/** Notes for FITW exemption.<br /> Max length: 250 */
		fitwExemptNotes?: string | null;
		/** Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br /> Max length: 30 */
		fitwExemptReason?: string | null;
		/** Notes for FUTA exemption.<br /> Max length: 250 */
		futaExemptNotes?: string | null;
		/** Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br /> Max length: 30 */
		futaExemptReason?: string | null;
		/** Indicates if employee in agriculture or farming. */
		isEmployee943?: boolean | null;
		/** Indicates if employee is eligible for pension. */
		isPension?: boolean | null;
		/** Indicates if employee is statutory. */
		isStatutory?: boolean | null;
		/** Notes for Medicare exemption.<br /> Max length: 250 */
		medExemptNotes?: string | null;
		/** Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br /> Max length: 30 */
		medExemptReason?: string | null;
		/** Notes for SITW exemption.<br /> Max length: 250 */
		sitwExemptNotes?: string | null;
		/** Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br /> Max length: 30 */
		sitwExemptReason?: string | null;
		/** Notes for Social Security exemption.<br /> Max length: 250 */
		ssExemptNotes?: string | null;
		/** Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br /> Max length: 30 */
		ssExemptReason?: string | null;
		/** Notes for SUI exemption.<br /> Max length: 250 */
		suiExemptNotes?: string | null;
		/** Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br /> Max length: 30 */
		suiExemptReason?: string | null;
		/** Employee SUI (State Unemployment Insurance) state. <br />Max length: 2 */
		suiState?: string | null;
		/** Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br />Max length: 1 */
		taxDistributionCode1099R?: string | null;
		/** Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R, 1099NEC, Non-US*. Default is W2. <br />Max length: 15 */
		taxForm?: string | null;
	} | null;
	/** Indicates if employee is a veteran. */
	veteranDescription?: string | null;
	/** Add or update Web Time badge number and charge rate and synchronize Web Pay and Web Time employee data. */
	webTime?: {
		/** Badge number usually issued for time and attendance system use. <br />Max length: 50 */
		badgeNumber?: string | null;
		/** Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br />Decimal (12,2) */
		chargeRate?: number | null;
		/** If set to true, changes to employee data will be reflected in Web Time. */
		isTimeLaborEnabled?: boolean | null;
	} | null;
	/** Add or update employee's work address, phone numbers, and email. Work Location drop down field is not included. */
	workAddress?: {
		/** 1st address line.<br /> Max length: 40 */
		address1?: string | null;
		/** 2nd address line. <br /> Max length: 40 */
		address2?: string | null;
		/** City.<br /> Max length: 40 */
		city?: string | null;
		/** Country.<br /> Max length: 30 */
		country?: string | null;
		/** County.<br /> Max length: 30 */
		county?: string | null;
		/** Email. <br />Max length: 50 */
		emailAddress?: string | null;
		/** Work Location name. <br />Max length: 50 */
		location?: string | null;
		/** Employee mail stop.<br /> Max length: 10 */
		mailStop?: string | null;
		/** Mobile phone number.<br /> Max length: 12 */
		mobilePhone?: string | null;
		/** Employee pager number.<br /> Max length: 20 */
		pager?: string | null;
		/** Phone number.<br /> Max length: 12 */
		phone?: string | null;
		/** Phone number extension.<br /> Max length: 10 */
		phoneExtension?: string | null;
		/** Postal code.<br /> Max length: 10 */
		postalCode?: string | null;
		/** State or province.<br /> Max length: 2 */
		state?: string | null;
	} | null;
	/** Add or update I-9 work authorization information. */
	workEligibility?: {
		/** Employee USCIS or Admission Number. <br /> Must be 7-10 characters and may begin with an 'A' */
		alienOrAdmissionDocumentNumber?: string | null;
		/** The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*. */
		attestedDate?: string | null;
		/** If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br /> Max length: 30 */
		countryOfIssuance?: string | null;
		/** Foreign Passport Number.<br /> Max length: 50 */
		foreignPassportNumber?: string | null;
		/** Form I-94 admission number.<br /> Must be 11 numeric characters */
		i94AdmissionNumber?: string | null;
		/** Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		i9DateVerified?: string | null;
		/** Notes regarding employee's i9.<br /> Max length: 4000 */
		i9Notes?: string | null;
		/** Indicates if employee I9 is verified. */
		isI9Verified?: boolean | null;
		/** Indicates if employee SSN is verified. */
		isSsnVerified?: boolean | null;
		/** The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		ssnDateVerified?: string | null;
		/** Notes regarding employee's SSN.<br /> Max length: 4000 */
		ssnNotes?: string | null;
		/** Employee Visa type. Must match one of the system coded values.<br /> Max length: 100 */
		visaType?: string | null;
		/** Employee work authorization. Must match one of the system coded values.<br /> Max length: 100 */
		workAuthorization?: string | null;
		/** End date of employee work eligibility. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		workUntil?: string | null;
	} | null;
};

/** The employee info model */
export type PaylocityEmployeesListemployeeInfo = {
	/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
	employeeId?: string | null;
	/** Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br />Max length: 20 */
	statusCode?: string | null;
	/** Employee current work status type. <br />Max length: 10 */
	statusTypeCode?: string | null;
};

export type PaylocityEmployeesSearchstatusesemployeeStatusSearchesResponse =
	Array<{
		/** The employee ID */
		employeeId?: string | null;
		/** An array of statuses for the specified employee */
		statuses?: Array<{
			/** Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			adjustedSeniorityDate?: string | null;
			/** Employee status change reason. Must match Company setup.<br /> Max length: 15 */
			changeReason?: string | null;
			/** Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			effectiveDate?: string | null;
			/** Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br />Max length: 20 */
			employeeStatus?: string | null;
			/** Employee hired date. Updates to hire date are not allowed and will be ignored. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			hireDate?: string | null;
			/** Indicates if employee eligible for rehire. */
			isEligibleForRehire?: boolean | null;
			/** Rehire date if employee is rehired. Updates to re-hire date are not allowed and will be ignored. Common formats are *MM-DD-CCYY, CCYY-MM-DD*. */
			reHireDate?: string | null;
			/** The effective dated type of the pay rate record */
			recordType?: string | null;
			/** The Status Type associated with the Employee Status code. Each Employee Status code for a company is assigned to one of the Status Type values of A (Active), L (Leave of Absence), T (Terminated). */
			statusType?: string | null;
			/** Employee termination date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			terminationDate?: string | null;
		}> | null;
	}>;

/** The Local Tax model */
export type PaylocityLocaltaxesGetlocalTax = {
	/** Local tax exemptions value.<br />Decimal (12,2) */
	exemptions?: number | null;
	/** Local tax exemptions 2 value.<br />Decimal (12,2) */
	exemptions2?: number | null;
	/** Employee local tax filing status. Must match specific local tax setup. <br /> Max length: 50 */
	filingStatus?: string | null;
	/** Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br /> Max length: 9 */
	residentPSD?: string | null;
	/** Local tax code.<br />Max length: 50 */
	taxCode?: string | null;
	/** Work location PSD. Must match Company setup. <br /> Max length: 9 */
	workPSD?: string | null;
};

/** The Local Tax model */
export type PaylocityLocaltaxesListlocalTax = {
	/** Local tax exemptions value.<br />Decimal (12,2) */
	exemptions?: number | null;
	/** Local tax exemptions 2 value.<br />Decimal (12,2) */
	exemptions2?: number | null;
	/** Employee local tax filing status. Must match specific local tax setup. <br /> Max length: 50 */
	filingStatus?: string | null;
	/** Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br /> Max length: 9 */
	residentPSD?: string | null;
	/** Local tax code.<br />Max length: 50 */
	taxCode?: string | null;
	/** Work location PSD. Must match Company setup. <br /> Max length: 9 */
	workPSD?: string | null;
};

export type PaylocityPayratesSearchpayRateSearchesResponse = Array<{
	/** The employee ID */
	employeeId?: string | null;
	/** An array of pay rates for the specified employee */
	payRates?: Array<{
		/** Employee annual salary */
		annualSalary?: number | null;
		/** Employee base rate, used for Hourly employees */
		baseRate?: number | null;
		/** The date of the first check on which the new pay rate will appear */
		beginCheckDate?: string | null;
		/** Employee default hours consistently worked */
		defaultHours?: number | null;
		/** The date the employee's pay rate takes effect */
		effectiveDate?: string | null;
		/** If set to True, employee will be paid automatically using defaultHours */
		isAutoPay?: boolean | null;
		/** Employee current pay frequency. Common values are `A` (Annual), `B` (Bi-Weekly), `D` (Daily), `M` (Monthly), `S` (Semi-Monthly), `Q` (Quarterly), `W` (Weekly) */
		payFrequency?: string | null;
		/** Employee pay type (rate code). Valid values are `Hourly` or `Salary` */
		payType?: string | null;
		/** Employee base rate frequency used with payType Hourly. Common values are `Hour`, `Week`. Default is `Hour` */
		ratePer?: string | null;
		/** The effective dated type of the pay rate record */
		rateType?: string | null;
		/** Employee gross salary per pay period used with payType Salary */
		salary?: number | null;
	}> | null;
}>;

/** The pay statement details model */
export type PaylocityPaystatementsListdetailsbycheckdatepayStatementDetails = {
	/** Amount */
	amount?: number | null;
	/** Check date */
	checkDate?: string | null;
	/** Det */
	det?: string | null;
	/** Det code */
	detCode?: string | null;
	/** Det type */
	detType?: string | null;
	/** Eligible compensation */
	eligibleCompensation?: number | null;
	/** Hours */
	hours?: number | null;
	/** Rate */
	rate?: number | null;
	/** Transaction number */
	transactionNumber?: number | null;
	/** Transaction type */
	transactionType?: string | null;
	/** Year */
	year?: number | null;
};

/** The pay statement details model */
export type PaylocityPaystatementsListdetailsbyyearpayStatementDetails = {
	/** Amount */
	amount?: number | null;
	/** Check date */
	checkDate?: string | null;
	/** Det */
	det?: string | null;
	/** Det code */
	detCode?: string | null;
	/** Det type */
	detType?: string | null;
	/** Eligible compensation */
	eligibleCompensation?: number | null;
	/** Hours */
	hours?: number | null;
	/** Rate */
	rate?: number | null;
	/** Transaction number */
	transactionNumber?: number | null;
	/** Transaction type */
	transactionType?: string | null;
	/** Year */
	year?: number | null;
};

/** The pay statement summary model */
export type PaylocityPaystatementsListsummariesbycheckdatepayStatementSummary =
	{
		/** Auto pay */
		autoPay?: boolean | null;
		/** Begin date */
		beginDate?: string | null;
		/** Check date */
		checkDate?: string | null;
		/** Check number */
		checkNumber?: number | null;
		/** Direct deposit amount */
		directDepositAmount?: number | null;
		/** End date */
		endDate?: string | null;
		/** Gross pay */
		grossPay?: number | null;
		/** Hours */
		hours?: number | null;
		/** Net check */
		netCheck?: number | null;
		/** Net pay */
		netPay?: number | null;
		/** Overtime dollars */
		overtimeDollars?: number | null;
		/** Overtime hours */
		overtimeHours?: number | null;
		/** Process */
		process?: number | null;
		/** Regular dollars */
		regularDollars?: number | null;
		/** Regular hours */
		regularHours?: number | null;
		/** Transaction number */
		transactionNumber?: number | null;
		/** Voucher number */
		voucherNumber?: number | null;
		/** Workers comp code */
		workersCompCode?: string | null;
		/** Year */
		year?: number | null;
	};

/** The pay statement summary model */
export type PaylocityPaystatementsListsummariesbyyearpayStatementSummary = {
	/** Auto pay */
	autoPay?: boolean | null;
	/** Begin date */
	beginDate?: string | null;
	/** Check date */
	checkDate?: string | null;
	/** Check number */
	checkNumber?: number | null;
	/** Direct deposit amount */
	directDepositAmount?: number | null;
	/** End date */
	endDate?: string | null;
	/** Gross pay */
	grossPay?: number | null;
	/** Hours */
	hours?: number | null;
	/** Net check */
	netCheck?: number | null;
	/** Net pay */
	netPay?: number | null;
	/** Overtime dollars */
	overtimeDollars?: number | null;
	/** Overtime hours */
	overtimeHours?: number | null;
	/** Process */
	process?: number | null;
	/** Regular dollars */
	regularDollars?: number | null;
	/** Regular hours */
	regularHours?: number | null;
	/** Transaction number */
	transactionNumber?: number | null;
	/** Voucher number */
	voucherNumber?: number | null;
	/** Workers comp code */
	workersCompCode?: string | null;
	/** Year */
	year?: number | null;
};

/** The sensitive data model */
export type PaylocitySensitivedataGetsensitiveData = {
	/** Add or update disability data. */
	disability?: {
		/** Description of employee's disability or accommodation.<br />Max length: 50 */
		disability?: string | null;
		/** Add or update employee's disability classifications */
		disabilityClassifications?: Array<{
			/** Indicates the type of disability. This field is only allowed if hasDisability is set to 1=Yes. Values include:<br /><br />Auditory<br />Cognitive, learning, and neurological<br />Physical<br />Speech<br />Vision<br />Prefer not to say<br /><br />Valid values can be obtained from Company Codes… */
			classification?: string | null;
		}> | null;
		/** Indicates if the employee has a disability. Values include:<br /><br />0 = No<br />1 = Yes<br />2 = Prefer not to say */
		hasDisability?: string | null;
	} | null;
	/** Add or update ethnicity data. */
	ethnicity?: {
		/** Employee's legal ethnicity or race.<br />A = Asian<br />B = Black<br />H = Hispanic<br />I = American Indian<br />N = Native Hawaiian or Pacific Islander<br />T = Two or More Races<br />W = White<br /><br />Valid values can be obtained from Company Codes endpoint, codeResource = ethnicity */
		ethnicity?: string | null;
		/** Add or update Ethnic Racial Identity */
		ethnicRacialIdentities?: Array<{
			/** Employee's preferred or chosen ethnicity or race.<br />Max length: 40. */
			description?: string | null;
		}> | null;
	} | null;
	/** Add or update gender data. */
	gender?: {
		/** Specifies whether employee's preferred pronouns will be displayed to co-workers in Community, Directory, etc. Values include:<br /><br />0 = No<br />1 = Yes */
		displayPronouns?: boolean | null;
		/** Employee's preferred or chosen gender identification.<br />Max length: 40 */
		genderIdentityDescription?: string | null;
		/** Employee's self-identification of legal gender. Numerical values include:<br /><br />0 = No<br />1 = Yes<br />2 = Prefer not to say */
		identifyAsLegalGender?: string | null;
		/** Employee's legal gender. Values include:<br /><br />M = Male<br />F = Female<br /><br />Valid values can be obtained from Company Codes endpoint, codeResource = legalGender */
		legalGender?: string | null;
		/** Employee's preferred or chosen pronouns. Values include:<br /><br />He / Him / His<br />She / Her / Hers<br />They / Them / Theirs<br />Prefer not to say<br /><br />Valid values can be obtained from Company Codes endpoint, codeResource = preferredPronouns */
		pronouns?: string | null;
		/** Employee's self-identification of sexual orientation. Values may include values below. Additionally, any custom value may be provided.<br /><br />Asexual<br />Gay / Lesbian<br />Heterosexual / Straight<br />Pansexual<br />Queer<br />Bisexual<br />Prefer not to say */
		sexualOrientation?: string | null;
	} | null;
	/** Add or update veteran data. */
	veteran?: {
		/** Indicates if the employee is a veteran. Values include:<br /><br />0 = No<br />1 = Yes<br />2 = Prefer not to say */
		isVeteran?: string | null;
		/** Employee's Veteran Notes<br />Max length: 50 */
		veteran?: string | null;
	} | null;
};

/** The Tracking Number Response model */
export type PaylocityStagedemployeesCreatetrackingNumberResponse = {
	/** The unique tracking number */
	trackingNumber?: string | null;
};

export type PaylocityOperationInputs = {
	'additionalRates.upsert': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br /> */
		changeReason?: string;
		/** Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br /> */
		costCenter1?: string;
		/** Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br /> */
		costCenter2?: string;
		/** Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br /> */
		costCenter3?: string;
		/** Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br /> */
		effectiveDate: string;
		/** Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br /> */
		endCheckDate?: string;
		/** Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br /> */
		job?: string;
		/** Required. Enter dollar amount that corresponds to the Per selection.<br /> */
		rate: number;
		/** Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br /> */
		rateCode: string;
		/** Not required.<br />Max length: 4000<br /> */
		rateNotes?: string;
		/** Required. Valid values are HOUR or WEEK.<br /> */
		ratePer: string;
		/** Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br /> */
		shift?: string;
	};
	'benefitSetup.upsert': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** Benefit Class code. Values are configured in Paylocity Payroll/HR solution Company > Setup > Benefits > Classes.<br />Max length: 30 */
		benefitClass?: string;
		/** Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		benefitClassEffectiveDate?: string;
		/** Salary used to configure benefits.<br />Decimal(12,2) */
		benefitSalary?: number;
		/** Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		benefitSalaryEffectiveDate?: string;
		/** Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time. */
		doNotApplyAdministrativePeriod?: boolean;
		/** Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time. */
		isMeasureAcaEligibility?: boolean;
	};
	'companyCodes.list': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** Type of Company Code. Common values costcenter1, costcenter2, costcenter3, deductions, earnings, taxes, paygrade, positions. */
		codeResource: string;
	};
	'companySchemas.get': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
	};
	'customFields.list': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** Custom Fields Category */
		category: string;
	};
	'deductions.delete': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** Deduction Code */
		deductionCode: string;
		/** Start Date */
		startDate: string;
	};
	'deductions.list': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
	};
	'deductions.listByCode': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** Deduction Code */
		deductionCode: string;
	};
	'deductions.upsert': {
		deduction?: PaylocityDeductionsUpsertaddUpdateDeductionInput;
	};
	'directDeposits.list': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
	};
	'earnings.delete': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** Earning Code */
		earningCode: string;
		/** Start Date */
		startDate: string;
	};
	'earnings.get': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** Earning Code */
		earningCode: string;
		/** Start Date */
		startDate: string;
	};
	'earnings.list': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
	};
	'earnings.listByCode': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** Earning Code */
		earningCode: string;
	};
	'earnings.upsert': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** Third-party agency associated with earning. Must match Company setup.<br />Max length: 10 */
		agency?: string;
		/** Value that matches CalculationCode to add to gross wages. For percentage (%), enter whole number (10 = 10%). <br />Decimal(12,2) */
		amount?: number;
		/** Year to Date dollar amount not to be exceeded for an earning in the calendar year. Used only with company driven maximums. <br />Decimal(12,2) */
		annualMaximum?: number;
		/** Defines how earnings are calculated. Common values are *% (percentage of gross), flat (flat dollar amount)*. Defaulted to the Company setup calcCode for earning. <br />Max length: 20 */
		calculationCode?: string;
		/** Cost Center associated with earning. Must match Company setup.<br /> Max length: 10 */
		costCenter1?: string;
		/** Cost Center associated with earning. Must match Company setup.<br /> Max length: 10 */
		costCenter2?: string;
		/** Cost Center associated with earning. Must match Company setup.<br /> Max length: 10 */
		costCenter3?: string;
		/** Earning code. Must match Company setup. <br />Max length: 10 */
		earningCode: string;
		/** Date earning is active. Defaulted to run date or check date based on Company setup. Common formats are MM-DD-CCYY, CCYY-MM-DD. */
		effectiveDate?: string;
		/** Stop date of an earning. Common formats are MM-DD-CCYY, CCYY-MM-DD. */
		endDate?: string;
		/** Needed if earning is applied differently from the payroll frequency (one time earning for example).<br /> Max length: 5 */
		frequency?: string;
		/** Dollar amount. The employee earning will stop when the goal amount is reached.<br /> Decimal(12,2) */
		goal?: number;
		/** The value is used in conjunction with the Rate field. When entering Group Term Life Insurance (GTL), it should contain the full amount of the group term life insurance policy. <br /> Decimal(12,2) */
		hoursOrUnits?: number;
		/** Used for ACA. If not entered, defaulted to Company earning setup. */
		isSelfInsured?: boolean;
		/** Job code associated with earnings. Must match Company setup.<br /> Max length: 20 */
		jobCode?: string;
		/** Information to print on the check stub if agency is set up for this earning. <br />Max length: 50 */
		miscellaneousInfo?: string;
		/** Amount already paid to employee toward goal. <br /> Decimal(12,2) */
		paidTowardsGoal?: number;
		/** Maximum amount of the earning on a single paycheck. <br /> Decimal(12,2) */
		payPeriodMaximum?: number;
		/** Minimum amount of the earning on a single paycheck. <br /> Decimal(12,2) */
		payPeriodMinimum?: number;
		/** Rate is used in conjunction with the hoursOrUnits field. <br /> Decimal(12,2) */
		rate?: number;
		/** Rate Code applies to additional pay rates entered for an employee. Must match Company setup. <br /> Max length: 10 */
		rateCode?: string;
		/** Start date of an earning based on payroll calendar. Common formats are MM-DD-CCYY, CCYY-MM-DD. */
		startDate: string;
	};
	'emergencyContacts.upsert': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** 1st address line. */
		address1?: string;
		/** 2nd address line. */
		address2?: string;
		/** City. */
		city?: string;
		/** County. */
		country?: string;
		/** Country. Must be a valid 3 character country code. Common values are *USA* (United States), *CAN* (Canada). */
		county?: string;
		/** Contact email. Must be valid email address format. */
		email?: string;
		/** Required. Contact first name. <br />Max length: 40 */
		firstName: string;
		/** Contact Home Phone. Valid phone format *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed. */
		homePhone?: string;
		/** Required. Contact last name. <br />Max length: 40 */
		lastName: string;
		/** Contact Mobile Phone. Valid phone format *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed. */
		mobilePhone?: string;
		/** Notes. <br />Max length: 1000 */
		notes?: string;
		/** Contact Pager. Valid phone format *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed. */
		pager?: string;
		/** Required. Contact primary phone type. Must match Company setup. Valid values are H (Home), M (Mobile), P (Pager), W (Work) */
		primaryPhone?: string;
		/** Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary). */
		priority?: string;
		/** Required. Contact relationship. Must match Company setup. Common values are Spouse, Mother, Father. */
		relationship?: string;
		/** State or Province. If U.S. address, must be valid 2 character state code. Common values are *IL* (Illinois), *CA* (California). */
		state?: string;
		/** Valid values are *true* or *false*. */
		syncEmployeeInfo?: boolean;
		/** Work Extension. */
		workExtension?: string;
		/** Contact Work Phone. Valid phone format *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed. */
		workPhone?: string;
		/** Postal code. If U.S. address, must be a valid zip code. */
		zip?: string;
	};
	'employees.create': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** Add up to 19 direct deposit accounts in addition to the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with information provided on the request. GET API will not return direct deposit data. */
		additionalDirectDeposit?: Array<{
			/** Account number, entered without special characters and spaces. <br />Max length: 17<br /> */
			accountNumber?: string;
			/** Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br />Max length: 1<br /> */
			accountType?: string;
			/** Amount value to be deposited to the account.<br />Decimal (12,2)<br /> */
			amount?: number;
			/** Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br /> Max length: 5<br /> */
			amountType?: string;
			/** Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br /> */
			blockSpecial?: boolean;
			/** Indicates if account will not pre-note.<br /> */
			isSkipPreNote?: boolean;
			/** Name on the bank account. Defaults to employee's name. <br />Max length: 30<br /> */
			nameOnAccount?: string;
			/** Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br /> */
			preNoteDate?: string;
			/** ABA Transit Routing Number, entered without dashes or spaces. <br />Max length: 9<br /> */
			routingNumber?: string;
		}>;
		/** Add Additional Rates. */
		additionalRate?: Array<{
			/** Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br /> */
			changeReason?: string;
			/** Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br /> */
			costCenter1?: string;
			/** Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br /> */
			costCenter2?: string;
			/** Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br /> */
			costCenter3?: string;
			/** Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br /> */
			effectiveDate?: string;
			/** Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br /> */
			endCheckDate?: string;
			/** Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br /> */
			job?: string;
			/** Required. Enter dollar amount that corresponds to the Per selection.<br /> */
			rate?: number;
			/** Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br /> */
			rateCode?: string;
			/** Not required.<br />Max length: 4000<br /> */
			rateNotes?: string;
			/** Required. Valid values are HOUR or WEEK.<br /> */
			ratePer?: string;
			/** Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br /> */
			shift?: string;
		}>;
		/** Add or update setup values used for employee benefits integration, insurance plan settings, and ACA reporting. */
		benefitSetup?: {
			/** Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br />Max length: 30 */
			benefitClass?: string;
			/** Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			benefitClassEffectiveDate?: string;
			/** Salary used to configure benefits.<br />Decimal(12,2) */
			benefitSalary?: number;
			/** Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			benefitSalaryEffectiveDate?: string;
			/** Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time. */
			doNotApplyAdministrativePeriod?: boolean;
			/** Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time. */
			isMeasureAcaEligibility?: boolean;
		};
		/** Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		birthDate?: string;
		/** Unique identifier for SSO.<br />Max length: 20 */
		coEmpCode?: string;
		/** Company name as defined in Web Pay, applicable with GET requests only.<br /> Max length: 50 */
		companyName?: string;
		/** Employee is paid in this currency. <br />Max length: 30 */
		currency?: string;
		/** Up to 8 custom fields of boolean (checkbox) type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
		customBooleanFields?: Array<{
			/** The custom field category. Acceptable value is 'PayrollAndHR'. */
			category: 'PayrollAndHR';
			/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
			label: string;
			/** The custom boolean field value. */
			value: boolean;
		}>;
		/** Up to 8 custom fields of the date type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
		customDateFields?: Array<{
			/** The custom field category. Acceptable value is 'PayrollAndHR'. */
			category: 'PayrollAndHR';
			/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
			label: string;
			/** The custom date field value. Common formats include MM-DD-CCYY, CCYY-MM-DD. */
			value: string;
		}>;
		/** Up to 8 custom fields of the dropdown type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
		customDropDownFields?: Array<{
			/** The custom field category. Acceptable value is 'PayrollAndHR'. */
			category: 'PayrollAndHR';
			/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
			label: string;
			/** The custom dropdown field value. Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR. Max length: 10. */
			value: string;
		}>;
		/** Up to 8 custom fields of numeric type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
		customNumberFields?: Array<{
			/** The custom field category. Acceptable value is 'PayrollAndHR'. */
			category: 'PayrollAndHR';
			/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
			label: string;
			/** The custom number field value. Decimal (18,6). */
			value: number;
		}>;
		/** Up to 8 custom fields of text type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
		customTextFields?: Array<{
			/** The custom field category. Acceptable value is 'PayrollAndHR'. */
			category: 'PayrollAndHR';
			/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
			label: string;
			/** The custom text field value. Max length: 255. */
			value: string;
		}>;
		/** Add or update home department cost center, position, supervisor, reviewer, employment type, EEO class, pay settings, and union information. */
		departmentPosition?: {
			/** Employee department/position change reason. Must match Company setup. <br />Max length: 15 */
			changeReason?: string;
			/** Employee clock badge number. Defaults to employeeId. <br />Max length: 10 */
			clockBadgeNumber?: string;
			/** Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br />Max length: 10 */
			costCenter1?: string;
			/** Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br />Max length: 10 */
			costCenter2?: string;
			/** Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br />Max length: 10 */
			costCenter3?: string;
			/** The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			effectiveDate?: string;
			/** Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br />Max length: 10 */
			employeeType?: string;
			/** Values are configured in Company > Setup > HR > EEO Classes.<br /> Max length: 10 */
			equalEmploymentOpportunityClass?: string;
			/** Indicates if employee is exempt from minimum wage. */
			isMinimumWageExempt?: boolean;
			/** Indicates if employee is exempt from overtime. */
			isOvertimeExempt?: boolean;
			/** Indicates if employee is a supervisor or reviewer. */
			isSupervisorReviewer?: boolean;
			/** Indicates if union dues are collected. */
			isUnionDuesCollected?: boolean;
			/** Indicates if initiations fees are collected. */
			isUnionInitiationCollected?: boolean;
			/** Employee current job title. <br />Max length: 50 */
			jobTitle?: string;
			/** Employee pay group. Must match Company setup. <br /> Max length: 20 */
			payGroup?: string;
			/** Employee position code. Must match Company setup.<br />Max length: 20 */
			positionCode?: string;
			/** Company number of reviewer.<br />Max length: 9 */
			reviewerCompanyNumber?: string;
			/** Employee id of the reviewer.<br />Max length: 10 */
			reviewerEmployeeId?: string;
			/** Employee work shift.<br />Max length: 255 */
			shift?: string;
			/** Supervisor's company number. Defaults to employee company number.<br />Max length: 9 */
			supervisorCompanyNumber?: string;
			/** EmployeeId of the supervisor. <br />Max length: 10 */
			supervisorEmployeeId?: string;
			/** Indicates if employee receives tips. */
			tipped?: string;
			/** Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			unionAffiliationDate?: string;
			/** Employee union code. Must match Company setup. <br />Max length: 10 */
			unionCode?: string;
			/** Employee union position. Must match Company setup. <br />Max length: 30 */
			unionPosition?: string;
			/** Employee worker compensation code. Must match Company setup.<br /> Max length: 10 */
			workersCompensation?: string;
		};
		/** Indicates if employee has disability status. */
		disabilityDescription?: string;
		/** Add or update Emergency Contacts. */
		emergencyContacts?: Array<{
			/** 1st address line. */
			address1?: string;
			/** 2nd address line. */
			address2?: string;
			/** City. */
			city?: string;
			/** County. */
			country?: string;
			/** Country. Must be a valid 3 character country code. Common values are *USA* (United States), *CAN* (Canada). */
			county?: string;
			/** Contact email. Must be valid email address format. */
			email?: string;
			/** Required. Contact first name. <br />Max length: 40 */
			firstName: string;
			/** Contact Home Phone. Valid phone format *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed. */
			homePhone?: string;
			/** Required. Contact last name. <br />Max length: 40 */
			lastName: string;
			/** Contact Mobile Phone. Valid phone format *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed. */
			mobilePhone?: string;
			/** Notes. <br />Max length: 1000 */
			notes?: string;
			/** Contact Pager. Valid phone format *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed. */
			pager?: string;
			/** Required. Contact primary phone type. Must match Company setup. Valid values are H (Home), M (Mobile), P (Pager), W (Work) */
			primaryPhone?: string;
			/** Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary). */
			priority?: string;
			/** Required. Contact relationship. Must match Company setup. Common values are Spouse, Mother, Father. */
			relationship?: string;
			/** State or Province. If U.S. address, must be valid 2 character state code. Common values are *IL* (Illinois), *CA* (California). */
			state?: string;
			/** Valid values are *true* or *false*. */
			syncEmployeeInfo?: boolean;
			/** Work Extension. */
			workExtension?: string;
			/** Contact Work Phone. Valid phone format *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed. */
			workPhone?: string;
			/** Postal code. If U.S. address, must be a valid zip code. */
			zip?: string;
		}>;
		/** Leave blank to have Web Pay automatically assign the next available employee ID.<br />Max length: 10 */
		employeeId?: string;
		/** Employee ethnicity.<br /> Max length: 10 */
		ethnicity?: string;
		/** Add or update federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions. */
		federalTax?: {
			/** Tax amount. <br />Decimal (12,2) */
			amount?: number;
			/** Federal tax exemptions value. <br />Decimal (12,2) */
			exemptions?: number;
			/** Employee federal filing status. Common values are *S* (Single), *M* (Married).<br />Max length: 50 */
			filingStatus?: string;
			/** Tax percentage. <br />Decimal (12,2) */
			percentage?: number;
			/** Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br />Max length: 10 */
			taxCalculationCode?: string;
		};
		/** Employee first name. <br />Max length: 40 */
		firstName?: string;
		/** Employee gender. Common values *M* (Male), *F* (Female). <br />Max length: 1 */
		gender?: string;
		/** Add or update employee's home address, personal phone numbers, and personal email. */
		homeAddress?: {
			/** 1st address line.<br /> Max length: 40 */
			address1?: string;
			/** 2nd address line. <br /> Max length: 40 */
			address2?: string;
			/** City.<br /> Max length: 40 */
			city?: string;
			/** Country.<br /> Max length: 30 */
			country?: string;
			/** County.<br /> Max length: 30 */
			county?: string;
			/** Email. <br />Max length: 50 */
			emailAddress?: string;
			/** Mobile phone number.<br /> Max length: 12 */
			mobilePhone?: string;
			/** Phone number.<br /> Max length: 12 */
			phone?: string;
			/** Postal code.<br /> Max length: 10 */
			postalCode?: string;
			/** State or province.<br /> Max length: 2 */
			state?: string;
		};
		/** Indicates if employee meets the highly compensated employee criteria. */
		isHighlyCompensated?: boolean;
		/** Indicates whether the employee has to make ROTH catch-up contributions for their retirement plan in the current year. Introduced by SECURE Act 2.0. */
		isRothCatchupRequiredEmployee?: boolean;
		/** Indicates if employee is a smoker. */
		isSmoker?: boolean;
		/** Employee last name. <br />Max length: 40 */
		lastName?: string;
		/** Add, update, or delete local tax code, filing status, and exemptions including PA-PSD taxes. */
		localTax?: Array<{
			/** Local tax exemptions value.<br />Decimal (12,2) */
			exemptions?: number;
			/** Local tax exemptions 2 value.<br />Decimal (12,2) */
			exemptions2?: number;
			/** Employee local tax filing status. Must match specific local tax setup. <br /> Max length: 50 */
			filingStatus?: string;
			/** Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br /> Max length: 9 */
			residentPSD?: string;
			/** Local tax code.<br />Max length: 50 */
			taxCode?: string;
			/** Work location PSD. Must match Company setup. <br /> Max length: 9 */
			workPSD?: string;
		}>;
		/** Add the main direct deposit account. After deposits are made to any additional direct deposit accounts, the remaining net check is deposited in the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay… */
		mainDirectDeposit?: {
			/** Account number, entered without special characters and spaces. <br />Max length: 17 */
			accountNumber?: string;
			/** Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br />Max length: 1 */
			accountType?: string;
			/** Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br /> */
			blockSpecial?: boolean;
			/** Indicates if account will not pre-note. */
			isSkipPreNote?: boolean;
			/** Name on the bank account. Defaults to employee's name. <br />Max length: 30<br /> */
			nameOnAccount?: string;
			/** Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			preNoteDate?: string;
			/** ABA Transit Routing Number, entered without dashes or spaces. <br />Max length: 9 */
			routingNumber?: string;
		};
		/** Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br />Max length: 10 */
		maritalStatus?: string;
		/** Employee middle name.<br /> Max length: 20 */
		middleName?: string;
		/** Add or update non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information. */
		nonPrimaryStateTax?: {
			/** State tax code.<br /> Max length: 50 */
			amount?: number;
			/** State tax exemptions value.<br />Decimal (12,2) */
			exemptions?: number;
			/** State tax exemptions 2 value.<br />Decimal (12,2) */
			exemptions2?: number;
			/** Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br />Max length: 50 */
			filingStatus?: string;
			/** State Tax percentage. <br />Decimal (12,2) */
			percentage?: number;
			/** Non-primary state tax reciprocity code.<br /> Max length: 50 */
			reciprocityCode?: string;
			/** Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br />Max length: 10 */
			specialCheckCalc?: string;
			/** Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br />Max length: 10 */
			taxCalculationCode?: string;
			/** State tax code.<br /> Max length: 50 */
			taxCode?: string;
		};
		/** Percentage of employee's ownership in the company, entered as a whole number. <br /> Decimal (12,2) */
		ownerPercent?: number;
		/** Employee preferred display name.<br /> Max length: 20 */
		preferredName?: string;
		/** Add or update hourly or salary pay rate, effective date, and pay frequency. */
		primaryPayRate?: {
			/** Employee annual salary.<br />Decimal (12,2) */
			annualSalary?: number;
			/** Employee base rate, used for Hourly employees. <br />Decimal (12,2) */
			baseRate?: number;
			/** The date of the first check on which the new pay rate will appear. This value is only applicable when updating an existing employee. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			beginCheckDate?: string;
			/** Pay rate change reason.<br /> Max length: 30 */
			changeReason?: string;
			/** Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br />Decimal (12,2) */
			defaultHours?: number;
			/** The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			effectiveDate?: string;
			/** If set to *True*, employee will be paid automatically using defaultHours. */
			isAutoPay?: boolean;
			/** Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br />Max length: 5 */
			payFrequency?: string;
			/** Employee pay grade. Must match Company setup. <br /> Max length: 10 */
			payGrade?: string;
			/** Pay rate notes regarding employee.<br /> Max length: 250 */
			payRateNote?: string;
			/** Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br />Max length: 10 */
			payType?: string;
			/** Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br />Max length: 10 */
			ratePer?: string;
			/** Employee gross salary per pay period used with payType Salary.<br />Decimal (12,2) */
			salary?: number;
		};
		/** Add or update primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed. Sending an updated primary state will replace the current primary state. */
		primaryStateTax?: {
			/** State tax code.<br /> Max length: 50 */
			amount?: number;
			/** State tax exemptions value.<br />Decimal (12,2) */
			exemptions?: number;
			/** State tax exemptions 2 value.<br />Decimal (12,2) */
			exemptions2?: number;
			/** Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br />Max length: 50 */
			filingStatus?: string;
			/** State Tax percentage. <br />Decimal (12,2) */
			percentage?: number;
			/** Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br />Max length: 10 */
			specialCheckCalc?: string;
			/** Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br />Max length: 10 */
			taxCalculationCode?: string;
			/** State tax code.<br /> Max length: 50 */
			taxCode?: string;
		};
		/** Prior last name if applicable.<br />Max length: 40 */
		priorLastName?: string;
		/** Employee preferred salutation. <br />Max length: 10 */
		salutation?: string;
		/** Employee social security number. Leave it blank if valid social security number not available. <br />Max length: 11 */
		ssn?: string;
		/** Add or update employee status, change reason, effective date, and adjusted seniority date. Note that companies that are still in Implementation cannot hire future employees. */
		status?: {
			/** Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			adjustedSeniorityDate?: string;
			/** Employee status change reason. Must match Company setup.<br /> Max length: 15 */
			changeReason?: string;
			/** Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			effectiveDate?: string;
			/** Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br />Max length: 20 */
			employeeStatus?: string;
			/** Employee hired date. Updates to hire date are not allowed and will be ignored. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			hireDate?: string;
			/** Indicates if employee eligible for rehire. */
			isEligibleForRehire?: boolean;
			/** Rehire date if employee is rehired. Updates to re-hire date are not allowed and will be ignored. Common formats are *MM-DD-CCYY, CCYY-MM-DD*. */
			reHireDate?: string;
		};
		/** Employee name suffix. Common values are *Jr, Sr, II*.<br />Max length: 30 */
		suffix?: string;
		/** Add tax form, 1099 exempt reasons and notes, and 943 agricultural employee information. Once the employee receives wages, this information cannot be updated. Add or update SUI tax state, retirement plan, and statutory information. */
		taxSetup?: {
			/** Notes for FITW exemption.<br /> Max length: 250 */
			fitwExemptNotes?: string;
			/** Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br /> Max length: 30 */
			fitwExemptReason?: string;
			/** Notes for FUTA exemption.<br /> Max length: 250 */
			futaExemptNotes?: string;
			/** Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br /> Max length: 30 */
			futaExemptReason?: string;
			/** Indicates if employee in agriculture or farming. */
			isEmployee943?: boolean;
			/** Indicates if employee is eligible for pension. */
			isPension?: boolean;
			/** Indicates if employee is statutory. */
			isStatutory?: boolean;
			/** Notes for Medicare exemption.<br /> Max length: 250 */
			medExemptNotes?: string;
			/** Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br /> Max length: 30 */
			medExemptReason?: string;
			/** Notes for SITW exemption.<br /> Max length: 250 */
			sitwExemptNotes?: string;
			/** Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br /> Max length: 30 */
			sitwExemptReason?: string;
			/** Notes for Social Security exemption.<br /> Max length: 250 */
			ssExemptNotes?: string;
			/** Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br /> Max length: 30 */
			ssExemptReason?: string;
			/** Notes for SUI exemption.<br /> Max length: 250 */
			suiExemptNotes?: string;
			/** Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br /> Max length: 30 */
			suiExemptReason?: string;
			/** Employee SUI (State Unemployment Insurance) state. <br />Max length: 2 */
			suiState?: string;
			/** Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br />Max length: 1 */
			taxDistributionCode1099R?: string;
			/** Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R, 1099NEC, Non-US*. Default is W2. <br />Max length: 15 */
			taxForm?: string;
		};
		/** Indicates if employee is a veteran. */
		veteranDescription?: string;
		/** Add or update Web Time badge number and charge rate and synchronize Web Pay and Web Time employee data. */
		webTime?: {
			/** Badge number usually issued for time and attendance system use. <br />Max length: 50 */
			badgeNumber?: string;
			/** Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br />Decimal (12,2) */
			chargeRate?: number;
			/** If set to true, changes to employee data will be reflected in Web Time. */
			isTimeLaborEnabled?: boolean;
		};
		/** Add or update employee's work address, phone numbers, and email. Work Location drop down field is not included. */
		workAddress?: {
			/** 1st address line.<br /> Max length: 40 */
			address1?: string;
			/** 2nd address line. <br /> Max length: 40 */
			address2?: string;
			/** City.<br /> Max length: 40 */
			city?: string;
			/** Country.<br /> Max length: 30 */
			country?: string;
			/** County.<br /> Max length: 30 */
			county?: string;
			/** Email. <br />Max length: 50 */
			emailAddress?: string;
			/** Work Location name. <br />Max length: 50 */
			location?: string;
			/** Employee mail stop.<br /> Max length: 10 */
			mailStop?: string;
			/** Mobile phone number.<br /> Max length: 12 */
			mobilePhone?: string;
			/** Employee pager number.<br /> Max length: 20 */
			pager?: string;
			/** Phone number.<br /> Max length: 12 */
			phone?: string;
			/** Phone number extension.<br /> Max length: 10 */
			phoneExtension?: string;
			/** Postal code.<br /> Max length: 10 */
			postalCode?: string;
			/** State or province.<br /> Max length: 2 */
			state?: string;
		};
		/** Add or update I-9 work authorization information. */
		workEligibility?: {
			/** Employee USCIS or Admission Number. <br /> Must be 7-10 characters and may begin with an 'A' */
			alienOrAdmissionDocumentNumber?: string;
			/** The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*. */
			attestedDate?: string;
			/** If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br /> Max length: 30 */
			countryOfIssuance?: string;
			/** Foreign Passport Number.<br /> Max length: 50 */
			foreignPassportNumber?: string;
			/** Form I-94 admission number.<br /> Must be 11 numeric characters */
			i94AdmissionNumber?: string;
			/** Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			i9DateVerified?: string;
			/** Notes regarding employee's i9.<br /> Max length: 4000 */
			i9Notes?: string;
			/** Indicates if employee I9 is verified. */
			isI9Verified?: boolean;
			/** Indicates if employee SSN is verified. */
			isSsnVerified?: boolean;
			/** The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			ssnDateVerified?: string;
			/** Notes regarding employee's SSN.<br /> Max length: 4000 */
			ssnNotes?: string;
			/** Employee Visa type. Must match one of the system coded values.<br /> Max length: 100 */
			visaType?: string;
			/** Employee work authorization. Must match one of the system coded values.<br /> Max length: 100 */
			workAuthorization?: string;
			/** End date of employee work eligibility. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			workUntil?: string;
		};
	};
	'employees.get': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
	};
	'employees.list': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** Number of records per page. Default value is 25. */
		pagesize?: number;
		/** Page number to retrieve; page numbers are 0-based (so to get the first page of results, pass pagenumber=0). Default value is 0. */
		pagenumber?: number;
		/** Whether to include the total record count in the header's X-Pcty-Total-Count property. Default value is true. */
		includetotalcount?: boolean;
	};
	'employees.searchStatuses': {
		/** Company Id */
		companyId: string;
		/** A flag that defines which effective dated records should be returned. If not defined the response body will contain the only the current status for each employee. */
		effectiveDateFlag?: 'History' | 'Future' | 'All';
		/** The employee IDs to search employee statuses for */
		employeeIds?: Array<string>;
	};
	'employees.update': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** Add up to 19 direct deposit accounts in addition to the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with information provided on the request. GET API will not return direct deposit data. */
		additionalDirectDeposit?: Array<{
			/** Account number, entered without special characters and spaces. <br />Max length: 17<br /> */
			accountNumber?: string;
			/** Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br />Max length: 1<br /> */
			accountType?: string;
			/** Amount value to be deposited to the account.<br />Decimal (12,2)<br /> */
			amount?: number;
			/** Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br /> Max length: 5<br /> */
			amountType?: string;
			/** Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br /> */
			blockSpecial?: boolean;
			/** Indicates if account will not pre-note.<br /> */
			isSkipPreNote?: boolean;
			/** Name on the bank account. Defaults to employee's name. <br />Max length: 30<br /> */
			nameOnAccount?: string;
			/** Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br /> */
			preNoteDate?: string;
			/** ABA Transit Routing Number, entered without dashes or spaces. <br />Max length: 9<br /> */
			routingNumber?: string;
		}>;
		/** Add Additional Rates. */
		additionalRate?: Array<{
			/** Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br /> */
			changeReason?: string;
			/** Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br /> */
			costCenter1?: string;
			/** Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br /> */
			costCenter2?: string;
			/** Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br /> */
			costCenter3?: string;
			/** Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br /> */
			effectiveDate?: string;
			/** Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br /> */
			endCheckDate?: string;
			/** Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br /> */
			job?: string;
			/** Required. Enter dollar amount that corresponds to the Per selection.<br /> */
			rate?: number;
			/** Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br /> */
			rateCode?: string;
			/** Not required.<br />Max length: 4000<br /> */
			rateNotes?: string;
			/** Required. Valid values are HOUR or WEEK.<br /> */
			ratePer?: string;
			/** Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br /> */
			shift?: string;
		}>;
		/** Add or update setup values used for employee benefits integration, insurance plan settings, and ACA reporting. */
		benefitSetup?: {
			/** Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br />Max length: 30 */
			benefitClass?: string;
			/** Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			benefitClassEffectiveDate?: string;
			/** Salary used to configure benefits.<br />Decimal(12,2) */
			benefitSalary?: number;
			/** Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			benefitSalaryEffectiveDate?: string;
			/** Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time. */
			doNotApplyAdministrativePeriod?: boolean;
			/** Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time. */
			isMeasureAcaEligibility?: boolean;
		};
		/** Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		birthDate?: string;
		/** Unique identifier for SSO.<br />Max length: 20 */
		coEmpCode?: string;
		/** Company name as defined in Web Pay, applicable with GET requests only.<br /> Max length: 50 */
		companyName?: string;
		/** Employee is paid in this currency. <br />Max length: 30 */
		currency?: string;
		/** Up to 8 custom fields of boolean (checkbox) type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
		customBooleanFields?: Array<{
			/** The custom field category. Acceptable value is 'PayrollAndHR'. */
			category: 'PayrollAndHR';
			/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
			label: string;
			/** The custom boolean field value. */
			value: boolean;
		}>;
		/** Up to 8 custom fields of the date type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
		customDateFields?: Array<{
			/** The custom field category. Acceptable value is 'PayrollAndHR'. */
			category: 'PayrollAndHR';
			/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
			label: string;
			/** The custom date field value. Common formats include MM-DD-CCYY, CCYY-MM-DD. */
			value: string;
		}>;
		/** Up to 8 custom fields of the dropdown type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
		customDropDownFields?: Array<{
			/** The custom field category. Acceptable value is 'PayrollAndHR'. */
			category: 'PayrollAndHR';
			/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
			label: string;
			/** The custom dropdown field value. Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR. Max length: 10. */
			value: string;
		}>;
		/** Up to 8 custom fields of numeric type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
		customNumberFields?: Array<{
			/** The custom field category. Acceptable value is 'PayrollAndHR'. */
			category: 'PayrollAndHR';
			/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
			label: string;
			/** The custom number field value. Decimal (18,6). */
			value: number;
		}>;
		/** Up to 8 custom fields of text type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
		customTextFields?: Array<{
			/** The custom field category. Acceptable value is 'PayrollAndHR'. */
			category: 'PayrollAndHR';
			/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
			label: string;
			/** The custom text field value. Max length: 255. */
			value: string;
		}>;
		/** Add or update home department cost center, position, supervisor, reviewer, employment type, EEO class, pay settings, and union information. */
		departmentPosition?: {
			/** Employee department/position change reason. Must match Company setup. <br />Max length: 15 */
			changeReason?: string;
			/** Employee clock badge number. Defaults to employeeId. <br />Max length: 10 */
			clockBadgeNumber?: string;
			/** Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br />Max length: 10 */
			costCenter1?: string;
			/** Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br />Max length: 10 */
			costCenter2?: string;
			/** Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br />Max length: 10 */
			costCenter3?: string;
			/** The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			effectiveDate?: string;
			/** Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br />Max length: 10 */
			employeeType?: string;
			/** Values are configured in Company > Setup > HR > EEO Classes.<br /> Max length: 10 */
			equalEmploymentOpportunityClass?: string;
			/** Indicates if employee is exempt from minimum wage. */
			isMinimumWageExempt?: boolean;
			/** Indicates if employee is exempt from overtime. */
			isOvertimeExempt?: boolean;
			/** Indicates if employee is a supervisor or reviewer. */
			isSupervisorReviewer?: boolean;
			/** Indicates if union dues are collected. */
			isUnionDuesCollected?: boolean;
			/** Indicates if initiations fees are collected. */
			isUnionInitiationCollected?: boolean;
			/** Employee current job title. <br />Max length: 50 */
			jobTitle?: string;
			/** Employee pay group. Must match Company setup. <br /> Max length: 20 */
			payGroup?: string;
			/** Employee position code. Must match Company setup.<br />Max length: 20 */
			positionCode?: string;
			/** Company number of reviewer.<br />Max length: 9 */
			reviewerCompanyNumber?: string;
			/** Employee id of the reviewer.<br />Max length: 10 */
			reviewerEmployeeId?: string;
			/** Employee work shift.<br />Max length: 255 */
			shift?: string;
			/** Supervisor's company number. Defaults to employee company number.<br />Max length: 9 */
			supervisorCompanyNumber?: string;
			/** EmployeeId of the supervisor. <br />Max length: 10 */
			supervisorEmployeeId?: string;
			/** Indicates if employee receives tips. */
			tipped?: string;
			/** Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			unionAffiliationDate?: string;
			/** Employee union code. Must match Company setup. <br />Max length: 10 */
			unionCode?: string;
			/** Employee union position. Must match Company setup. <br />Max length: 30 */
			unionPosition?: string;
			/** Employee worker compensation code. Must match Company setup.<br /> Max length: 10 */
			workersCompensation?: string;
		};
		/** Indicates if employee has disability status. */
		disabilityDescription?: string;
		/** Add or update Emergency Contacts. */
		emergencyContacts?: Array<{
			/** 1st address line. */
			address1?: string;
			/** 2nd address line. */
			address2?: string;
			/** City. */
			city?: string;
			/** County. */
			country?: string;
			/** Country. Must be a valid 3 character country code. Common values are *USA* (United States), *CAN* (Canada). */
			county?: string;
			/** Contact email. Must be valid email address format. */
			email?: string;
			/** Required. Contact first name. <br />Max length: 40 */
			firstName: string;
			/** Contact Home Phone. Valid phone format *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed. */
			homePhone?: string;
			/** Required. Contact last name. <br />Max length: 40 */
			lastName: string;
			/** Contact Mobile Phone. Valid phone format *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed. */
			mobilePhone?: string;
			/** Notes. <br />Max length: 1000 */
			notes?: string;
			/** Contact Pager. Valid phone format *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed. */
			pager?: string;
			/** Required. Contact primary phone type. Must match Company setup. Valid values are H (Home), M (Mobile), P (Pager), W (Work) */
			primaryPhone?: string;
			/** Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary). */
			priority?: string;
			/** Required. Contact relationship. Must match Company setup. Common values are Spouse, Mother, Father. */
			relationship?: string;
			/** State or Province. If U.S. address, must be valid 2 character state code. Common values are *IL* (Illinois), *CA* (California). */
			state?: string;
			/** Valid values are *true* or *false*. */
			syncEmployeeInfo?: boolean;
			/** Work Extension. */
			workExtension?: string;
			/** Contact Work Phone. Valid phone format *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed. */
			workPhone?: string;
			/** Postal code. If U.S. address, must be a valid zip code. */
			zip?: string;
		}>;
		/** Employee ethnicity.<br /> Max length: 10 */
		ethnicity?: string;
		/** Add or update federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions. */
		federalTax?: {
			/** Tax amount. <br />Decimal (12,2) */
			amount?: number;
			/** Federal tax exemptions value. <br />Decimal (12,2) */
			exemptions?: number;
			/** Employee federal filing status. Common values are *S* (Single), *M* (Married).<br />Max length: 50 */
			filingStatus?: string;
			/** Tax percentage. <br />Decimal (12,2) */
			percentage?: number;
			/** Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br />Max length: 10 */
			taxCalculationCode?: string;
		};
		/** Employee first name. <br />Max length: 40 */
		firstName?: string;
		/** Employee gender. Common values *M* (Male), *F* (Female). <br />Max length: 1 */
		gender?: string;
		/** Add or update employee's home address, personal phone numbers, and personal email. */
		homeAddress?: {
			/** 1st address line.<br /> Max length: 40 */
			address1?: string;
			/** 2nd address line. <br /> Max length: 40 */
			address2?: string;
			/** City.<br /> Max length: 40 */
			city?: string;
			/** Country.<br /> Max length: 30 */
			country?: string;
			/** County.<br /> Max length: 30 */
			county?: string;
			/** Email. <br />Max length: 50 */
			emailAddress?: string;
			/** Mobile phone number.<br /> Max length: 12 */
			mobilePhone?: string;
			/** Phone number.<br /> Max length: 12 */
			phone?: string;
			/** Postal code.<br /> Max length: 10 */
			postalCode?: string;
			/** State or province.<br /> Max length: 2 */
			state?: string;
		};
		/** Indicates if employee meets the highly compensated employee criteria. */
		isHighlyCompensated?: boolean;
		/** Indicates whether the employee has to make ROTH catch-up contributions for their retirement plan in the current year. Introduced by SECURE Act 2.0. */
		isRothCatchupRequiredEmployee?: boolean;
		/** Indicates if employee is a smoker. */
		isSmoker?: boolean;
		/** Employee last name. <br />Max length: 40 */
		lastName?: string;
		/** Add, update, or delete local tax code, filing status, and exemptions including PA-PSD taxes. */
		localTax?: Array<{
			/** Local tax exemptions value.<br />Decimal (12,2) */
			exemptions?: number;
			/** Local tax exemptions 2 value.<br />Decimal (12,2) */
			exemptions2?: number;
			/** Employee local tax filing status. Must match specific local tax setup. <br /> Max length: 50 */
			filingStatus?: string;
			/** Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br /> Max length: 9 */
			residentPSD?: string;
			/** Local tax code.<br />Max length: 50 */
			taxCode?: string;
			/** Work location PSD. Must match Company setup. <br /> Max length: 9 */
			workPSD?: string;
		}>;
		/** Add the main direct deposit account. After deposits are made to any additional direct deposit accounts, the remaining net check is deposited in the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay… */
		mainDirectDeposit?: {
			/** Account number, entered without special characters and spaces. <br />Max length: 17 */
			accountNumber?: string;
			/** Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br />Max length: 1 */
			accountType?: string;
			/** Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br /> */
			blockSpecial?: boolean;
			/** Indicates if account will not pre-note. */
			isSkipPreNote?: boolean;
			/** Name on the bank account. Defaults to employee's name. <br />Max length: 30<br /> */
			nameOnAccount?: string;
			/** Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			preNoteDate?: string;
			/** ABA Transit Routing Number, entered without dashes or spaces. <br />Max length: 9 */
			routingNumber?: string;
		};
		/** Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br />Max length: 10 */
		maritalStatus?: string;
		/** Employee middle name.<br /> Max length: 20 */
		middleName?: string;
		/** Add or update non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information. */
		nonPrimaryStateTax?: {
			/** State tax code.<br /> Max length: 50 */
			amount?: number;
			/** State tax exemptions value.<br />Decimal (12,2) */
			exemptions?: number;
			/** State tax exemptions 2 value.<br />Decimal (12,2) */
			exemptions2?: number;
			/** Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br />Max length: 50 */
			filingStatus?: string;
			/** State Tax percentage. <br />Decimal (12,2) */
			percentage?: number;
			/** Non-primary state tax reciprocity code.<br /> Max length: 50 */
			reciprocityCode?: string;
			/** Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br />Max length: 10 */
			specialCheckCalc?: string;
			/** Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br />Max length: 10 */
			taxCalculationCode?: string;
			/** State tax code.<br /> Max length: 50 */
			taxCode?: string;
		};
		/** Percentage of employee's ownership in the company, entered as a whole number. <br /> Decimal (12,2) */
		ownerPercent?: number;
		/** Employee preferred display name.<br /> Max length: 20 */
		preferredName?: string;
		/** Add or update hourly or salary pay rate, effective date, and pay frequency. */
		primaryPayRate?: {
			/** Employee annual salary.<br />Decimal (12,2) */
			annualSalary?: number;
			/** Employee base rate, used for Hourly employees. <br />Decimal (12,2) */
			baseRate?: number;
			/** The date of the first check on which the new pay rate will appear. This value is only applicable when updating an existing employee. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			beginCheckDate?: string;
			/** Pay rate change reason.<br /> Max length: 30 */
			changeReason?: string;
			/** Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br />Decimal (12,2) */
			defaultHours?: number;
			/** The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			effectiveDate?: string;
			/** If set to *True*, employee will be paid automatically using defaultHours. */
			isAutoPay?: boolean;
			/** Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br />Max length: 5 */
			payFrequency?: string;
			/** Employee pay grade. Must match Company setup. <br /> Max length: 10 */
			payGrade?: string;
			/** Pay rate notes regarding employee.<br /> Max length: 250 */
			payRateNote?: string;
			/** Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br />Max length: 10 */
			payType?: string;
			/** Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br />Max length: 10 */
			ratePer?: string;
			/** Employee gross salary per pay period used with payType Salary.<br />Decimal (12,2) */
			salary?: number;
		};
		/** Add or update primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed. Sending an updated primary state will replace the current primary state. */
		primaryStateTax?: {
			/** State tax code.<br /> Max length: 50 */
			amount?: number;
			/** State tax exemptions value.<br />Decimal (12,2) */
			exemptions?: number;
			/** State tax exemptions 2 value.<br />Decimal (12,2) */
			exemptions2?: number;
			/** Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br />Max length: 50 */
			filingStatus?: string;
			/** State Tax percentage. <br />Decimal (12,2) */
			percentage?: number;
			/** Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br />Max length: 10 */
			specialCheckCalc?: string;
			/** Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br />Max length: 10 */
			taxCalculationCode?: string;
			/** State tax code.<br /> Max length: 50 */
			taxCode?: string;
		};
		/** Prior last name if applicable.<br />Max length: 40 */
		priorLastName?: string;
		/** Employee preferred salutation. <br />Max length: 10 */
		salutation?: string;
		/** Employee social security number. Leave it blank if valid social security number not available. <br />Max length: 11 */
		ssn?: string;
		/** Add or update employee status, change reason, effective date, and adjusted seniority date. Note that companies that are still in Implementation cannot hire future employees. */
		status?: {
			/** Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			adjustedSeniorityDate?: string;
			/** Employee status change reason. Must match Company setup.<br /> Max length: 15 */
			changeReason?: string;
			/** Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			effectiveDate?: string;
			/** Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br />Max length: 20 */
			employeeStatus?: string;
			/** Employee hired date. Updates to hire date are not allowed and will be ignored. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			hireDate?: string;
			/** Indicates if employee eligible for rehire. */
			isEligibleForRehire?: boolean;
			/** Rehire date if employee is rehired. Updates to re-hire date are not allowed and will be ignored. Common formats are *MM-DD-CCYY, CCYY-MM-DD*. */
			reHireDate?: string;
		};
		/** Employee name suffix. Common values are *Jr, Sr, II*.<br />Max length: 30 */
		suffix?: string;
		/** Add tax form, 1099 exempt reasons and notes, and 943 agricultural employee information. Once the employee receives wages, this information cannot be updated. Add or update SUI tax state, retirement plan, and statutory information. */
		taxSetup?: {
			/** Notes for FITW exemption.<br /> Max length: 250 */
			fitwExemptNotes?: string;
			/** Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br /> Max length: 30 */
			fitwExemptReason?: string;
			/** Notes for FUTA exemption.<br /> Max length: 250 */
			futaExemptNotes?: string;
			/** Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br /> Max length: 30 */
			futaExemptReason?: string;
			/** Indicates if employee in agriculture or farming. */
			isEmployee943?: boolean;
			/** Indicates if employee is eligible for pension. */
			isPension?: boolean;
			/** Indicates if employee is statutory. */
			isStatutory?: boolean;
			/** Notes for Medicare exemption.<br /> Max length: 250 */
			medExemptNotes?: string;
			/** Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br /> Max length: 30 */
			medExemptReason?: string;
			/** Notes for SITW exemption.<br /> Max length: 250 */
			sitwExemptNotes?: string;
			/** Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br /> Max length: 30 */
			sitwExemptReason?: string;
			/** Notes for Social Security exemption.<br /> Max length: 250 */
			ssExemptNotes?: string;
			/** Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br /> Max length: 30 */
			ssExemptReason?: string;
			/** Notes for SUI exemption.<br /> Max length: 250 */
			suiExemptNotes?: string;
			/** Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br /> Max length: 30 */
			suiExemptReason?: string;
			/** Employee SUI (State Unemployment Insurance) state. <br />Max length: 2 */
			suiState?: string;
			/** Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br />Max length: 1 */
			taxDistributionCode1099R?: string;
			/** Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R, 1099NEC, Non-US*. Default is W2. <br />Max length: 15 */
			taxForm?: string;
		};
		/** Indicates if employee is a veteran. */
		veteranDescription?: string;
		/** Add or update Web Time badge number and charge rate and synchronize Web Pay and Web Time employee data. */
		webTime?: {
			/** Badge number usually issued for time and attendance system use. <br />Max length: 50 */
			badgeNumber?: string;
			/** Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br />Decimal (12,2) */
			chargeRate?: number;
			/** If set to true, changes to employee data will be reflected in Web Time. */
			isTimeLaborEnabled?: boolean;
		};
		/** Add or update employee's work address, phone numbers, and email. Work Location drop down field is not included. */
		workAddress?: {
			/** 1st address line.<br /> Max length: 40 */
			address1?: string;
			/** 2nd address line. <br /> Max length: 40 */
			address2?: string;
			/** City.<br /> Max length: 40 */
			city?: string;
			/** Country.<br /> Max length: 30 */
			country?: string;
			/** County.<br /> Max length: 30 */
			county?: string;
			/** Email. <br />Max length: 50 */
			emailAddress?: string;
			/** Work Location name. <br />Max length: 50 */
			location?: string;
			/** Employee mail stop.<br /> Max length: 10 */
			mailStop?: string;
			/** Mobile phone number.<br /> Max length: 12 */
			mobilePhone?: string;
			/** Employee pager number.<br /> Max length: 20 */
			pager?: string;
			/** Phone number.<br /> Max length: 12 */
			phone?: string;
			/** Phone number extension.<br /> Max length: 10 */
			phoneExtension?: string;
			/** Postal code.<br /> Max length: 10 */
			postalCode?: string;
			/** State or province.<br /> Max length: 2 */
			state?: string;
		};
		/** Add or update I-9 work authorization information. */
		workEligibility?: {
			/** Employee USCIS or Admission Number. <br /> Must be 7-10 characters and may begin with an 'A' */
			alienOrAdmissionDocumentNumber?: string;
			/** The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*. */
			attestedDate?: string;
			/** If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br /> Max length: 30 */
			countryOfIssuance?: string;
			/** Foreign Passport Number.<br /> Max length: 50 */
			foreignPassportNumber?: string;
			/** Form I-94 admission number.<br /> Must be 11 numeric characters */
			i94AdmissionNumber?: string;
			/** Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			i9DateVerified?: string;
			/** Notes regarding employee's i9.<br /> Max length: 4000 */
			i9Notes?: string;
			/** Indicates if employee I9 is verified. */
			isI9Verified?: boolean;
			/** Indicates if employee SSN is verified. */
			isSsnVerified?: boolean;
			/** The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			ssnDateVerified?: string;
			/** Notes regarding employee's SSN.<br /> Max length: 4000 */
			ssnNotes?: string;
			/** Employee Visa type. Must match one of the system coded values.<br /> Max length: 100 */
			visaType?: string;
			/** Employee work authorization. Must match one of the system coded values.<br /> Max length: 100 */
			workAuthorization?: string;
			/** End date of employee work eligibility. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			workUntil?: string;
		};
	};
	'localTaxes.create': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** Local tax exemptions value.<br />Decimal (12,2) */
		exemptions?: number;
		/** Local tax exemptions 2 value.<br />Decimal (12,2) */
		exemptions2?: number;
		/** Employee local tax filing status. Must match specific local tax setup. <br /> Max length: 50 */
		filingStatus?: string;
		/** Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br /> Max length: 9 */
		residentPSD?: string;
		/** Local tax code.<br />Max length: 50 */
		taxCode?: string;
		/** Work location PSD. Must match Company setup. <br /> Max length: 9 */
		workPSD?: string;
	};
	'localTaxes.delete': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** Tax Code */
		taxCode: string;
	};
	'localTaxes.get': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** Tax Code */
		taxCode: string;
	};
	'localTaxes.list': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
	};
	'localTaxes.update': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** Tax Code */
		taxCode: string;
		/** Local tax exemptions value.<br />Decimal (12,2) */
		exemptions?: number;
		/** Local tax exemptions 2 value.<br />Decimal (12,2) */
		exemptions2?: number;
		/** Employee local tax filing status. Must match specific local tax setup. <br /> Max length: 50 */
		filingStatus?: string;
		/** Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br /> Max length: 9 */
		residentPSD?: string;
		/** Work location PSD. Must match Company setup. <br /> Max length: 9 */
		workPSD?: string;
	};
	'onboardingEmployees.create': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** (optional) The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId?: string;
		/** Employee home 1st address line. <br />Max length: 40 */
		address1?: string;
		/** Employee home 2nd address line. <br />Max length: 40 */
		address2?: string;
		/** Valid values are *N, D, S. (N- employee won't automatically receive a salary or hours during payroll, D - employee will be automatically paid in defaultHours during payroll, S - employee will be automatically paid Salary amount during payroll)*. <br />Max length: 3 */
		autoPayType?: string;
		/** Employee base rate, used for Hourly employees. <br />Decimal (12,2) */
		baseRate?: number;
		/** Employee home city. <br />Max length: 40 */
		city?: string;
		/** Employer defined location, like *branch, division, department, etc.* Must match Company setup. <br />Max length: 10 */
		costCenter1?: string;
		/** Employer defined location, like *branch, division, department, etc.* Must match Company setup. <br />Max length: 10 */
		costCenter2?: string;
		/** Employer defined location, like *branch, division, department, etc.* Must match Company setup. <br />Max length: 10 */
		costCenter3?: string;
		/** Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br />Decimal (12,2) */
		defaultHours?: number;
		/** Employee current work status. Common values are *A (Active), L (Leave of Absence), T (Terminated)*. <br />Max length: 20 */
		employeeStatus?: string;
		/** Employee current employment type. Common values RFT *(Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br />Max length: 10 */
		employmentType?: string;
		/** Employee federal filing status. Common values *M (Married), S (Single)*. <br />Max length: 10 */
		federalFilingStatus?: string;
		/** Employee first name. <br />Max length: 40 */
		firstName: string;
		/** Employee gender. Common values *M (Male), F (Female)*. <br />Max length: 1 */
		sex?: string;
		/** Employee hired date. Common formats are MM-DD-CCYY, CCYY-MM-DD */
		hireDate?: string;
		/** Employee home phone number. <br />Max length: 12 */
		homePhone?: string;
		/** Employee last name. <br />Max length: 40 */
		lastName: string;
		/** Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br />Max length: 10 */
		maritalStatus?: string;
		/** Employee personal mobile phone number. <br />Max length: 12 */
		personalMobilePhone?: string;
		/** Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br />Max length: 5 */
		payFrequency?: string;
		/** Employee personal email address. <br />Max length: 50 */
		personalEmailAddress?: string;
		/** Employee pay type. Valid values are *Hourly or Salary*. <br />Max length: 10 */
		payType?: string;
		/** Employee base rate frequency used with payType Hourly. Common values are *Hour or Week*. Default is Hour <br />Max length: 10 */
		ratePer?: string;
		/** Employee gross salary per pay period used with payType Salary. <br />Decimal (12,2) */
		salary?: number;
		/** Employee home state. <br />Max length: 2 */
		state?: string;
		/** Employee social security number. Leave it blank if valid social security number not available. <br />Max length: 11 */
		ssn?: string;
		/** Employee state filing status. Common values are *M (Married), S (Single)*. <br />Max length: 50 */
		stateFilingStatus?: string;
		/** Employee SUI (State Unemployment Insurance) state. <br />Max length: 2 */
		suiState?: string;
		/** Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R, 1099NEC, Non-US*. Default is W2. <br />Max length: 15 */
		taxForm?: string;
		/** Employee primary tax state. <br />Max Length: 2 */
		taxState?: string;
		/** Required. Employer assigned username to log into Onboarding. Duplicate usernames are not allowed. <br />Must be between 3 and 20 characters and cannot have special characters other than . (period) and _ (underscore) */
		userName: string;
		/** Employee work email. <br />Max length: 50 */
		workEmailAddress?: string;
		/** Employee home zip code. <br />Max length: 10 */
		zip?: string;
	};
	'payRates.search': {
		/** The companyId */
		companyId: string;
		/** A flag that defines which effective dated records should be returned. If not defined the response body will contain the only the current pay rate for each employee. */
		effectiveDateFlag?: 'History' | 'Future' | 'All';
		/** The employee IDs to search pay rates for */
		employeeIds?: Array<string>;
	};
	'payStatements.listDetailsByCheckDate': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** The year for which to retrieve pay statement data */
		year: string;
		/** The check date for which to retrieve pay statement data */
		checkDate: string;
		/** Number of records per page. Default value is 25. */
		pagesize?: number;
		/** Page number to retrieve; page numbers are 0-based (so to get the first page of results, pass pagenumber=0). Default value is 0. */
		pagenumber?: number;
		/** Whether to include the total record count in the header's X-Pcty-Total-Count property. Default value is true. */
		includetotalcount?: boolean;
		/** Retrieve pay statement details related to specific deduction, earning or tax types. Common values include 401k, Memo, Reg, OT, Cash Tips, FED and SITW. */
		dettypes?: string;
	};
	'payStatements.listDetailsByYear': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** The year for which to retrieve pay statement data */
		year: string;
		/** Number of records per page. Default value is 25. */
		pagesize?: number;
		/** Page number to retrieve; page numbers are 0-based (so to get the first page of results, pass pagenumber=0). Default value is 0. */
		pagenumber?: number;
		/** Whether to include the total record count in the header's X-Pcty-Total-Count property. Default value is true. */
		includetotalcount?: boolean;
		/** Retrieve pay statement details related to specific deduction, earning or tax types. Common values include 401k, Memo, Reg, OT, Cash Tips, FED and SITW. */
		dettypes?: string;
	};
	'payStatements.listSummariesByCheckDate': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** The year for which to retrieve pay statement data */
		year: string;
		/** The check date for which to retrieve pay statement data */
		checkDate: string;
		/** Number of records per page. Default value is 25. */
		pagesize?: number;
		/** Page number to retrieve; page numbers are 0-based (so to get the first page of results, pass pagenumber=0). Default value is 0. */
		pagenumber?: number;
		/** Whether to include the total record count in the header's X-Pcty-Total-Count property. Default value is true. */
		includetotalcount?: boolean;
	};
	'payStatements.listSummariesByYear': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** The year for which to retrieve pay statement data */
		year: string;
		/** Number of records per page. Default value is 25. */
		pagesize?: number;
		/** Page number to retrieve; page numbers are 0-based (so to get the first page of results, pass pagenumber=0). Default value is 0. */
		pagenumber?: number;
		/** Whether to include the total record count in the header's X-Pcty-Total-Count property. Default value is true. */
		includetotalcount?: boolean;
	};
	'sensitiveData.get': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
	};
	'sensitiveData.upsert': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** Add or update disability data. */
		disability?: {
			/** Description of employee's disability or accommodation.<br />Max length: 50 */
			disability?: string;
			/** Add or update employee's disability classifications */
			disabilityClassifications?: Array<{
				/** Indicates the type of disability. This field is only allowed if hasDisability is set to 1=Yes. Values include:<br /><br />Auditory<br />Cognitive, learning, and neurological<br />Physical<br />Speech<br />Vision<br />Prefer not to say<br /><br />Valid values can be obtained from Company Codes… */
				classification?: string;
			}>;
			/** Indicates if the employee has a disability. Values include:<br /><br />0 = No<br />1 = Yes<br />2 = Prefer not to say */
			hasDisability?: string;
		};
		/** Add or update ethnicity data. */
		ethnicity?: {
			/** Employee's legal ethnicity or race.<br />A = Asian<br />B = Black<br />H = Hispanic<br />I = American Indian<br />N = Native Hawaiian or Pacific Islander<br />T = Two or More Races<br />W = White<br /><br />Valid values can be obtained from Company Codes endpoint, codeResource = ethnicity */
			ethnicity?: string;
			/** Add or update Ethnic Racial Identity */
			ethnicRacialIdentities?: Array<{
				/** Employee's preferred or chosen ethnicity or race.<br />Max length: 40. */
				description?: string;
			}>;
		};
		/** Add or update gender data. */
		gender?: {
			/** Specifies whether employee's preferred pronouns will be displayed to co-workers in Community, Directory, etc. Values include:<br /><br />0 = No<br />1 = Yes */
			displayPronouns?: boolean;
			/** Employee's preferred or chosen gender identification.<br />Max length: 40 */
			genderIdentityDescription?: string;
			/** Employee's self-identification of legal gender. Numerical values include:<br /><br />0 = No<br />1 = Yes<br />2 = Prefer not to say */
			identifyAsLegalGender?: string;
			/** Employee's legal gender. Values include:<br /><br />M = Male<br />F = Female<br /><br />Valid values can be obtained from Company Codes endpoint, codeResource = legalGender */
			legalGender?: string;
			/** Employee's preferred or chosen pronouns. Values include:<br /><br />He / Him / His<br />She / Her / Hers<br />They / Them / Theirs<br />Prefer not to say<br /><br />Valid values can be obtained from Company Codes endpoint, codeResource = preferredPronouns */
			pronouns?: string;
			/** Employee's self-identification of sexual orientation. Values may include values below. Additionally, any custom value may be provided.<br /><br />Asexual<br />Gay / Lesbian<br />Heterosexual / Straight<br />Pansexual<br />Queer<br />Bisexual<br />Prefer not to say */
			sexualOrientation?: string;
		};
		/** Add or update veteran data. */
		veteran?: {
			/** Indicates if the employee is a veteran. Values include:<br /><br />0 = No<br />1 = Yes<br />2 = Prefer not to say */
			isVeteran?: string;
			/** Employee's Veteran Notes<br />Max length: 50 */
			veteran?: string;
		};
	};
	'stagedEmployees.create': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** Add up to 19 direct deposit accounts in addition to the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with information provided on the request. GET API will not return direct deposit data. */
		additionalDirectDeposit?: Array<{
			/** Account number, entered without special characters and spaces. <br />Max length: 17<br /> */
			accountNumber?: string;
			/** Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br />Max length: 1<br /> */
			accountType?: string;
			/** Amount value to be deposited to the account.<br />Decimal (12,2)<br /> */
			amount?: number;
			/** Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br /> Max length: 5<br /> */
			amountType?: string;
			/** Indicates if account will not pre-note.<br /> */
			isSkipPreNote?: boolean;
			/** Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br /> */
			preNoteDate?: string;
			/** ABA Transit Routing Number, entered without dashes or spaces. <br />Max length: 9<br /> */
			routingNumber?: string;
		}>;
		/** Add setup values used for employee benefits integration, insurance plan settings, and ACA reporting. */
		benefitSetup?: Array<{
			/** Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br />Max length: 30 */
			benefitClass?: string;
			/** Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			benefitClassEffectiveDate?: string;
			/** Salary used to configure benefits.<br />Decimal(12,2) */
			benefitSalary?: number;
			/** Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			benefitSalaryEffectiveDate?: string;
			/** Applicable only for ACA Enhanced clients and Benefit Classes with ACA Employment Type of Full Time. */
			doNotApplyAdministrativePeriod?: boolean;
			/** Only valid for ACA Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time. */
			isMeasureAcaEligibility?: boolean;
		}>;
		/** Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
		birthDate?: string;
		/** Up to 8 custom fields of boolean (checkbox) type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
		customBooleanFields?: Array<{
			/** The custom field category. Acceptable value is 'PayrollAndHR'. */
			category: 'PayrollAndHR';
			/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
			label: string;
			/** The custom boolean field value. */
			value: boolean;
		}>;
		/** Up to 8 custom fields of the date type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
		customDateFields?: Array<{
			/** The custom field category. Acceptable value is 'PayrollAndHR'. */
			category: 'PayrollAndHR';
			/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
			label: string;
			/** The custom date field value. Common formats include MM-DD-CCYY, CCYY-MM-DD. */
			value: string;
		}>;
		/** Up to 8 custom fields of the dropdown type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
		customDropDownFields?: Array<{
			/** The custom field category. Acceptable value is 'PayrollAndHR'. */
			category: 'PayrollAndHR';
			/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
			label: string;
			/** The custom dropdown field value. Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR. Max length: 10. */
			value: string;
		}>;
		/** Up to 8 custom fields of numeric type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
		customNumberFields?: Array<{
			/** The custom field category. Acceptable value is 'PayrollAndHR'. */
			category: 'PayrollAndHR';
			/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
			label: string;
			/** The custom number field value. Decimal (18,6). */
			value: number;
		}>;
		/** Up to 8 custom fields of text type value.<br /><br />If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS PARAMETER. Instead, please follow the bulk upload process described in Peak article PCTY-148055. */
		customTextFields?: Array<{
			/** The custom field category. Acceptable value is 'PayrollAndHR'. */
			category: 'PayrollAndHR';
			/** The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup. Max length: 255. */
			label: string;
			/** The custom text field value. Max length: 255. */
			value: string;
		}>;
		/** Add home department cost center, position, supervisor, reviewer, employment type, EEO class, pay settings, and union information. */
		departmentPosition?: Array<{
			/** Employee department/position change reason. Must match Company setup. <br />Max length: 15 */
			changeReason?: string;
			/** Employee clock badge number. Defaults to employeeId. <br />Max length: 10 */
			clockBadgeNumber?: string;
			/** Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br />Max length: 10 */
			costCenter1?: string;
			/** Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br />Max length: 10 */
			costCenter2?: string;
			/** Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br />Max length: 10 */
			costCenter3?: string;
			/** The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			effectiveDate?: string;
			/** Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br />Max length: 10 */
			employeeType?: string;
			/** Values are configured in Company > Setup > HR > EEO Classes.<br /> Max length: 10 */
			equalEmploymentOpportunityClass?: string;
			/** Indicates if employee is exempt from minimum wage. */
			isMinimumWageExempt?: boolean;
			/** Indicates if employee is exempt from overtime. */
			isOvertimeExempt?: boolean;
			/** Indicates if employee is a supervisor or reviewer. */
			isSupervisorReviewer?: boolean;
			/** Indicates if union dues are collected. */
			isUnionDuesCollected?: boolean;
			/** Indicates if initiations fees are collected. */
			isUnionInitiationCollected?: boolean;
			/** Employee current job title. <br />Max length: 50 */
			jobTitle?: string;
			/** Employee pay group. Must match Company setup. <br /> Max length: 20 */
			payGroup?: string;
			/** Employee position code. Must match Company setup.<br />Max length: 20 */
			positionCode?: string;
			/** Employee work shift.<br />Max length: 255 */
			shift?: string;
			/** Supervisor's company number. Defaults to employee company number.<br />Max length: 9 */
			supervisorCompanyNumber?: string;
			/** EmployeeId of the supervisor. <br />Max length: 10 */
			supervisorEmployeeId?: string;
			/** Indicates if employee receives tips. */
			tipped?: string;
			/** Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			unionAffiliationDate?: string;
			/** Employee union code. Must match Company setup. <br />Max length: 10 */
			unionCode?: string;
			/** Employee union position. Must match Company setup. <br />Max length: 30 */
			unionPosition?: string;
			/** Employee worker compensation code. Must match Company setup.<br /> Max length: 10 */
			workersCompensation?: string;
		}>;
		/** Indicates if employee has disability status. */
		disabilityDescription?: string;
		/** Leave blank to have Web Pay automatically assign the next available employee ID.<br /> Max length: 10 */
		employeeId?: string;
		/** Employee ethnicity.<br /> Max length: 10 */
		ethnicity?: string;
		/** Add federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions. */
		federalTax?: Array<{
			/** Tax amount. <br />Decimal (12,2) */
			amount?: number;
			/** Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br />Decimal (12,2) */
			deductionsAmount?: number;
			/** Box 3 on form W4 (year 2020 or later): Total dependents amount. <br />Decimal (12,2) */
			dependentsAmount?: number;
			/** Federal tax exemptions value. <br />Decimal (12,2) */
			exemptions?: number;
			/** Employee federal filing status. Common values are *S* (Single), *M* (Married).<br />Max length: 50 */
			filingStatus?: string;
			/** Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br />Boolean */
			higherRate?: boolean;
			/** Box 4(a) on form W4 (year 2020 or later): Other income amount. <br />Decimal (12,2) */
			otherIncomeAmount?: number;
			/** Tax percentage. <br />Decimal (12,2) */
			percentage?: number;
			/** Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br />Max length: 10 */
			taxCalculationCode?: string;
			/** The federal W4 form year <br />Integer */
			w4FormYear?: number;
		}>;
		/** Employee first name. <br />Max length: 40 */
		firstName?: string;
		/** Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br /> Max length: 30 */
		fitwExemptReason?: string;
		/** Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br /> Max length: 30 */
		futaExemptReason?: string;
		/** Employee gender. Common values *M* (Male), *F* (Female). <br />Max length: 1 */
		gender?: string;
		/** Add employee's home address, personal phone numbers, and personal email. */
		homeAddress?: Array<{
			/** 1st address line.<br /> Max length: 40 */
			address1?: string;
			/** 2nd address line. <br /> Max length: 40 */
			address2?: string;
			/** City.<br /> Max length: 40 */
			city?: string;
			/** Country.<br /> Max length: 30 */
			country?: string;
			/** County.<br /> Max length: 30 */
			county?: string;
			/** Email. <br />Max length: 50 */
			emailAddress?: string;
			/** Mobile phone number.<br /> Max length: 12 */
			mobilePhone?: string;
			/** Phone number.<br /> Max length: 12 */
			phone?: string;
			/** Postal code.<br /> Max length: 10 */
			postalCode?: string;
			/** State or province.<br /> Max length: 2 */
			state?: string;
		}>;
		/** Indicates if employee in agriculture or farming. */
		isEmployee943?: boolean;
		/** Indicates if employee is a smoker. */
		isSmoker?: boolean;
		/** Employee last name. <br />Max length: 40 */
		lastName?: string;
		/** Add local tax code, filing status, and exemptions including PA-PSD taxes. */
		localTax?: Array<{
			/** Local tax exemptions value.<br />Decimal (12,2) */
			exemptions?: number;
			/** Local tax exemptions 2 value.<br />Decimal (12,2) */
			exemptions2?: number;
			/** Employee local tax filing status. Must match specific local tax setup. <br /> Max length: 50 */
			filingStatus?: string;
			/** Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br /> Max length: 9 */
			residentPSD?: string;
			/** Local tax code.<br />Max length: 50 */
			taxCode?: string;
			/** Work location PSD. Must match Company setup. <br /> Max length: 9 */
			workPSD?: string;
		}>;
		/** Add the main direct deposit account. After deposits are made to any additional direct deposit accounts, the remaining net check is deposited in the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay… */
		mainDirectDeposit?: Array<{
			/** Account number, entered without special characters and spaces. <br />Max length: 17 */
			accountNumber?: string;
			/** Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br />Max length: 1 */
			accountType?: string;
			/** Indicates if account will not pre-note. */
			isSkipPreNote?: boolean;
			/** Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			preNoteDate?: string;
			/** ABA Transit Routing Number, entered without dashes or spaces. <br />Max length: 9 */
			routingNumber?: string;
		}>;
		/** Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br />Max length: 10 */
		maritalStatus?: string;
		/** Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br /> Max length: 30 */
		medExemptReason?: string;
		/** Employee middle name.<br /> Max length: 20 */
		middleName?: string;
		/** Add non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information. */
		nonPrimaryStateTax?: Array<{
			/** State tax code.<br /> Max length: 50 */
			amount?: number;
			/** Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br />Decimal (12,2) */
			deductionsAmount?: number;
			/** Box 3 on form W4 (year 2020 or later): Total dependents amount. <br />Decimal (12,2) */
			dependentsAmount?: number;
			/** State tax exemptions value.<br />Decimal (12,2) */
			exemptions?: number;
			/** State tax exemptions 2 value.<br />Decimal (12,2) */
			exemptions2?: number;
			/** Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br />Max length: 50 */
			filingStatus?: string;
			/** Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br />Boolean */
			higherRate?: boolean;
			/** Box 4(a) on form W4 (year 2020 or later): Other income amount. <br />Decimal (12,2) */
			otherIncomeAmount?: number;
			/** State Tax percentage. <br />Decimal (12,2) */
			percentage?: number;
			/** Non-primary state tax reciprocity code.<br /> Max length: 50 */
			reciprocityCode?: string;
			/** Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br />Max length: 10 */
			specialCheckCalc?: string | number;
			/** Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br />Max length: 10 */
			taxCalculationCode?: string | number;
			/** State tax code.<br /> Max length: 50 */
			taxCode?: string | number;
			/** The state W4 form year <br />Integer */
			w4FormYear?: number;
		}>;
		/** Employee preferred display name.<br /> Max length: 20 */
		preferredName?: string;
		/** Add hourly or salary pay rate, effective date, and pay frequency. */
		primaryPayRate?: Array<{
			/** Employee base rate, used for Hourly employees. <br />Decimal (12,2) */
			baseRate?: number;
			/** Pay rate change reason.<br /> Max length: 30 */
			changeReason?: string;
			/** Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br />Decimal (12,2) */
			defaultHours?: number;
			/** The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			effectiveDate?: string;
			/** If set to *True*, employee will be paid automatically using deafultHours. */
			isAutoPay?: boolean;
			/** Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br />Max length: 5 */
			payFrequency?: string;
			/** Employee pay grade. Must match Company setup. <br /> Max length: 10 */
			payGrade?: string;
			/** Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br />Max length: 10 */
			payType?: string;
			/** Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br />Max length: 10 */
			ratePer?: string;
			/** Employee gross salary per pay period used with payType Salary.<br />Decimal (12,6) */
			salary?: number;
		}>;
		/** Add primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed. */
		primaryStateTax?: Array<{
			/** State tax code.<br /> Max length: 50 */
			amount?: number;
			/** Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br />Decimal (12,2) */
			deductionsAmount?: number;
			/** Box 3 on form W4 (year 2020 or later): Total dependents amount. <br />Decimal (12,2) */
			dependentsAmount?: number;
			/** State tax exemptions value.<br />Decimal (12,2) */
			exemptions?: number;
			/** State tax exemptions 2 value.<br />Decimal (12,2) */
			exemptions2?: number;
			/** Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br />Max length: 50 */
			filingStatus?: string;
			/** Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br />Boolean */
			higherRate?: boolean;
			/** Box 4(a) on form W4 (year 2020 or later): Other income amount. <br />Decimal (12,2) */
			otherIncomeAmount?: number;
			/** State Tax percentage. <br />Decimal (12,2) */
			percentage?: number;
			/** Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br />Max length: 10 */
			specialCheckCalc?: string;
			/** Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br />Max length: 10 */
			taxCalculationCode?: string;
			/** State tax code.<br /> Max length: 50 */
			taxCode?: string;
			/** The state W4 form year <br />Integer */
			w4FormYear?: number;
		}>;
		/** Prior last name if applicable.<br />Max length: 40 */
		priorLastName?: string;
		/** Employee preferred salutation. <br />Max length: 10 */
		salutation?: string;
		/** Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br /> Max length: 30 */
		sitwExemptReason?: string;
		/** Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br /> Max length: 30 */
		ssExemptReason?: string;
		/** Employee social security number. Leave it blank if valid social security number not available. <br />Max length: 11 */
		ssn?: string;
		/** Add employee status, change reason, effective date, and adjusted seniority date. Note that companies that are still in Implementation cannot hire future employees. */
		status?: Array<{
			/** Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			adjustedSeniorityDate?: string;
			/** Employee status change reason. Must match Company setup.<br /> Max length: 15 */
			changeReason?: string;
			/** Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			effectiveDate?: string;
			/** Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br />Max length: 20 */
			employeeStatus?: string;
			/** Employee hired date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			hireDate?: string;
			/** Indicates if employee eligible for rehire. */
			isEligibleForRehire?: string;
		}>;
		/** Employee name suffix. Common values are *Jr, Sr, II*.<br />Max length: 30 */
		suffix?: string;
		/** Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br /> Max length: 30 */
		suiExemptReason?: string;
		/** Employee SUI (State Unemployment Insurance) state. <br />Max length: 2 */
		suiState?: string;
		/** Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br />Max length: 1 */
		taxDistributionCode1099R?: string;
		/** Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R, 1099NEC, Non-US*. Default is W2. <br />Max length: 15 */
		taxForm?: string;
		/** Indicates if employee is a veteran. */
		veteranDescription?: string;
		/** Add Web Time badge number and charge rate and synchronize Web Pay and Web Time employee data. */
		webTime?: {
			/** Badge number usually issued for time and attendance system use. <br />Max length: 50 */
			badgeNumber?: string;
			/** Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br />Decimal (12,2) */
			chargeRate?: number;
			/** If set to true, changes to employee data will be reflected in Web Time. */
			isTimeLaborEnabled?: boolean;
		};
		/** Add employee's work address, phone numbers, and email. Work Location drop down field is not included. */
		workAddress?: Array<{
			/** 1st address line.<br /> Max length: 40 */
			address1?: string;
			/** 2nd address line. <br /> Max length: 40 */
			address2?: string;
			/** City.<br /> Max length: 40 */
			city?: string;
			/** Country.<br /> Max length: 30 */
			country?: string;
			/** County.<br /> Max length: 30 */
			county?: string;
			/** Email. <br />Max length: 50 */
			emailAddress?: string;
			/** Mobile phone number.<br /> Max length: 12 */
			mobilePhone?: string;
			/** Employee pager number.<br /> Max length: 20 */
			pager?: string;
			/** Phone number.<br /> Max length: 12 */
			phone?: string;
			/** Phone number extension.<br /> Max length: 10 */
			phoneExtension?: string;
			/** Postal code.<br /> Max length: 10 */
			postalCode?: string;
			/** State or province.<br /> Max length: 2 */
			state?: string;
		}>;
		/** Add I-9 work authorization information. */
		workEligibility?: Array<{
			/** Employee USCIS or Admission Number. <br /> Must be 7-10 characters and may begin with an 'A' */
			alienOrAdmissionDocumentNumber?: string;
			/** The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*. */
			attestedDate?: string;
			/** If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br /> Max length: 30 */
			countryOfIssuance?: string;
			/** Foreign Passport Number.<br /> Max length: 50 */
			foreignPassportNumber?: string;
			/** Form I-94 admission number.<br /> Must be 11 numeric characters */
			i94AdmissionNumber?: string;
			/** Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			i9DateVerified?: string;
			/** Notes regarding employee's i9.<br /> Max length: 4000 */
			i9Notes?: string;
			/** Indicates if employee I9 is verified. */
			isI9Verified?: boolean;
			/** Indicates if employee SSN is verified. */
			isSsnVerified?: boolean;
			/** The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			ssnDateVerified?: string;
			/** Notes regarding employee's SSN.<br /> Max length: 4000 */
			ssnNotes?: string;
			/** Employee Visa type. Must match one of the system coded values.<br /> Max length: 100 */
			visaType?: string;
			/** Employee work authorization. Must match one of the system coded values.<br /> Max length: 100 */
			workAuthorization?: string;
			/** End date of employee work eligibility. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*. */
			workUntil?: string;
		}>;
	};
	'stateTaxes.upsertNonPrimary': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** State tax code.<br /> Max length: 50 */
		amount?: number;
		/** Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br />Decimal (12,2) */
		deductionsAmount?: number;
		/** Box 3 on form W4 (year 2020 or later): Total dependents amount. <br />Decimal (12,2) */
		dependentsAmount?: number;
		/** State tax exemptions value.<br />Decimal (12,2) */
		exemptions?: number;
		/** State tax exemptions 2 value.<br />Decimal (12,2) */
		exemptions2?: number;
		/** Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br />Max length: 50 */
		filingStatus?: string;
		/** Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br />Boolean */
		higherRate?: boolean;
		/** Box 4(a) on form W4 (year 2020 or later): Other income amount. <br />Decimal (12,2) */
		otherIncomeAmount?: number;
		/** State Tax percentage. <br />Decimal (12,2) */
		percentage?: number;
		/** Non-primary state tax reciprocity code.<br /> Max length: 50 */
		reciprocityCode?: string;
		/** Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br />Max length: 10 */
		specialCheckCalc?: string;
		/** Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br />Max length: 10 */
		taxCalculationCode?: string;
		/** State tax code.<br /> Max length: 50 */
		taxCode?: string;
		/** The state W4 form year <br />Integer */
		w4FormYear?: number;
	};
	'stateTaxes.upsertPrimary': {
		/** The Paylocity Company Identifier. This is the unique value provided by Paylocity to each specific Payroll Entity. **Allowable Values:** 9 char max */
		companyId: string;
		/** The Paylocity Employee ID. This is a unique value per Paylocity Company ID. **Allowable Values:** 10 char max */
		employeeId: string;
		/** State tax code.<br /> Max length: 50 */
		amount?: number;
		/** Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br />Decimal (12,2) */
		deductionsAmount?: number;
		/** Box 3 on form W4 (year 2020 or later): Total dependents amount. <br />Decimal (12,2) */
		dependentsAmount?: number;
		/** State tax exemptions value.<br />Decimal (12,2) */
		exemptions?: number;
		/** State tax exemptions 2 value.<br />Decimal (12,2) */
		exemptions2?: number;
		/** Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br />Max length: 50 */
		filingStatus?: string;
		/** Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br />Boolean */
		higherRate?: boolean;
		/** Box 4(a) on form W4 (year 2020 or later): Other income amount. <br />Decimal (12,2) */
		otherIncomeAmount?: number;
		/** State Tax percentage. <br />Decimal (12,2) */
		percentage?: number;
		/** Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br />Max length: 10 */
		specialCheckCalc?: string;
		/** Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br />Max length: 10 */
		taxCalculationCode?: string;
		/** State tax code.<br /> Max length: 50 */
		taxCode?: string;
		/** The state W4 form year <br />Integer */
		w4FormYear?: number;
	};
};

export type PaylocityOperationOutputs = {
	'additionalRates.upsert':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: PaylocityJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'benefitSetup.upsert':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: PaylocityJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'companyCodes.list':
		| Array<PaylocityCompanycodesListcompanyCodes>
		| { ok: true; status: number; body?: unknown };
	'companySchemas.get':
		| {
				openapi?: string | null;
				swagger?: string | null;
				paths?: Record<string, PaylocityJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customFields.list':
		| Array<PaylocityCustomfieldsListcustomFieldDefinition>
		| { ok: true; status: number; body?: unknown };
	'deductions.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: PaylocityJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Paylocity accepted the call; it answered with no body. */ success: true;
		  };
	'deductions.list':
		| Array<PaylocityDeductionsListdeduction>
		| { ok: true; status: number; body?: unknown };
	'deductions.listByCode':
		| PaylocityDeductionsListbycodededuction
		| { ok: true; status: number; body?: unknown };
	'deductions.upsert':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: PaylocityJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'directDeposits.list':
		| PaylocityDirectdepositsListdirectDeposit
		| { ok: true; status: number; body?: unknown };
	'earnings.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: PaylocityJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Paylocity accepted the call; it answered with no body. */ success: true;
		  };
	'earnings.get':
		| PaylocityEarningsGetearning
		| { ok: true; status: number; body?: unknown };
	'earnings.list':
		| Array<PaylocityEarningsListearning>
		| { ok: true; status: number; body?: unknown };
	'earnings.listByCode':
		| Array<PaylocityEarningsListbycodeearning>
		| { ok: true; status: number; body?: unknown };
	'earnings.upsert':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: PaylocityJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'emergencyContacts.upsert':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: PaylocityJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employees.create':
		| Array<PaylocityEmployeesCreateemployeeIdResponse>
		| { ok: true; status: number; body?: unknown };
	'employees.get':
		| PaylocityEmployeesGetemployee
		| { ok: true; status: number; body?: unknown };
	'employees.list':
		| {
				items?: Array<PaylocityEmployeesListemployeeInfo> | null;
				totalCount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employees.searchStatuses':
		| PaylocityEmployeesSearchstatusesemployeeStatusSearchesResponse
		| { ok: true; status: number; body?: unknown };
	'employees.update':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: PaylocityJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'localTaxes.create':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: PaylocityJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'localTaxes.delete':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: PaylocityJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Paylocity accepted the call; it answered with no body. */ success: true;
		  };
	'localTaxes.get':
		| PaylocityLocaltaxesGetlocalTax
		| { ok: true; status: number; body?: unknown };
	'localTaxes.list':
		| Array<PaylocityLocaltaxesListlocalTax>
		| { ok: true; status: number; body?: unknown };
	'localTaxes.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: PaylocityJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Paylocity accepted the call; it answered with no body. */ success: true;
		  };
	'onboardingEmployees.create':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: PaylocityJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payRates.search':
		| PaylocityPayratesSearchpayRateSearchesResponse
		| { ok: true; status: number; body?: unknown };
	'payStatements.listDetailsByCheckDate':
		| {
				items?: Array<PaylocityPaystatementsListdetailsbycheckdatepayStatementDetails> | null;
				totalCount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payStatements.listDetailsByYear':
		| {
				items?: Array<PaylocityPaystatementsListdetailsbyyearpayStatementDetails> | null;
				totalCount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payStatements.listSummariesByCheckDate':
		| {
				items?: Array<PaylocityPaystatementsListsummariesbycheckdatepayStatementSummary> | null;
				totalCount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payStatements.listSummariesByYear':
		| {
				items?: Array<PaylocityPaystatementsListsummariesbyyearpayStatementSummary> | null;
				totalCount?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'sensitiveData.get':
		| PaylocitySensitivedataGetsensitiveData
		| { ok: true; status: number; body?: unknown };
	'sensitiveData.upsert':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: PaylocityJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'stagedEmployees.create':
		| Array<PaylocityStagedemployeesCreatetrackingNumberResponse>
		| { ok: true; status: number; body?: unknown };
	'stateTaxes.upsertNonPrimary':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: PaylocityJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'stateTaxes.upsertPrimary':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: PaylocityJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
};
