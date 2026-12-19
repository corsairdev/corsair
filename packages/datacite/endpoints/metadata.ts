import { z } from 'zod';

// Writable JSON attributes in https://support.datacite.org/reference/post_dois.
// Keep the DOI and event out of user metadata so an edit cannot register a DOI.
const text = z.string().trim().min(1);
const lang = text.optional();
const url = z
	.string()
	.max(8192)
	.refine((value) => {
		if (!/^https?:\/\//i.test(value) || /[\s\\]/.test(value)) return false;
		try {
			const parsed = new URL(value);
			return !parsed.username && !parsed.password && Boolean(parsed.hostname);
		} catch {
			return false;
		}
	});
const schemeUri = url.optional();
const publicationYear = z.union([
	z.number().int().min(1000).max(9999),
	z.string().regex(/^[1-9]\d{3}$/),
]);
const resourceType = z.enum([
	'Audiovisual',
	'Award',
	'Book',
	'BookChapter',
	'Collection',
	'ComputationalNotebook',
	'ConferencePaper',
	'ConferenceProceeding',
	'DataPaper',
	'Dataset',
	'Dissertation',
	'Event',
	'Image',
	'Instrument',
	'InteractiveResource',
	'Journal',
	'JournalArticle',
	'Model',
	'OutputManagementPlan',
	'PeerReview',
	'PhysicalObject',
	'Poster',
	'Preprint',
	'Presentation',
	'Project',
	'Report',
	'Service',
	'Software',
	'Sound',
	'Standard',
	'StudyRegistration',
	'Text',
	'Workflow',
	'Other',
]);
const identifierType = z.enum([
	'ARK',
	'arXiv',
	'bibcode',
	'CSTR',
	'DOI',
	'EAN13',
	'EISSN',
	'Handle',
	'IGSN',
	'ISBN',
	'ISSN',
	'ISTC',
	'LISSN',
	'LSID',
	'PMID',
	'PURL',
	'RAiD',
	'RRID',
	'SWHID',
	'UPC',
	'URL',
	'URN',
	'w3id',
]);
const relationType = z.enum([
	'IsCitedBy',
	'Cites',
	'IsSupplementTo',
	'IsSupplementedBy',
	'IsContinuedBy',
	'Continues',
	'IsDescribedBy',
	'Describes',
	'HasMetadata',
	'IsMetadataFor',
	'HasVersion',
	'IsVersionOf',
	'IsNewVersionOf',
	'IsPreviousVersionOf',
	'IsPartOf',
	'HasPart',
	'IsPublishedIn',
	'IsReferencedBy',
	'References',
	'IsDocumentedBy',
	'Documents',
	'IsCompiledBy',
	'Compiles',
	'IsVariantFormOf',
	'IsOriginalFormOf',
	'IsIdenticalTo',
	'IsReviewedBy',
	'Reviews',
	'IsDerivedFrom',
	'IsSourceOf',
	'IsRequiredBy',
	'Requires',
	'IsObsoletedBy',
	'Obsoletes',
	'IsCollectedBy',
	'Collects',
	'IsTranslationOf',
	'HasTranslation',
	'Other',
]);
const contributorType = z.enum([
	'ContactPerson',
	'DataCollector',
	'DataCurator',
	'DataManager',
	'Distributor',
	'Editor',
	'HostingInstitution',
	'Producer',
	'ProjectLeader',
	'ProjectManager',
	'ProjectMember',
	'RegistrationAgency',
	'RegistrationAuthority',
	'RelatedPerson',
	'Researcher',
	'ResearchGroup',
	'RightsHolder',
	'Sponsor',
	'Supervisor',
	'Translator',
	'WorkPackageLeader',
	'Other',
]);
const name = {
	name: text,
	nameType: z.enum(['Personal', 'Organizational']).optional(),
	givenName: text.optional(),
	familyName: text.optional(),
};
const author = z.strictObject({
	...name,
	lang,
	nameIdentifiers: z
		.array(
			z.strictObject({
				nameIdentifier: text,
				nameIdentifierScheme: text,
				schemeUri,
			}),
		)
		.optional(),
	affiliation: z
		.array(
			z.union([
				text,
				z.strictObject({
					name: text,
					affiliationIdentifier: text.optional(),
					affiliationIdentifierScheme: text.optional(),
					schemeUri,
				}),
			]),
		)
		.optional(),
});
const titles = z
	.array(
		z.strictObject({
			title: text,
			lang,
			titleType: z
				.enum(['AlternativeTitle', 'Subtitle', 'TranslatedTitle', 'Other'])
				.optional(),
		}),
	)
	.min(1);
const point = z.strictObject({
	pointLatitude: z.number().min(-90).max(90),
	pointLongitude: z.number().min(-180).max(180),
});
const publication = {
	creators: z.array(author).min(1),
	titles,
	publisher: z.union([
		text,
		z.strictObject({
			name: text,
			lang,
			publisherIdentifier: text.optional(),
			publisherIdentifierScheme: text.optional(),
			schemeUri,
		}),
	]),
	publicationYear,
	types: z.strictObject({
		resourceTypeGeneral: resourceType,
		resourceType: text.optional(),
	}),
	url: url.describe('HTTP or HTTPS landing page for this DOI.'),
};
const optional = {
	contentUrl: z.array(url),
	language: text,
	version: text,
	sizes: z.array(text),
	formats: z.array(text),
	contributors: z.array(author.extend({ contributorType })),
	subjects: z.array(
		z.strictObject({
			subject: text,
			subjectScheme: text.optional(),
			classificationCode: text.optional(),
			valueUri: url.optional(),
			schemeUri,
			lang,
		}),
	),
	dates: z.array(
		z.strictObject({
			date: text,
			dateInformation: text.nullish(),
			dateType: z.enum([
				'Accepted',
				'Available',
				'Copyrighted',
				'Collected',
				'Coverage',
				'Created',
				'Issued',
				'Submitted',
				'Updated',
				'Valid',
				'Withdrawn',
				'Other',
			]),
		}),
	),
	alternateIdentifiers: z.array(
		z.strictObject({
			alternateIdentifier: text,
			alternateIdentifierType: text,
		}),
	),
	relatedIdentifiers: z.array(
		z.strictObject({
			relatedIdentifier: text,
			relatedIdentifierType: identifierType,
			relationType,
			resourceTypeGeneral: resourceType.nullish(),
			relatedMetadataScheme: text.optional(),
			schemeUri,
			schemeType: text.nullish(),
			relationTypeInformation: text.optional(),
		}),
	),
	relatedItems: z.array(
		z.strictObject({
			relatedItemType: resourceType,
			relationType,
			relatedItemIdentifier: z
				.strictObject({
					relatedItemIdentifier: text,
					relatedItemIdentifierType: identifierType,
					relatedMetadataScheme: text.optional(),
					schemeURI: url.optional(),
					schemeType: text.optional(),
				})
				.optional(),
			relationTypeInformation: text.optional(),
			creators: z.array(z.strictObject(name)).optional(),
			contributors: z
				.array(z.strictObject({ ...name, contributorType }))
				.optional(),
			titles: titles.optional(),
			publisher: text.optional(),
			publicationYear: publicationYear.optional(),
			volume: text.optional(),
			issue: text.optional(),
			number: text.optional(),
			numberType: z.enum(['Article', 'Chapter', 'Report', 'Other']).optional(),
			firstPage: text.optional(),
			lastPage: text.optional(),
			edition: text.optional(),
		}),
	),
	rightsList: z.array(
		z.strictObject({
			rights: text,
			rightsUri: url.optional(),
			rightsIdentifier: text.optional(),
			rightsIdentifierScheme: text.optional(),
			schemeUri,
			lang,
		}),
	),
	descriptions: z.array(
		z.strictObject({
			description: text,
			lang,
			descriptionType: z.enum([
				'Abstract',
				'Methods',
				'SeriesInformation',
				'TableOfContents',
				'TechnicalInfo',
				'Other',
			]),
		}),
	),
	geoLocations: z.array(
		z
			.strictObject({
				geoLocationPlace: text.optional(),
				geoLocationPoint: point.optional(),
				geoLocationBox: z
					.strictObject({
						westBoundLongitude: point.shape.pointLongitude,
						eastBoundLongitude: point.shape.pointLongitude,
						southBoundLatitude: point.shape.pointLatitude,
						northBoundLatitude: point.shape.pointLatitude,
					})
					.optional(),
				geoLocationPolygon: z
					.array(
						z.strictObject({
							polygonPoint: point,
							inPolygonPoint: point.optional(),
						}),
					)
					.min(4)
					.optional(),
			})
			.refine((location) =>
				Object.values(location).some((v) => v !== undefined),
			),
	),
	fundingReferences: z.array(
		z.strictObject({
			funderName: text,
			funderIdentifier: text.optional(),
			funderIdentifierType: z
				.enum(['Crossref Funder ID', 'GRID', 'ISNI', 'ROR', 'Other'])
				.optional(),
			schemeUri,
			awardNumber: text.optional(),
			awardUri: url.optional(),
			awardTitle: text.optional(),
		}),
	),
};
export const fullMetadata = z
	.strictObject(optional)
	.partial()
	.extend(publication);
export const metadataChanges = fullMetadata
	.partial()
	.refine((changes) =>
		Object.values(changes).some((value) => value !== undefined),
	)
	.describe(
		'Supply only the fields to replace. Each array replaces that entire property.',
	);
