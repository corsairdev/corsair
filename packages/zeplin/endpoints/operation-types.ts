// Generated from Zeplin's OpenAPI spec (https://github.com/zeplin/openapi/blob/6868e4e04493d0aa76738b1fa7df8df3b93dbf00/descriptions/main.json,
// fetched 2026-12-11); zeplin-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type ZeplinJsonValue =
	| null
	| boolean
	| number
	| string
	| ZeplinJsonValue[]
	| { [key: string]: ZeplinJsonValue | undefined };

export const ZEPLIN_OPERATION_IDS = [
	'aliens.list',
	'annotations.create',
	'annotations.delete',
	'annotations.get',
	'annotations.list',
	'annotations.update',
	'billing.get',
	'comments.create',
	'comments.delete',
	'comments.update',
	'connectors.get',
	'connectors.list',
	'flowBoards.get',
	'flowBoards.list',
	'groups.list',
	'nodes.get',
	'nodes.list',
	'noteTypes.list',
	'notes.create',
	'notes.delete',
	'notes.get',
	'notes.list',
	'notes.update',
	'notifications.get',
	'notifications.list',
	'notifications.update',
	'notifications.updateMany',
	'organizationMembers.delete',
	'organizationMembers.invite',
	'organizationMembers.list',
	'organizationMembers.update',
	'organizationWebhooks.create',
	'organizationWebhooks.delete',
	'organizationWebhooks.get',
	'organizationWebhooks.list',
	'organizationWebhooks.update',
	'organizations.get',
	'organizations.list',
	'projectColors.create',
	'projectColors.list',
	'projectComponentSections.list',
	'projectComponents.get',
	'projectComponents.getLatestVersion',
	'projectComponents.list',
	'projectComponents.update',
	'projectConnectedComponents.list',
	'projectDesignTokens.get',
	'projectMembers.delete',
	'projectMembers.invite',
	'projectMembers.list',
	'projectPages.list',
	'projectSpacingSections.list',
	'projectSpacingTokens.list',
	'projectTextStyles.list',
	'projectTextStyles.update',
	'projectVariableCollections.list',
	'projectWebhooks.create',
	'projectWebhooks.delete',
	'projectWebhooks.get',
	'projectWebhooks.list',
	'projectWebhooks.update',
	'projects.get',
	'projects.list',
	'projects.listByOrganization',
	'projects.listByOrganizationMember',
	'projects.listByStyleguide',
	'projects.listByUser',
	'projects.update',
	'screenComponents.list',
	'screenSections.get',
	'screenSections.list',
	'screenVariants.get',
	'screenVariants.list',
	'screens.create',
	'screens.get',
	'screens.list',
	'screens.update',
	'styleguideColors.create',
	'styleguideColors.list',
	'styleguideColors.update',
	'styleguideComponentSections.list',
	'styleguideComponents.get',
	'styleguideComponents.getLatestVersion',
	'styleguideComponents.list',
	'styleguideComponents.update',
	'styleguideConnectedComponents.list',
	'styleguideDesignTokens.get',
	'styleguideMembers.delete',
	'styleguideMembers.invite',
	'styleguideMembers.list',
	'styleguidePages.list',
	'styleguideSpacingSections.list',
	'styleguideSpacingTokens.list',
	'styleguideTextStyles.list',
	'styleguideTextStyles.update',
	'styleguideVariableCollections.list',
	'styleguideWebhooks.create',
	'styleguideWebhooks.delete',
	'styleguideWebhooks.get',
	'styleguideWebhooks.list',
	'styleguideWebhooks.update',
	'styleguides.get',
	'styleguides.list',
	'styleguides.listByOrganization',
	'styleguides.listByOrganizationMember',
	'styleguides.listByUser',
	'styleguides.update',
	'userWebhooks.create',
	'userWebhooks.delete',
	'userWebhooks.get',
	'userWebhooks.list',
	'userWebhooks.update',
	'users.getCurrent',
	'versions.create',
	'versions.get',
	'versions.getLatest',
	'versions.list',
	'workflowStatuses.list',
] as const;

export type ZeplinOperationId = (typeof ZEPLIN_OPERATION_IDS)[number];

export type ZeplinColorDataInput = {
	/** Color's identifier in the design tool */
	source_id?: string;
	/** Red component of the color */
	r: number;
	/** Green component of the color */
	g: number;
	/** Blue component of the color */
	b: number;
	/** Alpha component of the color */
	a: number;
};

export type ZeplinNotificationTypeEnumInput =
	| 'workspace.project'
	| 'workspace.styleguide'
	| 'project.extension'
	| 'styleguide.extension'
	| 'user.project_membership'
	| 'user.styleguide_membership'
	| 'project.component'
	| 'styleguide.component'
	| 'project.color'
	| 'styleguide.color'
	| 'project.screen.note'
	| 'project.screen.note.comment'
	| 'project.screen'
	| 'project.text_style'
	| 'styleguide.text_style'
	| 'project.spacing_token'
	| 'styleguide.spacing_token'
	| 'project.jira_attachment'
	| 'project.screen_section.jira_attachment'
	| 'project.screen.jira_attachment'
	| 'workspace.organization.member'
	| 'project.slack_integration'
	| 'styleguide.slack_integration'
	| 'project.member'
	| 'styleguide.member'
	| 'project.flow_board';

export type ZeplinOrganizationWebhookEventEnumInput =
	| '*'
	| 'project.*'
	| 'project.color'
	| 'project.component'
	| 'project.member'
	| 'project.note'
	| 'project.note.comment'
	| 'project.note.comment.reaction'
	| 'project.screen'
	| 'project.screen.version'
	| 'project.spacing_token'
	| 'project.text_style'
	| 'styleguide.*'
	| 'styleguide.color'
	| 'styleguide.component'
	| 'styleguide.member'
	| 'styleguide.spacing_token'
	| 'styleguide.text_style'
	| 'workspace.*'
	| 'workspace.project'
	| 'workspace.styleguide'
	| 'workspace.organization'
	| 'workspace.organization.member';

/** The status of the project */
export type ZeplinProjectStatusEnumInput = 'active' | 'archived';

export type ZeplinProjectWebhookEventEnumInput =
	| 'project.*'
	| 'project.color'
	| 'project.component'
	| 'project.member'
	| 'project.note'
	| 'project.note.comment'
	| 'project.note.comment.reaction'
	| 'project.screen'
	| 'project.screen.version'
	| 'project.spacing_token'
	| 'project.text_style'
	| 'project.flow_board';

/** Position of the annotation with respect to top left corner. Values are normalized in [0, 1] */
export type ZeplinScreenAnnotationPositionInput = {
	x: number;
	y: number;
};

export type ZeplinScreenNoteColorNameEnumInput =
	| 'yellow'
	| 'orange'
	| 'peach'
	| 'green'
	| 'turquoise'
	| 'cornflower_blue'
	| 'deep_purple';

/** Position of the note with respect to top left corner. Values are normalized in [0, 1] */
export type ZeplinScreenNotePositionInput = {
	/** The X-coordinate of the note's position. For area notes, this represents the X-coordinate of the end point. */
	x: number;
	/** The Y-coordinate of the note's position. For area notes, this represents the Y-coordinate of the end point. */
	y: number;
	/** The X-coordinate of the start point for area notes. Ignored for point notes. */
	x_start?: number;
	/** The Y-coordinate of the start point for area notes. Ignored for point notes. */
	y_start?: number;
};

/** Status of the note */
export type ZeplinScreenNoteStatusEnumInput = 'open' | 'resolved';

/** The status of the styleguide */
export type ZeplinStyleguideStatusEnumInput = 'active' | 'archived';

export type ZeplinStyleguideWebhookEventEnumInput =
	| 'styleguide.*'
	| 'styleguide.color'
	| 'styleguide.component'
	| 'styleguide.member'
	| 'styleguide.spacing_token'
	| 'styleguide.text_style';

export type ZeplinUserWebhookEventEnumInput =
	| '*'
	| 'project.*'
	| 'project.color'
	| 'project.component'
	| 'project.member'
	| 'project.note'
	| 'project.note.comment'
	| 'project.note.comment.reaction'
	| 'project.screen'
	| 'project.screen.version'
	| 'project.spacing_token'
	| 'project.text_style'
	| 'styleguide.*'
	| 'styleguide.color'
	| 'styleguide.component'
	| 'styleguide.member'
	| 'styleguide.spacing_token'
	| 'styleguide.text_style'
	| 'workspace.*'
	| 'workspace.notification'
	| 'workspace.project'
	| 'workspace.styleguide';

/** The health of a webhook URL */
export type ZeplinWebhookHealthEnumInput = 'healthy' | 'unhealthy';

/** The status of the webhook */
export type ZeplinWebhookStatusEnumInput = 'active' | 'inactive';

/** Assets are automatically generated while exporting designs based on the platform the design is exported. Asset formats and densities change according to these platforms. Platform | Formats ---|---|--- Base | PNG (1.0, 1.5, 2.0, 3.0, 4.0), and PDF Web | PNG (1.0, 2.0, 3.0), SVG, and JPG (bitmap… */
export type ZeplinAsset = {
	/** Layer's identifier in the design tool */
	layer_source_id?: string | null;
	/** Display name of the asset */
	display_name?: string | null;
	/** Name of the layer containing the asset */
	layer_name?: string | null;
	contents?: Array<ZeplinAssetContent> | null;
};

export type ZeplinAssetContent = {
	/** URL of the asset content */
	url?: string | null;
	/** Format of the asset content */
	format?: string | null;
	/** Density of the asset content */
	density?: number | null;
};

export type ZeplinBlendModeEnum = string;

export type ZeplinBoundingRectangle = {
	width?: number | null;
	height?: number | null;
	x?: number | null;
	y?: number | null;
	/** Absolute position of the bounding rectangle */
	absolute?: ZeplinLayerPosition | null;
};

export type ZeplinCode = {
	/** The code snippet */
	snippet?: string | null;
	language?: ZeplinLanguageEnum | null;
};

export type ZeplinColor = {
	/** Identifier of the color */
	id?: string | null;
	/** The unix timestamp when the color was created */
	created?: number | null;
	/** Color's identifier in the design tool */
	source_id?: string | null;
	/** Name of the color */
	name?: string | null;
	/** Red component of the color */
	r?: number | null;
	/** Green component of the color */
	g?: number | null;
	/** Blue component of the color */
	b?: number | null;
	/** Alpha component of the color */
	a?: number | null;
	/** Source of the color–either `project` or `styleguide`. */
	source?: ZeplinResourceSource | null;
	/** Variable info of the color */
	variable_info?: ZeplinVariableInfo | null;
};

export type ZeplinColorData = {
	/** Color's identifier in the design tool */
	source_id?: string | null;
	/** Red component of the color */
	r?: number | null;
	/** Green component of the color */
	g?: number | null;
	/** Blue component of the color */
	b?: number | null;
	/** Alpha component of the color */
	a?: number | null;
};

