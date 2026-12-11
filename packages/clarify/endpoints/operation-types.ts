// Generated from Clarify's OpenAPI spec (https://api.clarify.ai/swagger-json,
// fetched 2026-12-11); clarify-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type ClarifyJsonValue =
	| null
	| boolean
	| number
	| string
	| ClarifyJsonValue[]
	| { [key: string]: ClarifyJsonValue | undefined };

export const CLARIFY_OPERATION_IDS = [
	'activities.list',
	'campaigns.listRecipients',
	'comments.create',
	'comments.delete',
	'comments.get',
	'comments.update',
	'credits.getStats',
	'credits.listPeriods',
	'credits.listUsage',
	'layouts.get',
	'layouts.reset',
	'layouts.update',
	'lists.create',
	'lists.delete',
	'lists.exportRows',
	'lists.get',
	'lists.list',
	'lists.listWorkspace',
	'lists.publish',
	'lists.unpublish',
	'lists.versions.apply',
	'lists.versions.create',
	'lists.versions.get',
	'lists.versions.update',
	'query.run',
	'records.autofill',
	'records.create',
	'records.createMany',
	'records.delete',
	'records.deleteMany',
	'records.get',
	'records.merge',
	'records.relationships.delete',
	'records.relationships.get',
	'records.relationships.update',
	'records.update',
	'records.updateMany',
	'resources.create',
	'resources.get',
	'resources.list',
	'resources.listDeleted',
	'resources.listFromList',
	'schemas.createFields',
	'schemas.createObject',
	'schemas.deleteObject',
	'schemas.getObject',
	'schemas.getObjectRules',
	'schemas.list',
	'schemas.listActivities',
	'schemas.listObjects',
	'tasks.getStatus',
	'users.get',
	'users.getCurrent',
	'users.list',
	'workspaces.get',
	'workspaces.list',
] as const;

export type ClarifyOperationId = (typeof CLARIFY_OPERATION_IDS)[number];

/** The new fields, keyed by field slug. Each value is a JSON Schema property document. Fails if the slug already exists. */
export type ClarifyCreateSchemaFieldsDtoInput = Record<
	string,
	{
		type?:
			| 'string'
			| 'number'
			| 'integer'
			| 'boolean'
			| 'object'
			| 'array'
			| 'null'
			| Array<
					| 'string'
					| 'number'
					| 'integer'
					| 'boolean'
					| 'object'
					| 'array'
					| 'null'
			  >;
		title?: string;
		description?: string;
		format?: string;
		enum?: Array<(string | number | boolean) | null>;
		oneOf?: Array<Record<string, ClarifyJsonValue>>;
		not?: Record<string, ClarifyJsonValue>;
		required?: Array<string>;
		additionalProperties?: boolean;
		properties?: Record<string, Record<string, ClarifyJsonValue>>;
		default?: (string | number | boolean) | null;
		minimum?: number;
		maximum?: number;
		minLength?: number;
		maxLength?: number;
		pattern?: string;
		readOnly?: boolean;
		xClarifyPresentation?: Record<string, ClarifyJsonValue>;
		xClarifyFormatting?: Record<string, ClarifyJsonValue>;
		xClarifyEnumMetadata?: Record<
			string,
			{
				id?: string;
				rank?: number;
				color?:
					| 'red'
					| 'orange'
					| 'amber'
					| 'yellow'
					| 'lime'
					| 'green'
					| 'emerald'
					| 'teal'
					| 'cyan'
					| 'sky'
					| 'blue'
					| 'indigo'
					| 'violet'
					| 'purple'
					| 'fuchsia'
					| 'pink'
					| 'rose'
					| 'neutral';
			}
		>;
		xClarifyAIField?: ClarifyJsonValue;
		xClarifyAutofill?: ClarifyJsonValue;
		xClarifyUnique?: boolean;
		xClarifyAIDescription?: string;
		xClarifyDocs?: string;
		xClarifyRelationship?: ClarifyJsonValue;
		xClarifyProtected?: boolean;
		/** The field this relationship creates on the related object, at the slug `xClarifyRelationship.field` names. Required on a relationship field and rejected on any other. Not stored: the counterpart reads back as a field of the related object. */
		counterpart?: {
			/** The title of the field created on the related object. */
			title: string;
		};
	}
>;

export type ClarifyActivitiesPageResponse = {
	/** Pagination links. */
	links?: {
		/** URL of the next page, or `null` on the last page. */
		next?: string | null;
	} | null;
	/** The page of resources. */
	data?: Array<{
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: {
			/** The change event. */
			event?: {
				/** The unique ID of the event. */
				_id?: string | null;
				/** When the event occurred. */
				_created_at?: string | null;
				/** The kind of change the event represents. */
				type?: string | null;
				/** Who or what triggered the change. */
				actor?: {
					/** The ID of the record this item refers to, or `null` if anonymous. */
					_id?: string | null;
					/** The anonymous identifier for the item when no record ID is known, or `null`. */
					anonymous_id?: string | null;
					/** The object type of the item, e.g. `person`. */
					entity?: string | null;
					/** A snapshot of the item’s field values at the time of the event. */
					data?: Record<string, ClarifyJsonValue> | null;
					/** The list of field-level changes the event applied to the item. */
					diff?: Array<{
						/** The kind of change: `add`, `update`, or `delete`. */
						op?: string | null;
						/** The path to the changed field within the record, as a list of keys and array indices. */
						path?: Array<string | number> | null;
						/** The new value at the path. */
						val?: ClarifyJsonValue | null;
						/** The previous value at the path, if the change replaced an existing value. */
						oldVal?: ClarifyJsonValue | null;
					}> | null;
					/** The identifier of the source that produced the event (e.g. an integration), or `null`. */
					source_id?: string | null;
					/** The channel a Rep write came over (e.g. `imessage`), absent for writes not made over a channel. */
					channel?: string | null;
				} | null;
				/** The record the change was applied to; may be absent on partial stored events. */
				object?: {
					/** The ID of the record this item refers to, or `null` if anonymous. */
					_id?: string | null;
					/** The anonymous identifier for the item when no record ID is known, or `null`. */
					anonymous_id?: string | null;
					/** The object type of the item, e.g. `person`. */
					entity?: string | null;
					/** A snapshot of the item’s field values at the time of the event. */
					data?: Record<string, ClarifyJsonValue> | null;
					/** The list of field-level changes the event applied to the item. */
					diff?: Array<{
						/** The kind of change: `add`, `update`, or `delete`. */
						op?: string | null;
						/** The path to the changed field within the record, as a list of keys and array indices. */
						path?: Array<string | number> | null;
						/** The new value at the path. */
						val?: ClarifyJsonValue | null;
						/** The previous value at the path, if the change replaced an existing value. */
						oldVal?: ClarifyJsonValue | null;
					}> | null;
				} | null;
				/** The relationship field involved, for relationship-change events. */
				relationship?: string | null;
				/** The related record referenced by the change, for relationship events. */
				ref?: {
					/** The ID of the record this item refers to, or `null` if anonymous. */
					_id?: string | null;
					/** The anonymous identifier for the item when no record ID is known, or `null`. */
					anonymous_id?: string | null;
					/** The object type of the item, e.g. `person`. */
					entity?: string | null;
					/** A snapshot of the item’s field values at the time of the event. */
					data?: Record<string, ClarifyJsonValue> | null;
					/** The list of field-level changes the event applied to the item. */
					diff?: Array<{
						/** The kind of change: `add`, `update`, or `delete`. */
						op?: string | null;
						/** The path to the changed field within the record, as a list of keys and array indices. */
						path?: Array<string | number> | null;
						/** The new value at the path. */
						val?: ClarifyJsonValue | null;
						/** The previous value at the path, if the change replaced an existing value. */
						oldVal?: ClarifyJsonValue | null;
					}> | null;
				} | null;
				/** The source records merged into the object, for merge events and the relationship events a merge writes. */
				refs?: Array<{
					/** The ID of the record this item refers to, or `null` if anonymous. */
					_id?: string | null;
					/** The anonymous identifier for the item when no record ID is known, or `null`. */
					anonymous_id?: string | null;
					/** The object type of the item, e.g. `person`. */
					entity?: string | null;
					/** A snapshot of the item’s field values at the time of the event. */
					data?: Record<string, ClarifyJsonValue> | null;
					/** The list of field-level changes the event applied to the item. */
					diff?: Array<{
						/** The kind of change: `add`, `update`, or `delete`. */
						op?: string | null;
						/** The path to the changed field within the record, as a list of keys and array indices. */
						path?: Array<string | number> | null;
						/** The new value at the path. */
						val?: ClarifyJsonValue | null;
						/** The previous value at the path, if the change replaced an existing value. */
						oldVal?: ClarifyJsonValue | null;
					}> | null;
				}> | null;
				/** The origin record, for merge events. */
				origin?: {
					/** The ID of the record this item refers to, or `null` if anonymous. */
					_id?: string | null;
					/** The anonymous identifier for the item when no record ID is known, or `null`. */
					anonymous_id?: string | null;
					/** The object type of the item, e.g. `person`. */
					entity?: string | null;
					/** A snapshot of the item’s field values at the time of the event. */
					data?: Record<string, ClarifyJsonValue> | null;
					/** The list of field-level changes the event applied to the item. */
					diff?: Array<{
						/** The kind of change: `add`, `update`, or `delete`. */
						op?: string | null;
						/** The path to the changed field within the record, as a list of keys and array indices. */
						path?: Array<string | number> | null;
						/** The new value at the path. */
						val?: ClarifyJsonValue | null;
						/** The previous value at the path, if the change replaced an existing value. */
						oldVal?: ClarifyJsonValue | null;
					}> | null;
				} | null;
				/** The target record, for merge events. */
				target?: {
					/** The ID of the record this item refers to, or `null` if anonymous. */
					_id?: string | null;
					/** The anonymous identifier for the item when no record ID is known, or `null`. */
					anonymous_id?: string | null;
					/** The object type of the item, e.g. `person`. */
					entity?: string | null;
					/** A snapshot of the item’s field values at the time of the event. */
					data?: Record<string, ClarifyJsonValue> | null;
					/** The list of field-level changes the event applied to the item. */
					diff?: Array<{
						/** The kind of change: `add`, `update`, or `delete`. */
						op?: string | null;
						/** The path to the changed field within the record, as a list of keys and array indices. */
						path?: Array<string | number> | null;
						/** The new value at the path. */
						val?: ClarifyJsonValue | null;
						/** The previous value at the path, if the change replaced an existing value. */
						oldVal?: ClarifyJsonValue | null;
					}> | null;
				} | null;
			} | null;
			/** Events with the same key may be shown as one activity, but only when they are adjacent in the feed. */
			aggKey?: string | null;
		} | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	}> | null;
};

export type ClarifyAsyncTaskResponse = {
	/** The resource. */
	data?: {
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: {
			/** The unique ID of the async task. */
			_id?: string | null;
			/** The ID of the user the task belongs to, or of the API key that started it when the key has no user. */
			user_id?: string | null;
			/** The kind of work the task performs. */
			type?: string | null;
			/** The number of units processed so far, or `null` if not yet reported. */
			progress?: number | null;
			/** The total number of units to process, or `null` if not yet known. */
			total?: number | null;
			/** Task-specific metadata; the shape depends on the task `type`. */
			metadata?: ClarifyJsonValue | null;
			/** ISO 8601 timestamp of when the task was queued, or `null` if not yet queued. */
			queued_at?: string | null;
			/** ISO 8601 timestamp of when the task started running, or `null` if not yet started. */
			started_at?: string | null;
			/** ISO 8601 timestamp of when the task completed successfully or was canceled, or `null` if not yet completed. A canceled task says so in its `metadata`. */
			completed_at?: string | null;
			/** ISO 8601 timestamp of when the task failed, or `null` if it has not failed. */
			failed_at?: string | null;
			/** The error code if the task failed, or `null` if it did not fail. */
			error_code?: string | null;
			/** When the task was last updated. */
			_updated_at?: string | null;
			/** When the task was created. */
			_created_at?: string | null;
		} | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	} | null;
};

