// Generated from MicrosoftPurview's OpenAPI spec (https://learn.microsoft.com/graph/api/resources/security-recordsmanagement-overview?view=graph-rest-1.0,
// fetched 2026-12-11); microsoftpurview-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type MicrosoftPurviewJsonValue =
	| null
	| boolean
	| number
	| string
	| MicrosoftPurviewJsonValue[]
	| { [key: string]: MicrosoftPurviewJsonValue | undefined };

export const MICROSOFTPURVIEW_OPERATION_IDS = [
	'auditQueries.create',
	'auditQueries.get',
	'auditQueries.list',
	'auditRecords.list',
	'retentionLabels.create',
	'retentionLabels.delete',
	'retentionLabels.get',
	'retentionLabels.list',
	'retentionLabels.update',
] as const;

export type MicrosoftPurviewOperationId =
	(typeof MICROSOFTPURVIEW_OPERATION_IDS)[number];

export type MicrosoftPurviewOperationInputs = {
	'auditQueries.create': {
		displayName?: string;
		filterStartDateTime?: string;
		filterEndDateTime?: string;
		recordTypeFilters?: Array<string>;
		keywordFilter?: string;
		serviceFilter?: string;
		operationFilters?: Array<string>;
		userPrincipalNameFilters?: Array<string>;
		ipAddressFilters?: Array<string>;
		objectIdFilters?: Array<string>;
		administrativeUnitIdFilters?: Array<string>;
	};
	'auditQueries.get': {
		auditLogQueryId: string;
	};
	'auditQueries.list': {
		top?: number;
		skip?: number;
		nextLink?: string;
	};
	'auditRecords.list': {
		auditLogQueryId: string;
		top?: number;
		skip?: number;
		nextLink?: string;
	};
	'retentionLabels.create': {
		displayName: string;
		descriptionForAdmins?: string;
		descriptionForUsers?: string;
		actionAfterRetentionPeriod: 'none' | 'delete' | 'startDispositionReview';
		behaviorDuringRetentionPeriod:
			| 'doNotRetain'
			| 'retain'
			| 'retainAsRecord'
			| 'retainAsRegulatoryRecord';
		retentionTrigger:
			| 'dateLabeled'
			| 'dateCreated'
			| 'dateModified'
			| 'dateOfEvent';
		retentionDuration: {
			'@odata.type':
				| '#microsoft.graph.security.retentionDurationInDays'
				| '#microsoft.graph.security.retentionDurationForever';
			days?: number;
		};
		defaultRecordBehavior?: 'startLocked' | 'startUnlocked';
		labelToBeApplied?: string;
		dispositionReviewStages?: Array<{
			stageNumber?: number;
			name?: string;
			reviewersEmailAddresses?: Array<string>;
		}>;
	};
	'retentionLabels.delete': {
		retentionLabelId: string;
	};
	'retentionLabels.get': {
		retentionLabelId: string;
		expand?: 'retentionEventType' | 'descriptors';
	};
	'retentionLabels.list': {
		top?: number;
		skip?: number;
		nextLink?: string;
	};
	'retentionLabels.update': {
		retentionLabelId: string;
		displayName?: string;
		descriptionForAdmins?: string;
		descriptionForUsers?: string;
		actionAfterRetentionPeriod?: 'none' | 'delete' | 'startDispositionReview';
		behaviorDuringRetentionPeriod?:
			| 'doNotRetain'
			| 'retain'
			| 'retainAsRecord'
			| 'retainAsRegulatoryRecord';
		retentionTrigger?:
			| 'dateLabeled'
			| 'dateCreated'
			| 'dateModified'
			| 'dateOfEvent';
		retentionDuration?: {
			'@odata.type':
				| '#microsoft.graph.security.retentionDurationInDays'
				| '#microsoft.graph.security.retentionDurationForever';
			days?: number;
		};
		defaultRecordBehavior?: 'startLocked' | 'startUnlocked';
		labelToBeApplied?: string;
		dispositionReviewStages?: Array<{
			stageNumber?: number;
			name?: string;
			reviewersEmailAddresses?: Array<string>;
		}>;
	};
};

