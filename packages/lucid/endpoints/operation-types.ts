// Generated from Lucid's OpenAPI spec (https://developer.lucid.co/reference/overview,
// fetched 2026-12-08); lucid-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type LucidJsonValue =
	| null
	| boolean
	| number
	| string
	| LucidJsonValue[]
	| { [key: string]: LucidJsonValue | undefined };

export const LUCID_OPERATION_IDS = [
	'accounts.me.get',
	'accounts.meClassifications.list',
	'accounts.meDocuments.get',
	'accounts.meDocuments.search',
	'accounts.meDocuments.update',
	'accounts.meLegalHoldDocuments.list',
	'accounts.meLegalHolds.create',
	'accounts.meLegalHolds.list',
	'accounts.meLegalHolds.update',
	'accounts.meLegalHoldsRelease.create',
	'accounts.meLegalHoldsUsers.add',
	'accounts.meLegalHoldsUsers.list',
	'accounts.meLegalHoldsUsers.remove',
	'accounts.meStatuses.list',
	'auditLogs.get',
	'auditLogs.query.create',
	'credentials.aws.create',
	'credentials.aws.update',
	'credentials.awsExternalId.get',
	'credentials.azure.create',
	'credentials.azure.update',
	'credentials.delete',
	'credentials.get',
	'credentials.googleCloud.create',
	'credentials.googleCloud.update',
	'credentials.list',
	'dataSources.aws.createByAwsDataSourceId',
	'dataSources.aws.createResource',
	'dataSources.aws.update',
	'dataSources.awsRegions.list',
	'dataSources.awsResources.list',
	'dataSources.awsStatus.getByJobReferenceId',
	'dataSources.awsStatus.getForSource',
	'dataSources.awsUpload.create',
	'dataSources.azure.createByAzureDataSourceId',
	'dataSources.azure.createResource',
	'dataSources.azure.update',
	'dataSources.azureResources.list',
	'dataSources.azureStatus.getByJobReferenceId',
	'dataSources.azureStatus.getForSource',
	'dataSources.azureUpload.create',
	'dataSources.delete',
	'dataSources.get',
	'dataSources.googleCloud.createByGoogleCloudDataSourceId',
	'dataSources.googleCloud.createResource',
	'dataSources.googleCloud.update',
	'dataSources.googleCloudResources.list',
	'dataSources.googleCloudStatus.getByJobReferenceId',
	'dataSources.googleCloudStatus.getForSource',
	'dataSources.googleCloudUpload.create',
	'dataSources.list',
	'documents.cloudAws.create',
	'documents.cloudAwsStatus.get',
	'documents.cloudAwsSync.create',
	'documents.cloudAwsSyncStatus.get',
	'documents.cloudAwsViewTemplates.list',
	'documents.cloudAzure.create',
	'documents.cloudAzureStatus.get',
	'documents.cloudAzureSync.create',
	'documents.cloudAzureSyncStatus.get',
	'documents.cloudAzureViewTemplates.list',
	'documents.cloudGoogleCloud.create',
	'documents.cloudGoogleCloudStatus.get',
	'documents.cloudGoogleCloudSync.create',
	'documents.cloudGoogleCloudSyncStatus.get',
	'documents.cloudGoogleCloudViewTemplates.list',
	'documents.copy.create',
	'documents.create',
	'documents.describeLink',
	'documents.exportJobs.create',
	'documents.exportJobs.get',
	'documents.get',
	'documents.images.get',
	'documents.import',
	'documents.importJobs.create',
	'documents.importJobs.get',
	'documents.importStandard',
	'documents.mermaidDiagrams.createDocument',
	'documents.mermaidDiagrams.createInDocument',
	'documents.mermaidDiagrams.get',
	'documents.mermaidDiagrams.list',
	'documents.mermaidDiagrams.update',
	'documents.replaceContent',
	'documents.requestAccess',
	'documents.search',
	'documents.sharesTeams.delete',
	'documents.sharesTeams.get',
	'documents.sharesTeams.replace',
	'documents.sharesUsers.delete',
	'documents.sharesUsers.get',
	'documents.sharesUsers.list',
	'documents.sharesUsers.replace',
	'documents.threads.create',
	'documents.threads.list',
	'documents.threadsComments.create',
	'documents.threadsComments.list',
	'documents.trash',
	'documents.update',
	'feedback.create',
	'folders.contents.list',
	'folders.create',
	'folders.get',
	'folders.restore',
	'folders.rootContents.list',
	'folders.search',
	'folders.sharesGroups.delete',
	'folders.sharesGroups.get',
	'folders.sharesGroups.list',
	'folders.sharesGroups.replace',
	'folders.sharesTeams.delete',
	'folders.sharesTeams.get',
	'folders.sharesTeams.replace',
	'folders.sharesUsers.delete',
	'folders.sharesUsers.get',
	'folders.sharesUsers.list',
	'folders.sharesUsers.replace',
	'folders.trash',
	'folders.update',
	'repositories.create',
	'repositories.get',
	'repositories.groups.add',
	'repositories.groups.list',
	'repositories.groups.remove',
	'repositories.list',
	'repositories.users.add',
	'repositories.users.list',
	'repositories.users.remove',
	'shapeLibraries.custom.list',
	'shapeLibraries.customShapes.get',
	'shapeLibraries.customShapes.list',
	'shapeLibraries.installed.list',
	'shapeLibraries.installedShapes.get',
	'shapeLibraries.installedShapes.list',
	'shapeLibraries.standard.list',
	'shapeLibraries.standardShapes.get',
	'shapeLibraries.standardShapes.list',
	'shareLink.accept.create',
	'subscriptions.get',
	'subscriptions.licenses.list',
	'subscriptions.list',
	'teams.archive',
	'teams.create',
	'teams.get',
	'teams.list',
	'teams.restore',
	'teams.update',
	'teams.users.add',
	'teams.users.list',
	'teams.users.remove',
	'transferUserContent.create',
	'users.get',
	'users.getProfile',
	'users.licenses.create',
	'users.licenses.list',
	'users.list',
	'users.searchByEmail',
] as const;

export type LucidOperationId = (typeof LUCID_OPERATION_IDS)[number];

/** An absolute point on the page canvas. */
export type LucidAbsolutePointInput = {
	/** The x-coordinate. Must be between -1200000 and 1200000, inclusive. */
	x: number;
	/** The y-coordinate. Must be between -1200000 and 1200000, inclusive. */
	y: number;
};

export type LucidAddRepositoryUserRequestInput = {
	/** Unique identifier of the user to add or update */
	userId: number;
	role: LucidRepositoryRoleInput;
};

/** AWS credential ID */
export type LucidAwsCredentialIdInput = string;

export type LucidAwsDataSourceFilterInput = {
	awsTags?: Array<LucidTagOrLabelInput>;
	/** Whether to include resources that do not have any tags */
	includeUntaggedResources?: boolean;
	/** The AWS resource groups to include in the model */
	resourceGroups?: Array<string>;
};

export type LucidAwsDataSourceForModelCreationInput = {
	dataSourceId: LucidAwsDataSourceIdInput;
	/** Filter to apply when creating a model with the AWS data source */
	filter?: LucidAwsDataSourceFilterInput;
};

/** AWS data source ID */
export type LucidAwsDataSourceIdInput = string;

/** Azure credential ID */
export type LucidAzureCredentialIdInput = string;

/** The type of Azure environment the credential is for */
export type LucidAzureCredentialLinkTypeInput = 'global' | 'government';

export type LucidAzureDataSourceFilterInput = {
	azureTags?: Array<LucidTagOrLabelInput>;
	/** Whether to include resources that do not have any tags */
	includeUntaggedResources?: boolean;
	/** The Azure resource groups to include in the model */
	resourceGroups?: Array<string>;
};

export type LucidAzureDataSourceForModelCreationInput = {
	dataSourceId: LucidAzureDataSourceIdInput;
	/** Filter to apply when creating a model with the Azure data source */
	filter?: LucidAzureDataSourceFilterInput;
};

/** Azure data source ID */
export type LucidAzureDataSourceIdInput = string;

/** Bootstrap data can be attached to the created document to be consumed by a specific Extension Package. */
export type LucidBootstrapDataInput = {
	/** Id of the extension package which will consume this data */
	packageId: string;
	/** Name of the editor extension which will consume this data. Note this is the name field of an editor extension found in your manifest.json file. */
	extensionName: string;
	/** Minimum version of the extension package which will consume this data */
	minimumVersion: string;
	/** Data to provide to the extension package */
	data: { [key: string]: string };
};

/** The bounding box that defines a shape's position and size on the page. */
export type LucidBoundingBoxInput = {
	/** The x-coordinate of the top-left corner. */
	x: number;
	/** The y-coordinate of the top-left corner. */
	y: number;
	/** The width of the bounding box. */
	w: number;
	/** The height of the bounding box. */
	h: number;
};

/** Cloud credential ID with provider prefix */
export type LucidCloudCredentialIdInput = string;

/** The Lucid Suite product types that can be created. */
export type LucidCreatableProductInput = 'lucidchart' | 'lucidspark';

/** Cloud data source ID */
export type LucidDataSourceIdInput = string;

/** The visual style of a line endpoint. */
export type LucidEndpointStyleInput =
	| 'none'
	| 'aggregation'
	| 'arrow'
	| 'hollowArrow'
	| 'openArrow'
	| 'async1'
	| 'async2'
	| 'closedSquare'
	| 'openSquare'
	| 'bpmnConditional'
	| 'bpmnDefault'
	| 'closedCircle'
	| 'openCircle'
	| 'composition'
	| 'exactlyOne'
	| 'generalization'
	| 'many'
	| 'nesting'
	| 'one'
	| 'oneOrMore'
	| 'zeroOrMore'
	| 'zeroOrOne';

/** * folder - Folders can live in other folders, team folders, or the root of a user’s folder manager ("My Documents"). A folder in "My Documents" will have a null parent field. * team - Team folders can never live in another folder and are always located in the "Team Folders" section of a user's… */
export type LucidFolderTypeInput = 'folder' | 'team';

/** Google Cloud credential ID */
export type LucidGoogleCloudCredentialIdInput = string;

export type LucidGoogleCloudDataSourceFilterInput = {
	googleCloudLabels?: Array<LucidTagOrLabelInput>;
	/** Whether to include resources that do not have any labels */
	includeUnlabeledResources?: boolean;
};

export type LucidGoogleCloudDataSourceForModelCreationInput = {
	dataSourceId: LucidGoogleCloudDataSourceIdInput;
	/** Filter to apply when creating a model with the Google Cloud data source */
	filter?: LucidGoogleCloudDataSourceFilterInput;
};

/** Google Cloud data source ID */
export type LucidGoogleCloudDataSourceIdInput = string;

/** Unique identifier for an asynchronous job */
export type LucidJobReferenceIdInput = string;

/** Defines the content of a document using the Lucid Standard Import format, including pages, shapes, and lines. Mutually exclusive with `extensionBootstrapData`. */
export type LucidLucidReplacementContentInput = {
	/** The version of the Lucid Standard Import format. */
	version: 1;
	/** List of pages to create in the document. At least one page is required. */
	pages: Array<LucidLucidReplacementPageInput>;
	/** List of data collections to associate with the document. */
	collections?: Array<LucidLucidStandardImportCollectionInput>;
	documentSettings?: LucidLucidStandardImportDocumentSettingsInput;
};

/** A page definition within a Lucid Standard Import document. */
export type LucidLucidReplacementPageInput = {
	/** Unique identifier for the page within the import. */
	id: string;
	/** The title of the page. */
	title: string;
	/** List of shapes to place on the page. */
	shapes?: Array<LucidLucidStandardImportShapeInput>;
	/** List of lines to place on the page. */
	lines?: Array<LucidLucidStandardImportLineInput>;
	/** List of groups to create on the page. */
	groups?: Array<LucidLucidStandardImportGroupInput>;
	/** List of layers to create on the page. */
	layers?: Array<LucidLucidStandardImportLayerInput>;
	/** Custom key-value data to attach to the page. */
	customData?: Array<LucidLucidStandardImportCustomPageDatumInput>;
	/** Replacement accepts only static shapes. */
	dataBackedShapes?: [];
	settings?: LucidLucidStandardImportPageSettingsInput;
};

/** An interactive action attached to a shape. The `type` field determines the action kind. */
export type LucidLucidStandardImportActionInput =
	| LucidLucidStandardImportUrlActionInput
	| LucidLucidStandardImportGotoPageActionInput
	| LucidLucidStandardImportGotoDocumentActionInput
	| LucidLucidStandardImportToggleLayerActionInput
	| LucidLucidStandardImportShowLayerActionInput
	| LucidLucidStandardImportHideLayerActionInput;

/** A data collection to associate with the document. Exactly one of `dataSource` or `values` must be provided — providing both or neither is an error. */
export type LucidLucidStandardImportCollectionInput =
	| { id: string; dataSource: string; values?: never }
	| {
			id: string;
			dataSource?: never;
			values: Array<Record<string, LucidJsonValue>>;
	  };

/** A solid color fill. */
export type LucidLucidStandardImportColorFillInput = {
	type: 'color';
	/** Fill color as a hex color string. */
	color: string;
};

/** Defines the content of a document using the Lucid Standard Import format, including pages, shapes, and lines. Mutually exclusive with `extensionBootstrapData`. */
export type LucidLucidStandardImportContentInput = {
	/** The version of the Lucid Standard Import format. */
	version: 1;
	/** List of pages to create in the document. At least one page is required. */
	pages: Array<LucidLucidStandardImportPageInput>;
	/** List of data collections to associate with the document. */
	collections?: Array<LucidLucidStandardImportCollectionInput>;
	documentSettings?: LucidLucidStandardImportDocumentSettingsInput;
};

/** A custom key-value pair attached to an item. */
export type LucidLucidStandardImportCustomDatumInput = {
	/** The data key. */
	key: string;
	/** The data value. */
	value: string;
};

/** A custom key-value pair attached to a page, optionally globally inherited. */
export type LucidLucidStandardImportCustomPageDatumInput = {
	/** The data key. */
	key: string;
	/** The data value. */
	value: string;
	/** When true, this data is globally inherited. */
	global?: boolean;
};

/** A custom page size with explicit dimensions. */
export type LucidLucidStandardImportCustomPageSizeInput = {
	/** Width of the page. Must be between 1.0 and 20000.0, inclusive. */
	w: number;
	/** Height of the page. Must be between 1.0 and 20000.0, inclusive. */
	h: number;
};

/** Document-level settings for a Lucid Standard Import. */
export type LucidLucidStandardImportDocumentSettingsInput = {
	/** The measurement unit for the document. Defaults to inches (`in`) if not specified. */
	units?: 'in' | 'cm' | 'px' | 'pt';
};

