// Generated from MicrosoftIntune's OpenAPI spec (https://github.com/microsoftgraph/msgraph-metadata/blob/060cc9c14be4c609042c96681794009353d936a6/openapi/v1.0/openapi.yaml,
// fetched 2026-12-08); microsoftintune-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type MicrosoftIntuneJsonValue =
	| null
	| boolean
	| number
	| string
	| MicrosoftIntuneJsonValue[]
	| { [key: string]: MicrosoftIntuneJsonValue | undefined };

export const MICROSOFTINTUNE_OPERATION_IDS = [
	'detectedApps.create',
	'detectedApps.delete',
	'detectedApps.get',
	'detectedApps.list',
	'detectedApps.listManagedDevices',
	'detectedApps.update',
	'deviceCompliancePolicies.assign',
	'deviceCompliancePolicies.get',
	'deviceCompliancePolicies.list',
	'deviceConfigurations.assign',
	'deviceConfigurations.get',
	'deviceConfigurations.list',
	'deviceEnrollmentConfigurations.assign',
	'deviceEnrollmentConfigurations.get',
	'deviceEnrollmentConfigurations.list',
	'managedDevices.create',
	'managedDevices.delete',
	'managedDevices.get',
	'managedDevices.list',
	'managedDevices.rebootNow',
	'managedDevices.retire',
	'managedDevices.syncDevice',
	'managedDevices.update',
	'managedDevices.wipe',
	'mobileAppConfigurations.assign',
	'mobileAppConfigurations.get',
	'mobileAppConfigurations.list',
	'mobileApps.assign',
	'mobileApps.get',
	'mobileApps.list',
	'notificationMessageTemplates.create',
	'notificationMessageTemplates.delete',
	'notificationMessageTemplates.get',
	'notificationMessageTemplates.list',
	'notificationMessageTemplates.update',
	'windowsAutopilotDeviceIdentities.create',
	'windowsAutopilotDeviceIdentities.delete',
	'windowsAutopilotDeviceIdentities.get',
	'windowsAutopilotDeviceIdentities.list',
] as const;

export type MicrosoftIntuneOperationId =
	(typeof MICROSOFTINTUNE_OPERATION_IDS)[number];

/** Indicates the operating system / platform of the discovered application. Some possible values are Windows, iOS, macOS. The default value is unknown (0). */
export type MicrosoftIntuneMicrosoftGraphDetectedAppPlatformTypeInput =
	| 'unknown'
	| 'windows'
	| 'windowsMobile'
	| 'windowsHolographic'
	| 'ios'
	| 'macOS'
	| 'chromeOS'
	| 'androidOSP'
	| 'androidDeviceAdministrator'
	| 'androidWorkProfile'
	| 'androidDedicatedAndFullyManaged'
	| 'unknownFutureValue';

export type MicrosoftIntuneMicrosoftGraphEnrollmentStateInput =
	| 'unknown'
	| 'enrolled'
	| 'pendingReset'
	| 'failed'
	| 'notContacted';

/** Possible values for the install intent chosen by the admin. */
export type MicrosoftIntuneMicrosoftGraphInstallIntentInput =
	| 'available'
	| 'required'
	| 'uninstall'
	| 'availableWithoutEnrollment';

/** Owner type of device. */
export type MicrosoftIntuneMicrosoftGraphManagedDeviceOwnerTypeInput =
	| 'unknown'
	| 'company'
	| 'personal'
	| 'unknownFutureValue';

/** Abstract class to contain properties used to assign a mobile app to a group. */
export type MicrosoftIntuneMicrosoftGraphMobileAppAssignmentSettingsInput = {
	[key: string]: MicrosoftIntuneJsonValue | undefined;
	useDeviceContext?: boolean;
	'@odata.type'?: string;
};

/** Branding Options for the Message Template. Branding is defined in the Intune Admin Console. */
export type MicrosoftIntuneMicrosoftGraphNotificationTemplateBrandingOptionsInput =
	string;

export type MicrosoftIntuneBaseCollectionPaginationCountResponse = {
	'@odata.count'?: number | null;
	'@odata.nextLink'?: string | null;
};

/** State of the action on the device */
export type MicrosoftIntuneMicrosoftGraphActionState = string;

/** Compliance state. */
export type MicrosoftIntuneMicrosoftGraphComplianceState = string;

export type MicrosoftIntuneMicrosoftGraphDetectedApp =
	MicrosoftIntuneMicrosoftGraphEntity & {
		/** The number of devices that have installed this application */
		deviceCount?: number | null;
		/** Name of the discovered application. Read-only */
		displayName?: string | null;
		platform?: MicrosoftIntuneMicrosoftGraphDetectedAppPlatformType | null;
		/** Indicates the publisher of the discovered application. For example: 'Microsoft'. The default value is an empty string. */
		publisher?: string | null;
		/** Discovered application size in bytes. Read-only */
		sizeInByte?: number | null;
		/** Version of the discovered application. Read-only */
		version?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftIntuneMicrosoftGraphDetectedAppCollectionResponse =
	MicrosoftIntuneBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftIntuneMicrosoftGraphDetectedApp> | null;
	};

