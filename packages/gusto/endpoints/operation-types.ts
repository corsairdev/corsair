// Generated from Gusto's OpenAPI spec (https://docs.gusto.com/app-integrations/llms.txt (API reference pages, version 2026-12-01),
// fetched 2026-12-09); gusto-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type GustoJsonValue =
	| null
	| boolean
	| number
	| string
	| GustoJsonValue[]
	| { [key: string]: GustoJsonValue | undefined };

export const GUSTO_OPERATION_IDS = [
	'admins.list',
	'benefits.get',
	'benefits.getRequirements',
	'benefits.list',
	'companies.get',
	'companies.listCustomFields',
	'companies.update',
	'companyBenefits.create',
	'companyBenefits.delete',
	'companyBenefits.get',
	'companyBenefits.getContributionExclusions',
	'companyBenefits.getSummary',
	'companyBenefits.list',
	'companyBenefits.listEmployeeBenefits',
	'companyBenefits.update',
	'companyBenefits.updateContributionExclusions',
	'companyBenefits.updateEmployeeBenefits',
	'compensations.create',
	'compensations.delete',
	'compensations.get',
	'compensations.list',
	'compensations.update',
	'contractorPayments.get',
	'contractorPayments.list',
	'contractors.create',
	'contractors.get',
	'contractors.list',
	'contractors.update',
	'departments.addPeople',
	'departments.create',
	'departments.delete',
	'departments.get',
	'departments.list',
	'departments.removePeople',
	'departments.update',
	'earningTypes.create',
	'earningTypes.deactivate',
	'earningTypes.list',
	'earningTypes.update',
	'employeeBenefits.create',
	'employeeBenefits.delete',
	'employeeBenefits.get',
	'employeeBenefits.list',
	'employeeBenefits.update',
	'employees.create',
	'employees.delete',
	'employees.get',
	'employees.getEmploymentHistory',
	'employees.list',
	'employees.listCustomFields',
	'employees.listTimeOffActivities',
	'employees.update',
	'garnishments.create',
	'garnishments.get',
	'garnishments.getChildSupportData',
	'garnishments.list',
	'garnishments.update',
	'homeAddresses.create',
	'homeAddresses.delete',
	'homeAddresses.get',
	'homeAddresses.list',
	'homeAddresses.update',
	'locations.create',
	'locations.get',
	'locations.list',
	'locations.listMinimumWages',
	'locations.update',
	'notifications.list',
	'payPeriods.list',
	'payPeriods.listUnprocessedTermination',
	'paySchedules.get',
	'paySchedules.list',
	'paySchedules.listAssignments',
	'payrollSyncs.create',
	'payrollSyncs.get',
	'payrolls.calculateAccruingTimeOff',
	'payrolls.get',
	'payrolls.list',
	'payrolls.listBlockers',
	'payrolls.prepare',
	'payrolls.update',
	'recurringReimbursements.create',
	'recurringReimbursements.delete',
	'recurringReimbursements.get',
	'recurringReimbursements.list',
	'recurringReimbursements.update',
	'rehires.create',
	'rehires.delete',
	'rehires.get',
	'rehires.update',
	'reports.createGeneralLedger',
	'reports.get',
	'salaryEstimates.accept',
	'salaryEstimates.create',
	'salaryEstimates.get',
	'salaryEstimates.update',
	'section603Statuses.create',
	'section603Statuses.get',
	'section603Statuses.list',
	'section603Statuses.update',
	'terminations.create',
	'terminations.delete',
	'terminations.get',
	'terminations.list',
	'terminations.update',
	'timeOffPolicies.addEmployees',
	'timeOffPolicies.get',
	'timeOffPolicies.list',
	'timeOffRequests.list',
	'timeSheetBatches.create',
	'timeSheetBatches.get',
	'timeSheets.create',
	'timeSheets.delete',
	'timeSheets.get',
	'timeSheets.list',
	'timeSheets.update',
	'tokenInfo.get',
	'workAddresses.create',
	'workAddresses.delete',
	'workAddresses.get',
	'workAddresses.list',
	'workAddresses.update',
	'ytdBenefitAmounts.create',
	'ytdBenefitAmounts.list',
] as const;

export type GustoOperationId = (typeof GUSTO_OPERATION_IDS)[number];

/** The representation of a contribution exclusion for a company benefit. */
export type GustoContributionExclusionInput = {
	/** The UUID of the contribution type. */
	contribution_uuid: string;
	/** The name of the contribution type. */
	contribution_type: string;
	/** Whether this contribution type is excluded from the benefit. */
	excluded: boolean;
};

export type GustoEmployeeBenefitBaseObjectInput = {
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
	version?: string;
	/** Whether the employee benefit is active. */
	active?: boolean;
	/** The amount to be deducted, per pay period, from the employee's pay. */
	employee_deduction?: string;
	/** Whether the employee deduction amount should be treated as a percentage to be deducted from each payroll. */
	deduct_as_percentage?: boolean;
	/** The maximum employee deduction amount per year. A null value signifies no limit. */
	employee_deduction_annual_maximum?: string | null;
	/** An object representing the type and value of the company contribution. */
	contribution?: {
		/** The company contribution scheme. "amount": The company contributes a fixed amount per payroll. If elective is true, the contribution is matching, dollar-for-dollar. "percentage": The company contributes a percentage of the payroll amount per payroll period. If elective is true, the contribution… */
		type?: string;
		/** For the `amount` and `percentage` contribution types, the value of the corresponding amount or percentage. For the `tiered` contribution type, an array of tiers. */
		value?:
			| string
			| {
					tiers?: Array<{
						/** The percentage of employee deduction within this tier the company contribution will match. */
						rate?: string;
						/** Specifies the upper limit (inclusive) percentage of the employee contribution that this tier applies to. Use threshold to define each tier's end point, with tiers applied cumulatively from 0% upwards. For example: If the first tier has a threshold of "3", and `rate` of "100", the company will… */
						threshold?: string;
						/** The step up difference between this tier's threshold and the previous tier's threshold. In the first tier, this is equivalent to threshold. */
						threshold_delta?: string;
					}>;
			  };
	};
	/** Whether the company contribution is elective (aka matching). For "tiered" contribution types, this is always true. */
	elective?: boolean;
	/** The maximum company contribution amount per year. A null value signifies no limit. */
	company_contribution_annual_maximum?: string | null;
	/** Some benefits require additional information to determine their limit. `Family` and `Individual` are applicable to HSA benefit. `Joint Filing or Single` and `Married and Filing Separately` are applicable to Dependent Care FSA benefit. */
	limit_option?: string | null;
	/** Whether the employee should use a benefit's "catch up" rate. Only Roth 401k and 401k benefits use this value for employees over 50. */
	catch_up?: boolean | null;
	/** Identifier for a 401(k) loan assigned by the 401(k) provider */
	retirement_loan_identifier?: string | null;
	/** The amount that the employee is insured for. Note: company contribution cannot be present if coverage amount is set. */
	coverage_amount?: string | null;
	/** Whether the employee deduction reduces taxable income or not. Only valid for Group Term Life benefits. Note: when the value is not "unset", coverage amount and coverage salary multiplier are ignored. */
	deduction_reduces_taxable_income?:
		| 'unset'
		| 'reduces_taxable_income'
		| 'does_not_reduce_taxable_income'
		| null;
	/** The coverage amount as a multiple of the employee's salary. Only applicable for Group Term Life benefits. Note: cannot be set if coverage amount is also set. */
	coverage_salary_multiplier?: string | null;
	/** The amount to be paid, per pay period, by the company. This field will not appear for tiered contribution types. */
	company_contribution?: string;
	/** Whether the company_contribution value should be treated as a percentage to be added to each payroll. This field will not appear for tiered contribution types. */
	contribute_as_percentage?: boolean;
	/** The date the employee benefit will start. */
	effective_date?: string;
	/** The date the employee benefit will expire. A null value indicates the benefit will not expire. */
	expiration_date?: string | null;
};

/** The representation of an employee benefit for a company benefit. */
export type GustoEmployeeBenefitForCompanyBenefitInput =
	GustoEmployeeBenefitBaseObjectInput & {
		/** The UUID of the employee to which the benefit belongs. */
		employee_uuid?: string;
		/** The UUID of the employee benefit. Required for updating an effective dated employee benefit. */
		uuid?: string;
		/** The action to perform on the employee benefit. Required for creating/updating an effective dated employee benefit. */
		action?: 'create' | 'update';
	};

/** The FLSA status for this compensation. Salaried ('Exempt') employees are paid a fixed salary every pay period. Salaried with overtime ('Salaried Nonexempt') employees are paid a fixed salary every pay period, and receive overtime pay when applicable. Hourly ('Nonexempt') employees are paid for… */
export type GustoFlsaStatusTypeInput =
	| 'Exempt'
	| 'Salaried Nonexempt'
	| 'Nonexempt'
	| 'Owner'
	| 'Commission Only Exempt'
	| 'Commission Only Nonexempt';

/** Additional child support order details */
export type GustoGarnishmentChildSupportInput =
	| (
			| {
					/** The two letter state abbreviation for the state issuing the child support order. Agency data is available in the `GET /v1/garnishments/child_support` API. */
					state?: string;
					/** How often the agency collects the withholding amount. e.g. $500 monthly -> `Monthly`. */
					payment_period?:
						| 'Every week'
						| 'Every other week'
						| 'Twice per month'
						| 'Monthly';
					/** The FIPS code associated with the state or county agency issuing the child support order. Agency data is available in the `GET /v1/garnishments/child_support` API. */
					fips_code?: string;
					/** Child Support Enforcement Case Number associated with this child support obligation - required for most states. Agency specific requirements are available in the `GET /v1/garnishments/child_support` API. */
					case_number?: string | null;
					/** Order Identifier or Order ID associated with this child support obligation - required for some states. Agency specific requirements are available in the `GET /v1/garnishments/child_support` API. */
					order_number?: string | null;
					/** Child Support Enforcement Remittance ID associated with this child support obligation - required for some states. Agency specific requirements are available in the `GET /v1/garnishments/child_support` API. */
					remittance_number?: string | null;
			  }
			| string
	  )
	| null;

/** UUID of the funding method to fund this payroll with. Must be one of the company's enabled ACH funding methods — use the `funding_method_uuid` returned by `GET /v1/companies/{company_id}/bank_accounts`, or an entry from `eligible_funding_methods`. The three possible inputs behave differently: *… */
export type GustoPayrollSelectedFundingMethodUuidInputTypeInput = string | null;

/** The representation of an admin user in Gusto. */
export type GustoAdmin = {
	/** The unique id of the admin. */
	uuid?: string | null;
	/** The email of the admin for Gusto's system. */
	email?: string | null;
	/** The first name of the admin. */
	first_name?: string | null;
	/** The last name of the admin. */
	last_name?: string | null;
	/** The phone number of the admin. */
	phone?: string | null;
};

/** Indicates whether the payroll has automatic payroll enabled */
export type GustoAutoPilotType = boolean;

export type GustoBenefitSummary = {
	/** The start date of benefit summary. */
	start_date?: string | null;
	/** The end date of benefit summary. */
	end_date?: string | null;
	/** Description of the benefit. */
	description?: string | null;
	/** The aggregate of employee deduction for all employees given the period of time and the specific company benefit. */
	company_benefit_deduction?: string | null;
	/** The aggregate of company contribution for all employees given the period of time and the specific company benefit. */
	company_benefit_contribution?: string | null;
	employees?: Array<{
		/** The UUID of the employee */
		uuid?: string | null;
		/** The sum of employee deduction for this employee given the period of time and the specific company benefit. */
		company_benefit_deduction?: string | null;
		/** The sum of company contribution for this employee given the period of time and the specific company benefit. */
		company_benefit_contribution?: string | null;
		/** The sum of employee benefit deduction for this employee given the period of time and the benefit type. */
		benefit_deduction?: string | null;
		/** The sum of company contribution for this employee given the period of time and the benefit type. */
		benefit_contribution?: string | null;
		/** Gross pay for this employee given the period of time. */
		gross_pay?: string | null;
		/** Total imputed pay for this employee given the period of time (not scoped to a benefit type). */
		imputed_pay?: string | null;
		payroll_benefits?: Array<{
			payroll_uuid?: string | null;
			/** Whether it is regular or bonus payroll */
			payroll_type?: string | null;
			/** Check date of this payroll. */
			check_date?: string | null;
			/** Gross pay for this employee on the payroll. */
			gross_pay?: string | null;
			/** Total imputed pay for this employee on the payroll. */
			imputed_pay?: string | null;
			/** The employee benefit deduction amount for this employee on the payroll. */
			company_benefit_deduction?: string | null;
			/** The company contribution amount for this employee on the payroll. */
			company_benefit_contribution?: string | null;
			pay_period?: {
				/** The beginning of the payroll's pay period. */
				start_date?: string | null;
				/** The end of the payroll's pay period. */
				end_date?: string | null;
			} | null;
		}> | null;
	}> | null;
};

export type GustoBenefitTypeRequirements = {
	/** The amount to be deducted, per pay period, from the employee's pay. */
	employee_deduction?: {
		required?: boolean | null;
		editable?: boolean | null;
		default_value?:
			| (
					| {
							value?: string | null;
							type?: string | null;
					  }
					| string
			  )
			| null;
		choices?: (Array<string> | string) | null;
	} | null;
	/** An object representing the type and value of the company contribution. */
	contribution?: {
		required?: boolean | null;
		editable?: boolean | null;
		default_value?:
			| (
					| {
							value?: string | null;
							type?: string | null;
					  }
					| string
			  )
			| null;
		choices?: Array<string> | null;
	} | null;
	/** Whether the employee deduction amount should be treated as a percentage to be deducted from each payroll. */
	deduct_as_percentage?: {
		required?: boolean | null;
		editable?: boolean | null;
		default_value?:
			| (
					| {
							value?: string | null;
							type?: string | null;
					  }
					| string
			  )
			| null;
		choices?: (Array<string> | string) | null;
	} | null;
	/** Whether the employee should use a benefit’s 'catch up' rate. Only Roth 401k and 401k benefits use this value for employees over 50. */
	catch_up?: {
		required?: boolean | null;
		editable?: boolean | null;
		default_value?:
			| (
					| {
							value?: string | null;
							type?: string | null;
					  }
					| string
			  )
			| null;
		choices?: (Array<string> | string) | null;
	} | null;
	/** Some benefits require additional information to determine their limit. For example, for an HSA benefit, the limit option should be either 'Family' or 'Individual'. For a Dependent Care FSA benefit, the limit option should be either 'Joint Filing or Single' or 'Married and Filing Separately'. */
	limit_option?: {
		required?: boolean | null;
		editable?: boolean | null;
		default_value?:
			| (
					| {
							value?: string | null;
							type?: string | null;
					  }
					| string
			  )
			| null;
		choices?: (Array<string> | string) | null;
	} | null;
	/** The maximum company contribution amount per year. A null value signifies no limit. */
	company_contribution_annual_maximum?: {
		required?: boolean | null;
		editable?: boolean | null;
		default_value?:
			| (
					| {
							value?: string | null;
							type?: string | null;
					  }
					| string
			  )
			| null;
		choices?: (Array<string> | string) | null;
	} | null;
	/** The coverage amount as a multiple of the employee's salary. Only applicable for Group Term Life benefits. Note: cannot be set if coverage amount is also set. */
	coverage_salary_multiplier?: {
		required?: boolean | null;
		editable?: boolean | null;
		default_value?:
			| (
					| {
							value?: string | null;
							type?: string | null;
					  }
					| string
			  )
			| null;
		choices?: (Array<string> | string) | null;
	} | null;
	/** The amount that the employee is insured for. Note: company contribution cannot be present if coverage amount is set. */
	coverage_amount?: {
		required?: boolean | null;
		editable?: boolean | null;
		default_value?:
			| (
					| {
							value?: string | null;
							type?: string | null;
					  }
					| string
			  )
			| null;
		choices?: (Array<string> | string) | null;
	} | null;
};

/** Child Support agency data */
export type GustoChildSupportData = {
	/** State child support agencies */
	agencies?: Array<{
		/** Two letter state abbreviation */
		state?: string | null;
		/** Name of state child support agency */
		name?: string | null;
		/** Specifies if remitting payment to the agency is required outside of Gusto. If true, Gusto includes garnishment amounts for this agency in payroll calculation, but does not debit for or remit payment to the agency automatically. Gusto remits South Carolina Integrated Child Support Services… */
		manual_payment_required?: boolean | null;
		/** FIPS codes for state or county child support orders */
		fips_codes?: Array<{
			/** FIPS code for state or county */
			code?: string | null;
			/** Name of county in the state for the corresponding FIPS code. When `null` the FIPS code applies state wide. */
			county?: string | null;
		}> | null;
		/** Describes which child support case identifying attributes are required for this agency. While most agencies only require a single identifier, some (e.g. OH) require multiple identifiers. */
		required_attributes?: Array<{
			/** A required attribute when creating a garnishment for this state agency. The current values are listed as an enum; though unlikely, values could be added if state agency requirements change in the future. */
			key?: string | null;
			/** A human readable name of the attribute, e.g. CSE Case Number */
			label?: string | null;
		}> | null;
	}> | null;
};

/** The representation of a company in Gusto. */
export type GustoCompany = {
	/** The Federal Employer Identification Number of the company. */
	ein?: string | null;
	/** The tax payer type of the company. */
	entity_type?: string | null;
	/** Whether the company only supports contractors. */
	contractor_only?: boolean | null;
	/** The Gusto product tier of the company (not applicable to Embedded partner managed companies). */
	tier?: string | null;
	/** Whether or not the company is suspended in Gusto. Suspended companies may not run payroll. */
	is_suspended?: boolean | null;
	/** The status of the company in Gusto. "Approved" companies are approved to run payroll from a risk and compliance perspective. However, an approved company may still need to resolve other [payroll blockers](https://docs.gusto.com/embedded-payroll/docs/payroll-blockers) to be able to run payroll.… */
	company_status?: string | null;
	/** A unique identifier of the company in Gusto. */
	uuid?: string | null;
	/** The name of the company. */
	name?: string | null;
	/** The slug of the name of the company. */
	slug?: string | null;
	/** The trade name of the company. */
	trade_name?: string | null;
	/** Whether the company is fully managed by a partner via the API */
	is_partner_managed?: boolean | null;
	/** Whether or not Gusto has identified the company as representing a high fraud risk. */
	is_high_risk_business?: boolean | null;
	/** Whether or not the company is a marijuana-related business. */
	is_marijuana_business?: boolean | null;
	/** The pay schedule assignment type. */
	pay_schedule_type?: string | null;
	/** Company's first invoiceable event date */
	join_date?: string | null;
	/** Company's default funding type */
	funding_type?: string | null;
	/** The locations of the company. */
	locations?: Array<GustoCompanyAddress> | null;
	/** The available company-wide compensation rates for the company. */
	compensations?: {
		/** The available hourly compensation rates for the company. */
		hourly?: Array<{
			/** The UUID of the hourly compensation rate. */
			uuid?: string | null;
			/** The name of the hourly compensation rate. */
			name?: string | null;
			/** The amount multiplied by the base rate of a job to calculate compensation. */
			multiple?: number | null;
		}> | null;
		/** The available fixed compensation rates for the company. */
		fixed?: Array<{
			/** The UUID of the fixed compensation. */
			uuid?: string | null;
			/** The name of the fixed compensation. */
			name?: string | null;
		}> | null;
		/** The available types of paid time off for the company. */
		paid_time_off?: Array<{
			/** The UUID of the paid time off type. */
			uuid?: string | null;
			/** The name of the paid time off type. */
			name?: string | null;
		}> | null;
	} | null;
	/** The primary signatory of the company. */
	primary_signatory?: {
		/** The UUID of the company's primary signatory. */
		uuid?: string | null;
		/** The company's primary signatory's first name. */
		first_name?: string | null;
		/** The company's primary signatory's middle initial. */
		middle_initial?: string | null;
		/** The company's primary signatory's last name. */
		last_name?: string | null;
		/** The company's primary signatory's phone number. */
		phone?: string | null;
		/** The company's primary signatory's email address. */
		email?: string | null;
		/** The company's primary signatory's home address. */
		home_address?: {
			street_1?: string | null;
			street_2?: string | null;
			city?: string | null;
			state?: string | null;
			zip?: string | null;
			country?: string | null;
		} | null;
	} | null;
	/** The primary payroll admin of the company. */
	primary_payroll_admin?: {
		/** The company's primary payroll admin's first name. */
		first_name?: string | null;
		/** The company's primary payroll admin's last name. */
		last_name?: string | null;
		/** The company's primary payroll admin's phone number. */
		phone?: string | null;
		/** The company's primary payroll admin's email address. */
		email?: string | null;
	} | null;
};

/** The representation of a company's address in Gusto. */
export type GustoCompanyAddress = {
	street_1?: string | null;
	street_2?: string | null;
	city?: string | null;
	state?: string | null;
	zip?: string | null;
	country?: string | null;
	/** The status of the location. Inactive locations have been deleted, but may still have historical data associated with them. */
	inactive?: boolean | null;
	/** The status of the location. Inactive locations have been deleted, but may still have historical data associated with them. */
	active?: boolean | null;
};

/** The representation of a company benefit. */
export type GustoCompanyBenefit = {
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
	version?: string | null;
	/** The number of employees enrolled in the benefit, only returned when enrollment_count query param is set to true. */
	enrollment_count?: number | null;
	/** The UUID of the company. */
	company_uuid?: string | null;
	/** The UUID of the company benefit. */
	uuid?: string | null;
	/** The type of the benefit to which the company benefit belongs. */
	benefit_type?: number | null;
	/** Whether this benefit is active for employee participation. Company benefits may only be deactivated if no employees are actively participating. */
	active?: boolean | null;
	/** The description of the company benefit. For example, a company may offer multiple benefits with an ID of 1 (for Medical Insurance). The description would show something more specific like “Kaiser Permanente” or “Blue Cross/ Blue Shield”. */
	description?: string | null;
	/** The source of the company benefit. This can be "internal", "external", or "partnered". Company benefits created via the API default to "external". Certain partners can create company benefits with a source of "partnered". */
	source?: string | null;
	/** The partner name of the partner that created the company benefit. For example, "XYZ Corp". */
	partner_name?: string | null;
	/** Whether this company benefit can be deleted. Deletable will be set to true if the benefit has not been used in payroll, has no employee benefits associated, and the benefit is not owned by Gusto or a Partner */
	deletable?: boolean | null;
	/** Whether employee deductions and company contributions can be set as percentages of payroll for an individual employee. This is determined by the type of benefit and is not configurable by the company. */
	supports_percentage_amounts?: boolean | null;
	/** Whether the employer is subject to pay employer taxes when an employee is on leave. Only applicable to third party sick pay benefits. */
	responsible_for_employer_taxes?: boolean | null;
	/** Whether the employer is subject to file W-2 forms for an employee on leave. Only applicable to third party sick pay benefits. */
	responsible_for_employee_w2?: boolean | null;
	/** The type of catch-up contribution for this benefit, as required by Section 603 of the SECURE 2.0 Act. Only applicable to pre-tax 401(k) and 403(b) benefits. */
	catch_up_type?: string | null;
};

