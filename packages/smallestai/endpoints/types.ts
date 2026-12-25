import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** Ids of Smallest AI. */
const hex = z
	.string()
	.regex(
		/^[a-f0-9]{24}$/,
		'Give the id of 24 letters and digits, as the list operations show it',
	);
/** Phone numbers have to match exactly, so nothing else is let through. */
const phone = z
	.string()
	.regex(
		/^\+[1-9][0-9]{6,14}$/,
		'Write the number with + and the country code, without spaces',
	);
const callId = z
	.string()
	.regex(
		/^CALL-[0-9]{13}-[a-fA-F0-9]{6}$/,
		'Give the callId, such as CALL-1778226705739-7e4c17',
	);

const vagentDtoLanguageSwitchingReply = z.looseObject({
	isEnabled: flag.nullish(),
	minWordsForDetection: count.nullish(),
	strongSignalThreshold: count.nullish(),
	weakSignalThreshold: count.nullish(),
	minConsecutiveForWeakThresholdSwitch: count.nullish(),
});
const vagentDtoLanguageReply = z.looseObject({
	default: text.nullish(),
	switching: vagentDtoLanguageSwitchingReply.nullish(),
	supported: z.array(text).nullish(),
});
const vagentDtoSynthesizerVoiceConfigReply = z.looseObject({
	model: text.nullish(),
	voiceId: text.nullish(),
	gender: text.nullish(),
});
const vagentDtoSynthesizerReply = z.looseObject({
	voiceConfig: vagentDtoSynthesizerVoiceConfigReply.nullish(),
	speed: count.nullish(),
	consistency: count.nullish(),
	similarity: count.nullish(),
	enhancement: count.nullish(),
	sampleRate: count.nullish(),
});
const vagentDtoPreCallApiResponseVariablesItemsReply = z.looseObject({
	variableName: text.nullish(),
	jsonPath: text.nullish(),
});
const vagentDtoPreCallApiReply = z.looseObject({
	isEnabled: flag.nullish(),
	url: text.nullish(),
	method: text.nullish(),
	headers: z.record(z.string(), id).nullish(),
	body: map.nullish(),
	timeout: count.nullish(),
	queryParams: map.nullish(),
	responseVariables: z
		.array(vagentDtoPreCallApiResponseVariablesItemsReply)
		.nullish(),
});
const vvoicemailMessageLimitTotalReply = z.looseObject({
	max: count.nullish(),
	resetAfterDays: count.nullish(),
});
const vvoicemailMessageLimitReply = z.looseObject({
	perDay: count.nullish(),
	perWeek: count.nullish(),
	total: vvoicemailMessageLimitTotalReply.nullish(),
});
const vagentDtoVoiceMailDetectionConfigReply = z.looseObject({
	enabled: flag.nullish(),
	endText: text.nullish(),
	waitForBeep: flag.nullish(),
	screenerHold: flag.nullish(),
	messageLimit: vvoicemailMessageLimitReply.nullish(),
});
const vagentDtoSmartTurnConfigReply = z.looseObject({
	isEnabled: flag.nullish(),
	waitTimeInSecs: count.nullish(),
});
const vagentDtoVoiceDetectionConfigReply = z.looseObject({
	confidence: count.nullish(),
	minVolume: count.nullish(),
	triggerTimeInSecs: count.nullish(),
	releaseTimeInSecs: count.nullish(),
});
const vagentDtoDenoisingConfigReply = z.looseObject({
	isEnabled: flag.nullish(),
});
const vagentDtoRedactionConfigReply = z.looseObject({
	isEnabled: flag.nullish(),
});
const vagentDtoPronunciationDictsItemsReply = z.looseObject({
	word: text.nullish(),
	pronunciation: text.nullish(),
});
const vagentDtoLlmIdleTimeoutConfigReply = z.looseObject({
	chatTimeoutTimeInSecs: count.nullish(),
	webcallTimeoutTimeInSecs: count.nullish(),
	telephonyTimeoutTimeInSecs: count.nullish(),
	maxRetries: count.nullish(),
});
const vagentDtoSessionTimeoutConfigReply = z.looseObject({
	timeoutTimeInSecs: count.nullish(),
});
const vagentDtoTimezoneReply = z.looseObject({
	label: text.nullish(),
	offset: count.nullish(),
});
const vdispositionMetricReply = z.looseObject({
	identifier: text.nullish(),
	dispositionMetricPrompt: text.nullish(),
	dispositionMetricType: text.nullish(),
	choices: z.array(text).nullish(),
	allowMultiple: flag.nullish(),
});
const vpostCallAnalyticsConfigSuccessMetricsItemsReply = z.looseObject({
	identifier: text.nullish(),
	successMetricPrompt: text.nullish(),
	successMetricType: text.nullish(),
});
const vpostCallAnalyticsConfigReply = z.looseObject({
	dispositionMetrics: z.array(vdispositionMetricReply).nullish(),
	successMetrics: z
		.array(vpostCallAnalyticsConfigSuccessMetricsItemsReply)
		.nullish(),
	summaryPrompt: text.nullish(),
	useInternalAnalyticsModel: flag.nullish(),
	useReasoningModel: flag.nullish(),
});
const vagentDtoWidgetConfigReply = z.looseObject({
	position: text.nullish(),
	size: text.nullish(),
	mode: text.nullish(),
	theme: text.nullish(),
	baseColor: text.nullish(),
	accentColor: text.nullish(),
	agentBubbleColor: text.nullish(),
	textOnAccentColor: text.nullish(),
	secondaryTextColor: text.nullish(),
	primaryTextColor: text.nullish(),
	startButtonText: text.nullish(),
	endButtonText: text.nullish(),
	ctaName: text.nullish(),
	widgetName: text.nullish(),
	avatarUrl: text.nullish(),
	chatPlaceholder: text.nullish(),
	consentRequired: flag.nullish(),
	consentTitle: text.nullish(),
	consentContent: text.nullish(),
	assistantId: text.nullish(),
	allowlist: z.array(text).nullish(),
});
const vtoolTransferOptionPrivateHandoffOptionReply = z.looseObject({
	type: text.nullish(),
	prompt: text.nullish(),
});
const vtoolTransferOptionPublicHandoffOptionReply = z.looseObject({
	type: text.nullish(),
	prompt: text.nullish(),
});
const vtoolTransferOptionReply = z.looseObject({
	type: text.nullish(),
	privateHandoffOption: vtoolTransferOptionPrivateHandoffOptionReply.nullish(),
	publicHandoffOption: vtoolTransferOptionPublicHandoffOptionReply.nullish(),
});
const vtoolHeadersArrayItemsReply = z.looseObject({
	key: text.nullish(),
	value: text.nullish(),
});
const vtoolQueryParamsItemsReply = z.looseObject({
	key: text.nullish(),
	value: text.nullish(),
});
const vtoolLlmParametersItemsReply = z.looseObject({
	name: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	values: z.array(text).nullish(),
	required: flag.nullish(),
});
const vtoolResponseVariablesItemsReply = z.looseObject({
	variableName: text.nullish(),
	jsonPath: text.nullish(),
});
const vtoolAuthReply = z.looseObject({
	type: text.nullish(),
	token: text.nullish(),
	name: text.nullish(),
	location: text.nullish(),
	value: text.nullish(),
	username: text.nullish(),
	password: text.nullish(),
});
const vtoolVariablesExtractionSchemaItemsReply = z.looseObject({
	name: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	values: z.array(text).nullish(),
});
const vtoolReply = z.looseObject({
	type: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	enabled: flag.nullish(),
	transferNumber: text.nullish(),
	transferOption: vtoolTransferOptionReply.nullish(),
	onHoldMusic: text.nullish(),
	transferOnlyIfHuman: flag.nullish(),
	detectionTimeout: count.nullish(),
	url: text.nullish(),
	method: text.nullish(),
	timeout: count.nullish(),
	headers: z.record(z.string(), id).nullish(),
	headersArray: z.array(vtoolHeadersArrayItemsReply).nullish(),
	queryParams: z.array(vtoolQueryParamsItemsReply).nullish(),
	requestBody: text.nullish(),
	llmParameters: z.array(vtoolLlmParametersItemsReply).nullish(),
	timeoutMs: count.nullish(),
	expectsResponse: flag.nullish(),
	responseVariables: z.array(vtoolResponseVariablesItemsReply).nullish(),
	auth: vtoolAuthReply.nullish(),
	variablesExtractionSchema: z
		.array(vtoolVariablesExtractionSchemaItemsReply)
		.nullish(),
	knowledgeBaseId: text.nullish(),
	fillerPhrases: z.array(text).nullish(),
});
const vagentDtoResolvedConfigReply = z.looseObject({
	prompt: text.nullish(),
	tools: z.array(vtoolReply).nullish(),
	postCallAnalyticsConfig: vpostCallAnalyticsConfigReply.nullish(),
	callDispositionConfig: text.nullish(),
	modelName: text.nullish(),
	transcriberType: text.nullish(),
	defaultLanguage: text.nullish(),
	supportedLanguages: z.array(text).nullish(),
	languageSwitching: map.nullish(),
	firstMessage: text.nullish(),
	globalPrompt: text.nullish(),
	preCallAPI: map.nullish(),
	workflowGraph: map.nullish(),
	muteUserUntilFirstBotResponse: flag.nullish(),
	allowInterruptions: flag.nullish(),
	voiceDetectionConfig: map.nullish(),
	smartTurnConfig: map.nullish(),
	backgroundSound: text.nullish(),
	denoisingConfig: map.nullish(),
	redactionConfig: map.nullish(),
	llmIdleTimeoutConfig: map.nullish(),
	sessionTimeoutConfig: map.nullish(),
});
const vagentDtoVersionedWorkflowReply = z.looseObject({
	prompt: text.nullish(),
	tools: z.array(vtoolReply).nullish(),
	workflowGraph: map.nullish(),
});
const vagentReply = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	backgroundSound: text.nullish(),
	organization: text.nullish(),
	workflowId: text.nullish(),
	workflowType: text.nullish(),
	createdBy: text.nullish(),
	globalKnowledgeBaseId: text.nullish(),
	language: vagentDtoLanguageReply.nullish(),
	synthesizer: vagentDtoSynthesizerReply.nullish(),
	slmModel: text.nullish(),
	defaultVariables: map.nullish(),
	preCallAPI: vagentDtoPreCallApiReply.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	avatarUrl: text.nullish(),
	firstMessage: text.nullish(),
	allowInterruptions: flag.nullish(),
	waitForUserToSpeakFirst: flag.nullish(),
	totalCalls: count.nullish(),
	transcriberType: text.nullish(),
	globalPrompt: text.nullish(),
	archived: flag.nullish(),
	archivedAt: text.nullish(),
	activeVersionId: text.nullish(),
	versionId: text.nullish(),
	allowInboundCall: flag.nullish(),
	phoneNumber: z.array(text).nullish(),
	visibleToEveryone: flag.nullish(),
	speechFormatting: flag.nullish(),
	muteUserUntilFirstBotResponse: flag.nullish(),
	interruptionBackoffTimer: count.nullish(),
	enableStyleGuide: flag.nullish(),
	callDispositionConfig: text.nullish(),
	voiceMailDetectionConfig: vagentDtoVoiceMailDetectionConfigReply.nullish(),
	smartTurnConfig: vagentDtoSmartTurnConfigReply.nullish(),
	voiceDetectionConfig: vagentDtoVoiceDetectionConfigReply.nullish(),
	denoisingConfig: vagentDtoDenoisingConfigReply.nullish(),
	redactionConfig: vagentDtoRedactionConfigReply.nullish(),
	pronunciationDicts: z.array(vagentDtoPronunciationDictsItemsReply).nullish(),
	llmIdleTimeoutConfig: vagentDtoLlmIdleTimeoutConfigReply.nullish(),
	sessionTimeoutConfig: vagentDtoSessionTimeoutConfigReply.nullish(),
	timezone: vagentDtoTimezoneReply.nullish(),
	postCallAnalyticsConfig: vpostCallAnalyticsConfigReply.nullish(),
	widgetConfig: vagentDtoWidgetConfigReply.nullish(),
	_resolvedConfig: vagentDtoResolvedConfigReply.nullish(),
	_configSource: text.nullish(),
	_versionedWorkflow: vagentDtoVersionedWorkflowReply.nullish(),
});
const vagentGetResponsesContentApplicationJsonSchemaDataReply = z.looseObject({
	agents: z.array(vagentReply).nullish(),
	total: count.nullish(),
});
const vagentsListAgentsResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vagentGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vagentsCreateAgentResponse201Reply = z.looseObject({
	status: flag.nullish(),
	data: text.nullish(),
});
const vagentIdDuplicatePostResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({ _id: text.nullish() });
const vagentsDuplicateAgentResponse201Reply = z.looseObject({
	status: flag.nullish(),
	data: vagentIdDuplicatePostResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vagentsGetAgentResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vagentReply.nullish(),
});
const vagentsUpdateAgentResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: text.nullish(),
});
const vagentIdArchiveDeleteResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({ message: text.nullish() });
const vagentsArchiveAgentResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vagentIdArchiveDeleteResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vbranchReply = z.looseObject({
	_id: text.nullish(),
	agent: text.nullish(),
	name: text.nullish(),
	isDefault: flag.nullish(),
	sourceBranchId: text.nullish(),
	sourceRevisionId: text.nullish(),
	headRevisionId: text.nullish(),
	openDraftId: text.nullish(),
	status: text.nullish(),
	createdBy: text.nullish(),
	updatedBy: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const vbranchSummaryReply = z.looseObject({
	branch: vbranchReply.nullish(),
	isLive: flag.nullish(),
	hasOpenDraft: flag.nullish(),
	revisionsCount: count.nullish(),
	headRevisionNumber: count.nullish(),
});
const vagentIdBranchesGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({ branches: z.array(vbranchSummaryReply).nullish() });
const vagentVersioningBranchesListResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vagentIdBranchesGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vagentVersioningBranchesCreateBranchResponse201Reply = z.looseObject({
	status: flag.nullish(),
	data: vbranchReply.nullish(),
});
const vagentVersioningBranchesGetResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vbranchSummaryReply.nullish(),
});
const vagentVersioningBranchesRenameResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vbranchReply.nullish(),
});
const vagentIdBranchesBranchIdArchivePostResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({ archived: flag.nullish() });
const vagentVersioningBranchesArchiveResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vagentIdBranchesBranchIdArchivePostResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vagentVersioningBranchesMakeLiveResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vbranchSummaryReply.nullish(),
});
const vversionBlocksReply = z.looseObject({
	workflow_prompt: text.nullish(),
	workflow_tools: text.nullish(),
	workflow_graph: text.nullish(),
	llm: text.nullish(),
	voice: text.nullish(),
	language: text.nullish(),
	call_handling: text.nullish(),
	detection: text.nullish(),
	analytics: text.nullish(),
	timeouts: text.nullish(),
	audio: text.nullish(),
	privacy: text.nullish(),
	widget: text.nullish(),
	playbooks: text.nullish(),
});
const vrevisionSecurityCheckReply = z.looseObject({
	status: text.nullish(),
	reason: text.nullish(),
	triggeredAt: text.nullish(),
	completedAt: text.nullish(),
});
const vrevisionPendingPublishReply = z.looseObject({
	state: text.nullish(),
	startedBy: text.nullish(),
	startedAt: text.nullish(),
});
const vpromptScoreDimensionsItemsReply = z.looseObject({
	tier: count.nullish(),
	level: text.nullish(),
	evidence_span: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
});
const vpromptScoreReply = z.looseObject({
	overall_score: count.nullish(),
	overall_grade: text.nullish(),
	band: text.nullish(),
	estimated_ttft_overhead_ms: count.nullish(),
	scoredAt: text.nullish(),
	dimensions: z.array(vpromptScoreDimensionsItemsReply).nullish(),
});
const vrevisionReply = z.looseObject({
	_id: text.nullish(),
	agent: text.nullish(),
	status: text.nullish(),
	branch: text.nullish(),
	revisionNumber: count.nullish(),
	versionNumber: count.nullish(),
	label: text.nullish(),
	description: text.nullish(),
	isPinned: flag.nullish(),
	publishedBy: text.nullish(),
	publishedAt: text.nullish(),
	publishedByName: text.nullish(),
	restoredFromLabel: text.nullish(),
	draftId: text.nullish(),
	draftName: text.nullish(),
	draftRevision: count.nullish(),
	sourceVersionId: text.nullish(),
	blocks: vversionBlocksReply.nullish(),
	workflowType: text.nullish(),
	parentVersion: text.nullish(),
	isActive: flag.nullish(),
	activatedBy: text.nullish(),
	activatedAt: text.nullish(),
	securityCheck: vrevisionSecurityCheckReply.nullish(),
	pendingPublish: vrevisionPendingPublishReply.nullish(),
	restoredFromRevisionId: text.nullish(),
	sourceDraftId: text.nullish(),
	promptScore: vpromptScoreReply.nullish(),
	promptScoreStale: flag.nullish(),
	createdBy: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const vdraftDetailEditHistoryItemsReply = z.looseObject({
	revision: vrevisionReply.nullish(),
	changedSections: z.array(text).nullish(),
	editorName: text.nullish(),
});
const vdraftDetailReply = z.looseObject({
	latest: vrevisionReply.nullish(),
	editCount: count.nullish(),
	editHistory: z.array(vdraftDetailEditHistoryItemsReply).nullish(),
});
const vagentVersioningBranchesGetDraftResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vdraftDetailReply.nullish(),
});
const vagentVersioningBranchesUpdateDraftResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vrevisionReply.nullish(),
});
const vagentIdBranchesBranchIdDraftDeleteResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({ discarded: flag.nullish() });
const vagentVersioningBranchesDiscardDraftResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vagentIdBranchesBranchIdDraftDeleteResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vpublishResultReply = z.looseObject({
	state: text.nullish(),
	revision: vrevisionReply.nullish(),
});
const vagentVersioningBranchesPublishDraftResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vpublishResultReply.nullish(),
});
const vagentIdBranchesBranchIdDraftPublishCancelPostResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({ cancelled: flag.nullish() });
const vagentVersioningBranchesCancelPublishResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vagentIdBranchesBranchIdDraftPublishCancelPostResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vtestCallResultReply = z.looseObject({
	conversationId: text.nullish(),
	callId: text.nullish(),
	token: text.nullish(),
	roomName: text.nullish(),
	host: text.nullish(),
});
const vagentVersioningBranchesTestCallResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vtestCallResultReply.nullish(),
});
const vagentIdBranchesBranchIdRevisionsGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		revisions: z.array(vrevisionReply).nullish(),
		total: count.nullish(),
	});
const vagentVersioningRevisionsListResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vagentIdBranchesBranchIdRevisionsGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vagentIdBranchesBranchIdRevisionsRevisionIdGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		revision: vrevisionReply.nullish(),
		resolvedConfig: z.record(z.string(), open).nullish(),
	});
const vagentVersioningRevisionsGetResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vagentIdBranchesBranchIdRevisionsRevisionIdGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vagentVersioningRevisionsRestoreResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vpublishResultReply.nullish(),
});
const vdiffChangeReply = z.looseObject({
	path: text.nullish(),
	oldValue: open.nullish(),
	newValue: open.nullish(),
});
const vdiffSectionReply = z.looseObject({
	section: text.nullish(),
	changes: z.array(vdiffChangeReply).nullish(),
});
const vdiffResultReply = z.looseObject({
	unchangedSections: z.array(text).nullish(),
	diffs: z.array(vdiffSectionReply).nullish(),
});
const vagentVersioningRevisionsDiffResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vdiffResultReply.nullish(),
});
const vagentTemplateGetResponsesContentApplicationJsonSchemaDataItemsSinglePromptConfigToolsItemsReply =
	z.looseObject({
		type: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		input_schema: map.nullish(),
	});
const vagentTemplateGetResponsesContentApplicationJsonSchemaDataItemsSinglePromptConfigReply =
	z.looseObject({
		_id: text.nullish(),
		prompt: text.nullish(),
		tools: z
			.array(
				vagentTemplateGetResponsesContentApplicationJsonSchemaDataItemsSinglePromptConfigToolsItemsReply,
			)
			.nullish(),
	});
const vagentTemplateGetResponsesContentApplicationJsonSchemaDataItemsReply =
	z.looseObject({
		_id: text.nullish(),
		id: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		avatarUrl: text.nullish(),
		referenceUrl: text.nullish(),
		industry: text.nullish(),
		useCase: text.nullish(),
		callType: text.nullish(),
		workflowType: text.nullish(),
		region: text.nullish(),
		trending: flag.nullish(),
		updatedAt: text.nullish(),
		defaultLanguage: text.nullish(),
		singlePromptConfig:
			vagentTemplateGetResponsesContentApplicationJsonSchemaDataItemsSinglePromptConfigReply.nullish(),
	});
const vagentTemplatesCreateAgentFromTemplateResponse201Reply = z.looseObject({
	status: flag.nullish(),
	data: text.nullish(),
});
const vconversationGetResponsesContentApplicationJsonSchemaDataLogsItemsAgentDispositionConfigItemsReply =
	z.looseObject({ identifier: text.nullish(), type: text.nullish() });
const vconversationGetResponsesContentApplicationJsonSchemaDataLogsItemsPostCallAnalyticsDispositionMetricsItemsReply =
	z.looseObject({
		identifier: text.nullish(),
		value: z.union([text, count, flag, z.array(text)]).nullish(),
		confidence: count.nullish(),
	});
const vconversationGetResponsesContentApplicationJsonSchemaDataLogsItemsPostCallAnalyticsReply =
	z.looseObject({
		summary: text.nullish(),
		dispositionMetrics: z
			.array(
				vconversationGetResponsesContentApplicationJsonSchemaDataLogsItemsPostCallAnalyticsDispositionMetricsItemsReply,
			)
			.nullish(),
	});
const vconversationGetResponsesContentApplicationJsonSchemaDataLogsItemsTurnLatencyMetricsTransitionsItemsReply =
	z.looseObject({
		turn: count.nullish(),
		user_end: count.nullish(),
		bot_start: count.nullish(),
		latency: count.nullish(),
	});
const vconversationGetResponsesContentApplicationJsonSchemaDataLogsItemsTurnLatencyMetricsReply =
	z.looseObject({
		avgLatency: count.nullish(),
		medianLatency: count.nullish(),
		minLatency: count.nullish(),
		maxLatency: count.nullish(),
		turns: count.nullish(),
		latencies: z.array(count).nullish(),
		transitions: z
			.array(
				vconversationGetResponsesContentApplicationJsonSchemaDataLogsItemsTurnLatencyMetricsTransitionsItemsReply,
			)
			.nullish(),
		processedAt: text.nullish(),
	});
const vconversationGetResponsesContentApplicationJsonSchemaDataLogsItemsReply =
	z.looseObject({
		_id: text.nullish(),
		callId: text.nullish(),
		status: text.nullish(),
		duration: count.nullish(),
		from: text.nullish(),
		to: text.nullish(),
		type: text.nullish(),
		agentId: text.nullish(),
		recordingUrl: text.nullish(),
		recordingDualUrl: text.nullish(),
		disconnectionReason: text.nullish(),
		voicemailLimitReached: flag.nullish(),
		retryCount: count.nullish(),
		createdAt: text.nullish(),
		dispositionMetrics: z
			.record(z.string(), z.union([id, flag, z.array(id)]))
			.nullish(),
		agentDispositionConfig: z
			.array(
				vconversationGetResponsesContentApplicationJsonSchemaDataLogsItemsAgentDispositionConfigItemsReply,
			)
			.nullish(),
		callFailureReason: text.nullish(),
		callCost: count.nullish(),
		versionId: text.nullish(),
		versionNumber: count.nullish(),
		isTest: flag.nullish(),
		retryCallId: text.nullish(),
		retryAttemptNumber: count.nullish(),
		postCallAnalytics:
			vconversationGetResponsesContentApplicationJsonSchemaDataLogsItemsPostCallAnalyticsReply.nullish(),
		turnLatencyMetrics:
			vconversationGetResponsesContentApplicationJsonSchemaDataLogsItemsTurnLatencyMetricsReply.nullish(),
	});
const vconversationGetResponsesContentApplicationJsonSchemaDataPaginationReply =
	z.looseObject({
		total: count.nullish(),
		page: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		totalPages: count.nullish(),
	});
const vconversationGetResponsesContentApplicationJsonSchemaDataDispositionMetricsConfigItemsReply =
	z.looseObject({ identifier: text.nullish(), type: text.nullish() });
const vconversationGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		logs: z
			.array(
				vconversationGetResponsesContentApplicationJsonSchemaDataLogsItemsReply,
			)
			.nullish(),
		pagination:
			vconversationGetResponsesContentApplicationJsonSchemaDataPaginationReply.nullish(),
		dispositionMetricsConfig: z
			.array(
				vconversationGetResponsesContentApplicationJsonSchemaDataDispositionMetricsConfigItemsReply,
			)
			.nullish(),
	});
const vcallsListResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vconversationGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vconversationSearchPostResponsesContentApplicationJsonSchemaDataLogsItemsPostCallAnalyticsDispositionMetricsItemsReply =
	z.looseObject({
		identifier: text.nullish(),
		value: z.union([text, count, flag, z.array(text)]).nullish(),
		confidence: count.nullish(),
	});
const vconversationSearchPostResponsesContentApplicationJsonSchemaDataLogsItemsPostCallAnalyticsReply =
	z.looseObject({
		summary: text.nullish(),
		dispositionMetrics: z
			.array(
				vconversationSearchPostResponsesContentApplicationJsonSchemaDataLogsItemsPostCallAnalyticsDispositionMetricsItemsReply,
			)
			.nullish(),
	});
const vconversationSearchPostResponsesContentApplicationJsonSchemaDataLogsItemsTurnLatencyMetricsTransitionsItemsReply =
	z.looseObject({
		turn: count.nullish(),
		user_end: count.nullish(),
		bot_start: count.nullish(),
		latency: count.nullish(),
	});
const vconversationSearchPostResponsesContentApplicationJsonSchemaDataLogsItemsTurnLatencyMetricsReply =
	z.looseObject({
		avgLatency: count.nullish(),
		medianLatency: count.nullish(),
		minLatency: count.nullish(),
		maxLatency: count.nullish(),
		turns: count.nullish(),
		latencies: z.array(count).nullish(),
		transitions: z
			.array(
				vconversationSearchPostResponsesContentApplicationJsonSchemaDataLogsItemsTurnLatencyMetricsTransitionsItemsReply,
			)
			.nullish(),
		processedAt: text.nullish(),
	});
const vconversationSearchPostResponsesContentApplicationJsonSchemaDataLogsItemsReply =
	z.looseObject({
		_id: text.nullish(),
		callId: text.nullish(),
		status: text.nullish(),
		duration: count.nullish(),
		from: text.nullish(),
		to: text.nullish(),
		type: text.nullish(),
		agentId: text.nullish(),
		recordingUrl: text.nullish(),
		recordingDualUrl: text.nullish(),
		disconnectionReason: text.nullish(),
		voicemailLimitReached: flag.nullish(),
		retryCount: count.nullish(),
		createdAt: text.nullish(),
		callFailureReason: text.nullish(),
		callCost: count.nullish(),
		versionId: text.nullish(),
		isTest: flag.nullish(),
		retryCallId: text.nullish(),
		retryAttemptNumber: count.nullish(),
		postCallAnalytics:
			vconversationSearchPostResponsesContentApplicationJsonSchemaDataLogsItemsPostCallAnalyticsReply.nullish(),
		turnLatencyMetrics:
			vconversationSearchPostResponsesContentApplicationJsonSchemaDataLogsItemsTurnLatencyMetricsReply.nullish(),
	});
const vconversationSearchPostResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		logs: z
			.array(
				vconversationSearchPostResponsesContentApplicationJsonSchemaDataLogsItemsReply,
			)
			.nullish(),
		total: count.nullish(),
		requestedCount: count.nullish(),
	});
const vcallsSearchResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vconversationSearchPostResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vconversationIdGetResponsesContentApplicationJsonSchemaDataTranscriptItemsReply =
	z.looseObject({
		role: text.nullish(),
		content: text.nullish(),
		timestamp: text.nullish(),
	});
const vconversationIdGetResponsesContentApplicationJsonSchemaDataPostCallAnalyticsDispositionMetricsItemsReply =
	z.looseObject({
		identifier: text.nullish(),
		value: z.union([text, count, flag, z.array(text)]).nullish(),
		confidence: count.nullish(),
	});
const vconversationIdGetResponsesContentApplicationJsonSchemaDataPostCallAnalyticsReply =
	z.looseObject({
		summary: text.nullish(),
		dispositionMetrics: z
			.array(
				vconversationIdGetResponsesContentApplicationJsonSchemaDataPostCallAnalyticsDispositionMetricsItemsReply,
			)
			.nullish(),
	});
const vconversationIdGetResponsesContentApplicationJsonSchemaDataTurnLatencyMetricsTransitionsItemsReply =
	z.looseObject({
		turn: count.nullish(),
		user_end: count.nullish(),
		bot_start: count.nullish(),
		latency: count.nullish(),
	});
const vconversationIdGetResponsesContentApplicationJsonSchemaDataTurnLatencyMetricsReply =
	z.looseObject({
		turns: count.nullish(),
		avgLatency: count.nullish(),
		medianLatency: count.nullish(),
		minLatency: count.nullish(),
		maxLatency: count.nullish(),
		latencies: z.array(count).nullish(),
		transitions: z
			.array(
				vconversationIdGetResponsesContentApplicationJsonSchemaDataTurnLatencyMetricsTransitionsItemsReply,
			)
			.nullish(),
		processedAt: text.nullish(),
	});
const vconversationIdGetResponsesContentApplicationJsonSchemaDataUsageReply =
	z.looseObject({
		promptTokens: count.nullish(),
		completionTokens: count.nullish(),
		cachedTokens: count.nullish(),
		cacheCreationTokens: count.nullish(),
		llmCalls: count.nullish(),
		cacheHitPct: count.nullish(),
	});
const vconversationIdGetResponsesContentApplicationJsonSchemaDataTurnsItemsTokensReply =
	z.looseObject({
		prompt: count.nullish(),
		completion: count.nullish(),
		cached: count.nullish(),
	});
const vconversationIdGetResponsesContentApplicationJsonSchemaDataTurnsItemsReply =
	z.looseObject({
		turnIndex: count.nullish(),
		ttfbMs: count.nullish(),
		llmGenerationMs: count.nullish(),
		turnMs: count.nullish(),
		llmCalls: count.nullish(),
		tokens:
			vconversationIdGetResponsesContentApplicationJsonSchemaDataTurnsItemsTokensReply.nullish(),
	});
const vconversationIdGetResponsesContentApplicationJsonSchemaDataToolCallsItemsReply =
	z.looseObject({
		name: text.nullish(),
		toolCallId: text.nullish(),
		timestamp: text.nullish(),
		type: text.nullish(),
		method: text.nullish(),
		url: text.nullish(),
		executionMs: count.nullish(),
		contextTokens: count.nullish(),
		groupContextTokens: count.nullish(),
		tokenGroupId: text.nullish(),
		arguments: open.nullish(),
		response: open.nullish(),
	});
const vconversationIdGetResponsesContentApplicationJsonSchemaDataVoiceConfigUsedReply =
	z.looseObject({
		model: text.nullish(),
		voiceId: text.nullish(),
		gender: text.nullish(),
	});
const vconversationIdGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		_id: text.nullish(),
		callId: text.nullish(),
		agent: vagentReply.nullish(),
		status: text.nullish(),
		duration: count.nullish(),
		recordingUrl: text.nullish(),
		recordingDualUrl: text.nullish(),
		callStartTimestamp: text.nullish(),
		from: text.nullish(),
		to: text.nullish(),
		type: text.nullish(),
		transcript: z
			.array(
				vconversationIdGetResponsesContentApplicationJsonSchemaDataTranscriptItemsReply,
			)
			.nullish(),
		variables: z.record(z.string(), open).nullish(),
		events: z.array(z.record(z.string(), open)).nullish(),
		callCost: count.nullish(),
		callFailureReason: text.nullish(),
		retryCallId: text.nullish(),
		voicemailLimitReached: flag.nullish(),
		postCallAnalytics:
			vconversationIdGetResponsesContentApplicationJsonSchemaDataPostCallAnalyticsReply.nullish(),
		turnLatencyMetrics:
			vconversationIdGetResponsesContentApplicationJsonSchemaDataTurnLatencyMetricsReply.nullish(),
		usage:
			vconversationIdGetResponsesContentApplicationJsonSchemaDataUsageReply.nullish(),
		turns: z
			.array(
				vconversationIdGetResponsesContentApplicationJsonSchemaDataTurnsItemsReply,
			)
			.nullish(),
		toolCalls: z
			.array(
				vconversationIdGetResponsesContentApplicationJsonSchemaDataToolCallsItemsReply,
			)
			.nullish(),
		voiceConfigUsed:
			vconversationIdGetResponsesContentApplicationJsonSchemaDataVoiceConfigUsedReply.nullish(),
		slmModelUsed: text.nullish(),
	});
const vcallsGetResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vconversationIdGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vconversationOutboundPostResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({ conversationId: text.nullish() });
const vcallsStartOutboundCallResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vconversationOutboundPostResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vrecordingsCallIdGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({ url: text.nullish() });
const vrecordingsGetResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vrecordingsCallIdGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vcampaignGetResponsesContentApplicationJsonSchemaDataCampaignsItemsAgentReply =
	z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		workflowType: text.nullish(),
	});
const vcampaignGetResponsesContentApplicationJsonSchemaDataCampaignsItemsAudienceReply =
	z.looseObject({ _id: text.nullish(), name: text.nullish() });
const vcampaignGetResponsesContentApplicationJsonSchemaDataCampaignsItemsReply =
	z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		organization: text.nullish(),
		agent:
			vcampaignGetResponsesContentApplicationJsonSchemaDataCampaignsItemsAgentReply.nullish(),
		audience:
			vcampaignGetResponsesContentApplicationJsonSchemaDataCampaignsItemsAudienceReply.nullish(),
		createdBy: text.nullish(),
		participantsCount: count.nullish(),
		status: text.nullish(),
		maxRetries: count.nullish(),
		retryDelay: count.nullish(),
		retryAttempts: count.nullish(),
		scheduledAt: text.nullish(),
		pausedAt: text.nullish(),
		cancelledCallsCount: count.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	});
const vcampaignGetResponsesContentApplicationJsonSchemaDataPaginationReply =
	z.looseObject({
		total: count.nullish(),
		page: count.nullish(),
		offset: count.nullish(),
		hasMore: flag.nullish(),
		totalPages: count.nullish(),
	});
const vcampaignGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		campaigns: z
			.array(
				vcampaignGetResponsesContentApplicationJsonSchemaDataCampaignsItemsReply,
			)
			.nullish(),
		pagination:
			vcampaignGetResponsesContentApplicationJsonSchemaDataPaginationReply.nullish(),
		totalCampaignCount: count.nullish(),
	});
const vcampaignsListResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vcampaignGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vcampaignPostResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		organization: text.nullish(),
		agentId: text.nullish(),
		createdBy: text.nullish(),
		audienceId: text.nullish(),
		participantsCount: count.nullish(),
		scheduledAt: text.nullish(),
		maxRetries: count.nullish(),
		retryDelay: count.nullish(),
		retryAttempts: count.nullish(),
		status: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	});
const vcampaignsCreateResponse201Reply = z.looseObject({
	status: flag.nullish(),
	data: vcampaignPostResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vcampaignIdGetResponsesContentApplicationJsonSchemaDataCampaignAgentReply =
	z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		workflowType: text.nullish(),
	});
const vcampaignIdGetResponsesContentApplicationJsonSchemaDataCampaignAudienceReply =
	z.looseObject({ _id: text.nullish(), name: text.nullish() });
const vcampaignIdGetResponsesContentApplicationJsonSchemaDataCampaignReply =
	z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		organization: text.nullish(),
		agent:
			vcampaignIdGetResponsesContentApplicationJsonSchemaDataCampaignAgentReply.nullish(),
		audience:
			vcampaignIdGetResponsesContentApplicationJsonSchemaDataCampaignAudienceReply.nullish(),
		createdBy: text.nullish(),
		participantsCount: count.nullish(),
		status: text.nullish(),
		maxRetries: count.nullish(),
		retryDelay: count.nullish(),
		retryAttempts: count.nullish(),
		scheduledAt: text.nullish(),
		pausedAt: text.nullish(),
		cancelledCallsCount: count.nullish(),
		error: text.nullish(),
		failedAt: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	});
const vcampaignIdGetResponsesContentApplicationJsonSchemaDataEventsItemsReply =
	z.looseObject({
		_id: text.nullish(),
		triggerSource: text.nullish(),
		eventAction: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	});
const vcampaignIdGetResponsesContentApplicationJsonSchemaDataMetricsReply =
	z.looseObject({
		total_participants: count.nullish(),
		contacts_called: count.nullish(),
		contacts_connected: count.nullish(),
	});
const vcampaignIdGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		campaign:
			vcampaignIdGetResponsesContentApplicationJsonSchemaDataCampaignReply.nullish(),
		events: z
			.array(
				vcampaignIdGetResponsesContentApplicationJsonSchemaDataEventsItemsReply,
			)
			.nullish(),
		metrics:
			vcampaignIdGetResponsesContentApplicationJsonSchemaDataMetricsReply.nullish(),
	});
const vcampaignsGetResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vcampaignIdGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vcampaignIdStartPostResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		message: text.nullish(),
		taskId: text.nullish(),
		campaignId: text.nullish(),
	});
const vcampaignsStartOrResumeResponse202Reply = z.looseObject({
	status: flag.nullish(),
	data: vcampaignIdStartPostResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vcampaignIdExportByAudienceMemberGetResponsesContentApplicationJsonSchemaDataItemsReply =
	z.looseObject({
		audienceMemberId: text.nullish(),
		audienceMemberData: z.record(z.string(), open).nullish(),
		phoneNumber: text.nullish(),
		originalCall: map.nullish(),
		retryAttempts: z.array(map).nullish(),
		totalAttempts: count.nullish(),
		finalStatus: text.nullish(),
		totalCallDuration: count.nullish(),
		totalCallCost: count.nullish(),
	});
const vcampaignsExportCampaignResultsByAudienceMemberResponse200Reply =
	z.looseObject({
		campaign: text.nullish(),
		exportedAt: text.nullish(),
		totalAudienceMembers: count.nullish(),
		data: z
			.array(
				vcampaignIdExportByAudienceMemberGetResponsesContentApplicationJsonSchemaDataItemsReply,
			)
			.nullish(),
	});
const vaudienceGetResponsesContentApplicationJsonSchemaDataItemsCampaignsItemsReply =
	z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		status: text.nullish(),
		createdAt: text.nullish(),
	});
const vaudienceGetResponsesContentApplicationJsonSchemaDataItemsReply =
	z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		phoneNumberColumnName: text.nullish(),
		organization: text.nullish(),
		createdBy: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		memberCount: count.nullish(),
		hasCampaigns: flag.nullish(),
		campaigns: z
			.array(
				vaudienceGetResponsesContentApplicationJsonSchemaDataItemsCampaignsItemsReply,
			)
			.nullish(),
	});
const vaudiencePostResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		phoneNumberColumnName: text.nullish(),
		identifierColumnName: text.nullish(),
		organization: text.nullish(),
		createdBy: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	});
const vaudienceCreateAudienceWithCsvUploadResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vaudiencePostResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vaudienceIdGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		phoneNumberColumnName: text.nullish(),
		organization: text.nullish(),
		createdBy: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	});
const vaudienceGetResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vaudienceIdGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vaudienceDeleteAudienceResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: z.array(open).nullish(),
});
const vaudienceIdMembersGetResponsesContentApplicationJsonSchemaDataMembersItemsReply =
	z.looseObject({ _id: text.nullish(), data: map.nullish() });
const vaudienceIdMembersGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		members: z
			.array(
				vaudienceIdMembersGetResponsesContentApplicationJsonSchemaDataMembersItemsReply,
			)
			.nullish(),
		totalCount: count.nullish(),
		totalPages: count.nullish(),
		hasMore: flag.nullish(),
	});
const vaudienceGetAudienceMembersResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vaudienceIdMembersGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vaudienceIdMembersPostResponsesContentApplicationJsonSchemaDataItemsDataReply =
	z.looseObject({ added: count.nullish(), skipped: count.nullish() });
const vaudienceIdMembersPostResponsesContentApplicationJsonSchemaDataItemsReply =
	z.looseObject({
		message: text.nullish(),
		data: vaudienceIdMembersPostResponsesContentApplicationJsonSchemaDataItemsDataReply.nullish(),
	});
const vaudienceAddAudienceMembersResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: z
		.array(
			vaudienceIdMembersPostResponsesContentApplicationJsonSchemaDataItemsReply,
		)
		.nullish(),
});
const vaudienceIdMembersDeleteResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({ deletedCount: count.nullish() });
const vaudienceDeleteAudienceMembersResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vaudienceIdMembersDeleteResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vaudienceIdMembersSearchGetResponsesContentApplicationJsonSchemaDataMembersItemsReply =
	z.looseObject({ _id: text.nullish(), data: map.nullish() });
const vaudienceIdMembersSearchGetResponsesContentApplicationJsonSchemaDataSearchInfoReply =
	z.looseObject({
		searchType: text.nullish(),
		searchTerm: text.nullish(),
		searchFields: z.array(text).nullish(),
		totalResults: count.nullish(),
	});
const vaudienceIdMembersSearchGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		members: z
			.array(
				vaudienceIdMembersSearchGetResponsesContentApplicationJsonSchemaDataMembersItemsReply,
			)
			.nullish(),
		searchInfo:
			vaudienceIdMembersSearchGetResponsesContentApplicationJsonSchemaDataSearchInfoReply.nullish(),
	});
const vaudienceSearchAudienceMembersResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vaudienceIdMembersSearchGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vproductAttributesReply = z.looseObject({
	provider: text.nullish(),
	phoneNumber: text.nullish(),
});
const vproductReply = z.looseObject({
	_id: text.nullish(),
	productType: text.nullish(),
	isActive: flag.nullish(),
	attributes: vproductAttributesReply.nullish(),
	agentId: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const vproductAllNumbersGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		telephonyProducts: z.array(vproductReply).nullish(),
		customProducts: z.array(vproductReply).nullish(),
	});
const vphoneNumbersListAllPhoneNumbersPlatformSipResponse200Reply =
	z.looseObject({
		status: flag.nullish(),
		data: vproductAllNumbersGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
	});
const vproductGetAvailableNumbersGetResponsesContentApplicationJsonSchemaDataItemsReply =
	z.looseObject({
		phoneNumber: text.nullish(),
		countryCode: text.nullish(),
		provider: text.nullish(),
		areaCode: text.nullish(),
	});
const vproductProrationAmountGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		immediateCharge: text.nullish(),
		perNumberRecurringAmount: text.nullish(),
		monthlyRate: text.nullish(),
		prorationAmount: text.nullish(),
		daysRemaining: count.nullish(),
		daysInMonth: count.nullish(),
		proratedValue: text.nullish(),
	});
const vphoneNumbersPreviewProratedRentalCostForRentingAphoneNumberTodayResponse200Reply =
	z.looseObject({
		status: flag.nullish(),
		data: vproductProrationAmountGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
	});
const vproductRentNumberPostResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({ requiresAction: flag.nullish() });
const vphoneNumbersRentResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vproductRentNumberPostResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vproductReleaseNumberPostResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		success: flag.nullish(),
		product: map.nullish(),
		message: text.nullish(),
	});
const vphoneNumbersReleaseResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vproductReleaseNumberPostResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vsipInboundTrunkAgentReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const vsipInboundTrunkReply = z.looseObject({
	_id: text.nullish(),
	livekitTrunkId: text.nullish(),
	name: text.nullish(),
	numbers: z.array(text).nullish(),
	allowedAddresses: z.array(text).nullish(),
	allowedNumbers: z.array(text).nullish(),
	mediaEncryption: text.nullish(),
	krispEnabled: flag.nullish(),
	ringingTimeoutSeconds: count.nullish(),
	authUsername: text.nullish(),
	sipHost: text.nullish(),
	agent: vsipInboundTrunkAgentReply.nullish(),
	isActive: flag.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const vsipOutboundTrunkReply = z.looseObject({
	_id: text.nullish(),
	livekitTrunkId: text.nullish(),
	name: text.nullish(),
	address: text.nullish(),
	transport: text.nullish(),
	numbers: z.array(text).nullish(),
	mediaEncryption: text.nullish(),
	cpsLimit: count.nullish(),
	authUsername: text.nullish(),
	isActive: flag.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const vagentAnswerSourceReply = z.looseObject({
	bindingId: text.nullish(),
	sourceKind: text.nullish(),
	sourceId: text.nullish(),
	label: text.nullish(),
});
const vagentAgentIdAnswersGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({ answers: z.array(vagentAnswerSourceReply).nullish() });
const vagentTelephonyListAnswersResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vagentAgentIdAnswersGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vagentTelephonyBindingReply = z.looseObject({
	_id: text.nullish(),
	agentId: text.nullish(),
	sourceKind: text.nullish(),
	sourceId: text.nullish(),
	number: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const vagentTelephonyAttachAnswerResponse201Reply = z.looseObject({
	status: flag.nullish(),
	data: vagentTelephonyBindingReply.nullish(),
});
const vagentAgentIdAnswersSourceIdDeleteResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({ detached: flag.nullish() });
const vagentTelephonyDetachAnswerResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vagentAgentIdAnswersSourceIdDeleteResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vagentAgentIdTransferSourcePutResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({ transferFromNumber: text.nullish() });
const vagentTelephonySetTransferSourceResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vagentAgentIdTransferSourcePutResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vknowledgeBaseReply = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	organization: text.nullish(),
	createdBy: text.nullish(),
	processingStatus: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const vknowledgeBaseCreateResponse201Reply = z.looseObject({
	status: flag.nullish(),
	data: text.nullish(),
});
const vknowledgeBaseGetResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vknowledgeBaseReply.nullish(),
});
const vknowledgeBaseItemReply = z.looseObject({
	_id: text.nullish(),
	itemType: text.nullish(),
	metadata: map.nullish(),
	knowledgeBaseId: text.nullish(),
	processingStatus: text.nullish(),
	failureReason: text.nullish(),
	fileName: text.nullish(),
	contentType: text.nullish(),
	size: count.nullish(),
	key: text.nullish(),
	title: text.nullish(),
	content: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const vknowledgebaseGetSitemapUrlsPostResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({ urls: z.array(text).nullish(), extractedAt: text.nullish() });
const vknowledgeBaseExtractSitemapUrlsResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vknowledgebaseGetSitemapUrlsPostResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vknowledgeBaseScrapeUrlsResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: map.nullish(),
});
const vknowledgebaseIdScrapedUrlsGetResponsesContentApplicationJsonSchemaDataItemsReply =
	z.looseObject({
		_id: text.nullish(),
		url: text.nullish(),
		status: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	});
const vregistryToolDefinitionHeadersArrayItemsReply = z.looseObject({
	key: text.nullish(),
	value: text.nullish(),
});
const vregistryToolDefinitionQueryParamsItemsReply = z.looseObject({
	key: text.nullish(),
	value: text.nullish(),
});
const vregistryToolDefinitionLlmParametersItemsReply = z.looseObject({
	name: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	values: z.array(text).nullish(),
	required: flag.nullish(),
});
const vregistryToolDefinitionResponseVariablesItemsReply = z.looseObject({
	variableName: text.nullish(),
	jsonPath: text.nullish(),
});
const vregistryToolDefinitionAuthReply = z.looseObject({
	type: text.nullish(),
	token: text.nullish(),
	name: text.nullish(),
	location: text.nullish(),
	value: text.nullish(),
	username: text.nullish(),
	password: text.nullish(),
});
const vregistryToolDefinitionReply = z.looseObject({
	type: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	enabled: flag.nullish(),
	url: text.nullish(),
	method: text.nullish(),
	timeout: count.nullish(),
	headers: z.record(z.string(), id).nullish(),
	headersArray: z
		.array(vregistryToolDefinitionHeadersArrayItemsReply)
		.nullish(),
	queryParams: z.array(vregistryToolDefinitionQueryParamsItemsReply).nullish(),
	requestBody: text.nullish(),
	llmParameters: z
		.array(vregistryToolDefinitionLlmParametersItemsReply)
		.nullish(),
	responseVariables: z
		.array(vregistryToolDefinitionResponseVariablesItemsReply)
		.nullish(),
	auth: vregistryToolDefinitionAuthReply.nullish(),
	timeoutMs: count.nullish(),
	expectsResponse: flag.nullish(),
	fillerPhrases: z.array(text).nullish(),
});
const vtoolResourceReply = z.looseObject({
	_id: text.nullish(),
	toolId: text.nullish(),
	organizationId: text.nullish(),
	type: text.nullish(),
	definition: vregistryToolDefinitionReply.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const vtoolsCreateToolResponse201Reply = z.looseObject({
	status: flag.nullish(),
	data: vtoolResourceReply.nullish(),
});
const vtoolsUpdateToolResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vtoolResourceReply.nullish(),
});
const vtoolsDeleteToolResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: text.nullish(),
});
const vtoolsDuplicateToolResponse201Reply = z.looseObject({
	status: flag.nullish(),
	data: vtoolResourceReply.nullish(),
});
const vsecretReply = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const vdispositionMetricTemplatesGetResponsesContentApplicationJsonSchemaDataItemsReply =
	z.looseObject({
		identifier: text.nullish(),
		dispositionMetricPrompt: text.nullish(),
		dispositionMetricType: text.nullish(),
	});
const vanalyticsUsageTimeseriesGetResponsesContentApplicationJsonSchemaDataDateRangeReply =
	z.looseObject({ from: text.nullish(), to: text.nullish() });
const vanalyticsUsageTimeseriesGetResponsesContentApplicationJsonSchemaDataDayWiseCreditsItemsReply =
	z.looseObject({ date: text.nullish(), credits: count.nullish() });
const vanalyticsUsageTimeseriesGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		dateRange:
			vanalyticsUsageTimeseriesGetResponsesContentApplicationJsonSchemaDataDateRangeReply.nullish(),
		dayWiseCredits: z
			.array(
				vanalyticsUsageTimeseriesGetResponsesContentApplicationJsonSchemaDataDayWiseCreditsItemsReply,
			)
			.nullish(),
		totalCredits: count.nullish(),
	});
const vanalyticsGetUsageTimeseriesResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vanalyticsUsageTimeseriesGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vanalyticsTrendMetricReply = z.looseObject({
	current: count.nullish(),
	previous: count.nullish(),
	percentChange: count.nullish(),
});
const vanalyticsDateRangeReply = z.looseObject({
	from: text.nullish(),
	to: text.nullish(),
});
const vanalyticsSummaryGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		orgId: text.nullish(),
		totalCalls: vanalyticsTrendMetricReply.nullish(),
		pickupRate: vanalyticsTrendMetricReply.nullish(),
		avgDurationMs: vanalyticsTrendMetricReply.nullish(),
		medianDurationMs: count.nullish(),
		totalDurationMs: vanalyticsTrendMetricReply.nullish(),
		uniqueUsersReached: vanalyticsTrendMetricReply.nullish(),
		totalCost: vanalyticsTrendMetricReply.nullish(),
		period: vanalyticsDateRangeReply.nullish(),
		previousPeriod: vanalyticsDateRangeReply.nullish(),
	});
const vanalyticsGetAnalyticsSummaryResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vanalyticsSummaryGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vanalyticsCallVolumeTimeseriesGetResponsesContentApplicationJsonSchemaDataDataPointsItemsReply =
	z.looseObject({
		date: text.nullish(),
		totalCalls: count.nullish(),
		answeredCalls: count.nullish(),
		noAnswerCalls: count.nullish(),
		failedCalls: count.nullish(),
		cancelledCalls: count.nullish(),
		totalDurationMs: count.nullish(),
	});
const vanalyticsCallVolumeTimeseriesGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		orgId: text.nullish(),
		dataPoints: z
			.array(
				vanalyticsCallVolumeTimeseriesGetResponsesContentApplicationJsonSchemaDataDataPointsItemsReply,
			)
			.nullish(),
		period: vanalyticsDateRangeReply.nullish(),
	});
const vanalyticsGetCallVolumeTimeseriesResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vanalyticsCallVolumeTimeseriesGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vanalyticsPickupRateByNumberGetResponsesContentApplicationJsonSchemaDataNumbersItemsReply =
	z.looseObject({
		phoneNumber: text.nullish(),
		totalCalls: count.nullish(),
		answeredCalls: count.nullish(),
		pickupRate: count.nullish(),
		lastActiveDate: text.nullish(),
	});
const vanalyticsPickupRateByNumberGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		orgId: text.nullish(),
		numbers: z
			.array(
				vanalyticsPickupRateByNumberGetResponsesContentApplicationJsonSchemaDataNumbersItemsReply,
			)
			.nullish(),
		period: vanalyticsDateRangeReply.nullish(),
	});
const vanalyticsGetPickupRateByNumberResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vanalyticsPickupRateByNumberGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vanalyticsHourlyPerformanceGetResponsesContentApplicationJsonSchemaDataHoursItemsReply =
	z.looseObject({
		hour: count.nullish(),
		totalCalls: count.nullish(),
		answeredCalls: count.nullish(),
		pickupRate: count.nullish(),
		totalDurationMs: count.nullish(),
		avgDurationMs: count.nullish(),
	});
const vanalyticsHourlyPerformanceGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		orgId: text.nullish(),
		hours: z
			.array(
				vanalyticsHourlyPerformanceGetResponsesContentApplicationJsonSchemaDataHoursItemsReply,
			)
			.nullish(),
		period: vanalyticsDateRangeReply.nullish(),
	});
const vanalyticsGetHourlyPerformanceResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vanalyticsHourlyPerformanceGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vanalyticsCallOutcomesTimeseriesGetResponsesContentApplicationJsonSchemaDataDataPointsItemsReply =
	z.looseObject({
		date: text.nullish(),
		answered: count.nullish(),
		noAnswer: count.nullish(),
		failed: count.nullish(),
		cancelled: count.nullish(),
		total: count.nullish(),
	});
const vanalyticsCallOutcomesTimeseriesGetResponsesContentApplicationJsonSchemaDataTotalsReply =
	z.looseObject({
		answered: count.nullish(),
		noAnswer: count.nullish(),
		failed: count.nullish(),
		cancelled: count.nullish(),
		total: count.nullish(),
	});
const vanalyticsCallOutcomesTimeseriesGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		orgId: text.nullish(),
		dataPoints: z
			.array(
				vanalyticsCallOutcomesTimeseriesGetResponsesContentApplicationJsonSchemaDataDataPointsItemsReply,
			)
			.nullish(),
		totals:
			vanalyticsCallOutcomesTimeseriesGetResponsesContentApplicationJsonSchemaDataTotalsReply.nullish(),
		period: vanalyticsDateRangeReply.nullish(),
	});
const vanalyticsGetCallOutcomesTimeseriesResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vanalyticsCallOutcomesTimeseriesGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vanalyticsDurationStatsGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		orgId: text.nullish(),
		avgDurationMs: count.nullish(),
		medianDurationMs: count.nullish(),
		p90DurationMs: count.nullish(),
		p95DurationMs: count.nullish(),
		shortCallsPercent: count.nullish(),
		longCallsPercent: count.nullish(),
		totalCalls: count.nullish(),
		totalDurationMs: count.nullish(),
		period: vanalyticsDateRangeReply.nullish(),
	});
const vanalyticsGetDurationStatsResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vanalyticsDurationStatsGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vanalyticsWeeklyTrendsGetResponsesContentApplicationJsonSchemaDataWeeksItemsReply =
	z.looseObject({
		weekStart: text.nullish(),
		totalCalls: count.nullish(),
		answeredCalls: count.nullish(),
		pickupRate: count.nullish(),
		avgDuration: count.nullish(),
		medianDuration: count.nullish(),
		p90Duration: count.nullish(),
		shortCallsPercent: count.nullish(),
		longCallsPercent: count.nullish(),
	});
const vanalyticsWeeklyTrendsGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		orgId: text.nullish(),
		weeks: z
			.array(
				vanalyticsWeeklyTrendsGetResponsesContentApplicationJsonSchemaDataWeeksItemsReply,
			)
			.nullish(),
		period: vanalyticsDateRangeReply.nullish(),
	});
const vanalyticsGetWeeklyTrendsResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vanalyticsWeeklyTrendsGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vanalyticsAgentPerformanceGetResponsesContentApplicationJsonSchemaDataAgentsItemsReply =
	z.looseObject({
		agentId: text.nullish(),
		totalCalls: count.nullish(),
		answeredCalls: count.nullish(),
		pickupRate: count.nullish(),
		avgDuration: count.nullish(),
		totalCost: count.nullish(),
	});
const vanalyticsAgentPerformanceGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		orgId: text.nullish(),
		agents: z
			.array(
				vanalyticsAgentPerformanceGetResponsesContentApplicationJsonSchemaDataAgentsItemsReply,
			)
			.nullish(),
		period: vanalyticsDateRangeReply.nullish(),
	});
const vanalyticsGetAgentPerformanceResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vanalyticsAgentPerformanceGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vanalyticsConcurrencyGetResponsesContentApplicationJsonSchemaDataDataPointsItemsReply =
	z.looseObject({ minute: text.nullish(), concurrentCalls: count.nullish() });
const vanalyticsConcurrencyGetResponsesContentApplicationJsonSchemaDataByAgentItemsReply =
	z.looseObject({
		agentId: text.nullish(),
		peakConcurrent: count.nullish(),
		avgConcurrent: count.nullish(),
		totalCalls: count.nullish(),
	});
const vanalyticsConcurrencyGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		date: text.nullish(),
		dataPoints: z
			.array(
				vanalyticsConcurrencyGetResponsesContentApplicationJsonSchemaDataDataPointsItemsReply,
			)
			.nullish(),
		peakConcurrent: count.nullish(),
		avgConcurrent: count.nullish(),
		totalMinutes: count.nullish(),
		byAgent: z
			.array(
				vanalyticsConcurrencyGetResponsesContentApplicationJsonSchemaDataByAgentItemsReply,
			)
			.nullish(),
	});
const vanalyticsGetAnalyticsConcurrencyResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vanalyticsConcurrencyGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vanalyticsDailyCallSummaryGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		date: text.nullish(),
		totalCalls: count.nullish(),
		answeredCalls: count.nullish(),
		unansweredCalls: count.nullish(),
		failedCalls: count.nullish(),
		pickupRate: count.nullish(),
		inProgressCalls: count.nullish(),
		inQueueCalls: count.nullish(),
		totalDurationMs: count.nullish(),
	});
const vanalyticsGetDailyCallSummaryResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vanalyticsDailyCallSummaryGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vanalyticsAttemptCohortGetResponsesContentApplicationJsonSchemaDataCohortsItemsReply =
	z.looseObject({
		attemptNumber: count.nullish(),
		totalCalls: count.nullish(),
		answeredCalls: count.nullish(),
		pickupRate: count.nullish(),
		cumulativeAnswered: count.nullish(),
		cumulativeRate: count.nullish(),
		marginalGain: count.nullish(),
	});
const vanalyticsAttemptCohortGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		orgId: text.nullish(),
		cohorts: z
			.array(
				vanalyticsAttemptCohortGetResponsesContentApplicationJsonSchemaDataCohortsItemsReply,
			)
			.nullish(),
		totalUniqueNumbers: count.nullish(),
		maxAttemptsSeen: count.nullish(),
		avgAttemptsToPickup: count.nullish(),
		period: vanalyticsDateRangeReply.nullish(),
	});
const vanalyticsGetAttemptCohortResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vanalyticsAttemptCohortGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vwebhookAgentReply = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
});
const vwebhookSubscriptionPopulatedReply = z.looseObject({
	_id: text.nullish(),
	webhookId: text.nullish(),
	agentId: vwebhookAgentReply.nullish(),
	eventType: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const vwebhookReply = z.looseObject({
	_id: text.nullish(),
	url: text.nullish(),
	description: text.nullish(),
	status: text.nullish(),
	organizationId: text.nullish(),
	createdBy: text.nullish(),
	subscriptions: z.array(vwebhookSubscriptionPopulatedReply).nullish(),
	decryptedSecretKey: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const vwebhooksGetWebhooksResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: z.union([vwebhookReply, z.array(vwebhookReply)]).nullish(),
});
const vconcurrencyGetResponsesContentApplicationJsonSchemaDataAgentsItemsReply =
	z.looseObject({
		agentId: text.nullish(),
		agentName: text.nullish(),
		avatarUrl: text.nullish(),
		webcall: count.nullish(),
		outbound: count.nullish(),
		inbound: count.nullish(),
		chat: count.nullish(),
	});
const vconcurrencyGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		orgLimit: count.nullish(),
		totalReserved: count.nullish(),
		unreservedPool: count.nullish(),
		agents: z
			.array(
				vconcurrencyGetResponsesContentApplicationJsonSchemaDataAgentsItemsReply,
			)
			.nullish(),
	});
const vconcurrencyGetConcurrencyResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vconcurrencyGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vconcurrencyReservationsPutResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({ updated: count.nullish() });
const vconcurrencyUpdateConcurrencyReservationsResponse200Reply = z.looseObject(
	{
		status: flag.nullish(),
		data: vconcurrencyReservationsPutResponsesContentApplicationJsonSchemaDataReply.nullish(),
	},
);
const vbillingContractSummaryReply = z.looseObject({
	origin: text.nullish(),
	status: text.nullish(),
	startsAt: text.nullish(),
	endsAt: text.nullish(),
	periodMonths: count.nullish(),
	commitmentPerPeriod: count.nullish(),
	netTermsDays: count.nullish(),
	rollover: flag.nullish(),
	nextBoundaryAt: text.nullish(),
});
const vbillingOpenContractInvoiceReply = z.looseObject({
	id: text.nullish(),
	amountDue: count.nullish(),
	payByAt: text.nullish(),
	hostedInvoiceUrl: text.nullish(),
	status: text.nullish(),
});
const vbillingBalanceResponseDataReply = z.looseObject({
	creditBalance: count.nullish(),
	planId: text.nullish(),
	isEnterprise: flag.nullish(),
	contract: vbillingContractSummaryReply.nullish(),
	upcomingContract: vbillingContractSummaryReply.nullish(),
	openInvoice: vbillingOpenContractInvoiceReply.nullish(),
	overdue: flag.nullish(),
	managedByContract: flag.nullish(),
});
const vbillingLedgerEntryReply = z.looseObject({
	id: text.nullish(),
	transactionType: text.nullish(),
	amount: count.nullish(),
	balanceAfter: count.nullish(),
	featureId: text.nullish(),
	referenceId: text.nullish(),
	description: text.nullish(),
	createdAt: text.nullish(),
	callId: text.nullish(),
	agentId: text.nullish(),
	requestId: text.nullish(),
});
const vbillingLedgerResponseDataSummaryReply = z.looseObject({
	totalCreditsConsumed: count.nullish(),
	totalCreditsAdded: count.nullish(),
});
const vbillingLedgerResponseDataPeriodReply = z.looseObject({
	from: text.nullish(),
	to: text.nullish(),
});
const vbillingLedgerResponseDataReply = z.looseObject({
	transactions: z.array(vbillingLedgerEntryReply).nullish(),
	total: count.nullish(),
	hasMore: flag.nullish(),
	nextCursor: text.nullish(),
	summary: vbillingLedgerResponseDataSummaryReply.nullish(),
	period: vbillingLedgerResponseDataPeriodReply.nullish(),
});
const vbillingUsageBreakdownResponseDataReply = z.looseObject({
	platform: count.nullish(),
	voiceAi: count.nullish(),
	voiceModels: count.nullish(),
});
const vbillingInvoiceReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	total: count.nullish(),
	currency: text.nullish(),
	status: text.nullish(),
	hostedInvoiceUrl: text.nullish(),
});
const vbillingInvoiceListResponseDataReply = z.looseObject({
	invoices: z.array(vbillingInvoiceReply).nullish(),
	nextCursor: text.nullish(),
});
const vbillingInvoicePdfResponseDataReply = z.looseObject({
	pdfUrl: text.nullish(),
});
const vuserGetResponsesContentApplicationJsonSchemaDataReply = z.looseObject({
	_id: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	userEmail: text.nullish(),
	authProvider: text.nullish(),
	isEmailVerified: flag.nullish(),
	organizationId: text.nullish(),
	apiKeyScopes: z.array(text).nullish(),
});
const vuserGetUserDetailsResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vuserGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vuserSubscriptionGetResponsesContentApplicationJsonSchemaDataLimitsReply =
	z.looseObject({
		agents: count.nullish(),
		campaigns: count.nullish(),
		numbers: count.nullish(),
		dailyCalls: count.nullish(),
		concurrentCalls: count.nullish(),
		knowledgeBaseItemLimit: count.nullish(),
		knowledgeBaseLimits: count.nullish(),
	});
const vuserSubscriptionGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		_id: text.nullish(),
		organization: text.nullish(),
		planId: text.nullish(),
		totalCredits: count.nullish(),
		currentCredits: count.nullish(),
		renewalDate: text.nullish(),
		subscriptionActive: flag.nullish(),
		onPremEnabled: flag.nullish(),
		limits:
			vuserSubscriptionGetResponsesContentApplicationJsonSchemaDataLimitsReply.nullish(),
		features: z.record(z.string(), flag).nullish(),
	});
const vuserGetSubscriptionResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vuserSubscriptionGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vconversationCallIdRetriesGetResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({ retries: z.array(map).nullish() });
const vconversationsListRetryAttemptsResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vconversationCallIdRetriesGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const vabortCallResponseDataReply = z.looseObject({
	callId: text.nullish(),
	status: text.nullish(),
	previousStatus: text.nullish(),
});
const vabortCallResponseReply = z.looseObject({
	status: flag.nullish(),
	data: vabortCallResponseDataReply.nullish(),
});
const vdncGetResponsesContentApplicationJsonSchemaDataEntriesItemsReply =
	z.looseObject({
		id: text.nullish(),
		agentId: text.nullish(),
		orgId: text.nullish(),
		phoneNumber: text.nullish(),
		source: text.nullish(),
		detectedInCallId: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	});
const vdncGetResponsesContentApplicationJsonSchemaDataPaginationReply =
	z.looseObject({
		page: count.nullish(),
		offset: count.nullish(),
		total: count.nullish(),
		totalPages: count.nullish(),
		hasMore: flag.nullish(),
	});
const vdncGetResponsesContentApplicationJsonSchemaDataReply = z.looseObject({
	entries: z
		.array(vdncGetResponsesContentApplicationJsonSchemaDataEntriesItemsReply)
		.nullish(),
	pagination:
		vdncGetResponsesContentApplicationJsonSchemaDataPaginationReply.nullish(),
});
const vdncListResponse200Reply = z.looseObject({
	status: flag.nullish(),
	data: vdncGetResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const mwavesV1ModelGetVoicesGetResponsesContentApplicationJsonSchemaVoicesItemsTagsReply =
	z.looseObject({
		language: z.array(text).nullish(),
		accent: text.nullish(),
		gender: text.nullish(),
		age: text.nullish(),
		emotions: z.array(text).nullish(),
		usecases: z.array(text).nullish(),
	});
const mwavesV1ModelGetVoicesGetResponsesContentApplicationJsonSchemaVoicesItemsReply =
	z.looseObject({
		voiceId: text.nullish(),
		displayName: text.nullish(),
		tags: mwavesV1ModelGetVoicesGetResponsesContentApplicationJsonSchemaVoicesItemsTagsReply.nullish(),
	});
const mwavesV1VoiceCloningGetResponsesContentApplicationJsonSchemaDataItemsReply =
	z.looseObject({
		_id: text.nullish(),
		voiceId: text.nullish(),
		displayName: text.nullish(),
		description: text.nullish(),
		accent: text.nullish(),
		tags: z.array(text).nullish(),
		language: text.nullish(),
		status: text.nullish(),
		cloningType: text.nullish(),
		modelIds: z.array(text).nullish(),
		createdAt: text.nullish(),
	});
const mwavesV1VoiceCloningPostResponsesContentApplicationJsonSchemaDataSamplesItemsReply =
	z.looseObject({ text: text.nullish(), audioUrl: text.nullish() });
const mwavesV1VoiceCloningPostResponsesContentApplicationJsonSchemaDataReply =
	z.looseObject({
		voiceId: text.nullish(),
		displayName: text.nullish(),
		model: text.nullish(),
		status: text.nullish(),
		language: text.nullish(),
		audioFileNames: z.array(text).nullish(),
		createdAt: text.nullish(),
		organizationId: text.nullish(),
		samples: z
			.array(
				mwavesV1VoiceCloningPostResponsesContentApplicationJsonSchemaDataSamplesItemsReply,
			)
			.nullish(),
	});
const mvoiceCloningCreateVoiceCloneResponse200Reply = z.looseObject({
	message: text.nullish(),
	data: mwavesV1VoiceCloningPostResponsesContentApplicationJsonSchemaDataReply.nullish(),
});
const mpronunciationItemReply = z.looseObject({
	word: text.nullish(),
	pronunciation: text.nullish(),
});
const mpronunciationDictReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	items: z.array(mpronunciationItemReply).nullish(),
	createdAt: text.nullish(),
});
const mwordReply = z.looseObject({
	word: text.nullish(),
	start: count.nullish(),
	end: count.nullish(),
	confidence: count.nullish(),
	speaker: count.nullish(),
	speaker_confidence: count.nullish(),
});
const mutteranceReply = z.looseObject({
	text: text.nullish(),
	start: count.nullish(),
	end: count.nullish(),
	speaker: count.nullish(),
});
const mtranscriptionResponseMetadataReply = z.looseObject({
	duration: count.nullish(),
	processing_time_ms: count.nullish(),
	rtfx: count.nullish(),
	num_chunks: count.nullish(),
	fileSize: count.nullish(),
});
const mtranscriptionResponseReply = z.looseObject({
	status: text.nullish(),
	transcription: text.nullish(),
	words: z.array(mwordReply).nullish(),
	utterances: z.array(mutteranceReply).nullish(),
	detected_language: text.nullish(),
	language_confidence: count.nullish(),
	mixed_language_detected: flag.nullish(),
	language: text.nullish(),
	metadata: mtranscriptionResponseMetadataReply.nullish(),
	request_id: text.nullish(),
	totalBytes: count.nullish(),
	gender: text.nullish(),
	emotions: z.record(z.string(), id).nullish(),
});
const masyncAcceptedReply = z.looseObject({
	status: text.nullish(),
	request_id: text.nullish(),
});
const musageBreakdownResponseRowsItemsReply = z.looseObject({
	product: text.nullish(),
	model: text.nullish(),
	requests: count.nullish(),
	usage: count.nullish(),
	usageUnit: text.nullish(),
});

