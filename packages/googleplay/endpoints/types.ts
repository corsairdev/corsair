// Generated from Google Discovery documents.
export type In_androidpublisher_AcquisitionTargetingRule = {
	scope: In_androidpublisher_TargetingRuleScope;
};
export type In_androidpublisher_ActivateBasePlanRequest = {
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	productId: string;
	basePlanId: string;
	packageName: string;
};
export type In_androidpublisher_ActivateOneTimeProductOfferRequest = {
	packageName: string;
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	productId: string;
	offerId: string;
	purchaseOptionId: string;
};
export type In_androidpublisher_ActivatePurchaseOptionRequest = {
	packageName: string;
	productId: string;
	purchaseOptionId: string;
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
};
export type In_androidpublisher_ActivateSubscriptionOfferRequest = {
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	packageName: string;
	productId: string;
	offerId: string;
	basePlanId: string;
};
export type In_androidpublisher_AllUsers = { isAllUsersRequested: boolean };
export type In_androidpublisher_AndroidSdks = { sdkLevels?: Array<string> };
export type In_androidpublisher_AppVersionList = {
	versionCodes?: Array<string>;
};
export type In_androidpublisher_AppVersionRange = {
	versionCodeEnd?: string;
	versionCodeStart?: string;
};
export type In_androidpublisher_AutoRenewingBasePlanType = {
	legacyCompatibleSubscriptionOfferId?: string;
	legacyCompatible?: boolean;
	prorationMode?:
		| 'SUBSCRIPTION_PRORATION_MODE_UNSPECIFIED'
		| 'SUBSCRIPTION_PRORATION_MODE_CHARGE_ON_NEXT_BILLING_DATE'
		| 'SUBSCRIPTION_PRORATION_MODE_CHARGE_FULL_PRICE_IMMEDIATELY';
	resubscribeState?:
		| 'RESUBSCRIBE_STATE_UNSPECIFIED'
		| 'RESUBSCRIBE_STATE_ACTIVE'
		| 'RESUBSCRIBE_STATE_INACTIVE';
	billingPeriodDuration: string;
	gracePeriodDuration?: string;
	accountHoldDuration?: string;
};
export type In_androidpublisher_BasePlan = {
	autoRenewingBasePlanType?: In_androidpublisher_AutoRenewingBasePlanType;
	basePlanId: string;
	otherRegionsConfig?: In_androidpublisher_OtherRegionsBasePlanConfig;
	regionalConfigs?: Array<In_androidpublisher_RegionalBasePlanConfig>;
	transitionTargetConfig?: In_androidpublisher_TransitionTargetConfig;
	prepaidBasePlanType?: In_androidpublisher_PrepaidBasePlanType;
	offerTags?: Array<In_androidpublisher_OfferTag>;
	installmentsBasePlanType?: In_androidpublisher_InstallmentsBasePlanType;
};
export type In_androidpublisher_CancelOneTimeProductOfferRequest = {
	offerId: string;
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	purchaseOptionId: string;
	productId: string;
	packageName: string;
};
export type In_androidpublisher_CancellationContext = {
	cancellationType:
		| 'CANCELLATION_TYPE_UNSPECIFIED'
		| 'USER_REQUESTED_STOP_RENEWALS'
		| 'DEVELOPER_REQUESTED_STOP_PAYMENTS';
	etag?: string;
};
export type In_androidpublisher_CloudKmsKey = {
	cryptoKeyVersionResource: string;
};
export type In_androidpublisher_CloudKmsKeyAndCert = {
	pemCertificate: string;
	cloudKmsKey: In_androidpublisher_CloudKmsKey;
};
export type In_androidpublisher_CoarseLocation = {
	regionCode: string;
	sublocality?: string;
	locality?: string;
	administrativeArea?: string;
};
export type In_androidpublisher_ConsumptionUsageEvent = {
	location?: In_androidpublisher_CoarseLocation;
	consumptionItemDescription?: string;
	ipAddress?: string;
	obfuscatedProfileId?: string;
	obfuscatedAccountId?: string;
	consumptionTime?: string;
};
export type In_androidpublisher_CountryTargeting = {
	countries?: Array<string>;
	includeRestOfWorld?: boolean;
};
export type In_androidpublisher_DeactivateBasePlanRequest = {
	productId: string;
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	packageName: string;
	basePlanId: string;
};
export type In_androidpublisher_DeactivateOneTimeProductOfferRequest = {
	purchaseOptionId: string;
	offerId: string;
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	productId: string;
	packageName: string;
};
export type In_androidpublisher_DeactivatePurchaseOptionRequest = {
	purchaseOptionId: string;
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	packageName: string;
	productId: string;
};
export type In_androidpublisher_DeactivateSubscriptionOfferRequest = {
	productId: string;
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	packageName: string;
	offerId: string;
	basePlanId: string;
};
export type In_androidpublisher_DeferralContext = {
	validateOnly?: boolean;
	deferDuration: string;
	etag: string;
};
export type In_androidpublisher_DefiniteTransition = {};
export type In_androidpublisher_DeleteOneTimeProductOfferRequest = {
	offerId: string;
	purchaseOptionId: string;
	productId: string;
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	packageName: string;
};
export type In_androidpublisher_DeleteOneTimeProductRequest = {
	packageName: string;
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	productId: string;
};
export type In_androidpublisher_DeletePurchaseOptionRequest = {
	packageName: string;
	force?: boolean;
	purchaseOptionId: string;
	productId: string;
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
};
export type In_androidpublisher_DeviceGroup = {
	name?: string;
	deviceSelectors?: Array<In_androidpublisher_DeviceSelector>;
};
export type In_androidpublisher_DeviceId = {
	buildDevice?: string;
	buildBrand?: string;
};
export type In_androidpublisher_DeviceRam = {
	maxBytes?: string;
	minBytes?: string;
};
export type In_androidpublisher_DeviceSelector = {
	deviceRam?: In_androidpublisher_DeviceRam;
	systemOnChips?: Array<In_androidpublisher_SystemOnChip>;
	includedDeviceIds?: Array<In_androidpublisher_DeviceId>;
	excludedDeviceIds?: Array<In_androidpublisher_DeviceId>;
	forbiddenSystemFeatures?: Array<In_androidpublisher_SystemFeature>;
	requiredSystemFeatures?: Array<In_androidpublisher_SystemFeature>;
};
export type In_androidpublisher_DeviceSpec = {
	supportedAbis?: Array<string>;
	supportedLocales?: Array<string>;
	screenDensity?: number;
};
export type In_androidpublisher_DeviceTier = {
	level?: number;
	deviceGroupNames?: Array<string>;
};
export type In_androidpublisher_DeviceTierSet = {
	deviceTiers?: Array<In_androidpublisher_DeviceTier>;
};
export type In_androidpublisher_EnrollExistingApp = {
	cloudKmsKey: In_androidpublisher_CloudKmsKey;
};
export type In_androidpublisher_EnrollNewApp = {
	cloudKmsKeyAndCert: In_androidpublisher_CloudKmsKeyAndCert;
};
export type In_androidpublisher_ExternalAccountIds = {
	obfuscatedAccountId?: string;
	obfuscatedProfileId?: string;
};
export type In_androidpublisher_ExternalContentLinkDetails = {
	installedAppPackage?: string;
	externalAppCategory?:
		| 'EXTERNAL_CONTENT_APP_CATEGORY_UNSPECIFIED'
		| 'APP'
		| 'GAME';
	linkType:
		| 'EXTERNAL_CONTENT_LINK_TYPE_UNSPECIFIED'
		| 'LINK_TO_DIGITAL_CONTENT_OFFER'
		| 'LINK_TO_APP_DOWNLOAD';
};
export type In_androidpublisher_ExternalOfferDetails = {
	installedAppPackage?: string;
	linkType?:
		| 'EXTERNAL_OFFER_LINK_TYPE_UNSPECIFIED'
		| 'LINK_TO_DIGITAL_CONTENT_OFFER'
		| 'LINK_TO_APP_DOWNLOAD';
	installedAppCategory?:
		| 'EXTERNAL_OFFER_APP_CATEGORY_UNSPECIFIED'
		| 'APP'
		| 'GAME';
	appDownloadEventExternalTransactionId?: string;
};
export type In_androidpublisher_ExternalSubscription = {
	subscriptionType: 'SUBSCRIPTION_TYPE_UNSPECIFIED' | 'RECURRING' | 'PREPAID';
};
export type In_androidpublisher_ExternalTransactionAddress = {
	administrativeArea?: string;
	regionCode: string;
};
export type In_androidpublisher_ExternallyHostedApk = {
	usesPermissions?: Array<In_androidpublisher_UsesPermission>;
	iconBase64?: string;
	packageName?: string;
	minimumSdk?: number;
	externallyHostedUrl?: string;
	versionCode?: number;
	versionName?: string;
	usesFeatures?: Array<string>;
	certificateBase64s?: Array<string>;
	maximumSdk?: number;
	fileSha1Base64?: string;
	nativeCodes?: Array<string>;
	applicationLabel?: string;
	fileSize?: string;
	fileSha256Base64?: string;
};
export type In_androidpublisher_FullRefund = {};
export type In_androidpublisher_GetOneTimeProductOfferRequest = {
	productId: string;
	offerId: string;
	packageName: string;
	purchaseOptionId: string;
};
export type In_androidpublisher_GetSubscriptionOfferRequest = {
	offerId: string;
	productId: string;
	packageName: string;
	basePlanId: string;
};
export type In_androidpublisher_InAppProduct = {
	gracePeriod?: string;
	defaultLanguage?: string;
	prices?: { [key: string]: In_androidpublisher_Price };
	packageName?: string;
	managedProductTaxesAndComplianceSettings?: In_androidpublisher_ManagedProductTaxAndComplianceSettings;
	trialPeriod?: string;
	subscriptionTaxesAndComplianceSettings?: In_androidpublisher_SubscriptionTaxAndComplianceSettings;
	subscriptionPeriod?: string;
	sku?: string;
	defaultPrice?: In_androidpublisher_Price;
	status?: 'statusUnspecified' | 'active' | 'inactive';
	listings?: { [key: string]: In_androidpublisher_InAppProductListing };
	purchaseType?: 'purchaseTypeUnspecified' | 'managedUser' | 'subscription';
};
export type In_androidpublisher_InAppProductListing = {
	title?: string;
	benefits?: Array<string>;
	description?: string;
};
export type In_androidpublisher_InappproductsDeleteRequest = {
	packageName?: string;
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	sku?: string;
};
export type In_androidpublisher_InappproductsUpdateRequest = {
	packageName?: string;
	inappproduct?: In_androidpublisher_InAppProduct;
	allowMissing?: boolean;
	autoConvertMissingPrices?: boolean;
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	sku?: string;
};
export type In_androidpublisher_InstallmentsBasePlanType = {
	prorationMode?:
		| 'SUBSCRIPTION_PRORATION_MODE_UNSPECIFIED'
		| 'SUBSCRIPTION_PRORATION_MODE_CHARGE_ON_NEXT_BILLING_DATE'
		| 'SUBSCRIPTION_PRORATION_MODE_CHARGE_FULL_PRICE_IMMEDIATELY';
	billingPeriodDuration: string;
	renewalType:
		| 'RENEWAL_TYPE_UNSPECIFIED'
		| 'RENEWAL_TYPE_RENEWS_WITHOUT_COMMITMENT'
		| 'RENEWAL_TYPE_RENEWS_WITH_COMMITMENT';
	gracePeriodDuration?: string;
	accountHoldDuration?: string;
	committedPaymentsCount: number;
	resubscribeState?:
		| 'RESUBSCRIBE_STATE_UNSPECIFIED'
		| 'RESUBSCRIBE_STATE_ACTIVE'
		| 'RESUBSCRIBE_STATE_INACTIVE';
};
export type In_androidpublisher_LocalizedText = {
	text?: string;
	language?: string;
};
export type In_androidpublisher_ManagedProductTaxAndComplianceSettings = {
	isTokenizedDigitalAsset?: boolean;
	taxRateInfoByRegionCode?: {
		[key: string]: In_androidpublisher_RegionalTaxRateInfo;
	};
	regionalProductAgeRatingInfos?: Array<In_androidpublisher_RegionalProductAgeRatingInfo>;
	eeaWithdrawalRightType?:
		| 'WITHDRAWAL_RIGHT_TYPE_UNSPECIFIED'
		| 'WITHDRAWAL_RIGHT_DIGITAL_CONTENT'
		| 'WITHDRAWAL_RIGHT_SERVICE';
	productTaxCategoryCode?: string;
};
export type In_androidpublisher_MigrateBasePlanPricesRequest = {
	basePlanId: string;
	productId: string;
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	regionalPriceMigrations: Array<In_androidpublisher_RegionalPriceMigrationConfig>;
	packageName: string;
	regionsVersion: In_androidpublisher_RegionsVersion;
};
export type In_androidpublisher_Money = {
	units?: string;
	currencyCode?: string;
	nanos?: number;
};
export type In_androidpublisher_OfferTag = { tag?: string };
export type In_androidpublisher_OneTimeExternalTransaction = {
	externalTransactionToken?: string;
};
export type In_androidpublisher_OneTimeProduct = {
	productId: string;
	offerTags?: Array<In_androidpublisher_OfferTag>;
	listings: Array<In_androidpublisher_OneTimeProductListing>;
	purchaseOptions: Array<In_androidpublisher_OneTimeProductPurchaseOption>;
	taxAndComplianceSettings?: In_androidpublisher_OneTimeProductTaxAndComplianceSettings;
	packageName: string;
	restrictedPaymentCountries?: In_androidpublisher_RestrictedPaymentCountries;
};
export type In_androidpublisher_OneTimeProductBuyPurchaseOption = {
	legacyCompatible?: boolean;
	multiQuantityEnabled?: boolean;
};
export type In_androidpublisher_OneTimeProductDiscountedOffer = {
	endTime?: string;
	startTime?: string;
	redemptionLimit?: string;
};
export type In_androidpublisher_OneTimeProductGameRewardOffer = {
	redemptionLimit?: string;
};
export type In_androidpublisher_OneTimeProductListing = {
	title: string;
	languageCode: string;
	description: string;
};
export type In_androidpublisher_OneTimeProductOffer = {
	purchaseOptionId: string;
	offerId: string;
	packageName: string;
	productId: string;
	offerTags?: Array<In_androidpublisher_OfferTag>;
	gameRewardOffer?: In_androidpublisher_OneTimeProductGameRewardOffer;
	regionalPricingAndAvailabilityConfigs?: Array<In_androidpublisher_OneTimeProductOfferRegionalPricingAndAvailabilityConfig>;
	discountedOffer?: In_androidpublisher_OneTimeProductDiscountedOffer;
	preOrderOffer?: In_androidpublisher_OneTimeProductPreOrderOffer;
};
export type In_androidpublisher_OneTimeProductOfferNoPriceOverrideOptions = {};
export type In_androidpublisher_OneTimeProductOfferRegionalPricingAndAvailabilityConfig =
	{
		relativeDiscount?: number;
		absoluteDiscount?: In_androidpublisher_Money;
		availability:
			| 'AVAILABILITY_UNSPECIFIED'
			| 'AVAILABLE'
			| 'NO_LONGER_AVAILABLE';
		noOverride?: In_androidpublisher_OneTimeProductOfferNoPriceOverrideOptions;
		regionCode: string;
	};