/** The representation of a company benefit. */
export type GustoCompanyBenefitWithEmployeeBenefits = {
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
	version?: string | null;
	/** The UUID of the company. */
	company_uuid?: string | null;
	/** The UUID of the company benefit. */
	uuid?: string | null;
	/** The type of the benefit to which the company benefit belongs (same as benefit_id). */
	benefit_type?: number | null;
	/** Whether this benefit is active for employee participation. Company benefits may only be deactivated if no employees are actively participating. */
	active?: boolean | null;
	/** The description of the company benefit. For example, a company may offer multiple benefits with an ID of 1 (for Medical Insurance). The description would show something more specific like “Kaiser Permanente” or “Blue Cross/ Blue Shield”. */
	description?: string | null;
	/** The source of the company benefit. This can be "internal", "external", or "partnered". Company benefits created via the API default to "external". Certain partners can create company benefits with a source of "partnered". */
	source?: string | null;
	/** The partner name of the partner that created the company benefit. For example, "XYZ Corp". */
	partner_name?: string | null;
	/** Whether this company benefit can be deleted. Deletable will be set to true if the benefit has not been used in payroll, has no employee benefits associated, and the benefit is not owned by Gusto or a Partner */
	deletable?: boolean | null;
	/** Whether employee deductions and company contributions can be set as percentages of payroll for an individual employee. This is determined by the type of benefit and is not configurable by the company. */
	supports_percentage_amounts?: boolean | null;
	/** Whether the employer is subject to pay employer taxes when an employee is on leave. Only applicable to third party sick pay benefits. */
	responsible_for_employer_taxes?: boolean | null;
	/** Whether the employer is subject to file W-2 forms for an employee on leave. Only applicable to third party sick pay benefits. */
	responsible_for_employee_w2?: boolean | null;
	/** The type of catch-up contribution for this benefit, as required by Section 603 of the SECURE 2.0 Act. Only applicable to pre-tax 401(k) and 403(b) benefits. */
	catch_up_type?: string | null;
	employee_benefits?: Array<{
		/** The UUID of the employee to which the benefit belongs. */
		employee_uuid?: string | null;
		/** The UUID of the company benefit. */
		company_benefit_uuid?: string | null;
		/** Whether the employee benefit is active. */
		active?: boolean | null;
		/** Whether the employee deduction amount should be treated as a percentage to be deducted from each payroll. */
		deduct_as_percentage?: boolean | null;
		/** The amount to be deducted, per pay period, from the employee's pay. */
		employee_deduction?: string | null;
		/** The value of the company contribution */
		company_contribution?: string | null;
		/** The date when the employee benefit becomes effective. If not provided, the benefit will be effective from 1970-01-01 (unix epoch). */
		effective_date?: string | null;
		/** The date when the employee benefit expires. If not provided, the benefit will have no expiration date. */
		expiration_date?: string | null;
		/** An object representing the type and value of the company contribution. */
		contribution?: {
			/** The company contribution scheme. "amount": The company contributes a fixed amount per payroll. If elective is true, the contribution is matching, dollar-for-dollar. "percentage": The company contributes a percentage of the payroll amount per payroll period. If elective is true, the contribution… */
			type?: string | null;
			/** For the `amount` and `percentage` contribution types, the value of the corresponding amount or percentage. For the `tiered` contribution type, an array of tiers. */
			value?:
				| (
						| string
						| {
								tiers?: Array<{
									/** The percentage of employee deduction within this tier the company contribution will match. */
									rate?: string | null;
									/** Specifies the upper limit (inclusive) percentage of the employee contribution that this tier applies to. Use threshold to define each tier's end point, with tiers applied cumulatively from 0% upwards. For example: If the first tier has a threshold of "3", and `rate` of "100", the company will… */
									threshold?: string | null;
									/** The step up difference between this tier's threshold and the previous tier's threshold. In the first tier, this is equivalent to threshold. */
									threshold_delta?: string | null;
								}> | null;
						  }
				  )
				| null;
		} | null;
	}> | null;
};

/** A custom field on a company */
export type GustoCompanyCustomField = {
	/** UUID of the company custom field */
	uuid?: string | null;
	/** Name of the company custom field */
	name?: string | null;
	type?: GustoCustomFieldType | null;
	/** Description of the company custom field */
	description?: string | null;
	/** An array of options for fields of type radio. Otherwise, null. */
	selection_options?: (Array<string> | string) | null;
};

export type GustoCompanyCustomFieldList = {
	custom_fields?: Array<GustoCompanyCustomField> | null;
};

export type GustoCompanyLocationsList = Array<GustoLocation>;

/** The representation of compensation in Gusto. */
export type GustoCompensation = {
	/** The UUID of the compensation in Gusto. */
	uuid?: string | null;
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
	version?: string | null;
	/** The UUID of the job to which the compensation belongs. */
	job_uuid?: string | null;
	/** The UUID of the employee to which the compensation belongs. */
	employee_uuid?: string | null;
	/** The dollar amount paid per payment unit. */
	rate?: string | null;
	/** The unit accompanying the compensation rate. If the employee is an owner, rate should be 'Paycheck'. */
	payment_unit?: string | null;
	flsa_status?: GustoFlsaStatusType | null;
	/** The job title for this compensation. */
	title?: string | null;
	/** The effective date for this compensation. For the first compensation, this defaults to the job's hire date. */
	effective_date?: string | null;
	/** Indicates if the compensation could be adjusted to minimum wage during payroll calculation. */
	adjust_for_minimum_wage?: boolean | null;
	/** The minimum wages associated with the compensation. */
	minimum_wages?: Array<{
		/** The UUID of the minimum wage. */
		uuid?: string | null;
		/** The wage amount. */
		wage?: string | null;
		/** The effective date of the minimum wage. */
		effective_date?: string | null;
	}> | null;
};

/** The representation of a contractor (individual or business) in Gusto. */
export type GustoContractor = {
	/** The UUID of the contractor in Gusto. */
	uuid?: string | null;
	/** The UUID of the company the contractor is employed by. */
	company_uuid?: string | null;
	/** The contractor's wage type, either "Fixed" or "Hourly". */
	wage_type?: string | null;
	/** The status of the contractor with the company. */
	is_active?: boolean | null;
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
	version?: string | null;
	/** The contractor's type, either "Individual" or "Business". */
	type?: string | null;
	/** The contractor’s first name. This attribute is required for “Individual” contractors and will be ignored for “Business” contractors. */
	first_name?: string | null;
	/** The contractor’s last name. This attribute is required for “Individual” contractors and will be ignored for “Business” contractors. */
	last_name?: string | null;
	/** The contractor’s middle initial. This attribute is optional for “Individual” contractors and will be ignored for “Business” contractors. */
	middle_initial?: string | null;
	/** The name of the contractor business. This attribute is required for “Business” contractors and will be ignored for “Individual” contractors. */
	business_name?: string | null;
	/** The stored Federal Employer Identification Number of the contractor business in masked form, e.g. "XX-XXX1234". Null for “Individual” contractors and for “Business” contractors with no EIN on file. */
	masked_ein?: string | null;
	/** Whether the contractor's Employer Identification Number (EIN) is present */
	has_ein?: boolean | null;
	/** The contractor’s email address. This attribute is optional for “Individual” contractors and will be ignored for “Business” contractors. */
	email?: string | null;
	/** The work email address of the contractor. This is provided to support syncing users between our system and yours. You may not use this email address for any other purpose (e.g. marketing). */
	work_email?: string | null;
	/** The contractor's start date. */
	start_date?: string | null;
	/** The contractor’s home address. */
	address?: {
		street_1?: string | null;
		street_2?: string | null;
		city?: string | null;
		state?: string | null;
		zip?: string | null;
		country?: string | null;
	} | null;
	/** The contractor’s hourly rate. This attribute is required if the wage_type is “Hourly”. */
	hourly_rate?: string | null;
	/** The boolean flag indicating whether Gusto will file a new hire report for the contractor */
	file_new_hire_report?: boolean | null;
	/** State where the contractor will be conducting the majority of their work for the company. This value is used when generating the new hire report. */
	work_state?: string | null;
	/** The updated onboarding status for the contractor */
	onboarded?: boolean | null;
	/** One of the "onboarding_status" enum values. */
	onboarding_status?: string | null;
	/** The contractor's payment method. */
	payment_method?: string | null;
	/** Indicates whether the contractor has an SSN in Gusto. */
	has_ssn?: boolean | null;
	/** The UUID of the department the contractor is under */
	department_uuid?: string | null;
	/** The contractor's department in the company. */
	department?: string | null;
	/** The title of the contractor's department. */
	department_title?: string | null;
	/** The contractor's dismissal date. */
	dismissal_date?: string | null;
	/** The contractor's upcoming employment details, if a rehire is scheduled. */
	upcoming_employment?:
		| (
				| {
						/** The start date of the upcoming employment. */
						start_date?: string | null;
						/** The setup status of the upcoming employment. */
						setup_status?: string | null;
				  }
				| string
		  )
		| null;
	/** Whether the contractor's pending dismissal can be cancelled. */
	dismissal_cancellation_eligible?: boolean | null;
	/** Whether the contractor's pending rehire can be cancelled. */
	rehire_cancellation_eligible?: boolean | null;
	/** Member portal invitation status information. Only included when the include param has the portal_invitations value set. */
	member_portal_invitation_status?:
		| (
				| {
						/** The current status of the member portal invitation. */
						status?: string | null;
						/** Whether the invitation token has expired. */
						token_expired?: boolean | null;
						/** The date and time when the welcome email was sent. */
						welcome_email_sent_at?: string | null;
						/** The date and time when the password reset was last resent. */
						last_password_resent_at?: string | null;
				  }
				| string
		  )
		| null;
	/** Whether an external partner portal invitation webhook has been sent for this contractor. Only included when the include param has the portal_invitations value set. */
	partner_portal_invitation_sent?: boolean | null;
};

/** The representation of a single contractor payment. */
export type GustoContractorPayment = {
	/** The unique identifier of the contractor payment in Gusto. */
	uuid?: string | null;
	/** The UUID of the contractor. */
	contractor_uuid?: string | null;
	/** The bonus amount in the payment. */
	bonus?: string | null;
	/** The payment date. */
	date?: string | null;
	/** The number of hours worked for the payment. */
	hours?: string | null;
	/** The payment method. */
	payment_method?: string | null;
	/** The reimbursement amount in the payment. */
	reimbursement?: string | null;
	/** Contractor payment status */
	status?: string | null;
	/** The rate per hour worked for the payment. Padded to at least two decimal places, but a rate is stored with up to six and is returned at full precision rather than rounded to cents. */
	hourly_rate?: string | null;
	/** Determine if the contractor payment can be cancelled. */
	may_cancel?: boolean | null;
	/** The fixed wage of the payment, regardless of hours worked. */
	wage?: string | null;
	/** The wage type for the payment. */
	wage_type?: string | null;
	/** (hours * hourly_rate) + wage + bonus */
	wage_total?: string | null;
	/** An optional invoice number associated with this contractor payment. This will be visible to the contractor on their paystub. Maximum 25 characters. */
	invoice_number?: string | null;
	/** An optional note or memo for this contractor payment. This will be visible to the contractor on their paystub. */
	memo?: string | null;
};

/** The representation of the summary of contractor payments for a given company in a given time period. */
export type GustoContractorPaymentSummary = {
	/** The wage and reimbursement totals for all contractor payments within a given time period. */
	total?: {
		/** The total reimbursements for contractor payments within a given time period. */
		reimbursements?: string | null;
		/** The total wages for contractor payments within a given time period. */
		wages?: string | null;
	} | null;
	/** The individual contractor payments, within a given time period, grouped by contractor. */
	contractor_payments?: Array<{
		/** The UUID of the contractor. */
		contractor_uuid?: number | null;
		/** The total reimbursements for the contractor within a given time period. */
		reimbursement_total?: string | null;
		/** The total wages for the contractor within a given time period. */
		wage_total?: string | null;
		/** The contractor's payments within a given time period. */
		payments?: Array<GustoContractorPayment> | null;
	}> | null;
};

/** The representation of the summary of contractor payments for a given company in a given time period. */
export type GustoContractorPaymentSummaryByDates = {
	/** The wage and reimbursement totals for all contractor payments within a given time period. */
	total?: {
		/** The total reimbursements for contractor payments within a given time period. */
		reimbursements?: string | null;
		/** The total wages for contractor payments within a given time period. */
		wages?: string | null;
	} | null;
	/** The individual contractor payments, within a given time period, grouped by check date. */
	contractor_payments?: Array<{
		/** The UUID of the contractor. */
		contractor_uuid?: string | null;
		/** The payment check date. */
		check_date?: string | null;
		/** The total reimbursements for the contractor within a given time period. */
		reimbursement_total?: string | null;
		/** The total wages for the contractor within a given time period. */
		wage_total?: string | null;
		/** The contractor's payments within a given time period. */
		payments?: Array<GustoContractorPayment> | null;
	}> | null;
};

/** A contractor, with additional fields that are only ever returned on GET requests gated behind the `include` query parameter. */
export type GustoContractorShow = GustoContractor & {
	/** The name of the company the contractor is associated with. Only included when the include param has the company_name value set. */
	company_name?: string | null;
};

/** The representation of a contribution exclusion for a company benefit. */
export type GustoContributionExclusion = {
	/** The UUID of the contribution type. */
	contribution_uuid?: string | null;
	/** The name of the contribution type. */
	contribution_type?: string | null;
	/** Whether this contribution type is excluded from the benefit. */
	excluded?: boolean | null;
};

/** Datetime for when the resource was created. */
export type GustoCreatedAtType = string;

/** Input type for the custom field. */
export type GustoCustomFieldType = string;

export type GustoDepartment = GustoVersionable & {
	/** The UUID of the department */
	uuid?: string | null;
	/** The UUID of the company */
	company_uuid?: string | null;
	/** Name of the department */
	title?: string | null;
	/** Array of employees assigned to the department. */
	employees?: Array<{
		uuid?: string | null;
	}> | null;
	/** Array of contractors assigned to the department. */
	contractors?: Array<{
		uuid?: string | null;
	}> | null;
};

export type GustoDepartmentList = Array<GustoDepartment>;

/** The representation of an earning type in Gusto. */
export type GustoEarningType = {
	/** The name of the earning type. */
	name?: string | null;
	/** The ID of the earning type. */
	uuid?: string | null;
	/** Whether the earning type is active. */
	active?: boolean | null;
	/** The earning type category. Only present when the company has access to categorized custom bonus earning types. */
	category?: string | null;
	/** Whether earnings of this type are included when calculating an employee's regular rate of pay for overtime purposes. Only settable when `category` is `Other`. */
	included_in_overtime_pay?: boolean | null;
};

/** Lists of default and custom earning types for a company. */
export type GustoEarningTypeList = {
	/** The default earning types for the company. */
	default?: Array<GustoEarningType> | null;
	/** The custom earning types for the company. */
	custom?: Array<GustoEarningType> | null;
};

/** The representation of an employee in Gusto. */
export type GustoEmployee = {
	/** The UUID of the employee in Gusto. */
	uuid?: string | null;
	first_name?: string | null;
	middle_initial?: string | null;
	last_name?: string | null;
	/** The personal email address of the employee. This is provided to support syncing users between our system and yours. You may not use this email address for any other purpose (e.g. marketing). */
	email?: string | null;
	/** The UUID of the company the employee is employed by. */
	company_uuid?: string | null;
	/** The UUID of the employee's manager. */
	manager_uuid?: string | null;
	/** The current version of the employee. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
	version?: string | null;
	/** The employee's department in the company. */
	department?: string | null;
	/** Whether the employee is terminated. */
	terminated?: boolean | null;
	/** Whether the employee is a two percent shareholder of the company. This field only applies to companies with an S-Corp entity type. */
	two_percent_shareholder?: boolean | null;
	/** The work email address of the employee. This is provided to support syncing users between our system and yours. You may not use this email address for any other purpose (e.g. marketing). */
	work_email?: string | null;
	/** Whether the employee has completed onboarding. */
	onboarded?: boolean | null;
	/** The current onboarding status of the employee */
	onboarding_status?: string | null;
	/** Configuration for an employee onboarding documents during onboarding */
	onboarding_documents_config?: {
		/** The UUID of the onboarding documents config */
		uuid?: string | null;
		/** Whether to include Form I-9 for an employee during onboarding */
		i9_document?: boolean | null;
	} | null;
	jobs?: Array<GustoJob> | null;
	eligible_paid_time_off?: Array<GustoPaidTimeOff> | null;
	terminations?: Array<GustoTermination> | null;
	garnishments?: Array<GustoGarnishment> | null;
	/** Custom fields are only included for the employee if the include param has the custom_fields value set */
	custom_fields?: Array<GustoEmployeeCustomField> | null;
	date_of_birth?: string | null;
	/** Indicates whether the employee has an SSN in Gusto. */
	has_ssn?: boolean | null;
	/** Deprecated. This field always returns an empty string. */
	ssn?: string | null;
	phone?: string | null;
	preferred_first_name?: string | null;
	/** The employee's payment method */
	payment_method?: string | null;
	/** The current employment status of the employee. Full-time employees work 30+ hours per week. Part-time employees are split into two groups: those that work 20-29 hours a week, and those that work under 20 hours a week. Variable employees have hours that vary each week. Seasonal employees are… */
	current_employment_status?: string | null;
	historical?: boolean | null;
	/** The short format code of the employee */
	employee_code?: string | null;
	/** The UUID of the department the employee is under */
	department_uuid?: string | null;
	title?: string | null;
	/** The date when the employee was hired to the company */
	hired_at?: string | null;
	hidden_ssn?: string | null;
	flsa_status?: GustoFlsaStatusType | null;
	applicable_tax_ids?: Array<number> | null;
	/** Member portal invitation status information. Only included when the include param has the portal_invitations value set. */
	member_portal_invitation_status?: {
		/** The current status of the member portal invitation. */
		status?: string | null;
		/** Whether the invitation token has expired. */
		token_expired?: boolean | null;
		/** The date and time when the welcome email was sent. */
		welcome_email_sent_at?: string | null;
		/** The date and time when the password reset was last resent. */
		last_password_resent_at?: string | null;
	} | null;
	/** Whether an external partner portal invitation webhook has been sent for this employee. Only included when the include param has the portal_invitations value set. */
	partner_portal_invitation_sent?: boolean | null;
};

export type GustoEmployeeAddress = {
	/** The UUID of the employee address */
	uuid?: string | null;
	/** The UUID of the employee */
	employee_uuid?: string | null;
	/** The date the employee started living at the address. */
	effective_date?: string | null;
	/** Determines if home taxes should be withheld and paid for employee. */
	courtesy_withholding?: boolean | null;
	street_1?: string | null;
	street_2?: string | null;
	city?: string | null;
	state?: string | null;
	zip?: string | null;
	country?: string | null;
	/** The status of the location. Inactive locations have been deleted, but may still have historical data associated with them. */
	active?: boolean | null;
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
	version?: string | null;
	/** An array of warning objects that provide additional information about the address. Warnings do not prevent the address from being saved. */
	warnings?: Array<GustoWarningObject> | null;
};

export type GustoEmployeeAddressList = Array<GustoEmployeeAddress>;

/** The representation of an employee benefit. */
export type GustoEmployeeBenefit = GustoEmployeeBenefitBaseObject & {
	/** The UUID of the employee to which the benefit belongs. */
	employee_uuid?: string | null;
	/** The UUID of the company benefit. */
	company_benefit_uuid?: string | null;
	/** The UUID of the employee benefit. */
	uuid?: string | null;
};

export type GustoEmployeeBenefitBaseObject = {
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
	version?: string | null;
	/** Whether the employee benefit is active. */
	active?: boolean | null;
	/** The amount to be deducted, per pay period, from the employee's pay. */
	employee_deduction?: string | null;
	/** Whether the employee deduction amount should be treated as a percentage to be deducted from each payroll. */
	deduct_as_percentage?: boolean | null;
	/** The maximum employee deduction amount per year. A null value signifies no limit. */
	employee_deduction_annual_maximum?: string | null;
	/** An object representing the type and value of the company contribution. */
	contribution?: {
		/** The company contribution scheme. "amount": The company contributes a fixed amount per payroll. If elective is true, the contribution is matching, dollar-for-dollar. "percentage": The company contributes a percentage of the payroll amount per payroll period. If elective is true, the contribution… */
		type?: string | null;
		/** For the `amount` and `percentage` contribution types, the value of the corresponding amount or percentage. For the `tiered` contribution type, an array of tiers. */
		value?:
			| (
					| string
					| {
							tiers?: Array<{
								/** The percentage of employee deduction within this tier the company contribution will match. */
								rate?: string | null;
								/** Specifies the upper limit (inclusive) percentage of the employee contribution that this tier applies to. Use threshold to define each tier's end point, with tiers applied cumulatively from 0% upwards. For example: If the first tier has a threshold of "3", and `rate` of "100", the company will… */
								threshold?: string | null;
								/** The step up difference between this tier's threshold and the previous tier's threshold. In the first tier, this is equivalent to threshold. */
								threshold_delta?: string | null;
							}> | null;
					  }
			  )
			| null;
	} | null;
	/** Whether the company contribution is elective (aka matching). For "tiered" contribution types, this is always true. */
	elective?: boolean | null;
	/** The maximum company contribution amount per year. A null value signifies no limit. */
	company_contribution_annual_maximum?: string | null;
	/** Some benefits require additional information to determine their limit. `Family` and `Individual` are applicable to HSA benefit. `Joint Filing or Single` and `Married and Filing Separately` are applicable to Dependent Care FSA benefit. */
	limit_option?: string | null;
	/** Whether the employee should use a benefit's "catch up" rate. Only Roth 401k and 401k benefits use this value for employees over 50. */
	catch_up?: boolean | null;
	/** Identifier for a 401(k) loan assigned by the 401(k) provider */
	retirement_loan_identifier?: string | null;
	/** The amount that the employee is insured for. Note: company contribution cannot be present if coverage amount is set. */
	coverage_amount?: string | null;
	/** Whether the employee deduction reduces taxable income or not. Only valid for Group Term Life benefits. Note: when the value is not "unset", coverage amount and coverage salary multiplier are ignored. */
	deduction_reduces_taxable_income?: string | null;
	/** The coverage amount as a multiple of the employee's salary. Only applicable for Group Term Life benefits. Note: cannot be set if coverage amount is also set. */
	coverage_salary_multiplier?: string | null;
	/** The amount to be paid, per pay period, by the company. This field will not appear for tiered contribution types. */
	company_contribution?: string | null;
	/** Whether the company_contribution value should be treated as a percentage to be added to each payroll. This field will not appear for tiered contribution types. */
	contribute_as_percentage?: boolean | null;
	/** The date the employee benefit will start. */
	effective_date?: string | null;
	/** The date the employee benefit will expire. A null value indicates the benefit will not expire. */
	expiration_date?: string | null;
};