export type ClarifyAutofillTriggerResponseDto = {
	/** The plan for this call. Fields with a `record_count` above 0 started. */
	meta?: {
		/** The most credits the run can spend. Only records a fill succeeds on are charged. */
		credits?: number | null;
		/** The records sent to enrichment. Each counts against the advanced enrichment quota. */
		enrichment_records?: number | null;
		/** The plan for each requested field. */
		fields?: Array<{
			/** The field slug. */
			field?: string | null;
			/** How the field is filled: `enrichment`, `ai` or `computation` (a formula). */
			type?: string | null;
			/** The records this field runs on. It is lower than requested when `max_credits` ran out. It is also lower when `only_empty` skipped records that already have a value (for enrichment, records where every requested enrichment field has one), or, for AI fields, when an AI run on a record started in… */
			record_count?: number | null;
			/** The most credits this field can spend. */
			credits?: number | null;
		}> | null;
	} | null;
};

export type ClarifyBillingCreditStatsDto = {
	/** The credits the plan includes for the current period. */
	allowed?: number | null;
	/** The credits spent in the current period. */
	used?: number | null;
	/** The included credits left in the current period. Negative when the workspace is in overage. */
	remaining?: number | null;
	/** Whether the workspace may spend past its included credits. */
	overagesAllowed?: boolean | null;
	/** The overage spend in the current period, in US dollars. */
	overageSpend?: number | null;
	/** The overage spend cap in whole US dollars. Null when there is no cap. */
	overageSpendLimit?: number | null;
	/** The cost of one overage credit, in US dollars. */
	overageCreditCost?: number | null;
	/** The current billing period. */
	currentPeriod?: {
		/** The start of the period. */
		start?: string | null;
		/** When the period ends and the included credits reset. */
		end?: string | null;
	} | null;
	/** The billing month that member spend limits count against. */
	seatLimitPeriod?: {
		/** The start of the month. */
		start?: string | null;
		/** The last day of the month, inclusive. */
		end?: string | null;
		/** When the next month starts. */
		resetsAt?: string | null;
	} | null;
	/** The credits the calling user spent in the spend limit month. Zero when the caller has no spend limit, is an API key with no user, or the split by member is unavailable. */
	userSpend?: number | null;
	/** The calling user's spend limit in credits. Null when no limit applies. */
	seatLimit?: number | null;
};

export type ClarifyBillingCreditUsageDto = Array<{
	/** The UTC day, in YYYY-MM-DD format. */
	day?: string | null;
	/** The total credits spent on the day. */
	credits?: number | null;
	/** The spend split by feature, keyed by feature name, such as "Agents" or "Workflows". */
	breakdown?: Record<
		string,
		{
			/** The credits this feature spent on the day. */
			credits?: number | null;
			/** The number of charged actions this feature ran on the day. */
			usage?: number | null;
			/** The spend split by source, keyed by source ID. Present only when the caller can manage billing, and only for features with a source. API keys never receive it. */
			sources?: Record<
				string,
				{
					/** The name of the agent, workflow, campaign, or AI field that spent the credits. */
					name?: string | null;
					/** The credits this source spent on the day. */
					credits?: number | null;
					/** The number of charged actions this source ran on the day. */
					usage?: number | null;
					/** Extra counters for the source, keyed by metric name. Absent when the source records none. */
					metrics?: Record<string, number> | null;
				}
			> | null;
			/** The spend split by member, keyed by user ID. Present only when the caller can manage billing. API keys never receive it. */
			users?: Record<
				string,
				{
					/** The credits this member spent on the day. */
					credits?: number | null;
					/** The number of charged actions this member started on the day. */
					usage?: number | null;
				}
			> | null;
		}
	> | null;
}>;

export type ClarifyBillingCreditUsagePeriodsDto = Array<{
	/** The start of the period. */
	start?: string | null;
	/** The end of the period. Usage on this day counts toward it. */
	end?: string | null;
	/** The total credits spent in the period. */
	used?: number | null;
}>;

export type ClarifyBulkRecordResponse = {
	/** Pagination links. */
	links?: {
		/** URL of the next page, or `null` on the last page. */
		next?: string | null;
		/** URL of the previous page, or `null` on the first page. */
		prev?: string | null;
	} | null;
	/** Pagination metadata. */
	meta?: {
		/** Total number of records across all pages. */
		total_records?: number | null;
		/** Total number of pages at the current page size. */
		total_pages?: number | null;
	} | null;
	/** The page of resources. */
	data?: Array<{
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: Record<string, ClarifyJsonValue> | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	}> | null;
};

export type ClarifyCommentRow = {
	/** The unique ID of the comment. Generated by the server when omitted on create. */
	_id?: string | null;
	/** The comment body, as a non-empty array of rich-text (BlockNote) nodes. */
	message?: Array<Record<string, ClarifyJsonValue>> | null;
	/** The unique ID of the record the comment is attached to. */
	owner_id?: string | null;
	/** The object type of the record the comment is attached to. Must be an object that supports comments (e.g. `person`, `deal`, `task`, or a custom object such as `c_dog`). Lead-finder records (`tam_person`, `tam_company`) cannot be commented on. */
	entity?: string | null;
	/** The time the comment was created. */
	_created_at?: string | null;
	/** The ID of the user or agent that created the comment. */
	_created_by?: string | null;
	/** The time the comment was last edited, or `null` if it has never been edited. */
	_updated_at?: string | null;
	/** The ID of the user or agent that last edited the comment, or `null` if it has never been edited. */
	_updated_by?: string | null;
	/** The meeting recording the comment points at. Only set on a comment on a meeting. */
	meeting_recording_id?: string | null;
	/** Where the comment points in the recording, in milliseconds from its start. Requires `meeting_recording_id`. */
	start_time_ms?: number | null;
	/** The end of the recording range the comment covers, in milliseconds. Omit for a single moment. Must be after `start_time_ms`. */
	end_time_ms?: number | null;
};

export type ClarifyCreateRecordResponse = {
	/** The resource. */
	data?: {
		/** The resource type, e.g. `person` or `deal`. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: Record<string, ClarifyJsonValue> | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<
			string,
			{
				/** A single resource reference, an array of references, or `null` when the relationship is empty. */
				data?:
					| (
							| {
									/** The type of the referenced resource. */
									type?: string | null;
									/** The unique ID of the referenced resource. */
									id?: string | null;
							  }
							| Array<{
									/** The type of the referenced resource. */
									type?: string | null;
									/** The unique ID of the referenced resource. */
									id?: string | null;
							  }>
					  )
					| null;
				/** Metadata about the relationship. */
				meta?: {
					/** Total number of related records for a to-many relationship, independent of the number embedded in `data` (which is capped). */
					count?: number | null;
				} | null;
			}
		> | null;
	} | null;
};

export type ClarifyLayoutResponseDto = {
	/** The unique ID of the layout. */
	_id?: string | null;
	/** The layout’s UI tree, shaped by the layout ID (app navigation, a record page, or a list). */
	tree?:
		| (
				| {
						version?: number | null;
						children?: Array<{
							id?: string | null;
							type?: string | null;
							props?: {
								name?: string | null;
								key?: string | null;
								hidden?: boolean | null;
							} | null;
							children?: Array<{
								id?: string | null;
								type?: string | null;
								props?:
									| (
											| {
													entity?: string | null;
											  }
											| {
													route?: string | null;
											  }
									  )
									| null;
							}> | null;
						}> | null;
				  }
				| {
						version?: number | null;
						children?: Array<
							| {
									id?: string | null;
									type?: string | null;
									children?: Array<{
										id?: string | null;
										type?: string | null;
										props?:
											| (
													| {
															kind?: string | null;
															name?: string | null;
													  }
													| {
															kind?: string | null;
															name?: string | null;
															field?: string | null;
															personField?: string | null;
															label?: string | null;
													  }
													| {
															kind?: string | null;
															name?: string | null;
															relationshipSlug?: string | null;
															listId?: string | null;
															versionId?: string | null;
															label?: string | null;
													  }
											  )
											| null;
									}> | null;
							  }
							| {
									id?: string | null;
									type?: string | null;
									children?: Array<{
										id?: string | null;
										type?: string | null;
										children?: Array<{
											id?: string | null;
											type?: string | null;
											props?: {
												fieldSlug?: string | null;
											} | null;
										}> | null;
									}> | null;
							  }
							| {
									id?: string | null;
									type?: string | null;
									children?: Array<
										| {
												id?: string | null;
												type?: string | null;
												props?: {
													name?: string | null;
												} | null;
												children?: Array<{
													id?: string | null;
													type?: string | null;
													props?: {
														fieldSlug?: string | null;
													} | null;
												}> | null;
										  }
										| {
												id?: string | null;
												type?: string | null;
												props?: {
													name?: string | null;
												} | null;
										  }
										| {
												id?: string | null;
												type?: string | null;
										  }
										| {
												id?: string | null;
												type?: string | null;
												props?: {
													name?: string | null;
													relationshipSlug?: string | null;
												} | null;
										  }
									> | null;
							  }
							| {
									id?: string | null;
									type?: string | null;
									children?: Array<{
										id?: string | null;
										type?: string | null;
										props?: {
											fieldSlug?: string | null;
										} | null;
									}> | null;
							  }
						> | null;
				  }
				| {
						version?: number | null;
						children?: Array<{
							id?: string | null;
							type?: string | null;
							props?: {
								name?: string | null;
							} | null;
							children?: Array<{
								id?: string | null;
								type?: string | null;
								props?: {
									entity?: string | null;
									listId?: string | null;
								} | null;
							}> | null;
						}> | null;
				  }
		  )
		| null;
	/** The ID of the user who created the layout, if any. */
	_created_by?: string | null;
	/** The ID of the user who last updated the layout, if any. */
	_updated_by?: string | null;
	/** When the layout was created, or null if never persisted. */
	_created_at?: string | null;
	/** When the layout was last updated, or null if never persisted. */
	_updated_at?: string | null;
};

