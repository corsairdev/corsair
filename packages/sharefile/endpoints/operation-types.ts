// Generated from Sharefile's OpenAPI spec (https://developer.sharefile.com/docs,
// fetched 2026-12-11); sharefile-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type SharefileJsonValue =
	| null
	| boolean
	| number
	| string
	| SharefileJsonValue[]
	| { [key: string]: SharefileJsonValue | undefined };

export const SHAREFILE_OPERATION_IDS = [
	'accessControls.clone',
	'accessControls.create',
	'accessControls.delete',
	'accessControls.deleteMany',
	'accessControls.deleteManyForPrincipal',
	'accessControls.get',
	'accessControls.list',
	'accessControls.setMany',
	'accessControls.setManyForPrincipal',
	'accessControls.update',
	'accounts.get',
	'accounts.getAddressBook',
	'accounts.getBranding',
	'accounts.getClients',
	'accounts.getEmployees',
	'accounts.getFolderAccessControlDomains',
	'accounts.getOutlookInformation',
	'accounts.getPreferences',
	'accounts.getProductDefaults',
	'asyncOperations.cancel',
	'asyncOperations.cancelBatch',
	'asyncOperations.delete',
	'asyncOperations.get',
	'asyncOperations.getGetBatch',
	'asyncOperations.getGetByBatch',
	'asyncOperations.getGetByFolder',
	'capabilities.list',
	'favoriteFolders.delete',
	'favoriteFolders.get',
	'favoriteFolders.getForItem',
	'favoriteFolders.getForUser',
	'favoriteFolders.list',
	'favorites.create',
	'favorites.delete',
	'favorites.get',
	'favorites.list',
	'favorites.replace',
	'folderTemplates.delete',
	'folderTemplates.get',
	'folderTemplates.list',
	'folders.create',
	'groupContacts.addMany',
	'groupContacts.list',
	'groupContacts.removeMany',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.listForUser',
	'groups.update',
	'itemChildren.list',
	'itemVersions.list',
	'items.checkIn',
	'items.checkOut',
	'items.checkPreviewable',
	'items.copy',
	'items.delete',
	'items.deleteMany',
	'items.discardCheckout',
	'items.get',
	'items.getBreadcrumbs',
	'items.getByDlpStatus',
	'items.getByPath',
	'items.getByRelativePath',
	'items.getChildren',
	'items.getDeletedChildren',
	'items.getHome',
	'items.getInfo',
	'items.getParent',
	'items.getTree',
	'items.getUserDeletedItems',
	'items.search',
	'items.searchAdvanced',
	'items.searchAdvancedSimple',
	'items.searchInFolder',
	'items.update',
	'links.create',
	'links.update',
	'metadata.delete',
	'metadata.deleteForItem',
	'metadata.get',
	'metadata.list',
	'notes.create',
	'notes.update',
	'reports.get',
	'reports.getGetJsonData',
	'reports.getRecent',
	'reports.getRecord',
	'reports.getRecords',
	'reports.getRecurring',
	'reports.list',
	'shareItems.get',
	'shareItems.list',
	'shareRecipients.create',
	'shareRecipients.deleteAlias',
	'shareRecipients.get',
	'shareRecipients.list',
	'shares.create',
	'shares.delete',
	'shares.get',
	'shares.getInbox',
	'shares.list',
	'shares.request',
	'shares.resend',
	'shares.send',
	'shares.update',
	'users.createClient',
	'users.delete',
	'users.getAllSharedFolders',
	'users.getAllSharedFoldersForUsers',
	'users.getBox',
	'users.getCurrent',
	'users.getFileBox',
	'users.getHomeFolder',
	'users.getInbox',
	'users.getInboxMetadata',
	'users.getNetworkShareConnectors',
	'users.getPreferences',
	'users.getSentMessages',
	'users.getSharepointConnectors',
	'users.getTopFolders',
	'users.getTopFoldersForUsers',
	'users.me',
	'users.resendWelcome',
	'users.sendWelcome',
	'users.update',
	'webhookSubscriptions.create',
	'webhookSubscriptions.delete',
	'webhookSubscriptions.get',
	'webhookSubscriptions.list',
	'workflows.get',
	'workflows.getInitiated',
	'workflows.getLink',
	'workflows.getShared',
] as const;

export type SharefileOperationId = (typeof SHAREFILE_OPERATION_IDS)[number];