/** A custom field of an employee */
export type GustoEmployeeCustomField = {
	id?: string | null;
	/** This is the id of the response object from when you get the company custom fields */
	company_custom_field_id?: string | null;
	name?: string | null;
	type?: GustoCustomFieldType | null;
	description?: string | null;
	value?: string | null;
	/** An array of options for fields of type radio. Otherwise, null. */
	selection_options?: (Array<string> | string) | null;
};

/** A list of an employee's custom fields */
export type GustoEmployeeCustomFieldList = {
	custom_fields?: Array<GustoEmployeeCustomField> | null;
};

export type GustoEmployeeHomeAddress = {
	street_1?: string | null;
	street_2?: string | null;
	city?: string | null;
	state?: string | null;
	zip?: string | null;
	country?: string | null;
	/** The status of the location. Inactive locations have been deleted, but may still have historical data associated with them. */
	active?: boolean | null;
	/** Unique identifier for this address. */
	uuid?: string | null;
};

/** A single entry in an employee's home-address history. Returned in the `all_home_addresses` array; includes the `effective_date` the address became active in addition to the shared `Employee-Home-Address` fields. */
export type GustoEmployeeHomeAddressHistoryEntry = GustoEmployeeHomeAddress & {
	/** The date the address became effective. */
	effective_date?: string | null;
};

/** The representation of an employee's Section 603 high earner status for a specific year. Section 603 of the SECURE 2.0 Act requires employees aged 50 or older whose prior-year FICA wages exceed the IRS threshold to have their catch-up contributions to pre-tax retirement benefits designated as… */
export type GustoEmployeeSection603HighEarnerStatus = {
	/** The unique identifier of the Section 603 high earner status record */
	id?: string | null;
	/** The year for which this high earner status applies */
	effective_year?: number | null;
	/** Whether the employee is classified as a high earner for Section 603 purposes. Can be null if the status has not yet been determined. */
	is_high_earner?: boolean | null;
};

export type GustoEmployeeSection603HighEarnerStatusList =
	Array<GustoEmployeeSection603HighEarnerStatus>;

/** An employee, with additional fields that are only ever returned on GET requests gated behind the `include` query parameter. */
export type GustoEmployeeShow = GustoEmployee & {
	/** The name of the company the employee is associated with. Only included when the include param has the company_name value set. */
	company_name?: string | null;
	/** The employee's current home address. Only included when the include param has the current_home_address value set. */
	current_home_address?: GustoEmployeeHomeAddress | null;
	/** All of the employee's home addresses, past and present. Only included when the include param has the all_home_addresses value set. */
	all_home_addresses?: Array<GustoEmployeeHomeAddressHistoryEntry> | null;
};

export type GustoEmployeeWorkAddress = {
	/** The unique identifier of this work address. */
	uuid?: string | null;
	/** The date the employee began working at this location. */
	effective_date?: string | null;
	/** Signifies if this address is the active work address for the current date */
	active?: boolean | null;
	/** UUID reference to the company location for this work address. */
	location_uuid?: string | null;
	/** UUID reference to the employee for this work address. */
	employee_uuid?: string | null;
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
	version?: string | null;
	street_1?: string | null;
	street_2?: string | null;
	city?: string | null;
	state?: string | null;
	zip?: string | null;
	country?: string | null;
};

export type GustoEmployeeWorkAddressesList = Array<GustoEmployeeWorkAddress>;

export type GustoEmploymentHistoryList = Array<{
	/** The employee's start day of work for an employment. */
	hire_date?: string | null;
	/** The employee's last day of work for an employment. */
	termination_date?: string | null;
	/** The boolean flag indicating whether Gusto will file a new hire report for the employee. */
	file_new_hire_report?: boolean | null;
	/** Whether the employee is a two percent shareholder of the company. This field only applies to companies with an S-Corp entity type. */
	two_percent_shareholder?: boolean | null;
	/** The employee's employment status. Supplying an invalid option will set the employment_status to *not_set*. */
	employment_status?: string | null;
}>;

export type GustoEntityErrorObject = {
	/** Specifies where the error occurs. Typically this key identifies the attribute/parameter related to the error. */
	error_key?: string | null;
	/** Specifies the type of error. The category provides error groupings and can be used to build custom error handling in your integration. If category is `nested_errors`, the object will contain a nested `errors` property with entity errors. */
	category?: string | null;
	/** Provides details about the error - generally this message can be surfaced to an end user. */
	message?: string | null;
	/** Contains relevant data to identify the resource in question when applicable. For example, to identify an entity `entity_type` and `entity_uuid` will be provided. */
	metadata?:
		| (GustoMetadataWithMultipleEntities | GustoMetadataWithOneEntity)
		| null;
	/** Will only exist if category is `nested_errors`. It is possible to have multiple levels of nested errors. */
	errors?: Array<{
		/** Specifies where the error occurs. Typically this key identifies the attribute/parameter related to the error. */
		error_key?: string | null;
		/** Specifies the type of error. The category provides error groupings and can be used to build custom error handling in your integration. If category is `nested_errors`, the object will contain a nested `errors` property with entity errors. */
		category?: string | null;
		/** Provides details about the error - generally this message can be surfaced to an end user. */
		message?: string | null;
		/** Contains relevant data to identify the resource in question when applicable. For example, to identify an entity `entity_type` and `entity_uuid` will be provided. */
		metadata?: Record<string, GustoJsonValue> | null;
	}> | null;
};

/** The FLSA status for this compensation. Salaried ('Exempt') employees are paid a fixed salary every pay period. Salaried with overtime ('Salaried Nonexempt') employees are paid a fixed salary every pay period, and receive overtime pay when applicable. Hourly ('Nonexempt') employees are paid for… */
export type GustoFlsaStatusType = string;

/** Garnishments, or employee deductions, are fixed amounts or percentages deducted from an employee’s pay. They can be deducted a specific number of times or on a recurring basis. Garnishments can also have maximum deductions on a yearly or per-pay-period bases. Common uses for garnishments are… */
export type GustoGarnishment = {
	/** The UUID of the garnishment in Gusto. */
	uuid?: string | null;
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
	version?: string | null;
	/** The UUID of the employee to which this garnishment belongs. */
	employee_uuid?: string | null;
	/** Whether or not this garnishment is currently active. */
	active?: boolean | null;
	/** The amount of the garnishment. Either a percentage or a fixed dollar amount. Represented as a float, e.g. "8.00". Child-support percentages cannot exceed 65; applicable federal or state rules may require a lower limit. */
	amount?: string | null;
	/** The description of the garnishment. */
	description?: string | null;
	/** Whether the garnishment is court ordered. Must remain true for specific garnishment types other than other_garnishment. */
	court_ordered?: boolean | null;
	/** The number of times to apply the garnishment. Must be a positive integer when creating or changing a non-recurring count. Updates may echo an unchanged legacy zero. Ignored if recurring is true; use recurring rather than a negative count for indefinite deductions. */
	times?: (number | string) | null;
	/** Whether the garnishment should recur indefinitely. */
	recurring?: boolean | null;
	/** The maximum deduction per annum. A null value indicates no maximum. Represented as a float, e.g. "200.00". */
	annual_maximum?: string | null;
	/** A maximum total deduction for the lifetime of this garnishment. A null value indicates no maximum. */
	total_amount?: string | null;
	/** The maximum deduction per pay period. A null value indicates no maximum. Represented as a float, e.g. "16.00". */
	pay_period_maximum?: string | null;
	/** Whether the amount should be treated as a percentage to be deducted per pay period. */
	deduct_as_percentage?: boolean | null;
	/** The specific type of garnishment for court ordered garnishments. */
	garnishment_type?: string | null;
	child_support?: GustoGarnishmentChildSupport | null;
};

/** Additional child support order details */
export type GustoGarnishmentChildSupport =
	| (
			| {
					/** The two letter state abbreviation for the state issuing the child support order. Agency data is available in the `GET /v1/garnishments/child_support` API. */
					state?: string | null;
					/** How often the agency collects the withholding amount. e.g. $500 monthly -> `Monthly`. */
					payment_period?: string | null;
					/** The FIPS code associated with the state or county agency issuing the child support order. Agency data is available in the `GET /v1/garnishments/child_support` API. */
					fips_code?: string | null;
					/** Child Support Enforcement Case Number associated with this child support obligation - required for most states. Agency specific requirements are available in the `GET /v1/garnishments/child_support` API. */
					case_number?: string | null;
					/** Order Identifier or Order ID associated with this child support obligation - required for some states. Agency specific requirements are available in the `GET /v1/garnishments/child_support` API. */
					order_number?: string | null;
					/** Child Support Enforcement Remittance ID associated with this child support obligation - required for some states. Agency specific requirements are available in the `GET /v1/garnishments/child_support` API. */
					remittance_number?: string | null;
			  }
			| string
	  )
	| null;

/** A request for a general ledger report. The report is generated asynchronously and the URL is available via the report GET endpoint using the returned `request_uuid`. */
export type GustoGeneralLedgerReport = {
	/** The UUID of the payroll record for which the report was generated. */
	payroll_uuid?: string | null;
	/** The breakdown level used for the report. */
	aggregation?: string | null;
	/** The `integration_type` used for the report when `aggregation` is 'integration' (e.g., `xero`, `qbo`). Otherwise, this will be null or an empty string. */
	integration_type?: string | null;
	/** UUID to use for polling the report status. */
	request_uuid?: string | null;
};

/** The representation of a job in Gusto. */
export type GustoJob = {
	/** The UUID of the job. */
	uuid?: string | null;
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
	version?: string | null;
	/** The UUID of the employee to which the job belongs. */
	employee_uuid?: string | null;
	/** The date when the employee was hired or rehired for the job. */
	hire_date?: string | null;
	/** The title for the job. */
	title?: string | null;
	/** Whether this is the employee's primary job. The value will be set to true unless an existing job exists for the employee. */
	primary?: boolean | null;
	/** The employee's pay rate for this job (e.g., hourly wage or annual salary). Null when the job has no current compensation. This is sensitive compensation data and requires the `compensations:read` scope. */
	rate?: string | null;
	/** How the employee is paid for this job (e.g., Hour, Week, Month, Year, Paycheck). This is sensitive compensation data and requires the `compensations:read` scope. */
	payment_unit?: string | null;
	/** The UUID of the current active compensation record for this job. Null when the job has no current compensation. Requires the `compensations:read` scope. */
	current_compensation_uuid?: string | null;
	/** Whether the employee owns at least 2% of the company. */
	two_percent_shareholder?: boolean | null;
	/** Whether this job is eligible for workers' compensation coverage in the state of Washington (WA). */
	state_wc_covered?: (boolean | string) | null;
	/** The risk class code for workers' compensation in Washington state. Please visit [Washington state's Risk Class page](https://www.lni.wa.gov/insurance/rates-risk-classes/risk-classes-for-workers-compensation/risk-class-lookup#/) to learn more. */
	state_wc_class_code?: string | null;
	/** The Treasury Tipped Occupation Codes (TTOC) for this job, earliest first. Each entry has an effective_date. The first entry is in effect today only if its effective_date is today or earlier. Every other entry is scheduled to take effect on its future effective_date. The list is empty when the… */
	treasury_tipped_occupation_codes?: Array<{
		/** One of the valid TTOC code strings (e.g., "101"). Null on a future entry means the code is scheduled to be cleared on that date. */
		code?: string | null;
		/** The date this code takes effect, in ISO 8601 format (YYYY-MM-DD). */
		effective_date?: string | null;
	}> | null;
	/** The compensation history for this job, including pay rate, payment unit, FLSA status, and effective dates. This is sensitive pay information and requires the `compensations:read` scope. */
	compensations?: Array<GustoCompensation> | null;
	/** The uuid of the employee's work location. */
	location_uuid?: string | null;
	location?: GustoLocation | null;
};

/** The representation of an address in Gusto. */
export type GustoLocation = {
	/** The UUID of the location object. */
	uuid?: string | null;
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
	version?: string | null;
	/** The UUID for the company to which the location belongs. Only included if the location belongs to a company. */
	company_uuid?: string | null;
	/** The phone number for the location. Required for company locations. Optional for employee locations. */
	phone_number?: string | null;
	street_1?: string | null;
	street_2?: string | null;
	city?: string | null;
	state?: string | null;
	zip?: string | null;
	country?: string | null;
	/** Specifies if the location is the company's mailing address. Only included if the location belongs to a company. */
	mailing_address?: boolean | null;
	/** Specifies if the location is the company's filing address. Only included if the location belongs to a company. */
	filing_address?: boolean | null;
	/** Datetime for when location is created */
	created_at?: string | null;
	/** Datetime for when location is updated */
	updated_at?: string | null;
	/** The status of the location. Inactive locations have been deleted, but may still have historical data associated with them. */
	active?: boolean | null;
	/** The status of the location. Inactive locations have been deleted, but may still have historical data associated with them. */
	inactive?: boolean | null;
	/** An array of warning objects that provide additional information about the address. Warnings do not prevent the address from being saved. */
	warnings?: Array<GustoWarningObject> | null;
};

/** multiple entities */
export type GustoMetadataWithMultipleEntities = {
	entities?: Array<GustoMetadataWithOneEntity> | null;
};

/** single entity */
export type GustoMetadataWithOneEntity = {
	/** Name of the entity that the error corresponds to. */
	entity_type?: string | null;
	/** Unique identifier for the entity. */
	entity_uuid?: string | null;
	valid_from?: string | null;
	valid_up_to?: string | null;
	key?: string | null;
	state?: string | null;
};

/** Representation of a Minimum Wage */
export type GustoMinimumWage = {
	/** unique identifier of a minimum wage */
	uuid?: string | null;
	/** The wage rate for a minimum wage record. Represented as a decimal string with two decimal places, e.g. "15.00". */
	wage?: string | null;
	/** The type of wage the minimum wage applies to, e.g. "Regular", "Regular-Industry-Specific". */
	wage_type?: string | null;
	/** The date the minimum wage rule is effective on. */
	effective_date?: string | null;
	/** The governing authority that created the minimum wage, e.g. "City", "State", or "Federal". */
	authority?: string | null;
	/** Description of parties the minimum wage applies to. */
	notes?: string | null;
};

export type GustoMinimumWageList = Array<GustoMinimumWage>;

export type GustoNotification = {
	/** Unique identifier of a notification. */
	uuid?: string | null;
	/** Unique identifier of the company to which the notification belongs. */
	company_uuid?: string | null;
	/** The title of the notification. This highlights the actionable component of the notification. */
	title?: string | null;
	/** The message of the notification. This provides additional context for the user and recommends a specific action to resolve the notification. */
	message?: string | null;
	/** Represents the notification's status as managed by our system. It is updated based on observable system events and internal business logic, and does not reflect resolution steps taken outside our system. This field is read-only and cannot be modified via the API. */
	status?: string | null;
	/** The notification's category. */
	category?: string | null;
	/** Indicates whether a notification requires action or not. If false, the notification provides critical information only. */
	actionable?: boolean | null;
	/** Indicates whether a notification may block ability to run payroll. If true, we suggest that these notifications are prioritized to your end users. */
	can_block_payroll?: boolean | null;
	/** Timestamp of when the notification was published. */
	published_at?: string | null;
	/** Timestamp of when the notification is due. If the notification has no due date, this field will be null. */
	due_at?: string | null;
	/** An object containing template variables used to render the notification. The structure of this object depends on the notification category. Each category defines a fixed set of variable names (keys), which are always present. The values of these variables can vary depending on the specific… */
	template_variables?: Record<string, string> | null;
	/** An array of entities relevant to the notification */
	resources?: Array<{
		/** The type of entity being described. */
		entity_type?: string | null;
		/** Unique identifier of the entity */
		entity_uuid?: string | null;
		/** Optional. The type of a resource that is related to the one described by entity_type and entity_uuid. For instance, if the entity_type is “BankAccount”, the reference_type could be the “Employee” or “Contractor” to whom the bank account belongs. */
		reference_type?: string | null;
		/** Optional. Unique identifier of the reference. */
		reference_uuid?: string | null;
	}> | null;
};

export type GustoNotificationsList = Array<GustoNotification>;

/** The off-cycle reason. Only included for off-cycle payrolls. */
export type GustoOffCycleReasonType = string | null;

/** The representation of paid time off in Gusto. */
export type GustoPaidTimeOff = {
	/** The name of the paid time off type. */
	name?: string | null;
	/** The name of the time off policy. */
	policy_name?: string | null;
	/** The UUID of the time off policy. */
	policy_uuid?: string | null;
	/** The unit the PTO type is accrued in. */
	accrual_unit?: string | null;
	/** The number of accrual units accrued per accrual period. */
	accrual_rate?: string | null;
	/** The accrual method of the time off policy */
	accrual_method?: string | null;
	/** The frequency at which the PTO type is accrued. */
	accrual_period?: string | null;
	/** The number of accrual units accrued. */
	accrual_balance?: string | null;
	/** The maximum number of accrual units allowed. A null value signifies no maximum. */
	maximum_accrual_balance?: string | null;
	/** Whether the accrual balance is paid to the employee upon termination. */
	paid_at_termination?: boolean | null;
};

/** The representation of a pay period. */
export type GustoPayPeriod = {
	/** The start date, inclusive, of the pay period. */
	start_date?: string | null;
	/** The end date, inclusive, of the pay period. */
	end_date?: string | null;
	/** A unique identifier of the pay schedule to which the pay period belongs. */
	pay_schedule_uuid?: string | null;
	/** Information about the payroll for the pay period. */
	payroll?: {
		/** The UUID of the payroll for this pay period. */
		payroll_uuid?: string | null;
		/** The date on which employees will be paid for the payroll if the payroll is submitted on time. */
		check_date?: string | null;
		/** Whether or not the payroll has been successfully processed. Note that processed payrolls cannot be updated. Additionally, a payroll is not guaranteed to be processed just because the payroll deadline has passed. Late payrolls are not uncommon. Conversely, users may choose to run payroll before… */
		processed?: boolean | null;
		/** The date by which payroll should be run for employees to be paid on time. Payroll data, such as time and attendance data, should be submitted on or before this date. */
		payroll_deadline?: string | null;
		/** Whether it is regular pay period or transition pay period. */
		payroll_type?: string | null;
	} | null;
};

/** Whether this pay schedule is associated with any employees. A pay schedule is inactive when it's unassigned. */
export type GustoPayScheduleActive = boolean;

/** The last date of the first pay period. This can be the same date as the anchor pay date (ISO 8601 YYYY-MM-DD). */
export type GustoPayScheduleAnchorEndOfPayPeriod = string;

/** The first date that employees on this pay schedule are paid with Gusto (ISO 8601 YYYY-MM-DD). */
export type GustoPayScheduleAnchorPayDate = string;

/** The representation of a pay schedule assignment. */
export type GustoPayScheduleAssignment = {
	/** The pay schedule assignment type. */
	type?: string | null;
	/** Pay schedule for hourly employees. */
	hourly_pay_schedule_uuid?: string | null;
	/** Pay schedule for salaried employees. */
	salaried_pay_schedule_uuid?: string | null;
	/** Default pay schedule for employees. */
	default_pay_schedule_uuid?: string | null;
	/** List of employees and their pay schedules. */
	employees?: Array<GustoPayScheduleAssignmentEmployee> | null;
	/** List of departments and their pay schedules. */
	departments?: Array<GustoPayScheduleAssignmentDepartment> | null;
};

export type GustoPayScheduleAssignmentDepartment = {
	/** The UUID of the department. */
	department_uuid?: string | null;
	/** The department's pay schedule UUID. */
	pay_schedule_uuid?: string | null;
};

export type GustoPayScheduleAssignmentEmployee = {
	/** The UUID of the employee. */
	employee_uuid?: string | null;
	/** The employee's pay schedule UUID. */
	pay_schedule_uuid?: string | null;
};

/** With automatic payroll enabled, payroll runs automatically one day before payroll deadlines. When false, payroll does not run automatically. Returned for API version 2025-11-15 and later; for earlier versions the response uses auto_pilot instead. */
export type GustoPayScheduleAutoPayroll = boolean;

/** A single blocker preventing Autopayroll enablement. */
export type GustoPayScheduleAutoPayrollEnablementBlocker = {
	/** The blocker type. Possible values: employees_not_on_direct_deposit, employees_not_salaried, missing_state_tax_requirements, missing_funding_method, one_day_ach_speed_not_supported, company_suspended, earned_fast_ach_not_met, hourly_employees_missing_default_hours. */
	key?: string | null;
	/** Blocker-specific metadata (e.g. employee_uuids, states). */
	metadata?: Record<string, GustoJsonValue> | null;
};

/** List of blockers preventing automatic payroll from being enabled. If automatic payroll is already enabled, this field is null. */
export type GustoPayScheduleAutoPayrollEnablementBlockers =
	| (Array<GustoPayScheduleAutoPayrollEnablementBlocker> | string)
	| null;

/** A custom name for a pay schedule; defaults to the pay frequency description when none was set by the partner. When the partner never set a custom name (or cleared it), this field contains the auto-generated description derived from frequency and pay days (e.g. "every 1st and 15th of the month",… */
export type GustoPayScheduleCustomName = string;

/** The last day (1-31) of the first pay period for a flexible Twice per month schedule; null for regular schedules and other frequencies. */
export type GustoPayScheduleFirstPayPeriodEndDay = (number | string) | null;

/** The first pay day of the month (1-31) for Monthly and Twice per month schedules; null for other frequencies. For flexible schedules, this is independent of first_pay_period_end_day. A pay day may fall in the following month. */
export type GustoPayScheduleFirstPayPeriodPayDay = number | null;

/** The frequency that employees on this pay schedule are paid with Gusto. READ-ONLY in responses. Possible values: - `Every week`: Employees are paid weekly. - `Every other week`: Employees are paid bi-weekly (every two weeks). - `Twice per month`: Employees are paid twice per month. The explicit… */
export type GustoPayScheduleFrequency = string;

/** Pay schedule returned from [GET /v1/companies/{company_id}/pay_schedules](ref:get-v1-companies-company_id-pay_schedules). */
export type GustoPayScheduleListItem = {
	uuid?: GustoPayScheduleUuid | null;
	version?: GustoPayScheduleVersion | null;
	frequency?: GustoPayScheduleFrequency | null;
	anchor_pay_date?: GustoPayScheduleAnchorPayDate | null;
	anchor_end_of_pay_period?: GustoPayScheduleAnchorEndOfPayPeriod | null;
	first_pay_period_pay_day?: GustoPayScheduleFirstPayPeriodPayDay | null;
	second_pay_period_pay_day?: GustoPayScheduleSecondPayPeriodPayDay | null;
	first_pay_period_end_day?: GustoPayScheduleFirstPayPeriodEndDay | null;
	second_pay_period_end_day?: GustoPayScheduleSecondPayPeriodEndDay | null;
	name?: GustoPayScheduleName | null;
	custom_name?: GustoPayScheduleCustomName | null;
	auto_payroll?: GustoPayScheduleAutoPayroll | null;
	active?: GustoPayScheduleActive | null;
	workweek_start_day?: GustoPayScheduleWorkweekStartDay | null;
};

