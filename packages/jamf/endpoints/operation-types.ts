// Generated from Jamf's OpenAPI spec (https://developer.jamf.com/jamf-pro/openapi/jamf-pro-api.json,
// fetched 2026-12-11); jamf-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. The runtime projects the
// fields in the manifest.

export type JamfJsonValue =
	| null
	| boolean
	| number
	| string
	| JamfJsonValue[]
	| { [key: string]: JamfJsonValue | undefined };

export const JAMF_OPERATION_IDS = [
	'buildings.create',
	'buildings.delete',
	'buildings.deleteMany',
	'buildings.get',
	'buildings.list',
	'buildings.update',
	'categories.create',
	'categories.delete',
	'categories.deleteMany',
	'categories.get',
	'categories.list',
	'categories.update',
	'computers.get',
	'computers.list',
	'departments.create',
	'departments.delete',
	'departments.deleteMany',
	'departments.get',
	'departments.list',
	'departments.update',
	'inventory.getStatistics',
	'mobileDevices.get',
	'mobileDevices.list',
	'sites.list',
	'version.get',
] as const;

export type JamfOperationId = (typeof JAMF_OPERATION_IDS)[number];

export type JamfComputerSectionV4Input =
	| 'GENERAL'
	| 'HARDWARE'
	| 'SECURITY'
	| 'OPERATING_SYSTEM'
	| 'GROUP_MEMBERSHIPS';

export type JamfBuilding = {
	id?: string | null;
	name?: string | null;
	streetAddress1?: string | null;
	streetAddress2?: string | null;
	city?: string | null;
	stateProvince?: string | null;
	zipPostalCode?: string | null;
	country?: string | null;
};

export type JamfBuildingSearchResults = {
	totalCount?: number | null;
	results?: Array<JamfBuilding> | null;
};

export type JamfCategoriesSearchResults = {
	totalCount?: number | null;
	results?: Array<JamfCategory> | null;
};

export type JamfCategory = {
	id?: string | null;
	name?: string | null;
	priority?: number | null;
};

export type JamfComputerExtensionAttribute = {
	/** An identifier of extension attribute definition. */
	definitionId?: string | null;
	/** A human-readable name by which attribute can be referred to. */
	name?: string | null;
	/** An additional explanation of exact attribute meaning, possible values, etc. */
	description?: string | null;
	enabled?: boolean | null;
	multiValue?: boolean | null;
	/** A value of extension attribute, in some rare cases there may be multiple values present, hence the array. */
	values?: Array<string> | null;
	/** A data type of extension attribute. */
	dataType?: string | null;
	/** A closed list of possible values (applies to `popup` input type). */
	options?: Array<string> | null;
	/** The input method. `text` is most common and means simply free text, `popup` i a closed list of values from which one or many can be selected and `script` value is calculated and can never be set directly. */
	inputType?: string | null;
};

export type JamfComputerGeneralV4 = {
	name?: string | null;
	jamfBinaryVersion?: string | null;
	platform?: string | null;
	supervised?: boolean | null;
	mdmCapable?: JamfComputerMdmCapability | null;
	reportDate?: string | null;
	site?: JamfComputerSite | null;
	enrolledViaAutomatedDeviceEnrollment?: boolean | null;
	userApprovedMdm?: boolean | null;
};

export type JamfComputerHardware = {
	make?: string | null;
	model?: string | null;
	modelIdentifier?: string | null;
	/** Processor Speed in MHz. */
	processorSpeedMhz?: number | null;
	processorCount?: number | null;
	coreCount?: number | null;
	processorType?: string | null;
	processorArchitecture?: string | null;
	/** Total RAM Size in MB. */
	totalRamMegabytes?: number | null;
};

export type JamfComputerInventorySearchResultsV4 = {
	totalCount?: number | null;
	results?: Array<JamfComputerInventoryV4> | null;
};

export type JamfComputerInventoryV4 = {
	id?: string | null;
	general?: JamfComputerGeneralV4 | null;
	hardware?: JamfComputerHardware | null;
	security?: JamfComputerSecurity | null;
	operatingSystem?: JamfComputerOperatingSystem | null;
	groupMemberships?: Array<JamfGroupMembership> | null;
};

