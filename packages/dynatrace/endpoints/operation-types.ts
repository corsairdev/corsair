// Generated from Dynatrace's OpenAPI spec (https://docs.dynatrace.com/docs/dynatrace-api/environment-api,
// fetched 2026-12-08); dynatrace-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type DynatraceJsonValue =
	| null
	| boolean
	| number
	| string
	| DynatraceJsonValue[]
	| { [key: string]: DynatraceJsonValue | undefined };

export const DYNATRACE_OPERATION_IDS = [
	'entities.createCustom',
	'entities.get',
	'entities.list',
	'entityTypes.get',
	'entityTypes.list',
	'eventProperties.get',
	'eventProperties.list',
	'eventTypes.get',
	'eventTypes.list',
	'events.get',
	'events.ingest',
	'events.list',
	'logs.aggregate',
	'logs.export',
	'logs.ingest',
	'logs.search',
	'metrics.delete',
	'metrics.deleteMany',
	'metrics.get',
	'metrics.ingest',
	'metrics.list',
	'metrics.query',
	'networkZones.delete',
	'networkZones.get',
	'networkZones.getSettings',
	'networkZones.list',
	'networkZones.replace',
	'networkZones.updateSettings',
	'problems.close',
	'problems.comments.create',
	'problems.comments.delete',
	'problems.comments.get',
	'problems.comments.list',
	'problems.comments.replace',
	'problems.get',
	'problems.list',
	'settings.listEffectiveValues',
	'settings.objects.create',
	'settings.objects.delete',
	'settings.objects.get',
	'settings.objects.list',
	'settings.objects.replace',
	'settings.schemas.get',
	'settings.schemas.list',
	'tags.create',
	'tags.deleteMany',
	'tags.list',
] as const;

export type DynatraceOperationId = (typeof DYNATRACE_OPERATION_IDS)[number];

export type DynatraceCustomTagsPostTagsAddEntityTagInput = {
	/** The key of the custom tag to be added to monitored entities. */
	key: string;
	/** The value of the custom tag to be added to monitored entities. May be null */
	value?: string;
};

export type DynatraceSettingsObjectsPostObjectSettingsObjectCreateInput = {
	/** External identifier for the object being created */
	externalId?: string;
	/** The position of the new object. The new object will be added after the specified one. If null (or unset), the new object will be placed in the last position. If set to an empty string, the new object will be placed in the first position. Only applicable for objects based on schemas with ordered… */
	insertAfter?: string;
	/** The ID of the settings object that should be replaced. Only applicable if an external identifier is provided. */
	objectId?: string;
	/** The schema on which the object is based. */
	schemaId: string;
	/** The version of the schema on which the object is based. */
	schemaVersion?: string;
	/** The scope that the object targets. For more details, please see Dynatrace Documentation﻿. */
	scope: string;
	/** The value of the setting. It defines the actual values of settings' parameters. The actual content depends on the object's schema. */
	value: DynatraceJsonValue;
};

export type DynatraceCustomTagsDelTagsDeletedEntityTags = {
	/** The number of monitored entities where the tag has been deleted. */
	matchedEntitiesCount?: number | null;
};

export type DynatraceCustomTagsGetTagsCustomEntityTags = {
	/** A list of custom tags. */
	tags?: Array<DynatraceCustomTagsGetTagsMETag> | null;
	/** The total number of tags in the response. */
	totalCount?: number | null;
};

export type DynatraceCustomTagsGetTagsMETag = {
	/** The origin of the tag, such as AWS or Cloud Foundry. Custom tags use the CONTEXTLESS value. */
	context?: string | null;
	/** The key of the tag. */
	key?: string | null;
	/** The string representation of the tag. */
	stringRepresentation?: string | null;
	/** The value of the tag. */
	value?: string | null;
};

export type DynatraceCustomTagsPostTagsAddedEntityTags = {
	/** A list of added custom tags. */
	appliedTags?: Array<DynatraceCustomTagsPostTagsMETag> | null;
	/** The number of monitored entities where the tags have been added. */
	matchedEntitiesCount?: number | null;
};

export type DynatraceCustomTagsPostTagsMETag = {
	/** The origin of the tag, such as AWS or Cloud Foundry. Custom tags use the CONTEXTLESS value. */
	context?: string | null;
	/** The key of the tag. */
	key?: string | null;
	/** The string representation of the tag. */
	stringRepresentation?: string | null;
	/** The value of the tag. */
	value?: string | null;
};

export type DynatraceEntityV2GetAllEntityTypesEntityType = {
	/** The dimension key used within metrics for this monitored entity. */
	dimensionKey?: string | null;
	/** The display name of the monitored entity. */
	displayName?: string | null;
	/** Indicates whether the entity creation limit for this type has been exceeded. When true, Dynatrace automatically triggers a cleanup process for this entity type. New entities will still be created, and no action is required. This applies only for builtin-types. For generic types creation and… */
	entityLimitExceeded?: boolean | null;
	/** A list of possible relationships where the monitored entity type occupies the FROM position */
	fromRelationships?: Array<DynatraceEntityV2GetAllEntityTypesToPosition> | null;
	/** The placeholder for the list of management zones of an actual entity. */
	managementZones?: string | null;
	/** A list of additional properties of the monitored entity type. */
	properties?: Array<DynatraceEntityV2GetAllEntityTypesEntityTypePropertyDto> | null;
	/** The placeholder for the list of tags of an actual entity. */
	tags?: string | null;
	/** A list of possible relationships where the monitored entity type occupies the TO position. */
	toRelationships?: Array<DynatraceEntityV2GetAllEntityTypesFromPosition> | null;
	/** The type of the monitored entity. */
	type?: string | null;
};

export type DynatraceEntityV2GetAllEntityTypesEntityTypeList = {
	/** The cursor for the next page of results. Has the value of null on the last page. Use it in the nextPageKey query parameter to obtain subsequent pages of the result. */
	nextPageKey?: string | null;
	/** The number of entries per page. */
	pageSize?: number | null;
	/** The total number of entries in the result. */
	totalCount?: number | null;
	/** The list of meta information for all available entity-types */
	types?: Array<DynatraceEntityV2GetAllEntityTypesEntityType> | null;
};

export type DynatraceEntityV2GetAllEntityTypesEntityTypePropertyDto = {
	/** The display-name of the property. */
	displayName?: string | null;
	/** The ID of the property. */
	id?: string | null;
	/** The type of the property. */
	type?: string | null;
};

export type DynatraceEntityV2GetAllEntityTypesFromPosition = {
	/** A list of monitored entity types that can occupy the FROM position. */
	fromTypes?: Array<string> | null;
	/** The ID of the relationship. */
	id?: string | null;
};

export type DynatraceEntityV2GetAllEntityTypesToPosition = {
	/** The ID of the relationship. */
	id?: string | null;
	/** A list of monitored entity types that can occupy the TO position. */
	toTypes?: Array<string> | null;
};

export type DynatraceEntityV2GetEntitiesListEnrichedManagementZoneDto = {
	/** The ID of the management zone. */
	id?: string | null;
	/** The name of the management zone. */
	name?: string | null;
	/** The path to the settings object in the Settings API. */
	sourceSetting?: string | null;
};

export type DynatraceEntityV2GetEntitiesListEnrichedTagDto = {
	/** The origin of the tag, such as AWS or Cloud Foundry. Custom tags use the CONTEXTLESS value. */
	context?: string | null;
	/** The key of the tag. */
	key?: string | null;
	/** The source where the tag comes from. Possible values are: Auto tagsEnvironment tagsUser provided tags */
	source?: string | null;
	/** The path to the settings object in the Settings API. Only available for tags with the Auto tags source. */
	sourceSetting?: string | null;
	/** The string representation of the tag. */
	stringRepresentation?: string | null;
	/** The value of the tag. */
	value?: string | null;
};

export type DynatraceEntityV2GetEntitiesListEntitiesList = {
	/** A list of monitored entities. */
	entities?: Array<DynatraceEntityV2GetEntitiesListEntity> | null;
	/** The cursor for the next page of results. Has the value of null on the last page. Use it in the nextPageKey query parameter to obtain subsequent pages of the result. */
	nextPageKey?: string | null;
	/** The number of entries per page. */
	pageSize?: number | null;
	/** The total number of entries in the result. */
	totalCount?: number | null;
};

export type DynatraceEntityV2GetEntitiesListEntity = {
	/** The name of the entity, displayed in the UI. */
	displayName?: string | null;
	/** The ID of the entity. */
	entityId?: string | null;
	/** The timestamp at which the entity was first seen, in UTC milliseconds. */
	firstSeenTms?: number | null;
	/** A list of relationships where the entity occupies the FROM position. */
	fromRelationships?: Record<string, DynatraceJsonValue> | null;
	/** The icon of a monitored entity. */
	icon?: DynatraceEntityV2GetEntitiesListEntityIcon | null;
	/** The timestamp at which the entity was last seen, in UTC milliseconds. */
	lastSeenTms?: number | null;
	/** A set of management zones to which the entity belongs. */
	managementZones?: Array<DynatraceEntityV2GetEntitiesListEnrichedManagementZoneDto> | null;
	/** A list of additional properties of the entity. */
	properties?: Record<string, DynatraceJsonValue> | null;
	/** A set of tags assigned to the entity. */
	tags?: Array<DynatraceEntityV2GetEntitiesListEnrichedTagDto> | null;
	/** A list of relationships where the entity occupies the TO position. */
	toRelationships?: Record<string, DynatraceJsonValue> | null;
	/** The type of the entity. */
	type?: string | null;
};

export type DynatraceEntityV2GetEntitiesListEntityIcon = {
	/** The user-defined icon of the entity. Specify the barista﻿ ID of the icon or a URL of your own icon. */
	customIconPath?: string | null;
	/** The primary icon of the entity. Specified by the barista﻿ ID of the icon. */
	primaryIconType?: string | null;
	/** The secondary icon of the entity. Specified by the barista﻿ ID of the icon. */
	secondaryIconType?: string | null;
};

export type DynatraceEntityV2GetEntityEnrichedManagementZoneDto = {
	/** The ID of the management zone. */
	id?: string | null;
	/** The name of the management zone. */
	name?: string | null;
	/** The path to the settings object in the Settings API. */
	sourceSetting?: string | null;
};

export type DynatraceEntityV2GetEntityEnrichedTagDto = {
	/** The origin of the tag, such as AWS or Cloud Foundry. Custom tags use the CONTEXTLESS value. */
	context?: string | null;
	/** The key of the tag. */
	key?: string | null;
	/** The source where the tag comes from. Possible values are: Auto tagsEnvironment tagsUser provided tags */
	source?: string | null;
	/** The path to the settings object in the Settings API. Only available for tags with the Auto tags source. */
	sourceSetting?: string | null;
	/** The string representation of the tag. */
	stringRepresentation?: string | null;
	/** The value of the tag. */
	value?: string | null;
};

export type DynatraceEntityV2GetEntityEntity = {
	/** The name of the entity, displayed in the UI. */
	displayName?: string | null;
	/** The ID of the entity. */
	entityId?: string | null;
	/** The timestamp at which the entity was first seen, in UTC milliseconds. */
	firstSeenTms?: number | null;
	/** A list of relationships where the entity occupies the FROM position. */
	fromRelationships?: Record<string, DynatraceJsonValue> | null;
	/** The icon of a monitored entity. */
	icon?: DynatraceEntityV2GetEntityEntityIcon | null;
	/** The timestamp at which the entity was last seen, in UTC milliseconds. */
	lastSeenTms?: number | null;
	/** A set of management zones to which the entity belongs. */
	managementZones?: Array<DynatraceEntityV2GetEntityEnrichedManagementZoneDto> | null;
	/** A list of additional properties of the entity. */
	properties?: Record<string, DynatraceJsonValue> | null;
	/** A set of tags assigned to the entity. */
	tags?: Array<DynatraceEntityV2GetEntityEnrichedTagDto> | null;
	/** A list of relationships where the entity occupies the TO position. */
	toRelationships?: Record<string, DynatraceJsonValue> | null;
	/** The type of the entity. */
	type?: string | null;
};

export type DynatraceEntityV2GetEntityEntityIcon = {
	/** The user-defined icon of the entity. Specify the barista﻿ ID of the icon or a URL of your own icon. */
	customIconPath?: string | null;
	/** The primary icon of the entity. Specified by the barista﻿ ID of the icon. */
	primaryIconType?: string | null;
	/** The secondary icon of the entity. Specified by the barista﻿ ID of the icon. */
	secondaryIconType?: string | null;
};

export type DynatraceEntityV2GetEntityTypeEntityType = {
	/** The dimension key used within metrics for this monitored entity. */
	dimensionKey?: string | null;
	/** The display name of the monitored entity. */
	displayName?: string | null;
	/** Indicates whether the entity creation limit for this type has been exceeded. When true, Dynatrace automatically triggers a cleanup process for this entity type. New entities will still be created, and no action is required. This applies only for builtin-types. For generic types creation and… */
	entityLimitExceeded?: boolean | null;
	/** A list of possible relationships where the monitored entity type occupies the FROM position */
	fromRelationships?: Array<DynatraceEntityV2GetEntityTypeToPosition> | null;
	/** The placeholder for the list of management zones of an actual entity. */
	managementZones?: string | null;
	/** A list of additional properties of the monitored entity type. */
	properties?: Array<DynatraceEntityV2GetEntityTypeEntityTypePropertyDto> | null;
	/** The placeholder for the list of tags of an actual entity. */
	tags?: string | null;
	/** A list of possible relationships where the monitored entity type occupies the TO position. */
	toRelationships?: Array<DynatraceEntityV2GetEntityTypeFromPosition> | null;
	/** The type of the monitored entity. */
	type?: string | null;
};

export type DynatraceEntityV2GetEntityTypeEntityTypePropertyDto = {
	/** The display-name of the property. */
	displayName?: string | null;
	/** The ID of the property. */
	id?: string | null;
	/** The type of the property. */
	type?: string | null;
};

export type DynatraceEntityV2GetEntityTypeFromPosition = {
	/** A list of monitored entity types that can occupy the FROM position. */
	fromTypes?: Array<string> | null;
	/** The ID of the relationship. */
	id?: string | null;
};

export type DynatraceEntityV2GetEntityTypeToPosition = {
	/** The ID of the relationship. */
	id?: string | null;
	/** A list of monitored entity types that can occupy the TO position. */
	toTypes?: Array<string> | null;
};

export type DynatraceEntityV2PostCustomDeviceCustomDeviceCreationResult = {
	/** The Dynatrace entity ID of the custom device. */
	entityId?: string | null;
	/** The Dynatrace entity ID of the custom device group. */
	groupId?: string | null;
};

export type DynatraceEventsV2GetEventEntityId = {
	/** The ID of the entity. */
	id?: string | null;
	/** The type of the entity. */
	type?: string | null;
};