/** An endpoint of a line. The `type` field determines how the endpoint is positioned. - `shapeEndpoint`: Connects to a shape by its ID. - `positionEndpoint`: Connects to an absolute position on the page. - `lineEndpoint`: Connects to another line at a relative position. */
export type LucidLucidStandardImportEndpointInput =
	| LucidLucidStandardImportShapeEndpointInput
	| LucidLucidStandardImportPositionEndpointInput
	| LucidLucidStandardImportLineEndpointInput;

/** Fill style for a shape. The `type` field determines the fill kind. - `color`: A solid color fill. - `image`: An image fill, either by URL or by reference to an image in the import archive. */
export type LucidLucidStandardImportFillInput =
	| LucidLucidStandardImportColorFillInput
	| LucidLucidStandardImportImageFillInput;

/** A data-backed shape generator that automatically creates shapes from data. The `type` field determines which generator is used. */
export type LucidLucidStandardImportGeneratorInput = {
	/** The type of generator. */
	type: 'orgChart' | 'mindMap' | 'assistedLayout' | 'umlSequence';
};

/** Navigate to a page in another document. */
export type LucidLucidStandardImportGotoDocumentActionInput = {
	type: 'gotoDocument';
	/** The ID of the target document. */
	documentId: string;
	/** The ID of the target page within the document. */
	pageId: string;
	/** Whether to open in a new window. */
	newWindow?: boolean;
};

/** Navigate to a page in the current document. */
export type LucidLucidStandardImportGotoPageActionInput = {
	type: 'gotoPage';
	/** The ID of the target page. */
	pageId: string;
};

/** A group of items on a page. */
export type LucidLucidStandardImportGroupInput = {
	/** Unique identifier for the group. */
	id: string;
	/** List of item IDs (shapes, lines, groups) contained in this group. An item can belong to only one group. If an item ID is specified in multiple groups, it is assigned to the first group encountered, and all subsequent references to that item ID are ignored. */
	items?: Array<string>;
	/** Custom key-value data to attach to the group. */
	customData?: Array<LucidLucidStandardImportCustomDatumInput>;
	/** Links to data collection entries. */
	linkedData?: Array<LucidLucidStandardImportLinkedDatumInput>;
	/** A note to attach to the group. */
	note?: string;
	/** The z-order of the group on the page. */
	zIndex?: number;
};

/** Hide layers. */
export type LucidLucidStandardImportHideLayerActionInput = {
	type: 'hideLayer';
	/** List of layer names to hide. */
	layers: Array<string>;
};

/** An image fill, either by URL or by reference to an image in the import archive. */
export type LucidLucidStandardImportImageFillInput = {
	type: 'image';
	/** URL of the image. Use this or `ref`, not both. */
	url?: string;
	/** Reference to an image in the import archive. Use this or `url`, not both. */
	ref?: string;
	/** How the image should be scaled within the shape. */
	imageScale?: 'fill' | 'page' | 'shape';
};

/** A layer on a page. Layers can contain shapes, lines, and groups. */
export type LucidLucidStandardImportLayerInput = {
	/** Unique identifier for the layer. */
	id: string;
	/** The display name of the layer. */
	title: string;
	/** List of item IDs (shapes, lines, groups) contained in this layer. An item can belong to only one layer. If an item ID is specified in multiple layers, it is assigned to the first layer encountered, and all subsequent references to that item ID are ignored. */
	items?: Array<string>;
	/** Custom key-value data to attach to the layer. */
	customData?: Array<LucidLucidStandardImportCustomDatumInput>;
	/** Links to data collection entries. */
	linkedData?: Array<LucidLucidStandardImportLinkedDatumInput>;
	/** A note to attach to the layer. */
	note?: string;
	/** The index order of the layer. */
	layerIndex?: number;
};

/** A line definition within a page. */
export type LucidLucidStandardImportLineInput = {
	/** Unique identifier for the line within the import. */
	id: string;
	/** The type of line routing. */
	lineType: 'straight' | 'elbow' | 'curved';
	stroke?: LucidLucidStandardImportStrokeInput;
	endpoint1: LucidLucidStandardImportEndpointInput;
	endpoint2: LucidLucidStandardImportEndpointInput;
	/** Text labels to display along the line. */
	text?: Array<LucidLucidStandardImportLineTextInput>;
	/** Custom key-value data to attach to the line. */
	customData?: Array<LucidLucidStandardImportCustomDatumInput>;
	/** Links to data collection entries. */
	linkedData?: Array<LucidLucidStandardImportLinkedDatumInput>;
	/** Control points for straight lines. */
	joints?: Array<LucidAbsolutePointInput>;
	/** Control points for elbow lines. */
	elbowControlPoints?: Array<LucidAbsolutePointInput>;
	/** Corner radius for elbow line bends. */
	cornerRadius?: number;
	/** The z-order of the line on the page. */
	zIndex?: number;
	/** Whether this line draws a small hump where it crosses other lines. When set, overrides the page-level `lineJumps` setting for this line only. */
	lineJumps?: boolean;
};

/** An endpoint connected to another line. */
export type LucidLucidStandardImportLineEndpointInput = {
	type: 'lineEndpoint';
	style: LucidEndpointStyleInput;
	/** The ID of the line to connect to. */
	lineId: string;
	/** Relative position along the line (0 to 1 inclusive). */
	position: number;
};

/** A text label on a line. */
export type LucidLucidStandardImportLineTextInput = {
	/** The text content. */
	text: string;
	/** Relative position along the line (0 to 1 inclusive). */
	position?: number;
	/** Which side of the line the text appears on. */
	side?: 'top' | 'middle' | 'bottom';
};

/** A reference linking an item to a data collection entry. */
export type LucidLucidStandardImportLinkedDatumInput = {
	/** The ID of the collection containing the data. */
	collectionId: string;
	/** The key identifying the data entry within the collection. */
	key: string;
};

/** A page definition within a Lucid Standard Import document. */
export type LucidLucidStandardImportPageInput = {
	/** Unique identifier for the page within the import. */
	id: string;
	/** The title of the page. */
	title: string;
	/** List of shapes to place on the page. */
	shapes?: Array<LucidLucidStandardImportShapeInput>;
	/** List of lines to place on the page. */
	lines?: Array<LucidLucidStandardImportLineInput>;
	/** List of groups to create on the page. */
	groups?: Array<LucidLucidStandardImportGroupInput>;
	/** List of layers to create on the page. */
	layers?: Array<LucidLucidStandardImportLayerInput>;
	/** Custom key-value data to attach to the page. */
	customData?: Array<LucidLucidStandardImportCustomPageDatumInput>;
	/** List of data-backed shape generators (e.g., org charts, mind maps). */
	dataBackedShapes?: Array<LucidLucidStandardImportGeneratorInput>;
	settings?: LucidLucidStandardImportPageSettingsInput;
};

/** Page-level settings for a Lucid Standard Import page. */
export type LucidLucidStandardImportPageSettingsInput = {
	/** Background fill color for the page as a hex color string. */
	fillColor?: string;
	/** Whether the page uses an infinite canvas. */
	infiniteCanvas?: boolean;
	size?: LucidLucidStandardImportPageSizeInput;
	/** Whether auto-tiling is enabled for the page. */
	autoTiling?: boolean;
	/** Whether lines on this page draw small humps where they cross other lines. Individual lines may override this with their own `lineJumps` setting. */
	lineJumps?: boolean;
};

/** Page size configuration. Either a standard page size with an optional format, or a custom size with explicit dimensions. */
export type LucidLucidStandardImportPageSizeInput =
	| LucidLucidStandardImportStandardPageSizeInput
	| LucidLucidStandardImportCustomPageSizeInput;

/** An endpoint at an absolute position on the page. */
export type LucidLucidStandardImportPositionEndpointInput = {
	type: 'positionEndpoint';
	style: LucidEndpointStyleInput;
	position: LucidAbsolutePointInput;
};

/** A shape definition within a page. The `type` field determines which kind of shape to create. Common shape types include `rectangle`, `circle`, `diamond`, `cloud`, `process`, `document`, `database`, `hexagon`, `octagon`, `pill`, `roundedRectangle`, `triangle`, `isoscelesTriangle`, `stickyNote`,… */
export type LucidLucidStandardImportShapeInput = {
	/** Unique identifier for the shape within the import. Used to reference this shape from lines and groups. */
	id: string;
	/** The type of shape to create. */
	type:
		| 'bpmnActivity'
		| 'bpmnBlackBoxPool'
		| 'bpmnChoreography'
		| 'bpmnConversation'
		| 'bpmnDataObject'
		| 'bpmnDataStore'
		| 'bpmnEvent'
		| 'bpmnGateway'
		| 'bpmnGroup'
		| 'bpmnPool'
		| 'bpmnTextAnnotation'
		| 'braceContainer'
		| 'braceNote'
		| 'bracketContainer'
		| 'circle'
		| 'circleContainer'
		| 'cloud'
		| 'connector'
		| 'cross'
		| 'namedContainer'
		| 'namedShape'
		| 'data'
		| 'database'
		| 'decision'
		| 'delay'
		| 'diamond'
		| 'diamondContainer'
		| 'directAccessStorage'
		| 'display'
		| 'document'
		| 'doubleArrow'
		| 'flexiblePolygon'
		| 'freehandBlock'
		| 'freehandDrawing'
		| 'hexagon'
		| 'hotspot'
		| 'image'
		| 'internalStorage'
		| 'isoscelesTriangle'
		| 'lucidCard'
		| 'manualInput'
		| 'manualOperation'
		| 'merge'
		| 'multipleDocuments'
		| 'note'
		| 'octagon'
		| 'offPageLink'
		| 'or'
		| 'paperTape'
		| 'pentagon'
		| 'pillContainer'
		| 'polyStar'
		| 'predefinedProcess'
		| 'preparation'
		| 'process'
		| 'rectangle'
		| 'rectangleContainer'
		| 'rightTriangle'
		| 'roundedRectangleContainer'
		| 'singleArrow'
		| 'sparkCalloutSquare'
		| 'sparkContainer'
		| 'sparkFrame'
		| 'stickyNote'
		| 'storedData'
		| 'summingJunction'
		| 'swimLanes'
		| 'table'
		| 'terminator'
		| 'text'
		| 'umlClass';
	boundingBox: LucidBoundingBoxInput;
	/** Text content to display inside the shape. */
	text?: string;
	/** Opacity of the shape, from 0 (fully transparent) to 100 (fully opaque). */
	opacity?: number;
	/** A note to attach to the shape. */
	note?: string;
	/** The z-order of the shape on the page. */
	zIndex?: number;
	/** Custom key-value data to attach to the shape. */
	customData?: Array<LucidLucidStandardImportCustomDatumInput>;
	style?: LucidLucidStandardImportStyleInput;
	/** Interactive actions attached to the shape (e.g., navigate to a URL or page). */
	actions?: Array<LucidLucidStandardImportActionInput>;
	/** Links to data collection entries. */
	linkedData?: Array<LucidLucidStandardImportLinkedDatumInput>;
};

/** An endpoint connected to a shape. */
export type LucidLucidStandardImportShapeEndpointInput = {
	type: 'shapeEndpoint';
	style: LucidEndpointStyleInput;
	/** The ID of the shape to connect to. */
	shapeId: string;
	/** Optional relative position on the shape to connect to. If omitted, uses smart auto-linking. */
	position?: LucidRelativePointInput;
};

/** Show layers. */
export type LucidLucidStandardImportShowLayerActionInput = {
	type: 'showLayer';
	/** List of layer names to show. */
	layers: Array<string>;
};

/** A standard named page size. */
export type LucidLucidStandardImportStandardPageSizeInput = {
	/** The standard page size name. */
	type:
		| 'letter'
		| 'legal'
		| 'executive'
		| 'a3'
		| 'a4'
		| 'a5'
		| 'tabloid'
		| 'folio'
		| 'statement';
	/** Page orientation. */
	format?: 'landscape' | 'portrait';
};

/** Stroke styling for a line. */
export type LucidLucidStandardImportStrokeInput = {
	/** Hex color string for the stroke. */
	color?: string;
	/** Stroke thickness. Must be between 0 and 10, inclusive. */
	width?: number;
	/** The stroke dash style. */
	style?: 'solid' | 'dotted' | 'dashed';
};

/** Visual style properties for a shape. */
export type LucidLucidStandardImportStyleInput = {
	fill?: LucidLucidStandardImportFillInput;
	stroke?: LucidLucidStandardImportStrokeInput;
	/** Corner rounding radius for the shape. Must be between 0 and 720, inclusive. */
	rounding?: number;
	/** Text color as a hex color string. */
	textColor?: string;
};

/** Toggle visibility of layers. */
export type LucidLucidStandardImportToggleLayerActionInput = {
	type: 'toggleLayer';
	/** List of layer names to toggle. */
	layers: Array<string>;
};

/** Navigate to an external URL. */
export type LucidLucidStandardImportUrlActionInput = {
	type: 'url';
	/** The target URL. */
	url: string;
	/** Whether to open in a new window. */
	newWindow?: boolean;
};

/** Absolute page coordinates at which to place a Mermaid diagram. */
export type LucidMermaidDiagramPositionInput = {
	/** Horizontal page coordinate. */
	x: number;
	/** Vertical page coordinate. */
	y: number;
};

/** The Lucid Suite product that a document was created in. */
export type LucidProductInput = 'lucidchart' | 'lucidscale' | 'lucidspark';

/** A relative point with coordinates between 0 and 1, inclusive. */
export type LucidRelativePointInput = {
	/** The relative x-coordinate (0 to 1). */
	x: number;
	/** The relative y-coordinate (0 to 1). */
	y: number;
};

/** Determines repository visibility. UNRESTRICTED repositories are visible to all users on the account, RESTRICTED are visible to specific authorized groups and individuals. */
export type LucidRepositoryAccessTypeInput = 'UNRESTRICTED' | 'RESTRICTED';

/** Unique identifier for a repository folder, prefixed with `repo_` */
export type LucidRepositoryIdInput = string;

/** Role of a user on a repository */
export type LucidRepositoryRoleInput = 'REPOSITORY_OWNER' | 'REPOSITORY_MEMBER';

/** Unique identifier for a shape library. */
export type LucidShapeLibraryIdInput = string;

/** Unique identifier of a shape within its library. */
export type LucidShapeLibraryShapeIdInput = string;

/** Roles determine what actions an invitation will grant on a document. Invitations to a document only grant the specified level of access to just that one document. If a link's role is changed, the new role applies immediately to all users who accessed via that link. - `editandshare`: View,… */
export type LucidSharingRoleInput =
	| 'editandshare'
	| 'edit'
	| 'comment'
	| 'view';

/** Class identifier of a standard shape within its library, not the ID of a shape instance on a document. */
export type LucidStandardShapeClassIdInput = string;