export const smallestaiEndpointInputSchemas = {
	'agents.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		offset: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, up to 100'),
		search: z.string().min(1).optional().describe('Only those with this text'),
		type: z
			.enum(['single_prompt', 'workflow_graph'])
			.optional()
			.describe('Only agents of this type'),
		sortField: z
			.enum(['createdAt', 'updatedAt', 'totalCalls', 'name', 'workflowType'])
			.optional()
			.describe('What to sort by'),
		sortOrder: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc gives the biggest or newest first'),
		archived: z
			.boolean()
			.optional()
			.describe('true gives only archived agents'),
	}),
	'agents.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.regex(/^[\p{L}\p{N} .,'_()&/-]+$/u)
			.describe(
				"Name, with letters, digits, spaces and . , ' _ ( ) & / - only",
			),
		description: z.string().min(1).optional().describe('What it is for'),
	}),
	'agents.duplicate': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
	}),
	'agents.get': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		draftId: hex
			.optional()
			.describe(
				'Gives the settings of this draft instead, by openDraftId from branches.list',
			),
		versionId: hex
			.optional()
			.describe(
				'Gives the settings of this revision instead, from branches.listRevisions',
			),
	}),
	'agents.update': z
		.strictObject({
			agentId: segment.describe('Agent, from agents.list'),
			name: z.string().min(1).optional().describe('New name'),
			description: z.string().optional().describe('New description'),
			visibleToEveryone: z
				.boolean()
				.optional()
				.describe('true shows it to everybody in your organization'),
		})
		.refine(
			({ agentId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'agents.archive': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
	}),
	'agents.restore': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
	}),
	'branches.list': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
	}),
	'branches.create': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		sourceBranchId: hex.describe(
			'Branch to copy, from branches.list. It needs a published revision',
		),
		name: z.string().min(1).max(100).describe('Name that no branch has yet'),
	}),
	'branches.get': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		branchId: segment.describe('Branch, from branches.list'),
	}),
	'branches.rename': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		branchId: segment.describe('Branch, from branches.list'),
		name: z.string().min(1).max(100).describe('New name'),
	}),
	'branches.archive': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		branchId: segment.describe('Branch, from branches.list'),
	}),
	'branches.makeLive': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		branchId: segment.describe('Branch, from branches.list'),
	}),
	'drafts.get': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		branchId: segment.describe('Branch, from branches.list'),
	}),
	'drafts.save': z
		.strictObject({
			agentId: segment.describe('Agent, from agents.list'),
			branchId: segment.describe('Branch, from branches.list'),
			expectedRevision: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'draftRevision you read before. If somebody changed the same setting since, nothing is saved',
				),
			prompt: z
				.string()
				.min(1)
				.optional()
				.describe(
					'What the agent is and does, for an agent of type single_prompt',
				),
			toolRefs: z
				.array(z.string().min(1))
				.min(0)
				.optional()
				.describe(
					'Tools of the library it may use, by toolId from tools.list. Give the prompt too, and name there when to use each. They replace the old ones, and an empty list takes all away',
				),
			globalPrompt: z
				.string()
				.max(4000)
				.optional()
				.describe(
					'What the agent is and does, for an agent of type workflow_graph',
				),
			firstMessage: z.string().optional().describe('What it says first'),
			slmModel: z
				.enum([
					'electron',
					'electron-kogta',
					'electron-kogta-v2',
					'gpt-4o',
					'gpt-4.1',
					'gpt-5.2',
					'gpt-5.2-azure',
					'gpt-realtime',
					'gpt-realtime-mini',
				])
				.optional()
				.describe('Model that thinks. Some need a plan that has them'),
			synthesizer: z
				.strictObject({
					voiceConfig: z
						.strictObject({
							model: z
								.enum(['waves_lightning_v3_1_pro', 'waves_lightning_v3_1'])
								.describe('Voice model. Of the voices in voices.list'),
							voiceId: z
								.string()
								.min(1)
								.describe('Voice, from voices.list or voices.listClones'),
							gender: z
								.enum(['female', 'male'])
								.describe('Gender of the voice'),
						})
						.optional()
						.describe('Voice'),
					speed: z
						.number()
						.min(0)
						.max(2)
						.optional()
						.describe('How fast it speaks'),
				})
				.optional()
				.describe('How it sounds'),
			language: z
				.strictObject({
					default: z
						.enum([
							'en',
							'hi',
							'mr',
							'gu',
							'ta',
							'te',
							'kn',
							'ml',
							'es',
							'north_indic',
							'bn',
							'or',
							'fr',
							'de',
							'it',
							'nl',
							'pt',
							'ru',
						])
						.describe('Language it starts in'),
					supported: z
						.array(
							z.enum([
								'en',
								'hi',
								'mr',
								'gu',
								'ta',
								'te',
								'kn',
								'ml',
								'es',
								'north_indic',
								'bn',
								'or',
								'fr',
								'de',
								'it',
								'nl',
								'pt',
								'ru',
							]),
						)
						.min(1)
						.describe(
							'All languages it understands, with the first one. ta cannot be combined',
						),
				})
				.optional()
				.describe('Languages'),
			defaultVariables: z
				.record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
				.optional()
				.describe(
					'Variables for the prompt, with the value used when a call gives none',
				),
			globalKnowledgeBaseId: hex
				.optional()
				.describe('Knowledge base it looks things up in, from knowledge.list'),
			allowInterruptions: z
				.boolean()
				.optional()
				.describe('true lets people interrupt it'),
			waitForUserToSpeakFirst: z
				.boolean()
				.optional()
				.describe('true lets the other side speak first'),
			muteUserUntilFirstBotResponse: z
				.boolean()
				.optional()
				.describe('true does not listen until it has said its first words'),
			interruptionBackoffTimer: z
				.number()
				.min(0)
				.max(10)
				.optional()
				.describe('Seconds to wait after somebody interrupted it'),
			backgroundSound: z
				.enum(['', 'office', 'cafe', 'call_center', 'static'])
				.optional()
				.describe('Sound behind the voice. An empty text means none'),
			enableStyleGuide: z
				.boolean()
				.optional()
				.describe('true keeps answers short and fit for speech'),
			speechFormatting: z
				.boolean()
				.optional()
				.describe('true says numbers and dates the way people do'),
			smartTurnConfig: z
				.strictObject({
					isEnabled: z
						.boolean()
						.describe(
							'true uses a model that notices when somebody has finished',
						),
					waitTimeInSecs: z
						.number()
						.min(0)
						.max(10)
						.optional()
						.describe('Seconds to wait after they stop'),
				})
				.optional()
				.describe('When it answers'),
			voiceMailDetectionConfig: z
				.strictObject({
					enabled: z.boolean().describe('true notices voicemail'),
					endText: z
						.string()
						.max(200)
						.optional()
						.describe('What it says before it hangs up'),
					waitForBeep: z
						.boolean()
						.optional()
						.describe('true speaks after the beep'),
				})
				.optional()
				.describe(
					'What to do on voicemail. Values you leave out stay as they are',
				),
			denoisingConfig: z
				.strictObject({ isEnabled: z.boolean().describe('true removes noise') })
				.optional()
				.describe('Noise on the line'),
			redactionConfig: z
				.strictObject({
					isEnabled: z
						.boolean()
						.describe(
							'true takes names, dates and other personal details out of transcripts',
						),
				})
				.optional()
				.describe('Personal details in transcripts'),
			pronunciationDicts: z
				.array(
					z.strictObject({
						word: z.string().min(1).describe('Word'),
						pronunciation: z.string().min(1).describe('How to say it'),
					}),
				)
				.min(0)
				.optional()
				.describe('All words to say in another way. They replace the old list'),
			llmIdleTimeoutConfig: z
				.strictObject({
					telephonyTimeoutTimeInSecs: z
						.number()
						.min(1)
						.max(300)
						.optional()
						.describe('Seconds of silence on the phone before it asks'),
					webcallTimeoutTimeInSecs: z
						.number()
						.min(1)
						.max(300)
						.optional()
						.describe('Seconds of silence on a web call'),
					chatTimeoutTimeInSecs: z
						.number()
						.min(1)
						.max(300)
						.optional()
						.describe('Seconds of silence in a chat'),
					maxRetries: z
						.number()
						.int()
						.min(0)
						.max(3)
						.optional()
						.describe('How often it asks before it hangs up'),
				})
				.optional()
				.describe('What to do on silence'),
			sessionTimeoutConfig: z
				.strictObject({
					timeoutTimeInSecs: z
						.number()
						.int()
						.min(60)
						.max(3600)
						.describe('Longest call in seconds'),
				})
				.optional()
				.describe('Longest call'),
			timezone: z
				.strictObject({
					label: z.string().min(1).describe('Name as in the dashboard'),
					offset: z
						.number()
						.min(-12)
						.max(14)
						.describe('Hours from UTC, such as 5.5'),
				})
				.optional()
				.describe('Time zone it works in'),
			dispositionMetrics: z
				.array(
					z.strictObject({
						identifier: z
							.string()
							.regex(/^[a-z0-9_]+$/)
							.describe('Name, in lowercase letters, digits and _'),
						dispositionMetricPrompt: z
							.string()
							.min(1)
							.describe('Question to answer from the transcript'),
						dispositionMetricType: z
							.enum(['STRING', 'BOOLEAN', 'INTEGER', 'ENUM', 'DATETIME'])
							.describe('Kind of answer'),
						choices: z
							.array(z.string().min(1))
							.min(1)
							.max(20)
							.optional()
							.describe('Answers to choose from, only for ENUM'),
						allowMultiple: z
							.boolean()
							.optional()
							.describe('true lets ENUM have several answers'),
					}),
				)
				.min(0)
				.optional()
				.describe(
					'All questions to answer after each call. They replace the old list',
				),
		})
		.refine(
			({ agentId: _a, branchId: _b, expectedRevision: _c, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) => !value.toolRefs || value.prompt,
			'Give the prompt with toolRefs',
		)
		.refine(
			(value) =>
				!value.language ||
				value.language.supported.includes(value.language.default),
			'supported has to include default',
		)
		.refine(
			(value) =>
				(value.dispositionMetrics ?? []).every(
					(metric) =>
						(metric.dispositionMetricType === 'ENUM') ===
						(metric.choices !== undefined),
				),
			'Give choices for ENUM, and only there',
		),
	'drafts.discard': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		branchId: segment.describe('Branch, from branches.list'),
	}),
	'drafts.publish': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		branchId: segment.describe('Branch, from branches.list'),
		label: z
			.string()
			.min(1)
			.max(40)
			.optional()
			.describe('Short name for this revision'),
	}),
	'drafts.cancelPublish': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		branchId: segment.describe('Branch, from branches.list'),
	}),
	'calls.startTest': z
		.strictObject({
			agentId: segment.describe('Agent, from agents.list'),
			branchId: segment.describe('Branch, from branches.list'),
			toPhone: phone.describe('Who to call'),
			includeDraft: z
				.boolean()
				.optional()
				.describe('true uses the draft of the branch'),
			revisionId: hex
				.optional()
				.describe('Uses this revision instead, from branches.listRevisions'),
		})
		.refine(
			(value) => !(value.includeDraft && value.revisionId),
			'Give includeDraft or revisionId, not both',
		),
	'branches.listRevisions': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		branchId: segment.describe('Branch, from branches.list'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to give, up to 100'),
		skip: z.number().int().min(0).optional().describe('Records to skip'),
	}),
	'branches.getRevision': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		branchId: segment.describe('Branch, from branches.list'),
		revisionId: segment.describe('Revision, from branches.listRevisions'),
	}),
	'branches.restoreRevision': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		branchId: segment.describe('Branch, from branches.list'),
		revisionId: segment.describe('Revision, from branches.listRevisions'),
	}),
	'branches.compare': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		a: z
			.string()
			.regex(/^[a-f0-9]{24}(:draft)?$/)
			.describe('First one: a revision, or a branch followed by :draft'),
		b: z
			.string()
			.regex(/^[a-f0-9]{24}(:draft)?$/)
			.describe('Second one: a revision, or a branch followed by :draft'),
	}),
	'agents.listTemplates': z.strictObject({
		region: z
			.enum(['us', 'in'])
			.optional()
			.describe('Only templates for the USA or India'),
	}),
	'agents.createFromTemplate': z.strictObject({
		agentName: z.string().min(1).describe('Name'),
		agentDescription: z.string().min(1).optional().describe('What it is for'),
		templateId: z
			.string()
			.min(1)
			.describe('Template, by id from agents.listTemplates'),
	}),
	'calls.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to give, up to 100'),
		agentIds: z
			.array(hex)
			.min(1)
			.optional()
			.describe('Only calls of these agents, from agents.list'),
		campaignIds: z
			.array(hex)
			.min(1)
			.optional()
			.describe('Only calls of these campaigns, from campaigns.list'),
		callTypes: z
			.array(
				z.enum(['telephony_inbound', 'telephony_outbound', 'webcall', 'chat']),
			)
			.min(1)
			.optional()
			.describe('Only these kinds'),
		search: z.string().min(1).optional().describe('Only those with this text'),
		statusFilter: z
			.array(
				z.enum([
					'pending',
					'in_progress',
					'in_queue',
					'processing',
					'active',
					'completed',
					'failed',
					'no_answer',
					'cancelled',
					'aborted',
				]),
			)
			.min(1)
			.optional()
			.describe('Only calls in these states'),
		disconnectReasonFilter: z
			.array(
				z.enum([
					'user_hangup',
					'agent_hangup',
					'connection_error',
					'timeout',
					'system_error',
					'transfer_complete',
				]),
			)
			.min(1)
			.optional()
			.describe('Only calls that ended this way'),
		callAttemptFilter: z
			.enum(['initial', 'retry', 'all'])
			.optional()
			.describe('First tries, later ones or all'),
		durationFilter: z
			.array(z.enum(['0-30', '30-60', '1-5', '5+']))
			.min(1)
			.optional()
			.describe(
				'Only calls of this length: 0-30 and 30-60 in seconds, 1-5 and 5+ in minutes',
			),
		sortBy: z
			.enum(['createdAt', 'updatedAt', 'callDuration', 'avgLatency'])
			.optional()
			.describe('What to sort by'),
		sortOrder: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc gives the biggest or newest first'),
		dateFrom: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time on'),
		dateTo: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Up to this time'),
	}),
	'calls.getMany': z.strictObject({
		callIds: z
			.array(callId)
			.min(1)
			.max(100)
			.describe('Calls, up to 100. Retries can be read here too'),
	}),
	'calls.get': z.strictObject({
		callId: segment.describe('Call, by callId from calls.list'),
	}),
	'calls.start': z.strictObject({
		agentId: hex.describe(
			'Agent that calls, from agents.list. Its live branch is used',
		),
		phoneNumber: phone.describe('Who to call'),
		fromNumber: phone.describe('Your number to call from, from numbers.list'),
		variables: z
			.record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
			.optional()
			.describe('Values for the variables in the prompt'),
		priority: z
			.enum(['normal', 'urgent'])
			.optional()
			.describe('urgent goes ahead of your other waiting calls'),
	}),
	'calls.getRecording': z.strictObject({
		callId: segment.describe('Call, by callId from calls.list'),
		channel: z
			.enum(['mono', 'dual'])
			.optional()
			.describe('mono: both voices together, dual: one on each side'),
	}),
	'campaigns.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		offset: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, up to 100'),
		status: z
			.enum([
				'draft',
				'scheduled',
				'processing',
				'running',
				'paused',
				'completed',
				'failed',
			])
			.optional()
			.describe('Only campaigns in this state'),
		search: z.string().min(1).optional().describe('Only those with this text'),
		sortField: z
			.enum(['createdAt', 'updatedAt'])
			.optional()
			.describe('What to sort by'),
		sortOrder: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc gives the biggest or newest first'),
	}),
	'campaigns.create': z.strictObject({
		name: z.string().min(1).max(40).describe('Name'),
		description: z.string().min(1).optional().describe('What it is for'),
		audienceId: hex.describe('Who to call, from audiences.list'),
		agentId: hex.describe('Agent that calls, from agents.list'),
		fromNumbers: z
			.array(phone)
			.min(1)
			.describe(
				'Your numbers to call from, from numbers.list. With several, they take turns',
			),
		maxRetries: z
			.number()
			.int()
			.min(0)
			.max(10)
			.optional()
			.describe(
				'How often to call a person again who did not answer. Left out, 3',
			),
		retryDelay: z
			.number()
			.int()
			.min(1)
			.max(1440)
			.optional()
			.describe('Minutes between two tries. Left out, 15'),
	}),
	'campaigns.createScheduled': z.strictObject({
		name: z.string().min(1).max(40).describe('Name'),
		description: z.string().min(1).optional().describe('What it is for'),
		audienceId: hex.describe('Who to call, from audiences.list'),
		agentId: hex.describe('Agent that calls, from agents.list'),
		fromNumbers: z
			.array(phone)
			.min(1)
			.describe(
				'Your numbers to call from, from numbers.list. With several, they take turns',
			),
		maxRetries: z
			.number()
			.int()
			.min(0)
			.max(10)
			.optional()
			.describe(
				'How often to call a person again who did not answer. Left out, 3',
			),
		retryDelay: z
			.number()
			.int()
			.min(1)
			.max(1440)
			.optional()
			.describe('Minutes between two tries. Left out, 15'),
		scheduledAt: z.iso
			.datetime({ offset: true })
			.describe('When to start calling. It has to be in the future'),
	}),
	'campaigns.get': z.strictObject({
		campaignId: segment.describe('Campaign, from campaigns.list'),
	}),
	'campaigns.delete': z.strictObject({
		campaignId: segment.describe('Campaign, from campaigns.list'),
	}),
	'campaigns.start': z.strictObject({
		campaignId: segment.describe('Campaign, from campaigns.list'),
	}),
	'campaigns.pause': z.strictObject({
		campaignId: segment.describe('Campaign, from campaigns.list'),
	}),
	'campaigns.exportPeople': z.strictObject({
		campaignId: segment.describe('Campaign, from campaigns.list'),
	}),
	'campaigns.exportCalls': z.strictObject({
		campaignId: segment.describe('Campaign, from campaigns.list'),
	}),
	'audiences.list': z.strictObject({}),
	'audiences.create': z.strictObject({
		name: z.string().min(1).max(80).describe('Name'),
		description: z.string().min(1).optional().describe('Who is in it'),
		phoneNumberColumnName: z
			.string()
			.min(1)
			.describe('Column with the phone numbers'),
		identifierColumnName: z
			.string()
			.min(1)
			.optional()
			.describe('Column with the names'),
		file: FileInputSchema.describe(
			'CSV file, up to 5 MB. The first row names the columns, and no number is there twice',
		),
	}),
	'audiences.get': z.strictObject({
		audienceId: segment.describe('Audience, from audiences.list'),
	}),
	'audiences.delete': z.strictObject({
		audienceId: segment.describe('Audience, from audiences.list'),
	}),
	'audiences.listMembers': z.strictObject({
		audienceId: segment.describe('Audience, from audiences.list'),
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		offset: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, up to 100'),
	}),
	'audiences.addMembers': z.strictObject({
		audienceId: segment.describe('Audience, from audiences.list'),
		members: z
			.array(
				z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])),
			)
			.min(1)
			.max(1000)
			.describe(
				'People to add. Each needs the column with the phone number that audiences.get names in phoneNumberColumnName',
			),
	}),
	'audiences.deleteMembers': z.strictObject({
		audienceId: segment.describe('Audience, from audiences.list'),
		memberIds: z
			.array(z.string().min(1))
			.min(1)
			.max(1000)
			.describe('People to take out, by _id from audiences.listMembers'),
	}),
	'audiences.searchMembers': z.strictObject({
		audienceId: segment.describe('Audience, from audiences.list'),
		query: z
			.string()
			.min(1)
			.optional()
			.describe('Text to find in any of their details'),
	}),
	'numbers.list': z.strictObject({}),
	'numbers.searchAvailable': z.strictObject({
		countryCode: z
			.string()
			.regex(/^[A-Z]{2}$/)
			.describe('Country in two letters'),
		provider: z.enum(['twilio', 'plivo']).describe('Phone company to look at'),
		areaCode: z
			.string()
			.min(1)
			.optional()
			.describe('Only numbers with this area code'),
	}),
	'numbers.getRentPrice': z.strictObject({}),
	'numbers.rent': z.strictObject({
		phoneNumber: z
			.string()
			.regex(/^\+?[0-9]{7,15}$/)
			.describe('Number, exactly as numbers.searchAvailable gives it'),
		provider: z
			.enum(['twilio', 'plivo'])
			.describe('Provider that numbers.searchAvailable gave'),
	}),
	'numbers.release': z.strictObject({
		productId: hex.describe('Number, by _id from numbers.list'),
	}),
	'numbers.listInboundTrunks': z.strictObject({}),
	'numbers.listOutboundTrunks': z.strictObject({}),
	'numbers.listOfAgent': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
	}),
	'numbers.attach': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		sourceKind: z
			.enum(['phoneNumber', 'sipTrunk'])
			.describe(
				'phoneNumber: a rented number, sipTrunk: a line of your own carrier',
			),
		sourceId: hex.describe(
			'Number by _id from numbers.list, or line from numbers.listInboundTrunks',
		),
	}),
	'numbers.detach': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		sourceId: segment.describe(
			'Number by _id from numbers.list, or line from numbers.listInboundTrunks',
		),
	}),
	'numbers.setTransfer': z.strictObject({
		agentId: segment.describe('Agent, from agents.list'),
		transferFromNumber: phone
			.nullable()
			.describe('Your number that transfers are made from. null clears it'),
	}),
	'knowledge.list': z.strictObject({}),
	'knowledge.create': z.strictObject({
		name: z.string().min(1).max(40).describe('Name'),
		description: z.string().max(150).optional().describe('What is in it'),
	}),
	'knowledge.get': z.strictObject({
		knowledgeBaseId: segment.describe('Knowledge base, from knowledge.list'),
	}),
	'knowledge.update': z
		.strictObject({
			knowledgeBaseId: segment.describe('Knowledge base, from knowledge.list'),
			name: z.string().min(1).max(40).optional().describe('New name'),
			description: z
				.string()
				.optional()
				.describe('New description. An empty text clears it'),
		})
		.refine(
			({ knowledgeBaseId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'knowledge.delete': z.strictObject({
		knowledgeBaseId: segment.describe('Knowledge base, from knowledge.list'),
	}),
	'knowledge.listFiles': z.strictObject({
		knowledgeBaseId: segment.describe('Knowledge base, from knowledge.list'),
	}),
	'knowledge.deleteFile': z.strictObject({
		knowledgeBaseId: segment.describe('Knowledge base, from knowledge.list'),
		itemId: segment.describe('File, by _id from knowledge.listFiles'),
	}),
	'knowledge.uploadFile': z.strictObject({
		knowledgeBaseId: segment.describe('Knowledge base, from knowledge.list'),
		media: FileInputSchema.describe(
			'PDF, Word (.docx), Excel, CSV or Markdown file, up to 25 MB here',
		),
	}),
	'knowledge.listSitemap': z.strictObject({
		knowledgeBaseId: hex.describe(
			'Knowledge base the pages are for. Nothing is added to it yet',
		),
		siteUrl: z
			.url({ protocol: /^https?$/ })
			.describe('Address of the sitemap.xml, or a page that links to it'),
	}),
	'knowledge.addPages': z.strictObject({
		knowledgeBaseId: segment.describe('Knowledge base, from knowledge.list'),
		urls: z
			.array(z.url({ protocol: /^https?$/ }))
			.min(1)
			.max(100)
			.describe('Public pages to read, up to 100'),
	}),
	'knowledge.listPages': z.strictObject({
		knowledgeBaseId: segment.describe('Knowledge base, from knowledge.list'),
	}),
	'knowledge.deletePage': z.strictObject({
		knowledgeBaseId: segment.describe('Knowledge base, from knowledge.list'),
		pageId: segment.describe('Page, by _id from knowledge.listPages'),
	}),
	'tools.list': z.strictObject({}),
	'tools.create': z
		.strictObject({
			type: z
				.enum(['api_call', 'client_tool'])
				.describe(
					'api_call calls an address, client_tool runs in your own app',
				),
			name: z
				.string()
				.regex(/^\S+$/, 'Leave out spaces')
				.describe('Name without spaces, which no other tool has'),
			description: z
				.string()
				.min(1)
				.describe(
					'What it does. The agent reads this to decide when to use it',
				),
			enabled: z.boolean().optional().describe('false turns it off'),
			url: z
				.url({ protocol: /^https$/ })
				.optional()
				.describe('Address to call, only for api_call'),
			method: z
				.enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'])
				.optional()
				.describe('Only for api_call'),
			timeout: z
				.number()
				.int()
				.min(1000)
				.max(30000)
				.optional()
				.describe('Longest wait in milliseconds, only for api_call'),
			queryParams: z
				.array(
					z.strictObject({
						key: z.string().min(1).describe('Name'),
						value: z
							.string()
							.min(1)
							.describe(
								'Value, which can hold variables. No keys here, use auth',
							),
					}),
				)
				.min(0)
				.optional()
				.describe('Values for the address. They replace the old ones'),
			requestBody: z
				.string()
				.min(1)
				.optional()
				.describe('Body as a JSON text, which can hold variables'),
			llmParameters: z
				.array(
					z.strictObject({
						name: z.string().min(1).describe('Name'),
						description: z.string().min(1).describe('What it is'),
						type: z
							.enum(['text', 'number', 'boolean', 'enum'])
							.describe('Kind of value'),
						values: z
							.array(z.string().min(1))
							.min(1)
							.optional()
							.describe('Values to choose from, only for enum'),
						required: z
							.boolean()
							.optional()
							.describe('true if the agent has to ask for it'),
					}),
				)
				.min(0)
				.optional()
				.describe('What the agent fills in. They replace the old ones'),
			responseVariables: z
				.array(
					z.strictObject({
						variableName: z.string().min(1).describe('Variable to save it in'),
						jsonPath: z.string().min(1).describe('Where it is in the reply'),
					}),
				)
				.min(0)
				.optional()
				.describe('What to keep of the reply. They replace the old ones'),
			auth: z
				.strictObject({
					type: z
						.enum(['none', 'bearer', 'api_key', 'basic'])
						.describe('How the tool signs in'),
					token: z
						.string()
						.min(1)
						.optional()
						.describe(
							'For bearer: name of the secret, never the secret itself',
						),
					name: z
						.string()
						.min(1)
						.optional()
						.describe('For api_key: name of the header or query value'),
					location: z
						.enum(['header', 'query'])
						.optional()
						.describe('For api_key: where it goes'),
					value: z
						.string()
						.min(1)
						.optional()
						.describe('For api_key: name of the secret'),
					username: z
						.string()
						.min(1)
						.optional()
						.describe('For basic: name of the secret with the username'),
					password: z
						.string()
						.min(1)
						.optional()
						.describe('For basic: name of the secret with the password'),
				})
				.optional()
				.describe(
					'Names of secrets from tools.listSecrets. Secrets are saved in Smallest AI',
				),
			timeoutMs: z
				.number()
				.int()
				.min(1000)
				.max(60000)
				.optional()
				.describe('Longest wait in milliseconds, only for client_tool'),
			expectsResponse: z
				.boolean()
				.optional()
				.describe('false does not wait for a reply'),
		})
		.refine(
			(value) => value.type !== 'api_call' || (value.url && value.method),
			'api_call needs url and method',
		),
	'tools.update': z
		.strictObject({
			toolId: segment.describe('Tool, by toolId from tools.list'),
			name: z
				.string()
				.regex(/^\S+$/, 'Leave out spaces')
				.optional()
				.describe('New name'),
			description: z
				.string()
				.min(1)
				.optional()
				.describe(
					'What it does. The agent reads this to decide when to use it',
				),
			enabled: z.boolean().optional().describe('false turns it off'),
			url: z
				.url({ protocol: /^https$/ })
				.optional()
				.describe('Address to call, only for api_call'),
			method: z
				.enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'])
				.optional()
				.describe('Only for api_call'),
			timeout: z
				.number()
				.int()
				.min(1000)
				.max(30000)
				.optional()
				.describe('Longest wait in milliseconds, only for api_call'),
			queryParams: z
				.array(
					z.strictObject({
						key: z.string().min(1).describe('Name'),
						value: z
							.string()
							.min(1)
							.describe(
								'Value, which can hold variables. No keys here, use auth',
							),
					}),
				)
				.min(0)
				.optional()
				.describe('Values for the address. They replace the old ones'),
			requestBody: z
				.string()
				.min(1)
				.optional()
				.describe('Body as a JSON text, which can hold variables'),
			llmParameters: z
				.array(
					z.strictObject({
						name: z.string().min(1).describe('Name'),
						description: z.string().min(1).describe('What it is'),
						type: z
							.enum(['text', 'number', 'boolean', 'enum'])
							.describe('Kind of value'),
						values: z
							.array(z.string().min(1))
							.min(1)
							.optional()
							.describe('Values to choose from, only for enum'),
						required: z
							.boolean()
							.optional()
							.describe('true if the agent has to ask for it'),
					}),
				)
				.min(0)
				.optional()
				.describe('What the agent fills in. They replace the old ones'),
			responseVariables: z
				.array(
					z.strictObject({
						variableName: z.string().min(1).describe('Variable to save it in'),
						jsonPath: z.string().min(1).describe('Where it is in the reply'),
					}),
				)
				.min(0)
				.optional()
				.describe('What to keep of the reply. They replace the old ones'),
			auth: z
				.strictObject({
					type: z
						.enum(['none', 'bearer', 'api_key', 'basic'])
						.describe('How the tool signs in'),
					token: z
						.string()
						.min(1)
						.optional()
						.describe(
							'For bearer: name of the secret, never the secret itself',
						),
					name: z
						.string()
						.min(1)
						.optional()
						.describe('For api_key: name of the header or query value'),
					location: z
						.enum(['header', 'query'])
						.optional()
						.describe('For api_key: where it goes'),
					value: z
						.string()
						.min(1)
						.optional()
						.describe('For api_key: name of the secret'),
					username: z
						.string()
						.min(1)
						.optional()
						.describe('For basic: name of the secret with the username'),
					password: z
						.string()
						.min(1)
						.optional()
						.describe('For basic: name of the secret with the password'),
				})
				.optional()
				.describe(
					'Names of secrets from tools.listSecrets. Secrets are saved in Smallest AI',
				),
			timeoutMs: z
				.number()
				.int()
				.min(1000)
				.max(60000)
				.optional()
				.describe('Longest wait in milliseconds, only for client_tool'),
			expectsResponse: z
				.boolean()
				.optional()
				.describe('false does not wait for a reply'),
		})
		.refine(
			({ toolId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'tools.delete': z.strictObject({
		toolId: segment.describe('Tool, by toolId from tools.list'),
	}),
	'tools.duplicate': z.strictObject({
		toolId: segment.describe('Tool, by toolId from tools.list'),
	}),
	'tools.listSecrets': z.strictObject({}),
	'agents.listMetricTemplates': z.strictObject({}),
	'analytics.getCredits': z.strictObject({
		dateFrom: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time on'),
		dateTo: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Up to this time'),
	}),
	'analytics.getSummary': z.strictObject({
		agentId: z
			.array(hex)
			.min(1)
			.optional()
			.describe('Only these agents, from agents.list'),
		campaignId: hex
			.optional()
			.describe('Only this campaign, from campaigns.list'),
		callType: z
			.enum(['inbound', 'outbound'])
			.optional()
			.describe('inbound: people called you, outbound: you called them'),
		dateFrom: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time on'),
		dateTo: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Up to this time'),
	}),
	'analytics.getVolume': z.strictObject({
		agentId: z
			.array(hex)
			.min(1)
			.optional()
			.describe('Only these agents, from agents.list'),
		campaignId: hex
			.optional()
			.describe('Only this campaign, from campaigns.list'),
		callType: z
			.enum(['inbound', 'outbound'])
			.optional()
			.describe('inbound: people called you, outbound: you called them'),
		dateFrom: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time on'),
		dateTo: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Up to this time'),
	}),
	'analytics.getNumbers': z.strictObject({
		agentId: z
			.array(hex)
			.min(1)
			.optional()
			.describe('Only these agents, from agents.list'),
		campaignId: hex
			.optional()
			.describe('Only this campaign, from campaigns.list'),
		callType: z
			.enum(['inbound', 'outbound'])
			.optional()
			.describe('inbound: people called you, outbound: you called them'),
		dateFrom: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time on'),
		dateTo: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Up to this time'),
	}),
	'analytics.getHours': z.strictObject({
		agentId: z
			.array(hex)
			.min(1)
			.optional()
			.describe('Only these agents, from agents.list'),
		campaignId: hex
			.optional()
			.describe('Only this campaign, from campaigns.list'),
		callType: z
			.enum(['inbound', 'outbound'])
			.optional()
			.describe('inbound: people called you, outbound: you called them'),
		dateFrom: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time on'),
		dateTo: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Up to this time'),
	}),
	'analytics.getOutcomes': z.strictObject({
		agentId: z
			.array(hex)
			.min(1)
			.optional()
			.describe('Only these agents, from agents.list'),
		campaignId: hex
			.optional()
			.describe('Only this campaign, from campaigns.list'),
		callType: z
			.enum(['inbound', 'outbound'])
			.optional()
			.describe('inbound: people called you, outbound: you called them'),
		dateFrom: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time on'),
		dateTo: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Up to this time'),
	}),
	'analytics.getDurations': z.strictObject({
		agentId: z
			.array(hex)
			.min(1)
			.optional()
			.describe('Only these agents, from agents.list'),
		campaignId: hex
			.optional()
			.describe('Only this campaign, from campaigns.list'),
		callType: z
			.enum(['inbound', 'outbound'])
			.optional()
			.describe('inbound: people called you, outbound: you called them'),
		dateFrom: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time on'),
		dateTo: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Up to this time'),
	}),
	'analytics.getWeeks': z.strictObject({
		agentId: z
			.array(hex)
			.min(1)
			.optional()
			.describe('Only these agents, from agents.list'),
		campaignId: hex
			.optional()
			.describe('Only this campaign, from campaigns.list'),
		callType: z
			.enum(['inbound', 'outbound'])
			.optional()
			.describe('inbound: people called you, outbound: you called them'),
		dateFrom: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time on'),
		dateTo: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Up to this time'),
	}),
	'analytics.getAgents': z.strictObject({
		agentId: z
			.array(hex)
			.min(1)
			.optional()
			.describe('Only these agents, from agents.list'),
		campaignId: hex
			.optional()
			.describe('Only this campaign, from campaigns.list'),
		callType: z
			.enum(['inbound', 'outbound'])
			.optional()
			.describe('inbound: people called you, outbound: you called them'),
		dateFrom: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time on'),
		dateTo: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Up to this time'),
		sortBy: z
			.enum(['totalCalls', 'pickupRate', 'avgDuration'])
			.optional()
			.describe('What to sort by'),
		sortOrder: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc gives the biggest or newest first'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to give, up to 100'),
	}),
	'analytics.getBusyMinutes': z.strictObject({
		date: z.iso.date().describe('Day'),
		agentId: z
			.array(hex)
			.min(1)
			.optional()
			.describe('Only these agents, from agents.list'),
		includeAgents: z
			.boolean()
			.optional()
			.describe('true also counts for each agent'),
	}),
	'analytics.getDay': z.strictObject({
		date: z.iso.date().describe('Day'),
		agentId: z
			.array(hex)
			.min(1)
			.optional()
			.describe('Only these agents, from agents.list'),
	}),
	'analytics.getAttempts': z.strictObject({
		agentId: z
			.array(hex)
			.min(1)
			.optional()
			.describe('Only these agents, from agents.list'),
		campaignId: hex
			.optional()
			.describe('Only this campaign, from campaigns.list'),
		callType: z
			.enum(['inbound', 'outbound'])
			.optional()
			.describe('inbound: people called you, outbound: you called them'),
		dateFrom: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time on'),
		dateTo: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Up to this time'),
	}),
	'webhooks.list': z.strictObject({}),
	'account.getConcurrency': z.strictObject({}),
	'account.setConcurrency': z.strictObject({
		reservations: z
			.array(
				z.strictObject({
					agentId: hex.describe('Agent, from agents.list'),
					webcall: z
						.number()
						.int()
						.min(0)
						.describe('Web calls kept free for it'),
					outbound: z.number().int().min(0).describe('Calls it makes'),
					inbound: z.number().int().min(0).describe('Calls it answers'),
					chat: z.number().int().min(0).describe('Chats'),
				}),
			)
			.min(1)
			.describe(
				'Calls at once that are kept free for each agent. They replace the old numbers of these agents',
			),
	}),
	'account.getBalance': z.strictObject({}),
	'account.listCredits': z
		.strictObject({
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('Records to give, up to 100'),
			cursor: z
				.string()
				.min(1)
				.optional()
				.describe('nextCursor of the page before'),
			from: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('From this time on'),
			to: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('Up to this time'),
			type: z
				.enum([
					'SIGNUP_BONUS',
					'CREDIT_PURCHASE',
					'AUTO_RELOAD',
					'USAGE_DEDUCTION',
					'ADMIN_ADJUSTMENT',
					'COUPON_CREDIT',
					'MIGRATION',
					'PAYMENTS',
				])
				.optional()
				.describe('Only entries of this kind'),
		})
		.refine(
			(value) =>
				!value.from ||
				!value.to ||
				Date.parse(value.from) < Date.parse(value.to),
			'from has to be before to',
		),
	'account.getSpend': z.strictObject({}),
	'account.listInvoices': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to give, up to 100'),
		startingAfter: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the page before'),
	}),
	'account.getInvoicePdf': z.strictObject({
		invoiceId: segment.describe('Invoice, from account.listInvoices'),
	}),
	'account.get': z.strictObject({}),
	'account.getPlan': z.strictObject({}),
	'calls.listRetries': z.strictObject({
		callId: segment.describe('Call, by callId from calls.list'),
	}),
	'calls.stop': z.strictObject({
		callId: callId.describe('Call, from calls.list'),
		reason: z.string().min(1).max(500).optional().describe('Why, for the log'),
	}),
	'calls.listDoNotCall': z.strictObject({
		agentId: hex.optional().describe('Only numbers of this agent'),
		search: z.string().min(1).optional().describe('Only those with this text'),
		sortField: z
			.enum(['createdAt', 'phoneNumber'])
			.optional()
			.describe('What to sort by'),
		sortOrder: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc gives the biggest or newest first'),
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		offset: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, up to 100'),
	}),
	'speech.create': z.strictObject({
		text: z.string().trim().min(1).max(8000).describe('What to say'),
		voice_id: z
			.string()
			.min(1)
			.describe('Voice, by voiceId from voices.list or voices.listClones'),
		language: z
			.enum([
				'auto',
				'en',
				'hi',
				'mr',
				'kn',
				'ta',
				'bn',
				'gu',
				'te',
				'ml',
				'pa',
				'or',
				'es',
				'de',
				'fr',
				'it',
				'nl',
				'sv',
				'pt',
				'ru',
				'el',
				'fi',
				'no',
				'pl',
				'ar',
				'zh',
				'id',
				'ja',
				'ko',
				'ms',
				'tr',
				'vi',
			])
			.optional()
			.describe('Language to say it in. Left out, English and Hindi'),
		output_format: z
			.enum(['mp3', 'wav', 'pcm', 'ulaw', 'alaw'])
			.optional()
			.describe('Left out, mp3'),
		sample_rate: z.number().int().optional().describe('Samples a second'),
		speed: z.number().min(0.5).max(2).optional().describe('How fast to speak'),
		date_format: z
			.enum(['EU', 'US'])
			.optional()
			.describe('How 05/03 is read. EU: day first, US: month first'),
		pronunciation_dicts: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Word lists to use, by id from pronunciations.list'),
	}),
	'voices.list': z.strictObject({ model: segment.describe('Voice model') }),
	'voices.listClones': z.strictObject({}),
	'voices.clone': z.strictObject({
		displayName: z.string().min(1).max(500).describe('Name for the voice'),
		file: FileInputSchema.describe(
			'Recording of the person, up to 5 MB, such as MP3, WAV or MP4',
		),
		language: z
			.enum([
				'en',
				'hi',
				'mr',
				'kn',
				'ta',
				'bn',
				'gu',
				'te',
				'ml',
				'pa',
				'or',
				'es',
				'de',
				'fr',
				'it',
				'nl',
				'sv',
				'pt',
				'ru',
				'el',
				'fi',
				'no',
				'pl',
				'ar',
				'zh',
				'id',
				'ja',
				'ko',
				'ms',
				'tr',
				'vi',
			])
			.describe('Language they speak in it'),
		description: z.string().min(1).optional().describe('What it is for'),
		accent: z.string().min(1).optional().describe('Accent'),
		tags: z
			.string()
			.min(1)
			.optional()
			.describe('Words to find it by, with commas'),
	}),
	'pronunciations.list': z.strictObject({}),
	'pronunciations.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(100)
			.optional()
			.describe('Name that no list has yet'),
		items: z
			.array(
				z.strictObject({
					word: z.string().min(1).describe('Word'),
					pronunciation: z.string().min(1).describe('How to say it'),
				}),
			)
			.min(1)
			.describe('Words and how to say them'),
	}),
	'pronunciations.update': z.strictObject({
		id: z.string().min(1).describe('List, from pronunciations.list'),
		name: z.string().min(1).max(100).optional().describe('New name'),
		items: z
			.array(
				z.strictObject({
					word: z.string().min(1).describe('Word'),
					pronunciation: z.string().min(1).describe('How to say it'),
				}),
			)
			.min(1)
			.describe('All words of the list. Words you leave out are gone'),
	}),
	'pronunciations.delete': z.strictObject({
		id: z.string().min(1).describe('List, from pronunciations.list'),
	}),
	'speech.transcribe': z
		.strictObject({
			model: z
				.enum(['pulse', 'pulse-pro'])
				.describe('pulse: many languages, pulse-pro: English only and better'),
			language: z
				.enum([
					'en',
					'hi',
					'de',
					'es',
					'ru',
					'it',
					'fr',
					'nl',
					'pt',
					'bg',
					'cs',
					'da',
					'et',
					'fi',
					'hu',
					'lv',
					'lt',
					'mt',
					'pl',
					'ro',
					'sk',
					'sv',
					'uk',
					'zh',
					'ja',
					'ko',
					'bn',
					'gu',
					'kn',
					'ml',
					'mr',
					'or',
					'ta',
					'te',
					'multi-eu',
					'multi-asian',
					'north_indic',
					'multi-indic',
					'multi-south-indic',
					'auto',
				])
				.describe(
					'Language in the recording. multi-eu, multi-asian and multi-indic find it out',
				),
			word_timestamps: z
				.boolean()
				.optional()
				.describe('true adds when each word was said'),
			diarize: z.boolean().optional().describe('true tells the speakers apart'),
			keywords: z
				.string()
				.min(1)
				.optional()
				.describe('Words to listen for, with commas. Only with pulse'),
			redact_pii: z
				.boolean()
				.optional()
				.describe(
					'true hides names and other personal details. Only with pulse',
				),
			redact_pci: z
				.boolean()
				.optional()
				.describe('true hides card numbers. Only with pulse'),
			file: FileInputSchema.describe('Recording, up to 25 MB here'),
		})
		.refine(
			(value) =>
				value.model !== 'pulse-pro' ||
				(value.language === 'en' &&
					!value.redact_pii &&
					!value.redact_pci &&
					!value.keywords),
			'pulse-pro takes only en, and no redact_pii, redact_pci and keywords',
		),
	'account.getModelUsage': z
		.strictObject({
			from: z.iso.datetime({ offset: true }).describe('From this time on'),
			to: z.iso.datetime({ offset: true }).describe('Up to this time'),
			model: z.string().min(1).optional().describe('Only this model'),
		})
		.refine(
			(value) =>
				!value.from ||
				!value.to ||
				Date.parse(value.from) < Date.parse(value.to),
			'from has to be before to',
		),
};

