// Generated from MicrosoftPlanner's OpenAPI spec (https://github.com/microsoftgraph/msgraph-metadata/blob/060cc9c14be4c609042c96681794009353d936a6/openapi/v1.0/openapi.yaml,
// fetched 2026-12-08); microsoftplanner-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type MicrosoftPlannerJsonValue =
	| null
	| boolean
	| number
	| string
	| MicrosoftPlannerJsonValue[]
	| { [key: string]: MicrosoftPlannerJsonValue | undefined };

export const MICROSOFTPLANNER_OPERATION_IDS = [
	'assignedToTaskBoardFormat.get',
	'assignedToTaskBoardFormat.update',
	'bucketTaskBoardFormat.get',
	'bucketTaskBoardFormat.update',
	'buckets.create',
	'buckets.delete',
	'buckets.get',
	'buckets.list',
	'buckets.listForPlan',
	'buckets.update',
	'planDetails.get',
	'planDetails.update',
	'plans.create',
	'plans.delete',
	'plans.get',
	'plans.list',
	'plans.listForGroup',
	'plans.listForUser',
	'plans.listMine',
	'plans.update',
	'progressTaskBoardFormat.get',
	'progressTaskBoardFormat.update',
	'taskDetails.get',
	'taskDetails.update',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.listForBucket',
	'tasks.listForPlan',
	'tasks.listForUser',
	'tasks.listMine',
	'tasks.update',
] as const;

export type MicrosoftPlannerOperationId =
	(typeof MICROSOFTPLANNER_OPERATION_IDS)[number];

export type MicrosoftPlannerMicrosoftGraphPlannerAppliedCategoriesInput = {
	'@odata.type'?: string;
};

export type MicrosoftPlannerMicrosoftGraphPlannerAssignmentsInput = {
	'@odata.type'?: string;
};

export type MicrosoftPlannerMicrosoftGraphPlannerCategoryDescriptionsInput = {
	/** The label associated with Category 1 */
	category1?: string | null;
	/** The label associated with Category 10 */
	category10?: string | null;
	/** The label associated with Category 11 */
	category11?: string | null;
	/** The label associated with Category 12 */
	category12?: string | null;
	/** The label associated with Category 13 */
	category13?: string | null;
	/** The label associated with Category 14 */
	category14?: string | null;
	/** The label associated with Category 15 */
	category15?: string | null;
	/** The label associated with Category 16 */
	category16?: string | null;
	/** The label associated with Category 17 */
	category17?: string | null;
	/** The label associated with Category 18 */
	category18?: string | null;
	/** The label associated with Category 19 */
	category19?: string | null;
	/** The label associated with Category 2 */
	category2?: string | null;
	/** The label associated with Category 20 */
	category20?: string | null;
	/** The label associated with Category 21 */
	category21?: string | null;
	/** The label associated with Category 22 */
	category22?: string | null;
	/** The label associated with Category 23 */
	category23?: string | null;
	/** The label associated with Category 24 */
	category24?: string | null;
	/** The label associated with Category 25 */
	category25?: string | null;
	/** The label associated with Category 3 */
	category3?: string | null;
	/** The label associated with Category 4 */
	category4?: string | null;
	/** The label associated with Category 5 */
	category5?: string | null;
	/** The label associated with Category 6 */
	category6?: string | null;
	/** The label associated with Category 7 */
	category7?: string | null;
	/** The label associated with Category 8 */
	category8?: string | null;
	/** The label associated with Category 9 */
	category9?: string | null;
	'@odata.type'?: string;
};

export type MicrosoftPlannerMicrosoftGraphPlannerChecklistItemsInput = {
	'@odata.type'?: string;
};

export type MicrosoftPlannerMicrosoftGraphPlannerContainerTypeInput =
	| 'group'
	| 'unknownFutureValue'
	| 'roster';

export type MicrosoftPlannerMicrosoftGraphPlannerExternalReferencesInput = {
	'@odata.type'?: string;
};

export type MicrosoftPlannerMicrosoftGraphPlannerOrderHintsByAssigneeInput = {
	'@odata.type'?: string;
};

