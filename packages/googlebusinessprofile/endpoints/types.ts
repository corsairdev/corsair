// Generated from Google Discovery documents.
export type In_mybusinessbusinessinformation_AdWordsLocationExtensions = {
	adPhone: string;
};
export type In_mybusinessbusinessinformation_Attribute = {
	uriValues?: Array<In_mybusinessbusinessinformation_UriAttributeValue>;
	repeatedEnumValue?: In_mybusinessbusinessinformation_RepeatedEnumAttributeValue;
	name: string;
	values?: Array<unknown>;
};
export type In_mybusinessbusinessinformation_BusinessHours = {
	periods: Array<In_mybusinessbusinessinformation_TimePeriod>;
};
export type In_mybusinessbusinessinformation_Categories = {
	additionalCategories?: Array<In_mybusinessbusinessinformation_Category>;
	primaryCategory: In_mybusinessbusinessinformation_Category;
};
export type In_mybusinessbusinessinformation_Category = { name: string };
export type In_mybusinessbusinessinformation_Date = {
	month?: number;
	year?: number;
	day?: number;
};
export type In_mybusinessbusinessinformation_FreeFormServiceItem = {
	category: string;
	label: In_mybusinessbusinessinformation_Label;
};
export type In_mybusinessbusinessinformation_Label = {
	languageCode?: string;
	description?: string;
	displayName: string;
};
export type In_mybusinessbusinessinformation_LatLng = {
	longitude?: number;
	latitude?: number;
};
export type In_mybusinessbusinessinformation_Location = {
	storefrontAddress?: In_mybusinessbusinessinformation_PostalAddress;
	relationshipData?: In_mybusinessbusinessinformation_RelationshipData;
	storeCode?: string;
	profile?: In_mybusinessbusinessinformation_Profile;
	regularHours?: In_mybusinessbusinessinformation_BusinessHours;
	title: string;
	adWordsLocationExtensions?: In_mybusinessbusinessinformation_AdWordsLocationExtensions;
	categories?: In_mybusinessbusinessinformation_Categories;
	websiteUri?: string;
	openInfo?: In_mybusinessbusinessinformation_OpenInfo;
	latlng?: In_mybusinessbusinessinformation_LatLng;
	serviceArea?: In_mybusinessbusinessinformation_ServiceAreaBusiness;
	phoneNumbers?: In_mybusinessbusinessinformation_PhoneNumbers;
	specialHours?: In_mybusinessbusinessinformation_SpecialHours;
	moreHours?: Array<In_mybusinessbusinessinformation_MoreHours>;
	languageCode?: string;
	serviceItems?: Array<In_mybusinessbusinessinformation_ServiceItem>;
	name?: string;
	labels?: Array<string>;
};
export type In_mybusinessbusinessinformation_Money = {
	nanos?: number;
	units?: string;
	currencyCode?: string;
};
export type In_mybusinessbusinessinformation_MoreHours = {
	periods: Array<In_mybusinessbusinessinformation_TimePeriod>;
	hoursTypeId: string;
};
export type In_mybusinessbusinessinformation_OpenInfo = {
	status:
		| 'OPEN_FOR_BUSINESS_UNSPECIFIED'
		| 'OPEN'
		| 'CLOSED_PERMANENTLY'
		| 'CLOSED_TEMPORARILY';
	openingDate?: In_mybusinessbusinessinformation_Date;
};
export type In_mybusinessbusinessinformation_PhoneNumbers = {
	primaryPhone: string;
	additionalPhones?: Array<string>;
};
export type In_mybusinessbusinessinformation_PlaceInfo = {
	placeName: string;
	placeId: string;
};
export type In_mybusinessbusinessinformation_Places = {
	placeInfos?: Array<In_mybusinessbusinessinformation_PlaceInfo>;
};
export type In_mybusinessbusinessinformation_PostalAddress = {
	administrativeArea?: string;
	recipients?: Array<string>;
	postalCode?: string;
	sublocality?: string;
	languageCode?: string;
	organization?: string;
	revision?: number;
	locality?: string;
	sortingCode?: string;
	addressLines?: Array<string>;
	regionCode: string;
};
export type In_mybusinessbusinessinformation_Profile = { description: string };
export type In_mybusinessbusinessinformation_RelationshipData = {
	childrenLocations?: Array<In_mybusinessbusinessinformation_RelevantLocation>;
	parentLocation?: In_mybusinessbusinessinformation_RelevantLocation;
	parentChain?: string;
};
export type In_mybusinessbusinessinformation_RelevantLocation = {
	relationType:
		| 'RELATION_TYPE_UNSPECIFIED'
		| 'DEPARTMENT_OF'
		| 'INDEPENDENT_ESTABLISHMENT_IN';
	placeId: string;
};
export type In_mybusinessbusinessinformation_RepeatedEnumAttributeValue = {
	setValues?: Array<string>;
	unsetValues?: Array<string>;
};
export type In_mybusinessbusinessinformation_ServiceAreaBusiness = {
	regionCode?: string;
	places?: In_mybusinessbusinessinformation_Places;
	businessType:
		| 'BUSINESS_TYPE_UNSPECIFIED'
		| 'CUSTOMER_LOCATION_ONLY'
		| 'CUSTOMER_AND_BUSINESS_LOCATION';
};
export type In_mybusinessbusinessinformation_ServiceItem = {
	price?: In_mybusinessbusinessinformation_Money;
	structuredServiceItem?: In_mybusinessbusinessinformation_StructuredServiceItem;
	freeFormServiceItem?: In_mybusinessbusinessinformation_FreeFormServiceItem;
};
export type In_mybusinessbusinessinformation_SpecialHourPeriod = {
	endDate?: In_mybusinessbusinessinformation_Date;
	startDate: In_mybusinessbusinessinformation_Date;
	closeTime?: In_mybusinessbusinessinformation_TimeOfDay;
	openTime?: In_mybusinessbusinessinformation_TimeOfDay;
	closed?: boolean;
};
export type In_mybusinessbusinessinformation_SpecialHours = {
	specialHourPeriods: Array<In_mybusinessbusinessinformation_SpecialHourPeriod>;
};
export type In_mybusinessbusinessinformation_StructuredServiceItem = {
	serviceTypeId: string;
	description?: string;
};
export type In_mybusinessbusinessinformation_TimeOfDay = {
	seconds?: number;
	hours?: number;
	nanos?: number;
	minutes?: number;
};
export type In_mybusinessbusinessinformation_TimePeriod = {
	openDay:
		| 'DAY_OF_WEEK_UNSPECIFIED'
		| 'MONDAY'
		| 'TUESDAY'
		| 'WEDNESDAY'
		| 'THURSDAY'
		| 'FRIDAY'
		| 'SATURDAY'
		| 'SUNDAY';
	closeTime: In_mybusinessbusinessinformation_TimeOfDay;
	openTime: In_mybusinessbusinessinformation_TimeOfDay;
	closeDay:
		| 'DAY_OF_WEEK_UNSPECIFIED'
		| 'MONDAY'
		| 'TUESDAY'
		| 'WEDNESDAY'
		| 'THURSDAY'
		| 'FRIDAY'
		| 'SATURDAY'
		| 'SUNDAY';
};
export type In_mybusinessbusinessinformation_UriAttributeValue = {
	uri: string;
};

