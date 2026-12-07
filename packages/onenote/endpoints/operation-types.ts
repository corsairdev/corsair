// Generated from OneNote's OpenAPI spec (https://github.com/microsoftgraph/msgraph-metadata/blob/060cc9c14be4c609042c96681794009353d936a6/openapi/v1.0/openapi.yaml,
// fetched 2026-12-08); onenote-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type OneNoteJsonValue =
	| null
	| boolean
	| number
	| string
	| OneNoteJsonValue[]
	| { [key: string]: OneNoteJsonValue | undefined };

export const ONENOTE_OPERATION_IDS = [
	'notebooks.copy',
	'notebooks.copyForGroup',
	'notebooks.copyForSite',
	'notebooks.copyForUser',
	'notebooks.create',
	'notebooks.createForGroup',
	'notebooks.createForSite',
	'notebooks.createForUser',
	'notebooks.get',
	'notebooks.getForGroup',
	'notebooks.getForSite',
	'notebooks.getForUser',
	'notebooks.getFromWebUrl',
	'notebooks.getFromWebUrlForUser',
	'notebooks.list',
	'notebooks.listForGroup',
	'notebooks.listForSite',
	'notebooks.listForUser',
	'notebooks.listRecent',
	'notebooks.listRecentForUser',
	'operations.get',
	'operations.getForGroup',
	'operations.getForSite',
	'operations.getForUser',
	'pages.copyToSection',
	'pages.copyToSectionForGroup',
	'pages.copyToSectionForSite',
	'pages.copyToSectionForUser',
	'pages.create',
	'pages.createForGroup',
	'pages.createForSite',
	'pages.createForUser',
	'pages.createInSection',
	'pages.createInSectionForGroup',
	'pages.createInSectionForSite',
	'pages.createInSectionForUser',
	'pages.delete',
	'pages.deleteForGroup',
	'pages.deleteForSite',
	'pages.deleteForUser',
	'pages.get',
	'pages.getContent',
	'pages.getContentForGroup',
	'pages.getContentForSite',
	'pages.getContentForUser',
	'pages.getForGroup',
	'pages.getForSite',
	'pages.getForUser',
	'pages.list',
	'pages.listForGroup',
	'pages.listForSite',
	'pages.listForUser',
	'pages.listInSection',
	'pages.listInSectionForGroup',
	'pages.listInSectionForSite',
	'pages.listInSectionForUser',
	'pages.updateContent',
	'pages.updateContentForGroup',
	'pages.updateContentForSite',
	'pages.updateContentForUser',
	'resources.download',
	'resources.downloadForGroup',
	'resources.downloadForSite',
	'resources.downloadForUser',
	'sectionGroups.createInNotebook',
	'sectionGroups.createInNotebookForGroup',
	'sectionGroups.createInNotebookForSite',
	'sectionGroups.createInNotebookForUser',
	'sectionGroups.get',
	'sectionGroups.getForGroup',
	'sectionGroups.getForSite',
	'sectionGroups.getForUser',
	'sectionGroups.list',
	'sectionGroups.listForGroup',
	'sectionGroups.listForSite',
	'sectionGroups.listForUser',
	'sectionGroups.listInNotebook',
	'sectionGroups.listInNotebookForGroup',
	'sectionGroups.listInNotebookForSite',
	'sectionGroups.listInNotebookForUser',
	'sectionGroups.listInSectionGroup',
	'sectionGroups.listInSectionGroupForGroup',
	'sectionGroups.listInSectionGroupForSite',
	'sectionGroups.listInSectionGroupForUser',
	'sections.copyToNotebook',
	'sections.copyToNotebookForGroup',
	'sections.copyToNotebookForSite',
	'sections.copyToNotebookForUser',
	'sections.copyToSectionGroup',
	'sections.copyToSectionGroupForGroup',
	'sections.copyToSectionGroupForSite',
	'sections.copyToSectionGroupForUser',
	'sections.createInNotebook',
	'sections.createInNotebookForGroup',
	'sections.createInNotebookForSite',
	'sections.createInNotebookForUser',
	'sections.createInSectionGroup',
	'sections.createInSectionGroupForGroup',
	'sections.createInSectionGroupForSite',
	'sections.createInSectionGroupForUser',
	'sections.get',
	'sections.getForGroup',
	'sections.getForSite',
	'sections.getForUser',
	'sections.list',
	'sections.listForGroup',
	'sections.listForSite',
	'sections.listForUser',
	'sections.listInNotebook',
	'sections.listInNotebookForGroup',
	'sections.listInNotebookForSite',
	'sections.listInNotebookForUser',
	'sections.listInSectionGroup',
	'sections.listInSectionGroupForGroup',
	'sections.listInSectionGroupForSite',
	'sections.listInSectionGroupForUser',
] as const;

export type OneNoteOperationId = (typeof ONENOTE_OPERATION_IDS)[number];

export type OneNoteBaseCollectionPaginationCountResponse = {
	'@odata.count'?: number | null;
	'@odata.nextLink'?: string | null;
};