export type ClarifyListOfActivitiesResponse = {
	/** Pagination links. */
	links?: {
		/** URL of the next page, or `null` on the last page. */
		next?: string | null;
		/** URL of the previous page, or `null` on the first page. */
		prev?: string | null;
	} | null;
	/** Pagination metadata. */
	meta?: {
		/** Total number of records across all pages. */
		total_records?: number | null;
		/** Total number of pages at the current page size. */
		total_pages?: number | null;
	} | null;
	/** The page of resources. */
	data?: Array<{
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: {
			/** The ID of the earliest event in the grouped activity. */
			_id?: string | null;
			/** The time the earliest event in the group was created. */
			_created_at?: string | null;
			/** The key the events were grouped by, combining the record and change type. */
			aggKey?: string | null;
			/** The change events that make up this activity. */
			data?: Array<{
				/** The unique ID of the event. */
				_id?: string | null;
				/** When the event occurred. */
				_created_at?: string | null;
				/** The kind of change the event represents. */
				type?: string | null;
				/** Who or what triggered the change. */
				actor?: {
					/** The ID of the record this item refers to, or `null` if anonymous. */
					_id?: string | null;
					/** The anonymous identifier for the item when no record ID is known, or `null`. */
					anonymous_id?: string | null;
					/** The object type of the item, e.g. `person`. */
					entity?: string | null;
					/** A snapshot of the item’s field values at the time of the event. */
					data?: Record<string, ClarifyJsonValue> | null;
					/** The list of field-level changes the event applied to the item. */
					diff?: Array<{
						/** The kind of change: `add`, `update`, or `delete`. */
						op?: string | null;
						/** The path to the changed field within the record, as a list of keys and array indices. */
						path?: Array<string | number> | null;
						/** The new value at the path. */
						val?: ClarifyJsonValue | null;
						/** The previous value at the path, if the change replaced an existing value. */
						oldVal?: ClarifyJsonValue | null;
					}> | null;
					/** The identifier of the source that produced the event (e.g. an integration), or `null`. */
					source_id?: string | null;
					/** The channel a Rep write came over (e.g. `imessage`), absent for writes not made over a channel. */
					channel?: string | null;
				} | null;
				/** The record the change was applied to; may be absent on partial stored events. */
				object?: {
					/** The ID of the record this item refers to, or `null` if anonymous. */
					_id?: string | null;
					/** The anonymous identifier for the item when no record ID is known, or `null`. */
					anonymous_id?: string | null;
					/** The object type of the item, e.g. `person`. */
					entity?: string | null;
					/** A snapshot of the item’s field values at the time of the event. */
					data?: Record<string, ClarifyJsonValue> | null;
					/** The list of field-level changes the event applied to the item. */
					diff?: Array<{
						/** The kind of change: `add`, `update`, or `delete`. */
						op?: string | null;
						/** The path to the changed field within the record, as a list of keys and array indices. */
						path?: Array<string | number> | null;
						/** The new value at the path. */
						val?: ClarifyJsonValue | null;
						/** The previous value at the path, if the change replaced an existing value. */
						oldVal?: ClarifyJsonValue | null;
					}> | null;
				} | null;
				/** The relationship field involved, for relationship-change events. */
				relationship?: string | null;
				/** The related record referenced by the change, for relationship events. */
				ref?: {
					/** The ID of the record this item refers to, or `null` if anonymous. */
					_id?: string | null;
					/** The anonymous identifier for the item when no record ID is known, or `null`. */
					anonymous_id?: string | null;
					/** The object type of the item, e.g. `person`. */
					entity?: string | null;
					/** A snapshot of the item’s field values at the time of the event. */
					data?: Record<string, ClarifyJsonValue> | null;
					/** The list of field-level changes the event applied to the item. */
					diff?: Array<{
						/** The kind of change: `add`, `update`, or `delete`. */
						op?: string | null;
						/** The path to the changed field within the record, as a list of keys and array indices. */
						path?: Array<string | number> | null;
						/** The new value at the path. */
						val?: ClarifyJsonValue | null;
						/** The previous value at the path, if the change replaced an existing value. */
						oldVal?: ClarifyJsonValue | null;
					}> | null;
				} | null;
				/** The source records merged into the object, for merge events and the relationship events a merge writes. */
				refs?: Array<{
					/** The ID of the record this item refers to, or `null` if anonymous. */
					_id?: string | null;
					/** The anonymous identifier for the item when no record ID is known, or `null`. */
					anonymous_id?: string | null;
					/** The object type of the item, e.g. `person`. */
					entity?: string | null;
					/** A snapshot of the item’s field values at the time of the event. */
					data?: Record<string, ClarifyJsonValue> | null;
					/** The list of field-level changes the event applied to the item. */
					diff?: Array<{
						/** The kind of change: `add`, `update`, or `delete`. */
						op?: string | null;
						/** The path to the changed field within the record, as a list of keys and array indices. */
						path?: Array<string | number> | null;
						/** The new value at the path. */
						val?: ClarifyJsonValue | null;
						/** The previous value at the path, if the change replaced an existing value. */
						oldVal?: ClarifyJsonValue | null;
					}> | null;
				}> | null;
				/** The origin record, for merge events. */
				origin?: {
					/** The ID of the record this item refers to, or `null` if anonymous. */
					_id?: string | null;
					/** The anonymous identifier for the item when no record ID is known, or `null`. */
					anonymous_id?: string | null;
					/** The object type of the item, e.g. `person`. */
					entity?: string | null;
					/** A snapshot of the item’s field values at the time of the event. */
					data?: Record<string, ClarifyJsonValue> | null;
					/** The list of field-level changes the event applied to the item. */
					diff?: Array<{
						/** The kind of change: `add`, `update`, or `delete`. */
						op?: string | null;
						/** The path to the changed field within the record, as a list of keys and array indices. */
						path?: Array<string | number> | null;
						/** The new value at the path. */
						val?: ClarifyJsonValue | null;
						/** The previous value at the path, if the change replaced an existing value. */
						oldVal?: ClarifyJsonValue | null;
					}> | null;
				} | null;
				/** The target record, for merge events. */
				target?: {
					/** The ID of the record this item refers to, or `null` if anonymous. */
					_id?: string | null;
					/** The anonymous identifier for the item when no record ID is known, or `null`. */
					anonymous_id?: string | null;
					/** The object type of the item, e.g. `person`. */
					entity?: string | null;
					/** A snapshot of the item’s field values at the time of the event. */
					data?: Record<string, ClarifyJsonValue> | null;
					/** The list of field-level changes the event applied to the item. */
					diff?: Array<{
						/** The kind of change: `add`, `update`, or `delete`. */
						op?: string | null;
						/** The path to the changed field within the record, as a list of keys and array indices. */
						path?: Array<string | number> | null;
						/** The new value at the path. */
						val?: ClarifyJsonValue | null;
						/** The previous value at the path, if the change replaced an existing value. */
						oldVal?: ClarifyJsonValue | null;
					}> | null;
				} | null;
			}> | null;
		} | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	}> | null;
};

export type ClarifyListOfCampaignRecipientsResponse = {
	/** Pagination links. */
	links?: {
		/** URL of the next page, or `null` on the last page. */
		next?: string | null;
		/** URL of the previous page, or `null` on the first page. */
		prev?: string | null;
	} | null;
	meta?: {
		total_records?: number | null;
		total_pages?: number | null;
		total_unfiltered?: number | null;
		campaign_enabled?: boolean | null;
		list_evaluation_status?: string | null;
		list_member_count?: number | null;
		/** Recipients who joined from the campaign’s list, ignoring filters. Null when the campaign has no list. */
		list_recipient_count?: number | null;
	} | null;
	/** The page of resources. */
	data?: Array<{
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: {
			/** The ID of this recipient’s run through the campaign. Use it to fetch the full engagement timeline. */
			workflow_run_id?: string | null;
			/** The recipient. Null when the run has no linked person record, or that record no longer exists. */
			person?: {
				/** The unique ID of the person record. */
				_id?: string | null;
				/** The person’s name, or null when the record has no name set. */
				name?: {
					/** The person’s first name. */
					first_name?: string | null;
					/** The person’s last name. */
					last_name?: string | null;
					/** The person’s full name (first and last combined). */
					full_name?: string | null;
				} | null;
				/** The person’s email addresses. The campaign sends to the first item. */
				email_addresses?: {
					items?: Array<string> | null;
				} | null;
				/** URL of the person’s profile image, or null when they have none. */
				avatar_url?: string | null;
				/** The person’s job title, or null when not known. */
				job_title?: string | null;
				/** ID of the company this person belongs to, or null when unaffiliated. */
				company_id?: string | null;
				/** The person’s LinkedIn profile handle, or null when they have none. */
				linkedin?: string | null;
			} | null;
			/** The raw workflow-run state of this recipient’s campaign run. For the delivery status shown in the app, use `filter[status]` to query instead. */
			status?: string | null;
			/** Unix timestamp (ms) at which a waiting run resumes, or null when the run is not waiting. */
			resume_at?: number | null;
			/** The campaign step the recipient is currently waiting on, or null when the run is not waiting. */
			current_block_id?: string | null;
			/** Why the recipient’s current LinkedIn step is waiting. Null when the run is not waiting on a LinkedIn step. `resume_at` says when the step runs again. */
			linkedin_wait?: {
				/** Why the step waits: `awaiting_acceptance` while an invite is out, `send_window_closed` outside the campaign’s sending hours, `deferred` when LinkedIn pacing or limits hold the step, or `withdrawing` when an invite timed out and pacing or limits hold its withdrawal. */
				reason?: string | null;
				/** A readable explanation of a `deferred` or `withdrawing` wait, for example “LinkedIn is not taking an invite to this person yet”. Null for other waits. The wording can change. */
				detail?: string | null;
				/** A stable name for the `detail` of a `deferred` or `withdrawing` wait. Match on this instead of `detail`. Null for other waits and for a wait whose reason is unknown. */
				code?: string | null;
			} | null;
			/** True while the campaign’s daily limit on new people holds this recipient’s first step. `resume_at` says when the step starts. */
			held_by_daily_limit?: boolean | null;
			/** Whether the recipient’s run still has an email or LinkedIn step to send. A delay with no step after it does not count. */
			has_unsent_step?: boolean | null;
			/** When the recipient entered the campaign. */
			started_at?: string | null;
			/** When the recipient’s run finished, or null while still active. */
			ended_at?: string | null;
			/** Why the run ended (for example a reply or an unsubscribe), or null while still active. */
			exit_reason?: string | null;
			/** The campaign step at which the run ended, or null. */
			exit_block_id?: string | null;
			/** Whether the recipient was added to the campaign individually. False when they joined from the campaign’s list. */
			is_bespoke?: boolean | null;
			/** Whether the recipient opened at least one campaign email. */
			has_opened?: boolean | null;
			/** Whether the recipient clicked a link in a campaign email. */
			has_clicked?: boolean | null;
			/** Whether the recipient replied to a campaign email. */
			has_replied?: boolean | null;
			/** Whether the recipient unsubscribed. */
			has_unsubscribed?: boolean | null;
			/** Whether the recipient accepted a LinkedIn connection request from the campaign. */
			has_accepted?: boolean | null;
			/** When the recipient most recently opened, or null if never. */
			last_opened_at?: string | null;
			/** When the recipient most recently clicked a link, or null if never. */
			last_clicked_at?: string | null;
			/** When the recipient most recently replied, or null if never. */
			last_replied_at?: string | null;
			/** When the recipient accepted the LinkedIn connection request, or null if never. */
			last_accepted_at?: string | null;
			/** When this recipient run was created. */
			_created_at?: string | null;
			/** When this recipient run was last updated. */
			_updated_at?: string | null;
		} | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	}> | null;
};

export type ClarifyListOfListsResponse = {
	/** Pagination links. */
	links?: {
		/** URL of the next page, or `null` on the last page. */
		next?: string | null;
		/** URL of the previous page, or `null` on the first page. */
		prev?: string | null;
	} | null;
	/** Pagination metadata. */
	meta?: {
		/** Total number of records across all pages. */
		total_records?: number | null;
		/** Total number of pages at the current page size. */
		total_pages?: number | null;
	} | null;
	/** The page of resources. */
	data?: Array<{
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: {
			/** The unique ID of the list. */
			_id?: string | null;
			/** The ID of the user who created the list. */
			user_id?: string | null;
			/** The object type whose records the list holds, e.g. `deal`. */
			entity?: string | null;
			/** The display name of the list. */
			title?: string | null;
			/** The emoji shown next to the list, or `null` if unset. */
			emoji?: string | null;
			/** A short description of the list. */
			description?: string | null;
			/** The list type: `dynamic` (membership derives from a SQL query), `static` (an explicit set of records), or `default` (the object’s built-in list). */
			type?: string | null;
			/** Whether the list is a `draft` or `published`. */
			state?: string | null;
			/** How the list is rendered in the app: `table`, `board`, or `grid`. A `grid` list shows as a table where the grid is not offered. */
			layout?: string | null;
			/** View-level display options such as column widths and layout. */
			options?: {
				/** For board layout, the field path whose values group records into columns. */
				segmentedByInBoard?: string | null;
				/** Whether field names are shown on cards in board layout. */
				showFieldNamesInBoard?: boolean | null;
				/** Table column pixel widths, keyed by field path. Absent keys use the default width. */
				columnWidths?: Record<string, number> | null;
				/** The aggregation metric shown in the table footer for each column, keyed by field path (e.g. `sum`, `count`). */
				columnMetrics?: Record<string, string> | null;
				/** Board columns hidden from view, keyed by segment field path; each value lists the hidden enum values for that field (`null` is the "Unassigned" column). */
				hiddenBoardColumns?: Record<string, Array<string | null>> | null;
				/** Whether the primary (first) cell is hidden on cards in board layout. */
				hiddenPrimaryCell?: boolean | null;
				/** For Lead Finder company searches, the settings of the similar companies search. */
				lookalike?: {
					/** The companies the search is like, at most 10: CRM company ids, Lead Finder company ids, or domains, with the names shown for them. */
					seeds?: Array<{
						value?: string | null;
						label?: string | null;
						/** The matched Lead Finder company's domain, kept so a later run finds the company when its CRM record is gone. */
						domain?: string | null;
					}> | null;
					/** How closely results must match, from 0.25 (broadest) to 1 (closest). */
					strictness?: number | null;
					/** The SQL of each filter the similar companies search added. */
					conditionSql?: Array<string> | null;
				} | null;
			} | null;
			/** For dynamic lists, the SQL query that defines membership; `null` for static and default lists. */
			query?: {
				/** The SQL query that defines the list membership and ordering. */
				sql?: string | null;
				/** The original natural-language query, if the SQL was generated from one. */
				nlq?: string | null;
				/** The view query schema version, used for migrations; an omitted value is treated as version 0 (the oldest). */
				version?: number | null;
				/** Whether the query is slow to evaluate, so membership refreshes at most every 6 hours instead of on every change. Set by Clarify and cleared when the query changes. */
				slow?: boolean | null;
			} | null;
			/** The ID of the user who owns the list, or `null` if unowned. */
			owner_id?: string | null;
			/** The sort position of the list relative to its siblings. */
			rank?: number | null;
			/** The ID of the currently applied list version, or `null`. */
			applied_version_id?: string | null;
			/** For dynamic lists, the `object.field` columns the query filters on, so a record change re-evaluates only lists it can affect; `null` when unknown. Set by Clarify whenever the query changes. */
			filter_fields?: Array<string> | null;
			/** Whether the dynamic list is `idle`, currently `evaluating` its query, or in an `error` state. */
			list_evaluation_status?: string | null;
			/** When the current evaluation started, or `null` if none is running. */
			list_evaluation_started_at?: string | null;
			/** When the list was last evaluated, or `null` if never. */
			last_list_evaluation_at?: string | null;
			/** When the list was last updated. */
			_updated_at?: string | null;
			/** The ID of the user who last updated the list. */
			_updated_by?: string | null;
			/** When the list was created. */
			_created_at?: string | null;
			/** The ID of the user who created the list. */
			_created_by?: string | null;
			/** The requesting user's effective access to this list (`owner`, `edit`, `view`, or `none`). */
			effective_access_level?: string | null;
			/** Whether the requesting user is the list owner. Excludes workspace admins, unlike `can_manage_access`. */
			is_owner?: boolean | null;
			/** Whether the requesting user may manage this list's share grants (its owner or a workspace permission-admin today). */
			can_manage_access?: boolean | null;
		} | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	}> | null;
};

