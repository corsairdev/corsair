// Generated from MicrosoftDefender's OpenAPI spec (https://github.com/microsoftgraph/msgraph-metadata/blob/060cc9c14be4c609042c96681794009353d936a6/openapi/v1.0/openapi.yaml,
// fetched 2026-12-08); microsoftdefender-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type MicrosoftDefenderJsonValue =
	| null
	| boolean
	| number
	| string
	| MicrosoftDefenderJsonValue[]
	| { [key: string]: MicrosoftDefenderJsonValue | undefined };

export const MICROSOFTDEFENDER_OPERATION_IDS = [
	'alerts.addComment',
	'alerts.get',
	'alerts.list',
	'alerts.update',
	'articles.get',
	'articles.list',
	'healthIssues.get',
	'healthIssues.list',
	'healthIssues.update',
	'hunting.run',
	'incidents.addComment',
	'incidents.get',
	'incidents.list',
	'incidents.update',
	'intelProfiles.get',
	'intelProfiles.list',
	'passiveDnsRecords.get',
	'secureScoreControlProfiles.get',
	'secureScoreControlProfiles.list',
	'secureScoreControlProfiles.update',
	'secureScores.get',
	'secureScores.list',
	'sensors.get',
	'sensors.list',
	'sensors.update',
	'vulnerabilities.get',
] as const;

export type MicrosoftDefenderOperationId =
	(typeof MICROSOFTDEFENDER_OPERATION_IDS)[number];

export type MicrosoftDefenderMicrosoftGraphEntityInput = {
	/** The unique identifier for an entity. Read-only. */
	id?: string;
	'@odata.type'?: string;
};

export type MicrosoftDefenderMicrosoftGraphSecurityAlertClassificationInput =
	| 'unknown'
	| 'falsePositive'
	| 'truePositive'
	| 'informationalExpectedActivity'
	| 'unknownFutureValue';

export type MicrosoftDefenderMicrosoftGraphSecurityAlertDeterminationInput =
	| 'unknown'
	| 'apt'
	| 'malware'
	| 'securityPersonnel'
	| 'securityTesting'
	| 'unwantedSoftware'
	| 'other'
	| 'multiStagedAttack'
	| 'compromisedAccount'
	| 'phishing'
	| 'maliciousUserActivity'
	| 'notMalicious'
	| 'notEnoughDataToValidate'
	| 'confirmedActivity'
	| 'lineOfBusinessApplication'
	| 'unknownFutureValue';

export type MicrosoftDefenderMicrosoftGraphSecurityAlertSeverityInput =
	| 'unknown'
	| 'informational'
	| 'low'
	| 'medium'
	| 'high'
	| 'unknownFutureValue';

export type MicrosoftDefenderMicrosoftGraphSecurityAlertStatusInput =
	| 'unknown'
	| 'new'
	| 'inProgress'
	| 'resolved'
	| 'unknownFutureValue';

export type MicrosoftDefenderMicrosoftGraphSecurityDictionaryInput = {
	'@odata.type'?: string;
};

export type MicrosoftDefenderMicrosoftGraphSecurityHealthIssueStatusInput =
	| 'open'
	| 'closed'
	| 'suppressed'
	| 'unknownFutureValue';

export type MicrosoftDefenderMicrosoftGraphSecurityIncidentStatusInput =
	| 'active'
	| 'resolved'
	| 'inProgress'
	| 'redirected'
	| 'unknownFutureValue'
	| 'awaitingAction';

export type MicrosoftDefenderMicrosoftGraphSecurityNetworkAdapterInput =
	MicrosoftDefenderMicrosoftGraphEntityInput & {
		/** Indicates whether the network adapter is selected for capturing and analyzing network traffic. */
		isEnabled?: boolean | null;
		/** The name of the network adapter. */
		name?: string | null;
		'@odata.type'?: string;
	};

export type MicrosoftDefenderMicrosoftGraphSecuritySensorSettingsInput = {
	/** Description of the sensor. */
	description?: string;
	/** DNS names for the domain controller */
	domainControllerDnsNames?: Array<string | null>;
	/** Indicates whether to delay updates for the sensor. */
	isDelayedDeploymentEnabled?: boolean | null;
	networkAdapters?: Array<MicrosoftDefenderMicrosoftGraphSecurityNetworkAdapterInput>;
	'@odata.type'?: string;
};

export type MicrosoftDefenderBaseCollectionPaginationCountResponse = {
	'@odata.count'?: number | null;
	'@odata.nextLink'?: string | null;
};

export type MicrosoftDefenderReferenceNumeric = string | null;