export type ZeplinColorDesignToken = {
	/** The value of color token in `rgb(r, g, b)` or `rgba(r, g, b, a)` format. */
	value?: string | null;
	metadata?: ZeplinColorDesignTokenMetadata | null;
};

/** Additional information about the color token */
export type ZeplinColorDesignTokenMetadata = {
	/** Source of the design token–either `project` or `styleguide`. */
	source?: ZeplinDesignTokenSource | null;
	/** Details of the `Color` object that the design token is generated from. */
	resource?: ZeplinDesignTokenResource | null;
};

/** Color tokens */
export type ZeplinColorDesignTokens = Record<string, ZeplinColorDesignToken>;

export type ZeplinColorStop = {
	color?: ZeplinColorData | null;
	position?: number | null;
};

export type ZeplinComponent = {
	/** The unique id of the component */
	id?: string | null;
	/** The name of the component */
	name?: string | null;
	/** The description of the component */
	description?: string | null;
	image?: ZeplinSnapshotImage | null;
	/** The unix timestamp when the component was created */
	created?: number | null;
	/** The unix timestamp when the component was updated */
	updated?: number | null;
	section?: ZeplinComponentSectionReference | null;
	/** Variant properties of the component */
	variant_properties?: Array<ZeplinComponentVariantProperty> | null;
	/** Source of the text style. Either `project` or `styleguide`. */
	source?: ZeplinResourceSource | null;
	/** Design data in the latest version of the component. This exists if the related endpoint parameter (`include_latest_version=true`) is provided in component endpoints. */
	latest_version?: ZeplinComponentVersion | null;
};

export type ZeplinComponentGroup = {
	/** The unique id of the component section */
	id?: string | null;
	/** The unix timestamp when the component group was created */
	created?: number | null;
	/** The name of the component section */
	name?: string | null;
	/** The description of the component section */
	description?: string | null;
};

export type ZeplinComponentSection = {
	/** The unique id of the component section */
	id?: string | null;
	/** The unix timestamp when the component section was created */
	created?: number | null;
	/** The name of the component section */
	name?: string | null;
	/** The description of the component section */
	description?: string | null;
	groups?: Array<ZeplinComponentGroup> | null;
	variant?: ZeplinComponentSectionVariant | null;
};

export type ZeplinComponentSectionReference = {
	/** Unique id of the section that contains the component */
	id?: string | null;
	group?: (ZeplinEntityReference & ZeplinJsonValue) | null;
};

/** Variant information for this component section */
export type ZeplinComponentSectionVariant = {
	/** List of variant properties that the components of this section take */
	properties?: Array<ZeplinComponentSectionVariantProperty> | null;
	/** Unique identifier used for this variant in the source design file */
	source_id?: string | null;
};

export type ZeplinComponentSectionVariantProperty = {
	/** Unique id of the variant property */
	id?: string | null;
	/** Name of the variant property (e.g. `“type”`, `“state”`, etc.) */
	name?: string | null;
	/** Possible values that the property can take (e.g. `["default", "hover", "pressed"]`) */
	values?: Array<string> | null;
};

export type ZeplinComponentVariantProperty = {
	/** Unique id of the variant property */
	id?: string | null;
	/** Name of the variant property (e.g. `“type”`, `“state”`, etc.) */
	name?: string | null;
	/** Value for this property of the component (e.g. `"primary"`) */
	value?: string | null;
};

export type ZeplinComponentVersion = {
	/** The unique id of the version */
	id?: string | null;
	creator?: ZeplinUser | null;
	/** URL of the image for the version */
	image_url?: string | null;
	thumbnails?: ZeplinThumbnails | null;
	source?: (ZeplinSourceEnum & ZeplinJsonValue) | null;
	/** Source file url of the version */
	source_file_url?: string | null;
	/** Width of the version */
	width?: number | null;
	/** Height of the version */
	height?: number | null;
	background_color?: ZeplinColorData | null;
	/** Pixel density */
	density_scale?: number | null;
	links?: Array<ZeplinLink> | null;
	grid?: ZeplinGrid | null;
	/** Layers of the component version */
	layers?: Array<ZeplinLayer> | null;
	/** Assets of the component version */
	assets?: Array<ZeplinAsset> | null;
	/** The unix timestamp when the component version was created */
	created?: number | null;
};

export type ZeplinConnectedComponent = {
	/** Components that are connected */
	components?: Array<ZeplinEntityReference> | null;
	/** File path of the connected component from the source code */
	file_path?: string | null;
	/** Name of the connected component */
	name?: string | null;
	/** Description of the connected component */
	description?: string | null;
	code?: ZeplinCode | null;
	/** Links of the connected component */
	links?: Array<ZeplinConnectedComponentLink> | null;
	source?: ZeplinResourceSource | null;
};

export type ZeplinConnectedComponentLink = {
	/** Type of the link */
	type?: string | null;
	/** Url of the link */
	url?: string | null;
	/** Name for custom links */
	name?: string | null;
};

/** Font information for the text style */
export type ZeplinDesignTokenFont = {
	/** Font family of the text style, e.g. `Roboto`, `Arial` */
	family?: string | null;
	/** Font size of the text style */
	size?: number | null;
	/** Font weight of the text style, e.g. `500`, `700` */
	weight?: number | null;
	/** Font stretch form of the text style, e.g. `0.75`, `1.00` */
	stretch?: number | null;
};

/** The source project of the token */
export type ZeplinDesignTokenProject = {
	/** The unique id of the source project */
	id?: string | null;
	/** The name of the source project */
	name?: string | null;
	/** The target platform of the source project */
	platform?: string | null;
	/** Reference of the styleguide which the source project is linked to */
	linked_styleguide?: ZeplinEntityReference | null;
};

/** Details of the resource that the design token is generated from. */
export type ZeplinDesignTokenResource = {
	/** The unique id of the resource */
	id?: string | null;
	/** The type of the resource */
	type?: string | null;
};

/** Source details for design token. It has to be either `project` or `styleguide`. */
export type ZeplinDesignTokenSource = {
	project?: ZeplinDesignTokenProject | null;
	styleguide?: ZeplinDesignTokenStyleguide | null;
};

/** The source styleguide of the token */
export type ZeplinDesignTokenStyleguide = {
	/** The unique id of the source styleguide */
	id?: string | null;
	/** The name of the source styleguide */
	name?: string | null;
	/** The target platform of the source styleguide */
	platform?: string | null;
	/** Reference of the parent styleguide of the source styleguide */
	parent?: ZeplinEntityReference | null;
};

export type ZeplinDesignTokens = {
	colors?: ZeplinColorDesignTokens | null;
	spacing?: ZeplinSpacingDesignTokens | null;
	text_styles?: ZeplinTextStyleDesignTokens | null;
};

/** If `status` is `"linked"`, project or styleguide uses its parent styleguide as the source of preferences. */
export type ZeplinDisabledOrLinkedRemPreferences = {
	/** The status of the preferences. */
	status?: string | null;
};

export type ZeplinEnabledRemPreferences = {
	/** The status of the preferences */
	status?: string | null;
	/** Font size of the root element */
	root_font_size?: number | null;
	/** Whether rem unit is used for font sizes */
	use_for_font_sizes?: boolean | null;
	/** Whether rem unit is used for measurements */
	use_for_measurements?: boolean | null;
};

export type ZeplinEntityReference = {
	/** Id of the entity */
	id?: string | null;
};

export type ZeplinFlowBoard = {
	/** Identifier of the board */
	id?: string | null;
	/** Name of the board */
	name?: string | null;
	/** Number of connectors in the board */
	number_of_connectors?: number | null;
	/** Number of nodes in the board */
	number_of_nodes?: number | null;
	/** Number of groups in the board */
	number_of_groups?: number | null;
};

export type ZeplinFlowBoardAnnotationNode = {
	/** The unique id of the screen node */
	id?: string | null;
	type?: string | null;
	position?: ZeplinFlowBoardPosition | null;
	width?: number | null;
	height?: number | null;
	color?: ZeplinFlowBoardNodeColor | null;
	font_size?: string | null;
	font_type?: string | null;
	/** The text content of the annotation */
	text?: string | null;
	note_type?: ZeplinScreenAnnotationNoteType | null;
};

export type ZeplinFlowBoardConnection = {
	node?: ZeplinEntityReference | null;
	style?: string | null;
	/** Layer's identifier in the design tool */
	layer_source_id?: string | null;
	connection_position?: ZeplinFlowBoardConnectionPosition | null;
};

export type ZeplinFlowBoardConnectionPosition = {
	dot_index?: number | null;
	side?: string | null;
};

export type ZeplinFlowBoardConnector = {
	/** The unique id of the connector */
	id?: string | null;
	type?: string | null;
	start?: ZeplinFlowBoardConnection | null;
	end?: ZeplinFlowBoardConnection | null;
	label?: ZeplinFlowBoardConnectorLabel | null;
	/** Color for the connector */
	color?: string | null;
};

export type ZeplinFlowBoardConnectorLabel = {
	/** Text for the connector label */
	text?: string | null;
	/** Percentage based position of the connector label */
	position?: number | null;
	/** Width of the connector label */
	width?: number | null;
};

export type ZeplinFlowBoardGroup = {
	/** Identifier of the flow board group */
	id?: string | null;
	/** The unix timestamp when the color was created */
	created?: number | null;
	/** Name of the flow board */
	name?: string | null;
	color?: ZeplinColorData | null;
};

export type ZeplinFlowBoardNode =
	| ZeplinFlowBoardScreenNode
	| ZeplinFlowBoardTextNode
	| ZeplinFlowBoardVariantGroupNode
	| ZeplinFlowBoardShapeNode
	| ZeplinFlowBoardAnnotationNode;

export type ZeplinFlowBoardNodeColor = {
	/** Red component of the color */
	r?: number | null;
	/** Green component of the color */
	g?: number | null;
	/** Blue component of the color */
	b?: number | null;
	/** Alpha component of the color */
	a?: number | null;
};

export type ZeplinFlowBoardPosition = {
	x?: number | null;
	y?: number | null;
};

export type ZeplinFlowBoardScreenNode = {
	/** The unique id of the screen node */
	id?: string | null;
	type?: string | null;
	position?: ZeplinFlowBoardPosition | null;
	screen?: ZeplinEntityReference | null;
};

export type ZeplinFlowBoardShapeNode = {
	/** The unique id of the shape node */
	id?: string | null;
	type?: string | null;
	shape_type?: string | null;
	position?: ZeplinFlowBoardPosition | null;
	text?: string | null;
	width?: number | null;
	height?: number | null;
	color?: ZeplinFlowBoardNodeColor | null;
};

export type ZeplinFlowBoardTextNode = {
	/** The unique id of the text node */
	id?: string | null;
	type?: string | null;
	position?: ZeplinFlowBoardPosition | null;
	text?: string | null;
	width?: number | null;
};

export type ZeplinFlowBoardVariantGroupNode = {
	/** The unique id of the variant group node */
	id?: string | null;
	type?: string | null;
	position?: ZeplinFlowBoardPosition | null;
	variant_group?: ZeplinEntityReference | null;
	default_variant?: ZeplinEntityReference | null;
};

