// Generated from InfluxDB's OpenAPI spec (https://github.com/influxdata/openapi/tree/82f330bdc60a7d15de54519cfc5fe33642f075ae/contracts,
// fetched 2026-12-08); influxdb-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type InfluxdbJsonValue =
	| null
	| boolean
	| number
	| string
	| InfluxdbJsonValue[]
	| { [key: string]: InfluxdbJsonValue | undefined };

export const INFLUXDB_OPERATION_IDS = [
	'authorizations.create',
	'authorizations.delete',
	'authorizations.get',
	'authorizations.list',
	'authorizations.update',
	'backups.downloadMetadata',
	'backups.downloadShard',
	'buckets.create',
	'buckets.delete',
	'buckets.get',
	'buckets.labels.add',
	'buckets.labels.delete',
	'buckets.labels.list',
	'buckets.list',
	'buckets.measurements.create',
	'buckets.measurements.get',
	'buckets.measurements.list',
	'buckets.measurements.update',
	'buckets.members.add',
	'buckets.members.delete',
	'buckets.members.list',
	'buckets.owners.add',
	'buckets.owners.delete',
	'buckets.owners.list',
	'buckets.update',
	'checks.create',
	'checks.delete',
	'checks.get',
	'checks.getQuery',
	'checks.labels.add',
	'checks.labels.delete',
	'checks.labels.list',
	'checks.list',
	'checks.replace',
	'checks.update',
	'dashboards.cells.create',
	'dashboards.cells.delete',
	'dashboards.cells.getView',
	'dashboards.cells.replace',
	'dashboards.cells.update',
	'dashboards.cells.updateView',
	'dashboards.create',
	'dashboards.delete',
	'dashboards.get',
	'dashboards.labels.add',
	'dashboards.labels.delete',
	'dashboards.labels.list',
	'dashboards.list',
	'dashboards.members.add',
	'dashboards.members.delete',
	'dashboards.members.list',
	'dashboards.owners.add',
	'dashboards.owners.delete',
	'dashboards.owners.list',
	'dashboards.update',
	'labels.create',
	'labels.delete',
	'labels.get',
	'labels.list',
	'labels.update',
	'notificationEndpoints.create',
	'notificationEndpoints.delete',
	'notificationEndpoints.get',
	'notificationEndpoints.labels.add',
	'notificationEndpoints.labels.delete',
	'notificationEndpoints.labels.list',
	'notificationEndpoints.list',
	'notificationEndpoints.replace',
	'notificationEndpoints.update',
	'notificationRules.create',
	'notificationRules.delete',
	'notificationRules.get',
	'notificationRules.getQuery',
	'notificationRules.labels.add',
	'notificationRules.labels.delete',
	'notificationRules.labels.list',
	'notificationRules.list',
	'notificationRules.replace',
	'notificationRules.update',
	'organizations.create',
	'organizations.delete',
	'organizations.get',
	'organizations.getLimits',
	'organizations.getUsage',
	'organizations.list',
	'organizations.members.add',
	'organizations.members.delete',
	'organizations.members.list',
	'organizations.owners.add',
	'organizations.owners.delete',
	'organizations.owners.list',
	'organizations.secrets.delete',
	'organizations.secrets.list',
	'organizations.secrets.update',
	'organizations.update',
	'points.deleteMany',
	'points.write',
	'profile.get',
	'query.analyze',
	'query.getAst',
	'query.run',
	'query.suggestions.get',
	'query.suggestions.list',
	'remotes.create',
	'remotes.delete',
	'remotes.get',
	'remotes.list',
	'remotes.update',
	'replications.create',
	'replications.delete',
	'replications.get',
	'replications.list',
	'replications.update',
	'replications.validate',
	'resources.list',
	'restores.restoreBucketMetadata',
	'restores.restoreKv',
	'restores.restoreShard',
	'restores.restoreSql',
	'retentionMappings.create',
	'retentionMappings.delete',
	'retentionMappings.get',
	'retentionMappings.list',
	'retentionMappings.update',
	'scrapers.create',
	'scrapers.delete',
	'scrapers.get',
	'scrapers.labels.add',
	'scrapers.labels.delete',
	'scrapers.labels.list',
	'scrapers.list',
	'scrapers.members.add',
	'scrapers.members.delete',
	'scrapers.members.list',
	'scrapers.owners.add',
	'scrapers.owners.delete',
	'scrapers.owners.list',
	'scrapers.update',
	'server.getConfig',
	'server.getHealth',
	'server.getMetrics',
	'server.getReadiness',
	'server.getSetupStatus',
	'server.listRoutes',
	'server.ping',
	'sources.buckets.list',
	'sources.create',
	'sources.delete',
	'sources.get',
	'sources.getHealth',
	'sources.list',
	'sources.update',
	'stacks.create',
	'stacks.delete',
	'stacks.get',
	'stacks.list',
	'stacks.uninstall',
	'stacks.update',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.labels.add',
	'tasks.labels.delete',
	'tasks.labels.list',
	'tasks.list',
	'tasks.logs.list',
	'tasks.runs.cancel',
	'tasks.runs.get',
	'tasks.runs.list',
	'tasks.runs.listLogs',
	'tasks.runs.retry',
	'tasks.runs.start',
	'tasks.update',
	'telegraf.create',
	'telegraf.delete',
	'telegraf.get',
	'telegraf.labels.add',
	'telegraf.labels.delete',
	'telegraf.labels.list',
	'telegraf.list',
	'telegraf.listPlugins',
	'telegraf.members.add',
	'telegraf.members.delete',
	'telegraf.members.list',
	'telegraf.owners.add',
	'telegraf.owners.delete',
	'telegraf.owners.list',
	'telegraf.replace',
	'templates.apply',
	'templates.export',
	'users.create',
	'users.delete',
	'users.get',
	'users.list',
	'users.resetPassword',
	'users.update',
	'variables.create',
	'variables.delete',
	'variables.get',
	'variables.labels.add',
	'variables.labels.delete',
	'variables.labels.list',
	'variables.list',
	'variables.replace',
	'variables.update',
] as const;

export type InfluxdbOperationId = (typeof INFLUXDB_OPERATION_IDS)[number];

/** The viewport for a View's visualizations */
export type InfluxdbAxesInput = {
	x: InfluxdbAxisInput;
	y: InfluxdbAxisInput;
};

/** Axis used in a visualization. */
export type InfluxdbAxisInput = {
	/** The extents of the axis in the form [lower, upper]. Clients determine whether bounds are inclusive or exclusive of their limits. */
	bounds?: Array<string>;
	/** Description of the axis. */
	label?: string;
	/** Label prefix for formatting axis values. */
	prefix?: string;
	/** Label suffix for formatting axis values. */
	suffix?: string;
	/** Radix for formatting axis values. */
	base?: '' | '2' | '10';
	scale?: InfluxdbAxisScaleInput;
};

/** Scale is the axis formatting scale. Supported: "log", "linear" */
export type InfluxdbAxisScaleInput = 'log' | 'linear';

export type InfluxdbBandViewPropertiesInput = {
	adaptiveZoomHide?: boolean;
	timeFormat?: string;
	type: 'band';
	queries: Array<InfluxdbDashboardQueryInput>;
	/** Colors define color encoding of data into a visualization */
	colors: Array<InfluxdbDashboardColorInput>;
	shape: 'chronograf-v2';
	note: string;
	/** If true, will display note when empty */
	showNoteWhenEmpty: boolean;
	axes: InfluxdbAxesInput;
	staticLegend?: InfluxdbStaticLegendInput;
	xColumn?: string;
	generateXAxisTicks?: Array<string>;
	xTotalTicks?: number;
	xTickStart?: number;
	xTickStep?: number;
	yColumn?: string;
	generateYAxisTicks?: Array<string>;
	yTotalTicks?: number;
	yTickStart?: number;
	yTickStep?: number;
	upperColumn?: string;
	mainColumn?: string;
	lowerColumn?: string;
	hoverDimension?: 'auto' | 'x' | 'y' | 'xy';
	geom: InfluxdbXYGeomInput;
	legendColorizeRows?: boolean;
	legendHide?: boolean;
	legendOpacity?: number;
	legendOrientationThreshold?: number;
};

export type InfluxdbBuilderAggregateFunctionTypeInput = 'filter' | 'group';

export type InfluxdbBuilderConfigInput = {
	buckets?: Array<string>;
	tags?: Array<InfluxdbBuilderTagsTypeInput>;
	functions?: Array<InfluxdbBuilderFunctionsTypeInput>;
	aggregateWindow?: {
		period?: string;
		fillValues?: boolean;
	};
};

export type InfluxdbBuilderFunctionsTypeInput = {
	name?: string;
};

export type InfluxdbBuilderTagsTypeInput = {
	key?: string;
	values?: Array<string>;
	aggregateFunctionType?: InfluxdbBuilderAggregateFunctionTypeInput;
};

export type InfluxdbCellInput = {
	id?: string;
	links?: {
		self?: string;
		view?: string;
	};
	x?: number;
	y?: number;
	w?: number;
	h?: number;
	/** The reference to a view from the views API. */
	viewID?: string;
};

export type InfluxdbCellWithViewPropertiesInput = InfluxdbCellInput & {
	name?: string;
	properties?: InfluxdbViewPropertiesInput;
};

export type InfluxdbCellsInput = Array<InfluxdbCellInput>;

export type InfluxdbCheckInput = InfluxdbCheckDiscriminatorInput;

export type InfluxdbCheckBaseInput = {
	name: string;
	/** The ID of the organization that owns this check. */
	orgID: string;
	/** The ID of the task associated with this check. */
	taskID?: string;
	query: InfluxdbDashboardQueryInput;
	status?: InfluxdbTaskStatusTypeInput;
	/** An optional description of the check. */
	description?: string;
	labels?: InfluxdbLabelsInput;
};

export type InfluxdbCheckDiscriminatorInput =
	| InfluxdbDeadmanCheckInput
	| InfluxdbThresholdCheckInput
	| InfluxdbCustomCheckInput;

/** The state to record if check matches a criteria. */
export type InfluxdbCheckStatusLevelInput =
	| 'UNKNOWN'
	| 'OK'
	| 'INFO'
	| 'CRIT'
	| 'WARN';

export type InfluxdbCheckViewPropertiesInput = {
	adaptiveZoomHide?: boolean;
	type: 'check';
	shape: 'chronograf-v2';
	checkID: string;
	check?: InfluxdbCheckInput;
	queries: Array<InfluxdbDashboardQueryInput>;
	/** Colors define color encoding of data into a visualization */
	colors: Array<InfluxdbDashboardColorInput>;
	legendColorizeRows?: boolean;
	legendHide?: boolean;
	legendOpacity?: number;
	legendOrientationThreshold?: number;
};

/** A color mapping is an object that maps time series data to a UI color scheme to allow the UI to render graphs consistent colors across reloads. */
export type InfluxdbColorMappingInput = { [key: string]: string };

export type InfluxdbConstantVariablePropertiesInput = {
	type?: 'constant';
	values?: Array<string>;
};

export type InfluxdbCustomCheckInput = InfluxdbCheckBaseInput & {
	type: 'custom';
};

/** Defines an encoding of data value into color space. */
export type InfluxdbDashboardColorInput = {
	/** The unique ID of the view color. */
	id: string;
	/** Type is how the color is used. */
	type: 'min' | 'max' | 'threshold' | 'scale' | 'text' | 'background';
	/** The hex number of the color */
	hex: string;
	/** The user-facing name of the hex color. */
	name: string;
	/** The data value mapped to this color. */
	value: number;
};

export type InfluxdbDashboardQueryInput = {
	/** The text of the Flux query. */
	text?: string;
	editMode?: InfluxdbQueryEditModeInput;
	name?: string;
	builderConfig?: InfluxdbBuilderConfigInput;
};

export type InfluxdbDeadmanCheckInput = InfluxdbCheckBaseInput & {
	type: 'deadman';
	/** String duration before deadman triggers. */
	timeSince?: string;
	/** String duration for time that a series is considered stale and should not trigger deadman. */
	staleTime?: string;
	/** If only zero values reported since time, trigger an alert */
	reportZero?: boolean;
	level?: InfluxdbCheckStatusLevelInput;
	/** Check repetition interval. */
	every?: string;
	/** Duration to delay after the schedule, before executing check. */
	offset?: string;
	/** List of tags to write to each status. */
	tags?: Array<{
		key?: string;
		value?: string;
	}>;
	/** The template used to generate and write a status message. */
	statusMessageTemplate?: string;
};

/** Indicates whether decimal places should be enforced, and how many digits it should show. */
export type InfluxdbDecimalPlacesInput = {
	/** Indicates whether decimal point setting should be enforced */
	isEnforced?: boolean;
	/** The number of digits after decimal to display */
	digits?: number;
};

/** Options for tabular data output. Default output is [annotated CSV]({{% INFLUXDB_DOCS_URL %}}/reference/syntax/annotated-csv/#csv-response-format) with headers. For more information about tabular data **dialect**, see [W3 metadata vocabulary for tabular… */
export type InfluxdbDialectInput = {
	/** If true, the results contain a header row. */
	header?: boolean;
	/** The separator used between cells. Default is a comma (`,`). */
	delimiter?: string;
	/** Annotation rows to include in the results. An _annotation_ is metadata associated with an object (column) in the data model. #### Related guides - See [Annotated CSV annotations]({{% INFLUXDB_DOCS_URL %}}/reference/syntax/annotated-csv/#annotations) for examples and more information. For more… */
	annotations?: Array<'group' | 'datatype' | 'default'>;
	/** The character prefixed to comment strings. Default is a number sign (`#`). */
	commentPrefix?: string;
	/** The format for timestamps in results. Default is [`RFC3339` date/time format]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#rfc3339-timestamp). To include nanoseconds in timestamps, use `RFC3339Nano`. #### Example formatted date/time values | Format | Value |… */
	dateTimeFormat?: 'RFC3339' | 'RFC3339Nano';
};

/** Represents a source from a single file */
export type InfluxdbFileInput = {
	type?: InfluxdbNodeTypeInput;
	/** The name of the file. */
	name?: string;
	package?: {
		type?: string;
	};
	imports?: Array<{
		type?: string;
	}>;
	body?: Array<{
		type?: string;
	}>;
};

export type InfluxdbGaugeViewPropertiesInput = {
	type: 'gauge';
	queries: Array<InfluxdbDashboardQueryInput>;
	/** Colors define color encoding of data into a visualization */
	colors: Array<InfluxdbDashboardColorInput>;
	shape: 'chronograf-v2';
	note: string;
	/** If true, will display note when empty */
	showNoteWhenEmpty: boolean;
	prefix: string;
	tickPrefix: string;
	suffix: string;
	tickSuffix: string;
	decimalPlaces: InfluxdbDecimalPlacesInput;
};

export type InfluxdbGeoCircleViewLayerInput =
	InfluxdbGeoViewLayerPropertiesInput & {
		/** Radius field */
		radiusField: string;
		radiusDimension: InfluxdbAxisInput;
		/** Circle color field */
		colorField: string;
		colorDimension: InfluxdbAxisInput;
		/** Colors define color encoding of data into a visualization */
		colors: Array<InfluxdbDashboardColorInput>;
		/** Maximum radius size in pixels */
		radius?: number;
		/** Interpolate circle color based on displayed value */
		interpolateColors?: boolean;
	};

export type InfluxdbGeoHeatMapViewLayerInput =
	InfluxdbGeoViewLayerPropertiesInput & {
		/** Intensity field */
		intensityField: string;
		intensityDimension: InfluxdbAxisInput;
		/** Radius size in pixels */
		radius: number;
		/** Blur for heatmap points */
		blur: number;
		/** Colors define color encoding of data into a visualization */
		colors: Array<InfluxdbDashboardColorInput>;
	};

export type InfluxdbGeoPointMapViewLayerInput =
	InfluxdbGeoViewLayerPropertiesInput & {
		/** Marker color field */
		colorField: string;
		colorDimension: InfluxdbAxisInput;
		/** Colors define color encoding of data into a visualization */
		colors: Array<InfluxdbDashboardColorInput>;
		/** Cluster close markers together */
		isClustered?: boolean;
		/** An array for which columns to display in tooltip */
		tooltipColumns?: Array<string>;
	};

export type InfluxdbGeoTrackMapViewLayerInput =
	InfluxdbGeoViewLayerPropertiesInput &
		Record<string, InfluxdbJsonValue> & {
			/** Width of the track */
			trackWidth?: number;
			/** Speed of the track animation */
			speed?: number;
			/** Assign different colors to different tracks */
			randomColors?: boolean;
			/** Colors define color encoding of data into a visualization */
			colors?: Array<InfluxdbDashboardColorInput>;
		};

export type InfluxdbGeoViewLayerInput =
	| InfluxdbGeoCircleViewLayerInput
	| InfluxdbGeoHeatMapViewLayerInput
	| InfluxdbGeoPointMapViewLayerInput
	| InfluxdbGeoTrackMapViewLayerInput;

export type InfluxdbGeoViewLayerPropertiesInput = {
	type: 'heatmap' | 'circleMap' | 'pointMap' | 'trackMap';
};

export type InfluxdbGeoViewPropertiesInput = {
	type: 'geo';
	queries: Array<InfluxdbDashboardQueryInput>;
	shape: 'chronograf-v2';
	/** Coordinates of the center of the map */
	center: {
		/** Latitude of the center of the map */
		lat: number;
		/** Longitude of the center of the map */
		lon: number;
	};
	/** Zoom level used for initial display of the map */
	zoom: number;
	/** If true, map zoom and pan controls are enabled on the dashboard view */
	allowPanAndZoom: boolean;
	/** If true, search results get automatically regroupped so that lon,lat and value are treated as columns */
	detectCoordinateFields: boolean;
	/** If true, S2 column is used to calculate lat/lon */
	useS2CellID?: boolean;
	/** String to define the column */
	s2Column?: string;
	latLonColumns?: InfluxdbLatLonColumnsInput;
	/** Define map type - regular, satellite etc. */
	mapStyle?: string;
	note: string;
	/** If true, will display note when empty */
	showNoteWhenEmpty: boolean;
	/** Colors define color encoding of data into a visualization */
	colors?: Array<InfluxdbDashboardColorInput>;
	/** List of individual layers shown in the map */
	layers: Array<InfluxdbGeoViewLayerInput>;
};

export type InfluxdbGreaterThresholdInput = InfluxdbThresholdBaseInput & {
	type: 'greater';
	value: number;
};

export type InfluxdbHeatmapViewPropertiesInput = {
	adaptiveZoomHide?: boolean;
	timeFormat?: string;
	type: 'heatmap';
	queries: Array<InfluxdbDashboardQueryInput>;
	/** Colors define color encoding of data into a visualization */
	colors: Array<string>;
	shape: 'chronograf-v2';
	note: string;
	/** If true, will display note when empty */
	showNoteWhenEmpty: boolean;
	xColumn: string;
	generateXAxisTicks?: Array<string>;
	xTotalTicks?: number;
	xTickStart?: number;
	xTickStep?: number;
	yColumn: string;
	generateYAxisTicks?: Array<string>;
	yTotalTicks?: number;
	yTickStart?: number;
	yTickStep?: number;
	xDomain: Array<number>;
	yDomain: Array<number>;
	xAxisLabel: string;
	yAxisLabel: string;
	xPrefix: string;
	xSuffix: string;
	yPrefix: string;
	ySuffix: string;
	binSize: number;
	legendColorizeRows?: boolean;
	legendHide?: boolean;
	legendOpacity?: number;
	legendOrientationThreshold?: number;
};

export type InfluxdbHistogramViewPropertiesInput = {
	type: 'histogram';
	queries: Array<InfluxdbDashboardQueryInput>;
	/** Colors define color encoding of data into a visualization */
	colors: Array<InfluxdbDashboardColorInput>;
	shape: 'chronograf-v2';
	note: string;
	/** If true, will display note when empty */
	showNoteWhenEmpty: boolean;
	xColumn: string;
	fillColumns: Array<string>;
	xDomain: Array<number>;
	xAxisLabel: string;
	position: 'overlaid' | 'stacked';
	binCount: number;
	legendColorizeRows?: boolean;
	legendHide?: boolean;
	legendOpacity?: number;
	legendOrientationThreshold?: number;
};

export type InfluxdbLabelInput = {
	name?: string;
	/** Key-value pairs associated with this label. To remove a property, send an update with an empty value (`""`) for the key. */
	properties?: { [key: string]: string };
};

export type InfluxdbLabelsInput = Array<InfluxdbLabelInput>;

/** Object type for key and column definitions */
export type InfluxdbLatLonColumnInput = {
	/** Key to determine whether the column is tag/field */
	key: string;
	/** Column to look up Lat/Lon */
	column: string;
};

/** Object type to define lat/lon columns */
export type InfluxdbLatLonColumnsInput = {
	lat: InfluxdbLatLonColumnInput;
	lon: InfluxdbLatLonColumnInput;
};

export type InfluxdbLesserThresholdInput = InfluxdbThresholdBaseInput & {
	type: 'lesser';
	value: number;
};

