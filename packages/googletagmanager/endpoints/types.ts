// Generated from Google Discovery documents.
export type In_tagmanager_AccountAccess = {
	permission?: 'accountPermissionUnspecified' | 'noAccess' | 'user' | 'admin';
};
export type In_tagmanager_AccountFeatures = {
	supportUserPermissions?: boolean;
	supportMultipleContainers?: boolean;
};
export type In_tagmanager_BuiltInVariable = {
	containerId?: string;
	accountId?: string;
	type?:
		| 'builtInVariableTypeUnspecified'
		| 'pageUrl'
		| 'pageHostname'
		| 'pagePath'
		| 'referrer'
		| 'event'
		| 'clickElement'
		| 'clickClasses'
		| 'clickId'
		| 'clickTarget'
		| 'clickUrl'
		| 'clickText'
		| 'firstPartyServingUrl'
		| 'formElement'
		| 'formClasses'
		| 'formId'
		| 'formTarget'
		| 'formUrl'
		| 'formText'
		| 'errorMessage'
		| 'errorUrl'
		| 'errorLine'
		| 'newHistoryUrl'
		| 'oldHistoryUrl'
		| 'newHistoryFragment'
		| 'oldHistoryFragment'
		| 'newHistoryState'
		| 'oldHistoryState'
		| 'historySource'
		| 'containerVersion'
		| 'debugMode'
		| 'randomNumber'
		| 'containerId'
		| 'appId'
		| 'appName'
		| 'appVersionCode'
		| 'appVersionName'
		| 'language'
		| 'osVersion'
		| 'platform'
		| 'sdkVersion'
		| 'deviceName'
		| 'resolution'
		| 'advertiserId'
		| 'advertisingTrackingEnabled'
		| 'htmlId'
		| 'environmentName'
		| 'ampBrowserLanguage'
		| 'ampCanonicalPath'
		| 'ampCanonicalUrl'
		| 'ampCanonicalHost'
		| 'ampReferrer'
		| 'ampTitle'
		| 'ampClientId'
		| 'ampClientTimezone'
		| 'ampClientTimestamp'
		| 'ampClientScreenWidth'
		| 'ampClientScreenHeight'
		| 'ampClientScrollX'
		| 'ampClientScrollY'
		| 'ampClientMaxScrollX'
		| 'ampClientMaxScrollY'
		| 'ampTotalEngagedTime'
		| 'ampPageViewId'
		| 'ampPageLoadTime'
		| 'ampPageDownloadTime'
		| 'ampGtmEvent'
		| 'eventName'
		| 'firebaseEventParameterCampaign'
		| 'firebaseEventParameterCampaignAclid'
		| 'firebaseEventParameterCampaignAnid'
		| 'firebaseEventParameterCampaignClickTimestamp'
		| 'firebaseEventParameterCampaignContent'
		| 'firebaseEventParameterCampaignCp1'
		| 'firebaseEventParameterCampaignGclid'
		| 'firebaseEventParameterCampaignSource'
		| 'firebaseEventParameterCampaignTerm'
		| 'firebaseEventParameterCurrency'
		| 'firebaseEventParameterDynamicLinkAcceptTime'
		| 'firebaseEventParameterDynamicLinkLinkid'
		| 'firebaseEventParameterNotificationMessageDeviceTime'
		| 'firebaseEventParameterNotificationMessageId'
		| 'firebaseEventParameterNotificationMessageName'
		| 'firebaseEventParameterNotificationMessageTime'
		| 'firebaseEventParameterNotificationTopic'
		| 'firebaseEventParameterPreviousAppVersion'
		| 'firebaseEventParameterPreviousOsVersion'
		| 'firebaseEventParameterPrice'
		| 'firebaseEventParameterProductId'
		| 'firebaseEventParameterQuantity'
		| 'firebaseEventParameterValue'
		| 'videoProvider'
		| 'videoUrl'
		| 'videoTitle'
		| 'videoDuration'
		| 'videoPercent'
		| 'videoVisible'
		| 'videoStatus'
		| 'videoCurrentTime'
		| 'scrollDepthThreshold'
		| 'scrollDepthUnits'
		| 'scrollDepthDirection'
		| 'elementVisibilityRatio'
		| 'elementVisibilityTime'
		| 'elementVisibilityFirstTime'
		| 'elementVisibilityRecentTime'
		| 'requestPath'
		| 'requestMethod'
		| 'clientName'
		| 'queryString'
		| 'serverPageLocationUrl'
		| 'serverPageLocationPath'
		| 'serverPageLocationHostname'
		| 'visitorRegion'
		| 'analyticsClientId'
		| 'analyticsSessionId'
		| 'analyticsSessionNumber';
	workspaceId?: string;
	path?: string;
	name?: string;
};
export type In_tagmanager_Client = {
	type?: string;
	clientId?: string;
	parameter?: Array<In_tagmanager_Parameter>;
	fingerprint?: string;
	notes?: string;
	accountId?: string;
	priority?: number;
	path?: string;
	name?: string;
	workspaceId?: string;
	tagManagerUrl?: string;
	containerId?: string;
	parentFolderId?: string;
};
export type In_tagmanager_Condition = {
	parameter?: Array<In_tagmanager_Parameter>;
	type?:
		| 'conditionTypeUnspecified'
		| 'equals'
		| 'contains'
		| 'startsWith'
		| 'endsWith'
		| 'matchRegex'
		| 'greater'
		| 'greaterOrEquals'
		| 'less'
		| 'lessOrEquals'
		| 'cssSelector'
		| 'urlMatches';
};
export type In_tagmanager_Container = {
	taggingServerUrls?: Array<string>;
	path?: string;
	name?: string;
	tagIds?: Array<string>;
	domainName?: Array<string>;
	containerId?: string;
	usageContext?: Array<
		| 'usageContextUnspecified'
		| 'web'
		| 'android'
		| 'ios'
		| 'androidSdk5'
		| 'iosSdk5'
		| 'amp'
		| 'server'
	>;
	fingerprint?: string;
	accountId?: string;
	tagManagerUrl?: string;
	publicId?: string;
	features?: In_tagmanager_ContainerFeatures;
	notes?: string;
};
export type In_tagmanager_ContainerAccess = {
	containerId?: string;
	permission?:
		| 'containerPermissionUnspecified'
		| 'noAccess'
		| 'read'
		| 'edit'
		| 'approve'
		| 'publish';
};
export type In_tagmanager_ContainerFeatures = {
	supportUserPermissions?: boolean;
	supportEnvironments?: boolean;
	supportWorkspaces?: boolean;
	supportTags?: boolean;
	supportVersions?: boolean;
	supportBuiltInVariables?: boolean;
	supportZones?: boolean;
	supportClients?: boolean;
	supportVariables?: boolean;
	supportGtagConfigs?: boolean;
	supportTransformations?: boolean;
	supportTriggers?: boolean;
	supportTemplates?: boolean;
	supportFolders?: boolean;
};
export type In_tagmanager_CustomTemplate = {
	templateData?: string;
	workspaceId?: string;
	fingerprint?: string;
	path?: string;
	name?: string;
	accountId?: string;
	tagManagerUrl?: string;
	templateId?: string;
	containerId?: string;
	galleryReference?: In_tagmanager_GalleryReference;
};
export type In_tagmanager_Entity = {
	zone?: In_tagmanager_Zone;
	changeStatus?:
		| 'changeStatusUnspecified'
		| 'none'
		| 'added'
		| 'deleted'
		| 'updated';
	customTemplate?: In_tagmanager_CustomTemplate;
	trigger?: In_tagmanager_Trigger;
	variable?: In_tagmanager_Variable;
	tag?: In_tagmanager_Tag;
	folder?: In_tagmanager_Folder;
	client?: In_tagmanager_Client;
	gtagConfig?: In_tagmanager_GtagConfig;
	transformation?: In_tagmanager_Transformation;
	builtInVariable?: In_tagmanager_BuiltInVariable;
};
export type In_tagmanager_Folder = {
	path?: string;
	name?: string;
	workspaceId?: string;
	fingerprint?: string;
	accountId?: string;
	containerId?: string;
	folderId?: string;
	notes?: string;
	tagManagerUrl?: string;
};
export type In_tagmanager_GalleryReference = {
	signature?: string;
	repository?: string;
	host?: string;
	templateDeveloperId?: string;
	isModified?: boolean;
	version?: string;
	galleryTemplateId?: string;
	owner?: string;
};
export type In_tagmanager_GtagConfig = {
	workspaceId?: string;
	fingerprint?: string;
	gtagConfigId?: string;
	path?: string;
	accountId?: string;
	type?: string;
	parameter?: Array<In_tagmanager_Parameter>;
	containerId?: string;
	tagManagerUrl?: string;
};
export type In_tagmanager_Parameter = {
	value?: string;
	key?: string;
	map?: Array<In_tagmanager_Parameter>;
	type?:
		| 'typeUnspecified'
		| 'template'
		| 'integer'
		| 'boolean'
		| 'list'
		| 'map'
		| 'triggerReference'
		| 'tagReference';
	list?: Array<In_tagmanager_Parameter>;
	isWeakReference?: boolean;
};
export type In_tagmanager_SetupTag = {
	tagName?: string;
	stopOnSetupFailure?: boolean;
};
export type In_tagmanager_Tag = {
	scheduleEndMs?: string;
	path?: string;
	name?: string;
	tagManagerUrl?: string;
	tagFiringOption?:
		| 'tagFiringOptionUnspecified'
		| 'unlimited'
		| 'oncePerEvent'
		| 'oncePerLoad';
	type?: string;
	monitoringMetadata?: In_tagmanager_Parameter;
	parameter?: Array<In_tagmanager_Parameter>;
	monitoringMetadataTagNameKey?: string;
	blockingTriggerId?: Array<string>;
	paused?: boolean;
	parentFolderId?: string;
	teardownTag?: Array<In_tagmanager_TeardownTag>;
	notes?: string;
	priority?: In_tagmanager_Parameter;
	containerId?: string;
	liveOnly?: boolean;
	scheduleStartMs?: string;
	firingTriggerId?: Array<string>;
	tagId?: string;
	workspaceId?: string;
	setupTag?: Array<In_tagmanager_SetupTag>;
	consentSettings?: In_tagmanager_TagConsentSetting;
	accountId?: string;
	fingerprint?: string;
};
export type In_tagmanager_TagConsentSetting = {
	consentStatus?: 'notSet' | 'notNeeded' | 'needed';
	consentType?: In_tagmanager_Parameter;
};
export type In_tagmanager_TeardownTag = {
	tagName?: string;
	stopTeardownOnFailure?: boolean;
};
export type In_tagmanager_Transformation = {
	parameter?: Array<In_tagmanager_Parameter>;
	containerId?: string;
	tagManagerUrl?: string;
	transformationId?: string;
	path?: string;
	name?: string;
	notes?: string;
	accountId?: string;
	type?: string;
	parentFolderId?: string;
	workspaceId?: string;
	fingerprint?: string;
};
export type In_tagmanager_Trigger = {
	workspaceId?: string;
	totalTimeMinMilliseconds?: In_tagmanager_Parameter;
	selector?: In_tagmanager_Parameter;
	path?: string;
	name?: string;
	visibilitySelector?: In_tagmanager_Parameter;
	containerId?: string;
	maxTimerLengthSeconds?: In_tagmanager_Parameter;
	visiblePercentageMin?: In_tagmanager_Parameter;
	uniqueTriggerId?: In_tagmanager_Parameter;
	waitForTagsTimeout?: In_tagmanager_Parameter;
	fingerprint?: string;
	visiblePercentageMax?: In_tagmanager_Parameter;
	checkValidation?: In_tagmanager_Parameter;
	verticalScrollPercentageList?: In_tagmanager_Parameter;
	type?:
		| 'eventTypeUnspecified'
		| 'pageview'
		| 'domReady'
		| 'windowLoaded'
		| 'customEvent'
		| 'triggerGroup'
		| 'init'
		| 'consentInit'
		| 'serverPageview'
		| 'always'
		| 'firebaseAppException'
		| 'firebaseAppUpdate'
		| 'firebaseCampaign'
		| 'firebaseFirstOpen'
		| 'firebaseInAppPurchase'
		| 'firebaseNotificationDismiss'
		| 'firebaseNotificationForeground'
		| 'firebaseNotificationOpen'
		| 'firebaseNotificationReceive'
		| 'firebaseOsUpdate'
		| 'firebaseSessionStart'
		| 'firebaseUserEngagement'
		| 'formSubmission'
		| 'click'
		| 'linkClick'
		| 'jsError'
		| 'historyChange'
		| 'timer'
		| 'ampClick'
		| 'ampTimer'
		| 'ampScroll'
		| 'ampVisibility'
		| 'youTubeVideo'
		| 'scrollDepth'
		| 'elementVisibility';
	eventName?: In_tagmanager_Parameter;
	parameter?: Array<In_tagmanager_Parameter>;
	triggerId?: string;
	notes?: string;
	waitForTags?: In_tagmanager_Parameter;
	limit?: In_tagmanager_Parameter;
	filter?: Array<In_tagmanager_Condition>;
	horizontalScrollPercentageList?: In_tagmanager_Parameter;
	autoEventFilter?: Array<In_tagmanager_Condition>;
	accountId?: string;
	customEventFilter?: Array<In_tagmanager_Condition>;
	tagManagerUrl?: string;
	parentFolderId?: string;
	continuousTimeMinMilliseconds?: In_tagmanager_Parameter;
	interval?: In_tagmanager_Parameter;
	intervalSeconds?: In_tagmanager_Parameter;
};
export type In_tagmanager_Variable = {
	notes?: string;
	containerId?: string;
	workspaceId?: string;
	scheduleStartMs?: string;
	path?: string;
	name?: string;
	variableId?: string;
	tagManagerUrl?: string;
	scheduleEndMs?: string;
	enablingTriggerId?: Array<string>;
	parentFolderId?: string;
	formatValue?: In_tagmanager_VariableFormatValue;
	accountId?: string;
	fingerprint?: string;
	disablingTriggerId?: Array<string>;
	type?: string;
	parameter?: Array<In_tagmanager_Parameter>;
};
export type In_tagmanager_VariableFormatValue = {
	convertFalseToValue?: In_tagmanager_Parameter;
	convertNullToValue?: In_tagmanager_Parameter;
	convertToNumber?:
		| 'decimalSeparatorTypeUnspecified'
		| 'period'
		| 'comma'
		| 'automatic';
	convertToBoolean?: boolean;
	caseConversionType?: 'none' | 'lowercase' | 'uppercase';
	convertUndefinedToValue?: In_tagmanager_Parameter;
	convertTrueToValue?: In_tagmanager_Parameter;
};
export type In_tagmanager_Zone = {
	accountId?: string;
	zoneId?: string;
	boundary?: In_tagmanager_ZoneBoundary;
	tagManagerUrl?: string;
	containerId?: string;
	typeRestriction?: In_tagmanager_ZoneTypeRestriction;
	notes?: string;
	childContainer?: Array<In_tagmanager_ZoneChildContainer>;
	workspaceId?: string;
	fingerprint?: string;
	path?: string;
	name?: string;
};
export type In_tagmanager_ZoneBoundary = {
	condition?: Array<In_tagmanager_Condition>;
	customEvaluationTriggerId?: Array<string>;
};
export type In_tagmanager_ZoneChildContainer = {
	publicId?: string;
	nickname?: string;
};
export type In_tagmanager_ZoneTypeRestriction = {
	enable?: boolean;
	whitelistedTypeId?: Array<string>;
};