export type SharefileAccessControl = {
	Id?: string | null;
	CanUpload?: boolean | null;
	CanDownload?: boolean | null;
	CanView?: boolean | null;
	CanDelete?: boolean | null;
	CanManagePermissions?: boolean | null;
	NotifyOnUpload?: boolean | null;
	NotifyOnDownload?: boolean | null;
	IsOwner?: boolean | null;
};

export type SharefileAccount = {
	Id?: string | null;
	CompanyName?: string | null;
	BillingContactId?: string | null;
	TechnicalContactId?: string | null;
	AccountManagerId?: string | null;
	AccountType?: string | null;
	PlanName?: string | null;
	PlanTrack?: string | null;
	PlanTrackEnum?: string | null;
	BillingType?: string | null;
	BillingCycle?: string | null;
	BaseBandwidth?: number | null;
	BaseDiskSpace?: number | null;
	BaseUsers?: number | null;
	AdditionalBandwidth?: number | null;
	AdditionalDiskSpace?: number | null;
	AdditionalUsers?: number | null;
	UserMax?: number | null;
	DiskSpaceMax?: number | null;
	BandwidthMax?: number | null;
	HasPowerTools?: boolean | null;
	HasEncryption?: boolean | null;
	Address1?: string | null;
	Address2?: string | null;
	City?: string | null;
	State?: string | null;
	Zip?: string | null;
	Country?: string | null;
	TaxAreaId?: string | null;
	CreditCardType?: string | null;
	CreditCardNumber?: string | null;
	CreditCardExpirationMonth?: string | null;
	CreditCardExpirationYear?: string | null;
	CreditCardFirstName?: string | null;
	CreditCardLastName?: string | null;
	Phone?: string | null;
	LastBillingDate?: string | null;
	NextBillingDate?: string | null;
	UseAdvancedCustomBranding?: boolean | null;
	AdvancedCustomBrandingFolderName?: string | null;
	LogoURL?: string | null;
	RootItemId?: string | null;
	CreationDate?: string | null;
	IsFreeTrial?: boolean | null;
	IsCancelled?: boolean | null;
	CancellationDate?: string | null;
	Subdomain?: string | null;
	StorageQuotaPerUser?: number | null;
	FreeTrialId?: string | null;
	Source?: string | null;
	AttributedSource?: string | null;
	CompanyURL?: string | null;
	MarketingOptIn?: boolean | null;
	CreditCardSecurityCode?: string | null;
	ConversionType?: string | null;
};

export type SharefileAsyncOperation = {
	Id?: string | null;
	CreationDate?: string | null;
	UpdateDate?: string | null;
	BatchID?: string | null;
	BatchSourceID?: string | null;
	BatchTargetID?: string | null;
	BatchProgress?: number | null;
	BatchTotal?: number | null;
};

export type SharefileFavorite = {
	Id?: string | null;
	DisplayPosition?: number | null;
	Alias?: string | null;
	CreationDate?: string | null;
};

export type SharefileFavoriteFolder = {
	Id?: string | null;
	SortOrder?: number | null;
	FolderAlias?: string | null;
	FolderName?: string | null;
	Path?: string | null;
	FileSize?: number | null;
	CreationDate?: string | null;
	CreatorFirstName?: string | null;
	CreatorLastName?: string | null;
};

export type SharefileFolderTemplate = {
	Id?: string | null;
	Name?: string | null;
	Description?: string | null;
};

export type SharefileGroup = {
	Id?: string | null;
	IsShared?: boolean | null;
	NumberOfContacts?: number | null;
};

export type SharefileItem = {
	Id?: string | null;
	Name?: string | null;
	FileName?: string | null;
	CreationDate?: string | null;
	ProgenyEditDate?: string | null;
	ClientCreatedDate?: string | null;
	ClientModifiedDate?: string | null;
	ExpirationDate?: string | null;
	Description?: string | null;
	DiskSpaceLimit?: number | null;
	IsHidden?: boolean | null;
	BandwidthLimitInMB?: number | null;
	FileSizeInKB?: number | null;
	Path?: string | null;
	CreatorFirstName?: string | null;
	CreatorLastName?: string | null;
	ExpirationDays?: number | null;
	FileSizeBytes?: number | null;
	MaxPreviewSize?: number | null;
	HasPendingDeletion?: boolean | null;
	AssociatedFolderTemplateID?: string | null;
	IsTemplateOwned?: boolean | null;
	HasPermissionInfo?: boolean | null;
	State?: number | null;
	StreamID?: string | null;
	CreatorNameShort?: string | null;
	HasMultipleVersions?: boolean | null;
	HasPendingAsyncOp?: boolean | null;
	SemanticPath?: string | null;
};