export type DynatraceEventsV2GetEventEntityStub = {
	/** A short representation of a monitored entity. */
	entityId?: DynatraceEventsV2GetEventEntityId | null;
	/** The name of the entity. Not included in the response in case no entity with the relevant ID was found. */
	name?: string | null;
};

export type DynatraceEventsV2GetEventEvent = {
	/** The correlation ID of the event. */
	correlationId?: string | null;
	/** The timestamp when the event was closed, in UTC milliseconds. Has the value of null if the event is still active. */
	endTime?: number | null;
	/** A short representation of a monitored entity. */
	entityId?: DynatraceEventsV2GetEventEntityStub | null;
	/** A list of tags of the related entity. */
	entityTags?: Array<DynatraceEventsV2GetEventMETag> | null;
	/** The ID of the event. */
	eventId?: string | null;
	/** The type of the event. */
	eventType?: string | null;
	/** If true, the event happens frequently﻿. A frequent event doesn't raise a problem. */
	frequentEvent?: boolean | null;
	/** A list of all management zones that the event belongs to. */
	managementZones?: Array<DynatraceEventsV2GetEventManagementZone> | null;
	/** A list of event properties. */
	properties?: Array<DynatraceEventsV2GetEventEventProperty> | null;
	/** The timestamp when the event was raised, in UTC milliseconds. */
	startTime?: number | null;
	/** The status of the event.The element can hold these valuesCLOSEDOPEN */
	status?: string | null;
	/** The alerting status during a maintenance﻿: false: Alerting works as usual.true: Alerting is disabled. */
	suppressAlert?: boolean | null;
	/** The problem detection status during a maintenance﻿: false: Problem detection works as usual.true: Problem detection is disabled. */
	suppressProblem?: boolean | null;
	/** The title of the event. */
	title?: string | null;
	/** If true, the event happened while the monitored system was under maintenance. */
	underMaintenance?: boolean | null;
};

export type DynatraceEventsV2GetEventEventProperty = {
	/** The key of the event property. */
	key?: string | null;
	/** The value of the event property. */
	value?: string | null;
};

export type DynatraceEventsV2GetEventMETag = {
	/** The origin of the tag, such as AWS or Cloud Foundry. Custom tags use the CONTEXTLESS value. */
	context?: string | null;
	/** The key of the tag. */
	key?: string | null;
	/** The string representation of the tag. */
	stringRepresentation?: string | null;
	/** The value of the tag. */
	value?: string | null;
};

export type DynatraceEventsV2GetEventManagementZone = {
	/** The ID of the management zone. */
	id?: string | null;
	/** The name of the management zone. */
	name?: string | null;
};

export type DynatraceEventsV2GetEventPropertiesEventPropertiesList = {
	/** A list of event properties. */
	eventProperties?: Array<DynatraceEventsV2GetEventPropertiesEventPropertyDetails> | null;
	/** The cursor for the next page of results. Has the value of null on the last page. Use it in the nextPageKey query parameter to obtain subsequent pages of the result. */
	nextPageKey?: string | null;
	/** The number of entries per page. */
	pageSize?: number | null;
	/** The total number of entries in the result. */
	totalCount?: number | null;
};

export type DynatraceEventsV2GetEventPropertiesEventPropertyDetails = {
	/** A short description of the event property. */
	description?: string | null;
	/** The display name of the event property. */
	displayName?: string | null;
	/** The property can (true) or cannot (false) be used for filtering in the event selector. Usage in event selector: property.<key>("value-1", "value-2") */
	filterable?: boolean | null;
	/** The key of the event property. */
	key?: string | null;
	/** The property can (true) or cannot (false) be set during event ingestion. */
	writable?: boolean | null;
};

export type DynatraceEventsV2GetEventPropertyEventPropertyDetails = {
	/** A short description of the event property. */
	description?: string | null;
	/** The display name of the event property. */
	displayName?: string | null;
	/** The property can (true) or cannot (false) be used for filtering in the event selector. Usage in event selector: property.<key>("value-1", "value-2") */
	filterable?: boolean | null;
	/** The key of the event property. */
	key?: string | null;
	/** The property can (true) or cannot (false) be set during event ingestion. */
	writable?: boolean | null;
};

export type DynatraceEventsV2GetEventTypeEventType = {
	/** A short description of the event type. */
	description?: string | null;
	/** The display name of the event type. */
	displayName?: string | null;
	/** The severity level associated with the event type.The element can hold these valuesAVAILABILITYCUSTOM_ALERTERRORINFOMONITORING_UNAVAILABLEPERFORMANCERESOURCE_CONTENTION */
	severityLevel?: string | null;
	/** The event type. */
	type?: string | null;
};

export type DynatraceEventsV2GetEventTypesEventType = {
	/** A short description of the event type. */
	description?: string | null;
	/** The display name of the event type. */
	displayName?: string | null;
	/** The severity level associated with the event type.The element can hold these valuesAVAILABILITYCUSTOM_ALERTERRORINFOMONITORING_UNAVAILABLEPERFORMANCERESOURCE_CONTENTION */
	severityLevel?: string | null;
	/** The event type. */
	type?: string | null;
};

export type DynatraceEventsV2GetEventTypesEventTypeList = {
	/** A list of event types. */
	eventTypeInfos?: Array<DynatraceEventsV2GetEventTypesEventType> | null;
	/** The cursor for the next page of results. Has the value of null on the last page. Use it in the nextPageKey query parameter to obtain subsequent pages of the result. */
	nextPageKey?: string | null;
	/** The number of entries per page. */
	pageSize?: number | null;
	/** The total number of entries in the result. */
	totalCount?: number | null;
};

export type DynatraceEventsV2GetEventsEntityId = {
	/** The ID of the entity. */
	id?: string | null;
	/** The type of the entity. */
	type?: string | null;
};

export type DynatraceEventsV2GetEventsEntityStub = {
	/** A short representation of a monitored entity. */
	entityId?: DynatraceEventsV2GetEventsEntityId | null;
	/** The name of the entity. Not included in the response in case no entity with the relevant ID was found. */
	name?: string | null;
};

export type DynatraceEventsV2GetEventsEvent = {
	/** The correlation ID of the event. */
	correlationId?: string | null;
	/** The timestamp when the event was closed, in UTC milliseconds. Has the value of null if the event is still active. */
	endTime?: number | null;
	/** A short representation of a monitored entity. */
	entityId?: DynatraceEventsV2GetEventsEntityStub | null;
	/** A list of tags of the related entity. */
	entityTags?: Array<DynatraceEventsV2GetEventsMETag> | null;
	/** The ID of the event. */
	eventId?: string | null;
	/** The type of the event. */
	eventType?: string | null;
	/** If true, the event happens frequently﻿. A frequent event doesn't raise a problem. */
	frequentEvent?: boolean | null;
	/** A list of all management zones that the event belongs to. */
	managementZones?: Array<DynatraceEventsV2GetEventsManagementZone> | null;
	/** A list of event properties. */
	properties?: Array<DynatraceEventsV2GetEventsEventProperty> | null;
	/** The timestamp when the event was raised, in UTC milliseconds. */
	startTime?: number | null;
	/** The status of the event.The element can hold these valuesCLOSEDOPEN */
	status?: string | null;
	/** The alerting status during a maintenance﻿: false: Alerting works as usual.true: Alerting is disabled. */
	suppressAlert?: boolean | null;
	/** The problem detection status during a maintenance﻿: false: Problem detection works as usual.true: Problem detection is disabled. */
	suppressProblem?: boolean | null;
	/** The title of the event. */
	title?: string | null;
	/** If true, the event happened while the monitored system was under maintenance. */
	underMaintenance?: boolean | null;
};

export type DynatraceEventsV2GetEventsEventList = {
	/** A list of events. */
	events?: Array<DynatraceEventsV2GetEventsEvent> | null;
	/** The cursor for the next page of results. Has the value of null on the last page. Use it in the nextPageKey query parameter to obtain subsequent pages of the result. */
	nextPageKey?: string | null;
	/** The number of entries per page. */
	pageSize?: number | null;
	/** The total number of entries in the result. */
	totalCount?: number | null;
	/** A list of warnings. */
	warnings?: Array<string> | null;
};

export type DynatraceEventsV2GetEventsEventProperty = {
	/** The key of the event property. */
	key?: string | null;
	/** The value of the event property. */
	value?: string | null;
};

export type DynatraceEventsV2GetEventsMETag = {
	/** The origin of the tag, such as AWS or Cloud Foundry. Custom tags use the CONTEXTLESS value. */
	context?: string | null;
	/** The key of the tag. */
	key?: string | null;
	/** The string representation of the tag. */
	stringRepresentation?: string | null;
	/** The value of the tag. */
	value?: string | null;
};

export type DynatraceEventsV2GetEventsManagementZone = {
	/** The ID of the management zone. */
	id?: string | null;
	/** The name of the management zone. */
	name?: string | null;
};

export type DynatraceEventsV2PostEventEventIngestResult = {
	/** The correlation ID of the created event. */
	correlationId?: string | null;
	/** The status of the ingestion.The element can hold these valuesINVALID_ENTITY_TYPEINVALID_METADATAINVALID_TIMESTAMPSOK */
	status?: string | null;
};

export type DynatraceEventsV2PostEventEventIngestResults = {
	/** The result of each created event report. */
	eventIngestResults?: Array<DynatraceEventsV2PostEventEventIngestResult> | null;
	/** The number of created event reports. */
	reportCount?: number | null;
};

export type DynatraceLogMonitoringV2GetAggregateLogsAggregatedLog = {
	/** Aggregated log records. */
	aggregationResult?: Record<string, DynatraceJsonValue> | null;
	/** Optional warning messages. */
	warnings?: string | null;
};

export type DynatraceLogMonitoringV2GetExportLogsExportedLogRecordList = {
	/** The cursor for the next page of results. Has the value of null on the last page. Use it in the nextPageKey query parameter to obtain subsequent pages of the result. */
	nextPageKey?: string | null;
	/** The number of entries per page. */
	pageSize?: number | null;
	/** A list of retrieved log records. */
	results?: Array<DynatraceLogMonitoringV2GetExportLogsLogRecord> | null;
	/** The total number of entries in the result. */
	totalCount?: number | null;
	/** Optional warning messages. */
	warnings?: string | null;
};

export type DynatraceLogMonitoringV2GetExportLogsLogRecord = {
	/** Additional columns of the log record. */
	additionalColumns?: Record<string, DynatraceJsonValue> | null;
	/** The content of the log record. */
	content?: string | null;
	/** Type of event */
	eventType?: string | null;
	/** The log status (based on the log level).The element can hold these valuesERRORINFONONENOT_APPLICABLEWARN */
	status?: string | null;
	/** The timestamp of the log record, in UTC milliseconds. */
	timestamp?: number | null;
};

export type DynatraceLogMonitoringV2GetSearchLogsLogRecord = {
	/** Additional columns of the log record. */
	additionalColumns?: Record<string, DynatraceJsonValue> | null;
	/** The content of the log record. */
	content?: string | null;
	/** Type of event */
	eventType?: string | null;
	/** The log status (based on the log level).The element can hold these valuesERRORINFONONENOT_APPLICABLEWARN */
	status?: string | null;
	/** The timestamp of the log record, in UTC milliseconds. */
	timestamp?: number | null;
};

export type DynatraceLogMonitoringV2GetSearchLogsLogRecordsList = {
	/** The cursor for the next slice of log records. Always null on Log Management and Analytics, powered by Grail. */
	nextSliceKey?: string | null;
	/** A list of retrieved log records. */
	results?: Array<DynatraceLogMonitoringV2GetSearchLogsLogRecord> | null;
	/** The total number of records in a slice. */
	sliceSize?: number | null;
	/** Optional warning messages. */
	warnings?: string | null;
};

export type DynatraceLogMonitoringV2PostIngestLogsSuccess = {
	/** The HTTP status code */
	code?: number | null;
	/** Detailed message */
	message?: string | null;
};

export type DynatraceLogMonitoringV2PostIngestLogsSuccessEnvelope = {
	details?: DynatraceLogMonitoringV2PostIngestLogsSuccess | null;
};

export type DynatraceMetricV2GetAllMetricsMetricDefaultAggregation = {
	/** The percentile to be delivered. Valid values are between 0 and 100. Applicable only to the percentile aggregation type. */
	parameter?: number | null;
	/** The type of default aggregation.The element can hold these valuesautoavgcountmaxmedianminpercentilesumvalue */
	type?: string | null;
};

export type DynatraceMetricV2GetAllMetricsMetricDescriptor = {
	/** The list of allowed aggregations for this metric.The element can hold these valuesautoavgcountmaxmedianminpercentilesumvalue */
	aggregationTypes?: Array<string> | null;
	/** If truethe usage of metric is billable. Metric expressions﻿ don't return this field. */
	billable?: boolean | null;
	/** The timestamp of metric creation. Built-in metrics and metric expressions have the value of null. */
	created?: number | null;
	/** If true the usage of metric consumes Davis data units﻿. Deprecated and always false for Dynatrace Platform Subscription. Superseded by isBillable. Metric expressions﻿ don't return this field. */
	dduBillable?: boolean | null;
	/** The default aggregation of a metric. */
	defaultAggregation?: DynatraceMetricV2GetAllMetricsMetricDefaultAggregation | null;
	/** A short description of the metric. */
	description?: string | null;
	/** The cardinalities of MINT metric dimensions. */
	dimensionCardinalities?: Array<DynatraceMetricV2GetAllMetricsMetricDimensionCardinality> | null;
	/** The fine metric division (for example, process group and process ID for some process-related metric). For ingested metrics﻿, dimensions that doesn't have have any data within the last 15 days are omitted. */
	dimensionDefinitions?: Array<DynatraceMetricV2GetAllMetricsMetricDimensionDefinition> | null;
	/** The name of the metric in the user interface. */
	displayName?: string | null;
	/** List of admissible primary entity types for this metric. Can be used for the type predicate in the entitySelector. */
	entityType?: Array<string> | null;
	/** The metric is (true) or is not (false) impact relevant. An impact-relevant metric is highly dependent on other metrics and changes because an underlying root-cause metric has changed. Metric expressions﻿ don't return this field. */
	impactRelevant?: boolean | null;
	/** The timestamp when the metric was last written. Has the value of null for metric expressions or if the data has never been written. */
	lastWritten?: number | null;
	/** The latency of the metric, in minutes. The latency is the expected reporting delay (for example, caused by constraints of cloud vendors or other third-party data sources) between the observation of a metric data point and its availability in Dynatrace. The allowed value range is from 1 to 60… */
	latency?: number | null;
	/** The maximum allowed value of the metric. Metric expressions﻿ don't return this field. */
	maximumValue?: number | null;
	/** The fully qualified key of the metric. If a transformation has been used it is reflected in the metric key. */
	metricId?: string | null;
	/** The metric selector that is used when querying a func: metric. */
	metricSelector?: string | null;
	/** The value type for the metric. */
	metricValueType?: DynatraceMetricV2GetAllMetricsMetricValueType | null;
	/** The minimum allowed value of the metric. Metric expressions﻿ don't return this field. */
	minimumValue?: number | null;
	/** If 'true', resolution=Inf can be applied to the metric query. */
	resolutionInfSupported?: boolean | null;
	/** The metric is (true) or is not (false) root cause relevant. A root-cause relevant metric represents a strong indicator for a faulty component. Metric expressions﻿ don't return this field. */
	rootCauseRelevant?: boolean | null;
	/** Indicates whether the metric expression resolves to a scalar (true) or to a series (false). A scalar result always contains one data point. The amount of data points in a series result depends on the resolution you're using. */
	scalar?: boolean | null;
	/** The tags applied to the metric. Metric expressions﻿ don't return this field. */
	tags?: Array<string> | null;
	/** Transform operators that could be appended to the current transformation list.The element can hold these valuesasGaugeasHistogramdefaultdeltaevaluateModelfilterfoldhistogramlastlastReallimitmergenamesparentspartitionraterollupsetUnitsmoothsortsplitBytimeshifttoUnit */
	transformations?: Array<string> | null;
	/** The unit of the metric. */
	unit?: string | null;
	/** The raw value is stored in bits or bytes. The user interface can display it in these numeral systems: Binary: 1 MiB = 1024 KiB = 1,048,576 bytes Decimal: 1 MB = 1000 kB = 1,000,000 bytes If not set, the decimal system is used. Metric expressions﻿ don't return this field.The element can hold… */
	unitDisplayFormat?: string | null;
	/** A list of potential warnings that affect this ID. For example deprecated feature usage etc. */
	warnings?: Array<string> | null;
};

