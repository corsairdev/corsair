// Generated from Humaans's OpenAPI spec (https://docs.humaans.io/api/,
// fetched 2026-12-12); humaans-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type HumaansJsonValue =
	| null
	| boolean
	| number
	| string
	| HumaansJsonValue[]
	| { [key: string]: HumaansJsonValue | undefined };

export const HUMAANS_OPERATION_IDS = [
	'bankAccounts.create',
	'bankAccounts.delete',
	'bankAccounts.get',
	'bankAccounts.list',
	'bankAccounts.update',
	'companies.get',
	'companies.list',
	'companies.update',
	'compensationTypes.get',
	'compensationTypes.list',
	'compensations.create',
	'compensations.delete',
	'compensations.get',
	'compensations.list',
	'compensations.update',
	'contractTypes.create',
	'contractTypes.delete',
	'contractTypes.get',
	'contractTypes.list',
	'contractTypes.update',
	'customFields.create',
	'customFields.delete',
	'customFields.get',
	'customFields.list',
	'customFields.update',
	'customValues.create',
	'customValues.delete',
	'customValues.get',
	'customValues.list',
	'customValues.update',
	'dataExports.delete',
	'documentTypes.create',
	'documentTypes.delete',
	'documentTypes.list',
	'documentTypes.update',
	'documents.create',
	'documents.delete',
	'documents.get',
	'documents.list',
	'documents.update',
	'emergencyContacts.create',
	'emergencyContacts.delete',
	'emergencyContacts.get',
	'emergencyContacts.list',
	'emergencyContacts.update',
	'employmentTerms.create',
	'employmentTerms.delete',
	'employmentTerms.get',
	'employmentTerms.list',
	'employmentTerms.update',
	'equipment.create',
	'equipment.delete',
	'equipment.get',
	'equipment.list',
	'equipment.update',
	'equipmentNames.list',
	'equipmentTypes.list',
	'identityDocumentTypes.list',
	'identityDocuments.create',
	'identityDocuments.delete',
	'identityDocuments.get',
	'identityDocuments.list',
	'identityDocuments.update',
	'jobLibraryLevels.create',
	'jobLibraryLevels.delete',
	'jobLibraryLevels.get',
	'jobLibraryLevels.list',
	'jobLibraryLevels.update',
	'jobLibraryProfiles.create',
	'jobLibraryProfiles.delete',
	'jobLibraryProfiles.get',
	'jobLibraryProfiles.list',
	'jobLibraryProfiles.update',
	'jobLibraryRoles.create',
	'jobLibraryRoles.delete',
	'jobLibraryRoles.get',
	'jobLibraryRoles.list',
	'jobLibraryRoles.update',
	'jobRoles.create',
	'jobRoles.delete',
	'jobRoles.get',
	'jobRoles.list',
	'jobRoles.update',
	'leavingReasons.create',
	'leavingReasons.delete',
	'leavingReasons.get',
	'leavingReasons.list',
	'leavingReasons.update',
	'locations.create',
	'locations.delete',
	'locations.get',
	'locations.list',
	'locations.update',
	'me.list',
	'orgHierarchies.get',
	'orgHierarchies.list',
	'orgUnitAssignments.get',
	'orgUnitAssignments.list',
	'orgUnits.get',
	'orgUnits.list',
	'people.create',
	'people.delete',
	'people.get',
	'people.list',
	'people.update',
	'performanceCycleInstances.get',
	'performanceCycleInstances.list',
	'performanceCycleReviewTemplates.get',
	'performanceCycleReviewTemplates.list',
	'performanceCycleReviews.get',
	'performanceCycleReviews.list',
	'performanceCycles.get',
	'performanceCycles.list',
	'publicHolidayCalendarDays.create',
	'publicHolidayCalendarDays.delete',
	'publicHolidayCalendarDays.get',
	'publicHolidayCalendarDays.list',
	'publicHolidayCalendarDays.update',
	'publicHolidayCalendars.list',
	'publicHolidays.list',
	'spaces.create',
	'spaces.delete',
	'spaces.get',
	'spaces.list',
	'spaces.update',
	'timeAway.create',
	'timeAway.delete',
	'timeAway.get',
	'timeAway.list',
	'timeAway.update',
	'timeAwayAdjustments.create',
	'timeAwayAdjustments.delete',
	'timeAwayAdjustments.get',
	'timeAwayAdjustments.list',
	'timeAwayAdjustments.update',
	'timeAwayAllocations.create',
	'timeAwayAllocations.delete',
	'timeAwayAllocations.get',
	'timeAwayAllocations.list',
	'timeAwayAllocations.update',
	'timeAwayPeriods.list',
	'timeAwayPolicies.create',
	'timeAwayPolicies.delete',
	'timeAwayPolicies.get',
	'timeAwayPolicies.list',
	'timeAwayPolicies.update',
	'timeAwayTypes.create',
	'timeAwayTypes.delete',
	'timeAwayTypes.get',
	'timeAwayTypes.list',
	'timeAwayTypes.update',
	'timesheetEntries.create',
	'timesheetEntries.delete',
	'timesheetEntries.get',
	'timesheetEntries.list',
	'timesheetEntries.update',
	'timesheetSubmissions.create',
	'timesheetSubmissions.delete',
	'timesheetSubmissions.get',
	'timesheetSubmissions.list',
	'timesheetSubmissions.update',
	'tokenInfo.get',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
	'workingPatternAllocations.create',
	'workingPatternAllocations.delete',
	'workingPatternAllocations.get',
	'workingPatternAllocations.list',
	'workingPatternAllocations.update',
	'workingPatterns.create',
	'workingPatterns.delete',
	'workingPatterns.get',
	'workingPatterns.list',
	'workingPatterns.update',
] as const;

export type HumaansOperationId = (typeof HUMAANS_OPERATION_IDS)[number];

