// Generated from DattoRmm's OpenAPI spec (https://merlot-api.centrastage.net/api/v3/api-docs/Datto-RMM,
// fetched 2026-12-11); dattormm-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. The runtime projects the reviewed response fields from the manifest.

export type DattoRmmJsonValue =
	| null
	| boolean
	| number
	| string
	| DattoRmmJsonValue[]
	| { [key: string]: DattoRmmJsonValue | undefined };

export const DATTORMM_OPERATION_IDS = [
	'account.get',
	'alerts.get',
	'alerts.listOpenForAccount',
	'alerts.listOpenForDevice',
	'alerts.listOpenForSite',
	'alerts.listResolvedForAccount',
	'alerts.listResolvedForDevice',
	'alerts.listResolvedForSite',
	'audits.getHardware',
	'audits.getPrinter',
	'audits.listSoftware',
	'devices.get',
	'devices.list',
	'devices.listForSite',
	'devices.setWarranty',
	'patches.listForDevice',
	'patches.listForSite',
	'sites.get',
	'sites.list',
	'system.getPagination',
	'system.getRequestRate',
	'system.getStatus',
] as const;

export type DattoRmmOperationId = (typeof DATTORMM_OPERATION_IDS)[number];

export type DattoRmmOperationInputs = {
	'account.get': Record<string, never>;
	'alerts.get': {
		alertUid: string;
	};
	'alerts.listOpenForAccount': {
		page?: number;
		max?: number;
		muted?: boolean;
	};
	'alerts.listOpenForDevice': {
		deviceUid: string;
		page?: number;
		max?: number;
		muted?: boolean;
	};
	'alerts.listOpenForSite': {
		siteUid: string;
		page?: number;
		max?: number;
		muted?: boolean;
	};
	'alerts.listResolvedForAccount': {
		page?: number;
		max?: number;
		muted?: boolean;
	};
	'alerts.listResolvedForDevice': {
		deviceUid: string;
		page?: number;
		max?: number;
		muted?: boolean;
	};
	'alerts.listResolvedForSite': {
		siteUid: string;
		page?: number;
		max?: number;
		muted?: boolean;
	};
	'audits.getHardware': {
		deviceUid: string;
	};
	'audits.getPrinter': {
		deviceUid: string;
	};
	'audits.listSoftware': {
		deviceUid: string;
		page?: number;
		max?: number;
	};
	'devices.get': {
		deviceUid: string;
	};
	'devices.list': {
		page?: number;
		max?: number;
		/** Optional. Filters results based on the provided value using the LIKE operator. Partial matches are allowed. */
		deviceType?: string;
		/** Optional. Filters results based on the provided value using the LIKE operator. Partial matches are allowed. */
		operatingSystem?: string;
		/** Optional. Filters results based on the provided value using the LIKE operator. Partial matches are allowed. */
		siteName?: string;
	};
	'devices.listForSite': {
		siteUid: string;
		page?: number;
		max?: number;
	};
	'devices.setWarranty': {
		deviceUid: string;
		warrantyDate: string | null;
	};
	'patches.listForDevice': {
		deviceUid: string;
		page?: number;
		max?: number;
		installStatus?: 'INSTALLED' | 'APPROVED_PENDING' | 'NOT_APPROVED';
	};
	'patches.listForSite': {
		siteUid: string;
		page?: number;
		max?: number;
		installStatus?: 'INSTALLED' | 'APPROVED_PENDING' | 'NOT_APPROVED';
	};
	'sites.get': {
		siteUid: string;
	};
	'sites.list': {
		page?: number;
		max?: number;
		/** Optional. Filters results based on the provided value using the LIKE operator. Partial matches are allowed. */
		siteName?: string;
	};
	'system.getPagination': Record<string, never>;
	'system.getRequestRate': Record<string, never>;
	'system.getStatus': Record<string, never>;
};