export type ClarifyListOfRecordsResponse = {
	/** Pagination links. */
	links?: {
		/** URL of the next page, or `null` on the last page. */
		next?: string | null;
		/** URL of the previous page, or `null` on the first page. */
		prev?: string | null;
	} | null;
	/** Pagination metadata. */
	meta?: {
		/** Total number of records across all pages. */
		total_records?: number | null;
		/** Total number of pages at the current page size. */
		total_pages?: number | null;
	} | null;
	/** The page of resources. */
	data?: Array<{
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: Record<string, ClarifyJsonValue> | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	}> | null;
};

export type ClarifyListOfSchemasResponse = {
	/** Pagination links. */
	links?: {
		/** URL of the next page, or `null` on the last page. */
		next?: string | null;
	} | null;
	/** The page of resources. */
	data?: Array<{
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: Record<string, ClarifyJsonValue> | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	}> | null;
};

export type ClarifyListOfUsersResponse = {
	/** Pagination links. */
	links?: {
		/** URL of the next page, or `null` on the last page. */
		next?: string | null;
		/** URL of the previous page, or `null` on the first page. */
		prev?: string | null;
	} | null;
	/** Pagination metadata. */
	meta?: {
		/** Total number of records across all pages. */
		total_records?: number | null;
		/** Total number of pages at the current page size. */
		total_pages?: number | null;
	} | null;
	/** The page of resources. */
	data?: Array<{
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: {
			/** The unique ID of the user. */
			_id?: string | null;
			/** The user’s name. */
			name?: {
				/** The user’s first name. */
				first_name?: string | null;
				/** The user’s last name. */
				last_name?: string | null;
				/** The user’s full name (first and last combined). */
				full_name?: string | null;
			} | null;
			/** The user’s workspace role, as a single-element array. Humans are `admin` or `member`; `super_admin` is reserved for the seeded system service account. */
			roles?: {
				/** The user’s role, as a single-element array. */
				items?: Array<string> | null;
			} | null;
			/** The user’s email address. */
			email?: string | null;
			/** A URL to the user’s profile picture. */
			profile_picture?: string | null;
			/** Server-derived. True for a non-human service account (an account with no identity provider). Read-only; not a stored column. */
			is_service_account?: boolean | null;
			/** The time the user was added to the workspace. */
			_created_at?: (string | Record<string, ClarifyJsonValue>) | null;
			/** The time the user record was last updated. */
			_updated_at?: (string | Record<string, ClarifyJsonValue>) | null;
			/** The time the user was last active, derived from the later of their most recent sign-in or API key usage. */
			last_active_at?: (string | Record<string, ClarifyJsonValue>) | null;
		} | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	}> | null;
};

export type ClarifyListOfWorkspacesResponseDto = {
	/** Pagination links. */
	links?: {
		/** URL of the next page, or `null` on the last page. */
		next?: string | null;
		/** URL of the previous page, or `null` on the first page. */
		prev?: string | null;
	} | null;
	/** Pagination metadata. */
	meta?: {
		/** Total number of records across all pages. */
		total_records?: number | null;
		/** Total number of pages at the current page size. */
		total_pages?: number | null;
	} | null;
	/** The page of resources. */
	data?: Array<{
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: {
			/** The workspace slug, the `{slug}` segment of the workspace URL. It never changes after creation. */
			slug?: string | null;
			/** The workspace display name. */
			name?: string | null;
			/** The WorkOS organization ID that backs the workspace, used to mint an access token scoped to it. */
			organization_id?: string | null;
			/** The time the workspace was created. */
			created_at?: string | null;
		} | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	}> | null;
};

export type ClarifyListResponse = {
	/** The resource. */
	data?: {
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: {
			/** The unique ID of the list. */
			_id?: string | null;
			/** The ID of the user who created the list. */
			user_id?: string | null;
			/** The object type whose records the list holds, e.g. `deal`. */
			entity?: string | null;
			/** The display name of the list. */
			title?: string | null;
			/** The emoji shown next to the list, or `null` if unset. */
			emoji?: string | null;
			/** A short description of the list. */
			description?: string | null;
			/** The list type: `dynamic` (membership derives from a SQL query), `static` (an explicit set of records), or `default` (the object’s built-in list). */
			type?: string | null;
			/** Whether the list is a `draft` or `published`. */
			state?: string | null;
			/** How the list is rendered in the app: `table`, `board`, or `grid`. A `grid` list shows as a table where the grid is not offered. */
			layout?: string | null;
			/** View-level display options such as column widths and layout. */
			options?: {
				/** For board layout, the field path whose values group records into columns. */
				segmentedByInBoard?: string | null;
				/** Whether field names are shown on cards in board layout. */
				showFieldNamesInBoard?: boolean | null;
				/** Table column pixel widths, keyed by field path. Absent keys use the default width. */
				columnWidths?: Record<string, number> | null;
				/** The aggregation metric shown in the table footer for each column, keyed by field path (e.g. `sum`, `count`). */
				columnMetrics?: Record<string, string> | null;
				/** Board columns hidden from view, keyed by segment field path; each value lists the hidden enum values for that field (`null` is the "Unassigned" column). */
				hiddenBoardColumns?: Record<string, Array<string | null>> | null;
				/** Whether the primary (first) cell is hidden on cards in board layout. */
				hiddenPrimaryCell?: boolean | null;
				/** For Lead Finder company searches, the settings of the similar companies search. */
				lookalike?: {
					/** The companies the search is like, at most 10: CRM company ids, Lead Finder company ids, or domains, with the names shown for them. */
					seeds?: Array<{
						value?: string | null;
						label?: string | null;
						/** The matched Lead Finder company's domain, kept so a later run finds the company when its CRM record is gone. */
						domain?: string | null;
					}> | null;
					/** How closely results must match, from 0.25 (broadest) to 1 (closest). */
					strictness?: number | null;
					/** The SQL of each filter the similar companies search added. */
					conditionSql?: Array<string> | null;
				} | null;
			} | null;
			/** For dynamic lists, the SQL query that defines membership; `null` for static and default lists. */
			query?: {
				/** The SQL query that defines the list membership and ordering. */
				sql?: string | null;
				/** The original natural-language query, if the SQL was generated from one. */
				nlq?: string | null;
				/** The view query schema version, used for migrations; an omitted value is treated as version 0 (the oldest). */
				version?: number | null;
				/** Whether the query is slow to evaluate, so membership refreshes at most every 6 hours instead of on every change. Set by Clarify and cleared when the query changes. */
				slow?: boolean | null;
			} | null;
			/** The ID of the user who owns the list, or `null` if unowned. */
			owner_id?: string | null;
			/** The sort position of the list relative to its siblings. */
			rank?: number | null;
			/** The ID of the currently applied list version, or `null`. */
			applied_version_id?: string | null;
			/** For dynamic lists, the `object.field` columns the query filters on, so a record change re-evaluates only lists it can affect; `null` when unknown. Set by Clarify whenever the query changes. */
			filter_fields?: Array<string> | null;
			/** Whether the dynamic list is `idle`, currently `evaluating` its query, or in an `error` state. */
			list_evaluation_status?: string | null;
			/** When the current evaluation started, or `null` if none is running. */
			list_evaluation_started_at?: string | null;
			/** When the list was last evaluated, or `null` if never. */
			last_list_evaluation_at?: string | null;
			/** When the list was last updated. */
			_updated_at?: string | null;
			/** The ID of the user who last updated the list. */
			_updated_by?: string | null;
			/** When the list was created. */
			_created_at?: string | null;
			/** The ID of the user who created the list. */
			_created_by?: string | null;
			/** The requesting user's effective access to this list (`owner`, `edit`, `view`, or `none`). */
			effective_access_level?: string | null;
			/** Whether the requesting user is the list owner. Excludes workspace admins, unlike `can_manage_access`. */
			is_owner?: boolean | null;
			/** Whether the requesting user may manage this list's share grants (its owner or a workspace permission-admin today). */
			can_manage_access?: boolean | null;
		} | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	} | null;
};

export type ClarifyListVersionResponse = {
	/** The resource. */
	data?: {
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: {
			/** The unique ID of the version. */
			_id?: string | null;
			/** The ID of the list the version belongs to. */
			list_id?: string | null;
			/** The SQL query the list uses once this version is applied, or `null` for no query. */
			query?: {
				/** The SQL query that defines the list membership and ordering. */
				sql?: string | null;
				/** The original natural-language query, if the SQL was generated from one. */
				nlq?: string | null;
				/** The view query schema version, used for migrations; an omitted value is treated as version 0 (the oldest). */
				version?: number | null;
				/** Whether the query is slow to evaluate, so membership refreshes at most every 6 hours instead of on every change. Set by Clarify and cleared when the query changes. */
				slow?: boolean | null;
			} | null;
			/** How the list is rendered once this version is applied: `table`, `board`, or `grid`. A `grid` list shows as a table where the grid is not offered. */
			layout?: string | null;
			/** View-level display options such as column widths and layout. */
			options?: {
				/** For board layout, the field path whose values group records into columns. */
				segmentedByInBoard?: string | null;
				/** Whether field names are shown on cards in board layout. */
				showFieldNamesInBoard?: boolean | null;
				/** Table column pixel widths, keyed by field path. Absent keys use the default width. */
				columnWidths?: Record<string, number> | null;
				/** The aggregation metric shown in the table footer for each column, keyed by field path (e.g. `sum`, `count`). */
				columnMetrics?: Record<string, string> | null;
				/** Board columns hidden from view, keyed by segment field path; each value lists the hidden enum values for that field (`null` is the "Unassigned" column). */
				hiddenBoardColumns?: Record<string, Array<string | null>> | null;
				/** Whether the primary (first) cell is hidden on cards in board layout. */
				hiddenPrimaryCell?: boolean | null;
				/** For Lead Finder company searches, the settings of the similar companies search. */
				lookalike?: {
					/** The companies the search is like, at most 10: CRM company ids, Lead Finder company ids, or domains, with the names shown for them. */
					seeds?: Array<{
						value?: string | null;
						label?: string | null;
						/** The matched Lead Finder company's domain, kept so a later run finds the company when its CRM record is gone. */
						domain?: string | null;
					}> | null;
					/** How closely results must match, from 0.25 (broadest) to 1 (closest). */
					strictness?: number | null;
					/** The SQL of each filter the similar companies search added. */
					conditionSql?: Array<string> | null;
				} | null;
			} | null;
			/** When the version was created. */
			_created_at?: string | null;
			/** The ID of the user who created the version, `workspace_api_key` for an API key with no user, or `null`. */
			_created_by?: string | null;
			/** When the version was last updated. */
			_updated_at?: string | null;
			/** The ID of the user who last updated the version, `workspace_api_key` for an API key with no user, or `null`. */
			_updated_by?: string | null;
		} | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	} | null;
};