export type GoogleBusinessProfileEndpointInputs = {
	'accounts.admins.create': {
		parent: string;
		body: {
			account?: string;
			admin?: string;
			role:
				| 'ADMIN_ROLE_UNSPECIFIED'
				| 'PRIMARY_OWNER'
				| 'OWNER'
				| 'MANAGER'
				| 'SITE_MANAGER';
			name?: string;
		};
	};
	'accounts.admins.delete': { name: string };
	'accounts.admins.list': { parent: string };
	'accounts.admins.patch': {
		updateMask: string;
		name: string;
		body: {
			account?: string;
			admin?: string;
			role:
				| 'ADMIN_ROLE_UNSPECIFIED'
				| 'PRIMARY_OWNER'
				| 'OWNER'
				| 'MANAGER'
				| 'SITE_MANAGER';
			name?: string;
		};
	};
	'accounts.create': {
		body: {
			type:
				| 'ACCOUNT_TYPE_UNSPECIFIED'
				| 'PERSONAL'
				| 'LOCATION_GROUP'
				| 'USER_GROUP'
				| 'ORGANIZATION';
			accountName: string;
			primaryOwner: string;
			name?: string;
		};
	};
	'accounts.get': { name: string };
	'accounts.list': {
		filter?: string;
		parentAccount?: string;
		pageToken?: string;
		pageSize?: number;
	};
	'accounts.patch': {
		name: string;
		validateOnly?: boolean;
		updateMask: string;
		body: {
			type:
				| 'ACCOUNT_TYPE_UNSPECIFIED'
				| 'PERSONAL'
				| 'LOCATION_GROUP'
				| 'USER_GROUP'
				| 'ORGANIZATION';
			accountName: string;
			primaryOwner: string;
			name?: string;
		};
	};
	'attributes.getGoogleUpdated': { name: string };
	'attributes.list': {
		pageSize?: number;
		categoryName?: string;
		regionCode?: string;
		parent?: string;
		showAll?: boolean;
		pageToken?: string;
		languageCode?: string;
	};
	'categories.batchGet': {
		languageCode: string;
		regionCode?: string;
		view: 'CATEGORY_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL';
		names: Array<string>;
	};
	'categories.list': {
		filter?: string;
		pageToken?: string;
		view: 'CATEGORY_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL';
		pageSize?: number;
		languageCode: string;
		regionCode: string;
	};
	'chains.get': { name: string };
	'chains.search': { chainName: string; pageSize?: number };
	'googleLocations.search': {
		body: {
			pageSize?: number;
			location?: In_mybusinessbusinessinformation_Location;
			query?: string;
		};
	};
	'invitations.accept': { name: string; body?: {} };
	'invitations.decline': { name: string; body?: {} };
	'invitations.list': { parent: string; filter?: string };
	'locations.admins.create': {
		parent: string;
		body: {
			account?: string;
			admin?: string;
			role:
				| 'ADMIN_ROLE_UNSPECIFIED'
				| 'PRIMARY_OWNER'
				| 'OWNER'
				| 'MANAGER'
				| 'SITE_MANAGER';
			name?: string;
		};
	};
	'locations.admins.delete': { name: string };
	'locations.admins.list': { parent: string };
	'locations.admins.patch': {
		updateMask: string;
		name: string;
		body: {
			account?: string;
			admin?: string;
			role:
				| 'ADMIN_ROLE_UNSPECIFIED'
				| 'PRIMARY_OWNER'
				| 'OWNER'
				| 'MANAGER'
				| 'SITE_MANAGER';
			name?: string;
		};
	};
	'locations.create': {
		requestId?: string;
		parent: string;
		validateOnly?: boolean;
		body: {
			storefrontAddress?: In_mybusinessbusinessinformation_PostalAddress;
			relationshipData?: In_mybusinessbusinessinformation_RelationshipData;
			storeCode?: string;
			profile?: In_mybusinessbusinessinformation_Profile;
			regularHours?: In_mybusinessbusinessinformation_BusinessHours;
			title: string;
			adWordsLocationExtensions?: In_mybusinessbusinessinformation_AdWordsLocationExtensions;
			categories?: In_mybusinessbusinessinformation_Categories;
			websiteUri?: string;
			openInfo?: In_mybusinessbusinessinformation_OpenInfo;
			latlng?: In_mybusinessbusinessinformation_LatLng;
			serviceArea?: In_mybusinessbusinessinformation_ServiceAreaBusiness;
			phoneNumbers?: In_mybusinessbusinessinformation_PhoneNumbers;
			specialHours?: In_mybusinessbusinessinformation_SpecialHours;
			moreHours?: Array<In_mybusinessbusinessinformation_MoreHours>;
			languageCode?: string;
			serviceItems?: Array<In_mybusinessbusinessinformation_ServiceItem>;
			name?: string;
			labels?: Array<string>;
		};
	};
	'locations.delete': { name: string };
	'locations.get': { name: string; readMask: string };
	'locations.getAttributes': { name: string };
	'locations.getGoogleUpdated': { readMask: string; name: string };
	'locations.list': {
		filter?: string;
		readMask: string;
		pageToken?: string;
		orderBy?: string;
		parent: string;
		pageSize?: number;
	};
	'locations.patch': {
		updateMask: string;
		validateOnly?: boolean;
		name: string;
		body: {
			storefrontAddress?: In_mybusinessbusinessinformation_PostalAddress;
			relationshipData?: In_mybusinessbusinessinformation_RelationshipData;
			storeCode?: string;
			profile?: In_mybusinessbusinessinformation_Profile;
			regularHours?: In_mybusinessbusinessinformation_BusinessHours;
			title: string;
			adWordsLocationExtensions?: In_mybusinessbusinessinformation_AdWordsLocationExtensions;
			categories?: In_mybusinessbusinessinformation_Categories;
			websiteUri?: string;
			openInfo?: In_mybusinessbusinessinformation_OpenInfo;
			latlng?: In_mybusinessbusinessinformation_LatLng;
			serviceArea?: In_mybusinessbusinessinformation_ServiceAreaBusiness;
			phoneNumbers?: In_mybusinessbusinessinformation_PhoneNumbers;
			specialHours?: In_mybusinessbusinessinformation_SpecialHours;
			moreHours?: Array<In_mybusinessbusinessinformation_MoreHours>;
			languageCode?: string;
			serviceItems?: Array<In_mybusinessbusinessinformation_ServiceItem>;
			name?: string;
			labels?: Array<string>;
		};
	};
	'locations.transfer': { name: string; body: { destinationAccount: string } };
	'locations.updateAttributes': {
		name: string;
		attributeMask: string;
		body: {
			name: string;
			attributes?: Array<In_mybusinessbusinessinformation_Attribute>;
		};
	};
	'notificationSettings.get': { name: string };
	'notificationSettings.update': {
		name: string;
		updateMask: string;
		body: {
			pubsubTopic?: string;
			notificationTypes?: Array<
				| 'NOTIFICATION_TYPE_UNSPECIFIED'
				| 'GOOGLE_UPDATE'
				| 'NEW_REVIEW'
				| 'UPDATED_REVIEW'
				| 'NEW_CUSTOMER_MEDIA'
				| 'NEW_QUESTION'
				| 'UPDATED_QUESTION'
				| 'NEW_ANSWER'
				| 'UPDATED_ANSWER'
				| 'DUPLICATE_LOCATION'
				| 'LOSS_OF_VOICE_OF_MERCHANT'
				| 'VOICE_OF_MERCHANT_UPDATED'
			>;
			name: string;
		};
	};
};

