import { z } from 'zod';

export const key = z.string().regex(/^[A-Z0-9]{8}$/);
export const newKey = z
	.string()
	.regex(/^[23456789ABCDEFGHIJKLMNPQRSTUVWXYZ]{8}$/);
export const version = z.int().nonnegative();
export const libraryId = z.int().positive();
const text = z.string().min(1);
const maybe = z.string().nullish();
const permission = z.object({
	library: z.boolean().optional(),
	write: z.boolean().optional(),
	notes: z.boolean().optional(),
	files: z.boolean().optional(),
});
// Zotero can echo the API key. Expose only the account and grants.
export const access = z.object({
	userID: libraryId,
	username: z.string(),
	access: z.object({
		user: permission.optional(),
		groups: z
			.record(z.string().regex(/^(?:all|[0-9]+)$/), permission)
			.optional(),
	}),
});
export const group = z.object({
	id: libraryId,
	version,
	data: z.object({
		id: libraryId.optional(),
		name: text,
		owner: libraryId.optional(),
		type: maybe,
		description: maybe,
		url: maybe,
		libraryEditing: maybe,
		libraryReading: maybe,
		fileEditing: maybe,
		admins: z.array(libraryId).optional(),
		members: z.array(libraryId).optional(),
	}),
	meta: z
		.object({
			created: maybe,
			lastModified: maybe,
			numItems: version.optional(),
		})
		.optional(),
});
const library = z.object({
	type: z.enum(['user', 'group']),
	id: libraryId,
	name: z.string().optional(),
});
const meta = z.object({
	numItems: version.optional(),
	numCollections: version.optional(),
	numChildren: z.union([version, z.boolean()]).optional(),
	creatorSummary: maybe,
	parsedDate: maybe,
});
const base = {
	key,
	version,
	library: library.optional(),
	meta: meta.optional(),
};
const relation = z.record(
	z.string(),
	z.union([z.string(), z.array(z.string())]),
);
const creator = z.object({
	creatorType: text,
	name: z.string().optional(),
	firstName: z.string().optional(),
	lastName: z.string().optional(),
});
const tagged = z.object({
	tag: text,
	type: z.union([z.literal(0), z.literal(1)]).optional(),
});
const parent = z.union([key, z.literal(false)]);
const attributes = {
	itemType: text,
	creators: z.array(creator).optional(),
	tags: z.array(tagged).optional(),
	collections: z.array(key).optional(),
	relations: relation.optional(),
	parentItem: parent.optional(),
	note: z.string().optional(),
	dateAdded: z.string().optional(),
	dateModified: z.string().optional(),
	contentType: z.string().optional(),
	linkMode: z.string().optional(),
	charset: z.string().optional(),
	filename: z.string().optional(),
	annotationType: z.string().optional(),
	annotationText: z.string().optional(),
	annotationColor: z.string().optional(),
	annotationPageLabel: z.string().optional(),
	annotationSortIndex: z.string().optional(),
	annotationPosition: z.string().optional(),
	annotationComment: z.string().optional(),
	// Bibliographic fields from https://api.zotero.org/schema, across all item types.
	DOI: z.string().optional(),
	ISBN: z.string().optional(),
	ISSN: z.string().optional(),
	PMCID: z.string().optional(),
	PMID: z.string().optional(),
	abstractNote: z.string().optional(),
	accessDate: z.string().optional(),
	applicationNumber: z.string().optional(),
	archive: z.string().optional(),
	archiveID: z.string().optional(),
	archiveLocation: z.string().optional(),
	artworkMedium: z.string().optional(),
	artworkSize: z.string().optional(),
	assignee: z.string().optional(),
	audioFileType: z.string().optional(),
	audioRecordingFormat: z.string().optional(),
	billNumber: z.string().optional(),
	blogTitle: z.string().optional(),
	bookTitle: z.string().optional(),
	callNumber: z.string().optional(),
	caseName: z.string().optional(),
	citationKey: z.string().optional(),
	code: z.string().optional(),
	codeNumber: z.string().optional(),
	codePages: z.string().optional(),
	codeVolume: z.string().optional(),
	committee: z.string().optional(),
	company: z.string().optional(),
	conferenceName: z.string().optional(),
	country: z.string().optional(),
	court: z.string().optional(),
	date: z.string().optional(),
	dateDecided: z.string().optional(),
	dateEnacted: z.string().optional(),
	dictionaryTitle: z.string().optional(),
	distributor: z.string().optional(),
	docketNumber: z.string().optional(),
	documentNumber: z.string().optional(),
	edition: z.string().optional(),
	encyclopediaTitle: z.string().optional(),
	episodeNumber: z.string().optional(),
	eventPlace: z.string().optional(),
	extra: z.string().optional(),
	filingDate: z.string().optional(),
	firstPage: z.string().optional(),
	format: z.string().optional(),
	forumTitle: z.string().optional(),
	genre: z.string().optional(),
	history: z.string().optional(),
	identifier: z.string().optional(),
	institution: z.string().optional(),
	interviewMedium: z.string().optional(),
	issue: z.string().optional(),
	issueDate: z.string().optional(),
	issuingAuthority: z.string().optional(),
	journalAbbreviation: z.string().optional(),
	label: z.string().optional(),
	language: z.string().optional(),
	legalStatus: z.string().optional(),
	legislativeBody: z.string().optional(),
	letterType: z.string().optional(),
	libraryCatalog: z.string().optional(),
	manuscriptType: z.string().optional(),
	mapType: z.string().optional(),
	meetingName: z.string().optional(),
	nameOfAct: z.string().optional(),
	network: z.string().optional(),
	numPages: z.string().optional(),
	number: z.string().optional(),
	numberOfVolumes: z.string().optional(),
	organization: z.string().optional(),
	originalDate: z.string().optional(),
	originalPlace: z.string().optional(),
	originalPublisher: z.string().optional(),
	pages: z.string().optional(),
	partNumber: z.string().optional(),
	partTitle: z.string().optional(),
	patentNumber: z.string().optional(),
	place: z.string().optional(),
	postType: z.string().optional(),
	presentationType: z.string().optional(),
	priorityDate: z.string().optional(),
	priorityNumbers: z.string().optional(),
	proceedingsTitle: z.string().optional(),
	programTitle: z.string().optional(),
	programmingLanguage: z.string().optional(),
	publicLawNumber: z.string().optional(),
	publicationTitle: z.string().optional(),
	publisher: z.string().optional(),
	references: z.string().optional(),
	reportNumber: z.string().optional(),
	reportType: z.string().optional(),
	reporter: z.string().optional(),
	reporterVolume: z.string().optional(),
	repository: z.string().optional(),
	repositoryLocation: z.string().optional(),
	rights: z.string().optional(),
	runningTime: z.string().optional(),
	scale: z.string().optional(),
	section: z.string().optional(),
	series: z.string().optional(),
	seriesNumber: z.string().optional(),
	seriesText: z.string().optional(),
	seriesTitle: z.string().optional(),
	session: z.string().optional(),
	sessionTitle: z.string().optional(),
	shortTitle: z.string().optional(),
	status: z.string().optional(),
	studio: z.string().optional(),
	subject: z.string().optional(),
	system: z.string().optional(),
	thesisType: z.string().optional(),
	title: z.string().optional(),
	type: z.string().optional(),
	university: z.string().optional(),
	url: z.string().optional(),
	versionNumber: z.string().optional(),
	videoRecordingFormat: z.string().optional(),
	volume: z.string().optional(),
	websiteTitle: z.string().optional(),
	websiteType: z.string().optional(),
};
export const itemCreate = z.strictObject({
	...attributes,
	key: newKey.optional(),
});
export const itemReplace = z.strictObject(attributes);
export const itemPatch = itemReplace
	.partial()
	.refine((data) => Object.values(data).some((v) => v !== undefined));