/** This field will be hourly when the pay schedule is for hourly employees, salaried when the pay schedule is for salaried employees, the department name if pay schedule is by department, and null when the pay schedule is for all employees. */
export type GustoPayScheduleName = string | null;

/** The last day (1-31) of the second pay period for a flexible Twice per month schedule; null for regular schedules and other frequencies. A value of 31 means the last day of the month. */
export type GustoPayScheduleSecondPayPeriodEndDay = (number | string) | null;

/** The second pay day of the month (1-31) for Twice per month schedules; null for other frequencies. For flexible schedules, this is independent of second_pay_period_end_day. A value of 31 means the last day of the month; a pay day may fall in the following month. */
export type GustoPayScheduleSecondPayPeriodPayDay = (number | string) | null;

/** Pay schedule returned from pay schedule endpoints (GET by ID, POST create, PUT update). Same fields as Pay-Schedule with a required `version` for [optimistic concurrency](https://docs.gusto.com/embedded-payroll/docs/api-fundamentals#optimistic-version-control). For API version 2025-11-15 and… */
export type GustoPayScheduleShow = {
	uuid?: GustoPayScheduleUuid | null;
	version?: GustoPayScheduleVersion | null;
	frequency?: GustoPayScheduleFrequency | null;
	anchor_pay_date?: GustoPayScheduleAnchorPayDate | null;
	anchor_end_of_pay_period?: GustoPayScheduleAnchorEndOfPayPeriod | null;
	first_pay_period_pay_day?: GustoPayScheduleFirstPayPeriodPayDay | null;
	second_pay_period_pay_day?: GustoPayScheduleSecondPayPeriodPayDay | null;
	first_pay_period_end_day?: GustoPayScheduleFirstPayPeriodEndDay | null;
	second_pay_period_end_day?: GustoPayScheduleSecondPayPeriodEndDay | null;
	name?: GustoPayScheduleName | null;
	custom_name?: GustoPayScheduleCustomName | null;
	auto_payroll?: GustoPayScheduleAutoPayroll | null;
	active?: GustoPayScheduleActive | null;
	auto_payroll_enablement_blockers?: GustoPayScheduleAutoPayrollEnablementBlockers | null;
	workweek_start_day?: GustoPayScheduleWorkweekStartDay | null;
};

/** List of pay schedules for a company, as returned from [GET /v1/companies/{company_id}/pay_schedules](ref:get-v1-companies-company_id-pay_schedules). */
export type GustoPayScheduleShowResponse = Array<GustoPayScheduleListItem>;

/** The unique identifier of the pay schedule in Gusto. */
export type GustoPayScheduleUuid = string;

/** The current version of the pay schedule. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/api-fundamentals#optimistic-version-control) for information on how to use this field for optimistic concurrency. */
export type GustoPayScheduleVersion = string;

/** The day of the week that this pay schedule's workweeks start on, used for regular rate of pay overtime calculations. Null when no workweek start day has been configured (e.g. legacy pay schedules). */
export type GustoPayScheduleWorkweekStartDay = string | null;

export type GustoPayroll = {
	payroll_deadline?: GustoPayrollDeadlineType | null;
	check_date?: GustoPayrollCheckDateType | null;
	processed?: GustoPayrollProcessedType | null;
	processed_date?: GustoPayrollProcessedDateType | null;
	calculated_at?: GustoPayrollCalculatedAtType | null;
	uuid?: GustoPayrollPayrollUuidType | null;
	payroll_uuid?: GustoPayrollPayrollUuidType | null;
	company_uuid?: GustoPayrollCompanyUuidType | null;
	off_cycle?: GustoPayrollOffCycleType | null;
	off_cycle_reason?: GustoOffCycleReasonType | null;
	auto_payroll?: GustoAutoPilotType | null;
	external?: GustoPayrollExternalType | null;
	final_termination_payroll?: GustoPayrollFinalTerminationPayrollType | null;
	withholding_pay_period?: GustoPayrollWithholdingPayPeriodType | null;
	skip_regular_deductions?: GustoPayrollSkipRegularDeductionsType | null;
	fixed_withholding_rate?: GustoPayrollFixedWithholdingRateType | null;
	pay_period?: GustoPayrollPayPeriodType | null;
	payroll_status_meta?: GustoPayrollPayrollStatusMetaType | null;
	totals?: GustoPayrollTotalsType | null;
	company_taxes?: GustoPayrollCompanyTaxesType | null;
	payroll_taxes?: GustoPayrollTaxesType | null;
	payment_speed_changed?: GustoPayrollPaymentSpeedChangedType | null;
	created_at?: GustoCreatedAtType | null;
	submission_blockers?: GustoPayrollSubmissionBlockersType | null;
	credit_blockers?: GustoPayrollCreditBlockersType | null;
	processing_request?: GustoPayrollProcessingRequest | null;
	partner_owned_disbursement?: GustoPayrollPartnerOwnedDisbursementType | null;
};

export type GustoPayrollBlocker = {
	/** A unique identifier for the payroll blocker reason. For a complete list of blockers and their meanings, see the [Payroll Blockers guide](https://docs.gusto.com/embedded-payroll/docs/payroll-blockers). */
	key?: string | null;
	/** A human-readable message describing the payroll blocker and what action is needed to resolve it. */
	message?: string | null;
};

/** Response containing the calculated accruing time off hours */
export type GustoPayrollCalculateAccruingTimeOffHoursResponse = {
	/** Accruing time off hours earned for each time off policy */
	hours_earned?: Array<{
		/** The UUID of the time off policy */
		time_off_policy_uuid?: string | null;
		/** Hours accrued during this pay period. */
		hours?: string | null;
	}> | null;
};

/** A timestamp of the last valid payroll calculation. Null if there isn't a valid calculation. */
export type GustoPayrollCalculatedAtType = string | null;

/** The date on which employees will be paid for the payroll. */
export type GustoPayrollCheckDateType = string;

/** An array of taxes applicable to this payroll in addition to taxes included in `employee_compensations`. Only included for processed or calculated payrolls when `taxes` is present in the `include` parameter. */
export type GustoPayrollCompanyTaxesType = Array<{
	/** The tax name */
	name?: string | null;
	/** Whether this tax is an employer or employee tax */
	employer?: boolean | null;
	/** The amount of this tax for the payroll */
	amount?: string | null;
}>;

/** The UUID of the company for the payroll. */
export type GustoPayrollCompanyUuidType = string;

/** A blocker that prevents payment crediting. */
export type GustoPayrollCreditBlockerType = {
	/** The type of blocker that's blocking the payment from being credited. */
	blocker_type?: string | null;
	/** The name of the credit blocker. */
	blocker_name?: string | null;
	/** The available options to unblock a credit blocker. */
	unblock_options?: Array<
		| GustoPayrollCreditBlockerUnblockOptionSubmitWire
		| GustoPayrollCreditBlockerUnblockOptionSubmitBankScreenshot
		| GustoPayrollCreditBlockerUnblockOptionRespondToHighRiskFraudRfi
		| GustoPayrollCreditBlockerUnblockOptionWaitForReverseWire
	> | null;
	/** The unblock option that's been selected to resolve the credit blocker. */
	selected_option?: string | null;
	/** The status of the credit blocker */
	status?: string | null;
};

/** Unblock option to resolve a credit blocker by responding to high risk fraud RFI */
export type GustoPayrollCreditBlockerUnblockOptionRespondToHighRiskFraudRfi = {
	/** The type of unblock option for the credit blocker */
	unblock_type?: string | null;
	/** The payment check date associated with the unblock option */
	check_date?: string | null;
	metadata?: {
		/** UUID of the information request */
		information_request_uuid?: string | null;
	} | null;
};

/** Unblock option to resolve a credit blocker by submitting a bank screenshot */
export type GustoPayrollCreditBlockerUnblockOptionSubmitBankScreenshot = {
	/** The type of unblock option for the credit blocker */
	unblock_type?: string | null;
	/** The payment check date associated with the unblock option */
	check_date?: string | null;
	metadata?: {
		/** UUID of the information request */
		information_request_uuid?: string | null;
		/** Last 4 digits of the bank account number for the bank screenshot RFI */
		bank_account_last_four_digits?: string | null;
	} | null;
};

/** Unblock option to resolve a credit blocker by submitting a wire transfer */
export type GustoPayrollCreditBlockerUnblockOptionSubmitWire = {
	/** The type of unblock option for the credit blocker */
	unblock_type?: string | null;
	/** The payment check date associated with the unblock option */
	check_date?: string | null;
	metadata?: {
		/** The amount to be wired in (decimal string) */
		wire_in_amount?: string | null;
		/** Deadline for the wire transfer to be received */
		wire_in_deadline?: string | null;
		/** UUID of the wire in request */
		wire_in_request_uuid?: string | null;
	} | null;
};

/** Unblock option to resolve a credit blocker by waiting for reverse wire */
export type GustoPayrollCreditBlockerUnblockOptionWaitForReverseWire = {
	/** The type of unblock option for the credit blocker */
	unblock_type?: string | null;
	/** The payment check date associated with the unblock option */
	check_date?: string | null;
	metadata?: Record<string, GustoJsonValue> | null;
};

/** Only included for processed payrolls */
export type GustoPayrollCreditBlockersType =
	Array<GustoPayrollCreditBlockerType>;

/** A timestamp that is the deadline for the payroll to be run in order for employees to be paid on time. If payroll has not been run by the deadline, a prepare request will update both the check date and deadline to reflect the soonest employees can be paid and the deadline by which the payroll… */
export type GustoPayrollDeadlineType = string;

export type GustoPayrollEligibleFundingMethodType = {
	/** Unique identifier of the funding method. */
	uuid?: string | null;
	/** The type of funding method. - `ach`: ACH bank transfer. */
	type?: string | null;
	/** UUID of the bank account backing this funding method. Always present; null when the funding method is not backed by a bank account. */
	bank_account_uuid?: string | null;
	/** Whether this is the default funding method for the company. */
	is_default?: boolean | null;
	/** Whether this funding method is currently selected for this payroll. */
	is_selected?: boolean | null;
};

export type GustoPayrollEmployeeCompensationsBaseType = {
	/** The UUID of the employee. */
	employee_uuid?: string | null;
	/** This employee will be excluded (skipped) from payroll calculation and will not be paid for the payroll. Cancelling a payroll would reset all employees' excluded back to false. */
	excluded?: boolean | null;
	/** The first name of the employee. Requires `employees:read` scope. */
	first_name?: string | null;
	/** The preferred first name of the employee. Requires `employees:read` scope. */
	preferred_first_name?: string | null;
	/** The last name of the employee. Requires `employees:read` scope. */
	last_name?: string | null;
	/** The employee's gross pay (as a string-formatted decimal, e.g. "1234.56"), equal to regular wages + cash tips + payroll tips + any other additional earnings + `pay_adjustments`, excluding imputed income. */
	gross_pay?: string | null;
	/** The employee's net pay (as a string-formatted decimal, e.g. "1234.56"), equal to gross_pay - employee taxes - employee deductions or garnishments - cash tips. This value is only available for processed payrolls. */
	net_pay?: string | null;
	/** The employee's check amount (as a string-formatted decimal, e.g. "1234.56"), equal to net_pay + reimbursements. This value is only available for processed payrolls. */
	check_amount?: string | null;
	/** The employee's compensation payment method. Is *only* `Historical` when retrieving external payrolls initially run outside of Gusto, then put into Gusto. */
	payment_method?: string | null;
	/** Custom text that will be printed as a personal note to the employee on a paystub. */
	memo?: string | null;
	/** An array of fixed compensations for the employee. Fixed compensations include tips and bonuses. Reimbursements are sent via the dedicated `reimbursements` array. If this payroll has been processed, only fixed compensations with a value greater than 0.00 are returned. For an unprocessed payroll,… */
	fixed_compensations?: Array<{
		/** The name of the compensation. This also serves as the unique, immutable identifier for this compensation. */
		name?: string | null;
		/** The amount of the compensation for the pay period. */
		amount?: string | null;
		/** The UUID of the job for the compensation. */
		job_uuid?: string | null;
		/** Per-workweek amounts for this compensation, one entry per workweek overlapping the pay period. Empty when the compensation isn't split across workweeks, including when only a single breakdown spanning the whole pay period was submitted. */
		breakdowns?: Array<{
			/** The start date of the workweek. */
			start_date?: string | null;
			/** The end date of the workweek. */
			end_date?: string | null;
			/** The dollar amount for this workweek. */
			amount?: string | null;
		}> | null;
	}> | null;
	/** An array of hourly compensations for the employee. Hourly compensations include regular, overtime, and double overtime hours. If this payroll has been processed, only hourly compensations with a value greater than 0.00 are returned. For an unprocessed payroll, all active hourly compensations are… */
	hourly_compensations?: Array<{
		/** The name of the compensation. This also serves as the unique, immutable identifier for this compensation. */
		name?: string | null;
		/** The number of hours to be compensated for this pay period. */
		hours?: string | null;
		/** The amount of the compensation. This field is only available after the payroll is calculated and cannot be used for updating hourly compensations. */
		amount?: string | null;
		/** The UUID of the job for the compensation. */
		job_uuid?: string | null;
		/** The FLSA Status of the employee's primary job compensation */
		flsa_status?: string | null;
		/** Per-workweek hours for this compensation, one entry per workweek overlapping the pay period. Empty when the compensation isn't split across workweeks, including when only a single breakdown spanning the whole pay period was submitted. */
		breakdowns?: Array<{
			/** The start date of the workweek. */
			start_date?: string | null;
			/** The end date of the workweek. */
			end_date?: string | null;
			/** The number of hours worked during this workweek. */
			hours?: string | null;
		}> | null;
	}> | null;
	/** An array of all paid time off the employee is eligible for this pay period. */
	paid_time_off?: Array<{
		/** The name of the PTO. This also serves as the unique, immutable identifier for the PTO. */
		name?: string | null;
		/** The hours of this PTO taken during the pay period. */
		hours?: string | null;
		/** The dollar amount paid for this PTO entry during the pay period (as a string-formatted decimal, e.g. "1234.56"). Only available for processed payrolls. */
		amount?: string | null;
		/** The outstanding hours paid upon termination. This field is only applicable for termination payrolls. */
		final_payout_unused_hours_input?: string | null;
		/** Total hours of approved time off requests overlapping this pay period for this time-off policy. Only populated on unprocessed (draft) payrolls; absent on processed payrolls. Read-only. */
		approved_request_hours?: string | null;
	}> | null;
	/** An array of reimbursements for the employee. */
	reimbursements?: Array<{
		/** The dollar amount of the reimbursement for the pay period. */
		amount?: string | null;
		/** The description of the reimbursement. Null for unnamed reimbursements. */
		description?: string | null;
		/** The UUID of the reimbursement. Null for unnamed reimbursements. This field is only available for unprocessed payrolls. */
		uuid?: string | null;
		/** Whether the reimbursement is recurring. This field is only available for unprocessed payrolls. */
		recurring?: boolean | null;
	}> | null;
	/** The one-time custom withholding overrides applied to this payroll for this employee. `federal` is null when no federal one-time override is set; `state` is an empty array when no state one-time overrides are set. */
	custom_withholdings?: {
		/** Federal one-time custom withholding override applied to this payroll. */
		federal?:
			| (
					| {
							/** Override mode. Only `one_time` is currently exposed. */
							override_type?: string | null;
							/** The amount that was withheld for this payroll. */
							amount?: string | null;
							/** How to interpret the amount. */
							amount_type?: string | null;
					  }
					| string
			  )
			| null;
		/** State one-time custom withholding overrides applied to this payroll, one entry per state field. */
		state?: Array<{
			/** The UUID of the EmployeeStateField this withholding applies to. */
			employee_state_field_uuid?: string | null;
			/** Override mode. Only `one_time` is currently exposed. */
			override_type?: string | null;
			/** The amount that was withheld for this payroll. */
			amount?: string | null;
			/** How to interpret the amount. */
			amount_type?: string | null;
		}> | null;
	} | null;
};

export type GustoPayrollEmployeeCompensationsIncluded = {
	/** An array of employer and employee taxes for the pay period. Only included for processed or calculated payrolls when `taxes` is present in the `include` parameter. */
	taxes?: Array<{
		name?: string | null;
		employer?: boolean | null;
		amount?: string | null;
	}> | null;
	/** An array of employee benefits for the pay period. Benefits are only included for processed payroll when the include parameter is present. */
	benefits?: Array<{
		name?: string | null;
		employee_deduction?: string | null;
		company_contribution?: string | null;
		imputed?: boolean | null;
	}> | null;
	/** An array of employee deductions for the pay period. Only included when `deductions` is present in the `include` parameter. */
	deductions?: Array<{
		/** The name of the deduction. */
		name?: string | null;
		/** The amount of the deduction for the pay period. */
		amount?: string | null;
		/** The amount type of the deduction for the pay period. Only present for unprocessed payrolls. */
		amount_type?: string | null;
		/** The UUID of the deduction. Only present for unprocessed payrolls. */
		uuid?: string | null;
		/** Whether the deduction can be updated via the payroll update endpoint. Only present for unprocessed payrolls. */
		updatable_via_payroll?: boolean | null;
	}> | null;
	/** Overtime adjustments for workweeks that have earnings on more than one payroll. When earnings on one payroll change the regular rate of pay for a workweek whose overtime is paid on another payroll, the resulting difference in overtime pay is reported here. For example, a bonus on this payroll… */
	pay_adjustments?: Array<{
		/** The compensation type the adjustment applies to (e.g. `Overtime`, `Double Overtime`). */
		name?: string | null;
		/** The dollar amount of the adjustment. */
		amount?: string | null;
	}> | null;
};

export type GustoPayrollEmployeeCompensationsType =
	GustoPayrollEmployeeCompensationsBaseType &
		GustoVersionable & {
			/** The current version of this employee compensation. This field is only available for prepared payrolls. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
			version?: GustoJsonValue | null;
			/** An array of deductions for the employee. This field is included by default for regular payrolls in version `v2025-06-15` and later. */
			deductions?: Array<{
				/** The name of the deduction. */
				name?: string | null;
				/** The amount of the deduction for the pay period. */
				amount?: number | null;
				/** The amount type of the deduction for the pay period. Only present for unprocessed payrolls. */
				amount_type?: string | null;
				/** The UUID of the deduction. Only present for unprocessed payrolls. */
				uuid?: string | null;
				/** Whether the deduction can be updated via the payroll update endpoint. Only present for unprocessed payrolls. */
				updatable_via_payroll?: boolean | null;
			}> | null;
		};

/** Indicates whether the payroll is an external payroll */
export type GustoPayrollExternalType = boolean;

/** Indicates whether the payroll is the final payroll for a terminated employee. Only included for off-cycle payrolls. */
export type GustoPayrollFinalTerminationPayrollType = boolean;

export type GustoPayrollFixedCompensationTypesType = Array<{
	/** The name of an available type of fixed compensation. */
	name?: string | null;
}>;

/** Enable taxes to be withheld at the IRS's required rate of 22% for federal income taxes. State income taxes will be taxed at the state's supplemental tax rate. Otherwise, we'll sum the entirety of the employee's wages and withhold taxes on the entire amount at the rate for regular wages. Only… */
export type GustoPayrollFixedWithholdingRateType = boolean | null;

/** A list of payrolls for a company. */
export type GustoPayrollList = Array<GustoPayroll>;

/** Indicates whether the payroll is an off-cycle payroll */
export type GustoPayrollOffCycleType = boolean;

/** Will money movement for the payroll be performed by the partner rather than by Gusto? */
export type GustoPayrollPartnerOwnedDisbursementType =
	| (boolean | string)
	| null;

export type GustoPayrollPayPeriodType = {
	/** The start date, inclusive, of the pay period. */
	start_date?: string | null;
	/** The start date, inclusive, of the pay period. */
	end_date?: string | null;
	/** The UUID of the pay schedule for the payroll. */
	pay_schedule_uuid?: string | null;
};

/** Only applicable when a payroll is moved to four day processing instead of fast ach. */
export type GustoPayrollPaymentSpeedChangedType = {
	/** Original check date when fast ach applies. */
	original_check_date?: string | null;
	/** Current check date. */
	current_check_date?: string | null;
	/** Original debit date when fast ach applies. */
	original_debit_date?: string | null;
	/** Current debit date. */
	current_debit_date?: string | null;
	/** The reason why the payroll is moved to four day. */
	reason?: string | null;
};

/** Information about the payroll's status and expected dates */
export type GustoPayrollPayrollStatusMetaType = {
	/** true if the payroll may be cancelled. */
	cancellable?: boolean | null;
	/** The date an employee will be paid if the payroll is submitted now. */
	expected_check_date?: string | null;
	/** The normal check date for the associated pay period. Returns `null` for off-cycle payrolls (not meaningful for off-cycle). */
	initial_check_date?: string | null;
	/** The time the employer's account will be debited if the payroll is submitted now. */
	expected_debit_time?: string | null;
	/** expected_check_date > initial_check_date. Returns `null` for off-cycle payrolls (not meaningful for off-cycle). */
	payroll_late?: boolean | null;
	/** Payroll must be submitted at or before this time to avoid late payroll. */
	initial_debit_cutoff_time?: string | null;
};

/** The UUID of the payroll. */
export type GustoPayrollPayrollUuidType = string;

/** The response from preparing a payroll for update. Contains refreshed employee compensations, updated payroll dates, and version information needed for subsequent payroll updates. */
export type GustoPayrollPrepared = {
	payroll_deadline?: GustoPayrollDeadlineType | null;
	check_date?: GustoPayrollCheckDateType | null;
	processed?: GustoPayrollProcessedType | null;
	processed_date?: GustoPayrollProcessedDateType | null;
	calculated_at?: GustoPayrollCalculatedAtType | null;
	uuid?: GustoPayrollPayrollUuidType | null;
	payroll_uuid?: GustoPayrollPayrollUuidType | null;
	company_uuid?: GustoPayrollCompanyUuidType | null;
	off_cycle?: GustoPayrollOffCycleType | null;
	off_cycle_reason?: GustoOffCycleReasonType | null;
	auto_payroll?: GustoAutoPilotType | null;
	external?: GustoPayrollExternalType | null;
	final_termination_payroll?: GustoPayrollFinalTerminationPayrollType | null;
	withholding_pay_period?: GustoPayrollWithholdingPayPeriodType | null;
	skip_regular_deductions?: GustoPayrollSkipRegularDeductionsType | null;
	fixed_withholding_rate?: GustoPayrollFixedWithholdingRateType | null;
	pay_period?: GustoPayrollPayPeriodType | null;
	/** The workweeks overlapping this payroll's pay period, one entry per workweek. Null when workweek boundaries can't be determined for this payroll (e.g. some off-cycle payrolls without a defined payment period). */
	workweeks?: Array<{
		/** The start date of the workweek. */
		start_date?: string | null;
		/** The end date of the workweek. */
		end_date?: string | null;
	}> | null;
	payroll_status_meta?: GustoPayrollPayrollStatusMetaType | null;
	employee_compensations?: Array<GustoPayrollEmployeeCompensationsType> | null;
	payment_speed_changed?: GustoPayrollPaymentSpeedChangedType | null;
	created_at?: GustoCreatedAtType | null;
	fixed_compensation_types?: GustoPayrollFixedCompensationTypesType | null;
	processing_request?: GustoPayrollProcessingRequest | null;
	partner_owned_disbursement?: GustoPayrollPartnerOwnedDisbursementType | null;
	selected_funding_method_uuid?: GustoPayrollSelectedFundingMethodUuidType | null;
	/** The list of funding methods eligible to fund this payroll. */
	eligible_funding_methods?: Array<GustoPayrollEligibleFundingMethodType> | null;
};