export type ZeplinGradient = {
	/** Type of the gradient */
	type?: string | null;
	/** Angle of the gradient */
	angle?: number | null;
	/** Scale of the gradient */
	scale?: number | null;
	color_stops?: Array<ZeplinColorStop> | null;
	/** Opacity of the gradient */
	opacity?: number | null;
};

export type ZeplinGrid = {
	horizontal_offset?: number | null;
	vertical_offset?: number | null;
	vertical?: ZeplinVerticalGrid | null;
	horizontal?: ZeplinHorizontalGrid | null;
};

export type ZeplinHorizontalGrid = {
	gutter_height?: number | null;
	row_height?: number | null;
	number_of_rows?: number | null;
};

export type ZeplinHotspotBoundingRectangle = {
	width?: number | null;
	height?: number | null;
	x?: number | null;
	y?: number | null;
};

/** Programming language */
export type ZeplinLanguageEnum = string;

export type ZeplinLayer = {
	/** Layer's unique id */
	id?: string | null;
	/** Layer's identifier in the design tool */
	source_id?: string | null;
	/** Type of the layer */
	type?: string | null;
	/** Name of the layer */
	name?: string | null;
	/** Bounding rectangle of the layer */
	rect?: ZeplinBoundingRectangle | null;
	/** Fills applied to the layer */
	fills?: Array<ZeplinLayerFill> | null;
	/** Borders of the layer */
	borders?: Array<ZeplinLayerBorder> | null;
	/** Shadows applied to the layer */
	shadows?: Array<ZeplinLayerShadow> | null;
	blur?: ZeplinLayerBlur | null;
	/** Opacity of the layer, [0, 1] */
	opacity?: number | null;
	blend_mode?: ZeplinBlendModeEnum | null;
	/** Border radius of the layer */
	border_radius?: number | null;
	/** Rotation of the layer */
	rotation?: number | null;
	/** Indicates whether the layer has assets or not */
	exportable?: boolean | null;
	/** Text of the text layer */
	content?: string | null;
	text_styles?: Array<ZeplinLayerTextStyle> | null;
	layers?: Array<ZeplinLayer> | null;
	/** Name of the component the group layer is referencing */
	component_name?: string | null;
	/** Auto layout settings of the group layer */
	layout?: ZeplinLayerLayout | null;
	/** Resizing constraints of the layer relative to its parent */
	constraints?: ZeplinLayerConstraints | null;
	/** Per-corner border radius of the layer */
	corner_radius?: ZeplinLayerCornerRadius | null;
	/** Alignment of the layer within its parent's auto layout */
	layout_alignment?: string | null;
	/** Factor by which the layer grows to fill its parent's auto layout */
	layout_grow?: number | null;
	/** Horizontal alignment of the layer within its parent's grid cell */
	grid_child_horizontal_alignment?: string | null;
	/** Vertical alignment of the layer within its parent's grid cell */
	grid_child_vertical_alignment?: string | null;
	/** Column index of the layer within its parent's grid */
	grid_column_index?: number | null;
	/** Number of columns the layer spans within its parent's grid */
	grid_column_span?: number | null;
	/** Row index of the layer within its parent's grid */
	grid_row_index?: number | null;
	/** Number of rows the layer spans within its parent's grid */
	grid_row_span?: number | null;
	/** Minimum width of the layer */
	min_width?: number | null;
	/** Maximum width of the layer */
	max_width?: number | null;
	/** Minimum height of the layer */
	min_height?: number | null;
	/** Maximum height of the layer */
	max_height?: number | null;
};

/** Blur applied to the layer */
export type ZeplinLayerBlur = {
	/** Type of the blur */
	type?: string | null;
	/** Radius of the blur */
	radius?: number | null;
};

export type ZeplinLayerBorder = {
	/** Position of the border */
	position?: string | null;
	/** Thickness of the border */
	thickness?: number | null;
	fill?: ZeplinLayerFill | null;
};

/** Resizing constraints of the layer relative to its parent */
export type ZeplinLayerConstraints = {
	/** Identifier of the layer the constraints are relative to */
	relative_to?: string | null;
	/** Horizontal resizing constraint */
	horizontal?: {
		/** Sizing mode of the layer along the axis */
		sizing_mode?: string | null;
		/** Indicates whether the layer is pinned to the minimum edge of the axis */
		min?: boolean | null;
		/** Indicates whether the layer is pinned to the maximum edge of the axis */
		max?: boolean | null;
	} | null;
	/** Vertical resizing constraint */
	vertical?: {
		/** Sizing mode of the layer along the axis */
		sizing_mode?: string | null;
		/** Indicates whether the layer is pinned to the minimum edge of the axis */
		min?: boolean | null;
		/** Indicates whether the layer is pinned to the maximum edge of the axis */
		max?: boolean | null;
	} | null;
};

/** Per-corner border radius of the layer */
export type ZeplinLayerCornerRadius = {
	/** Radius of the top-left corner */
	top_left?: number | null;
	/** Radius of the top-right corner */
	top_right?: number | null;
	/** Radius of the bottom-right corner */
	bottom_right?: number | null;
	/** Radius of the bottom-left corner */
	bottom_left?: number | null;
};

export type ZeplinLayerFill = {
	/** Type of the fill */
	type?: string | null;
	color?: ZeplinColorData | null;
	gradient?: ZeplinGradient | null;
	blend_mode?: ZeplinBlendModeEnum | null;
};

/** Size of a column or row in a grid layout */
export type ZeplinLayerGridSize = {
	/** Type of the grid track size */
	type?: string | null;
	/** Size value of the grid track */
	value?: number | null;
};

/** Auto layout (and grid layout) settings applied to the group layer */
export type ZeplinLayerLayout = {
	/** Direction the children are laid out in */
	direction?: string | null;
	/** Distribution of the children along the layout direction */
	distribution?: string | null;
	/** Gap between the children */
	gap?: number | null;
	/** Alignment of the children across the layout direction */
	item_alignment?: string | null;
	/** Padding around the children */
	padding?: {
		top?: number | null;
		right?: number | null;
		bottom?: number | null;
		left?: number | null;
	} | null;
	/** Indicates whether the children wrap onto multiple lines */
	wrap?: boolean | null;
	/** Gap between the wrapped lines */
	wrap_gap?: number | null;
	/** Number of columns, for grid layouts */
	column_count?: number | null;
	/** Gap between the columns, for grid layouts */
	column_gap?: number | null;
	/** Number of rows, for grid layouts */
	row_count?: number | null;
	/** Gap between the rows, for grid layouts */
	row_gap?: number | null;
	/** Sizes of the columns, for grid layouts */
	column_sizes?: Array<ZeplinLayerGridSize> | null;
	/** Sizes of the rows, for grid layouts */
	row_sizes?: Array<ZeplinLayerGridSize> | null;
};

export type ZeplinLayerPosition = {
	x?: number | null;
	y?: number | null;
};

export type ZeplinLayerShadow = {
	/** Type of the shadow */
	type?: string | null;
	/** Horizontal offset of the shadow */
	offset_x?: number | null;
	/** Vertical offset of the shadow */
	offset_y?: number | null;
	/** Blur radius of the shadow */
	blur_radius?: number | null;
	/** Spread of the shadow */
	spread?: number | null;
	color?: ZeplinColorData | null;
};

export type ZeplinLayerTextStyle = {
	range?: ZeplinLayerTextStyleRange | null;
	style?: ZeplinTextStyleData | null;
};

export type ZeplinLayerTextStyleRange = {
	/** Start of the range */
	location?: number | null;
	/** Length of the range */
	length?: number | null;
};

export type ZeplinLink = {
	/** Bounding rectangle of the link's hotspot */
	rect?: ZeplinHotspotBoundingRectangle | null;
	destination?: ZeplinLinkDestination | null;
};

export type ZeplinLinkDestination = {
	name?: string | null;
	/** Type of the link (`component` or `previous`) */
	type?: string | null;
};

/** Notification objects have a polymorphic structure. They can be of various types and each type has a certain set of actions that describe the notification further. Notification content (specifically `resource` and `context` fields) varies based on the value of type field. These variations and… */
export type ZeplinNotification = {
	/** The unique id of the notification */
	id?: string | null;
	type?: (ZeplinNotificationTypeEnum & ZeplinJsonValue) | null;
	/** Whether the notification is read or not */
	is_read?: boolean | null;
	/** Action that causes the notification */
	action?: string | null;
	/** The unix timestamp when the screen was created */
	created?: number | null;
	/** The unix timestamp when the screen was updated */
	updated?: number | null;
	resource?: ZeplinNotificationResource | null;
	/** Additional objects which are related to the main resource object. The content of this object changes depending on the `type` field (e.g. `{ project: { ... }, screen: { ... } }` for a screen related notification). */
	context?: Record<string, ZeplinJsonValue> | null;
	actor?: ZeplinNotificationActor | null;
};

/** The actor of the change triggering this notification */
export type ZeplinNotificationActor = {
	/** User object */
	user?: ZeplinUser | null;
};

/** The main object that this notification is related. It contains the ID of the object along with its type and partial data. The content of this object varies between notification types. */
export type ZeplinNotificationResource = {
	/** The unique id of the resource (e.g. `"5ed05ecf3356a7967b21f12b"`) */
	id?: string | null;
	/** Type of the object, which is one of the API models (e.g. `"ScreenVersion"`) */
	type?: string | null;
	/** Partial data of the resource, whose content changes depending on the `type` field */
	extra?: Record<string, ZeplinJsonValue> | null;
};

export type ZeplinNotificationTypeEnum = string;

export type ZeplinOrganization = {
	/** Organization's unique id */
	id?: string | null;
	/** Name of the user */
	name?: string | null;
	/** URL of the organization's logo */
	logo?: string | null;
	/** Members of the organization (Does not exist on the response when user is restricted in organization) */
	members?: Array<ZeplinOrganizationMember> | null;
};

export type ZeplinOrganizationBilling = {
	/** Total number of seats reserved for the organization */
	total_seat_count?: number | null;
	/** Number of used seats for the organization */
	used_seat_count?: number | null;
};

export type ZeplinOrganizationMember = {
	user?: ZeplinUser | null;
	/** Tags of the user in the organization */
	tags?: Array<string> | null;
	/** The role of the user in the organization ☝️Note that the Developer role maps to `member` and the Reviewer role maps to `alien` in the API. */
	role?: string | null;
	/** Whether the user's membership is restricted to only the projects that they are member of */
	restricted?: boolean | null;
	/** Invitation timestamp of the user to the organization */
	invited?: number | null;
};

export type ZeplinOrganizationSummary = {
	/** Organization's unique id */
	id?: string | null;
	/** Name of the user */
	name?: string | null;
	/** URL of the organization's logo */
	logo?: string | null;
};