export type ClarifyPublicUserResponse = {
	/** The resource. */
	data?: {
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: {
			/** The unique ID of the user. */
			_id?: string | null;
			/** The user’s name. */
			name?: {
				/** The user’s first name. */
				first_name?: string | null;
				/** The user’s last name. */
				last_name?: string | null;
				/** The user’s full name (first and last combined). */
				full_name?: string | null;
			} | null;
			/** The user’s workspace role, as a single-element array. Humans are `admin` or `member`; `super_admin` is reserved for the seeded system service account. */
			roles?: {
				/** The user’s role, as a single-element array. */
				items?: Array<string> | null;
			} | null;
			/** The user’s email address. */
			email?: string | null;
			/** A URL to the user’s profile picture. */
			profile_picture?: string | null;
			/** Server-derived. True for a non-human service account (an account with no identity provider). Read-only; not a stored column. */
			is_service_account?: boolean | null;
			/** The time the user was added to the workspace. */
			_created_at?: (string | Record<string, ClarifyJsonValue>) | null;
			/** The time the user record was last updated. */
			_updated_at?: (string | Record<string, ClarifyJsonValue>) | null;
			/** The time the user was last active, derived from the later of their most recent sign-in or API key usage. */
			last_active_at?: (string | Record<string, ClarifyJsonValue>) | null;
		} | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	} | null;
};

export type ClarifyQueryResponseDto = {
	/** The result rows, one object per row keyed by column name. 64-bit integers, such as `COUNT(*)`, are strings. */
	data?: Array<Record<string, ClarifyJsonValue>> | null;
	links?: {
		/** The URL of the next page of rows, or null on the last page. */
		next?: string | null;
		/** The URL of the previous page of rows, or null on the first page. */
		prev?: string | null;
	} | null;
	meta?: {
		/** The number of rows the query matches across all pages. */
		total_records?: number | null;
		/** The number of pages at this page size. */
		total_pages?: number | null;
		/** The number of rows skipped before this page. */
		offset?: number | null;
		/** The maximum number of rows on a page. */
		limit?: number | null;
	} | null;
};

export type ClarifyRecordResponse = {
	/** The resource. */
	data?: {
		/** The resource type, e.g. `person` or `deal`. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: Record<string, ClarifyJsonValue> | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<
			string,
			{
				/** A single resource reference, an array of references, or `null` when the relationship is empty. */
				data?:
					| (
							| {
									/** The type of the referenced resource. */
									type?: string | null;
									/** The unique ID of the referenced resource. */
									id?: string | null;
							  }
							| Array<{
									/** The type of the referenced resource. */
									type?: string | null;
									/** The unique ID of the referenced resource. */
									id?: string | null;
							  }>
					  )
					| null;
				/** Metadata about the relationship. */
				meta?: {
					/** Total number of related records for a to-many relationship, independent of the number embedded in `data` (which is capped). */
					count?: number | null;
				} | null;
			}
		> | null;
		/** Per-request metadata about the resource. */
		meta?: {
			/** The requesting user's effective access to this record (`owner`, `edit`, `view`, or `none`). */
			effective_access_level?: string | null;
		} | null;
	} | null;
};

export type ClarifyResourceResponse = {
	/** The resource. */
	data?: {
		/** The resource type, e.g. `person` or `deal`. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: Record<string, ClarifyJsonValue> | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<
			string,
			{
				/** A single resource reference, an array of references, or `null` when the relationship is empty. */
				data?:
					| (
							| {
									/** The type of the referenced resource. */
									type?: string | null;
									/** The unique ID of the referenced resource. */
									id?: string | null;
							  }
							| Array<{
									/** The type of the referenced resource. */
									type?: string | null;
									/** The unique ID of the referenced resource. */
									id?: string | null;
							  }>
					  )
					| null;
				/** Metadata about the relationship. */
				meta?: {
					/** Total number of related records for a to-many relationship, independent of the number embedded in `data` (which is capped). */
					count?: number | null;
				} | null;
			}
		> | null;
		/** Per-request metadata about the resource. */
		meta?: {
			/** The requesting user's effective access to this record (`owner`, `edit`, `view`, or `none`). */
			effective_access_level?: string | null;
		} | null;
	} | null;
	/** Related resources requested via `include`. */
	included?: Array<{
		/** The resource type, e.g. `person` or `deal`. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: Record<string, ClarifyJsonValue> | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<
			string,
			{
				/** A single resource reference, an array of references, or `null` when the relationship is empty. */
				data?:
					| (
							| {
									/** The type of the referenced resource. */
									type?: string | null;
									/** The unique ID of the referenced resource. */
									id?: string | null;
							  }
							| Array<{
									/** The type of the referenced resource. */
									type?: string | null;
									/** The unique ID of the referenced resource. */
									id?: string | null;
							  }>
					  )
					| null;
				/** Metadata about the relationship. */
				meta?: {
					/** Total number of related records for a to-many relationship, independent of the number embedded in `data` (which is capped). */
					count?: number | null;
				} | null;
			}
		> | null;
	}> | null;
	/** Response metadata. */
	meta?: Record<string, ClarifyJsonValue> | null;
};

export type ClarifyResourcesResponse = {
	links?: { next?: string | null; prev?: string | null } | null;
	/** The page of resources. */
	data?: Array<{
		/** The resource type, e.g. `person` or `deal`. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: Record<string, ClarifyJsonValue> | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<
			string,
			{
				/** A single resource reference, an array of references, or `null` when the relationship is empty. */
				data?:
					| (
							| {
									/** The type of the referenced resource. */
									type?: string | null;
									/** The unique ID of the referenced resource. */
									id?: string | null;
							  }
							| Array<{
									/** The type of the referenced resource. */
									type?: string | null;
									/** The unique ID of the referenced resource. */
									id?: string | null;
							  }>
					  )
					| null;
				/** Metadata about the relationship. */
				meta?: {
					/** Total number of related records for a to-many relationship, independent of the number embedded in `data` (which is capped). */
					count?: number | null;
				} | null;
			}
		> | null;
	}> | null;
	/** Related resources requested via `include`. */
	included?: Array<{
		/** The resource type, e.g. `person` or `deal`. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: Record<string, ClarifyJsonValue> | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<
			string,
			{
				/** A single resource reference, an array of references, or `null` when the relationship is empty. */
				data?:
					| (
							| {
									/** The type of the referenced resource. */
									type?: string | null;
									/** The unique ID of the referenced resource. */
									id?: string | null;
							  }
							| Array<{
									/** The type of the referenced resource. */
									type?: string | null;
									/** The unique ID of the referenced resource. */
									id?: string | null;
							  }>
					  )
					| null;
				/** Metadata about the relationship. */
				meta?: {
					/** Total number of related records for a to-many relationship, independent of the number embedded in `data` (which is capped). */
					count?: number | null;
				} | null;
			}
		> | null;
	}> | null;
	/** Response metadata. */
	meta?: {
		/** Total number of records across all pages. */
		total_records?: number | null;
	} | null;
};

export type ClarifySchemaFieldsResponseDto = {
	/** The resource. */
	data?: {
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** The created fields as `GET /schemas/objects/{object}` returns them, keyed by field slug. */
		attributes?: Record<string, ClarifyJsonValue> | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	} | null;
};

export type ClarifySchemaResponseDto = {
	/** The resource. */
	data?: {
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: Record<string, ClarifyJsonValue> | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	} | null;
};

export type ClarifySchemaRulesResponseDto = {
	/** The resource. */
	data?: {
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** The object’s required-field rules keyed by rule id. */
		attributes?: Record<
			string,
			{
				if?: {
					required?: Array<string> | null;
					properties?: Record<
						string,
						| {
								const?: (string | number | boolean) | null;
						  }
						| {
								enum?: Array<string | number | boolean> | null;
						  }
						| {
								minimum?: number | null;
						  }
						| {
								maximum?: number | null;
						  }
					> | null;
				} | null;
				then?: {
					required?: Array<string> | null;
				} | null;
				$comment?: string | null;
			}
		> | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	} | null;
};

export type ClarifyWorkspaceResponseDto = {
	/** The resource. */
	data?: {
		/** The resource type; matches the `object` path parameter. */
		type?: string | null;
		/** The unique ID of the resource. */
		id?: string | null;
		/** Field values keyed by field name; available fields depend on the object’s schema. */
		attributes?: {
			/** The workspace slug, the `{slug}` segment of the workspace URL. It never changes after creation. */
			slug?: string | null;
			/** The workspace display name. */
			name?: string | null;
			/** The WorkOS organization ID that backs the workspace, used to mint an access token scoped to it. */
			organization_id?: string | null;
			/** The time the workspace was created. */
			created_at?: string | null;
		} | null;
		/** Related resources keyed by relationship name, present when requested via `include`. */
		relationships?: Record<string, ClarifyJsonValue> | null;
	} | null;
};