export const itemChange = itemReplace
	.partial()
	.extend({ key, version })
	.refine((data) => Object.keys(data).length > 2);
const itemData = z.looseObject({
	...attributes,
	key: key.optional(),
	version: version.optional(),
	deleted: z.union([z.boolean(), z.number()]).optional(),
});
export const item = z.looseObject({
	...base,
	data: itemData.optional(),
	bib: maybe,
	citation: maybe,
});
export const template = itemData;
export const collectionData = z.strictObject({
	name: text,
	parentCollection: parent.optional(),
	relations: relation.optional(),
});
export const collection = z.object({
	...base,
	data: collectionData
		.extend({ key: key.optional(), version: version.optional() })
		.strip(),
});
const condition = z.object({
	condition: text,
	operator: text,
	value: z.union([z.string(), z.number(), z.boolean()]).optional(),
	required: z.boolean().optional(),
});
export const searchData = z.strictObject({
	name: text,
	conditions: z.array(condition).min(1),
});
export const search = z.object({
	...base,
	data: z.object({ name: text, conditions: z.array(condition) }),
});
export const tag = z.object({
	tag: text,
	type: version.optional(),
	meta: z
		.object({ type: version.optional(), numItems: version.optional() })
		.optional(),
});
export const names = z.array(z.object({ field: text, localized: text }));
export const types = z.array(z.object({ itemType: text, localized: text }));
export const creatorTypes = z.array(
	z.object({ creatorType: text, localized: text }),
);
export const schema = z.object({
	version,
	itemTypes: z.array(
		z.object({
			itemType: text,
			fields: z.array(z.object({ field: text, baseField: text.optional() })),
			creatorTypes: z.array(
				z.object({ creatorType: text, primary: z.boolean().optional() }),
			),
		}),
	),
});
export const deleted = z.object({
	items: z.array(key),
	collections: z.array(key),
	searches: z.array(key),
	tags: z.array(z.string()).optional(),
});
export const versions = z.record(key, version);
export const groupVersions = z.record(
	z.string().regex(/^\d+$/),
	z.union([version, z.string().regex(/^\d+$/)]),
);
export const fulltext = z.object({
	content: z.string(),
	indexedChars: version.optional(),
	totalChars: version.optional(),
	indexedPages: version.optional(),
	totalPages: version.optional(),
});
export const fulltextWrite = z.union([
	z
		.strictObject({
			content: z.string(),
			indexedChars: version,
			totalChars: version,
		})
		.refine((v) => v.indexedChars <= v.totalChars),
	z
		.strictObject({
			content: z.string(),
			indexedPages: version,
			totalPages: version,
		})
		.refine((v) => v.indexedPages <= v.totalPages),
]);
const index = z.string().regex(/^\d+$/);
export const receipt = z.object({ status: z.literal(204) });
export const collectionReceipt = z.union([
	receipt,
	z.object({ status: z.literal(200) }),
	collection,
]);
export function batch<T extends z.ZodType>(resource: T) {
	return z
		.object({
			successful: z.record(index, resource).optional(),
			success: z.record(index, key).optional(),
			unchanged: z.record(index, key),
			failed: z.record(
				index,
				z.object({
					key: key.optional(),
					code: z.union([z.number(), z.string().regex(/^\d+$/)]),
				}),
			),
		})
		.refine((v) => v.successful !== undefined || v.success !== undefined);
}
export type Page<T extends z.ZodType> = z.ZodObject<{
	result: T;
	lastModifiedVersion: z.ZodOptional<typeof version>;
	nextStart: z.ZodOptional<typeof version>;
	totalResults: z.ZodOptional<typeof version>;
	backoff: z.ZodOptional<typeof version>;
}>;
export function page<T extends z.ZodType>(result: T): Page<T> {
	return z.object({
		result,
		lastModifiedVersion: version.optional(),
		nextStart: version.optional(),
		totalResults: version.optional(),
		backoff: version.optional(),
	});
}