/** Indicates the operating system / platform of the discovered application. Some possible values are Windows, iOS, macOS. The default value is unknown (0). */
export type MicrosoftIntuneMicrosoftGraphDetectedAppPlatformType = string;

/** Device action result */
export type MicrosoftIntuneMicrosoftGraphDeviceActionResult = {
	/** Action name */
	actionName?: string | null;
	actionState?: MicrosoftIntuneMicrosoftGraphActionState | null;
	/** Time the action state was last updated */
	lastUpdatedDateTime?: string | null;
	/** Time the action was initiated */
	startDateTime?: string | null;
	'@odata.type'?: string | null;
};

/** Base type for assignment targets. */
export type MicrosoftIntuneMicrosoftGraphDeviceAndAppManagementAssignmentTarget =
	{
		groupId?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftIntuneMicrosoftGraphDeviceCompliancePolicy =
	MicrosoftIntuneMicrosoftGraphEntity & {
		/** DateTime the object was created. */
		createdDateTime?: string | null;
		/** Admin provided description of the Device Configuration. */
		description?: string | null;
		/** Admin provided name of the device configuration. */
		displayName?: string | null;
		/** DateTime the object was last modified. */
		lastModifiedDateTime?: string | null;
		/** Version of the device configuration. */
		version?: number | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftIntuneMicrosoftGraphDeviceCompliancePolicyAssignment =
	MicrosoftIntuneMicrosoftGraphEntity & {
		/** Target for the compliance policy assignment. */
		target?: MicrosoftIntuneMicrosoftGraphDeviceAndAppManagementAssignmentTarget | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftIntuneMicrosoftGraphDeviceCompliancePolicyCollectionResponse =
	MicrosoftIntuneBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftIntuneMicrosoftGraphDeviceCompliancePolicy> | null;
	};

export type MicrosoftIntuneMicrosoftGraphDeviceConfiguration =
	MicrosoftIntuneMicrosoftGraphEntity & {
		/** DateTime the object was created. */
		createdDateTime?: string | null;
		/** Admin provided description of the Device Configuration. */
		description?: string | null;
		/** Admin provided name of the device configuration. */
		displayName?: string | null;
		/** DateTime the object was last modified. */
		lastModifiedDateTime?: string | null;
		/** Version of the device configuration. */
		version?: number | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftIntuneMicrosoftGraphDeviceConfigurationAssignment =
	MicrosoftIntuneMicrosoftGraphEntity & {
		/** The assignment target for the device configuration. */
		target?: MicrosoftIntuneMicrosoftGraphDeviceAndAppManagementAssignmentTarget | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftIntuneMicrosoftGraphDeviceConfigurationCollectionResponse =
	MicrosoftIntuneBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftIntuneMicrosoftGraphDeviceConfiguration> | null;
	};

export type MicrosoftIntuneMicrosoftGraphDeviceEnrollmentConfiguration =
	MicrosoftIntuneMicrosoftGraphEntity & {
		/** Created date time in UTC of the device enrollment configuration */
		createdDateTime?: string | null;
		/** The description of the device enrollment configuration */
		description?: string | null;
		/** The display name of the device enrollment configuration */
		displayName?: string | null;
		/** Last modified date time in UTC of the device enrollment configuration */
		lastModifiedDateTime?: string | null;
		/** Priority is used when a user exists in multiple groups that are assigned enrollment configuration. Users are subject only to the configuration with the lowest priority value. */
		priority?: number | null;
		/** The version of the device enrollment configuration */
		version?: number | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftIntuneMicrosoftGraphDeviceEnrollmentConfigurationCollectionResponse =
	MicrosoftIntuneBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftIntuneMicrosoftGraphDeviceEnrollmentConfiguration> | null;
	};

export type MicrosoftIntuneMicrosoftGraphEnrollmentState = string;

export type MicrosoftIntuneMicrosoftGraphEntity = {
	/** The unique identifier for an entity. Read-only. */
	id?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftIntuneMicrosoftGraphManagedDevice =
	MicrosoftIntuneMicrosoftGraphEntity & {
		/** The code that allows the Activation Lock on managed device to be bypassed. Default, is Null (Non-Default property) for this property when returned as part of managedDevice entity in LIST call. To retrieve actual values GET call needs to be made, with device id and included in select parameter.… */
		activationLockBypassCode?: string | null;
		/** Android security patch level. This property is read-only. */
		androidSecurityPatchLevel?: string | null;
		/** The unique identifier for the Azure Active Directory device. Read only. This property is read-only. */
		azureADDeviceId?: string | null;
		/** Whether the device is Azure Active Directory registered. This property is read-only. */
		azureADRegistered?: boolean | null;
		/** The DateTime when device compliance grace period expires. This property is read-only. */
		complianceGracePeriodExpirationDateTime?: string | null;
		complianceState?: MicrosoftIntuneMicrosoftGraphComplianceState | null;
		/** List of ComplexType deviceActionResult objects. This property is read-only. */
		deviceActionResults?: Array<MicrosoftIntuneMicrosoftGraphDeviceActionResult> | null;
		/** Device category display name. Default is an empty string. Supports $filter operator 'eq' and 'or'. This property is read-only. */
		deviceCategoryDisplayName?: string | null;
		/** Name of the device. This property is read-only. */
		deviceName?: string | null;
		/** Whether the device is Exchange ActiveSync activated. This property is read-only. */
		easActivated?: boolean | null;
		/** Exchange ActivationSync activation time of the device. This property is read-only. */
		easActivationDateTime?: string | null;
		/** Exchange ActiveSync Id of the device. This property is read-only. */
		easDeviceId?: string | null;
		/** Email(s) for the user associated with the device. This property is read-only. */
		emailAddress?: string | null;
		/** Enrollment time of the device. Supports $filter operator 'lt' and 'gt'. This property is read-only. */
		enrolledDateTime?: string | null;
		/** Name of the enrollment profile assigned to the device. Default value is empty string, indicating no enrollment profile was assgined. This property is read-only. */
		enrollmentProfileName?: string | null;
		/** Indicates Ethernet MAC Address of the device. Default, is Null (Non-Default property) for this property when returned as part of managedDevice entity. Individual get call with select query options is needed to retrieve actual values. Example:… */
		ethernetMacAddress?: string | null;
		/** Last time the device contacted Exchange. This property is read-only. */
		exchangeLastSuccessfulSyncDateTime?: string | null;
		/** Free Storage in Bytes. Default value is 0. Read-only. This property is read-only. */
		freeStorageSpaceInBytes?: number | null;
		/** Integrated Circuit Card Identifier, it is A SIM card's unique identification number. Default is an empty string. To retrieve actual values GET call needs to be made, with device id and included in select parameter. Supports: $select. $Search is not supported. Read-only. This property is read-only. */
		iccid?: string | null;
		/** IMEI. This property is read-only. */
		imei?: string | null;
		/** Device encryption status. This property is read-only. */
		isEncrypted?: boolean | null;
		/** Device supervised status. This property is read-only. */
		isSupervised?: boolean | null;
		/** Whether the device is jail broken or rooted. Default is an empty string. Supports $filter operator 'eq' and 'or'. This property is read-only. */
		jailBroken?: string | null;
		/** The date and time that the device last completed a successful sync with Intune. Supports $filter operator 'lt' and 'gt'. This property is read-only. */
		lastSyncDateTime?: string | null;
		/** Automatically generated name to identify a device. Can be overwritten to a user friendly name. */
		managedDeviceName?: string | null;
		managedDeviceOwnerType?: MicrosoftIntuneMicrosoftGraphManagedDeviceOwnerType | null;
		managementAgent?: MicrosoftIntuneMicrosoftGraphManagementAgentType | null;
		/** Reports device management certificate expiration date. This property is read-only. */
		managementCertificateExpirationDate?: string | null;
		managementState?: MicrosoftIntuneMicrosoftGraphManagementState | null;
		/** Manufacturer of the device. This property is read-only. */
		manufacturer?: string | null;
		/** MEID. This property is read-only. */
		meid?: string | null;
		/** Model of the device. This property is read-only. */
		model?: string | null;
		/** Notes on the device created by IT Admin. Default is null. To retrieve actual values GET call needs to be made, with device id and included in select parameter. Supports: $select. $Search is not supported. */
		notes?: string | null;
		/** Operating system of the device. Windows, iOS, etc. This property is read-only. */
		operatingSystem?: string | null;
		/** Operating system version of the device. This property is read-only. */
		osVersion?: string | null;
		/** Phone number of the device. This property is read-only. */
		phoneNumber?: string | null;
		/** Total Memory in Bytes. Default is 0. To retrieve actual values GET call needs to be made, with device id and included in select parameter. Supports: $select. Read-only. This property is read-only. */
		physicalMemoryInBytes?: number | null;
		/** An error string that identifies issues when creating Remote Assistance session objects. This property is read-only. */
		remoteAssistanceSessionErrorDetails?: string | null;
		/** Url that allows a Remote Assistance session to be established with the device. Default is an empty string. To retrieve actual values GET call needs to be made, with device id and included in select parameter. This property is read-only. */
		remoteAssistanceSessionUrl?: string | null;
		/** Reports if the managed iOS device is user approval enrollment. This property is read-only. */
		requireUserEnrollmentApproval?: boolean | null;
		/** SerialNumber. This property is read-only. */
		serialNumber?: string | null;
		/** Subscriber Carrier. This property is read-only. */
		subscriberCarrier?: string | null;
		/** Total Storage in Bytes. This property is read-only. */
		totalStorageSpaceInBytes?: number | null;
		/** Unique Device Identifier for iOS and macOS devices. Default is an empty string. To retrieve actual values GET call needs to be made, with device id and included in select parameter. Supports: $select. $Search is not supported. Read-only. This property is read-only. */
		udid?: string | null;
		/** User display name. This property is read-only. */
		userDisplayName?: string | null;
		/** Unique Identifier for the user associated with the device. This property is read-only. */
		userId?: string | null;
		/** Device user principal name. This property is read-only. */
		userPrincipalName?: string | null;
		/** Wi-Fi MAC. This property is read-only. */
		wiFiMacAddress?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftIntuneMicrosoftGraphManagedDeviceCollectionResponse =
	MicrosoftIntuneBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftIntuneMicrosoftGraphManagedDevice> | null;
	};

export type MicrosoftIntuneMicrosoftGraphManagedDeviceMobileAppConfiguration =
	MicrosoftIntuneMicrosoftGraphEntity & {
		/** DateTime the object was created. */
		createdDateTime?: string | null;
		/** Admin provided description of the Device Configuration. */
		description?: string | null;
		/** Admin provided name of the device configuration. */
		displayName?: string | null;
		/** DateTime the object was last modified. */
		lastModifiedDateTime?: string | null;
		/** the associated app. */
		targetedMobileApps?: Array<string | null> | null;
		/** Version of the device configuration. */
		version?: number | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftIntuneMicrosoftGraphManagedDeviceMobileAppConfigurationCollectionResponse =
	MicrosoftIntuneBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftIntuneMicrosoftGraphManagedDeviceMobileAppConfiguration> | null;
	};

/** Owner type of device. */
export type MicrosoftIntuneMicrosoftGraphManagedDeviceOwnerType = string;

export type MicrosoftIntuneMicrosoftGraphManagementAgentType = string;

/** Management state of device in Microsoft Intune. */
export type MicrosoftIntuneMicrosoftGraphManagementState = string;

export type MicrosoftIntuneMicrosoftGraphMobileAppAssignmentSettings = {
	[key: string]: MicrosoftIntuneJsonValue | undefined;
	'@odata.type'?: string | null;
	useDeviceContext?: boolean | null;
};

export type MicrosoftIntuneMicrosoftGraphMobileAppAssignment =
	MicrosoftIntuneMicrosoftGraphEntity & {
		intent?: string | null;
		target?: MicrosoftIntuneMicrosoftGraphDeviceAndAppManagementAssignmentTarget | null;
		settings?: MicrosoftIntuneMicrosoftGraphMobileAppAssignmentSettings | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftIntuneMicrosoftGraphMobileApp =
	MicrosoftIntuneMicrosoftGraphEntity & {
		assignments?: MicrosoftIntuneMicrosoftGraphMobileAppAssignment[] | null;
		/** The date and time the app was created. This property is read-only. */
		createdDateTime?: string | null;
		/** The description of the app. */
		description?: string | null;
		/** The developer of the app. */
		developer?: string | null;
		/** The admin provided or imported title of the app. */
		displayName?: string | null;
		/** The more information Url. */
		informationUrl?: string | null;
		/** The value indicating whether the app is marked as featured by the admin. */
		isFeatured?: boolean | null;
		/** The date and time the app was last modified. This property is read-only. */
		lastModifiedDateTime?: string | null;
		/** Notes for the app. */
		notes?: string | null;
		/** The owner of the app. */
		owner?: string | null;
		/** The privacy statement Url. */
		privacyInformationUrl?: string | null;
		/** The publisher of the app. */
		publisher?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftIntuneMicrosoftGraphMobileAppCollectionResponse =
	MicrosoftIntuneBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftIntuneMicrosoftGraphMobileApp> | null;
	};

export type MicrosoftIntuneMicrosoftGraphNotificationMessageTemplate =
	MicrosoftIntuneMicrosoftGraphEntity & {
		brandingOptions?: MicrosoftIntuneMicrosoftGraphNotificationTemplateBrandingOptions | null;
		/** The default locale to fallback onto when the requested locale is not available. */
		defaultLocale?: string | null;
		/** Display name for the Notification Message Template. */
		displayName?: string | null;
		/** DateTime the object was last modified. */
		lastModifiedDateTime?: string | null;
		/** List of Scope Tags for this Entity instance. */
		roleScopeTagIds?: Array<string | null> | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftIntuneMicrosoftGraphNotificationMessageTemplateCollectionResponse =
	MicrosoftIntuneBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftIntuneMicrosoftGraphNotificationMessageTemplate> | null;
	};

/** Branding Options for the Message Template. Branding is defined in the Intune Admin Console. */
export type MicrosoftIntuneMicrosoftGraphNotificationTemplateBrandingOptions =
	string;

export type MicrosoftIntuneMicrosoftGraphWindowsAutopilotDeviceIdentity =
	MicrosoftIntuneMicrosoftGraphEntity & {
		/** Addressable user name. */
		addressableUserName?: string | null;
		/** AAD Device ID - to be deprecated */
		azureActiveDirectoryDeviceId?: string | null;
		/** Display Name */
		displayName?: string | null;
		enrollmentState?: MicrosoftIntuneMicrosoftGraphEnrollmentState | null;
		/** Group Tag of the Windows autopilot device. */
		groupTag?: string | null;
		/** Intune Last Contacted Date Time of the Windows autopilot device. */
		lastContactedDateTime?: string | null;
		/** Managed Device ID */
		managedDeviceId?: string | null;
		/** Oem manufacturer of the Windows autopilot device. */
		manufacturer?: string | null;
		/** Model name of the Windows autopilot device. */
		model?: string | null;
		/** Product Key of the Windows autopilot device. */
		productKey?: string | null;
		/** Purchase Order Identifier of the Windows autopilot device. */
		purchaseOrderIdentifier?: string | null;
		/** Resource Name. */
		resourceName?: string | null;
		/** Serial number of the Windows autopilot device. */
		serialNumber?: string | null;
		/** SKU Number */
		skuNumber?: string | null;
		/** System Family */
		systemFamily?: string | null;
		/** User Principal Name. */
		userPrincipalName?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftIntuneMicrosoftGraphWindowsAutopilotDeviceIdentityCollectionResponse =
	MicrosoftIntuneBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftIntuneMicrosoftGraphWindowsAutopilotDeviceIdentity> | null;
	};

export type MicrosoftIntuneOperationInputs = {
	'detectedApps.create': {
		/** Name of the discovered application. Read-only */
		displayName?: string | null;
		/** Version of the discovered application. Read-only */
		version?: string | null;
		/** Discovered application size in bytes. Read-only */
		sizeInByte?: number;
		/** The number of devices that have installed this application */
		deviceCount?: number;
		/** Indicates the publisher of the discovered application. For example: 'Microsoft'. The default value is an empty string. */
		publisher?: string | null;
		platform?: MicrosoftIntuneMicrosoftGraphDetectedAppPlatformTypeInput;
		'@odata.type'?: '#microsoft.graph.detectedApp';
	};
	'detectedApps.delete': {
		/** The unique identifier of detectedApp */
		detectedAppId: string;
		/** ETag */
		ifMatch?: string;
	};
	'detectedApps.get': {
		/** The unique identifier of detectedApp */
		detectedAppId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'detectedApps.list': {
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
	'detectedApps.listManagedDevices': {
		/** The unique identifier of detectedApp */
		detectedAppId: string;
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
	'detectedApps.update': {
		/** The unique identifier of detectedApp */
		detectedAppId: string;
		/** Name of the discovered application. Read-only */
		displayName?: string | null;
		/** Version of the discovered application. Read-only */
		version?: string | null;
		/** Discovered application size in bytes. Read-only */
		sizeInByte?: number;
		/** The number of devices that have installed this application */
		deviceCount?: number;
		/** Indicates the publisher of the discovered application. For example: 'Microsoft'. The default value is an empty string. */
		publisher?: string | null;
		platform?: MicrosoftIntuneMicrosoftGraphDetectedAppPlatformTypeInput;
	};
	'deviceCompliancePolicies.assign': {
		/** The unique identifier of deviceCompliancePolicy */
		deviceCompliancePolicyId: string;
		assignments: Array<{
			id?: string;
			'@odata.type'?:
				| '#microsoft.graph.deviceCompliancePolicyAssignment'
				| 'microsoft.graph.deviceCompliancePolicyAssignment';
			target:
				| {
						'@odata.type':
							| '#microsoft.graph.allDevicesAssignmentTarget'
							| 'microsoft.graph.allDevicesAssignmentTarget';
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.allLicensedUsersAssignmentTarget'
							| 'microsoft.graph.allLicensedUsersAssignmentTarget';
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.exclusionGroupAssignmentTarget'
							| 'microsoft.graph.exclusionGroupAssignmentTarget';
						groupId: string;
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.groupAssignmentTarget'
							| 'microsoft.graph.groupAssignmentTarget';
						groupId: string;
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.scopeTagGroupAssignmentTarget'
							| 'microsoft.graph.scopeTagGroupAssignmentTarget';
						targetType: 'none' | 'user' | 'device' | 'unknownFutureValue';
						entraObjectId: string;
				  };
		}>;
	};
	'deviceCompliancePolicies.get': {
		/** The unique identifier of deviceCompliancePolicy */
		deviceCompliancePolicyId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'deviceCompliancePolicies.list': {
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
	'deviceConfigurations.assign': {
		/** The unique identifier of deviceConfiguration */
		deviceConfigurationId: string;
		assignments: Array<{
			id?: string;
			'@odata.type'?:
				| '#microsoft.graph.deviceConfigurationAssignment'
				| 'microsoft.graph.deviceConfigurationAssignment';
			target:
				| {
						'@odata.type':
							| '#microsoft.graph.allDevicesAssignmentTarget'
							| 'microsoft.graph.allDevicesAssignmentTarget';
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.allLicensedUsersAssignmentTarget'
							| 'microsoft.graph.allLicensedUsersAssignmentTarget';
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.exclusionGroupAssignmentTarget'
							| 'microsoft.graph.exclusionGroupAssignmentTarget';
						groupId: string;
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.groupAssignmentTarget'
							| 'microsoft.graph.groupAssignmentTarget';
						groupId: string;
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.scopeTagGroupAssignmentTarget'
							| 'microsoft.graph.scopeTagGroupAssignmentTarget';
						targetType: 'none' | 'user' | 'device' | 'unknownFutureValue';
						entraObjectId: string;
				  };
		}>;
	};
	'deviceConfigurations.get': {
		/** The unique identifier of deviceConfiguration */
		deviceConfigurationId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'deviceConfigurations.list': {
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
	'deviceEnrollmentConfigurations.assign': {
		/** The unique identifier of deviceEnrollmentConfiguration */
		deviceEnrollmentConfigurationId: string;
		enrollmentConfigurationAssignments: Array<{
			id?: string;
			'@odata.type'?:
				| '#microsoft.graph.enrollmentConfigurationAssignment'
				| 'microsoft.graph.enrollmentConfigurationAssignment';
			target:
				| {
						'@odata.type':
							| '#microsoft.graph.allDevicesAssignmentTarget'
							| 'microsoft.graph.allDevicesAssignmentTarget';
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.allLicensedUsersAssignmentTarget'
							| 'microsoft.graph.allLicensedUsersAssignmentTarget';
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.exclusionGroupAssignmentTarget'
							| 'microsoft.graph.exclusionGroupAssignmentTarget';
						groupId: string;
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.groupAssignmentTarget'
							| 'microsoft.graph.groupAssignmentTarget';
						groupId: string;
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.scopeTagGroupAssignmentTarget'
							| 'microsoft.graph.scopeTagGroupAssignmentTarget';
						targetType: 'none' | 'user' | 'device' | 'unknownFutureValue';
						entraObjectId: string;
				  };
		}>;
	};
	'deviceEnrollmentConfigurations.get': {
		/** The unique identifier of deviceEnrollmentConfiguration */
		deviceEnrollmentConfigurationId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'deviceEnrollmentConfigurations.list': {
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
	'managedDevices.create': {
		/** Automatically generated name to identify a device. Can be overwritten to a user friendly name. */
		managedDeviceName?: string | null;
		managedDeviceOwnerType?: MicrosoftIntuneMicrosoftGraphManagedDeviceOwnerTypeInput;
		'@odata.type'?: '#microsoft.graph.managedDevice';
	};
	'managedDevices.delete': {
		/** The unique identifier of managedDevice */
		managedDeviceId: string;
		/** ETag */
		ifMatch?: string;
	};
	'managedDevices.get': {
		/** The unique identifier of managedDevice */
		managedDeviceId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'managedDevices.list': {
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
	'managedDevices.rebootNow': {
		/** The unique identifier of managedDevice */
		managedDeviceId: string;
	};
	'managedDevices.retire': {
		/** The unique identifier of managedDevice */
		managedDeviceId: string;
	};
	'managedDevices.syncDevice': {
		/** The unique identifier of managedDevice */
		managedDeviceId: string;
	};
	'managedDevices.update': {
		/** The unique identifier of managedDevice */
		managedDeviceId: string;
		/** Automatically generated name to identify a device. Can be overwritten to a user friendly name. */
		managedDeviceName?: string | null;
		managedDeviceOwnerType?: MicrosoftIntuneMicrosoftGraphManagedDeviceOwnerTypeInput;
	};
	'managedDevices.wipe': {
		/** The unique identifier of managedDevice */
		managedDeviceId: string;
		keepEnrollmentData?: boolean | null;
		keepUserData?: boolean | null;
		macOsUnlockCode?: string | null;
		persistEsimDataPlan?: boolean | null;
		obliterationBehavior?:
			| 'default'
			| 'doNotObliterate'
			| 'obliterateWithWarning'
			| 'always';
	};
	'mobileAppConfigurations.assign': {
		/** The unique identifier of managedDeviceMobileAppConfiguration */
		managedDeviceMobileAppConfigurationId: string;
		assignments: Array<{
			id?: string;
			'@odata.type'?:
				| '#microsoft.graph.managedDeviceMobileAppConfigurationAssignment'
				| 'microsoft.graph.managedDeviceMobileAppConfigurationAssignment';
			target:
				| {
						'@odata.type':
							| '#microsoft.graph.allDevicesAssignmentTarget'
							| 'microsoft.graph.allDevicesAssignmentTarget';
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.allLicensedUsersAssignmentTarget'
							| 'microsoft.graph.allLicensedUsersAssignmentTarget';
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.exclusionGroupAssignmentTarget'
							| 'microsoft.graph.exclusionGroupAssignmentTarget';
						groupId: string;
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.groupAssignmentTarget'
							| 'microsoft.graph.groupAssignmentTarget';
						groupId: string;
				  };
		}>;
	};
	'mobileAppConfigurations.get': {
		/** The unique identifier of managedDeviceMobileAppConfiguration */
		managedDeviceMobileAppConfigurationId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'mobileAppConfigurations.list': {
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
	'mobileApps.assign': {
		/** The unique identifier of mobileApp */
		mobileAppId: string;
		mobileAppAssignments: Array<{
			intent: MicrosoftIntuneMicrosoftGraphInstallIntentInput;
			/** The settings for target assignment defined by the admin. */
			settings?: MicrosoftIntuneMicrosoftGraphMobileAppAssignmentSettingsInput | null;
			'@odata.type'?:
				| '#microsoft.graph.mobileAppAssignment'
				| 'microsoft.graph.mobileAppAssignment';
			target:
				| {
						'@odata.type':
							| '#microsoft.graph.allDevicesAssignmentTarget'
							| 'microsoft.graph.allDevicesAssignmentTarget';
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.allLicensedUsersAssignmentTarget'
							| 'microsoft.graph.allLicensedUsersAssignmentTarget';
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.exclusionGroupAssignmentTarget'
							| 'microsoft.graph.exclusionGroupAssignmentTarget';
						groupId: string;
				  }
				| {
						'@odata.type':
							| '#microsoft.graph.groupAssignmentTarget'
							| 'microsoft.graph.groupAssignmentTarget';
						groupId: string;
				  };
		}>;
	};
	'mobileApps.get': {
		/** The unique identifier of mobileApp */
		mobileAppId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'mobileApps.list': {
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
	'notificationMessageTemplates.create': {
		/** Display name for the Notification Message Template. */
		displayName?: string;
		/** The default locale to fallback onto when the requested locale is not available. */
		defaultLocale?: string | null;
		brandingOptions?: MicrosoftIntuneMicrosoftGraphNotificationTemplateBrandingOptionsInput;
		/** List of Scope Tags for this Entity instance. */
		roleScopeTagIds?: Array<string | null>;
		'@odata.type'?: '#microsoft.graph.notificationMessageTemplate';
	};
	'notificationMessageTemplates.delete': {
		/** The unique identifier of notificationMessageTemplate */
		notificationMessageTemplateId: string;
		/** ETag */
		ifMatch?: string;
	};
	'notificationMessageTemplates.get': {
		/** The unique identifier of notificationMessageTemplate */
		notificationMessageTemplateId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'notificationMessageTemplates.list': {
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
	'notificationMessageTemplates.update': {
		/** The unique identifier of notificationMessageTemplate */
		notificationMessageTemplateId: string;
		/** Display name for the Notification Message Template. */
		displayName?: string;
		/** The default locale to fallback onto when the requested locale is not available. */
		defaultLocale?: string | null;
		brandingOptions?: MicrosoftIntuneMicrosoftGraphNotificationTemplateBrandingOptionsInput;
		/** List of Scope Tags for this Entity instance. */
		roleScopeTagIds?: Array<string | null>;
	};
	'windowsAutopilotDeviceIdentities.create': {
		/** Group Tag of the Windows autopilot device. */
		groupTag?: string | null;
		/** Purchase Order Identifier of the Windows autopilot device. */
		purchaseOrderIdentifier?: string | null;
		/** Serial number of the Windows autopilot device. */
		serialNumber: string | null;
		/** Product Key of the Windows autopilot device. */
		productKey?: string | null;
		/** Oem manufacturer of the Windows autopilot device. */
		manufacturer?: string | null;
		/** Model name of the Windows autopilot device. */
		model?: string | null;
		enrollmentState?: MicrosoftIntuneMicrosoftGraphEnrollmentStateInput;
		/** Intune Last Contacted Date Time of the Windows autopilot device. */
		lastContactedDateTime?: string;
		/** Addressable user name. */
		addressableUserName?: string | null;
		/** User Principal Name. */
		userPrincipalName?: string | null;
		/** Resource Name. */
		resourceName?: string | null;
		/** SKU Number */
		skuNumber?: string | null;
		/** System Family */
		systemFamily?: string | null;
		/** AAD Device ID - to be deprecated */
		azureActiveDirectoryDeviceId?: string | null;
		/** Managed Device ID */
		managedDeviceId?: string | null;
		/** Display Name */
		displayName?: string | null;
		'@odata.type'?: '#microsoft.graph.windowsAutopilotDeviceIdentity';
	};
	'windowsAutopilotDeviceIdentities.delete': {
		/** The unique identifier of windowsAutopilotDeviceIdentity */
		windowsAutopilotDeviceIdentityId: string;
		/** ETag */
		ifMatch?: string;
	};
	'windowsAutopilotDeviceIdentities.get': {
		/** The unique identifier of windowsAutopilotDeviceIdentity */
		windowsAutopilotDeviceIdentityId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'windowsAutopilotDeviceIdentities.list': {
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
};

export type MicrosoftIntuneOperationOutputs = {
	'detectedApps.create': MicrosoftIntuneMicrosoftGraphDetectedApp;
	'detectedApps.delete': {
		/** MicrosoftIntune accepted the call; it answered with no body. */
		success: true;
	};
	'detectedApps.get': MicrosoftIntuneMicrosoftGraphDetectedApp;
	'detectedApps.list': MicrosoftIntuneMicrosoftGraphDetectedAppCollectionResponse;
	'detectedApps.listManagedDevices': MicrosoftIntuneMicrosoftGraphManagedDeviceCollectionResponse;
	'detectedApps.update': MicrosoftIntuneMicrosoftGraphDetectedApp;
	'deviceCompliancePolicies.assign': MicrosoftIntuneBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftIntuneMicrosoftGraphDeviceCompliancePolicyAssignment> | null;
	};
	'deviceCompliancePolicies.get': MicrosoftIntuneMicrosoftGraphDeviceCompliancePolicy;
	'deviceCompliancePolicies.list': MicrosoftIntuneMicrosoftGraphDeviceCompliancePolicyCollectionResponse;
	'deviceConfigurations.assign': MicrosoftIntuneBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftIntuneMicrosoftGraphDeviceConfigurationAssignment> | null;
	};
	'deviceConfigurations.get': MicrosoftIntuneMicrosoftGraphDeviceConfiguration;
	'deviceConfigurations.list': MicrosoftIntuneMicrosoftGraphDeviceConfigurationCollectionResponse;
	'deviceEnrollmentConfigurations.assign': {
		/** MicrosoftIntune accepted the call; it answered with no body. */
		success: true;
	};
	'deviceEnrollmentConfigurations.get': MicrosoftIntuneMicrosoftGraphDeviceEnrollmentConfiguration;
	'deviceEnrollmentConfigurations.list': MicrosoftIntuneMicrosoftGraphDeviceEnrollmentConfigurationCollectionResponse;
	'managedDevices.create': MicrosoftIntuneMicrosoftGraphManagedDevice;
	'managedDevices.delete': {
		/** MicrosoftIntune accepted the call; it answered with no body. */
		success: true;
	};
	'managedDevices.get': MicrosoftIntuneMicrosoftGraphManagedDevice;
	'managedDevices.list': MicrosoftIntuneMicrosoftGraphManagedDeviceCollectionResponse;
	'managedDevices.rebootNow': {
		/** MicrosoftIntune accepted the call; it answered with no body. */
		success: true;
	};
	'managedDevices.retire': {
		/** MicrosoftIntune accepted the call; it answered with no body. */
		success: true;
	};
	'managedDevices.syncDevice': {
		/** MicrosoftIntune accepted the call; it answered with no body. */
		success: true;
	};
	'managedDevices.update': MicrosoftIntuneMicrosoftGraphManagedDevice;
	'managedDevices.wipe': {
		/** MicrosoftIntune accepted the call; it answered with no body. */
		success: true;
	};
	'mobileAppConfigurations.assign': {
		/** MicrosoftIntune accepted the call; it answered with no body. */
		success: true;
	};
	'mobileAppConfigurations.get': MicrosoftIntuneMicrosoftGraphManagedDeviceMobileAppConfiguration;
	'mobileAppConfigurations.list': MicrosoftIntuneMicrosoftGraphManagedDeviceMobileAppConfigurationCollectionResponse;
	'mobileApps.assign': {
		/** MicrosoftIntune accepted the call; it answered with no body. */
		success: true;
	};
	'mobileApps.get': MicrosoftIntuneMicrosoftGraphMobileApp;
	'mobileApps.list': MicrosoftIntuneMicrosoftGraphMobileAppCollectionResponse;
	'notificationMessageTemplates.create': MicrosoftIntuneMicrosoftGraphNotificationMessageTemplate;
	'notificationMessageTemplates.delete': {
		/** MicrosoftIntune accepted the call; it answered with no body. */
		success: true;
	};
	'notificationMessageTemplates.get': MicrosoftIntuneMicrosoftGraphNotificationMessageTemplate;
	'notificationMessageTemplates.list': MicrosoftIntuneMicrosoftGraphNotificationMessageTemplateCollectionResponse;
	'notificationMessageTemplates.update': MicrosoftIntuneMicrosoftGraphNotificationMessageTemplate;
	'windowsAutopilotDeviceIdentities.create': MicrosoftIntuneMicrosoftGraphWindowsAutopilotDeviceIdentity;
	'windowsAutopilotDeviceIdentities.delete': {
		/** MicrosoftIntune accepted the call; it answered with no body. */
		success: true;
	};
	'windowsAutopilotDeviceIdentities.get': MicrosoftIntuneMicrosoftGraphWindowsAutopilotDeviceIdentity;
	'windowsAutopilotDeviceIdentities.list': MicrosoftIntuneMicrosoftGraphWindowsAutopilotDeviceIdentityCollectionResponse;
};
