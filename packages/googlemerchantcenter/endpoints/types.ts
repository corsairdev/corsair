// Generated from Google Discovery documents.
export type In_accounts_v1_About = { uri: string };
export type In_accounts_v1_Account = {
	adultContent?: boolean;
	name?: string;
	accountName: string;
	timeZone: In_accounts_v1_TimeZone;
	languageCode: string;
};
export type In_accounts_v1_AccountAggregation = Record<string, never>;
export type In_accounts_v1_AccountManagement = Record<string, never>;
export type In_accounts_v1_AccountService = {
	externalAccountId?: string;
	productsManagement?: In_accounts_v1_ProductsManagement;
	campaignsManagement?: In_accounts_v1_CampaignsManagement;
	name?: string;
	accountManagement?: In_accounts_v1_AccountManagement;
	accountAggregation?: In_accounts_v1_AccountAggregation;
	comparisonShopping?: In_accounts_v1_ComparisonShopping;
	localListingManagement?: In_accounts_v1_LocalListingManagement;
};
export type In_accounts_v1_AddAccountService = {
	provider: string;
	productsManagement?: In_accounts_v1_ProductsManagement;
	externalAccountId?: string;
	accountManagement?: In_accounts_v1_AccountManagement;
	campaignsManagement?: In_accounts_v1_CampaignsManagement;
	accountAggregation?: In_accounts_v1_AccountAggregation;
	comparisonShopping?: In_accounts_v1_ComparisonShopping;
};
export type In_accounts_v1_AddUser = {
	userId: string;
	user?: In_accounts_v1_User;
	verificationMailSettings?: In_accounts_v1_VerificationMailSettings;
};
export type In_accounts_v1_Address = {
	streetAddress?: string;
	postalCode: string;
	regionCode: string;
	administrativeArea: string;
	city: string;
};
export type In_accounts_v1_AutomaticImageImprovements = {
	accountImageImprovementsSettings?: In_accounts_v1_ImageImprovementsAccountLevelSettings;
};
export type In_accounts_v1_AutomaticItemUpdates = {
	accountItemUpdatesSettings?: In_accounts_v1_ItemUpdatesAccountLevelSettings;
};
export type In_accounts_v1_AutomaticShippingImprovements = {
	allowShippingImprovements?: boolean;
};
export type In_accounts_v1_BusinessDayConfig = {
	businessDays: Array<
		| 'WEEKDAY_UNSPECIFIED'
		| 'MONDAY'
		| 'TUESDAY'
		| 'WEDNESDAY'
		| 'THURSDAY'
		| 'FRIDAY'
		| 'SATURDAY'
		| 'SUNDAY'
	>;
};
export type In_accounts_v1_CampaignsManagement = Record<string, never>;
export type In_accounts_v1_CarrierRate = {
	carrier: string;
	name: string;
	carrierService: string;
	originPostalCode: string;
	percentageAdjustment?: string;
	flatAdjustment?: In_accounts_v1_Price;
};
export type In_accounts_v1_ComparisonShopping = Record<string, never>;
export type In_accounts_v1_CreateRegionRequest = {
	regionId: string;
	parent: string;
	region: In_accounts_v1_Region;
};
export type In_accounts_v1_CustomerService = {
	email?: string;
	phone?: In_accounts_v1_PhoneNumber;
	uri?: string;
};
export type In_accounts_v1_CutoffConfig = {
	localCutoffTime?: In_accounts_v1_LocalCutoffTime;
	storeCloseOffsetHours?: string;
	noDeliveryPostCutoff?: boolean;
};
export type In_accounts_v1_CutoffTime = {
	minute: number;
	hour: number;
	timeZone: string;
};
export type In_accounts_v1_Date = {
	month?: number;
	day?: number;
	year?: number;
};
export type In_accounts_v1_DeleteRegionRequest = { name: string };
export type In_accounts_v1_DeliveryTime = {
	transitTimeTable?: In_accounts_v1_TransitTable;
	transitBusinessDayConfig?: In_accounts_v1_BusinessDayConfig;
	minTransitDays?: number;
	minHandlingDays?: number;
	warehouseBasedDeliveryTimes?: Array<In_accounts_v1_WarehouseBasedDeliveryTime>;
	cutoffTime?: In_accounts_v1_CutoffTime;
	handlingBusinessDayConfig?: In_accounts_v1_BusinessDayConfig;
	maxHandlingDays?: number;
	maxTransitDays?: number;
};
export type In_accounts_v1_Distance = {
	value?: string;
	unit?: 'UNIT_UNSPECIFIED' | 'MILES' | 'KILOMETERS';
};
export type In_accounts_v1_GeoTargetArea = {
	geotargetCriteriaIds: Array<string>;
};
export type In_accounts_v1_Headers = {
	numberOfItems: Array<string>;
	prices: Array<In_accounts_v1_Price>;
	weights: Array<In_accounts_v1_Weight>;
	locations: Array<In_accounts_v1_LocationIdSet>;
	postalCodeGroupNames: Array<string>;
};
export type In_accounts_v1_IdentityAttribute = {
	identityDeclaration:
		| 'IDENTITY_DECLARATION_UNSPECIFIED'
		| 'SELF_IDENTIFIES_AS'
		| 'DOES_NOT_SELF_IDENTIFY_AS';
};
export type In_accounts_v1_ImageImprovementsAccountLevelSettings = {
	allowAutomaticImageImprovements?: boolean;
};
export type In_accounts_v1_InStock = { uri?: string };
export type In_accounts_v1_InventoryVerification = {
	contact: string;
	contactEmail: string;
};
export type In_accounts_v1_ItemUpdatesAccountLevelSettings = {
	allowStrictAvailabilityUpdates?: boolean;
	allowAvailabilityUpdates?: boolean;
	allowConditionUpdates?: boolean;
	allowPriceUpdates?: boolean;
};
export type In_accounts_v1_LatLng = { latitude?: number; longitude?: number };
export type In_accounts_v1_LocalCutoffTime = { hour?: string; minute?: string };
export type In_accounts_v1_LocalListingManagement = Record<string, never>;
export type In_accounts_v1_LocationIdSet = { locationIds: Array<string> };
export type In_accounts_v1_LoyaltyProgram = {
	loyaltyProgramTiers?: Array<In_accounts_v1_LoyaltyProgramTiers>;
	programLabel?: string;
};
export type In_accounts_v1_LoyaltyProgramTiers = { tierLabel?: string };
export type In_accounts_v1_MinimumOrderValueTable = {
	storeCodeSetWithMovs: Array<In_accounts_v1_StoreCodeSetWithMov>;
};
export type In_accounts_v1_OnDisplayToOrder = { uri: string };
export type In_accounts_v1_PhoneNumber = {
	e164Number?: string;
	extension?: string;
	shortCode?: In_accounts_v1_ShortCode;
};
export type In_accounts_v1_Pickup = { uri: string };
export type In_accounts_v1_Policy = {
	type?:
		| 'TYPE_UNSPECIFIED'
		| 'NUMBER_OF_DAYS_AFTER_DELIVERY'
		| 'NO_RETURNS'
		| 'LIFETIME_RETURNS';
	days?: string;
};
export type In_accounts_v1_PostalAddress = {
	postalCode?: string;
	recipients?: Array<string>;
	revision?: number;
	organization?: string;
	administrativeArea?: string;
	addressLines?: Array<string>;
	regionCode: string;
	sublocality?: string;
	locality?: string;
	languageCode?: string;
	sortingCode?: string;
};
export type In_accounts_v1_PostalCodeArea = {
	regionCode: string;
	postalCodes: Array<In_accounts_v1_PostalCodeRange>;
};
export type In_accounts_v1_PostalCodeRange = { end?: string; begin: string };
export type In_accounts_v1_Price = {
	currencyCode?: string;
	amountMicros?: string;
};
export type In_accounts_v1_ProductsManagement = Record<string, never>;
export type In_accounts_v1_RadiusArea = {
	regionCode: string;
	radius: number;
	radiusUnits?: 'RADIUS_UNITS_UNSPECIFIED' | 'MILES' | 'KILOMETERS';
	latLng: In_accounts_v1_LatLng;
};
export type In_accounts_v1_RateGroup = {
	singleValue?: In_accounts_v1_Value;
	carrierRates?: Array<In_accounts_v1_CarrierRate>;
	applicableShippingLabels: Array<string>;
	subtables?: Array<In_accounts_v1_Table>;
	name?: string;
	mainTable?: In_accounts_v1_Table;
};
export type In_accounts_v1_Region = {
	radiusArea?: In_accounts_v1_RadiusArea;
	postalCodeArea?: In_accounts_v1_PostalCodeArea;
	displayName?: string;
	name?: string;
	geotargetArea?: In_accounts_v1_GeoTargetArea;
};
export type In_accounts_v1_RestockingFee = {
	microPercent?: number;
	fixedFee?: In_accounts_v1_Price;
};
export type In_accounts_v1_ReturnShippingFee = {
	fixedFee?: In_accounts_v1_Price;
	type: 'TYPE_UNSPECIFIED' | 'FIXED' | 'CUSTOMER_PAYING_ACTUAL_FEE';
};
export type In_accounts_v1_Row = { cells: Array<In_accounts_v1_Value> };
export type In_accounts_v1_SeasonalOverride = {
	endDate: In_accounts_v1_Date;
	returnDays?: number;
	returnUntilDate?: In_accounts_v1_Date;
	label: string;
	startDate: In_accounts_v1_Date;
};
export type In_accounts_v1_Service = {
	deliveryCountries: Array<string>;
	serviceName: string;
	storeConfig?: In_accounts_v1_StoreConfig;
	active: boolean;
	deliveryTime: In_accounts_v1_DeliveryTime;
	minimumOrderValueTable?: In_accounts_v1_MinimumOrderValueTable;
	minimumOrderValue?: In_accounts_v1_Price;
	currencyCode: string;
	shipmentType?:
		| 'SHIPMENT_TYPE_UNSPECIFIED'
		| 'DELIVERY'
		| 'LOCAL_DELIVERY'
		| 'COLLECTION_POINT';
	rateGroups?: Array<In_accounts_v1_RateGroup>;
	loyaltyPrograms?: Array<In_accounts_v1_LoyaltyProgram>;
};
export type In_accounts_v1_SetAliasForRelationship = {
	accountIdAlias: string;
	provider: string;
};
export type In_accounts_v1_ShortCode = { number: string; regionCode: string };
export type In_accounts_v1_StoreCodeSetWithMov = {
	value?: In_accounts_v1_Price;
	storeCodes?: Array<string>;
};
export type In_accounts_v1_StoreConfig = {
	storeCodes?: Array<string>;
	cutoffConfig?: In_accounts_v1_CutoffConfig;
	serviceRadius?: In_accounts_v1_Distance;
	storeServiceType?:
		| 'STORE_SERVICE_TYPE_UNSPECIFIED'
		| 'ALL_STORES'
		| 'SELECTED_STORES';
};
export type In_accounts_v1_Table = {
	columnHeaders?: In_accounts_v1_Headers;
	rowHeaders: In_accounts_v1_Headers;
	name?: string;
	rows: Array<In_accounts_v1_Row>;
};
export type In_accounts_v1_TimeZone = { version?: string; id?: string };
export type In_accounts_v1_TransitTable = {
	transitTimeLabels: Array<string>;
	rows: Array<In_accounts_v1_TransitTimeRow>;
	postalCodeGroupNames: Array<string>;
};
export type In_accounts_v1_TransitTimeRow = {
	values: Array<In_accounts_v1_TransitTimeValue>;
};
export type In_accounts_v1_TransitTimeValue = {
	minTransitDays?: number;
	maxTransitDays?: number;
};
export type In_accounts_v1_UpdateRegionRequest = {
	updateMask?: string;
	region: In_accounts_v1_Region;
};
export type In_accounts_v1_UriSettings = {
	cartUriTemplate?: string;
	checkoutUriTemplate?: string;
};
export type In_accounts_v1_User = {
	name?: string;
	accessRights: Array<
		| 'ACCESS_RIGHT_UNSPECIFIED'
		| 'STANDARD'
		| 'READ_ONLY'
		| 'ADMIN'
		| 'PERFORMANCE_REPORTING'
		| 'API_DEVELOPER'
	>;
};
export type In_accounts_v1_Value = {
	subtable?: string;
	noShipping?: boolean;
	pricePercentage?: string;
	carrierRate?: string;
	flatRate?: In_accounts_v1_Price;
};
export type In_accounts_v1_VerificationMailSettings = {
	verificationMailMode?:
		| 'VERIFICATION_MAIL_MODE_UNSPECIFIED'
		| 'SEND_VERIFICATION_MAIL'
		| 'SUPPRESS_VERIFICATION_MAIL';
};
export type In_accounts_v1_Warehouse = {
	name: string;
	shippingAddress: In_accounts_v1_Address;
	businessDayConfig?: In_accounts_v1_BusinessDayConfig;
	cutoffTime: In_accounts_v1_WarehouseCutoffTime;
	handlingDays: string;
};
export type In_accounts_v1_WarehouseBasedDeliveryTime = {
	warehouse: string;
	carrier: string;
	carrierService: string;
};
export type In_accounts_v1_WarehouseCutoffTime = {
	minute: number;
	hour: number;
};
export type In_accounts_v1_Weight = {
	amountMicros: string;
	unit: 'WEIGHT_UNIT_UNSPECIFIED' | 'POUND' | 'KILOGRAM';
};
export type In_conversions_v1_AttributionSettings = {
	attributionLookbackWindowDays: number;
	attributionModel:
		| 'ATTRIBUTION_MODEL_UNSPECIFIED'
		| 'CROSS_CHANNEL_LAST_CLICK'
		| 'ADS_PREFERRED_LAST_CLICK'
		| 'CROSS_CHANNEL_DATA_DRIVEN'
		| 'CROSS_CHANNEL_FIRST_CLICK'
		| 'CROSS_CHANNEL_LINEAR'
		| 'CROSS_CHANNEL_POSITION_BASED'
		| 'CROSS_CHANNEL_TIME_DECAY';
	conversionType?: Array<In_conversions_v1_ConversionType>;
};
export type In_conversions_v1_ConversionType = Record<string, never>;
export type In_conversions_v1_GoogleAnalyticsLink = { propertyId: string };
export type In_conversions_v1_MerchantCenterDestination = {
	displayName: string;
	currencyCode: string;
	attributionSettings: In_conversions_v1_AttributionSettings;
};
export type In_datasources_v1_DataSourceReference = {
	primaryDataSourceName?: string;
	self?: boolean;
	supplementalDataSourceName?: string;
};
export type In_datasources_v1_DefaultRule = {
	takeFromDataSources: Array<In_datasources_v1_DataSourceReference>;
};
export type In_datasources_v1_Destination = {
	destination?:
		| 'DESTINATION_ENUM_UNSPECIFIED'
		| 'SHOPPING_ADS'
		| 'DISPLAY_ADS'
		| 'LOCAL_INVENTORY_ADS'
		| 'FREE_LISTINGS'
		| 'FREE_LOCAL_LISTINGS'
		| 'YOUTUBE_SHOPPING'
		| 'YOUTUBE_SHOPPING_CHECKOUT'
		| 'YOUTUBE_AFFILIATE'
		| 'FREE_VEHICLE_LISTINGS'
		| 'VEHICLE_ADS'
		| 'CLOUD_RETAIL'
		| 'LOCAL_CLOUD_RETAIL'
		| 'RENTAL_ADS';
	state?: 'STATE_UNSPECIFIED' | 'ENABLED' | 'DISABLED';
};
export type In_datasources_v1_FetchSettings = {
	dayOfMonth?: number;
	enabled?: boolean;
	fetchUri?: string;
	dayOfWeek?:
		| 'DAY_OF_WEEK_UNSPECIFIED'
		| 'MONDAY'
		| 'TUESDAY'
		| 'WEDNESDAY'
		| 'THURSDAY'
		| 'FRIDAY'
		| 'SATURDAY'
		| 'SUNDAY';
	frequency:
		| 'FREQUENCY_UNSPECIFIED'
		| 'FREQUENCY_DAILY'
		| 'FREQUENCY_WEEKLY'
		| 'FREQUENCY_MONTHLY';
	timeZone?: string;
	password?: string;
	timeOfDay?: In_datasources_v1_TimeOfDay;
	username?: string;
};
export type In_datasources_v1_FileInput = {
	fetchSettings?: In_datasources_v1_FetchSettings;
	fileName?: string;
};
export type In_datasources_v1_LocalInventoryDataSource = {
	feedLabel: string;
	contentLanguage: string;
};
export type In_datasources_v1_MerchantReviewDataSource = Record<string, never>;
export type In_datasources_v1_PrimaryProductDataSource = {
	feedLabel?: string;
	defaultRule?: In_datasources_v1_DefaultRule;
	contentLanguage?: string;
	legacyLocal?: boolean;
	destinations?: Array<In_datasources_v1_Destination>;
	countries?: Array<string>;
};
export type In_datasources_v1_ProductReviewDataSource = Record<string, never>;
export type In_datasources_v1_PromotionDataSource = {
	targetCountry: string;
	contentLanguage: string;
};
export type In_datasources_v1_RegionalInventoryDataSource = {
	feedLabel: string;
	contentLanguage: string;
};
export type In_datasources_v1_SupplementalProductDataSource = {
	contentLanguage?: string;
	feedLabel?: string;
};
export type In_datasources_v1_TimeOfDay = {
	nanos?: number;
	minutes?: number;
	seconds?: number;
	hours?: number;
};
export type In_inventories_v1_CustomAttribute = {
	groupValues?: Array<In_inventories_v1_CustomAttribute>;
	value?: string;
	name?: string;
};
export type In_inventories_v1_Interval = {
	startTime?: string;
	endTime?: string;
};
export type In_inventories_v1_InventoryLoyaltyProgram = {
	shippingLabel?: string;
	memberPriceEffectiveInterval?: In_inventories_v1_Interval;
	tierLabel?: string;
	cashbackForFutureUse?: In_inventories_v1_Price;
	loyaltyPoints?: string;
	price?: In_inventories_v1_Price;
	programLabel?: string;
};
export type In_inventories_v1_LocalInventoryAttributes = {
	salePriceEffectiveDate?: In_inventories_v1_Interval;
	localShippingLabel?: string;
	price?: In_inventories_v1_Price;
	loyaltyPrograms?: Array<In_inventories_v1_InventoryLoyaltyProgram>;
	instoreProductLocation?: string;
	availability?:
		| 'LOCAL_INVENTORY_AVAILABILITY_UNSPECIFIED'
		| 'IN_STOCK'
		| 'LIMITED_AVAILABILITY'
		| 'ON_DISPLAY_TO_ORDER'
		| 'OUT_OF_STOCK';
	customAttributes?: Array<In_inventories_v1_CustomAttribute>;
	quantity?: string;
	pickupMethod?:
		| 'PICKUP_METHOD_UNSPECIFIED'
		| 'BUY'
		| 'RESERVE'
		| 'SHIP_TO_STORE'
		| 'NOT_SUPPORTED';
	pickupSla?:
		| 'PICKUP_SLA_UNSPECIFIED'
		| 'SAME_DAY'
		| 'NEXT_DAY'
		| 'TWO_DAY'
		| 'THREE_DAY'
		| 'FOUR_DAY'
		| 'FIVE_DAY'
		| 'SIX_DAY'
		| 'SEVEN_DAY'
		| 'MULTI_WEEK';
	salePrice?: In_inventories_v1_Price;
};
export type In_inventories_v1_Price = {
	currencyCode?: string;
	amountMicros?: string;
};
export type In_inventories_v1_RegionalInventoryAttributes = {
	price?: In_inventories_v1_Price;
	salePrice?: In_inventories_v1_Price;
	salePriceEffectiveDate?: In_inventories_v1_Interval;
	loyaltyPrograms?: Array<In_inventories_v1_InventoryLoyaltyProgram>;
	availability?:
		| 'REGIONAL_INVENTORY_AVAILABILITY_UNSPECIFIED'
		| 'IN_STOCK'
		| 'OUT_OF_STOCK';
};
export type In_issueresolution_v1_ActionInput = {
	actionFlowId: string;
	inputValues: Array<In_issueresolution_v1_InputValue>;
};
export type In_issueresolution_v1_CheckboxInputValue = { value: boolean };
export type In_issueresolution_v1_ChoiceInputValue = {
	choiceInputOptionId: string;
};
export type In_issueresolution_v1_InputValue = {
	checkboxInputValue?: In_issueresolution_v1_CheckboxInputValue;
	inputFieldId: string;
	textInputValue?: In_issueresolution_v1_TextInputValue;
	choiceInputValue?: In_issueresolution_v1_ChoiceInputValue;
};
export type In_issueresolution_v1_TextInputValue = { value: string };
export type In_loyaltycustomers_v1_AddressInfo = {
	familyName?: string;
	city?: string;
	regionCode?: string;
	state?: string;
	givenName?: string;
	postalCode?: string;
};
export type In_loyaltycustomers_v1_LoyaltyCustomer = {
	userIdentifier: In_loyaltycustomers_v1_UserIdentifier;
	loyaltyTier:
		| 'LOYALTY_TIER_UNSPECIFIED'
		| 'TIER1'
		| 'TIER2'
		| 'TIER3'
		| 'TIER4'
		| 'TIER5'
		| 'TIER6'
		| 'TIER7'
		| 'NON_MEMBER';
	pointBalance?: string;
};
export type In_loyaltycustomers_v1_UserIdentifier = {
	emailAddress?: string;
	address?: In_loyaltycustomers_v1_AddressInfo;
	phoneNumber?: string;
};
export type In_ordertracking_v1_DateTime = {
	day?: number;
	minutes?: number;
	hours?: number;
	nanos?: number;
	timeZone?: In_ordertracking_v1_TimeZone;
	year?: number;
	utcOffset?: string;
	month?: number;
	seconds?: number;
};
export type In_ordertracking_v1_LineItemDetails = {
	gtins?: Array<string>;
	productTitle?: string;
	mpn?: string;
	productId: string;
	quantity: string;
	brand?: string;
	lineItemId: string;
};
export type In_ordertracking_v1_Price = {
	currencyCode?: string;
	amountMicros?: string;
};
export type In_ordertracking_v1_ShipmentLineItemMapping = {
	lineItemId: string;
	shipmentId: string;
	quantity: string;
};
export type In_ordertracking_v1_ShippingInfo = {
	shippingStatus: 'SHIPPING_STATE_UNSPECIFIED' | 'SHIPPED' | 'DELIVERED';
	latestDeliveryPromiseTime?: In_ordertracking_v1_DateTime;
	originPostalCode: string;
	carrier?: string;
	shippedTime?: In_ordertracking_v1_DateTime;
	actualDeliveryTime?: In_ordertracking_v1_DateTime;
	shipmentId: string;
	trackingId?: string;
	originRegionCode: string;
	earliestDeliveryPromiseTime?: In_ordertracking_v1_DateTime;
	carrierService?: string;
};
export type In_ordertracking_v1_TimeZone = { id?: string; version?: string };
export type In_products_v1_CarrierShipping = {
	postalCode?: string;
	fixedMaxTransitTime?: string;
	flatPrice?: In_products_v1_Price;
	region?: string;
	carrierPrice?:
		| 'CARRIER_PRICE_OPTION_UNSPECIFIED'
		| 'AUSTRALIA_POST_REGULAR'
		| 'AUSTRALIA_POST_EXPRESS'
		| 'AUSTRALIA_POST_REGULAR_S'
		| 'AUSTRALIA_POST_REGULAR_M'
		| 'AUSTRALIA_POST_REGULAR_L'
		| 'AUSTRALIA_POST_REGULAR_XL'
		| 'AUSTRALIA_POST_EXPRESS_S'
		| 'AUSTRALIA_POST_EXPRESS_M'
		| 'AUSTRALIA_POST_EXPRESS_L'
		| 'AUSTRALIA_POST_EXPRESS_XL'
		| 'TNT_ROAD_EXPRESS'
		| 'TNT_OVERNIGHT_EXPRESS'
		| 'TOLL_ROAD_DELIVERY'
		| 'TOLL_OVERNIGHT_PRIORITY'
		| 'DHL_PAKET'
		| 'DHL_PACKCHEN'
		| 'DPD_EXPRESS_12'
		| 'DPD_EXPRESS'
		| 'DPD_CLASSIC_PARCEL'
		| 'HERMES_PACKCHEN'
		| 'HERMES_PAKETKLASSE_S'
		| 'HERMES_PAKETKLASSE_M'
		| 'HERMES_PAKETKLASSE_L'
		| 'UPS_EXPRESS'
		| 'UPS_EXPRESS_SAVER'
		| 'UPS_EXPRESS_STANDARD'
		| 'DHL_EXPRESS'
		| 'DHL_EXPRESS_12'
		| 'DPD_NEXT_DAY'
		| 'DPD_STANDARD_NEXT_DAY'
		| 'DPD_STANDARD_TWO_DAY'
		| 'RMG_1ST_CLASS_SMALL'
		| 'RMG_1ST_CLASS_MEDIUM'
		| 'RMG_2ND_CLASS_SMALL'
		| 'RMG_2ND_CLASS_MEDIUM'
		| 'TNT_EXPRESS'
		| 'TNT_EXPRESS_10'
		| 'TNT_EXPRESS_12'
		| 'YODEL_B2C_48HR'
		| 'YODEL_B2C_72HR'
		| 'YODEL_B2C_PACKET'
		| 'FEDEX_GROUND'
		| 'FEDEX_HOME_DELIVERY'
		| 'FEDEX_EXPRESS_SAVER'
		| 'FEDEX_FIRST_OVERNIGHT'
		| 'FEDEX_PRIORITY_OVERNIGHT'
		| 'FEDEX_STANDARD_OVERNIGHT'
		| 'FEDEX_2DAY'
		| 'UPS_STANDARD'
		| 'UPS_2ND_DAY_AIR'
		| 'UPS_2ND_DAY_AM'
		| 'UPS_3_DAY_SELECT'
		| 'UPS_GROUND'
		| 'UPS_NEXT_DAY_AIR'
		| 'UPS_NEXT_DAY_AIR_EARLY_AM'
		| 'UPS_NEXT_DAY_AIR_SAVER'
		| 'USPS_PRIORITY_MAIL_EXPRESS'
		| 'USPS_MEDIA_MAIL'
		| 'USPS_GROUND_ADVANTAGE_RETAIL'
		| 'USPS_PRIORITY_MAIL'
		| 'USPS_GROUND_ADVANTAGE_COMMERCIAL';
	maxHandlingTime?: string;
	country?: string;
	carrierPricePercentageAdjustment?: number;
	fixedMinTransitTime?: string;
	carrierTransitTime?:
		| 'CARRIER_TRANSIT_TIME_OPTION_UNSPECIFIED'
		| 'DHL_PAKET'
		| 'DHL_PACKCHEN'
		| 'DHL_EXPRESSEASY'
		| 'DPD_EXPRESS'
		| 'DPD_CLASSIC_PARCEL'
		| 'HERMES_HAUSTUR'
		| 'HERMES_PAKETSHOP'
		| 'GLS_BUSINESS'
		| 'GLS_EXPRESS'
		| 'GLS_PRIVATE'
		| 'COLISSIMO_DOMICILE'
		| 'DHL_EXPRESS_12AM'
		| 'DHL_EXPRESS_9AM'
		| 'GEODIS_EXPRESS'
		| 'GEODIS_PACK_30'
		| 'GEODIS_SAME_DAY'
		| 'GEODIS_TOP_24'
		| 'TNT_ESSENTIEL_24H'
		| 'TNT_ESSENTIEL_FLEXIBILITE'
		| 'FEDEX_GROUND'
		| 'FEDEX_HOME_DELIVERY'
		| 'FEDEX_EXPRESS_SAVER'
		| 'FEDEX_FIRST_OVERNIGHT'
		| 'FEDEX_PRIORITY_OVERNIGHT'
		| 'FEDEX_STANDARD_OVERNIGHT'
		| 'FEDEX_2DAY'
		| 'UPS_2ND_DAY_AIR'
		| 'UPS_2ND_DAY_AM'
		| 'UPS_3_DAY_SELECT'
		| 'UPS_GROUND'
		| 'UPS_NEXT_DAY_AIR'
		| 'UPS_NEXT_DAY_AIR_EARLY_AM'
		| 'UPS_NEXT_DAY_AIR_SAVER'
		| 'USPS_PRIORITY_MAIL_EXPRESS'
		| 'USPS_MEDIA_MAIL'
		| 'USPS_GROUND_ADVANTAGE_RETAIL'
		| 'USPS_PRIORITY_MAIL'
		| 'USPS_GROUND_ADVANTAGE_COMMERCIAL'
		| 'USPS_FIRST_CLASS_MAIL';
	carrierPriceFlatAdjustment?: In_products_v1_Price;
	minHandlingTime?: string;
	originPostalCode?: string;
};
export type In_products_v1_CloudExportAdditionalProperties = {
	textValue?: Array<string>;
	boolValue?: boolean;
	minValue?: number;
	floatValue?: Array<number>;
	propertyName?: string;
	maxValue?: number;
	unitCode?: string;
	intValue?: Array<string>;
};
export type In_products_v1_Co2Emissions = {
	value?: string;
	unit?: 'UNIT_UNSPECIFIED' | 'GPERKM';
};
export type In_products_v1_CustomAttribute = {
	name?: string;
	value?: string;
	groupValues?: Array<In_products_v1_CustomAttribute>;
};
export type In_products_v1_DisplayAddress = {
	streetName?: string;
	streetNumber?: string;
	region?: string;
	postalCode?: string;
	city?: string;
};
export type In_products_v1_EnergyConsumption = {
	value?: number;
	unit?: 'UNIT_UNSPECIFIED' | 'KWHPER100KM';
};
export type In_products_v1_FreeShippingThreshold = {
	priceThreshold?: In_products_v1_Price;
	country?: string;
};
export type In_products_v1_FuelConsumption = {
	unit?: 'UNIT_UNSPECIFIED' | 'LPER100KM' | 'KGPER100KM';
	value?: number;
};
export type In_products_v1_HandlingCutoffTime = {
	country?: string;
	cutoffTimezone?: string;
	disableDeliveryAfterCutoff?: boolean;
	cutoffTime?: string;
};
export type In_products_v1_Interval = { startTime?: string; endTime?: string };
export type In_products_v1_LeaseTerm = {
	type?: 'LEASE_TERM_TYPE_UNSPECIFIED' | 'FIXED_TERM';
	durationUnit?: 'DURATION_UNIT_UNSPECIFIED' | 'MONTHS' | 'WEEKS';
	durationValue?: string;
};
export type In_products_v1_LoyaltyPoints = {
	name?: string;
	ratio?: number;
	pointsValue?: string;
};
export type In_products_v1_LoyaltyProgram = {
	shippingLabel?: string;
	memberPriceEffectiveDate?: In_products_v1_Interval;
	tierLabel?: string;
	cashbackForFutureUse?: In_products_v1_Price;
	price?: In_products_v1_Price;
	programLabel?: string;
	loyaltyPoints?: string;
};
export type In_products_v1_Mileage = {
	value?: string;
	unit?: 'UNIT_UNSPECIFIED' | 'MILES' | 'KM';
};
export type In_products_v1_PetPolicy = {
	petsAllowed?: boolean;
	petTypes?: Array<
		'PET_TYPE_UNSPECIFIED' | 'CATS' | 'LARGE_DOGS' | 'SMALL_DOGS'
	>;
};
export type In_products_v1_PickupCost = {
	flatRate: In_products_v1_Price;
	freeThreshold?: In_products_v1_Price;
};
export type In_products_v1_Price = {
	currencyCode?: string;
	amountMicros?: string;
};
export type In_products_v1_ProductAttributes = {
	productTypes?: Array<string>;
	isBundle?: boolean;
	customLabel1?: string;
	displayAdsSimilarIds?: Array<string>;
	salePriceEffectiveDate?: In_products_v1_Interval;
	size?: string;
	brand?: string;
	lifestyleImageLinks?: Array<string>;
	specialtyHousingType?:
		| 'SPECIALTY_HOUSING_TYPE_UNSPECIFIED'
		| 'CORPORATE'
		| 'LOW_INCOME'
		| 'MILITARY'
		| 'SENIOR'
		| 'SHORT_TERM'
		| 'STUDENT';
	productWeight?: In_products_v1_ProductWeight;
	warranty?: In_products_v1_Warranty;
	relatedProducts?: Array<In_products_v1_RelatedProduct>;
	sellOnGoogleQuantity?: string;
	expirationDate?: string;
	fuelConsumption?: In_products_v1_FuelConsumption;
	energyEfficiencyClass?:
		| 'ENERGY_EFFICIENCY_CLASS_UNSPECIFIED'
		| 'APPP'
		| 'APP'
		| 'AP'
		| 'A'
		| 'B'
		| 'C'
		| 'D'
		| 'E'
		| 'F'
		| 'G';
	productWidth?: In_products_v1_ProductDimension;
	availabilityDate?: string;
	returnPolicyLabel?: string;
	vehicleMandatoryInspectionIncluded?: boolean;
	productLength?: In_products_v1_ProductDimension;
	imageLink?: string;
	propertyType?:
		| 'PROPERTY_TYPE_UNSPECIFIED'
		| 'APARTMENT'
		| 'CONDO'
		| 'LOFT'
		| 'MULTI_FAMILY_HOME'
		| 'PENTHOUSE'
		| 'ROOM'
		| 'SINGLE_FAMILY_HOME'
		| 'STUDIO'
		| 'TOWNHOUSE';
	maximumRetailPrice?: In_products_v1_Price;
	pickupCost?: In_products_v1_PickupCost;
	amenityFeature?: Array<
		| 'AMENITY_FEATURE_UNSPECIFIED'
		| 'BALCONY'
		| 'BASEMENT'
		| 'BASKETBALL_COURT'
		| 'BIKE_STORAGE'
		| 'CENTRAL_AC'
		| 'DISHWASHER'
		| 'DOG_PARK'
		| 'ELEVATOR'
		| 'EV_CHARGING'
		| 'FENCED_LOT'
		| 'FIREPLACE'
		| 'FITNESS_CENTER'
		| 'FORCED_AIR_HEATING'
		| 'FULLY_FURNISHED'
		| 'GARAGE'
		| 'GATED_COMMUNITY'
		| 'HARDWOOD_FLOORS'
		| 'HIGH_SPEED_INTERNET'
		| 'INTERCOM'
		| 'IN_UNIT_WASHER_DRYER'
		| 'KITCHEN'
		| 'LARGE_CLOSETS'
		| 'MULTISPORT_COURT'
		| 'ONSITE_LAUNDRY'
		| 'OUTDOOR_LOUNGE'
		| 'PARKING'
		| 'PATIO'
		| 'PICKLEBALL_COURT'
		| 'POOL'
		| 'REFRIGERATOR'
		| 'SOCCER_FIELD'
		| 'TENNIS_COURT'
		| 'WALK_IN_CLOSETS'
		| 'WHEELCHAIR_ACCESS'
	>;
	pattern?: string;
	minEnergyEfficiencyClass?:
		| 'ENERGY_EFFICIENCY_CLASS_UNSPECIFIED'
		| 'APPP'
		| 'APP'
		| 'AP'
		| 'A'
		| 'B'
		| 'C'
		| 'D'
		| 'E'
		| 'F'
		| 'G';
	productFee?: Array<In_products_v1_ProductFee>;
	utilitiesIncluded?: Array<
		| 'UTILITIES_INCLUDED_UNSPECIFIED'
		| 'ELECTRICITY'
		| 'GAS'
		| 'INTERNET'
		| 'TRASH'
		| 'WATER'
	>;
	neighborhood?: string;
	price?: In_products_v1_Price;
	mobileLinkTemplate?: string;
	availability?:
		| 'AVAILABILITY_UNSPECIFIED'
		| 'IN_STOCK'
		| 'OUT_OF_STOCK'
		| 'PREORDER'
		| 'LIMITED_AVAILABILITY'
		| 'BACKORDER';
	customLabel2?: string;
	pickupSla?:
		| 'PICKUP_SLA_UNSPECIFIED'
		| 'SAME_DAY'
		| 'NEXT_DAY'
		| 'TWO_DAY'
		| 'THREE_DAY'
		| 'FOUR_DAY'
		| 'FIVE_DAY'
		| 'SIX_DAY'
		| 'MULTI_WEEK';
	pause?: 'PAUSE_UNSPECIFIED' | 'ADS' | 'ALL';
	productHeight?: In_products_v1_ProductDimension;
	description?: string;
	promotionIds?: Array<string>;
	numberOfBedrooms?: number;
	emissionsStandard?:
		| 'EMISSIONS_STANDARD_UNSPECIFIED'
		| 'ZERO_EMISSIONS'
		| 'EURO1'
		| 'EURO2'
		| 'EURO3'
		| 'EURO4'
		| 'EURO5'
		| 'EURO5B'
		| 'EURO6'
		| 'EURO6C'
		| 'EURO6D'
		| 'EURO6D_TEMP'
		| 'EURO6E';
	displayAdsId?: string;
	shippingLength?: In_products_v1_ShippingDimension;
	mobileLink?: string;
	dateFirstRegistered?: string;
	vehicleAllInPrice?: In_products_v1_Price;
	shipping?: Array<In_products_v1_Shipping>;
	questionsAndAnswers?: Array<In_products_v1_QuestionAndAnswer>;
	shippingTransitBusinessDays?: Array<In_products_v1_ShippingBusinessDaysConfig>;
	itemGroupId?: string;
	freeShippingThreshold?: Array<In_products_v1_FreeShippingThreshold>;
	additionalImageLinks?: Array<string>;
	shippingLabel?: string;
	customLabel4?: string;
	numberOfBathrooms?: number;
	disclosureDate?: string;
	sustainabilityIncentives?: Array<In_products_v1_ProductSustainabilityIncentive>;
	autoPricingMinPrice?: In_products_v1_Price;
	excludedDestinations?: Array<
		| 'DESTINATION_ENUM_UNSPECIFIED'
		| 'SHOPPING_ADS'
		| 'DISPLAY_ADS'
		| 'LOCAL_INVENTORY_ADS'
		| 'FREE_LISTINGS'
		| 'FREE_LOCAL_LISTINGS'
		| 'YOUTUBE_SHOPPING'
		| 'YOUTUBE_SHOPPING_CHECKOUT'
		| 'YOUTUBE_AFFILIATE'
		| 'FREE_VEHICLE_LISTINGS'
		| 'VEHICLE_ADS'
		| 'CLOUD_RETAIL'
		| 'LOCAL_CLOUD_RETAIL'
		| 'RENTAL_ADS'
	>;
	minHandlingTime?: string;
	adsLabels?: Array<string>;
	installment?: In_products_v1_ProductInstallment;
	productHighlights?: Array<string>;
	petPolicy?: In_products_v1_PetPolicy;
	shippingHandlingBusinessDays?: Array<In_products_v1_ShippingBusinessDaysConfig>;
	mileage?: In_products_v1_Mileage;
	mpn?: string;
	externalSellerId?: string;
	productDetails?: Array<In_products_v1_ProductDetail>;
	trim?: string;
	unitArea?: In_products_v1_UnitArea;
	engine?:
		| 'ENGINE_TYPE_UNSPECIFIED'
		| 'GASOLINE'
		| 'DIESEL'
		| 'ELECTRIC'
		| 'HYBRID'
		| 'PLUG_IN_HYBRID'
		| 'NATURAL_GAS'
		| 'LPG'
		| 'METHANE'
		| 'OTHER';
	bodyStyle?:
		| 'VEHICLE_BODY_STYLE_UNSPECIFIED'
		| 'ATV_SPORT'
		| 'ATV_TOURING'
		| 'ATV_UTILITY'
		| 'ATV_YOUTH'
		| 'CITY_CAR'
		| 'CLASS_A_MOTORHOME'
		| 'CLASS_B_MOTORHOME'
		| 'CLASS_C_MOTORHOME'
		| 'COMPACT_SUV'
		| 'CONVERTIBLE'
		| 'COUPE'
		| 'CROSSOVER'
		| 'FIFTH_WHEEL'
		| 'FULL_SIZE_VAN'
		| 'HATCHBACK'
		| 'LIMOUSINE'
		| 'MINIVAN'
		| 'NOTCHBACK'
		| 'POP_UP_CAMPER'
		| 'SEDAN'
		| 'SIDE_BY_SIDE'
		| 'STATION_WAGON'
		| 'SUV'
		| 'TRAVEL_TRAILER'
		| 'TRUCK'
		| 'TRUCK_CAMPER'
		| 'UTE'
		| 'UTV_RECREATIONAL_UTILITY'
		| 'UTV_SPORT'
		| 'UTV_UTILITY'
		| 'UTV_YOUTH';
	subscriptionCost?: In_products_v1_SubscriptionCost;
	electricRange?: In_products_v1_Mileage;
	adsGrouping?: string;
	googleProductCategory?: string;
	vehicleMsrp?: In_products_v1_Price;
	shippingWeight?: In_products_v1_ShippingWeight;
	carrierShipping?: Array<In_products_v1_CarrierShipping>;
	shippingHeight?: In_products_v1_ShippingDimension;
	numberOfUnits?: string;
	ageGroup?:
		| 'AGE_GROUP_UNSPECIFIED'
		| 'ADULT'
		| 'KIDS'
		| 'TODDLER'
		| 'INFANT'
		| 'NEWBORN';
	unitPricingBaseMeasure?: In_products_v1_UnitPricingBaseMeasure;
	includedDestinations?: Array<
		| 'DESTINATION_ENUM_UNSPECIFIED'
		| 'SHOPPING_ADS'
		| 'DISPLAY_ADS'
		| 'LOCAL_INVENTORY_ADS'
		| 'FREE_LISTINGS'
		| 'FREE_LOCAL_LISTINGS'
		| 'YOUTUBE_SHOPPING'
		| 'YOUTUBE_SHOPPING_CHECKOUT'
		| 'YOUTUBE_AFFILIATE'
		| 'FREE_VEHICLE_LISTINGS'
		| 'VEHICLE_ADS'
		| 'CLOUD_RETAIL'
		| 'LOCAL_CLOUD_RETAIL'
		| 'RENTAL_ADS'
	>;
	shippingWidth?: In_products_v1_ShippingDimension;
	propertyName?: string;
	displayAddress?: In_products_v1_DisplayAddress;
	adult?: boolean;
	year?: string;
	structuredTitle?: In_products_v1_StructuredTitle;
	multipack?: string;
	vin?: string;
	sizeSystem?:
		| 'SIZE_SYSTEM_UNSPECIFIED'
		| 'AU'
		| 'BR'
		| 'CN'
		| 'DE'
		| 'EU'
		| 'FR'
		| 'IT'
		| 'JP'
		| 'MEX'
		| 'UK'
		| 'US';
	virtualModelLink?: string;
	longitude?: number;
	certifications?: Array<In_products_v1_ProductCertification>;
	returns?: Array<In_products_v1_Returns>;
	energyConsumption?: In_products_v1_EnergyConsumption;
	itemGroupTitle?: string;
	latitude?: number;
	gtins?: Array<string>;
	identifierExists?: boolean;
	model?: string;
	videoLinks?: Array<string>;
	co2Emissions?: In_products_v1_Co2Emissions;
	color?: string;
	vehicleExpenses?: In_products_v1_Price;
	customLabel0?: string;
	variantOptions?: Array<In_products_v1_VariantOption>;
	leaseTerm?: In_products_v1_LeaseTerm;
	displayAdsValue?: number;
	maxEnergyEfficiencyClass?:
		| 'ENERGY_EFFICIENCY_CLASS_UNSPECIFIED'
		| 'APPP'
		| 'APP'
		| 'AP'
		| 'A'
		| 'B'
		| 'C'
		| 'D'
		| 'E'
		| 'F'
		| 'G';
	gender?: 'GENDER_UNSPECIFIED' | 'MALE' | 'FEMALE' | 'UNISEX';
	title?: string;
	fuelConsumptionDischargedBattery?: In_products_v1_FuelConsumption;
	canonicalLink?: string;
	shoppingAdsExcludedCountries?: Array<string>;
	shortTitle?: string;
	sizeTypes?: Array<
		| 'SIZE_TYPE_UNSPECIFIED'
		| 'REGULAR'
		| 'PETITE'
		| 'MATERNITY'
		| 'BIG'
		| 'TALL'
		| 'PLUS'
	>;
	costOfGoodsSold?: In_products_v1_Price;
	adsRedirect?: string;
	transitTimeLabel?: string;
	vehiclePriceType?:
		| 'VEHICLE_PRICE_TYPE_UNSPECIFIED'
		| 'ALL_IN_PRICE'
		| 'DRIVE_AWAY_PRICE'
		| 'ESTIMATED_DRIVE_AWAY_PRICE'
		| 'EXCLUDING_GOVERNMENT_CHARGES_PRICE'
		| 'VEHICLE_BASE_PRICE';
	salePrice?: In_products_v1_Price;
	structuredDescription?: In_products_v1_StructuredDescription;
	documentLinks?: Array<string>;
	link?: string;
	material?: string;
	loyaltyPrograms?: Array<In_products_v1_LoyaltyProgram>;
	maxHandlingTime?: string;
	popularityRank?: number;
	linkTemplate?: string;
	customLabel3?: string;
	displayAdsTitle?: string;
	minimumOrderValues?: Array<In_products_v1_ProductMinimumOrderValue>;
	cloudExportAdditionalProperties?: Array<In_products_v1_CloudExportAdditionalProperties>;
	handlingCutoffTimes?: Array<In_products_v1_HandlingCutoffTime>;
	loyaltyPoints?: In_products_v1_LoyaltyPoints;
	certifiedPreOwned?: boolean;
	displayAdsLink?: string;
	pickupMethod?:
		| 'PICKUP_METHOD_UNSPECIFIED'
		| 'NOT_SUPPORTED'
		| 'BUY'
		| 'RESERVE'
		| 'SHIP_TO_STORE';
	condition?: 'CONDITION_UNSPECIFIED' | 'NEW' | 'USED' | 'REFURBISHED';
	unitPricingMeasure?: In_products_v1_UnitPricingMeasure;
};
export type In_products_v1_ProductCertification = {
	certificationValue?: string;
	certificationAuthority?:
		| 'CERTIFICATION_AUTHORITY_UNSPECIFIED'
		| 'ADEME'
		| 'BMWK'
		| 'EPA'
		| 'EC'
		| 'DESNZ';
	certificationName?:
		| 'CERTIFICATION_NAME_UNSPECIFIED'
		| 'ENERGY_STAR'
		| 'ENERGY_STAR_MOST_EFFICIENT'
		| 'EPREL'
		| 'EU_ECOLABEL'
		| 'VEHICLE_ENERGY_EFFICIENCY'
		| 'VEHICLE_ENERGY_EFFICIENCY_DISCHARGED_BATTERY'
		| 'GB_ENERGY_INFO';
	certificationCode?: string;
	certificationLabelLink?: string;
	certificationDocumentLink?: string;
};
export type In_products_v1_ProductDetail = {
	attributeName?: string;
	attributeValue?: string;
	sectionName?: string;
};
export type In_products_v1_ProductDimension = { unit: string; value: number };
export type In_products_v1_ProductFee = {
	amount?: In_products_v1_Price;
	type?:
		| 'FEE_TYPE_UNSPECIFIED'
		| 'ADMIN_FEE'
		| 'APPLICATION_FEE'
		| 'SECURITY_DEPOSIT';
};
export type In_products_v1_ProductInstallment = {
	totalAmount?: In_products_v1_Price;
	months?: string;
	amount?: In_products_v1_Price;
	mileageAllowance?: In_products_v1_Mileage;
	downpayment?: In_products_v1_Price;
	annualPercentageRate?: number;
	creditType?: 'CREDIT_TYPE_UNSPECIFIED' | 'FINANCE' | 'LEASE';
};
export type In_products_v1_ProductMinimumOrderValue = {
	surface?: 'SURFACE_UNSPECIFIED' | 'ONLINE' | 'LOCAL' | 'ONLINE_LOCAL';
	price: In_products_v1_Price;
	service?: string;
	country: string;
};
export type In_products_v1_ProductSustainabilityIncentive = {
	amount?: In_products_v1_Price;
	type?: 'TYPE_UNSPECIFIED' | 'EV_TAX_CREDIT' | 'EV_PRICE_DISCOUNT';
	percentage?: number;
};
export type In_products_v1_ProductWeight = { unit: string; value: number };
export type In_products_v1_QuestionAndAnswer = {
	answer: string;
	question: string;
};
export type In_products_v1_RelatedProduct = {
	idType: 'ID_TYPE_UNSPECIFIED' | 'GTIN' | 'ID';
	id: string;
	relationshipType:
		| 'RELATIONSHIP_TYPE_UNSPECIFIED'
		| 'PART_OF_SET'
		| 'REQUIRED_PART'
		| 'OFTEN_BOUGHT_WITH'
		| 'SUBSTITUTE'
		| 'DIFFERENT_BRAND'
		| 'ACCESSORY';
};
export type In_products_v1_Returns = {
	restockingPercentageFee?: number;
	shippingFee?: In_products_v1_Price;
	windowType?:
		| 'RETURN_WINDOW_TYPE_UNSPECIFIED'
		| 'FINITE_RETURN_WINDOW'
		| 'NO_RETURNS'
		| 'LIFETIME';
	windowDays?: string;
	itemConditions?: Array<
		| 'ITEM_CONDITION_UNSPECIFIED'
		| 'NEW'
		| 'LIKE_NEW'
		| 'USED'
		| 'DEFECTIVE_ONLY'
	>;
	policyUrl?: string;
	restockingFee?: In_products_v1_Price;
	shippingFeeType?:
		| 'RETURN_SHIPPING_FEE_TYPE_UNSPECIFIED'
		| 'CUSTOMER_RESPONSIBILITY'
		| 'DEDUCTED_FROM_REFUND';
	outcomes?: Array<
		'RETURN_OUTCOME_UNSPECIFIED' | 'REFUND' | 'EXCHANGE' | 'STORE_CREDIT'
	>;
	methods?: Array<
		| 'RETURN_METHOD_UNSPECIFIED'
		| 'BY_MAIL'
		| 'IN_STORE'
		| 'AT_A_KIOSK'
		| 'DROP_OFF_LOCATION'
	>;
	countries?: Array<string>;
};
export type In_products_v1_Shipping = {
	handlingCutoffTimezone?: string;
	maxHandlingTime?: string;
	postalCode?: string;
	locationId?: string;
	loyaltyTierLabel?: string;
	minHandlingTime?: string;
	locationGroupName?: string;
	minTransitTime?: string;
	loyaltyProgramLabel?: string;
	maxTransitTime?: string;
	country?: string;
	price?: In_products_v1_Price;
	handlingCutoffTime?: string;
	service?: string;
	region?: string;
};
export type In_products_v1_ShippingBusinessDaysConfig = {
	businessDays?: string;
	country?: string;
};
export type In_products_v1_ShippingDimension = {
	value?: number;
	unit?: string;
};
export type In_products_v1_ShippingWeight = { unit?: string; value?: number };
export type In_products_v1_StructuredDescription = {
	content?: string;
	digitalSourceType?:
		| 'DIGITAL_SOURCE_TYPE_UNSPECIFIED'
		| 'TRAINED_ALGORITHMIC_MEDIA'
		| 'DEFAULT';
};
export type In_products_v1_StructuredTitle = {
	digitalSourceType?:
		| 'DIGITAL_SOURCE_TYPE_UNSPECIFIED'
		| 'TRAINED_ALGORITHMIC_MEDIA'
		| 'DEFAULT';
	content?: string;
};
export type In_products_v1_SubscriptionCost = {
	amount?: In_products_v1_Price;
	period?: 'SUBSCRIPTION_PERIOD_UNSPECIFIED' | 'MONTH' | 'YEAR' | 'WEEK';
	periodLength?: string;
};
export type In_products_v1_UnitArea = {
	unit?: 'UNIT_UNSPECIFIED' | 'SQM' | 'SQFT';
	value?: number;
};
export type In_products_v1_UnitPricingBaseMeasure = {
	value?: string;
	unit?: string;
};
export type In_products_v1_UnitPricingMeasure = {
	value?: number;
	unit?: string;
};
export type In_products_v1_VariantOption = { value: string; name: string };
export type In_products_v1_Warranty = {
	duration?: string;
	mileage?: In_products_v1_Mileage;
	durationUnit?: 'WARRANTY_DURATION_UNIT_UNSPECIFIED' | 'MONTH' | 'YEAR';
};
export type In_promotions_v1_Attributes = {
	couponValueType:
		| 'COUPON_VALUE_TYPE_UNSPECIFIED'
		| 'MONEY_OFF'
		| 'PERCENT_OFF'
		| 'BUY_M_GET_N_MONEY_OFF'
		| 'BUY_M_GET_N_PERCENT_OFF'
		| 'BUY_M_GET_MONEY_OFF'
		| 'BUY_M_GET_PERCENT_OFF'
		| 'FREE_GIFT'
		| 'FREE_GIFT_WITH_VALUE'
		| 'FREE_GIFT_WITH_ITEM_ID'
		| 'FREE_SHIPPING_STANDARD'
		| 'FREE_SHIPPING_OVERNIGHT'
		| 'FREE_SHIPPING_TWO_DAY'
		| 'MONEY_OFF_RANGE'
		| 'PERCENT_OFF_RANGE';
	storeApplicability?:
		| 'STORE_APPLICABILITY_UNSPECIFIED'
		| 'ALL_STORES'
		| 'SPECIFIC_STORES';
	googleProductCategories?: Array<string>;
	minimumPurchaseAmount?: In_promotions_v1_Price;
	moneyOffAmount?: In_promotions_v1_Price;
	storeCodesInclusion?: Array<string>;
	itemIdExclusion?: Array<string>;
	brandInclusion?: Array<string>;
	minimumPurchaseQuantity?: string;
	maxMoneyOffAmount?: In_promotions_v1_Price;
	offerType: 'OFFER_TYPE_UNSPECIFIED' | 'NO_CODE' | 'GENERIC_CODE';
	itemIdInclusion?: Array<string>;
	brandExclusion?: Array<string>;
	productTypeInclusion?: Array<string>;
	storeCodesExclusion?: Array<string>;
	limitQuantity?: string;
	customRedemptionRestriction?: string;
	freeGiftItemId?: string;
	freeGiftDescription?: string;
	longTitle: string;
	limitValue?: In_promotions_v1_Price;
	eventApplicability?:
		| 'EVENT_APPLICABILITY_UNSPECIFIED'
		| 'SITEWIDE'
		| 'SPECIFIC_CATEGORIES';
	productTypeExclusion?: Array<string>;
	regionIdInclusion?: Array<string>;
	genericRedemptionCode?: string;
	itemGroupIdInclusion?: Array<string>;
	promotionEffectiveTimePeriod: In_promotions_v1_Interval;
	percentOff?: string;
	minPercentOff?: string;
	audience?: 'AUDIENCE_UNSPECIFIED' | 'NEW_CUSTOMERS' | 'LOCATION';
	minMoneyOffAmount?: In_promotions_v1_Price;
	maxDiscountAmount?: In_promotions_v1_Price;
	maxPercentOff?: string;
	promotionUrl?: string;
	freeGiftValue?: In_promotions_v1_Price;
	promotionDestinations: Array<
		| 'DESTINATION_ENUM_UNSPECIFIED'
		| 'SHOPPING_ADS'
		| 'DISPLAY_ADS'
		| 'LOCAL_INVENTORY_ADS'
		| 'FREE_LISTINGS'
		| 'FREE_LOCAL_LISTINGS'
		| 'YOUTUBE_SHOPPING'
		| 'YOUTUBE_SHOPPING_CHECKOUT'
		| 'YOUTUBE_AFFILIATE'
		| 'FREE_VEHICLE_LISTINGS'
		| 'VEHICLE_ADS'
		| 'CLOUD_RETAIL'
		| 'LOCAL_CLOUD_RETAIL'
		| 'RENTAL_ADS'
	>;
	itemGroupIdExclusion?: Array<string>;
	getThisQuantityDiscounted?: string;
	promotionDisplayTimePeriod?: In_promotions_v1_Interval;
	redemptionRestriction?:
		| 'REDEMPTION_RESTRICTION_UNSPECIFIED'
		| 'SUBSCRIBE'
		| 'FIRST_ORDER'
		| 'SIGNUP_FOR_EMAIL'
		| 'SIGNUP_FOR_TEXT'
		| 'CUSTOM'
		| 'FORMS_OF_PAYMENT';
	productApplicability?:
		| 'PRODUCT_APPLICABILITY_UNSPECIFIED'
		| 'ALL_PRODUCTS'
		| 'SPECIFIC_PRODUCTS';
};
export type In_promotions_v1_CustomAttribute = {
	groupValues?: Array<In_promotions_v1_CustomAttribute>;
	value?: string;
	name?: string;
};
export type In_promotions_v1_Interval = {
	startTime?: string;
	endTime?: string;
};
export type In_promotions_v1_Price = {
	currencyCode?: string;
	amountMicros?: string;
};
export type In_promotions_v1_Promotion = {
	contentLanguage: string;
	targetCountry: string;
	customAttributes?: Array<In_promotions_v1_CustomAttribute>;
	promotionId: string;
	redemptionChannel: Array<
		'REDEMPTION_CHANNEL_UNSPECIFIED' | 'IN_STORE' | 'ONLINE'
	>;
	versionNumber?: string;
	attributes?: In_promotions_v1_Attributes;
	name?: string;
};