export const smallestaiEndpointOutputSchemas = {
	'agents.list': vagentsListAgentsResponse200Reply,
	'agents.create': vagentsCreateAgentResponse201Reply,
	'agents.duplicate': vagentsDuplicateAgentResponse201Reply,
	'agents.get': vagentsGetAgentResponse200Reply,
	'agents.update': vagentsUpdateAgentResponse200Reply,
	'agents.archive': vagentsArchiveAgentResponse200Reply,
	'agents.restore': vagentsArchiveAgentResponse200Reply,
	'branches.list': vagentVersioningBranchesListResponse200Reply,
	'branches.create': vagentVersioningBranchesCreateBranchResponse201Reply,
	'branches.get': vagentVersioningBranchesGetResponse200Reply,
	'branches.rename': vagentVersioningBranchesRenameResponse200Reply,
	'branches.archive': vagentVersioningBranchesArchiveResponse200Reply,
	'branches.makeLive': vagentVersioningBranchesMakeLiveResponse200Reply,
	'drafts.get': vagentVersioningBranchesGetDraftResponse200Reply,
	'drafts.save': vagentVersioningBranchesUpdateDraftResponse200Reply,
	'drafts.discard': vagentVersioningBranchesDiscardDraftResponse200Reply,
	'drafts.publish': vagentVersioningBranchesPublishDraftResponse200Reply,
	'drafts.cancelPublish': vagentVersioningBranchesCancelPublishResponse200Reply,
	'calls.startTest': vagentVersioningBranchesTestCallResponse200Reply,
	'branches.listRevisions': vagentVersioningRevisionsListResponse200Reply,
	'branches.getRevision': vagentVersioningRevisionsGetResponse200Reply,
	'branches.restoreRevision': vagentVersioningRevisionsRestoreResponse200Reply,
	'branches.compare': vagentVersioningRevisionsDiffResponse200Reply,
	'agents.listTemplates': z.looseObject({
		status: flag.nullish(),
		data: z.array(
			vagentTemplateGetResponsesContentApplicationJsonSchemaDataItemsReply,
		),
	}),
	'agents.createFromTemplate':
		vagentTemplatesCreateAgentFromTemplateResponse201Reply,
	'calls.list': vcallsListResponse200Reply,
	'calls.getMany': vcallsSearchResponse200Reply,
	'calls.get': vcallsGetResponse200Reply,
	'calls.start': vcallsStartOutboundCallResponse200Reply,
	'calls.getRecording': vrecordingsGetResponse200Reply,
	'campaigns.list': vcampaignsListResponse200Reply,
	'campaigns.create': vcampaignsCreateResponse201Reply,
	'campaigns.createScheduled': vcampaignsCreateResponse201Reply,
	'campaigns.get': vcampaignsGetResponse200Reply,
	'campaigns.delete': z.looseObject({ status: flag }),
	'campaigns.start': vcampaignsStartOrResumeResponse202Reply,
	'campaigns.pause': z.looseObject({ status: flag }),
	'campaigns.exportPeople':
		vcampaignsExportCampaignResultsByAudienceMemberResponse200Reply,
	'campaigns.exportCalls': FileOutputSchema,
	'audiences.list': z.looseObject({
		status: flag.nullish(),
		data: z.array(
			vaudienceGetResponsesContentApplicationJsonSchemaDataItemsReply,
		),
	}),
	'audiences.create': vaudienceCreateAudienceWithCsvUploadResponse200Reply,
	'audiences.get': vaudienceGetResponse200Reply,
	'audiences.delete': vaudienceDeleteAudienceResponse200Reply,
	'audiences.listMembers': vaudienceGetAudienceMembersResponse200Reply,
	'audiences.addMembers': vaudienceAddAudienceMembersResponse200Reply,
	'audiences.deleteMembers': vaudienceDeleteAudienceMembersResponse200Reply,
	'audiences.searchMembers': vaudienceSearchAudienceMembersResponse200Reply,
	'numbers.list': vphoneNumbersListAllPhoneNumbersPlatformSipResponse200Reply,
	'numbers.searchAvailable': z.looseObject({
		status: flag.nullish(),
		data: z.array(
			vproductGetAvailableNumbersGetResponsesContentApplicationJsonSchemaDataItemsReply,
		),
	}),
	'numbers.getRentPrice':
		vphoneNumbersPreviewProratedRentalCostForRentingAphoneNumberTodayResponse200Reply,
	'numbers.rent': vphoneNumbersRentResponse200Reply,
	'numbers.release': vphoneNumbersReleaseResponse200Reply,
	'numbers.listInboundTrunks': z.looseObject({
		status: flag.nullish(),
		data: z.array(vsipInboundTrunkReply),
	}),
	'numbers.listOutboundTrunks': z.looseObject({
		status: flag.nullish(),
		data: z.array(vsipOutboundTrunkReply),
	}),
	'numbers.listOfAgent': vagentTelephonyListAnswersResponse200Reply,
	'numbers.attach': vagentTelephonyAttachAnswerResponse201Reply,
	'numbers.detach': vagentTelephonyDetachAnswerResponse200Reply,
	'numbers.setTransfer': vagentTelephonySetTransferSourceResponse200Reply,
	'knowledge.list': z.looseObject({
		status: flag.nullish(),
		data: z.array(vknowledgeBaseReply),
	}),
	'knowledge.create': vknowledgeBaseCreateResponse201Reply,
	'knowledge.get': vknowledgeBaseGetResponse200Reply,
	'knowledge.update': z.looseObject({ status: flag }),
	'knowledge.delete': z.looseObject({ status: flag }),
	'knowledge.listFiles': z.looseObject({
		status: flag.nullish(),
		data: z.array(vknowledgeBaseItemReply),
	}),
	'knowledge.deleteFile': z.looseObject({ status: flag }),
	'knowledge.uploadFile': z.looseObject({ status: flag }),
	'knowledge.listSitemap': vknowledgeBaseExtractSitemapUrlsResponse200Reply,
	'knowledge.addPages': vknowledgeBaseScrapeUrlsResponse200Reply,
	'knowledge.listPages': z.looseObject({
		status: flag.nullish(),
		data: z.array(
			vknowledgebaseIdScrapedUrlsGetResponsesContentApplicationJsonSchemaDataItemsReply,
		),
	}),
	'knowledge.deletePage': z.looseObject({ status: flag }),
	'tools.list': z.looseObject({
		status: flag.nullish(),
		data: z.array(vtoolResourceReply),
	}),
	'tools.create': vtoolsCreateToolResponse201Reply,
	'tools.update': vtoolsUpdateToolResponse200Reply,
	'tools.delete': vtoolsDeleteToolResponse200Reply,
	'tools.duplicate': vtoolsDuplicateToolResponse201Reply,
	'tools.listSecrets': z.looseObject({
		status: flag.nullish(),
		data: z.array(vsecretReply),
	}),
	'agents.listMetricTemplates': z.looseObject({
		status: flag.nullish(),
		data: z.array(
			vdispositionMetricTemplatesGetResponsesContentApplicationJsonSchemaDataItemsReply,
		),
	}),
	'analytics.getCredits': vanalyticsGetUsageTimeseriesResponse200Reply,
	'analytics.getSummary': vanalyticsGetAnalyticsSummaryResponse200Reply,
	'analytics.getVolume': vanalyticsGetCallVolumeTimeseriesResponse200Reply,
	'analytics.getNumbers': vanalyticsGetPickupRateByNumberResponse200Reply,
	'analytics.getHours': vanalyticsGetHourlyPerformanceResponse200Reply,
	'analytics.getOutcomes': vanalyticsGetCallOutcomesTimeseriesResponse200Reply,
	'analytics.getDurations': vanalyticsGetDurationStatsResponse200Reply,
	'analytics.getWeeks': vanalyticsGetWeeklyTrendsResponse200Reply,
	'analytics.getAgents': vanalyticsGetAgentPerformanceResponse200Reply,
	'analytics.getBusyMinutes': vanalyticsGetAnalyticsConcurrencyResponse200Reply,
	'analytics.getDay': vanalyticsGetDailyCallSummaryResponse200Reply,
	'analytics.getAttempts': vanalyticsGetAttemptCohortResponse200Reply,
	'webhooks.list': vwebhooksGetWebhooksResponse200Reply,
	'account.getConcurrency': vconcurrencyGetConcurrencyResponse200Reply,
	'account.setConcurrency':
		vconcurrencyUpdateConcurrencyReservationsResponse200Reply,
	'account.getBalance': z.looseObject({
		success: flag.nullish(),
		data: vbillingBalanceResponseDataReply,
	}),
	'account.listCredits': z.looseObject({
		success: flag.nullish(),
		data: vbillingLedgerResponseDataReply,
	}),
	'account.getSpend': z.looseObject({
		success: flag.nullish(),
		data: vbillingUsageBreakdownResponseDataReply,
	}),
	'account.listInvoices': z.looseObject({
		success: flag.nullish(),
		data: vbillingInvoiceListResponseDataReply,
	}),
	'account.getInvoicePdf': z.looseObject({
		success: flag.nullish(),
		data: vbillingInvoicePdfResponseDataReply,
	}),
	'account.get': vuserGetUserDetailsResponse200Reply,
	'account.getPlan': vuserGetSubscriptionResponse200Reply,
	'calls.listRetries': vconversationsListRetryAttemptsResponse200Reply,
	'calls.stop': vabortCallResponseReply,
	'calls.listDoNotCall': vdncListResponse200Reply,
	'speech.create': FileOutputSchema,
	'voices.list': z.looseObject({
		voices: z.array(
			mwavesV1ModelGetVoicesGetResponsesContentApplicationJsonSchemaVoicesItemsReply,
		),
	}),
	'voices.listClones': z.looseObject({
		data: z.array(
			mwavesV1VoiceCloningGetResponsesContentApplicationJsonSchemaDataItemsReply,
		),
	}),
	'voices.clone': mvoiceCloningCreateVoiceCloneResponse200Reply,
	'pronunciations.list': z.array(mpronunciationDictReply),
	'pronunciations.create': z.looseObject({
		id: text,
		name: text.nullish(),
		items: z.array(mpronunciationItemReply).nullish(),
		createdAt: text.nullish(),
	}),
	'pronunciations.update': z.looseObject({
		id: text,
		name: text.nullish(),
		items: z.array(mpronunciationItemReply).nullish(),
	}),
	'pronunciations.delete': z.looseObject({ id: text, deleted: flag.nullish() }),
	'speech.transcribe': z.union([
		mtranscriptionResponseReply,
		masyncAcceptedReply,
	]),
	'account.getModelUsage': z.looseObject({
		rows: z.array(musageBreakdownResponseRowsItemsReply),
	}),
};