export type ZeplinOrganizationWebhook = {
	/** The unique id of the webhook */
	id?: string | null;
	/** The URL of the webhook */
	url?: string | null;
	/** The name of the webhook */
	name?: string | null;
	status?: ZeplinWebhookStatusEnum | null;
	url_health?: ZeplinWebhookHealthEnum | null;
	/** The unix timestamp when the webhook was created */
	created?: number | null;
	/** The unix timestamp when the webhook was updated */
	updated?: number | null;
	created_by?: (ZeplinUser & ZeplinJsonValue) | null;
	updated_by?: (ZeplinUser & ZeplinJsonValue) | null;
	zeplin_app?: (ZeplinZeplinApplication & ZeplinJsonValue) | null;
	/** The events of the webhook */
	events?: Array<ZeplinOrganizationWebhookEventEnum> | null;
	/** The project ids of the webhooks. Note: `*` wildcard denotes all project_ids */
	project_ids?: Array<string> | null;
	/** The styleguide ids of the webhooks. Note: `*` wildcard denotes all styleguide_ids */
	styleguide_ids?: Array<string> | null;
};

export type ZeplinOrganizationWebhookEventEnum = string;

export type ZeplinPage = {
	/** The unique id of the page */
	id?: string | null;
	/** The name of the page */
	name?: string | null;
	/** The type of the page */
	type?: string | null;
	/** The description of the page */
	description?: string | null;
	/** Array of component section IDs */
	componentSections?: Array<string> | null;
};

export type ZeplinProject = {
	/** The unique id of the project */
	id?: string | null;
	/** The name of the project */
	name?: string | null;
	/** The description of the project */
	description?: string | null;
	/** The target platform of the project */
	platform?: string | null;
	/** URL of the project's thumbnail image */
	thumbnail?: string | null;
	status?: ZeplinProjectStatusEnum | null;
	organization?: ZeplinOrganizationSummary | null;
	rem_preferences?: ZeplinRemPreferences | null;
	workflow_status?: ZeplinWorkflowStatus | null;
	/** URL of the project's scene (public projects only) */
	scene_url?: string | null;
	/** The unix timestamp when the project was created */
	created?: number | null;
	/** The unix timestamp when the project was updated */
	updated?: number | null;
	/** The number of members of the project */
	number_of_members?: number | null;
	/** The number of screens in the project */
	number_of_screens?: number | null;
	/** The number of components exported to the project */
	number_of_components?: number | null;
	/** The number of connected components in the project */
	number_of_connected_components?: number | null;
	/** The number of text styles added to the project */
	number_of_text_styles?: number | null;
	/** The number of colors added to the project */
	number_of_colors?: number | null;
	/** The number of spacing tokens added to the project */
	number_of_spacing_tokens?: number | null;
	/** Reference the styleguide which the project is linked to */
	linked_styleguide?: ZeplinEntityReference | null;
};

export type ZeplinProjectMember = {
	user?: ZeplinUser | null;
	/** The role of the user in the project */
	role?: string | null;
};

/** The status of the project */
export type ZeplinProjectStatusEnum = string;

export type ZeplinProjectWebhook = {
	/** The unique id of the webhook */
	id?: string | null;
	/** The URL of the webhook */
	url?: string | null;
	/** The name of the webhook */
	name?: string | null;
	status?: ZeplinWebhookStatusEnum | null;
	url_health?: ZeplinWebhookHealthEnum | null;
	/** The unix timestamp when the webhook was created */
	created?: number | null;
	/** The unix timestamp when the webhook was updated */
	updated?: number | null;
	created_by?: (ZeplinUser & ZeplinJsonValue) | null;
	updated_by?: (ZeplinUser & ZeplinJsonValue) | null;
	zeplin_app?: (ZeplinZeplinApplication & ZeplinJsonValue) | null;
	/** The events of the webhook */
	events?: Array<ZeplinProjectWebhookEventEnum> | null;
};

export type ZeplinProjectWebhookEventEnum = string;

export type ZeplinReaction = {
	/** Unique id of the reaction */
	id?: string | null;
	/** Type of the reaction (e.g., thumbsup, eyes, etc.) */
	short_code?: string | null;
	/** Unicode representation of the reaction */
	unicode?: string | null;
	users?: Array<ZeplinUser> | null;
};

/** rem preferences of project or styleguide. The content of this property varies depending on the value of its status field. */
export type ZeplinRemPreferences =
	| ZeplinEnabledRemPreferences
	| ZeplinDisabledOrLinkedRemPreferences;

/** The source project of the resource */
export type ZeplinResourceProjectSource = {
	/** The unique id of the source project */
	id?: string | null;
	/** The name of the source project */
	name?: string | null;
	/** The target platform of the source project */
	platform?: string | null;
	/** Reference of the styleguide which the source project is linked to */
	linked_styleguide?: ZeplinEntityReference | null;
};

/** Source details for resource. It has to be either `project` or `styleguide`. */
export type ZeplinResourceSource = {
	project?: ZeplinResourceProjectSource | null;
	styleguide?: ZeplinResourceStyleguideSource | null;
};

/** The source styleguide of the resource */
export type ZeplinResourceStyleguideSource = {
	/** The unique id of the source styleguide */
	id?: string | null;
	/** The name of the source styleguide */
	name?: string | null;
	/** The target platform of the source styleguide */
	platform?: string | null;
	/** Reference of the parent styleguide of the source styleguide */
	parent?: ZeplinEntityReference | null;
};

export type ZeplinScreen = {
	/** The unique id of the screen */
	id?: string | null;
	/** The name of the screen */
	name?: string | null;
	/** The description of the screen */
	description?: string | null;
	/** The tags platform of the screen */
	tags?: Array<string> | null;
	image?: ZeplinSnapshotImage | null;
	/** The unix timestamp when the screen was created */
	created?: number | null;
	/** The unix timestamp when the screen was updated */
	updated?: number | null;
	/** The number of versions exported to the screen */
	number_of_versions?: number | null;
	/** The number of notes in the screen */
	number_of_notes?: number | null;
	/** The number of annotations in the screen */
	number_of_annotations?: number | null;
	/** Reference of the section that contains the screen */
	section?: ZeplinEntityReference | null;
	variant?: ZeplinScreenVariant | null;
};

export type ZeplinScreenAnnotation = {
	/** The unique id of the annotation */
	id?: string | null;
	/** The text of the annotation */
	content?: string | null;
	type?: ZeplinScreenAnnotationNoteType | null;
	position?: ZeplinScreenAnnotationPosition | null;
	creator?: ZeplinUser | null;
	/** The user who last updated the content of the annotation */
	updated_by?: ZeplinUser | null;
	/** The unix timestamp when the annotation was last updated */
	updated?: number | null;
	/** The unix timestamp when the annotation was created */
	created?: number | null;
};

export type ZeplinScreenAnnotationColor = {
	/** Name of the color */
	name?: string | null;
	/** Red component of the color */
	r?: number | null;
	/** Green component of the color */
	g?: number | null;
	/** Blue component of the color */
	b?: number | null;
	/** Alpha component of the color */
	a?: number | null;
};

export type ZeplinScreenAnnotationNoteType = {
	/** The unique id of the annotation */
	id?: string | null;
	/** Name of the note type */
	name?: ZeplinScreenAnnotationNoteTypeEnum | null;
	/** Color of the note type */
	color?: ZeplinScreenAnnotationColor | null;
};

/** Type of the annotation note */
export type ZeplinScreenAnnotationNoteTypeEnum = string;

/** Position of the annotation with respect to top left corner. Values are normalized in [0, 1] */
export type ZeplinScreenAnnotationPosition = {
	x?: number | null;
	y?: number | null;
};

/** Screen notes are comments added to a screen and can be either point notes, which have a single point in the position field, or area notes, which have a position field containing both a start and end point to define a rectangular region. */
export type ZeplinScreenNote = {
	/** The unique id of the note */
	id?: string | null;
	creator?: ZeplinUser | null;
	/** Order of the note in the screen (e.g., 1, 2, 3, so on) */
	order?: number | null;
	status?: ZeplinScreenNoteStatusEnum | null;
	position?: ZeplinScreenNotePosition | null;
	color?: ZeplinScreenNoteColor | null;
	comments?: Array<ZeplinScreenNoteComment> | null;
	/** The unix timestamp when the note was created */
	created?: number | null;
};

export type ZeplinScreenNoteColor = {
	/** Name of the color */
	name?: ZeplinScreenNoteColorNameEnum | null;
	/** Red component of the color */
	r?: number | null;
	/** Green component of the color */
	g?: number | null;
	/** Blue component of the color */
	b?: number | null;
	/** Alpha component of the color */
	a?: number | null;
};

export type ZeplinScreenNoteColorNameEnum = string;

export type ZeplinScreenNoteComment = {
	/** Unique id of the comment */
	id?: string | null;
	/** Content of the comment */
	content?: string | null;
	author?: ZeplinUser | null;
	/** The unix timestamp when the comment was updated */
	updated?: number | null;
	/** Reactions to the comment */
	reactions?: Array<ZeplinReaction> | null;
	/** The version of the screen this comment is associated with */
	screen_version_id?: string | null;
};

/** Position of the note with respect to top left corner. Values are normalized in [0, 1] */
export type ZeplinScreenNotePosition = {
	/** The X-coordinate of the note's position. For area notes, this represents the X-coordinate of the end point. */
	x?: number | null;
	/** The Y-coordinate of the note's position. For area notes, this represents the Y-coordinate of the end point. */
	y?: number | null;
	/** The X-coordinate of the start point for area notes. Ignored for point notes. */
	x_start?: number | null;
	/** The Y-coordinate of the start point for area notes. Ignored for point notes. */
	y_start?: number | null;
};

/** Status of the note */
export type ZeplinScreenNoteStatusEnum = string;

export type ZeplinScreenSection = {
	/** The unique id of the screen section */
	id?: string | null;
	/** The unix timestamp when the screen section was created */
	created?: number | null;
	/** The name of the screen section */
	name?: string | null;
	/** The description of the screen section */
	description?: string | null;
	parent?: ZeplinEntityReference | null;
};

export type ZeplinScreenVariant = {
	/** Value for this variant of the screen */
	value?: string | null;
	group?: ZeplinScreenVariantGroupReference | null;
};

export type ZeplinScreenVariantGroup = {
	/** The unique id of the screen variant */
	id?: string | null;
	/** The name of the screen variant */
	name?: string | null;
	variants?: Array<ZeplinScreenVariantGroupValue> | null;
};

/** Variant group that contains the screen */
export type ZeplinScreenVariantGroupReference = {
	/** Unique id of the screen variant */
	id?: string | null;
	/** Name of the screen variant */
	name?: string | null;
};

export type ZeplinScreenVariantGroupValue = {
	/** Unique id of the variant screen */
	screen_id?: string | null;
	/** Value for the variant */
	value?: string | null;
};