export type GoogleMerchantCenterEndpointInputs = {
	'accounts.createAndConfigure': {
		body: {
			setAlias?: Array<In_accounts_v1_SetAliasForRelationship>;
			account: In_accounts_v1_Account;
			service: Array<In_accounts_v1_AddAccountService>;
			user?: Array<In_accounts_v1_AddUser>;
		};
	};
	'accounts.createTestAccount': {
		parent: string;
		body: {
			adultContent?: boolean;
			name?: string;
			accountName: string;
			timeZone: In_accounts_v1_TimeZone;
			languageCode: string;
		};
	};
	'accounts.delete': { force?: boolean; name: string };
	'accounts.get': { name: string };
	'accounts.list': { pageToken?: string; pageSize?: number; filter?: string };
	'accounts.listSubaccounts': {
		provider: string;
		pageToken?: string;
		pageSize?: number;
	};
	'accounts.patch': {
		name: string;
		updateMask?: string;
		body: {
			adultContent?: boolean;
			name?: string;
			accountName: string;
			timeZone: In_accounts_v1_TimeZone;
			languageCode: string;
		};
	};
	'aggregateProductStatuses.list': {
		parent: string;
		pageToken?: string;
		filter?: string;
		pageSize?: number;
	};
	'autofeedSettings.get': { name: string };
	'autofeedSettings.update': {
		updateMask: string;
		name: string;
		body: { enableProducts: boolean; name?: string };
	};
	'automaticImprovements.get': { name: string };
	'automaticImprovements.update': {
		updateMask: string;
		name: string;
		body: {
			imageImprovements?: In_accounts_v1_AutomaticImageImprovements;
			itemUpdates?: In_accounts_v1_AutomaticItemUpdates;
			name?: string;
			shippingImprovements?: In_accounts_v1_AutomaticShippingImprovements;
		};
	};
	'businessIdentity.get': { name: string };
	'businessIdentity.update': {
		name: string;
		updateMask?: string;
		body: {
			womenOwned?: In_accounts_v1_IdentityAttribute;
			blackOwned?: In_accounts_v1_IdentityAttribute;
			name?: string;
			veteranOwned?: In_accounts_v1_IdentityAttribute;
			promotionsConsent:
				| 'PROMOTIONS_CONSENT_UNSPECIFIED'
				| 'PROMOTIONS_CONSENT_GIVEN'
				| 'PROMOTIONS_CONSENT_DENIED';
			smallBusiness?: In_accounts_v1_IdentityAttribute;
			latinoOwned?: In_accounts_v1_IdentityAttribute;
		};
	};
	'businessInfo.get': { name: string };
	'businessInfo.update': {
		name: string;
		updateMask?: string;
		body: {
			address?: In_accounts_v1_PostalAddress;
			name?: string;
			koreanBusinessRegistrationNumber?: string;
			customerService?: In_accounts_v1_CustomerService;
		};
	};
	'checkoutSettings.create': {
		parent: string;
		body: {
			uriSettings?: In_accounts_v1_UriSettings;
			name?: string;
			eligibleDestinations?: Array<
				| 'DESTINATION_ENUM_UNSPECIFIED'
				| 'SHOPPING_ADS'
				| 'DISPLAY_ADS'
				| 'LOCAL_INVENTORY_ADS'
				| 'FREE_LISTINGS'
				| 'FREE_LOCAL_LISTINGS'
				| 'YOUTUBE_SHOPPING'
				| 'YOUTUBE_SHOPPING_CHECKOUT'
				| 'YOUTUBE_AFFILIATE'
				| 'FREE_VEHICLE_LISTINGS'
				| 'VEHICLE_ADS'
				| 'CLOUD_RETAIL'
				| 'LOCAL_CLOUD_RETAIL'
				| 'RENTAL_ADS'
			>;
		};
	};
	'checkoutSettings.deleteCheckoutSettings': { name: string };
	'checkoutSettings.get': { name: string };
	'checkoutSettings.update': {
		updateMask: string;
		name: string;
		body: {
			uriSettings?: In_accounts_v1_UriSettings;
			name?: string;
			eligibleDestinations?: Array<
				| 'DESTINATION_ENUM_UNSPECIFIED'
				| 'SHOPPING_ADS'
				| 'DISPLAY_ADS'
				| 'LOCAL_INVENTORY_ADS'
				| 'FREE_LISTINGS'
				| 'FREE_LOCAL_LISTINGS'
				| 'YOUTUBE_SHOPPING'
				| 'YOUTUBE_SHOPPING_CHECKOUT'
				| 'YOUTUBE_AFFILIATE'
				| 'FREE_VEHICLE_LISTINGS'
				| 'VEHICLE_ADS'
				| 'CLOUD_RETAIL'
				| 'LOCAL_CLOUD_RETAIL'
				| 'RENTAL_ADS'
			>;
		};
	};
	'conversionSources.create': {
		parent: string;
		body: {
			googleAnalyticsLink?: In_conversions_v1_GoogleAnalyticsLink;
			merchantCenterDestination?: In_conversions_v1_MerchantCenterDestination;
		};
	};
	'conversionSources.delete': { name: string };
	'conversionSources.get': { name: string };
	'conversionSources.list': {
		pageToken?: string;
		pageSize?: number;
		showDeleted?: boolean;
		parent: string;
	};
	'conversionSources.patch': {
		name: string;
		updateMask?: string;
		body: {
			googleAnalyticsLink?: In_conversions_v1_GoogleAnalyticsLink;
			merchantCenterDestination?: In_conversions_v1_MerchantCenterDestination;
		};
	};
	'conversionSources.undelete': { name: string; body?: Record<string, never> };
	'dataSources.create': {
		parent: string;
		body: {
			regionalInventoryDataSource?: In_datasources_v1_RegionalInventoryDataSource;
			productReviewDataSource?: In_datasources_v1_ProductReviewDataSource;
			primaryProductDataSource?: In_datasources_v1_PrimaryProductDataSource;
			displayName: string;
			promotionDataSource?: In_datasources_v1_PromotionDataSource;
			merchantReviewDataSource?: In_datasources_v1_MerchantReviewDataSource;
			localInventoryDataSource?: In_datasources_v1_LocalInventoryDataSource;
			name: string;
			fileInput?: In_datasources_v1_FileInput;
			supplementalProductDataSource?: In_datasources_v1_SupplementalProductDataSource;
		};
	};
	'dataSources.delete': { name: string };
	'dataSources.fetch': { name: string; body?: Record<string, never> };
	'dataSources.get': { name: string };
	'dataSources.list': { parent: string; pageSize?: number; pageToken?: string };
	'dataSources.patch': {
		name: string;
		updateMask: string;
		body: {
			regionalInventoryDataSource?: In_datasources_v1_RegionalInventoryDataSource;
			productReviewDataSource?: In_datasources_v1_ProductReviewDataSource;
			primaryProductDataSource?: In_datasources_v1_PrimaryProductDataSource;
			displayName: string;
			promotionDataSource?: In_datasources_v1_PromotionDataSource;
			merchantReviewDataSource?: In_datasources_v1_MerchantReviewDataSource;
			localInventoryDataSource?: In_datasources_v1_LocalInventoryDataSource;
			name: string;
			fileInput?: In_datasources_v1_FileInput;
			supplementalProductDataSource?: In_datasources_v1_SupplementalProductDataSource;
		};
	};
	'developerRegistration.get': { name: string };
	'developerRegistration.getAccountForGcpRegistration': Record<string, never>;
	'developerRegistration.registerGcp': {
		name: string;
		body: { developerEmail?: string };
	};
	'developerRegistration.unregisterGcp': {
		name: string;
		body?: Record<string, never>;
	};
	'emailPreferences.get': { name: string };
	'emailPreferences.update': {
		name: string;
		updateMask: string;
		body: {
			newsAndTips?:
				| 'OPT_IN_STATE_UNSPECIFIED'
				| 'OPTED_OUT'
				| 'OPTED_IN'
				| 'UNCONFIRMED';
			name?: string;
		};
	};
	'fileUploads.get': { name: string };
	'gbpAccounts.linkGbpAccount': { parent: string; body: { gbpEmail: string } };
	'gbpAccounts.list': { parent: string; pageSize?: number; pageToken?: string };
	'homepage.claim': { name: string; body: { overwrite?: boolean } };
	'homepage.get': { name: string };
	'homepage.unclaim': { name: string; body?: Record<string, never> };
	'homepage.update': {
		name: string;
		updateMask?: string;
		body: { name?: string; uri: string };
	};
	'issueResolution.renderAccountIssues': {
		name: string;
		timeZone?: string;
		languageCode?: string;
		body: {
			contentOption?: 'CONTENT_OPTION_UNSPECIFIED' | 'PRE_RENDERED_HTML';
			userInputActionOption?:
				| 'USER_INPUT_ACTION_RENDERING_OPTION_UNSPECIFIED'
				| 'REDIRECT_TO_MERCHANT_CENTER'
				| 'BUILT_IN_USER_INPUT_ACTIONS';
		};
	};
	'issueResolution.renderProductIssues': {
		name: string;
		timeZone?: string;
		languageCode?: string;
		body: {
			contentOption?: 'CONTENT_OPTION_UNSPECIFIED' | 'PRE_RENDERED_HTML';
			userInputActionOption?:
				| 'USER_INPUT_ACTION_RENDERING_OPTION_UNSPECIFIED'
				| 'REDIRECT_TO_MERCHANT_CENTER'
				| 'BUILT_IN_USER_INPUT_ACTIONS';
		};
	};
	'issueResolution.triggerAction': {
		name: string;
		languageCode?: string;
		body: {
			actionContext: string;
			actionInput: In_issueresolution_v1_ActionInput;
		};
	};
	'issues.list': {
		pageToken?: string;
		pageSize?: number;
		languageCode?: string;
		timeZone?: string;
		parent: string;
	};
	'lfpProviders.find': {
		parent: string;
		pageToken?: string;
		pageSize?: number;
	};
	'lfpProviders.linkLfpProvider': {
		name: string;
		body: { externalAccountId: string };
	};
	'limits.get': { name: string };
	'limits.list': {
		pageToken?: string;
		parent: string;
		filter: string;
		pageSize?: number;
	};
	'localInventories.delete': { name: string };
	'localInventories.insert': {
		parent: string;
		body: {
			storeCode: string;
			localInventoryAttributes?: In_inventories_v1_LocalInventoryAttributes;
		};
	};
	'localInventories.list': {
		parent: string;
		pageSize?: number;
		pageToken?: string;
	};
	'loyaltyCustomers.manage': {
		parent: string;
		body: { loyaltyCustomer: In_loyaltycustomers_v1_LoyaltyCustomer };
	};
	'me.verifySelf': { account: string; body?: Record<string, never> };
	'notificationSubscriptions.create': {
		parent: string;
		body: {
			allManagedAccounts?: boolean;
			targetAccount?: string;
			callBackUri?: string;
			registeredEvent?:
				| 'NOTIFICATION_EVENT_TYPE_UNSPECIFIED'
				| 'PRODUCT_STATUS_CHANGE'
				| 'ACCOUNT_SERVICE_CHANGE';
		};
	};
	'notificationSubscriptions.delete': { name: string };
	'notificationSubscriptions.get': { name: string };
	'notificationSubscriptions.list': {
		pageSize?: number;
		pageToken?: string;
		parent: string;
	};
	'notificationSubscriptions.patch': {
		updateMask?: string;
		name: string;
		body: {
			allManagedAccounts?: boolean;
			targetAccount?: string;
			callBackUri?: string;
			registeredEvent?:
				| 'NOTIFICATION_EVENT_TYPE_UNSPECIFIED'
				| 'PRODUCT_STATUS_CHANGE'
				| 'ACCOUNT_SERVICE_CHANGE';
		};
	};
	'omnichannelSettings.create': {
		parent: string;
		body: {
			inventoryVerification?: In_accounts_v1_InventoryVerification;
			pickup?: In_accounts_v1_Pickup;
			lsfType: 'LSF_TYPE_UNSPECIFIED' | 'GHLSF' | 'MHLSF_BASIC' | 'MHLSF_FULL';
			name?: string;
			inStock?: In_accounts_v1_InStock;
			regionCode: string;
			odo?: In_accounts_v1_OnDisplayToOrder;
			about?: In_accounts_v1_About;
		};
	};
	'omnichannelSettings.get': { name: string };
	'omnichannelSettings.list': {
		parent: string;
		pageToken?: string;
		pageSize?: number;
	};
	'omnichannelSettings.patch': {
		name: string;
		updateMask: string;
		body: {
			inventoryVerification?: In_accounts_v1_InventoryVerification;
			pickup?: In_accounts_v1_Pickup;
			lsfType: 'LSF_TYPE_UNSPECIFIED' | 'GHLSF' | 'MHLSF_BASIC' | 'MHLSF_FULL';
			name?: string;
			inStock?: In_accounts_v1_InStock;
			regionCode: string;
			odo?: In_accounts_v1_OnDisplayToOrder;
			about?: In_accounts_v1_About;
		};
	};
	'omnichannelSettings.requestInventoryVerification': {
		name: string;
		body?: Record<string, never>;
	};
	'onlineReturnPolicies.create': {
		parent: string;
		body: {
			acceptExchange?: boolean;
			countries: Array<string>;
			policy?: In_accounts_v1_Policy;
			returnShippingFee?: In_accounts_v1_ReturnShippingFee;
			acceptDefectiveOnly?: boolean;
			itemConditions?: Array<'ITEM_CONDITION_UNSPECIFIED' | 'NEW' | 'USED'>;
			returnLabelSource?:
				| 'RETURN_LABEL_SOURCE_UNSPECIFIED'
				| 'DOWNLOAD_AND_PRINT'
				| 'IN_THE_PACKAGE'
				| 'CUSTOMER_RESPONSIBILITY';
			name?: string;
			label?: string;
			seasonalOverrides?: Array<In_accounts_v1_SeasonalOverride>;
			restockingFee?: In_accounts_v1_RestockingFee;
			returnPolicyUri: string;
			processRefundDays?: number;
			returnMethods?: Array<
				'RETURN_METHOD_UNSPECIFIED' | 'BY_MAIL' | 'IN_STORE' | 'AT_A_KIOSK'
			>;
		};
	};
	'onlineReturnPolicies.delete': { name: string };
	'onlineReturnPolicies.get': { name: string };
	'onlineReturnPolicies.list': {
		parent: string;
		pageSize?: number;
		pageToken?: string;
	};
	'orderTrackingSignals.create': {
		parent: string;
		orderTrackingSignalId?: string;
		body: {
			lineItems: Array<In_ordertracking_v1_LineItemDetails>;
			shipmentLineItemMapping?: Array<In_ordertracking_v1_ShipmentLineItemMapping>;
			shippingInfo: Array<In_ordertracking_v1_ShippingInfo>;
			orderCreatedTime: In_ordertracking_v1_DateTime;
			merchantId?: string;
			customerShippingFee?: In_ordertracking_v1_Price;
			orderId: string;
			deliveryPostalCode?: string;
			deliveryRegionCode?: string;
		};
	};
	'productInputs.delete': { name: string; dataSource: string };
	'productInputs.insert': {
		parent: string;
		dataSource: string;
		body: {
			feedLabel: string;
			contentLanguage: string;
			productAttributes?: In_products_v1_ProductAttributes;
			customAttributes?: Array<In_products_v1_CustomAttribute>;
			offerId: string;
			name?: string;
			legacyLocal?: boolean;
			versionNumber?: string;
		};
	};
	'productInputs.patch': {
		updateMask?: string;
		name: string;
		dataSource: string;
		body: {
			feedLabel: string;
			contentLanguage: string;
			productAttributes?: In_products_v1_ProductAttributes;
			customAttributes?: Array<In_products_v1_CustomAttribute>;
			offerId: string;
			name?: string;
			legacyLocal?: boolean;
			versionNumber?: string;
		};
	};
	'products.get': { name: string };
	'products.list': { pageSize?: number; parent: string; pageToken?: string };
	'programs.disable': { name: string; body?: Record<string, never> };
	'programs.enable': { name: string; body?: Record<string, never> };
	'programs.get': { name: string };
	'programs.list': { parent: string; pageSize?: number; pageToken?: string };
	'promotions.get': { name: string };
	'promotions.insert': {
		parent: string;
		body: { dataSource: string; promotion: In_promotions_v1_Promotion };
	};
	'promotions.list': { pageToken?: string; parent: string; pageSize?: number };
	'quotas.list': { pageToken?: string; pageSize?: number; parent: string };
	'regionalInventories.delete': { name: string };
	'regionalInventories.insert': {
		parent: string;
		body: {
			regionalInventoryAttributes?: In_inventories_v1_RegionalInventoryAttributes;
			region: string;
		};
	};
	'regionalInventories.list': {
		parent: string;
		pageSize?: number;
		pageToken?: string;
	};
	'regions.batchCreate': {
		parent: string;
		body: { requests: Array<In_accounts_v1_CreateRegionRequest> };
	};
	'regions.batchUpdate': {
		parent: string;
		body: { requests: Array<In_accounts_v1_UpdateRegionRequest> };
	};
	'regions.create': {
		regionId: string;
		parent: string;
		body: {
			radiusArea?: In_accounts_v1_RadiusArea;
			postalCodeArea?: In_accounts_v1_PostalCodeArea;
			displayName?: string;
			name?: string;
			geotargetArea?: In_accounts_v1_GeoTargetArea;
		};
	};
	'regions.delete': { name: string };
	'regions.deleteMany': {
		parent: string;
		body: { requests: Array<In_accounts_v1_DeleteRegionRequest> };
	};
	'regions.get': { name: string };
	'regions.list': { pageToken?: string; parent: string; pageSize?: number };
	'regions.patch': {
		updateMask?: string;
		name: string;
		body: {
			radiusArea?: In_accounts_v1_RadiusArea;
			postalCodeArea?: In_accounts_v1_PostalCodeArea;
			displayName?: string;
			name?: string;
			geotargetArea?: In_accounts_v1_GeoTargetArea;
		};
	};
	'relationships.get': { name: string };
	'relationships.list': {
		pageToken?: string;
		parent: string;
		pageSize?: number;
	};
	'relationships.patch': {
		updateMask?: string;
		name: string;
		body: { name?: string; accountIdAlias?: string; provider?: string };
	};
	'reports.search': {
		parent: string;
		body: { pageToken?: string; query: string; pageSize?: number };
	};
	'services.approve': { name: string; body?: Record<string, never> };
	'services.get': { name: string };
	'services.list': { pageToken?: string; parent: string; pageSize?: number };
	'services.propose': {
		parent: string;
		body: { accountService: In_accounts_v1_AccountService; provider: string };
	};
	'services.reject': { name: string; body?: Record<string, never> };
	'shippingSettings.get': { name: string };
	'shippingSettings.insert': {
		parent: string;
		body: {
			services?: Array<In_accounts_v1_Service>;
			name?: string;
			etag: string;
			warehouses?: Array<In_accounts_v1_Warehouse>;
		};
	};
	'termsOfService.accept': {
		regionCode: string;
		account: string;
		name: string;
	};
	'termsOfService.get': { name: string };
	'termsOfService.retrieveLatest': {
		regionCode: string;
		kind: 'TERMS_OF_SERVICE_KIND_UNSPECIFIED' | 'MERCHANT_CENTER';
	};
	'termsOfServiceAgreementStates.get': { name: string };
	'termsOfServiceAgreementStates.retrieveForApplication': { parent: string };
	'users.create': {
		userId: string;
		parent: string;
		body: {
			name?: string;
			accessRights: Array<
				| 'ACCESS_RIGHT_UNSPECIFIED'
				| 'STANDARD'
				| 'READ_ONLY'
				| 'ADMIN'
				| 'PERFORMANCE_REPORTING'
				| 'API_DEVELOPER'
			>;
		};
	};
	'users.delete': { name: string };
	'users.get': { name: string };
	'users.list': { parent: string; pageSize?: number; pageToken?: string };
	'users.patch': {
		name: string;
		updateMask?: string;
		body: {
			name?: string;
			accessRights: Array<
				| 'ACCESS_RIGHT_UNSPECIFIED'
				| 'STANDARD'
				| 'READ_ONLY'
				| 'ADMIN'
				| 'PERFORMANCE_REPORTING'
				| 'API_DEVELOPER'
			>;
		};
	};
};

