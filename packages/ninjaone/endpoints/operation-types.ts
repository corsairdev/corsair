// Generated from NinjaOne's OpenAPI spec (https://app.ninjaone.com/apidocs/NinjaRMM-API-v2.json,
// fetched 2026-12-11); ninjaone-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. The runtime projects reviewed response fields.

export type NinjaOneJsonValue =
	| null
	| boolean
	| number
	| string
	| NinjaOneJsonValue[]
	| { [key: string]: NinjaOneJsonValue | undefined };

export const NINJAONE_OPERATION_IDS = [
	'activities.list',
	'activities.listForDevice',
	'alerts.list',
	'alerts.listForDevice',
	'devices.get',
	'devices.list',
	'devices.listForOrganization',
	'devices.rename',
	'inventory.listDisks',
	'inventory.listProcessors',
	'inventory.listSoftware',
	'inventory.listVolumes',
	'locations.create',
	'locations.list',
	'locations.listForOrganization',
	'organizations.get',
	'organizations.list',
	'organizations.update',
	'patches.listOperatingSystem',
	'patches.listSoftware',
	'policies.list',
] as const;

export type NinjaOneOperationId = (typeof NINJAONE_OPERATION_IDS)[number];

export type NinjaOneOperationInputs = {
	'activities.list': {
		/** Return activities recorded prior to specified date */
		before?: string;
		/** Return activities recorded after to specified date */
		after?: string;
		/** Return activities recorded that are newer than specified activity ID */
		olderThan?: number;
		/** Return activities recorded that are older than specified activity ID */
		newerThan?: number;
		/** Return activities of type */
		type?: string;
		/** Return activities with status(es) */
		status?: string;
		/** Limit number of activities to return */
		pageSize?: number;
		/** Start timestamp (ISO-8601) */
		startTime?: string;
		/** End timestamp (ISO-8601) */
		endTime?: string;
	};
	'activities.listForDevice': {
		/** Device identifier */
		id: number;
		/** Return activities recorded that are newer than specified activity ID */
		olderThan?: number;
		/** Return activities recorded that are older than specified activity ID */
		newerThan?: number;
		/** Return activities with status(es) */
		status?: string;
		/** Limit number of activities to return */
		pageSize?: number;
		/** Start time for filtering activities (ISO-8601 format) */
		startTime?: string;
		/** End time for filtering activities (ISO-8601 format) */
		endTime?: string;
	};
	'alerts.list': {
		/** Alert Source filter */
		sourceType?: string;
	};
	'alerts.listForDevice': {
		/** Device identifier */
		id: number;
	};
	'devices.get': {
		/** Device identifier */
		id: number;
	};
	'devices.list': {
		/** Limit number of devices to return */
		pageSize?: number;
		/** Last Node ID from previous page */
		after?: number;
	};
	'devices.listForOrganization': {
		/** Organization identifier */
		id: number;
		/** Limit number of devices to return */
		pageSize?: number;
		/** Last Node ID from previous page */
		after?: number;
	};
	'devices.rename': {
		/** Device identifier */
		id: number;
		/** Display name (User assigned) */
		displayName: string;
	};
	'inventory.listDisks': {
		/** Device identifier */
		id: number;
	};
	'inventory.listProcessors': {
		/** Device identifier */
		id: number;
	};
	'inventory.listSoftware': {
		/** Device identifier */
		id: number;
	};
	'inventory.listVolumes': {
		/** Device identifier */
		id: number;
		/** Include BitLocker status for supported volumes. */
		include?: 'bl';
	};
	'locations.create': {
		id: number;
		/** Location name */
		name: string;
		/** Description */
		description?: string;
	};
	'locations.list': {
		/** Limit number of locations to return */
		pageSize?: number;
		/** Last Location Identifier from previous page */
		after?: number;
	};
	'locations.listForOrganization': {
		/** Organization identifier */
		id: number;
	};
	'organizations.get': {
		/** Organization identifier */
		id: number;
	};
	'organizations.list': {
		/** Limit number of organizations to return */
		pageSize?: number;
		/** Last Organization Identifier from previous page */
		after?: number;
	};
	'organizations.update': {
		/** Organization identifier */
		id: number;
		/** Organization full name */
		name: string;
		/** Organization Description */
		description?: string;
	};
	'patches.listOperatingSystem': {
		/** Device identifier */
		id: number;
		/** Patch Status filter */
		status?: string;
		/** Patch Type filter */
		type?: string;
		/** Patch Severity filter */
		severity?: string;
	};
	'patches.listSoftware': {
		/** Device identifier */
		id: number;
		/** Patch Status filter */
		status?: string;
		/** Patch Type filter */
		type?: string;
		/** Patch Impact filter */
		impact?: string;
	};
	'policies.list': Record<string, never>;
};

