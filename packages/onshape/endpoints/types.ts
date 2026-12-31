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
const moment = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	)
	.describe('A time with its offset, such as 2027-01-04T12:00:00Z.');
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
// Documents, workspaces, versions, tabs, companies and users have IDs of 24 characters.
export const onshapeId = z.string().regex(/^[A-Za-z0-9]{24}$/);
// Parts, features and instances have IDs such as JHD, R/ED or MlkYv+BUBeAHqeuVn. The client
// encodes them once. Without a dot or a percent sign none can lead to another route.
export const modelId = z.string().regex(/^[A-Za-z0-9_+=/-]{1,128}$/);
export const linked = onshapeId
	.optional()
	.describe(
		'The document that links to this one, when you can open only that one. For versions.',
	);
export const config = z
	.string()
	.min(1)
	.optional()
	.describe(
		'The configuration, such as List_sCW2T7xBCmN6an=_500_mm, with a semicolon between two. elements.encodeConfiguration makes it.',
	);
const rollback = z
	.number()
	.int()
	.min(-1)
	.optional()
	.describe(
		'Look at the model after this many features. -1, the default, is after the last.',
	);
const microversion = onshapeId
	.optional()
	.describe('A microversion of the tab, to look at an earlier state.');
export const wvmKind = z
	.enum(['w', 'v', 'm'])
	.describe(
		'What wvmid is: a workspace (w), a version (v) or a microversion (m).',
	);
export const wvKind = z
	.enum(['w', 'v'])
	.describe('What wvid is: a workspace (w) or a version (v).');
const wmKind = z
	.enum(['w', 'm'])
	.describe('What wmid is: a workspace (w) or a microversion (m).');
// Features have about 200 shapes. Onshape checks them against the model.
const feature = z
	.looseObject({
		btType: z
			.string()
			.min(1)
			.optional()
			.describe('BTMFeature-134, or BTMSketch-151 for a sketch.'),
		featureId: z.string().min(1).optional(),
		featureType: z
			.string()
			.min(1)
			.optional()
			.describe('Such as extrude, fillet or newSketch.'),
		name: z.string().optional(),
		parameters: z.array(z.looseObject({})).optional(),
	})
	.describe('In the form that the list of features returns.');
// Onshape empties the name and the type of a feature when they are missing here.
const wholeFeature = z
	.looseObject({
		btType: z
			.string()
			.min(1)
			.optional()
			.describe('BTMFeature-134, or BTMSketch-151 for a sketch.'),
		featureId: z.string().min(1).describe('The same as fid.'),
		featureType: z.string().min(1).describe('As it was read, such as extrude.'),
		name: z.string().min(1).describe('As it was read, or a new name.'),
		parameters: z.array(z.looseObject({})).optional(),
	})
	.describe(
		'The whole feature, in the form that the list of features returns.',
	);
const namedFeature = z.looseObject({
	btType: z
		.string()
		.min(1)
		.optional()
		.describe('BTMFeature-134, or BTMSketch-151 for a sketch.'),
	featureId: z.string().min(1).describe('The feature to change.'),
	parameters: z.array(z.looseObject({})).optional(),
});
const propertyValues = z
	.array(
		z.strictObject({
			propertyId: z
				.string()
				.min(1)
				.describe('From the metadata that is there now.'),
			value: z
				.json()
				.describe('A list of {"id": "..."} for a property that holds users.'),
		}),
	)
	.min(1)
	.max(100);
// Who gets access: a user by ID or email, a company or a team.
const shareEntry = z
	.strictObject({
		entryType: z
			.union([z.literal(0), z.literal(1), z.literal(2)])
			.describe('0 a user, 1 a company, 2 a team.'),
		userId: onshapeId.optional(),
		email: email
			.optional()
			.describe('For a user. Also someone without an Onshape account.'),
		companyId: onshapeId.optional(),
		teamId: onshapeId.optional(),
	})
	.refine((v) => {
		const given = [v.userId, v.email, v.companyId, v.teamId].filter(
			(x) => x !== undefined,
		);
		const right = [v.userId ?? v.email, v.companyId, v.teamId][v.entryType];
		return given.length === 1 && right !== undefined;
	}, 'Give the one ID that fits the entryType, or an email for a user');
const wholeUrl = z
	.url({ protocol: /^https$/ })
	.refine((v) => !v.includes('***'), 'Use the whole address');
// The reference gives no shape for these replies, only that the request worked.
const undocumented = z.looseObject({});
// The guide says that the ID comes back and can not be found easily later.
const candidate = z.looseObject({ id: z.string().min(1) });
const some = <T extends z.ZodType>(schema: T) =>
	schema.refine(
		// An update without a single field would change nothing and still look done.
		(v) => Object.values(v as object).some((x) => x !== undefined),
		'Send at least one field',
	);
// A feature can name another document in many of its fields: as d<document>::v<version>::e<tab>
// in a namespace, by an ID, or in the path of an import. The value is unknown, because features
// have about 200 shapes and this walks through all of them. The namespace of the feature itself
// stays out: it says where the code of a custom feature is, not which model it shows.
const namesOther = (value: unknown, did: string, top = true): boolean => {
	if (typeof value !== 'object' || value === null) return false;
	return Object.entries(value).some(([name, item]) => {
		if (typeof item !== 'string') return namesOther(item, did, false);
		if (top && name === 'namespace') return false;
		const named = [...item.matchAll(/\bd([A-Za-z0-9]{24})(?=::)/g)].map(
			(m) => m[1],
		);
		if (/documentId$/i.test(name) && item !== '') named.push(item);
		// A path with one ID only is a tab of this document.
		if (name === 'path')
			named.push(/^([A-Za-z0-9]{24})\//.exec(item)?.[1] ?? did);
		return named.some((id) => id !== did);
	});
};
// A revision belongs to the company, so it can be of any document.
const byRevision = (item: { partNumber?: string; revision?: string }) =>
	item.partNumber !== undefined || item.revision !== undefined;
const userSummaryBrief = z.looseObject({
	href: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	viewRef: z.string().nullish(),
	image: z.string().nullish(),
	isOnshapeSupport: z.boolean().nullish(),
	state: numeric.nullish(),
	jsonType: z.string().nullish(),
	documentationName: z.string().nullish(),
	email: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	canMakePersonalCopies: z.boolean().nullish(),
	company: z.json().nullish(),
	companyUserState: numeric.nullish(),
	confirmationRequested: z.boolean().nullish(),
	documentationNameOverride: z.string().nullish(),
	globalPermissions: z.json().nullish(),
	invitationState: numeric.nullish(),
	isExternal: z.boolean().nullish(),
	isGuest: z.boolean().nullish(),
	isLight: z.boolean().nullish(),
	lastLoginTime: z.string().nullish(),
	personalMessageAllowed: z.boolean().nullish(),
	scheduledRemovalDate: z.string().nullish(),
	showOffBoardingNotification: z.boolean().nullish(),
	source: numeric.nullish(),
});
const revisionBrief = z.looseObject({
	approvers: z.array(z.json()).nullish(),
	autoObsoletionReleaseId: reference.nullish(),
	autoObsoletionReleaseName: z.string().nullish(),
	canChangeType: z.boolean().nullish(),
	canExport: z.boolean().nullish(),
	companyId: reference.nullish(),
	configuration: z.string().nullish(),
	createdAt: z.string().nullish(),
	description: z.string().nullish(),
	documentId: reference.nullish(),
	documentName: z.string().nullish(),
	documentState: numeric.nullish(),
	elementId: reference.nullish(),
	elementType: numeric.nullish(),
	errorMessage: z.string().nullish(),
	flatPartInsertableId: reference.nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	insertableId: reference.nullish(),
	isObsolete: z.boolean().nullish(),
	isRereleasable: z.boolean().nullish(),
	isTranslatable: z.boolean().nullish(),
	mimeType: z.string().nullish(),
	name: z.string().nullish(),
	nextRevisionId: reference.nullish(),
	obsoletionPackageId: reference.nullish(),
	partId: reference.nullish(),
	partIdentity: z.string().nullish(),
	partNumber: z.string().nullish(),
	previousRevisionId: reference.nullish(),
	releaseCreatedDate: z.string().nullish(),
	releaseId: reference.nullish(),
	releaseName: z.string().nullish(),
	releasedBy: z.json().nullish(),
	revision: z.string().nullish(),
	revisionRuleId: reference.nullish(),
	versionId: reference.nullish(),
	versionName: z.string().nullish(),
	viewRef: z.string().nullish(),
});
const translationRequestShape = z.looseObject({
	correlationId: reference.nullish(),
	documentId: reference.nullish(),
	exportRuleFileName: z.string().nullish(),
	failureReason: z.string().nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	requestElementId: reference.nullish(),
	requestState: z.string().nullish(),
	resultDocumentId: reference.nullish(),
	resultElementIds: z.array(z.string()).nullish(),
	resultExternalDataIds: z.array(z.string()).nullish(),
	resultWorkspaceId: reference.nullish(),
	versionId: reference.nullish(),
	viewRef: z.string().nullish(),
	workspaceId: reference.nullish(),
});
const userBasicSummaryShape = z.looseObject({
	href: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	viewRef: z.string().nullish(),
	image: z.string().nullish(),
	isOnshapeSupport: z.boolean().nullish(),
	state: numeric.nullish(),
	jsonType: z.string().nullish(),
});
const metadataPropertyBrief = z.looseObject({
	aggregationSkippedFilteredOutValues: z.boolean().nullish(),
	computedAssemblyProperty: z.boolean().nullish(),
	computedProperty: z.boolean().nullish(),
	computedPropertyError: z.string().nullish(),
	computedPropertyEvalInfo: z.string().nullish(),
	dateFormat: z.string().nullish(),
	defaultValue: z.json().nullish(),
	dirty: z.boolean().nullish(),
	editable: z.boolean().nullish(),
	editableInUi: z.boolean().nullish(),
	enumValues: z.array(z.json()).nullish(),
	initialValue: z.json().nullish(),
	multivalued: z.boolean().nullish(),
	name: z.string().nullish(),
	propertyId: reference.nullish(),
	propertyOverrideStatus: numeric.nullish(),
	propertySource: numeric.nullish(),
	publicPartOverridable: z.boolean().nullish(),
	required: z.boolean().nullish(),
	schemaId: reference.nullish(),
	uiHints: z.json().nullish(),
	validator: z.json().nullish(),
	value: z.json().nullish(),
	valueType: z.string().nullish(),
});
const featureSpecsResponseShape = z.looseObject({
	btType: z.string().nullish(),
	featureSpecs: z
		.array(
			z.looseObject({
				allParameters: z.array(z.json()).nullish(),
				btType: z.string().nullish(),
				computedPartPropertySpec: z.boolean().nullish(),
				descriptionImageUri: z.string().nullish(),
				editingLogic: z.json().nullish(),
				featureNameTemplate: z.string().nullish(),
				featureType: z.string().nullish(),
				featureTypeDescription: z.string().nullish(),
				featureTypeName: z.string().nullish(),
				filterSelectors: z.array(z.string()).nullish(),
				fullFeatureType: z.string().nullish(),
				groups: z.array(z.json()).nullish(),
				iconUri: z.string().nullish(),
				languageVersion: numeric.nullish(),
				linkedLocationName: z.string().nullish(),
				localizableName: z.string().nullish(),
				locationInfos: z.array(z.json()).nullish(),
				manipulatorChangeFunction: z.string().nullish(),
				namespace: z.string().nullish(),
				namespaceTheSource: z.boolean().nullish(),
				parameterIdToSpec: z.record(z.string(), z.json()).nullish(),
				parameterLibraryDefinitionIds: z.array(z.string()).nullish(),
				parameters: z.array(z.json()).nullish(),
				signature: z.string().nullish(),
				sourceLocation: z.json().nullish(),
				sourceMicroversionId: reference.nullish(),
				stringsToLocalize: z.array(z.string()).nullish(),
				tableSpec: z.boolean().nullish(),
				toleranceSpec: z.boolean().nullish(),
				tooltipTemplate: z.string().nullish(),
				uiHints: z.array(z.string()).nullish(),
				variableStudioReferenceSpec: z.boolean().nullish(),
			}),
		)
		.nullish(),
	libraryVersion: numeric.nullish(),
	microversionSkew: z.boolean().nullish(),
	rejectMicroversionSkew: z.boolean().nullish(),
	serializationVersion: z.string().nullish(),
	sourceMicroversion: z.string().nullish(),
});
const commentBrief = z.looseObject({
	annotationId: reference.nullish(),
	annotationType: numeric.nullish(),
	appEntity: z.string().nullish(),
	assemblyFeatures: z.array(z.string()).nullish(),
	assignedAt: z.string().nullish(),
	assignee: z.json().nullish(),
	attachment: z.json().nullish(),
	calloutInstanceId: reference.nullish(),
	canDelete: z.boolean().nullish(),
	canResolveOrReopen: z.boolean().nullish(),
	coordinates: z.json().nullish(),
	createdAt: z.string().nullish(),
	dimensionConstraintId: reference.nullish(),
	dimensionFeatureId: reference.nullish(),
	dimensionParameterId: reference.nullish(),
	dimensionPartQuery: z.string().nullish(),
	documentId: reference.nullish(),
	elementFeature: z.string().nullish(),
	elementId: reference.nullish(),
	elementOccurrences: z.array(z.string()).nullish(),
	elementQuery: z.string().nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	message: z.string().nullish(),
	name: z.string().nullish(),
	objectId: reference.nullish(),
	objectType: numeric.nullish(),
	parentId: reference.nullish(),
	releasePackageId: reference.nullish(),
	reopenedAt: z.string().nullish(),
	reopenedBy: z.json().nullish(),
	replyCount: numeric.nullish(),
	resolvedAt: z.string().nullish(),
	resolvedBy: z.json().nullish(),
	state: numeric.nullish(),
	thumbnail: z.json().nullish(),
	topLevel: z.boolean().nullish(),
	user: z.json().nullish(),
	userCompany: z.string().nullish(),
	versionId: reference.nullish(),
	viewData: z.json().nullish(),
	viewRef: z.string().nullish(),
	workspaceId: reference.nullish(),
});
const thumbnailBrief = z.looseObject({
	href: z.string().nullish(),
	id: reference.nullish(),
	secondarySizes: z.array(z.array(z.json())).nullish(),
	sizes: z.array(z.json()).nullish(),
});
const publishedWorkflowShape = z.looseObject({
	activeState: numeric.nullish(),
	companyId: reference.nullish(),
	description: z.string().nullish(),
	documentId: reference.nullish(),
	elementId: reference.nullish(),
	id: reference.nullish(),
	imageSrc: z.string().nullish(),
	isPickable: z.boolean().nullish(),
	json: z.string().nullish(),
	name: z.string().nullish(),
	objectType: numeric.nullish(),
	ownerType: numeric.nullish(),
	publishedDate: z.string().nullish(),
	usesExternalPlm: z.boolean().nullish(),
	versionId: reference.nullish(),
});
const featureBrief = z.looseObject({
	btType: z.string().nullish(),
	featureId: reference.nullish(),
	featureType: z.string().nullish(),
	mateConnectorFeature: z.boolean().nullish(),
	name: z.string().nullish(),
	namespace: z.string().nullish(),
	nodeId: reference.nullish(),
	parameterLibraries: z.array(z.json()).nullish(),
	parameters: z.array(z.json()).nullish(),
	parentSuppressed: z.boolean().nullish(),
	returnAfterSubfeatures: z.boolean().nullish(),
	subFeatures: z.array(z.json()).nullish(),
	suppressed: z.boolean().nullish(),
	suppressionConfigured: z.boolean().nullish(),
	suppressionState: z.json().nullish(),
	variableStudioReference: z.boolean().nullish(),
});
const propertiesTableTemplateShape = z.looseObject({
	companyId: reference.nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	isActive: z.boolean().nullish(),
	isAllCaps: z.boolean().nullish(),
	isIndented: z.boolean().nullish(),
	isShowingTopLevelAssemblyRow: z.boolean().nullish(),
	name: z.string().nullish(),
	propertyColumns: z
		.array(
			z.looseObject({
				displayName: z.string().nullish(),
				frozen: z.boolean().nullish(),
				propertyId: reference.nullish(),
				publishState: numeric.nullish(),
				valueType: z.string().nullish(),
			}),
		)
		.nullish(),
	tableType: z.string().nullish(),
	templateGroupId: reference.nullish(),
	viewRef: z.string().nullish(),
});
const ownerShape = z.looseObject({
	href: z.string().nullish(),
	id: reference.nullish(),
	image: z.string().nullish(),
	isEnterpriseOwnedResource: z.boolean().nullish(),
	name: z.string().nullish(),
	type: numeric.nullish(),
	viewRef: z.string().nullish(),
});
const partMetadataShape = z.looseObject({
	appearance: z
		.looseObject({
			color: z.json().nullish(),
			isGenerated: z.boolean().nullish(),
			opacity: numeric.nullish(),
		})
		.nullish(),
	bodyType: z.string().nullish(),
	configurationId: reference.nullish(),
	customProperties: z.record(z.string(), z.string()).nullish(),
	defaultColorHash: z.string().nullish(),
	description: z.string().nullish(),
	elementId: reference.nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	isFlattenedBody: z.boolean().nullish(),
	isHidden: z.boolean().nullish(),
	isMesh: z.boolean().nullish(),
	material: z
		.looseObject({
			displayName: z.string().nullish(),
			id: reference.nullish(),
			libraryName: z.string().nullish(),
			libraryReference: z.json().nullish(),
			properties: z.array(z.json()).nullish(),
		})
		.nullish(),
	meshState: z.string().nullish(),
	metadataMicroversion: z.string().nullish(),
	microversionId: reference.nullish(),
	name: z.string().nullish(),
	ordinal: numeric.nullish(),
	partId: reference.nullish(),
	partIdentity: z.string().nullish(),
	partNumber: z.string().nullish(),
	partQuery: z.string().nullish(),
	productLine: z.string().nullish(),
	project: z.string().nullish(),
	propertySourceTypes: z.record(z.string(), numeric).nullish(),
	referencingConfiguredPartNodeIds: z.array(z.string()).nullish(),
	revision: z.string().nullish(),
	state: z.string().nullish(),
	thumbnailConfigurationId: reference.nullish(),
	thumbnailInfo: thumbnailBrief.nullish(),
	title1: z.string().nullish(),
	title2: z.string().nullish(),
	title3: z.string().nullish(),
	unflattenedPartId: reference.nullish(),
	vendor: z.string().nullish(),
});
const revisionShape = z.looseObject({
	approvers: z
		.array(
			z.looseObject({
				date: z.string().nullish(),
				id: reference.nullish(),
				name: z.string().nullish(),
			}),
		)
		.nullish(),
	autoObsoletionReleaseId: reference.nullish(),
	autoObsoletionReleaseName: z.string().nullish(),
	canChangeType: z.boolean().nullish(),
	canExport: z.boolean().nullish(),
	companyId: reference.nullish(),
	configuration: z.string().nullish(),
	createdAt: z.string().nullish(),
	description: z.string().nullish(),
	documentId: reference.nullish(),
	documentName: z.string().nullish(),
	documentState: numeric.nullish(),
	elementId: reference.nullish(),
	elementType: numeric.nullish(),
	errorMessage: z.string().nullish(),
	flatPartInsertableId: reference.nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	insertableId: reference.nullish(),
	isObsolete: z.boolean().nullish(),
	isRereleasable: z.boolean().nullish(),
	isTranslatable: z.boolean().nullish(),
	mimeType: z.string().nullish(),
	name: z.string().nullish(),
	nextRevisionId: reference.nullish(),
	obsoletionPackageId: reference.nullish(),
	partId: reference.nullish(),
	partIdentity: z.string().nullish(),
	partNumber: z.string().nullish(),
	previousRevisionId: reference.nullish(),
	releaseCreatedDate: z.string().nullish(),
	releaseId: reference.nullish(),
	releaseName: z.string().nullish(),
	releasedBy: userSummaryBrief.nullish(),
	revision: z.string().nullish(),
	revisionRuleId: reference.nullish(),
	versionId: reference.nullish(),
	versionName: z.string().nullish(),
	viewRef: z.string().nullish(),
});
const insertableShape = z.looseObject({
	areFaultsIgnored: z.boolean().nullish(),
	bodyType: z.string().nullish(),
	classType: numeric.nullish(),
	configuration: z.string().nullish(),
	configurationParameterValues: z.string().nullish(),
	configurationParameters: z.string().nullish(),
	dataType: z.string().nullish(),
	deterministicId: reference.nullish(),
	documentId: reference.nullish(),
	elementId: reference.nullish(),
	elementName: z.string().nullish(),
	elementType: z.string().nullish(),
	featureId: reference.nullish(),
	featureName: z.string().nullish(),
	featureSpec: z.string().nullish(),
	featureType: z.string().nullish(),
	fsComputedPartPropertySpec: z.string().nullish(),
	fsTableSpec: z.string().nullish(),
	hasFaults: z.boolean().nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	insertableQuery: z.string().nullish(),
	isFlattenedBody: z.boolean().nullish(),
	isMesh: z.boolean().nullish(),
	meshState: z.string().nullish(),
	microversionId: reference.nullish(),
	name: z.string().nullish(),
	parentId: reference.nullish(),
	partIdentity: z.string().nullish(),
	partName: z.string().nullish(),
	predictableThumbnailId: reference.nullish(),
	sourceFileExtension: z.string().nullish(),
	thumbnailUri: z.string().nullish(),
	unflattenedPartDeterministicId: reference.nullish(),
	variableName: z.string().nullish(),
	versionId: reference.nullish(),
	versionName: z.string().nullish(),
	viewRef: z.string().nullish(),
	workspaceId: reference.nullish(),
	workspaceName: z.string().nullish(),
});
const webhookShape = z.looseObject({
	companyId: reference.nullish(),
	createdAt: z.string().nullish(),
	createdBy: userSummaryBrief.nullish(),
	data: z.string().nullish(),
	description: z.string().nullish(),
	droppedEventCount: numeric.nullish(),
	events: z.array(z.string()).nullish(),
	externalSessionId: reference.nullish(),
	filter: z.string().nullish(),
	folderId: reference.nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	isTransient: z.boolean().nullish(),
	modifiedAt: z.string().nullish(),
	name: z.string().nullish(),
	options: z.looseObject({ collapseEvents: z.boolean().nullish() }).nullish(),
	projectId: reference.nullish(),
	scope: z.string().nullish(),
	url: z.string().nullish(),
	viewRef: z.string().nullish(),
});
const workspaceShape = z.looseObject({
	canDelete: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	creator: userBasicSummaryShape.nullish(),
	description: z.string().nullish(),
	documentId: reference.nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	isReadOnly: z.boolean().nullish(),
	lastModifier: userBasicSummaryShape.nullish(),
	microversion: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	name: z.string().nullish(),
	overrideDate: z.string().nullish(),
	parent: z.string().nullish(),
	parents: z
		.array(
			z.looseObject({
				createdAt: z.string().nullish(),
				creator: z.json().nullish(),
				description: z.string().nullish(),
				documentId: reference.nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				lastModifier: z.json().nullish(),
				metadataWorkspaceId: reference.nullish(),
				microversion: z.string().nullish(),
				modifiedAt: z.string().nullish(),
				name: z.string().nullish(),
				overrideDate: z.string().nullish(),
				parent: z.string().nullish(),
				purpose: numeric.nullish(),
				thumbnail: z.json().nullish(),
				type: z.string().nullish(),
				viewRef: z.string().nullish(),
			}),
		)
		.nullish(),
	protectionRule: z.string().nullish(),
	state: z.string().nullish(),
	thumbnail: thumbnailBrief.nullish(),
	type: z.string().nullish(),
	viewRef: z.string().nullish(),
});
const versionShape = z.looseObject({
	createdAt: z.string().nullish(),
	creator: userBasicSummaryShape.nullish(),
	description: z.string().nullish(),
	documentId: reference.nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	lastModifier: userBasicSummaryShape.nullish(),
	metadataWorkspaceId: reference.nullish(),
	microversion: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	name: z.string().nullish(),
	overrideDate: z.string().nullish(),
	parent: z.string().nullish(),
	purpose: numeric.nullish(),
	thumbnail: thumbnailBrief.nullish(),
	type: z.string().nullish(),
	viewRef: z.string().nullish(),
});
const documentElementBrief = z.looseObject({
	accelerationUnits: z.string().nullish(),
	angleUnits: z.string().nullish(),
	angularVelocityUnits: z.string().nullish(),
	applicationTarget: z.json().nullish(),
	areaUnits: z.string().nullish(),
	dataType: z.string().nullish(),
	deleted: z.boolean().nullish(),
	densityUnits: z.string().nullish(),
	elementType: z.string().nullish(),
	energyUnits: z.string().nullish(),
	filename: z.string().nullish(),
	forceUnits: z.string().nullish(),
	foreignDataId: reference.nullish(),
	frequencyUnits: z.string().nullish(),
	id: reference.nullish(),
	lengthUnits: z.string().nullish(),
	massUnits: z.string().nullish(),
	microversionId: reference.nullish(),
	momentUnits: z.string().nullish(),
	name: z.string().nullish(),
	pressureUnits: z.string().nullish(),
	prettyType: z.string().nullish(),
	safeToShow: z.boolean().nullish(),
	specifiedUnit: z.string().nullish(),
	thumbnailInfo: z.json().nullish(),
	thumbnails: z.string().nullish(),
	timeUnits: z.string().nullish(),
	type: z.string().nullish(),
	unupdatable: z.boolean().nullish(),
	volumeUnits: z.string().nullish(),
	zip: z.json().nullish(),
});
const configurationResponseShape = z.looseObject({
	btType: z.string().nullish(),
	configurationParameters: z
		.array(
			z.looseObject({
				btType: z.string().nullish(),
				nodeId: reference.nullish(),
				enumOptionIds: z.array(z.string()).nullish(),
				generatedParameterId: z.json().nullish(),
				isCosmetic: z.boolean().nullish(),
				parameterId: reference.nullish(),
				parameterName: z.string().nullish(),
				parameterType: z.string().nullish(),
				valid: z.boolean().nullish(),
				visibilityCondition: z.json().nullish(),
			}),
		)
		.nullish(),
	currentConfiguration: z
		.array(
			z.looseObject({
				btType: z.string().nullish(),
				libraryRelationType: z.string().nullish(),
				nodeId: reference.nullish(),
				parameterId: reference.nullish(),
				parameterName: z.string().nullish(),
				valueString: z.string().nullish(),
			}),
		)
		.nullish(),
	libraryVersion: numeric.nullish(),
	microversionSkew: z.boolean().nullish(),
	rejectMicroversionSkew: z.boolean().nullish(),
	serializationVersion: z.string().nullish(),
	sourceMicroversion: z.string().nullish(),
});
const documentLabelBrief = z.looseObject({
	canMove: z.boolean().nullish(),
	connectionName: z.string().nullish(),
	connectionNames: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.json().nullish(),
	description: z.string().nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	isContainer: z.boolean().nullish(),
	isEnterpriseOwned: z.boolean().nullish(),
	isExternalConnectionResource: z.boolean().nullish(),
	isMutable: z.boolean().nullish(),
	jsonType: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: z.json().nullish(),
	name: z.string().nullish(),
	owner: z.json().nullish(),
	parentId: reference.nullish(),
	projectId: reference.nullish(),
	resourceType: z.string().nullish(),
	treeHref: z.string().nullish(),
	unparentHref: z.string().nullish(),
	viewRef: z.string().nullish(),
	parentLabelId: reference.nullish(),
	path: z.string().nullish(),
});
const itemShape = z.looseObject({
	companyId: reference.nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	properties: z.record(z.string(), z.string()).nullish(),
	publishState: numeric.nullish(),
	viewRef: z.string().nullish(),
});
const exportModelBodiesResponseShape = z.looseObject({
	bodies: z
		.array(
			z.looseObject({
				btType: z.string().nullish(),
				closed: z.boolean().nullish(),
				constituentBodyIds: z.array(z.string()).nullish(),
				consumedByComposite: z.boolean().nullish(),
				edges: z.array(z.json()).nullish(),
				faces: z.array(z.json()).nullish(),
				id: reference.nullish(),
				properties: z.json().nullish(),
				type: z.string().nullish(),
				vertices: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
	btType: z.string().nullish(),
	errorEnum: z.string().nullish(),
	microversionId: z
		.looseObject({
			ambiguous: z.boolean().nullish(),
			btType: z.string().nullish(),
			deleted: z.boolean().nullish(),
			theId: reference.nullish(),
		})
		.nullish(),
	nodeIdToReferencedProperty: z.record(z.string(), z.json()).nullish(),
});
const workspaceBrief = z.looseObject({
	canDelete: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	creator: z.json().nullish(),
	description: z.string().nullish(),
	documentId: reference.nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	isReadOnly: z.boolean().nullish(),
	lastModifier: z.json().nullish(),
	microversion: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	name: z.string().nullish(),
	overrideDate: z.string().nullish(),
	parent: z.string().nullish(),
	parents: z.array(z.json()).nullish(),
	protectionRule: z.string().nullish(),
	state: z.string().nullish(),
	thumbnail: z.json().nullish(),
	type: z.string().nullish(),
	viewRef: z.string().nullish(),
});
const appModificationRequestShape = z.looseObject({
	documentId: reference.nullish(),
	elementId: reference.nullish(),
	failureReason: z.string().nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	output: z.string().nullish(),
	outputStatusCode: numeric.nullish(),
	parentDocumentMicroversionId: reference.nullish(),
	parentElementMicroversionId: reference.nullish(),
	requestState: z.string().nullish(),
	resultDocumentMicroversionId: reference.nullish(),
	resultElementMicroversionId: reference.nullish(),
	viewRef: z.string().nullish(),
	workspaceId: reference.nullish(),
});
const objectWorkflowShape = z.looseObject({
	canBeDiscarded: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	isDiscarded: z.boolean().nullish(),
	isFrozen: z.boolean().nullish(),
	lastAttemptTimestamp: z.string().nullish(),
	lastEncounteredErrorMessage: z.string().nullish(),
	metadataState: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	name: z.string().nullish(),
	objectType: z.string().nullish(),
	stateId: reference.nullish(),
	viewRef: z.string().nullish(),
	workflowId: reference.nullish(),
});
const boundingBoxShape = z.looseObject({
	highX: numeric.nullish(),
	highY: numeric.nullish(),
	highZ: numeric.nullish(),
	lowX: numeric.nullish(),
	lowY: numeric.nullish(),
	lowZ: numeric.nullish(),
});
const metadataObjectShape = z.looseObject({
	href: z.string().nullish(),
	jsonType: z.string().nullish(),
	properties: z.array(metadataPropertyBrief).nullish(),
	thumbnail: thumbnailBrief.nullish(),
});
const copyDocumentShape = z.looseObject({
	newDocumentId: reference.nullish(),
	newDocumentName: z.string().nullish(),
	newOwner: ownerShape.nullish(),
	newParentId: reference.nullish(),
	newProjectId: reference.nullish(),
	newWorkspaceId: reference.nullish(),
});
const billOfMaterialsRowBrief = z.looseObject({
	headerIdToValue: z.record(z.string(), z.json()).nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	indentLevel: numeric.nullish(),
	itemSource: z.json().nullish(),
	name: z.string().nullish(),
	relatedOccurrences: z.array(z.string()).nullish(),
	rowId: reference.nullish(),
	selectedMetadataEnumValues: z.record(z.string(), z.json()).nullish(),
	viewRef: z.string().nullish(),
});
const assemblyInsertTransformedInstancesResponseShape = z.looseObject({
	insertInstanceResponses: z
		.array(z.looseObject({ occurrences: z.array(z.json()).nullish() }))
		.nullish(),
	insertResponses: z
		.array(
			z.looseObject({
				fixed: z.boolean().nullish(),
				hidden: z.boolean().nullish(),
				mateStatuses: z.record(z.string(), z.json()).nullish(),
				path: z.array(z.string()).nullish(),
				transform: z.array(numeric).nullish(),
			}),
		)
		.nullish(),
});
const revisionListResponseShape = z.looseObject({
	href: z.string().nullish(),
	items: z.array(revisionBrief).nullish(),
	next: z.string().nullish(),
	partNumber: z.string().nullish(),
	previous: z.string().nullish(),
});
const variableStudioReferenceShape = z.looseObject({
	configurationIdToValue: z.record(z.string(), z.json()).nullish(),
	entireVariableStudio: z.boolean().nullish(),
	referenceDocumentId: reference.nullish(),
	referenceElementId: reference.nullish(),
	referenceVersionId: reference.nullish(),
	variableNames: z.array(z.string()).nullish(),
});
const listResponseBTRevisionShape = z.looseObject({
	href: z.string().nullish(),
	items: z.array(revisionBrief).nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const activeWorkflowTypeBrief = z.looseObject({
	hasInactiveCustomWorkflows: z.boolean().nullish(),
	pickableWorkflows: z.array(z.json()).nullish(),
	workflow: z.json().nullish(),
});
const exportTessellatedBodyShape = z.looseObject({
	btType: z.string().nullish(),
	constituents: z.array(z.string()).nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
});
const featureStudioContentsShape = z.looseObject({
	btType: z.string().nullish(),
	libraryVersion: numeric.nullish(),
	microversionSkew: z.boolean().nullish(),
	rejectMicroversionSkew: z.boolean().nullish(),
	serializationVersion: z.string().nullish(),
	sourceMicroversion: z.string().nullish(),
	contents: z.string().nullish(),
});
const featureApiBaseShape = z.looseObject({
	btType: z.string().nullish(),
	libraryVersion: numeric.nullish(),
	microversionSkew: z.boolean().nullish(),
	rejectMicroversionSkew: z.boolean().nullish(),
	serializationVersion: z.string().nullish(),
	sourceMicroversion: z.string().nullish(),
});
const thumbnailSizeShape = z.looseObject({
	href: z.string().nullish(),
	mediaType: z.string().nullish(),
	renderMode: z.string().nullish(),
	sheetName: z.string().nullish(),
	size: z.string().nullish(),
	uniqueId: reference.nullish(),
	viewOrientation: z.string().nullish(),
});
const commentAttachmentShape = z.looseObject({
	fileName: z.string().nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	mimeType: z.string().nullish(),
	name: z.string().nullish(),
	thumbnailFor: z.string().nullish(),
	viewRef: z.string().nullish(),
});
const assemblyMateValuesShape = z.looseObject({
	mateValues: z
		.array(
			z.looseObject({
				featureId: reference.nullish(),
				jsonType: z.string().nullish(),
				mateName: z.string().nullish(),
				ownerOccurrencePath: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
});
const aliasEntryBrief = z.looseObject({
	createdAt: z.string().nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	identity: z.json().nullish(),
	name: z.string().nullish(),
	viewRef: z.string().nullish(),
});
const applicationTargetShape = z.looseObject({
	baseHref: z.string().nullish(),
	clientId: reference.nullish(),
	supportsCollaboration: z.boolean().nullish(),
	tabIconHref: z.string().nullish(),
});
const elementGroupBrief = z.looseObject({
	btType: z.string().nullish(),
	groupName: z.string().nullish(),
	groups: z.array(z.json()).nullish(),
	nodeId: reference.nullish(),
});
const pSpaceShape = z.looseObject({
	btType: z.string().nullish(),
	lines: z.array(z.string()).nullish(),
	nodeId: reference.nullish(),
	text: z.string().nullish(),
});
const releasePackageShape = z.looseObject({
	addAllDrawingsActive: z.boolean().nullish(),
	changeOrderId: reference.nullish(),
	columnNames: z.record(z.string(), z.string()).nullish(),
	comments: z.array(commentBrief).nullish(),
	companyId: reference.nullish(),
	createdAt: z.string().nullish(),
	createdBy: userBasicSummaryShape.nullish(),
	description: z.string().nullish(),
	detailed: z.boolean().nullish(),
	documentId: reference.nullish(),
	hasRevertedToRevisionItems: z.boolean().nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	isObsoletion: z.boolean().nullish(),
	items: z
		.array(
			z.looseObject({
				addedAutomatically: z.boolean().nullish(),
				canExport: z.boolean().nullish(),
				canRevert: z.boolean().nullish(),
				changeDetectionStatus: numeric.nullish(),
				companyId: reference.nullish(),
				configuration: z.string().nullish(),
				configurationKey: z.string().nullish(),
				diffThumbnailConfigurationKey: z.string().nullish(),
				documentId: reference.nullish(),
				elementId: reference.nullish(),
				elementType: numeric.nullish(),
				errors: z.array(z.json()).nullish(),
				flatPartId: reference.nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				isRevisionManaged: z.boolean().nullish(),
				isRootItem: z.boolean().nullish(),
				isTranslatable: z.boolean().nullish(),
				manuallyRemovedChildrenIds: z.array(z.string()).nullish(),
				meshState: numeric.nullish(),
				mimeType: z.string().nullish(),
				name: z.string().nullish(),
				obsoletionRevisionId: reference.nullish(),
				originalWorkspaceId: reference.nullish(),
				parentId: reference.nullish(),
				partId: reference.nullish(),
				partIdentity: z.string().nullish(),
				partType: z.string().nullish(),
				properties: z.array(z.json()).nullish(),
				referenceIds: z.array(z.string()).nullish(),
				referenceIdsFromOriginalWorkspace: z.array(z.string()).nullish(),
				rpid: z.string().nullish(),
				smallThumbnailHref: z.string().nullish(),
				subassemblyBomBehavior: z.string().nullish(),
				syncedWithPLM: z.boolean().nullish(),
				versionId: reference.nullish(),
				viewRef: z.string().nullish(),
				workspaceId: reference.nullish(),
			}),
		)
		.nullish(),
	linkedVersionIds: z.array(z.string()).nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: userBasicSummaryShape.nullish(),
	name: z.string().nullish(),
	originalWorkspaceId: reference.nullish(),
	packageThumbnail: z.string().nullish(),
	parentComments: z
		.array(
			z.looseObject({
				comments: z.array(z.json()).nullish(),
				rpId: reference.nullish(),
				rpName: z.string().nullish(),
			}),
		)
		.nullish(),
	parentPackages: z.array(z.string()).nullish(),
	properties: z
		.array(
			z.looseObject({
				aggregationSkippedFilteredOutValues: z.boolean().nullish(),
				computedAssemblyProperty: z.boolean().nullish(),
				computedProperty: z.boolean().nullish(),
				computedPropertyError: z.string().nullish(),
				computedPropertyEvalInfo: z.string().nullish(),
				dateFormat: z.string().nullish(),
				defaultValue: z.json().nullish(),
				dirty: z.boolean().nullish(),
				editable: z.boolean().nullish(),
				editableInUi: z.boolean().nullish(),
				enumValues: z.array(z.json()).nullish(),
				hideInUi: z.boolean().nullish(),
				initialValue: z.json().nullish(),
				isApproverProperty: z.boolean().nullish(),
				isNotifierProperty: z.boolean().nullish(),
				multivalued: z.boolean().nullish(),
				name: z.string().nullish(),
				propertyId: reference.nullish(),
				propertyOverrideStatus: numeric.nullish(),
				propertySource: numeric.nullish(),
				publicPartOverridable: z.boolean().nullish(),
				required: z.boolean().nullish(),
				schemaId: reference.nullish(),
				teamsOnly: z.boolean().nullish(),
				uiHints: z.json().nullish(),
				usersOnly: z.boolean().nullish(),
				validator: z.json().nullish(),
				value: z.json().nullish(),
				valueType: z.string().nullish(),
			}),
		)
		.nullish(),
	retainedAsDraft: z.boolean().nullish(),
	revisionRuleId: reference.nullish(),
	rootItemsToRebuild: z.array(z.string()).nullish(),
	transitionStatus: z
		.array(
			z.looseObject({
				attemptId: reference.nullish(),
				errorMessage: z.string().nullish(),
				lastStage: z.string().nullish(),
				lastUpdatedAt: z.string().nullish(),
				retryable: z.boolean().nullish(),
				sequenceNumber: numeric.nullish(),
				summaryState: z.string().nullish(),
				supportCode: z.string().nullish(),
			}),
		)
		.nullish(),
	updatedItemIds: z.array(z.string()).nullish(),
	versionId: reference.nullish(),
	viewRef: z.string().nullish(),
	workflow: z
		.looseObject({
			actions: z.array(z.json()).nullish(),
			approverIds: z.array(z.string()).nullish(),
			canBeDiscarded: z.boolean().nullish(),
			canCreateReleases: z.boolean().nullish(),
			currentStateDisplayName: z.string().nullish(),
			debugMicroversionId: reference.nullish(),
			errorMessage: z.string().nullish(),
			isCreator: z.boolean().nullish(),
			isDiscarded: z.boolean().nullish(),
			isFrozen: z.boolean().nullish(),
			isSetup: z.boolean().nullish(),
			metadataState: z.string().nullish(),
			notifierIds: z.array(z.string()).nullish(),
			state: z.json().nullish(),
			usesExternalPlm: z.boolean().nullish(),
		})
		.nullish(),
	workflowId: z
		.looseObject({
			companyId: reference.nullish(),
			versionId: reference.nullish(),
			workflowId: reference.nullish(),
		})
		.nullish(),
	workspaceId: reference.nullish(),
});
const taskShape = z.looseObject({
	action: z.string().nullish(),
	approverRole: z.string().nullish(),
	comments: z.array(commentBrief).nullish(),
	companyId: reference.nullish(),
	createdAt: z.string().nullish(),
	creator: userSummaryBrief.nullish(),
	deletable: z.boolean().nullish(),
	description: z.string().nullish(),
	documentId: reference.nullish(),
	documentName: z.string().nullish(),
	documentType: numeric.nullish(),
	editable: z.boolean().nullish(),
	elementId: reference.nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	objectId: reference.nullish(),
	properties: z.array(metadataPropertyBrief).nullish(),
	publishedWorkflow: publishedWorkflowShape.nullish(),
	resolvedAt: z.string().nullish(),
	resolvedBy: userSummaryBrief.nullish(),
	roles: z
		.array(
			z.looseObject({
				acted: z.boolean().nullish(),
				active: z.boolean().nullish(),
				description: z.string().nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				name: z.string().nullish(),
				predefinedRole: numeric.nullish(),
				viewRef: z.string().nullish(),
			}),
		)
		.nullish(),
	simpleName: z.string().nullish(),
	sourceWorkspaceOrVersionName: z.string().nullish(),
	state: z.string().nullish(),
	status: numeric.nullish(),
	taskItems: z
		.array(
			z.looseObject({
				assemblyFeatures: z.array(z.string()).nullish(),
				bodyType: z.string().nullish(),
				configuration: z.string().nullish(),
				dataType: z.string().nullish(),
				documentId: reference.nullish(),
				elementFeature: z.string().nullish(),
				elementId: reference.nullish(),
				elementOccurrences: z.array(z.string()).nullish(),
				elementQuery: z.string().nullish(),
				elementType: numeric.nullish(),
				fileName: z.string().nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				mimeType: z.string().nullish(),
				name: z.string().nullish(),
				partId: reference.nullish(),
				releaseState: numeric.nullish(),
				revisionId: reference.nullish(),
				versionId: reference.nullish(),
				viewData: z.json().nullish(),
				viewRef: z.string().nullish(),
				workspaceId: reference.nullish(),
			}),
		)
		.nullish(),
	taskType: z.string().nullish(),
	teams: z
		.array(
			z.looseObject({
				acted: z.boolean().nullish(),
				active: z.boolean().nullish(),
				canMove: z.boolean().nullish(),
				connectionName: z.string().nullish(),
				connectionNames: z.array(z.string()).nullish(),
				createdAt: z.string().nullish(),
				createdBy: z.json().nullish(),
				description: z.string().nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				isContainer: z.boolean().nullish(),
				isEnterpriseOwned: z.boolean().nullish(),
				isExternalConnectionResource: z.boolean().nullish(),
				isMutable: z.boolean().nullish(),
				modifiedAt: z.string().nullish(),
				modifiedBy: z.json().nullish(),
				name: z.string().nullish(),
				owner: z.json().nullish(),
				parentId: reference.nullish(),
				predefinedTeam: numeric.nullish(),
				predefinedTeamMutable: z.boolean().nullish(),
				projectId: reference.nullish(),
				resourceType: z.string().nullish(),
				treeHref: z.string().nullish(),
				unparentHref: z.string().nullish(),
				viewRef: z.string().nullish(),
			}),
		)
		.nullish(),
	thumbnail: thumbnailBrief.nullish(),
	transition: z.string().nullish(),
	users: z
		.array(
			z.looseObject({
				acted: z.boolean().nullish(),
				canMakePersonalCopies: z.boolean().nullish(),
				company: z.json().nullish(),
				companyUserState: numeric.nullish(),
				confirmationRequested: z.boolean().nullish(),
				documentationName: z.string().nullish(),
				documentationNameOverride: z.string().nullish(),
				email: z.string().nullish(),
				firstName: z.string().nullish(),
				globalPermissions: z.json().nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				image: z.string().nullish(),
				invitationState: numeric.nullish(),
				isExternal: z.boolean().nullish(),
				isGuest: z.boolean().nullish(),
				isLight: z.boolean().nullish(),
				isOnshapeSupport: z.boolean().nullish(),
				lastLoginTime: z.string().nullish(),
				lastName: z.string().nullish(),
				name: z.string().nullish(),
				personalMessageAllowed: z.boolean().nullish(),
				scheduledRemovalDate: z.string().nullish(),
				showOffBoardingNotification: z.boolean().nullish(),
				source: numeric.nullish(),
				state: numeric.nullish(),
				viewRef: z.string().nullish(),
			}),
		)
		.nullish(),
	versionId: reference.nullish(),
	viewRef: z.string().nullish(),
	workflowInfo: z
		.looseObject({
			companyId: reference.nullish(),
			createdAt: z.string().nullish(),
			createdBy: z.json().nullish(),
			description: z.string().nullish(),
			documentId: reference.nullish(),
			href: z.string().nullish(),
			id: reference.nullish(),
			modifiedAt: z.string().nullish(),
			modifiedBy: z.json().nullish(),
			name: z.string().nullish(),
			properties: z.array(z.json()).nullish(),
			viewRef: z.string().nullish(),
			workflow: z.json().nullish(),
			workflowId: z.json().nullish(),
		})
		.nullish(),
	workflowState: z.string().nullish(),
	workflowableObjectType: numeric.nullish(),
	workspaceId: reference.nullish(),
});
const documentShape = z.looseObject({
	canMove: z.boolean().nullish(),
	connectionName: z.string().nullish(),
	connectionNames: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	createdBy: userBasicSummaryShape.nullish(),
	description: z.string().nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	isContainer: z.boolean().nullish(),
	isEnterpriseOwned: z.boolean().nullish(),
	isExternalConnectionResource: z.boolean().nullish(),
	isMutable: z.boolean().nullish(),
	jsonType: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: userBasicSummaryShape.nullish(),
	name: z.string().nullish(),
	owner: ownerShape.nullish(),
	parentId: reference.nullish(),
	projectId: reference.nullish(),
	resourceType: z.string().nullish(),
	treeHref: z.string().nullish(),
	unparentHref: z.string().nullish(),
	viewRef: z.string().nullish(),
	anonymousAccessAllowed: z.boolean().nullish(),
	anonymousAllowsExport: z.boolean().nullish(),
	canUnshare: z.boolean().nullish(),
	createdWithEducationPlan: z.boolean().nullish(),
	defaultElementId: reference.nullish(),
	defaultWorkspace: workspaceBrief.nullish(),
	documentLabels: z.array(documentLabelBrief).nullish(),
	documentType: numeric.nullish(),
	forceExportRules: z.boolean().nullish(),
	hasReleaseRevisionableObjects: z.boolean().nullish(),
	hasRelevantInsertables: z.boolean().nullish(),
	isUsingManagedWorkflow: z.boolean().nullish(),
	likedByCurrentUser: z.boolean().nullish(),
	likes: numeric.nullish(),
	notRevisionManaged: z.boolean().nullish(),
	notes: z.string().nullish(),
	numberOfTimesCopied: numeric.nullish(),
	numberOfTimesReferenced: numeric.nullish(),
	permission: z.string().nullish(),
	permissionSet: z.array(z.string()).nullish(),
	public: z.boolean().nullish(),
	publicLinkable: z.boolean().nullish(),
	publishedVersionId: reference.nullish(),
	recentVersion: z
		.looseObject({
			href: z.string().nullish(),
			id: reference.nullish(),
			name: z.string().nullish(),
			viewRef: z.string().nullish(),
		})
		.nullish(),
	sequence: z.string().nullish(),
	supportTeamUserAndShared: z.boolean().nullish(),
	tags: z.array(z.string()).nullish(),
	thumbnail: thumbnailBrief.nullish(),
	trash: z.boolean().nullish(),
	trashedAt: z.string().nullish(),
	userAccountLimitsBreached: z.boolean().nullish(),
	documentThumbnailElementId: reference.nullish(),
	duplicateNameViolationError: z.string().nullish(),
	isUpgradedToLatestVersion: z.boolean().nullish(),
	requireApprovedDrawingTemplatesPreference: z.boolean().nullish(),
});
const documentElementShape = z.looseObject({
	accelerationUnits: z.string().nullish(),
	angleUnits: z.string().nullish(),
	angularVelocityUnits: z.string().nullish(),
	applicationTarget: applicationTargetShape.nullish(),
	areaUnits: z.string().nullish(),
	dataType: z.string().nullish(),
	deleted: z.boolean().nullish(),
	densityUnits: z.string().nullish(),
	elementType: z.string().nullish(),
	energyUnits: z.string().nullish(),
	filename: z.string().nullish(),
	forceUnits: z.string().nullish(),
	foreignDataId: reference.nullish(),
	frequencyUnits: z.string().nullish(),
	id: reference.nullish(),
	lengthUnits: z.string().nullish(),
	massUnits: z.string().nullish(),
	microversionId: reference.nullish(),
	momentUnits: z.string().nullish(),
	name: z.string().nullish(),
	pressureUnits: z.string().nullish(),
	prettyType: z.string().nullish(),
	safeToShow: z.boolean().nullish(),
	specifiedUnit: z.string().nullish(),
	thumbnailInfo: thumbnailBrief.nullish(),
	thumbnails: z.string().nullish(),
	timeUnits: z.string().nullish(),
	type: z.string().nullish(),
	unupdatable: z.boolean().nullish(),
	volumeUnits: z.string().nullish(),
	zip: z.looseObject({ files: z.array(z.string()).nullish() }).nullish(),
});
const globalTreeNodeSummaryShape = z.looseObject({
	canMove: z.boolean().nullish(),
	connectionName: z.string().nullish(),
	connectionNames: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	createdBy: userBasicSummaryShape.nullish(),
	description: z.string().nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	isContainer: z.boolean().nullish(),
	isEnterpriseOwned: z.boolean().nullish(),
	isExternalConnectionResource: z.boolean().nullish(),
	isMutable: z.boolean().nullish(),
	jsonType: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: userBasicSummaryShape.nullish(),
	name: z.string().nullish(),
	owner: ownerShape.nullish(),
	parentId: reference.nullish(),
	projectId: reference.nullish(),
	resourceType: z.string().nullish(),
	treeHref: z.string().nullish(),
	unparentHref: z.string().nullish(),
	viewRef: z.string().nullish(),
	anonymousAccessAllowed: z.boolean().nullish(),
	anonymousAllowsExport: z.boolean().nullish(),
	canUnshare: z.boolean().nullish(),
	createdWithEducationPlan: z.boolean().nullish(),
	defaultElementId: reference.nullish(),
	defaultWorkspace: workspaceBrief.nullish(),
	documentLabels: z.array(documentLabelBrief).nullish(),
	documentType: numeric.nullish(),
	forceExportRules: z.boolean().nullish(),
	hasReleaseRevisionableObjects: z.boolean().nullish(),
	hasRelevantInsertables: z.boolean().nullish(),
	isUsingManagedWorkflow: z.boolean().nullish(),
	likedByCurrentUser: z.boolean().nullish(),
	likes: numeric.nullish(),
	notRevisionManaged: z.boolean().nullish(),
	notes: z.string().nullish(),
	numberOfTimesCopied: numeric.nullish(),
	numberOfTimesReferenced: numeric.nullish(),
	permission: z.string().nullish(),
	permissionSet: z.array(z.string()).nullish(),
	public: z.boolean().nullish(),
	publicLinkable: z.boolean().nullish(),
	publishedVersionId: reference.nullish(),
	recentVersion: z
		.looseObject({
			href: z.string().nullish(),
			id: reference.nullish(),
			name: z.string().nullish(),
			viewRef: z.string().nullish(),
		})
		.nullish(),
	sequence: z.string().nullish(),
	supportTeamUserAndShared: z.boolean().nullish(),
	tags: z.array(z.string()).nullish(),
	thumbnail: thumbnailBrief.nullish(),
	trash: z.boolean().nullish(),
	trashedAt: z.string().nullish(),
	userAccountLimitsBreached: z.boolean().nullish(),
});
const commentShape = z.looseObject({
	annotationId: reference.nullish(),
	annotationType: numeric.nullish(),
	appEntity: z.string().nullish(),
	assemblyFeatures: z.array(z.string()).nullish(),
	assignedAt: z.string().nullish(),
	assignee: userSummaryBrief.nullish(),
	attachment: commentAttachmentShape.nullish(),
	calloutInstanceId: reference.nullish(),
	canDelete: z.boolean().nullish(),
	canResolveOrReopen: z.boolean().nullish(),
	coordinates: z
		.looseObject({
			x: numeric.nullish(),
			y: numeric.nullish(),
			z: numeric.nullish(),
		})
		.nullish(),
	createdAt: z.string().nullish(),
	dimensionConstraintId: reference.nullish(),
	dimensionFeatureId: reference.nullish(),
	dimensionParameterId: reference.nullish(),
	dimensionPartQuery: z.string().nullish(),
	documentId: reference.nullish(),
	elementFeature: z.string().nullish(),
	elementId: reference.nullish(),
	elementOccurrences: z.array(z.string()).nullish(),
	elementQuery: z.string().nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	message: z.string().nullish(),
	name: z.string().nullish(),
	objectId: reference.nullish(),
	objectType: numeric.nullish(),
	parentId: reference.nullish(),
	releasePackageId: reference.nullish(),
	reopenedAt: z.string().nullish(),
	reopenedBy: userSummaryBrief.nullish(),
	replyCount: numeric.nullish(),
	resolvedAt: z.string().nullish(),
	resolvedBy: userSummaryBrief.nullish(),
	state: numeric.nullish(),
	thumbnail: commentAttachmentShape.nullish(),
	topLevel: z.boolean().nullish(),
	user: userSummaryBrief.nullish(),
	userCompany: z.string().nullish(),
	versionId: reference.nullish(),
	viewData: z
		.looseObject({
			angle: numeric.nullish(),
			cameraViewport: z.array(numeric).nullish(),
			isPerspective: z.boolean().nullish(),
			viewMatrix: z.array(numeric).nullish(),
		})
		.nullish(),
	viewRef: z.string().nullish(),
	workspaceId: reference.nullish(),
});
const aclShape = z.looseObject({
	admin: z.boolean().nullish(),
	entries: z
		.array(
			z.looseObject({
				acceptOwnerTransfer: z.boolean().nullish(),
				canConnectionUserEdit: z.boolean().nullish(),
				companyName: z.string().nullish(),
				connectionId: reference.nullish(),
				connectionName: z.string().nullish(),
				connectionUser: z.boolean().nullish(),
				email: z.string().nullish(),
				enterpriseMember: z.boolean().nullish(),
				entryId: reference.nullish(),
				entryState: z.string().nullish(),
				entryType: numeric.nullish(),
				folderInaccessible: z.boolean().nullish(),
				folderName: z.string().nullish(),
				image: z.string().nullish(),
				name: z.string().nullish(),
				objectId: reference.nullish(),
				pendingOwnerTransfer: z.boolean().nullish(),
				permission: numeric.nullish(),
				permissionSet: z.array(z.string()).nullish(),
				proCompanySubtype: numeric.nullish(),
				teamName: z.string().nullish(),
			}),
		)
		.nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	inheritedAcls: z
		.array(
			z.looseObject({
				entries: z.array(z.json()).nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				name: z.string().nullish(),
				objectId: reference.nullish(),
				objectName: z.string().nullish(),
				objectType: numeric.nullish(),
				owner: z.json().nullish(),
				public: z.boolean().nullish(),
				sharedWithSupport: z.boolean().nullish(),
				viewRef: z.string().nullish(),
				visibility: z.string().nullish(),
			}),
		)
		.nullish(),
	name: z.string().nullish(),
	objectId: reference.nullish(),
	objectType: numeric.nullish(),
	owner: ownerShape.nullish(),
	public: z.boolean().nullish(),
	sharedWithSupport: z.boolean().nullish(),
	viewRef: z.string().nullish(),
	visibility: z.string().nullish(),
});
const featureDefinitionResponseShape = z.looseObject({
	btType: z.string().nullish(),
	feature: featureBrief.nullish(),
	featureState: z
		.looseObject({
			btType: z.string().nullish(),
			featureStatus: z.string().nullish(),
			inactive: z.boolean().nullish(),
		})
		.nullish(),
	libraryVersion: numeric.nullish(),
	microversionSkew: z.boolean().nullish(),
	rejectMicroversionSkew: z.boolean().nullish(),
	serializationVersion: z.string().nullish(),
	sourceMicroversion: z.string().nullish(),
});
const publicationShape = z.looseObject({
	canMove: z.boolean().nullish(),
	connectionName: z.string().nullish(),
	connectionNames: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	createdBy: userBasicSummaryShape.nullish(),
	description: z.string().nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	isContainer: z.boolean().nullish(),
	isEnterpriseOwned: z.boolean().nullish(),
	isExternalConnectionResource: z.boolean().nullish(),
	isMutable: z.boolean().nullish(),
	jsonType: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: userBasicSummaryShape.nullish(),
	name: z.string().nullish(),
	owner: ownerShape.nullish(),
	parentId: reference.nullish(),
	projectId: reference.nullish(),
	resourceType: z.string().nullish(),
	treeHref: z.string().nullish(),
	unparentHref: z.string().nullish(),
	viewRef: z.string().nullish(),
	defaultWorkspaceId: reference.nullish(),
	items: z
		.array(
			z.looseObject({
				applicationTarget: z.json().nullish(),
				dataType: z.string().nullish(),
				documentId: reference.nullish(),
				elementId: reference.nullish(),
				elementType: z.string().nullish(),
				encodedConfiguration: z.string().nullish(),
				id: reference.nullish(),
				jsonType: z.string().nullish(),
				partId: reference.nullish(),
				partName: z.string().nullish(),
				partNumber: z.string().nullish(),
				revision: z.string().nullish(),
				revisionId: reference.nullish(),
				state: numeric.nullish(),
				versionId: reference.nullish(),
				versionName: z.string().nullish(),
			}),
		)
		.nullish(),
	notes: z.string().nullish(),
	sequence: z.string().nullish(),
});
const exportTessellatedFacesResponseShape = z.looseObject({
	bodies: z.array(exportTessellatedBodyShape).nullish(),
	bodiesInfo: z
		.looseObject({
			bodies: z.array(z.json()).nullish(),
			btType: z.string().nullish(),
			errorEnum: z.string().nullish(),
			microversionId: z.json().nullish(),
			nodeIdToReferencedProperty: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
	btType: z.string().nullish(),
	combineCompositePartConstituents: z.boolean().nullish(),
	displayData: z
		.looseObject({
			allInsertableDisplayData: z.record(z.string(), z.json()).nullish(),
			annotationsForElement: z.json().nullish(),
			appearanceIdToAppearanceOverride: z
				.record(z.string(), z.json())
				.nullish(),
			assemblyReferenceDisplayData: z.json().nullish(),
			bodyIdToEntityAppearanceSettings: z
				.record(z.string(), z.json())
				.nullish(),
			bodyIdToEntityAppearanceSettingsChanged: z.boolean().nullish(),
			btType: z.string().nullish(),
			cacheablePartStudioDisplayDataVersion: z.string().nullish(),
			debugDescription: z.string().nullish(),
			decalIdToDecal: z.record(z.string(), z.json()).nullish(),
			deterministicIdToAssociatedFeatureIds: z
				.record(z.string(), z.json())
				.nullish(),
			deterministicIdToEntity: z.record(z.string(), z.json()).nullish(),
			deterministicIdToPartDisplayData: z
				.record(z.string(), z.json())
				.nullish(),
			deterministicPartIdToData: z.record(z.string(), z.json()).nullish(),
			dimensions: z.array(z.json()).nullish(),
			displayStateId: reference.nullish(),
			elementId: reference.nullish(),
			featureIdToOperationIndices: z.record(z.string(), z.json()).nullish(),
			fromCache: z.boolean().nullish(),
			fromFullElementId: z.json().nullish(),
			fullElementId: z.json().nullish(),
			incremental: z.boolean().nullish(),
			instanceCount: numeric.nullish(),
			isBase: z.boolean().nullish(),
			isExternal: z.boolean().nullish(),
			isNoop: z.boolean().nullish(),
			keepFromMicroversion: z.boolean().nullish(),
			microversionConfigIntervalAdvancing: z.boolean().nullish(),
			microversionId: z.json().nullish(),
			microversionIdAndConfigurationInterval: z.json().nullish(),
			microversionInterval: z.json().nullish(),
			numberOfSketchEntities: numeric.nullish(),
			partColorCycle: z.json().nullish(),
			partDisplayData: z.array(z.json()).nullish(),
			partIdAndTessellationSettingToBuffers: z
				.record(z.string(), z.json())
				.nullish(),
			partIdToVisibilityScore: z.record(z.string(), z.json()).nullish(),
			sketchFeatureIdAndTessellationSettingToBuffers: z
				.record(z.string(), z.json())
				.nullish(),
			sketchImages: z.record(z.string(), z.json()).nullish(),
			updatedParts: z.array(z.string()).nullish(),
			usage: z.string().nullish(),
			usesMultipleTessellationSettings: z.boolean().nullish(),
			versionForRasterization: z.json().nullish(),
		})
		.nullish(),
	documentId: reference.nullish(),
	elementId: reference.nullish(),
	errorEnum: z.string().nullish(),
	facetPoints: z
		.array(
			z.looseObject({
				btType: z.string().nullish(),
				x: numeric.nullish(),
				y: numeric.nullish(),
				z: numeric.nullish(),
			}),
		)
		.nullish(),
	fullElementId: z
		.looseObject({
			btType: z.string().nullish(),
			configured: z.boolean().nullish(),
			elementId: reference.nullish(),
			microversionId: z.json().nullish(),
			microversionIdAndConfiguration: z.json().nullish(),
			target: z.json().nullish(),
		})
		.nullish(),
	outputFaceAppearances: z.boolean().nullish(),
	outputSeparateFaceNodes: z.boolean().nullish(),
});
const thumbnailShape = z.looseObject({
	href: z.string().nullish(),
	id: reference.nullish(),
	secondarySizes: z.array(z.array(thumbnailSizeShape)).nullish(),
	sizes: z.array(thumbnailSizeShape).nullish(),
});

const accountGetInput = z.strictObject({});
const accountGetSettingsInput = z.strictObject({
	includematerials: z.boolean().optional().describe('The default is true.'),
});
const companiesListInput = z.strictObject({
	uid: z.string().optional(),
	activeOnly: z.boolean().optional().describe('The default is true.'),
	includeAll: z.boolean().optional().describe('The default is false.'),
});
const companiesGetInput = z.strictObject({ cid: segment });
const companiesListUsersInput = z.strictObject({
	cid: segment.describe('Company ID'),
	sortColumn: z
		.string()
		.optional()
		.describe(
			'`createdAt | modifiedAt | name | firstName | lastName | email | light | lastLoginTime | userRole | state | offBoardingDate | makePersonalCopies`. The default is createdAt.',
		),
	sortOrder: z.enum(['asc', 'desc']).optional(),
	q: z
		.string()
		.optional()
		.describe('Search string to filter users by name or email.'),
	includeGlobalPermissions: z
		.boolean()
		.optional()
		.describe(
			'Whether to include global permission info for each user. The default is false.',
		),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe('How many to return. The default is 20.'),
	roleFilter: z
		.array(z.number().int())
		.min(1)
		.optional()
		.describe(
			'Filter by user role ordinal: `0` (OWNER), `1` (ADMIN), `2` (MEMBER). Multiple values allowed. Defaults to all roles.',
		),
	afterDateAdded: moment
		.optional()
		.describe(
			'Filter users added after this date (ISO 8601, e.g. 2026-01-01T00:00:00Z).',
		),
	beforeDateAdded: moment
		.optional()
		.describe(
			'Filter users added before this date (ISO 8601, e.g. 2026-12-31T23:59:59Z).',
		),
});
const companiesFindDocumentsInput = z.strictObject({
	cid: segment,
	name: z.string().min(1),
});
const teamsListInput = z.strictObject({
	query: z.string().optional(),
	filter: z.number().int().optional().describe('The default is 0.'),
	uid: z.string().optional(),
	companyId: identifier.optional(),
	sortColumn: z.string().optional(),
	sortOrder: z.enum(['asc', 'desc']).optional(),
	includeCompanyOwnedTeams: z
		.boolean()
		.optional()
		.describe('The default is true.'),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe('How many to return. The default is 100.'),
});
const teamsGetInput = z.strictObject({ tid: segment });
const teamsListMembersInput = z.strictObject({
	tid: segment,
	sortColumn: z.string().optional(),
	sortOrder: z.enum(['asc', 'desc']).optional(),
	q: z.string().optional(),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(20)
		.optional()
		.describe('How many to return. The default is 20.'),
});
const aliasesListInput = z.strictObject({
	prefix: z
		.string()
		.optional()
		.describe(
			'Filter results to aliases whose name, or a word within the name, starts with this value (case-insensitive).',
		),
	sortColumn: z
		.string()
		.optional()
		.describe(
			'Column to sort results by. Defaults to `name` if not recognized. Ignored when `prefix` is set.',
		),
	sortOrder: z.enum(['asc', 'desc']).optional(),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(20)
		.optional()
		.describe('How many to return. The default is 20.'),
});
const aliasesGetInput = z.strictObject({
	aid: segment.describe('The ID of the alias.'),
});
const aliasesListMembersInput = z.strictObject({
	aid: segment.describe('The ID of the alias.'),
	prefix: z
		.string()
		.optional()
		.describe(
			'Filter results to members whose name, or a word within the name, starts with this value (case-insensitive).',
		),
	sortColumn: z
		.string()
		.optional()
		.describe(
			'Column to sort results by. Defaults to `name` if not recognized. Ignored when `prefix` is set.',
		),
	sortOrder: z.enum(['asc', 'desc']).optional(),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(20)
		.optional()
		.describe('How many to return. The default is 20.'),
});
const documentsListInput = z.strictObject({
	q: z
		.string()
		.optional()
		.describe(
			'Search for documents that contain the given string in the name. Search is not case-sensitive.',
		),
	filter: z
		.number()
		.int()
		.min(0)
		.max(9)
		.optional()
		.describe(
			'Type of documents to search: `0: My Documents | 1: Created | 2: Shared | 3: Trash | 4: Public | 5: Recent | 6: By Owner | 7: By Company | 9: By Team`',
		),
	owner: z
		.string()
		.optional()
		.describe(
			'Owner ID. Can be a user ID, company ID, or team ID, depending on `ownerType`.',
		),
	ownerType: z
		.number()
		.int()
		.min(0)
		.max(2)
		.optional()
		.describe(
			'Type of owner. `0: User | 1: Company | 2: Onshape`. If the owner is a teamId, leave this unspecified. The default is 1.',
		),
	sortColumn: z
		.string()
		.optional()
		.describe(
			'Column by which to sort search results. `name | modifiedAt | createdAt (default) | email | modifiedBy | promotedAt`',
		),
	sortOrder: z.enum(['asc', 'desc']).optional(),
	label: z.string().optional().describe('Label'),
	project: z.string().optional().describe('Project'),
	parentId: identifier.optional().describe('Parent Id'),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(20)
		.optional()
		.describe('How many to return. The default is 20.'),
});
const documentsSearchInput = z.strictObject({
	body: z.strictObject({
		documentFilter: z
			.number()
			.int()
			.optional()
			.describe(
				'Type of documents to search: `0: My Documents | 1: Created | 2: Shared | 3: Trash | 4: Public | 5: Recent | 6: By Owner | 7: By Company | 9: By Team`',
			),
		foundIn: z
			.enum(['ALL', 'WORKSPACES', 'VERSIONS'])
			.optional()
			.describe('Search result found in'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(20)
			.optional()
			.describe(
				'Number of results to return per page. Default value is 20 (also the maximum).',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Offset. Determines where search results begin. Default value is 0.',
			),
		ownerId: identifier
			.optional()
			.describe(
				'Owner ID. Can be a user ID, company ID, or team ID, depending on `ownerType`.',
			),
		parentId: identifier.optional().describe('Search document parent Id'),
		rawQuery: z
			.string()
			.optional()
			.describe(
				'Search for documents that contain the given string in the name. Search is not case-sensitive.',
			),
		sortColumn: z
			.string()
			.optional()
			.describe(
				'Column by which to sort search results. `name | modifiedAt | createdAt (default) | email | modifiedBy | promotedAt`',
			),
		sortOrder: z
			.enum(['asc', 'desc'])
			.describe('desc is the default.')
			.optional(),
		type: z
			.string()
			.optional()
			.describe(
				'Type of owner. `0: User | 1: Company | 2: Onshape`. If the owner is a teamId, leave this unspecified.',
			),
		when: z
			.enum(['ALL', 'LATEST', 'LATEST_PER_HIT'])
			.optional()
			.describe('Search result when'),
	}),
});
const documentsGetInput = z.strictObject({ did: onshapeId });
const documentsGetAccessInput = z.strictObject({ did: onshapeId });
const documentsGetPermissionsInput = z.strictObject({ did: onshapeId });
const documentsCreateInput = z.strictObject({
	body: z.strictObject({
		description: z.string().optional().describe('Document description.'),
		isEmptyContent: z
			.boolean()
			.optional()
			.describe('Set to `true` to generate an empty document.'),
		name: z.string().min(1).describe('Document name.'),
		notRevisionManaged: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to indicate that revisions are not managed for this document.',
			),
		ownerId: identifier
			.optional()
			.describe(
				'If `ownerType=USER`, this is the user ID. If `ownerType=COMPANY`, this is the company ID.',
			),
		ownerType: z
			.number()
			.int()
			.min(0)
			.max(1)
			.optional()
			.describe(
				"The document's owner type. `USER=0` | `COMPANY=1` | `ONSHAPE=2`. The default is 0.",
			),
		tags: z
			.array(z.string().min(1))
			.min(1)
			.max(50)
			.optional()
			.describe('Array of strings to set as tags for the document.'),
	}),
});
const documentsCreateInFolderInput = z.strictObject({
	body: z
		.strictObject({
			description: z.string().optional().describe('Document description.'),
			isEmptyContent: z
				.boolean()
				.optional()
				.describe('Set to `true` to generate an empty document.'),
			name: z.string().min(1).describe('Document name.'),
			notRevisionManaged: z
				.boolean()
				.optional()
				.describe(
					'Set to `true` to indicate that revisions are not managed for this document.',
				),
			ownerId: identifier
				.optional()
				.describe(
					'If `ownerType=USER`, this is the user ID. If `ownerType=COMPANY`, this is the company ID.',
				),
			ownerType: z
				.number()
				.int()
				.min(0)
				.max(1)
				.optional()
				.describe(
					"The document's owner type. `USER=0` | `COMPANY=1` | `ONSHAPE=2`. The default is 0.",
				),
			parentId: onshapeId
				.describe(
					'The folder it goes into. Everyone who can open the folder gets it too.',
				)
				.optional(),
			projectId: identifier
				.optional()
				.describe(
					"The `projectId` of the containing project. Must match the parent folder's `projectId`. Inherited from the parent folder if omitted.",
				),
			tags: z
				.array(z.string().min(1))
				.min(1)
				.max(50)
				.optional()
				.describe('Array of strings to set as tags for the document.'),
		})
		.refine(
			(v) => v.parentId !== undefined || v.projectId !== undefined,
			'Give the folder or the project it goes into',
		),
});
const documentsCreatePublicInput = z.strictObject({
	body: z.strictObject({
		description: z.string().optional().describe('Document description.'),
		isEmptyContent: z
			.boolean()
			.optional()
			.describe('Set to `true` to generate an empty document.'),
		name: z.string().min(1).describe('Document name.'),
		notRevisionManaged: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to indicate that revisions are not managed for this document.',
			),
		ownerId: identifier
			.optional()
			.describe(
				'If `ownerType=USER`, this is the user ID. If `ownerType=COMPANY`, this is the company ID.',
			),
		ownerType: z
			.number()
			.int()
			.min(0)
			.max(1)
			.optional()
			.describe(
				"The document's owner type. `USER=0` | `COMPANY=1` | `ONSHAPE=2`. The default is 0.",
			),
		parentId: onshapeId
			.describe(
				'The folder it goes into. Everyone who can open the folder gets it too.',
			)
			.optional(),
		projectId: identifier
			.optional()
			.describe(
				"The `projectId` of the containing project. Must match the parent folder's `projectId`. Inherited from the parent folder if omitted.",
			),
		tags: z
			.array(z.string().min(1))
			.min(1)
			.max(50)
			.optional()
			.describe('Array of strings to set as tags for the document.'),
	}),
});
const documentsUpdateInput = z.strictObject({
	did: onshapeId,
	body: z
		.strictObject({
			description: z.string().optional().describe('Document description.'),
			name: z.string().min(1).optional().describe('Document name.'),
			notRevisionManaged: z
				.boolean()
				.optional()
				.describe(
					'Set to `true` to indicate that revisions are not managed for this document.',
				),
			tags: z
				.array(z.string())
				.optional()
				.describe('Array of strings to set as tags for the document.'),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const documentsUpdateNotesInput = z.strictObject({
	did: onshapeId,
	body: z.strictObject({ notes: z.string().describe('Document notes.') }),
});
const documentsDeleteInput = z.strictObject({ did: onshapeId });
const documentsDeleteForeverInput = z.strictObject({ did: onshapeId });
const documentsShareInput = z.strictObject({
	did: onshapeId,
	body: z.strictObject({
		entries: z.array(shareEntry).min(1).max(50),
		message: z
			.string()
			.min(1)
			.describe('Goes along with the invitation.')
			.optional(),
		permissionSet: z
			.array(
				z.enum([
					'DELETE',
					'RESHARE',
					'WRITE',
					'READ',
					'LINK',
					'COPY',
					'EXPORT',
					'COMMENT',
				]),
			)
			.min(1)
			.describe('All the rights they get, such as READ, COPY and EXPORT.'),
		update: z
			.boolean()
			.describe('true changes the rights of someone who has access already.')
			.optional(),
	}),
});
const documentsUnshareInput = z.strictObject({
	did: onshapeId,
	entityId: onshapeId.describe(
		'ID of the entity to remove permissions for. Uses `userId`, `companyId`, `teamId`, `documentId`, or `applicationId`, depending on the `entryType` value.',
	),
	entryType: z
		.number()
		.int()
		.min(0)
		.max(5)
		.describe(
			'0 a user, 1 a company, 2 a team, 3 a document, 4 an application.',
		),
});
const documentsSetPublicInput = z
	.strictObject({
		did: onshapeId,
		body: z.strictObject({ public: z.boolean() }),
	})
	.transform((v) => ({ ...v, body: { ...v.body, documentId: v.did } }));
const documentsSetLinkAccessInput = z
	.strictObject({
		did: onshapeId,
		body: z
			.strictObject({
				anonymousAccessAllowed: z.boolean(),
				anonymousAllowsExport: z.boolean().optional(),
			})
			.refine((v) => v.anonymousAccessAllowed || !v.anonymousAllowsExport, {
				path: ['anonymousAllowsExport'],
				message: 'Export needs access',
			}),
	})
	.transform((v) => ({ ...v, body: { ...v.body, documentId: v.did } }));
const documentsCopyInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	body: z.strictObject({
		newName: z.string().min(1).describe('Name for the new document.'),
		ownerId: identifier
			.optional()
			.describe(
				'Owner of the new document. Can be a user ID or company ID, depending on `ownerTypeIndex`.',
			),
		ownerTypeIndex: z
			.number()
			.int()
			.min(0)
			.max(1)
			.optional()
			.describe('Type of owner. `0: User, 1: Company`'),
		repointAppElementVersionRefs: z
			.boolean()
			.optional()
			.describe(
				'`true` to re-point version references in application elements to the initial version in the new document.',
			),
	}),
});
const documentsCopyToFolderInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	body: z
		.strictObject({
			newName: z.string().min(1).describe('Name for the new document.'),
			ownerId: identifier
				.optional()
				.describe(
					'Owner of the new document. Can be a user ID or company ID, depending on `ownerTypeIndex`.',
				),
			ownerTypeIndex: z
				.number()
				.int()
				.min(0)
				.max(1)
				.optional()
				.describe('Type of owner. `0: User, 1: Company`'),
			parentId: onshapeId
				.describe(
					'The folder it goes into. Everyone who can open the folder gets it too.',
				)
				.optional(),
			projectId: identifier
				.optional()
				.describe('Optionally add the new document to the specified project.'),
			repointAppElementVersionRefs: z
				.boolean()
				.optional()
				.describe(
					'`true` to re-point version references in application elements to the initial version in the new document.',
				),
		})
		.refine(
			(v) => v.parentId !== undefined || v.projectId !== undefined,
			'Give the folder or the project it goes into',
		),
});
const documentsCopyPublicInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	body: z.strictObject({
		newName: z.string().min(1).describe('Name for the new document.'),
		ownerId: identifier
			.optional()
			.describe(
				'Owner of the new document. Can be a user ID or company ID, depending on `ownerTypeIndex`.',
			),
		ownerTypeIndex: z
			.number()
			.int()
			.min(0)
			.max(1)
			.optional()
			.describe('Type of owner. `0: User, 1: Company`'),
		parentId: onshapeId
			.describe(
				'The folder it goes into. Everyone who can open the folder gets it too.',
			)
			.optional(),
		projectId: identifier
			.optional()
			.describe('Optionally add the new document to the specified project.'),
		repointAppElementVersionRefs: z
			.boolean()
			.optional()
			.describe(
				'`true` to re-point version references in application elements to the initial version in the new document.',
			),
	}),
});
const versionsListInput = z.strictObject({
	did: onshapeId,
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(0)
		.describe('How many to return. 0, the default, is all.')
		.optional(),
});
const versionsGetInput = z.strictObject({
	did: onshapeId,
	vid: onshapeId,
	parents: z.boolean().optional().describe('The default is false.'),
	linkDocumentId: linked,
});
const versionsCreateInput = z
	.strictObject({
		did: onshapeId,
		body: z.strictObject({
			description: z.string().optional(),
			microversionId: onshapeId
				.describe('Save this earlier state in place of the present one.')
				.optional(),
			name: z.string().min(1),
			workspaceId: onshapeId,
		}),
	})
	.transform((v) => ({ ...v, body: { ...v.body, documentId: v.did } }));
const workspacesListInput = z.strictObject({ did: onshapeId });
const workspacesCreateInput = z
	.strictObject({
		did: onshapeId,
		body: z
			.strictObject({
				description: z.string().optional(),
				microversionId: onshapeId.optional(),
				name: z.string().min(1),
				versionId: onshapeId.describe('The version to start from.').optional(),
			})
			.refine(
				(v) => v.versionId !== undefined || v.microversionId !== undefined,
				{
					path: ['versionId'],
					message: 'Give the version or the microversion to start from',
				},
			),
	})
	.transform((v) => ({ ...v, body: { ...v.body, documentId: v.did } }));
const workspacesDeleteInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
});
const workspacesGetHistoryInput = z.strictObject({
	did: onshapeId,
	wm: wmKind,
	wmid: onshapeId,
});
const workspacesGetMicroversionInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
});
const workspacesPreviewMergeInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	linkDocumentId: linked,
	sourceType: z
		.enum(['w', 'v'])
		.describe('What sourceId is: a workspace (w) or a version (v).'),
	sourceId: onshapeId,
});
const workspacesMergeInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	body: z.strictObject({
		defaultMergeStrategy: z
			.enum(['MERGE', 'KEEP', 'REPLACE'])
			.describe(
				'For every tab: merge both, keep the target, or replace it with the source.',
			),
		id: onshapeId.describe('The workspace or version to merge from.'),
		mergeStrategyElementOverrides: z
			.record(onshapeId, z.enum(['MERGE', 'KEEP', 'REPLACE']))
			.describe('Another choice for single tabs, by the ID of the tab.')
			.optional(),
		type: z
			.string()
			.min(1)
			.describe(
				'What the ID is: version or workspace. The reference does not list the values.',
			),
	}),
});
const workspacesRestoreInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	vm: z
		.enum(['v', 'm'])
		.describe('What vmid is: a version (v) or a microversion (m).'),
	vmid: onshapeId,
	linkDocumentId: linked,
	body: z
		.strictObject({
			defaultRestoreStrategy: z
				.enum(['KEEP', 'REPLACE'])
				.describe(
					'For every tab: keep it as it is, or replace it with the earlier one.',
				)
				.optional(),
			elementIdToStrategyOverride: z
				.record(onshapeId, z.enum(['KEEP', 'REPLACE']))
				.describe('Another choice for single tabs, by the ID of the tab.')
				.optional(),
		})
		.optional(),
});
const elementsListInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	linkDocumentId: linked,
	elementType: z.string().optional(),
	elementId: identifier.optional(),
	withThumbnails: z.boolean().optional().describe('The default is false.'),
	withZipContents: z
		.boolean()
		.optional()
		.describe(
			'When true, returns the names of the files inside each zip file tab. Ignored if the document contains more than 10 zip files. The default is false.',
		),
});
const elementsGetContentsInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	linkDocumentId: linked,
	elementType: z
		.enum([
			'PARTSTUDIO',
			'ASSEMBLY',
			'DRAWING',
			'FEATURESTUDIO',
			'BLOB',
			'APPLICATION',
			'TABLE',
			'BILLOFMATERIALS',
			'VARIABLESTUDIO',
			'PUBLICATIONITEM',
			'IMPORTSTUDIO',
			'UNKNOWN',
		])
		.optional()
		.describe(
			'If specified, information for elements of this type are returned. Note, the folder structure is not affected by this filter.',
		),
	elementId: identifier
		.optional()
		.describe(
			'If specified, only the element with this id is returned. Note, the folder structure is not affected by this filter.',
		),
	withZipContents: z
		.boolean()
		.optional()
		.describe(
			'When true, returns the names of the files inside each zip file tab. Ignored if the document contains more than 10 zip files. The default is false.',
		),
});
const elementsGetUnitsInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	linkDocumentId: linked,
});
const elementsListInsertablesInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	elementId: identifier.optional(),
	configuration: config,
	linkDocumentId: linked,
	includeElementGroups: z
		.boolean()
		.optional()
		.describe(
			'Whether to include the element group object in the response (versions only). The default is false.',
		),
	includeParts: z.boolean().optional().describe('The default is false.'),
	includeSurfaces: z.boolean().optional().describe('The default is false.'),
	includeSketches: z.boolean().optional().describe('The default is false.'),
	includeReferenceFeatures: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	includeAssemblies: z.boolean().optional().describe('The default is false.'),
	includeFeatureStudios: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	includeBlobs: z.boolean().optional().describe('The default is false.'),
	allowedBlobMimeTypes: z.string().optional(),
	excludeNewerFSVersions: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	maxFeatureScriptVersion: z.number().int().optional(),
	includePartStudios: z.boolean().optional().describe('The default is false.'),
	includeNonEmptyPartStudios: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	includeFeatures: z.boolean().optional().describe('The default is false.'),
	includeMeshes: z.boolean().optional().describe('The default is false.'),
	includeWires: z.boolean().optional().describe('The default is false.'),
	includeFlattenedBodies: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	includeApplications: z.boolean().optional().describe('The default is false.'),
	allowedApplicationMimeTypes: z.string().optional(),
	includeCompositeParts: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	includeFSTables: z.boolean().optional().describe('The default is false.'),
	includeFSComputedPartPropertyFunctions: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	includeVariables: z.boolean().optional().describe('The default is false.'),
	includeVariableStudios: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	allowedBlobExtensions: z.string().optional(),
	isObsoletion: z.boolean().optional().describe('The default is false.'),
});
const elementsListLatestInsertablesInput = z.strictObject({
	did: onshapeId,
	includeParts: z.boolean().optional().describe('The default is false.'),
	includeSurfaces: z.boolean().optional().describe('The default is false.'),
	includeSketches: z.boolean().optional().describe('The default is false.'),
	includeReferenceFeatures: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	includeAssemblies: z.boolean().optional().describe('The default is false.'),
	includeFeatureStudios: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	includeBlobs: z.boolean().optional().describe('The default is false.'),
	allowedBlobMimeTypes: z.string().optional(),
	excludeNewerFSVersions: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	maxFeatureScriptVersion: z.number().int().optional(),
	includePartStudios: z.boolean().optional().describe('The default is false.'),
	includeNonEmptyPartStudios: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	includeFeatures: z.boolean().optional().describe('The default is false.'),
	includeMeshes: z.boolean().optional().describe('The default is false.'),
	includeWires: z.boolean().optional().describe('The default is false.'),
	includeFlattenedBodies: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	includeApplications: z.boolean().optional().describe('The default is false.'),
	allowedApplicationMimeTypes: z.string().optional(),
	includeCompositeParts: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	includeFSTables: z.boolean().optional().describe('The default is false.'),
	includeFSComputedPartPropertyFunctions: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	includeVariables: z.boolean().optional().describe('The default is false.'),
	includeVariableStudios: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	allowedBlobExtensions: z.string().optional(),
	isObsoletion: z.boolean().optional().describe('The default is false.'),
});
const elementsCopyInput = z
	.strictObject({
		did: onshapeId,
		wid: onshapeId,
		body: z.strictObject({
			anchorElementId: onshapeId
				.describe('Put the copy after this tab. Otherwise it goes to the end.')
				.optional(),
			documentIdSource: onshapeId,
			elementIdSource: onshapeId,
			isGroupAnchor: z.boolean().optional(),
			workspaceIdSource: onshapeId,
		}),
	})
	.refine((v) => v.body.documentIdSource === v.did, {
		path: ['body', 'documentIdSource'],
		message:
			'This comes from another document. Use elements.copyFromDocument for that, which asks for approval',
	});
const elementsMoveInput = z
	.strictObject({
		did: onshapeId,
		wid: onshapeId,
		body: z.strictObject({
			anchorElementId: onshapeId
				.describe('Put them after this tab.')
				.optional(),
			description: z.string().optional(),
			elements: z.array(onshapeId).min(1).max(100),
			sourceVersionName: z
				.string()
				.optional()
				.describe('Name of version to move elements from (source).'),
			targetDocumentId: onshapeId,
			targetVersionName: z
				.string()
				.optional()
				.describe('Name of version to move elements to (target).'),
			targetWorkspaceId: onshapeId,
		}),
	})
	.transform((v) => ({
		...v,
		body: { ...v.body, sourceDocumentId: v.did, sourceWorkspaceId: v.wid },
	}));
const elementsDeleteInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
});
const elementsUpdateReferencesInput = z
	.strictObject({
		did: onshapeId,
		wid: onshapeId,
		eid: onshapeId,
		body: z.strictObject({
			editDescription: z
				.string()
				.min(1)
				.describe('Shows in the history.')
				.optional(),
			referenceUpdates: z
				.array(
					z.strictObject({
						fromReference: z
							.strictObject({
								documentId: onshapeId.optional(),
								versionId: onshapeId.optional(),
								workspaceId: onshapeId.optional(),
								elementId: onshapeId.optional(),
								elementType: z.string().min(1).optional(),
								partId: z.string().min(1).optional(),
								partNumber: z.string().min(1).optional(),
								revision: z.string().min(1).optional(),
								apiConfiguration: z.string().min(1).optional(),
							})
							.refine(
								(v) => Object.values(v).some((x) => x !== undefined),
								'Name the document, the tab or the part',
							),
						toReference: z
							.strictObject({
								documentId: onshapeId.optional(),
								versionId: onshapeId.optional(),
								workspaceId: onshapeId.optional(),
								elementId: onshapeId.optional(),
								elementType: z.string().min(1).optional(),
								partId: z.string().min(1).optional(),
								partNumber: z.string().min(1).optional(),
								revision: z.string().min(1).optional(),
								apiConfiguration: z.string().min(1).optional(),
							})
							.refine(
								(v) => Object.values(v).some((x) => x !== undefined),
								'Name the document, the tab or the part',
							),
						idsToUpdate: z
							.array(z.string().min(1))
							.optional()
							.describe('Only these instances.'),
						ignoreChildren: z.boolean().optional(),
					}),
				)
				.min(1)
				.max(100),
		}),
	})
	.refine(
		(v) =>
			v.body.referenceUpdates.every(
				({ fromReference: from, toReference: to }) =>
					[undefined, v.did, from.documentId].includes(to.documentId),
			),
		{
			path: ['body', 'referenceUpdates'],
			message:
				'This comes from another document. Use elements.updateReferencesToDocument for that, which asks for approval',
		},
	)
	.refine(
		(v) => !v.body.referenceUpdates.some((u) => byRevision(u.toReference)),
		{
			path: ['body', 'referenceUpdates'],
			message:
				'A part number or a revision can bring in a part of another document. Use elements.updateReferencesToDocument for that, which asks for approval',
		},
	)
	.refine(
		(v) =>
			v.body.referenceUpdates.every(
				({ toReference: to }) =>
					to.documentId !== undefined ||
					(to.versionId === undefined && (to.workspaceId ?? v.wid) === v.wid),
			),
		{
			path: ['body', 'referenceUpdates'],
			message:
				'Give the documentId of this version or workspace too. It can be another document. Use elements.updateReferencesToDocument for that, which asks for approval',
		},
	);
const elementsUpdateToLatestInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({ elements: z.array(onshapeId).min(1).max(100) }),
});
const elementsGetConfigurationInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
});
const elementsReplaceConfigurationInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		configurationParameters: z
			.array(z.looseObject({ btType: z.string().min(1) }))
			.max(500),
		currentConfiguration: z
			.array(z.looseObject({ btType: z.string().min(1) }))
			.max(500)
			.optional(),
		rejectMicroversionSkew: z
			.boolean()
			.describe(
				'true refuses the change when the tab has changed since sourceMicroversion.',
			)
			.optional(),
		serializationVersion: z
			.string()
			.min(1)
			.describe('As the reply you read names it.')
			.optional(),
		sourceMicroversion: z
			.string()
			.min(1)
			.describe('The microversion you read, as the reply names it.')
			.optional(),
	}),
});
const elementsEncodeConfigurationInput = z.strictObject({
	did: onshapeId,
	eid: onshapeId,
	versionId: identifier.optional(),
	linkDocumentId: linked,
	body: z.strictObject({
		parameters: z
			.array(
				z.strictObject({
					parameterId: z.string().min(1),
					parameterValue: z.string().min(1),
				}),
			)
			.min(1)
			.max(100),
	}),
});
const elementsDecodeConfigurationInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	cid: z
		.string()
		.min(1)
		.refine(
			(v) => !/^\.{1,2}$/.test(v) && !/[\\/%?#\s]/.test(v),
			'Use the configuration text as it is',
		)
		.describe('The configuration text.'),
	linkDocumentId: linked,
	includeDisplay: z.boolean().optional().describe('The default is false.'),
	configurationIsId: z.boolean().optional().describe('The default is false.'),
});
const elementsListFormatsInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	checkContent: z.boolean().optional().describe('The default is true.'),
	configuration: config,
});
const foldersGetAccessInput = z.strictObject({ fid: onshapeId });
const foldersShareInput = z.strictObject({
	fid: onshapeId,
	body: z.strictObject({
		entries: z.array(shareEntry).min(1).max(50),
		message: z
			.string()
			.min(1)
			.describe('Goes along with the invitation.')
			.optional(),
		permissionSet: z
			.array(
				z.enum([
					'DELETE',
					'RESHARE',
					'WRITE',
					'READ',
					'LINK',
					'COPY',
					'EXPORT',
					'COMMENT',
				]),
			)
			.min(1)
			.describe('All the rights they get, such as READ, COPY and EXPORT.'),
		update: z
			.boolean()
			.describe('true changes the rights of someone who has access already.')
			.optional(),
	}),
});
const foldersUnshareInput = z.strictObject({
	fid: onshapeId,
	eid: onshapeId.describe('The user, company or team.'),
	entryType: z
		.number()
		.int()
		.min(0)
		.max(5)
		.describe(
			'0 a user, 1 a company, 2 a team, 3 a document, 4 an application.',
		),
});
const assembliesCreateInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	body: z.strictObject({
		name: z
			.string()
			.min(1)
			.describe(
				'The name of the element being created. If blank, a name will be auto-generated.',
			),
	}),
});
const assembliesGetInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	explodedViewId: identifier
		.optional()
		.describe(
			'ID of an exploded view in which to evaluate occurrence positions. assemblies.listExplodedViews has them. Applies only to endpoints that compute occurrence positions or geometry, such as the assembly definition, bounding boxes, and shaded views; ignored otherwise.',
		),
	includeMateFeatures: z
		.boolean()
		.optional()
		.describe(
			'Whether to include mates and other assembly features in the `features` list of the root assembly and each subassembly. The default is false.',
		),
	includeNonSolids: z
		.boolean()
		.optional()
		.describe(
			'Whether to include surface, sketch, and composite part instances. If `false`, only solid part instances are returned. The default is false.',
		),
	includeMateConnectors: z
		.boolean()
		.optional()
		.describe(
			'Whether to include mate connectors in the features and parts lists. Has no effect unless `includeMateFeatures` is also `true`. The default is false.',
		),
	excludeSuppressed: z
		.boolean()
		.optional()
		.describe(
			'Whether or not to exclude suppressed instances/mate features in response. The default is false.',
		),
});
const assembliesGetBomInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	bomColumnIds: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'Ids of the columns to include, or all columns if empty. BOM column ids correspond to metadata property ids.',
		),
	indented: z
		.boolean()
		.optional()
		.describe(
			'Return the Structured BOM table with all rows collapsed, otherwise returns the Flattened BOM. The default is true.',
		),
	multiLevel: z
		.boolean()
		.optional()
		.describe(
			'Return the Structured BOM table with all rows expanded. Ignored if indented is false. The default is false.',
		),
	generateIfAbsent: z
		.boolean()
		.optional()
		.describe(
			'Return the BOM table data even if the BOM does not exist. If this is false and the BOM does not exist, a 404 status code will be returned. This option is highly recommended. The default is false.',
		),
	templateId: identifier
		.optional()
		.describe(
			'The id of the BOM table template to use when generating the table.',
		),
	includeExcluded: z
		.boolean()
		.optional()
		.describe('Include items that have been excluded from the BOM table.'),
	onlyVisibleColumns: z
		.boolean()
		.optional()
		.describe(
			'Only return data for visible columns, instead of all possible columns.',
		),
	ignoreSubassemblyBomBehavior: z
		.boolean()
		.optional()
		.describe(
			"Ignore the 'Subassembly BOM behavior' property when constructing the BOM table.",
		),
	includeItemMicroversions: z
		.boolean()
		.optional()
		.describe(
			'Include element microversions and version metadata microversions in the JSON. The default is false.',
		),
	includeTopLevelAssemblyRow: z
		.boolean()
		.optional()
		.describe(
			'Include top-level assembly row when constructing the BOM table. The default is false.',
		),
	thumbnail: z
		.boolean()
		.optional()
		.describe('Return thumbnail info. The default is false.'),
	respectSubassemblyBomBehavior: z
		.boolean()
		.optional()
		.describe(
			'Force respect subassembly BOM Behavior Property. The default is false.',
		),
});
const assembliesCreateBomTabInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
});
const assembliesGetBoundingBoxesInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	explodedViewId: identifier
		.optional()
		.describe(
			'ID of an exploded view in which to evaluate occurrence positions. assemblies.listExplodedViews has them. Applies only to endpoints that compute occurrence positions or geometry, such as the assembly definition, bounding boxes, and shaded views; ignored otherwise.',
		),
	includeHidden: z
		.boolean()
		.optional()
		.describe('Whether or not to include bounding boxes for hidden parts.'),
	displayStateId: identifier
		.optional()
		.describe('assemblies.listDisplayStates has them.'),
	namedPositionId: identifier
		.optional()
		.describe(
			'The named position ID of the assembly. assemblies.listNamedPositions has them.',
		),
	includeSketches: z
		.boolean()
		.optional()
		.describe(
			'Whether to include sketches from the instanced Part Studios in the bounding box. The default is false.',
		),
});
const assembliesListDisplayStatesInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
});
const assembliesListExplodedViewsInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	explodedViewId: identifier
		.optional()
		.describe(
			'ID of an exploded view in which to evaluate occurrence positions. assemblies.listExplodedViews has them. Applies only to endpoints that compute occurrence positions or geometry, such as the assembly definition, bounding boxes, and shaded views; ignored otherwise.',
		),
});
const assembliesListNamedPositionsInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	explodedViewId: identifier
		.optional()
		.describe(
			'ID of an exploded view in which to evaluate occurrence positions. assemblies.listExplodedViews has them. Applies only to endpoints that compute occurrence positions or geometry, such as the assembly definition, bounding boxes, and shaded views; ignored otherwise.',
		),
});
const assembliesGetMassPropertiesInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	namedPositionId: identifier
		.optional()
		.describe(
			'The named position ID of the assembly. assemblies.listNamedPositions has them.',
		),
});
const assembliesListFeaturesInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	explodedViewId: identifier
		.optional()
		.describe(
			'ID of an exploded view in which to evaluate occurrence positions. assemblies.listExplodedViews has them. Applies only to endpoints that compute occurrence positions or geometry, such as the assembly definition, bounding boxes, and shaded views; ignored otherwise.',
		),
	featureId: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('ID of a feature; repeat query param to add more than one'),
});
const assembliesListFeatureSpecsInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
});
const assembliesGetShadedViewsInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	explodedViewId: identifier
		.optional()
		.describe(
			'ID of an exploded view in which to evaluate occurrence positions. assemblies.listExplodedViews has them. Applies only to endpoints that compute occurrence positions or geometry, such as the assembly definition, bounding boxes, and shaded views; ignored otherwise.',
		),
	viewMatrix: z
		.string()
		.min(1)
		.describe(
			'front, back, top, bottom, left, right, or 12 numbers with commas between them.',
		)
		.optional(),
	outputHeight: z
		.number()
		.int()
		.min(1)
		.max(4096)
		.optional()
		.describe('Output image height (in pixels). The default is 500.'),
	outputWidth: z
		.number()
		.int()
		.min(1)
		.max(4096)
		.optional()
		.describe('Output image width (in pixels). The default is 500.'),
	pixelSize: z
		.number()
		.optional()
		.describe(
			'Height and width represented by each pixel (in meters). If the value is 0, the display will be sized to fit the output image dimensions. The default is 0.003.',
		),
	edges: z
		.enum(['show', 'hide'])
		.optional()
		.describe(
			'The treatment to be applied to edges in the display. Options are show: show visible edges, hide: hide visible edges. The default is show.',
		),
	showAllParts: z
		.boolean()
		.optional()
		.describe(
			'Whether or not all parts should be shown in the element, regardless of user setting. If false, the visibility setting made by the user will be reflected in the image. If true, all parts will be shown. The default is false.',
		),
	includeSurfaces: z
		.boolean()
		.optional()
		.describe(
			'Whether or not surfaces should be shown in the element. It is applicable only when showAllParts is true. If false, surfaces will be excluded. If true, all surfaces will be shown. The default is true.',
		),
	useAntiAliasing: z
		.boolean()
		.optional()
		.describe(
			'If true, an anti-aliasing factor will be used to smooth model boundaries in the final image result. If false, the image will be rasterized at the given resolution. Setting to true can have negative performance implications with respect to rendering time and memory usage. The default is false.',
		),
	includeWires: z
		.boolean()
		.optional()
		.describe(
			'Whether wire bodies should be shown in the image. The default is false.',
		),
	displayStateId: identifier
		.optional()
		.describe('assemblies.listDisplayStates has them.'),
	namedPositionId: identifier
		.optional()
		.describe(
			'The named position ID of the assembly. assemblies.listNamedPositions has them.',
		),
});
const assembliesListNamedViewsInput = z.strictObject({
	did: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	skipPerspective: z
		.boolean()
		.optional()
		.describe(
			'Whether views with a perspective projection should be omitted. The default is true.',
		),
	includeSectionCutViews: z
		.boolean()
		.optional()
		.describe(
			'Whether to include named views that have section cuts applied. The default is false.',
		),
});
const assembliesAddFeatureInput = z
	.strictObject({
		did: onshapeId,
		wid: onshapeId,
		eid: onshapeId,
		body: z.strictObject({
			feature: feature,
			rejectMicroversionSkew: z
				.boolean()
				.describe(
					'true refuses the change when the tab has changed since sourceMicroversion.',
				)
				.optional(),
			serializationVersion: z
				.string()
				.min(1)
				.describe('As the reply you read names it.')
				.optional(),
			sourceMicroversion: z
				.string()
				.min(1)
				.describe('The microversion you read, as the reply names it.')
				.optional(),
		}),
	})
	.refine((v) => !namesOther(v.body.feature, v.did), {
		path: ['body', 'feature'],
		message:
			'This feature names another document, which is not possible here. Bring in its parts with assemblies.insertInstanceFromDocument, or make this feature in Onshape',
	});
const assembliesUpdateFeatureInput = z
	.strictObject({
		did: onshapeId,
		wid: onshapeId,
		eid: onshapeId,
		fid: modelId.describe('The featureId, the same as in the feature itself.'),
		body: z.strictObject({
			feature: wholeFeature,
			rejectMicroversionSkew: z
				.boolean()
				.describe(
					'true refuses the change when the tab has changed since sourceMicroversion.',
				)
				.optional(),
			serializationVersion: z
				.string()
				.min(1)
				.describe('As the reply you read names it.')
				.optional(),
			sourceMicroversion: z
				.string()
				.min(1)
				.describe('The microversion you read, as the reply names it.')
				.optional(),
		}),
	})
	.refine((v) => v.body.feature.featureId === v.fid, {
		path: ['body', 'feature', 'featureId'],
		message: 'Give the same featureId as in fid',
	})
	.refine((v) => !namesOther(v.body.feature, v.did), {
		path: ['body', 'feature'],
		message:
			'This feature names another document, which is not possible here. Bring in its parts with assemblies.insertInstanceFromDocument, or make this feature in Onshape',
	});
const assembliesDeleteFeatureInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	fid: modelId.describe(
		'The ID of the feature to delete. Give it as it was read. The client encodes it.',
	),
});
const assembliesInsertInstanceInput = z
	.strictObject({
		did: onshapeId,
		wid: onshapeId,
		eid: onshapeId,
		body: z.strictObject({
			configuration: z
				.string()
				.optional()
				.describe(
					'The configuration, as elements.encodeConfiguration returns it.',
				),
			documentId: onshapeId.describe(
				"ID of the document that contains the element to insert. Required. If this differs from the assembly's document, `versionId` is also required.",
			),
			elementId: onshapeId
				.optional()
				.describe('ID of the Part Studio or assembly to insert from.'),
			featureId: z.string().min(1).describe('For a sketch.').optional(),
			includePartTypes: z
				.array(
					z.enum([
						'PARTS',
						'SKETCHES',
						'SURFACES',
						'FLATTENED_PARTS',
						'COMPOSITE_PARTS',
						'PART_STUDIOS',
						'WIRES',
						'PARAMETRIC_PART_STUDIOS',
						'UNKNOWN',
					]),
				)
				.optional()
				.describe(
					'Types of bodies to include when `isWholePartStudio` is `true`. Defaults to `PARTS`. Ignored otherwise.',
				),
			isAssembly: z
				.boolean()
				.optional()
				.describe('Set to `true` to insert an assembly.'),
			isFixed: z
				.boolean()
				.optional()
				.describe('Whether the inserted instance is fixed in place.'),
			isHidden: z
				.boolean()
				.optional()
				.describe('Whether the inserted instance is hidden.'),
			isSuppressed: z
				.boolean()
				.optional()
				.describe('Whether the inserted instance is suppressed.'),
			isWholePartStudio: z
				.boolean()
				.optional()
				.describe(
					'Set to `true` to insert a whole Part Studio. Ignored if `isAssembly` is `true`.',
				),
			microversionId: onshapeId
				.optional()
				.describe(
					'ID of the document microversion in which to look up `partId` or `featureId`. Not allowed when inserting from another document.',
				),
			partId: z
				.string()
				.min(1)
				.optional()
				.describe(
					'ID of the part to insert. Used when `isAssembly` and `isWholePartStudio` are `false`.',
				),
			partNumber: z
				.string()
				.optional()
				.describe(
					'Only for assemblies.insertInstanceFromDocument, because it can be of another document.',
				),
			revision: z
				.string()
				.optional()
				.describe(
					'Only for assemblies.insertInstanceFromDocument, because it can be of another document.',
				),
			versionId: onshapeId
				.optional()
				.describe(
					'ID of the version to insert from. Required when inserting from another document. If omitted, the instance references the current workspace.',
				),
		}),
	})
	.refine((v) => (v.body.documentId ?? v.did) === v.did, {
		path: ['body', 'documentId'],
		message:
			'This comes from another document. Use assemblies.insertInstanceFromDocument for that, which asks for approval',
	})
	.refine((v) => !byRevision(v.body), {
		path: ['body'],
		message:
			'A part number or a revision can bring in a part of another document. Use assemblies.insertInstanceFromDocument for that, which asks for approval',
	});
const assembliesInsertInstancesInput = z
	.strictObject({
		did: onshapeId,
		wid: onshapeId,
		eid: onshapeId,
		body: z.strictObject({
			transformGroups: z
				.array(
					z.strictObject({
						instances: z
							.array(
								z.strictObject({
									configuration: z
										.string()
										.optional()
										.describe(
											'The configuration, as elements.encodeConfiguration returns it.',
										),
									documentId: identifier.describe(
										"ID of the document that contains the element to insert. Required. If this differs from the assembly's document, `versionId` is also required.",
									),
									elementId: identifier
										.optional()
										.describe(
											'ID of the Part Studio or assembly to insert from.',
										),
									featureId: identifier
										.optional()
										.describe(
											'ID of a Part Studio feature to insert. Used only when `isAssembly` and `isWholePartStudio` are `false` and `partId` is blank. Currently only sketch features are supported.',
										),
									includePartTypes: z
										.array(
											z.enum([
												'PARTS',
												'SKETCHES',
												'SURFACES',
												'FLATTENED_PARTS',
												'COMPOSITE_PARTS',
												'PART_STUDIOS',
												'WIRES',
												'PARAMETRIC_PART_STUDIOS',
												'UNKNOWN',
											]),
										)
										.optional()
										.describe(
											'Types of bodies to include when `isWholePartStudio` is `true`. Defaults to `PARTS`. Ignored otherwise.',
										),
									isAssembly: z
										.boolean()
										.optional()
										.describe('Set to `true` to insert an assembly.'),
									isFixed: z
										.boolean()
										.optional()
										.describe(
											'Whether the inserted instance is fixed in place.',
										),
									isHidden: z
										.boolean()
										.optional()
										.describe('Whether the inserted instance is hidden.'),
									isSuppressed: z
										.boolean()
										.optional()
										.describe('Whether the inserted instance is suppressed.'),
									isWholePartStudio: z
										.boolean()
										.optional()
										.describe(
											'Set to `true` to insert a whole Part Studio. Ignored if `isAssembly` is `true`.',
										),
									microversionId: identifier
										.optional()
										.describe(
											'ID of the document microversion in which to look up `partId` or `featureId`. Not allowed when inserting from another document.',
										),
									partId: identifier
										.optional()
										.describe(
											'ID of the part to insert. Used when `isAssembly` and `isWholePartStudio` are `false`.',
										),
									partNumber: z
										.string()
										.optional()
										.describe(
											'Only for assemblies.insertInstancesFromDocument, because it can be of another document.',
										),
									revision: z
										.string()
										.optional()
										.describe(
											'Only for assemblies.insertInstancesFromDocument, because it can be of another document.',
										),
									versionId: identifier
										.optional()
										.describe(
											'ID of the version to insert from. Required when inserting from another document. If omitted, the instance references the current workspace.',
										),
								}),
							)
							.optional()
							.describe(
								"Instances to insert and position with this group's transform.",
							),
						transform: z
							.array(z.number())
							.optional()
							.describe(
								'Transform matrix as 9, 12, or 16 values in row-major order: a 3x3 rotation matrix, a 3x4 matrix (rotation followed by a translation column), or a 4x4 matrix. Translations are in meters. The transform must be rigid.',
							),
					}),
				)
				.describe(
					'Groups of instances to insert, each with the transform to apply to its instances. Must not be empty.',
				),
		}),
	})
	.refine(
		(v) =>
			v.body.transformGroups.every((g) =>
				(g.instances ?? []).every((i) => (i.documentId ?? v.did) === v.did),
			),
		{
			path: ['body', 'transformGroups'],
			message:
				'This comes from another document. Use assemblies.insertInstancesFromDocument for that, which asks for approval',
		},
	)
	.refine(
		(v) => !v.body.transformGroups.some((g) => g.instances?.some(byRevision)),
		{
			path: ['body', 'transformGroups'],
			message:
				'A part number or a revision can bring in a part of another document. Use assemblies.insertInstancesFromDocument for that, which asks for approval',
		},
	);
const assembliesDeleteInstanceInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	nid: modelId.describe('Node ID.'),
});
const assembliesMoveInstancesInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		isRelative: z
			.boolean()
			.describe('true moves from the present place, false sets the place.'),
		occurrences: z
			.array(
				z.strictObject({
					path: z
						.array(z.string().min(1))
						.min(1)
						.describe('IDs of the instances from the top down.'),
				}),
			)
			.min(1)
			.max(500),
		transform: z
			.array(z.number())
			.refine((v) => [9, 12, 16].includes(v.length), 'Give 9, 12 or 16 values')
			.describe(
				'Row by row: a 3 by 3 rotation, the same with the move as a fourth column, or a 4 by 4 matrix.',
			),
	}),
});
const assembliesModifyInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	body: z
		.strictObject({
			editDescription: z
				.string()
				.max(32)
				.optional()
				.describe('Short description of the modification.'),
			suppressionStates: z
				.record(
					z.string(),
					z.strictObject({
						configuredValue: z
							.strictObject({
								configurationParameterId: identifier
									.optional()
									.describe(
										'The id of the configuration input that drives this value.',
									),
								configurationToValue: z
									.record(z.string(), z.string())
									.optional()
									.describe(
										'Map from configuration option id to string value.',
									),
							})
							.optional()
							.describe(
								'A value that varies per option of a configuration input.',
							),
						value: z
							.string()
							.optional()
							.describe('The string value, if not configured'),
					}),
				)
				.optional()
				.describe(
					'Suppression states keyed by node id. Each value is either a plain suppression state (`value`: `"true"` or `"false"`) or a configuration-controlled suppression state (`configuredValue`: a configuration parameter id and a map from configuration option id to `"true"` or `"false"`).',
				),
			transformDefinitions: z
				.array(
					z.strictObject({
						isRelative: z
							.boolean()
							.describe(
								"If `true`, the transform is applied relative to each occurrence's current position. If `false`, occurrences are moved to the absolute position given by the transform.",
							),
						occurrences: z
							.array(
								z.strictObject({
									btType: z
										.string()
										.optional()
										.describe('Type of JSON object.'),
									fullPathAsString: z.string().optional(),
									headInstanceId: identifier.optional(),
									internalOccurrence: z.boolean().optional(),
									path: z.array(z.string()).optional(),
									rootOccurrence: z.boolean().optional(),
									tailInstanceId: identifier.optional(),
								}),
							)
							.describe(
								'Occurrences to transform. Each occurrence is identified by its path of instance IDs from the root assembly. Must not be empty.',
							),
						transform: z
							.array(z.number())
							.describe(
								'Transform matrix as 9, 12, or 16 values in row-major order: a 3x3 rotation matrix, a 3x4 matrix (rotation followed by a translation column), or a 4x4 matrix. Translations are in meters. The transform must be rigid.',
							),
					}),
				)
				.optional()
				.describe('Occurrence transform definitions.'),
		})
		.refine(
			(v) =>
				Object.entries(v).some(
					([k, x]) => k !== 'editDescription' && x !== undefined,
				),
			'Say what to change',
		)
		.optional(),
});
const assembliesSetDesignatorsInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	body: z.strictObject({
		designators: z
			.record(z.string().min(1), z.json())
			.describe('By the ID of the instance.'),
	}),
});
const assembliesGetMateValuesInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
});
const assembliesSetMateValuesInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		mateValues: z
			.array(
				z.looseObject({
					featureId: z.string().min(1),
					jsonType: z.string().min(1),
				}),
			)
			.min(1)
			.max(100)
			.describe('In the form that assemblies.getMateValues returns.'),
	}),
});
const assembliesExportGltfInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		advancedParams: z
			.strictObject({
				assemblyExportParams: z
					.strictObject({
						occurrencesToExport: z
							.string()
							.optional()
							.describe(
								'IDs of the occurrences to retrieve. Use comma-separated IDs for multiple instances (example: occurrencesToExport=JHK,JHD).',
							),
					})
					.optional()
					.describe('Options for exporting assemblies.'),
				configuration: z
					.string()
					.optional()
					.describe(
						'The configuration, as elements.encodeConfiguration returns it.',
					),
				elementIds: z
					.array(z.string())
					.optional()
					.describe('An array of element ids for multi-element export.'),
				evaluateExportRule: z
					.boolean()
					.optional()
					.describe(
						'Set to `true` to evaluate the export rule for the given `formatName` and to include an `exportRuleFileName` value in the response. The default is false.',
					),
				ignoreExportRulesForContents: z
					.boolean()
					.optional()
					.describe(
						"For multiple elements export, use `true` if export rule shouldn't be applied for all elements. The default is false.",
					),
				linkDocumentId: identifier
					.optional()
					.describe(
						'The document that links to this one, when you can open only that one. For versions.',
					),
				linkDocumentWorkspaceId: identifier
					.optional()
					.describe('The workspace of the document that links to this one.'),
				partIds: z
					.string()
					.optional()
					.describe(
						'IDs of the parts to retrieve. Use comma-separated IDs for multiple parts (example: partIds=JHK,JHD).',
					),
				partsExportFilter: z
					.strictObject({
						btType: z.string().optional().describe('Type of JSON object.'),
						skipAllMesh: z.boolean().optional(),
						skipCurves: z.boolean().optional(),
						skipPartialMesh: z.boolean().optional(),
					})
					.optional()
					.describe(
						'Skip mesh/curve foreign data creation in individual parts export',
					),
			})
			.optional()
			.describe('Advanced element export options.'),
		destinationName: z
			.string()
			.optional()
			.describe('The name of the exported file. The default is Untitled.'),
		excludeHiddenEntities: z
			.boolean()
			.optional()
			.describe(
				'Whether or not to exclude hidden parts from export. The default is false.',
			),
		grouping: z
			.boolean()
			.optional()
			.describe(
				'Whether parts should be exported as a group or individually in a .zip file. The default is true.',
			),
		includeExportIds: z
			.boolean()
			.optional()
			.describe(
				'Whether topology ids should be exported as parasolid attributes. The default is false.',
			),
		isYAxisUp: z
			.boolean()
			.optional()
			.describe(
				'Rotate model from Z-axis-up orientation to Y-axis-up. The default is false.',
			),
		meshParams: z
			.strictObject({
				angularTolerance: z
					.number()
					.optional()
					.describe(
						'Determines the maximum angular deviation, between the analytical surface and its triangulation. Lower values result in a finer geometry and higher values result in coarser geometry. The default is 0.001.',
					),
				distanceTolerance: z
					.number()
					.optional()
					.describe(
						'Determines the maximum distance deviation, between the analytical surface and its triangulation. Lower values result in a finer geometry and higher values result in coarser geometry. The default is 0.001.',
					),
				maximumChordLength: z
					.number()
					.optional()
					.describe(
						'Determines the maximum of a triangle edge length. Lower values result in a finer geometry and higher values result in coarser geometry. The default is 0.01.',
					),
				resolution: z
					.enum(['FINE', 'MEDIUM', 'COARSE', 'UNKNOWN'])
					.optional()
					.describe(
						'Determines export resolution of fine, medium, or coarse. The default is FINE.',
					),
				unit: z
					.enum([
						'METER',
						'CENTIMETER',
						'MILLIMETER',
						'INCH',
						'FOOT',
						'YARD',
						'UNKNOWN',
					])
					.optional()
					.describe('Units to export the model with. The default is METER.'),
			})
			.optional()
			.describe('Options for an element export to mesh format.'),
		storeInDocument: z
			.boolean()
			.default(false)
			.describe(
				'false, which is sent unless you say otherwise, keeps the file for translations.download. true makes a new tab in the document instead, and translations.download has nothing to get.',
			),
	}),
});
const assembliesExportObjInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		advancedParams: z
			.strictObject({
				assemblyExportParams: z
					.strictObject({
						occurrencesToExport: z
							.string()
							.optional()
							.describe(
								'IDs of the occurrences to retrieve. Use comma-separated IDs for multiple instances (example: occurrencesToExport=JHK,JHD).',
							),
					})
					.optional()
					.describe('Options for exporting assemblies.'),
				configuration: z
					.string()
					.optional()
					.describe(
						'The configuration, as elements.encodeConfiguration returns it.',
					),
				elementIds: z
					.array(z.string())
					.optional()
					.describe('An array of element ids for multi-element export.'),
				evaluateExportRule: z
					.boolean()
					.optional()
					.describe(
						'Set to `true` to evaluate the export rule for the given `formatName` and to include an `exportRuleFileName` value in the response. The default is false.',
					),
				ignoreExportRulesForContents: z
					.boolean()
					.optional()
					.describe(
						"For multiple elements export, use `true` if export rule shouldn't be applied for all elements. The default is false.",
					),
				linkDocumentId: identifier
					.optional()
					.describe(
						'The document that links to this one, when you can open only that one. For versions.',
					),
				linkDocumentWorkspaceId: identifier
					.optional()
					.describe('The workspace of the document that links to this one.'),
				partIds: z
					.string()
					.optional()
					.describe(
						'IDs of the parts to retrieve. Use comma-separated IDs for multiple parts (example: partIds=JHK,JHD).',
					),
				partsExportFilter: z
					.strictObject({
						btType: z.string().optional().describe('Type of JSON object.'),
						skipAllMesh: z.boolean().optional(),
						skipCurves: z.boolean().optional(),
						skipPartialMesh: z.boolean().optional(),
					})
					.optional()
					.describe(
						'Skip mesh/curve foreign data creation in individual parts export',
					),
			})
			.optional()
			.describe('Advanced element export options.'),
		destinationName: z
			.string()
			.optional()
			.describe('The name of the exported file. The default is Untitled.'),
		excludeHiddenEntities: z
			.boolean()
			.optional()
			.describe(
				'Whether or not to exclude hidden parts from export. The default is false.',
			),
		grouping: z
			.boolean()
			.optional()
			.describe(
				'Whether parts should be exported as a group or individually in a .zip file. The default is true.',
			),
		includeExportIds: z
			.boolean()
			.optional()
			.describe(
				'Whether topology ids should be exported as parasolid attributes. The default is false.',
			),
		isYAxisUp: z
			.boolean()
			.optional()
			.describe(
				'Rotate model from Z-axis-up orientation to Y-axis-up. The default is false.',
			),
		meshParams: z
			.strictObject({
				angularTolerance: z
					.number()
					.optional()
					.describe(
						'Determines the maximum angular deviation, between the analytical surface and its triangulation. Lower values result in a finer geometry and higher values result in coarser geometry. The default is 0.001.',
					),
				distanceTolerance: z
					.number()
					.optional()
					.describe(
						'Determines the maximum distance deviation, between the analytical surface and its triangulation. Lower values result in a finer geometry and higher values result in coarser geometry. The default is 0.001.',
					),
				maximumChordLength: z
					.number()
					.optional()
					.describe(
						'Determines the maximum of a triangle edge length. Lower values result in a finer geometry and higher values result in coarser geometry. The default is 0.01.',
					),
				resolution: z
					.enum(['FINE', 'MEDIUM', 'COARSE', 'UNKNOWN'])
					.optional()
					.describe(
						'Determines export resolution of fine, medium, or coarse. The default is FINE.',
					),
				unit: z
					.enum([
						'METER',
						'CENTIMETER',
						'MILLIMETER',
						'INCH',
						'FOOT',
						'YARD',
						'UNKNOWN',
					])
					.optional()
					.describe('Units to export the model with. The default is METER.'),
			})
			.optional()
			.describe('Options for an element export to mesh format.'),
		storeInDocument: z
			.boolean()
			.default(false)
			.describe(
				'false, which is sent unless you say otherwise, keeps the file for translations.download. true makes a new tab in the document instead, and translations.download has nothing to get.',
			),
	}),
});
const assembliesExportStepInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		advancedParams: z
			.strictObject({
				assemblyExportParams: z
					.strictObject({
						occurrencesToExport: z
							.string()
							.optional()
							.describe(
								'IDs of the occurrences to retrieve. Use comma-separated IDs for multiple instances (example: occurrencesToExport=JHK,JHD).',
							),
					})
					.optional()
					.describe('Options for exporting assemblies.'),
				configuration: z
					.string()
					.optional()
					.describe(
						'The configuration, as elements.encodeConfiguration returns it.',
					),
				elementIds: z
					.array(z.string())
					.optional()
					.describe('An array of element ids for multi-element export.'),
				evaluateExportRule: z
					.boolean()
					.optional()
					.describe(
						'Set to `true` to evaluate the export rule for the given `formatName` and to include an `exportRuleFileName` value in the response. The default is false.',
					),
				ignoreExportRulesForContents: z
					.boolean()
					.optional()
					.describe(
						"For multiple elements export, use `true` if export rule shouldn't be applied for all elements. The default is false.",
					),
				linkDocumentId: identifier
					.optional()
					.describe(
						'The document that links to this one, when you can open only that one. For versions.',
					),
				linkDocumentWorkspaceId: identifier
					.optional()
					.describe('The workspace of the document that links to this one.'),
				partIds: z
					.string()
					.optional()
					.describe(
						'IDs of the parts to retrieve. Use comma-separated IDs for multiple parts (example: partIds=JHK,JHD).',
					),
				partsExportFilter: z
					.strictObject({
						btType: z.string().optional().describe('Type of JSON object.'),
						skipAllMesh: z.boolean().optional(),
						skipCurves: z.boolean().optional(),
						skipPartialMesh: z.boolean().optional(),
					})
					.optional()
					.describe(
						'Skip mesh/curve foreign data creation in individual parts export',
					),
			})
			.optional()
			.describe('Advanced element export options.'),
		destinationName: z
			.string()
			.optional()
			.describe('The name of the exported file. The default is Untitled.'),
		excludeHiddenEntities: z
			.boolean()
			.optional()
			.describe(
				'Whether or not to exclude hidden parts from export. The default is false.',
			),
		grouping: z
			.boolean()
			.optional()
			.describe(
				'Whether parts should be exported as a group or individually in a .zip file. The default is true.',
			),
		includeExportIds: z
			.boolean()
			.optional()
			.describe(
				'Whether topology ids should be exported as parasolid attributes. The default is false.',
			),
		isYAxisUp: z
			.boolean()
			.optional()
			.describe(
				'Rotate model from Z-axis-up orientation to Y-axis-up. The default is false.',
			),
		stepParasolidPreprocessingOption: z
			.enum([
				'NO_PRE_PROCESSING',
				'USE_BODYSHOP_PRE_PROCESSING_ADVANCED',
				'USE_TRANSLATOR_PRE_PROCESSING',
				'USE_BODYSHOP_PRE_PROCESSING',
				'USE_BODYSHOP_PRE_PROCESSING_ADVANCED_WITH_SURFS_TO_BSURFS_CONVERTING',
				'UNKNOWN',
			])
			.optional()
			.describe(
				'Original geometry processing mode to improve results of translation to STEP.',
			),
		stepUnit: z
			.enum([
				'METER',
				'CENTIMETER',
				'MILLIMETER',
				'INCH',
				'FOOT',
				'YARD',
				'UNKNOWN',
			])
			.optional()
			.describe('Units to export the model with. The default is METER.'),
		stepVersionString: z
			.enum(['AP242', 'AP203', 'AP214'])
			.optional()
			.describe(
				'Export STEP in version: `AP242` | `AP203` | `AP214`. The default is AP242.',
			),
		storeInDocument: z
			.boolean()
			.default(false)
			.describe(
				'false, which is sent unless you say otherwise, keeps the file for translations.download. true makes a new tab in the document instead, and translations.download has nothing to get.',
			),
	}),
});
const assembliesExportInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		allowFaultyParts: z
			.boolean()
			.optional()
			.describe(
				'If true, parts with faults are imported. If false, faulty parts are omitted. The default is false.',
			),
		angularTolerance: z
			.number()
			.optional()
			.describe(
				'Determines the maximum angular deviation, between the analytical surface and its triangulation. Lower values result in a finer geometry and higher values result in coarser geometry.',
			),
		configuration: z
			.string()
			.optional()
			.describe(
				'The configuration, as elements.encodeConfiguration returns it.',
			),
		destinationName: z
			.string()
			.optional()
			.describe('The name of the exported file.'),
		distanceTolerance: z
			.number()
			.optional()
			.describe(
				'Determines the maximum distance deviation, between the analytical surface and its triangulation. Lower values result in a finer geometry and higher values result in coarser geometry.',
			),
		evaluateExportRule: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to evaluate the export rule for the given `formatName` and to include an `exportRuleFileName` value in the response. The default is false.',
			),
		excludeHiddenEntities: z
			.boolean()
			.optional()
			.describe('Whether or not to exclude hidden parts from export.'),
		flatten: z.boolean().optional(),
		flattenAssemblies: z.boolean().optional(),
		formatName: z.string().min(1).describe('Such as PARASOLID, IGES or STL.'),
		grouping: z
			.boolean()
			.optional()
			.describe(
				'Whether parts should be exported as a group or individually in a .zip file.',
			),
		includeExportIds: z
			.boolean()
			.optional()
			.describe(
				'Whether topology ids should be exported as parasolid attributes.',
			),
		includeSketches: z.boolean().optional(),
		linkDocumentId: identifier
			.optional()
			.describe(
				'The document that links to this one, when you can open only that one. For versions.',
			),
		linkDocumentWorkspaceId: identifier
			.optional()
			.describe('The workspace of the document that links to this one.'),
		maximumChordLength: z
			.number()
			.optional()
			.describe(
				'Determines the maximum of a triangle edge length. Lower values result in a finer geometry and higher values result in coarser geometry.',
			),
		occurrencesToExport: z
			.string()
			.optional()
			.describe(
				'IDs of the occurrences to retrieve. Use comma-separated IDs for multiple instances (example: occurrencesToExport=JHK,JHD).',
			),
		parasolidMode: z
			.enum(['TEXT', 'BINARY', 'UNKNOWN'])
			.optional()
			.describe(
				'Export Parasolid in `BINARY` (.x_b) or `TEXT` (.x_t) mode. The default is TEXT.',
			),
		resolution: z
			.enum(['fine', 'medium', 'coarse'])
			.optional()
			.describe('Determines export resolution of fine, medium, or coarse'),
		rhinoVersion: z
			.enum(['V2', 'V3', 'V4', 'V5', 'V6', 'V7', 'V8', 'UNKNOWN'])
			.optional(),
		stepVersionString: z
			.string()
			.optional()
			.describe(
				'Export STEP in version: `AP242` | `AP203` | `AP214`. The default is AP242.',
			),
		stlMode: z
			.enum(['TEXT', 'BINARY', 'UNKNOWN'])
			.optional()
			.describe('STL encoding type, `TEXT | BINARY`. The default is TEXT.'),
		storeInDocument: z
			.boolean()
			.default(false)
			.describe(
				'false, which is sent unless you say otherwise, keeps the file for translations.download. true makes a new tab in the document instead, and translations.download has nothing to get.',
			),
		unit: z.string().optional(),
		useGlbCompression: z.boolean().optional(),
		useGltfCompression: z.boolean().optional(),
		versionString: z
			.string()
			.optional()
			.describe(
				"Parasolid version number as string. Use '0' for the latest. The default is 0.",
			),
	}),
});
const partStudiosCreateInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	body: z.strictObject({
		name: z
			.string()
			.min(1)
			.describe(
				'The name of the element being created. If blank, a name will be auto-generated.',
			),
	}),
});
const partStudiosListFeaturesInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	rollbackBarIndex: rollback,
	elementMicroversionId: microversion,
	includeGeometryIds: z
		.boolean()
		.optional()
		.describe(
			'If true, include the underlying geometry IDs in the feature definition. The default is true.',
		),
	featureId: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('ID of a feature; repeat query param to add more than one'),
	noSketchGeometry: z
		.boolean()
		.optional()
		.describe(
			'Whether or not to output simple sketch info without geometry. The default is false.',
		),
});
const partStudiosListFeatureSpecsInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
});
const partStudiosAddFeatureInput = z
	.strictObject({
		did: onshapeId,
		wid: onshapeId,
		eid: onshapeId,
		body: z.strictObject({
			feature: feature,
			rejectMicroversionSkew: z
				.boolean()
				.describe(
					'true refuses the change when the tab has changed since sourceMicroversion.',
				)
				.optional(),
			serializationVersion: z
				.string()
				.min(1)
				.describe('As the reply you read names it.')
				.optional(),
			sourceMicroversion: z
				.string()
				.min(1)
				.describe('The microversion you read, as the reply names it.')
				.optional(),
		}),
	})
	.refine((v) => !namesOther(v.body.feature, v.did), {
		path: ['body', 'feature'],
		message:
			'This comes from another document. Use partStudios.addFeatureFromDocument for that, which asks for approval',
	});
const partStudiosUpdateFeatureInput = z
	.strictObject({
		did: onshapeId,
		wid: onshapeId,
		eid: onshapeId,
		fid: modelId.describe('The featureId, the same as in the feature itself.'),
		body: z.strictObject({
			feature: wholeFeature,
			rejectMicroversionSkew: z
				.boolean()
				.describe(
					'true refuses the change when the tab has changed since sourceMicroversion.',
				)
				.optional(),
			serializationVersion: z
				.string()
				.min(1)
				.describe('As the reply you read names it.')
				.optional(),
			sourceMicroversion: z
				.string()
				.min(1)
				.describe('The microversion you read, as the reply names it.')
				.optional(),
		}),
	})
	.refine((v) => v.body.feature.featureId === v.fid, {
		path: ['body', 'feature', 'featureId'],
		message: 'Give the same featureId as in fid',
	})
	.refine((v) => !namesOther(v.body.feature, v.did), {
		path: ['body', 'feature'],
		message:
			'This comes from another document. Use partStudios.updateFeatureFromDocument for that, which asks for approval',
	});
const partStudiosUpdateFeaturesInput = z
	.strictObject({
		did: onshapeId,
		wid: onshapeId,
		eid: onshapeId,
		body: z.strictObject({
			features: z.array(namedFeature).min(1).max(100),
			rejectMicroversionSkew: z
				.boolean()
				.describe(
					'true refuses the change when the tab has changed since sourceMicroversion.',
				)
				.optional(),
			serializationVersion: z
				.string()
				.min(1)
				.describe('As the reply you read names it.')
				.optional(),
			sourceMicroversion: z
				.string()
				.min(1)
				.describe('The microversion you read, as the reply names it.')
				.optional(),
			updateSuppressionAttributes: z
				.boolean()
				.describe('true also changes which features are suppressed.')
				.optional(),
		}),
	})
	.refine((v) => !v.body.features.some((f) => namesOther(f, v.did)), {
		path: ['body', 'features'],
		message:
			'This comes from another document. Use partStudios.updateFeatureFromDocument for that, which asks for approval',
	});
const partStudiosDeleteFeatureInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	fid: modelId.describe('The featureId, the same as in the feature itself.'),
});
const partStudiosSetRollbackInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		rollbackIndex: z
			.number()
			.int()
			.min(-1)
			.describe('-1 puts it after the last feature.'),
	}),
});
const partStudiosEvaluateFeatureScriptInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	rollbackBarIndex: rollback,
	elementMicroversionId: microversion,
	body: z.strictObject({
		libraryVersion: z
			.number()
			.int()
			.optional()
			.describe(
				'FeatureScript version used in the Part Studio. Do not modify.',
			),
		queries: z
			.record(z.string().min(1), z.json())
			.describe('Goes to the function as its second argument.')
			.optional(),
		script: z.string().min(1),
	}),
});
const partStudiosGetFeatureScriptInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	rollbackBarIndex: rollback,
	elementMicroversionId: microversion,
});
const partStudiosGetTableInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	configuration: config,
	tableNamespace: z
		.string()
		.optional()
		.describe(
			'Namespace of the custom table in FS. Must be in the form of: * `e{eid}::m{mid}` if the FS and PS tabs are in the same workspace. * `d{did}::v{vid}::e{eid}::m{mid}` if the tabs are in different workspaces. elements.list has the microversion of a tab.',
		),
	tableType: z
		.string()
		.min(1)
		.describe(
			'May be any standard table type (i.e., `holeTable` or `cutlistTable`) or custom table type name defined in FeatureScript. If using a custom table type, `tableNamespace` must also be specified.',
		),
	tableParameters: z
		.string()
		.optional()
		.describe('Include all parameters for the table. i.e., `customBool=false`'),
	partId: identifier.optional().describe('ID of the part to retrieve.'),
	linkDocumentId: linked,
});
const partStudiosCompareInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	workspaceId: identifier.optional(),
	versionId: identifier.optional(),
	microversionId: identifier.optional(),
	sourceConfiguration: z.string().optional(),
	targetConfiguration: z.string().optional(),
	linkDocumentId: linked,
});
const partStudiosTranslateIdsInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		ids: z.array(z.string().min(1)).min(1).max(1000),
		sourceConfiguration: z.string().optional(),
		sourceDocumentMicroversion: onshapeId,
		targetConfiguration: z.string().optional(),
	}),
});
const partStudiosGetBodyDetailsInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	rollbackBarIndex: rollback,
	elementMicroversionId: microversion,
	partIds: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'If specified, the response will only include body details for the specific parts as indicated here by their corresponding Id',
		),
	includeSurfaces: z
		.boolean()
		.optional()
		.describe(
			'Whether or not surfaces should be included in the response. The default is false.',
		),
	includeCompositeParts: z
		.boolean()
		.optional()
		.describe(
			'Whether or not composite parts should be included in the response. The default is false.',
		),
	includeGeometricData: z
		.boolean()
		.optional()
		.describe(
			'Whether or not geometric data should be included in the response. The default is true.',
		),
});
const partStudiosGetBoundingBoxesInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	includeHidden: z
		.boolean()
		.optional()
		.describe(
			'Whether or not to include bounding boxes for hidden parts. The default is false.',
		),
	includeWireBodies: z
		.boolean()
		.optional()
		.describe(
			'Whether to include wire bodies in the bounding box. The default is true.',
		),
	configuration: config,
	linkDocumentId: linked,
});
const partStudiosGetMassPropertiesInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	rollbackBarIndex: rollback,
	elementMicroversionId: microversion,
	partId: z.array(identifier).min(1).optional(),
	massAsGroup: z
		.boolean()
		.optional()
		.describe(
			'If true, specified parts will be evaluated as a single object instead of individually. The default is true.',
		),
	useMassPropertyOverrides: z
		.boolean()
		.optional()
		.describe(
			'If true, use the user mass property overrides when calculated mass properties. The default is false.',
		),
});
const partStudiosListTessellatedEdgesInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	rollbackBarIndex: rollback,
	elementMicroversionId: microversion,
	partId: z.array(identifier).min(1).optional(),
	angleTolerance: z.number().optional(),
	chordTolerance: z.number().optional(),
	precomputedLevelOfDetail: z.string().optional(),
	edgeId: z.array(identifier).min(1).optional(),
});
const partStudiosListTessellatedFacesInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	rollbackBarIndex: rollback,
	elementMicroversionId: microversion,
	partId: z.array(identifier).min(1).optional(),
	angleTolerance: z.number().optional(),
	chordTolerance: z.number().optional(),
	precomputedLevelOfDetail: z.string().optional(),
	faceId: z.array(identifier).min(1).optional(),
	outputFaceAppearances: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	maxFacetWidth: z.number().optional(),
	outputVertexNormals: z.boolean().optional().describe('The default is false.'),
	outputFacetNormals: z.boolean().optional().describe('The default is true.'),
	outputTextureCoordinates: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	outputIndexTable: z.boolean().optional().describe('The default is false.'),
	outputErrorFaces: z.boolean().optional().describe('The default is false.'),
	combineCompositePartConstituents: z
		.boolean()
		.optional()
		.describe('The default is false.'),
});
const partStudiosGetShadedViewsInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	viewMatrix: z
		.string()
		.min(1)
		.describe(
			'front, back, top, bottom, left, right, or 12 numbers with commas between them.',
		)
		.optional(),
	outputHeight: z
		.number()
		.int()
		.min(1)
		.max(4096)
		.optional()
		.describe('Output image height (in pixels). The default is 500.'),
	outputWidth: z
		.number()
		.int()
		.min(1)
		.max(4096)
		.optional()
		.describe('Output image width (in pixels). The default is 500.'),
	pixelSize: z
		.number()
		.optional()
		.describe(
			'Height and width represented by each pixel (in meters). If the value is 0, the display will be sized to fit the output image dimensions. The default is 0.003.',
		),
	edges: z
		.enum(['show', 'hide'])
		.optional()
		.describe(
			'The treatment to be applied to edges in the display. Options are show: show visible edges, hide: hide visible edges. The default is show.',
		),
	showAllParts: z
		.boolean()
		.optional()
		.describe(
			'Whether or not all parts should be shown in the element, regardless of user setting. If false, the visibility setting made by the user will be reflected in the image. If true, all parts will be shown. The default is false.',
		),
	includeSurfaces: z
		.boolean()
		.optional()
		.describe(
			'Whether or not surfaces should be shown in the element. It is applicable only when showAllParts is true. If false, surfaces will be excluded. If true, all surfaces will be shown. The default is false.',
		),
	useAntiAliasing: z
		.boolean()
		.optional()
		.describe(
			'If true, an anti-aliasing factor will be used to smooth model boundaries in the final image result. If false, the image will be rasterized at the given resolution. Setting to true can have negative performance implications with respect to rendering time and memory usage. The default is false.',
		),
	includeWires: z.boolean().optional().describe('The default is false.'),
	configuration: config,
	linkDocumentId: linked,
});
const partsGetBodyDetailsInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	partid: modelId,
	linkDocumentId: linked,
	configuration: config,
	rollbackBarIndex: rollback,
	elementMicroversionId: microversion,
	includeGeometricData: z
		.boolean()
		.optional()
		.describe(
			'Whether or not geometric data should be included in the response. The default is true.',
		),
});
const partsGetBoundingBoxesInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	partid: modelId,
	includeHidden: z.boolean().optional().describe('The default is false.'),
	configuration: config,
	linkDocumentId: linked,
});
const partsGetMassPropertiesInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	partid: modelId,
	linkDocumentId: linked,
	configuration: config,
	rollbackBarIndex: rollback,
	elementMicroversionId: microversion,
	inferMetadataOwner: z.boolean().optional().describe('The default is true.'),
	useMassPropertyOverrides: z
		.boolean()
		.optional()
		.describe(
			'If true, use the user mass property overrides when calculated mass properties. The default is false.',
		),
});
const partsListTessellatedEdgesInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	partid: modelId,
	linkDocumentId: linked,
	configuration: config,
	rollbackBarIndex: rollback,
	elementMicroversionId: microversion,
	angleTolerance: z.number().optional(),
	chordTolerance: z.number().optional(),
	precomputedLevelOfDetail: z.string().optional(),
	edgeId: z.array(identifier).min(1).optional(),
});
const partsListTessellatedFacesInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	partid: modelId,
	linkDocumentId: linked,
	configuration: config,
	rollbackBarIndex: rollback,
	elementMicroversionId: microversion,
	angleTolerance: z.number().optional(),
	chordTolerance: z.number().optional(),
	precomputedLevelOfDetail: z.string().optional(),
	faceId: z.array(identifier).min(1).optional(),
	outputFaceAppearances: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	maxFacetWidth: z.number().optional(),
	outputVertexNormals: z.boolean().optional().describe('The default is false.'),
	outputFacetNormals: z.boolean().optional().describe('The default is true.'),
	outputTextureCoordinates: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	outputIndexTable: z.boolean().optional().describe('The default is false.'),
	outputErrorFaces: z.boolean().optional().describe('The default is false.'),
	combineCompositePartConstituents: z
		.boolean()
		.optional()
		.describe('The default is false.'),
});
const partsGetShadedViewsInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	partid: modelId,
	viewMatrix: z
		.string()
		.min(1)
		.describe(
			'front, back, top, bottom, left, right, or 12 numbers with commas between them.',
		)
		.optional(),
	outputHeight: z
		.number()
		.int()
		.min(1)
		.max(4096)
		.optional()
		.describe('The default is 500.'),
	outputWidth: z
		.number()
		.int()
		.min(1)
		.max(4096)
		.optional()
		.describe('The default is 500.'),
	pixelSize: z.number().optional().describe('The default is 0.003.'),
	edges: z.enum(['show', 'hide']).optional().describe('The default is show.'),
	useAntiAliasing: z.boolean().optional().describe('The default is false.'),
	configuration: config,
	linkDocumentId: linked,
});
const partStudiosListNamedViewsInput = z.strictObject({
	did: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	skipPerspective: z
		.boolean()
		.optional()
		.describe(
			'Whether views with a perspective projection should be omitted. The default is true.',
		),
	includeSectionCutViews: z
		.boolean()
		.optional()
		.describe(
			'Whether to include named views that have section cuts applied. The default is false.',
		),
});
const partStudiosExportGltfInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		advancedParams: z
			.strictObject({
				assemblyExportParams: z
					.strictObject({
						occurrencesToExport: z
							.string()
							.optional()
							.describe(
								'IDs of the occurrences to retrieve. Use comma-separated IDs for multiple instances (example: occurrencesToExport=JHK,JHD).',
							),
					})
					.optional()
					.describe('Options for exporting assemblies.'),
				configuration: z
					.string()
					.optional()
					.describe(
						'The configuration, as elements.encodeConfiguration returns it.',
					),
				elementIds: z
					.array(z.string())
					.optional()
					.describe('An array of element ids for multi-element export.'),
				evaluateExportRule: z
					.boolean()
					.optional()
					.describe(
						'Set to `true` to evaluate the export rule for the given `formatName` and to include an `exportRuleFileName` value in the response. The default is false.',
					),
				ignoreExportRulesForContents: z
					.boolean()
					.optional()
					.describe(
						"For multiple elements export, use `true` if export rule shouldn't be applied for all elements. The default is false.",
					),
				linkDocumentId: identifier
					.optional()
					.describe(
						'The document that links to this one, when you can open only that one. For versions.',
					),
				linkDocumentWorkspaceId: identifier
					.optional()
					.describe('The workspace of the document that links to this one.'),
				partIds: z
					.string()
					.optional()
					.describe(
						'IDs of the parts to retrieve. Use comma-separated IDs for multiple parts (example: partIds=JHK,JHD).',
					),
				partsExportFilter: z
					.strictObject({
						btType: z.string().optional().describe('Type of JSON object.'),
						skipAllMesh: z.boolean().optional(),
						skipCurves: z.boolean().optional(),
						skipPartialMesh: z.boolean().optional(),
					})
					.optional()
					.describe(
						'Skip mesh/curve foreign data creation in individual parts export',
					),
			})
			.optional()
			.describe('Advanced element export options.'),
		destinationName: z
			.string()
			.optional()
			.describe('The name of the exported file. The default is Untitled.'),
		excludeHiddenEntities: z
			.boolean()
			.optional()
			.describe(
				'Whether or not to exclude hidden parts from export. The default is false.',
			),
		grouping: z
			.boolean()
			.optional()
			.describe(
				'Whether parts should be exported as a group or individually in a .zip file. The default is true.',
			),
		includeExportIds: z
			.boolean()
			.optional()
			.describe(
				'Whether topology ids should be exported as parasolid attributes. The default is false.',
			),
		isYAxisUp: z
			.boolean()
			.optional()
			.describe(
				'Rotate model from Z-axis-up orientation to Y-axis-up. The default is false.',
			),
		meshParams: z
			.strictObject({
				angularTolerance: z
					.number()
					.optional()
					.describe(
						'Determines the maximum angular deviation, between the analytical surface and its triangulation. Lower values result in a finer geometry and higher values result in coarser geometry. The default is 0.001.',
					),
				distanceTolerance: z
					.number()
					.optional()
					.describe(
						'Determines the maximum distance deviation, between the analytical surface and its triangulation. Lower values result in a finer geometry and higher values result in coarser geometry. The default is 0.001.',
					),
				maximumChordLength: z
					.number()
					.optional()
					.describe(
						'Determines the maximum of a triangle edge length. Lower values result in a finer geometry and higher values result in coarser geometry. The default is 0.01.',
					),
				resolution: z
					.enum(['FINE', 'MEDIUM', 'COARSE', 'UNKNOWN'])
					.optional()
					.describe(
						'Determines export resolution of fine, medium, or coarse. The default is FINE.',
					),
				unit: z
					.enum([
						'METER',
						'CENTIMETER',
						'MILLIMETER',
						'INCH',
						'FOOT',
						'YARD',
						'UNKNOWN',
					])
					.optional()
					.describe('Units to export the model with. The default is METER.'),
			})
			.optional()
			.describe('Options for an element export to mesh format.'),
		storeInDocument: z
			.boolean()
			.default(false)
			.describe(
				'false, which is sent unless you say otherwise, keeps the file for translations.download. true makes a new tab in the document instead, and translations.download has nothing to get.',
			),
	}),
});
const partStudiosExportObjInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		advancedParams: z
			.strictObject({
				assemblyExportParams: z
					.strictObject({
						occurrencesToExport: z
							.string()
							.optional()
							.describe(
								'IDs of the occurrences to retrieve. Use comma-separated IDs for multiple instances (example: occurrencesToExport=JHK,JHD).',
							),
					})
					.optional()
					.describe('Options for exporting assemblies.'),
				configuration: z
					.string()
					.optional()
					.describe(
						'The configuration, as elements.encodeConfiguration returns it.',
					),
				elementIds: z
					.array(z.string())
					.optional()
					.describe('An array of element ids for multi-element export.'),
				evaluateExportRule: z
					.boolean()
					.optional()
					.describe(
						'Set to `true` to evaluate the export rule for the given `formatName` and to include an `exportRuleFileName` value in the response. The default is false.',
					),
				ignoreExportRulesForContents: z
					.boolean()
					.optional()
					.describe(
						"For multiple elements export, use `true` if export rule shouldn't be applied for all elements. The default is false.",
					),
				linkDocumentId: identifier
					.optional()
					.describe(
						'The document that links to this one, when you can open only that one. For versions.',
					),
				linkDocumentWorkspaceId: identifier
					.optional()
					.describe('The workspace of the document that links to this one.'),
				partIds: z
					.string()
					.optional()
					.describe(
						'IDs of the parts to retrieve. Use comma-separated IDs for multiple parts (example: partIds=JHK,JHD).',
					),
				partsExportFilter: z
					.strictObject({
						btType: z.string().optional().describe('Type of JSON object.'),
						skipAllMesh: z.boolean().optional(),
						skipCurves: z.boolean().optional(),
						skipPartialMesh: z.boolean().optional(),
					})
					.optional()
					.describe(
						'Skip mesh/curve foreign data creation in individual parts export',
					),
			})
			.optional()
			.describe('Advanced element export options.'),
		destinationName: z
			.string()
			.optional()
			.describe('The name of the exported file. The default is Untitled.'),
		excludeHiddenEntities: z
			.boolean()
			.optional()
			.describe(
				'Whether or not to exclude hidden parts from export. The default is false.',
			),
		grouping: z
			.boolean()
			.optional()
			.describe(
				'Whether parts should be exported as a group or individually in a .zip file. The default is true.',
			),
		includeExportIds: z
			.boolean()
			.optional()
			.describe(
				'Whether topology ids should be exported as parasolid attributes. The default is false.',
			),
		isYAxisUp: z
			.boolean()
			.optional()
			.describe(
				'Rotate model from Z-axis-up orientation to Y-axis-up. The default is false.',
			),
		meshParams: z
			.strictObject({
				angularTolerance: z
					.number()
					.optional()
					.describe(
						'Determines the maximum angular deviation, between the analytical surface and its triangulation. Lower values result in a finer geometry and higher values result in coarser geometry. The default is 0.001.',
					),
				distanceTolerance: z
					.number()
					.optional()
					.describe(
						'Determines the maximum distance deviation, between the analytical surface and its triangulation. Lower values result in a finer geometry and higher values result in coarser geometry. The default is 0.001.',
					),
				maximumChordLength: z
					.number()
					.optional()
					.describe(
						'Determines the maximum of a triangle edge length. Lower values result in a finer geometry and higher values result in coarser geometry. The default is 0.01.',
					),
				resolution: z
					.enum(['FINE', 'MEDIUM', 'COARSE', 'UNKNOWN'])
					.optional()
					.describe(
						'Determines export resolution of fine, medium, or coarse. The default is FINE.',
					),
				unit: z
					.enum([
						'METER',
						'CENTIMETER',
						'MILLIMETER',
						'INCH',
						'FOOT',
						'YARD',
						'UNKNOWN',
					])
					.optional()
					.describe('Units to export the model with. The default is METER.'),
			})
			.optional()
			.describe('Options for an element export to mesh format.'),
		storeInDocument: z
			.boolean()
			.default(false)
			.describe(
				'false, which is sent unless you say otherwise, keeps the file for translations.download. true makes a new tab in the document instead, and translations.download has nothing to get.',
			),
	}),
});
const partStudiosExportStepInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		advancedParams: z
			.strictObject({
				assemblyExportParams: z
					.strictObject({
						occurrencesToExport: z
							.string()
							.optional()
							.describe(
								'IDs of the occurrences to retrieve. Use comma-separated IDs for multiple instances (example: occurrencesToExport=JHK,JHD).',
							),
					})
					.optional()
					.describe('Options for exporting assemblies.'),
				configuration: z
					.string()
					.optional()
					.describe(
						'The configuration, as elements.encodeConfiguration returns it.',
					),
				elementIds: z
					.array(z.string())
					.optional()
					.describe('An array of element ids for multi-element export.'),
				evaluateExportRule: z
					.boolean()
					.optional()
					.describe(
						'Set to `true` to evaluate the export rule for the given `formatName` and to include an `exportRuleFileName` value in the response. The default is false.',
					),
				ignoreExportRulesForContents: z
					.boolean()
					.optional()
					.describe(
						"For multiple elements export, use `true` if export rule shouldn't be applied for all elements. The default is false.",
					),
				linkDocumentId: identifier
					.optional()
					.describe(
						'The document that links to this one, when you can open only that one. For versions.',
					),
				linkDocumentWorkspaceId: identifier
					.optional()
					.describe('The workspace of the document that links to this one.'),
				partIds: z
					.string()
					.optional()
					.describe(
						'IDs of the parts to retrieve. Use comma-separated IDs for multiple parts (example: partIds=JHK,JHD).',
					),
				partsExportFilter: z
					.strictObject({
						btType: z.string().optional().describe('Type of JSON object.'),
						skipAllMesh: z.boolean().optional(),
						skipCurves: z.boolean().optional(),
						skipPartialMesh: z.boolean().optional(),
					})
					.optional()
					.describe(
						'Skip mesh/curve foreign data creation in individual parts export',
					),
			})
			.optional()
			.describe('Advanced element export options.'),
		destinationName: z
			.string()
			.optional()
			.describe('The name of the exported file. The default is Untitled.'),
		excludeHiddenEntities: z
			.boolean()
			.optional()
			.describe(
				'Whether or not to exclude hidden parts from export. The default is false.',
			),
		grouping: z
			.boolean()
			.optional()
			.describe(
				'Whether parts should be exported as a group or individually in a .zip file. The default is true.',
			),
		includeExportIds: z
			.boolean()
			.optional()
			.describe(
				'Whether topology ids should be exported as parasolid attributes. The default is false.',
			),
		isYAxisUp: z
			.boolean()
			.optional()
			.describe(
				'Rotate model from Z-axis-up orientation to Y-axis-up. The default is false.',
			),
		stepParasolidPreprocessingOption: z
			.enum([
				'NO_PRE_PROCESSING',
				'USE_BODYSHOP_PRE_PROCESSING_ADVANCED',
				'USE_TRANSLATOR_PRE_PROCESSING',
				'USE_BODYSHOP_PRE_PROCESSING',
				'USE_BODYSHOP_PRE_PROCESSING_ADVANCED_WITH_SURFS_TO_BSURFS_CONVERTING',
				'UNKNOWN',
			])
			.optional()
			.describe(
				'Original geometry processing mode to improve results of translation to STEP.',
			),
		stepUnit: z
			.enum([
				'METER',
				'CENTIMETER',
				'MILLIMETER',
				'INCH',
				'FOOT',
				'YARD',
				'UNKNOWN',
			])
			.optional()
			.describe('Units to export the model with. The default is METER.'),
		stepVersionString: z
			.enum(['AP242', 'AP203', 'AP214'])
			.optional()
			.describe(
				'Export STEP in version: `AP242` | `AP203` | `AP214`. The default is AP242.',
			),
		storeInDocument: z
			.boolean()
			.default(false)
			.describe(
				'false, which is sent unless you say otherwise, keeps the file for translations.download. true makes a new tab in the document instead, and translations.download has nothing to get.',
			),
	}),
});
const partStudiosExportInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		allowFaultyParts: z
			.boolean()
			.optional()
			.describe(
				'If true, parts with faults are imported. If false, faulty parts are omitted. The default is false.',
			),
		angularTolerance: z
			.number()
			.optional()
			.describe(
				'Determines the maximum angular deviation, between the analytical surface and its triangulation. Lower values result in a finer geometry and higher values result in coarser geometry.',
			),
		configuration: z
			.string()
			.optional()
			.describe(
				'The configuration, as elements.encodeConfiguration returns it.',
			),
		destinationName: z
			.string()
			.optional()
			.describe('The name of the exported file.'),
		distanceTolerance: z
			.number()
			.optional()
			.describe(
				'Determines the maximum distance deviation, between the analytical surface and its triangulation. Lower values result in a finer geometry and higher values result in coarser geometry.',
			),
		evaluateExportRule: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to evaluate the export rule for the given `formatName` and to include an `exportRuleFileName` value in the response. The default is false.',
			),
		excludeHiddenEntities: z
			.boolean()
			.optional()
			.describe('Whether or not to exclude hidden parts from export.'),
		flatten: z.boolean().optional(),
		formatName: z
			.string()
			.min(1)
			.describe('Such as PARASOLID, IGES or SOLIDWORKS.'),
		grouping: z
			.boolean()
			.optional()
			.describe(
				'Whether parts should be exported as a group or individually in a .zip file.',
			),
		includeExportIds: z
			.boolean()
			.optional()
			.describe(
				'Whether topology ids should be exported as parasolid attributes.',
			),
		includeSketches: z.boolean().optional(),
		linkDocumentId: identifier
			.optional()
			.describe(
				'The document that links to this one, when you can open only that one. For versions.',
			),
		linkDocumentWorkspaceId: identifier
			.optional()
			.describe('The workspace of the document that links to this one.'),
		maximumChordLength: z
			.number()
			.optional()
			.describe(
				'Determines the maximum of a triangle edge length. Lower values result in a finer geometry and higher values result in coarser geometry.',
			),
		parasolidMode: z
			.enum(['TEXT', 'BINARY', 'UNKNOWN'])
			.optional()
			.describe(
				'Export Parasolid in `BINARY` (.x_b) or `TEXT` (.x_t) mode. The default is TEXT.',
			),
		partIds: z
			.string()
			.optional()
			.describe(
				'IDs of the parts to retrieve. Use comma-separated IDs for multiple parts (example: partIds=JHK,JHD).',
			),
		resolution: z
			.enum(['fine', 'medium', 'coarse'])
			.optional()
			.describe('Determines export resolution of fine, medium, or coarse'),
		rhinoVersion: z
			.enum(['V2', 'V3', 'V4', 'V5', 'V6', 'V7', 'V8', 'UNKNOWN'])
			.optional(),
		stepVersionString: z
			.string()
			.optional()
			.describe(
				'Export STEP in version: `AP242` | `AP203` | `AP214`. The default is AP242.',
			),
		stlMode: z
			.enum(['TEXT', 'BINARY', 'UNKNOWN'])
			.optional()
			.describe('STL encoding type, `TEXT | BINARY`. The default is TEXT.'),
		storeInDocument: z
			.boolean()
			.default(false)
			.describe(
				'false, which is sent unless you say otherwise, keeps the file for translations.download. true makes a new tab in the document instead, and translations.download has nothing to get.',
			),
		unit: z.string().optional(),
		useGlbCompression: z.boolean().optional(),
		useGltfCompression: z.boolean().optional(),
		versionString: z
			.string()
			.optional()
			.describe(
				"Parasolid version number as string. Use '0' for the latest. The default is 0.",
			),
	}),
});
const partsListInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	linkDocumentId: linked,
	elementId: identifier
		.optional()
		.describe('The id of the element in which to perform the operation.'),
	configuration: config,
	withThumbnails: z
		.boolean()
		.optional()
		.describe(
			'Whether or not to include thumbnails (not supported for microversion). The default is false.',
		),
	includePropertyDefaults: z
		.boolean()
		.optional()
		.describe('If true, include metadata schema property defaults in response'),
	includeFlatParts: z.boolean().optional(),
});
const partsListInElementInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	withThumbnails: z
		.boolean()
		.optional()
		.describe(
			'Whether or not to include thumbnails (not supported for microversion). The default is false.',
		),
	includePropertyDefaults: z
		.boolean()
		.optional()
		.describe('If true, include metadata schema property defaults in response'),
	includeFlatParts: z.boolean().optional(),
	configuration: config,
	linkDocumentId: linked,
});
const partsGetBendTableInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	partid: modelId,
	linkDocumentId: linked,
});
const sketchesListInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	configuration: config,
	sketchId: z.array(identifier).min(1).optional(),
	output3D: z.boolean().optional().describe('The default is false.'),
	curvePoints: z.boolean().optional().describe('The default is false.'),
	includeGeometry: z.boolean().optional().describe('The default is true.'),
	linkDocumentId: linked,
});
const sketchesGetBoundingBoxesInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	sid: modelId,
	configuration: config,
	linkDocumentId: linked,
});
const sketchesListTessellatedEntitiesInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	sid: modelId,
	configuration: config,
	entityId: z.array(identifier).min(1).optional(),
	angleTolerance: z.number().optional(),
	chordTolerance: z.number().optional(),
	linkDocumentId: linked,
});
const drawingsCreateInput = z
	.strictObject({
		did: onshapeId,
		wid: onshapeId,
		body: z.strictObject({
			border: z
				.boolean()
				.optional()
				.describe(
					'Set to `true` to include a border in the drawing. The default is false.',
				),
			computeIntersection: z
				.boolean()
				.optional()
				.describe(
					'Set to `true` to compute and display virtual edges (curves drawn where parts intersect). Leave as `false` to improve performance. The default is false.',
				),
			decimalSeparator: z
				.string()
				.optional()
				.describe('`PERIOD` | `COMMA`. The default is PERIOD.'),
			displayStateId: identifier
				.optional()
				.describe("Apply this display state's properties to the drawing."),
			documentMicroversionId: identifier
				.optional()
				.describe(
					'Create a drawing of a part or assembly from this microversion.',
				),
			drawingName: z
				.string()
				.min(1)
				.describe('Provide a name for the drawing.'),
			elementConfiguration: z
				.string()
				.optional()
				.describe(
					'Apply this configuration from the source element to the drawing.',
				),
			elementId: identifier
				.optional()
				.describe('The id of the element in which to perform the operation.'),
			elementMicroversionId: identifier
				.optional()
				.describe(
					'The id of the element microversion in which to perform the operation.',
				),
			explosionId: identifier
				.optional()
				.describe('Apply this exploded view to the drawing.'),
			externalDocumentId: identifier
				.optional()
				.describe(
					'Create a drawing of an element from this external document.',
				),
			externalDocumentVersionId: identifier
				.optional()
				.describe(
					'Create a drawing of an element from this external document version.',
				),
			hiddenLines: z.enum(['drafting', 'excluded', 'marked']).optional(),
			includeSurfaces: z
				.boolean()
				.optional()
				.describe(
					'Set to `true` to include surfaces in the drawing. The default is false.',
				),
			includeWires: z
				.boolean()
				.optional()
				.describe(
					'Set to `true` to include wires in the drawing. The default is false.',
				),
			isFlattenedPart: z
				.boolean()
				.optional()
				.describe(
					'Set to `true` if creating a drawing from a flattened part. The default is false.',
				),
			isSketchOnly: z
				.boolean()
				.optional()
				.describe(
					'Set to `true` if creating a drawing of a sketch. The default is false.',
				),
			isSurface: z
				.boolean()
				.optional()
				.describe(
					'Set to `true` if creating a drawing from a surface. The default is false.',
				),
			language: z
				.string()
				.optional()
				.describe(
					'Set the language for the drawing. Accepts any ISO 639-1 standard language code. The default is en-us.',
				),
			location: z
				.strictObject({
					elementId: identifier
						.optional()
						.describe(
							'The id of an element which provides context for the position value specified.',
						),
					position: z
						.number()
						.int()
						.optional()
						.describe(
							'An indicator for the relative placement of the new element. If elementId is specified, a negative number indicates insertion prior to the element and a non-negative number indicates insertion following the element.',
						),
				})
				.optional()
				.describe('The location at which the new element should be inserted.'),
			modelType: z
				.string()
				.optional()
				.describe(
					'The type of model to include in the drawing: `partstudio` | `assembly`',
				),
			namedPositionId: identifier
				.optional()
				.describe('Apply this named view to the drawing.'),
			numberHorizontalZones: z
				.number()
				.int()
				.optional()
				.describe(
					"The number of horizontal zones to include in the drawing's graphics area. The default is 0.",
				),
			numberVerticalZones: z
				.number()
				.int()
				.optional()
				.describe(
					"The number of vertical zones to include in the drawing's graphics area. The default is 0.",
				),
			partId: identifier
				.optional()
				.describe('Include this part in the drawing.'),
			partNumber: z
				.string()
				.optional()
				.describe(
					'Only for drawings.createFromDocument, because it can be of another document.',
				),
			partQuery: z
				.string()
				.optional()
				.describe('Include all parts found by the query in the drawing.'),
			projection: z
				.string()
				.optional()
				.describe('Apply this projection to the drawing.'),
			pureSketch: z
				.boolean()
				.optional()
				.describe(
					'Set to `true` if creating the drawing of an empty sketch. The default is false.',
				),
			qualityOption: z
				.string()
				.optional()
				.describe(
					'`BEST_PERFORMANCE` | `BEST_QUALITY` | `BALANCED` | `ADAPTIVE`',
				),
			referenceType: z
				.number()
				.int()
				.optional()
				.describe(
					'Specify the type of element to create the drawing from. `0: UNKNOWN` | `1: PARTSTUDIO` | `2: ASSEMBLY` | `3: PART` | `4: FLATTENED_PART` | `5: COMPOSITE_PART` | `6: MESH_PART` | `7: SURFACE` | `8: SKETCH` | `9: CURVE`',
				),
			referenceTypeEnum: z
				.enum([
					'UNKNOWN',
					'PARTSTUDIO',
					'ASSEMBLY',
					'PART',
					'FLATTENED_PART',
					'COMPOSITE_PART',
					'MESH_PART',
					'SURFACE',
					'SKETCH',
					'CURVE',
					'BILLOFMATERIALS',
				])
				.optional(),
			revision: z
				.string()
				.optional()
				.describe(
					'Only for drawings.createFromDocument, because it can be of another document.',
				),
			showCutGeomOnly: z
				.boolean()
				.optional()
				.describe(
					'Set to `true` to show only cut geometry in the drawing. The default is false.',
				),
			showMbdAnnotations: z
				.boolean()
				.optional()
				.describe(
					'Set to `true` to include MBD data in the drawing. The default is false.',
				),
			simplificationOption: z
				.string()
				.optional()
				.describe(
					'`NONE` | `ABSOLUTE` | `RATIO_TO_MODEL` | `RATIO_TO_BODY` | `AUTOMATIC`',
				),
			simplificationThreshold: z
				.number()
				.optional()
				.describe('`NONE` | `UNKNOWN` | `SMOOTH` | `DRAFTING`'),
			size: z.string().optional().describe('Provide a size for the drawing.'),
			sketchIds: z
				.array(z.string())
				.optional()
				.describe('Include these sketches in the drawing.'),
			standard: z
				.string()
				.optional()
				.describe('Provide the Standard to use in the drawing.'),
			startZones: z
				.string()
				.optional()
				.describe('The zone in which to start the drawing.'),
			templateArgs: z
				.array(z.string())
				.optional()
				.describe(
					'Provide any additional arguments for the template being used for this drawing.',
				),
			templateDocumentId: identifier
				.optional()
				.describe('Apply the template from this document to the drawing.'),
			templateElementId: identifier
				.optional()
				.describe('Apply the template from this element to the drawing.'),
			templateName: z
				.string()
				.optional()
				.describe('Apply this template to the drawing.'),
			templateVersionId: identifier
				.optional()
				.describe('Apply the template from this version to the drawing.'),
			templateWorkspaceId: identifier
				.optional()
				.describe('Apply the template from this workspace to the drawing.'),
			titleblock: z
				.boolean()
				.optional()
				.describe(
					'Set to `true` to include a title block in the drawing. The default is false.',
				),
			units: z
				.string()
				.optional()
				.describe(
					'Units for the element: `METER` | `CENTIMETER` | `MILLIMETER` | `INCH` | `FOOT` | `YARD`',
				),
			views: z
				.string()
				.min(1)
				.describe('How many views to start with, such as four or zero.')
				.optional(),
			workspaceId: identifier
				.optional()
				.describe(
					'Create a drawing of a part or assembly from this workspace.',
				),
		}),
	})
	.refine((v) => (v.body.externalDocumentId ?? v.did) === v.did, {
		path: ['body', 'externalDocumentId'],
		message:
			'This comes from another document. Use drawings.createFromDocument for that, which asks for approval',
	})
	.refine((v) => !byRevision(v.body), {
		path: ['body'],
		message:
			'A part number or a revision can bring in a part of another document. Use drawings.createFromDocument for that, which asks for approval',
	})
	.refine(
		({ wid, body: b }) =>
			b.externalDocumentId !== undefined ||
			([
				b.externalDocumentVersionId,
				b.documentMicroversionId,
				b.elementMicroversionId,
			].every((x) => x === undefined) &&
				(b.workspaceId ?? wid) === wid),
		{
			path: ['body', 'externalDocumentId'],
			message:
				'Give the externalDocumentId of this version, microversion or workspace too. It can be another document. Use drawings.createFromDocument for that, which asks for approval',
		},
	);
const drawingsModifyInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	body: z.strictObject({
		description: z.string().min(1).describe('Shows in the history.').optional(),
		jsonRequests: z
			.array(
				z.looseObject({
					messageName: z.enum([
						'onshapeCreateAnnotations',
						'onshapeEditAnnotations',
					]),
					formatVersion: z.literal('2021-01-01'),
					annotations: z
						.array(z.looseObject({ type: z.string().min(1) }))
						.min(1)
						.max(200),
				}),
			)
			.min(1)
			.max(20)
			.describe('Array of drawing modification operations.'),
	}),
});
const drawingsGetModificationInput = z.strictObject({ mrid: segment });
const drawingsListViewsInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	transactionId: identifier
		.optional()
		.describe(
			'The id of the transaction in which this operation should take place. Transaction ids can be generated through the AppElement startTransaction API.',
		),
	changeId: identifier
		.optional()
		.describe(
			'The id of the last change made to this application element. This can be retrieved from the response for any app element modification endpoint.',
		),
});
const drawingsGetViewGeometryInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	viewid: segment.describe(
		'The id of the view in which to perform the operation.',
	),
	linkDocumentId: linked,
	transactionId: identifier
		.optional()
		.describe(
			'The id of the transaction in which this operation should take place. Transaction ids can be generated through the AppElement startTransaction API.',
		),
	changeId: identifier
		.optional()
		.describe(
			'The id of the last change made to this application element. This can be retrieved from the response for any app element modification endpoint.',
		),
	scale: z.number().optional().describe('Scale for measurements.'),
});
const drawingsListFormatsInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
});
const drawingsExportInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		colorMethod: z.string().optional(),
		configuration: z
			.string()
			.optional()
			.describe(
				'The configuration, as elements.encodeConfiguration returns it.',
			),
		currentSheetOnly: z.boolean().optional(),
		destinationName: z
			.string()
			.optional()
			.describe('The name of the exported file.'),
		dxfVersion: z.string().optional(),
		evaluateExportRule: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to evaluate the export rule for the given `formatName` and to include an `exportRuleFileName` value in the response. The default is false.',
			),
		excludeOffSheetContent: z.boolean().optional(),
		excludeTitleBlockAndFrame: z.boolean().optional(),
		formatName: z.string().min(1).describe('Such as PDF, DWG or DXF.'),
		imageHeight: z.number().int().optional(),
		imageWidth: z.number().int().optional(),
		linkDocumentId: identifier
			.optional()
			.describe(
				'The document that links to this one, when you can open only that one. For versions.',
			),
		linkDocumentWorkspaceId: identifier
			.optional()
			.describe('The workspace of the document that links to this one.'),
		pdfRasterImageQuality: z
			.union([
				z.literal(0),
				z.literal(150),
				z.literal(200),
				z.literal(300),
				z.literal(400),
				z.literal(600),
				z.literal(720),
				z.literal(1200),
				z.literal(2400),
				z.literal(4800),
			])
			.optional()
			.describe(
				'Drawing PDF export only. Resolution in DPI used for raster images such as shaded views, one of 150, 200, 300, 400, 600, 720, 1200, 2400 or 4800. Use 0 or omit for the default.',
			),
		pdfVectorQuality: z
			.union([
				z.literal(0),
				z.literal(150),
				z.literal(200),
				z.literal(300),
				z.literal(400),
				z.literal(600),
				z.literal(720),
				z.literal(1200),
				z.literal(2400),
				z.literal(4800),
			])
			.optional()
			.describe(
				'Drawing PDF export only. Resolution in DPI used for vector graphics, one of 150, 200, 300, 400, 600, 720, 1200, 2400 or 4800. Use 0 or omit for the default.',
			),
		pdfVersion: z.string().optional(),
		scaleOption: z.string().optional(),
		selectablePdfText: z.boolean().optional(),
		sheetIndices: z.array(z.number().int()).optional(),
		showOverriddenDimensions: z.boolean().optional(),
		splinesAsPolylines: z.boolean().optional(),
		storeInDocument: z
			.boolean()
			.default(false)
			.describe(
				'false, which is sent unless you say otherwise, keeps the file for translations.download. true makes a new tab in the document instead, and translations.download has nothing to get.',
			),
		textAsGeometry: z.boolean().optional(),
		textOption: z.string().optional(),
	}),
});
const featureStudiosCreateInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	body: z.strictObject({
		name: z
			.string()
			.min(1)
			.describe(
				'The name of the element being created. If blank, a name will be auto-generated.',
			),
	}),
});
const featureStudiosGetInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
});
const featureStudiosListFeatureSpecsInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
});
const featureStudiosReplaceInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		rejectMicroversionSkew: z
			.boolean()
			.describe(
				'true refuses the change when the tab has changed since sourceMicroversion.',
			)
			.optional(),
		serializationVersion: z
			.string()
			.min(1)
			.describe('As the reply you read names it.')
			.optional(),
		sourceMicroversion: z
			.string()
			.min(1)
			.describe('The microversion you read, as the reply names it.')
			.optional(),
		contents: z.string(),
	}),
});
const filesSetUnitsInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	body: z.strictObject({
		units: z.string().min(1).describe('Such as MILLIMETER or INCH.'),
	}),
});
const filesExportInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	body: z.strictObject({
		allowFaultyParts: z
			.boolean()
			.optional()
			.describe(
				'If true, parts with faults are imported. If false, faulty parts are omitted. The default is false.',
			),
		angularTolerance: z
			.number()
			.optional()
			.describe(
				'Determines the maximum angular deviation, between the analytical surface and its triangulation. Lower values result in a finer geometry and higher values result in coarser geometry.',
			),
		configuration: z
			.string()
			.optional()
			.describe(
				'The configuration, as elements.encodeConfiguration returns it.',
			),
		destinationName: z
			.string()
			.optional()
			.describe('The name of the exported file.'),
		distanceTolerance: z
			.number()
			.optional()
			.describe(
				'Determines the maximum distance deviation, between the analytical surface and its triangulation. Lower values result in a finer geometry and higher values result in coarser geometry.',
			),
		evaluateExportRule: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to evaluate the export rule for the given `formatName` and to include an `exportRuleFileName` value in the response. The default is false.',
			),
		excludeHiddenEntities: z
			.boolean()
			.optional()
			.describe('Whether or not to exclude hidden parts from export.'),
		flatten: z.boolean().optional(),
		formatName: z.string().min(1).describe('Such as PARASOLID, IGES or STL.'),
		grouping: z
			.boolean()
			.optional()
			.describe(
				'Whether parts should be exported as a group or individually in a .zip file.',
			),
		includeExportIds: z
			.boolean()
			.optional()
			.describe(
				'Whether topology ids should be exported as parasolid attributes.',
			),
		includeSketches: z.boolean().optional(),
		linkDocumentId: identifier
			.optional()
			.describe(
				'The document that links to this one, when you can open only that one. For versions.',
			),
		linkDocumentWorkspaceId: identifier
			.optional()
			.describe('The workspace of the document that links to this one.'),
		maximumChordLength: z
			.number()
			.optional()
			.describe(
				'Determines the maximum of a triangle edge length. Lower values result in a finer geometry and higher values result in coarser geometry.',
			),
		parasolidMode: z
			.enum(['TEXT', 'BINARY', 'UNKNOWN'])
			.optional()
			.describe(
				'Export Parasolid in `BINARY` (.x_b) or `TEXT` (.x_t) mode. The default is TEXT.',
			),
		resolution: z
			.enum(['fine', 'medium', 'coarse'])
			.optional()
			.describe('Determines export resolution of fine, medium, or coarse'),
		rhinoVersion: z
			.enum(['V2', 'V3', 'V4', 'V5', 'V6', 'V7', 'V8', 'UNKNOWN'])
			.optional(),
		stepVersionString: z
			.string()
			.optional()
			.describe(
				'Export STEP in version: `AP242` | `AP203` | `AP214`. The default is AP242.',
			),
		stlMode: z
			.enum(['TEXT', 'BINARY', 'UNKNOWN'])
			.optional()
			.describe('STL encoding type, `TEXT | BINARY`. The default is TEXT.'),
		storeInDocument: z
			.boolean()
			.default(false)
			.describe(
				'false, which is sent unless you say otherwise, keeps the file for translations.download. true makes a new tab in the document instead, and translations.download has nothing to get.',
			),
		unit: z.string().optional(),
		useGlbCompression: z.boolean().optional(),
		useGltfCompression: z.boolean().optional(),
		versionString: z
			.string()
			.optional()
			.describe(
				"Parasolid version number as string. Use '0' for the latest. The default is 0.",
			),
	}),
});
const translationsListInput = z.strictObject({
	did: onshapeId,
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(20)
		.optional()
		.describe('How many to return. The default is 20.'),
});
const translationsGetInput = z.strictObject({ tid: segment });
const translationsListFormatsInput = z.strictObject({});
const translationsDeleteInput = z.strictObject({ tid: segment });
const exportRulesGetOptionsInput = z.strictObject({
	cu: z.enum(['c', 'u']).describe('What cuid is: a company (c) or a user (u).'),
	cuid: onshapeId.describe(
		'The id of the company or user in which the operation should be performed.',
	),
});
const variablesCreateStudioInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	linkDocumentId: linked,
	body: z.strictObject({
		name: z
			.string()
			.min(1)
			.describe(
				'The name of the element being created. If blank, a name will be auto-generated.',
			),
	}),
});
const variablesListInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	includeValuesAndReferencedVariables: z
		.boolean()
		.optional()
		.describe('The default is false.'),
});
const variablesReplaceAllInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	body: z.array(
		z.strictObject({
			configuredDescription: z
				.strictObject({
					configurationParameterId: identifier
						.optional()
						.describe(
							'The id of the configuration input that drives this value.',
						),
					configurationToValue: z
						.record(z.string(), z.string())
						.optional()
						.describe('Map from configuration option id to string value.'),
				})
				.optional()
				.describe('A value that varies per option of a configuration input.'),
			configuredExpression: z
				.strictObject({
					configurationParameterId: identifier
						.optional()
						.describe(
							'The id of the configuration input that drives this value.',
						),
					configurationToValue: z
						.record(z.string(), z.string())
						.optional()
						.describe('Map from configuration option id to string value.'),
				})
				.optional()
				.describe('A value that varies per option of a configuration input.'),
			configuredMaterial: z
				.strictObject({
					configurationParameterId: identifier
						.optional()
						.describe(
							'The ID of the configuration input that drives this material.',
						),
					configurationToValue: z
						.record(
							z.string(),
							z.strictObject({
								displayName: z.string().optional(),
								id: identifier.optional(),
								libraryName: z.string().optional(),
								libraryReference: z
									.strictObject({
										documentId: identifier.optional(),
										elementId: identifier.optional(),
										elementMicroversionId: identifier.optional(),
										versionId: identifier.optional(),
									})
									.optional(),
								properties: z
									.array(
										z.strictObject({
											category: z.string().optional(),
											description: z.string().optional(),
											displayName: z.string().optional(),
											name: z.string().optional(),
											type: z.string().optional(),
											units: z.string().optional(),
											value: z.string().optional(),
										}),
									)
									.optional(),
							}),
						)
						.optional()
						.describe(
							'Map from configuration option ID to the material at that option. Must contain every option.',
						),
				})
				.optional()
				.describe(
					'A material that varies per option of a configuration input.',
				),
			description: z
				.string()
				.optional()
				.describe('Variable description, if not configured'),
			expression: z
				.string()
				.optional()
				.describe('Variable definition expression, if not configured'),
			material: z
				.strictObject({
					displayName: z.string().optional(),
					id: identifier.optional(),
					libraryName: z.string().optional(),
					libraryReference: z
						.strictObject({
							documentId: identifier.optional(),
							elementId: identifier.optional(),
							elementMicroversionId: identifier.optional(),
							versionId: identifier.optional(),
						})
						.optional(),
					properties: z
						.array(
							z.strictObject({
								category: z.string().optional(),
								description: z.string().optional(),
								displayName: z.string().optional(),
								name: z.string().optional(),
								type: z.string().optional(),
								units: z.string().optional(),
								value: z.string().optional(),
							}),
						)
						.optional(),
				})
				.optional()
				.describe(
					'Variable material, if `otherAssigned` is `MATERIAL` and not configured.',
				),
			name: z.string().min(1).describe('Variable name'),
			otherAssigned: z
				.enum(['ANY', 'MATERIAL'])
				.optional()
				.describe(
					'What kind of value an assigned variable of type `ANY` holds.',
				),
			type: z.string().min(1).describe('Such as LENGTH, ANGLE, NUMBER or ANY.'),
		}),
	),
});
const variablesListReferencesInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
});
const variablesReplaceReferencesInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	body: z.strictObject({
		references: z
			.array(
				z.strictObject({
					configurationIdToValue: z
						.record(
							z.string(),
							z.strictObject({
								configuredValue: z
									.strictObject({
										configurationParameterId: identifier
											.optional()
											.describe(
												'The id of the configuration input that drives this value.',
											),
										configurationToValue: z
											.record(z.string(), z.json())
											.optional()
											.describe(
												'Map from configuration option id to string value.',
											),
									})
									.optional()
									.describe(
										'A value that varies per option of a configuration input.',
									),
								value: z
									.string()
									.optional()
									.describe('The string value, if not configured'),
							}),
						)
						.optional()
						.describe('Optional map of configuration parameter id to value'),
					entireVariableStudio: z
						.boolean()
						.optional()
						.describe(
							'Whether all variables in the referenced variable studio are included',
						),
					referenceDocumentId: identifier
						.optional()
						.describe(
							'DocumentId of referenced variable studio, blank for intra-workspace references',
						),
					referenceElementId: identifier.describe(
						'ElementId of referenced variable studio',
					),
					referenceVersionId: identifier
						.optional()
						.describe(
							'VersionId of referenced variable studio, blank for intra-workspace references',
						),
					variableNames: z
						.array(z.string())
						.optional()
						.describe('Optional list of selected variables'),
				}),
			)
			.describe('List of variable studio references'),
	}),
});
const variablesGetScopeInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
});
const variablesSetScopeInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	body: z.strictObject({
		isAutomaticallyInserted: z
			.boolean()
			.describe(
				'Whether variable studio is automatically inserted into part studios and assemblies in the workspace',
			),
	}),
});
const materialsListInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
});
const metadataGetDocumentInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	linkDocumentId: linked,
	inferMetadataOwner: z.boolean().optional().describe('The default is false.'),
	depth: z.string().optional().describe('The default is 1.'),
	includeComputedProperties: z
		.boolean()
		.optional()
		.describe('The default is true.'),
	includeComputedAssemblyProperties: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	thumbnail: z.boolean().optional().describe('The default is false.'),
});
const metadataListElementsInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	linkDocumentId: linked,
	inferMetadataOwner: z.boolean().optional().describe('The default is false.'),
	depth: z.string().optional().describe('The default is 1.'),
	includeComputedProperties: z
		.boolean()
		.optional()
		.describe('The default is true.'),
	includeComputedAssemblyProperties: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	thumbnail: z.boolean().optional().describe('The default is false.'),
});
const metadataGetElementInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	inferMetadataOwner: z.boolean().optional().describe('The default is false.'),
	depth: z.string().optional().describe('The default is 1.'),
	includeComputedProperties: z
		.boolean()
		.optional()
		.describe('The default is true.'),
	includeComputedAssemblyProperties: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	thumbnail: z.boolean().optional().describe('The default is false.'),
});
const metadataListPartsInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	inferMetadataOwner: z.boolean().optional().describe('The default is false.'),
	includeComputedProperties: z
		.boolean()
		.optional()
		.describe('The default is true.'),
	includeComputedAssemblyProperties: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	thumbnail: z.boolean().optional().describe('The default is false.'),
});
const metadataGetPartInput = z.strictObject({
	did: onshapeId,
	wvm: wvmKind,
	wvmid: onshapeId,
	eid: onshapeId,
	iden: z
		.enum(['p', 'pi'])
		.describe('What pid is: a part ID (p) or a part identity (pi).'),
	pid: modelId,
	linkDocumentId: linked,
	configuration: config,
	rollbackBarIndex: rollback,
	elementMicroversionId: microversion,
	inferMetadataOwner: z.boolean().optional().describe('The default is false.'),
	includeComputedProperties: z
		.boolean()
		.optional()
		.describe('The default is true.'),
	includeComputedAssemblyProperties: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	thumbnail: z.boolean().optional().describe('The default is false.'),
});
const metadataUpdateDocumentInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	body: z.strictObject({ properties: propertyValues }),
});
const metadataUpdateElementInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	configuration: config,
	body: z.strictObject({ properties: propertyValues }),
});
const metadataUpdatePartInput = z
	.strictObject({
		did: onshapeId,
		wid: onshapeId,
		eid: onshapeId,
		pid: modelId,
		linkDocumentId: linked,
		configuration: config,
		body: z.strictObject({ properties: propertyValues }),
	})
	.transform((v) => ({
		...v,
		body: { ...v.body, jsonType: 'metadata-part', partId: v.pid },
	}));
const metadataListPropertiesInput = z.strictObject({
	ownerId: identifier.optional(),
	ownerType: z.number().int().optional().describe('The default is 1.'),
	documentId: identifier.optional(),
	categoryIds: z.array(z.string()).min(1).optional(),
	objectType: z.number().int().optional(),
	strict: z.boolean().optional().describe('The default is true.'),
	includeObjectTypeDefaults: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	includeComputedProperties: z
		.boolean()
		.optional()
		.describe('The default is true.'),
	includePartPropertiesTableOnlyProperties: z
		.boolean()
		.optional()
		.describe('The default is true.'),
	onlyActive: z.boolean().optional().describe('The default is false.'),
	onlyObjectTypeDefaults: z
		.boolean()
		.optional()
		.describe('The default is false.'),
});
const standardContentListInput = z.strictObject({
	standard: z
		.string()
		.optional()
		.describe(
			'If provided, list only standard content corresponding to this standard.',
		),
});
const standardContentListParametersInput = z.strictObject({ did: onshapeId });
const standardContentGetMetadataInput = z.strictObject({
	did: onshapeId,
	vid: onshapeId,
	eid: onshapeId,
	pid: modelId,
	configuration: config,
	linkDocumentId: linked,
	companyId: identifier.optional(),
	includeComputedProperties: z
		.boolean()
		.optional()
		.describe('The default is true.'),
	includeComputedAssemblyProperties: z
		.boolean()
		.optional()
		.describe('The default is false.'),
	thumbnail: z.boolean().optional().describe('The default is false.'),
});
const standardContentUpdateMetadataInput = z.strictObject({
	did: onshapeId,
	linkDocumentId: linked,
	companyId: identifier.optional(),
	body: z.strictObject({ properties: propertyValues }),
});
const standardContentSetPartNumbersInput = z.strictObject({
	did: onshapeId,
	companyId: identifier
		.optional()
		.describe('The id of the company that owns the metadata to be modified.'),
	body: z.strictObject({
		specifiers: z
			.array(
				z.strictObject({
					parameters: z
						.array(
							z.strictObject({
								parameterId: z.string().min(1),
								value: z.string().min(1),
							}),
						)
						.min(1),
					customParameters: propertyValues,
				}),
			)
			.min(1)
			.max(100),
	}),
});
const partNumbersNextInput = z.strictObject({
	cid: onshapeId.describe('The company.').optional(),
	did: onshapeId.describe('A document of the company.').optional(),
	body: z.strictObject({
		itemPartNumbers: z.array(
			z.strictObject({
				categories: z
					.array(
						z.strictObject({
							id: identifier.optional(),
							name: z.string().optional(),
						}),
					)
					.optional(),
				configuration: z
					.string()
					.optional()
					.describe(
						'The configuration, as elements.encodeConfiguration returns it.',
					),
				documentId: identifier.optional().describe('Document ID'),
				elementId: identifier.optional().describe('Element (tab) ID'),
				elementType: z
					.number()
					.int()
					.optional()
					.describe(
						'Element Type. Must be one of: `-1`: Unknown, `0`: Part Studio, `1`: Assembly, `2`: Drawing. `4` : Blob, `8`: Variable Studio',
					),
				id: identifier.optional(),
				mimeType: z.string().optional(),
				numberSchemeResourceTypeId: identifier
					.optional()
					.describe(
						'Must be one of: `8c96700620f77935a0b2cddc`: Part Studio, assembly, or drawing, `29cd738cc6a8819fe84864e0`: Non-geometric items, `10f29fc285510ebc648108e6`: Standard content',
					),
				partId: identifier.optional().describe('Part ID'),
				partNumber: z.string().optional().describe('Current part number'),
				versionId: identifier.optional().describe('Version ID'),
				workspaceId: identifier.optional().describe('Workspace ID'),
			}),
		),
		skipPartNumbers: z
			.array(z.string())
			.optional()
			.describe(
				'Comma-separated list of part numbers to skip creating new part numbers for.',
			),
	}),
});
const partsWhereUsedInput = z
	.strictObject({
		documentId: identifier
			.optional()
			.describe('Document that contains the part or assembly.'),
		elementId: identifier
			.optional()
			.describe('Element that contains the part or assembly.'),
		versionId: identifier
			.optional()
			.describe(
				'Version that contains the part or assembly. One of `versionId` and `useLatestVersion` is required.',
			),
		configuration: config,
		partId: identifier
			.optional()
			.describe(
				'Part to find. When `elementId` is a Part Studio, `partId` or `partNumber` is required. parts.listInElement has them.',
			),
		partNumber: z
			.string()
			.optional()
			.describe(
				'Part to find. When `elementId` is a Part Studio, `partId` or `partNumber` is required. parts.listInElement has them.',
			),
		includeProperties: z
			.boolean()
			.optional()
			.describe(
				'If true, include metadata properties for each result item. The default is false.',
			),
		filter: z
			.number()
			.int()
			.optional()
			.describe(
				'Filter results by one of the following: `0: LATEST_REVISION, 1: ALL_REVISIONS, 2: ALL_VERSIONS (default), 3: ALL, 5: LATEST_VERSIONS, 6: MOST_RECENT_REVISION`.',
			),
		includeVersionInfo: z
			.boolean()
			.optional()
			.describe(
				'If `true`, include the list of document versions in which the queried item has been referenced by other documents. Each entry contains the version ID and name.',
			),
		useLatestVersion: z
			.boolean()
			.optional()
			.describe(
				'If `true`, automatically resolves to the most recent referenced document version for the queried item. One of `versionId` and `useLatestVersion` is required. The default is false.',
			),
		limitToTypes: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of element types to limit results to. Valid values: `0: PARTSTUDIO, 1: ASSEMBLY, 2: DRAWING`.',
			),
	})
	.refine((v) => v.versionId !== undefined || v.useLatestVersion === true, {
		path: ['versionId'],
		message: 'Give a versionId or set useLatestVersion',
	});
const tableTemplatesListForCompanyInput = z.strictObject({
	cid: segment.describe(
		'The id of the company in which to perform the operation.',
	),
	templateType: z
		.enum(['BOM', 'REVISION_TABLE', 'INSPECTION_TABLE'])
		.optional()
		.describe('Only templates of this kind.'),
	onlyActive: z.boolean().optional().describe('The default is false.'),
	includeDefaults: z.boolean().optional().describe('The default is true.'),
});
const tableTemplatesListForDocumentInput = z.strictObject({
	did: onshapeId,
	templateType: z
		.enum(['BOM', 'REVISION_TABLE', 'INSPECTION_TABLE'])
		.optional()
		.describe('Only templates of this kind.'),
	onlyActive: z.boolean().optional().describe('The default is true.'),
	includeDefaults: z.boolean().optional().describe('The default is true.'),
});
const tableTemplatesGetInput = z.strictObject({
	tid: segment.describe(
		'The id of the template in which to perform the operation.',
	),
});
const tableTemplatesCreateInput = z.strictObject({
	body: z.strictObject({
		companyId: onshapeId,
		isAllCaps: z.boolean().optional(),
		isIndented: z.boolean().optional(),
		isShowingTopLevelAssemblyRow: z.boolean().optional(),
		name: z.string().min(1),
		propertyColumns: z.array(z.string()),
		tableType: z.enum(['BOM', 'REVISION_TABLE', 'INSPECTION_TABLE']),
	}),
});
const tableTemplatesDeleteInput = z.strictObject({
	tid: segment.describe(
		'The id of the template in which to perform the operation.',
	),
});
const thumbnailsGetForDocumentInput = z.strictObject({ did: onshapeId });
const thumbnailsGetForVersionInput = z.strictObject({
	did: onshapeId,
	vid: onshapeId,
	linkDocumentId: linked,
});
const thumbnailsGetForWorkspaceInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
});
const thumbnailsGetForElementInput = z.strictObject({
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
});
const commentsListInput = z.strictObject({
	did: onshapeId,
	objectType: z.number().int().optional().describe('The default is 6.'),
	pid: z.string().min(1).describe('Only answers to this comment.').optional(),
	eid: onshapeId.describe('Only comments on this tab.').optional(),
	filter: z.number().int().optional().describe('The default is 0.'),
	resolved: z.boolean().optional().describe('The default is true.'),
	sortColumn: z.string().optional().describe('The default is createdAt.'),
	sortOrder: z.enum(['asc', 'desc']).optional(),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe('How many to return. The default is 20.'),
});
const commentsGetInput = z.strictObject({ cid: segment });
const commentsCreateInput = z.strictObject({
	body: z.strictObject({
		assignee: onshapeId
			.describe('The user who has to do something about it.')
			.optional(),
		documentId: onshapeId,
		elementFeature: z.string().optional(),
		elementId: onshapeId.describe('The tab it is about.').optional(),
		elementQuery: z.string().optional(),
		message: z.string().min(1),
		objectId: identifier.optional(),
		objectType: z.number().int().optional(),
		parentId: onshapeId.describe('The comment it answers.').optional(),
		versionId: onshapeId.optional(),
		workspaceId: onshapeId.optional(),
	}),
});
const commentsUpdateInput = z.strictObject({
	cid: segment,
	body: z.strictObject({ message: z.string().min(1) }),
});
const commentsResolveInput = z.strictObject({ cid: segment });
const commentsReopenInput = z.strictObject({ cid: segment });
const commentsDeleteInput = z.strictObject({ cid: segment });
const commentsDeleteAttachmentsInput = z.strictObject({ cid: segment });
const releasesGetInput = z.strictObject({
	rpid: segment.describe(
		'Release candidate package ID, as returned by createReleasePackage.',
	),
	detailed: z.boolean().optional().describe('The default is false.'),
	fullHistory: z.boolean().optional().describe('The default is false.'),
});
const releasesCreateInput = z.strictObject({
	wfid: segment.describe('The releaseWorkflow.id of workflows.getActive.'),
	body: z.strictObject({
		items: z
			.array(
				z.strictObject({
					id: z
						.string()
						.min(1)
						.optional()
						.describe('The item in the candidate, to change it.'),
					documentId: onshapeId.optional(),
					versionId: onshapeId.optional(),
					workspaceId: onshapeId.optional(),
					elementId: onshapeId.optional(),
					elementType: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('0 Part Studio, 1 assembly, 2 drawing, 4 file.'),
					partId: z.string().min(1).optional(),
					partNumber: z.string().min(1).optional(),
					configuration: z.string().min(1).optional(),
					revisionId: onshapeId.optional().describe('For an obsoletion.'),
					href: z.url().optional(),
					properties: propertyValues.optional(),
				}),
			)
			.min(1)
			.max(200),
		properties: propertyValues.optional(),
	}),
});
const releasesCreateObsoletionInput = z.strictObject({
	wfid: segment.describe('The obsoletionWorkflow.id of workflows.getActive.'),
	revisionId: identifier.describe('ID of revision to obsolete. See Revision.'),
});
const releasesUpdateInput = z.strictObject({
	rpid: segment.describe(
		'Release candidate package ID, as returned by createReleasePackage.',
	),
	body: z
		.strictObject({
			items: z
				.array(
					z.strictObject({
						id: z
							.string()
							.min(1)
							.optional()
							.describe('The item in the candidate, to change it.'),
						documentId: onshapeId.optional(),
						versionId: onshapeId.optional(),
						workspaceId: onshapeId.optional(),
						elementId: onshapeId.optional(),
						elementType: z
							.number()
							.int()
							.min(0)
							.optional()
							.describe('0 Part Studio, 1 assembly, 2 drawing, 4 file.'),
						partId: z.string().min(1).optional(),
						partNumber: z.string().min(1).optional(),
						configuration: z.string().min(1).optional(),
						revisionId: onshapeId.optional().describe('For an obsoletion.'),
						href: z.url().optional(),
						properties: propertyValues.optional(),
					}),
				)
				.min(1)
				.max(200)
				.optional(),
			properties: propertyValues
				.optional()
				.describe('Release candidate properties.'),
		})
		.refine(
			(v) => v.items !== undefined || v.properties !== undefined,
			'Send items or properties',
		),
});
const releasesAddItemsInput = z.strictObject({
	rpid: segment.describe(
		'Release candidate package ID, as returned by createReleasePackage.',
	),
	body: z.strictObject({
		items: z
			.array(
				z.strictObject({
					id: z
						.string()
						.min(1)
						.optional()
						.describe('The item in the candidate, to change it.'),
					documentId: onshapeId.optional(),
					versionId: onshapeId.optional(),
					workspaceId: onshapeId.optional(),
					elementId: onshapeId.optional(),
					elementType: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('0 Part Studio, 1 assembly, 2 drawing, 4 file.'),
					partId: z.string().min(1).optional(),
					partNumber: z.string().min(1).optional(),
					configuration: z.string().min(1).optional(),
					revisionId: onshapeId.optional().describe('For an obsoletion.'),
					href: z.url().optional(),
					properties: propertyValues.optional(),
				}),
			)
			.min(1)
			.max(200),
		properties: propertyValues.optional(),
	}),
});
const releasesRemoveItemsInput = z.strictObject({
	rpid: segment.describe(
		'Release candidate package ID, as returned by createReleasePackage.',
	),
	body: z.strictObject({
		itemIds: z
			.array(z.string().min(1))
			.min(1)
			.max(200)
			.describe(
				'Items to remove from the release candidate when `action=REMOVE_ITEMS`.',
			),
	}),
});
const releasesTransitionInput = z.strictObject({
	rpid: segment.describe(
		'Release candidate package ID, as returned by createReleasePackage.',
	),
	wfaction: z
		.string()
		.min(1)
		.describe(
			'A step that is open in releases.get, such as SUBMIT, RELEASE, REJECT, OBSOLETE, CREATE_AND_RELEASE, CREATE_AND_OBSOLETE or OS_DISCARD.',
		),
	body: z.strictObject({
		items: z
			.array(
				z.strictObject({
					id: z
						.string()
						.min(1)
						.optional()
						.describe('The item in the candidate, to change it.'),
					documentId: onshapeId.optional(),
					versionId: onshapeId.optional(),
					workspaceId: onshapeId.optional(),
					elementId: onshapeId.optional(),
					elementType: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('0 Part Studio, 1 assembly, 2 drawing, 4 file.'),
					partId: z.string().min(1).optional(),
					partNumber: z.string().min(1).optional(),
					configuration: z.string().min(1).optional(),
					revisionId: onshapeId.optional().describe('For an obsoletion.'),
					href: z.url().optional(),
					properties: propertyValues.optional(),
				}),
			)
			.min(1)
			.max(200)
			.optional(),
		properties: propertyValues
			.optional()
			.describe('Release candidate properties.'),
	}),
});
const revisionsListInput = z.strictObject({
	cid: segment.describe('The company or enterprise ID that owns the resource.'),
	elementType: z
		.number()
		.int()
		.min(0)
		.describe('0 Part Studio, 1 assembly, 2 drawing, 4 file.')
		.optional(),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('How many to return. The default is 20.'),
	latestOnly: z
		.boolean()
		.optional()
		.describe(
			'Whether to limit search to only latest revisions. The default is false.',
		),
	after: moment
		.optional()
		.describe(
			'The earliest creation date of the revision to find. The default is 2000-01-01T00:00:00Z.',
		),
});
const revisionsGetByPartNumberInput = z.strictObject({
	cid: segment.describe('The company or enterprise ID that owns the resource.'),
	pnum: segment.describe('Part number.'),
	revision: z.string().optional().describe('ID of the revision to get'),
	elementType: z
		.number()
		.int()
		.min(0)
		.describe('0 Part Studio, 1 assembly, 2 drawing, 4 file.')
		.optional(),
});
const revisionsGetLatestInput = z.strictObject({
	cd: z
		.enum(['c', 'd'])
		.describe('What cdid is: a company (c) or a document (d).'),
	cdid: onshapeId.describe('Company ID or document ID'),
	pnum: segment.describe('Part number.'),
	et: z
		.enum(['0', '1', '2', '4'])
		.describe('0 Part Studio, 1 assembly, 2 drawing, 4 file.'),
});
const revisionsListForPartNumberInput = z.strictObject({
	cid: segment.describe('The company or enterprise ID that owns the resource.'),
	pnum: segment.describe('Part number.'),
	elementType: z
		.enum(['0', '1', '2', '4'])
		.describe('0 Part Studio, 1 assembly, 2 drawing, 4 file.'),
	fillApprovers: z
		.boolean()
		.optional()
		.describe(
			'Set to `true` to return a list of approvers. Default is `false` and will return `null`.',
		),
	fillExportPermission: z
		.boolean()
		.optional()
		.describe(
			'Set to `true` to return a list of export permissions. Default is `false` and will return `null`.',
		),
	supportChangeType: z
		.boolean()
		.optional()
		.describe(
			'Whether the revision can change object type. Used in reuse part number flow. The default is false.',
		),
});
const revisionsListForElementInput = z.strictObject({
	cid: segment.describe('The company or enterprise ID that owns the resource.'),
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	linkDocumentId: linked,
	configuration: config,
	elementType: z
		.enum(['0', '1', '2', '4'])
		.describe('0 Part Studio, 1 assembly, 2 drawing, 4 file.'),
	fillApprovers: z
		.boolean()
		.optional()
		.describe(
			'Set to `true` to return a list of approvers. Default is `false` and will return `null`.',
		),
	fillExportPermission: z
		.boolean()
		.optional()
		.describe(
			'Set to `true` to return a list of export permissions. Default is `false` and will return `null`.',
		),
	supportChangeType: z
		.boolean()
		.optional()
		.describe(
			'Whether the revision can change object type. Used in reuse part number flow. The default is false.',
		),
});
const revisionsListForPartInput = z.strictObject({
	cid: segment.describe('The company or enterprise ID that owns the resource.'),
	did: onshapeId,
	wv: wvKind,
	wvid: onshapeId,
	eid: onshapeId,
	pid: modelId.describe('Part ID.'),
	configuration: config,
	linkDocumentId: linked,
	fillApprovers: z
		.boolean()
		.optional()
		.describe(
			'Set to `true` to return a list of approvers. Default is `false` and will return `null`.',
		),
	fillExportPermission: z
		.boolean()
		.optional()
		.describe(
			'Set to `true` to return a list of export permissions. Default is `false` and will return `null`.',
		),
	supportChangeType: z
		.boolean()
		.optional()
		.describe(
			'Whether the revision can change object type. Used in reuse part number flow. The default is false.',
		),
});
const revisionsListForDocumentInput = z.strictObject({ did: onshapeId });
const revisionsListForVersionInput = z.strictObject({
	did: onshapeId,
	vid: onshapeId,
});
const itemsListInput = z
	.strictObject({
		documentId: identifier
			.optional()
			.describe(
				'ID of any document owned by the company/classroom/enterprise.',
			),
		companyId: identifier
			.optional()
			.describe('Company/classroom/enterprise ID.'),
		q: z.string().optional().describe('Optional search string.'),
		publishStates: z
			.string()
			.optional()
			.describe(
				'Refine returned items by publish states: `0: PENDING | 1: ACTIVE | 2: INACTIVE`',
			),
		classification: z
			.string()
			.optional()
			.describe(
				'Refine returned items by classification. Classifications are managed in company/classroom/enterprise Properties settings.',
			),
		offset: z.number().int().min(0).optional().describe('How many to skip.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 30.'),
	})
	.refine((v) => v.documentId !== undefined || v.companyId !== undefined, {
		path: ['companyId'],
		message: 'Give a company or one of its documents',
	});
const itemsGetInput = z
	.strictObject({
		iid: segment.describe('Item ID.'),
		documentId: identifier
			.optional()
			.describe(
				'ID of any document owned by the company/classroom/enterprise.',
			),
		companyId: identifier
			.optional()
			.describe('Company/classroom/enterprise ID.'),
	})
	.refine((v) => v.documentId !== undefined || v.companyId !== undefined, {
		path: ['companyId'],
		message: 'Give a company or one of its documents',
	});
const itemsCreateInput = z.strictObject({
	body: z.strictObject({
		companyId: onshapeId.describe(
			'ID of the company, classroom, or enterprise that owns this item.',
		),
		name: z.string().min(1).describe('Item name.'),
	}),
});
const itemsUpdateInput = z.strictObject({
	iid: segment.describe('ID of the item to update.'),
	body: z.strictObject({
		companyId: onshapeId.describe(
			'ID of the company, classroom, or enterprise that owns this item.',
		),
		name: z.string().min(1).describe('Item name.'),
	}),
});
const itemsSetStateInput = z.strictObject({
	iid: segment.describe('ID of the item to update.'),
	body: z.strictObject({
		companyId: onshapeId.describe(
			'ID of the company, classroom, or enterprise that owns this item.',
		),
		publishState: z
			.number()
			.int()
			.min(0)
			.max(2)
			.describe('0 pending, 1 active, 2 inactive.'),
	}),
});
const itemsDeleteInput = z.strictObject({
	iid: segment.describe('ID of the item to delete.'),
});
const publicationsCreateInput = z.strictObject({
	body: z.strictObject({
		description: z.string().optional(),
		items: z
			.array(
				z.strictObject({
					documentId: onshapeId,
					versionId: onshapeId,
					elementId: onshapeId,
					partId: z.string().min(1).optional(),
					encodedConfiguration: z.string().min(1).optional(),
					isAssembly: z.boolean().optional(),
					isWholePartStudio: z.boolean().optional(),
					isBlob: z.boolean().optional(),
					revisionId: onshapeId.optional(),
				}),
			)
			.min(1)
			.max(100)
			.optional(),
		name: z.string().min(1),
		ownerId: identifier.optional(),
		ownerType: z.number().int().min(0).max(1).optional(),
	}),
});
const publicationsUpdateInput = z.strictObject({
	pid: onshapeId.describe('Publication ID.'),
	body: z
		.strictObject({
			description: z.string().optional(),
			name: z.string().min(1).optional(),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const publicationsListItemsInput = z.strictObject({
	pid: onshapeId.describe('Publication ID.'),
});
const publicationsAddItemsInput = z.strictObject({
	pid: onshapeId.describe('Publication ID.'),
	body: z.strictObject({
		items: z
			.array(
				z.strictObject({
					documentId: onshapeId,
					versionId: onshapeId,
					elementId: onshapeId,
					partId: z.string().min(1).optional(),
					encodedConfiguration: z.string().min(1).optional(),
					isAssembly: z.boolean().optional(),
					isWholePartStudio: z.boolean().optional(),
					isBlob: z.boolean().optional(),
					revisionId: onshapeId.optional(),
				}),
			)
			.min(1)
			.max(100),
	}),
});
const publicationsRemoveItemInput = z.strictObject({
	pid: onshapeId.describe('Publication ID.'),
	iid: segment.describe('Publication item ID.'),
});
const publicationsDeleteInput = z.strictObject({
	pid: onshapeId.describe('Publication ID.'),
});
const tasksListInput = z.strictObject({
	userId: identifier.optional(),
	status: z.number().int().optional().describe('The default is 2.'),
	role: z.number().int().optional().describe('The default is 1.'),
	order: z.number().int().optional().describe('The default is 1.'),
	type: z.array(z.string()).min(1).optional(),
	documentId: identifier.optional(),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('How many to return. The default is 50.'),
});
const tasksGetInput = z.strictObject({ tid: segment });
const tasksCreateInput = z.strictObject({
	body: z.strictObject({
		companyId: onshapeId.describe('Id of the company that owns the task.'),
		description: z.string().optional().describe('Description of the task.'),
		documentId: onshapeId
			.optional()
			.describe('Id of a document to associate the task to.'),
		itemParams: z
			.array(
				z.strictObject({
					documentId: onshapeId,
					workspaceId: onshapeId.optional(),
					versionId: onshapeId.optional(),
					elementId: onshapeId.optional(),
					elementType: z.number().int().min(0).max(9).optional(),
					partId: z.string().min(1).optional(),
					revisionId: onshapeId.optional(),
					configuration: z.string().min(1).optional(),
					name: z.string().min(1).optional(),
					description: z.string().min(1).optional(),
				}),
			)
			.min(1)
			.max(100)
			.optional()
			.describe('References to include in the task.'),
		name: z.string().min(1).describe('Name of the task.'),
		propertyValues: propertyValues
			.optional()
			.describe('Set Task metadata properties.'),
	}),
});
const tasksUpdateInput = z.strictObject({
	tid: segment,
	body: z
		.strictObject({
			deleteItemIds: z
				.array(z.string().min(1))
				.min(1)
				.describe('References to take out.')
				.optional(),
			descriptionParamValue: z
				.string()
				.describe('The new description.')
				.optional(),
			itemParams: z
				.array(
					z.strictObject({
						documentId: onshapeId,
						workspaceId: onshapeId.optional(),
						versionId: onshapeId.optional(),
						elementId: onshapeId.optional(),
						elementType: z.number().int().min(0).max(9).optional(),
						partId: z.string().min(1).optional(),
						revisionId: onshapeId.optional(),
						configuration: z.string().min(1).optional(),
						name: z.string().min(1).optional(),
						description: z.string().min(1).optional(),
					}),
				)
				.min(1)
				.max(100)
				.optional()
				.describe('References to add to the task.'),
			nameParamValue: z.string().min(1).describe('The new name.').optional(),
			propertyValues: propertyValues
				.optional()
				.describe('Task metadata properties.'),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field to change',
		),
});
const tasksTransitionInput = z.strictObject({
	tid: segment,
	transition: segment,
});
const workflowsGetActiveInput = z.strictObject({
	documentId: identifier.optional(),
});
const workflowsListApproversInput = z.strictObject({
	companyId: segment,
	q: z.string().optional(),
	expandTeams: z.boolean().optional().describe('The default is true.'),
	includeSelf: z.boolean().optional().describe('The default is true.'),
	excludeConnections: z.boolean().optional().describe('The default is false.'),
});
const workflowsListObjectsInput = z.strictObject({
	cid: segment.describe('The company or enterprise ID that owns the resource.'),
	objectTypes: z
		.array(z.enum(['RELEASE', 'TASK', 'ASSIGNMENT', 'OBSOLETION']))
		.min(1)
		.optional()
		.describe(
			'Optionally filter for specific workflowable types. Defaults to RELEASE and OBSOLETION',
		),
	states: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'Optionally filter for specific workflow states like PENDING, RELEASED',
		),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('How many to return. The default is 20.'),
	modifiedAfter: moment
		.optional()
		.describe(
			'The earliest modification date of workflowable object to find. The default is 2000-01-01T00:00:00Z.',
		),
});
const workflowsGetObjectInput = z.strictObject({
	objectId: segment.describe(
		'Id of a workflowable object like release package, task etc.',
	),
	requestId: identifier
		.optional()
		.describe(
			'Optional request ID to filter error messages. If provided, returns the most recent error associated with that specific request.',
		),
	afterDateTime: moment
		.optional()
		.describe(
			'Optional date-time (ISO-8601 format) to filter error messages. If provided (and requestId is not), returns the most recent error after this date.',
		),
});
const workflowsGetAuditLogInput = z.strictObject({
	objectId: segment.describe(
		'Id of a workflowable object like release package, task etc.',
	),
	enableLedger: z
		.boolean()
		.optional()
		.describe(
			"Whether to include release ledger entries in the audit log response. Has no effect unless ledger data is also enabled for the caller's company; when that is not the case, ledger entries are never included regardless of this value. Defaults to `true`.",
		),
});
const webhookSubscriptionsListInput = z.strictObject({
	company: z.string().optional(),
	user: z.string().optional(),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(20)
		.optional()
		.describe('How many to return. The default is 20.'),
});
const webhookSubscriptionsGetInput = z.strictObject({ webhookid: segment });
const webhookSubscriptionsCreateInput = z.strictObject({
	body: z
		.strictObject({
			companyId: onshapeId
				.describe('All documents of this company. For company admins.')
				.optional(),
			data: z.string().optional(),
			description: z.string().optional().describe('Webhook description.'),
			documentId: onshapeId.describe('Only this document.').optional(),
			events: z
				.array(
					z.enum([
						'onshape.model.lifecycle.changed',
						'onshape.model.translation.complete',
						'onshape.model.lifecycle.metadata',
						'onshape.model.lifecycle.createversion',
						'onshape.model.lifecycle.createworkspace',
						'onshape.model.lifecycle.deleteworkspace',
						'onshape.model.lifecycle.mergeworkspace',
						'onshape.model.lifecycle.restoreworkspace',
						'onshape.model.lifecycle.updateworkspaceunits',
						'onshape.model.lifecycle.createelement',
						'onshape.model.lifecycle.deleteelement',
						'onshape.document.lifecycle.statechange',
						'onshape.document.lifecycle.shared',
						'onshape.model.lifecycle.changed.externalreferences',
						'onshape.model.lifecycle.changed.namedviews',
						'onshape.document.lifecycle.created',
						'onshape.revision.created',
						'onshape.comment.create',
						'onshape.comment.update',
						'onshape.comment.delete',
						'onshape.document.lifecycle.import',
						'onshape.document.lifecycle.export',
						'onshape.document.lifecycle.copy',
						'onshape.document.lifecycle.exporttocloud',
						'onshape.document.lifecycle.madepublic',
						'onshape.document.lifecycle.madeprivate',
						'onshape.workflow.transition',
						'onshape.plm.job.created',
						'onshape.plm.settings.changed',
						'onshape.user.lifecycle.addcompanyuser',
						'onshape.user.lifecycle.removecompanyuser',
						'onshape.team.addmember',
						'onshape.team.removemember',
						'onshape.team.created',
						'onshape.team.deleted',
						'onshape.task.created',
						'onshape.task.updated',
						'onshape.task.deleted',
						'onshape.task.transition',
						'onshape.company.permission.grant',
						'onshape.company.ssopolicy.update',
						'onshape.user.password.reset',
						'onshape.company.2fapolicy.update',
						'onshape.app.authorized',
					]),
				)
				.min(1)
				.describe('List of events for which webhook callback is invoked.'),
			isTransient: z
				.boolean()
				.describe(
					'false keeps the webhook. Otherwise Onshape removes it after a while without use.',
				)
				.optional(),
			name: z.string().optional().describe('Webhook name.'),
			options: z
				.strictObject({
					collapseEvents: z
						.boolean()
						.describe(
							'true sends one call for several events of the same kind.',
						),
				})
				.default({ collapseEvents: false }),
			scope: z
				.enum(['USER'])
				.optional()
				.describe(
					'USER subscribes the authenticated user to assigned comment threads and direct mentions across accessible documents. Only comment create, update, and delete events are supported. Omit to retain document, company, or application scoping.',
				),
			url: wholeUrl.describe('Where Onshape sends the events.'),
			userId: onshapeId
				.describe('With scope USER: the user of this connection.')
				.optional(),
		})
		.refine(
			(v) =>
				v.documentId !== undefined ||
				v.companyId !== undefined ||
				v.scope !== undefined,
			{
				path: ['documentId'],
				message:
					'Say what to watch: a documentId, a companyId or the scope USER',
			},
		)
		.refine(
			(v) =>
				!v.events.includes('onshape.document.lifecycle.statechange') ||
				(v.documentId !== undefined && v.companyId === undefined),
			{
				path: ['documentId'],
				message:
					'onshape.document.lifecycle.statechange needs a documentId and no companyId',
			},
		),
});
const webhookSubscriptionsUpdateInput = z
	.strictObject({
		webhookid: segment,
		body: z
			.strictObject({
				companyId: onshapeId
					.describe('All documents of this company. For company admins.')
					.optional(),
				data: z.string().optional(),
				description: z.string().optional().describe('Webhook description.'),
				documentId: onshapeId.describe('Only this document.').optional(),
				events: z
					.array(
						z.enum([
							'onshape.model.lifecycle.changed',
							'onshape.model.translation.complete',
							'onshape.model.lifecycle.metadata',
							'onshape.model.lifecycle.createversion',
							'onshape.model.lifecycle.createworkspace',
							'onshape.model.lifecycle.deleteworkspace',
							'onshape.model.lifecycle.mergeworkspace',
							'onshape.model.lifecycle.restoreworkspace',
							'onshape.model.lifecycle.updateworkspaceunits',
							'onshape.model.lifecycle.createelement',
							'onshape.model.lifecycle.deleteelement',
							'onshape.document.lifecycle.statechange',
							'onshape.document.lifecycle.shared',
							'onshape.model.lifecycle.changed.externalreferences',
							'onshape.model.lifecycle.changed.namedviews',
							'onshape.document.lifecycle.created',
							'onshape.revision.created',
							'onshape.comment.create',
							'onshape.comment.update',
							'onshape.comment.delete',
							'onshape.document.lifecycle.import',
							'onshape.document.lifecycle.export',
							'onshape.document.lifecycle.copy',
							'onshape.document.lifecycle.exporttocloud',
							'onshape.document.lifecycle.madepublic',
							'onshape.document.lifecycle.madeprivate',
							'onshape.workflow.transition',
							'onshape.plm.job.created',
							'onshape.plm.settings.changed',
							'onshape.user.lifecycle.addcompanyuser',
							'onshape.user.lifecycle.removecompanyuser',
							'onshape.team.addmember',
							'onshape.team.removemember',
							'onshape.team.created',
							'onshape.team.deleted',
							'onshape.task.created',
							'onshape.task.updated',
							'onshape.task.deleted',
							'onshape.task.transition',
							'onshape.company.permission.grant',
							'onshape.company.ssopolicy.update',
							'onshape.user.password.reset',
							'onshape.company.2fapolicy.update',
							'onshape.app.authorized',
						]),
					)
					.min(1)
					.optional()
					.describe('List of events for which webhook callback is invoked.'),
				isTransient: z
					.boolean()
					.describe(
						'false keeps the webhook. Otherwise Onshape removes it after a while without use.',
					)
					.optional(),
				name: z.string().optional().describe('Webhook name.'),
				options: z
					.strictObject({ collapseEvents: z.boolean().optional() })
					.optional(),
				scope: z
					.enum(['USER'])
					.optional()
					.describe(
						'USER subscribes the authenticated user to assigned comment threads and direct mentions across accessible documents. Only comment create, update, and delete events are supported. Omit to retain document, company, or application scoping.',
					),
				url: wholeUrl.describe('Where Onshape sends the events.').optional(),
				userId: onshapeId
					.describe('With scope USER: the user of this connection.')
					.optional(),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			)
			.optional(),
	})
	.transform((v) => ({ ...v, body: { ...v.body, id: v.webhookid } }));
const webhookSubscriptionsPingInput = z.strictObject({ webhookid: segment });
const webhookSubscriptionsDeleteInput = z.strictObject({ webhookid: segment });
const elementsCopyFromDocumentInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	body: z.strictObject({
		anchorElementId: onshapeId
			.describe('Put the copy after this tab. Otherwise it goes to the end.')
			.optional(),
		documentIdSource: onshapeId,
		elementIdSource: onshapeId,
		isGroupAnchor: z.boolean().optional(),
		workspaceIdSource: onshapeId,
	}),
});
const assembliesInsertInstanceFromDocumentInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		configuration: z
			.string()
			.optional()
			.describe(
				'The configuration, as elements.encodeConfiguration returns it.',
			),
		documentId: onshapeId.describe(
			"ID of the document that contains the element to insert. Required. If this differs from the assembly's document, `versionId` is also required.",
		),
		elementId: onshapeId
			.optional()
			.describe(
				'ID of the Part Studio or assembly to insert from. Required unless inserting by revision: `partNumber` and `revision` are set, `isWholePartStudio` is `false`, and `featureId` is blank.',
			),
		featureId: z.string().min(1).describe('For a sketch.').optional(),
		includePartTypes: z
			.array(
				z.enum([
					'PARTS',
					'SKETCHES',
					'SURFACES',
					'FLATTENED_PARTS',
					'COMPOSITE_PARTS',
					'PART_STUDIOS',
					'WIRES',
					'PARAMETRIC_PART_STUDIOS',
					'UNKNOWN',
				]),
			)
			.optional()
			.describe(
				'Types of bodies to include when `isWholePartStudio` is `true`. Defaults to `PARTS`. Ignored otherwise.',
			),
		isAssembly: z
			.boolean()
			.optional()
			.describe('Set to `true` to insert an assembly.'),
		isFixed: z
			.boolean()
			.optional()
			.describe('Whether the inserted instance is fixed in place.'),
		isHidden: z
			.boolean()
			.optional()
			.describe('Whether the inserted instance is hidden.'),
		isSuppressed: z
			.boolean()
			.optional()
			.describe('Whether the inserted instance is suppressed.'),
		isWholePartStudio: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to insert a whole Part Studio. Ignored if `isAssembly` is `true`.',
			),
		microversionId: onshapeId
			.optional()
			.describe(
				'ID of the document microversion in which to look up `partId` or `featureId`. Not allowed when inserting from another document.',
			),
		partId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'ID of the part to insert. Used when `isAssembly` and `isWholePartStudio` are `false`.',
			),
		partNumber: z
			.string()
			.optional()
			.describe(
				'Part number of a released item to insert. Must be specified together with `revision`.',
			),
		revision: z
			.string()
			.optional()
			.describe(
				'Revision of a released item to insert. Must be specified together with `partNumber`. When set, the element, version, configuration, and part are taken from the matching revision. Ignored if `isWholePartStudio` is `true` or `featureId` is set.',
			),
		versionId: onshapeId
			.optional()
			.describe(
				'ID of the version to insert from. Required when inserting from another document. If omitted, the instance references the current workspace.',
			),
	}),
});
const assembliesInsertInstancesFromDocumentInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		transformGroups: z
			.array(
				z.strictObject({
					instances: z
						.array(
							z.strictObject({
								configuration: z
									.string()
									.optional()
									.describe(
										'The configuration, as elements.encodeConfiguration returns it.',
									),
								documentId: identifier.describe(
									"ID of the document that contains the element to insert. Required. If this differs from the assembly's document, `versionId` is also required.",
								),
								elementId: identifier
									.optional()
									.describe(
										'ID of the Part Studio or assembly to insert from. Required unless inserting by revision: `partNumber` and `revision` are set, `isWholePartStudio` is `false`, and `featureId` is blank.',
									),
								featureId: identifier
									.optional()
									.describe(
										'ID of a Part Studio feature to insert. Used only when `isAssembly` and `isWholePartStudio` are `false` and `partId` is blank. Currently only sketch features are supported.',
									),
								includePartTypes: z
									.array(
										z.enum([
											'PARTS',
											'SKETCHES',
											'SURFACES',
											'FLATTENED_PARTS',
											'COMPOSITE_PARTS',
											'PART_STUDIOS',
											'WIRES',
											'PARAMETRIC_PART_STUDIOS',
											'UNKNOWN',
										]),
									)
									.optional()
									.describe(
										'Types of bodies to include when `isWholePartStudio` is `true`. Defaults to `PARTS`. Ignored otherwise.',
									),
								isAssembly: z
									.boolean()
									.optional()
									.describe('Set to `true` to insert an assembly.'),
								isFixed: z
									.boolean()
									.optional()
									.describe('Whether the inserted instance is fixed in place.'),
								isHidden: z
									.boolean()
									.optional()
									.describe('Whether the inserted instance is hidden.'),
								isSuppressed: z
									.boolean()
									.optional()
									.describe('Whether the inserted instance is suppressed.'),
								isWholePartStudio: z
									.boolean()
									.optional()
									.describe(
										'Set to `true` to insert a whole Part Studio. Ignored if `isAssembly` is `true`.',
									),
								microversionId: identifier
									.optional()
									.describe(
										'ID of the document microversion in which to look up `partId` or `featureId`. Not allowed when inserting from another document.',
									),
								partId: identifier
									.optional()
									.describe(
										'ID of the part to insert. Used when `isAssembly` and `isWholePartStudio` are `false`.',
									),
								partNumber: z
									.string()
									.optional()
									.describe(
										'Part number of a released item to insert. Must be specified together with `revision`.',
									),
								revision: z
									.string()
									.optional()
									.describe(
										'Revision of a released item to insert. Must be specified together with `partNumber`. When set, the element, version, configuration, and part are taken from the matching revision. Ignored if `isWholePartStudio` is `true` or `featureId` is set.',
									),
								versionId: identifier
									.optional()
									.describe(
										'ID of the version to insert from. Required when inserting from another document. If omitted, the instance references the current workspace.',
									),
							}),
						)
						.optional()
						.describe(
							"Instances to insert and position with this group's transform.",
						),
					transform: z
						.array(z.number())
						.optional()
						.describe(
							'Transform matrix as 9, 12, or 16 values in row-major order: a 3x3 rotation matrix, a 3x4 matrix (rotation followed by a translation column), or a 4x4 matrix. Translations are in meters. The transform must be rigid.',
						),
				}),
			)
			.describe(
				'Groups of instances to insert, each with the transform to apply to its instances. Must not be empty.',
			),
	}),
});
const drawingsCreateFromDocumentInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	body: z.strictObject({
		border: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to include a border in the drawing. The default is false.',
			),
		computeIntersection: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to compute and display virtual edges (curves drawn where parts intersect). Leave as `false` to improve performance. The default is false.',
			),
		decimalSeparator: z
			.string()
			.optional()
			.describe('`PERIOD` | `COMMA`. The default is PERIOD.'),
		displayStateId: identifier
			.optional()
			.describe("Apply this display state's properties to the drawing."),
		documentMicroversionId: identifier
			.optional()
			.describe(
				'Create a drawing of a part or assembly from this microversion.',
			),
		drawingName: z.string().min(1).describe('Provide a name for the drawing.'),
		elementConfiguration: z
			.string()
			.optional()
			.describe(
				'Apply this configuration from the source element to the drawing.',
			),
		elementId: identifier
			.optional()
			.describe('The id of the element in which to perform the operation.'),
		elementMicroversionId: identifier
			.optional()
			.describe(
				'The id of the element microversion in which to perform the operation.',
			),
		explosionId: identifier
			.optional()
			.describe('Apply this exploded view to the drawing.'),
		externalDocumentId: identifier
			.optional()
			.describe('Create a drawing of an element from this external document.'),
		externalDocumentVersionId: identifier
			.optional()
			.describe(
				'Create a drawing of an element from this external document version.',
			),
		hiddenLines: z.enum(['drafting', 'excluded', 'marked']).optional(),
		includeSurfaces: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to include surfaces in the drawing. The default is false.',
			),
		includeWires: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to include wires in the drawing. The default is false.',
			),
		isFlattenedPart: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` if creating a drawing from a flattened part. The default is false.',
			),
		isSketchOnly: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` if creating a drawing of a sketch. The default is false.',
			),
		isSurface: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` if creating a drawing from a surface. The default is false.',
			),
		language: z
			.string()
			.optional()
			.describe(
				'Set the language for the drawing. Accepts any ISO 639-1 standard language code. The default is en-us.',
			),
		location: z
			.strictObject({
				elementId: identifier
					.optional()
					.describe(
						'The id of an element which provides context for the position value specified.',
					),
				position: z
					.number()
					.int()
					.optional()
					.describe(
						'An indicator for the relative placement of the new element. If elementId is specified, a negative number indicates insertion prior to the element and a non-negative number indicates insertion following the element.',
					),
			})
			.optional()
			.describe('The location at which the new element should be inserted.'),
		modelType: z
			.string()
			.optional()
			.describe(
				'The type of model to include in the drawing: `partstudio` | `assembly`',
			),
		namedPositionId: identifier
			.optional()
			.describe('Apply this named view to the drawing.'),
		numberHorizontalZones: z
			.number()
			.int()
			.optional()
			.describe(
				"The number of horizontal zones to include in the drawing's graphics area. The default is 0.",
			),
		numberVerticalZones: z
			.number()
			.int()
			.optional()
			.describe(
				"The number of vertical zones to include in the drawing's graphics area. The default is 0.",
			),
		partId: identifier.optional().describe('Include this part in the drawing.'),
		partNumber: z
			.string()
			.optional()
			.describe('Include this part in the drawing.'),
		partQuery: z
			.string()
			.optional()
			.describe('Include all parts found by the query in the drawing.'),
		projection: z
			.string()
			.optional()
			.describe('Apply this projection to the drawing.'),
		pureSketch: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` if creating the drawing of an empty sketch. The default is false.',
			),
		qualityOption: z
			.string()
			.optional()
			.describe(
				'`BEST_PERFORMANCE` | `BEST_QUALITY` | `BALANCED` | `ADAPTIVE`',
			),
		referenceType: z
			.number()
			.int()
			.optional()
			.describe(
				'Specify the type of element to create the drawing from. `0: UNKNOWN` | `1: PARTSTUDIO` | `2: ASSEMBLY` | `3: PART` | `4: FLATTENED_PART` | `5: COMPOSITE_PART` | `6: MESH_PART` | `7: SURFACE` | `8: SKETCH` | `9: CURVE`',
			),
		referenceTypeEnum: z
			.enum([
				'UNKNOWN',
				'PARTSTUDIO',
				'ASSEMBLY',
				'PART',
				'FLATTENED_PART',
				'COMPOSITE_PART',
				'MESH_PART',
				'SURFACE',
				'SKETCH',
				'CURVE',
				'BILLOFMATERIALS',
			])
			.optional(),
		revision: z
			.string()
			.optional()
			.describe('Create the drawing from this specific revision.'),
		showCutGeomOnly: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to show only cut geometry in the drawing. The default is false.',
			),
		showMbdAnnotations: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to include MBD data in the drawing. The default is false.',
			),
		simplificationOption: z
			.string()
			.optional()
			.describe(
				'`NONE` | `ABSOLUTE` | `RATIO_TO_MODEL` | `RATIO_TO_BODY` | `AUTOMATIC`',
			),
		simplificationThreshold: z
			.number()
			.optional()
			.describe('`NONE` | `UNKNOWN` | `SMOOTH` | `DRAFTING`'),
		size: z.string().optional().describe('Provide a size for the drawing.'),
		sketchIds: z
			.array(z.string())
			.optional()
			.describe('Include these sketches in the drawing.'),
		standard: z
			.string()
			.optional()
			.describe('Provide the Standard to use in the drawing.'),
		startZones: z
			.string()
			.optional()
			.describe('The zone in which to start the drawing.'),
		templateArgs: z
			.array(z.string())
			.optional()
			.describe(
				'Provide any additional arguments for the template being used for this drawing.',
			),
		templateDocumentId: identifier
			.optional()
			.describe('Apply the template from this document to the drawing.'),
		templateElementId: identifier
			.optional()
			.describe('Apply the template from this element to the drawing.'),
		templateName: z
			.string()
			.optional()
			.describe('Apply this template to the drawing.'),
		templateVersionId: identifier
			.optional()
			.describe('Apply the template from this version to the drawing.'),
		templateWorkspaceId: identifier
			.optional()
			.describe('Apply the template from this workspace to the drawing.'),
		titleblock: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to include a title block in the drawing. The default is false.',
			),
		units: z
			.string()
			.optional()
			.describe(
				'Units for the element: `METER` | `CENTIMETER` | `MILLIMETER` | `INCH` | `FOOT` | `YARD`',
			),
		views: z
			.string()
			.min(1)
			.describe('How many views to start with, such as four or zero.')
			.optional(),
		workspaceId: identifier
			.optional()
			.describe('Create a drawing of a part or assembly from this workspace.'),
	}),
});
const elementsUpdateReferencesToDocumentInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		editDescription: z
			.string()
			.min(1)
			.describe('Shows in the history.')
			.optional(),
		referenceUpdates: z
			.array(
				z.strictObject({
					fromReference: z
						.strictObject({
							documentId: onshapeId.optional(),
							versionId: onshapeId.optional(),
							workspaceId: onshapeId.optional(),
							elementId: onshapeId.optional(),
							elementType: z.string().min(1).optional(),
							partId: z.string().min(1).optional(),
							partNumber: z.string().min(1).optional(),
							revision: z.string().min(1).optional(),
							apiConfiguration: z.string().min(1).optional(),
						})
						.refine(
							(v) => Object.values(v).some((x) => x !== undefined),
							'Name the document, the tab or the part',
						),
					toReference: z
						.strictObject({
							documentId: onshapeId.optional(),
							versionId: onshapeId.optional(),
							workspaceId: onshapeId.optional(),
							elementId: onshapeId.optional(),
							elementType: z.string().min(1).optional(),
							partId: z.string().min(1).optional(),
							partNumber: z.string().min(1).optional(),
							revision: z.string().min(1).optional(),
							apiConfiguration: z.string().min(1).optional(),
						})
						.refine(
							(v) => Object.values(v).some((x) => x !== undefined),
							'Name the document, the tab or the part',
						),
					idsToUpdate: z
						.array(z.string().min(1))
						.optional()
						.describe('Only these instances.'),
					ignoreChildren: z.boolean().optional(),
				}),
			)
			.min(1)
			.max(100),
	}),
});
const partStudiosAddFeatureFromDocumentInput = z.strictObject({
	did: onshapeId,
	wid: onshapeId,
	eid: onshapeId,
	body: z.strictObject({
		feature: feature,
		rejectMicroversionSkew: z
			.boolean()
			.describe(
				'true refuses the change when the tab has changed since sourceMicroversion.',
			)
			.optional(),
		serializationVersion: z
			.string()
			.min(1)
			.describe('As the reply you read names it.')
			.optional(),
		sourceMicroversion: z
			.string()
			.min(1)
			.describe('The microversion you read, as the reply names it.')
			.optional(),
	}),
});
const partStudiosUpdateFeatureFromDocumentInput = z
	.strictObject({
		did: onshapeId,
		wid: onshapeId,
		eid: onshapeId,
		fid: modelId.describe('The featureId, the same as in the feature itself.'),
		body: z.strictObject({
			feature: wholeFeature,
			rejectMicroversionSkew: z
				.boolean()
				.describe(
					'true refuses the change when the tab has changed since sourceMicroversion.',
				)
				.optional(),
			serializationVersion: z
				.string()
				.min(1)
				.describe('As the reply you read names it.')
				.optional(),
			sourceMicroversion: z
				.string()
				.min(1)
				.describe('The microversion you read, as the reply names it.')
				.optional(),
		}),
	})
	.refine((v) => v.body.feature.featureId === v.fid, {
		path: ['body', 'feature', 'featureId'],
		message: 'Give the same featureId as in fid',
	});
export const onshapeEndpointInputSchemas: {
	'account.get': typeof accountGetInput;
	'account.getSettings': typeof accountGetSettingsInput;
	'companies.list': typeof companiesListInput;
	'companies.get': typeof companiesGetInput;
	'companies.listUsers': typeof companiesListUsersInput;
	'companies.findDocuments': typeof companiesFindDocumentsInput;
	'teams.list': typeof teamsListInput;
	'teams.get': typeof teamsGetInput;
	'teams.listMembers': typeof teamsListMembersInput;
	'aliases.list': typeof aliasesListInput;
	'aliases.get': typeof aliasesGetInput;
	'aliases.listMembers': typeof aliasesListMembersInput;
	'documents.list': typeof documentsListInput;
	'documents.search': typeof documentsSearchInput;
	'documents.get': typeof documentsGetInput;
	'documents.getAccess': typeof documentsGetAccessInput;
	'documents.getPermissions': typeof documentsGetPermissionsInput;
	'documents.create': typeof documentsCreateInput;
	'documents.createInFolder': typeof documentsCreateInFolderInput;
	'documents.createPublic': typeof documentsCreatePublicInput;
	'documents.update': typeof documentsUpdateInput;
	'documents.updateNotes': typeof documentsUpdateNotesInput;
	'documents.delete': typeof documentsDeleteInput;
	'documents.deleteForever': typeof documentsDeleteForeverInput;
	'documents.share': typeof documentsShareInput;
	'documents.unshare': typeof documentsUnshareInput;
	'documents.setPublic': typeof documentsSetPublicInput;
	'documents.setLinkAccess': typeof documentsSetLinkAccessInput;
	'documents.copy': typeof documentsCopyInput;
	'documents.copyToFolder': typeof documentsCopyToFolderInput;
	'documents.copyPublic': typeof documentsCopyPublicInput;
	'versions.list': typeof versionsListInput;
	'versions.get': typeof versionsGetInput;
	'versions.create': typeof versionsCreateInput;
	'workspaces.list': typeof workspacesListInput;
	'workspaces.create': typeof workspacesCreateInput;
	'workspaces.delete': typeof workspacesDeleteInput;
	'workspaces.getHistory': typeof workspacesGetHistoryInput;
	'workspaces.getMicroversion': typeof workspacesGetMicroversionInput;
	'workspaces.previewMerge': typeof workspacesPreviewMergeInput;
	'workspaces.merge': typeof workspacesMergeInput;
	'workspaces.restore': typeof workspacesRestoreInput;
	'elements.list': typeof elementsListInput;
	'elements.getContents': typeof elementsGetContentsInput;
	'elements.getUnits': typeof elementsGetUnitsInput;
	'elements.listInsertables': typeof elementsListInsertablesInput;
	'elements.listLatestInsertables': typeof elementsListLatestInsertablesInput;
	'elements.copy': typeof elementsCopyInput;
	'elements.move': typeof elementsMoveInput;
	'elements.delete': typeof elementsDeleteInput;
	'elements.updateReferences': typeof elementsUpdateReferencesInput;
	'elements.updateToLatest': typeof elementsUpdateToLatestInput;
	'elements.getConfiguration': typeof elementsGetConfigurationInput;
	'elements.replaceConfiguration': typeof elementsReplaceConfigurationInput;
	'elements.encodeConfiguration': typeof elementsEncodeConfigurationInput;
	'elements.decodeConfiguration': typeof elementsDecodeConfigurationInput;
	'elements.listFormats': typeof elementsListFormatsInput;
	'folders.getAccess': typeof foldersGetAccessInput;
	'folders.share': typeof foldersShareInput;
	'folders.unshare': typeof foldersUnshareInput;
	'assemblies.create': typeof assembliesCreateInput;
	'assemblies.get': typeof assembliesGetInput;
	'assemblies.getBom': typeof assembliesGetBomInput;
	'assemblies.createBomTab': typeof assembliesCreateBomTabInput;
	'assemblies.getBoundingBoxes': typeof assembliesGetBoundingBoxesInput;
	'assemblies.listDisplayStates': typeof assembliesListDisplayStatesInput;
	'assemblies.listExplodedViews': typeof assembliesListExplodedViewsInput;
	'assemblies.listNamedPositions': typeof assembliesListNamedPositionsInput;
	'assemblies.getMassProperties': typeof assembliesGetMassPropertiesInput;
	'assemblies.listFeatures': typeof assembliesListFeaturesInput;
	'assemblies.listFeatureSpecs': typeof assembliesListFeatureSpecsInput;
	'assemblies.getShadedViews': typeof assembliesGetShadedViewsInput;
	'assemblies.listNamedViews': typeof assembliesListNamedViewsInput;
	'assemblies.addFeature': typeof assembliesAddFeatureInput;
	'assemblies.updateFeature': typeof assembliesUpdateFeatureInput;
	'assemblies.deleteFeature': typeof assembliesDeleteFeatureInput;
	'assemblies.insertInstance': typeof assembliesInsertInstanceInput;
	'assemblies.insertInstances': typeof assembliesInsertInstancesInput;
	'assemblies.deleteInstance': typeof assembliesDeleteInstanceInput;
	'assemblies.moveInstances': typeof assembliesMoveInstancesInput;
	'assemblies.modify': typeof assembliesModifyInput;
	'assemblies.setDesignators': typeof assembliesSetDesignatorsInput;
	'assemblies.getMateValues': typeof assembliesGetMateValuesInput;
	'assemblies.setMateValues': typeof assembliesSetMateValuesInput;
	'assemblies.exportGltf': typeof assembliesExportGltfInput;
	'assemblies.exportObj': typeof assembliesExportObjInput;
	'assemblies.exportStep': typeof assembliesExportStepInput;
	'assemblies.export': typeof assembliesExportInput;
	'partStudios.create': typeof partStudiosCreateInput;
	'partStudios.listFeatures': typeof partStudiosListFeaturesInput;
	'partStudios.listFeatureSpecs': typeof partStudiosListFeatureSpecsInput;
	'partStudios.addFeature': typeof partStudiosAddFeatureInput;
	'partStudios.updateFeature': typeof partStudiosUpdateFeatureInput;
	'partStudios.updateFeatures': typeof partStudiosUpdateFeaturesInput;
	'partStudios.deleteFeature': typeof partStudiosDeleteFeatureInput;
	'partStudios.setRollback': typeof partStudiosSetRollbackInput;
	'partStudios.evaluateFeatureScript': typeof partStudiosEvaluateFeatureScriptInput;
	'partStudios.getFeatureScript': typeof partStudiosGetFeatureScriptInput;
	'partStudios.getTable': typeof partStudiosGetTableInput;
	'partStudios.compare': typeof partStudiosCompareInput;
	'partStudios.translateIds': typeof partStudiosTranslateIdsInput;
	'partStudios.getBodyDetails': typeof partStudiosGetBodyDetailsInput;
	'partStudios.getBoundingBoxes': typeof partStudiosGetBoundingBoxesInput;
	'partStudios.getMassProperties': typeof partStudiosGetMassPropertiesInput;
	'partStudios.listTessellatedEdges': typeof partStudiosListTessellatedEdgesInput;
	'partStudios.listTessellatedFaces': typeof partStudiosListTessellatedFacesInput;
	'partStudios.getShadedViews': typeof partStudiosGetShadedViewsInput;
	'parts.getBodyDetails': typeof partsGetBodyDetailsInput;
	'parts.getBoundingBoxes': typeof partsGetBoundingBoxesInput;
	'parts.getMassProperties': typeof partsGetMassPropertiesInput;
	'parts.listTessellatedEdges': typeof partsListTessellatedEdgesInput;
	'parts.listTessellatedFaces': typeof partsListTessellatedFacesInput;
	'parts.getShadedViews': typeof partsGetShadedViewsInput;
	'partStudios.listNamedViews': typeof partStudiosListNamedViewsInput;
	'partStudios.exportGltf': typeof partStudiosExportGltfInput;
	'partStudios.exportObj': typeof partStudiosExportObjInput;
	'partStudios.exportStep': typeof partStudiosExportStepInput;
	'partStudios.export': typeof partStudiosExportInput;
	'parts.list': typeof partsListInput;
	'parts.listInElement': typeof partsListInElementInput;
	'parts.getBendTable': typeof partsGetBendTableInput;
	'sketches.list': typeof sketchesListInput;
	'sketches.getBoundingBoxes': typeof sketchesGetBoundingBoxesInput;
	'sketches.listTessellatedEntities': typeof sketchesListTessellatedEntitiesInput;
	'drawings.create': typeof drawingsCreateInput;
	'drawings.modify': typeof drawingsModifyInput;
	'drawings.getModification': typeof drawingsGetModificationInput;
	'drawings.listViews': typeof drawingsListViewsInput;
	'drawings.getViewGeometry': typeof drawingsGetViewGeometryInput;
	'drawings.listFormats': typeof drawingsListFormatsInput;
	'drawings.export': typeof drawingsExportInput;
	'featureStudios.create': typeof featureStudiosCreateInput;
	'featureStudios.get': typeof featureStudiosGetInput;
	'featureStudios.listFeatureSpecs': typeof featureStudiosListFeatureSpecsInput;
	'featureStudios.replace': typeof featureStudiosReplaceInput;
	'files.setUnits': typeof filesSetUnitsInput;
	'files.export': typeof filesExportInput;
	'translations.list': typeof translationsListInput;
	'translations.get': typeof translationsGetInput;
	'translations.listFormats': typeof translationsListFormatsInput;
	'translations.delete': typeof translationsDeleteInput;
	'exportRules.getOptions': typeof exportRulesGetOptionsInput;
	'variables.createStudio': typeof variablesCreateStudioInput;
	'variables.list': typeof variablesListInput;
	'variables.replaceAll': typeof variablesReplaceAllInput;
	'variables.listReferences': typeof variablesListReferencesInput;
	'variables.replaceReferences': typeof variablesReplaceReferencesInput;
	'variables.getScope': typeof variablesGetScopeInput;
	'variables.setScope': typeof variablesSetScopeInput;
	'materials.list': typeof materialsListInput;
	'metadata.getDocument': typeof metadataGetDocumentInput;
	'metadata.listElements': typeof metadataListElementsInput;
	'metadata.getElement': typeof metadataGetElementInput;
	'metadata.listParts': typeof metadataListPartsInput;
	'metadata.getPart': typeof metadataGetPartInput;
	'metadata.updateDocument': typeof metadataUpdateDocumentInput;
	'metadata.updateElement': typeof metadataUpdateElementInput;
	'metadata.updatePart': typeof metadataUpdatePartInput;
	'metadata.listProperties': typeof metadataListPropertiesInput;
	'standardContent.list': typeof standardContentListInput;
	'standardContent.listParameters': typeof standardContentListParametersInput;
	'standardContent.getMetadata': typeof standardContentGetMetadataInput;
	'standardContent.updateMetadata': typeof standardContentUpdateMetadataInput;
	'standardContent.setPartNumbers': typeof standardContentSetPartNumbersInput;
	'partNumbers.next': typeof partNumbersNextInput;
	'parts.whereUsed': typeof partsWhereUsedInput;
	'tableTemplates.listForCompany': typeof tableTemplatesListForCompanyInput;
	'tableTemplates.listForDocument': typeof tableTemplatesListForDocumentInput;
	'tableTemplates.get': typeof tableTemplatesGetInput;
	'tableTemplates.create': typeof tableTemplatesCreateInput;
	'tableTemplates.delete': typeof tableTemplatesDeleteInput;
	'thumbnails.getForDocument': typeof thumbnailsGetForDocumentInput;
	'thumbnails.getForVersion': typeof thumbnailsGetForVersionInput;
	'thumbnails.getForWorkspace': typeof thumbnailsGetForWorkspaceInput;
	'thumbnails.getForElement': typeof thumbnailsGetForElementInput;
	'comments.list': typeof commentsListInput;
	'comments.get': typeof commentsGetInput;
	'comments.create': typeof commentsCreateInput;
	'comments.update': typeof commentsUpdateInput;
	'comments.resolve': typeof commentsResolveInput;
	'comments.reopen': typeof commentsReopenInput;
	'comments.delete': typeof commentsDeleteInput;
	'comments.deleteAttachments': typeof commentsDeleteAttachmentsInput;
	'releases.get': typeof releasesGetInput;
	'releases.create': typeof releasesCreateInput;
	'releases.createObsoletion': typeof releasesCreateObsoletionInput;
	'releases.update': typeof releasesUpdateInput;
	'releases.addItems': typeof releasesAddItemsInput;
	'releases.removeItems': typeof releasesRemoveItemsInput;
	'releases.transition': typeof releasesTransitionInput;
	'revisions.list': typeof revisionsListInput;
	'revisions.getByPartNumber': typeof revisionsGetByPartNumberInput;
	'revisions.getLatest': typeof revisionsGetLatestInput;
	'revisions.listForPartNumber': typeof revisionsListForPartNumberInput;
	'revisions.listForElement': typeof revisionsListForElementInput;
	'revisions.listForPart': typeof revisionsListForPartInput;
	'revisions.listForDocument': typeof revisionsListForDocumentInput;
	'revisions.listForVersion': typeof revisionsListForVersionInput;
	'items.list': typeof itemsListInput;
	'items.get': typeof itemsGetInput;
	'items.create': typeof itemsCreateInput;
	'items.update': typeof itemsUpdateInput;
	'items.setState': typeof itemsSetStateInput;
	'items.delete': typeof itemsDeleteInput;
	'publications.create': typeof publicationsCreateInput;
	'publications.update': typeof publicationsUpdateInput;
	'publications.listItems': typeof publicationsListItemsInput;
	'publications.addItems': typeof publicationsAddItemsInput;
	'publications.removeItem': typeof publicationsRemoveItemInput;
	'publications.delete': typeof publicationsDeleteInput;
	'tasks.list': typeof tasksListInput;
	'tasks.get': typeof tasksGetInput;
	'tasks.create': typeof tasksCreateInput;
	'tasks.update': typeof tasksUpdateInput;
	'tasks.transition': typeof tasksTransitionInput;
	'workflows.getActive': typeof workflowsGetActiveInput;
	'workflows.listApprovers': typeof workflowsListApproversInput;
	'workflows.listObjects': typeof workflowsListObjectsInput;
	'workflows.getObject': typeof workflowsGetObjectInput;
	'workflows.getAuditLog': typeof workflowsGetAuditLogInput;
	'webhookSubscriptions.list': typeof webhookSubscriptionsListInput;
	'webhookSubscriptions.get': typeof webhookSubscriptionsGetInput;
	'webhookSubscriptions.create': typeof webhookSubscriptionsCreateInput;
	'webhookSubscriptions.update': typeof webhookSubscriptionsUpdateInput;
	'webhookSubscriptions.ping': typeof webhookSubscriptionsPingInput;
	'webhookSubscriptions.delete': typeof webhookSubscriptionsDeleteInput;
	'elements.copyFromDocument': typeof elementsCopyFromDocumentInput;
	'assemblies.insertInstanceFromDocument': typeof assembliesInsertInstanceFromDocumentInput;
	'assemblies.insertInstancesFromDocument': typeof assembliesInsertInstancesFromDocumentInput;
	'drawings.createFromDocument': typeof drawingsCreateFromDocumentInput;
	'elements.updateReferencesToDocument': typeof elementsUpdateReferencesToDocumentInput;
	'partStudios.addFeatureFromDocument': typeof partStudiosAddFeatureFromDocumentInput;
	'partStudios.updateFeatureFromDocument': typeof partStudiosUpdateFeatureFromDocumentInput;
} = {
	'account.get': accountGetInput,
	'account.getSettings': accountGetSettingsInput,
	'companies.list': companiesListInput,
	'companies.get': companiesGetInput,
	'companies.listUsers': companiesListUsersInput,
	'companies.findDocuments': companiesFindDocumentsInput,
	'teams.list': teamsListInput,
	'teams.get': teamsGetInput,
	'teams.listMembers': teamsListMembersInput,
	'aliases.list': aliasesListInput,
	'aliases.get': aliasesGetInput,
	'aliases.listMembers': aliasesListMembersInput,
	'documents.list': documentsListInput,
	'documents.search': documentsSearchInput,
	'documents.get': documentsGetInput,
	'documents.getAccess': documentsGetAccessInput,
	'documents.getPermissions': documentsGetPermissionsInput,
	'documents.create': documentsCreateInput,
	'documents.createInFolder': documentsCreateInFolderInput,
	'documents.createPublic': documentsCreatePublicInput,
	'documents.update': documentsUpdateInput,
	'documents.updateNotes': documentsUpdateNotesInput,
	'documents.delete': documentsDeleteInput,
	'documents.deleteForever': documentsDeleteForeverInput,
	'documents.share': documentsShareInput,
	'documents.unshare': documentsUnshareInput,
	'documents.setPublic': documentsSetPublicInput,
	'documents.setLinkAccess': documentsSetLinkAccessInput,
	'documents.copy': documentsCopyInput,
	'documents.copyToFolder': documentsCopyToFolderInput,
	'documents.copyPublic': documentsCopyPublicInput,
	'versions.list': versionsListInput,
	'versions.get': versionsGetInput,
	'versions.create': versionsCreateInput,
	'workspaces.list': workspacesListInput,
	'workspaces.create': workspacesCreateInput,
	'workspaces.delete': workspacesDeleteInput,
	'workspaces.getHistory': workspacesGetHistoryInput,
	'workspaces.getMicroversion': workspacesGetMicroversionInput,
	'workspaces.previewMerge': workspacesPreviewMergeInput,
	'workspaces.merge': workspacesMergeInput,
	'workspaces.restore': workspacesRestoreInput,
	'elements.list': elementsListInput,
	'elements.getContents': elementsGetContentsInput,
	'elements.getUnits': elementsGetUnitsInput,
	'elements.listInsertables': elementsListInsertablesInput,
	'elements.listLatestInsertables': elementsListLatestInsertablesInput,
	'elements.copy': elementsCopyInput,
	'elements.move': elementsMoveInput,
	'elements.delete': elementsDeleteInput,
	'elements.updateReferences': elementsUpdateReferencesInput,
	'elements.updateToLatest': elementsUpdateToLatestInput,
	'elements.getConfiguration': elementsGetConfigurationInput,
	'elements.replaceConfiguration': elementsReplaceConfigurationInput,
	'elements.encodeConfiguration': elementsEncodeConfigurationInput,
	'elements.decodeConfiguration': elementsDecodeConfigurationInput,
	'elements.listFormats': elementsListFormatsInput,
	'folders.getAccess': foldersGetAccessInput,
	'folders.share': foldersShareInput,
	'folders.unshare': foldersUnshareInput,
	'assemblies.create': assembliesCreateInput,
	'assemblies.get': assembliesGetInput,
	'assemblies.getBom': assembliesGetBomInput,
	'assemblies.createBomTab': assembliesCreateBomTabInput,
	'assemblies.getBoundingBoxes': assembliesGetBoundingBoxesInput,
	'assemblies.listDisplayStates': assembliesListDisplayStatesInput,
	'assemblies.listExplodedViews': assembliesListExplodedViewsInput,
	'assemblies.listNamedPositions': assembliesListNamedPositionsInput,
	'assemblies.getMassProperties': assembliesGetMassPropertiesInput,
	'assemblies.listFeatures': assembliesListFeaturesInput,
	'assemblies.listFeatureSpecs': assembliesListFeatureSpecsInput,
	'assemblies.getShadedViews': assembliesGetShadedViewsInput,
	'assemblies.listNamedViews': assembliesListNamedViewsInput,
	'assemblies.addFeature': assembliesAddFeatureInput,
	'assemblies.updateFeature': assembliesUpdateFeatureInput,
	'assemblies.deleteFeature': assembliesDeleteFeatureInput,
	'assemblies.insertInstance': assembliesInsertInstanceInput,
	'assemblies.insertInstances': assembliesInsertInstancesInput,
	'assemblies.deleteInstance': assembliesDeleteInstanceInput,
	'assemblies.moveInstances': assembliesMoveInstancesInput,
	'assemblies.modify': assembliesModifyInput,
	'assemblies.setDesignators': assembliesSetDesignatorsInput,
	'assemblies.getMateValues': assembliesGetMateValuesInput,
	'assemblies.setMateValues': assembliesSetMateValuesInput,
	'assemblies.exportGltf': assembliesExportGltfInput,
	'assemblies.exportObj': assembliesExportObjInput,
	'assemblies.exportStep': assembliesExportStepInput,
	'assemblies.export': assembliesExportInput,
	'partStudios.create': partStudiosCreateInput,
	'partStudios.listFeatures': partStudiosListFeaturesInput,
	'partStudios.listFeatureSpecs': partStudiosListFeatureSpecsInput,
	'partStudios.addFeature': partStudiosAddFeatureInput,
	'partStudios.updateFeature': partStudiosUpdateFeatureInput,
	'partStudios.updateFeatures': partStudiosUpdateFeaturesInput,
	'partStudios.deleteFeature': partStudiosDeleteFeatureInput,
	'partStudios.setRollback': partStudiosSetRollbackInput,
	'partStudios.evaluateFeatureScript': partStudiosEvaluateFeatureScriptInput,
	'partStudios.getFeatureScript': partStudiosGetFeatureScriptInput,
	'partStudios.getTable': partStudiosGetTableInput,
	'partStudios.compare': partStudiosCompareInput,
	'partStudios.translateIds': partStudiosTranslateIdsInput,
	'partStudios.getBodyDetails': partStudiosGetBodyDetailsInput,
	'partStudios.getBoundingBoxes': partStudiosGetBoundingBoxesInput,
	'partStudios.getMassProperties': partStudiosGetMassPropertiesInput,
	'partStudios.listTessellatedEdges': partStudiosListTessellatedEdgesInput,
	'partStudios.listTessellatedFaces': partStudiosListTessellatedFacesInput,
	'partStudios.getShadedViews': partStudiosGetShadedViewsInput,
	'parts.getBodyDetails': partsGetBodyDetailsInput,
	'parts.getBoundingBoxes': partsGetBoundingBoxesInput,
	'parts.getMassProperties': partsGetMassPropertiesInput,
	'parts.listTessellatedEdges': partsListTessellatedEdgesInput,
	'parts.listTessellatedFaces': partsListTessellatedFacesInput,
	'parts.getShadedViews': partsGetShadedViewsInput,
	'partStudios.listNamedViews': partStudiosListNamedViewsInput,
	'partStudios.exportGltf': partStudiosExportGltfInput,
	'partStudios.exportObj': partStudiosExportObjInput,
	'partStudios.exportStep': partStudiosExportStepInput,
	'partStudios.export': partStudiosExportInput,
	'parts.list': partsListInput,
	'parts.listInElement': partsListInElementInput,
	'parts.getBendTable': partsGetBendTableInput,
	'sketches.list': sketchesListInput,
	'sketches.getBoundingBoxes': sketchesGetBoundingBoxesInput,
	'sketches.listTessellatedEntities': sketchesListTessellatedEntitiesInput,
	'drawings.create': drawingsCreateInput,
	'drawings.modify': drawingsModifyInput,
	'drawings.getModification': drawingsGetModificationInput,
	'drawings.listViews': drawingsListViewsInput,
	'drawings.getViewGeometry': drawingsGetViewGeometryInput,
	'drawings.listFormats': drawingsListFormatsInput,
	'drawings.export': drawingsExportInput,
	'featureStudios.create': featureStudiosCreateInput,
	'featureStudios.get': featureStudiosGetInput,
	'featureStudios.listFeatureSpecs': featureStudiosListFeatureSpecsInput,
	'featureStudios.replace': featureStudiosReplaceInput,
	'files.setUnits': filesSetUnitsInput,
	'files.export': filesExportInput,
	'translations.list': translationsListInput,
	'translations.get': translationsGetInput,
	'translations.listFormats': translationsListFormatsInput,
	'translations.delete': translationsDeleteInput,
	'exportRules.getOptions': exportRulesGetOptionsInput,
	'variables.createStudio': variablesCreateStudioInput,
	'variables.list': variablesListInput,
	'variables.replaceAll': variablesReplaceAllInput,
	'variables.listReferences': variablesListReferencesInput,
	'variables.replaceReferences': variablesReplaceReferencesInput,
	'variables.getScope': variablesGetScopeInput,
	'variables.setScope': variablesSetScopeInput,
	'materials.list': materialsListInput,
	'metadata.getDocument': metadataGetDocumentInput,
	'metadata.listElements': metadataListElementsInput,
	'metadata.getElement': metadataGetElementInput,
	'metadata.listParts': metadataListPartsInput,
	'metadata.getPart': metadataGetPartInput,
	'metadata.updateDocument': metadataUpdateDocumentInput,
	'metadata.updateElement': metadataUpdateElementInput,
	'metadata.updatePart': metadataUpdatePartInput,
	'metadata.listProperties': metadataListPropertiesInput,
	'standardContent.list': standardContentListInput,
	'standardContent.listParameters': standardContentListParametersInput,
	'standardContent.getMetadata': standardContentGetMetadataInput,
	'standardContent.updateMetadata': standardContentUpdateMetadataInput,
	'standardContent.setPartNumbers': standardContentSetPartNumbersInput,
	'partNumbers.next': partNumbersNextInput,
	'parts.whereUsed': partsWhereUsedInput,
	'tableTemplates.listForCompany': tableTemplatesListForCompanyInput,
	'tableTemplates.listForDocument': tableTemplatesListForDocumentInput,
	'tableTemplates.get': tableTemplatesGetInput,
	'tableTemplates.create': tableTemplatesCreateInput,
	'tableTemplates.delete': tableTemplatesDeleteInput,
	'thumbnails.getForDocument': thumbnailsGetForDocumentInput,
	'thumbnails.getForVersion': thumbnailsGetForVersionInput,
	'thumbnails.getForWorkspace': thumbnailsGetForWorkspaceInput,
	'thumbnails.getForElement': thumbnailsGetForElementInput,
	'comments.list': commentsListInput,
	'comments.get': commentsGetInput,
	'comments.create': commentsCreateInput,
	'comments.update': commentsUpdateInput,
	'comments.resolve': commentsResolveInput,
	'comments.reopen': commentsReopenInput,
	'comments.delete': commentsDeleteInput,
	'comments.deleteAttachments': commentsDeleteAttachmentsInput,
	'releases.get': releasesGetInput,
	'releases.create': releasesCreateInput,
	'releases.createObsoletion': releasesCreateObsoletionInput,
	'releases.update': releasesUpdateInput,
	'releases.addItems': releasesAddItemsInput,
	'releases.removeItems': releasesRemoveItemsInput,
	'releases.transition': releasesTransitionInput,
	'revisions.list': revisionsListInput,
	'revisions.getByPartNumber': revisionsGetByPartNumberInput,
	'revisions.getLatest': revisionsGetLatestInput,
	'revisions.listForPartNumber': revisionsListForPartNumberInput,
	'revisions.listForElement': revisionsListForElementInput,
	'revisions.listForPart': revisionsListForPartInput,
	'revisions.listForDocument': revisionsListForDocumentInput,
	'revisions.listForVersion': revisionsListForVersionInput,
	'items.list': itemsListInput,
	'items.get': itemsGetInput,
	'items.create': itemsCreateInput,
	'items.update': itemsUpdateInput,
	'items.setState': itemsSetStateInput,
	'items.delete': itemsDeleteInput,
	'publications.create': publicationsCreateInput,
	'publications.update': publicationsUpdateInput,
	'publications.listItems': publicationsListItemsInput,
	'publications.addItems': publicationsAddItemsInput,
	'publications.removeItem': publicationsRemoveItemInput,
	'publications.delete': publicationsDeleteInput,
	'tasks.list': tasksListInput,
	'tasks.get': tasksGetInput,
	'tasks.create': tasksCreateInput,
	'tasks.update': tasksUpdateInput,
	'tasks.transition': tasksTransitionInput,
	'workflows.getActive': workflowsGetActiveInput,
	'workflows.listApprovers': workflowsListApproversInput,
	'workflows.listObjects': workflowsListObjectsInput,
	'workflows.getObject': workflowsGetObjectInput,
	'workflows.getAuditLog': workflowsGetAuditLogInput,
	'webhookSubscriptions.list': webhookSubscriptionsListInput,
	'webhookSubscriptions.get': webhookSubscriptionsGetInput,
	'webhookSubscriptions.create': webhookSubscriptionsCreateInput,
	'webhookSubscriptions.update': webhookSubscriptionsUpdateInput,
	'webhookSubscriptions.ping': webhookSubscriptionsPingInput,
	'webhookSubscriptions.delete': webhookSubscriptionsDeleteInput,
	'elements.copyFromDocument': elementsCopyFromDocumentInput,
	'assemblies.insertInstanceFromDocument':
		assembliesInsertInstanceFromDocumentInput,
	'assemblies.insertInstancesFromDocument':
		assembliesInsertInstancesFromDocumentInput,
	'drawings.createFromDocument': drawingsCreateFromDocumentInput,
	'elements.updateReferencesToDocument':
		elementsUpdateReferencesToDocumentInput,
	'partStudios.addFeatureFromDocument': partStudiosAddFeatureFromDocumentInput,
	'partStudios.updateFeatureFromDocument':
		partStudiosUpdateFeatureFromDocumentInput,
};
const accountGetOutput = z.looseObject({
	href: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	viewRef: z.string().nullish(),
	image: z.string().nullish(),
	isOnshapeSupport: z.boolean().nullish(),
	state: numeric.nullish(),
	jsonType: z.string().nullish(),
	documentationName: z.string().nullish(),
	email: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	canMakePersonalCopies: z.boolean().nullish(),
	company: z
		.looseObject({
			admin: z.boolean().nullish(),
			awsCmkKmsArn: z.string().nullish(),
			description: z.string().nullish(),
			domainPrefix: z.string().nullish(),
			enterpriseBaseUrl: z.string().nullish(),
			enterpriseSubtype: numeric.nullish(),
			href: z.string().nullish(),
			id: reference.nullish(),
			image: z.string().nullish(),
			name: z.string().nullish(),
			noPublicDocuments: z.boolean().nullish(),
			ownerId: reference.nullish(),
			secondaryDomainPrefixes: z.array(z.string()).nullish(),
			state: numeric.nullish(),
			type: numeric.nullish(),
			viewRef: z.string().nullish(),
		})
		.nullish(),
	companyUserState: numeric.nullish(),
	confirmationRequested: z.boolean().nullish(),
	documentationNameOverride: z.string().nullish(),
	globalPermissions: z
		.looseObject({
			accessReports: z.boolean().nullish(),
			adminEnterprise: z.boolean().nullish(),
			allowAccessToPublicLibraries: z.boolean().nullish(),
			allowAppStoreAccess: z.boolean().nullish(),
			allowManagingPublicLibraries: z.boolean().nullish(),
			allowPublicDocumentsAccess: z.boolean().nullish(),
			approveReleases: z.boolean().nullish(),
			branchLockPermissions: z.boolean().nullish(),
			createDocumentsInRoot: z.boolean().nullish(),
			createProject: z.boolean().nullish(),
			createReleases: z.boolean().nullish(),
			createTasks: z.boolean().nullish(),
			deletePermanently: z.boolean().nullish(),
			enableLabs: z.boolean().nullish(),
			exportFiles: z.boolean().nullish(),
			importFiles: z.boolean().nullish(),
			makePersonalCopies: z.boolean().nullish(),
			manageGuestUsers: z.boolean().nullish(),
			manageNonGeometricItems: z.boolean().nullish(),
			manageRbac: z.boolean().nullish(),
			manageStandardContentMetadata: z.boolean().nullish(),
			manageUsers: z.boolean().nullish(),
			manageWorkflows: z.boolean().nullish(),
			shareForAnonymousAccess: z.boolean().nullish(),
			transferDocumentsFromEnterprise: z.boolean().nullish(),
			useRevisionTools: z.boolean().nullish(),
		})
		.nullish(),
	invitationState: numeric.nullish(),
	isExternal: z.boolean().nullish(),
	isGuest: z.boolean().nullish(),
	isLight: z.boolean().nullish(),
	lastLoginTime: z.string().nullish(),
	personalMessageAllowed: z.boolean().nullish(),
	scheduledRemovalDate: z.string().nullish(),
	showOffBoardingNotification: z.boolean().nullish(),
	source: numeric.nullish(),
	clientId: reference.nullish(),
	companyPlan: z.boolean().nullish(),
	oauth2Scopes: numeric.nullish(),
	planGroup: z.string().nullish(),
	role: numeric.nullish(),
	roles: z.array(z.string()).nullish(),
});
const accountGetSettingsOutput = z.looseObject({
	axisRotationLock: z.boolean().nullish(),
	commonUnits: z
		.looseObject({
			quantityTypeToBaseUnits: z.record(z.string(), z.json()).nullish(),
			units: z.array(z.json()).nullish(),
		})
		.nullish(),
	contextPickingEnabled: z.boolean().nullish(),
	contextTranslucencySliderValue: numeric.nullish(),
	contextTranslucent: z.boolean().nullish(),
	customColors: z.array(z.string()).nullish(),
	defaultUnits: z
		.looseObject({
			nodeId: reference.nullish(),
			units: z.array(z.json()).nullish(),
		})
		.nullish(),
	displayAssemblyProperties: z.boolean().nullish(),
	displayPartListProperties: z.boolean().nullish(),
	drawingBackgroundId: reference.nullish(),
	enableLabs: z.boolean().nullish(),
	enabledLabsFeatures: z.array(numeric).nullish(),
	enforceApplicationAcl: z.boolean().nullish(),
	exportDrawingOptions: z.string().nullish(),
	exportSolidOptions: z.string().nullish(),
	graphicsRenderMode: z.string().nullish(),
	graphicsSmoothEdge: z.string().nullish(),
	highlightLaminarEdges: z.string().nullish(),
	id: reference.nullish(),
	importOptions: z.string().nullish(),
	isolateEnableSelectionDesire: z.boolean().nullish(),
	isolateOpacitySliderValue: numeric.nullish(),
	locale: z.string().nullish(),
	makeTransparentEnableSelectionDesire: z.boolean().nullish(),
	makeTransparentOpacitySliderValue: numeric.nullish(),
	materialLibrarySettings: z
		.looseObject({
			companyLibraries: z.array(z.json()).nullish(),
			libraries: z.array(z.json()).nullish(),
		})
		.nullish(),
	miniToolbarSettings: z.string().nullish(),
	mouseActions: z.string().nullish(),
	perspectiveModeOn: z.string().nullish(),
	previousSketchFont: z.string().nullish(),
	reverseScrollWheelZoomDirection: z.boolean().nullish(),
	selectItemViewStateInfos: z
		.array(
			z.looseObject({
				activeSelectorId: reference.nullish(),
				documentSelectors: z.array(z.json()).nullish(),
				purpose: z.string().nullish(),
				standardContentSource: numeric.nullish(),
			}),
		)
		.nullish(),
	sketchAutoNormalView: z.boolean().nullish(),
	sketchShowConstraints: z.boolean().nullish(),
	sketchShowErrors: z.boolean().nullish(),
	sketchShowExpressions: z.boolean().nullish(),
	startupPage: numeric.nullish(),
	substituteApprovers: z
		.array(
			z.looseObject({
				companyId: reference.nullish(),
				enabled: z.boolean().nullish(),
				identity: z.json().nullish(),
			}),
		)
		.nullish(),
	theme: numeric.nullish(),
	unitsDisplayPrecision: z.record(z.string(), numeric).nullish(),
	unitsMaximumDisplayPrecision: z
		.looseObject({
			unitsDisplayPrecision: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
	use24HourTime: z.boolean().nullish(),
	useDecimalComma: z.boolean().nullish(),
	usePenAsMouse: z.boolean().nullish(),
	viewManipulationMouseKeyMapping: z
		.looseObject({
			axisRotate3DMapping: z.array(z.json()).nullish(),
			pan2DMapping: z.array(z.json()).nullish(),
			pan3DMapping: z.array(z.json()).nullish(),
			rotate3DMapping: z.array(z.json()).nullish(),
			zoom2DMapping: z.array(z.json()).nullish(),
			zoom3DMapping: z.array(z.json()).nullish(),
		})
		.nullish(),
	viewMappingId: reference.nullish(),
});
const companiesListOutput = z.looseObject({
	href: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				address: z.json().nullish(),
				admin: z.boolean().nullish(),
				awsCmkKmsArn: z.string().nullish(),
				description: z.string().nullish(),
				domainPrefix: z.string().nullish(),
				enterpriseBaseUrl: z.string().nullish(),
				enterpriseSubtype: numeric.nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				image: z.string().nullish(),
				name: z.string().nullish(),
				noPublicDocuments: z.boolean().nullish(),
				ownerId: reference.nullish(),
				purchase: z.json().nullish(),
				secondaryDomainPrefixes: z.array(z.string()).nullish(),
				state: numeric.nullish(),
				type: numeric.nullish(),
				viewRef: z.string().nullish(),
			}),
		)
		.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const companiesGetOutput = z.looseObject({
	address: z
		.looseObject({
			address: z.string().nullish(),
			city: z.string().nullish(),
			country: z.string().nullish(),
			countryCode: z.string().nullish(),
			id: reference.nullish(),
			state: z.string().nullish(),
			stateCode: z.string().nullish(),
			zip: z.string().nullish(),
		})
		.nullish(),
	admin: z.boolean().nullish(),
	awsCmkKmsArn: z.string().nullish(),
	description: z.string().nullish(),
	domainPrefix: z.string().nullish(),
	enterpriseBaseUrl: z.string().nullish(),
	enterpriseSubtype: numeric.nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	image: z.string().nullish(),
	name: z.string().nullish(),
	noPublicDocuments: z.boolean().nullish(),
	ownerId: reference.nullish(),
	purchase: z
		.looseObject({
			accountId: reference.nullish(),
			actualAmountPaidCents: numeric.nullish(),
			amountCents: numeric.nullish(),
			apiAllocationByPlan: numeric.nullish(),
			apiAllocationEndDate: z.string().nullish(),
			apiAllocationOverride: numeric.nullish(),
			apiAllocationStartDate: z.string().nullish(),
			application: z.json().nullish(),
			canceledAt: z.string().nullish(),
			card: z.json().nullish(),
			clientId: reference.nullish(),
			couponAmountOff: numeric.nullish(),
			couponPercentOff: numeric.nullish(),
			createdBy: z.string().nullish(),
			currency: z.string().nullish(),
			duration: numeric.nullish(),
			durationMonths: numeric.nullish(),
			group: z.string().nullish(),
			href: z.string().nullish(),
			id: reference.nullish(),
			lastModified: z.string().nullish(),
			lastModifiedBy: z.string().nullish(),
			lightSeats: numeric.nullish(),
			name: z.string().nullish(),
			nextCharge: z.json().nullish(),
			overageEnabled: z.boolean().nullish(),
			paymentType: numeric.nullish(),
			pendingCancelation: z.boolean().nullish(),
			plan: z.json().nullish(),
			planId: reference.nullish(),
			planName: z.string().nullish(),
			planType: numeric.nullish(),
			preTrialPlanId: reference.nullish(),
			proratedCharges: z.array(z.json()).nullish(),
			proratedTotal: numeric.nullish(),
			purchaseDate: z.string().nullish(),
			resellerName: z.string().nullish(),
			seats: numeric.nullish(),
			state: numeric.nullish(),
			subscribers: z.array(z.json()).nullish(),
			subscriptionBeginAt: z.string().nullish(),
			subscriptionEndAt: z.string().nullish(),
			subscriptionId: reference.nullish(),
			subscriptionType: numeric.nullish(),
			taxAmountCents: numeric.nullish(),
			trialEnd: z.string().nullish(),
			trialInitiatedBy: z.string().nullish(),
			viewRef: z.string().nullish(),
		})
		.nullish(),
	secondaryDomainPrefixes: z.array(z.string()).nullish(),
	state: numeric.nullish(),
	type: numeric.nullish(),
	viewRef: z.string().nullish(),
});
const companiesListUsersOutput = z.looseObject({
	href: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				admin: z.boolean().nullish(),
				company: z.json().nullish(),
				dateAdded_: z.string().nullish(),
				documentationNameOverride: z.string().nullish(),
				guest: z.boolean().nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				lastLoginTime: z.string().nullish(),
				light: z.boolean().nullish(),
				makePersonalCopies: z.boolean().nullish(),
				name: z.string().nullish(),
				scheduledRemovalDate: z.string().nullish(),
				scheduledRemovalDisplayDate: z.string().nullish(),
				showOffBoardingNotification: z.boolean().nullish(),
				state: numeric.nullish(),
				user: z.json().nullish(),
				userRolePriority: z.string().nullish(),
				viewRef: z.string().nullish(),
			}),
		)
		.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const companiesFindDocumentsOutput = z.array(globalTreeNodeSummaryShape);
const teamsListOutput = z.looseObject({
	href: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				active: z.boolean().nullish(),
				canMove: z.boolean().nullish(),
				connectionName: z.string().nullish(),
				connectionNames: z.array(z.string()).nullish(),
				createdAt: z.string().nullish(),
				createdBy: z.json().nullish(),
				description: z.string().nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				isContainer: z.boolean().nullish(),
				isEnterpriseOwned: z.boolean().nullish(),
				isExternalConnectionResource: z.boolean().nullish(),
				isMutable: z.boolean().nullish(),
				modifiedAt: z.string().nullish(),
				modifiedBy: z.json().nullish(),
				name: z.string().nullish(),
				owner: z.json().nullish(),
				parentId: reference.nullish(),
				predefinedTeam: numeric.nullish(),
				predefinedTeamMutable: z.boolean().nullish(),
				projectId: reference.nullish(),
				resourceType: z.string().nullish(),
				treeHref: z.string().nullish(),
				unparentHref: z.string().nullish(),
				viewRef: z.string().nullish(),
				admin: z.boolean().nullish(),
				member: z.boolean().nullish(),
				size: numeric.nullish(),
			}),
		)
		.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const teamsGetOutput = z.looseObject({
	active: z.boolean().nullish(),
	canMove: z.boolean().nullish(),
	connectionName: z.string().nullish(),
	connectionNames: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	createdBy: userBasicSummaryShape.nullish(),
	description: z.string().nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	isContainer: z.boolean().nullish(),
	isEnterpriseOwned: z.boolean().nullish(),
	isExternalConnectionResource: z.boolean().nullish(),
	isMutable: z.boolean().nullish(),
	modifiedAt: z.string().nullish(),
	modifiedBy: userBasicSummaryShape.nullish(),
	name: z.string().nullish(),
	owner: ownerShape.nullish(),
	parentId: reference.nullish(),
	predefinedTeam: numeric.nullish(),
	predefinedTeamMutable: z.boolean().nullish(),
	projectId: reference.nullish(),
	resourceType: z.string().nullish(),
	treeHref: z.string().nullish(),
	unparentHref: z.string().nullish(),
	viewRef: z.string().nullish(),
	admin: z.boolean().nullish(),
	member: z.boolean().nullish(),
	size: numeric.nullish(),
});
const teamsListMembersOutput = z.looseObject({
	href: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				admin: z.boolean().nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				member: z.json().nullish(),
				name: z.string().nullish(),
				team: z.json().nullish(),
				viewRef: z.string().nullish(),
			}),
		)
		.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const aliasesListOutput = z.looseObject({
	href: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				companyId: reference.nullish(),
				createdAt: z.string().nullish(),
				description: z.string().nullish(),
				entries: z.array(z.json()).nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				identities: z.array(z.json()).nullish(),
				name: z.string().nullish(),
				viewRef: z.string().nullish(),
			}),
		)
		.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const aliasesGetOutput = z.looseObject({
	companyId: reference.nullish(),
	createdAt: z.string().nullish(),
	description: z.string().nullish(),
	entries: z.array(aliasEntryBrief).nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	identities: z
		.array(
			z.looseObject({
				company: z.json().nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				identityType: numeric.nullish(),
				team: z.json().nullish(),
				user: z.json().nullish(),
				viewRef: z.string().nullish(),
			}),
		)
		.nullish(),
	name: z.string().nullish(),
	viewRef: z.string().nullish(),
});
const aliasesListMembersOutput = z.looseObject({
	href: z.string().nullish(),
	items: z.array(aliasEntryBrief).nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const documentsListOutput = z.looseObject({
	href: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				canMove: z.boolean().nullish(),
				connectionName: z.string().nullish(),
				connectionNames: z.array(z.string()).nullish(),
				createdAt: z.string().nullish(),
				createdBy: z.json().nullish(),
				description: z.string().nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				isContainer: z.boolean().nullish(),
				isEnterpriseOwned: z.boolean().nullish(),
				isExternalConnectionResource: z.boolean().nullish(),
				isMutable: z.boolean().nullish(),
				jsonType: z.string().nullish(),
				modifiedAt: z.string().nullish(),
				modifiedBy: z.json().nullish(),
				name: z.string().nullish(),
				owner: z.json().nullish(),
				parentId: reference.nullish(),
				projectId: reference.nullish(),
				resourceType: z.string().nullish(),
				treeHref: z.string().nullish(),
				unparentHref: z.string().nullish(),
				viewRef: z.string().nullish(),
			}),
		)
		.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const documentsSearchOutput = undocumented.nullable();
const documentsGetOutput = documentShape;
const documentsGetAccessOutput = aclShape;
const documentsGetPermissionsOutput = z.array(z.string());
const documentsCreateOutput = documentShape;
const documentsCreateInFolderOutput = documentShape;
const documentsCreatePublicOutput = documentShape;
const documentsUpdateOutput = globalTreeNodeSummaryShape;
const documentsUpdateNotesOutput = globalTreeNodeSummaryShape;
const documentsDeleteOutput = undocumented.nullable();
const documentsDeleteForeverOutput = undocumented.nullable();
const documentsShareOutput = aclShape;
const documentsUnshareOutput = undocumented.nullable();
const documentsSetPublicOutput = undocumented.nullable();
const documentsSetLinkAccessOutput = undocumented.nullable();
const documentsCopyOutput = copyDocumentShape;
const documentsCopyToFolderOutput = copyDocumentShape;
const documentsCopyPublicOutput = copyDocumentShape;
const versionsListOutput = z.array(versionShape);
const versionsGetOutput = versionShape;
const versionsCreateOutput = versionShape;
const workspacesListOutput = z.array(workspaceShape);
const workspacesCreateOutput = workspaceShape;
const workspacesDeleteOutput = undocumented.nullable();
const workspacesGetHistoryOutput = z.array(
	z.looseObject({
		canBeRestored: z.boolean().nullish(),
		date: z.string().nullish(),
		description: z.string().nullish(),
		microversionId: reference.nullish(),
		nextMicroversionId: reference.nullish(),
		restoreId: reference.nullish(),
		userId: reference.nullish(),
		username: z.string().nullish(),
	}),
);
const workspacesGetMicroversionOutput = z.looseObject({
	microversion: z.string().nullish(),
});
const workspacesPreviewMergeOutput = z.looseObject({
	branchPointMicroversionId: reference.nullish(),
	branchPointVersionId: reference.nullish(),
	branchPointWorkspaceId: reference.nullish(),
	changes: z
		.array(
			z.looseObject({
				branchPointElementName: z.string().nullish(),
				branchPointElementPath: z.array(z.string()).nullish(),
				dependentElementMergeInfo: z.json().nullish(),
				elementDataType: z.string().nullish(),
				elementId: reference.nullish(),
				elementType: z.string().nullish(),
				mergeable: z.boolean().nullish(),
				sourceElementName: z.string().nullish(),
				sourceElementPath: z.array(z.string()).nullish(),
				sourceElementStatus: z.string().nullish(),
				sourceLibraryVersion: numeric.nullish(),
				sourceModifiedAt: z.string().nullish(),
				sourceModifiedBy: z.json().nullish(),
				sourceOutOfDate: z.boolean().nullish(),
				targetElementName: z.string().nullish(),
				targetElementPath: z.array(z.string()).nullish(),
				targetElementStatus: z.string().nullish(),
				targetLibraryVersion: numeric.nullish(),
				targetModifiedAt: z.string().nullish(),
				targetModifiedBy: z.json().nullish(),
				targetOutOfDate: z.boolean().nullish(),
				versionCompatible: z.boolean().nullish(),
			}),
		)
		.nullish(),
	isBranchPointAtStart: z.boolean().nullish(),
	sourceMicroversionId: reference.nullish(),
	targetMicroversionId: reference.nullish(),
	upgradeInfo: z
		.looseObject({
			pendingSourceUpgrade: z.json().nullish(),
			pendingTargetUpgrade: z.json().nullish(),
			recommendedVersion: numeric.nullish(),
			type: z.string().nullish(),
		})
		.nullish(),
});
const workspacesMergeOutput = z.looseObject({
	libraryVersionMismatch: z.boolean().nullish(),
	overwrittenElements: z.array(documentElementBrief).nullish(),
	parentDocumentMicroversionId: reference.nullish(),
	resultDocumentMicroversionId: reference.nullish(),
	sourceDocumentMicroversionId: reference.nullish(),
});
const workspacesRestoreOutput = z.looseObject({
	newMicroversion: z.string().nullish(),
});
const elementsListOutput = z.array(documentElementShape);
const elementsGetContentsOutput = z.looseObject({
	elements: z.array(documentElementBrief).nullish(),
	folders: elementGroupBrief.nullish(),
});
const elementsGetUnitsOutput = z.looseObject({
	defaultUnits: z
		.looseObject({
			nodeId: reference.nullish(),
			units: z.array(z.json()).nullish(),
		})
		.nullish(),
	unitsDisplayPrecision: z.record(z.string(), numeric).nullish(),
});
const elementsListInsertablesOutput = z.looseObject({
	canSaveVersion: z.boolean().nullish(),
	changesSinceVersionSave: numeric.nullish(),
	configuration: z.record(z.string(), z.json()).nullish(),
	configurationKey: z.string().nullish(),
	elementGroup: elementGroupBrief.nullish(),
	hasMultipleVersions: z.boolean().nullish(),
	href: z.string().nullish(),
	items: z.array(insertableShape).nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	updatedThumbnailUri: z.string().nullish(),
});
const elementsListLatestInsertablesOutput = z.looseObject({
	href: z.string().nullish(),
	items: z.array(insertableShape).nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const elementsCopyOutput = documentElementShape;
const elementsMoveOutput = z.looseObject({
	elementOriginalToNewMap: z.record(z.string(), z.string()).nullish(),
	errorMessage: z.string().nullish(),
	isNewDocument: z.boolean().nullish(),
	newDocumentId: reference.nullish(),
	newDocumentName: z.string().nullish(),
	newDocumentVersionId: reference.nullish(),
	newWorkspaceId: reference.nullish(),
});
const elementsDeleteOutput = undocumented.nullable();
const elementsUpdateReferencesOutput = undocumented.nullable();
const elementsUpdateToLatestOutput = z.looseObject({
	changedElements: z.array(z.string()).nullish(),
});
const elementsGetConfigurationOutput = configurationResponseShape;
const elementsReplaceConfigurationOutput = configurationResponseShape;
const elementsEncodeConfigurationOutput = z.looseObject({
	encodedId: reference.nullish(),
	queryParam: z.string().nullish(),
});
const elementsDecodeConfigurationOutput = z.looseObject({
	isStandardContent: z.boolean().nullish(),
	parameters: z
		.array(
			z.looseObject({
				explicit: z.boolean().nullish(),
				isCosmetic: z.boolean().nullish(),
				isVisible: z.boolean().nullish(),
				parameterAbbreviatedDisplayValue: z.string().nullish(),
				parameterDisplayValue: z.string().nullish(),
				parameterId: reference.nullish(),
				parameterName: z.string().nullish(),
				parameterType: numeric.nullish(),
				parameterValue: z.string().nullish(),
				parameterValueInBaseUnits: numeric.nullish(),
			}),
		)
		.nullish(),
});
const elementsListFormatsOutput = z.array(
	z.looseObject({
		couldBeAssembly: z.boolean().nullish(),
		name: z.string().nullish(),
		translatorName: z.string().nullish(),
	}),
);
const foldersGetAccessOutput = aclShape;
const foldersShareOutput = aclShape;
const foldersUnshareOutput = undocumented.nullable();
const assembliesCreateOutput = documentElementShape;
const assembliesGetOutput = z.looseObject({
	partStudioFeatures: z
		.array(
			z.looseObject({
				configuration: z.string().nullish(),
				documentId: reference.nullish(),
				documentMicroversion: z.string().nullish(),
				documentVersion: z.string().nullish(),
				elementId: reference.nullish(),
				featureId: reference.nullish(),
				featureType: z.string().nullish(),
				fullConfiguration: z.string().nullish(),
				partNumber: z.string().nullish(),
				revision: z.string().nullish(),
			}),
		)
		.nullish(),
	parts: z
		.array(
			z.looseObject({
				bodyType: z.string().nullish(),
				configuration: z.string().nullish(),
				documentId: reference.nullish(),
				documentMicroversion: z.string().nullish(),
				documentVersion: z.string().nullish(),
				elementId: reference.nullish(),
				fullConfiguration: z.string().nullish(),
				isStandardContent: z.boolean().nullish(),
				mateConnectors: z.array(z.json()).nullish(),
				metadataHref: z.string().nullish(),
				partId: reference.nullish(),
				partNumber: z.string().nullish(),
				revision: z.string().nullish(),
			}),
		)
		.nullish(),
	rootAssembly: z
		.looseObject({
			configuration: z.string().nullish(),
			documentId: reference.nullish(),
			documentMicroversion: z.string().nullish(),
			documentVersion: z.string().nullish(),
			elementId: reference.nullish(),
			features: z.array(z.json()).nullish(),
			fullConfiguration: z.string().nullish(),
			instances: z.array(z.json()).nullish(),
			isRigid: z.boolean().nullish(),
			metadataHref: z.string().nullish(),
			occurrences: z.array(z.json()).nullish(),
			parametricInstances: z.array(z.json()).nullish(),
			partNumber: z.string().nullish(),
			patterns: z.array(z.json()).nullish(),
			revision: z.string().nullish(),
		})
		.nullish(),
	subAssemblies: z
		.array(
			z.looseObject({
				configuration: z.string().nullish(),
				documentId: reference.nullish(),
				documentMicroversion: z.string().nullish(),
				documentVersion: z.string().nullish(),
				elementId: reference.nullish(),
				features: z.array(z.json()).nullish(),
				fullConfiguration: z.string().nullish(),
				instances: z.array(z.json()).nullish(),
				isRigid: z.boolean().nullish(),
				metadataHref: z.string().nullish(),
				parametricInstances: z.array(z.json()).nullish(),
				partNumber: z.string().nullish(),
				patterns: z.array(z.json()).nullish(),
				revision: z.string().nullish(),
			}),
		)
		.nullish(),
});
const assembliesGetBomOutput = z.looseObject({
	bomSource: z
		.looseObject({
			document: z.json().nullish(),
			documentMicroversion: z.json().nullish(),
			element: z.json().nullish(),
			href: z.string().nullish(),
			thumbnailInfo: z.json().nullish(),
			version: z.json().nullish(),
			viewHref: z.string().nullish(),
			workspace: z.json().nullish(),
		})
		.nullish(),
	createdAt: z.string().nullish(),
	formatVersion: z.string().nullish(),
	headers: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				id: reference.nullish(),
				name: z.string().nullish(),
				propertyName: z.string().nullish(),
				valueType: z.string().nullish(),
				viewRef: z.string().nullish(),
				visible: z.boolean().nullish(),
			}),
		)
		.nullish(),
	href: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	rows: z.array(billOfMaterialsRowBrief).nullish(),
	templateId: reference.nullish(),
	topLevelAssemblyRow: billOfMaterialsRowBrief.nullish(),
	type: z.string().nullish(),
	viewRef: z.string().nullish(),
});
const assembliesCreateBomTabOutput = documentElementShape;
const assembliesGetBoundingBoxesOutput = boundingBoxShape;
const assembliesListDisplayStatesOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		isOnshapeDefault: z.boolean().nullish(),
		name: z.string().nullish(),
	}),
);
const assembliesListExplodedViewsOutput = z.array(
	z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
);
const assembliesListNamedPositionsOutput = z.array(
	z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
);
const assembliesGetMassPropertiesOutput = z.looseObject({
	centroid: z.array(numeric).nullish(),
	hasMass: z.boolean().nullish(),
	inertia: z.array(numeric).nullish(),
	mass: z.array(numeric).nullish(),
	massMissingCount: numeric.nullish(),
	periphery: z.array(numeric).nullish(),
	principalAxes: z
		.array(
			z.looseObject({
				btType: z.string().nullish(),
				x: numeric.nullish(),
				y: numeric.nullish(),
				z: numeric.nullish(),
			}),
		)
		.nullish(),
	principalInertia: z.array(numeric).nullish(),
	volume: z.array(numeric).nullish(),
});
const assembliesListFeaturesOutput = z.looseObject({
	btType: z.string().nullish(),
	libraryVersion: numeric.nullish(),
	microversionSkew: z.boolean().nullish(),
	rejectMicroversionSkew: z.boolean().nullish(),
	serializationVersion: z.string().nullish(),
	sourceMicroversion: z.string().nullish(),
	featureStates: z.record(z.string(), z.json()).nullish(),
	features: z
		.array(
			z.looseObject({
				btType: z.string().nullish(),
				featureId: reference.nullish(),
				featureType: z.string().nullish(),
				mateConnectorFeature: z.boolean().nullish(),
				name: z.string().nullish(),
				namespace: z.string().nullish(),
				nodeId: reference.nullish(),
				parameterLibraries: z.array(z.json()).nullish(),
				parameters: z.array(z.json()).nullish(),
				parentSuppressed: z.boolean().nullish(),
				returnAfterSubfeatures: z.boolean().nullish(),
				subFeatures: z.array(z.json()).nullish(),
				suppressed: z.boolean().nullish(),
				suppressionConfigured: z.boolean().nullish(),
				suppressionState: z.json().nullish(),
				variableStudioReference: z.boolean().nullish(),
				version: numeric.nullish(),
			}),
		)
		.nullish(),
	isComplete: z.boolean().nullish(),
});
const assembliesListFeatureSpecsOutput = featureSpecsResponseShape;
const assembliesGetShadedViewsOutput = z.looseObject({
	images: z.array(z.string()).nullish(),
});
const assembliesListNamedViewsOutput = z.looseObject({
	namedViews: z.record(z.string(), z.json()).nullish(),
});
const assembliesAddFeatureOutput = featureDefinitionResponseShape;
const assembliesUpdateFeatureOutput = featureDefinitionResponseShape;
const assembliesDeleteFeatureOutput = featureApiBaseShape;
const assembliesInsertInstanceOutput = undocumented.nullable();
const assembliesInsertInstancesOutput =
	assemblyInsertTransformedInstancesResponseShape;
const assembliesDeleteInstanceOutput = undocumented.nullable();
const assembliesMoveInstancesOutput = undocumented.nullable();
const assembliesModifyOutput = undocumented.nullable();
const assembliesSetDesignatorsOutput = undocumented.nullable();
const assembliesGetMateValuesOutput = assemblyMateValuesShape;
const assembliesSetMateValuesOutput = assemblyMateValuesShape;
const assembliesExportGltfOutput = translationRequestShape;
const assembliesExportObjOutput = translationRequestShape;
const assembliesExportStepOutput = translationRequestShape;
const assembliesExportOutput = translationRequestShape;
const partStudiosCreateOutput = documentElementShape;
const partStudiosListFeaturesOutput = z.looseObject({
	btType: z.string().nullish(),
	defaultFeatures: z.array(featureBrief).nullish(),
	featureStates: z.record(z.string(), z.json()).nullish(),
	features: z.array(featureBrief).nullish(),
	imports: z
		.array(
			z.looseObject({
				btType: z.string().nullish(),
				nodeId: reference.nullish(),
				elementImport: z.boolean().nullish(),
				importedExternalDocumentId: reference.nullish(),
				namespace: z.string().nullish(),
				path: z.string().nullish(),
				version: z.string().nullish(),
			}),
		)
		.nullish(),
	isComplete: z.boolean().nullish(),
	libraryVersion: numeric.nullish(),
	microversionSkew: z.boolean().nullish(),
	rejectMicroversionSkew: z.boolean().nullish(),
	rollbackIndex: numeric.nullish(),
	serializationVersion: z.string().nullish(),
	sourceMicroversion: z.string().nullish(),
});
const partStudiosListFeatureSpecsOutput = featureSpecsResponseShape;
const partStudiosAddFeatureOutput = featureDefinitionResponseShape;
const partStudiosUpdateFeatureOutput = featureDefinitionResponseShape;
const partStudiosUpdateFeaturesOutput = z.looseObject({
	btType: z.string().nullish(),
	featureStates: z.record(z.string(), z.json()).nullish(),
	features: z.array(featureBrief).nullish(),
	libraryVersion: numeric.nullish(),
	microversionSkew: z.boolean().nullish(),
	rejectMicroversionSkew: z.boolean().nullish(),
	serializationVersion: z.string().nullish(),
	sourceMicroversion: z.string().nullish(),
});
const partStudiosDeleteFeatureOutput = featureApiBaseShape;
const partStudiosSetRollbackOutput = z.looseObject({
	btType: z.string().nullish(),
	libraryVersion: numeric.nullish(),
	microversionId: z
		.looseObject({
			ambiguous: z.boolean().nullish(),
			btType: z.string().nullish(),
			deleted: z.boolean().nullish(),
			theId: reference.nullish(),
		})
		.nullish(),
	microversionSkew: z.boolean().nullish(),
	rejectMicroversionSkew: z.boolean().nullish(),
	rollbackIndex: numeric.nullish(),
	serializationVersion: z.string().nullish(),
	sourceMicroversion: z.string().nullish(),
});
const partStudiosEvaluateFeatureScriptOutput = z.looseObject({
	btType: z.string().nullish(),
	console: z.string().nullish(),
	libraryVersion: numeric.nullish(),
	microversionSkew: z.boolean().nullish(),
	notices: z
		.array(
			z.looseObject({
				btType: z.string().nullish(),
				expressionErrorInfo: z.json().nullish(),
				level: z.string().nullish(),
				locationInfos: z.array(z.json()).nullish(),
				message: z.string().nullish(),
				nodeId: reference.nullish(),
				parameterId: reference.nullish(),
				stackTrace: z.array(z.json()).nullish(),
				tryNode: z.json().nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	rejectMicroversionSkew: z.boolean().nullish(),
	result: z
		.looseObject({
			btType: z.string().nullish(),
			typeTag: z.string().nullish(),
		})
		.nullish(),
	serializationVersion: z.string().nullish(),
	sourceMicroversion: z.string().nullish(),
});
const partStudiosGetFeatureScriptOutput = z.looseObject({
	atomic: z.boolean().nullish(),
	btType: z.string().nullish(),
	documentationType: z.string().nullish(),
	endSourceLocation: numeric.nullish(),
	nodeId: reference.nullish(),
	shortDescriptor: z.string().nullish(),
	spaceAfter: pSpaceShape.nullish(),
	spaceBefore: pSpaceShape.nullish(),
	spaceDefault: z.boolean().nullish(),
	startSourceLocation: numeric.nullish(),
	deepImports: z.record(z.string(), z.array(z.json())).nullish(),
	fullyParsed: z.boolean().nullish(),
	imports: z
		.array(
			z.looseObject({
				atomic: z.boolean().nullish(),
				btType: z.string().nullish(),
				documentationType: z.string().nullish(),
				endSourceLocation: numeric.nullish(),
				nodeId: reference.nullish(),
				shortDescriptor: z.string().nullish(),
				spaceAfter: z.json().nullish(),
				spaceBefore: z.json().nullish(),
				spaceDefault: z.boolean().nullish(),
				startSourceLocation: numeric.nullish(),
				annotation: z.json().nullish(),
				argumentsToDocument: z.array(z.json()).nullish(),
				deprecated: z.boolean().nullish(),
				deprecatedExplanation: z.string().nullish(),
				forExport: z.boolean().nullish(),
				spaceAfterExport: z.json().nullish(),
				symbolName: z.json().nullish(),
				topLevelType: z.string().nullish(),
				combinedNamespacePathAndVersion: z.string().nullish(),
				moduleId: z.json().nullish(),
				namespace: z.array(z.json()).nullish(),
				namespaceString: z.string().nullish(),
				spaceBeforeImport: z.json().nullish(),
			}),
		)
		.nullish(),
	isBlob: z.boolean().nullish(),
	isInternalModule: z.boolean().nullish(),
	mayHaveImplicitImports: z.boolean().nullish(),
	pathMap: z.record(z.string(), z.json()).nullish(),
	toBeParsed: z
		.looseObject({
			checksum: z.json().nullish(),
			languageVersion: numeric.nullish(),
			lines: z.json().nullish(),
			model: z.json().nullish(),
			module: z.json().nullish(),
			moduleId: z.json().nullish(),
			noticeModuleIds: z.json().nullish(),
			references: z.record(z.string(), z.json()).nullish(),
			sizeInKBEstimate: numeric.nullish(),
			source: z.string().nullish(),
		})
		.nullish(),
	topLevel: z
		.array(
			z.looseObject({
				atomic: z.boolean().nullish(),
				btType: z.string().nullish(),
				documentationType: z.string().nullish(),
				endSourceLocation: numeric.nullish(),
				nodeId: reference.nullish(),
				shortDescriptor: z.string().nullish(),
				spaceAfter: z.json().nullish(),
				spaceBefore: z.json().nullish(),
				spaceDefault: z.boolean().nullish(),
				startSourceLocation: numeric.nullish(),
				annotation: z.json().nullish(),
				argumentsToDocument: z.array(z.json()).nullish(),
				deprecated: z.boolean().nullish(),
				deprecatedExplanation: z.string().nullish(),
				forExport: z.boolean().nullish(),
				spaceAfterExport: z.json().nullish(),
				symbolName: z.json().nullish(),
				topLevelType: z.string().nullish(),
			}),
		)
		.nullish(),
	version: z
		.looseObject({
			atomic: z.boolean().nullish(),
			btType: z.string().nullish(),
			documentationType: z.string().nullish(),
			endSourceLocation: numeric.nullish(),
			integer: z.boolean().nullish(),
			nodeId: reference.nullish(),
			shortDescriptor: z.string().nullish(),
			spaceAfter: z.json().nullish(),
			spaceBefore: z.json().nullish(),
			spaceDefault: z.boolean().nullish(),
			startSourceLocation: numeric.nullish(),
			text: z.string().nullish(),
			value: numeric.nullish(),
		})
		.nullish(),
	versionNumber: numeric.nullish(),
});
const partStudiosGetTableOutput = z.looseObject({
	btType: z.string().nullish(),
	tables: z
		.array(
			z.looseObject({
				btType: z.string().nullish(),
				columns: z.array(z.json()).nullish(),
				entityIds: z.array(z.string()).nullish(),
				id: reference.nullish(),
				rows: z.array(z.json()).nullish(),
				title: z.string().nullish(),
			}),
		)
		.nullish(),
});
const partStudiosCompareOutput = z.looseObject({
	changes: z.record(z.string(), z.json()).nullish(),
	collectionChanges: z.record(z.string(), z.array(z.json())).nullish(),
	entityType: z.string().nullish(),
	geometryChangeMessages: z.array(z.string()).nullish(),
	sourceConfiguration: z.string().nullish(),
	sourceId: reference.nullish(),
	sourceMicroversionId: reference.nullish(),
	sourceValue: z.string().nullish(),
	sourceVersionId: reference.nullish(),
	sourceWorkspaceId: reference.nullish(),
	targetConfiguration: z.string().nullish(),
	targetId: reference.nullish(),
	targetMicroversionId: reference.nullish(),
	targetValue: z.string().nullish(),
	targetVersionId: reference.nullish(),
	targetWorkspaceId: reference.nullish(),
	type: z.string().nullish(),
});
const partStudiosTranslateIdsOutput = z.looseObject({
	documentId: reference.nullish(),
	elementId: reference.nullish(),
	ids: z
		.array(
			z.looseObject({
				source: z.string().nullish(),
				status: z.string().nullish(),
				target: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
	sourceDocumentMicroversion: z.string().nullish(),
	targetDocumentMicroversion: z.string().nullish(),
});
const partStudiosGetBodyDetailsOutput = exportModelBodiesResponseShape;
const partStudiosGetBoundingBoxesOutput = boundingBoxShape;
const partStudiosGetMassPropertiesOutput = z.looseObject({
	bodies: z.record(z.string(), z.json()).nullish(),
	microversionId: reference.nullish(),
});
const partStudiosListTessellatedEdgesOutput = z.looseObject({
	bodies: z.array(exportTessellatedBodyShape).nullish(),
	btType: z.string().nullish(),
	errorEnum: z.string().nullish(),
});
const partStudiosListTessellatedFacesOutput =
	exportTessellatedFacesResponseShape;
const partStudiosGetShadedViewsOutput = z.looseObject({
	images: z.array(z.string()).nullish(),
});
const partsGetBodyDetailsOutput = exportModelBodiesResponseShape;
const partsGetBoundingBoxesOutput = boundingBoxShape;
const partsGetMassPropertiesOutput = z.looseObject({
	bodies: z.record(z.string(), z.json()).nullish(),
	microversionId: reference.nullish(),
});
const partsListTessellatedEdgesOutput = z.looseObject({
	bodies: z.array(exportTessellatedBodyShape).nullish(),
	btType: z.string().nullish(),
	errorEnum: z.string().nullish(),
});
const partsListTessellatedFacesOutput = exportTessellatedFacesResponseShape;
const partsGetShadedViewsOutput = z.looseObject({
	images: z.array(z.string()).nullish(),
});
const partStudiosListNamedViewsOutput = z.looseObject({
	namedViews: z.record(z.string(), z.json()).nullish(),
});
const partStudiosExportGltfOutput = translationRequestShape;
const partStudiosExportObjOutput = translationRequestShape;
const partStudiosExportStepOutput = translationRequestShape;
const partStudiosExportOutput = translationRequestShape;
const partsListOutput = z.array(partMetadataShape);
const partsListInElementOutput = z.array(partMetadataShape);
const partsGetBendTableOutput = z.looseObject({
	btType: z.string().nullish(),
	sourceMicroversion: z.string().nullish(),
	table: z
		.looseObject({
			allRowValues: z.array(z.array(z.string())).nullish(),
			btType: z.string().nullish(),
			columnCount: numeric.nullish(),
			frozenColumns: numeric.nullish(),
			isFailed: z.boolean().nullish(),
			nodeId: reference.nullish(),
			readOnly: z.boolean().nullish(),
			rowCount: numeric.nullish(),
			sortOrder: z.json().nullish(),
			statusMessage: z.string().nullish(),
			statusType: z.string().nullish(),
			tableColumns: z.array(z.json()).nullish(),
			tableId: reference.nullish(),
			tableRows: z.array(z.json()).nullish(),
			title: z.string().nullish(),
		})
		.nullish(),
});
const sketchesListOutput = undocumented;
const sketchesGetBoundingBoxesOutput = boundingBoxShape;
const sketchesListTessellatedEntitiesOutput = undocumented;
const drawingsCreateOutput = documentElementShape;
const drawingsModifyOutput = appModificationRequestShape;
const drawingsGetModificationOutput = appModificationRequestShape;
const drawingsListViewsOutput = z.looseObject({
	changeId: reference.nullish(),
	errorCode: numeric.nullish(),
	errorDescription: z.string().nullish(),
	errorValue: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				associativityChangeId: reference.nullish(),
				bomReferenceId: reference.nullish(),
				brokenOutBBoxes: z.record(z.string(), z.json()).nullish(),
				brokenOutEndConditions: z.record(z.string(), z.json()).nullish(),
				brokenOutPointNumbers: z.array(numeric).nullish(),
				changeId: reference.nullish(),
				computeIntersection: z.boolean().nullish(),
				cutPoint: z.array(numeric).nullish(),
				depthSectionEndCondition: z.json().nullish(),
				displayStateId: reference.nullish(),
				errorCode: numeric.nullish(),
				errorDescription: z.string().nullish(),
				errorValue: z.string().nullish(),
				explodedViewId: reference.nullish(),
				hasSecondaryViewDefinition: z.boolean().nullish(),
				hiddenLines: z.string().nullish(),
				ignoreFaultyParts: z.boolean().nullish(),
				includeHiddenInstances: z.boolean().nullish(),
				includeSurfaces: z.boolean().nullish(),
				includeWires: z.boolean().nullish(),
				isAlignedSection: z.boolean().nullish(),
				isBrokenOutSection: z.boolean().nullish(),
				isCopiedView: z.boolean().nullish(),
				isCropView: z.boolean().nullish(),
				isPartialSection: z.boolean().nullish(),
				isSectionOfAlignedSection: z.boolean().nullish(),
				isSectionOfSectionOnBase: z.boolean().nullish(),
				isSurface: z.boolean().nullish(),
				modelReferenceId: reference.nullish(),
				modificationId: reference.nullish(),
				namedPositionId: reference.nullish(),
				occurrenceOrQueryToGeometryProperties: z
					.record(z.string(), z.json())
					.nullish(),
				offsetSectionPoints: z.array(numeric).nullish(),
				parentChangeId: reference.nullish(),
				parentViewId: reference.nullish(),
				perspective: z.boolean().nullish(),
				projectionAngle: z.string().nullish(),
				qualityOption: numeric.nullish(),
				renderSketches: z.boolean().nullish(),
				sectionId: reference.nullish(),
				sectionPlanes: z.array(numeric).nullish(),
				showAutoCenterlines: z.boolean().nullish(),
				showAutoCentermarks: z.boolean().nullish(),
				showCutGeomOnly: z.boolean().nullish(),
				showTangentLines: z.boolean().nullish(),
				showThreads: z.boolean().nullish(),
				showViewingPlane: z.boolean().nullish(),
				simplificationOption: numeric.nullish(),
				simplificationThreshold: numeric.nullish(),
				useParentViewSectionData: z.boolean().nullish(),
				viewDirection: z.array(numeric).nullish(),
				viewId: reference.nullish(),
				viewMatrix: z.array(numeric).nullish(),
				viewVersion: numeric.nullish(),
			}),
		)
		.nullish(),
	parentChangeId: reference.nullish(),
});
const drawingsGetViewGeometryOutput = undocumented;
const drawingsListFormatsOutput = z.array(
	z.looseObject({
		couldBeAssembly: z.boolean().nullish(),
		name: z.string().nullish(),
		translatorName: z.string().nullish(),
	}),
);
const drawingsExportOutput = translationRequestShape;
const featureStudiosCreateOutput = documentElementShape;
const featureStudiosGetOutput = featureStudioContentsShape;
const featureStudiosListFeatureSpecsOutput = featureSpecsResponseShape;
const featureStudiosReplaceOutput = featureStudioContentsShape;
const filesSetUnitsOutput = z.looseObject({
	accelerationUnits: z.string().nullish(),
	angleUnits: z.string().nullish(),
	angularVelocityUnits: z.string().nullish(),
	applicationTarget: applicationTargetShape.nullish(),
	areaUnits: z.string().nullish(),
	dataType: z.string().nullish(),
	deleted: z.boolean().nullish(),
	densityUnits: z.string().nullish(),
	elementType: z.string().nullish(),
	energyUnits: z.string().nullish(),
	filename: z.string().nullish(),
	forceUnits: z.string().nullish(),
	foreignDataId: reference.nullish(),
	frequencyUnits: z.string().nullish(),
	id: reference.nullish(),
	lengthUnits: z.string().nullish(),
	massUnits: z.string().nullish(),
	microversionId: reference.nullish(),
	momentUnits: z.string().nullish(),
	name: z.string().nullish(),
	pressureUnits: z.string().nullish(),
	prettyType: z.string().nullish(),
	safeToShow: z.boolean().nullish(),
	specifiedUnit: z.string().nullish(),
	thumbnailInfo: thumbnailBrief.nullish(),
	thumbnails: z.string().nullish(),
	timeUnits: z.string().nullish(),
	translationEventKey: z.string().nullish(),
	translationId: reference.nullish(),
	type: z.string().nullish(),
	unupdatable: z.boolean().nullish(),
	volumeUnits: z.string().nullish(),
	zip: z.looseObject({ files: z.array(z.string()).nullish() }).nullish(),
});
const filesExportOutput = translationRequestShape;
const translationsListOutput = z.looseObject({
	href: z.string().nullish(),
	items: z.array(translationRequestShape).nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const translationsGetOutput = translationRequestShape;
const translationsListFormatsOutput = z.array(
	z.looseObject({
		contentType: z.string().nullish(),
		couldBeAssembly: z.boolean().nullish(),
		fileExtensions: z.array(z.string()).nullish(),
		name: z.string().nullish(),
		translatorName: z.string().nullish(),
		validDestinationFormat: z.boolean().nullish(),
		validSourceFormat: z.boolean().nullish(),
	}),
);
const translationsDeleteOutput = undocumented.nullable();
const exportRulesGetOptionsOutput = z.looseObject({
	conventionPlaceholder: z.string().nullish(),
	hardcodedProperties: z
		.array(
			z.looseObject({
				context: numeric.nullish(),
				id: reference.nullish(),
				name: z.string().nullish(),
				objectTypes: z.array(numeric).nullish(),
			}),
		)
		.nullish(),
	propertyContextDisplayMap: z.record(z.string(), z.string()).nullish(),
	validObjectTypes: z.array(numeric).nullish(),
});
const variablesCreateStudioOutput = documentElementShape;
const variablesListOutput = z.array(
	z.looseObject({
		variableStudioReference: variableStudioReferenceShape.nullish(),
		variables: z
			.array(
				z.looseObject({
					description: z.string().nullish(),
					expression: z.string().nullish(),
					material: z.json().nullish(),
					name: z.string().nullish(),
					otherAssigned: z.string().nullish(),
					type: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
);
const variablesReplaceAllOutput = undocumented.nullable();
const variablesListReferencesOutput = z.looseObject({
	references: z.array(variableStudioReferenceShape).nullish(),
});
const variablesReplaceReferencesOutput = undocumented.nullable();
const variablesGetScopeOutput = z.looseObject({
	isAutomaticallyInserted: z.boolean().nullish(),
});
const variablesSetScopeOutput = undocumented.nullable();
const materialsListOutput = z.looseObject({
	description: z.string().nullish(),
	displayName: z.string().nullish(),
	externalElementReference: z
		.looseObject({
			documentId: reference.nullish(),
			elementId: reference.nullish(),
			elementMicroversionId: reference.nullish(),
			versionId: reference.nullish(),
		})
		.nullish(),
	materials: z
		.array(
			z.looseObject({
				category: z.string().nullish(),
				displayName: z.string().nullish(),
				id: reference.nullish(),
				propertyValues: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.nullish(),
	name: z.string().nullish(),
	propertyDefinitions: z
		.array(
			z.looseObject({
				category: z.string().nullish(),
				description: z.string().nullish(),
				displayName: z.string().nullish(),
				displayUnits: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				units: z.string().nullish(),
				unitsChoices: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
	versioned: z.boolean().nullish(),
});
const metadataGetDocumentOutput = metadataObjectShape;
const metadataListElementsOutput = z.looseObject({
	href: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				jsonType: z.string().nullish(),
				properties: z.array(z.json()).nullish(),
				thumbnail: z.json().nullish(),
				elementId: reference.nullish(),
				elementType: numeric.nullish(),
				mimeType: z.string().nullish(),
				parts: z.json().nullish(),
			}),
		)
		.nullish(),
	next: z.string().nullish(),
	prev: z.string().nullish(),
});
const metadataGetElementOutput = metadataObjectShape;
const metadataListPartsOutput = z.looseObject({
	href: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				jsonType: z.string().nullish(),
				properties: z.array(z.json()).nullish(),
				thumbnail: z.json().nullish(),
				isFlattenedBody: z.boolean().nullish(),
				isPublicPartOverridable: z.boolean().nullish(),
				meshState: numeric.nullish(),
				partId: reference.nullish(),
				partIdentity: z.string().nullish(),
				partType: z.string().nullish(),
				unflattenedPartId: reference.nullish(),
			}),
		)
		.nullish(),
	next: z.string().nullish(),
	prev: z.string().nullish(),
});
const metadataGetPartOutput = metadataObjectShape;
const metadataUpdateDocumentOutput = undocumented.nullable();
const metadataUpdateElementOutput = undocumented.nullable();
const metadataUpdatePartOutput = undocumented.nullable();
const metadataListPropertiesOutput = z.looseObject({
	href: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				array: z.boolean().nullish(),
				assignable: z.boolean().nullish(),
				blobMimeType: z.string().nullish(),
				categoryPropertyConfigInfo: z.json().nullish(),
				categorySummaryInfoList: z.array(z.json()).nullish(),
				description: z.string().nullish(),
				editableInMicroversion: z.boolean().nullish(),
				editableInVersion: z.boolean().nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				name: z.string().nullish(),
				objectDefName: z.string().nullish(),
				ownerId: reference.nullish(),
				ownerType: numeric.nullish(),
				uiReadonlyInMicroversion: z.boolean().nullish(),
				uiReadonlyInVersion: z.boolean().nullish(),
				valueType: numeric.nullish(),
				viewRef: z.string().nullish(),
			}),
		)
		.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const standardContentListOutput = z.array(
	z.looseObject({
		category: z.string().nullish(),
		class: z.string().nullish(),
		component: z.string().nullish(),
		id: reference.nullish(),
		standard: z.string().nullish(),
	}),
);
const standardContentListParametersOutput = z.array(
	z.looseObject({
		displayName: z.string().nullish(),
		parameterId: reference.nullish(),
		parameterValues: z.array(z.string()).nullish(),
	}),
);
const standardContentGetMetadataOutput = metadataObjectShape;
const standardContentUpdateMetadataOutput = undocumented.nullable();
const standardContentSetPartNumbersOutput = z.looseObject({
	responses: z
		.array(
			z.looseObject({
				error: z.string().nullish(),
				errorMessage: z.string().nullish(),
			}),
		)
		.nullish(),
});
const partNumbersNextOutput = undocumented.nullable();
const partsWhereUsedOutput = z.looseObject({
	defaultConfig: z
		.array(
			z.looseObject({
				displayValue: z.string().nullish(),
				displayValueAbbrUnit: z.string().nullish(),
				id: reference.nullish(),
				name: z.string().nullish(),
				type: numeric.nullish(),
				value: z.string().nullish(),
			}),
		)
		.nullish(),
	href: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				id: reference.nullish(),
				name: z.string().nullish(),
				viewRef: z.string().nullish(),
				configuration: z.array(z.json()).nullish(),
				documentId: reference.nullish(),
				documentName: z.string().nullish(),
				documentState: numeric.nullish(),
				elementId: reference.nullish(),
				elementType: numeric.nullish(),
				flattenedBody: z.boolean().nullish(),
				folderId: reference.nullish(),
				hasDrawing: z.boolean().nullish(),
				latestRevision: z.boolean().nullish(),
				notRevisionManaged: z.boolean().nullish(),
				partNumber: z.string().nullish(),
				projectId: reference.nullish(),
				properties: z.array(z.json()).nullish(),
				resourceType: z.string().nullish(),
				revision: z.string().nullish(),
				revisionObsolete: z.boolean().nullish(),
				standardProperties: z.array(z.json()).nullish(),
				thumbnail: z.json().nullish(),
				thumbnailHref: z.string().nullish(),
				versionId: reference.nullish(),
				versionName: z.string().nullish(),
				wvCreatedAt: z.string().nullish(),
				jsonType: z.string().nullish(),
			}),
		)
		.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	versions: z
		.array(
			z.looseObject({
				configuration: z.array(z.json()).nullish(),
				createdAt: z.string().nullish(),
				document: z.json().nullish(),
				elementId: reference.nullish(),
				elementType: numeric.nullish(),
				partId: reference.nullish(),
				partName: z.string().nullish(),
				partNumber: z.string().nullish(),
				revision: z.string().nullish(),
				revisionObsolete: z.boolean().nullish(),
				version: z.json().nullish(),
			}),
		)
		.nullish(),
});
const tableTemplatesListForCompanyOutput = z.array(
	propertiesTableTemplateShape,
);
const tableTemplatesListForDocumentOutput = z.array(
	propertiesTableTemplateShape,
);
const tableTemplatesGetOutput = propertiesTableTemplateShape;
const tableTemplatesCreateOutput = propertiesTableTemplateShape;
const tableTemplatesDeleteOutput = undocumented.nullable();
const thumbnailsGetForDocumentOutput = thumbnailShape;
const thumbnailsGetForVersionOutput = thumbnailShape;
const thumbnailsGetForWorkspaceOutput = thumbnailShape;
const thumbnailsGetForElementOutput = thumbnailShape;
const commentsListOutput = z.looseObject({
	href: z.string().nullish(),
	items: z.array(commentBrief).nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const commentsGetOutput = commentShape;
const commentsCreateOutput = commentShape;
const commentsUpdateOutput = commentShape;
const commentsResolveOutput = commentShape;
const commentsReopenOutput = commentShape;
const commentsDeleteOutput = undocumented.nullable();
const commentsDeleteAttachmentsOutput = undocumented.nullable();
const releasesGetOutput = releasePackageShape;
const releasesCreateOutput = candidate;
const releasesCreateObsoletionOutput = candidate;
const releasesUpdateOutput = releasePackageShape;
const releasesAddItemsOutput = releasePackageShape;
const releasesRemoveItemsOutput = releasePackageShape;
const releasesTransitionOutput = releasePackageShape;
const revisionsListOutput = listResponseBTRevisionShape;
const revisionsGetByPartNumberOutput = revisionShape;
const revisionsGetLatestOutput = revisionShape.nullable();
const revisionsListForPartNumberOutput = revisionListResponseShape;
const revisionsListForElementOutput = revisionListResponseShape;
const revisionsListForPartOutput = revisionListResponseShape;
const revisionsListForDocumentOutput = listResponseBTRevisionShape;
const revisionsListForVersionOutput = listResponseBTRevisionShape;
const itemsListOutput = z.looseObject({
	href: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				companyId: reference.nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				name: z.string().nullish(),
				properties: z.record(z.string(), z.json()).nullish(),
				publishState: numeric.nullish(),
				viewRef: z.string().nullish(),
			}),
		)
		.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const itemsGetOutput = itemShape;
const itemsCreateOutput = itemShape;
const itemsUpdateOutput = itemShape;
const itemsSetStateOutput = itemShape;
const itemsDeleteOutput = undocumented.nullable();
const publicationsCreateOutput = publicationShape;
const publicationsUpdateOutput = undocumented.nullable();
const publicationsListItemsOutput = publicationShape;
const publicationsAddItemsOutput = publicationShape;
const publicationsRemoveItemOutput = undocumented.nullable();
const publicationsDeleteOutput = undocumented.nullable();
const tasksListOutput = z.looseObject({
	href: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				action: z.string().nullish(),
				approverRole: z.string().nullish(),
				comments: z.array(z.json()).nullish(),
				companyId: reference.nullish(),
				createdAt: z.string().nullish(),
				creator: z.json().nullish(),
				deletable: z.boolean().nullish(),
				description: z.string().nullish(),
				documentId: reference.nullish(),
				documentName: z.string().nullish(),
				documentType: numeric.nullish(),
				editable: z.boolean().nullish(),
				elementId: reference.nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				name: z.string().nullish(),
				objectId: reference.nullish(),
				properties: z.array(z.json()).nullish(),
				publishedWorkflow: z.json().nullish(),
				resolvedAt: z.string().nullish(),
				resolvedBy: z.json().nullish(),
				roles: z.array(z.json()).nullish(),
				simpleName: z.string().nullish(),
				sourceWorkspaceOrVersionName: z.string().nullish(),
				state: z.string().nullish(),
				status: numeric.nullish(),
				taskItems: z.array(z.json()).nullish(),
				taskType: z.string().nullish(),
				teams: z.array(z.json()).nullish(),
				thumbnail: z.json().nullish(),
				transition: z.string().nullish(),
				users: z.array(z.json()).nullish(),
				versionId: reference.nullish(),
				viewRef: z.string().nullish(),
				workflowInfo: z.json().nullish(),
				workflowState: z.string().nullish(),
				workflowableObjectType: numeric.nullish(),
				workspaceId: reference.nullish(),
			}),
		)
		.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	taskTypes: z
		.array(
			z.looseObject({
				displayName: z.string().nullish(),
				id: reference.nullish(),
				name: z.string().nullish(),
			}),
		)
		.nullish(),
});
const tasksGetOutput = taskShape;
const tasksCreateOutput = taskShape;
const tasksUpdateOutput = taskShape;
const tasksTransitionOutput = taskShape;
const workflowsGetActiveOutput = z.looseObject({
	allowReleaseItemsFromOtherDocuments: z.boolean().nullish(),
	canCurrentUserCreateReleases: z.boolean().nullish(),
	canCurrentUserEditStandardContent: z.boolean().nullish(),
	canCurrentUserManageWorkflows: z.boolean().nullish(),
	canCurrentUserSeeArenaItemLink: z.boolean().nullish(),
	canCurrentUserSeePLMItemLink: z.boolean().nullish(),
	canCurrentUserSyncBomToArena: z.boolean().nullish(),
	canCurrentUserSyncBomToPLM: z.boolean().nullish(),
	canCurrentUserSyncDrawingToPLM: z.boolean().nullish(),
	canCurrentUserSyncRevisionsToArena: z.boolean().nullish(),
	canCurrentUserSyncRevisionsToPLM: z.boolean().nullish(),
	canCurrentUserSyncStandardContentToArena: z.boolean().nullish(),
	canCurrentUserSyncStandardContentToPLM: z.boolean().nullish(),
	canCurrentUserSyncToArena: z.boolean().nullish(),
	canCurrentUserSyncToPLM: z.boolean().nullish(),
	companyId: reference.nullish(),
	documentId: reference.nullish(),
	drawingCanDuplicatePartNumber: z.boolean().nullish(),
	enabledActiveMultipleWorkflows: z.boolean().nullish(),
	hasInactiveCustomWorkflows: z.boolean().nullish(),
	isCurrentUserLoggedIntoToPLM: z.boolean().nullish(),
	obsoletionWorkflow: publishedWorkflowShape.nullish(),
	obsoletionWorkflowId: reference.nullish(),
	obsoletionWorkflowInfo: activeWorkflowTypeBrief.nullish(),
	osCategoryIdToArenaNumberFormatId: z.record(z.string(), reference).nullish(),
	partNumberingSchemeId: reference.nullish(),
	pickableWorkflows: z.array(publishedWorkflowShape).nullish(),
	plmIntegrationType: numeric.nullish(),
	plmName: z.string().nullish(),
	releaseNameNumberingSchemeId: reference.nullish(),
	releaseWorkflow: publishedWorkflowShape.nullish(),
	releaseWorkflowId: reference.nullish(),
	releaseWorkflowInfo: activeWorkflowTypeBrief.nullish(),
	releaseableApplications: z.array(z.string()).nullish(),
	standardContentNumberingSchemeId: reference.nullish(),
	standardContentUsingAutoNumbering: z.boolean().nullish(),
	standardContentUsingThirdPartyPartNumbering: z.boolean().nullish(),
	taskWorkflow: publishedWorkflowShape.nullish(),
	taskWorkflowInfo: activeWorkflowTypeBrief.nullish(),
	usingAutoPartNumbering: z.boolean().nullish(),
	usingManagedWorkflow: z.boolean().nullish(),
	usingThirdPartyPartNumbering: z.boolean().nullish(),
});
const workflowsListApproversOutput = z.looseObject({
	href: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				alias: z.json().nullish(),
				company: z.json().nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				identityType: numeric.nullish(),
				role: z.json().nullish(),
				team: z.json().nullish(),
				user: z.json().nullish(),
				viewRef: z.string().nullish(),
			}),
		)
		.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const workflowsListObjectsOutput = z.looseObject({
	href: z.string().nullish(),
	items: z.array(objectWorkflowShape).nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const workflowsGetObjectOutput = objectWorkflowShape;
const workflowsGetAuditLogOutput = z.looseObject({
	companyId: reference.nullish(),
	debugMicroversionId: reference.nullish(),
	entries: z
		.array(
			z.looseObject({
				approvalOverride: z.boolean().nullish(),
				approverIds: z.array(z.string()).nullish(),
				attemptId: reference.nullish(),
				commentId: reference.nullish(),
				date: z.string().nullish(),
				entryType: numeric.nullish(),
				entryTypeName: z.string().nullish(),
				errorMessage: z.string().nullish(),
				featureScriptConsole: z.string().nullish(),
				featureScriptNotices: z.array(z.string()).nullish(),
				featureScriptResponse: z.json().nullish(),
				id: reference.nullish(),
				lastStage: z.string().nullish(),
				objectId: reference.nullish(),
				propertyUpdates: z.array(z.json()).nullish(),
				sequenceNumber: numeric.nullish(),
				summaryState: z.string().nullish(),
				supportCode: z.string().nullish(),
				transitionsSkipped: z.array(z.string()).nullish(),
				userId: reference.nullish(),
				workflowAction: z.string().nullish(),
				workflowState: z.string().nullish(),
				workflowTransition: z.string().nullish(),
			}),
		)
		.nullish(),
	objectId: reference.nullish(),
	objectType: numeric.nullish(),
	publishedWorkflowId: z
		.looseObject({
			companyId: reference.nullish(),
			versionId: reference.nullish(),
			workflowId: reference.nullish(),
		})
		.nullish(),
});
const webhookSubscriptionsListOutput = z.looseObject({
	href: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				companyId: reference.nullish(),
				createdAt: z.string().nullish(),
				createdBy: z.json().nullish(),
				data: z.string().nullish(),
				description: z.string().nullish(),
				droppedEventCount: numeric.nullish(),
				events: z.array(z.string()).nullish(),
				externalSessionId: reference.nullish(),
				filter: z.string().nullish(),
				folderId: reference.nullish(),
				href: z.string().nullish(),
				id: reference.nullish(),
				isTransient: z.boolean().nullish(),
				modifiedAt: z.string().nullish(),
				name: z.string().nullish(),
				options: z.json().nullish(),
				projectId: reference.nullish(),
				scope: z.string().nullish(),
				url: z.string().nullish(),
				viewRef: z.string().nullish(),
			}),
		)
		.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const webhookSubscriptionsGetOutput = webhookShape;
const webhookSubscriptionsCreateOutput = webhookShape;
const webhookSubscriptionsUpdateOutput = webhookShape;
const webhookSubscriptionsPingOutput = undocumented.nullable();
const webhookSubscriptionsDeleteOutput = undocumented.nullable();
const elementsCopyFromDocumentOutput = documentElementShape;
const assembliesInsertInstanceFromDocumentOutput = undocumented.nullable();
const assembliesInsertInstancesFromDocumentOutput =
	assemblyInsertTransformedInstancesResponseShape;
const drawingsCreateFromDocumentOutput = documentElementShape;
const elementsUpdateReferencesToDocumentOutput = undocumented.nullable();
const partStudiosAddFeatureFromDocumentOutput = featureDefinitionResponseShape;
const partStudiosUpdateFeatureFromDocumentOutput =
	featureDefinitionResponseShape;
export const onshapeEndpointOutputSchemas: {
	'account.get': typeof accountGetOutput;
	'account.getSettings': typeof accountGetSettingsOutput;
	'companies.list': typeof companiesListOutput;
	'companies.get': typeof companiesGetOutput;
	'companies.listUsers': typeof companiesListUsersOutput;
	'companies.findDocuments': typeof companiesFindDocumentsOutput;
	'teams.list': typeof teamsListOutput;
	'teams.get': typeof teamsGetOutput;
	'teams.listMembers': typeof teamsListMembersOutput;
	'aliases.list': typeof aliasesListOutput;
	'aliases.get': typeof aliasesGetOutput;
	'aliases.listMembers': typeof aliasesListMembersOutput;
	'documents.list': typeof documentsListOutput;
	'documents.search': typeof documentsSearchOutput;
	'documents.get': typeof documentsGetOutput;
	'documents.getAccess': typeof documentsGetAccessOutput;
	'documents.getPermissions': typeof documentsGetPermissionsOutput;
	'documents.create': typeof documentsCreateOutput;
	'documents.createInFolder': typeof documentsCreateInFolderOutput;
	'documents.createPublic': typeof documentsCreatePublicOutput;
	'documents.update': typeof documentsUpdateOutput;
	'documents.updateNotes': typeof documentsUpdateNotesOutput;
	'documents.delete': typeof documentsDeleteOutput;
	'documents.deleteForever': typeof documentsDeleteForeverOutput;
	'documents.share': typeof documentsShareOutput;
	'documents.unshare': typeof documentsUnshareOutput;
	'documents.setPublic': typeof documentsSetPublicOutput;
	'documents.setLinkAccess': typeof documentsSetLinkAccessOutput;
	'documents.copy': typeof documentsCopyOutput;
	'documents.copyToFolder': typeof documentsCopyToFolderOutput;
	'documents.copyPublic': typeof documentsCopyPublicOutput;
	'versions.list': typeof versionsListOutput;
	'versions.get': typeof versionsGetOutput;
	'versions.create': typeof versionsCreateOutput;
	'workspaces.list': typeof workspacesListOutput;
	'workspaces.create': typeof workspacesCreateOutput;
	'workspaces.delete': typeof workspacesDeleteOutput;
	'workspaces.getHistory': typeof workspacesGetHistoryOutput;
	'workspaces.getMicroversion': typeof workspacesGetMicroversionOutput;
	'workspaces.previewMerge': typeof workspacesPreviewMergeOutput;
	'workspaces.merge': typeof workspacesMergeOutput;
	'workspaces.restore': typeof workspacesRestoreOutput;
	'elements.list': typeof elementsListOutput;
	'elements.getContents': typeof elementsGetContentsOutput;
	'elements.getUnits': typeof elementsGetUnitsOutput;
	'elements.listInsertables': typeof elementsListInsertablesOutput;
	'elements.listLatestInsertables': typeof elementsListLatestInsertablesOutput;
	'elements.copy': typeof elementsCopyOutput;
	'elements.move': typeof elementsMoveOutput;
	'elements.delete': typeof elementsDeleteOutput;
	'elements.updateReferences': typeof elementsUpdateReferencesOutput;
	'elements.updateToLatest': typeof elementsUpdateToLatestOutput;
	'elements.getConfiguration': typeof elementsGetConfigurationOutput;
	'elements.replaceConfiguration': typeof elementsReplaceConfigurationOutput;
	'elements.encodeConfiguration': typeof elementsEncodeConfigurationOutput;
	'elements.decodeConfiguration': typeof elementsDecodeConfigurationOutput;
	'elements.listFormats': typeof elementsListFormatsOutput;
	'folders.getAccess': typeof foldersGetAccessOutput;
	'folders.share': typeof foldersShareOutput;
	'folders.unshare': typeof foldersUnshareOutput;
	'assemblies.create': typeof assembliesCreateOutput;
	'assemblies.get': typeof assembliesGetOutput;
	'assemblies.getBom': typeof assembliesGetBomOutput;
	'assemblies.createBomTab': typeof assembliesCreateBomTabOutput;
	'assemblies.getBoundingBoxes': typeof assembliesGetBoundingBoxesOutput;
	'assemblies.listDisplayStates': typeof assembliesListDisplayStatesOutput;
	'assemblies.listExplodedViews': typeof assembliesListExplodedViewsOutput;
	'assemblies.listNamedPositions': typeof assembliesListNamedPositionsOutput;
	'assemblies.getMassProperties': typeof assembliesGetMassPropertiesOutput;
	'assemblies.listFeatures': typeof assembliesListFeaturesOutput;
	'assemblies.listFeatureSpecs': typeof assembliesListFeatureSpecsOutput;
	'assemblies.getShadedViews': typeof assembliesGetShadedViewsOutput;
	'assemblies.listNamedViews': typeof assembliesListNamedViewsOutput;
	'assemblies.addFeature': typeof assembliesAddFeatureOutput;
	'assemblies.updateFeature': typeof assembliesUpdateFeatureOutput;
	'assemblies.deleteFeature': typeof assembliesDeleteFeatureOutput;
	'assemblies.insertInstance': typeof assembliesInsertInstanceOutput;
	'assemblies.insertInstances': typeof assembliesInsertInstancesOutput;
	'assemblies.deleteInstance': typeof assembliesDeleteInstanceOutput;
	'assemblies.moveInstances': typeof assembliesMoveInstancesOutput;
	'assemblies.modify': typeof assembliesModifyOutput;
	'assemblies.setDesignators': typeof assembliesSetDesignatorsOutput;
	'assemblies.getMateValues': typeof assembliesGetMateValuesOutput;
	'assemblies.setMateValues': typeof assembliesSetMateValuesOutput;
	'assemblies.exportGltf': typeof assembliesExportGltfOutput;
	'assemblies.exportObj': typeof assembliesExportObjOutput;
	'assemblies.exportStep': typeof assembliesExportStepOutput;
	'assemblies.export': typeof assembliesExportOutput;
	'partStudios.create': typeof partStudiosCreateOutput;
	'partStudios.listFeatures': typeof partStudiosListFeaturesOutput;
	'partStudios.listFeatureSpecs': typeof partStudiosListFeatureSpecsOutput;
	'partStudios.addFeature': typeof partStudiosAddFeatureOutput;
	'partStudios.updateFeature': typeof partStudiosUpdateFeatureOutput;
	'partStudios.updateFeatures': typeof partStudiosUpdateFeaturesOutput;
	'partStudios.deleteFeature': typeof partStudiosDeleteFeatureOutput;
	'partStudios.setRollback': typeof partStudiosSetRollbackOutput;
	'partStudios.evaluateFeatureScript': typeof partStudiosEvaluateFeatureScriptOutput;
	'partStudios.getFeatureScript': typeof partStudiosGetFeatureScriptOutput;
	'partStudios.getTable': typeof partStudiosGetTableOutput;
	'partStudios.compare': typeof partStudiosCompareOutput;
	'partStudios.translateIds': typeof partStudiosTranslateIdsOutput;
	'partStudios.getBodyDetails': typeof partStudiosGetBodyDetailsOutput;
	'partStudios.getBoundingBoxes': typeof partStudiosGetBoundingBoxesOutput;
	'partStudios.getMassProperties': typeof partStudiosGetMassPropertiesOutput;
	'partStudios.listTessellatedEdges': typeof partStudiosListTessellatedEdgesOutput;
	'partStudios.listTessellatedFaces': typeof partStudiosListTessellatedFacesOutput;
	'partStudios.getShadedViews': typeof partStudiosGetShadedViewsOutput;
	'parts.getBodyDetails': typeof partsGetBodyDetailsOutput;
	'parts.getBoundingBoxes': typeof partsGetBoundingBoxesOutput;
	'parts.getMassProperties': typeof partsGetMassPropertiesOutput;
	'parts.listTessellatedEdges': typeof partsListTessellatedEdgesOutput;
	'parts.listTessellatedFaces': typeof partsListTessellatedFacesOutput;
	'parts.getShadedViews': typeof partsGetShadedViewsOutput;
	'partStudios.listNamedViews': typeof partStudiosListNamedViewsOutput;
	'partStudios.exportGltf': typeof partStudiosExportGltfOutput;
	'partStudios.exportObj': typeof partStudiosExportObjOutput;
	'partStudios.exportStep': typeof partStudiosExportStepOutput;
	'partStudios.export': typeof partStudiosExportOutput;
	'parts.list': typeof partsListOutput;
	'parts.listInElement': typeof partsListInElementOutput;
	'parts.getBendTable': typeof partsGetBendTableOutput;
	'sketches.list': typeof sketchesListOutput;
	'sketches.getBoundingBoxes': typeof sketchesGetBoundingBoxesOutput;
	'sketches.listTessellatedEntities': typeof sketchesListTessellatedEntitiesOutput;
	'drawings.create': typeof drawingsCreateOutput;
	'drawings.modify': typeof drawingsModifyOutput;
	'drawings.getModification': typeof drawingsGetModificationOutput;
	'drawings.listViews': typeof drawingsListViewsOutput;
	'drawings.getViewGeometry': typeof drawingsGetViewGeometryOutput;
	'drawings.listFormats': typeof drawingsListFormatsOutput;
	'drawings.export': typeof drawingsExportOutput;
	'featureStudios.create': typeof featureStudiosCreateOutput;
	'featureStudios.get': typeof featureStudiosGetOutput;
	'featureStudios.listFeatureSpecs': typeof featureStudiosListFeatureSpecsOutput;
	'featureStudios.replace': typeof featureStudiosReplaceOutput;
	'files.setUnits': typeof filesSetUnitsOutput;
	'files.export': typeof filesExportOutput;
	'translations.list': typeof translationsListOutput;
	'translations.get': typeof translationsGetOutput;
	'translations.listFormats': typeof translationsListFormatsOutput;
	'translations.delete': typeof translationsDeleteOutput;
	'exportRules.getOptions': typeof exportRulesGetOptionsOutput;
	'variables.createStudio': typeof variablesCreateStudioOutput;
	'variables.list': typeof variablesListOutput;
	'variables.replaceAll': typeof variablesReplaceAllOutput;
	'variables.listReferences': typeof variablesListReferencesOutput;
	'variables.replaceReferences': typeof variablesReplaceReferencesOutput;
	'variables.getScope': typeof variablesGetScopeOutput;
	'variables.setScope': typeof variablesSetScopeOutput;
	'materials.list': typeof materialsListOutput;
	'metadata.getDocument': typeof metadataGetDocumentOutput;
	'metadata.listElements': typeof metadataListElementsOutput;
	'metadata.getElement': typeof metadataGetElementOutput;
	'metadata.listParts': typeof metadataListPartsOutput;
	'metadata.getPart': typeof metadataGetPartOutput;
	'metadata.updateDocument': typeof metadataUpdateDocumentOutput;
	'metadata.updateElement': typeof metadataUpdateElementOutput;
	'metadata.updatePart': typeof metadataUpdatePartOutput;
	'metadata.listProperties': typeof metadataListPropertiesOutput;
	'standardContent.list': typeof standardContentListOutput;
	'standardContent.listParameters': typeof standardContentListParametersOutput;
	'standardContent.getMetadata': typeof standardContentGetMetadataOutput;
	'standardContent.updateMetadata': typeof standardContentUpdateMetadataOutput;
	'standardContent.setPartNumbers': typeof standardContentSetPartNumbersOutput;
	'partNumbers.next': typeof partNumbersNextOutput;
	'parts.whereUsed': typeof partsWhereUsedOutput;
	'tableTemplates.listForCompany': typeof tableTemplatesListForCompanyOutput;
	'tableTemplates.listForDocument': typeof tableTemplatesListForDocumentOutput;
	'tableTemplates.get': typeof tableTemplatesGetOutput;
	'tableTemplates.create': typeof tableTemplatesCreateOutput;
	'tableTemplates.delete': typeof tableTemplatesDeleteOutput;
	'thumbnails.getForDocument': typeof thumbnailsGetForDocumentOutput;
	'thumbnails.getForVersion': typeof thumbnailsGetForVersionOutput;
	'thumbnails.getForWorkspace': typeof thumbnailsGetForWorkspaceOutput;
	'thumbnails.getForElement': typeof thumbnailsGetForElementOutput;
	'comments.list': typeof commentsListOutput;
	'comments.get': typeof commentsGetOutput;
	'comments.create': typeof commentsCreateOutput;
	'comments.update': typeof commentsUpdateOutput;
	'comments.resolve': typeof commentsResolveOutput;
	'comments.reopen': typeof commentsReopenOutput;
	'comments.delete': typeof commentsDeleteOutput;
	'comments.deleteAttachments': typeof commentsDeleteAttachmentsOutput;
	'releases.get': typeof releasesGetOutput;
	'releases.create': typeof releasesCreateOutput;
	'releases.createObsoletion': typeof releasesCreateObsoletionOutput;
	'releases.update': typeof releasesUpdateOutput;
	'releases.addItems': typeof releasesAddItemsOutput;
	'releases.removeItems': typeof releasesRemoveItemsOutput;
	'releases.transition': typeof releasesTransitionOutput;
	'revisions.list': typeof revisionsListOutput;
	'revisions.getByPartNumber': typeof revisionsGetByPartNumberOutput;
	'revisions.getLatest': typeof revisionsGetLatestOutput;
	'revisions.listForPartNumber': typeof revisionsListForPartNumberOutput;
	'revisions.listForElement': typeof revisionsListForElementOutput;
	'revisions.listForPart': typeof revisionsListForPartOutput;
	'revisions.listForDocument': typeof revisionsListForDocumentOutput;
	'revisions.listForVersion': typeof revisionsListForVersionOutput;
	'items.list': typeof itemsListOutput;
	'items.get': typeof itemsGetOutput;
	'items.create': typeof itemsCreateOutput;
	'items.update': typeof itemsUpdateOutput;
	'items.setState': typeof itemsSetStateOutput;
	'items.delete': typeof itemsDeleteOutput;
	'publications.create': typeof publicationsCreateOutput;
	'publications.update': typeof publicationsUpdateOutput;
	'publications.listItems': typeof publicationsListItemsOutput;
	'publications.addItems': typeof publicationsAddItemsOutput;
	'publications.removeItem': typeof publicationsRemoveItemOutput;
	'publications.delete': typeof publicationsDeleteOutput;
	'tasks.list': typeof tasksListOutput;
	'tasks.get': typeof tasksGetOutput;
	'tasks.create': typeof tasksCreateOutput;
	'tasks.update': typeof tasksUpdateOutput;
	'tasks.transition': typeof tasksTransitionOutput;
	'workflows.getActive': typeof workflowsGetActiveOutput;
	'workflows.listApprovers': typeof workflowsListApproversOutput;
	'workflows.listObjects': typeof workflowsListObjectsOutput;
	'workflows.getObject': typeof workflowsGetObjectOutput;
	'workflows.getAuditLog': typeof workflowsGetAuditLogOutput;
	'webhookSubscriptions.list': typeof webhookSubscriptionsListOutput;
	'webhookSubscriptions.get': typeof webhookSubscriptionsGetOutput;
	'webhookSubscriptions.create': typeof webhookSubscriptionsCreateOutput;
	'webhookSubscriptions.update': typeof webhookSubscriptionsUpdateOutput;
	'webhookSubscriptions.ping': typeof webhookSubscriptionsPingOutput;
	'webhookSubscriptions.delete': typeof webhookSubscriptionsDeleteOutput;
	'elements.copyFromDocument': typeof elementsCopyFromDocumentOutput;
	'assemblies.insertInstanceFromDocument': typeof assembliesInsertInstanceFromDocumentOutput;
	'assemblies.insertInstancesFromDocument': typeof assembliesInsertInstancesFromDocumentOutput;
	'drawings.createFromDocument': typeof drawingsCreateFromDocumentOutput;
	'elements.updateReferencesToDocument': typeof elementsUpdateReferencesToDocumentOutput;
	'partStudios.addFeatureFromDocument': typeof partStudiosAddFeatureFromDocumentOutput;
	'partStudios.updateFeatureFromDocument': typeof partStudiosUpdateFeatureFromDocumentOutput;
} = {
	'account.get': accountGetOutput,
	'account.getSettings': accountGetSettingsOutput,
	'companies.list': companiesListOutput,
	'companies.get': companiesGetOutput,
	'companies.listUsers': companiesListUsersOutput,
	'companies.findDocuments': companiesFindDocumentsOutput,
	'teams.list': teamsListOutput,
	'teams.get': teamsGetOutput,
	'teams.listMembers': teamsListMembersOutput,
	'aliases.list': aliasesListOutput,
	'aliases.get': aliasesGetOutput,
	'aliases.listMembers': aliasesListMembersOutput,
	'documents.list': documentsListOutput,
	'documents.search': documentsSearchOutput,
	'documents.get': documentsGetOutput,
	'documents.getAccess': documentsGetAccessOutput,
	'documents.getPermissions': documentsGetPermissionsOutput,
	'documents.create': documentsCreateOutput,
	'documents.createInFolder': documentsCreateInFolderOutput,
	'documents.createPublic': documentsCreatePublicOutput,
	'documents.update': documentsUpdateOutput,
	'documents.updateNotes': documentsUpdateNotesOutput,
	'documents.delete': documentsDeleteOutput,
	'documents.deleteForever': documentsDeleteForeverOutput,
	'documents.share': documentsShareOutput,
	'documents.unshare': documentsUnshareOutput,
	'documents.setPublic': documentsSetPublicOutput,
	'documents.setLinkAccess': documentsSetLinkAccessOutput,
	'documents.copy': documentsCopyOutput,
	'documents.copyToFolder': documentsCopyToFolderOutput,
	'documents.copyPublic': documentsCopyPublicOutput,
	'versions.list': versionsListOutput,
	'versions.get': versionsGetOutput,
	'versions.create': versionsCreateOutput,
	'workspaces.list': workspacesListOutput,
	'workspaces.create': workspacesCreateOutput,
	'workspaces.delete': workspacesDeleteOutput,
	'workspaces.getHistory': workspacesGetHistoryOutput,
	'workspaces.getMicroversion': workspacesGetMicroversionOutput,
	'workspaces.previewMerge': workspacesPreviewMergeOutput,
	'workspaces.merge': workspacesMergeOutput,
	'workspaces.restore': workspacesRestoreOutput,
	'elements.list': elementsListOutput,
	'elements.getContents': elementsGetContentsOutput,
	'elements.getUnits': elementsGetUnitsOutput,
	'elements.listInsertables': elementsListInsertablesOutput,
	'elements.listLatestInsertables': elementsListLatestInsertablesOutput,
	'elements.copy': elementsCopyOutput,
	'elements.move': elementsMoveOutput,
	'elements.delete': elementsDeleteOutput,
	'elements.updateReferences': elementsUpdateReferencesOutput,
	'elements.updateToLatest': elementsUpdateToLatestOutput,
	'elements.getConfiguration': elementsGetConfigurationOutput,
	'elements.replaceConfiguration': elementsReplaceConfigurationOutput,
	'elements.encodeConfiguration': elementsEncodeConfigurationOutput,
	'elements.decodeConfiguration': elementsDecodeConfigurationOutput,
	'elements.listFormats': elementsListFormatsOutput,
	'folders.getAccess': foldersGetAccessOutput,
	'folders.share': foldersShareOutput,
	'folders.unshare': foldersUnshareOutput,
	'assemblies.create': assembliesCreateOutput,
	'assemblies.get': assembliesGetOutput,
	'assemblies.getBom': assembliesGetBomOutput,
	'assemblies.createBomTab': assembliesCreateBomTabOutput,
	'assemblies.getBoundingBoxes': assembliesGetBoundingBoxesOutput,
	'assemblies.listDisplayStates': assembliesListDisplayStatesOutput,
	'assemblies.listExplodedViews': assembliesListExplodedViewsOutput,
	'assemblies.listNamedPositions': assembliesListNamedPositionsOutput,
	'assemblies.getMassProperties': assembliesGetMassPropertiesOutput,
	'assemblies.listFeatures': assembliesListFeaturesOutput,
	'assemblies.listFeatureSpecs': assembliesListFeatureSpecsOutput,
	'assemblies.getShadedViews': assembliesGetShadedViewsOutput,
	'assemblies.listNamedViews': assembliesListNamedViewsOutput,
	'assemblies.addFeature': assembliesAddFeatureOutput,
	'assemblies.updateFeature': assembliesUpdateFeatureOutput,
	'assemblies.deleteFeature': assembliesDeleteFeatureOutput,
	'assemblies.insertInstance': assembliesInsertInstanceOutput,
	'assemblies.insertInstances': assembliesInsertInstancesOutput,
	'assemblies.deleteInstance': assembliesDeleteInstanceOutput,
	'assemblies.moveInstances': assembliesMoveInstancesOutput,
	'assemblies.modify': assembliesModifyOutput,
	'assemblies.setDesignators': assembliesSetDesignatorsOutput,
	'assemblies.getMateValues': assembliesGetMateValuesOutput,
	'assemblies.setMateValues': assembliesSetMateValuesOutput,
	'assemblies.exportGltf': assembliesExportGltfOutput,
	'assemblies.exportObj': assembliesExportObjOutput,
	'assemblies.exportStep': assembliesExportStepOutput,
	'assemblies.export': assembliesExportOutput,
	'partStudios.create': partStudiosCreateOutput,
	'partStudios.listFeatures': partStudiosListFeaturesOutput,
	'partStudios.listFeatureSpecs': partStudiosListFeatureSpecsOutput,
	'partStudios.addFeature': partStudiosAddFeatureOutput,
	'partStudios.updateFeature': partStudiosUpdateFeatureOutput,
	'partStudios.updateFeatures': partStudiosUpdateFeaturesOutput,
	'partStudios.deleteFeature': partStudiosDeleteFeatureOutput,
	'partStudios.setRollback': partStudiosSetRollbackOutput,
	'partStudios.evaluateFeatureScript': partStudiosEvaluateFeatureScriptOutput,
	'partStudios.getFeatureScript': partStudiosGetFeatureScriptOutput,
	'partStudios.getTable': partStudiosGetTableOutput,
	'partStudios.compare': partStudiosCompareOutput,
	'partStudios.translateIds': partStudiosTranslateIdsOutput,
	'partStudios.getBodyDetails': partStudiosGetBodyDetailsOutput,
	'partStudios.getBoundingBoxes': partStudiosGetBoundingBoxesOutput,
	'partStudios.getMassProperties': partStudiosGetMassPropertiesOutput,
	'partStudios.listTessellatedEdges': partStudiosListTessellatedEdgesOutput,
	'partStudios.listTessellatedFaces': partStudiosListTessellatedFacesOutput,
	'partStudios.getShadedViews': partStudiosGetShadedViewsOutput,
	'parts.getBodyDetails': partsGetBodyDetailsOutput,
	'parts.getBoundingBoxes': partsGetBoundingBoxesOutput,
	'parts.getMassProperties': partsGetMassPropertiesOutput,
	'parts.listTessellatedEdges': partsListTessellatedEdgesOutput,
	'parts.listTessellatedFaces': partsListTessellatedFacesOutput,
	'parts.getShadedViews': partsGetShadedViewsOutput,
	'partStudios.listNamedViews': partStudiosListNamedViewsOutput,
	'partStudios.exportGltf': partStudiosExportGltfOutput,
	'partStudios.exportObj': partStudiosExportObjOutput,
	'partStudios.exportStep': partStudiosExportStepOutput,
	'partStudios.export': partStudiosExportOutput,
	'parts.list': partsListOutput,
	'parts.listInElement': partsListInElementOutput,
	'parts.getBendTable': partsGetBendTableOutput,
	'sketches.list': sketchesListOutput,
	'sketches.getBoundingBoxes': sketchesGetBoundingBoxesOutput,
	'sketches.listTessellatedEntities': sketchesListTessellatedEntitiesOutput,
	'drawings.create': drawingsCreateOutput,
	'drawings.modify': drawingsModifyOutput,
	'drawings.getModification': drawingsGetModificationOutput,
	'drawings.listViews': drawingsListViewsOutput,
	'drawings.getViewGeometry': drawingsGetViewGeometryOutput,
	'drawings.listFormats': drawingsListFormatsOutput,
	'drawings.export': drawingsExportOutput,
	'featureStudios.create': featureStudiosCreateOutput,
	'featureStudios.get': featureStudiosGetOutput,
	'featureStudios.listFeatureSpecs': featureStudiosListFeatureSpecsOutput,
	'featureStudios.replace': featureStudiosReplaceOutput,
	'files.setUnits': filesSetUnitsOutput,
	'files.export': filesExportOutput,
	'translations.list': translationsListOutput,
	'translations.get': translationsGetOutput,
	'translations.listFormats': translationsListFormatsOutput,
	'translations.delete': translationsDeleteOutput,
	'exportRules.getOptions': exportRulesGetOptionsOutput,
	'variables.createStudio': variablesCreateStudioOutput,
	'variables.list': variablesListOutput,
	'variables.replaceAll': variablesReplaceAllOutput,
	'variables.listReferences': variablesListReferencesOutput,
	'variables.replaceReferences': variablesReplaceReferencesOutput,
	'variables.getScope': variablesGetScopeOutput,
	'variables.setScope': variablesSetScopeOutput,
	'materials.list': materialsListOutput,
	'metadata.getDocument': metadataGetDocumentOutput,
	'metadata.listElements': metadataListElementsOutput,
	'metadata.getElement': metadataGetElementOutput,
	'metadata.listParts': metadataListPartsOutput,
	'metadata.getPart': metadataGetPartOutput,
	'metadata.updateDocument': metadataUpdateDocumentOutput,
	'metadata.updateElement': metadataUpdateElementOutput,
	'metadata.updatePart': metadataUpdatePartOutput,
	'metadata.listProperties': metadataListPropertiesOutput,
	'standardContent.list': standardContentListOutput,
	'standardContent.listParameters': standardContentListParametersOutput,
	'standardContent.getMetadata': standardContentGetMetadataOutput,
	'standardContent.updateMetadata': standardContentUpdateMetadataOutput,
	'standardContent.setPartNumbers': standardContentSetPartNumbersOutput,
	'partNumbers.next': partNumbersNextOutput,
	'parts.whereUsed': partsWhereUsedOutput,
	'tableTemplates.listForCompany': tableTemplatesListForCompanyOutput,
	'tableTemplates.listForDocument': tableTemplatesListForDocumentOutput,
	'tableTemplates.get': tableTemplatesGetOutput,
	'tableTemplates.create': tableTemplatesCreateOutput,
	'tableTemplates.delete': tableTemplatesDeleteOutput,
	'thumbnails.getForDocument': thumbnailsGetForDocumentOutput,
	'thumbnails.getForVersion': thumbnailsGetForVersionOutput,
	'thumbnails.getForWorkspace': thumbnailsGetForWorkspaceOutput,
	'thumbnails.getForElement': thumbnailsGetForElementOutput,
	'comments.list': commentsListOutput,
	'comments.get': commentsGetOutput,
	'comments.create': commentsCreateOutput,
	'comments.update': commentsUpdateOutput,
	'comments.resolve': commentsResolveOutput,
	'comments.reopen': commentsReopenOutput,
	'comments.delete': commentsDeleteOutput,
	'comments.deleteAttachments': commentsDeleteAttachmentsOutput,
	'releases.get': releasesGetOutput,
	'releases.create': releasesCreateOutput,
	'releases.createObsoletion': releasesCreateObsoletionOutput,
	'releases.update': releasesUpdateOutput,
	'releases.addItems': releasesAddItemsOutput,
	'releases.removeItems': releasesRemoveItemsOutput,
	'releases.transition': releasesTransitionOutput,
	'revisions.list': revisionsListOutput,
	'revisions.getByPartNumber': revisionsGetByPartNumberOutput,
	'revisions.getLatest': revisionsGetLatestOutput,
	'revisions.listForPartNumber': revisionsListForPartNumberOutput,
	'revisions.listForElement': revisionsListForElementOutput,
	'revisions.listForPart': revisionsListForPartOutput,
	'revisions.listForDocument': revisionsListForDocumentOutput,
	'revisions.listForVersion': revisionsListForVersionOutput,
	'items.list': itemsListOutput,
	'items.get': itemsGetOutput,
	'items.create': itemsCreateOutput,
	'items.update': itemsUpdateOutput,
	'items.setState': itemsSetStateOutput,
	'items.delete': itemsDeleteOutput,
	'publications.create': publicationsCreateOutput,
	'publications.update': publicationsUpdateOutput,
	'publications.listItems': publicationsListItemsOutput,
	'publications.addItems': publicationsAddItemsOutput,
	'publications.removeItem': publicationsRemoveItemOutput,
	'publications.delete': publicationsDeleteOutput,
	'tasks.list': tasksListOutput,
	'tasks.get': tasksGetOutput,
	'tasks.create': tasksCreateOutput,
	'tasks.update': tasksUpdateOutput,
	'tasks.transition': tasksTransitionOutput,
	'workflows.getActive': workflowsGetActiveOutput,
	'workflows.listApprovers': workflowsListApproversOutput,
	'workflows.listObjects': workflowsListObjectsOutput,
	'workflows.getObject': workflowsGetObjectOutput,
	'workflows.getAuditLog': workflowsGetAuditLogOutput,
	'webhookSubscriptions.list': webhookSubscriptionsListOutput,
	'webhookSubscriptions.get': webhookSubscriptionsGetOutput,
	'webhookSubscriptions.create': webhookSubscriptionsCreateOutput,
	'webhookSubscriptions.update': webhookSubscriptionsUpdateOutput,
	'webhookSubscriptions.ping': webhookSubscriptionsPingOutput,
	'webhookSubscriptions.delete': webhookSubscriptionsDeleteOutput,
	'elements.copyFromDocument': elementsCopyFromDocumentOutput,
	'assemblies.insertInstanceFromDocument':
		assembliesInsertInstanceFromDocumentOutput,
	'assemblies.insertInstancesFromDocument':
		assembliesInsertInstancesFromDocumentOutput,
	'drawings.createFromDocument': drawingsCreateFromDocumentOutput,
	'elements.updateReferencesToDocument':
		elementsUpdateReferencesToDocumentOutput,
	'partStudios.addFeatureFromDocument': partStudiosAddFeatureFromDocumentOutput,
	'partStudios.updateFeatureFromDocument':
		partStudiosUpdateFeatureFromDocumentOutput,
};