type DattoRmmProviderOutputs = {
	'account.get': {
		id?: number | null;
		name?: string | null;
		uid?: string | null;
		currency?: string | null;
		devicesStatus?: {
			numberOfDevices?: number | null;
			numberOfOnlineDevices?: number | null;
			numberOfOfflineDevices?: number | null;
			numberOfOnDemandDevices?: number | null;
			numberOfManagedDevices?: number | null;
		} | null;
	};
	'alerts.get': {
		alertUid?: string | null;
		priority?: string | null;
		resolved?: boolean | null;
		resolvedOn?: string | null;
		muted?: boolean | null;
		ticketNumber?: string | null;
		timestamp?: string | null;
		alertSourceInfo?: {
			deviceUid?: string | null;
			deviceName?: string | null;
			siteUid?: string | null;
			siteName?: string | null;
		} | null;
		autoresolveMins?: number | null;
	};
	'alerts.listOpenForAccount': {
		pageDetails?: {
			count?: number | null;
			totalCount?: number | null;
		} | null;
		alerts?: Array<{
			alertUid?: string | null;
			priority?: string | null;
			resolved?: boolean | null;
			resolvedOn?: string | null;
			muted?: boolean | null;
			ticketNumber?: string | null;
			timestamp?: string | null;
			alertSourceInfo?: {
				deviceUid?: string | null;
				deviceName?: string | null;
				siteUid?: string | null;
				siteName?: string | null;
			} | null;
			autoresolveMins?: number | null;
		}> | null;
	};
	'alerts.listOpenForDevice': {
		pageDetails?: {
			count?: number | null;
			totalCount?: number | null;
		} | null;
		alerts?: Array<{
			alertUid?: string | null;
			priority?: string | null;
			resolved?: boolean | null;
			resolvedOn?: string | null;
			muted?: boolean | null;
			ticketNumber?: string | null;
			timestamp?: string | null;
			alertSourceInfo?: {
				deviceUid?: string | null;
				deviceName?: string | null;
				siteUid?: string | null;
				siteName?: string | null;
			} | null;
			autoresolveMins?: number | null;
		}> | null;
	};
	'alerts.listOpenForSite': {
		pageDetails?: {
			count?: number | null;
			totalCount?: number | null;
		} | null;
		alerts?: Array<{
			alertUid?: string | null;
			priority?: string | null;
			resolved?: boolean | null;
			resolvedOn?: string | null;
			muted?: boolean | null;
			ticketNumber?: string | null;
			timestamp?: string | null;
			alertSourceInfo?: {
				deviceUid?: string | null;
				deviceName?: string | null;
				siteUid?: string | null;
				siteName?: string | null;
			} | null;
			autoresolveMins?: number | null;
		}> | null;
	};
	'alerts.listResolvedForAccount': {
		pageDetails?: {
			count?: number | null;
			totalCount?: number | null;
		} | null;
		alerts?: Array<{
			alertUid?: string | null;
			priority?: string | null;
			resolved?: boolean | null;
			resolvedOn?: string | null;
			muted?: boolean | null;
			ticketNumber?: string | null;
			timestamp?: string | null;
			alertSourceInfo?: {
				deviceUid?: string | null;
				deviceName?: string | null;
				siteUid?: string | null;
				siteName?: string | null;
			} | null;
			autoresolveMins?: number | null;
		}> | null;
	};
	'alerts.listResolvedForDevice': {
		pageDetails?: {
			count?: number | null;
			totalCount?: number | null;
		} | null;
		alerts?: Array<{
			alertUid?: string | null;
			priority?: string | null;
			resolved?: boolean | null;
			resolvedOn?: string | null;
			muted?: boolean | null;
			ticketNumber?: string | null;
			timestamp?: string | null;
			alertSourceInfo?: {
				deviceUid?: string | null;
				deviceName?: string | null;
				siteUid?: string | null;
				siteName?: string | null;
			} | null;
			autoresolveMins?: number | null;
		}> | null;
	};
	'alerts.listResolvedForSite': {
		pageDetails?: {
			count?: number | null;
			totalCount?: number | null;
		} | null;
		alerts?: Array<{
			alertUid?: string | null;
			priority?: string | null;
			resolved?: boolean | null;
			resolvedOn?: string | null;
			muted?: boolean | null;
			ticketNumber?: string | null;
			timestamp?: string | null;
			alertSourceInfo?: {
				deviceUid?: string | null;
				deviceName?: string | null;
				siteUid?: string | null;
				siteName?: string | null;
			} | null;
			autoresolveMins?: number | null;
		}> | null;
	};
	'audits.getHardware': {
		systemInfo?: {
			manufacturer?: string | null;
			model?: string | null;
			totalPhysicalMemory?: number | null;
			dotNetVersion?: string | null;
			totalCpuCores?: number | null;
		} | null;
		bios?: {
			releaseDate?: string | null;
			smBiosVersion?: string | null;
		} | null;
		baseBoard?: {
			manufacturer?: string | null;
			product?: string | null;
		} | null;
		logicalDisks?: Array<{
			description?: string | null;
			freespace?: number | null;
			size?: number | null;
		}> | null;
		processors?: Array<{
			name?: string | null;
		}> | null;
		physicalMemory?: Array<{
			module?: string | null;
			size?: number | null;
			type?: string | null;
			speed?: string | null;
		}> | null;
		osInfo?: {
			osName?: string | null;
			osVersion?: string | null;
			osArchitecture?: string | null;
			osDisplayVersion?: string | null;
			osInstallationType?: string | null;
		} | null;
	};
	'audits.getPrinter': {
		printerMarkerSupplies?: Array<{
			description?: string | null;
			maxCapacity?: string | null;
			suppliesLevel?: string | null;
		}> | null;
		printer?: {
			printedPageCount?: number | null;
		} | null;
		systemInfo?: {
			manufacturer?: string | null;
			model?: string | null;
		} | null;
	};
	'audits.listSoftware': {
		pageDetails?: {
			count?: number | null;
			totalCount?: number | null;
		} | null;
		software?: Array<{
			name?: string | null;
			version?: string | null;
		}> | null;
	};
	'devices.get': {
		id?: number | null;
		uid?: string | null;
		siteId?: number | null;
		siteUid?: string | null;
		siteName?: string | null;
		deviceType?: {
			category?: string | null;
			type?: string | null;
		} | null;
		hostname?: string | null;
		operatingSystem?: string | null;
		cagVersion?: string | null;
		displayVersion?: string | null;
		rebootRequired?: boolean | null;
		online?: boolean | null;
		suspended?: boolean | null;
		deleted?: boolean | null;
		lastSeen?: string | null;
		lastReboot?: string | null;
		lastAuditDate?: string | null;
		creationDate?: string | null;
		snmpEnabled?: boolean | null;
		deviceClass?: string | null;
		warrantyDate?: string | null;
		antivirus?: {
			antivirusProduct?: string | null;
			antivirusStatus?: string | null;
		} | null;
		patchManagement?: {
			patchStatus?: string | null;
			patchesApprovedPending?: number | null;
			patchesNotApproved?: number | null;
			patchesInstalled?: number | null;
		} | null;
		softwareStatus?: string | null;
		onboardedViaNetworkMonitor?: boolean | null;
	};
	'devices.list': {
		pageDetails?: {
			count?: number | null;
			totalCount?: number | null;
		} | null;
		devices?: Array<{
			id?: number | null;
			uid?: string | null;
			siteId?: number | null;
			siteUid?: string | null;
			siteName?: string | null;
			deviceType?: {
				category?: string | null;
				type?: string | null;
			} | null;
			hostname?: string | null;
			operatingSystem?: string | null;
			cagVersion?: string | null;
			displayVersion?: string | null;
			rebootRequired?: boolean | null;
			online?: boolean | null;
			suspended?: boolean | null;
			deleted?: boolean | null;
			lastSeen?: string | null;
			lastReboot?: string | null;
			lastAuditDate?: string | null;
			creationDate?: string | null;
			snmpEnabled?: boolean | null;
			deviceClass?: string | null;
			warrantyDate?: string | null;
			antivirus?: {
				antivirusProduct?: string | null;
				antivirusStatus?: string | null;
			} | null;
			patchManagement?: {
				patchStatus?: string | null;
				patchesApprovedPending?: number | null;
				patchesNotApproved?: number | null;
				patchesInstalled?: number | null;
			} | null;
			softwareStatus?: string | null;
			onboardedViaNetworkMonitor?: boolean | null;
		}> | null;
	};
	'devices.listForSite': {
		pageDetails?: {
			count?: number | null;
			totalCount?: number | null;
		} | null;
		devices?: Array<{
			id?: number | null;
			uid?: string | null;
			siteId?: number | null;
			siteUid?: string | null;
			siteName?: string | null;
			deviceType?: {
				category?: string | null;
				type?: string | null;
			} | null;
			hostname?: string | null;
			operatingSystem?: string | null;
			cagVersion?: string | null;
			displayVersion?: string | null;
			rebootRequired?: boolean | null;
			online?: boolean | null;
			suspended?: boolean | null;
			deleted?: boolean | null;
			lastSeen?: string | null;
			lastReboot?: string | null;
			lastAuditDate?: string | null;
			creationDate?: string | null;
			snmpEnabled?: boolean | null;
			deviceClass?: string | null;
			warrantyDate?: string | null;
			antivirus?: {
				antivirusProduct?: string | null;
				antivirusStatus?: string | null;
			} | null;
			patchManagement?: {
				patchStatus?: string | null;
				patchesApprovedPending?: number | null;
				patchesNotApproved?: number | null;
				patchesInstalled?: number | null;
			} | null;
			softwareStatus?: string | null;
			onboardedViaNetworkMonitor?: boolean | null;
		}> | null;
	};
	'devices.setWarranty': {
		/** DattoRmm accepted the call; it answered with no body. */
		success: true;
	};
	'patches.listForDevice': {
		pageDetails?: {
			count?: number | null;
			totalCount?: number | null;
		} | null;
		patches?: Array<{
			patchId?: string | null;
			category?: Array<string> | null;
			type?: string | null;
			title?: string | null;
			releaseDate?: string | null;
			severity?: string | null;
			maxSize?: number | null;
			rebootRequired?: boolean | null;
			requireUserInput?: boolean | null;
			kbArticleId?: string | null;
			installStatus?: string | null;
		}> | null;
	};
	'patches.listForSite': {
		pageDetails?: {
			count?: number | null;
			totalCount?: number | null;
		} | null;
		patches?: Array<{
			patchId?: string | null;
			category?: Array<string> | null;
			type?: string | null;
			title?: string | null;
			releaseDate?: string | null;
			severity?: string | null;
			maxSize?: number | null;
			rebootRequired?: boolean | null;
			requireUserInput?: boolean | null;
			kbArticleId?: string | null;
			installStatus?: string | null;
			totalDevices?: number | null;
		}> | null;
	};
	'sites.get': {
		id?: number | null;
		/** Unique alphanumeric UID of this site */
		uid?: string | null;
		/** Unique alphanumeric UID of the account to which this site belongs */
		accountUid?: string | null;
		name?: string | null;
		description?: string | null;
		onDemand?: boolean | null;
		devicesStatus?: {
			numberOfDevices?: number | null;
			numberOfOnlineDevices?: number | null;
			numberOfOfflineDevices?: number | null;
		} | null;
	};
	'sites.list': {
		pageDetails?: {
			count?: number | null;
			totalCount?: number | null;
		} | null;
		sites?: Array<{
			id?: number | null;
			/** Unique alphanumeric UID of this site */
			uid?: string | null;
			/** Unique alphanumeric UID of the account to which this site belongs */
			accountUid?: string | null;
			name?: string | null;
			description?: string | null;
			onDemand?: boolean | null;
			devicesStatus?: {
				numberOfDevices?: number | null;
				numberOfOnlineDevices?: number | null;
				numberOfOfflineDevices?: number | null;
			} | null;
		}> | null;
	};
	'system.getPagination': {
		/** Default and maximum number of elements per AEM page (except alerts pagination) */
		max?: number | null;
	};
	'system.getRequestRate': {
		slidingTimeWindowSizeSeconds?: number | null;
		accountCount?: number | null;
		accountRateLimit?: number | null;
		accountCutOffRatio?: number | null;
		accountWriteRateLimit?: number | null;
		accountWriteCount?: number | null;
		operationWriteStatus?: Record<string, DattoRmmJsonValue> | null;
	};
	'system.getStatus': {
		version?: string | null;
		status?: string | null;
		started?: string | null;
	};
};

export type DattoRmmOperationOutputs = {
	[Id in keyof DattoRmmProviderOutputs]:
		| DattoRmmProviderOutputs[Id]
		| { ok: true; status: number };
};