/** An AWS or Azure tag, or a Google Cloud label */
export type LucidTagOrLabelInput = {
	/** The tag or label key */
	key: string;
	/** The tag or label value */
	value?: string;
};

/** The role to assign to a user on a team. Team roles determine what permissions a user has on documents shared with the team: - `TEAM_MANAGER`: Can manage team settings, members, and has full access to team content - `EDIT_SHARE_MEMBER`: Can view, comment on, edit, and share team documents -… */
export type LucidTeamRoleInput =
	| 'TEAM_MANAGER'
	| 'EDIT_SHARE_MEMBER'
	| 'EDIT_MEMBER'
	| 'COMMENT_MEMBER'
	| 'VIEW_MEMBER';

/** The type of the team */
export type LucidTeamTypeInput = 'hidden' | 'closed' | 'open';

/** A user with a specific role to add to a team */
export type LucidTeamUserInput = {
	/** The ID of the user to add to the team */
	userId: number;
	role: LucidTeamRoleInput;
};

export type LucidAcceptShareLinkResult = {
	/** The kind of share link that was accepted. */
	InvitationType?: string | null;
	/** The ID of the document whose share link was accepted. Null when the accepted share link is for a folder. */
	DocumentIdOpt?: string | null;
	/** The ID of the folder whose share link was accepted. Null when the accepted share link is for a document. */
	FolderIdOpt?: string | null;
};

/** An account document, using prefixed Team IDs. */
export type LucidAccountDocumentV2 = {
	/** Unique ID of the document */
	documentId?: string | null;
	/** Title of the document */
	title?: string | null;
	/** Link to view the document */
	adminViewUrl?: string | null;
	/** Date and time of when the document was created */
	created?: string | null;
	owner?: {
		/** user or account */
		ownerType?: string | null;
		/** userId or accountId */
		id?: number | null;
		/** For account-owned documents, the type of resource that owns the document. */
		resourceType?: string | null;
		/** ID of the owning resource, prefixed to match `resourceType` - `team_` for `team` and `repo_` for `repository`. `teamFolder` resource IDs are numeric, as folders have no prefixed ID. */
		resourceId?: string | null;
	} | null;
	/** Date and time of when the document was last modified */
	lastModified?: string | null;
	/** If defined, the timestamp when the document was moved to the trash */
	trashed?: string | null;
	/** List of any custom tags assigned to the document */
	customTags?: Array<string> | null;
	product?: LucidProduct | null;
	/** Current assigned status of the document */
	status?: string | null;
	/** Current assigned classification of the document */
	classification?: string | null;
	/** ID of the parent folder */
	parent?: number | null;
	/** List of IDs of users that are collaborators on the document */
	userCollaboratorIds?: Array<number> | null;
	/** List of prefixed IDs of teams that are collaborators on the document */
	teamCollaboratorIds?: Array<string> | null;
};

/** Features available to the account. Unavailable features are omitted, and the list is empty when none are available. Supported feature names: - `enterpriseShield`: Enterprise Shield. - `auditLogs`: Access to the audit log API. - `accountDocumentSearch`: Access to the Search Account Documents API.… */
export type LucidAccountFeatures = Array<string>;

export type LucidAccountInformationResource = {
	/** The unique ID for the authenticated account. */
	id?: number | null;
	/** The name assigned to the account. This field is null if no name has been assigned. Names are usually set by an admin and can be a helpful way to orient a user by informing them about which account an app will interact with. */
	name?: string | null;
	features?: LucidAccountFeatures | null;
};

/** An audit log event, using the prefixed Team ID for `teamTarget` targets. */
export type LucidAuditLogV2 = {
	/** The unique ID for the account. */
	accountId?: number | null;
	/** The time the audit log event occurred. */
	eventTimestamp?: string | null;
	/** Identifies the acting user that triggered the audit log event. */
	actor?: {
		/** The type of actor */
		actorType?: string | null;
		/** The account ID of the actor. */
		actorAccountId?: number | null;
		/** The email address of the actor. */
		actorEmail?: string | null;
		/** The user ID of the actor. */
		actorUserId?: number | null;
		actorClient?: string | null;
		/** Whether the actor is external to the account. */
		actorIsExternal?: boolean | null;
		/** The IP address of the actor. Field is omitted if the actor is the system user. */
		actorIp?: string | null;
	} | null;
	event?: LucidDocumentOpened | null;
	/** A list of objects identifying the target of the audit event. */
	target?: Array<{
		/** The type of the target. */
		targetType?: string | null;
		/** Unique identifier of the target. The type depends on `targetType`: a `team_`-prefixed string for `teamTarget`; numeric for `userTarget`, `folderTarget`, `groupTarget`, and `repositoryTarget`; a UUID string for `documentTarget` and `assetTarget`; an arbitrary string for `emailInvitationTarget`… */
		targetId?: (number | string) | null;
		/** The display name of the target. */
		displayName?: string | null;
		/** The email of the target user. */
		userEmail?: string | null;
		/** Whether the target is external to the organization. */
		isExternal?: boolean | null;
	}> | null;
	/** A flow id identifier. */
	flowId?: string | null;
};

/** A reference to a user's avatar image. When the user has no uploaded avatar, this falls back to their Gravatar image. */
export type LucidAvatar = {
	/** The kind of avatar. Currently always `url`, indicating the avatar is referenced by a link. Additional avatar kinds may be introduced in the future. */
	type?: string | null;
	/** A URL pointing to the user's avatar image. */
	link?: string | null;
};

export type LucidAwsCredentialExternalId = {
	/** External ID to be provided to AWS when creating the trust relationship */
	externalId?: string | null;
};

/** AWS credential ID */
export type LucidAwsCredentialId = string;

export type LucidAwsCredentialObject = {
	credentialId?: LucidAwsCredentialId | null;
	type?: string | null;
	params?: {
		/** Name of the credential */
		name?: string | null;
		/** The AWS resource identifier corresponding to the credential */
		arn?: string | null;
		/** If not null, then the IAM role that exists in each of your AWS member accounts that was included by Lucid when making requests on your behalf to create or update the credential */
		orgMemberAccountRoleName?: string | null;
	} | null;
};

/** AWS data source ID */
export type LucidAwsDataSourceId = string;

export type LucidAwsDataSourceJobResponse = {
	/** The name of the AWS data source affected by the job */
	name?: string | null;
	/** The ID of the AWS data source affected by the job */
	dataSourceId?: LucidAwsDataSourceId | null;
	message?: string | null;
};

export type LucidAwsDataSourceJobStatusResponse = {
	jobId?: LucidJobReferenceId | null;
	status?: LucidJobStatus | null;
	response?: (LucidAwsDataSourceJobResponse | LucidJobErrorResponse) | null;
};

export type LucidAwsDataSourceObject = {
	dataSourceId?: LucidAwsDataSourceId | null;
	type?: string | null;
	params?: {
		name?: string | null;
		importType?: string | null;
		/** The ID of the linked AWS account (only for crossAccount import types) */
		awsAccountId?: string | null;
		/** List of AWS regions selected for the data source (only for crossAccount import types) */
		regions?: Array<string> | null;
		/** List of AWS resources included in the data source (only for crossAccount import types) */
		resourceSelection?: Array<string> | null;
	} | null;
};

export type LucidAwsModelJobResponse = {
	/** URL to view the created document */
	viewURL?: string | null;
	/** URL to edit the created document */
	editURL?: string | null;
	/** ID of the created document */
	documentId?: string | null;
	/** List of AWS data source IDs used in the model */
	dataSources?: Array<string> | null;
};

export type LucidAwsModelJobStatusResponse = {
	jobId?: LucidJobReferenceId | null;
	status?: LucidJobStatus | null;
	/** Job result (present when status is completed or failed) */
	response?: (LucidAwsModelJobResponse | LucidJobErrorResponse) | null;
};

/** Azure credential ID */
export type LucidAzureCredentialId = string;

/** The type of Azure environment the credential is for */
export type LucidAzureCredentialLinkType = string;

export type LucidAzureCredentialObject = {
	credentialId?: LucidAzureCredentialId | null;
	type?: string | null;
	params?: {
		/** Name of the credential */
		name?: string | null;
		/** The ID of the application from which resource metadata was imported for your subscriptions */
		clientId?: string | null;
		/** The ID of the directory that was used during authentication */
		tenantId?: string | null;
		linkType?: LucidAzureCredentialLinkType | null;
	} | null;
};

/** Azure data source ID */
export type LucidAzureDataSourceId = string;

export type LucidAzureDataSourceJobResponse = {
	/** The name of the Azure data source affected by the job */
	name?: string | null;
	/** The ID of the Azure data source affected by the job */
	dataSourceId?: LucidAzureDataSourceId | null;
	message?: string | null;
};

export type LucidAzureDataSourceJobStatusResponse = {
	jobId?: LucidJobReferenceId | null;
	status?: LucidJobStatus | null;
	response?: (LucidAzureDataSourceJobResponse | LucidJobErrorResponse) | null;
};

export type LucidAzureDataSourceObject = {
	dataSourceId?: LucidAzureDataSourceId | null;
	type?: string | null;
	params?: {
		name?: string | null;
		importType?: string | null;
		/** The ID of the linked Azure subscription (only for adApp import types) */
		subscriptionId?: string | null;
		/** List of Azure resources included in the data source (only for adApp import types) */
		resourceSelection?: Array<string> | null;
	} | null;
};

export type LucidAzureModelJobResponse = {
	/** URL to view the created document */
	viewURL?: string | null;
	/** URL to edit the created document */
	editURL?: string | null;
	/** ID of the created document */
	documentId?: string | null;
	/** List of Azure data source IDs used in the model */
	dataSources?: Array<string> | null;
};

export type LucidAzureModelJobStatusResponse = {
	jobId?: LucidJobReferenceId | null;
	status?: LucidJobStatus | null;
	/** Job result (present when status is completed or failed) */
	response?: (LucidAzureModelJobResponse | LucidJobErrorResponse) | null;
};

export type LucidClassification = {
	/** Unique ID of the classification. */
	id?: string | null;
	/** Display name of the classification. */
	label?: string | null;
	/** Priority of the classification. */
	priority?: number | null;
	/** Optional description of the classification. */
	description?: string | null;
	/** Optional URL linking to classification guidelines. */
	guidelineUrl?: string | null;
};

export type LucidCredentialObject =
	| LucidAwsCredentialObject
	| LucidAzureCredentialObject
	| LucidGoogleCloudCredentialObject;

/** Object representing a custom attribute value for a document. */
export type LucidCustomAttribute = {
	/** The custom attribute type */
	type?: string | null;
	/** Title of the custom attribute. hierarchyDropdown attributes do not have names. */
	name?: string | null;
	/** The value assigned to the custom attribute. The type of this value is determined by the Attribute Type. */
	value?: (string | number | Array<LucidDataPair | string>) | null;
};

/** Object representing a key-value pair of data. */
export type LucidDataPair = {
	/** Custom data key */
	name?: string | null;
	/** Custom data value */
	value?: string | null;
};

export type LucidDataSourceObject =
	| LucidAwsDataSourceObject
	| LucidAzureDataSourceObject
	| LucidGoogleCloudDataSourceObject;

export type LucidDocument = {
	/** Active, visible breakout boards accessible to the caller, in board order. Included in document metadata responses. */
	breakoutBoards?: Array<LucidDocumentBoardReference> | null;
	/** Accessible parent board of a visible breakout board. Separate from the parent folder. */
	parentBoard?: LucidDocumentBoardReference | null;
	/** Unique ID of the document */
	documentId?: string | null;
	/** Title of the document */
	title?: string | null;
	/** Link to edit the document */
	editUrl?: string | null;
	/** Link to view the document */
	viewUrl?: string | null;
	/** Most recent version */
	version?: number | null;
	/** Number of pages within the document */
	pageCount?: number | null;
	/** If requesting user can edit the document */
	canEdit?: boolean | null;
	/** Date and time of when the document was created */
	created?: string | null;
	/** ID of user who created and owns the document */
	creatorId?: number | null;
	/** Date and time of when the document was last modified */
	lastModified?: string | null;
	/** ID of user who most recently modified the document */
	lastModifiedUserId?: number | null;
	/** List of any custom attributes belonging to the document. Populated for Enterprise Accounts only. */
	customAttributes?: Array<LucidCustomAttribute> | null;
	/** List of any custom tags assigned to the document */
	customTags?: Array<string> | null;
	product?: LucidProduct | null;
	/** Current assigned status of the document */
	status?: string | null;
	/** Current assigned classification of the document */
	classification?: string | null;
	/** Current assigned classification ID of the document. */
	classificationId?: string | null;
	/** If defined, the timestamp when the document was moved to the trash */
	trashed?: string | null;
	/** ID of the parent folder */
	parent?: number | null;
	repository?: LucidRepository | null;
	/** ID of Lucid account that owns the document */
	accountId?: number | null;
	owner?: LucidDocumentOwner | null;
};

export type LucidDocumentBoardReference = {
	documentId?: string | null;
	title?: string | null;
};

/** A comment within a comment thread on a document. */
export type LucidDocumentComment = {
	/** The ID of the thread this comment belongs to. */
	threadId?: string | null;
	/** The ID of the user who posted the comment. */
	userId?: number | null;
	/** The text content of the comment. */
	comment?: string | null;
	/** The date and time when the comment was created. */
	created?: string | null;
	/** List of user IDs assigned to this comment, or null if no users are assigned. */
	assignees?: Array<number> | null;
};

/** Audit event for when a document is opened. */
export type LucidDocumentOpened = {
	/** The event type. */
	eventType?: string | null;
	/** The ID of the document opened. */
	documentId?: string | null;
	/** The product of the document. */
	product?: string | null;
	/** The method used to open the document. */
	documentOpenedMethod?: {
		/** The method used to open the document. */
		methodType?: string | null;
	} | null;
};

export type LucidDocumentOwner = {
	/** Id of either the user or the account, depending on the type of the document user resource. */
	id?: number | null;
	/** Specifies if the owner resource is referring to a user or an account. Value will be either "user" or "account". */
	type?: string | null;
	/** Full name of the user that owns this document. This field is excluded if this document is owned by an account. */
	name?: string | null;
};

/** A Team collaborator, using the prefixed Team ID. */
export type LucidDocumentTeamCollaboratorV2 = {
	/** Document ID */
	documentId?: string | null;
	/** Team ID prefixed with `team_`. */
	teamId?: string | null;
	role?: LucidRole | null;
	/** Date and time when the collaboration was created */
	created?: string | null;
};

/** A comment thread on a document. */
export type LucidDocumentThread = {
	/** The ID of the document containing the comment thread. */
	documentId?: string | null;
	/** The unique ID of the comment thread. */
	threadId?: string | null;
	/** The date and time when the thread was created. */
	created?: string | null;
	status?: LucidThreadStatus | null;
};

