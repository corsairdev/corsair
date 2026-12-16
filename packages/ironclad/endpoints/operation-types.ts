// Generated from Ironclad's OpenAPI spec (https://developer.ironcladapp.com/llms.txt,
// fetched 2026-12-11); ironclad-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type IroncladJsonValue =
	| null
	| boolean
	| number
	| string
	| IroncladJsonValue[]
	| { [key: string]: IroncladJsonValue | undefined };

export const IRONCLAD_OPERATION_IDS = [
	'attributeSources.launchWorkflow',
	'attributeSources.refreshWorkflow',
	'entities.create',
	'entities.delete',
	'entities.get',
	'entities.list',
	'entities.listIds',
	'entities.update',
	'entityRelationshipTypes.list',
	'exports.create',
	'exports.download',
	'exports.get',
	'obligationInstances.list',
	'obligationTypes.list',
	'obligations.create',
	'obligations.delete',
	'obligations.get',
	'obligations.list',
	'obligations.update',
	'recordActions.run',
	'recordAttachments.create',
	'recordAttachments.delete',
	'recordAttachments.download',
	'recordExports.create',
	'recordExports.getStatus',
	'recordGroupGrants.add',
	'recordGroupGrants.list',
	'recordGroupGrants.remove',
	'recordImports.addDocument',
	'recordImports.create',
	'recordImports.getPredictions',
	'recordUserGrants.add',
	'recordUserGrants.list',
	'recordUserGrants.remove',
	'records.create',
	'records.delete',
	'records.downloadSpreadsheet',
	'records.get',
	'records.list',
	'records.listIds',
	'records.listMetadata',
	'records.replace',
	'records.update',
	'scheduledSignatures.create',
	'scheduledSignatures.delete',
	'scheduledSignatures.update',
	'webhookSubscriptions.create',
	'webhookSubscriptions.delete',
	'webhookSubscriptions.get',
	'webhookSubscriptions.getVerificationKey',
	'webhookSubscriptions.list',
	'webhookSubscriptions.update',
	'workflowApprovals.list',
	'workflowApprovals.listRequests',
	'workflowApprovals.update',
	'workflowComments.create',
	'workflowComments.get',
	'workflowComments.list',
	'workflowDocuments.create',
	'workflowDocuments.download',
	'workflowDocuments.list',
	'workflowDocuments.uploadSigned',
	'workflowEmailAttachments.download',
	'workflowEmailThreads.get',
	'workflowEmailThreads.list',
	'workflowJobs.create',
	'workflowJobs.get',
	'workflowParticipants.list',
	'workflowRoles.listEligibleAssignees',
	'workflowRoles.updateAssignment',
	'workflowSchemas.get',
	'workflowSchemas.list',
	'workflowSignatures.cancel',
	'workflowSignatures.getStatus',
	'workflowSignatures.send',
	'workflowSignatures.updateCustomStatus',
	'workflowSignatures.updatePacket',
	'workflowSigners.delete',
	'workflowSigners.list',
	'workflowSigners.remind',
	'workflowSigners.update',
	'workflows.cancel',
	'workflows.create',
	'workflows.get',
	'workflows.getTurnHistory',
	'workflows.list',
	'workflows.listIds',
	'workflows.pause',
	'workflows.resume',
	'workflows.revertToReview',
	'workflows.updateAttributes',
] as const;

export type IroncladOperationId = (typeof IRONCLAD_OPERATION_IDS)[number];

/** The access a grant gives: `view` to read the record, `edit` to read and change it. */
export type IroncladAddRecordGroupGrantsRecordAccessLevelInput =
	| 'view'
	| 'edit';

/** A group to give access to. It must be in your company and able to open the record's repository. If the group already has access, its access level is replaced with this one. */
export type IroncladAddRecordGroupGrantsRecordGroupGrantRequestInput = {
	/** The Ironclad ID of the group. */
	id: string;
	accessLevel: IroncladAddRecordGroupGrantsRecordAccessLevelInput;
};

/** The access a grant gives: `view` to read the record, `edit` to read and change it. */
export type IroncladAddRecordUserGrantsRecordAccessLevelInput = 'view' | 'edit';

/** A person to give access to, identified by either `id` or `email` (not both). They must be in your company and able to open the record's repository. If their repository permission already sets their access to this type of record, that level is used instead of `accessLevel`. */
export type IroncladAddRecordUserGrantsRecordUserGrantRequestInput =
	| {
			/** The Ironclad ID of the user. */
			id: string;
			accessLevel: IroncladAddRecordUserGrantsRecordAccessLevelInput;
	  }
	| {
			/** The email address of the user in Ironclad. */
			email: string;
			accessLevel: IroncladAddRecordUserGrantsRecordAccessLevelInput;
	  };

/** Must be set to true if mentioning users who are not participants on the workflow. */
export type IroncladCancelAWorkflowAddUsersToWorkflowModelInput = boolean;

export type IroncladCancelAWorkflowCommentModelInput = {
	/** The comment text to add, accepts user mentions in the form of <@user_id_or_email>. */
	message: string;
	addUsersToWorkflow?: IroncladCancelAWorkflowAddUsersToWorkflowModelInput;
};

/** Must be set to true if mentioning users who are not participants on the workflow. */
export type IroncladCreateACommentOnAWorkflowAddUsersToWorkflowModelInput =
	boolean;

/** The data that will be used to populate the workflow's fields. Learn more about the various attributes and their associated types by viewing the [Launch a Workflow](https://developer.ironcladapp.com/docs/launch-a-workflow) guide. Your attributes will differ and include more than this simple example. */
export type IroncladCreateANewWorkflowAsyncAttributesModelInput = {
	counterpartyName: string;
	/** The files for the draft documents of this workflow. For JSON requests, provide a `url`. For synchronous multipart/form-data requests, provide a `file` key whose value is the form-data field name of the uploaded file. Asynchronous launch supports JSON requests only. */
	draft?: Array<IroncladCreateANewWorkflowAsyncFileUploadModelInput>;
	/** Indicate the type of paper source used on a contract that supports both templatized and third party paper functionality. This field is required when there exists a question for selecting paper source on the template */
	paperSource?: 'Counterparty paper' | 'Our paper';
	/** The readable ID (e.g. "IC-123") or UUID of the record to link as a related record. */
	localLinkedRecord?: string;
	/** The readable ID (e.g. "IC-456") or UUID of the record to set as the parent record. */
	localParentRecord?: string;
	/** The readable ID (e.g. "IC-789") or UUID of the record to set as the child record. */
	localChildRecord?: string;
};

export type IroncladCreateANewWorkflowAsyncFileUploadModelInput =
	| {
			url: string;
	  }
	| {
			file: string;
	  };

/** A read-only link from an Ironclad workflow back to a record in a partner's system. */
export type IroncladCreateANewWorkflowAsyncStaticExternalLinkModelInput = {
	/** The record's URL. Must use https and must not embed credentials. Maximum 2048 characters. */
	url: string;
	/** Text shown for the link, such as the record's name or number. Maximum 200 characters. */
	label: string;
};

/** The identifier of the workflow template */
export type IroncladCreateANewWorkflowAsyncWorkflowTemplateIdModelInput =
	string;

/** Identifies the type of relationship this child record has with its parent (e.g. amendment) */
export type IroncladCreateARecordLinkTypeInput = 'amendment' | 'obligation';

/** Configuration specifying which properties should be amended from this amendment record to its parent. Keys are property names, values define the amendment behavior. Only valid when parentLinkType is 'amendment'. */
export type IroncladCreateARecordPropertiesToAmendInput = Record<
	string,
	IroncladCreateARecordRollUpConfigurationInput
>;

/** Object containing Record IDs or Ironclad IDs to be set as the parent of the current record. */
export type IroncladCreateARecordRecordParentModelInput = {
	/** The ID or Ironclad ID (readable ID) of the record to set as parent */
	recordId: string;
	parentLinkType?: IroncladCreateARecordLinkTypeInput;
};

export type IroncladCreateARecordRecordPropertyLinkModelInput = {
	recordId: string;
};

export type IroncladCreateARecordRollUpConfigurationInput = {
	/** How to amend the property value. Currently only 'replace' is supported. */
	amendmentType: 'replace';
};

/** How event payloads are framed. `single` (default) sends one event object per POST; `batched` delivers events as a JSON array, each element carrying an `eventId` to deduplicate on. */
export type IroncladCreateAWebhookWebhookCreateDeliveryModeInput =
	| 'single'
	| 'batched';

/** The status of the webhook. A `disabled` webhook is not triggered. */
export type IroncladCreateAWebhookWebhookCreateStatusInput =
	| 'enabled'
	| 'disabled';

/** An optional human-readable description for the webhook. */
export type IroncladCreateAWebhookWebhookDescriptionInput = string;

/** Events that can be subscribed to using a webhook. */
export type IroncladCreateAWebhookWebhookEventInput =
	| '*'
	| 'workflow_launched'
	| 'workflow_updated'
	| 'workflow_cancelled'
	| 'workflow_deleted'
	| 'workflow_completed'
	| 'workflow_approval_status_changed'
	| 'workflow_attribute_updated'
	| 'workflow_comment_added'
	| 'workflow_comment_removed'
	| 'workflow_comment_updated'
	| 'workflow_comment_reaction_added'
	| 'workflow_comment_reaction_removed'
	| 'workflow_counterparty_invite_sent'
	| 'workflow_counterparty_invite_revoked'
	| 'workflow_documents_added'
	| 'workflow_documents_removed'
	| 'workflow_documents_updated'
	| 'workflow_documents_renamed'
	| 'workflow_document_edited'
	| 'workflow_changed_turn'
	| 'workflow_paused'
	| 'workflow_resumed'
	| 'workflow_signature_packet_cancelled'
	| 'workflow_signature_packet_document_moved'
	| 'workflow_signature_packet_fully_signed'
	| 'workflow_signature_packet_sent'
	| 'workflow_signature_packet_signatures_collected'
	| 'workflow_signature_packet_signer_first_viewed'
	| 'workflow_signature_packet_signer_viewed'
	| 'workflow_signature_packet_uploaded'
	| 'workflow_signer_added'
	| 'workflow_signer_removed'
	| 'workflow_signer_reassigned'
	| 'workflow_step_updated'
	| 'workflow_roles_assigned'
	| 'record_contract_status_changed'
	| 'contract_updated'
	| 'obligation_created'
	| 'obligation_status_changed'
	| 'obligation_due_date_changed'
	| 'obligation_assignee_changed'
	| 'obligation_updated'
	| 'obligations_extraction_completed';

/** Per-subscription filtering for `contract_updated`. A contract change is delivered when its record type is one of `recordTypeIds` AND its workflow stage is one of `stages`. Required when `events` includes `contract_updated`. */
export type IroncladCreateAWebhookWebhookFiltersInput = {
	/** Record type ids to deliver changes for (at least one required). */
	recordTypeIds: Array<string>;
	/** Workflow stages to deliver changes for (at least one required). Matched against the record's stage when the change is processed, so stages can repeat or be skipped. `imported` matches records with no workflow. */
	stages: Array<
		| 'create'
		| 'review'
		| 'sign'
		| 'archive'
		| 'completed'
		| 'cancelled'
		| 'paused'
		| 'imported'
	>;
};

/** A human-readable name for the webhook. Defaults to the target URL when not set. */
export type IroncladCreateAWebhookWebhookNameInput = string;

/** Payload shaping for `contract_updated`, separate from filtering. */
export type IroncladCreateAWebhookWebhookPayloadOptionsInput = {
	/** Allow-list of property keys whose current values are projected into the event payload. Maximum 20 keys. */
	includeProperties?: Array<string>;
};

/** Every `WebhookEvent` except `contract_updated`. Subscriptions limited to these events need no contract filters. */
export type IroncladCreateAWebhookWebhookStandardEventInput =
	| '*'
	| 'workflow_launched'
	| 'workflow_updated'
	| 'workflow_cancelled'
	| 'workflow_deleted'
	| 'workflow_completed'
	| 'workflow_approval_status_changed'
	| 'workflow_attribute_updated'
	| 'workflow_comment_added'
	| 'workflow_comment_removed'
	| 'workflow_comment_updated'
	| 'workflow_comment_reaction_added'
	| 'workflow_comment_reaction_removed'
	| 'workflow_counterparty_invite_sent'
	| 'workflow_counterparty_invite_revoked'
	| 'workflow_documents_added'
	| 'workflow_documents_removed'
	| 'workflow_documents_updated'
	| 'workflow_documents_renamed'
	| 'workflow_document_edited'
	| 'workflow_changed_turn'
	| 'workflow_paused'
	| 'workflow_resumed'
	| 'workflow_signature_packet_cancelled'
	| 'workflow_signature_packet_document_moved'
	| 'workflow_signature_packet_fully_signed'
	| 'workflow_signature_packet_sent'
	| 'workflow_signature_packet_signatures_collected'
	| 'workflow_signature_packet_signer_first_viewed'
	| 'workflow_signature_packet_signer_viewed'
	| 'workflow_signature_packet_uploaded'
	| 'workflow_signer_added'
	| 'workflow_signer_removed'
	| 'workflow_signer_reassigned'
	| 'workflow_step_updated'
	| 'workflow_roles_assigned'
	| 'record_contract_status_changed'
	| 'obligation_created'
	| 'obligation_status_changed'
	| 'obligation_due_date_changed'
	| 'obligation_assignee_changed'
	| 'obligation_updated'
	| 'obligations_extraction_completed';

/** The HTTPS URL that receives webhook event payloads. */
export type IroncladCreateAWebhookWebhookTargetURLInput = string;

/** Must be set to true if mentioning users who are not participants on the workflow. */
export type IroncladCreateAWorkflowDocumentAddUsersToWorkflowModelInput =
	boolean;

export type IroncladCreateAWorkflowDocumentCommentModelInput = {
	/** The comment text to add, accepts user mentions in the form of <@user_id_or_email>. */
	message: string;
	addUsersToWorkflow?: IroncladCreateAWorkflowDocumentAddUsersToWorkflowModelInput;
};

/** A custom clause language position */
export type IroncladCreateAnEntityClauseLanguagePositionCustomInput = {
	/** The source type of the custom clause */
	type: 'custom';
};

/** A playbook clause language position */
export type IroncladCreateAnEntityClauseLanguagePositionPlaybookInput = {
	/** The source type of the playbook clause */
	type: 'playbook';
	/** The name of the playbook clause */
	name: string;
	/** Whether the playbook clause is the preferred language */
	preferred: boolean;
};

/** The entity properties associated with the entity */
export type IroncladCreateAnEntityEntityPropertiesInput = Record<
	string,
	IroncladCreateAnEntityEntityPropertyTypeInput
>;

export type IroncladCreateAnEntityEntityPropertyTypeInput =
	| IroncladCreateAnEntityRecordPropertyStringInput
	| IroncladCreateAnEntityRecordPropertyNumberInput
	| IroncladCreateAnEntityRecordPropertyBooleanInput
	| IroncladCreateAnEntityRecordPropertyDateInput
	| IroncladCreateAnEntityRecordPropertyDurationInput
	| IroncladCreateAnEntityRecordPropertyEmailInput
	| IroncladCreateAnEntityRecordPropertyMonetaryAmountInput
	| IroncladCreateAnEntityRecordPropertyAddressInput;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladCreateAnEntityEntityReferenceValueInput = {
	/** The unique identifier of the referenced record */
	recordId: string;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string>;
	/** The unique identifier of the referenced record */
	readableId?: string;
	attributes?: IroncladCreateAnEntityEntityPropertiesInput;
};

/** An address-type record property */
export type IroncladCreateAnEntityRecordPropertyAddressInput = {
	/** The data type of the property */
	type: 'address';
	/** The address */
	value: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string>;
		/** Locality (City, Town, etc) */
		locality?: string;
		/** Country */
		country?: string;
		/** Region (State, Province, etc) */
		region?: string;
		/** Postcode (ZIP code, etc) */
		postcode?: string;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string;
	};
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string>;
		/** Original Locality (City, Town, etc) */
		locality?: string;
		/** Original Country */
		country?: string;
		/** Original Region (State, Province, etc) */
		region?: string;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string;
	};
};

/** An array-type record property */
export type IroncladCreateAnEntityRecordPropertyArrayInput = {
	/** The data type of the property */
	type: 'array';
	value: Array<
		| string
		| {
				recordId: string;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string;
				namedTypeIds?: Array<string>;
				readableId?: string;
				attributes?: Record<string, IroncladJsonValue>;
		  }
	>;
};

/** A true/false boolean-type record property */
export type IroncladCreateAnEntityRecordPropertyBooleanInput = {
	/** The data type of the property */
	type: 'boolean';
	/** The boolean value of the property */
	value: boolean;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean;
};

/** A clause-type record property */
export type IroncladCreateAnEntityRecordPropertyClauseInput = {
	/** The data type of the property */
	type: 'clause';
	/** The clause value of the property */
	value: {
		/** The source of the clause property */
		source: 'ai' | 'manual';
		/** The string key denoting which type of clause used */
		clauseType?: string;
		/** The actual paragraph text used */
		clauseText?: string;
		/** The unique identifier of the document that contains the clause */
		documentId?: string;
		/** The position of the clause in the document */
		languagePosition?:
			| IroncladCreateAnEntityClauseLanguagePositionCustomInput
			| IroncladCreateAnEntityClauseLanguagePositionPlaybookInput;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset: number;
			/** The position in the document where the clause ends */
			endOffset: number;
			/** The bounding polygon of the clause in the document */
			boundingPoly: Array<{
				/** The x coordinate of the bounding polygon */
				x: number;
				/** The y coordinate of the bounding polygon */
				y: number;
			}>;
			/** The page number of the clause in the document */
			pageNumber?: number;
		};
	};
};

/** A date-type record property */
export type IroncladCreateAnEntityRecordPropertyDateInput = {
	/** The data type of the property */
	type: 'date';
	/** The date value of the property in ISO8601 format */
	value: string;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string;
};

/** A duration-type record property */
export type IroncladCreateAnEntityRecordPropertyDurationInput = {
	/** The data type of the property */
	type: 'duration';
	/** The duration value of the property in ISO8601 format */
	value: string;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string;
};

/** An email-type record property */
export type IroncladCreateAnEntityRecordPropertyEmailInput = {
	/** The data type of the property */
	type: 'email';
	/** The email value of the property */
	value: string;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string;
};

/** A monetary amount-type record property */
export type IroncladCreateAnEntityRecordPropertyMonetaryAmountInput = {
	/** The data type of the property */
	type: 'monetary_amount';
	/** The monetary amount value of the property */
	value: {
		/** The currency of the monetary value in ISO 4217 format */
		currency: string;
		/** The amount of the monetary value */
		amount: number;
	};
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency: string;
		/** The original amount of the monetary value */
		amount: number;
	};
};

/** A number-type record property */
export type IroncladCreateAnEntityRecordPropertyNumberInput = {
	/** The data type of the property */
	type: 'number';
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value: number;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number;
};

/** A playbook-based clause-type record property */
export type IroncladCreateAnEntityRecordPropertyPlaybookClauseInput = {
	/** The data type of the property */
	type: 'playbookClause';
	/** The playbook clause name */
	value: string;
};

/** A reference-type record property that points to another record */
export type IroncladCreateAnEntityRecordPropertyReferenceInput = {
	/** The data type of the property */
	type: 'reference';
	value: IroncladCreateAnEntityEntityReferenceValueInput;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId: string;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string>;
		/** The unique identifier of the original referenced record */
		readableId?: string;
		attributes?: IroncladCreateAnEntityEntityPropertiesInput;
	};
};

/** A text-type record property */
export type IroncladCreateAnEntityRecordPropertyStringInput = {
	/** The data type of the property */
	type: 'string';
	/** The string value of the property */
	value: string;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string;
};

export type IroncladCreateAnEntityRecordPropertyTypeInput =
	| IroncladCreateAnEntityRecordPropertyStringInput
	| IroncladCreateAnEntityRecordPropertyNumberInput
	| IroncladCreateAnEntityRecordPropertyBooleanInput
	| IroncladCreateAnEntityRecordPropertyDateInput
	| IroncladCreateAnEntityRecordPropertyDurationInput
	| IroncladCreateAnEntityRecordPropertyEmailInput
	| IroncladCreateAnEntityRecordPropertyMonetaryAmountInput
	| IroncladCreateAnEntityRecordPropertyClauseInput
	| IroncladCreateAnEntityRecordPropertyPlaybookClauseInput
	| IroncladCreateAnEntityRecordPropertyAddressInput
	| IroncladCreateAnEntityRecordPropertyArrayInput
	| IroncladCreateAnEntityRecordPropertyReferenceInput;

/** The key of the relationship type to be added to the entity. The key must match a valid relationship type in the company settings. The key is displayed on the relationship types page in Data Manager and is always a single word without spaces that starts with a lowercase. For now, only one… */
export type IroncladCreateAnEntityRelationshipTypeKeyInput = Array<string>;

/** A custom clause language position */
export type IroncladCreateAnObligationClauseLanguagePositionCustomInput = {
	/** The source type of the custom clause */
	type: 'custom';
};

/** A playbook clause language position */
export type IroncladCreateAnObligationClauseLanguagePositionPlaybookInput = {
	/** The source type of the playbook clause */
	type: 'playbook';
	/** The name of the playbook clause */
	name: string;
	/** Whether the playbook clause is the preferred language */
	preferred: boolean;
};

/** The entity properties associated with the entity */
export type IroncladCreateAnObligationEntityPropertiesInput = Record<
	string,
	IroncladCreateAnObligationEntityPropertyTypeInput
>;

export type IroncladCreateAnObligationEntityPropertyTypeInput =
	| IroncladCreateAnObligationRecordPropertyStringInput
	| IroncladCreateAnObligationRecordPropertyNumberInput
	| IroncladCreateAnObligationRecordPropertyBooleanInput
	| IroncladCreateAnObligationRecordPropertyDateInput
	| IroncladCreateAnObligationRecordPropertyDurationInput
	| IroncladCreateAnObligationRecordPropertyEmailInput
	| IroncladCreateAnObligationRecordPropertyMonetaryAmountInput
	| IroncladCreateAnObligationRecordPropertyAddressInput;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladCreateAnObligationEntityReferenceValueInput = {
	/** The unique identifier of the referenced record */
	recordId: string;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string>;
	/** The unique identifier of the referenced record */
	readableId?: string;
	attributes?: IroncladCreateAnObligationEntityPropertiesInput;
};

/** The key of the obligation type to be added to the obligation. Only one obligation type can be added or updated per obligation, currently. More info on obligation types can be found in the [Obligation Types](https://support.ironcladapp.com/hc/en-us/articles/41818015138839-Obligation-Types) article. */
export type IroncladCreateAnObligationObligationTypeKeyInput = Array<string>;

/** An address-type record property */
export type IroncladCreateAnObligationRecordPropertyAddressInput = {
	/** The data type of the property */
	type: 'address';
	/** The address */
	value: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string>;
		/** Locality (City, Town, etc) */
		locality?: string;
		/** Country */
		country?: string;
		/** Region (State, Province, etc) */
		region?: string;
		/** Postcode (ZIP code, etc) */
		postcode?: string;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string;
	};
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string>;
		/** Original Locality (City, Town, etc) */
		locality?: string;
		/** Original Country */
		country?: string;
		/** Original Region (State, Province, etc) */
		region?: string;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string;
	};
};

/** An array-type record property */
export type IroncladCreateAnObligationRecordPropertyArrayInput = {
	/** The data type of the property */
	type: 'array';
	value: Array<
		| string
		| {
				recordId: string;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string;
				namedTypeIds?: Array<string>;
				readableId?: string;
				attributes?: Record<string, IroncladJsonValue>;
		  }
	>;
};

/** A true/false boolean-type record property */
export type IroncladCreateAnObligationRecordPropertyBooleanInput = {
	/** The data type of the property */
	type: 'boolean';
	/** The boolean value of the property */
	value: boolean;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean;
};

/** A clause-type record property */
export type IroncladCreateAnObligationRecordPropertyClauseInput = {
	/** The data type of the property */
	type: 'clause';
	/** The clause value of the property */
	value: {
		/** The source of the clause property */
		source: 'ai' | 'manual';
		/** The string key denoting which type of clause used */
		clauseType?: string;
		/** The actual paragraph text used */
		clauseText?: string;
		/** The unique identifier of the document that contains the clause */
		documentId?: string;
		/** The position of the clause in the document */
		languagePosition?:
			| IroncladCreateAnObligationClauseLanguagePositionCustomInput
			| IroncladCreateAnObligationClauseLanguagePositionPlaybookInput;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset: number;
			/** The position in the document where the clause ends */
			endOffset: number;
			/** The bounding polygon of the clause in the document */
			boundingPoly: Array<{
				/** The x coordinate of the bounding polygon */
				x: number;
				/** The y coordinate of the bounding polygon */
				y: number;
			}>;
			/** The page number of the clause in the document */
			pageNumber?: number;
		};
	};
};

/** A date-type record property */
export type IroncladCreateAnObligationRecordPropertyDateInput = {
	/** The data type of the property */
	type: 'date';
	/** The date value of the property in ISO8601 format */
	value: string;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string;
};

/** A duration-type record property */
export type IroncladCreateAnObligationRecordPropertyDurationInput = {
	/** The data type of the property */
	type: 'duration';
	/** The duration value of the property in ISO8601 format */
	value: string;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string;
};

/** An email-type record property */
export type IroncladCreateAnObligationRecordPropertyEmailInput = {
	/** The data type of the property */
	type: 'email';
	/** The email value of the property */
	value: string;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string;
};

/** A monetary amount-type record property */
export type IroncladCreateAnObligationRecordPropertyMonetaryAmountInput = {
	/** The data type of the property */
	type: 'monetary_amount';
	/** The monetary amount value of the property */
	value: {
		/** The currency of the monetary value in ISO 4217 format */
		currency: string;
		/** The amount of the monetary value */
		amount: number;
	};
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency: string;
		/** The original amount of the monetary value */
		amount: number;
	};
};

/** A number-type record property */
export type IroncladCreateAnObligationRecordPropertyNumberInput = {
	/** The data type of the property */
	type: 'number';
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value: number;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number;
};

/** A playbook-based clause-type record property */
export type IroncladCreateAnObligationRecordPropertyPlaybookClauseInput = {
	/** The data type of the property */
	type: 'playbookClause';
	/** The playbook clause name */
	value: string;
};

/** A reference-type record property that points to another record */
export type IroncladCreateAnObligationRecordPropertyReferenceInput = {
	/** The data type of the property */
	type: 'reference';
	value: IroncladCreateAnObligationEntityReferenceValueInput;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId: string;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string>;
		/** The unique identifier of the original referenced record */
		readableId?: string;
		attributes?: IroncladCreateAnObligationEntityPropertiesInput;
	};
};

/** A text-type record property */
export type IroncladCreateAnObligationRecordPropertyStringInput = {
	/** The data type of the property */
	type: 'string';
	/** The string value of the property */
	value: string;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string;
};

export type IroncladCreateAnObligationRecordPropertyTypeInput =
	| IroncladCreateAnObligationRecordPropertyStringInput
	| IroncladCreateAnObligationRecordPropertyNumberInput
	| IroncladCreateAnObligationRecordPropertyBooleanInput
	| IroncladCreateAnObligationRecordPropertyDateInput
	| IroncladCreateAnObligationRecordPropertyDurationInput
	| IroncladCreateAnObligationRecordPropertyEmailInput
	| IroncladCreateAnObligationRecordPropertyMonetaryAmountInput
	| IroncladCreateAnObligationRecordPropertyClauseInput
	| IroncladCreateAnObligationRecordPropertyPlaybookClauseInput
	| IroncladCreateAnObligationRecordPropertyAddressInput
	| IroncladCreateAnObligationRecordPropertyArrayInput
	| IroncladCreateAnObligationRecordPropertyReferenceInput;

export type IroncladExportDataExportConfigAuditLogInput = {
	/** Array of categories of audit log events to include in the export. */
	eventCategories?: Array<'user_entitlement' | 'integration_errors'>;
};

export type IroncladExportDataExportConfigWorkflowActivitiesInput = {
	/** Array of available custom metadata properties to include in export. Contact support for assistance on locating your custom metadata properties. */
	metadataProperties?: Array<string>;
	/** Include comment details in export. */
	includeCommentDetail?: boolean;
};

/** The export identifier. */
export type IroncladGetRecordsExportStatusRecordsExportIdInput = string;

/** The data that will be used to populate the workflow's fields. Learn more about the various attributes and their associated types by viewing the [Launch a Workflow](https://developer.ironcladapp.com/docs/launch-a-workflow) guide. Your attributes will differ and include more than this simple example. */
export type IroncladLaunchANewWorkflowAttributesModelInput = {
	counterpartyName: string;
	/** The files for the draft documents of this workflow. For JSON requests, provide a `url`. For synchronous multipart/form-data requests, provide a `file` key whose value is the form-data field name of the uploaded file. Asynchronous launch supports JSON requests only. */
	draft?: Array<IroncladLaunchANewWorkflowFileUploadModelInput>;
	/** Indicate the type of paper source used on a contract that supports both templatized and third party paper functionality. This field is required when there exists a question for selecting paper source on the template */
	paperSource?: 'Counterparty paper' | 'Our paper';
	/** The readable ID (e.g. "IC-123") or UUID of the record to link as a related record. */
	localLinkedRecord?: string;
	/** The readable ID (e.g. "IC-456") or UUID of the record to set as the parent record. */
	localParentRecord?: string;
	/** The readable ID (e.g. "IC-789") or UUID of the record to set as the child record. */
	localChildRecord?: string;
};

export type IroncladLaunchANewWorkflowFileUploadModelInput =
	| {
			url: string;
	  }
	| {
			file: string;
	  };

/** A read-only link from an Ironclad workflow back to a record in a partner's system. */
export type IroncladLaunchANewWorkflowStaticExternalLinkModelInput = {
	/** The record's URL. Must use https and must not embed credentials. Maximum 2048 characters. */
	url: string;
	/** Text shown for the link, such as the record's name or number. Maximum 200 characters. */
	label: string;
};

/** The identifier of the workflow template */
export type IroncladLaunchANewWorkflowWorkflowTemplateIdModelInput = string;

/** Must be set to true if mentioning users who are not participants on the workflow. */
export type IroncladPauseAWorkflowAddUsersToWorkflowModelInput = boolean;

export type IroncladPauseAWorkflowCommentModelInput = {
	/** The comment text to add, accepts user mentions in the form of <@user_id_or_email>. */
	message: string;
	addUsersToWorkflow?: IroncladPauseAWorkflowAddUsersToWorkflowModelInput;
};

/** Identifies the type of relationship this child record has with its parent (e.g. amendment) */
export type IroncladReplaceARecordLinkTypeInput = 'amendment' | 'obligation';

/** Configuration specifying which properties should be amended from this amendment record to its parent. Keys are property names, values define the amendment behavior. Only valid when parentLinkType is 'amendment'. */
export type IroncladReplaceARecordPropertiesToAmendInput = Record<
	string,
	IroncladReplaceARecordRollUpConfigurationInput
>;

/** Object containing Record IDs or Ironclad IDs to be set as the parent of the current record. */
export type IroncladReplaceARecordRecordParentModelInput = {
	/** The ID or Ironclad ID (readable ID) of the record to set as parent */
	recordId: string;
	parentLinkType?: IroncladReplaceARecordLinkTypeInput;
};

export type IroncladReplaceARecordRecordPropertyLinkModelInput = {
	recordId: string;
};

export type IroncladReplaceARecordRollUpConfigurationInput = {
	/** How to amend the property value. Currently only 'replace' is supported. */
	amendmentType: 'replace';
};

/** Must be set to true if mentioning users who are not participants on the workflow. */
export type IroncladResumeAWorkflowAddUsersToWorkflowModelInput = boolean;

export type IroncladResumeAWorkflowCommentModelInput = {
	/** The comment text to add, accepts user mentions in the form of <@user_id_or_email>. */
	message: string;
	addUsersToWorkflow?: IroncladResumeAWorkflowAddUsersToWorkflowModelInput;
};

export type IroncladRunAnActionOnARecordEffectiveContractActionPropertiesInput =
	{
		/** The initial term is the time from the effective date that the agreement will be effective for. If not defined, then the agreement will be active until the expiration date. If an expiration date is also not defined then the agreement will be active indefinitely, until the status of the agreement… */
		standard_initialTermLength?: {
			type: 'duration';
			value: string;
		};
		/** Expiration date is when this agreement will end or become inactive. If an expiration date isn't present then the effective date plus the initial term length are used to expire the contract. */
		expirationDate?: {
			type: 'date';
			value: string;
		};
	};

export type IroncladRunAnActionOnARecordRenewalContractActionPropertiesInput = {
	/** The number of renewals an auto-renewal or optional extension with limited renewals has left. */
	standard_renewalsRemaining?: {
		type: 'number';
		value: number;
	};
	/** An agreement may have an opt-out date that lets you opt-out of the upcoming auto-renewal before it renews. */
	standard_renewalOptOutDate?: {
		type: 'date';
		value: string;
	};
	/** An agreement may have an opt-out period that lets you opt-out of the upcoming auto-renewal before it renews. In the case of an opt period the last day to opt-out is the expiration date minus the opt-out period. */
	standard_renewalOptOutPeriod?: {
		type: 'duration';
		value: string;
	};
} & IroncladRunAnActionOnARecordRenewalTermLengthContractActionPropertiesInput;

export type IroncladRunAnActionOnARecordRenewalTermLengthContractActionPropertiesInput =
	{
		/** Renewal Term Length */
		standard_renewalTermLength?: {
			type: 'duration';
			value: string;
		};
	};

export type IroncladRunAnActionOnARecordRenewalTypeContractActionPropertiesInput =
	{
		/** The renewal type for an agreement will govern what happens on its expiration date if it has one. Accepted values for renewal type: Auto-Renew: These agreements will automatically renew on their expiration date which means they will then have a new expiration date which would be the current date… */
		standard_renewalType: {
			type: 'string';
			value:
				| 'Auto-Renew'
				| 'Optional Extension'
				| 'Evergreen'
				| 'None'
				| 'Other';
		};
		/** This property helps downstream reporting for when you have a renewal type not defined by the system. */
		otherRenewalType?: {
			type: 'string';
			value: string;
		};
	};

/** How event payloads are framed. `single` sends one event object per POST; `batched` delivers events as a JSON array, each element carrying an `eventId` to deduplicate on, and is required for `contract_updated`. Subscriptions without a delivery mode behave as `single`. */
export type IroncladUpdateAWebhookWebhookDeliveryModeInput =
	| 'single'
	| 'batched';

/** An optional human-readable description for the webhook. */
export type IroncladUpdateAWebhookWebhookDescriptionInput = string;

/** Events that can be subscribed to using a webhook. */
export type IroncladUpdateAWebhookWebhookEventInput =
	| '*'
	| 'workflow_launched'
	| 'workflow_updated'
	| 'workflow_cancelled'
	| 'workflow_deleted'
	| 'workflow_completed'
	| 'workflow_approval_status_changed'
	| 'workflow_attribute_updated'
	| 'workflow_comment_added'
	| 'workflow_comment_removed'
	| 'workflow_comment_updated'
	| 'workflow_comment_reaction_added'
	| 'workflow_comment_reaction_removed'
	| 'workflow_counterparty_invite_sent'
	| 'workflow_counterparty_invite_revoked'
	| 'workflow_documents_added'
	| 'workflow_documents_removed'
	| 'workflow_documents_updated'
	| 'workflow_documents_renamed'
	| 'workflow_document_edited'
	| 'workflow_changed_turn'
	| 'workflow_paused'
	| 'workflow_resumed'
	| 'workflow_signature_packet_cancelled'
	| 'workflow_signature_packet_document_moved'
	| 'workflow_signature_packet_fully_signed'
	| 'workflow_signature_packet_sent'
	| 'workflow_signature_packet_signatures_collected'
	| 'workflow_signature_packet_signer_first_viewed'
	| 'workflow_signature_packet_signer_viewed'
	| 'workflow_signature_packet_uploaded'
	| 'workflow_signer_added'
	| 'workflow_signer_removed'
	| 'workflow_signer_reassigned'
	| 'workflow_step_updated'
	| 'workflow_roles_assigned'
	| 'record_contract_status_changed'
	| 'contract_updated'
	| 'obligation_created'
	| 'obligation_status_changed'
	| 'obligation_due_date_changed'
	| 'obligation_assignee_changed'
	| 'obligation_updated'
	| 'obligations_extraction_completed';

/** Per-subscription filtering for `contract_updated`. A contract change is delivered when its record type is one of `recordTypeIds` AND its workflow stage is one of `stages`. Required when `events` includes `contract_updated`. */
export type IroncladUpdateAWebhookWebhookFiltersInput = {
	/** Record type ids to deliver changes for (at least one required). */
	recordTypeIds: Array<string>;
	/** Workflow stages to deliver changes for (at least one required). Matched against the record's stage when the change is processed, so stages can repeat or be skipped. `imported` matches records with no workflow. */
	stages: Array<
		| 'create'
		| 'review'
		| 'sign'
		| 'archive'
		| 'completed'
		| 'cancelled'
		| 'paused'
		| 'imported'
	>;
};

/** A human-readable name for the webhook. Defaults to the target URL when not set. */
export type IroncladUpdateAWebhookWebhookNameInput = string;

/** Payload shaping for `contract_updated`, separate from filtering. */
export type IroncladUpdateAWebhookWebhookPayloadOptionsInput = {
	/** Allow-list of property keys whose current values are projected into the event payload. Maximum 20 keys. */
	includeProperties?: Array<string>;
};

/** The status of the webhook. A `disabled` webhook is not triggered. */
export type IroncladUpdateAWebhookWebhookStatusInputInput =
	| 'enabled'
	| 'disabled';

/** The HTTPS URL that receives webhook event payloads. */
export type IroncladUpdateAWebhookWebhookTargetURLInput = string;

/** A custom clause language position */
export type IroncladUpdateAnEntityClauseLanguagePositionCustomInput = {
	/** The source type of the custom clause */
	type: 'custom';
};

/** A playbook clause language position */
export type IroncladUpdateAnEntityClauseLanguagePositionPlaybookInput = {
	/** The source type of the playbook clause */
	type: 'playbook';
	/** The name of the playbook clause */
	name: string;
	/** Whether the playbook clause is the preferred language */
	preferred: boolean;
};

/** The entity properties associated with the entity */
export type IroncladUpdateAnEntityEntityPropertiesInput = Record<
	string,
	IroncladUpdateAnEntityEntityPropertyTypeInput
>;

export type IroncladUpdateAnEntityEntityPropertyTypeInput =
	| IroncladUpdateAnEntityRecordPropertyStringInput
	| IroncladUpdateAnEntityRecordPropertyNumberInput
	| IroncladUpdateAnEntityRecordPropertyBooleanInput
	| IroncladUpdateAnEntityRecordPropertyDateInput
	| IroncladUpdateAnEntityRecordPropertyDurationInput
	| IroncladUpdateAnEntityRecordPropertyEmailInput
	| IroncladUpdateAnEntityRecordPropertyMonetaryAmountInput
	| IroncladUpdateAnEntityRecordPropertyAddressInput;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladUpdateAnEntityEntityReferenceValueInput = {
	/** The unique identifier of the referenced record */
	recordId: string;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string>;
	/** The unique identifier of the referenced record */
	readableId?: string;
	attributes?: IroncladUpdateAnEntityEntityPropertiesInput;
};

/** An address-type record property */
export type IroncladUpdateAnEntityRecordPropertyAddressInput = {
	/** The data type of the property */
	type: 'address';
	/** The address */
	value: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string>;
		/** Locality (City, Town, etc) */
		locality?: string;
		/** Country */
		country?: string;
		/** Region (State, Province, etc) */
		region?: string;
		/** Postcode (ZIP code, etc) */
		postcode?: string;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string;
	};
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string>;
		/** Original Locality (City, Town, etc) */
		locality?: string;
		/** Original Country */
		country?: string;
		/** Original Region (State, Province, etc) */
		region?: string;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string;
	};
};

/** An array-type record property */
export type IroncladUpdateAnEntityRecordPropertyArrayInput = {
	/** The data type of the property */
	type: 'array';
	value: Array<
		| string
		| {
				recordId: string;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string;
				namedTypeIds?: Array<string>;
				readableId?: string;
				attributes?: Record<string, IroncladJsonValue>;
		  }
	>;
};

/** A true/false boolean-type record property */
export type IroncladUpdateAnEntityRecordPropertyBooleanInput = {
	/** The data type of the property */
	type: 'boolean';
	/** The boolean value of the property */
	value: boolean;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean;
};

/** A clause-type record property */
export type IroncladUpdateAnEntityRecordPropertyClauseInput = {
	/** The data type of the property */
	type: 'clause';
	/** The clause value of the property */
	value: {
		/** The source of the clause property */
		source: 'ai' | 'manual';
		/** The string key denoting which type of clause used */
		clauseType?: string;
		/** The actual paragraph text used */
		clauseText?: string;
		/** The unique identifier of the document that contains the clause */
		documentId?: string;
		/** The position of the clause in the document */
		languagePosition?:
			| IroncladUpdateAnEntityClauseLanguagePositionCustomInput
			| IroncladUpdateAnEntityClauseLanguagePositionPlaybookInput;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset: number;
			/** The position in the document where the clause ends */
			endOffset: number;
			/** The bounding polygon of the clause in the document */
			boundingPoly: Array<{
				/** The x coordinate of the bounding polygon */
				x: number;
				/** The y coordinate of the bounding polygon */
				y: number;
			}>;
			/** The page number of the clause in the document */
			pageNumber?: number;
		};
	};
};

/** A date-type record property */
export type IroncladUpdateAnEntityRecordPropertyDateInput = {
	/** The data type of the property */
	type: 'date';
	/** The date value of the property in ISO8601 format */
	value: string;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string;
};

/** A duration-type record property */
export type IroncladUpdateAnEntityRecordPropertyDurationInput = {
	/** The data type of the property */
	type: 'duration';
	/** The duration value of the property in ISO8601 format */
	value: string;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string;
};

/** An email-type record property */
export type IroncladUpdateAnEntityRecordPropertyEmailInput = {
	/** The data type of the property */
	type: 'email';
	/** The email value of the property */
	value: string;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string;
};

/** A monetary amount-type record property */
export type IroncladUpdateAnEntityRecordPropertyMonetaryAmountInput = {
	/** The data type of the property */
	type: 'monetary_amount';
	/** The monetary amount value of the property */
	value: {
		/** The currency of the monetary value in ISO 4217 format */
		currency: string;
		/** The amount of the monetary value */
		amount: number;
	};
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency: string;
		/** The original amount of the monetary value */
		amount: number;
	};
};

/** A number-type record property */
export type IroncladUpdateAnEntityRecordPropertyNumberInput = {
	/** The data type of the property */
	type: 'number';
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value: number;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number;
};

/** A playbook-based clause-type record property */
export type IroncladUpdateAnEntityRecordPropertyPlaybookClauseInput = {
	/** The data type of the property */
	type: 'playbookClause';
	/** The playbook clause name */
	value: string;
};

/** A reference-type record property that points to another record */
export type IroncladUpdateAnEntityRecordPropertyReferenceInput = {
	/** The data type of the property */
	type: 'reference';
	value: IroncladUpdateAnEntityEntityReferenceValueInput;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId: string;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string>;
		/** The unique identifier of the original referenced record */
		readableId?: string;
		attributes?: IroncladUpdateAnEntityEntityPropertiesInput;
	};
};

/** A text-type record property */
export type IroncladUpdateAnEntityRecordPropertyStringInput = {
	/** The data type of the property */
	type: 'string';
	/** The string value of the property */
	value: string;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string;
};

export type IroncladUpdateAnEntityRecordPropertyTypeInput =
	| IroncladUpdateAnEntityRecordPropertyStringInput
	| IroncladUpdateAnEntityRecordPropertyNumberInput
	| IroncladUpdateAnEntityRecordPropertyBooleanInput
	| IroncladUpdateAnEntityRecordPropertyDateInput
	| IroncladUpdateAnEntityRecordPropertyDurationInput
	| IroncladUpdateAnEntityRecordPropertyEmailInput
	| IroncladUpdateAnEntityRecordPropertyMonetaryAmountInput
	| IroncladUpdateAnEntityRecordPropertyClauseInput
	| IroncladUpdateAnEntityRecordPropertyPlaybookClauseInput
	| IroncladUpdateAnEntityRecordPropertyAddressInput
	| IroncladUpdateAnEntityRecordPropertyArrayInput
	| IroncladUpdateAnEntityRecordPropertyReferenceInput;

/** The key of the relationship type to be added to the entity. The key must match a valid relationship type in the company settings. The key is displayed on the relationship types page in Data Manager and is always a single word without spaces that starts with a lowercase. For now, only one… */
export type IroncladUpdateAnEntityRelationshipTypeKeyInput = Array<string>;

/** A custom clause language position */
export type IroncladUpdateAnObligationClauseLanguagePositionCustomInput = {
	/** The source type of the custom clause */
	type: 'custom';
};

/** A playbook clause language position */
export type IroncladUpdateAnObligationClauseLanguagePositionPlaybookInput = {
	/** The source type of the playbook clause */
	type: 'playbook';
	/** The name of the playbook clause */
	name: string;
	/** Whether the playbook clause is the preferred language */
	preferred: boolean;
};

/** The entity properties associated with the entity */
export type IroncladUpdateAnObligationEntityPropertiesInput = Record<
	string,
	IroncladUpdateAnObligationEntityPropertyTypeInput
>;

export type IroncladUpdateAnObligationEntityPropertyTypeInput =
	| IroncladUpdateAnObligationRecordPropertyStringInput
	| IroncladUpdateAnObligationRecordPropertyNumberInput
	| IroncladUpdateAnObligationRecordPropertyBooleanInput
	| IroncladUpdateAnObligationRecordPropertyDateInput
	| IroncladUpdateAnObligationRecordPropertyDurationInput
	| IroncladUpdateAnObligationRecordPropertyEmailInput
	| IroncladUpdateAnObligationRecordPropertyMonetaryAmountInput
	| IroncladUpdateAnObligationRecordPropertyAddressInput;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladUpdateAnObligationEntityReferenceValueInput = {
	/** The unique identifier of the referenced record */
	recordId: string;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string>;
	/** The unique identifier of the referenced record */
	readableId?: string;
	attributes?: IroncladUpdateAnObligationEntityPropertiesInput;
};

/** The key of the obligation type to be added to the obligation. Only one obligation type can be added or updated per obligation, currently. More info on obligation types can be found in the [Obligation Types](https://support.ironcladapp.com/hc/en-us/articles/41818015138839-Obligation-Types) article. */
export type IroncladUpdateAnObligationObligationTypeKeyInput = Array<string>;

/** An address-type record property */
export type IroncladUpdateAnObligationRecordPropertyAddressInput = {
	/** The data type of the property */
	type: 'address';
	/** The address */
	value: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string>;
		/** Locality (City, Town, etc) */
		locality?: string;
		/** Country */
		country?: string;
		/** Region (State, Province, etc) */
		region?: string;
		/** Postcode (ZIP code, etc) */
		postcode?: string;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string;
	};
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string>;
		/** Original Locality (City, Town, etc) */
		locality?: string;
		/** Original Country */
		country?: string;
		/** Original Region (State, Province, etc) */
		region?: string;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string;
	};
};

/** An array-type record property */
export type IroncladUpdateAnObligationRecordPropertyArrayInput = {
	/** The data type of the property */
	type: 'array';
	value: Array<
		| string
		| {
				recordId: string;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string;
				namedTypeIds?: Array<string>;
				readableId?: string;
				attributes?: Record<string, IroncladJsonValue>;
		  }
	>;
};

/** A true/false boolean-type record property */
export type IroncladUpdateAnObligationRecordPropertyBooleanInput = {
	/** The data type of the property */
	type: 'boolean';
	/** The boolean value of the property */
	value: boolean;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean;
};

/** A clause-type record property */
export type IroncladUpdateAnObligationRecordPropertyClauseInput = {
	/** The data type of the property */
	type: 'clause';
	/** The clause value of the property */
	value: {
		/** The source of the clause property */
		source: 'ai' | 'manual';
		/** The string key denoting which type of clause used */
		clauseType?: string;
		/** The actual paragraph text used */
		clauseText?: string;
		/** The unique identifier of the document that contains the clause */
		documentId?: string;
		/** The position of the clause in the document */
		languagePosition?:
			| IroncladUpdateAnObligationClauseLanguagePositionCustomInput
			| IroncladUpdateAnObligationClauseLanguagePositionPlaybookInput;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset: number;
			/** The position in the document where the clause ends */
			endOffset: number;
			/** The bounding polygon of the clause in the document */
			boundingPoly: Array<{
				/** The x coordinate of the bounding polygon */
				x: number;
				/** The y coordinate of the bounding polygon */
				y: number;
			}>;
			/** The page number of the clause in the document */
			pageNumber?: number;
		};
	};
};

/** A date-type record property */
export type IroncladUpdateAnObligationRecordPropertyDateInput = {
	/** The data type of the property */
	type: 'date';
	/** The date value of the property in ISO8601 format */
	value: string;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string;
};

/** A duration-type record property */
export type IroncladUpdateAnObligationRecordPropertyDurationInput = {
	/** The data type of the property */
	type: 'duration';
	/** The duration value of the property in ISO8601 format */
	value: string;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string;
};

/** An email-type record property */
export type IroncladUpdateAnObligationRecordPropertyEmailInput = {
	/** The data type of the property */
	type: 'email';
	/** The email value of the property */
	value: string;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string;
};

/** A monetary amount-type record property */
export type IroncladUpdateAnObligationRecordPropertyMonetaryAmountInput = {
	/** The data type of the property */
	type: 'monetary_amount';
	/** The monetary amount value of the property */
	value: {
		/** The currency of the monetary value in ISO 4217 format */
		currency: string;
		/** The amount of the monetary value */
		amount: number;
	};
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency: string;
		/** The original amount of the monetary value */
		amount: number;
	};
};

/** A number-type record property */
export type IroncladUpdateAnObligationRecordPropertyNumberInput = {
	/** The data type of the property */
	type: 'number';
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value: number;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number;
};

/** A playbook-based clause-type record property */
export type IroncladUpdateAnObligationRecordPropertyPlaybookClauseInput = {
	/** The data type of the property */
	type: 'playbookClause';
	/** The playbook clause name */
	value: string;
};

/** A reference-type record property that points to another record */
export type IroncladUpdateAnObligationRecordPropertyReferenceInput = {
	/** The data type of the property */
	type: 'reference';
	value: IroncladUpdateAnObligationEntityReferenceValueInput;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId: string;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string>;
		/** The unique identifier of the original referenced record */
		readableId?: string;
		attributes?: IroncladUpdateAnObligationEntityPropertiesInput;
	};
};

/** A text-type record property */
export type IroncladUpdateAnObligationRecordPropertyStringInput = {
	/** The data type of the property */
	type: 'string';
	/** The string value of the property */
	value: string;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string;
};

export type IroncladUpdateAnObligationRecordPropertyTypeInput =
	| IroncladUpdateAnObligationRecordPropertyStringInput
	| IroncladUpdateAnObligationRecordPropertyNumberInput
	| IroncladUpdateAnObligationRecordPropertyBooleanInput
	| IroncladUpdateAnObligationRecordPropertyDateInput
	| IroncladUpdateAnObligationRecordPropertyDurationInput
	| IroncladUpdateAnObligationRecordPropertyEmailInput
	| IroncladUpdateAnObligationRecordPropertyMonetaryAmountInput
	| IroncladUpdateAnObligationRecordPropertyClauseInput
	| IroncladUpdateAnObligationRecordPropertyPlaybookClauseInput
	| IroncladUpdateAnObligationRecordPropertyAddressInput
	| IroncladUpdateAnObligationRecordPropertyArrayInput
	| IroncladUpdateAnObligationRecordPropertyReferenceInput;

/** Identifies the type of relationship this child record has with its parent (e.g. amendment) */
export type IroncladUpdateRecordMetadataLinkTypeInput =
	| 'amendment'
	| 'obligation';

/** Configuration specifying which properties should be amended from this amendment record to its parent. Keys are property names, values define the amendment behavior. Only valid when parentLinkType is 'amendment'. */
export type IroncladUpdateRecordMetadataPropertiesToAmendInput = Record<
	string,
	IroncladUpdateRecordMetadataRollUpConfigurationInput
>;

/** Object containing Record IDs or Ironclad IDs to be set as the parent of the current record. */
export type IroncladUpdateRecordMetadataRecordParentModelInput = {
	/** The ID or Ironclad ID (readable ID) of the record to set as parent */
	recordId: string;
	parentLinkType?: IroncladUpdateRecordMetadataLinkTypeInput;
};

export type IroncladUpdateRecordMetadataRecordPropertyLinkModelInput = {
	recordId: string;
};

export type IroncladUpdateRecordMetadataRollUpConfigurationInput = {
	/** How to amend the property value. Currently only 'replace' is supported. */
	amendmentType: 'replace';
};

/** The Ironclad user changing the approval. The user must be currently assigned as the approver. */
export type IroncladUpdateWorkflowApprovalApprovalUserInput = {
	/** The Ironclad user's email address. */
	email?: string;
	/** The mechanism of identifying the Ironclad user's account. */
	type?: string;
};

export type IroncladCancelSignatureRequestBaseSignStatusSigner = {
	/** The signer's name. */
	name?: string | null;
	/** The signer's email. */
	email?: string | null;
	/** The role name associated with the signer. */
	roleName?: string | null;
	/** The status of the signer's action on the request. */
	status?: string | null;
	/** Indicates if the document was physically signed by the signer and then uploaded. */
	isWetSigned?: boolean | null;
	delegates?: Array<{
		/** The delegate's name. */
		name?: string | null;
		/** The delegate's email. */
		email?: string | null;
	}> | null;
	/** Indicates the order in which a signer signs when signing is sequential. NOTE: If a signer signs with wet signature, their routing order is denoted as -1. */
	routingOrder?: number | null;
	/** Indicates whether this signer signs outside of Ironclad. When true, the signer is excluded from the eSignature request and the workflow waits for their signature to be uploaded. */
	signsOutsideIronclad?: boolean | null;
};

export type IroncladCancelSignatureRequestSignStatusExternalSigner =
	IroncladCancelSignatureRequestBaseSignStatusSigner & {
		/** Indicates an external signer. */
		type?: string | null;
	};

export type IroncladCancelSignatureRequestSignStatusInternalSigner =
	IroncladCancelSignatureRequestBaseSignStatusSigner & {
		/** Indicates an internal Ironclad user. */
		type?: string | null;
		/** The user ID associated with the signer. */
		userId?: string | null;
	};

export type IroncladCancelSignatureRequestSignStatusModel = {
	/** All signers associated with the workflow. */
	signers?: Array<
		| IroncladCancelSignatureRequestSignStatusInternalSigner
		| IroncladCancelSignatureRequestSignStatusExternalSigner
	> | null;
	/** Indicates if routing is sequential (signatures collected in order) or parallel (all signers receive request simultaneously). */
	routing?: string | null;
	/** Indicates the status of the signature request. NOTE: If status is 'action_required,' that means signature tags are missing for document. */
	status?: string | null;
	/** Indicates if the document requires a signed document to be uploaded. */
	requireSignedDocumentUpload?: boolean | null;
	/** Indicates the signature provider used for the signature request, if any. */
	provider?: string | null;
	/** Present when a signature request is scheduled. Only returned when status is not_sent. */
	scheduledSend?: {
		/** The ISO8601 timestamp for when the signature request is scheduled to be sent. */
		notifyAt?: string | null;
		/** Reminder configuration, if set. */
		reminder?: {
			/** Number of days before the scheduled send when the reminder email will be sent. */
			daysBefore?: number | null;
			/** The computed ISO8601 timestamp when the reminder email will be sent. */
			reminderDate?: string | null;
		} | null;
	} | null;
};

/** The author of an activity feed item */
export type IroncladCreateACommentOnAWorkflowActivityFeedAuthor =
	| IroncladCreateACommentOnAWorkflowInternalActivityFeedAuthor
	| IroncladCreateACommentOnAWorkflowExternalActivityFeedAuthor
	| IroncladCreateACommentOnAWorkflowIntegrationActivityFeedAuthor
	| IroncladCreateACommentOnAWorkflowSystemActivityFeedAuthor;

/** A comment-type item on the workflow activity feed */
export type IroncladCreateACommentOnAWorkflowActivityFeedComment = {
	/** Unique ID of the comment-type activity feed item */
	id?: string | null;
	/** The comment message */
	commentMessage?: string | null;
	/** When the comment was posted (ISO 8601 format) */
	timestamp?: string | null;
	/** Whether the comment was made by an external user */
	isExternal?: boolean | null;
	author?: IroncladCreateACommentOnAWorkflowActivityFeedAuthor | null;
	/** The comment that this comment is a reply to */
	repliedTo?: {
		/** The ID of the comment that this comment is a reply to */
		item?: string | null;
		itemAuthor?: IroncladCreateACommentOnAWorkflowActivityFeedAuthor | null;
	} | null;
	/** The users mentioned in the comment */
	mentionedUserDetails?: Array<{
		/** The user ID of the mentioned user */
		id?: string | null;
		/** The display name of the mentioned user */
		displayName?: string | null;
		/** The email of the mentioned user */
		email?: string | null;
	}> | null;
	/** The users added to the workflow by the comment */
	addedParticipants?: Array<string> | null;
	/** The emoji reactions to the comment */
	reactions?: Array<{
		/** The ID of the emoji reaction */
		emojiId?: string | null;
		/** The users who reacted with the particular emoji */
		reactors?: Array<IroncladCreateACommentOnAWorkflowActivityFeedAuthor> | null;
	}> | null;
	/** Where the comment originated. Derived from the authenticating OAuth client or integration token; it cannot be set by the caller. A missing `source` does not mean the comment was written in the Ironclad UI — it is also absent for comments created by an app your own company registered, for apps… */
	source?: {
		/** Display name of the integration or app that created the comment */
		name?: string | null;
		/** Whether the comment came from an Ironclad-built integration or a partner app */
		type?: string | null;
		/** OAuth client id of the app that created the comment */
		clientId?: string | null;
	} | null;
};

/** An external author of an activity feed item (typically a counterparty) */
export type IroncladCreateACommentOnAWorkflowExternalActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The company name of the author */
	companyName?: string | null;
	/** The display name of the author */
	displayName?: string | null;
	/** The email of the author */
	email?: string | null;
};

/** An integration author of an activity feed item */
export type IroncladCreateACommentOnAWorkflowIntegrationActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The display name of the integration */
	displayName?: string | null;
};

/** An internal author of an activity feed item */
export type IroncladCreateACommentOnAWorkflowInternalActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The company name of the author */
	companyName?: string | null;
	/** The display name of the author */
	displayName?: string | null;
	/** The email of the author */
	email?: string | null;
	/** The user ID of the author */
	userId?: string | null;
};

/** A system author of an activity feed item */
export type IroncladCreateACommentOnAWorkflowSystemActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The display name of the system */
	displayName?: string | null;
};

/** A custom clause language position */
export type IroncladCreateARecordClauseLanguagePositionCustom = {
	/** The source type of the custom clause */
	type?: string | null;
};

/** A playbook clause language position */
export type IroncladCreateARecordClauseLanguagePositionPlaybook = {
	/** The source type of the playbook clause */
	type?: string | null;
	/** The name of the playbook clause */
	name?: string | null;
	/** Whether the playbook clause is the preferred language */
	preferred?: boolean | null;
};

/** The entity properties associated with the entity */
export type IroncladCreateARecordEntityProperties = Record<
	string,
	IroncladCreateARecordEntityPropertyType
>;

export type IroncladCreateARecordEntityPropertyType =
	| IroncladCreateARecordRecordPropertyString
	| IroncladCreateARecordRecordPropertyNumber
	| IroncladCreateARecordRecordPropertyBoolean
	| IroncladCreateARecordRecordPropertyDate
	| IroncladCreateARecordRecordPropertyDuration
	| IroncladCreateARecordRecordPropertyEmail
	| IroncladCreateARecordRecordPropertyMonetaryAmount
	| IroncladCreateARecordRecordPropertyAddress;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladCreateARecordEntityReferenceValue = {
	/** The unique identifier of the referenced record */
	recordId?: string | null;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the referenced record */
	readableId?: string | null;
	attributes?: IroncladCreateARecordEntityProperties | null;
};

/** Identifies the type of relationship this child record has with its parent (e.g. amendment) */
export type IroncladCreateARecordLinkType = string;

export type IroncladCreateARecordRecordModel = {
	/** The unique identifier of the record */
	id?: string | null;
	/** The unique Ironclad identifier of the record */
	ironcladId?: string | null;
	/** The record type id. The same id is returned as `recordType` by the Workflows API, so records and workflows can be matched on record type. */
	type?: string | null;
	/** The human-readable label for the record type (`type`), for example "Consulting Agreement". Omitted when the record type has no display label; it is never returned as an empty string. */
	typeDisplayName?: string | null;
	/** The name of the record */
	name?: string | null;
	/** The date (ISO8601 format) the record was last updated */
	lastUpdated?: string | null;
	properties?: IroncladCreateARecordRecordProperties | null;
	/** The attachments associated with the record keyed by the attachment key */
	attachments?: Record<
		string,
		{
			/** The name of the attachment */
			filename?: string | null;
			/** The content type of the attachment */
			contentType?: string | null;
			/** The URL to download the attachment via the public API */
			href?: string | null;
			/** The SHA-256 hash of the attachment's contents, as a hex string. Use this to detect whether an attachment changed without downloading it. */
			fileHash?: string | null;
			/** The algorithm used to compute `fileHash`. */
			hashAlgorithm?: string | null;
		}
	> | null;
	/** The unique identifiers for the linked records */
	links?: Array<{
		/** The unique identifier of the linked record */
		recordId?: string | null;
	}> | null;
	/** The unique identifier of the parent record */
	parentId?: string | null;
	parentLinkType?: IroncladCreateARecordLinkType | null;
	/** The unique identifiers of the child records */
	childIds?: Array<string> | null;
	/** A record or contract status indicates whether a contract is active or inactive in addition to a sub-status calculated based on the contract's lifecycle data such as the effective date, expiration date, and auto-renewal type etc. For a detailed description of contract statuses reference this… */
	contractStatus?: {
		/** Base status of a contract. */
		status?: string | null;
		/** A detailed sub-status of a contract calculated based on the lifecycle properties. */
		enhancedStatus?: string | null;
		/** Duration remaining for the current status. */
		remainingDuration?: string | null;
		/** Date when the current contract status went into effect. */
		eventDate?: string | null;
		/** Human readable message regarding the contract status. */
		message?: string | null;
	} | null;
	/** The origin of how the record was created */
	source?:
		| (
				| IroncladCreateARecordSourcedFromWorkflow
				| IroncladCreateARecordSourcedFromImportProject
				| IroncladCreateARecordSourcedFromSingleImport
				| IroncladCreateARecordSourcedFromClickwrap
				| IroncladCreateARecordSourcedFromConnector
				| IroncladCreateARecordSourcedFromIntegration
				| IroncladCreateARecordSourcedFromContract
				| IroncladCreateARecordSourcedFromMetadataImport
				| IroncladCreateARecordSourcedFromAiChat
				| IroncladCreateARecordSourcedFromAiExtraction
		  )
		| null;
	/** The unique identifiers of amendment records that amend this record */
	amendments?: Array<string> | null;
};

/** The record properties associated with the record */
export type IroncladCreateARecordRecordProperties = Record<
	string,
	IroncladCreateARecordRecordPropertyType
>;

/** An address-type record property */
export type IroncladCreateARecordRecordPropertyAddress = {
	/** The data type of the property */
	type?: string | null;
	/** The address */
	value?: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Locality (City, Town, etc) */
		locality?: string | null;
		/** Country */
		country?: string | null;
		/** Region (State, Province, etc) */
		region?: string | null;
		/** Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Original Locality (City, Town, etc) */
		locality?: string | null;
		/** Original Country */
		country?: string | null;
		/** Original Region (State, Province, etc) */
		region?: string | null;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
};

/** An array-type record property */
export type IroncladCreateARecordRecordPropertyArray = {
	/** The data type of the property */
	type?: string | null;
	value?: Array<
		| string
		| {
				recordId?: string | null;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string | null;
				namedTypeIds?: Array<string> | null;
				readableId?: string | null;
				attributes?: Record<string, IroncladJsonValue> | null;
		  }
	> | null;
};

/** A true/false boolean-type record property */
export type IroncladCreateARecordRecordPropertyBoolean = {
	/** The data type of the property */
	type?: string | null;
	/** The boolean value of the property */
	value?: boolean | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean | null;
};

/** A clause-type record property */
export type IroncladCreateARecordRecordPropertyClause = {
	/** The data type of the property */
	type?: string | null;
	/** The clause value of the property */
	value?: {
		/** The source of the clause property */
		source?: string | null;
		/** The string key denoting which type of clause used */
		clauseType?: string | null;
		/** The actual paragraph text used */
		clauseText?: string | null;
		/** The unique identifier of the document that contains the clause */
		documentId?: string | null;
		/** The position of the clause in the document */
		languagePosition?:
			| (
					| IroncladCreateARecordClauseLanguagePositionCustom
					| IroncladCreateARecordClauseLanguagePositionPlaybook
			  )
			| null;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset?: number | null;
			/** The position in the document where the clause ends */
			endOffset?: number | null;
			/** The bounding polygon of the clause in the document */
			boundingPoly?: Array<{
				/** The x coordinate of the bounding polygon */
				x?: number | null;
				/** The y coordinate of the bounding polygon */
				y?: number | null;
			}> | null;
			/** The page number of the clause in the document */
			pageNumber?: number | null;
		} | null;
	} | null;
};

/** A date-type record property */
export type IroncladCreateARecordRecordPropertyDate = {
	/** The data type of the property */
	type?: string | null;
	/** The date value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A duration-type record property */
export type IroncladCreateARecordRecordPropertyDuration = {
	/** The data type of the property */
	type?: string | null;
	/** The duration value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** An email-type record property */
export type IroncladCreateARecordRecordPropertyEmail = {
	/** The data type of the property */
	type?: string | null;
	/** The email value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A monetary amount-type record property */
export type IroncladCreateARecordRecordPropertyMonetaryAmount = {
	/** The data type of the property */
	type?: string | null;
	/** The monetary amount value of the property */
	value?: {
		/** The currency of the monetary value in ISO 4217 format */
		currency?: string | null;
		/** The amount of the monetary value */
		amount?: number | null;
	} | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency?: string | null;
		/** The original amount of the monetary value */
		amount?: number | null;
	} | null;
};

/** A number-type record property */
export type IroncladCreateARecordRecordPropertyNumber = {
	/** The data type of the property */
	type?: string | null;
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value?: number | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number | null;
};

/** A playbook-based clause-type record property */
export type IroncladCreateARecordRecordPropertyPlaybookClause = {
	/** The data type of the property */
	type?: string | null;
	/** The playbook clause name */
	value?: string | null;
};

/** A reference-type record property that points to another record */
export type IroncladCreateARecordRecordPropertyReference = {
	/** The data type of the property */
	type?: string | null;
	value?: IroncladCreateARecordEntityReferenceValue | null;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId?: string | null;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string | null;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string> | null;
		/** The unique identifier of the original referenced record */
		readableId?: string | null;
		attributes?: IroncladCreateARecordEntityProperties | null;
	} | null;
};

/** A text-type record property */
export type IroncladCreateARecordRecordPropertyString = {
	/** The data type of the property */
	type?: string | null;
	/** The string value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

export type IroncladCreateARecordRecordPropertyType =
	| IroncladCreateARecordRecordPropertyString
	| IroncladCreateARecordRecordPropertyNumber
	| IroncladCreateARecordRecordPropertyBoolean
	| IroncladCreateARecordRecordPropertyDate
	| IroncladCreateARecordRecordPropertyDuration
	| IroncladCreateARecordRecordPropertyEmail
	| IroncladCreateARecordRecordPropertyMonetaryAmount
	| IroncladCreateARecordRecordPropertyClause
	| IroncladCreateARecordRecordPropertyPlaybookClause
	| IroncladCreateARecordRecordPropertyAddress
	| IroncladCreateARecordRecordPropertyArray
	| IroncladCreateARecordRecordPropertyReference;

/** Record created from an AI chat */
export type IroncladCreateARecordSourcedFromAiChat = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the AI chat that created the record */
	chatId?: string | null;
};

/** Entity created by AI entity extraction from a contract */
export type IroncladCreateARecordSourcedFromAiExtraction = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the bulk extraction run that created the record */
	bulkRunId?: string | null;
};

/** Record created from a clickwrap agreement */
export type IroncladCreateARecordSourcedFromClickwrap = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the clickwrap agreement that created the record */
	clickwrapId?: string | null;
};

/** Record created from a connector integration */
export type IroncladCreateARecordSourcedFromConnector = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the connector integration that created the record */
	connectorId?: string | null;
};

/** Record created from a contract (typically an obligation) */
export type IroncladCreateARecordSourcedFromContract = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the contract that created the record */
	contractId?: string | null;
};

/** Record created from an import project */
export type IroncladCreateARecordSourcedFromImportProject = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the import project that created the record */
	importId?: string | null;
};

/** Record created from an integration */
export type IroncladCreateARecordSourcedFromIntegration = {
	/** The source type of the record */
	type?: string | null;
	/** The name of the integration that created the record */
	integrationName?: string | null;
};

/** Record created from a metadata import */
export type IroncladCreateARecordSourcedFromMetadataImport = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the metadata import that created the record */
	metadataImportId?: string | null;
};

/** Record created from a single import */
export type IroncladCreateARecordSourcedFromSingleImport = {
	/** The source type of the record */
	type?: string | null;
};

/** Record created from an Ironclad workflow */
export type IroncladCreateARecordSourcedFromWorkflow = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the workflow that created the record. While that workflow is active or paused, it overwrites changes made to the record. See [Workflows and Records](https://developer.ironcladapp.com/docs/workflows-and-records). */
	workflowId?: string | null;
};

/** How event payloads are framed. `single` sends one event object per POST; `batched` delivers events as a JSON array, each element carrying an `eventId` to deduplicate on, and is required for `contract_updated`. Subscriptions without a delivery mode behave as `single`. */
export type IroncladCreateAWebhookWebhookDeliveryMode = string;

/** Events that can be subscribed to using a webhook. */
export type IroncladCreateAWebhookWebhookEvent = string;

/** Per-subscription filtering for `contract_updated`. A contract change is delivered when its record type is one of `recordTypeIds` AND its workflow stage is one of `stages`. Required when `events` includes `contract_updated`. */
export type IroncladCreateAWebhookWebhookFilters = {
	/** Record type ids to deliver changes for (at least one required). */
	recordTypeIds?: Array<string> | null;
	/** Workflow stages to deliver changes for (at least one required). Matched against the record's stage when the change is processed, so stages can repeat or be skipped. `imported` matches records with no workflow. */
	stages?: Array<string> | null;
};

/** Webhook object describing the subscribed events and target URL to be called. */
export type IroncladCreateAWebhookWebhookModel = {
	/** Unique ID of the webhook */
	id?: string | null;
	/** Array of events to which webhook is subscribed to. */
	events?: Array<IroncladCreateAWebhookWebhookEvent> | null;
	/** Target URL to which the webhook is called. */
	targetURL?: string | null;
	/** Human-readable name of the webhook. Defaults to the target URL when not provided. */
	name?: string | null;
	/** Optional human-readable description of the webhook. */
	description?: string | null;
	/** Unique ID of the Ironclad company instance to which the webhook belongs to. */
	companyId?: string | null;
	/** The status of the webhook. If the status is `disabled`, the webhook will not be triggered. */
	status?: string | null;
	/** The timestamp of the most recent status change in ISO 8601 format. */
	statusLastUpdatedAt?: string | null;
	/** The user or system ID that made the most recent status change. */
	statusLastUpdatedBy?: string | null;
	/** The number of consecutive failed deliveries of the webhook. After a certain number of consecutive failures over a certain period of time, the webhook will be disabled. See [more](https://developer.ironcladapp.com/reference/webhook-deactivation). */
	consecutiveFailureCount?: number | null;
	/** The timestamp of the first consecutive failure of the webhook in ISO 8601 format. */
	firstConsecutiveFailure?: string | null;
	/** The timestamp the webhook was created, in ISO 8601 format. */
	createdAt?: string | null;
	/** The timestamp the webhook was most recently updated, in ISO 8601 format. */
	updatedAt?: string | null;
	/** The user or system ID that made the most recent update. */
	updatedBy?: string | null;
	filters?: IroncladCreateAWebhookWebhookFilters | null;
	payload?: IroncladCreateAWebhookWebhookPayloadOptions | null;
	deliveryMode?: IroncladCreateAWebhookWebhookDeliveryMode | null;
};

/** Payload shaping for `contract_updated`, separate from filtering. */
export type IroncladCreateAWebhookWebhookPayloadOptions = {
	/** Allow-list of property keys whose current values are projected into the event payload. Maximum 20 keys. */
	includeProperties?: Array<string> | null;
};

/** A custom clause language position */
export type IroncladCreateAnEntityClauseLanguagePositionCustom = {
	/** The source type of the custom clause */
	type?: string | null;
};

/** A playbook clause language position */
export type IroncladCreateAnEntityClauseLanguagePositionPlaybook = {
	/** The source type of the playbook clause */
	type?: string | null;
	/** The name of the playbook clause */
	name?: string | null;
	/** Whether the playbook clause is the preferred language */
	preferred?: boolean | null;
};

export type IroncladCreateAnEntityEntityModel = {
	/** The unique identifier of the entity */
	id?: string | null;
	/** The unique Ironclad identifier of the entity */
	ironcladId?: string | null;
	/** The name of the entity */
	name?: string | null;
	/** The status of the entity */
	status?: string | null;
	/** The last updated date of the entity */
	lastUpdated?: string | null;
	properties?: IroncladCreateAnEntityRecordProperties | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the parent entity */
	parentId?: string | null;
};

/** The entity properties associated with the entity */
export type IroncladCreateAnEntityEntityProperties = Record<
	string,
	IroncladCreateAnEntityEntityPropertyType
>;

export type IroncladCreateAnEntityEntityPropertyType =
	| IroncladCreateAnEntityRecordPropertyString
	| IroncladCreateAnEntityRecordPropertyNumber
	| IroncladCreateAnEntityRecordPropertyBoolean
	| IroncladCreateAnEntityRecordPropertyDate
	| IroncladCreateAnEntityRecordPropertyDuration
	| IroncladCreateAnEntityRecordPropertyEmail
	| IroncladCreateAnEntityRecordPropertyMonetaryAmount
	| IroncladCreateAnEntityRecordPropertyAddress;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladCreateAnEntityEntityReferenceValue = {
	/** The unique identifier of the referenced record */
	recordId?: string | null;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the referenced record */
	readableId?: string | null;
	attributes?: IroncladCreateAnEntityEntityProperties | null;
};

/** The record properties associated with the record */
export type IroncladCreateAnEntityRecordProperties = Record<
	string,
	IroncladCreateAnEntityRecordPropertyType
>;

/** An address-type record property */
export type IroncladCreateAnEntityRecordPropertyAddress = {
	/** The data type of the property */
	type?: string | null;
	/** The address */
	value?: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Locality (City, Town, etc) */
		locality?: string | null;
		/** Country */
		country?: string | null;
		/** Region (State, Province, etc) */
		region?: string | null;
		/** Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Original Locality (City, Town, etc) */
		locality?: string | null;
		/** Original Country */
		country?: string | null;
		/** Original Region (State, Province, etc) */
		region?: string | null;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
};

/** An array-type record property */
export type IroncladCreateAnEntityRecordPropertyArray = {
	/** The data type of the property */
	type?: string | null;
	value?: Array<
		| string
		| {
				recordId?: string | null;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string | null;
				namedTypeIds?: Array<string> | null;
				readableId?: string | null;
				attributes?: Record<string, IroncladJsonValue> | null;
		  }
	> | null;
};

/** A true/false boolean-type record property */
export type IroncladCreateAnEntityRecordPropertyBoolean = {
	/** The data type of the property */
	type?: string | null;
	/** The boolean value of the property */
	value?: boolean | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean | null;
};

/** A clause-type record property */
export type IroncladCreateAnEntityRecordPropertyClause = {
	/** The data type of the property */
	type?: string | null;
	/** The clause value of the property */
	value?: {
		/** The source of the clause property */
		source?: string | null;
		/** The string key denoting which type of clause used */
		clauseType?: string | null;
		/** The actual paragraph text used */
		clauseText?: string | null;
		/** The unique identifier of the document that contains the clause */
		documentId?: string | null;
		/** The position of the clause in the document */
		languagePosition?:
			| (
					| IroncladCreateAnEntityClauseLanguagePositionCustom
					| IroncladCreateAnEntityClauseLanguagePositionPlaybook
			  )
			| null;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset?: number | null;
			/** The position in the document where the clause ends */
			endOffset?: number | null;
			/** The bounding polygon of the clause in the document */
			boundingPoly?: Array<{
				/** The x coordinate of the bounding polygon */
				x?: number | null;
				/** The y coordinate of the bounding polygon */
				y?: number | null;
			}> | null;
			/** The page number of the clause in the document */
			pageNumber?: number | null;
		} | null;
	} | null;
};

/** A date-type record property */
export type IroncladCreateAnEntityRecordPropertyDate = {
	/** The data type of the property */
	type?: string | null;
	/** The date value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A duration-type record property */
export type IroncladCreateAnEntityRecordPropertyDuration = {
	/** The data type of the property */
	type?: string | null;
	/** The duration value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** An email-type record property */
export type IroncladCreateAnEntityRecordPropertyEmail = {
	/** The data type of the property */
	type?: string | null;
	/** The email value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A monetary amount-type record property */
export type IroncladCreateAnEntityRecordPropertyMonetaryAmount = {
	/** The data type of the property */
	type?: string | null;
	/** The monetary amount value of the property */
	value?: {
		/** The currency of the monetary value in ISO 4217 format */
		currency?: string | null;
		/** The amount of the monetary value */
		amount?: number | null;
	} | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency?: string | null;
		/** The original amount of the monetary value */
		amount?: number | null;
	} | null;
};

/** A number-type record property */
export type IroncladCreateAnEntityRecordPropertyNumber = {
	/** The data type of the property */
	type?: string | null;
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value?: number | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number | null;
};

/** A playbook-based clause-type record property */
export type IroncladCreateAnEntityRecordPropertyPlaybookClause = {
	/** The data type of the property */
	type?: string | null;
	/** The playbook clause name */
	value?: string | null;
};

/** A reference-type record property that points to another record */
export type IroncladCreateAnEntityRecordPropertyReference = {
	/** The data type of the property */
	type?: string | null;
	value?: IroncladCreateAnEntityEntityReferenceValue | null;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId?: string | null;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string | null;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string> | null;
		/** The unique identifier of the original referenced record */
		readableId?: string | null;
		attributes?: IroncladCreateAnEntityEntityProperties | null;
	} | null;
};

/** A text-type record property */
export type IroncladCreateAnEntityRecordPropertyString = {
	/** The data type of the property */
	type?: string | null;
	/** The string value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

export type IroncladCreateAnEntityRecordPropertyType =
	| IroncladCreateAnEntityRecordPropertyString
	| IroncladCreateAnEntityRecordPropertyNumber
	| IroncladCreateAnEntityRecordPropertyBoolean
	| IroncladCreateAnEntityRecordPropertyDate
	| IroncladCreateAnEntityRecordPropertyDuration
	| IroncladCreateAnEntityRecordPropertyEmail
	| IroncladCreateAnEntityRecordPropertyMonetaryAmount
	| IroncladCreateAnEntityRecordPropertyClause
	| IroncladCreateAnEntityRecordPropertyPlaybookClause
	| IroncladCreateAnEntityRecordPropertyAddress
	| IroncladCreateAnEntityRecordPropertyArray
	| IroncladCreateAnEntityRecordPropertyReference;

/** A custom clause language position */
export type IroncladCreateAnObligationClauseLanguagePositionCustom = {
	/** The source type of the custom clause */
	type?: string | null;
};

/** A playbook clause language position */
export type IroncladCreateAnObligationClauseLanguagePositionPlaybook = {
	/** The source type of the playbook clause */
	type?: string | null;
	/** The name of the playbook clause */
	name?: string | null;
	/** Whether the playbook clause is the preferred language */
	preferred?: boolean | null;
};

/** The entity properties associated with the entity */
export type IroncladCreateAnObligationEntityProperties = Record<
	string,
	IroncladCreateAnObligationEntityPropertyType
>;

export type IroncladCreateAnObligationEntityPropertyType =
	| IroncladCreateAnObligationRecordPropertyString
	| IroncladCreateAnObligationRecordPropertyNumber
	| IroncladCreateAnObligationRecordPropertyBoolean
	| IroncladCreateAnObligationRecordPropertyDate
	| IroncladCreateAnObligationRecordPropertyDuration
	| IroncladCreateAnObligationRecordPropertyEmail
	| IroncladCreateAnObligationRecordPropertyMonetaryAmount
	| IroncladCreateAnObligationRecordPropertyAddress;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladCreateAnObligationEntityReferenceValue = {
	/** The unique identifier of the referenced record */
	recordId?: string | null;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the referenced record */
	readableId?: string | null;
	attributes?: IroncladCreateAnObligationEntityProperties | null;
};

export type IroncladCreateAnObligationObligationModel = {
	/** The unique identifier of the obligation */
	id?: string | null;
	/** Readable Ironclad ID of the obligation */
	ironcladId?: string | null;
	/** The name of the obligation */
	name?: string | null;
	properties?: IroncladCreateAnObligationRecordProperties | null;
	/** The last updated date of the obligation */
	lastUpdated?: string | null;
	/** The unique identifiers of the types associated with the obligation. These IDs are tied with the Named Type of obligations, like 'Breach Notice', 'Compliance' and so on. */
	namedTypeIds?: Array<string> | null;
	/** The parent readable id of the obligation */
	parentReadableId?: string | null;
	/** The parent record name of the obligation */
	parentRecordName?: string | null;
	/** Whether the user-facing obligation is active. Occurrences inherit their source obligation's active state. Read-only and present when the obligation lifecycle feature is enabled. */
	isActive?: boolean | null;
	/** The status of the obligation. */
	status?: string | null;
	/** Human-readable description of the obligation. */
	description?: string | null;
	/** The due date of the obligation (yyyy-MM-dd). */
	dueDate?: string | null;
	/** The ID of the user assigned to the obligation. */
	assigneeUserId?: string | null;
	/** The ISO 8601 timestamp at which the obligation entered the COMPLETED status. Present only while the obligation is COMPLETED. */
	completedAt?: string | null;
	/** The ID of the source obligation. */
	sourceObligationId?: string | null;
	/** How the source obligation is related. `RECURRING` for obligations created by a recurring trigger, `TRIGGERED` for obligations created by a condition. Only present on obligations with a source (has a `sourceObligationId`). */
	sourceRelationshipType?: string | null;
	/** The originating source of a triggered obligation. `API` when created through the public API, `MANUAL` when created in-product. Only present on obligations with a `sourceRelationshipType` of `TRIGGERED`. */
	triggerSource?: string | null;
	/** Distinguishes a source obligation from an occurrence. `SOURCE` obligations carry a `cadence`; `OCCURRENCE` obligations carry a `sourceObligationId` and `sourceRelationshipType`. Read-only. */
	obligationType?: string | null;
	/** The recurrence cadence of a source obligation. Only present on `SOURCE` obligations. Read-only; not accepted on create or update. */
	cadence?: string | null;
};

/** The record properties associated with the record */
export type IroncladCreateAnObligationRecordProperties = Record<
	string,
	IroncladCreateAnObligationRecordPropertyType
>;

/** An address-type record property */
export type IroncladCreateAnObligationRecordPropertyAddress = {
	/** The data type of the property */
	type?: string | null;
	/** The address */
	value?: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Locality (City, Town, etc) */
		locality?: string | null;
		/** Country */
		country?: string | null;
		/** Region (State, Province, etc) */
		region?: string | null;
		/** Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Original Locality (City, Town, etc) */
		locality?: string | null;
		/** Original Country */
		country?: string | null;
		/** Original Region (State, Province, etc) */
		region?: string | null;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
};

/** An array-type record property */
export type IroncladCreateAnObligationRecordPropertyArray = {
	/** The data type of the property */
	type?: string | null;
	value?: Array<
		| string
		| {
				recordId?: string | null;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string | null;
				namedTypeIds?: Array<string> | null;
				readableId?: string | null;
				attributes?: Record<string, IroncladJsonValue> | null;
		  }
	> | null;
};

/** A true/false boolean-type record property */
export type IroncladCreateAnObligationRecordPropertyBoolean = {
	/** The data type of the property */
	type?: string | null;
	/** The boolean value of the property */
	value?: boolean | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean | null;
};

/** A clause-type record property */
export type IroncladCreateAnObligationRecordPropertyClause = {
	/** The data type of the property */
	type?: string | null;
	/** The clause value of the property */
	value?: {
		/** The source of the clause property */
		source?: string | null;
		/** The string key denoting which type of clause used */
		clauseType?: string | null;
		/** The actual paragraph text used */
		clauseText?: string | null;
		/** The unique identifier of the document that contains the clause */
		documentId?: string | null;
		/** The position of the clause in the document */
		languagePosition?:
			| (
					| IroncladCreateAnObligationClauseLanguagePositionCustom
					| IroncladCreateAnObligationClauseLanguagePositionPlaybook
			  )
			| null;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset?: number | null;
			/** The position in the document where the clause ends */
			endOffset?: number | null;
			/** The bounding polygon of the clause in the document */
			boundingPoly?: Array<{
				/** The x coordinate of the bounding polygon */
				x?: number | null;
				/** The y coordinate of the bounding polygon */
				y?: number | null;
			}> | null;
			/** The page number of the clause in the document */
			pageNumber?: number | null;
		} | null;
	} | null;
};

/** A date-type record property */
export type IroncladCreateAnObligationRecordPropertyDate = {
	/** The data type of the property */
	type?: string | null;
	/** The date value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A duration-type record property */
export type IroncladCreateAnObligationRecordPropertyDuration = {
	/** The data type of the property */
	type?: string | null;
	/** The duration value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** An email-type record property */
export type IroncladCreateAnObligationRecordPropertyEmail = {
	/** The data type of the property */
	type?: string | null;
	/** The email value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A monetary amount-type record property */
export type IroncladCreateAnObligationRecordPropertyMonetaryAmount = {
	/** The data type of the property */
	type?: string | null;
	/** The monetary amount value of the property */
	value?: {
		/** The currency of the monetary value in ISO 4217 format */
		currency?: string | null;
		/** The amount of the monetary value */
		amount?: number | null;
	} | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency?: string | null;
		/** The original amount of the monetary value */
		amount?: number | null;
	} | null;
};

/** A number-type record property */
export type IroncladCreateAnObligationRecordPropertyNumber = {
	/** The data type of the property */
	type?: string | null;
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value?: number | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number | null;
};

/** A playbook-based clause-type record property */
export type IroncladCreateAnObligationRecordPropertyPlaybookClause = {
	/** The data type of the property */
	type?: string | null;
	/** The playbook clause name */
	value?: string | null;
};

/** A reference-type record property that points to another record */
export type IroncladCreateAnObligationRecordPropertyReference = {
	/** The data type of the property */
	type?: string | null;
	value?: IroncladCreateAnObligationEntityReferenceValue | null;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId?: string | null;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string | null;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string> | null;
		/** The unique identifier of the original referenced record */
		readableId?: string | null;
		attributes?: IroncladCreateAnObligationEntityProperties | null;
	} | null;
};

/** A text-type record property */
export type IroncladCreateAnObligationRecordPropertyString = {
	/** The data type of the property */
	type?: string | null;
	/** The string value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

export type IroncladCreateAnObligationRecordPropertyType =
	| IroncladCreateAnObligationRecordPropertyString
	| IroncladCreateAnObligationRecordPropertyNumber
	| IroncladCreateAnObligationRecordPropertyBoolean
	| IroncladCreateAnObligationRecordPropertyDate
	| IroncladCreateAnObligationRecordPropertyDuration
	| IroncladCreateAnObligationRecordPropertyEmail
	| IroncladCreateAnObligationRecordPropertyMonetaryAmount
	| IroncladCreateAnObligationRecordPropertyClause
	| IroncladCreateAnObligationRecordPropertyPlaybookClause
	| IroncladCreateAnObligationRecordPropertyAddress
	| IroncladCreateAnObligationRecordPropertyArray
	| IroncladCreateAnObligationRecordPropertyReference;

/** The export identifier. */
export type IroncladCreateRecordsExportRecordsExportId = string;

export type IroncladDeleteScheduledSignatureRequestBaseSignStatusSigner = {
	/** The signer's name. */
	name?: string | null;
	/** The signer's email. */
	email?: string | null;
	/** The role name associated with the signer. */
	roleName?: string | null;
	/** The status of the signer's action on the request. */
	status?: string | null;
	/** Indicates if the document was physically signed by the signer and then uploaded. */
	isWetSigned?: boolean | null;
	delegates?: Array<{
		/** The delegate's name. */
		name?: string | null;
		/** The delegate's email. */
		email?: string | null;
	}> | null;
	/** Indicates the order in which a signer signs when signing is sequential. NOTE: If a signer signs with wet signature, their routing order is denoted as -1. */
	routingOrder?: number | null;
	/** Indicates whether this signer signs outside of Ironclad. When true, the signer is excluded from the eSignature request and the workflow waits for their signature to be uploaded. */
	signsOutsideIronclad?: boolean | null;
};

export type IroncladDeleteScheduledSignatureRequestSignStatusExternalSigner =
	IroncladDeleteScheduledSignatureRequestBaseSignStatusSigner & {
		/** Indicates an external signer. */
		type?: string | null;
	};

export type IroncladDeleteScheduledSignatureRequestSignStatusInternalSigner =
	IroncladDeleteScheduledSignatureRequestBaseSignStatusSigner & {
		/** Indicates an internal Ironclad user. */
		type?: string | null;
		/** The user ID associated with the signer. */
		userId?: string | null;
	};

export type IroncladDeleteScheduledSignatureRequestSignStatusModel = {
	/** All signers associated with the workflow. */
	signers?: Array<
		| IroncladDeleteScheduledSignatureRequestSignStatusInternalSigner
		| IroncladDeleteScheduledSignatureRequestSignStatusExternalSigner
	> | null;
	/** Indicates if routing is sequential (signatures collected in order) or parallel (all signers receive request simultaneously). */
	routing?: string | null;
	/** Indicates the status of the signature request. NOTE: If status is 'action_required,' that means signature tags are missing for document. */
	status?: string | null;
	/** Indicates if the document requires a signed document to be uploaded. */
	requireSignedDocumentUpload?: boolean | null;
	/** Indicates the signature provider used for the signature request, if any. */
	provider?: string | null;
	/** Present when a signature request is scheduled. Only returned when status is not_sent. */
	scheduledSend?: {
		/** The ISO8601 timestamp for when the signature request is scheduled to be sent. */
		notifyAt?: string | null;
		/** Reminder configuration, if set. */
		reminder?: {
			/** Number of days before the scheduled send when the reminder email will be sent. */
			daysBefore?: number | null;
			/** The computed ISO8601 timestamp when the reminder email will be sent. */
			reminderDate?: string | null;
		} | null;
	} | null;
};

/** The export identifier. */
export type IroncladGetRecordsExportStatusRecordsExportId = string;

export type IroncladGetSignStatusBaseSignStatusSigner = {
	/** The signer's name. */
	name?: string | null;
	/** The signer's email. */
	email?: string | null;
	/** The role name associated with the signer. */
	roleName?: string | null;
	/** The status of the signer's action on the request. */
	status?: string | null;
	/** Indicates if the document was physically signed by the signer and then uploaded. */
	isWetSigned?: boolean | null;
	delegates?: Array<{
		/** The delegate's name. */
		name?: string | null;
		/** The delegate's email. */
		email?: string | null;
	}> | null;
	/** Indicates the order in which a signer signs when signing is sequential. NOTE: If a signer signs with wet signature, their routing order is denoted as -1. */
	routingOrder?: number | null;
	/** Indicates whether this signer signs outside of Ironclad. When true, the signer is excluded from the eSignature request and the workflow waits for their signature to be uploaded. */
	signsOutsideIronclad?: boolean | null;
};

export type IroncladGetSignStatusSignStatusExternalSigner =
	IroncladGetSignStatusBaseSignStatusSigner & {
		/** Indicates an external signer. */
		type?: string | null;
	};

export type IroncladGetSignStatusSignStatusInternalSigner =
	IroncladGetSignStatusBaseSignStatusSigner & {
		/** Indicates an internal Ironclad user. */
		type?: string | null;
		/** The user ID associated with the signer. */
		userId?: string | null;
	};

export type IroncladGetSignStatusSignStatusModel = {
	/** All signers associated with the workflow. */
	signers?: Array<
		| IroncladGetSignStatusSignStatusInternalSigner
		| IroncladGetSignStatusSignStatusExternalSigner
	> | null;
	/** Indicates if routing is sequential (signatures collected in order) or parallel (all signers receive request simultaneously). */
	routing?: string | null;
	/** Indicates the status of the signature request. NOTE: If status is 'action_required,' that means signature tags are missing for document. */
	status?: string | null;
	/** Indicates if the document requires a signed document to be uploaded. */
	requireSignedDocumentUpload?: boolean | null;
	/** Indicates the signature provider used for the signature request, if any. */
	provider?: string | null;
	/** Present when a signature request is scheduled. Only returned when status is not_sent. */
	scheduledSend?: {
		/** The ISO8601 timestamp for when the signature request is scheduled to be sent. */
		notifyAt?: string | null;
		/** Reminder configuration, if set. */
		reminder?: {
			/** Number of days before the scheduled send when the reminder email will be sent. */
			daysBefore?: number | null;
			/** The computed ISO8601 timestamp when the reminder email will be sent. */
			reminderDate?: string | null;
		} | null;
	} | null;
};

/** The data that will be used to populate the workflow's fields. Learn more about the various attributes and their associated types by viewing the [Launch a Workflow](https://developer.ironcladapp.com/docs/launch-a-workflow) guide. Your attributes will differ and include more than this simple example. */
export type IroncladLaunchANewWorkflowAttributesModel = {
	counterpartyName?: string | null;
	/** The files for the draft documents of this workflow. For JSON requests, provide a `url`. For synchronous multipart/form-data requests, provide a `file` key whose value is the form-data field name of the uploaded file. Asynchronous launch supports JSON requests only. */
	draft?: Array<IroncladLaunchANewWorkflowFileUploadModel> | null;
	/** Indicate the type of paper source used on a contract that supports both templatized and third party paper functionality. This field is required when there exists a question for selecting paper source on the template */
	paperSource?: string | null;
	/** The readable ID (e.g. "IC-123") or UUID of the record to link as a related record. */
	localLinkedRecord?: string | null;
	/** The readable ID (e.g. "IC-456") or UUID of the record to set as the parent record. */
	localParentRecord?: string | null;
	/** The readable ID (e.g. "IC-789") or UUID of the record to set as the child record. */
	localChildRecord?: string | null;
};

export type IroncladLaunchANewWorkflowFileUploadModel =
	| {
			url?: string | null;
	  }
	| {
			file?: string | null;
	  };

/** The response from a successful workflow launch. */
export type IroncladLaunchANewWorkflowLaunchedWorkflow = {
	/** The ID of the launched workflow. */
	id?: string | null;
	/** The Ironclad ID of the launched workflow. */
	ironcladId?: string | null;
	/** The name used for the launched workflow. */
	title?: string | null;
	template?: IroncladLaunchANewWorkflowWorkflowTemplateIdModel | null;
	/** The step the workflow is currently on. */
	step?: string | null;
	/** The workflow attributes (also known as properties). Attributes of type linkedRecord, parentRecord, or childRecord are returned as objects with recordId and readableId. */
	attributes?: Record<string, IroncladJsonValue> | null;
	schema?: IroncladLaunchANewWorkflowAttributesModel | null;
	/** Displays if the launched workflow has been cancelled. */
	isCancelled?: boolean | null;
	/** Displays if the launched workflow has been completed. */
	isComplete?: boolean | null;
	/** The current status of the launched workflow. */
	status?: string | null;
	creator?: {
		id?: string | null;
		email?: string | null;
		displayName?: string | null;
	} | null;
	/** The date (ISO8601 format) the workflow was launched */
	created?: string | null;
	/** The date (ISO8601 format) the workflow was last updated */
	lastUpdated?: string | null;
	roles?: Array<IroncladLaunchANewWorkflowWorkflowRoleModel> | null;
	approvals?: {
		/** The state of the approvals. */
		state?: string | null;
	} | null;
	signatures?: {
		/** The state of the signatures. */
		state?: string | null;
		/** The url where signature information is located if it exists. */
		url?: string | null;
	} | null;
	recordIds?: Array<string> | null;
	/** Displays if the launched workflow can be reverted back to the review step. */
	isRevertibleToReview?: boolean | null;
};

export type IroncladLaunchANewWorkflowWorkflowRoleAssigneeModel = {
	userName?: string | null;
	userId?: string | null;
	email?: string | null;
};

export type IroncladLaunchANewWorkflowWorkflowRoleModel = {
	id?: string | null;
	displayName?: string | null;
	assignees?: Array<IroncladLaunchANewWorkflowWorkflowRoleAssigneeModel> | null;
};

/** The identifier of the workflow template */
export type IroncladLaunchANewWorkflowWorkflowTemplateIdModel = string;

/** The author of an activity feed item */
export type IroncladListACommentFromAWorkflowActivityFeedAuthor =
	| IroncladListACommentFromAWorkflowInternalActivityFeedAuthor
	| IroncladListACommentFromAWorkflowExternalActivityFeedAuthor
	| IroncladListACommentFromAWorkflowIntegrationActivityFeedAuthor
	| IroncladListACommentFromAWorkflowSystemActivityFeedAuthor;

/** A comment-type item on the workflow activity feed */
export type IroncladListACommentFromAWorkflowActivityFeedComment = {
	/** Unique ID of the comment-type activity feed item */
	id?: string | null;
	/** The comment message */
	commentMessage?: string | null;
	/** When the comment was posted (ISO 8601 format) */
	timestamp?: string | null;
	/** Whether the comment was made by an external user */
	isExternal?: boolean | null;
	author?: IroncladListACommentFromAWorkflowActivityFeedAuthor | null;
	/** The comment that this comment is a reply to */
	repliedTo?: {
		/** The ID of the comment that this comment is a reply to */
		item?: string | null;
		itemAuthor?: IroncladListACommentFromAWorkflowActivityFeedAuthor | null;
	} | null;
	/** The users mentioned in the comment */
	mentionedUserDetails?: Array<{
		/** The user ID of the mentioned user */
		id?: string | null;
		/** The display name of the mentioned user */
		displayName?: string | null;
		/** The email of the mentioned user */
		email?: string | null;
	}> | null;
	/** The users added to the workflow by the comment */
	addedParticipants?: Array<string> | null;
	/** The emoji reactions to the comment */
	reactions?: Array<{
		/** The ID of the emoji reaction */
		emojiId?: string | null;
		/** The users who reacted with the particular emoji */
		reactors?: Array<IroncladListACommentFromAWorkflowActivityFeedAuthor> | null;
	}> | null;
	/** Where the comment originated. Derived from the authenticating OAuth client or integration token; it cannot be set by the caller. A missing `source` does not mean the comment was written in the Ironclad UI — it is also absent for comments created by an app your own company registered, for apps… */
	source?: {
		/** Display name of the integration or app that created the comment */
		name?: string | null;
		/** Whether the comment came from an Ironclad-built integration or a partner app */
		type?: string | null;
		/** OAuth client id of the app that created the comment */
		clientId?: string | null;
	} | null;
};

/** An external author of an activity feed item (typically a counterparty) */
export type IroncladListACommentFromAWorkflowExternalActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The company name of the author */
	companyName?: string | null;
	/** The display name of the author */
	displayName?: string | null;
	/** The email of the author */
	email?: string | null;
};

/** An integration author of an activity feed item */
export type IroncladListACommentFromAWorkflowIntegrationActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The display name of the integration */
	displayName?: string | null;
};

/** An internal author of an activity feed item */
export type IroncladListACommentFromAWorkflowInternalActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The company name of the author */
	companyName?: string | null;
	/** The display name of the author */
	displayName?: string | null;
	/** The email of the author */
	email?: string | null;
	/** The user ID of the author */
	userId?: string | null;
};

/** A system author of an activity feed item */
export type IroncladListACommentFromAWorkflowSystemActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The display name of the system */
	displayName?: string | null;
};

/** The author of an activity feed item */
export type IroncladListAllCommentsInAWorkflowActivityFeedAuthor =
	| IroncladListAllCommentsInAWorkflowInternalActivityFeedAuthor
	| IroncladListAllCommentsInAWorkflowExternalActivityFeedAuthor
	| IroncladListAllCommentsInAWorkflowIntegrationActivityFeedAuthor
	| IroncladListAllCommentsInAWorkflowSystemActivityFeedAuthor;

/** A comment-type item on the workflow activity feed */
export type IroncladListAllCommentsInAWorkflowActivityFeedComment = {
	/** Unique ID of the comment-type activity feed item */
	id?: string | null;
	/** The comment message */
	commentMessage?: string | null;
	/** When the comment was posted (ISO 8601 format) */
	timestamp?: string | null;
	/** Whether the comment was made by an external user */
	isExternal?: boolean | null;
	author?: IroncladListAllCommentsInAWorkflowActivityFeedAuthor | null;
	/** The comment that this comment is a reply to */
	repliedTo?: {
		/** The ID of the comment that this comment is a reply to */
		item?: string | null;
		itemAuthor?: IroncladListAllCommentsInAWorkflowActivityFeedAuthor | null;
	} | null;
	/** The users mentioned in the comment */
	mentionedUserDetails?: Array<{
		/** The user ID of the mentioned user */
		id?: string | null;
		/** The display name of the mentioned user */
		displayName?: string | null;
		/** The email of the mentioned user */
		email?: string | null;
	}> | null;
	/** The users added to the workflow by the comment */
	addedParticipants?: Array<string> | null;
	/** The emoji reactions to the comment */
	reactions?: Array<{
		/** The ID of the emoji reaction */
		emojiId?: string | null;
		/** The users who reacted with the particular emoji */
		reactors?: Array<IroncladListAllCommentsInAWorkflowActivityFeedAuthor> | null;
	}> | null;
	/** Where the comment originated. Derived from the authenticating OAuth client or integration token; it cannot be set by the caller. A missing `source` does not mean the comment was written in the Ironclad UI — it is also absent for comments created by an app your own company registered, for apps… */
	source?: {
		/** Display name of the integration or app that created the comment */
		name?: string | null;
		/** Whether the comment came from an Ironclad-built integration or a partner app */
		type?: string | null;
		/** OAuth client id of the app that created the comment */
		clientId?: string | null;
	} | null;
};

/** An external author of an activity feed item (typically a counterparty) */
export type IroncladListAllCommentsInAWorkflowExternalActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The company name of the author */
	companyName?: string | null;
	/** The display name of the author */
	displayName?: string | null;
	/** The email of the author */
	email?: string | null;
};

/** An integration author of an activity feed item */
export type IroncladListAllCommentsInAWorkflowIntegrationActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The display name of the integration */
	displayName?: string | null;
};

/** An internal author of an activity feed item */
export type IroncladListAllCommentsInAWorkflowInternalActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The company name of the author */
	companyName?: string | null;
	/** The display name of the author */
	displayName?: string | null;
	/** The email of the author */
	email?: string | null;
	/** The user ID of the author */
	userId?: string | null;
};

/** A system author of an activity feed item */
export type IroncladListAllCommentsInAWorkflowSystemActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The display name of the system */
	displayName?: string | null;
};

/** A custom clause language position */
export type IroncladListAllEntitiesClauseLanguagePositionCustom = {
	/** The source type of the custom clause */
	type?: string | null;
};

/** A playbook clause language position */
export type IroncladListAllEntitiesClauseLanguagePositionPlaybook = {
	/** The source type of the playbook clause */
	type?: string | null;
	/** The name of the playbook clause */
	name?: string | null;
	/** Whether the playbook clause is the preferred language */
	preferred?: boolean | null;
};

export type IroncladListAllEntitiesEntityModel = {
	/** The unique identifier of the entity */
	id?: string | null;
	/** The unique Ironclad identifier of the entity */
	ironcladId?: string | null;
	/** The name of the entity */
	name?: string | null;
	/** The status of the entity */
	status?: string | null;
	/** The last updated date of the entity */
	lastUpdated?: string | null;
	properties?: IroncladListAllEntitiesRecordProperties | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the parent entity */
	parentId?: string | null;
};

/** The entity properties associated with the entity */
export type IroncladListAllEntitiesEntityProperties = Record<
	string,
	IroncladListAllEntitiesEntityPropertyType
>;

export type IroncladListAllEntitiesEntityPropertyType =
	| IroncladListAllEntitiesRecordPropertyString
	| IroncladListAllEntitiesRecordPropertyNumber
	| IroncladListAllEntitiesRecordPropertyBoolean
	| IroncladListAllEntitiesRecordPropertyDate
	| IroncladListAllEntitiesRecordPropertyDuration
	| IroncladListAllEntitiesRecordPropertyEmail
	| IroncladListAllEntitiesRecordPropertyMonetaryAmount
	| IroncladListAllEntitiesRecordPropertyAddress;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladListAllEntitiesEntityReferenceValue = {
	/** The unique identifier of the referenced record */
	recordId?: string | null;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the referenced record */
	readableId?: string | null;
	attributes?: IroncladListAllEntitiesEntityProperties | null;
};

/** The record properties associated with the record */
export type IroncladListAllEntitiesRecordProperties = Record<
	string,
	IroncladListAllEntitiesRecordPropertyType
>;

/** An address-type record property */
export type IroncladListAllEntitiesRecordPropertyAddress = {
	/** The data type of the property */
	type?: string | null;
	/** The address */
	value?: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Locality (City, Town, etc) */
		locality?: string | null;
		/** Country */
		country?: string | null;
		/** Region (State, Province, etc) */
		region?: string | null;
		/** Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Original Locality (City, Town, etc) */
		locality?: string | null;
		/** Original Country */
		country?: string | null;
		/** Original Region (State, Province, etc) */
		region?: string | null;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
};

/** An array-type record property */
export type IroncladListAllEntitiesRecordPropertyArray = {
	/** The data type of the property */
	type?: string | null;
	value?: Array<
		| string
		| {
				recordId?: string | null;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string | null;
				namedTypeIds?: Array<string> | null;
				readableId?: string | null;
				attributes?: Record<string, IroncladJsonValue> | null;
		  }
	> | null;
};

/** A true/false boolean-type record property */
export type IroncladListAllEntitiesRecordPropertyBoolean = {
	/** The data type of the property */
	type?: string | null;
	/** The boolean value of the property */
	value?: boolean | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean | null;
};

/** A clause-type record property */
export type IroncladListAllEntitiesRecordPropertyClause = {
	/** The data type of the property */
	type?: string | null;
	/** The clause value of the property */
	value?: {
		/** The source of the clause property */
		source?: string | null;
		/** The string key denoting which type of clause used */
		clauseType?: string | null;
		/** The actual paragraph text used */
		clauseText?: string | null;
		/** The unique identifier of the document that contains the clause */
		documentId?: string | null;
		/** The position of the clause in the document */
		languagePosition?:
			| (
					| IroncladListAllEntitiesClauseLanguagePositionCustom
					| IroncladListAllEntitiesClauseLanguagePositionPlaybook
			  )
			| null;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset?: number | null;
			/** The position in the document where the clause ends */
			endOffset?: number | null;
			/** The bounding polygon of the clause in the document */
			boundingPoly?: Array<{
				/** The x coordinate of the bounding polygon */
				x?: number | null;
				/** The y coordinate of the bounding polygon */
				y?: number | null;
			}> | null;
			/** The page number of the clause in the document */
			pageNumber?: number | null;
		} | null;
	} | null;
};

/** A date-type record property */
export type IroncladListAllEntitiesRecordPropertyDate = {
	/** The data type of the property */
	type?: string | null;
	/** The date value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A duration-type record property */
export type IroncladListAllEntitiesRecordPropertyDuration = {
	/** The data type of the property */
	type?: string | null;
	/** The duration value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** An email-type record property */
export type IroncladListAllEntitiesRecordPropertyEmail = {
	/** The data type of the property */
	type?: string | null;
	/** The email value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A monetary amount-type record property */
export type IroncladListAllEntitiesRecordPropertyMonetaryAmount = {
	/** The data type of the property */
	type?: string | null;
	/** The monetary amount value of the property */
	value?: {
		/** The currency of the monetary value in ISO 4217 format */
		currency?: string | null;
		/** The amount of the monetary value */
		amount?: number | null;
	} | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency?: string | null;
		/** The original amount of the monetary value */
		amount?: number | null;
	} | null;
};

/** A number-type record property */
export type IroncladListAllEntitiesRecordPropertyNumber = {
	/** The data type of the property */
	type?: string | null;
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value?: number | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number | null;
};

/** A playbook-based clause-type record property */
export type IroncladListAllEntitiesRecordPropertyPlaybookClause = {
	/** The data type of the property */
	type?: string | null;
	/** The playbook clause name */
	value?: string | null;
};

/** A reference-type record property that points to another record */
export type IroncladListAllEntitiesRecordPropertyReference = {
	/** The data type of the property */
	type?: string | null;
	value?: IroncladListAllEntitiesEntityReferenceValue | null;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId?: string | null;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string | null;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string> | null;
		/** The unique identifier of the original referenced record */
		readableId?: string | null;
		attributes?: IroncladListAllEntitiesEntityProperties | null;
	} | null;
};

/** A text-type record property */
export type IroncladListAllEntitiesRecordPropertyString = {
	/** The data type of the property */
	type?: string | null;
	/** The string value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

export type IroncladListAllEntitiesRecordPropertyType =
	| IroncladListAllEntitiesRecordPropertyString
	| IroncladListAllEntitiesRecordPropertyNumber
	| IroncladListAllEntitiesRecordPropertyBoolean
	| IroncladListAllEntitiesRecordPropertyDate
	| IroncladListAllEntitiesRecordPropertyDuration
	| IroncladListAllEntitiesRecordPropertyEmail
	| IroncladListAllEntitiesRecordPropertyMonetaryAmount
	| IroncladListAllEntitiesRecordPropertyClause
	| IroncladListAllEntitiesRecordPropertyPlaybookClause
	| IroncladListAllEntitiesRecordPropertyAddress
	| IroncladListAllEntitiesRecordPropertyArray
	| IroncladListAllEntitiesRecordPropertyReference;

/** A pair of identifiers for a single object, returned by the identifier-only list endpoints. */
export type IroncladListAllEntityIdsIdReferenceModel = {
	/** The unique identifier of the object */
	id?: string | null;
	/** The human-readable identifier of the object as displayed in Ironclad. Omitted when no readable identifier has been assigned to the object. */
	ironcladId?: string | null;
};

/** A custom clause language position */
export type IroncladListAllObligationsClauseLanguagePositionCustom = {
	/** The source type of the custom clause */
	type?: string | null;
};

/** A playbook clause language position */
export type IroncladListAllObligationsClauseLanguagePositionPlaybook = {
	/** The source type of the playbook clause */
	type?: string | null;
	/** The name of the playbook clause */
	name?: string | null;
	/** Whether the playbook clause is the preferred language */
	preferred?: boolean | null;
};

/** The entity properties associated with the entity */
export type IroncladListAllObligationsEntityProperties = Record<
	string,
	IroncladListAllObligationsEntityPropertyType
>;

export type IroncladListAllObligationsEntityPropertyType =
	| IroncladListAllObligationsRecordPropertyString
	| IroncladListAllObligationsRecordPropertyNumber
	| IroncladListAllObligationsRecordPropertyBoolean
	| IroncladListAllObligationsRecordPropertyDate
	| IroncladListAllObligationsRecordPropertyDuration
	| IroncladListAllObligationsRecordPropertyEmail
	| IroncladListAllObligationsRecordPropertyMonetaryAmount
	| IroncladListAllObligationsRecordPropertyAddress;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladListAllObligationsEntityReferenceValue = {
	/** The unique identifier of the referenced record */
	recordId?: string | null;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the referenced record */
	readableId?: string | null;
	attributes?: IroncladListAllObligationsEntityProperties | null;
};

export type IroncladListAllObligationsObligationModel = {
	/** The unique identifier of the obligation */
	id?: string | null;
	/** Readable Ironclad ID of the obligation */
	ironcladId?: string | null;
	/** The name of the obligation */
	name?: string | null;
	properties?: IroncladListAllObligationsRecordProperties | null;
	/** The last updated date of the obligation */
	lastUpdated?: string | null;
	/** The unique identifiers of the types associated with the obligation. These IDs are tied with the Named Type of obligations, like 'Breach Notice', 'Compliance' and so on. */
	namedTypeIds?: Array<string> | null;
	/** The parent readable id of the obligation */
	parentReadableId?: string | null;
	/** The parent record name of the obligation */
	parentRecordName?: string | null;
	/** Whether the user-facing obligation is active. Occurrences inherit their source obligation's active state. Read-only and present when the obligation lifecycle feature is enabled. */
	isActive?: boolean | null;
	/** The status of the obligation. */
	status?: string | null;
	/** Human-readable description of the obligation. */
	description?: string | null;
	/** The due date of the obligation (yyyy-MM-dd). */
	dueDate?: string | null;
	/** The ID of the user assigned to the obligation. */
	assigneeUserId?: string | null;
	/** The ISO 8601 timestamp at which the obligation entered the COMPLETED status. Present only while the obligation is COMPLETED. */
	completedAt?: string | null;
	/** The ID of the source obligation. */
	sourceObligationId?: string | null;
	/** How the source obligation is related. `RECURRING` for obligations created by a recurring trigger, `TRIGGERED` for obligations created by a condition. Only present on obligations with a source (has a `sourceObligationId`). */
	sourceRelationshipType?: string | null;
	/** The originating source of a triggered obligation. `API` when created through the public API, `MANUAL` when created in-product. Only present on obligations with a `sourceRelationshipType` of `TRIGGERED`. */
	triggerSource?: string | null;
	/** Distinguishes a source obligation from an occurrence. `SOURCE` obligations carry a `cadence`; `OCCURRENCE` obligations carry a `sourceObligationId` and `sourceRelationshipType`. Read-only. */
	obligationType?: string | null;
	/** The recurrence cadence of a source obligation. Only present on `SOURCE` obligations. Read-only; not accepted on create or update. */
	cadence?: string | null;
};

/** The record properties associated with the record */
export type IroncladListAllObligationsRecordProperties = Record<
	string,
	IroncladListAllObligationsRecordPropertyType
>;

/** An address-type record property */
export type IroncladListAllObligationsRecordPropertyAddress = {
	/** The data type of the property */
	type?: string | null;
	/** The address */
	value?: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Locality (City, Town, etc) */
		locality?: string | null;
		/** Country */
		country?: string | null;
		/** Region (State, Province, etc) */
		region?: string | null;
		/** Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Original Locality (City, Town, etc) */
		locality?: string | null;
		/** Original Country */
		country?: string | null;
		/** Original Region (State, Province, etc) */
		region?: string | null;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
};

/** An array-type record property */
export type IroncladListAllObligationsRecordPropertyArray = {
	/** The data type of the property */
	type?: string | null;
	value?: Array<
		| string
		| {
				recordId?: string | null;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string | null;
				namedTypeIds?: Array<string> | null;
				readableId?: string | null;
				attributes?: Record<string, IroncladJsonValue> | null;
		  }
	> | null;
};

/** A true/false boolean-type record property */
export type IroncladListAllObligationsRecordPropertyBoolean = {
	/** The data type of the property */
	type?: string | null;
	/** The boolean value of the property */
	value?: boolean | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean | null;
};

/** A clause-type record property */
export type IroncladListAllObligationsRecordPropertyClause = {
	/** The data type of the property */
	type?: string | null;
	/** The clause value of the property */
	value?: {
		/** The source of the clause property */
		source?: string | null;
		/** The string key denoting which type of clause used */
		clauseType?: string | null;
		/** The actual paragraph text used */
		clauseText?: string | null;
		/** The unique identifier of the document that contains the clause */
		documentId?: string | null;
		/** The position of the clause in the document */
		languagePosition?:
			| (
					| IroncladListAllObligationsClauseLanguagePositionCustom
					| IroncladListAllObligationsClauseLanguagePositionPlaybook
			  )
			| null;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset?: number | null;
			/** The position in the document where the clause ends */
			endOffset?: number | null;
			/** The bounding polygon of the clause in the document */
			boundingPoly?: Array<{
				/** The x coordinate of the bounding polygon */
				x?: number | null;
				/** The y coordinate of the bounding polygon */
				y?: number | null;
			}> | null;
			/** The page number of the clause in the document */
			pageNumber?: number | null;
		} | null;
	} | null;
};

/** A date-type record property */
export type IroncladListAllObligationsRecordPropertyDate = {
	/** The data type of the property */
	type?: string | null;
	/** The date value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A duration-type record property */
export type IroncladListAllObligationsRecordPropertyDuration = {
	/** The data type of the property */
	type?: string | null;
	/** The duration value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** An email-type record property */
export type IroncladListAllObligationsRecordPropertyEmail = {
	/** The data type of the property */
	type?: string | null;
	/** The email value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A monetary amount-type record property */
export type IroncladListAllObligationsRecordPropertyMonetaryAmount = {
	/** The data type of the property */
	type?: string | null;
	/** The monetary amount value of the property */
	value?: {
		/** The currency of the monetary value in ISO 4217 format */
		currency?: string | null;
		/** The amount of the monetary value */
		amount?: number | null;
	} | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency?: string | null;
		/** The original amount of the monetary value */
		amount?: number | null;
	} | null;
};

/** A number-type record property */
export type IroncladListAllObligationsRecordPropertyNumber = {
	/** The data type of the property */
	type?: string | null;
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value?: number | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number | null;
};

/** A playbook-based clause-type record property */
export type IroncladListAllObligationsRecordPropertyPlaybookClause = {
	/** The data type of the property */
	type?: string | null;
	/** The playbook clause name */
	value?: string | null;
};

/** A reference-type record property that points to another record */
export type IroncladListAllObligationsRecordPropertyReference = {
	/** The data type of the property */
	type?: string | null;
	value?: IroncladListAllObligationsEntityReferenceValue | null;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId?: string | null;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string | null;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string> | null;
		/** The unique identifier of the original referenced record */
		readableId?: string | null;
		attributes?: IroncladListAllObligationsEntityProperties | null;
	} | null;
};

/** A text-type record property */
export type IroncladListAllObligationsRecordPropertyString = {
	/** The data type of the property */
	type?: string | null;
	/** The string value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

export type IroncladListAllObligationsRecordPropertyType =
	| IroncladListAllObligationsRecordPropertyString
	| IroncladListAllObligationsRecordPropertyNumber
	| IroncladListAllObligationsRecordPropertyBoolean
	| IroncladListAllObligationsRecordPropertyDate
	| IroncladListAllObligationsRecordPropertyDuration
	| IroncladListAllObligationsRecordPropertyEmail
	| IroncladListAllObligationsRecordPropertyMonetaryAmount
	| IroncladListAllObligationsRecordPropertyClause
	| IroncladListAllObligationsRecordPropertyPlaybookClause
	| IroncladListAllObligationsRecordPropertyAddress
	| IroncladListAllObligationsRecordPropertyArray
	| IroncladListAllObligationsRecordPropertyReference;

/** A pair of identifiers for a single object, returned by the identifier-only list endpoints. */
export type IroncladListAllRecordIdsIdReferenceModel = {
	/** The unique identifier of the object */
	id?: string | null;
	/** The human-readable identifier of the object as displayed in Ironclad. Omitted when no readable identifier has been assigned to the object. */
	ironcladId?: string | null;
};

/** A custom clause language position */
export type IroncladListAllRecordsClauseLanguagePositionCustom = {
	/** The source type of the custom clause */
	type?: string | null;
};

/** A playbook clause language position */
export type IroncladListAllRecordsClauseLanguagePositionPlaybook = {
	/** The source type of the playbook clause */
	type?: string | null;
	/** The name of the playbook clause */
	name?: string | null;
	/** Whether the playbook clause is the preferred language */
	preferred?: boolean | null;
};

/** The entity properties associated with the entity */
export type IroncladListAllRecordsEntityProperties = Record<
	string,
	IroncladListAllRecordsEntityPropertyType
>;

export type IroncladListAllRecordsEntityPropertyType =
	| IroncladListAllRecordsRecordPropertyString
	| IroncladListAllRecordsRecordPropertyNumber
	| IroncladListAllRecordsRecordPropertyBoolean
	| IroncladListAllRecordsRecordPropertyDate
	| IroncladListAllRecordsRecordPropertyDuration
	| IroncladListAllRecordsRecordPropertyEmail
	| IroncladListAllRecordsRecordPropertyMonetaryAmount
	| IroncladListAllRecordsRecordPropertyAddress;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladListAllRecordsEntityReferenceValue = {
	/** The unique identifier of the referenced record */
	recordId?: string | null;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the referenced record */
	readableId?: string | null;
	attributes?: IroncladListAllRecordsEntityProperties | null;
};

/** Identifies the type of relationship this child record has with its parent (e.g. amendment) */
export type IroncladListAllRecordsLinkType = string;

export type IroncladListAllRecordsRecordModel = {
	/** The unique identifier of the record */
	id?: string | null;
	/** The unique Ironclad identifier of the record */
	ironcladId?: string | null;
	/** The record type id. The same id is returned as `recordType` by the Workflows API, so records and workflows can be matched on record type. */
	type?: string | null;
	/** The human-readable label for the record type (`type`), for example "Consulting Agreement". Omitted when the record type has no display label; it is never returned as an empty string. */
	typeDisplayName?: string | null;
	/** The name of the record */
	name?: string | null;
	/** The date (ISO8601 format) the record was last updated */
	lastUpdated?: string | null;
	properties?: IroncladListAllRecordsRecordProperties | null;
	/** The attachments associated with the record keyed by the attachment key */
	attachments?: Record<
		string,
		{
			/** The name of the attachment */
			filename?: string | null;
			/** The content type of the attachment */
			contentType?: string | null;
			/** The URL to download the attachment via the public API */
			href?: string | null;
			/** The SHA-256 hash of the attachment's contents, as a hex string. Use this to detect whether an attachment changed without downloading it. */
			fileHash?: string | null;
			/** The algorithm used to compute `fileHash`. */
			hashAlgorithm?: string | null;
		}
	> | null;
	/** The unique identifiers for the linked records */
	links?: Array<{
		/** The unique identifier of the linked record */
		recordId?: string | null;
	}> | null;
	/** The unique identifier of the parent record */
	parentId?: string | null;
	parentLinkType?: IroncladListAllRecordsLinkType | null;
	/** The unique identifiers of the child records */
	childIds?: Array<string> | null;
	/** A record or contract status indicates whether a contract is active or inactive in addition to a sub-status calculated based on the contract's lifecycle data such as the effective date, expiration date, and auto-renewal type etc. For a detailed description of contract statuses reference this… */
	contractStatus?: {
		/** Base status of a contract. */
		status?: string | null;
		/** A detailed sub-status of a contract calculated based on the lifecycle properties. */
		enhancedStatus?: string | null;
		/** Duration remaining for the current status. */
		remainingDuration?: string | null;
		/** Date when the current contract status went into effect. */
		eventDate?: string | null;
		/** Human readable message regarding the contract status. */
		message?: string | null;
	} | null;
	/** The origin of how the record was created */
	source?:
		| (
				| IroncladListAllRecordsSourcedFromWorkflow
				| IroncladListAllRecordsSourcedFromImportProject
				| IroncladListAllRecordsSourcedFromSingleImport
				| IroncladListAllRecordsSourcedFromClickwrap
				| IroncladListAllRecordsSourcedFromConnector
				| IroncladListAllRecordsSourcedFromIntegration
				| IroncladListAllRecordsSourcedFromContract
				| IroncladListAllRecordsSourcedFromMetadataImport
				| IroncladListAllRecordsSourcedFromAiChat
				| IroncladListAllRecordsSourcedFromAiExtraction
		  )
		| null;
	/** The unique identifiers of amendment records that amend this record */
	amendments?: Array<string> | null;
};

/** The record properties associated with the record */
export type IroncladListAllRecordsRecordProperties = Record<
	string,
	IroncladListAllRecordsRecordPropertyType
>;

/** An address-type record property */
export type IroncladListAllRecordsRecordPropertyAddress = {
	/** The data type of the property */
	type?: string | null;
	/** The address */
	value?: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Locality (City, Town, etc) */
		locality?: string | null;
		/** Country */
		country?: string | null;
		/** Region (State, Province, etc) */
		region?: string | null;
		/** Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Original Locality (City, Town, etc) */
		locality?: string | null;
		/** Original Country */
		country?: string | null;
		/** Original Region (State, Province, etc) */
		region?: string | null;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
};

/** An array-type record property */
export type IroncladListAllRecordsRecordPropertyArray = {
	/** The data type of the property */
	type?: string | null;
	value?: Array<
		| string
		| {
				recordId?: string | null;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string | null;
				namedTypeIds?: Array<string> | null;
				readableId?: string | null;
				attributes?: Record<string, IroncladJsonValue> | null;
		  }
	> | null;
};

/** A true/false boolean-type record property */
export type IroncladListAllRecordsRecordPropertyBoolean = {
	/** The data type of the property */
	type?: string | null;
	/** The boolean value of the property */
	value?: boolean | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean | null;
};

/** A clause-type record property */
export type IroncladListAllRecordsRecordPropertyClause = {
	/** The data type of the property */
	type?: string | null;
	/** The clause value of the property */
	value?: {
		/** The source of the clause property */
		source?: string | null;
		/** The string key denoting which type of clause used */
		clauseType?: string | null;
		/** The actual paragraph text used */
		clauseText?: string | null;
		/** The unique identifier of the document that contains the clause */
		documentId?: string | null;
		/** The position of the clause in the document */
		languagePosition?:
			| (
					| IroncladListAllRecordsClauseLanguagePositionCustom
					| IroncladListAllRecordsClauseLanguagePositionPlaybook
			  )
			| null;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset?: number | null;
			/** The position in the document where the clause ends */
			endOffset?: number | null;
			/** The bounding polygon of the clause in the document */
			boundingPoly?: Array<{
				/** The x coordinate of the bounding polygon */
				x?: number | null;
				/** The y coordinate of the bounding polygon */
				y?: number | null;
			}> | null;
			/** The page number of the clause in the document */
			pageNumber?: number | null;
		} | null;
	} | null;
};

/** A date-type record property */
export type IroncladListAllRecordsRecordPropertyDate = {
	/** The data type of the property */
	type?: string | null;
	/** The date value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A duration-type record property */
export type IroncladListAllRecordsRecordPropertyDuration = {
	/** The data type of the property */
	type?: string | null;
	/** The duration value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** An email-type record property */
export type IroncladListAllRecordsRecordPropertyEmail = {
	/** The data type of the property */
	type?: string | null;
	/** The email value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A monetary amount-type record property */
export type IroncladListAllRecordsRecordPropertyMonetaryAmount = {
	/** The data type of the property */
	type?: string | null;
	/** The monetary amount value of the property */
	value?: {
		/** The currency of the monetary value in ISO 4217 format */
		currency?: string | null;
		/** The amount of the monetary value */
		amount?: number | null;
	} | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency?: string | null;
		/** The original amount of the monetary value */
		amount?: number | null;
	} | null;
};

/** A number-type record property */
export type IroncladListAllRecordsRecordPropertyNumber = {
	/** The data type of the property */
	type?: string | null;
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value?: number | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number | null;
};

/** A playbook-based clause-type record property */
export type IroncladListAllRecordsRecordPropertyPlaybookClause = {
	/** The data type of the property */
	type?: string | null;
	/** The playbook clause name */
	value?: string | null;
};

/** A reference-type record property that points to another record */
export type IroncladListAllRecordsRecordPropertyReference = {
	/** The data type of the property */
	type?: string | null;
	value?: IroncladListAllRecordsEntityReferenceValue | null;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId?: string | null;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string | null;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string> | null;
		/** The unique identifier of the original referenced record */
		readableId?: string | null;
		attributes?: IroncladListAllRecordsEntityProperties | null;
	} | null;
};

/** A text-type record property */
export type IroncladListAllRecordsRecordPropertyString = {
	/** The data type of the property */
	type?: string | null;
	/** The string value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

export type IroncladListAllRecordsRecordPropertyType =
	| IroncladListAllRecordsRecordPropertyString
	| IroncladListAllRecordsRecordPropertyNumber
	| IroncladListAllRecordsRecordPropertyBoolean
	| IroncladListAllRecordsRecordPropertyDate
	| IroncladListAllRecordsRecordPropertyDuration
	| IroncladListAllRecordsRecordPropertyEmail
	| IroncladListAllRecordsRecordPropertyMonetaryAmount
	| IroncladListAllRecordsRecordPropertyClause
	| IroncladListAllRecordsRecordPropertyPlaybookClause
	| IroncladListAllRecordsRecordPropertyAddress
	| IroncladListAllRecordsRecordPropertyArray
	| IroncladListAllRecordsRecordPropertyReference;

/** Record created from an AI chat */
export type IroncladListAllRecordsSourcedFromAiChat = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the AI chat that created the record */
	chatId?: string | null;
};

/** Entity created by AI entity extraction from a contract */
export type IroncladListAllRecordsSourcedFromAiExtraction = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the bulk extraction run that created the record */
	bulkRunId?: string | null;
};

/** Record created from a clickwrap agreement */
export type IroncladListAllRecordsSourcedFromClickwrap = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the clickwrap agreement that created the record */
	clickwrapId?: string | null;
};

/** Record created from a connector integration */
export type IroncladListAllRecordsSourcedFromConnector = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the connector integration that created the record */
	connectorId?: string | null;
};

/** Record created from a contract (typically an obligation) */
export type IroncladListAllRecordsSourcedFromContract = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the contract that created the record */
	contractId?: string | null;
};

/** Record created from an import project */
export type IroncladListAllRecordsSourcedFromImportProject = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the import project that created the record */
	importId?: string | null;
};

/** Record created from an integration */
export type IroncladListAllRecordsSourcedFromIntegration = {
	/** The source type of the record */
	type?: string | null;
	/** The name of the integration that created the record */
	integrationName?: string | null;
};

/** Record created from a metadata import */
export type IroncladListAllRecordsSourcedFromMetadataImport = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the metadata import that created the record */
	metadataImportId?: string | null;
};

/** Record created from a single import */
export type IroncladListAllRecordsSourcedFromSingleImport = {
	/** The source type of the record */
	type?: string | null;
};

/** Record created from an Ironclad workflow */
export type IroncladListAllRecordsSourcedFromWorkflow = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the workflow that created the record. While that workflow is active or paused, it overwrites changes made to the record. See [Workflows and Records](https://developer.ironcladapp.com/docs/workflows-and-records). */
	workflowId?: string | null;
};

/** How event payloads are framed. `single` sends one event object per POST; `batched` delivers events as a JSON array, each element carrying an `eventId` to deduplicate on, and is required for `contract_updated`. Subscriptions without a delivery mode behave as `single`. */
export type IroncladListAllWebhooksWebhookDeliveryMode = string;

/** Events that can be subscribed to using a webhook. */
export type IroncladListAllWebhooksWebhookEvent = string;

/** Per-subscription filtering for `contract_updated`. A contract change is delivered when its record type is one of `recordTypeIds` AND its workflow stage is one of `stages`. Required when `events` includes `contract_updated`. */
export type IroncladListAllWebhooksWebhookFilters = {
	/** Record type ids to deliver changes for (at least one required). */
	recordTypeIds?: Array<string> | null;
	/** Workflow stages to deliver changes for (at least one required). Matched against the record's stage when the change is processed, so stages can repeat or be skipped. `imported` matches records with no workflow. */
	stages?: Array<string> | null;
};

/** Webhook object describing the subscribed events and target URL to be called. */
export type IroncladListAllWebhooksWebhookModel = {
	/** Unique ID of the webhook */
	id?: string | null;
	/** Array of events to which webhook is subscribed to. */
	events?: Array<IroncladListAllWebhooksWebhookEvent> | null;
	/** Target URL to which the webhook is called. */
	targetURL?: string | null;
	/** Human-readable name of the webhook. Defaults to the target URL when not provided. */
	name?: string | null;
	/** Optional human-readable description of the webhook. */
	description?: string | null;
	/** Unique ID of the Ironclad company instance to which the webhook belongs to. */
	companyId?: string | null;
	/** The status of the webhook. If the status is `disabled`, the webhook will not be triggered. */
	status?: string | null;
	/** The timestamp of the most recent status change in ISO 8601 format. */
	statusLastUpdatedAt?: string | null;
	/** The user or system ID that made the most recent status change. */
	statusLastUpdatedBy?: string | null;
	/** The number of consecutive failed deliveries of the webhook. After a certain number of consecutive failures over a certain period of time, the webhook will be disabled. See [more](https://developer.ironcladapp.com/reference/webhook-deactivation). */
	consecutiveFailureCount?: number | null;
	/** The timestamp of the first consecutive failure of the webhook in ISO 8601 format. */
	firstConsecutiveFailure?: string | null;
	/** The timestamp the webhook was created, in ISO 8601 format. */
	createdAt?: string | null;
	/** The timestamp the webhook was most recently updated, in ISO 8601 format. */
	updatedAt?: string | null;
	/** The user or system ID that made the most recent update. */
	updatedBy?: string | null;
	filters?: IroncladListAllWebhooksWebhookFilters | null;
	payload?: IroncladListAllWebhooksWebhookPayloadOptions | null;
	deliveryMode?: IroncladListAllWebhooksWebhookDeliveryMode | null;
};

/** Payload shaping for `contract_updated`, separate from filtering. */
export type IroncladListAllWebhooksWebhookPayloadOptions = {
	/** Allow-list of property keys whose current values are projected into the event payload. Maximum 20 keys. */
	includeProperties?: Array<string> | null;
};

/** A pair of identifiers for a single object, returned by the identifier-only list endpoints. */
export type IroncladListAllWorkflowIdsIdReferenceModel = {
	/** The unique identifier of the object */
	id?: string | null;
	/** The human-readable identifier of the object as displayed in Ironclad. Omitted when no readable identifier has been assigned to the object. */
	ironcladId?: string | null;
};

/** A child record schema attribute. The referenced record must not already have a parent. */
export type IroncladListAllWorkflowSchemasWorkflowSchemasChildRecordAttribute =
	{
		type?: string | null;
		displayName?: string | null;
		required?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseRequiredField | null;
		/** Reserved for record property metadata. Currently returned as { properties: { type: 'object', displayName: 'properties', schema: {} } }. */
		schema?: Record<string, IroncladJsonValue> | null;
	};

/** A linked record schema attribute. */
export type IroncladListAllWorkflowSchemasWorkflowSchemasLinkedRecordAttribute =
	{
		type?: string | null;
		displayName?: string | null;
		required?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseRequiredField | null;
		/** Reserved for record property metadata. Currently returned as { properties: { type: 'object', displayName: 'properties', schema: {} } }. */
		schema?: Record<string, IroncladJsonValue> | null;
	};

/** A parent record schema attribute. */
export type IroncladListAllWorkflowSchemasWorkflowSchemasParentRecordAttribute =
	{
		type?: string | null;
		displayName?: string | null;
		required?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseRequiredField | null;
		/** Reserved for record property metadata. Currently returned as { properties: { type: 'object', displayName: 'properties', schema: {} } }. */
		schema?: Record<string, IroncladJsonValue> | null;
	};

/** Defines the available default value for a field. In the case of multiple instances of the same property, the last evaluated default will be used. */
export type IroncladListAllWorkflowSchemasWorkflowSchemasResponseDefaultField =
	| string
	| boolean
	| number
	| Record<string, IroncladJsonValue>
	| Array<
			Record<
				string,
				string | number | boolean | Record<string, IroncladJsonValue>
			>
	  >;

/** Defines the options for a field, including dropdown choices and whether free text input is allowed. */
export type IroncladListAllWorkflowSchemasWorkflowSchemasResponseOptionsField =
	{
		/** An array of choices for dropdowns or multiple-choice questions. Each item represents a valid option. If there are multiple instances of the same property, the options will be combined. */
		values?: Array<string> | null;
		/** Indicates if a free text input is allowed in addition to the dropdown choices. */
		freeTextAllowed?: boolean | null;
	};

/** Indicates whether the field is required. Possible values are 'always', 'never', or 'conditional'. Conditional properties are either gated by a condition on the workflow template, or appear multiple times in the workflow and are only sometimes required. */
export type IroncladListAllWorkflowSchemasWorkflowSchemasResponseRequiredField =
	string;

export type IroncladListAllWorkflowSignersSignatureStatusModel = {
	status?: string | null;
};

/** The author of an activity feed item */
export type IroncladListAllWorkflowsActivityFeedAuthor =
	| IroncladListAllWorkflowsInternalActivityFeedAuthor
	| IroncladListAllWorkflowsExternalActivityFeedAuthor
	| IroncladListAllWorkflowsIntegrationActivityFeedAuthor
	| IroncladListAllWorkflowsSystemActivityFeedAuthor;

export type IroncladListAllWorkflowsAttributeNumberModel = number;

export type IroncladListAllWorkflowsAttributeStringModel = string;

/** A child record attribute value. Contains the record ID and readable ID of the child record. */
export type IroncladListAllWorkflowsChildRecordAttributeModel = {
	/** The UUID of the child record */
	recordId?: string | null;
	/** The human-readable ID of the child record */
	readableId?: string | null;
};

/** An external author of an activity feed item (typically a counterparty) */
export type IroncladListAllWorkflowsExternalActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The company name of the author */
	companyName?: string | null;
	/** The display name of the author */
	displayName?: string | null;
	/** The email of the author */
	email?: string | null;
};

/** An integration author of an activity feed item */
export type IroncladListAllWorkflowsIntegrationActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The display name of the integration */
	displayName?: string | null;
};

/** An internal author of an activity feed item */
export type IroncladListAllWorkflowsInternalActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The company name of the author */
	companyName?: string | null;
	/** The display name of the author */
	displayName?: string | null;
	/** The email of the author */
	email?: string | null;
	/** The user ID of the author */
	userId?: string | null;
};

/** A linked record attribute value. Contains the record ID and readable ID of the linked record. */
export type IroncladListAllWorkflowsLinkedRecordAttributeModel = {
	/** The UUID of the linked record */
	recordId?: string | null;
	/** The human-readable ID of the linked record */
	readableId?: string | null;
};

/** A parent record attribute value. Contains the record ID and readable ID of the parent record. */
export type IroncladListAllWorkflowsParentRecordAttributeModel = {
	/** The UUID of the parent record */
	recordId?: string | null;
	/** The human-readable ID of the parent record */
	readableId?: string | null;
};

/** A system author of an activity feed item */
export type IroncladListAllWorkflowsSystemActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The display name of the system */
	displayName?: string | null;
};

export type IroncladListAllWorkflowsWorkflowDocumentModel = {
	/** The version ID of the document's latest version */
	version?: string | null;
	/** The latest version number of the document */
	versionNumber?: number | null;
	/** The name of the document with the extension */
	filename?: string | null;
	/** The unique key associated with the document */
	key?: string | null;
	/** The URL to download the document omitting the base URL */
	download?: string | null;
	/** The timestamp and author of the last modification to the document */
	lastModified?: {
		/** The timestamp of the last modification to the document (ISO 8601 format) */
		timestamp?: string | null;
		/** The author of the last modification to the document */
		author?: IroncladListAllWorkflowsActivityFeedAuthor | null;
	} | null;
	/** A change-detection token for this document version. Compare it against the value you stored on your last sync of the same document to tell whether the contents changed. This is NOT a checksum of the bytes served by `download`: for zip-based formats (.docx, .xlsx) the hash covers the sorted… */
	fileHash?: string | null;
	/** The algorithm used to compute `fileHash`. */
	hashAlgorithm?: string | null;
};

/** The response from a successful workflow retrieval. */
export type IroncladListAllWorkflowsWorkflowResponseModel = {
	id?: string | null;
	ironcladId?: string | null;
	title?: string | null;
	template?: string | null;
	step?: string | null;
	schema?: {
		counterpartyName?: {
			type?: string | null;
			displayName?: string | null;
			/** The unique identifier for the property. */
			propertyKey?: string | null;
			/** Determines whether the property's value can be updated. */
			readOnly?: boolean | null;
		} | null;
		amount?: {
			type?: string | null;
			displayName?: string | null;
			/** The unique identifier for the property. */
			propertyKey?: string | null;
			/** Determines whether the property's value can be updated. */
			readOnly?: boolean | null;
		} | null;
		fee?: {
			type?: string | null;
			displayName?: string | null;
			/** The unique identifier for the property. */
			propertyKey?: string | null;
			/** Determines whether the property's value can be updated. */
			readOnly?: boolean | null;
		} | null;
		draft?: {
			type?: string | null;
			elementType?: {
				type?: string | null;
				displayName?: string | null;
			} | null;
		} | null;
		lineItems?: {
			type?: string | null;
			elementType?: {
				type?: string | null;
				displayName?: string | null;
				schema?: {
					childAttribute?: {
						type?: string | null;
						displayName?: IroncladListAllWorkflowsAttributeStringModel | null;
					} | null;
					anotherChildAttribute?: {
						type?: string | null;
						displayName?: IroncladListAllWorkflowsAttributeStringModel | null;
					} | null;
					numberAttribute?: {
						type?: string | null;
						number?: IroncladListAllWorkflowsAttributeNumberModel | null;
					} | null;
				} | null;
			} | null;
		} | null;
	} | null;
	attributes?: {
		counterpartyName?: string | null;
		amount?: number | null;
		fee?: {
			currency?: string | null;
			amount?: number | null;
		} | null;
		draft?: Array<IroncladListAllWorkflowsWorkflowDocumentModel> | null;
		localLinkedRecord?: IroncladListAllWorkflowsLinkedRecordAttributeModel | null;
		localParentRecord?: IroncladListAllWorkflowsParentRecordAttributeModel | null;
		localChildRecord?: IroncladListAllWorkflowsChildRecordAttributeModel | null;
	} | null;
	isCancelled?: boolean | null;
	isComplete?: boolean | null;
	status?: string | null;
	creator?: {
		id?: string | null;
		displayName?: string | null;
		email?: string | null;
		title?: string | null;
		username?: string | null;
		metadata?: Record<string, IroncladJsonValue> | null;
	} | null;
	created?: string | null;
	lastUpdated?: string | null;
	roles?: Array<{
		id?: string | null;
		displayName?: string | null;
		assignees?: Array<{
			userName?: string | null;
			userId?: string | null;
			email?: string | null;
		}> | null;
	}> | null;
	approvals?: IroncladListAllWorkflowsWorkflowStateModel | null;
	signatures?: IroncladListAllWorkflowsWorkflowStateModel | null;
	/** IDs of the records this workflow created. Set once the workflow reaches its Archive step, so it may be missing before then. See [Workflows and Records](https://developer.ironcladapp.com/docs/workflows-and-records). */
	recordIds?: Array<string> | null;
	/** The record type id this workflow resolves to. The same id is returned as `type` by the Records API, so workflows and records can be matched on record type. Should be present for all workflows launched via Workflow Designer. */
	recordType?: string | null;
	/** The human-readable display label for the resolved record type (`recordType`). Optional; omitted when `recordType` is omitted. */
	recordTypeDisplayName?: string | null;
	isRevertibleToReview?: boolean | null;
};

export type IroncladListAllWorkflowsWorkflowStateModel =
	| {
			state?: string | null;
	  }
	| {
			state?: string | null;
			url?: string | null;
	  }
	| {
			state?: string | null;
			message?: string | null;
	  };

/** A custom clause language position */
export type IroncladListObligationInstancesClauseLanguagePositionCustom = {
	/** The source type of the custom clause */
	type?: string | null;
};

/** A playbook clause language position */
export type IroncladListObligationInstancesClauseLanguagePositionPlaybook = {
	/** The source type of the playbook clause */
	type?: string | null;
	/** The name of the playbook clause */
	name?: string | null;
	/** Whether the playbook clause is the preferred language */
	preferred?: boolean | null;
};

/** The entity properties associated with the entity */
export type IroncladListObligationInstancesEntityProperties = Record<
	string,
	IroncladListObligationInstancesEntityPropertyType
>;

export type IroncladListObligationInstancesEntityPropertyType =
	| IroncladListObligationInstancesRecordPropertyString
	| IroncladListObligationInstancesRecordPropertyNumber
	| IroncladListObligationInstancesRecordPropertyBoolean
	| IroncladListObligationInstancesRecordPropertyDate
	| IroncladListObligationInstancesRecordPropertyDuration
	| IroncladListObligationInstancesRecordPropertyEmail
	| IroncladListObligationInstancesRecordPropertyMonetaryAmount
	| IroncladListObligationInstancesRecordPropertyAddress;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladListObligationInstancesEntityReferenceValue = {
	/** The unique identifier of the referenced record */
	recordId?: string | null;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the referenced record */
	readableId?: string | null;
	attributes?: IroncladListObligationInstancesEntityProperties | null;
};

export type IroncladListObligationInstancesObligationModel = {
	/** The unique identifier of the obligation */
	id?: string | null;
	/** Readable Ironclad ID of the obligation */
	ironcladId?: string | null;
	/** The name of the obligation */
	name?: string | null;
	properties?: IroncladListObligationInstancesRecordProperties | null;
	/** The last updated date of the obligation */
	lastUpdated?: string | null;
	/** The unique identifiers of the types associated with the obligation. These IDs are tied with the Named Type of obligations, like 'Breach Notice', 'Compliance' and so on. */
	namedTypeIds?: Array<string> | null;
	/** The parent readable id of the obligation */
	parentReadableId?: string | null;
	/** The parent record name of the obligation */
	parentRecordName?: string | null;
	/** Whether the user-facing obligation is active. Occurrences inherit their source obligation's active state. Read-only and present when the obligation lifecycle feature is enabled. */
	isActive?: boolean | null;
	/** The status of the obligation. */
	status?: string | null;
	/** Human-readable description of the obligation. */
	description?: string | null;
	/** The due date of the obligation (yyyy-MM-dd). */
	dueDate?: string | null;
	/** The ID of the user assigned to the obligation. */
	assigneeUserId?: string | null;
	/** The ISO 8601 timestamp at which the obligation entered the COMPLETED status. Present only while the obligation is COMPLETED. */
	completedAt?: string | null;
	/** The ID of the source obligation. */
	sourceObligationId?: string | null;
	/** How the source obligation is related. `RECURRING` for obligations created by a recurring trigger, `TRIGGERED` for obligations created by a condition. Only present on obligations with a source (has a `sourceObligationId`). */
	sourceRelationshipType?: string | null;
	/** The originating source of a triggered obligation. `API` when created through the public API, `MANUAL` when created in-product. Only present on obligations with a `sourceRelationshipType` of `TRIGGERED`. */
	triggerSource?: string | null;
	/** Distinguishes a source obligation from an occurrence. `SOURCE` obligations carry a `cadence`; `OCCURRENCE` obligations carry a `sourceObligationId` and `sourceRelationshipType`. Read-only. */
	obligationType?: string | null;
	/** The recurrence cadence of a source obligation. Only present on `SOURCE` obligations. Read-only; not accepted on create or update. */
	cadence?: string | null;
};

/** The record properties associated with the record */
export type IroncladListObligationInstancesRecordProperties = Record<
	string,
	IroncladListObligationInstancesRecordPropertyType
>;

/** An address-type record property */
export type IroncladListObligationInstancesRecordPropertyAddress = {
	/** The data type of the property */
	type?: string | null;
	/** The address */
	value?: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Locality (City, Town, etc) */
		locality?: string | null;
		/** Country */
		country?: string | null;
		/** Region (State, Province, etc) */
		region?: string | null;
		/** Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Original Locality (City, Town, etc) */
		locality?: string | null;
		/** Original Country */
		country?: string | null;
		/** Original Region (State, Province, etc) */
		region?: string | null;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
};

/** An array-type record property */
export type IroncladListObligationInstancesRecordPropertyArray = {
	/** The data type of the property */
	type?: string | null;
	value?: Array<
		| string
		| {
				recordId?: string | null;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string | null;
				namedTypeIds?: Array<string> | null;
				readableId?: string | null;
				attributes?: Record<string, IroncladJsonValue> | null;
		  }
	> | null;
};

/** A true/false boolean-type record property */
export type IroncladListObligationInstancesRecordPropertyBoolean = {
	/** The data type of the property */
	type?: string | null;
	/** The boolean value of the property */
	value?: boolean | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean | null;
};

/** A clause-type record property */
export type IroncladListObligationInstancesRecordPropertyClause = {
	/** The data type of the property */
	type?: string | null;
	/** The clause value of the property */
	value?: {
		/** The source of the clause property */
		source?: string | null;
		/** The string key denoting which type of clause used */
		clauseType?: string | null;
		/** The actual paragraph text used */
		clauseText?: string | null;
		/** The unique identifier of the document that contains the clause */
		documentId?: string | null;
		/** The position of the clause in the document */
		languagePosition?:
			| (
					| IroncladListObligationInstancesClauseLanguagePositionCustom
					| IroncladListObligationInstancesClauseLanguagePositionPlaybook
			  )
			| null;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset?: number | null;
			/** The position in the document where the clause ends */
			endOffset?: number | null;
			/** The bounding polygon of the clause in the document */
			boundingPoly?: Array<{
				/** The x coordinate of the bounding polygon */
				x?: number | null;
				/** The y coordinate of the bounding polygon */
				y?: number | null;
			}> | null;
			/** The page number of the clause in the document */
			pageNumber?: number | null;
		} | null;
	} | null;
};

/** A date-type record property */
export type IroncladListObligationInstancesRecordPropertyDate = {
	/** The data type of the property */
	type?: string | null;
	/** The date value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A duration-type record property */
export type IroncladListObligationInstancesRecordPropertyDuration = {
	/** The data type of the property */
	type?: string | null;
	/** The duration value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** An email-type record property */
export type IroncladListObligationInstancesRecordPropertyEmail = {
	/** The data type of the property */
	type?: string | null;
	/** The email value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A monetary amount-type record property */
export type IroncladListObligationInstancesRecordPropertyMonetaryAmount = {
	/** The data type of the property */
	type?: string | null;
	/** The monetary amount value of the property */
	value?: {
		/** The currency of the monetary value in ISO 4217 format */
		currency?: string | null;
		/** The amount of the monetary value */
		amount?: number | null;
	} | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency?: string | null;
		/** The original amount of the monetary value */
		amount?: number | null;
	} | null;
};

/** A number-type record property */
export type IroncladListObligationInstancesRecordPropertyNumber = {
	/** The data type of the property */
	type?: string | null;
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value?: number | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number | null;
};

/** A playbook-based clause-type record property */
export type IroncladListObligationInstancesRecordPropertyPlaybookClause = {
	/** The data type of the property */
	type?: string | null;
	/** The playbook clause name */
	value?: string | null;
};

/** A reference-type record property that points to another record */
export type IroncladListObligationInstancesRecordPropertyReference = {
	/** The data type of the property */
	type?: string | null;
	value?: IroncladListObligationInstancesEntityReferenceValue | null;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId?: string | null;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string | null;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string> | null;
		/** The unique identifier of the original referenced record */
		readableId?: string | null;
		attributes?: IroncladListObligationInstancesEntityProperties | null;
	} | null;
};

/** A text-type record property */
export type IroncladListObligationInstancesRecordPropertyString = {
	/** The data type of the property */
	type?: string | null;
	/** The string value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

export type IroncladListObligationInstancesRecordPropertyType =
	| IroncladListObligationInstancesRecordPropertyString
	| IroncladListObligationInstancesRecordPropertyNumber
	| IroncladListObligationInstancesRecordPropertyBoolean
	| IroncladListObligationInstancesRecordPropertyDate
	| IroncladListObligationInstancesRecordPropertyDuration
	| IroncladListObligationInstancesRecordPropertyEmail
	| IroncladListObligationInstancesRecordPropertyMonetaryAmount
	| IroncladListObligationInstancesRecordPropertyClause
	| IroncladListObligationInstancesRecordPropertyPlaybookClause
	| IroncladListObligationInstancesRecordPropertyAddress
	| IroncladListObligationInstancesRecordPropertyArray
	| IroncladListObligationInstancesRecordPropertyReference;

/** The access a grant gives: `view` to read the record, `edit` to read and change it. */
export type IroncladListRecordGroupGrantsRecordAccessLevel = string;

/** A group with direct access to the record. */
export type IroncladListRecordGroupGrantsRecordGroupAccess = {
	/** The Ironclad ID of the group. */
	id?: string | null;
	/** The group's name. `null` if the group was deleted. Its access stays on the record until you remove it. */
	name?: string | null;
	accessLevel?: IroncladListRecordGroupGrantsRecordAccessLevel | null;
};

/** The access a grant gives: `view` to read the record, `edit` to read and change it. */
export type IroncladListRecordUserGrantsRecordAccessLevel = string;

/** A user with direct access to the record. */
export type IroncladListRecordUserGrantsRecordUserAccess = {
	/** The Ironclad ID of the user. */
	id?: string | null;
	/** The person's email address. `null` if they have left your company. Their access stays on the record until you remove it. */
	email?: string | null;
	accessLevel?: IroncladListRecordUserGrantsRecordAccessLevel | null;
};

/** A custom clause language position */
export type IroncladReplaceARecordClauseLanguagePositionCustom = {
	/** The source type of the custom clause */
	type?: string | null;
};

/** A playbook clause language position */
export type IroncladReplaceARecordClauseLanguagePositionPlaybook = {
	/** The source type of the playbook clause */
	type?: string | null;
	/** The name of the playbook clause */
	name?: string | null;
	/** Whether the playbook clause is the preferred language */
	preferred?: boolean | null;
};

/** The entity properties associated with the entity */
export type IroncladReplaceARecordEntityProperties = Record<
	string,
	IroncladReplaceARecordEntityPropertyType
>;

export type IroncladReplaceARecordEntityPropertyType =
	| IroncladReplaceARecordRecordPropertyString
	| IroncladReplaceARecordRecordPropertyNumber
	| IroncladReplaceARecordRecordPropertyBoolean
	| IroncladReplaceARecordRecordPropertyDate
	| IroncladReplaceARecordRecordPropertyDuration
	| IroncladReplaceARecordRecordPropertyEmail
	| IroncladReplaceARecordRecordPropertyMonetaryAmount
	| IroncladReplaceARecordRecordPropertyAddress;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladReplaceARecordEntityReferenceValue = {
	/** The unique identifier of the referenced record */
	recordId?: string | null;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the referenced record */
	readableId?: string | null;
	attributes?: IroncladReplaceARecordEntityProperties | null;
};

/** Identifies the type of relationship this child record has with its parent (e.g. amendment) */
export type IroncladReplaceARecordLinkType = string;

export type IroncladReplaceARecordRecordModel = {
	/** The unique identifier of the record */
	id?: string | null;
	/** The unique Ironclad identifier of the record */
	ironcladId?: string | null;
	/** The record type id. The same id is returned as `recordType` by the Workflows API, so records and workflows can be matched on record type. */
	type?: string | null;
	/** The human-readable label for the record type (`type`), for example "Consulting Agreement". Omitted when the record type has no display label; it is never returned as an empty string. */
	typeDisplayName?: string | null;
	/** The name of the record */
	name?: string | null;
	/** The date (ISO8601 format) the record was last updated */
	lastUpdated?: string | null;
	properties?: IroncladReplaceARecordRecordProperties | null;
	/** The attachments associated with the record keyed by the attachment key */
	attachments?: Record<
		string,
		{
			/** The name of the attachment */
			filename?: string | null;
			/** The content type of the attachment */
			contentType?: string | null;
			/** The URL to download the attachment via the public API */
			href?: string | null;
			/** The SHA-256 hash of the attachment's contents, as a hex string. Use this to detect whether an attachment changed without downloading it. */
			fileHash?: string | null;
			/** The algorithm used to compute `fileHash`. */
			hashAlgorithm?: string | null;
		}
	> | null;
	/** The unique identifiers for the linked records */
	links?: Array<{
		/** The unique identifier of the linked record */
		recordId?: string | null;
	}> | null;
	/** The unique identifier of the parent record */
	parentId?: string | null;
	parentLinkType?: IroncladReplaceARecordLinkType | null;
	/** The unique identifiers of the child records */
	childIds?: Array<string> | null;
	/** A record or contract status indicates whether a contract is active or inactive in addition to a sub-status calculated based on the contract's lifecycle data such as the effective date, expiration date, and auto-renewal type etc. For a detailed description of contract statuses reference this… */
	contractStatus?: {
		/** Base status of a contract. */
		status?: string | null;
		/** A detailed sub-status of a contract calculated based on the lifecycle properties. */
		enhancedStatus?: string | null;
		/** Duration remaining for the current status. */
		remainingDuration?: string | null;
		/** Date when the current contract status went into effect. */
		eventDate?: string | null;
		/** Human readable message regarding the contract status. */
		message?: string | null;
	} | null;
	/** The origin of how the record was created */
	source?:
		| (
				| IroncladReplaceARecordSourcedFromWorkflow
				| IroncladReplaceARecordSourcedFromImportProject
				| IroncladReplaceARecordSourcedFromSingleImport
				| IroncladReplaceARecordSourcedFromClickwrap
				| IroncladReplaceARecordSourcedFromConnector
				| IroncladReplaceARecordSourcedFromIntegration
				| IroncladReplaceARecordSourcedFromContract
				| IroncladReplaceARecordSourcedFromMetadataImport
				| IroncladReplaceARecordSourcedFromAiChat
				| IroncladReplaceARecordSourcedFromAiExtraction
		  )
		| null;
	/** The unique identifiers of amendment records that amend this record */
	amendments?: Array<string> | null;
};

/** The record properties associated with the record */
export type IroncladReplaceARecordRecordProperties = Record<
	string,
	IroncladReplaceARecordRecordPropertyType
>;

/** An address-type record property */
export type IroncladReplaceARecordRecordPropertyAddress = {
	/** The data type of the property */
	type?: string | null;
	/** The address */
	value?: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Locality (City, Town, etc) */
		locality?: string | null;
		/** Country */
		country?: string | null;
		/** Region (State, Province, etc) */
		region?: string | null;
		/** Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Original Locality (City, Town, etc) */
		locality?: string | null;
		/** Original Country */
		country?: string | null;
		/** Original Region (State, Province, etc) */
		region?: string | null;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
};

/** An array-type record property */
export type IroncladReplaceARecordRecordPropertyArray = {
	/** The data type of the property */
	type?: string | null;
	value?: Array<
		| string
		| {
				recordId?: string | null;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string | null;
				namedTypeIds?: Array<string> | null;
				readableId?: string | null;
				attributes?: Record<string, IroncladJsonValue> | null;
		  }
	> | null;
};

/** A true/false boolean-type record property */
export type IroncladReplaceARecordRecordPropertyBoolean = {
	/** The data type of the property */
	type?: string | null;
	/** The boolean value of the property */
	value?: boolean | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean | null;
};

/** A clause-type record property */
export type IroncladReplaceARecordRecordPropertyClause = {
	/** The data type of the property */
	type?: string | null;
	/** The clause value of the property */
	value?: {
		/** The source of the clause property */
		source?: string | null;
		/** The string key denoting which type of clause used */
		clauseType?: string | null;
		/** The actual paragraph text used */
		clauseText?: string | null;
		/** The unique identifier of the document that contains the clause */
		documentId?: string | null;
		/** The position of the clause in the document */
		languagePosition?:
			| (
					| IroncladReplaceARecordClauseLanguagePositionCustom
					| IroncladReplaceARecordClauseLanguagePositionPlaybook
			  )
			| null;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset?: number | null;
			/** The position in the document where the clause ends */
			endOffset?: number | null;
			/** The bounding polygon of the clause in the document */
			boundingPoly?: Array<{
				/** The x coordinate of the bounding polygon */
				x?: number | null;
				/** The y coordinate of the bounding polygon */
				y?: number | null;
			}> | null;
			/** The page number of the clause in the document */
			pageNumber?: number | null;
		} | null;
	} | null;
};

/** A date-type record property */
export type IroncladReplaceARecordRecordPropertyDate = {
	/** The data type of the property */
	type?: string | null;
	/** The date value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A duration-type record property */
export type IroncladReplaceARecordRecordPropertyDuration = {
	/** The data type of the property */
	type?: string | null;
	/** The duration value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** An email-type record property */
export type IroncladReplaceARecordRecordPropertyEmail = {
	/** The data type of the property */
	type?: string | null;
	/** The email value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A monetary amount-type record property */
export type IroncladReplaceARecordRecordPropertyMonetaryAmount = {
	/** The data type of the property */
	type?: string | null;
	/** The monetary amount value of the property */
	value?: {
		/** The currency of the monetary value in ISO 4217 format */
		currency?: string | null;
		/** The amount of the monetary value */
		amount?: number | null;
	} | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency?: string | null;
		/** The original amount of the monetary value */
		amount?: number | null;
	} | null;
};

/** A number-type record property */
export type IroncladReplaceARecordRecordPropertyNumber = {
	/** The data type of the property */
	type?: string | null;
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value?: number | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number | null;
};

/** A playbook-based clause-type record property */
export type IroncladReplaceARecordRecordPropertyPlaybookClause = {
	/** The data type of the property */
	type?: string | null;
	/** The playbook clause name */
	value?: string | null;
};

/** A reference-type record property that points to another record */
export type IroncladReplaceARecordRecordPropertyReference = {
	/** The data type of the property */
	type?: string | null;
	value?: IroncladReplaceARecordEntityReferenceValue | null;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId?: string | null;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string | null;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string> | null;
		/** The unique identifier of the original referenced record */
		readableId?: string | null;
		attributes?: IroncladReplaceARecordEntityProperties | null;
	} | null;
};

/** A text-type record property */
export type IroncladReplaceARecordRecordPropertyString = {
	/** The data type of the property */
	type?: string | null;
	/** The string value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

export type IroncladReplaceARecordRecordPropertyType =
	| IroncladReplaceARecordRecordPropertyString
	| IroncladReplaceARecordRecordPropertyNumber
	| IroncladReplaceARecordRecordPropertyBoolean
	| IroncladReplaceARecordRecordPropertyDate
	| IroncladReplaceARecordRecordPropertyDuration
	| IroncladReplaceARecordRecordPropertyEmail
	| IroncladReplaceARecordRecordPropertyMonetaryAmount
	| IroncladReplaceARecordRecordPropertyClause
	| IroncladReplaceARecordRecordPropertyPlaybookClause
	| IroncladReplaceARecordRecordPropertyAddress
	| IroncladReplaceARecordRecordPropertyArray
	| IroncladReplaceARecordRecordPropertyReference;

/** Record created from an AI chat */
export type IroncladReplaceARecordSourcedFromAiChat = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the AI chat that created the record */
	chatId?: string | null;
};

/** Entity created by AI entity extraction from a contract */
export type IroncladReplaceARecordSourcedFromAiExtraction = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the bulk extraction run that created the record */
	bulkRunId?: string | null;
};

/** Record created from a clickwrap agreement */
export type IroncladReplaceARecordSourcedFromClickwrap = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the clickwrap agreement that created the record */
	clickwrapId?: string | null;
};

/** Record created from a connector integration */
export type IroncladReplaceARecordSourcedFromConnector = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the connector integration that created the record */
	connectorId?: string | null;
};

/** Record created from a contract (typically an obligation) */
export type IroncladReplaceARecordSourcedFromContract = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the contract that created the record */
	contractId?: string | null;
};

/** Record created from an import project */
export type IroncladReplaceARecordSourcedFromImportProject = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the import project that created the record */
	importId?: string | null;
};

/** Record created from an integration */
export type IroncladReplaceARecordSourcedFromIntegration = {
	/** The source type of the record */
	type?: string | null;
	/** The name of the integration that created the record */
	integrationName?: string | null;
};

/** Record created from a metadata import */
export type IroncladReplaceARecordSourcedFromMetadataImport = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the metadata import that created the record */
	metadataImportId?: string | null;
};

/** Record created from a single import */
export type IroncladReplaceARecordSourcedFromSingleImport = {
	/** The source type of the record */
	type?: string | null;
};

/** Record created from an Ironclad workflow */
export type IroncladReplaceARecordSourcedFromWorkflow = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the workflow that created the record. While that workflow is active or paused, it overwrites changes made to the record. See [Workflows and Records](https://developer.ironcladapp.com/docs/workflows-and-records). */
	workflowId?: string | null;
};

/** A custom clause language position */
export type IroncladRetrieveARecordClauseLanguagePositionCustom = {
	/** The source type of the custom clause */
	type?: string | null;
};

/** A playbook clause language position */
export type IroncladRetrieveARecordClauseLanguagePositionPlaybook = {
	/** The source type of the playbook clause */
	type?: string | null;
	/** The name of the playbook clause */
	name?: string | null;
	/** Whether the playbook clause is the preferred language */
	preferred?: boolean | null;
};

/** The entity properties associated with the entity */
export type IroncladRetrieveARecordEntityProperties = Record<
	string,
	IroncladRetrieveARecordEntityPropertyType
>;

export type IroncladRetrieveARecordEntityPropertyType =
	| IroncladRetrieveARecordRecordPropertyString
	| IroncladRetrieveARecordRecordPropertyNumber
	| IroncladRetrieveARecordRecordPropertyBoolean
	| IroncladRetrieveARecordRecordPropertyDate
	| IroncladRetrieveARecordRecordPropertyDuration
	| IroncladRetrieveARecordRecordPropertyEmail
	| IroncladRetrieveARecordRecordPropertyMonetaryAmount
	| IroncladRetrieveARecordRecordPropertyAddress;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladRetrieveARecordEntityReferenceValue = {
	/** The unique identifier of the referenced record */
	recordId?: string | null;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the referenced record */
	readableId?: string | null;
	attributes?: IroncladRetrieveARecordEntityProperties | null;
};

/** Identifies the type of relationship this child record has with its parent (e.g. amendment) */
export type IroncladRetrieveARecordLinkType = string;

export type IroncladRetrieveARecordRecordModel = {
	/** The unique identifier of the record */
	id?: string | null;
	/** The unique Ironclad identifier of the record */
	ironcladId?: string | null;
	/** The record type id. The same id is returned as `recordType` by the Workflows API, so records and workflows can be matched on record type. */
	type?: string | null;
	/** The human-readable label for the record type (`type`), for example "Consulting Agreement". Omitted when the record type has no display label; it is never returned as an empty string. */
	typeDisplayName?: string | null;
	/** The name of the record */
	name?: string | null;
	/** The date (ISO8601 format) the record was last updated */
	lastUpdated?: string | null;
	properties?: IroncladRetrieveARecordRecordProperties | null;
	/** The attachments associated with the record keyed by the attachment key */
	attachments?: Record<
		string,
		{
			/** The name of the attachment */
			filename?: string | null;
			/** The content type of the attachment */
			contentType?: string | null;
			/** The URL to download the attachment via the public API */
			href?: string | null;
			/** The SHA-256 hash of the attachment's contents, as a hex string. Use this to detect whether an attachment changed without downloading it. */
			fileHash?: string | null;
			/** The algorithm used to compute `fileHash`. */
			hashAlgorithm?: string | null;
		}
	> | null;
	/** The unique identifiers for the linked records */
	links?: Array<{
		/** The unique identifier of the linked record */
		recordId?: string | null;
	}> | null;
	/** The unique identifier of the parent record */
	parentId?: string | null;
	parentLinkType?: IroncladRetrieveARecordLinkType | null;
	/** The unique identifiers of the child records */
	childIds?: Array<string> | null;
	/** A record or contract status indicates whether a contract is active or inactive in addition to a sub-status calculated based on the contract's lifecycle data such as the effective date, expiration date, and auto-renewal type etc. For a detailed description of contract statuses reference this… */
	contractStatus?: {
		/** Base status of a contract. */
		status?: string | null;
		/** A detailed sub-status of a contract calculated based on the lifecycle properties. */
		enhancedStatus?: string | null;
		/** Duration remaining for the current status. */
		remainingDuration?: string | null;
		/** Date when the current contract status went into effect. */
		eventDate?: string | null;
		/** Human readable message regarding the contract status. */
		message?: string | null;
	} | null;
	/** The origin of how the record was created */
	source?:
		| (
				| IroncladRetrieveARecordSourcedFromWorkflow
				| IroncladRetrieveARecordSourcedFromImportProject
				| IroncladRetrieveARecordSourcedFromSingleImport
				| IroncladRetrieveARecordSourcedFromClickwrap
				| IroncladRetrieveARecordSourcedFromConnector
				| IroncladRetrieveARecordSourcedFromIntegration
				| IroncladRetrieveARecordSourcedFromContract
				| IroncladRetrieveARecordSourcedFromMetadataImport
				| IroncladRetrieveARecordSourcedFromAiChat
				| IroncladRetrieveARecordSourcedFromAiExtraction
		  )
		| null;
	/** The unique identifiers of amendment records that amend this record */
	amendments?: Array<string> | null;
};

/** The record properties associated with the record */
export type IroncladRetrieveARecordRecordProperties = Record<
	string,
	IroncladRetrieveARecordRecordPropertyType
>;

/** An address-type record property */
export type IroncladRetrieveARecordRecordPropertyAddress = {
	/** The data type of the property */
	type?: string | null;
	/** The address */
	value?: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Locality (City, Town, etc) */
		locality?: string | null;
		/** Country */
		country?: string | null;
		/** Region (State, Province, etc) */
		region?: string | null;
		/** Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Original Locality (City, Town, etc) */
		locality?: string | null;
		/** Original Country */
		country?: string | null;
		/** Original Region (State, Province, etc) */
		region?: string | null;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
};

/** An array-type record property */
export type IroncladRetrieveARecordRecordPropertyArray = {
	/** The data type of the property */
	type?: string | null;
	value?: Array<
		| string
		| {
				recordId?: string | null;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string | null;
				namedTypeIds?: Array<string> | null;
				readableId?: string | null;
				attributes?: Record<string, IroncladJsonValue> | null;
		  }
	> | null;
};

/** A true/false boolean-type record property */
export type IroncladRetrieveARecordRecordPropertyBoolean = {
	/** The data type of the property */
	type?: string | null;
	/** The boolean value of the property */
	value?: boolean | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean | null;
};

/** A clause-type record property */
export type IroncladRetrieveARecordRecordPropertyClause = {
	/** The data type of the property */
	type?: string | null;
	/** The clause value of the property */
	value?: {
		/** The source of the clause property */
		source?: string | null;
		/** The string key denoting which type of clause used */
		clauseType?: string | null;
		/** The actual paragraph text used */
		clauseText?: string | null;
		/** The unique identifier of the document that contains the clause */
		documentId?: string | null;
		/** The position of the clause in the document */
		languagePosition?:
			| (
					| IroncladRetrieveARecordClauseLanguagePositionCustom
					| IroncladRetrieveARecordClauseLanguagePositionPlaybook
			  )
			| null;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset?: number | null;
			/** The position in the document where the clause ends */
			endOffset?: number | null;
			/** The bounding polygon of the clause in the document */
			boundingPoly?: Array<{
				/** The x coordinate of the bounding polygon */
				x?: number | null;
				/** The y coordinate of the bounding polygon */
				y?: number | null;
			}> | null;
			/** The page number of the clause in the document */
			pageNumber?: number | null;
		} | null;
	} | null;
};

/** A date-type record property */
export type IroncladRetrieveARecordRecordPropertyDate = {
	/** The data type of the property */
	type?: string | null;
	/** The date value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A duration-type record property */
export type IroncladRetrieveARecordRecordPropertyDuration = {
	/** The data type of the property */
	type?: string | null;
	/** The duration value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** An email-type record property */
export type IroncladRetrieveARecordRecordPropertyEmail = {
	/** The data type of the property */
	type?: string | null;
	/** The email value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A monetary amount-type record property */
export type IroncladRetrieveARecordRecordPropertyMonetaryAmount = {
	/** The data type of the property */
	type?: string | null;
	/** The monetary amount value of the property */
	value?: {
		/** The currency of the monetary value in ISO 4217 format */
		currency?: string | null;
		/** The amount of the monetary value */
		amount?: number | null;
	} | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency?: string | null;
		/** The original amount of the monetary value */
		amount?: number | null;
	} | null;
};

/** A number-type record property */
export type IroncladRetrieveARecordRecordPropertyNumber = {
	/** The data type of the property */
	type?: string | null;
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value?: number | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number | null;
};

/** A playbook-based clause-type record property */
export type IroncladRetrieveARecordRecordPropertyPlaybookClause = {
	/** The data type of the property */
	type?: string | null;
	/** The playbook clause name */
	value?: string | null;
};

/** A reference-type record property that points to another record */
export type IroncladRetrieveARecordRecordPropertyReference = {
	/** The data type of the property */
	type?: string | null;
	value?: IroncladRetrieveARecordEntityReferenceValue | null;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId?: string | null;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string | null;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string> | null;
		/** The unique identifier of the original referenced record */
		readableId?: string | null;
		attributes?: IroncladRetrieveARecordEntityProperties | null;
	} | null;
};

/** A text-type record property */
export type IroncladRetrieveARecordRecordPropertyString = {
	/** The data type of the property */
	type?: string | null;
	/** The string value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

export type IroncladRetrieveARecordRecordPropertyType =
	| IroncladRetrieveARecordRecordPropertyString
	| IroncladRetrieveARecordRecordPropertyNumber
	| IroncladRetrieveARecordRecordPropertyBoolean
	| IroncladRetrieveARecordRecordPropertyDate
	| IroncladRetrieveARecordRecordPropertyDuration
	| IroncladRetrieveARecordRecordPropertyEmail
	| IroncladRetrieveARecordRecordPropertyMonetaryAmount
	| IroncladRetrieveARecordRecordPropertyClause
	| IroncladRetrieveARecordRecordPropertyPlaybookClause
	| IroncladRetrieveARecordRecordPropertyAddress
	| IroncladRetrieveARecordRecordPropertyArray
	| IroncladRetrieveARecordRecordPropertyReference;

/** Record created from an AI chat */
export type IroncladRetrieveARecordSourcedFromAiChat = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the AI chat that created the record */
	chatId?: string | null;
};

/** Entity created by AI entity extraction from a contract */
export type IroncladRetrieveARecordSourcedFromAiExtraction = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the bulk extraction run that created the record */
	bulkRunId?: string | null;
};

/** Record created from a clickwrap agreement */
export type IroncladRetrieveARecordSourcedFromClickwrap = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the clickwrap agreement that created the record */
	clickwrapId?: string | null;
};

/** Record created from a connector integration */
export type IroncladRetrieveARecordSourcedFromConnector = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the connector integration that created the record */
	connectorId?: string | null;
};

/** Record created from a contract (typically an obligation) */
export type IroncladRetrieveARecordSourcedFromContract = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the contract that created the record */
	contractId?: string | null;
};

/** Record created from an import project */
export type IroncladRetrieveARecordSourcedFromImportProject = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the import project that created the record */
	importId?: string | null;
};

/** Record created from an integration */
export type IroncladRetrieveARecordSourcedFromIntegration = {
	/** The source type of the record */
	type?: string | null;
	/** The name of the integration that created the record */
	integrationName?: string | null;
};

/** Record created from a metadata import */
export type IroncladRetrieveARecordSourcedFromMetadataImport = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the metadata import that created the record */
	metadataImportId?: string | null;
};

/** Record created from a single import */
export type IroncladRetrieveARecordSourcedFromSingleImport = {
	/** The source type of the record */
	type?: string | null;
};

/** Record created from an Ironclad workflow */
export type IroncladRetrieveARecordSourcedFromWorkflow = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the workflow that created the record. While that workflow is active or paused, it overwrites changes made to the record. See [Workflows and Records](https://developer.ironcladapp.com/docs/workflows-and-records). */
	workflowId?: string | null;
};

/** How event payloads are framed. `single` sends one event object per POST; `batched` delivers events as a JSON array, each element carrying an `eventId` to deduplicate on, and is required for `contract_updated`. Subscriptions without a delivery mode behave as `single`. */
export type IroncladRetrieveAWebhookWebhookDeliveryMode = string;

/** Events that can be subscribed to using a webhook. */
export type IroncladRetrieveAWebhookWebhookEvent = string;

/** Per-subscription filtering for `contract_updated`. A contract change is delivered when its record type is one of `recordTypeIds` AND its workflow stage is one of `stages`. Required when `events` includes `contract_updated`. */
export type IroncladRetrieveAWebhookWebhookFilters = {
	/** Record type ids to deliver changes for (at least one required). */
	recordTypeIds?: Array<string> | null;
	/** Workflow stages to deliver changes for (at least one required). Matched against the record's stage when the change is processed, so stages can repeat or be skipped. `imported` matches records with no workflow. */
	stages?: Array<string> | null;
};

/** Webhook object describing the subscribed events and target URL to be called. */
export type IroncladRetrieveAWebhookWebhookModel = {
	/** Unique ID of the webhook */
	id?: string | null;
	/** Array of events to which webhook is subscribed to. */
	events?: Array<IroncladRetrieveAWebhookWebhookEvent> | null;
	/** Target URL to which the webhook is called. */
	targetURL?: string | null;
	/** Human-readable name of the webhook. Defaults to the target URL when not provided. */
	name?: string | null;
	/** Optional human-readable description of the webhook. */
	description?: string | null;
	/** Unique ID of the Ironclad company instance to which the webhook belongs to. */
	companyId?: string | null;
	/** The status of the webhook. If the status is `disabled`, the webhook will not be triggered. */
	status?: string | null;
	/** The timestamp of the most recent status change in ISO 8601 format. */
	statusLastUpdatedAt?: string | null;
	/** The user or system ID that made the most recent status change. */
	statusLastUpdatedBy?: string | null;
	/** The number of consecutive failed deliveries of the webhook. After a certain number of consecutive failures over a certain period of time, the webhook will be disabled. See [more](https://developer.ironcladapp.com/reference/webhook-deactivation). */
	consecutiveFailureCount?: number | null;
	/** The timestamp of the first consecutive failure of the webhook in ISO 8601 format. */
	firstConsecutiveFailure?: string | null;
	/** The timestamp the webhook was created, in ISO 8601 format. */
	createdAt?: string | null;
	/** The timestamp the webhook was most recently updated, in ISO 8601 format. */
	updatedAt?: string | null;
	/** The user or system ID that made the most recent update. */
	updatedBy?: string | null;
	filters?: IroncladRetrieveAWebhookWebhookFilters | null;
	payload?: IroncladRetrieveAWebhookWebhookPayloadOptions | null;
	deliveryMode?: IroncladRetrieveAWebhookWebhookDeliveryMode | null;
};

/** Payload shaping for `contract_updated`, separate from filtering. */
export type IroncladRetrieveAWebhookWebhookPayloadOptions = {
	/** Allow-list of property keys whose current values are projected into the event payload. Maximum 20 keys. */
	includeProperties?: Array<string> | null;
};

/** A child record schema attribute. The referenced record must not already have a parent. */
export type IroncladRetrieveAWorkflowSchemaWorkflowSchemasChildRecordAttribute =
	{
		type?: string | null;
		displayName?: string | null;
		required?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseRequiredField | null;
		/** Reserved for record property metadata. Currently returned as { properties: { type: 'object', displayName: 'properties', schema: {} } }. */
		schema?: Record<string, IroncladJsonValue> | null;
	};

/** A linked record schema attribute. */
export type IroncladRetrieveAWorkflowSchemaWorkflowSchemasLinkedRecordAttribute =
	{
		type?: string | null;
		displayName?: string | null;
		required?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseRequiredField | null;
		/** Reserved for record property metadata. Currently returned as { properties: { type: 'object', displayName: 'properties', schema: {} } }. */
		schema?: Record<string, IroncladJsonValue> | null;
	};

/** A parent record schema attribute. */
export type IroncladRetrieveAWorkflowSchemaWorkflowSchemasParentRecordAttribute =
	{
		type?: string | null;
		displayName?: string | null;
		required?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseRequiredField | null;
		/** Reserved for record property metadata. Currently returned as { properties: { type: 'object', displayName: 'properties', schema: {} } }. */
		schema?: Record<string, IroncladJsonValue> | null;
	};

/** Defines the available default value for a field. In the case of multiple instances of the same property, the last evaluated default will be used. */
export type IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseDefaultField =
	| string
	| boolean
	| number
	| Record<string, IroncladJsonValue>
	| Array<
			Record<
				string,
				string | number | boolean | Record<string, IroncladJsonValue>
			>
	  >;

/** Defines the options for a field, including dropdown choices and whether free text input is allowed. */
export type IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseOptionsField =
	{
		/** An array of choices for dropdowns or multiple-choice questions. Each item represents a valid option. If there are multiple instances of the same property, the options will be combined. */
		values?: Array<string> | null;
		/** Indicates if a free text input is allowed in addition to the dropdown choices. */
		freeTextAllowed?: boolean | null;
	};

/** Indicates whether the field is required. Possible values are 'always', 'never', or 'conditional'. Conditional properties are either gated by a condition on the workflow template, or appear multiple times in the workflow and are only sometimes required. */
export type IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseRequiredField =
	string;

/** The author of an activity feed item */
export type IroncladRetrieveAWorkflowActivityFeedAuthor =
	| IroncladRetrieveAWorkflowInternalActivityFeedAuthor
	| IroncladRetrieveAWorkflowExternalActivityFeedAuthor
	| IroncladRetrieveAWorkflowIntegrationActivityFeedAuthor
	| IroncladRetrieveAWorkflowSystemActivityFeedAuthor;

export type IroncladRetrieveAWorkflowAttributeNumberModel = number;

export type IroncladRetrieveAWorkflowAttributeStringModel = string;

/** A child record attribute value. Contains the record ID and readable ID of the child record. */
export type IroncladRetrieveAWorkflowChildRecordAttributeModel = {
	/** The UUID of the child record */
	recordId?: string | null;
	/** The human-readable ID of the child record */
	readableId?: string | null;
};

/** An external author of an activity feed item (typically a counterparty) */
export type IroncladRetrieveAWorkflowExternalActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The company name of the author */
	companyName?: string | null;
	/** The display name of the author */
	displayName?: string | null;
	/** The email of the author */
	email?: string | null;
};

/** An integration author of an activity feed item */
export type IroncladRetrieveAWorkflowIntegrationActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The display name of the integration */
	displayName?: string | null;
};

/** An internal author of an activity feed item */
export type IroncladRetrieveAWorkflowInternalActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The company name of the author */
	companyName?: string | null;
	/** The display name of the author */
	displayName?: string | null;
	/** The email of the author */
	email?: string | null;
	/** The user ID of the author */
	userId?: string | null;
};

/** A linked record attribute value. Contains the record ID and readable ID of the linked record. */
export type IroncladRetrieveAWorkflowLinkedRecordAttributeModel = {
	/** The UUID of the linked record */
	recordId?: string | null;
	/** The human-readable ID of the linked record */
	readableId?: string | null;
};

/** A parent record attribute value. Contains the record ID and readable ID of the parent record. */
export type IroncladRetrieveAWorkflowParentRecordAttributeModel = {
	/** The UUID of the parent record */
	recordId?: string | null;
	/** The human-readable ID of the parent record */
	readableId?: string | null;
};

/** A system author of an activity feed item */
export type IroncladRetrieveAWorkflowSystemActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The display name of the system */
	displayName?: string | null;
};

export type IroncladRetrieveAWorkflowWorkflowDocumentModel = {
	/** The version ID of the document's latest version */
	version?: string | null;
	/** The latest version number of the document */
	versionNumber?: number | null;
	/** The name of the document with the extension */
	filename?: string | null;
	/** The unique key associated with the document */
	key?: string | null;
	/** The URL to download the document omitting the base URL */
	download?: string | null;
	/** The timestamp and author of the last modification to the document */
	lastModified?: {
		/** The timestamp of the last modification to the document (ISO 8601 format) */
		timestamp?: string | null;
		/** The author of the last modification to the document */
		author?: IroncladRetrieveAWorkflowActivityFeedAuthor | null;
	} | null;
	/** A change-detection token for this document version. Compare it against the value you stored on your last sync of the same document to tell whether the contents changed. This is NOT a checksum of the bytes served by `download`: for zip-based formats (.docx, .xlsx) the hash covers the sorted… */
	fileHash?: string | null;
	/** The algorithm used to compute `fileHash`. */
	hashAlgorithm?: string | null;
};

/** The response from a successful workflow retrieval. */
export type IroncladRetrieveAWorkflowWorkflowResponseModel = {
	id?: string | null;
	ironcladId?: string | null;
	title?: string | null;
	template?: string | null;
	step?: string | null;
	schema?: {
		counterpartyName?: {
			type?: string | null;
			displayName?: string | null;
			/** The unique identifier for the property. */
			propertyKey?: string | null;
			/** Determines whether the property's value can be updated. */
			readOnly?: boolean | null;
		} | null;
		amount?: {
			type?: string | null;
			displayName?: string | null;
			/** The unique identifier for the property. */
			propertyKey?: string | null;
			/** Determines whether the property's value can be updated. */
			readOnly?: boolean | null;
		} | null;
		fee?: {
			type?: string | null;
			displayName?: string | null;
			/** The unique identifier for the property. */
			propertyKey?: string | null;
			/** Determines whether the property's value can be updated. */
			readOnly?: boolean | null;
		} | null;
		draft?: {
			type?: string | null;
			elementType?: {
				type?: string | null;
				displayName?: string | null;
			} | null;
		} | null;
		lineItems?: {
			type?: string | null;
			elementType?: {
				type?: string | null;
				displayName?: string | null;
				schema?: {
					childAttribute?: {
						type?: string | null;
						displayName?: IroncladRetrieveAWorkflowAttributeStringModel | null;
					} | null;
					anotherChildAttribute?: {
						type?: string | null;
						displayName?: IroncladRetrieveAWorkflowAttributeStringModel | null;
					} | null;
					numberAttribute?: {
						type?: string | null;
						number?: IroncladRetrieveAWorkflowAttributeNumberModel | null;
					} | null;
				} | null;
			} | null;
		} | null;
	} | null;
	attributes?: {
		counterpartyName?: string | null;
		amount?: number | null;
		fee?: {
			currency?: string | null;
			amount?: number | null;
		} | null;
		draft?: Array<IroncladRetrieveAWorkflowWorkflowDocumentModel> | null;
		localLinkedRecord?: IroncladRetrieveAWorkflowLinkedRecordAttributeModel | null;
		localParentRecord?: IroncladRetrieveAWorkflowParentRecordAttributeModel | null;
		localChildRecord?: IroncladRetrieveAWorkflowChildRecordAttributeModel | null;
	} | null;
	isCancelled?: boolean | null;
	isComplete?: boolean | null;
	status?: string | null;
	creator?: {
		id?: string | null;
		displayName?: string | null;
		email?: string | null;
		title?: string | null;
		username?: string | null;
		metadata?: Record<string, IroncladJsonValue> | null;
	} | null;
	created?: string | null;
	lastUpdated?: string | null;
	roles?: Array<{
		id?: string | null;
		displayName?: string | null;
		assignees?: Array<{
			userName?: string | null;
			userId?: string | null;
			email?: string | null;
		}> | null;
	}> | null;
	approvals?: IroncladRetrieveAWorkflowWorkflowStateModel | null;
	signatures?: IroncladRetrieveAWorkflowWorkflowStateModel | null;
	/** IDs of the records this workflow created. Set once the workflow reaches its Archive step, so it may be missing before then. See [Workflows and Records](https://developer.ironcladapp.com/docs/workflows-and-records). */
	recordIds?: Array<string> | null;
	/** The record type id this workflow resolves to. The same id is returned as `type` by the Records API, so workflows and records can be matched on record type. Should be present for all workflows launched via Workflow Designer. */
	recordType?: string | null;
	/** The human-readable display label for the resolved record type (`recordType`). Optional; omitted when `recordType` is omitted. */
	recordTypeDisplayName?: string | null;
	isRevertibleToReview?: boolean | null;
};

export type IroncladRetrieveAWorkflowWorkflowStateModel =
	| {
			state?: string | null;
	  }
	| {
			state?: string | null;
			url?: string | null;
	  }
	| {
			state?: string | null;
			message?: string | null;
	  };

/** A custom clause language position */
export type IroncladRetrieveAnEntityClauseLanguagePositionCustom = {
	/** The source type of the custom clause */
	type?: string | null;
};

/** A playbook clause language position */
export type IroncladRetrieveAnEntityClauseLanguagePositionPlaybook = {
	/** The source type of the playbook clause */
	type?: string | null;
	/** The name of the playbook clause */
	name?: string | null;
	/** Whether the playbook clause is the preferred language */
	preferred?: boolean | null;
};

export type IroncladRetrieveAnEntityEntityModel = {
	/** The unique identifier of the entity */
	id?: string | null;
	/** The unique Ironclad identifier of the entity */
	ironcladId?: string | null;
	/** The name of the entity */
	name?: string | null;
	/** The status of the entity */
	status?: string | null;
	/** The last updated date of the entity */
	lastUpdated?: string | null;
	properties?: IroncladRetrieveAnEntityRecordProperties | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the parent entity */
	parentId?: string | null;
};

/** The entity properties associated with the entity */
export type IroncladRetrieveAnEntityEntityProperties = Record<
	string,
	IroncladRetrieveAnEntityEntityPropertyType
>;

export type IroncladRetrieveAnEntityEntityPropertyType =
	| IroncladRetrieveAnEntityRecordPropertyString
	| IroncladRetrieveAnEntityRecordPropertyNumber
	| IroncladRetrieveAnEntityRecordPropertyBoolean
	| IroncladRetrieveAnEntityRecordPropertyDate
	| IroncladRetrieveAnEntityRecordPropertyDuration
	| IroncladRetrieveAnEntityRecordPropertyEmail
	| IroncladRetrieveAnEntityRecordPropertyMonetaryAmount
	| IroncladRetrieveAnEntityRecordPropertyAddress;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladRetrieveAnEntityEntityReferenceValue = {
	/** The unique identifier of the referenced record */
	recordId?: string | null;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the referenced record */
	readableId?: string | null;
	attributes?: IroncladRetrieveAnEntityEntityProperties | null;
};

/** The record properties associated with the record */
export type IroncladRetrieveAnEntityRecordProperties = Record<
	string,
	IroncladRetrieveAnEntityRecordPropertyType
>;

/** An address-type record property */
export type IroncladRetrieveAnEntityRecordPropertyAddress = {
	/** The data type of the property */
	type?: string | null;
	/** The address */
	value?: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Locality (City, Town, etc) */
		locality?: string | null;
		/** Country */
		country?: string | null;
		/** Region (State, Province, etc) */
		region?: string | null;
		/** Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Original Locality (City, Town, etc) */
		locality?: string | null;
		/** Original Country */
		country?: string | null;
		/** Original Region (State, Province, etc) */
		region?: string | null;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
};

/** An array-type record property */
export type IroncladRetrieveAnEntityRecordPropertyArray = {
	/** The data type of the property */
	type?: string | null;
	value?: Array<
		| string
		| {
				recordId?: string | null;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string | null;
				namedTypeIds?: Array<string> | null;
				readableId?: string | null;
				attributes?: Record<string, IroncladJsonValue> | null;
		  }
	> | null;
};

/** A true/false boolean-type record property */
export type IroncladRetrieveAnEntityRecordPropertyBoolean = {
	/** The data type of the property */
	type?: string | null;
	/** The boolean value of the property */
	value?: boolean | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean | null;
};

/** A clause-type record property */
export type IroncladRetrieveAnEntityRecordPropertyClause = {
	/** The data type of the property */
	type?: string | null;
	/** The clause value of the property */
	value?: {
		/** The source of the clause property */
		source?: string | null;
		/** The string key denoting which type of clause used */
		clauseType?: string | null;
		/** The actual paragraph text used */
		clauseText?: string | null;
		/** The unique identifier of the document that contains the clause */
		documentId?: string | null;
		/** The position of the clause in the document */
		languagePosition?:
			| (
					| IroncladRetrieveAnEntityClauseLanguagePositionCustom
					| IroncladRetrieveAnEntityClauseLanguagePositionPlaybook
			  )
			| null;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset?: number | null;
			/** The position in the document where the clause ends */
			endOffset?: number | null;
			/** The bounding polygon of the clause in the document */
			boundingPoly?: Array<{
				/** The x coordinate of the bounding polygon */
				x?: number | null;
				/** The y coordinate of the bounding polygon */
				y?: number | null;
			}> | null;
			/** The page number of the clause in the document */
			pageNumber?: number | null;
		} | null;
	} | null;
};

/** A date-type record property */
export type IroncladRetrieveAnEntityRecordPropertyDate = {
	/** The data type of the property */
	type?: string | null;
	/** The date value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A duration-type record property */
export type IroncladRetrieveAnEntityRecordPropertyDuration = {
	/** The data type of the property */
	type?: string | null;
	/** The duration value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** An email-type record property */
export type IroncladRetrieveAnEntityRecordPropertyEmail = {
	/** The data type of the property */
	type?: string | null;
	/** The email value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A monetary amount-type record property */
export type IroncladRetrieveAnEntityRecordPropertyMonetaryAmount = {
	/** The data type of the property */
	type?: string | null;
	/** The monetary amount value of the property */
	value?: {
		/** The currency of the monetary value in ISO 4217 format */
		currency?: string | null;
		/** The amount of the monetary value */
		amount?: number | null;
	} | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency?: string | null;
		/** The original amount of the monetary value */
		amount?: number | null;
	} | null;
};

/** A number-type record property */
export type IroncladRetrieveAnEntityRecordPropertyNumber = {
	/** The data type of the property */
	type?: string | null;
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value?: number | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number | null;
};

/** A playbook-based clause-type record property */
export type IroncladRetrieveAnEntityRecordPropertyPlaybookClause = {
	/** The data type of the property */
	type?: string | null;
	/** The playbook clause name */
	value?: string | null;
};

/** A reference-type record property that points to another record */
export type IroncladRetrieveAnEntityRecordPropertyReference = {
	/** The data type of the property */
	type?: string | null;
	value?: IroncladRetrieveAnEntityEntityReferenceValue | null;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId?: string | null;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string | null;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string> | null;
		/** The unique identifier of the original referenced record */
		readableId?: string | null;
		attributes?: IroncladRetrieveAnEntityEntityProperties | null;
	} | null;
};

/** A text-type record property */
export type IroncladRetrieveAnEntityRecordPropertyString = {
	/** The data type of the property */
	type?: string | null;
	/** The string value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

export type IroncladRetrieveAnEntityRecordPropertyType =
	| IroncladRetrieveAnEntityRecordPropertyString
	| IroncladRetrieveAnEntityRecordPropertyNumber
	| IroncladRetrieveAnEntityRecordPropertyBoolean
	| IroncladRetrieveAnEntityRecordPropertyDate
	| IroncladRetrieveAnEntityRecordPropertyDuration
	| IroncladRetrieveAnEntityRecordPropertyEmail
	| IroncladRetrieveAnEntityRecordPropertyMonetaryAmount
	| IroncladRetrieveAnEntityRecordPropertyClause
	| IroncladRetrieveAnEntityRecordPropertyPlaybookClause
	| IroncladRetrieveAnEntityRecordPropertyAddress
	| IroncladRetrieveAnEntityRecordPropertyArray
	| IroncladRetrieveAnEntityRecordPropertyReference;

/** A custom clause language position */
export type IroncladRetrieveAnObligationClauseLanguagePositionCustom = {
	/** The source type of the custom clause */
	type?: string | null;
};

/** A playbook clause language position */
export type IroncladRetrieveAnObligationClauseLanguagePositionPlaybook = {
	/** The source type of the playbook clause */
	type?: string | null;
	/** The name of the playbook clause */
	name?: string | null;
	/** Whether the playbook clause is the preferred language */
	preferred?: boolean | null;
};

/** The entity properties associated with the entity */
export type IroncladRetrieveAnObligationEntityProperties = Record<
	string,
	IroncladRetrieveAnObligationEntityPropertyType
>;

export type IroncladRetrieveAnObligationEntityPropertyType =
	| IroncladRetrieveAnObligationRecordPropertyString
	| IroncladRetrieveAnObligationRecordPropertyNumber
	| IroncladRetrieveAnObligationRecordPropertyBoolean
	| IroncladRetrieveAnObligationRecordPropertyDate
	| IroncladRetrieveAnObligationRecordPropertyDuration
	| IroncladRetrieveAnObligationRecordPropertyEmail
	| IroncladRetrieveAnObligationRecordPropertyMonetaryAmount
	| IroncladRetrieveAnObligationRecordPropertyAddress;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladRetrieveAnObligationEntityReferenceValue = {
	/** The unique identifier of the referenced record */
	recordId?: string | null;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the referenced record */
	readableId?: string | null;
	attributes?: IroncladRetrieveAnObligationEntityProperties | null;
};

export type IroncladRetrieveAnObligationObligationModel = {
	/** The unique identifier of the obligation */
	id?: string | null;
	/** Readable Ironclad ID of the obligation */
	ironcladId?: string | null;
	/** The name of the obligation */
	name?: string | null;
	properties?: IroncladRetrieveAnObligationRecordProperties | null;
	/** The last updated date of the obligation */
	lastUpdated?: string | null;
	/** The unique identifiers of the types associated with the obligation. These IDs are tied with the Named Type of obligations, like 'Breach Notice', 'Compliance' and so on. */
	namedTypeIds?: Array<string> | null;
	/** The parent readable id of the obligation */
	parentReadableId?: string | null;
	/** The parent record name of the obligation */
	parentRecordName?: string | null;
	/** Whether the user-facing obligation is active. Occurrences inherit their source obligation's active state. Read-only and present when the obligation lifecycle feature is enabled. */
	isActive?: boolean | null;
	/** The status of the obligation. */
	status?: string | null;
	/** Human-readable description of the obligation. */
	description?: string | null;
	/** The due date of the obligation (yyyy-MM-dd). */
	dueDate?: string | null;
	/** The ID of the user assigned to the obligation. */
	assigneeUserId?: string | null;
	/** The ISO 8601 timestamp at which the obligation entered the COMPLETED status. Present only while the obligation is COMPLETED. */
	completedAt?: string | null;
	/** The ID of the source obligation. */
	sourceObligationId?: string | null;
	/** How the source obligation is related. `RECURRING` for obligations created by a recurring trigger, `TRIGGERED` for obligations created by a condition. Only present on obligations with a source (has a `sourceObligationId`). */
	sourceRelationshipType?: string | null;
	/** The originating source of a triggered obligation. `API` when created through the public API, `MANUAL` when created in-product. Only present on obligations with a `sourceRelationshipType` of `TRIGGERED`. */
	triggerSource?: string | null;
	/** Distinguishes a source obligation from an occurrence. `SOURCE` obligations carry a `cadence`; `OCCURRENCE` obligations carry a `sourceObligationId` and `sourceRelationshipType`. Read-only. */
	obligationType?: string | null;
	/** The recurrence cadence of a source obligation. Only present on `SOURCE` obligations. Read-only; not accepted on create or update. */
	cadence?: string | null;
};

/** The record properties associated with the record */
export type IroncladRetrieveAnObligationRecordProperties = Record<
	string,
	IroncladRetrieveAnObligationRecordPropertyType
>;

/** An address-type record property */
export type IroncladRetrieveAnObligationRecordPropertyAddress = {
	/** The data type of the property */
	type?: string | null;
	/** The address */
	value?: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Locality (City, Town, etc) */
		locality?: string | null;
		/** Country */
		country?: string | null;
		/** Region (State, Province, etc) */
		region?: string | null;
		/** Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Original Locality (City, Town, etc) */
		locality?: string | null;
		/** Original Country */
		country?: string | null;
		/** Original Region (State, Province, etc) */
		region?: string | null;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
};

/** An array-type record property */
export type IroncladRetrieveAnObligationRecordPropertyArray = {
	/** The data type of the property */
	type?: string | null;
	value?: Array<
		| string
		| {
				recordId?: string | null;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string | null;
				namedTypeIds?: Array<string> | null;
				readableId?: string | null;
				attributes?: Record<string, IroncladJsonValue> | null;
		  }
	> | null;
};

/** A true/false boolean-type record property */
export type IroncladRetrieveAnObligationRecordPropertyBoolean = {
	/** The data type of the property */
	type?: string | null;
	/** The boolean value of the property */
	value?: boolean | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean | null;
};

/** A clause-type record property */
export type IroncladRetrieveAnObligationRecordPropertyClause = {
	/** The data type of the property */
	type?: string | null;
	/** The clause value of the property */
	value?: {
		/** The source of the clause property */
		source?: string | null;
		/** The string key denoting which type of clause used */
		clauseType?: string | null;
		/** The actual paragraph text used */
		clauseText?: string | null;
		/** The unique identifier of the document that contains the clause */
		documentId?: string | null;
		/** The position of the clause in the document */
		languagePosition?:
			| (
					| IroncladRetrieveAnObligationClauseLanguagePositionCustom
					| IroncladRetrieveAnObligationClauseLanguagePositionPlaybook
			  )
			| null;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset?: number | null;
			/** The position in the document where the clause ends */
			endOffset?: number | null;
			/** The bounding polygon of the clause in the document */
			boundingPoly?: Array<{
				/** The x coordinate of the bounding polygon */
				x?: number | null;
				/** The y coordinate of the bounding polygon */
				y?: number | null;
			}> | null;
			/** The page number of the clause in the document */
			pageNumber?: number | null;
		} | null;
	} | null;
};

/** A date-type record property */
export type IroncladRetrieveAnObligationRecordPropertyDate = {
	/** The data type of the property */
	type?: string | null;
	/** The date value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A duration-type record property */
export type IroncladRetrieveAnObligationRecordPropertyDuration = {
	/** The data type of the property */
	type?: string | null;
	/** The duration value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** An email-type record property */
export type IroncladRetrieveAnObligationRecordPropertyEmail = {
	/** The data type of the property */
	type?: string | null;
	/** The email value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A monetary amount-type record property */
export type IroncladRetrieveAnObligationRecordPropertyMonetaryAmount = {
	/** The data type of the property */
	type?: string | null;
	/** The monetary amount value of the property */
	value?: {
		/** The currency of the monetary value in ISO 4217 format */
		currency?: string | null;
		/** The amount of the monetary value */
		amount?: number | null;
	} | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency?: string | null;
		/** The original amount of the monetary value */
		amount?: number | null;
	} | null;
};

/** A number-type record property */
export type IroncladRetrieveAnObligationRecordPropertyNumber = {
	/** The data type of the property */
	type?: string | null;
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value?: number | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number | null;
};

/** A playbook-based clause-type record property */
export type IroncladRetrieveAnObligationRecordPropertyPlaybookClause = {
	/** The data type of the property */
	type?: string | null;
	/** The playbook clause name */
	value?: string | null;
};

/** A reference-type record property that points to another record */
export type IroncladRetrieveAnObligationRecordPropertyReference = {
	/** The data type of the property */
	type?: string | null;
	value?: IroncladRetrieveAnObligationEntityReferenceValue | null;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId?: string | null;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string | null;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string> | null;
		/** The unique identifier of the original referenced record */
		readableId?: string | null;
		attributes?: IroncladRetrieveAnObligationEntityProperties | null;
	} | null;
};

/** A text-type record property */
export type IroncladRetrieveAnObligationRecordPropertyString = {
	/** The data type of the property */
	type?: string | null;
	/** The string value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

export type IroncladRetrieveAnObligationRecordPropertyType =
	| IroncladRetrieveAnObligationRecordPropertyString
	| IroncladRetrieveAnObligationRecordPropertyNumber
	| IroncladRetrieveAnObligationRecordPropertyBoolean
	| IroncladRetrieveAnObligationRecordPropertyDate
	| IroncladRetrieveAnObligationRecordPropertyDuration
	| IroncladRetrieveAnObligationRecordPropertyEmail
	| IroncladRetrieveAnObligationRecordPropertyMonetaryAmount
	| IroncladRetrieveAnObligationRecordPropertyClause
	| IroncladRetrieveAnObligationRecordPropertyPlaybookClause
	| IroncladRetrieveAnObligationRecordPropertyAddress
	| IroncladRetrieveAnObligationRecordPropertyArray
	| IroncladRetrieveAnObligationRecordPropertyReference;

/** The data that will be used to populate the workflow's fields. Learn more about the various attributes and their associated types by viewing the [Launch a Workflow](https://developer.ironcladapp.com/docs/launch-a-workflow) guide. Your attributes will differ and include more than this simple example. */
export type IroncladRetrieveAsynchronousWorkflowStatusAttributesModel = {
	counterpartyName?: string | null;
	/** The files for the draft documents of this workflow. For JSON requests, provide a `url`. For synchronous multipart/form-data requests, provide a `file` key whose value is the form-data field name of the uploaded file. Asynchronous launch supports JSON requests only. */
	draft?: Array<IroncladRetrieveAsynchronousWorkflowStatusFileUploadModel> | null;
	/** Indicate the type of paper source used on a contract that supports both templatized and third party paper functionality. This field is required when there exists a question for selecting paper source on the template */
	paperSource?: string | null;
	/** The readable ID (e.g. "IC-123") or UUID of the record to link as a related record. */
	localLinkedRecord?: string | null;
	/** The readable ID (e.g. "IC-456") or UUID of the record to set as the parent record. */
	localParentRecord?: string | null;
	/** The readable ID (e.g. "IC-789") or UUID of the record to set as the child record. */
	localChildRecord?: string | null;
};

export type IroncladRetrieveAsynchronousWorkflowStatusFileUploadModel =
	| {
			url?: string | null;
	  }
	| {
			file?: string | null;
	  };

/** The response from a successful workflow launch. */
export type IroncladRetrieveAsynchronousWorkflowStatusLaunchedWorkflow = {
	/** The ID of the launched workflow. */
	id?: string | null;
	/** The Ironclad ID of the launched workflow. */
	ironcladId?: string | null;
	/** The name used for the launched workflow. */
	title?: string | null;
	template?: IroncladRetrieveAsynchronousWorkflowStatusWorkflowTemplateIdModel | null;
	/** The step the workflow is currently on. */
	step?: string | null;
	/** The workflow attributes (also known as properties). Attributes of type linkedRecord, parentRecord, or childRecord are returned as objects with recordId and readableId. */
	attributes?: Record<string, IroncladJsonValue> | null;
	schema?: IroncladRetrieveAsynchronousWorkflowStatusAttributesModel | null;
	/** Displays if the launched workflow has been cancelled. */
	isCancelled?: boolean | null;
	/** Displays if the launched workflow has been completed. */
	isComplete?: boolean | null;
	/** The current status of the launched workflow. */
	status?: string | null;
	creator?: {
		id?: string | null;
		email?: string | null;
		displayName?: string | null;
	} | null;
	/** The date (ISO8601 format) the workflow was launched */
	created?: string | null;
	/** The date (ISO8601 format) the workflow was last updated */
	lastUpdated?: string | null;
	roles?: Array<IroncladRetrieveAsynchronousWorkflowStatusWorkflowRoleModel> | null;
	approvals?: {
		/** The state of the approvals. */
		state?: string | null;
	} | null;
	signatures?: {
		/** The state of the signatures. */
		state?: string | null;
		/** The url where signature information is located if it exists. */
		url?: string | null;
	} | null;
	recordIds?: Array<string> | null;
	/** Displays if the launched workflow can be reverted back to the review step. */
	isRevertibleToReview?: boolean | null;
};

/** A read-only link from an Ironclad workflow back to a record in a partner's system. */
export type IroncladRetrieveAsynchronousWorkflowStatusStaticExternalLinkModel =
	{
		/** The record's URL. Must use https and must not embed credentials. Maximum 2048 characters. */
		url?: string | null;
		/** Text shown for the link, such as the record's name or number. Maximum 200 characters. */
		label?: string | null;
	};

export type IroncladRetrieveAsynchronousWorkflowStatusWorkflowAsyncInProgressResponse =
	{
		status?: string | null;
		requestPayload?: IroncladRetrieveAsynchronousWorkflowStatusWorkflowLaunchModel | null;
	};

export type IroncladRetrieveAsynchronousWorkflowStatusWorkflowAsyncLaunchFailedResponse =
	{
		status?: string | null;
		requestPayload?: IroncladRetrieveAsynchronousWorkflowStatusWorkflowLaunchModel | null;
		/** An error object indicating why the workflow failed to launch. */
		error?: {
			/** A status code to identify why the workflow cannot be launched. */
			code?: string | null;
			/** A message indicating why the workflow cannot be launched. */
			message?: string | null;
			/** The required or expected parameter(s) that is missing or invalid and preventing the workflow from being launched. */
			param?: string | null;
			/** The URL for accessing the launch form to complete the workflow launch. */
			redirectUrl?: string | null;
			/** Additional details about the failure. */
			metadata?: {
				/** Present when the launch failed after its workflow was created. This endpoint returns only an asyncJobId, so this is the only route to the workflow that already exists. */
				workflowId?: string | null;
			} | null;
		} | null;
	};

/** Response for a successfully asynchronously launched workflow. */
export type IroncladRetrieveAsynchronousWorkflowStatusWorkflowAsyncLaunchSuccessResponse =
	{
		status?: string | null;
		requestPayload?: IroncladRetrieveAsynchronousWorkflowStatusWorkflowLaunchModel | null;
		workflowUrls?: {
			/** The URL for accessing the workflow in a browser. */
			browserUrl?: string | null;
			/** The URL for accessing workflow data via the REST API. */
			apiUrl?: string | null;
		} | null;
		workflow?: IroncladRetrieveAsynchronousWorkflowStatusLaunchedWorkflow | null;
	};

/** The user that launches the workflow is determined by the OAuth token. If the token was generated with the Authorization Code grant, the associated token user will be used. If the token was generated with the Client Credentials grant, the required `x-as-user-id` or `x-as-user-email` header will… */
export type IroncladRetrieveAsynchronousWorkflowStatusWorkflowLaunchModel = {
	template?: IroncladRetrieveAsynchronousWorkflowStatusWorkflowTemplateIdModel | null;
	attributes?: IroncladRetrieveAsynchronousWorkflowStatusAttributesModel | null;
	/** Partner applications only. Read-only links back to the originating record in the partner's own system (for example, the request in a procurement tool), shown on the workflow page. Each link is set once at launch and cannot be updated or removed. Only published partner applications can send this… */
	staticExternalLinks?: Array<IroncladRetrieveAsynchronousWorkflowStatusStaticExternalLinkModel> | null;
};

export type IroncladRetrieveAsynchronousWorkflowStatusWorkflowRoleAssigneeModel =
	{
		userName?: string | null;
		userId?: string | null;
		email?: string | null;
	};

export type IroncladRetrieveAsynchronousWorkflowStatusWorkflowRoleModel = {
	id?: string | null;
	displayName?: string | null;
	assignees?: Array<IroncladRetrieveAsynchronousWorkflowStatusWorkflowRoleAssigneeModel> | null;
};

/** The identifier of the workflow template */
export type IroncladRetrieveAsynchronousWorkflowStatusWorkflowTemplateIdModel =
	string;

/** The author of an activity feed item */
export type IroncladRetrieveEmailThreadFromWorkflowActivityFeedAuthor =
	| IroncladRetrieveEmailThreadFromWorkflowInternalActivityFeedAuthor
	| IroncladRetrieveEmailThreadFromWorkflowExternalActivityFeedAuthor
	| IroncladRetrieveEmailThreadFromWorkflowIntegrationActivityFeedAuthor
	| IroncladRetrieveEmailThreadFromWorkflowSystemActivityFeedAuthor;

/** A email-type item on the workflow activity feed */
export type IroncladRetrieveEmailThreadFromWorkflowActivityFeedEmail =
	| IroncladRetrieveEmailThreadFromWorkflowInboundActivityFeedEmail
	| IroncladRetrieveEmailThreadFromWorkflowOutboundActivityFeedEmail;

/** An external author of an activity feed item (typically a counterparty) */
export type IroncladRetrieveEmailThreadFromWorkflowExternalActivityFeedAuthor =
	{
		/** The type of author */
		type?: string | null;
		/** The company name of the author */
		companyName?: string | null;
		/** The display name of the author */
		displayName?: string | null;
		/** The email of the author */
		email?: string | null;
	};

/** An inbound email-type item on the workflow activity feed */
export type IroncladRetrieveEmailThreadFromWorkflowInboundActivityFeedEmail = {
	/** The type of the email-type activity feed item */
	type?: string | null;
	/** Unique ID of the email-type activity feed item */
	id?: string | null;
	/** Unique ID of the email thread */
	emailThreadId?: string | null;
	/** The timestamp of the email (ISO8601 format) */
	timestamp?: string | null;
	author?: IroncladRetrieveEmailThreadFromWorkflowActivityFeedAuthor | null;
	/** The subject line of the email */
	subject?: string | null;
	/** The body of the email (may include control characters) */
	body?: string | null;
	/** The attachments on the email */
	attachments?: Array<IroncladRetrieveEmailThreadFromWorkflowInboundEmailAttachment> | null;
};

/** An attachment on an inbound email */
export type IroncladRetrieveEmailThreadFromWorkflowInboundEmailAttachment = {
	/** The name of the attachment file */
	filename?: string | null;
	/** The public API URL to download the attachment (does not include the base URL) */
	download?: string | null;
	/** The content type of the attachment */
	'content-type'?: string | null;
	/** The document key of the associated document when the attachment has been added to the workflow. Will only be present when the "Add to Workflow" button has been clicked on the activity feed item. */
	documentKey?: string | null;
	/** The version of the associated document when the attachment has been added to the workflow. Will only be present when the "Add to Workflow" button has been clicked on the activity feed item. */
	documentVersion?: number | null;
};

/** An integration author of an activity feed item */
export type IroncladRetrieveEmailThreadFromWorkflowIntegrationActivityFeedAuthor =
	{
		/** The type of author */
		type?: string | null;
		/** The display name of the integration */
		displayName?: string | null;
	};

/** An internal author of an activity feed item */
export type IroncladRetrieveEmailThreadFromWorkflowInternalActivityFeedAuthor =
	{
		/** The type of author */
		type?: string | null;
		/** The company name of the author */
		companyName?: string | null;
		/** The display name of the author */
		displayName?: string | null;
		/** The email of the author */
		email?: string | null;
		/** The user ID of the author */
		userId?: string | null;
	};

/** An outbound email-type item on the workflow activity feed */
export type IroncladRetrieveEmailThreadFromWorkflowOutboundActivityFeedEmail = {
	/** The type of the email-type activity feed item */
	type?: string | null;
	/** Unique ID of the email-type activity feed item */
	id?: string | null;
	/** The timestamp of the email (ISO8601 format) */
	timestamp?: string | null;
	author?: IroncladRetrieveEmailThreadFromWorkflowActivityFeedAuthor | null;
	/** The subject line of the email */
	subject?: string | null;
	/** The body of the email (may include control characters) */
	body?: string | null;
	/** The attachments on the email */
	attachments?: Array<IroncladRetrieveEmailThreadFromWorkflowOutboundEmailAttachment> | null;
	/** The recipient email addresses for the email */
	recipients?: Array<string> | null;
	/** The CC email addresses for the email */
	cc?: Array<string> | null;
	/** The timestamps of when the email was opened by each recipient */
	emailOpenedTimestamps?: Array<{
		/** The email address of the recipient */
		email?: string | null;
		/** Whether or not the email was opened by the recipient */
		opened?: boolean | null;
		/** The timestamp of when the email was opened (ISO 8601 format) */
		timestamp?: string | null;
	}> | null;
};

/** An attachment on an outbound email */
export type IroncladRetrieveEmailThreadFromWorkflowOutboundEmailAttachment = {
	/** The name of the attachment file */
	filename?: string | null;
	/** The public API URL to download the attachment (does not include the base URL) */
	download?: string | null;
	/** The content type of the attachment */
	'content-type'?: string | null;
	/** The document key of the associated document. */
	documentKey?: string | null;
	/** The version of the associated document. */
	documentVersion?: number | null;
};

/** A system author of an activity feed item */
export type IroncladRetrieveEmailThreadFromWorkflowSystemActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The display name of the system */
	displayName?: string | null;
};

/** The author of an activity feed item */
export type IroncladRetrieveEmailThreadsFromWorkflowActivityFeedAuthor =
	| IroncladRetrieveEmailThreadsFromWorkflowInternalActivityFeedAuthor
	| IroncladRetrieveEmailThreadsFromWorkflowExternalActivityFeedAuthor
	| IroncladRetrieveEmailThreadsFromWorkflowIntegrationActivityFeedAuthor
	| IroncladRetrieveEmailThreadsFromWorkflowSystemActivityFeedAuthor;

/** A email-type item on the workflow activity feed */
export type IroncladRetrieveEmailThreadsFromWorkflowActivityFeedEmail =
	| IroncladRetrieveEmailThreadsFromWorkflowInboundActivityFeedEmail
	| IroncladRetrieveEmailThreadsFromWorkflowOutboundActivityFeedEmail;

/** An external author of an activity feed item (typically a counterparty) */
export type IroncladRetrieveEmailThreadsFromWorkflowExternalActivityFeedAuthor =
	{
		/** The type of author */
		type?: string | null;
		/** The company name of the author */
		companyName?: string | null;
		/** The display name of the author */
		displayName?: string | null;
		/** The email of the author */
		email?: string | null;
	};

/** An inbound email-type item on the workflow activity feed */
export type IroncladRetrieveEmailThreadsFromWorkflowInboundActivityFeedEmail = {
	/** The type of the email-type activity feed item */
	type?: string | null;
	/** Unique ID of the email-type activity feed item */
	id?: string | null;
	/** Unique ID of the email thread */
	emailThreadId?: string | null;
	/** The timestamp of the email (ISO8601 format) */
	timestamp?: string | null;
	author?: IroncladRetrieveEmailThreadsFromWorkflowActivityFeedAuthor | null;
	/** The subject line of the email */
	subject?: string | null;
	/** The body of the email (may include control characters) */
	body?: string | null;
	/** The attachments on the email */
	attachments?: Array<IroncladRetrieveEmailThreadsFromWorkflowInboundEmailAttachment> | null;
};

/** An attachment on an inbound email */
export type IroncladRetrieveEmailThreadsFromWorkflowInboundEmailAttachment = {
	/** The name of the attachment file */
	filename?: string | null;
	/** The public API URL to download the attachment (does not include the base URL) */
	download?: string | null;
	/** The content type of the attachment */
	'content-type'?: string | null;
	/** The document key of the associated document when the attachment has been added to the workflow. Will only be present when the "Add to Workflow" button has been clicked on the activity feed item. */
	documentKey?: string | null;
	/** The version of the associated document when the attachment has been added to the workflow. Will only be present when the "Add to Workflow" button has been clicked on the activity feed item. */
	documentVersion?: number | null;
};

/** An integration author of an activity feed item */
export type IroncladRetrieveEmailThreadsFromWorkflowIntegrationActivityFeedAuthor =
	{
		/** The type of author */
		type?: string | null;
		/** The display name of the integration */
		displayName?: string | null;
	};

/** An internal author of an activity feed item */
export type IroncladRetrieveEmailThreadsFromWorkflowInternalActivityFeedAuthor =
	{
		/** The type of author */
		type?: string | null;
		/** The company name of the author */
		companyName?: string | null;
		/** The display name of the author */
		displayName?: string | null;
		/** The email of the author */
		email?: string | null;
		/** The user ID of the author */
		userId?: string | null;
	};

/** An outbound email-type item on the workflow activity feed */
export type IroncladRetrieveEmailThreadsFromWorkflowOutboundActivityFeedEmail =
	{
		/** The type of the email-type activity feed item */
		type?: string | null;
		/** Unique ID of the email-type activity feed item */
		id?: string | null;
		/** The timestamp of the email (ISO8601 format) */
		timestamp?: string | null;
		author?: IroncladRetrieveEmailThreadsFromWorkflowActivityFeedAuthor | null;
		/** The subject line of the email */
		subject?: string | null;
		/** The body of the email (may include control characters) */
		body?: string | null;
		/** The attachments on the email */
		attachments?: Array<IroncladRetrieveEmailThreadsFromWorkflowOutboundEmailAttachment> | null;
		/** The recipient email addresses for the email */
		recipients?: Array<string> | null;
		/** The CC email addresses for the email */
		cc?: Array<string> | null;
		/** The timestamps of when the email was opened by each recipient */
		emailOpenedTimestamps?: Array<{
			/** The email address of the recipient */
			email?: string | null;
			/** Whether or not the email was opened by the recipient */
			opened?: boolean | null;
			/** The timestamp of when the email was opened (ISO 8601 format) */
			timestamp?: string | null;
		}> | null;
	};

/** An attachment on an outbound email */
export type IroncladRetrieveEmailThreadsFromWorkflowOutboundEmailAttachment = {
	/** The name of the attachment file */
	filename?: string | null;
	/** The public API URL to download the attachment (does not include the base URL) */
	download?: string | null;
	/** The content type of the attachment */
	'content-type'?: string | null;
	/** The document key of the associated document. */
	documentKey?: string | null;
	/** The version of the associated document. */
	documentVersion?: number | null;
};

/** A system author of an activity feed item */
export type IroncladRetrieveEmailThreadsFromWorkflowSystemActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The display name of the system */
	displayName?: string | null;
};

export type IroncladRetrieveImportPredictionsSmartImportRetrievePredictionsResponseElement =
	{
		/** The record ID for the imported record */
		recordId?: string | null;
		/** The status of the record's predictions */
		status?: string | null;
	};

/** The author of an activity feed item */
export type IroncladRetrieveWorkflowDocumentsActivityFeedAuthor =
	| IroncladRetrieveWorkflowDocumentsInternalActivityFeedAuthor
	| IroncladRetrieveWorkflowDocumentsExternalActivityFeedAuthor
	| IroncladRetrieveWorkflowDocumentsIntegrationActivityFeedAuthor
	| IroncladRetrieveWorkflowDocumentsSystemActivityFeedAuthor;

/** An external author of an activity feed item (typically a counterparty) */
export type IroncladRetrieveWorkflowDocumentsExternalActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The company name of the author */
	companyName?: string | null;
	/** The display name of the author */
	displayName?: string | null;
	/** The email of the author */
	email?: string | null;
};

/** An integration author of an activity feed item */
export type IroncladRetrieveWorkflowDocumentsIntegrationActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The display name of the integration */
	displayName?: string | null;
};

/** An internal author of an activity feed item */
export type IroncladRetrieveWorkflowDocumentsInternalActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The company name of the author */
	companyName?: string | null;
	/** The display name of the author */
	displayName?: string | null;
	/** The email of the author */
	email?: string | null;
	/** The user ID of the author */
	userId?: string | null;
};

/** A system author of an activity feed item */
export type IroncladRetrieveWorkflowDocumentsSystemActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The display name of the system */
	displayName?: string | null;
};

export type IroncladRetrieveWorkflowDocumentsWorkflowDocumentModel = {
	/** The version ID of the document's latest version */
	version?: string | null;
	/** The latest version number of the document */
	versionNumber?: number | null;
	/** The name of the document with the extension */
	filename?: string | null;
	/** The unique key associated with the document */
	key?: string | null;
	/** The URL to download the document omitting the base URL */
	download?: string | null;
	/** The timestamp and author of the last modification to the document */
	lastModified?: {
		/** The timestamp of the last modification to the document (ISO 8601 format) */
		timestamp?: string | null;
		/** The author of the last modification to the document */
		author?: IroncladRetrieveWorkflowDocumentsActivityFeedAuthor | null;
	} | null;
	/** A change-detection token for this document version. Compare it against the value you stored on your last sync of the same document to tell whether the contents changed. This is NOT a checksum of the bytes served by `download`: for zip-based formats (.docx, .xlsx) the hash covers the sorted… */
	fileHash?: string | null;
	/** The algorithm used to compute `fileHash`. */
	hashAlgorithm?: string | null;
};

export type IroncladRunAnActionOnARecordActivateContractAction = {
	/** The action type to run on the contract. */
	type?: string | null;
	properties?:
		| ({
				/** This is the number of days of notice that needs to be given before this agreement can be terminated. */
				standard_terminationNoticePeriod?: {
					type?: string | null;
					value?: string | null;
				} | null;
				/** Effective date is when this agreement begins and is considered active. If effective date is not defined then the executed date of the agreement is used to mark the contract as active. */
				effectiveDate?: {
					type?: string | null;
					value?: string | null;
				} | null;
		  } & IroncladRunAnActionOnARecordRenewalContractActionProperties &
				IroncladRunAnActionOnARecordRenewalTypeContractActionProperties &
				IroncladRunAnActionOnARecordEffectiveContractActionProperties)
		| null;
};

export type IroncladRunAnActionOnARecordCancelAutoRenewalContractAction = {
	/** The action type to run on the contract. */
	type?: string | null;
};

export type IroncladRunAnActionOnARecordContractAction =
	| IroncladRunAnActionOnARecordActivateContractAction
	| IroncladRunAnActionOnARecordTerminateContractAction
	| IroncladRunAnActionOnARecordSupersedeContractAction
	| IroncladRunAnActionOnARecordExtendContractAction
	| IroncladRunAnActionOnARecordCancelAutoRenewalContractAction
	| IroncladRunAnActionOnARecordEditRenewalContractAction
	| IroncladRunAnActionOnARecordUndoContractAction;

export type IroncladRunAnActionOnARecordEditRenewalContractAction = {
	/** The action type to run on the contract. */
	type?: string | null;
	properties?:
		| (IroncladRunAnActionOnARecordRenewalContractActionProperties &
				IroncladRunAnActionOnARecordRenewalTypeContractActionProperties &
				IroncladRunAnActionOnARecordEffectiveContractActionProperties)
		| null;
};

export type IroncladRunAnActionOnARecordEffectiveContractActionProperties = {
	/** The initial term is the time from the effective date that the agreement will be effective for. If not defined, then the agreement will be active until the expiration date. If an expiration date is also not defined then the agreement will be active indefinitely, until the status of the agreement… */
	standard_initialTermLength?: {
		type?: string | null;
		value?: string | null;
	} | null;
	/** Expiration date is when this agreement will end or become inactive. If an expiration date isn't present then the effective date plus the initial term length are used to expire the contract. */
	expirationDate?: {
		type?: string | null;
		value?: string | null;
	} | null;
};

export type IroncladRunAnActionOnARecordExtendContractAction = {
	/** The action type to run on the contract. */
	type?: string | null;
	properties?: IroncladRunAnActionOnARecordRenewalTermLengthContractActionProperties | null;
};

export type IroncladRunAnActionOnARecordRenewalContractActionProperties = {
	/** The number of renewals an auto-renewal or optional extension with limited renewals has left. */
	standard_renewalsRemaining?: {
		type?: string | null;
		value?: number | null;
	} | null;
	/** An agreement may have an opt-out date that lets you opt-out of the upcoming auto-renewal before it renews. */
	standard_renewalOptOutDate?: {
		type?: string | null;
		value?: string | null;
	} | null;
	/** An agreement may have an opt-out period that lets you opt-out of the upcoming auto-renewal before it renews. In the case of an opt period the last day to opt-out is the expiration date minus the opt-out period. */
	standard_renewalOptOutPeriod?: {
		type?: string | null;
		value?: string | null;
	} | null;
} & IroncladRunAnActionOnARecordRenewalTermLengthContractActionProperties;

export type IroncladRunAnActionOnARecordRenewalTermLengthContractActionProperties =
	{
		/** Renewal Term Length */
		standard_renewalTermLength?: {
			type?: string | null;
			value?: string | null;
		} | null;
	};

export type IroncladRunAnActionOnARecordRenewalTypeContractActionProperties = {
	/** The renewal type for an agreement will govern what happens on its expiration date if it has one. Accepted values for renewal type: Auto-Renew: These agreements will automatically renew on their expiration date which means they will then have a new expiration date which would be the current date… */
	standard_renewalType?: {
		type?: string | null;
		value?: string | null;
	} | null;
	/** This property helps downstream reporting for when you have a renewal type not defined by the system. */
	otherRenewalType?: {
		type?: string | null;
		value?: string | null;
	} | null;
};

export type IroncladRunAnActionOnARecordSupersedeContractAction = {
	/** The action type to run on the contract. */
	type?: string | null;
	properties?: {
		/** Superseded Date */
		standard_supersededDate?: {
			type?: string | null;
			value?: string | null;
		} | null;
		/** Supersession Effective Date */
		standard_supersessionEffectiveDate?: {
			type?: string | null;
			value?: string | null;
		} | null;
		/** The record ID for the contract that has superseded this contract. */
		standard_supersedingRecordId?: {
			type?: string | null;
			value?: string | null;
		} | null;
	} | null;
};

export type IroncladRunAnActionOnARecordTerminateContractAction = {
	/** The action type to run on the contract. */
	type?: string | null;
	properties?: {
		/** The date when the contract was terminated. */
		standard_terminatedDate?: {
			type?: string | null;
			value?: string | null;
		} | null;
		/** The effective date of the contract termination. */
		standard_terminationEffectiveDate?: {
			type?: string | null;
			value?: string | null;
		} | null;
		/** The record ID for the contract that terminated this contract. */
		standard_terminatingRecordId?: {
			type?: string | null;
			value?: string | null;
		} | null;
	} | null;
};

export type IroncladRunAnActionOnARecordUndoContractAction = {
	/** The action type to run on the contract. */
	type?: string | null;
	properties?: {
		/** The action type that is being undone by an undo action. */
		standard_undoObligationAction?: {
			type?: string | null;
			value?: string | null;
		} | null;
	} | null;
};

export type IroncladScheduleSendSignatureRequestBaseSignStatusSigner = {
	/** The signer's name. */
	name?: string | null;
	/** The signer's email. */
	email?: string | null;
	/** The role name associated with the signer. */
	roleName?: string | null;
	/** The status of the signer's action on the request. */
	status?: string | null;
	/** Indicates if the document was physically signed by the signer and then uploaded. */
	isWetSigned?: boolean | null;
	delegates?: Array<{
		/** The delegate's name. */
		name?: string | null;
		/** The delegate's email. */
		email?: string | null;
	}> | null;
	/** Indicates the order in which a signer signs when signing is sequential. NOTE: If a signer signs with wet signature, their routing order is denoted as -1. */
	routingOrder?: number | null;
	/** Indicates whether this signer signs outside of Ironclad. When true, the signer is excluded from the eSignature request and the workflow waits for their signature to be uploaded. */
	signsOutsideIronclad?: boolean | null;
};

export type IroncladScheduleSendSignatureRequestSignStatusExternalSigner =
	IroncladScheduleSendSignatureRequestBaseSignStatusSigner & {
		/** Indicates an external signer. */
		type?: string | null;
	};

export type IroncladScheduleSendSignatureRequestSignStatusInternalSigner =
	IroncladScheduleSendSignatureRequestBaseSignStatusSigner & {
		/** Indicates an internal Ironclad user. */
		type?: string | null;
		/** The user ID associated with the signer. */
		userId?: string | null;
	};

export type IroncladScheduleSendSignatureRequestSignStatusModel = {
	/** All signers associated with the workflow. */
	signers?: Array<
		| IroncladScheduleSendSignatureRequestSignStatusInternalSigner
		| IroncladScheduleSendSignatureRequestSignStatusExternalSigner
	> | null;
	/** Indicates if routing is sequential (signatures collected in order) or parallel (all signers receive request simultaneously). */
	routing?: string | null;
	/** Indicates the status of the signature request. NOTE: If status is 'action_required,' that means signature tags are missing for document. */
	status?: string | null;
	/** Indicates if the document requires a signed document to be uploaded. */
	requireSignedDocumentUpload?: boolean | null;
	/** Indicates the signature provider used for the signature request, if any. */
	provider?: string | null;
	/** Present when a signature request is scheduled. Only returned when status is not_sent. */
	scheduledSend?: {
		/** The ISO8601 timestamp for when the signature request is scheduled to be sent. */
		notifyAt?: string | null;
		/** Reminder configuration, if set. */
		reminder?: {
			/** Number of days before the scheduled send when the reminder email will be sent. */
			daysBefore?: number | null;
			/** The computed ISO8601 timestamp when the reminder email will be sent. */
			reminderDate?: string | null;
		} | null;
	} | null;
};

export type IroncladSendSignatureRequestBaseSignStatusSigner = {
	/** The signer's name. */
	name?: string | null;
	/** The signer's email. */
	email?: string | null;
	/** The role name associated with the signer. */
	roleName?: string | null;
	/** The status of the signer's action on the request. */
	status?: string | null;
	/** Indicates if the document was physically signed by the signer and then uploaded. */
	isWetSigned?: boolean | null;
	delegates?: Array<{
		/** The delegate's name. */
		name?: string | null;
		/** The delegate's email. */
		email?: string | null;
	}> | null;
	/** Indicates the order in which a signer signs when signing is sequential. NOTE: If a signer signs with wet signature, their routing order is denoted as -1. */
	routingOrder?: number | null;
	/** Indicates whether this signer signs outside of Ironclad. When true, the signer is excluded from the eSignature request and the workflow waits for their signature to be uploaded. */
	signsOutsideIronclad?: boolean | null;
};

export type IroncladSendSignatureRequestSignStatusExternalSigner =
	IroncladSendSignatureRequestBaseSignStatusSigner & {
		/** Indicates an external signer. */
		type?: string | null;
	};

export type IroncladSendSignatureRequestSignStatusInternalSigner =
	IroncladSendSignatureRequestBaseSignStatusSigner & {
		/** Indicates an internal Ironclad user. */
		type?: string | null;
		/** The user ID associated with the signer. */
		userId?: string | null;
	};

export type IroncladSendSignatureRequestSignStatusModel = {
	/** All signers associated with the workflow. */
	signers?: Array<
		| IroncladSendSignatureRequestSignStatusInternalSigner
		| IroncladSendSignatureRequestSignStatusExternalSigner
	> | null;
	/** Indicates if routing is sequential (signatures collected in order) or parallel (all signers receive request simultaneously). */
	routing?: string | null;
	/** Indicates the status of the signature request. NOTE: If status is 'action_required,' that means signature tags are missing for document. */
	status?: string | null;
	/** Indicates if the document requires a signed document to be uploaded. */
	requireSignedDocumentUpload?: boolean | null;
	/** Indicates the signature provider used for the signature request, if any. */
	provider?: string | null;
	/** Present when a signature request is scheduled. Only returned when status is not_sent. */
	scheduledSend?: {
		/** The ISO8601 timestamp for when the signature request is scheduled to be sent. */
		notifyAt?: string | null;
		/** Reminder configuration, if set. */
		reminder?: {
			/** Number of days before the scheduled send when the reminder email will be sent. */
			daysBefore?: number | null;
			/** The computed ISO8601 timestamp when the reminder email will be sent. */
			reminderDate?: string | null;
		} | null;
	} | null;
};

/** How event payloads are framed. `single` sends one event object per POST; `batched` delivers events as a JSON array, each element carrying an `eventId` to deduplicate on, and is required for `contract_updated`. Subscriptions without a delivery mode behave as `single`. */
export type IroncladUpdateAWebhookWebhookDeliveryMode = string;

/** Events that can be subscribed to using a webhook. */
export type IroncladUpdateAWebhookWebhookEvent = string;

/** Per-subscription filtering for `contract_updated`. A contract change is delivered when its record type is one of `recordTypeIds` AND its workflow stage is one of `stages`. Required when `events` includes `contract_updated`. */
export type IroncladUpdateAWebhookWebhookFilters = {
	/** Record type ids to deliver changes for (at least one required). */
	recordTypeIds?: Array<string> | null;
	/** Workflow stages to deliver changes for (at least one required). Matched against the record's stage when the change is processed, so stages can repeat or be skipped. `imported` matches records with no workflow. */
	stages?: Array<string> | null;
};

/** Webhook object describing the subscribed events and target URL to be called. */
export type IroncladUpdateAWebhookWebhookModel = {
	/** Unique ID of the webhook */
	id?: string | null;
	/** Array of events to which webhook is subscribed to. */
	events?: Array<IroncladUpdateAWebhookWebhookEvent> | null;
	/** Target URL to which the webhook is called. */
	targetURL?: string | null;
	/** Human-readable name of the webhook. Defaults to the target URL when not provided. */
	name?: string | null;
	/** Optional human-readable description of the webhook. */
	description?: string | null;
	/** Unique ID of the Ironclad company instance to which the webhook belongs to. */
	companyId?: string | null;
	/** The status of the webhook. If the status is `disabled`, the webhook will not be triggered. */
	status?: string | null;
	/** The timestamp of the most recent status change in ISO 8601 format. */
	statusLastUpdatedAt?: string | null;
	/** The user or system ID that made the most recent status change. */
	statusLastUpdatedBy?: string | null;
	/** The number of consecutive failed deliveries of the webhook. After a certain number of consecutive failures over a certain period of time, the webhook will be disabled. See [more](https://developer.ironcladapp.com/reference/webhook-deactivation). */
	consecutiveFailureCount?: number | null;
	/** The timestamp of the first consecutive failure of the webhook in ISO 8601 format. */
	firstConsecutiveFailure?: string | null;
	/** The timestamp the webhook was created, in ISO 8601 format. */
	createdAt?: string | null;
	/** The timestamp the webhook was most recently updated, in ISO 8601 format. */
	updatedAt?: string | null;
	/** The user or system ID that made the most recent update. */
	updatedBy?: string | null;
	filters?: IroncladUpdateAWebhookWebhookFilters | null;
	payload?: IroncladUpdateAWebhookWebhookPayloadOptions | null;
	deliveryMode?: IroncladUpdateAWebhookWebhookDeliveryMode | null;
};

/** Payload shaping for `contract_updated`, separate from filtering. */
export type IroncladUpdateAWebhookWebhookPayloadOptions = {
	/** Allow-list of property keys whose current values are projected into the event payload. Maximum 20 keys. */
	includeProperties?: Array<string> | null;
};

/** A custom clause language position */
export type IroncladUpdateAnEntityClauseLanguagePositionCustom = {
	/** The source type of the custom clause */
	type?: string | null;
};

/** A playbook clause language position */
export type IroncladUpdateAnEntityClauseLanguagePositionPlaybook = {
	/** The source type of the playbook clause */
	type?: string | null;
	/** The name of the playbook clause */
	name?: string | null;
	/** Whether the playbook clause is the preferred language */
	preferred?: boolean | null;
};

export type IroncladUpdateAnEntityEntityModel = {
	/** The unique identifier of the entity */
	id?: string | null;
	/** The unique Ironclad identifier of the entity */
	ironcladId?: string | null;
	/** The name of the entity */
	name?: string | null;
	/** The status of the entity */
	status?: string | null;
	/** The last updated date of the entity */
	lastUpdated?: string | null;
	properties?: IroncladUpdateAnEntityRecordProperties | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the parent entity */
	parentId?: string | null;
};

/** The entity properties associated with the entity */
export type IroncladUpdateAnEntityEntityProperties = Record<
	string,
	IroncladUpdateAnEntityEntityPropertyType
>;

export type IroncladUpdateAnEntityEntityPropertyType =
	| IroncladUpdateAnEntityRecordPropertyString
	| IroncladUpdateAnEntityRecordPropertyNumber
	| IroncladUpdateAnEntityRecordPropertyBoolean
	| IroncladUpdateAnEntityRecordPropertyDate
	| IroncladUpdateAnEntityRecordPropertyDuration
	| IroncladUpdateAnEntityRecordPropertyEmail
	| IroncladUpdateAnEntityRecordPropertyMonetaryAmount
	| IroncladUpdateAnEntityRecordPropertyAddress;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladUpdateAnEntityEntityReferenceValue = {
	/** The unique identifier of the referenced record */
	recordId?: string | null;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the referenced record */
	readableId?: string | null;
	attributes?: IroncladUpdateAnEntityEntityProperties | null;
};

/** The record properties associated with the record */
export type IroncladUpdateAnEntityRecordProperties = Record<
	string,
	IroncladUpdateAnEntityRecordPropertyType
>;

/** An address-type record property */
export type IroncladUpdateAnEntityRecordPropertyAddress = {
	/** The data type of the property */
	type?: string | null;
	/** The address */
	value?: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Locality (City, Town, etc) */
		locality?: string | null;
		/** Country */
		country?: string | null;
		/** Region (State, Province, etc) */
		region?: string | null;
		/** Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Original Locality (City, Town, etc) */
		locality?: string | null;
		/** Original Country */
		country?: string | null;
		/** Original Region (State, Province, etc) */
		region?: string | null;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
};

/** An array-type record property */
export type IroncladUpdateAnEntityRecordPropertyArray = {
	/** The data type of the property */
	type?: string | null;
	value?: Array<
		| string
		| {
				recordId?: string | null;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string | null;
				namedTypeIds?: Array<string> | null;
				readableId?: string | null;
				attributes?: Record<string, IroncladJsonValue> | null;
		  }
	> | null;
};

/** A true/false boolean-type record property */
export type IroncladUpdateAnEntityRecordPropertyBoolean = {
	/** The data type of the property */
	type?: string | null;
	/** The boolean value of the property */
	value?: boolean | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean | null;
};

/** A clause-type record property */
export type IroncladUpdateAnEntityRecordPropertyClause = {
	/** The data type of the property */
	type?: string | null;
	/** The clause value of the property */
	value?: {
		/** The source of the clause property */
		source?: string | null;
		/** The string key denoting which type of clause used */
		clauseType?: string | null;
		/** The actual paragraph text used */
		clauseText?: string | null;
		/** The unique identifier of the document that contains the clause */
		documentId?: string | null;
		/** The position of the clause in the document */
		languagePosition?:
			| (
					| IroncladUpdateAnEntityClauseLanguagePositionCustom
					| IroncladUpdateAnEntityClauseLanguagePositionPlaybook
			  )
			| null;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset?: number | null;
			/** The position in the document where the clause ends */
			endOffset?: number | null;
			/** The bounding polygon of the clause in the document */
			boundingPoly?: Array<{
				/** The x coordinate of the bounding polygon */
				x?: number | null;
				/** The y coordinate of the bounding polygon */
				y?: number | null;
			}> | null;
			/** The page number of the clause in the document */
			pageNumber?: number | null;
		} | null;
	} | null;
};

/** A date-type record property */
export type IroncladUpdateAnEntityRecordPropertyDate = {
	/** The data type of the property */
	type?: string | null;
	/** The date value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A duration-type record property */
export type IroncladUpdateAnEntityRecordPropertyDuration = {
	/** The data type of the property */
	type?: string | null;
	/** The duration value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** An email-type record property */
export type IroncladUpdateAnEntityRecordPropertyEmail = {
	/** The data type of the property */
	type?: string | null;
	/** The email value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A monetary amount-type record property */
export type IroncladUpdateAnEntityRecordPropertyMonetaryAmount = {
	/** The data type of the property */
	type?: string | null;
	/** The monetary amount value of the property */
	value?: {
		/** The currency of the monetary value in ISO 4217 format */
		currency?: string | null;
		/** The amount of the monetary value */
		amount?: number | null;
	} | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency?: string | null;
		/** The original amount of the monetary value */
		amount?: number | null;
	} | null;
};

/** A number-type record property */
export type IroncladUpdateAnEntityRecordPropertyNumber = {
	/** The data type of the property */
	type?: string | null;
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value?: number | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number | null;
};

/** A playbook-based clause-type record property */
export type IroncladUpdateAnEntityRecordPropertyPlaybookClause = {
	/** The data type of the property */
	type?: string | null;
	/** The playbook clause name */
	value?: string | null;
};

/** A reference-type record property that points to another record */
export type IroncladUpdateAnEntityRecordPropertyReference = {
	/** The data type of the property */
	type?: string | null;
	value?: IroncladUpdateAnEntityEntityReferenceValue | null;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId?: string | null;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string | null;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string> | null;
		/** The unique identifier of the original referenced record */
		readableId?: string | null;
		attributes?: IroncladUpdateAnEntityEntityProperties | null;
	} | null;
};

/** A text-type record property */
export type IroncladUpdateAnEntityRecordPropertyString = {
	/** The data type of the property */
	type?: string | null;
	/** The string value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

export type IroncladUpdateAnEntityRecordPropertyType =
	| IroncladUpdateAnEntityRecordPropertyString
	| IroncladUpdateAnEntityRecordPropertyNumber
	| IroncladUpdateAnEntityRecordPropertyBoolean
	| IroncladUpdateAnEntityRecordPropertyDate
	| IroncladUpdateAnEntityRecordPropertyDuration
	| IroncladUpdateAnEntityRecordPropertyEmail
	| IroncladUpdateAnEntityRecordPropertyMonetaryAmount
	| IroncladUpdateAnEntityRecordPropertyClause
	| IroncladUpdateAnEntityRecordPropertyPlaybookClause
	| IroncladUpdateAnEntityRecordPropertyAddress
	| IroncladUpdateAnEntityRecordPropertyArray
	| IroncladUpdateAnEntityRecordPropertyReference;

/** A custom clause language position */
export type IroncladUpdateAnObligationClauseLanguagePositionCustom = {
	/** The source type of the custom clause */
	type?: string | null;
};

/** A playbook clause language position */
export type IroncladUpdateAnObligationClauseLanguagePositionPlaybook = {
	/** The source type of the playbook clause */
	type?: string | null;
	/** The name of the playbook clause */
	name?: string | null;
	/** Whether the playbook clause is the preferred language */
	preferred?: boolean | null;
};

/** The entity properties associated with the entity */
export type IroncladUpdateAnObligationEntityProperties = Record<
	string,
	IroncladUpdateAnObligationEntityPropertyType
>;

export type IroncladUpdateAnObligationEntityPropertyType =
	| IroncladUpdateAnObligationRecordPropertyString
	| IroncladUpdateAnObligationRecordPropertyNumber
	| IroncladUpdateAnObligationRecordPropertyBoolean
	| IroncladUpdateAnObligationRecordPropertyDate
	| IroncladUpdateAnObligationRecordPropertyDuration
	| IroncladUpdateAnObligationRecordPropertyEmail
	| IroncladUpdateAnObligationRecordPropertyMonetaryAmount
	| IroncladUpdateAnObligationRecordPropertyAddress;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladUpdateAnObligationEntityReferenceValue = {
	/** The unique identifier of the referenced record */
	recordId?: string | null;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the referenced record */
	readableId?: string | null;
	attributes?: IroncladUpdateAnObligationEntityProperties | null;
};

export type IroncladUpdateAnObligationObligationModel = {
	/** The unique identifier of the obligation */
	id?: string | null;
	/** Readable Ironclad ID of the obligation */
	ironcladId?: string | null;
	/** The name of the obligation */
	name?: string | null;
	properties?: IroncladUpdateAnObligationRecordProperties | null;
	/** The last updated date of the obligation */
	lastUpdated?: string | null;
	/** The unique identifiers of the types associated with the obligation. These IDs are tied with the Named Type of obligations, like 'Breach Notice', 'Compliance' and so on. */
	namedTypeIds?: Array<string> | null;
	/** The parent readable id of the obligation */
	parentReadableId?: string | null;
	/** The parent record name of the obligation */
	parentRecordName?: string | null;
	/** Whether the user-facing obligation is active. Occurrences inherit their source obligation's active state. Read-only and present when the obligation lifecycle feature is enabled. */
	isActive?: boolean | null;
	/** The status of the obligation. */
	status?: string | null;
	/** Human-readable description of the obligation. */
	description?: string | null;
	/** The due date of the obligation (yyyy-MM-dd). */
	dueDate?: string | null;
	/** The ID of the user assigned to the obligation. */
	assigneeUserId?: string | null;
	/** The ISO 8601 timestamp at which the obligation entered the COMPLETED status. Present only while the obligation is COMPLETED. */
	completedAt?: string | null;
	/** The ID of the source obligation. */
	sourceObligationId?: string | null;
	/** How the source obligation is related. `RECURRING` for obligations created by a recurring trigger, `TRIGGERED` for obligations created by a condition. Only present on obligations with a source (has a `sourceObligationId`). */
	sourceRelationshipType?: string | null;
	/** The originating source of a triggered obligation. `API` when created through the public API, `MANUAL` when created in-product. Only present on obligations with a `sourceRelationshipType` of `TRIGGERED`. */
	triggerSource?: string | null;
	/** Distinguishes a source obligation from an occurrence. `SOURCE` obligations carry a `cadence`; `OCCURRENCE` obligations carry a `sourceObligationId` and `sourceRelationshipType`. Read-only. */
	obligationType?: string | null;
	/** The recurrence cadence of a source obligation. Only present on `SOURCE` obligations. Read-only; not accepted on create or update. */
	cadence?: string | null;
};

/** The record properties associated with the record */
export type IroncladUpdateAnObligationRecordProperties = Record<
	string,
	IroncladUpdateAnObligationRecordPropertyType
>;

/** An address-type record property */
export type IroncladUpdateAnObligationRecordPropertyAddress = {
	/** The data type of the property */
	type?: string | null;
	/** The address */
	value?: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Locality (City, Town, etc) */
		locality?: string | null;
		/** Country */
		country?: string | null;
		/** Region (State, Province, etc) */
		region?: string | null;
		/** Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Original Locality (City, Town, etc) */
		locality?: string | null;
		/** Original Country */
		country?: string | null;
		/** Original Region (State, Province, etc) */
		region?: string | null;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
};

/** An array-type record property */
export type IroncladUpdateAnObligationRecordPropertyArray = {
	/** The data type of the property */
	type?: string | null;
	value?: Array<
		| string
		| {
				recordId?: string | null;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string | null;
				namedTypeIds?: Array<string> | null;
				readableId?: string | null;
				attributes?: Record<string, IroncladJsonValue> | null;
		  }
	> | null;
};

/** A true/false boolean-type record property */
export type IroncladUpdateAnObligationRecordPropertyBoolean = {
	/** The data type of the property */
	type?: string | null;
	/** The boolean value of the property */
	value?: boolean | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean | null;
};

/** A clause-type record property */
export type IroncladUpdateAnObligationRecordPropertyClause = {
	/** The data type of the property */
	type?: string | null;
	/** The clause value of the property */
	value?: {
		/** The source of the clause property */
		source?: string | null;
		/** The string key denoting which type of clause used */
		clauseType?: string | null;
		/** The actual paragraph text used */
		clauseText?: string | null;
		/** The unique identifier of the document that contains the clause */
		documentId?: string | null;
		/** The position of the clause in the document */
		languagePosition?:
			| (
					| IroncladUpdateAnObligationClauseLanguagePositionCustom
					| IroncladUpdateAnObligationClauseLanguagePositionPlaybook
			  )
			| null;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset?: number | null;
			/** The position in the document where the clause ends */
			endOffset?: number | null;
			/** The bounding polygon of the clause in the document */
			boundingPoly?: Array<{
				/** The x coordinate of the bounding polygon */
				x?: number | null;
				/** The y coordinate of the bounding polygon */
				y?: number | null;
			}> | null;
			/** The page number of the clause in the document */
			pageNumber?: number | null;
		} | null;
	} | null;
};

/** A date-type record property */
export type IroncladUpdateAnObligationRecordPropertyDate = {
	/** The data type of the property */
	type?: string | null;
	/** The date value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A duration-type record property */
export type IroncladUpdateAnObligationRecordPropertyDuration = {
	/** The data type of the property */
	type?: string | null;
	/** The duration value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** An email-type record property */
export type IroncladUpdateAnObligationRecordPropertyEmail = {
	/** The data type of the property */
	type?: string | null;
	/** The email value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A monetary amount-type record property */
export type IroncladUpdateAnObligationRecordPropertyMonetaryAmount = {
	/** The data type of the property */
	type?: string | null;
	/** The monetary amount value of the property */
	value?: {
		/** The currency of the monetary value in ISO 4217 format */
		currency?: string | null;
		/** The amount of the monetary value */
		amount?: number | null;
	} | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency?: string | null;
		/** The original amount of the monetary value */
		amount?: number | null;
	} | null;
};

/** A number-type record property */
export type IroncladUpdateAnObligationRecordPropertyNumber = {
	/** The data type of the property */
	type?: string | null;
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value?: number | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number | null;
};

/** A playbook-based clause-type record property */
export type IroncladUpdateAnObligationRecordPropertyPlaybookClause = {
	/** The data type of the property */
	type?: string | null;
	/** The playbook clause name */
	value?: string | null;
};

/** A reference-type record property that points to another record */
export type IroncladUpdateAnObligationRecordPropertyReference = {
	/** The data type of the property */
	type?: string | null;
	value?: IroncladUpdateAnObligationEntityReferenceValue | null;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId?: string | null;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string | null;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string> | null;
		/** The unique identifier of the original referenced record */
		readableId?: string | null;
		attributes?: IroncladUpdateAnObligationEntityProperties | null;
	} | null;
};

/** A text-type record property */
export type IroncladUpdateAnObligationRecordPropertyString = {
	/** The data type of the property */
	type?: string | null;
	/** The string value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

export type IroncladUpdateAnObligationRecordPropertyType =
	| IroncladUpdateAnObligationRecordPropertyString
	| IroncladUpdateAnObligationRecordPropertyNumber
	| IroncladUpdateAnObligationRecordPropertyBoolean
	| IroncladUpdateAnObligationRecordPropertyDate
	| IroncladUpdateAnObligationRecordPropertyDuration
	| IroncladUpdateAnObligationRecordPropertyEmail
	| IroncladUpdateAnObligationRecordPropertyMonetaryAmount
	| IroncladUpdateAnObligationRecordPropertyClause
	| IroncladUpdateAnObligationRecordPropertyPlaybookClause
	| IroncladUpdateAnObligationRecordPropertyAddress
	| IroncladUpdateAnObligationRecordPropertyArray
	| IroncladUpdateAnObligationRecordPropertyReference;

/** A custom clause language position */
export type IroncladUpdateRecordMetadataClauseLanguagePositionCustom = {
	/** The source type of the custom clause */
	type?: string | null;
};

/** A playbook clause language position */
export type IroncladUpdateRecordMetadataClauseLanguagePositionPlaybook = {
	/** The source type of the playbook clause */
	type?: string | null;
	/** The name of the playbook clause */
	name?: string | null;
	/** Whether the playbook clause is the preferred language */
	preferred?: boolean | null;
};

/** The entity properties associated with the entity */
export type IroncladUpdateRecordMetadataEntityProperties = Record<
	string,
	IroncladUpdateRecordMetadataEntityPropertyType
>;

export type IroncladUpdateRecordMetadataEntityPropertyType =
	| IroncladUpdateRecordMetadataRecordPropertyString
	| IroncladUpdateRecordMetadataRecordPropertyNumber
	| IroncladUpdateRecordMetadataRecordPropertyBoolean
	| IroncladUpdateRecordMetadataRecordPropertyDate
	| IroncladUpdateRecordMetadataRecordPropertyDuration
	| IroncladUpdateRecordMetadataRecordPropertyEmail
	| IroncladUpdateRecordMetadataRecordPropertyMonetaryAmount
	| IroncladUpdateRecordMetadataRecordPropertyAddress;

/** A reference to an entity record, optionally enriched with the entity's readable id, relationship types, and attributes. Resolved elements of a multi-entity entity_references array mirror this shape. */
export type IroncladUpdateRecordMetadataEntityReferenceValue = {
	/** The unique identifier of the referenced record */
	recordId?: string | null;
	/** Optional sub-type identifier for the referenced record */
	subTypeId?: string | null;
	/** The unique identifiers of the relationship types associated with the entity */
	namedTypeIds?: Array<string> | null;
	/** The unique identifier of the referenced record */
	readableId?: string | null;
	attributes?: IroncladUpdateRecordMetadataEntityProperties | null;
};

/** Identifies the type of relationship this child record has with its parent (e.g. amendment) */
export type IroncladUpdateRecordMetadataLinkType = string;

export type IroncladUpdateRecordMetadataRecordModel = {
	/** The unique identifier of the record */
	id?: string | null;
	/** The unique Ironclad identifier of the record */
	ironcladId?: string | null;
	/** The record type id. The same id is returned as `recordType` by the Workflows API, so records and workflows can be matched on record type. */
	type?: string | null;
	/** The human-readable label for the record type (`type`), for example "Consulting Agreement". Omitted when the record type has no display label; it is never returned as an empty string. */
	typeDisplayName?: string | null;
	/** The name of the record */
	name?: string | null;
	/** The date (ISO8601 format) the record was last updated */
	lastUpdated?: string | null;
	properties?: IroncladUpdateRecordMetadataRecordProperties | null;
	/** The attachments associated with the record keyed by the attachment key */
	attachments?: Record<
		string,
		{
			/** The name of the attachment */
			filename?: string | null;
			/** The content type of the attachment */
			contentType?: string | null;
			/** The URL to download the attachment via the public API */
			href?: string | null;
			/** The SHA-256 hash of the attachment's contents, as a hex string. Use this to detect whether an attachment changed without downloading it. */
			fileHash?: string | null;
			/** The algorithm used to compute `fileHash`. */
			hashAlgorithm?: string | null;
		}
	> | null;
	/** The unique identifiers for the linked records */
	links?: Array<{
		/** The unique identifier of the linked record */
		recordId?: string | null;
	}> | null;
	/** The unique identifier of the parent record */
	parentId?: string | null;
	parentLinkType?: IroncladUpdateRecordMetadataLinkType | null;
	/** The unique identifiers of the child records */
	childIds?: Array<string> | null;
	/** A record or contract status indicates whether a contract is active or inactive in addition to a sub-status calculated based on the contract's lifecycle data such as the effective date, expiration date, and auto-renewal type etc. For a detailed description of contract statuses reference this… */
	contractStatus?: {
		/** Base status of a contract. */
		status?: string | null;
		/** A detailed sub-status of a contract calculated based on the lifecycle properties. */
		enhancedStatus?: string | null;
		/** Duration remaining for the current status. */
		remainingDuration?: string | null;
		/** Date when the current contract status went into effect. */
		eventDate?: string | null;
		/** Human readable message regarding the contract status. */
		message?: string | null;
	} | null;
	/** The origin of how the record was created */
	source?:
		| (
				| IroncladUpdateRecordMetadataSourcedFromWorkflow
				| IroncladUpdateRecordMetadataSourcedFromImportProject
				| IroncladUpdateRecordMetadataSourcedFromSingleImport
				| IroncladUpdateRecordMetadataSourcedFromClickwrap
				| IroncladUpdateRecordMetadataSourcedFromConnector
				| IroncladUpdateRecordMetadataSourcedFromIntegration
				| IroncladUpdateRecordMetadataSourcedFromContract
				| IroncladUpdateRecordMetadataSourcedFromMetadataImport
				| IroncladUpdateRecordMetadataSourcedFromAiChat
				| IroncladUpdateRecordMetadataSourcedFromAiExtraction
		  )
		| null;
	/** The unique identifiers of amendment records that amend this record */
	amendments?: Array<string> | null;
};

/** The record properties associated with the record */
export type IroncladUpdateRecordMetadataRecordProperties = Record<
	string,
	IroncladUpdateRecordMetadataRecordPropertyType
>;

/** An address-type record property */
export type IroncladUpdateRecordMetadataRecordPropertyAddress = {
	/** The data type of the property */
	type?: string | null;
	/** The address */
	value?: {
		/** Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Locality (City, Town, etc) */
		locality?: string | null;
		/** Country */
		country?: string | null;
		/** Region (State, Province, etc) */
		region?: string | null;
		/** Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
	/** The original address before amendment (only present when property is amended) */
	originalValue?: {
		/** Original Address Lines (Street, Apt., etc.) */
		lines?: Array<string> | null;
		/** Original Locality (City, Town, etc) */
		locality?: string | null;
		/** Original Country */
		country?: string | null;
		/** Original Region (State, Province, etc) */
		region?: string | null;
		/** Original Postcode (ZIP code, etc) */
		postcode?: string | null;
		/** A raw original address string, useful when address is not stored in a structured way */
		raw?: string | null;
	} | null;
};

/** An array-type record property */
export type IroncladUpdateRecordMetadataRecordPropertyArray = {
	/** The data type of the property */
	type?: string | null;
	value?: Array<
		| string
		| {
				recordId?: string | null;
				/** The entity's role on the record: the id of one of the company's entity relationship types. On writes, a sent subTypeId that is one of those ids is written as sent. Any other subTypeId is ignored, as if it weren't sent. Leave it out to keep the role already stored for that entity. A newly added… */
				subTypeId?: string | null;
				namedTypeIds?: Array<string> | null;
				readableId?: string | null;
				attributes?: Record<string, IroncladJsonValue> | null;
		  }
	> | null;
};

/** A true/false boolean-type record property */
export type IroncladUpdateRecordMetadataRecordPropertyBoolean = {
	/** The data type of the property */
	type?: string | null;
	/** The boolean value of the property */
	value?: boolean | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: boolean | null;
};

/** A clause-type record property */
export type IroncladUpdateRecordMetadataRecordPropertyClause = {
	/** The data type of the property */
	type?: string | null;
	/** The clause value of the property */
	value?: {
		/** The source of the clause property */
		source?: string | null;
		/** The string key denoting which type of clause used */
		clauseType?: string | null;
		/** The actual paragraph text used */
		clauseText?: string | null;
		/** The unique identifier of the document that contains the clause */
		documentId?: string | null;
		/** The position of the clause in the document */
		languagePosition?:
			| (
					| IroncladUpdateRecordMetadataClauseLanguagePositionCustom
					| IroncladUpdateRecordMetadataClauseLanguagePositionPlaybook
			  )
			| null;
		/** The autoML style formatted location of the clause in the document */
		documentLocation?: {
			/** The position in the document where the clause begins */
			startOffset?: number | null;
			/** The position in the document where the clause ends */
			endOffset?: number | null;
			/** The bounding polygon of the clause in the document */
			boundingPoly?: Array<{
				/** The x coordinate of the bounding polygon */
				x?: number | null;
				/** The y coordinate of the bounding polygon */
				y?: number | null;
			}> | null;
			/** The page number of the clause in the document */
			pageNumber?: number | null;
		} | null;
	} | null;
};

/** A date-type record property */
export type IroncladUpdateRecordMetadataRecordPropertyDate = {
	/** The data type of the property */
	type?: string | null;
	/** The date value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A duration-type record property */
export type IroncladUpdateRecordMetadataRecordPropertyDuration = {
	/** The data type of the property */
	type?: string | null;
	/** The duration value of the property in ISO8601 format */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** An email-type record property */
export type IroncladUpdateRecordMetadataRecordPropertyEmail = {
	/** The data type of the property */
	type?: string | null;
	/** The email value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

/** A monetary amount-type record property */
export type IroncladUpdateRecordMetadataRecordPropertyMonetaryAmount = {
	/** The data type of the property */
	type?: string | null;
	/** The monetary amount value of the property */
	value?: {
		/** The currency of the monetary value in ISO 4217 format */
		currency?: string | null;
		/** The amount of the monetary value */
		amount?: number | null;
	} | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: {
		/** The currency of the original monetary value in ISO 4217 format */
		currency?: string | null;
		/** The original amount of the monetary value */
		amount?: number | null;
	} | null;
};

/** A number-type record property */
export type IroncladUpdateRecordMetadataRecordPropertyNumber = {
	/** The data type of the property */
	type?: string | null;
	/** The number value of the property, which may be a decimal. Built-in record duration and turn-time properties (`workflowProcessAttributes_*Duration`, `workflowTurnTrackingTimeWith*`, `workflowAverageTurnTimeWith*`) are in milliseconds and can exceed 2,147,483,647, so store them as 64-bit integers… */
	value?: number | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: number | null;
};

/** A playbook-based clause-type record property */
export type IroncladUpdateRecordMetadataRecordPropertyPlaybookClause = {
	/** The data type of the property */
	type?: string | null;
	/** The playbook clause name */
	value?: string | null;
};

/** A reference-type record property that points to another record */
export type IroncladUpdateRecordMetadataRecordPropertyReference = {
	/** The data type of the property */
	type?: string | null;
	value?: IroncladUpdateRecordMetadataEntityReferenceValue | null;
	/** The original reference value before amendment (only present when property is amended) */
	originalValue?: {
		/** The unique identifier of the original referenced record */
		recordId?: string | null;
		/** Optional sub-type identifier for the original referenced record */
		subTypeId?: string | null;
		/** The unique identifiers of the relationship types associated with the original entity */
		namedTypeIds?: Array<string> | null;
		/** The unique identifier of the original referenced record */
		readableId?: string | null;
		attributes?: IroncladUpdateRecordMetadataEntityProperties | null;
	} | null;
};

/** A text-type record property */
export type IroncladUpdateRecordMetadataRecordPropertyString = {
	/** The data type of the property */
	type?: string | null;
	/** The string value of the property */
	value?: string | null;
	/** The original value of the property before amendment (only present when property is amended) */
	originalValue?: string | null;
};

export type IroncladUpdateRecordMetadataRecordPropertyType =
	| IroncladUpdateRecordMetadataRecordPropertyString
	| IroncladUpdateRecordMetadataRecordPropertyNumber
	| IroncladUpdateRecordMetadataRecordPropertyBoolean
	| IroncladUpdateRecordMetadataRecordPropertyDate
	| IroncladUpdateRecordMetadataRecordPropertyDuration
	| IroncladUpdateRecordMetadataRecordPropertyEmail
	| IroncladUpdateRecordMetadataRecordPropertyMonetaryAmount
	| IroncladUpdateRecordMetadataRecordPropertyClause
	| IroncladUpdateRecordMetadataRecordPropertyPlaybookClause
	| IroncladUpdateRecordMetadataRecordPropertyAddress
	| IroncladUpdateRecordMetadataRecordPropertyArray
	| IroncladUpdateRecordMetadataRecordPropertyReference;

/** Record created from an AI chat */
export type IroncladUpdateRecordMetadataSourcedFromAiChat = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the AI chat that created the record */
	chatId?: string | null;
};

/** Entity created by AI entity extraction from a contract */
export type IroncladUpdateRecordMetadataSourcedFromAiExtraction = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the bulk extraction run that created the record */
	bulkRunId?: string | null;
};

/** Record created from a clickwrap agreement */
export type IroncladUpdateRecordMetadataSourcedFromClickwrap = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the clickwrap agreement that created the record */
	clickwrapId?: string | null;
};

/** Record created from a connector integration */
export type IroncladUpdateRecordMetadataSourcedFromConnector = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the connector integration that created the record */
	connectorId?: string | null;
};

/** Record created from a contract (typically an obligation) */
export type IroncladUpdateRecordMetadataSourcedFromContract = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the contract that created the record */
	contractId?: string | null;
};

/** Record created from an import project */
export type IroncladUpdateRecordMetadataSourcedFromImportProject = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the import project that created the record */
	importId?: string | null;
};

/** Record created from an integration */
export type IroncladUpdateRecordMetadataSourcedFromIntegration = {
	/** The source type of the record */
	type?: string | null;
	/** The name of the integration that created the record */
	integrationName?: string | null;
};

/** Record created from a metadata import */
export type IroncladUpdateRecordMetadataSourcedFromMetadataImport = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the metadata import that created the record */
	metadataImportId?: string | null;
};

/** Record created from a single import */
export type IroncladUpdateRecordMetadataSourcedFromSingleImport = {
	/** The source type of the record */
	type?: string | null;
};

/** Record created from an Ironclad workflow */
export type IroncladUpdateRecordMetadataSourcedFromWorkflow = {
	/** The source type of the record */
	type?: string | null;
	/** The unique identifier of the workflow that created the record. While that workflow is active or paused, it overwrites changes made to the record. See [Workflows and Records](https://developer.ironcladapp.com/docs/workflows-and-records). */
	workflowId?: string | null;
};

export type IroncladUpdateScheduledSignatureRequestBaseSignStatusSigner = {
	/** The signer's name. */
	name?: string | null;
	/** The signer's email. */
	email?: string | null;
	/** The role name associated with the signer. */
	roleName?: string | null;
	/** The status of the signer's action on the request. */
	status?: string | null;
	/** Indicates if the document was physically signed by the signer and then uploaded. */
	isWetSigned?: boolean | null;
	delegates?: Array<{
		/** The delegate's name. */
		name?: string | null;
		/** The delegate's email. */
		email?: string | null;
	}> | null;
	/** Indicates the order in which a signer signs when signing is sequential. NOTE: If a signer signs with wet signature, their routing order is denoted as -1. */
	routingOrder?: number | null;
	/** Indicates whether this signer signs outside of Ironclad. When true, the signer is excluded from the eSignature request and the workflow waits for their signature to be uploaded. */
	signsOutsideIronclad?: boolean | null;
};

export type IroncladUpdateScheduledSignatureRequestSignStatusExternalSigner =
	IroncladUpdateScheduledSignatureRequestBaseSignStatusSigner & {
		/** Indicates an external signer. */
		type?: string | null;
	};

export type IroncladUpdateScheduledSignatureRequestSignStatusInternalSigner =
	IroncladUpdateScheduledSignatureRequestBaseSignStatusSigner & {
		/** Indicates an internal Ironclad user. */
		type?: string | null;
		/** The user ID associated with the signer. */
		userId?: string | null;
	};

export type IroncladUpdateScheduledSignatureRequestSignStatusModel = {
	/** All signers associated with the workflow. */
	signers?: Array<
		| IroncladUpdateScheduledSignatureRequestSignStatusInternalSigner
		| IroncladUpdateScheduledSignatureRequestSignStatusExternalSigner
	> | null;
	/** Indicates if routing is sequential (signatures collected in order) or parallel (all signers receive request simultaneously). */
	routing?: string | null;
	/** Indicates the status of the signature request. NOTE: If status is 'action_required,' that means signature tags are missing for document. */
	status?: string | null;
	/** Indicates if the document requires a signed document to be uploaded. */
	requireSignedDocumentUpload?: boolean | null;
	/** Indicates the signature provider used for the signature request, if any. */
	provider?: string | null;
	/** Present when a signature request is scheduled. Only returned when status is not_sent. */
	scheduledSend?: {
		/** The ISO8601 timestamp for when the signature request is scheduled to be sent. */
		notifyAt?: string | null;
		/** Reminder configuration, if set. */
		reminder?: {
			/** Number of days before the scheduled send when the reminder email will be sent. */
			daysBefore?: number | null;
			/** The computed ISO8601 timestamp when the reminder email will be sent. */
			reminderDate?: string | null;
		} | null;
	} | null;
};

export type IroncladUpdateSignerBaseSignStatusSigner = {
	/** The signer's name. */
	name?: string | null;
	/** The signer's email. */
	email?: string | null;
	/** The role name associated with the signer. */
	roleName?: string | null;
	/** The status of the signer's action on the request. */
	status?: string | null;
	/** Indicates if the document was physically signed by the signer and then uploaded. */
	isWetSigned?: boolean | null;
	delegates?: Array<{
		/** The delegate's name. */
		name?: string | null;
		/** The delegate's email. */
		email?: string | null;
	}> | null;
	/** Indicates the order in which a signer signs when signing is sequential. NOTE: If a signer signs with wet signature, their routing order is denoted as -1. */
	routingOrder?: number | null;
	/** Indicates whether this signer signs outside of Ironclad. When true, the signer is excluded from the eSignature request and the workflow waits for their signature to be uploaded. */
	signsOutsideIronclad?: boolean | null;
};

export type IroncladUpdateSignerSignStatusExternalSigner =
	IroncladUpdateSignerBaseSignStatusSigner & {
		/** Indicates an external signer. */
		type?: string | null;
	};

export type IroncladUpdateSignerSignStatusInternalSigner =
	IroncladUpdateSignerBaseSignStatusSigner & {
		/** Indicates an internal Ironclad user. */
		type?: string | null;
		/** The user ID associated with the signer. */
		userId?: string | null;
	};

/** The author of an activity feed item */
export type IroncladUpdateWorkflowSignaturePacketActivityFeedAuthor =
	| IroncladUpdateWorkflowSignaturePacketInternalActivityFeedAuthor
	| IroncladUpdateWorkflowSignaturePacketExternalActivityFeedAuthor
	| IroncladUpdateWorkflowSignaturePacketIntegrationActivityFeedAuthor
	| IroncladUpdateWorkflowSignaturePacketSystemActivityFeedAuthor;

/** An external author of an activity feed item (typically a counterparty) */
export type IroncladUpdateWorkflowSignaturePacketExternalActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The company name of the author */
	companyName?: string | null;
	/** The display name of the author */
	displayName?: string | null;
	/** The email of the author */
	email?: string | null;
};

/** An integration author of an activity feed item */
export type IroncladUpdateWorkflowSignaturePacketIntegrationActivityFeedAuthor =
	{
		/** The type of author */
		type?: string | null;
		/** The display name of the integration */
		displayName?: string | null;
	};

/** An internal author of an activity feed item */
export type IroncladUpdateWorkflowSignaturePacketInternalActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The company name of the author */
	companyName?: string | null;
	/** The display name of the author */
	displayName?: string | null;
	/** The email of the author */
	email?: string | null;
	/** The user ID of the author */
	userId?: string | null;
};

/** A system author of an activity feed item */
export type IroncladUpdateWorkflowSignaturePacketSystemActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The display name of the system */
	displayName?: string | null;
};

export type IroncladUpdateWorkflowSignaturePacketWorkflowDocumentModel = {
	/** The version ID of the document's latest version */
	version?: string | null;
	/** The latest version number of the document */
	versionNumber?: number | null;
	/** The name of the document with the extension */
	filename?: string | null;
	/** The unique key associated with the document */
	key?: string | null;
	/** The URL to download the document omitting the base URL */
	download?: string | null;
	/** The timestamp and author of the last modification to the document */
	lastModified?: {
		/** The timestamp of the last modification to the document (ISO 8601 format) */
		timestamp?: string | null;
		/** The author of the last modification to the document */
		author?: IroncladUpdateWorkflowSignaturePacketActivityFeedAuthor | null;
	} | null;
	/** A change-detection token for this document version. Compare it against the value you stored on your last sync of the same document to tell whether the contents changed. This is NOT a checksum of the bytes served by `download`: for zip-based formats (.docx, .xlsx) the hash covers the sorted… */
	fileHash?: string | null;
	/** The algorithm used to compute `fileHash`. */
	hashAlgorithm?: string | null;
};

/** The author of an activity feed item */
export type IroncladWorkflowUploadSignedDocumentActivityFeedAuthor =
	| IroncladWorkflowUploadSignedDocumentInternalActivityFeedAuthor
	| IroncladWorkflowUploadSignedDocumentExternalActivityFeedAuthor
	| IroncladWorkflowUploadSignedDocumentIntegrationActivityFeedAuthor
	| IroncladWorkflowUploadSignedDocumentSystemActivityFeedAuthor;

/** An external author of an activity feed item (typically a counterparty) */
export type IroncladWorkflowUploadSignedDocumentExternalActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The company name of the author */
	companyName?: string | null;
	/** The display name of the author */
	displayName?: string | null;
	/** The email of the author */
	email?: string | null;
};

/** An integration author of an activity feed item */
export type IroncladWorkflowUploadSignedDocumentIntegrationActivityFeedAuthor =
	{
		/** The type of author */
		type?: string | null;
		/** The display name of the integration */
		displayName?: string | null;
	};

/** An internal author of an activity feed item */
export type IroncladWorkflowUploadSignedDocumentInternalActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The company name of the author */
	companyName?: string | null;
	/** The display name of the author */
	displayName?: string | null;
	/** The email of the author */
	email?: string | null;
	/** The user ID of the author */
	userId?: string | null;
};

export type IroncladWorkflowUploadSignedDocumentPartialSignedResponse200 = {
	workflowId?: string | null;
	title?: string | null;
	signers?: Array<{
		name?: string | null;
		email?: string | null;
		roleName?: string | null;
		signatureStatus?: IroncladWorkflowUploadSignedDocumentSignatureStatusModel | null;
		delegates?: Array<{
			name?: string | null;
			email?: string | null;
		}> | null;
	}> | null;
	partiallySigned?: IroncladWorkflowUploadSignedDocumentWorkflowDocumentModel | null;
};

export type IroncladWorkflowUploadSignedDocumentSignatureStatusModel = {
	status?: string | null;
};

export type IroncladWorkflowUploadSignedDocumentSignedDocumentResponseModel =
	| IroncladWorkflowUploadSignedDocumentSignedResponse200
	| IroncladWorkflowUploadSignedDocumentPartialSignedResponse200;

export type IroncladWorkflowUploadSignedDocumentSignedResponse200 = {
	workflowId?: string | null;
	title?: string | null;
	signed?: IroncladWorkflowUploadSignedDocumentWorkflowDocumentModel | null;
};

/** A system author of an activity feed item */
export type IroncladWorkflowUploadSignedDocumentSystemActivityFeedAuthor = {
	/** The type of author */
	type?: string | null;
	/** The display name of the system */
	displayName?: string | null;
};

export type IroncladWorkflowUploadSignedDocumentWorkflowDocumentModel = {
	/** The version ID of the document's latest version */
	version?: string | null;
	/** The latest version number of the document */
	versionNumber?: number | null;
	/** The name of the document with the extension */
	filename?: string | null;
	/** The unique key associated with the document */
	key?: string | null;
	/** The URL to download the document omitting the base URL */
	download?: string | null;
	/** The timestamp and author of the last modification to the document */
	lastModified?: {
		/** The timestamp of the last modification to the document (ISO 8601 format) */
		timestamp?: string | null;
		/** The author of the last modification to the document */
		author?: IroncladWorkflowUploadSignedDocumentActivityFeedAuthor | null;
	} | null;
	/** A change-detection token for this document version. Compare it against the value you stored on your last sync of the same document to tell whether the contents changed. This is NOT a checksum of the bytes served by `download`: for zip-based formats (.docx, .xlsx) the hash covers the sorted… */
	fileHash?: string | null;
	/** The algorithm used to compute `fileHash`. */
	hashAlgorithm?: string | null;
};

export type IroncladOperationInputs = {
	'attributeSources.launchWorkflow': {
		/** The unique identifier of the attribute source configuration. */
		sourceId: string;
		/** Salesforce sources only. The Salesforce record ID. Not used for Coupa sources, which derive the external ID from the request body. */
		externalId?: string;
		/** Coupa-specific parameter that determines the launch flow type. */
		approvalType?: 'LaunchContract';
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
	};
	'attributeSources.refreshWorkflow': {
		/** The unique identifier of the attribute source configuration. */
		sourceId: string;
		/** Salesforce sources only. The Salesforce record ID. Not used for Coupa sources, which derive the external ID from the request body. */
		externalId?: string;
		/** Coupa-specific parameter that determines the refresh flow type. */
		approvalType?: 'ContractExecution';
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
	};
	'entities.create': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The name of the Entity. */
		name: string;
		relationshipTypeKey?: IroncladCreateAnEntityRelationshipTypeKeyInput;
		/** The status of the entity */
		status?: 'ACTIVE' | 'INACTIVE';
		/** A key:value map of properties to add. The two below are examples. More details on the properties can be found in the [Entity Properties](https://support.ironcladapp.com/hc/en-us/articles/28005038398231-Create-Manage-Relationship-Types-and-Entity-Properties) article. */
		properties?: Record<string, IroncladCreateAnEntityRecordPropertyTypeInput>;
		/** Object containing Record IDs or Ironclad IDs to be set as the parent of the current record. */
		parent?: {
			/** For post entity */
			recordId: string;
		};
	};
	'entities.delete': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The ID or Ironclad ID of the Entity to delete. */
		id: string;
	};
	'entities.get': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The ID or Ironclad ID of the Entity to fetch. */
		id: string;
	};
	'entities.list': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** A limit of the number of results to return. */
		pageSize?: number;
		/** Filter entities using a formula. The entity property ID should be enclosed in brackets `[ ]` and the value should be enclosed in single quotes `' '`. Entity properties can be identified using the [Get All Entity Relationship… */
		filter?: string;
		/** Free-text search across all entity properties, matching the in-app search. Combined with `filter` and any other parameters using logical AND. Maximum 1000 characters. */
		search?: string;
		/** The field to sort Entities. Only one field is supported in the sort operation. Default is `name`. */
		sortField?: 'name' | 'lastUpdated';
		/** The direction the entities are sorted by in correlation with the `sortField`. Default is `DESC`. */
		sortDirection?: 'ASC' | 'DESC';
	};
	'entities.listIds': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** A limit of the number of results to return. The identifier-only endpoints return a small, fixed amount of data per result, so they support a much larger page size than the corresponding list endpoints. */
		pageSize?: number;
		/** Filter entities using a formula. The entity property ID should be enclosed in brackets `[ ]` and the value should be enclosed in single quotes `' '`. Entity properties can be identified using the [Get All Entity Relationship… */
		filter?: string;
		/** Free-text search across all entity properties, matching the in-app search. Combined with `filter` and any other parameters using logical AND. Maximum 1000 characters. */
		search?: string;
		/** The field to sort Entities. Only one field is supported in the sort operation. */
		sortField?: 'name' | 'lastUpdated';
		/** The direction the results are sorted by in correlation with the `sortField`. */
		sortDirection?: 'ASC' | 'DESC';
	};
	'entities.update': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The ID or Ironclad ID of the Entity to update. */
		id: string;
		/** The name of the Entity. */
		name?: string;
		relationshipTypeKey?: IroncladUpdateAnEntityRelationshipTypeKeyInput;
		/** The status of the entity */
		status?: 'ACTIVE' | 'INACTIVE';
		/** A key:value map of properties to add. More details on the properties can be found in the [Entity Properties](https://support.ironcladapp.com/hc/en-us/articles/28005038398231-Create-Manage-Relationship-Types-and-Entity-Properties) article. */
		addProperties?: Record<
			string,
			IroncladUpdateAnEntityRecordPropertyTypeInput
		>;
		/** List of entity property ids to be removed from the entity record if they exist. */
		removeProperties?: Array<string>;
		/** Object containing Record ID or Ironclad ID to be set as the parent of the current entity. */
		setParent?: {
			recordId: string;
		};
		/** Boolean flag to indicate if the parent id should be removed for the current entity. */
		removeParent?: boolean;
	};
	'entityRelationshipTypes.list': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
	};
	'exports.create': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** string for record type. Example: `workflow_activities` */
		exportType: 'workflow_activities' | 'audit_log';
		/** Starting date (ISO8601 format) of data to be included in the export. Example: `2016-11-17T00:37:22.318Z` */
		startDate?: string;
		/** Starting date (ISO8601 format) of data to be included in the export. Example: `2016-11-17T00:37:22.318Z` */
		endDate?: string;
		/** File format for the export. CSV is the default. */
		exportFormat?: 'CSV' | 'JSON';
		/** An optional boolean value to enable a signed url for downloading the exported file. If not provided, defaults to false. */
		signedUrlEnabled?: boolean;
		/** Each `exportType` may have additional export configurations specific to this type of export. Use one of the following `exportConfigs` schemas: */
		exportConfigs?:
			| IroncladExportDataExportConfigWorkflowActivitiesInput
			| IroncladExportDataExportConfigAuditLogInput;
	};
	'exports.download': {
		/** The job id to be checked. */
		jobId: string;
	};
	'exports.get': {
		/** The job id to be checked. */
		jobId: string;
	};
	'obligationInstances.list': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The ID or Ironclad ID of the source obligation whose instances to list. */
		id: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** A limit of the number of results to return. */
		pageSize?: number;
	};
	'obligationTypes.list': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
	};
	'obligations.create': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The name of the obligation */
		name: string;
		/** A key:value map of values to set for the obligation's existing properties. This assigns values to properties already defined on the obligation's type; it cannot create new obligation properties (a schema-level change made in Ironclad, not through this API). More details on the properties can be… */
		properties?: Record<
			string,
			IroncladCreateAnObligationRecordPropertyTypeInput
		>;
		obligationTypeKey: IroncladCreateAnObligationObligationTypeKeyInput;
		/** The ID of the contract to create the new obligation as a child of. Accepts either the contract's readable ID (its `ironcladId`, e.g. "IC-6", as returned by the records and obligations read endpoints) or its internal record ID. When creating a triggered instance (`sourceObligationId` is present),… */
		parentId: string;
		/** The ID of an existing source obligation to record a new triggered occurrence (instance) of. When set, this request creates an occurrence rather than a standalone obligation, and `status`, `dueDate`, and `assigneeUserId` become required. This is distinct from `parentId`, which identifies the… */
		sourceObligationId?: string;
		/** Human-readable description of the obligation. Only valid when creating a triggered instance (`sourceObligationId` is present). */
		description?: string;
		/** The status of the obligation instance. Required when `sourceObligationId` is present; must be omitted otherwise. Valid values are the obligation's instance statuses (for example `NOT_STARTED`, `IN_PROGRESS`, `OVERDUE`, `COMPLETED`, `WAIVED`, `CANCELLED`); the set available depends on the… */
		status?: string;
		/** The due date for the obligation instance (yyyy-MM-dd). Required when `sourceObligationId` is present; must be omitted otherwise. */
		dueDate?: string;
		/** The ID of the user assigned to the obligation instance. Required when `sourceObligationId` is present; must be omitted otherwise. */
		assigneeUserId?: string;
	};
	'obligations.delete': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The ID or Ironclad ID of the Obligation to delete. */
		id: string;
	};
	'obligations.get': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The ID or Ironclad ID of the Obligation to fetch. */
		id: string;
	};
	'obligations.list': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** A limit of the number of results to return. */
		pageSize?: number;
		/** Filter obligations using a formula. The obligation property ID should be enclosed in brackets `[ ]` and the value should be enclosed in single quotes `' '`. Supported formula operations include the following with documentation found [here](/reference/filter-query-param): <ul> <li>Equals /… */
		filter?: string;
		/** Free-text search across all obligation properties, matching the in-app search. Combined with `filter` and any other parameters using logical AND. Maximum 1000 characters. */
		search?: string;
		/** The field to sort by. Default is 'name'. */
		sortField?: 'name' | 'lastUpdated';
		/** The direction to sort by. Default is 'DESC'. */
		sortDirection?: 'ASC' | 'DESC';
		/** Set to `occurrences` to add `occurrences` (each source obligation's first 5 occurrences, ordered by due date with undated last) and `occurrenceCount` (its total) to every obligation in the list. */
		include?: 'occurrences';
	};
	'obligations.update': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The ID or Ironclad ID of the Obligation to update. */
		id: string;
		/** Set to the instance's source obligation ID to indicate that the path `id` refers to a triggered instance, so its instance fields (`status`, `dueDate`, `assigneeUserId`, `description`) can be updated. Omit it to update a source obligation. Requires triggered obligations to be enabled for your… */
		sourceObligationId?: string;
		/** The name of the obligation */
		name?: string;
		/** A key:value map of values to set for the obligation's existing properties. This assigns values to properties already defined on the obligation's type; it cannot create new obligation properties (a schema-level change made in Ironclad, not through this API). More details on the properties can be… */
		addProperties?: Record<
			string,
			IroncladUpdateAnObligationRecordPropertyTypeInput
		>;
		/** A list of property keys to remove from the obligation. More details on the properties can be found in the [Obligation Properties](https://support.ironcladapp.com/hc/en-us/articles/41818852156311-Obligation-Properties) article. */
		removeProperties?: Array<string>;
		obligationTypeKey?: IroncladUpdateAnObligationObligationTypeKeyInput;
		/** The status of the obligation instance. Mutable only on instances (obligations that have a source obligation) and rejected on source obligations; include `sourceObligationId` to target an instance. Valid values are the obligation's instance statuses; the set available depends on the obligation's… */
		status?: string;
		/** The due date (yyyy-MM-dd). Mutable only on instances and rejected on source obligations; include `sourceObligationId` to target an instance. Not editable on recurring instances. */
		dueDate?: string;
		/** The ID of the user assigned to the obligation. Mutable only on instances and rejected on source obligations; include `sourceObligationId` to target an instance. */
		assigneeUserId?: string;
		/** Human-readable description of the obligation. Mutable only on instances and rejected on source obligations; include `sourceObligationId` to target an instance. */
		description?: string;
	};
	'recordActions.run': {
		/** The ID or Ironclad ID of the Record. For an explanation of Record IDs or Ironclad IDs and how to find them, see [Getting Started](https://developer.ironcladapp.com/reference/getting-started-api). */
		id: string;
		/** The action type to run on the contract. */
		type:
			| 'activate'
			| 'terminate'
			| 'supersede'
			| 'extend'
			| 'cancelAutoRenewal'
			| 'editRenewal'
			| 'undo';
		properties?:
			| ({
					/** This is the number of days of notice that needs to be given before this agreement can be terminated. */
					standard_terminationNoticePeriod?: {
						type: 'duration';
						value: string;
					};
					/** Effective date is when this agreement begins and is considered active. If effective date is not defined then the executed date of the agreement is used to mark the contract as active. */
					effectiveDate?: {
						type: 'date';
						value: string;
					};
			  } & IroncladRunAnActionOnARecordRenewalContractActionPropertiesInput &
					IroncladRunAnActionOnARecordRenewalTypeContractActionPropertiesInput &
					IroncladRunAnActionOnARecordEffectiveContractActionPropertiesInput)
			| {
					/** The date when the contract was terminated. */
					standard_terminatedDate: {
						type: 'date';
						value: string;
					};
					/** The effective date of the contract termination. */
					standard_terminationEffectiveDate: {
						type: 'date';
						value: string;
					};
					/** The record ID for the contract that terminated this contract. */
					standard_terminatingRecordId?: {
						type: 'string';
						value: string;
					};
			  }
			| {
					/** Superseded Date */
					standard_supersededDate: {
						type: 'date';
						value: string;
					};
					/** Supersession Effective Date */
					standard_supersessionEffectiveDate: {
						type: 'date';
						value: string;
					};
					/** The record ID for the contract that has superseded this contract. */
					standard_supersedingRecordId?: {
						type: 'string';
						value: string;
					};
			  }
			| IroncladRunAnActionOnARecordRenewalTermLengthContractActionPropertiesInput
			| (IroncladRunAnActionOnARecordRenewalContractActionPropertiesInput &
					IroncladRunAnActionOnARecordRenewalTypeContractActionPropertiesInput &
					IroncladRunAnActionOnARecordEffectiveContractActionPropertiesInput)
			| {
					/** The action type that is being undone by an undo action. */
					standard_undoObligationAction: {
						type: 'string';
						value:
							| 'activate'
							| 'terminate'
							| 'supersede'
							| 'extend'
							| 'cancelAutoRenewal'
							| 'editRenewal'
							| 'undo';
					};
			  };
	};
	'recordAttachments.create': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The ID or Ironclad ID of the Record. For an explanation of Record IDs or Ironclad IDs and how to find them, see [Getting Started](https://developer.ironcladapp.com/reference/getting-started-api). */
		id: string;
		/** The attachment key at which to store the attachment. This can be any arbitrary string. */
		key: string;
		/** When true, returns addresses as objects instead of strings. */
		addressAsObject?: boolean;
		/** Must be a binary. Base64 is not accepted at this time. */
		attachment?: FileInput;
		/** The `metadata` property's value must be `{"filename": "[YOUR_FILE_NAME]"}` */
		metadata?: {
			/** The name of the file, including a supported extension. Supported extensions: .doc, .docx, .pdf, .xls, .xlsm, .xlsx, .eml, .tif, .jpg, .png, .jpeg, .txt, .ppt, .pptx, .msg, .csv, .gif, .htm, .rtf, .xml, .asice, .adoc, .bdoc, .ddoc, .edoc, .json, .jsonl. */
			filename?: string;
		};
	};
	'recordAttachments.delete': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The ID or Ironclad ID of the Record. */
		id: string;
		/** The attachment key. */
		key: string;
	};
	'recordAttachments.download': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The ID of the Record. */
		id: string;
		/** The attachment key. */
		key: string;
	};
	'recordExports.create': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** Record types to export. Example: `["mutualNDA", "NDA"]`. A comma-separated string is also accepted. */
		types: string | Array<string>;
		/** IDs of properties to export, up to 10000. Example: `["counterpartyName", "agreementDate"]`. A comma-separated string is also accepted. */
		properties: string | Array<string>;
		/** Only export records updated strictly after this time, as an ISO-8601 date-time including a timezone, e.g. `2026-01-15T00:00:00Z`. Values without a timezone are interpreted in server time. Recent updates can take a short time to appear in exports, so for incremental syncs use a cutoff that… */
		lastUpdated?: string;
	};
	'recordExports.getStatus': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The export ID returned from the create records export endpoint. */
		exportId: IroncladGetRecordsExportStatusRecordsExportIdInput;
	};
	'recordGroupGrants.add': {
		/** The ID or Ironclad ID of the Record. For an explanation of Record IDs or Ironclad IDs and how to find them, see [Getting Started](https://developer.ironcladapp.com/reference/getting-started-api). */
		id: string;
		/** The groups to give access to. Up to 50 per request. */
		entries: Array<IroncladAddRecordGroupGrantsRecordGroupGrantRequestInput>;
	};
	'recordGroupGrants.list': {
		/** The ID or Ironclad ID of the Record. For an explanation of Record IDs or Ironclad IDs and how to find them, see [Getting Started](https://developer.ironcladapp.com/reference/getting-started-api). */
		id: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** The number of grants to return per page. */
		pageSize?: number;
	};
	'recordGroupGrants.remove': {
		/** The ID or Ironclad ID of the Record. For an explanation of Record IDs or Ironclad IDs and how to find them, see [Getting Started](https://developer.ironcladapp.com/reference/getting-started-api). */
		id: string;
		/** The Ironclad ID of the group. */
		groupId: string;
	};
	'recordImports.addDocument': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The Import Id. You can upload a record to an existing import in the repository. */
		importId: string;
		/** Must be a binary. Base64 is not accepted at this time. */
		attachment: FileInput;
		/** Upload a smart import record as an existing record type. Cannot provide alongside newRecordTypeId and newRecordTypeDisplayName. Defaults to Imported. */
		recordType: string;
		/** The record type ID for a not-yet-existing record type. Must be provided along with a newRecordTypeDisplayName */
		newRecordTypeId?: string;
		/** The display name of the new record type to create. */
		newRecordTypeDisplayName?: string;
	};
	'recordImports.create': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** Must be a binary. Base64 is not accepted at this time. */
		attachment: FileInput;
		/** Upload a smart import record as an existing record type. Cannot provide alongside newRecordTypeId and newRecordTypeDisplayName. Defaults to Imported. */
		recordType?: string;
		/** The record type ID for a not-yet-existing record type. Must be provided along with a newRecordTypeDisplayName */
		newRecordTypeId?: string;
		/** The display name of the new record type to create. */
		newRecordTypeDisplayName?: string;
	};
	'recordImports.getPredictions': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The ID of the Record for prediction status. */
		recordId?: string;
		/** The ID of the Import for prediction statuses. */
		importId?: string;
	};
	'recordUserGrants.add': {
		/** The ID or Ironclad ID of the Record. For an explanation of Record IDs or Ironclad IDs and how to find them, see [Getting Started](https://developer.ironcladapp.com/reference/getting-started-api). */
		id: string;
		/** The users to give access to. Up to 50 per request. */
		entries: Array<IroncladAddRecordUserGrantsRecordUserGrantRequestInput>;
	};
	'recordUserGrants.list': {
		/** The ID or Ironclad ID of the Record. For an explanation of Record IDs or Ironclad IDs and how to find them, see [Getting Started](https://developer.ironcladapp.com/reference/getting-started-api). */
		id: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** The number of grants to return per page. */
		pageSize?: number;
	};
	'recordUserGrants.remove': {
		/** The ID or Ironclad ID of the Record. For an explanation of Record IDs or Ironclad IDs and how to find them, see [Getting Started](https://developer.ironcladapp.com/reference/getting-started-api). */
		id: string;
		/** The Ironclad ID of the user. */
		userId: string;
	};
	'records.create': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** When true, returns addresses as objects instead of strings. */
		addressAsObject?: boolean;
		/** The type of record to be created. You can view available record types by retrieving records metadata. */
		type: string;
		/** The name of the record. */
		name: string;
		/** Object containing key/value pairs of metadata attached to the record. The key you specify must have a value with a supported type as outlined in the Supported Property Types section. */
		properties: {
			/** The date of the agreement. */
			agreementDate?: {
				type?: string;
				/** UTC date (e.g. `2018-05-08T00:00:00-07:00`) */
				value?: string;
			};
			/** The name of the counterparty. */
			counterpartyName?: {
				type?: string;
				/** The name of the counterparty. */
				value?: string;
			};
			/** The monetary value of the contract. */
			contractValue?: {
				type?: string;
				/** The monetary amount value */
				value?: {
					/** The currency in ISO 4217 format */
					currency: string;
					/** The monetary amount */
					amount: number;
				};
			};
		};
		links?: Array<IroncladCreateARecordRecordPropertyLinkModelInput>;
		parent?: IroncladCreateARecordRecordParentModelInput;
		propertiesToAmend?: IroncladCreateARecordPropertiesToAmendInput;
		/** List of objects containing the Record IDs or Ironclad IDs of the records to be set as child records of the current record. */
		children?: Array<IroncladCreateARecordRecordPropertyLinkModelInput>;
	};
	'records.delete': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The ID or Ironclad ID of the Record. */
		id: string;
	};
	'records.downloadSpreadsheet': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** Comma separated list of record types to export. Example: `mutualNDA,NDA` */
		types: string;
		/** IDs of properties to export, comma separated. Example: `counterpartyName,agreementDate` */
		properties: string;
	};
	'records.get': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** Indicates whether to fully hydrate related entities (true) or return minimal information (false). */
		hydrateEntities?: boolean;
		/** When true, returns addresses as objects instead of strings. */
		addressAsObject?: boolean;
		/** The ID or Ironclad ID of the Record. */
		id: string;
	};
	'records.list': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** A limit of the number of results to return. */
		pageSize?: number;
		/** Indicates whether to fully hydrate related entities (true) or return minimal information (false). */
		hydrateEntities?: boolean;
		/** Comma separated (no spaces) record types to export. Use the [Retrieve Records Schema](https://developer.ironcladapp.com/reference/list-all-records-metadata) endpoint to retrieve a list of types. */
		types?: string;
		/** Get records updated since (UTC) */
		lastUpdated?: string;
		/** Filter records using a formula. The record property ID should be enclosed in brackets `[ ]` and the value should be enclosed in single quotes `' '`. Record properties can be identified using the [Retrieve Records Schema](https://developer.ironcladapp.com/reference/list-all-records-metadata)… */
		filter?: string;
		/** Free-text search across all record properties, matching the in-app search. Combined with `filter` and any other parameters using logical AND. Maximum 1000 characters. */
		search?: string;
		/** The field to sort Records. Only one field is supported in the sort operation. */
		sortField?: 'agreementDate' | 'name' | 'lastUpdated';
		/** The direction the records are sorted by in correlation with the `sortField`. */
		sortDirection?: 'ASC' | 'DESC';
		/** When true, returns addresses as objects instead of strings. */
		addressAsObject?: boolean;
	};
	'records.listIds': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** A limit of the number of results to return. The identifier-only endpoints return a small, fixed amount of data per result, so they support a much larger page size than the corresponding list endpoints. */
		pageSize?: number;
		/** Comma separated (no spaces) record types to export. Use the [Retrieve Records Schema](https://developer.ironcladapp.com/reference/list-all-records-metadata) endpoint to retrieve a list of types. */
		types?: string;
		/** Get records updated since (UTC) */
		lastUpdated?: string;
		/** Filter records using a formula. The record property ID should be enclosed in brackets `[ ]` and the value should be enclosed in single quotes `' '`. Record properties can be identified using the [Retrieve Records Schema](https://developer.ironcladapp.com/reference/list-all-records-metadata)… */
		filter?: string;
		/** Free-text search across all record properties, matching the in-app search. Combined with `filter` and any other parameters using logical AND. Maximum 1000 characters. */
		search?: string;
		/** The field to sort Records. Only one field is supported in the sort operation. */
		sortField?: 'agreementDate' | 'name' | 'lastUpdated';
		/** The direction the results are sorted by in correlation with the `sortField`. */
		sortDirection?: 'ASC' | 'DESC';
	};
	'records.listMetadata': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
	};
	'records.replace': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** When true, returns addresses as objects instead of strings. */
		addressAsObject?: boolean;
		/** The ID or Ironclad ID of the Record. */
		id: string;
		/** The type of record to be created. You can view available record types by retrieving records metadata. */
		type: string;
		/** The name of the record. */
		name: string;
		/** Object containing key/value pairs of metadata attached to the record. The key you specify must have a value with a supported type as outlined in the Supported Property Types section. */
		properties: {
			/** The date of the agreement. */
			agreementDate?: {
				type?: string;
				/** UTC date (e.g. `2018-05-08T00:00:00-07:00`) */
				value?: string;
			};
			/** The name of the counterparty. */
			counterpartyName?: {
				type?: string;
				/** The name of the counterparty. */
				value?: string;
			};
		};
		parent?: IroncladReplaceARecordRecordParentModelInput;
		propertiesToAmend?: IroncladReplaceARecordPropertiesToAmendInput;
		/** List of objects containing the Record IDs or Ironclad IDs of the records to be set as child records of the current record. */
		children?: Array<IroncladReplaceARecordRecordPropertyLinkModelInput>;
	};
	'records.update': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** When true, returns addresses as objects instead of strings. */
		addressAsObject?: boolean;
		/** The ID or Ironclad ID of the Record. */
		id: string;
		/** The type of Record. */
		type?: string;
		/** The name of the Record. */
		name?: string;
		/** A key:value map of properties to add. The two below are examples. */
		addProperties?: {
			counterpartyName?: {
				type: string;
				value: string;
			};
			agreementDate?: {
				type: string;
				value: string;
			};
		};
		/** List of record property ids to be removed (e.g., ['counterpartyAddress', 'agreementExpirationDate']) */
		removeProperties?: Array<string>;
		/** List of objects containing the Record IDs or Ironclad IDs of the records to link. For an explanation of Record IDs or Ironclad IDs and how to find them, see [Getting Started](https://developer.ironcladapp.com/reference/getting-started-api). */
		addLinks?: Array<IroncladUpdateRecordMetadataRecordPropertyLinkModelInput>;
		/** List of objects containing the Record IDs or Ironclad IDs of the record links to remove. For an explanation of Record IDs or Ironclad IDs and how to find them, see [Getting Started](https://developer.ironcladapp.com/reference/getting-started-api). */
		removeLinks?: Array<IroncladUpdateRecordMetadataRecordPropertyLinkModelInput>;
		setParent?: IroncladUpdateRecordMetadataRecordParentModelInput;
		/** List of objects containing the Record IDs or Ironclad IDs of the records to be set as child records of the current record. */
		addChildren?: Array<IroncladUpdateRecordMetadataRecordPropertyLinkModelInput>;
		/** Boolean flag to indicate if the parent id should be removed for the current record. */
		removeParent?: boolean;
		/** List of objects containing the Record IDs or Ironclad IDs of the child records to be removed from the current record. */
		removeChildren?: Array<IroncladUpdateRecordMetadataRecordPropertyLinkModelInput>;
		addPropertiesToAmend?: IroncladUpdateRecordMetadataPropertiesToAmendInput;
		/** List of property IDs to stop deriving from this amendment record to the parent record. Removes existing derived property relationships, allowing the parent record to revert to its non-amended value for those fields. */
		removePropertiesToAmend?: Array<string>;
	};
	'scheduledSignatures.create': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** The ISO8601 timestamp for when the signature request should be sent out for signature. */
		notifyAt: string;
		/** Optional reminder email to the Signature Coordinator before the scheduled send. */
		reminder?: {
			/** Number of days before the scheduled send to send the reminder email (1-7). */
			daysBefore: number;
		};
	};
	'scheduledSignatures.delete': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
	};
	'scheduledSignatures.update': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** The ISO8601 timestamp for when the signature request should be sent out for signature. */
		notifyAt?: string;
		/** Set to an object to add/update reminder, null to remove, or omit to leave unchanged. */
		reminder?: {
			/** Number of days before the scheduled send to send the reminder email (1-7). */
			daysBefore: number;
		} | null;
	};
	'webhookSubscriptions.create': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		events:
			| Array<IroncladCreateAWebhookWebhookEventInput>
			| Array<IroncladCreateAWebhookWebhookStandardEventInput>;
		targetURL: IroncladCreateAWebhookWebhookTargetURLInput;
		name?: IroncladCreateAWebhookWebhookNameInput;
		description?: IroncladCreateAWebhookWebhookDescriptionInput;
		status?: IroncladCreateAWebhookWebhookCreateStatusInput;
		filters?: IroncladCreateAWebhookWebhookFiltersInput;
		payload?: IroncladCreateAWebhookWebhookPayloadOptionsInput;
		deliveryMode?:
			| 'batched'
			| IroncladCreateAWebhookWebhookCreateDeliveryModeInput;
	};
	'webhookSubscriptions.delete': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier of the webhook */
		id: string;
	};
	'webhookSubscriptions.get': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier of the webhook */
		id: string;
	};
	'webhookSubscriptions.getVerificationKey': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
	};
	'webhookSubscriptions.list': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** A limit of the number of results to return. */
		pageSize?: number;
	};
	'webhookSubscriptions.update': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier of the webhook */
		id: string;
		/** The event types that trigger the webhook. Use `*` to receive all events (`contract_updated` excepted), although we don't recommend this, especially for environments with higher volume. */
		events?: Array<IroncladUpdateAWebhookWebhookEventInput>;
		targetURL?: IroncladUpdateAWebhookWebhookTargetURLInput;
		name?: IroncladUpdateAWebhookWebhookNameInput;
		description?: IroncladUpdateAWebhookWebhookDescriptionInput;
		status?: IroncladUpdateAWebhookWebhookStatusInputInput;
		filters?: IroncladUpdateAWebhookWebhookFiltersInput;
		payload?: IroncladUpdateAWebhookWebhookPayloadOptionsInput;
		deliveryMode?: IroncladUpdateAWebhookWebhookDeliveryModeInput;
	};
	'workflowApprovals.list': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
	};
	'workflowApprovals.listRequests': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** A limit of the number of results to return. */
		pageSize?: number;
		/** An optional boolean parameter that adds additional information about the actor to each item in the response. Defaults to false. */
		actorDetails?: boolean;
		/** An optional string parameter that specifies the type of approval requests and returns approval requests by `role` or `user`. */
		requestType?: 'role' | 'user';
	};
	'workflowApprovals.update': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** The unique identifier of the approver role whose status should be changed. This identifier can be retrieved using the `GET /workflows/{id}/approvals` endpoint. */
		roleId: string;
		user?: IroncladUpdateWorkflowApprovalApprovalUserInput;
		/** The new approval status. */
		status: 'approved' | 'pending' | 'rejected';
		/** The reason the approval was rejected. */
		rejectionReason?: string;
	};
	'workflowComments.create': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** The comment to be added to the workflow activity feed. To @-mention a user, use the format `<@john.doe@example.com>`. */
		comment: string;
		addUsersToWorkflow?: IroncladCreateACommentOnAWorkflowAddUsersToWorkflowModelInput;
		/** Use to specify a comment to reply to. Message ID can be found via the [List All Comments on a Workflow](https://developer.ironcladapp.com/reference/list-all-comments-in-a-workflow) endpoint. */
		repliedToActivityFeedMessageId?: string;
	};
	'workflowComments.get': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier of a workflow. */
		id: string;
		/** The unique identifier of a comment. */
		commentId: string;
	};
	'workflowComments.list': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** A limit of the number of results to return. */
		pageSize?: number;
	};
	'workflowDocuments.create': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier of a workflow */
		id: string;
		/** The file attribute (e.g. "draft", "myFileField") - "document" type attributes can be found in the schema portion of the [Retrieve a Workflow](https://developer.ironcladapp.com/reference/retrieve-a-workflow) response. */
		attributeId: string;
		/** Must be a binary. Base64 is not accepted at this time. */
		attachment: FileInput;
		/** A JSON string that contains all the metadata for the Document. */
		metadata: {
			comment: IroncladCreateAWorkflowDocumentCommentModelInput;
			/** The unique identifier for the document. This key can be located using the [Retrieve a Workflow](https://developer.ironcladapp.com/reference/retrieve-a-workflow) endpoint. Should only be provided when creating a new version of an existing draft document. Versioning is not supported for non-draft… */
			key?: string;
		};
	};
	'workflowDocuments.download': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** The unique identifier for the attachment. This key can be located using the [Retrieve a Workflow](https://developer.ironcladapp.com/reference/retrieve-a-workflow) endpoint. In the response, locate the file attribute (e.g., `draft`) and look at its `download` parameter. The download parameter… */
		key: string;
	};
	'workflowDocuments.list': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
	};
	'workflowDocuments.uploadSigned': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier of a workflow */
		id: string;
		/** Must be a binary. Base64 is not accepted at this time. */
		attachment: FileInput;
		/** A JSON string containing metadata for the document. The `signerRoleNames` field, and the optional `muteCancellationNotifications` field, must be nested inside this object. If `metadata` is omitted entirely, the uploaded document is treated as fully signed and the workflow will complete the sign… */
		metadata?: {
			/** Specifies which signers have already signed on the document when the document does not contain all required signatures. This field must be provided inside the `metadata` object. If `signerRoleNames` is omitted or empty — either by excluding it from `metadata` or by omitting `metadata` altogether… */
			signerRoleNames?: Array<string>;
			/** Uploading a signed document while the packet is out for signature cancels the in-flight request. When true, the eSignature provider does not email signers about that cancellation. Only supported for Ironclad Signature and Adobe Sign: DocuSign cannot suppress cancellation emails, and Dropbox Sign… */
			muteCancellationNotifications?: boolean;
		};
	};
	'workflowEmailAttachments.download': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier of a workflow */
		id: string;
		/** The unique identifier of an email thread */
		emailThreadId: string;
		/** The unique identifier for the attachment. This key can be located using the [Retrieve email threads from workflow](https://developer.ironcladapp.com/reference/retrieve-emails) endpoint. In the response, locate the file attribute (e.g., `attachments`) and look at its `download` parameter. The… */
		attachmentId: string;
	};
	'workflowEmailThreads.get': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier of a workflow */
		id: string;
		/** The unique identifier of an email thread */
		emailThreadId: string;
	};
	'workflowEmailThreads.list': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier of a workflow */
		id: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** A limit of the number of results to return. */
		pageSize?: number;
	};
	'workflowJobs.create': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** If values are not specified for a given field, use the default values specified in the launch form configuration. */
		useDefaultValues?: boolean;
		template: IroncladCreateANewWorkflowAsyncWorkflowTemplateIdModelInput;
		attributes: IroncladCreateANewWorkflowAsyncAttributesModelInput;
		/** Partner applications only. Read-only links back to the originating record in the partner's own system (for example, the request in a procurement tool), shown on the workflow page. Each link is set once at launch and cannot be updated or removed. Only published partner applications can send this… */
		staticExternalLinks?: Array<IroncladCreateANewWorkflowAsyncStaticExternalLinkModelInput>;
	};
	'workflowJobs.get': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The identifier provided in the response of creating a Workflow asynchronously. */
		asyncJobId: string;
	};
	'workflowParticipants.list': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** A limit of the number of results to return. */
		pageSize?: number;
		/** The Ironclad user's email address. */
		email?: string;
	};
	'workflowRoles.listEligibleAssignees': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** The display name of the role, URL-encoded (e.g. `Legal%20Approver`). */
		roleName: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** A limit of the number of results to return. */
		pageSize?: number;
	};
	'workflowRoles.updateAssignment': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** The display name of the role, URL-encoded (e.g. `Legal%20Approver`). */
		roleName: string;
		/** The id of the Ironclad user to assign to the role. Must be eligible to be assigned to the role. */
		userId: string;
	};
	'workflowSchemas.get': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier of a schema (see explanation of [Template ID](https://developer.ironcladapp.com/reference/getting-started-api)). A list of identifiers can be retrieved using the `GET /workflow-schemas` endpoint. Only published workflows will have an identifier. */
		id: string;
		form?: string;
	};
	'workflowSchemas.list': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The launch form is the only form supported at this time. */
		form: string;
	};
	'workflowSignatures.cancel': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** The reason for canceling the signature request. */
		reason: string;
		/** When true, the eSignature provider does not email signers to tell them the request was canceled. Only supported for Ironclad Signature and Adobe Sign: DocuSign cannot suppress cancellation emails, and Dropbox Sign does not send one. Returns a 400 `INVALID_PARAM` error when set to true and the… */
		muteCancellationNotifications?: boolean;
	};
	'workflowSignatures.getStatus': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
	};
	'workflowSignatures.send': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
	};
	'workflowSignatures.updateCustomStatus': {
		/** The signature request (envelope) id, echoed from the initiation call. */
		id: string;
		/** Envelope-level state. Ironclad trusts this field over signer-level inference (e.g., all signers signed but envelope still `pending` keeps the envelope open). */
		status: 'pending' | 'completed' | 'voided';
		signatures: Array<{
			/** Role name for this signer. Must be one of the roleNames sent in the initiation request; unknown values cause a 400. roleName is the only identifier round-tripped through the BYOSP middleware — Ironclad does not assign a separate signerId on the wire. */
			roleName: string;
			signer: {
				/** The signer's full name. */
				name: string;
				/** The signer's email address. */
				email: string;
			};
			/** This signer's current state: `awaiting_signature` before they act, `signed` once they complete signing, or `declined` if they refuse. Distinct from the envelope-level `status`. */
			status: 'awaiting_signature' | 'signed' | 'declined';
			/** Free-form reason captured at decline time. Surfaced in the workflow activity log. Only persisted when `status` is `declined`; ignored otherwise. */
			declineReason?: string;
			/** First-viewed-at timestamp; once set on a signer it is not overwritten by subsequent updates. */
			firstViewedAt?: string;
		}>;
	};
	'workflowSignatures.updatePacket': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** Array of document keys representing the desired signature packet order. Only editable file types (.doc, .docx, .pdf) are valid. Cannot be empty if the workflow has a sign step configured. */
		signaturePacketDocumentKeys: Array<string>;
	};
	'workflowSigners.delete': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** Removing a signer from a packet that is out for signature cancels the in-flight request and issues a new one. When true, the eSignature provider does not email signers about that cancellation. Only supported for Ironclad Signature and Adobe Sign: DocuSign cannot suppress cancellation emails, and… */
		muteCancellationNotifications?: boolean;
		/** The role name of the signer to be removed. Note: the role name should be URL encoded in the URL. */
		signerRoleName: string;
	};
	'workflowSigners.list': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
	};
	'workflowSigners.remind': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** The role name of the signer to be reminded. Note: the role name should be URL encoded in the URL. */
		signerRoleName: string;
	};
	'workflowSigners.update': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** The role name of the signer to be updated. Note: the role name should be URL encoded in the URL. */
		signerRoleName: string;
		reason: string;
		assigned:
			| {
					/** Indicates an internal Ironclad user within the company the workflow was launched from. */
					type: 'internal';
					/** The user ID associated with the signer. */
					userId: string;
			  }
			| {
					/** Indicates an external signer. */
					type: 'external';
					/** The email associated with the signer you want to assign. */
					email: string;
					/** The name associated with the signer you want to assign. */
					name: string;
			  };
		/** Indicates whether this signer signs outside of Ironclad. When true, the signer is excluded from the eSignature request and the workflow waits for their signature to be uploaded instead of auto-advancing. */
		signsOutsideIronclad?: boolean;
		/** Updating a signer on a packet that is out for signature cancels the in-flight request and issues a new one. When true, the eSignature provider does not email signers about that cancellation. Only supported for Ironclad Signature and Adobe Sign: DocuSign cannot suppress cancellation emails, and… */
		muteCancellationNotifications?: boolean;
	};
	'workflows.cancel': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier of a workflow */
		id: string;
		comment: IroncladCancelAWorkflowCommentModelInput;
	};
	'workflows.create': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** If values are not specified for a given field, use the default values specified in the launch form configuration. */
		useDefaultValues?: boolean;
		template: IroncladLaunchANewWorkflowWorkflowTemplateIdModelInput;
		attributes: IroncladLaunchANewWorkflowAttributesModelInput;
		/** Partner applications only. Read-only links back to the originating record in the partner's own system (for example, the request in a procurement tool), shown on the workflow page. Each link is set once at launch and cannot be updated or removed. Only published partner applications can send this… */
		staticExternalLinks?: Array<IroncladLaunchANewWorkflowStaticExternalLinkModelInput>;
	};
	'workflows.get': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** Indicates whether to fully hydrate related entities (true) or return minimal information (false). */
		hydrateEntities?: boolean;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
	};
	'workflows.getTurnHistory': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** A limit of the number of results to return. */
		pageSize?: number;
	};
	'workflows.list': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** A limit of the number of results to return. */
		pageSize?: number;
		/** Indicates whether to fully hydrate related entities (true) or return minimal information (false). */
		hydrateEntities?: boolean;
		/** Filter the workflows that are listed based on their status. If this parameter is omitted, `active` workflows will be returned. Active workflows include workflows in the Create, Review, Sign, and Archive stages. To get workflows in more than one status, pass a comma-separated list… */
		status?: string | Array<'active' | 'paused' | 'completed' | 'cancelled'>;
		/** Filter workflows to a specific Template ID. */
		template?: string;
		/** Retrieve workflows that have been updated since a UTC date. */
		lastUpdated?: string;
		/** Filter workflows using a formula. The workflow attribute ID should be enclosed in brackets `[ ]` and the value should be enclosed in single quotes `' '`. Workflow attributes for a specific workflow design can be identified using the [List All Workflow… */
		filter?: string;
		/** Free-text search across all workflow properties, matching the in-app search. Combined with `filter` and any other parameters using logical AND. Maximum 1000 characters. */
		search?: string;
	};
	'workflows.listIds': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The page number used when paginating through a list of results. */
		page?: number;
		/** A limit of the number of results to return. The identifier-only endpoints return a small, fixed amount of data per result, so they support a much larger page size than the corresponding list endpoints. */
		pageSize?: number;
		/** Filter the workflows that are listed based on their status. If this parameter is omitted, `active` workflows will be returned. Active workflows include workflows in the Create, Review, Sign, and Archive stages. To get workflows in more than one status, pass a comma-separated list… */
		status?: string | Array<'active' | 'paused' | 'completed' | 'cancelled'>;
		/** Filter workflows to a specific Template ID. */
		template?: string;
		/** The direction to sort by. Default is 'DESC'. */
		sortDirection?: 'ASC' | 'DESC';
		/** Retrieve workflows that have been updated since a UTC date. */
		lastUpdated?: string;
		/** Filter workflows using a formula. The workflow attribute ID should be enclosed in brackets `[ ]` and the value should be enclosed in single quotes `' '`. Workflow attributes for a specific workflow design can be identified using the [List All Workflow… */
		filter?: string;
		/** Free-text search across all workflow properties, matching the in-app search. Combined with `filter` and any other parameters using logical AND. Maximum 1000 characters. */
		search?: string;
	};
	'workflows.pause': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier of a workflow */
		id: string;
		comment: IroncladPauseAWorkflowCommentModelInput;
	};
	'workflows.resume': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier of a workflow */
		id: string;
		comment: IroncladResumeAWorkflowCommentModelInput;
	};
	'workflows.revertToReview': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		/** The Ironclad user reverting the workflow to the Review step. The user must have access to the workflow. */
		user?: {
			/** The Ironclad user's email address. */
			email?: string;
			/** The mechanism of identifying the Ironclad user's account. */
			type?: string;
		};
	};
	'workflows.updateAttributes': {
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-id` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from the… */
		asUserEmail?: string;
		/** Denotes the actor of the request. When used, the API will take into account this user's permissions and access. This or `x-as-user-email` is required when the associated token was produced from the Client Credentials grant or with legacy bearer tokens on select endpoints. A token produced from… */
		asUserId?: string;
		/** The unique identifier or Ironclad ID of a workflow. */
		id: string;
		updates: Array<{
			/** The type of action you'd like to take on an existing attribute (read-only fields cannot be updated). Use the remove action to clear values. If using the remove action, the attribute cannot be required by the workflow. */
			action: 'set' | 'remove';
			/** The workflow attribute id that you'd like to make a change to. Workflow attribute IDs and values can be retrieved using the [Retrieve a Workflow](https://developer.ironcladapp.com/reference/retrieve-a-workflow) endpoint. */
			path: string;
			/** The value to change the attribute to. Only required when the `action` property is `set` and not `remove`. The value's format must conform to the field type (e.g., `"someString"` for strings, `true` or `false` for booleans, etc. */
			value?: string;
		}>;
		/** A comment that explains the updates you are making to the workflow. */
		comment?: string;
	};
};

type IroncladDocumentedOutputs = {
	'attributeSources.launchWorkflow':
		| Record<string, IroncladJsonValue>
		| {
				code?: string | null;
				message?: string | null;
				/** The parameter that caused the failure. */
				param?: string | null;
				/** A URL to redirect the user to complete the launch manually. */
				redirectUrl?: string | null;
		  };
	'attributeSources.refreshWorkflow': {
		success?: boolean | null;
	};
	'entities.create': IroncladCreateAnEntityEntityModel;
	'entities.delete': {
		/** Ironclad accepted the call; it answered with no body. */
		success: true;
	};
	'entities.get': IroncladRetrieveAnEntityEntityModel;
	'entities.list': {
		page?: number | null;
		pageSize?: number | null;
		count?: number | null;
		list?: Array<IroncladListAllEntitiesEntityModel> | null;
	};
	'entities.listIds': {
		page?: number | null;
		pageSize?: number | null;
		count?: number | null;
		list?: Array<IroncladListAllEntityIdsIdReferenceModel> | null;
	};
	'entities.update': IroncladUpdateAnEntityEntityModel;
	'entityRelationshipTypes.list': Array<{
		/** The unique identifier of the record */
		id?: string | null;
		/** The unique identifier of the relationship type */
		name?: string | null;
		/** The display name of the relationship type */
		displayName?: string | null;
		/** The description of the relationship type */
		description?: string | null;
	}>;
	'exports.create': {
		jobId?: string | null;
		jobStatus?: string | null;
	};
	'exports.download': FileOutput;
	'exports.get': {
		jobId?: string | null;
		jobStatus?: string | null;
	};
	'obligationInstances.list': {
		/** The zero-based page number for paginating through results */
		page?: number | null;
		/** The number of items to return per page */
		pageSize?: number | null;
		/** The total number of instances of the source obligation across all pages */
		count?: number | null;
		list?: Array<IroncladListObligationInstancesObligationModel> | null;
	};
	'obligationTypes.list': Array<{
		/** The unique identifier of the obligation type */
		id?: string | null;
		/** The unique key of the obligation type that corresponds to obligationTypeKey */
		name?: string | null;
		/** The display name of the obligation type */
		displayName?: string | null;
		/** The description of the obligation type */
		description?: string | null;
	}>;
	'obligations.create': IroncladCreateAnObligationObligationModel;
	'obligations.delete': {
		/** Ironclad accepted the call; it answered with no body. */
		success: true;
	};
	'obligations.get': IroncladRetrieveAnObligationObligationModel;
	'obligations.list': {
		/** The zero-based page number for paginating through results */
		page?: number | null;
		/** The number of items to return per page */
		pageSize?: number | null;
		/** The total number of items available across all pages */
		count?: number | null;
		list?: Array<
			IroncladListAllObligationsObligationModel & {
				/** Present with `include=occurrences`: the obligation's first 5 occurrences, ordered by due date with undated last. */
				occurrences?: Array<IroncladListAllObligationsObligationModel> | null;
				/** Present with `include=occurrences`: the obligation's total number of occurrences. */
				occurrenceCount?: number | null;
			}
		> | null;
	};
	'obligations.update': IroncladUpdateAnObligationObligationModel;
	'recordActions.run': IroncladRunAnActionOnARecordContractAction;
	'recordAttachments.create': Record<string, IroncladJsonValue>;
	'recordAttachments.delete': {
		/** Ironclad accepted the call; it answered with no body. */
		success: true;
	};
	'recordAttachments.download': FileOutput;
	'recordExports.create': {
		exportId?: IroncladCreateRecordsExportRecordsExportId | null;
		/** The current status of the export. */
		status?: string | null;
	};
	'recordExports.getStatus':
		| {
				exportId?: IroncladGetRecordsExportStatusRecordsExportId | null;
				/** The export is still running. */
				status?: string | null;
		  }
		| {
				exportId?: IroncladGetRecordsExportStatusRecordsExportId | null;
				/** The export finished and is ready to download. */
				status?: string | null;
				/** The exported file's name. */
				filename?: string | null;
				/** A signed URL to download the exported file. Valid for 15 minutes from this response; re-poll for a fresh URL after it expires. */
				downloadUrl?: string | null;
				/** ISO-8601 timestamp when downloadUrl expires (15 minutes after this response). */
				expiresAt?: string | null;
		  }
		| {
				exportId?: IroncladGetRecordsExportStatusRecordsExportId | null;
				/** The export failed. */
				status?: string | null;
				/** Why the export failed. `invalid_argument` means the request was rejected and should be corrected before retrying; `internal_error` means a transient or internal failure that may succeed on retry. */
				failureReason?: string | null;
		  };
	'recordGroupGrants.add': {
		/** Ironclad accepted the call; it answered with no body. */
		success: true;
	};
	'recordGroupGrants.list': {
		/** The page number returned. */
		page?: number | null;
		/** The page size used. */
		pageSize?: number | null;
		/** The total number of grants across all pages. */
		count?: number | null;
		list?: Array<IroncladListRecordGroupGrantsRecordGroupAccess> | null;
	};
	'recordGroupGrants.remove': {
		/** Ironclad accepted the call; it answered with no body. */
		success: true;
	};
	'recordImports.addDocument': {
		/** Record ID of the new created record */
		recordId?: string | null;
		importId?: string | null;
		remainingCredits?: number | null;
	};
	'recordImports.create': {
		/** Record ID of the new created record */
		recordId?: string | null;
		importId?: string | null;
		remainingCredits?: number | null;
	};
	'recordImports.getPredictions':
		| IroncladRetrieveImportPredictionsSmartImportRetrievePredictionsResponseElement
		| Array<IroncladRetrieveImportPredictionsSmartImportRetrievePredictionsResponseElement>;
	'recordUserGrants.add': {
		/** Ironclad accepted the call; it answered with no body. */
		success: true;
	};
	'recordUserGrants.list': {
		/** The page number returned. */
		page?: number | null;
		/** The page size used. */
		pageSize?: number | null;
		/** The total number of grants across all pages. */
		count?: number | null;
		list?: Array<IroncladListRecordUserGrantsRecordUserAccess> | null;
	};
	'recordUserGrants.remove': {
		/** Ironclad accepted the call; it answered with no body. */
		success: true;
	};
	'records.create': IroncladCreateARecordRecordModel;
	'records.delete': {
		/** Ironclad accepted the call; it answered with no body. */
		success: true;
	};
	'records.downloadSpreadsheet': FileOutput;
	'records.get': IroncladRetrieveARecordRecordModel;
	'records.list': {
		page?: number | null;
		pageSize?: number | null;
		count?: number | null;
		list?: Array<IroncladListAllRecordsRecordModel> | null;
	};
	'records.listIds': {
		page?: number | null;
		pageSize?: number | null;
		count?: number | null;
		list?: Array<IroncladListAllRecordIdsIdReferenceModel> | null;
	};
	'records.listMetadata': {
		recordTypes?: {
			contract?: {
				displayName?: string | null;
			} | null;
		} | null;
		properties?: {
			additionalNotes?: {
				displayName?: string | null;
				type?: string | null;
				visible?: boolean | null;
			} | null;
			agreementDate?: {
				displayName?: string | null;
				type?: string | null;
				visible?: boolean | null;
			} | null;
			workflowId?: {
				displayName?: string | null;
				type?: string | null;
				visible?: boolean | null;
			} | null;
		} | null;
		attachments?: {
			signedCopy?: {
				displayName?: string | null;
			} | null;
		} | null;
		links?: Record<string, IroncladJsonValue> | null;
	};
	'records.replace': IroncladReplaceARecordRecordModel;
	'records.update': IroncladUpdateRecordMetadataRecordModel;
	'scheduledSignatures.create': IroncladScheduleSendSignatureRequestSignStatusModel;
	'scheduledSignatures.delete': IroncladDeleteScheduledSignatureRequestSignStatusModel;
	'scheduledSignatures.update': IroncladUpdateScheduledSignatureRequestSignStatusModel;
	'webhookSubscriptions.create': IroncladCreateAWebhookWebhookModel;
	'webhookSubscriptions.delete': {
		/** Ironclad accepted the call; it answered with no body. */
		success: true;
	};
	'webhookSubscriptions.get': IroncladRetrieveAWebhookWebhookModel;
	'webhookSubscriptions.getVerificationKey': {
		/** The response body as text. */
		text: string;
		/** The content type Ironclad answered with. */
		contentType: string | null;
	};
	'webhookSubscriptions.list': {
		page?: number | null;
		pageSize?: number | null;
		list?: Array<IroncladListAllWebhooksWebhookModel> | null;
	};
	'webhookSubscriptions.update': IroncladUpdateAWebhookWebhookModel;
	'workflowApprovals.list': {
		workflowId?: string | null;
		title?: string | null;
		approvalGroups?: Array<{
			reviewers?: Array<{
				role?: string | null;
				displayName?: string | null;
				reviewerType?: string | null;
				/** The status of the reviewer. If the status is `approved`, the reviewer has approved. If the status is `pending`, the reviewer has not yet approved. If the status is `rejected`, the reviewer has rejected the approval. */
				status?: string | null;
			}> | null;
			/** The status of the approval group. If the status is `active`, the approval group is currently reviewing and its reviewers may approve. If the status is `approved`, all reviewers in the approval group have approved. If the status is `pending`, the approval group is waiting for prior groups to… */
			status?: string | null;
			/** The order in which the approval group is executed. Only relevant if there is more than one approval group and sequential approvals are enabled. */
			order?: number | null;
		}> | null;
		roles?: Array<{
			id?: string | null;
			displayName?: string | null;
			assignees?: Array<{
				userName?: string | null;
				userId?: string | null;
				email?: string | null;
			}> | null;
		}> | null;
	};
	'workflowApprovals.listRequests': {
		page?: number | null;
		pageSize?: number | null;
		count?: number | null;
		/** Approval requests on a workflow */
		list?: Array<{
			/** Timestamp when the approval request became available for review */
			startTime?: string | null;
			/** Timestamp when the approval request was approved or interrupted by workflow actions */
			endTime?: string | null;
			/** Current state of an approval request that indicates whether the request is approved, in progress, or affected by workflow actions. */
			status?: string | null;
			/** User ID to whom the approval request is assigned to */
			actorId?: string | null;
			actorType?: string | null;
			actorDetails?: {
				userName?: string | null;
				userEmail?: string | null;
				/** Department of the user assigned to the approval request, when actor details are requested. */
				userDepartment?: string | null;
			} | null;
			/** Role ID of the role assigned to the user for the approval request */
			role?: string | null;
			/** Display name of the role assigned to the user for the approval request */
			roleName?: string | null;
			/** Duration of the completed approval request in milliseconds */
			duration?: number | null;
			/** Duration of the completed approval request in seconds. */
			durationSeconds?: number | null;
			/** Total duration of the completed approval request, obtained by adding the duration of the approved request with the durations of preceding requests (if any) where the approver was able to review but interrupted by a workflow pause. */
			aggregateDuration?: number | null;
			/** Total duration of the completed approval request in seconds, including counterparty turn time. */
			netRequestDurationSeconds?: number | null;
			/** Total duration of the completed approval request in seconds, excluding counterparty turn time. */
			netRequestDurationMinusCounterpartyTimeSeconds?: number | null;
			approvalType?: string | null;
		}> | null;
	};
	'workflowApprovals.update': boolean;
	'workflowComments.create': IroncladCreateACommentOnAWorkflowActivityFeedComment;
	'workflowComments.get': IroncladListACommentFromAWorkflowActivityFeedComment;
	'workflowComments.list': {
		page?: number | null;
		pageSize?: number | null;
		count?: number | null;
		list?: Array<IroncladListAllCommentsInAWorkflowActivityFeedComment> | null;
	};
	'workflowDocuments.create': {
		/** Ironclad accepted the call; it answered with no body. */
		success: true;
	};
	'workflowDocuments.download': FileOutput;
	'workflowDocuments.list': {
		/** The signature packet documents in the order they are displayed on the packet. */
		signaturePacketDocuments?: Array<IroncladRetrieveWorkflowDocumentsWorkflowDocumentModel> | null;
		/** The documents that are excluded from the signature packet. */
		excludedFromSignaturePacketDocuments?: Array<IroncladRetrieveWorkflowDocumentsWorkflowDocumentModel> | null;
	};
	'workflowDocuments.uploadSigned': IroncladWorkflowUploadSignedDocumentSignedDocumentResponseModel;
	'workflowEmailAttachments.download': FileOutput;
	'workflowEmailThreads.get': IroncladRetrieveEmailThreadFromWorkflowActivityFeedEmail;
	'workflowEmailThreads.list': {
		page?: number | null;
		pageSize?: number | null;
		count?: number | null;
		list?: Array<IroncladRetrieveEmailThreadsFromWorkflowActivityFeedEmail> | null;
	};
	'workflowJobs.create': {
		asyncJobId?: string | null;
		asyncJobStatusUrl?: string | null;
	};
	'workflowJobs.get':
		| IroncladRetrieveAsynchronousWorkflowStatusWorkflowAsyncLaunchSuccessResponse
		| IroncladRetrieveAsynchronousWorkflowStatusWorkflowAsyncLaunchFailedResponse
		| IroncladRetrieveAsynchronousWorkflowStatusWorkflowAsyncInProgressResponse;
	'workflowParticipants.list': {
		page?: number | null;
		pageSize?: number | null;
		count?: number | null;
		list?: Array<{
			userId?: string | null;
			email?: string | null;
		}> | null;
	};
	'workflowRoles.listEligibleAssignees': {
		/** The zero-based page number for paginating through results. */
		page?: number | null;
		/** The number of items to return per page */
		pageSize?: number | null;
		/** The total number of items available across all pages */
		count?: number | null;
		/** The list of users eligible to be assigned to the role */
		list?: Array<{
			userId?: string | null;
			email?: string | null;
			displayName?: string | null;
		}> | null;
		/** The user assigned to the role by default. */
		defaultAssignee?: {
			userId?: string | null;
			email?: string | null;
			displayName?: string | null;
		} | null;
	};
	'workflowRoles.updateAssignment': {
		/** The display name of the role that was updated. */
		roleName?: string | null;
		assignee?: {
			userId?: string | null;
			displayName?: string | null;
			email?: string | null;
		} | null;
	};
	'workflowSchemas.get': {
		id?: string | null;
		name?: string | null;
		schema?: {
			counterpartyName?: {
				type?: string | null;
				displayName?: string | null;
				required?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseRequiredField | null;
				options?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseOptionsField | null;
				default?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseDefaultField | null;
			} | null;
			amount?: {
				type?: string | null;
				displayName?: string | null;
				required?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseRequiredField | null;
				options?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseOptionsField | null;
				default?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseDefaultField | null;
			} | null;
			fee?: {
				type?: string | null;
				displayName?: string | null;
				required?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseRequiredField | null;
				options?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseOptionsField | null;
				default?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseDefaultField | null;
			} | null;
			draft?: {
				type?: string | null;
				elementType?: {
					type?: string | null;
					displayName?: string | null;
					required?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseRequiredField | null;
					options?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseOptionsField | null;
					default?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseDefaultField | null;
				} | null;
			} | null;
			lineItems?: {
				type?: string | null;
				elementType?: {
					type?: string | null;
					displayName?: string | null;
					required?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseRequiredField | null;
					options?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseOptionsField | null;
					default?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseDefaultField | null;
					schema?: {
						childAttribute?: {
							type?: string | null;
							displayName?: string | null;
							required?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseRequiredField | null;
							options?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseOptionsField | null;
							default?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseDefaultField | null;
						} | null;
						anotherChildAttribute?: {
							type?: string | null;
							displayName?: string | null;
							required?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseRequiredField | null;
							options?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseOptionsField | null;
							default?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasResponseDefaultField | null;
						} | null;
					} | null;
				} | null;
			} | null;
			exampleLinkedRecord?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasLinkedRecordAttribute | null;
			exampleParentRecord?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasParentRecordAttribute | null;
			exampleChildRecord?: IroncladRetrieveAWorkflowSchemaWorkflowSchemasChildRecordAttribute | null;
		} | null;
		permissions?: Array<string> | null;
	};
	'workflowSchemas.list': {
		list?: Array<{
			id?: string | null;
			name?: string | null;
			schema?: {
				counterpartyName?: {
					type?: string | null;
					displayName?: string | null;
					required?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseRequiredField | null;
					options?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseOptionsField | null;
					default?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseDefaultField | null;
				} | null;
				amount?: {
					type?: string | null;
					displayName?: string | null;
					required?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseRequiredField | null;
					options?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseOptionsField | null;
					default?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseDefaultField | null;
				} | null;
				fee?: {
					type?: string | null;
					displayName?: string | null;
					required?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseRequiredField | null;
					options?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseOptionsField | null;
					default?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseDefaultField | null;
				} | null;
				draft?: {
					type?: string | null;
					elementType?: {
						type?: string | null;
						displayName?: string | null;
						required?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseRequiredField | null;
						options?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseOptionsField | null;
						default?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseDefaultField | null;
					} | null;
				} | null;
				lineItems?: {
					type?: string | null;
					elementType?: {
						type?: string | null;
						displayName?: string | null;
						required?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseRequiredField | null;
						options?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseOptionsField | null;
						default?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseDefaultField | null;
						schema?: {
							childAttribute?: {
								type?: string | null;
								displayName?: string | null;
								required?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseRequiredField | null;
								options?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseOptionsField | null;
								default?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseDefaultField | null;
							} | null;
							anotherChildAttribute?: {
								type?: string | null;
								displayName?: string | null;
								required?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseRequiredField | null;
								options?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseOptionsField | null;
								default?: IroncladListAllWorkflowSchemasWorkflowSchemasResponseDefaultField | null;
							} | null;
						} | null;
					} | null;
				} | null;
				exampleLinkedRecord?: IroncladListAllWorkflowSchemasWorkflowSchemasLinkedRecordAttribute | null;
				exampleParentRecord?: IroncladListAllWorkflowSchemasWorkflowSchemasParentRecordAttribute | null;
				exampleChildRecord?: IroncladListAllWorkflowSchemasWorkflowSchemasChildRecordAttribute | null;
			} | null;
			permissions?: Array<string> | null;
		}> | null;
	};
	'workflowSignatures.cancel': IroncladCancelSignatureRequestSignStatusModel;
	'workflowSignatures.getStatus': IroncladGetSignStatusSignStatusModel;
	'workflowSignatures.send': IroncladSendSignatureRequestSignStatusModel;
	'workflowSignatures.updateCustomStatus': {
		/** Ironclad accepted the call; it answered with no body. */
		success: true;
	};
	'workflowSignatures.updatePacket': {
		/** The signature packet documents in the updated order. */
		signaturePacketDocuments?: Array<IroncladUpdateWorkflowSignaturePacketWorkflowDocumentModel> | null;
		/** The documents that are excluded from the signature packet. */
		excludedFromSignaturePacketDocuments?: Array<IroncladUpdateWorkflowSignaturePacketWorkflowDocumentModel> | null;
	};
	'workflowSigners.delete': {
		/** Ironclad accepted the call; it answered with no body. */
		success: true;
	};
	'workflowSigners.list': {
		workflowId?: string | null;
		title?: string | null;
		signers?: Array<{
			name?: string | null;
			email?: string | null;
			roleName?: string | null;
			signatureStatus?: IroncladListAllWorkflowSignersSignatureStatusModel | null;
			delegates?: Array<{
				name?: string | null;
				email?: string | null;
			}> | null;
		}> | null;
	};
	'workflowSigners.remind': {
		/** Ironclad accepted the call; it answered with no body. */
		success: true;
	};
	'workflowSigners.update':
		| IroncladUpdateSignerSignStatusInternalSigner
		| IroncladUpdateSignerSignStatusExternalSigner;
	'workflows.cancel':
		| Record<string, IroncladJsonValue>
		| {
				/** Ironclad accepted the call; it answered with no body. */ success: true;
		  };
	'workflows.create': IroncladLaunchANewWorkflowLaunchedWorkflow;
	'workflows.get': IroncladRetrieveAWorkflowWorkflowResponseModel;
	'workflows.getTurnHistory': {
		page?: number | null;
		pageSize?: number | null;
		count?: number | null;
		list?: Array<{
			turnParty?: string | null;
			turnStartTime?: string | null;
			turnLocation?: string | null;
			turnUserId?: string | null;
			turnEndTime?: string | null;
			turnNumber?: number | null;
			turnUserEmail?: string | null;
		}> | null;
	};
	'workflows.list': {
		page?: number | null;
		pageSize?: number | null;
		count?: number | null;
		list?: Array<IroncladListAllWorkflowsWorkflowResponseModel> | null;
	};
	'workflows.listIds': {
		page?: number | null;
		pageSize?: number | null;
		count?: number | null;
		list?: Array<IroncladListAllWorkflowIdsIdReferenceModel> | null;
	};
	'workflows.pause':
		| Record<string, IroncladJsonValue>
		| {
				/** Ironclad accepted the call; it answered with no body. */ success: true;
		  };
	'workflows.resume':
		| Record<string, IroncladJsonValue>
		| {
				/** Ironclad accepted the call; it answered with no body. */ success: true;
		  };
	'workflows.revertToReview': {
		/** Ironclad accepted the call; it answered with no body. */
		success: true;
	};
	'workflows.updateAttributes': {
		id?: string | null;
		ironcladId?: string | null;
		title?: string | null;
		template?: string | null;
		step?: string | null;
		schema?: {
			counterpartyName?: {
				type?: string | null;
				displayName?: string | null;
				/** The unique identifier for the property. */
				propertyKey?: string | null;
				/** Determines whether the property's value can be updated. */
				readOnly?: boolean | null;
			} | null;
			amount?: {
				type?: string | null;
				displayName?: string | null;
				/** The unique identifier for the property. */
				propertyKey?: string | null;
				/** Determines whether the property's value can be updated. */
				readOnly?: boolean | null;
			} | null;
			fee?: {
				type?: string | null;
				displayName?: string | null;
				/** The unique identifier for the property. */
				propertyKey?: string | null;
				/** Determines whether the property's value can be updated. */
				readOnly?: boolean | null;
			} | null;
			draft?: {
				type?: string | null;
				elementType?: {
					type?: string | null;
					displayName?: string | null;
				} | null;
			} | null;
			lineItems?: {
				type?: string | null;
				elementType?: {
					type?: string | null;
					displayName?: string | null;
					schema?: {
						childAttribute?: {
							type?: string | null;
							displayName?: string | null;
						} | null;
						anotherChildAttribute?: {
							type?: string | null;
							displayName?: string | null;
						} | null;
					} | null;
				} | null;
			} | null;
		} | null;
		attributes?: {
			counterpartyName?: string | null;
			amount?: number | null;
			fee?: {
				currency?: string | null;
				amount?: number | null;
			} | null;
			draft?: Array<{
				version?: string | null;
				filename?: string | null;
				download?: string | null;
			}> | null;
		} | null;
		isCancelled?: boolean | null;
		isComplete?: boolean | null;
		status?: string | null;
		creator?: {
			displayName?: string | null;
			email?: string | null;
			id?: string | null;
		} | null;
		created?: string | null;
		lastUpdated?: string | null;
		roles?: Array<{
			id?: string | null;
			displayName?: string | null;
			assignees?: Array<{
				userName?: string | null;
				userId?: string | null;
				email?: string | null;
			}> | null;
		}> | null;
		approvals?: {
			state?: string | null;
			url?: string | null;
		} | null;
		signatures?: {
			state?: string | null;
			url?: string | null;
		} | null;
		/** IDs of the records this workflow created. Set once the workflow reaches its Archive step, so it may be missing before then. See [Workflows and Records](https://developer.ironcladapp.com/docs/workflows-and-records). */
		recordIds?: Array<string> | null;
		isRevertibleToReview?: boolean | null;
	};
};

type IroncladMutation =
	| 'attributeSources.launchWorkflow'
	| 'attributeSources.refreshWorkflow'
	| 'entities.create'
	| 'entities.delete'
	| 'entities.update'
	| 'exports.create'
	| 'obligations.create'
	| 'obligations.delete'
	| 'obligations.update'
	| 'recordActions.run'
	| 'recordAttachments.create'
	| 'recordAttachments.delete'
	| 'recordExports.create'
	| 'recordGroupGrants.add'
	| 'recordGroupGrants.remove'
	| 'recordImports.addDocument'
	| 'recordImports.create'
	| 'recordUserGrants.add'
	| 'recordUserGrants.remove'
	| 'records.create'
	| 'records.delete'
	| 'records.replace'
	| 'records.update'
	| 'scheduledSignatures.create'
	| 'scheduledSignatures.delete'
	| 'scheduledSignatures.update'
	| 'webhookSubscriptions.create'
	| 'webhookSubscriptions.delete'
	| 'webhookSubscriptions.update'
	| 'workflowApprovals.update'
	| 'workflowComments.create'
	| 'workflowDocuments.create'
	| 'workflowDocuments.uploadSigned'
	| 'workflowJobs.create'
	| 'workflowRoles.updateAssignment'
	| 'workflowSignatures.cancel'
	| 'workflowSignatures.send'
	| 'workflowSignatures.updateCustomStatus'
	| 'workflowSignatures.updatePacket'
	| 'workflowSigners.delete'
	| 'workflowSigners.remind'
	| 'workflowSigners.update'
	| 'workflows.cancel'
	| 'workflows.create'
	| 'workflows.pause'
	| 'workflows.resume'
	| 'workflows.revertToReview'
	| 'workflows.updateAttributes';

export type IroncladOperationOutputs = {
	[Id in keyof IroncladDocumentedOutputs]: Id extends IroncladMutation
		?
				| IroncladDocumentedOutputs[Id]
				| { success: true; status: number; body?: unknown }
		: IroncladDocumentedOutputs[Id];
};
