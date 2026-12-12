// Generated from Dayforce's OpenAPI spec (https://help.dayforce.com/r/documents/Dayforce-RESTful-Web-Services-Developer-Guide,
// fetched 2026-12-12); dayforce-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type DayforceJsonValue =
	| null
	| boolean
	| number
	| string
	| DayforceJsonValue[]
	| { [key: string]: DayforceJsonValue | undefined };

export const DAYFORCE_OPERATION_IDS = [
	'contactInformationTypes.get',
	'contactInformationTypes.list',
	'departments.create',
	'departments.get',
	'departments.list',
	'departments.update',
	'employees.create',
	'employees.get',
	'employees.list',
	'employees.update',
	'employmentStatusReasons.get',
	'employmentStatusReasons.list',
	'employmentStatuses.get',
	'employmentStatuses.list',
	'jobs.create',
	'jobs.get',
	'jobs.list',
	'jobs.update',
	'orgUnits.create',
	'orgUnits.get',
	'orgUnits.list',
	'orgUnits.update',
	'payTypes.get',
	'payTypes.list',
	'positions.create',
	'positions.get',
	'positions.list',
	'positions.update',
] as const;

export type DayforceOperationId = (typeof DAYFORCE_OPERATION_IDS)[number];

export type DayforceOperationInputs = {
	'contactInformationTypes.get': {
		xrefCode: string;
	};
	'contactInformationTypes.list': Record<string, never>;
	'departments.create': {
		isValidateOnly?: boolean;
		data: {
			[field: string]: DayforceJsonValue | undefined;
			XRefCode: string;
			ShortName?: string;
			LongName?: string;
		};
	};
	'departments.get': {
		xrefCode: string;
	};
	'departments.list': Record<string, never>;
	'departments.update': {
		xrefCode: string;
		isValidateOnly?: boolean;
		data: {
			[field: string]: DayforceJsonValue | undefined;
			XRefCode?: string;
			ShortName?: string;
			LongName?: string;
		};
	};
	'employees.create': {
		isValidateOnly?: boolean;
		data: {
			[field: string]: DayforceJsonValue | undefined;
			XRefCode: string;
			ShortName?: string;
			LongName?: string;
			FirstName?: string;
			LastName?: string;
			DisplayName?: string;
			CommonName?: string;
			MiddleName?: string;
			PreferredLastName?: string;
			EmployeeNumber?: string;
		};
	};
	'employees.get': {
		xrefCode: string;
		ContextDate?: string;
		expand?: Array<string>;
		ContextDateRangeFrom?: string;
		ContextDateRangeTo?: string;
	};
	'employees.list': {
		/** Pass the previous response’s Paging.Next with no other list filters. An empty value marks the last page. */
		nextPage?: string;
		ContextDate?: string;
		DepartmentXRefCode?: string;
		EmployeeNumber?: string;
		EmploymentStatusXRefCode?: string;
		FilterHireStartDate?: string;
		FilterHireEndDate?: string;
		FilterOriginalHireStartDate?: string;
		FilterOriginalHireEndDate?: string;
		FilterTerminationStartDate?: string;
		FilterTerminationEndDate?: string;
		FilterUpdatedStartDate?: string;
		FilterUpdatedEndDate?: string;
		JobXRefCode?: string;
		OrgUnitXRefCode?: string;
		PayClassXRefCode?: string;
		PayGroupXRefCode?: string;
		PayPolicyXRefCode?: string;
		PayTypeXRefCode?: string;
		PositionXRefCode?: string;
	};
	'employees.update': {
		xrefCode: string;
		isValidateOnly?: boolean;
		data: {
			[field: string]: DayforceJsonValue | undefined;
			XRefCode?: string;
			ShortName?: string;
			LongName?: string;
			FirstName?: string;
			LastName?: string;
			DisplayName?: string;
			CommonName?: string;
			MiddleName?: string;
			PreferredLastName?: string;
			EmployeeNumber?: string;
		};
	};
	'employmentStatusReasons.get': {
		xrefCode: string;
	};
	'employmentStatusReasons.list': Record<string, never>;
	'employmentStatuses.get': {
		xrefCode: string;
	};
	'employmentStatuses.list': Record<string, never>;
	'jobs.create': {
		isValidateOnly?: boolean;
		data: {
			[field: string]: DayforceJsonValue | undefined;
			XRefCode: string;
			ShortName?: string;
			LongName?: string;
		};
	};
	'jobs.get': {
		xrefCode: string;
	};
	'jobs.list': Record<string, never>;
	'jobs.update': {
		xrefCode: string;
		isValidateOnly?: boolean;
		data: {
			[field: string]: DayforceJsonValue | undefined;
			XRefCode?: string;
			ShortName?: string;
			LongName?: string;
		};
	};
	'orgUnits.create': {
		isValidateOnly?: boolean;
		data: {
			[field: string]: DayforceJsonValue | undefined;
			XRefCode: string;
			ShortName?: string;
			LongName?: string;
		};
	};
	'orgUnits.get': {
		xrefCode: string;
		ContextDate?: string;
		expand?: Array<string>;
		includeChildOrgUnits?: boolean;
	};
	'orgUnits.list': Record<string, never>;
	'orgUnits.update': {
		xrefCode: string;
		isValidateOnly?: boolean;
		data: {
			[field: string]: DayforceJsonValue | undefined;
			XRefCode?: string;
			ShortName?: string;
			LongName?: string;
		};
	};
	'payTypes.get': {
		xrefCode: string;
	};
	'payTypes.list': Record<string, never>;
	'positions.create': {
		isValidateOnly?: boolean;
		data: {
			[field: string]: DayforceJsonValue | undefined;
			XRefCode: string;
			ShortName?: string;
			LongName?: string;
		};
	};
	'positions.get': {
		xrefCode: string;
		ContextDate?: string;
		expand?: Array<string>;
	};
	'positions.list': Record<string, never>;
	'positions.update': {
		xrefCode: string;
		isValidateOnly?: boolean;
		data: {
			[field: string]: DayforceJsonValue | undefined;
			XRefCode?: string;
			ShortName?: string;
			LongName?: string;
		};
	};
};