export type LucidDocumentUserCollaborator = {
	/** Document ID */
	documentId?: string | null;
	/** User ID */
	userId?: number | null;
	role?: LucidRole | null;
	/** Date and time when the collaboration was created */
	created?: string | null;
};

export type LucidExportDocumentJobStatusResponse = {
	jobId?: LucidJobReferenceId | null;
	/** Current status of the export job. */
	status?: string | null;
	response?: LucidExportDocumentResult | null;
};

export type LucidExportDocumentResult = {
	/** URL for downloading the completed export, valid for 1 hour after the request is made. */
	downloadUrl?: string | null;
};

/** A standard representation of a folder. */
export type LucidFolder = {
	/** Unique ID of the folder */
	id?: number | null;
	type?: LucidFolderType | null;
	/** Name of the folder */
	name?: string | null;
	/** ID of the parent folder. */
	parent?: number | null;
	/** Date and time of when the folder was created */
	created?: string | null;
	/** Date and time of when the folder was trashed. Null when the folder is not trashed. */
	trashed?: string | null;
	/** An array of attributes assigned to the folder. Can be null or empty. */
	attributes?: Array<LucidFolderAttribute> | null;
};

/** An attribute assigned to the folder. */
export type LucidFolderAttribute = {
	/** Name of the attribute */
	name?: string | null;
	/** Value of the attribute. Can be any type, but attributes with the same name will always have the same type. */
	value?: LucidJsonValue | null;
};

/** A representation of a single item contained in a folder. */
export type LucidFolderContent = {
	/** Unique ID of the folder or document being referred to. This field will be a Number for folders and a UUID for documents. */
	id?: (string | number) | null;
	type?: LucidFolderContentType | null;
	/** Name of the folder or document */
	name?: string | null;
	/** A boolean value indicating whether or not the folder or document is a shortcut. */
	isShortcut?: boolean | null;
	/** ID of the Lucid account that owns the Folder Content Resource. */
	accountId?: number | null;
	product?: LucidProduct | null;
};

/** * folder - Type denoting that the Folder Content Resource is a folder and will have a Number id field and no product field. * document - Type denoting that the Folder Content Resource is a document and will have a UUID id field and will contain a product field. */
export type LucidFolderContentType = string;

export type LucidFolderGroupCollaborator = {
	/** Folder ID */
	folderId?: number | null;
	/** Group ID */
	groupId?: number | null;
	role?: LucidRole | null;
	/** Date and time when the collaboration was created */
	created?: string | null;
};

/** A Team collaborator, using the prefixed Team ID. */
export type LucidFolderTeamCollaboratorV2 = {
	/** Folder ID */
	folderId?: number | null;
	/** Team ID prefixed with `team_`. */
	teamId?: string | null;
	role?: LucidRole | null;
	/** Date and time when the collaboration was created */
	created?: string | null;
};

/** * folder - Folders can live in other folders, team folders, or the root of a user’s folder manager ("My Documents"). A folder in "My Documents" will have a null parent field. * team - Team folders can never live in another folder and are always located in the "Team Folders" section of a user's… */
export type LucidFolderType = string;

export type LucidFolderUserCollaborator = {
	/** Folder ID */
	folderId?: number | null;
	/** User ID */
	userId?: number | null;
	role?: LucidRole | null;
	/** Date and time when the collaboration was created */
	created?: string | null;
};

/** A standard representation of a folder. A folder at the root of a Team reports that Team as its parent. */
export type LucidFolderV2 = {
	/** Unique ID of the folder */
	id?: number | null;
	type?: LucidFolderType | null;
	/** Name of the folder */
	name?: string | null;
	/** Where the folder lives: the numeric ID of the parent folder, or the `team_`-prefixed ID of the Team whose root contains it. Null for a folder at the root of the user's folder manager ("My Documents"). */
	parent?: (number | null | string) | null;
	/** Date and time of when the folder was created */
	created?: string | null;
	/** Date and time of when the folder was trashed. Null when the folder is not trashed. */
	trashed?: string | null;
	/** An array of attributes assigned to the folder. Can be null or empty. */
	attributes?: Array<LucidFolderAttribute> | null;
};

export type LucidFolderWithRepositoryV2 = LucidFolderV2 & {
	repository?: LucidRepository | null;
};

/** Google Cloud credential ID */
export type LucidGoogleCloudCredentialId = string;

export type LucidGoogleCloudCredentialObject = {
	credentialId?: LucidGoogleCloudCredentialId | null;
	type?: string | null;
	params?: {
		/** Name of the credential */
		name?: string | null;
		/** The type of the credential */
		keyType?: string | null;
		/** The ID of the Google Cloud project from which the credential was created */
		projectId?: string | null;
	} | null;
};

/** Google Cloud data source ID */
export type LucidGoogleCloudDataSourceId = string;

export type LucidGoogleCloudDataSourceJobResponse = {
	/** The name of the Google Cloud data source affected by the job */
	name?: string | null;
	/** The ID of the Google Cloud data source affected by the job */
	dataSourceId?: LucidGoogleCloudDataSourceId | null;
	message?: string | null;
};

export type LucidGoogleCloudDataSourceJobStatusResponse = {
	jobId?: LucidJobReferenceId | null;
	status?: LucidJobStatus | null;
	response?:
		| (LucidGoogleCloudDataSourceJobResponse | LucidJobErrorResponse)
		| null;
};

export type LucidGoogleCloudDataSourceObject = {
	dataSourceId?: LucidGoogleCloudDataSourceId | null;
	type?: string | null;
	params?: {
		name?: string | null;
		importType?: string | null;
		/** The ID of the linked Google Cloud project (only for serviceAccount import types) */
		projectIds?: Array<string> | null;
		/** List of Google Cloud resources included in the data source (only for serviceAccount import types) */
		resourceSelection?: Array<string> | null;
	} | null;
};

export type LucidGoogleCloudModelJobResponse = {
	/** URL to view the created document */
	viewURL?: string | null;
	/** URL to edit the created document */
	editURL?: string | null;
	/** ID of the created document */
	documentId?: string | null;
	/** List of Google Cloud data source IDs used in the model */
	dataSources?: Array<string> | null;
};

export type LucidGoogleCloudModelJobStatusResponse = {
	jobId?: LucidJobReferenceId | null;
	status?: LucidJobStatus | null;
	/** Job result (present when status is completed or failed) */
	response?: (LucidGoogleCloudModelJobResponse | LucidJobErrorResponse) | null;
};

export type LucidImportDocumentImmediate = {
	/** ID reserved for the document that will be created by the import job. */
	documentId?: string | null;
};

export type LucidImportDocumentJobEnqueueResponse = {
	jobId?: LucidJobReferenceId | null;
	response?: LucidImportDocumentImmediate | null;
};

export type LucidImportDocumentJobStatusResponse = {
	jobId?: LucidJobReferenceId | null;
	/** Current status of the import job. */
	status?: string | null;
	response?: LucidImportDocumentResult | null;
};

export type LucidImportDocumentResult = {
	document?: LucidDocument | null;
};

export type LucidJobErrorResponse = {
	/** Error message describing what went wrong */
	message?: string | null;
};

/** Unique identifier for an asynchronous job */
export type LucidJobReferenceId = string;

export type LucidJobReferenceIdResponse = {
	jobId?: LucidJobReferenceId | null;
};

/** Status of an asynchronous job */
export type LucidJobStatus = string;

export type LucidLegalHold = {
	/** Unique ID of the legal hold. */
	LegalHoldId?: string | null;
	/** Unique ID for the creating admin’s account. */
	AccountId?: number | null;
	/** Start time of the legal hold. */
	StartTime?: string | null;
	/** End time of the legal hold. */
	EndTime?: string | null;
	/** Title of the legal hold. */
	Title?: string | null;
	/** Description of the legal hold. */
	Description?: string | null;
	/** Keyword(s) of the legal hold. */
	Keywords?: string | null;
	/** Time that the legal hold was created. */
	Created?: string | null;
	/** Time that the legal hold was last modified. */
	Modified?: string | null;
};

/** A license resource representing a user's license on a subscription */
export type LucidLicense = {
	/** User ID */
	userId?: number | null;
	/** Subscription ID */
	subscriptionId?: string | null;
	/** Date and time when the license was granted */
	created?: string | null;
};

/** Information about the Document contained in the link if it exists. */
export type LucidLinkDocument = {
	/** Unique identifier of the document. */
	documentId?: string | null;
	/** Page information of the document, if applicable. */
	page?: string | null;
	/** The Lucid product the document belongs to. */
	product?: string | null;
};

/** Information about the Invitation contained in the link if it exists. */
export type LucidLinkInvitation = {
	/** Unique identifier of the invitation. */
	invitationId?: string | null;
};

/** Resource representing information contained in a Lucid link. */
export type LucidLinkResource = {
	document?: LucidLinkDocument | null;
	invitation?: LucidLinkInvitation | null;
};

/** A Mermaid diagram contained in a Lucidchart or Lucidspark document. */
export type LucidMermaidDiagram = {
	/** ID of the Mermaid diagram. */
	mermaidId?: string | null;
	/** Name of the Mermaid diagram. */
	name?: string | null;
	/** Mermaid markup used to render the diagram. */
	markup?: string | null;
};

export type LucidMermaidDiagramIdResponse = {
	/** ID of the created or updated Mermaid diagram. */
	mermaidId?: string | null;
};

/** The Lucid Suite product that a document was created in. */
export type LucidProduct = string;

/** The Profile resource contains basic profile information about a user. */
export type LucidProfile = {
	/** The unique ID for the user's account. */
	accountId?: number | null;
	/** Username of the user. */
	username?: string | null;
	/** Email of the user. */
	email?: string | null;
	/** Full name of the user. */
	fullName?: string | null;
	/** ID of the user. */
	id?: number | null;
	/** A reference to the user's avatar image, falling back to their Gravatar image. Null when the user has no avatar. */
	avatar?: (LucidAvatar | LucidJsonValue | null) | null;
};

export type LucidRepository = {
	/** the ID of the repository */
	repositoryId?: string | null;
};

/** Determines repository visibility. UNRESTRICTED repositories are visible to all users on the account, RESTRICTED are visible to specific authorized groups and individuals. */
export type LucidRepositoryAccessType = string;

export type LucidRepositoryGroupCollaborator = {
	/** Unique identifier of the repository */
	repositoryId?: string | null;
	/** Unique identifier of the group */
	groupId?: number | null;
};

/** Unique identifier for a repository folder, prefixed with `repo_` */
export type LucidRepositoryId = string;

export type LucidRepositoryObject = {
	repositoryId?: LucidRepositoryId | null;
	/** Display name of the repository */
	name?: string | null;
	accessType?: LucidRepositoryAccessType | null;
	/** The date and time the repository was created */
	created?: string | null;
};

/** Role of a user on a repository */
export type LucidRepositoryRole = string;

export type LucidRepositoryUser = {
	/** Unique identifier of the repository */
	repositoryId?: string | null;
	/** Unique identifier of the user */
	userId?: number | null;
	role?: LucidRepositoryRole | null;
	/** Date and time when the user was added to the repository */
	created?: string | null;
};

/** The Collaborator Role on the document or folder */
export type LucidRole = string;

/** Object representing a shape library available to use on Lucid documents. */
export type LucidShapeLibrary = {
	libraryId?: LucidShapeLibraryId | null;
};

/** Unique identifier for a shape library. */
export type LucidShapeLibraryId = string;

/** Object representing a shape available within a shape library. */
export type LucidShapeLibraryShape = {
	shapeId?: LucidShapeLibraryShapeId | null;
};

/** Object representing the details of a single shape identified by its library and ID. */
export type LucidShapeLibraryShapeDetails = {
	shapeId?: LucidShapeLibraryShapeId | null;
	libraryId?: LucidShapeLibraryId | null;
	/** Default width, in pixels, of the shape when placed on a document. */
	defaultWidth?: number | null;
	/** Default height, in pixels, of the shape when placed on a document. */
	defaultHeight?: number | null;
	/** Default fill color of the shape, as a hex color code. Null if the shape has no default fill color. */
	fillColor?: string | null;
	/** Default line color of the shape, as a hex color code. Null if the shape has no default line color. */
	lineColor?: string | null;
};

/** Unique identifier of a shape within its library. */
export type LucidShapeLibraryShapeId = string;

/** Class identifier of a standard shape within its library, not the ID of a shape instance on a document. */
export type LucidStandardShapeClassId = string;

/** Object representing the details of a single shape identified by its library and class identifier. */
export type LucidStandardShapeDetailsV2 = {
	shapeClassId?: LucidStandardShapeClassId | null;
	libraryId?: LucidShapeLibraryId | null;
	/** Default width, in pixels, of the shape when placed on a document. */
	defaultWidth?: number | null;
	/** Default height, in pixels, of the shape when placed on a document. */
	defaultHeight?: number | null;
	/** Default fill color of the shape, as a hex color code. Null if the shape has no default fill color. */
	fillColor?: string | null;
	/** Default line color of the shape, as a hex color code. Null if the shape has no default line color. */
	lineColor?: string | null;
};

/** Object representing a shape available within a shape library. */
export type LucidStandardShapeV2 = {
	shapeClassId?: LucidStandardShapeClassId | null;
};

export type LucidStatus = {
	/** Unique ID of the status. */
	id?: number | null;
	/** Display name of the status. */
	label?: string | null;
	/** Whether the status locks the content of a document. */
	locksContent?: boolean | null;
	/** Whether the status is the default status for new documents. */
	isDefault?: boolean | null;
};

/** A subscription resource representing a Lucid product subscription */
export type LucidSubscription = {
	/** Subscription ID */
	id?: string | null;
	/** Total number of available licenses on the subscription and its addons. If there are unlimited licenses, this field will not be returned. */
	licenseTotal?: number | null;
	/** Number of licenses currently assigned to users on the subscription */
	licensesUsed?: number | null;
	/** Whether this is a trial subscription */
	trial?: boolean | null;
	/** Date and time when subscription started */
	start?: string | null;
	/** Date and time when subscription ends */
	end?: string | null;
	/** Date and time when subscription renewal happens */
	renewal?: string | null;
};

/** The type of the team */
export type LucidTeamType = string;

/** A standard representation of a team, using the prefixed Team ID. */
export type LucidTeamV2 = {
	/** The unique ID for the team, prefixed with `team_`. */
	teamId?: string | null;
	/** The team's name. */
	name?: string | null;
	type?: LucidTeamType | null;
	/** Date and time when the team was created. */
	created?: string | null;
	/** Date and time when the team was archived (if it has been archived). */
	archived?: string | null;
};