export type ClarifyOperationInputs = {
	'activities.list': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the record. */
		record: string;
		/** Cursor pagination, e.g. `page[cursor]=...&page[limit]=100`. */
		page?: {
			/** The opaque cursor of the page to fetch, taken from the previous response’s `links.next`. Omit to fetch the first page. */
			cursor?: string;
			/** The maximum number of records to return per page (up to 500). */
			limit?: number;
		};
		filter?: {
			/** Comma-separated activity types to include, e.g. `filter[type]=clarify:update,comment`. Omit for every type. */
			type?: string;
		};
	};
	'campaigns.listRecipients': {
		/** The unique ID of the campaign. */
		campaignId: string;
		/** Offset pagination, e.g. `page[offset]=0&page[limit]=100`. */
		page?: {
			/** The number of records to skip before the first result. */
			offset?: number;
			/** The maximum number of records to return per page (up to 500). */
			limit?: number;
		};
		/** Sort order, e.g. `sortOrder[column]=_created_at&sortOrder[dir]=DESC`. */
		sortOrder?: {
			/** The field name to sort by. */
			column?: string;
			/** The sort direction. */
			dir?: 'ASC' | 'DESC';
		};
		/** Nested filter object, e.g. `filter[event]=clicked&filter[status]=completed`. */
		filter?: {
			/** Return only recipients in this delivery state, e.g. `filter[status]=completed`. */
			status?:
				| 'scheduled'
				| 'completed'
				| 'paused'
				| 'failed'
				| 'ended_early'
				| 'unsubscribed';
			/** Return only recipients who performed at least one of these engagement events. `replied` covers email and LinkedIn replies, and `accepted` is an accepted LinkedIn connection request. Comma-separated and OR-ed, e.g. `filter[event]=clicked,replied`. */
			event?: Array<'opened' | 'clicked' | 'replied' | 'accepted'>;
			/** Return only recipients whose run ended for one of these reasons, all of which count as `failed`: an email bounce or failed email validation, or a LinkedIn step that could not reach them. Comma-separated and OR-ed, e.g. `filter[exit_reason]=on:linkedin:not-connected,on:linkedin:no-profile`. */
			exit_reason?: Array<
				| 'on:email:bounce'
				| 'on:email:validation-failure'
				| 'on:linkedin:no-profile'
				| 'on:linkedin:inmail-unavailable'
				| 'on:linkedin:not-connected'
				| 'on:linkedin:invite-not-accepted'
				| 'on:linkedin:already-connected'
				| 'on:linkedin:shared-profile'
			>;
			/** Case-insensitive substring match against the recipient’s name or email address. */
			q?: string;
		};
	};
	'comments.create': {
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The unique ID of the comment. Generated by the server when omitted on create. */
		_id?: string;
		/** The comment body, as a non-empty array of rich-text (BlockNote) nodes. */
		message: Array<Record<string, ClarifyJsonValue>>;
		/** The unique ID of the record the comment is attached to. */
		owner_id: string;
		/** The object type of the record the comment is attached to. Must be an object that supports comments (e.g. `person`, `deal`, `task`, or a custom object such as `c_dog`). Lead-finder records (`tam_person`, `tam_company`) cannot be commented on. */
		entity: string;
		/** The meeting recording the comment points at. Only set on a comment on a meeting. */
		meeting_recording_id?: string | null;
		/** Where the comment points in the recording, in milliseconds from its start. Requires `meeting_recording_id`. */
		start_time_ms?: number | null;
		/** The end of the recording range the comment covers, in milliseconds. Omit for a single moment. Must be after `start_time_ms`. */
		end_time_ms?: number | null;
		/** An optional client-supplied ID for the comment creation event; generated by the server when omitted. */
		_event_id?: string;
	};
	'comments.delete': {
		/** The unique ID of the comment. */
		id: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
	};
	'comments.get': {
		/** The unique ID of the comment. */
		id: string;
	};
	'comments.update': {
		/** The unique ID of the comment. */
		id: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The comment body, as a non-empty array of rich-text (BlockNote) nodes. */
		message: Array<Record<string, ClarifyJsonValue>>;
	};
	'credits.getStats': Record<string, never>;
	'credits.listPeriods': {
		/** How many recent periods to return, from 1 to 12. */
		count?: number;
	};
	'credits.listUsage': {
		/** The first UTC day to return, in YYYY-MM-DD format. Send it together with endDate. With neither, the last 28 days are returned. */
		startDate?: string;
		/** The last UTC day to return, inclusive, in YYYY-MM-DD format. At most 1100 days after startDate. */
		endDate?: string;
	};
	'layouts.get': {
		/** The unique ID of the layout. A record page layout is `record-page__{entity}`, for example `record-page__deal`. */
		id: string;
		/** For `app-navigation` only. `user` addresses the signed-in user’s own navigation: the workspace layout with their changes applied. Defaults to `workspace`. */
		scope?: 'user' | 'workspace';
	};
	'layouts.reset': {
		/** The unique ID of the layout. A record page layout is `record-page__{entity}`, for example `record-page__deal`. */
		id: string;
		/** For `app-navigation` only. `user` addresses the signed-in user’s own navigation: the workspace layout with their changes applied. Defaults to `workspace`. */
		scope?: 'user' | 'workspace';
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
	};
	'layouts.update': {
		/** The unique ID of the layout. A record page layout is `record-page__{entity}`, for example `record-page__deal`. */
		id: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The changes to apply. */
		data: {
			/** The resource type; matches the `object` path parameter. */
			type: string;
			/** The unique ID of the resource to update. */
			id: string;
			/** The field values to change, keyed by field name; omitted fields keep their current values. System fields (prefixed with a single `_`) cannot be set. */
			attributes: {
				/** The layout’s UI tree: a recursive structure of nodes describing app navigation, a record page’s regions, or a list’s navigation, depending on the layout ID. */
				tree:
					| {
							version: 2;
							children: Array<{
								id: string;
								type: 'NavGroup';
								props: {
									name: string;
									key: 'pinned' | 'tools' | 'objects' | 'favorites' | 'chats';
									hidden?: boolean;
								};
								children: Array<{
									id: string;
									type: 'NavLink';
									props:
										| {
												entity: string;
										  }
										| {
												route:
													| 'home'
													| 'inbox'
													| 'tasks'
													| 'calendar'
													| 'library'
													| 'skills'
													| 'connectors'
													| 'agents'
													| 'lead-finder'
													| 'campaigns'
													| 'forms'
													| 'workflows'
													| 'signals'
													| 'snippets';
										  };
								}>;
							}>;
					  }
					| {
							version: 1;
							children: Array<
								| {
										id: string;
										type: 'Tabs';
										children: Array<{
											id: string;
											type: 'Tab';
											props:
												| {
														kind: 'overview';
														name: string;
												  }
												| {
														kind: 'emails';
														name: string;
														field?: string;
														personField?: string;
														label?: string;
												  }
												| {
														kind: 'meetings';
														name: string;
														field?: string;
														personField?: string;
														label?: string;
												  }
												| {
														kind: 'attachments';
														name: string;
												  }
												| {
														kind: 'related-records';
														name: string;
														relationshipSlug: string;
														listId?: string | null;
														versionId?: string | null;
														label?: string;
												  }
												| {
														kind: 'campaigns';
														name: string;
												  }
												| {
														kind: 'notes';
														name: string;
												  }
												| {
														kind: 'snippets';
														name: string;
												  };
										}>;
								  }
								| {
										id: string;
										type: 'Widgets';
										children: Array<{
											id: string;
											type: 'FieldsWidget';
											children: Array<{
												id: string;
												type: 'Field';
												props: {
													fieldSlug: string;
												};
											}>;
										}>;
								  }
								| {
										id: string;
										type: 'Sidebar';
										children: Array<
											| {
													id: string;
													type: 'FieldsGroup';
													props: {
														name: string;
													};
													children: Array<{
														id: string;
														type: 'Field';
														props: {
															fieldSlug: string;
														};
													}>;
											  }
											| {
													id: string;
													type: 'MeetingParticipantsGroup';
													props: {
														name: string;
													};
											  }
											| {
													id: string;
													type: 'MeetingRecording';
											  }
											| {
													id: string;
													type: 'RelatedLists';
											  }
											| {
													id: string;
													type: 'RelatedRecordsGroup';
													props: {
														name: string;
														relationshipSlug: string;
													};
											  }
										>;
								  }
								| {
										id: string;
										type: 'Header';
										children: Array<{
											id: string;
											type: 'Field';
											props: {
												fieldSlug: string;
											};
										}>;
								  }
							>;
					  }
					| {
							version: 1;
							children: Array<{
								id: string;
								type: 'NavGroup';
								props: {
									name: string;
								};
								children: Array<{
									id: string;
									type: 'NavLink';
									props: {
										entity: string;
										listId?: string;
									};
								}>;
							}>;
					  };
			};
		};
	};
	'lists.create': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The display name of the list. */
		title: string;
		/** The emoji shown next to the list, or `null` for none. */
		emoji?: string | null;
		/** A short description of the list. */
		description: string;
		/** How the list is rendered in the app: `table`, `board`, or `grid`. A `grid` list shows as a table where the grid is not offered. */
		layout: 'table' | 'board' | 'grid';
		/** View-level display options such as column widths and layout. */
		options?: {
			/** For board layout, the field path whose values group records into columns. */
			segmentedByInBoard?: string;
			/** Whether field names are shown on cards in board layout. */
			showFieldNamesInBoard?: boolean;
			/** Table column pixel widths, keyed by field path. Absent keys use the default width. */
			columnWidths?: Record<string, number>;
			/** The aggregation metric shown in the table footer for each column, keyed by field path (e.g. `sum`, `count`). */
			columnMetrics?: Record<string, string>;
			/** Board columns hidden from view, keyed by segment field path; each value lists the hidden enum values for that field (`null` is the "Unassigned" column). */
			hiddenBoardColumns?: Record<string, Array<string | null>>;
			/** Whether the primary (first) cell is hidden on cards in board layout. */
			hiddenPrimaryCell?: boolean;
			/** For Lead Finder company searches, the settings of the similar companies search. */
			lookalike?: {
				/** The companies the search is like, at most 10: CRM company ids, Lead Finder company ids, or domains, with the names shown for them. */
				seeds: Array<{
					value: string;
					label: string;
					/** The matched Lead Finder company's domain, kept so a later run finds the company when its CRM record is gone. */
					domain?: string;
				}>;
				/** How closely results must match, from 0.25 (broadest) to 1 (closest). */
				strictness: number;
				/** The SQL of each filter the similar companies search added. */
				conditionSql: Array<string>;
			};
		};
		/** For dynamic lists, the SQL query that defines membership; `null` for static and default lists. */
		query?: {
			/** The SQL query that defines the list membership and ordering. */
			sql: string;
			/** The original natural-language query, if the SQL was generated from one. */
			nlq?: string;
			/** The view query schema version, used for migrations; an omitted value is treated as version 0 (the oldest). */
			version?: number;
			/** Whether the query is slow to evaluate, so membership refreshes at most every 6 hours instead of on every change. Set by Clarify and cleared when the query changes. */
			slow?: boolean;
		} | null;
		/** The sort position of the list; defaults to appending after existing lists. */
		rank?: number;
		/** The list type: `dynamic` (membership derives from `query`) or `static` (an explicit set of records). */
		type: 'dynamic' | 'static';
		/** Whether the list is created as a `draft` or `published`. */
		state?: 'draft' | 'published';
	};
	'lists.delete': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the list. */
		list: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
	};
	'lists.exportRows': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the list. */
		list: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** Overrides the list’s own query with a custom SQL statement selecting the rows to export. Defaults to the list’s query. */
		sql?: string;
		/** Full-text search applied on top of the list’s rows. */
		search?: {
			/** Case- and accent-insensitive match on each row’s name and identifier fields. Every word must match; the last word matches as a prefix. */
			query?: string;
		};
	};
	'lists.get': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the list. */
		list: string;
	};
	'lists.list': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** Offset pagination, e.g. `page[offset]=0&page[limit]=100`. */
		page?: {
			/** The number of records to skip before the first result. */
			offset?: number;
			/** The maximum number of records to return per page (up to 2000). */
			limit?: number;
		};
		/** Sort order, e.g. `sortOrder[column]=_created_at&sortOrder[dir]=DESC`. */
		sortOrder?: {
			/** The field name to sort by. */
			column?: string;
			/** The sort direction. */
			dir?: 'ASC' | 'DESC';
		};
		/** Nested filter object, e.g. `filter[type]=static&filter[state]=published`. */
		filter?: {
			/** The list type: `dynamic` (membership derives from a SQL query), `static` (an explicit set of records), or `default` (the object’s built-in list). */
			type?: 'dynamic' | 'static' | 'default';
			/** Whether the list is a `draft` or `published`. */
			state?: 'draft' | 'published';
			/** The ID of the user who created the list. */
			_created_by?: string;
			/** List ids to include, e.g. `filter[id]=<uuid>,<uuid>`. At most 100. */
			id?: Array<string>;
		};
		/** Case-insensitive substring match against the list title. */
		search?: string;
	};
	'lists.listWorkspace': {
		/** Offset pagination, e.g. `page[offset]=0&page[limit]=100`. */
		page?: {
			/** The number of records to skip before the first result. */
			offset?: number;
			/** The maximum number of records to return per page (up to 2000). */
			limit?: number;
		};
		/** Sort order, e.g. `sortOrder[column]=_created_at&sortOrder[dir]=DESC`. */
		sortOrder?: {
			/** The field name to sort by. */
			column?: string;
			/** The sort direction. */
			dir?: 'ASC' | 'DESC';
		};
		/** Nested filter object, e.g. `filter[entity]=deal&filter[type]=static`. */
		filter?: {
			/** The list type: `dynamic` (membership derives from a SQL query), `static` (an explicit set of records), or `default` (the object’s built-in list). */
			type?: 'dynamic' | 'static' | 'default';
			/** Whether the list is a `draft` or `published`. */
			state?: 'draft' | 'published';
			/** The ID of the user who created the list. */
			_created_by?: string;
			/** One or more object types to include, e.g. `filter[entity]=deal,company`. */
			entity?: Array<string>;
		};
		/** Case-insensitive substring match against the list title. */
		search?: string;
	};
	'lists.publish': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the list. */
		list: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
	};
	'lists.unpublish': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the list. */
		list: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
	};
	'lists.versions.apply': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the list. */
		list: string;
		/** The unique ID of the list version. */
		version: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** Whether to also publish the list after applying the version. Defaults to `true`. */
		publish?: boolean;
	};
	'lists.versions.create': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the list. */
		list: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The SQL query the list uses once this version is applied, or `null` for no query. */
		query?: {
			/** The SQL query that defines the list membership and ordering. */
			sql: string;
			/** The original natural-language query, if the SQL was generated from one. */
			nlq?: string;
			/** The view query schema version, used for migrations; an omitted value is treated as version 0 (the oldest). */
			version?: number;
			/** Whether the query is slow to evaluate, so membership refreshes at most every 6 hours instead of on every change. Set by Clarify and cleared when the query changes. */
			slow?: boolean;
		} | null;
		/** How the list is rendered once this version is applied: `table`, `board`, or `grid`. A `grid` list shows as a table where the grid is not offered. */
		layout?: 'table' | 'board' | 'grid';
		/** View-level display options such as column widths and layout. */
		options?: {
			/** For board layout, the field path whose values group records into columns. */
			segmentedByInBoard?: string;
			/** Whether field names are shown on cards in board layout. */
			showFieldNamesInBoard?: boolean;
			/** Table column pixel widths, keyed by field path. Absent keys use the default width. */
			columnWidths?: Record<string, number>;
			/** The aggregation metric shown in the table footer for each column, keyed by field path (e.g. `sum`, `count`). */
			columnMetrics?: Record<string, string>;
			/** Board columns hidden from view, keyed by segment field path; each value lists the hidden enum values for that field (`null` is the "Unassigned" column). */
			hiddenBoardColumns?: Record<string, Array<string | null>>;
			/** Whether the primary (first) cell is hidden on cards in board layout. */
			hiddenPrimaryCell?: boolean;
			/** For Lead Finder company searches, the settings of the similar companies search. */
			lookalike?: {
				/** The companies the search is like, at most 10: CRM company ids, Lead Finder company ids, or domains, with the names shown for them. */
				seeds: Array<{
					value: string;
					label: string;
					/** The matched Lead Finder company's domain, kept so a later run finds the company when its CRM record is gone. */
					domain?: string;
				}>;
				/** How closely results must match, from 0.25 (broadest) to 1 (closest). */
				strictness: number;
				/** The SQL of each filter the similar companies search added. */
				conditionSql: Array<string>;
			};
		};
	};
	'lists.versions.get': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the list. */
		list: string;
		/** The unique ID of the list version. */
		version: string;
	};
	'lists.versions.update': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the list. */
		list: string;
		/** The unique ID of the list version. */
		version: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The SQL query the list uses once this version is applied, or `null` for no query. */
		query?: {
			/** The SQL query that defines the list membership and ordering. */
			sql: string;
			/** The original natural-language query, if the SQL was generated from one. */
			nlq?: string;
			/** The view query schema version, used for migrations; an omitted value is treated as version 0 (the oldest). */
			version?: number;
			/** Whether the query is slow to evaluate, so membership refreshes at most every 6 hours instead of on every change. Set by Clarify and cleared when the query changes. */
			slow?: boolean;
		} | null;
		/** How the list is rendered once this version is applied: `table`, `board`, or `grid`. A `grid` list shows as a table where the grid is not offered. */
		layout?: 'table' | 'board' | 'grid';
		/** View-level display options such as column widths and layout. */
		options?: {
			/** For board layout, the field path whose values group records into columns. */
			segmentedByInBoard?: string;
			/** Whether field names are shown on cards in board layout. */
			showFieldNamesInBoard?: boolean;
			/** Table column pixel widths, keyed by field path. Absent keys use the default width. */
			columnWidths?: Record<string, number>;
			/** The aggregation metric shown in the table footer for each column, keyed by field path (e.g. `sum`, `count`). */
			columnMetrics?: Record<string, string>;
			/** Board columns hidden from view, keyed by segment field path; each value lists the hidden enum values for that field (`null` is the "Unassigned" column). */
			hiddenBoardColumns?: Record<string, Array<string | null>>;
			/** Whether the primary (first) cell is hidden on cards in board layout. */
			hiddenPrimaryCell?: boolean;
			/** For Lead Finder company searches, the settings of the similar companies search. */
			lookalike?: {
				/** The companies the search is like, at most 10: CRM company ids, Lead Finder company ids, or domains, with the names shown for them. */
				seeds: Array<{
					value: string;
					label: string;
					/** The matched Lead Finder company's domain, kept so a later run finds the company when its CRM record is gone. */
					domain?: string;
				}>;
				/** How closely results must match, from 0.25 (broadest) to 1 (closest). */
				strictness: number;
				/** The SQL of each filter the similar companies search added. */
				conditionSql: Array<string>;
			};
		};
	};
	'query.run': {
		/** Offset pagination, e.g. `page[offset]=0&page[limit]=100`. */
		page?: {
			/** The number of records to skip before the first result. */
			offset?: number;
			/** The maximum number of records to return per page (up to 500). */
			limit?: number;
		};
		/** Sort order, e.g. `sortOrder[column]=_created_at&sortOrder[dir]=DESC`. */
		sortOrder?: {
			/** The field name to sort by. */
			column?: string;
			/** The sort direction. */
			dir?: 'ASC' | 'DESC';
		};
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** A read-only PostgreSQL `SELECT` over the workspace’s objects. Each object is a table (`person`, `company`, `deal`, `c_*`) and its fields are columns; the query runs with the caller’s record access applied. */
		sql: string;
	};
	'records.autofill': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The resource to create. */
		data: {
			/** The resource type, always `autofill`. */
			type: 'autofill';
			/** Which records to fill and how. */
			attributes: {
				/** The IDs of the records to fill, at most 1000. */
				record_ids: Array<string>;
				/** The slugs of the fields to fill, at most 50. Each needs autofill set up: enrichment, AI or a formula. Leave it out to fill every field on the object that has autofill set up. */
				fields?: Array<string>;
				/** When true, only empty values are filled and existing values are kept. When false, AI and enrichment fields replace existing values, including values a person entered. Formula fields always recompute. Defaults to false. */
				only_empty?: boolean;
				/** The most credits the run may spend. AI fields, then enrichment, skip the records that would exceed it. This plugin requires a cap. */
				max_credits: number;
			};
		};
	};
	'records.create': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The resource to create. */
		data: {
			/** The resource type; matches the `object` path parameter. */
			type: string;
			/** Field values keyed by field name; available fields depend on the object’s schema. System fields (prefixed with a single `_`) cannot be set. */
			attributes: Record<string, ClarifyJsonValue>;
		};
		/** Enables upsert mode: the name of a unique field (marked unique in the schema, e.g. "domains" for companies, "email_addresses" for people) to match incoming records against existing ones. When a value matches exactly one existing record, the attributes are merged into it and its ID is returned… */
		match_on?: string;
		/** Options for this write. `autofill` chooses which enrichment, AI and formula fills this write starts: `false` for none, an array of the types to start, or an object keyed by field name holding back each field set to `false`. `triggers: false` starts no workflows or agents from this write.… */
		meta?: Record<
			string,
			| (
					| boolean
					| Array<'ai' | 'computation' | 'enrichment'>
					| Record<string, boolean>
			  )
			| {
					/** How to apply the update to a collection field: `append` adds items, `remove` deletes items, `replace` overwrites the collection (the default). */
					collection?: 'append' | 'remove' | 'replace';
					/** How to apply the update to an array field: `append` adds items rather than replacing the array. */
					array?: 'append';
					/** How to apply the update to an object field: `merge` combines keys rather than replacing the object. */
					object?: 'merge';
			  }
		>;
	};
	'records.createMany': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The resources to create. */
		data: Array<{
			/** The resource type; matches the `object` path parameter. */
			type: string;
			/** Field values keyed by field name; available fields depend on the object’s schema. System fields (prefixed with a single `_`) cannot be set. */
			attributes: Record<string, ClarifyJsonValue>;
		}>;
		/** Enables upsert mode: the name of a unique field (marked unique in the schema, e.g. "domains" for companies, "email_addresses" for people) to match incoming records against existing ones. When a value matches exactly one existing record, the attributes are merged into it and its ID is returned… */
		match_on?: string;
		/** Options for this write. `autofill` chooses which enrichment, AI and formula fills this write starts: `false` for none, an array of the types to start, or an object keyed by field name holding back each field set to `false`. `triggers: false` starts no workflows or agents from this write.… */
		meta?: Record<
			string,
			| (
					| boolean
					| Array<'ai' | 'computation' | 'enrichment'>
					| Record<string, boolean>
			  )
			| {
					/** How to apply the update to a collection field: `append` adds items, `remove` deletes items, `replace` overwrites the collection (the default). */
					collection?: 'append' | 'remove' | 'replace';
					/** How to apply the update to an array field: `append` adds items rather than replacing the array. */
					array?: 'append';
					/** How to apply the update to an object field: `merge` combines keys rather than replacing the object. */
					object?: 'merge';
			  }
		>;
	};
	'records.delete': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the record. */
		id: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
	};
	'records.deleteMany': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The IDs of the records to delete. */
		items: Array<string>;
	};
	'records.get': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the record. */
		id: string;
		/** Comma-separated list of relationship names to resolve and embed under `relationships`, e.g. `include=companies,deals`. */
		include?: string;
	};
	'records.merge': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the record. */
		record: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The resource to create. */
		data: {
			/** The resource type; matches the `object` path parameter. */
			type: string;
			/** Field values keyed by field name; available fields depend on the object’s schema. System fields (prefixed with a single `_`) cannot be set. */
			attributes: {
				/** The IDs of the source records to merge into the target record; source records are deleted after the merge. */
				sources: Array<string>;
			};
		};
	};
	'records.relationships.delete': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the record. */
		id: string;
		/** The relationship field name as defined in the object’s schema, e.g. `people` or `companies`. */
		relationship: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The related records to link. */
		data: Array<{
			/** The object type of the related record, e.g. `person`. */
			type: string;
			/** The unique ID of the related record, or `null` to clear a to-one relationship. */
			id: string | null;
		}>;
	};
	'records.relationships.get': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the record. */
		id: string;
		/** The relationship field name as defined in the object’s schema, e.g. `people` or `companies`. */
		relationship: string;
		/** Offset pagination, e.g. `page[offset]=0&page[limit]=100`. */
		page?: {
			/** The number of records to skip before the first result. */
			offset?: number;
			/** The maximum number of records to return per page (up to 500). */
			limit?: number;
		};
		/** Sort order, e.g. `sortOrder[column]=_created_at&sortOrder[dir]=DESC`. */
		sortOrder?: {
			/** The field name to sort by. */
			column?: string;
			/** The sort direction. */
			dir?: 'ASC' | 'DESC';
		};
		/** Comma-separated list of nested relationship paths to resolve, relative to the parent record, e.g. `include=companies.deals`. */
		include?: string;
	};
	'records.relationships.update': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the record. */
		id: string;
		/** The relationship field name as defined in the object’s schema, e.g. `people` or `companies`. */
		relationship: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The related records to link. */
		data: Array<{
			/** The object type of the related record, e.g. `person`. */
			type: string;
			/** The unique ID of the related record, or `null` to clear a to-one relationship. */
			id: string | null;
		}>;
	};
	'records.update': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the record. */
		id: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The changes to apply. */
		data: {
			/** The resource type; matches the `object` path parameter. */
			type: string;
			/** The unique ID of the resource to update. */
			id: string;
			/** The field values to change, keyed by field name; omitted fields keep their current values. System fields (prefixed with a single `_`) cannot be set. */
			attributes: Record<string, ClarifyJsonValue>;
		};
		/** Options for this write. `autofill` chooses which enrichment, AI and formula fills this write starts: `false` for none, an array of the types to start, or an object keyed by field name holding back each field set to `false`. `triggers: false` starts no workflows or agents from this write.… */
		meta?: Record<
			string,
			| (
					| boolean
					| Array<'ai' | 'computation' | 'enrichment'>
					| Record<string, boolean>
			  )
			| {
					/** How to apply the update to a collection field: `append` adds items, `remove` deletes items, `replace` overwrites the collection (the default). */
					collection?: 'append' | 'remove' | 'replace';
					/** How to apply the update to an array field: `append` adds items rather than replacing the array. */
					array?: 'append';
					/** How to apply the update to an object field: `merge` combines keys rather than replacing the object. */
					object?: 'merge';
			  }
		>;
	};
	'records.updateMany': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The per-resource changes to apply. */
		data: Array<{
			/** The resource type; matches the `object` path parameter. */
			type: string;
			/** The unique ID of the resource to update. */
			id: string;
			/** The field values to change, keyed by field name; omitted fields keep their current values. System fields (prefixed with a single `_`) cannot be set. */
			attributes: Record<string, ClarifyJsonValue>;
		}>;
		/** Options for this write. `autofill` chooses which enrichment, AI and formula fills this write starts: `false` for none, an array of the types to start, or an object keyed by field name holding back each field set to `false`. `triggers: false` starts no workflows or agents from this write.… */
		meta?: Record<
			string,
			| (
					| boolean
					| Array<'ai' | 'computation' | 'enrichment'>
					| Record<string, boolean>
			  )
			| {
					/** How to apply the update to a collection field: `append` adds items, `remove` deletes items, `replace` overwrites the collection (the default). */
					collection?: 'append' | 'remove' | 'replace';
					/** How to apply the update to an array field: `append` adds items rather than replacing the array. */
					array?: 'append';
					/** How to apply the update to an object field: `merge` combines keys rather than replacing the object. */
					object?: 'merge';
			  }
		>;
	};
	'resources.create': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The resource to create. */
		data: {
			/** The resource type; matches the `object` path parameter. */
			type: string;
			/** Field values keyed by field name; available fields depend on the object’s schema. System fields (prefixed with a single `_`) cannot be set. */
			attributes: Record<string, ClarifyJsonValue>;
			/** Related resources to link on creation, keyed by relationship name. */
			relationships?: Record<
				string,
				{
					/** The linked resource reference, or an array of references for a to-many relationship. */
					data:
						| {
								/** The type of the referenced resource. */
								type: string;
								/** The unique ID of the referenced resource. */
								id: string;
						  }
						| Array<{
								/** The type of the referenced resource. */
								type: string;
								/** The unique ID of the referenced resource. */
								id: string;
						  }>;
				}
			>;
		};
	};
	'resources.get': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the record. */
		id: string;
		/** Comma-separated relationship names to embed under `relationships` and return in `included`, e.g. `include=company,deals`. */
		include?: string;
	};
	'resources.list': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** Offset pagination, e.g. `page[offset]=0&page[limit]=100`. */
		page?: {
			/** The number of records to skip before the first result. */
			offset?: number;
			/** The maximum number of records to return per page (up to 500). */
			limit?: number;
		};
		/** Sort order, e.g. `sortOrder[column]=_created_at&sortOrder[dir]=DESC`. */
		sortOrder?: {
			/** The field name to sort by. */
			column?: string;
			/** The sort direction. */
			dir?: 'ASC' | 'DESC';
		};
		/** Comma-separated relationship names to embed under `relationships` and return in `included`, e.g. `include=company,deals`. */
		include?: string;
		/** Nested filter object keyed by field name, e.g. `filter[status]=active` or `filter[amount][Greater than]=100`. See the endpoint description for the full operator syntax. */
		filter?: Record<string, string | Record<string, string>>;
		/** Meetings only. The grant id of one of your connected accounts: returns only meetings your calendar sync brought in from that account, matched by its address too so a reconnected account keeps its older meetings. Combines with `filter`. */
		account?: string;
	};
	'resources.listDeleted': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** Offset pagination, e.g. `page[offset]=0&page[limit]=100`. */
		page?: {
			/** The number of records to skip before the first result. */
			offset?: number;
			/** The maximum number of records to return per page (up to 500). */
			limit?: number;
		};
		/** Deletion-time filter, e.g. `filter[_deleted_at][Greater than]=1787273241` for everything deleted since that moment — the incremental read a polling client wants. The value is epoch seconds. Accepts `Less than`, `Less than or equal`, `Greater than`, `Greater than or equal`. `_deleted_at` is the… */
		filter?: Record<string, string | Record<string, string>>;
	};
	'resources.listFromList': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** The unique ID of the list. */
		list: string;
		/** Offset pagination, e.g. `page[offset]=0&page[limit]=100`. */
		page?: {
			/** The number of records to skip before the first result. */
			offset?: number;
			/** The maximum number of records to return per page (up to 500). */
			limit?: number;
		};
		/** Sort order, e.g. `sortOrder[column]=_created_at&sortOrder[dir]=DESC`. */
		sortOrder?: {
			/** The field name to sort by. */
			column?: string;
			/** The sort direction. */
			dir?: 'ASC' | 'DESC';
		};
		/** Comma-separated relationship names to embed under `relationships` and return in `included`, e.g. `include=company,deals`. */
		include?: string;
		/** Nested filter object keyed by field name, e.g. `filter[status]=active` or `filter[amount][Greater than]=100`. See the endpoint description for the full operator syntax. */
		filter?: Record<string, string | Record<string, string>>;
	};
	'schemas.createFields': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		fields: ClarifyCreateSchemaFieldsDtoInput;
	};
	'schemas.createObject': {
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
		/** The name will be normalized to a c_ prefixed identifier (e.g., "Sales Order" becomes "c_sales_order") */
		name: string;
		/** The plural name will be used to display the object type in the UI */
		plural: string;
		/** The description is stored as AI context for this object type */
		description?: string;
		/** Icon name for the object avatar. Must be one of the curated avatar icon names (xClarifyPresentation.icon). */
		icon?:
			| 'Box'
			| 'Package'
			| 'FileText'
			| 'Folder'
			| 'Ticket'
			| 'Briefcase'
			| 'Store'
			| 'Component'
			| 'Layers'
			| 'MapPin'
			| 'Globe'
			| 'BankNote'
			| 'CreditCard'
			| 'Receipt'
			| 'ShoppingCart'
			| 'Car'
			| 'Truck'
			| 'Book'
			| 'GraduationCap'
			| 'Shield'
			| 'Key'
			| 'Megaphone'
			| 'Flag'
			| 'Target'
			| 'Trophy'
			| 'Rocket'
			| 'Zap'
			| 'Phone'
			| 'Image'
			| 'Tag'
			| 'Wrench'
			| 'Heart'
			| 'Users'
			| 'Handshake'
			| 'Database'
			| 'FlaskConical';
		/** Background color for the object avatar. A Tailwind color name rendered at the 500 shade (xClarifyPresentation.backgroundColor). */
		backgroundColor?:
			| 'red'
			| 'orange'
			| 'amber'
			| 'yellow'
			| 'lime'
			| 'green'
			| 'emerald'
			| 'teal'
			| 'cyan'
			| 'sky'
			| 'blue'
			| 'indigo'
			| 'violet'
			| 'purple'
			| 'fuchsia'
			| 'pink'
			| 'rose'
			| 'neutral';
		/** Hides the object from the Clarify web app's sidebar, search box, and create menu, for example a junction object; the mobile app does not read it yet. Records stay reachable from the records API, relationships, filters, and URLs. The Layouts API drops a hidden object from `GET… */
		hiddenInNavigation?: boolean;
		/** Initial fields for the object, keyed by field name and valued by JSON Schema. Built-in system fields are always added and cannot be overridden. */
		properties?: Record<string, Record<string, ClarifyJsonValue>>;
	};
	'schemas.deleteObject': {
		/** The custom object type to delete (a `c_*` identifier). */
		object: string;
		/** When true, suppresses in-app and Slack notifications for this mutation and batches its live updates, so open views can lag by up to 20 seconds. */
		silent?: boolean;
	};
	'schemas.getObject': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
	};
	'schemas.getObjectRules': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
	};
	'schemas.list': Record<string, never>;
	'schemas.listActivities': {
		/** The object type: a built-in entity (`person`, `company`, `deal`, …) or a custom object (`c_*`). */
		object: string;
		/** Offset pagination, e.g. `page[offset]=0&page[limit]=100`. */
		page?: {
			/** The number of records to skip before the first result. */
			offset?: number;
			/** The maximum number of records to return per page (up to 500). */
			limit?: number;
		};
		/** Sort order, e.g. `sortOrder[column]=_created_at&sortOrder[dir]=DESC`. */
		sortOrder?: {
			/** The field name to sort by. */
			column?: string;
			/** The sort direction. */
			dir?: 'ASC' | 'DESC';
		};
	};
	'schemas.listObjects': Record<string, never>;
	'tasks.getStatus': {
		/** The ID of the async task, from the 202 response of the request that started it. */
		id: string;
	};
	'users.get': {
		/** The unique ID of the user. */
		userId: string;
	};
	'users.getCurrent': Record<string, never>;
	'users.list': {
		/** Offset pagination, e.g. `page[offset]=0&page[limit]=100`. */
		page?: {
			/** The number of records to skip before the first result. */
			offset?: number;
			/** The maximum number of records to return per page (up to 500). */
			limit?: number;
		};
		/** Sort order, e.g. `sortOrder[column]=_created_at&sortOrder[dir]=DESC`. */
		sortOrder?: {
			/** The field name to sort by. */
			column?: string;
			/** The sort direction. */
			dir?: 'ASC' | 'DESC';
		};
	};
	'workspaces.get': Record<string, never>;
	'workspaces.list': Record<string, never>;
};