export type ZeplinScreenVersion = {
	/** The unique id of the version */
	id?: string | null;
	creator?: ZeplinUser | null;
	commit?: ZeplinVersionCommit | null;
	/** URL of the image for the version */
	image_url?: string | null;
	thumbnails?: ZeplinThumbnails | null;
	source?: (ZeplinSourceEnum & ZeplinJsonValue) | null;
	/** Source file url of the version */
	source_file_url?: string | null;
	/** Width of the version */
	width?: number | null;
	/** Height of the version */
	height?: number | null;
	background_color?: ZeplinColorData | null;
	/** Pixel density */
	density_scale?: number | null;
	links?: Array<ZeplinLink> | null;
	grid?: ZeplinGrid | null;
	/** Layers of the screen version */
	layers?: Array<ZeplinLayer> | null;
	/** Assets of the screen version */
	assets?: Array<ZeplinAsset> | null;
	/** The unix timestamp when the screen version was created */
	created?: number | null;
};

export type ZeplinScreenVersionSummary = {
	/** The unique id of the version */
	id?: string | null;
	creator?: ZeplinUser | null;
	commit?: ZeplinVersionCommit | null;
	/** URL of the image for the version */
	image_url?: string | null;
	thumbnails?: ZeplinThumbnails | null;
	source?: (ZeplinSourceEnum & ZeplinJsonValue) | null;
	/** Source file url of the version */
	source_file_url?: string | null;
	/** Width of the version */
	width?: number | null;
	/** Height of the version */
	height?: number | null;
	background_color?: ZeplinColorData | null;
	/** Pixel density */
	density_scale?: number | null;
	links?: Array<ZeplinLink> | null;
	/** The unix timestamp when the screen version was created */
	created?: number | null;
};

export type ZeplinSnapshotImage = {
	/** Width of the component image */
	width?: number | null;
	/** Height of the component image */
	height?: number | null;
	thumbnails?: ZeplinThumbnails | null;
	/** URL of the original image for the component (from the latest version) */
	original_url?: string | null;
};

/** Source application of the design */
export type ZeplinSourceEnum = string;

export type ZeplinSpacingDesignToken = {
	/** The value of the token */
	value?: number | null;
	metadata?: ZeplinSpacingDesignTokenMetadata | null;
};

/** Additional information about the spacing token */
export type ZeplinSpacingDesignTokenMetadata = {
	/** Source of the design token–either `project` or `styleguide`. */
	source?: ZeplinDesignTokenSource | null;
	/** Details of the `SpacingToken` object that the design token is generated from. */
	resource?: ZeplinDesignTokenResource | null;
	/** The reference of the spacing section the spacing token belongs to. */
	spacing_section?: ZeplinEntityReference | null;
};

/** Spacing tokens */
export type ZeplinSpacingDesignTokens = Record<
	string,
	ZeplinSpacingDesignToken
>;

export type ZeplinSpacingSection = {
	/** The unique id of the section */
	id?: string | null;
	/** The name of the section */
	name?: string | null;
	/** The description of the section */
	description?: string | null;
	/** Reference of the base token of the section */
	base_token?: ZeplinEntityReference | null;
};

export type ZeplinSpacingToken = {
	/** The unique id of the token */
	id?: string | null;
	/** The name of the token */
	name?: string | null;
	/** The value of the token */
	value?: number | null;
	color?: ZeplinSpacingTokenColor | null;
	/** Reference of the section that contains the token */
	section?: ZeplinEntityReference | null;
	/** Source of the color–either `project` or `styleguide`. */
	source?: ZeplinResourceSource | null;
};

export type ZeplinSpacingTokenColor = {
	/** red component of the color */
	r?: number | null;
	/** green component of the color */
	g?: number | null;
	/** blue component of the color */
	b?: number | null;
	/** alpha component of the color */
	a?: number | null;
};

export type ZeplinStyleguide = {
	/** The unique id of the styleguide */
	id?: string | null;
	/** The name of the styleguide */
	name?: string | null;
	/** The description of the styleguide (It can contain markdown https://zpl.io/article/markdown-support) */
	description?: string | null;
	/** The target platform of the styleguide */
	platform?: string | null;
	/** URL of the styleguide's thumbnail image */
	thumbnail?: string | null;
	status?: ZeplinStyleguideStatusEnum | null;
	organization?: ZeplinOrganizationSummary | null;
	rem_preferences?: ZeplinRemPreferences | null;
	/** The unix timestamp when the styleguide was created */
	created?: number | null;
	/** The unix timestamp when the styleguide was updated */
	updated?: number | null;
	/** The number of members of the styleguide */
	number_of_members?: number | null;
	/** The number of connected components in the styleguide */
	number_of_connected_components?: number | null;
	/** The number of components exported to the styleguide */
	number_of_components?: number | null;
	/** The number of text styles added to the styleguide */
	number_of_text_styles?: number | null;
	/** The number of colors added to the styleguide */
	number_of_colors?: number | null;
	/** The number of spacing tokens added to the styleguide */
	number_of_spacing_tokens?: number | null;
	/** Reference of the parent styleguide */
	parent?: ZeplinEntityReference | null;
};

export type ZeplinStyleguideMember = {
	user?: ZeplinUser | null;
	/** The role of the user in the styleguide */
	role?: string | null;
};

/** The status of the styleguide */
export type ZeplinStyleguideStatusEnum = string;

export type ZeplinStyleguideWebhook = {
	/** The unique id of the webhook */
	id?: string | null;
	/** The URL of the webhook */
	url?: string | null;
	/** The name of the webhook */
	name?: string | null;
	status?: ZeplinWebhookStatusEnum | null;
	url_health?: ZeplinWebhookHealthEnum | null;
	/** The unix timestamp when the webhook was created */
	created?: number | null;
	/** The unix timestamp when the webhook was updated */
	updated?: number | null;
	created_by?: (ZeplinUser & ZeplinJsonValue) | null;
	updated_by?: (ZeplinUser & ZeplinJsonValue) | null;
	zeplin_app?: (ZeplinZeplinApplication & ZeplinJsonValue) | null;
	/** The events of the webhook */
	events?: Array<ZeplinStyleguideWebhookEventEnum> | null;
};

export type ZeplinStyleguideWebhookEventEnum = string;

export type ZeplinTextStyle = {
	/** Identifier of the text style */
	id?: string | null;
	/** Name of the text style */
	name?: string | null;
	/** The unix timestamp when the text style was created */
	created?: number | null;
	/** PostScript name of the text style, e.g. Roboto-Regular */
	postscript_name?: string | null;
	/** Font family of the text style, e.g. Roboto, Arial */
	font_family?: string | null;
	/** Font size of the text style */
	font_size?: number | null;
	/** Font weight of the text style, e.g. 500, 700 */
	font_weight?: number | null;
	/** Font style of the text style, e.g. italic, oblique */
	font_style?: string | null;
	/** Font stretch form of the text style, e.g. 0.75, 1.00 */
	font_stretch?: number | null;
	/** Minimum height of a line for the text style */
	line_height?: number | null;
	/** Spacing between letters */
	letter_spacing?: number | null;
	/** Horizontal alignment of the text style, left, right, center, or justify */
	text_align?: string | null;
	color?: ZeplinColorData | null;
	/** Source of the text style–either `project` or `styleguide`. */
	source?: ZeplinResourceSource | null;
};

export type ZeplinTextStyleData = {
	/** PostScript name of the text style, e.g. Roboto-Regular */
	postscript_name?: string | null;
	/** Font family of the text style, e.g. Roboto, Arial */
	font_family?: string | null;
	/** Font size of the text style */
	font_size?: number | null;
	/** Font weight of the text style, e.g. 500, 700 */
	font_weight?: number | null;
	/** Font style of the text style, e.g. italic, oblique */
	font_style?: string | null;
	/** Font stretch form of the text style, e.g. 0.75, 1.00 */
	font_stretch?: number | null;
	/** Minimum height of a line for the text style */
	line_height?: number | null;
	/** Spacing between letters */
	letter_spacing?: number | null;
	/** Horizontal alignment of the text style, left, right, center, or justify */
	text_align?: string | null;
	color?: ZeplinColorData | null;
};

export type ZeplinTextStyleDesignToken = {
	value?: ZeplinTextStyleDesignTokenValue | null;
	metadata?: ZeplinTextStyleDesignTokenMetadata | null;
};

/** Additional information about the text style token */
export type ZeplinTextStyleDesignTokenMetadata = {
	/** Source of the design token–either `project` or `styleguide`. */
	source?: ZeplinDesignTokenSource | null;
	/** Details of the `TextStyle` object that the design token is generated from. */
	resource?: ZeplinDesignTokenResource | null;
};

/** Value of the token */
export type ZeplinTextStyleDesignTokenValue = {
	/** Spacing between letters */
	letter_spacing?: number | null;
	/** Minimum height of a line for the text style */
	line_height?: number | null;
	/** Horizontal alignment of the text style, `left`, `right`, `center`, or `justify` */
	alignment?: string | null;
	font?: ZeplinDesignTokenFont | null;
	/** The value of color in `rgb(r, g, b)` or `rgba(r, g, b, a)` format for the text style. ☝️*If there's a matching color token for the text style's color, the color token's value is returned as a reference, e.g. `{$colors.light-yellow.value}`.* */
	color?: string | null;
};

/** Text style tokens */
export type ZeplinTextStyleDesignTokens = Record<
	string,
	ZeplinTextStyleDesignToken
>;

/** Thumbnail image URLs in various sizes. The aspect ratio of the original image is preserved. If the width of original image is lower than the desired width then the original width is used. */
export type ZeplinThumbnails = {
	/** URL of the thumbnail image with a width of at most 256 pixels */
	small?: string | null;
	/** URL of the thumbnail image with a width of at most 512 pixels */
	medium?: string | null;
	/** URL of the thumbnail image with a width of at most 1024 pixels */
	large?: string | null;
};

/** Basic info about Zeplin users. Zeplin API does not expose any personal information to third-party clients. For this reason, the `email` field is a Zeplin-only alias by default. You can get the original email addresses of members of your workspace by using a personal access token created with… */
export type ZeplinUser = {
	/** User's unique id */
	id?: string | null;
	/** Zeplin-only alias for the user's email (original) */
	email?: string | null;
	/** Username of the user */
	username?: string | null;
	/** Emotar of the user */
	emotar?: string | null;
	/** Avatar of the user */
	avatar?: string | null;
	/** The unix timestamp when the user was last seen */
	last_seen?: number | null;
};

export type ZeplinUserWebhook = {
	/** The unique id of the webhook */
	id?: string | null;
	/** The URL of the webhook */
	url?: string | null;
	/** The name of the webhook */
	name?: string | null;
	status?: ZeplinWebhookStatusEnum | null;
	url_health?: ZeplinWebhookHealthEnum | null;
	/** The unix timestamp when the webhook was created */
	created?: number | null;
	/** The unix timestamp when the webhook was updated */
	updated?: number | null;
	created_by?: (ZeplinUser & ZeplinJsonValue) | null;
	updated_by?: (ZeplinUser & ZeplinJsonValue) | null;
	zeplin_app?: (ZeplinZeplinApplication & ZeplinJsonValue) | null;
	/** The events of the webhook */
	events?: Array<ZeplinUserWebhookEventEnum> | null;
	/** The project ids of the webhooks. Note: `*` wildcard denotes all project_ids */
	project_ids?: Array<string> | null;
	/** The styleguide ids of the webhooks. Note: `*` wildcard denotes all styleguide_ids */
	styleguide_ids?: Array<string> | null;
};