export type In_androidpublisher_OneTimeProductPreOrderOffer = {
	releaseTime: string;
	priceChangeBehavior:
		| 'PRE_ORDER_PRICE_CHANGE_BEHAVIOR_UNSPECIFIED'
		| 'PRE_ORDER_PRICE_CHANGE_BEHAVIOR_TWO_POINT_LOWEST'
		| 'PRE_ORDER_PRICE_CHANGE_BEHAVIOR_NEW_ORDERS_ONLY';
	startTime: string;
	endTime: string;
};
export type In_androidpublisher_OneTimeProductPurchaseOption = {
	buyOption?: In_androidpublisher_OneTimeProductBuyPurchaseOption;
	regionalPricingAndAvailabilityConfigs?: Array<In_androidpublisher_OneTimeProductPurchaseOptionRegionalPricingAndAvailabilityConfig>;
	purchaseOptionId: string;
	newRegionsConfig?: In_androidpublisher_OneTimeProductPurchaseOptionNewRegionsConfig;
	rentOption?: In_androidpublisher_OneTimeProductRentPurchaseOption;
	offerTags?: Array<In_androidpublisher_OfferTag>;
	taxAndComplianceSettings?: In_androidpublisher_PurchaseOptionTaxAndComplianceSettings;
};
export type In_androidpublisher_OneTimeProductPurchaseOptionNewRegionsConfig = {
	usdPrice: In_androidpublisher_Money;
	eurPrice: In_androidpublisher_Money;
	availability:
		| 'AVAILABILITY_UNSPECIFIED'
		| 'AVAILABLE'
		| 'NO_LONGER_AVAILABLE';
};
export type In_androidpublisher_OneTimeProductPurchaseOptionRegionalPricingAndAvailabilityConfig =
	{
		regionCode: string;
		price?: In_androidpublisher_Money;
		availability?:
			| 'AVAILABILITY_UNSPECIFIED'
			| 'AVAILABLE'
			| 'NO_LONGER_AVAILABLE'
			| 'AVAILABLE_IF_RELEASED'
			| 'AVAILABLE_FOR_OFFERS_ONLY';
	};
export type In_androidpublisher_OneTimeProductRentPurchaseOption = {
	expirationPeriod?: string;
	rentalPeriod: string;
};
export type In_androidpublisher_OneTimeProductTaxAndComplianceSettings = {
	regionalProductAgeRatingInfos?: Array<In_androidpublisher_RegionalProductAgeRatingInfo>;
	productTaxCategoryCode?: string;
	isTokenizedDigitalAsset?: boolean;
	regionalTaxConfigs?: Array<In_androidpublisher_RegionalTaxConfig>;
};
export type In_androidpublisher_OtherRecurringProduct = {};
export type In_androidpublisher_OtherRegionsBasePlanConfig = {
	usdPrice: In_androidpublisher_Money;
	eurPrice: In_androidpublisher_Money;
	newSubscriberAvailability?: boolean;
};
export type In_androidpublisher_OtherRegionsSubscriptionOfferConfig = {
	otherRegionsNewSubscriberAvailability?: boolean;
};
export type In_androidpublisher_OtherRegionsSubscriptionOfferPhaseConfig = {
	free?: In_androidpublisher_OtherRegionsSubscriptionOfferPhaseFreePriceOverride;
	otherRegionsPrices?: In_androidpublisher_OtherRegionsSubscriptionOfferPhasePrices;
	absoluteDiscounts?: In_androidpublisher_OtherRegionsSubscriptionOfferPhasePrices;
	relativeDiscount?: number;
};
export type In_androidpublisher_OtherRegionsSubscriptionOfferPhaseFreePriceOverride =
	{};
export type In_androidpublisher_OtherRegionsSubscriptionOfferPhasePrices = {
	usdPrice: In_androidpublisher_Money;
	eurPrice: In_androidpublisher_Money;
};
export type In_androidpublisher_PartialRefund = {
	refundPreTaxAmount: In_androidpublisher_Price;
	refundId: string;
};
export type In_androidpublisher_PrepaidBasePlanType = {
	timeExtension?:
		| 'TIME_EXTENSION_UNSPECIFIED'
		| 'TIME_EXTENSION_ACTIVE'
		| 'TIME_EXTENSION_INACTIVE';
	billingPeriodDuration: string;
};
export type In_androidpublisher_Price = {
	currency?: string;
	priceMicros?: string;
};
export type In_androidpublisher_PurchaseOptionTaxAndComplianceSettings = {
	withdrawalRightType?:
		| 'WITHDRAWAL_RIGHT_TYPE_UNSPECIFIED'
		| 'WITHDRAWAL_RIGHT_DIGITAL_CONTENT'
		| 'WITHDRAWAL_RIGHT_SERVICE';
};
export type In_androidpublisher_RecurringExternalTransaction = {
	initialExternalTransactionId?: string;
	otherRecurringProduct?: In_androidpublisher_OtherRecurringProduct;
	externalTransactionToken?: string;
	externalSubscription?: In_androidpublisher_ExternalSubscription;
	migratedTransactionProgram?:
		| 'EXTERNAL_TRANSACTION_PROGRAM_UNSPECIFIED'
		| 'USER_CHOICE_BILLING'
		| 'ALTERNATIVE_BILLING_ONLY';
};
export type In_androidpublisher_RegionalBasePlanConfig = {
	price?: In_androidpublisher_Money;
	regionCode: string;
	newSubscriberAvailability?: boolean;
};
export type In_androidpublisher_RegionalPriceMigrationConfig = {
	priceIncreaseType?:
		| 'PRICE_INCREASE_TYPE_UNSPECIFIED'
		| 'PRICE_INCREASE_TYPE_OPT_IN'
		| 'PRICE_INCREASE_TYPE_OPT_OUT';
	regionCode: string;
	oldestAllowedPriceVersionTime: string;
};
export type In_androidpublisher_RegionalProductAgeRatingInfo = {
	regionCode?: string;
	productAgeRatingTier?:
		| 'PRODUCT_AGE_RATING_TIER_UNKNOWN'
		| 'PRODUCT_AGE_RATING_TIER_EVERYONE'
		| 'PRODUCT_AGE_RATING_TIER_THIRTEEN_AND_ABOVE'
		| 'PRODUCT_AGE_RATING_TIER_SIXTEEN_AND_ABOVE'
		| 'PRODUCT_AGE_RATING_TIER_EIGHTEEN_AND_ABOVE';
};
export type In_androidpublisher_RegionalSubscriptionOfferConfig = {
	newSubscriberAvailability?: boolean;
	regionCode: string;
};
export type In_androidpublisher_RegionalSubscriptionOfferPhaseConfig = {
	free?: In_androidpublisher_RegionalSubscriptionOfferPhaseFreePriceOverride;
	price?: In_androidpublisher_Money;
	relativeDiscount?: number;
	absoluteDiscount?: In_androidpublisher_Money;
	regionCode: string;
};
export type In_androidpublisher_RegionalSubscriptionOfferPhaseFreePriceOverride =
	{};
export type In_androidpublisher_RegionalTaxConfig = {
	regionCode: string;
	streamingTaxType?:
		| 'STREAMING_TAX_TYPE_UNSPECIFIED'
		| 'STREAMING_TAX_TYPE_TELCO_VIDEO_RENTAL'
		| 'STREAMING_TAX_TYPE_TELCO_VIDEO_SALES'
		| 'STREAMING_TAX_TYPE_TELCO_VIDEO_MULTI_CHANNEL'
		| 'STREAMING_TAX_TYPE_TELCO_AUDIO_RENTAL'
		| 'STREAMING_TAX_TYPE_TELCO_AUDIO_SALES'
		| 'STREAMING_TAX_TYPE_TELCO_AUDIO_MULTI_CHANNEL';
	taxTier?:
		| 'TAX_TIER_UNSPECIFIED'
		| 'TAX_TIER_BOOKS_1'
		| 'TAX_TIER_NEWS_1'
		| 'TAX_TIER_NEWS_2'
		| 'TAX_TIER_MUSIC_OR_AUDIO_1'
		| 'TAX_TIER_LIVE_OR_BROADCAST_1';
	eligibleForStreamingServiceTaxRate?: boolean;
};
export type In_androidpublisher_RegionalTaxRateInfo = {
	taxTier?:
		| 'TAX_TIER_UNSPECIFIED'
		| 'TAX_TIER_BOOKS_1'
		| 'TAX_TIER_NEWS_1'
		| 'TAX_TIER_NEWS_2'
		| 'TAX_TIER_MUSIC_OR_AUDIO_1'
		| 'TAX_TIER_LIVE_OR_BROADCAST_1';
	streamingTaxType?:
		| 'STREAMING_TAX_TYPE_UNSPECIFIED'
		| 'STREAMING_TAX_TYPE_TELCO_VIDEO_RENTAL'
		| 'STREAMING_TAX_TYPE_TELCO_VIDEO_SALES'
		| 'STREAMING_TAX_TYPE_TELCO_VIDEO_MULTI_CHANNEL'
		| 'STREAMING_TAX_TYPE_TELCO_AUDIO_RENTAL'
		| 'STREAMING_TAX_TYPE_TELCO_AUDIO_SALES'
		| 'STREAMING_TAX_TYPE_TELCO_AUDIO_MULTI_CHANNEL';
	eligibleForStreamingServiceTaxRate?: boolean;
};
export type In_androidpublisher_Regions = { regionCode?: Array<string> };
export type In_androidpublisher_RegionsVersion = { version: string };
export type In_androidpublisher_RemoteInAppUpdate = {
	isRemoteInAppUpdateRequested: boolean;
};
export type In_androidpublisher_RestrictedPaymentCountries = {
	regionCodes: Array<string>;
};
export type In_androidpublisher_RetentionPerUserTargetingRule = {};
export type In_androidpublisher_RetentionTargetingRule = {
	scope?: In_androidpublisher_TargetingRuleScope;
	minDuration?: string;
	minOfferCooldownDuration?: string;
	allowMultipleClaims?: boolean;
};
export type In_androidpublisher_RevocationContext = {
	fullRefund?: In_androidpublisher_RevocationContextFullRefund;
	proratedRefund?: In_androidpublisher_RevocationContextProratedRefund;
	etag?: string;
	itemBasedRefund?: In_androidpublisher_RevocationContextItemBasedRefund;
};
export type In_androidpublisher_RevocationContextFullRefund = {};
export type In_androidpublisher_RevocationContextItemBasedRefund = {
	productId: string;
};
export type In_androidpublisher_RevocationContextProratedRefund = {};
export type In_androidpublisher_RotatedCloudKmsKey = {
	cloudKmsKeyAndCert: In_androidpublisher_CloudKmsKeyAndCert;
	signingCertificateLineage: string;
};
export type In_androidpublisher_Subscription = {
	listings: Array<In_androidpublisher_SubscriptionListing>;
	taxAndComplianceSettings?: In_androidpublisher_SubscriptionTaxAndComplianceSettings;
	packageName?: string;
	productId?: string;
	basePlans?: Array<In_androidpublisher_BasePlan>;
	restrictedPaymentCountries?: In_androidpublisher_RestrictedPaymentCountries;
};
export type In_androidpublisher_SubscriptionListing = {
	title: string;
	benefits?: Array<string>;
	languageCode: string;
	description?: string;
};
export type In_androidpublisher_SubscriptionOffer = {
	targeting?: In_androidpublisher_SubscriptionOfferTargeting;
	startTime?: string;
	regionalConfigs: Array<In_androidpublisher_RegionalSubscriptionOfferConfig>;
	packageName: string;
	phases: Array<In_androidpublisher_SubscriptionOfferPhase>;
	endTime?: string;
	basePlanId: string;
	otherRegionsConfig?: In_androidpublisher_OtherRegionsSubscriptionOfferConfig;
	offerId: string;
	productId: string;
	offerTags?: Array<In_androidpublisher_OfferTag>;
};
export type In_androidpublisher_SubscriptionOfferPhase = {
	recurrenceCount: number;
	otherRegionsConfig?: In_androidpublisher_OtherRegionsSubscriptionOfferPhaseConfig;
	duration: string;
	regionalConfigs: Array<In_androidpublisher_RegionalSubscriptionOfferPhaseConfig>;
};
export type In_androidpublisher_SubscriptionOfferTargeting = {
	acquisitionRule?: In_androidpublisher_AcquisitionTargetingRule;
	retentionRule?: In_androidpublisher_RetentionTargetingRule;
	retentionPerUserRule?: In_androidpublisher_RetentionPerUserTargetingRule;
	upgradeRule?: In_androidpublisher_UpgradeTargetingRule;
};
export type In_androidpublisher_SubscriptionTaxAndComplianceSettings = {
	eeaWithdrawalRightType?:
		| 'WITHDRAWAL_RIGHT_TYPE_UNSPECIFIED'
		| 'WITHDRAWAL_RIGHT_DIGITAL_CONTENT'
		| 'WITHDRAWAL_RIGHT_SERVICE';
	productTaxCategoryCode?: string;
	regionalProductAgeRatingInfos?: Array<In_androidpublisher_RegionalProductAgeRatingInfo>;
	taxRateInfoByRegionCode?: {
		[key: string]: In_androidpublisher_RegionalTaxRateInfo;
	};
	isTokenizedDigitalAsset?: boolean;
};
export type In_androidpublisher_SystemApkOptions = {
	uncompressedDexFiles?: boolean;
	rotated?: boolean;
	uncompressedNativeLibraries?: boolean;
};
export type In_androidpublisher_SystemFeature = { name?: string };
export type In_androidpublisher_SystemOnChip = {
	model: string;
	manufacturer: string;
};
export type In_androidpublisher_Targeting = {
	allUsers?: In_androidpublisher_AllUsers;
	regions?: In_androidpublisher_Regions;
	androidSdks?: In_androidpublisher_AndroidSdks;
	versionRange?: In_androidpublisher_AppVersionRange;
	versionList?: In_androidpublisher_AppVersionList;
};
export type In_androidpublisher_TargetingRuleScope = {
	thisSubscription?: In_androidpublisher_TargetingRuleScopeThisSubscription;
	specificSubscriptionInApp?: string;
	anySubscriptionInApp?: In_androidpublisher_TargetingRuleScopeAnySubscriptionInApp;
};
export type In_androidpublisher_TargetingRuleScopeAnySubscriptionInApp = {};
export type In_androidpublisher_TargetingRuleScopeThisSubscription = {};
export type In_androidpublisher_TargetingUpdate = {
	androidSdks?: In_androidpublisher_AndroidSdks;
	regions?: In_androidpublisher_Regions;
	allUsers?: In_androidpublisher_AllUsers;
};
export type In_androidpublisher_TentativeTransition = {};
export type In_androidpublisher_TrackRelease = {
	releaseNotes?: Array<In_androidpublisher_LocalizedText>;
	inAppUpdatePriority?: number;
	countryTargeting?: In_androidpublisher_CountryTargeting;
	userFraction?: number;
	name?: string;
	versionCodes?: Array<string>;
	status?:
		| 'statusUnspecified'
		| 'draft'
		| 'inProgress'
		| 'halted'
		| 'completed';
};
export type In_androidpublisher_TransitionTargetConfig = {
	basePlanId: string;
	productId: string;
};
export type In_androidpublisher_UpdateBasePlanStateRequest = {
	deactivateBasePlanRequest?: In_androidpublisher_DeactivateBasePlanRequest;
	activateBasePlanRequest?: In_androidpublisher_ActivateBasePlanRequest;
};
export type In_androidpublisher_UpdateOneTimeProductOfferRequest = {
	allowMissing?: boolean;
	regionsVersion: In_androidpublisher_RegionsVersion;
	updateMask: string;
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	oneTimeProductOffer: In_androidpublisher_OneTimeProductOffer;
};
export type In_androidpublisher_UpdateOneTimeProductOfferStateRequest = {
	activateOneTimeProductOfferRequest?: In_androidpublisher_ActivateOneTimeProductOfferRequest;
	cancelOneTimeProductOfferRequest?: In_androidpublisher_CancelOneTimeProductOfferRequest;
	deactivateOneTimeProductOfferRequest?: In_androidpublisher_DeactivateOneTimeProductOfferRequest;
};
export type In_androidpublisher_UpdateOneTimeProductRequest = {
	updateMask: string;
	oneTimeProduct: In_androidpublisher_OneTimeProduct;
	allowMissing?: boolean;
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	regionsVersion: In_androidpublisher_RegionsVersion;
};
export type In_androidpublisher_UpdatePurchaseOptionStateRequest = {
	activatePurchaseOptionRequest?: In_androidpublisher_ActivatePurchaseOptionRequest;
	deactivatePurchaseOptionRequest?: In_androidpublisher_DeactivatePurchaseOptionRequest;
};
export type In_androidpublisher_UpdateSubscriptionOfferRequest = {
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	updateMask: string;
	regionsVersion: In_androidpublisher_RegionsVersion;
	allowMissing?: boolean;
	subscriptionOffer: In_androidpublisher_SubscriptionOffer;
};
export type In_androidpublisher_UpdateSubscriptionOfferStateRequest = {
	deactivateSubscriptionOfferRequest?: In_androidpublisher_DeactivateSubscriptionOfferRequest;
	activateSubscriptionOfferRequest?: In_androidpublisher_ActivateSubscriptionOfferRequest;
};
export type In_androidpublisher_UpdateSubscriptionRequest = {
	subscription: In_androidpublisher_Subscription;
	allowMissing?: boolean;
	updateMask: string;
	regionsVersion: In_androidpublisher_RegionsVersion;
	latencyTolerance?:
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
		| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
};
export type In_androidpublisher_UpgradeTargetingRule = {
	oncePerUser?: boolean;
	scope: In_androidpublisher_TargetingRuleScope;
	billingPeriodDuration?: string;
};
export type In_androidpublisher_UserCountrySet = {
	countryCodes?: Array<string>;
	name?: string;
};
export type In_androidpublisher_UsesPermission = {
	name?: string;
	maxSdkVersion?: number;
};