export type DynatraceMetricV2GetAllMetricsMetricDescriptorCollection = {
	/** A list of metric along with their descriptors */
	metrics?: Array<DynatraceMetricV2GetAllMetricsMetricDescriptor> | null;
	/** The cursor for the next page of results. Has the value of null on the last page. Use it in the nextPageKey query parameter to obtain subsequent pages of the result. */
	nextPageKey?: string | null;
	/** The estimated number of metrics in the result. */
	totalCount?: number | null;
	/** A list of potential warnings about the query. For example deprecated feature usage etc. */
	warnings?: Array<string> | null;
};

export type DynatraceMetricV2GetAllMetricsMetricDimensionCardinality = {
	/** The cardinality estimate of the dimension. */
	estimate?: number | null;
	/** The key of the dimension. It must be unique within the metric. */
	key?: string | null;
	/** The relative cardinality of the dimension expressed as percentage */
	relative?: number | null;
};

export type DynatraceMetricV2GetAllMetricsMetricDimensionDefinition = {
	/** The display name of the dimension. */
	displayName?: string | null;
	/** The unique 0-based index of the dimension. Appending transformations such as :names or :parents may change the indexes of dimensions. null is used for the dimensions of a metric with flexible dimensions, which can be referenced with their dimension key, but do not have an intrinsic order that… */
	index?: number | null;
	/** The key of the dimension. It must be unique within the metric. */
	key?: string | null;
	/** The name of the dimension. */
	name?: string | null;
	/** The type of the dimension.The element can hold these valuesENTITYNUMBEROTHERSTRINGVOID */
	type?: string | null;
};

export type DynatraceMetricV2GetAllMetricsMetricValueType = {
	/** The metric value typeThe element can hold these valueserrorscoreunknown */
	type?: string | null;
};

export type DynatraceMetricV2GetDataPointsAppliedFilter = {
	/** The keys of all metrics that this filter has been applied to. Can contain multiple metrics for complex expressions and always at least one key. */
	appliedTo?: Array<string> | null;
	/** A dimensional or series filter on a metric. */
	filter?: DynatraceMetricV2GetDataPointsFilter | null;
};

export type DynatraceMetricV2GetDataPointsFilter = {
	/** If the type is not, and or or, then holds the contained filters. */
	operands?: Array<DynatraceMetricV2GetDataPointsFilter> | null;
	/** Invocation of a function, e.g. the entitySelector function. */
	referenceInvocation?: DynatraceMetricV2GetDataPointsInvocation | null;
	/** For filters that match a dimension against a valkue, such as eq or ne, holds the value to compare the dimension against. */
	referenceString?: string | null;
	/** For the operands of series filters that match against a number, holds the number to compare against. */
	referenceValue?: number | null;
	/** A way of viewing a series as a single value for the purpose of sorting or series-based filters. */
	rollup?: DynatraceMetricV2GetDataPointsRollup | null;
	/** If the type applies to a dimension, then holds the target dimension. */
	targetDimension?: string | null;
	/** If the type applies to n dimensions, then holds the target dimensions. Currently only used for the remainder filter. */
	targetDimensions?: Array<string> | null;
	/** Type of this filter, determines which other fields are present.Can be any of: eq,ne,prefix,in,remainder,suffix,contains,existsKey,series,or,and,not,ge,gt,le,lt,otherwise.The element can hold these valuesandcontainseqexistsKeygegtinleltnenotorotherwiseprefixremainderseriessuffix */
	type?: string | null;
};

export type DynatraceMetricV2GetDataPointsInvocation = {
	/** Arguments to pass to the function, e.g. entity selector source code. */
	args?: Array<string> | null;
	/** Function that is invoked, e.g. entitySelector. */
	function?: string | null;
};

export type DynatraceMetricV2GetDataPointsMetricData = {
	/** Deprecated. This field is returned for compatibility reasons. It always has the value of null. */
	nextPageKey?: string | null;
	/** The timeslot resolution in the result. */
	resolution?: string | null;
	/** A list of metrics and their data points. */
	result?: Array<DynatraceMetricV2GetDataPointsMetricSeriesCollection> | null;
	/** The total number of primary entities in the result. Has the 0 value if none of the requested metrics is suitable for pagination. */
	totalCount?: number | null;
	/** A list of warnings */
	warnings?: Array<string> | null;
};

export type DynatraceMetricV2GetDataPointsMetricQueryDQLTranslation = {
	/** Error message - only present if the status is not supported */
	message?: string | null;
	/** The DQL query corresponding to the metric query */
	query?: string | null;
	/** The status of the DQL translation, either success or not supportedThe element can hold these valuesnot supportedsuccess */
	status?: string | null;
};

export type DynatraceMetricV2GetDataPointsMetricSeries = {
	dimensionMap?: Record<string, DynatraceJsonValue> | null;
	/** Deprecated, refer to dimensionMap instead. The ordered list of dimensions to which the data point list belongs. Each metric can have a certain number of dimensions. Dimensions exceeding this number are aggregated into one, which is shown as null here. */
	dimensions?: Array<string> | null;
	/** A list of timestamps of data points. The value of data point for each time from this array is located in values array at the same index. */
	timestamps?: Array<number> | null;
	/** A list of values of data points. The timestamp of data point for each value from this array is located in timestamps array at the same index. */
	values?: Array<number> | null;
};

export type DynatraceMetricV2GetDataPointsMetricSeriesCollection = {
	/** A list of filtered metric keys along with filters that have been applied to these keys, from the optionalFilter parameter. */
	appliedOptionalFilters?: Array<DynatraceMetricV2GetDataPointsAppliedFilter> | null;
	/** Data points of the metric. */
	data?: Array<DynatraceMetricV2GetDataPointsMetricSeries> | null;
	/** The ratio of queried data points divided by the maximum number of data points per metric that are allowed in a single query. */
	dataPointCountRatio?: number | null;
	/** The ratio of queried dimension tuples divided by the maximum number of dimension tuples allowed in a single query. */
	dimensionCountRatio?: number | null;
	/** Metric query translation to DQL. */
	dql?: DynatraceMetricV2GetDataPointsMetricQueryDQLTranslation | null;
	/** The key of the metric. If any transformation is applied, it is included here. */
	metricId?: string | null;
	/** A list of potential warnings that affect this ID. For example deprecated feature usage etc. */
	warnings?: Array<string> | null;
};

export type DynatraceMetricV2GetDataPointsRollup = {
	parameter?: number | null;
	/** -The element can hold these valuesAUTOAVGCOUNTMAXMEDIANMINPERCENTILESUMVALUE */
	type?: string | null;
};

export type DynatraceMetricV2GetDescriptorMetricDefaultAggregation = {
	/** The percentile to be delivered. Valid values are between 0 and 100. Applicable only to the percentile aggregation type. */
	parameter?: number | null;
	/** The type of default aggregation.The element can hold these valuesautoavgcountmaxmedianminpercentilesumvalue */
	type?: string | null;
};

export type DynatraceMetricV2GetDescriptorMetricDescriptor = {
	/** The list of allowed aggregations for this metric.The element can hold these valuesautoavgcountmaxmedianminpercentilesumvalue */
	aggregationTypes?: Array<string> | null;
	/** If truethe usage of metric is billable. Metric expressions﻿ don't return this field. */
	billable?: boolean | null;
	/** The timestamp of metric creation. Built-in metrics and metric expressions have the value of null. */
	created?: number | null;
	/** If true the usage of metric consumes Davis data units﻿. Deprecated and always false for Dynatrace Platform Subscription. Superseded by isBillable. Metric expressions﻿ don't return this field. */
	dduBillable?: boolean | null;
	/** The default aggregation of a metric. */
	defaultAggregation?: DynatraceMetricV2GetDescriptorMetricDefaultAggregation | null;
	/** A short description of the metric. */
	description?: string | null;
	/** The cardinalities of MINT metric dimensions. */
	dimensionCardinalities?: Array<DynatraceMetricV2GetDescriptorMetricDimensionCardinality> | null;
	/** The fine metric division (for example, process group and process ID for some process-related metric). For ingested metrics﻿, dimensions that doesn't have have any data within the last 15 days are omitted. */
	dimensionDefinitions?: Array<DynatraceMetricV2GetDescriptorMetricDimensionDefinition> | null;
	/** The name of the metric in the user interface. */
	displayName?: string | null;
	/** List of admissible primary entity types for this metric. Can be used for the type predicate in the entitySelector. */
	entityType?: Array<string> | null;
	/** The metric is (true) or is not (false) impact relevant. An impact-relevant metric is highly dependent on other metrics and changes because an underlying root-cause metric has changed. Metric expressions﻿ don't return this field. */
	impactRelevant?: boolean | null;
	/** The timestamp when the metric was last written. Has the value of null for metric expressions or if the data has never been written. */
	lastWritten?: number | null;
	/** The latency of the metric, in minutes. The latency is the expected reporting delay (for example, caused by constraints of cloud vendors or other third-party data sources) between the observation of a metric data point and its availability in Dynatrace. The allowed value range is from 1 to 60… */
	latency?: number | null;
	/** The maximum allowed value of the metric. Metric expressions﻿ don't return this field. */
	maximumValue?: number | null;
	/** The fully qualified key of the metric. If a transformation has been used it is reflected in the metric key. */
	metricId?: string | null;
	/** The metric selector that is used when querying a func: metric. */
	metricSelector?: string | null;
	/** The value type for the metric. */
	metricValueType?: DynatraceMetricV2GetDescriptorMetricValueType | null;
	/** The minimum allowed value of the metric. Metric expressions﻿ don't return this field. */
	minimumValue?: number | null;
	/** If 'true', resolution=Inf can be applied to the metric query. */
	resolutionInfSupported?: boolean | null;
	/** The metric is (true) or is not (false) root cause relevant. A root-cause relevant metric represents a strong indicator for a faulty component. Metric expressions﻿ don't return this field. */
	rootCauseRelevant?: boolean | null;
	/** Indicates whether the metric expression resolves to a scalar (true) or to a series (false). A scalar result always contains one data point. The amount of data points in a series result depends on the resolution you're using. */
	scalar?: boolean | null;
	/** The tags applied to the metric. Metric expressions﻿ don't return this field. */
	tags?: Array<string> | null;
	/** Transform operators that could be appended to the current transformation list.The element can hold these valuesasGaugeasHistogramdefaultdeltaevaluateModelfilterfoldhistogramlastlastReallimitmergenamesparentspartitionraterollupsetUnitsmoothsortsplitBytimeshifttoUnit */
	transformations?: Array<string> | null;
	/** The unit of the metric. */
	unit?: string | null;
	/** The raw value is stored in bits or bytes. The user interface can display it in these numeral systems: Binary: 1 MiB = 1024 KiB = 1,048,576 bytes Decimal: 1 MB = 1000 kB = 1,000,000 bytes If not set, the decimal system is used. Metric expressions﻿ don't return this field.The element can hold… */
	unitDisplayFormat?: string | null;
	/** A list of potential warnings that affect this ID. For example deprecated feature usage etc. */
	warnings?: Array<string> | null;
};

export type DynatraceMetricV2GetDescriptorMetricDimensionCardinality = {
	/** The cardinality estimate of the dimension. */
	estimate?: number | null;
	/** The key of the dimension. It must be unique within the metric. */
	key?: string | null;
	/** The relative cardinality of the dimension expressed as percentage */
	relative?: number | null;
};

export type DynatraceMetricV2GetDescriptorMetricDimensionDefinition = {
	/** The display name of the dimension. */
	displayName?: string | null;
	/** The unique 0-based index of the dimension. Appending transformations such as :names or :parents may change the indexes of dimensions. null is used for the dimensions of a metric with flexible dimensions, which can be referenced with their dimension key, but do not have an intrinsic order that… */
	index?: number | null;
	/** The key of the dimension. It must be unique within the metric. */
	key?: string | null;
	/** The name of the dimension. */
	name?: string | null;
	/** The type of the dimension.The element can hold these valuesENTITYNUMBEROTHERSTRINGVOID */
	type?: string | null;
};

export type DynatraceMetricV2GetDescriptorMetricValueType = {
	/** The metric value typeThe element can hold these valueserrorscoreunknown */
	type?: string | null;
};

export type DynatraceMetricV2PostIngestMetricsInvalidLine = {
	error?: string | null;
	line?: number | null;
};

export type DynatraceMetricV2PostIngestMetricsMetricIngestError = {
	code?: number | null;
	invalidLines?: Array<DynatraceMetricV2PostIngestMetricsInvalidLine> | null;
	message?: string | null;
};

export type DynatraceMetricV2PostIngestMetricsValidationResponse = {
	error?: DynatraceMetricV2PostIngestMetricsMetricIngestError | null;
	linesInvalid?: number | null;
	linesOk?: number | null;
	warnings?: DynatraceMetricV2PostIngestMetricsWarnings | null;
};