export type SharefileMetadata = {
	Id?: string | null;
	Name?: string | null;
	Value?: string | null;
	IsPublic?: boolean | null;
};

export type SharefileReport = {
	Id?: string | null;
	AccountId?: string | null;
	Title?: string | null;
	ObjectId?: string | null;
	ActivityTypes?: string | null;
	StartDate?: string | null;
	EndDate?: string | null;
	LastRunDate?: string | null;
	IsRecurring?: boolean | null;
	IsScheduled?: boolean | null;
	IncludeSubFolders?: boolean | null;
	SaveToFolder?: boolean | null;
	SaveFormat?: string | null;
	SaveFolderId?: string | null;
	CreatorId?: string | null;
	CreateDate?: string | null;
	DayOfWeek?: number | null;
	DayOfMonth?: number | null;
	EmailNotice?: boolean | null;
	EmailToNotify?: string | null;
};

export type SharefileSearchResult = {
	Id?: string | null;
	Rank?: number | null;
	ItemID?: string | null;
	ParentID?: string | null;
	ParentName?: string | null;
	ItemType?: string | null;
	FileName?: string | null;
	DisplayName?: string | null;
	Size?: number | null;
	CreatorID?: string | null;
	CreatorName?: string | null;
	CreatorFirstName?: string | null;
	CreatorLastName?: string | null;
	CreationDate?: string | null;
	Details?: string | null;
	MD5?: string | null;
	PreviewStatus?: number | null;
	VirusStatus?: number | null;
	Url?: string | null;
	CanDownload?: boolean | null;
	CanView?: boolean | null;
	CanDelete?: boolean | null;
	ParentSemanticPath?: string | null;
	Path?: string | null;
	StreamID?: string | null;
	AccountID?: string | null;
};

export type SharefileSearchResults = {
	Id?: string | null;
	PartialResults?: boolean | null;
	TimedOut?: boolean | null;
	Results?: Array<SharefileSearchResult> | null;
};

export type SharefileShare = {
	Id?: string | null;
	AliasID?: string | null;
	Title?: string | null;
	HasSentMessage?: boolean | null;
	SentMessageTitle?: string | null;
	RequireLogin?: boolean | null;
	RequireUserInfo?: boolean | null;
	CreationDate?: string | null;
	ExpirationDate?: string | null;
	MaxDownloads?: number | null;
	TotalDownloads?: number | null;
	IsViewOnly?: boolean | null;
	TrackUntilDate?: string | null;
	SendFrequency?: number | null;
	SendInterval?: number | null;
	LastDateSent?: string | null;
	IsConsumed?: boolean | null;
	IsRead?: boolean | null;
	IsArchived?: boolean | null;
	SendTool?: string | null;
	SendMethod?: string | null;
	UsesStreamIDs?: boolean | null;
	Uri?: string | null;
	HasRemoteChildren?: boolean | null;
	IrmProtected?: boolean | null;
};

export type SharefileUser = {
	Id?: string | null;
	Company?: string | null;
	TotalSharedFiles?: number | null;
	Contacted?: number | null;
	FullName?: string | null;
	ReferredBy?: string | null;
	FirstName?: string | null;
	LastName?: string | null;
	DateCreated?: string | null;
	FullNameShort?: string | null;
	IsConfirmed?: boolean | null;
	IsDeleted?: boolean | null;
	AffiliatedPartnerUserId?: string | null;
};

export type SharefileUserInfo = {
	Id?: string | null;
	CompanyName?: string | null;
	PlanName?: string | null;
	ApplicationUrl?: string | null;
	StorageCenterUrl?: string | null;
};

export type SharefileWebhookSubscription = {
	Id?: string | null;
	WebhookUrl?: string | null;
};