export type JamfComputerMdmCapability = {
	capable?: boolean | null;
	/** Deprecated. Use userManagementInfo instead. */
	capableUsers?: Array<string> | null;
	userManagementInfo?: Array<JamfComputerUserManagementInfo> | null;
};

export type JamfComputerOperatingSystem = {
	name?: string | null;
	version?: string | null;
	build?: string | null;
	/** Collected for macOS 13.0 or later */
	supplementalBuildVersion?: string | null;
	/** Collected for macOS 13.0 or later */
	rapidSecurityResponse?: string | null;
	activeDirectoryStatus?: string | null;
	fileVault2Status?: string | null;
	softwareUpdateDeviceId?: string | null;
	extensionAttributes?: Array<JamfComputerExtensionAttribute> | null;
};

export type JamfComputerSecurity = {
	sipStatus?: string | null;
	gatekeeperStatus?: string | null;
	xprotectVersion?: string | null;
	autoLoginDisabled?: boolean | null;
	/** Collected for macOS 10.14.4 or later */
	remoteDesktopEnabled?: boolean | null;
	/** Collected for macOS 10.15.0 or later */
	activationLockEnabled?: boolean | null;
	firewallEnabled?: boolean | null;
	/** Collected for macOS 10.15.0 or later */
	secureBootLevel?: string | null;
};

export type JamfComputerSite = {
	id?: string | null;
	name?: string | null;
};

export type JamfComputerUserManagementInfo = {
	capableUser?: string | null;
	managementId?: string | null;
};

export type JamfDepartment = {
	id?: string | null;
	name?: string | null;
};

export type JamfDepartmentsSearchResults = {
	totalCount?: number | null;
	results?: Array<JamfDepartment> | null;
};

export type JamfGroupMembership = {
	groupId?: string | null;
	groupName?: string | null;
	groupDescription?: string | null;
	/** Indicates that group is smart group */
	smartGroup?: boolean | null;
};

export type JamfHrefResponse = {
	id?: string | null;
};

/** Jamf Pro Inventory statistics object. Aggregates managed/unmanaged devices and computers counters */
export type JamfInventoryInformation = {
	/** Number of managed computers in inventory. */
	managedComputers?: number | null;
	/** Number of unmanaged computers in inventory. */
	unmanagedComputers?: number | null;
	/** Number of managed devices in inventory. */
	managedDevices?: number | null;
	/** Number of unmanaged devices in inventory. */
	unmanagedDevices?: number | null;
};

export type JamfJamfProVersion = {
	version?: string | null;
};

export type JamfMobileDeviceSearchResultsV2 = {
	totalCount?: number | null;
	results?: Array<JamfMobileDeviceV2> | null;
};

export type JamfMobileDeviceV2 = {
	id?: string | null;
	name?: string | null;
	model?: string | null;
	modelIdentifier?: string | null;
	type?: string | null;
	softwareUpdateDeviceId?: string | null;
};

export type JamfV1Site = {
	id?: string | null;
	/** Platform division identifier (UUID) for this site. */
	divisionId?: string | null;
	name?: string | null;
};