export type DynatraceMetricV2PostIngestMetricsWarningLine = {
	line?: number | null;
	warning?: string | null;
};

export type DynatraceMetricV2PostIngestMetricsWarnings = {
	changedMetricKeys?: Array<DynatraceMetricV2PostIngestMetricsWarningLine> | null;
	message?: string | null;
};

export type DynatraceNetworkZonesGetAllNetworkZone = {
	/** A list of alternative network zones. */
	alternativeZones?: Array<string> | null;
	/** A short description of the network zone. */
	description?: string | null;
	/** The fallback mode of the network zone.The element can hold these valuesANY_ACTIVE_GATENONEONLY_DEFAULT_ZONE */
	fallbackMode?: string | null;
	/** The ID of the network zone. */
	id?: string | null;
	/** The number of ActiveGates in the network zone. */
	numOfConfiguredActiveGates?: number | null;
	/** The number of OneAgents that are configured to use the network zone as primary. */
	numOfConfiguredOneAgents?: number | null;
	/** The number of OneAgents from other network zones that are using ActiveGates in the network zone. This is a fraction of numOfOneAgentsUsing. One possible reason for switching to another zone is that a firewall is preventing a OneAgent from connecting to any ActiveGate in the preferred network zone. */
	numOfOneAgentsFromOtherZones?: number | null;
	/** The number of OneAgents that are using ActiveGates in the network zone. */
	numOfOneAgentsUsing?: number | null;
	/** Indicates if a global network zone is overridden (managed only). */
	overridesGlobal?: boolean | null;
	/** Specifies the scope of the network zone (managed only). */
	scope?: string | null;
};

export type DynatraceNetworkZonesGetAllNetworkZoneList = {
	/** A list of network zones. */
	networkZones?: Array<DynatraceNetworkZonesGetAllNetworkZone> | null;
};

export type DynatraceNetworkZonesGetGlobalConfigNetworkZoneSettings = {
	/** Network zones feature is enabled (true) or disabled (false). */
	networkZonesEnabled?: boolean | null;
};

export type DynatraceNetworkZonesGetNetworkZoneNetworkZone = {
	/** A list of alternative network zones. */
	alternativeZones?: Array<string> | null;
	/** A short description of the network zone. */
	description?: string | null;
	/** The fallback mode of the network zone.The element can hold these valuesANY_ACTIVE_GATENONEONLY_DEFAULT_ZONE */
	fallbackMode?: string | null;
	/** The ID of the network zone. */
	id?: string | null;
	/** The number of ActiveGates in the network zone. */
	numOfConfiguredActiveGates?: number | null;
	/** The number of OneAgents that are configured to use the network zone as primary. */
	numOfConfiguredOneAgents?: number | null;
	/** The number of OneAgents from other network zones that are using ActiveGates in the network zone. This is a fraction of numOfOneAgentsUsing. One possible reason for switching to another zone is that a firewall is preventing a OneAgent from connecting to any ActiveGate in the preferred network zone. */
	numOfOneAgentsFromOtherZones?: number | null;
	/** The number of OneAgents that are using ActiveGates in the network zone. */
	numOfOneAgentsUsing?: number | null;
	/** Indicates if a global network zone is overridden (managed only). */
	overridesGlobal?: boolean | null;
	/** Specifies the scope of the network zone (managed only). */
	scope?: string | null;
};

export type DynatraceNetworkZonesPutNetworkZoneEntityShortRepresentation = {
	/** A short description of the Dynatrace entity. */
	description?: string | null;
	/** The ID of the Dynatrace entity. */
	id?: string | null;
	/** The name of the Dynatrace entity. */
	name?: string | null;
};

export type DynatraceProblemsV2CommentsGetAllComment = {
	/** The user who wrote the comment. */
	authorName?: string | null;
	/** The text of the comment. */
	content?: string | null;
	/** The context of the comment. */
	context?: string | null;
	/** The timestamp of comment creation, in UTC milliseconds. */
	createdAtTimestamp?: number | null;
	/** The ID of the comment. */
	id?: string | null;
};

export type DynatraceProblemsV2CommentsGetAllCommentsList = {
	/** The result entries. */
	comments?: Array<DynatraceProblemsV2CommentsGetAllComment> | null;
	/** The cursor for the next page of results. Has the value of null on the last page. Use it in the nextPageKey query parameter to obtain subsequent pages of the result. */
	nextPageKey?: string | null;
	/** The number of entries per page. */
	pageSize?: number | null;
	/** The total number of entries in the result. */
	totalCount?: number | null;
};