type ClarifyDocumentedOutputs = {
	'activities.list': ClarifyActivitiesPageResponse;
	'campaigns.listRecipients': ClarifyListOfCampaignRecipientsResponse;
	'comments.create': ClarifyCommentRow;
	'comments.delete': ClarifyCommentRow;
	'comments.get': ClarifyCommentRow;
	'comments.update': ClarifyCommentRow;
	'credits.getStats': ClarifyBillingCreditStatsDto;
	'credits.listPeriods': ClarifyBillingCreditUsagePeriodsDto;
	'credits.listUsage': ClarifyBillingCreditUsageDto;
	'layouts.get': ClarifyLayoutResponseDto;
	'layouts.reset': ClarifyLayoutResponseDto;
	'layouts.update': ClarifyLayoutResponseDto;
	'lists.create': ClarifyListResponse;
	'lists.delete': ClarifyJsonValue;
	'lists.exportRows': FileOutput;
	'lists.get': ClarifyListResponse;
	'lists.list': ClarifyListOfListsResponse;
	'lists.listWorkspace': ClarifyListOfListsResponse;
	'lists.publish': ClarifyListResponse;
	'lists.unpublish': ClarifyListResponse;
	'lists.versions.apply': ClarifyListResponse;
	'lists.versions.create': ClarifyListVersionResponse;
	'lists.versions.get': ClarifyListVersionResponse;
	'lists.versions.update': ClarifyListVersionResponse;
	'query.run': ClarifyQueryResponseDto;
	'records.autofill': ClarifyAutofillTriggerResponseDto;
	'records.create': ClarifyCreateRecordResponse;
	'records.createMany': ClarifyBulkRecordResponse;
	'records.delete': ClarifyJsonValue;
	'records.deleteMany': ClarifyJsonValue;
	'records.get': ClarifyRecordResponse;
	'records.merge': {
		/** Clarify accepted the call; it answered with no body. */
		success: true;
	};
	'records.relationships.delete': ClarifyJsonValue;
	'records.relationships.get': ClarifyListOfRecordsResponse;
	'records.relationships.update': ClarifyJsonValue;
	'records.update': ClarifyRecordResponse;
	'records.updateMany': ClarifyBulkRecordResponse;
	'resources.create': ClarifyResourceResponse;
	'resources.get': ClarifyResourceResponse;
	'resources.list': ClarifyResourcesResponse;
	'resources.listDeleted': ClarifyResourcesResponse;
	'resources.listFromList': ClarifyResourcesResponse;
	'schemas.createFields': ClarifySchemaFieldsResponseDto;
	'schemas.createObject': ClarifySchemaResponseDto;
	'schemas.deleteObject': ClarifyAsyncTaskResponse;
	'schemas.getObject': ClarifySchemaResponseDto;
	'schemas.getObjectRules': ClarifySchemaRulesResponseDto;
	'schemas.list': ClarifyListOfSchemasResponse;
	'schemas.listActivities': ClarifyListOfActivitiesResponse;
	'schemas.listObjects': ClarifyListOfSchemasResponse;
	'tasks.getStatus': ClarifyAsyncTaskResponse;
	'users.get': ClarifyPublicUserResponse;
	'users.getCurrent': ClarifyPublicUserResponse;
	'users.list': ClarifyListOfUsersResponse;
	'workspaces.get': ClarifyWorkspaceResponseDto;
	'workspaces.list': ClarifyListOfWorkspacesResponseDto;
};

export type ClarifyOperationOutputs = {
	[Id in keyof ClarifyDocumentedOutputs]: Id extends 'lists.exportRows'
		? ClarifyDocumentedOutputs[Id]
		:
				| ClarifyDocumentedOutputs[Id]
				| ({
						success: true;
						rawResponse?: ClarifyJsonValue;
				  } & Partial<
						Record<
							Exclude<keyof ClarifyDocumentedOutputs[Id], 'success'>,
							never
						>
				  >);
};
