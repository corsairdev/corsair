import { z } from 'zod';
import {
	checkRows,
	classificationRows,
	globalFilters,
	metricContainer,
	realtimeFilters,
	repairDates,
	repairs,
	span,
	usagePeriod,
} from './rules';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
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
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
const moment = z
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
const id = z.string().min(1);
const rsid = z
	.string()
	.regex(/^[\w.-]+$/)
	.describe('ID of the report suite, from reportSuites.list.');
const paging = {
	limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe('Results per page. Adobe returns 10 when left out.'),
	page: z.number().int().min(0).optional().describe('From 0.'),
};
const componentType = z.enum([
	'segment',
	'dashboard',
	'bookmark',
	'calculatedMetric',
	'project',
	'dateRange',
	'metric',
	'dimension',
	'virtualReportSuite',
	'scheduledJob',
	'alert',
	'classificationSet',
]);
const some = (v: object) => Object.values(v).some((x) => x !== undefined);
const need = 'Give at least one field';
// Definitions are trees of functions with no fixed shape. validate checks them.
const definition = z
	.record(z.string(), z.json())
	.refine((v) => Object.keys(v).length > 0)
	.describe(
		'The whole definition, as a get with expansion definition returns it.',
	);
const description = z.string().optional();
const components = z
	.array(z.strictObject({ componentType, componentId: id }))
	.min(1);
const accessLevel = z
	.enum(['Edit', 'Duplicate', 'View'])
	.optional()
	.describe(
		'What they may do with a project. Needed for one, because Adobe names no default.',
	);
const sharedTo = z.strictObject({
	accessLevel,
	shareToId: z
		.number()
		.int()
		.optional()
		.describe('ID of the user or group. Left out for all.'),
	shareToType: z.enum(['user', 'group', 'all']),
});
const known = (v: { shareToType: string; shareToId?: number }) =>
	(v.shareToType === 'all') === (v.shareToId === undefined);
const level = (type: string, shares: { accessLevel?: string }[]) =>
	type !== 'project' || shares.every((v) => v.accessLevel !== undefined);
