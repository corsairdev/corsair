// Generated from Maximizer's OpenAPI spec (https://github.com/maximizercrm/octopus-api/blob/main/postman/collections/OctopusAPI.json,
// fetched 2026-12-11); maximizer-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type MaximizerJsonValue =
	| null
	| boolean
	| number
	| string
	| MaximizerJsonValue[]
	| { [key: string]: MaximizerJsonValue | undefined };

export const MAXIMIZER_OPERATION_IDS = [
	'accounts.configuration',
	'accounts.session',
	'accounts.system',
	'accounts.verifyToken',
	'accounts.versions',
	'objects.create',
	'objects.delete',
	'objects.read',
	'objects.update',
	'objects.validate',
	'webhookSubscriptions.addRecipient',
	'webhookSubscriptions.create',
	'webhookSubscriptions.delete',
	'webhookSubscriptions.list',
	'webhookSubscriptions.removeRecipient',
	'webhookSubscriptions.update',
	'webhookTargets.create',
	'webhookTargets.delete',
	'webhookTargets.disable',
	'webhookTargets.enable',
	'webhookTargets.list',
	'webhookTargets.update',
	'workflows.start',
] as const;

export type MaximizerOperationId = (typeof MAXIMIZER_OPERATION_IDS)[number];

export type MaximizerHeader = {
	Key?: string | null;
	Value?: string | null;
};

export type MaximizerSubscriptionResponseDto = {
	SubscriptionId?: string | null;
	Entity?: string | null;
	Op?: string | null;
	TargetId?: string | null;
	Recipients?: Array<string> | null;
	Filter?: Array<MaximizerJsonValue> | null;
};

export type MaximizerSubscriptionResponseDtoMultipleEntriesItemsResponseDto = {
	Items?: Array<MaximizerSubscriptionResponseDto> | null;
};

export type MaximizerSubscriptionResponseDtoMultipleEntriesResponseDto = {
	Data?: MaximizerSubscriptionResponseDtoMultipleEntriesItemsResponseDto | null;
};

export type MaximizerSubscriptionResponseDtoSingleEntryItemResponseDto = {
	Item?: MaximizerSubscriptionResponseDto | null;
};

export type MaximizerSubscriptionResponseDtoSingleEntryResponseDto = {
	Data?: MaximizerSubscriptionResponseDtoSingleEntryItemResponseDto | null;
};

export type MaximizerTargetResponseDto = {
	TargetId?: string | null;
	Name?: string | null;
	Enabled?: boolean | null;
	Endpoint?: MaximizerTargetWebHookEndpointDto | null;
};

export type MaximizerTargetResponseDtoMultipleEntriesItemsResponseDto = {
	Items?: Array<MaximizerTargetResponseDto> | null;
};

export type MaximizerTargetResponseDtoMultipleEntriesResponseDto = {
	Data?: MaximizerTargetResponseDtoMultipleEntriesItemsResponseDto | null;
};

export type MaximizerTargetResponseDtoSingleEntryItemResponseDto = {
	Item?: MaximizerTargetResponseDto | null;
};

export type MaximizerTargetResponseDtoSingleEntryResponseDto = {
	Data?: MaximizerTargetResponseDtoSingleEntryItemResponseDto | null;
};

export type MaximizerTargetWebHookEndpointDto = {
	Url?: string | null;
	Headers?: Array<MaximizerHeader> | null;
};