/** The status of a comment thread. OPEN indicates an unresolved thread, CLOSED indicates a resolved thread. */
export type LucidThreadStatus = string;

/** A standard representation of a user. */
export type LucidUser = {
	/** The unique ID for the user's account. */
	accountId?: number | null;
	/** Whether the user can authenticate to Lucid. Corresponds to the SCIM active attribute. */
	enabled?: boolean | null;
	/** The user's email. */
	email?: string | null;
	/** The user's full name. */
	name?: string | null;
	/** The unique ID for the user. */
	userId?: number | null;
	/** The user's username. */
	username?: string | null;
	/** A list of administrative roles assigned to the user. */
	roles?: Array<LucidUserRole> | null;
	/** A reference to the user's avatar image, falling back to their Gravatar image. Null when the user has no avatar. */
	avatar?: (LucidAvatar | LucidJsonValue | null) | null;
};

/** Allows various administrative actions. */
export type LucidUserRole = string;

export type LucidOperationInputs = {
	'accounts.me.get': Record<string, never>;
	'accounts.meClassifications.list': {
		pageSize?: number;
		pageToken?: string;
	};
	'accounts.meDocuments.get': {
		/** ID of the document to be retrieved or exported. */
		id: string;
		/** 1-based page index of the document to export. Defaults to the first page. Only a single page is allowed. Optional for export operation. Cannot be provided when pageId is provided. */
		page?: number;
		/** Specific page of the document to export. Only a single page is allowed. Optional for export operation. Cannot be provided when page is provided. */
		pageId?: string;
		/** Specifies the crop settings for the document export. Optional for export operation. Possible values are * Default (no crop parameter) - Exports the entire page canvas area that contains your content. Automatically adjusts to include all items on the page, including the space between them and… */
		crop?: string;
		/** Whether PNG exports include the page background. Defaults to true. */
		includePageFill?: boolean;
	};
	'accounts.meDocuments.search': {
		/** If the requesting user is an account owner or document admin with the required permissions and they make the request with the value of “admin” as this header and include an admin scope, the request will be made using their admin permissions. */
		requestAs?: string;
		pageSize?: number;
		pageToken?: string;
		/** When provided, limit the search to documents that at least one specified user can access. If no list is provided, search across the entire account. */
		userIds?: Array<number>;
		/** When true, search results will only include documents owned by users specified by userIds. Ignored if no userIds are provided. */
		ownedByUsers?: boolean;
		/** List of documentIds to filter by. */
		documentIds?: Array<string>;
		/** List of classificationIds to filter by. */
		classificationIds?: Array<string>;
		/** List of statusIds to filter by. */
		statusIds?: Array<number>;
		/** Start of range to filter documents by created time. */
		createdStartTime?: string;
		/** End of range to filter documents by created time. */
		createdEndTime?: string;
		/** Start of range to filter documents by last modified time. */
		lastModifiedStartTime?: string;
		/** End of range to filter documents by last modified time. */
		lastModifiedEndTime?: string;
		/** Array of Lucid Suite products to filter by. Default value assumes all valid products for the given scopes. */
		product?: Array<LucidProductInput>;
		/** Keyword(s) to search against document content and titles. When provided, results will be sorted by relevance to keyword search. Use quotes to search for exact phrases (e.g. "Project X") */
		keywords?: string;
		/** Specify to search for documents in team folders, owned by users, deleted, or contained within repositories */
		documentLocation?: 'team folders' | 'users' | 'deleted' | 'repositories';
		/** Specify to search for documents with either “any” type of external access, “external-collaborators”, or "external-links" */
		externalAccess?: 'any' | 'external-collaborators' | 'external-links';
	};
	'accounts.meDocuments.update': {
		/** ID of the document to update. */
		id: string;
		/** List of custom tags to assign to the document. Including this field overwrites all existing tags on the document with the provided values. Each tag must be non-empty and must not start or end with whitespace. Omitting this field leaves existing tags unchanged; set to an empty array to clear all… */
		customTags?: Array<string>;
		/** ID of the classification to assign to the document. Omitting this field leaves the existing classification unchanged; set to null to remove the classification. */
		classificationId?: string | null;
	};
	'accounts.meLegalHoldDocuments.list': {
		/** Unique ID of the legal hold. */
		legalHoldId: string;
		pageSize?: number;
		pageToken?: string;
	};
	'accounts.meLegalHolds.create': {
		/** Title that should be given to the newly created legal hold. Max length of title is 80 characters. */
		Title: string;
		/** Time that the legal hold should start. Must not be in the past. */
		StartTime: string;
		/** Time that the legal hold should end. End time must be greater than or equal to 24 hours after the start time. */
		EndTime: string;
		/** Description that should be given to the newly created legal hold. Max length of description is 256 characters. */
		Description?: string;
		/** Keyword(s) to search against document content and titles. Note: When provided, only relevant results will be added to the legal hold. Empty strings will be treated the same as when no keywords are provided. Max length of keywords is 400 characters. */
		Keywords?: string;
	};
	'accounts.meLegalHolds.list': {
		pageSize?: number;
		pageToken?: string;
	};
	'accounts.meLegalHolds.update': {
		/** Unique ID of the legal hold. */
		legalHoldId: string;
		/** The new title for the legal hold (the existing one will be replaced). Max length of title is 80 characters. */
		Title?: string;
		/** The new time that the legal hold will begin. Must be at least 24 hours before the end time and cannot be in the past. Cannot be changed if the legal hold has already started. */
		StartTime?: string;
		/** The new time that the legal hold will end and documents on the legal hold will be released. Must be at least 24 hours after the start time and cannot be in the past. */
		EndTime?: string;
		/** The new description for the legal hold (the existing one will be replaced). Max length of description is 256 characters. */
		Description?: string;
		/** The new keywords for the legal hold (any existing ones will be replaced). Max length of keywords is 400 characters. Cannot be changed if the legal hold has already started. */
		Keywords?: string;
	};
	'accounts.meLegalHoldsRelease.create': {
		/** Unique ID of the legal hold. */
		legalHoldId: string;
	};
	'accounts.meLegalHoldsUsers.add': {
		/** Unique ID of the legal hold. */
		legalHoldId: string;
		/** List of user ids for users to be put on the specified legal hold. Users must belong to the admin’s account. Max number of users per request is 200. */
		Users: Array<number>;
	};
	'accounts.meLegalHoldsUsers.list': {
		/** Unique ID of the legal hold. */
		legalHoldId: string;
		pageSize?: number;
		pageToken?: string;
	};
	'accounts.meLegalHoldsUsers.remove': {
		/** Unique ID of the legal hold. */
		legalHoldId: string;
		/** List of user ids for users to be removed from the specified legal hold. Users must belong to the admin’s account. Max number of users per request is 200. */
		Users: Array<number>;
	};
	'accounts.meStatuses.list': Record<string, never>;
	'auditLogs.get': {
		/** The timestamp from which the audit logs will be returned. Defaults to 180 days prior to the current timestamp. */
		from?: string;
		/** The timestamp to which the logs will be returned. Defaults to the current timestamp. */
		to?: string;
		/** The number of audit logs to return per request. */
		pageSize?: number;
		/** A token used for pagination to retrieve the next page of results when polling audit logs. */
		pageToken?: string;
	};
	'auditLogs.query.create': {
		/** The number of audit logs to return per request. */
		pageSize?: number;
		/** A token used for pagination to retrieve the next page of results when polling audit logs. */
		pageToken?: string;
		/** The start date for the audit log query range. */
		from?: string;
		/** The end date for the audit log query range. */
		to?: string;
		/** Array of user IDs who initiated the logged events. */
		userIds?: Array<number>;
		/** Array of event types to filter the audit logs. */
		eventTypes?: Array<string>;
		/** Whether the actor is external to the organization. */
		actorIsExternal?: boolean;
		/** Array of actor types to filter the audit logs. See [Actors and Targets](https://developer.lucid.co/reference/actors-and-targets) for more details. */
		actorTypes?: Array<string>;
	};
	'credentials.aws.create': {
		/** The name to give the created credential */
		name: string;
		/** The AWS resource identifier with which the trust relationship was formed via the external ID */
		arn: string;
		/** When provided, the IAM role that exists in each of your AWS member accounts to be included by Lucid when making requests on your behalf */
		orgMemberAccountRoleName?: string;
	};
	'credentials.aws.update': {
		/** The ID of the AWS credential to update */
		awsCredentialId: LucidAwsCredentialIdInput;
		/** When provided, the AWS resource identifier with which the trust relationship was formed via the externalId */
		arn?: string;
		/** When provided, the name to give the credential */
		name?: string;
		/** When provided, the IAM role that exists in each of your AWS member accounts to be included by Lucid when making requests on your behalf */
		orgMemberAccountRoleName?: string;
	};
	'credentials.awsExternalId.get': Record<string, never>;
	'credentials.azure.create': {
		/** The name to give the created credential */
		name: string;
		/** The ID of the application from which to import resource metadata for your subscriptions */
		clientId: string;
		/** The ID of the directory to be used during authentication */
		tenantId: string;
		/** The secret to be used for authentication */
		clientSecret: string;
		/** When provided, the type of credential to create */
		linkType?: LucidAzureCredentialLinkTypeInput;
	};
	'credentials.azure.update': {
		/** The ID of the Azure credential to update */
		azureCredentialId: LucidAzureCredentialIdInput;
		/** When provided, the name to give the updated credential */
		name?: string;
		/** When provided, the ID of the application from which to import resource metadata for your subscriptions */
		clientId?: string;
		/** When provided, the ID of the directory to be used during authentication */
		tenantId?: string;
		/** When provided, the secret to be used for authentication */
		clientSecret?: string;
		linkType?: LucidAzureCredentialLinkTypeInput;
	};
	'credentials.delete': {
		/** The ID of the credential to delete */
		credentialId: LucidCloudCredentialIdInput;
	};
	'credentials.get': {
		/** The ID of the credential to retrieve */
		credentialId: LucidCloudCredentialIdInput;
	};
	'credentials.googleCloud.create': {
		/** The Google-Cloud-CLI-generated JSON file from which to create the new credential */
		'service-account-key-file': FileInput;
		/** When provided, the name to give the created credential */
		displayName?: string;
	};
	'credentials.googleCloud.update': {
		/** The ID of the Google Cloud credential to update */
		googleCloudCredentialId: LucidGoogleCloudCredentialIdInput;
		/** When provided, the Google-Cloud-CLI-generated JSON file from which to update the credential */
		'service-account-key-file'?: FileInput;
		/** When provided, the name to give the updated credential */
		displayName?: string;
	};
	'credentials.list': {
		pageSize?: number;
		pageToken?: string;
	};
	'dataSources.aws.createByAwsDataSourceId': {
		/** The ID of the AWS data source to update */
		awsDataSourceId: LucidAwsDataSourceIdInput;
		/** The AWS regions which contain the data from which to update the data source. Use the "Get Supported AWS Regions" endpoint to see a list of all supported regions. */
		regions?: Array<string>;
		/** The AWS resources to include in the data source. Use the "Get Fully Supported AWS Resources" endpoint to see a list of all supported resources. */
		resourceSelection?: Array<string>;
	};
	'dataSources.aws.createResource': {
		/** The name to give the data source */
		name: string;
		/** The ID of the existing AWS credential to use to create the data source */
		awsCredentialId: LucidAwsCredentialIdInput;
		/** The ID of the AWS account which contains the data from which to create the data source */
		awsAccountId: string;
		/** The AWS regions which contain the data from which to create the data source. Use the "Get Supported AWS Regions" endpoint to see a list of all supported regions. */
		regions: Array<string>;
		/** The AWS resources to include in the data source. Use the "Get Fully Supported AWS Resources" endpoint to see a list of all supported resources. */
		resourceSelection?: Array<string>;
	};
	'dataSources.aws.update': {
		/** The ID of the AWS data source to edit */
		awsDataSourceId: LucidAwsDataSourceIdInput;
		/** The new display name to give to the AWS data source */
		name?: string;
	};
	'dataSources.awsRegions.list': Record<string, never>;
	'dataSources.awsResources.list': Record<string, never>;
	'dataSources.awsStatus.getByJobReferenceId': {
		jobReferenceId: LucidJobReferenceIdInput;
	};
	'dataSources.awsStatus.getForSource': {
		/** The ID of the AWS data source associated with the job */
		awsDataSourceId: LucidAwsDataSourceIdInput;
		jobReferenceId: LucidJobReferenceIdInput;
	};
	'dataSources.awsUpload.create': {
		/** The ID of the AWS data source to update */
		awsDataSourceId: LucidAwsDataSourceIdInput;
		/** The AWS-CLI-generated JSON file from which to update the data source */
		awsclijson: FileInput;
	};
	'dataSources.azure.createByAzureDataSourceId': {
		/** The ID of the Azure data source to update */
		azureDataSourceId: LucidAzureDataSourceIdInput;
		/** The Azure resources to include in the data source. Use the "Get Fully Supported Azure Resources" endpoint to see a list of all supported resources. */
		resourceSelection?: Array<string>;
	};
	'dataSources.azure.createResource': {
		/** The name to give the data source */
		name: string;
		/** The ID of the existing Azure credential to use to create the data source */
		azureCredentialId: LucidAzureCredentialIdInput;
		/** The ID of the Azure directory which contains the data from which to create the data source */
		tenantId: string;
		/** The IDs of the subscriptions which contain the data from which to create the data source */
		subscriptionIds: Array<string>;
		/** The Azure resources to include in the data source. Use the "Get Fully Supported Azure Resources" endpoint to see a list of all supported resources. */
		resourceSelection: Array<string>;
	};
	'dataSources.azure.update': {
		/** The ID of the Azure data source to edit */
		azureDataSourceId: LucidAzureDataSourceIdInput;
		/** The new display name to give to the Azure data source */
		name?: string;
	};
	'dataSources.azureResources.list': Record<string, never>;
	'dataSources.azureStatus.getByJobReferenceId': {
		jobReferenceId: LucidJobReferenceIdInput;
	};
	'dataSources.azureStatus.getForSource': {
		/** The ID of the Azure data source associated with the job */
		azureDataSourceId: LucidAzureDataSourceIdInput;
		jobReferenceId: LucidJobReferenceIdInput;
	};
	'dataSources.azureUpload.create': {
		/** The ID of the Azure data source to update */
		azureDataSourceId: LucidAzureDataSourceIdInput;
		/** The Azure-CLI-generated JSON file from which to update the data source */
		azureclijson: FileInput;
	};
	'dataSources.delete': {
		/** The ID of the data source to delete */
		dataSourceId: LucidDataSourceIdInput;
	};
	'dataSources.get': {
		/** The ID of the data source to retrieve */
		dataSourceId: LucidDataSourceIdInput;
	};
	'dataSources.googleCloud.createByGoogleCloudDataSourceId': {
		/** The ID of the Google Cloud data source to update */
		googleCloudDataSourceId: LucidGoogleCloudDataSourceIdInput;
		/** The Google Cloud resources to include in the data source. Use the "Get Fully Supported Google Cloud Resources" endpoint to see a list of all supported resources. */
		resourceSelection?: Array<string>;
	};
	'dataSources.googleCloud.createResource': {
		/** The name to give the data source */
		name: string;
		/** The ID of the existing Google Cloud credential to use to create the data source */
		googleCloudCredentialId: LucidGoogleCloudCredentialIdInput;
		/** The IDs of the Google Cloud projects which contain the data from which to create the data source */
		projectIds: Array<string>;
		/** The Google Cloud resources to include in the data source. Use the "Get Fully Supported Google Cloud Resources" endpoint to see a list of all supported resources. */
		resourceSelection: Array<string>;
	};
	'dataSources.googleCloud.update': {
		/** The ID of the Google Cloud data source to edit */
		googleCloudDataSourceId: LucidGoogleCloudDataSourceIdInput;
		/** The new display name to give to the Google Cloud data source */
		name?: string;
	};
	'dataSources.googleCloudResources.list': Record<string, never>;
	'dataSources.googleCloudStatus.getByJobReferenceId': {
		jobReferenceId: LucidJobReferenceIdInput;
	};
	'dataSources.googleCloudStatus.getForSource': {
		/** The ID of the Google Cloud data source associated with the job */
		googleCloudDataSourceId: LucidGoogleCloudDataSourceIdInput;
		jobReferenceId: LucidJobReferenceIdInput;
	};
	'dataSources.googleCloudUpload.create': {
		/** The ID of the Google Cloud data source to update */
		googleCloudDataSourceId: LucidGoogleCloudDataSourceIdInput;
		/** The Google-Cloud-CLI-generated JSON file from which to update the data source */
		googlecloudclijson: FileInput;
	};
	'dataSources.list': {
		pageSize?: number;
		pageToken?: string;
	};
	'documents.cloudAws.create': {
		/** The name to give the created model */
		title: string;
		/** The AWS Data Sources to include in the model */
		dataSources: Array<LucidAwsDataSourceForModelCreationInput>;
		/** Whether this model should automatically update with changes to its data source(s) */
		autoSync: boolean;
		/** The view templates to create in the generated model. Use the "Get Supported AWS View Templates" endpoint to see a list of all supported view templates. */
		viewTemplates?: Array<string>;
	};
	'documents.cloudAwsStatus.get': {
		jobReferenceId: LucidJobReferenceIdInput;
	};
	'documents.cloudAwsSync.create': {
		/** The document ID of the cloud model to sync */
		documentId: string;
	};
	'documents.cloudAwsSyncStatus.get': {
		/** The document ID of the cloud model associated with the job */
		documentId: string;
		jobReferenceId: LucidJobReferenceIdInput;
	};
	'documents.cloudAwsViewTemplates.list': Record<string, never>;
	'documents.cloudAzure.create': {
		/** The name to give the created model */
		title: string;
		/** The Azure Data Sources to include in the model */
		dataSources: Array<LucidAzureDataSourceForModelCreationInput>;
		/** Whether this model should automatically update with changes to its data source(s) */
		autoSync: boolean;
		/** The view templates to create in the generated model. Use the "Get Supported Azure View Templates" endpoint to see a list of all supported view templates. */
		viewTemplates?: Array<string>;
	};
	'documents.cloudAzureStatus.get': {
		jobReferenceId: LucidJobReferenceIdInput;
	};
	'documents.cloudAzureSync.create': {
		/** The document ID of the cloud model to sync */
		documentId: string;
	};
	'documents.cloudAzureSyncStatus.get': {
		/** The document ID of the cloud model associated with the job */
		documentId: string;
		jobReferenceId: LucidJobReferenceIdInput;
	};
	'documents.cloudAzureViewTemplates.list': Record<string, never>;
	'documents.cloudGoogleCloud.create': {
		/** The name to give the created model */
		title: string;
		/** The Google Cloud Data Sources to include in the model */
		dataSources: Array<LucidGoogleCloudDataSourceForModelCreationInput>;
		/** Whether this model should automatically update with changes to its data source(s) */
		autoSync: boolean;
		/** The view templates to create in the generated model. Use the "Get Supported Google Cloud View Templates" endpoint to see a list of all supported view templates. */
		viewTemplates?: Array<string>;
	};
	'documents.cloudGoogleCloudStatus.get': {
		jobReferenceId: LucidJobReferenceIdInput;
	};
	'documents.cloudGoogleCloudSync.create': {
		/** The document ID of the cloud model to sync */
		documentId: string;
	};
	'documents.cloudGoogleCloudSyncStatus.get': {
		/** The document ID of the cloud model associated with the job */
		documentId: string;
		jobReferenceId: LucidJobReferenceIdInput;
	};
	'documents.cloudGoogleCloudViewTemplates.list': Record<string, never>;
	'documents.copy.create': {
		/** Title that should be given to the copied document. */
		title: string;
		/** ID of the document to copy. */
		template: string;
		/** Folder ID for the new document. */
		parent?: number;
	};
	'documents.create': {
		/** Title that should be given to the newly created document. */
		title: string;
		product: LucidCreatableProductInput;
		/** Folder ID for the new document. */
		parent?: number;
	} & (
		| { extensionBootstrapData?: LucidBootstrapDataInput; content?: never }
		| {
				extensionBootstrapData?: never;
				content?: LucidLucidStandardImportContentInput;
		  }
	);
	'documents.describeLink': {
		/** The URL of the Lucid document link to parse information from. */
		url: string;
	};
	'documents.exportJobs.create': {
		/** ID of the document to export. */
		id: string;
		/** Make the request with account-admin permissions. Requires a valid admin scope or an API key with Documents: Admin access. */
		requestAs?: 'admin';
		/** Distinguishing key for duplicate job requests. Use a different value if intending to run the same job twice. */
		idempotencyKey?: string;
		/** ID of a document page to export. Provide multiple `pageId` query parameters to export multiple pages. Cannot be provided with `page`. */
		pageId?: Array<string>;
		/** One-based index of a document page to export. Provide multiple `page` query parameters to export multiple pages. Cannot be provided with `pageId`. */
		page?: Array<number>;
		/** Specifies the crop settings for the document export. Optional for export operation. Possible values are * Default (no crop parameter) - Exports the entire page canvas area that contains your content. Automatically adjusts to include all items on the page, including the space between them and… */
		crop?: string;
		/** Output resolution in dots per inch. */
		dpi?: number;
		/** Output width in pixels. */
		width?: number;
		/** Aspect-ratio handling for the exported image. */
		aspectRatio?: 'inherit' | '1:1';
	};
	'documents.exportJobs.get': {
		/** ID of the document being exported. */
		id: string;
		/** Identifier returned when the export job was created. */
		jobId: LucidJobReferenceIdInput;
	};
	'documents.get': {
		/** ID of the document to be retrieved or exported. */
		id: string;
		/** 1-based page index of the document to export. Defaults to the first page. Only a single page is allowed. Optional for export operation. Cannot be provided when pageId is provided. */
		page?: number;
		/** Specific page of the document to export. Only a single page is allowed. Optional for export operation. Cannot be provided when page is provided. */
		pageId?: string;
		/** Specifies the crop settings for the document export. Optional for export operation. Possible values are * Default (no crop parameter) - Exports the entire page canvas area that contains your content. Automatically adjusts to include all items on the page, including the space between them and… */
		crop?: string;
		/** Whether PNG exports include the page background. Defaults to true. */
		includePageFill?: boolean;
	};
	'documents.images.get': {
		/** ID of the document that owns the image. */
		documentId: string;
		/** ID of the image within the document. Use the full ID including the prefix. */
		imageId: string;
	};
	'documents.import': {
		/** The file from which to import the document. */
		file: FileInput;
		/** The type of file provided for import. Supported types: * `x-application/vnd.lucid.bpmn` — BPMN files (.bpmn, .xpdl) for Lucidchart * `x-application/vnd.lucid.drawio` — draw.io files (.drawio, .xml) for Lucidchart * `x-application/vnd.lucid.visio` — Visio files (.vsdx, .vdx) for Lucidchart *… */
		type:
			| 'x-application/vnd.lucid.bpmn'
			| 'x-application/vnd.lucid.drawio'
			| 'x-application/vnd.lucid.visio'
			| 'x-application/vnd.lucid.gliffy'
			| 'x-application/vnd.lucid.board';
		product: LucidCreatableProductInput;
		/** Title that should be given to the newly imported document. If no title is specified, the document will be automatically assigned the file name. */
		title?: string;
		/** Folder ID for the new document. */
		parent?: number;
	};
	'documents.importJobs.create': {
		/** Distinguishing key for duplicate job requests. Use a different value if intending to run the same job twice. */
		idempotencyKey?: string;
		/** The file to import. Maximum size is 50 MB. */
		file: FileInput;
		/** MIME type describing the supplied import file. */
		type:
			| 'x-application/vnd.lucid.board'
			| 'x-application/vnd.lucid.bpmn'
			| 'x-application/vnd.lucid.confluence-onprem'
			| 'x-application/vnd.lucid.drawio'
			| 'x-application/vnd.lucid.gliffy'
			| 'x-application/vnd.lucid.graffle'
			| 'x-application/vnd.lucid.lucidArchive'
			| 'x-application/vnd.lucid.miro'
			| 'x-application/vnd.lucid.mural'
			| 'x-application/vnd.lucid.standardImport'
			| 'x-application/vnd.lucid.visio';
		/** Required for Lucid Standard Import files. Selects the product in which to create the document. */
		product?: LucidCreatableProductInput;
		/** Title for the imported document. Defaults to the file name without its extension. */
		title?: string;
		/** Folder ID in which to create the imported document. Cannot be provided with `team`. */
		parent?: number;
		/** Team ID whose folder should contain the imported document. Cannot be provided with `parent`. */
		team?: string;
	};
	'documents.importJobs.get': {
		/** Identifier returned when the import job was created. */
		jobId: LucidJobReferenceIdInput;
	};
	'documents.importStandard': {
		/** The Lucid Standard Import specification (`.zip` archive) from which to create the document. */
		file: FileInput;
		type: 'x-application/vnd.lucid.standardImport';
		product: LucidCreatableProductInput;
		/** Title that should be given to the newly created document. If no title is specified, the document will be automatically assigned the file name. */
		title?: string;
		/** Folder ID for the new document. */
		parent?: number;
	};
	'documents.mermaidDiagrams.createDocument': {
		/** Title of the new document. */
		title: string;
		/** Title of the first page. Defaults to Page 1. */
		pageTitle?: string;
		/** Mermaid markup to place in the new document. */
		markup: string;
		/** When true, renders the diagram as SVG. When omitted, rendering follows the native Mermaid feature flag. */
		svg?: boolean;
		product?: LucidCreatableProductInput;
		/** Folder ID for the new document. */
		parent?: number;
		/** Position on the first page. Defaults to the page origin. */
		position?: LucidMermaidDiagramPositionInput;
	};
	'documents.mermaidDiagrams.createInDocument': {
		/** ID of the document in which to create the Mermaid diagram. */
		documentId: string;
		/** Mermaid markup used to create the diagram. */
		markup: string;
		/** When true, renders the diagram as SVG. When false or omitted, renders the diagram using native Lucid shapes. */
		svg?: boolean;
		/** ID of the page on which to place the diagram. When omitted, the diagram is placed on the first page. */
		pageId?: string;
		/** Position at which to place the diagram. When omitted, the diagram is placed at the page origin (`x: 0`, `y: 0`). */
		position?: LucidMermaidDiagramPositionInput;
	};
	'documents.mermaidDiagrams.get': {
		/** ID of the document containing the Mermaid diagram. */
		documentId: string;
		/** ID of the Mermaid diagram to retrieve. */
		mermaidId: string;
	};
	'documents.mermaidDiagrams.list': {
		/** ID of the document containing the Mermaid diagrams. */
		documentId: string;
		/** Number of Mermaid diagrams to return. Values of 0 or greater than 200 return up to 200 diagrams. */
		pageSize?: number;
		/** Token from the previous response's Link header used to retrieve the next page. */
		pageToken?: string;
	};
	'documents.mermaidDiagrams.update': {
		/** ID of the document containing the Mermaid diagram. */
		documentId: string;
		/** ID of the Mermaid diagram to update. */
		mermaidId: string;
		/** Mermaid markup that replaces the diagram's existing markup. */
		markup: string;
		/** Exact previously read markup, including whitespace and line endings. When supplied, the update is rejected with 409 if the current markup differs. Omit for an unconditional replacement. */
		expectedMarkup?: string;
	};
	'documents.replaceContent': {
		/** ID of the document whose contents will be replaced. */
		documentId: string;
		content: LucidLucidReplacementContentInput;
	};
	'documents.requestAccess': {
		/** ID of the document. */
		id: string;
		role: LucidSharingRoleInput;
		/** Message to include with the access request sent to the document's owner. */
		message: string;
	};
	'documents.search': {
		pageSize?: number;
		pageToken?: string;
		/** Array of Lucid Suite products to filter by. Default value assumes all valid products for the given scopes. */
		product?: Array<LucidProductInput>;
		/** Date and time to filter documents that have been created after. Default value assumes the beginning of time. */
		createdStartTime?: string;
		/** Date and time to filter documents that have been created before. Default value assumes the current instant of time. */
		createdEndTime?: string;
		/** Date and time to filter documents that have been modified after. Default value assumes the beginning of time. */
		lastModifiedAfter?: string;
		/** Date and time to filter documents that have been modified before. When omitted, results are not bounded by an upper modified-time limit. */
		lastModifiedBefore?: string;
		/** Keywords to search against document content and titles. This field is truncated to 400 characters. When provided, results will be sorted by relevance to keyword search. */
		keywords?: string;
		/** When set to true, excludes trashed/deleted documents from search results. When set to false or omitted, trashed documents are included in results with their trashedTimestamp populated. */
		excludeTrashed?: boolean;
		/** When provided, restricts search results to documents contained within repositories the authenticated user can access. Only the value "repositories" is supported on this endpoint. */
		documentLocation?: 'repositories';
		/** When provided, limit the search to documents owned by at least one of the specified users. Results are still restricted to documents the authenticated user can access. A maximum of 10000 users may be specified. */
		owners?: Array<number>;
		/** Specify to search for documents with either “any” type of external access, “external-collaborators”, or "external-links" */
		externalAccess?: 'any' | 'external-collaborators' | 'external-links';
		/** List of statusIds to filter by. */
		statusIds?: Array<number>;
		/** List of documentIds to filter by. A maximum of 10000 documents may be specified. */
		documentIds?: Array<string>;
	};
	'documents.sharesTeams.delete': {
		/** ID of the document. */
		id: string;
		/** ID of the team to retrieve collaborator settings for, prefixed with `team_`. The legacy numeric team ID is also accepted. */
		teamId: string;
	};
	'documents.sharesTeams.get': {
		/** ID of the document. */
		id: string;
		/** ID of the team to retrieve collaborator settings for, prefixed with `team_`. The legacy numeric team ID is also accepted. */
		teamId: string;
	};
	'documents.sharesTeams.replace': {
		/** ID of the document. */
		id: string;
		/** ID of the team to retrieve collaborator settings for, prefixed with `team_`. The legacy numeric team ID is also accepted. */
		teamId: string;
		/** The Collaborator Role to assign to the user for this document. */
		role?: 'editandshare' | 'edit' | 'comment' | 'view';
	};
	'documents.sharesUsers.delete': {
		/** ID of the document. */
		id: string;
		/** ID of the user to retrieve collaborator settings for. */
		userId: number;
	};
	'documents.sharesUsers.get': {
		/** ID of the document. */
		id: string;
		/** ID of the user to retrieve collaborator settings for. */
		userId: number;
	};
	'documents.sharesUsers.list': {
		/** ID of the document. */
		id: string;
		pageSize?: number;
		pageToken?: string;
	};
	'documents.sharesUsers.replace': {
		/** ID of the document. */
		id: string;
		/** ID of the user to retrieve collaborator settings for. */
		userId: number;
		/** The Collaborator Role to assign to the user for this document. */
		role?: 'editandshare' | 'edit' | 'comment' | 'view';
	};
	'documents.threads.create': {
		/** ID of the document on which to create the thread. */
		documentId: string;
		/** The text content of the comment. Must be non-empty and at most 10,000 characters. */
		comment: string;
	};
	'documents.threads.list': {
		/** ID of the document to retrieve comment threads for. */
		documentId: string;
		pageSize?: number;
		pageToken?: string;
	};
	'documents.threadsComments.create': {
		/** ID of the document containing the thread. */
		documentId: string;
		/** ID of the comment thread to post a comment to. */
		threadId: string;
		/** The text content of the comment. Must be non-empty and at most 10,000 characters. */
		comment: string;
	};
	'documents.threadsComments.list': {
		/** ID of the document containing the thread. */
		documentId: string;
		/** ID of the comment thread to retrieve comments for. */
		threadId: string;
		pageSize?: number;
		pageToken?: string;
	};
	'documents.trash': {
		/** ID of the document to be moved to the trash. */
		id: string;
	};
	'documents.update': {
		/** ID of the document to update. */
		id: string;
		/** New title for the document. Must be non-empty, at most 300 characters, and must not start or end with whitespace. */
		title?: string;
		/** ID of the folder or repository to move the document into. Set to null to move the document to the root folder. For repositories, use the repository ID prefixed with `repo_` (e.g., `repo_12345`). For folders, use the numeric folder ID. */
		parent?: (number | string) | null;
		/** List of custom tags to assign to the document. Including this field overwrites all existing tags on the document with the provided values. Each tag must be non-empty and must not start or end with whitespace. Omitting this field leaves existing tags unchanged; set to an empty array to clear all… */
		customTags?: Array<string>;
		/** ID of the classification to assign to the document. Omitting this field leaves the existing classification unchanged; set to null to remove the classification. */
		classificationId?: string | null;
	};
	'feedback.create': {
		/** A short title with at least one non-whitespace character. The limit is 200 UTF-16 code units. */
		title: string;
		/** Feedback with at least one non-whitespace character. The limit is 10,000 UTF-16 code units. */
		feedback: string;
	};
	'folders.contents.list': {
		/** ID of the folder or `root` to retrieve contents of the authenticated user's root directory ("My Documents"). */
		id: number | 'root';
		/** Restricts the listing to one kind of entry. The only supported filter is "type=folder", which returns only folders. If no filter is provided, both folders and documents are returned. The filter is kept in the next page link. */
		filter?: 'type=folder';
		pageSize?: number;
		pageToken?: string;
	};
	'folders.create': {
		/** Name of the folder being created. */
		name: string;
		type: LucidFolderTypeInput;
		/** Destination folder, repository, or Team to create the new folder in. For repositories, use the repository ID prefixed with `repo_` (e.g., `repo_12345`). For Teams, use the Team ID prefixed with `team_` (e.g., `team_99`), which creates the folder in the root of that Team. For folders, use the… */
		parent?: number | null | string;
		/** Deprecated. Team whose root should contain the new folder, as an ID prefixed with `team_`; the legacy numeric team ID is also accepted. Use `parent` with a `team_`-prefixed Team ID instead. Cannot be provided together with a Team `parent`. */
		team?: string;
		/** When set to `true`, the folder is created inside the OAuth2 client's app project folder, overriding the `parent` field. With only a `document.app.folder` scope, omit this field or set it to `false` and supply a parent inside the app project to create a nested folder. */
		appFolder?: boolean;
	};
	'folders.get': {
		/** ID of the folder to be retrieved. */
		id: number;
	};
	'folders.restore': {
		/** ID of the folder to be restored from the trash. */
		id: number;
	};
	'folders.rootContents.list': {
		/** Restricts the listing to one kind of entry. The only supported filter is "type=folder", which returns only folders. If no filter is provided, both folders and documents are returned. The filter is kept in the next page link. */
		filter?: 'type=folder';
		pageSize?: number;
		pageToken?: string;
	};
	'folders.search': {
		/** If the requesting user is an account owner or folder admin with the required permissions and they make the request with the value of “admin” as this header and include an admin scope, the request will be made using their admin permissions. Account owners and document admins can access the admin… */
		requestAs?: string;
		pageSize?: number;
		pageToken?: string;
		/** Note: This endpoint only accepts the folder type */
		type?: LucidFolderTypeInput;
		/** If provided, limit the search to folders that at least one specified user can access. Without a list, the system searches the entire account (admin-level) or only folders the authenticated user can access (user-level). */
		userIds?: Array<number>;
		/** When true, search results will only include folders owned by users specified by userIds. Ignored if no userIds are provided. */
		ownedByUsers?: boolean;
		/** Keywords to search against folder content and titles. This field is truncated to 400 characters. When provided, results will be sorted by relevance to keyword search. */
		keywords?: string;
		/** When set to `true`, restricts search results to folders within the OAuth2 client's app project folder. Required when using a `document.app.folder` scope without a `folder:readonly` scope. */
		appFolder?: boolean;
	};
	'folders.sharesGroups.delete': {
		/** Folder ID. */
		id: number;
		/** Group ID. */
		groupId: number;
	};
	'folders.sharesGroups.get': {
		/** Folder ID. */
		id: number;
		/** Group ID. */
		groupId: number;
	};
	'folders.sharesGroups.list': {
		/** Folder ID. */
		id: number;
		pageSize?: number;
		pageToken?: string;
	};
	'folders.sharesGroups.replace': {
		/** Folder ID. */
		id: number;
		/** Group ID. */
		groupId: number;
		/** The Collaborator Role to assign to the group for this folder. */
		role?: 'editandshare' | 'edit' | 'comment' | 'view';
	};
	'folders.sharesTeams.delete': {
		/** ID of the folder. */
		id: number;
		/** ID of the team to delete collaborator settings for, prefixed with `team_`. The legacy numeric team ID is also accepted. */
		teamId: string;
	};
	'folders.sharesTeams.get': {
		/** ID of the folder. */
		id: number;
		/** ID of the team to retrieve collaborator settings for, prefixed with `team_`. The legacy numeric team ID is also accepted. */
		teamId: string;
	};
	'folders.sharesTeams.replace': {
		/** ID of the folder. */
		id: number;
		/** ID of the team whose role is to be created or modified, prefixed with `team_`. The legacy numeric team ID is also accepted. */
		teamId: string;
		/** The Collaborator Role to assign to the team for this folder. */
		role?: 'editandshare' | 'edit' | 'comment' | 'view';
	};
	'folders.sharesUsers.delete': {
		/** ID of the folder. */
		id: number;
		/** ID of the user to delete collaborator settings for. */
		userId: number;
	};
	'folders.sharesUsers.get': {
		/** ID of the folder. */
		id: number;
		/** ID of the user to retrieve collaborator settings for. */
		userId: number;
	};
	'folders.sharesUsers.list': {
		/** ID of the folder. */
		id: number;
		pageSize?: number;
		pageToken?: string;
	};
	'folders.sharesUsers.replace': {
		/** ID of the folder. */
		id: number;
		/** ID of the user whose role to create or modify. */
		userId: number;
		/** The Collaborator Role to assign to the user for this folder. */
		role?: 'editandshare' | 'edit' | 'comment' | 'view';
	};
	'folders.trash': {
		/** ID of the folder to be moved to the trash. */
		id: number;
	};
	'folders.update': {
		/** ID of the folder to be updated. */
		id: number;
		/** New name for the folder being updated. */
		name?: string;
		/** New parent for the folder being updated. Causes the folder to be moved into another folder if a numeric folder ID is provided, into the root of a Team if a `team_`-prefixed Team ID is provided, or into the user's root folder ("My Documents") if `null` is provided. If the parent field is not… */
		parent?: number | null | string;
	};
	'repositories.create': {
		/** Display name for the repository */
		name: string;
		/** Optional. Determines repository visibility. Defaults to UNRESTRICTED. */
		accessType?: LucidRepositoryAccessTypeInput;
		/** List of users to add to the repository. Must contain at least one owner. */
		users: Array<LucidAddRepositoryUserRequestInput>;
		/** Optional. Group Ids of groups whose members should have access to this repository. Only applicable to RESTRICTED repositories. */
		groups?: Array<number>;
	};
	'repositories.get': {
		/** The unique identifier of the repository */
		repositoryId: LucidRepositoryIdInput;
	};
	'repositories.groups.add': {
		/** The unique identifier of the repository */
		repositoryId: LucidRepositoryIdInput;
		/** Array of group IDs. */
		groups: Array<number>;
	};
	'repositories.groups.list': {
		/** The unique identifier of the repository */
		repositoryId: LucidRepositoryIdInput;
		pageSize?: number;
		pageToken?: string;
	};
	'repositories.groups.remove': {
		/** The unique identifier of the repository */
		repositoryId: LucidRepositoryIdInput;
		/** Array of group IDs. */
		groups: Array<number>;
	};
	'repositories.list': {
		pageSize?: number;
		pageToken?: string;
	};
	'repositories.users.add': {
		/** The unique identifier of the repository */
		repositoryId: LucidRepositoryIdInput;
		/** Array of users and their roles to add or update on the repository */
		users: Array<LucidAddRepositoryUserRequestInput>;
	};
	'repositories.users.list': {
		/** The unique identifier of the repository */
		repositoryId: LucidRepositoryIdInput;
		pageSize?: number;
		pageToken?: string;
	};
	'repositories.users.remove': {
		/** The unique identifier of the repository */
		repositoryId: LucidRepositoryIdInput;
		/** Array of user IDs to remove from the repository */
		users: Array<number>;
	};
	'shapeLibraries.custom.list': {
		pageSize?: number;
		pageToken?: string;
	};
	'shapeLibraries.customShapes.get': {
		/** ID of the custom shape library. */
		libraryId: LucidShapeLibraryIdInput;
		/** ID of the shape. */
		shapeId: LucidShapeLibraryShapeIdInput;
	};
	'shapeLibraries.customShapes.list': {
		/** ID of the custom shape library. */
		libraryId: LucidShapeLibraryIdInput;
		pageSize?: number;
		pageToken?: string;
	};
	'shapeLibraries.installed.list': {
		pageSize?: number;
		pageToken?: string;
	};
	'shapeLibraries.installedShapes.get': {
		/** ID of the installed shape library. */
		libraryId: LucidShapeLibraryIdInput;
		/** ID of the shape. */
		shapeId: LucidShapeLibraryShapeIdInput;
	};
	'shapeLibraries.installedShapes.list': {
		/** ID of the installed shape library. */
		libraryId: LucidShapeLibraryIdInput;
		pageSize?: number;
		pageToken?: string;
	};
	'shapeLibraries.standard.list': {
		pageSize?: number;
		pageToken?: string;
	};
	'shapeLibraries.standardShapes.get': {
		/** ID of the standard shape library. */
		libraryId: LucidShapeLibraryIdInput;
		/** Class identifier of the shape within the library (the human-readable class name for standard shapes). */
		shapeClassId: LucidStandardShapeClassIdInput;
	};
	'shapeLibraries.standardShapes.list': {
		/** ID of the standard shape library. */
		libraryId: LucidShapeLibraryIdInput;
		/** Number of shapes to return. Values of 0 or greater than 200 return up to 200 shapes. */
		pageSize?: number;
		/** Token from the previous response's Link header used to retrieve the next page. */
		pageToken?: string;
	};
	'shareLink.accept.create': {
		/** Id of the share link to retrieve information for. */
		shareLinkId: string;
	};
	'subscriptions.get': {
		/** Subscription ID */
		id: string;
	};
	'subscriptions.licenses.list': {
		/** Subscription ID */
		id: string;
		pageSize?: number;
		pageToken?: string;
	};
	'subscriptions.list': {
		pageSize?: number;
		pageToken?: string;
	};
	'teams.archive': {
		/** If the requesting user is an account owner, team admin, or team manager with the required permissions and they make the request with the value of “admin” as this header and include an admin scope, the request will be made using their admin permissions. */
		requestAs?: string;
		/** ID of the team to be archived, prefixed with `team_`. The legacy numeric team ID is also accepted. */
		teamId: string;
	};
	'teams.create': {
		/** If the requesting user is an account owner, team admin, or team manager with the required permissions and they make the request with the value of “admin” as this header and include an admin scope, the request will be made using their admin permissions. */
		requestAs?: string;
		/** The team's name. Max length of name is 80 characters. */
		name: string;
		type: LucidTeamTypeInput;
		/** Array of IDs of users to be on the team. */
		users: Array<number>;
	};
	'teams.get': {
		/** If the requesting user is an account owner, team admin, or team manager with the required permissions and they make the request with the value of “admin” as this header and include an admin scope, the request will be made using their admin permissions. */
		requestAs?: string;
		/** ID of the team to get, prefixed with `team_`. The legacy numeric team ID is also accepted. */
		teamId: string;
	};
	'teams.list': {
		/** If the requesting user is an account owner, team admin, or team manager with the required permissions and they make the request with the value of “admin” as this header and include an admin scope, the request will be made using their admin permissions. */
		requestAs?: string;
		/** The filter to apply to the returned teams. The only supported filter is "include=memberonly", which returns only teams that the requesting user is a member of. If no filter is provided, all `open` and `closed` teams on the account are returned, along with `hidden` teams that the requesting user… */
		filter?: 'include=memberonly';
		pageSize?: number;
		pageToken?: string;
	};
	'teams.restore': {
		/** If the requesting user is an account owner, team admin, or team manager with the required permissions and they make the request with the value of “admin” as this header and include an admin scope, the request will be made using their admin permissions. */
		requestAs?: string;
		/** ID of the team to be restored, prefixed with `team_`. The legacy numeric team ID is also accepted. */
		teamId: string;
	};
	'teams.update': {
		/** If the requesting user is an account owner, team admin, or team manager with the required permissions and they make the request with the value of “admin” as this header and include an admin scope, the request will be made using their admin permissions. */
		requestAs?: string;
		/** ID of the team to update, prefixed with `team_`. The legacy numeric team ID is also accepted. */
		teamId: string;
		/** The team's name. Max length of name is 80 characters. */
		name: string;
	};
	'teams.users.add': {
		/** If the requesting user is an account owner, team admin, or team manager with the required permissions and they make the request with the value of “admin” as this header and include an admin scope, the request will be made using their admin permissions. */
		requestAs?: string;
		/** ID of the team to which to add users, prefixed with `team_`. The legacy numeric team ID is also accepted. */
		teamId: string;
		/** Users to add to the team, given either as plain user IDs or as users each carrying an explicit role. A single request must use one form or the other; the two cannot be mixed. */
		users: Array<number> | Array<LucidTeamUserInput>;
	};
	'teams.users.list': {
		/** If the requesting user is an account owner, team admin, or team manager with the required permissions and they make the request with the value of “admin” as this header and include an admin scope, the request will be made using their admin permissions. */
		requestAs?: string;
		/** ID of the team to be queried, prefixed with `team_`. The legacy numeric team ID is also accepted. */
		teamId: string;
		pageSize?: number;
		pageToken?: string;
	};
	'teams.users.remove': {
		/** If the requesting user is an account owner, team admin, or team manager with the required permissions and they make the request with the value of “admin” as this header and include an admin scope, the request will be made using their admin permissions. */
		requestAs?: string;
		/** ID of the team from which to remove users, prefixed with `team_`. The legacy numeric team ID is also accepted. */
		teamId: string;
		/** Array of IDs of users to remove from the team. */
		users: Array<number>;
	};
	'transferUserContent.create': {
		/** Email of the user whose content will be transferred. */
		fromUser: string;
		/** Email of the user the content will be transferred to. */
		toUser: string;
	};
	'users.get': {
		/** ID of the user to be retrieved. */
		id: number;
	};
	'users.getProfile': Record<string, never>;
	'users.licenses.create': {
		/** User ID */
		id: number;
		/** The subscription ID to grant the license from */
		subscriptionId: string;
	};
	'users.licenses.list': {
		/** User ID */
		id: number;
	};
	'users.list': {
		pageSize?: number;
		pageToken?: string;
	};
	'users.searchByEmail': {
		emails?: Array<string>;
	};
};