const needsLevel = {
	path: ['accessLevel'],
	message: 'Needed for a project: Adobe names no default',
};
const who = {
	path: ['shareToId'],
	message: 'Needed for a user or a group, not for all',
};
const search = z.strictObject({
	clause: z
		.string()
		.optional()
		.describe("Such as ( CONTAINS 'home' ) AND ( NOT CONTAINS 'test' )."),
	itemIds: z.array(z.string()).optional(),
	excludeItemIds: z.array(z.string()).optional(),
	includeSearchTotal: z.boolean().optional(),
});
const row = z.looseObject({
	itemId: z.string().nullish(),
	value: z.string().nullish(),
	data: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
});
// Totals of a report, one value for each column.
const totals = z.array(z.union([z.number(), z.string()]).nullable()).nullish();
const report = z
	.looseObject({
		rows: z
			.array(row)
			.nullish()
			.describe('Missing or empty when the report has no dimension.'),
		summaryData: z.looseObject({ totals, filteredTotals: totals }).nullish(),
		columns: z
			.looseObject({
				columnIds: z.array(z.string()).nullish(),
				columnErrors: z
					.array(
						z.looseObject({
							columnId: z.string().nullish(),
							errorCode: z.string().nullish(),
							errorDescription: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		note: z
			.string()
			.nullish()
			.describe('Says which columns are missing, if any.'),
		totalElements: z.number().nullish(),
		totalPages: z.number().nullish(),
		number: z.number().nullish().describe('Number of this page, from 0.'),
		lastPage: z.boolean().nullish(),
	})
	.refine((v) => v.rows || v.summaryData, {
		path: ['rows'],
		message: 'Neither rows nor totals',
	});
// The three states an answer to a changed list can have.
const done = z.looseObject({ result: z.string().nullish() });
const outSwaggerAnalyticsUser = z.looseObject({
	companyid: numeric.nullish(),
	loginId: reference.nullish(),
	login: z.string().nullish(),
	changePassword: z.boolean().nullish(),
	createDate: z.string().nullish(),
	disabled: z.boolean().nullish(),
	email: z.string().nullish(),
	firstName: z.string().nullish(),
	fullName: z.string().nullish(),
	imsUserId: reference.nullish(),
	lastName: z.string().nullish(),
	lastAccess: z.string().nullish(),
	phoneNumber: z.string().nullish(),
	tempLoginEnd: z.string().nullish(),
	title: z.string().nullish(),
});
const outSwaggerUsageLogDto = z.looseObject({
	dateCreated: z.string().nullish(),
	eventDescription: z.string().nullish(),
	ipAddress: z.string().nullish(),
	rsid: z.string().nullish(),
	eventType: z.string().nullish(),
	login: z.string().nullish(),
});
const outSwaggerResponsePageUsageLogDto = z.looseObject({
	content: z.array(outSwaggerUsageLogDto).nullish(),
	totalElements: numeric.nullish(),
	lastPage: z.boolean().nullish(),
	numberOfElements: numeric.nullish(),
	totalPages: numeric.nullish(),
	firstPage: z.boolean().nullish(),
	sort: z.string().nullish(),
	size: numeric.nullish(),
	number: numeric.nullish(),
});
const outSwaggerNoneSettings = z.looseObject({
	includeNoneByDefault: z.boolean().nullish(),
	noneChangeable: z.boolean().nullish(),
});
const outSwaggerTaggedComponent = z.looseObject({
	componentType: z.string().nullish(),
	componentId: reference.nullish(),
	tags: z.array(z.json()).nullish(),
});
const outSwaggerTag = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	components: z.array(outSwaggerTaggedComponent).nullish(),
});
const outSwaggerAnalyticsDimension = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	category: z.string().nullish(),
	categories: z.array(z.string()).nullish(),
	support: z.array(z.string()).nullish(),
	pathable: z.boolean().nullish(),
	parent: z.string().nullish(),
	extraTitleInfo: z.string().nullish(),
	segmentable: z.boolean().nullish(),
	reportable: z.array(z.string()).nullish(),
	description: z.string().nullish(),
	allowedForReporting: z.boolean().nullish(),
	attributionModel: z
		.record(z.string(), z.union([z.record(z.string(), z.json()), z.string()]))
		.nullish(),
	allocationType: z.string().nullish(),
	expirationType: z.string().nullish(),
	expirationCustomDays: numeric.nullish(),
	dataType: z.string().nullish(),
	bindingEvents: z.array(z.string()).nullish(),
	merchandisingSyntax: z.string().nullish(),
	ecomAllocationType: z.string().nullish(),
	noneSettings: outSwaggerNoneSettings.nullish(),
	tags: z.array(outSwaggerTag).nullish(),
});
const outSwaggerAnalyticsMetric = z.union([
	z.looseObject({
		id: reference.nullish(),
		title: z.string().nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		extraTitleInfo: z.string().nullish(),
		category: z.string().nullish(),
		categories: z.array(z.string()).nullish(),
		support: z.array(z.string()).nullish(),
		allocation: z.boolean().nullish(),
		precision: numeric.nullish(),
		calculated: z.boolean().nullish(),
		segmentable: z.boolean().nullish(),
		description: z.string().nullish(),
		polarity: z.string().nullish(),
		helpLink: z.string().nullish(),
		allowedForReporting: z.boolean().nullish(),
		tags: z.array(outSwaggerTag).nullish(),
	}),
	z.array(z.json()),
]);
const outSwaggerOwner = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	login: z.string().nullish(),
});
const outSwaggerSegmentCompatibility = z.looseObject({
	valid: z.boolean().nullish(),
	message: z.string().nullish(),
	validator_version: z.string().nullish(),
	supported_products: z.array(z.string()).nullish(),
	supported_schema: z.array(z.string()).nullish(),
	supported_features: z.array(z.string()).nullish(),
});
const outSwaggerAnalyticsSegmentResponseItem = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	rsid: z.string().nullish(),
	reportSuiteName: z.string().nullish(),
	owner: outSwaggerOwner.nullish(),
	definition: z.json().nullish(),
	compatibility: outSwaggerSegmentCompatibility.nullish(),
	definitionLastModified: z.string().nullish(),
	categories: z.array(z.string()).nullish(),
	siteTitle: z.string().nullish(),
	tags: z.array(outSwaggerTag).nullish(),
	modified: z.string().nullish(),
	created: z.string().nullish(),
});
const outSwaggerAnalyticsCalculatedMetric = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	rsid: z.string().nullish(),
	reportSuiteName: z.string().nullish(),
	owner: outSwaggerOwner.nullish(),
	polarity: z.string().nullish(),
	precision: numeric.nullish(),
	type: z.string().nullish(),
	definition: z.json().nullish(),
	categories: z.array(z.string()).nullish(),
	tags: z.array(outSwaggerTag).nullish(),
	siteTitle: z.string().nullish(),
	modified: z.string().nullish(),
	created: z.string().nullish(),
});
const outSwaggerCalcMetricFunction = z.looseObject({
	id: reference.nullish(),
	category: z.string().nullish(),
	persistable: z.boolean().nullish(),
	name: z.string().nullish(),
	namespace: z.string().nullish(),
	description: z.string().nullish(),
	exampleKey: z.string().nullish(),
	example: z.string().nullish(),
	definition: z.json().nullish(),
});
const outSwaggerAnalyticsProject = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	rsid: z.string().nullish(),
	reportSuiteName: z.string().nullish(),
	migratedIds: z.array(z.string()).nullish(),
	companyTemplate: z.boolean().nullish(),
	template: z.boolean().nullish(),
	type: z.string().nullish(),
	definition: z.json().nullish(),
	externalReferences: z.record(z.string(), z.array(z.string())).nullish(),
	accessLevel: z.string().nullish(),
	versionNotes: z.string().nullish(),
	tags: z.array(z.record(z.string(), z.json())).nullish(),
	shares: z.array(z.record(z.string(), z.json())).nullish(),
	approved: z.boolean().nullish(),
	favorite: z.boolean().nullish(),
	usageSummary: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
	complexity: z.record(z.string(), z.json()).nullish(),
	owner: outSwaggerOwner.nullish(),
	siteTitle: z.string().nullish(),
	modified: z.string().nullish(),
	created: z.string().nullish(),
});
const outSwaggerDeleteResponse = z.looseObject({
	result: z.string().nullish(),
	message: z.string().nullish(),
});
const outSwaggerProjectCompatibility = z.looseObject({
	valid: z.boolean().nullish(),
	validatorVersion: z.string().nullish(),
	message: z.string().nullish(),
});
const outSwaggerAlternateVariableNames = z.looseObject({
	name: z.string().nullish(),
	baseName: z.string().nullish(),
	curatedName: z.string().nullish(),
});
const outSwaggerExpandedDateRange = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	modified: z.string().nullish(),
	companyId: reference.nullish(),
	owner: z.record(z.string(), z.json()).nullish(),
	definition: z.json().nullish(),
	template: z.boolean().nullish(),
	createDate: z.string().nullish(),
	disabledDate: z.string().nullish(),
	alternateVariableNames: outSwaggerAlternateVariableNames.nullish(),
	curatedItem: z.boolean().nullish(),
	imsOrgId: reference.nullish(),
	systemUserOwned: z.boolean().nullish(),
	tags: z.array(z.record(z.string(), z.json())).nullish(),
	shares: z.array(z.record(z.string(), z.json())).nullish(),
	approved: z.boolean().nullish(),
	favorite: z.boolean().nullish(),
	usageSummary: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
});
const outSwaggerScopeMetric = z.looseObject({
	id: reference.nullish(),
	componentType: z.string().nullish(),
});
const outSwaggerScopeFilter = z.looseObject({
	id: reference.nullish(),
	operator: z.string().nullish(),
	dimensionType: z.string().nullish(),
	terms: z.array(z.string()).nullish(),
	componentType: z.string().nullish(),
});
const outSwaggerAnnotationScope = z.looseObject({
	metrics: z.array(outSwaggerScopeMetric).nullish(),
	filters: z.array(outSwaggerScopeFilter).nullish(),
});
const outSwaggerAnalyticsAnnotation = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	dateRange: z.string().nullish(),
	color: z.string().nullish(),
	applyToAllReports: z.boolean().nullish(),
	scope: outSwaggerAnnotationScope.nullish(),
	createdDate: z.string().nullish(),
	modifiedDate: z.string().nullish(),
	modifiedById: reference.nullish(),
	tags: z.array(z.record(z.string(), z.json())).nullish(),
	shares: z.array(z.record(z.string(), z.json())).nullish(),
	approved: z.boolean().nullish(),
	favorite: z.boolean().nullish(),
	usageSummary: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
	systemUserOwned: z.boolean().nullish(),
	owner: outSwaggerOwner.nullish(),
	companyId: reference.nullish(),
	reportSuiteName: z.string().nullish(),
	rsid: z.string().nullish(),
});
const outReportSuitesCalendarSettings = z.looseObject({
	rsid: z.string().nullish(),
	anchorDate: z.string().nullish(),
	type: z.string().nullish(),
});
const outReportSuitesSuite = z.union([
	z.looseObject({
		calendarType: outReportSuitesCalendarSettings.nullish(),
		rsid: z.string().nullish(),
		parentRsid: z.string().nullish(),
		name: z.string().nullish(),
		timezoneZoneinfo: z.string().nullish(),
		currency: z.string().nullish(),
		id: reference.nullish(),
	}),
	z.array(z.json()),
]);
const outReportSuitesTimezoneSettings = z.union([
	z.looseObject({
		currentTimezoneOffset: numeric.nullish(),
		name: z.string().nullish(),
		timezoneZoneinfo: z.string().nullish(),
		timezoneId: reference.nullish(),
	}),
	z.array(z.json()),
]);
const outMarketingChannelsAnalyticsMarketingChannel = z.looseObject({
	channelId: reference.nullish(),
	name: z.string().nullish(),
	enabled: z.boolean().nullish(),
	type: z.string().nullish(),
	color: z.string().nullish(),
	channelBreakdown: numeric.nullish(),
	overrideLastTouchChannel: z.boolean().nullish(),
});
const outMarketingChannelsMarketingChannelsForReportSuite = z.looseObject({
	rsid: z.string().nullish(),
	marketingChannels: z
		.array(outMarketingChannelsAnalyticsMarketingChannel)
		.nullish(),
});
const outReportSuitesCuratedComponent = z.looseObject({
	componentId: reference.nullish(),
	componentType: z.string().nullish(),
	curatedName: z.string().nullish(),
});
const outReportSuitesOwner = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	login: z.string().nullish(),
});
const outReportSuitesJsonNode = z.looseObject({
	valueNode: z.boolean().nullish(),
	floatingPointNumber: z.boolean().nullish(),
	containerNode: z.boolean().nullish(),
	missingNode: z.boolean().nullish(),
	pojo: z.boolean().nullish(),
	integralNumber: z.boolean().nullish(),
	short: z.boolean().nullish(),
	int: z.boolean().nullish(),
	long: z.boolean().nullish(),
	double: z.boolean().nullish(),
	bigDecimal: z.boolean().nullish(),
	bigInteger: z.boolean().nullish(),
	textual: z.boolean().nullish(),
	binary: z.boolean().nullish(),
	float: z.boolean().nullish(),
	nodeType: z.string().nullish(),
	boolean: z.boolean().nullish(),
	number: z.boolean().nullish(),
	object: z.boolean().nullish(),
	array: z.boolean().nullish(),
	null: z.boolean().nullish(),
});
const outReportSuitesVrsCompatibility = z.looseObject({
	valid: z.boolean().nullish(),
	validator_version: z.string().nullish(),
	message: z.string().nullish(),
	supported_products: z.array(z.string()).nullish(),
});
const outReportSuitesVirtualReportSuite = z.union([
	z.looseObject({
		internal: z.boolean().nullish(),
		dataSchema: z.string().nullish(),
		curatedComponents: z.array(outReportSuitesCuratedComponent).nullish(),
		backgroundSessionsEnabled: z.boolean().nullish(),
		timezone: numeric.nullish(),
		siteTitle: z.string().nullish(),
		description: z.string().nullish(),
		type: z.string().nullish(),
		parentRsid: z.string().nullish(),
		globalCompanyKey: z.string().nullish(),
		reportSuiteName: z.string().nullish(),
		isDeleted: z.boolean().nullish(),
		currentTimezoneOffset: numeric.nullish(),
		curationEnabled: z.boolean().nullish(),
		modified: z.string().nullish(),
		id: reference.nullish(),
		dataCurrentAsOf: z.string().nullish(),
		segmentList: z.array(z.string()).nullish(),
		owner: outReportSuitesOwner.nullish(),
		parentRsidName: z.string().nullish(),
		rsid: z.string().nullish(),
		name: z.string().nullish(),
		timezoneZoneinfo: z.string().nullish(),
		sessionDefinition: outReportSuitesJsonNode.nullish(),
		compatibility: outReportSuitesVrsCompatibility.nullish(),
	}),
	z.array(z.json()),
]);
const outReportSuitesDeleteResponse = z.looseObject({
	result: z.string().nullish(),
	message: z.string().nullish(),
});
const outSwaggerShare = z.looseObject({
	shareId: reference.nullish(),
	imsOrgId: reference.nullish(),
	shareToId: reference.nullish(),
	shareToImsId: reference.nullish(),
	shareToType: z.string().nullish(),
	shareFromImsId: reference.nullish(),
	componentType: z.string().nullish(),
	componentId: reference.nullish(),
	shareToDisplayName: z.string().nullish(),
	shareToLogin: z.string().nullish(),
	accessLevel: z.string().nullish(),
});
const outSwaggerSavedSharedComponent = z.looseObject({
	componentType: z.string().nullish(),
	componentId: reference.nullish(),
	shares: z.array(outSwaggerShare).nullish(),
});
const outSwaggerSharedToEntity = z.looseObject({
	shareToId: reference.nullish(),
	shareToImsId: reference.nullish(),
	shareToType: z.string().nullish(),
	accessLevel: z.string().nullish(),
});
const outSwaggerSharedComponent = z.union([
	z.looseObject({
		componentType: z.string().nullish(),
		componentId: reference.nullish(),
		shares: z.array(outSwaggerSharedToEntity).nullish(),
	}),
	z.array(z.json()),
]);
const outDataWarehouseTruncatedReportMetadata = z.looseObject({
	legacyReportID: numeric.nullish(),
	uuid: reference.nullish(),
	status: z.string().nullish(),
});
const outDataWarehouseTruncatedReportInfo = z.looseObject({
	metadata: outDataWarehouseTruncatedReportMetadata.nullish(),
});
const outDataWarehouseTruncatedTemplateReportParameters = z.looseObject({
	name: z.string().nullish(),
	rsid: z.string().nullish(),
});
const outDataWarehouseTuncatedOwnerInfo = z.looseObject({
	login: z.string().nullish(),
	imsUserId: reference.nullish(),
});
const outDataWarehouseTruncatedRequestInfo = z.looseObject({
	scheduledRequestUUID: z.string().nullish(),
	scheduledRequestLegacyID: numeric.nullish(),
	status: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedDate: z.string().nullish(),
	ownerInfo: outDataWarehouseTuncatedOwnerInfo.nullish(),
});
const outDataWarehouseRequestTruncatedView = z.looseObject({
	mostRecentReport: outDataWarehouseTruncatedReportInfo.nullish(),
	request: outDataWarehouseTruncatedTemplateReportParameters.nullish(),
	metadata: outDataWarehouseTruncatedRequestInfo.nullish(),
});
const outDataWarehouseDwTemplateSchedules = z.looseObject({
	total: numeric.nullish(),
	totalReturned: numeric.nullish(),
	scheduledRequests: z.array(outDataWarehouseRequestTruncatedView).nullish(),
});
const outDataWarehouseFrequencySettings = z.looseObject({
	frequency: z.string().nullish(),
	every: numeric.nullish(),
	dayOfMonth: numeric.nullish(),
	dayOfWeek: z.string().nullish(),
	month: z.string().nullish(),
	weekOfMonth: z.string().nullish(),
});
const outDataWarehouseCancelSettings = z.looseObject({
	cancelMethod: z.string().nullish(),
	cancelDate: z.string().nullish(),
	endAfterNumOccurrences: numeric.nullish(),
});
const outDataWarehouseTemplateSchedule = z.looseObject({
	scheduleAt: z.string().nullish(),
	periodSettings: outDataWarehouseFrequencySettings.nullish(),
	cancelSettings: outDataWarehouseCancelSettings.nullish(),
});
const outDataWarehouseSharingInfo = z.looseObject({
	shareWithOtherUsers: z.boolean().nullish(),
});
const outDataWarehouseOutputFileSettings = z.looseObject({
	compressionFormat: z.string().nullish(),
	outputFileBasename: z.string().nullish(),
	fileFormat: z.string().nullish(),
	sendEmptyFileForNoDataReport: z.boolean().nullish(),
	beginningOfReportComments: z.string().nullish(),
	sendDigitalSignatureFile: z.boolean().nullish(),
	sendManifestFile: z.boolean().nullish(),
});
const outDataWarehouseReportColumn = z.looseObject({
	namespace: z.string().nullish(),
	id: reference.nullish(),
	properties: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
});
const outDataWarehouseSegment = z.looseObject({
	namespace: z.string().nullish(),
	id: reference.nullish(),
	properties: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
});
const outDataWarehouseReportRange = z.looseObject({
	preset: z.string().nullish(),
	startDateTime: z.string().nullish(),
	endDateTime: z.string().nullish(),
});
const outDataWarehouseReportSettings = z.looseObject({
	dimensionList: z.array(outDataWarehouseReportColumn).nullish(),
	metricList: z.array(outDataWarehouseReportColumn).nullish(),
	segmentList: z.array(outDataWarehouseSegment).nullish(),
	dateGranularity: z.string().nullish(),
	numberOfRowsInTable: numeric.nullish(),
	reportRange: outDataWarehouseReportRange.nullish(),
	sortByMetrics: z.boolean().nullish(),
});
const outDataWarehouseTemplateReportParameters = z.looseObject({
	name: z.string().nullish(),
	sharing: outDataWarehouseSharingInfo.nullish(),
	outputFile: outDataWarehouseOutputFileSettings.nullish(),
	reportParameters: outDataWarehouseReportSettings.nullish(),
	rsid: z.string().nullish(),
});
const outDataWarehouseEmailSettings = z.looseObject({
	notificationEmailTo: z.string().nullish(),
	notificationEmailFrom: z.string().nullish(),
	notificationEmailSubject: z.string().nullish(),
	notificationEmailNotes: z.string().nullish(),
});
const outDataWarehouseLegacyAzureSettings = z.looseObject({
	account: z.string().nullish(),
	container: z.string().nullish(),
	prefix: z.string().nullish(),
});
const outDataWarehouseLegacyDeliveryFTPSettings = z.looseObject({
	username: z.string().nullish(),
	host: z.string().nullish(),
	port: numeric.nullish(),
	directory: z.string().nullish(),
});
const outDataWarehouseLegacyDeliveryS3Settings = z.looseObject({
	awsBucket: z.string().nullish(),
	awsAccessKey: z.string().nullish(),
	awsPath: z.string().nullish(),
});
const outDataWarehouseDeliverySettingsResponse = z.looseObject({
	exportLocationUUID: z.string().nullish(),
	email: outDataWarehouseEmailSettings.nullish(),
	legacyEmail: z.boolean().nullish(),
	legacyAzure: outDataWarehouseLegacyAzureSettings.nullish(),
	legacyFTP: outDataWarehouseLegacyDeliveryFTPSettings.nullish(),
	legacyS3: outDataWarehouseLegacyDeliveryS3Settings.nullish(),
});
const outDataWarehouseOwnerInfo = z.looseObject({
	company: z.string().nullish(),
	login: z.string().nullish(),
	imsUserId: reference.nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
});
const outDataWarehouseRequestInfo = z.looseObject({
	scheduledRequestUUID: z.string().nullish(),
	scheduledRequestLegacyID: numeric.nullish(),
	status: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedDate: z.string().nullish(),
	jobType: z.string().nullish(),
	ownerInfo: outDataWarehouseOwnerInfo.nullish(),
});
const outDataWarehouseRequestView = z.looseObject({
	schedule: outDataWarehouseTemplateSchedule.nullish(),
	request: outDataWarehouseTemplateReportParameters.nullish(),
	delivery: outDataWarehouseDeliverySettingsResponse.nullish(),
	metadata: outDataWarehouseRequestInfo.nullish(),
});
const outDataWarehouseTruncatedReportData = z.looseObject({
	fromDate: z.string().nullish(),
	toDate: z.string().nullish(),
});
const outDataWarehouseReportTruncatedView = z.looseObject({
	metadata: outDataWarehouseTruncatedReportMetadata.nullish(),
	report: outDataWarehouseTruncatedReportData.nullish(),
});
const outDataWarehouseDwRequestGetJobs = z.looseObject({
	total: numeric.nullish(),
	totalReturned: numeric.nullish(),
	reportList: z.array(outDataWarehouseReportTruncatedView).nullish(),
});
const outDataWarehouseReportMetadata = z.looseObject({
	legacyReportID: numeric.nullish(),
	reportUUID: z.string().nullish(),
	scheduledRequestUUID: z.string().nullish(),
	createdDate: z.string().nullish(),
	updatedDate: z.string().nullish(),
	startedDate: z.string().nullish(),
	completedDate: z.string().nullish(),
	status: z.string().nullish(),
	currentTask: z.string().nullish(),
	jobType: z.string().nullish(),
});
const outDataWarehouseReportData = z.looseObject({
	rsid: z.string().nullish(),
	fromDate: z.string().nullish(),
	toDate: z.string().nullish(),
});
const outDataWarehouseReportView = z.looseObject({
	delivery: outDataWarehouseDeliverySettingsResponse.nullish(),
	outputFile: outDataWarehouseOutputFileSettings.nullish(),
	metadata: outDataWarehouseReportMetadata.nullish(),
	report: outDataWarehouseReportData.nullish(),
});
const outClassificationCompatibilityMetric = z.looseObject({
	id: z.array(reference).nullish(),
	datasets: z.array(z.string()).nullish(),
});
const outClassificationReportSuiteCompatibilityMetric = z.looseObject({
	metrics: z.array(outClassificationCompatibilityMetric).nullish(),
	report_suite_id: reference.nullish(),
});
const outClassificationClassificationOwner = z.looseObject({
	name: z.string().nullish(),
	email: z.string().nullish(),
});
const outClassificationClassificationSubscription = z.looseObject({
	rsid: z.string().nullish(),
	dimension: z.string().nullish(),
	unique: z.boolean().nullish(),
	editable: z.boolean().nullish(),
});
const outClassificationApiAnalyticsClassificationColumn = z.looseObject({
	column_id: reference.nullish(),
	name: z.string().nullish(),
	display_name: z.string().nullish(),
	type: z.string().nullish(),
	classified_by: z.string().nullish(),
});
const outClassificationNotification = z.looseObject({
	method: z.string().nullish(),
	state: z.string().nullish(),
	recipients: z.array(z.string()).nullish(),
});
const outClassificationApiClassificationSet = z.looseObject({
	owner: outClassificationClassificationOwner.nullish(),
	subscriptions: z.array(outClassificationClassificationSubscription).nullish(),
	default_encoding: z.string().nullish(),
	columns: z.array(outClassificationApiAnalyticsClassificationColumn).nullish(),
	dataset_id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	last_modified_date: z.string().nullish(),
	last_modified_by: z.string().nullish(),
	ims_org_id: reference.nullish(),
	default_list_delimiter: z.string().nullish(),
	notifications: z.array(outClassificationNotification).nullish(),
});
const outClassificationApiJobHistory = z.looseObject({
	timestamp: z.string().nullish(),
	jobState: z.string().nullish(),
	message: z.string().nullish(),
});
const outClassificationApiClassificationJob = z.looseObject({
	setName: z.string().nullish(),
	jobId: reference.nullish(),
	jobSize: numeric.nullish(),
	jobOptions: z.record(z.string(), z.json()).nullish(),
	name: z.string().nullish(),
	totalLines: numeric.nullish(),
	datasetId: reference.nullish(),
	noeffectLines: numeric.nullish(),
	history: z.array(outClassificationApiJobHistory).nullish(),
	state: z.string().nullish(),
	type: z.string().nullish(),
	imsOrgId: reference.nullish(),
});
const outClassificationApiClassificationJobPage = z.looseObject({
	size: numeric.nullish(),
	numberOfElements: numeric.nullish(),
	last: z.boolean().nullish(),
	totalPages: numeric.nullish(),
	page: numeric.nullish(),
	content: z.array(outClassificationApiClassificationJob).nullish(),
	first: z.boolean().nullish(),
	totalElements: numeric.nullish(),
});
const outDataSourcesDataSourcesAccount = z.looseObject({
	name: z.string().nullish(),
	email: z.string().nullish(),
	data_source_id: reference.nullish(),
	type: z.string().nullish(),
	ftp_hostname: z.string().nullish(),
	ftp_username: z.string().nullish(),
	ftp_password: z.string().nullish(),
});
const outDataSourcesDataSourcesJob = z.looseObject({
	filename: z.string().nullish(),
	rows: numeric.nullish(),
	job_id: reference.nullish(),
	status: z.string().nullish(),
	uploaded_date: z.string().nullish(),
	started_processing_date: z.string().nullish(),
	finished_processing_date: z.string().nullish(),
});
const outDataSourcesPagedDataSourcesJobList = z.looseObject({
	page: numeric.nullish(),
	jobs: z.array(outDataSourcesDataSourcesJob).nullish(),
	total_pages: numeric.nullish(),
});
const outDataRepairJobDefinitionInListFilterModel = z.looseObject({
	condition: z.string().nullish(),
	matchValues: z.array(z.string()).nullish(),
});
const outDataRepairJobDefinitionStringStartsWithFilterModel = z.looseObject({
	condition: z.string().nullish(),
	matchValue: z.string().nullish(),
});
const outDataRepairJobDefinitionStringEndsWithFilterModel = z.looseObject({
	condition: z.string().nullish(),
	matchValue: z.string().nullish(),
});
const outDataRepairJobDefinitionStringContainsFilterModel = z.looseObject({
	condition: z.string().nullish(),
	matchValue: z.string().nullish(),
});
const outDataRepairJobDefinitionStringContainsAtSignFilterModel = z.looseObject(
	{ condition: z.string().nullish() },
);
const outDataRepairJobDefinitionIsUrlFilterModel = z.looseObject({
	condition: z.string().nullish(),
});
const outDataRepairJobDefinitionIsNotUrlFilterModel = z.looseObject({
	condition: z.string().nullish(),
});
const outDataRepairJobDefinitionDeleteActionModel = z.looseObject({
	action: z.string().nullish(),
	filter: z
		.union([
			outDataRepairJobDefinitionInListFilterModel,
			outDataRepairJobDefinitionStringStartsWithFilterModel,
			outDataRepairJobDefinitionStringEndsWithFilterModel,
			outDataRepairJobDefinitionStringContainsFilterModel,
			outDataRepairJobDefinitionStringContainsAtSignFilterModel,
			outDataRepairJobDefinitionIsUrlFilterModel,
			outDataRepairJobDefinitionIsNotUrlFilterModel,
		])
		.nullish(),
});
const outDataRepairJobDefinitionIsEmptyFilterModel = z.looseObject({
	condition: z.string().nullish(),
});
const outDataRepairJobDefinitionSetActionModel = z.looseObject({
	action: z.string().nullish(),
	filter: z
		.union([
			outDataRepairJobDefinitionInListFilterModel,
			outDataRepairJobDefinitionStringStartsWithFilterModel,
			outDataRepairJobDefinitionStringEndsWithFilterModel,
			outDataRepairJobDefinitionStringContainsFilterModel,
			outDataRepairJobDefinitionStringContainsAtSignFilterModel,
			outDataRepairJobDefinitionIsEmptyFilterModel,
			outDataRepairJobDefinitionIsUrlFilterModel,
			outDataRepairJobDefinitionIsNotUrlFilterModel,
		])
		.nullish(),
	setValue: z.string().nullish(),
});
const outDataRepairJobDefinitionBaseFilterModel = z.looseObject({
	condition: z.string().nullish(),
});
const outDataRepairJobDefinitionDeleteQueryStringActionModel = z.looseObject({
	action: z.string().nullish(),
	filter: outDataRepairJobDefinitionBaseFilterModel.nullish(),
});
const outDataRepairJobDefinitionDeleteQueryStringParametersActionModel =
	z.looseObject({
		action: z.string().nullish(),
		filter: outDataRepairJobDefinitionBaseFilterModel.nullish(),
		parameters: z.array(z.string()).nullish(),
	});