export type Out_accounts_v1_About = {
	uri?: string | null;
	state?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_AcceptTermsOfServiceResponse = {
	termsOfServiceAgreementState?: Out_accounts_v1_TermsOfServiceAgreementState | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Accepted = {
	termsOfService?: string | null;
	validUntil?: Out_accounts_v1_Date | null;
	acceptedBy?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Account = {
	adultContent?: boolean | null;
	homePageUri?: string | null;
	accountId?: string | null;
	name?: string | null;
	accountName?: string | null;
	timeZone?: Out_accounts_v1_TimeZone | null;
	testAccount?: boolean | null;
	languageCode?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_AccountAggregation = { [key: string]: unknown };
export type Out_accounts_v1_AccountIssue = {
	documentationUri?: string | null;
	severity?: string | null;
	name?: string | null;
	impactedDestinations?: Array<Out_accounts_v1_ImpactedDestination | null> | null;
	title?: string | null;
	detail?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_AccountManagement = { [key: string]: unknown };
export type Out_accounts_v1_AccountRelationship = {
	name?: string | null;
	accountIdAlias?: string | null;
	provider?: string | null;
	providerDisplayName?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_AccountService = {
	externalAccountId?: string | null;
	productsManagement?: Out_accounts_v1_ProductsManagement | null;
	provider?: string | null;
	campaignsManagement?: Out_accounts_v1_CampaignsManagement | null;
	mutability?: string | null;
	providerDisplayName?: string | null;
	handshake?: Out_accounts_v1_Handshake | null;
	name?: string | null;
	accountManagement?: Out_accounts_v1_AccountManagement | null;
	accountAggregation?: Out_accounts_v1_AccountAggregation | null;
	comparisonShopping?: Out_accounts_v1_ComparisonShopping | null;
	localListingManagement?: Out_accounts_v1_LocalListingManagement | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Address = {
	streetAddress?: string | null;
	postalCode?: string | null;
	regionCode?: string | null;
	administrativeArea?: string | null;
	city?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_AutofeedSettings = {
	enableProducts?: boolean | null;
	eligible?: boolean | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_AutomaticImageImprovements = {
	effectiveAllowAutomaticImageImprovements?: boolean | null;
	accountImageImprovementsSettings?: Out_accounts_v1_ImageImprovementsAccountLevelSettings | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_AutomaticImprovements = {
	imageImprovements?: Out_accounts_v1_AutomaticImageImprovements | null;
	itemUpdates?: Out_accounts_v1_AutomaticItemUpdates | null;
	name?: string | null;
	shippingImprovements?: Out_accounts_v1_AutomaticShippingImprovements | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_AutomaticItemUpdates = {
	accountItemUpdatesSettings?: Out_accounts_v1_ItemUpdatesAccountLevelSettings | null;
	effectiveAllowAvailabilityUpdates?: boolean | null;
	effectiveAllowConditionUpdates?: boolean | null;
	effectiveAllowStrictAvailabilityUpdates?: boolean | null;
	effectiveAllowPriceUpdates?: boolean | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_AutomaticShippingImprovements = {
	allowShippingImprovements?: boolean | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_BatchCreateRegionsResponse = {
	regions?: Array<Out_accounts_v1_Region | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_BatchUpdateRegionsResponse = {
	regions?: Array<Out_accounts_v1_Region | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_BusinessDayConfig = {
	businessDays?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_BusinessIdentity = {
	womenOwned?: Out_accounts_v1_IdentityAttribute | null;
	blackOwned?: Out_accounts_v1_IdentityAttribute | null;
	name?: string | null;
	veteranOwned?: Out_accounts_v1_IdentityAttribute | null;
	promotionsConsent?: string | null;
	smallBusiness?: Out_accounts_v1_IdentityAttribute | null;
	latinoOwned?: Out_accounts_v1_IdentityAttribute | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_BusinessInfo = {
	address?: Out_accounts_v1_PostalAddress | null;
	name?: string | null;
	phone?: Out_accounts_v1_PhoneNumber | null;
	koreanBusinessRegistrationNumber?: string | null;
	customerService?: Out_accounts_v1_CustomerService | null;
	phoneVerificationState?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_CampaignsManagement = { [key: string]: unknown };
export type Out_accounts_v1_CarrierRate = {
	carrier?: string | null;
	name?: string | null;
	carrierService?: string | null;
	originPostalCode?: string | null;
	percentageAdjustment?: string | null;
	flatAdjustment?: Out_accounts_v1_Price | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_CheckoutSettings = {
	reviewState?: string | null;
	enrollmentState?: string | null;
	uriSettings?: Out_accounts_v1_UriSettings | null;
	name?: string | null;
	eligibleDestinations?: Array<string | null> | null;
	effectiveUriSettings?: Out_accounts_v1_UriSettings | null;
	effectiveReviewState?: string | null;
	effectiveEnrollmentState?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ComparisonShopping = { [key: string]: unknown };
export type Out_accounts_v1_CustomerService = {
	email?: string | null;
	phone?: Out_accounts_v1_PhoneNumber | null;
	uri?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_CutoffConfig = {
	localCutoffTime?: Out_accounts_v1_LocalCutoffTime | null;
	storeCloseOffsetHours?: string | null;
	noDeliveryPostCutoff?: boolean | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_CutoffTime = {
	minute?: number | null;
	hour?: number | null;
	timeZone?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Date = {
	month?: number | null;
	day?: number | null;
	year?: number | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_DeliveryTime = {
	transitTimeTable?: Out_accounts_v1_TransitTable | null;
	transitBusinessDayConfig?: Out_accounts_v1_BusinessDayConfig | null;
	minTransitDays?: number | null;
	minHandlingDays?: number | null;
	warehouseBasedDeliveryTimes?: Array<Out_accounts_v1_WarehouseBasedDeliveryTime | null> | null;
	cutoffTime?: Out_accounts_v1_CutoffTime | null;
	handlingBusinessDayConfig?: Out_accounts_v1_BusinessDayConfig | null;
	maxHandlingDays?: number | null;
	maxTransitDays?: number | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_DeveloperRegistration = {
	gcpIds?: Array<string | null> | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Distance = {
	value?: string | null;
	unit?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_EmailPreferences = {
	newsAndTips?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Empty = { [key: string]: unknown };
export type Out_accounts_v1_FindLfpProvidersResponse = {
	nextPageToken?: string | null;
	lfpProviders?: Array<Out_accounts_v1_LfpProvider | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_GbpAccount = {
	type?: string | null;
	gbpAccountName?: string | null;
	name?: string | null;
	listingCount?: string | null;
	gbpAccountId?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_GeoTargetArea = {
	geotargetCriteriaIds?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_GetAccountForGcpRegistrationResponse = {
	name?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Handshake = {
	approvalState?: string | null;
	actor?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Headers = {
	numberOfItems?: Array<string | null> | null;
	prices?: Array<Out_accounts_v1_Price | null> | null;
	weights?: Array<Out_accounts_v1_Weight | null> | null;
	locations?: Array<Out_accounts_v1_LocationIdSet | null> | null;
	postalCodeGroupNames?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Homepage = {
	claimed?: boolean | null;
	name?: string | null;
	uri?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_IdentityAttribute = {
	identityDeclaration?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ImageImprovementsAccountLevelSettings = {
	allowAutomaticImageImprovements?: boolean | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Impact = {
	severity?: string | null;
	regionCode?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ImpactedDestination = {
	impacts?: Array<Out_accounts_v1_Impact | null> | null;
	reportingContext?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_InStock = {
	uri?: string | null;
	state?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_InventoryVerification = {
	contactState?: string | null;
	contact?: string | null;
	state?: string | null;
	contactEmail?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ItemUpdatesAccountLevelSettings = {
	allowStrictAvailabilityUpdates?: boolean | null;
	allowAvailabilityUpdates?: boolean | null;
	allowConditionUpdates?: boolean | null;
	allowPriceUpdates?: boolean | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_LatLng = {
	latitude?: number | null;
	longitude?: number | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_LfpLink = {
	lfpProvider?: string | null;
	externalAccountId?: string | null;
	state?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_LfpProvider = {
	name?: string | null;
	displayName?: string | null;
	regionCode?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_LinkGbpAccountResponse = {
	response?: Out_accounts_v1_Empty | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_LinkLfpProviderResponse = {
	response?: Out_accounts_v1_Empty | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ListAccountIssuesResponse = {
	accountIssues?: Array<Out_accounts_v1_AccountIssue | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ListAccountRelationshipsResponse = {
	accountRelationships?: Array<Out_accounts_v1_AccountRelationship | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ListAccountServicesResponse = {
	accountServices?: Array<Out_accounts_v1_AccountService | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ListAccountsResponse = {
	nextPageToken?: string | null;
	accounts?: Array<Out_accounts_v1_Account | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ListGbpAccountsResponse = {
	gbpAccounts?: Array<Out_accounts_v1_GbpAccount | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ListOmnichannelSettingsResponse = {
	nextPageToken?: string | null;
	omnichannelSettings?: Array<Out_accounts_v1_OmnichannelSetting | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ListOnlineReturnPoliciesResponse = {
	nextPageToken?: string | null;
	onlineReturnPolicies?: Array<Out_accounts_v1_OnlineReturnPolicy | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ListProgramsResponse = {
	programs?: Array<Out_accounts_v1_Program | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ListRegionsResponse = {
	regions?: Array<Out_accounts_v1_Region | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ListSubAccountsResponse = {
	nextPageToken?: string | null;
	accounts?: Array<Out_accounts_v1_Account | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ListUsersResponse = {
	users?: Array<Out_accounts_v1_User | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_LocalCutoffTime = {
	hour?: string | null;
	minute?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_LocalListingManagement = { [key: string]: unknown };
export type Out_accounts_v1_LocationIdSet = {
	locationIds?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_LoyaltyProgram = {
	loyaltyProgramTiers?: Array<Out_accounts_v1_LoyaltyProgramTiers | null> | null;
	programLabel?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_LoyaltyProgramTiers = {
	tierLabel?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_MinimumOrderValueTable = {
	storeCodeSetWithMovs?: Array<Out_accounts_v1_StoreCodeSetWithMov | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_OmnichannelSetting = {
	inventoryVerification?: Out_accounts_v1_InventoryVerification | null;
	pickup?: Out_accounts_v1_Pickup | null;
	lfpLink?: Out_accounts_v1_LfpLink | null;
	lsfType?: string | null;
	name?: string | null;
	inStock?: Out_accounts_v1_InStock | null;
	regionCode?: string | null;
	odo?: Out_accounts_v1_OnDisplayToOrder | null;
	about?: Out_accounts_v1_About | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_OnDisplayToOrder = {
	uri?: string | null;
	state?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_OnlineReturnPolicy = {
	acceptExchange?: boolean | null;
	countries?: Array<string | null> | null;
	policy?: Out_accounts_v1_Policy | null;
	returnShippingFee?: Out_accounts_v1_ReturnShippingFee | null;
	acceptDefectiveOnly?: boolean | null;
	itemConditions?: Array<string | null> | null;
	returnLabelSource?: string | null;
	name?: string | null;
	label?: string | null;
	seasonalOverrides?: Array<Out_accounts_v1_SeasonalOverride | null> | null;
	restockingFee?: Out_accounts_v1_RestockingFee | null;
	returnPolicyUri?: string | null;
	processRefundDays?: number | null;
	returnPolicyId?: string | null;
	returnMethods?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_PhoneNumber = {
	e164Number?: string | null;
	extension?: string | null;
	shortCode?: Out_accounts_v1_ShortCode | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Pickup = {
	uri?: string | null;
	state?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Policy = {
	type?: string | null;
	days?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_PostalAddress = {
	postalCode?: string | null;
	recipients?: Array<string | null> | null;
	revision?: number | null;
	organization?: string | null;
	administrativeArea?: string | null;
	addressLines?: Array<string | null> | null;
	regionCode?: string | null;
	sublocality?: string | null;
	locality?: string | null;
	languageCode?: string | null;
	sortingCode?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_PostalCodeArea = {
	regionCode?: string | null;
	postalCodes?: Array<Out_accounts_v1_PostalCodeRange | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_PostalCodeRange = {
	end?: string | null;
	begin?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Price = {
	currencyCode?: string | null;
	amountMicros?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ProductsManagement = { [key: string]: unknown };
export type Out_accounts_v1_Program = {
	documentationUri?: string | null;
	name?: string | null;
	unmetRequirements?: Array<Out_accounts_v1_Requirement | null> | null;
	activeRegionCodes?: Array<string | null> | null;
	state?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_RadiusArea = {
	regionCode?: string | null;
	radius?: number | null;
	radiusUnits?: string | null;
	latLng?: Out_accounts_v1_LatLng | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_RateGroup = {
	singleValue?: Out_accounts_v1_Value | null;
	carrierRates?: Array<Out_accounts_v1_CarrierRate | null> | null;
	applicableShippingLabels?: Array<string | null> | null;
	subtables?: Array<Out_accounts_v1_Table | null> | null;
	name?: string | null;
	mainTable?: Out_accounts_v1_Table | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Region = {
	shippingEligible?: boolean | null;
	radiusArea?: Out_accounts_v1_RadiusArea | null;
	postalCodeArea?: Out_accounts_v1_PostalCodeArea | null;
	displayName?: string | null;
	name?: string | null;
	regionalInventoryEligible?: boolean | null;
	geotargetArea?: Out_accounts_v1_GeoTargetArea | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_RequestInventoryVerificationResponse = {
	omnichannelSetting?: Out_accounts_v1_OmnichannelSetting | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Required = {
	tosFileUri?: string | null;
	termsOfService?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Requirement = {
	title?: string | null;
	documentationUri?: string | null;
	affectedRegionCodes?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_RestockingFee = {
	microPercent?: number | null;
	fixedFee?: Out_accounts_v1_Price | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ReturnShippingFee = {
	fixedFee?: Out_accounts_v1_Price | null;
	type?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Row = {
	cells?: Array<Out_accounts_v1_Value | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_SeasonalOverride = {
	endDate?: Out_accounts_v1_Date | null;
	returnDays?: number | null;
	returnUntilDate?: Out_accounts_v1_Date | null;
	label?: string | null;
	startDate?: Out_accounts_v1_Date | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Service = {
	deliveryCountries?: Array<string | null> | null;
	serviceName?: string | null;
	storeConfig?: Out_accounts_v1_StoreConfig | null;
	active?: boolean | null;
	deliveryTime?: Out_accounts_v1_DeliveryTime | null;
	minimumOrderValueTable?: Out_accounts_v1_MinimumOrderValueTable | null;
	minimumOrderValue?: Out_accounts_v1_Price | null;
	currencyCode?: string | null;
	shipmentType?: string | null;
	rateGroups?: Array<Out_accounts_v1_RateGroup | null> | null;
	loyaltyPrograms?: Array<Out_accounts_v1_LoyaltyProgram | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ShippingSettings = {
	services?: Array<Out_accounts_v1_Service | null> | null;
	name?: string | null;
	etag?: string | null;
	warehouses?: Array<Out_accounts_v1_Warehouse | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_ShortCode = {
	number?: string | null;
	regionCode?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_StoreCodeSetWithMov = {
	value?: Out_accounts_v1_Price | null;
	storeCodes?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_StoreConfig = {
	storeCodes?: Array<string | null> | null;
	cutoffConfig?: Out_accounts_v1_CutoffConfig | null;
	serviceRadius?: Out_accounts_v1_Distance | null;
	storeServiceType?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Table = {
	columnHeaders?: Out_accounts_v1_Headers | null;
	rowHeaders?: Out_accounts_v1_Headers | null;
	name?: string | null;
	rows?: Array<Out_accounts_v1_Row | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_TermsOfService = {
	regionCode?: string | null;
	fileUri?: string | null;
	external?: boolean | null;
	kind?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_TermsOfServiceAgreementState = {
	accepted?: Out_accounts_v1_Accepted | null;
	termsOfServiceKind?: string | null;
	required?: Out_accounts_v1_Required | null;
	name?: string | null;
	regionCode?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_TimeZone = {
	version?: string | null;
	id?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_TransitTable = {
	transitTimeLabels?: Array<string | null> | null;
	rows?: Array<Out_accounts_v1_TransitTimeRow | null> | null;
	postalCodeGroupNames?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_TransitTimeRow = {
	values?: Array<Out_accounts_v1_TransitTimeValue | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_TransitTimeValue = {
	minTransitDays?: number | null;
	maxTransitDays?: number | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_UriSettings = {
	cartUriTemplate?: string | null;
	checkoutUriTemplate?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_User = {
	name?: string | null;
	state?: string | null;
	accessRights?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Value = {
	subtable?: string | null;
	noShipping?: boolean | null;
	pricePercentage?: string | null;
	carrierRate?: string | null;
	flatRate?: Out_accounts_v1_Price | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Warehouse = {
	name?: string | null;
	shippingAddress?: Out_accounts_v1_Address | null;
	businessDayConfig?: Out_accounts_v1_BusinessDayConfig | null;
	cutoffTime?: Out_accounts_v1_WarehouseCutoffTime | null;
	handlingDays?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_WarehouseBasedDeliveryTime = {
	warehouse?: string | null;
	carrier?: string | null;
	carrierService?: string | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_WarehouseCutoffTime = {
	minute?: number | null;
	hour?: number | null;
	[key: string]: unknown;
};
export type Out_accounts_v1_Weight = {
	amountMicros?: string | null;
	unit?: string | null;
	[key: string]: unknown;
};
export type Out_conversions_v1_AttributionSettings = {
	attributionLookbackWindowDays?: number | null;
	attributionModel?: string | null;
	conversionType?: Array<Out_conversions_v1_ConversionType | null> | null;
	[key: string]: unknown;
};
export type Out_conversions_v1_ConversionSource = {
	expireTime?: string | null;
	state?: string | null;
	controller?: string | null;
	googleAnalyticsLink?: Out_conversions_v1_GoogleAnalyticsLink | null;
	merchantCenterDestination?: Out_conversions_v1_MerchantCenterDestination | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_conversions_v1_ConversionType = {
	report?: boolean | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_conversions_v1_Empty = { [key: string]: unknown };
export type Out_conversions_v1_GoogleAnalyticsLink = {
	attributionSettings?: Out_conversions_v1_AttributionSettings | null;
	propertyId?: string | null;
	property?: string | null;
	[key: string]: unknown;
};
export type Out_conversions_v1_ListConversionSourcesResponse = {
	nextPageToken?: string | null;
	conversionSources?: Array<Out_conversions_v1_ConversionSource | null> | null;
	[key: string]: unknown;
};
export type Out_conversions_v1_MerchantCenterDestination = {
	displayName?: string | null;
	currencyCode?: string | null;
	destination?: string | null;
	attributionSettings?: Out_conversions_v1_AttributionSettings | null;
	[key: string]: unknown;
};
export type Out_datasources_v1_DataSource = {
	regionalInventoryDataSource?: Out_datasources_v1_RegionalInventoryDataSource | null;
	input?: string | null;
	productReviewDataSource?: Out_datasources_v1_ProductReviewDataSource | null;
	primaryProductDataSource?: Out_datasources_v1_PrimaryProductDataSource | null;
	displayName?: string | null;
	dataSourceId?: string | null;
	promotionDataSource?: Out_datasources_v1_PromotionDataSource | null;
	merchantReviewDataSource?: Out_datasources_v1_MerchantReviewDataSource | null;
	localInventoryDataSource?: Out_datasources_v1_LocalInventoryDataSource | null;
	name?: string | null;
	fileInput?: Out_datasources_v1_FileInput | null;
	supplementalProductDataSource?: Out_datasources_v1_SupplementalProductDataSource | null;
	[key: string]: unknown;
};
export type Out_datasources_v1_DataSourceReference = {
	primaryDataSourceName?: string | null;
	self?: boolean | null;
	supplementalDataSourceName?: string | null;
	[key: string]: unknown;
};
export type Out_datasources_v1_DefaultRule = {
	takeFromDataSources?: Array<Out_datasources_v1_DataSourceReference | null> | null;
	[key: string]: unknown;
};
export type Out_datasources_v1_Destination = {
	destination?: string | null;
	state?: string | null;
	[key: string]: unknown;
};
export type Out_datasources_v1_Empty = { [key: string]: unknown };
export type Out_datasources_v1_FetchSettings = {
	dayOfMonth?: number | null;
	enabled?: boolean | null;
	fetchUri?: string | null;
	dayOfWeek?: string | null;
	frequency?: string | null;
	timeZone?: string | null;
	password?: string | null;
	timeOfDay?: Out_datasources_v1_TimeOfDay | null;
	username?: string | null;
	[key: string]: unknown;
};
export type Out_datasources_v1_FileInput = {
	fetchSettings?: Out_datasources_v1_FetchSettings | null;
	fileName?: string | null;
	fileInputType?: string | null;
	[key: string]: unknown;
};
export type Out_datasources_v1_FileUpload = {
	itemsUpdated?: string | null;
	issues?: Array<Out_datasources_v1_Issue | null> | null;
	name?: string | null;
	dataSourceId?: string | null;
	uploadTime?: string | null;
	itemsTotal?: string | null;
	processingState?: string | null;
	itemsCreated?: string | null;
	[key: string]: unknown;
};
export type Out_datasources_v1_Issue = {
	title?: string | null;
	severity?: string | null;
	code?: string | null;
	documentationUri?: string | null;
	count?: string | null;
	description?: string | null;
	[key: string]: unknown;
};
export type Out_datasources_v1_ListDataSourcesResponse = {
	dataSources?: Array<Out_datasources_v1_DataSource | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_datasources_v1_LocalInventoryDataSource = {
	feedLabel?: string | null;
	contentLanguage?: string | null;
	[key: string]: unknown;
};
export type Out_datasources_v1_MerchantReviewDataSource = {
	[key: string]: unknown;
};
export type Out_datasources_v1_PrimaryProductDataSource = {
	feedLabel?: string | null;
	defaultRule?: Out_datasources_v1_DefaultRule | null;
	contentLanguage?: string | null;
	legacyLocal?: boolean | null;
	destinations?: Array<Out_datasources_v1_Destination | null> | null;
	countries?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_datasources_v1_ProductReviewDataSource = {
	[key: string]: unknown;
};
export type Out_datasources_v1_PromotionDataSource = {
	targetCountry?: string | null;
	contentLanguage?: string | null;
	[key: string]: unknown;
};
export type Out_datasources_v1_RegionalInventoryDataSource = {
	feedLabel?: string | null;
	contentLanguage?: string | null;
	[key: string]: unknown;
};
export type Out_datasources_v1_SupplementalProductDataSource = {
	contentLanguage?: string | null;
	feedLabel?: string | null;
	referencingPrimaryDataSources?: Array<Out_datasources_v1_DataSourceReference | null> | null;
	[key: string]: unknown;
};
export type Out_datasources_v1_TimeOfDay = {
	nanos?: number | null;
	minutes?: number | null;
	seconds?: number | null;
	hours?: number | null;
	[key: string]: unknown;
};
export type Out_inventories_v1_CustomAttribute = {
	groupValues?: Array<Out_inventories_v1_CustomAttribute | null> | null;
	value?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_inventories_v1_Empty = { [key: string]: unknown };
export type Out_inventories_v1_Interval = {
	startTime?: string | null;
	endTime?: string | null;
	[key: string]: unknown;
};
export type Out_inventories_v1_InventoryLoyaltyProgram = {
	shippingLabel?: string | null;
	memberPriceEffectiveInterval?: Out_inventories_v1_Interval | null;
	tierLabel?: string | null;
	cashbackForFutureUse?: Out_inventories_v1_Price | null;
	loyaltyPoints?: string | null;
	price?: Out_inventories_v1_Price | null;
	programLabel?: string | null;
	[key: string]: unknown;
};
export type Out_inventories_v1_ListLocalInventoriesResponse = {
	localInventories?: Array<Out_inventories_v1_LocalInventory | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_inventories_v1_ListRegionalInventoriesResponse = {
	regionalInventories?: Array<Out_inventories_v1_RegionalInventory | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_inventories_v1_LocalInventory = {
	account?: string | null;
	storeCode?: string | null;
	base64EncodedName?: string | null;
	name?: string | null;
	localInventoryAttributes?: Out_inventories_v1_LocalInventoryAttributes | null;
	[key: string]: unknown;
};
export type Out_inventories_v1_LocalInventoryAttributes = {
	salePriceEffectiveDate?: Out_inventories_v1_Interval | null;
	localShippingLabel?: string | null;
	price?: Out_inventories_v1_Price | null;
	loyaltyPrograms?: Array<Out_inventories_v1_InventoryLoyaltyProgram | null> | null;
	instoreProductLocation?: string | null;
	availability?: string | null;
	customAttributes?: Array<Out_inventories_v1_CustomAttribute | null> | null;
	quantity?: string | null;
	pickupMethod?: string | null;
	pickupSla?: string | null;
	salePrice?: Out_inventories_v1_Price | null;
	[key: string]: unknown;
};
export type Out_inventories_v1_Price = {
	currencyCode?: string | null;
	amountMicros?: string | null;
	[key: string]: unknown;
};
export type Out_inventories_v1_RegionalInventory = {
	name?: string | null;
	account?: string | null;
	regionalInventoryAttributes?: Out_inventories_v1_RegionalInventoryAttributes | null;
	base64EncodedName?: string | null;
	region?: string | null;
	[key: string]: unknown;
};
export type Out_inventories_v1_RegionalInventoryAttributes = {
	price?: Out_inventories_v1_Price | null;
	salePrice?: Out_inventories_v1_Price | null;
	salePriceEffectiveDate?: Out_inventories_v1_Interval | null;
	loyaltyPrograms?: Array<Out_inventories_v1_InventoryLoyaltyProgram | null> | null;
	availability?: string | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_Action = {
	builtinSimpleAction?: Out_issueresolution_v1_BuiltInSimpleAction | null;
	buttonLabel?: string | null;
	isAvailable?: boolean | null;
	builtinUserInputAction?: Out_issueresolution_v1_BuiltInUserInputAction | null;
	reasons?: Array<Out_issueresolution_v1_Reason | null> | null;
	externalAction?: Out_issueresolution_v1_ExternalAction | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_ActionFlow = {
	label?: string | null;
	dialogMessage?: Out_issueresolution_v1_TextWithTooltip | null;
	inputs?: Array<Out_issueresolution_v1_InputField | null> | null;
	dialogButtonLabel?: string | null;
	id?: string | null;
	dialogTitle?: string | null;
	dialogCallout?: Out_issueresolution_v1_Callout | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_AdditionalContent = {
	title?: string | null;
	paragraphs?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_AggregateProductStatus = {
	itemLevelIssues?: Array<Out_issueresolution_v1_ItemLevelIssue | null> | null;
	name?: string | null;
	country?: string | null;
	stats?: Out_issueresolution_v1_Stats | null;
	reportingContext?: string | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_Breakdown = {
	regions?: Array<Out_issueresolution_v1_Region | null> | null;
	details?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_BuiltInSimpleAction = {
	attributeCode?: string | null;
	additionalContent?: Out_issueresolution_v1_AdditionalContent | null;
	type?: string | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_BuiltInUserInputAction = {
	actionContext?: string | null;
	flows?: Array<Out_issueresolution_v1_ActionFlow | null> | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_Callout = {
	fullMessage?: Out_issueresolution_v1_TextWithTooltip | null;
	styleHint?: string | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_CheckboxInput = { [key: string]: unknown };
export type Out_issueresolution_v1_ChoiceInput = {
	options?: Array<Out_issueresolution_v1_ChoiceInputOption | null> | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_ChoiceInputOption = {
	label?: Out_issueresolution_v1_TextWithTooltip | null;
	additionalInput?: Out_issueresolution_v1_InputField | null;
	id?: string | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_ExternalAction = {
	uri?: string | null;
	type?: string | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_Impact = {
	severity?: string | null;
	message?: string | null;
	breakdowns?: Array<Out_issueresolution_v1_Breakdown | null> | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_InputField = {
	choiceInput?: Out_issueresolution_v1_ChoiceInput | null;
	label?: Out_issueresolution_v1_TextWithTooltip | null;
	textInput?: Out_issueresolution_v1_TextInput | null;
	required?: boolean | null;
	id?: string | null;
	checkboxInput?: Out_issueresolution_v1_CheckboxInput | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_ItemLevelIssue = {
	detail?: string | null;
	productCount?: string | null;
	resolution?: string | null;
	documentationUri?: string | null;
	attribute?: string | null;
	severity?: string | null;
	description?: string | null;
	code?: string | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_ListAggregateProductStatusesResponse = {
	aggregateProductStatuses?: Array<Out_issueresolution_v1_AggregateProductStatus | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_Reason = {
	detail?: string | null;
	action?: Out_issueresolution_v1_Action | null;
	message?: string | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_Region = {
	code?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_RenderAccountIssuesResponse = {
	renderedIssues?: Array<Out_issueresolution_v1_RenderedIssue | null> | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_RenderProductIssuesResponse = {
	renderedIssues?: Array<Out_issueresolution_v1_RenderedIssue | null> | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_RenderedIssue = {
	title?: string | null;
	prerenderedContent?: string | null;
	prerenderedOutOfCourtDisputeSettlement?: string | null;
	actions?: Array<Out_issueresolution_v1_Action | null> | null;
	impact?: Out_issueresolution_v1_Impact | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_Stats = {
	pendingCount?: string | null;
	disapprovedCount?: string | null;
	expiringCount?: string | null;
	activeCount?: string | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_TextInput = {
	type?: string | null;
	additionalInfo?: Out_issueresolution_v1_TextWithTooltip | null;
	formatInfo?: string | null;
	ariaLabel?: string | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_TextWithTooltip = {
	simpleTooltipValue?: string | null;
	simpleValue?: string | null;
	tooltipIconStyle?: string | null;
	[key: string]: unknown;
};
export type Out_issueresolution_v1_TriggerActionResponse = {
	message?: string | null;
	[key: string]: unknown;
};
export type Out_loyaltycustomers_v1_AddressInfo = {
	familyName?: string | null;
	city?: string | null;
	regionCode?: string | null;
	state?: string | null;
	givenName?: string | null;
	postalCode?: string | null;
	[key: string]: unknown;
};
export type Out_loyaltycustomers_v1_LoyaltyCustomer = {
	userIdentifier?: Out_loyaltycustomers_v1_UserIdentifier | null;
	loyaltyTier?: string | null;
	pointBalance?: string | null;
	[key: string]: unknown;
};
export type Out_loyaltycustomers_v1_ManageLoyaltyCustomerMatchResponse = {
	loyaltyCustomer?: Out_loyaltycustomers_v1_LoyaltyCustomer | null;
	[key: string]: unknown;
};
export type Out_loyaltycustomers_v1_UserIdentifier = {
	emailAddress?: string | null;
	address?: Out_loyaltycustomers_v1_AddressInfo | null;
	phoneNumber?: string | null;
	[key: string]: unknown;
};
export type Out_notifications_v1_Empty = { [key: string]: unknown };
export type Out_notifications_v1_ListNotificationSubscriptionsResponse = {
	notificationSubscriptions?: Array<Out_notifications_v1_NotificationSubscription | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_notifications_v1_NotificationSubscription = {
	allManagedAccounts?: boolean | null;
	targetAccount?: string | null;
	callBackUri?: string | null;
	name?: string | null;
	registeredEvent?: string | null;
	[key: string]: unknown;
};
export type Out_ordertracking_v1_DateTime = {
	day?: number | null;
	minutes?: number | null;
	hours?: number | null;
	nanos?: number | null;
	timeZone?: Out_ordertracking_v1_TimeZone | null;
	year?: number | null;
	utcOffset?: string | null;
	month?: number | null;
	seconds?: number | null;
	[key: string]: unknown;
};
export type Out_ordertracking_v1_LineItemDetails = {
	gtins?: Array<string | null> | null;
	productTitle?: string | null;
	mpn?: string | null;
	productId?: string | null;
	quantity?: string | null;
	brand?: string | null;
	lineItemId?: string | null;
	[key: string]: unknown;
};
export type Out_ordertracking_v1_OrderTrackingSignal = {
	lineItems?: Array<Out_ordertracking_v1_LineItemDetails | null> | null;
	shipmentLineItemMapping?: Array<Out_ordertracking_v1_ShipmentLineItemMapping | null> | null;
	shippingInfo?: Array<Out_ordertracking_v1_ShippingInfo | null> | null;
	orderCreatedTime?: Out_ordertracking_v1_DateTime | null;
	merchantId?: string | null;
	customerShippingFee?: Out_ordertracking_v1_Price | null;
	orderId?: string | null;
	deliveryPostalCode?: string | null;
	deliveryRegionCode?: string | null;
	orderTrackingSignalId?: string | null;
	[key: string]: unknown;
};
export type Out_ordertracking_v1_Price = {
	currencyCode?: string | null;
	amountMicros?: string | null;
	[key: string]: unknown;
};
export type Out_ordertracking_v1_ShipmentLineItemMapping = {
	lineItemId?: string | null;
	shipmentId?: string | null;
	quantity?: string | null;
	[key: string]: unknown;
};
export type Out_ordertracking_v1_ShippingInfo = {
	shippingStatus?: string | null;
	latestDeliveryPromiseTime?: Out_ordertracking_v1_DateTime | null;
	originPostalCode?: string | null;
	carrier?: string | null;
	shippedTime?: Out_ordertracking_v1_DateTime | null;
	actualDeliveryTime?: Out_ordertracking_v1_DateTime | null;
	shipmentId?: string | null;
	trackingId?: string | null;
	originRegionCode?: string | null;
	earliestDeliveryPromiseTime?: Out_ordertracking_v1_DateTime | null;
	carrierService?: string | null;
	[key: string]: unknown;
};
export type Out_ordertracking_v1_TimeZone = {
	id?: string | null;
	version?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_AutomatedDiscounts = {
	gadPrice?: Out_products_v1_Price | null;
	priorPrice?: Out_products_v1_Price | null;
	priorPriceProgressive?: Out_products_v1_Price | null;
	[key: string]: unknown;
};
export type Out_products_v1_CarrierShipping = {
	postalCode?: string | null;
	fixedMaxTransitTime?: string | null;
	flatPrice?: Out_products_v1_Price | null;
	region?: string | null;
	carrierPrice?: string | null;
	maxHandlingTime?: string | null;
	country?: string | null;
	carrierPricePercentageAdjustment?: number | null;
	fixedMinTransitTime?: string | null;
	carrierTransitTime?: string | null;
	carrierPriceFlatAdjustment?: Out_products_v1_Price | null;
	minHandlingTime?: string | null;
	originPostalCode?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_CloudExportAdditionalProperties = {
	textValue?: Array<string | null> | null;
	boolValue?: boolean | null;
	minValue?: number | null;
	floatValue?: Array<number | null> | null;
	propertyName?: string | null;
	maxValue?: number | null;
	unitCode?: string | null;
	intValue?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_products_v1_Co2Emissions = {
	value?: string | null;
	unit?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_CustomAttribute = {
	name?: string | null;
	value?: string | null;
	groupValues?: Array<Out_products_v1_CustomAttribute | null> | null;
	[key: string]: unknown;
};
export type Out_products_v1_DestinationStatus = {
	pendingCountries?: Array<string | null> | null;
	disapprovedCountries?: Array<string | null> | null;
	approvedCountries?: Array<string | null> | null;
	reportingContext?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_DisplayAddress = {
	streetName?: string | null;
	streetNumber?: string | null;
	region?: string | null;
	postalCode?: string | null;
	city?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_Empty = { [key: string]: unknown };
export type Out_products_v1_EnergyConsumption = {
	value?: number | null;
	unit?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_FreeShippingThreshold = {
	priceThreshold?: Out_products_v1_Price | null;
	country?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_FuelConsumption = {
	unit?: string | null;
	value?: number | null;
	[key: string]: unknown;
};
export type Out_products_v1_HandlingCutoffTime = {
	country?: string | null;
	cutoffTimezone?: string | null;
	disableDeliveryAfterCutoff?: boolean | null;
	cutoffTime?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_Interval = {
	startTime?: string | null;
	endTime?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_ItemLevelIssue = {
	applicableCountries?: Array<string | null> | null;
	resolution?: string | null;
	description?: string | null;
	documentation?: string | null;
	code?: string | null;
	severity?: string | null;
	attribute?: string | null;
	detail?: string | null;
	reportingContext?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_LeaseTerm = {
	type?: string | null;
	durationUnit?: string | null;
	durationValue?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_ListProductsResponse = {
	nextPageToken?: string | null;
	products?: Array<Out_products_v1_Product | null> | null;
	[key: string]: unknown;
};
export type Out_products_v1_LoyaltyPoints = {
	name?: string | null;
	ratio?: number | null;
	pointsValue?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_LoyaltyProgram = {
	shippingLabel?: string | null;
	memberPriceEffectiveDate?: Out_products_v1_Interval | null;
	tierLabel?: string | null;
	cashbackForFutureUse?: Out_products_v1_Price | null;
	price?: Out_products_v1_Price | null;
	programLabel?: string | null;
	loyaltyPoints?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_Mileage = {
	value?: string | null;
	unit?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_PetPolicy = {
	petsAllowed?: boolean | null;
	petTypes?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_products_v1_PickupCost = {
	flatRate?: Out_products_v1_Price | null;
	freeThreshold?: Out_products_v1_Price | null;
	[key: string]: unknown;
};
export type Out_products_v1_Price = {
	currencyCode?: string | null;
	amountMicros?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_Product = {
	contentLanguage?: string | null;
	automatedDiscounts?: Out_products_v1_AutomatedDiscounts | null;
	dataSource?: string | null;
	customAttributes?: Array<Out_products_v1_CustomAttribute | null> | null;
	base64EncodedName?: string | null;
	archived?: boolean | null;
	productStatus?: Out_products_v1_ProductStatus | null;
	name?: string | null;
	productAttributes?: Out_products_v1_ProductAttributes | null;
	legacyLocal?: boolean | null;
	feedLabel?: string | null;
	offerId?: string | null;
	versionNumber?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_ProductAttributes = {
	productTypes?: Array<string | null> | null;
	isBundle?: boolean | null;
	customLabel1?: string | null;
	displayAdsSimilarIds?: Array<string | null> | null;
	salePriceEffectiveDate?: Out_products_v1_Interval | null;
	size?: string | null;
	brand?: string | null;
	lifestyleImageLinks?: Array<string | null> | null;
	specialtyHousingType?: string | null;
	productWeight?: Out_products_v1_ProductWeight | null;
	warranty?: Out_products_v1_Warranty | null;
	relatedProducts?: Array<Out_products_v1_RelatedProduct | null> | null;
	sellOnGoogleQuantity?: string | null;
	expirationDate?: string | null;
	fuelConsumption?: Out_products_v1_FuelConsumption | null;
	energyEfficiencyClass?: string | null;
	productWidth?: Out_products_v1_ProductDimension | null;
	availabilityDate?: string | null;
	returnPolicyLabel?: string | null;
	vehicleMandatoryInspectionIncluded?: boolean | null;
	productLength?: Out_products_v1_ProductDimension | null;
	imageLink?: string | null;
	propertyType?: string | null;
	maximumRetailPrice?: Out_products_v1_Price | null;
	pickupCost?: Out_products_v1_PickupCost | null;
	amenityFeature?: Array<string | null> | null;
	pattern?: string | null;
	minEnergyEfficiencyClass?: string | null;
	productFee?: Array<Out_products_v1_ProductFee | null> | null;
	utilitiesIncluded?: Array<string | null> | null;
	neighborhood?: string | null;
	price?: Out_products_v1_Price | null;
	mobileLinkTemplate?: string | null;
	availability?: string | null;
	customLabel2?: string | null;
	pickupSla?: string | null;
	pause?: string | null;
	productHeight?: Out_products_v1_ProductDimension | null;
	description?: string | null;
	promotionIds?: Array<string | null> | null;
	numberOfBedrooms?: number | null;
	emissionsStandard?: string | null;
	displayAdsId?: string | null;
	shippingLength?: Out_products_v1_ShippingDimension | null;
	mobileLink?: string | null;
	dateFirstRegistered?: string | null;
	vehicleAllInPrice?: Out_products_v1_Price | null;
	shipping?: Array<Out_products_v1_Shipping | null> | null;
	questionsAndAnswers?: Array<Out_products_v1_QuestionAndAnswer | null> | null;
	shippingTransitBusinessDays?: Array<Out_products_v1_ShippingBusinessDaysConfig | null> | null;
	itemGroupId?: string | null;
	freeShippingThreshold?: Array<Out_products_v1_FreeShippingThreshold | null> | null;
	additionalImageLinks?: Array<string | null> | null;
	shippingLabel?: string | null;
	customLabel4?: string | null;
	numberOfBathrooms?: number | null;
	disclosureDate?: string | null;
	sustainabilityIncentives?: Array<Out_products_v1_ProductSustainabilityIncentive | null> | null;
	autoPricingMinPrice?: Out_products_v1_Price | null;
	excludedDestinations?: Array<string | null> | null;
	minHandlingTime?: string | null;
	adsLabels?: Array<string | null> | null;
	installment?: Out_products_v1_ProductInstallment | null;
	productHighlights?: Array<string | null> | null;
	petPolicy?: Out_products_v1_PetPolicy | null;
	shippingHandlingBusinessDays?: Array<Out_products_v1_ShippingBusinessDaysConfig | null> | null;
	mileage?: Out_products_v1_Mileage | null;
	mpn?: string | null;
	externalSellerId?: string | null;
	productDetails?: Array<Out_products_v1_ProductDetail | null> | null;
	trim?: string | null;
	unitArea?: Out_products_v1_UnitArea | null;
	engine?: string | null;
	bodyStyle?: string | null;
	subscriptionCost?: Out_products_v1_SubscriptionCost | null;
	electricRange?: Out_products_v1_Mileage | null;
	adsGrouping?: string | null;
	googleProductCategory?: string | null;
	vehicleMsrp?: Out_products_v1_Price | null;
	shippingWeight?: Out_products_v1_ShippingWeight | null;
	carrierShipping?: Array<Out_products_v1_CarrierShipping | null> | null;
	shippingHeight?: Out_products_v1_ShippingDimension | null;
	numberOfUnits?: string | null;
	ageGroup?: string | null;
	unitPricingBaseMeasure?: Out_products_v1_UnitPricingBaseMeasure | null;
	includedDestinations?: Array<string | null> | null;
	shippingWidth?: Out_products_v1_ShippingDimension | null;
	propertyName?: string | null;
	displayAddress?: Out_products_v1_DisplayAddress | null;
	adult?: boolean | null;
	year?: string | null;
	structuredTitle?: Out_products_v1_StructuredTitle | null;
	multipack?: string | null;
	vin?: string | null;
	sizeSystem?: string | null;
	virtualModelLink?: string | null;
	longitude?: number | null;
	certifications?: Array<Out_products_v1_ProductCertification | null> | null;
	returns?: Array<Out_products_v1_Returns | null> | null;
	energyConsumption?: Out_products_v1_EnergyConsumption | null;
	itemGroupTitle?: string | null;
	latitude?: number | null;
	gtins?: Array<string | null> | null;
	identifierExists?: boolean | null;
	model?: string | null;
	videoLinks?: Array<string | null> | null;
	co2Emissions?: Out_products_v1_Co2Emissions | null;
	color?: string | null;
	vehicleExpenses?: Out_products_v1_Price | null;
	customLabel0?: string | null;
	variantOptions?: Array<Out_products_v1_VariantOption | null> | null;
	leaseTerm?: Out_products_v1_LeaseTerm | null;
	displayAdsValue?: number | null;
	maxEnergyEfficiencyClass?: string | null;
	gender?: string | null;
	title?: string | null;
	fuelConsumptionDischargedBattery?: Out_products_v1_FuelConsumption | null;
	canonicalLink?: string | null;
	shoppingAdsExcludedCountries?: Array<string | null> | null;
	shortTitle?: string | null;
	sizeTypes?: Array<string | null> | null;
	costOfGoodsSold?: Out_products_v1_Price | null;
	adsRedirect?: string | null;
	transitTimeLabel?: string | null;
	vehiclePriceType?: string | null;
	salePrice?: Out_products_v1_Price | null;
	structuredDescription?: Out_products_v1_StructuredDescription | null;
	documentLinks?: Array<string | null> | null;
	link?: string | null;
	material?: string | null;
	loyaltyPrograms?: Array<Out_products_v1_LoyaltyProgram | null> | null;
	maxHandlingTime?: string | null;
	popularityRank?: number | null;
	linkTemplate?: string | null;
	customLabel3?: string | null;
	displayAdsTitle?: string | null;
	minimumOrderValues?: Array<Out_products_v1_ProductMinimumOrderValue | null> | null;
	cloudExportAdditionalProperties?: Array<Out_products_v1_CloudExportAdditionalProperties | null> | null;
	handlingCutoffTimes?: Array<Out_products_v1_HandlingCutoffTime | null> | null;
	loyaltyPoints?: Out_products_v1_LoyaltyPoints | null;
	certifiedPreOwned?: boolean | null;
	displayAdsLink?: string | null;
	pickupMethod?: string | null;
	condition?: string | null;
	unitPricingMeasure?: Out_products_v1_UnitPricingMeasure | null;
	[key: string]: unknown;
};
export type Out_products_v1_ProductCertification = {
	certificationValue?: string | null;
	certificationAuthority?: string | null;
	certificationName?: string | null;
	certificationCode?: string | null;
	certificationLabelLink?: string | null;
	certificationDocumentLink?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_ProductDetail = {
	attributeName?: string | null;
	attributeValue?: string | null;
	sectionName?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_ProductDimension = {
	unit?: string | null;
	value?: number | null;
	[key: string]: unknown;
};
export type Out_products_v1_ProductFee = {
	amount?: Out_products_v1_Price | null;
	type?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_ProductInput = {
	product?: string | null;
	feedLabel?: string | null;
	base64EncodedName?: string | null;
	contentLanguage?: string | null;
	base64EncodedProduct?: string | null;
	productAttributes?: Out_products_v1_ProductAttributes | null;
	customAttributes?: Array<Out_products_v1_CustomAttribute | null> | null;
	offerId?: string | null;
	name?: string | null;
	legacyLocal?: boolean | null;
	versionNumber?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_ProductInstallment = {
	totalAmount?: Out_products_v1_Price | null;
	months?: string | null;
	amount?: Out_products_v1_Price | null;
	mileageAllowance?: Out_products_v1_Mileage | null;
	downpayment?: Out_products_v1_Price | null;
	annualPercentageRate?: number | null;
	creditType?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_ProductMinimumOrderValue = {
	surface?: string | null;
	price?: Out_products_v1_Price | null;
	service?: string | null;
	country?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_ProductStatus = {
	creationDate?: string | null;
	itemLevelIssues?: Array<Out_products_v1_ItemLevelIssue | null> | null;
	destinationStatuses?: Array<Out_products_v1_DestinationStatus | null> | null;
	lastUpdateDate?: string | null;
	googleExpirationDate?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_ProductSustainabilityIncentive = {
	amount?: Out_products_v1_Price | null;
	type?: string | null;
	percentage?: number | null;
	[key: string]: unknown;
};
export type Out_products_v1_ProductWeight = {
	unit?: string | null;
	value?: number | null;
	[key: string]: unknown;
};
export type Out_products_v1_QuestionAndAnswer = {
	answer?: string | null;
	question?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_RelatedProduct = {
	idType?: string | null;
	id?: string | null;
	relationshipType?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_Returns = {
	restockingPercentageFee?: number | null;
	shippingFee?: Out_products_v1_Price | null;
	windowType?: string | null;
	windowDays?: string | null;
	itemConditions?: Array<string | null> | null;
	policyUrl?: string | null;
	restockingFee?: Out_products_v1_Price | null;
	shippingFeeType?: string | null;
	outcomes?: Array<string | null> | null;
	methods?: Array<string | null> | null;
	countries?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_products_v1_Shipping = {
	handlingCutoffTimezone?: string | null;
	maxHandlingTime?: string | null;
	postalCode?: string | null;
	locationId?: string | null;
	loyaltyTierLabel?: string | null;
	minHandlingTime?: string | null;
	locationGroupName?: string | null;
	minTransitTime?: string | null;
	loyaltyProgramLabel?: string | null;
	maxTransitTime?: string | null;
	country?: string | null;
	price?: Out_products_v1_Price | null;
	handlingCutoffTime?: string | null;
	service?: string | null;
	region?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_ShippingBusinessDaysConfig = {
	businessDays?: string | null;
	country?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_ShippingDimension = {
	value?: number | null;
	unit?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_ShippingWeight = {
	unit?: string | null;
	value?: number | null;
	[key: string]: unknown;
};
export type Out_products_v1_StructuredDescription = {
	content?: string | null;
	digitalSourceType?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_StructuredTitle = {
	digitalSourceType?: string | null;
	content?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_SubscriptionCost = {
	amount?: Out_products_v1_Price | null;
	period?: string | null;
	periodLength?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_UnitArea = {
	unit?: string | null;
	value?: number | null;
	[key: string]: unknown;
};
export type Out_products_v1_UnitPricingBaseMeasure = {
	value?: string | null;
	unit?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_UnitPricingMeasure = {
	value?: number | null;
	unit?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_VariantOption = {
	value?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_products_v1_Warranty = {
	duration?: string | null;
	mileage?: Out_products_v1_Mileage | null;
	durationUnit?: string | null;
	[key: string]: unknown;
};
export type Out_promotions_v1_Attributes = {
	couponValueType?: string | null;
	storeApplicability?: string | null;
	googleProductCategories?: Array<string | null> | null;
	minimumPurchaseAmount?: Out_promotions_v1_Price | null;
	moneyOffAmount?: Out_promotions_v1_Price | null;
	storeCodesInclusion?: Array<string | null> | null;
	itemIdExclusion?: Array<string | null> | null;
	brandInclusion?: Array<string | null> | null;
	minimumPurchaseQuantity?: string | null;
	maxMoneyOffAmount?: Out_promotions_v1_Price | null;
	offerType?: string | null;
	itemIdInclusion?: Array<string | null> | null;
	brandExclusion?: Array<string | null> | null;
	productTypeInclusion?: Array<string | null> | null;
	storeCodesExclusion?: Array<string | null> | null;
	limitQuantity?: string | null;
	customRedemptionRestriction?: string | null;
	freeGiftItemId?: string | null;
	freeGiftDescription?: string | null;
	longTitle?: string | null;
	limitValue?: Out_promotions_v1_Price | null;
	eventApplicability?: string | null;
	productTypeExclusion?: Array<string | null> | null;
	regionIdInclusion?: Array<string | null> | null;
	genericRedemptionCode?: string | null;
	itemGroupIdInclusion?: Array<string | null> | null;
	promotionEffectiveTimePeriod?: Out_promotions_v1_Interval | null;
	percentOff?: string | null;
	minPercentOff?: string | null;
	audience?: string | null;
	minMoneyOffAmount?: Out_promotions_v1_Price | null;
	maxDiscountAmount?: Out_promotions_v1_Price | null;
	maxPercentOff?: string | null;
	promotionUrl?: string | null;
	freeGiftValue?: Out_promotions_v1_Price | null;
	promotionDestinations?: Array<string | null> | null;
	itemGroupIdExclusion?: Array<string | null> | null;
	getThisQuantityDiscounted?: string | null;
	promotionDisplayTimePeriod?: Out_promotions_v1_Interval | null;
	redemptionRestriction?: string | null;
	productApplicability?: string | null;
	[key: string]: unknown;
};
export type Out_promotions_v1_CustomAttribute = {
	groupValues?: Array<Out_promotions_v1_CustomAttribute | null> | null;
	value?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_promotions_v1_DestinationStatus = {
	reportingContext?: string | null;
	status?: string | null;
	[key: string]: unknown;
};
export type Out_promotions_v1_Interval = {
	startTime?: string | null;
	endTime?: string | null;
	[key: string]: unknown;
};
export type Out_promotions_v1_ItemLevelIssue = {
	documentation?: string | null;
	description?: string | null;
	detail?: string | null;
	resolution?: string | null;
	severity?: string | null;
	attribute?: string | null;
	applicableCountries?: Array<string | null> | null;
	reportingContext?: string | null;
	code?: string | null;
	[key: string]: unknown;
};
export type Out_promotions_v1_ListPromotionsResponse = {
	nextPageToken?: string | null;
	promotions?: Array<Out_promotions_v1_Promotion | null> | null;
	[key: string]: unknown;
};
export type Out_promotions_v1_Price = {
	currencyCode?: string | null;
	amountMicros?: string | null;
	[key: string]: unknown;
};
export type Out_promotions_v1_Promotion = {
	contentLanguage?: string | null;
	targetCountry?: string | null;
	dataSource?: string | null;
	customAttributes?: Array<Out_promotions_v1_CustomAttribute | null> | null;
	promotionId?: string | null;
	redemptionChannel?: Array<string | null> | null;
	versionNumber?: string | null;
	promotionStatus?: Out_promotions_v1_PromotionStatus | null;
	attributes?: Out_promotions_v1_Attributes | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_promotions_v1_PromotionStatus = {
	itemLevelIssues?: Array<Out_promotions_v1_ItemLevelIssue | null> | null;
	lastUpdateDate?: string | null;
	destinationStatuses?: Array<Out_promotions_v1_DestinationStatus | null> | null;
	creationDate?: string | null;
	[key: string]: unknown;
};
export type Out_quota_v1_AccountLimit = {
	name?: string | null;
	products?: Out_quota_v1_ProductLimit | null;
	[key: string]: unknown;
};
export type Out_quota_v1_ListAccountLimitsResponse = {
	accountLimits?: Array<Out_quota_v1_AccountLimit | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_quota_v1_ListQuotaGroupsResponse = {
	nextPageToken?: string | null;
	quotaGroups?: Array<Out_quota_v1_QuotaGroup | null> | null;
	[key: string]: unknown;
};
export type Out_quota_v1_MethodDetails = {
	subapi?: string | null;
	method?: string | null;
	version?: string | null;
	path?: string | null;
	[key: string]: unknown;
};
export type Out_quota_v1_ProductLimit = {
	scope?: string | null;
	limit?: string | null;
	[key: string]: unknown;
};
export type Out_quota_v1_QuotaGroup = {
	methodDetails?: Array<Out_quota_v1_MethodDetails | null> | null;
	quotaUsage?: string | null;
	name?: string | null;
	quotaMinuteLimit?: string | null;
	quotaLimit?: string | null;
	[key: string]: unknown;
};
export type Out_reports_v1_BestSellersBrandView = {
	reportCategoryId?: string | null;
	reportGranularity?: string | null;
	previousRank?: string | null;
	reportDate?: Out_reports_v1_Date | null;
	brand?: string | null;
	relativeDemandChange?: string | null;
	relativeDemand?: string | null;
	rank?: string | null;
	previousRelativeDemand?: string | null;
	reportCountryCode?: string | null;
	[key: string]: unknown;
};
export type Out_reports_v1_BestSellersProductClusterView = {
	categoryL3?: string | null;
	variantGtins?: Array<string | null> | null;
	reportCategoryId?: string | null;
	categoryL4?: string | null;
	previousRelativeDemand?: string | null;
	title?: string | null;
	categoryL1?: string | null;
	categoryL2?: string | null;
	brandInventoryStatus?: string | null;
	inventoryStatus?: string | null;
	relativeDemand?: string | null;
	brand?: string | null;
	reportDate?: Out_reports_v1_Date | null;
	reportGranularity?: string | null;
	relativeDemandChange?: string | null;
	rank?: string | null;
	categoryL5?: string | null;
	previousRank?: string | null;
	reportCountryCode?: string | null;
	[key: string]: unknown;
};
export type Out_reports_v1_CompetitiveVisibilityBenchmarkView = {
	reportCategoryId?: string | null;
	yourDomainVisibilityTrend?: number | null;
	date?: Out_reports_v1_Date | null;
	reportCountryCode?: string | null;
	categoryBenchmarkVisibilityTrend?: number | null;
	trafficSource?: string | null;
	[key: string]: unknown;
};
export type Out_reports_v1_CompetitiveVisibilityCompetitorView = {
	higherPositionRate?: number | null;
	date?: Out_reports_v1_Date | null;
	reportCategoryId?: string | null;
	adsOrganicRatio?: number | null;
	pageOverlapRate?: number | null;
	reportCountryCode?: string | null;
	relativeVisibility?: number | null;
	isYourDomain?: boolean | null;
	rank?: string | null;
	domain?: string | null;
	trafficSource?: string | null;
	[key: string]: unknown;
};
export type Out_reports_v1_CompetitiveVisibilityTopMerchantView = {
	isYourDomain?: boolean | null;
	pageOverlapRate?: number | null;
	higherPositionRate?: number | null;
	trafficSource?: string | null;
	rank?: string | null;
	domain?: string | null;
	date?: Out_reports_v1_Date | null;
	reportCategoryId?: string | null;
	reportCountryCode?: string | null;
	adsOrganicRatio?: number | null;
	[key: string]: unknown;
};
export type Out_reports_v1_Date = {
	year?: number | null;
	month?: number | null;
	day?: number | null;
	[key: string]: unknown;
};
export type Out_reports_v1_IssueSeverityPerReportingContext = {
	demotedCountries?: Array<string | null> | null;
	disapprovedCountries?: Array<string | null> | null;
	reportingContext?: string | null;
	[key: string]: unknown;
};
export type Out_reports_v1_ItemIssue = {
	severity?: Out_reports_v1_ItemIssueSeverity | null;
	resolution?: string | null;
	type?: Out_reports_v1_ItemIssueType | null;
	[key: string]: unknown;
};
export type Out_reports_v1_ItemIssueSeverity = {
	severityPerReportingContext?: Array<Out_reports_v1_IssueSeverityPerReportingContext | null> | null;
	aggregatedSeverity?: string | null;
	[key: string]: unknown;
};
export type Out_reports_v1_ItemIssueType = {
	canonicalAttribute?: string | null;
	code?: string | null;
	[key: string]: unknown;
};
export type Out_reports_v1_NonProductPerformanceView = {
	impressions?: string | null;
	clickThroughRate?: number | null;
	date?: Out_reports_v1_Date | null;
	clicks?: string | null;
	week?: Out_reports_v1_Date | null;
	[key: string]: unknown;
};
export type Out_reports_v1_Price = {
	currencyCode?: string | null;
	amountMicros?: string | null;
	[key: string]: unknown;
};
export type Out_reports_v1_PriceCompetitivenessProductView = {
	id?: string | null;
	price?: Out_reports_v1_Price | null;
	benchmarkPrice?: Out_reports_v1_Price | null;
	reportCountryCode?: string | null;
	brand?: string | null;
	categoryL5?: string | null;
	productTypeL1?: string | null;
	title?: string | null;
	productTypeL5?: string | null;
	offerId?: string | null;
	productTypeL3?: string | null;
	productTypeL4?: string | null;
	categoryL4?: string | null;
	categoryL1?: string | null;
	categoryL2?: string | null;
	productTypeL2?: string | null;
	categoryL3?: string | null;
	[key: string]: unknown;
};
export type Out_reports_v1_PriceInsightsProductView = {
	effectiveness?: string | null;
	productTypeL3?: string | null;
	productTypeL4?: string | null;
	title?: string | null;
	categoryL4?: string | null;
	price?: Out_reports_v1_Price | null;
	categoryL1?: string | null;
	categoryL2?: string | null;
	categoryL3?: string | null;
	brand?: string | null;
	productTypeL2?: string | null;
	predictedImpressionsChangeFraction?: number | null;
	offerId?: string | null;
	categoryL5?: string | null;
	id?: string | null;
	productTypeL5?: string | null;
	predictedConversionsChangeFraction?: number | null;
	predictedClicksChangeFraction?: number | null;
	suggestedPrice?: Out_reports_v1_Price | null;
	productTypeL1?: string | null;
	[key: string]: unknown;
};
export type Out_reports_v1_ProductPerformanceView = {
	impressions?: string | null;
	productTypeL5?: string | null;
	productTypeL1?: string | null;
	storeType?: string | null;
	customLabel1?: string | null;
	conversionValue?: Out_reports_v1_Price | null;
	clickThroughRate?: number | null;
	categoryL1?: string | null;
	customLabel4?: string | null;
	customLabel3?: string | null;
	week?: Out_reports_v1_Date | null;
	marketingMethod?: string | null;
	network?: string | null;
	customLabel2?: string | null;
	date?: Out_reports_v1_Date | null;
	productTypeL4?: string | null;
	title?: string | null;
	clicks?: string | null;
	conversions?: number | null;
	customerCountryCode?: string | null;
	categoryL3?: string | null;
	brand?: string | null;
	conversionRate?: number | null;
	categoryL4?: string | null;
	categoryL2?: string | null;
	customLabel0?: string | null;
	categoryL5?: string | null;
	productTypeL2?: string | null;
	offerId?: string | null;
	productTypeL3?: string | null;
	[key: string]: unknown;
};
export type Out_reports_v1_ProductView = {
	condition?: string | null;
	productTypeL2?: string | null;
	gtin?: Array<string | null> | null;
	categoryL1?: string | null;
	productTypeL3?: string | null;
	brand?: string | null;
	expirationDate?: Out_reports_v1_Date | null;
	id?: string | null;
	shippingLabel?: string | null;
	channel?: string | null;
	availability?: string | null;
	title?: string | null;
	clickPotential?: string | null;
	languageCode?: string | null;
	feedLabel?: string | null;
	creationTime?: string | null;
	categoryL3?: string | null;
	categoryL2?: string | null;
	thumbnailLink?: string | null;
	clickPotentialRank?: string | null;
	productTypeL4?: string | null;
	categoryL4?: string | null;
	aggregatedReportingContextStatus?: string | null;
	categoryL5?: string | null;
	productTypeL5?: string | null;
	itemGroupId?: string | null;
	productTypeL1?: string | null;
	offerId?: string | null;
	itemIssues?: Array<Out_reports_v1_ItemIssue | null> | null;
	price?: Out_reports_v1_Price | null;
	statusPerReportingContext?: Array<Out_reports_v1_StatusPerReportingContext | null> | null;
	reportingContext?: string | null;
	[key: string]: unknown;
};
export type Out_reports_v1_ReportRow = {
	youtubeIndividualCampaignStatsView?: Out_reports_v1_YoutubeIndividualCampaignStatsView | null;
	youtubeCreatorPerformanceView?: Out_reports_v1_YoutubeCreatorPerformanceView | null;
	productPerformanceView?: Out_reports_v1_ProductPerformanceView | null;
	bestSellersBrandView?: Out_reports_v1_BestSellersBrandView | null;
	competitiveVisibilityTopMerchantView?: Out_reports_v1_CompetitiveVisibilityTopMerchantView | null;
	youtubeContentPerformanceView?: Out_reports_v1_YoutubeContentPerformanceView | null;
	youtubeCampaignsStatsView?: Out_reports_v1_YoutubeCampaignsStatsView | null;
	nonProductPerformanceView?: Out_reports_v1_NonProductPerformanceView | null;
	youtubeProductTaggedStatsView?: Out_reports_v1_YoutubeProductTaggedStatsView | null;
	youtubeCampaignVideosStatsView?: Out_reports_v1_YoutubeCampaignVideosStatsView | null;
	bestSellersProductClusterView?: Out_reports_v1_BestSellersProductClusterView | null;
	competitiveVisibilityCompetitorView?: Out_reports_v1_CompetitiveVisibilityCompetitorView | null;
	productView?: Out_reports_v1_ProductView | null;
	youtubeProductSoldStatsView?: Out_reports_v1_YoutubeProductSoldStatsView | null;
	competitiveVisibilityBenchmarkView?: Out_reports_v1_CompetitiveVisibilityBenchmarkView | null;
	priceInsightsProductView?: Out_reports_v1_PriceInsightsProductView | null;
	youtubeCampaignProductsStatsView?: Out_reports_v1_YoutubeCampaignProductsStatsView | null;
	priceCompetitivenessProductView?: Out_reports_v1_PriceCompetitivenessProductView | null;
	[key: string]: unknown;
};
export type Out_reports_v1_SearchResponse = {
	nextPageToken?: string | null;
	results?: Array<Out_reports_v1_ReportRow | null> | null;
	[key: string]: unknown;
};
export type Out_reports_v1_StatusPerReportingContext = {
	pendingCountries?: Array<string | null> | null;
	disapprovedCountries?: Array<string | null> | null;
	approvedCountries?: Array<string | null> | null;
	reportingContext?: string | null;
	[key: string]: unknown;
};
export type Out_reports_v1_YoutubeCampaignProductsStatsView = {
	productTitle?: string | null;
	date?: Out_reports_v1_Date | null;
	videoId?: string | null;
	impressions?: string | null;
	orders?: string | null;
	channelTitle?: string | null;
	videoTitle?: string | null;
	netSales?: Out_reports_v1_Price | null;
	contentType?: string | null;
	commissions?: Out_reports_v1_Price | null;
	views?: string | null;
	clicks?: string | null;
	grossSales?: Out_reports_v1_Price | null;
	videoUrl?: string | null;
	campaignId?: string | null;
	conversionRate?: number | null;
	[key: string]: unknown;
};
export type Out_reports_v1_YoutubeCampaignVideosStatsView = {
	commissions?: Out_reports_v1_Price | null;
	channelId?: string | null;
	contentType?: string | null;
	videoId?: string | null;
	clicks?: string | null;
	netSales?: Out_reports_v1_Price | null;
	conversionRate?: number | null;
	grossSales?: Out_reports_v1_Price | null;
	impressions?: string | null;
	productTitles?: string | null;
	campaignId?: string | null;
	orders?: string | null;
	views?: string | null;
	videoTitle?: string | null;
	date?: Out_reports_v1_Date | null;
	[key: string]: unknown;
};
export type Out_reports_v1_YoutubeCampaignsStatsView = {
	startDate?: Out_reports_v1_Date | null;
	clicks?: string | null;
	grossSales?: Out_reports_v1_Price | null;
	campaignName?: string | null;
	commissions?: Out_reports_v1_Price | null;
	activeCreators?: string | null;
	conversionRate?: number | null;
	campaignId?: string | null;
	netSales?: Out_reports_v1_Price | null;
	views?: string | null;
	orders?: string | null;
	impressions?: string | null;
	date?: Out_reports_v1_Date | null;
	endDate?: Out_reports_v1_Date | null;
	[key: string]: unknown;
};
export type Out_reports_v1_YoutubeContentPerformanceView = {
	subscriberCount?: string | null;
	sellerCommissions?: Out_reports_v1_Price | null;
	channelId?: string | null;
	channelTitle?: string | null;
	views?: string | null;
	publishedDate?: Out_reports_v1_Date | null;
	taggedProductIds?: Array<string | null> | null;
	videoId?: string | null;
	grossSales?: Out_reports_v1_Price | null;
	conversionRate?: number | null;
	clicks?: string | null;
	impressions?: string | null;
	orders?: string | null;
	netSales?: Out_reports_v1_Price | null;
	platformCommissions?: Out_reports_v1_Price | null;
	accountId?: string | null;
	date?: Out_reports_v1_Date | null;
	contentType?: string | null;
	title?: string | null;
	commissions?: Out_reports_v1_Price | null;
	[key: string]: unknown;
};
export type Out_reports_v1_YoutubeCreatorPerformanceView = {
	clicks?: string | null;
	title?: string | null;
	date?: Out_reports_v1_Date | null;
	grossSales?: Out_reports_v1_Price | null;
	subscriberCount?: string | null;
	netSales?: Out_reports_v1_Price | null;
	channelId?: string | null;
	views?: string | null;
	conversionRate?: number | null;
	orders?: string | null;
	commissions?: Out_reports_v1_Price | null;
	[key: string]: unknown;
};
export type Out_reports_v1_YoutubeIndividualCampaignStatsView = {
	netSales?: Out_reports_v1_Price | null;
	commissions?: Out_reports_v1_Price | null;
	conversionRate?: number | null;
	campaignId?: string | null;
	grossSales?: Out_reports_v1_Price | null;
	clicks?: string | null;
	impressions?: string | null;
	orders?: string | null;
	shortsCount?: string | null;
	channelTitle?: string | null;
	videoCount?: string | null;
	storyCount?: string | null;
	productTitles?: string | null;
	channelId?: string | null;
	date?: Out_reports_v1_Date | null;
	views?: string | null;
	liveCount?: string | null;
	channelAvatarUri?: string | null;
	[key: string]: unknown;
};
export type Out_reports_v1_YoutubeProductSoldStatsView = {
	orders?: string | null;
	netSales?: Out_reports_v1_Price | null;
	grossSales?: Out_reports_v1_Price | null;
	commissions?: Out_reports_v1_Price | null;
	productType?: string | null;
	date?: Out_reports_v1_Date | null;
	offerId?: string | null;
	title?: string | null;
	[key: string]: unknown;
};
export type Out_reports_v1_YoutubeProductTaggedStatsView = {
	impressions?: string | null;
	taggedVideoCount?: string | null;
	title?: string | null;
	offerId?: string | null;
	clicks?: string | null;
	taggedCreatorCount?: string | null;
	orders?: string | null;
	grossSales?: Out_reports_v1_Price | null;
	commissions?: Out_reports_v1_Price | null;
	netSales?: Out_reports_v1_Price | null;
	views?: string | null;
	productType?: string | null;
	conversionRate?: number | null;
	date?: Out_reports_v1_Date | null;
	[key: string]: unknown;
};

export type GoogleMerchantCenterEndpointOutputs = {
	'accounts.createAndConfigure': Out_accounts_v1_Account | null;
	'accounts.createTestAccount': Out_accounts_v1_Account | null;
	'accounts.delete': Out_accounts_v1_Empty;
	'accounts.get': Out_accounts_v1_Account | null;
	'accounts.list': Out_accounts_v1_ListAccountsResponse | null;
	'accounts.listSubaccounts': Out_accounts_v1_ListSubAccountsResponse | null;
	'accounts.patch': Out_accounts_v1_Account | null;
	'aggregateProductStatuses.list': Out_issueresolution_v1_ListAggregateProductStatusesResponse | null;
	'autofeedSettings.get': Out_accounts_v1_AutofeedSettings | null;
	'autofeedSettings.update': Out_accounts_v1_AutofeedSettings | null;
	'automaticImprovements.get': Out_accounts_v1_AutomaticImprovements | null;
	'automaticImprovements.update': Out_accounts_v1_AutomaticImprovements | null;
	'businessIdentity.get': Out_accounts_v1_BusinessIdentity | null;
	'businessIdentity.update': Out_accounts_v1_BusinessIdentity | null;
	'businessInfo.get': Out_accounts_v1_BusinessInfo | null;
	'businessInfo.update': Out_accounts_v1_BusinessInfo | null;
	'checkoutSettings.create': Out_accounts_v1_CheckoutSettings | null;
	'checkoutSettings.deleteCheckoutSettings': Out_accounts_v1_Empty;
	'checkoutSettings.get': Out_accounts_v1_CheckoutSettings | null;
	'checkoutSettings.update': Out_accounts_v1_CheckoutSettings | null;
	'conversionSources.create': Out_conversions_v1_ConversionSource | null;
	'conversionSources.delete': Out_conversions_v1_Empty;
	'conversionSources.get': Out_conversions_v1_ConversionSource | null;
	'conversionSources.list': Out_conversions_v1_ListConversionSourcesResponse | null;
	'conversionSources.patch': Out_conversions_v1_ConversionSource | null;
	'conversionSources.undelete': Out_conversions_v1_ConversionSource | null;
	'dataSources.create': Out_datasources_v1_DataSource | null;
	'dataSources.delete': Out_datasources_v1_Empty;
	'dataSources.fetch': Out_datasources_v1_Empty;
	'dataSources.get': Out_datasources_v1_DataSource | null;
	'dataSources.list': Out_datasources_v1_ListDataSourcesResponse | null;
	'dataSources.patch': Out_datasources_v1_DataSource | null;
	'developerRegistration.get': Out_accounts_v1_DeveloperRegistration | null;
	'developerRegistration.getAccountForGcpRegistration': Out_accounts_v1_GetAccountForGcpRegistrationResponse | null;
	'developerRegistration.registerGcp': Out_accounts_v1_DeveloperRegistration | null;
	'developerRegistration.unregisterGcp': Out_accounts_v1_Empty;
	'emailPreferences.get': Out_accounts_v1_EmailPreferences | null;
	'emailPreferences.update': Out_accounts_v1_EmailPreferences | null;
	'fileUploads.get': Out_datasources_v1_FileUpload | null;
	'gbpAccounts.linkGbpAccount': Out_accounts_v1_LinkGbpAccountResponse | null;
	'gbpAccounts.list': Out_accounts_v1_ListGbpAccountsResponse | null;
	'homepage.claim': Out_accounts_v1_Homepage | null;
	'homepage.get': Out_accounts_v1_Homepage | null;
	'homepage.unclaim': Out_accounts_v1_Homepage | null;
	'homepage.update': Out_accounts_v1_Homepage | null;
	'issueResolution.renderAccountIssues': Out_issueresolution_v1_RenderAccountIssuesResponse | null;
	'issueResolution.renderProductIssues': Out_issueresolution_v1_RenderProductIssuesResponse | null;
	'issueResolution.triggerAction': Out_issueresolution_v1_TriggerActionResponse | null;
	'issues.list': Out_accounts_v1_ListAccountIssuesResponse | null;
	'lfpProviders.find': Out_accounts_v1_FindLfpProvidersResponse | null;
	'lfpProviders.linkLfpProvider': Out_accounts_v1_LinkLfpProviderResponse | null;
	'limits.get': Out_quota_v1_AccountLimit | null;
	'limits.list': Out_quota_v1_ListAccountLimitsResponse | null;
	'localInventories.delete': Out_inventories_v1_Empty;
	'localInventories.insert': Out_inventories_v1_LocalInventory | null;
	'localInventories.list': Out_inventories_v1_ListLocalInventoriesResponse | null;
	'loyaltyCustomers.manage': Out_loyaltycustomers_v1_ManageLoyaltyCustomerMatchResponse | null;
	'me.verifySelf': Out_accounts_v1_User | null;
	'notificationSubscriptions.create': Out_notifications_v1_NotificationSubscription | null;
	'notificationSubscriptions.delete': Out_notifications_v1_Empty;
	'notificationSubscriptions.get': Out_notifications_v1_NotificationSubscription | null;
	'notificationSubscriptions.list': Out_notifications_v1_ListNotificationSubscriptionsResponse | null;
	'notificationSubscriptions.patch': Out_notifications_v1_NotificationSubscription | null;
	'omnichannelSettings.create': Out_accounts_v1_OmnichannelSetting | null;
	'omnichannelSettings.get': Out_accounts_v1_OmnichannelSetting | null;
	'omnichannelSettings.list': Out_accounts_v1_ListOmnichannelSettingsResponse | null;
	'omnichannelSettings.patch': Out_accounts_v1_OmnichannelSetting | null;
	'omnichannelSettings.requestInventoryVerification': Out_accounts_v1_RequestInventoryVerificationResponse | null;
	'onlineReturnPolicies.create': Out_accounts_v1_OnlineReturnPolicy | null;
	'onlineReturnPolicies.delete': Out_accounts_v1_Empty;
	'onlineReturnPolicies.get': Out_accounts_v1_OnlineReturnPolicy | null;
	'onlineReturnPolicies.list': Out_accounts_v1_ListOnlineReturnPoliciesResponse | null;
	'orderTrackingSignals.create': Out_ordertracking_v1_OrderTrackingSignal | null;
	'productInputs.delete': Out_products_v1_Empty;
	'productInputs.insert': Out_products_v1_ProductInput | null;
	'productInputs.patch': Out_products_v1_ProductInput | null;
	'products.get': Out_products_v1_Product | null;
	'products.list': Out_products_v1_ListProductsResponse | null;
	'programs.disable': Out_accounts_v1_Program | null;
	'programs.enable': Out_accounts_v1_Program | null;
	'programs.get': Out_accounts_v1_Program | null;
	'programs.list': Out_accounts_v1_ListProgramsResponse | null;
	'promotions.get': Out_promotions_v1_Promotion | null;
	'promotions.insert': Out_promotions_v1_Promotion | null;
	'promotions.list': Out_promotions_v1_ListPromotionsResponse | null;
	'quotas.list': Out_quota_v1_ListQuotaGroupsResponse | null;
	'regionalInventories.delete': Out_inventories_v1_Empty;
	'regionalInventories.insert': Out_inventories_v1_RegionalInventory | null;
	'regionalInventories.list': Out_inventories_v1_ListRegionalInventoriesResponse | null;
	'regions.batchCreate': Out_accounts_v1_BatchCreateRegionsResponse | null;
	'regions.batchUpdate': Out_accounts_v1_BatchUpdateRegionsResponse | null;
	'regions.create': Out_accounts_v1_Region | null;
	'regions.delete': Out_accounts_v1_Empty;
	'regions.deleteMany': Out_accounts_v1_Empty;
	'regions.get': Out_accounts_v1_Region | null;
	'regions.list': Out_accounts_v1_ListRegionsResponse | null;
	'regions.patch': Out_accounts_v1_Region | null;
	'relationships.get': Out_accounts_v1_AccountRelationship | null;
	'relationships.list': Out_accounts_v1_ListAccountRelationshipsResponse | null;
	'relationships.patch': Out_accounts_v1_AccountRelationship | null;
	'reports.search': Out_reports_v1_SearchResponse | null;
	'services.approve': Out_accounts_v1_AccountService | null;
	'services.get': Out_accounts_v1_AccountService | null;
	'services.list': Out_accounts_v1_ListAccountServicesResponse | null;
	'services.propose': Out_accounts_v1_AccountService | null;
	'services.reject': Out_accounts_v1_Empty;
	'shippingSettings.get': Out_accounts_v1_ShippingSettings | null;
	'shippingSettings.insert': Out_accounts_v1_ShippingSettings | null;
	'termsOfService.accept': Out_accounts_v1_AcceptTermsOfServiceResponse | null;
	'termsOfService.get': Out_accounts_v1_TermsOfService | null;
	'termsOfService.retrieveLatest': Out_accounts_v1_TermsOfService | null;
	'termsOfServiceAgreementStates.get': Out_accounts_v1_TermsOfServiceAgreementState | null;
	'termsOfServiceAgreementStates.retrieveForApplication': Out_accounts_v1_TermsOfServiceAgreementState | null;
	'users.create': Out_accounts_v1_User | null;
	'users.delete': Out_accounts_v1_Empty;
	'users.get': Out_accounts_v1_User | null;
	'users.list': Out_accounts_v1_ListUsersResponse | null;
	'users.patch': Out_accounts_v1_User | null;
};

export type OperationId = keyof GoogleMerchantCenterEndpointInputs;
export {
	inputSchemas as GoogleMerchantCenterEndpointInputSchemas,
	outputSchemas as GoogleMerchantCenterEndpointOutputSchemas,
} from './schemas';