export type DynatraceProblemsV2CommentsGetCommentComment = {
	/** The user who wrote the comment. */
	authorName?: string | null;
	/** The text of the comment. */
	content?: string | null;
	/** The context of the comment. */
	context?: string | null;
	/** The timestamp of comment creation, in UTC milliseconds. */
	createdAtTimestamp?: number | null;
	/** The ID of the comment. */
	id?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemDetailsAlertingProfileStub = {
	/** The ID of the alerting profile. */
	id?: string | null;
	/** The name of the alerting profile. */
	name?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemDetailsComment = {
	/** The user who wrote the comment. */
	authorName?: string | null;
	/** The text of the comment. */
	content?: string | null;
	/** The context of the comment. */
	context?: string | null;
	/** The timestamp of comment creation, in UTC milliseconds. */
	createdAtTimestamp?: number | null;
	/** The ID of the comment. */
	id?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemDetailsCommentsList = {
	/** The result entries. */
	comments?: Array<DynatraceProblemsV2ProblemsGetProblemDetailsComment> | null;
	/** The cursor for the next page of results. Has the value of null on the last page. Use it in the nextPageKey query parameter to obtain subsequent pages of the result. */
	nextPageKey?: string | null;
	/** The number of entries per page. */
	pageSize?: number | null;
	/** The total number of entries in the result. */
	totalCount?: number | null;
};

export type DynatraceProblemsV2ProblemsGetProblemDetailsEntityId = {
	/** The ID of the entity. */
	id?: string | null;
	/** The type of the entity. */
	type?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemDetailsEntityStub = {
	/** A short representation of a monitored entity. */
	entityId?: DynatraceProblemsV2ProblemsGetProblemDetailsEntityId | null;
	/** The name of the entity. Not included in the response in case no entity with the relevant ID was found. */
	name?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemDetailsEvidence = {
	/** The display name of the evidence. */
	displayName?: string | null;
	/** A short representation of a monitored entity. */
	entity?: DynatraceProblemsV2ProblemsGetProblemDetailsEntityStub | null;
	/** Defines the actual set of fields depending on the value. See one of the following objects: EVENT -> EventEvidenceMETRIC -> MetricEvidenceTRANSACTIONAL -> TransactionalEvidenceMAINTENANCE_WINDOW -> MaintenanceWindowEvidenceAVAILABILITY_EVIDENCE -> AvailabilityEvidenceThe element can hold these… */
	evidenceType?: string | null;
	/** A short representation of a monitored entity. */
	groupingEntity?: DynatraceProblemsV2ProblemsGetProblemDetailsEntityStub | null;
	/** The evidence is (true) or is not (false) a part of the root cause. */
	rootCauseRelevant?: boolean | null;
	/** The start time of the evidence, in UTC milliseconds. */
	startTime?: number | null;
};

export type DynatraceProblemsV2ProblemsGetProblemDetailsEvidenceDetails = {
	/** A list of all evidence. */
	details?: Array<DynatraceProblemsV2ProblemsGetProblemDetailsEvidence> | null;
	/** The total number of evidence of a problem. */
	totalCount?: number | null;
};

export type DynatraceProblemsV2ProblemsGetProblemDetailsImpact = {
	/** The estimated number of affected users. */
	estimatedAffectedUsers?: number | null;
	/** Defines the actual set of fields depending on the value. See one of the following objects: SERVICE -> ServiceImpactAPPLICATION -> ApplicationImpactMOBILE -> MobileImpactCUSTOM_APPLICATION -> CustomApplicationImpactThe element can hold these valuesAPPLICATIONCUSTOM_APPLICATIONMOBILESERVICE */
	impactType?: string | null;
	/** A short representation of a monitored entity. */
	impactedEntity?: DynatraceProblemsV2ProblemsGetProblemDetailsEntityStub | null;
};

export type DynatraceProblemsV2ProblemsGetProblemDetailsImpactAnalysis = {
	/** A list of all impacts of the problem. */
	impacts?: Array<DynatraceProblemsV2ProblemsGetProblemDetailsImpact> | null;
};

export type DynatraceProblemsV2ProblemsGetProblemDetailsLinkedProblem = {
	/** The display ID of the problem. */
	displayId?: string | null;
	/** The ID of the problem. */
	problemId?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemDetailsMETag = {
	/** The origin of the tag, such as AWS or Cloud Foundry. Custom tags use the CONTEXTLESS value. */
	context?: string | null;
	/** The key of the tag. */
	key?: string | null;
	/** The string representation of the tag. */
	stringRepresentation?: string | null;
	/** The value of the tag. */
	value?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemDetailsManagementZone = {
	/** The ID of the management zone. */
	id?: string | null;
	/** The name of the management zone. */
	name?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemDetailsProblem = {
	/** A list of all entities that are affected by the problem. */
	affectedEntities?: Array<DynatraceProblemsV2ProblemsGetProblemDetailsEntityStub> | null;
	/** The display ID of the problem. */
	displayId?: string | null;
	/** The end timestamp of the problem, in UTC milliseconds. Has -1 value, if the problem is still open. */
	endTime?: number | null;
	/** A list of all entity tags of the problem. */
	entityTags?: Array<DynatraceProblemsV2ProblemsGetProblemDetailsMETag> | null;
	/** The evidence details of a problem. */
	evidenceDetails?: DynatraceProblemsV2ProblemsGetProblemDetailsEvidenceDetails | null;
	/** A list of all impacts of the problem. */
	impactAnalysis?: DynatraceProblemsV2ProblemsGetProblemDetailsImpactAnalysis | null;
	/** The impact level of the problem. It shows what is affected by the problem.The element can hold these valuesAPPLICATIONENVIRONMENTINFRASTRUCTURESERVICES */
	impactLevel?: string | null;
	/** A list of all entities that are impacted by the problem. */
	impactedEntities?: Array<DynatraceProblemsV2ProblemsGetProblemDetailsEntityStub> | null;
	/** The related Kubernetes cluster names. */
	'k8s.cluster.name'?: Array<string> | null;
	/** The related Kubernetes cluster UIDs. */
	'k8s.cluster.uid'?: Array<string> | null;
	/** The related Kubernetes namespace names. */
	'k8s.namespace.name'?: Array<string> | null;
	/** The properties of the linked problem. */
	linkedProblemInfo?: DynatraceProblemsV2ProblemsGetProblemDetailsLinkedProblem | null;
	/** A list of all management zones that the problem belongs to. */
	managementZones?: Array<DynatraceProblemsV2ProblemsGetProblemDetailsManagementZone> | null;
	/** A list of alerting profiles that match the problem. */
	problemFilters?: Array<DynatraceProblemsV2ProblemsGetProblemDetailsAlertingProfileStub> | null;
	/** The ID of the problem. */
	problemId?: string | null;
	/** A list of comments. */
	recentComments?: DynatraceProblemsV2ProblemsGetProblemDetailsCommentsList | null;
	/** A short representation of a monitored entity. */
	rootCauseEntity?: DynatraceProblemsV2ProblemsGetProblemDetailsEntityStub | null;
	/** The severity of the problem.The element can hold these valuesAVAILABILITYCUSTOM_ALERTERRORINFOMONITORING_UNAVAILABLEPERFORMANCERESOURCE_CONTENTION */
	severityLevel?: string | null;
	/** The start timestamp of the problem, in UTC milliseconds. */
	startTime?: number | null;
	/** The status of the problem.The element can hold these valuesCLOSEDOPEN */
	status?: string | null;
	/** The name of the problem, displayed in the UI. */
	title?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemsListAlertingProfileStub = {
	/** The ID of the alerting profile. */
	id?: string | null;
	/** The name of the alerting profile. */
	name?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemsListComment = {
	/** The user who wrote the comment. */
	authorName?: string | null;
	/** The text of the comment. */
	content?: string | null;
	/** The context of the comment. */
	context?: string | null;
	/** The timestamp of comment creation, in UTC milliseconds. */
	createdAtTimestamp?: number | null;
	/** The ID of the comment. */
	id?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemsListCommentsList = {
	/** The result entries. */
	comments?: Array<DynatraceProblemsV2ProblemsGetProblemsListComment> | null;
	/** The cursor for the next page of results. Has the value of null on the last page. Use it in the nextPageKey query parameter to obtain subsequent pages of the result. */
	nextPageKey?: string | null;
	/** The number of entries per page. */
	pageSize?: number | null;
	/** The total number of entries in the result. */
	totalCount?: number | null;
};

export type DynatraceProblemsV2ProblemsGetProblemsListEntityId = {
	/** The ID of the entity. */
	id?: string | null;
	/** The type of the entity. */
	type?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemsListEntityStub = {
	/** A short representation of a monitored entity. */
	entityId?: DynatraceProblemsV2ProblemsGetProblemsListEntityId | null;
	/** The name of the entity. Not included in the response in case no entity with the relevant ID was found. */
	name?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemsListEvidence = {
	/** The display name of the evidence. */
	displayName?: string | null;
	/** A short representation of a monitored entity. */
	entity?: DynatraceProblemsV2ProblemsGetProblemsListEntityStub | null;
	/** Defines the actual set of fields depending on the value. See one of the following objects: EVENT -> EventEvidenceMETRIC -> MetricEvidenceTRANSACTIONAL -> TransactionalEvidenceMAINTENANCE_WINDOW -> MaintenanceWindowEvidenceAVAILABILITY_EVIDENCE -> AvailabilityEvidenceThe element can hold these… */
	evidenceType?: string | null;
	/** A short representation of a monitored entity. */
	groupingEntity?: DynatraceProblemsV2ProblemsGetProblemsListEntityStub | null;
	/** The evidence is (true) or is not (false) a part of the root cause. */
	rootCauseRelevant?: boolean | null;
	/** The start time of the evidence, in UTC milliseconds. */
	startTime?: number | null;
};

export type DynatraceProblemsV2ProblemsGetProblemsListEvidenceDetails = {
	/** A list of all evidence. */
	details?: Array<DynatraceProblemsV2ProblemsGetProblemsListEvidence> | null;
	/** The total number of evidence of a problem. */
	totalCount?: number | null;
};

export type DynatraceProblemsV2ProblemsGetProblemsListImpact = {
	/** The estimated number of affected users. */
	estimatedAffectedUsers?: number | null;
	/** Defines the actual set of fields depending on the value. See one of the following objects: SERVICE -> ServiceImpactAPPLICATION -> ApplicationImpactMOBILE -> MobileImpactCUSTOM_APPLICATION -> CustomApplicationImpactThe element can hold these valuesAPPLICATIONCUSTOM_APPLICATIONMOBILESERVICE */
	impactType?: string | null;
	/** A short representation of a monitored entity. */
	impactedEntity?: DynatraceProblemsV2ProblemsGetProblemsListEntityStub | null;
};

export type DynatraceProblemsV2ProblemsGetProblemsListImpactAnalysis = {
	/** A list of all impacts of the problem. */
	impacts?: Array<DynatraceProblemsV2ProblemsGetProblemsListImpact> | null;
};

export type DynatraceProblemsV2ProblemsGetProblemsListLinkedProblem = {
	/** The display ID of the problem. */
	displayId?: string | null;
	/** The ID of the problem. */
	problemId?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemsListMETag = {
	/** The origin of the tag, such as AWS or Cloud Foundry. Custom tags use the CONTEXTLESS value. */
	context?: string | null;
	/** The key of the tag. */
	key?: string | null;
	/** The string representation of the tag. */
	stringRepresentation?: string | null;
	/** The value of the tag. */
	value?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemsListManagementZone = {
	/** The ID of the management zone. */
	id?: string | null;
	/** The name of the management zone. */
	name?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemsListProblem = {
	/** A list of all entities that are affected by the problem. */
	affectedEntities?: Array<DynatraceProblemsV2ProblemsGetProblemsListEntityStub> | null;
	/** The display ID of the problem. */
	displayId?: string | null;
	/** The end timestamp of the problem, in UTC milliseconds. Has -1 value, if the problem is still open. */
	endTime?: number | null;
	/** A list of all entity tags of the problem. */
	entityTags?: Array<DynatraceProblemsV2ProblemsGetProblemsListMETag> | null;
	/** The evidence details of a problem. */
	evidenceDetails?: DynatraceProblemsV2ProblemsGetProblemsListEvidenceDetails | null;
	/** A list of all impacts of the problem. */
	impactAnalysis?: DynatraceProblemsV2ProblemsGetProblemsListImpactAnalysis | null;
	/** The impact level of the problem. It shows what is affected by the problem.The element can hold these valuesAPPLICATIONENVIRONMENTINFRASTRUCTURESERVICES */
	impactLevel?: string | null;
	/** A list of all entities that are impacted by the problem. */
	impactedEntities?: Array<DynatraceProblemsV2ProblemsGetProblemsListEntityStub> | null;
	/** The related Kubernetes cluster names. */
	'k8s.cluster.name'?: Array<string> | null;
	/** The related Kubernetes cluster UIDs. */
	'k8s.cluster.uid'?: Array<string> | null;
	/** The related Kubernetes namespace names. */
	'k8s.namespace.name'?: Array<string> | null;
	/** The properties of the linked problem. */
	linkedProblemInfo?: DynatraceProblemsV2ProblemsGetProblemsListLinkedProblem | null;
	/** A list of all management zones that the problem belongs to. */
	managementZones?: Array<DynatraceProblemsV2ProblemsGetProblemsListManagementZone> | null;
	/** A list of alerting profiles that match the problem. */
	problemFilters?: Array<DynatraceProblemsV2ProblemsGetProblemsListAlertingProfileStub> | null;
	/** The ID of the problem. */
	problemId?: string | null;
	/** A list of comments. */
	recentComments?: DynatraceProblemsV2ProblemsGetProblemsListCommentsList | null;
	/** A short representation of a monitored entity. */
	rootCauseEntity?: DynatraceProblemsV2ProblemsGetProblemsListEntityStub | null;
	/** The severity of the problem.The element can hold these valuesAVAILABILITYCUSTOM_ALERTERRORINFOMONITORING_UNAVAILABLEPERFORMANCERESOURCE_CONTENTION */
	severityLevel?: string | null;
	/** The start timestamp of the problem, in UTC milliseconds. */
	startTime?: number | null;
	/** The status of the problem.The element can hold these valuesCLOSEDOPEN */
	status?: string | null;
	/** The name of the problem, displayed in the UI. */
	title?: string | null;
};

export type DynatraceProblemsV2ProblemsGetProblemsListProblems = {
	/** The cursor for the next page of results. Has the value of null on the last page. Use it in the nextPageKey query parameter to obtain subsequent pages of the result. */
	nextPageKey?: string | null;
	/** The number of entries per page. */
	pageSize?: number | null;
	/** The result entries. */
	problems?: Array<DynatraceProblemsV2ProblemsGetProblemsListProblem> | null;
	/** The total number of entries in the result. */
	totalCount?: number | null;
	/** A list of warnings */
	warnings?: Array<string> | null;
};

export type DynatraceProblemsV2ProblemsPostCloseComment = {
	/** The user who wrote the comment. */
	authorName?: string | null;
	/** The text of the comment. */
	content?: string | null;
	/** The context of the comment. */
	context?: string | null;
	/** The timestamp of comment creation, in UTC milliseconds. */
	createdAtTimestamp?: number | null;
	/** The ID of the comment. */
	id?: string | null;
};

export type DynatraceProblemsV2ProblemsPostCloseProblemCloseResult = {
	/** The timestamp when the user triggered the closing. */
	closeTimestamp?: number | null;
	/** True, if the problem is being closed. */
	closing?: boolean | null;
	/** The comment to a problem. */
	comment?: DynatraceProblemsV2ProblemsPostCloseComment | null;
	/** The ID of the problem. */
	problemId?: string | null;
};

export type DynatraceSettingsObjectsGetEffectiveValuesEffectiveSettingsValue = {
	/** The user (identified by a user ID or a public token ID) who performed that most recent modification. */
	author?: string | null;
	/** The timestamp of the creation. */
	created?: number | null;
	/** The external identifier of the settings object. */
	externalId?: string | null;
	/** The timestamp of the last modification. */
	modified?: number | null;
	/** The origin of the settings value. */
	origin?: string | null;
	/** The schema on which the object is based. */
	schemaId?: string | null;
	/** The version of the schema on which the object is based. */
	schemaVersion?: string | null;
	/** A searchable summary string of the setting value. Plain text without Markdown. */
	searchSummary?: string | null;
	/** A short summary of settings. This can contain Markdown and will be escaped accordingly. */
	summary?: string | null;
	/** The value of the setting. It defines the actual values of settings' parameters. The actual content depends on the object's schema. */
	value?: DynatraceJsonValue | null;
};

export type DynatraceSettingsObjectsGetEffectiveValuesEffectiveSettingsValuesList =
	{
		/** A list of effective settings values. */
		items?: Array<DynatraceSettingsObjectsGetEffectiveValuesEffectiveSettingsValue> | null;
		/** The cursor for the next page of results. Has the value of null on the last page. Use it in the nextPageKey query parameter to obtain subsequent pages of the result. */
		nextPageKey?: string | null;
		/** The number of entries per page. */
		pageSize?: number | null;
		/** The total number of entries in the result. */
		totalCount?: number | null;
	};

export type DynatraceSettingsObjectsGetObjectIdentity = {
	/** The user id or user group id if type is 'user' or 'group', missing if type is 'all-users'. */
	id?: string | null;
	/** The type of the identity.The element can hold these valuesall-usersgroupuser */
	type?: string | null;
};

export type DynatraceSettingsObjectsGetObjectModification = {
	/** If non-moveable settings object is in the first group of non-moveable settings, or in the last (start or end of list). */
	first?: boolean | null;
	/** Property paths which are modifiable, regardless if the write operation is allowed. */
	modifiablePaths?: Array<string> | null;
	/** If settings object can be moved/reordered. Only applicable for ordered list schema. */
	movable?: boolean | null;
	/** Property paths which are not modifiable, even if the write operation is allowed. */
	nonModifiablePaths?: Array<string> | null;
};

export type DynatraceSettingsObjectsGetObjectResourceContext = {
	/** The additional modification details for this settings object. */
	modifications?: DynatraceSettingsObjectsGetObjectModification | null;
	/** The allowed operations on this settings object.The element can hold these valuesdeletereadwrite */
	operations?: Array<string> | null;
};

export type DynatraceSettingsObjectsGetObjectSettingsObjectByObjectIdResponse =
	{
		/** The user (identified by a user ID or a public token ID) who performed that most recent modification. */
		author?: string | null;
		/** The timestamp of the creation. */
		created?: number | null;
		/** The unique identifier of the user who created the settings object. */
		createdBy?: string | null;
		/** The external identifier of the settings object. */
		externalId?: string | null;
		/** The timestamp of the last modification. */
		modified?: number | null;
		/** The unique identifier of the user who performed the most recent modification. */
		modifiedBy?: string | null;
		/** The ID of the settings object. */
		objectId?: string | null;
		/** An Identity describing either a user, a group, or the all-users group (applying to all users). */
		owner?: DynatraceSettingsObjectsGetObjectIdentity | null;
		/** The resource context, which contains additional permission information about the object. */
		resourceContext?: DynatraceSettingsObjectsGetObjectResourceContext | null;
		/** The schema on which the object is based. */
		schemaId?: string | null;
		/** The version of the schema on which the object is based. */
		schemaVersion?: string | null;
		/** The scope that the object targets. For more details, please see Dynatrace Documentation﻿. */
		scope?: string | null;
		/** A searchable summary string of the setting value. Plain text without Markdown. */
		searchSummary?: string | null;
		/** A short summary of settings. This can contain Markdown and will be escaped accordingly. */
		summary?: string | null;
		/** The update token of the object. You can use it to detect simultaneous modifications by different users. It is generated upon retrieval (GET requests). If set on update (PUT request) or deletion, the update/deletion will be allowed only if there wasn't any change between the retrieval and the… */
		updateToken?: string | null;
		/** The value of the setting. It defines the actual values of settings' parameters. The actual content depends on the object's schema. */
		value?: DynatraceJsonValue | null;
	};

export type DynatraceSettingsObjectsGetObjectsIdentity = {
	/** The user id or user group id if type is 'user' or 'group', missing if type is 'all-users'. */
	id?: string | null;
	/** The type of the identity.The element can hold these valuesall-usersgroupuser */
	type?: string | null;
};

export type DynatraceSettingsObjectsGetObjectsModification = {
	/** If non-moveable settings object is in the first group of non-moveable settings, or in the last (start or end of list). */
	first?: boolean | null;
	/** Property paths which are modifiable, regardless if the write operation is allowed. */
	modifiablePaths?: Array<string> | null;
	/** If settings object can be moved/reordered. Only applicable for ordered list schema. */
	movable?: boolean | null;
	/** Property paths which are not modifiable, even if the write operation is allowed. */
	nonModifiablePaths?: Array<string> | null;
};

export type DynatraceSettingsObjectsGetObjectsModificationInfo = {
	/** If settings value can be deleted */
	deletable?: boolean | null;
	/** If non-moveable settings value is in the first group of non-moveable settings, or in the last (start or end of list) */
	first?: boolean | null;
	/** If settings value can be modified */
	modifiable?: boolean | null;
	/** Property paths which are modifiable, regardless of the state of modifiable */
	modifiablePaths?: Array<string> | null;
	/** If settings value can be moved/reordered. Only applicable for ordered list schema */
	movable?: boolean | null;
	/** Property paths which are not modifiable, when modifiable is true */
	nonModifiablePaths?: Array<string> | null;
};

export type DynatraceSettingsObjectsGetObjectsObjectsList = {
	/** A list of settings objects. */
	items?: Array<DynatraceSettingsObjectsGetObjectsSettingsObject> | null;
	/** The cursor for the next page of results. Has the value of null on the last page. Use it in the nextPageKey query parameter to obtain subsequent pages of the result. */
	nextPageKey?: string | null;
	/** The number of entries per page. */
	pageSize?: number | null;
	/** The total number of entries in the result. */
	totalCount?: number | null;
};

export type DynatraceSettingsObjectsGetObjectsResourceContext = {
	/** The additional modification details for this settings object. */
	modifications?: DynatraceSettingsObjectsGetObjectsModification | null;
	/** The allowed operations on this settings object.The element can hold these valuesdeletereadwrite */
	operations?: Array<string> | null;
};

export type DynatraceSettingsObjectsGetObjectsSettingsObject = {
	/** The user (identified by a user ID or a public token ID) who performed that most recent modification. */
	author?: string | null;
	/** The timestamp of the creation. */
	created?: number | null;
	/** The unique identifier of the user who created the settings object. */
	createdBy?: string | null;
	/** The external identifier of the settings object. */
	externalId?: string | null;
	/** DEPRECATEDThe modification info for a single updatable setting. Replaced by resourceContext. */
	modificationInfo?: DynatraceSettingsObjectsGetObjectsModificationInfo | null;
	/** The timestamp of the last modification. */
	modified?: number | null;
	/** The unique identifier of the user who performed the most recent modification. */
	modifiedBy?: string | null;
	/** The ID of the settings object. */
	objectId?: string | null;
	/** An Identity describing either a user, a group, or the all-users group (applying to all users). */
	owner?: DynatraceSettingsObjectsGetObjectsIdentity | null;
	/** The resource context, which contains additional permission information about the object. */
	resourceContext?: DynatraceSettingsObjectsGetObjectsResourceContext | null;
	/** The schema on which the object is based. */
	schemaId?: string | null;
	/** The version of the schema on which the object is based. */
	schemaVersion?: string | null;
	/** The scope that the object targets. For more details, please see Dynatrace Documentation﻿. */
	scope?: string | null;
	/** A searchable summary string of the setting value. Plain text without Markdown. */
	searchSummary?: string | null;
	/** A short summary of settings. This can contain Markdown and will be escaped accordingly. */
	summary?: string | null;
	/** The update token of the object. You can use it to detect simultaneous modifications by different users. It is generated upon retrieval (GET requests). If set on update (PUT request) or deletion, the update/deletion will be allowed only if there wasn't any change between the retrieval and the… */
	updateToken?: string | null;
	/** The value of the setting. It defines the actual values of settings' parameters. The actual content depends on the object's schema. */
	value?: DynatraceJsonValue | null;
};

export type DynatraceSettingsObjectsPostObjectConstraintViolation = {
	location?: string | null;
	message?: string | null;
	/** -The element can hold these valuesHEADERPATHPAYLOAD_BODYQUERY */
	parameterLocation?: string | null;
	path?: string | null;
};

export type DynatraceSettingsObjectsPostObjectError = {
	/** The HTTP status code */
	code?: number | null;
	/** A list of constraint violations */
	constraintViolations?: Array<DynatraceSettingsObjectsPostObjectConstraintViolation> | null;
	/** The error message */
	message?: string | null;
};

export type DynatraceSettingsObjectsPostObjectSettingsObjectResponse = {
	/** The HTTP status code for the object. */
	code?: number | null;
	error?: DynatraceSettingsObjectsPostObjectError | null;
	/** The value of the setting. It defines the actual values of settings' parameters. The actual content depends on the object's schema. */
	invalidValue?: DynatraceJsonValue | null;
	/** For a successful request, the ID of the created or modified settings object. */
	objectId?: string | null;
};

export type DynatraceSettingsObjectsPutObjectConstraintViolation = {
	location?: string | null;
	message?: string | null;
	/** -The element can hold these valuesHEADERPATHPAYLOAD_BODYQUERY */
	parameterLocation?: string | null;
	path?: string | null;
};

export type DynatraceSettingsObjectsPutObjectError = {
	/** The HTTP status code */
	code?: number | null;
	/** A list of constraint violations */
	constraintViolations?: Array<DynatraceSettingsObjectsPutObjectConstraintViolation> | null;
	/** The error message */
	message?: string | null;
};

export type DynatraceSettingsObjectsPutObjectSettingsObjectResponse = {
	/** The HTTP status code for the object. */
	code?: number | null;
	error?: DynatraceSettingsObjectsPutObjectError | null;
	/** The value of the setting. It defines the actual values of settings' parameters. The actual content depends on the object's schema. */
	invalidValue?: DynatraceJsonValue | null;
	/** For a successful request, the ID of the created or modified settings object. */
	objectId?: string | null;
};

export type DynatraceSettingsSchemasGetAllSchemaList = {
	/** A list of settings schemas. */
	items?: Array<DynatraceSettingsSchemasGetAllSchemaStub> | null;
	/** The number of schemas in the list. */
	totalCount?: number | null;
};

export type DynatraceSettingsSchemasGetAllSchemaStub = {
	/** The name of the schema. */
	displayName?: string | null;
	/** The most recent version of the schema. */
	latestSchemaVersion?: string | null;
	/** The maturity of the schema. Possible values: PREVIEW: Preview features are not generally available, but might be available in specific environments as part of early-access programs. These are the most likely to change in incompatible ways.EARLY_ADOPTER: Features marked "early adopter" are… */
	maturity?: string | null;
	/** Multi-object flag. True if the schema is a multi-object schema */
	multiObject?: boolean | null;
	/** Ordered flag. True if the schema is an ordered multi-object schema. */
	ordered?: boolean | null;
	/** Owner based access control flag. True if the schema has owner based access control enabled. */
	ownerBasedAccessControl?: boolean | null;
	/** The ID of the schema. */
	schemaId?: string | null;
};

export type DynatraceSettingsSchemasGetSchemaComplexConstraint = {
	/** Defines if modification of any property triggers secret resubmission check. */
	checkAllProperties?: boolean | null;
	/** A custom message for invalid values. */
	customMessage?: string | null;
	/** The ID of a custom validator. */
	customValidatorId?: string | null;
	/** The maximum number of properties that can be set. */
	maximumPropertyCount?: number | null;
	/** The minimum number of properties that must be set. */
	minimumPropertyCount?: number | null;
	/** A list of properties (defined by IDs) that are used to check the constraint. */
	properties?: Array<string> | null;
	/** Whether to skip validation on a change made from the UI. */
	skipAsyncValidation?: boolean | null;
	/** The maximum time in seconds the custom validator is allowed to run. */
	timeout?: number | null;
	/** The type of the constraint.The element can hold these valuesCUSTOM_VALIDATOR_REFGREATER_THANGREATER_THAN_OR_EQUALLESS_THANLESS_THAN_OR_EQUALPROPERTY_COUNT_RANGESECRET_RESUBMISSIONUNKNOWN */
	type?: string | null;
};

export type DynatraceSettingsSchemasGetSchemaDeletionConstraint = {
	/** A custom message for invalid values. */
	customMessage?: string | null;
	/** The ID of a custom validator. */
	customValidatorId?: string | null;
	/** The IDs of schemas that should be checked for references to this schema. */
	schemaIds?: Array<string> | null;
	/** The maximum time in seconds the custom validator is allowed to run. */
	timeout?: number | null;
	/** The type of the deletion constraint.The element can hold these valuesCUSTOM_VALIDATOR_REFREFERENTIAL_INTEGRITYUNKNOWN */
	type?: string | null;
};

export type DynatraceSettingsSchemasGetSchemaSchemaConstraintRestDto = {
	/** The maximum allowed size in bytes for the sum over all persisted values for the schema */
	byteLimit?: number | null;
	/** A custom message for invalid values. */
	customMessage?: string | null;
	/** The ID of a custom validator. */
	customValidatorId?: string | null;
	/** Whether to flatten collection properties when checking for uniqueness, so only disjoint collections are considered unique */
	flattenCollections?: boolean | null;
	/** The maximum number of objects over all scopes. Only additions are denied, updates and deletions are always allowed */
	maxObjectCount?: number | null;
	/** Whether to skip validation on a change made from the UI. */
	skipAsyncValidation?: boolean | null;
	/** The type of the schema constraint.The element can hold these valuesBYTE_SIZE_LIMITCUSTOM_VALIDATOR_REFMULTI_SCOPE_CUSTOM_VALIDATOR_REFMULTI_SCOPE_MAX_OBJECT_COUNTMULTI_SCOPE_UNIQUEUNIQUEUNKNOWN */
	type?: string | null;
	/** The list of properties for which the combination of values needs to be unique */
	uniqueProperties?: Array<string> | null;
};

export type DynatraceSettingsSchemasGetSchemaSchemaDefinitionRestDto = {
	/** A list of scopes where the schema can be used. */
	allowedScopes?: Array<string> | null;
	/** A list of constrains limiting the values to be accepted by the schema. */
	constraints?: Array<DynatraceSettingsSchemasGetSchemaComplexConstraint> | null;
	/** Constraints limiting the values to be deleted. */
	deletionConstraints?: Array<DynatraceSettingsSchemasGetSchemaDeletionConstraint> | null;
	/** A short description of the schema. */
	description?: string | null;
	/** The display name of the schema. */
	displayName?: string | null;
	/** An extended description of the schema and/or links to documentation. */
	documentation?: string | null;
	/** The version of the data format. */
	dynatrace?: string | null;
	/** A list of definitions of enum properties. */
	enums?: Record<string, DynatraceJsonValue> | null;
	/** Name of the key property in this schema. */
	keyProperty?: string | null;
	/** The maturity of the schema. Possible values: PREVIEW: Preview features are not generally available, but might be available in specific environments as part of early-access programs. These are the most likely to change in incompatible ways.EARLY_ADOPTER: Features marked "early adopter" are… */
	maturity?: string | null;
	/** The maximum amount of objects per scope. Only applicable when multiObject is set to true. */
	maxObjects?: number | null;
	/** Metadata of the setting. */
	metadata?: Record<string, DynatraceJsonValue> | null;
	/** Multiple (true) objects per scope are permitted or a single (false) object per scope is permitted. */
	multiObject?: boolean | null;
	/** If true the order of objects has semantic significance. Only applicable when multiObject is set to true. */
	ordered?: boolean | null;
	/** A list of schema's properties. */
	properties?: Record<string, DynatraceJsonValue> | null;
	/** Constraints limiting the values as a whole to be accepted in this configuration element. */
	schemaConstraints?: Array<DynatraceSettingsSchemasGetSchemaSchemaConstraintRestDto> | null;
	/** Names of the groups, which the schema belongs to. */
	schemaGroups?: Array<string> | null;
	/** The ID of the schema. */
	schemaId?: string | null;
	/** If true space-based access control is enabled for this schema. Only applicable when multiObject is set to true and ordered to false. */
	spaceAware?: boolean | null;
	/** Table column definitions for use in the ui. */
	tableColumns?: Record<string, DynatraceJsonValue> | null;
	/** A list of definitions of types. A type is a complex property that contains its own set of subproperties. */
	types?: Record<string, DynatraceJsonValue> | null;
	/** Customization for UI elements */
	uiCustomization?: DynatraceSettingsSchemasGetSchemaUiCustomization | null;
	/** The version of the schema. */
	version?: string | null;
};

export type DynatraceSettingsSchemasGetSchemaUiButtonCustomization = {
	/** The description to be shown in a tooltip when hovering over the button */
	description?: string | null;
	/** The label of the button */
	displayName?: string | null;
	/** The identifier of the function to be called when the button is pressed */
	identifier?: string | null;
	/** The position where the button should be shown in the UI */
	insert?: DynatraceJsonValue | null;
};

export type DynatraceSettingsSchemasGetSchemaUiCallbackCustomization = {
	/** UI customization for defining buttons that call functions when pressed */
	buttons?: Array<DynatraceSettingsSchemasGetSchemaUiButtonCustomization> | null;
};

export type DynatraceSettingsSchemasGetSchemaUiCustomization = {
	/** UI customization options for defining custom callbacks */
	callback?: DynatraceSettingsSchemasGetSchemaUiCallbackCustomization | null;
	/** UI customization for expandable section */
	expandable?: DynatraceSettingsSchemasGetSchemaUiExpandableCustomization | null;
	/** Customization for UI tables */
	table?: DynatraceSettingsSchemasGetSchemaUiTableCustomization | null;
	/** UI customization for tabs */
	tabs?: DynatraceSettingsSchemasGetSchemaUiTabsCustomization | null;
};

export type DynatraceSettingsSchemasGetSchemaUiEmptyStateCustomization = {
	/** The text to be shown in the empty state */
	text?: string | null;
};

export type DynatraceSettingsSchemasGetSchemaUiExpandableCustomization = {
	/** The display name */
	displayName?: string | null;
	/** Defines if the item should be expanded by default */
	expanded?: boolean | null;
	/** A list of sections */
	sections?: Array<DynatraceSettingsSchemasGetSchemaUiExpandableSectionCustomization> | null;
};

export type DynatraceSettingsSchemasGetSchemaUiExpandableSectionCustomization =
	{
		/** The description */
		description?: string | null;
		/** The display name */
		displayName?: string | null;
		/** Defines if the section should be expanded by default */
		expanded?: boolean | null;
		/** A list of properties */
		properties?: Array<string> | null;
	};

export type DynatraceSettingsSchemasGetSchemaUiTabGroupCustomization = {
	/** The description */
	description?: string | null;
	/** The display name */
	displayName?: string | null;
	/** A list of properties */
	properties?: Array<string> | null;
};

export type DynatraceSettingsSchemasGetSchemaUiTableColumnCustomization = {
	/** The ui specific builtin column-implementation for this column. */
	builtinColumnRef?: string | null;
	/** The referenced column from the 'tableColumns' property of the schema for this column. */
	columnRef?: string | null;
	/** The display name for this column. */
	displayName?: string | null;
	/** The id for this column used for filtering. Required for conflicting or pathed columns - otherwise the ref is used. */
	id?: string | null;
	/** The possible items of this column. */
	items?: Array<DynatraceSettingsSchemasGetSchemaUiTableColumnItemCustomization> | null;
	/** The referenced property for this column. */
	propertyRef?: string | null;
	/** The ui specific type for this column. */
	type?: string | null;
	/** The width this column should take up on the table. */
	width?: string | null;
};

export type DynatraceSettingsSchemasGetSchemaUiTableColumnItemCustomization = {
	/** The display name of this item. */
	displayName?: string | null;
	/** The icon of this item. */
	icon?: string | null;
	/** The value of this item. */
	value?: string | null;
};

export type DynatraceSettingsSchemasGetSchemaUiTableCustomization = {
	/** A list of columns for the UI table */
	columns?: Array<DynatraceSettingsSchemasGetSchemaUiTableColumnCustomization> | null;
	/** UI customization for empty state in a table */
	emptyState?: DynatraceSettingsSchemasGetSchemaUiEmptyStateCustomization | null;
};

export type DynatraceSettingsSchemasGetSchemaUiTabsCustomization = {
	/** A list of groups */
	groups?: Array<DynatraceSettingsSchemasGetSchemaUiTabGroupCustomization> | null;
};

export type DynatraceOperationInputs = {
	'entities.createCustom': {
		/** If true, it will be handled as if it was created via UI. It will be refreshed automatically and won't age out. */
		uiBased?: boolean;
		/** The URL of a configuration web page for the custom device, such as a login page for a firewall or router. */
		configUrl?: string;
		/** The internal ID of the custom device. If you use the ID of an existing device, the respective parameters will be updated. */
		customDeviceId: string;
		/** The name of the custom device to be displayed in the user interface. */
		displayName: string;
		/** The list of DNS names related to the custom device. These names are used to automatically discover the horizontal communication relationship between this component and all other observed components within Smartscape. Once a connection is discovered, it is automatically mapped and shown within… */
		dnsNames?: Array<string>;
		/** The icon to be displayed for your custom component within Smartscape. Provide the full URL of the icon file. */
		faviconUrl?: string;
		/** User defined group ID of entity. The group ID helps to keep a consistent picture of device-group relations. One of many cases where a proper group is important is service detection: you can define which custom devices should lead to the same service by defining the same group ID for them. If you… */
		group?: string;
		/** The list of IP addresses that belong to the custom device. These addresses are used to automatically discover the horizontal communication relationship between this component and all other observed components within Smartscape. Once a connection is discovered, it is automatically mapped and… */
		ipAddresses?: Array<string>;
		/** The list of ports the custom devices listens to. These ports are used to discover the horizontal communication relationship between this component and all other observed components within Smartscape. Once a connection is discovered, it is automatically mapped and shown within Smartscape. If… */
		listenPorts?: Array<number>;
		/** The list of key-value pair properties that will be shown beneath the infographics of your custom device. */
		properties?: Record<string, DynatraceJsonValue>;
		/** The technology type definition of the custom device. It must be the same technology type of the metric you're reporting. If you send a value, the existing value will be overwritten. If you send null, empty or omit this field, the existing value will be kept. */
		type?: string;
	};
	'entities.get': {
		/** The ID of the required entity. */
		entityId: string;
		/** The start of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		from?: string;
		/** The end of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		to?: string;
		/** Defines the list of entity properties included in the response. The ID and the name of an entity are always included to the response. To add properties, list them with leading plus +. You can specify several properties, separated by a comma (for example fields=+lastSeenTms,+properties.BITNESS).… */
		fields?: string;
	};
	'entities.list': {
		/** The cursor for the next page of results. You can find it in the nextPageKey field of the previous response. The first page is always returned if you don't specify the nextPageKey query parameter. When the nextPageKey is set to obtain subsequent pages, you must omit all other query parameters. */
		nextPageKey?: string;
		/** The amount of entities. If not set, 50 is used. */
		pageSize?: number;
		/** Defines the scope of the query. Only entities matching the specified criteria are included into response. You must set one of these criteria: Entity type: type("TYPE")Dynatrace entity ID: entityId("id"). You can specify several IDs, separated by a comma (entityId("id-1","id-2")). All requested… */
		entitySelector?: string;
		/** The start of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		from?: string;
		/** The end of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		to?: string;
		/** Defines the list of entity properties included in the response. The ID and the name of an entity are always included to the response. To add properties, list them with leading plus +. You can specify several properties, separated by a comma (for example fields=+lastSeenTms,+properties.BITNESS).… */
		fields?: string;
		/** Defines the ordering of the entities returned. This field is optional, each field has a sign prefix (+/-), which corresponds to sorting order ( + for ascending and - for descending). If no sign prefix is set, then default ascending sorting order will be applied. Currently ordering is only… */
		sort?: string;
	};
	'entityTypes.get': {
		/** The required entity type. */
		type: string;
	};
	'entityTypes.list': {
		/** The cursor for the next page of results. You can find it in the nextPageKey field of the previous response. The first page is always returned if you don't specify the nextPageKey query parameter. When the nextPageKey is set to obtain subsequent pages, you must omit all other query parameters. */
		nextPageKey?: string;
		/** The amount of entity types in a single response payload. The maximal allowed page size is 500. If not set, 50 is used. */
		pageSize?: number;
	};
	'eventProperties.get': {
		/** The event property key you're inquiring. */
		propertyKey: string;
	};
	'eventProperties.list': {
		/** The cursor for the next page of results. You can find it in the nextPageKey field of the previous response. The first page is always returned if you don't specify the nextPageKey query parameter. When the nextPageKey is set to obtain subsequent pages, you must omit all other query parameters. */
		nextPageKey?: string;
		/** The amount of event properties in a single response payload. The maximal allowed page size is 500. If not set, 100 is used. */
		pageSize?: number;
	};
	'eventTypes.get': {
		/** The event type you're inquiring. */
		eventType: string;
	};
	'eventTypes.list': {
		/** The cursor for the next page of results. You can find it in the nextPageKey field of the previous response. The first page is always returned if you don't specify the nextPageKey query parameter. When the nextPageKey is set to obtain subsequent pages, you must omit all other query parameters. */
		nextPageKey?: string;
		/** The amount of event types in a single response payload. The maximal allowed page size is 500. If not set, 100 is used. */
		pageSize?: number;
	};
	'events.get': {
		/** The ID of the required event. */
		eventId: string;
	};
	'events.ingest': {
		/** The end time of the event, in UTC milliseconds. If not set, the start time plus timeout is used. */
		endTime?: number;
		/** The entity selector﻿, defining a set of Dynatrace entities to be associated with the event. Only entities that have been active within the last 24 hours can be selected. Note that the entityId filter bypasses this time constraint, allowing events to be ingested for entities that have been… */
		entitySelector?: string;
		/** The type of the event.The element can hold these valuesAVAILABILITY_EVENTCUSTOM_ALERTCUSTOM_ANNOTATIONCUSTOM_CONFIGURATIONCUSTOM_DEPLOYMENTCUSTOM_INFOERROR_EVENTMARKED_FOR_TERMINATIONPERFORMANCE_EVENTRESOURCE_CONTENTION_EVENTWARNING */
		eventType: string;
		/** A map of event properties. To set event properties with predefined behavior, use classic dt.event.* and dt.davis.* properties. To check which properties belong to classic API, see Events API v2 - GET all event properties﻿.To attach entity information to an event, use dt.entity.* keys.To provide… */
		properties?: Record<string, DynatraceJsonValue>;
		/** The start time of the event, in UTC milliseconds. If not set, the current timestamp is used. Depending on the event type, the start time must not lie in the past more than 6 hours for problem-opening events and 30 days for info events. Depending on the event type, the start time must not lie in… */
		startTime?: number;
		/** The timeout of the event, in minutes. If not set, 15 is used. The timeout will automatically be capped to a maximum of 360 minutes (6 hours). Problem-opening events can be refreshed and therefore kept open by sending the same payload again. */
		timeout?: number;
		/** The title of the event. */
		title: string;
	};
	'events.list': {
		/** The cursor for the next page of results. You can find it in the nextPageKey field of the previous response. The first page is always returned if you don't specify the nextPageKey query parameter. When the nextPageKey is set to obtain subsequent pages, you must omit all other query parameters. */
		nextPageKey?: string;
		/** The amount of events in a single response payload. The maximal allowed page size is 1000. If not set, 100 is used. */
		pageSize?: number;
		/** The start of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		from?: string;
		/** The end of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		to?: string;
		/** Defines the scope of the query. Only events matching the specified criteria are included in the response. You can add one or several of the criteria listed below. For each criterion you can specify multiple comma-separated values, unless stated otherwise. If several values are specified, the OR… */
		eventSelector?: string;
		/** The entity scope of the query. You must set one of these criteria: Entity type: type("TYPE")Dynatrace entity ID: entityId("id"). You can specify several IDs, separated by a comma (entityId("id-1","id-2")). All requested entities must be of the same type. You can add one or more of the following… */
		entitySelector?: string;
	};
	'logs.aggregate': {
		/** The start of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		from?: string;
		/** The end of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		to?: string;
		/** The log search query. The query must use the Dynatrace search query language﻿. */
		query?: string;
		/** The number of time slots in the result. The query timeframe is divided equally into the specified number of slots. The minimum length of a slot is 1 ms. If not set, 1 is used. */
		timeBuckets?: number;
		/** The maximum number of values in each group. You can get up to 100 values per group. If not set, 10 is used. */
		maxGroupValues?: number;
		/** The groupings to be included in the response. You can specify several groups in the following format: groupBy=status&groupBy=log.source. If not set, all possible groups are returned. You can use this option to check for possible grouping values. Unique log data attributes (high-cardinality… */
		groupBy?: Array<string>;
	};
	'logs.export': {
		/** The start of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		from?: string;
		/** The end of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		to?: string;
		/** The cursor for the next page of results. You can find it in the nextPageKey field of the previous response. The first page is always returned if you don't specify the nextPageKey query parameter. When the nextPageKey is set to obtain subsequent pages, you must omit all other query parameters. */
		nextPageKey?: string;
		/** The number of results per result page. */
		pageSize?: number;
		/** The log search query. The query must use the Dynatrace search query language﻿. */
		query?: string;
		/** Defines the ordering of the log records. Each field has a sign prefix (+/-) for sorting order. If no sign prefix is set, then the + option will be applied. Currently, ordering is available only for the timestamp (+timestamp for the oldest records first, or -timestamp for the newest records… */
		sort?: string;
	};
	'logs.ingest': {
		/** (Optional) Allows to provide content type with query parameter. Has priority over value provided in Content-Type header. */
		'content-type'?: string;
		/** (Optional) Data model used for structuring the input into log records. Allowed values: raw, flattened. For more details, refer to the documentation﻿.The element can hold these valuesrawflattened */
		structure?: string;
		/** (Optional) Contains ampersand‑separated key–value pairs representing additional log attributes to be added to each ingested log record. If the same key appears multiple times, all values are captured as a multi‑value attribute. Query parameters take precedence over values provided in this… */
		dynatraceAttributes?: string;
		/** (Optional) Contains ampersand-separated Dynatrace-specific parameters. Supported options: (SaaS only) structure (values: raw, flattened) defines how input data is structured into log records. Query parameters take precedence over header values. For more details, refer to the documentation﻿. */
		dynatraceOptions?: string;
		body: Array<{
			content: string;
			timestamp?: number | string;
			loglevel?: string;
		}>;
	};
	'logs.search': {
		/** The start of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		from?: string;
		/** The end of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		to?: string;
		/** The desired amount of log records. The maximal allowed limit is 1000. If not set, 1000 is used. */
		limit?: number;
		/** The log search query. The query must use the Dynatrace search query language﻿. */
		query?: string;
		/** Defines the ordering of the log records. Each field has a sign prefix (+/-) for sorting order. If no sign prefix is set, then the + option will be applied. Currently, ordering is available only for the timestamp (+timestamp for the oldest records first, or -timestamp for the newest records… */
		sort?: string;
		/** The cursor for the next slice of results. You can find it in the nextSliceKey field of the previous response. The first slice is always returned if you don't specify this parameter. If this parameter is set, all other query parameters are ignored. Unsupported on Log Management and Analytics,… */
		nextSliceKey?: string;
	};
	'metrics.delete': {
		/** The key of the required metric. */
		metricKey: string;
	};
	'metrics.deleteMany': {
		/** Selects metrics to be considered for deletion. You can select a full set of related metrics by using a trailing asterisk (*) wildcard. For example, airflow_* selects all custom airflow metrics, * selects all custom metrics. */
		metricSelector: string;
		/** The number of days since the metric was last used. Must be between 30 and 1825 (5 years). */
		minUnusedDays: number;
	};
	'metrics.get': {
		/** The key of the required metric. You can set additional transformation operators, separated by a colon (:). See Metrics selector transformations﻿ in Dynatrace Documentation for additional information on available result transformations and syntax. */
		metricKey: string;
	};
	'metrics.ingest': {
		body: string;
	};
	'metrics.list': {
		/** The cursor for the next page of results. You can find it in the nextPageKey field of the previous response. The first page is always returned if you don't specify the nextPageKey query parameter. When the nextPageKey is set to obtain subsequent pages, you must omit all other query parameters. */
		nextPageKey?: string;
		/** The amount of metric schemata in a single response payload. The maximal allowed page size is 500. If not set, 100 is used. If a value higher than 500 is used, only 500 results per page are returned. */
		pageSize?: number;
		/** Selects metrics for the query by their keys. You can specify multiple metric keys separated by commas (for example, metrickey1,metrickey2). To select multiple metrics belonging to the same parent, list the last part of the required metric keys in parentheses, separated by commas, while keeping… */
		metricSelector?: string;
		/** Metric registry search term. Only show metrics that contain the term in their key, display name, or description. Use the metricSelector parameter instead of this one to select a complete metric hierarchy instead of doing a text-based search. */
		text?: string;
		/** Defines the list of metric properties included in the response. metricId is always included in the result. The following additional properties are available: displayName: The name of the metric in the user interface. Enabled by default.description: A short description of the metric. Enabled by… */
		fields?: string;
		/** Filters the resulted set of metrics to those that have data points within the specified timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space… */
		writtenSince?: string;
		/** Controls how the writtenSince filter is applied. INCLUDE: Includes only metrics that have been written since the specified writtenSince timestamp (filters out metrics not written since then).EXCLUDE: Excludes metrics that have been written since the specified writtenSince timestamp (only returns… */
		writtenSinceMode?: string;
		/** The metadata scope of the query. Only metrics with specified properties are included to the response. You can set one or more of the following criteria. Values are case-sensitive and the EQUALS operator is used. If several values are specified, the OR logic applies. unit("unit-1","unit-2")… */
		metadataSelector?: string;
	};
	'metrics.query': {
		/** Selects metrics for the query by their keys. You can select up to 10 metrics for one query. You can specify multiple metric keys separated by commas (for example, metrickey1,metrickey2). To select multiple metrics belonging to the same parent, list the last part of the required metric keys in… */
		metricSelector?: string;
		/** The desired resolution of data points. You can use one of the following options: The desired amount of data points. This is the default option. This is a reference number of points, which is not necessarily equal to the number of the returned data points.The desired timespan between data points.… */
		resolution?: string;
		/** The start of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		from?: string;
		/** The end of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		to?: string;
		/** Specifies the entity scope of the query. Only data points delivered by matched entities are included in response. You must set one of these criteria: Entity type: type("TYPE")Dynatrace entity ID: entityId("id"). You can specify several IDs, separated by a comma (entityId("id-1","id-2")). All… */
		entitySelector?: string;
		/** The management zone scope of the query. Only metrics data relating to the specified management zones are included to the response. You can set one or more of the following criteria. Values are case-sensitive and the EQUALS operator is used. If several values are specified, the OR logic applies.… */
		mzSelector?: string;
	};
	'networkZones.delete': {
		/** The ID of the network zone to be deleted. */
		id: string;
	};
	'networkZones.get': {
		/** The ID of the required network zone. */
		id: string;
	};
	'networkZones.getSettings': Record<string, never>;
	'networkZones.list': Record<string, never>;
	'networkZones.replace': {
		/** The ID of the network zone to be updated. If you set the ID in the body as well, it must match this ID. The ID is not case sensitive. Dynatrace stores the ID in lowercase. */
		id: string;
		/** A list of alternative network zones. */
		alternativeZones?: Array<string>;
		/** A short description of the network zone. */
		description?: string;
		/** The fallback mode of the network zone.The element can hold these valuesANY_ACTIVE_GATENONEONLY_DEFAULT_ZONE */
		fallbackMode?: string;
		/** The number of ActiveGates in the network zone. */
		numOfConfiguredActiveGates?: number;
		/** The number of OneAgents that are configured to use the network zone as primary. */
		numOfConfiguredOneAgents?: number;
		/** The number of OneAgents from other network zones that are using ActiveGates in the network zone. This is a fraction of numOfOneAgentsUsing. One possible reason for switching to another zone is that a firewall is preventing a OneAgent from connecting to any ActiveGate in the preferred network zone. */
		numOfOneAgentsFromOtherZones?: number;
		/** The number of OneAgents that are using ActiveGates in the network zone. */
		numOfOneAgentsUsing?: number;
		/** Indicates if a global network zone is overridden (managed only). */
		overridesGlobal?: boolean;
		/** Specifies the scope of the network zone (managed only). */
		scope?: string;
	};
	'networkZones.updateSettings': {
		/** Network zones feature is enabled (true) or disabled (false). */
		networkZonesEnabled?: boolean;
	};
	'problems.close': {
		/** The ID of the required problem. */
		problemId: string;
		/** The text of the closing comment. */
		message: string;
	};
	'problems.comments.create': {
		/** The ID of the required problem. */
		problemId: string;
		/** The context of the comment. */
		context?: string;
		/** The text of the comment. */
		message: string;
	};
	'problems.comments.delete': {
		/** The ID of the required problem. */
		problemId: string;
		/** The ID of the required comment. */
		commentId: string;
	};
	'problems.comments.get': {
		/** The ID of the required problem. */
		problemId: string;
		/** The ID of the required comment. */
		commentId: string;
	};
	'problems.comments.list': {
		/** The ID of the required problem. */
		problemId: string;
		/** The cursor for the next page of results. You can find it in the nextPageKey field of the previous response. The first page is always returned if you don't specify the nextPageKey query parameter. When the nextPageKey is set to obtain subsequent pages, you must omit all other query parameters… */
		nextPageKey?: string;
		/** The amount of comments in a single response payload. The maximal allowed page size is 500. If not set, 10 is used. */
		pageSize?: number;
	};
	'problems.comments.replace': {
		/** The ID of the required problem. */
		problemId: string;
		/** The ID of the required comment. */
		commentId: string;
		/** The context of the comment. */
		context?: string;
		/** The text of the comment. */
		message: string;
	};
	'problems.get': {
		/** The ID of the required problem. */
		problemId: string;
		/** A list of additional problem properties you can add to the response. The following properties are available (all other properties are always included and you can't remove them from the response): evidenceDetails: The details of the root cause.impactAnalysis: The impact analysis of the problem on… */
		fields?: string;
	};
	'problems.list': {
		/** A list of additional problem properties you can add to the response. The following properties are available (all other properties are always included and you can't remove them from the response): evidenceDetails: The details of the root cause.impactAnalysis: The impact analysis of the problem on… */
		fields?: string;
		/** The cursor for the next page of results. You can find it in the nextPageKey field of the previous response. The first page is always returned if you don't specify the nextPageKey query parameter. When the nextPageKey is set to obtain subsequent pages, you must omit all other query parameters… */
		nextPageKey?: string;
		/** The amount of problems in a single response payload. The maximal allowed page size is 500. If not set, 50 is used. */
		pageSize?: number;
		/** The start of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		from?: string;
		/** The end of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		to?: string;
		/** Defines the scope of the query. Only problems matching the specified criteria are included into response. You can add one or several of the criteria listed below. For each criterion you can specify multiple comma-separated values, unless stated otherwise. If several values are specified, the OR… */
		problemSelector?: string;
		/** The entity scope of the query. You must set one of these criteria: Entity type: type("TYPE")Dynatrace entity ID: entityId("id"). You can specify several IDs, separated by a comma (entityId("id-1","id-2")). All requested entities must be of the same type. You can add one or more of the following… */
		entitySelector?: string;
		/** Specifies a set of comma-separated (,) fields for sorting in the problem list. You can sort by the following properties with a sign prefix for the sorting order. status: problem status (+ open problems first or - closed problems first)startTime: problem start time (+ old problems first or - new… */
		sort?: string;
	};
	'settings.listEffectiveValues': {
		/** A list of comma-separated schema IDs to which the requested objects belong. Only considered on load of the first page, when the nextPageKey is not set. */
		schemaIds?: string;
		/** The scope that the requested objects target. The selection only matches objects directly targeting the specified scope. For example, environment will not match objects that target a host within environment. For more details, please see Dynatrace Documentation﻿. To load the first page, when the… */
		scope?: string;
		/** A list of fields to be included to the response. The provided set of fields replaces the default set. Specify the required top-level fields, separated by commas (for example, origin,value). Supported fields: summary, searchSummary, created, modified, createdBy, modifiedBy, author, origin,… */
		fields?: string;
		/** The cursor for the next page of results. You can find it in the nextPageKey field of the previous response. The first page is always returned if you don't specify the nextPageKey query parameter. When the nextPageKey is set to obtain subsequent pages, you must omit all other query parameters. */
		nextPageKey?: string;
		/** The amount of settings objects in a single response payload. The maximal allowed page size is 500. If not set, 100 is used. */
		pageSize?: number;
		/** If set to true and user has settings:objects:admin permission, the endpoint will act as if the user is the owner of all objects */
		adminAccess?: boolean;
	};
	'settings.objects.create': {
		/** If true, the request runs only validation of the submitted settings objects, without saving them. */
		validateOnly?: boolean;
		/** If set to true and user has settings:objects:admin permission, the endpoint will act as if the user is the owner of all objects */
		adminAccess?: boolean;
		body: Array<DynatraceSettingsObjectsPostObjectSettingsObjectCreateInput>;
	};
	'settings.objects.delete': {
		/** The ID of the required settings object. */
		objectId: string;
		/** The update token of the object. You can use it to detect simultaneous modifications by different users. It is generated upon retrieval (GET requests). If set on update (PUT request) or deletion, the update/deletion will be allowed only if there wasn't any change between the retrieval and the… */
		updateToken?: string;
		/** If set to true and user has settings:objects:admin permission, the endpoint will act as if the user is the owner of all objects */
		adminAccess?: boolean;
	};
	'settings.objects.get': {
		/** The ID of the required settings object. */
		objectId: string;
		/** If set to true and user has settings:objects:admin permission, the endpoint will act as if the user is the owner of all objects */
		adminAccess?: boolean;
	};
	'settings.objects.list': {
		/** A list of comma-separated schema IDs to which the requested objects belong. To load the first page, when the nextPageKey is not set, either this parameter or scopes is required. To load all objects belonging to the given schema IDs leave the scopes parameter empty. */
		schemaIds?: string;
		/** A list of comma-separated scopes, that the requested objects target. The selection only matches objects directly targeting the specified scopes. For example, environment will not match objects that target a host within environment. For more details, please see Dynatrace Documentation﻿. To load… */
		scopes?: string;
		/** A list of comma-separated external IDs that the requested objects have. Each external ID has a maximum length of 500 characters. Only considered on load of the first page, when the nextPageKey is not set. */
		externalIds?: string;
		/** A list of fields to be included to the response. The provided set of fields replaces the default set. Specify the required top-level fields, separated by commas (for example, objectId,value). Supported fields: objectId, summary, searchSummary, created, modified, createdBy, modifiedBy, author,… */
		fields?: string;
		/** The filter parameter, as explained here﻿. Filtering is supported on the following fields: createdmodifiedcreatedBymodifiedByauthor (deprecated, will not work for future schemas)value with properties and sub-properties separated by dot (for example, value.owningApp = 'Notebooks') If this… */
		filter?: string;
		/** The sort parameter, as explained here﻿. Sorting is supported on the following fields: createdmodifiedcreatedBymodifiedByauthor (deprecated, will not work for future schemas)value with properties and sub-properties separated by dot (for example, value.owningApp) Note that only fields included to… */
		sort?: string;
		/** The cursor for the next page of results. You can find it in the nextPageKey field of the previous response. The first page is always returned if you don't specify the nextPageKey query parameter. When the nextPageKey is set to obtain subsequent pages, you must omit all other query parameters. */
		nextPageKey?: string;
		/** The amount of settings objects in a single response payload. The maximal allowed page size is 500. If not set, 100 is used. */
		pageSize?: number;
		/** If set to true and user has settings:objects:admin permission, the endpoint will act as if the user is the owner of all objects */
		adminAccess?: boolean;
	};
	'settings.objects.replace': {
		/** The ID of the required settings object. */
		objectId: string;
		/** If true, the request runs only validation of the submitted settings object, without saving it. */
		validateOnly?: boolean;
		/** If set to true and user has settings:objects:admin permission, the endpoint will act as if the user is the owner of all objects */
		adminAccess?: boolean;
		/** The position of the updated object. The new object will be moved behind the specified one. insertAfter and insertBefore are evaluated together and only one of both can be set (and be non null). If null (or unset) and insertBefore is null (or unset), the existing object keeps the current… */
		insertAfter?: string;
		/** The position of the updated object. The new object will be moved in front of the specified one. insertAfter and insertBefore are evaluated together and only one of both can be set (and be non null). If null (or unset) and insertAfter is null (or unset), the existing object keeps the current… */
		insertBefore?: string;
		/** The version of the schema on which the object is based. */
		schemaVersion?: string;
		/** The update token of the object. You can use it to detect simultaneous modifications by different users. It is generated upon retrieval (GET requests). If set on update (PUT request) or deletion, the update/deletion will be allowed only if there wasn't any change between the retrieval and the… */
		updateToken?: string;
		/** The value of the setting. It defines the actual values of settings' parameters. The actual content depends on the object's schema. */
		value: DynatraceJsonValue;
	};
	'settings.schemas.get': {
		/** The ID of the required schema. */
		schemaId: string;
		/** The version of the required schema. If not set, the most recent version is returned. */
		schemaVersion?: string;
	};
	'settings.schemas.list': {
		/** A list of fields to be included to the response. The provided set of fields replaces the default set. Specify the required top-level fields, separated by commas (for example, schemaId,displayName). Supported fields: schemaId, displayName, maturity, latestSchemaVersion, multiObject, ordered,… */
		fields?: string;
	};
	'tags.create': {
		/** Specifies the entities where you want to update tags. You must set one of these criteria: Entity type: type("TYPE")Dynatrace entity ID: entityId("id"). You can specify several IDs, separated by a comma (entityId("id-1","id-2")). All requested entities must be of the same type. You can add one or… */
		entitySelector: string;
		/** The start of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		from?: string;
		/** The end of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		to?: string;
		/** A list of tags to be added to monitored entities. */
		tags: Array<DynatraceCustomTagsPostTagsAddEntityTagInput>;
	};
	'tags.deleteMany': {
		/** The key of the tag to be deleted. If deleteAllWithKey is true, then all tags with this key are deleted. Otherwise, only tags with exact match of key and value are deleted. For value-only tags, specify the value here. */
		key: string;
		/** The value of the tag to be deleted. The value is ignored if deleteAllWithKey is true. For value-only tags, specify the value in the key parameter. */
		value?: string;
		/** If true, all tags with the specified key are deleted, regardless of the value.If false, only tags with exact match of key and value are deleted. If not set, false is used. */
		deleteAllWithKey?: boolean;
		/** Specifies the entities where you want to delete tags. You must set one of these criteria: Entity type: type("TYPE")Dynatrace entity ID: entityId("id"). You can specify several IDs, separated by a comma (entityId("id-1","id-2")). All requested entities must be of the same type. You can add one or… */
		entitySelector: string;
		/** The start of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		from?: string;
		/** The end of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		to?: string;
	};
	'tags.list': {
		/** Specifies the entities where you want to read tags. You must set one of these criteria: Entity type: type("TYPE")Dynatrace entity ID: entityId("id"). You can specify several IDs, separated by a comma (entityId("id-1","id-2")). All requested entities must be of the same type. You can add one or… */
		entitySelector: string;
		/** The start of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		from?: string;
		/** The end of the requested timeframe. You can use one of the following formats: Timestamp in UTC milliseconds.Human-readable format of 2021-01-25T05:57:01.123+01:00. If no time zone is specified, UTC is used. You can use a space character instead of the T. Seconds and fractions of a second are… */
		to?: string;
	};
};

export type DynatraceOperationOutputs = {
	'entities.createCustom':
		| DynatraceEntityV2PostCustomDeviceCustomDeviceCreationResult
		| {
				/** Dynatrace accepted the call; it answered with no body. */ success: true;
		  };
	'entities.get': DynatraceEntityV2GetEntityEntity;
	'entities.list': DynatraceEntityV2GetEntitiesListEntitiesList;
	'entityTypes.get': DynatraceEntityV2GetEntityTypeEntityType;
	'entityTypes.list': DynatraceEntityV2GetAllEntityTypesEntityTypeList;
	'eventProperties.get': DynatraceEventsV2GetEventPropertyEventPropertyDetails;
	'eventProperties.list': DynatraceEventsV2GetEventPropertiesEventPropertiesList;
	'eventTypes.get': DynatraceEventsV2GetEventTypeEventType;
	'eventTypes.list': DynatraceEventsV2GetEventTypesEventTypeList;
	'events.get': DynatraceEventsV2GetEventEvent;
	'events.ingest': DynatraceEventsV2PostEventEventIngestResults;
	'events.list': DynatraceEventsV2GetEventsEventList;
	'logs.aggregate': DynatraceLogMonitoringV2GetAggregateLogsAggregatedLog;
	'logs.export': DynatraceLogMonitoringV2GetExportLogsExportedLogRecordList;
	'logs.ingest':
		| DynatraceLogMonitoringV2PostIngestLogsSuccessEnvelope
		| {
				/** Dynatrace accepted the call; it answered with no body. */ success: true;
		  };
	'logs.search': DynatraceLogMonitoringV2GetSearchLogsLogRecordsList;
	'metrics.delete': {
		/** Dynatrace accepted the call; it answered with no body. */
		success: true;
	};
	'metrics.deleteMany': {
		/** Dynatrace accepted the call; it answered with no body. */
		success: true;
	};
	'metrics.get': DynatraceMetricV2GetDescriptorMetricDescriptor;
	'metrics.ingest': DynatraceMetricV2PostIngestMetricsValidationResponse;
	'metrics.list': DynatraceMetricV2GetAllMetricsMetricDescriptorCollection;
	'metrics.query': DynatraceMetricV2GetDataPointsMetricData;
	'networkZones.delete': {
		/** Dynatrace accepted the call; it answered with no body. */
		success: true;
	};
	'networkZones.get': DynatraceNetworkZonesGetNetworkZoneNetworkZone;
	'networkZones.getSettings': DynatraceNetworkZonesGetGlobalConfigNetworkZoneSettings;
	'networkZones.list': DynatraceNetworkZonesGetAllNetworkZoneList;
	'networkZones.replace':
		| DynatraceNetworkZonesPutNetworkZoneEntityShortRepresentation
		| {
				/** Dynatrace accepted the call; it answered with no body. */ success: true;
		  };
	'networkZones.updateSettings': {
		/** Dynatrace accepted the call; it answered with no body. */
		success: true;
	};
	'problems.close':
		| DynatraceProblemsV2ProblemsPostCloseProblemCloseResult
		| {
				/** Dynatrace accepted the call; it answered with no body. */ success: true;
		  };
	'problems.comments.create': {
		/** Dynatrace accepted the call; it answered with no body. */
		success: true;
	};
	'problems.comments.delete': {
		/** Dynatrace accepted the call; it answered with no body. */
		success: true;
	};
	'problems.comments.get': DynatraceProblemsV2CommentsGetCommentComment;
	'problems.comments.list': DynatraceProblemsV2CommentsGetAllCommentsList;
	'problems.comments.replace': {
		/** Dynatrace accepted the call; it answered with no body. */
		success: true;
	};
	'problems.get': DynatraceProblemsV2ProblemsGetProblemDetailsProblem;
	'problems.list': DynatraceProblemsV2ProblemsGetProblemsListProblems;
	'settings.listEffectiveValues': DynatraceSettingsObjectsGetEffectiveValuesEffectiveSettingsValuesList;
	'settings.objects.create': Array<DynatraceSettingsObjectsPostObjectSettingsObjectResponse>;
	'settings.objects.delete': {
		/** Dynatrace accepted the call; it answered with no body. */
		success: true;
	};
	'settings.objects.get': DynatraceSettingsObjectsGetObjectSettingsObjectByObjectIdResponse;
	'settings.objects.list': DynatraceSettingsObjectsGetObjectsObjectsList;
	'settings.objects.replace': DynatraceSettingsObjectsPutObjectSettingsObjectResponse;
	'settings.schemas.get': DynatraceSettingsSchemasGetSchemaSchemaDefinitionRestDto;
	'settings.schemas.list': DynatraceSettingsSchemasGetAllSchemaList;
	'tags.create': DynatraceCustomTagsPostTagsAddedEntityTags;
	'tags.deleteMany': DynatraceCustomTagsDelTagsDeletedEntityTags;
	'tags.list': DynatraceCustomTagsGetTagsCustomEntityTags;
};