const outDataRepairJobDefinitionVariablesModel = z.looseObject({
	activitymap: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	campaign: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	entrypage: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	entrypageoriginal: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	evar1: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	evar2: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	evar3: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	geocity: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	geocountry: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	geodma: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	geolatitude: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	geolongitude: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	georegion: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	geozip: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	ipaddress: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	latitude: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	latlon1: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	latlon23: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	latlon45: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	longitude: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	mobileaction: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	mobileappid: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	mobilecampaigncontent: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	mobilecampaignmedium: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	mobilecampaignname: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	mobilecampaignsource: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	mobilecampaignterm: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	mobilemessagebuttonname: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	mobilemessageid: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	mobilemessagepushoptin: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	mobilerelaunchcampaigncontent: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	mobilerelaunchcampaignmedium: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	mobilerelaunchcampaignsource: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	mobilerelaunchcampaignterm: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	mobilerelaunchcampaigntrackingcode: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	page: outDataRepairJobDefinitionSetActionModel.nullish(),
	pageeventvar1: outDataRepairJobDefinitionSetActionModel.nullish(),
	pageeventvar2: outDataRepairJobDefinitionSetActionModel.nullish(),
	pageurl: z
		.union([
			outDataRepairJobDefinitionDeleteQueryStringActionModel,
			outDataRepairJobDefinitionDeleteQueryStringParametersActionModel,
		])
		.nullish(),
	pageurlfirsthit: z
		.union([
			outDataRepairJobDefinitionDeleteQueryStringActionModel,
			outDataRepairJobDefinitionDeleteQueryStringParametersActionModel,
		])
		.nullish(),
	pageurlvisitstart: z
		.union([
			outDataRepairJobDefinitionDeleteQueryStringActionModel,
			outDataRepairJobDefinitionDeleteQueryStringParametersActionModel,
		])
		.nullish(),
	pointofinterest: outDataRepairJobDefinitionDeleteActionModel.nullish(),
	pointofinterestdistance:
		outDataRepairJobDefinitionDeleteActionModel.nullish(),
	prop1: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	prop2: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	prop3: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	referrer: z
		.union([
			outDataRepairJobDefinitionDeleteQueryStringActionModel,
			outDataRepairJobDefinitionDeleteQueryStringParametersActionModel,
		])
		.nullish(),
	referrerfirsthit: z
		.union([
			outDataRepairJobDefinitionDeleteQueryStringActionModel,
			outDataRepairJobDefinitionDeleteQueryStringParametersActionModel,
		])
		.nullish(),
	referrervisit: z
		.union([
			outDataRepairJobDefinitionDeleteQueryStringActionModel,
			outDataRepairJobDefinitionDeleteQueryStringParametersActionModel,
		])
		.nullish(),
	sitesections: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	video: outDataRepairJobDefinitionSetActionModel.nullish(),
	videoad: outDataRepairJobDefinitionSetActionModel.nullish(),
	videoadname: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videoadplayername: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videoadvertiser: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videoaudioalbum: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videoaudioartist: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videoaudioauthor: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videoaudiolabel: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videoaudiopublisher: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videoaudiostation: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videocampaign: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videochannel: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videocontenttype: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videoepisode: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videofeedtype: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videomvpd: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videoname: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videonetwork: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videopath: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videoplayername: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videoseason: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videoshow: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videoshowtype: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	videostreamtype: z
		.union([
			outDataRepairJobDefinitionDeleteActionModel,
			outDataRepairJobDefinitionSetActionModel,
		])
		.nullish(),
	zip: outDataRepairJobDefinitionDeleteActionModel.nullish(),
});
const outDataRepairJobDefinitionModel = z.looseObject({
	variables: outDataRepairJobDefinitionVariablesModel.nullish(),
});
const outDataRepairDataRepairJobModel = z.looseObject({
	dateRangeEnd: z.string().nullish(),
	dateRangeStart: z.string().nullish(),
	jobCompleteTime: z.string().nullish(),
	jobCreateTime: z.string().nullish(),
	jobDefinition: outDataRepairJobDefinitionModel.nullish(),
	jobId: reference.nullish(),
	progress: numeric.nullish(),
	reportSuiteId: reference.nullish(),
	serverCalls: numeric.nullish(),
	status: z.string().nullish(),
});

