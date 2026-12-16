// Generated from SophosCentral's OpenAPI spec (https://developer.sophos.com/assets/specs/endpoint-v1.yaml,
// fetched 2026-12-11); sophoscentral-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. The runtime projects the reviewed response fields from the manifest.

export type SophosCentralJsonValue =
	| null
	| boolean
	| number
	| string
	| SophosCentralJsonValue[]
	| { [key: string]: SophosCentralJsonValue | undefined };

export const SOPHOSCENTRAL_OPERATION_IDS = [
	'alerts.act',
	'alerts.get',
	'alerts.list',
	'allowedItems.create',
	'allowedItems.delete',
	'allowedItems.get',
	'allowedItems.list',
	'allowedItems.update',
	'blockedItems.create',
	'blockedItems.delete',
	'blockedItems.get',
	'blockedItems.list',
	'endpointGroups.addEndpoints',
	'endpointGroups.create',
	'endpointGroups.delete',
	'endpointGroups.get',
	'endpointGroups.list',
	'endpointGroups.listByType',
	'endpointGroups.listEndpoints',
	'endpointGroups.removeEndpoint',
	'endpointGroups.removeEndpoints',
	'endpointGroups.update',
	'endpoints.get',
	'endpoints.getAdaptiveProtection',
	'endpoints.getIsolation',
	'endpoints.list',
	'endpoints.requestUpdateCheck',
	'endpoints.scan',
	'endpoints.updateIsolation',
	'endpoints.updateIsolationMany',
	'intrusionPreventionExclusions.create',
	'intrusionPreventionExclusions.delete',
	'intrusionPreventionExclusions.get',
	'intrusionPreventionExclusions.list',
	'intrusionPreventionExclusions.update',
	'isolationExclusions.create',
	'isolationExclusions.delete',
	'isolationExclusions.get',
	'isolationExclusions.list',
	'isolationExclusions.update',
	'peripherals.get',
	'peripherals.list',
	'policies.clone',
	'policies.cloneBase',
	'policies.create',
	'policies.delete',
	'policies.get',
	'policies.getBase',
	'policies.getBaseSetting',
	'policies.getBaseSettings',
	'policies.getSetting',
	'policies.getSettings',
	'policies.getSettingsMetadata',
	'policies.list',
	'policies.resetBaseSetting',
	'policies.resetBaseSettings',
	'policies.resetSetting',
	'policies.resetSettings',
	'policies.update',
	'policies.updateBase',
	'policies.updateBaseSetting',
	'policies.updateBaseSettings',
	'policies.updateSettings',
	'roles.get',
	'roles.list',
	'scanningExclusions.create',
	'scanningExclusions.delete',
	'scanningExclusions.get',
	'scanningExclusions.list',
	'scanningExclusions.update',
	'settings.getEventJournal',
	'settings.getTamperProtection',
	'userGroups.get',
	'userGroups.list',
] as const;

export type SophosCentralOperationId =
	(typeof SOPHOSCENTRAL_OPERATION_IDS)[number];