export type GooglePlayEndpointInputs = {
	'appRecovery.addTargeting': {
		packageName: string;
		appRecoveryId: string;
		body: { targetingUpdate?: In_androidpublisher_TargetingUpdate };
	};
	'appRecovery.cancel': {
		appRecoveryId: string;
		packageName: string;
		body?: {};
	};
	'appRecovery.create': {
		packageName: string;
		body: {
			remoteInAppUpdate?: In_androidpublisher_RemoteInAppUpdate;
			targeting?: In_androidpublisher_Targeting;
		};
	};
	'appRecovery.deploy': {
		appRecoveryId: string;
		packageName: string;
		body?: {};
	};
	'appRecovery.list': { packageName: string; versionCode: string };
	'appSigning.enrollApp': {
		name: string;
		body: {
			enrollNewApp?: In_androidpublisher_EnrollNewApp;
			enrollExistingApp?: In_androidpublisher_EnrollExistingApp;
			pemUploadCertificate?: string;
		};
	};
	'appSigning.rotateAppSigningKey': {
		name: string;
		body: {
			rotatedCloudKmsKey: In_androidpublisher_RotatedCloudKmsKey;
			keyRotationReason:
				| 'KEY_ROTATION_REASON_UNSPECIFIED'
				| 'COMPROMISED_KEY'
				| 'USE_STRONGER_KEY'
				| 'USE_SAME_KEY_FOR_MULTIPLE_APPS'
				| 'ROUTINE_KEY_UPGRADE'
				| 'OTHER';
		};
	};
	'applications.dataSafety': {
		packageName: string;
		body: { safetyLabels: string };
	};
	'applications.deviceTierConfigs.create': {
		allowUnknownDevices?: boolean;
		packageName: string;
		body: {
			deviceTierSet?: In_androidpublisher_DeviceTierSet;
			userCountrySets?: Array<In_androidpublisher_UserCountrySet>;
			deviceGroups?: Array<In_androidpublisher_DeviceGroup>;
		};
	};
	'applications.deviceTierConfigs.get': {
		packageName: string;
		deviceTierConfigId: string;
	};
	'applications.deviceTierConfigs.list': {
		pageSize?: number;
		packageName: string;
		pageToken?: string;
	};
	'applications.tracks.releases.list': { parent: string };
	'edits.apks.addexternallyhosted': {
		packageName: string;
		editId: string;
		body: { externallyHostedApk?: In_androidpublisher_ExternallyHostedApk };
	};
	'edits.apks.list': { packageName: string; editId: string };
	'edits.apks.upload': {
		editId: string;
		packageName: string;
		file: { base64: string; contentType?: string };
	};
	'edits.bundles.list': { packageName: string; editId: string };
	'edits.bundles.upload': {
		ackBundleInstallationWarning?: boolean;
		packageName: string;
		editId: string;
		deviceTierConfigId?: string;
		file: { base64: string; contentType?: string };
	};
	'edits.commit': {
		packageName: string;
		editId: string;
		changesNotSentForReview?: boolean;
		changesInReviewBehavior?:
			| 'CHANGES_IN_REVIEW_BEHAVIOR_TYPE_UNSPECIFIED'
			| 'CANCEL_IN_REVIEW_AND_SUBMIT'
			| 'ERROR_IF_IN_REVIEW';
	};
	'edits.countryavailability.get': {
		track: string;
		packageName: string;
		editId: string;
	};
	'edits.delete': { packageName: string; editId: string };
	'edits.deobfuscationFiles.upload': {
		packageName: string;
		apkVersionCode: number;
		editId: string;
		deobfuscationFileType:
			| 'deobfuscationFileTypeUnspecified'
			| 'proguard'
			| 'nativeCode';
		file: { base64: string; contentType?: string };
	};
	'edits.details.get': { packageName: string; editId: string };
	'edits.details.patch': {
		packageName: string;
		editId: string;
		body: {
			contactEmail?: string;
			contactWebsite?: string;
			contactPhone?: string;
			defaultLanguage?: string;
		};
	};
	'edits.details.update': {
		editId: string;
		packageName: string;
		body: {
			contactEmail?: string;
			contactWebsite?: string;
			contactPhone?: string;
			defaultLanguage?: string;
		};
	};
	'edits.expansionFiles.get': {
		expansionFileType: 'expansionFileTypeUnspecified' | 'main' | 'patch';
		packageName: string;
		editId: string;
		apkVersionCode: number;
	};
	'edits.expansionFiles.patch': {
		expansionFileType: 'expansionFileTypeUnspecified' | 'main' | 'patch';
		apkVersionCode: number;
		editId: string;
		packageName: string;
		body: { fileSize?: string; referencesVersion?: number };
	};
	'edits.expansionFiles.update': {
		packageName: string;
		expansionFileType: 'expansionFileTypeUnspecified' | 'main' | 'patch';
		apkVersionCode: number;
		editId: string;
		body: { fileSize?: string; referencesVersion?: number };
	};
	'edits.expansionFiles.upload': {
		editId: string;
		apkVersionCode: number;
		packageName: string;
		expansionFileType: 'expansionFileTypeUnspecified' | 'main' | 'patch';
		file: { base64: string; contentType?: string };
	};
	'edits.get': { packageName: string; editId: string };
	'edits.images.delete': {
		packageName: string;
		editId: string;
		imageId: string;
		language: string;
		imageType:
			| 'appImageTypeUnspecified'
			| 'phoneScreenshots'
			| 'sevenInchScreenshots'
			| 'tenInchScreenshots'
			| 'tvScreenshots'
			| 'wearScreenshots'
			| 'icon'
			| 'featureGraphic'
			| 'tvBanner';
	};
	'edits.images.deleteAll': {
		editId: string;
		imageType:
			| 'appImageTypeUnspecified'
			| 'phoneScreenshots'
			| 'sevenInchScreenshots'
			| 'tenInchScreenshots'
			| 'tvScreenshots'
			| 'wearScreenshots'
			| 'icon'
			| 'featureGraphic'
			| 'tvBanner';
		language: string;
		packageName: string;
	};
	'edits.images.list': {
		language: string;
		imageType:
			| 'appImageTypeUnspecified'
			| 'phoneScreenshots'
			| 'sevenInchScreenshots'
			| 'tenInchScreenshots'
			| 'tvScreenshots'
			| 'wearScreenshots'
			| 'icon'
			| 'featureGraphic'
			| 'tvBanner';
		packageName: string;
		editId: string;
	};
	'edits.images.upload': {
		aiGeneratedState?:
			| 'aiGeneratedStateUnspecified'
			| 'aiGeneratedStateNotAiGenerated'
			| 'aiGeneratedStateAiGeneratedDeveloperAttested';
		packageName: string;
		editId: string;
		imageType:
			| 'appImageTypeUnspecified'
			| 'phoneScreenshots'
			| 'sevenInchScreenshots'
			| 'tenInchScreenshots'
			| 'tvScreenshots'
			| 'wearScreenshots'
			| 'icon'
			| 'featureGraphic'
			| 'tvBanner';
		language: string;
		file: { base64: string; contentType?: string };
	};
	'edits.insert': { packageName: string; body?: {} };
	'edits.listings.delete': {
		editId: string;
		packageName: string;
		language: string;
	};
	'edits.listings.deleteAll': { packageName: string; editId: string };
	'edits.listings.get': {
		packageName: string;
		language: string;
		editId: string;
	};
	'edits.listings.list': { editId: string; packageName: string };
	'edits.listings.patch': {
		packageName: string;
		language: string;
		editId: string;
		body: {
			title?: string;
			fullDescription?: string;
			video?: string;
			shortDescription?: string;
			language?: string;
		};
	};
	'edits.listings.update': {
		packageName: string;
		editId: string;
		language: string;
		body: {
			title?: string;
			fullDescription?: string;
			video?: string;
			shortDescription?: string;
			language?: string;
		};
	};
	'edits.testers.get': { editId: string; packageName: string; track: string };
	'edits.testers.patch': {
		track: string;
		editId: string;
		packageName: string;
		body: { googleGroups?: Array<string> };
	};
	'edits.testers.update': {
		track: string;
		packageName: string;
		editId: string;
		body: { googleGroups?: Array<string> };
	};
	'edits.tracks.create': {
		editId: string;
		packageName: string;
		body: {
			formFactor: 'FORM_FACTOR_UNSPECIFIED' | 'DEFAULT' | 'WEAR' | 'AUTOMOTIVE';
			track: string;
			type: 'TRACK_TYPE_UNSPECIFIED' | 'CLOSED_TESTING';
		};
	};
	'edits.tracks.get': { packageName: string; track: string; editId: string };
	'edits.tracks.list': { packageName: string; editId: string };
	'edits.tracks.patch': {
		editId: string;
		track: string;
		packageName: string;
		body: {
			releases?: Array<In_androidpublisher_TrackRelease>;
			track?: string;
		};
	};
	'edits.tracks.update': {
		editId: string;
		packageName: string;
		track: string;
		body: {
			releases?: Array<In_androidpublisher_TrackRelease>;
			track?: string;
		};
	};
	'edits.validate': { editId: string; packageName: string };
	'externalTransactions.create': {
		externalTransactionId: string;
		parent: string;
		body: {
			oneTimeTransaction?: In_androidpublisher_OneTimeExternalTransaction;
			transactionProgramCode?: number;
			recurringTransaction?: In_androidpublisher_RecurringExternalTransaction;
			originalTaxAmount: In_androidpublisher_Price;
			externalContentLinkDetails?: In_androidpublisher_ExternalContentLinkDetails;
			transactionTime: string;
			externalOfferDetails?: In_androidpublisher_ExternalOfferDetails;
			originalPreTaxAmount: In_androidpublisher_Price;
			userTaxAddress: In_androidpublisher_ExternalTransactionAddress;
		};
	};
	'externalTransactions.get': { name: string };
	'externalTransactions.refund': {
		name: string;
		body: {
			fullRefund?: In_androidpublisher_FullRefund;
			partialRefund?: In_androidpublisher_PartialRefund;
			refundTime: string;
		};
	};
	'generatedApks.download': {
		packageName: string;
		versionCode: number;
		downloadId: string;
	};
	'generatedApks.list': { packageName: string; versionCode: number };
	'grants.create': {
		parent: string;
		body: {
			name: string;
			packageName?: string;
			appLevelPermissions?: Array<
				| 'APP_LEVEL_PERMISSION_UNSPECIFIED'
				| 'CAN_ACCESS_APP'
				| 'CAN_VIEW_FINANCIAL_DATA'
				| 'CAN_MANAGE_PERMISSIONS'
				| 'CAN_REPLY_TO_REVIEWS'
				| 'CAN_MANAGE_PUBLIC_APKS'
				| 'CAN_MANAGE_TRACK_APKS'
				| 'CAN_MANAGE_TRACK_USERS'
				| 'CAN_MANAGE_PUBLIC_LISTING'
				| 'CAN_MANAGE_DRAFT_APPS'
				| 'CAN_MANAGE_ORDERS'
				| 'CAN_MANAGE_APP_CONTENT'
				| 'CAN_VIEW_NON_FINANCIAL_DATA'
				| 'CAN_VIEW_APP_QUALITY'
				| 'CAN_MANAGE_DEEPLINKS'
			>;
		};
	};
	'grants.delete': { name: string };
	'grants.patch': {
		updateMask?: string;
		name: string;
		body: {
			name: string;
			packageName?: string;
			appLevelPermissions?: Array<
				| 'APP_LEVEL_PERMISSION_UNSPECIFIED'
				| 'CAN_ACCESS_APP'
				| 'CAN_VIEW_FINANCIAL_DATA'
				| 'CAN_MANAGE_PERMISSIONS'
				| 'CAN_REPLY_TO_REVIEWS'
				| 'CAN_MANAGE_PUBLIC_APKS'
				| 'CAN_MANAGE_TRACK_APKS'
				| 'CAN_MANAGE_TRACK_USERS'
				| 'CAN_MANAGE_PUBLIC_LISTING'
				| 'CAN_MANAGE_DRAFT_APPS'
				| 'CAN_MANAGE_ORDERS'
				| 'CAN_MANAGE_APP_CONTENT'
				| 'CAN_VIEW_NON_FINANCIAL_DATA'
				| 'CAN_VIEW_APP_QUALITY'
				| 'CAN_MANAGE_DEEPLINKS'
			>;
		};
	};
	'inappproducts.batchDelete': {
		packageName: string;
		body: { requests?: Array<In_androidpublisher_InappproductsDeleteRequest> };
	};
	'inappproducts.batchGet': { packageName: string; sku?: Array<string> };
	'inappproducts.batchUpdate': {
		packageName: string;
		body: { requests: Array<In_androidpublisher_InappproductsUpdateRequest> };
	};
	'inappproducts.delete': {
		packageName: string;
		sku: string;
		latencyTolerance?:
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
	};
	'inappproducts.get': { sku: string; packageName: string };
	'inappproducts.insert': {
		autoConvertMissingPrices?: boolean;
		packageName: string;
		body: {
			gracePeriod?: string;
			defaultLanguage?: string;
			prices?: { [key: string]: In_androidpublisher_Price };
			packageName?: string;
			managedProductTaxesAndComplianceSettings?: In_androidpublisher_ManagedProductTaxAndComplianceSettings;
			trialPeriod?: string;
			subscriptionTaxesAndComplianceSettings?: In_androidpublisher_SubscriptionTaxAndComplianceSettings;
			subscriptionPeriod?: string;
			sku?: string;
			defaultPrice?: In_androidpublisher_Price;
			status?: 'statusUnspecified' | 'active' | 'inactive';
			listings?: { [key: string]: In_androidpublisher_InAppProductListing };
			purchaseType?: 'purchaseTypeUnspecified' | 'managedUser' | 'subscription';
		};
	};
	'inappproducts.list': {
		maxResults?: number;
		packageName: string;
		startIndex?: number;
		token?: string;
	};
	'inappproducts.patch': {
		autoConvertMissingPrices?: boolean;
		latencyTolerance?:
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
		packageName: string;
		sku: string;
		body: {
			gracePeriod?: string;
			defaultLanguage?: string;
			prices?: { [key: string]: In_androidpublisher_Price };
			packageName?: string;
			managedProductTaxesAndComplianceSettings?: In_androidpublisher_ManagedProductTaxAndComplianceSettings;
			trialPeriod?: string;
			subscriptionTaxesAndComplianceSettings?: In_androidpublisher_SubscriptionTaxAndComplianceSettings;
			subscriptionPeriod?: string;
			sku?: string;
			defaultPrice?: In_androidpublisher_Price;
			status?: 'statusUnspecified' | 'active' | 'inactive';
			listings?: { [key: string]: In_androidpublisher_InAppProductListing };
			purchaseType?: 'purchaseTypeUnspecified' | 'managedUser' | 'subscription';
		};
	};
	'inappproducts.update': {
		sku: string;
		latencyTolerance?:
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
		allowMissing?: boolean;
		packageName: string;
		autoConvertMissingPrices?: boolean;
		body: {
			gracePeriod?: string;
			defaultLanguage?: string;
			prices?: { [key: string]: In_androidpublisher_Price };
			packageName?: string;
			managedProductTaxesAndComplianceSettings?: In_androidpublisher_ManagedProductTaxAndComplianceSettings;
			trialPeriod?: string;
			subscriptionTaxesAndComplianceSettings?: In_androidpublisher_SubscriptionTaxAndComplianceSettings;
			subscriptionPeriod?: string;
			sku?: string;
			defaultPrice?: In_androidpublisher_Price;
			status?: 'statusUnspecified' | 'active' | 'inactive';
			listings?: { [key: string]: In_androidpublisher_InAppProductListing };
			purchaseType?: 'purchaseTypeUnspecified' | 'managedUser' | 'subscription';
		};
	};
	'internalAppSharingArtifacts.uploadApk': {
		packageName: string;
		file: { base64: string; contentType?: string };
	};
	'internalAppSharingArtifacts.uploadBundle': {
		packageName: string;
		file: { base64: string; contentType?: string };
	};
	'monetization.convertRegionPrices': {
		packageName: string;
		body: {
			productTaxCategoryCode?: string;
			price?: In_androidpublisher_Money;
		};
	};
	'monetization.oneTimeProducts.batchDelete': {
		packageName: string;
		body: { requests: Array<In_androidpublisher_DeleteOneTimeProductRequest> };
	};
	'monetization.oneTimeProducts.batchGet': {
		packageName: string;
		productIds: Array<string>;
	};
	'monetization.oneTimeProducts.batchUpdate': {
		packageName: string;
		body: { requests: Array<In_androidpublisher_UpdateOneTimeProductRequest> };
	};
	'monetization.oneTimeProducts.delete': {
		latencyTolerance?:
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
		packageName: string;
		productId: string;
	};
	'monetization.oneTimeProducts.get': {
		productId: string;
		packageName: string;
	};
	'monetization.oneTimeProducts.list': {
		packageName: string;
		pageSize?: number;
		pageToken?: string;
	};
	'monetization.oneTimeProducts.patch': {
		updateMask: string;
		productId: string;
		packageName: string;
		'regionsVersion.version': string;
		latencyTolerance?:
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
		allowMissing?: boolean;
		body: {
			productId: string;
			offerTags?: Array<In_androidpublisher_OfferTag>;
			listings: Array<In_androidpublisher_OneTimeProductListing>;
			purchaseOptions: Array<In_androidpublisher_OneTimeProductPurchaseOption>;
			taxAndComplianceSettings?: In_androidpublisher_OneTimeProductTaxAndComplianceSettings;
			packageName: string;
			restrictedPaymentCountries?: In_androidpublisher_RestrictedPaymentCountries;
		};
	};
	'monetization.oneTimeProducts.purchaseOptions.batchDelete': {
		packageName: string;
		productId: string;
		body: { requests: Array<In_androidpublisher_DeletePurchaseOptionRequest> };
	};
	'monetization.oneTimeProducts.purchaseOptions.batchUpdateStates': {
		packageName: string;
		productId: string;
		body: {
			requests: Array<In_androidpublisher_UpdatePurchaseOptionStateRequest>;
		};
	};
	'monetization.oneTimeProducts.purchaseOptions.offers.activate': {
		packageName: string;
		offerId: string;
		purchaseOptionId: string;
		productId: string;
		body: {
			packageName: string;
			latencyTolerance?:
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
			productId: string;
			offerId: string;
			purchaseOptionId: string;
		};
	};
	'monetization.oneTimeProducts.purchaseOptions.offers.batchDelete': {
		purchaseOptionId: string;
		productId: string;
		packageName: string;
		body: {
			requests: Array<In_androidpublisher_DeleteOneTimeProductOfferRequest>;
		};
	};
	'monetization.oneTimeProducts.purchaseOptions.offers.batchGet': {
		purchaseOptionId: string;
		productId: string;
		packageName: string;
		body: {
			requests: Array<In_androidpublisher_GetOneTimeProductOfferRequest>;
		};
	};
	'monetization.oneTimeProducts.purchaseOptions.offers.batchUpdate': {
		purchaseOptionId: string;
		productId: string;
		packageName: string;
		body: {
			requests: Array<In_androidpublisher_UpdateOneTimeProductOfferRequest>;
		};
	};
	'monetization.oneTimeProducts.purchaseOptions.offers.batchUpdateStates': {
		productId: string;
		purchaseOptionId: string;
		packageName: string;
		body: {
			requests: Array<In_androidpublisher_UpdateOneTimeProductOfferStateRequest>;
		};
	};
	'monetization.oneTimeProducts.purchaseOptions.offers.cancel': {
		packageName: string;
		productId: string;
		offerId: string;
		purchaseOptionId: string;
		body: {
			offerId: string;
			latencyTolerance?:
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
			purchaseOptionId: string;
			productId: string;
			packageName: string;
		};
	};
	'monetization.oneTimeProducts.purchaseOptions.offers.deactivate': {
		offerId: string;
		purchaseOptionId: string;
		productId: string;
		packageName: string;
		body: {
			purchaseOptionId: string;
			offerId: string;
			latencyTolerance?:
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
			productId: string;
			packageName: string;
		};
	};
	'monetization.oneTimeProducts.purchaseOptions.offers.list': {
		packageName: string;
		productId: string;
		pageToken?: string;
		pageSize?: number;
		purchaseOptionId: string;
	};
	'monetization.subscriptions.basePlans.activate': {
		basePlanId: string;
		packageName: string;
		productId: string;
		body: {
			latencyTolerance?:
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
			productId: string;
			basePlanId: string;
			packageName: string;
		};
	};
	'monetization.subscriptions.basePlans.batchMigratePrices': {
		packageName: string;
		productId: string;
		body: { requests: Array<In_androidpublisher_MigrateBasePlanPricesRequest> };
	};
	'monetization.subscriptions.basePlans.batchUpdateStates': {
		productId: string;
		packageName: string;
		body: { requests: Array<In_androidpublisher_UpdateBasePlanStateRequest> };
	};
	'monetization.subscriptions.basePlans.deactivate': {
		productId: string;
		basePlanId: string;
		packageName: string;
		body: {
			productId: string;
			latencyTolerance?:
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
			packageName: string;
			basePlanId: string;
		};
	};
	'monetization.subscriptions.basePlans.delete': {
		basePlanId: string;
		packageName: string;
		productId: string;
	};
	'monetization.subscriptions.basePlans.migratePrices': {
		productId: string;
		basePlanId: string;
		packageName: string;
		body: {
			basePlanId: string;
			productId: string;
			latencyTolerance?:
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
			regionalPriceMigrations: Array<In_androidpublisher_RegionalPriceMigrationConfig>;
			packageName: string;
			regionsVersion: In_androidpublisher_RegionsVersion;
		};
	};
	'monetization.subscriptions.basePlans.offers.activate': {
		basePlanId: string;
		productId: string;
		offerId: string;
		packageName: string;
		body: {
			latencyTolerance?:
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
			packageName: string;
			productId: string;
			offerId: string;
			basePlanId: string;
		};
	};
	'monetization.subscriptions.basePlans.offers.batchGet': {
		packageName: string;
		productId: string;
		basePlanId: string;
		body: { requests: Array<In_androidpublisher_GetSubscriptionOfferRequest> };
	};
	'monetization.subscriptions.basePlans.offers.batchUpdate': {
		packageName: string;
		productId: string;
		basePlanId: string;
		body: {
			requests: Array<In_androidpublisher_UpdateSubscriptionOfferRequest>;
		};
	};
	'monetization.subscriptions.basePlans.offers.batchUpdateStates': {
		packageName: string;
		productId: string;
		basePlanId: string;
		body: {
			requests: Array<In_androidpublisher_UpdateSubscriptionOfferStateRequest>;
		};
	};
	'monetization.subscriptions.basePlans.offers.create': {
		'regionsVersion.version': string;
		offerId: string;
		productId: string;
		packageName: string;
		basePlanId: string;
		body: {
			targeting?: In_androidpublisher_SubscriptionOfferTargeting;
			startTime?: string;
			regionalConfigs: Array<In_androidpublisher_RegionalSubscriptionOfferConfig>;
			packageName: string;
			phases: Array<In_androidpublisher_SubscriptionOfferPhase>;
			endTime?: string;
			basePlanId: string;
			otherRegionsConfig?: In_androidpublisher_OtherRegionsSubscriptionOfferConfig;
			offerId: string;
			productId: string;
			offerTags?: Array<In_androidpublisher_OfferTag>;
		};
	};
	'monetization.subscriptions.basePlans.offers.deactivate': {
		productId: string;
		basePlanId: string;
		offerId: string;
		packageName: string;
		body: {
			productId: string;
			latencyTolerance?:
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
				| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
			packageName: string;
			offerId: string;
			basePlanId: string;
		};
	};
	'monetization.subscriptions.basePlans.offers.delete': {
		basePlanId: string;
		productId: string;
		packageName: string;
		offerId: string;
	};
	'monetization.subscriptions.basePlans.offers.get': {
		productId: string;
		offerId: string;
		basePlanId: string;
		packageName: string;
	};
	'monetization.subscriptions.basePlans.offers.list': {
		packageName: string;
		pageToken?: string;
		productId: string;
		pageSize?: number;
		basePlanId: string;
	};
	'monetization.subscriptions.basePlans.offers.patch': {
		productId: string;
		latencyTolerance?:
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
		'regionsVersion.version': string;
		allowMissing?: boolean;
		updateMask: string;
		basePlanId: string;
		offerId: string;
		packageName: string;
		body: {
			targeting?: In_androidpublisher_SubscriptionOfferTargeting;
			startTime?: string;
			regionalConfigs: Array<In_androidpublisher_RegionalSubscriptionOfferConfig>;
			packageName: string;
			phases: Array<In_androidpublisher_SubscriptionOfferPhase>;
			endTime?: string;
			basePlanId: string;
			otherRegionsConfig?: In_androidpublisher_OtherRegionsSubscriptionOfferConfig;
			offerId: string;
			productId: string;
			offerTags?: Array<In_androidpublisher_OfferTag>;
		};
	};
	'monetization.subscriptions.batchGet': {
		productIds: Array<string>;
		packageName: string;
	};
	'monetization.subscriptions.batchUpdate': {
		packageName: string;
		body: { requests: Array<In_androidpublisher_UpdateSubscriptionRequest> };
	};
	'monetization.subscriptions.create': {
		packageName: string;
		productId: string;
		'regionsVersion.version': string;
		body: {
			listings: Array<In_androidpublisher_SubscriptionListing>;
			taxAndComplianceSettings?: In_androidpublisher_SubscriptionTaxAndComplianceSettings;
			packageName?: string;
			productId?: string;
			basePlans?: Array<In_androidpublisher_BasePlan>;
			restrictedPaymentCountries?: In_androidpublisher_RestrictedPaymentCountries;
		};
	};
	'monetization.subscriptions.delete': {
		packageName: string;
		productId: string;
	};
	'monetization.subscriptions.get': { packageName: string; productId: string };
	'monetization.subscriptions.list': {
		pageSize?: number;
		pageToken?: string;
		packageName: string;
		showArchived?: boolean;
	};
	'monetization.subscriptions.patch': {
		updateMask: string;
		productId: string;
		packageName: string;
		latencyTolerance?:
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_UNSPECIFIED'
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_SENSITIVE'
			| 'PRODUCT_UPDATE_LATENCY_TOLERANCE_LATENCY_TOLERANT';
		allowMissing?: boolean;
		'regionsVersion.version': string;
		body: {
			listings: Array<In_androidpublisher_SubscriptionListing>;
			taxAndComplianceSettings?: In_androidpublisher_SubscriptionTaxAndComplianceSettings;
			packageName?: string;
			productId?: string;
			basePlans?: Array<In_androidpublisher_BasePlan>;
			restrictedPaymentCountries?: In_androidpublisher_RestrictedPaymentCountries;
		};
	};
	'orders.batchGet': { orderIds: Array<string>; packageName: string };
	'orders.get': { packageName: string; orderId: string };
	'orders.refund': { orderId: string; revoke?: boolean; packageName: string };
	'orders.reviewRefund': {
		orderId: string;
		packageName: string;
		body: {
			refundPreference:
				| 'REFUND_PREFERENCE_UNSPECIFIED'
				| 'DECLINE'
				| 'APPROVE'
				| 'NEUTRAL';
			pendingRefundToken: string;
			sampleContentProvided: boolean;
			consumptionPercentageMilliunits?: number;
			consumptionUsageEvents?: Array<In_androidpublisher_ConsumptionUsageEvent>;
		};
	};
	'purchases.products.acknowledge': {
		productId: string;
		token: string;
		packageName: string;
		body?: { developerPayload?: string };
	};
	'purchases.products.consume': {
		productId: string;
		token: string;
		packageName: string;
	};
	'purchases.products.get': {
		productId: string;
		token: string;
		packageName: string;
	};
	'purchases.productsV2.get': { token: string; packageName: string };
	'purchases.subscriptions.acknowledge': {
		subscriptionId: string;
		token: string;
		packageName: string;
		body?: {
			externalAccountIds?: In_androidpublisher_ExternalAccountIds;
			developerPayload?: string;
		};
	};
	'purchases.subscriptionsV2.activateoffertargeting': {
		packageName: string;
		purchaseToken: string;
		body: { offerId: string };
	};
	'purchases.subscriptionsV2.cancel': {
		packageName: string;
		token: string;
		body: { cancellationContext: In_androidpublisher_CancellationContext };
	};
	'purchases.subscriptionsV2.cancelplantransition': {
		token: string;
		packageName: string;
		body: { productId: string; etag?: string };
	};
	'purchases.subscriptionsV2.deactivateoffertargeting': {
		purchaseToken: string;
		packageName: string;
		body: { offerId: string };
	};
	'purchases.subscriptionsV2.defer': {
		packageName: string;
		token: string;
		body: { deferralContext: In_androidpublisher_DeferralContext };
	};
	'purchases.subscriptionsV2.get': { packageName: string; token: string };
	'purchases.subscriptionsV2.revoke': {
		packageName: string;
		token: string;
		body: { revocationContext: In_androidpublisher_RevocationContext };
	};
	'purchases.subscriptionsV2.scheduleplantransition': {
		packageName: string;
		token: string;
		body: {
			productId: string;
			earliestTransitionEffectiveTime: string;
			etag?: string;
			tentativeTransition?: In_androidpublisher_TentativeTransition;
			definiteTransition?: In_androidpublisher_DefiniteTransition;
		};
	};
	'purchases.voidedPurchases.list': {
		packageName: string;
		maxResults?: number;
		startIndex?: number;
		token?: string;
		startTime?: string;
		type?: number;
		includeQuantityBasedPartialRefund?: boolean;
		endTime?: string;
	};
	'reviews.get': {
		translationLanguage?: string;
		reviewId: string;
		packageName: string;
	};
	'reviews.list': {
		startIndex?: number;
		token?: string;
		packageName: string;
		translationLanguage?: string;
		maxResults?: number;
	};
	'reviews.reply': {
		reviewId: string;
		packageName: string;
		body: { replyText?: string };
	};
	'systemApks.variants.create': {
		packageName: string;
		versionCode: string;
		body: {
			options?: In_androidpublisher_SystemApkOptions;
			deviceSpec?: In_androidpublisher_DeviceSpec;
		};
	};
	'systemApks.variants.download': {
		packageName: string;
		versionCode: string;
		variantId: number;
	};
	'systemApks.variants.get': {
		packageName: string;
		versionCode: string;
		variantId: number;
	};
	'systemApks.variants.list': { versionCode: string; packageName: string };
	'users.create': {
		parent: string;
		body: {
			email?: string;
			developerAccountPermissions?: Array<
				| 'DEVELOPER_LEVEL_PERMISSION_UNSPECIFIED'
				| 'CAN_SEE_ALL_APPS'
				| 'CAN_VIEW_FINANCIAL_DATA_GLOBAL'
				| 'CAN_MANAGE_PERMISSIONS_GLOBAL'
				| 'CAN_EDIT_GAMES_GLOBAL'
				| 'CAN_PUBLISH_GAMES_GLOBAL'
				| 'CAN_REPLY_TO_REVIEWS_GLOBAL'
				| 'CAN_MANAGE_PUBLIC_APKS_GLOBAL'
				| 'CAN_MANAGE_TRACK_APKS_GLOBAL'
				| 'CAN_MANAGE_TRACK_USERS_GLOBAL'
				| 'CAN_MANAGE_PUBLIC_LISTING_GLOBAL'
				| 'CAN_MANAGE_DRAFT_APPS_GLOBAL'
				| 'CAN_CREATE_MANAGED_PLAY_APPS_GLOBAL'
				| 'CAN_CHANGE_MANAGED_PLAY_SETTING_GLOBAL'
				| 'CAN_MANAGE_ORDERS_GLOBAL'
				| 'CAN_MANAGE_APP_CONTENT_GLOBAL'
				| 'CAN_VIEW_NON_FINANCIAL_DATA_GLOBAL'
				| 'CAN_VIEW_APP_QUALITY_GLOBAL'
				| 'CAN_MANAGE_DEEPLINKS_GLOBAL'
				| 'CAN_VIEW_CONNECTED_APPS_GLOBAL'
				| 'CAN_EDIT_CONNECTED_APPS_GLOBAL'
			>;
			expirationTime?: string;
			name: string;
		};
	};
	'users.delete': { name: string };
	'users.list': { pageSize?: number; pageToken?: string; parent: string };
	'users.patch': {
		updateMask?: string;
		name: string;
		body: {
			email?: string;
			developerAccountPermissions?: Array<
				| 'DEVELOPER_LEVEL_PERMISSION_UNSPECIFIED'
				| 'CAN_SEE_ALL_APPS'
				| 'CAN_VIEW_FINANCIAL_DATA_GLOBAL'
				| 'CAN_MANAGE_PERMISSIONS_GLOBAL'
				| 'CAN_EDIT_GAMES_GLOBAL'
				| 'CAN_PUBLISH_GAMES_GLOBAL'
				| 'CAN_REPLY_TO_REVIEWS_GLOBAL'
				| 'CAN_MANAGE_PUBLIC_APKS_GLOBAL'
				| 'CAN_MANAGE_TRACK_APKS_GLOBAL'
				| 'CAN_MANAGE_TRACK_USERS_GLOBAL'
				| 'CAN_MANAGE_PUBLIC_LISTING_GLOBAL'
				| 'CAN_MANAGE_DRAFT_APPS_GLOBAL'
				| 'CAN_CREATE_MANAGED_PLAY_APPS_GLOBAL'
				| 'CAN_CHANGE_MANAGED_PLAY_SETTING_GLOBAL'
				| 'CAN_MANAGE_ORDERS_GLOBAL'
				| 'CAN_MANAGE_APP_CONTENT_GLOBAL'
				| 'CAN_VIEW_NON_FINANCIAL_DATA_GLOBAL'
				| 'CAN_VIEW_APP_QUALITY_GLOBAL'
				| 'CAN_MANAGE_DEEPLINKS_GLOBAL'
				| 'CAN_VIEW_CONNECTED_APPS_GLOBAL'
				| 'CAN_EDIT_CONNECTED_APPS_GLOBAL'
			>;
			expirationTime?: string;
			name: string;
		};
	};
};

