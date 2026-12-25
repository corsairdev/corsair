import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
export const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
export const moment = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)?$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	);
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const outPaginationMetadataResource = z.looseObject({
	offset: numeric.nullish(),
	limit: numeric.nullish(),
	itemCount: numeric.nullish(),
	total: numeric.nullish(),
});
const outMetadataResource = z.looseObject({
	contentItemCount: numeric.nullish(),
	pagination: outPaginationMetadataResource.nullish(),
});
const outCommunicationResource = z.looseObject({
	communicationId: reference.nullish(),
	type: z.string().nullish(),
	usageType: z.string().nullish(),
	dialCountry: z.string().nullish(),
	dialArea: z.string().nullish(),
	dialNumber: z.string().nullish(),
	dialExtension: z.string().nullish(),
	uri: z.string().nullish(),
	streetLineOne: z.string().nullish(),
	streetLineTwo: z.string().nullish(),
	postOfficeBox: z.string().nullish(),
	city: z.string().nullish(),
	postalCode: z.string().nullish(),
	postalCodeExtension: z.string().nullish(),
	countrySubdivisionCode: z.string().nullish(),
	countryCode: z.string().nullish(),
});
const outLegalIdResource = z.looseObject({
	legalIdType: z.string().nullish(),
	legalIdValue: z.string().nullish(),
});
const outTaxPayerIdentificationResource = z.looseObject({
	legalId: reference.nullish(),
	legalType: z.string().nullish(),
});
const outSuccessorPredecessorResource = z.looseObject({
	companyId: reference.nullish(),
	reasonType: z.string().nullish(),
	createdDate: z.string().nullish(),
	clientName: z.string().nullish(),
	legalId: outTaxPayerIdentificationResource.nullish(),
});
const outLineageInfoResource = z.looseObject({
	successors: z.array(outSuccessorPredecessorResource).nullish(),
	predecessors: z.array(outSuccessorPredecessorResource).nullish(),
});
const outCompanyResource = z.union([
	z.looseObject({
		companyId: reference.nullish(),
		displayId: reference.nullish(),
		legalName: z.string().nullish(),
		communications: z.array(outCommunicationResource).nullish(),
		hasPermission: z.boolean().nullish(),
		legalId: outLegalIdResource.nullish(),
		lineage: outLineageInfoResource.nullish(),
	}),
	z.array(z.json()),
]);
const outJobSegmentsResource = z.looseObject({
	segment1: z.string().nullish(),
	segment2: z.string().nullish(),
	segment3: z.string().nullish(),
});
const outJobResource = z.union([
	z.looseObject({
		jobId: reference.nullish(),
		jobCorrelationId: reference.nullish(),
		jobName: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		jobNumber: outJobSegmentsResource.nullish(),
	}),
	z.array(z.json()),
]);
const outJobTitleResource = z.union([
	z.looseObject({
		jobTitleId: reference.nullish(),
		title: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outLaborAssignmentResource = z.union([
	z.looseObject({
		laborAssignmentId: reference.nullish(),
		name: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		organizationId: reference.nullish(),
		positionId: reference.nullish(),
		locationId: reference.nullish(),
		rate: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outLocationResource = z.union([
	z.looseObject({
		locationId: reference.nullish(),
		name: z.string().nullish(),
		address: outCommunicationResource.nullish(),
		movedIn: z.string().nullish(),
		movedOut: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outOrganizationResource = z.union([
	z.looseObject({
		organizationId: reference.nullish(),
		name: z.string().nullish(),
		number: z.string().nullish(),
		level: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outWorkerStatus = z.union([
	z.looseObject({
		workerStatusId: reference.nullish(),
		statusType: z.string().nullish(),
		statusReason: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const inJobSegmentsResource = z.strictObject({
	segment1: z
		.string()
		.optional()
		.describe(
			'This is segment 1 or the number associated to the job when segmentation is not used.',
		),
	segment2: z.string().optional().describe('This is segment 2.'),
	segment3: z.string().optional().describe('This is segment 3.'),
});
const outJobSegmentsConfigResource = z.union([
	z.looseObject({
		segmentNumber: numeric.nullish(),
		name: z.string().nullish(),
		segmentLength: numeric.nullish(),
	}),
	z.array(z.json()),
]);
const outClientStateTaxResource = z.union([
	z.looseObject({ countrySubdivisionCodes: z.array(z.string()).nullish() }),
	z.array(z.json()),
]);
const outCustomEmploymentTypeResource = z.union([
	z.looseObject({
		customEmploymentTypeId: reference.nullish(),
		customEmploymentTypeName: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outRelationTypeResource = z.looseObject({
	relationshipTypeId: reference.nullish(),
	relationshipTypeName: z.string().nullish(),
});
const outContactTypeResource = z.union([
	z.looseObject({
		contactTypeId: reference.nullish(),
		contactTypeName: z.string().nullish(),
		relationshipTypes: z.array(outRelationTypeResource).nullish(),
	}),
	z.array(z.json()),
]);
const outDocumentCategoryResource = z.union([
	z.looseObject({
		categoryId: reference.nullish(),
		name: z.string().nullish(),
		customCategory: z.boolean().nullish(),
	}),
	z.array(z.json()),
]);
const outPayPeriodResource = z.union([
	z.looseObject({
		payPeriodId: reference.nullish(),
		intervalCode: z.string().nullish(),
		status: z.string().nullish(),
		description: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		submitByDate: z.string().nullish(),
		checkDate: z.string().nullish(),
		checkCount: numeric.nullish(),
		originalPayPeriodID: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outFrequencyIntervalsResource = z.looseObject({
	interval1: z.string().nullish(),
	interval2: z.string().nullish(),
});
const outPayComponentFrequencyTypeResource = z.looseObject({
	applied: z.string().nullish(),
	occurrence: z.string().nullish(),
	occurrenceIntervals: outFrequencyIntervalsResource.nullish(),
});
const outFrequencyCombinationUnitResource = z.union([
	z.looseObject({
		payFrequency: z.string().nullish(),
		payComponentFrequency: outPayComponentFrequencyTypeResource.nullish(),
	}),
	z.array(z.json()),
]);
const outPayComponentResource = z.union([
	z.looseObject({
		componentId: reference.nullish(),
		checkComponentId: reference.nullish(),
		code: z.string().nullish(),
		name: z.string().nullish(),
		classificationType: z.string().nullish(),
		description: z.string().nullish(),
		effectOnPay: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		appliesToWorkerTypes: z.array(z.string()).nullish(),
		jobId: reference.nullish(),
		laborAssignmentId: reference.nullish(),
		calculationType: z.string().nullish(),
		payRateId: reference.nullish(),
		payRate: z.string().nullish(),
		payHours: z.string().nullish(),
		payUnits: z.string().nullish(),
		payAmount: z.string().nullish(),
		organization: z
			.union([outOrganizationResource, z.array(z.json())])
			.nullish(),
		lineDate: z.string().nullish(),
		memoed: z.boolean().nullish(),
	}),
	z.array(z.json()),
]);
const outCalculationBase = z.union([
	z.looseObject({
		calculationBaseId: reference.nullish(),
		calculationBaseName: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outCustomFieldsDropdownResource = z.looseObject({
	dropdownId: reference.nullish(),
	dropdownValue: z.string().nullish(),
	dropdownDefault: z.boolean().nullish(),
});
const outCustomFieldsResource = z.union([
	z.looseObject({
		customFieldId: reference.nullish(),
		customFieldName: z.string().nullish(),
		categoryId: reference.nullish(),
		required: z.boolean().nullish(),
		checkStub: z.boolean().nullish(),
		employeeEditable: z.boolean().nullish(),
		type: z.string().nullish(),
		booleanValue: z.boolean().nullish(),
		dateValue: z.string().nullish(),
		textValue: z.string().nullish(),
		maxTextLength: numeric.nullish(),
		numericValue: numeric.nullish(),
		dropdown: z.array(outCustomFieldsDropdownResource).nullish(),
	}),
	z.array(z.json()),
]);
const inCustomFieldsDropdownResource = z.strictObject({
	dropdownId: identifier
		.optional()
		.describe(
			'The unique identifier that is autogenerated when dropdown list is created',
		),
	dropdownValue: z.string().optional().describe('The value for dropdown list'),
	dropdownDefault: z
		.boolean()
		.optional()
		.describe('The default value for dropdown list'),
});
const outCustomFieldsCategoryResource = z.union([
	z.looseObject({
		categoryId: reference.nullish(),
		categoryName: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outNameResource = z.looseObject({
	familyName: z.string().nullish(),
	middleName: z.string().nullish(),
	givenName: z.string().nullish(),
	preferredName: z.string().nullish(),
	preferredLastName: z.string().nullish(),
	pronoun: z.string().nullish(),
	qualificationAffixCode: z.string().nullish(),
	titleAffixCode: z.string().nullish(),
});
const outSupervisorResource = z.looseObject({
	workerId: reference.nullish(),
	name: outNameResource.nullish(),
});
const outStatus = z.looseObject({
	workerStatusId: reference.nullish(),
	statusType: z.string().nullish(),
	statusReason: z.string().nullish(),
});
const outWorkerResource = z.union([
	z.looseObject({
		workerId: reference.nullish(),
		employeeId: reference.nullish(),
		workerType: z.string().nullish(),
		employmentType: z.string().nullish(),
		exemptionType: z.string().nullish(),
		birthDate: z.string().nullish(),
		sex: z.string().nullish(),
		ethnicityCode: z.string().nullish(),
		hireDate: z.string().nullish(),
		clockId: reference.nullish(),
		name: outNameResource.nullish(),
		seniorityDate: z.string().nullish(),
		profileImageURL: z.string().nullish(),
		legalId: outLegalIdResource.nullish(),
		laborAssignmentId: reference.nullish(),
		jobId: reference.nullish(),
		locationId: reference.nullish(),
		job: z.union([outJobTitleResource, z.array(z.json())]).nullish(),
		organization: z
			.union([outOrganizationResource, z.array(z.json())])
			.nullish(),
		supervisor: outSupervisorResource.nullish(),
		currentStatus: outStatus.nullish(),
		communications: z.array(outCommunicationResource).nullish(),
		workerCorrelationId: reference.nullish(),
	}),
	z.array(z.json()),
]);
const outCustomEmploymentTypeResource1 = z.looseObject({
	customEmploymentTypeId: reference.nullish(),
	customEmploymentTypeName: z.string().nullish(),
});
const outNameResource1 = z.looseObject({
	familyName: z.string().nullish(),
	middleName: z.string().nullish(),
	givenName: z.string().nullish(),
	preferredName: z.string().nullish(),
	preferredLastName: z.string().nullish(),
	pronoun: z.string().nullish(),
	qualificationAffixCode: z.string().nullish(),
	titleAffixCode: z.string().nullish(),
});
const outLegalIdResource1 = z.looseObject({
	legalIdType: z.string().nullish(),
	legalIdValue: z.string().nullish(),
});
const outJobTitleResource1 = z.looseObject({
	jobTitleId: reference.nullish(),
	title: z.string().nullish(),
});
const outOrganizationResource1 = z.looseObject({
	organizationId: reference.nullish(),
	name: z.string().nullish(),
	number: z.string().nullish(),
	level: z.string().nullish(),
});
const outSupervisorResource1 = z.looseObject({
	workerId: reference.nullish(),
	name: outNameResource1.nullish(),
});
const outStatus1 = z.union([
	z.looseObject({
		workerStatusId: reference.nullish(),
		statusType: z.string().nullish(),
		statusReason: z.string().nullish(),
		effectiveDate: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outCommunicationResource1 = z.union([
	z.looseObject({
		communicationId: reference.nullish(),
		type: z.string().nullish(),
		usageType: z.string().nullish(),
		dialCountry: z.string().nullish(),
		dialArea: z.string().nullish(),
		dialNumber: z.string().nullish(),
		dialExtension: z.string().nullish(),
		uri: z.string().nullish(),
		streetLineOne: z.string().nullish(),
		streetLineTwo: z.string().nullish(),
		postOfficeBox: z.string().nullish(),
		city: z.string().nullish(),
		postalCode: z.string().nullish(),
		postalCodeExtension: z.string().nullish(),
		countrySubdivisionCode: z.string().nullish(),
		countryCode: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outWorkerResourceV2 = z.union([
	z.looseObject({
		workerId: reference.nullish(),
		employeeId: reference.nullish(),
		workerType: z.string().nullish(),
		employmentType: z.string().nullish(),
		customEmploymentType: outCustomEmploymentTypeResource1.nullish(),
		exemptionType: z.string().nullish(),
		workState: z.string().nullish(),
		birthDate: z.string().nullish(),
		sex: z.string().nullish(),
		ethnicityCode: z.string().nullish(),
		hireDate: z.string().nullish(),
		clockId: reference.nullish(),
		name: outNameResource1.nullish(),
		seniorityDate: z.string().nullish(),
		profileImageURL: z.string().nullish(),
		legalId: outLegalIdResource1.nullish(),
		laborAssignmentId: reference.nullish(),
		locationId: reference.nullish(),
		jobId: reference.nullish(),
		job: outJobTitleResource1.nullish(),
		organization: outOrganizationResource1.nullish(),
		supervisor: outSupervisorResource1.nullish(),
		currentStatus: z.union([outStatus1, z.array(z.json())]).nullish(),
		communications: z
			.array(z.union([outCommunicationResource1, z.array(z.json())]))
			.nullish(),
		workerCorrelationId: reference.nullish(),
	}),
	z.array(z.json()),
]);
const inNameResource = z.strictObject({
	familyName: z
		.string()
		.optional()
		.describe('The family or last name of a worker.'),
	middleName: z
		.string()
		.optional()
		.describe(
			'A subordinate given name, or initial representing that name, of a worker. <br />NOTE: More than one char is not allowed and returns an error. <br />A full middle name can be added directly via Paychex Flex only at this time.',
		),
	givenName: z
		.string()
		.optional()
		.describe(
			'The given or first name of a worker. For an independent contractor that is a company rather than an individual, the name of the company.',
		),
	preferredName: z
		.string()
		.optional()
		.describe('The first name that the worker prefers to go by'),
	preferredLastName: z
		.string()
		.optional()
		.describe('The last name that the worker prefers to go by'),
	pronoun: z
		.string()
		.optional()
		.describe(
			'The pronoun that the worker prefers to go by. This data field cannot be POSTED.',
		),
	qualificationAffixCode: z
		.string()
		.optional()
		.describe('A qualifier to the name of a worker, indicating generation.'),
	titleAffixCode: z
		.string()
		.optional()
		.describe(
			"A personal title that comes before an individual's name in a formal address (such as Dr., Prof., Rev., Mr.).",
		),
});
const inLegalIdResource = z.strictObject({
	legalIdType: z
		.enum(['SSN', 'FEIN'])
		.optional()
		.describe(
			'A value that identifies the type of taxpayer identification number provided. SSN: Social Security Number - 9 digit number , FEIN: Federal Employer Identification Number (EIN)',
		),
	legalIdValue: z
		.string()
		.regex(/^\d{3}-?\d{2}-?\d{4}$|^\d{2}-?\d{7}$/)
		.optional()
		.describe('The federal level taxpayer id number assigned to a business'),
});
const inJobTitleResource = z.union([
	z.strictObject({
		jobTitleId: identifier
			.optional()
			.describe(
				'The unique identifier associated with this job titles representation.',
			),
		title: z.string().optional().describe('The name of the title.'),
		startDate: moment
			.optional()
			.describe('Date when this job is available to be assigned to a worker.'),
		endDate: moment
			.optional()
			.describe(
				'Date when this job is no longer available to be assigned to a worker.',
			),
	}),
	z.array(z.json()),
]);
const inOrganizationResource = z.union([
	z.strictObject({
		organizationId: identifier
			.optional()
			.describe(
				'The unique identifier associated with this organizations representation.',
			),
		name: z.string().optional().describe('The name of the organization.'),
		number: z
			.string()
			.optional()
			.describe('The number assigned to the organization.'),
		level: z
			.string()
			.optional()
			.describe(
				'The level number within the organizational structures hierarchy.',
			),
	}),
	z.array(z.json()),
]);
const inSupervisorResource = z.strictObject({
	workerId: identifier.optional().describe('The supervisor Id'),
	name: inNameResource.optional().describe('Data elements of a workers name.'),
});
const inStatus = z.strictObject({
	workerStatusId: identifier
		.optional()
		.describe(
			'The unique identifier associated with this status representation.',
		),
	statusType: z
		.enum(['ACTIVE', 'INACTIVE', 'TERMINATED', 'PENDING', 'IN_PROGRESS'])
		.optional()
		.describe('The workers current status.'),
	statusReason: z
		.string()
		.optional()
		.describe('The detailed reason of the workers current status.'),
});
const inCommunicationResource = z.strictObject({
	communicationId: identifier
		.optional()
		.describe('The unique ID associated with communication'),
	type: z
		.enum([
			'STREET_ADDRESS',
			'PO_BOX_ADDRESS',
			'PHONE',
			'MOBILE_PHONE',
			'FAX',
			'EMAIL',
			'PAGER',
		])
		.optional()
		.describe(
			'A set of communication types classifying an instruction that the customer, requester, or subject must comply with in order for the screening to go forward. NOTE: - PHONE and EMAIL type supports BUSINESS and PERSONAL usage type only.',
		),
	usageType: z
		.enum([
			'PERSONAL',
			'BUSINESS',
			'HOME',
			'WORK',
			'LOCATION_STREET_ADDRESS',
			'MAILING_ADDRESS',
		])
		.optional()
		.describe(
			'A code classifying a designated use associated with a contact method. For example, whether a telephone or email address is one for business communications or one primarily for personal use.This data field cannot be PATCHED.',
		),
	dialCountry: z
		.string()
		.optional()
		.describe('The country dialing code for a communication number.'),
	dialArea: z
		.string()
		.optional()
		.describe('The area dialing code for a communication number.'),
	dialNumber: z
		.string()
		.optional()
		.describe(
			'The communication number, not including country dialing or area dialing codes.',
		),
	dialExtension: z
		.string()
		.optional()
		.describe('The extension of the associated communication number.'),
	uri: z
		.string()
		.optional()
		.describe('The mailto address as specified in RFC2368 .'),
	streetLineOne: z.string().optional().describe('The street address line one'),
	streetLineTwo: z.string().optional().describe('The street address line two'),
	postOfficeBox: z
		.string()
		.optional()
		.describe('The postal office box. This data field cannot be PATCHED.'),
	city: z.string().optional().describe('The city name'),
	postalCode: z.string().optional().describe('The zip-code'),
	postalCodeExtension: z.string().optional().describe('The zip-code extension'),
	countrySubdivisionCode: z
		.string()
		.optional()
		.describe('The state code (ISO 3166 subdivision code)'),
	countryCode: z
		.string()
		.optional()
		.describe('The country code (ISO 3166 alpha-2)'),
});
const inCustomEmploymentTypeResource1 = z.strictObject({
	customEmploymentTypeId: identifier
		.optional()
		.describe(
			'Unique ID for the custom employment type which the worker is assigned to. This data field cannot be PATCHED for IN_PROGRESS workers.',
		),
	customEmploymentTypeName: z
		.string()
		.optional()
		.describe(
			'The name of the custom employment type that the worker is assigned to.',
		),
});
const inNameResource1 = z.strictObject({
	familyName: z
		.string()
		.optional()
		.describe('The family or last name of a worker.'),
	middleName: z
		.string()
		.optional()
		.describe(
			'A subordinate given name, or initial representing that name, of a worker. <br />NOTE: Please send in just a single character initial for middleName. <br />If sending in more than one character the name will be truncated the first letter of the middleName.',
		),
	givenName: z
		.string()
		.optional()
		.describe(
			'The given or first name of a worker. For an independent contractor that is a company rather than an individual, the name of the company.',
		),
	preferredName: z
		.string()
		.optional()
		.describe('The first name that the worker prefers to go by'),
	preferredLastName: z
		.string()
		.optional()
		.describe('The last name that the worker prefers to go by'),
	pronoun: z
		.string()
		.optional()
		.describe(
			'The pronoun that the worker prefers to go by. This data field cannot be POSTED.',
		),
	qualificationAffixCode: z
		.string()
		.optional()
		.describe('A qualifier to the name of a worker, indicating generation.'),
	titleAffixCode: z
		.string()
		.optional()
		.describe(
			"A personal title that comes before an individual's name in a formal address (such as Dr., Prof., Rev., Mr.).",
		),
});
const inLegalIdResource1 = z.strictObject({
	legalIdType: z
		.enum(['SSN', 'FEIN'])
		.optional()
		.describe(
			'A value that identifies the type of taxpayer identification number provided. SSN: Social Security Number - 9 digit number , FEIN: Federal Employer Identification Number (EIN)',
		),
	legalIdValue: z
		.string()
		.regex(/^\d{3}-?\d{2}-?\d{4}$|^\d{2}-?\d{7}$/)
		.optional()
		.describe(
			'The federal level taxpayer id number that the worker has provided',
		),
});
const inJobTitleResource1 = z.strictObject({
	jobTitleId: identifier
		.optional()
		.describe(
			'Unique ID for that job within the company that the worker is assigned to.',
		),
	title: z
		.string()
		.optional()
		.describe('The name of the title that the worker is assigned to.'),
});
const inOrganizationResource1 = z.strictObject({
	organizationId: identifier
		.optional()
		.describe(
			'The unique identifier associated with this organizations representation.',
		),
	name: z.string().optional().describe('The name of the organization.'),
	number: z
		.string()
		.optional()
		.describe('The number assigned to the organization.'),
	level: z
		.string()
		.optional()
		.describe(
			'The level number within the organizational structures hierarchy.',
		),
});
const inSupervisorResource1 = z.strictObject({
	workerId: identifier.optional().describe("The supervisor's Id"),
	name: inNameResource1
		.optional()
		.describe('Information about the workers name.'),
});
const inStatus1 = z.union([
	z.strictObject({
		workerStatusId: identifier
			.optional()
			.describe(
				'The unique identifier associated with this status representation.',
			),
		statusType: z
			.enum(['ACTIVE', 'INACTIVE', 'TERMINATED', 'PENDING', 'IN_PROGRESS'])
			.optional()
			.describe('The workers current status.'),
		statusReason: z
			.string()
			.optional()
			.describe('The detailed reason of the workers current status.'),
		effectiveDate: moment
			.optional()
			.describe('Date that this status has started for the worker.'),
		keepDirectDeposits: z
			.boolean()
			.optional()
			.describe(
				"Only used when PATCHing a worker to a TERMINATED status; ignored for any other status change and never returned on a GET. true = keep the worker's direct deposit accounts active after termination.",
			),
	}),
	z.array(z.json()),
]);
const outI9StatusResource = z.union([
	z.looseObject({
		status: z.string().nullish(),
		isRemoteI9: z.boolean().nullish(),
		remoteType: z.string().nullish(),
		createdDate: z.string().nullish(),
		lastUpdated: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outTimeOffResource = z.union([
	z.looseObject({
		policyId: reference.nullish(),
		type: z.string().nullish(),
		name: z.string().nullish(),
		balance: z.string().nullish(),
		measure: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outWorkerAssignmentDistributionsResource = z.union([
	z.looseObject({
		jobId: reference.nullish(),
		laborAssignmentId: reference.nullish(),
		value: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outContactTypeResource1 = z.looseObject({
	contactTypeId: reference.nullish(),
	contactTypeName: z.string().nullish(),
});
const outRelationTypeResource1 = z.looseObject({
	relationshipTypeId: reference.nullish(),
	relationshipTypeName: z.string().nullish(),
});
const outTelecomResource = z.looseObject({
	communicationId: reference.nullish(),
	dialCountry: z.string().nullish(),
	dialArea: z.string().nullish(),
	dialNumber: z.string().nullish(),
	type: z.string().nullish(),
	usageType: z.string().nullish(),
	extension: z.string().nullish(),
});
const outPostalResource = z.looseObject({
	communicationId: reference.nullish(),
	streetLineOne: z.string().nullish(),
	streetLineTwo: z.string().nullish(),
	postOfficeBox: z.string().nullish(),
	city: z.string().nullish(),
	postalCode: z.string().nullish(),
	countrySubdivisionCode: z.string().nullish(),
	countryCode: z.string().nullish(),
});
const outEmailResource = z.looseObject({
	communicationId: reference.nullish(),
	uri: z.string().nullish(),
	usageType: z.string().nullish(),
});
const outPersonCommunicationResource = z.looseObject({
	telecom: z
		.union([z.array(outTelecomResource), z.record(z.string(), z.json())])
		.nullish(),
	postal: z
		.union([z.array(outPostalResource), z.record(z.string(), z.json())])
		.nullish(),
	email: z
		.union([z.array(outEmailResource), z.record(z.string(), z.json())])
		.nullish(),
});
const outPersonResource = z.looseObject({
	name: outNameResource1.nullish(),
	communication: outPersonCommunicationResource.nullish(),
});
const outEntityCommunicationResource = z.looseObject({
	telecom: outTelecomResource.nullish(),
	postal: outPostalResource.nullish(),
	email: outEmailResource.nullish(),
});
const outEntityResource = z.looseObject({
	entityId: reference.nullish(),
	entityName: z.string().nullish(),
	communication: outEntityCommunicationResource.nullish(),
});
const outRelationshipResource = z.looseObject({
	relationshipId: reference.nullish(),
	relationWeid: z.string().nullish(),
	relationshipType: outRelationTypeResource1.nullish(),
	primary: z.boolean().nullish(),
	person: outPersonResource.nullish(),
	entity: outEntityResource.nullish(),
});
const outWorkerContactResource = z.union([
	z.looseObject({
		contactId: reference.nullish(),
		contactType: outContactTypeResource1.nullish(),
		relationship: outRelationshipResource.nullish(),
		notifyIfArrestedOrDetained: z.boolean().nullish(),
	}),
	z.array(z.json()),
]);
const inContactTypeResource1 = z.strictObject({
	contactTypeId: identifier
		.optional()
		.describe(
			'The ID for specific type of contact. Required for POST contacts.',
		),
	contactTypeName: z
		.string()
		.optional()
		.describe(
			'Enum: "EMERGENCY_CONTACT" The name for specific type of contact.',
		),
});
const inRelationTypeResource1 = z.strictObject({
	relationshipTypeId: identifier
		.optional()
		.describe(
			'ID of worker specific type of relationship with the contact. Required for POST contacts.',
		),
	relationshipTypeName: z
		.string()
		.optional()
		.describe(
			'The name of worker specific type of relationship with the contact. Enum: "Spouse", "Parent", "Sibling", "Child", "Friend", "Domestic Partner", "Other"',
		),
});
const inTelecomResource = z.strictObject({
	communicationId: identifier
		.optional()
		.describe('The ID for the workers relationship to contact.'),
	dialCountry: z
		.string()
		.optional()
		.describe('The country code. Required for POST contacts.'),
	dialArea: z
		.string()
		.optional()
		.describe('The area code. Required for POST contacts.'),
	dialNumber: z
		.string()
		.optional()
		.describe('The phone number. Required for POST contacts.'),
	type: z
		.string()
		.optional()
		.describe(
			'Enum: "PHONE", "MOBILE_PHONE" Indicates whether or not the number is for a mobile device. Required for POST contacts.',
		),
	usageType: z
		.string()
		.optional()
		.describe(
			'Enum: "PERSONAL", "BUSINESS" A code classifying a designated use associated with a contact method. For example, whether a telephone or email address is one for work communications or one primarily for personal use. This data field cannot be PATCHED.',
		),
	extension: z.string().optional().describe('The phone extension.'),
});
const inPostalResource = z.strictObject({
	communicationId: identifier
		.optional()
		.describe('The ID for the workers relationship to contact.'),
	streetLineOne: z
		.string()
		.optional()
		.describe(
			'The street address line one. Required for street address. Required for POST contacts.',
		),
	streetLineTwo: z.string().optional().describe('The street address line two.'),
	postOfficeBox: z
		.string()
		.optional()
		.describe('The postal office box. Required for PO Box with POST contacts.'),
	city: z
		.string()
		.optional()
		.describe('The city name. Required for POST contacts.'),
	postalCode: z
		.string()
		.optional()
		.describe('The zip-code. Required for POST contacts.'),
	countrySubdivisionCode: z
		.string()
		.optional()
		.describe(
			'The state code (ISO 3166 subdivision code). Required for POST contacts.',
		),
	countryCode: z
		.string()
		.optional()
		.describe(
			'The country code (ISO 3166 alpha-2). Required for POST contacts.',
		),
});
const inEmailResource = z.strictObject({
	communicationId: identifier
		.optional()
		.describe('The ID for this email communication.'),
	uri: z
		.string()
		.optional()
		.describe(
			'The mailto address as specified in RFC2368. Required for POST contacts.',
		),
	usageType: z
		.string()
		.optional()
		.describe(
			'Enum: "PERSONAL", "BUSINESS" A code classifying a designated use associated with a contact method. For example, whether a telephone or email address is one for work communications or one primarily for personal use. This data field cannot be PATCHED.',
		),
});
const inPersonCommunicationResource = z.strictObject({
	telecom: z
		.union([z.array(inTelecomResource), z.record(z.string(), z.json())])
		.optional()
		.describe('The telecom communications for this contact.'),
	postal: z
		.union([z.array(inPostalResource), z.record(z.string(), z.json())])
		.optional()
		.describe('The postal communications for this contact.'),
	email: z
		.union([z.array(inEmailResource), z.record(z.string(), z.json())])
		.optional()
		.describe('The email communications for this contact.'),
});
const inPersonResource = z.strictObject({
	name: inNameResource1
		.optional()
		.describe('Information about the workers name.'),
	communication: inPersonCommunicationResource
		.optional()
		.describe(
			'The set of communications for this contact. Required for POST contacts.',
		),
});
const inEntityCommunicationResource = z.strictObject({
	telecom: inTelecomResource
		.optional()
		.describe('The telecom communications for this contact.'),
	postal: inPostalResource
		.optional()
		.describe('The postal communications for this contact.'),
	email: inEmailResource
		.optional()
		.describe('The email communications for this contact.'),
});
const inEntityResource = z.strictObject({
	entityId: identifier.optional().describe('The ID for this contact.'),
	entityName: z
		.string()
		.optional()
		.describe('The entity name. Required for POST contacts.'),
	communication: inEntityCommunicationResource
		.optional()
		.describe(
			'The set of communications for this contact. Required for POST contacts.',
		),
});
const inRelationshipResource = z.strictObject({
	relationshipId: identifier
		.optional()
		.describe('The ID for the workers relationship to contact.'),
	relationWeid: z
		.string()
		.optional()
		.describe('The ID for the workers specific relation.'),
	relationshipType: inRelationTypeResource1
		.optional()
		.describe(
			'The relationship type for this worker contact. Required for POST person contacts.',
		),
	primary: z
		.boolean()
		.optional()
		.describe(
			'Where to indicate if the contact is selected as Primary, where true = Primary contact and false = not Primary contact.',
		),
	person: inPersonResource
		.optional()
		.describe(
			'The person associated with this relationship. The relationship must have either a person or entity.',
		),
	entity: inEntityResource
		.optional()
		.describe(
			'The organization associated with this relationship. The relationship must have either a person or entity.',
		),
});
const outWorkerCustomFieldsResource = z.union([
	z.looseObject({
		workerCustomFieldId: reference.nullish(),
		customFieldId: reference.nullish(),
		type: z.string().nullish(),
		booleanValue: z.boolean().nullish(),
		textValue: z.string().nullish(),
		numericValue: numeric.nullish(),
		dateValue: z.string().nullish(),
		dropdownId: reference.nullish(),
		dropdownValue: z.string().nullish(),
		customFieldName: z.string().nullish(),
		required: z.boolean().nullish(),
		checkStub: z.boolean().nullish(),
		employeeEditable: z.boolean().nullish(),
	}),
	z.array(z.json()),
]);
const outPayRateResource = z.union([
	z.looseObject({
		rateId: reference.nullish(),
		startDate: z.string().nullish(),
		rateNumber: z.string().nullish(),
		rateType: z.string().nullish(),
		description: z.string().nullish(),
		amount: z.string().nullish(),
		standardHours: z.string().nullish(),
		standardOvertime: z.string().nullish(),
		default: z.boolean().nullish(),
		effectiveDate: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outErrorResource = z.looseObject({
	code: z.string().nullish(),
	description: z.string().nullish(),
	resolution: z.string().nullish(),
});
const outCollectionResource = z.union([
	z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.array(z.record(z.string(), z.json())).nullish(),
		errors: z.array(outErrorResource).nullish(),
		message: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outPayStandardResource = z.union([
	z.looseObject({
		payFrequency: z.string().nullish(),
		overtimeFactor: z.string().nullish(),
		calculatedPayPeriod: z.string().nullish(),
		calculatedAnnualSalary: z.string().nullish(),
		calculatedAnnualSalaryFromHistory: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outCheckLimitResource = z.looseObject({
	type: z.string().nullish(),
	startsAt: z.union([z.string(), z.number()]).nullish(),
	stopsAt: z.string().nullish(),
	amount: z.string().nullish(),
});
const outFrequencyIntervalsResource1 = z.looseObject({
	interval1: z.string().nullish(),
	interval2: z.string().nullish(),
});
const outPayComponentFrequencyTypeResource1 = z.looseObject({
	applied: z.string().nullish(),
	occurrence: z.string().nullish(),
	occurrenceIntervals: outFrequencyIntervalsResource1.nullish(),
	effectedChecks: z.string().nullish(),
});
const outRecurringResource = z.union([
	z.looseObject({
		workerComponentId: reference.nullish(),
		componentId: reference.nullish(),
		name: z.string().nullish(),
		calculationType: z.string().nullish(),
		calculationBaseId: reference.nullish(),
		value: numeric.nullish(),
		startDate: z.string().nullish(),
		effectiveDate: z.string().nullish(),
		endDate: z.string().nullish(),
		effectOnPay: z.string().nullish(),
		classificationType: z.string().nullish(),
		checkLimit: outCheckLimitResource.nullish(),
		frequency: outPayComponentFrequencyTypeResource1.nullish(),
		accountNumber: z.string().nullish(),
		routingNumber: z.string().nullish(),
		accountType: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const inCheckLimitResource = z.strictObject({
	type: z
		.enum([
			'NONE',
			'STOPS_AT',
			'STOPS_AT_NEW_AMOUNT',
			'BASED_ON_YTD_CASH_WAGES',
			'AMOUNT_PER_CHECK',
		])
		.optional()
		.describe(
			'This is used to determine what type of limitations to apply. NONE: This is the default when no check limits exist. STOPS_AT: This is used to stop when a specific amount is reached.',
		),
	startsAt: z
		.union([z.string(), z.number()])
		.optional()
		.describe('This is the the amount that the calculation will begin with.'),
	stopsAt: z
		.string()
		.optional()
		.describe('This is the upper limit of the amount that can be applied.'),
	amount: z
		.string()
		.optional()
		.describe('This is the amount that will be taken from each check'),
});
const inFrequencyIntervalsResource1 = z.strictObject({
	interval1: z.string().optional().describe('First interval'),
	interval2: z.string().optional().describe('Second interval'),
});
const inPayComponentFrequencyTypeResource1 = z.strictObject({
	applied: z
		.string()
		.optional()
		.describe('Currently we only support a BY_PAY_PERIOD value for the API.'),
	occurrence: z
		.string()
		.optional()
		.describe(
			'This is how often the pay component will be applied on the pay run. The available values for this will depend on the payFrequency that a worker is paid which can be found on the worker compensations pay standards.',
		),
	occurrenceIntervals: inFrequencyIntervalsResource1
		.optional()
		.describe(
			'These are sub intervals that are used for occurrences that are larger in duration that allow you to define when to apply the pay component. You can reference the payFrequency and occurance to determine what intervals and values applicable.',
		),
	effectedChecks: z
		.string()
		.optional()
		.describe(
			'Which check(s) within the payrun that the paycomponent will be applied to.FIRST_CHECK: The Pay Component will be applied to the first check for the worker within the pay run.',
		),
});
const outDirectDepositResourceV2 = z.union([
	z.looseObject({
		directDepositId: reference.nullish(),
		bankAccountId: reference.nullish(),
		startDate: z.string().nullish(),
		paymentType: z.string().nullish(),
		accountType: z.string().nullish(),
		value: numeric.nullish(),
		routingNumber: z.string().nullish(),
		accountNumber: z.string().nullish(),
		priority: z.string().nullish(),
		nickname: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outWorkerFederalTaxResource = z.union([
	z.looseObject({
		taxId: reference.nullish(),
		filingStatus: z.string().nullish(),
		multipleJobs: z.union([z.boolean(), z.string()]).nullish(),
		dependentsAmount: z.string().nullish(),
		otherIncome: z.string().nullish(),
		deductionsAmount: z.string().nullish(),
		taxesWithheld: z.union([z.boolean(), z.string()]).nullish(),
		extraWithholdingAmount: z.string().nullish(),
		overrideWithholdingAmount: z.string().nullish(),
		extraWithholdingPercentage: z.string().nullish(),
		overrideWithholdingPercentage: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outWorkerTaxDeductionResponse = z.looseObject({
	workerTaxDeductionId: z.record(z.string(), z.json()).nullish(),
	workerTaxDeductionName: z.string().nullish(),
	amount: numeric.nullish(),
	quantity: numeric.nullish(),
});
const outStateTaxResponse = z.union([
	z.looseObject({
		workerTaxId: reference.nullish(),
		countrySubdivisionCode: z.string().nullish(),
		isResidentState: z.boolean().nullish(),
		stateAllocationPercent: numeric.nullish(),
		regulationType: z.string().nullish(),
		taxStatusType: z.string().nullish(),
		filingStatusType: z.string().nullish(),
		additionalAmount: numeric.nullish(),
		additionalPercent: numeric.nullish(),
		overridePercent: numeric.nullish(),
		flatDollarOverride: numeric.nullish(),
		exemptionReasonDescription: z.string().nullish(),
		workerTaxDeductions: z.array(outWorkerTaxDeductionResponse).nullish(),
	}),
	z.array(z.json()),
]);
const outOrganizationResourceInternal = z.looseObject({
	organizationId: reference.nullish(),
	name: z.string().nullish(),
	number: z.string().nullish(),
	level: z.string().nullish(),
});
const outPayComponentResourceInternal = z.looseObject({
	componentId: reference.nullish(),
	checkComponentId: reference.nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	classificationType: z.string().nullish(),
	description: z.string().nullish(),
	effectOnPay: z.string().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	appliesToWorkerTypes: z.array(z.string()).nullish(),
	jobId: reference.nullish(),
	laborAssignmentId: reference.nullish(),
	calculationType: z.string().nullish(),
	payRateId: reference.nullish(),
	payRate: z.string().nullish(),
	payHours: z.string().nullish(),
	payUnits: z.string().nullish(),
	payAmount: z.string().nullish(),
	organization: outOrganizationResourceInternal.nullish(),
	lineDate: z.string().nullish(),
	memoed: z.boolean().nullish(),
});
const outCheckResourceInternal = z.union([
	z.looseObject({
		workerId: reference.nullish(),
		paycheckId: reference.nullish(),
		payPeriodId: reference.nullish(),
		checkCorrelationId: reference.nullish(),
		blockAutoDistribution: z.boolean().nullish(),
		earnings: z.array(outPayComponentResourceInternal).nullish(),
		deductions: z.array(outPayComponentResourceInternal).nullish(),
		checkDate: z.string().nullish(),
		informational: z.array(outPayComponentResourceInternal).nullish(),
		taxes: z.array(outPayComponentResourceInternal).nullish(),
	}),
	z.array(z.json()),
]);
const outOrganizationResourceInternal1 = z.looseObject({
	organizationId: reference.nullish(),
	name: z.string().nullish(),
	number: z.string().nullish(),
	level: z.string().nullish(),
});
const outPayComponentResourceInternal1 = z.looseObject({
	componentId: reference.nullish(),
	checkComponentId: reference.nullish(),
	name: z.string().nullish(),
	classificationType: z.string().nullish(),
	description: z.string().nullish(),
	effectOnPay: z.string().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	jobId: reference.nullish(),
	laborAssignmentId: reference.nullish(),
	payRateId: reference.nullish(),
	payRate: z.string().nullish(),
	payHours: z.string().nullish(),
	payUnits: z.string().nullish(),
	payAmount: z.string().nullish(),
	organization: outOrganizationResourceInternal1.nullish(),
	lineDate: z.string().nullish(),
	memoed: z.boolean().nullish(),
});
const outCheckResourceInternal1 = z.union([
	z.looseObject({
		workerId: reference.nullish(),
		paycheckId: reference.nullish(),
		payPeriodId: reference.nullish(),
		checkCorrelationId: reference.nullish(),
		blockAutoDistribution: z.boolean().nullish(),
		earnings: z.array(outPayComponentResourceInternal1).nullish(),
		deductions: z.array(outPayComponentResourceInternal1).nullish(),
		informational: z.array(outPayComponentResourceInternal1).nullish(),
		taxes: z.array(outPayComponentResourceInternal1).nullish(),
	}),
	z.array(z.json()),
]);
const inPayComponentResource1 = z.strictObject({
	componentId: identifier
		.optional()
		.describe(
			"The identifier of the pay component to add to the check. An overtime pay component can't be placed on a worker that is OT exempt.",
		),
	checkComponentId: identifier
		.optional()
		.describe(
			'The unique identifier associated for the pay component on this check.',
		),
	name: z.string().optional().describe('The name given to the pay component'),
	classificationType: z
		.string()
		.optional()
		.describe('The category that this component falls into.'),
	description: z.string().optional(),
	effectOnPay: z
		.enum([
			'ADDITION',
			'ADDITION_WITH_IN_OUT',
			'EMPLOYER_INFORMATIONAL',
			'REDUCTION',
		])
		.optional()
		.describe(
			'The effect that the pay component will have on the check amount.',
		),
	startDate: moment
		.optional()
		.describe(
			'The date that the pay component is able to be applied on a check.',
		),
	endDate: moment
		.optional()
		.describe(
			'The date that the pay component is not available to be applied on a check moving forward.',
		),
	jobId: identifier
		.optional()
		.describe(
			'This is used optionally for overriding a job when it needs to be different then the workers default. This option is only available when the client has job costing.',
		),
	laborAssignmentId: identifier
		.optional()
		.describe(
			'This is used optionally for overriding a labor assignment when it needs to be different then the workers assignment distribution. This option is only available when the client has labor assignment.',
		),
	payRateId: identifier
		.optional()
		.describe('The rate identifier for the workers compensation'),
	payRate: z
		.string()
		.optional()
		.describe(
			'The rate amount that will be applied for this component. Used in conjunction with Hours or Units.',
		),
	payHours: z
		.string()
		.optional()
		.describe(
			'The number of hours that will be applied for this component. Used in conjunction with rate',
		),
	payUnits: z
		.string()
		.optional()
		.describe(
			'The number of units that will be applied for this component. Used in conjunction with rate.',
		),
	payAmount: z
		.string()
		.optional()
		.describe(
			'The flat amount to be applied for this component. Not used with Rate, Hours, or Units.',
		),
	organization: inOrganizationResource1
		.optional()
		.describe('The organization which the worker is part of.'),
	lineDate: moment
		.optional()
		.describe(
			'This is used optionally for specifying a date that the earning was generated on.',
		),
	memoed: z
		.boolean()
		.optional()
		.describe(
			'This is used optionally for memoing the payHours or payUnits so that they are informational when using a payAmount.',
		),
});
const outPayComponentResource1 = z.looseObject({
	componentId: reference.nullish(),
	checkComponentId: reference.nullish(),
	name: z.string().nullish(),
	classificationType: z.string().nullish(),
	description: z.string().nullish(),
	effectOnPay: z.string().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	jobId: reference.nullish(),
	laborAssignmentId: reference.nullish(),
	payRateId: reference.nullish(),
	payRate: z.string().nullish(),
	payHours: z.string().nullish(),
	payUnits: z.string().nullish(),
	payAmount: z.string().nullish(),
	organization: outOrganizationResource1.nullish(),
	lineDate: z.string().nullish(),
	memoed: z.boolean().nullish(),
});
const outCheckResource1 = z.union([
	z.looseObject({
		workerId: reference.nullish(),
		paycheckId: reference.nullish(),
		payPeriodId: reference.nullish(),
		checkCorrelationId: reference.nullish(),
		blockAutoDistribution: z.boolean().nullish(),
		earnings: z.array(outPayComponentResource1).nullish(),
		deductions: z.array(outPayComponentResource1).nullish(),
		informational: z.array(outPayComponentResource1).nullish(),
		taxes: z.array(outPayComponentResource1).nullish(),
	}),
	z.array(z.json()),
]);
const inPayComponentResource = z.union([
	z.strictObject({
		componentId: identifier
			.optional()
			.describe('The unique identifier used to identify a pay component.'),
		checkComponentId: identifier
			.optional()
			.describe(
				'The unique identifier associated for the pay component on this check.',
			),
		code: z
			.string()
			.optional()
			.describe(
				'The Paychex standard code number for the Pay Component, can be two digit.',
			),
		name: z.string().optional().describe('Name given to the pay component.'),
		classificationType: z
			.string()
			.optional()
			.describe('The category that this component falls into.'),
		description: z
			.string()
			.optional()
			.describe('The description of the Pay Component.'),
		effectOnPay: z
			.enum([
				'ADDITION',
				'ADDITION_WITH_IN_OUT',
				'EMPLOYER_INFORMATIONAL',
				'REDUCTION',
			])
			.optional()
			.describe(
				'The effect that the pay component will have on the check amount.',
			),
		startDate: moment
			.optional()
			.describe(
				'The date that the pay component is able to be applied on a check.',
			),
		endDate: moment
			.optional()
			.describe(
				'The date that the pay component is not available to be applied on a check moving forward.',
			),
		appliesToWorkerTypes: z
			.array(z.string())
			.optional()
			.describe('List of workerTypes that the component can be applied to.'),
		jobId: identifier
			.optional()
			.describe(
				'This is used optionally for overriding a job when it needs to be different than the workers default. This option is only available when the client has job costing.',
			),
		laborAssignmentId: identifier
			.optional()
			.describe(
				'This is used optionally for overriding a labor assignment when it needs to be different than the workers assignment distribution. This option is only available when the client has labor assignment.',
			),
		calculationType: z
			.string()
			.optional()
			.describe('Calculation type used by the pay component.'),
		payRateId: identifier
			.optional()
			.describe(
				'Unique identifier for this workers pay rate **This ID will change if this is created for an IN_PROGRESS worker that is later completed within Flex**',
			),
		payRate: z
			.string()
			.optional()
			.describe(
				'The rate amount that will be applied for this component. Used in conjunction with Hours or Units.',
			),
		payHours: z
			.string()
			.optional()
			.describe(
				'The number of hours that will be applied for this component. Used in conjunction with rate.',
			),
		payUnits: z
			.string()
			.optional()
			.describe(
				'The number of units that will be applied for this component. Used in conjunction with rate.',
			),
		payAmount: z
			.string()
			.optional()
			.describe(
				'The flat amount to be applied for this component. Not used with Rate, Hours, or Units.',
			),
		organization: z
			.union([inOrganizationResource, z.array(z.json())])
			.optional()
			.describe(
				'The state representation of Organizations within a company. This data field cannot be PATCHED for an IN_PROGRESS worker.',
			),
		lineDate: moment
			.optional()
			.describe(
				'This is used optionally for specifying a date that the pay component was generated on.',
			),
		memoed: z
			.boolean()
			.optional()
			.describe(
				'This is used optionally for memoing the payHours or payUnits so that they are informational when using a payAmount.',
			),
	}),
	z.array(z.json()),
]);
const outCheckResource = z.union([
	z.looseObject({
		workerId: reference.nullish(),
		paycheckId: reference.nullish(),
		payPeriodId: reference.nullish(),
		checkCorrelationId: reference.nullish(),
		blockAutoDistribution: z.boolean().nullish(),
		earnings: z
			.array(z.union([outPayComponentResource, z.array(z.json())]))
			.nullish(),
		deductions: z
			.array(z.union([outPayComponentResource, z.array(z.json())]))
			.nullish(),
		checkDate: z.string().nullish(),
		informational: z
			.array(z.union([outPayComponentResource, z.array(z.json())]))
			.nullish(),
		taxes: z
			.array(z.union([outPayComponentResource, z.array(z.json())]))
			.nullish(),
	}),
	z.array(z.json()),
]);
const outPayComponentResource2 = z.looseObject({
	componentId: reference.nullish(),
	checkComponentId: reference.nullish(),
	name: z.string().nullish(),
	classificationType: z.string().nullish(),
	description: z.string().nullish(),
	effectOnPay: z.string().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	appliesToWorkerTypes: z.array(z.string()).nullish(),
	jobId: reference.nullish(),
	laborAssignmentId: reference.nullish(),
	payRateId: reference.nullish(),
	payRate: z.string().nullish(),
	payHours: z.string().nullish(),
	payUnits: z.string().nullish(),
	payAmount: z.string().nullish(),
	memoed: z.boolean().nullish(),
	lineDate: z.string().nullish(),
	recurring: z.boolean().nullish(),
});
const outCheckResource2 = z.looseObject({
	workerId: reference.nullish(),
	paycheckId: reference.nullish(),
	payPeriodId: reference.nullish(),
	checkCorrelationId: reference.nullish(),
	blockAutoDistribution: z.boolean().nullish(),
	earnings: z.array(outPayComponentResource2).nullish(),
	deductions: z.array(outPayComponentResource2).nullish(),
	informational: z.array(outPayComponentResource2).nullish(),
});
const outDocumentManagementResource = z.union([
	z.looseObject({
		docId: reference.nullish(),
		name: z.string().nullish(),
		expirationReminderDays: numeric.nullish(),
		expirationDate: z.string().nullish(),
		category: z.string().nullish(),
		workerVisible: z.boolean().nullish(),
		workerVisibleDate: z.string().nullish(),
		document: z.string().nullish(),
	}),
	z.array(z.json()),
]);

export const paychexEndpointInputSchemas = {
	'companies.list': z.strictObject({
		displayid: z
			.string()
			.optional()
			.describe(
				'The client account number used for identification purposes. (no dash or spaces allowed, only the last 8 characters of the ID)',
			),
	}),
	'companies.get': z.strictObject({
		companyId: segment.describe('The ID of the company.'),
		includelineage: z.boolean().optional(),
	}),
	'jobs.list': z.strictObject({
		companyId: segment.describe('The ID of the company.'),
		asof: z
			.string()
			.optional()
			.describe('Returns all jobs as of the date used in the request.'),
	}),
	'jobTitles.list': z.strictObject({
		companyId: segment.describe('The ID of the company.'),
	}),
	'laborAssignments.list': z.strictObject({
		companyId: segment.describe('The ID of the company.'),
		asof: z
			.string()
			.optional()
			.describe(
				'Returns all labor assignments as of the date used in the request.',
			),
	}),
	'locations.list': z.strictObject({
		companyId: segment.describe('The ID of the company.'),
		asof: z
			.string()
			.optional()
			.describe('Returns all locations as of the date used in the request.'),
	}),
	'organizations.list': z.strictObject({
		companyId: segment.describe('The ID of the company.'),
		asof: z
			.string()
			.optional()
			.describe(
				'Returns all Organizations as of the date used in the request.',
			),
	}),
	'workerStatuses.list': z.strictObject({
		companyId: segment.describe('The ID of the company.'),
	}),
	'jobs.get': z.strictObject({
		companyId: segment.describe('The ID of the company.'),
		jobId: segment.describe('The ID of the job.'),
		asof: z
			.string()
			.optional()
			.describe('Returns job as of the date used in the request.'),
	}),
	'jobTitles.get': z.strictObject({
		companyId: segment.describe('The ID of the company.'),
		jobTitleId: segment.describe('The ID of the worker job title.'),
	}),
	'laborAssignments.get': z.strictObject({
		companyId: segment.describe('The ID of the company.'),
		laborAssignmentId: segment.describe('The ID of the labor assignment.'),
		asof: z
			.string()
			.optional()
			.describe('Returns labor assignment as of the date used in the request.'),
	}),
	'locations.get': z.strictObject({
		companyId: segment.describe('ID associated with desired company.'),
		locationId: segment.describe('The ID of the location.'),
		asof: z
			.string()
			.optional()
			.describe('Returns location as of the date used in the request.'),
	}),
	'organizations.get': z.strictObject({
		companyId: segment.describe('The ID of the company.'),
		organizationId: segment.describe('The ID of the organization.'),
		asof: z
			.string()
			.optional()
			.describe(
				'Returns all Organizations as of the date used in the request.',
			),
	}),
	'workerStatuses.get': z.strictObject({
		companyId: segment.describe('The ID of the company.'),
		workerStatusId: segment.describe('The ID of the worker status.'),
	}),
	'jobs.create': z.strictObject({
		companyId: segment.describe('The ID of the company.'),
		body: z.strictObject({
			jobName: z.string().describe('The name of the job.'),
			startDate: moment
				.optional()
				.describe('The start date associated with this job.'),
			endDate: moment
				.optional()
				.describe('The end date associated with this job.'),
			jobNumber: inJobSegmentsResource
				.optional()
				.describe(
					'Data elements of a Job Number to show the segments and number.For segmentation this can be up to 3 different segments.',
				),
		}),
	}),
	'jobs.update': z.strictObject({
		companyId: segment.describe('The ID of the company.'),
		jobId: segment.describe('The ID of the job.'),
		body: z
			.strictObject({
				jobName: z.string().optional().describe('The name of the job.'),
				startDate: moment
					.optional()
					.describe('The start date associated with this job.'),
				endDate: moment
					.optional()
					.describe('The end date associated with this job.'),
				jobNumber: inJobSegmentsResource
					.optional()
					.describe(
						'Data elements of a Job Number to show the segments and number.For segmentation this can be up to 3 different segments.',
					),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Give at least one field',
			),
	}),
	'jobs.getSegments': z.strictObject({
		companyId: segment.describe('The ID of the company.'),
	}),
	'companies.listStateTaxes': z.strictObject({
		companyId: segment.describe(
			'The id assigned to the company that is being requested for.',
		),
	}),
	'companies.listEmploymentTypes': z.strictObject({
		companyId: segment.describe('ID associated with desired company.'),
	}),
	'companies.listContactTypes': z.strictObject({
		companyId: segment.describe('ID associated with desired company.'),
	}),
	'companies.listDocumentCategories': z.strictObject({
		companyId: segment.describe('ID associated with desired company.'),
	}),
	'payPeriods.list': z
		.strictObject({
			companyId: segment.describe(
				'The id assigned to the company that is being requested for.',
			),
			status: z
				.array(z.string())
				.min(1)
				.optional()
				.describe('Get PayPeriods that are in List of specific status.'),
			from: z
				.string()
				.optional()
				.describe(
					'The beginning of the search date range using the Payperiod start date.',
				),
			to: z
				.string()
				.optional()
				.describe(
					'The ending of the search date range using the Payperiod end date.',
				),
		})
		.refine((v) => (v.from === undefined) === (v.to === undefined), {
			path: ['to'],
			message: 'Give from and to together',
		}),
	'payPeriods.get': z.strictObject({
		companyId: segment.describe(
			'The id assigned to the company that is being requested for.',
		),
		payperiodId: segment.describe(
			'The id assigned to the PayPeriod you are looking for.',
		),
	}),
	'payPeriods.listFrequencies': z.strictObject({
		payfrequency: z
			.string()
			.optional()
			.describe('The frequency that you would like to search for.'),
		companyId: segment.describe('The ID of the company.'),
	}),
	'companyPayComponents.list': z.strictObject({
		companyId: segment.describe(
			'The id assigned to the company that is being requested for.',
		),
		effectonpay: z
			.string()
			.optional()
			.describe('The type of effect on pay that you are requested for.'),
		asof: z
			.string()
			.optional()
			.describe(
				"Returns all PayComponent's as of the date used in the request.",
			),
		classificationtype: z
			.string()
			.optional()
			.describe(
				'The category that this component falls into. (such as EARNINGS or SICK_PAY )',
			),
		name: z
			.string()
			.optional()
			.describe('The name of a pay component that a company has.'),
	}),
	'companyPayComponents.get': z.strictObject({
		companyId: segment.describe(
			'The id assigned to the company that is being requested for.',
		),
		paycomponentId: segment.describe(
			'The unique identifier used to identify a pay component.',
		),
		asof: z
			.string()
			.optional()
			.describe('Returns PayComponent as of the date used in the request.'),
	}),
	'companyPayComponents.listCalculationBases': z.strictObject({
		companyId: segment.describe('The ID of the company.'),
	}),
	'customFields.list': z.strictObject({
		companyId: segment.describe('ID associated with desired company.'),
	}),
	'customFields.get': z.strictObject({
		companyId: segment.describe('ID associated with desired company.'),
		customFieldId: segment.describe('ID associated with desired custom field.'),
	}),
	'customFields.create': z.strictObject({
		companyId: segment.describe('ID associated with desired company.'),
		body: z.strictObject({
			customFieldName: z.string().describe('The name of the custom field'),
			categoryId: identifier
				.optional()
				.describe(
					'The unique identifier that is autogenerated when creating a category',
				),
			required: z
				.boolean()
				.optional()
				.describe(
					'Where to indicate if the custom field is required on the worker where true = required and false = not required',
				),
			checkStub: z
				.boolean()
				.optional()
				.describe(
					"Where to indicate if the custom field is required on the worker's pay stub, where true = required and false = not required",
				),
			employeeEditable: z
				.boolean()
				.optional()
				.describe(
					'Where to indicate if the custom field is able to be edited by the employee, where true = required and false = not required',
				),
			type: z
				.enum([
					'DROPDOWN',
					'TEXT',
					'BOOLEAN',
					'DATE',
					'NUMERIC',
					'NUMERIC__0_00_',
					'NUMERIC__0_0000_',
				])
				.describe('The type of field the custom field is.'),
			booleanValue: z
				.boolean()
				.optional()
				.describe('The value for BOOLEAN type (true / false)'),
			dateValue: moment
				.optional()
				.describe('The value for DATE type , example : 2012-02-01T05:00:00Z'),
			textValue: z
				.string()
				.optional()
				.describe(
					'The value for TEXT type (any text, alphanumeric, special characters allowed)',
				),
			maxTextLength: z
				.number()
				.optional()
				.describe('The maximum allowed value for textValue'),
			numericValue: z
				.number()
				.optional()
				.describe(
					'Numeric data type can have three formats namely - whole number, second decimal place and fourth decimal place, example: 12 , 12.34 or 12.3456',
				),
			dropdown: z.array(inCustomFieldsDropdownResource).optional(),
		}),
	}),
	'customFields.update': z.strictObject({
		companyId: segment.describe('ID associated with desired company.'),
		customfieldid: segment.describe('ID associated with desired custom field.'),
		body: z
			.strictObject({
				customFieldName: z
					.string()
					.optional()
					.describe('The name of the custom field'),
				categoryId: identifier
					.optional()
					.describe(
						'The unique identifier that is autogenerated when creating a category',
					),
				required: z
					.boolean()
					.optional()
					.describe(
						'Where to indicate if the custom field is required on the worker where true = required and false = not required',
					),
				checkStub: z
					.boolean()
					.optional()
					.describe(
						"Where to indicate if the custom field is required on the worker's pay stub, where true = required and false = not required",
					),
				employeeEditable: z
					.boolean()
					.optional()
					.describe(
						'Where to indicate if the custom field is able to be edited by the employee, where true = required and false = not required',
					),
				type: z
					.enum([
						'DROPDOWN',
						'TEXT',
						'BOOLEAN',
						'DATE',
						'NUMERIC',
						'NUMERIC__0_00_',
						'NUMERIC__0_0000_',
					])
					.optional()
					.describe('The type of field the custom field is.'),
				booleanValue: z
					.boolean()
					.optional()
					.describe('The value for BOOLEAN type (true / false)'),
				dateValue: moment
					.optional()
					.describe('The value for DATE type , example : 2012-02-01T05:00:00Z'),
				textValue: z
					.string()
					.optional()
					.describe(
						'The value for TEXT type (any text, alphanumeric, special characters allowed)',
					),
				maxTextLength: z
					.number()
					.optional()
					.describe('The maximum allowed value for textValue'),
				numericValue: z
					.number()
					.optional()
					.describe(
						'Numeric data type can have three formats namely - whole number, second decimal place and fourth decimal place, example: 12 , 12.34 or 12.3456',
					),
				dropdown: z.array(inCustomFieldsDropdownResource).optional(),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Give at least one field',
			),
	}),
	'customFields.delete': z.strictObject({
		companyId: segment.describe('ID associated with desired company.'),
		customfieldid: segment.describe('ID associated with desired custom field.'),
	}),
	'customFieldCategories.list': z.strictObject({
		companyId: segment.describe('ID associated with desired company.'),
	}),
	'customFieldCategories.get': z.strictObject({
		companyId: segment.describe('ID associated with desired company.'),
		categoryId: segment.describe('ID associated with desired category.'),
	}),
	'customFieldCategories.create': z.strictObject({
		companyId: segment.describe('ID associated with desired company.'),
		body: z.strictObject({
			categoryName: z.string().describe('The name of the Category'),
		}),
	}),
	'customFieldCategories.update': z.strictObject({
		companyId: segment.describe('ID associated with desired company.'),
		categoryid: segment.describe('ID associated with desired custom field.'),
		body: z
			.strictObject({
				categoryName: z.string().describe('The name of the Category'),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Give at least one field',
			),
	}),
	'customFieldCategories.delete': z.strictObject({
		companyId: segment.describe('ID associated with desired company.'),
		categoryid: segment.describe('ID associated with desired category.'),
	}),
	'workers.list': z.strictObject({
		companyId: segment.describe(
			'The id assigned to the company that workers are being requested for.',
		),
		givenname: z
			.string()
			.optional()
			.describe('The given or first name of the workers to search for.'),
		familyname: z
			.string()
			.optional()
			.describe('The family or last name of the workers to search for.'),
		legallastfour: z
			.string()
			.optional()
			.describe(
				'The last 4 digits of the workers federal level taxpayer id number of the worker to search for.',
			),
		employeeid: z
			.string()
			.optional()
			.describe('The assigned workers employee ID.'),
		from: z
			.string()
			.optional()
			.describe(
				'The beginning of the search date range using for when the worker was created.',
			),
		to: z
			.string()
			.optional()
			.describe(
				'The ending of the search date range using for then the worker was created.',
			),
		locationid: z.string().optional().describe('The location id of the worker'),
		status: z.string().optional().describe('The status of the worker'),
	}),
	'workers.get': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
	}),
	'workers.listStatuses': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
	}),
	'workers.create': z.strictObject({
		companyId: segment.describe(
			'The id assigned to the company that workers are being requested for.',
		),
		body: z
			.array(
				z.strictObject({
					employeeId: identifier
						.optional()
						.describe('The workers employee identification information.'),
					workerType: z
						.string()
						.describe(
							'The types of workers are as follows: - **EMPLOYEE**: Represents a W2 type worker. - **INDEPENDENT_CONTRACTOR**: Represents a 1099 type worker. NOTE: This data field cannot be patched.',
						),
					employmentType: z
						.enum(['FULL_TIME', 'PART_TIME'])
						.optional()
						.describe('The type of employment for the worker.'),
					exemptionType: z
						.enum(['EXEMPT', 'NON_EXEMPT'])
						.optional()
						.describe(
							'The Overtime classification of the worker.This data field cannot be PATCHED for ACTIVE workers.',
						),
					birthDate: moment
						.optional()
						.describe(
							"The workers date of birth. It cannot be greater than today's date.",
						),
					sex: z.enum(['MALE', 'FEMALE', 'NOT_SPECIFIED']).optional(),
					ethnicityCode: z
						.enum([
							'HISPANIC_OR_LATINO',
							'WHITE_NOT_OF_HISPANIC_ORIGIN',
							'BLACK_OR_AFRICAN_AMERICAN',
							'NATIVE_HAWAIIAN_OR_OTHER_PACIFIC_ISLAND',
							'ASIAN',
							'AMERICAN_INDIAN_OR_ALASKAN_NATIVE',
							'TWO_OR_MORE_RACES',
							'PREFER_NOT_TO_ANSWER',
							'ASIAN_OR_PACIFIC_ISLANDER',
						])
						.optional()
						.describe(
							'Disclaimer:This parameter is not visible in Flex for the client. This data field cannot be PATCHED for ACTIVE workers.',
						),
					hireDate: moment
						.optional()
						.describe(
							'The date which the worker was hired. It cannot be PATCHED for ACTIVE workers.',
						),
					clockId: identifier
						.optional()
						.describe(
							'The clock ID of the worker that can be an identification for other systems.',
						),
					name: inNameResource.describe('Data elements of a workers name.'),
					profileImageURL: z
						.string()
						.optional()
						.describe(
							'The workers profile image url. This data field cannot be POSTED or PATCHED.',
						),
					legalId: inLegalIdResource
						.optional()
						.describe(
							'The workers legal tax identification information. This data field cannot be PATCHED for ACTIVE workers.',
						),
					laborAssignmentId: identifier
						.optional()
						.describe('The workers home labor assignment.'),
					jobId: identifier.optional().describe('The workers home job.'),
					locationId: identifier
						.optional()
						.describe(
							'The workers location. When POSTING or PATCHING this field the organization must also be present.',
						),
					job: z
						.union([inJobTitleResource, z.array(z.json())])
						.optional()
						.describe(
							'The state representation of allowed worker job titles configured for the company.',
						),
					organization: z
						.union([inOrganizationResource, z.array(z.json())])
						.optional()
						.describe(
							'The state representation of Organizations within a company. This data field cannot be PATCHED for an IN_PROGRESS worker.',
						),
					supervisor: inSupervisorResource
						.optional()
						.describe(
							'The workers supervisor information. Supervisor cannot be a TERMINATED, TRANSFERRED or IN_PROGRESS worker. Assigned supervisors who are active employees within the company account will be returned.',
						),
					currentStatus: inStatus
						.optional()
						.describe(
							'The workers employment status information. This data field cannot be POSTED or PATCHED for an IN_PROGRESS worker.',
						),
					communications: z
						.array(inCommunicationResource)
						.optional()
						.describe(
							'Worker Communications. This data field cannot be updated for worker endpoint.',
						),
					workerCorrelationId: identifier
						.optional()
						.describe(
							'Id that you define which is used for error handling/responses.This data field is used while POSTING multiple IN_PROGRESS workers',
						),
				}),
			)
			.min(1)
			.superRefine((v, c) => {
				if (v.length > 1 && v.some((x) => x.workerCorrelationId === undefined))
					c.addIssue({
						code: 'custom',
						path: ['workerCorrelationId'],
						message: 'Needed when there are several',
					});
			}),
	}),
	'workers.update': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		body: z
			.strictObject({
				employeeId: identifier
					.optional()
					.describe('The workers employee identification information.'),
				employmentType: z
					.enum(['FULL_TIME', 'PART_TIME'])
					.optional()
					.describe('The type of employment for the worker.'),
				customEmploymentType: inCustomEmploymentTypeResource1
					.optional()
					.describe('The workers custom employment type'),
				exemptionType: z
					.enum(['EXEMPT', 'NON_EXEMPT'])
					.optional()
					.describe(
						'The Overtime classification of the worker. This data field cannot be PATCHED for ACTIVE workers.',
					),
				workState: z
					.string()
					.optional()
					.describe('The state(s) in which the worker works in.'),
				birthDate: moment
					.optional()
					.describe(
						"The workers date of birth. It cannot be greater than today's date.",
					),
				sex: z.enum(['MALE', 'FEMALE', 'NOT_SPECIFIED']).optional(),
				ethnicityCode: z
					.string()
					.optional()
					.describe(
						'Disclaimer:This parameter is not visible in Flex for the client. This data field cannot be PATCHED for ACTIVE workers.',
					),
				hireDate: moment
					.optional()
					.describe(
						'The date which the worker was hired. It cannot be PATCHED for ACTIVE workers.',
					),
				clockId: identifier
					.optional()
					.describe(
						'The clock ID of the worker that can be an identification for other systems.',
					),
				name: inNameResource1
					.optional()
					.describe('Information about the workers name.'),
				profileImageURL: z
					.string()
					.optional()
					.describe(
						'The workers profile image url. This data field cannot be POSTED or PATCHED.',
					),
				legalId: inLegalIdResource1
					.optional()
					.describe(
						'The workers legal tax identification information. This data field cannot be PATCHED for ACTIVE workers.',
					),
				laborAssignmentId: identifier
					.optional()
					.describe('The workers home labor assignment.'),
				locationId: identifier.optional().describe('The workers location.'),
				jobId: identifier.optional().describe('The workers home job'),
				job: inJobTitleResource1
					.optional()
					.describe('The workers current job/position information.'),
				organization: inOrganizationResource1
					.optional()
					.describe('The organization which the worker is part of.'),
				supervisor: inSupervisorResource1
					.optional()
					.describe(
						'The workers supervisor information.Supervisor cannot be a TERMINATED, TRANSFERRED or IN_PROGRESS worker. Assigned supervisors who are active employees within the company account will be returned.',
					),
				workerCorrelationId: identifier
					.optional()
					.describe(
						'Id that you define which is used for error handling/responses.This data field is used while POSTING multiple IN_PROGRESS workers',
					),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Give at least one field',
			),
	}),
	'workers.setStatus': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		body: z
			.strictObject({
				currentStatus: z
					.union([inStatus1, z.array(z.json())])
					.describe(
						'The workers employment status information. This data field cannot be POSTED or PATCHED for an IN_PROGRESS worker.',
					),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Give at least one field',
			),
	}),
	'workers.deleteInProgress': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
	}),
	'workers.getI9Status': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
	}),
	'workers.listTimeOff': z.strictObject({
		workerId: segment.describe('The ID of the worker.'),
	}),
	'workers.listAssignmentDistributions': z.strictObject({
		workerId: segment.describe('The ID of the worker.'),
	}),
	'communications.list': z.strictObject({
		workerId: segment.describe(
			'The id assigned to the worker that workers are being requested for.',
		),
	}),
	'communications.get': z.strictObject({
		workerId: segment.describe(
			'The id assigned to the worker that workers are being requested for.',
		),
		communicationId: segment.describe(
			'The id of a single workers communication.',
		),
	}),
	'communications.create': z.strictObject({
		workerId: segment.describe(
			'The id assigned to the worker that workers are being requested for.',
		),
		body: z.strictObject({
			type: z
				.enum([
					'STREET_ADDRESS',
					'PO_BOX_ADDRESS',
					'PHONE',
					'MOBILE_PHONE',
					'FAX',
					'EMAIL',
					'PAGER',
				])
				.describe(
					'A set of communication types classifying an instruction that the customer, requester, or subject must comply with in order for the screening to go forward. NOTE: - PHONE and EMAIL type supports BUSINESS and PERSONAL usage type only.',
				),
			usageType: z
				.enum([
					'PERSONAL',
					'BUSINESS',
					'HOME',
					'WORK',
					'LOCATION_STREET_ADDRESS',
					'MAILING_ADDRESS',
				])
				.describe(
					'A code classifying a designated use associated with a contact method. For example, whether a telephone or email address is one for business communications or one primarily for personal use.This data field cannot be PATCHED.',
				),
			dialCountry: z
				.string()
				.optional()
				.describe('The country dialing code for a communication number'),
			dialArea: z
				.string()
				.optional()
				.describe('The area dialing code for a communication number'),
			dialNumber: z
				.string()
				.optional()
				.describe(
					'The communication number, not including country dialing or area dialing codes',
				),
			dialExtension: z
				.string()
				.optional()
				.describe('The extension of the associated communication number'),
			uri: z
				.string()
				.optional()
				.describe('The mailto address as specified in RFC2368'),
			streetLineOne: z
				.string()
				.optional()
				.describe('The street address line one'),
			streetLineTwo: z
				.string()
				.optional()
				.describe('The street address line two'),
			postOfficeBox: z
				.string()
				.optional()
				.describe('The postal office box. This data field cannot be PATCHED'),
			city: z.string().optional().describe('The city name'),
			postalCode: z.string().optional().describe('The zip-code'),
			postalCodeExtension: z
				.string()
				.optional()
				.describe('The zip-code extension'),
			countrySubdivisionCode: z
				.string()
				.optional()
				.describe('The state code (ISO 3166 subdivision code)'),
			countryCode: z
				.string()
				.optional()
				.describe('The country code (ISO 3166 alpha-2)'),
		}),
	}),
	'communications.update': z.strictObject({
		workerId: segment.describe(
			'The id assigned to the worker that workers are being requested for.',
		),
		communicationId: segment.describe(
			'The id of a single workers communication.',
		),
		body: z
			.strictObject({
				dialCountry: z
					.string()
					.optional()
					.describe('The country dialing code for a communication number'),
				dialArea: z
					.string()
					.optional()
					.describe('The area dialing code for a communication number'),
				dialNumber: z
					.string()
					.optional()
					.describe(
						'The communication number, not including country dialing or area dialing codes',
					),
				dialExtension: z
					.string()
					.optional()
					.describe('The extension of the associated communication number'),
				uri: z
					.string()
					.optional()
					.describe('The mailto address as specified in RFC2368'),
				streetLineOne: z
					.string()
					.optional()
					.describe('The street address line one'),
				streetLineTwo: z
					.string()
					.optional()
					.describe('The street address line two'),
				city: z.string().optional().describe('The city name'),
				postalCode: z.string().optional().describe('The zip-code'),
				postalCodeExtension: z
					.string()
					.optional()
					.describe('The zip-code extension'),
				countrySubdivisionCode: z
					.string()
					.optional()
					.describe('The state code (ISO 3166 subdivision code)'),
				countryCode: z
					.string()
					.optional()
					.describe('The country code (ISO 3166 alpha-2)'),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Give at least one field',
			),
	}),
	'communications.delete': z.strictObject({
		workerId: segment.describe(
			'The id assigned to the worker that workers are being requested for.',
		),
		communicationId: segment.describe(
			'The id of a single workers communication.',
		),
	}),
	'contacts.list': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
	}),
	'contacts.get': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		contactId: segment.describe('The id of a single Contact.'),
	}),
	'contacts.create': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		body: z
			.array(
				z.strictObject({
					contactType: inContactTypeResource1.describe(
						'The type of this worker contact. Required for POST contacts.',
					),
					relationship: inRelationshipResource.describe(
						'The relationship for this worker contract. Required for POST contacts.',
					),
					notifyIfArrestedOrDetained: z
						.boolean()
						.optional()
						.describe(
							'Indicates whether this contact should be notified if the worker is arrested or detained while working.',
						),
				}),
			)
			.min(1),
	}),
	'contacts.update': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		contactId: segment.describe('ID associated with desired worker contact.'),
		body: z
			.strictObject({
				contactType: inContactTypeResource1
					.optional()
					.describe(
						'The type of this worker contact. Required for POST contacts.',
					),
				relationship: inRelationshipResource
					.optional()
					.describe(
						'The relationship for this worker contract. Required for POST contacts.',
					),
				notifyIfArrestedOrDetained: z
					.boolean()
					.optional()
					.describe(
						'Indicates whether this contact should be notified if the worker is arrested or detained while working.',
					),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Give at least one field',
			),
	}),
	'contacts.delete': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		contactId: segment.describe('ID associated with desired worker contact.'),
	}),
	'workerCustomFields.list': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		asof: z
			.string()
			.optional()
			.describe('Returns all custom fields as of the date used in the request'),
	}),
	'workerCustomFields.get': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		workerCustomFieldId: segment.describe(
			'ID associated with desired worker custom field.',
		),
		asof: z
			.string()
			.optional()
			.describe('Returns custom field as of the date used in the request'),
	}),
	'workerCustomFields.create': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		body: z.strictObject({
			customFieldId: identifier.describe('client Custom Field Id'),
			type: z
				.enum([
					'DROPDOWN',
					'TEXT',
					'BOOLEAN',
					'DATE',
					'NUMERIC',
					'NUMERIC__0_00_',
					'NUMERIC__0_0000_',
				])
				.optional()
				.describe('The type of field the custom field is'),
			booleanValue: z
				.boolean()
				.optional()
				.describe('The value for BOOLEAN type (true/false)'),
			textValue: z
				.string()
				.optional()
				.describe(
					'The value for TEXT type (any text, alphanumeric, special characters allowed)',
				),
			numericValue: z
				.number()
				.optional()
				.describe(
					'Numeric data type can have three formats namely - whole number, second decimal place and fourth decimal place, example: 12 , 12.34 or 12.3456',
				),
			dateValue: moment
				.optional()
				.describe('The value for DATE type , example : 2012-02-01T05:00:00Z'),
			dropdownId: identifier
				.optional()
				.describe(
					'The unique identifier that is autogenerated when dropdown list is created',
				),
			dropdownValue: z
				.string()
				.optional()
				.describe('The value for dropdown list'),
		}),
	}),
	'workerCustomFields.update': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		workerCustomFieldId: segment.describe(
			'ID associated with desired worker custom field.',
		),
		body: z
			.strictObject({
				customFieldId: identifier.optional().describe('client Custom Field Id'),
				type: z
					.enum([
						'DROPDOWN',
						'TEXT',
						'BOOLEAN',
						'DATE',
						'NUMERIC',
						'NUMERIC__0_00_',
						'NUMERIC__0_0000_',
					])
					.optional()
					.describe('The type of field the custom field is'),
				booleanValue: z
					.boolean()
					.optional()
					.describe('The value for BOOLEAN type (true/false)'),
				textValue: z
					.string()
					.optional()
					.describe(
						'The value for TEXT type (any text, alphanumeric, special characters allowed)',
					),
				numericValue: z
					.number()
					.optional()
					.describe(
						'Numeric data type can have three formats namely - whole number, second decimal place and fourth decimal place, example: 12 , 12.34 or 12.3456',
					),
				dateValue: moment
					.optional()
					.describe('The value for DATE type , example : 2012-02-01T05:00:00Z'),
				dropdownId: identifier
					.optional()
					.describe(
						'The unique identifier that is autogenerated when dropdown list is created',
					),
				dropdownValue: z
					.string()
					.optional()
					.describe('The value for dropdown list'),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Give at least one field',
			),
	}),
	'workerCustomFields.delete': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		workerCustomFieldId: segment.describe(
			'ID associated with desired worker custom field.',
		),
	}),
	'payRates.list': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		asof: z
			.string()
			.optional()
			.describe('Returns all pay rates as of the date used in the request'),
	}),
	'payRates.get': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		rateId: segment.describe('The id of a single workers compensation rate.'),
		asof: z
			.string()
			.optional()
			.describe('Returns compensation as of the date used in the request'),
	}),
	'payRates.create': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		body: z.strictObject({
			startDate: moment
				.optional()
				.describe('The date when the pay rate is going to begin.'),
			rateNumber: z
				.string()
				.optional()
				.describe(
					'The number of the rate. A worker can have up to 25 different rates.',
				),
			rateType: z
				.enum([
					'ANNUAL_SALARY',
					'PER_PAY_PERIOD_SALARY',
					'PIECEWORK_RATE',
					'DAILY_RATE',
					'HOURLY_RATE',
				])
				.describe('Type of rate.'),
			description: z
				.string()
				.optional()
				.describe(
					'Describes the rate for the worker. A maximum of 30 characters is allowed.',
				),
			amount: z
				.string()
				.describe('The currency amount which this rate is applied.'),
			standardHours: z
				.string()
				.optional()
				.describe(
					'Default standard hours that this rate is used with a pay frequency. This data field is not available for an IN_PROGRESS worker.',
				),
			standardOvertime: z
				.string()
				.optional()
				.describe(
					'Default over time hours that this rate is used with a pay frequency. This data field is not available for an IN_PROGRESS worker.',
				),
			default: z
				.boolean()
				.optional()
				.describe(
					'If this rate is the default one to apply on the worker. This data field is not available for an IN_PROGRESS worker and is considered RATE_1.',
				),
			effectiveDate: z
				.string()
				.optional()
				.describe(
					'The date when the pay rate becomes effective for the worker (can be used only in POST/PATCH for an active worker).',
				),
		}),
	}),
	'payRates.update': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		rateId: segment.describe('The id of a single workers compensation rate.'),
		body: z
			.strictObject({
				startDate: moment
					.optional()
					.describe('The date when the pay rate is going to begin.'),
				rateNumber: z
					.string()
					.optional()
					.describe(
						'The number of the rate. A worker can have up to 25 different rates.',
					),
				rateType: z
					.enum([
						'ANNUAL_SALARY',
						'PER_PAY_PERIOD_SALARY',
						'PIECEWORK_RATE',
						'DAILY_RATE',
						'HOURLY_RATE',
					])
					.optional()
					.describe('Type of rate.'),
				description: z
					.string()
					.optional()
					.describe(
						'Describes the rate for the worker. A maximum of 30 characters is allowed.',
					),
				amount: z
					.string()
					.optional()
					.describe('The currency amount which this rate is applied.'),
				standardHours: z
					.string()
					.optional()
					.describe(
						'Default standard hours that this rate is used with a pay frequency. This data field is not available for an IN_PROGRESS worker.',
					),
				standardOvertime: z
					.string()
					.optional()
					.describe(
						'Default over time hours that this rate is used with a pay frequency. This data field is not available for an IN_PROGRESS worker.',
					),
				default: z
					.boolean()
					.optional()
					.describe(
						'If this rate is the default one to apply on the worker. This data field is not available for an IN_PROGRESS worker and is considered RATE_1.',
					),
				effectiveDate: z
					.string()
					.optional()
					.describe(
						'The date when the pay rate becomes effective for the worker (can be used only in POST/PATCH for an active worker).',
					),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Give at least one field',
			),
	}),
	'payRates.delete': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		rateId: segment.describe('The id of a single workers compensation rate.'),
	}),
	'payRates.getCompensation': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		asof: z
			.string()
			.optional()
			.describe(
				'Returns worker compensation as of the date used in the request',
			),
	}),
	'payRates.getStandards': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
	}),
	'workerPayComponents.list': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		effectonpay: z
			.string()
			.optional()
			.describe(
				'What the effect on pay will be (REDUCTION OR ADDITION), currently only reductions are available.',
			),
		asof: z
			.string()
			.optional()
			.describe(
				'Returns all pay components as of the date used in the request',
			),
		name: z
			.string()
			.optional()
			.describe('The name of a pay component that a workers has.'),
		componentid: z
			.string()
			.optional()
			.describe('The unique identifier of the pay component.'),
		classificationtype: z
			.string()
			.optional()
			.describe(
				'The classification type of a pay component that a worker has. (such as "DEDUCTION", or "REGULAR",)',
			),
	}),
	'workerPayComponents.get': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		workerComponentId: segment.describe(
			'The id of a single pay component that a "Active" worker has.',
		),
		asof: z
			.string()
			.optional()
			.describe('Returns pay component as of the date used in the request'),
	}),
	'workerPayComponents.create': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		body: z.strictObject({
			componentId: identifier.describe(
				'The unique identifier of the pay component. This data field cannot be PATCHED.',
			),
			name: z
				.string()
				.optional()
				.describe(
					'Name of the pay component. This data field will be populated automatically based on componentId.',
				),
			calculationType: z
				.enum([
					'FLAT_DOLLAR_AMOUNT',
					'PERCENTAGE',
					'RATE_X_UNITS',
					'RATE_X_HOURS',
				])
				.optional()
				.describe(
					'The type of calculation that will be applied for the pay component . FLAT_DOLLAR_AMOUNT: This is used for a specific dollar amount. RATE_X_UNITS: This is used for apply the rate against units and will need a calculationBaseId to specify what to apply against.',
				),
			calculationBaseId: identifier
				.optional()
				.describe(
					'This is required if you are not using a FLAT_DOLLAR_AMOUNT Calculation Type.',
				),
			value: z
				.number()
				.describe(
					'This is used to specify the value that is used against the calculationType.',
				),
			startDate: moment.describe(
				'Date which this pay component will start to be applied during the payruns. This is an optional field that default to current datetime if not provided. This cannot be backdated but can be added to start in the future.',
			),
			effectiveDate: moment
				.optional()
				.describe('Date which this pay component has started for the worker.'),
			endDate: moment
				.optional()
				.describe('Date which this pay component has ended for the worker.'),
			checkLimit: inCheckLimitResource.optional(),
			frequency: inPayComponentFrequencyTypeResource1
				.optional()
				.describe('Worker pay frequency'),
		}),
	}),
	'workerPayComponents.update': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		workerComponentId: segment.describe(
			'The id of a single pay component that a workers has.',
		),
		body: z
			.strictObject({
				name: z
					.string()
					.optional()
					.describe(
						'Name of the pay component. This data field will be populated automatically based on componentId.',
					),
				calculationType: z
					.enum([
						'FLAT_DOLLAR_AMOUNT',
						'PERCENTAGE',
						'RATE_X_UNITS',
						'RATE_X_HOURS',
					])
					.optional()
					.describe(
						'The type of calculation that will be applied for the pay component . FLAT_DOLLAR_AMOUNT: This is used for a specific dollar amount. RATE_X_UNITS: This is used for apply the rate against units and will need a calculationBaseId to specify what to apply against.',
					),
				calculationBaseId: identifier
					.optional()
					.describe(
						'This is required if you are not using a FLAT_DOLLAR_AMOUNT Calculation Type.',
					),
				value: z
					.number()
					.optional()
					.describe(
						'This is used to specify the value that is used against the calculationType.',
					),
				startDate: moment
					.optional()
					.describe(
						'Date which this pay component will start to be applied during the payruns. This is an optional field that default to current datetime if not provided. This cannot be backdated but can be added to start in the future.',
					),
				effectiveDate: moment
					.optional()
					.describe(
						'Date which this pay component has started for the worker.',
					),
				endDate: moment
					.optional()
					.describe('Date which this pay component has ended for the worker.'),
				checkLimit: inCheckLimitResource.optional(),
				frequency: inPayComponentFrequencyTypeResource1
					.optional()
					.describe('Worker pay frequency'),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Give at least one field',
			),
	}),
	'workerPayComponents.updateMany': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		body: z
			.array(
				z.strictObject({
					workerComponentId: identifier.describe(
						'The id of a single pay component that a workers has.',
					),
					name: z
						.string()
						.optional()
						.describe(
							'Name of the pay component. This data field will be populated automatically based on componentId.',
						),
					calculationType: z
						.enum([
							'FLAT_DOLLAR_AMOUNT',
							'PERCENTAGE',
							'RATE_X_UNITS',
							'RATE_X_HOURS',
						])
						.optional()
						.describe(
							'The type of calculation that will be applied for the pay component . FLAT_DOLLAR_AMOUNT: This is used for a specific dollar amount. RATE_X_UNITS: This is used for apply the rate against units and will need a calculationBaseId to specify what to apply against.',
						),
					calculationBaseId: identifier
						.optional()
						.describe(
							'This is required if you are not using a FLAT_DOLLAR_AMOUNT Calculation Type.',
						),
					value: z
						.number()
						.optional()
						.describe(
							'This is used to specify the value that is used against the calculationType.',
						),
					startDate: moment
						.optional()
						.describe(
							'Date which this pay component will start to be applied during the payruns. This is an optional field that default to current datetime if not provided. This cannot be backdated but can be added to start in the future.',
						),
					effectiveDate: moment
						.optional()
						.describe(
							'Date which this pay component has started for the worker.',
						),
					endDate: moment
						.optional()
						.describe(
							'Date which this pay component has ended for the worker.',
						),
					checkLimit: inCheckLimitResource.optional(),
					frequency: inPayComponentFrequencyTypeResource1
						.optional()
						.describe('Worker pay frequency'),
				}),
			)
			.min(1),
	}),
	'workerPayComponents.delete': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		workerComponentId: segment.describe(
			'The id of a single pay component that a workers has.',
		),
	}),
	'directDeposits.list': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		effectivitydate: z.string().optional().describe('The effectivity date.'),
		asof: z
			.string()
			.optional()
			.describe(
				'Returns all direct deposits as of the date used in the request',
			),
	}),
	'directDeposits.get': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		directDepositId: segment.describe(
			'The id assigned to the direct deposit for this worker.',
		),
		effectivitydate: z.string().optional().describe('The effectivity date.'),
	}),
	'directDeposits.create': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		body: z.strictObject({
			startDate: moment
				.optional()
				.describe(
					'The date that this direct deposit will be applied to future pay periods. This data field cannot be PATCHED.',
				),
			paymentType: z
				.enum(['FLAT_DOLLAR_AMOUNT', 'PERCENTAGE', 'REMAINDER'])
				.describe('A type of payment for the direct deposit.'),
			accountType: z
				.enum(['CHECKING', 'SAVINGS'])
				.describe(
					'Financial institutions account type. This data field cannot be PATCHED.',
				),
			value: z
				.union([z.number(), z.string()])
				.optional()
				.describe('The amount to be applied to this direct deposit.'),
			routingNumber: z
				.string()
				.regex(/^\d{9}$/)
				.describe(
					'The financial institutions routing number.This data field cannot be PATCHED.',
				),
			accountNumber: z
				.string()
				.regex(/^[0-9A-Za-z -]{1,34}$/)
				.describe(
					'The financial institutions account number.This data field cannot be PATCHED.',
				),
			priority: z
				.string()
				.optional()
				.describe(
					'The priority order for which the direct deposits will be performed in. When a new direct deposit is added the priority will be assigned. The priority can be modified only by swapping with a different direct deposit using the bulk PATCH.',
				),
			nickname: z
				.string()
				.optional()
				.describe('The nickname for the direct deposit.'),
		}),
	}),
	'directDeposits.update': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		directDepositId: segment.describe(
			'The id assigned to the direct deposit for this worker.',
		),
		effectivitydate: z
			.string()
			.optional()
			.describe(
				'The effectivity date. Cannot be used with Content Type "application/json-patch+json"',
			),
		body: z
			.strictObject({
				paymentType: z
					.enum(['FLAT_DOLLAR_AMOUNT', 'PERCENTAGE', 'REMAINDER'])
					.optional()
					.describe('A type of payment for the direct deposit.'),
				value: z
					.union([z.number(), z.string()])
					.optional()
					.describe('The amount to be applied to this direct deposit.'),
				nickname: z
					.string()
					.optional()
					.describe('The nickname for the direct deposit.'),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Give at least one field',
			),
	}),
	'directDeposits.updateMany': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		effectivitydate: z.string().optional().describe('The effectivity date.'),
		body: z
			.array(
				z.strictObject({
					directDepositId: identifier.describe(
						'The ID for the direct deposit item.',
					),
					paymentType: z
						.enum(['FLAT_DOLLAR_AMOUNT', 'PERCENTAGE', 'REMAINDER'])
						.optional()
						.describe('A type of payment for the direct deposit.'),
					value: z
						.union([z.number(), z.string()])
						.optional()
						.describe('The amount to be applied to this direct deposit.'),
					priority: z
						.string()
						.optional()
						.describe(
							'The priority order for which the direct deposits will be performed in. When a new direct deposit is added the priority will be assigned. The priority can be modified only by swapping with a different direct deposit using the bulk PATCH.',
						),
					nickname: z
						.string()
						.optional()
						.describe('The nickname for the direct deposit.'),
				}),
			)
			.min(1),
	}),
	'directDeposits.delete': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		directDepositId: segment.describe(
			'The id assigned to the direct deposit for this worker.',
		),
		effectivitydate: z.string().optional().describe('The effectivity date.'),
	}),
	'federalTax.get': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
	}),
	'federalTax.update': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		body: z
			.strictObject({
				taxId: identifier
					.optional()
					.describe('The ID for the federal tax item.'),
				filingStatus: z
					.enum([
						'SINGLE_OR_MARRIED_FILING_SEPARATELY',
						'MARRIED_FILING_JOINTLY',
						'HEAD_OF_HOUSEHOLD',
					])
					.optional()
					.describe('Filing status.'),
				multipleJobs: z
					.union([z.boolean(), z.string()])
					.optional()
					.describe('See federal W-4 instructions.'),
				dependentsAmount: z
					.string()
					.optional()
					.describe('See federal W-4 instructions.'),
				otherIncome: z
					.string()
					.optional()
					.describe('See federal W-4 instructions.'),
				deductionsAmount: z
					.string()
					.optional()
					.describe('See federal W-4 instructions.'),
				taxesWithheld: z
					.union([z.boolean(), z.string()])
					.optional()
					.describe(
						'Should federal taxes be withheld: true means federal taxes are withheld, false means federal taxes are NOT withheld. Earnings will still be reported to state and federal agencies.',
					),
				extraWithholdingAmount: z
					.string()
					.optional()
					.describe(
						'See federal W-4 instructions. Can be used with extraWithholdingPercentage or overrideWithholdingPercentage. Cannot be used with overrideWithholdingAmount. If extraWithholdingAmount is entered, existing overrideWithholdingAmount data will be removed.',
					),
				overrideWithholdingAmount: z
					.string()
					.optional()
					.describe(
						'See federal W-4 instructions. Cannot be used with extraWithholdingAmount, extraWithholdingPercentage, or overrideWithholdingPercentage. If entered, existing extraWithholdingAmount, extraWithholdingPercentage, and overrideWithholdingPercentage data will be removed.',
					),
				extraWithholdingPercentage: z
					.string()
					.optional()
					.describe(
						'See federal W-4 instructions. Can be used with extraWithholdingAmount. Cannot be used with overrideWithholdingAmount or overrideWithholdingPercentage. If entered, existing overrideWithholdingAmount and overrideWithholdingPercentage data will be removed.',
					),
				overrideWithholdingPercentage: z
					.string()
					.optional()
					.describe(
						'See federal W-4 instructions. Can be used with extraWithholdingAmount. Cannot be used with overrideWithholdingAmount or extraWithholdingPercentage. If entered, existing overrideWithholdingAmount and extraWithholdingPercentage data will be removed.',
					),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Give at least one field',
			),
	}),
	'stateTaxes.list': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
	}),
	'checks.listForCompany': z.strictObject({
		companyId: segment.describe('ID associated with desired company.'),
		payperiodid: z
			.string()
			.describe(
				'The id assigned to the pay period that the check will be within.',
			),
		offset: z
			.number()
			.int()
			.optional()
			.describe(
				'The zero based offset of the next page of data to be presented.',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'The maximum number of elements to be returned in a page transition.',
			),
		filterbyuserid: z.boolean().optional().describe('Filter by User Id.'),
	}),
	'checks.listForWorker': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		payperiodid: z
			.string()
			.describe(
				'The id assigned to the pay period that the check will be within.',
			),
		filterbyuserid: z.boolean().optional().describe('Filter by User Id.'),
	}),
	'checks.get': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		externalCheckId: segment,
	}),
	'checks.createForWorker': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		body: z.strictObject({
			payPeriodId: identifier.describe('The id for the unprocessed payperiod.'),
			checkCorrelationId: identifier
				.optional()
				.describe(
					'Id that you define which is used for error handling/responses. This is not required when sending a single check.',
				),
			blockAutoDistribution: z
				.boolean()
				.optional()
				.describe(
					'This is used optionally for blocking the auto distribution of the earnings on the workers if they are setup for auto distribution.',
				),
			earnings: z
				.array(inPayComponentResource1)
				.describe(
					'The earnings to apply to the check.Each earning needs to define as one of the following:1 .payHours: Will use the default hourly rate defined on the worker to apply the hours against. 2. 3. 4. 5. 6. 7.',
				),
			deductions: z
				.array(inPayComponentResource1)
				.optional()
				.describe('Deduction pay components on the check.'),
			informational: z
				.array(inPayComponentResource1)
				.optional()
				.describe('Informational pay components on the check.'),
			taxes: z
				.array(inPayComponentResource1)
				.optional()
				.describe('Tax pay components on the check.'),
		}),
	}),
	'checks.createForCompany': z.strictObject({
		companyId: segment.describe('ID associated with desired company.'),
		body: z
			.array(
				z.strictObject({
					workerId: identifier.describe('The id assigned to the worker.'),
					payPeriodId: identifier.describe(
						'The id for the unprocessed payperiod.',
					),
					checkCorrelationId: identifier
						.optional()
						.describe(
							'Id that you define which is used for error handling/responses. This is not required when sending a single check.',
						),
					blockAutoDistribution: z
						.boolean()
						.optional()
						.describe(
							'This is used optionally for blocking the auto distribution of the earnings on the workers if they are setup for auto distribution.',
						),
					earnings: z
						.array(z.union([inPayComponentResource, z.array(z.json())]))
						.describe(
							'The earnings to apply to the check.Each earning needs to define as one of the following:1 .payHours: Will use the default hourly rate defined on the worker to apply the hours against. 2. 3. 4. 5. 6. 7.',
						),
					deductions: z
						.array(z.union([inPayComponentResource, z.array(z.json())]))
						.optional()
						.describe('Deduction pay components on the check.'),
					informational: z
						.array(z.union([inPayComponentResource, z.array(z.json())]))
						.optional()
						.describe('Informational pay components on the check.'),
					taxes: z
						.array(z.union([inPayComponentResource, z.array(z.json())]))
						.optional()
						.describe('Tax pay components on the check.'),
				}),
			)
			.min(1)
			.superRefine((v, c) => {
				if (v.length > 1 && v.some((x) => x.checkCorrelationId === undefined))
					c.addIssue({
						code: 'custom',
						path: ['checkCorrelationId'],
						message: 'Needed when there are several',
					});
			}),
	}),
	'checks.delete': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		externalCheckId: segment,
	}),
	'checks.deleteAllFromApp': z.strictObject({
		payperiodid: identifier.describe('ID of the pay period.'),
	}),
	'checks.addComponent': z.strictObject({
		checkId: segment.describe('ID associated with desired check.'),
		body: z.strictObject({
			componentId: identifier.describe(
				"The identifier of the pay component to add to the check. An overtime pay component can't be placed on a worker that is OT exempt.",
			),
			name: z
				.string()
				.optional()
				.describe('The name given to the pay component'),
			classificationType: z
				.string()
				.optional()
				.describe('The category that this component falls into.'),
			effectOnPay: z
				.enum([
					'ADDITION',
					'ADDITION_WITH_IN_OUT',
					'EMPLOYER_INFORMATIONAL',
					'REDUCTION',
				])
				.optional()
				.describe(
					'The effect that the pay component will have on the check amount.',
				),
			jobId: identifier
				.optional()
				.describe(
					'This is used optionally for overriding a job when it needs to be different then the workers default. This option is only available when the client has job costing.',
				),
			laborAssignmentId: identifier
				.optional()
				.describe(
					'This is used optionally for overriding a labor assignment when it needs to be different then the workers assignment distribution. This option is only available when the client has labor assignment.',
				),
			payRateId: identifier
				.optional()
				.describe('The rate identifier for the workers compensation'),
			payRate: z
				.string()
				.optional()
				.describe(
					'The rate amount that will be applied for this component. Used in conjunction with Hours or Units.',
				),
			payHours: z
				.string()
				.optional()
				.describe(
					'The number of hours that will be applied for this component. Used in conjunction with rate.',
				),
			payUnits: z
				.string()
				.optional()
				.describe(
					'The number of units that will be applied for this component. Used in conjunction with rate.',
				),
			payAmount: z
				.string()
				.optional()
				.describe(
					'The flat amount to be applied for this component. Not used with Rate, Hours, or Units.',
				),
			memoed: z
				.boolean()
				.optional()
				.describe(
					'This is used optionally for memoing the payHours or payUnits so that they are informational when using a payAmount.',
				),
			lineDate: moment
				.optional()
				.describe(
					'This is used optionally for specifying a date that the pay component was generated on.',
				),
		}),
	}),
	'checks.updateComponent': z.strictObject({
		checkId: segment.describe('ID associated with desired check.'),
		checkComponentId: segment.describe(
			'ID associated with an Earning of this check',
		),
		body: z
			.strictObject({
				componentId: identifier
					.optional()
					.describe(
						"The identifier of the pay component to add to the check. An overtime pay component can't be placed on a worker that is OT exempt.",
					),
				name: z
					.string()
					.optional()
					.describe('The name given to the pay component'),
				classificationType: z
					.string()
					.optional()
					.describe('The category that this component falls into.'),
				effectOnPay: z
					.enum([
						'ADDITION',
						'ADDITION_WITH_IN_OUT',
						'EMPLOYER_INFORMATIONAL',
						'REDUCTION',
					])
					.optional()
					.describe(
						'The effect that the pay component will have on the check amount.',
					),
				jobId: identifier
					.optional()
					.describe(
						'This is used optionally for overriding a job when it needs to be different then the workers default. This option is only available when the client has job costing.',
					),
				laborAssignmentId: identifier
					.optional()
					.describe(
						'This is used optionally for overriding a labor assignment when it needs to be different then the workers assignment distribution. This option is only available when the client has labor assignment.',
					),
				payRateId: identifier
					.optional()
					.describe('The rate identifier for the workers compensation'),
				payRate: z
					.string()
					.optional()
					.describe(
						'The rate amount that will be applied for this component. Used in conjunction with Hours or Units.',
					),
				payHours: z
					.string()
					.optional()
					.describe(
						'The number of hours that will be applied for this component. Used in conjunction with rate.',
					),
				payUnits: z
					.string()
					.optional()
					.describe(
						'The number of units that will be applied for this component. Used in conjunction with rate.',
					),
				payAmount: z
					.string()
					.optional()
					.describe(
						'The flat amount to be applied for this component. Not used with Rate, Hours, or Units.',
					),
				memoed: z
					.boolean()
					.optional()
					.describe(
						'This is used optionally for memoing the payHours or payUnits so that they are informational when using a payAmount.',
					),
				lineDate: moment
					.optional()
					.describe(
						'This is used optionally for specifying a date that the pay component was generated on.',
					),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Give at least one field',
			),
	}),
	'checks.removeComponent': z.strictObject({
		checkId: segment.describe('ID associated with desired check.'),
		checkComponentId: segment.describe(
			'ID associated with an Earning of this check',
		),
	}),
	'documents.list': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
	}),
	'documents.delete': z.strictObject({
		workerId: segment.describe('ID associated with desired worker.'),
		documentId: segment.describe('ID associated with the document.'),
	}),
	'stateTaxes.add': z.strictObject({
		workerId: segment,
		body: z
			.strictObject({
				countrySubdivisionCode: z
					.string()
					.regex(/^[A-Z]{2}$/)
					.describe('The state, such as NY.'),
				taxStatusType: z
					.string()
					.min(1)
					.describe('Such as WITHHOLD or EXEMPT.'),
				stateAllocationPercent: z
					.number()
					.min(0)
					.max(100)
					.describe('Share of the pay that is taxed there, in percent.'),
				isResidentState: z.boolean(),
				filingStatusType: z.string().min(1).optional(),
				additionalAmount: z
					.number()
					.min(0)
					.optional()
					.describe('In US dollars for each check.'),
				additionalPercent: z.number().min(0).max(100).optional(),
				flatDollarOverride: z
					.number()
					.min(0)
					.optional()
					.describe('In US dollars. Withheld in place of the calculated tax.'),
				overridePercent: z
					.number()
					.min(0)
					.max(100)
					.optional()
					.describe('Withheld in place of the calculated tax.'),
			})
			.transform((v) => ({ ...v, regulationType: 'INCOME_TAX' as const })),
	}),
	'stateTaxes.update': z.strictObject({
		workerId: segment,
		workerTaxId: segment.describe('From stateTaxes.list.'),
		body: z
			.strictObject({
				taxStatusType: z
					.string()
					.min(1)
					.optional()
					.describe('Such as WITHHOLD or EXEMPT.'),
				stateAllocationPercent: z
					.number()
					.min(0)
					.max(100)
					.optional()
					.describe('Share of the pay that is taxed there, in percent.'),
				isResidentState: z.boolean().optional(),
				filingStatusType: z.string().min(1).optional(),
				additionalAmount: z
					.number()
					.min(0)
					.optional()
					.describe('In US dollars for each check.'),
				additionalPercent: z.number().min(0).max(100).optional(),
				flatDollarOverride: z
					.number()
					.min(0)
					.optional()
					.describe('In US dollars. Withheld in place of the calculated tax.'),
				overridePercent: z
					.number()
					.min(0)
					.max(100)
					.optional()
					.describe('Withheld in place of the calculated tax.'),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Give at least one field',
			),
	}),
};
export const paychexEndpointOutputSchemas = {
	'companies.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outCompanyResource, z.array(z.json())]).nullish(),
	}),
	'companies.get': z.looseObject({
		content: z.union([outCompanyResource, z.array(z.json())]).nullish(),
	}),
	'jobs.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outJobResource, z.array(z.json())]).nullish(),
	}),
	'jobTitles.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outJobTitleResource, z.array(z.json())]).nullish(),
	}),
	'laborAssignments.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outLaborAssignmentResource, z.array(z.json())]).nullish(),
	}),
	'locations.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outLocationResource, z.array(z.json())]).nullish(),
	}),
	'organizations.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outOrganizationResource, z.array(z.json())]).nullish(),
	}),
	'workerStatuses.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outWorkerStatus, z.array(z.json())]).nullish(),
	}),
	'jobs.get': z.looseObject({
		content: z.union([outJobResource, z.array(z.json())]).nullish(),
	}),
	'jobTitles.get': z.looseObject({
		content: z.union([outJobTitleResource, z.array(z.json())]).nullish(),
	}),
	'laborAssignments.get': z.looseObject({
		content: z.union([outLaborAssignmentResource, z.array(z.json())]).nullish(),
	}),
	'locations.get': z.looseObject({
		content: z.union([outLocationResource, z.array(z.json())]).nullish(),
	}),
	'organizations.get': z.looseObject({
		content: z.union([outOrganizationResource, z.array(z.json())]).nullish(),
	}),
	'workerStatuses.get': z.looseObject({
		content: z.union([outWorkerStatus, z.array(z.json())]).nullish(),
	}),
	'jobs.create': z.looseObject({
		content: z.union([outJobResource, z.array(z.json())]).nullish(),
	}),
	'jobs.update': z.looseObject({
		content: z.union([outJobResource, z.array(z.json())]).nullish(),
	}),
	'jobs.getSegments': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z
			.union([outJobSegmentsConfigResource, z.array(z.json())])
			.nullish(),
	}),
	'companies.listStateTaxes': z.looseObject({
		content: z.union([outClientStateTaxResource, z.array(z.json())]).nullish(),
	}),
	'companies.listEmploymentTypes': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z
			.union([outCustomEmploymentTypeResource, z.array(z.json())])
			.nullish(),
	}),
	'companies.listContactTypes': z.looseObject({
		content: z.union([outContactTypeResource, z.array(z.json())]).nullish(),
	}),
	'companies.listDocumentCategories': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z
			.union([outDocumentCategoryResource, z.array(z.json())])
			.nullish(),
	}),
	'payPeriods.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outPayPeriodResource, z.array(z.json())]).nullish(),
	}),
	'payPeriods.get': z.looseObject({
		content: z.union([outPayPeriodResource, z.array(z.json())]).nullish(),
	}),
	'payPeriods.listFrequencies': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z
			.union([outFrequencyCombinationUnitResource, z.array(z.json())])
			.nullish(),
	}),
	'companyPayComponents.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outPayComponentResource, z.array(z.json())]).nullish(),
	}),
	'companyPayComponents.get': z.looseObject({
		content: z.union([outPayComponentResource, z.array(z.json())]).nullish(),
	}),
	'companyPayComponents.listCalculationBases': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outCalculationBase, z.array(z.json())]).nullish(),
	}),
	'customFields.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outCustomFieldsResource, z.array(z.json())]).nullish(),
	}),
	'customFields.get': z.looseObject({
		content: z.union([outCustomFieldsResource, z.array(z.json())]).nullish(),
	}),
	'customFields.create': z.looseObject({
		content: z.union([outCustomFieldsResource, z.array(z.json())]).nullish(),
	}),
	'customFields.update': z.looseObject({
		content: z.union([outCustomFieldsResource, z.array(z.json())]).nullish(),
	}),
	'customFields.delete': z.null(),
	'customFieldCategories.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z
			.union([outCustomFieldsCategoryResource, z.array(z.json())])
			.nullish(),
	}),
	'customFieldCategories.get': z.looseObject({
		content: z
			.union([outCustomFieldsCategoryResource, z.array(z.json())])
			.nullish(),
	}),
	'customFieldCategories.create': z.looseObject({
		content: z
			.union([outCustomFieldsCategoryResource, z.array(z.json())])
			.nullish(),
	}),
	'customFieldCategories.update': z.looseObject({
		content: z
			.union([outCustomFieldsCategoryResource, z.array(z.json())])
			.nullish(),
	}),
	'customFieldCategories.delete': z.null(),
	'workers.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outWorkerResource, z.array(z.json())]).nullish(),
	}),
	'workers.get': z.looseObject({
		content: z.union([outWorkerResourceV2, z.array(z.json())]).nullish(),
	}),
	'workers.listStatuses': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outStatus1, z.array(z.json())]).nullish(),
	}),
	'workers.create': z.looseObject({
		content: z.union([outWorkerResource, z.array(z.json())]).nullish(),
	}),
	'workers.update': z.looseObject({
		content: z.union([outWorkerResourceV2, z.array(z.json())]).nullish(),
	}),
	'workers.setStatus': z.looseObject({
		content: z.union([outWorkerResourceV2, z.array(z.json())]).nullish(),
	}),
	'workers.deleteInProgress': z.null(),
	'workers.getI9Status': z.looseObject({
		content: z.union([outI9StatusResource, z.array(z.json())]).nullish(),
	}),
	'workers.listTimeOff': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outTimeOffResource, z.array(z.json())]).nullish(),
	}),
	'workers.listAssignmentDistributions': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z
			.union([outWorkerAssignmentDistributionsResource, z.array(z.json())])
			.nullish(),
	}),
	'communications.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outCommunicationResource1, z.array(z.json())]).nullish(),
	}),
	'communications.get': z.looseObject({
		content: z.union([outCommunicationResource1, z.array(z.json())]).nullish(),
	}),
	'communications.create': z.looseObject({
		content: z.union([outCommunicationResource1, z.array(z.json())]).nullish(),
	}),
	'communications.update': z.looseObject({
		content: z.union([outCommunicationResource1, z.array(z.json())]).nullish(),
	}),
	'communications.delete': z.looseObject({
		content: z.union([outCommunicationResource1, z.array(z.json())]).nullish(),
	}),
	'contacts.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outWorkerContactResource, z.array(z.json())]).nullish(),
	}),
	'contacts.get': z.looseObject({
		content: z.union([outWorkerContactResource, z.array(z.json())]).nullish(),
	}),
	'contacts.create': z.looseObject({
		content: z.union([outWorkerContactResource, z.array(z.json())]).nullish(),
	}),
	'contacts.update': z.looseObject({
		content: z.union([outWorkerContactResource, z.array(z.json())]).nullish(),
	}),
	'contacts.delete': z.null(),
	'workerCustomFields.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z
			.union([outWorkerCustomFieldsResource, z.array(z.json())])
			.nullish(),
	}),
	'workerCustomFields.get': z.looseObject({
		content: z
			.union([outWorkerCustomFieldsResource, z.array(z.json())])
			.nullish(),
	}),
	'workerCustomFields.create': z.looseObject({
		content: z
			.union([outWorkerCustomFieldsResource, z.array(z.json())])
			.nullish(),
	}),
	'workerCustomFields.update': z.looseObject({
		content: z
			.union([outWorkerCustomFieldsResource, z.array(z.json())])
			.nullish(),
	}),
	'workerCustomFields.delete': z.null(),
	'payRates.list': z.looseObject({
		content: z.union([outPayRateResource, z.array(z.json())]).nullish(),
	}),
	'payRates.get': z.looseObject({
		content: z.union([outPayRateResource, z.array(z.json())]).nullish(),
	}),
	'payRates.create': z.looseObject({
		content: z.union([outPayRateResource, z.array(z.json())]).nullish(),
	}),
	'payRates.update': z.looseObject({
		content: z.union([outPayRateResource, z.array(z.json())]).nullish(),
	}),
	'payRates.delete': z.null(),
	'payRates.getCompensation': z.looseObject({
		content: z.union([outCollectionResource, z.array(z.json())]).nullish(),
	}),
	'payRates.getStandards': z.looseObject({
		content: z.union([outPayStandardResource, z.array(z.json())]).nullish(),
	}),
	'workerPayComponents.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outRecurringResource, z.array(z.json())]).nullish(),
	}),
	'workerPayComponents.get': z.looseObject({
		content: z.union([outRecurringResource, z.array(z.json())]).nullish(),
	}),
	'workerPayComponents.create': z.looseObject({
		content: z.union([outRecurringResource, z.array(z.json())]).nullish(),
	}),
	'workerPayComponents.update': z.looseObject({
		content: z.union([outRecurringResource, z.array(z.json())]).nullish(),
	}),
	'workerPayComponents.updateMany': z.looseObject({
		content: z.union([outRecurringResource, z.array(z.json())]).nullish(),
	}),
	'workerPayComponents.delete': z.null(),
	'directDeposits.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outDirectDepositResourceV2, z.array(z.json())]).nullish(),
	}),
	'directDeposits.get': z.looseObject({
		content: z.union([outDirectDepositResourceV2, z.array(z.json())]).nullish(),
	}),
	'directDeposits.create': z.looseObject({
		content: z.union([outDirectDepositResourceV2, z.array(z.json())]).nullish(),
	}),
	'directDeposits.update': z.looseObject({
		content: z.union([outDirectDepositResourceV2, z.array(z.json())]).nullish(),
	}),
	'directDeposits.updateMany': z.looseObject({
		content: z.union([outDirectDepositResourceV2, z.array(z.json())]).nullish(),
	}),
	'directDeposits.delete': z.null(),
	'federalTax.get': z.looseObject({
		content: z
			.union([outWorkerFederalTaxResource, z.array(z.json())])
			.nullish(),
	}),
	'federalTax.update': z.looseObject({
		content: z
			.union([outWorkerFederalTaxResource, z.array(z.json())])
			.nullish(),
	}),
	'stateTaxes.list': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outStateTaxResponse, z.array(z.json())]).nullish(),
	}),
	'checks.listForCompany': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outCheckResourceInternal, z.array(z.json())]).nullish(),
	}),
	'checks.listForWorker': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outCheckResourceInternal1, z.array(z.json())]).nullish(),
	}),
	'checks.get': z.looseObject({
		content: z.union([outCheckResourceInternal1, z.array(z.json())]).nullish(),
	}),
	'checks.createForWorker': z.looseObject({
		content: z.union([outCheckResource1, z.array(z.json())]).nullish(),
	}),
	'checks.createForCompany': z.looseObject({
		content: z.union([outCheckResource, z.array(z.json())]).nullish(),
	}),
	'checks.delete': z.looseObject({
		content: z.union([outCheckResource1, z.array(z.json())]).nullish(),
	}),
	'checks.deleteAllFromApp': z.null(),
	'checks.addComponent': outCheckResource2,
	'checks.updateComponent': outPayComponentResource2,
	'checks.removeComponent': z.null(),
	'documents.list': z.looseObject({
		content: z
			.union([outDocumentManagementResource, z.array(z.json())])
			.nullish(),
	}),
	'documents.delete': z.null(),
	'stateTaxes.add': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outStateTaxResponse, z.array(z.json())]).nullish(),
	}),
	'stateTaxes.update': z.looseObject({
		metadata: outMetadataResource.nullish(),
		content: z.union([outStateTaxResponse, z.array(z.json())]).nullish(),
	}),
};
