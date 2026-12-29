import { z } from 'zod';

// UniProt publishes no schema for these parts, so they are passed on unchecked.
const open = z.unknown();
const ProteinEntryAudit = z.looseObject({
	firstPublicDate: z.string().nullish(),
	lastAnnotationUpdateDate: z.string().nullish(),
	lastSequenceUpdateDate: z.string().nullish(),
	entryVersion: z.number().nullish(),
	sequenceVersion: z.number().nullish(),
});
const Evidences = z
	.looseObject({
		evidenceCode: z.string().nullish(),
		source: z.string().nullish(),
		id: z.string().nullish(),
	})
	.array();
const ProteinOrganism = z.looseObject({
	scientificName: z.string().nullish(),
	commonName: z.string().nullish(),
	taxonId: z.number().nullish(),
	evidences: Evidences.nullish(),
	lineage: z.string().array().nullish(),
	synonyms: z.string().array().nullish(),
});
const ProteinProteinDescriptionRecommendedNameFullName = z.looseObject({
	evidences: Evidences.nullish(),
	value: z.string().nullish(),
});
const ProteinProteinDescriptionRecommendedNameShortNames = z.looseObject({
	value: z.string().nullish(),
	evidences: Evidences.nullish(),
});
const ProteinProteinDescriptionRecommendedName = z.looseObject({
	fullName: ProteinProteinDescriptionRecommendedNameFullName.nullish(),
	ecNumbers: ProteinProteinDescriptionRecommendedNameFullName.array().nullish(),
	shortNames:
		ProteinProteinDescriptionRecommendedNameShortNames.array().nullish(),
});
const ProteinProteinDescriptionAlternativeNames = z.looseObject({
	fullName: ProteinProteinDescriptionRecommendedNameFullName.nullish(),
	shortNames:
		ProteinProteinDescriptionRecommendedNameFullName.array().nullish(),
	ecNumbers: ProteinProteinDescriptionRecommendedNameFullName.array().nullish(),
});
const ProteinProteinDescriptionContainsRecommendedName = z.looseObject({
	fullName: ProteinProteinDescriptionRecommendedNameShortNames.nullish(),
	shortNames:
		ProteinProteinDescriptionRecommendedNameShortNames.array().nullish(),
	ecNumbers: ProteinProteinDescriptionRecommendedNameFullName.array().nullish(),
});
const ProteinProteinDescriptionContainsAlternativeNamesEcNumbers =
	z.looseObject({ value: z.string().nullish() });