export type GoogleTagManagerEndpointInputs = {
	'accounts.get': { path: string };
	'accounts.list': { pageToken?: string; includeGoogleTags?: boolean };
	'accounts.update': {
		fingerprint?: string;
		path: string;
		body: {
			path?: string;
			name?: string;
			features?: In_tagmanager_AccountFeatures;
			fingerprint?: string;
			accountId?: string;
			shareData?: boolean;
			tagManagerUrl?: string;
		};
	};
	'builtInVariables.create': {
		type?: Array<
			| 'builtInVariableTypeUnspecified'
			| 'pageUrl'
			| 'pageHostname'
			| 'pagePath'
			| 'referrer'
			| 'event'
			| 'clickElement'
			| 'clickClasses'
			| 'clickId'
			| 'clickTarget'
			| 'clickUrl'
			| 'clickText'
			| 'firstPartyServingUrl'
			| 'formElement'
			| 'formClasses'
			| 'formId'
			| 'formTarget'
			| 'formUrl'
			| 'formText'
			| 'errorMessage'
			| 'errorUrl'
			| 'errorLine'
			| 'newHistoryUrl'
			| 'oldHistoryUrl'
			| 'newHistoryFragment'
			| 'oldHistoryFragment'
			| 'newHistoryState'
			| 'oldHistoryState'
			| 'historySource'
			| 'containerVersion'
			| 'debugMode'
			| 'randomNumber'
			| 'containerId'
			| 'appId'
			| 'appName'
			| 'appVersionCode'
			| 'appVersionName'
			| 'language'
			| 'osVersion'
			| 'platform'
			| 'sdkVersion'
			| 'deviceName'
			| 'resolution'
			| 'advertiserId'
			| 'advertisingTrackingEnabled'
			| 'htmlId'
			| 'environmentName'
			| 'ampBrowserLanguage'
			| 'ampCanonicalPath'
			| 'ampCanonicalUrl'
			| 'ampCanonicalHost'
			| 'ampReferrer'
			| 'ampTitle'
			| 'ampClientId'
			| 'ampClientTimezone'
			| 'ampClientTimestamp'
			| 'ampClientScreenWidth'
			| 'ampClientScreenHeight'
			| 'ampClientScrollX'
			| 'ampClientScrollY'
			| 'ampClientMaxScrollX'
			| 'ampClientMaxScrollY'
			| 'ampTotalEngagedTime'
			| 'ampPageViewId'
			| 'ampPageLoadTime'
			| 'ampPageDownloadTime'
			| 'ampGtmEvent'
			| 'eventName'
			| 'firebaseEventParameterCampaign'
			| 'firebaseEventParameterCampaignAclid'
			| 'firebaseEventParameterCampaignAnid'
			| 'firebaseEventParameterCampaignClickTimestamp'
			| 'firebaseEventParameterCampaignContent'
			| 'firebaseEventParameterCampaignCp1'
			| 'firebaseEventParameterCampaignGclid'
			| 'firebaseEventParameterCampaignSource'
			| 'firebaseEventParameterCampaignTerm'
			| 'firebaseEventParameterCurrency'
			| 'firebaseEventParameterDynamicLinkAcceptTime'
			| 'firebaseEventParameterDynamicLinkLinkid'
			| 'firebaseEventParameterNotificationMessageDeviceTime'
			| 'firebaseEventParameterNotificationMessageId'
			| 'firebaseEventParameterNotificationMessageName'
			| 'firebaseEventParameterNotificationMessageTime'
			| 'firebaseEventParameterNotificationTopic'
			| 'firebaseEventParameterPreviousAppVersion'
			| 'firebaseEventParameterPreviousOsVersion'
			| 'firebaseEventParameterPrice'
			| 'firebaseEventParameterProductId'
			| 'firebaseEventParameterQuantity'
			| 'firebaseEventParameterValue'
			| 'videoProvider'
			| 'videoUrl'
			| 'videoTitle'
			| 'videoDuration'
			| 'videoPercent'
			| 'videoVisible'
			| 'videoStatus'
			| 'videoCurrentTime'
			| 'scrollDepthThreshold'
			| 'scrollDepthUnits'
			| 'scrollDepthDirection'
			| 'elementVisibilityRatio'
			| 'elementVisibilityTime'
			| 'elementVisibilityFirstTime'
			| 'elementVisibilityRecentTime'
			| 'requestPath'
			| 'requestMethod'
			| 'clientName'
			| 'queryString'
			| 'serverPageLocationUrl'
			| 'serverPageLocationPath'
			| 'serverPageLocationHostname'
			| 'visitorRegion'
			| 'analyticsClientId'
			| 'analyticsSessionId'
			| 'analyticsSessionNumber'
		>;
		parent: string;
	};
	'builtInVariables.delete': {
		path: string;
		type?: Array<
			| 'builtInVariableTypeUnspecified'
			| 'pageUrl'
			| 'pageHostname'
			| 'pagePath'
			| 'referrer'
			| 'event'
			| 'clickElement'
			| 'clickClasses'
			| 'clickId'
			| 'clickTarget'
			| 'clickUrl'
			| 'clickText'
			| 'firstPartyServingUrl'
			| 'formElement'
			| 'formClasses'
			| 'formId'
			| 'formTarget'
			| 'formUrl'
			| 'formText'
			| 'errorMessage'
			| 'errorUrl'
			| 'errorLine'
			| 'newHistoryUrl'
			| 'oldHistoryUrl'
			| 'newHistoryFragment'
			| 'oldHistoryFragment'
			| 'newHistoryState'
			| 'oldHistoryState'
			| 'historySource'
			| 'containerVersion'
			| 'debugMode'
			| 'randomNumber'
			| 'containerId'
			| 'appId'
			| 'appName'
			| 'appVersionCode'
			| 'appVersionName'
			| 'language'
			| 'osVersion'
			| 'platform'
			| 'sdkVersion'
			| 'deviceName'
			| 'resolution'
			| 'advertiserId'
			| 'advertisingTrackingEnabled'
			| 'htmlId'
			| 'environmentName'
			| 'ampBrowserLanguage'
			| 'ampCanonicalPath'
			| 'ampCanonicalUrl'
			| 'ampCanonicalHost'
			| 'ampReferrer'
			| 'ampTitle'
			| 'ampClientId'
			| 'ampClientTimezone'
			| 'ampClientTimestamp'
			| 'ampClientScreenWidth'
			| 'ampClientScreenHeight'
			| 'ampClientScrollX'
			| 'ampClientScrollY'
			| 'ampClientMaxScrollX'
			| 'ampClientMaxScrollY'
			| 'ampTotalEngagedTime'
			| 'ampPageViewId'
			| 'ampPageLoadTime'
			| 'ampPageDownloadTime'
			| 'ampGtmEvent'
			| 'eventName'
			| 'firebaseEventParameterCampaign'
			| 'firebaseEventParameterCampaignAclid'
			| 'firebaseEventParameterCampaignAnid'
			| 'firebaseEventParameterCampaignClickTimestamp'
			| 'firebaseEventParameterCampaignContent'
			| 'firebaseEventParameterCampaignCp1'
			| 'firebaseEventParameterCampaignGclid'
			| 'firebaseEventParameterCampaignSource'
			| 'firebaseEventParameterCampaignTerm'
			| 'firebaseEventParameterCurrency'
			| 'firebaseEventParameterDynamicLinkAcceptTime'
			| 'firebaseEventParameterDynamicLinkLinkid'
			| 'firebaseEventParameterNotificationMessageDeviceTime'
			| 'firebaseEventParameterNotificationMessageId'
			| 'firebaseEventParameterNotificationMessageName'
			| 'firebaseEventParameterNotificationMessageTime'
			| 'firebaseEventParameterNotificationTopic'
			| 'firebaseEventParameterPreviousAppVersion'
			| 'firebaseEventParameterPreviousOsVersion'
			| 'firebaseEventParameterPrice'
			| 'firebaseEventParameterProductId'
			| 'firebaseEventParameterQuantity'
			| 'firebaseEventParameterValue'
			| 'videoProvider'
			| 'videoUrl'
			| 'videoTitle'
			| 'videoDuration'
			| 'videoPercent'
			| 'videoVisible'
			| 'videoStatus'
			| 'videoCurrentTime'
			| 'scrollDepthThreshold'
			| 'scrollDepthUnits'
			| 'scrollDepthDirection'
			| 'elementVisibilityRatio'
			| 'elementVisibilityTime'
			| 'elementVisibilityFirstTime'
			| 'elementVisibilityRecentTime'
			| 'requestPath'
			| 'requestMethod'
			| 'clientName'
			| 'queryString'
			| 'serverPageLocationUrl'
			| 'serverPageLocationPath'
			| 'serverPageLocationHostname'
			| 'visitorRegion'
			| 'analyticsClientId'
			| 'analyticsSessionId'
			| 'analyticsSessionNumber'
		>;
	};
	'builtInVariables.list': { pageToken?: string; parent: string };
	'builtInVariables.revert': {
		type?:
			| 'builtInVariableTypeUnspecified'
			| 'pageUrl'
			| 'pageHostname'
			| 'pagePath'
			| 'referrer'
			| 'event'
			| 'clickElement'
			| 'clickClasses'
			| 'clickId'
			| 'clickTarget'
			| 'clickUrl'
			| 'clickText'
			| 'firstPartyServingUrl'
			| 'formElement'
			| 'formClasses'
			| 'formId'
			| 'formTarget'
			| 'formUrl'
			| 'formText'
			| 'errorMessage'
			| 'errorUrl'
			| 'errorLine'
			| 'newHistoryUrl'
			| 'oldHistoryUrl'
			| 'newHistoryFragment'
			| 'oldHistoryFragment'
			| 'newHistoryState'
			| 'oldHistoryState'
			| 'historySource'
			| 'containerVersion'
			| 'debugMode'
			| 'randomNumber'
			| 'containerId'
			| 'appId'
			| 'appName'
			| 'appVersionCode'
			| 'appVersionName'
			| 'language'
			| 'osVersion'
			| 'platform'
			| 'sdkVersion'
			| 'deviceName'
			| 'resolution'
			| 'advertiserId'
			| 'advertisingTrackingEnabled'
			| 'htmlId'
			| 'environmentName'
			| 'ampBrowserLanguage'
			| 'ampCanonicalPath'
			| 'ampCanonicalUrl'
			| 'ampCanonicalHost'
			| 'ampReferrer'
			| 'ampTitle'
			| 'ampClientId'
			| 'ampClientTimezone'
			| 'ampClientTimestamp'
			| 'ampClientScreenWidth'
			| 'ampClientScreenHeight'
			| 'ampClientScrollX'
			| 'ampClientScrollY'
			| 'ampClientMaxScrollX'
			| 'ampClientMaxScrollY'
			| 'ampTotalEngagedTime'
			| 'ampPageViewId'
			| 'ampPageLoadTime'
			| 'ampPageDownloadTime'
			| 'ampGtmEvent'
			| 'eventName'
			| 'firebaseEventParameterCampaign'
			| 'firebaseEventParameterCampaignAclid'
			| 'firebaseEventParameterCampaignAnid'
			| 'firebaseEventParameterCampaignClickTimestamp'
			| 'firebaseEventParameterCampaignContent'
			| 'firebaseEventParameterCampaignCp1'
			| 'firebaseEventParameterCampaignGclid'
			| 'firebaseEventParameterCampaignSource'
			| 'firebaseEventParameterCampaignTerm'
			| 'firebaseEventParameterCurrency'
			| 'firebaseEventParameterDynamicLinkAcceptTime'
			| 'firebaseEventParameterDynamicLinkLinkid'
			| 'firebaseEventParameterNotificationMessageDeviceTime'
			| 'firebaseEventParameterNotificationMessageId'
			| 'firebaseEventParameterNotificationMessageName'
			| 'firebaseEventParameterNotificationMessageTime'
			| 'firebaseEventParameterNotificationTopic'
			| 'firebaseEventParameterPreviousAppVersion'
			| 'firebaseEventParameterPreviousOsVersion'
			| 'firebaseEventParameterPrice'
			| 'firebaseEventParameterProductId'
			| 'firebaseEventParameterQuantity'
			| 'firebaseEventParameterValue'
			| 'videoProvider'
			| 'videoUrl'
			| 'videoTitle'
			| 'videoDuration'
			| 'videoPercent'
			| 'videoVisible'
			| 'videoStatus'
			| 'videoCurrentTime'
			| 'scrollDepthThreshold'
			| 'scrollDepthUnits'
			| 'scrollDepthDirection'
			| 'elementVisibilityRatio'
			| 'elementVisibilityTime'
			| 'elementVisibilityFirstTime'
			| 'elementVisibilityRecentTime'
			| 'requestPath'
			| 'requestMethod'
			| 'clientName'
			| 'queryString'
			| 'serverPageLocationUrl'
			| 'serverPageLocationPath'
			| 'serverPageLocationHostname'
			| 'visitorRegion'
			| 'analyticsClientId'
			| 'analyticsSessionId'
			| 'analyticsSessionNumber';
		path: string;
	};
	'clients.create': {
		parent: string;
		body: {
			type?: string;
			clientId?: string;
			parameter?: Array<In_tagmanager_Parameter>;
			fingerprint?: string;
			notes?: string;
			accountId?: string;
			priority?: number;
			path?: string;
			name?: string;
			workspaceId?: string;
			tagManagerUrl?: string;
			containerId?: string;
			parentFolderId?: string;
		};
	};
	'clients.delete': { path: string };
	'clients.get': { path: string };
	'clients.list': { pageToken?: string; parent: string };
	'clients.revert': { fingerprint?: string; path: string };
	'clients.update': {
		path: string;
		fingerprint?: string;
		body: {
			type?: string;
			clientId?: string;
			parameter?: Array<In_tagmanager_Parameter>;
			fingerprint?: string;
			notes?: string;
			accountId?: string;
			priority?: number;
			path?: string;
			name?: string;
			workspaceId?: string;
			tagManagerUrl?: string;
			containerId?: string;
			parentFolderId?: string;
		};
	};
	'containers.create': {
		parent: string;
		body: {
			taggingServerUrls?: Array<string>;
			path?: string;
			name?: string;
			tagIds?: Array<string>;
			domainName?: Array<string>;
			containerId?: string;
			usageContext?: Array<
				| 'usageContextUnspecified'
				| 'web'
				| 'android'
				| 'ios'
				| 'androidSdk5'
				| 'iosSdk5'
				| 'amp'
				| 'server'
			>;
			fingerprint?: string;
			accountId?: string;
			tagManagerUrl?: string;
			publicId?: string;
			features?: In_tagmanager_ContainerFeatures;
			notes?: string;
		};
	};
	'containers.delete': { path: string };
	'containers.get': { path: string };
	'containers.getSnippet': { path: string };
	'containers.list': { pageToken?: string; parent: string };
	'containers.lookup': { tagId?: string; destinationId?: string };
	'containers.update': {
		fingerprint?: string;
		path: string;
		body: {
			taggingServerUrls?: Array<string>;
			path?: string;
			name?: string;
			tagIds?: Array<string>;
			domainName?: Array<string>;
			containerId?: string;
			usageContext?: Array<
				| 'usageContextUnspecified'
				| 'web'
				| 'android'
				| 'ios'
				| 'androidSdk5'
				| 'iosSdk5'
				| 'amp'
				| 'server'
			>;
			fingerprint?: string;
			accountId?: string;
			tagManagerUrl?: string;
			publicId?: string;
			features?: In_tagmanager_ContainerFeatures;
			notes?: string;
		};
	};
	'destinations.list': { parent: string };
	'environments.create': {
		parent: string;
		body: {
			workspaceId?: string;
			url?: string;
			authorizationTimestamp?: string;
			type?: 'user' | 'live' | 'latest' | 'workspace';
			containerId?: string;
			containerVersionId?: string;
			tagManagerUrl?: string;
			fingerprint?: string;
			enableDebug?: boolean;
			accountId?: string;
			path?: string;
			name?: string;
			environmentId?: string;
			authorizationCode?: string;
			description?: string;
		};
	};
	'environments.delete': { path: string };
	'environments.get': { path: string };
	'environments.list': { pageToken?: string; parent: string };
	'environments.reauthorize': {
		path: string;
		body: {
			workspaceId?: string;
			url?: string;
			authorizationTimestamp?: string;
			type?: 'user' | 'live' | 'latest' | 'workspace';
			containerId?: string;
			containerVersionId?: string;
			tagManagerUrl?: string;
			fingerprint?: string;
			enableDebug?: boolean;
			accountId?: string;
			path?: string;
			name?: string;
			environmentId?: string;
			authorizationCode?: string;
			description?: string;
		};
	};
	'environments.update': {
		fingerprint?: string;
		path: string;
		body: {
			workspaceId?: string;
			url?: string;
			authorizationTimestamp?: string;
			type?: 'user' | 'live' | 'latest' | 'workspace';
			containerId?: string;
			containerVersionId?: string;
			tagManagerUrl?: string;
			fingerprint?: string;
			enableDebug?: boolean;
			accountId?: string;
			path?: string;
			name?: string;
			environmentId?: string;
			authorizationCode?: string;
			description?: string;
		};
	};
	'folders.create': {
		parent: string;
		body: {
			path?: string;
			name?: string;
			workspaceId?: string;
			fingerprint?: string;
			accountId?: string;
			containerId?: string;
			folderId?: string;
			notes?: string;
			tagManagerUrl?: string;
		};
	};
	'folders.delete': { path: string };
	'folders.get': { path: string };
	'folders.list': { parent: string; pageToken?: string };
	'folders.listEntities': { pageToken?: string; path: string };
	'folders.moveEntities': {
		triggerId?: Array<string>;
		path: string;
		tagId?: Array<string>;
		variableId?: Array<string>;
		body: {
			path?: string;
			name?: string;
			workspaceId?: string;
			fingerprint?: string;
			accountId?: string;
			containerId?: string;
			folderId?: string;
			notes?: string;
			tagManagerUrl?: string;
		};
	};
	'folders.revert': { path: string; fingerprint?: string };
	'folders.update': {
		path: string;
		fingerprint?: string;
		body: {
			path?: string;
			name?: string;
			workspaceId?: string;
			fingerprint?: string;
			accountId?: string;
			containerId?: string;
			folderId?: string;
			notes?: string;
			tagManagerUrl?: string;
		};
	};
	'gtagConfig.create': {
		parent: string;
		body: {
			workspaceId?: string;
			fingerprint?: string;
			gtagConfigId?: string;
			path?: string;
			accountId?: string;
			type?: string;
			parameter?: Array<In_tagmanager_Parameter>;
			containerId?: string;
			tagManagerUrl?: string;
		};
	};
	'gtagConfig.delete': { path: string };
	'gtagConfig.get': { path: string };
	'gtagConfig.list': { parent: string; pageToken?: string };
	'gtagConfig.update': {
		fingerprint?: string;
		path: string;
		body: {
			workspaceId?: string;
			fingerprint?: string;
			gtagConfigId?: string;
			path?: string;
			accountId?: string;
			type?: string;
			parameter?: Array<In_tagmanager_Parameter>;
			containerId?: string;
			tagManagerUrl?: string;
		};
	};
	'tags.create': {
		parent: string;
		body: {
			scheduleEndMs?: string;
			path?: string;
			name?: string;
			tagManagerUrl?: string;
			tagFiringOption?:
				| 'tagFiringOptionUnspecified'
				| 'unlimited'
				| 'oncePerEvent'
				| 'oncePerLoad';
			type?: string;
			monitoringMetadata?: In_tagmanager_Parameter;
			parameter?: Array<In_tagmanager_Parameter>;
			monitoringMetadataTagNameKey?: string;
			blockingTriggerId?: Array<string>;
			paused?: boolean;
			parentFolderId?: string;
			teardownTag?: Array<In_tagmanager_TeardownTag>;
			notes?: string;
			priority?: In_tagmanager_Parameter;
			containerId?: string;
			liveOnly?: boolean;
			scheduleStartMs?: string;
			firingTriggerId?: Array<string>;
			tagId?: string;
			workspaceId?: string;
			setupTag?: Array<In_tagmanager_SetupTag>;
			consentSettings?: In_tagmanager_TagConsentSetting;
			accountId?: string;
			fingerprint?: string;
		};
	};
	'tags.delete': { path: string };
	'tags.get': { path: string };
	'tags.list': { parent: string; pageToken?: string };
	'tags.revert': { fingerprint?: string; path: string };
	'tags.update': {
		fingerprint?: string;
		path: string;
		body: {
			scheduleEndMs?: string;
			path?: string;
			name?: string;
			tagManagerUrl?: string;
			tagFiringOption?:
				| 'tagFiringOptionUnspecified'
				| 'unlimited'
				| 'oncePerEvent'
				| 'oncePerLoad';
			type?: string;
			monitoringMetadata?: In_tagmanager_Parameter;
			parameter?: Array<In_tagmanager_Parameter>;
			monitoringMetadataTagNameKey?: string;
			blockingTriggerId?: Array<string>;
			paused?: boolean;
			parentFolderId?: string;
			teardownTag?: Array<In_tagmanager_TeardownTag>;
			notes?: string;
			priority?: In_tagmanager_Parameter;
			containerId?: string;
			liveOnly?: boolean;
			scheduleStartMs?: string;
			firingTriggerId?: Array<string>;
			tagId?: string;
			workspaceId?: string;
			setupTag?: Array<In_tagmanager_SetupTag>;
			consentSettings?: In_tagmanager_TagConsentSetting;
			accountId?: string;
			fingerprint?: string;
		};
	};
	'templates.create': {
		parent: string;
		body: {
			templateData?: string;
			workspaceId?: string;
			fingerprint?: string;
			path?: string;
			name?: string;
			accountId?: string;
			tagManagerUrl?: string;
			templateId?: string;
			containerId?: string;
			galleryReference?: In_tagmanager_GalleryReference;
		};
	};
	'templates.delete': { path: string };
	'templates.get': { path: string };
	'templates.importFromGallery': {
		gallerySha?: string;
		galleryOwner?: string;
		parent: string;
		acknowledgePermissions?: boolean;
		galleryRepository?: string;
	};
	'templates.list': { pageToken?: string; parent: string };
	'templates.revert': { path: string; fingerprint?: string };
	'templates.update': {
		fingerprint?: string;
		path: string;
		body: {
			templateData?: string;
			workspaceId?: string;
			fingerprint?: string;
			path?: string;
			name?: string;
			accountId?: string;
			tagManagerUrl?: string;
			templateId?: string;
			containerId?: string;
			galleryReference?: In_tagmanager_GalleryReference;
		};
	};
	'transformations.create': {
		parent: string;
		body: {
			parameter?: Array<In_tagmanager_Parameter>;
			containerId?: string;
			tagManagerUrl?: string;
			transformationId?: string;
			path?: string;
			name?: string;
			notes?: string;
			accountId?: string;
			type?: string;
			parentFolderId?: string;
			workspaceId?: string;
			fingerprint?: string;
		};
	};
	'transformations.delete': { path: string };
	'transformations.get': { path: string };
	'transformations.list': { parent: string; pageToken?: string };
	'transformations.revert': { fingerprint?: string; path: string };
	'transformations.update': {
		path: string;
		fingerprint?: string;
		body: {
			parameter?: Array<In_tagmanager_Parameter>;
			containerId?: string;
			tagManagerUrl?: string;
			transformationId?: string;
			path?: string;
			name?: string;
			notes?: string;
			accountId?: string;
			type?: string;
			parentFolderId?: string;
			workspaceId?: string;
			fingerprint?: string;
		};
	};
	'triggers.create': {
		parent: string;
		body: {
			workspaceId?: string;
			totalTimeMinMilliseconds?: In_tagmanager_Parameter;
			selector?: In_tagmanager_Parameter;
			path?: string;
			name?: string;
			visibilitySelector?: In_tagmanager_Parameter;
			containerId?: string;
			maxTimerLengthSeconds?: In_tagmanager_Parameter;
			visiblePercentageMin?: In_tagmanager_Parameter;
			uniqueTriggerId?: In_tagmanager_Parameter;
			waitForTagsTimeout?: In_tagmanager_Parameter;
			fingerprint?: string;
			visiblePercentageMax?: In_tagmanager_Parameter;
			checkValidation?: In_tagmanager_Parameter;
			verticalScrollPercentageList?: In_tagmanager_Parameter;
			type?:
				| 'eventTypeUnspecified'
				| 'pageview'
				| 'domReady'
				| 'windowLoaded'
				| 'customEvent'
				| 'triggerGroup'
				| 'init'
				| 'consentInit'
				| 'serverPageview'
				| 'always'
				| 'firebaseAppException'
				| 'firebaseAppUpdate'
				| 'firebaseCampaign'
				| 'firebaseFirstOpen'
				| 'firebaseInAppPurchase'
				| 'firebaseNotificationDismiss'
				| 'firebaseNotificationForeground'
				| 'firebaseNotificationOpen'
				| 'firebaseNotificationReceive'
				| 'firebaseOsUpdate'
				| 'firebaseSessionStart'
				| 'firebaseUserEngagement'
				| 'formSubmission'
				| 'click'
				| 'linkClick'
				| 'jsError'
				| 'historyChange'
				| 'timer'
				| 'ampClick'
				| 'ampTimer'
				| 'ampScroll'
				| 'ampVisibility'
				| 'youTubeVideo'
				| 'scrollDepth'
				| 'elementVisibility';
			eventName?: In_tagmanager_Parameter;
			parameter?: Array<In_tagmanager_Parameter>;
			triggerId?: string;
			notes?: string;
			waitForTags?: In_tagmanager_Parameter;
			limit?: In_tagmanager_Parameter;
			filter?: Array<In_tagmanager_Condition>;
			horizontalScrollPercentageList?: In_tagmanager_Parameter;
			autoEventFilter?: Array<In_tagmanager_Condition>;
			accountId?: string;
			customEventFilter?: Array<In_tagmanager_Condition>;
			tagManagerUrl?: string;
			parentFolderId?: string;
			continuousTimeMinMilliseconds?: In_tagmanager_Parameter;
			interval?: In_tagmanager_Parameter;
			intervalSeconds?: In_tagmanager_Parameter;
		};
	};
	'triggers.delete': { path: string };
	'triggers.get': { path: string };
	'triggers.list': { parent: string; pageToken?: string };
	'triggers.revert': { fingerprint?: string; path: string };
	'triggers.update': {
		path: string;
		fingerprint?: string;
		body: {
			workspaceId?: string;
			totalTimeMinMilliseconds?: In_tagmanager_Parameter;
			selector?: In_tagmanager_Parameter;
			path?: string;
			name?: string;
			visibilitySelector?: In_tagmanager_Parameter;
			containerId?: string;
			maxTimerLengthSeconds?: In_tagmanager_Parameter;
			visiblePercentageMin?: In_tagmanager_Parameter;
			uniqueTriggerId?: In_tagmanager_Parameter;
			waitForTagsTimeout?: In_tagmanager_Parameter;
			fingerprint?: string;
			visiblePercentageMax?: In_tagmanager_Parameter;
			checkValidation?: In_tagmanager_Parameter;
			verticalScrollPercentageList?: In_tagmanager_Parameter;
			type?:
				| 'eventTypeUnspecified'
				| 'pageview'
				| 'domReady'
				| 'windowLoaded'
				| 'customEvent'
				| 'triggerGroup'
				| 'init'
				| 'consentInit'
				| 'serverPageview'
				| 'always'
				| 'firebaseAppException'
				| 'firebaseAppUpdate'
				| 'firebaseCampaign'
				| 'firebaseFirstOpen'
				| 'firebaseInAppPurchase'
				| 'firebaseNotificationDismiss'
				| 'firebaseNotificationForeground'
				| 'firebaseNotificationOpen'
				| 'firebaseNotificationReceive'
				| 'firebaseOsUpdate'
				| 'firebaseSessionStart'
				| 'firebaseUserEngagement'
				| 'formSubmission'
				| 'click'
				| 'linkClick'
				| 'jsError'
				| 'historyChange'
				| 'timer'
				| 'ampClick'
				| 'ampTimer'
				| 'ampScroll'
				| 'ampVisibility'
				| 'youTubeVideo'
				| 'scrollDepth'
				| 'elementVisibility';
			eventName?: In_tagmanager_Parameter;
			parameter?: Array<In_tagmanager_Parameter>;
			triggerId?: string;
			notes?: string;
			waitForTags?: In_tagmanager_Parameter;
			limit?: In_tagmanager_Parameter;
			filter?: Array<In_tagmanager_Condition>;
			horizontalScrollPercentageList?: In_tagmanager_Parameter;
			autoEventFilter?: Array<In_tagmanager_Condition>;
			accountId?: string;
			customEventFilter?: Array<In_tagmanager_Condition>;
			tagManagerUrl?: string;
			parentFolderId?: string;
			continuousTimeMinMilliseconds?: In_tagmanager_Parameter;
			interval?: In_tagmanager_Parameter;
			intervalSeconds?: In_tagmanager_Parameter;
		};
	};
	'userPermissions.create': {
		parent: string;
		body: {
			accountAccess?: In_tagmanager_AccountAccess;
			path?: string;
			emailAddress?: string;
			accountId?: string;
			containerAccess?: Array<In_tagmanager_ContainerAccess>;
		};
	};
	'userPermissions.delete': { path: string };
	'userPermissions.get': { path: string };
	'userPermissions.list': { pageToken?: string; parent: string };
	'userPermissions.update': {
		path: string;
		body: {
			accountAccess?: In_tagmanager_AccountAccess;
			path?: string;
			emailAddress?: string;
			accountId?: string;
			containerAccess?: Array<In_tagmanager_ContainerAccess>;
		};
	};
	'variables.create': {
		parent: string;
		body: {
			notes?: string;
			containerId?: string;
			workspaceId?: string;
			scheduleStartMs?: string;
			path?: string;
			name?: string;
			variableId?: string;
			tagManagerUrl?: string;
			scheduleEndMs?: string;
			enablingTriggerId?: Array<string>;
			parentFolderId?: string;
			formatValue?: In_tagmanager_VariableFormatValue;
			accountId?: string;
			fingerprint?: string;
			disablingTriggerId?: Array<string>;
			type?: string;
			parameter?: Array<In_tagmanager_Parameter>;
		};
	};
	'variables.delete': { path: string };
	'variables.get': { path: string };
	'variables.list': { parent: string; pageToken?: string };
	'variables.revert': { fingerprint?: string; path: string };
	'variables.update': {
		path: string;
		fingerprint?: string;
		body: {
			notes?: string;
			containerId?: string;
			workspaceId?: string;
			scheduleStartMs?: string;
			path?: string;
			name?: string;
			variableId?: string;
			tagManagerUrl?: string;
			scheduleEndMs?: string;
			enablingTriggerId?: Array<string>;
			parentFolderId?: string;
			formatValue?: In_tagmanager_VariableFormatValue;
			accountId?: string;
			fingerprint?: string;
			disablingTriggerId?: Array<string>;
			type?: string;
			parameter?: Array<In_tagmanager_Parameter>;
		};
	};
	'versionHeaders.getLatest': { parent: string };
	'versionHeaders.list': {
		parent: string;
		pageToken?: string;
		includeDeleted?: boolean;
	};
	'versions.delete': { path: string };
	'versions.get': { containerVersionId?: string; path: string };
	'versions.getLive': { parent: string };
	'versions.publish': { fingerprint?: string; path: string };
	'versions.setLatest': { path: string };
	'versions.undelete': { path: string };
	'versions.update': {
		fingerprint?: string;
		path: string;
		body: {
			path?: string;
			name?: string;
			transformation?: Array<In_tagmanager_Transformation>;
			gtagConfig?: Array<In_tagmanager_GtagConfig>;
			containerVersionId?: string;
			fingerprint?: string;
			customTemplate?: Array<In_tagmanager_CustomTemplate>;
			accountId?: string;
			trigger?: Array<In_tagmanager_Trigger>;
			folder?: Array<In_tagmanager_Folder>;
			client?: Array<In_tagmanager_Client>;
			description?: string;
			variable?: Array<In_tagmanager_Variable>;
			tagManagerUrl?: string;
			builtInVariable?: Array<In_tagmanager_BuiltInVariable>;
			zone?: Array<In_tagmanager_Zone>;
			containerId?: string;
			deleted?: boolean;
			tag?: Array<In_tagmanager_Tag>;
			container?: In_tagmanager_Container;
		};
	};
	'workspaces.bulkUpdate': {
		path: string;
		body: { changes?: Array<In_tagmanager_Entity> };
	};
	'workspaces.create': {
		parent: string;
		body: {
			containerId?: string;
			path?: string;
			name?: string;
			workspaceId?: string;
			fingerprint?: string;
			accountId?: string;
			tagManagerUrl?: string;
			description?: string;
		};
	};
	'workspaces.createVersion': {
		path: string;
		body: { name?: string; notes?: string };
	};
	'workspaces.delete': { path: string };
	'workspaces.get': { path: string };
	'workspaces.getStatus': { path: string };
	'workspaces.list': { parent: string; pageToken?: string };
	'workspaces.quickPreview': { path: string };
	'workspaces.resolveConflict': {
		path: string;
		fingerprint?: string;
		body: {
			zone?: In_tagmanager_Zone;
			changeStatus?:
				| 'changeStatusUnspecified'
				| 'none'
				| 'added'
				| 'deleted'
				| 'updated';
			customTemplate?: In_tagmanager_CustomTemplate;
			trigger?: In_tagmanager_Trigger;
			variable?: In_tagmanager_Variable;
			tag?: In_tagmanager_Tag;
			folder?: In_tagmanager_Folder;
			client?: In_tagmanager_Client;
			gtagConfig?: In_tagmanager_GtagConfig;
			transformation?: In_tagmanager_Transformation;
			builtInVariable?: In_tagmanager_BuiltInVariable;
		};
	};
	'workspaces.sync': { path: string };
	'workspaces.update': {
		fingerprint?: string;
		path: string;
		body: {
			containerId?: string;
			path?: string;
			name?: string;
			workspaceId?: string;
			fingerprint?: string;
			accountId?: string;
			tagManagerUrl?: string;
			description?: string;
		};
	};
	'zones.create': {
		parent: string;
		body: {
			accountId?: string;
			zoneId?: string;
			boundary?: In_tagmanager_ZoneBoundary;
			tagManagerUrl?: string;
			containerId?: string;
			typeRestriction?: In_tagmanager_ZoneTypeRestriction;
			notes?: string;
			childContainer?: Array<In_tagmanager_ZoneChildContainer>;
			workspaceId?: string;
			fingerprint?: string;
			path?: string;
			name?: string;
		};
	};
	'zones.delete': { path: string };
	'zones.get': { path: string };
	'zones.list': { parent: string; pageToken?: string };
	'zones.revert': { path: string; fingerprint?: string };
	'zones.update': {
		fingerprint?: string;
		path: string;
		body: {
			accountId?: string;
			zoneId?: string;
			boundary?: In_tagmanager_ZoneBoundary;
			tagManagerUrl?: string;
			containerId?: string;
			typeRestriction?: In_tagmanager_ZoneTypeRestriction;
			notes?: string;
			childContainer?: Array<In_tagmanager_ZoneChildContainer>;
			workspaceId?: string;
			fingerprint?: string;
			path?: string;
			name?: string;
		};
	};
};