export type SophosCentralOperationInputs = {
	'alerts.get': {
		/** Alert ID. */
		alertId: string;
	};
	'alerts.list': {
		/** You can find alerts that were raised on or after this time. */
		from?: string;
		/** You can find alerts that were raised before this time. */
		to?: string;
		/** The size of the page requested. */
		pageSize?: number;
		/** The key of the item from where to fetch a page. */
		pageFromKey?: string;
		/** Whether the number of pages should be calculated and returned in the response. */
		pageTotal?: boolean;
	};
	'endpointGroups.create': {
		/** Group name. */
		name: string;
		/** Endpoint group types. */
		type: 'computer' | 'server';
		/** Group description. */
		description?: string;
	};
	'endpointGroups.get': {
		/** Endpoint group ID. */
		groupId: string;
	};
	'endpointGroups.list': {
		/** Endpoint group type. */
		groupType?: 'computer' | 'server';
		/** The page number to fetch, starting with 1. */
		page?: number;
		/** Whether the number of pages should be calculated and returned in the response. */
		pageTotal?: boolean;
		/** The size of the page requested. */
		pageSize?: number;
	};
	'endpointGroups.listByType': {
		/** Endpoint group type. */
		groupType: 'computer' | 'server';
		/** The page number to fetch, starting with 1. */
		page?: number;
		/** Whether the number of pages should be calculated and returned in the response. */
		pageTotal?: boolean;
		/** The size of the page requested. */
		pageSize?: number;
	};
	'endpointGroups.listEndpoints': {
		/** Endpoint group ID. */
		groupId: string;
		/** The key of the item from where to fetch a page. */
		pageFromKey?: string;
		/** Whether the number of pages should be calculated and returned in the response. */
		pageTotal?: boolean;
		/** The size of the page requested. */
		pageSize?: number;
	};
	'endpointGroups.update': {
		/** Endpoint group ID. */
		groupId: string;
		/** New group name. */
		name?: string;
		/** New group description. */
		description?: string;
	};
	'endpoints.get': {
		/** Endpoint ID. */
		endpointId: string;
	};
	'endpoints.getAdaptiveProtection': {
		/** Endpoint ID. */
		endpointId: string;
	};
	'endpoints.list': {
		/** The key of the item from where to fetch a page. */
		pageFromKey?: string;
		/** The size of the page requested. */
		pageSize?: number;
		/** Whether the number of pages should be calculated and returned in the response. */
		pageTotal?: boolean;
		/** Find endpoints that were last seen before the given date and time (UTC) or a duration relative to the current date and time (exclusive). */
		lastSeenBefore?: string;
		/** Find endpoints that were last seen after the given date and time (UTC) or a duration relative to the current date and time (inclusive). */
		lastSeenAfter?: string;
		/** Find endpoints currently online. */
		online?: boolean;
	};
	'endpoints.requestUpdateCheck': {
		/** Endpoint ID. */
		endpointId: string;
	};
	'endpoints.scan': {
		/** Endpoint ID. */
		endpointId: string;
	};
	'peripherals.get': {
		/** Peripheral ID. */
		peripheralId: string;
	};
	'peripherals.list': {
		/** The page number to fetch, starting with 1. */
		page?: number;
		/** The size of the page requested. */
		pageSize?: number;
		/** Whether the number of pages should be calculated and returned in the response. */
		pageTotal?: boolean;
		/** Find peripherals that were last seen after the given date and time (UTC) or a duration relative to the current date and time (inclusive). */
		lastSeenAfter?: string;
		/** Find peripherals that were last seen strictly before the given date and time (UTC) or a duration relative to the current date and time. Peripherals last seen exactly at the specified time are excluded. */
		lastSeenBefore?: string;
	};
	'roles.get': {
		/** Role ID. */
		roleId: string;
	};
	'roles.list': {
		/** Role type. */
		type?: 'predefined' | 'custom';
		/** Principal type of role. */
		principalType?: 'user' | 'service';
	};
	'settings.getEventJournal': {
		/** Endpoint type. */
		endpointType: 'computer' | 'server';
	};
	'settings.getTamperProtection': Record<string, never>;
	'userGroups.get': {
		/** Group ID. */
		groupId: string;
	};
	'userGroups.list': {
		/** The page number to fetch, starting with 1. */
		page?: number;
		/** Whether the number of pages should be calculated and returned in the response. */
		pageTotal?: boolean;
		/** Size of the page requested. */
		pageSize?: number;
		/** Source directory type. */
		sourceType?:
			| 'custom'
			| 'activeDirectory'
			| 'azureActiveDirectory'
			| 'googleDirectory';
	};
	'policies.list': {
		/** Policy type. */
		policyType?:
			| 'threat-protection'
			| 'peripheral-control'
			| 'application-control'
			| 'data-collection-and-investigation'
			| 'device-encryption'
			| 'web-control'
			| 'agent-updating'
			| 'windows-firewall'
			| 'endpoint-dns-protection'
			| 'server-threat-protection'
			| 'server-peripheral-control'
			| 'server-application-control'
			| 'server-web-control'
			| 'server-lockdown'
			| 'server-agent-updating'
			| 'server-windows-firewall'
			| 'server-file-integrity-monitoring'
			| 'server-linux-runtime-detection'
			| 'server-data-collection-and-investigation';
		/** The page number to fetch, starting with 1. */
		page?: number;
		/** The size of the page requested. */
		pageSize?: number;
		/** Whether the number of pages should be calculated and returned in the response. */
		pageTotal?: boolean;
	};
	'policies.create': {
		/** Policy name. */
		name: string;
		/** Policy type. */
		type:
			| 'threat-protection'
			| 'peripheral-control'
			| 'application-control'
			| 'web-control'
			| 'agent-updating'
			| 'windows-firewall'
			| 'device-encryption'
			| 'data-collection-and-investigation'
			| 'endpoint-dns-protection'
			| 'server-threat-protection'
			| 'server-peripheral-control'
			| 'server-application-control'
			| 'server-web-control'
			| 'server-lockdown'
			| 'server-agent-updating'
			| 'server-windows-firewall'
			| 'server-file-integrity-monitoring'
			| 'server-linux-runtime-detection'
			| 'server-data-collection-and-investigation';
		/** Policy priority. */
		priority?: number;
		/** Whether the policy is turned on. */
		enabled?: boolean;
		/** When the policy should be turned off. */
		disableAt?: string;
		/** Endpoints and endpoint groups for device policies, or users and user groups for user policies, by ID. */
		appliesTo?: {
			endpoints?: Array<string>;
			endpointGroups?: Array<string>;
			users?: Array<string>;
			userGroups?: Array<string>;
		};
		/** Settings to change, keyed by setting key (for example endpoint.threat-protection.exclusions.scanning). Each value is an object with `value`. Read the keys a policy type accepts with policies.getSettingsMetadata. */
		settings?: Record<
			string,
			{
				/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
				value: SophosCentralJsonValue;
				/** Why this value was chosen. */
				comment?: string;
				/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
				sophosManaged?: boolean;
				/** Unit of a numeric value, such as days. */
				unit?: string;
				/** Format of a string value. */
				format?: string;
			}
		>;
	};
	'policies.getSettingsMetadata': {
		/** Policy type. */
		policyType?:
			| 'threat-protection'
			| 'peripheral-control'
			| 'application-control'
			| 'data-collection-and-investigation'
			| 'device-encryption'
			| 'web-control'
			| 'agent-updating'
			| 'windows-firewall'
			| 'endpoint-dns-protection'
			| 'server-threat-protection'
			| 'server-peripheral-control'
			| 'server-application-control'
			| 'server-web-control'
			| 'server-lockdown'
			| 'server-agent-updating'
			| 'server-windows-firewall'
			| 'server-file-integrity-monitoring'
			| 'server-linux-runtime-detection'
			| 'server-data-collection-and-investigation';
	};
	'policies.get': {
		/** Policy ID. */
		policyId: string;
	};
	'policies.update': {
		/** Policy ID. */
		policyId: string;
		/** Policy name. */
		name?: string;
		/** Policy priority. */
		priority?: number;
		/** Whether the policy is turned on. */
		enabled?: boolean;
		/** When the policy should be turned off. Set to null to remove the scheduled disable time. */
		disableAt?: string | null;
		/** Endpoints and endpoint groups for device policies, or users and user groups for user policies, by ID. */
		appliesTo?: {
			endpoints?: Array<string>;
			endpointGroups?: Array<string>;
			users?: Array<string>;
			userGroups?: Array<string>;
		};
		/** Endpoints and endpoint groups for device policies, or users and user groups for user policies, by ID. */
		addAppliesTo?: {
			endpoints?: Array<string>;
			endpointGroups?: Array<string>;
			users?: Array<string>;
			userGroups?: Array<string>;
		};
		/** Endpoints and endpoint groups for device policies, or users and user groups for user policies, by ID. */
		removeAppliesTo?: {
			endpoints?: Array<string>;
			endpointGroups?: Array<string>;
			users?: Array<string>;
			userGroups?: Array<string>;
		};
		/** Settings to change, keyed by setting key (for example endpoint.threat-protection.exclusions.scanning). Each value is an object with `value`. Read the keys a policy type accepts with policies.getSettingsMetadata. */
		settings?: Record<
			string,
			{
				/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
				value: SophosCentralJsonValue;
				/** Why this value was chosen. */
				comment?: string;
				/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
				sophosManaged?: boolean;
				/** Unit of a numeric value, such as days. */
				unit?: string;
				/** Format of a string value. */
				format?: string;
			}
		>;
	};
	'policies.delete': {
		/** Policy ID. */
		policyId: string;
	};
	'policies.getSettings': {
		/** Policy ID. */
		policyId: string;
	};
	'policies.updateSettings': {
		/** Policy ID. */
		policyId: string;
		/** Settings to change, keyed by setting key (for example endpoint.threat-protection.exclusions.scanning). Each value is an object with `value`. Read the keys a policy type accepts with policies.getSettingsMetadata. */
		settings: Record<
			string,
			{
				/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
				value: SophosCentralJsonValue;
				/** Why this value was chosen. */
				comment?: string;
				/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
				sophosManaged?: boolean;
				/** Unit of a numeric value, such as days. */
				unit?: string;
				/** Format of a string value. */
				format?: string;
			}
		>;
	};
	'policies.resetSettings': {
		/** Policy ID. */
		policyId: string;
	};
	'policies.getSetting': {
		/** Policy ID. */
		policyId: string;
		/** Setting key. */
		settingKey: string;
	};
	'policies.resetSetting': {
		/** Policy ID. */
		policyId: string;
		/** Setting key. */
		settingKey: string;
	};
	'policies.clone': {
		/** Policy ID. */
		policyId: string;
		/** Name of the newly cloned policy. */
		name?: string;
	};
	'policies.getBase': {
		/** Policy type. */
		policyType:
			| 'threat-protection'
			| 'peripheral-control'
			| 'application-control'
			| 'data-collection-and-investigation'
			| 'device-encryption'
			| 'web-control'
			| 'agent-updating'
			| 'windows-firewall'
			| 'endpoint-dns-protection'
			| 'server-threat-protection'
			| 'server-peripheral-control'
			| 'server-application-control'
			| 'server-web-control'
			| 'server-lockdown'
			| 'server-agent-updating'
			| 'server-windows-firewall'
			| 'server-file-integrity-monitoring'
			| 'server-linux-runtime-detection'
			| 'server-data-collection-and-investigation';
	};
	'policies.updateBase': {
		/** Policy type. */
		policyType:
			| 'threat-protection'
			| 'peripheral-control'
			| 'application-control'
			| 'data-collection-and-investigation'
			| 'device-encryption'
			| 'web-control'
			| 'agent-updating'
			| 'windows-firewall'
			| 'endpoint-dns-protection'
			| 'server-threat-protection'
			| 'server-peripheral-control'
			| 'server-application-control'
			| 'server-web-control'
			| 'server-lockdown'
			| 'server-agent-updating'
			| 'server-windows-firewall'
			| 'server-file-integrity-monitoring'
			| 'server-linux-runtime-detection'
			| 'server-data-collection-and-investigation';
		/** Settings to change, keyed by setting key (for example endpoint.threat-protection.exclusions.scanning). Each value is an object with `value`. Read the keys a policy type accepts with policies.getSettingsMetadata. */
		settings?: Record<
			string,
			{
				/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
				value: SophosCentralJsonValue;
				/** Why this value was chosen. */
				comment?: string;
				/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
				sophosManaged?: boolean;
				/** Unit of a numeric value, such as days. */
				unit?: string;
				/** Format of a string value. */
				format?: string;
			}
		>;
	};
	'policies.getBaseSettings': {
		/** Policy type. */
		policyType:
			| 'threat-protection'
			| 'peripheral-control'
			| 'application-control'
			| 'data-collection-and-investigation'
			| 'device-encryption'
			| 'web-control'
			| 'agent-updating'
			| 'windows-firewall'
			| 'endpoint-dns-protection'
			| 'server-threat-protection'
			| 'server-peripheral-control'
			| 'server-application-control'
			| 'server-web-control'
			| 'server-lockdown'
			| 'server-agent-updating'
			| 'server-windows-firewall'
			| 'server-file-integrity-monitoring'
			| 'server-linux-runtime-detection'
			| 'server-data-collection-and-investigation';
	};
	'policies.updateBaseSettings': {
		/** Policy type. */
		policyType:
			| 'threat-protection'
			| 'peripheral-control'
			| 'application-control'
			| 'data-collection-and-investigation'
			| 'device-encryption'
			| 'web-control'
			| 'agent-updating'
			| 'windows-firewall'
			| 'endpoint-dns-protection'
			| 'server-threat-protection'
			| 'server-peripheral-control'
			| 'server-application-control'
			| 'server-web-control'
			| 'server-lockdown'
			| 'server-agent-updating'
			| 'server-windows-firewall'
			| 'server-file-integrity-monitoring'
			| 'server-linux-runtime-detection'
			| 'server-data-collection-and-investigation';
		/** Settings to change, keyed by setting key (for example endpoint.threat-protection.exclusions.scanning). Each value is an object with `value`. Read the keys a policy type accepts with policies.getSettingsMetadata. */
		settings: Record<
			string,
			{
				/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
				value: SophosCentralJsonValue;
				/** Why this value was chosen. */
				comment?: string;
				/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
				sophosManaged?: boolean;
				/** Unit of a numeric value, such as days. */
				unit?: string;
				/** Format of a string value. */
				format?: string;
			}
		>;
	};
	'policies.resetBaseSettings': {
		/** Policy type. */
		policyType:
			| 'threat-protection'
			| 'peripheral-control'
			| 'application-control'
			| 'data-collection-and-investigation'
			| 'device-encryption'
			| 'web-control'
			| 'agent-updating'
			| 'windows-firewall'
			| 'endpoint-dns-protection'
			| 'server-threat-protection'
			| 'server-peripheral-control'
			| 'server-application-control'
			| 'server-web-control'
			| 'server-lockdown'
			| 'server-agent-updating'
			| 'server-windows-firewall'
			| 'server-file-integrity-monitoring'
			| 'server-linux-runtime-detection'
			| 'server-data-collection-and-investigation';
	};
	'policies.getBaseSetting': {
		/** Policy type. */
		policyType:
			| 'threat-protection'
			| 'peripheral-control'
			| 'application-control'
			| 'data-collection-and-investigation'
			| 'device-encryption'
			| 'web-control'
			| 'agent-updating'
			| 'windows-firewall'
			| 'endpoint-dns-protection'
			| 'server-threat-protection'
			| 'server-peripheral-control'
			| 'server-application-control'
			| 'server-web-control'
			| 'server-lockdown'
			| 'server-agent-updating'
			| 'server-windows-firewall'
			| 'server-file-integrity-monitoring'
			| 'server-linux-runtime-detection'
			| 'server-data-collection-and-investigation';
		/** Setting key. */
		settingKey: string;
	};
	'policies.updateBaseSetting': {
		/** Policy type. */
		policyType:
			| 'threat-protection'
			| 'peripheral-control'
			| 'application-control'
			| 'data-collection-and-investigation'
			| 'device-encryption'
			| 'web-control'
			| 'agent-updating'
			| 'windows-firewall'
			| 'endpoint-dns-protection'
			| 'server-threat-protection'
			| 'server-peripheral-control'
			| 'server-application-control'
			| 'server-web-control'
			| 'server-lockdown'
			| 'server-agent-updating'
			| 'server-windows-firewall'
			| 'server-file-integrity-monitoring'
			| 'server-linux-runtime-detection'
			| 'server-data-collection-and-investigation';
		/** Setting key. */
		settingKey: string;
		/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
		value: SophosCentralJsonValue;
		/** Why this value was chosen. */
		comment?: string;
		/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
		sophosManaged?: boolean;
		/** Unit of a numeric value, such as days. */
		unit?: string;
		/** Format of a string value. */
		format?: string;
	};
	'policies.resetBaseSetting': {
		/** Policy type. */
		policyType:
			| 'threat-protection'
			| 'peripheral-control'
			| 'application-control'
			| 'data-collection-and-investigation'
			| 'device-encryption'
			| 'web-control'
			| 'agent-updating'
			| 'windows-firewall'
			| 'endpoint-dns-protection'
			| 'server-threat-protection'
			| 'server-peripheral-control'
			| 'server-application-control'
			| 'server-web-control'
			| 'server-lockdown'
			| 'server-agent-updating'
			| 'server-windows-firewall'
			| 'server-file-integrity-monitoring'
			| 'server-linux-runtime-detection'
			| 'server-data-collection-and-investigation';
		/** Setting key. */
		settingKey: string;
	};
	'policies.cloneBase': {
		/** Policy type. */
		policyType:
			| 'threat-protection'
			| 'peripheral-control'
			| 'application-control'
			| 'data-collection-and-investigation'
			| 'device-encryption'
			| 'web-control'
			| 'agent-updating'
			| 'windows-firewall'
			| 'endpoint-dns-protection'
			| 'server-threat-protection'
			| 'server-peripheral-control'
			| 'server-application-control'
			| 'server-web-control'
			| 'server-lockdown'
			| 'server-agent-updating'
			| 'server-windows-firewall'
			| 'server-file-integrity-monitoring'
			| 'server-linux-runtime-detection'
			| 'server-data-collection-and-investigation';
		/** Name of the newly cloned policy. */
		name?: string;
	};
	'scanningExclusions.list': {
		/** Scanning Exclusion type. */
		type?:
			| 'path'
			| 'posixPath'
			| 'virtualPath'
			| 'process'
			| 'web'
			| 'pua'
			| 'exploitMitigation'
			| 'amsi'
			| 'behavioral'
			| 'journalHashingProcess'
			| 'journalHashingPath';
		/** The page number to fetch, starting with 1. */
		page?: number;
		/** The size of the page requested. */
		pageSize?: number;
		/** Whether the number of pages should be calculated and returned in the response. */
		pageTotal?: boolean;
	};
	'scanningExclusions.create': {
		/** Exclusion value. */
		value: string;
		/** Scanning exclusion type. */
		type:
			| 'path'
			| 'posixPath'
			| 'virtualPath'
			| 'process'
			| 'web'
			| 'pua'
			| 'detectedExploit'
			| 'amsi'
			| 'behavioral'
			| 'journalHashingProcess'
			| 'journalHashingPath';
		/** Default value of scan mode is "onDemandAndOnAccess" for exclusions of type path, posixPath and virtualPath, "onAccess" for process, web, pua, amsi. Behavioral and Detected Exploits (exploitMitigation) type exclusions do not support a scan mode. */
		scanMode?: 'onDemand' | 'onAccess' | 'onDemandAndOnAccess';
		/** Comment indicating why the exclusion was created. */
		comment?: string;
	};
	'scanningExclusions.get': {
		/** Exclusion ID. */
		exclusionId: string;
	};
	'scanningExclusions.update': {
		/** Exclusion ID. */
		exclusionId: string;
		/** Exclusion value to be updated. Behavioral and Detected Exploit exclusions do not support updating this value. */
		value?: string;
		/** Default value of scan mode is "onDemandAndOnAccess" for exclusions of type path, posixPath and virtualPath, "onAccess" for process, web, pua, amsi. Behavioral and Detected Exploits (exploitMitigation) type exclusions do not support a scan mode. */
		scanMode?: 'onDemand' | 'onAccess' | 'onDemandAndOnAccess';
		/** Comment indicating why the exclusion was created. */
		comment?: string | null;
	};
	'scanningExclusions.delete': {
		/** Exclusion ID. */
		exclusionId: string;
	};
	'intrusionPreventionExclusions.list': {
		/** The page number to fetch, starting with 1. */
		page?: number;
		/** The size of the page requested. */
		pageSize?: number;
		/** Whether the number of pages should be calculated and returned in the response. */
		pageTotal?: boolean;
	};
	'intrusionPreventionExclusions.create': {
		/** Local protected ports. */
		localPorts?: Array<number>;
		/** Remote protected ports. */
		remotePorts?: Array<number>;
		/** Direction property of the intrusion prevention exclusion. */
		direction: 'inbound' | 'outbound' | 'both';
		/** Array of remote addresses for the intrusion prevention exclusion. */
		remoteAddresses?: Array<string>;
		/** Comment given to the exclusion at the time of creation. */
		comment?: string;
	};
	'intrusionPreventionExclusions.get': {
		/** Exclusion ID. */
		exclusionId: string;
	};
	'intrusionPreventionExclusions.update': {
		/** Exclusion ID. */
		exclusionId: string;
		/** Local protected ports. */
		localPorts?: Array<number> | null;
		/** Remote protected ports. */
		remotePorts?: Array<number> | null;
		/** Direction property of the intrusion prevention exclusion. */
		direction?: 'inbound' | 'outbound' | 'both';
		/** Array of remote addresses for the intrusion prevention exclusion. */
		remoteAddresses?: Array<string> | null;
		/** Comment given to the exclusion at the time of creation. */
		comment?: string | null;
	};
	'intrusionPreventionExclusions.delete': {
		/** Exclusion ID. */
		exclusionId: string;
	};
	'isolationExclusions.list': {
		/** The page number to fetch, starting with 1. */
		page?: number;
		/** The size of the page requested. */
		pageSize?: number;
		/** Whether the number of pages should be calculated and returned in the response. */
		pageTotal?: boolean;
	};
	'isolationExclusions.create': {
		/** Local allowed ports. */
		localPorts?: Array<number>;
		/** Remote allowed ports. */
		remotePorts?: Array<number>;
		/** IP traffic direction. */
		direction: 'inbound' | 'outbound' | 'both';
		/** Remote addresses to exempt from isolation restrictions. */
		remoteAddresses?: Array<string>;
		/** Exclusion comment. */
		comment?: string;
	};
	'isolationExclusions.get': {
		/** Exclusion ID. */
		exclusionId: string;
	};
	'isolationExclusions.update': {
		/** Exclusion ID. */
		exclusionId: string;
		/** Local protected ports. */
		localPorts?: Array<number> | null;
		/** Remote protected ports. */
		remotePorts?: Array<number> | null;
		/** IP traffic direction. */
		direction?: 'inbound' | 'outbound' | 'both';
		/** Remote addresses to exempt from isolation restrictions. */
		remoteAddresses?: Array<string> | null;
		/** Comment given to the exclusion at the time of creation. */
		comment?: string | null;
	};
	'isolationExclusions.delete': {
		/** Exclusion ID. */
		exclusionId: string;
	};
	'allowedItems.list': {
		/** The page number to fetch, starting with 1. */
		page?: number;
		/** The size of the page requested. */
		pageSize?: number;
		/** Whether the number of pages should be calculated and returned in the response. */
		pageTotal?: boolean;
	};
	'allowedItems.create': {
		/** Property by which an item is allowed. */
		type: 'path' | 'sha256' | 'certificateSigner' | 'posixPath';
		/** Allowed item properties. */
		properties: {
			/** File name. */
			fileName?: string;
			/** Path for the application. */
			path?: string;
			/** Sha256 value for the application. */
			sha256?: string;
			/** Value saved for the certificateSigner. */
			certificateSigner?: string;
		};
		/** Comment indicating why the item should be allowed. */
		comment: string;
	};
	'allowedItems.get': {
		/** Allowed item ID. */
		allowedItemId: string;
	};
	'allowedItems.update': {
		/** Allowed item ID. */
		allowedItemId: string;
		/** Comment indicating why the item should be allowed. */
		comment?: string;
	};
	'allowedItems.delete': {
		/** Allowed item ID. */
		allowedItemId: string;
	};
	'blockedItems.list': {
		/** The page number to fetch, starting with 1. */
		page?: number;
		/** The size of the page requested. */
		pageSize?: number;
		/** Whether the number of pages should be calculated and returned in the response. */
		pageTotal?: boolean;
	};
	'blockedItems.create': {
		/** Property by which an item is blocked. */
		type: 'sha256';
		/** Blocked item properties. */
		properties: {
			/** File name. */
			fileName?: string;
			/** Path for the application. */
			path?: string;
			/** Sha256 value for the application. */
			sha256?: string;
			/** Value saved for the certificateSigner. */
			certificateSigner?: string;
		};
		/** Comment indicating why the item should be blocked. */
		comment: string;
	};
	'blockedItems.get': {
		/** Blocked item ID. */
		blockedItemId: string;
	};
	'blockedItems.delete': {
		/** Blocked item ID. */
		blockedItemId: string;
	};
	'endpoints.updateIsolationMany': {
		/** Whether the endpoints should be isolated or not. */
		enabled: boolean;
		/** Reason the endpoints should be isolated or not. */
		comment?: string;
		/** List of endpoints IDs. */
		ids: Array<string>;
	};
	'endpoints.getIsolation': {
		/** Endpoint ID. */
		endpointId: string;
	};
	'endpoints.updateIsolation': {
		/** Endpoint ID. */
		endpointId: string;
		/** Whether the endpoint should be isolated or not. */
		enabled: boolean;
		/** Reason endpoint should be isolated or not. */
		comment?: string;
	};
	'endpointGroups.delete': {
		/** Endpoint group ID. */
		groupId: string;
	};
	'endpointGroups.addEndpoints': {
		/** Endpoint group ID. */
		groupId: string;
		/** List of endpoint IDs. */
		ids: Array<string>;
	};
	'endpointGroups.removeEndpoints': {
		/** Endpoint group ID. */
		groupId: string;
		/** Endpoint IDs. */
		ids: Array<string>;
	};
	'endpointGroups.removeEndpoint': {
		/** Endpoint group ID. */
		groupId: string;
		/** Endpoint ID. */
		endpointId: string;
	};
	'alerts.act': {
		/** Alert ID. */
		alertId: string;
		/** Actions that you can perform on these alerts. */
		action:
			| 'acknowledge'
			| 'cleanPua'
			| 'cleanVirus'
			| 'authPua'
			| 'clearThreat'
			| 'clearHmpa'
			| 'sendMsgPua'
			| 'sendMsgThreat';
		/** Message to send for the action. */
		message?: string;
	};
};