export type MicrosoftPurviewOperationOutputs = {
	'auditQueries.create': {
		id?: string | null;
		status?: string | null;
		displayName?: string | null;
		filterStartDateTime?: string | null;
		filterEndDateTime?: string | null;
		recordTypeFilters?: Array<string> | null;
		keywordFilter?: string | null;
		serviceFilter?: string | null;
		operationFilters?: Array<string> | null;
		userPrincipalNameFilters?: Array<string> | null;
		ipAddressFilters?: Array<string> | null;
		objectIdFilters?: Array<string> | null;
		administrativeUnitIdFilters?: Array<string> | null;
	};
	'auditQueries.get': {
		id?: string | null;
		status?: string | null;
		displayName?: string | null;
		filterStartDateTime?: string | null;
		filterEndDateTime?: string | null;
		recordTypeFilters?: Array<string> | null;
		keywordFilter?: string | null;
		serviceFilter?: string | null;
		operationFilters?: Array<string> | null;
		userPrincipalNameFilters?: Array<string> | null;
		ipAddressFilters?: Array<string> | null;
		objectIdFilters?: Array<string> | null;
		administrativeUnitIdFilters?: Array<string> | null;
	};
	'auditQueries.list': {
		value?: Array<{
			id?: string | null;
			status?: string | null;
			displayName?: string | null;
			filterStartDateTime?: string | null;
			filterEndDateTime?: string | null;
			recordTypeFilters?: Array<string> | null;
			keywordFilter?: string | null;
			serviceFilter?: string | null;
			operationFilters?: Array<string> | null;
			userPrincipalNameFilters?: Array<string> | null;
			ipAddressFilters?: Array<string> | null;
			objectIdFilters?: Array<string> | null;
			administrativeUnitIdFilters?: Array<string> | null;
		}> | null;
		'@odata.nextLink'?: string | null;
		'@odata.count'?: number | null;
	};
	'auditRecords.list': {
		value?: Array<{
			id?: string | null;
			createdDateTime?: string | null;
			auditLogRecordType?: string | null;
			operation?: string | null;
			service?: string | null;
			auditData?: Record<string, MicrosoftPurviewJsonValue> | null;
			userType?: string | null;
			organizationId?: string | null;
			objectId?: string | null;
		}> | null;
		'@odata.nextLink'?: string | null;
		'@odata.count'?: number | null;
	};
	'retentionLabels.create': {
		id?: string | null;
		displayName?: string | null;
		descriptionForAdmins?: string | null;
		descriptionForUsers?: string | null;
		actionAfterRetentionPeriod?: string | null;
		behaviorDuringRetentionPeriod?: string | null;
		retentionTrigger?: string | null;
		retentionDuration?: {
			'@odata.type'?: string | null;
			days?: number | null;
		} | null;
		defaultRecordBehavior?: string | null;
		labelToBeApplied?: string | null;
		dispositionReviewStages?: Array<{
			stageNumber?: number | null;
			name?: string | null;
			reviewersEmailAddresses?: Array<string> | null;
		}> | null;
		createdDateTime?: string | null;
		lastModifiedDateTime?: string | null;
	};
	'retentionLabels.delete': {
		/** MicrosoftPurview accepted the call; it answered with no body. */
		success: true;
	};
	'retentionLabels.get': {
		id?: string | null;
		displayName?: string | null;
		descriptionForAdmins?: string | null;
		descriptionForUsers?: string | null;
		actionAfterRetentionPeriod?: string | null;
		behaviorDuringRetentionPeriod?: string | null;
		retentionTrigger?: string | null;
		retentionDuration?: {
			'@odata.type'?: string | null;
			days?: number | null;
		} | null;
		defaultRecordBehavior?: string | null;
		labelToBeApplied?: string | null;
		dispositionReviewStages?: Array<{
			stageNumber?: number | null;
			name?: string | null;
			reviewersEmailAddresses?: Array<string> | null;
		}> | null;
		createdDateTime?: string | null;
		lastModifiedDateTime?: string | null;
	};
	'retentionLabels.list': {
		value?: Array<{
			id?: string | null;
			displayName?: string | null;
			descriptionForAdmins?: string | null;
			descriptionForUsers?: string | null;
			actionAfterRetentionPeriod?: string | null;
			behaviorDuringRetentionPeriod?: string | null;
			retentionTrigger?: string | null;
			retentionDuration?: {
				'@odata.type'?: string | null;
				days?: number | null;
			} | null;
			defaultRecordBehavior?: string | null;
			labelToBeApplied?: string | null;
			dispositionReviewStages?: Array<{
				stageNumber?: number | null;
				name?: string | null;
				reviewersEmailAddresses?: Array<string> | null;
			}> | null;
			createdDateTime?: string | null;
			lastModifiedDateTime?: string | null;
		}> | null;
		'@odata.nextLink'?: string | null;
		'@odata.count'?: number | null;
	};
	'retentionLabels.update': {
		id?: string | null;
		displayName?: string | null;
		descriptionForAdmins?: string | null;
		descriptionForUsers?: string | null;
		actionAfterRetentionPeriod?: string | null;
		behaviorDuringRetentionPeriod?: string | null;
		retentionTrigger?: string | null;
		retentionDuration?: {
			'@odata.type'?: string | null;
			days?: number | null;
		} | null;
		defaultRecordBehavior?: string | null;
		labelToBeApplied?: string | null;
		dispositionReviewStages?: Array<{
			stageNumber?: number | null;
			name?: string | null;
			reviewersEmailAddresses?: Array<string> | null;
		}> | null;
		createdDateTime?: string | null;
		lastModifiedDateTime?: string | null;
	};
};