export type DayforceOperationOutputs = {
	'contactInformationTypes.get': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
		} | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'contactInformationTypes.list': {
		/** Pass the previous response’s Paging.Next with no other list filters. An empty value marks the last page. */
		nextPage?: string;
		Data?: Array<{
			XRefCode?: string | null;
		}> | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'departments.create': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
		} | null;
		ProcessResults?: Array<{
			Level?: string | null;
		}> | null;
		processResults?: Array<{
			Level?: string | null;
		}> | null;
	};
	'departments.get': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
		} | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'departments.list': {
		/** Pass the previous response’s Paging.Next with no other list filters. An empty value marks the last page. */
		nextPage?: string;
		Data?: Array<{
			XRefCode?: string | null;
		}> | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'departments.update': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
		} | null;
		ProcessResults?: Array<{
			Level?: string | null;
		}> | null;
		processResults?: Array<{
			Level?: string | null;
		}> | null;
	};
	'employees.create': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
			FirstName?: string | null;
			LastName?: string | null;
			DisplayName?: string | null;
			CommonName?: string | null;
			MiddleName?: string | null;
			PreferredLastName?: string | null;
			EmployeeNumber?: string | null;
		} | null;
		ProcessResults?: Array<{
			Level?: string | null;
		}> | null;
		processResults?: Array<{
			Level?: string | null;
		}> | null;
	};
	'employees.get': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
			FirstName?: string | null;
			LastName?: string | null;
			DisplayName?: string | null;
			CommonName?: string | null;
			MiddleName?: string | null;
			PreferredLastName?: string | null;
			EmployeeNumber?: string | null;
		} | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'employees.list': {
		Data?: Array<{
			XRefCode?: string | null;
		}> | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'employees.update': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
			FirstName?: string | null;
			LastName?: string | null;
			DisplayName?: string | null;
			CommonName?: string | null;
			MiddleName?: string | null;
			PreferredLastName?: string | null;
			EmployeeNumber?: string | null;
		} | null;
		ProcessResults?: Array<{
			Level?: string | null;
		}> | null;
		processResults?: Array<{
			Level?: string | null;
		}> | null;
	};
	'employmentStatusReasons.get': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
		} | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'employmentStatusReasons.list': {
		/** Pass the previous response’s Paging.Next with no other list filters. An empty value marks the last page. */
		nextPage?: string;
		Data?: Array<{
			XRefCode?: string | null;
		}> | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'employmentStatuses.get': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
		} | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'employmentStatuses.list': {
		/** Pass the previous response’s Paging.Next with no other list filters. An empty value marks the last page. */
		nextPage?: string;
		Data?: Array<{
			XRefCode?: string | null;
		}> | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'jobs.create': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
		} | null;
		ProcessResults?: Array<{
			Level?: string | null;
		}> | null;
		processResults?: Array<{
			Level?: string | null;
		}> | null;
	};
	'jobs.get': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
		} | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'jobs.list': {
		/** Pass the previous response’s Paging.Next with no other list filters. An empty value marks the last page. */
		nextPage?: string;
		Data?: Array<{
			XRefCode?: string | null;
		}> | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'jobs.update': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
		} | null;
		ProcessResults?: Array<{
			Level?: string | null;
		}> | null;
		processResults?: Array<{
			Level?: string | null;
		}> | null;
	};
	'orgUnits.create': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
		} | null;
		ProcessResults?: Array<{
			Level?: string | null;
		}> | null;
		processResults?: Array<{
			Level?: string | null;
		}> | null;
	};
	'orgUnits.get': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
		} | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'orgUnits.list': {
		/** Pass the previous response’s Paging.Next with no other list filters. An empty value marks the last page. */
		nextPage?: string;
		Data?: Array<{
			XRefCode?: string | null;
		}> | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'orgUnits.update': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
		} | null;
		ProcessResults?: Array<{
			Level?: string | null;
		}> | null;
		processResults?: Array<{
			Level?: string | null;
		}> | null;
	};
	'payTypes.get': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
		} | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'payTypes.list': {
		/** Pass the previous response’s Paging.Next with no other list filters. An empty value marks the last page. */
		nextPage?: string;
		Data?: Array<{
			XRefCode?: string | null;
		}> | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'positions.create': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
		} | null;
		ProcessResults?: Array<{
			Level?: string | null;
		}> | null;
		processResults?: Array<{
			Level?: string | null;
		}> | null;
	};
	'positions.get': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
		} | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'positions.list': {
		/** Pass the previous response’s Paging.Next with no other list filters. An empty value marks the last page. */
		nextPage?: string;
		Data?: Array<{
			XRefCode?: string | null;
		}> | null;
		Paging?: {
			Next?: string | null;
		} | null;
	};
	'positions.update': {
		Data?: {
			XRefCode?: string | null;
			ShortName?: string | null;
			LongName?: string | null;
		} | null;
		ProcessResults?: Array<{
			Level?: string | null;
		}> | null;
		processResults?: Array<{
			Level?: string | null;
		}> | null;
	};
};