export type InfluxdbLinePlusSingleStatPropertiesInput = {
	adaptiveZoomHide?: boolean;
	timeFormat?: string;
	type: 'line-plus-single-stat';
	queries: Array<InfluxdbDashboardQueryInput>;
	/** Colors define color encoding of data into a visualization */
	colors: Array<InfluxdbDashboardColorInput>;
	shape: 'chronograf-v2';
	note: string;
	/** If true, will display note when empty */
	showNoteWhenEmpty: boolean;
	axes: InfluxdbAxesInput;
	staticLegend?: InfluxdbStaticLegendInput;
	xColumn?: string;
	generateXAxisTicks?: Array<string>;
	xTotalTicks?: number;
	xTickStart?: number;
	xTickStep?: number;
	yColumn?: string;
	generateYAxisTicks?: Array<string>;
	yTotalTicks?: number;
	yTickStart?: number;
	yTickStep?: number;
	shadeBelow?: boolean;
	hoverDimension?: 'auto' | 'x' | 'y' | 'xy';
	position: 'overlaid' | 'stacked';
	prefix: string;
	suffix: string;
	decimalPlaces: InfluxdbDecimalPlacesInput;
	legendColorizeRows?: boolean;
	legendHide?: boolean;
	legendOpacity?: number;
	legendOrientationThreshold?: number;
};

export type InfluxdbMapVariablePropertiesInput = {
	type?: 'map';
	values?: { [key: string]: string };
};

export type InfluxdbMarkdownViewPropertiesInput = {
	type: 'markdown';
	shape: 'chronograf-v2';
	note: string;
};

export type InfluxdbMosaicViewPropertiesInput = {
	timeFormat?: string;
	type: 'mosaic';
	queries: Array<InfluxdbDashboardQueryInput>;
	/** Colors define color encoding of data into a visualization */
	colors: Array<string>;
	shape: 'chronograf-v2';
	note: string;
	/** If true, will display note when empty */
	showNoteWhenEmpty: boolean;
	xColumn: string;
	generateXAxisTicks?: Array<string>;
	xTotalTicks?: number;
	xTickStart?: number;
	xTickStep?: number;
	yLabelColumnSeparator?: string;
	yLabelColumns?: Array<string>;
	ySeriesColumns: Array<string>;
	fillColumns: Array<string>;
	xDomain: Array<number>;
	yDomain: Array<number>;
	xAxisLabel: string;
	yAxisLabel: string;
	xPrefix: string;
	xSuffix: string;
	yPrefix: string;
	ySuffix: string;
	hoverDimension?: 'auto' | 'x' | 'y' | 'xy';
	legendColorizeRows?: boolean;
	legendHide?: boolean;
	legendOpacity?: number;
	legendOrientationThreshold?: number;
};

/** Type of AST node */
export type InfluxdbNodeTypeInput = string;

export type InfluxdbNotificationEndpointTypeInput =
	| 'slack'
	| 'pagerduty'
	| 'http'
	| 'telegram';

export type InfluxdbPatchRetentionRuleInput = {
	type?: 'expire';
	/** The number of seconds to keep data. Default duration is `2592000` (30 days). `0` represents infinite retention. */
	everySeconds: number;
	/** The [shard group duration]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#shard). The number of seconds that each shard group covers. #### InfluxDB Cloud - Doesn't use `shardGroupDurationsSeconds`. #### InfluxDB OSS - Default value depends on the [bucket retention period]({{% INFLUXDB_DOCS_URL… */
	shardGroupDurationSeconds?: number;
};

/** Updates to rules to expire or retain data. No rules means no updates. */
export type InfluxdbPatchRetentionRulesInput =
	Array<InfluxdbPatchRetentionRuleInput>;

export type InfluxdbPermissionInput = {
	action: 'read' | 'write';
	resource: InfluxdbResourceInput;
};

export type InfluxdbQueryEditModeInput = 'builder' | 'advanced';

export type InfluxdbQueryVariablePropertiesInput = {
	type?: 'query';
	values?: {
		query?: string;
		language?: string;
	};
};

export type InfluxdbRangeThresholdInput = InfluxdbThresholdBaseInput & {
	type: 'range';
	min: number;
	max: number;
	within: boolean;
};

/** Describes a field that can be renamed and made visible or invisible. */
export type InfluxdbRenamableFieldInput = {
	/** The name that a field is renamed to by the user. */
	displayName?: string;
	/** Indicates whether this field should be visible on the table. */
	visible?: boolean;
};

export type InfluxdbResourceInput = {
	/** A resource type. Identifies the API resource's type (or _kind_). */
	type:
		| 'authorizations'
		| 'buckets'
		| 'dashboards'
		| 'orgs'
		| 'tasks'
		| 'telegrafs'
		| 'users'
		| 'variables'
		| 'secrets'
		| 'labels'
		| 'views'
		| 'documents'
		| 'notificationRules'
		| 'notificationEndpoints'
		| 'checks'
		| 'dbrp'
		| 'annotations'
		| 'sources'
		| 'scrapers'
		| 'notebooks'
		| 'remotes'
		| 'replications'
		| 'instance'
		| 'flows'
		| 'functions'
		| 'subscriptions';
	/** A resource ID. Identifies a specific resource. */
	id?: string;
	/** The name of the resource. _Note: not all resource types have a `name` property_. */
	name?: string;
	/** An organization ID. Identifies the organization that owns the resource. */
	orgID?: string;
	/** An organization name. The organization that owns the resource. */
	org?: string;
};

export type InfluxdbRetentionPolicyManifestInput = {
	name: string;
	replicaN: number;
	duration: number;
	shardGroupDuration: number;
	shardGroups: InfluxdbShardGroupManifestsInput;
	subscriptions: InfluxdbSubscriptionManifestsInput;
};

export type InfluxdbRetentionPolicyManifestsInput =
	Array<InfluxdbRetentionPolicyManifestInput>;

export type InfluxdbRetentionRuleInput = {
	type?: 'expire';
	/** The duration in seconds for how long data will be kept in the database. The default duration is 2592000 (30 days). 0 represents infinite retention. */
	everySeconds: number;
	/** The shard group duration. The duration or interval (in seconds) that each shard group covers. #### InfluxDB Cloud - Does not use `shardGroupDurationsSeconds`. #### InfluxDB OSS - Default value depends on the [bucket retention period]({{% INFLUXDB_DOCS_URL… */
	shardGroupDurationSeconds?: number;
};

/** Retention rules to expire or retain data. The InfluxDB `/api/v2` API uses `RetentionRules` to configure the [retention period]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#retention-period). #### InfluxDB Cloud - `retentionRules` is required. #### InfluxDB OSS - `retentionRules` isn't required. */
export type InfluxdbRetentionRulesInput = Array<InfluxdbRetentionRuleInput>;

/** The state to record if check matches a criteria. */
export type InfluxdbRuleStatusLevelInput =
	| 'UNKNOWN'
	| 'OK'
	| 'INFO'
	| 'CRIT'
	| 'WARN'
	| 'ANY';

export type InfluxdbScatterViewPropertiesInput = {
	adaptiveZoomHide?: boolean;
	timeFormat?: string;
	type: 'scatter';
	queries: Array<InfluxdbDashboardQueryInput>;
	/** Colors define color encoding of data into a visualization */
	colors: Array<string>;
	shape: 'chronograf-v2';
	note: string;
	/** If true, will display note when empty */
	showNoteWhenEmpty: boolean;
	xColumn: string;
	generateXAxisTicks?: Array<string>;
	xTotalTicks?: number;
	xTickStart?: number;
	xTickStep?: number;
	yColumn: string;
	generateYAxisTicks?: Array<string>;
	yTotalTicks?: number;
	yTickStart?: number;
	yTickStep?: number;
	fillColumns: Array<string>;
	symbolColumns: Array<string>;
	xDomain: Array<number>;
	yDomain: Array<number>;
	xAxisLabel: string;
	yAxisLabel: string;
	xPrefix: string;
	xSuffix: string;
	yPrefix: string;
	ySuffix: string;
	legendColorizeRows?: boolean;
	legendHide?: boolean;
	legendOpacity?: number;
	legendOrientationThreshold?: number;
};

export type InfluxdbSchemaTypeInput = 'implicit' | 'explicit';

export type InfluxdbSecretsInput = { [key: string]: string };

export type InfluxdbShardGroupManifestInput = {
	id: number;
	startTime: string;
	endTime: string;
	deletedAt?: string;
	truncatedAt?: string;
	shards: InfluxdbShardManifestsInput;
};

export type InfluxdbShardGroupManifestsInput =
	Array<InfluxdbShardGroupManifestInput>;

export type InfluxdbShardManifestInput = {
	id: number;
	shardOwners: InfluxdbShardOwnersInput;
};

export type InfluxdbShardManifestsInput = Array<InfluxdbShardManifestInput>;

export type InfluxdbShardOwnerInput = {
	/** The ID of the node that owns the shard. */
	nodeID: number;
};

export type InfluxdbShardOwnersInput = Array<InfluxdbShardOwnerInput>;

export type InfluxdbSimpleTableViewPropertiesInput = {
	type: 'simple-table';
	showAll: boolean;
	queries: Array<InfluxdbDashboardQueryInput>;
	shape: 'chronograf-v2';
	note: string;
	/** If true, will display note when empty */
	showNoteWhenEmpty: boolean;
};

export type InfluxdbSingleStatViewPropertiesInput = {
	type: 'single-stat';
	queries: Array<InfluxdbDashboardQueryInput>;
	/** Colors define color encoding of data into a visualization */
	colors: Array<InfluxdbDashboardColorInput>;
	shape: 'chronograf-v2';
	note: string;
	/** If true, will display note when empty */
	showNoteWhenEmpty: boolean;
	prefix: string;
	tickPrefix: string;
	suffix: string;
	tickSuffix: string;
	staticLegend?: InfluxdbStaticLegendInput;
	decimalPlaces: InfluxdbDecimalPlacesInput;
};

/** StaticLegend represents the options specific to the static legend */
export type InfluxdbStaticLegendInput = {
	colorizeRows?: boolean;
	heightRatio?: number;
	show?: boolean;
	opacity?: number;
	orientationThreshold?: number;
	valueAxis?: string;
	widthRatio?: number;
};

export type InfluxdbStatusRuleInput = {
	currentLevel?: InfluxdbRuleStatusLevelInput;
	previousLevel?: InfluxdbRuleStatusLevelInput;
	count?: number;
	period?: string;
};

export type InfluxdbSubscriptionManifestInput = {
	name: string;
	mode: string;
	destinations: Array<string>;
};

export type InfluxdbSubscriptionManifestsInput =
	Array<InfluxdbSubscriptionManifestInput>;

export type InfluxdbTableViewPropertiesInput = {
	type: 'table';
	queries: Array<InfluxdbDashboardQueryInput>;
	/** Colors define color encoding of data into a visualization */
	colors: Array<InfluxdbDashboardColorInput>;
	shape: 'chronograf-v2';
	note: string;
	/** If true, will display note when empty */
	showNoteWhenEmpty: boolean;
	tableOptions: {
		/** verticalTimeAxis describes the orientation of the table by indicating whether the time axis will be displayed vertically */
		verticalTimeAxis?: boolean;
		sortBy?: InfluxdbRenamableFieldInput;
		/** Wrapping describes the text wrapping style to be used in table views */
		wrapping?: 'truncate' | 'wrap' | 'single-line';
		/** fixFirstColumn indicates whether the first column of the table should be locked */
		fixFirstColumn?: boolean;
	};
	/** fieldOptions represent the fields retrieved by the query with customization options */
	fieldOptions: Array<InfluxdbRenamableFieldInput>;
	/** timeFormat describes the display format for time values according to moment.js date formatting */
	timeFormat: string;
	decimalPlaces: InfluxdbDecimalPlacesInput;
};

export type InfluxdbTagRuleInput = {
	key?: string;
	value?: string;
	operator?: 'equal' | 'notequal' | 'equalregex' | 'notequalregex';
};

/** `inactive` cancels scheduled runs and prevents manual runs of the task. */
export type InfluxdbTaskStatusTypeInput = 'active' | 'inactive';

export type InfluxdbTemplateInput = Array<{
	apiVersion?: string;
	kind?: InfluxdbTemplateKindInput;
	/** Metadata properties used for the resource when the template is applied. */
	metadata?: {
		name?: string;
	};
	/** Configuration properties used for the resource when the template is applied. Key-value pairs map to the specification for the resource. The following code samples show `spec` configurations for template resources: - A bucket: ```json { "spec": { "name": "iot_center", "retentionRules": [{… */
	spec?: Record<string, InfluxdbJsonValue>;
}>;

export type InfluxdbTemplateKindInput =
	| 'Bucket'
	| 'Check'
	| 'CheckDeadman'
	| 'CheckThreshold'
	| 'Dashboard'
	| 'Label'
	| 'NotificationEndpoint'
	| 'NotificationEndpointHTTP'
	| 'NotificationEndpointPagerDuty'
	| 'NotificationEndpointSlack'
	| 'NotificationRule'
	| 'Task'
	| 'Telegraf'
	| 'Variable';

export type InfluxdbThresholdInput =
	| InfluxdbGreaterThresholdInput
	| InfluxdbLesserThresholdInput
	| InfluxdbRangeThresholdInput;

export type InfluxdbThresholdBaseInput = {
	level?: InfluxdbCheckStatusLevelInput;
	/** If true, only alert if all values meet threshold. */
	allValues?: boolean;
};

export type InfluxdbThresholdCheckInput = InfluxdbCheckBaseInput & {
	type: 'threshold';
	thresholds?: Array<InfluxdbThresholdInput>;
	/** Check repetition interval. */
	every?: string;
	/** Duration to delay after the schedule, before executing check. */
	offset?: string;
	/** List of tags to write to each status. */
	tags?: Array<{
		key?: string;
		value?: string;
	}>;
	/** The template used to generate and write a status message. */
	statusMessageTemplate?: string;
};

export type InfluxdbVariablePropertiesInput =
	| InfluxdbQueryVariablePropertiesInput
	| InfluxdbConstantVariablePropertiesInput
	| InfluxdbMapVariablePropertiesInput;

export type InfluxdbViewPropertiesInput =
	| InfluxdbLinePlusSingleStatPropertiesInput
	| InfluxdbXYViewPropertiesInput
	| InfluxdbSingleStatViewPropertiesInput
	| InfluxdbHistogramViewPropertiesInput
	| InfluxdbGaugeViewPropertiesInput
	| InfluxdbTableViewPropertiesInput
	| InfluxdbSimpleTableViewPropertiesInput
	| InfluxdbMarkdownViewPropertiesInput
	| InfluxdbCheckViewPropertiesInput
	| InfluxdbScatterViewPropertiesInput
	| InfluxdbHeatmapViewPropertiesInput
	| InfluxdbMosaicViewPropertiesInput
	| InfluxdbBandViewPropertiesInput
	| InfluxdbGeoViewPropertiesInput;

export type InfluxdbWritePrecisionInput = 'ms' | 's' | 'us' | 'ns';

export type InfluxdbXYGeomInput =
	| 'line'
	| 'step'
	| 'stacked'
	| 'bar'
	| 'monotoneX'
	| 'stepBefore'
	| 'stepAfter';

export type InfluxdbXYViewPropertiesInput = {
	adaptiveZoomHide?: boolean;
	timeFormat?: string;
	type: 'xy';
	queries: Array<InfluxdbDashboardQueryInput>;
	/** Colors define color encoding of data into a visualization */
	colors: Array<InfluxdbDashboardColorInput>;
	/** An object that contains information about the color mapping */
	colorMapping?: InfluxdbColorMappingInput;
	shape: 'chronograf-v2';
	note: string;
	/** If true, will display note when empty */
	showNoteWhenEmpty: boolean;
	axes: InfluxdbAxesInput;
	staticLegend?: InfluxdbStaticLegendInput;
	xColumn?: string;
	generateXAxisTicks?: Array<string>;
	xTotalTicks?: number;
	xTickStart?: number;
	xTickStep?: number;
	yColumn?: string;
	generateYAxisTicks?: Array<string>;
	yTotalTicks?: number;
	yTickStart?: number;
	yTickStep?: number;
	shadeBelow?: boolean;
	hoverDimension?: 'auto' | 'x' | 'y' | 'xy';
	position: 'overlaid' | 'stacked';
	geom: InfluxdbXYGeomInput;
	legendColorizeRows?: boolean;
	legendHide?: boolean;
	legendOpacity?: number;
	legendOrientationThreshold?: number;
};

export type InfluxdbCloudColumnDataTypeInput =
	| 'integer'
	| 'float'
	| 'boolean'
	| 'string'
	| 'unsigned';

export type InfluxdbCloudColumnSemanticTypeInput =
	| 'timestamp'
	| 'tag'
	| 'field';

/** Definition of a measurement schema column. */
export type InfluxdbCloudMeasurementSchemaColumnInput = {
	name: string;
	type: InfluxdbCloudColumnSemanticTypeInput;
	dataType?: InfluxdbCloudColumnDataTypeInput;
};

/** Contains the AST for the supplied Flux query */
export type InfluxdbASTResponse = {
	ast?: InfluxdbPackage | null;
};

export type InfluxdbAnalyzeQueryResponse = {
	errors?: Array<{
		line?: number | null;
		column?: number | null;
		character?: number | null;
		message?: string | null;
	}> | null;
};

export type InfluxdbAuthorization = InfluxdbAuthorizationUpdateRequest & {
	createdAt?: string | null;
	updatedAt?: string | null;
	/** The organization ID. Specifies the [organization]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#organization) that the authorization is scoped to. */
	orgID?: string | null;
	/** The list of permissions. An authorization must have at least one permission. */
	permissions?: Array<InfluxdbPermission> | null;
	/** The authorization ID. */
	id?: string | null;
	/** The API token. The token value is unique to the authorization. [API tokens]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#token) are used to authenticate and authorize InfluxDB API requests and `influx` CLI commands--after receiving the request, InfluxDB checks that the token is valid and that… */
	token?: string | null;
	/** The user ID. Specifies the [user]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#user) that owns the authorization. If _scoped_, the user that the authorization is scoped to; otherwise, the creator of the authorization. */
	userID?: string | null;
	/** The user name. Specifies the [user]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#user) that owns the authorization. If the authorization is _scoped_ to a user, the user; otherwise, the creator of the authorization. */
	user?: string | null;
	/** The organization name. Specifies the [organization]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#organization) that the token is scoped to. */
	org?: string | null;
	links?: {
		self?: InfluxdbLink | null;
		user?: InfluxdbLink | null;
	} | null;
};

export type InfluxdbAuthorizationUpdateRequest = {
	/** Status of the token. If `inactive`, InfluxDB rejects requests that use the token. */
	status?: string | null;
	/** A description of the token. */
	description?: string | null;
};

export type InfluxdbAuthorizations = {
	links?: InfluxdbLinks | null;
	authorizations?: Array<InfluxdbAuthorization> | null;
};

/** The viewport for a View's visualizations */
export type InfluxdbAxes = {
	x?: InfluxdbAxis | null;
	y?: InfluxdbAxis | null;
};

/** Axis used in a visualization. */
export type InfluxdbAxis = {
	/** The extents of the axis in the form [lower, upper]. Clients determine whether bounds are inclusive or exclusive of their limits. */
	bounds?: Array<string> | null;
	/** Description of the axis. */
	label?: string | null;
	/** Label prefix for formatting axis values. */
	prefix?: string | null;
	/** Label suffix for formatting axis values. */
	suffix?: string | null;
	/** Radix for formatting axis values. */
	base?: string | null;
	scale?: InfluxdbAxisScale | null;
};

/** Scale is the axis formatting scale. Supported: "log", "linear" */
export type InfluxdbAxisScale = string;

export type InfluxdbBandViewProperties = {
	adaptiveZoomHide?: boolean | null;
	timeFormat?: string | null;
	type?: string | null;
	queries?: Array<InfluxdbDashboardQuery> | null;
	/** Colors define color encoding of data into a visualization */
	colors?: Array<InfluxdbDashboardColor> | null;
	shape?: string | null;
	note?: string | null;
	/** If true, will display note when empty */
	showNoteWhenEmpty?: boolean | null;
	axes?: InfluxdbAxes | null;
	staticLegend?: InfluxdbStaticLegend | null;
	xColumn?: string | null;
	generateXAxisTicks?: Array<string> | null;
	xTotalTicks?: number | null;
	xTickStart?: number | null;
	xTickStep?: number | null;
	yColumn?: string | null;
	generateYAxisTicks?: Array<string> | null;
	yTotalTicks?: number | null;
	yTickStart?: number | null;
	yTickStep?: number | null;
	upperColumn?: string | null;
	mainColumn?: string | null;
	lowerColumn?: string | null;
	hoverDimension?: string | null;
	geom?: InfluxdbXYGeom | null;
	legendColorizeRows?: boolean | null;
	legendHide?: boolean | null;
	legendOpacity?: number | null;
	legendOrientationThreshold?: number | null;
};

export type InfluxdbBucket = {
	links?: {
		/** The URL to retrieve labels for this bucket. */
		labels?: InfluxdbLink | null;
		/** The URL to retrieve members that can read this bucket. */
		members?: InfluxdbLink | null;
		/** The URL to retrieve parent organization for this bucket. */
		org?: InfluxdbLink | null;
		/** The URL to retrieve owners that can read and write to this bucket. */
		owners?: InfluxdbLink | null;
		/** The URL for this bucket. */
		self?: InfluxdbLink | null;
		/** The URL to write line protocol to this bucket. */
		write?: InfluxdbLink | null;
	} | null;
	id?: string | null;
	type?: string | null;
	name?: string | null;
	description?: string | null;
	orgID?: string | null;
	rp?: string | null;
	schemaType?: InfluxdbSchemaType | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	retentionRules?: InfluxdbRetentionRules | null;
	labels?: InfluxdbLabels | null;
};

export type InfluxdbBucketShardMapping = {
	oldId?: number | null;
	newId?: number | null;
};

export type InfluxdbBucketShardMappings = Array<InfluxdbBucketShardMapping>;

export type InfluxdbBuckets = {
	links?: InfluxdbLinks | null;
	buckets?: Array<InfluxdbBucket> | null;
};