export type MicrosoftPlannerMicrosoftGraphPlannerPreviewTypeInput =
	| 'automatic'
	| 'noPreview'
	| 'checklist'
	| 'description'
	| 'reference';

export type MicrosoftPlannerMicrosoftGraphPlannerUserIdsInput = {
	'@odata.type'?: string;
};

export type MicrosoftPlannerBaseCollectionPaginationCountResponse = {
	'@odata.count'?: number | null;
	'@odata.nextLink'?: string | null;
};

export type MicrosoftPlannerMicrosoftGraphEntity = {
	/** The unique identifier for an entity. Read-only. */
	id?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftPlannerMicrosoftGraphIdentity = {
	/** The display name of the identity.For drive items, the display name might not always be available or up to date. For example, if a user changes their display name the API might show the new value in a future response, but the items associated with the user don't show up as changed when using delta. */
	displayName?: string | null;
	/** Unique identifier for the identity or actor. For example, in the access reviews decisions API, this property might record the id of the principal, that is, the group, user, or application that's subject to review. */
	id?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftPlannerMicrosoftGraphIdentitySet = {
	/** Optional. The application associated with this action. */
	application?:
		| (
				| MicrosoftPlannerMicrosoftGraphIdentity
				| Record<string, MicrosoftPlannerJsonValue>
				| null
		  )
		| null;
	/** Optional. The device associated with this action. */
	device?:
		| (
				| MicrosoftPlannerMicrosoftGraphIdentity
				| Record<string, MicrosoftPlannerJsonValue>
				| null
		  )
		| null;
	/** Optional. The user associated with this action. */
	user?:
		| (
				| MicrosoftPlannerMicrosoftGraphIdentity
				| Record<string, MicrosoftPlannerJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type MicrosoftPlannerMicrosoftGraphPlannerAppliedCategories = {
	'@odata.type'?: string | null;
};

export type MicrosoftPlannerMicrosoftGraphPlannerAssignedToTaskBoardTaskFormat =
	MicrosoftPlannerMicrosoftGraphEntity & {
		/** Dictionary of hints used to order tasks on the AssignedTo view of the Task Board. The key of each entry is one of the users the task is assigned to and the value is the order hint. The format of each value is defined as outlined here. */
		orderHintsByAssignee?:
			| (
					| MicrosoftPlannerMicrosoftGraphPlannerOrderHintsByAssignee
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		/** Hint value used to order the task on the AssignedTo view of the Task Board when the task isn't assigned to anyone, or if the orderHintsByAssignee dictionary doesn't provide an order hint for the user the task is assigned to. The format is defined as outlined here. */
		unassignedOrderHint?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftPlannerMicrosoftGraphPlannerAssignments = {
	'@odata.type'?: string | null;
};

export type MicrosoftPlannerMicrosoftGraphPlannerBucket =
	MicrosoftPlannerMicrosoftGraphEntity & {
		/** Name of the bucket. */
		name?: string | null;
		/** Hint used to order items of this type in a list view. For details about the supported format, see Using order hints in Planner. */
		orderHint?: string | null;
		/** Plan ID to which the bucket belongs. */
		planId?: string | null;
		/** Read-only. Nullable. The collection of tasks in the bucket. */
		tasks?: Array<MicrosoftPlannerMicrosoftGraphPlannerTask> | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftPlannerMicrosoftGraphPlannerBucketCollectionResponse =
	MicrosoftPlannerBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftPlannerMicrosoftGraphPlannerBucket> | null;
	};

export type MicrosoftPlannerMicrosoftGraphPlannerBucketTaskBoardTaskFormat =
	MicrosoftPlannerMicrosoftGraphEntity & {
		/** Hint used to order tasks in the bucket view of the task board. For details about the supported format, see Using order hints in Planner. */
		orderHint?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftPlannerMicrosoftGraphPlannerCategoryDescriptions = {
	/** The label associated with Category 1 */
	category1?: string | null;
	/** The label associated with Category 10 */
	category10?: string | null;
	/** The label associated with Category 11 */
	category11?: string | null;
	/** The label associated with Category 12 */
	category12?: string | null;
	/** The label associated with Category 13 */
	category13?: string | null;
	/** The label associated with Category 14 */
	category14?: string | null;
	/** The label associated with Category 15 */
	category15?: string | null;
	/** The label associated with Category 16 */
	category16?: string | null;
	/** The label associated with Category 17 */
	category17?: string | null;
	/** The label associated with Category 18 */
	category18?: string | null;
	/** The label associated with Category 19 */
	category19?: string | null;
	/** The label associated with Category 2 */
	category2?: string | null;
	/** The label associated with Category 20 */
	category20?: string | null;
	/** The label associated with Category 21 */
	category21?: string | null;
	/** The label associated with Category 22 */
	category22?: string | null;
	/** The label associated with Category 23 */
	category23?: string | null;
	/** The label associated with Category 24 */
	category24?: string | null;
	/** The label associated with Category 25 */
	category25?: string | null;
	/** The label associated with Category 3 */
	category3?: string | null;
	/** The label associated with Category 4 */
	category4?: string | null;
	/** The label associated with Category 5 */
	category5?: string | null;
	/** The label associated with Category 6 */
	category6?: string | null;
	/** The label associated with Category 7 */
	category7?: string | null;
	/** The label associated with Category 8 */
	category8?: string | null;
	/** The label associated with Category 9 */
	category9?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftPlannerMicrosoftGraphPlannerChecklistItems = {
	'@odata.type'?: string | null;
};

export type MicrosoftPlannerMicrosoftGraphPlannerContainerType = string;

export type MicrosoftPlannerMicrosoftGraphPlannerExternalReferences = {
	'@odata.type'?: string | null;
};

export type MicrosoftPlannerMicrosoftGraphPlannerOrderHintsByAssignee = {
	'@odata.type'?: string | null;
};

export type MicrosoftPlannerMicrosoftGraphPlannerPlan =
	MicrosoftPlannerMicrosoftGraphEntity & {
		/** Identifies the container of the plan. Specify only the url, the containerId and type, or all properties. After it's set, this property can’t be updated. Required. */
		container?:
			| (
					| MicrosoftPlannerMicrosoftGraphPlannerPlanContainer
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		/** Read-only. The user who created the plan. */
		createdBy?:
			| (
					| MicrosoftPlannerMicrosoftGraphIdentitySet
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		/** Read-only. Date and time at which the plan is created. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z */
		createdDateTime?: string | null;
		/** Use the container property instead. ID of the group that owns the plan. After it's set, this property can’t be updated. This property won't return a valid group ID if the container of the plan isn't a group. */
		owner?: string | null;
		/** Required. Title of the plan. */
		title?: string | null;
		/** Read-only. Nullable. Collection of buckets in the plan. */
		buckets?: Array<MicrosoftPlannerMicrosoftGraphPlannerBucket> | null;
		/** Read-only. Nullable. Extra details about the plan. */
		details?:
			| (
					| MicrosoftPlannerMicrosoftGraphPlannerPlanDetails
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		/** Read-only. Nullable. Collection of tasks in the plan. */
		tasks?: Array<MicrosoftPlannerMicrosoftGraphPlannerTask> | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftPlannerMicrosoftGraphPlannerPlanCollectionResponse =
	MicrosoftPlannerBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftPlannerMicrosoftGraphPlannerPlan> | null;
	};

export type MicrosoftPlannerMicrosoftGraphPlannerPlanContainer = {
	/** The identifier of the resource that contains the plan. Optional. */
	containerId?: string | null;
	/** The type of the resource that contains the plan. For supported types, see the previous table. The possible values are: group, unknownFutureValue, roster. Use the Prefer: include-unknown-enum-members request header to get the following members in this evolvable enum: roster. Optional. */
	type?:
		| (
				| MicrosoftPlannerMicrosoftGraphPlannerContainerType
				| Record<string, MicrosoftPlannerJsonValue>
				| null
		  )
		| null;
	/** The full canonical URL of the container. Optional. */
	url?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftPlannerMicrosoftGraphPlannerPlanDetails =
	MicrosoftPlannerMicrosoftGraphEntity & {
		/** An object that specifies the descriptions of the 25 categories that can be associated with tasks in the plan. */
		categoryDescriptions?:
			| (
					| MicrosoftPlannerMicrosoftGraphPlannerCategoryDescriptions
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		/** Set of user IDs that this plan is shared with. If you're using Microsoft 365 groups, use the Groups API to manage group membership to share the group's plan. You can also add existing members of the group to this collection, although it isn't required for them to access the plan owned by the group. */
		sharedWith?:
			| (
					| MicrosoftPlannerMicrosoftGraphPlannerUserIds
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		'@odata.type'?: string | null;
	};

export type MicrosoftPlannerMicrosoftGraphPlannerPreviewType = string;

export type MicrosoftPlannerMicrosoftGraphPlannerProgressTaskBoardTaskFormat =
	MicrosoftPlannerMicrosoftGraphEntity & {
		/** Hint value used to order the task on the progress view of the task board. For details about the supported format, see Using order hints in Planner. */
		orderHint?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftPlannerMicrosoftGraphPlannerTask =
	MicrosoftPlannerMicrosoftGraphEntity & {
		/** Number of checklist items with value set to false, representing incomplete items. */
		activeChecklistItemCount?: number | null;
		/** The categories to which the task has been applied. See applied Categories for possible values. */
		appliedCategories?:
			| (
					| MicrosoftPlannerMicrosoftGraphPlannerAppliedCategories
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		/** Hint used to order items of this type in a list view. The format is defined as outlined here. */
		assigneePriority?: string | null;
		/** The set of assignees the task is assigned to. */
		assignments?:
			| (
					| MicrosoftPlannerMicrosoftGraphPlannerAssignments
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		/** Bucket ID to which the task belongs. The bucket needs to be in the plan that the task is in. It's 28 characters long and case-sensitive. Format validation is done on the service. */
		bucketId?: string | null;
		/** Number of checklist items that are present on the task. */
		checklistItemCount?: number | null;
		/** Identity of the user that completed the task. */
		completedBy?:
			| (
					| MicrosoftPlannerMicrosoftGraphIdentitySet
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		/** Read-only. Date and time at which the 'percentComplete' of the task is set to '100'. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z */
		completedDateTime?: string | null;
		/** Thread ID of the conversation on the task. This is the ID of the conversation thread object created in the group. */
		conversationThreadId?: string | null;
		/** Identity of the user that created the task. */
		createdBy?:
			| (
					| MicrosoftPlannerMicrosoftGraphIdentitySet
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		/** Read-only. Date and time at which the task is created. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z */
		createdDateTime?: string | null;
		/** Date and time at which the task is due. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z */
		dueDateTime?: string | null;
		/** Read-only. Value is true if the details object of the task has a nonempty description and false otherwise. */
		hasDescription?: boolean | null;
		/** Hint used to order items of this type in a list view. The format is defined as outlined here. */
		orderHint?: string | null;
		/** Percentage of task completion. When set to 100, the task is considered completed. */
		percentComplete?: number | null;
		/** Plan ID to which the task belongs. */
		planId?: string | null;
		/** This sets the type of preview that shows up on the task. The possible values are: automatic, noPreview, checklist, description, reference. */
		previewType?:
			| (
					| MicrosoftPlannerMicrosoftGraphPlannerPreviewType
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		/** Priority of the task. The valid range of values is between 0 and 10, with the increasing value being lower priority (0 has the highest priority and 10 has the lowest priority). Currently, Planner interprets values 0 and 1 as 'urgent', 2, 3 and 4 as 'important', 5, 6, and 7 as 'medium', and 8, 9,… */
		priority?: number | null;
		/** Number of external references that exist on the task. */
		referenceCount?: number | null;
		/** Date and time at which the task starts. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z */
		startDateTime?: string | null;
		/** Title of the task. */
		title?: string | null;
		/** Read-only. Nullable. Used to render the task correctly in the task board view when grouped by assignedTo. */
		assignedToTaskBoardFormat?:
			| (
					| MicrosoftPlannerMicrosoftGraphPlannerAssignedToTaskBoardTaskFormat
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		/** Read-only. Nullable. Used to render the task correctly in the task board view when grouped by bucket. */
		bucketTaskBoardFormat?:
			| (
					| MicrosoftPlannerMicrosoftGraphPlannerBucketTaskBoardTaskFormat
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		/** Read-only. Nullable. More details about the task. */
		details?:
			| (
					| MicrosoftPlannerMicrosoftGraphPlannerTaskDetails
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		/** Read-only. Nullable. Used to render the task correctly in the task board view when grouped by progress. */
		progressTaskBoardFormat?:
			| (
					| MicrosoftPlannerMicrosoftGraphPlannerProgressTaskBoardTaskFormat
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		'@odata.type'?: string | null;
	};

export type MicrosoftPlannerMicrosoftGraphPlannerTaskCollectionResponse =
	MicrosoftPlannerBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftPlannerMicrosoftGraphPlannerTask> | null;
	};

export type MicrosoftPlannerMicrosoftGraphPlannerTaskDetails =
	MicrosoftPlannerMicrosoftGraphEntity & {
		/** The collection of checklist items on the task. */
		checklist?:
			| (
					| MicrosoftPlannerMicrosoftGraphPlannerChecklistItems
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		/** Description of the task. */
		description?: string | null;
		/** This sets the type of preview that shows up on the task. The possible values are: automatic, noPreview, checklist, description, reference. When set to automatic the displayed preview is chosen by the app viewing the task. */
		previewType?:
			| (
					| MicrosoftPlannerMicrosoftGraphPlannerPreviewType
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		/** The collection of references on the task. */
		references?:
			| (
					| MicrosoftPlannerMicrosoftGraphPlannerExternalReferences
					| Record<string, MicrosoftPlannerJsonValue>
					| null
			  )
			| null;
		'@odata.type'?: string | null;
	};

export type MicrosoftPlannerMicrosoftGraphPlannerUserIds = {
	'@odata.type'?: string | null;
};

export type MicrosoftPlannerOperationInputs = {
	'assignedToTaskBoardFormat.get': {
		/** The unique identifier of plannerTask */
		plannerTaskId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'assignedToTaskBoardFormat.update': {
		/** The unique identifier of plannerTask */
		plannerTaskId: string;
		/** ETag value. */
		ifMatch: string;
		prefer?: 'return=representation';
		/** Dictionary of hints used to order tasks on the AssignedTo view of the Task Board. The key of each entry is one of the users the task is assigned to and the value is the order hint. The format of each value is defined as outlined here. */
		orderHintsByAssignee?:
			| MicrosoftPlannerMicrosoftGraphPlannerOrderHintsByAssigneeInput
			| Record<string, MicrosoftPlannerJsonValue>
			| null;
		/** Hint value used to order the task on the AssignedTo view of the Task Board when the task isn't assigned to anyone, or if the orderHintsByAssignee dictionary doesn't provide an order hint for the user the task is assigned to. The format is defined as outlined here. */
		unassignedOrderHint?: string | null;
	};
	'bucketTaskBoardFormat.get': {
		/** The unique identifier of plannerTask */
		plannerTaskId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'bucketTaskBoardFormat.update': {
		/** The unique identifier of plannerTask */
		plannerTaskId: string;
		/** ETag value. */
		ifMatch: string;
		prefer?: 'return=representation';
		/** Hint used to order tasks in the bucket view of the task board. For details about the supported format, see Using order hints in Planner. */
		orderHint?: string | null;
	};
	'buckets.create': {
		/** Name of the bucket. */
		name: string;
		/** Plan ID to which the bucket belongs. */
		planId: string;
		/** Hint used to order items of this type in a list view. For details about the supported format, see Using order hints in Planner. */
		orderHint?: string | null;
	};
	'buckets.delete': {
		/** The unique identifier of plannerBucket */
		plannerBucketId: string;
		/** ETag */
		ifMatch?: string;
	};
	'buckets.get': {
		/** The unique identifier of plannerBucket */
		plannerBucketId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'buckets.list': {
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
	'buckets.listForPlan': {
		/** The unique identifier of plannerPlan */
		plannerPlanId: string;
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
	'buckets.update': {
		/** The unique identifier of plannerBucket */
		plannerBucketId: string;
		/** ETag value. */
		ifMatch: string;
		prefer?: 'return=representation';
		/** Name of the bucket. */
		name?: string;
		/** Hint used to order items of this type in a list view. For details about the supported format, see Using order hints in Planner. */
		orderHint?: string | null;
	};
	'planDetails.get': {
		/** The unique identifier of plannerPlan */
		plannerPlanId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'planDetails.update': {
		/** The unique identifier of plannerPlan */
		plannerPlanId: string;
		/** ETag value. */
		ifMatch: string;
		prefer?: 'return=representation';
		/** An object that specifies the descriptions of the 25 categories that can be associated with tasks in the plan. */
		categoryDescriptions?:
			| MicrosoftPlannerMicrosoftGraphPlannerCategoryDescriptionsInput
			| Record<string, MicrosoftPlannerJsonValue>
			| null;
		/** Set of user IDs that this plan is shared with. If you're using Microsoft 365 groups, use the Groups API to manage group membership to share the group's plan. You can also add existing members of the group to this collection, although it isn't required for them to access the plan owned by the group. */
		sharedWith?:
			| MicrosoftPlannerMicrosoftGraphPlannerUserIdsInput
			| Record<string, MicrosoftPlannerJsonValue>
			| null;
	};
	'plans.create': {
		/** Required. Title of the plan. */
		title: string;
		container: {
			/** Graph URL of the containing Microsoft 365 group. */
			url?: string;
			containerId?: string;
			type?: MicrosoftPlannerMicrosoftGraphPlannerContainerTypeInput;
		};
	};
	'plans.delete': {
		/** The unique identifier of plannerPlan */
		plannerPlanId: string;
		/** ETag */
		ifMatch?: string;
	};
	'plans.get': {
		/** The unique identifier of plannerPlan */
		plannerPlanId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'plans.list': {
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
	'plans.listForGroup': {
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
	'plans.listForUser': {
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
	'plans.listMine': {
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
	'plans.update': {
		/** The unique identifier of plannerPlan */
		plannerPlanId: string;
		/** The last known ETag of this resource. */
		ifMatch: string;
		prefer?: 'return=representation';
		/** Required. Title of the plan. */
		title?: string;
	};
	'progressTaskBoardFormat.get': {
		/** The unique identifier of plannerTask */
		plannerTaskId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'progressTaskBoardFormat.update': {
		/** The unique identifier of plannerTask */
		plannerTaskId: string;
		/** ETag value. */
		ifMatch: string;
		prefer?: 'return=representation';
		/** Hint value used to order the task on the progress view of the task board. For details about the supported format, see Using order hints in Planner. */
		orderHint?: string | null;
	};
	'taskDetails.get': {
		/** The unique identifier of plannerTask */
		plannerTaskId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'taskDetails.update': {
		/** The unique identifier of plannerTask */
		plannerTaskId: string;
		/** ETag value. */
		ifMatch: string;
		prefer?: 'return=representation';
		/** Description of the task. */
		description?: string | null;
		/** The collection of checklist items on the task. */
		checklist?:
			| MicrosoftPlannerMicrosoftGraphPlannerChecklistItemsInput
			| Record<string, MicrosoftPlannerJsonValue>
			| null;
		/** This sets the type of preview that shows up on the task. The possible values are: automatic, noPreview, checklist, description, reference. When set to automatic the displayed preview is chosen by the app viewing the task. */
		previewType?:
			| MicrosoftPlannerMicrosoftGraphPlannerPreviewTypeInput
			| Record<string, MicrosoftPlannerJsonValue>
			| null;
		/** The collection of references on the task. */
		references?:
			| MicrosoftPlannerMicrosoftGraphPlannerExternalReferencesInput
			| Record<string, MicrosoftPlannerJsonValue>
			| null;
	};
	'tasks.create': {
		/** Title of the task. */
		title: string;
		/** Plan ID to which the task belongs. */
		planId: string;
		/** Bucket ID to which the task belongs. The bucket needs to be in the plan that the task is in. It's 28 characters long and case-sensitive. Format validation is done on the service. */
		bucketId?: string | null;
		/** Date and time at which the task is due. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z */
		dueDateTime?: string | null;
		/** Date and time at which the task starts. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z */
		startDateTime?: string | null;
		/** The set of assignees the task is assigned to. */
		assignments?:
			| MicrosoftPlannerMicrosoftGraphPlannerAssignmentsInput
			| Record<string, MicrosoftPlannerJsonValue>
			| null;
		/** The categories to which the task has been applied. See applied Categories for possible values. */
		appliedCategories?:
			| MicrosoftPlannerMicrosoftGraphPlannerAppliedCategoriesInput
			| Record<string, MicrosoftPlannerJsonValue>
			| null;
		/** Hint used to order items of this type in a list view. The format is defined as outlined here. */
		orderHint?: string | null;
		/** Percentage of task completion. When set to 100, the task is considered completed. */
		percentComplete?: number | null;
		/** Priority of the task. The valid range of values is between 0 and 10, with the increasing value being lower priority (0 has the highest priority and 10 has the lowest priority). Currently, Planner interprets values 0 and 1 as 'urgent', 2, 3 and 4 as 'important', 5, 6, and 7 as 'medium', and 8, 9,… */
		priority?: number | null;
	};
	'tasks.delete': {
		/** The unique identifier of plannerTask */
		plannerTaskId: string;
		/** ETag */
		ifMatch?: string;
	};
	'tasks.get': {
		/** The unique identifier of plannerTask */
		plannerTaskId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'tasks.list': {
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
	'tasks.listForBucket': {
		/** The unique identifier of plannerBucket */
		plannerBucketId: string;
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
	'tasks.listForPlan': {
		/** The unique identifier of plannerPlan */
		plannerPlanId: string;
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
	'tasks.listForUser': {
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
	'tasks.listMine': {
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
	'tasks.update': {
		/** The unique identifier of plannerTask */
		plannerTaskId: string;
		/** ETag value. */
		ifMatch: string;
		prefer?: 'return=representation';
		/** Title of the task. */
		title?: string;
		/** Bucket ID to which the task belongs. The bucket needs to be in the plan that the task is in. It's 28 characters long and case-sensitive. Format validation is done on the service. */
		bucketId?: string | null;
		/** Date and time at which the task is due. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z */
		dueDateTime?: string | null;
		/** Date and time at which the task starts. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z */
		startDateTime?: string | null;
		/** The set of assignees the task is assigned to. */
		assignments?:
			| MicrosoftPlannerMicrosoftGraphPlannerAssignmentsInput
			| Record<string, MicrosoftPlannerJsonValue>
			| null;
		/** The categories to which the task has been applied. See applied Categories for possible values. */
		appliedCategories?:
			| MicrosoftPlannerMicrosoftGraphPlannerAppliedCategoriesInput
			| Record<string, MicrosoftPlannerJsonValue>
			| null;
		/** Hint used to order items of this type in a list view. The format is defined as outlined here. */
		orderHint?: string | null;
		/** Percentage of task completion. When set to 100, the task is considered completed. */
		percentComplete?: number | null;
		/** Priority of the task. The valid range of values is between 0 and 10, with the increasing value being lower priority (0 has the highest priority and 10 has the lowest priority). Currently, Planner interprets values 0 and 1 as 'urgent', 2, 3 and 4 as 'important', 5, 6, and 7 as 'medium', and 8, 9,… */
		priority?: number | null;
		/** Hint used to order items of this type in a list view. The format is defined as outlined here. */
		assigneePriority?: string | null;
	};
};

export type MicrosoftPlannerOperationOutputs = {
	'assignedToTaskBoardFormat.get': MicrosoftPlannerMicrosoftGraphPlannerAssignedToTaskBoardTaskFormat;
	'assignedToTaskBoardFormat.update':
		| MicrosoftPlannerMicrosoftGraphPlannerAssignedToTaskBoardTaskFormat
		| {
				/** MicrosoftPlanner accepted the call; it answered with no body. */ success: true;
		  };
	'bucketTaskBoardFormat.get': MicrosoftPlannerMicrosoftGraphPlannerBucketTaskBoardTaskFormat;
	'bucketTaskBoardFormat.update':
		| MicrosoftPlannerMicrosoftGraphPlannerBucketTaskBoardTaskFormat
		| {
				/** MicrosoftPlanner accepted the call; it answered with no body. */ success: true;
		  };
	'buckets.create': MicrosoftPlannerMicrosoftGraphPlannerBucket;
	'buckets.delete': {
		/** MicrosoftPlanner accepted the call; it answered with no body. */
		success: true;
	};
	'buckets.get': MicrosoftPlannerMicrosoftGraphPlannerBucket;
	'buckets.list': MicrosoftPlannerMicrosoftGraphPlannerBucketCollectionResponse;
	'buckets.listForPlan': MicrosoftPlannerMicrosoftGraphPlannerBucketCollectionResponse;
	'buckets.update':
		| MicrosoftPlannerMicrosoftGraphPlannerBucket
		| {
				/** MicrosoftPlanner accepted the call; it answered with no body. */ success: true;
		  };
	'planDetails.get': MicrosoftPlannerMicrosoftGraphPlannerPlanDetails;
	'planDetails.update':
		| MicrosoftPlannerMicrosoftGraphPlannerPlanDetails
		| {
				/** MicrosoftPlanner accepted the call; it answered with no body. */ success: true;
		  };
	'plans.create': MicrosoftPlannerMicrosoftGraphPlannerPlan;
	'plans.delete': {
		/** MicrosoftPlanner accepted the call; it answered with no body. */
		success: true;
	};
	'plans.get': MicrosoftPlannerMicrosoftGraphPlannerPlan;
	'plans.list': MicrosoftPlannerMicrosoftGraphPlannerPlanCollectionResponse;
	'plans.listForGroup': MicrosoftPlannerMicrosoftGraphPlannerPlanCollectionResponse;
	'plans.listForUser': MicrosoftPlannerMicrosoftGraphPlannerPlanCollectionResponse;
	'plans.listMine': MicrosoftPlannerMicrosoftGraphPlannerPlanCollectionResponse;
	'plans.update':
		| MicrosoftPlannerMicrosoftGraphPlannerPlan
		| {
				/** MicrosoftPlanner accepted the call; it answered with no body. */ success: true;
		  };
	'progressTaskBoardFormat.get': MicrosoftPlannerMicrosoftGraphPlannerProgressTaskBoardTaskFormat;
	'progressTaskBoardFormat.update':
		| MicrosoftPlannerMicrosoftGraphPlannerProgressTaskBoardTaskFormat
		| {
				/** MicrosoftPlanner accepted the call; it answered with no body. */ success: true;
		  };
	'taskDetails.get': MicrosoftPlannerMicrosoftGraphPlannerTaskDetails;
	'taskDetails.update':
		| MicrosoftPlannerMicrosoftGraphPlannerTaskDetails
		| {
				/** MicrosoftPlanner accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.create': MicrosoftPlannerMicrosoftGraphPlannerTask;
	'tasks.delete': {
		/** MicrosoftPlanner accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.get': MicrosoftPlannerMicrosoftGraphPlannerTask;
	'tasks.list': MicrosoftPlannerMicrosoftGraphPlannerTaskCollectionResponse;
	'tasks.listForBucket': MicrosoftPlannerMicrosoftGraphPlannerTaskCollectionResponse;
	'tasks.listForPlan': MicrosoftPlannerMicrosoftGraphPlannerTaskCollectionResponse;
	'tasks.listForUser': MicrosoftPlannerMicrosoftGraphPlannerTaskCollectionResponse;
	'tasks.listMine': MicrosoftPlannerMicrosoftGraphPlannerTaskCollectionResponse;
	'tasks.update':
		| MicrosoftPlannerMicrosoftGraphPlannerTask
		| {
				/** MicrosoftPlanner accepted the call; it answered with no body. */ success: true;
		  };
};