const ProteinProteinDescriptionContainsAlternativeNames = z.looseObject({
	fullName: ProteinProteinDescriptionRecommendedNameShortNames.nullish(),
	shortNames:
		ProteinProteinDescriptionRecommendedNameFullName.array().nullish(),
	ecNumbers:
		ProteinProteinDescriptionContainsAlternativeNamesEcNumbers.array().nullish(),
});
const ProteinProteinDescriptionContains = z.looseObject({
	recommendedName: ProteinProteinDescriptionContainsRecommendedName.nullish(),
	alternativeNames:
		ProteinProteinDescriptionContainsAlternativeNames.array().nullish(),
});
const ProteinProteinDescriptionIncludesRecommendedName = z.looseObject({
	fullName: ProteinProteinDescriptionRecommendedNameFullName.nullish(),
	ecNumbers: ProteinProteinDescriptionRecommendedNameFullName.array().nullish(),
	shortNames:
		ProteinProteinDescriptionRecommendedNameFullName.array().nullish(),
});
const ProteinProteinDescriptionIncludesAlternativeNames = z.looseObject({
	fullName: ProteinProteinDescriptionRecommendedNameShortNames.nullish(),
	shortNames:
		ProteinProteinDescriptionRecommendedNameFullName.array().nullish(),
});
const ProteinProteinDescriptionIncludes = z.looseObject({
	recommendedName: ProteinProteinDescriptionIncludesRecommendedName.nullish(),
	alternativeNames:
		ProteinProteinDescriptionIncludesAlternativeNames.array().nullish(),
});
const ProteinProteinDescriptionSubmissionNames = z.looseObject({
	fullName: ProteinProteinDescriptionRecommendedNameFullName.nullish(),
});
const ProteinProteinDescription = z.looseObject({
	recommendedName: ProteinProteinDescriptionRecommendedName.nullish(),
	alternativeNames: ProteinProteinDescriptionAlternativeNames.array().nullish(),
	flag: z.string().nullish(),
	contains: ProteinProteinDescriptionContains.array().nullish(),
	includes: ProteinProteinDescriptionIncludes.array().nullish(),
	submissionNames: ProteinProteinDescriptionSubmissionNames.array().nullish(),
	cdAntigenNames:
		ProteinProteinDescriptionRecommendedNameFullName.array().nullish(),
	allergenName: ProteinProteinDescriptionRecommendedNameShortNames.nullish(),
});
const ProteinGenes = z.looseObject({
	geneName: ProteinProteinDescriptionRecommendedNameFullName.nullish(),
	synonyms: ProteinProteinDescriptionRecommendedNameFullName.array().nullish(),
	orfNames:
		ProteinProteinDescriptionRecommendedNameShortNames.array().nullish(),
	orderedLocusNames:
		ProteinProteinDescriptionRecommendedNameShortNames.array().nullish(),
});
const ProteinCommentsInteractionsInteractantOne = z.looseObject({
	uniProtKBAccession: z.string().nullish(),
	intActId: z.string().nullish(),
});
const ProteinCommentsInteractionsInteractantTwo = z.looseObject({
	uniProtKBAccession: z.string().nullish(),
	geneName: z.string().nullish(),
	intActId: z.string().nullish(),
	chainId: z.string().nullish(),
});
const ProteinCommentsInteractions = z.looseObject({
	interactantOne: ProteinCommentsInteractionsInteractantOne.nullish(),
	interactantTwo: ProteinCommentsInteractionsInteractantTwo.nullish(),
	numberOfExperiments: z.number().nullish(),
	organismDiffer: z.boolean().nullish(),
});
const ProteinCommentsNote = z.looseObject({
	texts: ProteinProteinDescriptionRecommendedNameFullName.array().nullish(),
});
const ProteinCommentsSubcellularLocationsLocation = z.looseObject({
	evidences: Evidences.nullish(),
	value: z.string().nullish(),
	id: z.string().nullish(),
});
const ProteinCommentsSubcellularLocations = z.looseObject({
	location: ProteinCommentsSubcellularLocationsLocation.nullish(),
	topology: ProteinCommentsSubcellularLocationsLocation.nullish(),
	orientation: ProteinCommentsSubcellularLocationsLocation.nullish(),
});
const ProteinCommentsCofactorsCofactorCrossReference = z.looseObject({
	database: z.string().nullish(),
	id: z.string().nullish(),
});
const ProteinCommentsCofactors = z.looseObject({
	name: z.string().nullish(),
	evidences: Evidences.nullish(),
	cofactorCrossReference:
		ProteinCommentsCofactorsCofactorCrossReference.nullish(),
});
const ProteinCommentsIsoforms = z.looseObject({
	name: ProteinProteinDescriptionRecommendedNameShortNames.nullish(),
	isoformIds: z.string().array().nullish(),
	isoformSequenceStatus: z.string().nullish(),
	sequenceIds: z.string().array().nullish(),
	synonyms:
		ProteinProteinDescriptionRecommendedNameShortNames.array().nullish(),
});
const ProteinCommentsDisease = z.looseObject({
	diseaseId: z.string().nullish(),
	diseaseAccession: z.string().nullish(),
	acronym: z.string().nullish(),
	description: z.string().nullish(),
	diseaseCrossReference:
		ProteinCommentsCofactorsCofactorCrossReference.nullish(),
	evidences: Evidences.nullish(),
});
const ProteinCommentsReaction = z.looseObject({
	name: z.string().nullish(),
	reactionCrossReferences:
		ProteinCommentsCofactorsCofactorCrossReference.array().nullish(),
	ecNumber: z.string().nullish(),
	evidences: Evidences.nullish(),
});
const ProteinCommentsPhysiologicalReactions = z.looseObject({
	directionType: z.string().nullish(),
	reactionCrossReference:
		ProteinCommentsCofactorsCofactorCrossReference.nullish(),
	evidences: Evidences.nullish(),
});
const ProteinCommentsKineticParametersMaximumVelocities = z.looseObject({
	velocity: z.number().nullish(),
	unit: z.string().nullish(),
	enzyme: z.string().nullish(),
	evidences: Evidences.nullish(),
});
const ProteinCommentsKineticParametersMichaelisConstants = z.looseObject({
	constant: z.number().nullish(),
	unit: z.string().nullish(),
	substrate: z.string().nullish(),
	evidences: Evidences.nullish(),
});
const ProteinCommentsKineticParameters = z.looseObject({
	maximumVelocities:
		ProteinCommentsKineticParametersMaximumVelocities.array().nullish(),
	michaelisConstants:
		ProteinCommentsKineticParametersMichaelisConstants.array().nullish(),
	note: ProteinCommentsNote.nullish(),
});
const ProteinCommentsPositions = z.looseObject({
	position: z.string().nullish(),
	evidences: Evidences.nullish(),
});
const ProteinComments = z.looseObject({
	texts: ProteinProteinDescriptionRecommendedNameFullName.array().nullish(),
	commentType: z.string().nullish(),
	interactions: ProteinCommentsInteractions.array().nullish(),
	note: z.union([ProteinCommentsNote, z.string()]).nullish(),
	subcellularLocations: ProteinCommentsSubcellularLocations.array().nullish(),
	cofactors: ProteinCommentsCofactors.array().nullish(),
	events: z.string().array().nullish(),
	isoforms: ProteinCommentsIsoforms.array().nullish(),
	disease: ProteinCommentsDisease.nullish(),
	sequenceCautionType: z.string().nullish(),
	sequence: z.string().nullish(),
	evidences: Evidences.nullish(),
	reaction: ProteinCommentsReaction.nullish(),
	physiologicalReactions:
		ProteinCommentsPhysiologicalReactions.array().nullish(),
	kineticParameters: ProteinCommentsKineticParameters.nullish(),
	molecule: z.string().nullish(),
	resourceName: z.string().nullish(),
	resourceUrl: z.string().nullish(),
	ftp: z.boolean().nullish(),
	phDependence: ProteinCommentsNote.nullish(),
	temperatureDependence: ProteinCommentsNote.nullish(),
	method: z.string().nullish(),
	molWeight: z.number().nullish(),
	molWeightError: z.number().nullish(),
	locationType: z.string().nullish(),
	positions: ProteinCommentsPositions.array().nullish(),
});
const ProteinFeaturesLocationStart = z.looseObject({
	value: z.number().nullish(),
	modifier: z.string().nullish(),
});
const ProteinFeaturesLocation = z.looseObject({
	start: ProteinFeaturesLocationStart.nullish(),
	end: ProteinFeaturesLocationStart.nullish(),
	sequence: z.string().nullish(),
});
const ProteinFeaturesAlternativeSequence = z.looseObject({
	originalSequence: z.string().nullish(),
	alternativeSequences: z.string().array().nullish(),
});
const ProteinFeaturesLigand = z.looseObject({
	name: z.string().nullish(),
	id: z.string().nullish(),
	note: z.string().nullish(),
	label: z.string().nullish(),
});
const ProteinFeaturesLigandPart = z.looseObject({
	name: z.string().nullish(),
	id: z.string().nullish(),
});
const ProteinFeatures = z.looseObject({
	type: z.string().nullish(),
	location: ProteinFeaturesLocation.nullish(),
	description: z.string().nullish(),
	evidences: Evidences.nullish(),
	featureId: z.string().nullish(),
	alternativeSequence: ProteinFeaturesAlternativeSequence.nullish(),
	featureCrossReferences:
		ProteinCommentsCofactorsCofactorCrossReference.array().nullish(),
	ligand: ProteinFeaturesLigand.nullish(),
	ligandPart: ProteinFeaturesLigandPart.nullish(),
});
const ProteinGeneLocations = z.looseObject({
	geneEncodingType: z.string().nullish(),
});
const ProteinKeywords = z.looseObject({
	id: z.string().nullish(),
	category: z.string().nullish(),
	name: z.string().nullish(),
	evidences: Evidences.nullish(),
});
const ProteinReferencesCitation = z.looseObject({
	id: z.string().nullish(),
	citationType: z.string().nullish(),
	authors: z.string().array().nullish(),
	citationCrossReferences:
		ProteinCommentsCofactorsCofactorCrossReference.array().nullish(),
	title: z.string().nullish(),
	publicationDate: z.string().nullish(),
	journal: z.string().nullish(),
	firstPage: z.string().nullish(),
	lastPage: z.string().nullish(),
	volume: z.string().nullish(),
	authoringGroup: z.string().array().nullish(),
	submissionDatabase: z.string().nullish(),
	bookName: z.string().nullish(),
	editors: z.string().array().nullish(),
	publisher: z.string().nullish(),
	address: z.string().nullish(),
	institute: z.string().nullish(),
});
const ProteinReferencesReferenceComments = z.looseObject({
	value: z.string().nullish(),
	type: z.string().nullish(),
	evidences: Evidences.nullish(),
});
const ProteinReferences = z.looseObject({
	referenceNumber: z.number().nullish(),
	citation: ProteinReferencesCitation.nullish(),
	referencePositions: z.string().array().nullish(),
	evidences: Evidences.nullish(),
	referenceComments: ProteinReferencesReferenceComments.array().nullish(),
});
const ProteinUniProtKBCrossReferencesProperties = z.looseObject({
	key: z.string().nullish(),
	value: z.string().nullish(),
});
const ProteinUniProtKBCrossReferences = z.looseObject({
	database: z.string().nullish(),
	id: z.string().nullish(),
	properties: ProteinUniProtKBCrossReferencesProperties.array().nullish(),
	evidences: Evidences.nullish(),
	isoformId: z.string().nullish(),
});
const ProteinSequence = z.looseObject({
	value: z.string().nullish(),
	length: z.number().nullish(),
	molWeight: z.number().nullish(),
	crc64: z.string().nullish(),
	md5: z.string().nullish(),
});
const ProteinExtraAttributesCountByCommentType = z.looseObject({
	FUNCTION: z.number().nullish(),
	SUBUNIT: z.number().nullish(),
	INTERACTION: z.number().nullish(),
	'SUBCELLULAR LOCATION': z.number().nullish(),
	'TISSUE SPECIFICITY': z.number().nullish(),
	'DEVELOPMENTAL STAGE': z.number().nullish(),
	INDUCTION: z.number().nullish(),
	MISCELLANEOUS: z.number().nullish(),
	CAUTION: z.number().nullish(),
	COFACTOR: z.number().nullish(),
	'ALTERNATIVE PRODUCTS': z.number().nullish(),
	DISEASE: z.number().nullish(),
	SIMILARITY: z.number().nullish(),
	'SEQUENCE CAUTION': z.number().nullish(),
	DOMAIN: z.number().nullish(),
	PTM: z.number().nullish(),
	'CATALYTIC ACTIVITY': z.number().nullish(),
	'BIOPHYSICOCHEMICAL PROPERTIES': z.number().nullish(),
	PATHWAY: z.number().nullish(),
	'ACTIVITY REGULATION': z.number().nullish(),
	'WEB RESOURCE': z.number().nullish(),
	POLYMORPHISM: z.number().nullish(),
	'DISRUPTION PHENOTYPE': z.number().nullish(),
	BIOTECHNOLOGY: z.number().nullish(),
	'MASS SPECTROMETRY': z.number().nullish(),
	'RNA EDITING': z.number().nullish(),
	ALLERGEN: z.number().nullish(),
	'TOXIC DOSE': z.number().nullish(),
});
const ProteinExtraAttributesCountByFeatureType = z.looseObject({
	Chain: z.number().nullish(),
	'Natural variant': z.number().nullish(),
	Mutagenesis: z.number().nullish(),
	Signal: z.number().nullish(),
	'Topological domain': z.number().nullish(),
	Transmembrane: z.number().nullish(),
	Region: z.number().nullish(),
	'Compositional bias': z.number().nullish(),
	'Active site': z.number().nullish(),
	'Binding site': z.number().nullish(),
	Glycosylation: z.number().nullish(),
	'Alternative sequence': z.number().nullish(),
	'Sequence conflict': z.number().nullish(),
	Domain: z.number().nullish(),
	'Coiled coil': z.number().nullish(),
	'Modified residue': z.number().nullish(),
	Repeat: z.number().nullish(),
	Site: z.number().nullish(),
	'Beta strand': z.number().nullish(),
	Helix: z.number().nullish(),
	'Zinc finger': z.number().nullish(),
	Motif: z.number().nullish(),
	'Initiator methionine': z.number().nullish(),
	'Disulfide bond': z.number().nullish(),
	Turn: z.number().nullish(),
	'DNA binding': z.number().nullish(),
	Lipidation: z.number().nullish(),
	Intramembrane: z.number().nullish(),
	'Transit peptide': z.number().nullish(),
	Propeptide: z.number().nullish(),
	'Non-standard residue': z.number().nullish(),
	Peptide: z.number().nullish(),
	'Cross-link': z.number().nullish(),
	'Non-terminal residue': z.number().nullish(),
});
const ProteinExtraAttributes = z.looseObject({
	countByCommentType: ProteinExtraAttributesCountByCommentType.nullish(),
	countByFeatureType: ProteinExtraAttributesCountByFeatureType.nullish(),
	uniParcId: z.string().nullish(),
});
const ProteinOrganismHosts = z.looseObject({
	scientificName: z.string().nullish(),
	taxonId: z.number().nullish(),
	commonName: z.string().nullish(),
	synonyms: z.string().array().nullish(),
});
const ProteinInactiveReason = z.looseObject({
	inactiveReasonType: z.string().nullish(),
	deletedReason: z.string().nullish(),
});
export const Protein = z.looseObject({
	entryType: z.string().nullish(),
	primaryAccession: z.string().nullish(),
	uniProtkbId: z.string().nullish(),
	entryAudit: ProteinEntryAudit.nullish(),
	annotationScore: z.number().nullish(),
	organism: ProteinOrganism.nullish(),
	proteinExistence: z.string().nullish(),
	proteinDescription: ProteinProteinDescription.nullish(),
	genes: ProteinGenes.array().nullish(),
	comments: ProteinComments.array().nullish(),
	features: ProteinFeatures.array().nullish(),
	geneLocations: ProteinGeneLocations.array().nullish(),
	keywords: ProteinKeywords.array().nullish(),
	references: ProteinReferences.array().nullish(),
	uniProtKBCrossReferences: ProteinUniProtKBCrossReferences.array().nullish(),
	sequence: ProteinSequence.nullish(),
	extraAttributes: ProteinExtraAttributes.nullish(),
	secondaryAccessions: z.string().array().nullish(),
	organismHosts: ProteinOrganismHosts.array().nullish(),
	inactiveReason: ProteinInactiveReason.nullish(),
});
const PublicationCitation = z.looseObject({
	id: z.string().nullish(),
	citationType: z.string().nullish(),
	authors: z.string().array().nullish(),
	citationCrossReferences:
		ProteinCommentsCofactorsCofactorCrossReference.array().nullish(),
	title: z.string().nullish(),
	publicationDate: z.string().nullish(),
	journal: z.string().nullish(),
	firstPage: z.string().nullish(),
	lastPage: z.string().nullish(),
	volume: z.string().nullish(),
	completeAuthorList: z.boolean().nullish(),
	literatureAbstract: z.string().nullish(),
	authoringGroup: z.string().array().nullish(),
	submissionDatabase: z.string().nullish(),
});
const PublicationReferencesReferenceComments = z.looseObject({
	value: z.string().nullish(),
	type: z.string().nullish(),
});
const PublicationReferences = z.looseObject({
	source: ProteinFeaturesLigandPart.nullish(),
	citationId: z.string().nullish(),
	sourceCategories: z.string().array().nullish(),
	referenceComments: PublicationReferencesReferenceComments.array().nullish(),
	referencePositions: z.string().array().nullish(),
	referenceNumber: z.number().nullish(),
	annotation: z.string().nullish(),
});
const PublicationStatistics = z.looseObject({
	reviewedProteinCount: z.number().nullish(),
	unreviewedProteinCount: z.number().nullish(),
	computationallyMappedProteinCount: z.number().nullish(),
	communityMappedProteinCount: z.number().nullish(),
});
export const Publication = z.looseObject({
	citation: PublicationCitation.nullish(),
	references: PublicationReferences.array().nullish(),
	statistics: PublicationStatistics.nullish(),
});
export const Version = z.looseObject({
	accession: z.string().nullish(),
	database: z.string().nullish(),
	entryVersion: z.number().nullish(),
	firstRelease: z.string().nullish(),
	firstReleaseDate: z.string().nullish(),
	lastRelease: z.string().nullish(),
	lastReleaseDate: z.string().nullish(),
	name: z.string().nullish(),
	sequenceVersion: z.number().nullish(),
	replacingAcc: z.string().array().nullish(),
});
export const Event = z.looseObject({
	targetAccession: z.string().nullish(),
	eventType: z.string().nullish(),
	release: z.string().nullish(),
	deletedReason: open.nullish(),
});
const ClusterCommonTaxon = z.looseObject({
	scientificName: z.string().nullish(),
	taxonId: z.number().nullish(),
});
const ClusterRepresentativeMember = z.looseObject({
	memberIdType: z.string().nullish(),
	memberId: z.string().nullish(),
	organismName: z.string().nullish(),
	organismTaxId: z.number().nullish(),
	sequenceLength: z.number().nullish(),
	proteinName: z.string().nullish(),
	accessions: z.string().array().nullish(),
	uniref50Id: z.string().nullish(),
	uniref90Id: z.string().nullish(),
	uniparcId: z.string().nullish(),
	seed: z.boolean().nullish(),
	sequence: ProteinSequence.nullish(),
	uniref100Id: z.string().nullish(),
});
const ClusterOrganisms = z.looseObject({
	scientificName: z.string().nullish(),
	taxonId: z.number().nullish(),
	commonName: z.string().nullish(),
});
const ClusterGoTerms = z.looseObject({
	goId: z.string().nullish(),
	aspect: z.string().nullish(),
});
export const Cluster = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	updated: z.string().nullish(),
	entryType: z.string().nullish(),
	commonTaxon: ClusterCommonTaxon.nullish(),
	memberCount: z.number().nullish(),
	organismCount: z.number().nullish(),
	representativeMember: ClusterRepresentativeMember.nullish(),
	seedId: z.string().nullish(),
	memberIdTypes: z.string().array().nullish(),
	members: z.string().array().nullish(),
	organisms: ClusterOrganisms.array().nullish(),
	goTerms: ClusterGoTerms.array().nullish(),
});
export const Member = z.looseObject({
	memberIdType: z.string().nullish(),
	memberId: z.string().nullish(),
	organismName: z.string().nullish(),
	organismTaxId: z.number().nullish(),
	sequenceLength: z.number().nullish(),
	proteinName: z.string().nullish(),
	accessions: z.string().array().nullish(),
	uniref50Id: z.string().nullish(),
	uniref100Id: z.string().nullish(),
	uniparcId: z.string().nullish(),
	sequence: ProteinSequence.nullish(),
	uniref90Id: z.string().nullish(),
});
const SequenceRecordCommonTaxons = z.looseObject({
	topLevel: z.string().nullish(),
	commonTaxon: z.string().nullish(),
	commonTaxonId: z.number().nullish(),
});
const SequenceRecordSequenceFeaturesInterproGroup = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
});
const SequenceRecordSequenceFeaturesLocations = z.looseObject({
	start: z.number().nullish(),
	end: z.number().nullish(),
	alignment: z.string().nullish(),
});
const SequenceRecordSequenceFeatures = z.looseObject({
	interproGroup: SequenceRecordSequenceFeaturesInterproGroup.nullish(),
	database: z.string().nullish(),
	databaseId: z.string().nullish(),
	locations: SequenceRecordSequenceFeaturesLocations.array().nullish(),
});
export const SequenceRecord = z.looseObject({
	uniParcId: z.string().nullish(),
	crossReferenceCount: z.number().nullish(),
	commonTaxons: SequenceRecordCommonTaxons.array().nullish(),
	uniProtKBAccessions: z.string().array().nullish(),
	sequence: ProteinSequence.nullish(),
	sequenceFeatures: SequenceRecordSequenceFeatures.array().nullish(),
	oldestCrossRefCreated: z.string().nullish(),
	mostRecentCrossRefUpdated: z.string().nullish(),
});
const SequenceSourceOrganism = z.looseObject({
	scientificName: z.string().nullish(),
	commonName: z.string().nullish(),
	taxonId: z.number().nullish(),
});
const SequenceSourceProteomes = z.looseObject({
	id: z.string().nullish(),
	component: z.string().nullish(),
});
export const SequenceSource = z.looseObject({
	database: z.string().nullish(),
	id: z.string().nullish(),
	versionI: z.number().nullish(),
	version: z.number().nullish(),
	active: z.boolean().nullish(),
	created: z.string().nullish(),
	lastUpdated: z.string().nullish(),
	geneName: z.string().nullish(),
	proteinName: z.string().nullish(),
	organism: SequenceSourceOrganism.nullish(),
	ncbiGi: z.string().nullish(),
	proteomes: SequenceSourceProteomes.array().nullish(),
	chain: z.string().nullish(),
});
const ProteomeTaxonomy = z.looseObject({
	scientificName: z.string().nullish(),
	taxonId: z.number().nullish(),
	mnemonic: z.string().nullish(),
	commonName: z.string().nullish(),
	synonyms: z.string().array().nullish(),
});
const ProteomeComponentsGenomeAnnotation = z.looseObject({
	source: z.string().nullish(),
});
const ProteomeComponents = z.looseObject({
	name: z.string().nullish(),
	description: z.string().nullish(),
	proteinCount: z.number().nullish(),
	genomeAnnotation: ProteomeComponentsGenomeAnnotation.nullish(),
	proteomeCrossReferences:
		ProteinCommentsCofactorsCofactorCrossReference.array().nullish(),
});
const ProteomeCitations = z.looseObject({
	id: z.string().nullish(),
	citationType: z.string().nullish(),
	authors: z.string().array().nullish(),
	citationCrossReferences:
		ProteinCommentsCofactorsCofactorCrossReference.array().nullish(),
	title: z.string().nullish(),
	publicationDate: z.string().nullish(),
	journal: z.string().nullish(),
	firstPage: z.string().nullish(),
	lastPage: z.string().nullish(),
	volume: z.string().nullish(),
	authoringGroup: z.string().array().nullish(),
	submissionDatabase: z.string().nullish(),
});
const ProteomeProteomeCompletenessReportBuscoReport = z.looseObject({
	complete: z.number().nullish(),
	completeSingle: z.number().nullish(),
	completeDuplicated: z.number().nullish(),
	fragmented: z.number().nullish(),
	missing: z.number().nullish(),
	total: z.number().nullish(),
	lineageDb: z.string().nullish(),
	score: z.number().nullish(),
});
const ProteomeProteomeCompletenessReportCpdReport = z.looseObject({
	proteomeCount: z.number().nullish(),
	stdCdss: z.number().nullish(),
	averageCdss: z.number().nullish(),
	confidence: z.number().nullish(),
	status: z.string().nullish(),
});
const ProteomeProteomeCompletenessReport = z.looseObject({
	buscoReport: ProteomeProteomeCompletenessReportBuscoReport.nullish(),
	cpdReport: ProteomeProteomeCompletenessReportCpdReport.nullish(),
});
const ProteomeGenomeAssembly = z.looseObject({
	assemblyId: z.string().nullish(),
	genomeAssemblyUrl: z.string().nullish(),
	level: z.string().nullish(),
	source: z.string().nullish(),
});
const ProteomeGenomeAnnotation = z.looseObject({
	source: z.string().nullish(),
	url: z.string().nullish(),
});
const ProteomeTaxonLineage = z.looseObject({
	scientificName: z.string().nullish(),
	taxonId: z.number().nullish(),
	rank: z.string().nullish(),
	hidden: z.boolean().nullish(),
	commonName: z.string().nullish(),
	synonyms: z.string().array().nullish(),
});
const ProteomeProteomeStatistics = z.looseObject({
	reviewedProteinCount: z.number().nullish(),
	unreviewedProteinCount: z.number().nullish(),
	isoformProteinCount: z.number().nullish(),
});
const ProteomePanproteomeTaxon = z.looseObject({
	taxonId: z.number().nullish(),
});
const ProteomeRelatedProteomes = z.looseObject({
	proteomeId: z.string().nullish(),
	similarity: z.number().nullish(),
	taxonomy: ProteomePanproteomeTaxon.nullish(),
});
export const Proteome = z.looseObject({
	id: z.string().nullish(),
	description: z.string().nullish(),
	taxonomy: ProteomeTaxonomy.nullish(),
	modified: z.string().nullish(),
	proteomeType: z.string().nullish(),
	strain: z.string().nullish(),
	components: ProteomeComponents.array().nullish(),
	citations: ProteomeCitations.array().nullish(),
	annotationScore: z.number().nullish(),
	superkingdom: z.string().nullish(),
	proteomeCompletenessReport: ProteomeProteomeCompletenessReport.nullish(),
	genomeAssembly: ProteomeGenomeAssembly.nullish(),
	geneCount: z.number().nullish(),
	proteinCount: z.number().nullish(),
	genomeAnnotation: ProteomeGenomeAnnotation.nullish(),
	taxonLineage: ProteomeTaxonLineage.array().nullish(),
	proteomeStatistics: ProteomeProteomeStatistics.nullish(),
	panproteomeTaxon: ProteomePanproteomeTaxon.nullish(),
	relatedProteomes: ProteomeRelatedProteomes.array().nullish(),
	exclusionReasons: z.string().array().nullish(),
});
const GeneCanonicalProtein = z.looseObject({
	id: z.string().nullish(),
	sequence: ProteinSequence.nullish(),
	entryType: z.string().nullish(),
	uniProtkbId: z.string().nullish(),
	proteinName: z.string().nullish(),
	organism: ClusterCommonTaxon.nullish(),
	geneName: z.string().nullish(),
	proteinExistence: z.string().nullish(),
	flagType: z.string().nullish(),
	sequenceVersion: z.number().nullish(),
});
export const Gene = z.looseObject({
	proteomeId: z.string().nullish(),
	canonicalProtein: GeneCanonicalProtein.nullish(),
	relatedProteins: GeneCanonicalProtein.array().nullish(),
});
const TaxonStatistics = z.looseObject({
	reviewedProteinCount: z.number().nullish(),
	unreviewedProteinCount: z.number().nullish(),
	referenceProteomeCount: z.number().nullish(),
	proteomeCount: z.number().nullish(),
});
const TaxonHosts = z.looseObject({
	scientificName: z.string().nullish(),
	commonName: z.string().nullish(),
	taxonId: z.number().nullish(),
	mnemonic: z.string().nullish(),
});
const TaxonStrains = z.looseObject({
	name: z.string().nullish(),
	synonyms: z.string().array().nullish(),
});
export const Taxon = z.looseObject({
	scientificName: z.string().nullish(),
	commonName: z.string().nullish(),
	taxonId: z.number().nullish(),
	mnemonic: z.string().nullish(),
	parent: ProteinOrganismHosts.nullish(),
	rank: z.string().nullish(),
	hidden: z.boolean().nullish(),
	active: z.boolean().nullish(),
	otherNames: z.string().array().nullish(),
	lineage: ProteomeTaxonLineage.array().nullish(),
	links: z.string().array().nullish(),
	statistics: TaxonStatistics.nullish(),
	hosts: TaxonHosts.array().nullish(),
	strains: TaxonStrains.array().nullish(),
	synonyms: z.string().array().nullish(),
});
const KeywordGeneOntologies = z.looseObject({
	goId: z.string().nullish(),
	name: z.string().nullish(),
});
const KeywordStatistics = z.looseObject({
	reviewedProteinCount: z.number().nullish(),
	unreviewedProteinCount: z.number().nullish(),
});
export const Keyword = z.looseObject({
	keyword: ProteinFeaturesLigandPart.nullish(),
	definition: z.string().nullish(),
	synonyms: z.string().array().nullish(),
	geneOntologies: KeywordGeneOntologies.array().nullish(),
	parents: open.array().nullish(),
	category: ProteinFeaturesLigandPart.nullish(),
	statistics: KeywordStatistics.nullish(),
	children: open.array().nullish(),
	links: z.string().array().nullish(),
});
export const Location = z.looseObject({
	name: z.string().nullish(),
	id: z.string().nullish(),
	definition: z.string().nullish(),
	content: z.string().nullish(),
	statistics: KeywordStatistics.nullish(),
	category: z.string().nullish(),
	geneOntologies: KeywordGeneOntologies.array().nullish(),
	references: z.string().array().nullish(),
	synonyms: z.string().array().nullish(),
	isA: open.array().nullish(),
	partOf: open.array().nullish(),
	note: z.string().nullish(),
	keyword: ProteinFeaturesLigandPart.nullish(),
	links: z.string().array().nullish(),
});
const DiseaseCrossReferences = z.looseObject({
	databaseType: z.string().nullish(),
	id: z.string().nullish(),
	properties: z.string().array().nullish(),
});
export const Disease = z.looseObject({
	name: z.string().nullish(),
	id: z.string().nullish(),
	acronym: z.string().nullish(),
	definition: z.string().nullish(),
	alternativeNames: z.string().array().nullish(),
	crossReferences: DiseaseCrossReferences.array().nullish(),
	keywords: ProteinFeaturesLigandPart.array().nullish(),
	statistics: KeywordStatistics.nullish(),
});
const CitationCitation = z.looseObject({
	id: z.string().nullish(),
	citationType: z.string().nullish(),
	authors: z.string().array().nullish(),
	citationCrossReferences:
		ProteinCommentsCofactorsCofactorCrossReference.array().nullish(),
	title: z.string().nullish(),
	publicationDate: z.string().nullish(),
	journal: z.string().nullish(),
	firstPage: z.string().nullish(),
	lastPage: z.string().nullish(),
	volume: z.string().nullish(),
	completeAuthorList: z.boolean().nullish(),
	literatureAbstract: z.string().nullish(),
	submissionDatabase: z.string().nullish(),
	institute: z.string().nullish(),
	address: z.string().nullish(),
	authoringGroup: z.string().array().nullish(),
});
export const Citation = z.looseObject({
	citation: CitationCitation.nullish(),
	statistics: PublicationStatistics.nullish(),
});
export const Database = z.looseObject({
	name: z.string().nullish(),
	id: z.string().nullish(),
	abbrev: z.string().nullish(),
	linkType: z.string().nullish(),
	servers: z.string().array().nullish(),
	dbUrl: z.string().nullish(),
	category: z.string().nullish(),
	statistics: KeywordStatistics.nullish(),
	pubMedId: z.string().nullish(),
	doiId: z.string().nullish(),
});
const RuleInformationFusion = z.looseObject({
	nters: z.string().array().nullish(),
});
const RuleInformation = z.looseObject({
	version: z.string().nullish(),
	oldRuleNum: z.string().nullish(),
	dataClass: z.string().nullish(),
	uniProtIds: z.string().array().nullish(),
	names: z.string().array().nullish(),
	fusion: RuleInformationFusion.nullish(),
	related: z.string().array().nullish(),
	uniProtAccessions: z.string().array().nullish(),
	duplicates: z.string().array().nullish(),
	plasmaIds: z.string().array().nullish(),
});
export const Rule = z.looseObject({
	uniRuleId: z.string().nullish(),
	information: RuleInformation.nullish(),
	mainRule: open.nullish(),
	statistics: KeywordStatistics.nullish(),
	createdDate: z.string().nullish(),
	modifiedDate: z.string().nullish(),
	otherRules: open.array().nullish(),
	samFeatureSets: open.array().nullish(),
	positionFeatureSets: open.array().nullish(),
});
export const listOf = <T extends z.ZodType>(record: T) =>
	z.looseObject({
		results: record.array(),
		total: z.number().nullish(),
		next_cursor: z.string().nullish(),
		note: z.string().nullish(),
	});