/** The date at which the payroll was processed. Null if the payroll isn't processed yet. */
export type GustoPayrollProcessedDateType = string | null;

/** Whether or not the payroll has been successfully processed. Note that processed payrolls cannot be updated. Additionally, a payroll is not guaranteed to be processed just because the payroll deadline has passed. Late payrolls are not uncommon. Conversely, users may choose to run payroll before… */
export type GustoPayrollProcessedType = boolean;

export type GustoPayrollProcessingRequest =
	| (
			| {
					/** The status of the payroll processing request */
					status?: string | null;
					/** Errors that occurred during async payroll processing */
					errors?: Array<GustoEntityErrorObject> | null;
			  }
			| string
	  )
	| null;

/** UUID of the funding method that will fund this payroll. Corresponds to the `funding_method_uuid` returned by `GET /v1/companies/{company_id}/bank_accounts`. Omitted entirely when the payroll has no selection to report. Never returned as `null`. */
export type GustoPayrollSelectedFundingMethodUuidType = string;

export type GustoPayrollShow = {
	payroll_deadline?: GustoPayrollDeadlineType | null;
	check_date?: GustoPayrollCheckDateType | null;
	processed?: GustoPayrollProcessedType | null;
	processed_date?: GustoPayrollProcessedDateType | null;
	calculated_at?: GustoPayrollCalculatedAtType | null;
	uuid?: GustoPayrollPayrollUuidType | null;
	payroll_uuid?: GustoPayrollPayrollUuidType | null;
	company_uuid?: GustoPayrollCompanyUuidType | null;
	off_cycle?: GustoPayrollOffCycleType | null;
	off_cycle_reason?: GustoOffCycleReasonType | null;
	auto_payroll?: GustoAutoPilotType | null;
	external?: GustoPayrollExternalType | null;
	final_termination_payroll?: GustoPayrollFinalTerminationPayrollType | null;
	withholding_pay_period?: GustoPayrollWithholdingPayPeriodType | null;
	skip_regular_deductions?: GustoPayrollSkipRegularDeductionsType | null;
	fixed_withholding_rate?: GustoPayrollFixedWithholdingRateType | null;
	pay_period?: GustoPayrollPayPeriodType | null;
	payroll_status_meta?: GustoPayrollPayrollStatusMetaType | null;
	totals?: GustoPayrollTotalsType | null;
	company_taxes?: GustoPayrollCompanyTaxesType | null;
	payroll_taxes?: GustoPayrollTaxesType | null;
	payment_speed_changed?: GustoPayrollPaymentSpeedChangedType | null;
	created_at?: GustoCreatedAtType | null;
	submission_blockers?: GustoPayrollSubmissionBlockersType | null;
	credit_blockers?: GustoPayrollCreditBlockersType | null;
	processing_request?: GustoPayrollProcessingRequest | null;
	partner_owned_disbursement?: GustoPayrollPartnerOwnedDisbursementType | null;
	selected_funding_method_uuid?: GustoPayrollSelectedFundingMethodUuidType | null;
	employee_compensations?: Array<
		GustoPayrollEmployeeCompensationsType &
			GustoPayrollEmployeeCompensationsIncluded
	> | null;
};

/** Block regular deductions and contributions for this payroll. Only included for off-cycle payrolls. */
export type GustoPayrollSkipRegularDeductionsType = boolean | null;

/** A blocker that prevents payment submission. */
export type GustoPayrollSubmissionBlockerType = {
	/** The type of blocker that's blocking the payment submission. */
	blocker_type?: string | null;
	/** The name of the submission blocker. */
	blocker_name?: string | null;
	/** The available options to unblock a submission blocker. */
	unblock_options?: Array<{
		/** The type of unblock option for the submission blocker. */
		unblock_type?: string | null;
		/** The payment check date associated with the unblock option. */
		check_date?: string | null;
		/** Additional data associated with the unblock option. */
		metadata?: Record<string, GustoJsonValue> | null;
	}> | null;
	/** The unblock option that's been selected to resolve the submission blocker. */
	selected_option?: string | null;
	/** The status of the submission blocker. */
	status?: string | null;
};

/** Only included for processed or calculated payrolls */
export type GustoPayrollSubmissionBlockersType =
	Array<GustoPayrollSubmissionBlockerType>;

/** Record representing the sync of time sheet data to payroll. */
export type GustoPayrollSync = {
	/** Unique identifier of the payroll sync. */
	uuid?: string | null;
	/** Unique identifier of the company to which the payroll sync belongs. */
	company_uuid?: string | null;
	/** The current status of the payroll sync. READ-ONLY. ## State Transitions ``` pending ──────► in_progress ──────► success ├─────► failure └─────► partial_success ``` ### Valid Transitions - `pending` → `in_progress`: Automatic when processing begins - `in_progress` → `success`: All time sheet data… */
	status?: string | null;
	/** The kind of payroll sync. - `regular`: A regular payroll sync */
	kind?: string | null;
	/** Unique identifier of the pay schedule associated with this sync. */
	pay_schedule_uuid?: string | null;
	/** The start date of the pay period per ISO 8601 format. */
	pay_period_start_date?: string | null;
	/** The end date of the pay period per ISO 8601 format. */
	pay_period_end_date?: string | null;
	/** Datetime for when the payroll sync was submitted. */
	submitted_at?: string | null;
	/** Datetime for when the payroll sync completed. Null if the sync is still in progress. */
	completed_at?: string | null;
	/** Errors encountered during the sync, if any. Each error follows the standard entity error format. */
	errors?: Array<GustoEntityErrorObject> | null;
	/** Warnings encountered during the sync, if any. */
	warnings?: Array<string> | null;
};

/** An array of tax totals applicable to this payroll. Only included for processed or calculated payrolls when `payroll_taxes` is present in the `include` parameter. */
export type GustoPayrollTaxesType = Array<{
	/** The tax name */
	name?: string | null;
	/** Whether this tax is an employer or employee tax */
	employer?: boolean | null;
	/** The total tax for the payroll */
	amount?: string | null;
}>;

/** The subtotals for the payroll. */
export type GustoPayrollTotalsType = {
	/** The total company debit for the payroll. */
	company_debit?: string | null;
	/** The total company net pay for the payroll. */
	net_pay_debit?: string | null;
	/** The total tax debit for the payroll. */
	tax_debit?: string | null;
	/** The total reimbursement debit for the payroll. */
	reimbursement_debit?: string | null;
	/** The total child support debit for the payroll. */
	child_support_debit?: string | null;
	/** The total reimbursements for the payroll. */
	reimbursements?: string | null;
	/** The net pay amount for the payroll. */
	net_pay?: string | null;
	/** The gross pay amount for the payroll. */
	gross_pay?: string | null;
	/** The total employee bonuses amount for the payroll. */
	employee_bonuses?: string | null;
	/** The total employee commissions amount for the payroll. */
	employee_commissions?: string | null;
	/** The total employee cash tips amount for the payroll. */
	employee_cash_tips?: string | null;
	/** The total employee paycheck tips amount for the payroll. */
	employee_paycheck_tips?: string | null;
	/** The total additional earnings amount for the payroll. */
	additional_earnings?: string | null;
	/** The total owner's draw for the payroll. */
	owners_draw?: string | null;
	/** The total check amount for the payroll. */
	check_amount?: string | null;
	/** The total amount of employer paid taxes for the payroll. */
	employer_taxes?: string | null;
	/** The total amount of employee paid taxes for the payroll. */
	employee_taxes?: string | null;
	/** The total amount of company contributed benefits for the payroll. */
	benefits?: string | null;
	/** The total amount of employee deducted benefits for the payroll. */
	employee_benefits_deductions?: string | null;
	/** The total amount of imputed pay for the payroll. */
	imputed_pay?: string | null;
	/** The total amount of payroll taxes deferred for the payroll, such as allowed by the CARES act. */
	deferred_payroll_taxes?: string | null;
	/** The total amount of deductions for the payroll. */
	other_deductions?: string | null;
};

/** The payment schedule tax rate the payroll is based on. Only included for off-cycle payrolls. */
export type GustoPayrollWithholdingPayPeriodType = string | null;

export type GustoRecurringReimbursement = {
	/** The unique identifier of this recurring reimbursement. */
	uuid?: string | null;
	/** The UUID of the employee. */
	employee_uuid?: string | null;
	/** The description of the reimbursement. */
	description?: string | null;
	/** The dollar amount of the reimbursement. */
	amount?: string | null;
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
	version?: string | null;
	/** The timestamp when this reimbursement was created. */
	created_at?: string | null;
	/** The timestamp when this reimbursement was last updated. */
	updated_at?: string | null;
};

export type GustoRecurringReimbursementList =
	Array<GustoRecurringReimbursement>;

export type GustoRehire = {
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/versioning#object-layer) for information on how to use this field. */
	version?: string | null;
	/** The day when the employee returns to work. */
	effective_date?: string | null;
	/** The boolean flag indicating whether Gusto will file a new hire report for the employee. */
	file_new_hire_report?: boolean | null;
	/** The uuid of the employee's work location. */
	work_location_uuid?: string | null;
	/** The employee's employment status. Supplying an invalid option will set the employment_status to *not_set*. */
	employment_status?: string | null;
	/** Whether the employee is a two percent shareholder of the company. This field only applies to companies with an S-Corp entity type. */
	two_percent_shareholder?: boolean | null;
	/** The UUID of the employee. */
	employee_uuid?: string | null;
	/** Whether the employee's rehire has gone into effect. */
	active?: boolean | null;
};

export type GustoReport = {
	/** A unique identifier of the report request */
	request_uuid?: string | null;
	/** Current status of the report, possible values are 'succeeded', 'pending', or 'failed' */
	status?: string | null;
	/** The array of urls to access the report */
	report_urls?: Array<string> | null;
};

/** A salary estimate calculation for an S-Corp owner based on occupation, experience level, location, and business revenue. */
export type GustoSalaryEstimate = {
	/** The UUID of the salary estimate. */
	uuid?: string | null;
	/** The UUID of the employee this salary estimate is for. */
	employee_uuid?: string | null;
	/** The UUID of the employee job this salary estimate is associated with (once accepted). */
	employee_job_uuid?: string | null;
	/** The annual net revenue of the business used for salary calculations. */
	annual_net_revenue?: string | null;
	/** The ZIP code used for location-based salary calculations. */
	zip_code?: string | null;
	/** The calculated reasonable salary estimate in cents. Null if not yet calculated. */
	result?: number | null;
	/** The timestamp when this salary estimate was accepted and finalized. */
	accepted_at?: string | null;
	/** The timestamp when this salary estimate was created. */
	created_at?: string | null;
	/** The timestamp when this salary estimate was last updated. */
	updated_at?: string | null;
	/** Array of occupations with their experience levels and time allocations. */
	occupations?: Array<{
		/** Bureau of Labor Statistics (BLS) occupation code. */
		code?: string | null;
		/** Occupation name. */
		name?: string | null;
		/** Occupation description. */
		description?: string | null;
		/** Experience level for this occupation. */
		experience_level?: string | null;
		/** Percentage of time spent in this occupation (as decimal string, 0-1). */
		time_percentage?: string | null;
		/** Whether this is the primary occupation. */
		primary?: boolean | null;
	}> | null;
};

export type GustoShowContractors = Array<GustoContractorShow>;

export type GustoShowEmployees = Array<
	GustoEmployeeShow & {
		/** Member portal invitation status information. Only included when the include param has the portal_invitations value set. */
		member_portal_invitation_status?: {
			/** The current status of the member portal invitation. */
			status?: string | null;
			/** Whether the invitation token has expired. */
			token_expired?: boolean | null;
			/** The date and time when the welcome email was sent. */
			welcome_email_sent_at?: string | null;
			/** The date and time when the password reset was last resent. */
			last_password_resent_at?: string | null;
		} | null;
		/** Whether an external partner portal invitation webhook has been sent for this employee. Only included when the include param has the portal_invitations value set. */
		partner_portal_invitation_sent?: boolean | null;
	}
>;

export type GustoSupportedBenefit = {
	/** The benefit type in Gusto. */
	benefit_type?: number | null;
	/** The name of the benefit. */
	name?: string | null;
	/** The description of the benefit. */
	description?: string | null;
	/** Whether the benefit is deducted before tax calculations, thus reducing one’s taxable income */
	pretax?: boolean | null;
	/** Whether the benefit is deducted after tax calculations. */
	posttax?: boolean | null;
	/** Whether the benefit is considered imputed income. */
	imputed?: boolean | null;
	/** Whether the benefit is healthcare related. */
	healthcare?: boolean | null;
	/** Whether the benefit is associated with retirement planning. */
	retirement?: boolean | null;
	/** Whether the benefit has a government mandated yearly limit. If the benefit has a government mandated yearly limit, employees cannot be added to more than one benefit of this type. */
	yearly_limit?: boolean | null;
	/** Category where the benefit belongs to. */
	category?: string | null;
	/** Whether this benefit can be written (created, updated, or destroyed). Returns true if the benefit type is permitted for the application, false otherwise. */
	writable_by_application?: boolean | null;
};

export type GustoSupportedBenefitList = Array<GustoSupportedBenefit>;

/** The representation of a termination in Gusto. */
export type GustoTermination = {
	/** The UUID of the termination object. */
	uuid?: string | null;
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
	version?: string | null;
	/** The UUID of the employee to which this termination is attached. */
	employee_uuid?: string | null;
	/** Whether the employee's termination has gone into effect. */
	active?: boolean | null;
	/** Whether the employee's termination is cancelable. Cancelable is true if `run_termination_payroll` is false and `effective_date` is in the future. */
	cancelable?: boolean | null;
	/** The employee's last day of work. */
	effective_date?: string | null;
	/** If true, the employee should receive their final wages via an off-cycle payroll. If false, they should receive their final wages on their current pay schedule. */
	run_termination_payroll?: boolean | null;
};

/** Representation of a Time Off Activity */
export type GustoTimeOffActivity = {
	/** unique identifier of a time off policy */
	policy_uuid?: string | null;
	/** Type of the time off activity */
	time_off_type?: string | null;
	/** The name of the time off policy for this activity */
	policy_name?: string | null;
	/** The type of the time off event/activity */
	event_type?: string | null;
	/** A description for the time off event/activity */
	event_description?: string | null;
	/** The datetime of the time off activity */
	effective_time?: string | null;
	/** The time off balance at the time of the activity */
	balance?: string | null;
	/** The amount the time off balance changed as a result of the activity */
	balance_change?: string | null;
};

/** A list of time off activities for an employee */
export type GustoTimeOffActivityList = Array<GustoTimeOffActivity>;

/** Representation of a Time Off Policy */
export type GustoTimeOffPolicy = {
	/** Unique identifier of a time off policy */
	uuid?: string | null;
	/** Unique identifier for the company owning the time off policy */
	company_uuid?: string | null;
	/** Name of the time off policy */
	name?: string | null;
	/** Type of the time off policy. Only "vacation" and "sick" can be created through the API, but other types may be present if the company was previously a Gusto.com customer. */
	policy_type?: string | null;
	/** Policy time off accrual method */
	accrual_method?: string | null;
	/** The rate at which the time off hours will accrue for an employee on the policy. Represented as a float, e.g. "40.0". */
	accrual_rate?: string | null;
	/** The number of hours an employee has to work or be paid for to accrue the number of hours set in the accrual rate. Only used for hourly policies (per_hour_paid, per_hour_paid_no_overtime, per_hour_work, per_hour_worked_no_overtime). Represented as a float, e.g. "40.0". */
	accrual_rate_unit?: string | null;
	/** Boolean representing if an employee's accrued time off hours will be paid out on termination */
	paid_out_on_termination?: boolean | null;
	/** Number of days before an employee on the policy will begin accruing time off hours */
	accrual_waiting_period_days?: number | null;
	/** The max number of hours an employee can carryover from one year to the next */
	carryover_limit_hours?: string | null;
	/** The max number of hours an employee can accrue in a year */
	max_accrual_hours_per_year?: string | null;
	/** The max number of hours an employee can accrue */
	max_hours?: string | null;
	/** The date the policy resets. Format MM-DD */
	policy_reset_date?: string | null;
	/** boolean representing if a policy has completed configuration */
	complete?: boolean | null;
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/versioning#object-layer) for information on how to use this field. The version will be null if the policy is no longer active. */
	version?: string | null;
	/** boolean representing if a policy is active or not */
	is_active?: boolean | null;
	/** List of employee UUIDs under a time off policy */
	employees?: Array<{
		uuid?: string | null;
		/** The time off balance for the employee */
		balance?: string | null;
	}> | null;
};

/** The representation of a time off request. */
export type GustoTimeOffRequest = {
	/** The UUID of the time off request. */
	uuid?: string | null;
	/** The status of the time off request. */
	status?: string | null;
	/** A note about the time off request, from the employee to the employer. */
	employee_note?: string | null;
	/** A note about the time off request, from the employer to the employee. */
	employer_note?: string | null;
	/** The type of time off request. */
	request_type?: string | null;
	/** The type of the time off policy (e.g. vacation, sick). */
	policy_type?: string | null;
	/** The UUID of the time off policy associated with this request. */
	policy_uuid?: string | null;
	/** An object that represents the days in the time off request. The keys of the object are the dates, formatted as a YYYY-MM-DD string. The values of the object are the number of hours requested off for each day, formatted as a string representation of a numeric decimal to the thousands place. */
	days?: Record<string, GustoJsonValue> | null;
	employee?: {
		/** The UUID of the employee the time off request is for. */
		uuid?: string | null;
		/** The full name of the employee the time off request is for. */
		full_name?: string | null;
	} | null;
	initiator?: {
		/** The UUID of the employee who initiated the time off request. */
		uuid?: string | null;
		/** The full name of the employee who initiated the time off request. */
		full_name?: string | null;
	} | null;
	/** This value will be null if the request has not been approved. */
	approver?:
		| (
				| {
						/** The UUID of the employee who approved the time off request. */
						uuid?: string | null;
						/** The full name of the employee who approved the time off request. */
						full_name?: string | null;
				  }
				| string
		  )
		| null;
};

export type GustoTimeOffRequestList = Array<GustoTimeOffRequest>;

/** Record representing an employee/contractor's time sheet */
export type GustoTimeSheet = {
	/** Unique identifier of the time sheet. */
	uuid?: string | null;
	/** Status of the time sheet. */
	status?: string | null;
	/** Unique identifier of the company to which the time sheet belongs. */
	company_uuid?: string | null;
	/** Time zone of where the time was tracked. */
	time_zone?: string | null;
	/** Type of entity associated with the time sheet. */
	entity_type?: string | null;
	/** Unique identifier of the entity associated with the time sheet. */
	entity_uuid?: string | null;
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/app-integrations/docs/idempotency) for information on how to use this field. */
	version?: string | null;
	/** Unique identifier of the job for which time was reported. */
	job_uuid?: string | null;
	/** The start time of the shift. */
	shift_started_at?: string | null;
	/** The end time of the shift. If the shift is still ongoing this field will be null. */
	shift_ended_at?: string | null;
	/** Datetime for when time sheet was created. */
	created_at?: string | null;
	/** Datetime for when time sheet was updated. */
	updated_at?: string | null;
	/** Datetime for when time sheet was synced to payroll. Null if the time sheet has not yet been synced to payroll. */
	synced_to_payroll_at?: string | null;
	/** Metadata associated with the time sheet. Key-value pairs of arbitrary data. Both keys and values must be strings. */
	metadata?: Record<string, string> | null;
	/** Entries associated with the time sheet. */
	entries?: Array<{
		/** Unique identifier of the entry. */
		uuid?: string | null;
		/** Hours worked for this pay classification. Represented as a string, e.g. "1.500". */
		hours_worked?: string | null;
		/** Pay classification for the entry. */
		pay_classification?: string | null;
	}> | null;
};

/** A batch of time sheets that is created or updated asynchronously. */
export type GustoTimeSheetsBatch = {
	/** Unique identifier of the batch. */
	uuid?: string | null;
	/** Unique identifier of the company to which the batch belongs. */
	company_uuid?: string | null;
	/** Status of the batch. READ-ONLY. ## State Transitions ``` pending ──► processing ──┬──► success ├──► partial_success └──► failed ``` - `pending`: The batch is accepted and waits to be processed. - `processing`: The time sheets in the batch are being processed. - `success`: All time sheets were… */
	status?: string | null;
	/** Type of the batch. */
	batch_type?: string | null;
	/** The action applied to every time sheet in the batch. */
	batch_action?: string | null;
	/** The idempotency key that you sent when you created the batch. */
	idempotency_key?: string | null;
	/** Number of time sheets submitted in the batch. */
	submitted_items?: number | null;
	/** Datetime for when the batch was submitted. */
	submitted_at?: string | null;
	/** Datetime for when the batch was completed. Null until the batch is completed. */
	completed_at?: string | null;
	/** The result of each time sheet in the batch. Empty until the batch is completed. The results do not include the time sheet body. Use [GET /v1/time_tracking/time_sheets/{time_sheet_uuid}](ref:get-time_tracking-time_sheets-time_sheet_uuid) to fetch a time sheet. */
	results?: Array<GustoTimeSheetsBatchItemResult> | null;
};

/** The result of one time sheet in a batch. */
export type GustoTimeSheetsBatchItemResult = {
	/** The `external_id` that you sent for this item. */
	external_id?: string | null;
	/** Status of the item. - `pending`: The item is not processed yet. - `success`: The time sheet was created or updated. - `failed`: The time sheet was not created or updated. See `errors`. */
	status?: string | null;
	/** Unique identifier of the time sheet. Present only when `status` is `success`. */
	uuid?: string | null;
	/** The current version of the time sheet. Present only when `status` is `success`. See the [versioning guide](https://docs.gusto.com/app-integrations/docs/idempotency) for information on how to use this field. */
	version?: string | null;
	/** The reasons why the item failed. Present only when `status` is `failed`. */
	errors?: Array<GustoEntityErrorObject> | null;
};

export type GustoTokenInfo = {
	/** Space-separated list of OAuth scopes granted to this access token. */
	scope?: string | null;
	/** The resource associated with this access token. Null when the token has no associated resource. */
	resource?: {
		/** The type of resource associated with the access token, e.g. `Company` for a company-level token or `Oauth::Application` for a system-level token. */
		type?: string | null;
		/** The UUID of the associated resource */
		uuid?: string | null;
	} | null;
	/** The resource owner (user) who authorized this access token. Null for system-level tokens or when the owner cannot be determined. */
	resource_owner?:
		| (
				| {
						/** The type of resource owner: - `CompanyAdmin`: A company administrator - `Employee`: An employee - `Contractor`: A contractor */
						type?: string | null;
						/** The UUID of the resource owner */
						uuid?: string | null;
				  }
				| string
		  )
		| null;
};