export type InfluxdbBuilderAggregateFunctionType = string;

export type InfluxdbBuilderConfig = {
	buckets?: Array<string> | null;
	tags?: Array<InfluxdbBuilderTagsType> | null;
	functions?: Array<InfluxdbBuilderFunctionsType> | null;
	aggregateWindow?: {
		period?: string | null;
		fillValues?: boolean | null;
	} | null;
};

export type InfluxdbBuilderFunctionsType = {
	name?: string | null;
};

export type InfluxdbBuilderTagsType = {
	key?: string | null;
	values?: Array<string> | null;
	aggregateFunctionType?: InfluxdbBuilderAggregateFunctionType | null;
};

export type InfluxdbCell = {
	id?: string | null;
	links?: {
		self?: string | null;
		view?: string | null;
	} | null;
	x?: number | null;
	y?: number | null;
	w?: number | null;
	h?: number | null;
	/** The reference to a view from the views API. */
	viewID?: string | null;
};

export type InfluxdbCellWithViewProperties = InfluxdbCell & {
	name?: string | null;
	properties?: InfluxdbViewProperties | null;
};

export type InfluxdbCells = Array<InfluxdbCell>;

export type InfluxdbCellsWithViewProperties =
	Array<InfluxdbCellWithViewProperties>;

export type InfluxdbCheck = InfluxdbCheckDiscriminator;

export type InfluxdbCheckBase = {
	id?: string | null;
	name?: string | null;
	/** The ID of the organization that owns this check. */
	orgID?: string | null;
	/** The ID of the task associated with this check. */
	taskID?: string | null;
	/** The ID of creator used to create this check. */
	ownerID?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	query?: InfluxdbDashboardQuery | null;
	status?: InfluxdbTaskStatusType | null;
	/** An optional description of the check. */
	description?: string | null;
	/** A timestamp ([RFC3339 date/time format]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run. */
	latestCompleted?: string | null;
	lastRunStatus?: string | null;
	lastRunError?: string | null;
	labels?: InfluxdbLabels | null;
	links?: {
		/** The URL for this check. */
		self?: InfluxdbLink | null;
		/** The URL to retrieve labels for this check. */
		labels?: InfluxdbLink | null;
		/** The URL to retrieve members for this check. */
		members?: InfluxdbLink | null;
		/** The URL to retrieve owners for this check. */
		owners?: InfluxdbLink | null;
		/** The URL to retrieve the Flux script for this check. */
		query?: InfluxdbLink | null;
	} | null;
};

export type InfluxdbCheckDiscriminator =
	| InfluxdbDeadmanCheck
	| InfluxdbThresholdCheck
	| InfluxdbCustomCheck;

/** The state to record if check matches a criteria. */
export type InfluxdbCheckStatusLevel = string;

export type InfluxdbCheckViewProperties = {
	adaptiveZoomHide?: boolean | null;
	type?: string | null;
	shape?: string | null;
	checkID?: string | null;
	check?: InfluxdbCheck | null;
	queries?: Array<InfluxdbDashboardQuery> | null;
	/** Colors define color encoding of data into a visualization */
	colors?: Array<InfluxdbDashboardColor> | null;
	legendColorizeRows?: boolean | null;
	legendHide?: boolean | null;
	legendOpacity?: number | null;
	legendOrientationThreshold?: number | null;
};

export type InfluxdbChecks = {
	checks?: Array<InfluxdbCheck> | null;
	links?: InfluxdbLinks | null;
};

/** A color mapping is an object that maps time series data to a UI color scheme to allow the UI to render graphs consistent colors across reloads. */
export type InfluxdbColorMapping = { [key: string]: string };

export type InfluxdbConfig = {
	config?: Record<string, InfluxdbJsonValue> | null;
};

export type InfluxdbConstantVariableProperties = {
	type?: string | null;
	values?: Array<string> | null;
};

export type InfluxdbCreateDashboardRequest = {
	/** The ID of the organization that owns the dashboard. */
	orgID?: string | null;
	/** The user-facing name of the dashboard. */
	name?: string | null;
	/** The user-facing description of the dashboard. */
	description?: string | null;
};

export type InfluxdbCustomCheck = InfluxdbCheckBase & {
	type?: string | null;
};

export type InfluxdbDBRP = {
	/** The resource ID that InfluxDB uses to uniquely identify the database retention policy (DBRP) mapping. */
	id?: string | null;
	/** An organization ID. Identifies the [organization]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#organization) that owns the mapping. */
	orgID?: string | null;
	/** A bucket ID. Identifies the bucket used as the target for the translation. */
	bucketID?: string | null;
	/** A database name. Identifies the InfluxDB v1 database. */
	database?: string | null;
	/** A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name. Identifies the InfluxDB v1 retention policy mapping. */
	retention_policy?: string | null;
	/** If set to `true`, this DBRP mapping is the default retention policy for the database (specified by the `database` property's value). */
	default?: boolean | null;
	/** Indicates an autogenerated, virtual mapping based on the bucket name. Currently only available in OSS. */
	virtual?: boolean | null;
	links?: InfluxdbLinks | null;
};

export type InfluxdbDBRPGet = {
	content?: InfluxdbDBRP | null;
};

export type InfluxdbDBRPs = {
	content?: Array<InfluxdbDBRP> | null;
};

export type InfluxdbDashboard = InfluxdbCreateDashboardRequest & {
	links?: {
		self?: InfluxdbLink | null;
		cells?: InfluxdbLink | null;
		members?: InfluxdbLink | null;
		owners?: InfluxdbLink | null;
		labels?: InfluxdbLink | null;
		org?: InfluxdbLink | null;
	} | null;
	id?: string | null;
	meta?: {
		createdAt?: string | null;
		updatedAt?: string | null;
	} | null;
	cells?: InfluxdbCells | null;
	labels?: InfluxdbLabels | null;
};

/** Defines an encoding of data value into color space. */
export type InfluxdbDashboardColor = {
	/** The unique ID of the view color. */
	id?: string | null;
	/** Type is how the color is used. */
	type?: string | null;
	/** The hex number of the color */
	hex?: string | null;
	/** The user-facing name of the hex color. */
	name?: string | null;
	/** The data value mapped to this color. */
	value?: number | null;
};

export type InfluxdbDashboardQuery = {
	/** The text of the Flux query. */
	text?: string | null;
	editMode?: InfluxdbQueryEditMode | null;
	name?: string | null;
	builderConfig?: InfluxdbBuilderConfig | null;
};

export type InfluxdbDashboardWithViewProperties =
	InfluxdbCreateDashboardRequest & {
		links?: {
			self?: InfluxdbLink | null;
			cells?: InfluxdbLink | null;
			members?: InfluxdbLink | null;
			owners?: InfluxdbLink | null;
			labels?: InfluxdbLink | null;
			org?: InfluxdbLink | null;
		} | null;
		id?: string | null;
		meta?: {
			createdAt?: string | null;
			updatedAt?: string | null;
		} | null;
		cells?: InfluxdbCellsWithViewProperties | null;
		labels?: InfluxdbLabels | null;
	};

export type InfluxdbDashboards = {
	links?: InfluxdbLinks | null;
	dashboards?: Array<InfluxdbDashboard> | null;
};

export type InfluxdbDeadmanCheck = InfluxdbCheckBase & {
	type?: string | null;
	/** String duration before deadman triggers. */
	timeSince?: string | null;
	/** String duration for time that a series is considered stale and should not trigger deadman. */
	staleTime?: string | null;
	/** If only zero values reported since time, trigger an alert */
	reportZero?: boolean | null;
	level?: InfluxdbCheckStatusLevel | null;
	/** Check repetition interval. */
	every?: string | null;
	/** Duration to delay after the schedule, before executing check. */
	offset?: string | null;
	/** List of tags to write to each status. */
	tags?: Array<{
		key?: string | null;
		value?: string | null;
	}> | null;
	/** The template used to generate and write a status message. */
	statusMessageTemplate?: string | null;
};

/** Indicates whether decimal places should be enforced, and how many digits it should show. */
export type InfluxdbDecimalPlaces = {
	/** Indicates whether decimal point setting should be enforced */
	isEnforced?: boolean | null;
	/** The number of digits after decimal to display */
	digits?: number | null;
};

/** Represents a source from a single file */
export type InfluxdbFile = {
	type?: InfluxdbNodeType | null;
	/** The name of the file. */
	name?: string | null;
	package?: {
		type?: string | null;
	} | null;
	imports?: Array<{
		type?: string | null;
	}> | null;
	body?: Array<{
		type?: string | null;
	}> | null;
};

/** Rendered flux that backs the check or notification. */
export type InfluxdbFluxResponse = {
	flux?: string | null;
};

export type InfluxdbFluxSuggestion = {
	name?: string | null;
	params?: { [key: string]: string } | null;
};

export type InfluxdbFluxSuggestions = {
	funcs?: Array<InfluxdbFluxSuggestion> | null;
};

export type InfluxdbGaugeViewProperties = {
	type?: string | null;
	queries?: Array<InfluxdbDashboardQuery> | null;
	/** Colors define color encoding of data into a visualization */
	colors?: Array<InfluxdbDashboardColor> | null;
	shape?: string | null;
	note?: string | null;
	/** If true, will display note when empty */
	showNoteWhenEmpty?: boolean | null;
	prefix?: string | null;
	tickPrefix?: string | null;
	suffix?: string | null;
	tickSuffix?: string | null;
	decimalPlaces?: InfluxdbDecimalPlaces | null;
};

export type InfluxdbGeoCircleViewLayer = InfluxdbGeoViewLayerProperties & {
	/** Radius field */
	radiusField?: string | null;
	radiusDimension?: InfluxdbAxis | null;
	/** Circle color field */
	colorField?: string | null;
	colorDimension?: InfluxdbAxis | null;
	/** Colors define color encoding of data into a visualization */
	colors?: Array<InfluxdbDashboardColor> | null;
	/** Maximum radius size in pixels */
	radius?: number | null;
	/** Interpolate circle color based on displayed value */
	interpolateColors?: boolean | null;
};

export type InfluxdbGeoHeatMapViewLayer = InfluxdbGeoViewLayerProperties & {
	/** Intensity field */
	intensityField?: string | null;
	intensityDimension?: InfluxdbAxis | null;
	/** Radius size in pixels */
	radius?: number | null;
	/** Blur for heatmap points */
	blur?: number | null;
	/** Colors define color encoding of data into a visualization */
	colors?: Array<InfluxdbDashboardColor> | null;
};

export type InfluxdbGeoPointMapViewLayer = InfluxdbGeoViewLayerProperties & {
	/** Marker color field */
	colorField?: string | null;
	colorDimension?: InfluxdbAxis | null;
	/** Colors define color encoding of data into a visualization */
	colors?: Array<InfluxdbDashboardColor> | null;
	/** Cluster close markers together */
	isClustered?: boolean | null;
	/** An array for which columns to display in tooltip */
	tooltipColumns?: Array<string> | null;
};

export type InfluxdbGeoTrackMapViewLayer = InfluxdbGeoViewLayerProperties &
	Record<string, InfluxdbJsonValue> & {
		/** Width of the track */
		trackWidth?: number | null;
		/** Speed of the track animation */
		speed?: number | null;
		/** Assign different colors to different tracks */
		randomColors?: boolean | null;
		/** Colors define color encoding of data into a visualization */
		colors?: Array<InfluxdbDashboardColor> | null;
	};

export type InfluxdbGeoViewLayer =
	| InfluxdbGeoCircleViewLayer
	| InfluxdbGeoHeatMapViewLayer
	| InfluxdbGeoPointMapViewLayer
	| InfluxdbGeoTrackMapViewLayer;

export type InfluxdbGeoViewLayerProperties = {
	type?: string | null;
};

export type InfluxdbGeoViewProperties = {
	type?: string | null;
	queries?: Array<InfluxdbDashboardQuery> | null;
	shape?: string | null;
	/** Coordinates of the center of the map */
	center?: {
		/** Latitude of the center of the map */
		lat?: number | null;
		/** Longitude of the center of the map */
		lon?: number | null;
	} | null;
	/** Zoom level used for initial display of the map */
	zoom?: number | null;
	/** If true, map zoom and pan controls are enabled on the dashboard view */
	allowPanAndZoom?: boolean | null;
	/** If true, search results get automatically regroupped so that lon,lat and value are treated as columns */
	detectCoordinateFields?: boolean | null;
	/** If true, S2 column is used to calculate lat/lon */
	useS2CellID?: boolean | null;
	/** String to define the column */
	s2Column?: string | null;
	latLonColumns?: InfluxdbLatLonColumns | null;
	/** Define map type - regular, satellite etc. */
	mapStyle?: string | null;
	note?: string | null;
	/** If true, will display note when empty */
	showNoteWhenEmpty?: boolean | null;
	/** Colors define color encoding of data into a visualization */
	colors?: Array<InfluxdbDashboardColor> | null;
	/** List of individual layers shown in the map */
	layers?: Array<InfluxdbGeoViewLayer> | null;
};

export type InfluxdbGreaterThreshold = InfluxdbThresholdBase & {
	type?: string | null;
	value?: number | null;
};

export type InfluxdbHTTPNotificationEndpoint =
	InfluxdbNotificationEndpointBase & {
		url?: string | null;
		username?: string | null;
		password?: string | null;
		token?: string | null;
		method?: string | null;
		authMethod?: string | null;
		contentTemplate?: string | null;
		/** Customized headers. */
		headers?: { [key: string]: string } | null;
	};

export type InfluxdbHTTPNotificationRule = InfluxdbNotificationRuleBase &
	InfluxdbHTTPNotificationRuleBase;

export type InfluxdbHTTPNotificationRuleBase = {
	type?: string | null;
	url?: string | null;
};

/** A health check. A check can also report measure groups, such as `progress` or `failures`. Each key other than `name`, `status`, `message`, and `checks` whose value is an object is a measure group. */
export type InfluxdbHealthCheck = {
	name?: string | null;
	/** Status detail. For a failing check, may contain the raw error text. */
	message?: string | null;
	checks?: Array<InfluxdbHealthCheck> | null;
	status?: string | null;
	/** Build version. Returned only at the top level. */
	version?: string | null;
	/** Build commit. Returned only at the top level. */
	commit?: string | null;
};

/** A measure group: one or more numeric values that share a unit. Durations are float seconds with `unit: seconds`. */
export type InfluxdbHealthCheckMeasure = {
	unit?: string | null;
};

export type InfluxdbHeatmapViewProperties = {
	adaptiveZoomHide?: boolean | null;
	timeFormat?: string | null;
	type?: string | null;
	queries?: Array<InfluxdbDashboardQuery> | null;
	/** Colors define color encoding of data into a visualization */
	colors?: Array<string> | null;
	shape?: string | null;
	note?: string | null;
	/** If true, will display note when empty */
	showNoteWhenEmpty?: boolean | null;
	xColumn?: string | null;
	generateXAxisTicks?: Array<string> | null;
	xTotalTicks?: number | null;
	xTickStart?: number | null;
	xTickStep?: number | null;
	yColumn?: string | null;
	generateYAxisTicks?: Array<string> | null;
	yTotalTicks?: number | null;
	yTickStart?: number | null;
	yTickStep?: number | null;
	xDomain?: Array<number> | null;
	yDomain?: Array<number> | null;
	xAxisLabel?: string | null;
	yAxisLabel?: string | null;
	xPrefix?: string | null;
	xSuffix?: string | null;
	yPrefix?: string | null;
	ySuffix?: string | null;
	binSize?: number | null;
	legendColorizeRows?: boolean | null;
	legendHide?: boolean | null;
	legendOpacity?: number | null;
	legendOrientationThreshold?: number | null;
};

export type InfluxdbHistogramViewProperties = {
	type?: string | null;
	queries?: Array<InfluxdbDashboardQuery> | null;
	/** Colors define color encoding of data into a visualization */
	colors?: Array<InfluxdbDashboardColor> | null;
	shape?: string | null;
	note?: string | null;
	/** If true, will display note when empty */
	showNoteWhenEmpty?: boolean | null;
	xColumn?: string | null;
	fillColumns?: Array<string> | null;
	xDomain?: Array<number> | null;
	xAxisLabel?: string | null;
	position?: string | null;
	binCount?: number | null;
	legendColorizeRows?: boolean | null;
	legendHide?: boolean | null;
	legendOpacity?: number | null;
	legendOrientationThreshold?: number | null;
};

export type InfluxdbIsOnboarding = {
	/** If `true`, the InfluxDB instance hasn't had initial setup; `false` otherwise. */
	allowed?: boolean | null;
};

export type InfluxdbLabel = {
	id?: string | null;
	orgID?: string | null;
	name?: string | null;
	/** Key-value pairs associated with this label. To remove a property, send an update with an empty value (`""`) for the key. */
	properties?: { [key: string]: string } | null;
};

export type InfluxdbLabelResponse = {
	label?: InfluxdbLabel | null;
	links?: InfluxdbLinks | null;
};

export type InfluxdbLabels = Array<InfluxdbLabel>;

export type InfluxdbLabelsResponse = {
	labels?: InfluxdbLabels | null;
	links?: InfluxdbLinks | null;
};

/** Object type for key and column definitions */
export type InfluxdbLatLonColumn = {
	/** Key to determine whether the column is tag/field */
	key?: string | null;
	/** Column to look up Lat/Lon */
	column?: string | null;
};

/** Object type to define lat/lon columns */
export type InfluxdbLatLonColumns = {
	lat?: InfluxdbLatLonColumn | null;
	lon?: InfluxdbLatLonColumn | null;
};

export type InfluxdbLesserThreshold = InfluxdbThresholdBase & {
	type?: string | null;
	value?: number | null;
};

export type InfluxdbLinePlusSingleStatProperties = {
	adaptiveZoomHide?: boolean | null;
	timeFormat?: string | null;
	type?: string | null;
	queries?: Array<InfluxdbDashboardQuery> | null;
	/** Colors define color encoding of data into a visualization */
	colors?: Array<InfluxdbDashboardColor> | null;
	shape?: string | null;
	note?: string | null;
	/** If true, will display note when empty */
	showNoteWhenEmpty?: boolean | null;
	axes?: InfluxdbAxes | null;
	staticLegend?: InfluxdbStaticLegend | null;
	xColumn?: string | null;
	generateXAxisTicks?: Array<string> | null;
	xTotalTicks?: number | null;
	xTickStart?: number | null;
	xTickStep?: number | null;
	yColumn?: string | null;
	generateYAxisTicks?: Array<string> | null;
	yTotalTicks?: number | null;
	yTickStart?: number | null;
	yTickStep?: number | null;
	shadeBelow?: boolean | null;
	hoverDimension?: string | null;
	position?: string | null;
	prefix?: string | null;
	suffix?: string | null;
	decimalPlaces?: InfluxdbDecimalPlaces | null;
	legendColorizeRows?: boolean | null;
	legendHide?: boolean | null;
	legendOpacity?: number | null;
	legendOrientationThreshold?: number | null;
};

/** URI of resource. */
export type InfluxdbLink = string;

/** URI pointers for additional paged results. */
export type InfluxdbLinks = {
	next?: InfluxdbLink | null;
	self?: InfluxdbLink | null;
	prev?: InfluxdbLink | null;
};

export type InfluxdbLogEvent = {
	/** The time ([RFC3339Nano date/time format]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#rfc3339nano-timestamp)) that the event occurred. */
	time?: string | null;
	/** A description of the event that occurred. */
	message?: string | null;
	/** The ID of the task run that generated the event. */
	runID?: string | null;
};

export type InfluxdbLogs = {
	events?: Array<InfluxdbLogEvent> | null;
};

export type InfluxdbMapVariableProperties = {
	type?: string | null;
	values?: { [key: string]: string } | null;
};

export type InfluxdbMarkdownViewProperties = {
	type?: string | null;
	shape?: string | null;
	note?: string | null;
};

export type InfluxdbMosaicViewProperties = {
	timeFormat?: string | null;
	type?: string | null;
	queries?: Array<InfluxdbDashboardQuery> | null;
	/** Colors define color encoding of data into a visualization */
	colors?: Array<string> | null;
	shape?: string | null;
	note?: string | null;
	/** If true, will display note when empty */
	showNoteWhenEmpty?: boolean | null;
	xColumn?: string | null;
	generateXAxisTicks?: Array<string> | null;
	xTotalTicks?: number | null;
	xTickStart?: number | null;
	xTickStep?: number | null;
	yLabelColumnSeparator?: string | null;
	yLabelColumns?: Array<string> | null;
	ySeriesColumns?: Array<string> | null;
	fillColumns?: Array<string> | null;
	xDomain?: Array<number> | null;
	yDomain?: Array<number> | null;
	xAxisLabel?: string | null;
	yAxisLabel?: string | null;
	xPrefix?: string | null;
	xSuffix?: string | null;
	yPrefix?: string | null;
	ySuffix?: string | null;
	hoverDimension?: string | null;
	legendColorizeRows?: boolean | null;
	legendHide?: boolean | null;
	legendOpacity?: number | null;
	legendOrientationThreshold?: number | null;
};

/** Type of AST node */
export type InfluxdbNodeType = string;

export type InfluxdbNotificationEndpoint =
	InfluxdbNotificationEndpointDiscriminator;