export type MicrosoftDefenderMicrosoftGraphAverageComparativeScore = {
	/** Average score within specified basis. */
	averageScore?:
		| (number | null | string | null | MicrosoftDefenderReferenceNumeric)
		| null;
	/** Scope type. The possible values are: AllTenants, TotalSeats, IndustryTypes. */
	basis?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftDefenderMicrosoftGraphCertificationControl = {
	/** Certification control name */
	name?: string | null;
	/** URL for the Microsoft Service Trust Portal */
	url?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftDefenderMicrosoftGraphComplianceInformation = {
	/** Collection of the certification controls associated with the certification. */
	certificationControls?: Array<MicrosoftDefenderMicrosoftGraphCertificationControl> | null;
	/** The name of the compliance certification, for example, ISO 27018:2014, GDPR, FedRAMP, and NIST 800-171. */
	certificationName?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftDefenderMicrosoftGraphControlScore = {
	/** Control action category (Identity, Data, Device, Apps, Infrastructure). */
	controlCategory?: string | null;
	/** Control unique name. */
	controlName?: string | null;
	/** Description of the control. */
	description?: string | null;
	/** Tenant achieved score for the control (it varies day by day depending on tenant operations on the control). */
	score?:
		| (number | null | string | null | MicrosoftDefenderReferenceNumeric)
		| null;
	'@odata.type'?: string | null;
};

export type MicrosoftDefenderMicrosoftGraphEntity = {
	/** The unique identifier for an entity. Read-only. */
	id?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftDefenderMicrosoftGraphSecureScore =
	MicrosoftDefenderMicrosoftGraphEntity & {
		/** Active user count of the given tenant. */
		activeUserCount?: number | null;
		/** Average score by different scopes (for example, average by industry, average by seating) and control category (Identity, Data, Device, Apps, Infrastructure) within the scope. */
		averageComparativeScores?: Array<MicrosoftDefenderMicrosoftGraphAverageComparativeScore> | null;
		/** GUID string for tenant ID. */
		azureTenantId?: string | null;
		/** Contains tenant scores for a set of controls. */
		controlScores?: Array<MicrosoftDefenderMicrosoftGraphControlScore> | null;
		/** When the report was created. */
		createdDateTime?: string | null;
		/** Tenant current attained score on specified date. */
		currentScore?:
			| (number | null | string | null | MicrosoftDefenderReferenceNumeric)
			| null;
		/** Microsoft-provided services for the tenant (for example, Exchange online, Skype, Sharepoint). */
		enabledServices?: Array<string | null> | null;
		/** Licensed user count of the given tenant. */
		licensedUserCount?: number | null;
		/** Tenant maximum possible score on specified date. */
		maxScore?:
			| (number | null | string | null | MicrosoftDefenderReferenceNumeric)
			| null;
		/** Complex type containing details about the security product/service vendor, provider, and subprovider (for example, vendor=Microsoft; provider=SecureScore). Required. */
		vendorInformation?:
			| (
					| MicrosoftDefenderMicrosoftGraphSecurityVendorInformation
					| Record<string, MicrosoftDefenderJsonValue>
					| null
			  )
			| null;
		'@odata.type'?: string | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecureScoreCollectionResponse =
	MicrosoftDefenderBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftDefenderMicrosoftGraphSecureScore> | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecureScoreControlProfile =
	MicrosoftDefenderMicrosoftGraphEntity & {
		/** Control action type (Config, Review, Behavior). */
		actionType?: string | null;
		/** URL to where the control can be actioned. */
		actionUrl?: string | null;
		/** GUID string for tenant ID. */
		azureTenantId?: string | null;
		/** The collection of compliance information associated with secure score control. Not implemented. Currently returns null. */
		complianceInformation?: Array<MicrosoftDefenderMicrosoftGraphComplianceInformation> | null;
		/** Control action category (Identity, Data, Device, Apps, Infrastructure). */
		controlCategory?: string | null;
		/** Flag to indicate where the tenant has marked a control (ignored, thirdParty, reviewed) (supports update). */
		controlStateUpdates?: Array<MicrosoftDefenderMicrosoftGraphSecureScoreControlStateUpdate> | null;
		/** Flag to indicate if a control is depreciated. */
		deprecated?: boolean | null;
		/** Resource cost of implemmentating control (low, moderate, high). */
		implementationCost?: string | null;
		/** Time at which the control profile entity was last modified. The Timestamp type represents date and time */
		lastModifiedDateTime?: string | null;
		/** max attainable score for the control. */
		maxScore?:
			| (number | null | string | null | MicrosoftDefenderReferenceNumeric)
			| null;
		/** Microsoft's stack ranking of control. */
		rank?: number | null;
		/** Description of what the control will help remediate. */
		remediation?: string | null;
		/** Description of the impact on users of the remediation. */
		remediationImpact?: string | null;
		/** Service that owns the control (Exchange, Sharepoint, Microsoft Entra ID). */
		service?: string | null;
		/** List of threats the control mitigates (accountBreach, dataDeletion, dataExfiltration, dataSpillage, elevationOfPrivilege, maliciousInsider, passwordCracking, phishingOrWhaling, spoofing). */
		threats?: Array<string | null> | null;
		/** Control tier (Core, Defense in Depth, Advanced.) */
		tier?: string | null;
		/** Title of the control. */
		title?: string | null;
		/** User impact of implementing control (low, moderate, high). */
		userImpact?: string | null;
		/** Complex type containing details about the security product/service vendor, provider, and subprovider (for example, vendor=Microsoft; provider=SecureScore). Required. */
		vendorInformation?:
			| (
					| MicrosoftDefenderMicrosoftGraphSecurityVendorInformation
					| Record<string, MicrosoftDefenderJsonValue>
					| null
			  )
			| null;
		'@odata.type'?: string | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecureScoreControlProfileCollectionResponse =
	MicrosoftDefenderBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftDefenderMicrosoftGraphSecureScoreControlProfile> | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecureScoreControlStateUpdate = {
	/** Assigns the control to the user who will take the action. */
	assignedTo?: string | null;
	/** Provides optional comment about the control. */
	comment?: string | null;
	/** State of the control, which can be modified via a PATCH command (for example, ignored, thirdParty). */
	state?: string | null;
	/** ID of the user who updated tenant state. */
	updatedBy?: string | null;
	/** Time at which the control state was updated. */
	updatedDateTime?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftDefenderMicrosoftGraphSecurityAlert =
	MicrosoftDefenderMicrosoftGraphEntity & {
		/** The adversary or activity group that is associated with this alert. */
		actorDisplayName?: string | null;
		/** The ID of the policy that generated the alert, and populated when there is a specific policy that generated the alert, whether configured by a customer or a built-in policy. */
		alertPolicyId?: string | null;
		/** URL for the Microsoft 365 Defender portal alert page. */
		alertWebUrl?: string | null;
		/** Owner of the alert, or null if no owner is assigned. */
		assignedTo?: string | null;
		/** The attack kill-chain categories that the alert belongs to. Aligned with the MITRE ATT&CK framework. */
		categories?: Array<string | null> | null;
		/** The attack kill-chain category that the alert belongs to. Aligned with the MITRE ATT&CK framework. This property is in the process of being deprecated. Use the categories property instead. */
		category?: string | null;
		/** Array of comments created by the Security Operations (SecOps) team during the alert management process. */
		comments?: Array<MicrosoftDefenderMicrosoftGraphSecurityAlertComment> | null;
		/** Time when Microsoft 365 Defender created the alert. */
		createdDateTime?: string | null;
		/** String value describing each alert. */
		description?: string | null;
		/** The ID of the detector that triggered the alert. */
		detectorId?: string | null;
		/** Collection of evidence related to the alert. */
		evidence?: Array<MicrosoftDefenderMicrosoftGraphSecurityAlertEvidence> | null;
		/** The earliest activity associated with the alert. */
		firstActivityDateTime?: string | null;
		/** Unique identifier to represent the incident this alert resource is associated with. */
		incidentId?: string | null;
		/** URL for the incident page in the Microsoft 365 Defender portal. */
		incidentWebUrl?: string | null;
		/** The oldest activity associated with the alert. */
		lastActivityDateTime?: string | null;
		/** Time when the alert was last updated at Microsoft 365 Defender. */
		lastUpdateDateTime?: string | null;
		/** The attack techniques, as aligned with the MITRE ATT&CK framework. */
		mitreTechniques?: Array<string | null> | null;
		/** The name of the product which published this alert. */
		productName?: string | null;
		/** The ID of the alert as it appears in the security provider product that generated the alert. */
		providerAlertId?: string | null;
		/** Recommended response and remediation actions to take in the event this alert was generated. */
		recommendedActions?: string | null;
		/** Time when the alert was resolved. */
		resolvedDateTime?: string | null;
		/** The system tags associated with the alert. */
		systemTags?: Array<string | null> | null;
		/** The Microsoft Entra tenant the alert was created in. */
		tenantId?: string | null;
		/** The threat associated with this alert. */
		threatDisplayName?: string | null;
		/** Threat family associated with this alert. */
		threatFamilyName?: string | null;
		/** Brief identifying string value describing the alert. */
		title?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecurityAlertCollectionResponse =
	MicrosoftDefenderBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftDefenderMicrosoftGraphSecurityAlert> | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecurityAlertComment = {
	/** The comment text. */
	comment?: string | null;
	/** The person or app name that submitted the comment. */
	createdByDisplayName?: string | null;
	/** The time when the comment was submitted. */
	createdDateTime?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftDefenderMicrosoftGraphSecurityAlertEvidence = {
	/** The date and time when the evidence was created and added to the alert. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
	createdDateTime?: string | null;
	/** Detailed description of the entity role/s in an alert. Values are free-form. */
	detailedRoles?: Array<string | null> | null;
	remediationStatus?: MicrosoftDefenderMicrosoftGraphSecurityEvidenceRemediationStatus | null;
	/** Details about the remediation status. */
	remediationStatusDetails?: string | null;
	/** The role/s that an evidence entity represents in an alert, for example, an IP address that is associated with an attacker has the evidence role Attacker. */
	roles?: Array<MicrosoftDefenderMicrosoftGraphSecurityEvidenceRole> | null;
	/** Array of custom tags associated with an evidence instance, for example, to denote a group of devices, high-value assets, etc. */
	tags?: Array<string | null> | null;
	verdict?: MicrosoftDefenderMicrosoftGraphSecurityEvidenceVerdict | null;
	'@odata.type'?: string | null;
};

export type MicrosoftDefenderMicrosoftGraphSecurityArticle =
	MicrosoftDefenderMicrosoftGraphEntity & {
		body?: MicrosoftDefenderMicrosoftGraphSecurityFormattedContent | null;
		/** The date and time when this article was created. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		createdDateTime?: string | null;
		/** URL of the header image for this article, used for display purposes. */
		imageUrl?: string | null;
		/** Indicates whether this article is currently featured by Microsoft. */
		isFeatured?: boolean | null;
		/** The most recent date and time when this article was updated. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		lastUpdatedDateTime?: string | null;
		summary?: MicrosoftDefenderMicrosoftGraphSecurityFormattedContent | null;
		/** Tags for this article, communicating keywords, or key concepts. */
		tags?: Array<string | null> | null;
		/** The title of this article. */
		title?: string | null;
		/** Indicators related to this article. */
		indicators?: Array<MicrosoftDefenderMicrosoftGraphSecurityArticleIndicator> | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecurityArticleCollectionResponse =
	MicrosoftDefenderBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftDefenderMicrosoftGraphSecurityArticle> | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecurityArticleIndicator =
	MicrosoftDefenderMicrosoftGraphSecurityIndicator & {
		'@odata.type'?: string | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecurityArtifact =
	MicrosoftDefenderMicrosoftGraphEntity & {
		'@odata.type'?: string | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecurityContentFormat = string;

export type MicrosoftDefenderMicrosoftGraphSecurityDeploymentStatus = string;

export type MicrosoftDefenderMicrosoftGraphSecurityEvidenceRemediationStatus =
	string;

export type MicrosoftDefenderMicrosoftGraphSecurityEvidenceRole = string;

export type MicrosoftDefenderMicrosoftGraphSecurityEvidenceVerdict = string;

export type MicrosoftDefenderMicrosoftGraphSecurityFormattedContent = {
	/** The content of this formattedContent. */
	content?: string | null;
	/** The format of the content. The possible values are: text, html, markdown, unknownFutureValue. */
	format?:
		| (
				| MicrosoftDefenderMicrosoftGraphSecurityContentFormat
				| Record<string, MicrosoftDefenderJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type MicrosoftDefenderMicrosoftGraphSecurityHealthIssue =
	MicrosoftDefenderMicrosoftGraphEntity & {
		/** Contains additional information about the issue, such as a list of items to fix. */
		additionalInformation?: Array<string> | null;
		/** The date and time when the health issue was generated. The timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		createdDateTime?: string | null;
		/** Contains more detailed information about the health issue. */
		description?: string | null;
		/** The display name of the health issue. */
		displayName?: string | null;
		/** A list of the fully qualified domain names of the domains or the sensors the health issue is related to. */
		domainNames?: Array<string | null> | null;
		/** The type of the health issue. The possible values are: sensor, global, unknownFutureValue. For a list of all health issues and their identifiers, see Microsoft Defender for Identity health issues. */
		healthIssueType?:
			| (
					| MicrosoftDefenderMicrosoftGraphSecurityHealthIssueType
					| Record<string, MicrosoftDefenderJsonValue>
					| null
			  )
			| null;
		/** The type identifier of the health issue. For a list of all health issues and their identifiers, see Microsoft Defender for Identity health issues. */
		issueTypeId?: string | null;
		/** The date and time when the health issue was last updated. The timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		lastModifiedDateTime?: string | null;
		/** A list of recommended actions that can be taken to resolve the issue effectively and efficiently. These actions might include instructions for further investigation and aren't limited to prewritten responses. */
		recommendations?: Array<string> | null;
		/** A list of commands from the PowerShell module for the product that can be used to resolve the issue, if available. If no commands can be used to solve the issue, this property is empty. The commands, if present, provide a quick and efficient way to address the issue. These commands run in… */
		recommendedActionCommands?: Array<string> | null;
		/** A list of the DNS names of the sensors the health issue is related to. */
		sensorDNSNames?: Array<string | null> | null;
		/** The severity of the health issue. The possible values are: low, medium, high, unknownFutureValue. */
		severity?:
			| (
					| MicrosoftDefenderMicrosoftGraphSecurityHealthIssueSeverity
					| Record<string, MicrosoftDefenderJsonValue>
					| null
			  )
			| null;
		/** The status of the health issue. The possible values are: open, closed, suppressed, unknownFutureValue. */
		status?:
			| (
					| MicrosoftDefenderMicrosoftGraphSecurityHealthIssueStatus
					| Record<string, MicrosoftDefenderJsonValue>
					| null
			  )
			| null;
		'@odata.type'?: string | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecurityHealthIssueCollectionResponse =
	MicrosoftDefenderBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftDefenderMicrosoftGraphSecurityHealthIssue> | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecurityHealthIssueSeverity = string;

export type MicrosoftDefenderMicrosoftGraphSecurityHealthIssueStatus = string;

export type MicrosoftDefenderMicrosoftGraphSecurityHealthIssueType = string;

export type MicrosoftDefenderMicrosoftGraphSecurityHost =
	MicrosoftDefenderMicrosoftGraphSecurityArtifact & {
		/** The first date and time when this host was observed. The timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		firstSeenDateTime?: string | null;
		/** The most recent date and time when this host was observed. The timestamp type represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		lastSeenDateTime?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecurityHuntingQueryResults = {
	/** The results of the hunting query. */
	results?: Array<MicrosoftDefenderMicrosoftGraphSecurityHuntingRowResult> | null;
	/** The schema for the response. */
	schema?: Array<MicrosoftDefenderMicrosoftGraphSecuritySinglePropertySchema> | null;
	'@odata.type'?: string | null;
};

export type MicrosoftDefenderMicrosoftGraphSecurityHuntingRowResult = {
	'@odata.type'?: string | null;
};

export type MicrosoftDefenderMicrosoftGraphSecurityIncident =
	MicrosoftDefenderMicrosoftGraphEntity & {
		/** Owner of the incident, or null if no owner is assigned. Free editable text. */
		assignedTo?: string | null;
		/** Array of comments created by the Security Operations (SecOps) team when the incident is managed. */
		comments?: Array<MicrosoftDefenderMicrosoftGraphSecurityAlertComment> | null;
		/** Time when the incident was first created. */
		createdDateTime?: string | null;
		/** Array of custom tags associated with an incident. */
		customTags?: Array<string | null> | null;
		/** Description of the incident. */
		description?: string | null;
		/** The incident name. */
		displayName?: string | null;
		/** The URL for the incident page in the Microsoft 365 Defender portal. */
		incidentWebUrl?: string | null;
		/** The identity that last modified the incident. */
		lastModifiedBy?: string | null;
		/** Time when the incident was last updated. */
		lastUpdateDateTime?: string | null;
		/** A priority score for the incident from 0 to 100, with > 85 being the top priority, 15 - 85 medium priority, and < 15 low priority. This score is generated using machine learning and is based on multiple factors, including severity, disruption impact, threat intelligence, alert types, asset… */
		priorityScore?: number | null;
		/** Only populated in case an incident is grouped with another incident, as part of the logic that processes incidents. In such a case, the status property is redirected. */
		redirectIncidentId?: string | null;
		/** User input that explains the resolution of the incident and the classification choice. This property contains free editable text. */
		resolvingComment?: string | null;
		/** The overview of an attack. When applicable, the summary contains details of what occurred, impacted assets, and the type of attack. */
		summary?: string | null;
		/** The system tags associated with the incident. */
		systemTags?: Array<string | null> | null;
		/** The Microsoft Entra tenant in which the alert was created. */
		tenantId?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecurityIncidentCollectionResponse =
	MicrosoftDefenderBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftDefenderMicrosoftGraphSecurityIncident> | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecurityIndicator =
	MicrosoftDefenderMicrosoftGraphEntity & {
		source?: MicrosoftDefenderMicrosoftGraphSecurityIndicatorSource | null;
		artifact?: MicrosoftDefenderMicrosoftGraphSecurityArtifact | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecurityIndicatorSource = string;

export type MicrosoftDefenderMicrosoftGraphSecurityIntelligenceProfile =
	MicrosoftDefenderMicrosoftGraphEntity & {
		/** A list of commonly-known aliases for the threat intelligence included in the intelligenceProfile. */
		aliases?: Array<string | null> | null;
		/** The date and time when this intelligenceProfile was first active. The timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		firstActiveDateTime?: string | null;
		/** Known targets related to this intelligenceProfile. */
		targets?: Array<string | null> | null;
		/** The title of this intelligenceProfile. */
		title?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecurityIntelligenceProfileCollectionResponse =
	MicrosoftDefenderBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftDefenderMicrosoftGraphSecurityIntelligenceProfile> | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecurityNetworkAdapter =
	MicrosoftDefenderMicrosoftGraphEntity & {
		/** Indicates whether the network adapter is selected for capturing and analyzing network traffic. */
		isEnabled?: boolean | null;
		/** The name of the network adapter. */
		name?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecurityPassiveDnsRecord =
	MicrosoftDefenderMicrosoftGraphSecurityArtifact & {
		/** The date and time that this passiveDnsRecord entry was collected by Microsoft. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		collectedDateTime?: string | null;
		/** The date and time when this passiveDnsRecord entry was first seen. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		firstSeenDateTime?: string | null;
		/** The date and time when this passiveDnsRecord entry was most recently seen. The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		lastSeenDateTime?: string | null;
		/** The DNS record type for this passiveDnsRecord entry. */
		recordType?: string | null;
		artifact?: MicrosoftDefenderMicrosoftGraphSecurityArtifact | null;
		parentHost?: MicrosoftDefenderMicrosoftGraphSecurityHost | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecuritySensor =
	MicrosoftDefenderMicrosoftGraphEntity & {
		/** The date and time when the sensor was generated. The Timestamp represents date and time information using ISO 8601 format and is always in UTC. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		createdDateTime?: string | null;
		deploymentStatus?: MicrosoftDefenderMicrosoftGraphSecurityDeploymentStatus | null;
		/** The display name of the sensor. */
		displayName?: string | null;
		/** The fully qualified domain name of the sensor. */
		domainName?: string | null;
		healthStatus?: MicrosoftDefenderMicrosoftGraphSecuritySensorHealthStatus | null;
		/** This field displays the count of health issues related to this sensor. */
		openHealthIssuesCount?: number | null;
		sensorType?: MicrosoftDefenderMicrosoftGraphSecuritySensorType | null;
		serviceStatus?: MicrosoftDefenderMicrosoftGraphSecurityServiceStatus | null;
		settings?: MicrosoftDefenderMicrosoftGraphSecuritySensorSettings | null;
		/** The version of the sensor. */
		version?: string | null;
		/** Represents potential issues within a customer's Microsoft Defender for Identity configuration that Microsoft Defender for Identity identified related to the sensor. */
		healthIssues?: Array<MicrosoftDefenderMicrosoftGraphSecurityHealthIssue> | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecuritySensorCollectionResponse =
	MicrosoftDefenderBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftDefenderMicrosoftGraphSecuritySensor> | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecuritySensorHealthStatus = string;

export type MicrosoftDefenderMicrosoftGraphSecuritySensorSettings = {
	/** Description of the sensor. */
	description?: string | null;
	/** DNS names for the domain controller */
	domainControllerDnsNames?: Array<string | null> | null;
	/** Indicates whether to delay updates for the sensor. */
	isDelayedDeploymentEnabled?: boolean | null;
	networkAdapters?: Array<MicrosoftDefenderMicrosoftGraphSecurityNetworkAdapter> | null;
	'@odata.type'?: string | null;
};

export type MicrosoftDefenderMicrosoftGraphSecuritySensorType = string;

export type MicrosoftDefenderMicrosoftGraphSecurityServiceStatus = string;

export type MicrosoftDefenderMicrosoftGraphSecuritySinglePropertySchema = {
	/** The name of the property. */
	name?: string | null;
	/** The type of the property. */
	type?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftDefenderMicrosoftGraphSecurityVulnerability =
	MicrosoftDefenderMicrosoftGraphEntity & {
		/** Indicates whether this vulnerability has any known exploits associated to known bad actors. */
		activeExploitsObserved?: boolean | null;
		/** Community-defined common weakness enumerations (CWE). */
		commonWeaknessEnumerationIds?: Array<string> | null;
		/** The date and time when this vulnerability article was first created. */
		createdDateTime?: string | null;
		/** Indicates whether this vulnerability has exploits in public sources (such as Packetstorm or Exploit-DB) online. */
		exploitsAvailable?: boolean | null;
		/** Indicates whether chatter about this vulnerability has been discovered online. */
		hasChatter?: boolean | null;
		/** The date and time when this vulnerability article was most recently updated. */
		lastModifiedDateTime?: string | null;
		/** A unique algorithm that reflects the priority of a vulnerability based on the CVSS score, exploits, chatter, and linkage to malware. This property also evaluates the recency of these components so users can understand which vulnerability should be remediated first. */
		priorityScore?: number | null;
		/** The date and time when this vulnerability article was published. */
		publishedDateTime?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftDefenderMicrosoftGraphSecurityVendorInformation = {
	/** Specific provider (product/service - not vendor company); for example, WindowsDefenderATP. */
	provider?: string | null;
	/** Version of the provider or subprovider, if it exists, that generated the alert. Required */
	providerVersion?: string | null;
	/** Specific subprovider (under aggregating provider); for example, WindowsDefenderATP.SmartScreen. */
	subProvider?: string | null;
	/** Name of the alert vendor (for example, Microsoft, Dell, FireEye). Required */
	vendor?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftDefenderOperationInputs = {
	'alerts.addComment': {
		/** The unique identifier of alert */
		alertId: string;
		/** ETag */
		ifMatch?: string;
		'@odata.type': 'microsoft.graph.security.alertComment';
		comment: string;
	};
	'alerts.get': {
		/** The unique identifier of alert */
		alertId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'alerts.list': {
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
	'alerts.update': {
		/** The unique identifier of alert */
		alertId: string;
		/** Owner of the alert, or null if no owner is assigned. */
		assignedTo?: string | null;
		/** Specifies whether the alert represents a true threat. The possible values are: unknown, falsePositive, truePositive, informationalExpectedActivity, unknownFutureValue. */
		classification?:
			| MicrosoftDefenderMicrosoftGraphSecurityAlertClassificationInput
			| Record<string, MicrosoftDefenderJsonValue>
			| null;
		/** User defined custom fields with string values. */
		customDetails?:
			| MicrosoftDefenderMicrosoftGraphSecurityDictionaryInput
			| Record<string, MicrosoftDefenderJsonValue>
			| null;
		/** Specifies the result of the investigation, whether the alert represents a true attack and if so, the nature of the attack. The possible values are: unknown, apt, malware, securityPersonnel, securityTesting, unwantedSoftware, other, multiStagedAttack, compromisedAccount, phishing,… */
		determination?:
			| MicrosoftDefenderMicrosoftGraphSecurityAlertDeterminationInput
			| Record<string, MicrosoftDefenderJsonValue>
			| null;
		status?: MicrosoftDefenderMicrosoftGraphSecurityAlertStatusInput;
	};
	'articles.get': {
		/** The unique identifier of article */
		articleId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'articles.list': {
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
	'healthIssues.get': {
		/** The unique identifier of healthIssue */
		healthIssueId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'healthIssues.list': {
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
	'healthIssues.update': {
		/** The unique identifier of healthIssue */
		healthIssueId: string;
		/** The status of the health issue. The possible values are: open, closed, suppressed, unknownFutureValue. */
		status?:
			| MicrosoftDefenderMicrosoftGraphSecurityHealthIssueStatusInput
			| Record<string, MicrosoftDefenderJsonValue>
			| null;
	};
	'hunting.run': {
		query?: string | null;
		timespan?: string | null;
		workspaceId?: string | null;
	};
	'incidents.addComment': {
		/** The unique identifier of alert */
		incidentId: string;
		/** ETag */
		ifMatch?: string;
		'@odata.type': 'microsoft.graph.security.alertComment';
		comment: string;
	};
	'incidents.get': {
		/** The unique identifier of incident */
		incidentId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'incidents.list': {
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
	'incidents.update': {
		/** The unique identifier of incident */
		incidentId: string;
		/** Owner of the incident, or null if no owner is assigned. Free editable text. */
		assignedTo?: string | null;
		/** The specification for the incident. The possible values are: unknown, falsePositive, truePositive, informationalExpectedActivity, unknownFutureValue. */
		classification?:
			| MicrosoftDefenderMicrosoftGraphSecurityAlertClassificationInput
			| Record<string, MicrosoftDefenderJsonValue>
			| null;
		/** Array of custom tags associated with an incident. */
		customTags?: Array<string | null>;
		/** Description of the incident. */
		description?: string | null;
		/** Specifies the determination of the incident. The possible values are: unknown, apt, malware, securityPersonnel, securityTesting, unwantedSoftware, other, multiStagedAttack, compromisedUser, phishing, maliciousUserActivity, clean, insufficientData, confirmedActivity, lineOfBusinessApplication,… */
		determination?:
			| MicrosoftDefenderMicrosoftGraphSecurityAlertDeterminationInput
			| Record<string, MicrosoftDefenderJsonValue>
			| null;
		/** The incident name. */
		displayName?: string | null;
		/** User input that explains the resolution of the incident and the classification choice. This property contains free editable text. */
		resolvingComment?: string | null;
		severity?: MicrosoftDefenderMicrosoftGraphSecurityAlertSeverityInput;
		status?: MicrosoftDefenderMicrosoftGraphSecurityIncidentStatusInput;
		/** The overview of an attack. When applicable, the summary contains details of what occurred, impacted assets, and the type of attack. */
		summary?: string | null;
	};
	'intelProfiles.get': {
		/** The unique identifier of intelligenceProfile */
		intelligenceProfileId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'intelProfiles.list': {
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
	'passiveDnsRecords.get': {
		/** The unique identifier of passiveDnsRecord */
		passiveDnsRecordId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'secureScoreControlProfiles.get': {
		/** The unique identifier of secureScoreControlProfile */
		secureScoreControlProfileId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'secureScoreControlProfiles.list': {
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
	'secureScoreControlProfiles.update': {
		/** The unique identifier of secureScoreControlProfile */
		secureScoreControlProfileId: string;
		vendorInformation: {
			vendor: string;
			provider: string;
			providerVersion?: string;
			subProvider?: string;
		};
	};
	'secureScores.get': {
		/** The unique identifier of secureScore */
		secureScoreId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'secureScores.list': {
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
	'sensors.get': {
		/** The unique identifier of sensor */
		sensorId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'sensors.list': {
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
	'sensors.update': {
		/** The unique identifier of sensor */
		sensorId: string;
		settings?: MicrosoftDefenderMicrosoftGraphSecuritySensorSettingsInput;
	};
	'vulnerabilities.get': {
		/** The unique identifier of vulnerability */
		vulnerabilityId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
};

export type MicrosoftDefenderOperationOutputs = {
	'alerts.addComment':
		| {
				value?: Array<MicrosoftDefenderMicrosoftGraphSecurityAlertComment> | null;
		  }
		| Array<MicrosoftDefenderMicrosoftGraphSecurityAlertComment>;
	'alerts.get': MicrosoftDefenderMicrosoftGraphSecurityAlert;
	'alerts.list': MicrosoftDefenderMicrosoftGraphSecurityAlertCollectionResponse;
	'alerts.update': MicrosoftDefenderMicrosoftGraphSecurityAlert;
	'articles.get': MicrosoftDefenderMicrosoftGraphSecurityArticle;
	'articles.list': MicrosoftDefenderMicrosoftGraphSecurityArticleCollectionResponse;
	'healthIssues.get': MicrosoftDefenderMicrosoftGraphSecurityHealthIssue;
	'healthIssues.list': MicrosoftDefenderMicrosoftGraphSecurityHealthIssueCollectionResponse;
	'healthIssues.update': MicrosoftDefenderMicrosoftGraphSecurityHealthIssue;
	'hunting.run':
		| MicrosoftDefenderMicrosoftGraphSecurityHuntingQueryResults
		| Record<string, MicrosoftDefenderJsonValue>
		| null;
	'incidents.addComment':
		| {
				value?: Array<MicrosoftDefenderMicrosoftGraphSecurityAlertComment> | null;
		  }
		| Array<MicrosoftDefenderMicrosoftGraphSecurityAlertComment>;
	'incidents.get': MicrosoftDefenderMicrosoftGraphSecurityIncident;
	'incidents.list': MicrosoftDefenderMicrosoftGraphSecurityIncidentCollectionResponse;
	'incidents.update': MicrosoftDefenderMicrosoftGraphSecurityIncident;
	'intelProfiles.get': MicrosoftDefenderMicrosoftGraphSecurityIntelligenceProfile;
	'intelProfiles.list': MicrosoftDefenderMicrosoftGraphSecurityIntelligenceProfileCollectionResponse;
	'passiveDnsRecords.get': MicrosoftDefenderMicrosoftGraphSecurityPassiveDnsRecord;
	'secureScoreControlProfiles.get': MicrosoftDefenderMicrosoftGraphSecureScoreControlProfile;
	'secureScoreControlProfiles.list': MicrosoftDefenderMicrosoftGraphSecureScoreControlProfileCollectionResponse;
	'secureScoreControlProfiles.update': MicrosoftDefenderMicrosoftGraphSecureScoreControlProfile;
	'secureScores.get': MicrosoftDefenderMicrosoftGraphSecureScore;
	'secureScores.list': MicrosoftDefenderMicrosoftGraphSecureScoreCollectionResponse;
	'sensors.get': MicrosoftDefenderMicrosoftGraphSecuritySensor;
	'sensors.list': MicrosoftDefenderMicrosoftGraphSecuritySensorCollectionResponse;
	'sensors.update': MicrosoftDefenderMicrosoftGraphSecuritySensor;
	'vulnerabilities.get': MicrosoftDefenderMicrosoftGraphSecurityVulnerability;
};