export type Out_tagmanager_Account = {
	path?: string | null;
	name?: string | null;
	features?: Out_tagmanager_AccountFeatures | null;
	fingerprint?: string | null;
	accountId?: string | null;
	shareData?: boolean | null;
	tagManagerUrl?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_AccountAccess = {
	permission?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_AccountFeatures = {
	supportUserPermissions?: boolean | null;
	supportMultipleContainers?: boolean | null;
	[key: string]: unknown;
};
export type Out_tagmanager_BuiltInVariable = {
	containerId?: string | null;
	accountId?: string | null;
	type?: string | null;
	workspaceId?: string | null;
	path?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_BulkUpdateWorkspaceResponse = {
	changes?: Array<Out_tagmanager_Entity | null> | null;
	[key: string]: unknown;
};
export type Out_tagmanager_Client = {
	type?: string | null;
	clientId?: string | null;
	parameter?: Array<Out_tagmanager_Parameter | null> | null;
	fingerprint?: string | null;
	notes?: string | null;
	accountId?: string | null;
	priority?: number | null;
	path?: string | null;
	name?: string | null;
	workspaceId?: string | null;
	tagManagerUrl?: string | null;
	containerId?: string | null;
	parentFolderId?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_Condition = {
	parameter?: Array<Out_tagmanager_Parameter | null> | null;
	type?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_Container = {
	taggingServerUrls?: Array<string | null> | null;
	path?: string | null;
	name?: string | null;
	tagIds?: Array<string | null> | null;
	domainName?: Array<string | null> | null;
	containerId?: string | null;
	usageContext?: Array<string | null> | null;
	fingerprint?: string | null;
	accountId?: string | null;
	tagManagerUrl?: string | null;
	publicId?: string | null;
	features?: Out_tagmanager_ContainerFeatures | null;
	notes?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ContainerAccess = {
	containerId?: string | null;
	permission?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ContainerFeatures = {
	supportUserPermissions?: boolean | null;
	supportEnvironments?: boolean | null;
	supportWorkspaces?: boolean | null;
	supportTags?: boolean | null;
	supportVersions?: boolean | null;
	supportBuiltInVariables?: boolean | null;
	supportZones?: boolean | null;
	supportClients?: boolean | null;
	supportVariables?: boolean | null;
	supportGtagConfigs?: boolean | null;
	supportTransformations?: boolean | null;
	supportTriggers?: boolean | null;
	supportTemplates?: boolean | null;
	supportFolders?: boolean | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ContainerVersion = {
	path?: string | null;
	name?: string | null;
	transformation?: Array<Out_tagmanager_Transformation | null> | null;
	gtagConfig?: Array<Out_tagmanager_GtagConfig | null> | null;
	containerVersionId?: string | null;
	fingerprint?: string | null;
	customTemplate?: Array<Out_tagmanager_CustomTemplate | null> | null;
	accountId?: string | null;
	trigger?: Array<Out_tagmanager_Trigger | null> | null;
	folder?: Array<Out_tagmanager_Folder | null> | null;
	client?: Array<Out_tagmanager_Client | null> | null;
	description?: string | null;
	variable?: Array<Out_tagmanager_Variable | null> | null;
	tagManagerUrl?: string | null;
	builtInVariable?: Array<Out_tagmanager_BuiltInVariable | null> | null;
	zone?: Array<Out_tagmanager_Zone | null> | null;
	containerId?: string | null;
	deleted?: boolean | null;
	tag?: Array<Out_tagmanager_Tag | null> | null;
	container?: Out_tagmanager_Container | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ContainerVersionHeader = {
	numTransformations?: string | null;
	numGtagConfigs?: string | null;
	deleted?: boolean | null;
	accountId?: string | null;
	numCustomTemplates?: string | null;
	numZones?: string | null;
	containerId?: string | null;
	containerVersionId?: string | null;
	path?: string | null;
	name?: string | null;
	numTags?: string | null;
	numVariables?: string | null;
	numTriggers?: string | null;
	numClients?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_CreateBuiltInVariableResponse = {
	builtInVariable?: Array<Out_tagmanager_BuiltInVariable | null> | null;
	[key: string]: unknown;
};
export type Out_tagmanager_CreateContainerVersionResponse = {
	containerVersion?: Out_tagmanager_ContainerVersion | null;
	newWorkspacePath?: string | null;
	syncStatus?: Out_tagmanager_SyncStatus | null;
	compilerError?: boolean | null;
	[key: string]: unknown;
};
export type Out_tagmanager_CustomTemplate = {
	templateData?: string | null;
	workspaceId?: string | null;
	fingerprint?: string | null;
	path?: string | null;
	name?: string | null;
	accountId?: string | null;
	tagManagerUrl?: string | null;
	templateId?: string | null;
	containerId?: string | null;
	galleryReference?: Out_tagmanager_GalleryReference | null;
	[key: string]: unknown;
};
export type Out_tagmanager_Destination = {
	accountId?: string | null;
	destinationId?: string | null;
	tagManagerUrl?: string | null;
	destinationLinkId?: string | null;
	fingerprint?: string | null;
	path?: string | null;
	name?: string | null;
	containerId?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_Entity = {
	zone?: Out_tagmanager_Zone | null;
	changeStatus?: string | null;
	customTemplate?: Out_tagmanager_CustomTemplate | null;
	trigger?: Out_tagmanager_Trigger | null;
	variable?: Out_tagmanager_Variable | null;
	tag?: Out_tagmanager_Tag | null;
	folder?: Out_tagmanager_Folder | null;
	client?: Out_tagmanager_Client | null;
	gtagConfig?: Out_tagmanager_GtagConfig | null;
	transformation?: Out_tagmanager_Transformation | null;
	builtInVariable?: Out_tagmanager_BuiltInVariable | null;
	[key: string]: unknown;
};
export type Out_tagmanager_Environment = {
	workspaceId?: string | null;
	url?: string | null;
	authorizationTimestamp?: string | null;
	type?: string | null;
	containerId?: string | null;
	containerVersionId?: string | null;
	tagManagerUrl?: string | null;
	fingerprint?: string | null;
	enableDebug?: boolean | null;
	accountId?: string | null;
	path?: string | null;
	name?: string | null;
	environmentId?: string | null;
	authorizationCode?: string | null;
	description?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_Folder = {
	path?: string | null;
	name?: string | null;
	workspaceId?: string | null;
	fingerprint?: string | null;
	accountId?: string | null;
	containerId?: string | null;
	folderId?: string | null;
	notes?: string | null;
	tagManagerUrl?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_FolderEntities = {
	nextPageToken?: string | null;
	variable?: Array<Out_tagmanager_Variable | null> | null;
	tag?: Array<Out_tagmanager_Tag | null> | null;
	trigger?: Array<Out_tagmanager_Trigger | null> | null;
	[key: string]: unknown;
};
export type Out_tagmanager_GalleryReference = {
	signature?: string | null;
	repository?: string | null;
	host?: string | null;
	templateDeveloperId?: string | null;
	isModified?: boolean | null;
	version?: string | null;
	galleryTemplateId?: string | null;
	owner?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_GetContainerSnippetResponse = {
	containerConfig?: string | null;
	snippet?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_GetWorkspaceStatusResponse = {
	mergeConflict?: Array<Out_tagmanager_MergeConflict | null> | null;
	workspaceChange?: Array<Out_tagmanager_Entity | null> | null;
	[key: string]: unknown;
};
export type Out_tagmanager_GtagConfig = {
	workspaceId?: string | null;
	fingerprint?: string | null;
	gtagConfigId?: string | null;
	path?: string | null;
	accountId?: string | null;
	type?: string | null;
	parameter?: Array<Out_tagmanager_Parameter | null> | null;
	containerId?: string | null;
	tagManagerUrl?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListAccountsResponse = {
	nextPageToken?: string | null;
	account?: Array<Out_tagmanager_Account | null> | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListClientsResponse = {
	nextPageToken?: string | null;
	client?: Array<Out_tagmanager_Client | null> | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListContainerVersionsResponse = {
	containerVersionHeader?: Array<Out_tagmanager_ContainerVersionHeader | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListContainersResponse = {
	nextPageToken?: string | null;
	container?: Array<Out_tagmanager_Container | null> | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListDestinationsResponse = {
	destination?: Array<Out_tagmanager_Destination | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListEnabledBuiltInVariablesResponse = {
	nextPageToken?: string | null;
	builtInVariable?: Array<Out_tagmanager_BuiltInVariable | null> | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListEnvironmentsResponse = {
	environment?: Array<Out_tagmanager_Environment | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListFoldersResponse = {
	nextPageToken?: string | null;
	folder?: Array<Out_tagmanager_Folder | null> | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListGtagConfigResponse = {
	gtagConfig?: Array<Out_tagmanager_GtagConfig | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListTagsResponse = {
	tag?: Array<Out_tagmanager_Tag | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListTemplatesResponse = {
	nextPageToken?: string | null;
	template?: Array<Out_tagmanager_CustomTemplate | null> | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListTransformationsResponse = {
	transformation?: Array<Out_tagmanager_Transformation | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListTriggersResponse = {
	nextPageToken?: string | null;
	trigger?: Array<Out_tagmanager_Trigger | null> | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListUserPermissionsResponse = {
	nextPageToken?: string | null;
	userPermission?: Array<Out_tagmanager_UserPermission | null> | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListVariablesResponse = {
	nextPageToken?: string | null;
	variable?: Array<Out_tagmanager_Variable | null> | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListWorkspacesResponse = {
	workspace?: Array<Out_tagmanager_Workspace | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ListZonesResponse = {
	zone?: Array<Out_tagmanager_Zone | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_MergeConflict = {
	entityInWorkspace?: Out_tagmanager_Entity | null;
	entityInBaseVersion?: Out_tagmanager_Entity | null;
	[key: string]: unknown;
};
export type Out_tagmanager_Parameter = {
	value?: string | null;
	key?: string | null;
	map?: Array<Out_tagmanager_Parameter | null> | null;
	type?: string | null;
	list?: Array<Out_tagmanager_Parameter | null> | null;
	isWeakReference?: boolean | null;
	[key: string]: unknown;
};
export type Out_tagmanager_PublishContainerVersionResponse = {
	containerVersion?: Out_tagmanager_ContainerVersion | null;
	compilerError?: boolean | null;
	[key: string]: unknown;
};
export type Out_tagmanager_QuickPreviewResponse = {
	compilerError?: boolean | null;
	syncStatus?: Out_tagmanager_SyncStatus | null;
	containerVersion?: Out_tagmanager_ContainerVersion | null;
	[key: string]: unknown;
};
export type Out_tagmanager_RevertBuiltInVariableResponse = {
	enabled?: boolean | null;
	[key: string]: unknown;
};
export type Out_tagmanager_RevertClientResponse = {
	client?: Out_tagmanager_Client | null;
	[key: string]: unknown;
};
export type Out_tagmanager_RevertFolderResponse = {
	folder?: Out_tagmanager_Folder | null;
	[key: string]: unknown;
};
export type Out_tagmanager_RevertTagResponse = {
	tag?: Out_tagmanager_Tag | null;
	[key: string]: unknown;
};
export type Out_tagmanager_RevertTemplateResponse = {
	template?: Out_tagmanager_CustomTemplate | null;
	[key: string]: unknown;
};
export type Out_tagmanager_RevertTransformationResponse = {
	transformation?: Out_tagmanager_Transformation | null;
	[key: string]: unknown;
};
export type Out_tagmanager_RevertTriggerResponse = {
	trigger?: Out_tagmanager_Trigger | null;
	[key: string]: unknown;
};
export type Out_tagmanager_RevertVariableResponse = {
	variable?: Out_tagmanager_Variable | null;
	[key: string]: unknown;
};
export type Out_tagmanager_RevertZoneResponse = {
	zone?: Out_tagmanager_Zone | null;
	[key: string]: unknown;
};
export type Out_tagmanager_SetupTag = {
	tagName?: string | null;
	stopOnSetupFailure?: boolean | null;
	[key: string]: unknown;
};
export type Out_tagmanager_SyncStatus = {
	mergeConflict?: boolean | null;
	syncError?: boolean | null;
	[key: string]: unknown;
};
export type Out_tagmanager_SyncWorkspaceResponse = {
	mergeConflict?: Array<Out_tagmanager_MergeConflict | null> | null;
	syncStatus?: Out_tagmanager_SyncStatus | null;
	[key: string]: unknown;
};
export type Out_tagmanager_Tag = {
	scheduleEndMs?: string | null;
	path?: string | null;
	name?: string | null;
	tagManagerUrl?: string | null;
	tagFiringOption?: string | null;
	type?: string | null;
	monitoringMetadata?: Out_tagmanager_Parameter | null;
	parameter?: Array<Out_tagmanager_Parameter | null> | null;
	monitoringMetadataTagNameKey?: string | null;
	blockingTriggerId?: Array<string | null> | null;
	paused?: boolean | null;
	parentFolderId?: string | null;
	teardownTag?: Array<Out_tagmanager_TeardownTag | null> | null;
	notes?: string | null;
	priority?: Out_tagmanager_Parameter | null;
	containerId?: string | null;
	liveOnly?: boolean | null;
	scheduleStartMs?: string | null;
	firingTriggerId?: Array<string | null> | null;
	tagId?: string | null;
	workspaceId?: string | null;
	setupTag?: Array<Out_tagmanager_SetupTag | null> | null;
	consentSettings?: Out_tagmanager_TagConsentSetting | null;
	accountId?: string | null;
	fingerprint?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_TagConsentSetting = {
	consentStatus?: string | null;
	consentType?: Out_tagmanager_Parameter | null;
	[key: string]: unknown;
};
export type Out_tagmanager_TeardownTag = {
	tagName?: string | null;
	stopTeardownOnFailure?: boolean | null;
	[key: string]: unknown;
};
export type Out_tagmanager_Transformation = {
	parameter?: Array<Out_tagmanager_Parameter | null> | null;
	containerId?: string | null;
	tagManagerUrl?: string | null;
	transformationId?: string | null;
	path?: string | null;
	name?: string | null;
	notes?: string | null;
	accountId?: string | null;
	type?: string | null;
	parentFolderId?: string | null;
	workspaceId?: string | null;
	fingerprint?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_Trigger = {
	workspaceId?: string | null;
	totalTimeMinMilliseconds?: Out_tagmanager_Parameter | null;
	selector?: Out_tagmanager_Parameter | null;
	path?: string | null;
	name?: string | null;
	visibilitySelector?: Out_tagmanager_Parameter | null;
	containerId?: string | null;
	maxTimerLengthSeconds?: Out_tagmanager_Parameter | null;
	visiblePercentageMin?: Out_tagmanager_Parameter | null;
	uniqueTriggerId?: Out_tagmanager_Parameter | null;
	waitForTagsTimeout?: Out_tagmanager_Parameter | null;
	fingerprint?: string | null;
	visiblePercentageMax?: Out_tagmanager_Parameter | null;
	checkValidation?: Out_tagmanager_Parameter | null;
	verticalScrollPercentageList?: Out_tagmanager_Parameter | null;
	type?: string | null;
	eventName?: Out_tagmanager_Parameter | null;
	parameter?: Array<Out_tagmanager_Parameter | null> | null;
	triggerId?: string | null;
	notes?: string | null;
	waitForTags?: Out_tagmanager_Parameter | null;
	limit?: Out_tagmanager_Parameter | null;
	filter?: Array<Out_tagmanager_Condition | null> | null;
	horizontalScrollPercentageList?: Out_tagmanager_Parameter | null;
	autoEventFilter?: Array<Out_tagmanager_Condition | null> | null;
	accountId?: string | null;
	customEventFilter?: Array<Out_tagmanager_Condition | null> | null;
	tagManagerUrl?: string | null;
	parentFolderId?: string | null;
	continuousTimeMinMilliseconds?: Out_tagmanager_Parameter | null;
	interval?: Out_tagmanager_Parameter | null;
	intervalSeconds?: Out_tagmanager_Parameter | null;
	[key: string]: unknown;
};
export type Out_tagmanager_UserPermission = {
	accountAccess?: Out_tagmanager_AccountAccess | null;
	path?: string | null;
	emailAddress?: string | null;
	accountId?: string | null;
	containerAccess?: Array<Out_tagmanager_ContainerAccess | null> | null;
	[key: string]: unknown;
};
export type Out_tagmanager_Variable = {
	notes?: string | null;
	containerId?: string | null;
	workspaceId?: string | null;
	scheduleStartMs?: string | null;
	path?: string | null;
	name?: string | null;
	variableId?: string | null;
	tagManagerUrl?: string | null;
	scheduleEndMs?: string | null;
	enablingTriggerId?: Array<string | null> | null;
	parentFolderId?: string | null;
	formatValue?: Out_tagmanager_VariableFormatValue | null;
	accountId?: string | null;
	fingerprint?: string | null;
	disablingTriggerId?: Array<string | null> | null;
	type?: string | null;
	parameter?: Array<Out_tagmanager_Parameter | null> | null;
	[key: string]: unknown;
};
export type Out_tagmanager_VariableFormatValue = {
	convertFalseToValue?: Out_tagmanager_Parameter | null;
	convertNullToValue?: Out_tagmanager_Parameter | null;
	convertToNumber?: string | null;
	convertToBoolean?: boolean | null;
	caseConversionType?: string | null;
	convertUndefinedToValue?: Out_tagmanager_Parameter | null;
	convertTrueToValue?: Out_tagmanager_Parameter | null;
	[key: string]: unknown;
};
export type Out_tagmanager_Workspace = {
	containerId?: string | null;
	path?: string | null;
	name?: string | null;
	workspaceId?: string | null;
	fingerprint?: string | null;
	accountId?: string | null;
	tagManagerUrl?: string | null;
	description?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_Zone = {
	accountId?: string | null;
	zoneId?: string | null;
	boundary?: Out_tagmanager_ZoneBoundary | null;
	tagManagerUrl?: string | null;
	containerId?: string | null;
	typeRestriction?: Out_tagmanager_ZoneTypeRestriction | null;
	notes?: string | null;
	childContainer?: Array<Out_tagmanager_ZoneChildContainer | null> | null;
	workspaceId?: string | null;
	fingerprint?: string | null;
	path?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ZoneBoundary = {
	condition?: Array<Out_tagmanager_Condition | null> | null;
	customEvaluationTriggerId?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ZoneChildContainer = {
	publicId?: string | null;
	nickname?: string | null;
	[key: string]: unknown;
};
export type Out_tagmanager_ZoneTypeRestriction = {
	enable?: boolean | null;
	whitelistedTypeId?: Array<string | null> | null;
	[key: string]: unknown;
};

export type GoogleTagManagerEndpointOutputs = {
	'accounts.get': Out_tagmanager_Account | null;
	'accounts.list': Out_tagmanager_ListAccountsResponse | null;
	'accounts.update': Out_tagmanager_Account | null;
	'builtInVariables.create': Out_tagmanager_CreateBuiltInVariableResponse | null;
	'builtInVariables.delete': { [key: string]: unknown };
	'builtInVariables.list': Out_tagmanager_ListEnabledBuiltInVariablesResponse | null;
	'builtInVariables.revert': Out_tagmanager_RevertBuiltInVariableResponse | null;
	'clients.create': Out_tagmanager_Client | null;
	'clients.delete': { [key: string]: unknown };
	'clients.get': Out_tagmanager_Client | null;
	'clients.list': Out_tagmanager_ListClientsResponse | null;
	'clients.revert': Out_tagmanager_RevertClientResponse | null;
	'clients.update': Out_tagmanager_Client | null;
	'containers.create': Out_tagmanager_Container | null;
	'containers.delete': { [key: string]: unknown };
	'containers.get': Out_tagmanager_Container | null;
	'containers.getSnippet': Out_tagmanager_GetContainerSnippetResponse | null;
	'containers.list': Out_tagmanager_ListContainersResponse | null;
	'containers.lookup': Out_tagmanager_Container | null;
	'containers.update': Out_tagmanager_Container | null;
	'destinations.list': Out_tagmanager_ListDestinationsResponse | null;
	'environments.create': Out_tagmanager_Environment | null;
	'environments.delete': { [key: string]: unknown };
	'environments.get': Out_tagmanager_Environment | null;
	'environments.list': Out_tagmanager_ListEnvironmentsResponse | null;
	'environments.reauthorize': Out_tagmanager_Environment | null;
	'environments.update': Out_tagmanager_Environment | null;
	'folders.create': Out_tagmanager_Folder | null;
	'folders.delete': { [key: string]: unknown };
	'folders.get': Out_tagmanager_Folder | null;
	'folders.list': Out_tagmanager_ListFoldersResponse | null;
	'folders.listEntities': Out_tagmanager_FolderEntities | null;
	'folders.moveEntities': { [key: string]: unknown };
	'folders.revert': Out_tagmanager_RevertFolderResponse | null;
	'folders.update': Out_tagmanager_Folder | null;
	'gtagConfig.create': Out_tagmanager_GtagConfig | null;
	'gtagConfig.delete': { [key: string]: unknown };
	'gtagConfig.get': Out_tagmanager_GtagConfig | null;
	'gtagConfig.list': Out_tagmanager_ListGtagConfigResponse | null;
	'gtagConfig.update': Out_tagmanager_GtagConfig | null;
	'tags.create': Out_tagmanager_Tag | null;
	'tags.delete': { [key: string]: unknown };
	'tags.get': Out_tagmanager_Tag | null;
	'tags.list': Out_tagmanager_ListTagsResponse | null;
	'tags.revert': Out_tagmanager_RevertTagResponse | null;
	'tags.update': Out_tagmanager_Tag | null;
	'templates.create': Out_tagmanager_CustomTemplate | null;
	'templates.delete': { [key: string]: unknown };
	'templates.get': Out_tagmanager_CustomTemplate | null;
	'templates.importFromGallery': Out_tagmanager_CustomTemplate | null;
	'templates.list': Out_tagmanager_ListTemplatesResponse | null;
	'templates.revert': Out_tagmanager_RevertTemplateResponse | null;
	'templates.update': Out_tagmanager_CustomTemplate | null;
	'transformations.create': Out_tagmanager_Transformation | null;
	'transformations.delete': { [key: string]: unknown };
	'transformations.get': Out_tagmanager_Transformation | null;
	'transformations.list': Out_tagmanager_ListTransformationsResponse | null;
	'transformations.revert': Out_tagmanager_RevertTransformationResponse | null;
	'transformations.update': Out_tagmanager_Transformation | null;
	'triggers.create': Out_tagmanager_Trigger | null;
	'triggers.delete': { [key: string]: unknown };
	'triggers.get': Out_tagmanager_Trigger | null;
	'triggers.list': Out_tagmanager_ListTriggersResponse | null;
	'triggers.revert': Out_tagmanager_RevertTriggerResponse | null;
	'triggers.update': Out_tagmanager_Trigger | null;
	'userPermissions.create': Out_tagmanager_UserPermission | null;
	'userPermissions.delete': { [key: string]: unknown };
	'userPermissions.get': Out_tagmanager_UserPermission | null;
	'userPermissions.list': Out_tagmanager_ListUserPermissionsResponse | null;
	'userPermissions.update': Out_tagmanager_UserPermission | null;
	'variables.create': Out_tagmanager_Variable | null;
	'variables.delete': { [key: string]: unknown };
	'variables.get': Out_tagmanager_Variable | null;
	'variables.list': Out_tagmanager_ListVariablesResponse | null;
	'variables.revert': Out_tagmanager_RevertVariableResponse | null;
	'variables.update': Out_tagmanager_Variable | null;
	'versionHeaders.getLatest': Out_tagmanager_ContainerVersionHeader | null;
	'versionHeaders.list': Out_tagmanager_ListContainerVersionsResponse | null;
	'versions.delete': { [key: string]: unknown };
	'versions.get': Out_tagmanager_ContainerVersion | null;
	'versions.getLive': Out_tagmanager_ContainerVersion | null;
	'versions.publish': Out_tagmanager_PublishContainerVersionResponse | null;
	'versions.setLatest': Out_tagmanager_ContainerVersion | null;
	'versions.undelete': Out_tagmanager_ContainerVersion | null;
	'versions.update': Out_tagmanager_ContainerVersion | null;
	'workspaces.bulkUpdate': Out_tagmanager_BulkUpdateWorkspaceResponse | null;
	'workspaces.create': Out_tagmanager_Workspace | null;
	'workspaces.createVersion': Out_tagmanager_CreateContainerVersionResponse | null;
	'workspaces.delete': { [key: string]: unknown };
	'workspaces.get': Out_tagmanager_Workspace | null;
	'workspaces.getStatus': Out_tagmanager_GetWorkspaceStatusResponse | null;
	'workspaces.list': Out_tagmanager_ListWorkspacesResponse | null;
	'workspaces.quickPreview': Out_tagmanager_QuickPreviewResponse | null;
	'workspaces.resolveConflict': { [key: string]: unknown };
	'workspaces.sync': Out_tagmanager_SyncWorkspaceResponse | null;
	'workspaces.update': Out_tagmanager_Workspace | null;
	'zones.create': Out_tagmanager_Zone | null;
	'zones.delete': { [key: string]: unknown };
	'zones.get': Out_tagmanager_Zone | null;
	'zones.list': Out_tagmanager_ListZonesResponse | null;
	'zones.revert': Out_tagmanager_RevertZoneResponse | null;
	'zones.update': Out_tagmanager_Zone | null;
};

export type OperationId = keyof GoogleTagManagerEndpointInputs;
export {
	inputSchemas as GoogleTagManagerEndpointInputSchemas,
	outputSchemas as GoogleTagManagerEndpointOutputSchemas,
} from './schemas';