export const Exported = z.object({
	text: z.string(),
	total: z.number().nullable(),
	next_cursor: z.string().nullable(),
	note: z.string().optional(),
});
export const VersionDiff = z.looseObject({
	accession: z.string(),
	diffInfo: z
		.looseObject({
			diff: z.string().nullish(),
			entry1: z
				.looseObject({
					entryVersion: z.number().nullish(),
					content: z.string().nullish(),
				})
				.nullish(),
			entry2: z
				.looseObject({
					entryVersion: z.number().nullish(),
					content: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export const JobStatus = z.looseObject({
	jobStatus: z.string(),
	errors: z
		.looseObject({ code: z.number().nullish(), message: z.string().nullish() })
		.array()
		.nullish(),
});
export const Mapped = z.looseObject({
	results: z
		.looseObject({
			from: z.string(),
			to: z.union([z.string(), z.record(z.string(), open)]),
		})
		.array()
		.nullish(),
	failedIds: z.string().array().nullish(),
	total: z.number().nullish(),
	next_cursor: z.string().nullish(),
});
export const MappingFields = z.looseObject({
	groups: z
		.looseObject({
			groupName: z.string(),
			items: z
				.looseObject({
					displayName: z.string(),
					name: z.string(),
					from: z.boolean(),
					to: z.boolean(),
					ruleId: z.number().nullish(),
				})
				.array(),
		})
		.array(),
	rules: z
		.looseObject({
			ruleId: z.number(),
			tos: z.string().array(),
			defaultTo: z.string().nullish(),
			taxonId: z.boolean().nullish(),
		})
		.array(),
});
export const FieldGroups = z.record(z.string(), open).array();