export type Out_mybusinessaccountmanagement_Account = {
	permissionLevel?: string | null;
	type?: string | null;
	vettedState?: string | null;
	accountName?: string | null;
	accountNumber?: string | null;
	verificationState?: string | null;
	primaryOwner?: string | null;
	organizationInfo?: Out_mybusinessaccountmanagement_OrganizationInfo | null;
	role?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessaccountmanagement_Admin = {
	account?: string | null;
	admin?: string | null;
	pendingInvitation?: boolean | null;
	role?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessaccountmanagement_Empty = { [key: string]: unknown };
export type Out_mybusinessaccountmanagement_Invitation = {
	role?: string | null;
	targetLocation?: Out_mybusinessaccountmanagement_TargetLocation | null;
	name?: string | null;
	targetAccount?: Out_mybusinessaccountmanagement_Account | null;
	targetType?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessaccountmanagement_ListAccountAdminsResponse = {
	accountAdmins?: Array<Out_mybusinessaccountmanagement_Admin | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessaccountmanagement_ListAccountsResponse = {
	nextPageToken?: string | null;
	accounts?: Array<Out_mybusinessaccountmanagement_Account | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessaccountmanagement_ListInvitationsResponse = {
	invitations?: Array<Out_mybusinessaccountmanagement_Invitation | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessaccountmanagement_ListLocationAdminsResponse = {
	admins?: Array<Out_mybusinessaccountmanagement_Admin | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessaccountmanagement_OrganizationInfo = {
	address?: Out_mybusinessaccountmanagement_PostalAddress | null;
	registeredDomain?: string | null;
	phoneNumber?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessaccountmanagement_PostalAddress = {
	sublocality?: string | null;
	regionCode?: string | null;
	recipients?: Array<string | null> | null;
	administrativeArea?: string | null;
	addressLines?: Array<string | null> | null;
	locality?: string | null;
	sortingCode?: string | null;
	languageCode?: string | null;
	organization?: string | null;
	revision?: number | null;
	postalCode?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessaccountmanagement_TargetLocation = {
	placeId?: string | null;
	locationName?: string | null;
	address?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_AdWordsLocationExtensions = {
	adPhone?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_Attribute = {
	valueType?: string | null;
	uriValues?: Array<Out_mybusinessbusinessinformation_UriAttributeValue | null> | null;
	repeatedEnumValue?: Out_mybusinessbusinessinformation_RepeatedEnumAttributeValue | null;
	name?: string | null;
	values?: Array<unknown | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_AttributeMetadata = {
	valueType?: string | null;
	displayName?: string | null;
	groupDisplayName?: string | null;
	deprecated?: boolean | null;
	parent?: string | null;
	valueMetadata?: Array<Out_mybusinessbusinessinformation_AttributeValueMetadata | null> | null;
	repeatable?: boolean | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_AttributeValueMetadata = {
	displayName?: string | null;
	value?: unknown | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_Attributes = {
	name?: string | null;
	attributes?: Array<Out_mybusinessbusinessinformation_Attribute | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_BatchGetCategoriesResponse = {
	categories?: Array<Out_mybusinessbusinessinformation_Category | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_BusinessHours = {
	periods?: Array<Out_mybusinessbusinessinformation_TimePeriod | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_Categories = {
	additionalCategories?: Array<Out_mybusinessbusinessinformation_Category | null> | null;
	primaryCategory?: Out_mybusinessbusinessinformation_Category | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_Category = {
	displayName?: string | null;
	moreHoursTypes?: Array<Out_mybusinessbusinessinformation_MoreHoursType | null> | null;
	name?: string | null;
	serviceTypes?: Array<Out_mybusinessbusinessinformation_ServiceType | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_Chain = {
	websites?: Array<Out_mybusinessbusinessinformation_ChainUri | null> | null;
	chainNames?: Array<Out_mybusinessbusinessinformation_ChainName | null> | null;
	name?: string | null;
	locationCount?: number | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_ChainName = {
	displayName?: string | null;
	languageCode?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_ChainUri = {
	uri?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_Date = {
	month?: number | null;
	year?: number | null;
	day?: number | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_Empty = {
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_FreeFormServiceItem = {
	category?: string | null;
	label?: Out_mybusinessbusinessinformation_Label | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_GoogleLocation = {
	requestAdminRightsUri?: string | null;
	name?: string | null;
	location?: Out_mybusinessbusinessinformation_Location | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_GoogleUpdatedLocation = {
	pendingMask?: string | null;
	diffMask?: string | null;
	location?: Out_mybusinessbusinessinformation_Location | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_Label = {
	languageCode?: string | null;
	description?: string | null;
	displayName?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_LatLng = {
	longitude?: number | null;
	latitude?: number | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_ListAttributeMetadataResponse = {
	nextPageToken?: string | null;
	attributeMetadata?: Array<Out_mybusinessbusinessinformation_AttributeMetadata | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_ListCategoriesResponse = {
	categories?: Array<Out_mybusinessbusinessinformation_Category | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_ListLocationsResponse = {
	nextPageToken?: string | null;
	locations?: Array<Out_mybusinessbusinessinformation_Location | null> | null;
	totalSize?: number | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_Location = {
	storefrontAddress?: Out_mybusinessbusinessinformation_PostalAddress | null;
	relationshipData?: Out_mybusinessbusinessinformation_RelationshipData | null;
	storeCode?: string | null;
	profile?: Out_mybusinessbusinessinformation_Profile | null;
	regularHours?: Out_mybusinessbusinessinformation_BusinessHours | null;
	title?: string | null;
	adWordsLocationExtensions?: Out_mybusinessbusinessinformation_AdWordsLocationExtensions | null;
	categories?: Out_mybusinessbusinessinformation_Categories | null;
	websiteUri?: string | null;
	openInfo?: Out_mybusinessbusinessinformation_OpenInfo | null;
	latlng?: Out_mybusinessbusinessinformation_LatLng | null;
	serviceArea?: Out_mybusinessbusinessinformation_ServiceAreaBusiness | null;
	phoneNumbers?: Out_mybusinessbusinessinformation_PhoneNumbers | null;
	specialHours?: Out_mybusinessbusinessinformation_SpecialHours | null;
	moreHours?: Array<Out_mybusinessbusinessinformation_MoreHours | null> | null;
	languageCode?: string | null;
	serviceItems?: Array<Out_mybusinessbusinessinformation_ServiceItem | null> | null;
	name?: string | null;
	metadata?: Out_mybusinessbusinessinformation_Metadata | null;
	labels?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_Metadata = {
	placeId?: string | null;
	mapsUri?: string | null;
	canHaveFoodMenus?: boolean | null;
	hasPendingEdits?: boolean | null;
	duplicateLocation?: string | null;
	hasVoiceOfMerchant?: boolean | null;
	isParticularlyPersonalPlace?: boolean | null;
	hasGoogleUpdated?: boolean | null;
	canOperateLocalPost?: boolean | null;
	canHaveBusinessCalls?: boolean | null;
	canModifyServiceList?: boolean | null;
	canOperateLodgingData?: boolean | null;
	newReviewUri?: string | null;
	canDelete?: boolean | null;
	canOperateHealthData?: boolean | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_Money = {
	nanos?: number | null;
	units?: string | null;
	currencyCode?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_MoreHours = {
	periods?: Array<Out_mybusinessbusinessinformation_TimePeriod | null> | null;
	hoursTypeId?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_MoreHoursType = {
	displayName?: string | null;
	localizedDisplayName?: string | null;
	hoursTypeId?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_OpenInfo = {
	status?: string | null;
	canReopen?: boolean | null;
	openingDate?: Out_mybusinessbusinessinformation_Date | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_PhoneNumbers = {
	primaryPhone?: string | null;
	additionalPhones?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_PlaceInfo = {
	placeName?: string | null;
	placeId?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_Places = {
	placeInfos?: Array<Out_mybusinessbusinessinformation_PlaceInfo | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_PostalAddress = {
	administrativeArea?: string | null;
	recipients?: Array<string | null> | null;
	postalCode?: string | null;
	sublocality?: string | null;
	languageCode?: string | null;
	organization?: string | null;
	revision?: number | null;
	locality?: string | null;
	sortingCode?: string | null;
	addressLines?: Array<string | null> | null;
	regionCode?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_Profile = {
	description?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_RelationshipData = {
	childrenLocations?: Array<Out_mybusinessbusinessinformation_RelevantLocation | null> | null;
	parentLocation?: Out_mybusinessbusinessinformation_RelevantLocation | null;
	parentChain?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_RelevantLocation = {
	relationType?: string | null;
	placeId?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_RepeatedEnumAttributeValue = {
	setValues?: Array<string | null> | null;
	unsetValues?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_SearchChainsResponse = {
	chains?: Array<Out_mybusinessbusinessinformation_Chain | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_SearchGoogleLocationsResponse = {
	googleLocations?: Array<Out_mybusinessbusinessinformation_GoogleLocation | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_ServiceAreaBusiness = {
	regionCode?: string | null;
	places?: Out_mybusinessbusinessinformation_Places | null;
	businessType?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_ServiceItem = {
	price?: Out_mybusinessbusinessinformation_Money | null;
	structuredServiceItem?: Out_mybusinessbusinessinformation_StructuredServiceItem | null;
	freeFormServiceItem?: Out_mybusinessbusinessinformation_FreeFormServiceItem | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_ServiceType = {
	serviceTypeId?: string | null;
	displayName?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_SpecialHourPeriod = {
	endDate?: Out_mybusinessbusinessinformation_Date | null;
	startDate?: Out_mybusinessbusinessinformation_Date | null;
	closeTime?: Out_mybusinessbusinessinformation_TimeOfDay | null;
	openTime?: Out_mybusinessbusinessinformation_TimeOfDay | null;
	closed?: boolean | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_SpecialHours = {
	specialHourPeriods?: Array<Out_mybusinessbusinessinformation_SpecialHourPeriod | null> | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_StructuredServiceItem = {
	serviceTypeId?: string | null;
	description?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_TimeOfDay = {
	seconds?: number | null;
	hours?: number | null;
	nanos?: number | null;
	minutes?: number | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_TimePeriod = {
	openDay?: string | null;
	closeTime?: Out_mybusinessbusinessinformation_TimeOfDay | null;
	openTime?: Out_mybusinessbusinessinformation_TimeOfDay | null;
	closeDay?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessbusinessinformation_UriAttributeValue = {
	uri?: string | null;
	[key: string]: unknown;
};
export type Out_mybusinessnotifications_NotificationSetting = {
	pubsubTopic?: string | null;
	notificationTypes?: Array<string | null> | null;
	name?: string | null;
	[key: string]: unknown;
};

export type GoogleBusinessProfileEndpointOutputs = {
	'accounts.admins.create': Out_mybusinessaccountmanagement_Admin | null;
	'accounts.admins.delete': Out_mybusinessaccountmanagement_Empty;
	'accounts.admins.list': Out_mybusinessaccountmanagement_ListAccountAdminsResponse | null;
	'accounts.admins.patch': Out_mybusinessaccountmanagement_Admin | null;
	'accounts.create': Out_mybusinessaccountmanagement_Account | null;
	'accounts.get': Out_mybusinessaccountmanagement_Account | null;
	'accounts.list': Out_mybusinessaccountmanagement_ListAccountsResponse | null;
	'accounts.patch': Out_mybusinessaccountmanagement_Account | null;
	'attributes.getGoogleUpdated': Out_mybusinessbusinessinformation_Attributes | null;
	'attributes.list': Out_mybusinessbusinessinformation_ListAttributeMetadataResponse | null;
	'categories.batchGet': Out_mybusinessbusinessinformation_BatchGetCategoriesResponse | null;
	'categories.list': Out_mybusinessbusinessinformation_ListCategoriesResponse | null;
	'chains.get': Out_mybusinessbusinessinformation_Chain | null;
	'chains.search': Out_mybusinessbusinessinformation_SearchChainsResponse | null;
	'googleLocations.search': Out_mybusinessbusinessinformation_SearchGoogleLocationsResponse | null;
	'invitations.accept': Out_mybusinessaccountmanagement_Empty;
	'invitations.decline': Out_mybusinessaccountmanagement_Empty;
	'invitations.list': Out_mybusinessaccountmanagement_ListInvitationsResponse | null;
	'locations.admins.create': Out_mybusinessaccountmanagement_Admin | null;
	'locations.admins.delete': Out_mybusinessaccountmanagement_Empty;
	'locations.admins.list': Out_mybusinessaccountmanagement_ListLocationAdminsResponse | null;
	'locations.admins.patch': Out_mybusinessaccountmanagement_Admin | null;
	'locations.create': Out_mybusinessbusinessinformation_Location | null;
	'locations.delete': Out_mybusinessbusinessinformation_Empty;
	'locations.get': Out_mybusinessbusinessinformation_Location | null;
	'locations.getAttributes': Out_mybusinessbusinessinformation_Attributes | null;
	'locations.getGoogleUpdated': Out_mybusinessbusinessinformation_GoogleUpdatedLocation | null;
	'locations.list': Out_mybusinessbusinessinformation_ListLocationsResponse | null;
	'locations.patch': Out_mybusinessbusinessinformation_Location | null;
	'locations.transfer': Out_mybusinessaccountmanagement_Empty;
	'locations.updateAttributes': Out_mybusinessbusinessinformation_Attributes | null;
	'notificationSettings.get': Out_mybusinessnotifications_NotificationSetting | null;
	'notificationSettings.update': Out_mybusinessnotifications_NotificationSetting | null;
};

export type OperationId = keyof GoogleBusinessProfileEndpointInputs;
export {
	inputSchemas as GoogleBusinessProfileEndpointInputSchemas,
	outputSchemas as GoogleBusinessProfileEndpointOutputSchemas,
} from './schemas';