export type OneNoteMicrosoftGraphCopyNotebookModel = {
	createdBy?: string | null;
	createdByIdentity?:
		| (
				| OneNoteMicrosoftGraphIdentitySet
				| Record<string, OneNoteJsonValue>
				| null
		  )
		| null;
	createdTime?: string | null;
	id?: string | null;
	isDefault?: boolean | null;
	isShared?: boolean | null;
	lastModifiedBy?: string | null;
	lastModifiedByIdentity?:
		| (
				| OneNoteMicrosoftGraphIdentitySet
				| Record<string, OneNoteJsonValue>
				| null
		  )
		| null;
	lastModifiedTime?: string | null;
	links?:
		| (
				| OneNoteMicrosoftGraphNotebookLinks
				| Record<string, OneNoteJsonValue>
				| null
		  )
		| null;
	name?: string | null;
	sectionGroupsUrl?: string | null;
	sectionsUrl?: string | null;
	self?: string | null;
	userRole?:
		| (
				| OneNoteMicrosoftGraphOnenoteUserRole
				| Record<string, OneNoteJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type OneNoteMicrosoftGraphEntity = {
	/** The unique identifier for an entity. Read-only. */
	id?: string | null;
	'@odata.type'?: string | null;
};

export type OneNoteMicrosoftGraphExternalLink = {
	/** The URL of the link. */
	href?: string | null;
	'@odata.type'?: string | null;
};

export type OneNoteMicrosoftGraphIdentity = {
	/** The display name of the identity.For drive items, the display name might not always be available or up to date. For example, if a user changes their display name the API might show the new value in a future response, but the items associated with the user don't show up as changed when using delta. */
	displayName?: string | null;
	/** Unique identifier for the identity or actor. For example, in the access reviews decisions API, this property might record the id of the principal, that is, the group, user, or application that's subject to review. */
	id?: string | null;
	'@odata.type'?: string | null;
};

export type OneNoteMicrosoftGraphIdentitySet = {
	/** Optional. The application associated with this action. */
	application?:
		| (OneNoteMicrosoftGraphIdentity | Record<string, OneNoteJsonValue> | null)
		| null;
	/** Optional. The device associated with this action. */
	device?:
		| (OneNoteMicrosoftGraphIdentity | Record<string, OneNoteJsonValue> | null)
		| null;
	/** Optional. The user associated with this action. */
	user?:
		| (OneNoteMicrosoftGraphIdentity | Record<string, OneNoteJsonValue> | null)
		| null;
	'@odata.type'?: string | null;
};

export type OneNoteMicrosoftGraphNotebook =
	OneNoteMicrosoftGraphOnenoteEntityHierarchyModel & {
		/** Indicates whether this is the user's default notebook. Read-only. */
		isDefault?: boolean | null;
		/** Indicates whether the notebook is shared. If true, the contents of the notebook can be seen by people other than the owner. Read-only. */
		isShared?: boolean | null;
		/** Links for opening the notebook. The oneNoteClientURL link opens the notebook in the OneNote native client if it's installed. The oneNoteWebURL link opens the notebook in OneNote on the web. */
		links?:
			| (
					| OneNoteMicrosoftGraphNotebookLinks
					| Record<string, OneNoteJsonValue>
					| null
			  )
			| null;
		/** The URL for the sectionGroups navigation property, which returns all the section groups in the notebook. Read-only. */
		sectionGroupsUrl?: string | null;
		/** The URL for the sections navigation property, which returns all the sections in the notebook. Read-only. */
		sectionsUrl?: string | null;
		/** The possible values are: Owner, Contributor, Reader, None. Owner represents owner-level access to the notebook. Contributor represents read/write access to the notebook. Reader represents read-only access to the notebook. Read-only. */
		userRole?:
			| (
					| OneNoteMicrosoftGraphOnenoteUserRole
					| Record<string, OneNoteJsonValue>
					| null
			  )
			| null;
		'@odata.type'?: string | null;
	};

export type OneNoteMicrosoftGraphNotebookCollectionResponse =
	OneNoteBaseCollectionPaginationCountResponse & {
		value?: Array<OneNoteMicrosoftGraphNotebook> | null;
	};

export type OneNoteMicrosoftGraphNotebookLinks = {
	/** Opens the notebook in the OneNote native client if it's installed. */
	oneNoteClientUrl?:
		| (
				| OneNoteMicrosoftGraphExternalLink
				| Record<string, OneNoteJsonValue>
				| null
		  )
		| null;
	/** Opens the notebook in OneNote on the web. */
	oneNoteWebUrl?:
		| (
				| OneNoteMicrosoftGraphExternalLink
				| Record<string, OneNoteJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type OneNoteMicrosoftGraphOnenoteEntityBaseModel =
	OneNoteMicrosoftGraphEntity & {
		/** The endpoint where you can get details about the page. Read-only. */
		self?: string | null;
		'@odata.type'?: string | null;
	};

export type OneNoteMicrosoftGraphOnenoteEntityHierarchyModel =
	OneNoteMicrosoftGraphOnenoteEntitySchemaObjectModel & {
		/** Identity of the user, device, and application that created the item. Read-only. */
		createdBy?:
			| (
					| OneNoteMicrosoftGraphIdentitySet
					| Record<string, OneNoteJsonValue>
					| null
			  )
			| null;
		/** The name of the notebook. */
		displayName?: string | null;
		/** Identity of the user, device, and application that created the item. Read-only. */
		lastModifiedBy?:
			| (
					| OneNoteMicrosoftGraphIdentitySet
					| Record<string, OneNoteJsonValue>
					| null
			  )
			| null;
		/** The date and time when the notebook was last modified. The timestamp represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. Read-only. */
		lastModifiedDateTime?: string | null;
		'@odata.type'?: string | null;
	};

export type OneNoteMicrosoftGraphOnenoteEntitySchemaObjectModel =
	OneNoteMicrosoftGraphOnenoteEntityBaseModel & {
		/** The date and time when the page was created. The timestamp represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. Read-only. */
		createdDateTime?: string | null;
		'@odata.type'?: string | null;
	};

export type OneNoteMicrosoftGraphOnenoteOperation =
	OneNoteMicrosoftGraphOperation & {
		/** The error returned by the operation. */
		error?:
			| (
					| OneNoteMicrosoftGraphOnenoteOperationError
					| Record<string, OneNoteJsonValue>
					| null
			  )
			| null;
		/** The operation percent complete if the operation is still in running status. */
		percentComplete?: string | null;
		/** The resource id. */
		resourceId?: string | null;
		/** The resource URI for the object. For example, the resource URI for a copied page or section. */
		resourceLocation?: string | null;
		'@odata.type'?: string | null;
	};

export type OneNoteMicrosoftGraphOnenoteOperationError = {
	/** The error code. */
	code?: string | null;
	/** The error message. */
	message?: string | null;
	'@odata.type'?: string | null;
};

export type OneNoteMicrosoftGraphOnenotePage =
	OneNoteMicrosoftGraphOnenoteEntitySchemaObjectModel & {
		/** The page's HTML content. */
		content?: string | null;
		/** The URL for the page's HTML content. Read-only. */
		contentUrl?: string | null;
		/** The unique identifier of the application that created the page. Read-only. */
		createdByAppId?: string | null;
		/** The date and time when the page was last modified. The timestamp represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. Read-only. */
		lastModifiedDateTime?: string | null;
		/** The indentation level of the page. Read-only. */
		level?: number | null;
		/** Links for opening the page. The oneNoteClientURL link opens the page in the OneNote native client if it 's installed. The oneNoteWebUrl link opens the page in OneNote on the web. Read-only. */
		links?:
			| (
					| OneNoteMicrosoftGraphPageLinks
					| Record<string, OneNoteJsonValue>
					| null
			  )
			| null;
		/** The order of the page within its parent section. Read-only. */
		order?: number | null;
		/** The title of the page. */
		title?: string | null;
		userTags?: Array<string | null> | null;
		'@odata.type'?: string | null;
	};

export type OneNoteMicrosoftGraphOnenotePageCollectionResponse =
	OneNoteBaseCollectionPaginationCountResponse & {
		value?: Array<OneNoteMicrosoftGraphOnenotePage> | null;
	};

export type OneNoteMicrosoftGraphOnenoteSection =
	OneNoteMicrosoftGraphOnenoteEntityHierarchyModel & {
		/** Indicates whether this is the user's default section. Read-only. */
		isDefault?: boolean | null;
		/** Links for opening the section. The oneNoteClientURL link opens the section in the OneNote native client if it's installed. The oneNoteWebURL link opens the section in OneNote on the web. */
		links?:
			| (
					| OneNoteMicrosoftGraphSectionLinks
					| Record<string, OneNoteJsonValue>
					| null
			  )
			| null;
		/** The pages endpoint where you can get details for all the pages in the section. Read-only. */
		pagesUrl?: string | null;
		'@odata.type'?: string | null;
	};

export type OneNoteMicrosoftGraphOnenoteSectionCollectionResponse =
	OneNoteBaseCollectionPaginationCountResponse & {
		value?: Array<OneNoteMicrosoftGraphOnenoteSection> | null;
	};

export type OneNoteMicrosoftGraphOnenoteSourceService = string;

export type OneNoteMicrosoftGraphOnenoteUserRole = string;

export type OneNoteMicrosoftGraphOperation = OneNoteMicrosoftGraphEntity & {
	/** The start time of the operation. */
	createdDateTime?: string | null;
	/** The time of the last action of the operation. */
	lastActionDateTime?: string | null;
	/** The current status of the operation: notStarted, running, completed, failed */
	status?:
		| (
				| OneNoteMicrosoftGraphOperationStatus
				| Record<string, OneNoteJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type OneNoteMicrosoftGraphOperationStatus = string;

export type OneNoteMicrosoftGraphPageLinks = {
	/** Opens the page in the OneNote native client if it's installed. */
	oneNoteClientUrl?:
		| (
				| OneNoteMicrosoftGraphExternalLink
				| Record<string, OneNoteJsonValue>
				| null
		  )
		| null;
	/** Opens the page in OneNote on the web. */
	oneNoteWebUrl?:
		| (
				| OneNoteMicrosoftGraphExternalLink
				| Record<string, OneNoteJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type OneNoteMicrosoftGraphRecentNotebook = {
	/** The name of the notebook. */
	displayName?: string | null;
	/** The date and time when the notebook was last modified. The timestamp represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. Read-only. */
	lastAccessedTime?: string | null;
	/** Links for opening the notebook. The oneNoteClientURL link opens the notebook in the OneNote client, if it's installed. The oneNoteWebURL link opens the notebook in OneNote on the web. */
	links?:
		| (
				| OneNoteMicrosoftGraphRecentNotebookLinks
				| Record<string, OneNoteJsonValue>
				| null
		  )
		| null;
	/** The backend store where the Notebook resides, either OneDriveForBusiness or OneDrive. */
	sourceService?:
		| (
				| OneNoteMicrosoftGraphOnenoteSourceService
				| Record<string, OneNoteJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type OneNoteMicrosoftGraphRecentNotebookLinks = {
	/** Opens the notebook in the OneNote native client if it's installed. */
	oneNoteClientUrl?:
		| (
				| OneNoteMicrosoftGraphExternalLink
				| Record<string, OneNoteJsonValue>
				| null
		  )
		| null;
	/** Opens the notebook in OneNote on the web. */
	oneNoteWebUrl?:
		| (
				| OneNoteMicrosoftGraphExternalLink
				| Record<string, OneNoteJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type OneNoteMicrosoftGraphSectionGroup =
	OneNoteMicrosoftGraphOnenoteEntityHierarchyModel & {
		/** The URL for the sectionGroups navigation property, which returns all the section groups in the section group. Read-only. */
		sectionGroupsUrl?: string | null;
		/** The URL for the sections navigation property, which returns all the sections in the section group. Read-only. */
		sectionsUrl?: string | null;
		'@odata.type'?: string | null;
	};

export type OneNoteMicrosoftGraphSectionGroupCollectionResponse =
	OneNoteBaseCollectionPaginationCountResponse & {
		value?: Array<OneNoteMicrosoftGraphSectionGroup> | null;
	};

export type OneNoteMicrosoftGraphSectionLinks = {
	/** Opens the section in the OneNote native client if it's installed. */
	oneNoteClientUrl?:
		| (
				| OneNoteMicrosoftGraphExternalLink
				| Record<string, OneNoteJsonValue>
				| null
		  )
		| null;
	/** Opens the section in OneNote on the web. */
	oneNoteWebUrl?:
		| (
				| OneNoteMicrosoftGraphExternalLink
				| Record<string, OneNoteJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type OneNoteOperationInputs = {
	'notebooks.copy': {
		/** The unique identifier of notebook */
		notebookId: string;
		groupId?: string | null;
		renameAs?: string | null;
		notebookFolder?: string | null;
		siteCollectionId?: string | null;
		siteId?: string | null;
	};
	'notebooks.copyForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		renameAs?: string | null;
		notebookFolder?: string | null;
		siteCollectionId?: string | null;
		siteId?: string | null;
	};
	'notebooks.copyForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		groupId?: string | null;
		renameAs?: string | null;
		notebookFolder?: string | null;
		siteCollectionId?: string | null;
	};
	'notebooks.copyForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		groupId?: string | null;
		renameAs?: string | null;
		notebookFolder?: string | null;
		siteCollectionId?: string | null;
		siteId?: string | null;
	};
	'notebooks.create': {
		displayName: string;
	};
	'notebooks.createForGroup': {
		/** The unique identifier of group */
		groupId: string;
		displayName: string;
	};
	'notebooks.createForSite': {
		/** The unique identifier of site */
		siteId: string;
		displayName: string;
	};
	'notebooks.createForUser': {
		/** The unique identifier of user */
		userId: string;
		displayName: string;
	};
	'notebooks.get': {
		/** The unique identifier of notebook */
		notebookId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'notebooks.getForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'notebooks.getForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'notebooks.getForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'notebooks.getFromWebUrl': {
		webUrl?: string | null;
	};
	'notebooks.getFromWebUrlForUser': {
		/** The unique identifier of user */
		userId: string;
		webUrl?: string | null;
	};
	'notebooks.list': {
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'notebooks.listForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'notebooks.listForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'notebooks.listForUser': {
		/** The unique identifier of user */
		userId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'notebooks.listRecent': {
		/** Usage: includePersonalNotebooks={includePersonalNotebooks} */
		includePersonalNotebooks: boolean;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'notebooks.listRecentForUser': {
		/** The unique identifier of user */
		userId: string;
		/** Usage: includePersonalNotebooks={includePersonalNotebooks} */
		includePersonalNotebooks: boolean;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'operations.get': {
		/** The unique identifier of onenoteOperation */
		onenoteOperationId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'operations.getForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of onenoteOperation */
		onenoteOperationId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'operations.getForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of onenoteOperation */
		onenoteOperationId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'operations.getForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of onenoteOperation */
		onenoteOperationId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'pages.copyToSection': {
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		id: string | null;
		groupId?: string | null;
		siteCollectionId?: string | null;
		siteId?: string | null;
	};
	'pages.copyToSectionForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		id: string | null;
		siteCollectionId?: string | null;
		siteId?: string | null;
	};
	'pages.copyToSectionForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		id: string | null;
		groupId?: string | null;
		siteCollectionId?: string | null;
	};
	'pages.copyToSectionForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		id: string | null;
		groupId?: string | null;
		siteCollectionId?: string | null;
		siteId?: string | null;
	};
	'pages.create': {
		/** The page HTML. Use <title> to name the page. */
		html: string;
		/** Optional named multipart attachments referenced by name: in the HTML. */
		attachments?: Array<{
			/** MIME part name referenced in the page HTML. */
			name: string;
			file: FileInput;
		}>;
	};
	'pages.createForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The page HTML. Use <title> to name the page. */
		html: string;
		/** Optional named multipart attachments referenced by name: in the HTML. */
		attachments?: Array<{
			/** MIME part name referenced in the page HTML. */
			name: string;
			file: FileInput;
		}>;
	};
	'pages.createForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The page HTML. Use <title> to name the page. */
		html: string;
		/** Optional named multipart attachments referenced by name: in the HTML. */
		attachments?: Array<{
			/** MIME part name referenced in the page HTML. */
			name: string;
			file: FileInput;
		}>;
	};
	'pages.createForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The page HTML. Use <title> to name the page. */
		html: string;
		/** Optional named multipart attachments referenced by name: in the HTML. */
		attachments?: Array<{
			/** MIME part name referenced in the page HTML. */
			name: string;
			file: FileInput;
		}>;
	};
	'pages.createInSection': {
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		/** The page HTML. Use <title> to name the page. */
		html: string;
		/** Optional named multipart attachments referenced by name: in the HTML. */
		attachments?: Array<{
			/** MIME part name referenced in the page HTML. */
			name: string;
			file: FileInput;
		}>;
	};
	'pages.createInSectionForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		/** The page HTML. Use <title> to name the page. */
		html: string;
		/** Optional named multipart attachments referenced by name: in the HTML. */
		attachments?: Array<{
			/** MIME part name referenced in the page HTML. */
			name: string;
			file: FileInput;
		}>;
	};
	'pages.createInSectionForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		/** The page HTML. Use <title> to name the page. */
		html: string;
		/** Optional named multipart attachments referenced by name: in the HTML. */
		attachments?: Array<{
			/** MIME part name referenced in the page HTML. */
			name: string;
			file: FileInput;
		}>;
	};
	'pages.createInSectionForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		/** The page HTML. Use <title> to name the page. */
		html: string;
		/** Optional named multipart attachments referenced by name: in the HTML. */
		attachments?: Array<{
			/** MIME part name referenced in the page HTML. */
			name: string;
			file: FileInput;
		}>;
	};
	'pages.delete': {
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		/** ETag */
		ifMatch?: string;
	};
	'pages.deleteForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		/** ETag */
		ifMatch?: string;
	};
	'pages.deleteForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		/** ETag */
		ifMatch?: string;
	};
	'pages.deleteForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		/** ETag */
		ifMatch?: string;
	};
	'pages.get': {
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'pages.getContent': {
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		/** Include generated HTML IDs for subsequent updates. */
		includeIDs?: boolean;
	};
	'pages.getContentForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		/** Include generated HTML IDs for subsequent updates. */
		includeIDs?: boolean;
	};
	'pages.getContentForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		/** Include generated HTML IDs for subsequent updates. */
		includeIDs?: boolean;
	};
	'pages.getContentForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		/** Include generated HTML IDs for subsequent updates. */
		includeIDs?: boolean;
	};
	'pages.getForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'pages.getForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'pages.getForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'pages.list': {
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'pages.listForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'pages.listForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'pages.listForUser': {
		/** The unique identifier of user */
		userId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'pages.listInSection': {
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'pages.listInSectionForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'pages.listInSectionForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'pages.listInSectionForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'pages.updateContent': {
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		body: Array<{
			target: string;
			action: 'append' | 'prepend' | 'insert' | 'replace';
			position?: 'before' | 'after';
			content: string;
		}>;
	};
	'pages.updateContentForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		body: Array<{
			target: string;
			action: 'append' | 'prepend' | 'insert' | 'replace';
			position?: 'before' | 'after';
			content: string;
		}>;
	};
	'pages.updateContentForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		body: Array<{
			target: string;
			action: 'append' | 'prepend' | 'insert' | 'replace';
			position?: 'before' | 'after';
			content: string;
		}>;
	};
	'pages.updateContentForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of onenotePage */
		onenotePageId: string;
		body: Array<{
			target: string;
			action: 'append' | 'prepend' | 'insert' | 'replace';
			position?: 'before' | 'after';
			content: string;
		}>;
	};
	'resources.download': {
		/** The unique identifier of onenoteResource */
		onenoteResourceId: string;
	};
	'resources.downloadForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of onenoteResource */
		onenoteResourceId: string;
	};
	'resources.downloadForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of onenoteResource */
		onenoteResourceId: string;
	};
	'resources.downloadForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of onenoteResource */
		onenoteResourceId: string;
	};
	'sectionGroups.createInNotebook': {
		/** The unique identifier of notebook */
		notebookId: string;
		displayName: string;
	};
	'sectionGroups.createInNotebookForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		displayName: string;
	};
	'sectionGroups.createInNotebookForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		displayName: string;
	};
	'sectionGroups.createInNotebookForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		displayName: string;
	};
	'sectionGroups.get': {
		/** The unique identifier of sectionGroup */
		sectionGroupId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'sectionGroups.getForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of sectionGroup */
		sectionGroupId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'sectionGroups.getForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of sectionGroup */
		sectionGroupId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'sectionGroups.getForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of sectionGroup */
		sectionGroupId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'sectionGroups.list': {
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sectionGroups.listForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sectionGroups.listForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sectionGroups.listForUser': {
		/** The unique identifier of user */
		userId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sectionGroups.listInNotebook': {
		/** The unique identifier of notebook */
		notebookId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sectionGroups.listInNotebookForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sectionGroups.listInNotebookForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sectionGroups.listInNotebookForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sectionGroups.listInSectionGroup': {
		/** The unique identifier of sectionGroup */
		sectionGroupId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sectionGroups.listInSectionGroupForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of sectionGroup */
		sectionGroupId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sectionGroups.listInSectionGroupForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of sectionGroup */
		sectionGroupId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sectionGroups.listInSectionGroupForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of sectionGroup */
		sectionGroupId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sections.copyToNotebook': {
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		id: string | null;
		groupId?: string | null;
		renameAs?: string | null;
		siteCollectionId?: string | null;
		siteId?: string | null;
	};
	'sections.copyToNotebookForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		id: string | null;
		renameAs?: string | null;
		siteCollectionId?: string | null;
		siteId?: string | null;
	};
	'sections.copyToNotebookForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		id: string | null;
		groupId?: string | null;
		renameAs?: string | null;
		siteCollectionId?: string | null;
	};
	'sections.copyToNotebookForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		id: string | null;
		groupId?: string | null;
		renameAs?: string | null;
		siteCollectionId?: string | null;
		siteId?: string | null;
	};
	'sections.copyToSectionGroup': {
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		id: string | null;
		groupId?: string | null;
		renameAs?: string | null;
		siteCollectionId?: string | null;
		siteId?: string | null;
	};
	'sections.copyToSectionGroupForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		id: string | null;
		renameAs?: string | null;
		siteCollectionId?: string | null;
		siteId?: string | null;
	};
	'sections.copyToSectionGroupForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		id: string | null;
		groupId?: string | null;
		renameAs?: string | null;
		siteCollectionId?: string | null;
	};
	'sections.copyToSectionGroupForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		id: string | null;
		groupId?: string | null;
		renameAs?: string | null;
		siteCollectionId?: string | null;
		siteId?: string | null;
	};
	'sections.createInNotebook': {
		/** The unique identifier of notebook */
		notebookId: string;
		displayName: string;
	};
	'sections.createInNotebookForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		displayName: string;
	};
	'sections.createInNotebookForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		displayName: string;
	};
	'sections.createInNotebookForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		displayName: string;
	};
	'sections.createInSectionGroup': {
		/** The unique identifier of sectionGroup */
		sectionGroupId: string;
		displayName: string;
	};
	'sections.createInSectionGroupForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of sectionGroup */
		sectionGroupId: string;
		displayName: string;
	};
	'sections.createInSectionGroupForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of sectionGroup */
		sectionGroupId: string;
		displayName: string;
	};
	'sections.createInSectionGroupForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of sectionGroup */
		sectionGroupId: string;
		displayName: string;
	};
	'sections.get': {
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'sections.getForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'sections.getForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'sections.getForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of onenoteSection */
		onenoteSectionId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'sections.list': {
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sections.listForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sections.listForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sections.listForUser': {
		/** The unique identifier of user */
		userId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sections.listInNotebook': {
		/** The unique identifier of notebook */
		notebookId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sections.listInNotebookForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sections.listInNotebookForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sections.listInNotebookForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of notebook */
		notebookId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sections.listInSectionGroup': {
		/** The unique identifier of sectionGroup */
		sectionGroupId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sections.listInSectionGroupForGroup': {
		/** The unique identifier of group */
		groupId: string;
		/** The unique identifier of sectionGroup */
		sectionGroupId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sections.listInSectionGroupForSite': {
		/** The unique identifier of site */
		siteId: string;
		/** The unique identifier of sectionGroup */
		sectionGroupId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'sections.listInSectionGroupForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of sectionGroup */
		sectionGroupId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
};

export type OneNoteOperationOutputs = {
	'notebooks.copy': string;
	'notebooks.copyForGroup': string;
	'notebooks.copyForSite': string;
	'notebooks.copyForUser': string;
	'notebooks.create': OneNoteMicrosoftGraphNotebook;
	'notebooks.createForGroup': OneNoteMicrosoftGraphNotebook;
	'notebooks.createForSite': OneNoteMicrosoftGraphNotebook;
	'notebooks.createForUser': OneNoteMicrosoftGraphNotebook;
	'notebooks.get': OneNoteMicrosoftGraphNotebook;
	'notebooks.getForGroup': OneNoteMicrosoftGraphNotebook;
	'notebooks.getForSite': OneNoteMicrosoftGraphNotebook;
	'notebooks.getForUser': OneNoteMicrosoftGraphNotebook;
	'notebooks.getFromWebUrl':
		| OneNoteMicrosoftGraphCopyNotebookModel
		| Record<string, OneNoteJsonValue>
		| null;
	'notebooks.getFromWebUrlForUser':
		| OneNoteMicrosoftGraphCopyNotebookModel
		| Record<string, OneNoteJsonValue>
		| null;
	'notebooks.list': OneNoteMicrosoftGraphNotebookCollectionResponse;
	'notebooks.listForGroup': OneNoteMicrosoftGraphNotebookCollectionResponse;
	'notebooks.listForSite': OneNoteMicrosoftGraphNotebookCollectionResponse;
	'notebooks.listForUser': OneNoteMicrosoftGraphNotebookCollectionResponse;
	'notebooks.listRecent': OneNoteBaseCollectionPaginationCountResponse & {
		value?: Array<OneNoteMicrosoftGraphRecentNotebook> | null;
	};
	'notebooks.listRecentForUser': OneNoteBaseCollectionPaginationCountResponse & {
		value?: Array<OneNoteMicrosoftGraphRecentNotebook> | null;
	};
	'operations.get': OneNoteMicrosoftGraphOnenoteOperation;
	'operations.getForGroup': OneNoteMicrosoftGraphOnenoteOperation;
	'operations.getForSite': OneNoteMicrosoftGraphOnenoteOperation;
	'operations.getForUser': OneNoteMicrosoftGraphOnenoteOperation;
	'pages.copyToSection': string;
	'pages.copyToSectionForGroup': string;
	'pages.copyToSectionForSite': string;
	'pages.copyToSectionForUser': string;
	'pages.create': OneNoteMicrosoftGraphOnenotePage;
	'pages.createForGroup': OneNoteMicrosoftGraphOnenotePage;
	'pages.createForSite': OneNoteMicrosoftGraphOnenotePage;
	'pages.createForUser': OneNoteMicrosoftGraphOnenotePage;
	'pages.createInSection': OneNoteMicrosoftGraphOnenotePage;
	'pages.createInSectionForGroup': OneNoteMicrosoftGraphOnenotePage;
	'pages.createInSectionForSite': OneNoteMicrosoftGraphOnenotePage;
	'pages.createInSectionForUser': OneNoteMicrosoftGraphOnenotePage;
	'pages.delete': {
		/** OneNote accepted the call; it answered with no body. */
		success: true;
	};
	'pages.deleteForGroup': {
		/** OneNote accepted the call; it answered with no body. */
		success: true;
	};
	'pages.deleteForSite': {
		/** OneNote accepted the call; it answered with no body. */
		success: true;
	};
	'pages.deleteForUser': {
		/** OneNote accepted the call; it answered with no body. */
		success: true;
	};
	'pages.get': OneNoteMicrosoftGraphOnenotePage;
	'pages.getContent': {
		/** The response body as text. */
		text: string;
		/** The content type OneNote answered with. */
		contentType: string | null;
	};
	'pages.getContentForGroup': {
		/** The response body as text. */
		text: string;
		/** The content type OneNote answered with. */
		contentType: string | null;
	};
	'pages.getContentForSite': {
		/** The response body as text. */
		text: string;
		/** The content type OneNote answered with. */
		contentType: string | null;
	};
	'pages.getContentForUser': {
		/** The response body as text. */
		text: string;
		/** The content type OneNote answered with. */
		contentType: string | null;
	};
	'pages.getForGroup': OneNoteMicrosoftGraphOnenotePage;
	'pages.getForSite': OneNoteMicrosoftGraphOnenotePage;
	'pages.getForUser': OneNoteMicrosoftGraphOnenotePage;
	'pages.list': OneNoteMicrosoftGraphOnenotePageCollectionResponse;
	'pages.listForGroup': OneNoteMicrosoftGraphOnenotePageCollectionResponse;
	'pages.listForSite': OneNoteMicrosoftGraphOnenotePageCollectionResponse;
	'pages.listForUser': OneNoteMicrosoftGraphOnenotePageCollectionResponse;
	'pages.listInSection': OneNoteMicrosoftGraphOnenotePageCollectionResponse;
	'pages.listInSectionForGroup': OneNoteMicrosoftGraphOnenotePageCollectionResponse;
	'pages.listInSectionForSite': OneNoteMicrosoftGraphOnenotePageCollectionResponse;
	'pages.listInSectionForUser': OneNoteMicrosoftGraphOnenotePageCollectionResponse;
	'pages.updateContent': {
		/** OneNote accepted the call; it answered with no body. */
		success: true;
	};
	'pages.updateContentForGroup': {
		/** OneNote accepted the call; it answered with no body. */
		success: true;
	};
	'pages.updateContentForSite': {
		/** OneNote accepted the call; it answered with no body. */
		success: true;
	};
	'pages.updateContentForUser': {
		/** OneNote accepted the call; it answered with no body. */
		success: true;
	};
	'resources.download': FileOutput;
	'resources.downloadForGroup': FileOutput;
	'resources.downloadForSite': FileOutput;
	'resources.downloadForUser': FileOutput;
	'sectionGroups.createInNotebook': OneNoteMicrosoftGraphSectionGroup;
	'sectionGroups.createInNotebookForGroup': OneNoteMicrosoftGraphSectionGroup;
	'sectionGroups.createInNotebookForSite': OneNoteMicrosoftGraphSectionGroup;
	'sectionGroups.createInNotebookForUser': OneNoteMicrosoftGraphSectionGroup;
	'sectionGroups.get': OneNoteMicrosoftGraphSectionGroup;
	'sectionGroups.getForGroup': OneNoteMicrosoftGraphSectionGroup;
	'sectionGroups.getForSite': OneNoteMicrosoftGraphSectionGroup;
	'sectionGroups.getForUser': OneNoteMicrosoftGraphSectionGroup;
	'sectionGroups.list': OneNoteMicrosoftGraphSectionGroupCollectionResponse;
	'sectionGroups.listForGroup': OneNoteMicrosoftGraphSectionGroupCollectionResponse;
	'sectionGroups.listForSite': OneNoteMicrosoftGraphSectionGroupCollectionResponse;
	'sectionGroups.listForUser': OneNoteMicrosoftGraphSectionGroupCollectionResponse;
	'sectionGroups.listInNotebook': OneNoteMicrosoftGraphSectionGroupCollectionResponse;
	'sectionGroups.listInNotebookForGroup': OneNoteMicrosoftGraphSectionGroupCollectionResponse;
	'sectionGroups.listInNotebookForSite': OneNoteMicrosoftGraphSectionGroupCollectionResponse;
	'sectionGroups.listInNotebookForUser': OneNoteMicrosoftGraphSectionGroupCollectionResponse;
	'sectionGroups.listInSectionGroup': OneNoteMicrosoftGraphSectionGroupCollectionResponse;
	'sectionGroups.listInSectionGroupForGroup': OneNoteMicrosoftGraphSectionGroupCollectionResponse;
	'sectionGroups.listInSectionGroupForSite': OneNoteMicrosoftGraphSectionGroupCollectionResponse;
	'sectionGroups.listInSectionGroupForUser': OneNoteMicrosoftGraphSectionGroupCollectionResponse;
	'sections.copyToNotebook': string;
	'sections.copyToNotebookForGroup': string;
	'sections.copyToNotebookForSite': string;
	'sections.copyToNotebookForUser': string;
	'sections.copyToSectionGroup': string;
	'sections.copyToSectionGroupForGroup': string;
	'sections.copyToSectionGroupForSite': string;
	'sections.copyToSectionGroupForUser': string;
	'sections.createInNotebook': OneNoteMicrosoftGraphOnenoteSection;
	'sections.createInNotebookForGroup': OneNoteMicrosoftGraphOnenoteSection;
	'sections.createInNotebookForSite': OneNoteMicrosoftGraphOnenoteSection;
	'sections.createInNotebookForUser': OneNoteMicrosoftGraphOnenoteSection;
	'sections.createInSectionGroup': OneNoteMicrosoftGraphOnenoteSection;
	'sections.createInSectionGroupForGroup': OneNoteMicrosoftGraphOnenoteSection;
	'sections.createInSectionGroupForSite': OneNoteMicrosoftGraphOnenoteSection;
	'sections.createInSectionGroupForUser': OneNoteMicrosoftGraphOnenoteSection;
	'sections.get': OneNoteMicrosoftGraphOnenoteSection;
	'sections.getForGroup': OneNoteMicrosoftGraphOnenoteSection;
	'sections.getForSite': OneNoteMicrosoftGraphOnenoteSection;
	'sections.getForUser': OneNoteMicrosoftGraphOnenoteSection;
	'sections.list': OneNoteMicrosoftGraphOnenoteSectionCollectionResponse;
	'sections.listForGroup': OneNoteMicrosoftGraphOnenoteSectionCollectionResponse;
	'sections.listForSite': OneNoteMicrosoftGraphOnenoteSectionCollectionResponse;
	'sections.listForUser': OneNoteMicrosoftGraphOnenoteSectionCollectionResponse;
	'sections.listInNotebook': OneNoteMicrosoftGraphOnenoteSectionCollectionResponse;
	'sections.listInNotebookForGroup': OneNoteMicrosoftGraphOnenoteSectionCollectionResponse;
	'sections.listInNotebookForSite': OneNoteMicrosoftGraphOnenoteSectionCollectionResponse;
	'sections.listInNotebookForUser': OneNoteMicrosoftGraphOnenoteSectionCollectionResponse;
	'sections.listInSectionGroup': OneNoteMicrosoftGraphOnenoteSectionCollectionResponse;
	'sections.listInSectionGroupForGroup': OneNoteMicrosoftGraphOnenoteSectionCollectionResponse;
	'sections.listInSectionGroupForSite': OneNoteMicrosoftGraphOnenoteSectionCollectionResponse;
	'sections.listInSectionGroupForUser': OneNoteMicrosoftGraphOnenoteSectionCollectionResponse;
};
