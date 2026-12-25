import { z } from 'zod';

// The API leaves these parts open, so they are passed on unchecked.
const open = z.unknown();
const OrgStudyIdInfo = z.looseObject({
	id: z.string().nullish(),
	type: z.string().nullish(),
	link: z.string().nullish(),
});
const SecondaryIdInfo = z.looseObject({
	id: z.string().nullish(),
	type: z.string().nullish(),
	domain: z.string().nullish(),
	link: z.string().nullish(),
});
const Organization = z.looseObject({
	fullName: z.string().nullish(),
	class: z.string().nullish(),
});
const IdentificationModule = z.looseObject({
	nctId: z.string().nullish(),
	nctIdAliases: z.string().array().nullish(),
	orgStudyIdInfo: OrgStudyIdInfo.nullish(),
	secondaryIdInfos: SecondaryIdInfo.array().nullish(),
	briefTitle: z.string().nullish(),
	officialTitle: z.string().nullish(),
	acronym: z.string().nullish(),
	organization: Organization.nullish(),
});
const ExpandedAccessInfo = z.looseObject({
	hasExpandedAccess: z.boolean().nullish(),
	nctId: z.string().nullish(),
	statusForNctId: z.string().nullish(),
});
const PartialDateStruct = z.looseObject({
	date: z.string().nullish(),
	type: z.string().nullish(),
});
const StatusModule = z.looseObject({
	statusVerifiedDate: z.string().nullish(),
	overallStatus: z.string().nullish(),
	lastKnownStatus: z.string().nullish(),
	delayedPosting: z.boolean().nullish(),
	whyStopped: z.string().nullish(),
	expandedAccessInfo: ExpandedAccessInfo.nullish(),
	startDateStruct: PartialDateStruct.nullish(),
	primaryCompletionDateStruct: PartialDateStruct.nullish(),
	completionDateStruct: PartialDateStruct.nullish(),
	studyFirstSubmitDate: z.string().nullish(),
	studyFirstSubmitQcDate: z.string().nullish(),
	studyFirstPostDateStruct: PartialDateStruct.nullish(),
	resultsWaived: z.boolean().nullish(),
	resultsFirstSubmitDate: z.string().nullish(),
	resultsFirstSubmitQcDate: z.string().nullish(),
	resultsFirstPostDateStruct: PartialDateStruct.nullish(),
	dispFirstSubmitDate: z.string().nullish(),
	dispFirstSubmitQcDate: z.string().nullish(),
	dispFirstPostDateStruct: PartialDateStruct.nullish(),
	lastUpdateSubmitDate: z.string().nullish(),
	lastUpdatePostDateStruct: PartialDateStruct.nullish(),
});
const ResponsibleParty = z.looseObject({
	type: z.string().nullish(),
	investigatorFullName: z.string().nullish(),
	investigatorTitle: z.string().nullish(),
	investigatorAffiliation: z.string().nullish(),
	oldNameTitle: z.string().nullish(),
	oldOrganization: z.string().nullish(),
});
const Sponsor = z.looseObject({
	name: z.string().nullish(),
	class: z.string().nullish(),
});
const SponsorCollaboratorsModule = z.looseObject({
	responsibleParty: ResponsibleParty.nullish(),
	leadSponsor: Sponsor.nullish(),
	collaborators: Sponsor.array().nullish(),
});
const OversightModule = z.looseObject({
	oversightHasDmc: z.boolean().nullish(),
	isFdaRegulatedDrug: z.boolean().nullish(),
	isFdaRegulatedDevice: z.boolean().nullish(),
	isUnapprovedDevice: z.boolean().nullish(),
	isPpsd: z.boolean().nullish(),
	isUsExport: z.boolean().nullish(),
	fdaaa801Violation: z.boolean().nullish(),
});
const DescriptionModule = z.looseObject({
	briefSummary: z.string().nullish(),
	detailedDescription: z.string().nullish(),
});
const ConditionsModule = z.looseObject({
	conditions: z.string().array().nullish(),
	keywords: z.string().array().nullish(),
});
const ExpandedAccessTypes = z.looseObject({
	individual: z.boolean().nullish(),
	intermediate: z.boolean().nullish(),
	treatment: z.boolean().nullish(),
});
const MaskingBlock = z.looseObject({
	masking: z.string().nullish(),
	maskingDescription: z.string().nullish(),
	whoMasked: z.string().array().nullish(),
});
const DesignInfo = z.looseObject({
	allocation: z.string().nullish(),
	interventionModel: z.string().nullish(),
	interventionModelDescription: z.string().nullish(),
	primaryPurpose: z.string().nullish(),
	observationalModel: z.string().nullish(),
	timePerspective: z.string().nullish(),
	maskingInfo: MaskingBlock.nullish(),
});
const BioSpec = z.looseObject({
	retention: z.string().nullish(),
	description: z.string().nullish(),
});
const EnrollmentInfo = z.looseObject({
	count: z.number().nullish(),
	type: z.string().nullish(),
});
const DesignModule = z.looseObject({
	studyType: z.string().nullish(),
	nPtrsToThisExpAccNctId: z.number().nullish(),
	expandedAccessTypes: ExpandedAccessTypes.nullish(),
	patientRegistry: z.boolean().nullish(),
	targetDuration: z.string().nullish(),
	phases: z.string().array().nullish(),
	designInfo: DesignInfo.nullish(),
	bioSpec: BioSpec.nullish(),
	enrollmentInfo: EnrollmentInfo.nullish(),
});
const ArmGroup = z.looseObject({
	label: z.string().nullish(),
	type: z.string().nullish(),
	description: z.string().nullish(),
	interventionNames: z.string().array().nullish(),
});
const Intervention = z.looseObject({
	type: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	armGroupLabels: z.string().array().nullish(),
	otherNames: z.string().array().nullish(),
});
const ArmsInterventionsModule = z.looseObject({
	armGroups: ArmGroup.array().nullish(),
	interventions: Intervention.array().nullish(),
});
const Outcome = z.looseObject({
	measure: z.string().nullish(),
	description: z.string().nullish(),
	timeFrame: z.string().nullish(),
});
const OutcomesModule = z.looseObject({
	primaryOutcomes: Outcome.array().nullish(),
	secondaryOutcomes: Outcome.array().nullish(),
	otherOutcomes: Outcome.array().nullish(),
});
const EligibilityModule = z.looseObject({
	eligibilityCriteria: z.string().nullish(),
	healthyVolunteers: z.boolean().nullish(),
	sex: z.string().nullish(),
	genderBased: z.boolean().nullish(),
	genderDescription: z.string().nullish(),
	minimumAge: z.string().nullish(),
	maximumAge: z.string().nullish(),
	stdAges: z.string().array().nullish(),
	studyPopulation: z.string().nullish(),
	samplingMethod: z.string().nullish(),
});
const Contact = z.looseObject({
	name: z.string().nullish(),
	role: z.string().nullish(),
	phone: z.string().nullish(),
	phoneExt: z.string().nullish(),
	email: z.string().nullish(),
});
const Official = z.looseObject({
	name: z.string().nullish(),
	affiliation: z.string().nullish(),
	role: z.string().nullish(),
});
const GeoPoint = z.looseObject({
	lat: z.number().nullish(),
	lon: z.number().nullish(),
});
const Location = z.looseObject({
	facility: z.string().nullish(),
	status: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip: z.string().nullish(),
	country: z.string().nullish(),
	contacts: Contact.array().nullish(),
	geoPoint: GeoPoint.nullish(),
});
const ContactsLocationsModule = z.looseObject({
	centralContacts: Contact.array().nullish(),
	overallOfficials: Official.array().nullish(),
	locations: Location.array().nullish(),
});
const Retraction = z.looseObject({
	pmid: z.string().nullish(),
	source: z.string().nullish(),
});
const Reference = z.looseObject({
	pmid: z.string().nullish(),
	type: z.string().nullish(),
	citation: z.string().nullish(),
	retractions: Retraction.array().nullish(),
});
const SeeAlsoLink = z.looseObject({
	label: z.string().nullish(),
	url: z.string().nullish(),
});
const AvailIpd = z.looseObject({
	id: z.string().nullish(),
	type: z.string().nullish(),
	url: z.string().nullish(),
	comment: z.string().nullish(),
});
const ReferencesModule = z.looseObject({
	references: Reference.array().nullish(),
	seeAlsoLinks: SeeAlsoLink.array().nullish(),
	availIpds: AvailIpd.array().nullish(),
});
const IpdSharingStatementModule = z.looseObject({
	ipdSharing: z.string().nullish(),
	description: z.string().nullish(),
	infoTypes: z.string().array().nullish(),
	timeFrame: z.string().nullish(),
	accessCriteria: z.string().nullish(),
	url: z.string().nullish(),
});
const ProtocolSection = z.looseObject({
	identificationModule: IdentificationModule.nullish(),
	statusModule: StatusModule.nullish(),
	sponsorCollaboratorsModule: SponsorCollaboratorsModule.nullish(),
	oversightModule: OversightModule.nullish(),
	descriptionModule: DescriptionModule.nullish(),
	conditionsModule: ConditionsModule.nullish(),
	designModule: DesignModule.nullish(),
	armsInterventionsModule: ArmsInterventionsModule.nullish(),
	outcomesModule: OutcomesModule.nullish(),
	eligibilityModule: EligibilityModule.nullish(),
	contactsLocationsModule: ContactsLocationsModule.nullish(),
	referencesModule: ReferencesModule.nullish(),
	ipdSharingStatementModule: IpdSharingStatementModule.nullish(),
});
const FlowGroup = z.looseObject({
	id: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
});
const FlowStats = z.looseObject({
	groupId: z.string().nullish(),
	comment: z.string().nullish(),
	numSubjects: z.string().nullish(),
	numUnits: z.string().nullish(),
});
const FlowMilestone = z.looseObject({
	type: z.string().nullish(),
	comment: z.string().nullish(),
	achievements: FlowStats.array().nullish(),
});
const DropWithdraw = z.looseObject({
	type: z.string().nullish(),
	comment: z.string().nullish(),
	reasons: FlowStats.array().nullish(),
});
const FlowPeriod = z.looseObject({
	title: z.string().nullish(),
	milestones: FlowMilestone.array().nullish(),
	dropWithdraws: DropWithdraw.array().nullish(),
});
const ParticipantFlowModule = z.looseObject({
	preAssignmentDetails: z.string().nullish(),
	recruitmentDetails: z.string().nullish(),
	typeUnitsAnalyzed: z.string().nullish(),
	groups: FlowGroup.array().nullish(),
	periods: FlowPeriod.array().nullish(),
});
const DenomCount = z.looseObject({
	groupId: z.string().nullish(),
	value: z.string().nullish(),
});
const Denom = z.looseObject({
	units: z.string().nullish(),
	counts: DenomCount.array().nullish(),
});
const Measurement = z.looseObject({
	groupId: z.string().nullish(),
	value: z.string().nullish(),
	spread: z.string().nullish(),
	lowerLimit: z.string().nullish(),
	upperLimit: z.string().nullish(),
	comment: z.string().nullish(),
});
const MeasureCategory = z.looseObject({
	title: z.string().nullish(),
	measurements: Measurement.array().nullish(),
});
const MeasureClass = z.looseObject({
	title: z.string().nullish(),
	denoms: Denom.array().nullish(),
	categories: MeasureCategory.array().nullish(),
});
const BaselineMeasure = z.looseObject({
	title: z.string().nullish(),
	description: z.string().nullish(),
	populationDescription: z.string().nullish(),
	paramType: z.string().nullish(),
	dispersionType: z.string().nullish(),
	unitOfMeasure: z.string().nullish(),
	calculatePct: z.boolean().nullish(),
	denomUnitsSelected: z.string().nullish(),
	denoms: Denom.array().nullish(),
	classes: MeasureClass.array().nullish(),
});
const BaselineCharacteristicsModule = z.looseObject({
	populationDescription: z.string().nullish(),
	typeUnitsAnalyzed: z.string().nullish(),
	groups: FlowGroup.array().nullish(),
	denoms: Denom.array().nullish(),
	measures: BaselineMeasure.array().nullish(),
});
const MeasureAnalysis = z.looseObject({
	paramType: z.string().nullish(),
	paramValue: z.string().nullish(),
	dispersionType: z.string().nullish(),
	dispersionValue: z.string().nullish(),
	statisticalMethod: z.string().nullish(),
	statisticalComment: z.string().nullish(),
	pValue: z.string().nullish(),
	pValueComment: z.string().nullish(),
	ciNumSides: z.string().nullish(),
	ciPctValue: z.string().nullish(),
	ciLowerLimit: z.string().nullish(),
	ciUpperLimit: z.string().nullish(),
	ciLowerLimitComment: z.string().nullish(),
	ciUpperLimitComment: z.string().nullish(),
	estimateComment: z.string().nullish(),
	testedNonInferiority: z.boolean().nullish(),
	nonInferiorityType: z.string().nullish(),
	nonInferiorityComment: z.string().nullish(),
	otherAnalysisDescription: z.string().nullish(),
	groupDescription: z.string().nullish(),
	groupIds: z.string().array().nullish(),
});
const OutcomeMeasure = z.looseObject({
	type: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	populationDescription: z.string().nullish(),
	reportingStatus: z.string().nullish(),
	anticipatedPostingDate: z.string().nullish(),
	paramType: z.string().nullish(),
	dispersionType: z.string().nullish(),
	unitOfMeasure: z.string().nullish(),
	calculatePct: z.boolean().nullish(),
	timeFrame: z.string().nullish(),
	typeUnitsAnalyzed: z.string().nullish(),
	denomUnitsSelected: z.string().nullish(),
	groups: FlowGroup.array().nullish(),
	denoms: Denom.array().nullish(),
	classes: MeasureClass.array().nullish(),
	analyses: MeasureAnalysis.array().nullish(),
});
const OutcomeMeasuresModule = z.looseObject({
	outcomeMeasures: OutcomeMeasure.array().nullish(),
});
const EventGroup = z.looseObject({
	id: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	deathsNumAffected: z.number().nullish(),
	deathsNumAtRisk: z.number().nullish(),
	seriousNumAffected: z.number().nullish(),
	seriousNumAtRisk: z.number().nullish(),
	otherNumAffected: z.number().nullish(),
	otherNumAtRisk: z.number().nullish(),
});
const EventStats = z.looseObject({
	groupId: z.string().nullish(),
	numEvents: z.number().nullish(),
	numAffected: z.number().nullish(),
	numAtRisk: z.number().nullish(),
});
const AdverseEvent = z.looseObject({
	term: z.string().nullish(),
	organSystem: z.string().nullish(),
	sourceVocabulary: z.string().nullish(),
	assessmentType: z.string().nullish(),
	notes: z.string().nullish(),
	stats: EventStats.array().nullish(),
});
const AdverseEventsModule = z.looseObject({
	frequencyThreshold: z.string().nullish(),
	timeFrame: z.string().nullish(),
	description: z.string().nullish(),
	allCauseMortalityComment: z.string().nullish(),
	eventGroups: EventGroup.array().nullish(),
	seriousEvents: AdverseEvent.array().nullish(),
	otherEvents: AdverseEvent.array().nullish(),
});
const LimitationsAndCaveats = z.looseObject({
	description: z.string().nullish(),
});
const CertainAgreement = z.looseObject({
	piSponsorEmployee: z.boolean().nullish(),
	restrictionType: z.string().nullish(),
	restrictiveAgreement: z.boolean().nullish(),
	otherDetails: z.string().nullish(),
});
const PointOfContact = z.looseObject({
	title: z.string().nullish(),
	organization: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	phoneExt: z.string().nullish(),
});
const MoreInfoModule = z.looseObject({
	limitationsAndCaveats: LimitationsAndCaveats.nullish(),
	certainAgreement: CertainAgreement.nullish(),
	pointOfContact: PointOfContact.nullish(),
});
const ResultsSection = z.looseObject({
	participantFlowModule: ParticipantFlowModule.nullish(),
	baselineCharacteristicsModule: BaselineCharacteristicsModule.nullish(),
	outcomeMeasuresModule: OutcomeMeasuresModule.nullish(),
	adverseEventsModule: AdverseEventsModule.nullish(),
	moreInfoModule: MoreInfoModule.nullish(),
});
const UnpostedEvent = z.looseObject({
	type: z.string().nullish(),
	date: z.string().nullish(),
	dateUnknown: z.boolean().nullish(),
});
const UnpostedAnnotation = z.looseObject({
	unpostedResponsibleParty: z.string().nullish(),
	unpostedEvents: UnpostedEvent.array().nullish(),
});
const ViolationEvent = z.looseObject({
	type: z.string().nullish(),
	description: z.string().nullish(),
	creationDate: z.string().nullish(),
	issuedDate: z.string().nullish(),
	releaseDate: z.string().nullish(),
	postedDate: z.string().nullish(),
});
const ViolationAnnotation = z.looseObject({
	violationEvents: ViolationEvent.array().nullish(),
});
const AnnotationModule = z.looseObject({
	unpostedAnnotation: UnpostedAnnotation.nullish(),
	violationAnnotation: ViolationAnnotation.nullish(),
});
const AnnotationSection = z.looseObject({
	annotationModule: AnnotationModule.nullish(),
});
const LargeDoc = z.looseObject({
	typeAbbrev: z.string().nullish(),
	hasProtocol: z.boolean().nullish(),
	hasSap: z.boolean().nullish(),
	hasIcf: z.boolean().nullish(),
	label: z.string().nullish(),
	date: z.string().nullish(),
	uploadDate: z.string().nullish(),
	filename: z.string().nullish(),
	size: z.number().nullish(),
});
const LargeDocumentModule = z.looseObject({
	noSap: z.boolean().nullish(),
	largeDocs: LargeDoc.array().nullish(),
});
const DocumentSection = z.looseObject({
	largeDocumentModule: LargeDocumentModule.nullish(),
});
const FirstMcpInfo = z.looseObject({
	postDateStruct: PartialDateStruct.nullish(),
});
const SubmissionInfo = z.looseObject({
	releaseDate: z.string().nullish(),
	unreleaseDate: z.string().nullish(),
	unreleaseDateUnknown: z.boolean().nullish(),
	resetDate: z.string().nullish(),
	mcpReleaseN: z.number().nullish(),
});
const SubmissionTracking = z.looseObject({
	estimatedResultsFirstSubmitDate: z.string().nullish(),
	firstMcpInfo: FirstMcpInfo.nullish(),
	submissionInfos: SubmissionInfo.array().nullish(),
});
const MiscInfoModule = z.looseObject({
	versionHolder: z.string().nullish(),
	removedCountries: z.string().array().nullish(),
	submissionTracking: SubmissionTracking.nullish(),
});
const Mesh = z.looseObject({
	id: z.string().nullish(),
	term: z.string().nullish(),
});
const BrowseLeaf = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	asFound: z.string().nullish(),
	relevance: z.string().nullish(),
});
const BrowseBranch = z.looseObject({
	abbrev: z.string().nullish(),
	name: z.string().nullish(),
});
const BrowseModule = z.looseObject({
	meshes: Mesh.array().nullish(),
	ancestors: Mesh.array().nullish(),
	browseLeaves: BrowseLeaf.array().nullish(),
	browseBranches: BrowseBranch.array().nullish(),
});
const DerivedSection = z.looseObject({
	miscInfoModule: MiscInfoModule.nullish(),
	conditionBrowseModule: BrowseModule.nullish(),
	interventionBrowseModule: BrowseModule.nullish(),
});
export const Study = z.looseObject({
	protocolSection: ProtocolSection.nullish(),
	resultsSection: ResultsSection.nullish(),
	annotationSection: AnnotationSection.nullish(),
	documentSection: DocumentSection.nullish(),
	derivedSection: DerivedSection.nullish(),
	hasResults: z.boolean().nullish(),
});
export const PagedStudies = z.looseObject({
	note: z.string().nullish(),
	nextPageToken: z.string().nullish(),
	studies: Study.array(),
	totalCount: z.number().nullish(),
});
export const FieldNode = z.looseObject({
	altPieceNames: z.string().array().nullish(),
	children: open.array().nullish(),
	dedLink: SeeAlsoLink.nullish(),
	description: z.string().nullish(),
	historicOnly: z.boolean().nullish(),
	indexedOnly: z.boolean().nullish(),
	isEnum: z.boolean().nullish(),
	maxChars: z.number().nullish(),
	name: z.string().nullish(),
	nested: z.boolean().nullish(),
	piece: z.string(),
	rules: z.string().nullish(),
	sourceType: z.string().nullish(),
	synonyms: z.boolean().nullish(),
	title: z.string().nullish(),
	type: z.string().nullish(),
});
const SearchPart = z.looseObject({
	isEnum: z.boolean().nullish(),
	isSynonyms: z.boolean().nullish(),
	pieces: z.string().array().nullish(),
	type: z.string().nullish(),
	weight: z.number().nullish(),
});
const SearchArea = z.looseObject({
	name: z.string().nullish(),
	param: z.string().nullish(),
	parts: SearchPart.array().nullish(),
	uiLabel: z.string().nullish(),
});
export const SearchDocument = z.looseObject({
	areas: SearchArea.array().nullish(),
	name: z.string().nullish(),
});
const EnumItem = z.looseObject({
	exceptions: z.record(z.string(), open).nullish(),
	legacyValue: z.string().nullish(),
	value: z.string().nullish(),
});
export const EnumInfo = z.looseObject({
	pieces: z.string().array().nullish(),
	type: z.string().nullish(),
	values: EnumItem.array().nullish(),
});
const StudySize = z.looseObject({
	id: z.string().nullish(),
	sizeBytes: z.number().nullish(),
});
const DistItem = z.looseObject({
	sizeRange: z.string().nullish(),
	studiesCount: z.number().nullish(),
});
export const GzipStats = z.looseObject({
	averageSizeBytes: z.number().nullish(),
	largestStudies: StudySize.array().nullish(),
	percentiles: z.record(z.string(), open).nullish(),
	ranges: DistItem.array().nullish(),
	totalStudies: z.number().nullish(),
});
const ValueCount = z.looseObject({
	studiesCount: z.number().nullish(),
	value: z.string().nullish(),
});
export const EnumStats = z.looseObject({
	field: z.string(),
	missingStudiesCount: z.number().nullish(),
	piece: z.string(),
	topValues: ValueCount.array().nullish(),
	type: z.literal('ENUM'),
	uniqueValuesCount: z.number().nullish(),
});
const LongestString = z.looseObject({
	length: z.number().nullish(),
	nctId: z.string().nullish(),
	value: z.string().nullish(),
});
export const StringStats = z.looseObject({
	field: z.string(),
	longest: LongestString.nullish(),
	missingStudiesCount: z.number().nullish(),
	piece: z.string(),
	topValues: ValueCount.array().nullish(),
	type: z.literal('STRING'),
	uniqueValuesCount: z.number().nullish(),
});
export const DateStats = z.looseObject({
	field: z.string(),
	formats: z.string().array().nullish(),
	max: z.string().nullish(),
	min: z.string().nullish(),
	missingStudiesCount: z.number().nullish(),
	piece: z.string(),
	type: z.literal('DATE'),
});
export const IntegerStats = z.looseObject({
	avg: z.number().nullish(),
	field: z.string(),
	max: z.number().nullish(),
	min: z.number().nullish(),
	missingStudiesCount: z.number().nullish(),
	piece: z.string(),
	type: z.enum(['INTEGER', 'NUMBER']),
});
export const BooleanStats = z.looseObject({
	falseCount: z.number().nullish(),
	field: z.string(),
	missingStudiesCount: z.number().nullish(),
	piece: z.string(),
	trueCount: z.number().nullish(),
	type: z.literal('BOOLEAN'),
});
const ListSize = z.looseObject({
	size: z.number().nullish(),
	studiesCount: z.number().nullish(),
});
export const ListSizes = z.looseObject({
	field: z.string(),
	maxSize: z.number().nullish(),
	minSize: z.number().nullish(),
	piece: z.string(),
	topSizes: ListSize.array().nullish(),
	uniqueSizesCount: z.number().nullish(),
});
export const Version = z.looseObject({
	apiVersion: z.string().nullish(),
	dataTimestamp: z.string().nullish(),
});
export const exported = z.string().min(1);
export const FhirBundle = z.looseObject({
	resourceType: z.literal('Bundle'),
	type: z.string().nullish(),
	timestamp: z.string().nullish(),
	entry: z
		.looseObject({
			resource: z.looseObject({
				resourceType: z.string(),
				id: z.string().nullish(),
			}),
		})
		.array(),
});