/** The representation of an unprocessed termination pay period. */
export type GustoUnprocessedTerminationPayPeriod = {
	/** The start date of the pay period. */
	start_date?: string | null;
	/** The end date of the pay period. */
	end_date?: string | null;
	/** The check date of the pay period. */
	check_date?: string | null;
	/** The debit date of the pay period. */
	debit_date?: string | null;
	/** The full name of the employee. */
	employee_name?: string | null;
	/** A unique identifier of the employee. */
	employee_uuid?: string | null;
	/** A unique identifier of the pay schedule to which the pay period belongs. */
	pay_schedule_uuid?: string | null;
};

export type GustoVersionable = {
	/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
	version?: string | null;
};

export type GustoWarningObject = {
	/** Specifies where the warning occurs. Typically identifies the attribute or parameter related to the warning. */
	error_key?: string | null;
	/** Specifies the type of warning. Can be used to build custom warning handling. */
	category?: string | null;
	/** Provides details about the warning. The message can be surfaced directly to the end user. */
	message?: string | null;
};

/** Ytd Benefit Amounts From Different Company */
export type GustoYtdBenefitAmountsFromDifferentCompany = {
	/** The unique identifier for this benefit amount record. */
	uuid?: string | null;
	/** The benefit type supported by Gusto. See [Benefit Types](https://docs.gusto.com/embedded-payroll/reference/get-v1-benefits) for more information. */
	benefit_type?: number | null;
	/** The year-to-date employee deduction made outside the current company. */
	ytd_employee_deduction_amount?: string | null;
	/** The year-to-date company contribution made outside the current company. */
	ytd_company_contribution_amount?: string | null;
};