export type MaximizerOperationInputs = {
	'accounts.configuration': {
		Configuration?: {
			SystemOption?: {
				FiscalYearStartMonth?: number;
				MultiCurrencyEnabled?: number;
				CorporateCurrency?: number;
			};
		};
	};
	'accounts.session': {
		AddressBook?: {
			Udbid?: number;
			Database?: number;
			DisplayValue?: number;
			WorkspaceId?: number;
		};
		User?: {
			Key?: {
				Value?: number;
				Uid?: number;
			};
			DisplayName?: number;
		};
	};
	'accounts.system': Record<string, never>;
	'accounts.verifyToken': Record<string, never>;
	'accounts.versions': {
		Current?: {
			DisplayValue?: number;
			Major?: number;
			Minor?: number;
			Beta?: number;
		};
		Supported?: Array<{
			DisplayValue?: number;
		}>;
	};
	'objects.create': {
		entity:
			| 'AbEntry'
			| 'Address'
			| 'Appointment'
			| 'Campaign'
			| 'CampaignSubscriber'
			| 'Case'
			| 'CurrencyRate'
			| 'Document'
			| 'DocumentLibrary'
			| 'FavoriteList'
			| 'Folder'
			| 'InteractionLog'
			| 'KeyFieldDefinition'
			| 'KeyFieldList'
			| 'Lead'
			| 'Note'
			| 'Opportunity'
			| 'ProcessSetup'
			| 'ProcessStageSetup'
			| 'RelatedEntry'
			| 'SalesProcessSetup'
			| 'SalesStageSetup'
			| 'SalesTeam'
			| 'Task'
			| 'Territory'
			| 'Workflow'
			| 'WorkflowAction'
			| 'WorkflowStage'
			| 'WorkflowTaskTemplate';
		data: {
			[field: string]: MaximizerJsonValue | undefined;
			Key?: string | null;
		};
		Compatibility?: Record<string, MaximizerJsonValue>;
		Globalization?: Record<string, MaximizerJsonValue>;
	};
	'objects.delete': {
		entity:
			| 'AbEntry'
			| 'Address'
			| 'Appointment'
			| 'Campaign'
			| 'CampaignSubscriber'
			| 'Case'
			| 'ColumnSetup'
			| 'CurrencyRate'
			| 'Document'
			| 'DocumentLibrary'
			| 'FavoriteList'
			| 'Folder'
			| 'InteractionLog'
			| 'KeyFieldDefinition'
			| 'KeyFieldList'
			| 'Lead'
			| 'Note'
			| 'Opportunity'
			| 'ProcessSetup'
			| 'ProcessStageSetup'
			| 'RelatedEntry'
			| 'SalesProcessSetup'
			| 'SalesTeam'
			| 'Task'
			| 'Territory'
			| 'Workflow'
			| 'WorkflowAction'
			| 'WorkflowStage'
			| 'WorkflowTaskTemplate';
		key: string;
		Compatibility?: Record<string, MaximizerJsonValue>;
		Configuration?: Record<string, MaximizerJsonValue>;
	};
	'objects.read': {
		entity:
			| 'AbEntry'
			| 'Activity'
			| 'Address'
			| 'Appointment'
			| 'Campaign'
			| 'CampaignSubscriber'
			| 'Case'
			| 'ColumnSetup'
			| 'CurrencyRate'
			| 'Document'
			| 'DocumentLibrary'
			| 'FavoriteList'
			| 'Folder'
			| 'Interaction'
			| 'InteractionLog'
			| 'KeyFieldDefinition'
			| 'KeyFieldList'
			| 'Lead'
			| 'Note'
			| 'Opportunity'
			| 'ProcessSetup'
			| 'ProcessStageSetup'
			| 'RelatedEntry'
			| 'SalesProcessSetup'
			| 'SalesStage'
			| 'SalesStageSetup'
			| 'SalesTeam'
			| 'Schema'
			| 'Task'
			| 'Territory'
			| 'User'
			| 'Workflow'
			| 'WorkflowAction'
			| 'WorkflowInstance'
			| 'WorkflowStage'
			| 'WorkflowTaskTemplate';
		query: {
			Scope?: Record<string, MaximizerJsonValue>;
			Criteria?: Record<string, MaximizerJsonValue>;
			GroupBy?: Record<string, MaximizerJsonValue>;
			OrderBy?: Record<string, MaximizerJsonValue>;
			Metadata?: Record<string, MaximizerJsonValue>;
			FieldOptions?: Record<string, MaximizerJsonValue>;
			Data?: Record<string, MaximizerJsonValue>;
		};
		Compatibility?: Record<string, MaximizerJsonValue>;
		Configuration?: Record<string, MaximizerJsonValue>;
	};
	'objects.update': {
		entity:
			| 'AbEntry'
			| 'Address'
			| 'Appointment'
			| 'Campaign'
			| 'Case'
			| 'ColumnSetup'
			| 'CurrencyRate'
			| 'DocumentLibrary'
			| 'FavoriteList'
			| 'Folder'
			| 'InteractionLog'
			| 'KeyFieldDefinition'
			| 'KeyFieldList'
			| 'Lead'
			| 'Note'
			| 'Opportunity'
			| 'ProcessSetup'
			| 'ProcessStageSetup'
			| 'RelatedEntry'
			| 'SalesProcessSetup'
			| 'SalesStageSetup'
			| 'SalesTeam'
			| 'Task'
			| 'Territory'
			| 'Workflow'
			| 'WorkflowAction'
			| 'WorkflowStage'
			| 'WorkflowTaskTemplate';
		data: {
			[field: string]: MaximizerJsonValue | undefined;
			Key: string;
		};
		Compatibility?: Record<string, MaximizerJsonValue>;
	};
	'objects.validate': {
		entity: 'Opportunity' | 'Task';
		data: Record<string, MaximizerJsonValue>;
		Compatibility?: Record<string, MaximizerJsonValue>;
	};
	'webhookSubscriptions.addRecipient': {
		SubscriptionId: string;
		Recipient: string;
	};
	'webhookSubscriptions.create': {
		Entity?: string | null;
		Op?: string | null;
		TargetId?: string;
		Recipients?: Array<string> | null;
		Filter?: Array<MaximizerJsonValue> | null;
	};
	'webhookSubscriptions.delete': {
		SubscriptionId: string;
	};
	'webhookSubscriptions.list': {
		/** Optional filter by Target Id */
		TargetId?: string;
		/** Optional filter by Entity */
		Entity?: string;
		/** Optional filter by Operation */
		Op?: string;
	};
	'webhookSubscriptions.removeRecipient': {
		SubscriptionId: string;
		Recipient: string;
	};
	'webhookSubscriptions.update': {
		SubscriptionId: string;
		Entity?: string | null;
		Op?: string | null;
		TargetId?: string;
		Recipients?: Array<string> | null;
		Filter?: Array<MaximizerJsonValue> | null;
	};
	'webhookTargets.create': {
		Name: string;
		Endpoint: {
			Url: string;
		};
	};
	'webhookTargets.delete': {
		TargetId: string;
	};
	'webhookTargets.disable': {
		TargetId: string;
	};
	'webhookTargets.enable': {
		TargetId: string;
	};
	'webhookTargets.list': {
		/** Optional filter by Target name */
		Name?: string;
	};
	'webhookTargets.update': {
		TargetId: string;
		Name: string;
		Endpoint: {
			Url: string;
		};
	};
	'workflows.start': {
		Key: string;
		ParentKey: string;
		WithKey?: string;
	};
};

