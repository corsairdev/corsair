// Generated from Reddit Ads's OpenAPI spec (https://ads-api.reddit.com/api/v3/openapi.json, version 3,
// fetched 2026-12-10); redditads-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request body fields in one object. Outputs
// make every declared field optional and nullable; zod keeps fields the spec does not
// list. Regenerate rather than edit.

export type RedditAdsJsonValue =
	| null
	| boolean
	| number
	| string
	| RedditAdsJsonValue[]
	| { [key: string]: RedditAdsJsonValue | undefined };

export const REDDIT_ADS_OPERATION_IDS = [
	'adAccounts.get',
	'adAccounts.update',
	'adGroups.list',
	'adGroups.create',
	'ads.list',
	'ads.create',
	'apps.list',
	'forecasts.plan',
	'campaigns.list',
	'campaigns.create',
	'customAudiences.list',
	'customAudiences.create',
	'dataDeletionJobs.create',
	'forecasts.estimateAudience',
	'fundingInstruments.list',
	'adAccounts.listHistory',
	'pixels.listByAdAccount',
	'profiles.listByAdAccount',
	'reports.run',
	'savedAudiences.list',
	'savedAudiences.create',
	'adGroups.get',
	'adGroups.update',
	'ads.get',
	'ads.update',
	'apps.getLastFiredAt',
	'apps.getSkanAvailability',
	'businesses.get',
	'businesses.update',
	'adAccounts.listByBusiness',
	'adAccounts.query',
	'fundingInstruments.queryByBusiness',
	'pixels.listByBusiness',
	'productCatalogs.list',
	'productCatalogs.create',
	'profiles.listByBusiness',
	'campaigns.get',
	'campaigns.update',
	'catalogImports.listIssues',
	'catalogImports.getReport',
	'forecasts.getChannelReach',
	'creativeAssetUploads.get',
	'creativeAssets.get',
	'creativeAssets.update',
	'creativeAssets.delete',
	'customAudiences.get',
	'customAudiences.delete',
	'customAudiences.updateUsers',
	'dataDeletionJobs.get',
	'forecasts.suggestBid',
	'fundingInstruments.listAllocations',
	'posterJobs.create',
	'posterJobs.get',
	'industries.list',
	'me.get',
	'businesses.listMine',
	'pixels.sendConversionEvents',
	'dataDeletionJobs.createForPixel',
	'pixels.getLastFiredAt',
	'posts.listCreativeAssets',
	'productCatalogs.get',
	'productCatalogs.update',
	'productCatalogs.delete',
	'catalogImports.list',
	'productFeeds.list',
	'productFeeds.create',
	'productSets.list',
	'productSets.create',
	'products.list',
	'products.deleteMany',
	'products.upsertMany',
	'productFeeds.get',
	'productFeeds.update',
	'productFeeds.delete',
	'productSets.get',
	'productSets.update',
	'productSets.delete',
	'products.listBySet',
	'profiles.get',
	'creativeAssets.list',
	'creativeAssetUploads.list',
	'creativeAssetUploads.create',
	'structuredPosts.list',
	'structuredPostJobs.create',
	'savedAudiences.get',
	'savedAudiences.update',
	'structuredPostJobs.get',
	'structuredPosts.get',
	'structuredPosts.update',
	'targeting.listCarriers',
	'targeting.listCommunities',
	'targeting.searchCommunities',
	'targeting.listCommunitySuggestions',
	'targeting.listDevices',
	'targeting.listGeolocations',
	'targeting.validateGeolocations',
	'targeting.listInterests',
	'targeting.suggestKeywords',
	'targeting.validateKeywords',
	'targeting.listLanguages',
	'targeting.listThirdPartyAudiences',
	'thirdPartyTrackers.list',
	'timeZones.list',
] as const;

export type RedditAdsOperationId = (typeof REDDIT_ADS_OPERATION_IDS)[number];

export type RedditAdsActorInput = {
	/** The actor ID. */
	id?: string;
	/** The actor type. */
	type?: 'AD_ACCOUNT' | 'BUSINESS' | 'INVITATION' | 'MEMBER' | 'DEVELOPER_APP';
};

export type RedditAdsAdAccountHistoryFilterInput = {
	/** Start of the time window for filtering changes. */
	start_time?: string;
	/** End of the time window for filtering changes. */
	end_time?: string;
	/** Filter by the member IDs who made the changes. */
	member_ids?: Array<string>;
	/** Filter by change types. */
	change_types?: Array<
		| 'AD_ACCOUNT'
		| 'AD'
		| 'AD_GROUP'
		| 'AUDIENCE'
		| 'BID'
		| 'BUDGET'
		| 'CAMPAIGN'
		| 'STATUS'
		| 'TARGETING'
	>;
	/** Expanded ID filters for specific campaigns, ad groups, or ads. */
	entity_id_filters?: Array<{
		/** Filter by entity IDs. */
		entity_ids: Array<string>;
		/** Filter by entity type. Use the most specific type needed, or the parent type with `include_child_entities` to widen scope. */
		entity_type: 'AD' | 'AD_GROUP' | 'CAMPAIGN';
		/** Whether to include nested entities. Defaults to `false`. */
		include_child_entities?: boolean;
	}>;
	/** This filter is deprecated and no longer used for history filtering. It is ignored if provided. Use `change_types` to filter history by entity field changes. */
	entity_field_filters?: Array<{
		/** Filter by entity fields. */
		entity_fields: Array<string>;
		/** Filter by entity type. Use the most specific type needed, or the parent type with `include_child_entities` to widen scope. */
		entity_type: 'AD' | 'AD_ACCOUNT' | 'AD_GROUP' | 'AUDIENCE' | 'CAMPAIGN';
	}>;
	/** Expanded name filters for specific campaigns, ad groups, or ads. */
	entity_name_filters?: Array<{
		/** Filter by entity names. */
		entity_names: Array<string>;
		/** Filter by entity type. */
		entity_type: 'AD' | 'AD_GROUP' | 'CAMPAIGN';
		/** The operator to filter on. */
		operator: 'EQUALS' | 'LIKE';
		/** Whether to include nested entities. Defaults to `false`. */
		include_child_entities?: boolean;
	}>;
};

/** The ID of the ad account that the ad group belongs to. */
export type RedditAdsAdAccountIdInput = RedditAdsId2Input;

/** The ID of the ad account that owns this ad. */
export type RedditAdsAdAccountId2Input = RedditAdsId2Input;

/** The ID of the ad account that owns this custom audience. */
export type RedditAdsAdAccountId3Input = string;

export type RedditAdsAdAccountUpdateRequestInput = {
	admin_approval?: RedditAdsAdminApprovalInput;
	attribution_type?: RedditAdsComponentsEnumsAttributionTypeInput;
	app_attribution_type?: RedditAdsAppAttributionTypeInput;
	app_click_attribution_window?: RedditAdsAppClickAttributionWindowInput;
	app_view_attribution_window?: RedditAdsAppViewAttributionWindowInput;
	business_id?: RedditAdsBusinessIdInput;
	click_attribution_window?: RedditAdsClickAttributionWindowInput;
	created_at?: RedditAdsCreatedAtInput;
	currency?: RedditAdsCurrencyInput;
	id?: RedditAdsId2Input;
	modified_at?: RedditAdsModifiedAtInput;
	name?: RedditAdsNameInput;
	pixel_partner_preferences?: RedditAdsPixelPartnerPreferencesInput;
	primary_contact_member_id?: RedditAdsPrimaryContactMemberIdInput;
	suspension_reason?: RedditAdsSuspensionReasonInput;
	time_zone_id?: RedditAdsTimeZoneIdInput;
	type?: RedditAdsTypeInput;
	view_attribution_window?: RedditAdsViewAttributionWindowInput;
	excluded_communities?: RedditAdsExcludedCommunitiesInput;
	excluded_keywords?: RedditAdsExcludedKeywordsInput;
	spend_cap_type?: RedditAdsSpendCapTypeInput;
	ugc_addon_default_on?: RedditAdsUgcAddonDefaultOnInput;
};

/** Ad create payload. */
export type RedditAdsAdCreateInput =
	| RedditAdsAdCreateStandardInput
	| RedditAdsAdCreateDynamicCreativeTemplateInput;

/** Create a dynamic creative template ad in an automated Reddit Max ad group. Reddit uses the supplied creative assets and destination to generate ads for delivery. Materialization state and errors are returned by the service. See the [Max campaign setup… */
export type RedditAdsAdCreateDynamicCreativeTemplateInput = {
	/** The ad type used for a Reddit Max creative template. */
	type: 'DYNAMIC_CREATIVE_AD_TEMPLATE';
	ad_account_id?: RedditAdsAdAccountId2Input;
	/** The ID of the parent automated Reddit Max ad group. */
	ad_group_id: RedditAdsAdGroupIdInput;
	name: RedditAdsName3Input;
	configured_status: RedditAdsConfiguredStatus2Input;
	/** The profile that owns the template's creative assets. */
	profile_id: string;
	/** Creative asset identifiers. Supply at least 3 distinct headline assets and 2 distinct media assets. The service validates asset ownership, type, status, and version. */
	asset_identifiers: Array<RedditAdsRmaxAssetIdInput>;
	/** Optional image asset identifiers used as video thumbnails. */
	thumbnail_asset_identifiers?: Array<RedditAdsRmaxAssetIdInput>;
	destination: RedditAdsPostCreativesDestinationsUrlInput;
	enhancements?: RedditAdsPostCreativesEnhancementsInput;
	event_trackers?: RedditAdsEventTrackersInput;
	/** Optional supplementary or disclaimer text for the generated post. */
	supplementary_text?: string | null;
	click_url_query_parameters?: RedditAdsClickUrlQueryParametersInput;
	preview_expiry?: RedditAdsPreviewExpiryInput;
};

export type RedditAdsAdCreateStandardInput = {
	/** The ad type. */
	type?: 'UNSPECIFIED';
	ad_account_id?: RedditAdsAdAccountId2Input;
	ad_group_id: RedditAdsAdGroupIdInput;
	name: RedditAdsName3Input;
	configured_status: RedditAdsConfiguredStatus2Input;
	/** The ad's post ID. */
	post_id?: string | null;
	/** The ID of the ad post's author. Required for catalog sales campaigns. */
	profile_id?: string | null;
	click_url?: RedditAdsClickUrlInput;
	click_url_query_parameters?: RedditAdsClickUrlQueryParametersInput;
	event_trackers?: RedditAdsEventTrackersInput;
	preview_expiry?: RedditAdsPreviewExpiryInput;
	/** Products associated with the ad. Up to 6 products. */
	products?: Array<RedditAdsAdProductInput> | null;
	shopping_creative?: RedditAdsShoppingCreativeInput | null;
};

export type RedditAdsAdGroupCreateInput =
	| RedditAdsAdGroupCreateManualInput
	| RedditAdsAdGroupCreateAutomatedInput;

/** Create an automated ad group in a Reddit Max campaign. The parent campaign controls bidding, delivery pacing, priority, and frequency caps. Creative inputs belong on the dynamic creative template ad rather than the ad group. See the [Max campaign setup… */
export type RedditAdsAdGroupCreateAutomatedInput = {
	/** The `AUTOMATED` type identifies an ad group in a Reddit Max campaign. */
	type: 'AUTOMATED';
	/** The ID of the parent automated Reddit Max campaign. */
	campaign_id: RedditAdsCampaignIdInput;
	name: RedditAdsName2Input;
	configured_status?: RedditAdsConfiguredStatusInput;
	targeting: RedditAdsTargetingRmaxInput;
	bid_value?: RedditAdsBidValueInput;
	app_id?: RedditAdsAppIdInput;
	schedule?: RedditAdsScheduleInput;
	conversion_pixel_id?: RedditAdsConversionPixelIdInput;
	end_time?: RedditAdsEndTimeInput;
	goal_type?: RedditAdsGoalTypeInput;
	goal_value?: RedditAdsGoalValueInput;
	optimization_goal?: RedditAdsOptimizationGoalInput;
	start_time?: RedditAdsStartTimeInput;
	view_through_conversion_type?: RedditAdsComponentsEnumsViewThroughConversionTypeInput;
};

export type RedditAdsAdGroupCreateManualInput = RedditAdsAdGroupManualInput &
	RedditAdsJsonValue;

/** The ID of the ad group this ad belongs to. */
export type RedditAdsAdGroupIdInput = string;

export type RedditAdsAdGroupManualInput = {
	type?: RedditAdsType2Input;
	ad_account_id?: RedditAdsAdAccountIdInput;
	bid_type?: RedditAdsBidTypeInput;
	bid_value?: RedditAdsBidValueInput;
	campaign_id?: RedditAdsCampaignIdInput;
	campaign_objective_type?: RedditAdsCampaignObjectiveTypeInput;
	configured_status?: RedditAdsConfiguredStatusInput;
	created_at?: RedditAdsCreatedAtInput;
	delivery_status?: RedditAdsDeliveryStatusInput;
	effective_status?: RedditAdsEffectiveStatusInput;
	end_time?: RedditAdsEndTimeInput;
	goal_type?: RedditAdsGoalTypeInput;
	goal_value?: RedditAdsGoalValueInput;
	id?: RedditAdsId3Input;
	is_campaign_budget_optimization?: RedditAdsIsCampaignBudgetOptimizationInput;
	modified_at?: RedditAdsModifiedAtInput;
	name?: RedditAdsName2Input;
	optimization_goal?: RedditAdsOptimizationGoalInput;
	start_time?: RedditAdsStartTimeInput;
	targeting?: RedditAdsTargetingInput;
	view_through_conversion_type?: RedditAdsComponentsEnumsViewThroughConversionTypeInput;
	conversion_pixel_id?: RedditAdsConversionPixelIdInput;
	app_id?: RedditAdsAppIdInput;
	bid_strategy?: RedditAdsBidStrategyInput;
	optimization_strategy_type?: RedditAdsOptimizationStrategyTypeInput;
	product_set_id?: RedditAdsProductSetIdInput;
	saved_audience_id?: RedditAdsSavedAudienceIdInput;
	schedule?: RedditAdsScheduleInput;
	shopping_targeting?: RedditAdsShoppingTargetingInput;
	shopping_type?: RedditAdsShoppingTypeInput;
	skadnetwork_metadata?: RedditAdsSkadnetworkMetadataInput;
};

export type RedditAdsAdGroupPatchInput = {
	name?: RedditAdsName2Input;
	configured_status?: RedditAdsConfiguredStatusInput;
	targeting?: RedditAdsTargetingInput;
	bid_strategy?: RedditAdsBidStrategyInput;
	bid_type?: RedditAdsBidTypeInput;
	bid_value?: RedditAdsBidValueInput;
	conversion_pixel_id?: RedditAdsConversionPixelIdInput;
	end_time?: RedditAdsEndTimeInput;
	goal_value?: RedditAdsGoalValueInput;
	schedule?: RedditAdsScheduleInput;
	start_time?: RedditAdsStartTimeInput;
	optimization_goal?: RedditAdsOptimizationGoalInput;
	product_set_id?: RedditAdsProductSetIdInput;
	saved_audience_id?: RedditAdsSavedAudienceIdInput;
	shopping_type?: RedditAdsShoppingTypeInput;
	shopping_targeting?: RedditAdsShoppingTargetingInput;
};

/** Partial ad update. The ad type is immutable. Existing clients may continue sending a matching `type`, but new integrations should omit it. */
export type RedditAdsAdPatchInput = {
	name?: RedditAdsName3Input;
	configured_status?: RedditAdsConfiguredStatus2Input;
	/** The ad's post ID. */
	post_id?: string | null;
	/** The ID of the ad post's author. Required for catalog sales campaigns. */
	profile_id?: string | null;
	click_url?: RedditAdsClickUrlInput;
	click_url_query_parameters?: RedditAdsClickUrlQueryParametersInput;
	event_trackers?: RedditAdsEventTrackersInput;
	preview_expiry?: RedditAdsPreviewExpiryInput;
	/** Products associated with the ad. Up to 6 products. */
	products?: Array<RedditAdsAdProductInput> | null;
	shopping_creative?: RedditAdsShoppingCreativeInput | null;
	/** Creative asset identifiers for a Reddit Max template ad. Supply at least 3 distinct headline assets and 2 distinct media assets. The service validates asset ownership, type, status, and version. */
	asset_identifiers?: Array<RedditAdsRmaxAssetIdInput>;
	/** Optional image asset identifiers used as video thumbnails. */
	thumbnail_asset_identifiers?: Array<RedditAdsRmaxAssetIdInput> | null;
	/** The destination for a template ad. Reddit Max template ads do not support a call-to-action value. */
	destination?: RedditAdsPostCreativesDestinationsUrlInput;
	/** Optional supplementary or disclaimer text for the generated post. */
	supplementary_text?: string | null;
	enhancements?: RedditAdsPostCreativesEnhancementsInput;
};

export type RedditAdsAdProductInput = {
	/** The product ID. */
	product_id?: string;
};

/** Describes the state of the account. Can only be changed by Reddit. */
export type RedditAdsAdminApprovalInput =
	| 'ADMIN'
	| 'BANNED'
	| 'NEEDS_ID_VERIFICATION'
	| 'PENDING'
	| 'SUSPENDED'
	| 'SUSPICIOUS'
	| 'TRUSTED'
	| 'VALID';

/** The age targeting settings for the ad group. */
export type RedditAdsAgeInput = {
	/** The minimum age to target (inclusive). */
	min_age?: number;
	/** The maximum age to target (inclusive). */
	max_age?: number;
};

/** Whether the business is affiliated with an agency. */
export type RedditAdsAgencyAffiliatedInput = boolean;

export type RedditAdsAppAttributionTypeInput =
	RedditAdsComponentsEnumsAttributionTypeInput & RedditAdsJsonValue;

export type RedditAdsAppClickAttributionWindowInput =
	RedditAdsComponentsEnumsAttributionWindowInput & RedditAdsJsonValue;

/** The Apple App Store or Google Play Store app ID. Used for `APP_INSTALLS` campaigns. See the `apps.getSkanAvailability`. */
export type RedditAdsAppIdInput = string | null;

export type RedditAdsAppViewAttributionWindowInput =
	RedditAdsComponentsEnumsAttributionWindowInput & RedditAdsJsonValue;

/** The product's approval status. */
export type RedditAdsApprovalDecisionInput =
	| 'PENDING'
	| 'APPROVED'
	| 'REJECTED';

export type RedditAdsAssetInput = {
	/** The asset's ID. */
	id?: string;
	/** The asset's type. */
	type?:
		| 'AD_ACCOUNT'
		| 'BILLING_ADDRESS'
		| 'CUSTOM_AUDIENCE'
		| 'FUNDING_INSTRUMENT'
		| 'PIXEL'
		| 'PRODUCT_CATALOG'
		| 'PROFILE';
};

/** Mutable fields on the asset. */
export type RedditAdsAssetLibraryAssetChangesetInput = {
	/** The new name of the asset */
	name?: string;
};

/** A new creative asset to be saved in asset library. */
export type RedditAdsAssetLibraryNewCreativeAssetInput =
	| RedditAdsAssetLibraryNewImageAssetInput
	| RedditAdsAssetLibraryNewVideoAssetInput
	| RedditAdsAssetLibraryNewHeadlineAssetInput
	| RedditAdsAssetLibraryNewCtaAssetInput;

/** A Call to Action asset to be saved in asset library. */
export type RedditAdsAssetLibraryNewCtaAssetInput = {
	/** The type of the asset. */
	type: 'CTA';
	call_to_action: RedditAdsComponentsEnumsNonNullCallToActionInput;
	/** A caller-defined identifier used to correlate the asset upload with its result. */
	reference_id?: string;
};

/** A headline asset to be saved in asset library. */
export type RedditAdsAssetLibraryNewHeadlineAssetInput = {
	/** The type of the asset. */
	type: 'HEADLINE';
	/** The headline text. */
	text: string;
	/** A caller-defined identifier used to correlate the asset upload with its result. */
	reference_id?: string;
};

/** An image asset to be saved in asset library. */
export type RedditAdsAssetLibraryNewImageAssetInput = {
	/** Client reference ID for the asset. This is returned in the response along with the asset or failure status. */
	reference_id?: string;
	/** The asset name. */
	name: string;
	/** The type of the asset. */
	type: 'IMAGE';
	media: RedditAdsPostCreativeAssetsMediaCreativeAssetTypesMediaUrlInput;
};

/** A video asset to be saved in asset library. */
export type RedditAdsAssetLibraryNewVideoAssetInput = {
	/** Client reference ID for the asset. This is returned in the response along with the asset or failure status. */
	reference_id?: string;
	/** The asset name. */
	name: string;
	/** The type of the asset. */
	type: 'VIDEO';
	media: RedditAdsPostCreativeAssetsMediaCreativeAssetTypesMediaUrlInput;
	poster: RedditAdsPostCreativeAssetsMediaCreativeAssetTypesMediaUrlInput;
};

/** The ad group's bid strategy. For CBO campaigns, this must match the campaign's bid strategy. */
export type RedditAdsBidStrategyInput =
	| 'BIDLESS'
	| 'MANUAL_BIDDING'
	| 'MAXIMIZE_VOLUME'
	| 'TARGET_CPX'
	| null;

/** The ad group's bid strategy. */
export type RedditAdsBidStrategy2Input =
	| 'BIDLESS'
	| 'MANUAL_BIDDING'
	| 'MAXIMIZE_VOLUME'
	| 'TARGET_CPX';

/** The campaign's bid strategy. Required when `is_campaign_budget_optimization` is `true`. */
export type RedditAdsBidStrategy3Input =
	| 'BIDLESS'
	| 'MAXIMIZE_VOLUME'
	| 'TARGET_CPX'
	| null;

/** The ad group's [bidding strategy](https://business.reddithelp.com/s/article/How-much-do-Reddit-Ads-cost#bidding-strategies), which must fit the `optimization_goal` and campaign `objective`. For campaign budget optimization (CBO), this must match the campaign's bid type. */
export type RedditAdsBidTypeInput =
	| 'CPC'
	| 'CPM'
	| 'CPV'
	| 'CPV6'
	| 'CPV15'
	| null;

/** The ad group's [bidding strategy](https://business.reddithelp.com/s/article/How-much-do-Reddit-Ads-cost#bidding-strategies). */
export type RedditAdsBidType2Input = 'CPC' | 'CPM' | 'CPV' | 'CPV6' | 'CPV15';

/** The campaign's bid type. Required when `is_campaign_budget_optimization` is `true`. */
export type RedditAdsBidType3Input = 'CPC' | 'CPM' | 'CPV6' | 'CPV15' | null;

/** The amount to pay per bidding event (microcurrency). Must be between $3.50 and $100 USD when `bid_type` is `CPM`. */
export type RedditAdsBidValueInput = number | null;

/** The amount to pay per bidding event (microcurrency). */
export type RedditAdsBidValue2Input = number;

/** The amount to pay per bidding event (microcurrency). Used when `is_campaign_budget_optimization` is `true`. Optional when `bid_strategy` is `MAXIMIZE_VOLUME`. If set at campaign level, it can't be set at ad group level. */
export type RedditAdsBidValue3Input = number | null;

export type RedditAdsBusinessIdInput = RedditAdsIdInput & RedditAdsJsonValue;

/** The ID of the business that owns this custom audience. */
export type RedditAdsBusinessId2Input =
	RedditAdsComponentsSchemaBusinessIdInput | null;

export type RedditAdsCampaignCreateInput =
	| RedditAdsCampaignCreateManualInput
	| RedditAdsCampaignCreateAutomatedInput;

/** Create an automated Reddit Max campaign. Reddit Max campaigns always use campaign budget optimization, uniform delivery, and auction priority. See the [Max campaign setup guide](https://ads-api.reddit.com/docs/v3/guides/programs/campaign/max-campaign-setup) for the complete creation workflow.… */
export type RedditAdsCampaignCreateAutomatedInput = {
	/** The `AUTOMATED` type identifies a Reddit Max campaign. */
	type: 'AUTOMATED';
	/** The campaign name. */
	name: RedditAdsNonNullableInput;
	configured_status: RedditAdsConfiguredStatus3Input;
	/** The objective for the Reddit Max campaign. */
	objective:
		| 'APP_INSTALLS'
		| 'CLICKS'
		| 'CONVERSIONS'
		| 'LEAD_GENERATION'
		| 'SALES';
	/** Indicates whether the campaign falls under a [special ad category](https://business.reddithelp.com/s/article/about-campaigns#special-ad-category). This cannot be changed after the campaign is published. */
	special_ad_categories?: Array<'HOUSING_EMPLOYMENT_CREDIT' | 'NONE'> | null;
	funding_instrument_id?: RedditAdsFundingInstrumentIdInput;
	goal_value?: RedditAdsGoalValue3Input;
	goal_type?: RedditAdsGoalType3Input;
	start_time?: RedditAdsStartTime3Input;
	end_time?: RedditAdsEndTime3Input;
	schedule?: RedditAdsSchedule2Input;
	bid_value?: RedditAdsBidValue3Input;
	bid_strategy?: RedditAdsBidStrategy3Input;
	bid_type?: RedditAdsBidType3Input;
	optimization_goal?: RedditAdsOptimizationGoal3Input;
	spend_cap?: RedditAdsSpendCapInput;
	app_id?: RedditAdsAppIdInput;
	view_through_conversion_type?: RedditAdsViewThroughConversionType2Input;
	invoice_label?: RedditAdsInvoiceLabelInput;
	/** The Pixel ID used for measurement and optimization. Whether this is required depends on the objective and the ad account's measurement configuration. Retrieve available Pixels with `pixels.listByAdAccount`. */
	conversion_pixel_id?: RedditAdsConversionPixelId2Input;
};

export type RedditAdsCampaignCreateManualInput = {
	/** The campaign name. */
	name: RedditAdsNonNullableInput;
	configured_status: RedditAdsConfiguredStatus3Input;
	objective: RedditAdsObjectiveInput;
	use_catalog?: RedditAdsUseCatalogInput;
	funding_instrument_id?: RedditAdsFundingInstrumentIdInput;
	goal_value?: RedditAdsGoalValue3Input;
	special_ad_categories?: RedditAdsSpecialAdCategoriesInput;
	is_campaign_budget_optimization?: RedditAdsIsCampaignBudgetOptimization2Input;
	goal_type?: RedditAdsGoalType3Input;
	start_time?: RedditAdsStartTime3Input;
	end_time?: RedditAdsEndTime3Input;
	schedule?: RedditAdsSchedule2Input;
	bid_value?: RedditAdsBidValue3Input;
	bid_strategy?: RedditAdsBidStrategy3Input;
	bid_type?: RedditAdsBidType3Input;
	optimization_goal?: RedditAdsOptimizationGoal3Input;
	spend_cap?: RedditAdsSpendCapInput;
	app_id?: RedditAdsAppIdInput;
	view_through_conversion_type?: RedditAdsViewThroughConversionType2Input;
	invoice_label?: RedditAdsInvoiceLabelInput;
	conversion_pixel_id?: RedditAdsConversionPixelId2Input;
};

/** The campaign ID. */
export type RedditAdsCampaignIdInput = string;

/** The campaign's objective type. */
export type RedditAdsCampaignObjectiveTypeInput =
	| 'APP_INSTALLS'
	| 'BRAND_AWARENESS'
	| 'CATALOG_SALES'
	| 'CLICKS'
	| 'CONVERSIONS'
	| 'IMPRESSIONS'
	| 'LEAD_GENERATION'
	| 'SALES'
	| 'VIDEO_VIEWABLE_IMPRESSIONS'
	| null;

/** Partial campaign update. The campaign type is immutable. Existing clients may continue sending a matching `type`, but new integrations should omit it. */
export type RedditAdsCampaignPatchInput = {
	name?: RedditAdsName8Input;
	configured_status?: RedditAdsConfiguredStatus3Input;
	goal_value?: RedditAdsGoalValue3Input;
	funding_instrument_id?: RedditAdsFundingInstrumentIdInput;
	spend_cap?: RedditAdsSpendCapInput;
	bid_strategy?: RedditAdsBidStrategy3Input;
	bid_type?: RedditAdsBidType3Input;
	bid_value?: RedditAdsBidValue3Input;
	end_time?: RedditAdsEndTime3Input;
	start_time?: RedditAdsStartTime3Input;
	schedule?: RedditAdsSchedule2Input;
	invoice_label?: RedditAdsInvoiceLabelInput;
	objective?: RedditAdsObjectiveInput;
	use_catalog?: RedditAdsUseCatalogInput;
};

/** The `targeting.listCarriers` to target. */
export type RedditAdsCarriersInput = Array<
	| 'ATT_WIRELESS_US'
	| 'SPRINT_US'
	| 'TMOBILE_US'
	| 'VERIZON_US'
	| 'EE_UK'
	| 'VODAFONE_UK'
	| 'O2_UK'
	| 'THREE_UK'
	| 'SKY_MOBILE_UK'
	| 'BT_MOBILE_UK'
	| 'TALKTALK_UK'
	| 'VIRGIN_MEDIA_UK'
	| 'ROGERS_WIRELESS_CA'
	| 'BELL_MOBILITY_CA'
	| 'VIRGIN_MOBILE_CA'
	| 'BELL_MTS_CA'
	| 'TELUS_MOBILITY_CA'
	| 'SHAW_MOBILE_CA'
	| 'HI3G_ACCESS_AB_SE'
	| 'BOUYGUES_TELECOM'
	| 'FREE_MOBILE_SAS'
	| 'TELE2_SWEDEN'
	| 'SWISSCOM'
	| 'SOUTHERN_PHONE_COMPANY'
	| 'EXETEL'
	| 'TDC_DANMARK'
	| 'ODIDO_NETHERLANDS'
	| 'TELENOR_SVERIGE'
	| 'ICE_NORWAY'
	| 'OPTUS'
	| 'HI3G_ACCESS_AB_DK'
	| 'BELONG'
	| 'ORANGE_BELGIUM'
	| 'O2_DEUTSCHLAND'
	| 'BREDBAND2_AB'
	| 'SFR'
	| 'TELIA_NORGE_AS'
	| 'TELIA_FINLAND'
	| 'ELISA'
	| 'VODAFONE_AUSTRALIA'
	| 'ELISA_MOBILE'
	| 'TELENOR_AS'
	| 'PROXIMUS'
	| 'DNA_OYJ'
	| 'TELENOR_SVERIGE_AB'
	| 'EWETEL'
	| 'SPINTEL'
	| 'AUSSIE_BROADBAND'
	| 'ZIGGO'
	| 'VODAFONE_GERMANY'
	| 'IINET_LIMITED'
	| 'WILHELMTEL'
	| 'SUPERLOOP'
	| 'TELIA_SE'
	| 'TELSTRA_INTERNET'
	| 'ORANGE'
	| 'TELIA_DK'
	| 'TMOBILE_NETHERLANDS'
	| 'WIRELINE'
	| 'TPG_INTERNET'
	| 'SALT_MOBILE'
	| 'VOO'
	| 'TELIA_NORGE'
	| 'TELENOR_NORGE'
	| 'TELIA_MOBILE'
	| 'TELENET'
	| 'DEUTSCHE_TELEKOM_AG'
	| 'SUNRISE'
	| 'KPN'
	| 'BOOST_MOBILE'
	| 'COMCAST'
	| 'US_CELLULAR'
>;

/** The `targeting.listCarriers` to target. */
export type RedditAdsCarriers2Input = Array<
	| 'ATT_WIRELESS_US'
	| 'SPRINT_US'
	| 'TMOBILE_US'
	| 'VERIZON_US'
	| 'EE_UK'
	| 'VODAFONE_UK'
	| 'O2_UK'
	| 'THREE_UK'
	| 'SKY_MOBILE_UK'
	| 'BT_MOBILE_UK'
	| 'TALKTALK_UK'
	| 'VIRGIN_MEDIA_UK'
	| 'ROGERS_WIRELESS_CA'
	| 'BELL_MOBILITY_CA'
	| 'VIRGIN_MOBILE_CA'
	| 'BELL_MTS_CA'
	| 'TELUS_MOBILITY_CA'
	| 'SHAW_MOBILE_CA'
	| 'HI3G_ACCESS_AB_SE'
	| 'BOUYGUES_TELECOM'
	| 'FREE_MOBILE_SAS'
	| 'TELE2_SWEDEN'
	| 'SWISSCOM'
	| 'SOUTHERN_PHONE_COMPANY'
	| 'EXETEL'
	| 'TDC_DANMARK'
	| 'ODIDO_NETHERLANDS'
	| 'TELENOR_SVERIGE'
	| 'ICE_NORWAY'
	| 'OPTUS'
	| 'HI3G_ACCESS_AB_DK'
	| 'BELONG'
	| 'ORANGE_BELGIUM'
	| 'O2_DEUTSCHLAND'
	| 'BREDBAND2_AB'
	| 'SFR'
	| 'TELIA_NORGE_AS'
	| 'TELIA_FINLAND'
	| 'ELISA'
	| 'VODAFONE_AUSTRALIA'
	| 'ELISA_MOBILE'
	| 'TELENOR_AS'
	| 'PROXIMUS'
	| 'DNA_OYJ'
	| 'TELENOR_SVERIGE_AB'
	| 'EWETEL'
	| 'SPINTEL'
	| 'AUSSIE_BROADBAND'
	| 'ZIGGO'
	| 'VODAFONE_GERMANY'
	| 'IINET_LIMITED'
	| 'WILHELMTEL'
	| 'SUPERLOOP'
	| 'TELIA_SE'
	| 'TELSTRA_INTERNET'
	| 'ORANGE'
	| 'TELIA_DK'
	| 'TMOBILE_NETHERLANDS'
	| 'WIRELINE'
	| 'TPG_INTERNET'
	| 'SALT_MOBILE'
	| 'VOO'
	| 'TELIA_NORGE'
	| 'TELENOR_NORGE'
	| 'TELIA_MOBILE'
	| 'TELENET'
	| 'DEUTSCHE_TELEKOM_AG'
	| 'SUNRISE'
	| 'KPN'
	| 'BOOST_MOBILE'
	| 'COMCAST'
	| 'US_CELLULAR'
> | null;

/** The window for click attributions. Used for reporting. */
export type RedditAdsClickAttributionWindowInput = 'DAY' | 'MONTH' | 'WEEK';

/** The URL users are directed to when they click the ad. When `shopping_creative` is set (catalog/product ads), `click_url` is not used for ad delivery; if both are sent in create or update requests, `click_url` is ignored. Important: Updating an ad or creative may update `destination_url`, which… */
export type RedditAdsClickUrlInput = string | null;

/** Optional query parameters to be appended to the `click_url`. */
export type RedditAdsClickUrlQueryParametersInput =
	Array<RedditAdsQueryParameterInput> | null;

/** The `targeting.listCommunities` to target. */
export type RedditAdsCommunitiesInput = Array<string>;

/** The `targeting.listCommunities` to target. */
export type RedditAdsCommunities2Input = Array<string>;

/** The type of source for conversion events. */
export type RedditAdsComponentsEnumActionSourceInput =
	| 'WEBSITE'
	| 'APP'
	| 'PHYSICAL_STORE'
	| 'OTHER';

/** The metric ("tracking type") to return for a name-keyed conversion custom event. */
export type RedditAdsComponentsEnumConversionCustomEventMetricTypeInput =
	| 'VIEWS'
	| 'CLICKS'
	| 'ECPA'
	| 'TOTAL_VALUE'
	| 'TOTAL_ITEMS'
	| 'AVG_VALUE'
	| 'ROAS';

/** The base conversion field to use for the metric. */
export type RedditAdsComponentsEnumConversionFieldInput =
	| 'CONVERSION_ADD_TO_CART_AVG_VALUE'
	| 'CONVERSION_ADD_TO_CART_CLICKS'
	| 'CONVERSION_ADD_TO_CART_ECPA'
	| 'CONVERSION_ADD_TO_CART_TOTAL_ITEMS'
	| 'CONVERSION_ADD_TO_CART_TOTAL_VALUE'
	| 'CONVERSION_ADD_TO_CART_VIEWS'
	| 'CONVERSION_ADD_TO_WISHLIST_AVG_VALUE'
	| 'CONVERSION_ADD_TO_WISHLIST_CLICKS'
	| 'CONVERSION_ADD_TO_WISHLIST_ECPA'
	| 'CONVERSION_ADD_TO_WISHLIST_TOTAL_ITEMS'
	| 'CONVERSION_ADD_TO_WISHLIST_TOTAL_VALUE'
	| 'CONVERSION_ADD_TO_WISHLIST_VIEWS'
	| 'CONVERSION_CUSTOM_AVG_VALUE'
	| 'CONVERSION_CUSTOM_CLICKS'
	| 'CONVERSION_CUSTOM_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_10_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_10_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_10_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_10_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_10_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_10_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_10_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_11_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_11_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_11_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_11_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_11_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_11_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_11_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_12_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_12_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_12_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_12_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_12_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_12_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_12_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_13_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_13_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_13_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_13_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_13_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_13_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_13_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_14_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_14_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_14_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_14_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_14_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_14_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_14_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_15_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_15_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_15_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_15_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_15_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_15_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_15_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_16_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_16_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_16_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_16_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_16_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_16_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_16_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_17_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_17_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_17_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_17_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_17_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_17_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_17_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_18_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_18_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_18_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_18_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_18_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_18_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_18_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_19_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_19_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_19_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_19_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_19_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_19_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_19_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_1_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_1_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_1_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_1_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_1_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_1_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_1_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_20_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_20_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_20_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_20_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_20_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_20_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_20_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_2_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_2_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_2_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_2_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_2_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_2_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_2_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_3_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_3_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_3_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_3_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_3_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_3_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_3_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_4_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_4_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_4_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_4_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_4_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_4_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_4_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_5_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_5_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_5_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_5_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_5_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_5_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_5_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_6_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_6_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_6_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_6_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_6_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_6_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_6_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_7_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_7_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_7_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_7_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_7_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_7_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_7_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_8_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_8_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_8_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_8_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_8_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_8_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_8_VIEWS'
	| 'CONVERSION_CUSTOM_EVENT_9_AVG_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_9_CLICKS'
	| 'CONVERSION_CUSTOM_EVENT_9_ECPA'
	| 'CONVERSION_CUSTOM_EVENT_9_ROAS'
	| 'CONVERSION_CUSTOM_EVENT_9_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_EVENT_9_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_EVENT_9_VIEWS'
	| 'CONVERSION_CUSTOM_TOTAL_ITEMS'
	| 'CONVERSION_CUSTOM_TOTAL_VALUE'
	| 'CONVERSION_CUSTOM_VIEWS'
	| 'CONVERSION_LEAD_AVG_VALUE'
	| 'CONVERSION_LEAD_CLICKS'
	| 'CONVERSION_LEAD_ECPA'
	| 'CONVERSION_LEAD_TOTAL_VALUE'
	| 'CONVERSION_LEAD_VIEWS'
	| 'CONVERSION_PAGE_VISIT_CLICKS'
	| 'CONVERSION_PAGE_VISIT_ECPA'
	| 'CONVERSION_PAGE_VISIT_VIEWS'
	| 'CONVERSION_PURCHASE_AVG_VALUE'
	| 'CONVERSION_PURCHASE_CLICKS'
	| 'CONVERSION_PURCHASE_ECPA'
	| 'CONVERSION_PURCHASE_TOTAL_ITEMS'
	| 'CONVERSION_PURCHASE_TOTAL_VALUE'
	| 'CONVERSION_PURCHASE_VIEWS'
	| 'CONVERSION_ROAS'
	| 'CONVERSION_SEARCH_CLICKS'
	| 'CONVERSION_SEARCH_ECPA'
	| 'CONVERSION_SEARCH_VIEWS'
	| 'CONVERSION_SIGN_UP_CLICKS'
	| 'CONVERSION_SIGN_UP_ECPA'
	| 'CONVERSION_SIGN_UP_VIEWS'
	| 'CONVERSION_SIGNUP_AVG_VALUE'
	| 'CONVERSION_SIGNUP_TOTAL_VALUE'
	| 'CONVERSION_VIEW_CONTENT_CLICKS'
	| 'CONVERSION_VIEW_CONTENT_ECPA'
	| 'CONVERSION_VIEW_CONTENT_VIEWS';

/** The image crop type. */
export type RedditAdsComponentsEnumImageCropTypeInput = 'MANUAL';

/** The language's code ([ISO 639-1](https://www.loc.gov/standards/iso639-2/php/code_list.php)). */
export type RedditAdsComponentsEnumTargetingLanguageCodesInput =
	| 'AR'
	| 'CS'
	| 'DA'
	| 'DE'
	| 'EL'
	| 'EN'
	| 'ES'
	| 'FI'
	| 'FR'
	| 'HU'
	| 'IT'
	| 'JA'
	| 'KO'
	| 'NL'
	| 'NO'
	| 'PL'
	| 'PT'
	| 'RO'
	| 'SV'
	| 'VI'
	| 'ZH';

/** The attribution conversion type. Valid for cost-per-action (CPA) bid types. Also configures the attribution type to query when calculating effective-cost-per-action (eCPA) fields. */
export type RedditAdsComponentsEnumsAttributionTypeInput =
	| 'ALL_CONVERSION'
	| 'CLICK_THROUGH_CONVERSION'
	| 'VIEW_THROUGH_CONVERSION';

/** The max time to elapse between the start and end of a conversion. */
export type RedditAdsComponentsEnumsAttributionWindowInput =
	| 'DAY'
	| 'WEEK'
	| 'MONTH';

/** The user's role in a business. Used to filter businesses by the user's role. */
export type RedditAdsComponentsEnumsBusinessRoleInput =
	| 'BUSINESS_ADMIN'
	| 'CATALOG_ADMIN';

/** The call to action text. */
export type RedditAdsComponentsEnumsCallToActionInput =
	| 'Apply Now'
	| 'Contact Us'
	| 'Download'
	| 'Get a Quote'
	| 'Get Showtimes'
	| 'Install'
	| 'Learn More'
	| 'Order Now'
	| 'Play Now'
	| 'Pre-order Now'
	| 'See Menu'
	| 'Shop Now'
	| 'Sign Up'
	| 'View More'
	| 'Watch Now'
	| 'Book Now'
	| 'Buy Tickets'
	| 'Get Directions'
	| 'Listen Now'
	| 'Read More'
	| 'Subscribe'
	| 'Visit Store'
	| 'Donate Now'
	| 'Remind Me'
	| null;

/** The issue code encountered in the catalog import. */
export type RedditAdsComponentsEnumsCatalogImportIssueCodeInput =
	| 'INTERNAL_ERROR'
	| 'FETCH_ERROR'
	| 'FILE_NOT_FOUND'
	| 'INVALID_FEED_URL'
	| 'UNAUTHORIZED_ERROR'
	| 'INVALID_FILE_FORMAT'
	| 'INVALID_FILE_ENCODING'
	| 'INVALID_FILE_HEADER'
	| 'INVALID_LINE_FORMAT'
	| 'INVALID_DELIMITER'
	| 'INCORRECT_PRODUCTS_COUNT'
	| 'MISSING_PRODUCT_ID'
	| 'MISSING_TITLE'
	| 'MISSING_DESCRIPTION'
	| 'MISSING_LINK'
	| 'MISSING_IMAGE_LINK'
	| 'MISSING_PRICE'
	| 'INVALID_PRODUCT_ID'
	| 'INVALID_TITLE'
	| 'INVALID_DESCRIPTION'
	| 'INVALID_LINK'
	| 'INVALID_IMAGE_LINK'
	| 'INVALID_PRICE'
	| 'INVALID_ITEM_GROUP_ID'
	| 'INVALID_ADDITIONAL_IMAGE_LINKS'
	| 'INVALID_MOBILE_LINK'
	| 'INVALID_SALE_PRICE'
	| 'INVALID_PRODUCT_TYPE'
	| 'INVALID_COLOR'
	| 'INVALID_CUSTOM_LABEL_0'
	| 'INVALID_CUSTOM_LABEL_1'
	| 'INVALID_CUSTOM_LABEL_2'
	| 'INVALID_CUSTOM_LABEL_3'
	| 'INVALID_CUSTOM_LABEL_4'
	| 'INVALID_SALE_PRICE_EFFECTIVE_DATE'
	| 'INVALID_EXPIRATION_DATE'
	| 'INVALID_ADULT'
	| 'INVALID_AGE_GROUP'
	| 'INVALID_GENDER'
	| 'INVALID_MATERIAL'
	| 'INVALID_PATTERN'
	| 'INVALID_SIZE'
	| 'INVALID_SIZE_TYPE'
	| 'INVALID_BRAND'
	| 'INVALID_CONDITION'
	| 'INVALID_GTIN'
	| 'INVALID_MPN'
	| 'INVALID_AVAILABILITY'
	| 'INVALID_AVERAGE_REVIEW_RATING'
	| 'INVALID_COST_OF_GOODS_SOLD'
	| 'INVALID_CUSTOM_NUMBER_0'
	| 'INVALID_CUSTOM_NUMBER_1'
	| 'INVALID_CUSTOM_NUMBER_2'
	| 'INVALID_CUSTOM_NUMBER_3'
	| 'INVALID_CUSTOM_NUMBER_4'
	| 'INVALID_GOOGLE_PRODUCT_CATEGORY'
	| 'INVALID_IS_BUNDLE'
	| 'INVALID_LIFESTYLE_IMAGE_LINK'
	| 'INVALID_NUMBER_OF_RATINGS'
	| 'INVALID_PLATFORM_SPECIFIC_LINK'
	| 'INVALID_PRODUCT_DETAIL'
	| 'INVALID_PRODUCT_HIGHLIGHT'
	| 'INCOMPATIBLE_WITH_FUTURE_RELEASE';

/** The issue code encountered in the catalog product. */
export type RedditAdsComponentsEnumsCatalogProductIssueCodeInput =
	| 'INVALID_ADDITIONAL_IMAGE_LINKS'
	| 'INVALID_SALE_PRICE'
	| 'INVALID_SALE_PRICE_EFFECTIVE_DATE'
	| 'INVALID_EXPIRATION_DATE'
	| 'IMAGE_PROCESSING_ERROR'
	| 'IMAGE_REJECTED'
	| 'LOW_IMAGE_QUALITY'
	| 'INVALID_CUSTOM_LABEL_0'
	| 'INVALID_CUSTOM_LABEL_1'
	| 'INVALID_CUSTOM_LABEL_2'
	| 'INVALID_CUSTOM_LABEL_3'
	| 'INVALID_CUSTOM_LABEL_4'
	| 'INVALID_GOOGLE_PRODUCT_CATEGORY'
	| 'INVALID_PRODUCT_TYPE'
	| 'INVALID_BRAND'
	| 'INVALID_GTIN'
	| 'INVALID_MPN'
	| 'INVALID_ITEM_GROUP_ID'
	| 'INVALID_COST_OF_GOODS_SOLD'
	| 'INVALID_AVAILABILITY'
	| 'INVALID_MOBILE_LINK'
	| 'INVALID_PLATFORM_SPECIFIC_LINK'
	| 'INVALID_AVERAGE_REVIEW_RATING'
	| 'INVALID_NUMBER_OF_RATINGS'
	| 'INVALID_CONDITION'
	| 'INVALID_AGE_GROUP'
	| 'INVALID_GENDER'
	| 'INVALID_COLOR'
	| 'INVALID_SIZE'
	| 'INVALID_SIZE_TYPE'
	| 'INVALID_MATERIAL'
	| 'INVALID_PATTERN'
	| 'INVALID_CUSTOM_NUMBER_0'
	| 'INVALID_CUSTOM_NUMBER_1'
	| 'INVALID_CUSTOM_NUMBER_2'
	| 'INVALID_CUSTOM_NUMBER_3'
	| 'INVALID_CUSTOM_NUMBER_4'
	| 'INVALID_PRODUCT_DETAIL'
	| 'INVALID_PRODUCT_HIGHLIGHT'
	| 'INVALID_LIFESTYLE_IMAGE_LINK'
	| 'INVALID_IS_BUNDLE'
	| 'INCOMPATIBLE_WITH_FUTURE_RELEASE';

/** The type of conversion event for an ad. Only used for shopping ads targeting. */
export type RedditAdsComponentsEnumsConversionEventTypeInput =
	| 'ADD_TO_CART'
	| 'ADD_TO_WISHLIST'
	| 'PURCHASE'
	| 'SEARCH'
	| 'VIEW_CONTENT';

/** The currency symbol used ([ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)). */
export type RedditAdsComponentsEnumsCurrencyInput =
	| 'AED'
	| 'AFN'
	| 'ALL'
	| 'AMD'
	| 'ANG'
	| 'AOA'
	| 'ARS'
	| 'AUD'
	| 'AWG'
	| 'AZN'
	| 'BAM'
	| 'BBD'
	| 'BDT'
	| 'BGN'
	| 'BHD'
	| 'BIF'
	| 'BMD'
	| 'BND'
	| 'BOB'
	| 'BOV'
	| 'BRL'
	| 'BSD'
	| 'BTN'
	| 'BWP'
	| 'BYN'
	| 'BZD'
	| 'CAD'
	| 'CDF'
	| 'CHE'
	| 'CHF'
	| 'CHW'
	| 'CLF'
	| 'CLP'
	| 'CNY'
	| 'COP'
	| 'COU'
	| 'CRC'
	| 'CUC'
	| 'CUP'
	| 'CVE'
	| 'CZK'
	| 'DJF'
	| 'DKK'
	| 'DOP'
	| 'DZD'
	| 'EGP'
	| 'ERN'
	| 'ETB'
	| 'EUR'
	| 'FJD'
	| 'FKP'
	| 'GBP'
	| 'GEL'
	| 'GHS'
	| 'GIP'
	| 'GMD'
	| 'GNF'
	| 'GTQ'
	| 'GYD'
	| 'HKD'
	| 'HNL'
	| 'HRK'
	| 'HTG'
	| 'HUF'
	| 'IDR'
	| 'ILS'
	| 'INR'
	| 'IQD'
	| 'IRR'
	| 'ISK'
	| 'JMD'
	| 'JOD'
	| 'JPY'
	| 'KES'
	| 'KGS'
	| 'KHR'
	| 'KMF'
	| 'KPW'
	| 'KRW'
	| 'KWD'
	| 'KYD'
	| 'KZT'
	| 'LAK'
	| 'LBP'
	| 'LKR'
	| 'LRD'
	| 'LSL'
	| 'LYD'
	| 'MAD'
	| 'MDL'
	| 'MGA'
	| 'MKD'
	| 'MMK'
	| 'MNT'
	| 'MOP'
	| 'MRU'
	| 'MUR'
	| 'MVR'
	| 'MWK'
	| 'MXN'
	| 'MXV'
	| 'MYR'
	| 'MZN'
	| 'NAD'
	| 'NGN'
	| 'NIO'
	| 'NOK'
	| 'NPR'
	| 'NZD'
	| 'OMR'
	| 'PAB'
	| 'PEN'
	| 'PGK'
	| 'PHP'
	| 'PKR'
	| 'PLN'
	| 'PYG'
	| 'QAR'
	| 'RON'
	| 'RSD'
	| 'RUB'
	| 'RWF'
	| 'SAR'
	| 'SBD'
	| 'SCR'
	| 'SDG'
	| 'SEK'
	| 'SGD'
	| 'SHP'
	| 'SLL'
	| 'SOS'
	| 'SRD'
	| 'SSP'
	| 'STN'
	| 'SVC'
	| 'SYP'
	| 'SZL'
	| 'THB'
	| 'TJS'
	| 'TMT'
	| 'TND'
	| 'TOP'
	| 'TRY'
	| 'TTD'
	| 'TWD'
	| 'TZS'
	| 'UAH'
	| 'UGX'
	| 'USD'
	| 'USN'
	| 'UYI'
	| 'UYU'
	| 'UYW'
	| 'UZS'
	| 'VES'
	| 'VND'
	| 'VUV'
	| 'WST'
	| 'XAF'
	| 'XAG'
	| 'XAU'
	| 'XBA'
	| 'XBB'
	| 'XBC'
	| 'XBD'
	| 'XCD'
	| 'XDR'
	| 'XOF'
	| 'XPD'
	| 'XPF'
	| 'XPT'
	| 'XSU'
	| 'XTS'
	| 'XUA'
	| 'XXX'
	| 'YER'
	| 'ZAR'
	| 'ZMW'
	| 'ZWL';

export type RedditAdsComponentsEnumsCustomAudienceSupportedSchemasInput = Array<
	'EMAIL_SHA256' | 'MAID_SHA256'
>;

/** Operation to perform on the custom audience's users. */
export type RedditAdsComponentsEnumsCustomAudienceUpdateActionInput =
	| 'ADD'
	| 'REMOVE';

/** User identifier type for data deletion. */
export type RedditAdsComponentsEnumsDataDeletionIdentifierTypeInput =
	| 'EMAIL'
	| 'PHONE_NUMBER'
	| 'IDFA'
	| 'AAID'
	| 'EXTERNAL_ID';

export type RedditAdsComponentsEnumsEngagementTrackingTypesInput =
	| 'IMPRESSIONS'
	| 'CLICKS'
	| 'UPVOTES'
	| 'COMMENT_SUBMISSIONS'
	| 'VIDEO_WATCHED_50_PERCENT'
	| 'VIDEO_WATCHED_100_PERCENT'
	| 'VIDEO_STARTED';

/** The goal objective of the ad group. */
export type RedditAdsComponentsEnumsGoalTypeInput =
	| 'DAILY_SPEND'
	| 'LIFETIME_SPEND'
	| 'CLICKS'
	| 'CONVERSIONS'
	| 'IMPRESSIONS'
	| 'PERCENTAGE'
	| 'VIDEO_VIEWABLE_IMPRESSIONS'
	| null;

/** The industry type. */
export type RedditAdsComponentsEnumsIndustryTypeInput =
	| 'ADULT'
	| 'ADVERTISING'
	| 'ALCOHOL'
	| 'AUTO'
	| 'CLOTHING_AND_FASHION'
	| 'CONSULTING'
	| 'CONSUMER_PACKAGED_GOODS'
	| 'DATING'
	| 'EDUCATION'
	| 'EMPLOYMENT'
	| 'ENTERTAINMENT'
	| 'FINANCIAL_SERVICES'
	| 'GAMBLING_AND_FANTASY_SPORTS'
	| 'GAMING'
	| 'HEALTH_AND_BEAUTY'
	| 'OTHER'
	| 'POLITICS_AND_GOVERNMENT'
	| 'PUBLISHING'
	| 'REAL_ESTATE'
	| 'RESTAURANTS_AND_FOOD'
	| 'RETAIL_AND_ECOMMERCE'
	| 'SPORTS'
	| 'TECH_B2B'
	| 'TECH_B2C'
	| 'TECH_OTHER'
	| 'TRAVEL';

/** The call to action text. */
export type RedditAdsComponentsEnumsNonNullCallToActionInput =
	| 'Apply Now'
	| 'Contact Us'
	| 'Download'
	| 'Get a Quote'
	| 'Get Showtimes'
	| 'Install'
	| 'Learn More'
	| 'Order Now'
	| 'Play Now'
	| 'Pre-order Now'
	| 'See Menu'
	| 'Shop Now'
	| 'Sign Up'
	| 'View More'
	| 'Watch Now'
	| 'Book Now'
	| 'Buy Tickets'
	| 'Get Directions'
	| 'Listen Now'
	| 'Read More'
	| 'Subscribe'
	| 'Visit Store'
	| 'Donate Now'
	| 'Remind Me';

export type RedditAdsComponentsEnumsOptimizationGoalInput =
	| 'ADD_TO_CART'
	| 'ADD_TO_WISHLIST'
	| 'CLICKS'
	| 'LEAD'
	| 'PAGE_VISIT'
	| 'PURCHASE'
	| 'SEARCH'
	| 'SIGN_UP'
	| 'UNKNOWN'
	| 'VIEW_CONTENT'
	| 'MOBILE_CONVERSION_INSTALL'
	| 'MOBILE_CONVERSION_SIGN_UP'
	| 'MOBILE_CONVERSION_ADD_PAYMENT_INFO'
	| 'MOBILE_CONVERSION_ADD_TO_CART'
	| 'MOBILE_CONVERSION_PURCHASE'
	| 'MOBILE_CONVERSION_LEVEL_ACHIEVED'
	| 'MOBILE_CONVERSION_START_TRIAL'
	| 'MOBILE_CONVERSION_SUBSCRIBE'
	| 'MOBILE_CONVERSION_FIRST_TIME_PURCHASE'
	| 'LANDING_PAGE_VISIT'
	| 'VIDEO_VIEW_6S'
	| 'VIDEO_VIEW_15S'
	| null;

export type RedditAdsComponentsEnumsOptimizationGoalNonNullInput =
	| 'ADD_TO_CART'
	| 'ADD_TO_WISHLIST'
	| 'CLICKS'
	| 'LEAD'
	| 'PAGE_VISIT'
	| 'PURCHASE'
	| 'SEARCH'
	| 'SIGN_UP'
	| 'UNKNOWN'
	| 'VIEW_CONTENT'
	| 'MOBILE_CONVERSION_INSTALL'
	| 'MOBILE_CONVERSION_SIGN_UP'
	| 'MOBILE_CONVERSION_ADD_PAYMENT_INFO'
	| 'MOBILE_CONVERSION_ADD_TO_CART'
	| 'MOBILE_CONVERSION_PURCHASE'
	| 'MOBILE_CONVERSION_COMPLETED_TUTORIAL'
	| 'MOBILE_CONVERSION_LEVEL_ACHIEVED'
	| 'MOBILE_CONVERSION_SPEND_CREDITS'
	| 'MOBILE_CONVERSION_REINSTALL'
	| 'MOBILE_CONVERSION_UNLOCK_ACHIEVEMENT'
	| 'MOBILE_CONVERSION_START_TRIAL'
	| 'MOBILE_CONVERSION_SUBSCRIBE'
	| 'MOBILE_CONVERSION_ONBOARD_STARTED'
	| 'MOBILE_CONVERSION_FIRST_TIME_PURCHASE'
	| 'LANDING_PAGE_VISIT'
	| 'VIDEO_VIEW_6S'
	| 'VIDEO_VIEW_15S';

export type RedditAdsComponentsEnumsOptimizationGoalWithoutCustomEventInput =
	| 'ADD_TO_CART'
	| 'ADD_TO_WISHLIST'
	| 'CLICKS'
	| 'LEAD'
	| 'PAGE_VISIT'
	| 'PURCHASE'
	| 'SEARCH'
	| 'SIGN_UP'
	| 'UNKNOWN'
	| 'VIEW_CONTENT'
	| 'MOBILE_CONVERSION_INSTALL'
	| 'MOBILE_CONVERSION_SIGN_UP'
	| 'MOBILE_CONVERSION_ADD_PAYMENT_INFO'
	| 'MOBILE_CONVERSION_ADD_TO_CART'
	| 'MOBILE_CONVERSION_PURCHASE'
	| 'MOBILE_CONVERSION_LEVEL_ACHIEVED'
	| 'MOBILE_CONVERSION_START_TRIAL'
	| 'MOBILE_CONVERSION_SUBSCRIBE'
	| 'MOBILE_CONVERSION_FIRST_TIME_PURCHASE'
	| 'LANDING_PAGE_VISIT'
	| 'VIDEO_VIEW_6S'
	| 'VIDEO_VIEW_15S'
	| null;

/** Enum representing the placement of a creative. */
export type RedditAdsComponentsEnumsPlacementsInput = 'FEED' | 'COMMENTS_PAGE';

/** The product availability. */
export type RedditAdsComponentsEnumsProductAvailabilityStatusInput =
	| 'BACKORDER'
	| 'IN_STOCK'
	| 'OUT_OF_STOCK'
	| 'PREORDER'
	| null;

/** How you would like your metrics broken down. */
export type RedditAdsComponentsEnumsReportBreakdownInput =
	| 'AD_ACCOUNT_ID'
	| 'AD_GROUP_ID'
	| 'AD_ID'
	| 'CAMPAIGN_ID'
	| 'COUNTRY'
	| 'DATE'
	| 'HOUR'
	| 'DMA'
	| 'METRO'
	| 'CAROUSEL_CARD'
	| 'GALLERY_ITEM_ID'
	| 'GENDER'
	| 'INTEREST'
	| 'KEYWORD'
	| 'PLACEMENT'
	| 'OS_TYPE'
	| 'ASSET_ID'
	| 'REGION'
	| 'COMMUNITY'
	| 'LANGUAGE';

/** A field to return in the report metrics. Use `conversion_custom_events` to request custom conversion events by name. */
export type RedditAdsComponentsEnumsReportFieldInput =
	| 'ACCOUNT_ID'
	| 'AD_CREATE_TIME'
	| 'AD_EFFECTIVE_STATUS'
	| 'AGE'
	| 'AD_GROUP_ID'
	| 'AD_ID'
	| 'AD_UPDATE_TIME'
	| 'ADGROUP_CREATE_TIME'
	| 'ADGROUP_UPDATE_TIME'
	| 'APP_INSTALL_MMP_AD_CLICK_COUNT'
	| 'APP_INSTALL_MMP_AD_CLICK_CVR'
	| 'APP_INSTALL_MMP_AD_CLICK_ECPA'
	| 'APP_INSTALL_MMP_AD_VIEW_COUNT'
	| 'APP_INSTALL_MMP_AD_VIEW_CVR'
	| 'APP_INSTALL_MMP_AD_VIEW_ECPA'
	| 'APP_INSTALL_MMP_ADD_PAYMENT_INFO_COUNT'
	| 'APP_INSTALL_MMP_ADD_PAYMENT_INFO_CVR'
	| 'APP_INSTALL_MMP_ADD_PAYMENT_INFO_ECPA'
	| 'APP_INSTALL_MMP_ADD_TO_CART_COUNT'
	| 'APP_INSTALL_MMP_ADD_TO_CART_CVR'
	| 'APP_INSTALL_MMP_ADD_TO_CART_ECPA'
	| 'APP_INSTALL_MMP_ADD_TO_WISHLIST_COUNT'
	| 'APP_INSTALL_MMP_ADD_TO_WISHLIST_CVR'
	| 'APP_INSTALL_MMP_ADD_TO_WISHLIST_ECPA'
	| 'APP_INSTALL_MMP_APP_LAUNCH_COUNT'
	| 'APP_INSTALL_MMP_APP_LAUNCH_CVR'
	| 'APP_INSTALL_MMP_APP_LAUNCH_ECPA'
	| 'APP_INSTALL_MMP_CHECKOUT_COUNT'
	| 'APP_INSTALL_MMP_CHECKOUT_CVR'
	| 'APP_INSTALL_MMP_CHECKOUT_ECPA'
	| 'APP_INSTALL_MMP_COMPLETED_TUTORIAL_COUNT'
	| 'APP_INSTALL_MMP_COMPLETED_TUTORIAL_CVR'
	| 'APP_INSTALL_MMP_COMPLETED_TUTORIAL_ECPA'
	| 'APP_INSTALL_MMP_FIRST_TIME_PURCHASE_COUNT'
	| 'APP_INSTALL_MMP_FIRST_TIME_PURCHASE_CVR'
	| 'APP_INSTALL_MMP_FIRST_TIME_PURCHASE_ECPA'
	| 'APP_INSTALL_MMP_INSTALL_COUNT'
	| 'APP_INSTALL_MMP_INSTALL_CVR'
	| 'APP_INSTALL_MMP_INSTALL_ECPA'
	| 'APP_INSTALL_MMP_LEVEL_ACHIEVED_COUNT'
	| 'APP_INSTALL_MMP_LEVEL_ACHIEVED_CVR'
	| 'APP_INSTALL_MMP_LEVEL_ACHIEVED_ECPA'
	| 'APP_INSTALL_MMP_LOGIN_COUNT'
	| 'APP_INSTALL_MMP_LOGIN_CVR'
	| 'APP_INSTALL_MMP_LOGIN_ECPA'
	| 'APP_INSTALL_MMP_ONBOARD_COMPLETED_COUNT'
	| 'APP_INSTALL_MMP_ONBOARD_COMPLETED_CVR'
	| 'APP_INSTALL_MMP_ONBOARD_COMPLETED_ECPA'
	| 'APP_INSTALL_MMP_ONBOARD_STARTED_COUNT'
	| 'APP_INSTALL_MMP_ONBOARD_STARTED_CVR'
	| 'APP_INSTALL_MMP_ONBOARD_STARTED_ECPA'
	| 'APP_INSTALL_MMP_PURCHASE_COUNT'
	| 'APP_INSTALL_MMP_PURCHASE_CVR'
	| 'APP_INSTALL_MMP_PURCHASE_ECPA'
	| 'APP_INSTALL_MMP_RATE_COUNT'
	| 'APP_INSTALL_MMP_RATE_CVR'
	| 'APP_INSTALL_MMP_RATE_ECPA'
	| 'APP_INSTALL_MMP_REINSTALL_COUNT'
	| 'APP_INSTALL_MMP_REINSTALL_CVR'
	| 'APP_INSTALL_MMP_REINSTALL_ECPA'
	| 'APP_INSTALL_MMP_REVENUE'
	| 'APP_INSTALL_MMP_ROAS'
	| 'APP_INSTALL_MMP_SEARCH_COUNT'
	| 'APP_INSTALL_MMP_SEARCH_CVR'
	| 'APP_INSTALL_MMP_SEARCH_ECPA'
	| 'APP_INSTALL_MMP_SIGN_UP_COUNT'
	| 'APP_INSTALL_MMP_SIGN_UP_CVR'
	| 'APP_INSTALL_MMP_SIGN_UP_ECPA'
	| 'APP_INSTALL_MMP_SPEND_CREDITS_COUNT'
	| 'APP_INSTALL_MMP_SPEND_CREDITS_CVR'
	| 'APP_INSTALL_MMP_SPEND_CREDITS_ECPA'
	| 'APP_INSTALL_MMP_START_TRIAL_COUNT'
	| 'APP_INSTALL_MMP_START_TRIAL_CVR'
	| 'APP_INSTALL_MMP_START_TRIAL_ECPA'
	| 'APP_INSTALL_MMP_SUBSCRIBE_COUNT'
	| 'APP_INSTALL_MMP_SUBSCRIBE_CVR'
	| 'APP_INSTALL_MMP_SUBSCRIBE_ECPA'
	| 'APP_INSTALL_MMP_TOTAL_CONVERSIONS'
	| 'APP_INSTALL_MMP_TOTAL_INSTALL_COUNT'
	| 'APP_INSTALL_MMP_TOTAL_INSTALL_CVR'
	| 'APP_INSTALL_MMP_TOTAL_INSTALL_ECPA'
	| 'APP_INSTALL_MMP_UNLOCK_ACHIEVEMENT_COUNT'
	| 'APP_INSTALL_MMP_UNLOCK_ACHIEVEMENT_CVR'
	| 'APP_INSTALL_MMP_UNLOCK_ACHIEVEMENT_ECPA'
	| 'APP_INSTALL_MMP_VIEW_CONTENT_COUNT'
	| 'APP_INSTALL_MMP_VIEW_CONTENT_CVR'
	| 'APP_INSTALL_MMP_VIEW_CONTENT_ECPA'
	| 'APP_INSTALL_SKAN_AD_CLICK_COUNT'
	| 'APP_INSTALL_SKAN_AD_CLICK_CVR'
	| 'APP_INSTALL_SKAN_AD_CLICK_ECPA'
	| 'APP_INSTALL_SKAN_AD_VIEW_COUNT'
	| 'APP_INSTALL_SKAN_AD_VIEW_CVR'
	| 'APP_INSTALL_SKAN_AD_VIEW_ECPA'
	| 'APP_INSTALL_SKAN_ADD_PAYMENT_INFO_COUNT'
	| 'APP_INSTALL_SKAN_ADD_PAYMENT_INFO_CVR'
	| 'APP_INSTALL_SKAN_ADD_PAYMENT_INFO_ECPA'
	| 'APP_INSTALL_SKAN_ADD_TO_CART_COUNT'
	| 'APP_INSTALL_SKAN_ADD_TO_CART_CVR'
	| 'APP_INSTALL_SKAN_ADD_TO_CART_ECPA'
	| 'APP_INSTALL_SKAN_ADD_TO_WISHLIST_COUNT'
	| 'APP_INSTALL_SKAN_ADD_TO_WISHLIST_CVR'
	| 'APP_INSTALL_SKAN_ADD_TO_WISHLIST_ECPA'
	| 'APP_INSTALL_SKAN_APP_LAUNCH_COUNT'
	| 'APP_INSTALL_SKAN_APP_LAUNCH_CVR'
	| 'APP_INSTALL_SKAN_APP_LAUNCH_ECPA'
	| 'APP_INSTALL_SKAN_CHECKOUT_COUNT'
	| 'APP_INSTALL_SKAN_CHECKOUT_CVR'
	| 'APP_INSTALL_SKAN_CHECKOUT_ECPA'
	| 'APP_INSTALL_SKAN_COMPLETED_TUTORIAL_COUNT'
	| 'APP_INSTALL_SKAN_COMPLETED_TUTORIAL_CVR'
	| 'APP_INSTALL_SKAN_COMPLETED_TUTORIAL_ECPA'
	| 'APP_INSTALL_SKAN_FIRST_TIME_PURCHASE_COUNT'
	| 'APP_INSTALL_SKAN_FIRST_TIME_PURCHASE_CVR'
	| 'APP_INSTALL_SKAN_FIRST_TIME_PURCHASE_ECPA'
	| 'APP_INSTALL_SKAN_INSTALL_COUNT'
	| 'APP_INSTALL_SKAN_INSTALL_CVR'
	| 'APP_INSTALL_SKAN_INSTALL_ECPA'
	| 'APP_INSTALL_SKAN_LEVEL_ACHIEVED_COUNT'
	| 'APP_INSTALL_SKAN_LEVEL_ACHIEVED_CVR'
	| 'APP_INSTALL_SKAN_LEVEL_ACHIEVED_ECPA'
	| 'APP_INSTALL_SKAN_LOGIN_COUNT'
	| 'APP_INSTALL_SKAN_LOGIN_CVR'
	| 'APP_INSTALL_SKAN_LOGIN_ECPA'
	| 'APP_INSTALL_SKAN_ONBOARD_COMPLETED_COUNT'
	| 'APP_INSTALL_SKAN_ONBOARD_COMPLETED_CVR'
	| 'APP_INSTALL_SKAN_ONBOARD_COMPLETED_ECPA'
	| 'APP_INSTALL_SKAN_ONBOARD_STARTED_COUNT'
	| 'APP_INSTALL_SKAN_ONBOARD_STARTED_CVR'
	| 'APP_INSTALL_SKAN_ONBOARD_STARTED_ECPA'
	| 'APP_INSTALL_SKAN_PURCHASE_COUNT'
	| 'APP_INSTALL_SKAN_PURCHASE_CVR'
	| 'APP_INSTALL_SKAN_PURCHASE_ECPA'
	| 'APP_INSTALL_SKAN_RATE_COUNT'
	| 'APP_INSTALL_SKAN_RATE_CVR'
	| 'APP_INSTALL_SKAN_RATE_ECPA'
	| 'APP_INSTALL_SKAN_REINSTALL_COUNT'
	| 'APP_INSTALL_SKAN_REINSTALL_CVR'
	| 'APP_INSTALL_SKAN_REINSTALL_ECPA'
	| 'APP_INSTALL_SKAN_REVENUE'
	| 'APP_INSTALL_SKAN_ROAS'
	| 'APP_INSTALL_SKAN_SEARCH_COUNT'
	| 'APP_INSTALL_SKAN_SEARCH_CVR'
	| 'APP_INSTALL_SKAN_SEARCH_ECPA'
	| 'APP_INSTALL_SKAN_SIGN_UP_COUNT'
	| 'APP_INSTALL_SKAN_SIGN_UP_CVR'
	| 'APP_INSTALL_SKAN_SIGN_UP_ECPA'
	| 'APP_INSTALL_SKAN_SPEND_CREDITS_COUNT'
	| 'APP_INSTALL_SKAN_SPEND_CREDITS_CVR'
	| 'APP_INSTALL_SKAN_SPEND_CREDITS_ECPA'
	| 'APP_INSTALL_SKAN_START_TRIAL_COUNT'
	| 'APP_INSTALL_SKAN_START_TRIAL_CVR'
	| 'APP_INSTALL_SKAN_START_TRIAL_ECPA'
	| 'APP_INSTALL_SKAN_SUBSCRIBE_COUNT'
	| 'APP_INSTALL_SKAN_SUBSCRIBE_CVR'
	| 'APP_INSTALL_SKAN_SUBSCRIBE_ECPA'
	| 'APP_INSTALL_SKAN_TOTAL_CONVERSIONS'
	| 'APP_INSTALL_SKAN_TOTAL_INSTALL_COUNT'
	| 'APP_INSTALL_SKAN_TOTAL_INSTALL_CVR'
	| 'APP_INSTALL_SKAN_TOTAL_INSTALL_ECPA'
	| 'APP_INSTALL_SKAN_UNKNOWN_COUNT'
	| 'APP_INSTALL_SKAN_UNLOCK_ACHIEVEMENT_COUNT'
	| 'APP_INSTALL_SKAN_UNLOCK_ACHIEVEMENT_CVR'
	| 'APP_INSTALL_SKAN_UNLOCK_ACHIEVEMENT_ECPA'
	| 'APP_INSTALL_SKAN_VIEW_CONTENT_COUNT'
	| 'APP_INSTALL_SKAN_VIEW_CONTENT_CVR'
	| 'APP_INSTALL_SKAN_VIEW_CONTENT_ECPA'
	| 'BID_STRATEGY'
	| 'CAMPAIGN_CREATE_TIME'
	| 'CAMPAIGN_ID'
	| 'CAMPAIGN_UPDATE_TIME'
	| 'CLICKS'
	| 'COMMUNITY'
	| 'CONVERSION_ADD_TO_CART_AVG_VALUE'
	| 'CONVERSION_ADD_TO_CART_CLICKS'
	| 'CONVERSION_ADD_TO_CART_ECPA'
	| 'CONVERSION_ADD_TO_CART_TOTAL_ITEMS'
	| 'CONVERSION_ADD_TO_CART_TOTAL_VALUE'
	| 'CONVERSION_ADD_TO_CART_VIEWS'
	| 'CONVERSION_ADD_TO_WISHLIST_AVG_VALUE'
	| 'CONVERSION_ADD_TO_WISHLIST_CLICKS'
	| 'CONVERSION_ADD_TO_WISHLIST_ECPA'
	| 'CONVERSION_ADD_TO_WISHLIST_TOTAL_ITEMS'
	| 'CONVERSION_ADD_TO_WISHLIST_TOTAL_VALUE'
	| 'CONVERSION_ADD_TO_WISHLIST_VIEWS'
	| 'CONVERSION_LEAD_AVG_VALUE'
	| 'CONVERSION_LEAD_CLICKS'
	| 'CONVERSION_LEAD_ECPA'
	| 'CONVERSION_LEAD_TOTAL_VALUE'
	| 'CONVERSION_LEAD_VIEWS'
	| 'CONVERSION_PAGE_VISIT_CLICKS'
	| 'CONVERSION_PAGE_VISIT_ECPA'
	| 'CONVERSION_PAGE_VISIT_VIEWS'
	| 'CONVERSION_PURCHASE_AVG_VALUE'
	| 'CONVERSION_PURCHASE_CLICKS'
	| 'CONVERSION_PURCHASE_ECPA'
	| 'CONVERSION_PURCHASE_TOTAL_ITEMS'
	| 'CONVERSION_PURCHASE_TOTAL_VALUE'
	| 'CONVERSION_PURCHASE_VIEWS'
	| 'CONVERSION_ROAS'
	| 'CONVERSION_SEARCH_CLICKS'
	| 'CONVERSION_SEARCH_ECPA'
	| 'CONVERSION_SEARCH_VIEWS'
	| 'CONVERSION_SIGN_UP_CLICKS'
	| 'CONVERSION_SIGN_UP_ECPA'
	| 'CONVERSION_SIGN_UP_VIEWS'
	| 'CONVERSION_SIGNUP_AVG_VALUE'
	| 'CONVERSION_SIGNUP_TOTAL_VALUE'
	| 'CONVERSION_VIEW_CONTENT_CLICKS'
	| 'CONVERSION_VIEW_CONTENT_ECPA'
	| 'CONVERSION_VIEW_CONTENT_VIEWS'
	| 'COUNTRY'
	| 'CPC'
	| 'CPV'
	| 'CTR'
	| 'CURRENCY'
	| 'DATE'
	| 'DATETIME'
	| 'DMA'
	| 'ECPM'
	| 'FREQUENCY'
	| 'GALLERY_ITEM_CAPTION'
	| 'GALLERY_ITEM_ID'
	| 'GENDER'
	| 'HOUR'
	| 'IMPRESSIONS'
	| 'INTEREST'
	| 'KEY_CONVERSION_CLICKS'
	| 'KEY_CONVERSION_ECPA'
	| 'KEY_CONVERSION_RATE'
	| 'KEY_CONVERSION_TOTAL_COUNT'
	| 'KEY_CONVERSION_VIEWS'
	| 'KEYWORD'
	| 'PLACEMENT'
	| 'POST_ID'
	| 'PRIORITY'
	| 'REACH'
	| 'REDDIT_LEADS'
	| 'REGION'
	| 'SPEND'
	| 'VIDEO_COMPLETION_RATE'
	| 'VIDEO_FULLY_VIEWABLE_IMPRESSIONS'
	| 'VIDEO_PLAYS_EXPANDED'
	| 'VIDEO_PLAYS_WITH_SOUND'
	| 'VIDEO_STARTED'
	| 'VIDEO_VIEW_RATE'
	| 'VIDEO_VIEW_RATE_6_SECONDS'
	| 'VIDEO_VIEW_RATE_15_SECONDS'
	| 'VIDEO_VIEWABLE_IMPRESSIONS'
	| 'VIDEO_WATCHED_100_PERCENT'
	| 'VIDEO_WATCHED_10_SECONDS'
	| 'VIDEO_WATCHED_25_PERCENT'
	| 'VIDEO_WATCHED_3_SECONDS'
	| 'VIDEO_WATCHED_50_PERCENT'
	| 'VIDEO_WATCHED_5_SECONDS'
	| 'VIDEO_WATCHED_75_PERCENT'
	| 'VIDEO_WATCHED_95_PERCENT'
	| 'ENGAGED_CLICK'
	| 'VIDEO_VIEWABLE_WATCHED_6_SECONDS'
	| 'VIDEO_VIEWABLE_WATCHED_15_SECONDS'
	| 'COST_PER_3_SECOND_VIEW'
	| 'COST_PER_6_SECOND_VIEW'
	| 'COST_PER_15_SECOND_VIEW'
	| 'COST_PER_COMPLETED_VIEW'
	| 'CLICK_ATTRIBUTION_WINDOW'
	| 'VIEW_ATTRIBUTION_WINDOW';

/** The level of access that a permission grants. */
export type RedditAdsComponentsEnumsRoleInput =
	| 'ADMIN'
	| 'ANALYST'
	| 'CATALOG_ADMIN'
	| 'BUSINESS_ADMIN'
	| 'CREATOR'
	| 'USE_ASSET'
	| 'PARTNER_ADMIN'
	| 'PARTNER_CREATOR'
	| 'PARTNER_ANALYST';

/** The text format. */
export type RedditAdsComponentsEnumsTextFormatInput =
	| 'PLAIN_TEXT'
	| 'RICH_TEXT_JSON';

/** The entity's default time zone. */
export type RedditAdsComponentsEnumsTimeZonesInput =
	| 'Africa/Abidjan'
	| 'Africa/Accra'
	| 'Africa/Addis_Ababa'
	| 'Africa/Algiers'
	| 'Africa/Asmara'
	| 'Africa/Asmera'
	| 'Africa/Bamako'
	| 'Africa/Bangui'
	| 'Africa/Banjul'
	| 'Africa/Bissau'
	| 'Africa/Blantyre'
	| 'Africa/Brazzaville'
	| 'Africa/Bujumbura'
	| 'Africa/Cairo'
	| 'Africa/Casablanca'
	| 'Africa/Ceuta'
	| 'Africa/Conakry'
	| 'Africa/Dakar'
	| 'Africa/Dar_es_Salaam'
	| 'Africa/Djibouti'
	| 'Africa/Douala'
	| 'Africa/El_Aaiun'
	| 'Africa/Freetown'
	| 'Africa/Gaborone'
	| 'Africa/Harare'
	| 'Africa/Johannesburg'
	| 'Africa/Juba'
	| 'Africa/Kampala'
	| 'Africa/Khartoum'
	| 'Africa/Kigali'
	| 'Africa/Kinshasa'
	| 'Africa/Lagos'
	| 'Africa/Libreville'
	| 'Africa/Lome'
	| 'Africa/Luanda'
	| 'Africa/Lubumbashi'
	| 'Africa/Lusaka'
	| 'Africa/Malabo'
	| 'Africa/Maputo'
	| 'Africa/Maseru'
	| 'Africa/Mbabane'
	| 'Africa/Mogadishu'
	| 'Africa/Monrovia'
	| 'Africa/Nairobi'
	| 'Africa/Ndjamena'
	| 'Africa/Niamey'
	| 'Africa/Nouakchott'
	| 'Africa/Ouagadougou'
	| 'Africa/Porto-Novo'
	| 'Africa/Sao_Tome'
	| 'Africa/Timbuktu'
	| 'Africa/Tripoli'
	| 'Africa/Tunis'
	| 'Africa/Windhoek'
	| 'America/Adak'
	| 'America/Anchorage'
	| 'America/Anguilla'
	| 'America/Antigua'
	| 'America/Araguaina'
	| 'America/Argentina/Buenos_Aires'
	| 'America/Argentina/Catamarca'
	| 'America/Argentina/ComodRivadavia'
	| 'America/Argentina/Cordoba'
	| 'America/Argentina/Jujuy'
	| 'America/Argentina/La_Rioja'
	| 'America/Argentina/Mendoza'
	| 'America/Argentina/Rio_Gallegos'
	| 'America/Argentina/Salta'
	| 'America/Argentina/San_Juan'
	| 'America/Argentina/San_Luis'
	| 'America/Argentina/Tucuman'
	| 'America/Argentina/Ushuaia'
	| 'America/Aruba'
	| 'America/Asuncion'
	| 'America/Atikokan'
	| 'America/Atka'
	| 'America/Bahia'
	| 'America/Bahia_Banderas'
	| 'America/Barbados'
	| 'America/Belem'
	| 'America/Belize'
	| 'America/Blanc-Sablon'
	| 'America/Boa_Vista'
	| 'America/Bogota'
	| 'America/Boise'
	| 'America/Buenos_Aires'
	| 'America/Cambridge_Bay'
	| 'America/Campo_Grande'
	| 'America/Cancun'
	| 'America/Caracas'
	| 'America/Catamarca'
	| 'America/Cayenne'
	| 'America/Cayman'
	| 'America/Chicago'
	| 'America/Chihuahua'
	| 'America/Ciudad_Juarez'
	| 'America/Coral_Harbour'
	| 'America/Cordoba'
	| 'America/Costa_Rica'
	| 'America/Creston'
	| 'America/Cuiaba'
	| 'America/Curacao'
	| 'America/Danmarkshavn'
	| 'America/Dawson'
	| 'America/Dawson_Creek'
	| 'America/Denver'
	| 'America/Detroit'
	| 'America/Dominica'
	| 'America/Edmonton'
	| 'America/Eirunepe'
	| 'America/El_Salvador'
	| 'America/Ensenada'
	| 'America/Fort_Nelson'
	| 'America/Fort_Wayne'
	| 'America/Fortaleza'
	| 'America/Glace_Bay'
	| 'America/Godthab'
	| 'America/Goose_Bay'
	| 'America/Grand_Turk'
	| 'America/Grenada'
	| 'America/Guadeloupe'
	| 'America/Guatemala'
	| 'America/Guayaquil'
	| 'America/Guyana'
	| 'America/Halifax'
	| 'America/Havana'
	| 'America/Hermosillo'
	| 'America/Indiana/Indianapolis'
	| 'America/Indiana/Knox'
	| 'America/Indiana/Marengo'
	| 'America/Indiana/Petersburg'
	| 'America/Indiana/Tell_City'
	| 'America/Indiana/Vevay'
	| 'America/Indiana/Vincennes'
	| 'America/Indiana/Winamac'
	| 'America/Indianapolis'
	| 'America/Inuvik'
	| 'America/Iqaluit'
	| 'America/Jamaica'
	| 'America/Jujuy'
	| 'America/Juneau'
	| 'America/Kentucky/Louisville'
	| 'America/Kentucky/Monticello'
	| 'America/Knox_IN'
	| 'America/Kralendijk'
	| 'America/La_Paz'
	| 'America/Lima'
	| 'America/Los_Angeles'
	| 'America/Louisville'
	| 'America/Lower_Princes'
	| 'America/Maceio'
	| 'America/Managua'
	| 'America/Manaus'
	| 'America/Marigot'
	| 'America/Martinique'
	| 'America/Matamoros'
	| 'America/Mazatlan'
	| 'America/Mendoza'
	| 'America/Menominee'
	| 'America/Merida'
	| 'America/Metlakatla'
	| 'America/Mexico_City'
	| 'America/Miquelon'
	| 'America/Moncton'
	| 'America/Monterrey'
	| 'America/Montevideo'
	| 'America/Montreal'
	| 'America/Montserrat'
	| 'America/Nassau'
	| 'America/New_York'
	| 'America/Nipigon'
	| 'America/Nome'
	| 'America/Noronha'
	| 'America/North_Dakota/Beulah'
	| 'America/North_Dakota/Center'
	| 'America/North_Dakota/New_Salem'
	| 'America/Nuuk'
	| 'America/Ojinaga'
	| 'America/Panama'
	| 'America/Pangnirtung'
	| 'America/Paramaribo'
	| 'America/Phoenix'
	| 'America/Port-au-Prince'
	| 'America/Port_of_Spain'
	| 'America/Porto_Acre'
	| 'America/Porto_Velho'
	| 'America/Puerto_Rico'
	| 'America/Punta_Arenas'
	| 'America/Rainy_River'
	| 'America/Rankin_Inlet'
	| 'America/Recife'
	| 'America/Regina'
	| 'America/Resolute'
	| 'America/Rio_Branco'
	| 'America/Rosario'
	| 'America/Santa_Isabel'
	| 'America/Santarem'
	| 'America/Santiago'
	| 'America/Santo_Domingo'
	| 'America/Sao_Paulo'
	| 'America/Scoresbysund'
	| 'America/Shiprock'
	| 'America/Sitka'
	| 'America/St_Barthelemy'
	| 'America/St_Johns'
	| 'America/St_Kitts'
	| 'America/St_Lucia'
	| 'America/St_Thomas'
	| 'America/St_Vincent'
	| 'America/Swift_Current'
	| 'America/Tegucigalpa'
	| 'America/Thule'
	| 'America/Thunder_Bay'
	| 'America/Tijuana'
	| 'America/Toronto'
	| 'America/Tortola'
	| 'America/Vancouver'
	| 'America/Virgin'
	| 'America/Whitehorse'
	| 'America/Winnipeg'
	| 'America/Yakutat'
	| 'America/Yellowknife'
	| 'Antarctica/Casey'
	| 'Antarctica/Davis'
	| 'Antarctica/DumontDUrville'
	| 'Antarctica/Macquarie'
	| 'Antarctica/Mawson'
	| 'Antarctica/McMurdo'
	| 'Antarctica/Palmer'
	| 'Antarctica/Rothera'
	| 'Antarctica/South_Pole'
	| 'Antarctica/Syowa'
	| 'Antarctica/Troll'
	| 'Antarctica/Vostok'
	| 'Arctic/Longyearbyen'
	| 'Asia/Aden'
	| 'Asia/Almaty'
	| 'Asia/Amman'
	| 'Asia/Anadyr'
	| 'Asia/Aqtau'
	| 'Asia/Aqtobe'
	| 'Asia/Ashgabat'
	| 'Asia/Ashkhabad'
	| 'Asia/Atyrau'
	| 'Asia/Baghdad'
	| 'Asia/Bahrain'
	| 'Asia/Baku'
	| 'Asia/Bangkok'
	| 'Asia/Barnaul'
	| 'Asia/Beirut'
	| 'Asia/Bishkek'
	| 'Asia/Brunei'
	| 'Asia/Calcutta'
	| 'Asia/Chita'
	| 'Asia/Choibalsan'
	| 'Asia/Chongqing'
	| 'Asia/Chungking'
	| 'Asia/Colombo'
	| 'Asia/Dacca'
	| 'Asia/Damascus'
	| 'Asia/Dhaka'
	| 'Asia/Dili'
	| 'Asia/Dubai'
	| 'Asia/Dushanbe'
	| 'Asia/Famagusta'
	| 'Asia/Gaza'
	| 'Asia/Harbin'
	| 'Asia/Hebron'
	| 'Asia/Ho_Chi_Minh'
	| 'Asia/Hong_Kong'
	| 'Asia/Hovd'
	| 'Asia/Irkutsk'
	| 'Asia/Istanbul'
	| 'Asia/Jakarta'
	| 'Asia/Jayapura'
	| 'Asia/Jerusalem'
	| 'Asia/Kabul'
	| 'Asia/Kamchatka'
	| 'Asia/Karachi'
	| 'Asia/Kashgar'
	| 'Asia/Kathmandu'
	| 'Asia/Katmandu'
	| 'Asia/Khandyga'
	| 'Asia/Kolkata'
	| 'Asia/Krasnoyarsk'
	| 'Asia/Kuala_Lumpur'
	| 'Asia/Kuching'
	| 'Asia/Kuwait'
	| 'Asia/Macao'
	| 'Asia/Macau'
	| 'Asia/Magadan'
	| 'Asia/Makassar'
	| 'Asia/Manila'
	| 'Asia/Muscat'
	| 'Asia/Nicosia'
	| 'Asia/Novokuznetsk'
	| 'Asia/Novosibirsk'
	| 'Asia/Omsk'
	| 'Asia/Oral'
	| 'Asia/Phnom_Penh'
	| 'Asia/Pontianak'
	| 'Asia/Pyongyang'
	| 'Asia/Qatar'
	| 'Asia/Qostanay'
	| 'Asia/Qyzylorda'
	| 'Asia/Rangoon'
	| 'Asia/Riyadh'
	| 'Asia/Saigon'
	| 'Asia/Sakhalin'
	| 'Asia/Samarkand'
	| 'Asia/Seoul'
	| 'Asia/Shanghai'
	| 'Asia/Singapore'
	| 'Asia/Srednekolymsk'
	| 'Asia/Taipei'
	| 'Asia/Tashkent'
	| 'Asia/Tbilisi'
	| 'Asia/Tehran'
	| 'Asia/Tel_Aviv'
	| 'Asia/Thimbu'
	| 'Asia/Thimphu'
	| 'Asia/Tokyo'
	| 'Asia/Tomsk'
	| 'Asia/Ujung_Pandang'
	| 'Asia/Ulaanbaatar'
	| 'Asia/Ulan_Bator'
	| 'Asia/Urumqi'
	| 'Asia/Ust-Nera'
	| 'Asia/Vientiane'
	| 'Asia/Vladivostok'
	| 'Asia/Yakutsk'
	| 'Asia/Yangon'
	| 'Asia/Yekaterinburg'
	| 'Asia/Yerevan'
	| 'Atlantic/Azores'
	| 'Atlantic/Bermuda'
	| 'Atlantic/Canary'
	| 'Atlantic/Cape_Verde'
	| 'Atlantic/Faeroe'
	| 'Atlantic/Faroe'
	| 'Atlantic/Jan_Mayen'
	| 'Atlantic/Madeira'
	| 'Atlantic/Reykjavik'
	| 'Atlantic/South_Georgia'
	| 'Atlantic/St_Helena'
	| 'Atlantic/Stanley'
	| 'Australia/ACT'
	| 'Australia/Adelaide'
	| 'Australia/Brisbane'
	| 'Australia/Broken_Hill'
	| 'Australia/Canberra'
	| 'Australia/Currie'
	| 'Australia/Darwin'
	| 'Australia/Eucla'
	| 'Australia/Hobart'
	| 'Australia/LHI'
	| 'Australia/Lindeman'
	| 'Australia/Lord_Howe'
	| 'Australia/Melbourne'
	| 'Australia/NSW'
	| 'Australia/North'
	| 'Australia/Perth'
	| 'Australia/Queensland'
	| 'Australia/South'
	| 'Australia/Sydney'
	| 'Australia/Tasmania'
	| 'Australia/Victoria'
	| 'Australia/West'
	| 'Australia/Yancowinna'
	| 'Brazil/Acre'
	| 'Brazil/DeNoronha'
	| 'Brazil/East'
	| 'Brazil/West'
	| 'CET'
	| 'CST6CDT'
	| 'Canada/Atlantic'
	| 'Canada/Central'
	| 'Canada/Eastern'
	| 'Canada/Mountain'
	| 'Canada/Newfoundland'
	| 'Canada/Pacific'
	| 'Canada/Saskatchewan'
	| 'Canada/Yukon'
	| 'Chile/Continental'
	| 'Chile/EasterIsland'
	| 'Cuba'
	| 'EET'
	| 'EST'
	| 'EST5EDT'
	| 'Egypt'
	| 'Eire'
	| 'Etc/GMT'
	| 'Etc/GMT+0'
	| 'Etc/GMT+1'
	| 'Etc/GMT+10'
	| 'Etc/GMT+11'
	| 'Etc/GMT+12'
	| 'Etc/GMT+2'
	| 'Etc/GMT+3'
	| 'Etc/GMT+4'
	| 'Etc/GMT+5'
	| 'Etc/GMT+6'
	| 'Etc/GMT+7'
	| 'Etc/GMT+8'
	| 'Etc/GMT+9'
	| 'Etc/GMT-0'
	| 'Etc/GMT-1'
	| 'Etc/GMT-10'
	| 'Etc/GMT-11'
	| 'Etc/GMT-12'
	| 'Etc/GMT-13'
	| 'Etc/GMT-14'
	| 'Etc/GMT-2'
	| 'Etc/GMT-3'
	| 'Etc/GMT-4'
	| 'Etc/GMT-5'
	| 'Etc/GMT-6'
	| 'Etc/GMT-7'
	| 'Etc/GMT-8'
	| 'Etc/GMT-9'
	| 'Etc/GMT0'
	| 'Etc/Greenwich'
	| 'Etc/UCT'
	| 'Etc/UTC'
	| 'Etc/Universal'
	| 'Etc/Zulu'
	| 'Europe/Amsterdam'
	| 'Europe/Andorra'
	| 'Europe/Astrakhan'
	| 'Europe/Athens'
	| 'Europe/Belfast'
	| 'Europe/Belgrade'
	| 'Europe/Berlin'
	| 'Europe/Bratislava'
	| 'Europe/Brussels'
	| 'Europe/Bucharest'
	| 'Europe/Budapest'
	| 'Europe/Busingen'
	| 'Europe/Chisinau'
	| 'Europe/Copenhagen'
	| 'Europe/Dublin'
	| 'Europe/Gibraltar'
	| 'Europe/Guernsey'
	| 'Europe/Helsinki'
	| 'Europe/Isle_of_Man'
	| 'Europe/Istanbul'
	| 'Europe/Jersey'
	| 'Europe/Kaliningrad'
	| 'Europe/Kiev'
	| 'Europe/Kirov'
	| 'Europe/Kyiv'
	| 'Europe/Lisbon'
	| 'Europe/Ljubljana'
	| 'Europe/London'
	| 'Europe/Luxembourg'
	| 'Europe/Madrid'
	| 'Europe/Malta'
	| 'Europe/Mariehamn'
	| 'Europe/Minsk'
	| 'Europe/Monaco'
	| 'Europe/Moscow'
	| 'Europe/Nicosia'
	| 'Europe/Oslo'
	| 'Europe/Paris'
	| 'Europe/Podgorica'
	| 'Europe/Prague'
	| 'Europe/Riga'
	| 'Europe/Rome'
	| 'Europe/Samara'
	| 'Europe/San_Marino'
	| 'Europe/Sarajevo'
	| 'Europe/Saratov'
	| 'Europe/Simferopol'
	| 'Europe/Skopje'
	| 'Europe/Sofia'
	| 'Europe/Stockholm'
	| 'Europe/Tallinn'
	| 'Europe/Tirane'
	| 'Europe/Tiraspol'
	| 'Europe/Ulyanovsk'
	| 'Europe/Uzhgorod'
	| 'Europe/Vaduz'
	| 'Europe/Vatican'
	| 'Europe/Vienna'
	| 'Europe/Vilnius'
	| 'Europe/Volgograd'
	| 'Europe/Warsaw'
	| 'Europe/Zagreb'
	| 'Europe/Zaporozhye'
	| 'Europe/Zurich'
	| 'GB'
	| 'GB-Eire'
	| 'GMT'
	| 'GMT+0'
	| 'GMT-0'
	| 'GMT0'
	| 'Greenwich'
	| 'HST'
	| 'Hongkong'
	| 'Iceland'
	| 'Indian/Antananarivo'
	| 'Indian/Chagos'
	| 'Indian/Christmas'
	| 'Indian/Cocos'
	| 'Indian/Comoro'
	| 'Indian/Kerguelen'
	| 'Indian/Mahe'
	| 'Indian/Maldives'
	| 'Indian/Mauritius'
	| 'Indian/Mayotte'
	| 'Indian/Reunion'
	| 'Iran'
	| 'Israel'
	| 'Jamaica'
	| 'Japan'
	| 'Kwajalein'
	| 'Libya'
	| 'MET'
	| 'MST'
	| 'MST7MDT'
	| 'Mexico/BajaNorte'
	| 'Mexico/BajaSur'
	| 'Mexico/General'
	| 'NZ'
	| 'NZ-CHAT'
	| 'Navajo'
	| 'PRC'
	| 'PST8PDT'
	| 'Pacific/Apia'
	| 'Pacific/Auckland'
	| 'Pacific/Bougainville'
	| 'Pacific/Chatham'
	| 'Pacific/Chuuk'
	| 'Pacific/Easter'
	| 'Pacific/Efate'
	| 'Pacific/Enderbury'
	| 'Pacific/Fakaofo'
	| 'Pacific/Fiji'
	| 'Pacific/Funafuti'
	| 'Pacific/Galapagos'
	| 'Pacific/Gambier'
	| 'Pacific/Guadalcanal'
	| 'Pacific/Guam'
	| 'Pacific/Honolulu'
	| 'Pacific/Johnston'
	| 'Pacific/Kanton'
	| 'Pacific/Kiritimati'
	| 'Pacific/Kosrae'
	| 'Pacific/Kwajalein'
	| 'Pacific/Majuro'
	| 'Pacific/Marquesas'
	| 'Pacific/Midway'
	| 'Pacific/Nauru'
	| 'Pacific/Niue'
	| 'Pacific/Norfolk'
	| 'Pacific/Noumea'
	| 'Pacific/Pago_Pago'
	| 'Pacific/Palau'
	| 'Pacific/Pitcairn'
	| 'Pacific/Pohnpei'
	| 'Pacific/Ponape'
	| 'Pacific/Port_Moresby'
	| 'Pacific/Rarotonga'
	| 'Pacific/Saipan'
	| 'Pacific/Samoa'
	| 'Pacific/Tahiti'
	| 'Pacific/Tarawa'
	| 'Pacific/Tongatapu'
	| 'Pacific/Truk'
	| 'Pacific/Wake'
	| 'Pacific/Wallis'
	| 'Pacific/Yap'
	| 'Poland'
	| 'Portugal'
	| 'ROC'
	| 'ROK'
	| 'Singapore'
	| 'Turkey'
	| 'UCT'
	| 'US/Alaska'
	| 'US/Aleutian'
	| 'US/Arizona'
	| 'US/Central'
	| 'US/East-Indiana'
	| 'US/Eastern'
	| 'US/Hawaii'
	| 'US/Indiana-Starke'
	| 'US/Michigan'
	| 'US/Mountain'
	| 'US/Pacific'
	| 'US/Samoa'
	| 'UTC'
	| 'Universal'
	| 'W-SU'
	| 'WET'
	| 'Zulu';

/** The type of view-through conversion being measured. For ad groups under CBO campaigns, this field must match the campaign's `view_through_conversion_type`. */
export type RedditAdsComponentsEnumsViewThroughConversionTypeInput =
	| 'SEVEN_DAY_CLICKS'
	| 'SEVEN_DAY_CLICKS_ONE_DAY_VIEW'
	| null;

/** The business ID. */
export type RedditAdsComponentsSchemaBusinessIdInput = string;

export type RedditAdsComponentsSchemaShoppingTargetingInput = {
	/** [Conversion events](https://business.reddithelp.com/s/article/supported-conversion-events) to target. Used when `targeting_type` is `RETARGETING`. */
	conversion_event_types?: Array<RedditAdsComponentsEnumsConversionEventTypeInput>;
	/** Conversion events to exclude from targeting. */
	excluded_conversion_event_types?: Array<RedditAdsComponentsEnumsConversionEventTypeInput> | null;
	/** How far back (in days) to look for user actions to include for targeting. */
	lookback_window_days?: number;
	/** The `CATALOG_SALES` ad's [audience type](https://business.reddithelp.com/s/article/dynamic-product-ads#2-create-your-ad-group). */
	targeting_type?: 'PROSPECTING' | 'RETARGETING';
};

/** Metadata of the SKAdNetwork source ID. */
export type RedditAdsComponentsSchemaSkadnetworkMetadataInput = {
	/** The [SKAdNetwork source ID status](https://business.reddithelp.com/s/article/skadnetwork#skan-ids). */
	status?: 'COOLDOWN' | 'DISABLED' | 'ENABLED';
} | null;

export type RedditAdsComponentsSchemaTargetingInput = {
	/** The `targeting.listCarriers` to target. */
	carriers?: Array<
		| 'ATT_WIRELESS_US'
		| 'SPRINT_US'
		| 'TMOBILE_US'
		| 'VERIZON_US'
		| 'EE_UK'
		| 'VODAFONE_UK'
		| 'O2_UK'
		| 'THREE_UK'
		| 'SKY_MOBILE_UK'
		| 'BT_MOBILE_UK'
		| 'TALKTALK_UK'
		| 'VIRGIN_MEDIA_UK'
		| 'ROGERS_WIRELESS_CA'
		| 'BELL_MOBILITY_CA'
		| 'VIRGIN_MOBILE_CA'
		| 'BELL_MTS_CA'
		| 'TELUS_MOBILITY_CA'
		| 'SHAW_MOBILE_CA'
		| 'HI3G_ACCESS_AB_SE'
		| 'BOUYGUES_TELECOM'
		| 'FREE_MOBILE_SAS'
		| 'TELE2_SWEDEN'
		| 'SWISSCOM'
		| 'SOUTHERN_PHONE_COMPANY'
		| 'EXETEL'
		| 'TDC_DANMARK'
		| 'ODIDO_NETHERLANDS'
		| 'TELENOR_SVERIGE'
		| 'ICE_NORWAY'
		| 'OPTUS'
		| 'HI3G_ACCESS_AB_DK'
		| 'BELONG'
		| 'ORANGE_BELGIUM'
		| 'O2_DEUTSCHLAND'
		| 'BREDBAND2_AB'
		| 'SFR'
		| 'TELIA_NORGE_AS'
		| 'TELIA_FINLAND'
		| 'ELISA'
		| 'VODAFONE_AUSTRALIA'
		| 'ELISA_MOBILE'
		| 'TELENOR_AS'
		| 'PROXIMUS'
		| 'DNA_OYJ'
		| 'TELENOR_SVERIGE_AB'
		| 'EWETEL'
		| 'SPINTEL'
		| 'AUSSIE_BROADBAND'
		| 'ZIGGO'
		| 'VODAFONE_GERMANY'
		| 'IINET_LIMITED'
		| 'WILHELMTEL'
		| 'SUPERLOOP'
		| 'TELIA_SE'
		| 'TELSTRA_INTERNET'
		| 'ORANGE'
		| 'TELIA_DK'
		| 'TMOBILE_NETHERLANDS'
		| 'WIRELINE'
		| 'TPG_INTERNET'
		| 'SALT_MOBILE'
		| 'VOO'
		| 'TELIA_NORGE'
		| 'TELENOR_NORGE'
		| 'TELIA_MOBILE'
		| 'TELENET'
		| 'DEUTSCHE_TELEKOM_AG'
		| 'SUNRISE'
		| 'KPN'
		| 'BOOST_MOBILE'
		| 'COMCAST'
		| 'US_CELLULAR'
	> | null;
	/** The `targeting.listCommunities` to target. */
	communities?: Array<string>;
	/** The `customAudiences.list` to target. */
	custom_audience_ids?: Array<string>;
	/** The `targeting.listDevices` to target. Exactly one device must be targeted for `APP_INSTALLS` campaigns. */
	devices?: Array<RedditAdsDeviceTargetInput>;
	/** The communities ("subreddits") to exclude from targeting. Ads won't be eligible for auctions in these communities. */
	excluded_communities?: Array<string>;
	/** The custom audiences to exclude from targeting. */
	excluded_custom_audience_ids?: Array<string>;
	/** The geolocations to exclude from targeting. */
	excluded_geolocations?: Array<RedditAdsId4Input>;
	/** The interests to exclude from targeting. */
	excluded_interests?: Array<string>;
	/** The keywords to exclude from targeting. */
	excluded_keywords?: Array<string>;
	/** Allow Reddit to expand your targeting options. Learn about [automated targeting](https://business.reddithelp.com/s/article/automated-targeting). */
	expand_targeting?: boolean | null;
	/** The gender group to target. */
	gender?: 'FEMALE' | 'MALE' | null;
	/** The `targeting.listGeolocations` to target. */
	geolocations?: Array<RedditAdsId4Input>;
	/** The `targeting.listInterests` to target. */
	interests?: Array<string>;
	/** The keywords to target. */
	keywords?: Array<string>;
	/** The client location to place the advertisement. For collections ads, only `FEED` is supported. */
	locations?: Array<RedditAdsComponentsEnumsPlacementsInput>;
	/** The platforms to show the advertisement on. At least 1 mobile type must be targeted for `APP_INSTALLS` campaigns. */
	platforms?: Array<
		| 'ALL'
		| 'DESKTOP'
		| 'DESKTOP_LEGACY'
		| 'MOBILE_NATIVE'
		| 'MOBILE_WEB'
		| 'MOBILE_WEB_3X'
		| 'SHREDTOP'
	>;
	/** The suppression event types. */
	suppression_event_types?: Array<'ALL_FEATURES'>;
	/** The layouts the ad can be placed in. */
	view_modes?: Array<'ALL' | 'CARD' | 'CLASSIC' | 'COMPACT' | 'IMMERSIVE'>;
	/** The `targeting.listLanguages` to target ([ISO 639-1](https://www.loc.gov/standards/iso639-2/php/code_list.php)). */
	languages?: Array<RedditAdsComponentsEnumTargetingLanguageCodesInput> | null;
};

/** The ad group's status set by the ad account. Can differ from `effective_status` depending on context, such as pending billing information. */
export type RedditAdsConfiguredStatusInput =
	| 'ACTIVE'
	| 'ARCHIVED'
	| 'DELETED'
	| 'PAUSED'
	| null;

/** The ad's status set by the ad account. Can differ from `effective_status` depending on context, such as pending billing information. */
export type RedditAdsConfiguredStatus2Input =
	| 'ACTIVE'
	| 'ARCHIVED'
	| 'DELETED'
	| 'PAUSED';

/** The campaign's status set by the ad account. Can differ from `effective_status` depending on context, such as pending billing information. */
export type RedditAdsConfiguredStatus3Input =
	| 'ACTIVE'
	| 'ARCHIVED'
	| 'DELETED'
	| 'PAUSED';

/** A name-keyed ("multi-pixel") conversion custom event to request in a report. Use this structure going forward instead of the legacy slot-based custom event metrics (`CONVERSION_CUSTOM_EVENT_1_*` ... `CONVERSION_CUSTOM_EVENT_20_*`). Note: Slot-based metrics remain available as report `fields` for… */
export type RedditAdsConversionCustomEventInput = {
	/** The exact, case-sensitive custom conversion event name to report on. This must match the name sent through the Reddit Pixel or Conversions API for the ad account. Unknown or unmatched names will return no values for the event. */
	name: string;
	/** The metrics ("tracking types") to return for this custom event. */
	metrics: Array<RedditAdsConversionCustomEventMetricInput>;
};

/** A single metric to return for a name-keyed conversion custom event, broken down by one or more action sources. An empty `action_sources` defaults to `WEBSITE`. */
export type RedditAdsConversionCustomEventMetricInput = {
	metric_type: RedditAdsComponentsEnumConversionCustomEventMetricTypeInput;
	/** Filter by channels used for `pixels.sendConversionEvents`. Learn about [action source](https://business.reddithelp.com/s/article/Conversions-API#measure-impact-across-channels). Ignored when `metric_type` is `ROAS`. */
	action_sources?: Array<RedditAdsComponentsEnumActionSourceInput>;
};

/** A list of name-keyed conversion custom events to request in a report. Use this structure going forward when reporting on custom conversion events by name. The legacy slot-based custom event metrics (`CONVERSION_CUSTOM_EVENT_1_*` .. `CONVERSION_CUSTOM_EVENT_20_*`) remain available as report… */
export type RedditAdsConversionCustomEventsArrayInput =
	Array<RedditAdsConversionCustomEventInput>;

/** A configuration of conversion metrics that includes the base conversion field and the action sources to be used for the conversion data. */
export type RedditAdsConversionMetricsInput = {
	conversion_field?: RedditAdsComponentsEnumConversionFieldInput;
	/** Filter by channels used for `pixels.sendConversionEvents`. Learn about [action source](https://business.reddithelp.com/s/article/Conversions-API#measure-impact-across-channels). */
	action_sources?: Array<RedditAdsComponentsEnumActionSourceInput>;
};

/** A configuration of conversion metrics that includes the base conversion field and the action sources to be used for the conversion data. */
export type RedditAdsConversionMetricsArrayInput =
	Array<RedditAdsConversionMetricsInput>;

/** The ad group's Pixel ID. Important: This field is required for all ad groups starting July 13th, 2026. Retrieve your Pixels with `pixels.listByAdAccount`. */
export type RedditAdsConversionPixelIdInput = string;

/** The Pixel ID used for measurement and optimization. Only works when `is_campaign_budget_optimization` is `true`. This cannot be changed after publishing the campaign. Important: This field is required for all CBO campaigns starting July 13th, 2026. Retrieve your Pixels with `pixels.listByAdAccount`. */
export type RedditAdsConversionPixelId2Input = string;

/** Cost information for the custom audience sourced from third-party data providers. Only populates for audiences with associated data costs. */
export type RedditAdsCostInput = RedditAdsThirdPartyDataCostInput;

/** The business's country code ([ISO 3166-1 alpha-2](https://www.iso.org/iso-3166-country-codes.html)). If unavailable, set to `Other`. */
export type RedditAdsCountryInput = string | null;

/** When this entity was created ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
export type RedditAdsCreatedAtInput = string;

/** The creative asset upload ID. */
export type RedditAdsCreativeAssetUploadIdInput = string;

export type RedditAdsCurrencyInput = RedditAdsComponentsEnumsCurrencyInput &
	RedditAdsJsonValue;

export type RedditAdsCustomAudienceCreateInput =
	| RedditAdsCustomerListCustomAudienceInput
	| RedditAdsPixelRetargetingCustomAudienceCreateInput
	| RedditAdsEngagementRetargetingCustomAudienceCreateInput;

/** The `customAudiences.list` to target. */
export type RedditAdsCustomAudienceIdsInput = Array<string>;

/** The `customAudiences.list` to target. */
export type RedditAdsCustomAudienceIds2Input = Array<string>;

/** Details for the [customer list audience](https://business.reddithelp.com/s/article/custom-audiences#customer-lists). */
export type RedditAdsCustomerListConfigInput = {
	/** The audience's external source. */
	origin?:
		| 'UNSPECIFIED'
		| 'LIVE_RAMP'
		| 'MPARTICLE'
		| 'TEALIUM'
		| 'OTHER'
		| 'LIVE_RAMP_ADVERTISER_DIRECT'
		| 'BOMBORA';
	/** The ID of the audience in the external system. */
	external_audience_id?: string;
	/** The client ID of the application that created this audience. Mostly applies to audiences created via API by third-party partners. */
	origin_client_id: string;
};

export type RedditAdsCustomerListCustomAudienceInput = {
	name: RedditAdsName4Input;
	id?: RedditAdsId5Input;
	status?: RedditAdsStatusInput;
	ad_account_id?: RedditAdsAdAccountId3Input;
	business_id?: RedditAdsBusinessId2Input;
	created_at?: RedditAdsCreatedAtInput;
	delivery_status?: RedditAdsDeliveryStatusInput;
	modified_at?: RedditAdsModifiedAtInput;
	size_range_upper?: RedditAdsSizeRangeUpperInput;
	size_range_lower?: RedditAdsSizeRangeLowerInput;
	/** The custom audience type, which must be `CUSTOMER_LIST`. */
	type: 'CUSTOMER_LIST';
	customer_list_config?: RedditAdsCustomerListConfigInput;
	cost?: RedditAdsCostInput;
};

export type RedditAdsDataDeletionIdentifierInput = {
	type: RedditAdsComponentsEnumsDataDeletionIdentifierTypeInput;
	/** The identifier value (raw or pre-hashed). */
	value: string;
};

/** The catalog's default currency. */
export type RedditAdsDefaultCurrencyInput =
	| 'USD'
	| 'GBP'
	| 'CAD'
	| 'EUR'
	| 'AUD'
	| 'JPY'
	| 'CHF'
	| 'NZD'
	| 'SEK'
	| 'NOK'
	| 'BRL';

/** The catalog's default language. */
export type RedditAdsDefaultLanguageInput =
	| 'en'
	| 'de'
	| 'es'
	| 'fr'
	| 'it'
	| 'pt';

/** The delivery statuses for this ad group. */
export type RedditAdsDeliveryStatusInput = Array<string> | null;

export type RedditAdsDeviceTargetInput = {
	/** The device models selected by label to target, organized by make. */
	label_map?: Record<string, Array<RedditAdsJsonValue>> | null;
	/** The maximum major OS version to target. */
	max_version?: string | null;
	/** The minimum major OS version to target. Must be at least `14` for iOS devices. */
	min_version?: string | null;
	/** The device OS to target. */
	os?: 'ANDROID' | 'IOS' | null;
	/** The device type to target. */
	type?: 'DESKTOP' | 'MOBILE';
};

/** The `targeting.listDevices` to target. Exactly one device must be targeted for `APP_INSTALLS` campaigns. */
export type RedditAdsDevicesInput = Array<RedditAdsDeviceTargetInput>;

/** The `targeting.listDevices` to target. Exactly one device must be targeted for `APP_INSTALLS` campaigns. */
export type RedditAdsDevices2Input = Array<RedditAdsDeviceTargetInput>;

/** The calculated status determining the real status of this entity. */
export type RedditAdsEffectiveStatusInput =
	| 'ACTIVE'
	| 'AD_GROUP_PAUSED'
	| 'ARCHIVED'
	| 'CAMPAIGN_PAUSED'
	| 'COMPLETED'
	| 'DELETED'
	| 'PAUSED'
	| 'PENDING_APPROVAL'
	| 'PENDING_BILLING_INFO'
	| 'PENDING_ID_VERIFICATION'
	| 'REJECTED'
	| 'INVALID_DATA_SOURCE'
	| 'MISSING_PERMISSIONS'
	| 'PROCESSING'
	| null;

/** When the ad group will stop delivering ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). If `null`, the ad group will run continuously. For campaign budget optimization (CBO), this must match or be earlier than the campaign end time. Set this to `null` if the campaign end… */
export type RedditAdsEndTimeInput = string | null;

/** When the ad group will stop delivering ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
export type RedditAdsEndTime2Input = string;

/** When the campaign will stop delivering ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). A non-null value is required if `goal_type` is `LIFETIME_SPEND`. */
export type RedditAdsEndTime3Input = string | null;

/** When the ad group will stop delivering ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). If unspecified, will default to 30 days from `start_time`. Must be after `start_time`, and the range between `start_time` and `end_time` cannot exceed 365 days. */
export type RedditAdsEndTime4Input = RedditAdsEndTime2Input;

/** Configuration for an ENGAGEMENT_RETARGETING audience. Required when type is ENGAGEMENT_RETARGETING. */
export type RedditAdsEngagementAudienceConfigCreateInput = {
	/** The engagement types used to generate the audience from the campaign list. Supports singleton values and arbitrary combinations of valid engagement types, including combinations beyond those exposed in the UI. */
	tracking_types: Array<RedditAdsComponentsEnumsEngagementTrackingTypesInput>;
	/** How far back (in days) to look for user actions to include in the audience. */
	lookback_window_days: number;
	/** The IDs of the campaigns to include in this audience. Each campaign must exist, belong to the caller's ad account, and be eligible for engagement retargeting. */
	campaign_ids: Array<string>;
};

export type RedditAdsEngagementRetargetingCustomAudienceCreateInput = {
	/** Type of the custom audience. For engagement retargeting audiences, this value is always ENGAGEMENT_RETARGETING. */
	type: 'ENGAGEMENT_RETARGETING';
	name: RedditAdsName4Input;
	engagement_audience_config: RedditAdsEngagementAudienceConfigCreateInput;
};

/** The attached Reddit Pixel IDs. */
export type RedditAdsEventSourcesInput = Array<string>;

/** URLs to be called on certain events. Only URLs from Reddit's list of [approved measurement providers](https://business.reddithelp.com/s/article/Set-up-third-party-measurement) are allowed. */
export type RedditAdsEventTrackersInput = Array<{
	/** The event type that calls the tracker URL. */
	type?: 'CLICK' | 'VIEW';
	/** The URL to be called on the event. */
	url?: string;
}> | null;

/** The communities ("subreddits") excluded at the ad account level. Ads won't be eligible for auctions in these communities. */
export type RedditAdsExcludedCommunitiesInput = Array<string> | null;

/** The communities ("subreddits") to exclude from targeting. Ads won't be eligible for auctions in these communities. */
export type RedditAdsExcludedCommunities2Input = Array<string>;

/** The custom audiences to exclude from targeting. */
export type RedditAdsExcludedCustomAudienceIdsInput = Array<string>;

/** The geolocations to exclude from targeting. */
export type RedditAdsExcludedGeolocationsInput = Array<RedditAdsId4Input>;

/** The interests to exclude from targeting. */
export type RedditAdsExcludedInterestsInput = Array<string>;

/** The keywords excluded at the ad account level. Ads won't be eligible for auctions if they contain these keywords. */
export type RedditAdsExcludedKeywordsInput = Array<string> | null;

/** The keywords to exclude from targeting. */
export type RedditAdsExcludedKeywords2Input = Array<string>;

/** Allow Reddit to expand your targeting options. Learn about [automated targeting](https://business.reddithelp.com/s/article/automated-targeting). */
export type RedditAdsExpandTargetingInput = boolean;

/** Allow Reddit to expand your targeting options. Learn about [automated targeting](https://business.reddithelp.com/s/article/automated-targeting). */
export type RedditAdsExpandTargeting2Input = boolean | null;

export type RedditAdsForecastingAdGroupInput = {
	/** When the ad group will begin to deliver ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). If unspecified, will default to current time. Required if `end_time` is set. */
	start_time?: RedditAdsStartTime2Input;
	/** When the ad group will stop delivering ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). If unspecified, will default to 30 days from `start_time`. Must be after `start_time`, and the range between `start_time` and `end_time` cannot exceed 365 days. */
	end_time?: RedditAdsEndTime2Input;
	shopping_targeting?: RedditAdsShoppingTargeting2Input;
	shopping_type?: RedditAdsShoppingType2Input;
	bid_value?: RedditAdsBidValue2Input;
	goal_value?: RedditAdsGoalValue2Input;
	goal_type?: RedditAdsGoalType2Input;
	bid_type?: RedditAdsBidType2Input;
	bid_strategy?: RedditAdsBidStrategy2Input;
	optimization_goal?: RedditAdsOptimizationGoal2Input;
	targeting?: RedditAdsForecastingTargetingInput;
	view_through_conversion_type?: RedditAdsViewThroughConversionTypeInput;
};

export type RedditAdsForecastingEstimatesAdGroupGoalValueInput = {
	objective: RedditAdsObjectiveInput;
	use_catalog?: RedditAdsUseCatalogInput;
	ad_group_configs: Array<{
		start_time?: RedditAdsStartTime4Input;
		end_time?: RedditAdsEndTime4Input;
		shopping_targeting?: RedditAdsShoppingTargeting2Input;
		shopping_type?: RedditAdsShoppingType2Input;
		bid_value?: RedditAdsBidValue2Input;
		goal_value: RedditAdsGoalValue2Input;
		goal_type?: RedditAdsGoalType2Input;
		bid_type?: RedditAdsBidType2Input;
		bid_strategy?: RedditAdsBidStrategy2Input;
		optimization_goal?: RedditAdsOptimizationGoal2Input;
		targeting?: RedditAdsForecastingTargetingInput;
		view_through_conversion_type?: RedditAdsViewThroughConversionTypeInput;
	}>;
};

export type RedditAdsForecastingEstimatesCampaignGoalValueInput = {
	/** Campaign-level goal value (microcurrency). */
	goal_value: number;
	objective: RedditAdsObjectiveInput;
	use_catalog?: RedditAdsUseCatalogInput;
	ad_group_configs: Array<{
		start_time?: RedditAdsStartTime4Input;
		end_time?: RedditAdsEndTime4Input;
		shopping_targeting?: RedditAdsShoppingTargeting2Input;
		shopping_type?: RedditAdsShoppingType2Input;
		bid_value?: RedditAdsBidValue2Input;
		goal_type?: RedditAdsGoalType2Input;
		bid_type?: RedditAdsBidType2Input;
		bid_strategy?: RedditAdsBidStrategy2Input;
		optimization_goal?: RedditAdsOptimizationGoal2Input;
		targeting?: RedditAdsForecastingTargetingInput;
		view_through_conversion_type?: RedditAdsViewThroughConversionTypeInput;
	}>;
};

export type RedditAdsForecastingTargetingInput = {
	carriers?: RedditAdsCarriersInput;
	communities?: RedditAdsCommunitiesInput;
	custom_audience_ids?: RedditAdsCustomAudienceIdsInput;
	devices?: RedditAdsDevicesInput;
	excluded_communities?: RedditAdsExcludedCommunities2Input;
	excluded_custom_audience_ids?: RedditAdsExcludedCustomAudienceIdsInput;
	excluded_geolocations?: RedditAdsExcludedGeolocationsInput;
	expand_targeting?: RedditAdsExpandTargetingInput;
	gender?: RedditAdsGenderInput;
	geolocations?: RedditAdsGeolocationsInput;
	interests?: RedditAdsInterestsInput;
	keywords?: RedditAdsKeywordsInput;
	locations?: RedditAdsLocationsInput;
	platforms?: RedditAdsPlatformsInput;
	age?: RedditAdsAgeInput;
	languages?: RedditAdsLanguagesInput;
};

/** The campaign-level funding instrument ID. */
export type RedditAdsFundingInstrumentIdInput = string | null;

/** The [gender group](https://business.reddithelp.com/s/article/demographics#gender-targeting) to target. */
export type RedditAdsGenderInput = 'FEMALE' | 'MALE';

/** The gender group to target. */
export type RedditAdsGender2Input = 'FEMALE' | 'MALE' | null;

/** The `targeting.listGeolocations` to target. */
export type RedditAdsGeolocationsInput = Array<RedditAdsId4Input>;

/** The `targeting.listGeolocations` to target. */
export type RedditAdsGeolocations2Input = Array<RedditAdsId4Input>;

/** The ad group's goal type. For campaign budget optimization (CBO), this must match the campaign's goal type. */
export type RedditAdsGoalTypeInput = 'DAILY_SPEND' | 'LIFETIME_SPEND' | null;

/** The ad group's goal type. */
export type RedditAdsGoalType2Input = 'DAILY_SPEND' | 'LIFETIME_SPEND';

/** The campaign goal type. Used when `is_campaign_budget_optimization` is `true`. Important: This cannot be changed after publishing the campaign. */
export type RedditAdsGoalType3Input = 'LIFETIME_SPEND' | 'DAILY_SPEND' | null;

/** The value used to determine if the goal has been met. Measured in microcurrency for monetary goal types. Set to `null` for campaign budget optimization. Note: This value is based on `goal_type`. Therefore, for `PERCENTAGE` goals, this value should be a value between 0 and 100. */
export type RedditAdsGoalValueInput = number | null;

/** The value used to determine if the goal has been met. Measured in microcurrency for monetary goal types. For `PERCENTAGE` goals, this value must be between 0 and 100. */
export type RedditAdsGoalValue2Input = number;

/** Campaign-level goal value (microcurrency). Only works when `is_campaign_budget_optimization` is `true`. */
export type RedditAdsGoalValue3Input = number | null;

export type RedditAdsIdInput = RedditAdsComponentsSchemaBusinessIdInput &
	RedditAdsJsonValue;

/** The ad account ID. */
export type RedditAdsId2Input = string;

/** The ad group ID. */
export type RedditAdsId3Input = string;

/** The geolocation ID. */
export type RedditAdsId4Input = string;

/** The custom audience ID. */
export type RedditAdsId5Input = string;

/** The business's industry. */
export type RedditAdsIndustryInput = RedditAdsComponentsEnumsIndustryTypeInput;

/** The `targeting.listInterests` to target. */
export type RedditAdsInterestsInput = Array<string>;

/** The `targeting.listInterests` to target. */
export type RedditAdsInterests2Input = Array<string>;

/** A free-form label agencies can use for tracking and reconciliation purposes on the resulting invoice. Only settable on campaigns whose funding instrument is not a credit card; attempts to set this field on credit-card-funded campaigns are ignored. */
export type RedditAdsInvoiceLabelInput = string | null;

/** Whether the ad group belongs to a CBO (campaign budget optimization) campaign. This cannot be modified with the API. */
export type RedditAdsIsCampaignBudgetOptimizationInput = boolean | null;

/** Whether the campaign uses campaign budget optimization. Important: This can't be changed after publishing the campaign. */
export type RedditAdsIsCampaignBudgetOptimization2Input = boolean | null;

/** A list of `targeting.validateKeywords` to target. */
export type RedditAdsKeywordsInput = Array<string>;

/** The keywords to target. */
export type RedditAdsKeywords2Input = Array<string>;

/** The `targeting.listLanguages` to target ([ISO 639-1](https://www.loc.gov/standards/iso639-2/php/code_list.php)). */
export type RedditAdsLanguagesInput =
	Array<RedditAdsComponentsEnumTargetingLanguageCodesInput>;

/** The `targeting.listLanguages` to target ([ISO 639-1](https://www.loc.gov/standards/iso639-2/php/code_list.php)). */
export type RedditAdsLanguages2Input =
	Array<RedditAdsComponentsEnumTargetingLanguageCodesInput> | null;

/** The client location to place the advertisement. For collections ads, only `FEED` is supported. */
export type RedditAdsLocationsInput =
	Array<RedditAdsComponentsEnumsPlacementsInput>;

/** The feed's update mode. */
export type RedditAdsModeInput = 'REPLACE' | 'UPDATE';

/** When this entity was last changed ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
export type RedditAdsModifiedAtInput = string;

/** The ad account name. */
export type RedditAdsNameInput = RedditAdsNonNullableInput;

/** The name of the ad group. */
export type RedditAdsName2Input = RedditAdsNonNullableInput;

/** The ad name. Used on the dashboard and in reports. */
export type RedditAdsName3Input = RedditAdsNonNullableInput;

/** The custom audience name. */
export type RedditAdsName4Input = RedditAdsNonNullableInput;

/** The saved audience name. */
export type RedditAdsName5Input = RedditAdsNonNullableInput;

/** The name of the business. */
export type RedditAdsName6Input = string;

/** The product catalog's name. */
export type RedditAdsName7Input = string;

/** The campaign name. */
export type RedditAdsName8Input = RedditAdsNullableInput;

/** The feed name. */
export type RedditAdsName9Input = string | null;

/** The entity name. */
export type RedditAdsNonNullableInput = string;

/** The entity name. */
export type RedditAdsNullableInput = string | null;

/** The [campaign objective](https://business.reddithelp.com/s/article/Ad-campaign-objectives). */
export type RedditAdsObjectiveInput =
	| 'APP_INSTALLS'
	| 'BRAND_AWARENESS'
	| 'CATALOG_SALES'
	| 'CLICKS'
	| 'CONVERSIONS'
	| 'IMPRESSIONS'
	| 'LEAD_GENERATION'
	| 'SALES'
	| 'VIDEO_VIEWABLE_IMPRESSIONS';

/** The event you want to measure. Must match the campaign's optimization goal for CBO campaigns. Set to `NULL` for conversions or app installs objectives to default from the campaign. This can't be changed later. See the [goal… */
export type RedditAdsOptimizationGoalInput =
	RedditAdsComponentsEnumsOptimizationGoalInput | null;

/** The event to optimize for. This must be compatible with the campaign objective. See the [goal options](https://ads-api.reddit.com/docs/v3/api/create-ad-group#optimization-goal-options). Important: This can't be changed later. */
export type RedditAdsOptimizationGoal2Input =
	RedditAdsComponentsEnumsOptimizationGoalNonNullInput;

/** The event you want to measure for this campaign. Required when `is_campaign_budget_optimization` is `true` for conversions or video view campaigns. This can't be changed later. */
export type RedditAdsOptimizationGoal3Input =
	RedditAdsComponentsEnumsOptimizationGoalInput | null;

/** The optimization strategy type. */
export type RedditAdsOptimizationStrategyTypeInput =
	| 'DOWNSTREAM_CONVERSIONS'
	| 'APP_INSTALLS';

/** The password needed to access the URL. */
export type RedditAdsPasswordInput = string | null;

/** The business's phone number. */
export type RedditAdsPhoneInput = string | null;

/** Configuration for a website retargeting audience. In the API, website retargeting is represented by the `PIXEL_RETARGETING` type and the `pixel_audience_config` field. */
export type RedditAdsPixelAudienceConfigCreateInput = {
	/** The [conversion events](https://business.reddithelp.com/s/article/supported-conversion-events) to target. Include `CUSTOM` when targeting custom conversion events listed in `custom_targetings`. */
	targetings: Array<RedditAdsStandardTrackingTypeInput>;
	/** Determine how long ago a user's action can be to be included in the audience. */
	lookback_window_days: number;
	/** Custom conversion event names to target. Required when `targetings` includes `CUSTOM`. When this field is non-empty, `targetings` must include `CUSTOM`. */
	custom_targetings?: Array<string>;
	/** The one Pixel ID to associate with this audience. The caller's ad account must have access to this Pixel. Find Pixel IDs in the [Events Manager](https://ads.reddit.com/events-manager), or retrieve Pixel IDs using the List Pixels By Ad Account or List Pixels By Business endpoints. */
	pixel_ids: Array<string>;
};

export type RedditAdsPixelConversionEventInput = {
	/** The Reddit-generated ID associated with an ad click. Recommended for all conversion events. Learn how to [implement click ID persistence](https://ads-api.reddit.com/docs/v3/capi-click-id-persistence). */
	click_id?: string;
	/** When the conversion event occurred (Unix epoch in milliseconds). */
	event_at: number;
	/** The channel where the conversion happened. Used for [source-level conversion metrics](https://business.reddithelp.com/s/article/Custom-Columns#supported-metrics) in reporting. */
	action_source: 'WEBSITE' | 'APP' | 'OTHER' | 'PHYSICAL_STORE';
	/** The URL where the conversion event occurred. Used to parse a domain for [event details](https://business.reddithelp.com/s/article/Events-Manager#view-event-details). Applies only to [`WEBSITE` events](https://business.reddithelp.com/s/article/Conversions-API#measure-impact-across-channels). Tip:… */
	event_source_url?: string;
	/** The URL of the page that referred the user to the conversion page. */
	referrer_url?: string;
	/** Classifies the conversion event. Used for aggregating data in reporting. At least `tracking_type` must be defined. */
	type: {
		/** A custom event name to pass when `tracking_type` is set to `CUSTOM`. This free-form and case-sensitive string may use any UTF-8 character and can have up to 64 characters, including spaces. For example, `Promotion Event` and `PromotionEvent` will be considered two distinct events. We recommend… */
		custom_event_name?: string;
		tracking_type?: RedditAdsStandardTrackingTypeInput;
	};
	/** The conversion event's [metadata](https://business.reddithelp.com/s/article/about-event-metadata). */
	metadata?: {
		/** The unique ID corresponding to a distinct conversion event. This is used for [deduplication](https://business.reddithelp.com/s/article/event-deduplication) and prevents the same conversion event from being processed more than once when sent multiple times. */
		conversion_id?: string;
		/** The advertiser-assigned order identifier for the transaction. Values longer than 100 characters are truncated. */
		order_id?: string;
		/** The value's currency ([ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)). Only set for revenue-related events. */
		currency?: string;
		/** The total items in the event. Only set for revenue-related events. */
		item_count?: number;
		/** The transaction's value in the base unit of the currency. For example, dollars (USD), euros (EUR), pesos (MXN), rupees (INR), and bitcoin (BTC). Only set for revenue-related events. */
		value?: number;
		/** An array of the event's products. > Important: `quantity` and `item_price` are not replacements for `item_count` and `value`, which are used for optimization and strongly recommended for revenue-related events. */
		products?: Array<{
			/** The category the product is in, such as the label from Google's product taxonomy. */
			category?: string;
			/** The ID representing the product in your catalog. */
			id: string;
			/** The product's name. */
			name?: string;
			/** The case-sensitive product group ID from your catalog. Empty values are treated as omitted. */
			item_group_id?: string;
			/** The number of units of this product. */
			quantity?: number;
			/** The unit price. */
			item_price?: number;
		}>;
	};
	/** The identifying user parameters associated with the conversion event. Learn more about [match keys](https://business.reddithelp.com/s/article/about-match-keys). */
	user?: {
		/** The user's email address. */
		email?: string;
		/** An advertiser-assigned persistent identifier for the user. */
		external_id?: string;
		/** The user's IP address. */
		ip_address?: string;
		/** The user's phone number ([E.164](https://www.itu.int/rec/T-REC-E.164-201011-I/en)). */
		phone_number?: string;
		/** The user agent of the user's browser. */
		user_agent?: string;
		/** The Android Advertising ID (AAID) of the user's Android device. */
		aaid?: string;
		/** The Identifier for Advertisers (IDFA) of the user's iOS device. */
		idfa?: string;
		/** The value of the first-party Pixel `_rdt_uuid` cookie on your domain. Provide it as-is (`{timestamp}.{uuid}` format) or the UUID alone. */
		uuid?: string;
		/** A structure of data processing options to specify the event's processing type. */
		data_processing_options?: {
			/** The user's country code ([ISO 3166-1 alpha-2](https://www.iso.org/obp/ui/#search/code/)). */
			country?: string;
			/** The user's region code, provided as the [ISO 3166-2](https://www.iso.org/iso-3166-country-codes.html) subdivision code or the subdivision code without the country prefix (e.g., `CA`). */
			region?: string;
			/** An array of data processing modes. */
			modes?: Array<'LDU'>;
		};
		/** The user's screen dimensions. */
		screen_dimensions?: {
			/** The user's screen height (pixels). */
			height?: number;
			/** The user's screen width (pixels). */
			width?: number;
		};
	};
};

/** Pixel partners allowed by the advertiser. */
export type RedditAdsPixelPartnerPreferencesInput = Array<
	'DV' | 'IAS' | 'MODE'
> | null;

export type RedditAdsPixelRetargetingCustomAudienceCreateInput = {
	name: RedditAdsName4Input;
	/** Type of the custom audience. For website retargeting audiences, this API uses the value `PIXEL_RETARGETING`. */
	type: 'PIXEL_RETARGETING';
	pixel_audience_config: RedditAdsPixelAudienceConfigCreateInput;
};

export type RedditAdsPlanningConfigsInput = RedditAdsForecastingAdGroupInput & {
	campaign_objective?: RedditAdsObjectiveInput;
	/** Whether the campaign plan uses a product catalog. When `campaign_objective` is `SALES`, `true` selects catalog-sales estimates and recommendations. Omitting this field or setting it to `false` selects non-catalog conversion estimates and recommendations. */
	use_catalog?: RedditAdsUseCatalogInput;
};

/** The platforms to show the advertisement on. At least 1 mobile type must be targeted for `APP_INSTALLS` campaigns. */
export type RedditAdsPlatformsInput = Array<
	| 'ALL'
	| 'DESKTOP'
	| 'DESKTOP_LEGACY'
	| 'MOBILE_NATIVE'
	| 'MOBILE_WEB'
	| 'MOBILE_WEB_3X'
	| 'SHREDTOP'
>;

export type RedditAdsPostCreativeAssetsImageCreativeAssetInput =
	RedditAdsPostCreativeAssetsMediaCreativeAssetInput & {
		/** The image's crop. */
		crop?: {
			/** The top-left corner of the crop. */
			top_left_coordinates: {
				/** The x-coordinate of the top-left corner of the crop. */
				x: number;
				/** The y-coordinate of the top-left corner of the crop. */
				y: number;
			};
			/** The crop dimensions. */
			dimensions: {
				/** The crop's width. */
				width: number;
				/** The crop's height. */
				height: number;
			};
			type?: RedditAdsComponentsEnumImageCropTypeInput;
		} | null;
		/** The asset name. */
		name?: string;
	};

export type RedditAdsPostCreativeAssetsMediaCreativeAssetInput = {
	media?: RedditAdsPostCreativeAssetsMediaCreativeAssetTypesMediaUrlInput;
};

export type RedditAdsPostCreativeAssetsMediaCreativeAssetTypesMediaUrlInput = {
	/** The media's URL. During creation, this will be used to download the media before being set to the Reddit-hosted media URL. */
	url: string;
	/** The type of field to retrieve the media from. */
	type: 'URL';
};

export type RedditAdsPostCreativeAssetsVideoCreativeAssetInput =
	RedditAdsPostCreativeAssetsMediaCreativeAssetInput & {
		/** Whether to convert the video to a GIF. */
		gifify?: boolean;
		/** The asset name. */
		name?: string;
	};

export type RedditAdsPostCreativesCallToActionDestinationsUrlInput =
	RedditAdsPostCreativesDestinationsCallToActionPropertyInput &
		RedditAdsPostCreativesDestinationsUrlInput;

export type RedditAdsPostCreativesCallToActionDestinationsUrlPromotedPostInput =
	RedditAdsPostCreativesDestinationsCallToActionPropertyInput &
		RedditAdsPostCreativesDestinationsUrlInput;

/** A [carousel](https://business.reddithelp.com/s/article/carousel-ad-specifications) creative. */
export type RedditAdsPostCreativesCarouselCreativeInput = {
	/** The creative type. */
	type: 'CAROUSEL';
	/** The post's text content. Omit or set to `null` to create a post without a body. */
	body?: string | null;
	/** The format of `body`. For a non-null `body`, an omitted or `null` format defaults to `PLAIN_TEXT`. Responses use `PLAIN_TEXT` for the stored post body. */
	text_format?: RedditAdsComponentsEnumsTextFormatInput | null;
	/** Used as the post's content. */
	carousel: Array<RedditAdsPostCreativesCarouselElementCreativeInput>;
	thumbnail?:
		| (RedditAdsPostCreativeAssetsImageCreativeAssetInput &
				Record<string, RedditAdsJsonValue>)
		| null;
	/** The post's title. */
	headline: string;
	/** The supplementary text for the post. Used commonly as disclaimer text. This is only available for select advertisers. [Reach out](https://www.business.reddit.com/speak-with-a-reddit-ads-expert) for more details. Tip: Limit to 100 characters for optimal display. */
	supplementary_text?: string | null;
};

/** A carousel creative element. */
export type RedditAdsPostCreativesCarouselElementCreativeInput = {
	/** The image's caption. */
	caption?: string;
	destination: RedditAdsPostCreativesCallToActionDestinationsUrlInput;
	image: RedditAdsPostCreativeAssetsImageCreativeAssetInput;
};

export type RedditAdsPostCreativesCreativeInput =
	| RedditAdsPostCreativesImageCreativeInput
	| RedditAdsPostCreativesTextCreativeInput
	| RedditAdsPostCreativesVideoCreativeInput
	| RedditAdsPostCreativesCarouselCreativeInput
	| RedditAdsPostCreativesPromotedPostCreativeInput;

export type RedditAdsPostCreativesDestinationsCallToActionPropertyInput = {
	call_to_action?: RedditAdsComponentsEnumsCallToActionInput;
};

export type RedditAdsPostCreativesDestinationsDestinationInput =
	RedditAdsPostCreativesCallToActionDestinationsUrlInput;

/** A URL to navigate the user to. */
export type RedditAdsPostCreativesDestinationsUrlInput = {
	/** The URL to navigate users to on click. */
	url: string;
	/** Shows instead of the destination URL. Must match the destination URL domain. */
	display_url?: string | null;
	/** The type of destination. */
	type: 'URL';
};

/** Details about enhancements associated with the creative. */
export type RedditAdsPostCreativesEnhancementsInput = {
	user_generated_content?: RedditAdsPostCreativesEnhancementsUgcInput;
};

/** The [Redditor Highlights](https://business.reddithelp.com/s/article/redditor-highlights) enhancement setting for this creative. */
export type RedditAdsPostCreativesEnhancementsUgcInput = {
	/** Whether this ad may show user-generated content. */
	enroll_status: 'OPT_IN' | 'OPT_OUT';
};

/** Use this object to associate a scheduled event with an image or video creative. */
export type RedditAdsPostCreativesEventInput = {
	/** The event type. Use `REMINDER` for reminder ads. */
	type: 'REMINDER';
	/** The scheduled start time for the event in UTC. */
	start_time: string;
};

/** An [image](https://business.reddithelp.com/s/article/image-ad-specifications) creative. */
export type RedditAdsPostCreativesImageCreativeInput = {
	/** The creative type. */
	type: 'IMAGE';
	/** The post's text content. Omit or set to `null` to create a post without a body. */
	body?: string | null;
	/** The format of `body`. For a non-null `body`, an omitted or `null` format defaults to `PLAIN_TEXT`. Responses use `PLAIN_TEXT` for the stored post body. */
	text_format?: RedditAdsComponentsEnumsTextFormatInput | null;
	destination: RedditAdsPostCreativesDestinationsDestinationInput;
	thumbnail?:
		| (RedditAdsPostCreativeAssetsImageCreativeAssetInput &
				Record<string, RedditAdsJsonValue>)
		| null;
	/** The post's title. */
	headline: string;
	image: RedditAdsPostCreativeAssetsImageCreativeAssetInput;
	/** The supplementary text for the post. Used commonly as disclaimer text. This is only available for select advertisers. [Reach out](https://www.business.reddit.com/speak-with-a-reddit-ads-expert) for more details. Tip: Limit to 100 characters for optimal display. */
	supplementary_text?: string | null;
	event?: RedditAdsPostCreativesEventInput;
	enhancements?: RedditAdsPostCreativesEnhancementsInput;
};

/** A promoted community post creative. Enabling comments is unavailable for this creative type. Voting and comments are turned off only when the post is viewed through the ad. Promoting the post does not change voting or comments on the original organic post. Profile posts can't be promoted with… */
export type RedditAdsPostCreativesPromotedCommunityPostInput = {
	/** The creative type. */
	type: 'PROMOTED_COMMUNITY_POST';
	/** The ID of the post to promote. Important: Only SFW posts in public communities can be promoted. */
	post_id: string;
	destination?: RedditAdsPostCreativesCallToActionDestinationsUrlPromotedPostInput;
};

/** A promoted post creative. */
export type RedditAdsPostCreativesPromotedPostCreativeInput = {
	/** The creative type. */
	type: 'PROMOTED_POST';
	/** The headline of the post. This value won't be used for ads—they will use the original post's title instead. */
	headline: string;
	/** The promoted post type. */
	post: RedditAdsPostCreativesPromotedCommunityPostInput;
	/** The URL to the thumbnail image for the post. */
	thumbnail?: RedditAdsPostCreativeAssetsImageCreativeAssetInput | null;
	/** The supplementary text for the post. Used commonly as disclaimer text. This is only available for select advertisers. [Reach out](https://www.business.reddit.com/speak-with-a-reddit-ads-expert) for more details. Tip: Limit to 100 characters for optimal display. */
	supplementary_text?: string | null;
};

/** A [text](https://business.reddithelp.com/s/article/free-form-ad-specifications) creative. */
export type RedditAdsPostCreativesTextCreativeInput = {
	/** The creative type. */
	type: 'TEXT';
	/** The text post's content. */
	body: string;
	text_format: RedditAdsComponentsEnumsTextFormatInput;
	thumbnail?:
		| (RedditAdsPostCreativeAssetsImageCreativeAssetInput &
				Record<string, RedditAdsJsonValue>)
		| null;
	/** The post's title. */
	headline: string;
	/** The supplementary text for the post. Used commonly as disclaimer text. This is only available for select advertisers. [Reach out](https://www.business.reddit.com/speak-with-a-reddit-ads-expert) for more details. Tip: Limit to 100 characters for optimal display. */
	supplementary_text?: string;
	enhancements?: RedditAdsPostCreativesEnhancementsInput;
};

/** A [video](https://business.reddithelp.com/s/article/video-ad-specifications) creative. */
export type RedditAdsPostCreativesVideoCreativeInput = {
	/** The creative type. */
	type: 'VIDEO';
	/** The post's text content. Omit or set to `null` to create a post without a body. */
	body?: string | null;
	/** The format of `body`. For a non-null `body`, an omitted or `null` format defaults to `PLAIN_TEXT`. Responses use `PLAIN_TEXT` for the stored post body. */
	text_format?: RedditAdsComponentsEnumsTextFormatInput | null;
	destination?: RedditAdsPostCreativesDestinationsDestinationInput;
	video: RedditAdsPostCreativeAssetsVideoCreativeAssetInput;
	/** The video post's [thumbnail](https://business.reddithelp.com/s/article/video-ad-specifications#thumbnail). */
	thumbnail: RedditAdsPostCreativeAssetsImageCreativeAssetInput;
	/** The post's title. */
	headline: string;
	/** The supplementary text for the post. Used commonly as disclaimer text. This is only available for select advertisers. [Reach out](https://www.business.reddit.com/speak-with-a-reddit-ads-expert) for more details. Tip: Limit to 100 characters for optimal display. */
	supplementary_text?: string | null;
	event?: RedditAdsPostCreativesEventInput;
	enhancements?: RedditAdsPostCreativesEnhancementsInput;
};

/** Start poster generation from an externally hosted video URL. */
export type RedditAdsPosterJobSourceUrlInputInput = {
	/** The source video's public URL. */
	source_url: string;
};

/** When the link for `preview_url` will no longer work. Set to `null` to disable the preview URL. [Learn how to update this field](https://ads-api.reddit.com/docs/v3/preview-an-ad). */
export type RedditAdsPreviewExpiryInput = string | null;

/** The ID of the business's primary contact. */
export type RedditAdsPrimaryContactIdInput = string | null;

/** The primary contact member's ID. */
export type RedditAdsPrimaryContactMemberIdInput = string;

export type RedditAdsProductFeedInput = {
	/** The feed name. */
	name?: string | null;
	/** The product feed's URL. */
	url?: string;
	/** The username needed to access the URL. */
	username?: string | null;
	/** The password needed to access the URL. */
	password?: string | null;
	/** The feed's update mode. */
	mode?: 'REPLACE' | 'UPDATE';
	/** When to update the feed. */
	schedule?: {
		/** Whether the schedule is paused. */
		is_paused?: boolean | null;
		/** The interval at which the product feed gets fetched. */
		interval?: 'HOURLY' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | null;
		/** The number of intervals between each import, which defaults to `1`. For example, if `interval_count` is `2` and `interval` is `DAILY`, the feed will be imported every 2 days at the specified time. */
		interval_count?: number | null;
		/** The day of month to fetch feed for monthly schedules. */
		day_of_month?: number | null;
		/** The day of week to fetch feed for weekly schedules. */
		day_of_week?:
			| 'MONDAY'
			| 'TUESDAY'
			| 'WEDNESDAY'
			| 'THURSDAY'
			| 'FRIDAY'
			| 'SATURDAY'
			| 'SUNDAY'
			| null;
		/** The hour of the day to fetch the product feed. */
		hour?: number | null;
		/** The minute of the hour to fetch the product feed. */
		minute?: number | null;
		timezone?: RedditAdsComponentsEnumsTimeZonesInput | null;
	} | null;
	created_at?: RedditAdsCreatedAtInput;
	modified_at?: RedditAdsModifiedAtInput;
};

export type RedditAdsProductFeedUpdateInput = {
	name?: RedditAdsName9Input;
	url?: RedditAdsUrlInput;
	username?: RedditAdsUsernameInput;
	password?: RedditAdsPasswordInput;
	mode?: RedditAdsModeInput;
	schedule?: RedditAdsSchedule3Input;
};

export type RedditAdsProductSetInput = {
	/** The product set's name. */
	name?: string;
	/** The filter rule that defines the set of products in the catalog. [Learn about filter rules](https://ads-api.reddit.com/docs/v3/filter-products). */
	filter?: string;
	created_at?: RedditAdsCreatedAtInput;
	modified_at?: RedditAdsModifiedAtInput;
};

/** The ad group's product set. Required for all [`CATALOG_SALES` ads](https://business.reddithelp.com/s/article/catalogs). Used to select products for dynamic product ads, or link an ad group to a specific catalog for static ads. Tip: Use `productCatalogs.list` and then `productSets.list` to… */
export type RedditAdsProductSetIdInput = string | null;

export type RedditAdsQueryParameterInput = {
	/** The query parameter name. */
	name?: string;
	/** The query's value, which supports [macros](https://business.reddithelp.com/s/article/Set-up-third-party-measurement#2-select-your-macros). */
	value?: string;
};

/** A creative asset ID with an optional numeric version. */
export type RedditAdsRmaxAssetIdInput = {
	/** The unique identifier of the asset. */
	id: string;
	/** The non-negative numeric version of the asset. */
	version?: string | number;
};

/** The saved audience ID. */
export type RedditAdsSavedAudienceIdInput = string | null;

/** The recurring weekly window(s) when an ad group may deliver. Day values are `0` (Sunday) through `6` (Saturday); hour values are `0`–`23` on a 24-hour clock (in the ad group's time zone). */
export type RedditAdsScheduleInput = Array<RedditAdsTimeBlockInput> | null;

/** The recurring weekly window(s) when the campaign may deliver. Day values are `0` (Sunday) through `6` (Saturday); hour values are `0`–`23` on a 24-hour clock (in the campaign's time zone). An empty array or `null` means the campaign may deliver at any time. Only available when… */
export type RedditAdsSchedule2Input = Array<RedditAdsTimeBlockInput> | null;

/** When to update the feed. */
export type RedditAdsSchedule3Input = {
	/** Whether the schedule is paused. */
	is_paused?: boolean | null;
	/** The interval at which the product feed gets fetched. */
	interval?: 'HOURLY' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | null;
	/** The number of intervals between each import, which defaults to `1`. For example, if `interval_count` is `2` and `interval` is `DAILY`, the feed will be imported every 2 days at the specified time. */
	interval_count?: number | null;
	/** The day of month to fetch feed for monthly schedules. */
	day_of_month?: number | null;
	/** The day of week to fetch feed for weekly schedules. */
	day_of_week?:
		| 'MONDAY'
		| 'TUESDAY'
		| 'WEDNESDAY'
		| 'THURSDAY'
		| 'FRIDAY'
		| 'SATURDAY'
		| 'SUNDAY'
		| null;
	/** The hour of the day to fetch the product feed. */
	hour?: number | null;
	/** The minute of the hour to fetch the product feed. */
	minute?: number | null;
	timezone?: RedditAdsComponentsEnumsTimeZonesInput | null;
} | null;

/** A collection of attributes used to generate creatives for a particular ad. */
export type RedditAdsShoppingCreativeInput = {
	/** Whether comments are allowed on the post. See how to [manage comments](https://business.reddithelp.com/s/article/Managing-ads-with-comments-on). */
	allow_comments?: boolean;
	/** The text to display on the main action button of the ad's post. */
	call_to_action?: string;
	/** The page users go to after clicking the call to action. If empty or null, users will go to the product's page. */
	destination_url?: (string | '') | null;
	/** Headline to use at the top of the Reddit post this ad will be displayed with. */
	headline?: string;
	/** The secondary line of text displayed in the ad. Automatically populated from the product. */
	second_line_cta?: 'DESCRIPTION' | 'PRICE' | null;
	/** Applicable only for dynamic product ads. Determines how many products appear in the ad. */
	dpa_carousel_mode?: 'AUTO' | 'CAROUSEL_ONLY' | 'CAROUSEL_DISABLED' | null;
	/** Used to designate an ad as a collection ad. This type will ignore `destination_url` and `dpa_carousel_mode`. For flights with static product ads, the minimum number of products for carousel ads must be selected. When the product number for this ad falls below the threshold, ad delivery will stop. */
	hero_card?: RedditAdsShoppingCreativeHeroCardInput | null;
};

/** HeroCard object used to generate an intro card for Shopping Ads. */
export type RedditAdsShoppingCreativeHeroCardInput = {
	/** Link to a media object. Used for the intro card. */
	image_url?: string;
	/** The URL users go to after clicking the intro card. */
	destination_url: string;
};

export type RedditAdsShoppingTargetingInput =
	RedditAdsComponentsSchemaShoppingTargetingInput | null;

export type RedditAdsShoppingTargeting2Input =
	RedditAdsComponentsSchemaShoppingTargetingInput;

/** The type of ads an ad group should contain for shopping ads. */
export type RedditAdsShoppingTypeInput = 'DYNAMIC' | 'STATIC' | null;

/** Indicates the catalog sale ad group's type. */
export type RedditAdsShoppingType2Input = 'DYNAMIC' | 'STATIC';

/** The lower bound of the estimated matched users for this audience. */
export type RedditAdsSizeRangeLowerInput = number;

/** The upper bound of the estimated matched users for this audience. */
export type RedditAdsSizeRangeUpperInput = number;

/** Metadata about the SKAdNetwork source ID associated with the ad group. */
export type RedditAdsSkadnetworkMetadataInput =
	RedditAdsComponentsSchemaSkadnetworkMetadataInput;

/** Indicates whether the campaign falls under [special ad categories](https://business.reddithelp.com/s/article/about-campaigns#special-ad-category), which affects [targeting](https://business.reddithelp.com/s/article/Reddit-Advertising-Policy-Targeting-Guidelines). Important: This can't be changed… */
export type RedditAdsSpecialAdCategoriesInput = Array<
	'HOUSING_EMPLOYMENT_CREDIT' | 'NONE'
> | null;

/** Campaign lifetime spend cap (microcurrency). Available for non-CBO campaigns and when `goal_type` is `DAILY_SPEND` for CBO campaigns. */
export type RedditAdsSpendCapInput = number | null;

/** The spend cap period applied to the ad account. */
export type RedditAdsSpendCapTypeInput = 'LIFETIME' | null;

/** The [conversion event type](https://business.reddithelp.com/s/article/supported-conversion-events). */
export type RedditAdsStandardTrackingTypeInput =
	| 'PAGE_VISIT'
	| 'VIEW_CONTENT'
	| 'SEARCH'
	| 'ADD_TO_CART'
	| 'ADD_TO_WISHLIST'
	| 'PURCHASE'
	| 'LEAD'
	| 'SIGN_UP'
	| 'CUSTOM';

/** When the ad group will begin to deliver ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). Required if `end_time` is set. If `null`, the ad group will run continuously starting today. For ad groups in a campaign with a start time in the future, this must match or be later than… */
export type RedditAdsStartTimeInput = string | null;

/** When the ad group will begin to deliver ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). Required if `end_time` is set. For ad groups in a campaign with a start time in the future, this must match or be later than the campaign start time. */
export type RedditAdsStartTime2Input = string;

/** When the campaign will begin to deliver ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). Required and only available when `is_campaign_budget_optimization` is `true`. */
export type RedditAdsStartTime3Input = string | null;

/** When the ad group will begin to deliver ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). If unspecified, will default to current time. Required if `end_time` is set. */
export type RedditAdsStartTime4Input = RedditAdsStartTime2Input;

/** The custom audience's processing status. */
export type RedditAdsStatusInput =
	| 'VALID'
	| 'SUCCESSFUL'
	| 'PENDING'
	| 'EXPIRED'
	| 'USER_ERROR'
	| 'SERVER_ERROR'
	| 'DELETED'
	| 'NOT_ENOUGH_MATCHES_ERROR'
	| 'INVALID_DATA_SOURCE';

/** The catalog import status. */
export type RedditAdsStatus2Input =
	| 'PENDING'
	| 'PROCESSING'
	| 'COMPLETED'
	| 'FAILED'
	| 'SKIPPED';

/** The saved audience status. */
export type RedditAdsStatus3Input =
	| 'DELETED'
	| 'INVALID'
	| 'INVALID_CHILD_AUDIENCE'
	| 'PROCESSING'
	| 'VALID'
	| 'INVALID_DATA_SOURCE';

/** A post with structured data inside the creative property. */
export type RedditAdsStructuredPostInput = {
	created_at?: RedditAdsCreatedAtInput;
	/** Whether comments are allowed on the post. See how to [manage comments](https://business.reddithelp.com/s/article/Managing-ads-with-comments-on). */
	allow_comments?: boolean;
	creative: RedditAdsPostCreativesCreativeInput;
};

/** Only `allow_comments` can be updated on an existing structured post. To change the headline, link, or media assets, use `structuredPostJobs.create`. */
export type RedditAdsStructuredPostUpdateInput = {
	/** Whether comments are allowed on the post. See how to [manage comments](https://business.reddithelp.com/s/article/Managing-ads-with-comments-on). */
	allow_comments: boolean;
};

export type RedditAdsSubmitDataDeletionJobRequestDataInput = {
	/** Array of identifiers to delete. */
	identifiers: Array<RedditAdsDataDeletionIdentifierInput>;
};

/** The suppression event types. */
export type RedditAdsSuppressionEventTypesInput = Array<'ALL_FEATURES'>;

/** Why this ad account was suspended. */
export type RedditAdsSuspensionReasonInput =
	| 'ADVERTISING_POLICY'
	| 'BEHAVIOR'
	| 'FRAUD'
	| 'OTHER'
	| 'KYC_CHECK_FAILED'
	| 'FRAUD_MALWARE'
	| 'FRAUD_FINANCIAL_SCAMS'
	| 'FRAUD_PHISHING'
	| 'FRAUD_IMPERSONATION'
	| 'FRAUD_SUSPENSION_EVASION'
	| 'FRAUD_DISPUTE'
	| 'FRAUD_DECEPTION'
	| null;

/** Targeting information for the ad group. When the ad group's `shopping_type` is `DYNAMIC`, `custom_audience_ids` and `excluded_custom_audience_ids` are not applied for ad delivery; if provided, they are ignored. */
export type RedditAdsTargetingInput = RedditAdsComponentsSchemaTargetingInput;

/** Targeting information for the ad group. */
export type RedditAdsTargeting2Input = {
	carriers?: RedditAdsCarriers2Input;
	communities?: RedditAdsCommunities2Input;
	custom_audience_ids?: RedditAdsCustomAudienceIds2Input;
	devices?: RedditAdsDevices2Input;
	excluded_communities?: RedditAdsCommunities2Input;
	excluded_custom_audience_ids?: RedditAdsExcludedCustomAudienceIdsInput;
	excluded_geolocations?: RedditAdsExcludedGeolocationsInput;
	excluded_interests?: RedditAdsExcludedInterestsInput;
	excluded_keywords?: RedditAdsExcludedKeywords2Input;
	expand_targeting?: RedditAdsExpandTargeting2Input;
	gender?: RedditAdsGender2Input;
	geolocations?: RedditAdsGeolocations2Input;
	interests?: RedditAdsInterests2Input;
	keywords?: RedditAdsKeywords2Input;
	suppression_event_types?: RedditAdsSuppressionEventTypesInput;
	view_modes?: RedditAdsViewModesInput;
	languages?: RedditAdsLanguages2Input;
};

/** Audience signals and controls for an automated Reddit Max ad group. At least one of `communities`, `interests`, `keywords`, or `custom_audience_ids` must be a non-empty array. Reddit uses those values as seed signals for automated targeting. Geolocations and exclusion fields remain hard… */
export type RedditAdsTargetingRmaxInput =
	RedditAdsComponentsSchemaTargetingInput & Record<string, RedditAdsJsonValue>;

/** The cost information for audiences using third-party data providers. */
export type RedditAdsThirdPartyDataCostInput = {
	/** The audience's data provider. */
	partner?: 'LIVE_RAMP' | 'BOMBORA';
	/** The data provider's segment ID. */
	partner_segment_id?: string;
	/** The Reddit audience ID. Populated for custom audiences, omitted for third-party audiences. */
	reddit_audience_id?: string;
	/** The data's pricing model. */
	rate_type?: 'CPM';
	/** The data's cost (local microcurrency). For example, `2750000` is $2.75 for CPM pricing. */
	price?: number;
	/** The cost's currency ([ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)). */
	currency?: RedditAdsComponentsEnumsCurrencyInput;
	/** The conversion rate from local currency to USD (micro units). Omitted if currency is already USD or unavailable. */
	currency_conversion_rate_to_usd?: number;
	/** When the cost was last updated (Unix timestamp in milliseconds). Omitted for third-party audiences when unavailable. */
	update_timestamp?: number;
	/** Whether this cost is exempted from being passed to the advertiser. */
	is_cost_exempted?: boolean;
};

export type RedditAdsTimeBlockInput = {
	/** Day of the week when this window ends (`0`–`6`; `0` = Sunday). */
	end_day?: number;
	/** Hour on `end_day` when this window ends (`0`–`23`). */
	end_hour?: number;
	/** Day of the week when this window starts (`0`–`6`; `0` = Sunday). */
	start_day?: number;
	/** Hour on `start_day` when this window starts (`0`–`23`). */
	start_hour?: number;
};

export type RedditAdsTimeZoneIdInput =
	| (RedditAdsComponentsEnumsTimeZonesInput & string)
	| null;

/** The ad account type. Can only be changed by Reddit. */
export type RedditAdsTypeInput = 'MANAGED' | 'SELF_SERVE';

/** The ad group type. `AUTOMATED` identifies an ad group in a Reddit Max campaign. See the [Max campaign setup guide](https://ads-api.reddit.com/docs/v3/guides/programs/campaign/max-campaign-setup). */
export type RedditAdsType2Input = 'MANUAL' | 'AUTOMATED';

/** The saved audience type. */
export type RedditAdsType4Input =
	| 'CUSTOMER_LIST'
	| 'ENGAGEMENT_RETARGETING'
	| 'LOOKALIKE'
	| 'PIXEL_RETARGETING'
	| 'REDDIT_AUDIENCE';

/** Whether clients should select [Redditor Highlights](https://business.reddithelp.com/s/article/redditor-highlights) by default for eligible new ads. If null, clients should use the platform default. This preference does not itself change ad selection, existing ads, or eligibility. */
export type RedditAdsUgcAddonDefaultOnInput = boolean | null;

/** The product feed's URL. */
export type RedditAdsUrlInput = string;

/** Whether the campaign uses a product catalog. It can be `true` only when `objective` is `SALES`. Omitted when unset. When `true`, all ad groups in the campaign must use a catalog. */
export type RedditAdsUseCatalogInput = boolean;

/** The username needed to access the URL. */
export type RedditAdsUsernameInput = string | null;

/** The window for view attributions. Used in reporting. */
export type RedditAdsViewAttributionWindowInput = 'DAY' | 'MONTH' | 'WEEK';

/** The layouts the ad can be placed in. */
export type RedditAdsViewModesInput = Array<
	'ALL' | 'CARD' | 'CLASSIC' | 'COMPACT' | 'IMMERSIVE'
>;

/** The conversion attribution window. This determines how conversions are counted after a user interacts with an ad. */
export type RedditAdsViewThroughConversionTypeInput =
	| 'SEVEN_DAY_CLICKS'
	| 'SEVEN_DAY_CLICKS_ONE_DAY_VIEW';

/** The conversion attribution window. Determines how conversions are counted after a user interacts with an ad. Only available when `is_campaign_budget_optimization` is `true`. Important: This cannot be changed after publishing the campaign. */
export type RedditAdsViewThroughConversionType2Input =
	| 'SEVEN_DAY_CLICKS'
	| 'SEVEN_DAY_CLICKS_ONE_DAY_VIEW'
	| null;

/** The business's website URL. */
export type RedditAdsWebsiteUrlInput = string | null;

export type RedditAdsAd = RedditAdsAdUnspecified | RedditAdsAdDcaTemplate;

export type RedditAdsAdAccount = {
	/** Describes the state of the account. Can only be changed by Reddit. */
	admin_approval?: string | null;
	attribution_type?: RedditAdsComponentsEnumsAttributionType | null;
	app_attribution_type?:
		| (RedditAdsComponentsEnumsAttributionType & RedditAdsJsonValue)
		| null;
	app_click_attribution_window?:
		| (RedditAdsComponentsEnumsAttributionWindow & RedditAdsJsonValue)
		| null;
	app_view_attribution_window?:
		| (RedditAdsComponentsEnumsAttributionWindow & RedditAdsJsonValue)
		| null;
	business_id?: (RedditAdsId & RedditAdsJsonValue) | null;
	/** The window for click attributions. Used for reporting. */
	click_attribution_window?: string | null;
	created_at?: RedditAdsCreatedAt | null;
	currency?: (RedditAdsComponentsEnumsCurrency & RedditAdsJsonValue) | null;
	/** The ad account ID. */
	id?: string | null;
	modified_at?: RedditAdsModifiedAt | null;
	/** The ad account name. */
	name?: RedditAdsNonNullable | null;
	/** Pixel partners allowed by the advertiser. */
	pixel_partner_preferences?: Array<string> | null;
	/** The primary contact member's ID. */
	primary_contact_member_id?: string | null;
	/** Why this ad account was suspended. */
	suspension_reason?: string | null;
	time_zone_id?: (RedditAdsComponentsEnumsTimeZones & string) | null;
	/** The ad account type. Can only be changed by Reddit. */
	type?: string | null;
	/** The window for view attributions. Used in reporting. */
	view_attribution_window?: string | null;
	/** The communities ("subreddits") excluded at the ad account level. Ads won't be eligible for auctions in these communities. */
	excluded_communities?: Array<string> | null;
	/** The keywords excluded at the ad account level. Ads won't be eligible for auctions if they contain these keywords. */
	excluded_keywords?: Array<string> | null;
	/** The spend cap period applied to the ad account. */
	spend_cap_type?: string | null;
};

export type RedditAdsAdAccountHistory = {
	/** Details on the user who made the change. */
	cause?: {
		/** The member's member ID. */
		member_id?: string | null;
		/** The member's Reddit username. */
		reddit_username?: string | null;
		/** The member's email address. */
		email?: string | null;
		/** The member's full name. */
		fullname?: string | null;
		/** The name of the [partner business](https://business.reddithelp.com/s/article/partner-sharing) the user belongs to, if any. */
		partner_business_name?: string | null;
		/** When the change happened. */
		changed_at?: string | null;
	} | null;
	/** Details on the change that was made. */
	change?: {
		/** The value after the change. */
		after_value?: string | null;
		/** The value before the change. */
		before_value?: string | null;
		/** The changed entity's ID. */
		entity_id?: string | null;
		/** The changed entity's name. */
		entity_name?: string | null;
		/** The changed entity's type. */
		entity_type?: string | null;
		/** The changed field's name. */
		field_name?: string | null;
	} | null;
};

/** The ID of the ad account that the ad group belongs to. */
export type RedditAdsAdAccountId = RedditAdsId2;

/** The ID of the ad account that owns this custom audience. */
export type RedditAdsAdAccountId3 = string;

export type RedditAdsAdAccountWithSpendCaps = {
	admin_approval?: RedditAdsAdminApproval | null;
	attribution_type?: RedditAdsComponentsEnumsAttributionType | null;
	app_attribution_type?: RedditAdsAppAttributionType | null;
	app_click_attribution_window?: RedditAdsAppClickAttributionWindow | null;
	app_view_attribution_window?: RedditAdsAppViewAttributionWindow | null;
	business_id?: RedditAdsBusinessId | null;
	click_attribution_window?: RedditAdsClickAttributionWindow | null;
	created_at?: RedditAdsCreatedAt | null;
	currency?: RedditAdsCurrency | null;
	id?: RedditAdsId2 | null;
	modified_at?: RedditAdsModifiedAt | null;
	name?: RedditAdsName | null;
	pixel_partner_preferences?: RedditAdsPixelPartnerPreferences | null;
	primary_contact_member_id?: RedditAdsPrimaryContactMemberId | null;
	suspension_reason?: RedditAdsSuspensionReason | null;
	time_zone_id?: RedditAdsTimeZoneId | null;
	type?: RedditAdsType | null;
	view_attribution_window?: RedditAdsViewAttributionWindow | null;
	excluded_communities?: RedditAdsExcludedCommunities | null;
	excluded_keywords?: RedditAdsExcludedKeywords | null;
	spend_cap_type?: RedditAdsSpendCapType | null;
	/** Whether clients should select [Redditor Highlights](https://business.reddithelp.com/s/article/redditor-highlights) by default for eligible new ads. If null, clients should use the platform default. This preference does not itself change ad selection, existing ads, or eligibility. */
	ugc_addon_default_on?: boolean | null;
};

export type RedditAdsAdBase = {
	/** The ID of the ad account that owns this ad. */
	ad_account_id?: RedditAdsId2 | null;
	/** The ID of the ad group this ad belongs to. */
	ad_group_id?: string | null;
	/** The ID of the ad's campaign. */
	campaign_id?: string | null;
	/** The [campaign objective](https://business.reddithelp.com/s/article/Ad-campaign-objectives). */
	campaign_objective_type?: string | null;
	/** The URL users are directed to when they click the ad. When `shopping_creative` is set (catalog/product ads), `click_url` is not used for ad delivery; if both are sent in create or update requests, `click_url` is ignored. Important: Updating an ad or creative may update `destination_url`, which… */
	click_url?: string | null;
	/** Optional query parameters to be appended to the `click_url`. */
	click_url_query_parameters?: Array<RedditAdsQueryParameter> | null;
	/** The ad's status set by the ad account. Can differ from `effective_status` depending on context, such as pending billing information. */
	configured_status?: string | null;
	created_at?: RedditAdsCreatedAt | null;
	delivery_status?: RedditAdsDeliveryStatus | null;
	/** The calculated status determining the real status of this entity. */
	effective_status?: string | null;
	/** URLs to be called on certain events. Only URLs from Reddit's list of [approved measurement providers](https://business.reddithelp.com/s/article/Set-up-third-party-measurement) are allowed. */
	event_trackers?: Array<{
		/** The event type that calls the tracker URL. */
		type?: string | null;
		/** The URL to be called on the event. */
		url?: string | null;
	}> | null;
	/** The ad ID. */
	id?: string | null;
	modified_at?: RedditAdsModifiedAt | null;
	/** The ad name. Used on the dashboard and in reports. */
	name?: RedditAdsNonNullable | null;
	/** When the link for `preview_url` will no longer work. Set to `null` to disable the preview URL. [Learn how to update this field](https://ads-api.reddit.com/docs/v3/preview-an-ad). */
	preview_expiry?: string | null;
	/** A URL to preview the ad in a placement. Available only while `preview_expiry` is valid. Append `?comment_ad={{Preview ID}}` to a post URL to preview in a different placement. */
	preview_url?: string | null;
	rejection_reason?: RedditAdsComponentsEnumsRejectionReason | null;
	skadnetwork_metadata?:
		| (RedditAdsComponentsSchemaSkadnetworkMetadata & RedditAdsJsonValue)
		| null;
};

/** A Reddit Max template ad. The template contains the creative inputs that Reddit uses to generate ads for delivery. */
export type RedditAdsAdDcaTemplate = {
	/** The ad type used for a Reddit Max creative template. */
	type?: string | null;
} & RedditAdsAdBase &
	RedditAdsDynamicCreativeAdConfigTemplate;

export type RedditAdsAdGroup =
	| RedditAdsAdGroupManual
	| RedditAdsAdGroupAutomated;

/** An ad group in an automated Reddit Max campaign. */
export type RedditAdsAdGroupAutomated = {
	type?: RedditAdsType2 | null;
	ad_account_id?: RedditAdsAdAccountId | null;
	bid_value?: RedditAdsBidValue | null;
	campaign_id?: RedditAdsCampaignId | null;
	campaign_objective_type?: RedditAdsCampaignObjectiveType | null;
	configured_status?: RedditAdsConfiguredStatus | null;
	created_at?: RedditAdsCreatedAt | null;
	delivery_status?: RedditAdsDeliveryStatus | null;
	effective_status?: RedditAdsEffectiveStatus | null;
	end_time?: RedditAdsEndTime | null;
	goal_value?: RedditAdsGoalValue | null;
	id?: RedditAdsId3 | null;
	is_campaign_budget_optimization?: RedditAdsIsCampaignBudgetOptimization | null;
	modified_at?: RedditAdsModifiedAt | null;
	name?: RedditAdsName2 | null;
	start_time?: RedditAdsStartTime | null;
	view_through_conversion_type?: RedditAdsComponentsEnumsViewThroughConversionType | null;
	conversion_pixel_id?: RedditAdsConversionPixelId | null;
	targeting?: RedditAdsTargeting | null;
	bid_strategy?: RedditAdsBidStrategy | null;
	bid_type?: RedditAdsBidType | null;
	goal_type?: RedditAdsGoalType | null;
	optimization_goal?: RedditAdsOptimizationGoal | null;
};

export type RedditAdsAdGroupManual = {
	type?: RedditAdsType2 | null;
	ad_account_id?: RedditAdsAdAccountId | null;
	bid_type?: RedditAdsBidType | null;
	bid_value?: RedditAdsBidValue | null;
	campaign_id?: RedditAdsCampaignId | null;
	campaign_objective_type?: RedditAdsCampaignObjectiveType | null;
	configured_status?: RedditAdsConfiguredStatus | null;
	created_at?: RedditAdsCreatedAt | null;
	delivery_status?: RedditAdsDeliveryStatus | null;
	effective_status?: RedditAdsEffectiveStatus | null;
	end_time?: RedditAdsEndTime | null;
	goal_type?: RedditAdsGoalType | null;
	goal_value?: RedditAdsGoalValue | null;
	id?: RedditAdsId3 | null;
	is_campaign_budget_optimization?: RedditAdsIsCampaignBudgetOptimization | null;
	modified_at?: RedditAdsModifiedAt | null;
	name?: RedditAdsName2 | null;
	optimization_goal?: RedditAdsOptimizationGoal | null;
	start_time?: RedditAdsStartTime | null;
	targeting?: RedditAdsTargeting | null;
	view_through_conversion_type?: RedditAdsComponentsEnumsViewThroughConversionType | null;
	conversion_pixel_id?: RedditAdsConversionPixelId | null;
	app_id?: RedditAdsAppId | null;
	bid_strategy?: RedditAdsBidStrategy | null;
	optimization_strategy_type?: RedditAdsOptimizationStrategyType | null;
	product_set_id?: RedditAdsProductSetId | null;
	saved_audience_id?: RedditAdsSavedAudienceId | null;
	schedule?: RedditAdsSchedule | null;
	shopping_targeting?: RedditAdsShoppingTargeting | null;
	shopping_type?: RedditAdsShoppingType | null;
	skadnetwork_metadata?: RedditAdsSkadnetworkMetadata | null;
};

export type RedditAdsAdProduct = {
	/** The product ID. */
	product_id?: string | null;
};

export type RedditAdsAdUnspecified = {
	/** The ad type. */
	type?: string | null;
} & RedditAdsAdBase & {
		/** The ad's post ID. */
		post_id?: string | null;
		/** The ad's post URL. */
		post_url?: string | null;
		/** Products associated with the ad. Up to 6 products. */
		products?: Array<RedditAdsAdProduct> | null;
		/** The ID of the ad post's author. Required for catalog sales campaigns. */
		profile_id?: string | null;
		/** This field is never populated. It is deprecated and will be removed in the next API version. */
		profile_username?: string | null;
		shopping_creative?: RedditAdsShoppingCreative | null;
	};

/** Describes the state of the account. Can only be changed by Reddit. */
export type RedditAdsAdminApproval = string;

export type RedditAdsApp = {
	/** The App Store ID or Google Play ID of the app. */
	id?: string | null;
};

export type RedditAdsAppAttributionType =
	RedditAdsComponentsEnumsAttributionType & RedditAdsJsonValue;

export type RedditAdsAppClickAttributionWindow =
	RedditAdsComponentsEnumsAttributionWindow & RedditAdsJsonValue;

/** The Apple App Store or Google Play Store app ID. Used for `APP_INSTALLS` campaigns. See the `apps.getSkanAvailability`. */
export type RedditAdsAppId = string | null;

export type RedditAdsAppLastFiredAtReport = {
	/** The last time an Ad Click event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_ad_click?: string | null;
	/** The last time an Ad View event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_ad_view?: string | null;
	/** The last time an Add Payment Info event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_add_payment_info?: string | null;
	/** The last time an Add to Cart event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_add_to_cart?: string | null;
	/** The last time an Add to Wishlist event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_add_to_wishlist?: string | null;
	/** The last time an App Launches event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_app_launch?: string | null;
	/** The last time a Checkout event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_checkout?: string | null;
	/** The last time a Completed Tutorial event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_completed_tutorial?: string | null;
	/** The last time a First Time Purchase event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_first_time_purchase?: string | null;
	/** The last time an Install event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_install?: string | null;
	/** The last time a Level Achieved event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_level_achieved?: string | null;
	/** The last time a Login event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_login?: string | null;
	/** The last time an Onboard Completed event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_onboard_completed?: string | null;
	/** The last time an Onboard Started event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_onboard_started?: string | null;
	/** The last time a Purchase event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_purchase?: string | null;
	/** The last time a Rate event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_rate?: string | null;
	/** The last time a Reinstall event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_reinstall?: string | null;
	/** The last time an App Searches event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_search?: string | null;
	/** The last time a Sign Ups event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_sign_up?: string | null;
	/** The last time a Spend Credits event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_spend_credits?: string | null;
	/** The last time a Start Trial event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_start_trial?: string | null;
	/** The last time a Subscribe event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_subscribe?: string | null;
	/** The last time an Unlock Achievement event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_unlock_achievement?: string | null;
	/** The last time a View Content event fired ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	mobile_conversion_view_content?: string | null;
};

export type RedditAdsAppViewAttributionWindow =
	RedditAdsComponentsEnumsAttributionWindow & RedditAdsJsonValue;

/** A unique identifier for a versioned asset. */
export type RedditAdsAssetLibraryAssetId = {
	/** The asset's ID. */
	id?: string | null;
	/** The asset's version. */
	version?: (string | number) | null;
};

/** Response of creative assets. */
export type RedditAdsAssetLibraryAssetResponse = {
	result?: RedditAdsAssetLibraryAssetResult | null;
};

/** Stored creative asset returned by the asset library. */
export type RedditAdsAssetLibraryAssetResult =
	| RedditAdsAssetLibraryStoredImageAsset
	| RedditAdsAssetLibraryStoredVideoAsset
	| RedditAdsAssetLibraryStoredHeadlineAsset
	| RedditAdsAssetLibraryStoredCtaAsset;

/** A crop for the image. */
export type RedditAdsAssetLibraryImageCrop = {
	/** The top-left corner of the crop. */
	top_left_coordinates?: {
		/** The x coordinate of the top-left corner of the crop. */
		x?: number | null;
		/** The y coordinate of the top-left corner of the crop. */
		y?: number | null;
	} | null;
	/** The dimensions of the crop. */
	dimensions?: {
		/** The width of the crop. */
		width?: number | null;
		/** The height of the crop. */
		height?: number | null;
	} | null;
	aspect_ratio?: RedditAdsComponentsEnumImageCropAspectRatio | null;
	type?: RedditAdsComponentsEnumImageCropType | null;
};

/** Information about the stored asset's media. */
export type RedditAdsAssetLibraryMediaInfo = {
	/** The publicly accessible URL of the hosted media. */
	url?: string | null;
	/** The media's URL. */
	permanent_url?: string | null;
	/** The media's MIME type. */
	mime_type?: string | null;
	/** The media height (pixels). */
	height?: number | null;
	/** The media width (pixels). */
	width?: number | null;
	/** The media's aspect ratio. */
	aspect_ratio?: string | null;
};

/** A stored call to action (CTA) asset from asset library. */
export type RedditAdsAssetLibraryStoredCtaAsset = {
	/** The stored asset ID. */
	id?: string | null;
	/** The asset's name. */
	name?: string | null;
	/** The creative asset type. */
	type?: string | null;
	/** The asset's status. */
	status?: RedditAdsComponentsEnumsAssetStatus | null;
	/** The asset's source. */
	source?: RedditAdsComponentsEnumsAssetSource | null;
	/** Validation or processing errors currently associated with the creative asset, if available. */
	errors?: Array<RedditAdsCreativeAssetError> | null;
	call_to_action?: RedditAdsComponentsEnumsNonNullCallToAction | null;
};

/** A stored headline asset from asset library. */
export type RedditAdsAssetLibraryStoredHeadlineAsset = {
	/** The stored asset ID. */
	id?: string | null;
	/** The asset's name. */
	name?: string | null;
	/** The creative asset type. */
	type?: string | null;
	/** The asset's status. */
	status?: RedditAdsComponentsEnumsAssetStatus | null;
	/** The asset's source. */
	source?: RedditAdsComponentsEnumsAssetSource | null;
	/** Validation or processing errors currently associated with the creative asset, if available. */
	errors?: Array<RedditAdsCreativeAssetError> | null;
	/** The headline's text. */
	text?: string | null;
};

/** A stored image asset from asset library. */
export type RedditAdsAssetLibraryStoredImageAsset = {
	/** The stored asset ID. */
	id?: string | null;
	/** The asset's name. */
	name?: string | null;
	/** The creative asset type. */
	type?: string | null;
	/** The asset's status. */
	status?: RedditAdsComponentsEnumsAssetStatus | null;
	/** The asset's source. */
	source?: RedditAdsComponentsEnumsAssetSource | null;
	/** Validation or processing errors currently associated with the creative asset, if available. */
	errors?: Array<RedditAdsCreativeAssetError> | null;
	media?: RedditAdsAssetLibraryMediaInfo | null;
};

/** A stored video asset from asset library. */
export type RedditAdsAssetLibraryStoredVideoAsset = {
	/** The stored asset ID. */
	id?: string | null;
	/** The asset's name. */
	name?: string | null;
	/** The creative asset type. */
	type?: string | null;
	/** The asset's status. */
	status?: RedditAdsComponentsEnumsAssetStatus | null;
	/** The asset's source. */
	source?: RedditAdsComponentsEnumsAssetSource | null;
	/** Validation or processing errors currently associated with the creative asset, if available. */
	errors?: Array<RedditAdsCreativeAssetError> | null;
	media?: RedditAdsAssetLibraryMediaInfo | null;
	poster?: RedditAdsAssetLibraryMediaInfo | null;
};

/** The estimated size of the available audience based on the plan's targeting settings. */
export type RedditAdsAudienceAnalysis = {
	target_size?: RedditAdsDeliveryEstimateBoundsInteger | null;
};

/** Estimated targetable audience size range over a fixed 30-day period. */
export type RedditAdsAudienceRange = {
	/** The minimum audience estimate. */
	min?: number | null;
	/** The maximum audience estimate. */
	max?: number | null;
};

/** The Pixel's [automated advanced matching](https://business.reddithelp.com/s/article/automated-advanced-matching) settings. */
export type RedditAdsAutomaticAdvancedMatchingConfig = {
	/** Whether to automatically collect email addresses. */
	collect_email?: boolean | null;
	/** Whether to automatically collect phone numbers. */
	collect_phone_number?: boolean | null;
};

/** The ad group's bid strategy. For CBO campaigns, this must match the campaign's bid strategy. */
export type RedditAdsBidStrategy = string | null;

export type RedditAdsBidSuggestion = {
	/** The absolute minimum bid value (microcurrency). Bids below this value will be rejected. */
	min_bid_value?: number | null;
	/** The median suggested bid value (microcurrency). */
	bid_suggestion_median?: number | null;
	/** The minimum suggested bid value (microcurrency). */
	bid_suggestion_min?: number | null;
	/** The maximum suggested bid value (microcurrency). */
	bid_suggestion_max?: number | null;
};

/** The ad group's [bidding strategy](https://business.reddithelp.com/s/article/How-much-do-Reddit-Ads-cost#bidding-strategies), which must fit the `optimization_goal` and campaign `objective`. For campaign budget optimization (CBO), this must match the campaign's bid type. */
export type RedditAdsBidType = string | null;

/** The amount to pay per bidding event (microcurrency). Must be between $3.50 and $100 USD when `bid_type` is `CPM`. */
export type RedditAdsBidValue = number | null;

export type RedditAdsBulkActionsResultProblem = {
	/** The machine-readable problem code. */
	code?: string | null;
	/** The field most local to the problem. */
	field?: string | null;
	/** The human-readable description of the problem. */
	message?: string | null;
};

/** The parent entity that owns all the entities in an organization. */
export type RedditAdsBusiness = {
	/** Whether the business is affiliated with an agency. */
	agency_affiliated?: boolean | null;
	/** The business's country code ([ISO 3166-1 alpha-2](https://www.iso.org/iso-3166-country-codes.html)). If unavailable, set to `Other`. */
	country?: string | null;
	created_at?: RedditAdsCreatedAt | null;
	/** The ID of the member that created the business. */
	creator_id?: string | null;
	id?: (RedditAdsComponentsSchemaBusinessId & RedditAdsJsonValue) | null;
	/** The business's industry. */
	industry?: RedditAdsComponentsEnumsIndustryType | null;
	modified_at?: RedditAdsModifiedAt | null;
	/** The name of the business. */
	name?: string | null;
	/** The business's phone number. */
	phone?: string | null;
	/** The ID of the business's primary contact. */
	primary_contact_id?: string | null;
	/** The business's website URL. */
	website_url?: string | null;
};

export type RedditAdsBusinessId = RedditAdsId & RedditAdsJsonValue;

/** The ID of the business that owns this custom audience. */
export type RedditAdsBusinessId2 = RedditAdsComponentsSchemaBusinessId | null;

export type RedditAdsCampaign = {
	ad_account_id?: RedditAdsId2 | null;
	/** The campaign's status set by the ad account. Can differ from `effective_status` depending on context, such as pending billing information. */
	configured_status?: string | null;
	created_at?: RedditAdsCreatedAt | null;
	delivery_status?: RedditAdsDeliveryStatus | null;
	/** The calculated status determining the real status of this entity. */
	effective_status?: string | null;
	/** The campaign-level funding instrument ID. */
	funding_instrument_id?: string | null;
	/** The campaign goal type. Used when `is_campaign_budget_optimization` is `true`. Important: This cannot be changed after publishing the campaign. */
	goal_type?: string | null;
	/** Campaign-level goal value (microcurrency). Only works when `is_campaign_budget_optimization` is `true`. */
	goal_value?: number | null;
	/** The campaign ID. */
	id?: string | null;
	modified_at?: RedditAdsModifiedAt | null;
	/** The campaign name. */
	name?: RedditAdsNullable | null;
	/** The [campaign objective](https://business.reddithelp.com/s/article/Ad-campaign-objectives). */
	objective?: string | null;
	/** Whether the campaign uses a product catalog. It can be `true` only when `objective` is `SALES`. Omitted when unset. When `true`, all ad groups in the campaign must use a catalog. */
	use_catalog?: boolean | null;
	/** Indicates whether the campaign falls under [special ad categories](https://business.reddithelp.com/s/article/about-campaigns#special-ad-category), which affects [targeting](https://business.reddithelp.com/s/article/Reddit-Advertising-Policy-Targeting-Guidelines). Important: This can't be changed… */
	special_ad_categories?: Array<string> | null;
	/** Whether the campaign uses campaign budget optimization. Important: This can't be changed after publishing the campaign. */
	is_campaign_budget_optimization?: boolean | null;
	/** Campaign lifetime spend cap (microcurrency). Available for non-CBO campaigns and when `goal_type` is `DAILY_SPEND` for CBO campaigns. */
	spend_cap?: number | null;
	/** When the campaign will begin to deliver ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). Required and only available when `is_campaign_budget_optimization` is `true`. */
	start_time?: string | null;
	/** When the campaign will stop delivering ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). A non-null value is required if `goal_type` is `LIFETIME_SPEND`. */
	end_time?: string | null;
	/** The recurring weekly window(s) when the campaign may deliver. Day values are `0` (Sunday) through `6` (Saturday); hour values are `0`–`23` on a 24-hour clock (in the campaign's time zone). An empty array or `null` means the campaign may deliver at any time. Only available when… */
	schedule?: Array<RedditAdsTimeBlock> | null;
	/** The event you want to measure for this campaign. Required when `is_campaign_budget_optimization` is `true` for conversions or video view campaigns. This can't be changed later. */
	optimization_goal?: RedditAdsComponentsEnumsOptimizationGoal | null;
	/** The campaign's bid strategy. Required when `is_campaign_budget_optimization` is `true`. */
	bid_strategy?: string | null;
	/** The amount to pay per bidding event (microcurrency). Used when `is_campaign_budget_optimization` is `true`. Optional when `bid_strategy` is `MAXIMIZE_VOLUME`. If set at campaign level, it can't be set at ad group level. */
	bid_value?: number | null;
	/** The campaign's bid type. Required when `is_campaign_budget_optimization` is `true`. */
	bid_type?: string | null;
	/** The Apple App Store or Google Play Store app ID. Used for `APP_INSTALLS` campaigns. See the `apps.getSkanAvailability`. */
	app_id?: string | null;
	/** The conversion attribution window. Determines how conversions are counted after a user interacts with an ad. Only available when `is_campaign_budget_optimization` is `true`. Important: This cannot be changed after publishing the campaign. */
	view_through_conversion_type?: string | null;
	/** The campaign type. `AUTOMATED` identifies a Reddit Max campaign. See the [Max campaign setup guide](https://ads-api.reddit.com/docs/v3/guides/programs/campaign/max-campaign-setup). */
	type?: string | null;
	/** Indicates whether this is a Reddit Max campaign. */
	is_max?: boolean | null;
	/** Metadata about the campaign's SKAdNetwork source ID. */
	skadnetwork_metadata?: RedditAdsComponentsSchemaSkadnetworkMetadata | null;
	/** A free-form label agencies can use for tracking and reconciliation purposes on the resulting invoice. Only settable on campaigns whose funding instrument is not a credit card; attempts to set this field on credit-card-funded campaigns are ignored. */
	invoice_label?: string | null;
	/** The Pixel ID used for measurement and optimization. Only works when `is_campaign_budget_optimization` is `true`. This cannot be changed after publishing the campaign. Important: This field is required for all CBO campaigns starting July 13th, 2026. Retrieve your Pixels with `pixels.listByAdAccount`. */
	conversion_pixel_id?: string | null;
};

/** The campaign ID. */
export type RedditAdsCampaignId = string;

/** The campaign's objective type. */
export type RedditAdsCampaignObjectiveType = string | null;

export type RedditAdsCarrier = {
	id?: RedditAdsComponentsEnumsCarriersId | null;
	/** The mobile carrier's name. */
	name?: string | null;
	/** The country where the carrier operates ([ISO 3166-1 alpha-2](https://www.iso.org/iso-3166-country-codes.html)). */
	country_code?: string | null;
};

/** The `targeting.listCarriers` to target. */
export type RedditAdsCarriers2 = Array<string> | null;

export type RedditAdsCatalogImport = {
	/** The catalog import ID. */
	id?: string | null;
	/** The product catalog ID. */
	catalog_id?: string | null;
	/** The product feed ID. */
	feed_id?: string | null;
	/** The name of the file used for this import. */
	filename?: string | null;
	/** The catalog import status. */
	status?: string | null;
	/** An overview of how many products were affected and any issues that occurred. */
	summary?: {
		/** How many products were added. */
		added_products_count?: number | null;
		/** How many products were modified. */
		modified_products_count?: number | null;
		/** How many products were deleted. */
		deleted_products_count?: number | null;
		/** How many products were rejected as invalid and not imported. */
		invalid_products_count?: number | null;
		/** The mapping of severity levels and how many products are having this issue. */
		issues?: {
			/** Critical issue and how many products are having this issue. */
			critical?: Record<string, number> | null;
			/** Warning issues and how many products are having this issue. */
			warning?: Record<string, number> | null;
		} | null;
	} | null;
	created_at?: RedditAdsCreatedAt | null;
	modified_at?: RedditAdsModifiedAt | null;
};

export type RedditAdsCatalogImportIssue = {
	/** The catalog import issue ID. */
	id?: string | null;
	/** The catalog import ID. */
	import_id?: string | null;
	/** The issue severity. */
	severity?: string | null;
	code?: RedditAdsComponentsEnumsCatalogImportIssueCode | null;
	/** The human-readable message describing this issue. */
	message?: string | null;
	/** The line where the issue occurred. */
	line?: number | null;
	/** The field where the issue occurred. */
	field?: string | null;
	/** The product ID this issue relates to. */
	product_id?: string | null;
	created_at?: RedditAdsCreatedAt | null;
};

/** The window for click attributions. Used for reporting. */
export type RedditAdsClickAttributionWindow = string;

/** The `targeting.listCommunities` to target. */
export type RedditAdsCommunities2 = Array<string>;

export type RedditAdsCommunity = {
	/** The categories associated with this community. */
	categories?: Array<string> | null;
	/** An auto-generated description of the community. */
	description?: string | null;
	/** The community's icon URL. */
	icon_url?: string | null;
	/** The community ID. */
	id?: string | null;
	/** The community's name. */
	name?: string | null;
	/** The community's subscriber total. */
	subscriber_count?: number | null;
};

/** The type of source for conversion events. */
export type RedditAdsComponentsEnumActionSource = string;

/** The metric ("tracking type") to return for a name-keyed conversion custom event. */
export type RedditAdsComponentsEnumConversionCustomEventMetricType = string;

/** The image crop aspect ratio. */
export type RedditAdsComponentsEnumImageCropAspectRatio = string;

/** The image crop type. */
export type RedditAdsComponentsEnumImageCropType = string;

/** The role of a creative asset within a post. */
export type RedditAdsComponentsEnumStructuredPostCreativeAssetRole = string;

/** The language's code ([ISO 639-1](https://www.loc.gov/standards/iso639-2/php/code_list.php)). */
export type RedditAdsComponentsEnumTargetingLanguageCodes = string;

/** The asset source */
export type RedditAdsComponentsEnumsAssetSource = string;

/** The asset status */
export type RedditAdsComponentsEnumsAssetStatus = string;

/** The attribution conversion type. Valid for cost-per-action (CPA) bid types. Also configures the attribution type to query when calculating effective-cost-per-action (eCPA) fields. */
export type RedditAdsComponentsEnumsAttributionType = string;

/** The max time to elapse between the start and end of a conversion. */
export type RedditAdsComponentsEnumsAttributionWindow = string;

/** The currency used in this invoice ([ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)). */
export type RedditAdsComponentsEnumsBillingCurrency = string;

/** The call to action text. */
export type RedditAdsComponentsEnumsCallToAction = string | null;

/** The carrier ID. */
export type RedditAdsComponentsEnumsCarriersId = string;

/** The issue code encountered in the catalog import. */
export type RedditAdsComponentsEnumsCatalogImportIssueCode = string;

/** The issue code encountered in the catalog product. */
export type RedditAdsComponentsEnumsCatalogProductIssueCode = string;

/** The type of conversion event for an ad. Only used for shopping ads targeting. */
export type RedditAdsComponentsEnumsConversionEventType = string;

/** The currency symbol used ([ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)). */
export type RedditAdsComponentsEnumsCurrency = string;

/** The industry type. */
export type RedditAdsComponentsEnumsIndustryType = string;

/** The call to action text. */
export type RedditAdsComponentsEnumsNonNullCallToAction = string;

export type RedditAdsComponentsEnumsOptimizationGoal = string;

/** The device operating system type. */
export type RedditAdsComponentsEnumsOsType = string | null;

/** Enum representing the placement of a creative. */
export type RedditAdsComponentsEnumsPlacements = string;

/** The product availability. */
export type RedditAdsComponentsEnumsProductAvailabilityStatus = string | null;

/** Why the ad was rejected. */
export type RedditAdsComponentsEnumsRejectionReason = string | null;

/** The text format. */
export type RedditAdsComponentsEnumsTextFormat = string;

/** The entity's default time zone. */
export type RedditAdsComponentsEnumsTimeZones = string;

/** The type of view-through conversion being measured. For ad groups under CBO campaigns, this field must match the campaign's `view_through_conversion_type`. */
export type RedditAdsComponentsEnumsViewThroughConversionType = string | null;

/** The business ID. */
export type RedditAdsComponentsSchemaBusinessId = string;

export type RedditAdsComponentsSchemaIndustry = {
	/** The industry type. */
	id?: RedditAdsComponentsEnumsIndustryType | null;
	/** The industry name. */
	display?: string | null;
};

export type RedditAdsComponentsSchemaShoppingTargeting = {
	/** [Conversion events](https://business.reddithelp.com/s/article/supported-conversion-events) to target. Used when `targeting_type` is `RETARGETING`. */
	conversion_event_types?: Array<RedditAdsComponentsEnumsConversionEventType> | null;
	/** Conversion events to exclude from targeting. */
	excluded_conversion_event_types?: Array<RedditAdsComponentsEnumsConversionEventType> | null;
	/** How far back (in days) to look for user actions to include for targeting. */
	lookback_window_days?: number | null;
	/** The `CATALOG_SALES` ad's [audience type](https://business.reddithelp.com/s/article/dynamic-product-ads#2-create-your-ad-group). */
	targeting_type?: string | null;
};

/** Metadata of the SKAdNetwork source ID. */
export type RedditAdsComponentsSchemaSkadnetworkMetadata = {
	/** The [SKAdNetwork source ID status](https://business.reddithelp.com/s/article/skadnetwork#skan-ids). */
	status?: string | null;
} | null;

export type RedditAdsComponentsSchemaTargeting = {
	/** The `targeting.listCarriers` to target. */
	carriers?: Array<string> | null;
	/** The `targeting.listCommunities` to target. */
	communities?: Array<string> | null;
	/** The `customAudiences.list` to target. */
	custom_audience_ids?: Array<string> | null;
	/** The `targeting.listDevices` to target. Exactly one device must be targeted for `APP_INSTALLS` campaigns. */
	devices?: Array<RedditAdsDeviceTarget> | null;
	/** The communities ("subreddits") to exclude from targeting. Ads won't be eligible for auctions in these communities. */
	excluded_communities?: Array<string> | null;
	/** The custom audiences to exclude from targeting. */
	excluded_custom_audience_ids?: Array<string> | null;
	/** The geolocations to exclude from targeting. */
	excluded_geolocations?: Array<RedditAdsId4> | null;
	/** The interests to exclude from targeting. */
	excluded_interests?: Array<string> | null;
	/** The keywords to exclude from targeting. */
	excluded_keywords?: Array<string> | null;
	/** Allow Reddit to expand your targeting options. Learn about [automated targeting](https://business.reddithelp.com/s/article/automated-targeting). */
	expand_targeting?: boolean | null;
	/** The gender group to target. */
	gender?: string | null;
	/** The `targeting.listGeolocations` to target. */
	geolocations?: Array<RedditAdsId4> | null;
	/** The `targeting.listInterests` to target. */
	interests?: Array<string> | null;
	/** The keywords to target. */
	keywords?: Array<string> | null;
	/** The client location to place the advertisement. For collections ads, only `FEED` is supported. */
	locations?: Array<RedditAdsComponentsEnumsPlacements> | null;
	/** The platforms to show the advertisement on. At least 1 mobile type must be targeted for `APP_INSTALLS` campaigns. */
	platforms?: Array<string> | null;
	/** The suppression event types. */
	suppression_event_types?: Array<string> | null;
	/** The layouts the ad can be placed in. */
	view_modes?: Array<string> | null;
	/** The `targeting.listLanguages` to target ([ISO 639-1](https://www.loc.gov/standards/iso639-2/php/code_list.php)). */
	languages?: Array<RedditAdsComponentsEnumTargetingLanguageCodes> | null;
};

/** The ad group's status set by the ad account. Can differ from `effective_status` depending on context, such as pending billing information. */
export type RedditAdsConfiguredStatus = string | null;

/** The value for this custom event metric under an alternate attribution setting. */
export type RedditAdsConversionCustomEventAttributionOption = {
	/** A display label for the attribution setting. */
	label?: string | null;
	/** The metric value for the attribution setting, or null when reporting has no value for that setting. */
	value?: number | null;
	attribution_setting?: {
		/** The click attribution window. */
		click_window?: RedditAdsComponentsEnumsAttributionWindow | null;
		/** The view attribution window. */
		view_window?: RedditAdsComponentsEnumsAttributionWindow | null;
	} | null;
};

/** A single value for a name-keyed conversion custom event, for 1 metric and (optionally) 1 action source. */
export type RedditAdsConversionCustomEventDatum = {
	metric_type?: RedditAdsComponentsEnumConversionCustomEventMetricType | null;
	/** The action source this value is broken down by. Unset for metrics with no breakdown (`ROAS`). */
	action_source?: RedditAdsComponentsEnumActionSource | null;
	/** The metric value. An integer for counts/sums, a number for ratios (`ECPA`, `AVG_VALUE`, `ROAS`), or null when reporting has no value. */
	value?: number | null;
	/** Values for this custom event metric under alternate attribution settings. */
	attribution_options?: Array<RedditAdsConversionCustomEventAttributionOption> | null;
};

/** The reported values for a single name-keyed conversion custom event. In report responses, this object is returned as the value in the `conversion_custom_events` map; the map key is the custom event name. */
export type RedditAdsConversionCustomEventResult = {
	/** One entry per requested (metric, action source) pairing for this custom event. */
	values?: Array<RedditAdsConversionCustomEventDatum> | null;
};

/** The ad group's Pixel ID. Important: This field is required for all ad groups starting July 13th, 2026. Retrieve your Pixels with `pixels.listByAdAccount`. */
export type RedditAdsConversionPixelId = string;

/** Cost information for the custom audience sourced from third-party data providers. Only populates for audiences with associated data costs. */
export type RedditAdsCost = RedditAdsThirdPartyDataCost;

/** When this entity was created ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
export type RedditAdsCreatedAt = string;

/** Error associated with a stored creative asset. */
export type RedditAdsCreativeAssetError = {
	/** The creative asset field most closely associated with the error. */
	field?: string | null;
	/** The human-readable message explaining the error. */
	message?: string | null;
};

/** Polling state for a creative asset upload. */
export type RedditAdsCreativeAssetUpload =
	| RedditAdsProcessingCreativeAssetUpload
	| RedditAdsFinishedCreativeAssetUpload;

/** An opaque upload handle returned when a creative asset upload is accepted. */
export type RedditAdsCreativeAssetUploadCreateResponse = {
	/** The upload ID to poll for processing status. */
	id?: RedditAdsCreativeAssetUploadId | null;
	reference_id?: RedditAdsCreativeAssetUploadReferenceId | null;
};

/** The creative asset upload ID. */
export type RedditAdsCreativeAssetUploadId = string;

/** Optional client-provided reference echoed from the upload request. */
export type RedditAdsCreativeAssetUploadReferenceId = string;

export type RedditAdsCurrency = RedditAdsComponentsEnumsCurrency &
	RedditAdsJsonValue;

export type RedditAdsCustomAudience =
	| RedditAdsCustomerListCustomAudience
	| RedditAdsPixelRetargetingCustomAudience
	| RedditAdsEngagementRetargetingCustomAudience;

export type RedditAdsCustomAudienceBase = {
	/** The custom audience name. */
	name?: RedditAdsNonNullable | null;
	/** The custom audience ID. */
	id?: string | null;
	/** The custom audience's processing status. */
	status?: string | null;
	/** The ID of the ad account that owns this custom audience. */
	ad_account_id?: string | null;
	/** The ID of the business that owns this custom audience. */
	business_id?: RedditAdsComponentsSchemaBusinessId | null;
	created_at?: RedditAdsCreatedAt | null;
	delivery_status?: RedditAdsDeliveryStatus | null;
	modified_at?: RedditAdsModifiedAt | null;
	/** The upper bound of the estimated matched users for this audience. */
	size_range_upper?: number | null;
	/** The lower bound of the estimated matched users for this audience. */
	size_range_lower?: number | null;
	/** The custom audience type. Learn about [custom audiences](https://business.reddithelp.com/s/article/custom-audiences). */
	type?: string | null;
	/** Details for the [engagement retargeting audience](https://business.reddithelp.com/s/article/custom-audiences#engagement-retargeting). */
	engagement_audience_config?: RedditAdsEngagementAudienceConfig | null;
	/** Details for the [lookalike audience](https://business.reddithelp.com/s/article/custom-audiences#lookalike). */
	lookalike_config?: RedditAdsLookalikeConfig | null;
	/** Details for the [website retargeting audience](https://business.reddithelp.com/s/article/custom-audiences#website-retargeting). */
	pixel_audience_config?: RedditAdsPixelAudienceConfig | null;
	/** Details for the [customer list audience](https://business.reddithelp.com/s/article/custom-audiences#customer-lists). */
	customer_list_config?: RedditAdsCustomerListConfig | null;
	/** Cost information for the custom audience sourced from third-party data providers. Only populates for audiences with associated data costs. */
	cost?: RedditAdsThirdPartyDataCost | null;
};

/** The `customAudiences.list` to target. */
export type RedditAdsCustomAudienceIds2 = Array<string>;

/** Details for the [customer list audience](https://business.reddithelp.com/s/article/custom-audiences#customer-lists). */
export type RedditAdsCustomerListConfig = {
	/** The audience's external source. */
	origin?: string | null;
	/** The ID of the audience in the external system. */
	external_audience_id?: string | null;
	/** The client ID of the application that created this audience. Mostly applies to audiences created via API by third-party partners. */
	origin_client_id?: string | null;
};

export type RedditAdsCustomerListCustomAudience = {
	name?: RedditAdsName4 | null;
	id?: RedditAdsId5 | null;
	status?: RedditAdsStatus | null;
	ad_account_id?: RedditAdsAdAccountId3 | null;
	business_id?: RedditAdsBusinessId2 | null;
	created_at?: RedditAdsCreatedAt | null;
	delivery_status?: RedditAdsDeliveryStatus | null;
	modified_at?: RedditAdsModifiedAt | null;
	size_range_upper?: RedditAdsSizeRangeUpper | null;
	size_range_lower?: RedditAdsSizeRangeLower | null;
	/** The custom audience type, which must be `CUSTOMER_LIST`. */
	type?: string | null;
	customer_list_config?: RedditAdsCustomerListConfig | null;
	cost?: RedditAdsCost | null;
};

export type RedditAdsDataDeletionJobStatus = {
	/** The unique ID for the data deletion job. */
	job_id?: string | null;
	/** The data deletion job's [current status](https://ads-api.reddit.com/docs/v3/guides/programs/data-deletion/delete-user-data#2-track-the-job-status). */
	status?: string | null;
};

export type RedditAdsDeliveryEstimate = {
	/** The minimum estimate value. */
	min?: number | null;
	/** The maximum estimate value. */
	max?: number | null;
};

export type RedditAdsDeliveryEstimateBoundsInteger = {
	/** The point estimate value. */
	point_estimate?: number | null;
	/** The lower bound estimate. */
	lower_bound?: number | null;
	/** The upper bound estimate. */
	upper_bound?: number | null;
};

/** The delivery statuses for this ad group. */
export type RedditAdsDeliveryStatus = Array<string> | null;

export type RedditAdsDevice = {
	/** The device's model. */
	model?: string | null;
	/** The device's make. */
	make?: string | null;
};

export type RedditAdsDeviceTarget = {
	/** The device models selected by label to target, organized by make. */
	label_map?: Record<string, Array<RedditAdsJsonValue>> | null;
	/** The maximum major OS version to target. */
	max_version?: string | null;
	/** The minimum major OS version to target. Must be at least `14` for iOS devices. */
	min_version?: string | null;
	/** The device OS to target. */
	os?: string | null;
	/** The device type to target. */
	type?: string | null;
};

/** The `targeting.listDevices` to target. Exactly one device must be targeted for `APP_INSTALLS` campaigns. */
export type RedditAdsDevices2 = Array<RedditAdsDeviceTarget>;

/** Creative inputs and materialization state for a Reddit Max dynamic creative template ad. */
export type RedditAdsDynamicCreativeAdConfigTemplate = {
	/** The ID of the profile to create the dynamic ads for. */
	profile_id?: string | null;
	/** The status of creating and updating ads from the template's creative inputs. */
	materialization_status?: string | null;
	/** The creative assets that Reddit can use to generate ads for delivery. */
	asset_identifiers?: Array<RedditAdsAssetLibraryAssetId> | null;
	destination?: RedditAdsPostCreativesDestinationsUrl | null;
	enhancements?: RedditAdsPostCreativesEnhancements | null;
	event_trackers?: RedditAdsEventTrackers | null;
	/** The supplementary text for the post. Used commonly as disclaimer text. This is only available for select advertisers. [Reach out](https://www.business.reddit.com/speak-with-a-reddit-ads-expert) for more details. Tip: Limit to 100 characters for optimal display. */
	supplementary_text?: string | null;
	/** A list of versioned thumbnail asset identifiers owned by the profile that can be used in the generated ads. */
	thumbnail_asset_identifiers?: Array<RedditAdsAssetLibraryAssetId> | null;
	/** A list of fatal errors encountered while attempting to materialize. Populates when `materialization_status` is `FAILED`. */
	error_reasons?: Array<RedditAdsBulkActionsResultProblem> | null;
};

/** The calculated status determining the real status of this entity. */
export type RedditAdsEffectiveStatus = string | null;

/** The member's email address. */
export type RedditAdsEmail = string | null;

/** When the ad group will stop delivering ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). If `null`, the ad group will run continuously. For campaign budget optimization (CBO), this must match or be earlier than the campaign end time. Set this to `null` if the campaign end… */
export type RedditAdsEndTime = string | null;

/** Configuration for an ENGAGEMENT_RETARGETING audience. Required when type is ENGAGEMENT_RETARGETING. */
export type RedditAdsEngagementAudienceConfig = {
	/** The engagement types selected by the user to generate the audience from the campaign list. */
	tracking_types?: Array<string> | null;
	/** How far back (in days) to look for user actions to include in the audience. */
	lookback_window_days?: number | null;
	/** The IDs of the campaigns to include in this audience. */
	campaign_ids?: Array<string> | null;
};

export type RedditAdsEngagementRetargetingCustomAudience = {
	name?: RedditAdsName4 | null;
	id?: RedditAdsId5 | null;
	status?: RedditAdsStatus | null;
	ad_account_id?: RedditAdsAdAccountId3 | null;
	business_id?: RedditAdsBusinessId2 | null;
	created_at?: RedditAdsCreatedAt | null;
	delivery_status?: RedditAdsDeliveryStatus | null;
	modified_at?: RedditAdsModifiedAt | null;
	size_range_upper?: RedditAdsSizeRangeUpper | null;
	size_range_lower?: RedditAdsSizeRangeLower | null;
	/** Type of the custom audience. For engagement retargeting audiences, this value is always ENGAGEMENT_RETARGETING. */
	type?: string | null;
	engagement_audience_config?: RedditAdsEngagementAudienceConfig | null;
};

/** The Pixel's enhanced signal collection settings. */
export type RedditAdsEnhancedSignalCollectionConfig = {
	/** Whether the advertiser has opted in to automatically collecting page metadata for this pixel. `true` means the advertiser opted in to the feature, `false` means the advertiser opted out, and `null` means the advertiser has not made a selection yet. */
	collect_page_metadata?: boolean | null;
};

/** URLs to be called on certain events. Only URLs from Reddit's list of [approved measurement providers](https://business.reddithelp.com/s/article/Set-up-third-party-measurement) are allowed. */
export type RedditAdsEventTrackers = Array<{
	/** The event type that calls the tracker URL. */
	type?: string | null;
	/** The URL to be called on the event. */
	url?: string | null;
}> | null;

/** The communities ("subreddits") excluded at the ad account level. Ads won't be eligible for auctions in these communities. */
export type RedditAdsExcludedCommunities = Array<string> | null;

/** The custom audiences to exclude from targeting. */
export type RedditAdsExcludedCustomAudienceIds = Array<string>;

/** The geolocations to exclude from targeting. */
export type RedditAdsExcludedGeolocations = Array<RedditAdsId4>;

/** The interests to exclude from targeting. */
export type RedditAdsExcludedInterests = Array<string>;

/** The keywords excluded at the ad account level. Ads won't be eligible for auctions if they contain these keywords. */
export type RedditAdsExcludedKeywords = Array<string> | null;

/** The keywords to exclude from targeting. */
export type RedditAdsExcludedKeywords2 = Array<string>;

/** Allow Reddit to expand your targeting options. Learn about [automated targeting](https://business.reddithelp.com/s/article/automated-targeting). */
export type RedditAdsExpandTargeting2 = boolean | null;

/** A creative asset upload that has finished processing. */
export type RedditAdsFinishedCreativeAssetUpload = {
	/** The upload ID supplied when the upload was created. */
	id?: RedditAdsCreativeAssetUploadId | null;
	/** The upload processing status. */
	status?: string | null;
	/** The usable creative asset when processing has finished. */
	result?: RedditAdsAssetLibraryAssetResult | null;
};

/** The member's first name. */
export type RedditAdsFirstname = string | null;

export type RedditAdsFundingInstrument = {
	/** The funding instrument ID. */
	id?: string | null;
	/** The funding instrument's name. */
	name?: string | null;
	currency?: RedditAdsComponentsEnumsBillingCurrency | null;
	/** The maximum amount this funding instrument can spend before campaigns linked to it won't run. */
	credit_limit?: number | null;
	/** The funding instrument's current outstanding debt (local microcurrency). */
	billable_amount?: number | null;
	/** When set, campaigns using this funding instrument won't deliver until this time or later ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	start_time?: string | null;
	/** When set, campaigns using this funding instrument won't deliver after this time ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	end_time?: string | null;
	/** Whether campaigns linked to this funding instrument are allowed to run. */
	is_servable?: boolean | null;
	/** Why this funding instrument is not servable. When empty, it is servable. */
	reasons_not_servable?: Array<string> | null;
	/** Status indicating the eligibility or issues with the invoice group. */
	invoice_group_status?: string | null;
	/** The state of the credit card attachment. Applies only for `SELF_SERVE` funding instruments. */
	authorize_status?: string | null;
};

/** The gender group to target. */
export type RedditAdsGender2 = string | null;

/** A generated still image extracted from the source video. */
export type RedditAdsGeneratedPoster = {
	/** The generated poster's URL. */
	url?: string | null;
};

/** Poster generation job state selected by `status`. */
export type RedditAdsGeneratedPostersJob =
	| RedditAdsGeneratedPostersJobProcessing
	| RedditAdsGeneratedPostersJobSuccess
	| RedditAdsGeneratedPostersJobFailed;

/** Failure information for a terminal poster generation job. */
export type RedditAdsGeneratedPostersJobError = {
	/** Machine-readable failure category for a terminal poster generation job. Use this value to decide whether to verify the source URL, submit a different video, or retry the same source. See the [video specifications](https://business.reddithelp.com/s/article/video-ad-specifications). */
	code?: string | null;
	/** The human-readable error message. */
	message?: string | null;
};

/** A poster generation job that reached a terminal failure state. */
export type RedditAdsGeneratedPostersJobFailed = {
	/** The generated posters job ID. */
	id?: string | null;
	/** The job failed. */
	status?: string | null;
	error?: RedditAdsGeneratedPostersJobError | null;
};

/** A poster generation job that is still running. */
export type RedditAdsGeneratedPostersJobProcessing = {
	/** The generated posters job ID. Treat this as an unscoped capability token; possession grants poll access. */
	id?: string | null;
	/** The job is still processing. */
	status?: string | null;
};

/** A poster generation job that completed successfully. */
export type RedditAdsGeneratedPostersJobSuccess = {
	/** The generated posters job ID. */
	id?: string | null;
	/** The job completed successfully. */
	status?: string | null;
	/** Generated poster outputs. */
	posters?: Array<RedditAdsGeneratedPoster> | null;
};

export type RedditAdsGeolocation = {
	/** The location's country ([ISO 3166-1 alpha-2](https://www.iso.org/iso-3166-country-codes.html)). */
	country?: string | null;
	/** The location's Designated Market Area (DMA) code. */
	dma?: number | null;
	/** The geolocation ID. */
	id?: string | null;
	/** The geolocation's name. */
	name?: string | null;
	/** The location's postal code. */
	postal_code?: string | null;
	/** The location's city. */
	city?: string | null;
	/** The location's country region. For US regions, this is the location's state. */
	region?: string | null;
};

/** The `targeting.listGeolocations` to target. */
export type RedditAdsGeolocations2 = Array<RedditAdsId4>;

export type RedditAdsGetMeResponseBody = {
	/** Indicates whether the access token belongs to a member or System User. System User responses do not contain human profile data. */
	type?: string | null;
	email?: RedditAdsEmail | null;
	firstname?: RedditAdsFirstname | null;
	id?: RedditAdsId6 | null;
	lastname?: RedditAdsLastname | null;
	phone?: RedditAdsPhone2 | null;
	reddit_user_id?: RedditAdsRedditUserId | null;
	reddit_username?: RedditAdsRedditUsername | null;
};

/** The ad group's goal type. For campaign budget optimization (CBO), this must match the campaign's goal type. */
export type RedditAdsGoalType = string | null;

/** The value used to determine if the goal has been met. Measured in microcurrency for monetary goal types. Set to `null` for campaign budget optimization. Note: This value is based on `goal_type`. Therefore, for `PERCENTAGE` goals, this value should be a value between 0 and 100. */
export type RedditAdsGoalValue = number | null;

export type RedditAdsId = RedditAdsComponentsSchemaBusinessId &
	RedditAdsJsonValue;

/** The product ID. */
export type RedditAdsId10 = string;

/** The profile ID. */
export type RedditAdsId11 = string;

/** The ad account ID. */
export type RedditAdsId2 = string;

/** The ad group ID. */
export type RedditAdsId3 = string;

/** The geolocation ID. */
export type RedditAdsId4 = string;

/** The custom audience ID. */
export type RedditAdsId5 = string;

/** The member's ID. */
export type RedditAdsId6 = string;

/** The ad ID. */
export type RedditAdsId7 = string;

/** The campaign ID. */
export type RedditAdsId8 = string;

/** The post ID. */
export type RedditAdsId9 = string;

export type RedditAdsInterest = {
	/** The interest's category. */
	category?: string | null;
	/** The interest ID. */
	id?: string | null;
	/** The interest's name. */
	name?: string | null;
};

/** The `targeting.listInterests` to target. */
export type RedditAdsInterests2 = Array<string>;

/** Whether the ad group belongs to a CBO (campaign budget optimization) campaign. This cannot be modified with the API. */
export type RedditAdsIsCampaignBudgetOptimization = boolean | null;

/** The keywords to target. */
export type RedditAdsKeywords2 = Array<string>;

export type RedditAdsLanguage = {
	code?: RedditAdsComponentsEnumTargetingLanguageCodes | null;
	/** The language's name. */
	name?: string | null;
};

/** The `targeting.listLanguages` to target ([ISO 639-1](https://www.loc.gov/standards/iso639-2/php/code_list.php)). */
export type RedditAdsLanguages2 =
	Array<RedditAdsComponentsEnumTargetingLanguageCodes> | null;

export type RedditAdsLastFiredAtReport = {
	/** The last time `AddToCart` was fired. */
	add_to_cart?: string | null;
	/** The last time `AddToWishlist` was fired. */
	add_to_wishlist?: string | null;
	/** The most recent time each custom conversion event was fired. */
	breakdown?: Record<string, string> | null;
	/** The last time a custom conversion event was fired. */
	custom?: string | null;
	/** A list of recently-fired custom conversion events and their timestamps. */
	custom_events?: Array<{
		/** The last time this custom event was fired. */
		last_fired_at?: string | null;
		/** The custom conversion event's name. */
		name?: string | null;
	}> | null;
	/** The last time `Lead` was fired. */
	lead?: string | null;
	/** The last time `PageVisit` was fired. */
	page_visit?: string | null;
	/** The last time `Purchase` was fired. */
	purchase?: string | null;
	/** The last time `Search` was fired. */
	search?: string | null;
	/** The last time `SignUp` was fired. */
	sign_up?: string | null;
	/** The last time `ViewContent` was fired. */
	view_content?: string | null;
};

/** The member's last name. */
export type RedditAdsLastname = string | null;

/** Response containing creative assets for a post. */
export type RedditAdsListStructuredPostCreativeAssetsResponse = {
	/** Creative asset relationships for the post. */
	data?: Array<RedditAdsStructuredPostCreativeAsset> | null;
	pagination?: RedditAdsPagination | null;
};

/** Configuration for a Lookalike audience. Required when the Custom Audience Type is LOOKALIKE. */
export type RedditAdsLookalikeConfig = {
	/** The ID of the [website retargeting](https://business.reddithelp.com/s/article/custom-audiences#website-retargeting) or [customer list audience](https://business.reddithelp.com/s/article/custom-audiences#customer-lists) used to generate this audience. */
	source_audience_id?: string | null;
	/** The audience size type. */
	audience_size?: string | null;
};

/** When this entity was last changed ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
export type RedditAdsModifiedAt = string;

/** The ad account name. */
export type RedditAdsName = RedditAdsNonNullable;

/** The name of the ad group. */
export type RedditAdsName2 = RedditAdsNonNullable;

/** The custom audience name. */
export type RedditAdsName4 = RedditAdsNonNullable;

/** The entity name. */
export type RedditAdsNonNullable = string;

/** The entity name. */
export type RedditAdsNullable = string | null;

/** The [campaign objective](https://business.reddithelp.com/s/article/Ad-campaign-objectives). */
export type RedditAdsObjective = string;

/** The event you want to measure. Must match the campaign's optimization goal for CBO campaigns. Set to `NULL` for conversions or app installs objectives to default from the campaign. This can't be changed later. See the [goal… */
export type RedditAdsOptimizationGoal =
	RedditAdsComponentsEnumsOptimizationGoal | null;

/** The optimization strategy type. */
export type RedditAdsOptimizationStrategyType = string;

export type RedditAdsPagination = {
	/** The full URL for the next page. If not available, the current page is the final page. Important: The URL should be followed directly. Don't assume pagination based on the query parameters in the provided URLs. */
	next_url?: string | null;
	/** The full URL for the previous page. If not available, the current page is the first page. Important: The URL should be followed directly. Don't assume pagination based on the query parameters in the provided URLs. */
	previous_url?: string | null;
};

export type RedditAdsPaginationWithDetails = {
	/** The full URL for the next page. If not available, the current page is the final page. Important: The URL should be followed directly. Don't assume pagination based on the query parameters in the provided URLs. */
	next_url?: string | null;
	/** The full URL for the previous page. If not available, the current page is the first page. Important: The URL should be followed directly. Don't assume pagination based on the query parameters in the provided URLs. */
	previous_url?: string | null;
	/** The index of the current page. */
	page_index?: number | null;
	/** The total number of items across all pages. */
	total_count?: number | null;
};

/** The member's phone number. */
export type RedditAdsPhone2 = string | null;

export type RedditAdsPixel = {
	business_id?: RedditAdsId | null;
	/** The Pixel ID. */
	id?: string | null;
	/** The Pixel's human-readable name. */
	name?: string | null;
	created_at?: RedditAdsCreatedAt | null;
	/** The ID of the member who created the Pixel. */
	created_by?: RedditAdsId6 | null;
	modified_at?: RedditAdsModifiedAt | null;
	/** The ID of the member who last modified the Pixel. */
	modified_by?: RedditAdsId6 | null;
	/** The Pixel's [automated advanced matching](https://business.reddithelp.com/s/article/automated-advanced-matching) settings. */
	automatic_matching_config?: RedditAdsAutomaticAdvancedMatchingConfig | null;
	/** The Pixel's enhanced signal collection settings. */
	enhanced_signal_collection_config?: RedditAdsEnhancedSignalCollectionConfig | null;
};

/** Configuration for a website retargeting audience. In the API, website retargeting is represented by the `PIXEL_RETARGETING` type and the `pixel_audience_config` field. */
export type RedditAdsPixelAudienceConfig = {
	/** The [conversion events](https://business.reddithelp.com/s/article/supported-conversion-events) to target. At a minimum, `PAGE_VISIT` should be included. */
	targetings?: Array<string> | null;
	/** Determine how long ago a user's action can be to be included in the audience. */
	lookback_window_days?: number | null;
	/** The custom conversion events to target. */
	custom_targetings?: Array<string> | null;
	/** The Pixel IDs to associate with this audience. Find your ID on the [Events Manager](https://ads.reddit.com/events-manager). */
	pixel_ids?: Array<string> | null;
};

/** Pixel partners allowed by the advertiser. */
export type RedditAdsPixelPartnerPreferences = Array<string> | null;

export type RedditAdsPixelRetargetingCustomAudience = {
	name?: RedditAdsName4 | null;
	id?: RedditAdsId5 | null;
	status?: RedditAdsStatus | null;
	ad_account_id?: RedditAdsAdAccountId3 | null;
	business_id?: RedditAdsBusinessId2 | null;
	created_at?: RedditAdsCreatedAt | null;
	delivery_status?: RedditAdsDeliveryStatus | null;
	modified_at?: RedditAdsModifiedAt | null;
	size_range_upper?: RedditAdsSizeRangeUpper | null;
	size_range_lower?: RedditAdsSizeRangeLower | null;
	/** Type of the custom audience. For website retargeting audiences, this API uses the value `PIXEL_RETARGETING`. */
	type?: string | null;
	pixel_audience_config?: RedditAdsPixelAudienceConfig | null;
};

/** The point estimate for a campaign plan metric. */
export type RedditAdsPlanningMetricPointEstimate = {
	point_estimate?: RedditAdsPointEstimate2 | null;
};

export type RedditAdsPlanningMetricsDataPoint = {
	/** The budget size (microcurrency). */
	budget?: number | null;
	reach?: RedditAdsDeliveryEstimateBoundsInteger | null;
};

/** Projections for the performance and cost metrics. */
export type RedditAdsPlanningMetricsProjections = {
	/** The budget size (microcurrency). */
	budget?: number | null;
	/** The estimated percentage of the available audience the plan may reach. */
	reach_percentage?: {
		point_estimate?: RedditAdsPointEstimate | null;
	} | null;
	/** The estimated number of impressions over the campaign duration. */
	impressions?: RedditAdsPlanningMetricPointEstimate | null;
	/** The estimated number of clicks over the campaign duration. */
	clicks?: RedditAdsPlanningMetricPointEstimate | null;
	/** The estimated number of video views over the campaign duration. */
	video_views?: RedditAdsPlanningMetricPointEstimate | null;
	/** The unique user reach. */
	reach?: RedditAdsPlanningMetricPointEstimate | null;
	/** The estimated average number of impressions per reached user per 7-day period over the campaign duration. This value can be less than `1.0` for long or low-delivery campaigns. */
	frequency?: {
		point_estimate?: RedditAdsPointEstimate3 | null;
	} | null;
	/** The estimated cost per 1,000 impressions (microcurrency). */
	cpm?: RedditAdsPlanningMetricPointEstimate | null;
	/** The estimated cost per click (microcurrency). */
	cpc?: RedditAdsPlanningMetricPointEstimate | null;
	/** The estimated cost per video view (microcurrency). */
	cpv?: RedditAdsPlanningMetricPointEstimate | null;
};

/** The point estimate value. */
export type RedditAdsPointEstimate = number;

/** The point estimate value. */
export type RedditAdsPointEstimate2 = number;

/** The point estimate value. */
export type RedditAdsPointEstimate3 = number;

export type RedditAdsPostCreativeAssetsImageCreativeAsset =
	RedditAdsPostCreativeAssetsMediaCreativeAsset & {
		/** The image's crop. */
		crop?: {
			/** The top-left corner of the crop. */
			top_left_coordinates?: {
				/** The x-coordinate of the top-left corner of the crop. */
				x?: number | null;
				/** The y-coordinate of the top-left corner of the crop. */
				y?: number | null;
			} | null;
			/** The crop dimensions. */
			dimensions?: {
				/** The crop's width. */
				width?: number | null;
				/** The crop's height. */
				height?: number | null;
			} | null;
			type?: RedditAdsComponentsEnumImageCropType | null;
		} | null;
		/** The asset name. */
		name?: string | null;
	};

export type RedditAdsPostCreativeAssetsMediaCreativeAsset = {
	media?: RedditAdsPostCreativeAssetsMediaCreativeAssetTypesMediaUrl | null;
};

export type RedditAdsPostCreativeAssetsMediaCreativeAssetTypesMediaUrl = {
	/** The media's URL. During creation, this will be used to download the media before being set to the Reddit-hosted media URL. */
	url?: string | null;
	/** The type of field to retrieve the media from. */
	type?: string | null;
};

export type RedditAdsPostCreativeAssetsVideoCreativeAsset =
	RedditAdsPostCreativeAssetsMediaCreativeAsset & {
		/** Whether to convert the video to a GIF. */
		gifify?: boolean | null;
		/** The asset name. */
		name?: string | null;
	};

export type RedditAdsPostCreativesCallToActionDestinationsUrl =
	RedditAdsPostCreativesDestinationsCallToActionProperty &
		RedditAdsPostCreativesDestinationsUrl;

export type RedditAdsPostCreativesCallToActionDestinationsUrlPromotedPost =
	RedditAdsPostCreativesDestinationsCallToActionProperty &
		RedditAdsPostCreativesDestinationsUrl;

/** A [carousel](https://business.reddithelp.com/s/article/carousel-ad-specifications) creative. */
export type RedditAdsPostCreativesCarouselCreative = {
	/** The creative type. */
	type?: string | null;
	/** The post's text content. Omit or set to `null` to create a post without a body. */
	body?: string | null;
	/** The format of `body`. For a non-null `body`, an omitted or `null` format defaults to `PLAIN_TEXT`. Responses use `PLAIN_TEXT` for the stored post body. */
	text_format?: RedditAdsComponentsEnumsTextFormat | null;
	/** Used as the post's content. */
	carousel?: Array<RedditAdsPostCreativesCarouselElementCreative> | null;
	thumbnail?:
		| (RedditAdsPostCreativeAssetsImageCreativeAsset &
				Record<string, RedditAdsJsonValue>)
		| null;
	/** The post's title. */
	headline?: string | null;
	/** The supplementary text for the post. Used commonly as disclaimer text. This is only available for select advertisers. [Reach out](https://www.business.reddit.com/speak-with-a-reddit-ads-expert) for more details. Tip: Limit to 100 characters for optimal display. */
	supplementary_text?: string | null;
};

/** A carousel creative element. */
export type RedditAdsPostCreativesCarouselElementCreative = {
	/** The image's caption. */
	caption?: string | null;
	destination?: RedditAdsPostCreativesCallToActionDestinationsUrl | null;
	image?: RedditAdsPostCreativeAssetsImageCreativeAsset | null;
};

export type RedditAdsPostCreativesCreative =
	| RedditAdsPostCreativesImageCreative
	| RedditAdsPostCreativesTextCreative
	| RedditAdsPostCreativesVideoCreative
	| RedditAdsPostCreativesCarouselCreative
	| RedditAdsPostCreativesPromotedPostCreative;

export type RedditAdsPostCreativesDestinationsCallToActionProperty = {
	call_to_action?: RedditAdsComponentsEnumsCallToAction | null;
};

export type RedditAdsPostCreativesDestinationsDestination =
	RedditAdsPostCreativesCallToActionDestinationsUrl;

/** A URL to navigate the user to. */
export type RedditAdsPostCreativesDestinationsUrl = {
	/** The URL to navigate users to on click. */
	url?: string | null;
	/** Shows instead of the destination URL. Must match the destination URL domain. */
	display_url?: string | null;
	/** The type of destination. */
	type?: string | null;
};

/** Details about enhancements associated with the creative. */
export type RedditAdsPostCreativesEnhancements = {
	user_generated_content?: RedditAdsPostCreativesEnhancementsUgc | null;
};

/** The [Redditor Highlights](https://business.reddithelp.com/s/article/redditor-highlights) enhancement setting for this creative. */
export type RedditAdsPostCreativesEnhancementsUgc = {
	/** Whether this ad may show user-generated content. */
	enroll_status?: string | null;
};

/** Use this object to associate a scheduled event with an image or video creative. */
export type RedditAdsPostCreativesEvent = {
	/** The event type. Use `REMINDER` for reminder ads. */
	type?: string | null;
	/** The scheduled start time for the event in UTC. */
	start_time?: string | null;
};

/** An [image](https://business.reddithelp.com/s/article/image-ad-specifications) creative. */
export type RedditAdsPostCreativesImageCreative = {
	/** The creative type. */
	type?: string | null;
	/** The post's text content. Omit or set to `null` to create a post without a body. */
	body?: string | null;
	/** The format of `body`. For a non-null `body`, an omitted or `null` format defaults to `PLAIN_TEXT`. Responses use `PLAIN_TEXT` for the stored post body. */
	text_format?: RedditAdsComponentsEnumsTextFormat | null;
	destination?: RedditAdsPostCreativesDestinationsDestination | null;
	thumbnail?:
		| (RedditAdsPostCreativeAssetsImageCreativeAsset &
				Record<string, RedditAdsJsonValue>)
		| null;
	/** The post's title. */
	headline?: string | null;
	image?: RedditAdsPostCreativeAssetsImageCreativeAsset | null;
	/** The supplementary text for the post. Used commonly as disclaimer text. This is only available for select advertisers. [Reach out](https://www.business.reddit.com/speak-with-a-reddit-ads-expert) for more details. Tip: Limit to 100 characters for optimal display. */
	supplementary_text?: string | null;
	event?: RedditAdsPostCreativesEvent | null;
	enhancements?: RedditAdsPostCreativesEnhancements | null;
};

/** A promoted community post creative. Enabling comments is unavailable for this creative type. Voting and comments are turned off only when the post is viewed through the ad. Promoting the post does not change voting or comments on the original organic post. Profile posts can't be promoted with… */
export type RedditAdsPostCreativesPromotedCommunityPost = {
	/** The creative type. */
	type?: string | null;
	/** The ID of the post to promote. Important: Only SFW posts in public communities can be promoted. */
	post_id?: string | null;
	destination?: RedditAdsPostCreativesCallToActionDestinationsUrlPromotedPost | null;
};

/** A promoted post creative. */
export type RedditAdsPostCreativesPromotedPostCreative = {
	/** The creative type. */
	type?: string | null;
	/** The headline of the post. This value won't be used for ads—they will use the original post's title instead. */
	headline?: string | null;
	/** The promoted post type. */
	post?: RedditAdsPostCreativesPromotedCommunityPost | null;
	/** The URL to the thumbnail image for the post. */
	thumbnail?: RedditAdsPostCreativeAssetsImageCreativeAsset | null;
	/** The supplementary text for the post. Used commonly as disclaimer text. This is only available for select advertisers. [Reach out](https://www.business.reddit.com/speak-with-a-reddit-ads-expert) for more details. Tip: Limit to 100 characters for optimal display. */
	supplementary_text?: string | null;
};

/** A [text](https://business.reddithelp.com/s/article/free-form-ad-specifications) creative. */
export type RedditAdsPostCreativesTextCreative = {
	/** The creative type. */
	type?: string | null;
	/** The text post's content. */
	body?: string | null;
	text_format?: RedditAdsComponentsEnumsTextFormat | null;
	thumbnail?:
		| (RedditAdsPostCreativeAssetsImageCreativeAsset &
				Record<string, RedditAdsJsonValue>)
		| null;
	/** The post's title. */
	headline?: string | null;
	/** The supplementary text for the post. Used commonly as disclaimer text. This is only available for select advertisers. [Reach out](https://www.business.reddit.com/speak-with-a-reddit-ads-expert) for more details. Tip: Limit to 100 characters for optimal display. */
	supplementary_text?: string | null;
	enhancements?: RedditAdsPostCreativesEnhancements | null;
};

/** A [video](https://business.reddithelp.com/s/article/video-ad-specifications) creative. */
export type RedditAdsPostCreativesVideoCreative = {
	/** The creative type. */
	type?: string | null;
	/** The post's text content. Omit or set to `null` to create a post without a body. */
	body?: string | null;
	/** The format of `body`. For a non-null `body`, an omitted or `null` format defaults to `PLAIN_TEXT`. Responses use `PLAIN_TEXT` for the stored post body. */
	text_format?: RedditAdsComponentsEnumsTextFormat | null;
	destination?: RedditAdsPostCreativesDestinationsDestination | null;
	video?: RedditAdsPostCreativeAssetsVideoCreativeAsset | null;
	/** The video post's [thumbnail](https://business.reddithelp.com/s/article/video-ad-specifications#thumbnail). */
	thumbnail?: RedditAdsPostCreativeAssetsImageCreativeAsset | null;
	/** The post's title. */
	headline?: string | null;
	/** The supplementary text for the post. Used commonly as disclaimer text. This is only available for select advertisers. [Reach out](https://www.business.reddit.com/speak-with-a-reddit-ads-expert) for more details. Tip: Limit to 100 characters for optimal display. */
	supplementary_text?: string | null;
	event?: RedditAdsPostCreativesEvent | null;
	enhancements?: RedditAdsPostCreativesEnhancements | null;
};

/** The primary contact member's ID. */
export type RedditAdsPrimaryContactMemberId = string;

/** A creative asset upload that is still processing media. */
export type RedditAdsProcessingCreativeAssetUpload = {
	/** The upload ID supplied when the upload was created. */
	id?: RedditAdsCreativeAssetUploadId | null;
	/** The upload processing status. */
	status?: string | null;
};

export type RedditAdsProduct = {
	/** The product ID. */
	id?: string | null;
	/** The product's title. */
	title?: string | null;
	/** The product's description. */
	description?: string | null;
	/** The product's price, including currency ([ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)). */
	price?: string | null;
	/** The product's URL. */
	link?: string | null;
	/** The product's image URL. */
	image_link?: string | null;
	/** The product's item group ID. */
	item_group_id?: string | null;
	/** The product's sale price, including currency ([ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)). */
	sale_price?: string | null;
	/** The date range when `sale_price` is effective ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). Provide 2 datetime values with time zone, separated by a forward slash (`/`). */
	sale_price_effective_date?: string | null;
	/** The merchant's product cost, including currency ([ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)). */
	cost_of_goods_sold?: string | null;
	/** The product's mobile product landing page URL. */
	mobile_link?: string | null;
	/** Map of platform to platform-specific URL. */
	platform_specific_link?: {
		/** The URL of the product for Android. */
		android?: string | null;
		/** The URL of the product for iOS. */
		ios?: string | null;
	} | null;
	/** The product's image URL. */
	lifestyle_image_link?: string | null;
	/** The product's additional image URLs. */
	additional_image_links?: Array<string> | null;
	/** The product's merchant-defined category. */
	product_type?: string | null;
	/** The product's details. */
	product_detail?: string | null;
	/** The product's highlight. */
	product_highlight?: string | null;
	/** The product's Google product category. [See the full list of categories](https://www.google.com/basepages/producttype/taxonomy-with-ids.en-US.txt). */
	google_product_category?: string | null;
	/** The manufacturer brand. */
	brand?: string | null;
	/** The product's Global Trade Item Number (GTIN). */
	gtin?: string | null;
	/** The product's Manufacturer Part Number (MPN). */
	mpn?: string | null;
	/** The product size. */
	size?: string | null;
	/** The size measurement system. */
	size_type?: string | null;
	/** The product's condition. */
	condition?: string | null;
	/** The product's color. */
	color?: string | null;
	/** The gender for which the product is intended. */
	gender?: string | null;
	/** The product's dominant material. */
	material?: string | null;
	/** The product's visible pattern. */
	pattern?: string | null;
	/** The target age group. */
	age_group?: string | null;
	/** Whether the product is intended for adults. */
	adult?: boolean | null;
	/** Whether the product is a part of a bundle. */
	is_bundle?: boolean | null;
	/** Custom text assigned to a product. Enables filtering and selection of products. */
	custom_label_0?: string | null;
	/** Custom text assigned to a product. Enables filtering and selection of products. */
	custom_label_1?: string | null;
	/** Custom text assigned to a product. Enables filtering and selection of products. */
	custom_label_2?: string | null;
	/** Custom text assigned to a product. Enables filtering and selection of products. */
	custom_label_3?: string | null;
	/** Custom text assigned to a product. Enables filtering and selection of products. */
	custom_label_4?: string | null;
	/** Custom integer assigned to a product. Enables filtering and selection of products. */
	custom_number_0?: number | null;
	/** Custom integer assigned to a product. Enables filtering and selection of products. */
	custom_number_1?: number | null;
	/** Custom integer assigned to a product. Enables filtering and selection of products. */
	custom_number_2?: number | null;
	/** Custom integer assigned to a product. Enables filtering and selection of products. */
	custom_number_3?: number | null;
	/** Custom integer assigned to a product. Enables filtering and selection of products. */
	custom_number_4?: number | null;
	/** The product's expiration date. */
	expiration_date?: string | null;
	/** The average customer review rating. */
	average_review_rating?: string | null;
	/** The number of customer reviews. */
	number_of_ratings?: number | null;
	availability?: RedditAdsComponentsEnumsProductAvailabilityStatus | null;
	reddit?: {
		/** The Reddit-assigned product ID. */
		id?: string | null;
		/** The product catalog ID. */
		catalog_id?: string | null;
		/** The product's Reddit-hosted image URL. */
		image_link?: string | null;
		/** The product's approval status. */
		approval_decision?: string | null;
		/** The product issues. */
		issues?: Array<RedditAdsProductIssue> | null;
	} | null;
	created_at?: RedditAdsCreatedAt | null;
	modified_at?: RedditAdsModifiedAt | null;
};

export type RedditAdsProductCatalog = {
	/** The product catalog ID. */
	id?: string | null;
	business_id?: (RedditAdsId & RedditAdsJsonValue) | null;
	/** The product catalog's name. */
	name?: string | null;
	/** The catalog's default currency. */
	default_currency?: string | null;
	/** The catalog's default language. */
	default_language?: string | null;
	/** The attached Reddit Pixel IDs. */
	event_sources?: Array<string> | null;
	/** The catalog data sources. */
	data_sources?: Array<string> | null;
	/** An overview of the catalog's product approvals. */
	summary?: {
		/** How many products are in the catalog. */
		products_count?: number | null;
		/** How many products were approved. */
		approved_products_count?: number | null;
		/** How many products were rejected. */
		rejected_products_count?: number | null;
		/** The number of products with at least 1 critical issue. Products with critical issues are not submitted for review. */
		invalid_products_count?: number | null;
	} | null;
	created_at?: RedditAdsCreatedAt | null;
	modified_at?: RedditAdsModifiedAt | null;
};

export type RedditAdsProductFeed = {
	/** The product feed ID. */
	id?: string | null;
	/** The product catalog ID. */
	catalog_id?: string | null;
	/** The feed name. */
	name?: string | null;
	/** The product feed's URL. */
	url?: string | null;
	/** The username needed to access the URL. */
	username?: string | null;
	/** The password needed to access the URL. */
	password?: string | null;
	/** The feed's update mode. */
	mode?: string | null;
	/** When to update the feed. */
	schedule?: {
		/** Whether the schedule is paused. */
		is_paused?: boolean | null;
		/** The interval at which the product feed gets fetched. */
		interval?: string | null;
		/** The number of intervals between each import, which defaults to `1`. For example, if `interval_count` is `2` and `interval` is `DAILY`, the feed will be imported every 2 days at the specified time. */
		interval_count?: number | null;
		/** The day of month to fetch feed for monthly schedules. */
		day_of_month?: number | null;
		/** The day of week to fetch feed for weekly schedules. */
		day_of_week?: string | null;
		/** The hour of the day to fetch the product feed. */
		hour?: number | null;
		/** The minute of the hour to fetch the product feed. */
		minute?: number | null;
		timezone?: RedditAdsComponentsEnumsTimeZones | null;
		/** When the feed will be imported next ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
		next_import_at?: string | null;
	} | null;
	created_at?: RedditAdsCreatedAt | null;
	modified_at?: RedditAdsModifiedAt | null;
};

export type RedditAdsProductIssue = {
	/** The product field where the issue occurred. */
	field?: string | null;
	/** The issue severity. */
	severity?: string | null;
	/** The issue code. */
	code?: RedditAdsComponentsEnumsCatalogProductIssueCode | null;
	/** The human-readable message describing this issue. */
	message?: string | null;
};

export type RedditAdsProductSet = {
	/** The product set ID. */
	id?: string | null;
	/** The product catalog ID. */
	catalog_id?: string | null;
	/** The product set's name. */
	name?: string | null;
	/** The filter rule that defines the set of products in the catalog. [Learn about filter rules](https://ads-api.reddit.com/docs/v3/filter-products). */
	filter?: string | null;
	/** How many products are in the set and any issues affecting them. */
	summary?: {
		/** How many products are in the product set. */
		products_count?: number | null;
		/** How many products are approved. */
		approved_products_count?: number | null;
		/** How many products are rejected. */
		rejected_products_count?: number | null;
		/** A map of issues categorized by severity. */
		issues?: {
			/** Critical issues and how many products are affected. */
			critical?: Record<string, number> | null;
			/** Warning issues and how many products are affected. */
			warning?: Record<string, number> | null;
		} | null;
		/** The number of products with at least 1 critical issue. Products with critical issues are not submitted for review. */
		invalid_products_count?: number | null;
	} | null;
	created_at?: RedditAdsCreatedAt | null;
	modified_at?: RedditAdsModifiedAt | null;
};

/** The ad group's product set. Required for all [`CATALOG_SALES` ads](https://business.reddithelp.com/s/article/catalogs). Used to select products for dynamic product ads, or link an ad group to a specific catalog for static ads. Tip: Use `productCatalogs.list` and then `productSets.list` to… */
export type RedditAdsProductSetId = string | null;

export type RedditAdsProfile = {
	/** The ID of the business associated with this profile. */
	business_id?: string | null;
	/** The profile ID. */
	id?: string | null;
	modified_at?: RedditAdsModifiedAt | null;
	/** The profile's Reddit username. */
	name?: string | null;
	/** The profile's Reddit user ID. */
	reddit_user_id?: string | null;
};

export type RedditAdsQueryParameter = {
	/** The query parameter name. */
	name?: string | null;
	/** The query's value, which supports [macros](https://business.reddithelp.com/s/article/Set-up-third-party-measurement#2-select-your-macros). */
	value?: string | null;
};

/** The member's Reddit user ID. */
export type RedditAdsRedditUserId = string;

/** The member's username. */
export type RedditAdsRedditUsername = string;

export type RedditAdsReport = {
	/** The report result. */
	metrics?: Array<RedditAdsReportMetric> | null;
	/** When these metrics were last updated in Coordinated Universal Time ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). [Add adaptive time zone parameters](https://ads-api.reddit.com/docs/v3/add-adaptive-time-zone-parameters) to convert to your time zone. */
	metrics_updated_at?: string | null;
};

export type RedditAdsReportMetric = {
	ad_id?: RedditAdsId7 | null;
	ad_group_id?: RedditAdsId3 | null;
	/** The app install add payment info count. */
	app_install_add_payment_info_count?: number | null;
	/** The app install add payment info conversion rate. */
	app_install_add_payment_info_cvr?: number | null;
	/** The app install add payment info effective cost per action. */
	app_install_add_payment_info_ecpa?: number | null;
	/** The app install add to cart count. */
	app_install_add_to_cart_count?: number | null;
	/** The app install add to cart conversion rate. */
	app_install_add_to_cart_cvr?: number | null;
	/** The app install add to cart effective cost per action. */
	app_install_add_to_cart_ecpa?: number | null;
	/** The app install app launch count. */
	app_install_app_launch_count?: number | null;
	/** The app install app launch conversion rate. */
	app_install_app_launch_cvr?: number | null;
	/** The app install app launch effective cost per action. */
	app_install_app_launch_ecpa?: number | null;
	/** The app install completed tutorial count. */
	app_install_completed_tutorial_count?: number | null;
	/** The app install completed tutorial conversion rate. */
	app_install_completed_tutorial_cvr?: number | null;
	/** The app install completed tutorial effective cost per action. */
	app_install_completed_tutorial_ecpa?: number | null;
	/** The app install install count. */
	app_install_install_count?: number | null;
	/** The app install install conversion rate. */
	app_install_install_cvr?: number | null;
	/** The app install install effective cost per action. */
	app_install_install_ecpa?: number | null;
	/** The app install level achieved count. */
	app_install_level_achieved_count?: number | null;
	/** The app install level achieved conversion rate. */
	app_install_level_achieved_cvr?: number | null;
	/** The app install level achieved effective cost per action. */
	app_install_level_achieved_ecpa?: number | null;
	/** The app install MMP add payment info count. */
	app_install_mmp_add_payment_info_count?: number | null;
	/** The app install MMP add payment info conversion rate. */
	app_install_mmp_add_payment_info_cvr?: number | null;
	/** The app install MMP add payment info effective cost per action. */
	app_install_mmp_add_payment_info_ecpa?: number | null;
	/** The app install MMP add to cart count. */
	app_install_mmp_add_to_cart_count?: number | null;
	/** The app install MMP add to cart conversion rate. */
	app_install_mmp_add_to_cart_cvr?: number | null;
	/** The app install MMP add to cart effective cost per action. */
	app_install_mmp_add_to_cart_ecpa?: number | null;
	/** The app install MMP launch count. */
	app_install_mmp_app_launch_count?: number | null;
	/** The app install MMP launch conversion rate. */
	app_install_mmp_app_launch_cvr?: number | null;
	/** The app install MMP launch effective cost per action. */
	app_install_mmp_app_launch_ecpa?: number | null;
	/** The app install MMP completed tutorial count. */
	app_install_mmp_completed_tutorial_count?: number | null;
	/** The app install MMP completed tutorial conversion rate. */
	app_install_mmp_completed_tutorial_cvr?: number | null;
	/** The app install MMP completed tutorial effective cost per action. */
	app_install_mmp_completed_tutorial_ecpa?: number | null;
	/** The app install MMP install count. */
	app_install_mmp_install_count?: number | null;
	/** The app install MMP install conversion rate. */
	app_install_mmp_install_cvr?: number | null;
	/** The app install MMP install effective cost per action. */
	app_install_mmp_install_ecpa?: number | null;
	/** The app install MMP level achieved count. */
	app_install_mmp_level_achieved_count?: number | null;
	/** The app install MMP level achieved conversion rate. */
	app_install_mmp_level_achieved_cvr?: number | null;
	/** The app install MMP level achieved effective cost per action. */
	app_install_mmp_level_achieved_ecpa?: number | null;
	/** The app install MMP purchase count. */
	app_install_mmp_purchase_count?: number | null;
	/** The app install MMP purchase conversion rate. */
	app_install_mmp_purchase_cvr?: number | null;
	/** The app install MMP purchase effective cost per action. */
	app_install_mmp_purchase_ecpa?: number | null;
	/** The app install MMP reinstall count. */
	app_install_mmp_reinstall_count?: number | null;
	/** The app install MMP reinstall conversion rate. */
	app_install_mmp_reinstall_cvr?: number | null;
	/** The app install MMP reinstall effective cost per action. */
	app_install_mmp_reinstall_ecpa?: number | null;
	/** The app install MMP return on ad spend. */
	app_install_mmp_roas?: number | null;
	/** The app install MMP revenue. */
	app_install_mmp_revenue?: number | null;
	/** The app install MMP search count. */
	app_install_mmp_search_count?: number | null;
	/** The app install MMP search conversion rate. */
	app_install_mmp_search_cvr?: number | null;
	/** The app install MMP search effective cost per action. */
	app_install_mmp_search_ecpa?: number | null;
	/** The app install MMP sign up count. */
	app_install_mmp_sign_up_count?: number | null;
	/** The app install MMP sign up conversion rate. */
	app_install_mmp_sign_up_cvr?: number | null;
	/** The app install MMP sign up effective cost per action. */
	app_install_mmp_sign_up_ecpa?: number | null;
	/** The app install MMP spend credits conversion rate. */
	app_install_mmp_spend_credits_cvr?: number | null;
	/** The app install MMP spend credits effective cost per action. */
	app_install_mmp_spend_credits_ecpa?: number | null;
	/** The app install MMP spend credits count. */
	app_install_mmp_spend_credits_count?: number | null;
	/** The app install MMP total install count. */
	app_install_mmp_total_install_count?: number | null;
	/** The app install MMP total install conversion rate. */
	app_install_mmp_total_install_cvr?: number | null;
	/** The app install MMP total install effective cost per action. */
	app_install_mmp_total_install_ecpa?: number | null;
	/** The app install MMP view content count. */
	app_install_mmp_view_content_count?: number | null;
	/** The app install MMP view content conversion rate. */
	app_install_mmp_view_content_cvr?: number | null;
	/** The app install MMP view content effective cost per action. */
	app_install_mmp_view_content_ecpa?: number | null;
	/** The app install purchase count. */
	app_install_purchase_count?: number | null;
	/** The app install purchase conversion rate. */
	app_install_purchase_cvr?: number | null;
	/** The app install purchase effective cost per action. */
	app_install_purchase_ecpa?: number | null;
	/** The app install revenue. */
	app_install_revenue?: number | null;
	/** The app install return on ad spend. */
	app_install_roas_double?: number | null;
	/** The app install search count. */
	app_install_search_count?: number | null;
	/** The app install search conversion rate. */
	app_install_search_cvr?: number | null;
	/** The app install search effective cost per action. */
	app_install_search_ecpa?: number | null;
	/** The app install sign up count. */
	app_install_sign_up_count?: number | null;
	/** The app install sign up conversion rate. */
	app_install_sign_up_cvr?: number | null;
	/** The app install sign up effective cost per action. */
	app_install_sign_up_ecpa?: number | null;
	/** The app install Reddit ad click count. */
	app_install_reddit_ad_click_count?: number | null;
	/** The app install Reddit ad click conversion rate. */
	app_install_reddit_ad_click_cvr?: number | null;
	/** The app install Reddit ad click effective cost per action. */
	app_install_reddit_ad_click_ecpa?: number | null;
	/** The app install Reddit ad view count. */
	app_install_reddit_ad_view_count?: number | null;
	/** The app install Reddit ad view conversion rate. */
	app_install_reddit_ad_view_cvr?: number | null;
	/** The app install Reddit ad view effective cost per action. */
	app_install_reddit_ad_view_ecpa?: number | null;
	/** The app install Reddit add payment info count. */
	app_install_reddit_add_payment_info_count?: number | null;
	/** The app install Reddit add payment info conversion rate. */
	app_install_reddit_add_payment_info_cvr?: number | null;
	/** The app install Reddit add payment info effective cost per action. */
	app_install_reddit_add_payment_info_ecpa?: number | null;
	/** The app install Reddit add to cart count. */
	app_install_reddit_add_to_cart_count?: number | null;
	/** The app install Reddit add to cart conversion rate. */
	app_install_reddit_add_to_cart_cvr?: number | null;
	/** The app install Reddit add to cart effective cost per action. */
	app_install_reddit_add_to_cart_ecpa?: number | null;
	/** The app install Reddit add to wishlist count. */
	app_install_reddit_add_to_wishlist_count?: number | null;
	/** The app install Reddit add to wishlist conversion rate. */
	app_install_reddit_add_to_wishlist_cvr?: number | null;
	/** The app install Reddit add to wishlist effective cost per action. */
	app_install_reddit_add_to_wishlist_ecpa?: number | null;
	/** The app install Reddit app launch count. */
	app_install_reddit_app_launch_count?: number | null;
	/** The app install Reddit app launch conversion rate. */
	app_install_reddit_app_launch_cvr?: number | null;
	/** The app install Reddit app launch effective cost per action. */
	app_install_reddit_app_launch_ecpa?: number | null;
	/** The app install Reddit checkout count. */
	app_install_reddit_checkout_count?: number | null;
	/** The app install Reddit checkout conversion rate. */
	app_install_reddit_checkout_cvr?: number | null;
	/** The app install Reddit checkout effective cost per action. */
	app_install_reddit_checkout_ecpa?: number | null;
	/** The app install Reddit completed tutorial count. */
	app_install_reddit_completed_tutorial_count?: number | null;
	/** The app install Reddit completed tutorial conversion rate. */
	app_install_reddit_completed_tutorial_cvr?: number | null;
	/** The app install Reddit completed tutorial effective cost per action. */
	app_install_reddit_completed_tutorial_ecpa?: number | null;
	/** The app install Reddit first time purchase count. */
	app_install_reddit_first_time_purchase_count?: number | null;
	/** The app install Reddit first time purchase conversion rate. */
	app_install_reddit_first_time_purchase_cvr?: number | null;
	/** The app install Reddit first time purchase effective cost per action. */
	app_install_reddit_first_time_purchase_ecpa?: number | null;
	/** The app install Reddit install count. */
	app_install_reddit_install_count?: number | null;
	/** The app install Reddit install conversion rate. */
	app_install_reddit_install_cvr?: number | null;
	/** The app install Reddit install effective cost per action. */
	app_install_reddit_install_ecpa?: number | null;
	/** The app install Reddit level achieved count. */
	app_install_reddit_level_achieved_count?: number | null;
	/** The app install Reddit level achieved conversion rate. */
	app_install_reddit_level_achieved_cvr?: number | null;
	/** The app install Reddit level achieved effective cost per action. */
	app_install_reddit_level_achieved_ecpa?: number | null;
	/** The app install Reddit login count. */
	app_install_reddit_login_count?: number | null;
	/** The app install Reddit login conversion rate. */
	app_install_reddit_login_cvr?: number | null;
	/** The app install Reddit login effective cost per action. */
	app_install_reddit_login_ecpa?: number | null;
	/** The app install Reddit onboard completed count. */
	app_install_reddit_onboard_completed_count?: number | null;
	/** The app install Reddit onboard completed conversion rate. */
	app_install_reddit_onboard_completed_cvr?: number | null;
	/** The app install Reddit onboard completed effective cost per action. */
	app_install_reddit_onboard_completed_ecpa?: number | null;
	/** The app install Reddit onboard started count. */
	app_install_reddit_onboard_started_count?: number | null;
	/** The app install Reddit onboard started conversion rate. */
	app_install_reddit_onboard_started_cvr?: number | null;
	/** The app install Reddit onboard started effective cost per action. */
	app_install_reddit_onboard_started_ecpa?: number | null;
	/** The app install Reddit purchase count. */
	app_install_reddit_purchase_count?: number | null;
	/** The app install Reddit purchase conversion rate. */
	app_install_reddit_purchase_cvr?: number | null;
	/** The app install Reddit purchase effective cost per action. */
	app_install_reddit_purchase_ecpa?: number | null;
	/** The app install Reddit rate count. */
	app_install_reddit_rate_count?: number | null;
	/** The app install Reddit rate conversion rate. */
	app_install_reddit_rate_cvr?: number | null;
	/** The app install Reddit rate effective cost per action. */
	app_install_reddit_rate_ecpa?: number | null;
	/** The app install Reddit reinstall count. */
	app_install_reddit_reinstall_count?: number | null;
	/** The app install Reddit reinstall conversion rate. */
	app_install_reddit_reinstall_cvr?: number | null;
	/** The app install Reddit reinstall effective cost per action. */
	app_install_reddit_reinstall_ecpa?: number | null;
	/** The app install Reddit revenue. */
	app_install_reddit_revenue?: number | null;
	/** The app install Reddit return on ad spend. */
	app_install_reddit_roas?: number | null;
	/** The app install Reddit search count. */
	app_install_reddit_search_count?: number | null;
	/** The app install Reddit search conversion rate. */
	app_install_reddit_search_cvr?: number | null;
	/** The app install Reddit search effective cost per action. */
	app_install_reddit_search_ecpa?: number | null;
	/** The app install Reddit sign up count. */
	app_install_reddit_sign_up_count?: number | null;
	/** The app install Reddit sign up conversion rate. */
	app_install_reddit_sign_up_cvr?: number | null;
	/** The app install Reddit sign up effective cost per action. */
	app_install_reddit_sign_up_ecpa?: number | null;
	/** The app install Reddit spend credits count. */
	app_install_reddit_spend_credits_count?: number | null;
	/** The app install Reddit spend credits conversion rate. */
	app_install_reddit_spend_credits_cvr?: number | null;
	/** The app install Reddit spend credits effective cost per action. */
	app_install_reddit_spend_credits_ecpa?: number | null;
	/** The app install Reddit start trial count. */
	app_install_reddit_start_trial_count?: number | null;
	/** The app install Reddit start trial conversion rate. */
	app_install_reddit_start_trial_cvr?: number | null;
	/** The app install Reddit start trial effective cost per action. */
	app_install_reddit_start_trial_ecpa?: number | null;
	/** The app install Reddit subscribe count. */
	app_install_reddit_subscribe_count?: number | null;
	/** The app install Reddit subscribe conversion rate. */
	app_install_reddit_subscribe_cvr?: number | null;
	/** The app install Reddit subscribe effective cost per action. */
	app_install_reddit_subscribe_ecpa?: number | null;
	/** The app install Reddit total conversions. */
	app_install_reddit_total_conversions?: number | null;
	/** The app install Reddit total install count. */
	app_install_reddit_total_install_count?: number | null;
	/** The app install Reddit total install conversion rate. */
	app_install_reddit_total_install_cvr?: number | null;
	/** The app install Reddit total install effective cost per action. */
	app_install_reddit_total_install_ecpa?: number | null;
	/** The app install Reddit achievement unlocked count. */
	app_install_reddit_unlock_achievement_count?: number | null;
	/** The app install Reddit achievement unlocked conversion rate. */
	app_install_reddit_unlock_achievement_cvr?: number | null;
	/** The app install Reddit achievement unlocked effective cost per action. */
	app_install_reddit_unlock_achievement_ecpa?: number | null;
	/** The app install Reddit view content count. */
	app_install_reddit_view_content_count?: number | null;
	/** The app install Reddit view content conversion rate. */
	app_install_reddit_view_content_cvr?: number | null;
	/** The app install Reddit view content effective cost per action. */
	app_install_reddit_view_content_ecpa?: number | null;
	/** The app install SKAN install count. */
	app_install_skan_install_count?: number | null;
	/** The app install SKAN install conversion rate. */
	app_install_skan_install_cvr?: number | null;
	/** The app install SKAN install effective cost per action. */
	app_install_skan_install_ecpa?: number | null;
	/** The app install SKAN reinstall count. */
	app_install_skan_reinstall_count?: number | null;
	/** The app install SKAN reinstall conversion rate. */
	app_install_skan_reinstall_cvr?: number | null;
	/** The app install SKAN reinstall effective cost per action. */
	app_install_skan_reinstall_ecpa?: number | null;
	/** The app install SKAN total install count. */
	app_install_skan_total_install_count?: number | null;
	/** The app install SKAN total install conversion rate. */
	app_install_skan_total_install_cvr?: number | null;
	/** The app install SKAN total install effective cost per action. */
	app_install_skan_total_install_ecpa?: number | null;
	/** The app install spend credits count. */
	app_install_spend_credits_count?: number | null;
	/** The app install spend credits conversion rate. */
	app_install_spend_credits_cvr?: number | null;
	/** The app install spend credits effective cost per action. */
	app_install_spend_credits_ecpa?: number | null;
	/** The app install total conversions. */
	app_install_total_conversions?: number | null;
	/** The app install view content count. */
	app_install_view_content_count?: number | null;
	/** The app install view content conversion rate. */
	app_install_view_content_cvr?: number | null;
	/** The app install view content effective cost per action. */
	app_install_view_content_ecpa?: number | null;
	/** The date for this metric. */
	date?: string | null;
	/** The targeted Designated Market Area (DMA). */
	dma?: string | null;
	campaign_id?: RedditAdsId8 | null;
	campaign_objective?: RedditAdsObjective | null;
	/** The number of clicks detected for this report period. */
	clicks?: number | null;
	/** The ad's number of comment downvotes. */
	comment_downvotes?: number | null;
	/** The ad's number of page views. */
	comment_page_views?: number | null;
	/** The ad's number of comment submissions. */
	comment_submissions?: number | null;
	/** The ad's number of comment upvotes. */
	comment_upvotes?: number | null;
	/** The targeted community ("subreddit"). */
	community?: string | null;
	/** The average value of the shopping cart. */
	conversion_add_to_cart_avg_value?: number | null;
	/** The click-through conversions count. */
	conversion_add_to_cart_clicks?: number | null;
	/** The cost per add to cart conversion. */
	conversion_add_to_cart_ecpa?: number | null;
	/** The total size of the shopping cart. */
	conversion_add_to_cart_total_items?: number | null;
	/** The total value of the shopping cart. */
	conversion_add_to_cart_total_value?: number | null;
	/** The view-through conversions count. */
	conversion_add_to_cart_views?: number | null;
	/** The average value of the wish list. */
	conversion_add_to_wishlist_avg_value?: number | null;
	/** The click-through conversions count. */
	conversion_add_to_wishlist_clicks?: number | null;
	/** The cost per add to wishlist conversion. */
	conversion_add_to_wishlist_ecpa?: number | null;
	/** The total size of the wish list. */
	conversion_add_to_wishlist_total_items?: number | null;
	/** The total value of the wish list. */
	conversion_add_to_wishlist_total_value?: number | null;
	/** The view-through conversions count. */
	conversion_add_to_wishlist_views?: number | null;
	/** The average value of a lead. */
	conversion_lead_avg_value?: number | null;
	/** The click-through conversions count. */
	conversion_lead_clicks?: number | null;
	/** The cost per lead conversion. */
	conversion_lead_ecpa?: number | null;
	/** The total value of leads. */
	conversion_lead_total_value?: number | null;
	/** The view-through conversions count. */
	conversion_lead_views?: number | null;
	/** The click-through conversions count. */
	conversion_page_visit_clicks?: number | null;
	/** The cost per page visit conversion. */
	conversion_page_visit_ecpa?: number | null;
	/** The view-through conversions count. */
	conversion_page_visit_views?: number | null;
	/** The average value of a purchase. */
	conversion_purchase_avg_value?: number | null;
	/** The click-through conversions count. */
	conversion_purchase_clicks?: number | null;
	/** The cost per purchase conversion. */
	conversion_purchase_ecpa?: number | null;
	/** The total size of the purchase. */
	conversion_purchase_total_items?: number | null;
	/** The total value of the purchase. */
	conversion_purchase_total_value?: number | null;
	/** The view-through conversions count. */
	conversion_purchase_views?: number | null;
	/** The return on ad spend for purchases in this period. */
	conversion_roas?: number | null;
	/** The click-through conversions count. */
	conversion_search_clicks?: number | null;
	/** The cost per search conversion. */
	conversion_search_ecpa?: number | null;
	/** The view-through conversions count. */
	conversion_search_views?: number | null;
	/** The click-through conversions count. */
	conversion_sign_up_clicks?: number | null;
	/** The cost per sign up conversion. */
	conversion_sign_up_ecpa?: number | null;
	/** The view-through conversions count. */
	conversion_sign_up_views?: number | null;
	/** The average value of a signup. */
	conversion_signup_avg_value?: number | null;
	/** The average value of signup from app sources. */
	conversion_signup_avg_value_app?: number | null;
	/** The average value of signup from offline sources. */
	conversion_signup_avg_value_offline?: number | null;
	/** The average value of signup from other sources. */
	conversion_signup_avg_value_other?: number | null;
	/** The total value of signups. */
	conversion_signup_total_value?: number | null;
	/** The total value of signups from app sources. */
	conversion_signup_total_value_app?: number | null;
	/** The total value of signups from offline sources. */
	conversion_signup_total_value_offline?: number | null;
	/** The total value of signups from other sources. */
	conversion_signup_total_value_other?: number | null;
	/** The click-through conversions count. */
	conversion_view_content_clicks?: number | null;
	/** The cost per view content conversion. */
	conversion_view_content_ecpa?: number | null;
	/** The view-through conversions count. */
	conversion_view_content_views?: number | null;
	/** The targeted country. */
	country?: string | null;
	/** The cost-per-click for this period. */
	cpc?: number | null;
	/** The cost-per-view for this period. */
	cpv?: number | null;
	/** The click-through rate for this period. */
	ctr?: number | null;
	/** The custom columns and their values for this period. */
	custom_columns?: Record<string, RedditAdsJsonValue> | null;
	/** The ad's number of downvotes. */
	downvotes?: number | null;
	/** The effective cost per mille for this period. */
	ecpm?: number | null;
	/** The number of engaged clicks, such as RSVPs. */
	engaged_click?: number | null;
	/** The hour for this metric ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
	hour?: string | null;
	/** The impressions served for this report period. */
	impressions?: number | null;
	/** The targeted user interests. */
	interest?: string | null;
	/** The pacing for this period. */
	pacing?: number | null;
	post_id?: RedditAdsId9 | null;
	product_id?: RedditAdsId10 | null;
	profile_id?: RedditAdsId11 | null;
	/** The region (US state or UK country) targeted. */
	region?: string | null;
	/** The amount spent during this report period (microcurrency). */
	spend?: number | null;
	/** The ad's number of upvotes. */
	upvotes?: number | null;
	/** The percentage of the video that was played. */
	video_completion_rate?: number | null;
	/** The number of video fully-viewable impressions for the ad. */
	video_fully_viewable_impressions?: number | null;
	/** The number of times the video was played while expanded. */
	video_plays_expanded?: number | null;
	/** The number of times the video was played with sound. */
	video_plays_with_sound?: number | null;
	/** The number of times the ad was served and the video began playing. */
	video_started?: number | null;
	/** The percentage of the video that was played. */
	video_view_rate?: number | null;
	/** The number of video viewable impressions for the ad. */
	video_viewable_impressions?: number | null;
	/** The number of viewable video impressions where at least 6 seconds of the video was watched. */
	video_viewable_watched_6_seconds?: number | null;
	/** The number of viewable video impressions where at least 15 seconds of the video was watched. */
	video_viewable_watched_15_seconds?: number | null;
	/** The number of times the ad was served and at least 10 seconds of the video was played. */
	video_watched_10_seconds?: number | null;
	/** The number of times the ad was served and a user watched the entire video. */
	video_watched_100_percent?: number | null;
	/** The number of times the ad was served and at least 25% of the video was played. */
	video_watched_25_percent?: number | null;
	/** The number of times the ad was served and at least 3 seconds of the video was played. */
	video_watched_3_seconds?: number | null;
	/** The number of times the ad was served and at least 5 seconds of the video was played. */
	video_watched_5_seconds?: number | null;
	/** The number of times the ad was served and at least 50% of the video was played. */
	video_watched_50_percent?: number | null;
	/** The number of times the ad was served and at least 75% of the video was played. */
	video_watched_75_percent?: number | null;
	/** The number of times the ad was served and at least 95% of the video was played. */
	video_watched_95_percent?: number | null;
	/** The number of viewable impressions for this period. */
	viewable_impressions?: number | null;
	/** Name-keyed (a.k.a. "multi-pixel") conversion custom event results, returned as an object keyed by custom event name when custom events are requested via `conversion_custom_events` on the report request. Use this structure going forward. Legacy slot-based custom event metrics… */
	conversion_custom_events?: Record<
		string,
		RedditAdsConversionCustomEventResult
	> | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_1_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_1_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_1_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_1_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_1_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_1_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_1_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_2_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_2_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_2_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_2_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_2_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_2_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_2_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_3_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_3_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_3_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_3_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_3_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_3_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_3_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_4_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_4_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_4_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_4_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_4_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_4_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_4_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_5_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_5_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_5_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_5_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_5_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_5_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_5_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_6_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_6_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_6_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_6_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_6_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_6_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_6_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_7_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_7_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_7_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_7_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_7_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_7_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_7_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_8_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_8_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_8_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_8_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_8_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_8_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_8_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_9_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_9_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_9_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_9_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_9_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_9_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_9_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_10_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_10_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_10_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_10_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_10_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_10_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_10_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_11_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_11_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_11_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_11_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_11_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_11_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_11_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_12_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_12_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_12_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_12_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_12_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_12_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_12_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_13_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_13_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_13_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_13_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_13_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_13_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_13_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_14_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_14_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_14_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_14_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_14_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_14_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_14_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_15_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_15_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_15_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_15_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_15_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_15_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_15_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_16_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_16_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_16_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_16_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_16_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_16_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_16_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_17_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_17_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_17_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_17_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_17_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_17_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_17_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_18_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_18_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_18_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_18_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_18_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_18_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_18_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_19_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_19_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_19_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_19_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_19_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_19_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_19_roas?: number | null;
	/** The number of viewable impressions for this custom event. */
	conversion_custom_event_20_views?: number | null;
	/** The number of clicks detected for this custom event. */
	conversion_custom_event_20_clicks?: number | null;
	/** The effective cost per action for this custom event. */
	conversion_custom_event_20_ecpa?: number | null;
	/** The total value of the custom event. */
	conversion_custom_event_20_total_value?: number | null;
	/** The total items in this custom event. */
	conversion_custom_event_20_total_items?: number | null;
	/** The average value of an item for this custom event. */
	conversion_custom_event_20_avg_value?: number | null;
	/** The return on ad spend for purchases for this custom event. */
	conversion_custom_event_20_roas?: number | null;
	/** The user's gender. */
	gender?: string | null;
	/** The user's age range. */
	age?: string | null;
	/** The key conversion effective cost per action. */
	key_conversion_ecpa?: number | null;
	/** The key conversion total count. */
	key_conversion_total_count?: number | null;
	/** The key conversion clicks. */
	key_conversion_clicks?: number | null;
	/** The key conversion views. */
	key_conversion_views?: number | null;
	/** The key conversion rate. */
	key_conversion_rate?: number | null;
	/** The number of unique users who saw the ad. */
	reach?: number | null;
	/** The average number of times each user saw the ad. */
	frequency?: number | null;
	placement?: RedditAdsComponentsEnumsPlacements | null;
	/** The number of total mobile conversions. */
	app_install_mmp_total_conversions?: number | null;
	/** The app install SKAN sign up count. */
	app_install_skan_sign_up_count?: number | null;
	/** The app install SKAN sign up effective cost per action. */
	app_install_skan_sign_up_ecpa?: number | null;
	/** The app install SKAN sign up conversion rate. */
	app_install_skan_sign_up_cvr?: number | null;
	/** The app install SKAN app launch count. */
	app_install_skan_app_launch_count?: number | null;
	/** The app install SKAN app launch effective cost per action. */
	app_install_skan_app_launch_ecpa?: number | null;
	/** The app install SKAN app launch conversion rate. */
	app_install_skan_app_launch_cvr?: number | null;
	/** The app install SKAN search count. */
	app_install_skan_search_count?: number | null;
	/** The app install SKAN search effective cost per action. */
	app_install_skan_search_ecpa?: number | null;
	/** The app install SKAN search conversion rate. */
	app_install_skan_search_cvr?: number | null;
	/** The app install SKAN view content count. */
	app_install_skan_view_content_count?: number | null;
	/** The app install SKAN view content effective cost per action. */
	app_install_skan_view_content_ecpa?: number | null;
	/** The app install SKAN view content conversion rate. */
	app_install_skan_view_content_cvr?: number | null;
	/** The app install SKAN add payment info count. */
	app_install_skan_add_payment_info_count?: number | null;
	/** The app install SKAN add payment info effective cost per action. */
	app_install_skan_add_payment_info_ecpa?: number | null;
	/** The app install SKAN add payment info conversion rate. */
	app_install_skan_add_payment_info_cvr?: number | null;
	/** The app install SKAN add to cart count. */
	app_install_skan_add_to_cart_count?: number | null;
	/** The app install SKAN add to cart effective cost per action. */
	app_install_skan_add_to_cart_ecpa?: number | null;
	/** The app install SKAN add to cart conversion rate. */
	app_install_skan_add_to_cart_cvr?: number | null;
	/** The app install SKAN purchase count. */
	app_install_skan_purchase_count?: number | null;
	/** The app install SKAN purchase effective cost per action. */
	app_install_skan_purchase_ecpa?: number | null;
	/** The app install SKAN purchase conversion rate. */
	app_install_skan_purchase_cvr?: number | null;
	/** The app install SKAN completed tutorial count. */
	app_install_skan_completed_tutorial_count?: number | null;
	/** The app install SKAN completed tutorial effective cost per action. */
	app_install_skan_completed_tutorial_ecpa?: number | null;
	/** The app install SKAN completed tutorial conversion rate. */
	app_install_skan_completed_tutorial_cvr?: number | null;
	/** The app install SKAN level achieved count. */
	app_install_skan_level_achieved_count?: number | null;
	/** The app install SKAN level achieved effective cost per action. */
	app_install_skan_level_achieved_ecpa?: number | null;
	/** The app install SKAN level achieved conversion rate. */
	app_install_skan_level_achieved_cvr?: number | null;
	/** The app install SKAN spend credits count. */
	app_install_skan_spend_credits_count?: number | null;
	/** The app install SKAN spend credits effective cost per action. */
	app_install_skan_spend_credits_ecpa?: number | null;
	/** The app install SKAN spend credits conversion rate. */
	app_install_skan_spend_credits_cvr?: number | null;
	/** The app install SKAN revenue. */
	app_install_skan_revenue?: number | null;
	/** The app install SKAN return on ad spend. */
	app_install_skan_roas?: number | null;
	/** The app install SKAN total conversions. */
	app_install_skan_total_conversions?: number | null;
	/** The Reddit lead count. */
	reddit_leads?: number | null;
	/** The app install mobile ad click count. */
	app_install_mmp_ad_click_count?: number | null;
	/** The app install mobile ad click effective cost per action. */
	app_install_mmp_ad_click_ecpa?: number | null;
	/** The app install mobile ad click conversion rate. */
	app_install_mmp_ad_click_cvr?: number | null;
	/** The app install mobile ad view count. */
	app_install_mmp_ad_view_count?: number | null;
	/** The app install mobile ad view effective cost per action. */
	app_install_mmp_ad_view_ecpa?: number | null;
	/** The app install mobile ad view conversion rate. */
	app_install_mmp_ad_view_cvr?: number | null;
	/** The app install mobile add to wishlist count. */
	app_install_mmp_add_to_wishlist_count?: number | null;
	/** The app install mobile add to wishlist effective cost per action. */
	app_install_mmp_add_to_wishlist_ecpa?: number | null;
	/** The app install mobile add to wishlist conversion rate. */
	app_install_mmp_add_to_wishlist_cvr?: number | null;
	/** The app install mobile achievement unlocked count. */
	app_install_mmp_unlock_achievement_count?: number | null;
	/** The app install mobile achievement unlocked effective cost per action. */
	app_install_mmp_unlock_achievement_ecpa?: number | null;
	/** The app install mobile achievement unlocked conversion rate. */
	app_install_mmp_unlock_achievement_cvr?: number | null;
	/** The app install mobile login count. */
	app_install_mmp_login_count?: number | null;
	/** The app install mobile login effective cost per action. */
	app_install_mmp_login_ecpa?: number | null;
	/** The app install mobile login conversion rate. */
	app_install_mmp_login_cvr?: number | null;
	/** The app install mobile ad rate count. */
	app_install_mmp_rate_count?: number | null;
	/** The app install mobile ad rate effective cost per action. */
	app_install_mmp_rate_ecpa?: number | null;
	/** The app install mobile ad rate conversion rate. */
	app_install_mmp_rate_cvr?: number | null;
	/** The app install mobile checkout count. */
	app_install_mmp_checkout_count?: number | null;
	/** The app install mobile checkout effective cost per action. */
	app_install_mmp_checkout_ecpa?: number | null;
	/** The app install mobile checkout conversion rate. */
	app_install_mmp_checkout_cvr?: number | null;
	/** The app install mobile start trial count. */
	app_install_mmp_start_trial_count?: number | null;
	/** The app install mobile start trial effective cost per action. */
	app_install_mmp_start_trial_ecpa?: number | null;
	/** The app install mobile start trial conversion rate. */
	app_install_mmp_start_trial_cvr?: number | null;
	/** The app install mobile subscribe count. */
	app_install_mmp_subscribe_count?: number | null;
	/** The app install mobile subscribe effective cost per action. */
	app_install_mmp_subscribe_ecpa?: number | null;
	/** The app install mobile subscribe conversion rate. */
	app_install_mmp_subscribe_cvr?: number | null;
	/** The app install mobile onboard started count. */
	app_install_mmp_onboard_started_count?: number | null;
	/** The app install mobile onboard started effective cost per action. */
	app_install_mmp_onboard_started_ecpa?: number | null;
	/** The app install mobile onboard started conversion rate. */
	app_install_mmp_onboard_started_cvr?: number | null;
	/** The app install mobile onboard completed count. */
	app_install_mmp_onboard_completed_count?: number | null;
	/** The app install mobile onboard completed effective cost per action. */
	app_install_mmp_onboard_completed_ecpa?: number | null;
	/** The app install mobile onboard completed conversion rate. */
	app_install_mmp_onboard_completed_cvr?: number | null;
	/** The app install mobile first time purchase count. */
	app_install_mmp_first_time_purchase_count?: number | null;
	/** The app install mobile first time purchase effective cost per action. */
	app_install_mmp_first_time_purchase_ecpa?: number | null;
	/** The app install mobile first time purchase conversion rate. */
	app_install_mmp_first_time_purchase_cvr?: number | null;
	/** The app install SKAN ad click count. */
	app_install_skan_ad_click_count?: number | null;
	/** The app install SKAN ad click effective cost per action. */
	app_install_skan_ad_click_ecpa?: number | null;
	/** The app install SKAN ad click conversion rate. */
	app_install_skan_ad_click_cvr?: number | null;
	/** The app install SKAN ad view count. */
	app_install_skan_ad_view_count?: number | null;
	/** The app install SKAN ad view effective cost per action. */
	app_install_skan_ad_view_ecpa?: number | null;
	/** The app install SKAN ad view conversion rate. */
	app_install_skan_ad_view_cvr?: number | null;
	/** The app install SKAN add to wishlist count. */
	app_install_skan_add_to_wishlist_count?: number | null;
	/** The app install SKAN add to wishlist effective cost per action. */
	app_install_skan_add_to_wishlist_ecpa?: number | null;
	/** The app install SKAN add to wishlist conversion rate. */
	app_install_skan_add_to_wishlist_cvr?: number | null;
	/** The app install SKAN achievement unlocked count. */
	app_install_skan_unlock_achievement_count?: number | null;
	/** The app install SKAN achievement unlocked effective cost per action. */
	app_install_skan_unlock_achievement_ecpa?: number | null;
	/** The app install SKAN achievement unlocked conversion rate. */
	app_install_skan_unlock_achievement_cvr?: number | null;
	/** The app install SKAN login count. */
	app_install_skan_login_count?: number | null;
	/** The app install SKAN login effective cost per action. */
	app_install_skan_login_ecpa?: number | null;
	/** The app install SKAN login conversion rate. */
	app_install_skan_login_cvr?: number | null;
	/** The app install SKAN rate count. */
	app_install_skan_rate_count?: number | null;
	/** The app install SKAN rate effective cost per action. */
	app_install_skan_rate_ecpa?: number | null;
	/** The app install SKAN rate conversion rate. */
	app_install_skan_rate_cvr?: number | null;
	/** The app install SKAN checkout count. */
	app_install_skan_checkout_count?: number | null;
	/** The app install SKAN checkout effective cost per action. */
	app_install_skan_checkout_ecpa?: number | null;
	/** The app install SKAN checkout conversion rate. */
	app_install_skan_checkout_cvr?: number | null;
	/** The app install SKAN start trial count. */
	app_install_skan_start_trial_count?: number | null;
	/** The app install SKAN start trial effective cost per action. */
	app_install_skan_start_trial_ecpa?: number | null;
	/** The app install SKAN start trial conversion rate. */
	app_install_skan_start_trial_cvr?: number | null;
	/** The app install SKAN subscribe count. */
	app_install_skan_subscribe_count?: number | null;
	/** The app install SKAN subscribe effective cost per action. */
	app_install_skan_subscribe_ecpa?: number | null;
	/** The app install SKAN subscribe conversion rate. */
	app_install_skan_subscribe_cvr?: number | null;
	/** The app install SKAN onboard started count. */
	app_install_skan_onboard_started_count?: number | null;
	/** The app install SKAN onboard started effective cost per action. */
	app_install_skan_onboard_started_ecpa?: number | null;
	/** The app install SKAN onboard started conversion rate. */
	app_install_skan_onboard_started_cvr?: number | null;
	/** The app install SKAN onboard completed count. */
	app_install_skan_onboard_completed_count?: number | null;
	/** The app install SKAN onboard completed effective cost per action. */
	app_install_skan_onboard_completed_ecpa?: number | null;
	/** The app install SKAN onboard completed conversion rate. */
	app_install_skan_onboard_completed_cvr?: number | null;
	/** The app install SKAN first time purchase count. */
	app_install_skan_first_time_purchase_count?: number | null;
	/** The app install SKAN first time purchase effective cost per action. */
	app_install_skan_first_time_purchase_ecpa?: number | null;
	/** The app install SKAN first time purchase conversion rate. */
	app_install_skan_first_time_purchase_cvr?: number | null;
	/** The app install SKAN unknown count. */
	app_install_skan_unknown_count?: number | null;
	/** The gallery item's ID. */
	gallery_item_id?: string | null;
	/** The ad account ID. */
	account_id?: string | null;
	/** The CM priority. */
	priority?: string | null;
	/** The account's currency. */
	currency?: string | null;
	/** The custom event's name. */
	custom_event_name?: string | null;
	/** The number of views for this custom conversion event. */
	conversion_custom_views?: number | null;
	/** The number of clicks for this custom conversion event. */
	conversion_custom_clicks?: number | null;
	/** The effective cost per action for this custom conversion event. */
	conversion_custom_ecpa?: number | null;
	/** The total value for this custom conversion event. */
	conversion_custom_total_value?: number | null;
	/** The total items for this custom conversion event. */
	conversion_custom_total_items?: number | null;
	/** The average value for this custom conversion event. */
	conversion_custom_avg_value?: number | null;
	/** The keyword for the ad. */
	keyword?: string | null;
	os_type?: RedditAdsComponentsEnumsOsType | null;
	/** The unique identifier for an asset. */
	asset_id?: string | null;
	/** The view-through conversions count from app sources. */
	conversion_purchase_views_app?: number | null;
	/** The view-through conversions count from offline sources. */
	conversion_purchase_views_offline?: number | null;
	/** The view-through conversions count from other sources. */
	conversion_purchase_views_other?: number | null;
	/** The click-through conversions count from app sources. */
	conversion_purchase_clicks_app?: number | null;
	/** The click-through conversions count from offline sources. */
	conversion_purchase_clicks_offline?: number | null;
	/** The click-through conversions count from other sources. */
	conversion_purchase_clicks_other?: number | null;
	/** The cost per purchase conversion from app sources. */
	conversion_purchase_ecpa_app?: number | null;
	/** The cost per purchase conversion from offline sources. */
	conversion_purchase_ecpa_offline?: number | null;
	/** The cost per purchase conversion from other sources. */
	conversion_purchase_ecpa_other?: number | null;
	/** The total value of the purchase from app sources. */
	conversion_purchase_total_value_app?: number | null;
	/** The total value of the purchase from offline sources. */
	conversion_purchase_total_value_offline?: number | null;
	/** The total value of the purchase from other sources. */
	conversion_purchase_total_value_other?: number | null;
	/** The average value of purchase from app sources. */
	conversion_purchase_avg_value_app?: number | null;
	/** The average value of purchase from offline sources. */
	conversion_purchase_avg_value_offline?: number | null;
	/** The average value of purchase from other sources. */
	conversion_purchase_avg_value_other?: number | null;
	/** The total size of the purchase from app sources. */
	conversion_purchase_total_items_app?: number | null;
	/** The total size of the purchase from offline sources. */
	conversion_purchase_total_items_offline?: number | null;
	/** The total size of the purchase from other sources. */
	conversion_purchase_total_items_other?: number | null;
	/** The view-through conversions count from app sources. */
	conversion_add_to_cart_views_app?: number | null;
	/** The view-through conversions count from offline sources. */
	conversion_add_to_cart_views_offline?: number | null;
	/** The view-through conversions count from other sources. */
	conversion_add_to_cart_views_other?: number | null;
	/** The click-through conversions count from app sources. */
	conversion_add_to_cart_clicks_app?: number | null;
	/** The click-through conversions count from offline sources. */
	conversion_add_to_cart_clicks_offline?: number | null;
	/** The click-through conversions count from other sources. */
	conversion_add_to_cart_clicks_other?: number | null;
	/** The cost per add to cart conversion from app sources. */
	conversion_add_to_cart_ecpa_app?: number | null;
	/** The cost per add to cart conversion from offline sources. */
	conversion_add_to_cart_ecpa_offline?: number | null;
	/** The cost per add to cart conversion from other sources. */
	conversion_add_to_cart_ecpa_other?: number | null;
	/** The total value of the shopping cart from app sources. */
	conversion_add_to_cart_total_value_app?: number | null;
	/** The total value of the shopping cart from offline sources. */
	conversion_add_to_cart_total_value_offline?: number | null;
	/** The total value of the shopping cart from other sources. */
	conversion_add_to_cart_total_value_other?: number | null;
	/** The average value of the shopping cart from app sources. */
	conversion_add_to_cart_avg_value_app?: number | null;
	/** The average value of the shopping cart from offline sources. */
	conversion_add_to_cart_avg_value_offline?: number | null;
	/** The average value of the shopping cart from other sources. */
	conversion_add_to_cart_avg_value_other?: number | null;
	/** The total size of the shopping cart from app sources. */
	conversion_add_to_cart_total_items_app?: number | null;
	/** The total size of the shopping cart from offline sources. */
	conversion_add_to_cart_total_items_offline?: number | null;
	/** The total size of the shopping cart from other sources. */
	conversion_add_to_cart_total_items_other?: number | null;
	/** The view-through conversions count from app sources. */
	conversion_add_to_wishlist_views_app?: number | null;
	/** The view-through conversions count from offline sources. */
	conversion_add_to_wishlist_views_offline?: number | null;
	/** The view-through conversions count from other sources. */
	conversion_add_to_wishlist_views_other?: number | null;
	/** The click-through conversions count from app sources. */
	conversion_add_to_wishlist_clicks_app?: number | null;
	/** The click-through conversions count from offline sources. */
	conversion_add_to_wishlist_clicks_offline?: number | null;
	/** The click-through conversions count from other sources. */
	conversion_add_to_wishlist_clicks_other?: number | null;
	/** The cost per add to wishlist conversion from app sources. */
	conversion_add_to_wishlist_ecpa_app?: number | null;
	/** The cost per add to wishlist conversion from offline sources. */
	conversion_add_to_wishlist_ecpa_offline?: number | null;
	/** The cost per add to wishlist conversion from other sources. */
	conversion_add_to_wishlist_ecpa_other?: number | null;
	/** The total value of the wish list from app sources. */
	conversion_add_to_wishlist_total_value_app?: number | null;
	/** The total value of the wish list from offline sources. */
	conversion_add_to_wishlist_total_value_offline?: number | null;
	/** The total value of the wish list from other sources. */
	conversion_add_to_wishlist_total_value_other?: number | null;
	/** The average value of the wish list from app sources. */
	conversion_add_to_wishlist_avg_value_app?: number | null;
	/** The average value of the wish list from offline sources. */
	conversion_add_to_wishlist_avg_value_offline?: number | null;
	/** The average value of the wish list from other sources. */
	conversion_add_to_wishlist_avg_value_other?: number | null;
	/** The total size of the wish list from app sources. */
	conversion_add_to_wishlist_total_items_app?: number | null;
	/** The total size of the wish list from offline sources. */
	conversion_add_to_wishlist_total_items_offline?: number | null;
	/** The total size of the wish list from other sources. */
	conversion_add_to_wishlist_total_items_other?: number | null;
	/** The view-through conversions count from app sources. */
	conversion_lead_views_app?: number | null;
	/** The view-through conversions count from offline sources. */
	conversion_lead_views_offline?: number | null;
	/** The view-through conversions count from other sources. */
	conversion_lead_views_other?: number | null;
	/** The click-through conversions count from app sources. */
	conversion_lead_clicks_app?: number | null;
	/** The click-through conversions count from offline sources. */
	conversion_lead_clicks_offline?: number | null;
	/** The click-through conversions count from other sources. */
	conversion_lead_clicks_other?: number | null;
	/** The cost per lead conversion from app sources. */
	conversion_lead_ecpa_app?: number | null;
	/** The cost per lead conversion from offline sources. */
	conversion_lead_ecpa_offline?: number | null;
	/** The cost per lead conversion from other sources. */
	conversion_lead_ecpa_other?: number | null;
	/** The total value of leads from app sources. */
	conversion_lead_total_value_app?: number | null;
	/** The total value of leads from offline sources. */
	conversion_lead_total_value_offline?: number | null;
	/** The total value of leads from other sources. */
	conversion_lead_total_value_other?: number | null;
	/** The average value of lead from app sources. */
	conversion_lead_avg_value_app?: number | null;
	/** The average value of lead from offline sources. */
	conversion_lead_avg_value_offline?: number | null;
	/** The average value of lead from other sources. */
	conversion_lead_avg_value_other?: number | null;
	/** The total number of leads from app sources. */
	conversion_lead_total_items_app?: number | null;
	/** The total number of leads from offline sources. */
	conversion_lead_total_items_offline?: number | null;
	/** The total number of leads from other sources. */
	conversion_lead_total_items_other?: number | null;
	/** The view-through conversions count from app sources. */
	conversion_sign_up_views_app?: number | null;
	/** The view-through conversions count from offline sources. */
	conversion_sign_up_views_offline?: number | null;
	/** The view-through conversions count from other sources. */
	conversion_sign_up_views_other?: number | null;
	/** The click-through conversions count from app sources. */
	conversion_sign_up_clicks_app?: number | null;
	/** The click-through conversions count from offline sources. */
	conversion_sign_up_clicks_offline?: number | null;
	/** The click-through conversions count from other sources. */
	conversion_sign_up_clicks_other?: number | null;
	/** The cost per sign up conversion from app sources. */
	conversion_sign_up_ecpa_app?: number | null;
	/** The cost per sign up conversion from offline sources. */
	conversion_sign_up_ecpa_offline?: number | null;
	/** The cost per sign up conversion from other sources. */
	conversion_sign_up_ecpa_other?: number | null;
	/** The total value of signups from app sources. */
	conversion_sign_up_total_value_app?: number | null;
	/** The total value of signups from offline sources. */
	conversion_sign_up_total_value_offline?: number | null;
	/** The total value of signups from other sources. */
	conversion_sign_up_total_value_other?: number | null;
	/** The average value of signup from app sources. */
	conversion_sign_up_avg_value_app?: number | null;
	/** The average value of signup from offline sources. */
	conversion_sign_up_avg_value_offline?: number | null;
	/** The average value of signup from other sources. */
	conversion_sign_up_avg_value_other?: number | null;
	/** The total number of sign ups from app sources. */
	conversion_sign_up_total_items_app?: number | null;
	/** The total number of sign ups from offline sources. */
	conversion_sign_up_total_items_offline?: number | null;
	/** The total number of sign ups from other sources. */
	conversion_sign_up_total_items_other?: number | null;
	/** The view-through conversions count from app sources. */
	conversion_search_views_app?: number | null;
	/** The view-through conversions count from offline sources. */
	conversion_search_views_offline?: number | null;
	/** The view-through conversions count from other sources. */
	conversion_search_views_other?: number | null;
	/** The click-through conversions count from app sources. */
	conversion_search_clicks_app?: number | null;
	/** The click-through conversions count from offline sources. */
	conversion_search_clicks_offline?: number | null;
	/** The click-through conversions count from other sources. */
	conversion_search_clicks_other?: number | null;
	/** The cost per search conversion from app sources. */
	conversion_search_ecpa_app?: number | null;
	/** The cost per search conversion from offline sources. */
	conversion_search_ecpa_offline?: number | null;
	/** The cost per search conversion from other sources. */
	conversion_search_ecpa_other?: number | null;
	/** The total value of searches from app sources. */
	conversion_search_total_value_app?: number | null;
	/** The total value of searches from offline sources. */
	conversion_search_total_value_offline?: number | null;
	/** The total value of searches from other sources. */
	conversion_search_total_value_other?: number | null;
	/** The average value of search from app sources. */
	conversion_search_avg_value_app?: number | null;
	/** The average value of search from offline sources. */
	conversion_search_avg_value_offline?: number | null;
	/** The average value of search from other sources. */
	conversion_search_avg_value_other?: number | null;
	/** The total number of searches from app sources. */
	conversion_search_total_items_app?: number | null;
	/** The total number of searches from offline sources. */
	conversion_search_total_items_offline?: number | null;
	/** The total number of searches from other sources. */
	conversion_search_total_items_other?: number | null;
	/** The view-through conversions count from app sources. */
	conversion_view_content_views_app?: number | null;
	/** The view-through conversions count from offline sources. */
	conversion_view_content_views_offline?: number | null;
	/** The view-through conversions count from other sources. */
	conversion_view_content_views_other?: number | null;
	/** The click-through conversions count from app sources. */
	conversion_view_content_clicks_app?: number | null;
	/** The click-through conversions count from offline sources. */
	conversion_view_content_clicks_offline?: number | null;
	/** The click-through conversions count from other sources. */
	conversion_view_content_clicks_other?: number | null;
	/** The cost per view content conversion from app sources. */
	conversion_view_content_ecpa_app?: number | null;
	/** The cost per view content conversion from offline sources. */
	conversion_view_content_ecpa_offline?: number | null;
	/** The cost per view content conversion from other sources. */
	conversion_view_content_ecpa_other?: number | null;
	/** The total value of content views from app sources. */
	conversion_view_content_total_value_app?: number | null;
	/** The total value of content views from offline sources. */
	conversion_view_content_total_value_offline?: number | null;
	/** The total value of content views from other sources. */
	conversion_view_content_total_value_other?: number | null;
	/** The average value of content view from app sources. */
	conversion_view_content_avg_value_app?: number | null;
	/** The average value of content view from offline sources. */
	conversion_view_content_avg_value_offline?: number | null;
	/** The average value of content view from other sources. */
	conversion_view_content_avg_value_other?: number | null;
	/** The total number of content views from app sources. */
	conversion_view_content_total_items_app?: number | null;
	/** The total number of content views from offline sources. */
	conversion_view_content_total_items_offline?: number | null;
	/** The total number of content views from other sources. */
	conversion_view_content_total_items_other?: number | null;
	/** The view-through conversions count from app sources. */
	conversion_page_visit_views_app?: number | null;
	/** The view-through conversions count from offline sources. */
	conversion_page_visit_views_offline?: number | null;
	/** The view-through conversions count from other sources. */
	conversion_page_visit_views_other?: number | null;
	/** The click-through conversions count from app sources. */
	conversion_page_visit_clicks_app?: number | null;
	/** The click-through conversions count from offline sources. */
	conversion_page_visit_clicks_offline?: number | null;
	/** The click-through conversions count from other sources. */
	conversion_page_visit_clicks_other?: number | null;
	/** The cost per page visit conversion from app sources. */
	conversion_page_visit_ecpa_app?: number | null;
	/** The cost per page visit conversion from offline sources. */
	conversion_page_visit_ecpa_offline?: number | null;
	/** The cost per page visit conversion from other sources. */
	conversion_page_visit_ecpa_other?: number | null;
	/** The total value of page visits from app sources. */
	conversion_page_visit_total_value_app?: number | null;
	/** The total value of page visits from offline sources. */
	conversion_page_visit_total_value_offline?: number | null;
	/** The total value of page visits from other sources. */
	conversion_page_visit_total_value_other?: number | null;
	/** The average value of page visit from app sources. */
	conversion_page_visit_avg_value_app?: number | null;
	/** The average value of page visit from offline sources. */
	conversion_page_visit_avg_value_offline?: number | null;
	/** The average value of page visit from other sources. */
	conversion_page_visit_avg_value_other?: number | null;
	/** The total number of page visits from app sources. */
	conversion_page_visit_total_items_app?: number | null;
	/** The total number of page visits from offline sources. */
	conversion_page_visit_total_items_offline?: number | null;
	/** The total number of page visits from other sources. */
	conversion_page_visit_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_1_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_1_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_1_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_1_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_1_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_1_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_1_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_1_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_1_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_1_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_1_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_1_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_1_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_1_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_1_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_1_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_1_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_1_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_2_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_2_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_2_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_2_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_2_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_2_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_2_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_2_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_2_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_2_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_2_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_2_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_2_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_2_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_2_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_2_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_2_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_2_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_3_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_3_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_3_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_3_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_3_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_3_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_3_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_3_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_3_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_3_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_3_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_3_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_3_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_3_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_3_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_3_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_3_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_3_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_4_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_4_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_4_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_4_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_4_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_4_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_4_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_4_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_4_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_4_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_4_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_4_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_4_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_4_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_4_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_4_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_4_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_4_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_5_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_5_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_5_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_5_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_5_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_5_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_5_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_5_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_5_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_5_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_5_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_5_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_5_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_5_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_5_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_5_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_5_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_5_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_6_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_6_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_6_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_6_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_6_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_6_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_6_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_6_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_6_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_6_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_6_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_6_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_6_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_6_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_6_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_6_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_6_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_6_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_7_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_7_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_7_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_7_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_7_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_7_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_7_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_7_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_7_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_7_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_7_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_7_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_7_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_7_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_7_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_7_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_7_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_7_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_8_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_8_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_8_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_8_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_8_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_8_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_8_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_8_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_8_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_8_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_8_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_8_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_8_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_8_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_8_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_8_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_8_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_8_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_9_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_9_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_9_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_9_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_9_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_9_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_9_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_9_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_9_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_9_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_9_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_9_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_9_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_9_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_9_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_9_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_9_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_9_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_10_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_10_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_10_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_10_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_10_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_10_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_10_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_10_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_10_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_10_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_10_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_10_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_10_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_10_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_10_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_10_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_10_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_10_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_11_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_11_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_11_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_11_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_11_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_11_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_11_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_11_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_11_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_11_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_11_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_11_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_11_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_11_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_11_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_11_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_11_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_11_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_12_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_12_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_12_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_12_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_12_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_12_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_12_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_12_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_12_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_12_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_12_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_12_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_12_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_12_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_12_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_12_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_12_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_12_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_13_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_13_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_13_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_13_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_13_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_13_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_13_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_13_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_13_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_13_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_13_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_13_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_13_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_13_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_13_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_13_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_13_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_13_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_14_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_14_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_14_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_14_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_14_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_14_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_14_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_14_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_14_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_14_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_14_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_14_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_14_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_14_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_14_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_14_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_14_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_14_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_15_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_15_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_15_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_15_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_15_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_15_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_15_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_15_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_15_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_15_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_15_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_15_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_15_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_15_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_15_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_15_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_15_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_15_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_16_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_16_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_16_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_16_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_16_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_16_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_16_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_16_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_16_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_16_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_16_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_16_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_16_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_16_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_16_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_16_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_16_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_16_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_17_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_17_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_17_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_17_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_17_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_17_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_17_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_17_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_17_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_17_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_17_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_17_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_17_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_17_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_17_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_17_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_17_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_17_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_18_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_18_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_18_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_18_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_18_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_18_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_18_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_18_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_18_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_18_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_18_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_18_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_18_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_18_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_18_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_18_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_18_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_18_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_19_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_19_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_19_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_19_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_19_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_19_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_19_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_19_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_19_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_19_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_19_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_19_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_19_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_19_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_19_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_19_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_19_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_19_total_items_other?: number | null;
	/** The number of viewable impressions for this custom event from app sources. */
	conversion_custom_event_20_views_app?: number | null;
	/** The number of viewable impressions for this custom event from offline sources. */
	conversion_custom_event_20_views_offline?: number | null;
	/** The number of viewable impressions for this custom event from other sources. */
	conversion_custom_event_20_views_other?: number | null;
	/** The number of clicks detected for this custom event from app sources. */
	conversion_custom_event_20_clicks_app?: number | null;
	/** The number of clicks detected for this custom event from offline sources. */
	conversion_custom_event_20_clicks_offline?: number | null;
	/** The number of clicks detected for this custom event from other sources. */
	conversion_custom_event_20_clicks_other?: number | null;
	/** The effective cost per action for this custom event from app sources. */
	conversion_custom_event_20_ecpa_app?: number | null;
	/** The effective cost per action for this custom event from offline sources. */
	conversion_custom_event_20_ecpa_offline?: number | null;
	/** The effective cost per action for this custom event from other sources. */
	conversion_custom_event_20_ecpa_other?: number | null;
	/** The total value of the custom event from app sources. */
	conversion_custom_event_20_total_value_app?: number | null;
	/** The total value of the custom event from offline sources. */
	conversion_custom_event_20_total_value_offline?: number | null;
	/** The total value of the custom event from other sources. */
	conversion_custom_event_20_total_value_other?: number | null;
	/** The average value of an item for this custom event from app sources. */
	conversion_custom_event_20_avg_value_app?: number | null;
	/** The average value of an item for this custom event from offline sources. */
	conversion_custom_event_20_avg_value_offline?: number | null;
	/** The average value of an item for this custom event from other sources. */
	conversion_custom_event_20_avg_value_other?: number | null;
	/** The total items in this custom event from app sources. */
	conversion_custom_event_20_total_items_app?: number | null;
	/** The total items in this custom event from offline sources. */
	conversion_custom_event_20_total_items_offline?: number | null;
	/** The total items in this custom event from other sources. */
	conversion_custom_event_20_total_items_other?: number | null;
	/** The total number of 6-second video views divided by the total number of impressions. */
	video_view_rate_6_seconds?: number | null;
	/** The total number of 15-second video views divided by the total number of impressions. */
	video_view_rate_15_seconds?: number | null;
	/** The cost per 3-second video view. */
	cost_per_3_second_view?: number | null;
	/** The cost per 6-second video view. */
	cost_per_6_second_view?: number | null;
	/** The cost per 15-second video view. */
	cost_per_15_second_view?: number | null;
	/** The cost per completed video view. */
	cost_per_completed_view?: number | null;
	/** The targeted custom audience. */
	custom_audience?: string | null;
	/** The targeted language. */
	language?: string | null;
};

export type RedditAdsSavedAudience = {
	/** The number of active ad groups that use this saved audience. */
	active_ad_groups_count?: number | null;
	/** The ad account ID. */
	ad_account_id?: RedditAdsId2 | null;
	created_at?: RedditAdsCreatedAt | null;
	delivery_status?: RedditAdsDeliveryStatus | null;
	/** The saved audience ID. */
	id?: string | null;
	/** The saved audience name. */
	name?: RedditAdsNonNullable | null;
	/** The saved audience's predicted impression lower bound. */
	size_range_lower?: number | null;
	/** The saved audience's predicted impression upper bound. */
	size_range_upper?: number | null;
	/** The saved audience status. */
	status?: string | null;
	/** Targeting information for the ad group. */
	targeting?: {
		carriers?: RedditAdsCarriers2 | null;
		communities?: RedditAdsCommunities2 | null;
		custom_audience_ids?: RedditAdsCustomAudienceIds2 | null;
		devices?: RedditAdsDevices2 | null;
		excluded_communities?: RedditAdsCommunities2 | null;
		excluded_custom_audience_ids?: RedditAdsExcludedCustomAudienceIds | null;
		excluded_geolocations?: RedditAdsExcludedGeolocations | null;
		excluded_interests?: RedditAdsExcludedInterests | null;
		excluded_keywords?: RedditAdsExcludedKeywords2 | null;
		expand_targeting?: RedditAdsExpandTargeting2 | null;
		gender?: RedditAdsGender2 | null;
		geolocations?: RedditAdsGeolocations2 | null;
		interests?: RedditAdsInterests2 | null;
		keywords?: RedditAdsKeywords2 | null;
		suppression_event_types?: RedditAdsSuppressionEventTypes | null;
		view_modes?: RedditAdsViewModes | null;
		languages?: RedditAdsLanguages2 | null;
	} | null;
	/** The saved audience type. */
	type?: string | null;
	/** When the saved audience was last updated. */
	updated_at?: string | null;
};

/** The saved audience ID. */
export type RedditAdsSavedAudienceId = string | null;

/** The recurring weekly window(s) when an ad group may deliver. Day values are `0` (Sunday) through `6` (Saturday); hour values are `0`–`23` on a 24-hour clock (in the ad group's time zone). */
export type RedditAdsSchedule = Array<RedditAdsTimeBlock> | null;

/** A collection of attributes used to generate creatives for a particular ad. */
export type RedditAdsShoppingCreative = {
	/** Whether comments are allowed on the post. See how to [manage comments](https://business.reddithelp.com/s/article/Managing-ads-with-comments-on). */
	allow_comments?: boolean | null;
	/** The text to display on the main action button of the ad's post. */
	call_to_action?: string | null;
	/** The page users go to after clicking the call to action. If empty or null, users will go to the product's page. */
	destination_url?: string | null;
	/** Headline to use at the top of the Reddit post this ad will be displayed with. */
	headline?: string | null;
	/** The secondary line of text displayed in the ad. Automatically populated from the product. */
	second_line_cta?: string | null;
	/** Applicable only for dynamic product ads. Determines how many products appear in the ad. */
	dpa_carousel_mode?: string | null;
	/** Used to designate an ad as a collection ad. This type will ignore `destination_url` and `dpa_carousel_mode`. For flights with static product ads, the minimum number of products for carousel ads must be selected. When the product number for this ad falls below the threshold, ad delivery will stop. */
	hero_card?: RedditAdsShoppingCreativeHeroCard | null;
};

/** HeroCard object used to generate an intro card for Shopping Ads. */
export type RedditAdsShoppingCreativeHeroCard = {
	/** Link to a media object. Used for the intro card. */
	image_url?: string | null;
	/** The URL users go to after clicking the intro card. */
	destination_url?: string | null;
};

export type RedditAdsShoppingTargeting =
	RedditAdsComponentsSchemaShoppingTargeting | null;

/** The type of ads an ad group should contain for shopping ads. */
export type RedditAdsShoppingType = string | null;

/** The lower bound of the estimated matched users for this audience. */
export type RedditAdsSizeRangeLower = number;

/** The upper bound of the estimated matched users for this audience. */
export type RedditAdsSizeRangeUpper = number;

export type RedditAdsSkadnetworkIdQuota = {
	/** The number of SKAdNetwork IDs available for use. */
	available?: number | null;
	/** The number of SKAdNetwork IDs used. */
	used?: number | null;
	/** The number SKAdNetwork IDs in a cooldown period. */
	cooldown?: number | null;
	/** The total number of SKAdNetwork IDs: sum of available, used, and cooldown. */
	total?: number | null;
};

/** Metadata about the SKAdNetwork source ID associated with the ad group. */
export type RedditAdsSkadnetworkMetadata =
	RedditAdsComponentsSchemaSkadnetworkMetadata;

/** The spend cap period applied to the ad account. */
export type RedditAdsSpendCapType = string | null;

/** When the ad group will begin to deliver ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). Required if `end_time` is set. If `null`, the ad group will run continuously starting today. For ad groups in a campaign with a start time in the future, this must match or be later than… */
export type RedditAdsStartTime = string | null;

/** The custom audience's processing status. */
export type RedditAdsStatus = string;

/** A post with structured data inside the creative property. */
export type RedditAdsStructuredPost = {
	/** The post ID. */
	id?: string | null;
	/** The profile ID. */
	profile_id?: string | null;
	/** The post URL. */
	url?: string | null;
	created_at?: RedditAdsCreatedAt | null;
	/** Whether comments are allowed on the post. See how to [manage comments](https://business.reddithelp.com/s/article/Managing-ads-with-comments-on). */
	allow_comments?: boolean | null;
	creative?: RedditAdsPostCreativesCreative | null;
};

/** A job that creates a structured post. */
export type RedditAdsStructuredPostCreationJob = {
	/** The structured post creation job ID. */
	id?: string | null;
	/** The structured post creation job's status. */
	status?: string | null;
	created_at?: RedditAdsCreatedAt | null;
	modified_at?: RedditAdsModifiedAt | null;
};

/** A creative asset relationship for a post. */
export type RedditAdsStructuredPostCreativeAsset = {
	creative_asset?: RedditAdsAssetLibraryAssetResult | null;
	role?: RedditAdsComponentsEnumStructuredPostCreativeAssetRole | null;
	crop?: RedditAdsAssetLibraryImageCrop | null;
};

export type RedditAdsSuggestedKeyword = {
	/** A suggested keyword based on the provided seeds. */
	keyword?: string | null;
	/** The keyword's monthly views (screenviews). */
	monthly_views?: number | null;
};

/** The suppression event types. */
export type RedditAdsSuppressionEventTypes = Array<string>;

/** Why this ad account was suspended. */
export type RedditAdsSuspensionReason = string | null;

/** Targeting information for the ad group. When the ad group's `shopping_type` is `DYNAMIC`, `custom_audience_ids` and `excluded_custom_audience_ids` are not applied for ad delivery; if provided, they are ignored. */
export type RedditAdsTargeting = RedditAdsComponentsSchemaTargeting;

export type RedditAdsThirdPartyAudience = {
	/** The audience ID. */
	id?: string | null;
	/** The audience name. */
	name?: string | null;
	/** The audience's full name, including any parent names. */
	full_name?: string | null;
	/** How many users are in the audience. */
	size?: number | null;
	cost?: RedditAdsThirdPartyDataCost | null;
};

/** The cost information for audiences using third-party data providers. */
export type RedditAdsThirdPartyDataCost = {
	/** The audience's data provider. */
	partner?: string | null;
	/** The data provider's segment ID. */
	partner_segment_id?: string | null;
	/** The Reddit audience ID. Populated for custom audiences, omitted for third-party audiences. */
	reddit_audience_id?: string | null;
	/** The data's pricing model. */
	rate_type?: string | null;
	/** The data's cost (local microcurrency). For example, `2750000` is $2.75 for CPM pricing. */
	price?: number | null;
	/** The cost's currency ([ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)). */
	currency?: RedditAdsComponentsEnumsCurrency | null;
	/** The conversion rate from local currency to USD (micro units). Omitted if currency is already USD or unavailable. */
	currency_conversion_rate_to_usd?: number | null;
	/** When the cost was last updated (Unix timestamp in milliseconds). Omitted for third-party audiences when unavailable. */
	update_timestamp?: number | null;
	/** Whether this cost is exempted from being passed to the advertiser. */
	is_cost_exempted?: boolean | null;
};

export type RedditAdsTimeBlock = {
	/** Day of the week when this window ends (`0`–`6`; `0` = Sunday). */
	end_day?: number | null;
	/** Hour on `end_day` when this window ends (`0`–`23`). */
	end_hour?: number | null;
	/** Day of the week when this window starts (`0`–`6`; `0` = Sunday). */
	start_day?: number | null;
	/** Hour on `start_day` when this window starts (`0`–`23`). */
	start_hour?: number | null;
};

export type RedditAdsTimeZone = {
	/** The time zone's abbreviation. */
	code?: string | null;
	/** Additional offset when daylight saving time is active. */
	dst_offset?: number | null;
	/** The time zone's ID ([IANA](https://www.iana.org/time-zones)). */
	id?: string | null;
	/** Whether the time zone is currently in daylight saving time. */
	is_dst_active?: boolean | null;
	/** The time zone's name. */
	name?: string | null;
	/** The time zone's offset (seconds). */
	offset?: number | null;
};

export type RedditAdsTimeZoneId =
	| (RedditAdsComponentsEnumsTimeZones & string)
	| null;

/** The ad account type. Can only be changed by Reddit. */
export type RedditAdsType = string;

/** The ad group type. `AUTOMATED` identifies an ad group in a Reddit Max campaign. See the [Max campaign setup guide](https://ads-api.reddit.com/docs/v3/guides/programs/campaign/max-campaign-setup). */
export type RedditAdsType2 = string;

export type RedditAdsValidatedGeolocations = {
	/** Information on the geolocation. */
	geolocation?: RedditAdsGeolocation | null;
	/** Why this geolocation is untargetable. */
	error_message?: string | null;
};

export type RedditAdsValidatedKeyword = {
	/** The keyword. */
	keyword?: string | null;
	/** Whether the keyword is targetable based on [Reddit's brand safety guidelines](https://business.reddithelp.com/s/article/Reddit-Ads-Brand-Safety). */
	is_brand_safe?: boolean | null;
};

/** The window for view attributions. Used in reporting. */
export type RedditAdsViewAttributionWindow = string;

/** The layouts the ad can be placed in. */
export type RedditAdsViewModes = Array<string>;

export type RedditAdsOperationInputs = {
	'adAccounts.get': {
		/** The ad account ID. */
		ad_account_id: string;
	};
	'adAccounts.update': {
		/** The ad account ID. */
		ad_account_id: string;
		data: RedditAdsAdAccountUpdateRequestInput;
	};
	'adGroups.list': {
		/** The ad account ID. */
		ad_account_id: string;
		/** Filter by campaign ID. */
		campaign_id?: string;
		/** Filter by ad group IDs. */
		id?: Array<string>;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'adGroups.create': {
		/** The ad account ID. */
		ad_account_id: string;
		data: RedditAdsAdGroupCreateInput;
	};
	'ads.list': {
		/** The ad account ID. */
		ad_account_id: string;
		/** Filter by ad IDs. */
		id?: Array<string>;
		/** Filter by ad group IDs. Pass multiple values as a comma-separated list (for example, `?ad_group_id=2179967543,2172797281`). A maximum of 200 IDs may be supplied per request. */
		ad_group_id?: Array<string>;
		/** Filter by campaign IDs. Pass multiple values as a comma-separated list (for example, `?campaign_id=2179967543,2172797281`). A maximum of 200 IDs may be supplied per request. */
		campaign_id?: Array<string>;
		/** Filter by the ad status set by the ad account. Pass up to 4 values as a comma-separated list (for example, `?configured_status=ACTIVE,PAUSED`). */
		configured_status?: Array<RedditAdsConfiguredStatus2Input>;
		/** Filter by the calculated ad status. Pass up to 14 values as a comma-separated list (for example, `?effective_status=ACTIVE,PAUSED`). */
		effective_status?: Array<
			| 'ACTIVE'
			| 'AD_GROUP_PAUSED'
			| 'ARCHIVED'
			| 'CAMPAIGN_PAUSED'
			| 'COMPLETED'
			| 'DELETED'
			| 'MISSING_PERMISSIONS'
			| 'PAUSED'
			| 'PENDING_APPROVAL'
			| 'PENDING_BILLING_INFO'
			| 'PENDING_ID_VERIFICATION'
			| 'PROCESSING'
			| 'REJECTED'
		>;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'ads.create': {
		/** The ad account ID. */
		ad_account_id: string;
		data: RedditAdsAdCreateInput;
	};
	'apps.list': {
		/** The ad account ID. */
		ad_account_id: RedditAdsId2Input;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'forecasts.plan': {
		/** The ad account ID. */
		ad_account_id: string;
		data: RedditAdsPlanningConfigsInput;
	};
	'campaigns.list': {
		/** The ad account ID. */
		ad_account_id: string;
		/** Filter by campaign IDs. */
		id?: Array<string>;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'campaigns.create': {
		/** The ad account ID. */
		ad_account_id: string;
		data: RedditAdsCampaignCreateInput;
	};
	'customAudiences.list': {
		/** The ad account ID. */
		ad_account_id: string;
		/** Filter by custom audience name. */
		name?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
		/** The token for the page to retrieve. */
		page_token?: string;
	};
	'customAudiences.create': {
		/** The ad account ID. */
		ad_account_id: string;
		data: RedditAdsCustomAudienceCreateInput;
	};
	'dataDeletionJobs.create': {
		/** The ad account ID. */
		ad_account_id: string;
		data: RedditAdsSubmitDataDeletionJobRequestDataInput;
	};
	'forecasts.estimateAudience': {
		/** The ad account ID. */
		ad_account_id: string;
		data:
			| RedditAdsForecastingEstimatesCampaignGoalValueInput
			| RedditAdsForecastingEstimatesAdGroupGoalValueInput;
	};
	'fundingInstruments.list': {
		/** The ad account ID. */
		ad_account_id: string;
		/** Filter by funding instrument IDs. */
		funding_instrument_ids?: Array<string>;
		/** Filter by funding instrument types. */
		types?: Array<string>;
		/** Start of the time window for filtering funding instruments ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
		start_time?: string;
		/** End of the time window for filtering funding instruments ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
		end_time?: string;
		/** Search text. */
		search?: string;
		/** Filter by status. */
		mode?: 'ACTIVE' | 'INACTIVE' | 'UPCOMING' | 'SELECTABLE' | 'ALL';
		/** Deprecated. Use `mode=SELECTABLE` or `mode=ALL` instead. */
		is_selectable?: boolean;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'adAccounts.listHistory': {
		/** The ad account ID. */
		ad_account_id: string;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
		data?: RedditAdsAdAccountHistoryFilterInput;
	};
	'pixels.listByAdAccount': {
		/** The ad account ID. */
		ad_account_id: RedditAdsId2Input;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'profiles.listByAdAccount': {
		/** The ad account ID. */
		ad_account_id: string;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'reports.run': {
		/** The ID of the ad account to get the ads report under. */
		ad_account_id: string;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
		data: {
			/** Aggregations summarizing specific metrics or statistics. Up to 3 items (4 with `COUNTRY` and `REGION`) can be chosen. Requests return `400 Bad Request` in these cases. Requests use `HOUR` for a date range longer than 7 days. Split longer ranges into requests of 7 days or less. Requests contain… */
			breakdowns?: Array<RedditAdsComponentsEnumsReportBreakdownInput>;
			/** An array of custom column IDs to show in your report. Learn how to create metrics with [custom columns](https://business.reddithelp.com/s/article/Custom-Columns). */
			custom_column_ids?: Array<string>;
			/** Fields to return in your metrics. Requests that select any of these fields return `400 Bad Request`. Unified app-install fields in the form `APP_INSTALL__COUNT`, `APP_INSTALL__ECPA`, or `APP_INSTALL__CVR`, where `` is `INSTALL`, `SIGN_UP`, `APP_LAUNCH`, `SEARCH`, `VIEW_CONTENT`,… */
			fields: Array<RedditAdsComponentsEnumsReportFieldInput>;
			/** A comma-separated list to restrict results by limiting field to specific values or ranges. Learn about [filters](https://ads-api.reddit.com/docs/v3/filter-reporting-metrics). */
			filter?: string;
			/** When to start fetching data for the report ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). Must follow the `YYYY-MM-DDTHH:00:00Z` format. Can only be of hourly granularity. */
			starts_at: string;
			/** When to stop fetching data for the report ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). Must follow the `YYYY-MM-DDTHH:00:00Z` format. Can only be of hourly granularity. */
			ends_at: string;
			/** The time zone for `ends_at` and `starts_at`. If your time zone isn't listed, apply offset to those parameters instead. Defaults to `UTC`. */
			time_zone_id?: RedditAdsComponentsEnumsTimeZonesInput;
			conversion_metrics?: RedditAdsConversionMetricsArrayInput;
			conversion_custom_events?: RedditAdsConversionCustomEventsArrayInput;
		};
	};
	'savedAudiences.list': {
		/** The ad account ID. */
		ad_account_id: string;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'savedAudiences.create': {
		/** The ad account ID. */
		ad_account_id: string;
		data: {
			name: RedditAdsName5Input;
			/** The saved audience type. */
			type: 'REDDIT_AUDIENCE';
			targeting: RedditAdsTargeting2Input;
		};
	};
	'adGroups.get': {
		/** The ad group ID. */
		ad_group_id: string;
	};
	'adGroups.update': {
		/** The ad group ID. */
		ad_group_id: string;
		data: RedditAdsAdGroupPatchInput;
	};
	'ads.get': {
		/** The ad ID. */
		ad_id: string;
	};
	'ads.update': {
		/** The ad ID. */
		ad_id: string;
		data: RedditAdsAdPatchInput;
	};
	'apps.getLastFiredAt': {
		/** The app ID. */
		app_id: string;
	};
	'apps.getSkanAvailability': {
		/** The app's iOS App Store ID. Providing only this value will only return the SKAN `campaign_quota`. */
		app_id: string;
		/** The ad group ID. Required to retrieve `ad_quota`. */
		ad_group_id?: string;
		/** The campaign ID. Required to retrieve `ad_group_quota`. */
		campaign_id?: string;
	};
	'businesses.get': {
		/** The business ID. */
		business_id: string;
	};
	'businesses.update': {
		/** The business ID. */
		business_id: string;
		data: {
			name?: RedditAdsName6Input;
			industry?: RedditAdsIndustryInput;
			country?: RedditAdsCountryInput;
			website_url?: RedditAdsWebsiteUrlInput;
			phone?: RedditAdsPhoneInput;
			primary_contact_id?: RedditAdsPrimaryContactIdInput;
			agency_affiliated?: RedditAdsAgencyAffiliatedInput;
		};
	};
	'adAccounts.listByBusiness': {
		/** The business ID. */
		business_id: string;
		/** Filter by ad account IDs. */
		ids?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
		/** The token for the page to retrieve. */
		page_token?: string;
	};
	'adAccounts.query': {
		/** The business ID. */
		business_id: string;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
		data: {
			/** Filter by ad account name and ID. Join multiple conditions with commas. Operators: `==` (exact match) and `=@` (partial match). */
			filter?: string | null;
			/** Filter by members (actors) with access in the business. */
			actors?: Array<RedditAdsActorInput> | null;
			/** Filter by user roles. Learn about [roles](https://business.reddithelp.com/s/article/Add-users-to-a-Reddit-Ads-account#user-role). */
			roles?: Array<RedditAdsComponentsEnumsRoleInput> | null;
			/** Filter by asset access. */
			assets?: Array<RedditAdsAssetInput> | null;
		};
	};
	'fundingInstruments.queryByBusiness': {
		/** The business ID. */
		business_id: string;
		/** Filter funding instruments by a value that matches any field in the response, including `name`, `id`, or `type`. */
		search?: string;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
		data: {
			/** Filter by the ID of the [partner business](https://business.reddithelp.com/s/article/partner-sharing) associated with the funding instrument. */
			partner_business_id?: string | null;
			/** Filter by funding instrument IDs. */
			funding_instrument_ids?: Array<string>;
			/** The funding instrument inclusion mode. Defaults to `ACTIVE`. */
			mode?: 'ACTIVE' | 'ALL';
		};
	};
	'pixels.listByBusiness': {
		/** The business ID. */
		business_id: RedditAdsComponentsSchemaBusinessIdInput;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'productCatalogs.list': {
		/** The business ID. */
		business_id: string;
	};
	'productCatalogs.create': {
		/** The business ID. */
		business_id: string;
		data: {
			name: RedditAdsName7Input;
			default_language: RedditAdsDefaultLanguageInput;
			default_currency: RedditAdsDefaultCurrencyInput;
			event_sources?: RedditAdsEventSourcesInput;
		};
	};
	'profiles.listByBusiness': {
		/** The business ID. */
		business_id: string;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'campaigns.get': {
		/** The campaign ID. */
		campaign_id: string;
	};
	'campaigns.update': {
		/** The campaign ID. */
		campaign_id: string;
		data: RedditAdsCampaignPatchInput;
	};
	'catalogImports.listIssues': {
		/** The catalog import ID. */
		import_id: string;
		/** Filter by a catalog import issue code. */
		code?: RedditAdsComponentsEnumsCatalogImportIssueCodeInput;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'catalogImports.getReport': {
		/** The catalog import ID. */
		import_id: string;
	};
	'forecasts.getChannelReach': {
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
		/** The number of days in the reach prediction window. */
		duration_days: 7 | 28;
		/** The targeted country. */
		geolocation: 'US' | 'CA' | 'GB';
		/** The minimum targeted age. Must be less than `max_age`. Defaults to `18`. */
		min_age?: number;
		/** The maximum targeted age. Must be greater than `min_age`. Defaults to `99`, representing ages 99 and older. */
		max_age?: number;
		/** The targeted gender. Defaults to `ALL`. */
		gender?: 'MALE' | 'FEMALE' | 'ALL';
	};
	'creativeAssetUploads.get': {
		/** The creative asset upload ID. */
		id: RedditAdsCreativeAssetUploadIdInput;
	};
	'creativeAssets.get': {
		/** The creative asset ID. */
		creative_asset_id: string;
	};
	'creativeAssets.update': {
		/** The creative asset ID. */
		creative_asset_id: string;
		data: RedditAdsAssetLibraryAssetChangesetInput;
	};
	'creativeAssets.delete': {
		/** The creative asset ID. */
		creative_asset_id: string;
	};
	'customAudiences.get': {
		/** The custom audience ID. */
		audience_id: string;
	};
	'customAudiences.delete': {
		/** The custom audience ID. */
		audience_id: string;
	};
	'customAudiences.updateUsers': {
		/** The custom audience ID. */
		audience_id: string;
		data: {
			action_type: RedditAdsComponentsEnumsCustomAudienceUpdateActionInput;
			/** Defines the column order for each row in `user_data`. */
			column_order: RedditAdsComponentsEnumsCustomAudienceSupportedSchemasInput;
			/** Rows of user identifiers. Each row must match `column_order`. */
			user_data: Array<Array<string>>;
		};
	};
	'dataDeletionJobs.get': {
		/** The unique ID for the data deletion job. */
		job_id: string;
	};
	'forecasts.suggestBid': {
		data: {
			/** The bid type. */
			bid_type?: RedditAdsBidType2Input;
			/** DEPRECATED: This field is no longer used. It will be ignored if provided. */
			attribution_type?: RedditAdsComponentsEnumsAttributionTypeInput;
			targeting?: RedditAdsComponentsSchemaTargetingInput;
			/** The goal value (microcurrency). When `goal_type` is either `LIFETIME_SPEND` or `DAILY_SPEND`, `goal_value` is required to return metrics other than `min_bid_value`. */
			goal_value?: number;
			goal_type?: RedditAdsComponentsEnumsGoalTypeInput;
			/** DEPRECATED: This field is no longer used. It will be ignored if provided. Use `data.duration.start_time` instead. */
			start_time?: string;
			/** DEPRECATED: This field is no longer used. It will be ignored if provided. Use `data.duration.end_time` instead. */
			end_time?: string;
			duration: {
				/** The start time ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
				start_time: string;
				/** The end time ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
				end_time?: string;
			};
			currency?: RedditAdsComponentsEnumsCurrencyInput;
			/** The ad account ID. */
			ad_account_id?: string;
			view_through_conversion_type?: RedditAdsComponentsEnumsViewThroughConversionTypeInput;
			campaign_objective?: RedditAdsObjectiveInput;
			use_catalog?: RedditAdsUseCatalogInput;
			is_campaign_budget_optimization?: RedditAdsIsCampaignBudgetOptimizationInput;
			bid_strategy?: RedditAdsBidStrategyInput;
			/** The ad group optimization goal to suggest bids for. */
			optimization_goal?: RedditAdsComponentsEnumsOptimizationGoalWithoutCustomEventInput | null;
		};
	};
	'fundingInstruments.listAllocations': {
		/** The funding instrument ID. */
		funding_instrument_id: string;
		/** The number of items to be returned by page. */
		page_size?: number;
		/** The token for the page to retrieve. */
		page_token?: string;
	};
	'posterJobs.create': {
		/** Input for poster generation jobs. */
		data: RedditAdsPosterJobSourceUrlInputInput;
	};
	'posterJobs.get': {
		/** The poster generation job ID returned by create. */
		id: string;
	};
	'industries.list': Record<string, never>;
	'me.get': Record<string, never>;
	'businesses.listMine': {
		/** Filter by the ID of the ad account the user has access to. */
		ad_account_id?: string;
		/** Filter by the business role the user has. */
		role?: RedditAdsComponentsEnumsBusinessRoleInput;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'pixels.sendConversionEvents': {
		/** The Pixel ID. */
		pixel_id: string;
		data: {
			/** The test ID provided in [Events Testing](https://ads.reddit.com/events-manager/testing). */
			test_id?: string;
			/** The [conversion events](https://business.reddithelp.com/s/article/supported-conversion-events) posting to the Pixel. */
			events: Array<RedditAdsPixelConversionEventInput>;
		};
	};
	'dataDeletionJobs.createForPixel': {
		/** The Pixel ID. */
		pixel_id: string;
		data: RedditAdsSubmitDataDeletionJobRequestDataInput;
	};
	'pixels.getLastFiredAt': {
		/** The Pixel ID. */
		pixel_id: string;
	};
	'posts.listCreativeAssets': {
		/** The post ID. */
		post_id: string;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'productCatalogs.get': {
		/** The product catalog ID. */
		catalog_id: string;
	};
	'productCatalogs.update': {
		/** The product catalog ID. */
		catalog_id: string;
		data: {
			name?: RedditAdsName7Input;
			event_sources?: RedditAdsEventSourcesInput;
		};
	};
	'productCatalogs.delete': {
		/** The product catalog ID. */
		catalog_id: string;
	};
	'catalogImports.list': {
		/** The product catalog ID. */
		catalog_id: string;
		/** Filter by product feed IDs. */
		feed_ids?: Array<string>;
		/** Filter by catalog import statuses. */
		statuses?: Array<RedditAdsStatus2Input>;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'productFeeds.list': {
		/** The product catalog ID. */
		catalog_id: string;
	};
	'productFeeds.create': {
		/** The product catalog ID. */
		catalog_id: string;
		data: RedditAdsProductFeedInput;
	};
	'productSets.list': {
		/** The product catalog ID. */
		catalog_id: string;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'productSets.create': {
		/** The product catalog ID. */
		catalog_id: string;
		data: RedditAdsProductSetInput;
	};
	'products.list': {
		/** The product catalog ID. */
		catalog_id: string;
		/** Filter by product IDs. */
		ids?: Array<string>;
		/** Filter by an approval decision. */
		approval_decision?: RedditAdsApprovalDecisionInput;
		/** Filter by a term. */
		search?: string;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'products.deleteMany': {
		/** The product catalog ID. */
		catalog_id: string;
		data: Array<string>;
	};
	'products.upsertMany': {
		/** The product catalog ID. */
		catalog_id: string;
		data: Array<{
			/** The product ID. */
			id?: string;
			/** The product title. */
			title?: string | null;
			/** The product description. */
			description?: string | null;
			/** The product price, including currency ([ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)). */
			price?: string | null;
			/** The product URL. */
			link?: string | null;
			/** The product's image URL. */
			image_link?: string | null;
			/** The product's item group ID. */
			item_group_id?: string | null;
			/** The product's sale price. */
			sale_price?: string | null;
			/** The date range when `sale_price` is effective ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). Provide 2 datetime values with time zone, separated by a forward slash (`/`). */
			sale_price_effective_date?: string | null;
			/** The merchant's product cost, including currency ([ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)). */
			cost_of_goods_sold?: string | null;
			/** The product's mobile landing page URL. */
			mobile_link?: string | null;
			/** The map of platform to platform-specific URL. */
			platform_specific_link?: {
				/** The URL of the product for Android. */
				android?: string | null;
				/** The URL of the product for iOS. */
				ios?: string | null;
			} | null;
			/** The product's image URL. */
			lifestyle_image_link?: string | null;
			/** The product's additional image URLs. */
			additional_image_links?: Array<string> | null;
			/** The product's merchant-defined category. */
			product_type?: string | null;
			/** The product's details. */
			product_detail?: string | null;
			/** The product's highlight. */
			product_highlight?: string | null;
			/** The product's Google product category. [See the full list of categories](https://www.google.com/basepages/producttype/taxonomy-with-ids.en-US.txt). */
			google_product_category?: string | null;
			/** The manufacturer brand. */
			brand?: string | null;
			/** The product's Global Trade Item Number (GTIN). */
			gtin?: string | null;
			/** The product's Manufacturer Part Number (MPN). */
			mpn?: string | null;
			/** The product's size. */
			size?: string | null;
			/** The size measurement system. */
			size_type?: string | null;
			/** The product's condition. */
			condition?: string | null;
			/** The product's color. */
			color?: string | null;
			/** The gender for which the product is intended. */
			gender?: string | null;
			/** The product's dominant material. */
			material?: string | null;
			/** The product's visible pattern. */
			pattern?: string | null;
			/** The target age group. */
			age_group?: string | null;
			/** Whether the product is intended for adults. */
			adult?: boolean | null;
			/** Whether the product is a part of a bundle. */
			is_bundle?: boolean | null;
			/** Custom text assigned to a product. Enables filtering and selection of products. */
			custom_label_0?: string | null;
			/** Custom text assigned to a product. Enables filtering and selection of products. */
			custom_label_1?: string | null;
			/** Custom text assigned to a product. Enables filtering and selection of products. */
			custom_label_2?: string | null;
			/** Custom text assigned to a product. Enables filtering and selection of products. */
			custom_label_3?: string | null;
			/** Custom text assigned to a product. Enables filtering and selection of products. */
			custom_label_4?: string | null;
			/** Custom number assigned to a product. Enables filtering and selection of products. */
			custom_number_0?: number | null;
			/** Custom number assigned to a product. Enables filtering and selection of products. */
			custom_number_1?: number | null;
			/** Custom number assigned to a product. Enables filtering and selection of products. */
			custom_number_2?: number | null;
			/** Custom number assigned to a product. Enables filtering and selection of products. */
			custom_number_3?: number | null;
			/** Custom number assigned to a product. Enables filtering and selection of products. */
			custom_number_4?: number | null;
			/** The product's expiration date ([ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html)). */
			expiration_date?: string | null;
			/** The average customer review rating. */
			average_review_rating?: string | null;
			/** The number of customer reviews. */
			number_of_ratings?: number | null;
			availability?: RedditAdsComponentsEnumsProductAvailabilityStatusInput;
		}>;
	};
	'productFeeds.get': {
		/** The product feed ID. */
		feed_id: string;
	};
	'productFeeds.update': {
		/** The product feed ID. */
		feed_id: string;
		data: RedditAdsProductFeedUpdateInput;
	};
	'productFeeds.delete': {
		/** The product feed ID. */
		feed_id: string;
	};
	'productSets.get': {
		/** The product set ID. */
		product_set_id: string;
	};
	'productSets.update': {
		/** The product set ID. */
		product_set_id: string;
		data: RedditAdsProductSetInput;
	};
	'productSets.delete': {
		/** The product set ID. */
		product_set_id: string;
	};
	'products.listBySet': {
		/** The product set ID. */
		product_set_id: string;
		/** Filter by product IDs. */
		ids?: Array<string>;
		/** Filter by an approval decision. */
		approval_decision?: RedditAdsApprovalDecisionInput;
		/** Filter by a term. */
		search?: string;
		/** Filter by an issue code. */
		issue_code?: RedditAdsComponentsEnumsCatalogProductIssueCodeInput;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
	'profiles.get': {
		/** The profile ID. */
		profile_id: string;
	};
	'creativeAssets.list': {
		/** The profile ID. */
		profile_id: string;
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
		/** Filter by mime types. */
		mime_type?: Array<
			| 'image/jpeg'
			| 'image/png'
			| 'image/gif'
			| 'image/webp'
			| 'video/mp4'
			| 'video/quicktime'
		>;
		/** Filter by a list of asset IDs. */
		creative_asset_ids?: Array<string>;
		/** Filter by aspect ratios. */
		aspect_ratios?: Array<
			'1:1' | '3:4' | '4:3' | '4:5' | '9:16' | '16:9' | '1.91:1' | 'CUSTOM'
		>;
		/** Filter by asset types. */
		types?: Array<'IMAGE' | 'VIDEO'>;
		/** Filter by asset name. */
		name?: string;
	};
	'creativeAssetUploads.list': {
		/** The profile ID. */
		profile_id: string;
		/** Upload IDs to poll for processing status. */
		id: Array<RedditAdsCreativeAssetUploadIdInput>;
	};
	'creativeAssetUploads.create': {
		/** The profile ID. */
		profile_id: string;
		data: Array<RedditAdsAssetLibraryNewCreativeAssetInput>;
	};
	'structuredPosts.list': {
		/** The profile ID. */
		profile_id: string;
		/** Filter by post IDs. */
		id?: Array<string>;
		/** Filter by post type. */
		type?: 'CAROUSEL' | 'IMAGE' | 'TEXT' | 'VIDEO';
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
		/** Filter by post source. */
		source?: 'ORGANIC' | 'PROMOTED';
	};
	'structuredPostJobs.create': {
		/** The ID of the profile to create a post for. */
		profile_id: string;
		data: RedditAdsStructuredPostInput;
	};
	'savedAudiences.get': {
		/** The saved audience ID. */
		saved_audience_id: string;
	};
	'savedAudiences.update': {
		/** The saved audience ID. */
		saved_audience_id: string;
		data: {
			name?: RedditAdsName5Input;
			status?: RedditAdsStatus3Input;
			targeting?: RedditAdsTargeting2Input;
			/** This field is deprecated and no longer used. It will be ignored if provided. */
			type?: RedditAdsType4Input;
		};
	};
	'structuredPostJobs.get': {
		/** The structured post creation job ID. */
		post_creation_job_id: string;
	};
	'structuredPosts.get': {
		/** The post ID. */
		post_id: string;
	};
	'structuredPosts.update': {
		/** The post ID. */
		post_id: string;
		data: RedditAdsStructuredPostUpdateInput;
	};
	'targeting.listCarriers': {
		/** The number of items to be returned by page. */
		page_size?: number;
		/** The token for the page to retrieve. */
		page_token?: string;
	};
	'targeting.listCommunities': {
		/** Filter by exact names. Separate each community with a comma. */
		names?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
		/** The token for the page to retrieve. */
		page_token?: string;
	};
	'targeting.searchCommunities': {
		/** Filter by name and topic. If left empty or excluded, it will return all subreddits. */
		query?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
		/** The token for the page to retrieve. */
		page_token?: string;
	};
	'targeting.listCommunitySuggestions': {
		/** Filter communities by topics. Terms should be separated by a comma. */
		names?: string;
		/** The website suggestions should relate to. */
		website_url?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
		/** The token for the page to retrieve. */
		page_token?: string;
	};
	'targeting.listDevices': {
		/** The number of items to be returned by page. */
		page_size?: number;
		/** The token for the page to retrieve. */
		page_token?: string;
	};
	'targeting.listGeolocations': {
		/** Filter by postal code geolocations (substring match). */
		postal_code?: string;
		/** Filter by city name (substring match). */
		cities_search?: string;
		/** Filter by country ([ISO 3166-1 alpha-2](https://www.iso.org/iso-3166-country-codes.html)). */
		country?: string;
	};
	'targeting.validateGeolocations': {
		data:
			| {
					geolocation_ids: Array<string>;
			  }
			| {
					cities: Array<string>;
			  };
	};
	'targeting.listInterests': Record<string, never>;
	'targeting.suggestKeywords': {
		data: {
			/** An array of terms to base keywords on. */
			seed_keywords: Array<string>;
		};
	};
	'targeting.validateKeywords': {
		data: {
			/** An array of keywords. */
			keywords: Array<string>;
		};
	};
	'targeting.listLanguages': {
		/** The number of items to be returned by page. */
		page_size?: number;
		/** The token for the page to retrieve. */
		page_token?: string;
	};
	'targeting.listThirdPartyAudiences': {
		/** The number of items to be returned by page. */
		page_size?: number;
		/** The token for the page to retrieve. */
		page_token?: string;
	};
	'thirdPartyTrackers.list': Record<string, never>;
	'timeZones.list': {
		/** The token for the page to retrieve. */
		page_token?: string;
		/** The number of items to be returned by page. */
		page_size?: number;
	};
};

export type RedditAdsOperationOutputs = {
	'adAccounts.get': {
		data?: RedditAdsAdAccountWithSpendCaps | null;
	};
	'adAccounts.update': {
		data?: RedditAdsAdAccountWithSpendCaps | null;
	};
	'adGroups.list': {
		data?: Array<RedditAdsAdGroup> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'adGroups.create': {
		data?: RedditAdsAdGroup | null;
	};
	'ads.list': {
		data?: Array<RedditAdsAd> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'ads.create': {
		data?: RedditAdsAd | null;
	};
	'apps.list': {
		data?: Array<RedditAdsApp> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'forecasts.plan': {
		data?: {
			audience?: RedditAdsAudienceAnalysis | null;
			/** An array of efficiency data objects representing how metrics change per budget. */
			curves?: Array<RedditAdsPlanningMetricsDataPoint> | null;
			current_plan_projections?: RedditAdsPlanningMetricsProjections | null;
		} | null;
	};
	'campaigns.list': {
		data?: Array<RedditAdsCampaign> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'campaigns.create': {
		data?: RedditAdsCampaign | null;
	};
	'customAudiences.list': {
		data?: Array<RedditAdsCustomAudienceBase> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'customAudiences.create': {
		data?: RedditAdsCustomAudience | null;
	};
	'dataDeletionJobs.create': {
		data?: RedditAdsDataDeletionJobStatus | null;
	};
	'forecasts.estimateAudience': {
		data?: {
			/** Estimated size of the overall reachable audience. */
			total_audience_size?: number | null;
			target_audience_range?: RedditAdsAudienceRange | null;
			/** Forecast ranges for weekly outcomes based on the provided campaign and ad group configurations. Only available outcomes are included. See [optimization goal options](https://ads-api.reddit.com/docs/v3/api/create-ad-group#optimization-goal-options) for how goals are grouped by campaign objective. */
			delivery_estimates?: {
				/** Estimated range of impressions. */
				impressions?: RedditAdsDeliveryEstimate | null;
				/** Estimated range of clicks. */
				clicks?: RedditAdsDeliveryEstimate | null;
				/** Estimated range of video views. */
				video_views?: RedditAdsDeliveryEstimate | null;
				/** Estimated range of conversions. */
				conversions?: RedditAdsDeliveryEstimate | null;
				/** Estimated range of users reached. */
				reach?: RedditAdsDeliveryEstimate | null;
				/** Estimated range of app installs. */
				installs?: RedditAdsDeliveryEstimate | null;
				/** Estimated range of post-install app events. */
				post_installs?: RedditAdsDeliveryEstimate | null;
			} | null;
		} | null;
	};
	'fundingInstruments.list': {
		data?: Array<RedditAdsFundingInstrument> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'adAccounts.listHistory': {
		data?: Array<RedditAdsAdAccountHistory> | null;
		pagination?: RedditAdsPaginationWithDetails | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'pixels.listByAdAccount': {
		data?: Array<RedditAdsPixel> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'profiles.listByAdAccount': {
		data?: Array<RedditAdsProfile> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'reports.run': {
		data?: RedditAdsReport | null;
		pagination?: RedditAdsPaginationWithDetails | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'savedAudiences.list': {
		data?: Array<RedditAdsSavedAudience> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'savedAudiences.create': {
		data?: RedditAdsSavedAudience | null;
	};
	'adGroups.get': {
		data?: RedditAdsAdGroup | null;
	};
	'adGroups.update': {
		data?: RedditAdsAdGroup | null;
	};
	'ads.get': {
		data?: RedditAdsAd | null;
	};
	'ads.update': {
		data?: RedditAdsAd | null;
	};
	'apps.getLastFiredAt': {
		data?: RedditAdsAppLastFiredAtReport | null;
	};
	'apps.getSkanAvailability': {
		data?: {
			campaign_quota?: RedditAdsSkadnetworkIdQuota | null;
			ad_group_quota?: RedditAdsSkadnetworkIdQuota | null;
			ad_quota?: RedditAdsSkadnetworkIdQuota | null;
		} | null;
	};
	'businesses.get': {
		data?: RedditAdsBusiness | null;
	};
	'businesses.update': {
		data?: RedditAdsBusiness | null;
	};
	'adAccounts.listByBusiness': {
		data?: Array<RedditAdsAdAccount> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'adAccounts.query': {
		data?: Array<RedditAdsAdAccount> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'fundingInstruments.queryByBusiness': {
		data?: Array<RedditAdsFundingInstrument> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'pixels.listByBusiness': {
		data?: Array<RedditAdsPixel> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'productCatalogs.list': {
		data?: Array<RedditAdsProductCatalog> | null;
	};
	'productCatalogs.create': {
		data?: RedditAdsProductCatalog | null;
	};
	'profiles.listByBusiness': {
		data?: Array<RedditAdsProfile> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'campaigns.get': {
		data?: RedditAdsCampaign | null;
	};
	'campaigns.update': {
		data?: RedditAdsCampaign | null;
	};
	'catalogImports.listIssues': {
		data?: Array<RedditAdsCatalogImportIssue> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'catalogImports.getReport': {
		data?: {
			/** When the report URL expires. */
			expires_at?: string | null;
		} | null;
	} & {
		/** The import report Reddit links to, fetched by the plugin (the link itself is not returned). Text reports come back in `text`, others base64 in `contentBase64`; a report too large to return inline has `contentOmitted` set. */
		report?: {
			contentBase64?: string | null;
			text?: string | null;
			contentType?: string | null;
			byteLength?: number | null;
			filename?: string | null;
			contentOmitted?: string | null;
			fileId?: string | null;
		} | null;
	};
	'forecasts.getChannelReach': {
		/** An array of objects, each representing estimated reach at a different impression level. */
		data?: Array<{
			/** The impression volume. */
			impressions?: number | null;
			/** The estimated human reach. */
			reach?: number | null;
		}> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'creativeAssetUploads.get': {
		data?: RedditAdsCreativeAssetUpload | null;
	};
	'creativeAssets.get': {
		data?: RedditAdsAssetLibraryAssetResult | null;
	};
	'creativeAssets.update': {
		data?: RedditAdsAssetLibraryAssetResult | null;
	};
	'creativeAssets.delete': {
		/** Reddit Ads accepted the call; it answered with no body. */
		success: true;
	};
	'customAudiences.get': {
		data?: RedditAdsCustomAudienceBase | null;
	};
	'customAudiences.delete': {
		/** Reddit Ads accepted the call; it answered with no body. */
		success: true;
	};
	'customAudiences.updateUsers': {
		/** Reddit Ads accepted the call; it answered with no body. */
		success: true;
	};
	'dataDeletionJobs.get': {
		data?: RedditAdsDataDeletionJobStatus | null;
	};
	'forecasts.suggestBid': {
		data?: RedditAdsBidSuggestion | null;
	};
	'fundingInstruments.listAllocations': {
		data?: Array<RedditAdsFundingInstrument> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'posterJobs.create': {
		data?: {
			/** The generated posters job ID. Use this value to poll for status and results. */
			id?: string | null;
			/** Initial job status after create. */
			status?: string | null;
		} | null;
	};
	'posterJobs.get': {
		data?: RedditAdsGeneratedPostersJob | null;
	};
	'industries.list': {
		data?: Array<RedditAdsComponentsSchemaIndustry> | null;
	};
	'me.get': {
		data?: RedditAdsGetMeResponseBody | null;
	};
	'businesses.listMine': {
		data?: Array<RedditAdsBusiness> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'pixels.sendConversionEvents': {
		data?: {
			/** A message summarizing the results of the processed conversion events. */
			message?: string | null;
		} | null;
	};
	'dataDeletionJobs.createForPixel': {
		data?: RedditAdsDataDeletionJobStatus | null;
	};
	'pixels.getLastFiredAt': {
		data?: RedditAdsLastFiredAtReport | null;
	};
	'posts.listCreativeAssets': RedditAdsListStructuredPostCreativeAssetsResponse & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'productCatalogs.get': {
		data?: RedditAdsProductCatalog | null;
	};
	'productCatalogs.update': {
		data?: RedditAdsProductCatalog | null;
	};
	'productCatalogs.delete': {
		/** Reddit Ads accepted the call; it answered with no body. */
		success: true;
	};
	'catalogImports.list': {
		data?: Array<RedditAdsCatalogImport> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'productFeeds.list': {
		data?: Array<RedditAdsProductFeed> | null;
	};
	'productFeeds.create': {
		data?: RedditAdsProductFeed | null;
	};
	'productSets.list': {
		data?: Array<RedditAdsProductSet> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'productSets.create': {
		data?: RedditAdsProductSet | null;
	};
	'products.list': {
		data?: Array<RedditAdsProduct> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'products.deleteMany': {
		data?: Record<string, string> | null;
	};
	'products.upsertMany': {
		data?: Array<
			| {
					/** The product creation status. */
					status?: string | null;
					product?: RedditAdsProduct | null;
			  }
			| {
					/** The product creation status. */
					status?: string | null;
					/** The list of product validation issues. */
					issues?: Array<{
						/** Where the validation error occurred. */
						field?: string | null;
						/** The validation error code. */
						code?: string | null;
						/** The human-readable message describing this validation error. */
						message?: string | null;
						/** The warning severity. */
						severity?: string | null;
					}> | null;
			  }
		> | null;
	};
	'productFeeds.get': {
		data?: RedditAdsProductFeed | null;
	};
	'productFeeds.update': {
		data?: RedditAdsProductFeed | null;
	};
	'productFeeds.delete': {
		/** Reddit Ads accepted the call; it answered with no body. */
		success: true;
	};
	'productSets.get': {
		data?: RedditAdsProductSet | null;
	};
	'productSets.update': {
		data?: RedditAdsProductSet | null;
	};
	'productSets.delete': {
		/** Reddit Ads accepted the call; it answered with no body. */
		success: true;
	};
	'products.listBySet': {
		data?: Array<RedditAdsProduct> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'profiles.get': {
		data?: RedditAdsProfile | null;
	};
	'creativeAssets.list': {
		/** The list of assets fetched. */
		data?: Array<RedditAdsAssetLibraryAssetResponse> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'creativeAssetUploads.list': {
		data?: Array<RedditAdsCreativeAssetUpload> | null;
	};
	'creativeAssetUploads.create': {
		data?: Array<RedditAdsCreativeAssetUploadCreateResponse> | null;
	};
	'structuredPosts.list': {
		data?: Array<RedditAdsStructuredPost> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'structuredPostJobs.create': {
		data?: RedditAdsStructuredPostCreationJob | null;
	};
	'savedAudiences.get': {
		data?: RedditAdsSavedAudience | null;
	};
	'savedAudiences.update': {
		data?: RedditAdsSavedAudience | null;
	};
	'structuredPostJobs.get': {
		data?:
			| (RedditAdsStructuredPostCreationJob & {
					/** The post ID. */
					post_id?: string | null;
					/** Why the job failed. */
					error_message?: string | null;
			  })
			| null;
	};
	'structuredPosts.get': {
		data?: RedditAdsStructuredPost | null;
	};
	'structuredPosts.update': {
		data?: RedditAdsStructuredPost | null;
	};
	'targeting.listCarriers': {
		data?: Array<RedditAdsCarrier> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'targeting.listCommunities': {
		data?: Array<RedditAdsCommunity> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'targeting.searchCommunities': {
		data?: Array<RedditAdsCommunity> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'targeting.listCommunitySuggestions': {
		data?: Array<RedditAdsCommunity> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'targeting.listDevices': {
		data?: Array<RedditAdsDevice> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'targeting.listGeolocations': {
		data?: Array<RedditAdsGeolocation> | null;
	};
	'targeting.validateGeolocations': {
		data?: Array<RedditAdsValidatedGeolocations> | null;
	};
	'targeting.listInterests': {
		data?: Array<RedditAdsInterest> | null;
	};
	'targeting.suggestKeywords': {
		data?: {
			/** Keyword suggestions and their monthly view counts. */
			keyword_suggestions?: Array<RedditAdsSuggestedKeyword> | null;
		} | null;
	};
	'targeting.validateKeywords': {
		data?: Array<RedditAdsValidatedKeyword> | null;
		/** The request ID. */
		request_id?: string | null;
	};
	'targeting.listLanguages': {
		data?: Array<RedditAdsLanguage> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'targeting.listThirdPartyAudiences': {
		data?: Array<RedditAdsThirdPartyAudience> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
	'thirdPartyTrackers.list': {
		data?: {
			/** Domains recognized for click tracking. */
			click_tracker_domains?: Array<string> | null;
			/** Domains recognized for impression tracking. */
			impression_tracker_domains?: Array<string> | null;
		} | null;
	};
	'timeZones.list': {
		data?: Array<RedditAdsTimeZone> | null;
		pagination?: RedditAdsPagination | null;
	} & {
		/** The `page.token` of `pagination.next_url`, to pass as `page_token` for the next page; null on the last page. Added by this plugin. */
		next_page_token?: string | null;
	};
};