export type SharefileOperationInputs = {
	'accessControls.clone': {
		FolderId?: string;
		PrincipalId?: string;
		ClonePrincipalIds?: Array<string>;
	};
	'accessControls.create': {
		/** ShareFile id identifier. */
		id: string;
		recursive?: boolean;
		Principal: {
			Id?: string;
			url?: string;
		};
		CanUpload?: boolean;
		CanDownload?: boolean;
		CanView?: boolean;
		CanDelete?: boolean;
		CanManagePermissions?: boolean;
		Message?: string;
	};
	'accessControls.delete': {
		/** ShareFile principalid identifier. */
		principalid: string;
		/** ShareFile itemid identifier. */
		itemid: string;
	};
	'accessControls.deleteMany': {
		/** ShareFile grandparentid identifier. */
		grandparentid: string;
		ids: Array<string>;
	};
	'accessControls.deleteManyForPrincipal': {
		principalId: string;
		ids: Array<string>;
	};
	'accessControls.get': {
		/** ShareFile principalid identifier. */
		principalid: string;
		/** ShareFile itemid identifier. */
		itemid: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'accessControls.list': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'accessControls.setMany': {
		/** ShareFile id identifier. */
		id: string;
		NotifyUser?: boolean;
		NotifyMessage?: string;
		AccessControlParams?: Array<{
			AccessControl?: {
				Principal?: {
					Id?: string;
					Email?: string;
				};
				CanUpload?: boolean;
				CanDownload?: boolean;
				CanView?: boolean;
			};
			NotifyUser?: boolean;
			Recursive?: boolean;
		}>;
	};
	'accessControls.setManyForPrincipal': {
		principalId: string;
		NotifyUser?: boolean;
		NotifyMessage?: string;
		AccessControlParams?: Array<{
			AccessControl?: {
				Item?: {
					Id?: string;
				};
				Principal?: {
					Id?: string;
					Email?: string;
				};
				CanUpload?: boolean;
				CanDownload?: boolean;
				CanView?: boolean;
			};
			NotifyUser?: boolean;
			Recursive?: boolean;
		}>;
	};
	'accessControls.update': {
		/** ShareFile id identifier. */
		id: string;
		recursive?: boolean;
		Principal: {
			Id?: string;
			url?: string;
			Email?: string;
		};
		CanUpload?: boolean;
		CanDownload?: boolean;
		CanView?: boolean;
		CanDelete?: boolean;
		CanManagePermissions?: boolean;
	};
	'accounts.get': Record<string, never>;
	'accounts.getAddressBook': {
		type?: string;
	};
	'accounts.getBranding': Record<string, never>;
	'accounts.getClients': { $top?: number; $skip?: number };
	'accounts.getEmployees': { $top?: number; $skip?: number };
	'accounts.getFolderAccessControlDomains': Record<string, never>;
	'accounts.getOutlookInformation': Record<string, never>;
	'accounts.getPreferences': Record<string, never>;
	'accounts.getProductDefaults': Record<string, never>;
	'asyncOperations.cancel': {
		/** ShareFile id identifier. */
		id: string;
	};
	'asyncOperations.cancelBatch': {
		/** ShareFile id identifier. */
		id: string;
	};
	'asyncOperations.delete': {
		/** ShareFile id identifier. */
		id: string;
	};
	'asyncOperations.get': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'asyncOperations.getGetBatch': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'asyncOperations.getGetByBatch': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'asyncOperations.getGetByFolder': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'capabilities.list': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'favoriteFolders.delete': {
		/** ShareFile id identifier. */
		id: string;
		/** ShareFile itemid identifier. */
		itemid: string;
	};
	'favoriteFolders.get': {
		/** ShareFile userid identifier. */
		userid: string;
		/** ShareFile itemid identifier. */
		itemid: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'favoriteFolders.getForItem': {
		/** ShareFile parentid identifier. */
		parentid: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'favoriteFolders.getForUser': {
		/** ShareFile userid identifier. */
		userid: string;
		/** ShareFile itemid identifier. */
		itemid: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'favoriteFolders.list': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'favorites.create': {
		/** ShareFile userid identifier. */
		userid: string;
		Item?: {
			StreamID?: string;
		};
		Alias?: string;
		DisplayPosition?: number;
	};
	'favorites.delete': {
		/** ShareFile userid identifier. */
		userid: string;
		/** ShareFile streamid identifier. */
		streamid: string;
	};
	'favorites.get': {
		/** ShareFile userid identifier. */
		userid: string;
		/** ShareFile streamid identifier. */
		streamid: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'favorites.list': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'favorites.replace': {
		/** ShareFile userid identifier. */
		userid: string;
		entries: Array<{
			Item?: {
				StreamID?: string;
			};
			Alias?: string;
			DisplayPosition?: number;
		}>;
	};
	'folderTemplates.delete': {
		/** ShareFile id identifier. */
		id: string;
	};
	'folderTemplates.get': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'folderTemplates.list': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'folders.create': {
		/** ShareFile parentid identifier. */
		parentid: string;
		overwrite?: boolean;
		passthrough?: boolean;
		Name: string;
		Description?: string;
		Zone?: {
			Id?: string;
		};
		ExpirationDate?: string;
	};
	'groupContacts.addMany': {
		/** ShareFile id identifier. */
		id: string;
		contacts: Array<{
			Email?: string;
			Id?: string;
		}>;
	};
	'groupContacts.list': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'groupContacts.removeMany': {
		/** ShareFile id identifier. */
		id: string;
		contacts: Array<{
			Email?: string;
			Id?: string;
		}>;
	};
	'groups.create': {
		Name: string;
		IsShared?: boolean;
		Contacts?: Array<{
			Email?: string;
		}>;
	};
	'groups.delete': {
		/** ShareFile id identifier. */
		id: string;
	};
	'groups.get': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'groups.list': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'groups.listForUser': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'groups.update': {
		/** ShareFile id identifier. */
		id: string;
		Name?: string;
		IsShared?: boolean;
	};
	'itemChildren.list': {
		/** ShareFile id identifier. */
		id: string;
		includeDeleted?: boolean;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'itemVersions.list': {
		/** ShareFile id identifier. */
		id: string;
		includeDeleted?: boolean;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'items.checkIn': {
		/** ShareFile id identifier. */
		id: string;
	};
	'items.checkOut': {
		/** ShareFile id identifier. */
		id: string;
	};
	'items.checkPreviewable': {
		/** ShareFile parentid identifier. */
		parentid: string;
		entries: Array<{
			FileName?: string;
			FileSizeBytes?: number;
		}>;
	};
	'items.copy': {
		/** ShareFile id identifier. */
		id: string;
		targetid: string;
		overwrite?: boolean;
	};
	'items.delete': {
		/** ShareFile id identifier. */
		id: string;
		singleversion?: boolean;
		forceSync?: boolean;
	};
	'items.deleteMany': {
		/** ShareFile parentid identifier. */
		parentid: string;
		forcesync?: boolean;
		deletePermanently?: boolean;
		ids: Array<string>;
	};
	'items.discardCheckout': {
		/** ShareFile id identifier. */
		id: string;
	};
	'items.get': {
		/** ShareFile id identifier. */
		id: string;
		includeDeleted?: boolean;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'items.getBreadcrumbs': {
		/** ShareFile id identifier. */
		id: string;
		path?: string;
		bubbleSharedPassthroughs?: boolean;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'items.getByDlpStatus': {
		status?: 'Unscanned' | 'InProgress' | 'Fail' | 'Pass' | 'Unknown';
		zone?: string;
		enddate?: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'items.getByPath': {
		path: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'items.getByRelativePath': {
		/** ShareFile id identifier. */
		id: string;
		path: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'items.getChildren': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'items.getDeletedChildren': {
		/** ShareFile parentid identifier. */
		parentid: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'items.getHome': Record<string, never>;
	'items.getInfo': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'items.getParent': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'items.getTree': {
		/** ShareFile id identifier. */
		id: string;
		treemode: 'copy' | 'move' | 'manage';
		sourceId?: string;
		canCreateRootFolder?: boolean;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'items.getUserDeletedItems': {
		userid?: string;
		zone?: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'items.search': {
		query: string;
		homefolderonly?: boolean;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'items.searchAdvanced': {
		Query?: {
			ItemTypes?: Array<string>;
			ParentID?: Array<string>;
			CreatorID?: Array<string>;
			SearchQuery?: string;
			CreateStartDate?: string;
			CreateEndDate?: string;
			ItemNameOnly?: boolean;
		};
		Paging?: {
			Count?: number;
			Skip?: number;
		};
		Sort?: {
			SortBy?: string;
			Ascending?: boolean;
		};
		TimeoutInSeconds?: number;
	};
	'items.searchAdvancedSimple': {
		Query?: {
			ItemType?: string;
			ParentID?: string;
			CreatorID?: string;
			SearchQuery?: string;
			CreateStartDate?: string;
			CreateEndDate?: string;
			ItemNameOnly?: boolean;
		};
		Paging?: {
			Count?: number;
			Skip?: number;
		};
		Sort?: {
			SortBy?: string;
			Ascending?: boolean;
		};
		TimeoutInSeconds?: number;
	};
	'items.searchInFolder': {
		/** ShareFile id identifier. */
		id: string;
		query: string;
		homefolderonly?: boolean;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'items.update': {
		/** ShareFile id identifier. */
		id: string;
		overwrite?: boolean;
		Name?: string;
		FileName?: string;
		Description?: string;
		ExpirationDate?: string;
		Parent?: {
			Id?: string;
		};
		Zone?: {
			Id?: string;
		};
	};
	'links.create': {
		/** ShareFile parentid identifier. */
		parentid: string;
		Name: string;
		Description?: string;
		Uri: string;
	};
	'links.update': {
		/** ShareFile id identifier. */
		id: string;
		notify?: boolean;
		Name?: string;
		Uri?: string;
		Description?: string;
		Parent?: {
			Id?: string;
		};
	};
	'metadata.delete': {
		/** ShareFile id identifier. */
		id: string;
		/** ShareFile metadataId identifier. */
		metadataId: string;
	};
	'metadata.deleteForItem': {
		/** ShareFile name identifier. */
		name: string;
		/** ShareFile itemid identifier. */
		itemid: string;
	};
	'metadata.get': {
		/** ShareFile name identifier. */
		name: string;
		/** ShareFile itemid identifier. */
		itemid: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'metadata.list': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'notes.create': {
		/** ShareFile parentid identifier. */
		parentid: string;
		Name: string;
		Description?: string;
	};
	'notes.update': {
		/** ShareFile id identifier. */
		id: string;
		notify?: boolean;
		Name?: string;
		Description?: string;
		Parent?: {
			Id?: string;
		};
	};
	'reports.get': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'reports.getGetJsonData': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'reports.getRecent': {
		maxReports?: number;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'reports.getRecord': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'reports.getRecords': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'reports.getRecurring': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'reports.list': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'shareItems.get': {
		/** ShareFile shareid identifier. */
		shareid: string;
		/** ShareFile itemid identifier. */
		itemid: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'shareItems.list': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'shareRecipients.create': {
		/** ShareFile parentid identifier. */
		parentid: string;
		Email: string;
		FirstName?: string;
		LastName?: string;
		Company?: string;
	};
	'shareRecipients.deleteAlias': {
		/** ShareFile id identifier. */
		id: string;
		email: string;
	};
	'shareRecipients.get': {
		/** ShareFile parentid identifier. */
		parentid: string;
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'shareRecipients.list': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'shares.create': {
		notify?: boolean;
		ShareType: string;
		Title: string;
		Parent?: { Id: string };
		Items?: Array<{
			Id?: string;
		}>;
		Recipients?: Array<{
			User?: {
				Id?: string;
				Email?: string;
			};
		}>;
		ExpirationDate?: string;
		RequireLogin?: boolean;
		RequireUserInfo?: boolean;
		UsesStreamIDs?: boolean;
	};
	'shares.delete': {
		/** ShareFile id identifier. */
		id: string;
	};
	'shares.get': {
		/** ShareFile id identifier. */
		id: string;
		includeExpired?: boolean;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'shares.getInbox': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'shares.list': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'shares.request': {
		FolderId: string;
		Emails: Array<string>;
		Subject: string;
		Body?: string;
		CcSender?: boolean;
		NotifyOnUpload?: boolean;
		RequireLogin?: boolean;
		ExpirationDays?: number;
	};
	'shares.resend': {
		Recipients: Array<string>;
		Subject?: string;
		Body?: string;
		CcSender?: boolean;
		NotifyOnUse?: boolean;
		ShareId: string;
	};
	'shares.send': {
		Items: Array<string>;
		Emails: Array<string>;
		Subject: string;
		Body?: string;
		CcSender?: boolean;
		NotifyOnDownload?: boolean;
		RequireLogin?: boolean;
		ExpirationDays?: number;
	};
	'shares.update': {
		/** ShareFile id identifier. */
		id: string;
		appendItemsFeed?: boolean;
		Title?: string;
		ExpirationDate?: string;
		RequireLogin?: boolean;
		Items?: Array<{
			Id?: string;
		}>;
	};
	'users.createClient': {
		Email: string;
		FirstName: string;
		LastName: string;
		Company?: string;
		DefaultZone?: {
			Id?: string;
		};
	};
	'users.delete': {
		/** ShareFile id identifier. */
		id: string;
		completely?: boolean;
		itemsReassignTo?: string;
		groupsReassignTo?: string;
	};
	'users.getAllSharedFolders': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'users.getAllSharedFoldersForUsers': {
		/** ShareFile userid identifier. */
		userid: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'users.getBox': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'users.getCurrent': Record<string, never>;
	'users.getFileBox': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'users.getHomeFolder': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'users.getInbox': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'users.getInboxMetadata': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'users.getNetworkShareConnectors': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'users.getPreferences': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'users.getSentMessages': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'users.getSharepointConnectors': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'users.getTopFolders': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'users.getTopFoldersForUsers': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'users.me': Record<string, never>;
	'users.resendWelcome': {
		/** ShareFile id identifier. */
		id: string;
	};
	'users.sendWelcome': {
		/** ShareFile id identifier. */
		id: string;
		CustomMessage?: string;
		NotifySender?: boolean;
	};
	'users.update': {
		/** ShareFile id identifier. */
		id: string;
		FirstName?: string;
		LastName?: string;
		Company?: string;
		Email?: string;
		Security?: {
			IsDisabled?: boolean;
		};
		DefaultZone?: {
			Id?: string;
		};
	};
	'webhookSubscriptions.create': {
		SubscriptionContext: {
			ResourceType: string;
			ResourceId?: string;
		};
		WebhookUrl: string;
		Events: Array<{
			ResourceType: string;
			OperationName: string;
		}>;
	};
	'webhookSubscriptions.delete': {
		/** ShareFile id identifier. */
		id: string;
	};
	'webhookSubscriptions.get': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'webhookSubscriptions.list': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'workflows.get': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'workflows.getInitiated': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'workflows.getLink': {
		/** ShareFile id identifier. */
		id: string;
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
	'workflows.getShared': {
		$top?: number;
		$skip?: number;
		$select?: string;
		$expand?: string;
		$filter?: string;
		$orderby?: string;
	};
};

export type SharefileOperationOutputs = {
	'accessControls.clone': SharefileAccessControl;
	'accessControls.create': {
		value?: Array<SharefileAccessControl> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'accessControls.delete': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'accessControls.deleteMany': SharefileAccessControl;
	'accessControls.deleteManyForPrincipal': SharefileAccessControl;
	'accessControls.get': SharefileAccessControl;
	'accessControls.list': {
		value?: Array<SharefileAccessControl> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'accessControls.setMany': SharefileAccessControl;
	'accessControls.setManyForPrincipal': SharefileAccessControl;
	'accessControls.update': {
		value?: Array<SharefileAccessControl> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'accounts.get': SharefileAccount;
	'accounts.getAddressBook': {
		value?: Array<SharefileAccount> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'accounts.getBranding': SharefileAccount;
	'accounts.getClients': {
		value?: Array<SharefileAccount> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'accounts.getEmployees': {
		value?: Array<SharefileAccount> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'accounts.getFolderAccessControlDomains': {
		value?: Array<SharefileAccount> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'accounts.getOutlookInformation': SharefileAccount;
	'accounts.getPreferences': SharefileAccount;
	'accounts.getProductDefaults': SharefileAccount;
	'asyncOperations.cancel': SharefileAsyncOperation;
	'asyncOperations.cancelBatch': {
		value?: Array<SharefileAsyncOperation> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'asyncOperations.delete': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'asyncOperations.get': SharefileAsyncOperation;
	'asyncOperations.getGetBatch': SharefileAsyncOperation;
	'asyncOperations.getGetByBatch': {
		value?: Array<SharefileAsyncOperation> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'asyncOperations.getGetByFolder': {
		value?: Array<SharefileAsyncOperation> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'capabilities.list': Record<string, SharefileJsonValue>;
	'favoriteFolders.delete': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'favoriteFolders.get': SharefileFavoriteFolder;
	'favoriteFolders.getForItem': SharefileFavoriteFolder;
	'favoriteFolders.getForUser': {
		value?: Array<SharefileFavoriteFolder> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'favoriteFolders.list': {
		value?: Array<SharefileFavoriteFolder> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'favorites.create': {
		value?: Array<SharefileFavorite> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'favorites.delete': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'favorites.get': SharefileFavorite;
	'favorites.list': {
		value?: Array<SharefileFavorite> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'favorites.replace': {
		value?: Array<SharefileFavorite> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'folderTemplates.delete': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'folderTemplates.get': SharefileFolderTemplate;
	'folderTemplates.list': {
		value?: Array<SharefileFolderTemplate> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'folders.create': SharefileItem;
	'groupContacts.addMany': {
		value?: Array<SharefileUser> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'groupContacts.list': {
		value?: Array<SharefileUser> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'groupContacts.removeMany': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'groups.create': {
		value?: Array<SharefileGroup> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'groups.delete': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'groups.get': SharefileGroup;
	'groups.list': {
		value?: Array<SharefileGroup> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'groups.listForUser': {
		value?: Array<SharefileGroup> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'groups.update': SharefileGroup;
	'itemChildren.list': {
		value?: Array<SharefileItem> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'itemVersions.list': {
		value?: Array<SharefileItem> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'items.checkIn': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'items.checkOut': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'items.checkPreviewable': SharefileItem;
	'items.copy': SharefileItem;
	'items.delete': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'items.deleteMany': SharefileItem;
	'items.discardCheckout': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'items.get': SharefileItem;
	'items.getBreadcrumbs': SharefileItem;
	'items.getByDlpStatus': SharefileItem;
	'items.getByPath': SharefileItem;
	'items.getByRelativePath': SharefileItem;
	'items.getChildren': {
		value?: Array<SharefileItem> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'items.getDeletedChildren': {
		value?: Array<SharefileItem> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'items.getHome': {
		value?: Array<SharefileItem> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'items.getInfo': SharefileItem;
	'items.getParent': SharefileItem;
	'items.getTree': SharefileItem;
	'items.getUserDeletedItems': SharefileItem;
	'items.search': SharefileSearchResults;
	'items.searchAdvanced': SharefileSearchResults;
	'items.searchAdvancedSimple': SharefileSearchResults;
	'items.searchInFolder': SharefileSearchResults;
	'items.update': SharefileItem;
	'links.create': SharefileItem;
	'links.update': SharefileItem;
	'metadata.delete': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'metadata.deleteForItem': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'metadata.get': SharefileMetadata;
	'metadata.list': {
		value?: Array<SharefileMetadata> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'notes.create': SharefileItem;
	'notes.update': SharefileItem;
	'reports.get': SharefileReport;
	'reports.getGetJsonData': SharefileReport;
	'reports.getRecent': {
		value?: Array<SharefileReport> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'reports.getRecord': SharefileReport;
	'reports.getRecords': {
		value?: Array<SharefileReport> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'reports.getRecurring': {
		value?: Array<SharefileReport> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'reports.list': {
		value?: Array<SharefileReport> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'shareItems.get': SharefileItem;
	'shareItems.list': {
		value?: Array<SharefileItem> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'shareRecipients.create': {
		value?: Array<SharefileShare> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'shareRecipients.deleteAlias': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'shareRecipients.get': SharefileShare;
	'shareRecipients.list': {
		value?: Array<SharefileShare> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'shares.create': {
		value?: Array<SharefileShare> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'shares.delete': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'shares.get': SharefileShare;
	'shares.getInbox': {
		value?: Array<SharefileShare> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'shares.list': {
		value?: Array<SharefileShare> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'shares.request': SharefileShare;
	'shares.resend': SharefileShare;
	'shares.send': SharefileShare;
	'shares.update': SharefileShare;
	'users.createClient': SharefileUser;
	'users.delete': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'users.getAllSharedFolders': {
		value?: Array<SharefileItem> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'users.getAllSharedFoldersForUsers': {
		value?: Array<SharefileItem> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'users.getBox': SharefileItem;
	'users.getCurrent': SharefileUser;
	'users.getFileBox': {
		value?: Array<SharefileItem> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'users.getHomeFolder': SharefileItem;
	'users.getInbox': {
		value?: Array<SharefileUser> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'users.getInboxMetadata': SharefileUser;
	'users.getNetworkShareConnectors': {
		value?: Array<SharefileUser> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'users.getPreferences': SharefileUser;
	'users.getSentMessages': {
		value?: Array<SharefileUser> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'users.getSharepointConnectors': {
		value?: Array<SharefileUser> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'users.getTopFolders': {
		value?: Array<SharefileItem> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'users.getTopFoldersForUsers': {
		value?: Array<SharefileItem> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'users.me': SharefileUserInfo;
	'users.resendWelcome': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'users.sendWelcome': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'users.update': SharefileUser;
	'webhookSubscriptions.create': SharefileWebhookSubscription;
	'webhookSubscriptions.delete': {
		/** Sharefile accepted the call; it answered with no body. */
		success: true;
	};
	'webhookSubscriptions.get': SharefileWebhookSubscription;
	'webhookSubscriptions.list': {
		value?: Array<SharefileWebhookSubscription> | null;
		'odata.nextLink'?: string | null;
		'odata.count'?: number | null;
	};
	'workflows.get': Record<string, SharefileJsonValue>;
	'workflows.getInitiated': Record<string, SharefileJsonValue>;
	'workflows.getLink': Record<string, SharefileJsonValue>;
	'workflows.getShared': Record<string, SharefileJsonValue>;
};