export type HumaansOperationInputs = {
	'bankAccounts.create': {
		/** ID of the person that this object is associated to. */
		personId: string;
		/** The name of the bank. */
		bankName?: string | null;
		/** The name on the bank account. */
		nameOnAccount?: string | null;
		/** Bank account number. */
		accountNumber?: string | null;
		/** The swift code of the bank account if relevant. */
		swiftCode?: string | null;
		/** The sort code of the bank account if relevant. */
		sortCode?: string | null;
		/** The routing number of the bank account if relevant. */
		routingNumber?: string | null;
	};
	'bankAccounts.delete': {
		id: string;
	};
	'bankAccounts.get': {
		id: string;
	};
	'bankAccounts.list': {
		/** The person to filter queries by. */
		personId?:
			| string
			| {
					$in?: Array<string>;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'bankAccounts.update': {
		id: string;
		/** The name of the bank. */
		bankName?: string | null;
		/** The name on the bank account. */
		nameOnAccount?: string | null;
		/** Bank account number. */
		accountNumber?: string | null;
		/** The swift code of the bank account if relevant. */
		swiftCode?: string | null;
		/** The sort code of the bank account if relevant. */
		sortCode?: string | null;
		/** The routing number of the bank account if relevant. */
		routingNumber?: string | null;
	};
	'companies.get': {
		id: string;
	};
	'companies.list': {
		/** Filter companies by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter companies by updated at date. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'companies.update': {
		id: string;
		/** Company name. */
		name?: string;
	};
	'compensationTypes.get': {
		id: string;
	};
	'compensationTypes.list': {
		/** Filter compensation types by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'compensations.create': {
		/** ID of the person that this object is associated to. */
		personId: string;
		/** ID of the Compensation type this compensation is related to. */
		compensationTypeId: string;
		/** Compensation amount, can be a number (e.g. 70000 or 8.5), or a percentage (e.g. 12.5%). The fraction should be separated with a dot. Only compensations of a custom compensation type can be negative (e.g. -500). Exceptionally, this is #N/A — which does not match the format above — on a… */
		amount: string;
		/** Currency in 3 letter format (ISO 4217), e.g. EUR, USD, GBP, BTC. */
		currency?: string | null;
		/** An optional note about this particular compensation entry. */
		note?: string | null;
		/** The date when this compensation took effect. Can be a past or future date. */
		effectiveDate: string;
		/** Compensations of type bonus , commission and custom can have an endDate to indicate they are no longer in effect. */
		endDate?: string | null;
		/** Compensations of type bonus , commission and custom can have an endDate to indicate they are no longer in effect. In that case, the endReason can be used to indicate why the compensation was ended. */
		endReason?: string | null;
		/** The period over which this compensation amount is paid. One of annual, biannual, quarterly, monthly, semimonthly, biweekly, weekly, daily, hourly, fixed, sale. Always null for compensations of a computed type. */
		period: string;
	};
	'compensations.delete': {
		id: string;
	};
	'compensations.get': {
		id: string;
	};
	'compensations.list': {
		/** ID of the Compensation type this compensation is related to. */
		compensationTypeId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** The person to filter queries by. */
		personId?:
			| string
			| {
					$in?: Array<string>;
			  };
		/** Filter compensations by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Filter the list of compensations to only one of each type per employee, finding the compensation of each type that was in effect on the provided date. Cannot be combined with $includeDeleted . */
		$asOf?: string;
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			effectiveDate?: number;
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'compensations.update': {
		id: string;
		/** ID of the Compensation type this compensation is related to. */
		compensationTypeId?: string;
		/** Compensation amount, can be a number (e.g. 70000 or 8.5), or a percentage (e.g. 12.5%). The fraction should be separated with a dot. Only compensations of a custom compensation type can be negative (e.g. -500). Exceptionally, this is #N/A — which does not match the format above — on a… */
		amount?: string;
		/** Currency in 3 letter format (ISO 4217), e.g. EUR, USD, GBP, BTC. */
		currency?: string | null;
		/** An optional note about this particular compensation entry. */
		note?: string | null;
		/** The date when this compensation took effect. Can be a past or future date. */
		effectiveDate?: string;
		/** Compensations of type bonus , commission and custom can have an endDate to indicate they are no longer in effect. */
		endDate?: string | null;
		/** Compensations of type bonus , commission and custom can have an endDate to indicate they are no longer in effect. In that case, the endReason can be used to indicate why the compensation was ended. */
		endReason?: string | null;
		/** The period over which this compensation amount is paid. One of annual, biannual, quarterly, monthly, semimonthly, biweekly, weekly, daily, hourly, fixed, sale. Always null for compensations of a computed type. */
		period?: string;
	};
	'contractTypes.create': {
		/** The contract type label. */
		label: string;
		/** The employment types this contract type can be used for. Each is one of employee or contractor . */
		employmentTypes: Array<string>;
	};
	'contractTypes.delete': {
		id: string;
	};
	'contractTypes.get': {
		id: string;
	};
	'contractTypes.list': {
		id?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter contract types that can be used for this employment type. */
		employmentType?: string;
		/** Filter contract types by label. */
		label?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			createdAt?: number;
			label?: number;
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'contractTypes.update': {
		id: string;
		/** The contract type label. */
		label?: string;
		/** The employment types this contract type can be used for. Each is one of employee or contractor . */
		employmentTypes?: Array<string>;
		/** Whether the contract type is archived. */
		isArchived?: boolean;
	};
	'customFields.create': {
		/** The name of the custom field. */
		name: string;
		/** The profile section where the custom field will appear in. One of basics , health , diversity , banking , equipment , social , employment , jobRole , employmentTerms , compensation , offboarding */
		section: string;
		/** The ID of the resource this field belongs. This is an ID of a compensation type in the case where section is compensation */
		resourceId?: string | null;
		/** Custom field type. One of text , longText , select , multiSelect , link , date , person . If section is diversity , this is limited to text , select , multiSelect */
		type: string;
		/** Extra configuration for the custom field, differs based on the type. For fields of type text the options are { "autocomplete": boolean } , and for fields of type select the options are { "choices": string[] } */
		config?: Record<string, HumaansJsonValue>;
	};
	'customFields.delete': {
		id: string;
	};
	'customFields.get': {
		id: string;
	};
	'customFields.list': {
		id?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** The profile section where the custom field will appear in. One of basics , health , diversity , banking , equipment , social , employment , jobRole , employmentTerms , compensation , offboarding */
		section?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Custom field type. One of text , longText , select , multiSelect , link , date , person . If section is diversity , this is limited to text , select , multiSelect */
		type?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'customFields.update': {
		id: string;
		/** The name of the custom field. */
		name?: string;
		/** Extra configuration for the custom field, differs based on the type. For fields of type text the options are { "autocomplete": boolean } , and for fields of type select the options are { "choices": string[] } */
		config?: Record<string, HumaansJsonValue>;
	};
	'customValues.create': {
		/** The value of the custom field. If customField.type is text , longText , or select this should be a string . If customField.type is multiSelect this should be an array of string . If customField.type is date this should be a string formatted as a date . If customField.type is person this should… */
		value: (string | Array<string>) | null;
		/** ID of the person that this object is associated to. */
		personId: string;
		/** The ID of the custom field this value is for. */
		customFieldId: string;
		/** The ID of the resource this field belongs to in case it is a subresource of a person. This is an ID of a Bank account in case section is banking . It’s an ID of an Equipment in case section is equipment , a Job role in case section is jobRole , and an Employment terms entry in case section is… */
		resourceId?: string | null;
	};
	'customValues.delete': {
		id: string;
	};
	'customValues.get': {
		id: string;
	};
	'customValues.list': {
		/** The custom field to filter queries by. */
		customFieldId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** The person to filter queries by. */
		personId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** The ID of the resource this field belongs to in case it is a subresource of a person. This is an ID of a Bank account in case section is banking . It’s an ID of an Equipment in case section is equipment , a Job role in case section is jobRole , and an Employment terms entry in case section is… */
		resourceId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter custom values by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$or?: Array<{
			resourceId?:
				| string
				| {
						$eq?: string;
						$ne?: string;
						$in?: Array<string>;
						$nin?: Array<string>;
				  };
		}>;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'customValues.update': {
		id: string;
		/** The value of the custom field. If customField.type is text , longText , or select this should be a string . If customField.type is multiSelect this should be an array of string . If customField.type is date this should be a string formatted as a date . If customField.type is person this should… */
		value?: (string | Array<string>) | null;
	};
	'dataExports.delete': {
		id: string;
	};
	'documentTypes.create': {
		/** The label of the document type. Types are used to organise the documents and to restrict access. Document permissions found in the Admin area can be used to set access level for each document type. */
		name: string;
	};
	'documentTypes.delete': {
		id: string;
	};
	'documentTypes.list': {
		/** Filter document types by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'documentTypes.update': {
		id: string;
		/** The label of the document type. Types are used to organise the documents and to restrict access. Document permissions found in the Admin area can be used to set access level for each document type. */
		name: string;
	};
	'documents.create': {
		/** ID of the person that this object is associated to. */
		personId?: string | null;
		/** The name of the document */
		name: string;
		/** The ID of the document type. */
		documentTypeId?: string | null;
		/** Documents must have either a link or a file attached. */
		link?: string | null;
		/** Documents must have either a link or a file attached. */
		fileId?: string | null;
		/** The date when the document was issued. */
		issueDate?: string;
		/** The document type. */
		type?: string;
	};
	'documents.delete': {
		id: string;
	};
	'documents.get': {
		id: string;
	};
	'documents.list': {
		/** ID of the person that this object is associated to. Pass null or no value for company documents only (personId is null). Use personId[$ne]=null for personal docs only, personId[$in][]=id for multiple. */
		personId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter documents by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		/** Filter by multiple conditions. */
		$or?: Array<{
			/** Useful for fetching personal documents for a single person and company wide documents at the same time. E.g. GET /api/documents?$or[0][personId]=j5nMguwlw&$or[1][personId]= */
			personId?: string | '';
		}>;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'documents.update': {
		id: string;
		/** The name of the document */
		name?: string;
		/** The ID of the document type. */
		documentTypeId?: string | null;
		/** The date when the document was issued. */
		issueDate?: string;
		/** The document type. */
		type?: string;
		link?: string | null;
	};
	'emergencyContacts.create': {
		/** The name of the emergency contact. */
		name?: string | null;
		/** The email of the emergency contact. */
		email?: string | null;
		/** The phone number of the emergency contact. */
		phoneNumber?: string | null;
		/** The relationship of the emergency contact to the employee. */
		relationship?: string | null;
		/** ID of the person that this object is associated to. */
		personId: string;
		/** Indicates the primary emergency contact. Only one emergency can be primary. */
		isPrimary: boolean;
	};
	'emergencyContacts.delete': {
		id: string;
	};
	'emergencyContacts.get': {
		id: string;
	};
	'emergencyContacts.list': {
		/** Indicates the primary emergency contact. Only one emergency can be primary. */
		isPrimary?: boolean;
		/** The person to filter queries by. */
		personId?:
			| string
			| {
					$in?: Array<string>;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'emergencyContacts.update': {
		id: string;
		/** The name of the emergency contact. */
		name?: string | null;
		/** The email of the emergency contact. */
		email?: string | null;
		/** The phone number of the emergency contact. */
		phoneNumber?: string | null;
		/** The relationship of the emergency contact to the employee. */
		relationship?: string | null;
	};
	'employmentTerms.create': {
		/** ID of the person that this object is associated to. */
		personId: string;
		/** Where the person works. One of onsite , which requires locationId , or remote , which requires remoteCity and remoteCountryCode . */
		workArrangement?: string;
		/** The date these terms take effect. Can be a past or future date, but not before the person’s employment start date. */
		effectiveDate: string;
		/** How the person is employed. One of employee or contractor . */
		employmentType?: string | null;
		/** The ID of the contract type. It must not be archived, and it must allow this employmentType . */
		contractTypeId?: string | null;
		/** The ID of the location the person works at. Required when workArrangement is onsite , and optional when it is remote . */
		locationId?: string | null;
		/** When workArrangement is remote , the address the person works from. */
		remoteAddress?: string | null;
		/** When workArrangement is remote , the postcode the person works from. */
		remotePostcode?: string | null;
		/** When workArrangement is remote , the city the person works from. */
		remoteCity?: string | null;
		/** When workArrangement is remote , the state or province the person works from. */
		remoteState?: string | null;
		/** When workArrangement is remote , the country the person works from. Country code in ISO 3166-1 alpha-2 format, e.g. GB for United Kingdom. */
		remoteCountryCode?: string | null;
		/** An optional note about these employment terms. */
		note?: string | null;
		/** Custom values to set on this entry, for custom fields in the employmentTerms section. A null value clears the field. */
		customValues?: Array<{
			customFieldId: string;
			value: (string | Array<string>) | null;
		}>;
	};
	'employmentTerms.delete': {
		id: string;
	};
	'employmentTerms.get': {
		id: string;
	};
	'employmentTerms.list': {
		id?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** The ID of the contract type. It must not be archived, and it must allow this employmentType . */
		contractTypeId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter employment terms by effective date. Use effectiveDate[$gt] with today’s date to list only upcoming terms. */
		effectiveDate?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
					$gt?: string;
					$lt?: string;
					$gte?: string;
					$lte?: string;
			  };
		/** The person to filter queries by. */
		personId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Filter the list to at most one term per employee, finding the term that was in effect on the provided date. A person’s first term also covers the dates before its effective date. Cannot be combined with $includeDeleted . */
		$asOf?: string;
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			createdAt?: number;
			effectiveDate?: number;
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'employmentTerms.update': {
		id: string;
		/** Where the person works. One of onsite , which requires locationId , or remote , which requires remoteCity and remoteCountryCode . */
		workArrangement?: string;
		/** The date these terms take effect. Can be a past or future date, but not before the person’s employment start date. */
		effectiveDate?: string;
		/** How the person is employed. One of employee or contractor . */
		employmentType?: string | null;
		/** The ID of the contract type. It must not be archived, and it must allow this employmentType . */
		contractTypeId?: string | null;
		/** The ID of the location the person works at. Required when workArrangement is onsite , and optional when it is remote . */
		locationId?: string | null;
		/** When workArrangement is remote , the address the person works from. */
		remoteAddress?: string | null;
		/** When workArrangement is remote , the postcode the person works from. */
		remotePostcode?: string | null;
		/** When workArrangement is remote , the city the person works from. */
		remoteCity?: string | null;
		/** When workArrangement is remote , the state or province the person works from. */
		remoteState?: string | null;
		/** When workArrangement is remote , the country the person works from. Country code in ISO 3166-1 alpha-2 format, e.g. GB for United Kingdom. */
		remoteCountryCode?: string | null;
		/** An optional note about these employment terms. */
		note?: string | null;
		/** Custom values to set on this entry, for custom fields in the employmentTerms section. A null value clears the field. */
		customValues?: Array<{
			customFieldId: string;
			value: (string | Array<string>) | null;
		}>;
	};
	'equipment.create': {
		/** ID of the person that this object is associated to. */
		personId: string;
		/** The type of the equipment. */
		type: string;
		/** The name / model on the equipment. */
		name: string;
		/** The serial number. */
		serialNumber?: string | null;
		/** Cost, the fraction should be separated with a dot. */
		cost?: string | null;
		/** Currency in 3 letter format (ISO 4217), e.g. EUR, USD, GBP, BTC. */
		currency?: string | null;
		/** Any additional notes. */
		note?: string | null;
		/** A file attachment. */
		fileId?: string | null;
		/** The date when the equipment was issued. */
		issueDate: string;
		/** The date when the equipment was received by the employee, if different from issue date. */
		receiptDate?: string | null;
		/** The date when the equipment was collected from the employee. */
		collectionDate?: string | null;
	};
	'equipment.delete': {
		id: string;
	};
	'equipment.get': {
		id: string;
	};
	'equipment.list': {
		/** The person to filter queries by. */
		personId?: string;
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'equipment.update': {
		id: string;
		/** The type of the equipment. */
		type?: string;
		/** The name / model on the equipment. */
		name?: string;
		/** The serial number. */
		serialNumber?: string | null;
		/** Cost, the fraction should be separated with a dot. */
		cost?: string | null;
		/** Currency in 3 letter format (ISO 4217), e.g. EUR, USD, GBP, BTC. */
		currency?: string | null;
		/** Any additional notes. */
		note?: string | null;
		/** A file attachment. */
		fileId?: string | null;
		/** The date when the equipment was issued. */
		issueDate?: string;
		/** The date when the equipment was received by the employee, if different from issue date. */
		receiptDate?: string | null;
		/** The date when the equipment was collected from the employee. */
		collectionDate?: string | null;
	};
	'equipmentNames.list': {
		/** Filter the equipment names by equipment type. */
		type?: string;
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'equipmentTypes.list': {
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'identityDocumentTypes.list': {
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'identityDocuments.create': {
		/** ID of the person that this object is associated to. */
		personId: string;
		/** A type of the identity document. Typically set to Passport , Driving License , Passport or Visa , but can be set to any value. */
		type: string;
		/** The number of the identification document as specified on the document. */
		number?: string | null;
		/** Country of issue code in in ISO 3166-2 format, e.g. GB for United Kingdom. */
		countryCode?: string | null;
		/** Expiry date of the document. */
		expiryDate?: string | null;
		/** An optional note about the identity document. */
		note?: string | null;
		/** The ID of the file attached to this identity document. */
		fileId: string;
		/** The ID of the person that varified the legitimacy of this identity document. */
		verifiedBy?: string | null;
	};
	'identityDocuments.delete': {
		id: string;
	};
	'identityDocuments.get': {
		id: string;
	};
	'identityDocuments.list': {
		/** The person to filter queries by. */
		personId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter identity documents by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'identityDocuments.update': {
		id: string;
		/** A type of the identity document. Typically set to Passport , Driving License , Passport or Visa , but can be set to any value. */
		type?: string;
		/** The number of the identification document as specified on the document. */
		number?: string | null;
		/** Country of issue code in in ISO 3166-2 format, e.g. GB for United Kingdom. */
		countryCode?: string | null;
		/** Expiry date of the document. */
		expiryDate?: string | null;
		/** An optional note about the identity document. */
		note?: string | null;
		/** The ID of the file attached to this identity document. */
		fileId?: string;
		/** The ID of the person that varified the legitimacy of this identity document. */
		verifiedBy?: string | null;
	};
	'jobLibraryLevels.create': {
		/** The career track this level belongs to, e.g. “Professional”. */
		track: string;
		/** The name of the level, e.g. “Senior”. */
		name: string;
		/** A short code for the level, e.g. “L5” or “M3”. */
		code?: string | null;
		/** A company-wide grade shared across tracks. Levels in different tracks with the same grade are considered equivalent (e.g. “M1” and “L3”). */
		grade: number;
		/** Whether the level is active or archived . */
		status?: string;
	};
	'jobLibraryLevels.delete': {
		id: string;
	};
	'jobLibraryLevels.get': {
		id: string;
	};
	'jobLibraryLevels.list': {
		/** The ID of the level. */
		id?:
			| string
			| {
					$in?: Array<string>;
			  };
		/** Filter levels by status. */
		status?: string;
		/** Filter levels by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$select?: Array<string>;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'jobLibraryLevels.update': {
		id: string;
		/** The career track this level belongs to, e.g. “Professional”. */
		track?: string;
		/** The name of the level, e.g. “Senior”. */
		name?: string;
		/** A short code for the level, e.g. “L5” or “M3”. */
		code?: string | null;
		/** A company-wide grade shared across tracks. Levels in different tracks with the same grade are considered equivalent (e.g. “M1” and “L3”). */
		grade?: number;
		/** Whether the level is active or archived . */
		status?: string;
	};
	'jobLibraryProfiles.create': {
		/** The job library role this profile is based on. */
		jobLibraryRoleId: string;
		/** The job library level this profile is based on. */
		jobLibraryLevelId: string;
		/** Stable profile code. */
		code: string;
		/** Main display title shown in the directory. */
		jobTitle: string;
		/** Public/recruiting title. */
		externalTitle?: string | null;
		/** Optional profile description. */
		description?: string | null;
		/** Current status of the job profile. */
		status?: string;
	};
	'jobLibraryProfiles.delete': {
		id: string;
	};
	'jobLibraryProfiles.get': {
		id: string;
	};
	'jobLibraryProfiles.list': {
		/** The ID of the profile. */
		id?:
			| string
			| {
					$in?: Array<string>;
			  };
		/** The job library level this profile is based on. */
		jobLibraryLevelId?: string;
		/** The job library role this profile is based on. */
		jobLibraryRoleId?: string;
		/** Current status of the job profile. */
		status?: string;
		/** Filter profiles by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$select?: Array<string>;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'jobLibraryProfiles.update': {
		id: string;
		/** The job library role this profile is based on. */
		jobLibraryRoleId?: string;
		/** The job library level this profile is based on. */
		jobLibraryLevelId?: string;
		/** Stable profile code. */
		code?: string;
		/** Main display title shown in the directory. */
		jobTitle?: string;
		/** Public/recruiting title. */
		externalTitle?: string | null;
		/** Optional profile description. */
		description?: string | null;
		/** Current status of the job profile. */
		status?: string;
	};
	'jobLibraryRoles.create': {
		/** A stable code identifier for the role, e.g. “SWE”. */
		code: string;
		/** The name of the role, e.g. “Software Engineer”. */
		name: string;
		/** The job function this role belongs to, e.g. “Engineering”. */
		jobFunction: string;
		/** The job family this role belongs to, e.g. “Software Engineering”. */
		jobFamily: string;
		/** Whether the role is active or archived . */
		status?: string;
	};
	'jobLibraryRoles.delete': {
		id: string;
	};
	'jobLibraryRoles.get': {
		id: string;
	};
	'jobLibraryRoles.list': {
		/** The ID of the role. */
		id?:
			| string
			| {
					$in?: Array<string>;
			  };
		/** Filter roles by status. */
		status?: string;
		/** Filter roles by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$select?: Array<string>;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'jobLibraryRoles.update': {
		id: string;
		/** A stable code identifier for the role, e.g. “SWE”. */
		code?: string;
		/** The name of the role, e.g. “Software Engineer”. */
		name?: string;
		/** The job function this role belongs to, e.g. “Engineering”. */
		jobFunction?: string;
		/** The job family this role belongs to, e.g. “Software Engineering”. */
		jobFamily?: string;
		/** Whether the role is active or archived . */
		status?: string;
	};
	'jobRoles.create': {
		/** ID of the person that this object is associated to. */
		personId: string;
		/** Job title. */
		jobTitle: string;
		/** The name of the department. */
		department?: string | null;
		/** The date when this role took effect. Can be a past or future date. */
		effectiveDate: string;
		/** An optional note about this particular job role entry. */
		note?: string | null;
		/** The ID of the manager. */
		reportingTo?: string | null;
		/** The job library profile this role is linked to. */
		jobLibraryProfileId?: string | null;
		customValues?: Array<{
			customFieldId: string;
			value: string | Array<string>;
		}>;
	};
	'jobRoles.delete': {
		id: string;
	};
	'jobRoles.get': {
		id: string;
	};
	'jobRoles.list': {
		/** Filter job roles by department name, or null to find roles with no department. Each role is matched against the department in effect on $asOf, or on the role’s own effectiveDate when $asOf is omitted. Use with $asOf to get current roles in a department. */
		department?: string | '';
		/** Filter job roles by the date the role takes or took effect. Dates may be past or future. */
		effectiveDate?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** The person to filter queries by. */
		personId?:
			| string
			| {
					$in?: Array<string>;
			  };
		/** Filter job roles by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Filter the list to at most one role per employee, finding the job role that was in effect on the provided date. Cannot be combined with $includeDeleted . */
		$asOf?: string;
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			effectiveDate?: number;
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'jobRoles.update': {
		id: string;
		/** Job title. */
		jobTitle?: string;
		/** The name of the department. */
		department?: string | null;
		/** The date when this role took effect. Can be a past or future date. */
		effectiveDate?: string;
		/** An optional note about this particular job role entry. */
		note?: string | null;
		/** The ID of the manager. */
		reportingTo?: string | null;
		/** The job library profile this role is linked to. */
		jobLibraryProfileId?: string | null;
	};
	'leavingReasons.create': {
		/** The leaving reason label. */
		label: string;
		/** Whether leaving for this reason counts as voluntary turnover. */
		isVoluntary?: boolean;
	};
	'leavingReasons.delete': {
		id: string;
	};
	'leavingReasons.get': {
		id: string;
	};
	'leavingReasons.list': {
		id?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter leaving reasons by label. */
		label?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			createdAt?: number;
			label?: number;
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'leavingReasons.update': {
		id: string;
		/** The leaving reason label. */
		label?: string;
		/** Whether leaving for this reason counts as voluntary turnover. */
		isVoluntary?: boolean;
		/** Whether the leaving reason is archived. */
		isArchived?: boolean;
	};
	'locations.create': {
		/** A street address of the location. */
		address?: string | null;
		/** City. */
		city: string;
		/** State. */
		state?: string | null;
		/** Postcode. */
		postcode?: string | null;
		/** Country code in in ISO 3166-2 format, e.g. GB for United Kingdom. */
		countryCode: string;
		/** A label for this location that is used to refer to the location. */
		label?: string | null;
		/** A short unique code for this location, e.g. an identifier used in payroll or other external systems. */
		code?: string | null;
		/** The time away policy to be applied to everyone added to this location. Note: changing this will also update everyone that works at this location to a new policy. */
		timeAwayPolicyId?: string | null;
		/** When provided, time away policy changes will be effective from this date. */
		timeAwayPolicyEffectiveDate?: string | null;
		/** The working pattern to be applied to everyone added to this location. Note: changing this will also update everyone that works at this location to a new working pattern. */
		workingPatternId?: string | null;
		/** When provided, working pattern changes will be effective from this date. */
		workingPatternEffectiveDate?: string | null;
	};
	'locations.delete': {
		id: string;
	};
	'locations.get': {
		id: string;
	};
	'locations.list': {
		/** Filter locations by code. */
		code?:
			| string
			| {
					$in?: Array<string>;
			  };
		/** Filter locations by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'locations.update': {
		id: string;
		/** A street address of the location. */
		address?: string | null;
		/** City. */
		city?: string;
		/** State. */
		state?: string | null;
		/** Postcode. */
		postcode?: string | null;
		/** Country code in in ISO 3166-2 format, e.g. GB for United Kingdom. */
		countryCode?: string;
		/** A label for this location that is used to refer to the location. */
		label?: string | null;
		/** A short unique code for this location, e.g. an identifier used in payroll or other external systems. */
		code?: string | null;
		/** The time away policy to be applied to everyone added to this location. Note: changing this will also update everyone that works at this location to a new policy. */
		timeAwayPolicyId?: string | null;
		/** When provided, time away policy changes will be effective from this date. */
		timeAwayPolicyEffectiveDate?: string | null;
		/** The working pattern to be applied to everyone added to this location. Note: changing this will also update everyone that works at this location to a new working pattern. */
		workingPatternId?: string | null;
		/** When provided, working pattern changes will be effective from this date. */
		workingPatternEffectiveDate?: string | null;
		/** When true (default), changing the time away policy will also update existing employees at this location. Set to false to only affect new employees. */
		updateExistingPeopleTimeAwayPolicy?: boolean;
		/** When true (default), changing the working pattern will also update existing employees at this location. Set to false to only affect new employees. */
		updateExistingPeopleWorkingPattern?: boolean;
	};
	'me.list': Record<string, never>;
	'orgHierarchies.get': {
		id: string;
	};
	'orgHierarchies.list': {
		/** Restrict the hierarchies to archived hierarchies, or to hierarchies that are not archived. Both are returned when omitted. */
		isArchived?: boolean;
		/** Whether this is the primary hierarchy for the company. Exactly one hierarchy is primary. */
		isPrimary?: boolean;
		/** Filter by createdAt. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'orgUnitAssignments.get': {
		id: string;
	};
	'orgUnitAssignments.list': {
		/** The date when this assignment took effect. Can be a past or future date. */
		effectiveDate?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Restrict the assignments to only the primary ones, or only the non-primary ones. */
		isPrimaryAssignment?: boolean;
		/** Restrict the assignments to the company’s primary hierarchy, or to every hierarchy except it. Cannot be combined with orgHierarchyId . */
		isPrimaryHierarchy: boolean;
		/** The id of the hierarchy this assignment belongs to. */
		orgHierarchyId:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** The id of the org unit the person is assigned to. */
		orgUnitId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** The id of the person this assignment belongs to. */
		personId?:
			| string
			| {
					$in?: Array<string>;
			  };
		/** Filter by createdAt. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Restrict the assignments to those in effect on the given date. Cannot be combined with $includeDeleted . */
		$asOf?: string | '';
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			effectiveDate?: number;
			orgUnitId?: number;
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'orgUnits.get': {
		id: string;
	};
	'orgUnits.list': {
		id?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Restrict the units to archived units, or to units that are not archived. Both are returned when omitted. */
		isArchived?: boolean;
		/** Restrict the units to the company’s primary hierarchy, or to every hierarchy except it. Cannot be combined with orgHierarchyId . */
		isPrimaryHierarchy: boolean;
		/** Restrict the units to a single org hierarchy. Units in every hierarchy are returned when omitted. Cannot be combined with isPrimaryHierarchy . */
		orgHierarchyId: string;
		/** The id of org unit type this unit belongs to */
		orgUnitTypeId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Restrict the units to the direct children of the given org unit. Pass an empty value to return only the top level units. */
		parentId?: string | '';
		/** Filter by createdAt. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'people.create': {
		/** First name. */
		firstName: string;
		/** Middle name. */
		middleName?: string | null;
		/** Last name. */
		lastName: string;
		/** Preferred first name that the person goes by. This will be shown in Humaans instead of the first name if set. */
		preferredName?: string | null;
		/** Preferred pronouns that the person goes by */
		pronouns?: string | null;
		/** The work email of the person. The email they use to log in. */
		email: string;
		/** Personal email of the person. */
		personalEmail?: string | null;
		/** Work phone number of the person. */
		phoneNumber?: string | null;
		/** Personal phone number of the person. */
		personalPhoneNumber?: string | null;
		/** Person’s gender. It’s a free form field, any value is allowed. */
		gender?: string | null;
		/** Person’s date of birth. Only disclosed to users with owner , admin and finance roles. */
		birthday?: string | null;
		/** Whether this person has opted out from birthday announcements. */
		isBirthdayHidden?: boolean;
		/** ID of the profile picture file. */
		profilePhotoId?: string | null;
		/** Nationality. */
		nationality?: string | null;
		/** Nationalities. */
		nationalities?: Array<string> | null;
		/** Spoken languages. */
		spokenLanguages?: Array<string> | null;
		/** Dietary preference. One of: No preference, Pescetarian, Vegetarian, Vegan, Halal, Jain, Kosher, Diabetic. */
		dietaryPreference?: string | null;
		/** A list of food allergies. */
		foodAllergies?: Array<string>;
		/** Street address component of the person’s home address. */
		address?: string | null;
		/** City component of the persons home address. */
		city?: string | null;
		/** Optional state component of the persons home address. */
		state?: string | null;
		/** Postcode component of the persons home address. */
		postcode?: string | null;
		/** Country code in in ISO 3166-2 format, e.g. GB for United Kingdom. */
		countryCode?: string | null;
		/** An optional description about the person. */
		bio?: string | null;
		/** LinkedIn handle */
		linkedIn?: string | null;
		/** Twitter handle */
		twitter?: string | null;
		/** GitHub handle */
		github?: string | null;
		/** Employment start date. */
		employmentStartDate: string;
		/** The first day at work. Defaults to employmentStartDate if not specified. */
		firstWorkingDay?: string;
		/** Employment end date. If this date is in the past, this employee is considered to be offboarded and inactive. */
		employmentEndDate?: string | null;
		/** The last day at work. Defaults to employmentEndDate if not specified. */
		lastWorkingDay?: string | null;
		/** Probation end date. */
		probationEndDate?: string | null;
		/** A list of days worked by the employee. */
		workingDays?: Array<{
			/** A day of the week. One of: monday , tuesday , wednesday , thursday , friday , saturday , sunday , */
			day?: string;
		}> | null;
		/** Turnover impact set for offboarded people. One of regrettable, non-regrettable or “not applicable”. */
		turnoverImpact?: string | null;
		/** Leaving reason set for offboarded people. The key of a built-in leaving reason , one of dismissed, resigned, redundancy, contractEnded or other, or the label of one the company added. */
		leavingReason?: string | null;
		/** The id of the person’s leaving reason . Set either this or leavingReason . */
		leavingReasonId?: string | null;
		/** Leaving note set for offboarded people. */
		leavingNote?: string | null;
		/** Leaving file id attached to offboarded people. */
		leavingFileId?: string | null;
		/** The label of the contract type in the employment terms in effect today. Commonly set to Full time, Part time, Contractor or Internship, but can be set to any value, which creates a contract type if none has that label. Writing it records new terms that take effect today, or on the employment… */
		contractType?: string | null;
		/** The label or identifier of the payroll provider used to process payroll for this employee. */
		payrollProvider?: string | null;
		/** Employee ID as used by the company. */
		employeeId?: string | null;
		/** The local tax ID frequently used for payroll purposes. For example, National Insurance Number in UK or Social Security Number in US. */
		taxId?: string | null;
		/** The local tax code / tax number frequently used for payroll purposes. */
		taxCode?: string | null;
		/** The ID of the location this person works at. It can be either the ID of a location or the string literal remote , in which case it indicates this person works remotely and the working location can be found in the remoteCity , remoteRegionCode and remoteCountryCode fields. This and the remote*… */
		locationId?: string | null;
		/** When locationId is set to remote, this indicates the city that this person works in. Shows the employment terms in effect today. */
		remoteCity?: string | null;
		/** When locationId is set to remote, this indicates the country that this person works in. Country code in in ISO 3166-2 format, e.g. GB for United Kingdom. Shows the employment terms in effect today. */
		remoteCountryCode?: string | null;
		/** The Id of the time away approval flow this person works under. */
		timeAwayApprovalFlowId?: string | null;
		/** ID of the Space this person belongs to. */
		spaceId?: string;
		/** A list of teams. Often used for noting the cross functional team(s) the person is part of. Maximum of 12 items. */
		teams?: Array<{
			/** Name of the team */
			name: string;
		}>;
		/** One of active , offboarded or newHire . */
		status?: string;
		/** If true, work email of this person will be visible to admins and their managers. */
		isWorkEmailHidden?: boolean;
		/** The calendar feed access token used in Calendar Feed URL. Only available to requesting user’s account. Set to reset to reset the value of the token. */

		/** The ID of the public holiday calendar this person uses, can be a country code, a country-region code or a regular id. */
		publicHolidayCalendarId?: string | null;
		/** The job role details of this person. */
		jobRole: {
			/** Job title. */
			jobTitle: string;
			jobLibraryProfileId?: string | null;
			/** Department name. */
			department?: string | null;
			/** The ID of the user this person reports to. */
			reportingTo?: string | null;
		};
		customValues?: Array<{
			customFieldId: string;
			value: string;
		}>;
		/** The time away policy for this person. */
		timeAwayAllocation?: {
			/** The ID of the timeaway policy. */
			timeAwayPolicyId: string;
		};
		calendarFeedToken?: 'reset';
	};
	'people.delete': {
		id: string;
	};
	'people.get': {
		id: string;
	};
	'people.list': {
		/** Filter people by work email address. */
		email?: string;
		/** Filter people by employment end date. */
		employmentEndDate?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter people by employment start date. */
		employmentStartDate?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter people by first name. Supports $ilike for case-insensitive matching. */
		firstName?:
			| string
			| {
					$ilike?: string;
			  };
		/** Filter people by first working day. */
		firstWorkingDay?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter people by gender (free-form value). Pass a string for an exact match, { “$in”: […] } for several values, or { “$ilike”: “…” } for case-insensitive matching. */
		gender?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
					$ilike?: string;
			  };
		/** Additional fields to include, not provided as part of the default payload. Supported values are: isManager . */
		include?: Array<string>;
		/** Filter people by last name. Supports $ilike for case-insensitive matching. */
		lastName?:
			| string
			| {
					$ilike?: string;
			  };
		/** Filter people by last working day. */
		lastWorkingDay?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter people by payroll provider. */
		payrollProvider?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter people by personal email address. */
		personalEmail?: string;
		/** Filter people by preferred name. Supports $ilike for case-insensitive matching. */
		preferredName?:
			| string
			| {
					$ilike?: string;
			  };
		/** Filter people by probation end date. */
		probationEndDate?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter people by the ID of the Space they belong to. */
		spaceId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter people by status, one of all , newHire , active , offboarded . Default: active . */
		status?:
			| string
			| {
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter people by team. */
		teams?:
			| string
			| {
					$any?: Array<string>;
					$not?: Array<string>;
			  };
		/** Filter people by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		/** Filter by multiple conditions using OR logic. Supports firstName, lastName, preferredName. */
		$or?: Array<{
			firstName?:
				| string
				| {
						$ilike?: string;
				  };
			lastName?:
				| string
				| {
						$ilike?: string;
				  };
			preferredName?:
				| string
				| {
						$ilike?: string;
				  };
		}>;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'people.update': {
		id: string;
		/** First name. */
		firstName?: string;
		/** Middle name. */
		middleName?: string | null;
		/** Last name. */
		lastName?: string;
		/** Preferred first name that the person goes by. This will be shown in Humaans instead of the first name if set. */
		preferredName?: string | null;
		/** Preferred pronouns that the person goes by */
		pronouns?: string | null;
		/** The work email of the person. The email they use to log in. */
		email?: string | null;
		/** Personal email of the person. */
		personalEmail?: string | null;
		/** Work phone number of the person. */
		phoneNumber?: string | null;
		/** Personal phone number of the person. */
		personalPhoneNumber?: string | null;
		/** Person’s gender. It’s a free form field, any value is allowed. */
		gender?: string | null;
		/** Person’s date of birth. Only disclosed to users with owner , admin and finance roles. */
		birthday?: string | null;
		/** Whether this person has opted out from birthday announcements. */
		isBirthdayHidden?: boolean;
		/** ID of the profile picture file. */
		profilePhotoId?: string | null;
		/** Nationality. */
		nationality?: string | null;
		/** Nationalities. */
		nationalities?: Array<string> | null;
		/** Spoken languages. */
		spokenLanguages?: Array<string> | null;
		/** Dietary preference. One of: No preference, Pescetarian, Vegetarian, Vegan, Halal, Jain, Kosher, Diabetic. */
		dietaryPreference?: string | null;
		/** A list of food allergies. */
		foodAllergies?: Array<string>;
		/** Street address component of the person’s home address. */
		address?: string | null;
		/** City component of the persons home address. */
		city?: string | null;
		/** Optional state component of the persons home address. */
		state?: string | null;
		/** Postcode component of the persons home address. */
		postcode?: string | null;
		/** Country code in in ISO 3166-2 format, e.g. GB for United Kingdom. */
		countryCode?: string | null;
		/** An optional description about the person. */
		bio?: string | null;
		/** LinkedIn handle */
		linkedIn?: string | null;
		/** Twitter handle */
		twitter?: string | null;
		/** GitHub handle */
		github?: string | null;
		/** Employment start date. */
		employmentStartDate?: string;
		/** The first day at work. Defaults to employmentStartDate if not specified. */
		firstWorkingDay?: string;
		/** Employment end date. If this date is in the past, this employee is considered to be offboarded and inactive. */
		employmentEndDate?: string | null;
		/** The last day at work. Defaults to employmentEndDate if not specified. */
		lastWorkingDay?: string | null;
		/** Probation end date. */
		probationEndDate?: string | null;
		/** A list of days worked by the employee. */
		workingDays?: Array<{
			/** A day of the week. One of: monday , tuesday , wednesday , thursday , friday , saturday , sunday , */
			day?: string;
		}> | null;
		/** Turnover impact set for offboarded people. One of regrettable, non-regrettable or “not applicable”. */
		turnoverImpact?: string | null;
		/** Leaving reason set for offboarded people. The key of a built-in leaving reason , one of dismissed, resigned, redundancy, contractEnded or other, or the label of one the company added. */
		leavingReason?: string | null;
		/** The id of the person’s leaving reason . Set either this or leavingReason . */
		leavingReasonId?: string | null;
		/** Leaving note set for offboarded people. */
		leavingNote?: string | null;
		/** Leaving file id attached to offboarded people. */
		leavingFileId?: string | null;
		/** The label of the contract type in the employment terms in effect today. Commonly set to Full time, Part time, Contractor or Internship, but can be set to any value, which creates a contract type if none has that label. Writing it records new terms that take effect today, or on the employment… */
		contractType?: string | null;
		/** The label or identifier of the payroll provider used to process payroll for this employee. */
		payrollProvider?: string | null;
		/** Employee ID as used by the company. */
		employeeId?: string | null;
		/** The local tax ID frequently used for payroll purposes. For example, National Insurance Number in UK or Social Security Number in US. */
		taxId?: string | null;
		/** The local tax code / tax number frequently used for payroll purposes. */
		taxCode?: string | null;
		/** The ID of the location this person works at. It can be either the ID of a location or the string literal remote , in which case it indicates this person works remotely and the working location can be found in the remoteCity , remoteRegionCode and remoteCountryCode fields. This and the remote*… */
		locationId?: string | null;
		/** When locationId is set to remote, this indicates the city that this person works in. Shows the employment terms in effect today. */
		remoteCity?: string | null;
		/** When locationId is set to remote, this indicates the country that this person works in. Country code in in ISO 3166-2 format, e.g. GB for United Kingdom. Shows the employment terms in effect today. */
		remoteCountryCode?: string | null;
		/** The Id of the time away approval flow this person works under. */
		timeAwayApprovalFlowId?: string | null;
		/** ID of the Space this person belongs to. */
		spaceId?: string;
		/** A list of teams. Often used for noting the cross functional team(s) the person is part of. Maximum of 12 items. */
		teams?: Array<{
			/** Name of the team */
			name: string;
		}>;
		/** One of active , offboarded or newHire . */
		status?: string;
		/** If true, work email of this person will be visible to admins and their managers. */
		isWorkEmailHidden?: boolean;
		/** The calendar feed access token used in Calendar Feed URL. Only available to requesting user’s account. Set to reset to reset the value of the token. */

		/** The ID of the public holiday calendar this person uses, can be a country code, a country-region code or a regular id. */
		publicHolidayCalendarId?: string | null;
		calendarFeedToken?: 'reset';
	};
	'performanceCycleInstances.get': {
		id: string;
	};
	'performanceCycleInstances.list': {
		/** The ID of the performance cycle this instance belongs to. */
		performanceCycleId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter by the status of the parent performance cycle. One of draft , upcoming , active , completed , cancelled . */
		performanceCycleStatus:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** The person to filter queries by. */
		personId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'performanceCycleReviewTemplates.get': {
		id: string;
	};
	'performanceCycleReviewTemplates.list': {
		/** The ID of the performance cycle this review template belongs to. */
		performanceCycleId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter performance cycle review templates by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter performance cycle review templates by updated at date. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'performanceCycleReviews.get': {
		id: string;
	};
	'performanceCycleReviews.list': {
		/** The ID of the performance cycle instance this review belongs to. */
		performanceCycleInstanceId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter by the status of the parent performance cycle. One of draft , upcoming , active , completed , cancelled . */
		performanceCycleStatus?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** The ID of the person being reviewed. */
		subjectId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** The time at which this review was submitted. Null if not yet submitted or if changes have been requested. */
		submittedAt?:
			| string
			| {
					$ne?: string;
			  };
		/** Filter performance cycle reviews by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter performance cycle reviews by updated at date. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'performanceCycles.get': {
		id: string;
	};
	'performanceCycles.list': {
		/** The current status of the performance cycle. One of draft , upcoming , active , completed , cancelled . */
		status?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'publicHolidayCalendarDays.create': {
		/** The name of the public holiday. */
		name: string;
		/** The date of the public holiday. */
		date: string;
		/** The toggle state of the public holiday */
		enabled?: boolean;
		/** The ID of the public holiday calendar this public holiday is part of. */
		publicHolidayCalendarId: string;
	};
	'publicHolidayCalendarDays.delete': {
		id: string;
	};
	'publicHolidayCalendarDays.get': {
		id: string;
	};
	'publicHolidayCalendarDays.list': {
		/** The date of the public holiday. */
		date?: HumaansJsonValue;
		/** The toggle state of the public holiday */
		enabled?: HumaansJsonValue;
		/** Filter by the public holiday calendar ID. */
		publicHolidayCalendarId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter public holiday calendar days by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'publicHolidayCalendarDays.update': {
		id: string;
		/** The name of the public holiday. */
		name?: string;
		/** The date of the public holiday. */
		date?: string;
		/** The toggle state of the public holiday */
		enabled?: boolean;
		/** The ID of the public holiday calendar this public holiday is part of. */
		publicHolidayCalendarId?: string;
	};
	'publicHolidayCalendars.list': {
		/** Filter by the public holiday calendar ID. */
		id?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter public holiday calendars by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'publicHolidays.list': {
		/** Filter holidays by date. */
		date:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
					$gt?: string;
					$lt?: string;
					$gte?: string;
					$lte?: string;
			  };
		/** Filter by the public holiday calendar ID. */
		publicHolidayCalendarId:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'spaces.create': {
		name: string;
	};
	'spaces.delete': {
		id: string;
	};
	'spaces.get': {
		id: string;
	};
	'spaces.list': {
		/** Filter spaces by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'spaces.update': {
		id: string;
		name?: string;
	};
	'timeAway.create': {
		/** ID of the person that this object is associated to. */
		personId: string;
		/** If defined, specifies the start time for the time away booking in HH:MM:SS format. Applicable for same day bookings */
		startTime?: string | null;
		/** If defined, specifies the end time for the time away booking in HH:MM:SS format. Applicable for same day bookings */
		endTime?: string | null;
		/** The first date of the time away entry (inclusive). */
		startDate: string;
		/** The last date of the time away entry (inclusive). */
		endDate: string;
		/** Indicates if the first date of the time away entry was taken in full or as half day. One of: full (when taking full day), am (when taking morning off) or pm (when taking afternoon off). Defaults to full . */
		startPeriod?: string | null;
		/** Indicates if the last date of the time away entry was taken in full or as half day. One of: full (when taking full day) or am (when taking morning off only). If startDate and endDate are the same, this should be the same as startPeriod . Defaults to full . */
		endPeriod?: string | null;
		/** Required if the type has requiresNote enabled. Visible only to the employee, their manager and admins. */
		note?: string | null;
		/** When type (or reason) of the time away entry is workingFromAnotherLocation this field indicates the id of the location the person was working from. */
		workingFromLocationId?: string | null;
		/** ID of the Time away type this entry is attached to. */
		timeAwayTypeId: string;
		/** If time away approvals are required, one of pending , approved , declined . Will be approved if time away approvals are not required. */
		requestStatus?: string;
		/** A note to accompany a time away review. */
		reviewNote?: string;
	};
	'timeAway.delete': {
		id: string;
	};
	'timeAway.get': {
		id: string;
	};
	'timeAway.list': {
		/** Filter by end date. */
		endDate?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** The person to filter queries by. */
		personId?:
			| string
			| {
					$in?: Array<string>;
			  };
		/** The person status to filter queries by. */
		personStatus?:
			| string
			| {
					$in?: Array<string>;
			  };
		/** Filter by request status. Useful when time away approvals are enabled. */
		requestStatus?:
			| string
			| {
					$in?: Array<string>;
			  };
		/** Filter by start date. */
		startDate?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by the time away type */
		timeAwayTypeId?: string;
		/** Filter by createdAt. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		/** Filter results by multiple criteria. */
		$or?: Array<{
			/** Filter by createdAt. */
			createdAt?:
				| string
				| {
						$gt?: string;
						$gte?: string;
						$lt?: string;
						$lte?: string;
				  };
			/** Filter by end date. */
			endDate?:
				| string
				| {
						$gt?: string;
						$gte?: string;
						$lt?: string;
						$lte?: string;
				  };
			/** The person to filter queries by. */
			personId?:
				| string
				| {
						$in?: Array<string>;
				  };
			/** The person status to filter queries by. */
			personStatus?:
				| string
				| {
						$in?: Array<string>;
				  };
			/** Filter by request status. Useful when time away approvals are enabled. */
			requestStatus?:
				| string
				| {
						$in?: Array<string>;
				  };
			/** Filter by start date. */
			startDate?:
				| string
				| {
						$gt?: string;
						$gte?: string;
						$lt?: string;
						$lte?: string;
				  };
			/** Filter by the time away type */
			timeAwayTypeId?: string;
			/** Filter by time away type — one of the default type ids ( workingFromAnotherLocation , workingFromHome , training , travellingForWork , pto , compassionate , emergency , juryDuty , mentalHealth , parental , sabbatical , sick , toil , unpaid , volunteering ) or a company-specific time away type… */
			type?: string;
		}>;
		$sort?: {
			createdAt?: number;
			endDate?: number;
			startDate?: number;
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'timeAway.update': {
		id: string;
		/** If defined, specifies the start time for the time away booking in HH:MM:SS format. Applicable for same day bookings */
		startTime?: string | null;
		/** If defined, specifies the end time for the time away booking in HH:MM:SS format. Applicable for same day bookings */
		endTime?: string | null;
		/** The first date of the time away entry (inclusive). */
		startDate?: string;
		/** The last date of the time away entry (inclusive). */
		endDate?: string;
		/** Indicates if the first date of the time away entry was taken in full or as half day. One of: full (when taking full day), am (when taking morning off) or pm (when taking afternoon off). Defaults to full . */
		startPeriod?: string | null;
		/** Indicates if the last date of the time away entry was taken in full or as half day. One of: full (when taking full day) or am (when taking morning off only). If startDate and endDate are the same, this should be the same as startPeriod . Defaults to full . */
		endPeriod?: string | null;
		/** Required if the type has requiresNote enabled. Visible only to the employee, their manager and admins. */
		note?: string | null;
		/** When type (or reason) of the time away entry is workingFromAnotherLocation this field indicates the id of the location the person was working from. */
		workingFromLocationId?: string | null;
		/** ID of the Time away type this entry is attached to. */
		timeAwayTypeId?: string;
		/** If time away approvals are required, one of pending , approved , declined . Will be approved if time away approvals are not required. */
		requestStatus?: string;
		/** A note to accompany a time away review. */
		reviewNote?: string;
	};
	'timeAwayAdjustments.create': {
		/** ID of the person that this object is associated to. */
		personId: string;
		/** The date when the adjustment was granted. */
		date: string;
		/** The time that should be added to the allowance. Negative number will reduce the allowance. */
		deltaAmount?: number;
		/** The unit of the time away adjustment. Negative number will reduce the allowance. */
		unit?: string;
		/** A note describing the reason for this adjustment. */
		reason: string;
		/** The date when the adjustment expires. */
		validUntil?: string | null;
		/** ID of the Time away type this adjustment is attached to. */
		timeAwayTypeId: string;
	};
	'timeAwayAdjustments.delete': {
		id: string;
	};
	'timeAwayAdjustments.get': {
		id: string;
	};
	'timeAwayAdjustments.list': {
		/** Filter by end date. */
		date?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
					$gt?: string;
					$lt?: string;
					$gte?: string;
					$lte?: string;
			  };
		/** The person to filter queries by. */
		personId?:
			| string
			| {
					$in?: Array<string>;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			createdAt?: number;
			date?: number;
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'timeAwayAdjustments.update': {
		id: string;
		/** The date when the adjustment was granted. */
		date?: string;
		/** The time that should be added to the allowance. Negative number will reduce the allowance. */
		deltaAmount?: number;
		/** The unit of the time away adjustment. Negative number will reduce the allowance. */
		unit?: string;
		/** A note describing the reason for this adjustment. */
		reason?: string;
		/** The date when the adjustment expires. */
		validUntil?: string | null;
		/** ID of the Time away type this adjustment is attached to. */
		timeAwayTypeId?: string;
	};
	'timeAwayAllocations.create': {
		/** ID of the person that this object is associated to. */
		personId: string;
		/** The type of allocation. One of: placeOfWork , specific , custom . Setting allocation type to placeOfWork will apply the time away policy based on the place of work of the employee. Setting it to specific requires providing the timeAwayPolicyId that should be applied. Setting to custom requires… */
		type: string;
		/** The first day when the allocation is in effect. */
		effectiveDate: string | null;
		/** The ID of the time away policy used by this allocation. */
		timeAwayPolicyId?: string;
		/** The time away policy used by this allocation. When the type of the allocation is custom , these attributes are writable and can be used to create custom inline per person policies. In case the type is placeOfWork or specific - only the timeAwayPolicyId is writable and must be used to assign an… */
		timeAwayPolicy?: Record<string, HumaansJsonValue>;
		/** Must be true to change the initial (“from employment start”) allocation’s policy. That allocation has no effective date and applies across the person’s whole employment history, so replacing its policy rewrites all past leave. */
		replaceInitialAllocation?: boolean;
		removeAllocations?: boolean;
	};
	'timeAwayAllocations.delete': {
		id: string;
	};
	'timeAwayAllocations.get': {
		id: string;
	};
	'timeAwayAllocations.list': {
		/** Return the current allocation only. */
		isCurrent?: boolean;
		/** The person to filter queries by. */
		personId?: string;
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'timeAwayAllocations.update': {
		id: string;
		/** The type of allocation. One of: placeOfWork , specific , custom . Setting allocation type to placeOfWork will apply the time away policy based on the place of work of the employee. Setting it to specific requires providing the timeAwayPolicyId that should be applied. Setting to custom requires… */
		type?: string;
		/** The first day when the allocation is in effect. */
		effectiveDate?: string | null;
		/** The ID of the time away policy used by this allocation. */
		timeAwayPolicyId?: string;
		/** The time away policy used by this allocation. When the type of the allocation is custom , these attributes are writable and can be used to create custom inline per person policies. In case the type is placeOfWork or specific - only the timeAwayPolicyId is writable and must be used to assign an… */
		timeAwayPolicy?: Record<string, HumaansJsonValue>;
		/** Must be true to change the initial (“from employment start”) allocation’s policy. That allocation has no effective date and applies across the person’s whole employment history, so replacing its policy rewrites all past leave. */
		replaceInitialAllocation?: boolean;
	};
	'timeAwayPeriods.list': {
		/** Work out the period’s figures as of this date. Defaults to today. It also decides which period is current. allowance , totalAllowance and endingBalance cover the whole period, so date normally doesn’t change them. */
		date?: string;
		/** Return the current period only. */
		isCurrentPeriod?: boolean;
		/** Return the final period only. */
		isFinalPeriod?: boolean;
		/** The person to filter queries by. */
		personId?: string;
		/** If a time away type is specified, returns the periods for that type. If set to ‘all’, the response includes periods for all time away types. Defaults to pto type if no type is provided. */
		timeAwayTypeId?: string;
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'timeAwayPolicies.create': {
		/** The name of the policy. */
		name: string;
		/** Time away policy version information */
		timeAwayPolicyVersion?: {
			/** true means weekends will be treated as working days. Default is false and means that weekends do not use up the available balance. */
			bypassWorkingSchedule?: boolean;
			/** true means public holidays will be treated as working days. Default is false and means that public holidays do not use up the available balance. */
			bypassPublicHolidays?: boolean;
			/** A specific public holiday calendar id for all employees on this policy. If null , this will default to the employee’s office or remote location. */
			publicHolidayCalendarId?: string | null;
			/** Which balances to show to employees. Available options are endOfYear or today . */
			visibleBalances?: Array<string>;
			/** List of time away types that are available on this policy. */
			rules: Array<{
				/** ID of the time away type that this rule is associated to. */
				timeAwayTypeId: string;
				/** If null , balances will not be caluclated for this type but usage numbers will still be available. */
				limits: {
					/** The number of paid time off days allowed per year. */
					yearlyAllowance: number;
					/** The number of days to carry over into the next year. null carries over the entire balance (no cap), which is the default when a maxBalance is set. */
					maxCarryOver?: number | null;
					/** The start of the time off year. The format is MM-DD . */
					yearStart?: string;
					/** Whether the policy starts on employment start date or a custom date. */
					yearStartType?: string;
					/** true means the time off policy allows to take unlimited paid time off days. */
					isUnlimited: boolean;
					/** true means the allowance will be prorated based on FTE. */
					isProrated: boolean;
					/** The maximum balance an employee can accrue. Once reached, accrual pauses until the balance drops below the cap, then resumes. Not valid for unlimited policies. Prorated by FTE when isProrated is true. */
					maxBalance?: number | null;
					/** true prevents booking more leave than currently available. */
					preventNegativeBalance?: boolean;
					/** The maximum number of days the balance is allowed to go negative. Only applies when preventNegativeBalance is false. null means the balance can go negative without limit. */
					maxNegativeBalance?: number | null;
					/** Whether the employee can use PTO days for the year upfront or after they’ve been accrued. One of upfront or accrued . */
					usage: string;
					/** The length of the period in months beginning on yearStart where the employees’ yearly PTO can be used. One of 12 , 15 , 16 , or 18 . null means carried over balance never expires, and goes hand in hand with a null maxCarryOver . Defaults to: 12. */
					usagePeriod?: number | null;
					/** The number of months, from the start of the year the balance is carried into, that carried-over balance stays usable before it expires, no longer than the allowance usage period, except that a 12-month allowance may use 24 or 36. Such a window keeps each year’s carried-over balance usable until… */
					carryOverUsagePeriod?: number | null;
					/** The rounding method applied to the time away balance. Valid options are halfUp , wholeUp and noRounding . */
					roundingType?: string;
				} | null;
			}>;
		};
		timeAwayPolicyTemplateId?: string;
	};
	'timeAwayPolicies.delete': {
		id: string;
	};
	'timeAwayPolicies.get': {
		id: string;
	};
	'timeAwayPolicies.list': {
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'timeAwayPolicies.update': {
		id: string;
		/** The name of the policy. */
		name?: string;
		/** Whether the policy is archived. */
		isArchived?: boolean;
		/** Time away policy version information */
		timeAwayPolicyVersion?: {
			/** true means weekends will be treated as working days. Default is false and means that weekends do not use up the available balance. */
			bypassWorkingSchedule?: boolean;
			/** true means public holidays will be treated as working days. Default is false and means that public holidays do not use up the available balance. */
			bypassPublicHolidays?: boolean;
			/** A specific public holiday calendar id for all employees on this policy. If null , this will default to the employee’s office or remote location. */
			publicHolidayCalendarId?: string | null;
			/** Which balances to show to employees. Available options are endOfYear or today . */
			visibleBalances?: Array<string>;
			/** List of time away types that are available on this policy. */
			rules?: Array<{
				/** ID of the time away type that this rule is associated to. */
				timeAwayTypeId: string;
				/** If null , balances will not be caluclated for this type but usage numbers will still be available. */
				limits: {
					/** The number of paid time off days allowed per year. */
					yearlyAllowance: number;
					/** The number of days to carry over into the next year. null carries over the entire balance (no cap), which is the default when a maxBalance is set. */
					maxCarryOver?: number | null;
					/** The start of the time off year. The format is MM-DD . */
					yearStart?: string;
					/** Whether the policy starts on employment start date or a custom date. */
					yearStartType?: string;
					/** true means the time off policy allows to take unlimited paid time off days. */
					isUnlimited: boolean;
					/** true means the allowance will be prorated based on FTE. */
					isProrated: boolean;
					/** The maximum balance an employee can accrue. Once reached, accrual pauses until the balance drops below the cap, then resumes. Not valid for unlimited policies. Prorated by FTE when isProrated is true. */
					maxBalance?: number | null;
					/** true prevents booking more leave than currently available. */
					preventNegativeBalance?: boolean;
					/** The maximum number of days the balance is allowed to go negative. Only applies when preventNegativeBalance is false. null means the balance can go negative without limit. */
					maxNegativeBalance?: number | null;
					/** Whether the employee can use PTO days for the year upfront or after they’ve been accrued. One of upfront or accrued . */
					usage: string;
					/** The length of the period in months beginning on yearStart where the employees’ yearly PTO can be used. One of 12 , 15 , 16 , or 18 . null means carried over balance never expires, and goes hand in hand with a null maxCarryOver . Defaults to: 12. */
					usagePeriod?: number | null;
					/** The number of months, from the start of the year the balance is carried into, that carried-over balance stays usable before it expires, no longer than the allowance usage period, except that a 12-month allowance may use 24 or 36. Such a window keeps each year’s carried-over balance usable until… */
					carryOverUsagePeriod?: number | null;
					/** The rounding method applied to the time away balance. Valid options are halfUp , wholeUp and noRounding . */
					roundingType?: string;
				} | null;
			}>;
		};
	};
	'timeAwayTypes.create': {
		/** The name of the time away type. */
		name: string;
		/** An emoji for visualising the time away type. */
		emoji: string;
		/** Whether the type represents time off or working away. timeOff is a genuine absence such as holiday, sick, or parental leave; workingAway is time worked off-site, such as from home or another location. */
		category: string;
		/** When true, bookings of this type require a non-empty note. */
		requiresNote?: boolean;
	};
	'timeAwayTypes.delete': {
		id: string;
	};
	'timeAwayTypes.get': {
		id: string;
	};
	'timeAwayTypes.list': {
		/** The ID of the time away type. */
		id?:
			| string
			| {
					$in?: Array<string>;
			  };
		/** Filter time away types by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		/** Filter results by multiple criteria. */
		$or?: Array<{
			/** The ID of the time away type. */
			id?:
				| string
				| {
						$in?: Array<string>;
				  };
		}>;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'timeAwayTypes.update': {
		id: string;
		/** The name of the time away type. */
		name?: string;
		/** An emoji for visualising the time away type. */
		emoji?: string;
		/** When true, bookings of this type require a non-empty note. */
		requiresNote?: boolean;
	};
	'timesheetEntries.create': {
		/** ID of the person that this object is associated to. */
		personId: string;
		/** The date of this timesheet entry. */
		date: string;
		/** The start time of this timesheet entry. */
		startTime: string;
		/** The end time of this timesheet entry. */
		endTime?: string;
	};
	'timesheetEntries.delete': {
		id: string;
	};
	'timesheetEntries.get': {
		id: string;
	};
	'timesheetEntries.list': {
		/** The ID of an existing timesheet entry. */
		id?: {
			/** An array of IDs of existing timesheet entries. */
			$in: Array<string>;
		};
		/** The date of this timesheet entry. */
		date?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
					$gt?: string;
					$lt?: string;
					$gte?: string;
					$lte?: string;
			  };
		/** The end time of this timesheet entry. */
		endTime?: string | '';
		/** The person to filter queries by. */
		personId?: string;
		/** Filter timesheet entries by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'timesheetEntries.update': {
		id: string;
		/** The date of this timesheet entry. */
		date?: string;
		/** The start time of this timesheet entry. */
		startTime?: string;
		/** The end time of this timesheet entry. */
		endTime?: string;
	};
	'timesheetSubmissions.create': {
		/** ID of the person that this object is associated to. */
		personId: string;
		/** The start date of the month which this submission covers. */
		startDate: string;
	};
	'timesheetSubmissions.delete': {
		id: string;
	};
	'timesheetSubmissions.get': {
		id: string;
	};
	'timesheetSubmissions.list': {
		/** The person to filter queries by. */
		personId?: string;
		/** The start date of the month which this submission covers. */
		startDate?: string;
		/** Filter timesheet submissions by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'timesheetSubmissions.update': {
		id: string;
		/** One of pending , approved , rejected . */
		status: string;
		/** Changes requested to accompany a rejected submission. */
		changesRequested?: string;
	};
	'tokenInfo.get': Record<string, never>;
	'webhooks.create': {
		/** A short name for the webhook. */
		name: string;
		/** A longer description for the webhook. */
		description?: string | null;
		/** The endpoint that will receive webhook events . */
		prodEndpointUrl?: string | null;
		/** The list of webhook events that will be sent to the configured endpoint. */
		subscribedEvents?: Array<string>;
		/** The status of the webhook, can be one of draft , active or disabled . */
		status?: string;
	};
	'webhooks.delete': {
		id: string;
	};
	'webhooks.get': {
		id: string;
	};
	'webhooks.list': {
		/** Filter webhooks by created at date. */
		createdAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter webhooks by updated at date. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'webhooks.update': {
		id: string;
		/** A short name for the webhook. */
		name?: string;
		/** A longer description for the webhook. */
		description?: string | null;
		/** The status of the webhook, can be one of draft , active or disabled . */
		status?: string;
		/** The list of webhook events that will be sent to the configured endpoint. */
		subscribedEvents?: Array<string>;
		/** The endpoint that will receive webhook events . */
		prodEndpointUrl?: string | null;
	};
	'workingPatternAllocations.create': {
		/** The ID of the person this working pattern allocation is for. */
		personId?: string;
		/** The date from which this working pattern allocation takes effect. If null , the allocation is effective from the employee’s start date. When multiple allocations exist, the most recent effective date determines the current working pattern. */
		effectiveDate?: string | null;
		/** The ID of the working pattern being assigned. Must reference a company-wide working pattern (where personId is null ). Either workingPatternId or workingPattern must be provided when creating an allocation. */
		workingPatternId?: string;
		/** The full working pattern object associated with this allocation. When creating an allocation, you can provide an inline workingPattern object instead of a workingPatternId to create a custom pattern specific to this person. */
		workingPattern?: {
			/** The name of the working pattern. */
			name?: string;
			/** The number of hours that constitute full-time work over the specified periodType . Used as the reference for calculating the FTE (Full Time Equivalent). */
			fullTimeHours: number;
			/** The standard number of working hours per day. Used for calculating time away allowances and working days. */
			standardDayHours: number;
			/** The time period over which fullTimeHours and workingHours are measured. One of week , day , or month . */
			periodType?: string;
			/** The total hours the employee is expected to work over the period. For fixed-hours patterns, this is calculated from the workingPattern array. For flexible patterns (where workingPattern contains booleans), this specifies the total hours to be distributed across working days. */
			workingHours?: number;
			/** The pattern of work as a JSON array where each position represents a day (starting from Monday). The array length must be a multiple of 7. Can be either: An array of numbers representing hours worked per day (e.g. [8,8,8,8,8,0,0] for Mon-Fri 8h) An array of booleans for flexible patterns where… */
			workingPattern: Array<boolean | number>;
			/** The ID of the person this working pattern is created for. Only set for individual custom working patterns. When null , the working pattern is a company-wide template that can be assigned to any employee. */
			personId?: string | null;
		};
	};
	'workingPatternAllocations.delete': {
		id: string;
	};
	'workingPatternAllocations.get': {
		id: string;
	};
	'workingPatternAllocations.list': {
		/** Filter by people ids */
		personId?:
			| string
			| {
					$eq?: string;
					$ne?: string;
					$in?: Array<string>;
					$nin?: Array<string>;
			  };
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Filter records by deletion status. Use with $includeDeleted . */
		deletedAt?:
			| string
			| null
			| {
					$ne?: string | null;
			  };
		/** Filter the list of working pattern allocations to the current one per employee in effect at the provided date. Cannot be combined with $includeDeleted . */
		$asOf?: string;
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'workingPatternAllocations.update': {
		id: string;
		/** The ID of the working pattern being assigned. Must reference a company-wide working pattern (where personId is null ). Either workingPatternId or workingPattern must be provided when creating an allocation. */
		workingPatternId?: string;
		/** The date from which this working pattern allocation takes effect. If null , the allocation is effective from the employee’s start date. When multiple allocations exist, the most recent effective date determines the current working pattern. */
		effectiveDate?: string | null;
		/** The full working pattern object associated with this allocation. When creating an allocation, you can provide an inline workingPattern object instead of a workingPatternId to create a custom pattern specific to this person. */
		workingPattern?: {
			/** The name of the working pattern. */
			name?: string;
			/** The number of hours that constitute full-time work over the specified periodType . Used as the reference for calculating the FTE (Full Time Equivalent). */
			fullTimeHours: number;
			/** The standard number of working hours per day. Used for calculating time away allowances and working days. */
			standardDayHours: number;
			/** The time period over which fullTimeHours and workingHours are measured. One of week , day , or month . */
			periodType?: string;
			/** The total hours the employee is expected to work over the period. For fixed-hours patterns, this is calculated from the workingPattern array. For flexible patterns (where workingPattern contains booleans), this specifies the total hours to be distributed across working days. */
			workingHours?: number;
			/** The pattern of work as a JSON array where each position represents a day (starting from Monday). The array length must be a multiple of 7. Can be either: An array of numbers representing hours worked per day (e.g. [8,8,8,8,8,0,0] for Mon-Fri 8h) An array of booleans for flexible patterns where… */
			workingPattern: Array<boolean | number>;
			/** The ID of the person this working pattern is created for. Only set for individual custom working patterns. When null , the working pattern is a company-wide template that can be assigned to any employee. */
			personId?: string | null;
		};
	};
	'workingPatterns.create': {
		/** The name of the working pattern. */
		name?: string;
		/** The number of hours that constitute full-time work over the specified periodType . Used as the reference for calculating the FTE (Full Time Equivalent). */
		fullTimeHours: number;
		/** The standard number of working hours per day. Used for calculating time away allowances and working days. */
		standardDayHours: number;
		/** The time period over which fullTimeHours and workingHours are measured. One of week , day , or month . */
		periodType?: string;
		/** The total hours the employee is expected to work over the period. For fixed-hours patterns, this is calculated from the workingPattern array. For flexible patterns (where workingPattern contains booleans), this specifies the total hours to be distributed across working days. */
		workingHours?: number;
		/** The pattern of work as a JSON array where each position represents a day (starting from Monday). The array length must be a multiple of 7. Can be either: An array of numbers representing hours worked per day (e.g. [8,8,8,8,8,0,0] for Mon-Fri 8h) An array of booleans for flexible patterns where… */
		workingPattern: Array<boolean> | Array<number>;
		/** The ID of the person this working pattern is created for. Only set for individual custom working patterns. When null , the working pattern is a company-wide template that can be assigned to any employee. */
		personId?: string | null;
	};
	'workingPatterns.delete': {
		id: string;
	};
	'workingPatterns.get': {
		id: string;
	};
	'workingPatterns.list': {
		/** The ID of the person this working pattern is created for. Only set for individual custom working patterns. When null , the working pattern is a company-wide template that can be assigned to any employee. */
		personId?: {
			$ne?: null;
		} | null;
		/** Filter by update time. With $includeDeleted=true, deleted records are matched at their deletion time. */
		updatedAt?:
			| string
			| {
					$gt?: string;
					$gte?: string;
					$lt?: string;
					$lte?: string;
			  };
		/** Include records deleted in the last 30 days as minimal tombstones. */
		$includeDeleted?: boolean;
		$sort?: {
			/** Sort by update time. With $includeDeleted=true, deleted records are sorted by deletion time. */
			updatedAt?: number;
		};
		/** Limit number of results. */
		$limit?: number;
		/** Skip the specified number of results. */
		$skip?: number;
	};
	'workingPatterns.update': {
		id: string;
		/** The name of the working pattern. */
		name?: string;
		/** The number of hours that constitute full-time work over the specified periodType . Used as the reference for calculating the FTE (Full Time Equivalent). */
		fullTimeHours?: number;
		/** The standard number of working hours per day. Used for calculating time away allowances and working days. */
		standardDayHours?: number;
		/** The time period over which fullTimeHours and workingHours are measured. One of week , day , or month . */
		periodType?: string;
		/** The total hours the employee is expected to work over the period. For fixed-hours patterns, this is calculated from the workingPattern array. For flexible patterns (where workingPattern contains booleans), this specifies the total hours to be distributed across working days. */
		workingHours?: number;
		/** The pattern of work as a JSON array where each position represents a day (starting from Monday). The array length must be a multiple of 7. Can be either: An array of numbers representing hours worked per day (e.g. [8,8,8,8,8,0,0] for Mon-Fri 8h) An array of booleans for flexible patterns where… */
		workingPattern?: Array<boolean> | Array<number>;
		/** Whether the working pattern is archived. */
		isArchived?: boolean;
	};
};

type HumaansDocumentedOutputs = {
	'bankAccounts.create': {
		id?: string | null;
		personId?: string | null;
		bankName?: string | null;
		nameOnAccount?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'bankAccounts.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'bankAccounts.get': {
		id?: string | null;
		personId?: string | null;
		bankName?: string | null;
		nameOnAccount?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'bankAccounts.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			bankName?: string | null;
			nameOnAccount?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'bankAccounts.update': {
		id?: string | null;
		personId?: string | null;
		bankName?: string | null;
		nameOnAccount?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'companies.get': {
		id?: string | null;
		name?: string | null;
		status?: string | null;
		paymentStatus?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		logo?: {
			id?: string | null;
			filename?: string | null;
			variants?: {
				'64'?: string | null;
				'96'?: string | null;
				'104'?: string | null;
				'136'?: string | null;
				'156'?: string | null;
				'204'?: string | null;
				'320'?: string | null;
				'480'?: string | null;
			} | null;
		} | null;
	};
	'companies.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			name?: string | null;
			status?: string | null;
			paymentStatus?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			logo?: {
				id?: string | null;
				filename?: string | null;
				variants?: {
					'64'?: string | null;
					'96'?: string | null;
					'104'?: string | null;
					'136'?: string | null;
					'156'?: string | null;
					'204'?: string | null;
					'320'?: string | null;
					'480'?: string | null;
				} | null;
			} | null;
		}> | null;
	};
	'companies.update': {
		id?: string | null;
		name?: string | null;
		status?: string | null;
		paymentStatus?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		logo?: {
			id?: string | null;
			filename?: string | null;
			variants?: {
				'64'?: string | null;
				'96'?: string | null;
				'104'?: string | null;
				'136'?: string | null;
				'156'?: string | null;
				'204'?: string | null;
				'320'?: string | null;
				'480'?: string | null;
			} | null;
		} | null;
	};
	'compensationTypes.get': {
		id?: string | null;
		companyId?: string | null;
		name?: string | null;
		baseType?: string | null;
		formula?: {
			formula?: string | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		filters?: Array<{
			field?: string | null;
			operator?: string | null;
			value?: Array<string> | null;
		}> | null;
	};
	'compensationTypes.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			companyId?: string | null;
			name?: string | null;
			baseType?: string | null;
			formula?: {
				formula?: string | null;
			} | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			filters?: Array<{
				field?: string | null;
				operator?: string | null;
				value?: Array<string> | null;
			}> | null;
		}> | null;
	};
	'compensations.create': {
		id?: string | null;
		personId?: string | null;
		compensationTypeId?: string | null;
		amount?: string | null;
		computationError?: HumaansJsonValue | null;
		currency?: string | null;
		period?: string | null;
		note?: string | null;
		effectiveDate?: string | null;
		endDate?: HumaansJsonValue | null;
		endReason?: HumaansJsonValue | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'compensations.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'compensations.get': {
		id?: string | null;
		personId?: string | null;
		compensationTypeId?: string | null;
		amount?: string | null;
		computationError?: HumaansJsonValue | null;
		currency?: string | null;
		period?: string | null;
		note?: string | null;
		effectiveDate?: string | null;
		endDate?: HumaansJsonValue | null;
		endReason?: HumaansJsonValue | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'compensations.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			compensationTypeId?: string | null;
			amount?: string | null;
			computationError?: HumaansJsonValue | null;
			currency?: string | null;
			period?: string | null;
			note?: string | null;
			effectiveDate?: string | null;
			endDate?: HumaansJsonValue | null;
			endReason?: HumaansJsonValue | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'compensations.update': {
		id?: string | null;
		personId?: string | null;
		compensationTypeId?: string | null;
		amount?: string | null;
		computationError?: HumaansJsonValue | null;
		currency?: string | null;
		period?: string | null;
		note?: string | null;
		effectiveDate?: string | null;
		endDate?: HumaansJsonValue | null;
		endReason?: HumaansJsonValue | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'contractTypes.create': {
		id?: string | null;
		companyId?: string | null;
		label?: string | null;
		employmentTypes?: Array<string> | null;
		archivedAt?: HumaansJsonValue | null;
		isArchived?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'contractTypes.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'contractTypes.get': {
		id?: string | null;
		companyId?: string | null;
		label?: string | null;
		employmentTypes?: Array<string> | null;
		archivedAt?: HumaansJsonValue | null;
		isArchived?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'contractTypes.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			companyId?: string | null;
			label?: string | null;
			employmentTypes?: Array<string> | null;
			archivedAt?: HumaansJsonValue | null;
			isArchived?: boolean | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'contractTypes.update': {
		id?: string | null;
		companyId?: string | null;
		label?: string | null;
		employmentTypes?: Array<string> | null;
		archivedAt?: HumaansJsonValue | null;
		isArchived?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'customFields.create': {
		id?: string | null;
		companyId?: string | null;
		name?: string | null;
		section?: string | null;
		resourceId?: string | null;
		type?: string | null;
		config?: Record<string, HumaansJsonValue> | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'customFields.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'customFields.get': {
		id?: string | null;
		companyId?: string | null;
		name?: string | null;
		section?: string | null;
		resourceId?: string | null;
		type?: string | null;
		config?: Record<string, HumaansJsonValue> | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'customFields.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			companyId?: string | null;
			name?: string | null;
			section?: string | null;
			resourceId?: string | null;
			type?: string | null;
			config?: Record<string, HumaansJsonValue> | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'customFields.update': {
		id?: string | null;
		companyId?: string | null;
		name?: string | null;
		section?: string | null;
		resourceId?: string | null;
		type?: string | null;
		config?: Record<string, HumaansJsonValue> | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'customValues.create': {
		id?: string | null;
		personId?: string | null;
		customFieldId?: string | null;
		resourceId?: string | null;
		value?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'customValues.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'customValues.get': {
		id?: string | null;
		personId?: string | null;
		customFieldId?: string | null;
		resourceId?: string | null;
		value?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'customValues.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			customFieldId?: string | null;
			resourceId?: string | null;
			value?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'customValues.update': {
		id?: string | null;
		personId?: string | null;
		customFieldId?: string | null;
		resourceId?: string | null;
		value?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'dataExports.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'documentTypes.create': {
		id?: string | null;
		name?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'documentTypes.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'documentTypes.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			name?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'documentTypes.update': {
		id?: string | null;
		name?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'documents.create': {
		id?: string | null;
		personId?: string | null;
		name?: string | null;
		link?: string | null;
		fileId?: HumaansJsonValue | null;
		file?: {
			id?: string | null;
			url?: string | null;
			filename?: string | null;
		} | null;
		source?: HumaansJsonValue | null;
		sourceId?: HumaansJsonValue | null;
		issueDate?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'documents.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'documents.get': {
		id?: string | null;
		personId?: string | null;
		name?: string | null;
		link?: string | null;
		fileId?: HumaansJsonValue | null;
		file?: {
			id?: string | null;
			url?: string | null;
			filename?: string | null;
		} | null;
		source?: HumaansJsonValue | null;
		sourceId?: HumaansJsonValue | null;
		issueDate?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'documents.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			name?: string | null;
			link?: string | null;
			fileId?: HumaansJsonValue | null;
			file?: {
				id?: string | null;
				url?: string | null;
				filename?: string | null;
			} | null;
			source?: HumaansJsonValue | null;
			sourceId?: HumaansJsonValue | null;
			issueDate?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'documents.update': {
		id?: string | null;
		personId?: string | null;
		name?: string | null;
		link?: string | null;
		fileId?: HumaansJsonValue | null;
		file?: {
			id?: string | null;
			url?: string | null;
			filename?: string | null;
		} | null;
		source?: HumaansJsonValue | null;
		sourceId?: HumaansJsonValue | null;
		issueDate?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'emergencyContacts.create': {
		id?: string | null;
		personId?: string | null;
		name?: string | null;
		email?: string | null;
		phoneNumber?: string | null;
		formattedPhoneNumber?: string | null;
		relationship?: string | null;
		isPrimary?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'emergencyContacts.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'emergencyContacts.get': {
		id?: string | null;
		personId?: string | null;
		name?: string | null;
		email?: string | null;
		phoneNumber?: string | null;
		formattedPhoneNumber?: string | null;
		relationship?: string | null;
		isPrimary?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'emergencyContacts.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			name?: string | null;
			email?: string | null;
			phoneNumber?: string | null;
			formattedPhoneNumber?: string | null;
			relationship?: string | null;
			isPrimary?: boolean | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'emergencyContacts.update': {
		id?: string | null;
		personId?: string | null;
		name?: string | null;
		email?: string | null;
		phoneNumber?: string | null;
		formattedPhoneNumber?: string | null;
		relationship?: string | null;
		isPrimary?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'employmentTerms.create': {
		id?: string | null;
		personId?: string | null;
		effectiveDate?: string | null;
		endDate?: HumaansJsonValue | null;
		employmentType?: string | null;
		contractTypeId?: string | null;
		workArrangement?: string | null;
		locationId?: string | null;
		remoteAddress?: HumaansJsonValue | null;
		remotePostcode?: HumaansJsonValue | null;
		remoteCity?: HumaansJsonValue | null;
		remoteState?: HumaansJsonValue | null;
		remoteCountryCode?: HumaansJsonValue | null;
		remoteTimezone?: HumaansJsonValue | null;
		remoteRegionCode?: HumaansJsonValue | null;
		note?: HumaansJsonValue | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deletedAt?: HumaansJsonValue | null;
	};
	'employmentTerms.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'employmentTerms.get': {
		id?: string | null;
		personId?: string | null;
		effectiveDate?: string | null;
		endDate?: HumaansJsonValue | null;
		employmentType?: string | null;
		contractTypeId?: string | null;
		workArrangement?: string | null;
		locationId?: string | null;
		remoteAddress?: HumaansJsonValue | null;
		remotePostcode?: HumaansJsonValue | null;
		remoteCity?: HumaansJsonValue | null;
		remoteState?: HumaansJsonValue | null;
		remoteCountryCode?: HumaansJsonValue | null;
		remoteTimezone?: HumaansJsonValue | null;
		remoteRegionCode?: HumaansJsonValue | null;
		note?: HumaansJsonValue | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deletedAt?: HumaansJsonValue | null;
	};
	'employmentTerms.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			effectiveDate?: string | null;
			endDate?: HumaansJsonValue | null;
			employmentType?: string | null;
			contractTypeId?: string | null;
			workArrangement?: string | null;
			locationId?: string | null;
			remoteAddress?: HumaansJsonValue | null;
			remotePostcode?: HumaansJsonValue | null;
			remoteCity?: HumaansJsonValue | null;
			remoteState?: HumaansJsonValue | null;
			remoteCountryCode?: HumaansJsonValue | null;
			remoteTimezone?: HumaansJsonValue | null;
			remoteRegionCode?: HumaansJsonValue | null;
			note?: HumaansJsonValue | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			deletedAt?: HumaansJsonValue | null;
		}> | null;
	};
	'employmentTerms.update': {
		id?: string | null;
		personId?: string | null;
		effectiveDate?: string | null;
		endDate?: HumaansJsonValue | null;
		employmentType?: string | null;
		contractTypeId?: string | null;
		workArrangement?: string | null;
		locationId?: HumaansJsonValue | null;
		remoteAddress?: string | null;
		remotePostcode?: string | null;
		remoteCity?: string | null;
		remoteState?: string | null;
		remoteCountryCode?: string | null;
		remoteTimezone?: HumaansJsonValue | null;
		remoteRegionCode?: HumaansJsonValue | null;
		note?: HumaansJsonValue | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deletedAt?: HumaansJsonValue | null;
	};
	'equipment.create': {
		id?: string | null;
		personId?: string | null;
		type?: string | null;
		name?: string | null;
		serialNumber?: string | null;
		cost?: string | null;
		currency?: string | null;
		note?: string | null;
		fileId?: HumaansJsonValue | null;
		file?: HumaansJsonValue | null;
		issueDate?: string | null;
		receiptDate?: string | null;
		collectionDate?: HumaansJsonValue | null;
		collectedBy?: HumaansJsonValue | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'equipment.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'equipment.get': {
		id?: string | null;
		personId?: string | null;
		type?: string | null;
		name?: string | null;
		serialNumber?: string | null;
		cost?: string | null;
		currency?: string | null;
		note?: string | null;
		fileId?: HumaansJsonValue | null;
		file?: HumaansJsonValue | null;
		issueDate?: string | null;
		receiptDate?: string | null;
		collectionDate?: HumaansJsonValue | null;
		collectedBy?: HumaansJsonValue | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'equipment.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			type?: string | null;
			name?: string | null;
			serialNumber?: string | null;
			cost?: string | null;
			currency?: string | null;
			note?: string | null;
			fileId?: HumaansJsonValue | null;
			file?: HumaansJsonValue | null;
			issueDate?: string | null;
			receiptDate?: string | null;
			collectionDate?: HumaansJsonValue | null;
			collectedBy?: HumaansJsonValue | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'equipment.update': {
		id?: string | null;
		personId?: string | null;
		type?: string | null;
		name?: string | null;
		serialNumber?: string | null;
		cost?: string | null;
		currency?: string | null;
		note?: string | null;
		fileId?: HumaansJsonValue | null;
		file?: HumaansJsonValue | null;
		issueDate?: string | null;
		receiptDate?: string | null;
		collectionDate?: HumaansJsonValue | null;
		collectedBy?: HumaansJsonValue | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'equipmentNames.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			companyId?: string | null;
			value?: string | null;
			isDefault?: boolean | null;
			isUsed?: boolean | null;
		}> | null;
	};
	'equipmentTypes.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			companyId?: string | null;
			value?: string | null;
			isDefault?: boolean | null;
			isUsed?: boolean | null;
		}> | null;
	};
	'identityDocumentTypes.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			value?: string | null;
		}> | null;
	};
	'identityDocuments.create': {
		id?: string | null;
		personId?: string | null;
		type?: string | null;
		number?: string | null;
		countryCode?: string | null;
		expiryDate?: string | null;
		note?: HumaansJsonValue | null;
		fileId?: string | null;
		file?: {
			id?: string | null;
			url?: string | null;
			filename?: string | null;
		} | null;
		verifiedBy?: string | null;
		verifiedAt?: string | null;
		isVerified?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'identityDocuments.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'identityDocuments.get': {
		id?: string | null;
		personId?: string | null;
		type?: string | null;
		number?: string | null;
		countryCode?: string | null;
		expiryDate?: string | null;
		note?: HumaansJsonValue | null;
		fileId?: string | null;
		file?: {
			id?: string | null;
			url?: string | null;
			filename?: string | null;
		} | null;
		verifiedBy?: string | null;
		verifiedAt?: string | null;
		isVerified?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'identityDocuments.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			type?: string | null;
			number?: string | null;
			countryCode?: string | null;
			expiryDate?: string | null;
			note?: HumaansJsonValue | null;
			fileId?: string | null;
			file?: {
				id?: string | null;
				url?: string | null;
				filename?: string | null;
			} | null;
			verifiedBy?: string | null;
			verifiedAt?: string | null;
			isVerified?: boolean | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'identityDocuments.update': {
		id?: string | null;
		personId?: string | null;
		type?: string | null;
		number?: string | null;
		countryCode?: string | null;
		expiryDate?: string | null;
		note?: HumaansJsonValue | null;
		fileId?: string | null;
		file?: {
			id?: string | null;
			url?: string | null;
			filename?: string | null;
		} | null;
		verifiedBy?: string | null;
		verifiedAt?: string | null;
		isVerified?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'jobLibraryLevels.create': {
		id?: string | null;
		track?: string | null;
		name?: string | null;
		code?: string | null;
		grade?: number | null;
		status?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deletedAt?: HumaansJsonValue | null;
	};
	'jobLibraryLevels.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'jobLibraryLevels.get': {
		id?: string | null;
		track?: string | null;
		name?: string | null;
		code?: string | null;
		grade?: number | null;
		status?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deletedAt?: HumaansJsonValue | null;
	};
	'jobLibraryLevels.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			track?: string | null;
			name?: string | null;
			code?: string | null;
			grade?: number | null;
			status?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			deletedAt?: HumaansJsonValue | null;
		}> | null;
	};
	'jobLibraryLevels.update': {
		id?: string | null;
		track?: string | null;
		name?: string | null;
		code?: string | null;
		grade?: number | null;
		status?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deletedAt?: HumaansJsonValue | null;
	};
	'jobLibraryProfiles.create': {
		id?: string | null;
		jobLibraryRoleId?: string | null;
		jobLibraryLevelId?: string | null;
		code?: string | null;
		jobTitle?: string | null;
		externalTitle?: string | null;
		description?: string | null;
		status?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deletedAt?: HumaansJsonValue | null;
	};
	'jobLibraryProfiles.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'jobLibraryProfiles.get': {
		id?: string | null;
		jobLibraryRoleId?: string | null;
		jobLibraryLevelId?: string | null;
		code?: string | null;
		jobTitle?: string | null;
		externalTitle?: string | null;
		description?: string | null;
		status?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deletedAt?: HumaansJsonValue | null;
	};
	'jobLibraryProfiles.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			jobLibraryRoleId?: string | null;
			jobLibraryLevelId?: string | null;
			code?: string | null;
			jobTitle?: string | null;
			externalTitle?: string | null;
			description?: string | null;
			status?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			deletedAt?: HumaansJsonValue | null;
		}> | null;
	};
	'jobLibraryProfiles.update': {
		id?: string | null;
		jobLibraryRoleId?: string | null;
		jobLibraryLevelId?: string | null;
		code?: string | null;
		jobTitle?: string | null;
		externalTitle?: string | null;
		description?: string | null;
		status?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deletedAt?: HumaansJsonValue | null;
	};
	'jobLibraryRoles.create': {
		id?: string | null;
		code?: string | null;
		name?: string | null;
		jobFunction?: string | null;
		jobFamily?: string | null;
		status?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deletedAt?: HumaansJsonValue | null;
	};
	'jobLibraryRoles.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'jobLibraryRoles.get': {
		id?: string | null;
		code?: string | null;
		name?: string | null;
		jobFunction?: string | null;
		jobFamily?: string | null;
		status?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deletedAt?: HumaansJsonValue | null;
	};
	'jobLibraryRoles.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			code?: string | null;
			name?: string | null;
			jobFunction?: string | null;
			jobFamily?: string | null;
			status?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			deletedAt?: HumaansJsonValue | null;
		}> | null;
	};
	'jobLibraryRoles.update': {
		id?: string | null;
		code?: string | null;
		name?: string | null;
		jobFunction?: string | null;
		jobFamily?: string | null;
		status?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deletedAt?: HumaansJsonValue | null;
	};
	'jobRoles.create': {
		id?: string | null;
		personId?: string | null;
		jobTitle?: string | null;
		department?: string | null;
		effectiveDate?: string | null;
		endDate?: string | null;
		reportingTo?: string | null;
		note?: string | null;
		jobLibraryProfileId?: string | null;
		jobLibraryLevelId?: string | null;
		jobLibraryLevelCode?: string | null;
		jobLibraryLevelName?: string | null;
		jobLibraryLevelTrack?: string | null;
		jobLibraryLevelGrade?: number | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deletedAt?: HumaansJsonValue | null;
	};
	'jobRoles.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'jobRoles.get': {
		id?: string | null;
		personId?: string | null;
		jobTitle?: string | null;
		department?: string | null;
		effectiveDate?: string | null;
		endDate?: string | null;
		reportingTo?: string | null;
		note?: string | null;
		jobLibraryProfileId?: string | null;
		jobLibraryLevelId?: string | null;
		jobLibraryLevelCode?: string | null;
		jobLibraryLevelName?: string | null;
		jobLibraryLevelTrack?: string | null;
		jobLibraryLevelGrade?: number | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deletedAt?: HumaansJsonValue | null;
	};
	'jobRoles.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			jobTitle?: string | null;
			department?: string | null;
			effectiveDate?: string | null;
			endDate?: string | null;
			reportingTo?: string | null;
			note?: string | null;
			jobLibraryProfileId?: string | null;
			jobLibraryLevelId?: string | null;
			jobLibraryLevelCode?: string | null;
			jobLibraryLevelName?: string | null;
			jobLibraryLevelTrack?: string | null;
			jobLibraryLevelGrade?: number | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			deletedAt?: HumaansJsonValue | null;
		}> | null;
	};
	'jobRoles.update': {
		id?: string | null;
		personId?: string | null;
		jobTitle?: string | null;
		department?: string | null;
		effectiveDate?: string | null;
		endDate?: string | null;
		reportingTo?: string | null;
		note?: string | null;
		jobLibraryProfileId?: string | null;
		jobLibraryLevelId?: string | null;
		jobLibraryLevelCode?: string | null;
		jobLibraryLevelName?: string | null;
		jobLibraryLevelTrack?: string | null;
		jobLibraryLevelGrade?: number | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deletedAt?: HumaansJsonValue | null;
	};
	'leavingReasons.create': {
		id?: string | null;
		companyId?: string | null;
		label?: string | null;
		systemKey?: string | null;
		isVoluntary?: boolean | null;
		archivedAt?: HumaansJsonValue | null;
		isArchived?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'leavingReasons.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'leavingReasons.get': {
		id?: string | null;
		companyId?: string | null;
		label?: string | null;
		systemKey?: string | null;
		isVoluntary?: boolean | null;
		archivedAt?: HumaansJsonValue | null;
		isArchived?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'leavingReasons.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			companyId?: string | null;
			label?: string | null;
			systemKey?: string | null;
			isVoluntary?: boolean | null;
			archivedAt?: HumaansJsonValue | null;
			isArchived?: boolean | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'leavingReasons.update': {
		id?: string | null;
		companyId?: string | null;
		label?: string | null;
		systemKey?: string | null;
		isVoluntary?: boolean | null;
		archivedAt?: HumaansJsonValue | null;
		isArchived?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'locations.create': {
		id?: string | null;
		companyId?: string | null;
		label?: string | null;
		displayName?: string | null;
		code?: string | null;
		address?: string | null;
		postcode?: string | null;
		city?: string | null;
		state?: HumaansJsonValue | null;
		country?: string | null;
		regionCode?: HumaansJsonValue | null;
		countryCode?: string | null;
		timezone?: string | null;
		timeAwayPolicyId?: string | null;
		timeAwayPolicyEffectiveDate?: string | null;
		workingPatternId?: string | null;
		workingPatternEffectiveDate?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'locations.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'locations.get': {
		id?: string | null;
		companyId?: string | null;
		label?: string | null;
		displayName?: string | null;
		code?: string | null;
		address?: string | null;
		postcode?: string | null;
		city?: string | null;
		state?: HumaansJsonValue | null;
		country?: string | null;
		regionCode?: HumaansJsonValue | null;
		countryCode?: string | null;
		timezone?: string | null;
		timeAwayPolicyId?: string | null;
		timeAwayPolicyEffectiveDate?: string | null;
		workingPatternId?: string | null;
		workingPatternEffectiveDate?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'locations.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			companyId?: string | null;
			label?: string | null;
			displayName?: string | null;
			code?: string | null;
			address?: string | null;
			postcode?: string | null;
			city?: string | null;
			state?: HumaansJsonValue | null;
			country?: string | null;
			regionCode?: HumaansJsonValue | null;
			countryCode?: string | null;
			timezone?: string | null;
			timeAwayPolicyId?: string | null;
			timeAwayPolicyEffectiveDate?: string | null;
			workingPatternId?: string | null;
			workingPatternEffectiveDate?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'locations.update': {
		id?: string | null;
		companyId?: string | null;
		label?: string | null;
		displayName?: string | null;
		code?: string | null;
		address?: string | null;
		postcode?: string | null;
		city?: string | null;
		state?: HumaansJsonValue | null;
		country?: string | null;
		regionCode?: HumaansJsonValue | null;
		countryCode?: string | null;
		timezone?: string | null;
		timeAwayPolicyId?: string | null;
		timeAwayPolicyEffectiveDate?: string | null;
		workingPatternId?: string | null;
		workingPatternEffectiveDate?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'me.list': {
		id?: string | null;
		companyId?: string | null;
		spaceId?: string | null;
		firstName?: string | null;
		middleName?: HumaansJsonValue | null;
		lastName?: string | null;
		preferredName?: HumaansJsonValue | null;
		email?: string | null;
		locationId?: string | null;
		remoteCity?: HumaansJsonValue | null;
		remoteRegionCode?: HumaansJsonValue | null;
		remoteCountryCode?: HumaansJsonValue | null;
		remoteTimezone?: HumaansJsonValue | null;
		personalEmail?: string | null;
		phoneNumber?: string | null;
		formattedPhoneNumber?: string | null;
		personalPhoneNumber?: HumaansJsonValue | null;
		formattedPersonalPhoneNumber?: HumaansJsonValue | null;
		gender?: string | null;
		birthday?: string | null;
		shortBirthday?: string | null;
		profilePhotoId?: string | null;
		profilePhoto?: {
			id?: string | null;
			filename?: string | null;
			variants?: {
				'64'?: string | null;
				'96'?: string | null;
				'104'?: string | null;
				'136'?: string | null;
				'156'?: string | null;
				'204'?: string | null;
				'320'?: string | null;
				'480'?: string | null;
			} | null;
		} | null;
		nationality?: string | null;
		nationalities?: Array<string> | null;
		spokenLanguages?: Array<string> | null;
		dietaryPreference?: string | null;
		foodAllergies?: Array<string> | null;
		address?: string | null;
		city?: string | null;
		state?: HumaansJsonValue | null;
		postcode?: string | null;
		countryCode?: string | null;
		country?: string | null;
		bio?: string | null;
		linkedIn?: HumaansJsonValue | null;
		twitter?: HumaansJsonValue | null;
		github?: HumaansJsonValue | null;
		employmentStartDate?: string | null;
		firstWorkingDay?: string | null;
		employmentEndDate?: HumaansJsonValue | null;
		lastWorkingDay?: string | null;
		probationEndDate?: HumaansJsonValue | null;
		turnoverImpact?: HumaansJsonValue | null;
		isManager?: boolean | null;
		workingDays?: Array<{
			day?: string | null;
		}> | null;
		publicHolidayCalendarId?: string | null;
		leavingReason?: HumaansJsonValue | null;
		leavingReasonId?: HumaansJsonValue | null;
		leavingNote?: HumaansJsonValue | null;
		leavingFileId?: HumaansJsonValue | null;
		contractType?: string | null;
		employeeId?: HumaansJsonValue | null;
		taxCode?: string | null;
		teams?: Array<{
			name?: string | null;
		}> | null;
		status?: string | null;
		isVerified?: boolean | null;
		isWorkEmailHidden?: boolean | null;

		source?: HumaansJsonValue | null;
		sourceId?: HumaansJsonValue | null;
		timezone?: string | null;
		payrollProvider?: HumaansJsonValue | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		data?: Array<Record<string, HumaansJsonValue>> | null;
	};
	'orgHierarchies.get': {
		id?: string | null;
		name?: string | null;
		code?: string | null;
		isPrimary?: boolean | null;
		isArchived?: boolean | null;
		orgUnitTypes?: Array<{
			id?: string | null;
			code?: string | null;
			name?: string | null;
		}> | null;
		reportingRole?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'orgHierarchies.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			name?: string | null;
			code?: string | null;
			isPrimary?: boolean | null;
			isArchived?: boolean | null;
			orgUnitTypes?: Array<{
				id?: string | null;
				code?: string | null;
				name?: string | null;
			}> | null;
			reportingRole?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'orgUnitAssignments.get': {
		id?: string | null;
		personId?: string | null;
		orgUnitId?: string | null;
		effectiveDate?: string | null;
		endDate?: HumaansJsonValue | null;
		orgHierarchyId?: string | null;
		isPrimaryHierarchy?: boolean | null;
		isPrimaryAssignment?: boolean | null;
		reportingTo?: string | null;
		reportingRelationship?: {
			source?: Record<string, HumaansJsonValue> | null;
		} | null;
		custom?: {
			costCentre?: {
				value?: string | null;
			} | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'orgUnitAssignments.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			orgUnitId?: string | null;
			effectiveDate?: string | null;
			endDate?: HumaansJsonValue | null;
			orgHierarchyId?: string | null;
			isPrimaryHierarchy?: boolean | null;
			isPrimaryAssignment?: boolean | null;
			reportingTo?: string | null;
			reportingRelationship?: {
				source?: Record<string, HumaansJsonValue> | null;
			} | null;
			custom?: {
				costCentre?: {
					value?: string | null;
				} | null;
			} | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'orgUnits.get': {
		id?: string | null;
		name?: string | null;
		code?: string | null;
		isArchived?: boolean | null;
		custom?: {
			costCentre?: {
				value?: string | null;
			} | null;
		} | null;
		parentId?: HumaansJsonValue | null;
		orgHierarchyId?: string | null;
		reportingLeaderId?: string | null;
		reportingRelationship?: {
			name?: string | null;
			source?: {
				type?: string | null;
				orgUnitId?: string | null;
			} | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deletedAt?: HumaansJsonValue | null;
	};
	'orgUnits.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			name?: string | null;
			code?: string | null;
			isArchived?: boolean | null;
			custom?: {
				costCentre?: {
					value?: string | null;
				} | null;
			} | null;
			parentId?: HumaansJsonValue | null;
			orgHierarchyId?: string | null;
			reportingLeaderId?: string | null;
			reportingRelationship?: {
				name?: string | null;
				source?: {
					type?: string | null;
					orgUnitId?: string | null;
				} | null;
			} | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			deletedAt?: HumaansJsonValue | null;
		}> | null;
	};
	'people.create': {
		id?: string | null;
		companyId?: string | null;
		spaceId?: string | null;
		firstName?: string | null;
		middleName?: HumaansJsonValue | null;
		lastName?: string | null;
		preferredName?: HumaansJsonValue | null;
		email?: string | null;
		locationId?: string | null;
		remoteCity?: HumaansJsonValue | null;
		remoteRegionCode?: HumaansJsonValue | null;
		remoteCountryCode?: HumaansJsonValue | null;
		remoteTimezone?: HumaansJsonValue | null;
		personalEmail?: string | null;
		phoneNumber?: string | null;
		formattedPhoneNumber?: string | null;
		personalPhoneNumber?: HumaansJsonValue | null;
		formattedPersonalPhoneNumber?: HumaansJsonValue | null;
		gender?: string | null;
		birthday?: string | null;
		shortBirthday?: string | null;
		profilePhotoId?: string | null;
		profilePhoto?: {
			id?: string | null;
			filename?: string | null;
			variants?: {
				'64'?: string | null;
				'96'?: string | null;
				'104'?: string | null;
				'136'?: string | null;
				'156'?: string | null;
				'204'?: string | null;
				'320'?: string | null;
				'480'?: string | null;
			} | null;
		} | null;
		nationality?: string | null;
		nationalities?: Array<string> | null;
		spokenLanguages?: Array<string> | null;
		dietaryPreference?: string | null;
		foodAllergies?: Array<string> | null;
		address?: string | null;
		city?: string | null;
		state?: HumaansJsonValue | null;
		postcode?: string | null;
		countryCode?: string | null;
		country?: string | null;
		bio?: string | null;
		linkedIn?: HumaansJsonValue | null;
		twitter?: HumaansJsonValue | null;
		github?: HumaansJsonValue | null;
		employmentStartDate?: string | null;
		firstWorkingDay?: string | null;
		employmentEndDate?: HumaansJsonValue | null;
		lastWorkingDay?: string | null;
		probationEndDate?: HumaansJsonValue | null;
		turnoverImpact?: HumaansJsonValue | null;
		isManager?: boolean | null;
		workingDays?: Array<{
			day?: string | null;
		}> | null;
		publicHolidayCalendarId?: string | null;
		leavingReason?: HumaansJsonValue | null;
		leavingReasonId?: HumaansJsonValue | null;
		leavingNote?: HumaansJsonValue | null;
		leavingFileId?: HumaansJsonValue | null;
		contractType?: string | null;
		employeeId?: HumaansJsonValue | null;
		taxCode?: string | null;
		teams?: Array<{
			name?: string | null;
		}> | null;
		status?: string | null;
		isVerified?: boolean | null;
		isWorkEmailHidden?: boolean | null;

		source?: HumaansJsonValue | null;
		sourceId?: HumaansJsonValue | null;
		timezone?: string | null;
		payrollProvider?: HumaansJsonValue | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'people.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'people.get': {
		id?: string | null;
		companyId?: string | null;
		spaceId?: string | null;
		firstName?: string | null;
		middleName?: HumaansJsonValue | null;
		lastName?: string | null;
		preferredName?: HumaansJsonValue | null;
		email?: string | null;
		locationId?: string | null;
		remoteCity?: HumaansJsonValue | null;
		remoteRegionCode?: HumaansJsonValue | null;
		remoteCountryCode?: HumaansJsonValue | null;
		remoteTimezone?: HumaansJsonValue | null;
		personalEmail?: string | null;
		phoneNumber?: string | null;
		formattedPhoneNumber?: string | null;
		personalPhoneNumber?: HumaansJsonValue | null;
		formattedPersonalPhoneNumber?: HumaansJsonValue | null;
		gender?: string | null;
		birthday?: string | null;
		shortBirthday?: string | null;
		profilePhotoId?: string | null;
		profilePhoto?: {
			id?: string | null;
			filename?: string | null;
			variants?: {
				'64'?: string | null;
				'96'?: string | null;
				'104'?: string | null;
				'136'?: string | null;
				'156'?: string | null;
				'204'?: string | null;
				'320'?: string | null;
				'480'?: string | null;
			} | null;
		} | null;
		nationality?: string | null;
		nationalities?: Array<string> | null;
		spokenLanguages?: Array<string> | null;
		dietaryPreference?: string | null;
		foodAllergies?: Array<string> | null;
		address?: string | null;
		city?: string | null;
		state?: HumaansJsonValue | null;
		postcode?: string | null;
		countryCode?: string | null;
		country?: string | null;
		bio?: string | null;
		linkedIn?: HumaansJsonValue | null;
		twitter?: HumaansJsonValue | null;
		github?: HumaansJsonValue | null;
		employmentStartDate?: string | null;
		firstWorkingDay?: string | null;
		employmentEndDate?: HumaansJsonValue | null;
		lastWorkingDay?: string | null;
		probationEndDate?: HumaansJsonValue | null;
		turnoverImpact?: HumaansJsonValue | null;
		isManager?: boolean | null;
		workingDays?: Array<{
			day?: string | null;
		}> | null;
		publicHolidayCalendarId?: string | null;
		leavingReason?: HumaansJsonValue | null;
		leavingReasonId?: HumaansJsonValue | null;
		leavingNote?: HumaansJsonValue | null;
		leavingFileId?: HumaansJsonValue | null;
		contractType?: string | null;
		employeeId?: HumaansJsonValue | null;
		taxCode?: string | null;
		teams?: Array<{
			name?: string | null;
		}> | null;
		status?: string | null;
		isVerified?: boolean | null;
		isWorkEmailHidden?: boolean | null;

		source?: HumaansJsonValue | null;
		sourceId?: HumaansJsonValue | null;
		timezone?: string | null;
		payrollProvider?: HumaansJsonValue | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'people.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			companyId?: string | null;
			spaceId?: string | null;
			firstName?: string | null;
			middleName?: HumaansJsonValue | null;
			lastName?: string | null;
			preferredName?: HumaansJsonValue | null;
			email?: string | null;
			locationId?: string | null;
			remoteCity?: HumaansJsonValue | null;
			remoteRegionCode?: HumaansJsonValue | null;
			remoteCountryCode?: HumaansJsonValue | null;
			remoteTimezone?: HumaansJsonValue | null;
			personalEmail?: string | null;
			phoneNumber?: string | null;
			formattedPhoneNumber?: string | null;
			personalPhoneNumber?: HumaansJsonValue | null;
			formattedPersonalPhoneNumber?: HumaansJsonValue | null;
			gender?: string | null;
			birthday?: string | null;
			shortBirthday?: string | null;
			profilePhotoId?: string | null;
			profilePhoto?: {
				id?: string | null;
				filename?: string | null;
				variants?: {
					'64'?: string | null;
					'96'?: string | null;
					'104'?: string | null;
					'136'?: string | null;
					'156'?: string | null;
					'204'?: string | null;
					'320'?: string | null;
					'480'?: string | null;
				} | null;
			} | null;
			nationality?: string | null;
			nationalities?: Array<string> | null;
			spokenLanguages?: Array<string> | null;
			dietaryPreference?: string | null;
			foodAllergies?: Array<string> | null;
			address?: string | null;
			city?: string | null;
			state?: HumaansJsonValue | null;
			postcode?: string | null;
			countryCode?: string | null;
			country?: string | null;
			bio?: string | null;
			linkedIn?: HumaansJsonValue | null;
			twitter?: HumaansJsonValue | null;
			github?: HumaansJsonValue | null;
			employmentStartDate?: string | null;
			firstWorkingDay?: string | null;
			employmentEndDate?: HumaansJsonValue | null;
			lastWorkingDay?: string | null;
			probationEndDate?: HumaansJsonValue | null;
			turnoverImpact?: HumaansJsonValue | null;
			isManager?: boolean | null;
			workingDays?: Array<{
				day?: string | null;
			}> | null;
			publicHolidayCalendarId?: string | null;
			leavingReason?: HumaansJsonValue | null;
			leavingReasonId?: HumaansJsonValue | null;
			leavingNote?: HumaansJsonValue | null;
			leavingFileId?: HumaansJsonValue | null;
			contractType?: string | null;
			employeeId?: HumaansJsonValue | null;
			taxCode?: string | null;
			teams?: Array<{
				name?: string | null;
			}> | null;
			status?: string | null;
			isVerified?: boolean | null;
			isWorkEmailHidden?: boolean | null;

			source?: HumaansJsonValue | null;
			sourceId?: HumaansJsonValue | null;
			timezone?: string | null;
			payrollProvider?: HumaansJsonValue | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'people.update': {
		id?: string | null;
		companyId?: string | null;
		spaceId?: string | null;
		firstName?: string | null;
		middleName?: HumaansJsonValue | null;
		lastName?: string | null;
		preferredName?: HumaansJsonValue | null;
		email?: string | null;
		locationId?: string | null;
		remoteCity?: HumaansJsonValue | null;
		remoteRegionCode?: HumaansJsonValue | null;
		remoteCountryCode?: HumaansJsonValue | null;
		remoteTimezone?: HumaansJsonValue | null;
		personalEmail?: string | null;
		phoneNumber?: string | null;
		formattedPhoneNumber?: string | null;
		personalPhoneNumber?: HumaansJsonValue | null;
		formattedPersonalPhoneNumber?: HumaansJsonValue | null;
		gender?: string | null;
		birthday?: string | null;
		shortBirthday?: string | null;
		profilePhotoId?: string | null;
		profilePhoto?: {
			id?: string | null;
			filename?: string | null;
			variants?: {
				'64'?: string | null;
				'96'?: string | null;
				'104'?: string | null;
				'136'?: string | null;
				'156'?: string | null;
				'204'?: string | null;
				'320'?: string | null;
				'480'?: string | null;
			} | null;
		} | null;
		nationality?: string | null;
		nationalities?: Array<string> | null;
		spokenLanguages?: Array<string> | null;
		dietaryPreference?: string | null;
		foodAllergies?: Array<string> | null;
		address?: string | null;
		city?: string | null;
		state?: HumaansJsonValue | null;
		postcode?: string | null;
		countryCode?: string | null;
		country?: string | null;
		bio?: string | null;
		linkedIn?: HumaansJsonValue | null;
		twitter?: HumaansJsonValue | null;
		github?: HumaansJsonValue | null;
		employmentStartDate?: string | null;
		firstWorkingDay?: string | null;
		employmentEndDate?: HumaansJsonValue | null;
		lastWorkingDay?: string | null;
		probationEndDate?: HumaansJsonValue | null;
		turnoverImpact?: HumaansJsonValue | null;
		isManager?: boolean | null;
		workingDays?: Array<{
			day?: string | null;
		}> | null;
		publicHolidayCalendarId?: string | null;
		leavingReason?: HumaansJsonValue | null;
		leavingReasonId?: HumaansJsonValue | null;
		leavingNote?: HumaansJsonValue | null;
		leavingFileId?: HumaansJsonValue | null;
		contractType?: string | null;
		employeeId?: HumaansJsonValue | null;
		taxCode?: string | null;
		teams?: Array<{
			name?: string | null;
		}> | null;
		status?: string | null;
		isVerified?: boolean | null;
		isWorkEmailHidden?: boolean | null;

		source?: HumaansJsonValue | null;
		sourceId?: HumaansJsonValue | null;
		timezone?: string | null;
		payrollProvider?: HumaansJsonValue | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'performanceCycleInstances.get': {
		id?: string | null;
		performanceCycleId?: string | null;
		personId?: string | null;
		releasedAt?: string | null;
		releasedBy?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'performanceCycleInstances.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			performanceCycleId?: string | null;
			personId?: string | null;
			releasedAt?: string | null;
			releasedBy?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'performanceCycleReviewTemplates.get': {
		id?: string | null;
		performanceCycleId?: string | null;
		title?: string | null;
		templateType?: string | null;
		fields?: Array<{
			id?: string | null;
			type?: string | null;
			content?: string | null;
		}> | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'performanceCycleReviewTemplates.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			performanceCycleId?: string | null;
			title?: string | null;
			templateType?: string | null;
			fields?: Array<{
				id?: string | null;
				type?: string | null;
				content?: string | null;
			}> | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'performanceCycleReviews.get': {
		id?: string | null;
		performanceCycleInstanceId?: string | null;
		subjectId?: string | null;
		reviewerId?: string | null;
		reviewType?: string | null;
		responses?: {
			nB3xOmaAl0hx7FkGi2OBSqEp?: string | null;
			qR9yPzCdk2jv8WnHt5KDUfXm?: {
				value?: number | null;
				furtherComments?: string | null;
			} | null;
		} | null;
		submittedAt?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'performanceCycleReviews.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			performanceCycleInstanceId?: string | null;
			subjectId?: string | null;
			reviewerId?: string | null;
			reviewType?: string | null;
			responses?: {
				nB3xOmaAl0hx7FkGi2OBSqEp?: string | null;
				qR9yPzCdk2jv8WnHt5KDUfXm?: {
					value?: number | null;
					furtherComments?: string | null;
				} | null;
			} | null;
			submittedAt?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'performanceCycles.get': {
		id?: string | null;
		companyId?: string | null;
		title?: string | null;
		status?: string | null;
		previousPerformanceCycleId?: string | null;
		completedAt?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'performanceCycles.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			companyId?: string | null;
			title?: string | null;
			status?: string | null;
			previousPerformanceCycleId?: string | null;
			completedAt?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'publicHolidayCalendarDays.create': {
		id?: string | null;
		companyId?: string | null;
		name?: string | null;
		date?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'publicHolidayCalendarDays.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'publicHolidayCalendarDays.get': {
		id?: string | null;
		companyId?: string | null;
		name?: string | null;
		date?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'publicHolidayCalendarDays.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			companyId?: string | null;
			name?: string | null;
			date?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'publicHolidayCalendarDays.update': {
		id?: string | null;
		companyId?: string | null;
		name?: string | null;
		date?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'publicHolidayCalendars.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			companyId?: string | null;
			name?: string | null;
			countryCode?: string | null;
			country?: string | null;
			regionCode?: HumaansJsonValue | null;
			region?: HumaansJsonValue | null;
			dayCount?: number | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'publicHolidays.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			date?: string | null;
			name?: string | null;
		}> | null;
	};
	'spaces.create': {
		id?: string | null;
		companyId?: string | null;
		name?: string | null;
		logo?: {
			id?: string | null;
			filename?: string | null;
			variants?: {
				'64'?: string | null;
				'96'?: string | null;
				'104'?: string | null;
				'136'?: string | null;
				'156'?: string | null;
				'204'?: string | null;
				'320'?: string | null;
				'480'?: string | null;
			} | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'spaces.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'spaces.get': {
		id?: string | null;
		companyId?: string | null;
		name?: string | null;
		logo?: {
			id?: string | null;
			filename?: string | null;
			variants?: {
				'64'?: string | null;
				'96'?: string | null;
				'104'?: string | null;
				'136'?: string | null;
				'156'?: string | null;
				'204'?: string | null;
				'320'?: string | null;
				'480'?: string | null;
			} | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'spaces.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			companyId?: string | null;
			name?: string | null;
			logo?: {
				id?: string | null;
				filename?: string | null;
				variants?: {
					'64'?: string | null;
					'96'?: string | null;
					'104'?: string | null;
					'136'?: string | null;
					'156'?: string | null;
					'204'?: string | null;
					'320'?: string | null;
					'480'?: string | null;
				} | null;
			} | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'spaces.update': {
		id?: string | null;
		companyId?: string | null;
		name?: string | null;
		logo?: {
			id?: string | null;
			filename?: string | null;
			variants?: {
				'64'?: string | null;
				'96'?: string | null;
				'104'?: string | null;
				'136'?: string | null;
				'156'?: string | null;
				'204'?: string | null;
				'320'?: string | null;
				'480'?: string | null;
			} | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timeAway.create': {
		id?: string | null;
		personId?: string | null;
		startTime?: string | null;
		endTime?: string | null;
		startDate?: string | null;
		startPeriod?: string | null;
		endDate?: string | null;
		endPeriod?: string | null;
		timeAwayTypeId?: string | null;
		name?: string | null;
		isTimeOff?: boolean | null;
		workingFromLocationId?: HumaansJsonValue | null;
		note?: string | null;
		breakdown?: Array<{
			date?: string | null;
			period?: string | null;
		}> | null;
		days?: number | null;
		requestStatus?: string | null;
		requestedBy?: string | null;
		reviewedBy?: string | null;
		reviewedAt?: string | null;
		reviewNote?: string | null;
		publicHolidayCalendarId?: string | null;
		workingDays?: Array<{
			day?: string | null;
		}> | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		timezone?: string | null;
	};
	'timeAway.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'timeAway.get': {
		id?: string | null;
		personId?: string | null;
		startTime?: string | null;
		endTime?: string | null;
		startDate?: string | null;
		startPeriod?: string | null;
		endDate?: string | null;
		endPeriod?: string | null;
		timeAwayTypeId?: string | null;
		name?: string | null;
		isTimeOff?: boolean | null;
		workingFromLocationId?: HumaansJsonValue | null;
		note?: string | null;
		breakdown?: Array<{
			date?: string | null;
			period?: string | null;
		}> | null;
		days?: number | null;
		requestStatus?: string | null;
		requestedBy?: string | null;
		reviewedBy?: string | null;
		reviewedAt?: string | null;
		reviewNote?: string | null;
		publicHolidayCalendarId?: string | null;
		workingDays?: Array<{
			day?: string | null;
		}> | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		timezone?: string | null;
	};
	'timeAway.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			startTime?: string | null;
			endTime?: string | null;
			startDate?: string | null;
			startPeriod?: string | null;
			endDate?: string | null;
			endPeriod?: string | null;
			timeAwayTypeId?: string | null;
			name?: string | null;
			isTimeOff?: boolean | null;
			workingFromLocationId?: HumaansJsonValue | null;
			note?: string | null;
			breakdown?: Array<{
				date?: string | null;
				period?: string | null;
			}> | null;
			days?: number | null;
			requestStatus?: string | null;
			requestedBy?: string | null;
			reviewedBy?: string | null;
			reviewedAt?: string | null;
			reviewNote?: string | null;
			publicHolidayCalendarId?: string | null;
			workingDays?: Array<{
				day?: string | null;
			}> | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			timezone?: string | null;
		}> | null;
	};
	'timeAway.update': {
		id?: string | null;
		personId?: string | null;
		startTime?: string | null;
		endTime?: string | null;
		startDate?: string | null;
		startPeriod?: string | null;
		endDate?: string | null;
		endPeriod?: string | null;
		timeAwayTypeId?: string | null;
		name?: string | null;
		isTimeOff?: boolean | null;
		workingFromLocationId?: HumaansJsonValue | null;
		note?: string | null;
		breakdown?: Array<{
			date?: string | null;
			period?: string | null;
		}> | null;
		days?: number | null;
		requestStatus?: string | null;
		requestedBy?: string | null;
		reviewedBy?: string | null;
		reviewedAt?: string | null;
		reviewNote?: string | null;
		publicHolidayCalendarId?: string | null;
		workingDays?: Array<{
			day?: string | null;
		}> | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		timezone?: string | null;
	};
	'timeAwayAdjustments.create': {
		id?: string | null;
		personId?: string | null;
		date?: string | null;
		deltaAmount?: number | null;
		unit?: string | null;
		reason?: string | null;
		validUntil?: string | null;
		timeAwayTypeId?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timeAwayAdjustments.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'timeAwayAdjustments.get': {
		id?: string | null;
		personId?: string | null;
		date?: string | null;
		deltaAmount?: number | null;
		unit?: string | null;
		reason?: string | null;
		validUntil?: string | null;
		timeAwayTypeId?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timeAwayAdjustments.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			date?: string | null;
			deltaAmount?: number | null;
			unit?: string | null;
			reason?: string | null;
			validUntil?: string | null;
			timeAwayTypeId?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'timeAwayAdjustments.update': {
		id?: string | null;
		personId?: string | null;
		date?: string | null;
		deltaAmount?: number | null;
		unit?: string | null;
		reason?: string | null;
		validUntil?: string | null;
		timeAwayTypeId?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timeAwayAllocations.create': {
		id?: string | null;
		personId?: string | null;
		type?: string | null;
		effectiveDate?: string | null;
		timeAwayPolicyId?: string | null;
		timeAwayPolicy?: {
			id?: string | null;
			companyId?: string | null;
			name?: string | null;
			timeAwayPolicyVersion?: {
				id?: string | null;
				bypassWorkingSchedule?: boolean | null;
				bypassPublicHolidays?: boolean | null;
				publicHolidayCalendarId?: string | null;
				visibleBalances?: Array<string> | null;
				rules?: Array<{
					timeAwayTypeId?: string | null;
					limits?: {
						yearlyAllowance?: number | null;
						maxCarryOver?: number | null;
						yearStart?: string | null;
						yearStartType?: string | null;
						isUnlimited?: boolean | null;
						isProrated?: boolean | null;
						maxBalance?: number | null;
						preventNegativeBalance?: boolean | null;
						maxNegativeBalance?: number | null;
						usage?: string | null;
						usagePeriod?: number | null;
						carryOverUsagePeriod?: number | null;
						roundingType?: string | null;
					} | null;
				}> | null;
			} | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timeAwayAllocations.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'timeAwayAllocations.get': {
		id?: string | null;
		personId?: string | null;
		type?: string | null;
		effectiveDate?: string | null;
		timeAwayPolicyId?: string | null;
		timeAwayPolicy?: {
			id?: string | null;
			companyId?: string | null;
			name?: string | null;
			timeAwayPolicyVersion?: {
				id?: string | null;
				bypassWorkingSchedule?: boolean | null;
				bypassPublicHolidays?: boolean | null;
				publicHolidayCalendarId?: string | null;
				visibleBalances?: Array<string> | null;
				rules?: Array<{
					timeAwayTypeId?: string | null;
					limits?: {
						yearlyAllowance?: number | null;
						maxCarryOver?: number | null;
						yearStart?: string | null;
						yearStartType?: string | null;
						isUnlimited?: boolean | null;
						isProrated?: boolean | null;
						maxBalance?: number | null;
						preventNegativeBalance?: boolean | null;
						maxNegativeBalance?: number | null;
						usage?: string | null;
						usagePeriod?: number | null;
						carryOverUsagePeriod?: number | null;
						roundingType?: string | null;
					} | null;
				}> | null;
			} | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timeAwayAllocations.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			type?: string | null;
			effectiveDate?: string | null;
			timeAwayPolicyId?: string | null;
			timeAwayPolicy?: {
				id?: string | null;
				companyId?: string | null;
				name?: string | null;
				timeAwayPolicyVersion?: {
					id?: string | null;
					bypassWorkingSchedule?: boolean | null;
					bypassPublicHolidays?: boolean | null;
					publicHolidayCalendarId?: string | null;
					visibleBalances?: Array<string> | null;
					rules?: Array<{
						timeAwayTypeId?: string | null;
						limits?: {
							yearlyAllowance?: number | null;
							maxCarryOver?: number | null;
							yearStart?: string | null;
							yearStartType?: string | null;
							isUnlimited?: boolean | null;
							isProrated?: boolean | null;
							maxBalance?: number | null;
							preventNegativeBalance?: boolean | null;
							maxNegativeBalance?: number | null;
							usage?: string | null;
							usagePeriod?: number | null;
							carryOverUsagePeriod?: number | null;
							roundingType?: string | null;
						} | null;
					}> | null;
				} | null;
				createdAt?: string | null;
				updatedAt?: string | null;
			} | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'timeAwayAllocations.update': {
		id?: string | null;
		personId?: string | null;
		type?: string | null;
		effectiveDate?: string | null;
		timeAwayPolicyId?: string | null;
		timeAwayPolicy?: {
			id?: string | null;
			companyId?: string | null;
			name?: string | null;
			timeAwayPolicyVersion?: {
				id?: string | null;
				bypassWorkingSchedule?: boolean | null;
				bypassPublicHolidays?: boolean | null;
				publicHolidayCalendarId?: string | null;
				visibleBalances?: Array<string> | null;
				rules?: Array<{
					timeAwayTypeId?: string | null;
					limits?: {
						yearlyAllowance?: number | null;
						maxCarryOver?: number | null;
						yearStart?: string | null;
						yearStartType?: string | null;
						isUnlimited?: boolean | null;
						isProrated?: boolean | null;
						maxBalance?: number | null;
						preventNegativeBalance?: boolean | null;
						maxNegativeBalance?: number | null;
						usage?: string | null;
						usagePeriod?: number | null;
						carryOverUsagePeriod?: number | null;
						roundingType?: string | null;
					} | null;
				}> | null;
			} | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timeAwayPeriods.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			startDate?: string | null;
			endDate?: string | null;
			usageEndDate?: string | null;
			timeAwayAllocation?: {
				id?: string | null;
				personId?: string | null;
				type?: string | null;
				effectiveDate?: string | null;
				timeAwayPolicyId?: string | null;
				timeAwayPolicy?: {
					id?: string | null;
					companyId?: string | null;
					name?: string | null;
					timeAwayPolicyVersion?: {
						id?: string | null;
						bypassWorkingSchedule?: boolean | null;
						bypassPublicHolidays?: boolean | null;
						publicHolidayCalendarId?: string | null;
						visibleBalances?: Array<string> | null;
						rules?: Array<{
							timeAwayTypeId?: string | null;
							limits?: {
								yearlyAllowance?: number | null;
								maxCarryOver?: number | null;
								yearStart?: string | null;
								yearStartType?: string | null;
								isUnlimited?: boolean | null;
								isProrated?: boolean | null;
								maxBalance?: number | null;
								preventNegativeBalance?: boolean | null;
								maxNegativeBalance?: number | null;
								usage?: string | null;
								usagePeriod?: number | null;
								carryOverUsagePeriod?: number | null;
								roundingType?: string | null;
							} | null;
						}> | null;
					} | null;
					createdAt?: string | null;
					updatedAt?: string | null;
				} | null;
				createdAt?: string | null;
				updatedAt?: string | null;
			} | null;
			timeAwayTypeId?: string | null;
			isCurrentPeriod?: boolean | null;
			isFinalPeriod?: boolean | null;
			hasAllocationChanged?: boolean | null;
			isCarriedOverInFull?: boolean | null;
			isProrated?: boolean | null;
			accrued?: number | null;
			allowance?: number | null;
			fromPrevAccrualPeriod?: number | null;
			fromPrevAccrualPeriodValidUntilDate?: string | null;
			fromPrevAccrualPeriodExpired?: number | null;
			carriedOver?: number | null;
			carriedOverDate?: string | null;
			carriedOverExpired?: number | null;
			carryOverUsageEndDate?: string | null;
			adjustments?: number | null;
			adjustmentsUpcoming?: number | null;
			used?: number | null;
			pending?: number | null;
			upcoming?: number | null;
			upcomingPending?: number | null;
			balance?: number | null;
			endingBalance?: number | null;
			totalAllowance?: number | null;
		}> | null;
	};
	'timeAwayPolicies.create': {
		id?: string | null;
		companyId?: string | null;
		name?: string | null;
		timeAwayPolicyVersion?: {
			id?: string | null;
			bypassWorkingSchedule?: boolean | null;
			bypassPublicHolidays?: boolean | null;
			publicHolidayCalendarId?: string | null;
			visibleBalances?: Array<string> | null;
			rules?: Array<{
				timeAwayTypeId?: string | null;
				limits?: {
					yearlyAllowance?: number | null;
					maxCarryOver?: number | null;
					yearStart?: string | null;
					yearStartType?: string | null;
					isUnlimited?: boolean | null;
					isProrated?: boolean | null;
					maxBalance?: number | null;
					preventNegativeBalance?: boolean | null;
					maxNegativeBalance?: number | null;
					usage?: string | null;
					usagePeriod?: number | null;
					carryOverUsagePeriod?: number | null;
					roundingType?: string | null;
				} | null;
			}> | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timeAwayPolicies.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'timeAwayPolicies.get': {
		id?: string | null;
		companyId?: string | null;
		name?: string | null;
		timeAwayPolicyVersion?: {
			id?: string | null;
			bypassWorkingSchedule?: boolean | null;
			bypassPublicHolidays?: boolean | null;
			publicHolidayCalendarId?: string | null;
			visibleBalances?: Array<string> | null;
			rules?: Array<{
				timeAwayTypeId?: string | null;
				limits?: {
					yearlyAllowance?: number | null;
					maxCarryOver?: number | null;
					yearStart?: string | null;
					yearStartType?: string | null;
					isUnlimited?: boolean | null;
					isProrated?: boolean | null;
					maxBalance?: number | null;
					preventNegativeBalance?: boolean | null;
					maxNegativeBalance?: number | null;
					usage?: string | null;
					usagePeriod?: number | null;
					carryOverUsagePeriod?: number | null;
					roundingType?: string | null;
				} | null;
			}> | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timeAwayPolicies.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			companyId?: string | null;
			name?: string | null;
			timeAwayPolicyVersion?: {
				id?: string | null;
				bypassWorkingSchedule?: boolean | null;
				bypassPublicHolidays?: boolean | null;
				publicHolidayCalendarId?: string | null;
				visibleBalances?: Array<string> | null;
				rules?: Array<{
					timeAwayTypeId?: string | null;
					limits?: {
						yearlyAllowance?: number | null;
						maxCarryOver?: number | null;
						yearStart?: string | null;
						yearStartType?: string | null;
						isUnlimited?: boolean | null;
						isProrated?: boolean | null;
						maxBalance?: number | null;
						preventNegativeBalance?: boolean | null;
						maxNegativeBalance?: number | null;
						usage?: string | null;
						usagePeriod?: number | null;
						carryOverUsagePeriod?: number | null;
						roundingType?: string | null;
					} | null;
				}> | null;
			} | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'timeAwayPolicies.update': {
		id?: string | null;
		companyId?: string | null;
		name?: string | null;
		timeAwayPolicyVersion?: {
			id?: string | null;
			bypassWorkingSchedule?: boolean | null;
			bypassPublicHolidays?: boolean | null;
			publicHolidayCalendarId?: string | null;
			visibleBalances?: Array<string> | null;
			rules?: Array<{
				timeAwayTypeId?: string | null;
				limits?: {
					yearlyAllowance?: number | null;
					maxCarryOver?: number | null;
					yearStart?: string | null;
					yearStartType?: string | null;
					isUnlimited?: boolean | null;
					isProrated?: boolean | null;
					maxBalance?: number | null;
					preventNegativeBalance?: boolean | null;
					maxNegativeBalance?: number | null;
					usage?: string | null;
					usagePeriod?: number | null;
					carryOverUsagePeriod?: number | null;
					roundingType?: string | null;
				} | null;
			}> | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timeAwayTypes.create': {
		id?: string | null;
		companyId?: string | null;
		name?: string | null;
		emoji?: string | null;
		emojiLabel?: string | null;
		category?: string | null;
		baseType?: HumaansJsonValue | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timeAwayTypes.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'timeAwayTypes.get': {
		id?: string | null;
		companyId?: string | null;
		name?: string | null;
		emoji?: string | null;
		emojiLabel?: string | null;
		category?: string | null;
		baseType?: HumaansJsonValue | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timeAwayTypes.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			companyId?: string | null;
			name?: string | null;
			emoji?: string | null;
			emojiLabel?: string | null;
			category?: string | null;
			baseType?: HumaansJsonValue | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'timeAwayTypes.update': {
		id?: string | null;
		companyId?: string | null;
		name?: string | null;
		emoji?: string | null;
		emojiLabel?: string | null;
		category?: string | null;
		baseType?: HumaansJsonValue | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timesheetEntries.create': {
		id?: string | null;
		personId?: string | null;
		date?: string | null;
		startTime?: string | null;
		endTime?: string | null;
		duration?: {
			hours?: number | null;
			minutes?: number | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timesheetEntries.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'timesheetEntries.get': {
		id?: string | null;
		personId?: string | null;
		date?: string | null;
		startTime?: string | null;
		endTime?: string | null;
		duration?: {
			hours?: number | null;
			minutes?: number | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timesheetEntries.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			date?: string | null;
			startTime?: string | null;
			endTime?: string | null;
			duration?: {
				hours?: number | null;
				minutes?: number | null;
			} | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'timesheetEntries.update': {
		id?: string | null;
		personId?: string | null;
		date?: string | null;
		startTime?: string | null;
		endTime?: string | null;
		duration?: {
			hours?: number | null;
			minutes?: number | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timesheetSubmissions.create': {
		id?: string | null;
		personId?: string | null;
		startDate?: string | null;
		endDate?: string | null;
		status?: string | null;
		submittedAt?: string | null;
		reviewedBy?: string | null;
		reviewedAt?: string | null;
		changesRequested?: string | null;
		durationAsTime?: {
			hours?: number | null;
			minutes?: number | null;
		} | null;
		durationAsDays?: number | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timesheetSubmissions.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'timesheetSubmissions.get': {
		id?: string | null;
		personId?: string | null;
		startDate?: string | null;
		endDate?: string | null;
		status?: string | null;
		submittedAt?: string | null;
		reviewedBy?: string | null;
		reviewedAt?: string | null;
		changesRequested?: string | null;
		durationAsTime?: {
			hours?: number | null;
			minutes?: number | null;
		} | null;
		durationAsDays?: number | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'timesheetSubmissions.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			startDate?: string | null;
			endDate?: string | null;
			status?: string | null;
			submittedAt?: string | null;
			reviewedBy?: string | null;
			reviewedAt?: string | null;
			changesRequested?: string | null;
			durationAsTime?: {
				hours?: number | null;
				minutes?: number | null;
			} | null;
			durationAsDays?: number | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'timesheetSubmissions.update': {
		id?: string | null;
		personId?: string | null;
		startDate?: string | null;
		endDate?: string | null;
		status?: string | null;
		submittedAt?: string | null;
		reviewedBy?: string | null;
		reviewedAt?: string | null;
		changesRequested?: string | null;
		durationAsTime?: {
			hours?: number | null;
			minutes?: number | null;
		} | null;
		durationAsDays?: number | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'tokenInfo.get': {
		scopes?: Array<string> | null;
		expiresAt?: string | null;
	};
	'webhooks.create': {
		id?: string | null;
		name?: string | null;
		description?: string | null;
		prodEndpointUrl?: string | null;
		subscribedEvents?: Array<string> | null;
		status?: string | null;
		createdBy?: string | null;
		publishedBy?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'webhooks.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'webhooks.get': {
		id?: string | null;
		name?: string | null;
		description?: string | null;
		prodEndpointUrl?: string | null;
		subscribedEvents?: Array<string> | null;
		status?: string | null;
		createdBy?: string | null;
		publishedBy?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'webhooks.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			name?: string | null;
			description?: string | null;
			prodEndpointUrl?: string | null;
			subscribedEvents?: Array<string> | null;
			status?: string | null;
			createdBy?: string | null;
			publishedBy?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'webhooks.update': {
		id?: string | null;
		name?: string | null;
		description?: string | null;
		prodEndpointUrl?: string | null;
		subscribedEvents?: Array<string> | null;
		status?: string | null;
		createdBy?: string | null;
		publishedBy?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'workingPatternAllocations.create': {
		id?: string | null;
		personId?: string | null;
		workingPatternId?: string | null;
		effectiveDate?: string | null;
		effectiveEndDate?: string | null;
		workingPattern?: {
			fullTimeHours?: number | null;
			standardDayHours?: number | null;
			workingPattern?: Array<number> | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'workingPatternAllocations.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'workingPatternAllocations.get': {
		id?: string | null;
		personId?: string | null;
		workingPatternId?: string | null;
		effectiveDate?: string | null;
		effectiveEndDate?: string | null;
		workingPattern?: {
			fullTimeHours?: number | null;
			standardDayHours?: number | null;
			workingPattern?: Array<number> | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'workingPatternAllocations.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			personId?: string | null;
			workingPatternId?: string | null;
			effectiveDate?: string | null;
			effectiveEndDate?: string | null;
			workingPattern?: {
				fullTimeHours?: number | null;
				standardDayHours?: number | null;
				workingPattern?: Array<number> | null;
			} | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'workingPatternAllocations.update': {
		id?: string | null;
		personId?: string | null;
		workingPatternId?: string | null;
		effectiveDate?: string | null;
		effectiveEndDate?: string | null;
		workingPattern?: {
			fullTimeHours?: number | null;
			standardDayHours?: number | null;
			workingPattern?: Array<number> | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'workingPatterns.create': {
		id?: string | null;
		companyId?: string | null;
		personId?: HumaansJsonValue | null;
		name?: string | null;
		summary?: string | null;
		fullTimeHours?: number | null;
		standardDayHours?: number | null;
		periodType?: string | null;
		workingHours?: number | null;
		workingPattern?: Array<number> | null;
		fte?: number | null;
		unroundedFte?: number | null;
		archivedAt?: string | null;
		isArchived?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'workingPatterns.delete': {
		id?: string | null;
		deleted?: boolean | null;
	};
	'workingPatterns.get': {
		id?: string | null;
		companyId?: string | null;
		personId?: HumaansJsonValue | null;
		name?: string | null;
		summary?: string | null;
		fullTimeHours?: number | null;
		standardDayHours?: number | null;
		periodType?: string | null;
		workingHours?: number | null;
		workingPattern?: Array<number> | null;
		fte?: number | null;
		unroundedFte?: number | null;
		archivedAt?: string | null;
		isArchived?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'workingPatterns.list': {
		total?: number | null;
		limit?: number | null;
		skip?: number | null;
		data?: Array<{
			id?: string | null;
			companyId?: string | null;
			personId?: HumaansJsonValue | null;
			name?: string | null;
			summary?: string | null;
			fullTimeHours?: number | null;
			standardDayHours?: number | null;
			periodType?: string | null;
			workingHours?: number | null;
			workingPattern?: Array<number> | null;
			fte?: number | null;
			unroundedFte?: number | null;
			archivedAt?: string | null;
			isArchived?: boolean | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
	};
	'workingPatterns.update': {
		id?: string | null;
		companyId?: string | null;
		personId?: HumaansJsonValue | null;
		name?: string | null;
		summary?: string | null;
		fullTimeHours?: number | null;
		standardDayHours?: number | null;
		periodType?: string | null;
		workingHours?: number | null;
		workingPattern?: Array<number> | null;
		fte?: number | null;
		unroundedFte?: number | null;
		archivedAt?: string | null;
		isArchived?: boolean | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
};

export type HumaansWriteReceipt = {
	ok: true;
	status: number;
	response?: unknown;
};
type HumaansWriteOperation =
	| 'bankAccounts.create'
	| 'bankAccounts.delete'
	| 'bankAccounts.update'
	| 'companies.update'
	| 'compensations.create'
	| 'compensations.delete'
	| 'compensations.update'
	| 'contractTypes.create'
	| 'contractTypes.delete'
	| 'contractTypes.update'
	| 'customFields.create'
	| 'customFields.delete'
	| 'customFields.update'
	| 'customValues.create'
	| 'customValues.delete'
	| 'customValues.update'
	| 'dataExports.delete'
	| 'documentTypes.create'
	| 'documentTypes.delete'
	| 'documentTypes.update'
	| 'documents.create'
	| 'documents.delete'
	| 'documents.update'
	| 'emergencyContacts.create'
	| 'emergencyContacts.delete'
	| 'emergencyContacts.update'
	| 'employmentTerms.create'
	| 'employmentTerms.delete'
	| 'employmentTerms.update'
	| 'equipment.create'
	| 'equipment.delete'
	| 'equipment.update'
	| 'identityDocuments.create'
	| 'identityDocuments.delete'
	| 'identityDocuments.update'
	| 'jobLibraryLevels.create'
	| 'jobLibraryLevels.delete'
	| 'jobLibraryLevels.update'
	| 'jobLibraryProfiles.create'
	| 'jobLibraryProfiles.delete'
	| 'jobLibraryProfiles.update'
	| 'jobLibraryRoles.create'
	| 'jobLibraryRoles.delete'
	| 'jobLibraryRoles.update'
	| 'jobRoles.create'
	| 'jobRoles.delete'
	| 'jobRoles.update'
	| 'leavingReasons.create'
	| 'leavingReasons.delete'
	| 'leavingReasons.update'
	| 'locations.create'
	| 'locations.delete'
	| 'locations.update'
	| 'people.create'
	| 'people.delete'
	| 'people.update'
	| 'publicHolidayCalendarDays.create'
	| 'publicHolidayCalendarDays.delete'
	| 'publicHolidayCalendarDays.update'
	| 'spaces.create'
	| 'spaces.delete'
	| 'spaces.update'
	| 'timeAway.create'
	| 'timeAway.delete'
	| 'timeAway.update'
	| 'timeAwayAdjustments.create'
	| 'timeAwayAdjustments.delete'
	| 'timeAwayAdjustments.update'
	| 'timeAwayAllocations.create'
	| 'timeAwayAllocations.delete'
	| 'timeAwayAllocations.update'
	| 'timeAwayPolicies.create'
	| 'timeAwayPolicies.delete'
	| 'timeAwayPolicies.update'
	| 'timeAwayTypes.create'
	| 'timeAwayTypes.delete'
	| 'timeAwayTypes.update'
	| 'timesheetEntries.create'
	| 'timesheetEntries.delete'
	| 'timesheetEntries.update'
	| 'timesheetSubmissions.create'
	| 'timesheetSubmissions.delete'
	| 'timesheetSubmissions.update'
	| 'webhooks.create'
	| 'webhooks.delete'
	| 'webhooks.update'
	| 'workingPatternAllocations.create'
	| 'workingPatternAllocations.delete'
	| 'workingPatternAllocations.update'
	| 'workingPatterns.create'
	| 'workingPatterns.delete'
	| 'workingPatterns.update';
export type HumaansOperationOutputs = {
	[Id in HumaansOperationId]:
		| HumaansDocumentedOutputs[Id]
		| (Id extends HumaansWriteOperation ? HumaansWriteReceipt : never);
};
