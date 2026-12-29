// Generated from the same Genesys Platform API v2 descriptors as operations.json.
// Query parameters and body fields reflect the request schema. Vendor replies
// may omit fields depending on scopes, expansions and division permissions.
import type { z } from 'zod';

type Json = z.infer<ReturnType<typeof z.json>>;
type Fields = { [field: string]: Json | undefined };
type InputActions = {
	skillsToRemove?: Array<InputSkillsToRemove> | null;
};
type InputAcwSettings = {
	wrapupPrompt?:
		| 'MANDATORY'
		| 'OPTIONAL'
		| 'MANDATORY_TIMEOUT'
		| 'MANDATORY_FORCED_TIMEOUT'
		| 'AGENT_REQUESTED'
		| null;
	timeoutMs?: number | null;
};
type InputAddressableEntityRef = {
	id?: string | null;
	selfUri?: string | null;
};
type InputAgentOwnedRouting = {
	enableAgentOwnedCallbacks?: boolean | null;
	maxOwnedCallbackHours?: number | null;
	maxOwnedCallbackDelayHours?: number | null;
};
type InputAggregationRange = {
	gte?: number | null;
	lt?: number | null;
};
type InputAnalyticsQueryAggregation = {
	type?: 'termFrequency' | 'numericRange' | null;
	dimension?: string | null;
	metric?: string | null;
	size?: number | null;
	ranges?: Array<InputAggregationRange> | null;
};
type InputAsyncConversationQuery = {
	conversationFilters?: Array<InputConversationDetailQueryFilter> | null;
	segmentFilters?: Array<InputSegmentDetailQueryFilter> | null;
	evaluationFilters?: Array<InputEvaluationDetailQueryFilter> | null;
	surveyFilters?: Array<InputSurveyDetailQueryFilter> | null;
	resolutionFilters?: Array<InputResolutionDetailQueryFilter> | null;
	order?: 'asc' | 'desc' | 'unordered' | null;
	orderBy?:
		| 'conversationStart'
		| 'conversationEnd'
		| 'segmentStart'
		| 'segmentEnd'
		| null;
	interval: string;
	limit?: number | null;
	startOfDayIntervalMatching?: boolean | null;
};
type InputBiography = {
	biography?: string | null;
	interests?: Array<string> | null;
	hobbies?: Array<string> | null;
	spouse?: string | null;
	education?: Array<InputEducation> | null;
};
type InputBullseye = {
	rings?: Array<InputRing> | null;
};
type InputCallbackMediaSettings = {
	enableAutoAnswer?: boolean | null;
	alertingTimeoutSeconds?: number | null;
	serviceLevel?: InputServiceLevel | null;
	autoAnswerAlertToneSeconds?: number | null;
	manualAnswerAlertToneSeconds?: number | null;
	mode?: 'AgentFirst' | 'CustomerFirst' | null;
	enableAutoDialAndEnd?: boolean | null;
	autoDialDelaySeconds?: number | null;
	autoEndDelaySeconds?: number | null;
	pacingModifier?: number | null;
	maxRetryCount?: number | null;
	retryDelaySeconds?: number | null;
	liveVoiceReactionType?:
		| 'HangUp'
		| 'TransferToQueue'
		| 'TransferToFlow'
		| null;
	liveVoiceFlow?: InputDomainEntityRef | null;
	answeringMachineReactionType?:
		| 'HangUp'
		| 'TransferToQueue'
		| 'TransferToFlow'
		| null;
	answeringMachineFlow?: InputDomainEntityRef | null;
	edgeGroup?: InputDomainEntityRef | null;
	site?: InputDomainEntityRef | null;
	enableAgentReservation?: boolean | null;
	maxCallbackDelayHours?: number | null;
};
type InputCannedResponseLibraries = {
	libraryIds?: Array<string> | null;
	mode?: 'All' | 'SelectedOnly' | 'None' | null;
};
type InputChat = {
	jabberId?: string | null;
};
type InputConditionalGroupActivation = {
	pilotRule?: InputConditionalGroupActivationPilotRule | null;
	rules?: Array<InputConditionalGroupActivationRule> | null;
};
type InputConditionalGroupActivationCondition = {
	simpleMetric?: InputConditionalGroupActivationSimpleMetric | null;
	operator?:
		| 'GreaterThan'
		| 'GreaterThanOrEqualTo'
		| 'LessThan'
		| 'LessThanOrEqualTo'
		| 'EqualTo'
		| 'NotEqualTo'
		| null;
	value?: number | null;
};
type InputConditionalGroupActivationPilotRule = {
	conditions?: Array<InputConditionalGroupActivationCondition> | null;
	conditionExpression?: string | null;
};
type InputConditionalGroupActivationRule = {
	conditions?: Array<InputConditionalGroupActivationCondition> | null;
	conditionExpression?: string | null;
	groups?: Array<InputMemberGroup> | null;
};
type InputConditionalGroupActivationSimpleMetric = {
	metric?: 'EstimatedWaitTime' | 'IdleAgentCount' | 'ServiceLevel' | null;
	queue?: InputDomainEntityRef | null;
};
type InputConditionalGroupRouting = {
	rules?: Array<InputConditionalGroupRoutingRule> | null;
};
type InputConditionalGroupRoutingRule = {
	queue?: InputDomainEntityRef | null;
	metric?: 'EstimatedWaitTime' | 'ServiceLevel' | null;
	operator?:
		| 'GreaterThan'
		| 'GreaterThanOrEqualTo'
		| 'LessThan'
		| 'LessThanOrEqualTo'
		| null;
	conditionValue?: number | null;
	groups?: Array<InputMemberGroup> | null;
	waitSeconds?: number | null;
};
type InputContact = {
	address?: string | null;
	display?: string | null;
	mediaType?: 'PHONE' | 'EMAIL' | 'SMS' | null;
	type?:
		| 'PRIMARY'
		| 'WORK'
		| 'WORK2'
		| 'WORK3'
		| 'WORK4'
		| 'HOME'
		| 'MOBILE'
		| 'MAIN'
		| 'OTHER'
		| null;
	extension?: string | null;
	countryCode?: string | null;
	integration?: string | null;
};
type InputConversationAggregateQueryClause = {
	type: 'and' | 'or';
	predicates: Array<InputConversationAggregateQueryPredicate>;
};
type InputConversationAggregateQueryFilter = {
	type: 'and' | 'or';
	clauses?: Array<InputConversationAggregateQueryClause> | null;
	predicates?: Array<InputConversationAggregateQueryPredicate> | null;
};
type InputConversationAggregateQueryPredicate = {
	type?: 'dimension' | 'property' | 'metric' | null;
	dimension?:
		| 'activeRouting'
		| 'activeSkillId'
		| 'addressFrom'
		| 'addressTo'
		| 'agentAssistantId'
		| 'agentBullseyeRing'
		| 'agentOwned'
		| 'agentRank'
		| 'agentScore'
		| 'ani'
		| 'assignerId'
		| 'authenticated'
		| 'canonicalExternalContactId'
		| 'conversationId'
		| 'conversationInitiator'
		| 'convertedFrom'
		| 'convertedTo'
		| 'customerParticipation'
		| 'deliveryStatus'
		| 'destinationAddress'
		| 'direction'
		| 'disconnectType'
		| 'divisionId'
		| 'dnis'
		| 'edgeId'
		| 'eligibleAgentCount'
		| 'errorCode'
		| 'extendedDeliveryStatus'
		| 'externalContactId'
		| 'externalMediaCount'
		| 'externalOrganizationId'
		| 'externalTag'
		| 'firstQueue'
		| 'flaggedReason'
		| 'flowInType'
		| 'flowOutType'
		| 'groupId'
		| 'interactionType'
		| 'journeyActionId'
		| 'journeyActionMapId'
		| 'journeyActionMapVersion'
		| 'journeyCustomerId'
		| 'journeyCustomerIdType'
		| 'journeyCustomerSessionId'
		| 'journeyCustomerSessionIdType'
		| 'knowledgeBaseId'
		| 'mediaCount'
		| 'mediaType'
		| 'messageType'
		| 'originatingDirection'
		| 'originatingSocialMediaPublic'
		| 'outboundCampaignId'
		| 'outboundContactId'
		| 'outboundContactListId'
		| 'participantName'
		| 'peerId'
		| 'proposedAgentId'
		| 'provider'
		| 'purpose'
		| 'queueId'
		| 'remote'
		| 'removedSkillId'
		| 'requestedLanguageId'
		| 'requestedRouting'
		| 'requestedRoutingSkillId'
		| 'roomId'
		| 'routingPriority'
		| 'routingRing'
		| 'routingRule'
		| 'routingRuleType'
		| 'scoredAgentId'
		| 'selectedAgentId'
		| 'selectedAgentRank'
		| 'selfServed'
		| 'sessionDnis'
		| 'sessionId'
		| 'skillExpressionId'
		| 'stationId'
		| 'teamId'
		| 'usedRouting'
		| 'userId'
		| 'videoPresent'
		| 'waitingInteractionCount'
		| 'wrapUpCode'
		| null;
	operator?: 'matches' | 'exists' | 'notExists' | null;
	value?: string | null;
	range?: InputNumericRange | null;
};
type InputConversationAggregationQuery = {
	interval: string;
	granularity?: string | null;
	timeZone?: string | null;
	groupBy?: Array<
		| 'activeRouting'
		| 'activeSkillId'
		| 'addressFrom'
		| 'addressTo'
		| 'agentAssistantId'
		| 'agentBullseyeRing'
		| 'agentOwned'
		| 'agentRank'
		| 'agentScore'
		| 'ani'
		| 'assignerId'
		| 'authenticated'
		| 'conversationId'
		| 'conversationInitiator'
		| 'convertedFrom'
		| 'convertedTo'
		| 'customerParticipation'
		| 'deliveryStatus'
		| 'destinationAddress'
		| 'direction'
		| 'disconnectType'
		| 'divisionId'
		| 'dnis'
		| 'edgeId'
		| 'eligibleAgentCount'
		| 'errorCode'
		| 'extendedDeliveryStatus'
		| 'externalContactId'
		| 'externalMediaCount'
		| 'externalOrganizationId'
		| 'externalTag'
		| 'firstQueue'
		| 'flaggedReason'
		| 'flowInType'
		| 'flowOutType'
		| 'groupId'
		| 'interactionType'
		| 'journeyActionId'
		| 'journeyActionMapId'
		| 'journeyActionMapVersion'
		| 'journeyCustomerId'
		| 'journeyCustomerIdType'
		| 'journeyCustomerSessionId'
		| 'journeyCustomerSessionIdType'
		| 'knowledgeBaseId'
		| 'mediaCount'
		| 'mediaType'
		| 'messageType'
		| 'originatingDirection'
		| 'originatingSocialMediaPublic'
		| 'outboundCampaignId'
		| 'outboundContactId'
		| 'outboundContactListId'
		| 'participantName'
		| 'peerId'
		| 'proposedAgentId'
		| 'provider'
		| 'purpose'
		| 'queueId'
		| 'remote'
		| 'removedSkillId'
		| 'requestedLanguageId'
		| 'requestedRouting'
		| 'requestedRoutingSkillId'
		| 'roomId'
		| 'routingPriority'
		| 'routingRing'
		| 'routingRule'
		| 'routingRuleType'
		| 'scoredAgentId'
		| 'selectedAgentId'
		| 'selectedAgentRank'
		| 'selfServed'
		| 'sessionDnis'
		| 'sessionId'
		| 'skillExpressionId'
		| 'stationId'
		| 'teamId'
		| 'usedRouting'
		| 'userId'
		| 'videoPresent'
		| 'waitingInteractionCount'
		| 'wrapUpCode'
	> | null;
	filter?: InputConversationAggregateQueryFilter | null;
	metrics: Array<
		| 'nAgentDeclined'
		| 'nAlertExpired'
		| 'nBlindTransferred'
		| 'nBotInteractions'
		| 'nCallbackAttempts'
		| 'nCallbackOverSla'
		| 'nCallbackScheduled'
		| 'nCfcOffered'
		| 'nCobrowseSessions'
		| 'nConnected'
		| 'nConsult'
		| 'nConsultTransferred'
		| 'nConversations'
		| 'nError'
		| 'nOffered'
		| 'nOutbound'
		| 'nOutboundAbandoned'
		| 'nOutboundAttempted'
		| 'nOutboundConnected'
		| 'nOverSla'
		| 'nStateTransitionError'
		| 'nTakeover'
		| 'nTransferred'
		| 'oAudioMessageCount'
		| 'oCallbackServiceLevel'
		| 'oExternalAudioMessageCount'
		| 'oExternalMediaCount'
		| 'oMediaCount'
		| 'oMessageCount'
		| 'oMessageSegmentCount'
		| 'oMessageTurn'
		| 'oServiceLevel'
		| 'oServiceTarget'
		| 'oSkillExpressionApplications'
		| 'tAbandon'
		| 'tAcd'
		| 'tActiveCallback'
		| 'tActiveCallbackComplete'
		| 'tActiveVideo'
		| 'tAcw'
		| 'tAgentResponseTime'
		| 'tAgentVideoConnected'
		| 'tAlert'
		| 'tAnswered'
		| 'tAverageAgentResponseTime'
		| 'tAverageCustomerResponseTime'
		| 'tBarging'
		| 'tCallbackAbandon'
		| 'tCallbackConnect'
		| 'tCallbackNotReached'
		| 'tCallbackVirtualWait'
		| 'tCfcAbandon'
		| 'tCfcAcd'
		| 'tCfcAnswered'
		| 'tCfcFlowOut'
		| 'tCoaching'
		| 'tCoachingComplete'
		| 'tConnected'
		| 'tContacting'
		| 'tDialing'
		| 'tFirstConnect'
		| 'tFirstDial'
		| 'tFirstEngagement'
		| 'tFirstResponse'
		| 'tFlowOut'
		| 'tHandle'
		| 'tHeld'
		| 'tHeldComplete'
		| 'tIvr'
		| 'tMonitoring'
		| 'tMonitoringComplete'
		| 'tNotResponding'
		| 'tPark'
		| 'tParkComplete'
		| 'tScreenMonitoring'
		| 'tShortAbandon'
		| 'tSnippetRecord'
		| 'tTalk'
		| 'tTalkComplete'
		| 'tTransmitting'
		| 'tUserResponseTime'
		| 'tVoicemail'
		| 'tWait'
	>;
	flattenMultivaluedDimensions?: boolean | null;
	views?: Array<InputConversationAggregationView> | null;
	alternateTimeDimension?: 'eventTime' | null;
	queryType?: 'bottomN' | 'groupBy' | 'topN' | null;
	sortMetric?: InputConversationAggregationSort | null;
	limit?: number | null;
};
type InputConversationAggregationSort = {
	name:
		| 'nAgentDeclined'
		| 'nAlertExpired'
		| 'nBlindTransferred'
		| 'nBotInteractions'
		| 'nCallbackAttempts'
		| 'nCallbackOverSla'
		| 'nCallbackScheduled'
		| 'nCfcOffered'
		| 'nCobrowseSessions'
		| 'nConnected'
		| 'nConsult'
		| 'nConsultTransferred'
		| 'nConversations'
		| 'nError'
		| 'nOffered'
		| 'nOutbound'
		| 'nOutboundAbandoned'
		| 'nOutboundAttempted'
		| 'nOutboundConnected'
		| 'nOverSla'
		| 'nStateTransitionError'
		| 'nTakeover'
		| 'nTransferred'
		| 'oAudioMessageCount'
		| 'oExternalAudioMessageCount'
		| 'oExternalMediaCount'
		| 'oMediaCount'
		| 'oMessageCount'
		| 'oMessageSegmentCount'
		| 'oMessageTurn'
		| 'oServiceTarget'
		| 'oSkillExpressionApplications'
		| 'tAbandon'
		| 'tAcd'
		| 'tActiveCallback'
		| 'tActiveCallbackComplete'
		| 'tActiveVideo'
		| 'tAcw'
		| 'tAgentResponseTime'
		| 'tAgentVideoConnected'
		| 'tAlert'
		| 'tAnswered'
		| 'tAverageAgentResponseTime'
		| 'tAverageCustomerResponseTime'
		| 'tBarging'
		| 'tCallbackAbandon'
		| 'tCallbackConnect'
		| 'tCallbackNotReached'
		| 'tCallbackVirtualWait'
		| 'tCfcAbandon'
		| 'tCfcAcd'
		| 'tCfcAnswered'
		| 'tCfcFlowOut'
		| 'tCoaching'
		| 'tCoachingComplete'
		| 'tConnected'
		| 'tContacting'
		| 'tDialing'
		| 'tFirstConnect'
		| 'tFirstDial'
		| 'tFirstEngagement'
		| 'tFirstResponse'
		| 'tFlowOut'
		| 'tHandle'
		| 'tHeld'
		| 'tHeldComplete'
		| 'tIvr'
		| 'tMonitoring'
		| 'tMonitoringComplete'
		| 'tNotResponding'
		| 'tPark'
		| 'tParkComplete'
		| 'tScreenMonitoring'
		| 'tSnippetRecord'
		| 'tTalk'
		| 'tTalkComplete'
		| 'tTransmitting'
		| 'tUserResponseTime'
		| 'tVoicemail';
	function: 'average' | 'count' | 'max' | 'min' | 'sum';
};
type InputConversationAggregationView = {
	target:
		| 'nAgentDeclined'
		| 'nAlertExpired'
		| 'nBlindTransferred'
		| 'nBotInteractions'
		| 'nCallbackAttempts'
		| 'nCallbackOverSla'
		| 'nCallbackScheduled'
		| 'nCfcOffered'
		| 'nCobrowseSessions'
		| 'nConnected'
		| 'nConsult'
		| 'nConsultTransferred'
		| 'nConversations'
		| 'nError'
		| 'nOffered'
		| 'nOutbound'
		| 'nOutboundAbandoned'
		| 'nOutboundAttempted'
		| 'nOutboundConnected'
		| 'nOverSla'
		| 'nStateTransitionError'
		| 'nTakeover'
		| 'nTransferred'
		| 'oAudioMessageCount'
		| 'oCallbackServiceLevel'
		| 'oExternalAudioMessageCount'
		| 'oExternalMediaCount'
		| 'oMediaCount'
		| 'oMessageCount'
		| 'oMessageSegmentCount'
		| 'oMessageTurn'
		| 'oServiceLevel'
		| 'oServiceTarget'
		| 'oSkillExpressionApplications'
		| 'tAbandon'
		| 'tAcd'
		| 'tActiveCallback'
		| 'tActiveCallbackComplete'
		| 'tActiveVideo'
		| 'tAcw'
		| 'tAgentResponseTime'
		| 'tAgentVideoConnected'
		| 'tAlert'
		| 'tAnswered'
		| 'tAverageAgentResponseTime'
		| 'tAverageCustomerResponseTime'
		| 'tBarging'
		| 'tCallbackAbandon'
		| 'tCallbackConnect'
		| 'tCallbackNotReached'
		| 'tCallbackVirtualWait'
		| 'tCfcAbandon'
		| 'tCfcAcd'
		| 'tCfcAnswered'
		| 'tCfcFlowOut'
		| 'tCoaching'
		| 'tCoachingComplete'
		| 'tConnected'
		| 'tContacting'
		| 'tDialing'
		| 'tFirstConnect'
		| 'tFirstDial'
		| 'tFirstEngagement'
		| 'tFirstResponse'
		| 'tFlowOut'
		| 'tHandle'
		| 'tHeld'
		| 'tHeldComplete'
		| 'tIvr'
		| 'tMonitoring'
		| 'tMonitoringComplete'
		| 'tNotResponding'
		| 'tPark'
		| 'tParkComplete'
		| 'tScreenMonitoring'
		| 'tShortAbandon'
		| 'tSnippetRecord'
		| 'tTalk'
		| 'tTalkComplete'
		| 'tTransmitting'
		| 'tUserResponseTime'
		| 'tVoicemail'
		| 'tWait';
	name: string;
	function: 'rangeBound';
	range?: InputAggregationRange | null;
};
type InputConversationDetailQueryClause = {
	type: 'and' | 'or';
	predicates: Array<InputConversationDetailQueryPredicate>;
};
type InputConversationDetailQueryFilter = {
	type: 'and' | 'or';
	clauses?: Array<InputConversationDetailQueryClause> | null;
	predicates?: Array<InputConversationDetailQueryPredicate> | null;
};
type InputConversationDetailQueryPredicate = {
	type?: 'dimension' | 'property' | 'metric' | null;
	dimension?:
		| 'accessAttribute'
		| 'conversationEnd'
		| 'conversationId'
		| 'conversationInitiator'
		| 'conversationStart'
		| 'customerParticipation'
		| 'divisionId'
		| 'externalTag'
		| 'mediaStatsMinConversationMos'
		| 'originatingDirection'
		| 'originatingSocialMediaPublic'
		| null;
	metric?:
		| 'nAgentDeclined'
		| 'nAlertExpired'
		| 'nBlindTransferred'
		| 'nBotInteractions'
		| 'nCallbackAttempts'
		| 'nCallbackOverSla'
		| 'nCallbackScheduled'
		| 'nCfcOffered'
		| 'nCobrowseSessions'
		| 'nConnected'
		| 'nConsult'
		| 'nConsultTransferred'
		| 'nConversations'
		| 'nError'
		| 'nFlow'
		| 'nFlowMilestone'
		| 'nFlowOutcome'
		| 'nFlowOutcomeFailed'
		| 'nOffered'
		| 'nOutbound'
		| 'nOutboundAbandoned'
		| 'nOutboundAttempted'
		| 'nOutboundConnected'
		| 'nOverSla'
		| 'nStateTransitionError'
		| 'nTakeover'
		| 'nTransferred'
		| 'oAudioMessageCount'
		| 'oExternalAudioMessageCount'
		| 'oExternalMediaCount'
		| 'oFlowMilestone'
		| 'oMediaCount'
		| 'oMessageCount'
		| 'oMessageSegmentCount'
		| 'oMessageTurn'
		| 'oSkillExpressionApplications'
		| 'tAbandon'
		| 'tAcd'
		| 'tActiveCallback'
		| 'tActiveCallbackComplete'
		| 'tActiveVideo'
		| 'tAcw'
		| 'tAgentResponseTime'
		| 'tAgentVideoConnected'
		| 'tAlert'
		| 'tAnswered'
		| 'tAverageAgentResponseTime'
		| 'tAverageCustomerResponseTime'
		| 'tBarging'
		| 'tCallbackAbandon'
		| 'tCallbackConnect'
		| 'tCallbackNotReached'
		| 'tCallbackVirtualWait'
		| 'tCfcAbandon'
		| 'tCfcAcd'
		| 'tCfcAnswered'
		| 'tCfcFlowOut'
		| 'tCoaching'
		| 'tCoachingComplete'
		| 'tConnected'
		| 'tContacting'
		| 'tConversationDuration'
		| 'tDialing'
		| 'tFirstConnect'
		| 'tFirstDial'
		| 'tFirstEngagement'
		| 'tFirstResponse'
		| 'tFlow'
		| 'tFlowDisconnect'
		| 'tFlowExit'
		| 'tFlowOut'
		| 'tFlowOutcome'
		| 'tHandle'
		| 'tHeld'
		| 'tHeldComplete'
		| 'tIvr'
		| 'tMonitoring'
		| 'tMonitoringComplete'
		| 'tNotResponding'
		| 'tPark'
		| 'tParkComplete'
		| 'tScreenMonitoring'
		| 'tShortAbandon'
		| 'tSnippetRecord'
		| 'tTalk'
		| 'tTalkComplete'
		| 'tTransmitting'
		| 'tUserResponseTime'
		| 'tVoicemail'
		| null;
	operator?: 'matches' | 'exists' | 'notExists' | null;
	value?: string | null;
	range?: InputNumericRange | null;
};
type InputConversationQuery = {
	conversationFilters?: Array<InputConversationDetailQueryFilter> | null;
	segmentFilters?: Array<InputSegmentDetailQueryFilter> | null;
	evaluationFilters?: Array<InputEvaluationDetailQueryFilter> | null;
	surveyFilters?: Array<InputSurveyDetailQueryFilter> | null;
	resolutionFilters?: Array<InputResolutionDetailQueryFilter> | null;
	order?: 'asc' | 'desc' | 'unordered' | null;
	orderBy?:
		| 'conversationStart'
		| 'conversationEnd'
		| 'segmentStart'
		| 'segmentEnd'
		| null;
	interval: string;
	aggregations?: Array<InputAnalyticsQueryAggregation> | null;
	paging?: InputPagingSpec | null;
};
type InputCreateOutboundMessagingConversationRequest = {
	queueId: string;
	toAddress: string;
	toAddressMessengerType: 'sms' | 'open' | 'whatsapp';
	useExistingConversation?: boolean | null;
	externalContactId?: string | null;
	useUserFromAddress?: boolean | null;
};
type InputCreateQueueRequest = {
	id?: string | null;
	name: string;
	division?: InputWritableDivision | null;
	description?: string | null;
	dateCreated?: string | null;
	dateModified?: string | null;
	modifiedBy?: string | null;
	createdBy?: string | null;
	memberCount?: number | null;
	userMemberCount?: number | null;
	joinedMemberCount?: number | null;
	mediaSettings?: InputQueueMediaSettings | null;
	routingRules?: Array<InputRoutingRule> | null;
	conditionalGroupRouting?: InputConditionalGroupRouting | null;
	conditionalGroupActivation?: InputConditionalGroupActivation | null;
	bullseye?: InputBullseye | null;
	scoringMethod?: 'TimestampAndPriority' | 'PriorityOnly' | null;
	lastAgentRoutingMode?: 'Disabled' | 'QueueMembersOnly' | 'AnyAgent' | null;
	acwSettings?: InputAcwSettings | null;
	skillEvaluationMethod?: 'NONE' | 'BEST' | 'ALL' | null;
	memberGroups?: Array<InputMemberGroup> | null;
	queueFlow?: InputDomainEntityRef | null;
	emailInQueueFlow?: InputDomainEntityRef | null;
	messageInQueueFlow?: InputDomainEntityRef | null;
	whisperPrompt?: InputDomainEntityRef | null;
	onHoldPrompt?: InputDomainEntityRef | null;
	defaultMediaLanguage?: string | null;
	autoAnswerOnly?: boolean | null;
	cannedResponseLibraries?: InputCannedResponseLibraries | null;
	enableTranscription?: boolean | null;
	enableAudioMonitoring?: boolean | null;
	enableManualAssignment?: boolean | null;
	agentOwnedRouting?: InputAgentOwnedRouting | null;
	directRouting?: InputDirectRouting | null;
	callingPartyName?: string | null;
	callingPartyNumber?: string | null;
	defaultScripts?: Record<string, InputScript> | null;
	outboundMessagingAddresses?: InputQueueMessagingAddresses | null;
	outboundEmailAddress?: InputQueueEmailAddress | null;
	peerId?: string | null;
	suppressInQueueCallRecording?: boolean | null;
	sourceQueueId?: string | null;
	selfUri?: string | null;
};
type InputCreateRoutingSkill = {
	name: string;
	divisionId?: string | null;
};
type InputCreateUser = {
	name: string;
	department?: string | null;
	email: string;
	addresses?: Array<InputContact> | null;
	title?: string | null;
	password?: string | null;
	divisionId: string;
	state?: 'active' | 'inactive' | 'deleted' | null;
};
type InputDirectRouting = {
	callMediaSettings?: InputDirectRoutingMediaSettings | null;
	emailMediaSettings?: InputDirectRoutingMediaSettings | null;
	messageMediaSettings?: InputDirectRoutingMediaSettings | null;
	backupQueueId?: string | null;
	waitForAgent?: boolean | null;
	agentWaitSeconds?: number | null;
};
type InputDirectRoutingMediaSettings = {
	useAgentAddressOutbound?: boolean | null;
};
type InputDivision = {
	id?: string | null;
	name?: string | null;
	selfUri?: string | null;
};
type InputDomainEntityRef = {
	id?: string | null;
	name?: string | null;
	selfUri?: string | null;
};
type InputDomainRole = {
	id?: string | null;
	name?: string | null;
};
type InputEducation = {
	school?: string | null;
	fieldOfStudy?: string | null;
	notes?: string | null;
	dateStart?: string | null;
	dateEnd?: string | null;
};
type InputEmailAddress = {
	email?: string | null;
	name?: string | null;
};
type InputEmailMediaSettings = {
	enableAutoAnswer?: boolean | null;
	alertingTimeoutSeconds?: number | null;
	serviceLevel?: InputServiceLevel | null;
	autoAnswerAlertToneSeconds?: number | null;
	manualAnswerAlertToneSeconds?: number | null;
	allOutboundEmailAddresses?: Array<InputQueueEmailAddress> | null;
};
type InputEmployerInfo = {
	officialName?: string | null;
	employeeId?: string | null;
	employeeType?: string | null;
	dateHire?: string | null;
};
type InputEvaluationDetailQueryClause = {
	type: 'and' | 'or';
	predicates: Array<InputEvaluationDetailQueryPredicate>;
};
type InputEvaluationDetailQueryFilter = {
	type: 'and' | 'or';
	clauses?: Array<InputEvaluationDetailQueryClause> | null;
	predicates?: Array<InputEvaluationDetailQueryPredicate> | null;
};
type InputEvaluationDetailQueryPredicate = {
	type?: 'dimension' | 'property' | 'metric' | null;
	dimension?:
		| 'assigneeApplicable'
		| 'assigneeId'
		| 'calibrationId'
		| 'contextId'
		| 'deleted'
		| 'evaluationId'
		| 'evaluationStatus'
		| 'evaluatorId'
		| 'eventTime'
		| 'formId'
		| 'formName'
		| 'queueId'
		| 'released'
		| 'rescored'
		| 'systemSubmitted'
		| 'userId'
		| null;
	metric?: 'oTotalCriticalScore' | 'oTotalScore' | null;
	operator?: 'matches' | 'exists' | 'notExists' | null;
	value?: string | null;
	range?: InputNumericRange | null;
};
type InputExpansionCriterium = {
	type?: 'TIMEOUT_SECONDS' | null;
	threshold?: number | null;
};
type InputGeolocation = {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	primary?: boolean | null;
	latitude?: number | null;
	longitude?: number | null;
	country?: string | null;
	region?: string | null;
	city?: string | null;
	locations?: Array<InputLocationDefinition> | null;
	selfUri?: string | null;
};
type InputGroup = {
	id?: string | null;
	name: string;
	description?: string | null;
	dateModified?: string | null;
	memberCount?: number | null;
	state?: 'active' | 'inactive' | 'deleted' | null;
	version?: number | null;
	type: 'official' | 'social';
	images?: Array<InputImage> | null;
	addresses?: Array<InputGroupContact> | null;
	rulesVisible: boolean;
	visibility: 'public' | 'owners' | 'members';
	rolesEnabled?: boolean | null;
	includeOwners?: boolean | null;
	callsEnabled?: boolean | null;
	email?: string | null;
	owners?: Array<InputUser> | null;
	selfUri?: string | null;
};
type InputGroupContact = {
	address: string;
	extension?: string | null;
	display?: string | null;
	type: 'GROUPRING' | 'GROUPPHONE';
	mediaType: 'PHONE';
};
type InputGroupCreate = {
	id?: string | null;
	name: string;
	description?: string | null;
	dateModified?: string | null;
	memberCount?: number | null;
	state?: 'active' | 'inactive' | 'deleted' | null;
	version?: number | null;
	type: 'official' | 'social';
	images?: Array<InputImage> | null;
	addresses?: Array<InputGroupContact> | null;
	rulesVisible: boolean;
	visibility: 'public' | 'owners' | 'members';
	rolesEnabled?: boolean | null;
	includeOwners?: boolean | null;
	callsEnabled?: boolean | null;
	email?: string | null;
	ownerIds?: Array<string> | null;
	selfUri?: string | null;
};
type InputGroupSearchCriteria = {
	endValue?: string | null;
	values?: Array<string> | null;
	startValue?: string | null;
	value?: string | null;
	operator?: 'AND' | 'OR' | 'NOT' | null;
	group?: Array<InputGroupSearchCriteria> | null;
	dateFormat?: string | null;
	type:
		| 'EXACT'
		| 'STARTS_WITH'
		| 'CONTAINS'
		| 'REGEX'
		| 'TERM'
		| 'TERMS'
		| 'REQUIRED_FIELDS'
		| 'MATCH_ALL';
	fields?: Array<string> | null;
};
type InputGroupSearchRequest = {
	sortOrder?: 'ASC' | 'DESC' | 'SCORE' | null;
	sortBy?: string | null;
	pageSize?: number | null;
	pageNumber?: number | null;
	sort?: Array<InputSearchSort> | null;
	query?: Array<InputGroupSearchCriteria> | null;
};
type InputImage = {
	resolution?: string | null;
	imageUri?: string | null;
};
type InputInactivityTimeoutSettings = {
	timeoutSeconds?: number | null;
	actionType?: 'DISCONNECT' | 'SEND_TO_ARCHITECT_FLOW' | null;
	flowId?: InputDomainEntityRef | null;
};
type InputInboundRoute = {
	id?: string | null;
	name?: string | null;
	pattern: string;
	queue?: InputDomainEntityRef | null;
	priority?: number | null;
	skills?: Array<InputDomainEntityRef> | null;
	language?: InputDomainEntityRef | null;
	fromName: string;
	fromEmail?: string | null;
	flow?: InputDomainEntityRef | null;
	replyEmailAddress?: InputQueueEmailAddress | null;
	autoBcc?: Array<InputEmailAddress> | null;
	spamFlow?: InputDomainEntityRef | null;
	signature?: InputSignature | null;
	historyInclusion?: 'Include' | 'Exclude' | 'Optional' | null;
	allowMultipleActions?: boolean | null;
	mailboxFolders?: Array<string> | null;
	status?: 'Pending' | 'Active' | 'Removing' | 'Error' | null;
	selfUri?: string | null;
};
type InputLocation = {
	id?: string | null;
	floorplanId?: string | null;
	coordinates?: Record<string, number> | null;
	notes?: string | null;
	locationDefinition?: InputLocationDefinition | null;
};
type InputLocationAddress = {
	city?: string | null;
	country?: string | null;
	countryName?: string | null;
	state?: string | null;
	street1?: string | null;
	street2?: string | null;
	zipcode?: string | null;
};
type InputLocationAddressVerificationDetails = {
	status?: 'Pending' | 'InProgress' | 'Retry' | 'Complete' | 'Failed' | null;
	dateFinished?: string | null;
	dateStarted?: string | null;
	service?: string | null;
};
type InputLocationDefinition = {
	id?: string | null;
	name?: string | null;
	contactUser?: InputAddressableEntityRef | null;
	emergencyNumber?: InputLocationEmergencyNumber | null;
	address?: InputLocationAddress | null;
	state?: 'active' | 'deleted' | null;
	notes?: string | null;
	version?: number | null;
	path?: Array<string> | null;
	profileImage?: Array<InputLocationImage> | null;
	floorplanImage?: Array<InputLocationImage> | null;
	addressVerificationDetails?: InputLocationAddressVerificationDetails | null;
	addressVerified?: boolean | null;
	addressStored?: boolean | null;
	images?: string | null;
	selfUri?: string | null;
};
type InputLocationEmergencyNumber = {
	e164?: string | null;
	number?: string | null;
	type?: 'default' | 'elin' | null;
};
type InputLocationImage = {
	resolution?: string | null;
	imageUri?: string | null;
};
type InputMediaParticipantRequest = {
	wrapup?: InputWrapupInput | null;
	state?:
		| 'alerting'
		| 'dialing'
		| 'contacting'
		| 'offering'
		| 'connected'
		| 'disconnected'
		| 'terminated'
		| 'converting'
		| 'uploading'
		| 'transmitting'
		| 'parked'
		| 'none'
		| null;
	recording?: boolean | null;
	muted?: boolean | null;
	confined?: boolean | null;
	held?: boolean | null;
	wrapupSkipped?: boolean | null;
	resumeTime?: string | null;
};
type InputMediaSettings = {
	enableAutoAnswer?: boolean | null;
	alertingTimeoutSeconds?: number | null;
	serviceLevel?: InputServiceLevel | null;
	autoAnswerAlertToneSeconds?: number | null;
	manualAnswerAlertToneSeconds?: number | null;
};
type InputMediaSummary = {
	contactCenter?: InputMediaSummaryDetail | null;
	enterprise?: InputMediaSummaryDetail | null;
};
type InputMediaSummaryDetail = {
	active?: number | null;
	acw?: number | null;
};
type InputMemberGroup = {
	id?: string | null;
	name?: string | null;
	division?: InputWritableDivision | null;
	type?: 'TEAM' | 'GROUP' | 'SKILLGROUP' | null;
	memberCount?: number | null;
	selfUri?: string | null;
};
type InputMessageMediaSettings = {
	enableAutoAnswer?: boolean | null;
	alertingTimeoutSeconds?: number | null;
	serviceLevel?: InputServiceLevel | null;
	autoAnswerAlertToneSeconds?: number | null;
	manualAnswerAlertToneSeconds?: number | null;
	subTypeSettings?: Record<string, InputMessageSubtypeSettings> | null;
	enableInactivityTimeout?: boolean | null;
	inactivityTimeoutSettings?: InputInactivityTimeoutSettings | null;
};
type InputMessageSubtypeSettings = {
	enableAutoAnswer?: boolean | null;
	enableInactivityTimeout?: boolean | null;
};
type InputNumericRange = {
	gt?: number | null;
	gte?: number | null;
	lt?: number | null;
	lte?: number | null;
};
type InputOAuthLastTokenIssued = {
	dateIssued?: string | null;
};
type InputOutOfOffice = {
	id?: string | null;
	name?: string | null;
	user?: InputUser | null;
	startDate?: string | null;
	endDate?: string | null;
	active?: boolean | null;
	indefinite?: boolean | null;
	selfUri?: string | null;
};
type InputPage = {
	id?: string | null;
	name?: string | null;
	versionId?: string | null;
	createdDate?: string | null;
	modifiedDate?: string | null;
	rootContainer?: Record<string, Json> | null;
	properties?: Record<string, Json> | null;
	selfUri?: string | null;
};
type InputPagingSpec = {
	pageSize: number;
	pageNumber: number;
};
type InputPresenceDefinition = {
	id?: string | null;
	systemPresence?: string | null;
	selfUri?: string | null;
};
type InputPresenceDetailQueryClause = {
	type: 'and' | 'or';
	predicates: Array<InputPresenceDetailQueryPredicate>;
};
type InputPresenceDetailQueryFilter = {
	type: 'and' | 'or';
	clauses?: Array<InputPresenceDetailQueryClause> | null;
	predicates?: Array<InputPresenceDetailQueryPredicate> | null;
};
type InputPresenceDetailQueryPredicate = {
	type?: 'dimension' | 'property' | 'metric' | null;
	dimension?: 'organizationPresenceId' | 'systemPresence' | null;
	operator?: 'matches' | 'exists' | 'notExists' | null;
	value?: string | null;
	range?: InputNumericRange | null;
};
type InputQueueEmailAddress = {
	domain?: InputDomainEntityRef | null;
	route?: InputInboundRoute | null;
};
type InputQueueMediaSettings = {
	call?: InputMediaSettings | null;
	callback?: InputCallbackMediaSettings | null;
	chat?: InputMediaSettings | null;
	email?: InputEmailMediaSettings | null;
	message?: InputMessageMediaSettings | null;
};
type InputQueueMember = {
	id?: string | null;
	name?: string | null;
	user?: InputUser | null;
	ringNumber?: number | null;
	joined?: boolean | null;
	memberBy?: string | null;
	routingStatus?: InputRoutingStatus | null;
	selfUri?: string | null;
};
type InputQueueMessagingAddresses = {
	smsAddress?: InputDomainEntityRef | null;
	openMessagingRecipient?: InputDomainEntityRef | null;
	whatsAppRecipient?: InputDomainEntityRef | null;
};
type InputQueueObservationQuery = {
	filter: InputQueueObservationQueryFilter;
	metrics: Array<
		| 'oActiveUsers'
		| 'oAlerting'
		| 'oInteracting'
		| 'oLongestInteracting'
		| 'oLongestWaiting'
		| 'oMemberUsers'
		| 'oOffQueueUsers'
		| 'oOnQueueUsers'
		| 'oUserPresences'
		| 'oUserRoutingStatuses'
		| 'oWaiting'
	>;
	detailMetrics?: Array<
		| 'oActiveUsers'
		| 'oAlerting'
		| 'oInteracting'
		| 'oMemberUsers'
		| 'oOffQueueUsers'
		| 'oOnQueueUsers'
		| 'oUserPresences'
		| 'oUserRoutingStatuses'
		| 'oWaiting'
	> | null;
};
type InputQueueObservationQueryClause = {
	type: 'and' | 'or';
	predicates: Array<InputQueueObservationQueryPredicate>;
};
type InputQueueObservationQueryFilter = {
	type: 'and' | 'or';
	clauses?: Array<InputQueueObservationQueryClause> | null;
	predicates?: Array<InputQueueObservationQueryPredicate> | null;
};
type InputQueueObservationQueryPredicate = {
	type?: 'dimension' | 'property' | 'metric' | null;
	dimension?: 'mediaType' | 'queueId' | null;
	operator?: 'matches' | 'exists' | 'notExists' | null;
	value?: string | null;
	range?: InputNumericRange | null;
};
type InputResolutionDetailQueryClause = {
	type: 'and' | 'or';
	predicates: Array<InputResolutionDetailQueryPredicate>;
};
type InputResolutionDetailQueryFilter = {
	type: 'and' | 'or';
	clauses?: Array<InputResolutionDetailQueryClause> | null;
	predicates?: Array<InputResolutionDetailQueryPredicate> | null;
};
type InputResolutionDetailQueryPredicate = {
	type?: 'dimension' | 'property' | 'metric' | null;
	metric?: 'nNextContactAvoided' | null;
	operator?: 'matches' | 'exists' | 'notExists' | null;
	value?: string | null;
	range?: InputNumericRange | null;
};
type InputResourceConditionNode = {
	variableName?: string | null;
	conjunction?: 'AND' | 'OR' | null;
	operator?: 'EQ' | 'IN' | 'GE' | 'GT' | 'LE' | 'LT' | null;
	operands?: Array<InputResourceConditionValue> | null;
	terms?: Array<InputResourceConditionNode> | null;
};
type InputResourceConditionValue = {
	type?: 'SCALAR' | 'VARIABLE' | 'USER' | 'QUEUE' | 'TEAM' | null;
	value?: string | null;
};
type InputResourcePermissionPolicy = {
	id?: string | null;
	domain?: string | null;
	entityName?: string | null;
	policyName?: string | null;
	policyDescription?: string | null;
	actionSetKey?: string | null;
	allowConditions?: boolean | null;
	resourceConditionNode?: InputResourceConditionNode | null;
	namedResources?: Array<string> | null;
	resourceCondition?: string | null;
	actionSet?: Array<string> | null;
};
type InputRing = {
	expansionCriteria?: Array<InputExpansionCriterium> | null;
	actions?: InputActions | null;
	memberGroups?: Array<InputMemberGroup> | null;
};
type InputRoutingRule = {
	operator?: 'MEETS_THRESHOLD' | 'ANY' | null;
	threshold?: number | null;
	waitSeconds?: number | null;
};
type InputRoutingStatus = {
	userId?: string | null;
	status?:
		| 'OFF_QUEUE'
		| 'IDLE'
		| 'INTERACTING'
		| 'NOT_RESPONDING'
		| 'COMMUNICATING'
		| null;
	startTime?: string | null;
};
type InputRoutingStatusDetailQueryClause = {
	type: 'and' | 'or';
	predicates: Array<InputRoutingStatusDetailQueryPredicate>;
};
type InputRoutingStatusDetailQueryFilter = {
	type: 'and' | 'or';
	clauses?: Array<InputRoutingStatusDetailQueryClause> | null;
	predicates?: Array<InputRoutingStatusDetailQueryPredicate> | null;
};
type InputRoutingStatusDetailQueryPredicate = {
	type?: 'dimension' | 'property' | 'metric' | null;
	dimension?: 'routingStatus' | null;
	operator?: 'matches' | 'exists' | 'notExists' | null;
	value?: string | null;
	range?: InputNumericRange | null;
};
type InputScript = {
	id?: string | null;
	name?: string | null;
	division?: InputDivision | null;
	versionId?: string | null;
	createdDate?: string | null;
	modifiedDate?: string | null;
	publishedDate?: string | null;
	versionDate?: string | null;
	startPageId?: string | null;
	startPageName?: string | null;
	features?: Json | null;
	variables?: Json | null;
	customActions?: Json | null;
	pages?: Array<InputPage> | null;
	selfUri?: string | null;
};
type InputSearchSort = {
	sortOrder?: 'ASC' | 'DESC' | 'SCORE' | null;
	sortBy?: string | null;
};
type InputSegmentDetailQueryClause = {
	type: 'and' | 'or';
	predicates: Array<InputSegmentDetailQueryPredicate>;
};
type InputSegmentDetailQueryFilter = {
	type: 'and' | 'or';
	clauses?: Array<InputSegmentDetailQueryClause> | null;
	predicates?: Array<InputSegmentDetailQueryPredicate> | null;
};
type InputSegmentDetailQueryPredicate = {
	type?: 'dimension' | 'property' | 'metric' | null;
	dimension?:
		| 'addressFrom'
		| 'addressTo'
		| 'agentAssistantId'
		| 'agentOwned'
		| 'ani'
		| 'authenticated'
		| 'bargedParticipantId'
		| 'callbackNumber'
		| 'callbackScheduledTime'
		| 'canonicalExternalContactId'
		| 'cleared'
		| 'coachedParticipantId'
		| 'conference'
		| 'deliveryPushed'
		| 'deliveryStatus'
		| 'destinationAddress'
		| 'destinationConversationId'
		| 'detectedSpeechEnd'
		| 'detectedSpeechStart'
		| 'direction'
		| 'disconnectType'
		| 'dnis'
		| 'edgeId'
		| 'engagementSource'
		| 'errorCode'
		| 'exitReason'
		| 'extendedDeliveryStatus'
		| 'externalContactId'
		| 'externalOrganizationId'
		| 'flaggedReason'
		| 'flowId'
		| 'flowName'
		| 'flowOutType'
		| 'flowOutcome'
		| 'flowOutcomeId'
		| 'flowOutcomeValue'
		| 'flowVersion'
		| 'groupId'
		| 'journeyActionId'
		| 'journeyActionMapId'
		| 'journeyCustomerId'
		| 'journeyCustomerIdType'
		| 'journeyCustomerSessionId'
		| 'mediaCount'
		| 'mediaType'
		| 'messageType'
		| 'monitoredParticipantId'
		| 'outboundCampaignId'
		| 'outboundContactId'
		| 'outboundContactListId'
		| 'participantName'
		| 'protocolCallId'
		| 'provider'
		| 'purpose'
		| 'queueId'
		| 'recording'
		| 'remote'
		| 'remoteNameDisplayable'
		| 'requestedLanguageId'
		| 'requestedRouting'
		| 'requestedRoutingSkillId'
		| 'scoredAgentId'
		| 'screenMonitoredUserId'
		| 'screenRecording'
		| 'scriptId'
		| 'segmentEnd'
		| 'segmentType'
		| 'sessionDnis'
		| 'sipResponseCode'
		| 'skillExpressionId'
		| 'snippetRecording'
		| 'subject'
		| 'teamId'
		| 'transferTargetAddress'
		| 'transferTargetName'
		| 'transferType'
		| 'usedRouting'
		| 'userId'
		| 'wrapUpCode'
		| 'wrapUpNote'
		| null;
	propertyType?:
		| 'bool'
		| 'integer'
		| 'real'
		| 'date'
		| 'string'
		| 'uuid'
		| null;
	property?: string | null;
	metric?: 'tSegmentDuration' | null;
	operator?: 'matches' | 'exists' | 'notExists' | null;
	value?: string | null;
	range?: InputNumericRange | null;
};
type InputServiceLevel = {
	percentage?: number | null;
	durationMs?: number | null;
};
type InputSignature = {
	enabled?: boolean | null;
	cannedResponseId?: string | null;
	alwaysIncluded?: boolean | null;
	inclusionType?: 'Draft' | 'Send' | 'SendOnce' | null;
};
type InputSkillsToRemove = {
	name?: string | null;
	id?: string | null;
	selfUri?: string | null;
};
type InputSurveyDetailQueryClause = {
	type: 'and' | 'or';
	predicates: Array<InputSurveyDetailQueryPredicate>;
};
type InputSurveyDetailQueryFilter = {
	type: 'and' | 'or';
	clauses?: Array<InputSurveyDetailQueryClause> | null;
	predicates?: Array<InputSurveyDetailQueryPredicate> | null;
};
type InputSurveyDetailQueryPredicate = {
	type?: 'dimension' | 'property' | 'metric' | null;
	dimension?:
		| 'eventTime'
		| 'queueId'
		| 'surveyCompletedDate'
		| 'surveyFormContextId'
		| 'surveyFormId'
		| 'surveyId'
		| 'surveyPartialResponse'
		| 'surveyPromoterScore'
		| 'surveyStatus'
		| 'surveyType'
		| 'userId'
		| null;
	metric?: 'oSurveyTotalScore' | null;
	operator?: 'matches' | 'exists' | 'notExists' | null;
	value?: string | null;
	range?: InputNumericRange | null;
};
type InputTeam = {
	id?: string | null;
	name: string;
	division?: InputWritableDivision | null;
	description?: string | null;
	dateCreated?: string | null;
	dateModified?: string | null;
	memberCount?: number | null;
	selfUri?: string | null;
};
type InputUpdateUser = {
	id?: string | null;
	name?: string | null;
	chat?: InputChat | null;
	department?: string | null;
	email?: string | null;
	primaryContactInfo?: Array<InputContact> | null;
	addresses?: Array<InputContact> | null;
	title?: string | null;
	username?: string | null;
	preferredName?: string | null;
	manager?: string | null;
	images?: Array<InputImage> | null;
	version: number;
	profileSkills?: Array<string> | null;
	locations?: Array<InputLocation> | null;
	groups?: Array<InputGroup> | null;
	state?: 'active' | 'inactive' | 'deleted' | null;
	acdAutoAnswer?: boolean | null;
	certifications?: Array<string> | null;
	biography?: InputBiography | null;
	employerInfo?: InputEmployerInfo | null;
	selfUri?: string | null;
};
type InputUser = {
	id?: string | null;
	name?: string | null;
	division?: InputDivision | null;
	chat?: InputChat | null;
	department?: string | null;
	email?: string | null;
	primaryContactInfo?: Array<InputContact> | null;
	addresses?: Array<InputContact> | null;
	state?: 'active' | 'inactive' | 'deleted' | null;
	title?: string | null;
	username?: string | null;
	manager?: InputUser | null;
	images?: Array<InputImage> | null;
	version: number;
	certifications?: Array<string> | null;
	biography?: InputBiography | null;
	employerInfo?: InputEmployerInfo | null;
	preferredName?: string | null;
	routingStatus?: InputRoutingStatus | null;
	presence?: InputUserPresence | null;
	integrationPresence?: InputUserPresence | null;
	conversationSummary?: InputUserConversationSummary | null;
	outOfOffice?: InputOutOfOffice | null;
	geolocation?: InputGeolocation | null;
	station?: InputUserStations | null;
	authorization?: InputUserAuthorization | null;
	profileSkills?: Array<string> | null;
	locations?: Array<InputLocation> | null;
	groups?: Array<InputGroup> | null;
	team?: InputTeam | null;
	workPlanBidRanks?: InputWorkPlanBidRanks | null;
	skills?: Array<InputUserRoutingSkill> | null;
	languages?: Array<InputUserRoutingLanguage> | null;
	acdAutoAnswer?: boolean | null;
	languagePreference?: string | null;
	lastTokenIssued?: InputOAuthLastTokenIssued | null;
	dateLastLogin?: string | null;
	dateWelcomeSent?: string | null;
	selfUri?: string | null;
};
type InputUserAggregateQueryClause = {
	type: 'and' | 'or';
	predicates: Array<InputUserAggregateQueryPredicate>;
};
type InputUserAggregateQueryFilter = {
	type: 'and' | 'or';
	clauses?: Array<InputUserAggregateQueryClause> | null;
	predicates?: Array<InputUserAggregateQueryPredicate> | null;
};
type InputUserAggregateQueryPredicate = {
	type?: 'dimension' | 'property' | 'metric' | null;
	dimension?: 'userId' | null;
	operator?: 'matches' | 'exists' | 'notExists' | null;
	value?: string | null;
	range?: InputNumericRange | null;
};
type InputUserAggregationQuery = {
	interval: string;
	granularity?: string | null;
	timeZone?: string | null;
	groupBy?: Array<'userId'> | null;
	filter?: InputUserAggregateQueryFilter | null;
	metrics: Array<
		'tAgentRoutingStatus' | 'tOrganizationPresence' | 'tSystemPresence'
	>;
	flattenMultivaluedDimensions?: boolean | null;
	views?: Array<InputUserAggregationView> | null;
	alternateTimeDimension?: 'eventTime' | null;
};
type InputUserAggregationView = {
	target: 'tAgentRoutingStatus' | 'tOrganizationPresence' | 'tSystemPresence';
	name: string;
	function: 'rangeBound';
	range?: InputAggregationRange | null;
};
type InputUserAuthorization = {
	roles?: Array<InputDomainRole> | null;
	unusedRoles?: Array<InputDomainRole> | null;
	permissions?: Array<string> | null;
	permissionPolicies?: Array<InputResourcePermissionPolicy> | null;
};
type InputUserConversationSummary = {
	userId?: string | null;
	call?: InputMediaSummary | null;
	callback?: InputMediaSummary | null;
	email?: InputMediaSummary | null;
	message?: InputMediaSummary | null;
	chat?: InputMediaSummary | null;
	socialExpression?: InputMediaSummary | null;
	video?: InputMediaSummary | null;
};
type InputUserDetailQueryClause = {
	type: 'and' | 'or';
	predicates: Array<InputUserDetailQueryPredicate>;
};
type InputUserDetailQueryFilter = {
	type: 'and' | 'or';
	clauses?: Array<InputUserDetailQueryClause> | null;
	predicates?: Array<InputUserDetailQueryPredicate> | null;
};
type InputUserDetailQueryPredicate = {
	type?: 'dimension' | 'property' | 'metric' | null;
	dimension?: 'userId' | null;
	operator?: 'matches' | 'exists' | 'notExists' | null;
	value?: string | null;
	range?: InputNumericRange | null;
};
type InputUserDetailsQuery = {
	interval: string;
	userFilters?: Array<InputUserDetailQueryFilter> | null;
	presenceFilters?: Array<InputPresenceDetailQueryFilter> | null;
	routingStatusFilters?: Array<InputRoutingStatusDetailQueryFilter> | null;
	order?: 'asc' | 'desc' | 'unordered' | null;
	presenceAggregations?: Array<InputAnalyticsQueryAggregation> | null;
	routingStatusAggregations?: Array<InputAnalyticsQueryAggregation> | null;
	paging?: InputPagingSpec | null;
};
type InputUserObservationQuery = {
	filter: InputUserObservationQueryFilter;
	metrics: Array<'oActiveQueues' | 'oMemberQueues'>;
	detailMetrics?: Array<'oActiveQueues' | 'oMemberQueues'> | null;
};
type InputUserObservationQueryClause = {
	type: 'and' | 'or';
	predicates: Array<InputUserObservationQueryPredicate>;
};
type InputUserObservationQueryFilter = {
	type: 'and' | 'or';
	clauses?: Array<InputUserObservationQueryClause> | null;
	predicates?: Array<InputUserObservationQueryPredicate> | null;
};
type InputUserObservationQueryPredicate = {
	type?: 'dimension' | 'property' | 'metric' | null;
	dimension?: 'userId' | null;
	operator?: 'matches' | 'exists' | 'notExists' | null;
	value?: string | null;
	range?: InputNumericRange | null;
};
type InputUserPresence = {
	id?: string | null;
	name?: string | null;
	source?: string | null;
	sourceId?: string | null;
	primary?: boolean | null;
	presenceDefinition?: InputPresenceDefinition | null;
	futurePresenceDefinition?: InputPresenceDefinition | null;
	message?: string | null;
	modifiedDate?: string | null;
	selfUri?: string | null;
};
type InputUserRoutingLanguage = {
	id?: string | null;
	name?: string | null;
	proficiency?: number | null;
	state?: 'active' | 'inactive' | 'deleted' | null;
	languageUri?: string | null;
	selfUri?: string | null;
};
type InputUserRoutingSkill = {
	id?: string | null;
	name?: string | null;
	proficiency?: number | null;
	state?: 'active' | 'inactive' | 'deleted' | null;
	skillUri?: string | null;
	selfUri?: string | null;
};
type InputUserSearchCriteria = {
	endValue?: string | null;
	values?: Array<string> | null;
	startValue?: string | null;
	value?: string | null;
	operator?: 'AND' | 'OR' | 'NOT' | null;
	group?: Array<InputUserSearchCriteria> | null;
	dateFormat?: string | null;
	fields?: Array<string> | null;
	type:
		| 'EXACT'
		| 'STARTS_WITH'
		| 'CONTAINS'
		| 'REGEX'
		| 'TERM'
		| 'TERMS'
		| 'REQUIRED_FIELDS'
		| 'MATCH_ALL'
		| 'QUERY_STRING'
		| 'RANGE'
		| 'LESS_THAN'
		| 'LESS_THAN_EQUAL_TO'
		| 'GREATER_THAN'
		| 'GREATER_THAN_EQUAL_TO';
};
type InputUserSearchRequest = {
	sortOrder?: 'ASC' | 'DESC' | 'SCORE' | null;
	sortBy?: string | null;
	pageSize?: number | null;
	pageNumber?: number | null;
	sort?: Array<InputSearchSort> | null;
	expand?: Array<string> | null;
	query?: Array<InputUserSearchCriteria> | null;
	integrationPresenceSource?:
		| 'MicrosoftTeams'
		| 'ZoomPhone'
		| 'EightByEight'
		| 'RingCentral'
		| null;
	enforcePermissions?: boolean | null;
};
type InputUserStation = {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	associatedUser?: InputUser | null;
	associatedDate?: string | null;
	defaultUser?: InputUser | null;
	providerInfo?: Record<string, string> | null;
	webRtcCallAppearances?: number | null;
};
type InputUserStations = {
	associatedStation?: InputUserStation | null;
	effectiveStation?: InputUserStation | null;
	defaultStation?: InputUserStation | null;
	lastAssociatedStation?: InputUserStation | null;
};
type InputWorkPlanBidRanks = {
	id?: string | null;
	workPlanBiddingPerformance?: number | null;
	biddingTieBreaker?: string | null;
	selfUri?: string | null;
};
type InputWrapupInput = {
	code?: string | null;
	name?: string | null;
	notes?: string | null;
	tags?: Array<string> | null;
	durationSeconds?: number | null;
	endTime?: string | null;
	provisional?: boolean | null;
	disableEndTimeUpdates?: boolean | null;
};
type InputWritableDivision = {
	id?: string | null;
	name?: string | null;
	selfUri?: string | null;
};
type OutputAcwSettings = Fields & {
	wrapupPrompt?: string | null;
	timeoutMs?: number | null;
};
type OutputAddress = Fields & {
	name?: string | null;
	nameRaw?: string | null;
	addressNormalized?: string | null;
	addressRaw?: string | null;
	addressDisplayable?: string | null;
};
type OutputAddressableEntityRef = Fields & {
	id?: string | null;
	selfUri?: string | null;
};
type OutputAdjacents = Fields & {
	superiors?: Array<OutputUser> | null;
	siblings?: Array<OutputUser> | null;
	directReports?: Array<OutputUser> | null;
};
type OutputAgentOwnedRouting = Fields & {
	enableAgentOwnedCallbacks?: boolean | null;
	maxOwnedCallbackHours?: number | null;
	maxOwnedCallbackDelayHours?: number | null;
};
type OutputAggregationResult = Fields & {
	type?: string | null;
	dimension?: string | null;
	metric?: string | null;
	count?: number | null;
	results?: Array<OutputAggregationResultEntry> | null;
};
type OutputAggregationResultEntry = Fields & {
	count?: number | null;
	value?: string | null;
	gte?: number | null;
	lt?: number | null;
};
type OutputAnalyticsConversationQueryResponse = Fields & {
	conversations?: Array<OutputAnalyticsConversationWithoutAttributes> | null;
	aggregations?: Array<OutputAggregationResult> | null;
	totalHits?: number | null;
};
type OutputAnalyticsConversationWithoutAttributes = Fields & {
	accessAttributes?: Array<string> | null;
	associatedConversationId?: string | null;
	conferenceStart?: string | null;
	consultationConversationIds?: Array<string> | null;
	conversationEnd?: string | null;
	conversationId?: string | null;
	conversationInitiator?: string | null;
	conversationStart?: string | null;
	customerParticipation?: boolean | null;
	divisionIds?: Array<string> | null;
	externalTag?: string | null;
	inactivityTimeout?: string | null;
	knowledgeBaseIds?: Array<string> | null;
	mediaStatsMinConversationMos?: number | null;
	mediaStatsMinConversationRFactor?: number | null;
	originatingDirection?: string | null;
	originatingSocialMediaPublic?: boolean | null;
	selfServed?: boolean | null;
	evaluations?: Array<OutputAnalyticsEvaluation> | null;
	surveys?: Array<OutputAnalyticsSurvey> | null;
	resolutions?: Array<OutputAnalyticsResolution> | null;
	participants?: Array<OutputAnalyticsParticipantWithoutAttributes> | null;
};
type OutputAnalyticsEvaluation = Fields & {
	assigneeApplicable?: boolean | null;
	assigneeId?: string | null;
	calibrationId?: string | null;
	contextId?: string | null;
	deleted?: boolean | null;
	evaluationId?: string | null;
	evaluationStatus?: string | null;
	evaluatorId?: string | null;
	eventTime?: string | null;
	formId?: string | null;
	formName?: string | null;
	queueId?: string | null;
	released?: boolean | null;
	rescored?: boolean | null;
	systemSubmitted?: boolean | null;
	userId?: string | null;
	oTotalCriticalScore?: number | null;
	oTotalScore?: number | null;
};
type OutputAnalyticsParticipantWithoutAttributes = Fields & {
	externalContactId?: string | null;
	externalOrganizationId?: string | null;
	flaggedReason?: string | null;
	participantId?: string | null;
	participantName?: string | null;
	purpose?: string | null;
	screenRecording?: boolean | null;
	teamId?: string | null;
	userId?: string | null;
	sessions?: Array<Fields> | null;
};
type OutputAnalyticsResolution = Fields & {
	eventTime?: string | null;
	queueId?: string | null;
	userId?: string | null;
	nNextContactAvoided?: number | null;
};
type OutputAnalyticsRoutingStatusRecord = Fields & {
	startTime?: string | null;
	endTime?: string | null;
	routingStatus?: string | null;
};
type OutputAnalyticsSurvey = Fields & {
	eventTime?: string | null;
	queueId?: string | null;
	surveyCompletedDate?: string | null;
	surveyFormContextId?: string | null;
	surveyFormId?: string | null;
	surveyFormName?: string | null;
	surveyId?: string | null;
	surveyPartialResponse?: boolean | null;
	surveyPromoterScore?: number | null;
	surveyStatus?: string | null;
	surveyType?: string | null;
	userId?: string | null;
	oSurveyTotalScore?: number | null;
};
type OutputAnalyticsUserDetail = Fields & {
	userId?: string | null;
	primaryPresence?: Array<OutputAnalyticsUserPresenceRecord> | null;
	routingStatus?: Array<OutputAnalyticsRoutingStatusRecord> | null;
};
type OutputAnalyticsUserDetailsQueryResponse = Fields & {
	userDetails?: Array<OutputAnalyticsUserDetail> | null;
	aggregations?: Array<OutputAggregationResult> | null;
	totalHits?: number | null;
};
type OutputAnalyticsUserPresenceRecord = Fields & {
	startTime?: string | null;
	endTime?: string | null;
	systemPresence?: string | null;
	organizationPresenceId?: string | null;
};
type OutputAnnotation = Fields & {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	location?: number | null;
	durationMs?: number | null;
	absoluteLocation?: number | null;
	absoluteDurationMs?: number | null;
	recordingLocation?: number | null;
	recordingDurationMs?: number | null;
	user?: OutputUser | null;
	description?: string | null;
	reason?: string | null;
	annotations?: Array<OutputAnnotation> | null;
	realtimeLocation?: number | null;
	selfUri?: string | null;
};
type OutputAsyncQueryResponse = Fields & {
	jobId?: string | null;
};
type OutputAutoAnswerSetting = Fields & {
	enabled?: boolean | null;
};
type OutputAutoAnswerSettings = Fields & {
	settings?: Record<string, OutputAutoAnswerSetting> | null;
};
type OutputBiography = Fields & {
	biography?: string | null;
	interests?: Array<string> | null;
	hobbies?: Array<string> | null;
	spouse?: string | null;
	education?: Array<OutputEducation> | null;
};
type OutputBullseye = Fields & {
	rings?: Array<OutputRing> | null;
};
type OutputButtonResponse = Fields & {
	type?: string | null;
	text?: string | null;
	payload?: string | null;
	messageType?: string | null;
	originatingMessageId?: string | null;
};
type OutputCall = Fields & {
	state?: string | null;
	initialState?: string | null;
	id?: string | null;
	direction?: string | null;
	recording?: boolean | null;
	recordingState?: string | null;
	recordersState?: OutputRecordersState | null;
	muted?: boolean | null;
	confined?: boolean | null;
	held?: boolean | null;
	securePause?: boolean | null;
	recordingId?: string | null;
	segments?: Array<Fields> | null;
	errorInfo?: OutputErrorInfo | null;
	disconnectType?: string | null;
	startHoldTime?: string | null;
	documentId?: string | null;
	startAlertingTime?: string | null;
	connectedTime?: string | null;
	disconnectedTime?: string | null;
	disconnectReasons?: Array<Fields> | null;
	faxStatus?: OutputFaxStatus | null;
	provider?: string | null;
	scriptId?: string | null;
	peerId?: string | null;
	uuiData?: string | null;
	self?: OutputAddress | null;
	other?: OutputAddress | null;
	wrapup?: OutputWrapup | null;
	afterCallWork?: Fields | null;
	afterCallWorkRequired?: boolean | null;
	agentAssistantId?: string | null;
	transferSource?: string | null;
	queueMediaSettings?: Fields | null;
	clientIpAddress?: string | null;
	disposition?: OutputDisposition | null;
};
type OutputCallConversation = Fields & {
	id?: string | null;
	name?: string | null;
	participants?: Array<OutputCallMediaParticipant> | null;
	otherMediaUris?: Array<string> | null;
	recentTransfers?: Array<OutputTransferResponse> | null;
	utilizationLabelId?: string | null;
	inactivityTimeout?: string | null;
	divisions?: Array<OutputConversationDivisionMembership> | null;
	recordingState?: string | null;
	maxParticipants?: number | null;
	securePause?: boolean | null;
	selfUri?: string | null;
};
type OutputCallConversationEntityListing = Fields & {
	entities: Array<OutputCallConversation>;
	pageSize?: number | null;
	pageNumber?: number | null;
	total?: number | null;
	firstUri?: string | null;
	selfUri?: string | null;
	nextUri?: string | null;
	previousUri?: string | null;
	lastUri?: string | null;
	pageCount?: number | null;
};
type OutputCallMediaParticipant = Fields & {
	id?: string | null;
	name?: string | null;
	address?: string | null;
	startTime?: string | null;
	startAlertingTime?: string | null;
	connectedTime?: string | null;
	endTime?: string | null;
	startHoldTime?: string | null;
	purpose?: string | null;
	state?: string | null;
	direction?: string | null;
	disconnectType?: string | null;
	held?: boolean | null;
	wrapupRequired?: boolean | null;
	wrapupPrompt?: string | null;
	mediaRoles?: Array<string> | null;
	user?: OutputDomainEntityRef | null;
	queue?: OutputDomainEntityRef | null;
	team?: OutputDomainEntityRef | null;
	attributes?: Record<string, string> | null;
	errorInfo?: OutputErrorInfo | null;
	script?: OutputDomainEntityRef | null;
	wrapupTimeoutMs?: number | null;
	wrapupSkipped?: boolean | null;
	alertingTimeoutMs?: number | null;
	provider?: string | null;
	externalContact?: OutputDomainEntityRef | null;
	externalContactInitialDivisionId?: string | null;
	externalOrganization?: OutputDomainEntityRef | null;
	wrapup?: OutputWrapup | null;
	peer?: string | null;
	flaggedReason?: string | null;
	journeyContext?: OutputJourneyContext | null;
	conversationRoutingData?: OutputConversationRoutingData | null;
	startAcwTime?: string | null;
	endAcwTime?: string | null;
	parkTime?: string | null;
	resumeTime?: string | null;
	muted?: boolean | null;
	confined?: boolean | null;
	recording?: boolean | null;
	recordingState?: string | null;
	recordersState?: OutputRecordersState | null;
	group?: OutputDomainEntityRef | null;
	ani?: string | null;
	dnis?: string | null;
	documentId?: string | null;
	faxStatus?: OutputFaxStatus | null;
	monitoredParticipantId?: string | null;
	coachedParticipantId?: string | null;
	bargedParticipantId?: string | null;
	consultParticipantId?: string | null;
	uuiData?: string | null;
	bargedTime?: string | null;
	securePause?: boolean | null;
	disposition?: OutputDisposition | null;
	transferSource?: string | null;
	clientIpAddress?: string | null;
};
type OutputCallback = Fields & {
	state?: string | null;
	initialState?: string | null;
	id?: string | null;
	segments?: Array<Fields> | null;
	direction?: string | null;
	held?: boolean | null;
	disconnectType?: string | null;
	startHoldTime?: string | null;
	dialerPreview?: Fields | null;
	voicemail?: Fields | null;
	callbackNumbers?: Array<string> | null;
	callbackUserName?: string | null;
	scriptId?: string | null;
	externalCampaign?: boolean | null;
	skipEnabled?: boolean | null;
	timeoutSeconds?: number | null;
	startAlertingTime?: string | null;
	connectedTime?: string | null;
	disconnectedTime?: string | null;
	callbackScheduledTime?: string | null;
	automatedCallbackConfigId?: string | null;
	provider?: string | null;
	peerId?: string | null;
	wrapup?: OutputWrapup | null;
	afterCallWork?: Fields | null;
	afterCallWorkRequired?: boolean | null;
	callerId?: string | null;
	callerIdName?: string | null;
	queueMediaSettings?: Fields | null;
	clientIpAddress?: string | null;
};
type OutputCallbackMediaSettings = Fields & {
	enableAutoAnswer?: boolean | null;
	alertingTimeoutSeconds?: number | null;
	serviceLevel?: Fields | null;
	autoAnswerAlertToneSeconds?: number | null;
	manualAnswerAlertToneSeconds?: number | null;
	mode?: string | null;
	enableAutoDialAndEnd?: boolean | null;
	autoDialDelaySeconds?: number | null;
	autoEndDelaySeconds?: number | null;
	pacingModifier?: number | null;
	maxRetryCount?: number | null;
	retryDelaySeconds?: number | null;
	liveVoiceReactionType?: string | null;
	liveVoiceFlow?: OutputDomainEntityRef | null;
	answeringMachineReactionType?: string | null;
	answeringMachineFlow?: OutputDomainEntityRef | null;
	edgeGroup?: OutputDomainEntityRef | null;
	site?: OutputDomainEntityRef | null;
	enableAgentReservation?: boolean | null;
	maxCallbackDelayHours?: number | null;
};
type OutputCannedResponseLibraries = Fields & {
	libraryIds?: Array<string> | null;
	mode?: string | null;
};
type OutputCard = Fields & {
	title?: string | null;
	description?: string | null;
	url?: string | null;
	defaultAction?: Fields | null;
	actions?: Array<Fields> | null;
};
type OutputChat = Fields & {
	jabberId?: string | null;
};
type OutputChatMessage = Fields & {
	body?: string | null;
	id?: string | null;
	to?: string | null;
	from?: string | null;
	utc?: string | null;
	chat?: string | null;
	message?: string | null;
	type?: string | null;
	bodyType?: string | null;
	senderCommunicationId?: string | null;
	participantPurpose?: string | null;
	user?: OutputChatMessageUser | null;
};
type OutputChatMessageUser = Fields & {
	id?: string | null;
	name?: string | null;
	displayName?: string | null;
	username?: string | null;
	images?: Array<OutputImage> | null;
};
type OutputCobrowsesession = Fields & {
	state?: string | null;
	initialState?: string | null;
	id?: string | null;
	disconnectType?: string | null;
	self?: OutputAddress | null;
	cobrowseSessionId?: string | null;
	cobrowseRole?: string | null;
	controlling?: Array<string> | null;
	viewerUrl?: string | null;
	providerEventTime?: string | null;
	startAlertingTime?: string | null;
	connectedTime?: string | null;
	disconnectedTime?: string | null;
	provider?: string | null;
	peerId?: string | null;
	segments?: Array<Fields> | null;
	wrapup?: OutputWrapup | null;
	afterCallWork?: Fields | null;
	afterCallWorkRequired?: boolean | null;
};
type OutputConditionalGroupActivation = Fields & {
	pilotRule?: OutputConditionalGroupActivationPilotRule | null;
	rules?: Array<OutputConditionalGroupActivationRule> | null;
};
type OutputConditionalGroupActivationPilotRule = Fields & {
	conditions?: Array<Fields> | null;
	conditionExpression?: string | null;
};
type OutputConditionalGroupActivationRule = Fields & {
	conditions?: Array<Fields> | null;
	conditionExpression?: string | null;
	groups?: Array<OutputMemberGroup> | null;
};
type OutputConditionalGroupRouting = Fields & {
	rules?: Array<OutputConditionalGroupRoutingRule> | null;
};
type OutputConditionalGroupRoutingRule = Fields & {
	queue?: OutputDomainEntityRef | null;
	metric?: string | null;
	operator?: string | null;
	conditionValue?: number | null;
	groups?: Array<OutputMemberGroup> | null;
	waitSeconds?: number | null;
};
type OutputContact = Fields & {
	address?: string | null;
	display?: string | null;
	mediaType?: string | null;
	type?: string | null;
	extension?: string | null;
	countryCode?: string | null;
	integration?: string | null;
};
type OutputConversation = Fields & {
	id?: string | null;
	name?: string | null;
	externalTag?: string | null;
	startTime?: string | null;
	endTime?: string | null;
	address?: string | null;
	participants?: Array<OutputParticipant> | null;
	conversationIds?: Array<string> | null;
	maxParticipants?: number | null;
	recordingState?: string | null;
	state?: string | null;
	divisions?: Array<OutputConversationDivisionMembership> | null;
	recentTransfers?: Array<OutputTransferResponse> | null;
	securePause?: boolean | null;
	utilizationLabelId?: string | null;
	inactivityTimeout?: string | null;
	selfUri?: string | null;
};
type OutputConversationAggregateDataContainer = Fields & {
	group?: Record<string, string> | null;
	data?: Array<OutputStatisticalResponse> | null;
};
type OutputConversationAggregateQueryResponse = Fields & {
	results?: Array<OutputConversationAggregateDataContainer> | null;
};
type OutputConversationChat = Fields & {
	state?: string | null;
	initialState?: string | null;
	id?: string | null;
	roomId?: string | null;
	recordingId?: string | null;
	segments?: Array<Fields> | null;
	held?: boolean | null;
	direction?: string | null;
	disconnectType?: string | null;
	startHoldTime?: string | null;
	startAlertingTime?: string | null;
	connectedTime?: string | null;
	disconnectedTime?: string | null;
	provider?: string | null;
	scriptId?: string | null;
	peerId?: string | null;
	avatarImageUrl?: string | null;
	journeyContext?: OutputJourneyContext | null;
	wrapup?: OutputWrapup | null;
	afterCallWork?: Fields | null;
	afterCallWorkRequired?: boolean | null;
	queueMediaSettings?: Fields | null;
};
type OutputConversationDivisionMembership = Fields & {
	division?: OutputDomainEntityRef | null;
	entities: Array<OutputDivisionEntityRef>;
};
type OutputConversationEditedInput = Fields & {
	text?: string | null;
	dateModified?: string | null;
};
type OutputConversationEnrichment = Fields & {
	language?: Fields | null;
	sentimentV2?: Fields | null;
};
type OutputConversationEntityListing = Fields & {
	entities: Array<OutputConversation>;
	pageSize?: number | null;
	pageNumber?: number | null;
	total?: number | null;
	firstUri?: string | null;
	selfUri?: string | null;
	nextUri?: string | null;
	previousUri?: string | null;
	lastUri?: string | null;
	pageCount?: number | null;
};
type OutputConversationMessageContent = Fields & {
	contentType?: string | null;
	location?: Fields | null;
	attachment?: Fields | null;
	quickReply?: Fields | null;
	buttonResponse?: Fields | null;
	template?: Fields | null;
	story?: Fields | null;
	card?: Fields | null;
	carousel?: Fields | null;
	text?: Fields | null;
	quickReplyV2?: Fields | null;
	reactions?: Array<Fields> | null;
	datePicker?: Fields | null;
	interactiveApplication?: Fields | null;
	listPicker?: Fields | null;
	paymentRequest?: Fields | null;
	paymentResponse?: Fields | null;
	push?: Fields | null;
	form?: Fields | null;
	notificationResponse?: Fields | null;
};
type OutputConversationMessageEvent = Fields & {
	eventType?: string | null;
	coBrowse?: Fields | null;
	typing?: Fields | null;
	presence?: Fields | null;
	video?: Fields | null;
};
type OutputConversationMessagingChannel = Fields & {
	id?: string | null;
	platform?: string | null;
	type?: string | null;
	messageId?: string | null;
	to?: Fields | null;
	from?: Fields | null;
	time?: string | null;
	dateModified?: string | null;
	dateDeleted?: string | null;
	publicMetadata?: Fields | null;
};
type OutputConversationNormalizedMessage = Fields & {
	id?: string | null;
	channel?: OutputConversationMessagingChannel | null;
	type?: string | null;
	text?: string | null;
	content?: Array<OutputConversationMessageContent> | null;
	events?: Array<OutputConversationMessageEvent> | null;
	status?: string | null;
	reasons?: Array<OutputConversationReason> | null;
	originatingEntity?: string | null;
	isFinalReceipt?: boolean | null;
	direction?: string | null;
	relatedMessages?: Array<OutputConversationNormalizedMessage> | null;
	metadata?: Record<string, string> | null;
	enrichment?: OutputConversationEnrichment | null;
	byoSmsIntegrationId?: string | null;
};
type OutputConversationReason = Fields & {
	code?: string | null;
	message?: string | null;
};
type OutputConversationRoutingData = Fields & {
	queue?: OutputAddressableEntityRef | null;
	language?: OutputAddressableEntityRef | null;
	priority?: number | null;
	skills?: Array<OutputAddressableEntityRef> | null;
	skillExpression?: string | null;
	skillExpressionId?: string | null;
	scoredAgents?: Array<Fields> | null;
	label?: string | null;
};
type OutputConversationSummary = Fields & {
	id?: string | null;
	text?: string | null;
	confidence?: number | null;
	status?: string | null;
	mediaType?: string | null;
	language?: string | null;
	predictedWrapupCodes?: Array<OutputConversationSummaryWrapupCode> | null;
	editedSummary?: OutputConversationEditedInput | null;
	reason?: OutputConversationSummaryReason | null;
	followup?: OutputConversationSummaryFollowup | null;
	resolution?: OutputConversationSummaryResolution | null;
	dateCreated?: string | null;
	latestCommunication?: OutputEntity | null;
	labels?: Array<OutputConversationSummaryLabel> | null;
	queue?: OutputAddressableEntityRef | null;
	triggerSource?: OutputConversationSummaryTriggerSource | null;
	summarySourceType?: string | null;
	triggerType?: string | null;
	lastEditedBy?: OutputConversationSummaryEditedBy | null;
	participants?: Array<OutputAddressableEntityRef> | null;
};
type OutputConversationSummaryEditedBy = Fields & {
	user?: OutputAddressableEntityRef | null;
	purpose?: string | null;
};
type OutputConversationSummaryFollowup = Fields & {
	confidence?: number | null;
	text?: string | null;
	description?: string | null;
};
type OutputConversationSummaryLabel = Fields & {
	name?: string | null;
	description?: string | null;
	type?: string | null;
};
type OutputConversationSummaryReason = Fields & {
	confidence?: number | null;
	text?: string | null;
	description?: string | null;
};
type OutputConversationSummaryResolution = Fields & {
	confidence?: number | null;
	text?: string | null;
	description?: string | null;
	outcome?: string | null;
};
type OutputConversationSummaryTriggerSource = Fields & {
	sourceType?: string | null;
	sourceId?: string | null;
	sourceOutcome?: string | null;
};
type OutputConversationSummaryWrapupCode = Fields & {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	confidence?: number | null;
	selfUri?: string | null;
};
type OutputCreateOutboundMessagingConversationResponse = Fields & {
	id?: string | null;
	selfUri?: string | null;
};
type OutputDatePicker = Fields & {
	id?: string | null;
	title?: string | null;
	subtitle?: string | null;
	datePickerAvailableDateTimes?: Array<Fields> | null;
	dateSelected?: string | null;
};
type OutputDirectRouting = Fields & {
	callMediaSettings?: OutputDirectRoutingMediaSettings | null;
	emailMediaSettings?: OutputDirectRoutingMediaSettings | null;
	messageMediaSettings?: OutputDirectRoutingMediaSettings | null;
	backupQueueId?: string | null;
	waitForAgent?: boolean | null;
	agentWaitSeconds?: number | null;
};
type OutputDirectRoutingMediaSettings = Fields & {
	useAgentAddressOutbound?: boolean | null;
};
type OutputDisposition = Fields & {
	name?: string | null;
	analyzer?: string | null;
	dispositionParameters?: Fields | null;
	detectedSpeechStart?: string | null;
	detectedSpeechEnd?: string | null;
	amdTimeout?: Fields | null;
	silentCallTimeout?: Fields | null;
};
type OutputDivision = Fields & {
	id?: string | null;
	name?: string | null;
	selfUri?: string | null;
};
type OutputDivisionEntityRef = Fields & {
	id?: string | null;
	name?: string | null;
	selfUri?: string | null;
	dateDivisionUpdated?: string | null;
};
type OutputDomainEntityRef = Fields & {
	id?: string | null;
	name?: string | null;
	selfUri?: string | null;
};
type OutputDomainOrganizationProduct = Fields & {
	id?: string | null;
};
type OutputDomainOrganizationRole = Fields & {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	defaultRoleId?: string | null;
	permissions?: Array<string> | null;
	unusedPermissions?: Array<string> | null;
	permissionPolicies?: Array<OutputDomainPermissionPolicy> | null;
	userCount?: number | null;
	roleNeedsUpdate?: boolean | null;
	baseLicense?: string | null;
	addonLicenses?: Array<string> | null;
	dateLicenseLastUpdated?: string | null;
	default?: boolean | null;
	base?: boolean | null;
	selfUri?: string | null;
};
type OutputDomainPermissionPolicy = Fields & {
	domain?: string | null;
	entityName?: string | null;
	policyName?: string | null;
	policyDescription?: string | null;
	actionSet?: Array<string> | null;
	namedResources?: Array<string> | null;
	allowConditions?: boolean | null;
	resourceConditionNode?: Fields | null;
};
type OutputDomainRole = Fields & {
	id?: string | null;
	name?: string | null;
};
type OutputEducation = Fields & {
	school?: string | null;
	fieldOfStudy?: string | null;
	notes?: string | null;
	dateStart?: string | null;
	dateEnd?: string | null;
};
type OutputEmail = Fields & {
	state?: string | null;
	initialState?: string | null;
	id?: string | null;
	held?: boolean | null;
	subject?: string | null;
	messagesSent?: number | null;
	segments?: Array<Fields> | null;
	direction?: string | null;
	recordingId?: string | null;
	errorInfo?: Fields | null;
	disconnectType?: string | null;
	startHoldTime?: string | null;
	startAlertingTime?: string | null;
	connectedTime?: string | null;
	disconnectedTime?: string | null;
	autoGenerated?: boolean | null;
	provider?: string | null;
	scriptId?: string | null;
	peerId?: string | null;
	messageId?: string | null;
	draftAttachments?: Array<Fields> | null;
	spam?: boolean | null;
	wrapup?: OutputWrapup | null;
	afterCallWork?: Fields | null;
	afterCallWorkRequired?: boolean | null;
	queueMediaSettings?: Fields | null;
	parkTime?: string | null;
};
type OutputEmailAddress = Fields & {
	email?: string | null;
	name?: string | null;
};
type OutputEmailAttachment = Fields & {
	name?: string | null;
	contentPath?: string | null;
	contentType?: string | null;
	attachmentId?: string | null;
	contentLength?: number | null;
};
type OutputEmailMediaSettings = Fields & {
	enableAutoAnswer?: boolean | null;
	alertingTimeoutSeconds?: number | null;
	serviceLevel?: Fields | null;
	autoAnswerAlertToneSeconds?: number | null;
	manualAnswerAlertToneSeconds?: number | null;
	allOutboundEmailAddresses?: Array<OutputQueueEmailAddress> | null;
};
type OutputEmployerInfo = Fields & {
	officialName?: string | null;
	employeeId?: string | null;
	employeeType?: string | null;
	dateHire?: string | null;
};
type OutputEntity = Fields & {
	id?: string | null;
};
type OutputErrorInfo = Fields & {
	message?: string | null;
	code?: string | null;
};
type OutputEvaluation = Fields & {
	id?: string | null;
	name?: string | null;
	conversation?: Fields | null;
	evaluationForm?: Fields | null;
	evaluator?: OutputUser | null;
	agent?: OutputUser | null;
	calibration?: Fields | null;
	status?: string | null;
	answers?: Fields | null;
	agentHasRead?: boolean | null;
	assignee?: OutputUser | null;
	assigneeApplicable?: boolean | null;
	releaseDate?: string | null;
	assignedDate?: string | null;
	createdDate?: string | null;
	changedDate?: string | null;
	submittedDate?: string | null;
	revisionCreatedDate?: string | null;
	queue?: OutputQueue | null;
	mediaType?: Array<string> | null;
	divisionIds?: Array<string> | null;
	rescore?: boolean | null;
	conversationDate?: string | null;
	conversationEndDate?: string | null;
	neverRelease?: boolean | null;
	assigned?: boolean | null;
	dateAssigneeChanged?: string | null;
	resourceId?: string | null;
	resourceType?: string | null;
	redacted?: boolean | null;
	agentTeam?: OutputTeam | null;
	isScoringIndex?: boolean | null;
	authorizedActions?: Array<string> | null;
	hasAssistanceFailed?: boolean | null;
	evaluationSource?: Fields | null;
	disputeCount?: number | null;
	version?: number | null;
	versionHistory?: Fields | null;
	declinedReview?: boolean | null;
	evaluationContextId?: string | null;
	retractedEvaluation?: Fields | null;
	aiScoring?: Fields | null;
	systemSubmitted?: boolean | null;
	selfUri?: string | null;
};
type OutputExternalContact = Fields & {
	id?: string | null;
	division?: Fields | null;
	firstName?: string | null;
	middleName?: string | null;
	lastName?: string | null;
	salutation?: string | null;
	title?: string | null;
	workPhone?: Fields | null;
	cellPhone?: Fields | null;
	homePhone?: Fields | null;
	otherPhone?: Fields | null;
	workEmail?: string | null;
	personalEmail?: string | null;
	otherEmail?: string | null;
	address?: Fields | null;
	twitterId?: Fields | null;
	lineId?: Fields | null;
	whatsAppId?: Fields | null;
	facebookId?: Fields | null;
	instagramId?: Fields | null;
	appleOpaqueIds?: Array<Fields> | null;
	externalIds?: Array<Fields> | null;
	identifiers?: Array<Fields> | null;
	modifyDate?: string | null;
	createDate?: string | null;
	externalOrganization?: Fields | null;
	surveyOptOut?: boolean | null;
	externalSystemUrl?: string | null;
	schema?: Fields | null;
	customFields?: Record<string, Json> | null;
	externalDataSources?: Array<Fields> | null;
	type?: string | null;
	canonicalContact?: Fields | null;
	mergeSet?: Array<Fields> | null;
	mergedFrom?: Array<Fields> | null;
	mergedTo?: Fields | null;
	mergeOperation?: Fields | null;
	selfUri?: string | null;
};
type OutputFaxStatus = Fields & {
	direction?: string | null;
	expectedPages?: number | null;
	activePage?: number | null;
	linesTransmitted?: number | null;
	bytesTransmitted?: number | null;
	baudRate?: number | null;
	pageErrors?: number | null;
	lineErrors?: number | null;
};
type OutputFieldConfig = Fields & {
	id?: string | null;
	name?: string | null;
	entityType?: string | null;
	state?: string | null;
	sections?: Array<Fields> | null;
	version?: string | null;
	schemaVersion?: string | null;
	selfUri?: string | null;
};
type OutputFieldConfigs = Fields & {
	org?: OutputFieldConfig | null;
	person?: OutputFieldConfig | null;
	group?: OutputFieldConfig | null;
};
type OutputGeolocation = Fields & {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	primary?: boolean | null;
	latitude?: number | null;
	longitude?: number | null;
	country?: string | null;
	region?: string | null;
	city?: string | null;
	locations?: Array<OutputLocationDefinition> | null;
	selfUri?: string | null;
};
type OutputGeolocationSettings = Fields & {
	id?: string | null;
	name?: string | null;
	enabled?: boolean | null;
	mapboxKey?: string | null;
	selfUri?: string | null;
};
type OutputGroup = Fields & {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	dateModified?: string | null;
	memberCount?: number | null;
	state?: string | null;
	version?: number | null;
	type?: string | null;
	images?: Array<OutputImage> | null;
	addresses?: Array<OutputGroupContact> | null;
	rulesVisible?: boolean | null;
	visibility?: string | null;
	rolesEnabled?: boolean | null;
	includeOwners?: boolean | null;
	callsEnabled?: boolean | null;
	email?: string | null;
	owners?: Array<OutputUser> | null;
	selfUri?: string | null;
};
type OutputGroupContact = Fields & {
	address?: string | null;
	extension?: string | null;
	display?: string | null;
	type?: string | null;
	mediaType?: string | null;
};
type OutputGroupEntityListing = Fields & {
	entities: Array<OutputGroup>;
	pageSize?: number | null;
	pageNumber?: number | null;
	total?: number | null;
	firstUri?: string | null;
	selfUri?: string | null;
	nextUri?: string | null;
	previousUri?: string | null;
	lastUri?: string | null;
	pageCount?: number | null;
};
type OutputGroupsSearchResponse = Fields & {
	total?: number | null;
	pageCount?: number | null;
	pageSize?: number | null;
	pageNumber?: number | null;
	previousPage?: string | null;
	currentPage?: string | null;
	nextPage?: string | null;
	types?: Array<string> | null;
	results?: Array<OutputGroup> | null;
};
type OutputImage = Fields & {
	resolution?: string | null;
	imageUri?: string | null;
};
type OutputInboundRoute = Fields & {
	id?: string | null;
	name?: string | null;
	pattern?: string | null;
	queue?: OutputDomainEntityRef | null;
	priority?: number | null;
	skills?: Array<OutputDomainEntityRef> | null;
	language?: OutputDomainEntityRef | null;
	fromName?: string | null;
	fromEmail?: string | null;
	flow?: OutputDomainEntityRef | null;
	replyEmailAddress?: OutputQueueEmailAddress | null;
	autoBcc?: Array<OutputEmailAddress> | null;
	spamFlow?: OutputDomainEntityRef | null;
	signature?: Fields | null;
	historyInclusion?: string | null;
	allowMultipleActions?: boolean | null;
	mailboxFolders?: Array<string> | null;
	status?: string | null;
	selfUri?: string | null;
};
type OutputInteractiveApplication = Fields & {
	name?: string | null;
	url?: string | null;
};
type OutputInternalMessage = Fields & {
	state?: string | null;
	initialState?: string | null;
	id?: string | null;
	segments?: Array<Fields> | null;
	disconnectType?: string | null;
	startAlertingTime?: string | null;
	connectedTime?: string | null;
	disconnectedTime?: string | null;
	provider?: string | null;
	peerId?: string | null;
	targetUserId?: string | null;
	sourceUserId?: string | null;
	toAddress?: OutputAddress | null;
	fromAddress?: OutputAddress | null;
	messages?: Array<Fields> | null;
};
type OutputJourneyContext = Fields & {
	customer?: Fields | null;
	customerSession?: Fields | null;
	triggeringAction?: Fields | null;
};
type OutputLanguage = Fields & {
	id?: string | null;
	name?: string | null;
	dateModified?: string | null;
	state?: string | null;
	version?: string | null;
	selfUri?: string | null;
};
type OutputLanguageEntityListing = Fields & {
	entities: Array<OutputLanguage>;
	pageSize?: number | null;
	pageNumber?: number | null;
	total?: number | null;
	firstUri?: string | null;
	selfUri?: string | null;
	nextUri?: string | null;
	previousUri?: string | null;
	lastUri?: string | null;
	pageCount?: number | null;
};
type OutputListPicker = Fields & {
	id?: string | null;
	title?: string | null;
	subtitle?: string | null;
	header?: string | null;
	sections?: Array<Fields> | null;
};
type OutputLocation = Fields & {
	id?: string | null;
	floorplanId?: string | null;
	coordinates?: Record<string, number> | null;
	notes?: string | null;
	locationDefinition?: OutputLocationDefinition | null;
};
type OutputLocationAddress = Fields & {
	city?: string | null;
	country?: string | null;
	countryName?: string | null;
	state?: string | null;
	street1?: string | null;
	street2?: string | null;
	zipcode?: string | null;
};
type OutputLocationAddressVerificationDetails = Fields & {
	status?: string | null;
	dateFinished?: string | null;
	dateStarted?: string | null;
	service?: string | null;
};
type OutputLocationDefinition = Fields & {
	id?: string | null;
	name?: string | null;
	contactUser?: OutputAddressableEntityRef | null;
	emergencyNumber?: OutputLocationEmergencyNumber | null;
	address?: OutputLocationAddress | null;
	state?: string | null;
	notes?: string | null;
	version?: number | null;
	path?: Array<string> | null;
	profileImage?: Array<OutputLocationImage> | null;
	floorplanImage?: Array<OutputLocationImage> | null;
	addressVerificationDetails?: OutputLocationAddressVerificationDetails | null;
	addressVerified?: boolean | null;
	addressStored?: boolean | null;
	images?: string | null;
	selfUri?: string | null;
};
type OutputLocationEmergencyNumber = Fields & {
	e164?: string | null;
	number?: string | null;
	type?: string | null;
};
type OutputLocationImage = Fields & {
	resolution?: string | null;
	imageUri?: string | null;
};
type OutputMediaResult = Fields & {
	mediaUri?: string | null;
	waveformData?: Array<number> | null;
};
type OutputMediaSettings = Fields & {
	enableAutoAnswer?: boolean | null;
	alertingTimeoutSeconds?: number | null;
	serviceLevel?: Fields | null;
	autoAnswerAlertToneSeconds?: number | null;
	manualAnswerAlertToneSeconds?: number | null;
};
type OutputMediaSummary = Fields & {
	contactCenter?: Fields | null;
	enterprise?: Fields | null;
};
type OutputMemberGroup = Fields & {
	id?: string | null;
	name?: string | null;
	division?: OutputWritableDivision | null;
	type?: string | null;
	memberCount?: number | null;
	selfUri?: string | null;
};
type OutputMessage = Fields & {
	state?: string | null;
	initialState?: string | null;
	id?: string | null;
	held?: boolean | null;
	segments?: Array<Fields> | null;
	direction?: string | null;
	recordingId?: string | null;
	errorInfo?: Fields | null;
	disconnectType?: string | null;
	startHoldTime?: string | null;
	startAlertingTime?: string | null;
	connectedTime?: string | null;
	disconnectedTime?: string | null;
	provider?: string | null;
	authenticated?: boolean | null;
	type?: string | null;
	recipientCountry?: string | null;
	recipientType?: string | null;
	scriptId?: string | null;
	peerId?: string | null;
	toAddress?: OutputAddress | null;
	fromAddress?: OutputAddress | null;
	messages?: Array<OutputMessageDetails> | null;
	journeyContext?: OutputJourneyContext | null;
	wrapup?: OutputWrapup | null;
	afterCallWork?: Fields | null;
	afterCallWorkRequired?: boolean | null;
	agentAssistantId?: string | null;
	byoSmsIntegrationId?: string | null;
	queueMediaSettings?: Fields | null;
	engagementSource?: string | null;
	resumeTime?: string | null;
	parkTime?: string | null;
};
type OutputMessageConversation = Fields & {
	id?: string | null;
	name?: string | null;
	participants?: Array<OutputMessageMediaParticipant> | null;
	otherMediaUris?: Array<string> | null;
	recentTransfers?: Array<OutputTransferResponse> | null;
	utilizationLabelId?: string | null;
	inactivityTimeout?: string | null;
	divisions?: Array<OutputConversationDivisionMembership> | null;
	selfUri?: string | null;
};
type OutputMessageConversationEntityListing = Fields & {
	entities: Array<OutputMessageConversation>;
	pageSize?: number | null;
	pageNumber?: number | null;
	total?: number | null;
	firstUri?: string | null;
	selfUri?: string | null;
	nextUri?: string | null;
	previousUri?: string | null;
	lastUri?: string | null;
	pageCount?: number | null;
};
type OutputMessageData = Fields & {
	id?: string | null;
	name?: string | null;
	providerMessageId?: string | null;
	timestamp?: string | null;
	fromAddress?: string | null;
	toAddress?: string | null;
	direction?: string | null;
	messengerType?: string | null;
	status?: string | null;
	normalizedMessage?: OutputConversationNormalizedMessage | null;
	normalizedReceipts?: Array<OutputConversationNormalizedMessage> | null;
	createdBy?: OutputUser | null;
	conversationId?: string | null;
	selfUri?: string | null;
};
type OutputMessageDetails = Fields & {
	messageId?: string | null;
	messageURI?: string | null;
	messageStatus?: string | null;
	messageSegmentCount?: number | null;
	messageTime?: string | null;
	media?: Array<Fields> | null;
	stickers?: Array<Fields> | null;
	messageMetadata?: Fields | null;
	socialVisibility?: string | null;
	errorInfo?: Fields | null;
};
type OutputMessageMediaAttachment = Fields & {
	url?: string | null;
	mediaType?: string | null;
	contentLength?: number | null;
	name?: string | null;
	id?: string | null;
};
type OutputMessageMediaParticipant = Fields & {
	id?: string | null;
	name?: string | null;
	address?: string | null;
	startTime?: string | null;
	startAlertingTime?: string | null;
	connectedTime?: string | null;
	endTime?: string | null;
	startHoldTime?: string | null;
	purpose?: string | null;
	state?: string | null;
	direction?: string | null;
	disconnectType?: string | null;
	held?: boolean | null;
	wrapupRequired?: boolean | null;
	wrapupPrompt?: string | null;
	mediaRoles?: Array<string> | null;
	user?: OutputDomainEntityRef | null;
	queue?: OutputDomainEntityRef | null;
	team?: OutputDomainEntityRef | null;
	attributes?: Record<string, string> | null;
	errorInfo?: OutputErrorInfo | null;
	script?: OutputDomainEntityRef | null;
	wrapupTimeoutMs?: number | null;
	wrapupSkipped?: boolean | null;
	alertingTimeoutMs?: number | null;
	provider?: string | null;
	externalContact?: OutputDomainEntityRef | null;
	externalContactInitialDivisionId?: string | null;
	externalOrganization?: OutputDomainEntityRef | null;
	wrapup?: OutputWrapup | null;
	peer?: string | null;
	flaggedReason?: string | null;
	journeyContext?: OutputJourneyContext | null;
	conversationRoutingData?: OutputConversationRoutingData | null;
	startAcwTime?: string | null;
	endAcwTime?: string | null;
	parkTime?: string | null;
	resumeTime?: string | null;
	toAddress?: OutputAddress | null;
	fromAddress?: OutputAddress | null;
	messages?: Array<OutputMessageDetails> | null;
	type?: string | null;
	recipientCountry?: string | null;
	recipientType?: string | null;
	authenticated?: boolean | null;
	monitoredParticipantId?: string | null;
	monitoredParticipant?: OutputAddressableEntityRef | null;
};
type OutputMessageMediaSettings = Fields & {
	enableAutoAnswer?: boolean | null;
	alertingTimeoutSeconds?: number | null;
	serviceLevel?: Fields | null;
	autoAnswerAlertToneSeconds?: number | null;
	manualAnswerAlertToneSeconds?: number | null;
	subTypeSettings?: Record<string, Fields> | null;
	enableInactivityTimeout?: boolean | null;
	inactivityTimeoutSettings?: Fields | null;
};
type OutputMessageStickerAttachment = Fields & {
	url?: string | null;
	id?: string | null;
};
type OutputNamedEntity = Fields & {
	id?: string | null;
	name?: string | null;
};
type OutputOAuthLastTokenIssued = Fields & {
	dateIssued?: string | null;
};
type OutputObservationMetricData = Fields & {
	metric?: string | null;
	qualifier?: string | null;
	stats?: Fields | null;
	truncated?: boolean | null;
	observations?: Array<Fields> | null;
};
type OutputOrgOAuthClient = Fields & {
	id?: string | null;
	name?: string | null;
	dateCreated?: string | null;
	dateModified?: string | null;
	createdBy?: OutputDomainEntityRef | null;
	modifiedBy?: OutputDomainEntityRef | null;
	authorizedGrantType?: string | null;
	scope?: Array<string> | null;
	roleDivisions?: Array<Fields> | null;
	state?: string | null;
	dateToDelete?: string | null;
	organization?: OutputNamedEntity | null;
};
type OutputOrgUser = Fields & {
	id?: string | null;
	name?: string | null;
	division?: OutputDivision | null;
	chat?: OutputChat | null;
	department?: string | null;
	email?: string | null;
	primaryContactInfo?: Array<OutputContact> | null;
	addresses?: Array<OutputContact> | null;
	state?: string | null;
	title?: string | null;
	username?: string | null;
	manager?: OutputUser | null;
	images?: Array<OutputImage> | null;
	version?: number | null;
	certifications?: Array<string> | null;
	biography?: OutputBiography | null;
	employerInfo?: OutputEmployerInfo | null;
	preferredName?: string | null;
	routingStatus?: OutputRoutingStatus | null;
	presence?: OutputUserPresence | null;
	integrationPresence?: OutputUserPresence | null;
	conversationSummary?: OutputUserConversationSummary | null;
	outOfOffice?: OutputOutOfOffice | null;
	geolocation?: OutputGeolocation | null;
	station?: OutputUserStations | null;
	authorization?: OutputUserAuthorization | null;
	profileSkills?: Array<string> | null;
	locations?: Array<OutputLocation> | null;
	groups?: Array<OutputGroup> | null;
	team?: OutputTeam | null;
	workPlanBidRanks?: OutputWorkPlanBidRanks | null;
	skills?: Array<OutputUserRoutingSkill> | null;
	languages?: Array<OutputUserRoutingLanguage> | null;
	acdAutoAnswer?: boolean | null;
	languagePreference?: string | null;
	lastTokenIssued?: OutputOAuthLastTokenIssued | null;
	dateLastLogin?: string | null;
	dateWelcomeSent?: string | null;
	organization?: OutputOrganization | null;
};
type OutputOrganization = Fields & {
	id?: string | null;
	name?: string | null;
	defaultLanguage?: string | null;
	defaultCountryCode?: string | null;
	thirdPartyOrgName?: string | null;
	thirdPartyURI?: string | null;
	domain?: string | null;
	features?: Record<string, boolean> | null;
	version?: number | null;
	state?: string | null;
	defaultSiteId?: string | null;
	supportURI?: string | null;
	voicemailEnabled?: boolean | null;
	productPlatform?: string | null;
	selfUri?: string | null;
};
type OutputOrganizationPresence = Fields & {
	id?: string | null;
	name?: string | null;
	languageLabels?: Record<string, string> | null;
	systemPresence?: string | null;
	deactivated?: boolean | null;
	primary?: boolean | null;
	createdBy?: OutputUser | null;
	createdDate?: string | null;
	modifiedBy?: OutputUser | null;
	modifiedDate?: string | null;
	selfUri?: string | null;
};
type OutputOrganizationPresenceDefinition = Fields & {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	languageLabels?: Record<string, string> | null;
	systemPresence?: string | null;
	divisionId?: string | null;
	deactivated?: boolean | null;
	selfUri?: string | null;
};
type OutputOutOfOffice = Fields & {
	id?: string | null;
	name?: string | null;
	user?: OutputUser | null;
	startDate?: string | null;
	endDate?: string | null;
	active?: boolean | null;
	indefinite?: boolean | null;
	selfUri?: string | null;
};
type OutputPage = Fields & {
	id?: string | null;
	name?: string | null;
	versionId?: string | null;
	createdDate?: string | null;
	modifiedDate?: string | null;
	rootContainer?: Record<string, Json> | null;
	properties?: Record<string, Json> | null;
	selfUri?: string | null;
};
type OutputParticipant = Fields & {
	id?: string | null;
	startTime?: string | null;
	endTime?: string | null;
	connectedTime?: string | null;
	name?: string | null;
	userUri?: string | null;
	userId?: string | null;
	externalContactId?: string | null;
	externalContactInitialDivisionId?: string | null;
	externalOrganizationId?: string | null;
	queueId?: string | null;
	groupId?: string | null;
	teamId?: string | null;
	queueName?: string | null;
	purpose?: string | null;
	participantType?: string | null;
	consultParticipantId?: string | null;
	address?: string | null;
	ani?: string | null;
	aniName?: string | null;
	dnis?: string | null;
	locale?: string | null;
	wrapupRequired?: boolean | null;
	wrapupPrompt?: string | null;
	wrapupTimeoutMs?: number | null;
	wrapupSkipped?: boolean | null;
	wrapup?: OutputWrapup | null;
	mediaRoles?: Array<string> | null;
	conversationRoutingData?: OutputConversationRoutingData | null;
	alertingTimeoutMs?: number | null;
	monitoredParticipantId?: string | null;
	coachedParticipantId?: string | null;
	attributes?: Record<string, string> | null;
	calls?: Array<OutputCall> | null;
	callbacks?: Array<OutputCallback> | null;
	chats?: Array<OutputConversationChat> | null;
	cobrowsesessions?: Array<OutputCobrowsesession> | null;
	emails?: Array<OutputEmail> | null;
	messages?: Array<OutputMessage> | null;
	internalMessages?: Array<OutputInternalMessage> | null;
	screenMonitorings?: Array<OutputScreenMonitoring> | null;
	screenshares?: Array<OutputScreenshare> | null;
	socialExpressions?: Array<OutputSocialExpression> | null;
	videos?: Array<OutputVideo> | null;
	evaluations?: Array<OutputEvaluation> | null;
	screenRecordingState?: string | null;
	flaggedReason?: string | null;
	startAcwTime?: string | null;
	endAcwTime?: string | null;
	bargedParticipantId?: string | null;
};
type OutputPaymentRequest = Fields & {
	paymentPlatform?: string | null;
	countryCode?: string | null;
	currencyCode?: string | null;
	orderTotal?: number | null;
	lineItems?: Array<Fields> | null;
	shippingOptions?: Array<Fields> | null;
};
type OutputPaymentResponse = Fields & {
	originatingMessageId?: string | null;
	paymentStatus?: string | null;
	failureReason?: string | null;
};
type OutputPresenceDefinition = Fields & {
	id?: string | null;
	systemPresence?: string | null;
	selfUri?: string | null;
};
type OutputQueue = Fields & {
	id?: string | null;
	name?: string | null;
	division?: OutputDivision | null;
	description?: string | null;
	dateCreated?: string | null;
	dateModified?: string | null;
	modifiedBy?: string | null;
	createdBy?: string | null;
	memberCount?: number | null;
	userMemberCount?: number | null;
	joinedMemberCount?: number | null;
	mediaSettings?: OutputQueueMediaSettings | null;
	routingRules?: Array<OutputRoutingRule> | null;
	conditionalGroupRouting?: OutputConditionalGroupRouting | null;
	conditionalGroupActivation?: OutputConditionalGroupActivation | null;
	bullseye?: OutputBullseye | null;
	scoringMethod?: string | null;
	lastAgentRoutingMode?: string | null;
	acwSettings?: OutputAcwSettings | null;
	skillEvaluationMethod?: string | null;
	memberGroups?: Array<OutputMemberGroup> | null;
	queueFlow?: OutputDomainEntityRef | null;
	emailInQueueFlow?: OutputDomainEntityRef | null;
	messageInQueueFlow?: OutputDomainEntityRef | null;
	whisperPrompt?: OutputDomainEntityRef | null;
	onHoldPrompt?: OutputDomainEntityRef | null;
	defaultMediaLanguage?: string | null;
	autoAnswerOnly?: boolean | null;
	cannedResponseLibraries?: OutputCannedResponseLibraries | null;
	enableTranscription?: boolean | null;
	enableAudioMonitoring?: boolean | null;
	enableManualAssignment?: boolean | null;
	agentOwnedRouting?: OutputAgentOwnedRouting | null;
	directRouting?: OutputDirectRouting | null;
	callingPartyName?: string | null;
	callingPartyNumber?: string | null;
	defaultScripts?: Record<string, OutputScript> | null;
	outboundMessagingAddresses?: OutputQueueMessagingAddresses | null;
	outboundEmailAddress?: OutputQueueEmailAddress | null;
	peerId?: string | null;
	suppressInQueueCallRecording?: boolean | null;
	selfUri?: string | null;
};
type OutputQueueEmailAddress = Fields & {
	domain?: OutputDomainEntityRef | null;
	route?: OutputInboundRoute | null;
};
type OutputQueueEntityListing = Fields & {
	entities: Array<OutputQueue>;
	pageSize?: number | null;
	pageNumber?: number | null;
	total?: number | null;
	firstUri?: string | null;
	selfUri?: string | null;
	nextUri?: string | null;
	previousUri?: string | null;
	lastUri?: string | null;
	pageCount?: number | null;
};
type OutputQueueMediaSettings = Fields & {
	call?: OutputMediaSettings | null;
	callback?: OutputCallbackMediaSettings | null;
	chat?: OutputMediaSettings | null;
	email?: OutputEmailMediaSettings | null;
	message?: OutputMessageMediaSettings | null;
};
type OutputQueueMember = Fields & {
	id?: string | null;
	name?: string | null;
	user?: OutputUser | null;
	ringNumber?: number | null;
	joined?: boolean | null;
	memberBy?: string | null;
	routingStatus?: OutputRoutingStatus | null;
	selfUri?: string | null;
};
type OutputQueueMemberEntityListing = Fields & {
	entities: Array<OutputQueueMember>;
	pageNumber?: number | null;
	pageSize?: number | null;
	firstUri?: string | null;
	selfUri?: string | null;
	nextUri?: string | null;
	previousUri?: string | null;
};
type OutputQueueMessagingAddresses = Fields & {
	smsAddress?: OutputDomainEntityRef | null;
	openMessagingRecipient?: OutputDomainEntityRef | null;
	whatsAppRecipient?: OutputDomainEntityRef | null;
};
type OutputQueueObservationDataContainer = Fields & {
	group?: Record<string, string> | null;
	data?: Array<OutputObservationMetricData> | null;
};
type OutputQueueObservationQueryResponse = Fields & {
	systemToOrganizationMappings?: Record<string, Array<string>> | null;
	results?: Array<OutputQueueObservationDataContainer> | null;
};
type OutputQuickReply = Fields & {
	text?: string | null;
	payload?: string | null;
	url?: string | null;
	action?: string | null;
	isSelected?: boolean | null;
};
type OutputRecordersState = Fields & {
	adhocState?: string | null;
	customerExperienceState?: string | null;
	agentExperienceState?: string | null;
	snippetState?: string | null;
};
type OutputRecording = Fields & {
	id?: string | null;
	name?: string | null;
	conversationId?: string | null;
	path?: string | null;
	startTime?: string | null;
	endTime?: string | null;
	media?: string | null;
	mediaSubtype?: string | null;
	mediaSubject?: string | null;
	annotations?: Array<OutputAnnotation> | null;
	transcript?: Array<OutputChatMessage> | null;
	emailTranscript?: Array<OutputRecordingEmailMessage> | null;
	messagingTranscript?: Array<OutputRecordingMessagingMessage> | null;
	fileState?: string | null;
	restoreExpirationTime?: string | null;
	mediaUris?: Record<string, OutputMediaResult> | null;
	estimatedTranscodeTimeMs?: number | null;
	actualTranscodeTimeMs?: number | null;
	archiveDate?: string | null;
	archiveMedium?: string | null;
	deleteDate?: string | null;
	exportDate?: string | null;
	exportedDate?: string | null;
	outputDurationMs?: number | null;
	outputSizeInBytes?: number | null;
	maxAllowedRestorationsForOrg?: number | null;
	remainingRestorationsAllowedForOrg?: number | null;
	sessionId?: string | null;
	users?: Array<OutputUser> | null;
	recordingFileRole?: string | null;
	recordingErrorStatus?: string | null;
	originalRecordingStartTime?: string | null;
	creationTime?: string | null;
	associatedConversationIds?: Array<string> | null;
	selfUri?: string | null;
};
type OutputRecordingContentStory = Fields & {
	type?: string | null;
	url?: string | null;
	replyToId?: string | null;
};
type OutputRecordingEmailMessage = Fields & {
	htmlBody?: string | null;
	textBody?: string | null;
	id?: string | null;
	to?: Array<OutputEmailAddress> | null;
	cc?: Array<OutputEmailAddress> | null;
	bcc?: Array<OutputEmailAddress> | null;
	from?: OutputEmailAddress | null;
	replyTo?: OutputEmailAddress | null;
	subject?: string | null;
	attachments?: Array<OutputEmailAttachment> | null;
	time?: string | null;
};
type OutputRecordingForm = Fields & {
	introduction?: Fields | null;
	formPages?: Array<Fields> | null;
	receivedMessage?: Fields | null;
	replyMessage?: Fields | null;
	response?: Array<Fields> | null;
	originatingMessageId?: string | null;
	cannedResponseId?: string | null;
};
type OutputRecordingMessageReceipt = Fields & {
	id?: string | null;
	receiptTime?: string | null;
	status?: string | null;
	reasons?: Array<Fields> | null;
};
type OutputRecordingMessagingMessage = Fields & {
	from?: string | null;
	fromUser?: OutputUser | null;
	fromExternalContact?: OutputExternalContact | null;
	to?: string | null;
	timestamp?: string | null;
	id?: string | null;
	status?: string | null;
	purpose?: string | null;
	participantId?: string | null;
	queue?: OutputAddressableEntityRef | null;
	workflow?: OutputAddressableEntityRef | null;
	messageText?: string | null;
	messageMediaAttachments?: Array<OutputMessageMediaAttachment> | null;
	messageStickerAttachments?: Array<OutputMessageStickerAttachment> | null;
	quickReplies?: Array<OutputQuickReply> | null;
	buttonResponse?: OutputButtonResponse | null;
	buttonResponses?: Array<OutputButtonResponse> | null;
	story?: OutputRecordingContentStory | null;
	cards?: Array<OutputCard> | null;
	notificationTemplate?: OutputRecordingNotificationTemplate | null;
	datePicker?: OutputDatePicker | null;
	listPicker?: OutputListPicker | null;
	contentType?: string | null;
	socialVisibility?: string | null;
	events?: Array<OutputConversationMessageEvent> | null;
	interactiveApplication?: OutputInteractiveApplication | null;
	paymentRequest?: OutputPaymentRequest | null;
	paymentResponse?: OutputPaymentResponse | null;
	form?: OutputRecordingForm | null;
	roadsideAssistance?: OutputRecordingRoadsideAssistance | null;
	richLink?: OutputRichLink | null;
	messageReceipts?: Array<OutputRecordingMessageReceipt> | null;
	notificationResponse?: OutputRecordingNotificationResponse | null;
};
type OutputRecordingNotificationResponse = Fields & {
	originatingMessageId?: string | null;
	referenceId?: string | null;
	notificationStatus?: string | null;
	notificationText?: string | null;
};
type OutputRecordingNotificationTemplate = Fields & {
	id?: string | null;
	language?: string | null;
	header?: Fields | null;
	body?: Fields | null;
	buttons?: Array<Fields> | null;
	carousel?: Fields | null;
	footer?: Fields | null;
};
type OutputRecordingRoadsideAssistance = Fields & {
	text?: string | null;
	phoneNumber?: string | null;
	isDevicePhoneNumber?: boolean | null;
	location?: Fields | null;
	messageNumber?: number | null;
};
type OutputResourcePermissionPolicy = Fields & {
	id?: string | null;
	domain?: string | null;
	entityName?: string | null;
	policyName?: string | null;
	policyDescription?: string | null;
	actionSetKey?: string | null;
	allowConditions?: boolean | null;
	resourceConditionNode?: Fields | null;
	namedResources?: Array<string> | null;
	resourceCondition?: string | null;
	actionSet?: Array<string> | null;
};
type OutputRichLink = Fields & {
	id?: string | null;
	header?: Fields | null;
	footer?: string | null;
	text?: string | null;
	url?: string | null;
	urlLabel?: string | null;
};
type OutputRing = Fields & {
	expansionCriteria?: Array<Fields> | null;
	actions?: Fields | null;
	memberGroups?: Array<OutputMemberGroup> | null;
};
type OutputRoutingRule = Fields & {
	operator?: string | null;
	threshold?: number | null;
	waitSeconds?: number | null;
};
type OutputRoutingSkill = Fields & {
	id?: string | null;
	name?: string | null;
	division?: OutputDivision | null;
	dateModified?: string | null;
	state?: string | null;
	version?: string | null;
	selfUri?: string | null;
};
type OutputRoutingStatus = Fields & {
	userId?: string | null;
	status?: string | null;
	startTime?: string | null;
};
type OutputScreenMonitoring = Fields & {
	id?: string | null;
	initialState?: string | null;
	state?: string | null;
	segments?: Array<Fields> | null;
	disconnectType?: string | null;
	provider?: string | null;
	targetUser?: OutputAddressableEntityRef | null;
	screenMonitoring?: OutputAddressableEntityRef | null;
	monitoringType?: string | null;
	count?: number | null;
	connectedTime?: string | null;
	disconnectedTime?: string | null;
};
type OutputScreenshare = Fields & {
	state?: string | null;
	initialState?: string | null;
	id?: string | null;
	context?: string | null;
	sharing?: boolean | null;
	peerCount?: number | null;
	disconnectType?: string | null;
	startAlertingTime?: string | null;
	connectedTime?: string | null;
	disconnectedTime?: string | null;
	provider?: string | null;
	peerId?: string | null;
	segments?: Array<Fields> | null;
	wrapup?: OutputWrapup | null;
	afterCallWork?: Fields | null;
	afterCallWorkRequired?: boolean | null;
};
type OutputScript = Fields & {
	id?: string | null;
	name?: string | null;
	division?: OutputDivision | null;
	versionId?: string | null;
	createdDate?: string | null;
	modifiedDate?: string | null;
	publishedDate?: string | null;
	versionDate?: string | null;
	startPageId?: string | null;
	startPageName?: string | null;
	features?: Json | null;
	variables?: Json | null;
	customActions?: Json | null;
	pages?: Array<OutputPage> | null;
	selfUri?: string | null;
};
type OutputServerDate = Fields & {
	currentDate?: string | null;
};
type OutputSkillEntityListing = Fields & {
	entities: Array<OutputRoutingSkill>;
	pageSize?: number | null;
	pageNumber?: number | null;
	total?: number | null;
	firstUri?: string | null;
	selfUri?: string | null;
	nextUri?: string | null;
	previousUri?: string | null;
	lastUri?: string | null;
	pageCount?: number | null;
};
type OutputSocialExpression = Fields & {
	state?: string | null;
	id?: string | null;
	socialMediaId?: string | null;
	socialMediaHub?: string | null;
	socialUserName?: string | null;
	previewText?: string | null;
	recordingId?: string | null;
	segments?: Array<Fields> | null;
	held?: boolean | null;
	disconnectType?: string | null;
	startHoldTime?: string | null;
	startAlertingTime?: string | null;
	connectedTime?: string | null;
	disconnectedTime?: string | null;
	provider?: string | null;
	scriptId?: string | null;
	peerId?: string | null;
	wrapup?: OutputWrapup | null;
	afterCallWork?: Fields | null;
	afterCallWorkRequired?: boolean | null;
};
type OutputStatisticalResponse = Fields & {
	interval?: string | null;
	metrics?: Array<Fields> | null;
	views?: Array<Fields> | null;
};
type OutputTeam = Fields & {
	id?: string | null;
	name?: string | null;
	division?: OutputWritableDivision | null;
	description?: string | null;
	dateCreated?: string | null;
	dateModified?: string | null;
	memberCount?: number | null;
	selfUri?: string | null;
};
type OutputTokenInfo = Fields & {
	organization?: OutputNamedEntity | null;
	homeOrganization?: OutputNamedEntity | null;
	authorizedScope?: Array<string> | null;
	clonedUser?: OutputTokenInfoClonedUser | null;
	dateTokenIdles?: string | null;
	amr?: Array<string> | null;
	OAuthClient?: OutputOrgOAuthClient | null;
};
type OutputTokenInfoClonedUser = Fields & {
	id?: string | null;
	organization?: OutputEntity | null;
};
type OutputTransferDestination = Fields & {
	userId?: string | null;
	address?: string | null;
};
type OutputTransferInitiator = Fields & {
	userId?: string | null;
};
type OutputTransferResponse = Fields & {
	id?: string | null;
	state?: string | null;
	dateIssued?: string | null;
	initiator?: OutputTransferInitiator | null;
	modifiedBy?: OutputTransferResponseModifiedBy | null;
	destination?: OutputTransferDestination | null;
	transferType?: string | null;
};
type OutputTransferResponseModifiedBy = Fields & {
	id?: string | null;
	selfUri?: string | null;
};
type OutputTrusteeAuthorization = Fields & {
	permissions?: Array<string> | null;
};
type OutputTrustor = Fields & {
	id?: string | null;
	enabled?: boolean | null;
	dateCreated?: string | null;
	createdBy?: OutputOrgUser | null;
	organization?: OutputOrganization | null;
	authorization?: OutputTrusteeAuthorization | null;
	selfUri?: string | null;
};
type OutputUrlResponse = Fields & {
	url?: string | null;
};
type OutputUser = Fields & {
	id?: string | null;
	name?: string | null;
	division?: OutputDivision | null;
	chat?: OutputChat | null;
	department?: string | null;
	email?: string | null;
	primaryContactInfo?: Array<OutputContact> | null;
	addresses?: Array<OutputContact> | null;
	state?: string | null;
	title?: string | null;
	username?: string | null;
	manager?: OutputUser | null;
	images?: Array<OutputImage> | null;
	version?: number | null;
	certifications?: Array<string> | null;
	biography?: OutputBiography | null;
	employerInfo?: OutputEmployerInfo | null;
	preferredName?: string | null;
	routingStatus?: OutputRoutingStatus | null;
	presence?: OutputUserPresence | null;
	integrationPresence?: OutputUserPresence | null;
	conversationSummary?: OutputUserConversationSummary | null;
	outOfOffice?: OutputOutOfOffice | null;
	geolocation?: OutputGeolocation | null;
	station?: OutputUserStations | null;
	authorization?: OutputUserAuthorization | null;
	profileSkills?: Array<string> | null;
	locations?: Array<OutputLocation> | null;
	groups?: Array<OutputGroup> | null;
	team?: OutputTeam | null;
	workPlanBidRanks?: OutputWorkPlanBidRanks | null;
	skills?: Array<OutputUserRoutingSkill> | null;
	languages?: Array<OutputUserRoutingLanguage> | null;
	acdAutoAnswer?: boolean | null;
	languagePreference?: string | null;
	lastTokenIssued?: OutputOAuthLastTokenIssued | null;
	dateLastLogin?: string | null;
	dateWelcomeSent?: string | null;
	selfUri?: string | null;
};
type OutputUserAggregateDataContainer = Fields & {
	group?: Record<string, string> | null;
	data?: Array<OutputStatisticalResponse> | null;
};
type OutputUserAggregateQueryResponse = Fields & {
	systemToOrganizationMappings?: Record<string, Array<string>> | null;
	results?: Array<OutputUserAggregateDataContainer> | null;
};
type OutputUserAuthorization = Fields & {
	roles?: Array<OutputDomainRole> | null;
	unusedRoles?: Array<OutputDomainRole> | null;
	permissions?: Array<string> | null;
	permissionPolicies?: Array<OutputResourcePermissionPolicy> | null;
};
type OutputUserConversationSummary = Fields & {
	userId?: string | null;
	call?: OutputMediaSummary | null;
	callback?: OutputMediaSummary | null;
	email?: OutputMediaSummary | null;
	message?: OutputMediaSummary | null;
	chat?: OutputMediaSummary | null;
	socialExpression?: OutputMediaSummary | null;
	video?: OutputMediaSummary | null;
};
type OutputUserEntityListing = Fields & {
	entities: Array<OutputUser>;
	pageSize?: number | null;
	pageNumber?: number | null;
	total?: number | null;
	firstUri?: string | null;
	selfUri?: string | null;
	nextUri?: string | null;
	previousUri?: string | null;
	lastUri?: string | null;
	pageCount?: number | null;
};
type OutputUserMe = Fields & {
	id?: string | null;
	name?: string | null;
	division?: OutputDivision | null;
	chat?: OutputChat | null;
	department?: string | null;
	email?: string | null;
	primaryContactInfo?: Array<OutputContact> | null;
	addresses?: Array<OutputContact> | null;
	state?: string | null;
	title?: string | null;
	username?: string | null;
	manager?: OutputUser | null;
	images?: Array<OutputImage> | null;
	version?: number | null;
	certifications?: Array<string> | null;
	biography?: OutputBiography | null;
	employerInfo?: OutputEmployerInfo | null;
	preferredName?: string | null;
	routingStatus?: OutputRoutingStatus | null;
	presence?: OutputUserPresence | null;
	integrationPresence?: OutputUserPresence | null;
	conversationSummary?: OutputUserConversationSummary | null;
	outOfOffice?: OutputOutOfOffice | null;
	geolocation?: OutputGeolocation | null;
	station?: OutputUserStations | null;
	authorization?: OutputUserAuthorization | null;
	profileSkills?: Array<string> | null;
	locations?: Array<OutputLocation> | null;
	groups?: Array<OutputGroup> | null;
	team?: OutputTeam | null;
	workPlanBidRanks?: OutputWorkPlanBidRanks | null;
	skills?: Array<OutputUserRoutingSkill> | null;
	languages?: Array<OutputUserRoutingLanguage> | null;
	autoAnswerSettings?: OutputAutoAnswerSettings | null;
	acdAutoAnswer?: boolean | null;
	languagePreference?: string | null;
	lastTokenIssued?: OutputOAuthLastTokenIssued | null;
	dateLastLogin?: string | null;
	dateWelcomeSent?: string | null;
	date?: OutputServerDate | null;
	geolocationSettings?: OutputGeolocationSettings | null;
	organization?: OutputOrganization | null;
	presenceDefinitions?: Array<OutputOrganizationPresence> | null;
	divisionedPresenceDefinitions?: Array<OutputOrganizationPresenceDefinition> | null;
	locationDefinitions?: Array<OutputLocationDefinition> | null;
	orgAuthorization?: Array<OutputDomainOrganizationRole> | null;
	favorites?: Array<OutputUser> | null;
	superiors?: Array<OutputUser> | null;
	directReports?: Array<OutputUser> | null;
	adjacents?: OutputAdjacents | null;
	routingSkills?: Array<OutputRoutingSkill> | null;
	fieldConfigs?: OutputFieldConfigs | null;
	token?: OutputTokenInfo | null;
	trustors?: Array<OutputTrustor> | null;
	orgProducts?: Array<OutputDomainOrganizationProduct> | null;
	selfUri?: string | null;
};
type OutputUserObservationDataContainer = Fields & {
	group?: Record<string, string> | null;
	data?: Array<OutputObservationMetricData> | null;
};
type OutputUserObservationQueryResponse = Fields & {
	results?: Array<OutputUserObservationDataContainer> | null;
};
type OutputUserPresence = Fields & {
	id?: string | null;
	name?: string | null;
	source?: string | null;
	sourceId?: string | null;
	primary?: boolean | null;
	presenceDefinition?: OutputPresenceDefinition | null;
	futurePresenceDefinition?: OutputPresenceDefinition | null;
	message?: string | null;
	modifiedDate?: string | null;
	selfUri?: string | null;
};
type OutputUserQueue = Fields & {
	id?: string | null;
	name?: string | null;
	division?: OutputDivision | null;
	description?: string | null;
	dateCreated?: string | null;
	dateModified?: string | null;
	modifiedBy?: string | null;
	createdBy?: string | null;
	memberCount?: number | null;
	userMemberCount?: number | null;
	joinedMemberCount?: number | null;
	mediaSettings?: OutputQueueMediaSettings | null;
	routingRules?: Array<OutputRoutingRule> | null;
	conditionalGroupRouting?: OutputConditionalGroupRouting | null;
	conditionalGroupActivation?: OutputConditionalGroupActivation | null;
	bullseye?: OutputBullseye | null;
	scoringMethod?: string | null;
	lastAgentRoutingMode?: string | null;
	acwSettings?: OutputAcwSettings | null;
	skillEvaluationMethod?: string | null;
	memberGroups?: Array<OutputMemberGroup> | null;
	queueFlow?: OutputDomainEntityRef | null;
	emailInQueueFlow?: OutputDomainEntityRef | null;
	messageInQueueFlow?: OutputDomainEntityRef | null;
	whisperPrompt?: OutputDomainEntityRef | null;
	onHoldPrompt?: OutputDomainEntityRef | null;
	defaultMediaLanguage?: string | null;
	cannedResponseLibraries?: OutputCannedResponseLibraries | null;
	enableTranscription?: boolean | null;
	enableAudioMonitoring?: boolean | null;
	enableManualAssignment?: boolean | null;
	agentOwnedRouting?: OutputAgentOwnedRouting | null;
	directRouting?: OutputDirectRouting | null;
	callingPartyName?: string | null;
	callingPartyNumber?: string | null;
	defaultScripts?: Record<string, OutputScript> | null;
	outboundMessagingAddresses?: OutputQueueMessagingAddresses | null;
	outboundEmailAddress?: OutputQueueEmailAddress | null;
	peerId?: string | null;
	suppressInQueueCallRecording?: boolean | null;
	joined?: boolean | null;
	selfUri?: string | null;
};
type OutputUserQueueEntityListing = Fields & {
	entities: Array<OutputUserQueue>;
	pageSize?: number | null;
	pageNumber?: number | null;
	total?: number | null;
	firstUri?: string | null;
	selfUri?: string | null;
	nextUri?: string | null;
	previousUri?: string | null;
	lastUri?: string | null;
	pageCount?: number | null;
};
type OutputUserRoutingLanguage = Fields & {
	id?: string | null;
	name?: string | null;
	proficiency?: number | null;
	state?: string | null;
	languageUri?: string | null;
	selfUri?: string | null;
};
type OutputUserRoutingSkill = Fields & {
	id?: string | null;
	name?: string | null;
	proficiency?: number | null;
	state?: string | null;
	skillUri?: string | null;
	selfUri?: string | null;
};
type OutputUserSkillEntityListing = Fields & {
	entities: Array<OutputUserRoutingSkill>;
	pageSize?: number | null;
	pageNumber?: number | null;
	total?: number | null;
	firstUri?: string | null;
	selfUri?: string | null;
	nextUri?: string | null;
	previousUri?: string | null;
	lastUri?: string | null;
	pageCount?: number | null;
};
type OutputUserStation = Fields & {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	associatedUser?: OutputUser | null;
	associatedDate?: string | null;
	defaultUser?: OutputUser | null;
	providerInfo?: Record<string, string> | null;
	webRtcCallAppearances?: number | null;
};
type OutputUserStations = Fields & {
	associatedStation?: OutputUserStation | null;
	effectiveStation?: OutputUserStation | null;
	defaultStation?: OutputUserStation | null;
	lastAssociatedStation?: OutputUserStation | null;
};
type OutputUsersSearchResponse = Fields & {
	total?: number | null;
	pageCount?: number | null;
	pageSize?: number | null;
	pageNumber?: number | null;
	previousPage?: string | null;
	currentPage?: string | null;
	nextPage?: string | null;
	types?: Array<string> | null;
	results?: Array<OutputUser> | null;
};
type OutputVideo = Fields & {
	state?: string | null;
	initialState?: string | null;
	id?: string | null;
	context?: string | null;
	audioMuted?: boolean | null;
	videoMuted?: boolean | null;
	sharingScreen?: boolean | null;
	peerCount?: number | null;
	disconnectType?: string | null;
	startAlertingTime?: string | null;
	connectedTime?: string | null;
	disconnectedTime?: string | null;
	provider?: string | null;
	peerId?: string | null;
	msids?: Array<string> | null;
	self?: OutputAddress | null;
	wrapup?: OutputWrapup | null;
	afterCallWork?: Fields | null;
	afterCallWorkRequired?: boolean | null;
};
type OutputWorkPlanBidRanks = Fields & {
	id?: string | null;
	workPlanBiddingPerformance?: number | null;
	biddingTieBreaker?: string | null;
	selfUri?: string | null;
};
type OutputWrapup = Fields & {
	code?: string | null;
	name?: string | null;
	notes?: string | null;
	tags?: Array<string> | null;
	durationSeconds?: number | null;
	endTime?: string | null;
	provisional?: boolean | null;
};
type OutputWritableDivision = Fields & {
	id?: string | null;
	name?: string | null;
	selfUri?: string | null;
};
export type Signatures = {
	'users.get': {
		input: {
			userId: string;
			expand?: Array<
				| 'routingStatus'
				| 'presence'
				| 'integrationPresence'
				| 'conversationSummary'
				| 'outOfOffice'
				| 'geolocation'
				| 'station'
				| 'authorization'
				| 'lasttokenissued'
				| 'authorization.unusedRoles'
				| 'team'
				| 'workPlanBidRanks'
				| 'externalContactsSettings'
				| 'groups'
				| 'customAttributes'
				| 'profileSkills'
				| 'certifications'
				| 'locations'
				| 'skills'
				| 'languages'
				| 'languagePreference'
				| 'employerInfo'
				| 'biography'
				| 'dateLastLogin'
				| 'dateWelcomeSent'
			>;
			integrationPresenceSource?:
				| 'MicrosoftTeams'
				| 'ZoomPhone'
				| 'EightByEight'
				| 'RingCentral';
			userCustomAttributeSchemaIds?: Array<string>;
			state?: 'active' | 'deleted';
		};
		output: OutputUser;
	};
	'users.list': {
		input: {
			pageSize?: number;
			pageNumber?: number;
			id?: Array<string>;
			jabberId?: Array<string>;
			sortOrder?: 'ascending' | 'descending';
			expand?: Array<
				| 'routingStatus'
				| 'presence'
				| 'integrationPresence'
				| 'conversationSummary'
				| 'outOfOffice'
				| 'geolocation'
				| 'station'
				| 'authorization'
				| 'lasttokenissued'
				| 'authorization.unusedRoles'
				| 'team'
				| 'workPlanBidRanks'
				| 'externalContactsSettings'
				| 'groups'
				| 'customAttributes'
				| 'profileSkills'
				| 'certifications'
				| 'locations'
				| 'skills'
				| 'languages'
				| 'languagePreference'
				| 'employerInfo'
				| 'biography'
				| 'dateLastLogin'
				| 'dateWelcomeSent'
			>;
			integrationPresenceSource?:
				| 'MicrosoftTeams'
				| 'ZoomPhone'
				| 'EightByEight'
				| 'RingCentral';
			userCustomAttributeSchemaIds?: Array<string>;
			state?: 'active' | 'inactive' | 'deleted' | 'any';
		};
		output: OutputUserEntityListing;
	};
	'users.current': {
		input: {
			expand?: Array<
				| 'routingStatus'
				| 'presence'
				| 'integrationPresence'
				| 'conversationSummary'
				| 'outOfOffice'
				| 'geolocation'
				| 'station'
				| 'authorization'
				| 'lasttokenissued'
				| 'authorization.unusedRoles'
				| 'team'
				| 'workPlanBidRanks'
				| 'externalContactsSettings'
				| 'groups'
				| 'customAttributes'
				| 'profileSkills'
				| 'certifications'
				| 'locations'
				| 'skills'
				| 'languages'
				| 'languagePreference'
				| 'employerInfo'
				| 'biography'
				| 'dateLastLogin'
				| 'dateWelcomeSent'
				| 'date'
				| 'geolocationsettings'
				| 'organization'
				| 'presencedefinitions'
				| 'divisionedpresencedefinitions'
				| 'locationdefinitions'
				| 'orgauthorization'
				| 'orgproducts'
				| 'favorites'
				| 'superiors'
				| 'directreports'
				| 'adjacents'
				| 'routingskills'
				| 'routinglanguages'
				| 'fieldconfigs'
				| 'token'
				| 'trustors'
				| 'logCapture'
				| 'autoanswersettings'
			>;
			integrationPresenceSource?:
				| 'MicrosoftTeams'
				| 'ZoomPhone'
				| 'EightByEight'
				| 'RingCentral';
			userCustomAttributeSchemaIds?: Array<string>;
		};
		output: OutputUserMe;
	};
	'users.create': {
		input: {
			body: InputCreateUser;
		};
		output: OutputUser | null;
	};
	'users.update': {
		input: {
			userId: string;
			body: InputUpdateUser;
		};
		output: OutputUser | null;
	};
	'users.listProfileSkills': {
		input: {
			userId: string;
		};
		output: Array<string>;
	};
	'users.replaceProfileSkills': {
		input: {
			userId: string;
			body: Array<string>;
		};
		output: Array<string> | null;
	};
	'users.listRoutingSkills': {
		input: {
			userId: string;
			pageSize?: number;
			pageNumber?: number;
			sortOrder?: 'ascending' | 'descending';
		};
		output: OutputUserSkillEntityListing;
	};
	'users.getRoutingStatus': {
		input: {
			userId: string;
		};
		output: OutputRoutingStatus;
	};
	'users.listDirectReports': {
		input: {
			userId: string;
			expand?: Array<
				| 'routingStatus'
				| 'presence'
				| 'integrationPresence'
				| 'conversationSummary'
				| 'outOfOffice'
				| 'geolocation'
				| 'station'
				| 'authorization'
				| 'lasttokenissued'
				| 'authorization.unusedRoles'
				| 'team'
				| 'workPlanBidRanks'
				| 'externalContactsSettings'
				| 'groups'
				| 'customAttributes'
				| 'profileSkills'
				| 'certifications'
				| 'locations'
				| 'skills'
				| 'languages'
				| 'languagePreference'
				| 'employerInfo'
				| 'biography'
				| 'dateLastLogin'
				| 'dateWelcomeSent'
			>;
		};
		output: Array<OutputUser>;
	};
	'users.search': {
		input: {
			body: InputUserSearchRequest;
		};
		output: OutputUsersSearchResponse | null;
	};
	'organization.current': {
		input: Record<string, never>;
		output: OutputOrganization;
	};
	'routing.getQueue': {
		input: {
			queueId: string;
			expand?: Array<'identityresolution' | 'outboundblendingstatus'>;
			forceMemberRecount?: boolean;
		};
		output: OutputQueue;
	};
	'routing.listQueues': {
		input: {
			pageNumber?: number;
			pageSize?: number;
			sortOrder?: 'asc' | 'desc';
			name?: string;
			id?: Array<string>;
			divisionId?: Array<string>;
			peerId?: Array<string>;
			cannedResponseLibraryId?: string;
			hasPeer?: boolean;
			expand?: Array<'identityresolution'>;
		};
		output: OutputQueueEntityListing;
	};
	'routing.createQueue': {
		input: {
			body: Omit<
				InputCreateQueueRequest,
				| 'conditionalGroupActivation'
				| 'enableAudioMonitoring'
				| 'enableManualAssignment'
				| 'enableTranscription'
				| 'memberGroups'
				| 'sourceQueueId'
			>;
		};
		output: OutputQueue | null;
	};
	'routing.listQueueMembers': {
		input: {
			queueId: string;
			pageNumber?: number;
			pageSize?: number;
			sortOrder?: 'asc' | 'desc';
			expand?: Array<
				| 'routingStatus'
				| 'presence'
				| 'integrationPresence'
				| 'conversationSummary'
				| 'outOfOffice'
				| 'geolocation'
				| 'station'
				| 'authorization'
				| 'lasttokenissued'
				| 'authorization.unusedRoles'
				| 'team'
				| 'workPlanBidRanks'
				| 'externalContactsSettings'
				| 'groups'
				| 'customAttributes'
				| 'profileSkills'
				| 'certifications'
				| 'locations'
				| 'skills'
				| 'languages'
				| 'languagePreference'
				| 'employerInfo'
				| 'biography'
				| 'dateLastLogin'
				| 'dateWelcomeSent'
			>;
			name?: string;
			profileSkills?: Array<string>;
			skills?: Array<string>;
			languages?: Array<string>;
			routingStatus?: Array<string>;
			presence?: Array<string>;
			memberBy?: 'user' | 'group';
			joined?: boolean;
		};
		output: OutputQueueMemberEntityListing;
	};
	'routing.updateQueueMember': {
		input: {
			queueId: string;
			memberId: string;
			body: InputQueueMember;
		};
		output: null;
	};
	'routing.listUserQueues': {
		input: {
			userId: string;
			pageSize?: number;
			pageNumber?: number;
			joined?: boolean;
			divisionId?: Array<string>;
		};
		output: OutputUserQueueEntityListing;
	};
	'routing.listSkills': {
		input: {
			pageSize?: number;
			pageNumber?: number;
			name?: string;
			id?: Array<string>;
		};
		output: OutputSkillEntityListing;
	};
	'routing.getSkill': {
		input: {
			skillId: string;
		};
		output: OutputRoutingSkill;
	};
	'routing.createSkill': {
		input: {
			body: InputCreateRoutingSkill;
		};
		output: OutputRoutingSkill | null;
	};
	'routing.listLanguages': {
		input: {
			pageSize?: number;
			pageNumber?: number;
			sortOrder?: 'ascending' | 'descending';
			name?: string;
			id?: Array<string>;
		};
		output: OutputLanguageEntityListing;
	};
	'conversations.get': {
		input: {
			conversationId: string;
		};
		output: OutputConversation;
	};
	'conversations.list': {
		input: {
			communicationType?: string;
		};
		output: OutputConversationEntityListing;
	};
	'conversations.disconnect': {
		input: {
			conversationId: string;
		};
		output: string | null;
	};
	'conversations.getSummary': {
		input: {
			conversationId: string;
			summaryId: string;
		};
		output: OutputConversationSummary;
	};
	'calls.get': {
		input: {
			conversationId: string;
		};
		output: OutputCallConversation;
	};
	'calls.list': {
		input: Record<string, never>;
		output: OutputCallConversationEntityListing;
	};
	'calls.updateParticipant': {
		input: {
			conversationId: string;
			participantId: string;
			body: InputMediaParticipantRequest;
		};
		output: null;
	};
	'analytics.queryConversationsDetails': {
		input: {
			body: InputConversationQuery;
		};
		output: OutputAnalyticsConversationQueryResponse | null;
	};
	'analytics.queryConversationsAggregates': {
		input: {
			body: InputConversationAggregationQuery;
		};
		output: OutputConversationAggregateQueryResponse | null;
	};
	'analytics.queryQueuesObservations': {
		input: {
			body: InputQueueObservationQuery;
		};
		output: OutputQueueObservationQueryResponse | null;
	};
	'analytics.queryUsersObservations': {
		input: {
			body: InputUserObservationQuery;
		};
		output: OutputUserObservationQueryResponse | null;
	};
	'analytics.queryUsersDetails': {
		input: {
			body: InputUserDetailsQuery;
		};
		output: OutputAnalyticsUserDetailsQueryResponse | null;
	};
	'analytics.queryUsersAggregates': {
		input: {
			body: InputUserAggregationQuery;
		};
		output: OutputUserAggregateQueryResponse | null;
	};
	'analytics.queryConversationsDetailsJobs': {
		input: {
			body: InputAsyncConversationQuery;
		};
		output: OutputAsyncQueryResponse | null;
	};
	'recording.listConversationRecordings': {
		input: {
			conversationId: string;
			maxWaitMs?: number;
			formatId?:
				| 'WAV'
				| 'WEBM'
				| 'WAV_ULAW'
				| 'OGG_VORBIS'
				| 'OGG_OPUS'
				| 'MP3'
				| 'NONE';
			mediaFormats?: Array<string>;
			locale?: string;
			includePauseAnnotationsForScreenRecordings?: boolean;
		};
		output: Array<OutputRecording> | { status: 'pending' };
	};
	'recording.getConversationRecording': {
		input: {
			conversationId: string;
			recordingId: string;
			formatId?:
				| 'WAV'
				| 'WEBM'
				| 'WAV_ULAW'
				| 'OGG_VORBIS'
				| 'OGG_OPUS'
				| 'MP3'
				| 'NONE';
			emailFormatId?: 'EML' | 'NONE';
			chatFormatId?: 'ZIP' | 'NONE';
			messageFormatId?: 'ZIP' | 'NONE';
			download?: boolean;
			fileName?: string;
			locale?: string;
			mediaFormats?: Array<string>;
		};
		output: OutputRecording;
	};
	'recording.listConversationRecordingAnnotations': {
		input: {
			conversationId: string;
			recordingId: string;
		};
		output: Array<OutputAnnotation>;
	};
	'messages.get': {
		input: {
			conversationId: string;
		};
		output: OutputMessageConversation;
	};
	'messages.getMessage': {
		input: {
			conversationId: string;
			messageId: string;
		};
		output: OutputMessageData;
	};
	'messages.list': {
		input: Record<string, never>;
		output: OutputMessageConversationEntityListing;
	};
	'messages.create': {
		input: {
			body: InputCreateOutboundMessagingConversationRequest;
		};
		output: OutputCreateOutboundMessagingConversationResponse | null;
	};
	'messages.updateParticipant': {
		input: {
			conversationId: string;
			participantId: string;
			body?: InputMediaParticipantRequest;
		};
		output: null;
	};
	'groups.list': {
		input: {
			pageSize?: number;
			pageNumber?: number;
			id?: Array<string>;
			jabberId?: Array<string>;
			sortOrder?: 'ascending' | 'descending';
		};
		output: OutputGroupEntityListing;
	};
	'groups.get': {
		input: {
			groupId: string;
		};
		output: OutputGroup;
	};
	'groups.listMembers': {
		input: {
			groupId: string;
			pageSize?: number;
			pageNumber?: number;
			sortOrder?: 'ascending' | 'descending';
			expand?: Array<
				| 'routingStatus'
				| 'presence'
				| 'integrationPresence'
				| 'conversationSummary'
				| 'outOfOffice'
				| 'geolocation'
				| 'station'
				| 'authorization'
				| 'lasttokenissued'
				| 'authorization.unusedRoles'
				| 'team'
				| 'workPlanBidRanks'
				| 'externalContactsSettings'
				| 'groups'
				| 'customAttributes'
				| 'profileSkills'
				| 'certifications'
				| 'locations'
				| 'skills'
				| 'languages'
				| 'languagePreference'
				| 'employerInfo'
				| 'biography'
				| 'dateLastLogin'
				| 'dateWelcomeSent'
			>;
		};
		output: OutputUserEntityListing;
	};
	'groups.create': {
		input: {
			body: InputGroupCreate;
		};
		output: OutputGroup | null;
	};
	'groups.search': {
		input: {
			body: InputGroupSearchRequest;
		};
		output: OutputGroupsSearchResponse | null;
	};
	'downloads.get': {
		input: {
			downloadId: string;
			contentDisposition?: string;
			issueRedirect?: boolean;
			redirectToAuth?: boolean;
		};
		output: OutputUrlResponse;
	};
};