export type GustoOperationInputs = {
	'admins.list': {
		/** The UUID of the company */
		company_id: string;
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
	};
	'benefits.get': {
		/** The benefit type in Gusto. */
		benefit_id: string;
	};
	'benefits.getRequirements': {
		/** The benefit type in Gusto. */
		benefit_id: string;
	};
	'benefits.list': Record<string, never>;
	'companies.get': {
		/** The UUID of the company */
		company_id: string;
	};
	'companies.listCustomFields': {
		/** The UUID of the company */
		company_id: string;
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
	};
	'companies.update': {
		/** The UUID of the company */
		company_id: string;
		/** Whether the company only supports contractors. Must be updated in order for the company to start supporting W-2 employees. Can only be updated from true to false. Note that updating this value will require additional onboarding steps to be completed in order for the company to support W-2 employees. */
		contractor_only: boolean;
	};
	'companyBenefits.create': {
		/** The UUID of the company */
		company_id: string;
		/** The ID of the benefit to which the company benefit belongs. */
		benefit_type?: number;
		/** Whether this benefit is active for employee participation. */
		active?: boolean;
		/** The description of the company benefit.For example, a company may offer multiple benefits with an ID of 1 (for Medical Insurance). The description would show something more specific like "Kaiser Permanente" or "Blue Cross/ Blue Shield". */
		description: string;
		/** Whether the employer is subject to pay employer taxes when an employee is on leave. Only applicable to third party sick pay benefits. */
		responsible_for_employer_taxes?: boolean;
		/** Whether the employer is subject to file W-2 forms for an employee on leave. Only applicable to third party sick pay benefits. */
		responsible_for_employee_w2?: boolean;
		/** The type of catch-up contribution for this benefit, as required by Section 603 of the SECURE 2.0 Act. Only applicable to pre-tax 401(k) and 403(b) benefits. */
		catch_up_type?: 'elective' | 'deemed' | null;
	};
	'companyBenefits.delete': {
		/** The UUID of the company benefit */
		company_benefit_id: string;
	};
	'companyBenefits.get': {
		/** The UUID of the company benefit */
		company_benefit_id: string;
		/** Whether to return employee benefits associated with the benefit */
		with_employee_benefits?: boolean;
		/** Available options: - all_benefits: If with_employee_benefits=true, include all effective dated benefits for each employee instead of only the current benefits. */
		include?: 'all_benefits';
	};
	'companyBenefits.getContributionExclusions': {
		/** The UUID of the company benefit */
		company_benefit_id: string;
	};
	'companyBenefits.getSummary': {
		/** The UUID of the company benefit */
		company_benefit_id: string;
		/** The start date for which to retrieve company benefit summary */
		start_date?: string;
		/** The end date for which to retrieve company benefit summary. If left empty, defaults to today's date. */
		end_date?: string;
		/** Display employee payroll item summary */
		detailed?: boolean;
	};
	'companyBenefits.list': {
		/** The UUID of the company */
		company_id: string;
		/** Whether the benefit is currently active */
		active?: boolean;
		/** Whether to return employee enrollment count */
		enrollment_count?: boolean;
		/** Filter by benefit type. Comma-separated list of benefit type IDs, i.e. `?benefit_type=5,105` */
		benefit_type?: string;
	};
	'companyBenefits.listEmployeeBenefits': {
		/** The UUID of the company benefit */
		company_benefit_id: string;
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
		/** Available options: - all_benefits: Include all effective dated benefits for each employee instead of only the current benefits. */
		include?: 'all_benefits';
	};
	'companyBenefits.update': {
		/** The UUID of the company benefit */
		company_benefit_id: string;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/versioning#object-layer) for information on how to use this field. */
		version: string;
		/** Whether this benefit is active for employee participation. Company benefits may only be deactivated if no employees are actively participating. */
		active?: boolean;
		/** The description of the company benefit.For example, a company may offer multiple benefits with an ID of 1 (for Medical Insurance). The description would show something more specific like "Kaiser Permanente" or "Blue Cross/ Blue Shield". */
		description?: string;
		/** Whether the employer is subject to pay employer taxes when an employee is on leave. Only applicable to short-term and long-term disability benefits (different from voluntary disability). */
		responsible_for_employer_taxes?: boolean;
		/** Whether the employer is subject to file W-2 forms for an employee on leave. Only applicable to short-term and long-term disability benefits (different from voluntary disability). */
		responsible_for_employee_w2?: boolean;
		/** The type of catch-up contribution for this benefit, as required by Section 603 of the SECURE 2.0 Act. Only applicable to pre-tax 401(k) and 403(b) benefits. */
		catch_up_type?: 'elective' | 'deemed' | null;
	};
	'companyBenefits.updateContributionExclusions': {
		/** The UUID of the company benefit */
		company_benefit_id: string;
		/** The list of contribution exclusions to update */
		contribution_exclusions: Array<GustoContributionExclusionInput>;
	};
	'companyBenefits.updateEmployeeBenefits': {
		/** The UUID of the company benefit */
		company_benefit_id: string;
		/** The list of employee benefits to create or update */
		employee_benefits: Array<GustoEmployeeBenefitForCompanyBenefitInput>;
	};
	'compensations.create': {
		/** The UUID of the job */
		job_id: string;
		/** The dollar amount paid per payment unit. */
		rate?: string;
		/** The unit accompanying the compensation rate. If the employee is an owner, rate should be 'Paycheck'. */
		payment_unit?: 'Hour' | 'Week' | 'Month' | 'Year' | 'Paycheck';
		flsa_status?: GustoFlsaStatusTypeInput;
		/** The effective date for this compensation. */
		effective_date?: string;
		/** The job title for this compensation. */
		title?: string;
		/** Whether the compensation should be adjusted to minimum wage during payroll calculation. */
		adjust_for_minimum_wage?: boolean;
		minimum_wages?: Array<{
			/** The UUID of the minimum wage. */
			uuid?: string;
		}>;
	};
	'compensations.delete': {
		/** The UUID of the compensation */
		compensation_id: string;
	};
	'compensations.get': {
		/** The UUID of the compensation */
		compensation_id: string;
	};
	'compensations.list': {
		/** The UUID of the job */
		job_id: string;
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
		/** Available options: - all_compensations: Include all effective dated compensations for each job instead of only the current compensation */
		include?: 'all_compensations';
	};
	'compensations.update': {
		/** The UUID of the compensation */
		compensation_id: string;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
		version: string;
		/** The dollar amount paid per payment unit. */
		rate?: string;
		/** The unit accompanying the compensation rate. If the employee is an owner, rate should be 'Paycheck'. */
		payment_unit?: 'Hour' | 'Week' | 'Month' | 'Year' | 'Paycheck';
		flsa_status?: GustoFlsaStatusTypeInput;
		/** The effective date for this compensation. */
		effective_date?: string;
		/** The job title for this compensation. */
		title?: string;
		/** Whether the compensation should be adjusted to minimum wage during payroll calculation. */
		adjust_for_minimum_wage?: boolean;
		minimum_wages?: Array<{
			/** The UUID of the minimum wage. */
			uuid?: string;
		}>;
	};
	'contractorPayments.get': {
		/** The UUID of the company */
		company_id: string;
		/** The UUID of the contractor payment */
		contractor_payment_id: string;
	};
	'contractorPayments.list': {
		/** The UUID of the company */
		company_id: string;
		/** The time period for which to retrieve contractor payments */
		start_date: string;
		/** The time period for which to retrieve contractor payments. If left empty, defaults to today's date. */
		end_date: string;
		/** The UUID of the contractor. When specified, will load all payments for that contractor. */
		contractor_uuid?: string;
		/** Display contractor payments results group by check date if set to true. */
		group_by_date?: boolean;
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
	};
	'contractors.create': {
		/** The UUID of the company */
		company_uuid: string;
		/** The contractor type. */
		type?: 'Individual' | 'Business';
		/** The contractor’s wage type. */
		wage_type?: 'Fixed' | 'Hourly';
		/** The day when the contractor will start working for the company. */
		start_date?: string;
		/** The contractor’s hourly rate. This attribute is required if the wage_type is `Hourly`. */
		hourly_rate?: string;
		/** Whether the contractor or the payroll admin will complete onboarding in Gusto. Self-onboarding is recommended so that contractors receive Gusto accounts. If self_onboarding is true, then email is required. */
		self_onboarding?: boolean;
		/** The contractor’s email address. */
		email?: string;
		/** The work email address of the contractor. This is provided to support syncing users between our system and yours. You may not use this email address for any other purpose (e.g. marketing). */
		work_email?: string;
		/** The contractor’s first name. This attribute is required for `Individual` contractors and will be ignored for `Business` contractors. */
		first_name?: string;
		/** The contractor’s last name. This attribute is required for `Individual` contractors and will be ignored for `Business` contractors. */
		last_name?: string;
		/** The contractor’s middle initial. This attribute is optional for `Individual` contractors and will be ignored for `Business` contractors. */
		middle_initial?: string;
		/** The boolean flag indicating whether Gusto will file a new hire report for the contractor. This attribute is optional for `Individual` contractors and will be ignored for `Business` contractors. */
		file_new_hire_report?: boolean;
		/** State where the contractor will be conducting the majority of their work for the company. This value is used when generating the new hire report. This attribute is required for `Individual` contractors if `file_new_hire_report` is true and will be ignored for `Business` contractors. */
		work_state?: string | null;
		/** This attribute is optional for `Individual` contractors and will be ignored for `Business` contractors. Social security number is needed to file the annual 1099 tax form. */
		ssn?: string;
		/** The name of the contractor business. This attribute is required for `Business` contractors and will be ignored for `Individual` contractors. */
		business_name?: string;
		/** The employer identification number of the contractor business. This attribute is optional for `Business` contractors and will be ignored for `Individual` contractors. */
		ein?: string;
		/** The status of the contractor. If the contractor's start date is in the future, updating this field to true means we are setting the start date to today. Attempting to deactivate a contractor while a dismissal is already scheduled, or reactivate while a rehire is already scheduled, will return a… */
		is_active?: boolean;
	};
	'contractors.get': {
		/** The UUID of the contractor */
		contractor_uuid: string;
		/** Include the requested attribute(s) in each contractor response. Multiple options are comma separated. */
		include?: Array<'company_name' | 'portal_invitations'>;
	};
	'contractors.list': {
		/** The UUID of the company */
		company_uuid: string;
		/** A string to search for in the object's names */
		search_term?: string;
		/** Sort by one or more fields. Options: created_at, type, onboarding_status, name. Append `:asc` or `:desc` to specify direction (e.g., `created_at:asc`). Defaults to ascending. */
		sort_by?: string;
		/** Filters contractors by those who have completed onboarding */
		onboarded?: boolean;
		/** Filters contractors who are ready to work (onboarded AND active today) */
		onboarded_active?: boolean;
		/** Filters contractors by those who have been or are scheduled to be dismissed */
		terminated?: boolean;
		/** Filters contractors by those who have been dismissed and whose dismissal is in effect today (excludes active and scheduled to be dismissed) */
		terminated_today?: boolean;
		/** Include the requested attribute(s) in each contractor response. Multiple options are comma separated. */
		include?: Array<'company_name' | 'portal_invitations'>;
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
	};
	'contractors.update': {
		/** The UUID of the contractor */
		contractor_uuid: string;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
		version: string;
		/** The contractor type. */
		type?: 'Individual' | 'Business';
		/** The contractor’s wage type. */
		wage_type?: 'Fixed' | 'Hourly';
		/** The day when the contractor will start working for the company. */
		start_date?: string;
		/** The contractor’s hourly rate. This attribute is required if the wage_type is `Hourly`. */
		hourly_rate?: string;
		/** Whether the contractor or the payroll admin will complete onboarding in Gusto. Self-onboarding is recommended so that contractors receive Gusto accounts. If self_onboarding is true, then email is required. */
		self_onboarding?: boolean;
		/** The contractor’s email address. */
		email?: string;
		/** The work email address of the contractor. This is provided to support syncing users between our system and yours. You may not use this email address for any other purpose (e.g. marketing). */
		work_email?: string;
		/** The contractor’s first name. This attribute is required for `Individual` contractors and will be ignored for `Business` contractors. */
		first_name?: string;
		/** The contractor’s last name. This attribute is required for `Individual` contractors and will be ignored for `Business` contractors. */
		last_name?: string;
		/** The contractor’s middle initial. This attribute is optional for `Individual` contractors and will be ignored for `Business` contractors. */
		middle_initial?: string;
		/** The boolean flag indicating whether Gusto will file a new hire report for the contractor. This attribute is optional for `Individual` contractors and will be ignored for `Business` contractors. */
		file_new_hire_report?: boolean;
		/** State where the contractor will be conducting the majority of their work for the company. This value is used when generating the new hire report. This attribute is required for `Individual` contractors if `file_new_hire_report` is true and will be ignored for `Business` contractors. */
		work_state?: string | null;
		/** This attribute is optional for `Individual` contractors and will be ignored for `Business` contractors. Social security number is needed to file the annual 1099 tax form. */
		ssn?: string;
		/** The name of the contractor business. This attribute is required for `Business` contractors and will be ignored for `Individual` contractors. */
		business_name?: string;
		/** The employer identification number of the contractor business. This attribute is optional for `Business` contractors and will be ignored for `Individual` contractors. */
		ein?: string;
		/** The status of the contractor. If the contractor's start date is in the future, updating this field to true means we are setting the start date to today. Attempting to deactivate a contractor while a dismissal is already scheduled, or reactivate while a rehire is already scheduled, will return a… */
		is_active?: boolean;
	};
	'departments.addPeople': {
		/** The UUID of the department */
		department_uuid: string;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
		version: string;
		/** Array of employees to add or remove from the department */
		employees?: Array<{
			uuid?: string;
		}>;
		/** Array of contractors to add or remove from the department */
		contractors?: Array<{
			uuid?: string;
		}>;
	};
	'departments.create': {
		/** The UUID of the company */
		company_uuid: string;
		/** Name of the department */
		title: string;
	};
	'departments.delete': {
		/** The UUID of the department */
		department_uuid: string;
	};
	'departments.get': {
		/** The UUID of the department */
		department_uuid: string;
	};
	'departments.list': {
		/** The UUID of the company */
		company_uuid: string;
	};
	'departments.removePeople': {
		/** The UUID of the department */
		department_uuid: string;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
		version: string;
		/** Array of employees to add or remove from the department */
		employees?: Array<{
			uuid?: string;
		}>;
		/** Array of contractors to add or remove from the department */
		contractors?: Array<{
			uuid?: string;
		}>;
	};
	'departments.update': {
		/** The UUID of the department */
		department_uuid: string;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
		version: string;
		/** Name of the department */
		title: string;
	};
	'earningTypes.create': {
		/** The UUID of the company */
		company_id: string;
		/** The name of the custom earning type. */
		name: string;
		/** The earning type category. Only settable when the company has access to categorized custom bonus earning types. */
		category?:
			| 'Commission'
			| 'DiscretionaryBonus'
			| 'ServiceCharges'
			| 'OnCallPay'
			| 'Other';
		/** Whether earnings of this type are included when calculating an employee's regular rate of pay for overtime purposes. Only settable when `category` is `Other`. */
		included_in_overtime_pay?: boolean;
	};
	'earningTypes.deactivate': {
		/** The UUID of the company */
		company_id: string;
		/** The UUID of the earning type */
		earning_type_uuid: string;
	};
	'earningTypes.list': {
		/** The UUID of the company */
		company_id: string;
	};
	'earningTypes.update': {
		/** The UUID of the company */
		company_id: string;
		/** The UUID of the earning type */
		earning_type_uuid: string;
		/** The name of the custom earning type. */
		name?: string;
		/** The earning type category. Set at creation and immutable afterward — submitting a value that differs from the current one returns a 422. Submitting the current value (e.g. when echoing back the full resource) is allowed. */
		category?: string;
		/** Whether earnings of this type are included in overtime pay calculations. Editable only when the category is `Other`; otherwise immutable — submitting a value that differs from the current one returns a 422. Submitting the current value (e.g. when echoing back the full resource) is allowed. */
		included_in_overtime_pay?: boolean;
	};
	'employeeBenefits.create': {
		/** The UUID of the employee */
		employee_id: string;
		/** The UUID of the company benefit. */
		company_benefit_uuid: string;
		/** Whether the employee benefit is active. */
		active?: boolean;
		/** The amount to be deducted, per pay period, from the employee's pay. */
		employee_deduction?: string;
		/** Whether the employee deduction amount should be treated as a percentage to be deducted from each payroll. */
		deduct_as_percentage?: boolean;
		/** The maximum employee deduction amount per year. A null value signifies no limit. */
		employee_deduction_annual_maximum?: string | null;
		/** An object representing the company contribution type and value. */
		contribution?: {
			/** The company contribution scheme. `amount`: The company contributes a fixed amount per payroll. If elective is true, the contribution is matching, dollar-for-dollar. `percentage`: The company contributes a percentage of the payroll amount per payroll period. If elective is true, the contribution… */
			type?: 'tiered' | 'percentage' | 'amount';
			/** For the `amount` and `percentage` contribution types, the value of the corresponding amount or percentage. For the `tiered` contribution type, an array of tiers. */
			value?:
				| string
				| Array<{
						/** The percentage of employee deduction within this tier the company contribution will match. */
						rate?: string;
						/** Specifies the upper limit (inclusive) percentage of the employee contribution that this tier applies to. Use threshold to define each tier's end point, with tiers applied cumulatively from 0% upwards. For example: If the first tier has a threshold of "3", and rate of "100", the company will… */
						threshold?: string;
				  }>;
		};
		/** Whether the company contribution is elective (aka "matching"). For `tiered`, `elective_amount`, and `elective_percentage` contribution types this is ignored and assumed to be `true`. */
		elective?: boolean;
		/** The maximum company contribution amount per year. A null value signifies no limit. */
		company_contribution_annual_maximum?: string | null;
		/** Some benefits require additional information to determine their limit. `Family` or `Individual`: Applicable to HSA benefit. `Joint Filing or Single` or `Married and Filing Separately`: Applicable to Dependent Care FSA benefit. */
		limit_option?:
			| 'Family'
			| 'Individual'
			| 'Joint Filing or Single'
			| 'Married and Filing Separately'
			| null;
		/** Whether the employee should use a benefit's "catch up" rate. Only Roth 401k and 401k benefits use this value for employees over 50. */
		catch_up?: boolean;
		/** The amount that the employee is insured for. Note: company contribution cannot be present if coverage amount is set. */
		coverage_amount?: string | null;
		/** The coverage amount as a multiple of the employee's salary. Only applicable for Group Term Life benefits. Note: cannot be set if coverage amount is also set. */
		coverage_salary_multiplier?: string;
		/** Whether the employee deduction reduces taxable income or not. Only valid for Group Term Life benefits. Note: when the value is not "unset", coverage amount and coverage salary multiplier are ignored. */
		deduction_reduces_taxable_income?:
			| 'unset'
			| 'reduces_taxable_income'
			| 'does_not_reduce_taxable_income'
			| null;
		/** The amount to be paid, per pay period, by the company. */
		company_contribution?: string;
		/** Whether the company contribution amount should be treated as a percentage to be deducted from each payroll. */
		contribute_as_percentage?: boolean;
		/** The date the employee benefit will start. If not provided, the benefit will be effective from 1970-01-01 (unix epoch). */
		effective_date?: string;
		/** The date the employee benefit will expire. A null value indicates the benefit will not expire. */
		expiration_date?: string | null;
	};
	'employeeBenefits.delete': {
		/** The UUID of the employee benefit. */
		employee_benefit_id: string;
	};
	'employeeBenefits.get': {
		/** The UUID of the employee benefit. */
		employee_benefit_id: string;
	};
	'employeeBenefits.list': {
		/** The UUID of the employee */
		employee_id: string;
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
		/** Available options: - all_benefits: Include all effective dated benefits for each employee instead of only the current benefits. */
		include?: 'all_benefits';
	};
	'employeeBenefits.update': {
		/** The UUID of the employee benefit. */
		employee_benefit_id: string;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/versioning#object-layer) for information on how to use this field. */
		version: string;
		/** Whether the employee benefit is active. */
		active?: boolean;
		/** The amount to be deducted, per pay period, from the employee's pay. */
		employee_deduction?: string;
		/** Whether the employee deduction amount should be treated as a percentage to be deducted from each payroll. */
		deduct_as_percentage?: boolean;
		/** The maximum employee deduction amount per year. A null value signifies no limit. */
		employee_deduction_annual_maximum?: string | null;
		/** The date the employee benefit will start. */
		effective_date?: string;
		/** The date the employee benefit will expire. A null value indicates the benefit will not expire. */
		expiration_date?: string | null;
		/** An object representing the type and value of the company contribution. */
		contribution?: {
			/** The company contribution scheme. `amount`: The company contributes a fixed amount per payroll. If elective is true, the contribution is matching, dollar-for-dollar. `percentage`: The company contributes a percentage of the payroll amount per payroll period. If elective is true, the contribution… */
			type?: 'amount' | 'percentage' | 'tiered';
			/** For the `amount` and `percentage` contribution types, the value of the corresponding amount or percentage. For the `tiered` contribution type, an array of tiers. */
			value?:
				| string
				| Array<{
						/** The percentage of employee deduction within this tier the company contribution will match. */
						rate?: string;
						/** Specifies the upper limit (inclusive) percentage of the employee contribution that this tier applies to. Use threshold to define each tier's end point, with tiers applied cumulatively from 0% upwards. For example: If the first tier has a threshold of "3", and rate of "100", the company will… */
						threshold?: string;
				  }>;
		};
		/** Whether the company contribution is elective (aka "matching"). For `tiered`, `elective_amount`, and `elective_percentage` contribution types this is ignored and assumed to be `true`. */
		elective?: boolean;
		/** The maximum company contribution amount per year. A null value signifies no limit. */
		company_contribution_annual_maximum?: string | null;
		/** Some benefits require additional information to determine their limit. `Family` or `Individual`: Applicable to HSA benefit. `Joint Filing or Single` or `Married and Filing Separately`: Applicable to Dependent Care FSA benefit. */
		limit_option?:
			| 'Family'
			| 'Individual'
			| 'Joint Filing or Single'
			| 'Married and Filing Separately'
			| null;
		/** Whether the employee should use a benefit's "catch up" rate. Only Roth 401k and 401k benefits use this value for employees over 50. */
		catch_up?: boolean;
		/** The amount that the employee is insured for. Note: company contribution cannot be present if coverage amount is set. */
		coverage_amount?: string | null;
		/** Whether the employee deduction reduces taxable income or not. Only valid for Group Term Life benefits. Note: when the value is not "unset", coverage amount and coverage salary multiplier are ignored. */
		deduction_reduces_taxable_income?:
			| 'unset'
			| 'reduces_taxable_income'
			| 'does_not_reduce_taxable_income'
			| null;
		/** The coverage amount as a multiple of the employee's salary. Only applicable for Group Term Life benefits. Note: cannot be set if coverage amount is also set. */
		coverage_salary_multiplier?: string;
		/** The amount to be paid, per pay period, by the company. */
		company_contribution?: string;
		/** Whether the company contribution amount should be treated as a percentage to be deducted from each payroll. */
		contribute_as_percentage?: boolean;
	};
	'employees.create': {
		/** Company ID */
		company_id: string;
		first_name: string;
		middle_initial?: string;
		last_name: string;
		/** The employee's personal email address. Required if self_onboarding is true. */
		email?: string | null;
		/** The employee's work email address. */
		work_email?: string;
		date_of_birth?: string;
		ssn?: string;
		preferred_first_name?: string;
		/** If true, employee is expected to self-onboard. If false, payroll admin is expected to enter in the employee's onboarding information */
		self_onboarding?: boolean;
	};
	'employees.delete': {
		/** The UUID of the employee */
		employee_id: string;
	};
	'employees.get': {
		/** The UUID of the employee */
		employee_id: string;
		/** Include the requested attribute(s) in each employee response. Multiple options are comma separated. */
		include?: Array<
			| 'all_compensations'
			| 'all_home_addresses'
			| 'company_name'
			| 'current_home_address'
			| 'custom_fields'
			| 'portal_invitations'
		>;
	};
	'employees.getEmploymentHistory': {
		/** The UUID of the employee */
		employee_id: string;
	};
	'employees.list': {
		/** The UUID of the company */
		company_id: string;
		/** Filter employees by a specific primary work location */
		location_uuid?: string;
		/** Filter employees by a specific payroll */
		payroll_uuid?: string;
		/** A string to search for in the object's names */
		search_term?: string;
		/** Sort employees by a given field. Cannot be used with search_term. Append `:asc` or `:desc` to specify direction (e.g., `name:desc`). Defaults to ascending. */
		sort_by?: string;
		/** Include the requested attribute(s) in each employee response. Multiple options are comma separated. */
		include?: Array<
			| 'all_compensations'
			| 'all_home_addresses'
			| 'company_name'
			| 'current_home_address'
			| 'custom_fields'
			| 'portal_invitations'
		>;
		/** Filters employees by those who have completed onboarding */
		onboarded?: boolean;
		/** Filters employees who are ready to work (onboarded AND active today) */
		onboarded_active?: boolean;
		/** Filters employees by those who have been or are scheduled to be terminated */
		terminated?: boolean;
		/** Filters employees by those who have been terminated and whose termination is in effect today (excludes active and scheduled to be terminated) */
		terminated_today?: boolean;
		/** Optional subset of employees to fetch. */
		uuids?: Array<string>;
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
	};
	'employees.listCustomFields': {
		/** The UUID of the employee */
		employee_id: string;
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
	};
	'employees.listTimeOffActivities': {
		/** The UUID of the employee */
		employee_uuid: string;
		/** The time off type name you want to query data for. ex: 'sick' or 'vacation' */
		time_off_type: string;
	};
	'employees.update': {
		/** The UUID of the employee */
		employee_id: string;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
		version: string;
		first_name?: string;
		middle_initial?: string | null;
		last_name?: string;
		email?: string;
		work_email?: string;
		date_of_birth?: string;
		ssn?: string;
		preferred_first_name?: string | null;
		/** Whether the employee is a two percent shareholder of the company. This field only applies to companies with an S-Corp entity type. */
		two_percent_shareholder?: boolean;
	};
	'garnishments.create': {
		/** The UUID of the employee */
		employee_id: string;
		/** Whether or not this garnishment is currently active. */
		active?: boolean;
		/** The amount of the garnishment. Either a percentage or a fixed dollar amount. Represented as a float, e.g. "8.00". Child-support percentages cannot exceed 65; applicable federal or state rules may require a lower limit. */
		amount: string;
		/** The description of the garnishment. */
		description?: string;
		/** Whether the garnishment is court ordered. Must remain true for specific garnishment types other than other_garnishment. */
		court_ordered: boolean;
		/** The specific type of garnishment for court ordered garnishments. */
		garnishment_type?:
			| 'child_support'
			| 'federal_tax_lien'
			| 'state_tax_lien'
			| 'student_loan'
			| 'creditor_garnishment'
			| 'federal_loan'
			| 'other_garnishment'
			| null;
		/** The number of times to apply the garnishment. Must be a positive integer when creating or changing a non-recurring count. Updates may echo an unchanged legacy zero. Ignored if recurring is true; use recurring rather than a negative count for indefinite deductions. */
		times?: number | null;
		/** Whether the garnishment should recur indefinitely. */
		recurring?: boolean;
		/** The maximum deduction per annum. A null value indicates no maximum. Represented as a float, e.g. "200.00". */
		annual_maximum?: string | null;
		/** The maximum deduction per pay period. A null value indicates no maximum. Represented as a float, e.g. "16.00". */
		pay_period_maximum?: string | null;
		/** Whether the amount should be treated as a percentage to be deducted per pay period. */
		deduct_as_percentage?: boolean;
		/** A maximum total deduction for the lifetime of this garnishment. A null value indicates no maximum. */
		total_amount?: string | null;
		child_support?: GustoGarnishmentChildSupportInput;
	};
	'garnishments.get': {
		/** The UUID of the garnishment */
		garnishment_id: string;
	};
	'garnishments.getChildSupportData': Record<string, never>;
	'garnishments.list': {
		/** The UUID of the employee */
		employee_id: string;
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
	};
	'garnishments.update': {
		/** The UUID of the garnishment */
		garnishment_id: string;
		/** Whether or not this garnishment is currently active. */
		active?: boolean;
		/** The amount of the garnishment. Either a percentage or a fixed dollar amount. Represented as a float, e.g. "8.00". Child-support percentages cannot exceed 65; applicable federal or state rules may require a lower limit. */
		amount?: string;
		/** The description of the garnishment. */
		description?: string;
		/** Whether the garnishment is court ordered. Must remain true for specific garnishment types other than other_garnishment. */
		court_ordered?: boolean;
		/** The specific type of garnishment for court ordered garnishments. */
		garnishment_type?:
			| 'child_support'
			| 'federal_tax_lien'
			| 'state_tax_lien'
			| 'student_loan'
			| 'creditor_garnishment'
			| 'federal_loan'
			| 'other_garnishment'
			| null;
		/** The number of times to apply the garnishment. Must be a positive integer when creating or changing a non-recurring count. Updates may echo an unchanged legacy zero. Ignored if recurring is true; use recurring rather than a negative count for indefinite deductions. */
		times?: number | null;
		/** Whether the garnishment should recur indefinitely. */
		recurring?: boolean;
		/** The maximum deduction per annum. A null value indicates no maximum. Represented as a float, e.g. "200.00". */
		annual_maximum?: string | null;
		/** The maximum deduction per pay period. A null value indicates no maximum. Represented as a float, e.g. "16.00". */
		pay_period_maximum?: string | null;
		/** Whether the amount should be treated as a percentage to be deducted per pay period. */
		deduct_as_percentage?: boolean;
		/** A maximum total deduction for the lifetime of this garnishment. A null value indicates no maximum. */
		total_amount?: string | null;
		child_support?: GustoGarnishmentChildSupportInput;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
		version: string;
	};
	'homeAddresses.create': {
		/** The UUID of the employee */
		employee_id: string;
		street_1?: string;
		street_2?: string | null;
		city?: string;
		state?: string;
		zip?: string;
		effective_date?: string | null;
		courtesy_withholding?: boolean;
	};
	'homeAddresses.delete': {
		/** The UUID of the home address */
		home_address_uuid: string;
	};
	'homeAddresses.get': {
		/** The UUID of the home address */
		home_address_uuid: string;
	};
	'homeAddresses.list': {
		/** The UUID of the employee */
		employee_id: string;
	};
	'homeAddresses.update': {
		/** The UUID of the home address */
		home_address_uuid: string;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
		version: string;
		street_1?: string;
		street_2?: string | null;
		city?: string;
		state?: string;
		zip?: string;
		effective_date?: string | null;
		courtesy_withholding?: boolean;
	};
	'locations.create': {
		/** The UUID of the company */
		company_id: string;
		/** Street address line 1. */
		street_1: string;
		/** Street address line 2. */
		street_2?: string | null;
		/** City. */
		city: string;
		/** State code (e.g. CA). Must be a valid two-letter state code. */
		state: string;
		/** ZIP code. Must be a valid US zip (e.g. 12345 or 12345-6789). */
		zip: string;
		/** Country code. Defaults to USA. */
		country?: string;
		/** Phone number. Must be 10 digits. */
		phone_number: string;
		/** Specify if this location is the company's mailing address. */
		mailing_address?: boolean;
		/** Specify if this location is the company's filing address. */
		filing_address?: boolean;
	};
	'locations.get': {
		/** The UUID of the location */
		location_id: string;
	};
	'locations.list': {
		/** The UUID of the company */
		company_id: string;
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
	};
	'locations.listMinimumWages': {
		/** The UUID of the location */
		location_uuid: string;
		effective_date?: string;
	};
	'locations.update': {
		/** The UUID of the location */
		location_id: string;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
		version: string;
		phone_number?: string;
		street_1?: string;
		street_2?: string | null;
		city?: string;
		state?: string;
		zip?: string;
		country?: string;
		/** For a company location, specify if this location is the company's mailing address. A company has a single mailing address, so this designation will override any previous selection. */
		mailing_address?: boolean;
		/** For a company location, specify if this location is the company's filing address. A company has a single filing address, so this designation will override any previous selection. */
		filing_address?: boolean;
	};
	'notifications.list': {
		/** The UUID of the company for which you would like to return notifications */
		company_uuid: string;
		status?: 'open' | 'expired' | 'resolved';
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
	};
	'payPeriods.list': {
		/** The UUID of the company */
		company_id: string;
		/** Start date (YYYY-MM-DD) for the pay periods range. Defaults to 6 months ago. */
		start_date?: string;
		/** End date (YYYY-MM-DD) for the pay periods range. Cannot be more than 3 months in the future. Defaults to today. */
		end_date?: string;
		/** Comma-separated list of payroll types to include (regular, transition). Defaults to regular only. */
		payroll_types?: 'regular' | 'transition' | 'regular,transition';
	};
	'payPeriods.listUnprocessedTermination': {
		/** The UUID of the company */
		company_id: string;
	};
	'paySchedules.get': {
		/** The UUID of the company */
		company_id: string;
		/** The UUID of the pay schedule */
		pay_schedule_id: string;
	};
	'paySchedules.list': {
		/** The UUID of the company */
		company_id: string;
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
	};
	'paySchedules.listAssignments': {
		/** The UUID of the company */
		company_id: string;
	};
	'payrollSyncs.create': {
		/** The UUID of the company */
		company_id: string;
		/** The kind of payroll sync. - `regular`: A regular payroll sync */
		kind: 'regular';
		/** Unique identifier of the pay schedule to sync time sheets for. */
		pay_schedule_uuid: string;
		/** The start date of the pay period per ISO 8601 format. */
		pay_period_start_date: string;
		/** The end date of the pay period per ISO 8601 format. */
		pay_period_end_date: string;
	};
	'payrollSyncs.get': {
		/** The UUID of the payroll sync */
		payroll_sync_uuid: string;
	};
	'payrolls.calculateAccruingTimeOff': {
		/** The UUID of the payroll */
		payroll_id: string;
		/** The UUID of the employee */
		employee_id: string;
		/** Regular hours worked in this pay period */
		regular_hours_worked?: string | null;
		/** Overtime hours worked in this pay period */
		overtime_hours_worked?: string | null;
		/** Double overtime hours worked in this pay period */
		double_overtime_hours_worked?: string | null;
		/** Paid time off hours used in this pay period */
		pto_hours_used?: string | null;
		/** Sick hours used in this pay period */
		sick_hours_used?: string | null;
	};
	'payrolls.get': {
		/** The UUID of the company */
		company_id: string;
		/** The UUID of the payroll */
		payroll_id: string;
		/** Include the requested attribute in the response, for multiple attributes comma separate the values, i.e. `?include=benefits,deductions,taxes` */
		include?: Array<
			| 'benefits'
			| 'deductions'
			| 'taxes'
			| 'payroll_status_meta'
			| 'risk_blockers'
			| 'reversals'
			| 'payroll_taxes'
		>;
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
		/** Sort employee compensations by one or more fields. Options: first_name, last_name. Append `:asc` or `:desc` to specify direction (e.g., `last_name:asc` or `last_name:asc,first_name:asc`). Defaults to ascending. */
		sort_by?: string;
	};
	'payrolls.list': {
		/** The UUID of the company */
		company_id: string;
		/** Whether to include processed and/or unprocessed payrolls in the response, defaults to processed, for multiple attributes comma separate the values, i.e. `?processing_statuses=processed,unprocessed` */
		processing_statuses?: Array<'processed' | 'unprocessed'>;
		/** Whether to include regular and/or off_cycle payrolls in the response, defaults to regular, for multiple attributes comma separate the values, i.e. `?payroll_types=regular,off_cycle` */
		payroll_types?: Array<'regular' | 'off_cycle' | 'external'>;
		/** Whether to return processed or unprocessed payrolls */
		processed?: boolean;
		/** Whether to include off cycle payrolls in the response */
		include_off_cycle?: boolean;
		/** Include the requested attribute in the response, for multiple attributes comma separate the values, i.e. `?include=benefits,deductions,taxes` */
		include?: Array<
			'taxes' | 'payroll_status_meta' | 'totals' | 'risk_blockers' | 'reversals'
		>;
		/** Return payrolls whose pay period is after the start date */
		start_date?: string;
		/** Return payrolls whose pay period is before the end date. If left empty, defaults to today's date. */
		end_date?: string;
		/** Specifies which date field to use when filtering payrolls with start_date and end_date. This field applies only to regular processed payrolls and defaults to pay period if not provided. */
		date_filter_by?: 'check_date';
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
		/** A string indicating whether to sort resulting events in ascending (asc) or descending (desc) chronological order. Events are sorted by their `timestamp`. Defaults to asc if left empty. */
		sort_order?: 'asc' | 'desc';
	};
	'payrolls.listBlockers': {
		/** The UUID of the company */
		company_uuid: string;
	};
	'payrolls.prepare': {
		/** The UUID of the company */
		company_id: string;
		/** The UUID of the payroll */
		payroll_id: string;
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
		/** Sort employee compensations by one or more fields. Options: first_name, last_name. Append `:asc` or `:desc` to specify direction (e.g., `last_name:asc` or `last_name:asc,first_name:asc`). Defaults to ascending. */
		sort_by?: string;
		/** The employees to prepare, identified by UUID. If omitted, every employee currently on the payroll is prepared. **Off-cycle payrolls that support multiple employees (`Bonus`, `Correction`, `Adhoc`):** passing `employee_uuids` also adds eligible employees who aren't yet on the payroll - a listed… */
		employee_uuids?: Array<string> | null;
	};
	'payrolls.update': {
		/** The UUID of the company */
		company_id: string;
		/** The UUID of the payroll */
		payroll_id: string;
		employee_compensations: Array<{
			/** The UUID of the employee. */
			employee_uuid?: string;
			/** The current version of this employee compensation from the prepared payroll. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
			version?: string;
			/** This employee will be excluded from payroll calculation and will not be paid for the payroll. */
			excluded?: boolean;
			/** The employee's compensation payment method. Invalid values will be ignored. */
			payment_method?: 'Direct Deposit' | 'Check';
			/** Custom text that will be printed as a personal note to the employee on a paystub. */
			memo?: string;
			fixed_compensations?: Array<{
				/** The name of the compensation. This also serves as the unique, immutable identifier for this compensation. */
				name?: string;
				/** The amount of the compensation for the pay period. */
				amount?: string;
				/** The UUID of the job for the compensation. */
				job_uuid?: string;
				/** Per-workweek amounts to record for this compensation. Not applicable to reimbursements. Submitted breakdowns must tile the pay period's workweeks exactly (no gaps or overlaps), and their amounts must sum to the compensation's total `amount`. A single breakdown spanning the whole pay period is… */
				breakdowns?: Array<{
					/** The start date of the workweek. */
					start_date?: string;
					/** The end date of the workweek. */
					end_date?: string;
					/** The dollar amount for this workweek. */
					amount?: string;
				}>;
			}>;
			hourly_compensations?: Array<{
				/** The name of the compensation. This also serves as the unique, immutable identifier for this compensation. */
				name?: string;
				/** The number of hours to be compensated for this pay period. */
				hours?: string;
				/** The UUIDs of the job for the compensation. */
				job_uuid?: string;
				/** Per-workweek hours to record for this compensation. Submitted breakdowns must tile the pay period's workweeks exactly (no gaps or overlaps). Either every hourly compensation for a job must include breakdowns, or none of them may. Hours must sum to the compensation's total `hours`. A single… */
				breakdowns?: Array<{
					/** The start date of the workweek. */
					start_date?: string;
					/** The end date of the workweek. */
					end_date?: string;
					/** The number of hours worked during this workweek. */
					hours?: string;
				}>;
			}>;
			deductions?: Array<{
				/** The name of the deduction. */
				name?: string;
				/** The amount of the deduction for the pay period. */
				amount?: number;
				/** The amount type of the deduction for the pay period. */
				amount_type?: 'fixed' | 'percent';
				/** The UUID of the deduction. This parameter is optional and can be provided in order to update an existing deduction. */
				uuid?: string;
			}>;
			/** Optional per-payroll one-time custom withholdings for federal and/or state income tax. When provided, the supplied override takes precedence over any persistent withholding schedule for this run. This field is in limited release; if your application does not have access, requests including it… */
			custom_withholdings?: {
				/** Federal one-time custom withholding override. */
				federal?: {
					/** Override mode. Only `one_time` is currently supported. */
					override_type?: 'one_time';
					/** The amount to be withheld for this payroll. */
					amount?: string;
					/** How to interpret the amount. */
					amount_type?: 'fixed' | 'percent';
				};
				/** State one-time custom withholding overrides, one entry per state field. */
				state?: Array<{
					/** The UUID of the EmployeeStateField this withholding applies to. */
					employee_state_field_uuid?: string;
					/** Override mode. Only `one_time` is currently supported. */
					override_type?: 'one_time';
					/** The amount to be withheld for this payroll. */
					amount?: string;
					/** How to interpret the amount. */
					amount_type?: 'fixed' | 'percent';
				}>;
			};
			/** An array of all paid time off the employee is eligible for this pay period. Each paid time off object can be the name or the specific policy_uuid. */
			paid_time_off?: Array<{
				/** The name of the PTO. This also serves as the unique, immutable identifier for the PTO. Must pass in name or policy_uuid but not both. */
				name?: string;
				/** The hours of this PTO taken during the pay period. */
				hours?: string;
				/** The uuid of the PTO policy. Must pass in name or policy_uuid but not both. */
				policy_uuid?: string;
				/** The outstanding hours paid upon termination. This field is only applicable for termination payrolls. */
				final_payout_unused_hours_input?: string | null;
			}>;
			/** An array of reimbursements for the employee. */
			reimbursements?: Array<{
				/** The dollar amount of the reimbursement for the pay period. */
				amount?: string;
				/** The description of the reimbursement. If not provided, the reimbursement will be unnamed. */
				description?: string;
				/** The UUID of an existing reimbursement. This parameter is optional and can be provided in order to update an existing reimbursement. */
				uuid?: string;
			}>;
		}>;
		/** The payment schedule tax rate the payroll is based on. Only relevant for off-cycle payrolls. */
		withholding_pay_period?:
			| 'Every week'
			| 'Every other week'
			| 'Twice per month'
			| 'Monthly'
			| 'Quarterly'
			| 'Semiannually'
			| 'Annually';
		/** Block regular deductions and contributions for this payroll. Only relevant for off-cycle payrolls. */
		skip_regular_deductions?: boolean;
		/** Enable taxes to be withheld at the IRS's required rate of 22% for federal income taxes. State income taxes will be taxed at the state's supplemental tax rate. Otherwise, we'll sum the entirety of the employee's wages and withhold taxes on the entire amount at the rate for regular wages. Only… */
		fixed_withholding_rate?: boolean;
		selected_funding_method_uuid?: GustoPayrollSelectedFundingMethodUuidInputTypeInput;
	};
	'recurringReimbursements.create': {
		/** The UUID of the employee */
		employee_id: string;
		/** The description of the reimbursement */
		description: string;
		/** The dollar amount of the reimbursement */
		amount: number;
	};
	'recurringReimbursements.delete': {
		/** The UUID of the reimbursement */
		id: string;
	};
	'recurringReimbursements.get': {
		/** The UUID of the reimbursement */
		id: string;
	};
	'recurringReimbursements.list': {
		/** The UUID of the employee */
		employee_id: string;
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
	};
	'recurringReimbursements.update': {
		/** The UUID of the reimbursement */
		id: string;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
		version: string;
		/** The description of the reimbursement */
		description?: string;
		/** The dollar amount of the reimbursement */
		amount?: number;
	};
	'rehires.create': {
		/** The UUID of the employee */
		employee_id: string;
		/** The day when the employee returns to work. */
		effective_date: string;
		/** The boolean flag indicating whether Gusto will file a new hire report for the employee. */
		file_new_hire_report: boolean;
		/** The uuid of the employee's work location. */
		work_location_uuid: string;
		/** The employee's employment status. Supplying an invalid option will set the employment_status to *not_set*. */
		employment_status?:
			| 'part_time'
			| 'full_time'
			| 'part_time_eligible'
			| 'variable'
			| 'seasonal'
			| 'not_set';
		/** Whether the employee is a two percent shareholder of the company. This field only applies to companies with an S-Corp entity type. */
		two_percent_shareholder?: boolean;
	};
	'rehires.delete': {
		/** The UUID of the employee */
		employee_id: string;
	};
	'rehires.get': {
		/** The UUID of the employee */
		employee_id: string;
	};
	'rehires.update': {
		/** The UUID of the employee */
		employee_id: string;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
		version: string;
		/** The day when the employee returns to work. */
		effective_date: string;
		/** The boolean flag indicating whether Gusto will file a new hire report for the employee. */
		file_new_hire_report: boolean;
		/** The uuid of the employee's work location. */
		work_location_uuid: string;
		/** The employee's employment status. Supplying an invalid option will set the employment_status to *not_set*. */
		employment_status?:
			| 'part_time'
			| 'full_time'
			| 'part_time_eligible'
			| 'variable'
			| 'seasonal'
			| 'not_set';
		/** Whether the employee is a two percent shareholder of the company. This field only applies to companies with an S-Corp entity type. */
		two_percent_shareholder?: boolean;
	};
	'reports.createGeneralLedger': {
		/** The UUID of the payroll */
		payroll_uuid: string;
		/** The breakdown of the report. Use 'default' for no split. */
		aggregation: 'default' | 'job' | 'department' | 'integration';
		/** The kind of integration set up for the company. Required when `aggregation` is 'integration'. Must be null if `aggregation` is not 'integration'. */
		integration_type?: 'xero' | 'qbo' | null;
	};
	'reports.get': {
		/** The UUID of the request to generate a document. Generate document endpoints return request_uuids to be used with the GET generated document endpoint. */
		request_uuid: string;
	};
	'salaryEstimates.accept': {
		/** The UUID of the salary estimate */
		uuid: string;
		/** The UUID of the employee job to associate with this salary estimate */
		employee_job_uuid: string;
	};
	'salaryEstimates.create': {
		/** The UUID of the employee */
		employee_id: string;
		/** The annual net revenue of the business (must be greater than 0) */
		annual_net_revenue?: number | null;
		/** The ZIP code for location-based salary calculations */
		zip_code: string;
		/** Array of occupations. Time percentages must sum to 100%. */
		occupations: Array<{
			/** Bureau of Labor Statistics (BLS) occupation code */
			code: string;
			/** Experience level for this occupation */
			experience_level:
				| 'novice'
				| 'intermediate'
				| 'average'
				| 'skilled'
				| 'expert';
			/** Percentage of time spent in this occupation (as decimal, e.g., 1.0 = 100%) */
			time_percentage: string;
			/** Whether this is the primary occupation */
			primary?: boolean;
		}>;
	};
	'salaryEstimates.get': {
		/** The UUID of the salary estimate */
		uuid: string;
	};
	'salaryEstimates.update': {
		/** The UUID of the salary estimate */
		uuid: string;
		/** The annual net revenue of the business (must be greater than 0) */
		annual_net_revenue?: number | null;
		/** The ZIP code for location-based salary calculations */
		zip_code: string;
		/** Array of occupations. Time percentages must sum to 100%. */
		occupations: Array<{
			/** Bureau of Labor Statistics (BLS) occupation code */
			code: string;
			/** Experience level for this occupation */
			experience_level:
				| 'novice'
				| 'intermediate'
				| 'average'
				| 'skilled'
				| 'expert';
			/** Percentage of time spent in this occupation (as decimal, e.g., 0.5 = 50%) */
			time_percentage: string;
			/** Whether this is the primary occupation */
			primary?: boolean;
		}>;
	};
	'section603Statuses.create': {
		/** The UUID of the employee */
		employee_uuid: string;
		/** The year for which this high earner status applies */
		effective_year: number;
		/** Whether the employee is classified as a high earner for Section 603 purposes */
		is_high_earner: boolean;
	};
	'section603Statuses.get': {
		/** The UUID of the employee */
		employee_uuid: string;
		/** The effective year for the Section 603 status */
		effective_year: number;
	};
	'section603Statuses.list': {
		/** The UUID of the employee */
		employee_uuid: string;
	};
	'section603Statuses.update': {
		/** The UUID of the employee */
		employee_uuid: string;
		/** The effective year for the Section 603 status */
		effective_year: number;
		/** Whether the employee is classified as a high earner for Section 603 purposes */
		is_high_earner: boolean;
	};
	'terminations.create': {
		/** The UUID of the employee */
		employee_id: string;
		/** The employee's last day of work. */
		effective_date: string;
		/** If true, the employee should receive their final wages via an off-cycle payroll. If false, they should receive their final wages on their current pay schedule. */
		run_termination_payroll?: boolean;
	};
	'terminations.delete': {
		/** The UUID of the employee */
		employee_id: string;
	};
	'terminations.get': {
		/** The UUID of the employee */
		employee_id: string;
	};
	'terminations.list': {
		/** The UUID of the employee */
		employee_id: string;
	};
	'terminations.update': {
		/** The UUID of the employee */
		employee_id: string;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
		version: string;
		/** The employee's last day of work. */
		effective_date: string;
		/** If true, the employee should receive their final wages via an off-cycle payroll. If false, they should receive their final wages on their current pay schedule. */
		run_termination_payroll?: boolean;
	};
	'timeOffPolicies.addEmployees': {
		/** The UUID of the time off policy */
		time_off_policy_uuid: string;
		employees: Array<{
			/** The UUID of the employee */
			uuid: string;
			/** The starting balance for the employee */
			balance?: string | null;
		}>;
	};
	'timeOffPolicies.get': {
		/** The UUID of the time off policy */
		time_off_policy_uuid: string;
	};
	'timeOffPolicies.list': {
		/** The UUID of the company */
		company_uuid: string;
	};
	'timeOffRequests.list': {
		/** The company UUID */
		company_id: string;
		/** Filter time off requests starting on or after this date */
		start_date?: string;
		/** Filter time off requests ending on or before this date */
		end_date?: string;
	};
	'timeSheetBatches.create': {
		/** The UUID of the company */
		company_uuid: string;
		/** A unique key for this batch, generated by the partner. It must be unique per company for your application. A request that reuses a key is rejected, so a batch is never processed twice. */
		idempotency_key: string;
		/** The action to apply to every time sheet in the batch. One batch has only one action. - `create`: Create new time sheets. Each item takes the same fields as [POST /v1/companies/{company_uuid}/time_tracking/time_sheets](ref:post-companies-company_uuid-time_tracking-time_sheets), plus… */
		batch_action?: 'create' | 'update';
		/** The time sheets to create or update. Each `external_id` must be unique in the batch. For each employee or contractor, the shifts in the batch must not overlap. */
		time_sheets: Array<{
			/** Your identifier for this item. It must be unique in the batch. Use it to match each item to its result in `results`. */
			external_id: string;
			/** Unique identifier of the time sheet to update. Required when `batch_action` is `update`. */
			uuid?: string;
			/** The current version of the time sheet to update. Required when `batch_action` is `update`. See the [versioning guide](https://docs.gusto.com/app-integrations/docs/idempotency) for information on how to use this field. */
			version?: string;
			/** Unique identifier of the employee or contractor associated with the time sheet. Required when `batch_action` is `create`. Ignored when `batch_action` is `update`. */
			entity_uuid?: string;
			/** Type of entity associated with the time sheet. Required when `batch_action` is `create`. Ignored when `batch_action` is `update`. */
			entity_type?: 'Employee' | 'Contractor';
			/** Unique identifier of the job for which time is tracked. Required for employees. Must be omitted for contractors. */
			job_uuid?: string;
			/** Time zone of where the time is tracked. Required when `batch_action` is `create`. */
			time_zone?: string;
			/** ISO 8601 timestamp of when the shift was started. Required when `batch_action` is `create`. */
			shift_started_at?: string;
			/** ISO 8601 timestamp of when the shift was ended. If the shift is still ongoing you can omit this field. */
			shift_ended_at?: string;
			/** Status of the time sheet. When `batch_action` is `create`, one of `approved` or `pending`. When `batch_action` is `update`, one of `approved`, `pending` or `rejected`. */
			status?: 'approved' | 'pending' | 'rejected';
			/** Metadata associated with the time sheet. Key-value pairs of arbitrary data. Both keys and values must be strings. */
			metadata?: Record<string, string>;
			/** Entries associated with the time sheet. */
			entries?: Array<{
				/** Unique identifier of an existing entry. Use only when `batch_action` is `update`. */
				uuid?: string;
				/** Hours worked for this pay classification. Should be passed as number with up to 3 decimal places. */
				hours_worked?: number;
				/** Pay classification for the entry. */
				pay_classification?: 'Regular' | 'Overtime' | 'Double overtime';
				/** Set to `true` with `uuid` to delete the entry. Use only when `batch_action` is `update`. */
				_destroy?: boolean;
			}>;
			/** Breaks taken during the shift. */
			breaks?: Array<{
				/** Unique identifier of an existing break. Use only when `batch_action` is `update`. */
				uuid?: string;
				/** ISO 8601 timestamp of when the break was started. Required for a new break. */
				start_time?: string;
				/** ISO 8601 timestamp of when the break was ended. Required for a new break when `shift_ended_at` is set. */
				end_time?: string;
				/** Unique identifier of the break rule that applies to this break. */
				break_rule_uuid?: string;
				/** Set to `true` with `uuid` to delete the break. Use only when `batch_action` is `update`. */
				_destroy?: boolean;
			}>;
		}>;
	};
	'timeSheetBatches.get': {
		/** The UUID of the time sheets batch */
		time_sheets_batch_uuid: string;
	};
	'timeSheets.create': {
		/** The UUID of the company */
		company_uuid: string;
		/** Unique identifier of the entity associated with the time sheet. */
		entity_uuid: string;
		/** Type of entity associated with the time sheet. */
		entity_type: string;
		/** Unique identifier of the job for which time is tracked. */
		job_uuid?: string;
		/** Time zone of where the time is tracked. */
		time_zone: string;
		/** ISO 8601 timestamp of when the shift was started. */
		shift_started_at: string;
		/** ISO 8601 timestamp of when the shift was ended. If the shift is still ongoing you can omit this field. */
		shift_ended_at?: string;
		/** Metadata associated with the time sheet. Key-value pairs of arbitrary data. Both keys and values must be strings. */
		metadata?: Record<string, string>;
		/** Entries associated with the time sheet. */
		entries?: Array<{
			/** Hours worked for this pay classification. Should be passed as number with up to 3 decimal places. */
			hours_worked?: number;
			/** Pay classification for the entry. */
			pay_classification?: 'Regular' | 'Overtime' | 'Double overtime';
		}>;
	};
	'timeSheets.delete': {
		/** UUID of the time sheet */
		time_sheet_uuid: string;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
		version: string;
	};
	'timeSheets.get': {
		/** UUID of the time sheet */
		time_sheet_uuid: string;
	};
	'timeSheets.list': {
		/** The UUID of the company */
		company_uuid: string;
		/** Entity UUIDs that reported time sheets */
		entity_uuids?: Array<string>;
		/** Type of entities to filter. One of: "Employee", "Contractor" */
		entity_type?: 'Employee' | 'Contractor';
		/** Status of time sheets. One of: "approved", "pending", "rejected" */
		status?: 'approved' | 'pending' | 'rejected';
		/** Field to sort by. One of: "created_at", "updated_at", "shift_started_at", "shift_ended_at" */
		sort_by?:
			| 'created_at'
			| 'updated_at'
			| 'shift_started_at'
			| 'shift_ended_at';
		/** Sorting order. One of: "asc", "desc" */
		sort_order?: 'asc' | 'desc';
		/** time sheets that were created before ISO 8601 timestamp. Filtering by "created_at" */
		before?: string;
		/** time sheets that were created after ISO 8601 timestamp. Filtering by "created_at" */
		after?: string;
		/** The page that is requested. When unspecified, will load all objects unless endpoint forces pagination. */
		page?: number;
		/** Number of objects per page. For majority of endpoints will default to 25 */
		per?: number;
	};
	'timeSheets.update': {
		/** UUID of the time sheet */
		time_sheet_uuid: string;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
		version: string;
		/** Unique identifier of the entity associated with the time sheet. */
		entity_uuid?: string;
		/** Type of entity associated with the time sheet. */
		entity_type?: string;
		/** Unique identifier of the job for which time was tracked. Currently is only supported for employees. */
		job_uuid?: string;
		/** Time zone of where the time was tracked. */
		time_zone?: string;
		/** The start time of the shift. Timestamp should be in ISO8601 */
		shift_started_at?: string;
		/** The end time of the shift. If the shift is still ongoing this will be null. */
		shift_ended_at?: string;
		/** Metadata associated with the time sheet. Key-value pairs of arbitrary data. Both keys and values must be strings. */
		metadata?: Record<string, string>;
		/** Entries associated with the time sheet. */
		entries?: Array<{
			/** Unique identifier of the entry. */
			uuid?: string;
			/** Hours worked for this pay classification. Should be passed as number with up to 3 decimal places. */
			hours_worked?: number;
			/** Pay classification for the entry. */
			pay_classification?: 'Regular' | 'Overtime' | 'Double overtime';
		}>;
	};
	'tokenInfo.get': Record<string, never>;
	'workAddresses.create': {
		/** The UUID of the employee */
		employee_id: string;
		/** Reference to a company location */
		location_uuid?: string;
		/** Date the employee began working at the company location */
		effective_date?: string;
	};
	'workAddresses.delete': {
		/** The UUID of the work address */
		work_address_uuid: string;
	};
	'workAddresses.get': {
		/** The UUID of the work address */
		work_address_uuid: string;
	};
	'workAddresses.list': {
		/** The UUID of the employee */
		employee_id: string;
	};
	'workAddresses.update': {
		/** The UUID of the work address */
		work_address_uuid: string;
		/** The current version of the object. See the [versioning guide](https://docs.gusto.com/embedded-payroll/docs/idempotency) for information on how to use this field. */
		version: string;
		/** Reference to a company location */
		location_uuid?: string;
		effective_date?: string;
	};
	'ytdBenefitAmounts.create': {
		/** The UUID of the employee */
		employee_id: string;
		/** The benefit type supported by Gusto. */
		benefit_type: number;
		/** The tax year for which this amount applies. */
		tax_year: number;
		/** The year-to-date employee deduction made outside the current company. */
		ytd_employee_deduction_amount: string;
		/** The year-to-date company contribution made outside the current company. */
		ytd_company_contribution_amount: string;
	};
	'ytdBenefitAmounts.list': {
		/** The UUID of the employee */
		employee_id: string;
		/** The tax year for which to retrieve YTD benefit amounts. Defaults to current year if not specified. */
		tax_year?: number;
	};
};