export type ZeplinUserWebhookEventEnum = string;

export type ZeplinVariable = {
	/** The unique id of the variable */
	id?: string | null;
	/** The name of the variable */
	name?: string | null;
	/** The description of the variable */
	description?: string | null;
	/** Variable's identifier in the design tool */
	source_id?: string | null;
	values?: Array<ZeplinVariableValue> | null;
};

export type ZeplinVariableCollection = {
	/** The unique id of the variable collection */
	id?: string | null;
	/** The unix timestamp when the variable collection was created */
	created?: number | null;
	/** The name of the variable collection */
	name?: string | null;
	/** The description of the variable collection */
	description?: string | null;
	modes?: Array<ZeplinVariableMode> | ZeplinVariableMode | null;
	groups?: Array<ZeplinVariableGroup> | ZeplinVariableGroup | null;
	/** Variable collection's identifier in the design tool */
	source_id?: string | null;
	/** Source of the variable collection - either `project` or `styleguide`. */
	source?: ZeplinResourceSource | null;
};

export type ZeplinVariableGroup = {
	/** Identifier of the color */
	id?: string | null;
	/** Name of the color */
	name?: string | null;
	/** Description of the color */
	description?: string | null;
	/** Parent group of the group */
	parent?: string | null;
	variables?: Array<ZeplinVariable> | null;
};

export type ZeplinVariableInfo = {
	/** The source id of the variable */
	source_id?: string | null;
	/** The source id of the collection that the variable belongs to */
	collection_source_id?: string | null;
};

export type ZeplinVariableMode = {
	/** Identifier of the mode */
	id?: string | null;
	/** Name of the mode */
	name?: string | null;
	/** Mode's identifier in the design tool */
	mode_id?: string | null;
};

export type ZeplinVariableValue = {
	/** Mode id of the variable value */
	mode_id?: string | null;
	/** Type of the variable value */
	type?: ZeplinVariableValueTypeEnum | null;
	/** Color value of the variable */
	color?: ZeplinColorData | null;
};

/** Variable value types */
export type ZeplinVariableValueTypeEnum = string;

export type ZeplinVersionCommit = {
	/** Commit message for the version */
	message?: string | null;
	author?: ZeplinUser | null;
	color?: ZeplinVersionCommitColor | null;
};

export type ZeplinVersionCommitColor = {
	/** red component of the color */
	r?: number | null;
	/** green component of the color */
	g?: number | null;
	/** blue component of the color */
	b?: number | null;
	/** alpha component of the color */
	a?: number | null;
};

export type ZeplinVerticalGrid = {
	gutter_width?: number | null;
	column_width?: number | null;
	number_of_cols?: number | null;
	gutters_on_outside?: boolean | null;
};

/** The health of a webhook URL */
export type ZeplinWebhookHealthEnum = string;

/** The status of the webhook */
export type ZeplinWebhookStatusEnum = string;

export type ZeplinWorkflowStatus = {
	/** The unique id of the workflow status */
	id?: string | null;
	/** The name of the workflow status */
	name?: string | null;
	color?: ZeplinWorkflowStatusColor | null;
};

export type ZeplinWorkflowStatusColor = {
	/** The name of the color */
	name?: string | null;
	/** red component of the color */
	r?: number | null;
	/** green component of the color */
	g?: number | null;
	/** blue component of the color */
	b?: number | null;
	/** alpha component of the color */
	a?: number | null;
};

export type ZeplinZeplinApplication = {
	/** The unique id of the app */
	id?: string | null;
	/** The name of the app */
	name?: string | null;
	/** The description of the app */
	description?: string | null;
	/** The website of the app */
	website?: string | null;
	/** The logo of the app */
	logo?: string | null;
};