export type InfluxdbNotificationEndpointBase = {
	id?: string | null;
	orgID?: string | null;
	userID?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** An optional description of the notification endpoint. */
	description?: string | null;
	name?: string | null;
	/** The status of the endpoint. */
	status?: string | null;
	labels?: InfluxdbLabels | null;
	links?: {
		/** The URL for this endpoint. */
		self?: InfluxdbLink | null;
		/** The URL to retrieve labels for this endpoint. */
		labels?: InfluxdbLink | null;
		/** The URL to retrieve members for this endpoint. */
		members?: InfluxdbLink | null;
		/** The URL to retrieve owners for this endpoint. */
		owners?: InfluxdbLink | null;
	} | null;
	type?: InfluxdbNotificationEndpointType | null;
};

export type InfluxdbNotificationEndpointDiscriminator =
	| InfluxdbSlackNotificationEndpoint
	| InfluxdbPagerDutyNotificationEndpoint
	| InfluxdbHTTPNotificationEndpoint
	| InfluxdbTelegramNotificationEndpoint;

export type InfluxdbNotificationEndpointType = string;

export type InfluxdbNotificationEndpoints = {
	notificationEndpoints?: Array<InfluxdbNotificationEndpoint> | null;
	links?: InfluxdbLinks | null;
};

export type InfluxdbNotificationRule = InfluxdbNotificationRuleDiscriminator;

export type InfluxdbNotificationRuleBase = {
	/** A timestamp ([RFC3339 date/time format]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run. */
	latestCompleted?: string | null;
	lastRunStatus?: string | null;
	lastRunError?: string | null;
	id?: string | null;
	endpointID?: string | null;
	/** The ID of the organization that owns this notification rule. */
	orgID?: string | null;
	/** The ID of the task associated with this notification rule. */
	taskID?: string | null;
	/** The ID of creator used to create this notification rule. */
	ownerID?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	status?: InfluxdbTaskStatusType | null;
	/** Human-readable name describing the notification rule. */
	name?: string | null;
	sleepUntil?: string | null;
	/** The notification repetition interval. */
	every?: string | null;
	/** Duration to delay after the schedule, before executing check. */
	offset?: string | null;
	runbookLink?: string | null;
	/** Don't notify me more than <limit> times every <limitEvery> seconds. If set, limit cannot be empty. */
	limitEvery?: number | null;
	/** Don't notify me more than <limit> times every <limitEvery> seconds. If set, limitEvery cannot be empty. */
	limit?: number | null;
	/** List of tag rules the notification rule attempts to match. */
	tagRules?: Array<InfluxdbTagRule> | null;
	/** An optional description of the notification rule. */
	description?: string | null;
	/** List of status rules the notification rule attempts to match. */
	statusRules?: Array<InfluxdbStatusRule> | null;
	labels?: InfluxdbLabels | null;
	links?: {
		/** The URL for this endpoint. */
		self?: InfluxdbLink | null;
		/** The URL to retrieve labels for this notification rule. */
		labels?: InfluxdbLink | null;
		/** The URL to retrieve members for this notification rule. */
		members?: InfluxdbLink | null;
		/** The URL to retrieve owners for this notification rule. */
		owners?: InfluxdbLink | null;
		/** The URL to retrieve the Flux script for this notification rule. */
		query?: InfluxdbLink | null;
	} | null;
};

export type InfluxdbNotificationRuleDiscriminator =
	| InfluxdbSlackNotificationRule
	| InfluxdbSMTPNotificationRule
	| InfluxdbPagerDutyNotificationRule
	| InfluxdbHTTPNotificationRule
	| InfluxdbTelegramNotificationRule;

export type InfluxdbNotificationRules = {
	notificationRules?: Array<InfluxdbNotificationRule> | null;
	links?: InfluxdbLinks | null;
};

export type InfluxdbOrganization = {
	links?: {
		self?: InfluxdbLink | null;
		members?: InfluxdbLink | null;
		owners?: InfluxdbLink | null;
		labels?: InfluxdbLink | null;
		secrets?: InfluxdbLink | null;
		buckets?: InfluxdbLink | null;
		tasks?: InfluxdbLink | null;
		dashboards?: InfluxdbLink | null;
	} | null;
	id?: string | null;
	name?: string | null;
	/** Discloses whether the organization uses TSM or IOx. */
	defaultStorageType?: string | null;
	description?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** If inactive, the organization is inactive. */
	status?: string | null;
};

export type InfluxdbOrganizations = {
	links?: InfluxdbLinks | null;
	orgs?: Array<InfluxdbOrganization> | null;
};

/** Represents a complete package source tree. */
export type InfluxdbPackage = {
	type?: InfluxdbNodeType | null;
	/** Package import path */
	path?: string | null;
	/** Package name */
	package?: string | null;
	/** Package files */
	files?: Array<InfluxdbFile> | null;
};

export type InfluxdbPagerDutyNotificationEndpoint =
	InfluxdbNotificationEndpointBase & {
		clientURL?: string | null;
		routingKey?: string | null;
	};

export type InfluxdbPagerDutyNotificationRule = InfluxdbNotificationRuleBase &
	InfluxdbPagerDutyNotificationRuleBase;

export type InfluxdbPagerDutyNotificationRuleBase = {
	type?: string | null;
	messageTemplate?: string | null;
};

export type InfluxdbPermission = {
	action?: string | null;
	resource?: InfluxdbResource | null;
};

export type InfluxdbQueryEditMode = string;

export type InfluxdbQueryVariableProperties = {
	type?: string | null;
	values?: {
		query?: string | null;
		language?: string | null;
	} | null;
};

export type InfluxdbRangeThreshold = InfluxdbThresholdBase & {
	type?: string | null;
	min?: number | null;
	max?: number | null;
	within?: boolean | null;
};

export type InfluxdbReady = {
	status?: string | null;
	started?: string | null;
	up?: string | null;
	/** Time since `started`, in float seconds. */
	uptime?: InfluxdbHealthCheckMeasure | null;
	/** Ready gates that haven't passed. Omitted when `status` is `ready`. */
	checks?: Array<InfluxdbHealthCheck> | null;
};

export type InfluxdbRemoteConnection = {
	id?: string | null;
	name?: string | null;
	orgID?: string | null;
	description?: string | null;
	remoteURL?: string | null;
	remoteOrgID?: string | null;
	allowInsecureTLS?: boolean | null;
};

export type InfluxdbRemoteConnections = {
	remotes?: Array<InfluxdbRemoteConnection> | null;
};

/** Describes a field that can be renamed and made visible or invisible. */
export type InfluxdbRenamableField = {
	/** The calculated name of a field. */
	internalName?: string | null;
	/** The name that a field is renamed to by the user. */
	displayName?: string | null;
	/** Indicates whether this field should be visible on the table. */
	visible?: boolean | null;
};

export type InfluxdbReplication = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	orgID?: string | null;
	remoteID?: string | null;
	localBucketID?: string | null;
	remoteBucketID?: string | null;
	remoteBucketName?: string | null;
	maxQueueSizeBytes?: number | null;
	currentQueueSizeBytes?: number | null;
	remainingBytesToBeSynced?: number | null;
	latestResponseCode?: number | null;
	latestErrorMessage?: string | null;
	dropNonRetryableData?: boolean | null;
};

export type InfluxdbReplications = {
	replications?: Array<InfluxdbReplication> | null;
};

export type InfluxdbResource = {
	/** A resource type. Identifies the API resource's type (or _kind_). */
	type?: string | null;
	/** A resource ID. Identifies a specific resource. */
	id?: string | null;
	/** The name of the resource. _Note: not all resource types have a `name` property_. */
	name?: string | null;
	/** An organization ID. Identifies the organization that owns the resource. */
	orgID?: string | null;
	/** An organization name. The organization that owns the resource. */
	org?: string | null;
};

export type InfluxdbResourceMember = InfluxdbUserResponse & {
	role?: string | null;
};

export type InfluxdbResourceMembers = {
	links?: {
		self?: string | null;
	} | null;
	users?: Array<InfluxdbResourceMember> | null;
};

export type InfluxdbResourceOwner = InfluxdbUserResponse & {
	role?: string | null;
};

export type InfluxdbResourceOwners = {
	links?: {
		self?: string | null;
	} | null;
	users?: Array<InfluxdbResourceOwner> | null;
};

export type InfluxdbRestoredBucketMappings = {
	/** New ID of the restored bucket */
	id?: string | null;
	name?: string | null;
	shardMappings?: InfluxdbBucketShardMappings | null;
};

export type InfluxdbRetentionRule = {
	type?: string | null;
	/** The duration in seconds for how long data will be kept in the database. The default duration is 2592000 (30 days). 0 represents infinite retention. */
	everySeconds?: number | null;
	/** The shard group duration. The duration or interval (in seconds) that each shard group covers. #### InfluxDB Cloud - Does not use `shardGroupDurationsSeconds`. #### InfluxDB OSS - Default value depends on the [bucket retention period]({{% INFLUXDB_DOCS_URL… */
	shardGroupDurationSeconds?: number | null;
};

/** Retention rules to expire or retain data. The InfluxDB `/api/v2` API uses `RetentionRules` to configure the [retention period]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#retention-period). #### InfluxDB Cloud - `retentionRules` is required. #### InfluxDB OSS - `retentionRules` isn't required. */
export type InfluxdbRetentionRules = Array<InfluxdbRetentionRule>;

export type InfluxdbRoutes = {
	authorizations?: string | null;
	backup?: string | null;
	buckets?: string | null;
	dashboards?: string | null;
	external?: {
		statusFeed?: string | null;
	} | null;
	variables?: string | null;
	me?: string | null;
	notificationRules?: string | null;
	notificationEndpoints?: string | null;
	flags?: string | null;
	invocableScripts?: string | null;
	labels?: string | null;
	orgs?: string | null;
	query?: {
		self?: string | null;
		ast?: string | null;
		analyze?: string | null;
		suggestions?: string | null;
	} | null;
	restore?: string | null;
	setup?: string | null;
	signin?: string | null;
	signout?: string | null;
	sources?: string | null;
	scrapers?: string | null;
	swagger?: string | null;
	system?: {
		metrics?: string | null;
		debug?: string | null;
		health?: string | null;
		ready?: string | null;
	} | null;
	tasks?: string | null;
	checks?: string | null;
	telegraf?: {
		plugins?: string | null;
	} | null;
	telegrafs?: string | null;
	plugins?: string | null;
	users?: string | null;
	write?: string | null;
	delete?: string | null;
};

/** The state to record if check matches a criteria. */
export type InfluxdbRuleStatusLevel = string;

export type InfluxdbRun = {
	id?: string | null;
	taskID?: string | null;
	status?: string | null;
	/** The time [RFC3339 date/time format]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#rfc3339-timestamp) used for the run's `now` option. */
	scheduledFor?: string | null;
	/** An array of logs associated with the run. */
	log?: Array<InfluxdbLogEvent> | null;
	/** Flux used for the task */
	flux?: string | null;
	/** The time ([RFC3339Nano date/time format](https://go.dev/src/time/format.go)) the run started executing. */
	startedAt?: string | null;
	/** The time ([RFC3339Nano date/time format](https://go.dev/src/time/format.go)) the run finished executing. */
	finishedAt?: string | null;
	/** The time ([RFC3339Nano date/time format]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#rfc3339nano-timestamp)) the run was manually requested. */
	requestedAt?: string | null;
	links?: {
		self?: string | null;
		task?: string | null;
		retry?: string | null;
	} | null;
};

export type InfluxdbRuns = {
	links?: InfluxdbLinks | null;
	runs?: Array<InfluxdbRun> | null;
};

export type InfluxdbSMTPNotificationRule = InfluxdbNotificationRuleBase &
	InfluxdbSMTPNotificationRuleBase;

export type InfluxdbSMTPNotificationRuleBase = {
	type?: string | null;
	subjectTemplate?: string | null;
	bodyTemplate?: string | null;
	to?: string | null;
};

export type InfluxdbScatterViewProperties = {
	adaptiveZoomHide?: boolean | null;
	timeFormat?: string | null;
	type?: string | null;
	queries?: Array<InfluxdbDashboardQuery> | null;
	/** Colors define color encoding of data into a visualization */
	colors?: Array<string> | null;
	shape?: string | null;
	note?: string | null;
	/** If true, will display note when empty */
	showNoteWhenEmpty?: boolean | null;
	xColumn?: string | null;
	generateXAxisTicks?: Array<string> | null;
	xTotalTicks?: number | null;
	xTickStart?: number | null;
	xTickStep?: number | null;
	yColumn?: string | null;
	generateYAxisTicks?: Array<string> | null;
	yTotalTicks?: number | null;
	yTickStart?: number | null;
	yTickStep?: number | null;
	fillColumns?: Array<string> | null;
	symbolColumns?: Array<string> | null;
	xDomain?: Array<number> | null;
	yDomain?: Array<number> | null;
	xAxisLabel?: string | null;
	yAxisLabel?: string | null;
	xPrefix?: string | null;
	xSuffix?: string | null;
	yPrefix?: string | null;
	ySuffix?: string | null;
	legendColorizeRows?: boolean | null;
	legendHide?: boolean | null;
	legendOpacity?: number | null;
	legendOrientationThreshold?: number | null;
};

export type InfluxdbSchemaType = string;

export type InfluxdbScraperTargetRequest = {
	/** The name of the scraper target. */
	name?: string | null;
	/** The type of the metrics to be parsed. */
	type?: string | null;
	/** The URL of the metrics endpoint. */
	url?: string | null;
	/** The organization ID. */
	orgID?: string | null;
	/** The ID of the bucket to write to. */
	bucketID?: string | null;
	/** Skip TLS verification on endpoint. */
	allowInsecure?: boolean | null;
};

export type InfluxdbScraperTargetResponse = InfluxdbScraperTargetRequest & {
	id?: string | null;
	/** The name of the organization. */
	org?: string | null;
	/** The bucket name. */
	bucket?: string | null;
	links?: {
		self?: InfluxdbLink | null;
		members?: InfluxdbLink | null;
		owners?: InfluxdbLink | null;
		bucket?: InfluxdbLink | null;
		organization?: InfluxdbLink | null;
	} | null;
};

export type InfluxdbScraperTargetResponses = {
	configurations?: Array<InfluxdbScraperTargetResponse> | null;
};

export type InfluxdbSecretKeys = {
	secrets?: Array<string> | null;
};

export type InfluxdbSecretKeysResponse = InfluxdbSecretKeys & {
	links?: {
		self?: string | null;
		org?: string | null;
	} | null;
};

export type InfluxdbSimpleTableViewProperties = {
	type?: string | null;
	showAll?: boolean | null;
	queries?: Array<InfluxdbDashboardQuery> | null;
	shape?: string | null;
	note?: string | null;
	/** If true, will display note when empty */
	showNoteWhenEmpty?: boolean | null;
};

export type InfluxdbSingleStatViewProperties = {
	type?: string | null;
	queries?: Array<InfluxdbDashboardQuery> | null;
	/** Colors define color encoding of data into a visualization */
	colors?: Array<InfluxdbDashboardColor> | null;
	shape?: string | null;
	note?: string | null;
	/** If true, will display note when empty */
	showNoteWhenEmpty?: boolean | null;
	prefix?: string | null;
	tickPrefix?: string | null;
	suffix?: string | null;
	tickSuffix?: string | null;
	staticLegend?: InfluxdbStaticLegend | null;
	decimalPlaces?: InfluxdbDecimalPlaces | null;
};

export type InfluxdbSlackNotificationEndpoint =
	InfluxdbNotificationEndpointBase & {
		/** Specifies the URL of the Slack endpoint. Specify either `URL` or `Token`. */
		url?: string | null;
		/** Specifies the API token string. Specify either `URL` or `Token`. */
		token?: string | null;
	};

export type InfluxdbSlackNotificationRule = InfluxdbNotificationRuleBase &
	InfluxdbSlackNotificationRuleBase;

export type InfluxdbSlackNotificationRuleBase = {
	type?: string | null;
	channel?: string | null;
	messageTemplate?: string | null;
};

export type InfluxdbSource = {
	links?: {
		self?: string | null;
		query?: string | null;
		health?: string | null;
		buckets?: string | null;
	} | null;
	id?: string | null;
	orgID?: string | null;
	default?: boolean | null;
	name?: string | null;
	type?: string | null;
	url?: string | null;
	insecureSkipVerify?: boolean | null;
	telegraf?: string | null;
	token?: string | null;
	username?: string | null;
	password?: string | null;
	sharedSecret?: string | null;
	metaUrl?: string | null;
	defaultRP?: string | null;
	languages?: Array<string> | null;
};

export type InfluxdbSources = {
	links?: {
		self?: string | null;
	} | null;
	sources?: Array<InfluxdbSource> | null;
};

export type InfluxdbStack = {
	id?: string | null;
	orgID?: string | null;
	createdAt?: string | null;
	events?: Array<{
		eventType?: string | null;
		name?: string | null;
		description?: string | null;
		sources?: Array<string> | null;
		resources?: Array<{
			apiVersion?: string | null;
			resourceID?: string | null;
			kind?: InfluxdbTemplateKind | null;
			templateMetaName?: string | null;
			associations?: Array<{
				kind?: InfluxdbTemplateKind | null;
				metaName?: string | null;
			}> | null;
			links?: {
				self?: string | null;
			} | null;
		}> | null;
		urls?: Array<string> | null;
		updatedAt?: string | null;
	}> | null;
};

/** StaticLegend represents the options specific to the static legend */
export type InfluxdbStaticLegend = {
	colorizeRows?: boolean | null;
	heightRatio?: number | null;
	show?: boolean | null;
	opacity?: number | null;
	orientationThreshold?: number | null;
	valueAxis?: string | null;
	widthRatio?: number | null;
};

export type InfluxdbStatusRule = {
	currentLevel?: InfluxdbRuleStatusLevel | null;
	previousLevel?: InfluxdbRuleStatusLevel | null;
	count?: number | null;
	period?: string | null;
};

export type InfluxdbTableViewProperties = {
	type?: string | null;
	queries?: Array<InfluxdbDashboardQuery> | null;
	/** Colors define color encoding of data into a visualization */
	colors?: Array<InfluxdbDashboardColor> | null;
	shape?: string | null;
	note?: string | null;
	/** If true, will display note when empty */
	showNoteWhenEmpty?: boolean | null;
	tableOptions?: {
		/** verticalTimeAxis describes the orientation of the table by indicating whether the time axis will be displayed vertically */
		verticalTimeAxis?: boolean | null;
		sortBy?: InfluxdbRenamableField | null;
		/** Wrapping describes the text wrapping style to be used in table views */
		wrapping?: string | null;
		/** fixFirstColumn indicates whether the first column of the table should be locked */
		fixFirstColumn?: boolean | null;
	} | null;
	/** fieldOptions represent the fields retrieved by the query with customization options */
	fieldOptions?: Array<InfluxdbRenamableField> | null;
	/** timeFormat describes the display format for time values according to moment.js date formatting */
	timeFormat?: string | null;
	decimalPlaces?: InfluxdbDecimalPlaces | null;
};

export type InfluxdbTagRule = {
	key?: string | null;
	value?: string | null;
	operator?: string | null;
};

export type InfluxdbTask = {
	id?: string | null;
	/** An [organization]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#organization) ID. Specifies the organization that owns the task. */
	orgID?: string | null;
	/** An [organization]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#organization) name. Specifies the organization that owns the task. */
	org?: string | null;
	/** The name of the task. */
	name?: string | null;
	/** A [user]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#user) ID. Specifies the owner of the task. To find a user ID, you can use the [`GET /api/v2/users` endpoint](#operation/GetUsers) to list users. */
	ownerID?: string | null;
	/** A description of the task. */
	description?: string | null;
	status?: InfluxdbTaskStatusType | null;
	labels?: InfluxdbLabels | null;
	/** An authorization ID. Specifies the authorization used when the task communicates with the query engine. To find an authorization ID, use the [`GET /api/v2/authorizations` endpoint](#operation/GetAuthorizations) to list authorizations. */
	authorizationID?: string | null;
	/** The Flux script that the task executes. */
	flux?: string | null;
	/** The interval ([duration literal]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#rfc3339-timestamp)) at which the task runs. `every` also determines when the task first runs, depending on the specified time. */
	every?: string | null;
	/** A [Cron expression](https://en.wikipedia.org/wiki/Cron#Overview) that defines the schedule on which the task runs. InfluxDB uses the system time when evaluating Cron expressions. */
	cron?: string | null;
	/** A [duration](https://docs.influxdata.com/flux/v0.x/spec/lexical-elements/#duration-literals) to delay execution of the task after the scheduled time has elapsed. `0` removes the offset. */
	offset?: string | null;
	/** A timestamp ([RFC3339 date/time format]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#rfc3339-timestamp)) of the latest scheduled and completed run. */
	latestCompleted?: string | null;
	lastRunStatus?: string | null;
	lastRunError?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	links?: {
		self?: InfluxdbLink | null;
		owners?: InfluxdbLink | null;
		members?: InfluxdbLink | null;
		runs?: InfluxdbLink | null;
		logs?: InfluxdbLink | null;
		labels?: InfluxdbLink | null;
	} | null;
};

/** `inactive` cancels scheduled runs and prevents manual runs of the task. */
export type InfluxdbTaskStatusType = string;

export type InfluxdbTasks = {
	links?: InfluxdbLinks | null;
	tasks?: Array<InfluxdbTask> | null;
};

export type InfluxdbTelegraf = InfluxdbTelegrafRequest & {
	id?: string | null;
	links?: {
		self?: InfluxdbLink | null;
		labels?: InfluxdbLink | null;
		members?: InfluxdbLink | null;
		owners?: InfluxdbLink | null;
	} | null;
	labels?: InfluxdbLabels | null;
};

export type InfluxdbTelegrafPlugin = {
	type?: string | null;
	name?: string | null;
	description?: string | null;
	config?: string | null;
};