export type MaximizerOperationOutputs = {
	'accounts.configuration': {
		Code?: number | null;
		Msg?: Array<string> | null;
	};
	'accounts.session': {
		Code?: number | null;
		Msg?: Array<string> | null;
	};
	'accounts.system': {
		Code?: number | null;
		Msg?: Array<string> | null;
	};
	'accounts.verifyToken': {
		/** Maximizer accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.versions': {
		Code?: number | null;
		Msg?: Array<string> | null;
	};
	'objects.create': {
		Code?: number | null;
		Msg?: Array<string> | null;
	};
	'objects.delete': {
		Code?: number | null;
		Msg?: Array<string> | null;
	};
	'objects.read': {
		[entity: string]: MaximizerJsonValue | undefined;
		Code?: number | null;
		Msg?: Array<string> | null;
	};
	'objects.update': {
		Code?: number | null;
		Msg?: Array<string> | null;
	};
	'objects.validate': {
		Code?: number | null;
		Msg?: Array<string> | null;
	};
	'webhookSubscriptions.addRecipient': {
		/** Maximizer accepted the call; it answered with no body. */
		success: true;
	};
	'webhookSubscriptions.create': MaximizerSubscriptionResponseDtoSingleEntryResponseDto;
	'webhookSubscriptions.delete': {
		/** Maximizer accepted the call; it answered with no body. */
		success: true;
	};
	'webhookSubscriptions.list': MaximizerSubscriptionResponseDtoMultipleEntriesResponseDto;
	'webhookSubscriptions.removeRecipient': {
		/** Maximizer accepted the call; it answered with no body. */
		success: true;
	};
	'webhookSubscriptions.update': MaximizerSubscriptionResponseDtoSingleEntryResponseDto;
	'webhookTargets.create': MaximizerTargetResponseDtoSingleEntryResponseDto;
	'webhookTargets.delete': {
		/** Maximizer accepted the call; it answered with no body. */
		success: true;
	};
	'webhookTargets.disable': {
		/** Maximizer accepted the call; it answered with no body. */
		success: true;
	};
	'webhookTargets.enable': {
		/** Maximizer accepted the call; it answered with no body. */
		success: true;
	};
	'webhookTargets.list': MaximizerTargetResponseDtoMultipleEntriesResponseDto;
	'webhookTargets.update': MaximizerTargetResponseDtoSingleEntryResponseDto;
	'workflows.start': {
		Code?: number | null;
		Msg?: Array<string> | null;
	};
};