export type ZeplinOperationInputs = {
	'aliens.list': {
		/** Organization id */
		organization_id: string;
	};
	'annotations.create': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Content of the annotation */
		content: string;
		position: ZeplinScreenAnnotationPositionInput;
		/** The unique id of the annotation type */
		type?: string;
	};
	'annotations.delete': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Screen annotation id */
		annotation_id: string;
	};
	'annotations.get': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Screen annotation id */
		annotation_id: string;
	};
	'annotations.list': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'annotations.update': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Screen annotation id */
		annotation_id: string;
		/** Content of the annotation */
		content?: string;
		position?: ZeplinScreenAnnotationPositionInput;
		/** The unique id of the annotation type */
		type?: string;
	};
	'billing.get': {
		/** Organization id */
		organization_id: string;
	};
	'comments.create': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Screen note id */
		note_id: string;
		/** Content of the comment */
		content: string;
	};
	'comments.delete': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Screen note id */
		note_id: string;
		/** Screen comment id */
		comment_id: string;
	};
	'comments.update': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Screen note id */
		note_id: string;
		/** Screen comment id */
		comment_id: string;
		/** Content of the comment */
		content: string;
	};
	'connectors.get': {
		/** Project id */
		project_id: string;
		/** Flow Board id */
		flow_board_id: string;
		/** Board connector id */
		connector_id: string;
	};
	'connectors.list': {
		/** Project id */
		project_id: string;
		/** Flow Board id */
		flow_board_id: string;
		/** Starting node id */
		starting_node_id?: string;
		/** Ending node id */
		ending_node_id?: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'flowBoards.get': {
		/** Project id */
		project_id: string;
		/** Flow Board id */
		flow_board_id: string;
	};
	'flowBoards.list': {
		/** Project id */
		project_id: string;
	};
	'groups.list': {
		/** Project id */
		project_id: string;
		/** Flow Board id */
		flow_board_id: string;
	};
	'nodes.get': {
		/** Project id */
		project_id: string;
		/** Flow Board id */
		flow_board_id: string;
		/** Board node id */
		node_id: string;
	};
	'nodes.list': {
		/** Project id */
		project_id: string;
		/** Flow Board id */
		flow_board_id: string;
		/** Group id */
		group_id?: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'noteTypes.list': {
		/** Project id */
		project_id: string;
	};
	'notes.create': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Content of the first comment of the note */
		content: string;
		position: ZeplinScreenNotePositionInput;
		color: ZeplinScreenNoteColorNameEnumInput;
	};
	'notes.delete': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Screen note id */
		note_id: string;
	};
	'notes.get': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Screen note id */
		note_id: string;
	};
	'notes.list': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'notes.update': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Screen note id */
		note_id: string;
		status?: ZeplinScreenNoteStatusEnumInput;
		position?: ZeplinScreenNotePositionInput;
		color?: ZeplinScreenNoteColorNameEnumInput;
	};
	'notifications.get': {
		/** Notification id */
		notification_id: string;
	};
	'notifications.list': {
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Whether the notification is read or not */
		is_read?: boolean;
		/** Filter by type Example: `?type=project.extension&type=styleguide.extension` */
		type?: Array<ZeplinNotificationTypeEnumInput>;
	};
	'notifications.update': {
		/** Notification id */
		notification_id: string;
		/** New is_read status for notifications */
		is_read: boolean;
	};
	'notifications.updateMany': {
		/** Filter by type Example: `?type=project.extension&type=styleguide.extension` */
		type?: Array<ZeplinNotificationTypeEnumInput>;
		/** Filter by id Example: `?id=5fbe387f8c72ef23659fb500&id=602281f4783f72fccc045484` */
		id?: Array<string>;
		/** New is_read status for notifications */
		is_read: boolean;
	};
	'organizationMembers.delete': {
		/** Organization id */
		organization_id: string;
		/** Member id */
		member_id: string;
	};
	'organizationMembers.invite': {
		/** Organization id */
		organization_id: string;
		/** Email, username or unique identifier of the user */
		handle: string;
		/** Tags of the user in the organization */
		tags?: Array<string>;
		/** The role of the user in the organization ☝️Note that the Developer role maps to `member` and the Reviewer role maps to `alien` in the API. */
		role: 'admin' | 'editor' | 'member' | 'alien';
		/** Whether the user's membership is restricted to only the projects that they are member of */
		restricted: boolean;
	};
	'organizationMembers.list': {
		/** Organization id */
		organization_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Filter organization members by email, username or unique identifier of the user ☝️Note that only organization admins (or higher) can filter members using email addresses. Example: `?handle=zozo&handle=5d9caaecb4a3fa9bc9718686&handle=zozo%40zeplin.io` */
		handle?: Array<string>;
	};
	'organizationMembers.update': {
		/** Organization id */
		organization_id: string;
		/** Member id */
		member_id: string;
		/** Tags of the user in the organization */
		tags?: Array<string>;
		/** The role of the user in the organization ☝️Note that the Developer role maps to `member` and the Reviewer role maps to `alien` in the API. */
		role?: 'admin' | 'editor' | 'member' | 'alien';
		/** Whether the user's membership is restricted to only the */
		restricted?: boolean;
	};
	'organizationWebhooks.create': {
		/** Organization id */
		organization_id: string;
		/** The URL of the webhook */
		url: string;
		/** The name of the webhook */
		name?: string;
		status?: ZeplinWebhookStatusEnumInput & ZeplinJsonValue;
		/** The project ids of the webhook */
		project_ids: Array<string>;
		/** The styleguide ids of the webhook */
		styleguide_ids: Array<string>;
		/** The events of the webhook */
		events: Array<ZeplinOrganizationWebhookEventEnumInput>;
	};
	'organizationWebhooks.delete': {
		/** Organization id */
		organization_id: string;
		/** Webhook id */
		webhook_id: string;
	};
	'organizationWebhooks.get': {
		/** Organization id */
		organization_id: string;
		/** Webhook id */
		webhook_id: string;
	};
	'organizationWebhooks.list': {
		/** Organization id */
		organization_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Filter by webhook status */
		status?: ZeplinWebhookStatusEnumInput;
		/** Filter by health of webhook's URL */
		url_health?: ZeplinWebhookHealthEnumInput;
	};
	'organizationWebhooks.update': {
		/** Organization id */
		organization_id: string;
		/** Webhook id */
		webhook_id: string;
		/** The URL of the webhook */
		url?: string;
		/** The name of the webhook */
		name?: string;
		status?: ZeplinWebhookStatusEnumInput;
		/** The project ids of the webhook */
		project_ids?: Array<string>;
		/** The styleguide ids of the webhook */
		styleguide_ids?: Array<string>;
		/** The events of the webhook */
		events?: Array<ZeplinOrganizationWebhookEventEnumInput>;
	};
	'organizations.get': {
		/** Organization id */
		organization_id: string;
	};
	'organizations.list': {
		/** Filter by role ☝️Note that the Developer role maps to `member` and the Reviewer role maps to `alien` in the API. Example: `?role=owner&role=admin` */
		role?: Array<'owner' | 'admin' | 'editor' | 'member' | 'alien'>;
	};
	'projectColors.create': {
		/** Project id */
		project_id: string;
		/** Name of the color */
		name: string;
		/** Color's identifier in the design tool */
		source_id?: string;
		/** Red component of the color */
		r: number;
		/** Green component of the color */
		g: number;
		/** Blue component of the color */
		b: number;
		/** Alpha component of the color */
		a: number;
	};
	'projectColors.list': {
		/** Project id */
		project_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
	};
	'projectComponentSections.list': {
		/** Project id */
		project_id: string;
		/** Filter by page id */
		page_id?: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'projectComponents.get': {
		/** Project id */
		project_id: string;
		/** Component id */
		component_id: string;
		/** Whether to include the latest version data in the Component object */
		include_latest_version?: boolean;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
	};
	'projectComponents.getLatestVersion': {
		/** Project id */
		project_id: string;
		/** Component id */
		component_id: string;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
	};
	'projectComponents.list': {
		/** Project id */
		project_id: string;
		/** Filter by section id */
		section_id?: string;
		/** Sort components by their `section` or their `created` date */
		sort?: 'section' | 'created';
		/** Whether to include the latest version data in the Component object */
		include_latest_version?: boolean;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'projectComponents.update': {
		/** Project id */
		project_id: string;
		/** Component id */
		component_id: string;
		/** New description for component */
		description: string;
	};
	'projectConnectedComponents.list': {
		/** Project id */
		project_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
	};
	'projectDesignTokens.get': {
		/** Project id */
		project_id: string;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
		/** Case for token names */
		token_name_case?:
			| 'kebab'
			| 'snake'
			| 'camel'
			| 'pascal'
			| 'constant'
			| 'original';
	};
	'projectMembers.delete': {
		/** Project id */
		project_id: string;
		/** Member id */
		member_id: string;
	};
	'projectMembers.invite': {
		/** Project id */
		project_id: string;
		/** Email, username or unique identifier of the user Can also be `"me"` for joining the project as the current user */
		handle: string;
	};
	'projectMembers.list': {
		/** Project id */
		project_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'projectPages.list': {
		/** Project id */
		project_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'projectSpacingSections.list': {
		/** Project id */
		project_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'projectSpacingTokens.list': {
		/** Project id */
		project_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
	};
	'projectTextStyles.list': {
		/** Project id */
		project_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
	};
	'projectTextStyles.update': {
		/** Project id */
		project_id: string;
		/** Text style id */
		text_style_id: string;
		/** Name of the text style */
		name?: string;
		color?: ZeplinColorDataInput;
	};
	'projectVariableCollections.list': {
		/** Project id */
		project_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
	};
	'projectWebhooks.create': {
		/** Project id */
		project_id: string;
		/** The URL of the webhook */
		url: string;
		/** The name of the webhook */
		name?: string;
		status?: ZeplinWebhookStatusEnumInput & ZeplinJsonValue;
		/** The events of the webhook */
		events: Array<ZeplinProjectWebhookEventEnumInput>;
	};
	'projectWebhooks.delete': {
		/** Project id */
		project_id: string;
		/** Webhook id */
		webhook_id: string;
	};
	'projectWebhooks.get': {
		/** Project id */
		project_id: string;
		/** Webhook id */
		webhook_id: string;
	};
	'projectWebhooks.list': {
		/** Project id */
		project_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Filter by webhook status */
		status?: ZeplinWebhookStatusEnumInput;
		/** Filter by health of webhook's URL */
		url_health?: ZeplinWebhookHealthEnumInput;
	};
	'projectWebhooks.update': {
		/** Project id */
		project_id: string;
		/** Webhook id */
		webhook_id: string;
		/** The URL of the webhook */
		url?: string;
		/** The name of the webhook */
		name?: string;
		status?: ZeplinWebhookStatusEnumInput;
		/** The events of the webhook */
		events?: Array<ZeplinProjectWebhookEventEnumInput>;
	};
	'projects.get': {
		/** Project id */
		project_id: string;
	};
	'projects.list': {
		/** Pagination limit */
		limit?: number;
		/** Workspace of the project, it can be `personal` or the id of organization */
		workspace?: string;
		/** Filter by status */
		status?: ZeplinProjectStatusEnumInput;
		/** Pagination offset */
		offset?: number;
	};
	'projects.listByOrganization': {
		/** Organization id */
		organization_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'projects.listByOrganizationMember': {
		/** Organization id */
		organization_id: string;
		/** Member id */
		member_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'projects.listByStyleguide': {
		/** Styleguide id */
		styleguide_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'projects.listByUser': {
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Filter by status */
		status?: ZeplinProjectStatusEnumInput;
	};
	'projects.update': {
		/** Project id */
		project_id: string;
		/** New name for the project */
		name?: string;
		/** New description for the project */
		description?: string;
		/** Id of the new workflow status for the project */
		workflow_status_id?: string;
		/** The unique id of the styleguide to be linked. Set null to unlink the linked styleguide. */
		linked_styleguide_id?: string | null;
	};
	'screenComponents.list': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Whether to include the latest version data in the Component object */
		include_latest_version?: boolean;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
	};
	'screenSections.get': {
		/** Project id */
		project_id: string;
		/** Screen section id */
		section_id: string;
	};
	'screenSections.list': {
		/** Project id */
		project_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'screenVariants.get': {
		/** Project id */
		project_id: string;
		/** Screen variant id */
		variant_id: string;
	};
	'screenVariants.list': {
		/** Project id */
		project_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'screens.create': {
		/** Project id */
		project_id: string;
		/** Name of the screen */
		name: string;
		/** Binary data of the screen image. The image has to be in JPEG or PNG format, and its size cannot exceed 5MB. */
		image: FileInput;
		/** Description for the screen */
		description?: string;
		/** Commit message for the screen version */
		commit_message?: string;
		/** Commit color for the screen version */
		commit_color?: 'yellow' | 'orange' | 'peach' | 'green' | 'turquoise';
		/** Tags for the screen */
		tags?: Array<string>;
		/** Unique id of the screen section */
		section_id?: string;
	};
	'screens.get': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
	};
	'screens.list': {
		/** Project id */
		project_id: string;
		/** Filter by section id */
		section_id?: string;
		/** Sort screens by their `section` or their `created` date */
		sort?: 'section' | 'created';
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'screens.update': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** New description for screen */
		description?: string;
		/** New tags for the screen */
		tags?: Array<string>;
	};
	'styleguideColors.create': {
		/** Styleguide id */
		styleguide_id: string;
		/** Name of the color */
		name: string;
		/** Color's identifier in the design tool */
		source_id?: string;
		/** Red component of the color */
		r: number;
		/** Green component of the color */
		g: number;
		/** Blue component of the color */
		b: number;
		/** Alpha component of the color */
		a: number;
	};
	'styleguideColors.list': {
		/** Styleguide id */
		styleguide_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Reference project id */
		linked_project?: string;
		/** Reference styleguide id */
		linked_styleguide?: string;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
	};
	'styleguideColors.update': {
		/** Styleguide id */
		styleguide_id: string;
		/** Color id */
		color_id: string;
		/** Name of the color */
		name?: string;
		/** Red component of the color */
		r?: number;
		/** Green component of the color */
		g?: number;
		/** Blue component of the color */
		b?: number;
		/** Alpha component of the color */
		a?: number;
	};
	'styleguideComponentSections.list': {
		/** Styleguide id */
		styleguide_id: string;
		/** Filter by page id */
		page_id?: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Reference project id */
		linked_project?: string;
		/** Reference styleguide id */
		linked_styleguide?: string;
	};
	'styleguideComponents.get': {
		/** Styleguide id */
		styleguide_id: string;
		/** Component id */
		component_id: string;
		/** Reference project id */
		linked_project?: string;
		/** Reference styleguide id */
		linked_styleguide?: string;
		/** Whether to include the latest version data in the Component object */
		include_latest_version?: boolean;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
	};
	'styleguideComponents.getLatestVersion': {
		/** Styleguide id */
		styleguide_id: string;
		/** Component id */
		component_id: string;
		/** Reference project id */
		linked_project?: string;
		/** Reference styleguide id */
		linked_styleguide?: string;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
	};
	'styleguideComponents.list': {
		/** Styleguide id */
		styleguide_id: string;
		/** Filter by section id */
		section_id?: string;
		/** Sort components by their `section` or their `created` date */
		sort?: 'section' | 'created';
		/** Reference project id */
		linked_project?: string;
		/** Reference styleguide id */
		linked_styleguide?: string;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
		/** Whether to include the latest version data in the Component object */
		include_latest_version?: boolean;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'styleguideComponents.update': {
		/** Styleguide id */
		styleguide_id: string;
		/** Component id */
		component_id: string;
		/** New description for component */
		description: string;
	};
	'styleguideConnectedComponents.list': {
		/** Styleguide id */
		styleguide_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Reference project id */
		linked_project?: string;
		/** Reference styleguide id */
		linked_styleguide?: string;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
	};
	'styleguideDesignTokens.get': {
		/** Styleguide id */
		styleguide_id: string;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
		/** Case for token names */
		token_name_case?:
			| 'kebab'
			| 'snake'
			| 'camel'
			| 'pascal'
			| 'constant'
			| 'original';
	};
	'styleguideMembers.delete': {
		/** Styleguide id */
		styleguide_id: string;
		/** Member id */
		member_id: string;
	};
	'styleguideMembers.invite': {
		/** Styleguide id */
		styleguide_id: string;
		/** Email, username or unique identifier of the user Can also be `"me"` for joining the styleguide as the current user */
		handle: string;
	};
	'styleguideMembers.list': {
		/** Styleguide id */
		styleguide_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Reference project id */
		linked_project?: string;
		/** Reference styleguide id */
		linked_styleguide?: string;
	};
	'styleguidePages.list': {
		/** Styleguide id */
		styleguide_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'styleguideSpacingSections.list': {
		/** Styleguide id */
		styleguide_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Reference project id */
		linked_project?: string;
		/** Reference styleguide id */
		linked_styleguide?: string;
	};
	'styleguideSpacingTokens.list': {
		/** Styleguide id */
		styleguide_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Reference project id */
		linked_project?: string;
		/** Reference styleguide id */
		linked_styleguide?: string;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
	};
	'styleguideTextStyles.list': {
		/** Styleguide id */
		styleguide_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Reference project id */
		linked_project?: string;
		/** Reference styleguide id */
		linked_styleguide?: string;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
	};
	'styleguideTextStyles.update': {
		/** Styleguide id */
		styleguide_id: string;
		/** Text style id */
		text_style_id: string;
		/** Name of the text style */
		name?: string;
		color?: ZeplinColorDataInput;
	};
	'styleguideVariableCollections.list': {
		/** Styleguide id */
		styleguide_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Whether to include linked styleguides or not */
		include_linked_styleguides?: boolean;
	};
	'styleguideWebhooks.create': {
		/** Styleguide id */
		styleguide_id: string;
		/** The URL of the webhook */
		url: string;
		/** The name of the webhook */
		name?: string;
		status?: ZeplinWebhookStatusEnumInput & ZeplinJsonValue;
		/** The events of the webhook */
		events: Array<ZeplinStyleguideWebhookEventEnumInput>;
	};
	'styleguideWebhooks.delete': {
		/** Styleguide id */
		styleguide_id: string;
		/** Webhook id */
		webhook_id: string;
	};
	'styleguideWebhooks.get': {
		/** Styleguide id */
		styleguide_id: string;
		/** Webhook id */
		webhook_id: string;
	};
	'styleguideWebhooks.list': {
		/** Styleguide id */
		styleguide_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Filter by webhook status */
		status?: ZeplinWebhookStatusEnumInput;
		/** Filter by health of webhook's URL */
		url_health?: ZeplinWebhookHealthEnumInput;
	};
	'styleguideWebhooks.update': {
		/** Styleguide id */
		styleguide_id: string;
		/** Webhook id */
		webhook_id: string;
		/** The URL of the webhook */
		url?: string;
		/** The name of the webhook */
		name?: string;
		status?: ZeplinWebhookStatusEnumInput;
		/** The events of the webhook */
		events?: Array<ZeplinStyleguideWebhookEventEnumInput>;
	};
	'styleguides.get': {
		/** Styleguide id */
		styleguide_id: string;
		/** Reference project id */
		linked_project?: string;
		/** Reference styleguide id */
		linked_styleguide?: string;
	};
	'styleguides.list': {
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Workspace of the styleguide, it can be `personal` or the id of organization */
		workspace?: string;
		/** Filter by status */
		status?: ZeplinStyleguideStatusEnumInput;
		/** Reference project id */
		linked_project?: string;
		/** Reference styleguide id */
		linked_styleguide?: string;
	};
	'styleguides.listByOrganization': {
		/** Organization id */
		organization_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'styleguides.listByOrganizationMember': {
		/** Organization id */
		organization_id: string;
		/** Member id */
		member_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'styleguides.listByUser': {
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Filter by status */
		status?: ZeplinStyleguideStatusEnumInput;
	};
	'styleguides.update': {
		/** Styleguide id */
		styleguide_id: string;
		/** New name for the styleguide */
		name?: string;
		/** New description for the styleguide */
		description?: string;
		/** The unique id of the styleguide to be linked as parent. Set null to unlink the linked parent styleguide. */
		linked_parent_styleguide_id?: string | null;
	};
	'userWebhooks.create': {
		/** The URL of the webhook */
		url: string;
		/** The name of the webhook */
		name?: string;
		status?: ZeplinWebhookStatusEnumInput & ZeplinJsonValue;
		/** The project ids of the webhook */
		project_ids: Array<string>;
		/** The styleguide ids of the webhook */
		styleguide_ids: Array<string>;
		/** The events of the webhook */
		events: Array<ZeplinUserWebhookEventEnumInput>;
	};
	'userWebhooks.delete': {
		/** Webhook id */
		webhook_id: string;
	};
	'userWebhooks.get': {
		/** Webhook id */
		webhook_id: string;
	};
	'userWebhooks.list': {
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Filter by webhook status */
		status?: ZeplinWebhookStatusEnumInput;
		/** Filter by health of webhook's URL */
		url_health?: ZeplinWebhookHealthEnumInput;
	};
	'userWebhooks.update': {
		/** Webhook id */
		webhook_id: string;
		/** The URL of the webhook */
		url?: string;
		/** The name of the webhook */
		name?: string;
		status?: ZeplinWebhookStatusEnumInput;
		/** The project ids of the webhook */
		project_ids?: Array<string>;
		/** The styleguide ids of the webhook */
		styleguide_ids?: Array<string>;
		/** The events of the webhook */
		events?: Array<ZeplinUserWebhookEventEnumInput>;
	};
	'users.getCurrent': Record<string, never>;
	'versions.create': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Binary data of the screen image. The image has to be in JPEG or PNG format, and its size cannot exceed 5MB. */
		image: FileInput;
		/** Commit message for the screen version */
		commit_message?: string;
		/** Commit color for the screen version */
		commit_color?: 'yellow' | 'orange' | 'peach' | 'green' | 'turquoise';
	};
	'versions.get': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Screen version id */
		version_id: string;
	};
	'versions.getLatest': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
	};
	'versions.list': {
		/** Project id */
		project_id: string;
		/** Screen id */
		screen_id: string;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
	};
	'workflowStatuses.list': {
		/** Organization id */
		organization_id: string;
	};
};

type ZeplinDocumentedOutputs = {
	'aliens.list': Array<ZeplinUser>;
	'annotations.create': ZeplinEntityReference;
	'annotations.delete': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'annotations.get': ZeplinScreenAnnotation;
	'annotations.list': Array<ZeplinScreenAnnotation>;
	'annotations.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'billing.get': ZeplinOrganizationBilling;
	'comments.create': ZeplinEntityReference;
	'comments.delete': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'comments.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'connectors.get': ZeplinFlowBoardConnector;
	'connectors.list': Array<ZeplinFlowBoardConnector>;
	'flowBoards.get': ZeplinFlowBoard;
	'flowBoards.list': Array<ZeplinFlowBoard>;
	'groups.list': Array<ZeplinFlowBoardGroup>;
	'nodes.get': ZeplinFlowBoardNode;
	'nodes.list': Array<ZeplinFlowBoardNode>;
	'noteTypes.list': Array<ZeplinScreenAnnotationNoteType>;
	'notes.create': ZeplinEntityReference;
	'notes.delete': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'notes.get': ZeplinScreenNote;
	'notes.list': Array<ZeplinScreenNote>;
	'notes.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'notifications.get': ZeplinNotification;
	'notifications.list': Array<ZeplinNotification>;
	'notifications.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'notifications.updateMany': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'organizationMembers.delete': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'organizationMembers.invite': ZeplinOrganizationMember;
	'organizationMembers.list': Array<ZeplinOrganizationMember>;
	'organizationMembers.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'organizationWebhooks.create': ZeplinEntityReference;
	'organizationWebhooks.delete': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'organizationWebhooks.get': ZeplinOrganizationWebhook;
	'organizationWebhooks.list': Array<ZeplinOrganizationWebhook>;
	'organizationWebhooks.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.get': ZeplinOrganization;
	'organizations.list': Array<ZeplinOrganizationSummary>;
	'projectColors.create': ZeplinEntityReference;
	'projectColors.list': Array<ZeplinColor>;
	'projectComponentSections.list': Array<ZeplinComponentSection>;
	'projectComponents.get': ZeplinComponent;
	'projectComponents.getLatestVersion': ZeplinComponentVersion;
	'projectComponents.list': Array<ZeplinComponent>;
	'projectComponents.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'projectConnectedComponents.list': Array<ZeplinConnectedComponent>;
	'projectDesignTokens.get': ZeplinDesignTokens;
	'projectMembers.delete': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'projectMembers.invite': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'projectMembers.list': Array<ZeplinProjectMember>;
	'projectPages.list': Array<ZeplinPage>;
	'projectSpacingSections.list':
		| Array<ZeplinSpacingSection>
		| ZeplinSpacingSection;
	'projectSpacingTokens.list': Array<ZeplinSpacingToken> | ZeplinSpacingToken;
	'projectTextStyles.list': Array<ZeplinTextStyle>;
	'projectTextStyles.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'projectVariableCollections.list': Array<ZeplinVariableCollection>;
	'projectWebhooks.create': ZeplinEntityReference;
	'projectWebhooks.delete': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'projectWebhooks.get': ZeplinProjectWebhook;
	'projectWebhooks.list': Array<ZeplinProjectWebhook>;
	'projectWebhooks.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'projects.get': ZeplinProject;
	'projects.list': Array<ZeplinProject>;
	'projects.listByOrganization': Array<ZeplinProject>;
	'projects.listByOrganizationMember': Array<ZeplinProject>;
	'projects.listByStyleguide': Array<ZeplinProject>;
	'projects.listByUser': Array<ZeplinProject>;
	'projects.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'screenComponents.list': Array<ZeplinComponent>;
	'screenSections.get': ZeplinScreenSection;
	'screenSections.list': Array<ZeplinScreenSection>;
	'screenVariants.get': ZeplinScreenVariantGroup;
	'screenVariants.list': Array<ZeplinScreenVariantGroup>;
	'screens.create': ZeplinEntityReference;
	'screens.get': ZeplinScreen;
	'screens.list': Array<ZeplinScreen>;
	'screens.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'styleguideColors.create': ZeplinEntityReference;
	'styleguideColors.list': Array<ZeplinColor>;
	'styleguideColors.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'styleguideComponentSections.list':
		| Array<ZeplinComponentSection>
		| ZeplinComponentSection;
	'styleguideComponents.get': ZeplinComponent;
	'styleguideComponents.getLatestVersion': ZeplinComponentVersion;
	'styleguideComponents.list': Array<ZeplinComponent>;
	'styleguideComponents.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'styleguideConnectedComponents.list': Array<ZeplinConnectedComponent>;
	'styleguideDesignTokens.get': ZeplinDesignTokens;
	'styleguideMembers.delete': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'styleguideMembers.invite': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'styleguideMembers.list': Array<ZeplinStyleguideMember>;
	'styleguidePages.list': Array<ZeplinPage>;
	'styleguideSpacingSections.list':
		| Array<ZeplinSpacingSection>
		| ZeplinSpacingSection;
	'styleguideSpacingTokens.list':
		| Array<ZeplinSpacingToken>
		| ZeplinSpacingToken;
	'styleguideTextStyles.list': Array<ZeplinTextStyle>;
	'styleguideTextStyles.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'styleguideVariableCollections.list': Array<ZeplinVariableCollection>;
	'styleguideWebhooks.create': ZeplinEntityReference;
	'styleguideWebhooks.delete': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'styleguideWebhooks.get': ZeplinStyleguideWebhook;
	'styleguideWebhooks.list': Array<ZeplinStyleguideWebhook>;
	'styleguideWebhooks.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'styleguides.get': ZeplinStyleguide;
	'styleguides.list': Array<ZeplinStyleguide>;
	'styleguides.listByOrganization': Array<ZeplinStyleguide>;
	'styleguides.listByOrganizationMember': Array<ZeplinStyleguide>;
	'styleguides.listByUser': Array<ZeplinStyleguide>;
	'styleguides.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'userWebhooks.create': ZeplinEntityReference;
	'userWebhooks.delete': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'userWebhooks.get': ZeplinUserWebhook;
	'userWebhooks.list': Array<ZeplinUserWebhook>;
	'userWebhooks.update': {
		/** Zeplin accepted the call; it answered with no body. */
		success: true;
	};
	'users.getCurrent': ZeplinUser;
	'versions.create': ZeplinEntityReference;
	'versions.get': ZeplinScreenVersion;
	'versions.getLatest': ZeplinScreenVersion;
	'versions.list': Array<ZeplinScreenVersionSummary>;
	'workflowStatuses.list': Array<ZeplinWorkflowStatus>;
};

export type ZeplinOperationOutputs = {
	[Id in keyof ZeplinDocumentedOutputs]:
		| ZeplinDocumentedOutputs[Id]
		| { success: true; status: number; body?: unknown };
};