export type InfluxdbTelegrafPlugins = {
	version?: string | null;
	os?: string | null;
	plugins?: Array<InfluxdbTelegrafPlugin> | null;
};

export type InfluxdbTelegrafRequest = {
	name?: string | null;
	description?: string | null;
	metadata?: {
		buckets?: Array<string> | null;
	} | null;
	config?: string | null;
	orgID?: string | null;
};

export type InfluxdbTelegrafs = {
	configurations?: Array<InfluxdbTelegraf> | null;
};

export type InfluxdbTelegramNotificationEndpoint =
	InfluxdbNotificationEndpointBase & {
		/** Specifies the Telegram bot token. See https://core.telegram.org/bots#creating-a-new-bot . */
		token?: string | null;
		/** The ID of the telegram channel; a chat_id in https://core.telegram.org/bots/api#sendmessage . */
		channel?: string | null;
	};

export type InfluxdbTelegramNotificationRule = InfluxdbNotificationRuleBase &
	InfluxdbTelegramNotificationRuleBase;

export type InfluxdbTelegramNotificationRuleBase = {
	/** The discriminator between other types of notification rules is "telegram". */
	type?: string | null;
	/** The message template as a flux interpolated string. */
	messageTemplate?: string | null;
	/** Parse mode of the message text per https://core.telegram.org/bots/api#formatting-options. Defaults to "MarkdownV2". */
	parseMode?: string | null;
	/** Disables preview of web links in the sent messages when "true". Defaults to "false". */
	disableWebPagePreview?: boolean | null;
};

export type InfluxdbTemplate = Array<{
	apiVersion?: string | null;
	kind?: InfluxdbTemplateKind | null;
	/** Metadata properties used for the resource when the template is applied. */
	metadata?: {
		name?: string | null;
	} | null;
	/** Configuration properties used for the resource when the template is applied. Key-value pairs map to the specification for the resource. The following code samples show `spec` configurations for template resources: - A bucket: ```json { "spec": { "name": "iot_center", "retentionRules": [{… */
	spec?: Record<string, InfluxdbJsonValue> | null;
}>;

export type InfluxdbTemplateChart = {
	xPos?: number | null;
	yPos?: number | null;
	height?: number | null;
	width?: number | null;
	properties?: InfluxdbViewProperties | null;
};

export type InfluxdbTemplateEnvReferences = Array<{
	/** Field the environment reference corresponds too */
	resourceField?: string | null;
	/** Key identified as environment reference and is the key identified in the template */
	envRefKey?: string | null;
	/** Value provided to fulfill reference */
	value?: (string | null | number | null | boolean | null) | null;
	/** Default value that will be provided for the reference when no value is provided */
	defaultValue?: (string | null | number | null | boolean | null) | null;
}>;

export type InfluxdbTemplateKind = string;

export type InfluxdbTemplateSummary = {
	sources?: Array<string> | null;
	stackID?: string | null;
	summary?: {
		buckets?: Array<{
			id?: string | null;
			orgID?: string | null;
			kind?: InfluxdbTemplateKind | null;
			templateMetaName?: string | null;
			name?: string | null;
			description?: string | null;
			retentionPeriod?: number | null;
			labelAssociations?: Array<InfluxdbTemplateSummaryLabel> | null;
			envReferences?: InfluxdbTemplateEnvReferences | null;
		}> | null;
		checks?: Array<
			InfluxdbCheckDiscriminator & {
				kind?: InfluxdbTemplateKind | null;
				templateMetaName?: string | null;
				labelAssociations?: Array<InfluxdbTemplateSummaryLabel> | null;
				envReferences?: InfluxdbTemplateEnvReferences | null;
			}
		> | null;
		dashboards?: Array<{
			id?: string | null;
			orgID?: string | null;
			kind?: InfluxdbTemplateKind | null;
			templateMetaName?: string | null;
			name?: string | null;
			description?: string | null;
			labelAssociations?: Array<InfluxdbTemplateSummaryLabel> | null;
			charts?: Array<InfluxdbTemplateChart> | null;
			envReferences?: InfluxdbTemplateEnvReferences | null;
		}> | null;
		labels?: Array<InfluxdbTemplateSummaryLabel> | null;
		labelMappings?: Array<{
			status?: string | null;
			resourceTemplateMetaName?: string | null;
			resourceName?: string | null;
			resourceID?: string | null;
			resourceType?: string | null;
			labelTemplateMetaName?: string | null;
			labelName?: string | null;
			labelID?: string | null;
		}> | null;
		missingEnvRefs?: Array<string> | null;
		missingSecrets?: Array<string> | null;
		notificationEndpoints?: Array<
			InfluxdbNotificationEndpointDiscriminator & {
				kind?: InfluxdbTemplateKind | null;
				templateMetaName?: string | null;
				labelAssociations?: Array<InfluxdbTemplateSummaryLabel> | null;
				envReferences?: InfluxdbTemplateEnvReferences | null;
			}
		> | null;
		notificationRules?: Array<{
			kind?: InfluxdbTemplateKind | null;
			templateMetaName?: string | null;
			name?: string | null;
			description?: string | null;
			endpointTemplateMetaName?: string | null;
			endpointID?: string | null;
			endpointType?: string | null;
			every?: string | null;
			offset?: string | null;
			messageTemplate?: string | null;
			status?: string | null;
			statusRules?: Array<{
				currentLevel?: string | null;
				previousLevel?: string | null;
			}> | null;
			tagRules?: Array<{
				key?: string | null;
				value?: string | null;
				operator?: string | null;
			}> | null;
			labelAssociations?: Array<InfluxdbTemplateSummaryLabel> | null;
			envReferences?: InfluxdbTemplateEnvReferences | null;
		}> | null;
		tasks?: Array<{
			kind?: InfluxdbTemplateKind | null;
			templateMetaName?: string | null;
			id?: string | null;
			name?: string | null;
			cron?: string | null;
			description?: string | null;
			every?: string | null;
			offset?: string | null;
			query?: string | null;
			status?: string | null;
			envReferences?: InfluxdbTemplateEnvReferences | null;
		}> | null;
		telegrafConfigs?: Array<
			InfluxdbTelegrafRequest & {
				kind?: InfluxdbTemplateKind | null;
				templateMetaName?: string | null;
				labelAssociations?: Array<InfluxdbTemplateSummaryLabel> | null;
				envReferences?: InfluxdbTemplateEnvReferences | null;
			}
		> | null;
		variables?: Array<{
			kind?: InfluxdbTemplateKind | null;
			templateMetaName?: string | null;
			id?: string | null;
			orgID?: string | null;
			name?: string | null;
			description?: string | null;
			arguments?: InfluxdbVariableProperties | null;
			labelAssociations?: Array<InfluxdbTemplateSummaryLabel> | null;
			envReferences?: InfluxdbTemplateEnvReferences | null;
		}> | null;
	} | null;
	diff?: {
		buckets?: Array<{
			kind?: InfluxdbTemplateKind | null;
			stateStatus?: string | null;
			id?: string | null;
			templateMetaName?: string | null;
			new?: {
				name?: string | null;
				description?: string | null;
				retentionRules?: InfluxdbRetentionRules | null;
			} | null;
			old?: {
				name?: string | null;
				description?: string | null;
				retentionRules?: InfluxdbRetentionRules | null;
			} | null;
		}> | null;
		checks?: Array<{
			kind?: InfluxdbTemplateKind | null;
			stateStatus?: string | null;
			id?: string | null;
			templateMetaName?: string | null;
			new?: InfluxdbCheckDiscriminator | null;
			old?: InfluxdbCheckDiscriminator | null;
		}> | null;
		dashboards?: Array<{
			stateStatus?: string | null;
			id?: string | null;
			kind?: InfluxdbTemplateKind | null;
			templateMetaName?: string | null;
			new?: {
				name?: string | null;
				description?: string | null;
				charts?: Array<InfluxdbTemplateChart> | null;
			} | null;
			old?: {
				name?: string | null;
				description?: string | null;
				charts?: Array<InfluxdbTemplateChart> | null;
			} | null;
		}> | null;
		labels?: Array<{
			stateStatus?: string | null;
			kind?: InfluxdbTemplateKind | null;
			id?: string | null;
			templateMetaName?: string | null;
			new?: {
				name?: string | null;
				color?: string | null;
				description?: string | null;
			} | null;
			old?: {
				name?: string | null;
				color?: string | null;
				description?: string | null;
			} | null;
		}> | null;
		labelMappings?: Array<{
			status?: string | null;
			resourceType?: string | null;
			resourceID?: string | null;
			resourceTemplateMetaName?: string | null;
			resourceName?: string | null;
			labelID?: string | null;
			labelTemplateMetaName?: string | null;
			labelName?: string | null;
		}> | null;
		notificationEndpoints?: Array<{
			kind?: InfluxdbTemplateKind | null;
			stateStatus?: string | null;
			id?: string | null;
			templateMetaName?: string | null;
			new?: InfluxdbNotificationEndpointDiscriminator | null;
			old?: InfluxdbNotificationEndpointDiscriminator | null;
		}> | null;
		notificationRules?: Array<{
			kind?: InfluxdbTemplateKind | null;
			stateStatus?: string | null;
			id?: string | null;
			templateMetaName?: string | null;
			new?: {
				name?: string | null;
				description?: string | null;
				endpointName?: string | null;
				endpointID?: string | null;
				endpointType?: string | null;
				every?: string | null;
				offset?: string | null;
				messageTemplate?: string | null;
				status?: string | null;
				statusRules?: Array<{
					currentLevel?: string | null;
					previousLevel?: string | null;
				}> | null;
				tagRules?: Array<{
					key?: string | null;
					value?: string | null;
					operator?: string | null;
				}> | null;
			} | null;
			old?: {
				name?: string | null;
				description?: string | null;
				endpointName?: string | null;
				endpointID?: string | null;
				endpointType?: string | null;
				every?: string | null;
				offset?: string | null;
				messageTemplate?: string | null;
				status?: string | null;
				statusRules?: Array<{
					currentLevel?: string | null;
					previousLevel?: string | null;
				}> | null;
				tagRules?: Array<{
					key?: string | null;
					value?: string | null;
					operator?: string | null;
				}> | null;
			} | null;
		}> | null;
		tasks?: Array<{
			kind?: InfluxdbTemplateKind | null;
			stateStatus?: string | null;
			id?: string | null;
			templateMetaName?: string | null;
			new?: {
				name?: string | null;
				cron?: string | null;
				description?: string | null;
				every?: string | null;
				offset?: string | null;
				query?: string | null;
				status?: string | null;
			} | null;
			old?: {
				name?: string | null;
				cron?: string | null;
				description?: string | null;
				every?: string | null;
				offset?: string | null;
				query?: string | null;
				status?: string | null;
			} | null;
		}> | null;
		telegrafConfigs?: Array<{
			kind?: InfluxdbTemplateKind | null;
			stateStatus?: string | null;
			id?: string | null;
			templateMetaName?: string | null;
			new?: InfluxdbTelegrafRequest | null;
			old?: InfluxdbTelegrafRequest | null;
		}> | null;
		variables?: Array<{
			kind?: InfluxdbTemplateKind | null;
			stateStatus?: string | null;
			id?: string | null;
			templateMetaName?: string | null;
			new?: {
				name?: string | null;
				description?: string | null;
				args?: InfluxdbVariableProperties | null;
			} | null;
			old?: {
				name?: string | null;
				description?: string | null;
				args?: InfluxdbVariableProperties | null;
			} | null;
		}> | null;
	} | null;
	errors?: Array<{
		kind?: InfluxdbTemplateKind | null;
		reason?: string | null;
		fields?: Array<string> | null;
		indexes?: Array<number> | null;
	}> | null;
};

export type InfluxdbTemplateSummaryLabel = {
	id?: string | null;
	orgID?: string | null;
	kind?: InfluxdbTemplateKind | null;
	templateMetaName?: string | null;
	name?: string | null;
	properties?: {
		color?: string | null;
		description?: string | null;
	} | null;
	envReferences?: InfluxdbTemplateEnvReferences | null;
};

export type InfluxdbThreshold =
	| InfluxdbGreaterThreshold
	| InfluxdbLesserThreshold
	| InfluxdbRangeThreshold;

export type InfluxdbThresholdBase = {
	level?: InfluxdbCheckStatusLevel | null;
	/** If true, only alert if all values meet threshold. */
	allValues?: boolean | null;
};

export type InfluxdbThresholdCheck = InfluxdbCheckBase & {
	type?: string | null;
	thresholds?: Array<InfluxdbThreshold> | null;
	/** Check repetition interval. */
	every?: string | null;
	/** Duration to delay after the schedule, before executing check. */
	offset?: string | null;
	/** List of tags to write to each status. */
	tags?: Array<{
		key?: string | null;
		value?: string | null;
	}> | null;
	/** The template used to generate and write a status message. */
	statusMessageTemplate?: string | null;
};

export type InfluxdbUserResponse = {
	/** The user ID. */
	id?: string | null;
	/** The user name. */
	name?: string | null;
	/** The status of a user. An inactive user can't read or write resources. */
	status?: string | null;
	links?: {
		self?: string | null;
	} | null;
};

export type InfluxdbUsers = {
	links?: {
		self?: string | null;
	} | null;
	users?: Array<InfluxdbUserResponse> | null;
};