export const adobeanalyticsEndpointInputSchemas = {
	'account.listCompanies': z.strictObject({}),
	'users.me': z.strictObject({}),
	'users.list': z.strictObject({ limit: paging.limit, page: paging.page }),
	'usageLogs.list': z
		.strictObject({
			startDate: moment,
			endDate: moment,
			login: z
				.string()
				.optional()
				.describe('The login value of the user you want to filter logs by.'),
			rsid: rsid.optional(),
			eventType: z
				.string()
				.optional()
				.describe(
					'The numeric id for the event type you want to filter logs by.',
				),
			limit: paging.limit,
			page: paging.page,
		})
		.superRefine(usagePeriod),
	'reports.run': z.strictObject({
		body: z.strictObject({
			rsid,
			globalFilters,
			metricContainer,
			dimension: z
				.string()
				.optional()
				.describe(
					'Such as variables/page or variables/daterangeday. Only totals when left out, in summaryData.',
				),
			search: search.optional(),
			settings: z
				.strictObject({
					limit: z
						.number()
						.int()
						.min(1)
						.max(50_000)
						.optional()
						.describe('Rows per page. Adobe returns 50 when left out.'),
					page: z.number().int().min(0).optional().describe('From 0.'),
					countRepeatInstances: z.boolean().optional(),
					nonesBehavior: z.enum(['return-nones', 'exclude-nones']).optional(),
					dimensionSort: z.enum(['asc', 'desc']).optional(),
					includeAnnotations: z.boolean().optional(),
					includeAnomalyDetection: z.boolean().optional(),
					includeForecasting: z.boolean().optional(),
					includePercentChange: z.boolean().optional(),
					includeLatLong: z.boolean().optional(),
					reflectRequest: z.boolean().optional(),
				})
				.optional(),
			statistics: z
				.strictObject({
					functions: z.array(z.string()),
					ignoreZeroes: z.boolean().optional(),
				})
				.optional(),
			locale: z.string().optional(),
			rowContainer: z
				.strictObject({
					rowFilters: z.array(z.looseObject({ type: z.string() })).optional(),
					rows: z.array(z.looseObject({})).optional(),
				})
				.optional(),
			anchorDate: z.string().optional(),
			capacityMetadata: z.looseObject({}).optional(),
		}),
	}),
	'reports.runRealtime': z.strictObject({
		body: z.strictObject({
			rsid,
			globalFilters: realtimeFilters,
			metricContainer,
			dimension: z.string().optional(),
			dimensions: z
				.array(
					z.strictObject({ id: z.string(), dimensionColumnId: z.string() }),
				)
				.optional()
				.describe('First variables/daterangeminute, then one more if wanted.'),
			settings: z
				.strictObject({
					realTimeMinuteGranularity: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Minutes in a row. 1 when left out.'),
					limit: z.number().int().min(1).optional(),
					page: z.number().int().min(0).optional(),
					dimensionSort: z.enum(['asc', 'desc']).optional(),
					countRepeatInstances: z.boolean().optional(),
				})
				.optional(),
			locale: z.string().optional(),
		}),
	}),
	'reports.listTopItems': z.strictObject({
		rsid: rsid,
		dimension: z
			.string()
			.describe(
				"Dimension to run the report against. Example: 'variables/page'",
			),
		dateRange: span
			.optional()
			.describe(
				'Start and end in the time zone of the report suite. The end is not included.',
			),
		search_clause: z
			.string()
			.optional()
			.describe(
				"General search string; wrap with single quotes. Example: 'PageABC'",
			),
		lookupNoneValues: z
			.boolean()
			.optional()
			.describe('Controls None values to be included'),
		limit: paging.limit,
		page: paging.page,
	}),
	'dimensions.list': z.strictObject({
		rsid: rsid,
		segmentable: z
			.enum(['true'])
			.optional()
			.describe('Only include dimensions that are valid within a segment.'),
		reportable: z
			.enum(['true'])
			.optional()
			.describe('Only include dimensions that are valid within a report.'),
		classifiable: z
			.boolean()
			.optional()
			.describe('Only include classifiable dimensions.'),
		expansion: z
			.array(
				z.enum([
					'tags',
					'allowedForReporting',
					'attributionModel',
					'categories',
					'allocationType',
					'expirationType',
					'expirationCustomDays',
					'dataType',
					'bindingEvents',
					'merchandisingSyntax',
				]),
			)
			.min(1)
			.optional()
			.describe('Add extra metadata to items (comma-delimited list)'),
	}),
	'dimensions.get': z.strictObject({
		id: segment.describe(
			"The dimension ID. For example a valid id is a value like 'evar1'",
		),
		rsid: rsid,
		expansion: z
			.array(
				z.enum([
					'tags',
					'allowedForReporting',
					'attributionModel',
					'categories',
					'allocationType',
					'expirationType',
					'expirationCustomDays',
					'dataType',
					'bindingEvents',
					'merchandisingSyntax',
				]),
			)
			.min(1)
			.optional()
			.describe('Add extra metadata to items (comma-delimited list)'),
	}),
	'metrics.list': z.strictObject({
		rsid: rsid,
		segmentable: z
			.boolean()
			.optional()
			.describe('Filter the metrics by if they are valid in a segment.'),
		expansion: z
			.array(z.enum(['tags', 'allowedForReporting', 'categories']))
			.min(1)
			.optional()
			.describe('Add extra metadata to items (comma-delimited list)'),
	}),
	'metrics.get': z.strictObject({
		id: segment.describe(
			'The id of the metric for which to retrieve info. Note ids are values like pageviews, not metrics/pageviews',
		),
		rsid: rsid,
		expansion: z
			.array(z.enum(['tags', 'allowedForReporting', 'categories']))
			.min(1)
			.optional()
			.describe('Add extra metadata to items (comma-delimited list)'),
	}),
	'segments.list': z.strictObject({
		rsids: z
			.string()
			.optional()
			.describe(
				'Filter list to only include segments tied to specified RSID list (with commas between them)',
			),
		segmentFilter: z
			.string()
			.optional()
			.describe(
				'Filter list to only include segments in the specified list (IDs with commas between them)',
			),
		name: z
			.string()
			.optional()
			.describe('Filter list to only include segments that contains the Name'),
		tagNames: z
			.string()
			.optional()
			.describe(
				'Filter list to only include segments that contains one of the tags',
			),
		filterByPublishedSegments: z
			.enum(['all', 'true', 'false'])
			.optional()
			.describe(
				'Filter list to only include segments where the published field is set to one of the allowable values (all, true, false).',
			),
		limit: paging.limit,
		page: paging.page,
		sortDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Sort direction (ASC or DESC'),
		sortProperty: z
			.string()
			.optional()
			.describe(
				'Property to sort by (name, modified_date, id is currently allowed)',
			),
		expansion: z
			.array(
				z.enum([
					'reportSuiteName',
					'ownerFullName',
					'modified',
					'tags',
					'compatibility',
					'definition',
					'publishingStatus',
					'definitionLastModified',
					'categories',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'More additional segment metadata fields to include on response.',
			),
		includeType: z
			.array(z.enum(['shared', 'all', 'templates']))
			.min(1)
			.optional()
			.describe(
				'shared adds what others shared with you. all adds everything in the company and needs an admin.',
			),
	}),
	'segments.get': z.strictObject({
		id: segment.describe('The segment ID to retrieve'),
		expansion: z
			.array(
				z.enum([
					'reportSuiteName',
					'ownerFullName',
					'modified',
					'tags',
					'compatibility',
					'definition',
					'publishingStatus',
					'definitionLastModified',
					'categories',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'More additional segment metadata fields to include on response.',
			),
	}),
	'segments.create': z.strictObject({
		body: z.strictObject({
			name: id,
			description,
			rsid,
			definition,
			owner: z.strictObject({ id: z.number().int() }).optional(),
		}),
	}),
	'segments.update': z.strictObject({
		id: segment.describe('Segment ID to be updated'),
		body: z
			.strictObject({ name: id.optional(), description })
			.refine(some, need),
	}),
	'segments.replaceDefinition': z.strictObject({
		id: segment.describe('Segment ID to be updated'),
		body: z.strictObject({ definition }),
	}),
	'segments.delete': z.strictObject({
		id: segment.describe('The segment ID to be deleted'),
	}),
	'segments.validate': z.strictObject({ rsid: rsid, body: definition }),
	'calculatedMetrics.list': z.strictObject({
		rsids: z
			.string()
			.optional()
			.describe(
				'Filter list to only include calculated metrics tied to specified RSID list (with commas between them)',
			),
		ownerId: identifier
			.optional()
			.describe(
				'Filter list to only include calculated metrics owned by the specified loginId',
			),
		filterByIds: z
			.string()
			.optional()
			.describe(
				'Filter list to only include calculated metrics in the specified list (IDs with commas between them) (this is the same as calculatedMetricFilter, and is overwritten by calculatedMetricFilter',
			),
		toBeUsedInRsid: z
			.string()
			.optional()
			.describe(
				'The report suite where the calculated metric intended to be used. This report suite will be used to determine things like compatibility and permissions. If it is not specified then the permissions will be calculated based on the union of all metrics authorized in all groups the user belongs to.',
			),
		name: z
			.string()
			.optional()
			.describe(
				'Filter list to only include calculated metrics that contains the Name',
			),
		tagNames: z
			.string()
			.optional()
			.describe(
				'Filter list to only include calculated metrics that contains one of the tags',
			),
		favorite: z
			.boolean()
			.optional()
			.describe(
				'Filter list to only include calculated metrics that are favorites',
			),
		approved: z
			.boolean()
			.optional()
			.describe(
				'Filter list to only include calculated metrics that are approved',
			),
		limit: paging.limit,
		page: paging.page,
		sortDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Sort direction (ASC or DESC)'),
		sortProperty: z
			.string()
			.optional()
			.describe(
				'Property to sort by (name, modified_date, id is currently allowed)',
			),
		expansion: z
			.array(
				z.enum([
					'reportSuiteName',
					'ownerFullName',
					'modified',
					'tags',
					'definition',
					'compatibility',
					'categories',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'More additional calculated metric metadata fields to include on response.',
			),
		includeType: z
			.array(z.enum(['all', 'shared', 'templates']))
			.min(1)
			.optional()
			.describe(
				'shared adds what others shared with you. all adds everything in the company and needs an admin.',
			),
	}),
	'calculatedMetrics.get': z.strictObject({
		id: segment.describe('The calculated metric ID to retrieve'),
		expansion: z
			.array(
				z.enum([
					'reportSuiteName',
					'ownerFullName',
					'modified',
					'tags',
					'definition',
					'compatibility',
					'categories',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'More additional calculated metric metadata fields to include on response.',
			),
	}),
	'calculatedMetrics.create': z.strictObject({
		body: z.strictObject({
			name: id,
			description,
			rsid,
			definition,
			polarity: z
				.enum(['positive', 'negative'])
				.optional()
				.describe('Whether a higher value is good.'),
			precision: z.number().int().min(0).optional().describe('Decimal places.'),
			type: z.enum(['decimal', 'percent', 'currency', 'time']).optional(),
		}),
	}),
	'calculatedMetrics.update': z.strictObject({
		id: segment.describe('Calculated Metric ID to be updated'),
		body: z
			.strictObject({ name: id.optional(), description })
			.refine(some, need),
	}),
	'calculatedMetrics.replaceDefinition': z.strictObject({
		id: segment.describe('Calculated Metric ID to be updated'),
		body: z.strictObject({ definition }),
	}),
	'calculatedMetrics.delete': z.strictObject({
		id: segment.describe('The calculated metric ID to be deleted'),
	}),
	'calculatedMetrics.validate': z.strictObject({
		body: z.strictObject({ rsid, definition }),
	}),
	'calculatedMetrics.listFunctions': z.strictObject({}),
	'calculatedMetrics.getFunction': z.strictObject({
		id: segment.describe('The function ID to retrieve'),
	}),
	'projects.list': z.strictObject({
		includeType: z
			.array(z.enum(['all', 'shared']))
			.min(1)
			.optional()
			.describe(
				'shared adds what others shared with you. all adds everything in the company and needs an admin.',
			),
		expansion: z
			.array(
				z.enum([
					'reportSuiteName',
					'shares',
					'tags',
					'accessLevel',
					'modified',
					'externalReferences',
					'definition',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'More additional project metadata fields to include on response.',
			),
		filterByIds: z
			.string()
			.optional()
			.describe(
				'Filter list to only include projects in the specified list (IDs with commas between them)',
			),
		ownerId: identifier
			.optional()
			.describe(
				'Filter list to only include projects owned by the specified loginId',
			),
		limit: paging.limit,
		page: paging.page,
	}),
	'projects.get': z.strictObject({
		id: segment.describe('The Project id for which to retrieve information'),
		expansion: z
			.array(
				z.enum([
					'reportSuiteName',
					'shares',
					'tags',
					'accessLevel',
					'modified',
					'externalReferences',
					'definition',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'More additional project metadata fields to include on response.',
			),
	}),
	'projects.create': z.strictObject({
		body: z.strictObject({ name: id, description, rsid, definition }),
	}),
	'projects.update': z.strictObject({
		id: segment.describe('The Project id for which to retrieve information'),
		body: z
			.strictObject({ name: id.optional(), description })
			.refine(some, need),
	}),
	'projects.replaceDefinition': z.strictObject({
		id: segment.describe('The Project id for which to retrieve information'),
		body: z.strictObject({ definition }),
	}),
	'projects.delete': z.strictObject({
		id: segment.describe('The Project id for which to retrieve information'),
	}),
	'projects.validate': z.strictObject({
		rsid: rsid.optional(),
		body: z.strictObject({ project: z.record(z.string(), z.json()) }),
	}),
	'dateRanges.list': z.strictObject({
		includeType: z
			.array(z.enum(['all', 'shared', 'templates', 'curatedItem']))
			.min(1)
			.optional()
			.describe(
				'shared adds what others shared with you. all adds everything in the company and needs an admin.',
			),
		expansion: z
			.array(
				z.enum([
					'definition',
					'ownerFullName',
					'modified',
					'approved',
					'favorite',
					'shares',
					'tags',
					'sharesFullName',
					'usageSummary',
					'usageSummaryWithRelevancyScore',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'More additional date range metadata fields to include on response.',
			),
		filterByIds: z
			.string()
			.optional()
			.describe(
				'Filter list to only include date ranges in the specified list (IDs with commas between them)',
			),
		filterByModifiedAfter: z
			.string()
			.optional()
			.describe(
				'Filter list to only include date ranges modified since this date (ISO8601 format)',
			),
		limit: paging.limit,
		page: paging.page,
	}),
	'dateRanges.get': z.strictObject({
		id: segment.describe('The DateRange id for which to retrieve information'),
		expansion: z
			.array(
				z.enum([
					'definition',
					'ownerFullName',
					'modified',
					'approved',
					'favorite',
					'shares',
					'tags',
					'sharesFullName',
					'usageSummary',
					'usageSummaryWithRelevancyScore',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'More additional date range metadata fields to include on response.',
			),
	}),
	'dateRanges.create': z.strictObject({
		body: z.strictObject({
			name: id,
			description,
			definition: span.describe(
				'Start and end. Rolling: tm-1m/tm is the last whole month, td-7d/td the last 7 days before today. Or fixed: 2026-01-01T00:00:00/2026-02-01T00:00:00 is January, because the end is not included.',
			),
		}),
	}),
	'dateRanges.update': z.strictObject({
		id: segment.describe('The DateRange id for which to retrieve information'),
		body: z
			.strictObject({
				name: id.optional(),
				description,
				definition: span
					.optional()
					.describe(
						'Start and end. Rolling: tm-1m/tm is the last whole month, td-7d/td the last 7 days before today. Or fixed: 2026-01-01T00:00:00/2026-02-01T00:00:00 is January, because the end is not included.',
					),
			})
			.refine(some, need),
	}),
	'dateRanges.delete': z.strictObject({
		id: segment.describe('The DateRange id for which to retrieve information'),
	}),
	'annotations.list': z.strictObject({
		expansion: z
			.array(
				z.enum([
					'name',
					'description',
					'dateRange',
					'color',
					'applyToAllReports',
					'scope',
					'createdDate',
					'modifiedDate',
					'modifiedById',
					'owner',
					'companyId',
					'rsid',
					'approved',
					'favorite',
					'shares',
					'sharesFullName',
					'tags',
					'usageSummary',
					'usageSummaryWithRelevancyScore',
					'ownerFullName',
					'reportSuiteName',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'More additional annotation metadata fields to include on response.',
			),
		includeType: z
			.array(z.enum(['all', 'shared']))
			.min(1)
			.optional()
			.describe(
				'shared adds what others shared with you. all adds everything in the company and needs an admin.',
			),
		filterByIds: z.string().optional(),
		filterByModifiedAfter: z
			.string()
			.optional()
			.describe(
				'Filter list to only include annotations modified since this date (ISO8601 format)',
			),
		filterByDateRange: z
			.string()
			.optional()
			.describe(
				"Filter list to only include annotations in the specified date range with format yyyy-MM-dd'T'HH:mm:ss/yyyy-MM-dd'T'hh:MM:ss",
			),
		limit: paging.limit,
		page: paging.page,
		sortDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Sort direction (ASC or DESC'),
		sortProperty: z
			.string()
			.optional()
			.describe(
				'Property to sort by (name, modified_date, id is currently allowed)',
			),
	}),
	'annotations.get': z.strictObject({
		expansion: z
			.array(
				z.enum([
					'name',
					'description',
					'dateRange',
					'color',
					'applyToAllReports',
					'scope',
					'createdDate',
					'modifiedDate',
					'modifiedById',
					'owner',
					'companyId',
					'rsid',
					'approved',
					'favorite',
					'shares',
					'sharesFullName',
					'tags',
					'usageSummary',
					'usageSummaryWithRelevancyScore',
					'ownerFullName',
					'reportSuiteName',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'More additional annotation metadata fields to include on response.',
			),
		id: segment.describe('Annotation ID to retrieve'),
	}),
	'annotations.create': z.strictObject({
		body: z.strictObject({
			name: id,
			description,
			dateRange: span.describe(
				'Start and end in the time zone of the report suite, such as 2026-02-14T00:00:00/2026-02-14T23:59:59.',
			),
			color: z
				.string()
				.regex(/^STANDARD[1-9]$/)
				.optional()
				.describe('STANDARD1 to STANDARD9.'),
			rsid,
		}),
	}),
	'annotations.update': z.strictObject({
		id: segment.describe('Annotation ID to update'),
		body: z
			.strictObject({
				name: id.optional(),
				description,
				dateRange: span
					.optional()
					.describe(
						'Start and end in the time zone of the report suite, such as 2026-02-14T00:00:00/2026-02-14T23:59:59.',
					),
				color: z
					.string()
					.regex(/^STANDARD[1-9]$/)
					.optional()
					.describe('STANDARD1 to STANDARD9.'),
			})
			.refine(some, need),
	}),
	'annotations.delete': z.strictObject({
		id: segment.describe('Annotation ID to update'),
	}),
	'reportSuites.list': z.strictObject({
		limit: paging.limit,
		page: paging.page,
		expansion: z
			.array(
				z.enum([
					'name',
					'parentRsid',
					'currency',
					'calendarType',
					'timezoneZoneinfo',
				]),
			)
			.min(1)
			.optional()
			.describe('More additional suite metadata fields to include on response'),
		rsids: z
			.string()
			.optional()
			.describe(
				'Filter list to only include suites in this RSID list (with commas between them)',
			),
		rsidContains: z
			.string()
			.optional()
			.describe(
				'Filter list to only include suites whose rsid contains rsidContains.',
			),
	}),
	'reportSuites.get': z.strictObject({
		expansion: z
			.array(
				z.enum([
					'name',
					'parentRsid',
					'currency',
					'calendarType',
					'timezoneZoneinfo',
				]),
			)
			.min(1)
			.optional()
			.describe('More additional suite metadata fields to include on response'),
		rsid: segment,
	}),
	'reportSuites.listTimezones': z.strictObject({}),
	'reportSuites.listMarketingChannels': z.strictObject({
		body: z.strictObject({ rsidList: z.array(rsid).min(1) }),
	}),
	'virtualReportSuites.list': z.strictObject({
		limit: paging.limit,
		page: paging.page,
		expansion: z
			.array(
				z.enum([
					'globalCompanyKey',
					'parentRsid',
					'parentRsidName',
					'timezone',
					'timezoneZoneinfo',
					'currentTimezoneOffset',
					'segmentList',
					'description',
					'modified',
					'isDeleted',
					'dataCurrentAsOf',
					'compatibility',
					'dataSchema',
					'sessionDefinition',
					'curatedComponents',
					'type',
					'backgroundSessionsEnabled',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'More additional virtual report suite metadata fields to include on response',
			),
		idContains: z
			.string()
			.optional()
			.describe(
				'Filter list to only include suites whose id contains idContains',
			),
	}),
	'virtualReportSuites.get': z.strictObject({
		expansion: z
			.array(
				z.enum([
					'globalCompanyKey',
					'parentRsid',
					'parentRsidName',
					'timezone',
					'timezoneZoneinfo',
					'currentTimezoneOffset',
					'segmentList',
					'description',
					'modified',
					'isDeleted',
					'dataCurrentAsOf',
					'compatibility',
					'dataSchema',
					'sessionDefinition',
					'curatedComponents',
					'type',
					'backgroundSessionsEnabled',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'More additional virtual report suite metadata fields to include on response',
			),
		id: segment,
	}),
	'virtualReportSuites.validate': z.strictObject({
		body: z.record(z.string(), z.json()),
	}),
	'virtualReportSuites.create': z.strictObject({
		body: z.strictObject({
			name: id,
			description,
			parentRsid: rsid,
			timezone: z
				.number()
				.int()
				.optional()
				.describe('ID from reportSuites.listTimezones.'),
			segmentList: z
				.array(id)
				.optional()
				.describe(
					'Segments that limit the data. The list replaces the old one.',
				),
			currentTimezoneOffset: z.number().optional(),
			dataSchema: z.string().optional(),
			sessionDefinition: z.json().optional(),
			curatedComponents: z.json().optional(),
			type: z.string().optional(),
			globalCompanyKey: z.string().optional(),
		}),
	}),
	'virtualReportSuites.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				name: id.optional(),
				description,
				parentRsid: rsid.optional(),
				timezone: z
					.number()
					.int()
					.optional()
					.describe('ID from reportSuites.listTimezones.'),
				segmentList: z
					.array(id)
					.optional()
					.describe(
						'Segments that limit the data. The list replaces the old one.',
					),
				currentTimezoneOffset: z.number().optional(),
				dataSchema: z.string().optional(),
				sessionDefinition: z.json().optional(),
				curatedComponents: z.json().optional(),
				type: z.string().optional(),
				globalCompanyKey: z.string().optional(),
			})
			.refine(some, need),
	}),
	'virtualReportSuites.delete': z.strictObject({
		id: segment.describe('The virtual report suite ID to be deleted'),
	}),
	'tags.list': z.strictObject({ limit: paging.limit, page: paging.page }),
	'tags.get': z.strictObject({
		id: segment.describe('Tag ID to be retrieved'),
	}),
	'tags.listForComponent': z.strictObject({
		componentId: identifier.describe(
			'The componentId to operate on. Currently this is just the segmentId.',
		),
		componentType: componentType,
	}),
	'tags.findComponents': z.strictObject({
		tagNames: z.string().describe('Comma separated list of tag names.'),
		componentType: componentType,
	}),
	'tags.create': z.strictObject({
		body: z
			.array(
				z.strictObject({
					name: id,
					description,
					components: z
						.array(z.strictObject({ componentType, componentId: id }))
						.optional(),
				}),
			)
			.min(1),
	}),
	'tags.replaceForComponents': z.strictObject({
		body: z
			.array(
				z.strictObject({
					componentType,
					componentId: id,
					tags: z.array(
						z.strictObject({
							name: id,
							description,
							id: z.number().int().optional(),
						}),
					),
				}),
			)
			.min(1),
	}),
	'tags.removeFromComponents': z.strictObject({
		componentIds: z.array(z.string().regex(/^[^,\s]+$/)).min(1),
		componentType: componentType,
	}),
	'tags.delete': z.strictObject({
		id: segment.describe('The tagId to be deleted'),
	}),
	'shares.list': z.strictObject({
		includeType: z
			.array(z.enum(['sharedTo']))
			.min(1)
			.optional()
			.describe('Include additional shares not owned by the user'),
		limit: paging.limit,
		page: paging.page,
	}),
	'shares.get': z.strictObject({
		id: segment.describe('The share ID to return details for'),
	}),
	'shares.listSharedWithMe': z.strictObject({ componentType: componentType }),
	'shares.listForComponents': z.strictObject({
		expansion: z
			.array(z.enum(['sharesFullName']))
			.min(1)
			.optional()
			.describe(
				'More additional project metadata fields to include on response.',
			),
		limit: paging.limit,
		page: paging.page,
		body: z.strictObject({ componentType, componentIds: z.array(id).min(1) }),
	}),
	'shares.create': z.strictObject({
		body: sharedTo
			.extend({
				componentType: z
					.enum(['segment', 'project'])
					.describe('Adobe shares only these two.'),
				componentId: id,
			})
			.refine(known, who)
			.refine((v) => level(v.componentType, [v]), needsLevel),
	}),
	'shares.replaceForComponents': z.strictObject({
		useCache: z
			.boolean()
			.optional()
			.describe('Use caching for faster requests'),
		body: z
			.array(
				z
					.strictObject({
						componentType,
						componentId: id,
						shares: z.array(
							sharedTo
								.extend({
									shareId: z.number().int().optional(),
									componentType: componentType.optional(),
									componentId: id.optional(),
									shareToDisplayName: z.string().nullable().optional(),
								})
								.refine(known, who),
						),
					})
					.refine((v) => level(v.componentType, v.shares), needsLevel),
			)
			.min(1),
	}),
	'shares.delete': z.strictObject({
		id: segment.describe('The shareId to be deleted'),
	}),
	'dataWarehouse.listRequests': z.strictObject({
		rsid: rsid,
		createdAfter: z
			.string()
			.optional()
			.describe(
				'Filters for requests created on or after the specified datetime.',
			),
		createdBefore: z
			.string()
			.optional()
			.describe(
				'Filters for requests created on or before the specified datetime.',
			),
		updatedAfter: z
			.string()
			.optional()
			.describe(
				'Filters for requests updated on or after the specified datetime.',
			),
		updatedBefore: z
			.string()
			.optional()
			.describe(
				'Filters for requests updated on or before the specified datetime.',
			),
		status: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				"Filters for requests based on status. Valid values are: 'Scheduled', 'Completed', 'Canceled', and 'Error'.",
			),
		sort: z
			.string()
			.optional()
			.describe(
				"Determines ordering of requests. Valid columns are 'createdDate', and 'updatedDate' and valid directions are 'asc' and 'desc' seperated by a colon.",
			),
		limit: z.number().int().min(1).optional().describe('Results per page.'),
	}),
	'dataWarehouse.getRequest': z.strictObject({
		UUID: segment.describe('The schedule request ID'),
	}),
	'dataWarehouse.listReports': z.strictObject({
		scheduledRequestUUID: id.describe('From dataWarehouse.listRequests.'),
		createdAfter: z
			.string()
			.optional()
			.describe(
				'Filters for reports created on or after the specified datetime.',
			),
		createdBefore: z
			.string()
			.optional()
			.describe(
				'Filters for reports created on or before the specified datetime.',
			),
		updatedAfter: z
			.string()
			.optional()
			.describe(
				'Filters for reports updated on or after the specified datetime.',
			),
		updatedBefore: z
			.string()
			.optional()
			.describe(
				'Filters for reports updated on or before the specified datetime.',
			),
		status: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				"Filters for reports based on specified status. Valid values are 'Completed', 'Canceled', 'Error - Failure To Send', 'Error - Processing', 'Created', 'Processing', and 'Pending'.",
			),
		sort: z
			.string()
			.optional()
			.describe(
				"Determines ordering of requests. Valid columns are 'createdDate', and 'updatedDate' and valid directions are 'asc' and 'desc' seperated by a colon.",
			),
		limit: z.number().int().min(1).optional().describe('Results per page.'),
	}),
	'dataWarehouse.getReport': z.strictObject({
		UUID: segment.describe('The report ID'),
	}),
	'dataWarehouse.resendReport': z.strictObject({
		UUID: segment.describe('The report ID'),
		body: z.strictObject({
			metadata: z.strictObject({ status: z.literal('resend') }),
		}),
	}),
	'classifications.listDatasets': z.strictObject({
		rsid: segment.describe('Adobe Analytics report suite ID'),
	}),
	'classifications.getDataset': z.strictObject({
		dataset_id: segment.describe('Classification Dataset ID'),
	}),
	'classifications.listJobs': z.strictObject({
		dataset_id: segment.describe('Classification Dataset ID'),
		lookbackDays: z
			.number()
			.int()
			.optional()
			.describe('Look back Windows (Days)'),
		page: paging.page,
		size: z.number().int().optional().describe('The page size'),
	}),
	'classifications.getJob': z.strictObject({
		job_id: segment.describe('Classification Job ID'),
	}),
	'classifications.importRows': z.strictObject({
		dataset_id: segment.describe('The dataset id for creating API import job'),
		body: z
			.strictObject({
				...classificationRows,
				dataFormat: z.literal('json'),
				encoding: z.literal('utf8').optional(),
				jobName: id,
				listDelimiter: z.string().optional(),
				source: z.string().optional(),
				keyOptions: z.looseObject({}).optional(),
				notifications: z
					.array(
						z.strictObject({
							method: z.literal('email'),
							state: z.string(),
							recipients: z.array(email).min(1),
						}),
					)
					.optional()
					.describe('Emails these people when the job is done.'),
			})
			.superRefine(checkRows)
			.transform(({ clearColumn: _, ...sent }) => sent),
	}),
	'classifications.listExportFiles': z.strictObject({
		job_id: segment.describe('Export Job ID'),
	}),
	'dataSources.listAccounts': z.strictObject({
		report_suite_id: segment.describe(
			'The report suite ID to search for accounts',
		),
	}),
	'dataSources.getAccount': z.strictObject({
		report_suite_id: segment.describe(
			'The report suite ID associated with the account',
		),
		data_source_id: segment.describe(
			'The Data Source ID of the account to retrieve',
		),
	}),
	'dataSources.listJobs': z.strictObject({
		report_suite_id: segment.describe(
			'The report suite ID associated with the Data Sources account',
		),
		data_source_id: segment.describe(
			'The Data Source account ID associated with the search for jobs',
		),
		status: z.string().optional().describe('The status of jobs being searched'),
		start_date: z
			.string()
			.optional()
			.describe(
				"How far back to begin the search. Should be earlier than 'end_date'. Defaults to one month ago. Format: 'yyyy-mm-dd hh:mm:ss'",
			),
		end_date: z
			.string()
			.optional()
			.describe(
				"How far back to end the search. Should be more recent than 'start_date'. Defaults to today. Format: 'yyyy-mm-dd hh:mm:ss'",
			),
		page: paging.page,
	}),
	'dataSources.getJob': z.strictObject({
		report_suite_id: segment.describe(
			'The report suite ID associated with the Data Sources account',
		),
		data_source_id: segment.describe(
			'The Data Source ID associated with the job',
		),
		job_id: segment.describe('The job ID of the job to retrieve.'),
	}),
	'dataRepair.estimate': z.strictObject({
		reportSuiteId: segment,
		dateRangeStart: day,
		dateRangeEnd: day,
	}),
	'dataRepair.createJob': z
		.strictObject({
			reportSuiteId: segment,
			validationToken: z.string(),
			validateOnly: z
				.boolean()
				.describe(
					'true only checks the job: nothing is changed and the answer is empty. false starts it.',
				),
			dateRangeStart: day,
			dateRangeEnd: day,
			body: z.strictObject({ variables: repairs }),
		})
		.superRefine(repairDates),
	'dataRepair.listJobs': z.strictObject({ reportSuiteId: segment }),
	'dataRepair.getJob': z.strictObject({
		reportSuiteId: segment,
		jobId: segment,
	}),
};
export const adobeanalyticsEndpointOutputSchemas = {
	'account.listCompanies': z.looseObject({
		imsOrgs: z.array(
			z.looseObject({
				imsOrgId: z.string(),
				companies: z.array(
					z.looseObject({
						globalCompanyId: z.string(),
						companyName: z.string().nullish(),
					}),
				),
			}),
		),
	}),
	'users.me': outSwaggerAnalyticsUser,
	'users.list': z.array(outSwaggerAnalyticsUser),
	'usageLogs.list': outSwaggerResponsePageUsageLogDto,
	'reports.run': report,
	'reports.runRealtime': report,
	'reports.listTopItems': report,
	'dimensions.list': z.array(outSwaggerAnalyticsDimension),
	'dimensions.get': outSwaggerAnalyticsDimension,
	'metrics.list': z.array(outSwaggerAnalyticsMetric),
	'metrics.get': outSwaggerAnalyticsMetric,
	'segments.list': z.union([
		z.looseObject({
			content: z.array(outSwaggerAnalyticsSegmentResponseItem).nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
			numberOfElements: numeric.nullish(),
			number: numeric.nullish(),
			firstPage: z.boolean().nullish(),
			lastPage: z.boolean().nullish(),
		}),
		z.array(outSwaggerAnalyticsSegmentResponseItem),
	]),
	'segments.get': outSwaggerAnalyticsSegmentResponseItem,
	'segments.create': outSwaggerAnalyticsSegmentResponseItem,
	'segments.update': outSwaggerAnalyticsSegmentResponseItem,
	'segments.replaceDefinition': outSwaggerAnalyticsSegmentResponseItem,
	'segments.delete': z.union([
		z.looseObject({
			status: z.string().nullish(),
			result: z.string().nullish(),
		}),
		z.string(),
	]),
	'segments.validate': outSwaggerSegmentCompatibility,
	'calculatedMetrics.list': z.array(outSwaggerAnalyticsCalculatedMetric),
	'calculatedMetrics.get': outSwaggerAnalyticsCalculatedMetric,
	'calculatedMetrics.create': outSwaggerAnalyticsCalculatedMetric,
	'calculatedMetrics.update': outSwaggerAnalyticsCalculatedMetric,
	'calculatedMetrics.replaceDefinition': outSwaggerAnalyticsCalculatedMetric,
	'calculatedMetrics.delete': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		result: z.string().nullish(),
	}),
	'calculatedMetrics.validate': outSwaggerAnalyticsCalculatedMetric,
	'calculatedMetrics.listFunctions': z.array(outSwaggerCalcMetricFunction),
	'calculatedMetrics.getFunction': outSwaggerCalcMetricFunction,
	'projects.list': z.looseObject({
		content: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					rsid: z.string().nullish(),
					owner: z.looseObject({ id: reference.nullish() }).nullish(),
					type: z.string().nullish(),
					created: z.string().nullish(),
				}),
			)
			.nullish(),
		totalPages: numeric.nullish(),
		totalElements: numeric.nullish(),
		number: numeric.nullish(),
		numberOfElements: numeric.nullish(),
		firstPage: z.boolean().nullish(),
		lastPage: z.boolean().nullish(),
		sort: z
			.array(
				z.looseObject({
					direction: z.string().nullish(),
					property: z.string().nullish(),
					ignoreCase: z.boolean().nullish(),
					ascending: z.boolean().nullish(),
				}),
			)
			.nullish(),
		size: numeric.nullish(),
	}),
	'projects.get': outSwaggerAnalyticsProject,
	'projects.create': outSwaggerAnalyticsProject,
	'projects.update': outSwaggerAnalyticsProject,
	'projects.replaceDefinition': outSwaggerAnalyticsProject,
	'projects.delete': outSwaggerDeleteResponse,
	'projects.validate': outSwaggerProjectCompatibility,
	'dateRanges.list': z.looseObject({
		content: z.array(outSwaggerExpandedDateRange).nullish(),
		totalElements: numeric.nullish(),
		totalPages: numeric.nullish(),
		numberOfElements: numeric.nullish(),
		number: numeric.nullish(),
		firstPage: z.boolean().nullish(),
		lastPage: z.boolean().nullish(),
		sort: z.json().nullish(),
		size: numeric.nullish(),
	}),
	'dateRanges.get': outSwaggerExpandedDateRange,
	'dateRanges.create': outSwaggerExpandedDateRange,
	'dateRanges.update': outSwaggerExpandedDateRange,
	'dateRanges.delete': outSwaggerDeleteResponse,
	'annotations.list': z.looseObject({
		content: z.array(outSwaggerAnalyticsAnnotation).nullish(),
		totalElements: numeric.nullish(),
		totalPages: numeric.nullish(),
		numberOfElements: numeric.nullish(),
		number: numeric.nullish(),
		firstPage: z.boolean().nullish(),
		lastPage: z.boolean().nullish(),
		sort: z.json().nullish(),
		size: numeric.nullish(),
	}),
	'annotations.get': outSwaggerAnalyticsAnnotation,
	'annotations.create': outSwaggerAnalyticsAnnotation,
	'annotations.update': outSwaggerAnalyticsAnnotation,
	'annotations.delete': outSwaggerDeleteResponse,
	'reportSuites.list': z.array(outReportSuitesSuite),
	'reportSuites.get': outReportSuitesSuite,
	'reportSuites.listTimezones': z.array(outReportSuitesTimezoneSettings),
	'reportSuites.listMarketingChannels': z.array(
		outMarketingChannelsMarketingChannelsForReportSuite,
	),
	'virtualReportSuites.list': z.array(outReportSuitesVirtualReportSuite),
	'virtualReportSuites.get': outReportSuitesVirtualReportSuite,
	'virtualReportSuites.validate': outReportSuitesVrsCompatibility,
	'virtualReportSuites.create': outReportSuitesVirtualReportSuite,
	'virtualReportSuites.update': outReportSuitesVirtualReportSuite,
	'virtualReportSuites.delete': outReportSuitesDeleteResponse,
	'tags.list': z.looseObject({
		content: z
			.array(
				z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
			)
			.nullish(),
		numberOfElements: numeric.nullish(),
		totalElements: numeric.nullish(),
		totalPages: numeric.nullish(),
		firstPage: z.boolean().nullish(),
		lastPage: z.boolean().nullish(),
		sort: z.json().nullish(),
		size: numeric.nullish(),
		number: numeric.nullish(),
	}),
	'tags.get': outSwaggerTag,
	'tags.listForComponent': z.array(outSwaggerTag),
	'tags.findComponents': z.array(z.string()),
	'tags.create': z.array(outSwaggerTag),
	'tags.replaceForComponents': z.array(outSwaggerTaggedComponent),
	'tags.removeFromComponents': z.looseObject({
		id: reference.nullish(),
		status: z.looseObject({ success: z.boolean().nullish() }).nullish(),
	}),
	'tags.delete': z.looseObject({
		tagId: reference.nullish(),
		status: z.looseObject({ success: z.boolean().nullish() }).nullish(),
	}),
	'shares.list': z.looseObject({
		content: z
			.array(
				z.looseObject({
					shareId: reference.nullish(),
					shareToId: reference.nullish(),
					shareToType: z.string().nullish(),
					componentType: z.string().nullish(),
					componentId: reference.nullish(),
					shareToDisplayName: z.json().nullish(),
				}),
			)
			.nullish(),
		totalPages: numeric.nullish(),
		totalElements: numeric.nullish(),
		number: numeric.nullish(),
		numberOfElements: numeric.nullish(),
		firstPage: z.boolean().nullish(),
		lastPage: z.boolean().nullish(),
		sort: z.json().nullish(),
		size: numeric.nullish(),
	}),
	'shares.get': outSwaggerShare,
	'shares.listSharedWithMe': z.array(z.string()),
	'shares.listForComponents': z.looseObject({
		content: z.array(outSwaggerSavedSharedComponent).nullish(),
		totalPages: numeric.nullish(),
		totalElements: numeric.nullish(),
		number: numeric.nullish(),
		numberOfElements: numeric.nullish(),
		firstPage: z.boolean().nullish(),
		lastPage: z.boolean().nullish(),
		sort: z.json().nullish(),
		size: numeric.nullish(),
	}),
	'shares.create': outSwaggerShare,
	'shares.replaceForComponents': z.array(outSwaggerSharedComponent),
	'shares.delete': z.record(
		z.string(),
		z.union([z.record(z.string(), z.json()), z.number()]),
	),
	'dataWarehouse.listRequests': outDataWarehouseDwTemplateSchedules,
	'dataWarehouse.getRequest': outDataWarehouseRequestView,
	'dataWarehouse.listReports': outDataWarehouseDwRequestGetJobs,
	'dataWarehouse.getReport': outDataWarehouseReportView,
	'dataWarehouse.resendReport': outDataWarehouseReportView,
	'classifications.listDatasets':
		outClassificationReportSuiteCompatibilityMetric,
	'classifications.getDataset': outClassificationApiClassificationSet,
	'classifications.listJobs': outClassificationApiClassificationJobPage,
	'classifications.getJob': outClassificationApiClassificationJob,
	'classifications.importRows': z.looseObject({
		import_job_id: reference.nullish(),
		api_job_id: reference.nullish(),
	}),
	'classifications.listExportFiles': z.looseObject({
		count: numeric.nullish(),
		files: z.array(z.string()).nullish(),
	}),
	'dataSources.listAccounts': z.array(outDataSourcesDataSourcesAccount),
	'dataSources.getAccount': outDataSourcesDataSourcesAccount,
	'dataSources.listJobs': outDataSourcesPagedDataSourcesJobList,
	'dataSources.getJob': outDataSourcesDataSourcesJob,
	'dataRepair.estimate': z.looseObject({
		validationToken: z.string().min(1),
		serverCallEstimate: numeric.nullish(),
		reportSuiteId: z.string().nullish(),
		dateRangeStart: z.string().nullish(),
		dateRangeEnd: z.string().nullish(),
	}),
	'dataRepair.createJob': outDataRepairDataRepairJobModel.nullable(),
	'dataRepair.listJobs': z.array(outDataRepairDataRepairJobModel),
	'dataRepair.getJob': outDataRepairDataRepairJobModel,
};
