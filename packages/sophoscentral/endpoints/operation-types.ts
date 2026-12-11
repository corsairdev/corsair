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
	'alerts.get',
	'alerts.list',
	'endpointGroups.create',
	'endpointGroups.get',
	'endpointGroups.list',
	'endpointGroups.listByType',
	'endpointGroups.listEndpoints',
	'endpointGroups.update',
	'endpoints.get',
	'endpoints.getAdaptiveProtection',
	'endpoints.list',
	'endpoints.requestUpdateCheck',
	'endpoints.scan',
	'peripherals.get',
	'peripherals.list',
	'roles.get',
	'roles.list',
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
};

export type SophosCentralOperationOutputs = {
	[Id in keyof SophosCentralProviderOutputs]:
		| SophosCentralProviderOutputs[Id]
		| { ok: true; status: number };
};