type SophosCentralProviderOutputs = {
	'alerts.get': {
		/** Alert ID. */
		id?: string | null;
		/** Alert categories. */
		category?: string | null;
		/** Product types. */
		product?: string | null;
		/** When the alert was triggered. */
		raisedAt?: string | null;
		/** Severity levels for alerts. */
		severity?: string | null;
		/** Alert type. */
		type?: string | null;
		/** Actions alerts.act can take on this alert. */
		allowedActions?: Array<string> | null;
	};
	'alerts.list': {
		/** List of alerts. */
		items?: Array<{
			/** Alert ID. */
			id?: string | null;
			/** Alert categories. */
			category?: string | null;
			/** Product types. */
			product?: string | null;
			/** When the alert was triggered. */
			raisedAt?: string | null;
			/** Severity levels for alerts. */
			severity?: string | null;
			/** Alert type. */
			type?: string | null;
			/** Actions alerts.act can take on this alert. */
			allowedActions?: Array<string> | null;
		}> | null;
		pages?: {
			/** The key of the first item in the returned page. */
			fromKey?: string | null;
			/** The key to use when fetching the next page. */
			nextKey?: string | null;
			/** The size of the page being returned. */
			size?: number | null;
			/** (Optional) The total number of pages that exist, if pageTotal=true in the request. */
			total?: number | null;
			/** (Optional) The total number of items on all the pages, if pageTotal=true was passed into the request. */
			items?: number | null;
			/** The maximum page size that can be requested. */
			maxSize?: number | null;
		} | null;
	};
	'endpointGroups.create': {
		/** Group ID. */
		id?: string | null;
		/** Group name. */
		name?: string | null;
		/** Group description. */
		description?: string | null;
		/** Endpoint group types. */
		type?: string | null;
		endpoints?: {
			/** Total number of endpoints in this group. */
			total?: number | null;
		} | null;
		/** When the group was created. */
		createdAt?: string | null;
		/** When the group was last updated. */
		updatedAt?: string | null;
	};
	'endpointGroups.get': {
		/** Group ID. */
		id?: string | null;
		/** Group name. */
		name?: string | null;
		/** Group description. */
		description?: string | null;
		/** Endpoint group types. */
		type?: string | null;
		endpoints?: {
			/** Total number of endpoints in this group. */
			total?: number | null;
		} | null;
		/** When the group was created. */
		createdAt?: string | null;
		/** When the group was last updated. */
		updatedAt?: string | null;
	};
	'endpointGroups.list': {
		items?: Array<{
			/** Group ID. */
			id?: string | null;
			/** Group name. */
			name?: string | null;
			/** Group description. */
			description?: string | null;
			/** Endpoint group types. */
			type?: string | null;
			endpoints?: {
				/** Total number of endpoints in this group. */
				total?: number | null;
			} | null;
			/** When the group was created. */
			createdAt?: string | null;
			/** When the group was last updated. */
			updatedAt?: string | null;
		}> | null;
		pages?: {
			/** The 1-based page number being returned. */
			current?: number | null;
			/** The size of the page being returned. */
			size?: number | null;
			/** (Optional) The total number of pages that exist, if pageTotal=true in the request. */
			total?: number | null;
			/** (Optional) The total number of items across all pages. */
			items?: number | null;
			/** The maximum page size that can be requested. */
			maxSize?: number | null;
		} | null;
	};
	'endpointGroups.listByType': {
		items?: Array<{
			/** Group ID. */
			id?: string | null;
			/** Group name. */
			name?: string | null;
			/** Group description. */
			description?: string | null;
			/** Endpoint group types. */
			type?: string | null;
			endpoints?: {
				/** Total number of endpoints in this group. */
				total?: number | null;
			} | null;
			/** When the group was created. */
			createdAt?: string | null;
			/** When the group was last updated. */
			updatedAt?: string | null;
		}> | null;
		pages?: {
			/** The 1-based page number being returned. */
			current?: number | null;
			/** The size of the page being returned. */
			size?: number | null;
			/** (Optional) The total number of pages that exist, if pageTotal=true in the request. */
			total?: number | null;
			/** (Optional) The total number of items across all pages. */
			items?: number | null;
			/** The maximum page size that can be requested. */
			maxSize?: number | null;
		} | null;
	};
	'endpointGroups.listEndpoints': {
		/** List of endpoints. */
		items?: Array<{
			/** Unique ID for the endpoint. */
			id?: string | null;
			/** Endpoint type. Please note that the type `securityVm` is no longer used. */
			type?: string | null;
			/** Hostname of the endpoint. */
			hostname?: string | null;
			health?: {
				/** Health status of an endpoint or a service running on an endpoint. */
				overall?: string | null;
			} | null;
			os?: {
				/** OS platform type. */
				platform?: string | null;
				/** OS name as reported by the endpoint. */
				name?: string | null;
				/** OS major version. */
				majorVersion?: number | null;
				/** OS minor version. */
				minorVersion?: number | null;
				/** OS build. */
				build?: number | null;
			} | null;
			group?: {
				/** Endpoint group name. */
				name?: string | null;
				/** Unique ID for endpoint group. */
				id?: string | null;
			} | null;
			/** Whether the endpoint supports Tamper Protection. */
			tamperProtectionSupported?: boolean | null;
			/** Whether Tamper Protection is turned on. */
			tamperProtectionEnabled?: boolean | null;
			/** Date and time (UTC) when the endpoint last communicated with Sophos Central. */
			lastSeenAt?: string | null;
			/** Date and time (UTC) when the endpoint last applied an operating system update. */
			lastOsUpdateAt?: string | null;
			/** List of tags. */
			tags?: Array<Record<string, SophosCentralJsonValue>> | null;
			/** Whether endpoint is currently online. */
			online?: boolean | null;
			/** Date and time (UTC) when the agent was last successfully updated. */
			lastAgentUpdateAt?: string | null;
		}> | null;
		pages?: {
			/** The key of the first item in the returned page. */
			fromKey?: string | null;
			/** The key to use when fetching the next page. */
			nextKey?: string | null;
			/** The size of the page being returned. */
			size?: number | null;
			/** (Optional) The total number of pages that exist, if pageTotal=true in the request. */
			total?: number | null;
			/** (Optional) The total number of items on all the pages, if pageTotal=true was passed into the request. */
			items?: number | null;
			/** The maximum page size that can be requested. */
			maxSize?: number | null;
		} | null;
	};
	'endpointGroups.update': {
		/** Group ID. */
		id?: string | null;
		/** Group name. */
		name?: string | null;
		/** Group description. */
		description?: string | null;
		/** Endpoint group types. */
		type?: string | null;
		endpoints?: {
			/** Total number of endpoints in this group. */
			total?: number | null;
		} | null;
		/** When the group was created. */
		createdAt?: string | null;
		/** When the group was last updated. */
		updatedAt?: string | null;
	};
	'endpoints.get': {
		/** Unique ID for the endpoint. */
		id?: string | null;
		/** Endpoint type. Please note that the type `securityVm` is no longer used. */
		type?: string | null;
		/** Hostname of the endpoint. */
		hostname?: string | null;
		health?: {
			/** Health status of an endpoint or a service running on an endpoint. */
			overall?: string | null;
		} | null;
		os?: {
			/** OS platform type. */
			platform?: string | null;
			/** OS name as reported by the endpoint. */
			name?: string | null;
			/** OS major version. */
			majorVersion?: number | null;
			/** OS minor version. */
			minorVersion?: number | null;
			/** OS build. */
			build?: number | null;
		} | null;
		group?: {
			/** Endpoint group name. */
			name?: string | null;
			/** Unique ID for endpoint group. */
			id?: string | null;
		} | null;
		/** Whether the endpoint supports Tamper Protection. */
		tamperProtectionSupported?: boolean | null;
		/** Whether Tamper Protection is turned on. */
		tamperProtectionEnabled?: boolean | null;
		/** Date and time (UTC) when the endpoint last communicated with Sophos Central. */
		lastSeenAt?: string | null;
		/** Date and time (UTC) when the endpoint last applied an operating system update. */
		lastOsUpdateAt?: string | null;
		/** List of tags. */
		tags?: Array<Record<string, SophosCentralJsonValue>> | null;
		/** Whether endpoint is currently online. */
		online?: boolean | null;
		/** Date and time (UTC) when the agent was last successfully updated. */
		lastAgentUpdateAt?: string | null;
	};
	'endpoints.getAdaptiveProtection': {
		desiredState?: {
			/** Whether Adaptive Attack Protection is turned on for the endpoint. */
			enabled?: boolean | null;
		} | null;
		actualState?: {
			/** Whether Adaptive Attack Protection is turned on for the endpoint. */
			enabled?: boolean | null;
			/** When Adaptive Attack Protection will be turned off. */
			expiresAt?: string | null;
		} | null;
	};
	'endpoints.list': {
		/** List of endpoints. */
		items?: Array<{
			/** Unique ID for the endpoint. */
			id?: string | null;
			/** Endpoint type. Please note that the type `securityVm` is no longer used. */
			type?: string | null;
			/** Hostname of the endpoint. */
			hostname?: string | null;
			health?: {
				/** Health status of an endpoint or a service running on an endpoint. */
				overall?: string | null;
			} | null;
			os?: {
				/** OS platform type. */
				platform?: string | null;
				/** OS name as reported by the endpoint. */
				name?: string | null;
				/** OS major version. */
				majorVersion?: number | null;
				/** OS minor version. */
				minorVersion?: number | null;
				/** OS build. */
				build?: number | null;
			} | null;
			group?: {
				/** Endpoint group name. */
				name?: string | null;
				/** Unique ID for endpoint group. */
				id?: string | null;
			} | null;
			/** Whether the endpoint supports Tamper Protection. */
			tamperProtectionSupported?: boolean | null;
			/** Whether Tamper Protection is turned on. */
			tamperProtectionEnabled?: boolean | null;
			/** Date and time (UTC) when the endpoint last communicated with Sophos Central. */
			lastSeenAt?: string | null;
			/** Date and time (UTC) when the endpoint last applied an operating system update. */
			lastOsUpdateAt?: string | null;
			/** List of tags. */
			tags?: Array<Record<string, SophosCentralJsonValue>> | null;
			/** Whether endpoint is currently online. */
			online?: boolean | null;
			/** Date and time (UTC) when the agent was last successfully updated. */
			lastAgentUpdateAt?: string | null;
		}> | null;
		pages?: {
			/** The key of the first item in the returned page. */
			fromKey?: string | null;
			/** The key to use when fetching the next page. */
			nextKey?: string | null;
			/** The size of the page being returned. */
			size?: number | null;
			/** (Optional) The total number of pages that exist, if pageTotal=true in the request. */
			total?: number | null;
			/** (Optional) The total number of items on all the pages, if pageTotal=true was passed into the request. */
			items?: number | null;
			/** The maximum page size that can be requested. */
			maxSize?: number | null;
		} | null;
	};
	'endpoints.requestUpdateCheck': {
		/** The endpoint id. */
		id?: string | null;
		/** Status of an endpoint action request. */
		status?: string | null;
		/** Time when the endpoint update check was requested. */
		requestedAt?: string | null;
	};
	'endpoints.scan': {
		/** The endpoint id. */
		id?: string | null;
		/** Status of an endpoint action request. */
		status?: string | null;
		/** Time when the scan was requested. */
		requestedAt?: string | null;
	};
	'peripherals.get': {
		/** Universally unique peripheral ID assigned by Sophos Central. */
		id?: string | null;
		/** Peripheral type. */
		type?: string | null;
		/** Peripheral category. */
		category?: string | null;
		/** Peripheral model as reported by the associated endpoint. */
		model?: string | null;
		/** Peripheral model ID as reported by the associated endpoint. */
		modelId?: string | null;
		/** Peripheral control action. */
		lastActionTaken?: string | null;
		/** When this peripheral was first detected. */
		firstSeenAt?: string | null;
		/** When this peripheral was last detected. */
		lastSeenAt?: string | null;
	};
	'peripherals.list': {
		/** Array of peripherals objects. */
		items?: Array<{
			/** Universally unique peripheral ID assigned by Sophos Central. */
			id?: string | null;
			/** Peripheral type. */
			type?: string | null;
			/** Peripheral category. */
			category?: string | null;
			/** Peripheral model as reported by the associated endpoint. */
			model?: string | null;
			/** Peripheral model ID as reported by the associated endpoint. */
			modelId?: string | null;
			/** Peripheral control action. */
			lastActionTaken?: string | null;
			/** When this peripheral was first detected. */
			firstSeenAt?: string | null;
			/** When this peripheral was last detected. */
			lastSeenAt?: string | null;
		}> | null;
		pages?: {
			/** The 1-based page number being returned. */
			current?: number | null;
			/** The size of the page being returned. */
			size?: number | null;
			/** (Optional) The total number of pages that exist, if pageTotal=true in the request. */
			total?: number | null;
			/** (Optional) The total number of items across all pages. */
			items?: number | null;
			/** The maximum page size that can be requested. */
			maxSize?: number | null;
		} | null;
	};
	'roles.get': {
		/** Role UUID. */
		id?: string | null;
		/** Role name. */
		name?: string | null;
		/** Role Description. */
		description?: string | null;
		/** Role type. */
		type?: string | null;
		/** Principal type of role. */
		principalType?: string | null;
		/** List of permission sets. */
		permissionSets?: Array<string> | null;
		/** Date and time tenant role was created. */
		createdAt?: string | null;
		/** Date and time tenant role was last updated. */
		updatedAt?: string | null;
	};
	'roles.list': {
		/** List of roles. */
		items?: Array<{
			/** Role UUID. */
			id?: string | null;
			/** Role name. */
			name?: string | null;
			/** Role Description. */
			description?: string | null;
			/** Role type. */
			type?: string | null;
			/** Principal type of role. */
			principalType?: string | null;
			/** List of permission sets. */
			permissionSets?: Array<string> | null;
			/** Date and time tenant role was created. */
			createdAt?: string | null;
			/** Date and time tenant role was last updated. */
			updatedAt?: string | null;
		}> | null;
	};
	'settings.getEventJournal': {
		/** Shows if the recommended setting is being used. */
		useRecommended?: boolean | null;
		diskSpaceLimitInMB?: Record<string, SophosCentralJsonValue> | null;
		diskSpaceLimitAsPercentage?: Record<string, SophosCentralJsonValue> | null;
	};
	'settings.getTamperProtection': {
		/** Whether Tamper Protection is turned on globally. */
		enabled?: boolean | null;
	};
	'userGroups.get': {
		/** Group ID. */
		id?: string | null;
		/** Group name. */
		name?: string | null;
		/** Display name. */
		displayName?: string | null;
		/** Group description. */
		description?: string | null;
		users?: {
			total?: number | null;
		} | null;
		/** When the group was created. */
		createdAt?: string | null;
		/** When the group was last updated. */
		updatedAt?: string | null;
	};
	'userGroups.list': {
		items?: Array<{
			/** Group ID. */
			id?: string | null;
			/** Group name. */
			name?: string | null;
			/** Display name. */
			displayName?: string | null;
			/** Group description. */
			description?: string | null;
			users?: {
				total?: number | null;
			} | null;
			/** When the group was created. */
			createdAt?: string | null;
			/** When the group was last updated. */
			updatedAt?: string | null;
		}> | null;
		pages?: {
			/** The 1-based page number being returned. */
			current?: number | null;
			/** The size of the page being returned. */
			size?: number | null;
			/** (Optional) The total number of pages that exist, if pageTotal=true in the request. */
			total?: number | null;
			/** (Optional) The total number of items across all pages. */
			items?: number | null;
			/** The maximum page size that can be requested. */
			maxSize?: number | null;
		} | null;
	};
	'policies.list': {
		/** List of policies. */
		items?: Array<{
			/** Unique API identifier for the policy. */
			id?: string | null;
			/** Policy name. */
			name?: string | null;
			/** Policy type. */
			type?: string | null;
			/** Whether the policy is managed by a partner or organization, 'true' mean yes. */
			lockedByManagingAccount?: boolean | null;
			/** Policy priority. */
			priority?: number | null;
			/** Tenant these resources belong to. */
			tenant?: {
				id?: string | null;
				name?: string | null;
			} | null;
			/** Whether the policy is turned on. */
			enabled?: boolean | null;
			/** Keys have specific names documented [here](https://developer.sophos.com/endpoint-policy-settings-all). */
			settings?: Record<
				string,
				{
					/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
					value?: SophosCentralJsonValue;
					/** Why this value was chosen. */
					comment?: string | null;
					/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
					sophosManaged?: boolean | null;
					/** The value Sophos recommends. */
					recommendedValue?: SophosCentralJsonValue;
					/** Unit of a numeric value. */
					unit?: string | null;
					/** Format of a string value. */
					format?: string | null;
				}
			> | null;
			/** Endpoints and endpoint groups for device policies, or users and user groups for user policies, by ID. */
			appliesTo?: {
				endpoints?: Array<string> | null;
				endpointGroups?: Array<string> | null;
				users?: Array<string> | null;
				userGroups?: Array<string> | null;
			} | null;
			/** When the policy should be turned off. */
			disableAt?: string | null;
			/** Time the policy was created. */
			createdAt?: string | null;
			createdBy?: {
				/** Principal ID. */
				id?: string | null;
				/** Type of the Principal. */
				type?: string | null;
				/** Account type. */
				accountType?: string | null;
				/** Account ID. */
				accountId?: string | null;
			} | null;
			/** Time the policy was last updated. */
			updatedAt?: string | null;
			updatedBy?: {
				/** Principal ID. */
				id?: string | null;
				/** Type of the Principal. */
				type?: string | null;
				/** Account type. */
				accountType?: string | null;
				/** Account ID. */
				accountId?: string | null;
			} | null;
		}> | null;
		pages?: {
			/** The 1-based page number being returned. */
			current?: number | null;
			/** The size of the page being returned. */
			size?: number | null;
			/** (Optional) The total number of pages that exist, if pageTotal=true in the request. */
			total?: number | null;
			/** (Optional) The total number of items across all pages. */
			items?: number | null;
			/** The maximum page size that can be requested. */
			maxSize?: number | null;
		} | null;
	};
	'policies.create': {
		/** Unique API identifier for the policy. */
		id?: string | null;
		/** Policy name. */
		name?: string | null;
		/** Policy type. */
		type?: string | null;
		/** Whether the policy is managed by a partner or organization, 'true' mean yes. */
		lockedByManagingAccount?: boolean | null;
		/** Policy priority. */
		priority?: number | null;
		/** Tenant these resources belong to. */
		tenant?: {
			id?: string | null;
			name?: string | null;
		} | null;
		/** Whether the policy is turned on. */
		enabled?: boolean | null;
		/** Keys have specific names documented [here](https://developer.sophos.com/endpoint-policy-settings-all). */
		settings?: Record<
			string,
			{
				/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
				value?: SophosCentralJsonValue;
				/** Why this value was chosen. */
				comment?: string | null;
				/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
				sophosManaged?: boolean | null;
				/** The value Sophos recommends. */
				recommendedValue?: SophosCentralJsonValue;
				/** Unit of a numeric value. */
				unit?: string | null;
				/** Format of a string value. */
				format?: string | null;
			}
		> | null;
		/** Endpoints and endpoint groups for device policies, or users and user groups for user policies, by ID. */
		appliesTo?: {
			endpoints?: Array<string> | null;
			endpointGroups?: Array<string> | null;
			users?: Array<string> | null;
			userGroups?: Array<string> | null;
		} | null;
		/** When the policy should be turned off. */
		disableAt?: string | null;
		/** Time the policy was created. */
		createdAt?: string | null;
		createdBy?: {
			/** Principal ID. */
			id?: string | null;
			/** Type of the Principal. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
		/** Time the policy was last updated. */
		updatedAt?: string | null;
		updatedBy?: {
			/** Principal ID. */
			id?: string | null;
			/** Type of the Principal. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
	};
	'policies.getSettingsMetadata': {
		/** Metadata version. */
		version?: string | null;
		/** Object schemas. */
		schemas?: Record<
			string,
			{
				/** Object type. Only `"object"` is supported. */
				type?: string | null;
				/** Object schema description. */
				description?: string | null;
				/** Object properties. */
				properties?: Record<
					string,
					{
						/** Object schema property type. */
						type?: string | null;
						/** Object schema property description. */
						description?: string | null;
						[key: string]: SophosCentralJsonValue | undefined;
					}
				> | null;
				/** List of required property names. */
				required?: Array<string> | null;
			}
		> | null;
		/** List of metadata for the setting. */
		items?: Array<{
			/** Policy type. */
			type?: string | null;
			/** List of metadata for settings. */
			items?: Array<{
				/** Setting name. */
				name?: string | null;
				/** Setting description. */
				description?: string | null;
				/** Type of setting items. */
				type?: string | null;
				/** Whether this setting can only be used by the base policy. */
				useValidOnlyInBasePolicy?: boolean | null;
				/** Whether this setting can only be used by additional policies. */
				useValidOnlyInAdditionalPolicies?: boolean | null;
				/** Whether this setting is read-only in the base policy. */
				readOnlyInBasePolicy?: boolean | null;
				/** Whether this setting is read-only in additional policies. */
				readOnlyInAdditionalPolicies?: boolean | null;
				/** Setting schema. Applies only when `type` is `object` or `arrayOfObjects`. */
				schema?: string | null;
				defaultValue?: {
					/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
					value?: SophosCentralJsonValue;
					/** Why this value was chosen. */
					comment?: string | null;
					/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
					sophosManaged?: boolean | null;
					/** The value Sophos recommends. */
					recommendedValue?: SophosCentralJsonValue;
					/** Unit of a numeric value. */
					unit?: string | null;
					/** Format of a string value. */
					format?: string | null;
				} | null;
				allowedValues?: Array<{
					/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
					value?: SophosCentralJsonValue;
					/** Why this value was chosen. */
					comment?: string | null;
					/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
					sophosManaged?: boolean | null;
					/** The value Sophos recommends. */
					recommendedValue?: SophosCentralJsonValue;
					/** Unit of a numeric value. */
					unit?: string | null;
					/** Format of a string value. */
					format?: string | null;
				}> | null;
				/** Format of setting item value. */
				defaultFormat?: string | null;
				allowedFormats?: Array<string> | null;
				/** Unit of setting item value. */
				defaultUnit?: string | null;
				allowedUnits?: Array<string> | null;
				/** Limit values of a setting. */
				limit?: {
					/** Minimum value of the setting. */
					min?: number | null;
					/** Maximum value of the setting. */
					max?: number | null;
				} | null;
				/** The parent's setting key. */
				parent?: string | null;
			}> | null;
		}> | null;
	};
	'policies.get': {
		/** Unique API identifier for the policy. */
		id?: string | null;
		/** Policy name. */
		name?: string | null;
		/** Policy type. */
		type?: string | null;
		/** Whether the policy is managed by a partner or organization, 'true' mean yes. */
		lockedByManagingAccount?: boolean | null;
		/** Policy priority. */
		priority?: number | null;
		/** Tenant these resources belong to. */
		tenant?: {
			id?: string | null;
			name?: string | null;
		} | null;
		/** Whether the policy is turned on. */
		enabled?: boolean | null;
		/** Keys have specific names documented [here](https://developer.sophos.com/endpoint-policy-settings-all). */
		settings?: Record<
			string,
			{
				/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
				value?: SophosCentralJsonValue;
				/** Why this value was chosen. */
				comment?: string | null;
				/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
				sophosManaged?: boolean | null;
				/** The value Sophos recommends. */
				recommendedValue?: SophosCentralJsonValue;
				/** Unit of a numeric value. */
				unit?: string | null;
				/** Format of a string value. */
				format?: string | null;
			}
		> | null;
		/** Endpoints and endpoint groups for device policies, or users and user groups for user policies, by ID. */
		appliesTo?: {
			endpoints?: Array<string> | null;
			endpointGroups?: Array<string> | null;
			users?: Array<string> | null;
			userGroups?: Array<string> | null;
		} | null;
		/** When the policy should be turned off. */
		disableAt?: string | null;
		/** Time the policy was created. */
		createdAt?: string | null;
		createdBy?: {
			/** Principal ID. */
			id?: string | null;
			/** Type of the Principal. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
		/** Time the policy was last updated. */
		updatedAt?: string | null;
		updatedBy?: {
			/** Principal ID. */
			id?: string | null;
			/** Type of the Principal. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
	};
	'policies.update': {
		/** Unique API identifier for the policy. */
		id?: string | null;
		/** Policy name. */
		name?: string | null;
		/** Policy type. */
		type?: string | null;
		/** Whether the policy is managed by a partner or organization, 'true' mean yes. */
		lockedByManagingAccount?: boolean | null;
		/** Policy priority. */
		priority?: number | null;
		/** Tenant these resources belong to. */
		tenant?: {
			id?: string | null;
			name?: string | null;
		} | null;
		/** Whether the policy is turned on. */
		enabled?: boolean | null;
		/** Keys have specific names documented [here](https://developer.sophos.com/endpoint-policy-settings-all). */
		settings?: Record<
			string,
			{
				/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
				value?: SophosCentralJsonValue;
				/** Why this value was chosen. */
				comment?: string | null;
				/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
				sophosManaged?: boolean | null;
				/** The value Sophos recommends. */
				recommendedValue?: SophosCentralJsonValue;
				/** Unit of a numeric value. */
				unit?: string | null;
				/** Format of a string value. */
				format?: string | null;
			}
		> | null;
		/** Endpoints and endpoint groups for device policies, or users and user groups for user policies, by ID. */
		appliesTo?: {
			endpoints?: Array<string> | null;
			endpointGroups?: Array<string> | null;
			users?: Array<string> | null;
			userGroups?: Array<string> | null;
		} | null;
		/** When the policy should be turned off. */
		disableAt?: string | null;
		/** Time the policy was created. */
		createdAt?: string | null;
		createdBy?: {
			/** Principal ID. */
			id?: string | null;
			/** Type of the Principal. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
		/** Time the policy was last updated. */
		updatedAt?: string | null;
		updatedBy?: {
			/** Principal ID. */
			id?: string | null;
			/** Type of the Principal. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
	};
	'policies.delete': {
		/** Whether deletion is successful. */
		deleted?: boolean | null;
	};
	'policies.getSettings': Record<
		string,
		{
			/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
			value?: SophosCentralJsonValue;
			/** Why this value was chosen. */
			comment?: string | null;
			/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
			sophosManaged?: boolean | null;
			/** The value Sophos recommends. */
			recommendedValue?: SophosCentralJsonValue;
			/** Unit of a numeric value. */
			unit?: string | null;
			/** Format of a string value. */
			format?: string | null;
		}
	>;
	'policies.updateSettings': Record<
		string,
		{
			/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
			value?: SophosCentralJsonValue;
			/** Why this value was chosen. */
			comment?: string | null;
			/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
			sophosManaged?: boolean | null;
			/** The value Sophos recommends. */
			recommendedValue?: SophosCentralJsonValue;
			/** Unit of a numeric value. */
			unit?: string | null;
			/** Format of a string value. */
			format?: string | null;
		}
	>;
	'policies.resetSettings': Record<
		string,
		{
			/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
			value?: SophosCentralJsonValue;
			/** Why this value was chosen. */
			comment?: string | null;
			/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
			sophosManaged?: boolean | null;
			/** The value Sophos recommends. */
			recommendedValue?: SophosCentralJsonValue;
			/** Unit of a numeric value. */
			unit?: string | null;
			/** Format of a string value. */
			format?: string | null;
		}
	>;
	'policies.getSetting': {
		/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
		value?: SophosCentralJsonValue;
		/** Why this value was chosen. */
		comment?: string | null;
		/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
		sophosManaged?: boolean | null;
		/** The value Sophos recommends. */
		recommendedValue?: SophosCentralJsonValue;
		/** Unit of a numeric value. */
		unit?: string | null;
		/** Format of a string value. */
		format?: string | null;
	};
	'policies.resetSetting': {
		/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
		value?: SophosCentralJsonValue;
		/** Why this value was chosen. */
		comment?: string | null;
		/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
		sophosManaged?: boolean | null;
		/** The value Sophos recommends. */
		recommendedValue?: SophosCentralJsonValue;
		/** Unit of a numeric value. */
		unit?: string | null;
		/** Format of a string value. */
		format?: string | null;
	};
	'policies.clone': {
		/** Unique API identifier for the policy. */
		id?: string | null;
		/** Policy name. */
		name?: string | null;
		/** Policy type. */
		type?: string | null;
		/** Whether the policy is managed by a partner or organization, 'true' mean yes. */
		lockedByManagingAccount?: boolean | null;
		/** Policy priority. */
		priority?: number | null;
		/** Tenant these resources belong to. */
		tenant?: {
			id?: string | null;
			name?: string | null;
		} | null;
		/** Whether the policy is turned on. */
		enabled?: boolean | null;
		/** Keys have specific names documented [here](https://developer.sophos.com/endpoint-policy-settings-all). */
		settings?: Record<
			string,
			{
				/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
				value?: SophosCentralJsonValue;
				/** Why this value was chosen. */
				comment?: string | null;
				/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
				sophosManaged?: boolean | null;
				/** The value Sophos recommends. */
				recommendedValue?: SophosCentralJsonValue;
				/** Unit of a numeric value. */
				unit?: string | null;
				/** Format of a string value. */
				format?: string | null;
			}
		> | null;
		/** Endpoints and endpoint groups for device policies, or users and user groups for user policies, by ID. */
		appliesTo?: {
			endpoints?: Array<string> | null;
			endpointGroups?: Array<string> | null;
			users?: Array<string> | null;
			userGroups?: Array<string> | null;
		} | null;
		/** When the policy should be turned off. */
		disableAt?: string | null;
		/** Time the policy was created. */
		createdAt?: string | null;
		createdBy?: {
			/** Principal ID. */
			id?: string | null;
			/** Type of the Principal. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
		/** Time the policy was last updated. */
		updatedAt?: string | null;
		updatedBy?: {
			/** Principal ID. */
			id?: string | null;
			/** Type of the Principal. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
	};
	'policies.getBase': {
		/** Unique API identifier for the policy. */
		id?: string | null;
		/** Policy name. */
		name?: string | null;
		/** Policy type. */
		type?: string | null;
		/** Whether the policy is managed by a partner or organization, 'true' mean yes. */
		lockedByManagingAccount?: boolean | null;
		/** Policy priority. */
		priority?: number | null;
		/** Tenant these resources belong to. */
		tenant?: {
			id?: string | null;
			name?: string | null;
		} | null;
		/** Whether the policy is turned on. */
		enabled?: boolean | null;
		/** Keys have specific names documented [here](https://developer.sophos.com/endpoint-policy-settings-all). */
		settings?: Record<
			string,
			{
				/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
				value?: SophosCentralJsonValue;
				/** Why this value was chosen. */
				comment?: string | null;
				/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
				sophosManaged?: boolean | null;
				/** The value Sophos recommends. */
				recommendedValue?: SophosCentralJsonValue;
				/** Unit of a numeric value. */
				unit?: string | null;
				/** Format of a string value. */
				format?: string | null;
			}
		> | null;
		/** Endpoints and endpoint groups for device policies, or users and user groups for user policies, by ID. */
		appliesTo?: {
			endpoints?: Array<string> | null;
			endpointGroups?: Array<string> | null;
			users?: Array<string> | null;
			userGroups?: Array<string> | null;
		} | null;
		/** When the policy should be turned off. */
		disableAt?: string | null;
		/** Time the policy was created. */
		createdAt?: string | null;
		createdBy?: {
			/** Principal ID. */
			id?: string | null;
			/** Type of the Principal. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
		/** Time the policy was last updated. */
		updatedAt?: string | null;
		updatedBy?: {
			/** Principal ID. */
			id?: string | null;
			/** Type of the Principal. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
	};
	'policies.updateBase': {
		/** Unique API identifier for the policy. */
		id?: string | null;
		/** Policy name. */
		name?: string | null;
		/** Policy type. */
		type?: string | null;
		/** Whether the policy is managed by a partner or organization, 'true' mean yes. */
		lockedByManagingAccount?: boolean | null;
		/** Policy priority. */
		priority?: number | null;
		/** Tenant these resources belong to. */
		tenant?: {
			id?: string | null;
			name?: string | null;
		} | null;
		/** Whether the policy is turned on. */
		enabled?: boolean | null;
		/** Keys have specific names documented [here](https://developer.sophos.com/endpoint-policy-settings-all). */
		settings?: Record<
			string,
			{
				/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
				value?: SophosCentralJsonValue;
				/** Why this value was chosen. */
				comment?: string | null;
				/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
				sophosManaged?: boolean | null;
				/** The value Sophos recommends. */
				recommendedValue?: SophosCentralJsonValue;
				/** Unit of a numeric value. */
				unit?: string | null;
				/** Format of a string value. */
				format?: string | null;
			}
		> | null;
		/** Endpoints and endpoint groups for device policies, or users and user groups for user policies, by ID. */
		appliesTo?: {
			endpoints?: Array<string> | null;
			endpointGroups?: Array<string> | null;
			users?: Array<string> | null;
			userGroups?: Array<string> | null;
		} | null;
		/** When the policy should be turned off. */
		disableAt?: string | null;
		/** Time the policy was created. */
		createdAt?: string | null;
		createdBy?: {
			/** Principal ID. */
			id?: string | null;
			/** Type of the Principal. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
		/** Time the policy was last updated. */
		updatedAt?: string | null;
		updatedBy?: {
			/** Principal ID. */
			id?: string | null;
			/** Type of the Principal. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
	};
	'policies.getBaseSettings': Record<
		string,
		{
			/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
			value?: SophosCentralJsonValue;
			/** Why this value was chosen. */
			comment?: string | null;
			/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
			sophosManaged?: boolean | null;
			/** The value Sophos recommends. */
			recommendedValue?: SophosCentralJsonValue;
			/** Unit of a numeric value. */
			unit?: string | null;
			/** Format of a string value. */
			format?: string | null;
		}
	>;
	'policies.updateBaseSettings': Record<
		string,
		{
			/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
			value?: SophosCentralJsonValue;
			/** Why this value was chosen. */
			comment?: string | null;
			/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
			sophosManaged?: boolean | null;
			/** The value Sophos recommends. */
			recommendedValue?: SophosCentralJsonValue;
			/** Unit of a numeric value. */
			unit?: string | null;
			/** Format of a string value. */
			format?: string | null;
		}
	>;
	'policies.resetBaseSettings': Record<
		string,
		{
			/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
			value?: SophosCentralJsonValue;
			/** Why this value was chosen. */
			comment?: string | null;
			/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
			sophosManaged?: boolean | null;
			/** The value Sophos recommends. */
			recommendedValue?: SophosCentralJsonValue;
			/** Unit of a numeric value. */
			unit?: string | null;
			/** Format of a string value. */
			format?: string | null;
		}
	>;
	'policies.getBaseSetting': {
		/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
		value?: SophosCentralJsonValue;
		/** Why this value was chosen. */
		comment?: string | null;
		/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
		sophosManaged?: boolean | null;
		/** The value Sophos recommends. */
		recommendedValue?: SophosCentralJsonValue;
		/** Unit of a numeric value. */
		unit?: string | null;
		/** Format of a string value. */
		format?: string | null;
	};
	'policies.updateBaseSetting': {
		/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
		value?: SophosCentralJsonValue;
		/** Why this value was chosen. */
		comment?: string | null;
		/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
		sophosManaged?: boolean | null;
		/** The value Sophos recommends. */
		recommendedValue?: SophosCentralJsonValue;
		/** Unit of a numeric value. */
		unit?: string | null;
		/** Format of a string value. */
		format?: string | null;
	};
	'policies.resetBaseSetting': {
		/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
		value?: SophosCentralJsonValue;
		/** Why this value was chosen. */
		comment?: string | null;
		/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
		sophosManaged?: boolean | null;
		/** The value Sophos recommends. */
		recommendedValue?: SophosCentralJsonValue;
		/** Unit of a numeric value. */
		unit?: string | null;
		/** Format of a string value. */
		format?: string | null;
	};
	'policies.cloneBase': {
		/** Unique API identifier for the policy. */
		id?: string | null;
		/** Policy name. */
		name?: string | null;
		/** Policy type. */
		type?: string | null;
		/** Whether the policy is managed by a partner or organization, 'true' mean yes. */
		lockedByManagingAccount?: boolean | null;
		/** Policy priority. */
		priority?: number | null;
		/** Tenant these resources belong to. */
		tenant?: {
			id?: string | null;
			name?: string | null;
		} | null;
		/** Whether the policy is turned on. */
		enabled?: boolean | null;
		/** Keys have specific names documented [here](https://developer.sophos.com/endpoint-policy-settings-all). */
		settings?: Record<
			string,
			{
				/** Setting value: a boolean, number, string, object, or an array of one of those, as the setting key requires. */
				value?: SophosCentralJsonValue;
				/** Why this value was chosen. */
				comment?: string | null;
				/** Whether Sophos manages the setting. When true, the value follows the Sophos default. */
				sophosManaged?: boolean | null;
				/** The value Sophos recommends. */
				recommendedValue?: SophosCentralJsonValue;
				/** Unit of a numeric value. */
				unit?: string | null;
				/** Format of a string value. */
				format?: string | null;
			}
		> | null;
		/** Endpoints and endpoint groups for device policies, or users and user groups for user policies, by ID. */
		appliesTo?: {
			endpoints?: Array<string> | null;
			endpointGroups?: Array<string> | null;
			users?: Array<string> | null;
			userGroups?: Array<string> | null;
		} | null;
		/** When the policy should be turned off. */
		disableAt?: string | null;
		/** Time the policy was created. */
		createdAt?: string | null;
		createdBy?: {
			/** Principal ID. */
			id?: string | null;
			/** Type of the Principal. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
		/** Time the policy was last updated. */
		updatedAt?: string | null;
		updatedBy?: {
			/** Principal ID. */
			id?: string | null;
			/** Type of the Principal. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
	};
	'scanningExclusions.list': {
		/** List of scanning exclusions. */
		items?: Array<{
			/** Unique ID for the scanning exclusion setting. */
			id?: string | null;
			/** Exclusion value. */
			value?: string | null;
			/** Scanning exclusion type. */
			type?: string | null;
			/** Default value of scan mode is "onDemandAndOnAccess" for exclusions of type path, posixPath and virtualPath, "onAccess" for process, web, pua, amsi. Behavioral and Detected Exploits (exploitMitigation) type exclusions do not support a scan mode. */
			scanMode?: string | null;
			/** Exclusion description added by the system. */
			description?: string | null;
			/** Comment indicating why the exclusion was created. */
			comment?: string | null;
			/** Whether a partner manages the exclusion. 'true' means that only the partner can change or delete it. */
			lockedByManagingAccount?: boolean | null;
		}> | null;
		pages?: {
			/** The 1-based page number being returned. */
			current?: number | null;
			/** The size of the page being returned. */
			size?: number | null;
			/** (Optional) The total number of pages that exist, if pageTotal=true in the request. */
			total?: number | null;
			/** (Optional) The total number of items across all pages. */
			items?: number | null;
			/** The maximum page size that can be requested. */
			maxSize?: number | null;
		} | null;
	};
	'scanningExclusions.create': {
		/** Unique ID for the scanning exclusion setting. */
		id?: string | null;
		/** Exclusion value. */
		value?: string | null;
		/** Scanning exclusion type. */
		type?: string | null;
		/** Default value of scan mode is "onDemandAndOnAccess" for exclusions of type path, posixPath and virtualPath, "onAccess" for process, web, pua, amsi. Behavioral and Detected Exploits (exploitMitigation) type exclusions do not support a scan mode. */
		scanMode?: string | null;
		/** Exclusion description added by the system. */
		description?: string | null;
		/** Comment indicating why the exclusion was created. */
		comment?: string | null;
		/** Whether a partner manages the exclusion. 'true' means that only the partner can change or delete it. */
		lockedByManagingAccount?: boolean | null;
	};
	'scanningExclusions.get': {
		/** Unique ID for the scanning exclusion setting. */
		id?: string | null;
		/** Exclusion value. */
		value?: string | null;
		/** Scanning exclusion type. */
		type?: string | null;
		/** Default value of scan mode is "onDemandAndOnAccess" for exclusions of type path, posixPath and virtualPath, "onAccess" for process, web, pua, amsi. Behavioral and Detected Exploits (exploitMitigation) type exclusions do not support a scan mode. */
		scanMode?: string | null;
		/** Exclusion description added by the system. */
		description?: string | null;
		/** Comment indicating why the exclusion was created. */
		comment?: string | null;
		/** Whether a partner manages the exclusion. 'true' means that only the partner can change or delete it. */
		lockedByManagingAccount?: boolean | null;
	};
	'scanningExclusions.update': {
		/** Unique ID for the scanning exclusion setting. */
		id?: string | null;
		/** Exclusion value. */
		value?: string | null;
		/** Scanning exclusion type. */
		type?: string | null;
		/** Default value of scan mode is "onDemandAndOnAccess" for exclusions of type path, posixPath and virtualPath, "onAccess" for process, web, pua, amsi. Behavioral and Detected Exploits (exploitMitigation) type exclusions do not support a scan mode. */
		scanMode?: string | null;
		/** Exclusion description added by the system. */
		description?: string | null;
		/** Comment indicating why the exclusion was created. */
		comment?: string | null;
		/** Whether a partner manages the exclusion. 'true' means that only the partner can change or delete it. */
		lockedByManagingAccount?: boolean | null;
	};
	'scanningExclusions.delete': {
		/** Whether the exclusion was deleted. */
		deleted?: boolean | null;
	};
	'intrusionPreventionExclusions.list': {
		/** List of Intrusion Prevention exclusions. */
		items?: Array<{
			/** Exclusion ID. */
			id?: string | null;
			/** Exclusion type. This is always `intrusionPrevention`. */
			type?: string | null;
			/** Local allowed ports. */
			localPorts?: Array<number> | null;
			/** Remote allowed ports. */
			remotePorts?: Array<number> | null;
			/** Direction property of the intrusion prevention exclusion. */
			direction?: string | null;
			/** Remote addresses to exempt from Intrusion Prevention checks. */
			remoteAddresses?: Array<string> | null;
			/** Exclusion comment. */
			comment?: string | null;
		}> | null;
		pages?: {
			/** The 1-based page number being returned. */
			current?: number | null;
			/** The size of the page being returned. */
			size?: number | null;
			/** (Optional) The total number of pages that exist, if pageTotal=true in the request. */
			total?: number | null;
			/** (Optional) The total number of items across all pages. */
			items?: number | null;
			/** The maximum page size that can be requested. */
			maxSize?: number | null;
		} | null;
	};
	'intrusionPreventionExclusions.create': {
		/** Exclusion ID. */
		id?: string | null;
		/** Exclusion type. This is always `intrusionPrevention`. */
		type?: string | null;
		/** Local allowed ports. */
		localPorts?: Array<number> | null;
		/** Remote allowed ports. */
		remotePorts?: Array<number> | null;
		/** Direction property of the intrusion prevention exclusion. */
		direction?: string | null;
		/** Remote addresses to exempt from Intrusion Prevention checks. */
		remoteAddresses?: Array<string> | null;
		/** Exclusion comment. */
		comment?: string | null;
	};
	'intrusionPreventionExclusions.get': {
		/** Exclusion ID. */
		id?: string | null;
		/** Exclusion type. This is always `intrusionPrevention`. */
		type?: string | null;
		/** Local allowed ports. */
		localPorts?: Array<number> | null;
		/** Remote allowed ports. */
		remotePorts?: Array<number> | null;
		/** Direction property of the intrusion prevention exclusion. */
		direction?: string | null;
		/** Remote addresses to exempt from Intrusion Prevention checks. */
		remoteAddresses?: Array<string> | null;
		/** Exclusion comment. */
		comment?: string | null;
	};
	'intrusionPreventionExclusions.update': {
		/** Exclusion ID. */
		id?: string | null;
		/** Exclusion type. This is always `intrusionPrevention`. */
		type?: string | null;
		/** Local allowed ports. */
		localPorts?: Array<number> | null;
		/** Remote allowed ports. */
		remotePorts?: Array<number> | null;
		/** Direction property of the intrusion prevention exclusion. */
		direction?: string | null;
		/** Remote addresses to exempt from Intrusion Prevention checks. */
		remoteAddresses?: Array<string> | null;
		/** Exclusion comment. */
		comment?: string | null;
	};
	'intrusionPreventionExclusions.delete': {
		/** Whether the exclusion was deleted. */
		deleted?: boolean | null;
	};
	'isolationExclusions.list': {
		/** List of isolation exclusions. */
		items?: Array<{
			/** Exclusion ID. */
			id?: string | null;
			/** Exclusion type. This is always `isolation`. */
			type?: string | null;
			/** Local allowed ports. */
			localPorts?: Array<number> | null;
			/** Remote allowed ports. */
			remotePorts?: Array<number> | null;
			/** IP traffic direction. */
			direction?: string | null;
			/** Remote addresses to exempt from isolation restrictions. */
			remoteAddresses?: Array<string> | null;
			/** Exclusion comment. */
			comment?: string | null;
		}> | null;
		pages?: {
			/** The 1-based page number being returned. */
			current?: number | null;
			/** The size of the page being returned. */
			size?: number | null;
			/** (Optional) The total number of pages that exist, if pageTotal=true in the request. */
			total?: number | null;
			/** (Optional) The total number of items across all pages. */
			items?: number | null;
			/** The maximum page size that can be requested. */
			maxSize?: number | null;
		} | null;
	};
	'isolationExclusions.create': {
		/** Exclusion ID. */
		id?: string | null;
		/** Exclusion type. This is always `isolation`. */
		type?: string | null;
		/** Local allowed ports. */
		localPorts?: Array<number> | null;
		/** Remote allowed ports. */
		remotePorts?: Array<number> | null;
		/** IP traffic direction. */
		direction?: string | null;
		/** Remote addresses to exempt from isolation restrictions. */
		remoteAddresses?: Array<string> | null;
		/** Exclusion comment. */
		comment?: string | null;
	};
	'isolationExclusions.get': {
		/** Exclusion ID. */
		id?: string | null;
		/** Exclusion type. This is always `isolation`. */
		type?: string | null;
		/** Local allowed ports. */
		localPorts?: Array<number> | null;
		/** Remote allowed ports. */
		remotePorts?: Array<number> | null;
		/** IP traffic direction. */
		direction?: string | null;
		/** Remote addresses to exempt from isolation restrictions. */
		remoteAddresses?: Array<string> | null;
		/** Exclusion comment. */
		comment?: string | null;
	};
	'isolationExclusions.update': {
		/** Exclusion ID. */
		id?: string | null;
		/** Exclusion type. This is always `isolation`. */
		type?: string | null;
		/** Local allowed ports. */
		localPorts?: Array<number> | null;
		/** Remote allowed ports. */
		remotePorts?: Array<number> | null;
		/** IP traffic direction. */
		direction?: string | null;
		/** Remote addresses to exempt from isolation restrictions. */
		remoteAddresses?: Array<string> | null;
		/** Exclusion comment. */
		comment?: string | null;
	};
	'isolationExclusions.delete': {
		/** Whether the exclusion was deleted. */
		deleted?: boolean | null;
	};
	'allowedItems.list': {
		/** Allowed items. */
		items?: Array<{
			/** Unique ID for the allowed application. */
			id?: string | null;
			/** Date and time (UTC) when the allowed application was created. */
			createdAt?: string | null;
			/** Date and time (UTC) when the allowed application was updated. */
			updatedAt?: string | null;
			/** Allowed item properties. */
			properties?: {
				/** File name. */
				fileName?: string | null;
				/** Path for the application. */
				path?: string | null;
				/** Sha256 value for the application. */
				sha256?: string | null;
				/** Value saved for the certificateSigner. */
				certificateSigner?: string | null;
			} | null;
			/** Comment indicating why the item was allowed. */
			comment?: string | null;
			/** Property by which an item is allowed. */
			type?: string | null;
			/** User. */
			createdBy?: {
				/** Unique ID for the user. */
				id?: string | null;
			} | null;
			/** User. */
			originPerson?: {
				/** Unique ID for the user. */
				id?: string | null;
			} | null;
			/** Represents a referenced object. */
			originEndpoint?: {
				/** The ID of the referenced object. */
				id?: string | null;
			} | null;
		}> | null;
		pages?: {
			/** The 1-based page number being returned. */
			current?: number | null;
			/** The size of the page being returned. */
			size?: number | null;
			/** (Optional) The total number of pages that exist, if pageTotal=true in the request. */
			total?: number | null;
			/** (Optional) The total number of items across all pages. */
			items?: number | null;
			/** The maximum page size that can be requested. */
			maxSize?: number | null;
		} | null;
	};
	'allowedItems.create': {
		/** Unique ID for the allowed application. */
		id?: string | null;
		/** Date and time (UTC) when the allowed application was created. */
		createdAt?: string | null;
		/** Date and time (UTC) when the allowed application was updated. */
		updatedAt?: string | null;
		/** Allowed item properties. */
		properties?: {
			/** File name. */
			fileName?: string | null;
			/** Path for the application. */
			path?: string | null;
			/** Sha256 value for the application. */
			sha256?: string | null;
			/** Value saved for the certificateSigner. */
			certificateSigner?: string | null;
		} | null;
		/** Comment indicating why the item was allowed. */
		comment?: string | null;
		/** Property by which an item is allowed. */
		type?: string | null;
		/** User. */
		createdBy?: {
			/** Unique ID for the user. */
			id?: string | null;
		} | null;
		/** User. */
		originPerson?: {
			/** Unique ID for the user. */
			id?: string | null;
		} | null;
		/** Represents a referenced object. */
		originEndpoint?: {
			/** The ID of the referenced object. */
			id?: string | null;
		} | null;
	};
	'allowedItems.get': {
		/** Unique ID for the allowed application. */
		id?: string | null;
		/** Date and time (UTC) when the allowed application was created. */
		createdAt?: string | null;
		/** Date and time (UTC) when the allowed application was updated. */
		updatedAt?: string | null;
		/** Allowed item properties. */
		properties?: {
			/** File name. */
			fileName?: string | null;
			/** Path for the application. */
			path?: string | null;
			/** Sha256 value for the application. */
			sha256?: string | null;
			/** Value saved for the certificateSigner. */
			certificateSigner?: string | null;
		} | null;
		/** Comment indicating why the item was allowed. */
		comment?: string | null;
		/** Property by which an item is allowed. */
		type?: string | null;
		/** User. */
		createdBy?: {
			/** Unique ID for the user. */
			id?: string | null;
		} | null;
		/** User. */
		originPerson?: {
			/** Unique ID for the user. */
			id?: string | null;
		} | null;
		/** Represents a referenced object. */
		originEndpoint?: {
			/** The ID of the referenced object. */
			id?: string | null;
		} | null;
	};
	'allowedItems.update': {
		/** Unique ID for the allowed application. */
		id?: string | null;
		/** Date and time (UTC) when the allowed application was created. */
		createdAt?: string | null;
		/** Date and time (UTC) when the allowed application was updated. */
		updatedAt?: string | null;
		/** Allowed item properties. */
		properties?: {
			/** File name. */
			fileName?: string | null;
			/** Path for the application. */
			path?: string | null;
			/** Sha256 value for the application. */
			sha256?: string | null;
			/** Value saved for the certificateSigner. */
			certificateSigner?: string | null;
		} | null;
		/** Comment indicating why the item was allowed. */
		comment?: string | null;
		/** Property by which an item is allowed. */
		type?: string | null;
		/** User. */
		createdBy?: {
			/** Unique ID for the user. */
			id?: string | null;
		} | null;
		/** User. */
		originPerson?: {
			/** Unique ID for the user. */
			id?: string | null;
		} | null;
		/** Represents a referenced object. */
		originEndpoint?: {
			/** The ID of the referenced object. */
			id?: string | null;
		} | null;
	};
	'allowedItems.delete': {
		deleted?: boolean | null;
	};
	'blockedItems.list': {
		/** Blocked items. */
		items?: Array<{
			/** Blocked item ID. */
			id?: string | null;
			/** Date and time (UTC) when the blocked item was created. */
			createdAt?: string | null;
			/** Date and time (UTC) when the blocked item was updated. */
			updatedAt?: string | null;
			/** Blocked item properties. */
			properties?: {
				/** File name. */
				fileName?: string | null;
				/** Path for the application. */
				path?: string | null;
				/** Sha256 value for the application. */
				sha256?: string | null;
				/** Value saved for the certificateSigner. */
				certificateSigner?: string | null;
			} | null;
			/** Comment indicating why the item was blocked. */
			comment?: string | null;
			/** Property by which an item is blocked. */
			type?: string | null;
			/** User. */
			createdBy?: {
				/** Unique ID for the user. */
				id?: string | null;
			} | null;
			/** User. */
			originPerson?: {
				/** Unique ID for the user. */
				id?: string | null;
			} | null;
			/** Represents a referenced object. */
			originEndpoint?: {
				/** The ID of the referenced object. */
				id?: string | null;
			} | null;
		}> | null;
		pages?: {
			/** The 1-based page number being returned. */
			current?: number | null;
			/** The size of the page being returned. */
			size?: number | null;
			/** (Optional) The total number of pages that exist, if pageTotal=true in the request. */
			total?: number | null;
			/** (Optional) The total number of items across all pages. */
			items?: number | null;
			/** The maximum page size that can be requested. */
			maxSize?: number | null;
		} | null;
	};
	'blockedItems.create': {
		/** Blocked item ID. */
		id?: string | null;
		/** Date and time (UTC) when the blocked item was created. */
		createdAt?: string | null;
		/** Date and time (UTC) when the blocked item was updated. */
		updatedAt?: string | null;
		/** Blocked item properties. */
		properties?: {
			/** File name. */
			fileName?: string | null;
			/** Path for the application. */
			path?: string | null;
			/** Sha256 value for the application. */
			sha256?: string | null;
			/** Value saved for the certificateSigner. */
			certificateSigner?: string | null;
		} | null;
		/** Comment indicating why the item was blocked. */
		comment?: string | null;
		/** Property by which an item is blocked. */
		type?: string | null;
		/** User. */
		createdBy?: {
			/** Unique ID for the user. */
			id?: string | null;
		} | null;
		/** User. */
		originPerson?: {
			/** Unique ID for the user. */
			id?: string | null;
		} | null;
		/** Represents a referenced object. */
		originEndpoint?: {
			/** The ID of the referenced object. */
			id?: string | null;
		} | null;
	};
	'blockedItems.get': {
		/** Blocked item ID. */
		id?: string | null;
		/** Date and time (UTC) when the blocked item was created. */
		createdAt?: string | null;
		/** Date and time (UTC) when the blocked item was updated. */
		updatedAt?: string | null;
		/** Blocked item properties. */
		properties?: {
			/** File name. */
			fileName?: string | null;
			/** Path for the application. */
			path?: string | null;
			/** Sha256 value for the application. */
			sha256?: string | null;
			/** Value saved for the certificateSigner. */
			certificateSigner?: string | null;
		} | null;
		/** Comment indicating why the item was blocked. */
		comment?: string | null;
		/** Property by which an item is blocked. */
		type?: string | null;
		/** User. */
		createdBy?: {
			/** Unique ID for the user. */
			id?: string | null;
		} | null;
		/** User. */
		originPerson?: {
			/** Unique ID for the user. */
			id?: string | null;
		} | null;
		/** Represents a referenced object. */
		originEndpoint?: {
			/** The ID of the referenced object. */
			id?: string | null;
		} | null;
	};
	'blockedItems.delete': {
		deleted?: boolean | null;
	};
	'endpoints.updateIsolationMany': {
		/** List of endpoint isolation requests that were accepted. */
		items?: Array<{
			/** Endpoint ID. */
			id?: string | null;
			/** Response to a request to set the desired isolation state of an endpoint. */
			isolation?: {
				/** Whether the endpoint should be isolated or not. */
				enabled?: boolean | null;
				/** When isolation was last enabled for the endpoint. */
				lastEnabledAt?: string | null;
				lastEnabledBy?: {
					/** Principal Email or clientId. */
					id?: string | null;
					/** Principal type. */
					type?: string | null;
					/** Account type. */
					accountType?: string | null;
					/** Account ID. */
					accountId?: string | null;
				} | null;
				/** When isolation was last disabled for the endpoint. */
				lastDisabledAt?: string | null;
				lastDisabledBy?: {
					/** Principal Email or clientId. */
					id?: string | null;
					/** Principal type. */
					type?: string | null;
					/** Account type. */
					accountType?: string | null;
					/** Account ID. */
					accountId?: string | null;
				} | null;
				/** Reason endpoint should be isolated or not. */
				comment?: string | null;
			} | null;
		}> | null;
		/** List of endpoint isolation requests that could not be accepted. */
		errors?: Array<{
			/** The endpoint id. */
			id?: string | null;
			/** Machine-readable error code for an endpoint action request. The errorMessage field of the error response will contain a human-readable description of the error. */
			errorCode?: string | null;
			/** Optional code that maps to an error message. */
			endpointErrorCode?: string | null;
			/** A human-readable error message describing the error in more detail. */
			errorMessage?: string | null;
		}> | null;
	};
	'endpoints.getIsolation': {
		/** Whether the endpoint should be isolated or not. */
		enabled?: boolean | null;
		/** When isolation was last enabled for the endpoint. */
		lastEnabledAt?: string | null;
		lastEnabledBy?: {
			/** Principal Email or clientId. */
			id?: string | null;
			/** Principal type. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
		/** When isolation was last disabled for the endpoint. */
		lastDisabledAt?: string | null;
		lastDisabledBy?: {
			/** Principal Email or clientId. */
			id?: string | null;
			/** Principal type. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
		/** Reason endpoint should be isolated or not. */
		comment?: string | null;
	};
	'endpoints.updateIsolation': {
		/** Whether the endpoint should be isolated or not. */
		enabled?: boolean | null;
		/** When isolation was last enabled for the endpoint. */
		lastEnabledAt?: string | null;
		lastEnabledBy?: {
			/** Principal Email or clientId. */
			id?: string | null;
			/** Principal type. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
		/** When isolation was last disabled for the endpoint. */
		lastDisabledAt?: string | null;
		lastDisabledBy?: {
			/** Principal Email or clientId. */
			id?: string | null;
			/** Principal type. */
			type?: string | null;
			/** Account type. */
			accountType?: string | null;
			/** Account ID. */
			accountId?: string | null;
		} | null;
		/** Reason endpoint should be isolated or not. */
		comment?: string | null;
	};
	'endpointGroups.delete': {
		deleted?: boolean | null;
	};
	'endpointGroups.addEndpoints': {
		/** Endpoints added. */
		addedEndpoints?: Array<{
			/** Unique endpoint ID. */
			id?: string | null;
			/** Endpoint hostname. */
			hostname?: string | null;
		}> | null;
		/** Can't add endpoints to a group. */
		errors?: {
			endpointsNotFound?: Array<string> | null;
			endpointsOfWrongType?: Array<string> | null;
		} | null;
	};
	'endpointGroups.removeEndpoints': {
		removedEndpoints?: Array<{
			/** Unique endpoint ID. */
			id?: string | null;
			/** Endpoint hostname. */
			hostname?: string | null;
		}> | null;
		/** Can't remove endpoints from a group. */
		errors?: {
			endpointsNotFound?: Array<string> | null;
		} | null;
	};
	'endpointGroups.removeEndpoint': {
		removed?: boolean | null;
	};
	'alerts.act': {
		/** Alert action ID. */
		id?: string | null;
		/** Alert ID. */
		alertId?: string | null;
		/** Actions that you can perform on these alerts. */
		action?: string | null;
		/** Status of an alert action. */
		status?: string | null;
		/** Time when the action was requested. */
		requestedAt?: string | null;
		/** Time when the action was completed. */
		completedAt?: string | null;
		/** Time when the action was started. */
		startedAt?: string | null;
		/** Result of the action. */
		result?: string | null;
	};
};

export type SophosCentralOperationOutputs = {
	[Id in keyof SophosCentralProviderOutputs]:
		| SophosCentralProviderOutputs[Id]
		| { ok: true; status: number };
};