export type JamfOperationInputs = {
	'buildings.create': {
		name: string;
		streetAddress1?: string | null;
		streetAddress2?: string | null;
		city?: string | null;
		stateProvince?: string | null;
		zipPostalCode?: string | null;
		country?: string | null;
	};
	'buildings.delete': {
		/** instance id of building record */
		id: string;
	};
	'buildings.deleteMany': {
		ids: Array<string>;
	};
	'buildings.get': {
		/** instance id of building record */
		id: string;
	};
	'buildings.list': {
		page?: number;
		'page-size'?: number;
		/** Sorting criteria in the format: property:asc/desc. Default sort is id:asc. Multiple sort criteria are supported and must be separated with a comma. Example: sort=date:desc,name:asc */
		sort?: Array<string>;
		/** Query in the RSQL format, allowing to filter buildings collection. Default filter is empty query - returning all results for the requested page. Fields allowed in the query: name, streetAddress1, streetAddress2, city, stateProvince, zipPostalCode, country. This param can be combined with paging… */
		filter?: string;
	};
	'buildings.update': {
		/** instance id of building record */
		id: string;
		name: string;
		streetAddress1?: string | null;
		streetAddress2?: string | null;
		city?: string | null;
		stateProvince?: string | null;
		zipPostalCode?: string | null;
		country?: string | null;
	};
	'categories.create': {
		name: string;
		priority: number;
	};
	'categories.delete': {
		/** instance id of category record */
		id: string;
	};
	'categories.deleteMany': {
		ids: Array<string>;
	};
	'categories.get': {
		/** instance id of category record */
		id: string;
	};
	'categories.list': {
		page?: number;
		'page-size'?: number;
		/** Sorting criteria in the format: property:asc/desc. Default sort is id:asc. Multiple sort criteria are supported and must be separated with a comma. Example: sort=date:desc,name:asc */
		sort?: Array<string>;
		/** Query in the RSQL format, allowing to filter categories collection. Default filter is empty query - returning all results for the requested page. Fields allowed in the query: name, priority. This param can be combined with paging and sorting. Example: filter=name=="Apps*" and priority>=5 */
		filter?: string;
	};
	'categories.update': {
		/** instance id of category record */
		id: string;
		name: string;
		priority: number;
	};
	'computers.get': {
		/** instance id of computer record */
		id: string;
		/** section of computer details, if not specified, General section data is returned. Multiple section parameters are supported, e.g. section=general&amp;section=hardware */
		section?: Array<JamfComputerSectionV4Input>;
	};
	'computers.list': {
		/** section of computer details, if not specified, General section data is returned. Multiple section parameters are supported, e.g. section=GENERAL&amp;section=HARDWARE */
		section?: Array<JamfComputerSectionV4Input>;
		page?: number;
		'page-size'?: number;
	};
	'departments.create': {
		name: string;
	};
	'departments.delete': {
		/** instance id of department record */
		id: string;
	};
	'departments.deleteMany': {
		ids: Array<string>;
	};
	'departments.get': {
		/** instance id of department record */
		id: string;
	};
	'departments.list': {
		page?: number;
		'page-size'?: number;
		/** Sorting criteria in the format: property:asc/desc. Default sort is id:asc. Multiple sort criteria are supported and must be separated with a comma. Example: sort=date:desc,name:asc */
		sort?: Array<string>;
		/** Query in the RSQL format, allowing to filter department collection. Default filter is empty query - returning all results for the requested page. Fields allowed in the query: id, name. Example: name=="*department*" */
		filter?: string;
	};
	'departments.update': {
		/** instance id of department record */
		id: string;
		name: string;
	};
	'inventory.getStatistics': Record<string, never>;
	'mobileDevices.get': {
		/** instance id of mobile device record */
		id: string;
	};
	'mobileDevices.list': {
		page?: number;
		'page-size'?: number;
		/** Sorting criteria in the format: property:asc/desc. Default sort is id:asc. Multiple sort criteria are supported and must be separated with a comma. Example: sort=date:desc,name:asc */
		sort?: Array<string>;
	};
	'sites.list': Record<string, never>;
	'version.get': Record<string, never>;
};

export type JamfAccepted = { ok: true; status: number };

type JamfProviderOutputs = {
	'buildings.create': JamfHrefResponse;
	'buildings.delete': JamfAccepted;
	'buildings.deleteMany': JamfAccepted;
	'buildings.get': JamfBuilding;
	'buildings.list': JamfBuildingSearchResults;
	'buildings.update': JamfBuilding;
	'categories.create': JamfHrefResponse;
	'categories.delete': JamfAccepted;
	'categories.deleteMany': JamfAccepted;
	'categories.get': JamfCategory;
	'categories.list': JamfCategoriesSearchResults;
	'categories.update': JamfCategory;
	'computers.get': JamfComputerInventoryV4;
	'computers.list': JamfComputerInventorySearchResultsV4;
	'departments.create': JamfHrefResponse;
	'departments.delete': JamfAccepted;
	'departments.deleteMany': JamfAccepted;
	'departments.get': JamfDepartment;
	'departments.list': JamfDepartmentsSearchResults;
	'departments.update': JamfDepartment;
	'inventory.getStatistics': JamfInventoryInformation;
	'mobileDevices.get': JamfMobileDeviceV2;
	'mobileDevices.list': JamfMobileDeviceSearchResultsV2;
	'sites.list': Array<JamfV1Site>;
	'version.get': JamfJamfProVersion;
};

export type JamfOperationOutputs = {
	[Id in keyof JamfProviderOutputs]: JamfProviderOutputs[Id] | JamfAccepted;
};