type NinjaOneProviderOutputs = {
	'activities.list': {
		/** Last recorded activity ID for account */
		lastActivityId?: number | null;
		activities?: Array<{
			/** Activity identifier */
			id?: number | null;
			/** Activity timestamp */
			activityTime?: number | null;
			/** Device identifier */
			deviceId?: number | null;
			/** Severity */
			severity?: string | null;
			/** Priority */
			priority?: string | null;
			/** Activity series UID (job/condition UID) */
			seriesUid?: string | null;
			/** Activity type code */
			activityType?: string | null;
			/** Activity status code */
			statusCode?: string | null;
			/** Activity result */
			activityResult?: string | null;
		}> | null;
	};
	'activities.listForDevice': {
		/** Last recorded activity ID for account */
		lastActivityId?: number | null;
		activities?: Array<{
			/** Activity identifier */
			id?: number | null;
			/** Activity timestamp */
			activityTime?: number | null;
			/** Device identifier */
			deviceId?: number | null;
			/** Severity */
			severity?: string | null;
			/** Priority */
			priority?: string | null;
			/** Activity series UID (job/condition UID) */
			seriesUid?: string | null;
			/** Activity type code */
			activityType?: string | null;
			/** Activity status code */
			statusCode?: string | null;
			/** Activity result */
			activityResult?: string | null;
		}> | null;
		/** Last recorded activity ID for device */
		lastNodeActivityId?: number | null;
	};
	'alerts.list': Array<{
		/** Alert UID (activity series UID) */
		uid?: string | null;
		/** Device identifier */
		deviceId?: number | null;
		/** Alert creation timestamp */
		createTime?: number | null;
		/** Alert last updated */
		updateTime?: number | null;
		/** Alert origin */
		sourceType?: string | null;
		priority?: string | null;
		severity?: string | null;
		conditionHealthStatus?: string | null;
	}>;
	'alerts.listForDevice': Array<{
		/** Alert UID (activity series UID) */
		uid?: string | null;
		/** Device identifier */
		deviceId?: number | null;
		/** Alert creation timestamp */
		createTime?: number | null;
		/** Alert last updated */
		updateTime?: number | null;
		/** Alert origin */
		sourceType?: string | null;
		priority?: string | null;
		severity?: string | null;
		conditionHealthStatus?: string | null;
	}>;
	'devices.get': {
		/** Node (Device) identifier */
		id?: number | null;
		/** Node (Device) UUID */
		uid?: string | null;
		/** Organization identifier */
		organizationId?: number | null;
		/** Location identifier */
		locationId?: number | null;
		/** Node Class */
		nodeClass?: string | null;
		/** Node Role identifier */
		nodeRoleId?: number | null;
		/** Assigned policy ID (overrides organization and location policy mapping) */
		policyId?: number | null;
		/** Approval Status */
		approvalStatus?: string | null;
		/** Is Offline? */
		offline?: boolean | null;
		/** Display Name */
		displayName?: string | null;
		/** System Name */
		systemName?: string | null;
		/** Created */
		created?: number | null;
		/** Last Contact */
		lastContact?: number | null;
		/** Last data submission timestamp */
		lastUpdate?: number | null;
		/** Tags */
		tags?: Array<string> | null;
		/** Device type */
		deviceType?: string | null;
	};
	'devices.list': Array<{
		/** Node (Device) identifier */
		id?: number | null;
		/** Node (Device) UUID */
		uid?: string | null;
		/** Organization identifier */
		organizationId?: number | null;
		/** Location identifier */
		locationId?: number | null;
		/** Node Class */
		nodeClass?: string | null;
		/** Node Role identifier */
		nodeRoleId?: number | null;
		/** Assigned policy ID (overrides organization and location policy mapping) */
		policyId?: number | null;
		/** Approval Status */
		approvalStatus?: string | null;
		/** Is Offline? */
		offline?: boolean | null;
		/** Display Name */
		displayName?: string | null;
		/** System Name */
		systemName?: string | null;
		/** Created */
		created?: number | null;
		/** Last Contact */
		lastContact?: number | null;
		/** Last data submission timestamp */
		lastUpdate?: number | null;
		/** Tags */
		tags?: Array<string> | null;
	}>;
	'devices.listForOrganization': Array<{
		/** Node (Device) identifier */
		id?: number | null;
		/** Node (Device) UUID */
		uid?: string | null;
		/** Organization identifier */
		organizationId?: number | null;
		/** Location identifier */
		locationId?: number | null;
		/** Node Class */
		nodeClass?: string | null;
		/** Node Role identifier */
		nodeRoleId?: number | null;
		/** Assigned policy ID (overrides organization and location policy mapping) */
		policyId?: number | null;
		/** Approval Status */
		approvalStatus?: string | null;
		/** Is Offline? */
		offline?: boolean | null;
		/** Display Name */
		displayName?: string | null;
		/** System Name */
		systemName?: string | null;
		/** Created */
		created?: number | null;
		/** Last Contact */
		lastContact?: number | null;
		/** Last data submission timestamp */
		lastUpdate?: number | null;
		/** Tags */
		tags?: Array<string> | null;
	}>;
	'devices.rename': {
		/** NinjaOne accepted the call; it answered with no body. */
		success: true;
	};
	'inventory.listDisks': Array<{
		/** Number of bytes per sector */
		bytesPerSector?: number | null;
		/** Description */
		description?: string | null;
		/** Interface type */
		interfaceType?: string | null;
		/** Manufacturer */
		manufacturer?: string | null;
		/** Media Type */
		mediaType?: string | null;
		/** Model */
		model?: string | null;
		/** Name */
		name?: string | null;
		/** Number of partitions */
		partitionCount?: number | null;
		/** Size (Bytes) */
		size?: number | null;
		/** Is S.M.A.R.T. capable? */
		smartCapable?: boolean | null;
		/** Status */
		status?: string | null;
	}>;
	'inventory.listProcessors': Array<{
		/** Architecture */
		architecture?: string | null;
		/** Max Clock Speed */
		maxClockSpeed?: number | null;
		/** Current Clock Speed */
		clockSpeed?: number | null;
		/** Name */
		name?: string | null;
		/** Number of Cores */
		numCores?: number | null;
		/** Number of Logical Cores] */
		numLogicalCores?: number | null;
	}>;
	'inventory.listSoftware': Array<{
		/** Installation Date */
		installDate?: string | null;
		/** Product Name */
		name?: string | null;
		/** Publisher */
		publisher?: string | null;
		/** Size on disk */
		size?: number | null;
		/** Version */
		version?: string | null;
		/** Product Code */
		productCode?: string | null;
		/** Is System Component */
		isSystemComponent?: boolean | null;
	}>;
	'inventory.listVolumes': Array<{
		/** Name */
		name?: string | null;
		/** Drive Letter */
		driveLetter?: string | null;
		/** Volume Label */
		label?: string | null;
		/** Device Type */
		deviceType?: string | null;
		/** File System Type */
		fileSystem?: string | null;
		/** Automatically Mounted */
		autoMount?: boolean | null;
		/** Compressed */
		compressed?: boolean | null;
		/** Capacity (bytes) */
		capacity?: number | null;
		/** Free Space (bytes) */
		freeSpace?: number | null;
		/** BitLocker Status */
		bitLockerStatus?: {
			/** Volume encryption or decryption status. */
			conversionStatus?: string | null;
			/** Indicated the encryption algorithm and key size used on the volume */
			encryptionMethod?: string | null;
			/** indicates whether the volume and its encryption key (if any) are secured. */
			protectionStatus?: string | null;
			/** Indicates whether the contents of the volume are accessible from Windows */
			lockStatus?: string | null;
			/** Is initialized for protection */
			initializedForProtection?: boolean | null;
		} | null;
	}>;
	'locations.create': {
		/** Location name */
		name?: string | null;
		/** Description */
		description?: string | null;
		/** Location identifier */
		id?: number | null;
	};
	'locations.list': Array<{
		/** Location name */
		name?: string | null;
		/** Description */
		description?: string | null;
		/** Location identifier */
		id?: number | null;
		/** Organization identifier */
		organizationId?: number | null;
	}>;
	'locations.listForOrganization': Array<{
		/** Location name */
		name?: string | null;
		/** Description */
		description?: string | null;
		/** Location identifier */
		id?: number | null;
	}>;
	'organizations.get': {
		/** Organization full name */
		name?: string | null;
		/** Organization Description */
		description?: string | null;
		/** Device Approval Mode */
		nodeApprovalMode?: string | null;
		/** Organization identifier */
		id?: number | null;
		/** List of locations */
		locations?: Array<{
			/** Location name */
			name?: string | null;
			/** Description */
			description?: string | null;
			/** Location identifier */
			id?: number | null;
		}> | null;
		/** Node role policy assignments */
		policies?: Array<{
			/** Node Role Identifier */
			nodeRoleId?: number | null;
			/** Policy Identifier */
			policyId?: number | null;
		}> | null;
	};
	'organizations.list': Array<{
		/** Organization full name */
		name?: string | null;
		/** Organization Description */
		description?: string | null;
		/** Device Approval Mode */
		nodeApprovalMode?: string | null;
		/** Organization identifier */
		id?: number | null;
	}>;
	'organizations.update': {
		/** NinjaOne accepted the call; it answered with no body. */
		success: true;
	};
	'patches.listOperatingSystem': Array<{
		/** Identifier */
		id?: string | null;
		/** Name */
		name?: string | null;
		/** Severity */
		severity?: string | null;
		/** Status */
		status?: string | null;
		/** Type */
		type?: string | null;
		/** Installation attempt timestamp */
		installedAt?: number | null;
		/** Patch release date */
		releaseDate?: number | null;
		/** Patch version */
		version?: string | null;
		/** Operating system family the patch applies to */
		os?: string | null;
		/** Whether installing the patch requires a reboot */
		rebootRequired?: string | null;
		/** KB Number */
		kbNumber?: string | null;
	}>;
	'patches.listSoftware': Array<{
		/** Identifier */
		id?: string | null;
		/** Software product identifier */
		productIdentifier?: string | null;
		/** Patch title */
		title?: string | null;
		/** Impact */
		impact?: string | null;
		/** Status */
		status?: string | null;
		/** Patch type */
		type?: string | null;
		/** Installation attempt timestamp */
		installedAt?: number | null;
		/** Vendor's published release date, null if unknown */
		releaseDate?: number | null;
		/** Vendor's own version string, null if not available */
		version?: string | null;
		/** Patch architecture, null if unknown */
		architecture?: string | null;
		/** Operating system family, null if unknown */
		os?: string | null;
		/** Vendor name, null if not available */
		vendor?: string | null;
		/** Whether a reboot is required after installation, null if unknown */
		rebootRequired?: string | null;
	}>;
	'policies.list': Array<{
		/** Policy identifier */
		id?: number | null;
		/** Parent Policy identifier */
		parentPolicyId?: number | null;
		/** Name */
		name?: string | null;
		/** Description */
		description?: string | null;
		/** Node Class */
		nodeClass?: string | null;
		/** Last update timestamp */
		updated?: number | null;
		/** Is Default Policy for Node Class */
		nodeClassDefault?: boolean | null;
	}>;
};

export type NinjaOneOperationOutputs = {
	[Id in keyof NinjaOneProviderOutputs]:
		| NinjaOneProviderOutputs[Id]
		| { ok: true; status: number };
};