export type Out_androidpublisher_Abi = {
	alias?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_AbiTargeting = {
	value?: Array<Out_androidpublisher_Abi | null> | null;
	alternatives?: Array<Out_androidpublisher_Abi | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_AcquisitionTargetingRule = {
	scope?: Out_androidpublisher_TargetingRuleScope | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ActivateOfferTargetingResponse = {
	[key: string]: unknown;
};
export type Out_androidpublisher_AddTargetingResponse = {
	[key: string]: unknown;
};
export type Out_androidpublisher_AllUsers = {
	isAllUsersRequested?: boolean | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_AndroidSdks = {
	sdkLevels?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Apk = {
	versionCode?: number | null;
	binary?: Out_androidpublisher_ApkBinary | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ApkBinary = {
	sha1?: string | null;
	sha256?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ApkDescription = {
	targeting?: Out_androidpublisher_ApkTargeting | null;
	splitApkMetadata?: Out_androidpublisher_SplitApkMetadata | null;
	instantApkMetadata?: Out_androidpublisher_SplitApkMetadata | null;
	assetSliceMetadata?: Out_androidpublisher_SplitApkMetadata | null;
	path?: string | null;
	standaloneApkMetadata?: Out_androidpublisher_StandaloneApkMetadata | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ApkSet = {
	moduleMetadata?: Out_androidpublisher_ModuleMetadata | null;
	apkDescription?: Array<Out_androidpublisher_ApkDescription | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ApkTargeting = {
	textureCompressionFormatTargeting?: Out_androidpublisher_TextureCompressionFormatTargeting | null;
	screenDensityTargeting?: Out_androidpublisher_ScreenDensityTargeting | null;
	languageTargeting?: Out_androidpublisher_LanguageTargeting | null;
	abiTargeting?: Out_androidpublisher_AbiTargeting | null;
	multiAbiTargeting?: Out_androidpublisher_MultiAbiTargeting | null;
	sdkVersionTargeting?: Out_androidpublisher_SdkVersionTargeting | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ApksAddExternallyHostedResponse = {
	externallyHostedApk?: Out_androidpublisher_ExternallyHostedApk | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ApksListResponse = {
	kind?: string | null;
	apks?: Array<Out_androidpublisher_Apk | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_AppDetails = {
	contactEmail?: string | null;
	contactWebsite?: string | null;
	contactPhone?: string | null;
	defaultLanguage?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_AppEdit = {
	expiryTimeSeconds?: string | null;
	id?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_AppRecoveryAction = {
	appRecoveryId?: string | null;
	deployTime?: string | null;
	targeting?: Out_androidpublisher_Targeting | null;
	cancelTime?: string | null;
	lastUpdateTime?: string | null;
	createTime?: string | null;
	remoteInAppUpdateData?: Out_androidpublisher_RemoteInAppUpdateData | null;
	status?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_AppVersionList = {
	versionCodes?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_AppVersionRange = {
	versionCodeEnd?: string | null;
	versionCodeStart?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ArtifactSummary = {
	versionCode?: number | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_AssetModuleMetadata = {
	deliveryType?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_AssetSliceSet = {
	assetModuleMetadata?: Out_androidpublisher_AssetModuleMetadata | null;
	apkDescription?: Array<Out_androidpublisher_ApkDescription | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_AutoRenewingBasePlanType = {
	legacyCompatibleSubscriptionOfferId?: string | null;
	legacyCompatible?: boolean | null;
	prorationMode?: string | null;
	resubscribeState?: string | null;
	billingPeriodDuration?: string | null;
	gracePeriodDuration?: string | null;
	accountHoldDuration?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_AutoRenewingPlan = {
	planTransitionDetails?: Out_androidpublisher_PlanTransitionDetails | null;
	priceStepUpConsentDetails?: Out_androidpublisher_PriceStepUpConsentDetails | null;
	recurringPrice?: Out_androidpublisher_Money | null;
	priceChangeDetails?: Out_androidpublisher_SubscriptionItemPriceChangeDetails | null;
	installmentDetails?: Out_androidpublisher_InstallmentPlan | null;
	autoRenewEnabled?: boolean | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_BaseDetails = { [key: string]: unknown };
export type Out_androidpublisher_BasePlan = {
	autoRenewingBasePlanType?: Out_androidpublisher_AutoRenewingBasePlanType | null;
	basePlanId?: string | null;
	otherRegionsConfig?: Out_androidpublisher_OtherRegionsBasePlanConfig | null;
	state?: string | null;
	regionalConfigs?: Array<Out_androidpublisher_RegionalBasePlanConfig | null> | null;
	transitionTargetConfig?: Out_androidpublisher_TransitionTargetConfig | null;
	prepaidBasePlanType?: Out_androidpublisher_PrepaidBasePlanType | null;
	offerTags?: Array<Out_androidpublisher_OfferTag | null> | null;
	installmentsBasePlanType?: Out_androidpublisher_InstallmentsBasePlanType | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_BasePriceOfferPhase = {
	[key: string]: unknown;
};
export type Out_androidpublisher_BatchGetOneTimeProductOffersResponse = {
	oneTimeProductOffers?: Array<Out_androidpublisher_OneTimeProductOffer | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_BatchGetOneTimeProductsResponse = {
	oneTimeProducts?: Array<Out_androidpublisher_OneTimeProduct | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_BatchGetOrdersResponse = {
	orders?: Array<Out_androidpublisher_Order | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_BatchGetSubscriptionOffersResponse = {
	subscriptionOffers?: Array<Out_androidpublisher_SubscriptionOffer | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_BatchGetSubscriptionsResponse = {
	subscriptions?: Array<Out_androidpublisher_Subscription | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_BatchMigrateBasePlanPricesResponse = {
	responses?: Array<Out_androidpublisher_MigrateBasePlanPricesResponse | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_BatchUpdateBasePlanStatesResponse = {
	subscriptions?: Array<Out_androidpublisher_Subscription | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_BatchUpdateOneTimeProductOfferStatesResponse =
	{
		oneTimeProductOffers?: Array<Out_androidpublisher_OneTimeProductOffer | null> | null;
		[key: string]: unknown;
	};
export type Out_androidpublisher_BatchUpdateOneTimeProductOffersResponse = {
	oneTimeProductOffers?: Array<Out_androidpublisher_OneTimeProductOffer | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_BatchUpdateOneTimeProductsResponse = {
	oneTimeProducts?: Array<Out_androidpublisher_OneTimeProduct | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_BatchUpdatePurchaseOptionStatesResponse = {
	oneTimeProducts?: Array<Out_androidpublisher_OneTimeProduct | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_BatchUpdateSubscriptionOfferStatesResponse = {
	subscriptionOffers?: Array<Out_androidpublisher_SubscriptionOffer | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_BatchUpdateSubscriptionOffersResponse = {
	subscriptionOffers?: Array<Out_androidpublisher_SubscriptionOffer | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_BatchUpdateSubscriptionsResponse = {
	subscriptions?: Array<Out_androidpublisher_Subscription | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Bundle = {
	versionCode?: number | null;
	sha256?: string | null;
	sha1?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_BundlesListResponse = {
	kind?: string | null;
	bundles?: Array<Out_androidpublisher_Bundle | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_BuyerAddress = {
	buyerState?: string | null;
	buyerPostcode?: string | null;
	buyerCountry?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_CancelAppRecoveryResponse = {
	[key: string]: unknown;
};
export type Out_androidpublisher_CancelPlanTransitionResponse = {
	[key: string]: unknown;
};
export type Out_androidpublisher_CancelSubscriptionPurchaseResponse = {
	[key: string]: unknown;
};
export type Out_androidpublisher_CancelSurveyResult = {
	reason?: string | null;
	reasonUserInput?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_CanceledStateContext = {
	replacementCancellation?: Out_androidpublisher_ReplacementCancellation | null;
	systemInitiatedCancellation?: Out_androidpublisher_SystemInitiatedCancellation | null;
	developerInitiatedCancellation?: Out_androidpublisher_DeveloperInitiatedCancellation | null;
	userInitiatedCancellation?: Out_androidpublisher_UserInitiatedCancellation | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_CancellationEvent = {
	eventTime?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_CertificateHashes = {
	certificateHashMd5?: string | null;
	certificateHashSha256?: string | null;
	certificateHashSha1?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Comment = {
	userComment?: Out_androidpublisher_UserComment | null;
	developerComment?: Out_androidpublisher_DeveloperComment | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ConvertRegionPricesResponse = {
	regionVersion?: Out_androidpublisher_RegionsVersion | null;
	convertedRegionPrices?: {
		[key: string]: Out_androidpublisher_ConvertedRegionPrice | null;
	} | null;
	convertedOtherRegionsPrice?: Out_androidpublisher_ConvertedOtherRegionsPrice | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ConvertedOtherRegionsPrice = {
	eurPrice?: Out_androidpublisher_Money | null;
	usdPrice?: Out_androidpublisher_Money | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ConvertedRegionPrice = {
	regionCode?: string | null;
	taxAmount?: Out_androidpublisher_Money | null;
	price?: Out_androidpublisher_Money | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_CountryTargeting = {
	countries?: Array<string | null> | null;
	includeRestOfWorld?: boolean | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeactivateOfferTargetingResponse = {
	[key: string]: unknown;
};
export type Out_androidpublisher_DeferSubscriptionPurchaseResponse = {
	itemExpiryTimeDetails?: Array<Out_androidpublisher_ItemExpiryTimeDetails | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeferredItemRemoval = {
	[key: string]: unknown;
};
export type Out_androidpublisher_DeferredItemReplacement = {
	productId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeobfuscationFile = {
	symbolType?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeobfuscationFilesUploadResponse = {
	deobfuscationFile?: Out_androidpublisher_DeobfuscationFile | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeployAppRecoveryResponse = {
	[key: string]: unknown;
};
export type Out_androidpublisher_DeveloperComment = {
	text?: string | null;
	lastModified?: Out_androidpublisher_Timestamp | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeveloperInitiatedCancellation = {
	[key: string]: unknown;
};
export type Out_androidpublisher_DeveloperTargetedOffer = {
	offerId?: string | null;
	activateTime?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeviceFeature = {
	featureVersion?: number | null;
	featureName?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeviceFeatureTargeting = {
	requiredFeature?: Out_androidpublisher_DeviceFeature | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeviceGroup = {
	name?: string | null;
	deviceSelectors?: Array<Out_androidpublisher_DeviceSelector | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeviceId = {
	buildDevice?: string | null;
	buildBrand?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeviceMetadata = {
	cpuModel?: string | null;
	glEsVersion?: number | null;
	deviceClass?: string | null;
	screenHeightPx?: number | null;
	productName?: string | null;
	screenWidthPx?: number | null;
	cpuMake?: string | null;
	nativePlatform?: string | null;
	screenDensityDpi?: number | null;
	manufacturer?: string | null;
	ramMb?: number | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeviceRam = {
	maxBytes?: string | null;
	minBytes?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeviceSelector = {
	deviceRam?: Out_androidpublisher_DeviceRam | null;
	systemOnChips?: Array<Out_androidpublisher_SystemOnChip | null> | null;
	includedDeviceIds?: Array<Out_androidpublisher_DeviceId | null> | null;
	excludedDeviceIds?: Array<Out_androidpublisher_DeviceId | null> | null;
	forbiddenSystemFeatures?: Array<Out_androidpublisher_SystemFeature | null> | null;
	requiredSystemFeatures?: Array<Out_androidpublisher_SystemFeature | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeviceSpec = {
	supportedAbis?: Array<string | null> | null;
	supportedLocales?: Array<string | null> | null;
	screenDensity?: number | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeviceTier = {
	level?: number | null;
	deviceGroupNames?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeviceTierConfig = {
	deviceTierSet?: Out_androidpublisher_DeviceTierSet | null;
	userCountrySets?: Array<Out_androidpublisher_UserCountrySet | null> | null;
	deviceTierConfigId?: string | null;
	deviceGroups?: Array<Out_androidpublisher_DeviceGroup | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_DeviceTierSet = {
	deviceTiers?: Array<Out_androidpublisher_DeviceTier | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_EnrollAppResponse = {
	signingCertificate?: Out_androidpublisher_CertificateHashes | null;
	uploadCertificate?: Out_androidpublisher_CertificateHashes | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ExpansionFile = {
	fileSize?: string | null;
	referencesVersion?: number | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ExpansionFilesUploadResponse = {
	expansionFile?: Out_androidpublisher_ExpansionFile | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ExternalAccountIdentifiers = {
	obfuscatedExternalAccountId?: string | null;
	obfuscatedExternalProfileId?: string | null;
	externalAccountId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ExternalContentLinkDetails = {
	installedAppPackage?: string | null;
	externalAppCategory?: string | null;
	linkType?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ExternalOfferDetails = {
	installedAppPackage?: string | null;
	linkType?: string | null;
	installedAppCategory?: string | null;
	appDownloadEventExternalTransactionId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ExternalSubscription = {
	subscriptionType?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ExternalTransaction = {
	testPurchase?: Out_androidpublisher_ExternalTransactionTestPurchase | null;
	transactionState?: string | null;
	oneTimeTransaction?: Out_androidpublisher_OneTimeExternalTransaction | null;
	transactionProgramCode?: number | null;
	recurringTransaction?: Out_androidpublisher_RecurringExternalTransaction | null;
	currentTaxAmount?: Out_androidpublisher_Price | null;
	originalTaxAmount?: Out_androidpublisher_Price | null;
	currentPreTaxAmount?: Out_androidpublisher_Price | null;
	externalContentLinkDetails?: Out_androidpublisher_ExternalContentLinkDetails | null;
	transactionTime?: string | null;
	externalOfferDetails?: Out_androidpublisher_ExternalOfferDetails | null;
	packageName?: string | null;
	createTime?: string | null;
	originalPreTaxAmount?: Out_androidpublisher_Price | null;
	externalTransactionId?: string | null;
	userTaxAddress?: Out_androidpublisher_ExternalTransactionAddress | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ExternalTransactionAddress = {
	administrativeArea?: string | null;
	regionCode?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ExternalTransactionTestPurchase = {
	[key: string]: unknown;
};
export type Out_androidpublisher_ExternallyHostedApk = {
	usesPermissions?: Array<Out_androidpublisher_UsesPermission | null> | null;
	iconBase64?: string | null;
	packageName?: string | null;
	minimumSdk?: number | null;
	externallyHostedUrl?: string | null;
	versionCode?: number | null;
	versionName?: string | null;
	usesFeatures?: Array<string | null> | null;
	certificateBase64s?: Array<string | null> | null;
	maximumSdk?: number | null;
	fileSha1Base64?: string | null;
	nativeCodes?: Array<string | null> | null;
	applicationLabel?: string | null;
	fileSize?: string | null;
	fileSha256Base64?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_FreeTrialDetails = { [key: string]: unknown };
export type Out_androidpublisher_FreeTrialOfferPhase = {
	[key: string]: unknown;
};
export type Out_androidpublisher_GeneratedApksListResponse = {
	generatedApks?: Array<Out_androidpublisher_GeneratedApksPerSigningKey | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_GeneratedApksPerSigningKey = {
	unprotectedGeneratedSplitApks?: Array<Out_androidpublisher_GeneratedSplitApk | null> | null;
	certificateSha256Hash?: string | null;
	generatedRecoveryModules?: Array<Out_androidpublisher_GeneratedRecoveryApk | null> | null;
	generatedSplitApks?: Array<Out_androidpublisher_GeneratedSplitApk | null> | null;
	generatedUniversalApk?: Out_androidpublisher_GeneratedUniversalApk | null;
	unprotectedGeneratedStandaloneApks?: Array<Out_androidpublisher_GeneratedStandaloneApk | null> | null;
	generatedStandaloneApks?: Array<Out_androidpublisher_GeneratedStandaloneApk | null> | null;
	generatedAssetPackSlices?: Array<Out_androidpublisher_GeneratedAssetPackSlice | null> | null;
	targetingInfo?: Out_androidpublisher_TargetingInfo | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_GeneratedAssetPackSlice = {
	moduleName?: string | null;
	version?: string | null;
	downloadId?: string | null;
	sliceId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_GeneratedRecoveryApk = {
	downloadId?: string | null;
	recoveryStatus?: string | null;
	recoveryId?: string | null;
	moduleName?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_GeneratedSplitApk = {
	moduleName?: string | null;
	variantId?: number | null;
	downloadId?: string | null;
	splitId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_GeneratedStandaloneApk = {
	downloadId?: string | null;
	variantId?: number | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_GeneratedUniversalApk = {
	downloadId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Grant = {
	name?: string | null;
	packageName?: string | null;
	appLevelPermissions?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Image = {
	aiGeneratedState?: string | null;
	id?: string | null;
	url?: string | null;
	sha256?: string | null;
	sha1?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ImagesDeleteAllResponse = {
	deleted?: Array<Out_androidpublisher_Image | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ImagesListResponse = {
	images?: Array<Out_androidpublisher_Image | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ImagesUploadResponse = {
	image?: Out_androidpublisher_Image | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_InAppProduct = {
	gracePeriod?: string | null;
	defaultLanguage?: string | null;
	prices?: { [key: string]: Out_androidpublisher_Price | null } | null;
	packageName?: string | null;
	managedProductTaxesAndComplianceSettings?: Out_androidpublisher_ManagedProductTaxAndComplianceSettings | null;
	trialPeriod?: string | null;
	subscriptionTaxesAndComplianceSettings?: Out_androidpublisher_SubscriptionTaxAndComplianceSettings | null;
	subscriptionPeriod?: string | null;
	sku?: string | null;
	defaultPrice?: Out_androidpublisher_Price | null;
	status?: string | null;
	listings?: {
		[key: string]: Out_androidpublisher_InAppProductListing | null;
	} | null;
	purchaseType?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_InAppProductListing = {
	title?: string | null;
	benefits?: Array<string | null> | null;
	description?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_InGracePeriodStateContext = {
	renewalDeclined?: Out_androidpublisher_RenewalDeclinedContext | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_InappproductsBatchGetResponse = {
	inappproduct?: Array<Out_androidpublisher_InAppProduct | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_InappproductsBatchUpdateResponse = {
	inappproducts?: Array<Out_androidpublisher_InAppProduct | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_InappproductsListResponse = {
	tokenPagination?: Out_androidpublisher_TokenPagination | null;
	kind?: string | null;
	pageInfo?: Out_androidpublisher_PageInfo | null;
	inappproduct?: Array<Out_androidpublisher_InAppProduct | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_InstallmentPlan = {
	pendingCancellation?: Out_androidpublisher_PendingCancellation | null;
	initialCommittedPaymentsCount?: number | null;
	subsequentCommittedPaymentsCount?: number | null;
	remainingCommittedPaymentsCount?: number | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_InstallmentsBasePlanType = {
	prorationMode?: string | null;
	billingPeriodDuration?: string | null;
	renewalType?: string | null;
	gracePeriodDuration?: string | null;
	accountHoldDuration?: string | null;
	committedPaymentsCount?: number | null;
	resubscribeState?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_InternalAppSharingArtifact = {
	downloadUrl?: string | null;
	certificateFingerprint?: string | null;
	sha256?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_IntroductoryPriceDetails = {
	[key: string]: unknown;
};
export type Out_androidpublisher_IntroductoryPriceOfferPhase = {
	[key: string]: unknown;
};
export type Out_androidpublisher_ItemExpiryTimeDetails = {
	expiryTime?: string | null;
	productId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ItemReplacement = {
	productId?: string | null;
	offerId?: string | null;
	basePlanId?: string | null;
	replacementMode?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_LanguageTargeting = {
	alternatives?: Array<string | null> | null;
	value?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_LineItem = {
	subscriptionDetails?: Out_androidpublisher_SubscriptionDetails | null;
	tax?: Out_androidpublisher_Money | null;
	oneTimePurchaseDetails?: Out_androidpublisher_OneTimePurchaseDetails | null;
	paidAppDetails?: Out_androidpublisher_PaidAppDetails | null;
	total?: Out_androidpublisher_Money | null;
	productTitle?: string | null;
	productId?: string | null;
	listingPrice?: Out_androidpublisher_Money | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ListAppRecoveriesResponse = {
	recoveryActions?: Array<Out_androidpublisher_AppRecoveryAction | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ListDeviceTierConfigsResponse = {
	deviceTierConfigs?: Array<Out_androidpublisher_DeviceTierConfig | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ListOneTimeProductOffersResponse = {
	oneTimeProductOffers?: Array<Out_androidpublisher_OneTimeProductOffer | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ListOneTimeProductsResponse = {
	nextPageToken?: string | null;
	oneTimeProducts?: Array<Out_androidpublisher_OneTimeProduct | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ListReleaseSummariesResponse = {
	releases?: Array<Out_androidpublisher_ReleaseSummary | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ListSubscriptionOffersResponse = {
	subscriptionOffers?: Array<Out_androidpublisher_SubscriptionOffer | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ListSubscriptionsResponse = {
	nextPageToken?: string | null;
	subscriptions?: Array<Out_androidpublisher_Subscription | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ListUsersResponse = {
	users?: Array<Out_androidpublisher_User | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Listing = {
	title?: string | null;
	fullDescription?: string | null;
	video?: string | null;
	shortDescription?: string | null;
	language?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ListingsListResponse = {
	kind?: string | null;
	listings?: Array<Out_androidpublisher_Listing | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_LocalizedText = {
	text?: string | null;
	language?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ManagedProductTaxAndComplianceSettings = {
	isTokenizedDigitalAsset?: boolean | null;
	taxRateInfoByRegionCode?: {
		[key: string]: Out_androidpublisher_RegionalTaxRateInfo | null;
	} | null;
	regionalProductAgeRatingInfos?: Array<Out_androidpublisher_RegionalProductAgeRatingInfo | null> | null;
	eeaWithdrawalRightType?: string | null;
	productTaxCategoryCode?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_MigrateBasePlanPricesResponse = {
	[key: string]: unknown;
};
export type Out_androidpublisher_ModuleMetadata = {
	deliveryType?: string | null;
	targeting?: Out_androidpublisher_ModuleTargeting | null;
	name?: string | null;
	moduleType?: string | null;
	dependencies?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ModuleTargeting = {
	sdkVersionTargeting?: Out_androidpublisher_SdkVersionTargeting | null;
	userCountriesTargeting?: Out_androidpublisher_UserCountriesTargeting | null;
	deviceFeatureTargeting?: Array<Out_androidpublisher_DeviceFeatureTargeting | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Money = {
	units?: string | null;
	currencyCode?: string | null;
	nanos?: number | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_MultiAbi = {
	abi?: Array<Out_androidpublisher_Abi | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_MultiAbiTargeting = {
	value?: Array<Out_androidpublisher_MultiAbi | null> | null;
	alternatives?: Array<Out_androidpublisher_MultiAbi | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OfferDetails = {
	offerTags?: Array<string | null> | null;
	basePlanId?: string | null;
	offerId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OfferPhase = {
	basePrice?: Out_androidpublisher_BasePriceOfferPhase | null;
	introductoryPrice?: Out_androidpublisher_IntroductoryPriceOfferPhase | null;
	freeTrial?: Out_androidpublisher_FreeTrialOfferPhase | null;
	prorationPeriod?: Out_androidpublisher_ProrationPeriodOfferPhase | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OfferPhaseDetails = {
	introductoryPriceDetails?: Out_androidpublisher_IntroductoryPriceDetails | null;
	freeTrialDetails?: Out_androidpublisher_FreeTrialDetails | null;
	baseDetails?: Out_androidpublisher_BaseDetails | null;
	prorationPeriodDetails?: Out_androidpublisher_ProrationPeriodDetails | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OfferTag = {
	tag?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OnHoldStateContext = {
	renewalDeclined?: Out_androidpublisher_RenewalDeclinedContext | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OneTimeCode = { [key: string]: unknown };
export type Out_androidpublisher_OneTimeExternalTransaction = {
	externalTransactionToken?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OneTimeProduct = {
	productId?: string | null;
	offerTags?: Array<Out_androidpublisher_OfferTag | null> | null;
	listings?: Array<Out_androidpublisher_OneTimeProductListing | null> | null;
	purchaseOptions?: Array<Out_androidpublisher_OneTimeProductPurchaseOption | null> | null;
	regionsVersion?: Out_androidpublisher_RegionsVersion | null;
	taxAndComplianceSettings?: Out_androidpublisher_OneTimeProductTaxAndComplianceSettings | null;
	packageName?: string | null;
	restrictedPaymentCountries?: Out_androidpublisher_RestrictedPaymentCountries | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OneTimeProductBuyPurchaseOption = {
	legacyCompatible?: boolean | null;
	multiQuantityEnabled?: boolean | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OneTimeProductDiscountedOffer = {
	endTime?: string | null;
	startTime?: string | null;
	redemptionLimit?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OneTimeProductGameRewardOffer = {
	redemptionLimit?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OneTimeProductListing = {
	title?: string | null;
	languageCode?: string | null;
	description?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OneTimeProductOffer = {
	purchaseOptionId?: string | null;
	regionsVersion?: Out_androidpublisher_RegionsVersion | null;
	offerId?: string | null;
	packageName?: string | null;
	productId?: string | null;
	offerTags?: Array<Out_androidpublisher_OfferTag | null> | null;
	state?: string | null;
	gameRewardOffer?: Out_androidpublisher_OneTimeProductGameRewardOffer | null;
	regionalPricingAndAvailabilityConfigs?: Array<Out_androidpublisher_OneTimeProductOfferRegionalPricingAndAvailabilityConfig | null> | null;
	discountedOffer?: Out_androidpublisher_OneTimeProductDiscountedOffer | null;
	preOrderOffer?: Out_androidpublisher_OneTimeProductPreOrderOffer | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OneTimeProductOfferNoPriceOverrideOptions = {
	[key: string]: unknown;
};
export type Out_androidpublisher_OneTimeProductOfferRegionalPricingAndAvailabilityConfig =
	{
		relativeDiscount?: number | null;
		absoluteDiscount?: Out_androidpublisher_Money | null;
		availability?: string | null;
		noOverride?: Out_androidpublisher_OneTimeProductOfferNoPriceOverrideOptions | null;
		regionCode?: string | null;
		[key: string]: unknown;
	};
export type Out_androidpublisher_OneTimeProductPreOrderOffer = {
	releaseTime?: string | null;
	priceChangeBehavior?: string | null;
	startTime?: string | null;
	endTime?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OneTimeProductPurchaseOption = {
	buyOption?: Out_androidpublisher_OneTimeProductBuyPurchaseOption | null;
	regionalPricingAndAvailabilityConfigs?: Array<Out_androidpublisher_OneTimeProductPurchaseOptionRegionalPricingAndAvailabilityConfig | null> | null;
	purchaseOptionId?: string | null;
	state?: string | null;
	newRegionsConfig?: Out_androidpublisher_OneTimeProductPurchaseOptionNewRegionsConfig | null;
	rentOption?: Out_androidpublisher_OneTimeProductRentPurchaseOption | null;
	offerTags?: Array<Out_androidpublisher_OfferTag | null> | null;
	taxAndComplianceSettings?: Out_androidpublisher_PurchaseOptionTaxAndComplianceSettings | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OneTimeProductPurchaseOptionNewRegionsConfig =
	{
		usdPrice?: Out_androidpublisher_Money | null;
		eurPrice?: Out_androidpublisher_Money | null;
		availability?: string | null;
		[key: string]: unknown;
	};
export type Out_androidpublisher_OneTimeProductPurchaseOptionRegionalPricingAndAvailabilityConfig =
	{
		regionCode?: string | null;
		price?: Out_androidpublisher_Money | null;
		availability?: string | null;
		[key: string]: unknown;
	};
export type Out_androidpublisher_OneTimeProductRentPurchaseOption = {
	expirationPeriod?: string | null;
	rentalPeriod?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OneTimeProductTaxAndComplianceSettings = {
	regionalProductAgeRatingInfos?: Array<Out_androidpublisher_RegionalProductAgeRatingInfo | null> | null;
	productTaxCategoryCode?: string | null;
	isTokenizedDigitalAsset?: boolean | null;
	regionalTaxConfigs?: Array<Out_androidpublisher_RegionalTaxConfig | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OneTimePurchaseDetails = {
	purchaseOptionId?: string | null;
	preorderDetails?: Out_androidpublisher_PreorderDetails | null;
	rentalDetails?: Out_androidpublisher_RentalDetails | null;
	quantity?: number | null;
	offerId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Order = {
	orderId?: string | null;
	purchaseToken?: string | null;
	state?: string | null;
	lastEventTime?: string | null;
	pointsDetails?: Out_androidpublisher_PointsDetails | null;
	lineItems?: Array<Out_androidpublisher_LineItem | null> | null;
	total?: Out_androidpublisher_Money | null;
	createTime?: string | null;
	orderHistory?: Out_androidpublisher_OrderHistory | null;
	orderDetails?: Out_androidpublisher_OrderDetails | null;
	developerRevenueInBuyerCurrency?: Out_androidpublisher_Money | null;
	salesChannel?: string | null;
	tax?: Out_androidpublisher_Money | null;
	buyerAddress?: Out_androidpublisher_BuyerAddress | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OrderDetails = {
	taxInclusive?: boolean | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OrderHistory = {
	cancellationEvent?: Out_androidpublisher_CancellationEvent | null;
	partialRefundEvents?: Array<Out_androidpublisher_PartialRefundEvent | null> | null;
	refundEvent?: Out_androidpublisher_RefundEvent | null;
	processedEvent?: Out_androidpublisher_ProcessedEvent | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OtherRecurringProduct = {
	[key: string]: unknown;
};
export type Out_androidpublisher_OtherRegionsBasePlanConfig = {
	usdPrice?: Out_androidpublisher_Money | null;
	eurPrice?: Out_androidpublisher_Money | null;
	newSubscriberAvailability?: boolean | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OtherRegionsSubscriptionOfferConfig = {
	otherRegionsNewSubscriberAvailability?: boolean | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OtherRegionsSubscriptionOfferPhaseConfig = {
	free?: Out_androidpublisher_OtherRegionsSubscriptionOfferPhaseFreePriceOverride | null;
	otherRegionsPrices?: Out_androidpublisher_OtherRegionsSubscriptionOfferPhasePrices | null;
	absoluteDiscounts?: Out_androidpublisher_OtherRegionsSubscriptionOfferPhasePrices | null;
	relativeDiscount?: number | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OtherRegionsSubscriptionOfferPhaseFreePriceOverride =
	{ [key: string]: unknown };
export type Out_androidpublisher_OtherRegionsSubscriptionOfferPhasePrices = {
	usdPrice?: Out_androidpublisher_Money | null;
	eurPrice?: Out_androidpublisher_Money | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_OutOfAppPurchaseContext = {
	expiredExternalAccountIdentifiers?: Out_androidpublisher_ExternalAccountIdentifiers | null;
	expiredPurchaseToken?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_PageInfo = {
	startIndex?: number | null;
	totalResults?: number | null;
	resultPerPage?: number | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_PaidAppDetails = { [key: string]: unknown };
export type Out_androidpublisher_PartialRefundEvent = {
	refundDetails?: Out_androidpublisher_RefundDetails | null;
	state?: string | null;
	createTime?: string | null;
	processTime?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_PausedStateContext = {
	autoResumeTime?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_PendingCancellation = {
	[key: string]: unknown;
};
export type Out_androidpublisher_PlanTransitionDetails = {
	basePlanId?: string | null;
	offerId?: string | null;
	transitionInfo?: Out_androidpublisher_TransitionInfo | null;
	productId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_PointsDetails = {
	pointsCouponValue?: Out_androidpublisher_Money | null;
	pointsDiscountRateMicros?: string | null;
	pointsSpent?: string | null;
	pointsOfferId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_PreorderDetails = { [key: string]: unknown };
export type Out_androidpublisher_PreorderOfferDetails = {
	preorderReleaseTime?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_PrepaidBasePlanType = {
	timeExtension?: string | null;
	billingPeriodDuration?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_PrepaidPlan = {
	allowExtendAfterTime?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Price = {
	currency?: string | null;
	priceMicros?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_PriceStepUpConsentDetails = {
	consentDeadlineTime?: string | null;
	newPrice?: Out_androidpublisher_Money | null;
	state?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ProcessedEvent = {
	eventTime?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ProductLineItem = {
	productOfferDetails?: Out_androidpublisher_ProductOfferDetails | null;
	productId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ProductOfferDetails = {
	rentOfferDetails?: Out_androidpublisher_RentOfferDetails | null;
	preorderOfferDetails?: Out_androidpublisher_PreorderOfferDetails | null;
	purchaseOptionId?: string | null;
	refundableQuantity?: number | null;
	consumptionState?: string | null;
	offerTags?: Array<string | null> | null;
	offerToken?: string | null;
	quantity?: number | null;
	offerId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ProductPurchase = {
	purchaseToken?: string | null;
	developerPayload?: string | null;
	purchaseState?: number | null;
	regionCode?: string | null;
	obfuscatedExternalAccountId?: string | null;
	acknowledgementState?: number | null;
	orderId?: string | null;
	refundableQuantity?: number | null;
	kind?: string | null;
	purchaseTimeMillis?: string | null;
	obfuscatedExternalProfileId?: string | null;
	consumptionState?: number | null;
	productId?: string | null;
	quantity?: number | null;
	purchaseType?: number | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ProductPurchaseV2 = {
	orderId?: string | null;
	regionCode?: string | null;
	obfuscatedExternalAccountId?: string | null;
	testPurchaseContext?: Out_androidpublisher_TestPurchaseContext | null;
	obfuscatedExternalProfileId?: string | null;
	kind?: string | null;
	productLineItem?: Array<Out_androidpublisher_ProductLineItem | null> | null;
	purchaseStateContext?: Out_androidpublisher_PurchaseStateContext | null;
	acknowledgementState?: string | null;
	purchaseCompletionTime?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ProrationPeriodDetails = {
	originalOfferPhase?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ProrationPeriodOfferPhase = {
	originalOfferPhaseType?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_PurchaseOptionTaxAndComplianceSettings = {
	withdrawalRightType?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_PurchaseStateContext = {
	purchaseState?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_RecurringExternalTransaction = {
	initialExternalTransactionId?: string | null;
	otherRecurringProduct?: Out_androidpublisher_OtherRecurringProduct | null;
	externalTransactionToken?: string | null;
	externalSubscription?: Out_androidpublisher_ExternalSubscription | null;
	migratedTransactionProgram?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_RefundDetails = {
	tax?: Out_androidpublisher_Money | null;
	total?: Out_androidpublisher_Money | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_RefundEvent = {
	eventTime?: string | null;
	refundDetails?: Out_androidpublisher_RefundDetails | null;
	refundReason?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_RegionalBasePlanConfig = {
	price?: Out_androidpublisher_Money | null;
	regionCode?: string | null;
	newSubscriberAvailability?: boolean | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_RegionalProductAgeRatingInfo = {
	regionCode?: string | null;
	productAgeRatingTier?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_RegionalSubscriptionOfferConfig = {
	newSubscriberAvailability?: boolean | null;
	regionCode?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_RegionalSubscriptionOfferPhaseConfig = {
	free?: Out_androidpublisher_RegionalSubscriptionOfferPhaseFreePriceOverride | null;
	price?: Out_androidpublisher_Money | null;
	relativeDiscount?: number | null;
	absoluteDiscount?: Out_androidpublisher_Money | null;
	regionCode?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_RegionalSubscriptionOfferPhaseFreePriceOverride =
	{ [key: string]: unknown };
export type Out_androidpublisher_RegionalTaxConfig = {
	regionCode?: string | null;
	streamingTaxType?: string | null;
	taxTier?: string | null;
	eligibleForStreamingServiceTaxRate?: boolean | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_RegionalTaxRateInfo = {
	taxTier?: string | null;
	streamingTaxType?: string | null;
	eligibleForStreamingServiceTaxRate?: boolean | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Regions = {
	regionCode?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_RegionsVersion = {
	version?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ReleaseSummary = {
	activeArtifacts?: Array<Out_androidpublisher_ArtifactSummary | null> | null;
	releaseName?: string | null;
	releaseLifecycleState?: string | null;
	track?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_RemoteInAppUpdateData = {
	remoteAppUpdateDataPerBundle?: Array<Out_androidpublisher_RemoteInAppUpdateDataPerBundle | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_RemoteInAppUpdateDataPerBundle = {
	versionCode?: string | null;
	totalDeviceCount?: string | null;
	recoveredDeviceCount?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_RenewalDeclinedContext = {
	pendingOrderId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_RentOfferDetails = { [key: string]: unknown };
export type Out_androidpublisher_RentalDetails = { [key: string]: unknown };
export type Out_androidpublisher_ReplacementCancellation = {
	[key: string]: unknown;
};
export type Out_androidpublisher_RestrictedPaymentCountries = {
	regionCodes?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_RetentionPerUserTargetingRule = {
	[key: string]: unknown;
};
export type Out_androidpublisher_RetentionTargetingRule = {
	scope?: Out_androidpublisher_TargetingRuleScope | null;
	minDuration?: string | null;
	minOfferCooldownDuration?: string | null;
	allowMultipleClaims?: boolean | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Review = {
	reviewId?: string | null;
	authorName?: string | null;
	comments?: Array<Out_androidpublisher_Comment | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ReviewReplyResult = {
	replyText?: string | null;
	lastEdited?: Out_androidpublisher_Timestamp | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ReviewsListResponse = {
	reviews?: Array<Out_androidpublisher_Review | null> | null;
	pageInfo?: Out_androidpublisher_PageInfo | null;
	tokenPagination?: Out_androidpublisher_TokenPagination | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ReviewsReplyResponse = {
	result?: Out_androidpublisher_ReviewReplyResult | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_RevokeSubscriptionPurchaseResponse = {
	[key: string]: unknown;
};
export type Out_androidpublisher_RotateAppSigningKeyResponse = {
	rotatedKeyCertificate?: Out_androidpublisher_CertificateHashes | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SafetyLabelsUpdateResponse = {
	[key: string]: unknown;
};
export type Out_androidpublisher_SchedulePlanTransitionResponse = {
	planTransitionDetails?: Out_androidpublisher_PlanTransitionDetails | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ScreenDensity = {
	densityAlias?: string | null;
	densityDpi?: number | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_ScreenDensityTargeting = {
	value?: Array<Out_androidpublisher_ScreenDensity | null> | null;
	alternatives?: Array<Out_androidpublisher_ScreenDensity | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SdkVersion = {
	min?: number | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SdkVersionTargeting = {
	value?: Array<Out_androidpublisher_SdkVersion | null> | null;
	alternatives?: Array<Out_androidpublisher_SdkVersion | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SignupPromotion = {
	vanityCode?: Out_androidpublisher_VanityCode | null;
	oneTimeCode?: Out_androidpublisher_OneTimeCode | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SplitApkMetadata = {
	isMasterSplit?: boolean | null;
	splitId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SplitApkVariant = {
	variantNumber?: number | null;
	targeting?: Out_androidpublisher_VariantTargeting | null;
	apkSet?: Array<Out_androidpublisher_ApkSet | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_StandaloneApkMetadata = {
	fusedModuleName?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SubscribeWithGoogleInfo = {
	profileName?: string | null;
	familyName?: string | null;
	profileId?: string | null;
	givenName?: string | null;
	emailAddress?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Subscription = {
	listings?: Array<Out_androidpublisher_SubscriptionListing | null> | null;
	archived?: boolean | null;
	taxAndComplianceSettings?: Out_androidpublisher_SubscriptionTaxAndComplianceSettings | null;
	packageName?: string | null;
	productId?: string | null;
	basePlans?: Array<Out_androidpublisher_BasePlan | null> | null;
	restrictedPaymentCountries?: Out_androidpublisher_RestrictedPaymentCountries | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SubscriptionDetails = {
	offerId?: string | null;
	offerPhase?: string | null;
	servicePeriodEndTime?: string | null;
	offerPhaseDetails?: Out_androidpublisher_OfferPhaseDetails | null;
	servicePeriodStartTime?: string | null;
	basePlanId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SubscriptionItemPriceChangeDetails = {
	newPrice?: Out_androidpublisher_Money | null;
	expectedNewPriceChargeTime?: string | null;
	priceChangeMode?: string | null;
	priceChangeState?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SubscriptionListing = {
	title?: string | null;
	benefits?: Array<string | null> | null;
	languageCode?: string | null;
	description?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SubscriptionOffer = {
	targeting?: Out_androidpublisher_SubscriptionOfferTargeting | null;
	startTime?: string | null;
	regionalConfigs?: Array<Out_androidpublisher_RegionalSubscriptionOfferConfig | null> | null;
	packageName?: string | null;
	phases?: Array<Out_androidpublisher_SubscriptionOfferPhase | null> | null;
	endTime?: string | null;
	basePlanId?: string | null;
	otherRegionsConfig?: Out_androidpublisher_OtherRegionsSubscriptionOfferConfig | null;
	state?: string | null;
	offerId?: string | null;
	productId?: string | null;
	offerTags?: Array<Out_androidpublisher_OfferTag | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SubscriptionOfferPhase = {
	recurrenceCount?: number | null;
	otherRegionsConfig?: Out_androidpublisher_OtherRegionsSubscriptionOfferPhaseConfig | null;
	duration?: string | null;
	regionalConfigs?: Array<Out_androidpublisher_RegionalSubscriptionOfferPhaseConfig | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SubscriptionOfferTargeting = {
	acquisitionRule?: Out_androidpublisher_AcquisitionTargetingRule | null;
	retentionRule?: Out_androidpublisher_RetentionTargetingRule | null;
	retentionPerUserRule?: Out_androidpublisher_RetentionPerUserTargetingRule | null;
	upgradeRule?: Out_androidpublisher_UpgradeTargetingRule | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SubscriptionPurchaseLineItem = {
	developerTargetedOffers?: Array<Out_androidpublisher_DeveloperTargetedOffer | null> | null;
	productId?: string | null;
	offerPhase?: Out_androidpublisher_OfferPhase | null;
	deferredItemRemoval?: Out_androidpublisher_DeferredItemRemoval | null;
	autoRenewingPlan?: Out_androidpublisher_AutoRenewingPlan | null;
	signupPromotion?: Out_androidpublisher_SignupPromotion | null;
	prepaidPlan?: Out_androidpublisher_PrepaidPlan | null;
	expiryTime?: string | null;
	offerDetails?: Out_androidpublisher_OfferDetails | null;
	latestSuccessfulOrderId?: string | null;
	deferredItemReplacement?: Out_androidpublisher_DeferredItemReplacement | null;
	itemReplacement?: Out_androidpublisher_ItemReplacement | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SubscriptionPurchaseV2 = {
	kind?: string | null;
	pausedStateContext?: Out_androidpublisher_PausedStateContext | null;
	testPurchase?: Out_androidpublisher_TestPurchase | null;
	externalAccountIdentifiers?: Out_androidpublisher_ExternalAccountIdentifiers | null;
	etag?: string | null;
	linkedPurchaseToken?: string | null;
	subscribeWithGoogleInfo?: Out_androidpublisher_SubscribeWithGoogleInfo | null;
	acknowledgementState?: string | null;
	lineItems?: Array<Out_androidpublisher_SubscriptionPurchaseLineItem | null> | null;
	outOfAppPurchaseContext?: Out_androidpublisher_OutOfAppPurchaseContext | null;
	regionCode?: string | null;
	onHoldStateContext?: Out_androidpublisher_OnHoldStateContext | null;
	startTime?: string | null;
	inGracePeriodStateContext?: Out_androidpublisher_InGracePeriodStateContext | null;
	subscriptionState?: string | null;
	canceledStateContext?: Out_androidpublisher_CanceledStateContext | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SubscriptionTaxAndComplianceSettings = {
	eeaWithdrawalRightType?: string | null;
	productTaxCategoryCode?: string | null;
	regionalProductAgeRatingInfos?: Array<Out_androidpublisher_RegionalProductAgeRatingInfo | null> | null;
	taxRateInfoByRegionCode?: {
		[key: string]: Out_androidpublisher_RegionalTaxRateInfo | null;
	} | null;
	isTokenizedDigitalAsset?: boolean | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SystemApkOptions = {
	uncompressedDexFiles?: boolean | null;
	rotated?: boolean | null;
	uncompressedNativeLibraries?: boolean | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SystemApksListResponse = {
	variants?: Array<Out_androidpublisher_Variant | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SystemFeature = {
	name?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_SystemInitiatedCancellation = {
	[key: string]: unknown;
};
export type Out_androidpublisher_SystemOnChip = {
	model?: string | null;
	manufacturer?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Targeting = {
	allUsers?: Out_androidpublisher_AllUsers | null;
	regions?: Out_androidpublisher_Regions | null;
	androidSdks?: Out_androidpublisher_AndroidSdks | null;
	versionRange?: Out_androidpublisher_AppVersionRange | null;
	versionList?: Out_androidpublisher_AppVersionList | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_TargetingInfo = {
	variant?: Array<Out_androidpublisher_SplitApkVariant | null> | null;
	packageName?: string | null;
	assetSliceSet?: Array<Out_androidpublisher_AssetSliceSet | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_TargetingRuleScope = {
	thisSubscription?: Out_androidpublisher_TargetingRuleScopeThisSubscription | null;
	specificSubscriptionInApp?: string | null;
	anySubscriptionInApp?: Out_androidpublisher_TargetingRuleScopeAnySubscriptionInApp | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_TargetingRuleScopeAnySubscriptionInApp = {
	[key: string]: unknown;
};
export type Out_androidpublisher_TargetingRuleScopeThisSubscription = {
	[key: string]: unknown;
};
export type Out_androidpublisher_TestPurchase = { [key: string]: unknown };
export type Out_androidpublisher_TestPurchaseContext = {
	fopType?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Testers = {
	googleGroups?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_TextureCompressionFormat = {
	alias?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_TextureCompressionFormatTargeting = {
	value?: Array<Out_androidpublisher_TextureCompressionFormat | null> | null;
	alternatives?: Array<Out_androidpublisher_TextureCompressionFormat | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Timestamp = {
	nanos?: number | null;
	seconds?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_TokenPagination = {
	previousPageToken?: string | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Track = {
	releases?: Array<Out_androidpublisher_TrackRelease | null> | null;
	track?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_TrackCountryAvailability = {
	restOfWorld?: boolean | null;
	syncWithProduction?: boolean | null;
	countries?: Array<Out_androidpublisher_TrackTargetedCountry | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_TrackRelease = {
	releaseNotes?: Array<Out_androidpublisher_LocalizedText | null> | null;
	inAppUpdatePriority?: number | null;
	countryTargeting?: Out_androidpublisher_CountryTargeting | null;
	userFraction?: number | null;
	name?: string | null;
	versionCodes?: Array<string | null> | null;
	status?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_TrackTargetedCountry = {
	countryCode?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_TracksListResponse = {
	kind?: string | null;
	tracks?: Array<Out_androidpublisher_Track | null> | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_TransitionInfo = {
	transitionState?: string | null;
	expectedTransitionTime?: string | null;
	price?: Out_androidpublisher_Money | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_TransitionTargetConfig = {
	basePlanId?: string | null;
	productId?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_UpgradeTargetingRule = {
	oncePerUser?: boolean | null;
	scope?: Out_androidpublisher_TargetingRuleScope | null;
	billingPeriodDuration?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_User = {
	email?: string | null;
	developerAccountPermissions?: Array<string | null> | null;
	expirationTime?: string | null;
	name?: string | null;
	partial?: boolean | null;
	grants?: Array<Out_androidpublisher_Grant | null> | null;
	accessState?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_UserComment = {
	text?: string | null;
	appVersionName?: string | null;
	thumbsDownCount?: number | null;
	deviceMetadata?: Out_androidpublisher_DeviceMetadata | null;
	originalText?: string | null;
	thumbsUpCount?: number | null;
	device?: string | null;
	appVersionCode?: number | null;
	starRating?: number | null;
	reviewerLanguage?: string | null;
	androidOsVersion?: number | null;
	lastModified?: Out_androidpublisher_Timestamp | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_UserCountriesTargeting = {
	countryCodes?: Array<string | null> | null;
	exclude?: boolean | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_UserCountrySet = {
	countryCodes?: Array<string | null> | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_UserInitiatedCancellation = {
	cancelSurveyResult?: Out_androidpublisher_CancelSurveyResult | null;
	cancelTime?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_UsesPermission = {
	name?: string | null;
	maxSdkVersion?: number | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_VanityCode = {
	promotionCode?: string | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_Variant = {
	variantId?: number | null;
	options?: Out_androidpublisher_SystemApkOptions | null;
	deviceSpec?: Out_androidpublisher_DeviceSpec | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_VariantTargeting = {
	multiAbiTargeting?: Out_androidpublisher_MultiAbiTargeting | null;
	screenDensityTargeting?: Out_androidpublisher_ScreenDensityTargeting | null;
	abiTargeting?: Out_androidpublisher_AbiTargeting | null;
	sdkVersionTargeting?: Out_androidpublisher_SdkVersionTargeting | null;
	textureCompressionFormatTargeting?: Out_androidpublisher_TextureCompressionFormatTargeting | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_VoidedPurchase = {
	voidedTimeMillis?: string | null;
	purchaseToken?: string | null;
	voidedReason?: number | null;
	voidedSource?: number | null;
	kind?: string | null;
	purchaseTimeMillis?: string | null;
	orderId?: string | null;
	voidedQuantity?: number | null;
	[key: string]: unknown;
};
export type Out_androidpublisher_VoidedPurchasesListResponse = {
	voidedPurchases?: Array<Out_androidpublisher_VoidedPurchase | null> | null;
	pageInfo?: Out_androidpublisher_PageInfo | null;
	tokenPagination?: Out_androidpublisher_TokenPagination | null;
	[key: string]: unknown;
};

export type GooglePlayEndpointOutputs = {
	'appRecovery.addTargeting': Out_androidpublisher_AddTargetingResponse | null;
	'appRecovery.cancel': Out_androidpublisher_CancelAppRecoveryResponse | null;
	'appRecovery.create': Out_androidpublisher_AppRecoveryAction | null;
	'appRecovery.deploy': Out_androidpublisher_DeployAppRecoveryResponse | null;
	'appRecovery.list': Out_androidpublisher_ListAppRecoveriesResponse | null;
	'appSigning.enrollApp': Out_androidpublisher_EnrollAppResponse | null;
	'appSigning.rotateAppSigningKey': Out_androidpublisher_RotateAppSigningKeyResponse | null;
	'applications.dataSafety': Out_androidpublisher_SafetyLabelsUpdateResponse | null;
	'applications.deviceTierConfigs.create': Out_androidpublisher_DeviceTierConfig | null;
	'applications.deviceTierConfigs.get': Out_androidpublisher_DeviceTierConfig | null;
	'applications.deviceTierConfigs.list': Out_androidpublisher_ListDeviceTierConfigsResponse | null;
	'applications.tracks.releases.list': Out_androidpublisher_ListReleaseSummariesResponse | null;
	'edits.apks.addexternallyhosted': Out_androidpublisher_ApksAddExternallyHostedResponse | null;
	'edits.apks.list': Out_androidpublisher_ApksListResponse | null;
	'edits.apks.upload': Out_androidpublisher_Apk | null;
	'edits.bundles.list': Out_androidpublisher_BundlesListResponse | null;
	'edits.bundles.upload': Out_androidpublisher_Bundle | null;
	'edits.commit': Out_androidpublisher_AppEdit | null;
	'edits.countryavailability.get': Out_androidpublisher_TrackCountryAvailability | null;
	'edits.delete': { [key: string]: unknown };
	'edits.deobfuscationFiles.upload': Out_androidpublisher_DeobfuscationFilesUploadResponse | null;
	'edits.details.get': Out_androidpublisher_AppDetails | null;
	'edits.details.patch': Out_androidpublisher_AppDetails | null;
	'edits.details.update': Out_androidpublisher_AppDetails | null;
	'edits.expansionFiles.get': Out_androidpublisher_ExpansionFile | null;
	'edits.expansionFiles.patch': Out_androidpublisher_ExpansionFile | null;
	'edits.expansionFiles.update': Out_androidpublisher_ExpansionFile | null;
	'edits.expansionFiles.upload': Out_androidpublisher_ExpansionFilesUploadResponse | null;
	'edits.get': Out_androidpublisher_AppEdit | null;
	'edits.images.delete': { [key: string]: unknown };
	'edits.images.deleteAll': Out_androidpublisher_ImagesDeleteAllResponse | null;
	'edits.images.list': Out_androidpublisher_ImagesListResponse | null;
	'edits.images.upload': Out_androidpublisher_ImagesUploadResponse | null;
	'edits.insert': Out_androidpublisher_AppEdit | null;
	'edits.listings.delete': { [key: string]: unknown };
	'edits.listings.deleteAll': { [key: string]: unknown };
	'edits.listings.get': Out_androidpublisher_Listing | null;
	'edits.listings.list': Out_androidpublisher_ListingsListResponse | null;
	'edits.listings.patch': Out_androidpublisher_Listing | null;
	'edits.listings.update': Out_androidpublisher_Listing | null;
	'edits.testers.get': Out_androidpublisher_Testers | null;
	'edits.testers.patch': Out_androidpublisher_Testers | null;
	'edits.testers.update': Out_androidpublisher_Testers | null;
	'edits.tracks.create': Out_androidpublisher_Track | null;
	'edits.tracks.get': Out_androidpublisher_Track | null;
	'edits.tracks.list': Out_androidpublisher_TracksListResponse | null;
	'edits.tracks.patch': Out_androidpublisher_Track | null;
	'edits.tracks.update': Out_androidpublisher_Track | null;
	'edits.validate': Out_androidpublisher_AppEdit | null;
	'externalTransactions.create': Out_androidpublisher_ExternalTransaction | null;
	'externalTransactions.get': Out_androidpublisher_ExternalTransaction | null;
	'externalTransactions.refund': Out_androidpublisher_ExternalTransaction | null;
	'generatedApks.download': {
		base64: string | null;
		contentType: string | null;
		[key: string]: unknown;
	} | null;
	'generatedApks.list': Out_androidpublisher_GeneratedApksListResponse | null;
	'grants.create': Out_androidpublisher_Grant | null;
	'grants.delete': { [key: string]: unknown };
	'grants.patch': Out_androidpublisher_Grant | null;
	'inappproducts.batchDelete': { [key: string]: unknown };
	'inappproducts.batchGet': Out_androidpublisher_InappproductsBatchGetResponse | null;
	'inappproducts.batchUpdate': Out_androidpublisher_InappproductsBatchUpdateResponse | null;
	'inappproducts.delete': { [key: string]: unknown };
	'inappproducts.get': Out_androidpublisher_InAppProduct | null;
	'inappproducts.insert': Out_androidpublisher_InAppProduct | null;
	'inappproducts.list': Out_androidpublisher_InappproductsListResponse | null;
	'inappproducts.patch': Out_androidpublisher_InAppProduct | null;
	'inappproducts.update': Out_androidpublisher_InAppProduct | null;
	'internalAppSharingArtifacts.uploadApk': Out_androidpublisher_InternalAppSharingArtifact | null;
	'internalAppSharingArtifacts.uploadBundle': Out_androidpublisher_InternalAppSharingArtifact | null;
	'monetization.convertRegionPrices': Out_androidpublisher_ConvertRegionPricesResponse | null;
	'monetization.oneTimeProducts.batchDelete': { [key: string]: unknown };
	'monetization.oneTimeProducts.batchGet': Out_androidpublisher_BatchGetOneTimeProductsResponse | null;
	'monetization.oneTimeProducts.batchUpdate': Out_androidpublisher_BatchUpdateOneTimeProductsResponse | null;
	'monetization.oneTimeProducts.delete': { [key: string]: unknown };
	'monetization.oneTimeProducts.get': Out_androidpublisher_OneTimeProduct | null;
	'monetization.oneTimeProducts.list': Out_androidpublisher_ListOneTimeProductsResponse | null;
	'monetization.oneTimeProducts.patch': Out_androidpublisher_OneTimeProduct | null;
	'monetization.oneTimeProducts.purchaseOptions.batchDelete': {
		[key: string]: unknown;
	};
	'monetization.oneTimeProducts.purchaseOptions.batchUpdateStates': Out_androidpublisher_BatchUpdatePurchaseOptionStatesResponse | null;
	'monetization.oneTimeProducts.purchaseOptions.offers.activate': Out_androidpublisher_OneTimeProductOffer | null;
	'monetization.oneTimeProducts.purchaseOptions.offers.batchDelete': {
		[key: string]: unknown;
	};
	'monetization.oneTimeProducts.purchaseOptions.offers.batchGet': Out_androidpublisher_BatchGetOneTimeProductOffersResponse | null;
	'monetization.oneTimeProducts.purchaseOptions.offers.batchUpdate': Out_androidpublisher_BatchUpdateOneTimeProductOffersResponse | null;
	'monetization.oneTimeProducts.purchaseOptions.offers.batchUpdateStates': Out_androidpublisher_BatchUpdateOneTimeProductOfferStatesResponse | null;
	'monetization.oneTimeProducts.purchaseOptions.offers.cancel': Out_androidpublisher_OneTimeProductOffer | null;
	'monetization.oneTimeProducts.purchaseOptions.offers.deactivate': Out_androidpublisher_OneTimeProductOffer | null;
	'monetization.oneTimeProducts.purchaseOptions.offers.list': Out_androidpublisher_ListOneTimeProductOffersResponse | null;
	'monetization.subscriptions.basePlans.activate': Out_androidpublisher_Subscription | null;
	'monetization.subscriptions.basePlans.batchMigratePrices': Out_androidpublisher_BatchMigrateBasePlanPricesResponse | null;
	'monetization.subscriptions.basePlans.batchUpdateStates': Out_androidpublisher_BatchUpdateBasePlanStatesResponse | null;
	'monetization.subscriptions.basePlans.deactivate': Out_androidpublisher_Subscription | null;
	'monetization.subscriptions.basePlans.delete': { [key: string]: unknown };
	'monetization.subscriptions.basePlans.migratePrices': Out_androidpublisher_MigrateBasePlanPricesResponse | null;
	'monetization.subscriptions.basePlans.offers.activate': Out_androidpublisher_SubscriptionOffer | null;
	'monetization.subscriptions.basePlans.offers.batchGet': Out_androidpublisher_BatchGetSubscriptionOffersResponse | null;
	'monetization.subscriptions.basePlans.offers.batchUpdate': Out_androidpublisher_BatchUpdateSubscriptionOffersResponse | null;
	'monetization.subscriptions.basePlans.offers.batchUpdateStates': Out_androidpublisher_BatchUpdateSubscriptionOfferStatesResponse | null;
	'monetization.subscriptions.basePlans.offers.create': Out_androidpublisher_SubscriptionOffer | null;
	'monetization.subscriptions.basePlans.offers.deactivate': Out_androidpublisher_SubscriptionOffer | null;
	'monetization.subscriptions.basePlans.offers.delete': {
		[key: string]: unknown;
	};
	'monetization.subscriptions.basePlans.offers.get': Out_androidpublisher_SubscriptionOffer | null;
	'monetization.subscriptions.basePlans.offers.list': Out_androidpublisher_ListSubscriptionOffersResponse | null;
	'monetization.subscriptions.basePlans.offers.patch': Out_androidpublisher_SubscriptionOffer | null;
	'monetization.subscriptions.batchGet': Out_androidpublisher_BatchGetSubscriptionsResponse | null;
	'monetization.subscriptions.batchUpdate': Out_androidpublisher_BatchUpdateSubscriptionsResponse | null;
	'monetization.subscriptions.create': Out_androidpublisher_Subscription | null;
	'monetization.subscriptions.delete': { [key: string]: unknown };
	'monetization.subscriptions.get': Out_androidpublisher_Subscription | null;
	'monetization.subscriptions.list': Out_androidpublisher_ListSubscriptionsResponse | null;
	'monetization.subscriptions.patch': Out_androidpublisher_Subscription | null;
	'orders.batchGet': Out_androidpublisher_BatchGetOrdersResponse | null;
	'orders.get': Out_androidpublisher_Order | null;
	'orders.refund': { [key: string]: unknown };
	'orders.reviewRefund': { [key: string]: unknown };
	'purchases.products.acknowledge': { [key: string]: unknown };
	'purchases.products.consume': { [key: string]: unknown };
	'purchases.products.get': Out_androidpublisher_ProductPurchase | null;
	'purchases.productsV2.get': Out_androidpublisher_ProductPurchaseV2 | null;
	'purchases.subscriptions.acknowledge': { [key: string]: unknown };
	'purchases.subscriptionsV2.activateoffertargeting': Out_androidpublisher_ActivateOfferTargetingResponse | null;
	'purchases.subscriptionsV2.cancel': Out_androidpublisher_CancelSubscriptionPurchaseResponse | null;
	'purchases.subscriptionsV2.cancelplantransition': Out_androidpublisher_CancelPlanTransitionResponse | null;
	'purchases.subscriptionsV2.deactivateoffertargeting': Out_androidpublisher_DeactivateOfferTargetingResponse | null;
	'purchases.subscriptionsV2.defer': Out_androidpublisher_DeferSubscriptionPurchaseResponse | null;
	'purchases.subscriptionsV2.get': Out_androidpublisher_SubscriptionPurchaseV2 | null;
	'purchases.subscriptionsV2.revoke': Out_androidpublisher_RevokeSubscriptionPurchaseResponse | null;
	'purchases.subscriptionsV2.scheduleplantransition': Out_androidpublisher_SchedulePlanTransitionResponse | null;
	'purchases.voidedPurchases.list': Out_androidpublisher_VoidedPurchasesListResponse | null;
	'reviews.get': Out_androidpublisher_Review | null;
	'reviews.list': Out_androidpublisher_ReviewsListResponse | null;
	'reviews.reply': Out_androidpublisher_ReviewsReplyResponse | null;
	'systemApks.variants.create': Out_androidpublisher_Variant | null;
	'systemApks.variants.download': {
		base64: string | null;
		contentType: string | null;
		[key: string]: unknown;
	} | null;
	'systemApks.variants.get': Out_androidpublisher_Variant | null;
	'systemApks.variants.list': Out_androidpublisher_SystemApksListResponse | null;
	'users.create': Out_androidpublisher_User | null;
	'users.delete': { [key: string]: unknown };
	'users.list': Out_androidpublisher_ListUsersResponse | null;
	'users.patch': Out_androidpublisher_User | null;
};

export type OperationId = keyof GooglePlayEndpointInputs;
export {
	inputSchemas as GooglePlayEndpointInputSchemas,
	outputSchemas as GooglePlayEndpointOutputSchemas,
} from './schemas';