export type InfluxdbVariable = {
	links?: {
		self?: string | null;
		org?: string | null;
		labels?: string | null;
	} | null;
	id?: string | null;
	orgID?: string | null;
	name?: string | null;
	description?: string | null;
	selected?: Array<string> | null;
	labels?: InfluxdbLabels | null;
	arguments?: InfluxdbVariableProperties | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type InfluxdbVariableProperties =
	| InfluxdbQueryVariableProperties
	| InfluxdbConstantVariableProperties
	| InfluxdbMapVariableProperties;

export type InfluxdbVariables = {
	variables?: Array<InfluxdbVariable> | null;
};

export type InfluxdbView = {
	links?: {
		self?: string | null;
	} | null;
	id?: string | null;
	name?: string | null;
	properties?: InfluxdbViewProperties | null;
};

export type InfluxdbViewProperties =
	| InfluxdbLinePlusSingleStatProperties
	| InfluxdbXYViewProperties
	| InfluxdbSingleStatViewProperties
	| InfluxdbHistogramViewProperties
	| InfluxdbGaugeViewProperties
	| InfluxdbTableViewProperties
	| InfluxdbSimpleTableViewProperties
	| InfluxdbMarkdownViewProperties
	| InfluxdbCheckViewProperties
	| InfluxdbScatterViewProperties
	| InfluxdbHeatmapViewProperties
	| InfluxdbMosaicViewProperties
	| InfluxdbBandViewProperties
	| InfluxdbGeoViewProperties;

export type InfluxdbXYGeom = string;

export type InfluxdbXYViewProperties = {
	adaptiveZoomHide?: boolean | null;
	timeFormat?: string | null;
	type?: string | null;
	queries?: Array<InfluxdbDashboardQuery> | null;
	/** Colors define color encoding of data into a visualization */
	colors?: Array<InfluxdbDashboardColor> | null;
	/** An object that contains information about the color mapping */
	colorMapping?: InfluxdbColorMapping | null;
	shape?: string | null;
	note?: string | null;
	/** If true, will display note when empty */
	showNoteWhenEmpty?: boolean | null;
	axes?: InfluxdbAxes | null;
	staticLegend?: InfluxdbStaticLegend | null;
	xColumn?: string | null;
	generateXAxisTicks?: Array<string> | null;
	xTotalTicks?: number | null;
	xTickStart?: number | null;
	xTickStep?: number | null;
	yColumn?: string | null;
	generateYAxisTicks?: Array<string> | null;
	yTotalTicks?: number | null;
	yTickStart?: number | null;
	yTickStep?: number | null;
	shadeBelow?: boolean | null;
	hoverDimension?: string | null;
	position?: string | null;
	geom?: InfluxdbXYGeom | null;
	legendColorizeRows?: boolean | null;
	legendHide?: boolean | null;
	legendOpacity?: number | null;
	legendOrientationThreshold?: number | null;
};

export type InfluxdbCloudColumnDataType = string;

export type InfluxdbCloudColumnSemanticType = string;

/** These are org limits similar to those configured in/by quartz. */
export type InfluxdbCloudLimit = {
	orgID?: string | null;
	rate?: {
		/** Query Time in nanoseconds */
		queryTime?: number | null;
		/** Query limit in kb/sec. 0 is unlimited. */
		readKBs?: number | null;
		/** Allowed concurrent queries. 0 is unlimited. */
		concurrentReadRequests?: number | null;
		/** Write limit in kb/sec. 0 is unlimited. */
		writeKBs?: number | null;
		/** Allowed concurrent writes. 0 is unlimited. */
		concurrentWriteRequests?: number | null;
		/** Allowed organization total cardinality. 0 is unlimited. */
		cardinality?: number | null;
		/** Allowed organization concurrent outstanding delete requests. */
		concurrentDeleteRequests?: number | null;
		/** Allowed organization delete request rate. */
		deleteRequestsPerSecond?: number | null;
	} | null;
	bucket?: {
		maxBuckets?: number | null;
		/** Max bucket retention duration in nanoseconds. 0 is unlimited. */
		maxRetentionDuration?: number | null;
	} | null;
	task?: {
		maxTasks?: number | null;
	} | null;
	dashboard?: {
		maxDashboards?: number | null;
	} | null;
	check?: {
		maxChecks?: number | null;
	} | null;
	notificationRule?: {
		maxNotifications?: number | null;
		/** comma separated list of notification rules */
		blockedNotificationRules?: string | null;
	} | null;
	notificationEndpoint?: {
		/** comma separated list of notification endpoints */
		blockedNotificationEndpoints?: string | null;
	} | null;
	stack?: {
		enabled?: boolean | null;
	} | null;
	timeout?: {
		queryUnconditionalTimeoutSeconds?: number | null;
		queryidleWriteTimeoutSeconds?: number | null;
	} | null;
	ioxQuery?: {
		partitions?: number | null;
		parquetFiles?: number | null;
	} | null;
	features?: {
		/** allow delete predicate endpoint */
		allowDelete?: boolean | null;
	} | null;
};

/** URI of resource. */
export type InfluxdbCloudLink = string;

/** URI pointers for additional paged results. */
export type InfluxdbCloudLinks = {
	next?: InfluxdbCloudLink | null;
	self?: InfluxdbCloudLink | null;
	prev?: InfluxdbCloudLink | null;
};

/** Definition of a measurement schema. */
export type InfluxdbCloudMeasurementSchema = {
	id?: string | null;
	/** The ID of the organization. */
	orgID?: string | null;
	/** The ID of the bucket that the measurement schema is associated with. */
	bucketID?: string | null;
	name?: string | null;
	/** Ordered collection of column definitions. */
	columns?: Array<InfluxdbCloudMeasurementSchemaColumn> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Definition of a measurement schema column. */
export type InfluxdbCloudMeasurementSchemaColumn = {
	name?: string | null;
	type?: InfluxdbCloudColumnSemanticType | null;
	dataType?: InfluxdbCloudColumnDataType | null;
};

/** A list of measurement schemas returning summary information */
export type InfluxdbCloudMeasurementSchemaList = {
	measurementSchemas?: Array<InfluxdbCloudMeasurementSchema> | null;
};

export type InfluxdbOperationInputs = {
	'authorizations.create': {
		/** Status of the token. If `inactive`, InfluxDB rejects requests that use the token. */
		status?: 'active' | 'inactive';
		/** A description of the token. */
		description?: string;
		/** An organization ID. Specifies the organization that owns the authorization. */
		orgID?: string;
		/** A user ID. Specifies the user that the authorization is scoped to. When a user authenticates with username and password, InfluxDB generates a _user session_ with all the permissions specified by all the user's authorizations. */
		userID?: string;
		/** A list of permissions for an authorization. In the list, provide at least one `permission` object. In a `permission`, the `resource.type` property grants access to all resources of the specified type. To grant access to only a specific resource, specify the `resource.id` property. */
		permissions?: Array<InfluxdbPermissionInput>;
	};
	'authorizations.delete': {
		/** An authorization ID. Specifies the authorization to delete. */
		authID: string;
	};
	'authorizations.get': {
		/** An authorization ID. Specifies the authorization to retrieve. */
		authID: string;
	};
	'authorizations.list': {
		/** A user ID. Only returns authorizations scoped to the specified [user]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#user). */
		userID?: string;
		/** A user name. Only returns authorizations scoped to the specified [user]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#user). */
		user?: string;
		/** An organization ID. Only returns authorizations that belong to the specified [organization]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#organization). */
		orgID?: string;
		/** An organization name. Only returns authorizations that belong to the specified [organization]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#organization). */
		org?: string;
		/** An API [token]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#token) value. Specifies an authorization by its `token` property value and returns the authorization. #### InfluxDB OSS - Doesn't support this parameter. InfluxDB OSS ignores the `token=` parameter, applies other parameters, and then… */
		token?: string;
	};
	'authorizations.update': {
		/** An authorization ID. Specifies the authorization to update. */
		authID: string;
		/** Status of the token. If `inactive`, InfluxDB rejects requests that use the token. */
		status?: 'active' | 'inactive';
		/** A description of the token. */
		description?: string;
	};
	'backups.downloadMetadata': Record<string, never>;
	'backups.downloadShard': {
		/** The gzip compression level to use when compressing the response. */
		gzipCompressionLevel?: 'none' | 'default' | 'speedy' | 'full';
		/** The shard ID. */
		shardID: number;
		/** The earliest time [RFC3339 date/time format]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#rfc3339-timestamp) to include in the snapshot. */
		since?: string;
	};
	'buckets.create': {
		/** The organization ID. Specifies the organization that owns the bucket. */
		orgID: string;
		/** The bucket name. */
		name: string;
		/** A description of the bucket. */
		description?: string;
		/** The retention policy for the bucket. For InfluxDB 1.x, specifies the duration of time that each data point in the retention policy persists. If you need compatibility with InfluxDB 1.x, specify a value for the `rp` property; otherwise, see the `retentionRules` property. [Retention… */
		rp?: string;
		retentionRules?: InfluxdbRetentionRulesInput;
		/** The schema Type. Default is `implicit`. #### InfluxDB Cloud - Use `explicit` to enforce column names, tags, fields, and data types for your data. #### InfluxDB OSS - Doesn't support `explicit` bucket schemas. */
		schemaType?: InfluxdbSchemaTypeInput;
	};
	'buckets.delete': {
		/** Bucket ID. The ID of the bucket to delete. */
		bucketID: string;
	};
	'buckets.get': {
		/** The ID of the bucket to retrieve. */
		bucketID: string;
	};
	'buckets.labels.add': {
		/** Bucket ID. The ID of the bucket to label. */
		bucketID: string;
		/** A label ID. Specifies the label to attach. */
		labelID: string;
	};
	'buckets.labels.delete': {
		/** The bucket ID. */
		bucketID: string;
		/** The ID of the label to delete. */
		labelID: string;
	};
	'buckets.labels.list': {
		/** The ID of the bucket to retrieve labels for. */
		bucketID: string;
	};
	'buckets.list': {
		/** The offset for pagination. The number of records to skip. For more information about pagination parameters, see [Pagination]({{% INFLUXDB_DOCS_URL %}}/api/#tag/Pagination). */
		offset?: number;
		/** Limits the number of records returned. Default is `20`. */
		limit?: number;
		/** A resource ID to seek from. Returns records created after the specified record; results don't include the specified record. Use `after` instead of the `offset` parameter. For more information about pagination parameters, see [Pagination]({{% INFLUXDB_DOCS_URL %}}/api/#tag/Pagination). */
		after?: string;
		/** An organization name. #### InfluxDB Cloud - Doesn't use the `org` parameter or `orgID` parameter. - Lists buckets for the organization associated with the authorization (API token). #### InfluxDB OSS - Lists buckets for the specified organization. */
		org?: string;
		/** An organization ID. #### InfluxDB Cloud - Doesn't use the `org` parameter or `orgID` parameter. - Lists buckets for the organization associated with the authorization (API token). #### InfluxDB OSS - Requires either the `org` parameter or `orgID` parameter. - Lists buckets for the specified… */
		orgID?: string;
		/** A bucket name. Only returns buckets with the specified name. */
		name?: string;
		/** A bucket ID. Only returns the bucket with the specified ID. */
		id?: string;
	};
	'buckets.measurements.create': {
		/** An organization name. Specifies the organization that owns the schema. */
		org?: string;
		/** An organization ID. Specifies the organization that owns the schema. */
		orgID?: string;
		/** A bucket ID. Adds a schema for the specified bucket. */
		bucketID: string;
		/** The [measurement]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#measurement) name. */
		name: string;
		/** Ordered collection of column definitions. */
		columns: Array<InfluxdbCloudMeasurementSchemaColumnInput>;
	};
	'buckets.measurements.get': {
		/** Organization name. Specifies the organization that owns the schema. */
		org?: string;
		/** Organization ID. Specifies the organization that owns the schema. */
		orgID?: string;
		/** A bucket ID. Retrieves schemas for the specified bucket. */
		bucketID: string;
		/** The measurement schema ID. Specifies the measurement schema to retrieve. */
		measurementID: string;
	};
	'buckets.measurements.list': {
		/** An organization name. Specifies the organization that owns the schema. */
		org?: string;
		/** An organization ID. Specifies the organization that owns the schema. */
		orgID?: string;
		/** A measurement name. Only returns measurement schemas with the specified name. */
		name?: string;
		/** A bucket ID. Lists measurement schemas for the specified bucket. */
		bucketID: string;
	};
	'buckets.measurements.update': {
		/** An organization name. Specifies the organization that owns the schema. */
		org?: string;
		/** An organization ID. Specifies the organization that owns the schema. */
		orgID?: string;
		/** A bucket ID. Specifies the bucket to retrieve schemas for. */
		bucketID: string;
		/** A measurement schema ID. Retrieves the specified measurement schema. */
		measurementID: string;
		/** An ordered collection of column definitions */
		columns: Array<InfluxdbCloudMeasurementSchemaColumnInput>;
	};
	'buckets.members.add': {
		/** The ID of the bucket to retrieve users for. */
		bucketID: string;
		/** The ID of the user to add to the resource. */
		id: string;
		/** The name of the user to add to the resource. */
		name?: string;
	};
	'buckets.members.delete': {
		/** The ID of the user to remove. */
		userID: string;
		/** The ID of the bucket to remove a user from. */
		bucketID: string;
	};
	'buckets.members.list': {
		/** The ID of the bucket to retrieve users for. */
		bucketID: string;
	};
	'buckets.owners.add': {
		/** The ID of the bucket to add an owner for. */
		bucketID: string;
		/** The ID of the user to add to the resource. */
		id: string;
		/** The name of the user to add to the resource. */
		name?: string;
	};
	'buckets.owners.delete': {
		/** The ID of the owner to remove. */
		userID: string;
		/** The ID of the bucket to remove an owner from. */
		bucketID: string;
	};
	'buckets.owners.list': {
		/** The ID of the bucket to retrieve owners for. */
		bucketID: string;
	};
	'buckets.update': {
		/** The bucket ID. */
		bucketID: string;
		/** The name of the bucket. */
		name?: string;
		/** A description of the bucket. */
		description?: string;
		retentionRules?: InfluxdbPatchRetentionRulesInput;
	};
	'checks.create': {
		name: string;
		/** The ID of the organization that owns this check. */
		orgID: string;
		/** The ID of the task associated with this check. */
		taskID?: string;
		query: InfluxdbDashboardQueryInput;
		status?: InfluxdbTaskStatusTypeInput;
		/** An optional description of the check. */
		description?: string;
		labels?: InfluxdbLabelsInput;
		type: 'deadman' | 'threshold' | 'custom';
		/** String duration before deadman triggers. */
		timeSince?: string;
		/** String duration for time that a series is considered stale and should not trigger deadman. */
		staleTime?: string;
		/** If only zero values reported since time, trigger an alert */
		reportZero?: boolean;
		level?: InfluxdbCheckStatusLevelInput;
		/** Check repetition interval. */
		every?: string;
		/** Duration to delay after the schedule, before executing check. */
		offset?: string;
		/** List of tags to write to each status. */
		tags?: Array<{
			key?: string;
			value?: string;
		}>;
		/** The template used to generate and write a status message. */
		statusMessageTemplate?: string;
		thresholds?: Array<InfluxdbThresholdInput>;
	};
	'checks.delete': {
		/** The check ID. */
		checkID: string;
	};
	'checks.get': {
		/** The check ID. */
		checkID: string;
	};
	'checks.getQuery': {
		/** The check ID. */
		checkID: string;
	};
	'checks.labels.add': {
		/** The check ID. */
		checkID: string;
		/** A label ID. Specifies the label to attach. */
		labelID: string;
	};
	'checks.labels.delete': {
		/** The check ID. */
		checkID: string;
		/** The ID of the label to delete. */
		labelID: string;
	};
	'checks.labels.list': {
		/** The check ID. */
		checkID: string;
	};
	'checks.list': {
		/** The offset for pagination. The number of records to skip. For more information about pagination parameters, see [Pagination]({{% INFLUXDB_DOCS_URL %}}/api/#tag/Pagination). */
		offset?: number;
		/** Limits the number of records returned. Default is `20`. */
		limit?: number;
		/** Only show checks that belong to a specific organization ID. */
		orgID: string;
	};
	'checks.replace': {
		/** The check ID. */
		checkID: string;
		name: string;
		/** The ID of the organization that owns this check. */
		orgID: string;
		/** The ID of the task associated with this check. */
		taskID?: string;
		query: InfluxdbDashboardQueryInput;
		status?: InfluxdbTaskStatusTypeInput;
		/** An optional description of the check. */
		description?: string;
		labels?: InfluxdbLabelsInput;
		type: 'deadman' | 'threshold' | 'custom';
		/** String duration before deadman triggers. */
		timeSince?: string;
		/** String duration for time that a series is considered stale and should not trigger deadman. */
		staleTime?: string;
		/** If only zero values reported since time, trigger an alert */
		reportZero?: boolean;
		level?: InfluxdbCheckStatusLevelInput;
		/** Check repetition interval. */
		every?: string;
		/** Duration to delay after the schedule, before executing check. */
		offset?: string;
		/** List of tags to write to each status. */
		tags?: Array<{
			key?: string;
			value?: string;
		}>;
		/** The template used to generate and write a status message. */
		statusMessageTemplate?: string;
		thresholds?: Array<InfluxdbThresholdInput>;
	};
	'checks.update': {
		/** The check ID. */
		checkID: string;
		name?: string;
		description?: string;
		status?: 'active' | 'inactive';
	};
	'dashboards.cells.create': {
		/** The ID of the dashboard to update. */
		dashboardID: string;
		name?: string;
		x?: number;
		y?: number;
		w?: number;
		h?: number;
		/** Makes a copy of the provided view. */
		usingView?: string;
	};
	'dashboards.cells.delete': {
		/** The ID of the dashboard to delete. */
		dashboardID: string;
		/** The ID of the cell to delete. */
		cellID: string;
	};
	'dashboards.cells.getView': {
		/** The dashboard ID. */
		dashboardID: string;
		/** The cell ID. */
		cellID: string;
	};
	'dashboards.cells.replace': {
		/** The ID of the dashboard to update. */
		dashboardID: string;
		data: InfluxdbCellsInput;
	};
	'dashboards.cells.update': {
		/** The ID of the dashboard to update. */
		dashboardID: string;
		/** The ID of the cell to update. */
		cellID: string;
		x?: number;
		y?: number;
		w?: number;
		h?: number;
	};
	'dashboards.cells.updateView': {
		/** The ID of the dashboard to update. */
		dashboardID: string;
		/** The ID of the cell to update. */
		cellID: string;
		name: string;
		properties: InfluxdbViewPropertiesInput;
	};
	'dashboards.create': {
		/** The ID of the organization that owns the dashboard. */
		orgID: string;
		/** The user-facing name of the dashboard. */
		name: string;
		/** The user-facing description of the dashboard. */
		description?: string;
	};
	'dashboards.delete': {
		/** The ID of the dashboard to update. */
		dashboardID: string;
	};
	'dashboards.get': {
		/** The ID of the dashboard to update. */
		dashboardID: string;
		/** If `properties`, includes the cell view properties in the response. */
		include?: 'properties';
	};
	'dashboards.labels.add': {
		/** The dashboard ID. */
		dashboardID: string;
		/** A label ID. Specifies the label to attach. */
		labelID: string;
	};
	'dashboards.labels.delete': {
		/** The dashboard ID. */
		dashboardID: string;
		/** The ID of the label to delete. */
		labelID: string;
	};
	'dashboards.labels.list': {
		/** The dashboard ID. */
		dashboardID: string;
	};
	'dashboards.list': {
		/** The offset for pagination. The number of records to skip. For more information about pagination parameters, see [Pagination]({{% INFLUXDB_DOCS_URL %}}/api/#tag/Pagination). */
		offset?: number;
		/** Limits the number of records returned. Default is `20`. */
		limit?: number;
		descending?: boolean;
		/** A user ID. Only returns [dashboards]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#dashboard) where the specified user has the `owner` role. */
		owner?: string;
		/** The column to sort by. */
		sortBy?: 'ID' | 'CreatedAt' | 'UpdatedAt';
		/** A list of dashboard IDs. Returns only the specified [dashboards]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#dashboard). If you specify `id` and `owner`, only `id` is used. */
		id?: Array<string>;
		/** An organization ID. Only returns [dashboards]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#dashboard) that belong to the specified [organization]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#organization). */
		orgID?: string;
		/** An organization name. Only returns [dashboards]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#dashboard) that belong to the specified [organization]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#organization). */
		org?: string;
	};
	'dashboards.members.add': {
		/** The dashboard ID. */
		dashboardID: string;
		/** The ID of the user to add to the resource. */
		id: string;
		/** The name of the user to add to the resource. */
		name?: string;
	};
	'dashboards.members.delete': {
		/** The ID of the member to remove. */
		userID: string;
		/** The dashboard ID. */
		dashboardID: string;
	};
	'dashboards.members.list': {
		/** The dashboard ID. */
		dashboardID: string;
	};
	'dashboards.owners.add': {
		/** The dashboard ID. */
		dashboardID: string;
		/** The ID of the user to add to the resource. */
		id: string;
		/** The name of the user to add to the resource. */
		name?: string;
	};
	'dashboards.owners.delete': {
		/** The ID of the owner to remove. */
		userID: string;
		/** The dashboard ID. */
		dashboardID: string;
	};
	'dashboards.owners.list': {
		/** The dashboard ID. */
		dashboardID: string;
	};
	'dashboards.update': {
		/** The ID of the dashboard to update. */
		dashboardID: string;
		/** optional, when provided will replace the name */
		name?: string;
		/** optional, when provided will replace the description */
		description?: string;
		/** optional, when provided will replace all existing cells with the cells provided */
		cells?: InfluxdbCellWithViewPropertiesInput;
	};
	'labels.create': {
		orgID: string;
		name: string;
		/** Key-value pairs associated with this label. To remove a property, send an update with an empty value (`""`) for the key. */
		properties?: { [key: string]: string };
	};
	'labels.delete': {
		/** The ID of the label to delete. */
		labelID: string;
	};
	'labels.get': {
		/** The ID of the label to update. */
		labelID: string;
	};
	'labels.list': {
		/** The organization ID. */
		orgID?: string;
	};
	'labels.update': {
		/** The ID of the label to update. */
		labelID: string;
		name?: string;
		properties?: { [key: string]: string };
	};
	'notificationEndpoints.create': {
		id?: string;
		orgID?: string;
		userID?: string;
		/** An optional description of the notification endpoint. */
		description?: string;
		name: string;
		/** The status of the endpoint. */
		status?: 'active' | 'inactive';
		labels?: InfluxdbLabelsInput;
		type: InfluxdbNotificationEndpointTypeInput;
		url?: string;
		token?: string;
		clientURL?: string;
		routingKey?: string;
		username?: string;
		password?: string;
		method?: 'POST' | 'GET' | 'PUT';
		authMethod?: 'none' | 'basic' | 'bearer';
		contentTemplate?: string;
		/** Customized headers. */
		headers?: { [key: string]: string };
		/** The ID of the telegram channel; a chat_id in https://core.telegram.org/bots/api#sendmessage . */
		channel?: string;
	};
	'notificationEndpoints.delete': {
		/** The notification endpoint ID. */
		endpointID: string;
	};
	'notificationEndpoints.get': {
		/** The notification endpoint ID. */
		endpointID: string;
	};
	'notificationEndpoints.labels.add': {
		/** The notification endpoint ID. */
		endpointID: string;
		/** A label ID. Specifies the label to attach. */
		labelID: string;
	};
	'notificationEndpoints.labels.delete': {
		/** The notification endpoint ID. */
		endpointID: string;
		/** The ID of the label to delete. */
		labelID: string;
	};
	'notificationEndpoints.labels.list': {
		/** The notification endpoint ID. */
		endpointID: string;
	};
	'notificationEndpoints.list': {
		/** The offset for pagination. The number of records to skip. For more information about pagination parameters, see [Pagination]({{% INFLUXDB_DOCS_URL %}}/api/#tag/Pagination). */
		offset?: number;
		/** Limits the number of records returned. Default is `20`. */
		limit?: number;
		/** Only show notification endpoints that belong to specific organization ID. */
		orgID: string;
	};
	'notificationEndpoints.replace': {
		/** The notification endpoint ID. */
		endpointID: string;
		id?: string;
		orgID?: string;
		userID?: string;
		/** An optional description of the notification endpoint. */
		description?: string;
		name: string;
		/** The status of the endpoint. */
		status?: 'active' | 'inactive';
		labels?: InfluxdbLabelsInput;
		type: InfluxdbNotificationEndpointTypeInput;
		url?: string;
		token?: string;
		clientURL?: string;
		routingKey?: string;
		username?: string;
		password?: string;
		method?: 'POST' | 'GET' | 'PUT';
		authMethod?: 'none' | 'basic' | 'bearer';
		contentTemplate?: string;
		/** Customized headers. */
		headers?: { [key: string]: string };
		/** The ID of the telegram channel; a chat_id in https://core.telegram.org/bots/api#sendmessage . */
		channel?: string;
	};
	'notificationEndpoints.update': {
		/** The notification endpoint ID. */
		endpointID: string;
		name?: string;
		description?: string;
		status?: 'active' | 'inactive';
	};
	'notificationRules.create': {
		endpointID: string;
		/** The ID of the organization that owns this notification rule. */
		orgID: string;
		/** The ID of the task associated with this notification rule. */
		taskID?: string;
		status: InfluxdbTaskStatusTypeInput;
		/** Human-readable name describing the notification rule. */
		name: string;
		sleepUntil?: string;
		/** The notification repetition interval. */
		every?: string;
		/** Duration to delay after the schedule, before executing check. */
		offset?: string;
		runbookLink?: string;
		/** Don't notify me more than <limit> times every <limitEvery> seconds. If set, limit cannot be empty. */
		limitEvery?: number;
		/** Don't notify me more than <limit> times every <limitEvery> seconds. If set, limitEvery cannot be empty. */
		limit?: number;
		/** List of tag rules the notification rule attempts to match. */
		tagRules?: Array<InfluxdbTagRuleInput>;
		/** An optional description of the notification rule. */
		description?: string;
		/** List of status rules the notification rule attempts to match. */
		statusRules: Array<InfluxdbStatusRuleInput>;
		labels?: InfluxdbLabelsInput;
		type: 'slack' | 'smtp' | 'pagerduty' | 'http' | 'telegram';
		channel?: string;
		messageTemplate?: string;
		subjectTemplate?: string;
		bodyTemplate?: string;
		to?: string;
		url?: string;
		/** Parse mode of the message text per https://core.telegram.org/bots/api#formatting-options. Defaults to "MarkdownV2". */
		parseMode?: 'MarkdownV2' | 'HTML' | 'Markdown';
		/** Disables preview of web links in the sent messages when "true". Defaults to "false". */
		disableWebPagePreview?: boolean;
	};
	'notificationRules.delete': {
		/** The notification rule ID. */
		ruleID: string;
	};
	'notificationRules.get': {
		/** The notification rule ID. */
		ruleID: string;
	};
	'notificationRules.getQuery': {
		/** The notification rule ID. */
		ruleID: string;
	};
	'notificationRules.labels.add': {
		/** The notification rule ID. */
		ruleID: string;
		/** A label ID. Specifies the label to attach. */
		labelID: string;
	};
	'notificationRules.labels.delete': {
		/** The notification rule ID. */
		ruleID: string;
		/** The ID of the label to delete. */
		labelID: string;
	};
	'notificationRules.labels.list': {
		/** The notification rule ID. */
		ruleID: string;
	};
	'notificationRules.list': {
		/** The offset for pagination. The number of records to skip. For more information about pagination parameters, see [Pagination]({{% INFLUXDB_DOCS_URL %}}/api/#tag/Pagination). */
		offset?: number;
		/** Limits the number of records returned. Default is `20`. */
		limit?: number;
		/** Only show notification rules that belong to a specific organization ID. */
		orgID: string;
		/** Only show notifications that belong to the specific check ID. */
		checkID?: string;
		/** Only return notification rules that "would match" statuses which contain the tag key value pairs provided. */
		tag?: string;
	};
	'notificationRules.replace': {
		/** The notification rule ID. */
		ruleID: string;
		endpointID: string;
		/** The ID of the organization that owns this notification rule. */
		orgID: string;
		/** The ID of the task associated with this notification rule. */
		taskID?: string;
		status: InfluxdbTaskStatusTypeInput;
		/** Human-readable name describing the notification rule. */
		name: string;
		sleepUntil?: string;
		/** The notification repetition interval. */
		every?: string;
		/** Duration to delay after the schedule, before executing check. */
		offset?: string;
		runbookLink?: string;
		/** Don't notify me more than <limit> times every <limitEvery> seconds. If set, limit cannot be empty. */
		limitEvery?: number;
		/** Don't notify me more than <limit> times every <limitEvery> seconds. If set, limitEvery cannot be empty. */
		limit?: number;
		/** List of tag rules the notification rule attempts to match. */
		tagRules?: Array<InfluxdbTagRuleInput>;
		/** An optional description of the notification rule. */
		description?: string;
		/** List of status rules the notification rule attempts to match. */
		statusRules: Array<InfluxdbStatusRuleInput>;
		labels?: InfluxdbLabelsInput;
		type: 'slack' | 'smtp' | 'pagerduty' | 'http' | 'telegram';
		channel?: string;
		messageTemplate?: string;
		subjectTemplate?: string;
		bodyTemplate?: string;
		to?: string;
		url?: string;
		/** Parse mode of the message text per https://core.telegram.org/bots/api#formatting-options. Defaults to "MarkdownV2". */
		parseMode?: 'MarkdownV2' | 'HTML' | 'Markdown';
		/** Disables preview of web links in the sent messages when "true". Defaults to "false". */
		disableWebPagePreview?: boolean;
	};
	'notificationRules.update': {
		/** The notification rule ID. */
		ruleID: string;
		name?: string;
		description?: string;
		status?: 'active' | 'inactive';
	};
	'organizations.create': {
		/** The name of the organization. */
		name: string;
		/** The description of the organization. */
		description?: string;
	};
	'organizations.delete': {
		/** The ID of the organization to delete. */
		orgID: string;
	};
	'organizations.get': {
		/** The ID of the organization to retrieve. */
		orgID: string;
	};
	'organizations.getLimits': {
		/** The ID of the organization. */
		orgID: string;
	};
	'organizations.getUsage': {
		/** The ID of the organization. */
		orgID: string;
		/** Earliest time to include in results. For more information about timestamps, see [Manipulate timestamps with Flux]({{% INFLUXDB_DOCS_URL %}}/query-data/flux/manipulate-timestamps/). */
		start: number;
		/** Latest time to include in results. For more information about timestamps, see [Manipulate timestamps with Flux]({{% INFLUXDB_DOCS_URL %}}/query-data/flux/manipulate-timestamps/). */
		stop?: number;
		/** return raw usage data */
		raw?: boolean;
	};
	'organizations.list': {
		/** The offset for pagination. The number of records to skip. For more information about pagination parameters, see [Pagination]({{% INFLUXDB_DOCS_URL %}}/api/#tag/Pagination). */
		offset?: number;
		/** Limits the number of records returned. Default is `20`. */
		limit?: number;
		descending?: boolean;
		/** An organization name. Only returns the specified organization. */
		org?: string;
		/** An organization ID. Only returns the specified organization. */
		orgID?: string;
		/** A user ID. Only returns organizations where the specified user is a member or owner. */
		userID?: string;
	};
	'organizations.members.add': {
		/** The ID of the organization. */
		orgID: string;
		/** The ID of the user to add to the resource. */
		id: string;
		/** The name of the user to add to the resource. */
		name?: string;
	};
	'organizations.members.delete': {
		/** The ID of the user to remove. */
		userID: string;
		/** The ID of the organization to remove a user from. */
		orgID: string;
	};
	'organizations.members.list': {
		/** The ID of the organization to retrieve users for. */
		orgID: string;
	};
	'organizations.owners.add': {
		/** The ID of the organization that you want to add an owner for. */
		orgID: string;
		/** The ID of the user to add to the resource. */
		id: string;
		/** The name of the user to add to the resource. */
		name?: string;
	};
	'organizations.owners.delete': {
		/** The ID of the user to remove. */
		userID: string;
		/** The ID of the organization to remove an owner from. */
		orgID: string;
	};
	'organizations.owners.list': {
		/** The ID of the organization to list owners for. */
		orgID: string;
	};
	'organizations.secrets.delete': {
		/** The organization ID. */
		orgID: string;
		/** The secret ID. */
		secretID: string;
	};
	'organizations.secrets.list': {
		/** The organization ID. */
		orgID: string;
	};
	'organizations.secrets.update': {
		/** The organization ID. */
		orgID: string;
		data: InfluxdbSecretsInput;
	};
	'organizations.update': {
		/** The ID of the organization to update. */
		orgID: string;
		/** The name of the organization. */
		name?: string;
		/** The description of the organization. */
		description?: string;
	};
	'points.deleteMany': {
		/** An organization name or ID. #### InfluxDB Cloud - Doesn't use the `org` parameter or `orgID` parameter. - Deletes data from the bucket in the organization associated with the authorization (API token). #### InfluxDB OSS - Requires either the `org` parameter or the `orgID` parameter. - Deletes… */
		org?: string;
		/** A bucket name or ID. Specifies the bucket to delete data from. If you pass both `bucket` and `bucketID`, `bucketID` takes precedence. */
		bucket?: string;
		/** An organization ID. #### InfluxDB Cloud - Doesn't use the `org` parameter or `orgID` parameter. - Deletes data from the bucket in the organization associated with the authorization (API token). #### InfluxDB OSS - Requires either the `org` parameter or the `orgID` parameter. - Deletes data from… */
		orgID?: string;
		/** A bucket ID. Specifies the bucket to delete data from. If you pass both `bucket` and `bucketID`, `bucketID` takes precedence. */
		bucketID?: string;
		/** A timestamp ([RFC3339 date/time format]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#rfc3339-timestamp)). The earliest time to delete from. */
		start: string;
		/** A timestamp ([RFC3339 date/time format]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#rfc3339-timestamp)). The latest time to delete from. */
		stop: string;
		/** An expression in [delete predicate syntax]({{% INFLUXDB_DOCS_URL %}}/reference/syntax/delete-predicate/). */
		predicate?: string;
	};
	'points.write': {
		/** The compression applied to the line protocol in the request payload. To send a GZIP payload, pass `Content-Encoding: gzip` header. */
		contentEncoding?: 'gzip' | 'identity';
		/** An organization name or ID. #### InfluxDB Cloud - Doesn't use the `org` parameter or `orgID` parameter. - Writes data to the bucket in the organization associated with the authorization (API token). #### InfluxDB OSS - Requires either the `org` parameter or the `orgID` parameter. - If you pass… */
		org?: string;
		/** An organization ID. #### InfluxDB Cloud - Doesn't use the `org` parameter or `orgID` parameter. - Writes data to the bucket in the organization associated with the authorization (API token). #### InfluxDB OSS - Requires either the `org` parameter or the `orgID` parameter. - If you pass both… */
		orgID?: string;
		/** A bucket name or ID. InfluxDB writes all points in the batch to the specified bucket. */
		bucket: string;
		/** The precision for unix timestamps in the line protocol batch. */
		precision?: InfluxdbWritePrecisionInput;
		lineProtocol: string;
	};
	'profile.get': Record<string, never>;
	'query.analyze': {
		extern?: InfluxdbFileInput;
		/** The query script to execute. */
		query: string;
		/** The type of query. Must be "flux". */
		type?: 'flux';
		/** Key-value pairs passed as parameters during query execution. To use parameters in your query, pass a _`query`_ with `params` references (in dot notation)--for example: ```json query: "from(bucket: params.mybucket)\ |> range(start: params.rangeStart) |> limit(n:1)" ``` and pass _`params`_ with… */
		params?: Record<string, InfluxdbJsonValue>;
		dialect?: InfluxdbDialectInput;
		/** Specifies the time that should be reported as `now` in the query. Default is the server `now` time. */
		now?: string;
	};
	'query.getAst': {
		/** The Flux query script to be analyzed. */
		query: string;
	};
	'query.run': {
		/** An organization name or ID. #### InfluxDB Cloud - Doesn't use the `org` parameter or `orgID` parameter. - Queries the bucket in the organization associated with the authorization (API token). #### InfluxDB OSS - Requires either the `org` parameter or `orgID` parameter. - Queries the bucket in… */
		org?: string;
		/** An organization ID. #### InfluxDB Cloud - Doesn't use the `org` parameter or `orgID` parameter. - Queries the bucket in the organization associated with the authorization (API token). #### InfluxDB OSS - Requires either the `org` parameter or `orgID` parameter. - Queries the bucket in the… */
		orgID?: string;
		extern?: InfluxdbFileInput;
		/** The query script to execute. */
		query: string;
		/** The type of query. Must be "flux". */
		type?: 'flux';
		/** Key-value pairs passed as parameters during query execution. To use parameters in your query, pass a _`query`_ with `params` references (in dot notation)--for example: ```json query: "from(bucket: params.mybucket)\ |> range(start: params.rangeStart) |> limit(n:1)" ``` and pass _`params`_ with… */
		params?: Record<string, InfluxdbJsonValue>;
		dialect?: InfluxdbDialectInput;
		/** Specifies the time that should be reported as `now` in the query. Default is the server `now` time. */
		now?: string;
	};
	'query.suggestions.get': {
		/** A [Flux function](https://docs.influxdata.com/flux/v0.x/stdlib/all-functions/) name. */
		name: string;
	};
	'query.suggestions.list': Record<string, never>;
	'remotes.create': {
		name: string;
		description?: string;
		orgID: string;
		remoteURL: string;
		remoteAPIToken: string;
		remoteOrgID?: string;
		allowInsecureTLS: boolean;
	};
	'remotes.delete': {
		remoteID: string;
	};
	'remotes.get': {
		remoteID: string;
	};
	'remotes.list': {
		/** The organization ID. */
		orgID: string;
		name?: string;
		remoteURL?: string;
	};
	'remotes.update': {
		remoteID: string;
		name?: string;
		description?: string;
		remoteURL?: string;
		remoteAPIToken?: string;
		remoteOrgID?: string;
		allowInsecureTLS?: boolean;
	};
	'replications.create': {
		/** If true, validate the replication, but don't save it. */
		validate?: boolean;
		name: string;
		description?: string;
		orgID: string;
		remoteID: string;
		localBucketID: string;
		remoteBucketID?: string;
		remoteBucketName?: string;
		maxQueueSizeBytes: number;
		dropNonRetryableData?: boolean;
		maxAgeSeconds: number;
	};
	'replications.delete': {
		replicationID: string;
	};
	'replications.get': {
		replicationID: string;
	};
	'replications.list': {
		/** The organization ID. */
		orgID: string;
		name?: string;
		remoteID?: string;
		localBucketID?: string;
	};
	'replications.update': {
		replicationID: string;
		/** If true, validate the updated information, but don't save it. */
		validate?: boolean;
		name?: string;
		description?: string;
		remoteID?: string;
		remoteBucketID?: string;
		remoteBucketName?: string;
		maxQueueSizeBytes?: number;
		dropNonRetryableData?: boolean;
		maxAgeSeconds?: number;
	};
	'replications.validate': {
		replicationID: string;
	};
	'resources.list': Record<string, never>;
	'restores.restoreBucketMetadata': {
		organizationID: string;
		organizationName: string;
		bucketID: string;
		bucketName: string;
		description?: string;
		defaultRetentionPolicy: string;
		retentionPolicies: InfluxdbRetentionPolicyManifestsInput;
	};
	'restores.restoreKv': {
		/** The value tells InfluxDB what compression is applied to the line protocol in the request payload. To make an API request with a GZIP payload, send `Content-Encoding: gzip` as a request header. */
		contentEncoding?: 'gzip' | 'identity';
		/** Full KV snapshot. */
		file: FileInput;
	};
	'restores.restoreShard': {
		/** The value tells InfluxDB what compression is applied to the line protocol in the request payload. To make an API request with a GZIP payload, send `Content-Encoding: gzip` as a request header. */
		contentEncoding?: 'gzip' | 'identity';
		/** The shard ID. */
		shardID: string;
		/** TSM snapshot. */
		file: FileInput;
	};
	'restores.restoreSql': {
		/** The value tells InfluxDB what compression is applied to the line protocol in the request payload. To make an API request with a GZIP payload, send `Content-Encoding: gzip` as a request header. */
		contentEncoding?: 'gzip' | 'identity';
		/** Full SQL snapshot. */
		file: FileInput;
	};
	'retentionMappings.create': {
		/** An organization name. Identifies the [organization]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#organization) that owns the mapping. */
		org?: string;
		/** An organization ID. Identifies the [organization]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#organization) that owns the mapping. */
		orgID?: string;
		/** A bucket ID. Identifies the bucket used as the target for the translation. */
		bucketID: string;
		/** A database name. Identifies the InfluxDB v1 database. */
		database: string;
		/** A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name. Identifies the InfluxDB v1 retention policy mapping. */
		retention_policy: string;
		/** Set to `true` to use this DBRP mapping as the default retention policy for the database (specified by the `database` property's value). */
		default?: boolean;
	};
	'retentionMappings.delete': {
		/** An organization ID. Specifies the organization that owns the DBRP mapping. */
		orgID?: string;
		/** An organization name. Specifies the organization that owns the DBRP mapping. */
		org?: string;
		/** A DBRP mapping ID. Only returns the specified DBRP mapping. */
		dbrpID: string;
	};
	'retentionMappings.get': {
		/** An organization ID. Specifies the organization that owns the DBRP mapping. */
		orgID?: string;
		/** An organization name. Specifies the organization that owns the DBRP mapping. */
		org?: string;
		/** A DBRP mapping ID. Specifies the DBRP mapping. */
		dbrpID: string;
	};
	'retentionMappings.list': {
		/** An organization ID. Only returns DBRP mappings for the specified organization. */
		orgID?: string;
		/** An organization name. Only returns DBRP mappings for the specified organization. */
		org?: string;
		/** A DBPR mapping ID. Only returns the specified DBRP mapping. */
		id?: string;
		/** A bucket ID. Only returns DBRP mappings that belong to the specified bucket. */
		bucketID?: string;
		/** Specifies filtering on default */
		default?: boolean;
		/** A database. Only returns DBRP mappings that belong to the 1.x database. */
		db?: string;
		/** A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp). Specifies the 1.x retention policy to filter on. */
		rp?: string;
	};
	'retentionMappings.update': {
		/** An organization ID. Specifies the organization that owns the DBRP mapping. */
		orgID?: string;
		/** An organization name. Specifies the organization that owns the DBRP mapping. */
		org?: string;
		/** A DBRP mapping ID. Specifies the DBRP mapping. */
		dbrpID: string;
		/** A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name. Identifies the InfluxDB v1 retention policy mapping. */
		retention_policy?: string;
		/** Set to `true` to use this DBRP mapping as the default retention policy for the database (specified by the `database` property's value). To remove the default mapping, set to `false`. */
		default?: boolean;
	};
	'scrapers.create': {
		/** The name of the scraper target. */
		name?: string;
		/** The type of the metrics to be parsed. */
		type?: 'prometheus';
		/** The URL of the metrics endpoint. */
		url?: string;
		/** The organization ID. */
		orgID?: string;
		/** The ID of the bucket to write to. */
		bucketID?: string;
		/** Skip TLS verification on endpoint. */
		allowInsecure?: boolean;
	};
	'scrapers.delete': {
		/** The identifier of the scraper target. */
		scraperTargetID: string;
	};
	'scrapers.get': {
		/** The identifier of the scraper target. */
		scraperTargetID: string;
	};
	'scrapers.labels.add': {
		/** The scraper target ID. */
		scraperTargetID: string;
		/** A label ID. Specifies the label to attach. */
		labelID: string;
	};
	'scrapers.labels.delete': {
		/** The scraper target ID. */
		scraperTargetID: string;
		/** The label ID. */
		labelID: string;
	};
	'scrapers.labels.list': {
		/** The scraper target ID. */
		scraperTargetID: string;
	};
	'scrapers.list': {
		/** Specifies the name of the scraper target. */
		name?: string;
		/** List of scraper target IDs to return. If both `id` and `owner` are specified, only `id` is used. */
		id?: Array<string>;
		/** Specifies the organization ID of the scraper target. */
		orgID?: string;
		/** Specifies the organization name of the scraper target. */
		org?: string;
	};
	'scrapers.members.add': {
		/** The scraper target ID. */
		scraperTargetID: string;
		/** The ID of the user to add to the resource. */
		id: string;
		/** The name of the user to add to the resource. */
		name?: string;
	};
	'scrapers.members.delete': {
		/** The ID of member to remove. */
		userID: string;
		/** The scraper target ID. */
		scraperTargetID: string;
	};
	'scrapers.members.list': {
		/** The scraper target ID. */
		scraperTargetID: string;
	};
	'scrapers.owners.add': {
		/** The scraper target ID. */
		scraperTargetID: string;
		/** The ID of the user to add to the resource. */
		id: string;
		/** The name of the user to add to the resource. */
		name?: string;
	};
	'scrapers.owners.delete': {
		/** The ID of owner to remove. */
		userID: string;
		/** The scraper target ID. */
		scraperTargetID: string;
	};
	'scrapers.owners.list': {
		/** The scraper target ID. */
		scraperTargetID: string;
	};
	'scrapers.update': {
		/** The identifier of the scraper target. */
		scraperTargetID: string;
		/** The name of the scraper target. */
		name?: string;
		/** The type of the metrics to be parsed. */
		type?: 'prometheus';
		/** The URL of the metrics endpoint. */
		url?: string;
		/** The organization ID. */
		orgID?: string;
		/** The ID of the bucket to write to. */
		bucketID?: string;
		/** Skip TLS verification on endpoint. */
		allowInsecure?: boolean;
	};
	'server.getConfig': Record<string, never>;
	'server.getHealth': Record<string, never>;
	'server.getMetrics': Record<string, never>;
	'server.getReadiness': Record<string, never>;
	'server.getSetupStatus': Record<string, never>;
	'server.listRoutes': Record<string, never>;
	'server.ping': Record<string, never>;
	'sources.buckets.list': {
		/** The source ID. */
		sourceID: string;
		/** The name of the organization. */
		org?: string;
	};
	'sources.create': {
		links?: {
			self?: string;
			query?: string;
			health?: string;
			buckets?: string;
		};
		id?: string;
		orgID?: string;
		default?: boolean;
		name?: string;
		type?: 'v1' | 'v2' | 'self';
		url?: string;
		insecureSkipVerify?: boolean;
		telegraf?: string;
		token?: string;
		username?: string;
		password?: string;
		sharedSecret?: string;
		metaUrl?: string;
		defaultRP?: string;
	};
	'sources.delete': {
		/** The source ID. */
		sourceID: string;
	};
	'sources.get': {
		/** The source ID. */
		sourceID: string;
	};
	'sources.getHealth': {
		/** The source ID. */
		sourceID: string;
	};
	'sources.list': {
		/** The name of the organization. */
		org?: string;
	};
	'sources.update': {
		/** The source ID. */
		sourceID: string;
		links?: {
			self?: string;
			query?: string;
			health?: string;
			buckets?: string;
		};
		id?: string;
		orgID?: string;
		default?: boolean;
		name?: string;
		type?: 'v1' | 'v2' | 'self';
		url?: string;
		insecureSkipVerify?: boolean;
		telegraf?: string;
		token?: string;
		username?: string;
		password?: string;
		sharedSecret?: string;
		metaUrl?: string;
		defaultRP?: string;
	};
	'stacks.create': {
		orgID?: string;
		name?: string;
		description?: string;
		urls?: Array<string>;
	};
	'stacks.delete': {
		/** The identifier of the stack. */
		stack_id: string;
		/** The identifier of the organization. */
		orgID: string;
	};
	'stacks.get': {
		/** The identifier of the stack. */
		stack_id: string;
	};
	'stacks.list': {
		/** An organization ID. Only returns stacks owned by the specified [organization]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#organization). #### InfluxDB Cloud - Doesn't require this parameter; InfluxDB only returns resources allowed by the API token. */
		orgID: string;
		/** A stack name. Finds stack `events` with this name and returns the stacks. Repeatable. To filter for more than one stack name, repeat this parameter with each name--for example: - `INFLUX_URL/api/v2/stacks?&orgID=INFLUX_ORG_ID&name=project-stack-0&name=project-stack-1` */
		name?: string;
		/** A stack ID. Only returns the specified stack. Repeatable. To filter for more than one stack ID, repeat this parameter with each ID--for example: - `INFLUX_URL/api/v2/stacks?&orgID=INFLUX_ORG_ID&stackID=09bd87cd33be3000&stackID=09bef35081fe3000` */
		stackID?: string;
	};
	'stacks.uninstall': {
		/** The identifier of the stack. */
		stack_id: string;
	};
	'stacks.update': {
		/** The identifier of the stack. */
		stack_id: string;
		name?: string | null;
		description?: string | null;
		templateURLs?: Array<string> | null;
		additionalResources?: Array<{
			resourceID: string;
			kind: string;
			templateMetaName?: string;
		}>;
	};
	'tasks.create': {
		/** The ID of the organization that owns this Task. */
		orgID?: string;
		/** The name of the organization that owns this Task. */
		org?: string;
		status?: InfluxdbTaskStatusTypeInput;
		/** The Flux script to run for this task. */
		flux: string;
		/** An optional description of the task. */
		description?: string;
	};
	'tasks.delete': {
		/** The ID of the task to delete. */
		taskID: string;
	};
	'tasks.get': {
		/** The ID of the task to retrieve. */
		taskID: string;
	};
	'tasks.labels.add': {
		/** The ID of the task to label. */
		taskID: string;
		/** A label ID. Specifies the label to attach. */
		labelID: string;
	};
	'tasks.labels.delete': {
		/** The ID of the task to delete the label from. */
		taskID: string;
		/** The ID of the label to delete. */
		labelID: string;
	};
	'tasks.labels.list': {
		/** The ID of the task to retrieve labels for. */
		taskID: string;
	};
	'tasks.list': {
		/** A [task]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#task) name. Only returns tasks with the specified name. Different tasks may have the same name. */
		name?: string;
		/** A [task]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#task) ID. Only returns tasks created after the specified task. */
		after?: string;
		/** A [user]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#user) ID. Only returns tasks owned by the specified user. */
		user?: string;
		/** An [organization]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#organization) name. Only returns tasks owned by the specified organization. */
		org?: string;
		/** An [organization]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#organization) ID. Only returns tasks owned by the specified organization. */
		orgID?: string;
		/** A [task]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#task) status. Only returns tasks that have the specified status (`active` or `inactive`). */
		status?: 'active' | 'inactive';
		/** The maximum number of [tasks]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#task) to return. Default is `100`. The minimum is `1` and the maximum is `500`. To reduce the payload size, combine _`type=basic`_ and _`limit`_ (see _Request samples_). For more information about the `basic` response,… */
		limit?: number;
		/** A [task]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#task) type (`basic` or `system`). Default is `system`. Specifies the level of detail for tasks in the response. The default (`system`) response contains all the metadata properties for tasks. To reduce the response size, pass `basic` to omit… */
		type?: 'basic' | 'system';
	};
	'tasks.logs.list': {
		/** The task ID. */
		taskID: string;
	};
	'tasks.runs.cancel': {
		/** The ID of the task to cancel. */
		taskID: string;
		/** The ID of the task run to cancel. */
		runID: string;
	};
	'tasks.runs.get': {
		/** The ID of the task to retrieve runs for. */
		taskID: string;
		/** The ID of the run to retrieve. */
		runID: string;
	};
	'tasks.runs.list': {
		/** The ID of the task to get runs for. Only returns runs for this task. */
		taskID: string;
		/** A task run ID. Only returns runs created after this run. */
		after?: string;
		/** Limits the number of task runs returned. Default is `100`. */
		limit?: number;
		/** A timestamp ([RFC3339 date/time format]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#rfc3339-timestamp)). Only returns runs scheduled after this time. */
		afterTime?: string;
		/** A timestamp ([RFC3339 date/time format]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#rfc3339-timestamp)). Only returns runs scheduled before this time. */
		beforeTime?: string;
	};
	'tasks.runs.listLogs': {
		/** The ID of the task to get logs for. */
		taskID: string;
		/** The ID of the run to get logs for. */
		runID: string;
	};
	'tasks.runs.retry': {
		/** A [task]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#task) ID. Specifies the task to retry. */
		taskID: string;
		/** A [task]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#task) run ID. Specifies the task run to retry. To find a task run ID, use the [`GET /api/v2/tasks/{taskID}/runs` endpoint](#operation/GetTasksIDRuns) to list task runs. */
		runID: string;
	};
	'tasks.runs.start': {
		taskID: string;
		/** The time [RFC3339 date/time format]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#rfc3339-timestamp) used for the run's `now` option. Default is the server _now_ time. */
		scheduledFor?: string | null;
	};
	'tasks.update': {
		/** The ID of the task to update. */
		taskID: string;
		status?: InfluxdbTaskStatusTypeInput;
		/** The Flux script that the task runs. */
		flux?: string;
		/** Update the 'name' option in the flux script. */
		name?: string;
		/** Update the 'every' option in the flux script. */
		every?: string;
		/** Update the 'cron' option in the flux script. */
		cron?: string;
		/** Update the 'offset' option in the flux script. */
		offset?: string;
		/** Update the description of the task. */
		description?: string;
	};
	'telegraf.create': {
		name?: string;
		description?: string;
		plugins?: Array<{
			type?: string;
			name?: string;
			alias?: string;
			description?: string;
			config?: string;
		}>;
		metadata?: {
			buckets?: Array<string>;
		};
		config?: string;
		orgID?: string;
	};
	'telegraf.delete': {
		/** The Telegraf configuration ID. */
		telegrafID: string;
	};
	'telegraf.get': {
		/** The Telegraf configuration ID. */
		telegrafID: string;
	};
	'telegraf.labels.add': {
		/** The Telegraf config ID. */
		telegrafID: string;
		/** A label ID. Specifies the label to attach. */
		labelID: string;
	};
	'telegraf.labels.delete': {
		/** The Telegraf config ID. */
		telegrafID: string;
		/** The label ID. */
		labelID: string;
	};
	'telegraf.labels.list': {
		/** The Telegraf config ID. */
		telegrafID: string;
	};
	'telegraf.list': {
		/** The organization ID the Telegraf config belongs to. */
		orgID?: string;
	};
	'telegraf.listPlugins': {
		/** The type of plugin desired. */
		type?: string;
	};
	'telegraf.members.add': {
		/** The Telegraf config ID. */
		telegrafID: string;
		/** The ID of the user to add to the resource. */
		id: string;
		/** The name of the user to add to the resource. */
		name?: string;
	};
	'telegraf.members.delete': {
		/** The ID of the member to remove. */
		userID: string;
		/** The Telegraf config ID. */
		telegrafID: string;
	};
	'telegraf.members.list': {
		/** The Telegraf config ID. */
		telegrafID: string;
	};
	'telegraf.owners.add': {
		/** The Telegraf configuration ID. */
		telegrafID: string;
		/** The ID of the user to add to the resource. */
		id: string;
		/** The name of the user to add to the resource. */
		name?: string;
	};
	'telegraf.owners.delete': {
		/** The ID of the owner to remove. */
		userID: string;
		/** The Telegraf config ID. */
		telegrafID: string;
	};
	'telegraf.owners.list': {
		/** The Telegraf configuration ID. */
		telegrafID: string;
	};
	'telegraf.replace': {
		/** The Telegraf config ID. */
		telegrafID: string;
		name?: string;
		description?: string;
		plugins?: Array<{
			type?: string;
			name?: string;
			alias?: string;
			description?: string;
			config?: string;
		}>;
		metadata?: {
			buckets?: Array<string>;
		};
		config?: string;
		orgID?: string;
	};
	'templates.apply': {
		/** Only applies a dry run of the templates passed in the request. - Validates the template and generates a resource diff and summary. - Doesn't install templates or make changes to the InfluxDB instance. */
		dryRun?: boolean;
		/** Organization ID. InfluxDB applies templates to this organization. The organization owns all resources created by the template. To find your organization, see how to [view organizations]({{% INFLUXDB_DOCS_URL %}}/organizations/view-orgs/). */
		orgID?: string;
		/** ID of the stack to update. To apply templates to an existing stack in the organization, use the `stackID` parameter. If you apply templates without providing a stack ID, InfluxDB initializes a new stack with all new resources. To find a stack ID, use the InfluxDB [`/api/v2/stacks` API… */
		stackID?: string;
		/** A template object to apply. A template object has a `contents` property with an array of InfluxDB resource configurations. Pass `template` to apply only one template object. If you use `template`, you can't use the `templates` parameter. If you want to apply multiple template objects, use… */
		template?: {
			contentType?: string;
			sources?: Array<string>;
			contents?: InfluxdbTemplateInput;
		};
		/** A list of template objects to apply. A template object has a `contents` property with an array of InfluxDB resource configurations. Use the `templates` parameter to apply multiple template objects. If you use `templates`, you can't use the `template` parameter. */
		templates?: Array<{
			contentType?: string;
			sources?: Array<string>;
			contents?: InfluxdbTemplateInput;
		}>;
		/** An object with key-value pairs that map to **environment references** in templates. Environment references in templates are `envRef` objects with an `envRef.key` property. To substitute a custom environment reference value when applying templates, pass `envRefs` with the `envRef.key` and the… */
		envRefs?: { [key: string]: string | number | boolean };
		/** An object with key-value pairs that map to **secrets** in queries. Queries may reference secrets stored in InfluxDB--for example, the following Flux script retrieves `POSTGRES_USERNAME` and `POSTGRES_PASSWORD` secrets and then uses them to connect to a PostgreSQL database: ```js import "sql"… */
		secrets?: { [key: string]: string };
		/** A list of URLs for template files. To apply a template manifest file located at a URL, pass `remotes` with an array that contains the URL. */
		remotes?: Array<{
			url: string;
			contentType?: string;
		}>;
		/** A list of `action` objects. Actions let you customize how InfluxDB applies templates in the request. You can use the following actions to prevent creating or updating resources: - A `skipKind` action skips template resources of a specified `kind`. - A `skipResource` action skips template… */
		actions?: Array<
			| {
					action?: 'skipKind';
					properties?: {
						kind: InfluxdbTemplateKindInput;
					};
			  }
			| {
					action?: 'skipResource';
					properties?: {
						kind: InfluxdbTemplateKindInput;
						resourceTemplateName: string;
					};
			  }
		>;
	};
	'templates.export': {
		stackID?: string;
		orgIDs?: Array<{
			orgID?: string;
			resourceFilters?: {
				byLabel?: Array<string>;
				byResourceKind?: Array<InfluxdbTemplateKindInput>;
			};
		}>;
		resources?:
			| Array<{
					id: string;
					kind: InfluxdbTemplateKindInput;
					/** if defined with id, name is used for resource exported by id. if defined independently, resources strictly matching name are exported */
					name?: string;
			  }>
			| Array<{
					kind: InfluxdbTemplateKindInput;
					name: string;
			  }>;
	};
	'users.create': {
		/** The user name. */
		name: string;
		/** If `inactive`, the user is inactive. Default is `active`. */
		status?: 'active' | 'inactive';
	};
	'users.delete': {
		/** A user ID. Specifies the [user]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#user) to delete. */
		userID: string;
	};
	'users.get': {
		/** A user ID. Retrieves the specified [user]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#user). */
		userID: string;
	};
	'users.list': {
		/** The offset for pagination. The number of records to skip. For more information about pagination parameters, see [Pagination]({{% INFLUXDB_DOCS_URL %}}/api/#tag/Pagination). */
		offset?: number;
		/** Limits the number of records returned. Default is `20`. */
		limit?: number;
		/** A resource ID to seek from. Returns records created after the specified record; results don't include the specified record. Use `after` instead of the `offset` parameter. For more information about pagination parameters, see [Pagination]({{% INFLUXDB_DOCS_URL %}}/api/#tag/Pagination). */
		after?: string;
		/** A user name. Only lists the specified [user]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#user). */
		name?: string;
		/** A user ID. Only lists the specified [user]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#user). */
		id?: string;
	};
	'users.resetPassword': {
		/** The ID of the user to set the password for. */
		userID: string;
		password: string;
	};
	'users.update': {
		/** A user ID. Specifies the [user]({{% INFLUXDB_DOCS_URL %}}/reference/glossary/#user) to update. */
		userID: string;
		/** The user name. */
		name: string;
		/** If `inactive`, the user is inactive. Default is `active`. */
		status?: 'active' | 'inactive';
	};
	'variables.create': {
		orgID: string;
		name: string;
		description?: string;
		selected?: Array<string>;
		labels?: InfluxdbLabelsInput;
		arguments: InfluxdbVariablePropertiesInput;
		createdAt?: string;
		updatedAt?: string;
	};
	'variables.delete': {
		/** The variable ID. */
		variableID: string;
	};
	'variables.get': {
		/** The variable ID. */
		variableID: string;
	};
	'variables.labels.add': {
		/** The variable ID. */
		variableID: string;
		/** A label ID. Specifies the label to attach. */
		labelID: string;
	};
	'variables.labels.delete': {
		/** The variable ID. */
		variableID: string;
		/** The label ID to delete. */
		labelID: string;
	};
	'variables.labels.list': {
		/** The variable ID. */
		variableID: string;
	};
	'variables.list': {
		/** The name of the organization. */
		org?: string;
		/** The organization ID. */
		orgID?: string;
	};
	'variables.replace': {
		/** The variable ID. */
		variableID: string;
		orgID: string;
		name: string;
		description?: string;
		selected?: Array<string>;
		labels?: InfluxdbLabelsInput;
		arguments: InfluxdbVariablePropertiesInput;
		createdAt?: string;
		updatedAt?: string;
	};
	'variables.update': {
		/** The variable ID. */
		variableID: string;
		orgID: string;
		name: string;
		description?: string;
		selected?: Array<string>;
		labels?: InfluxdbLabelsInput;
		arguments: InfluxdbVariablePropertiesInput;
		createdAt?: string;
		updatedAt?: string;
	};
};

export type InfluxdbOperationOutputs = {
	'authorizations.create': InfluxdbAuthorization;
	'authorizations.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'authorizations.get': InfluxdbAuthorization;
	'authorizations.list': InfluxdbAuthorizations;
	'authorizations.update': InfluxdbAuthorization;
	'backups.downloadMetadata': FileOutput;
	'backups.downloadShard': FileOutput;
	'buckets.create': InfluxdbBucket;
	'buckets.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'buckets.get': InfluxdbBucket;
	'buckets.labels.add': InfluxdbLabelResponse;
	'buckets.labels.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'buckets.labels.list': InfluxdbLabelsResponse;
	'buckets.list': InfluxdbBuckets;
	'buckets.measurements.create': InfluxdbCloudMeasurementSchema;
	'buckets.measurements.get': InfluxdbCloudMeasurementSchema;
	'buckets.measurements.list': InfluxdbCloudMeasurementSchemaList;
	'buckets.measurements.update': InfluxdbCloudMeasurementSchema;
	'buckets.members.add': InfluxdbResourceMember;
	'buckets.members.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'buckets.members.list': InfluxdbResourceMembers;
	'buckets.owners.add': InfluxdbResourceOwner;
	'buckets.owners.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'buckets.owners.list': InfluxdbResourceOwners;
	'buckets.update': InfluxdbBucket;
	'checks.create': InfluxdbCheck;
	'checks.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'checks.get': InfluxdbCheck;
	'checks.getQuery': InfluxdbFluxResponse;
	'checks.labels.add': InfluxdbLabelResponse;
	'checks.labels.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'checks.labels.list': InfluxdbLabelsResponse;
	'checks.list': InfluxdbChecks;
	'checks.replace': InfluxdbCheck;
	'checks.update': InfluxdbCheck;
	'dashboards.cells.create': InfluxdbCell;
	'dashboards.cells.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'dashboards.cells.getView': InfluxdbView;
	'dashboards.cells.replace': InfluxdbDashboard;
	'dashboards.cells.update': InfluxdbCell;
	'dashboards.cells.updateView': InfluxdbView;
	'dashboards.create': InfluxdbDashboard | InfluxdbDashboardWithViewProperties;
	'dashboards.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'dashboards.get': InfluxdbDashboard | InfluxdbDashboardWithViewProperties;
	'dashboards.labels.add': InfluxdbLabelResponse;
	'dashboards.labels.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'dashboards.labels.list': InfluxdbLabelsResponse;
	'dashboards.list': InfluxdbDashboards;
	'dashboards.members.add': InfluxdbResourceMember;
	'dashboards.members.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'dashboards.members.list': InfluxdbResourceMembers;
	'dashboards.owners.add': InfluxdbResourceOwner;
	'dashboards.owners.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'dashboards.owners.list': InfluxdbResourceOwners;
	'dashboards.update': InfluxdbDashboard;
	'labels.create': InfluxdbLabelResponse;
	'labels.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'labels.get': InfluxdbLabelResponse;
	'labels.list': InfluxdbLabelsResponse;
	'labels.update': InfluxdbLabelResponse;
	'notificationEndpoints.create': InfluxdbNotificationEndpoint;
	'notificationEndpoints.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'notificationEndpoints.get': InfluxdbNotificationEndpoint;
	'notificationEndpoints.labels.add': InfluxdbLabelResponse;
	'notificationEndpoints.labels.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'notificationEndpoints.labels.list': InfluxdbLabelsResponse;
	'notificationEndpoints.list': InfluxdbNotificationEndpoints;
	'notificationEndpoints.replace': InfluxdbNotificationEndpoint;
	'notificationEndpoints.update': InfluxdbNotificationEndpoint;
	'notificationRules.create': InfluxdbNotificationRule;
	'notificationRules.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'notificationRules.get': InfluxdbNotificationRule;
	'notificationRules.getQuery': InfluxdbFluxResponse;
	'notificationRules.labels.add': InfluxdbLabelResponse;
	'notificationRules.labels.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'notificationRules.labels.list': InfluxdbLabelsResponse;
	'notificationRules.list': InfluxdbNotificationRules;
	'notificationRules.replace': InfluxdbNotificationRule;
	'notificationRules.update': InfluxdbNotificationRule;
	'organizations.create': InfluxdbOrganization;
	'organizations.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.get': InfluxdbOrganization;
	'organizations.getLimits': {
		links?: InfluxdbCloudLinks | null;
		limits?: InfluxdbCloudLimit | null;
	};
	'organizations.getUsage': {
		/** The response body as text. */
		text: string;
		/** The content type InfluxDB answered with. */
		contentType: string | null;
	};
	'organizations.list': InfluxdbOrganizations;
	'organizations.members.add': InfluxdbResourceMember;
	'organizations.members.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.members.list': InfluxdbResourceMembers;
	'organizations.owners.add': InfluxdbResourceOwner;
	'organizations.owners.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.owners.list': InfluxdbResourceOwners;
	'organizations.secrets.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.secrets.list': InfluxdbSecretKeysResponse;
	'organizations.secrets.update': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.update': InfluxdbOrganization;
	'points.deleteMany': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'points.write': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'profile.get': InfluxdbUserResponse;
	'query.analyze': InfluxdbAnalyzeQueryResponse;
	'query.getAst': InfluxdbASTResponse;
	'query.run': {
		/** The response body as text. */
		text: string;
		/** The content type InfluxDB answered with. */
		contentType: string | null;
	};
	'query.suggestions.get': InfluxdbFluxSuggestion;
	'query.suggestions.list': InfluxdbFluxSuggestions;
	'remotes.create': InfluxdbRemoteConnection;
	'remotes.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'remotes.get': InfluxdbRemoteConnection;
	'remotes.list': InfluxdbRemoteConnections;
	'remotes.update': InfluxdbRemoteConnection;
	'replications.create':
		| InfluxdbReplication
		| {
				/** InfluxDB accepted the call; it answered with no body. */ success: true;
		  };
	'replications.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'replications.get': InfluxdbReplication;
	'replications.list': InfluxdbReplications;
	'replications.update':
		| InfluxdbReplication
		| {
				/** InfluxDB accepted the call; it answered with no body. */ success: true;
		  };
	'replications.validate': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'resources.list': Array<string>;
	'restores.restoreBucketMetadata': InfluxdbRestoredBucketMappings;
	'restores.restoreKv':
		| {
				/** token is the root token for the instance after restore (this is overwritten during the restore) */
				token?: string | null;
		  }
		| {
				/** InfluxDB accepted the call; it answered with no body. */ success: true;
		  };
	'restores.restoreShard': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'restores.restoreSql': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'retentionMappings.create': InfluxdbDBRP;
	'retentionMappings.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'retentionMappings.get': InfluxdbDBRPGet;
	'retentionMappings.list': InfluxdbDBRPs;
	'retentionMappings.update': InfluxdbDBRPGet;
	'scrapers.create': InfluxdbScraperTargetResponse;
	'scrapers.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'scrapers.get': InfluxdbScraperTargetResponse;
	'scrapers.labels.add': InfluxdbLabelResponse;
	'scrapers.labels.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'scrapers.labels.list': InfluxdbLabelsResponse;
	'scrapers.list': InfluxdbScraperTargetResponses;
	'scrapers.members.add': InfluxdbResourceMember;
	'scrapers.members.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'scrapers.members.list': InfluxdbResourceMembers;
	'scrapers.owners.add': InfluxdbResourceOwner;
	'scrapers.owners.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'scrapers.owners.list': InfluxdbResourceOwners;
	'scrapers.update': InfluxdbScraperTargetResponse;
	'server.getConfig': InfluxdbConfig;
	'server.getHealth': InfluxdbHealthCheck;
	'server.getMetrics': {
		/** The response body as text. */
		text: string;
		/** The content type InfluxDB answered with. */
		contentType: string | null;
	};
	'server.getReadiness': InfluxdbReady;
	'server.getSetupStatus': InfluxdbIsOnboarding;
	'server.listRoutes': InfluxdbRoutes;
	'server.ping': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'sources.buckets.list': InfluxdbBuckets;
	'sources.create': InfluxdbSource;
	'sources.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'sources.get': InfluxdbSource;
	'sources.getHealth': InfluxdbHealthCheck;
	'sources.list': InfluxdbSources;
	'sources.update': InfluxdbSource;
	'stacks.create': InfluxdbStack;
	'stacks.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'stacks.get': InfluxdbStack;
	'stacks.list': {
		stacks?: Array<InfluxdbStack> | null;
	};
	'stacks.uninstall': InfluxdbStack;
	'stacks.update': InfluxdbStack;
	'tasks.create': InfluxdbTask;
	'tasks.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.get': InfluxdbTask;
	'tasks.labels.add': InfluxdbLabelResponse;
	'tasks.labels.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.labels.list': InfluxdbLabelsResponse;
	'tasks.list': InfluxdbTasks;
	'tasks.logs.list': InfluxdbLogs;
	'tasks.runs.cancel': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.runs.get': InfluxdbRun;
	'tasks.runs.list': InfluxdbRuns;
	'tasks.runs.listLogs': InfluxdbLogs;
	'tasks.runs.retry': InfluxdbRun;
	'tasks.runs.start': InfluxdbRun;
	'tasks.update': InfluxdbTask;
	'telegraf.create': InfluxdbTelegraf;
	'telegraf.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'telegraf.get': InfluxdbTelegraf;
	'telegraf.labels.add': InfluxdbLabelResponse;
	'telegraf.labels.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'telegraf.labels.list': InfluxdbLabelsResponse;
	'telegraf.list': InfluxdbTelegrafs;
	'telegraf.listPlugins': InfluxdbTelegrafPlugins;
	'telegraf.members.add': InfluxdbResourceMember;
	'telegraf.members.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'telegraf.members.list': InfluxdbResourceMembers;
	'telegraf.owners.add': InfluxdbResourceOwner;
	'telegraf.owners.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'telegraf.owners.list': InfluxdbResourceOwners;
	'telegraf.replace': InfluxdbTelegraf;
	'templates.apply': InfluxdbTemplateSummary;
	'templates.export': InfluxdbTemplate;
	'users.create': InfluxdbUserResponse;
	'users.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': InfluxdbUserResponse;
	'users.list': InfluxdbUsers;
	'users.resetPassword': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'users.update': InfluxdbUserResponse;
	'variables.create': InfluxdbVariable;
	'variables.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'variables.get': InfluxdbVariable;
	'variables.labels.add': InfluxdbLabelResponse;
	'variables.labels.delete': {
		/** InfluxDB accepted the call; it answered with no body. */
		success: true;
	};
	'variables.labels.list': InfluxdbLabelsResponse;
	'variables.list': InfluxdbVariables;
	'variables.replace': InfluxdbVariable;
	'variables.update': InfluxdbVariable;
};
