import { z } from 'zod';

const FullTextIdList = z.looseObject({
	fullTextId: z.string().array().nullish(),
});
const AuthorId = z.looseObject({
	type: z.string().nullish(),
	value: z.string().nullish(),
});
const AffiliationDetails = z.looseObject({
	affiliation: z.string().nullish(),
	affiliationOrgId: z.string().nullish(),
});
const AuthorAffiliationDetailsList = z.looseObject({
	authorAffiliation: AffiliationDetails.array().nullish(),
});
const Authors = z.looseObject({
	fullName: z.string().nullish(),
	lastName: z.string().nullish(),
	firstName: z.string().nullish(),
	initials: z.string().nullish(),
	collectiveName: z.string().nullish(),
	authorId: AuthorId.nullish(),
	authorAffiliationDetailsList: AuthorAffiliationDetailsList.nullish(),
});
const AuthorsList = z.looseObject({ author: Authors.array().nullish() });
const InvestigatorList = z.looseObject({
	investigator: Authors.array().nullish(),
});
const AuthorIdsList = z.looseObject({ authorId: AuthorId.array().nullish() });
const DataLinksTagsList = z.looseObject({
	dataLinkstag: z.string().array().nullish(),
});
const Journal = z.looseObject({
	medlineAbbreviation: z.string().nullish(),
	title: z.string().nullish(),
	essn: z.string().nullish(),
	issn: z.string().nullish(),
	isoabbreviation: z.string().nullish(),
	nlmid: z.string().nullish(),
});
const JournalInfo = z.looseObject({
	issue: z.string().nullish(),
	volume: z.string().nullish(),
	journalIssueId: z.number().nullish(),
	dateOfPublication: z.string().nullish(),
	monthOfPublication: z.union([z.number(), z.string()]).nullish(),
	yearOfPublication: z.number().nullish(),
	journal: Journal.nullish(),
	printPublicationDate: z.string().nullish(),
});
const PubTypeList = z.looseObject({ pubType: z.string().array().nullish() });
const BookOrReportDetails = z.looseObject({
	edition: z.string().nullish(),
	extraInformation: z.string().nullish(),
	isbn10: z.string().nullish(),
	isbn13: z.string().nullish(),
	numberOfPages: z.string().nullish(),
	publisher: z.string().nullish(),
	seriesIssn: z.string().nullish(),
	seriesName: z.string().nullish(),
	comprisingTitle: z.string().nullish(),
	comprisingTitleNonAscii: z.string().nullish(),
	dayOfPublication: z.string().nullish(),
	monthOfPublication: z.union([z.number(), z.string()]).nullish(),
	yearOfPublication: z.number().nullish(),
});
const PatentClassifierInfo = z.looseObject({
	classification: z.string().nullish(),
	classificationType: z.string().nullish(),
	hyperlink: z.string().nullish(),
});
const PatentClassifierList = z.looseObject({
	classifier: PatentClassifierInfo.array().nullish(),
});
const PatentApplication = z.looseObject({
	applicationNumber: z.string().nullish(),
	applicationDate: z.string().nullish(),
	orderIn: z.number().nullish(),
});
const PatentPriorityData = z.looseObject({
	priorityNumber: z.string().nullish(),
	orderIn: z.number().nullish(),
	priorityDate: z.string().nullish(),
});
const PatentPriorityList = z.looseObject({
	priority: PatentPriorityData.array().nullish(),
});
const PatentFamilyData = z.looseObject({
	familyNumber: z.string().nullish(),
	orderIn: z.number().nullish(),
});
const PatentFamilyList = z.looseObject({
	family: PatentFamilyData.array().nullish(),
});
const PatentDetailsInfo = z.looseObject({
	typeCode: z.string().nullish(),
	typeDescription: z.string().nullish(),
	countryCode: z.string().nullish(),
	country: z.string().nullish(),
	classifierList: PatentClassifierList.nullish(),
	application: PatentApplication.nullish(),
	priorityList: PatentPriorityList.nullish(),
	familyList: PatentFamilyList.nullish(),
});
const GrantInfo = z.looseObject({
	agency: z.string().nullish(),
	acronym: z.string().nullish(),
	grantId: z.string().nullish(),
	orderIn: z.number().nullish(),
});
const GrantsList = z.looseObject({ grant: GrantInfo.array().nullish() });
const MeshQualifierInfo = z.looseObject({
	majorTopic_YN: z.string().nullish(),
	abbreviation: z.string().nullish(),
	qualifierName: z.string().nullish(),
});
const MeshQualifierList = z.looseObject({
	meshQualifier: MeshQualifierInfo.array().nullish(),
});
const MeshHeadingInfo = z.looseObject({
	majorTopic_YN: z.string().nullish(),
	descriptorName: z.string().nullish(),
	meshQualifierList: MeshQualifierList.nullish(),
});
const MeshHeadingsList = z.looseObject({
	meshHeading: MeshHeadingInfo.array().nullish(),
});
const KeywordList = z.looseObject({ keyword: z.string().array().nullish() });
const ChemicalInfo = z.looseObject({
	name: z.string().nullish(),
	registryNumber: z.string().nullish(),
});
const ChemicalList = z.looseObject({
	chemical: ChemicalInfo.array().nullish(),
});
const SubSet = z.looseObject({
	code: z.string().nullish(),
	name: z.string().nullish(),
});
const SubSetList = z.looseObject({ subset: SubSet.array().nullish() });
const FullTextURLInfo = z.looseObject({
	availability: z.string().nullish(),
	availabilityCode: z.string().nullish(),
	documentStyle: z.string().nullish(),
	site: z.string().nullish(),
	url: z.string().nullish(),
});
const FullTextUrlList = z.looseObject({
	fullTextUrl: FullTextURLInfo.array().nullish(),
});
const CommentCorrection = z.looseObject({
	source: z.string().nullish(),
	id: z.string().nullish(),
	reference: z.string().nullish(),
	type: z.string().nullish(),
	note: z.string().nullish(),
	orderIn: z.number().nullish(),
});
const CommentCorrectionList = z.looseObject({
	commentCorrection: CommentCorrection.array().nullish(),
});
const ExtComment = z.looseObject({
	extCommentSource: z.string().nullish(),
	info1: z.string().nullish(),
	info2: z.string().nullish(),
});
const ExtCommentBean = z.looseObject({
	extComment: ExtComment.array().nullish(),
});
const CrossReferencesList = z.looseObject({
	dbName: z.string().array().nullish(),
});
const TMAccessionTypeList = z.looseObject({
	accessionType: z.string().array().nullish(),
});
const Version = z.looseObject({
	id: z.string().nullish(),
	source: z.string().nullish(),
	versionNumber: z.number().nullish(),
	firstPublishDate: z.string().nullish(),
	pubTypeList: PubTypeList.nullish(),
	hasEvaluations: z.string().nullish(),
});
const VersionList = z.looseObject({ version: Version.array().nullish() });
const Article = z.looseObject({
	citationId: z.number().nullish(),
	id: z.string().nullish(),
	source: z.string().nullish(),
	pmid: z.string().nullish(),
	pmcid: z.string().nullish(),
	fullTextIdList: FullTextIdList.nullish(),
	doi: z.string().nullish(),
	title: z.string().nullish(),
	titleTags: z.string().nullish(),
	authorString: z.string().nullish(),
	authorList: AuthorsList.nullish(),
	investigatorList: InvestigatorList.nullish(),
	authorIdList: AuthorIdsList.nullish(),
	dataLinksTagsList: DataLinksTagsList.nullish(),
	journalInfo: JournalInfo.nullish(),
	journalTitle: z.string().nullish(),
	issue: z.string().nullish(),
	journalVolume: z.string().nullish(),
	pubYear: z.string().nullish(),
	journalIssn: z.string().nullish(),
	pageInfo: z.string().nullish(),
	abstractText: z.string().nullish(),
	affiliation: z.string().nullish(),
	publicationStatus: z.string().nullish(),
	language: z.string().nullish(),
	pubModel: z.string().nullish(),
	pubType: z.string().nullish(),
	pubTypeList: PubTypeList.nullish(),
	brSummary: z.string().nullish(),
	bookOrReportDetails: BookOrReportDetails.nullish(),
	patentDetails: PatentDetailsInfo.nullish(),
	grantsList: GrantsList.nullish(),
	meshHeadingList: MeshHeadingsList.nullish(),
	keywordList: KeywordList.nullish(),
	chemicalList: ChemicalList.nullish(),
	subsetList: SubSetList.nullish(),
	fullTextUrlList: FullTextUrlList.nullish(),
	commentCorrectionList: CommentCorrectionList.nullish(),
	extCommentList: ExtCommentBean.nullish(),
	isOpenAccess: z.string().nullish(),
	inEPMC: z.string().nullish(),
	inPMC: z.string().nullish(),
	citedByCount: z.number().nullish(),
	hasReferences: z.string().nullish(),
	hasTextMinedTerms: z.string().nullish(),
	hasDbCrossReferences: z.string().nullish(),
	dbCrossReferenceList: CrossReferencesList.nullish(),
	hasSupplementary: z.string().nullish(),
	hasFullTextXML: z.string().nullish(),
	hasPDF: z.string().nullish(),
	hasBook: z.string().nullish(),
	bookid: z.string().nullish(),
	hasSuppl: z.string().nullish(),
	hasLabsLinks: z.string().nullish(),
	hasData: z.string().nullish(),
	license: z.string().nullish(),
	authMan: z.string().nullish(),
	epmcAuthMan: z.string().nullish(),
	nihAuthMan: z.string().nullish(),
	manuscriptId: z.string().nullish(),
	hasTMAccessionNumbers: z.string().nullish(),
	tmAccessionTypeList: TMAccessionTypeList.nullish(),
	dateOfCompletion: z.string().nullish(),
	dateOfCreation: z.string().nullish(),
	dateOfRevision: z.string().nullish(),
	electronicPublicationDate: z.string().nullish(),
	firstPublicationDate: z.string().nullish(),
	firstIndexDate: z.string().nullish(),
	fullTextReceivedDate: z.string().nullish(),
	embargoDate: z.string().nullish(),
	luceneScore: z.string().nullish(),
	versionList: VersionList.nullish(),
	versionNumber: z.number().nullish(),
	hasEvaluations: z.string().nullish(),
	dateUpdated: z.string().nullish(),
});
const Reference = z.looseObject({
	source: z.string().nullish(),
	id: z.string().nullish(),
	citationType: z.string().nullish(),
	title: z.string().nullish(),
	authorString: z.string().nullish(),
	journalAbbreviation: z.string().nullish(),
	issue: z.string().nullish(),
	pubYear: z.number().nullish(),
	volume: z.string().nullish(),
	pageInfo: z.string().nullish(),
	publicationTitle: z.string().nullish(),
	publisherLoc: z.string().nullish(),
	publisherName: z.string().nullish(),
	seriesName: z.string().nullish(),
	edition: z.string().nullish(),
	editors: z.string().nullish(),
	doi: z.string().nullish(),
	unstructuredInformation: z.string().nullish(),
	externalLink: z.string().nullish(),
	comments: z.string().nullish(),
	citedOrder: z.number().nullish(),
	match: z.string().nullish(),
	essn: z.string().nullish(),
	isbn: z.string().nullish(),
	issn: z.string().nullish(),
});
const Citation = z.looseObject({
	source: z.string().nullish(),
	id: z.string().nullish(),
	citationType: z.string().nullish(),
	title: z.string().nullish(),
	authorString: z.string().nullish(),
	journalAbbreviation: z.string().nullish(),
	pubYear: z.number().nullish(),
	volume: z.string().nullish(),
	issue: z.string().nullish(),
	pageInfo: z.string().nullish(),
	citedByCount: z.number().nullish(),
	text: z.string().nullish(),
	issn: z.string().nullish(),
});
const Relationship = z.looseObject({ Name: z.string().nullish() });
const DataLinkIdentifier = z.looseObject({
	ID: z.string().nullish(),
	IDScheme: z.string().nullish(),
	IDURL: z.string().nullish(),
});
const DataLinkObjectType = z.looseObject({
	Name: z.string().nullish(),
	SubType: z.string().nullish(),
});
const DataLinkedElement = z.looseObject({
	Identifier: DataLinkIdentifier.nullish(),
	Type: DataLinkObjectType.nullish(),
	Title: z.string().nullish(),
	Publisher: Relationship.nullish(),
	ImageURL: z.string().nullish(),
});
const DataLink = z.looseObject({
	PublicationDate: z.string().nullish(),
	RelationshipType: Relationship.nullish(),
	ObtainedBy: z.string().nullish(),
	Source: DataLinkedElement.nullish(),
	Target: DataLinkedElement.nullish(),
	LinkProvider: Relationship.nullish(),
	Frequency: z.number().nullish(),
});
const DataLinksList = z.looseObject({ Link: DataLink.array().nullish() });
const Section = z.looseObject({
	ObtainedBy: z.string().nullish(),
	SectionLinkCount: z.number().nullish(),
	Tags: z.string().array().nullish(),
	CollectionURL: z.string().nullish(),
	Linklist: DataLinksList.nullish(),
});
const DataLinkGroup = z.looseObject({
	Name: z.string().nullish(),
	NameLong: z.string().nullish(),
	Tags: z.string().array().nullish(),
	CategoryLinkCount: z.number().nullish(),
	Section: Section.array().nullish(),
});
const LabsLinks = z.looseObject({
	title: z.string().nullish(),
	url: z.string().nullish(),
	imgUrl: z.string().nullish(),
});
const LinkProviderGroup = z.looseObject({
	id: z.number().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	frontTab: z.string().nullish(),
	link: LabsLinks.array().nullish(),
});
const LabsProviderCounts = z.looseObject({
	providerName: z.string().nullish(),
	linksCount: z.number().nullish(),
});
const Evaluator = z.looseObject({
	name: z.string().nullish(),
	orcid: z.string().nullish(),
	affiliation: z.string().nullish(),
});
const EvaluatorsList = z.looseObject({
	evaluator: Evaluator.array().nullish(),
});
const Review = z.looseObject({
	id: z.number().nullish(),
	doi: z.string().nullish(),
	dataOrigin: z.string().nullish(),
	platform: z.string().nullish(),
	url: z.string().nullish(),
	title: z.string().nullish(),
	type: z.string().nullish(),
	evaluatorsList: EvaluatorsList.nullish(),
	evaluationDate: z.string().nullish(),
	dateUpdated: z.string().nullish(),
	logoUrl: z.string().nullish(),
});
const Profile = z.looseObject({
	name: z.string().nullish(),
	count: z.number().nullish(),
});
const Counts = z.looseObject({
	source: Profile.array().nullish(),
	pubType: Profile.array().nullish(),
	subset: Profile.array().nullish(),
});
const AnnotatedAnnotationsTags = z.looseObject({
	name: z.string().nullish(),
	uri: z.string().nullish(),
});
const AnnotatedAnnotations = z.looseObject({
	prefix: z.string().nullish(),
	exact: z.string().nullish(),
	postfix: z.string().nullish(),
	tags: AnnotatedAnnotationsTags.array().nullish(),
	id: z.string().nullish(),
	type: z.string().nullish(),
	section: z.string().nullish(),
	provider: z.string().nullish(),
	subType: z.string().nullish(),
	conceptId: z.string().nullish(),
});
const Annotated = z.looseObject({
	source: z.string().nullish(),
	extId: z.string().nullish(),
	pmcid: z.string().nullish(),
	annotations: AnnotatedAnnotations.array().nullish(),
	fullTextIdList: z.string().array().nullish(),
});
const GrantPersonAlias = z.looseObject({
	value: z.string().nullish(),
	Source: z.string().nullish(),
});
const GrantPerson = z.looseObject({
	FamilyName: z.string().nullish(),
	GivenName: z.string().nullish(),
	Initials: z.string().nullish(),
	Title: z.string().nullish(),
	Alias: z.union([GrantPersonAlias.array(), GrantPersonAlias]).nullish(),
});
const GrantGrantFunder = z.looseObject({
	Name: z.string().nullish(),
	pubMedSearchTerm: z.string().nullish(),
	FundRefID: z.string().nullish(),
});
const GrantGrantAbstract = z.looseObject({
	value: z.string().nullish(),
	Language: z.string().nullish(),
	Type: z.string().nullish(),
});
const GrantGrantAmount = z.looseObject({
	value: z.number().nullish(),
	Currency: z.string().nullish(),
});
const GrantGrant = z.looseObject({
	Funder: GrantGrantFunder.nullish(),
	Id: z.string().nullish(),
	Doi: z.string().nullish(),
	Alias: z.union([z.string().array(), z.string()]).nullish(),
	Title: z.string().nullish(),
	Abstract: z.union([GrantGrantAbstract, GrantGrantAbstract.array()]).nullish(),
	Type: z.string().nullish(),
	Stream: z.string().nullish(),
	StartDate: z.string().nullish(),
	EndDate: z.string().nullish(),
	Amount: GrantGrantAmount.nullish(),
	Category: z.string().nullish(),
});
const GrantInstitution = z.looseObject({
	Name: z.string().nullish(),
	RORID: z.string().nullish(),
	RorOfficialName: z.string().nullish(),
	Department: z.string().nullish(),
});
const Grant = z.looseObject({
	Person: GrantPerson.nullish(),
	Grant: GrantGrant.nullish(),
	Institution: GrantInstitution.nullish(),
});
const StatusPageMetricsArticlesNotFound = z.looseObject({
	src: z.string().nullish(),
	extId: z.string().nullish(),
});
const StatusPageMetrics = z.looseObject({
	articlesQueried: z.number().nullish(),
	articlesFoundInTheDatabase: z.number().nullish(),
	articlesWithoutStatusUpdate: z.number().nullish(),
	articlesWithStatusUpdate: z.number().nullish(),
	articlesNotFound: StatusPageMetricsArticlesNotFound.array().nullish(),
});
const StatusPageArticlesWithStatusUpdateLinks = z.looseObject({
	source: z.string().optional(),
	id: z.string().optional(),
	rel: z.string().nullish(),
	href: z.string().nullish(),
});
const StatusPageArticlesWithStatusUpdate = z.looseObject({
	title: z.string().nullish(),
	firstPublishDate: z.string().nullish(),
	statusUpdates: z.string().array().nullish(),
	links: StatusPageArticlesWithStatusUpdateLinks.array().nullish(),
	src: z.string().nullish(),
	ext_ID: z.string().nullish(),
});
export const StatusPage = z.looseObject({
	metrics: StatusPageMetrics.nullish(),
	articlesWithStatusUpdate:
		StatusPageArticlesWithStatusUpdate.array().nullish(),
});
const SearchTerm = z.looseObject({ term: z.string() });
const note = z.string().optional();
const total = {
	note,
	version: z.string().nullish(),
	hitCount: z.number().nullish(),
};
export const ArticlePage = z.looseObject({
	note,
	hitCount: z.number(),
	nextCursorMark: z.string().nullish(),
	nextPageUrl: z.string().nullish(),
	resultList: z.looseObject({ result: Article.array() }),
});
export const OneArticle = z.looseObject({ result: Article });
export const References = z.looseObject({
	...total,
	referenceList: z.looseObject({ reference: Reference.array() }).nullish(),
	hitCount: z.number(),
});
export const Citations = z.looseObject({
	...total,
	citationList: z.looseObject({ citation: Citation.array() }).nullish(),
	hitCount: z.number(),
});
export const DataLinkPage = z.looseObject({
	...total,
	dataLinkList: z.looseObject({ Category: DataLinkGroup.array() }).nullish(),
	hitCount: z.number(),
});
export const ExternalLinkPage = z.looseObject({
	...total,
	linksCountList: z
		.looseObject({ provider: LabsProviderCounts.array() })
		.nullish(),
	providers: z.looseObject({ provider: LinkProviderGroup.array() }).nullish(),
});
export const ReviewList = z.looseObject({
	note,
	evaluationList: z.looseObject({ evaluation: Review.array() }),
});
export const CountPage = z.looseObject({ note, profileList: Counts });
export const FieldPage = z.looseObject({
	searchTermList: z.looseObject({ searchTerms: SearchTerm.array() }),
});
export const AnnotatedArticles = z.looseObject({
	articles: Annotated.array(),
	missing: z
		.looseObject({ source: z.string(), id: z.string() })
		.array()
		.default([]),
});
export const AnnotationPage = z.looseObject({
	note,
	nextCursorMark: z.number(),
	cursorMark: z.number().nullish(),
	articles: Annotated.array(),
});
export const GrantPage = z.looseObject({
	note,
	HitCount: z.string(),
	Request: z.looseObject({ Page: z.string().nullish() }).nullish(),
	RecordList: z.looseObject({
		Record: z.union([Grant.array(), Grant]).nullish(),
	}),
});