export type GustoOperationOutputs = {
	'admins.list': Array<GustoAdmin>;
	'benefits.get': GustoSupportedBenefit;
	'benefits.getRequirements': GustoBenefitTypeRequirements;
	'benefits.list': GustoSupportedBenefitList;
	'companies.get': GustoCompany;
	'companies.listCustomFields': GustoCompanyCustomFieldList;
	'companies.update': GustoCompany;
	'companyBenefits.create': GustoCompanyBenefit;
	'companyBenefits.delete': {
		/** Gusto accepted the call; it answered with no body. */
		success: true;
	};
	'companyBenefits.get': GustoCompanyBenefitWithEmployeeBenefits;
	'companyBenefits.getContributionExclusions': Array<GustoContributionExclusion>;
	'companyBenefits.getSummary': GustoBenefitSummary;
	'companyBenefits.list': Array<GustoCompanyBenefit>;
	'companyBenefits.listEmployeeBenefits': Array<GustoEmployeeBenefit>;
	'companyBenefits.update': GustoCompanyBenefit;
	'companyBenefits.updateContributionExclusions': Array<GustoContributionExclusion>;
	'companyBenefits.updateEmployeeBenefits': Array<GustoEmployeeBenefit>;
	'compensations.create': GustoCompensation;
	'compensations.delete': {
		/** Gusto accepted the call; it answered with no body. */
		success: true;
	};
	'compensations.get': GustoCompensation;
	'compensations.list': Array<GustoCompensation>;
	'compensations.update': GustoCompensation;
	'contractorPayments.get': GustoContractorPayment;
	'contractorPayments.list':
		| GustoContractorPaymentSummary
		| GustoContractorPaymentSummaryByDates;
	'contractors.create': GustoContractor;
	'contractors.get': GustoContractorShow;
	'contractors.list': GustoShowContractors;
	'contractors.update': GustoContractor;
	'departments.addPeople': GustoDepartment;
	'departments.create': GustoDepartment;
	'departments.delete': {
		/** Gusto accepted the call; it answered with no body. */
		success: true;
	};
	'departments.get': GustoDepartment;
	'departments.list': GustoDepartmentList;
	'departments.removePeople': GustoDepartment;
	'departments.update': GustoDepartment;
	'earningTypes.create': GustoEarningType;
	'earningTypes.deactivate': {
		/** Gusto accepted the call; it answered with no body. */
		success: true;
	};
	'earningTypes.list': GustoEarningTypeList;
	'earningTypes.update': GustoEarningType;
	'employeeBenefits.create': GustoEmployeeBenefit;
	'employeeBenefits.delete': {
		/** Gusto accepted the call; it answered with no body. */
		success: true;
	};
	'employeeBenefits.get': GustoEmployeeBenefit;
	'employeeBenefits.list': Array<GustoEmployeeBenefit>;
	'employeeBenefits.update': GustoEmployeeBenefit;
	'employees.create': GustoEmployee;
	'employees.delete': {
		/** Gusto accepted the call; it answered with no body. */
		success: true;
	};
	'employees.get': GustoEmployeeShow;
	'employees.getEmploymentHistory': GustoEmploymentHistoryList;
	'employees.list': GustoShowEmployees;
	'employees.listCustomFields': GustoEmployeeCustomFieldList;
	'employees.listTimeOffActivities': GustoTimeOffActivityList;
	'employees.update': GustoEmployee;
	'garnishments.create': GustoGarnishment;
	'garnishments.get': GustoGarnishment;
	'garnishments.getChildSupportData': GustoChildSupportData;
	'garnishments.list': Array<GustoGarnishment>;
	'garnishments.update': GustoGarnishment;
	'homeAddresses.create': GustoEmployeeAddress;
	'homeAddresses.delete': {
		/** Gusto accepted the call; it answered with no body. */
		success: true;
	};
	'homeAddresses.get': GustoEmployeeAddress;
	'homeAddresses.list': GustoEmployeeAddressList;
	'homeAddresses.update': GustoEmployeeAddress;
	'locations.create': GustoLocation;
	'locations.get': GustoLocation;
	'locations.list': GustoCompanyLocationsList;
	'locations.listMinimumWages': GustoMinimumWageList;
	'locations.update': GustoLocation;
	'notifications.list': GustoNotificationsList;
	'payPeriods.list': Array<GustoPayPeriod>;
	'payPeriods.listUnprocessedTermination': Array<GustoUnprocessedTerminationPayPeriod>;
	'paySchedules.get': GustoPayScheduleShow;
	'paySchedules.list': GustoPayScheduleShowResponse;
	'paySchedules.listAssignments': GustoPayScheduleAssignment;
	'payrollSyncs.create': GustoPayrollSync;
	'payrollSyncs.get': GustoPayrollSync;
	'payrolls.calculateAccruingTimeOff': GustoPayrollCalculateAccruingTimeOffHoursResponse;
	'payrolls.get': GustoPayrollShow;
	'payrolls.list': GustoPayrollList;
	'payrolls.listBlockers': Array<GustoPayrollBlocker>;
	'payrolls.prepare': GustoPayrollPrepared;
	'payrolls.update': GustoPayrollPrepared;
	'recurringReimbursements.create': GustoRecurringReimbursement;
	'recurringReimbursements.delete': {
		/** Gusto accepted the call; it answered with no body. */
		success: true;
	};
	'recurringReimbursements.get': GustoRecurringReimbursement;
	'recurringReimbursements.list': GustoRecurringReimbursementList;
	'recurringReimbursements.update': GustoRecurringReimbursement;
	'rehires.create': GustoRehire;
	'rehires.delete': {
		/** Gusto accepted the call; it answered with no body. */
		success: true;
	};
	'rehires.get':
		| GustoRehire
		| {
				/** Gusto accepted the call; it answered with no body. */ success: true;
		  };
	'rehires.update': GustoRehire;
	'reports.createGeneralLedger': GustoGeneralLedgerReport;
	'reports.get': GustoReport;
	'salaryEstimates.accept': GustoSalaryEstimate;
	'salaryEstimates.create': GustoSalaryEstimate;
	'salaryEstimates.get': GustoSalaryEstimate;
	'salaryEstimates.update': GustoSalaryEstimate;
	'section603Statuses.create': GustoEmployeeSection603HighEarnerStatus;
	'section603Statuses.get': GustoEmployeeSection603HighEarnerStatus;
	'section603Statuses.list': GustoEmployeeSection603HighEarnerStatusList;
	'section603Statuses.update': GustoEmployeeSection603HighEarnerStatus;
	'terminations.create': GustoTermination;
	'terminations.delete': {
		/** Gusto accepted the call; it answered with no body. */
		success: true;
	};
	'terminations.get': GustoTermination;
	'terminations.list': Array<GustoTermination>;
	'terminations.update': GustoTermination;
	'timeOffPolicies.addEmployees': GustoTimeOffPolicy;
	'timeOffPolicies.get': GustoTimeOffPolicy;
	'timeOffPolicies.list': Array<GustoTimeOffPolicy>;
	'timeOffRequests.list': GustoTimeOffRequestList;
	'timeSheetBatches.create': GustoTimeSheetsBatch;
	'timeSheetBatches.get': GustoTimeSheetsBatch;
	'timeSheets.create': GustoTimeSheet;
	'timeSheets.delete': {
		/** Gusto accepted the call; it answered with no body. */
		success: true;
	};
	'timeSheets.get': GustoTimeSheet;
	'timeSheets.list': Array<GustoTimeSheet>;
	'timeSheets.update': GustoTimeSheet;
	'tokenInfo.get': GustoTokenInfo;
	'workAddresses.create': GustoEmployeeWorkAddress;
	'workAddresses.delete': {
		/** Gusto accepted the call; it answered with no body. */
		success: true;
	};
	'workAddresses.get': GustoEmployeeWorkAddress;
	'workAddresses.list': GustoEmployeeWorkAddressesList;
	'workAddresses.update': GustoEmployeeWorkAddress;
	'ytdBenefitAmounts.create': {
		/** Gusto accepted the call; it answered with no body. */
		success: true;
	};
	'ytdBenefitAmounts.list': Array<GustoYtdBenefitAmountsFromDifferentCompany>;
};