export type LucidOperationOutputs = {
	'accounts.me.get': LucidAccountInformationResource;
	'accounts.meClassifications.list': {
		/** This page of results. */
		items: Array<LucidClassification>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'accounts.meDocuments.get': LucidDocument;
	'accounts.meDocuments.search': {
		/** This page of results. */
		items: Array<LucidAccountDocumentV2>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'accounts.meDocuments.update': LucidDocument;
	'accounts.meLegalHoldDocuments.list': {
		/** This page of results. */
		items: Array<LucidDocument>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'accounts.meLegalHolds.create': LucidLegalHold;
	'accounts.meLegalHolds.list': {
		/** This page of results. */
		items: Array<LucidLegalHold>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'accounts.meLegalHolds.update': LucidLegalHold;
	'accounts.meLegalHoldsRelease.create': LucidLegalHold;
	'accounts.meLegalHoldsUsers.add': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.meLegalHoldsUsers.list': {
		/** This page of results. */
		items: Array<LucidUser>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'accounts.meLegalHoldsUsers.remove': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.meStatuses.list': Array<LucidStatus>;
	'auditLogs.get': {
		/** This page of results. */
		items: Array<LucidAuditLogV2>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'auditLogs.query.create': {
		/** This page of results. */
		items: Array<LucidAuditLogV2>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'credentials.aws.create': LucidAwsCredentialObject;
	'credentials.aws.update': LucidAwsCredentialObject;
	'credentials.awsExternalId.get': LucidAwsCredentialExternalId;
	'credentials.azure.create': LucidAzureCredentialObject;
	'credentials.azure.update': LucidAzureCredentialObject;
	'credentials.delete': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'credentials.get': LucidCredentialObject;
	'credentials.googleCloud.create': LucidGoogleCloudCredentialObject;
	'credentials.googleCloud.update': LucidGoogleCloudCredentialObject;
	'credentials.list': {
		/** This page of results. */
		items: Array<LucidCredentialObject>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'dataSources.aws.createByAwsDataSourceId': LucidJobReferenceIdResponse;
	'dataSources.aws.createResource': LucidJobReferenceIdResponse;
	'dataSources.aws.update': LucidAwsDataSourceObject;
	'dataSources.awsRegions.list': Array<{
		/** The AWS region identifier */
		name?: string | null;
		/** The region type - "default" for standard regions, "optin" for regions that require explicit enablement */
		type?: string | null;
	}>;
	'dataSources.awsResources.list': Array<Record<string, LucidJsonValue>>;
	'dataSources.awsStatus.getByJobReferenceId': LucidAwsDataSourceJobStatusResponse;
	'dataSources.awsStatus.getForSource': LucidAwsDataSourceJobStatusResponse;
	'dataSources.awsUpload.create': LucidJobReferenceIdResponse;
	'dataSources.azure.createByAzureDataSourceId': LucidJobReferenceIdResponse;
	'dataSources.azure.createResource': LucidJobReferenceIdResponse;
	'dataSources.azure.update': LucidAzureDataSourceObject;
	'dataSources.azureResources.list': Array<Record<string, LucidJsonValue>>;
	'dataSources.azureStatus.getByJobReferenceId': LucidAzureDataSourceJobStatusResponse;
	'dataSources.azureStatus.getForSource': LucidAzureDataSourceJobStatusResponse;
	'dataSources.azureUpload.create': LucidJobReferenceIdResponse;
	'dataSources.delete': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'dataSources.get': LucidDataSourceObject;
	'dataSources.googleCloud.createByGoogleCloudDataSourceId': LucidJobReferenceIdResponse;
	'dataSources.googleCloud.createResource': LucidJobReferenceIdResponse;
	'dataSources.googleCloud.update': LucidGoogleCloudDataSourceObject;
	'dataSources.googleCloudResources.list': Array<
		Record<string, LucidJsonValue>
	>;
	'dataSources.googleCloudStatus.getByJobReferenceId': LucidGoogleCloudDataSourceJobStatusResponse;
	'dataSources.googleCloudStatus.getForSource': LucidGoogleCloudDataSourceJobStatusResponse;
	'dataSources.googleCloudUpload.create': LucidJobReferenceIdResponse;
	'dataSources.list': {
		/** This page of results. */
		items: Array<LucidDataSourceObject>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'documents.cloudAws.create': LucidJobReferenceIdResponse;
	'documents.cloudAwsStatus.get': LucidAwsModelJobStatusResponse;
	'documents.cloudAwsSync.create': LucidJobReferenceIdResponse;
	'documents.cloudAwsSyncStatus.get': LucidAwsModelJobStatusResponse;
	'documents.cloudAwsViewTemplates.list': Array<Record<string, LucidJsonValue>>;
	'documents.cloudAzure.create': LucidJobReferenceIdResponse;
	'documents.cloudAzureStatus.get': LucidAzureModelJobStatusResponse;
	'documents.cloudAzureSync.create': LucidJobReferenceIdResponse;
	'documents.cloudAzureSyncStatus.get': LucidAzureModelJobStatusResponse;
	'documents.cloudAzureViewTemplates.list': Array<
		Record<string, LucidJsonValue>
	>;
	'documents.cloudGoogleCloud.create': LucidJobReferenceIdResponse;
	'documents.cloudGoogleCloudStatus.get': LucidGoogleCloudModelJobStatusResponse;
	'documents.cloudGoogleCloudSync.create': LucidJobReferenceIdResponse;
	'documents.cloudGoogleCloudSyncStatus.get': LucidGoogleCloudModelJobStatusResponse;
	'documents.cloudGoogleCloudViewTemplates.list': Array<
		Record<string, LucidJsonValue>
	>;
	'documents.copy.create': LucidDocument;
	'documents.create': LucidDocument;
	'documents.describeLink': LucidLinkResource;
	'documents.exportJobs.create': LucidJobReferenceIdResponse;
	'documents.exportJobs.get': LucidExportDocumentJobStatusResponse;
	'documents.get': LucidDocument;
	'documents.images.get': {
		/** Temporary URL for downloading the original image with a GET request. */
		downloadUrl?: string | null;
		/** Time when the download URL expires. */
		expires?: string | null;
	};
	'documents.import': LucidDocument;
	'documents.importJobs.create': LucidImportDocumentJobEnqueueResponse;
	'documents.importJobs.get': LucidImportDocumentJobStatusResponse;
	'documents.importStandard': LucidDocument;
	'documents.mermaidDiagrams.createDocument': {
		document?: LucidDocument | null;
		/** ID of the created Mermaid diagram. */
		mermaidId?: string | null;
	};
	'documents.mermaidDiagrams.createInDocument': LucidMermaidDiagramIdResponse;
	'documents.mermaidDiagrams.get': LucidMermaidDiagram;
	'documents.mermaidDiagrams.list': {
		diagrams?: Array<LucidMermaidDiagram> | null;
	} & {
		/** Opaque token for the next page, when present. */
		nextPageToken?: string | null;
	};
	'documents.mermaidDiagrams.update': LucidMermaidDiagramIdResponse;
	'documents.replaceContent': LucidDocument;
	'documents.requestAccess': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'documents.search': {
		/** This page of results. */
		items: Array<LucidDocument>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'documents.sharesTeams.delete': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'documents.sharesTeams.get': LucidDocumentTeamCollaboratorV2;
	'documents.sharesTeams.replace': LucidDocumentTeamCollaboratorV2;
	'documents.sharesUsers.delete': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'documents.sharesUsers.get': LucidDocumentUserCollaborator;
	'documents.sharesUsers.list': {
		/** This page of results. */
		items: Array<LucidDocumentUserCollaborator>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'documents.sharesUsers.replace': LucidDocumentUserCollaborator;
	'documents.threads.create': LucidDocumentThread;
	'documents.threads.list': {
		/** This page of results. */
		items: Array<LucidDocumentThread>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'documents.threadsComments.create': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'documents.threadsComments.list': {
		/** This page of results. */
		items: Array<LucidDocumentComment>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'documents.trash': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'documents.update': LucidDocument;
	'feedback.create': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'folders.contents.list': {
		/** This page of results. */
		items: Array<LucidFolderContent>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'folders.create': LucidFolderWithRepositoryV2;
	'folders.get': LucidFolderWithRepositoryV2;
	'folders.restore': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'folders.rootContents.list': {
		/** This page of results. */
		items: Array<LucidFolderContent>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'folders.search': {
		/** This page of results. */
		items: Array<LucidFolder>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'folders.sharesGroups.delete': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'folders.sharesGroups.get': LucidFolderGroupCollaborator;
	'folders.sharesGroups.list': {
		/** This page of results. */
		items: Array<LucidFolderGroupCollaborator>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'folders.sharesGroups.replace': LucidFolderGroupCollaborator;
	'folders.sharesTeams.delete': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'folders.sharesTeams.get': LucidFolderTeamCollaboratorV2;
	'folders.sharesTeams.replace': LucidFolderTeamCollaboratorV2;
	'folders.sharesUsers.delete': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'folders.sharesUsers.get': LucidFolderUserCollaborator;
	'folders.sharesUsers.list': {
		/** This page of results. */
		items: Array<LucidFolderUserCollaborator>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'folders.sharesUsers.replace': LucidFolderUserCollaborator;
	'folders.trash': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'folders.update': LucidFolderWithRepositoryV2;
	'repositories.create': LucidRepositoryObject;
	'repositories.get': LucidRepositoryObject;
	'repositories.groups.add': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'repositories.groups.list': {
		/** This page of results. */
		items: Array<LucidRepositoryGroupCollaborator>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'repositories.groups.remove': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'repositories.list': {
		/** This page of results. */
		items: Array<LucidRepositoryObject>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'repositories.users.add': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'repositories.users.list': {
		/** This page of results. */
		items: Array<LucidRepositoryUser>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'repositories.users.remove': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'shapeLibraries.custom.list': {
		/** This page of results. */
		items: Array<LucidShapeLibrary>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'shapeLibraries.customShapes.get': LucidShapeLibraryShapeDetails;
	'shapeLibraries.customShapes.list': {
		/** This page of results. */
		items: Array<LucidShapeLibraryShape>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'shapeLibraries.installed.list': {
		/** This page of results. */
		items: Array<LucidShapeLibrary>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'shapeLibraries.installedShapes.get': LucidShapeLibraryShapeDetails;
	'shapeLibraries.installedShapes.list': {
		/** This page of results. */
		items: Array<LucidShapeLibraryShape>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'shapeLibraries.standard.list': {
		/** This page of results. */
		items: Array<LucidShapeLibrary>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'shapeLibraries.standardShapes.get': LucidStandardShapeDetailsV2;
	'shapeLibraries.standardShapes.list': {
		/** This page of results. */
		items: Array<LucidStandardShapeV2>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'shareLink.accept.create': LucidAcceptShareLinkResult;
	'subscriptions.get': LucidSubscription;
	'subscriptions.licenses.list': {
		/** This page of results. */
		items: Array<LucidLicense>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'subscriptions.list': {
		/** This page of results. */
		items: Array<LucidSubscription>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'teams.archive': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'teams.create': LucidTeamV2;
	'teams.get': LucidTeamV2;
	'teams.list': {
		/** This page of results. */
		items: Array<LucidTeamV2>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'teams.restore': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'teams.update': LucidTeamV2;
	'teams.users.add': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'teams.users.list': {
		/** This page of results. */
		items: Array<LucidProfile>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'teams.users.remove': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'transferUserContent.create': {
		/** Lucid accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': LucidUser;
	'users.getProfile': LucidProfile;
	'users.licenses.create': LucidLicense;
	'users.licenses.list': Array<LucidLicense>;
	'users.list': {
		/** This page of results. */
		items: Array<LucidUser>;
		/** Pass as pageToken to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'users.searchByEmail': Array<LucidProfile>;
};
