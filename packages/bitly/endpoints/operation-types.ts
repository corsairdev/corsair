// Generated from Bitly's OpenAPI spec (https://dev.bitly.com/v4/v4.json,
// fetched 2026-12-08); bitly-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type BitlyJsonValue =
	| null
	| boolean
	| number
	| string
	| BitlyJsonValue[]
	| { [key: string]: BitlyJsonValue | undefined };

export const BITLY_OPERATION_IDS = [
	'bitlinks.create',
	'bitlinks.delete',
	'bitlinks.expand',
	'bitlinks.get',
	'bitlinks.getAgenticTraffic',
	'bitlinks.getClicks',
	'bitlinks.getClicksSummary',
	'bitlinks.getEngagements',
	'bitlinks.getEngagementsSummary',
	'bitlinks.getMetricsByCity',
	'bitlinks.getMetricsByCountry',
	'bitlinks.getMetricsByDevice',
	'bitlinks.getMetricsByReferrer',
	'bitlinks.getMetricsByReferrerName',
	'bitlinks.getMetricsByReferringDomain',
	'bitlinks.getReferrersByDomain',
	'bitlinks.list',
	'bitlinks.listSorted',
	'bitlinks.shorten',
	'bitlinks.update',
	'bitlinks.updateMany',
	'bulkUploads.create',
	'bulkUploads.get',
	'bulkUploads.list',
	'campaigns.create',
	'campaigns.get',
	'campaigns.list',
	'campaigns.update',
	'channels.addBitlinks',
	'channels.create',
	'channels.get',
	'channels.list',
	'channels.update',
	'customBitlinks.create',
	'customBitlinks.get',
	'customBitlinks.getClicks',
	'customBitlinks.getClicksByDestination',
	'customBitlinks.update',
	'customDomains.create',
	'customDomains.get',
	'customDomains.getDns',
	'customDomains.list',
	'customDomains.update',
	'domains.getAgreements',
	'domains.listShortenable',
	'domains.purchase',
	'domains.search',
	'groups.createExport',
	'groups.get',
	'groups.getAgenticTrafficRollup',
	'groups.getClicks',
	'groups.getEngagementsOverTime',
	'groups.getFeatureUsage',
	'groups.getHistoricalUsage',
	'groups.getLinkClicksByCity',
	'groups.getLinkClicksByCountry',
	'groups.getLinkClicksByDevice',
	'groups.getLinkClicksByReferrer',
	'groups.getLinkClicksOverTime',
	'groups.getMetricsByCity',
	'groups.getMetricsByCountry',
	'groups.getMetricsByDevice',
	'groups.getMetricsByReferrer',
	'groups.getMetricsByReferringNetwork',
	'groups.getPreferences',
	'groups.getScansByCity',
	'groups.getScansByCountry',
	'groups.getScansOverTime',
	'groups.getShortenCounts',
	'groups.getTopLinksAndQrCodes',
	'groups.getTopLinksByClicks',
	'groups.getTopLinksByEngagement',
	'groups.getTopQrCodesByScans',
	'groups.list',
	'groups.listTags',
	'groups.update',
	'groups.updatePreferences',
	'oauthApps.get',
	'organizations.get',
	'organizations.getPlanLimits',
	'organizations.getShortenCounts',
	'organizations.getShortenCountsByGroup',
	'organizations.list',
	'qrCodes.create',
	'qrCodes.delete',
	'qrCodes.get',
	'qrCodes.getImage',
	'qrCodes.getScans',
	'qrCodes.getScansByBrowser',
	'qrCodes.getScansByCity',
	'qrCodes.getScansByCountry',
	'qrCodes.getScansByDeviceOs',
	'qrCodes.getScansSummary',
	'qrCodes.list',
	'qrCodes.redirect',
	'qrCodes.update',
	'qrCodes.updateMany',
	'qrCodes.upgradeToBitlink',
	'siteMetrics.getButtonClicksByCity',
	'siteMetrics.getButtonClicksByCountry',
	'siteMetrics.getButtonClicksByDevice',
	'siteMetrics.getButtonClicksOverTime',
	'siteMetrics.getCardDownloadsOverTime',
	'siteMetrics.getOverview',
	'siteMetrics.getTopButtons',
	'siteMetrics.getViewsByCity',
	'siteMetrics.getViewsByCountry',
	'siteMetrics.getViewsByDevice',
	'siteMetrics.getViewsByReferrer',
	'siteMetrics.getViewsOverTime',
	'sites.addImage',
	'sites.applyTemplate',
	'sites.clone',
	'sites.create',
	'sites.createBlock',
	'sites.createContainer',
	'sites.delete',
	'sites.deleteBlock',
	'sites.deleteRedirect',
	'sites.discardDraft',
	'sites.get',
	'sites.getLinkPerformance',
	'sites.getMetricsByCity',
	'sites.getMetricsByCountry',
	'sites.getMetricsByDevice',
	'sites.getMetricsByReferrer',
	'sites.getViews',
	'sites.getViewsSummary',
	'sites.list',
	'sites.listTemplates',
	'sites.prevalidateYoutubeVideo',
	'sites.publish',
	'sites.update',
	'sites.updateAppearance',
	'sites.updateBlock',
	'user.get',
	'user.getPlatformLimits',
	'user.update',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
	'webhooks.verify',
] as const;

export type BitlyOperationId = (typeof BITLY_OPERATION_IDS)[number];

export type BitlyBaseChannelBitlinkInput = {
	campaign_guid?: string;
	bitlink_id?: string;
};

export type BitlyBitlinkContentInput = {
	/** The bitlink ID (domain/hash) of the short link displayed on this block */
	bitlink_id?: string;
	/** Display title of the bitlink block, up to 255 characters */
	link_title?: string;
	/** Optional subtitle shown on the bitlink block, up to 255 characters */
	description?: string;
	/** Whether this bitlink block is pinned to the top of the site */
	is_pinned?: boolean;
	/** Public URL of the thumbnail image shown on this bitlink block */
	image_url?: string;
	/** GUID of the uploaded thumbnail image for this bitlink block */
	image_guid?: string;
	/** JSON-encoded crop rectangle for the thumbnail image, with Min and Max coordinates in the range 0-1 */
	crop?: string;
};

export type BitlyBitlySiteHeaderAppearanceInput = {
	banner_type?: BitlySiteBannerTypeInput;
	profile_image_size?: BitlySiteProfileImageSizeInput;
	profile_image_shape?: BitlySiteProfileImageShapeInput;
	profile_image_border_size?: BitlySiteProfileImageBorderSizeInput;
	profile_image_type?: BitlySiteProfileImageTypeInput;
	profile_image_location?: BitlySiteProfileImageLocationInput;
	profile_image_overflow?: boolean;
	text_location?: BitlySiteTextLocationInput;
	title_size?: BitlySiteTextSizeEnumInput;
	title_alignment?: BitlySiteTextAlignmentEnumInput;
	title_weight?: BitlySiteTextWeightEnumInput;
	title_border_type?: BitlySiteTextBorderTypeEnumInput;
	description_size?: BitlySiteTextSizeEnumInput;
	description_alignment?: BitlySiteTextAlignmentEnumInput;
	description_weight?: BitlySiteTextWeightEnumInput;
	description_border_type?: BitlySiteTextBorderTypeEnumInput;
	header_background_color?: string;
	banner_image_url?: string;
	header_style_preference?: BitlySiteStylePreferenceInput;
	banner_image_alignment?: BitlySiteImageAlignmentInput;
};

export type BitlyDeeplinkInput = {
	app_id?: string;
	app_uri_path?: string;
	install_url?: string;
	install_type?: BitlyInstallPreferenceInput;
};

export type BitlyDeeplinkRuleInput = {
	guid?: string;
	bitlink?: string;
	app_uri_path?: string;
	install_url?: string;
	app_guid?: string;
	os?: BitlyMobileOSInput;
	install_type?: BitlyInstallPreferenceInput;
	/** ISO timestamp */
	created?: string;
	/** ISO timestamp */
	modified?: string;
	brand_guid?: string;
};

export type BitlyDigitalBusinessCardContactInput = {
	contact_method: 'email' | 'phone' | 'location' | 'note' | 'website';
	method_type?:
		| 'no_label'
		| 'email'
		| 'work'
		| 'personal'
		| 'home'
		| 'other'
		| 'mobile'
		| 'direct'
		| 'main'
		| 'fax'
		| 'office'
		| 'address'
		| 'company'
		| 'homepage';
	value: string;
	sort_order: number;
	bitlink_id?: string;
};

export type BitlyDigitalBusinessCardContentInput = {
	digital_business_card_id?: string;
	link_title?: string;
	layout?: BitlyDigitalBusinessCardLayoutInput;
	first_name?: string;
	last_name?: string;
	pronouns?: string;
	company?: string;
	job_title?: string;
	contacts?: Array<BitlyDigitalBusinessCardContactInput>;
	download_enabled?: boolean;
	file?: {
		file_name: string;
		data: string;
	};
};

export type BitlyDigitalBusinessCardLayoutInput = 'button' | 'card' | 'inline';

/** Device type values for use in dynamic routing rules (device_match / device_exclude) */
export type BitlyDynamicRoutingDeviceEnumInput =
	| 'mobile'
	| 'tablet'
	| 'desktop';

/** Platform (OS) values for use in dynamic routing rules (os_match / os_exclude) */
export type BitlyDynamicRoutingPlatformEnumInput = 'ios' | 'android';

/** A dynamic routing rule that redirects traffic to a different destination based on user attributes. */
export type BitlyDynamicRoutingRuleInput = {
	/** The destination URL for requests matching this rule. */
	long_url?: string;
	/** ISO 3166-1 alpha-2 country codes that trigger this rule (e.g., ["US", "CA"]). */
	country_match?: Array<string>;
	/** ISO 3166-1 alpha-2 country codes that must NOT match for this rule to apply. */
	country_exclude?: Array<string>;
	/** ISO 3166-2 region codes that trigger this rule (e.g., ["US-CA", "CA-ON"]). */
	region_match?: Array<string>;
	/** ISO 3166-2 region codes that must NOT match for this rule to apply (e.g., ["US-CA", "CA-ON"]). */
	region_exclude?: Array<string>;
	/** Device types that trigger this rule (e.g., ["mobile", "tablet"]). */
	device_match?: Array<BitlyDynamicRoutingDeviceEnumInput>;
	/** Device types that must NOT match for this rule to apply. */
	device_exclude?: Array<BitlyDynamicRoutingDeviceEnumInput>;
	/** Operating systems that trigger this rule (e.g., ["ios", "android"]). */
	os_match?: Array<BitlyDynamicRoutingPlatformEnumInput>;
	/** Operating systems that must NOT match for this rule to apply. */
	os_exclude?: Array<BitlyDynamicRoutingPlatformEnumInput>;
};

/** Contains GS1 related metadata */
export type BitlyGS1MetadataInput = {
	/** A list of GS1 application identifiers and their values */
	values?: Array<BitlyGS1ValueInput>;
};

export type BitlyGS1ValueInput = {
	/** A valid GS1 application identifier, qualifier, attribute, etc. */
	key?: string;
	/** A syntactically correct value associated with the application identifier in the key field. */
	value?: string;
};

export type BitlyGradientColorInput = {
	/** A color in hexadecimal format to be used in one of the gradient's <stop> elements */
	color?: string;
	/** A number between 0-100 denoting the offset of the gradient color, interpreted as a percentage */
	offset?: number;
};

/** Search constraints used to resolve links or QR codes for export. Required for links_list and qr_codes_list. */
export type BitlyGroupExportFilterInput = {
	tags?: Array<string>;
	domain?: string;
	/** Filter by archive state. */
	archived?: 'on' | 'off' | 'both';
	/** Free-text search query. */
	query?: string;
	/** Include items created at or after this Unix timestamp (UTC). */
	created_after?: number;
	/** Include items created before this Unix timestamp (UTC). */
	created_before?: number;
	/** Filter links by campaign GUID. Ignored for qr_codes_list. */
	campaign_guid?: string;
};

export type BitlyImageCommonInput = {
	image_guid?: string;
	image_url?: string;
	crop?: string;
};

export type BitlyImageContentInput = BitlyImageCommonInput & {
	aspect_ratio?: string;
	link_title?: string;
	description?: string;
	bitlink_id?: string;
};

export type BitlyInstallPreferenceInput =
	| 'no_install'
	| 'auto_install'
	| 'promote_install';

export type BitlyMobileOSInput = 'ios' | 'android';

export type BitlyQRCodeBrandingInput = {
	/** A boolean that determines if the QR code should have the bitly brand in its bottom right corner */
	bitly_brand?: boolean;
};

/** Represents one corner, both inner and outer, of a QR code, with color and shape values */
export type BitlyQRCodeCornerInput = {
	/** The inner color of a corner of the QR code in hex code format */
	inner_color?: string;
	/** The outer color of a corner of the QR code in hex code format */
	outer_color?: string;
	/** The shape one of the QR code's corners should take */
	shape?:
		| 'standard'
		| 'slightly_round'
		| 'rounded'
		| 'extra_round'
		| 'leaf'
		| 'leaf_inner'
		| 'leaf_outer'
		| 'target'
		| 'concave';
};

/** An object representing all three corners of the QR code. The corners corresponding to each property are: corner_1 = top left, corner_2 = top right, and corner_3 = bottom right */
export type BitlyQRCodeCornersInput = {
	corner_1?: BitlyQRCodeCornerInput;
	corner_2?: BitlyQRCodeCornerInput;
	corner_3?: BitlyQRCodeCornerInput;
};

/** Options for customizing a QR Code's appearance */
export type BitlyQRCodeCustomizationsPublicInput = {
	/** The QR code's background color in hex code format with values for alpha channel */
	background_color?: string;
	/** The QR code's dot pattern color in hex code format */
	dot_pattern_color?: string;
	dot_pattern_type?: BitlyQRCodeDotPatternTypeInput;
	corners?: BitlyQRCodeCornersInput;
	gradient?: BitlyQRCodeGradientInput;
	background_gradient?: BitlyQRCodeGradientInput;
	logo?: BitlyQRCodeLogoPublicInput;
	frame?: BitlyQRCodeFrameRequestInput;
	text?: BitlyQRCodeTextInput;
	branding?: BitlyQRCodeBrandingInput;
	spec_settings?: BitlyQRCodeSpecSettingsPublicInput;
};

export type BitlyQRCodeDestinationInput = {
	bitlink_id?: string;
	long_url?: string;
	site_id?: string;
};

export type BitlyQRCodeDotPatternTypeInput =
	| 'standard'
	| 'circle'
	| 'block'
	| 'blob'
	| 'rounded'
	| 'vertical'
	| 'horizontal'
	| 'triangle'
	| 'heart'
	| 'star'
	| 'diamond';

export type BitlyQRCodeFrameRequestInput = {
	/** The unique id of the selected frame */
	id: BitlyQRCodeFrameTypeInput;
	/** An object of named colors denoting which color should go to which area of the frame */
	colors?: {
		/** The primary color of the frame in hex code format */
		primary?: string;
		/** The secondary color of the frame in hex code format */
		secondary?: string;
		/** The background color of the frame in hex code format */
		background?: string;
	};
	/** The text to be inserted into the QR code's frame */
	text?: {
		primary?: BitlyTextInput;
		secondary?: BitlyTextInput;
	};
};

export type BitlyQRCodeFrameTypeInput =
	| 'none'
	| 'border_only'
	| 'text_bottom'
	| 'tooltip_bottom'
	| 'arrow'
	| 'text_top'
	| 'text_bottom_in_frame'
	| 'script'
	| 'text_top_and_bottom'
	| 'url'
	| 'instagram';

export type BitlyQRCodeGradientInput = {
	/** The style of the gradient. Can be either linear or radial. */
	style?: 'no_gradient' | 'linear' | 'radial';
	/** The angle by which the gradient will be rotated. Only applies to linear gradients. */
	angle?: number;
	/** The list of hex colors and their offsets to be used in the gradient. */
	colors?: Array<BitlyGradientColorInput>;
	/** Ignore gradient mask on corners */
	exclude_corners?: boolean;
};

export type BitlyQRCodeLogoPublicInput = {
	/** A GUID for an image uploaded to Bitly */
	image_guid?: string;
};

/** The QR code's editable spec settings, which for now is just the error correction */
export type BitlyQRCodeSpecSettingsPublicInput = {
	/** The amount of error correction that the QR code was generated with */
	error_correction?: number;
};

/** Contains the center, top, and bottom text to be used in the QR code */
export type BitlyQRCodeTextInput = {
	center?: BitlyTextInput;
	top?: BitlyTextInput;
	bottom?: BitlyTextInput;
};

/** Enum of banner type options on a Bitly Site */
export type BitlySiteBannerTypeInput =
	| 'none'
	| 'hero'
	| 'rounded_up'
	| 'gradient'
	| 'square'
	| 'frame';

/** Block types that can be created directly (grid and carousel are created as containers) */
export type BitlySiteBlockCreateTypeEnumInput =
	| 'bitlink'
	| 'social'
	| 'youtubeVideo'
	| 'image'
	| 'digital_business_card'
	| 'text_block';

/** Available container types */
export type BitlySiteContainerTypeEnumInput = 'carousel' | 'grid';

export type BitlySiteContentUnionInput =
	| BitlyBitlinkContentInput
	| BitlyYoutubeVideoRequestInput
	| BitlySocialContentInput
	| BitlyImageContentInput
	| BitlyDigitalBusinessCardContentInput
	| BitlyTextBlockContentInput;

/** Available image alignment types for Site background images */
export type BitlySiteImageAlignmentInput = 'stretch' | 'fit' | 'repeat';

/** Enum of profile image border sizes on a Bitly Site */
export type BitlySiteProfileImageBorderSizeInput =
	| 'none'
	| 'xs'
	| 'sm'
	| 'med'
	| 'lg';

/** Enum of the profile image locations available on a Bitly Site */
export type BitlySiteProfileImageLocationInput = 'left' | 'center' | 'right';

/** Enum of profile image shapes on a Bitly Site */
export type BitlySiteProfileImageShapeInput =
	| 'round'
	| 'rounded_square'
	| 'square';

/** Enum of profile image sizes on a Bitly Site */
export type BitlySiteProfileImageSizeInput = 'xs' | 'sm' | 'med' | 'lg' | 'xl';

/** Enum of the profile image type options on a Bitly Site */
export type BitlySiteProfileImageTypeInput = 'single' | 'repeating';

/** Enum of style preference values on a Bitly Site */
export type BitlySiteStylePreferenceInput = 'custom' | 'theme' | 'image';

/** Enum of text alignment values on a Bitly Site */
export type BitlySiteTextAlignmentEnumInput = 'start' | 'center';

/** Enum of border type values on a Bitly Site */
export type BitlySiteTextBorderTypeEnumInput =
	| 'none'
	| 'below'
	| 'above_and_below';

/** Enum of the available text locations on a Bitly Site */
export type BitlySiteTextLocationInput = 'top' | 'contain' | 'bottom';

/** Enum of text sizes on a Bitly Site */
export type BitlySiteTextSizeEnumInput = 'xs' | 'sm' | 'med' | 'lg';

/** Enum of text sizes on a Bitly Site */
export type BitlySiteTextWeightEnumInput = 'regular' | 'bold' | 'semi_bold';

export type BitlySocialContentInput = {
	url?: string;
	channel?: string;
};

/** An object describing text with color */
export type BitlyTextInput = {
	/** The text to be used */
	content: string;
	/** The color of the text in hex code format */
	color?: string;
};

export type BitlyTextBlockAppearanceRequestInput = {
	background_color?: string;
	text_color?: string;
	alignment?: BitlyTextBlockAppearanceRequestAlignmentEnumInput;
	font_size?: BitlyTextBlockAppearanceRequestFontSizeEnumInput;
	text_block_style?: BitlyTextBlockStyleInput;
};

export type BitlyTextBlockAppearanceRequestAlignmentEnumInput =
	| 'left'
	| 'center'
	| 'right'
	| 'justified';

export type BitlyTextBlockAppearanceRequestFontSizeEnumInput =
	| 'small'
	| 'medium'
	| 'large'
	| 'extra_large';

export type BitlyTextBlockContentInput = {
	text?: string;
};

export type BitlyTextBlockStyleInput = {
	bold?: boolean;
	italic?: boolean;
	underline?: boolean;
};

/** the unit of time queried for (minute, hour, day, week, month) */
export type BitlyTimeUnitInput = 'minute' | 'hour' | 'day' | 'week' | 'month';

/** the unit of time queried for (day, week, month) */
export type BitlyTimeUnitDWMInput = 'day' | 'week' | 'month';

export type BitlyYoutubeVideoRequestInput = {
	video_url?: string;
	thumbnail_url?: string;
	link_title?: string;
	domain?: string;
};

export type BitlyAddChannelBitlinksResponse = {
	/** The GUID of the channel the bitlinks were added to. */
	channel_guid?: string | null;
	/** The GUID of the campaign the bitlinks are associated with on this channel. */
	campaign_guid?: string | null;
	/** Bitlink IDs now associated with the channel. */
	bitlinks?: Array<string> | null;
};

export type BitlyAggregateClicksForBitlinks = {
	unit_reference?: string | null;
	unit?: string | null;
	units?: number | null;
	info?: string | null;
	clicks?: Array<BitlyClicksForAggregate> | null;
};

export type BitlyAggregateClicksForBitlinksByCitiesFacet = {
	unit_reference?: string | null;
	unit?: string | null;
	units?: number | null;
	info?: string | null;
	facet?: string | null;
	totals_for_time_period?: Array<BitlyClicksByCitiesFacet> | null;
};

export type BitlyAggregateClicksForBitlinksByFacet = {
	unit_reference?: string | null;
	unit?: string | null;
	units?: number | null;
	info?: string | null;
	facet?: string | null;
	totals_for_time_period?: Array<BitlyClicksByFacet> | null;
};

export type BitlyBSDSearchResult = {
	/** an available domain. An internationalized domain is returned in Unicode. */
	domain?: string | null;
};

export type BitlyBSDSearchResults = {
	results?: Array<BitlyBSDSearchResult> | null;
	input_domain?: BitlyInputDomain | null;
};

export type BitlyBSDsResponse = {
	bsds?: Array<string> | null;
};

export type BitlyBaseChannel = {
	name?: string | null;
	guid?: string | null;
	/** ISO TIMESTAMP */
	created?: string | null;
	/** ISO_TIMESTAMP */
	modified?: string | null;
	group_guid?: string | null;
};

export type BitlyBaseMetrics = {
	unit?: string | null;
	units?: number | null;
	facet?: string | null;
	unit_reference?: string | null;
};

export type BitlyBaseScanMetrics = {
	unit?: string | null;
	units?: number | null;
	facet?: string | null;
	unit_reference?: string | null;
};

export type BitlyBitlinkBody = BitlyHasReferences & BitlyBitlinkUpdate;

export type BitlyBitlinkScans = {
	scans?: Array<BitlyQRScans> | null;
	units?: number | null;
	unit?: string | null;
	unit_reference?: string | null;
};

export type BitlyBitlinkScansSummary = {
	total_scans?: number | null;
	units?: number | null;
	unit?: string | null;
	unit_reference?: string | null;
};

export type BitlyBitlinkUpdate = {
	link?: string | null;
	id?: string | null;
	long_url?: string | null;
	title?: string | null;
	archived?: boolean | null;
	created_at?: string | null;
	created_by?: string | null;
	client_id?: string | null;
	/** list of previously edited backhalfs for the bitlink - these are in reverse chronological order, with the most recently edited backhalf first */
	custom_bitlinks?: Array<string> | null;
	tags?: Array<string> | null;
	launchpad_ids?: Array<string> | null;
	/** a list of qr code ids that are associated with this bitlink */
	qr_code_ids?: Array<string> | null;
	deeplinks?: Array<BitlyDeeplinkRule> | null;
	is_deleted?: boolean | null;
	campaign_ids?: Array<string> | null;
	/** Optional expiration timestamp for the bitlink (e.g., 2025-01-28T14:30:00+0000) */
	expiration_at?: string | null;
	/** Dynamic routing rules for this bitlink. Only present when at least one rule is configured. */
	dynamic_routing?: Array<BitlyDynamicRoutingRule> | null;
};

export type BitlyBitlinks = {
	links?: Array<BitlyBitlinkBody> | null;
	pagination?: BitlyBitlinksPagination | null;
};

export type BitlyBitlinksPagination = {
	next?: string | null;
	search_after?: string | null;
	size?: number | null;
};

export type BitlyBitlySite = {
	site_guid?: string | null;
	group_guid?: string | null;
	status?: string | null;
	is_edited?: boolean | null;
	url?: string | null;
	content?: BitlyBitlySiteContent | null;
	appearance?: BitlyBitlySiteAppearance | null;
	button_count?: number | null;
	last_published?: string | null;
	created?: string | null;
	modified?: string | null;
	qr_code_id?: string | null;
	redirects?: Array<BitlySiteRedirects> | null;
};

export type BitlyBitlySiteAppearance = {
	layout_v2?: number | null;
	header_appearance?: BitlyBitlySiteHeaderAppearance | null;
	theme_id?: number | null;
	hide_bitly_logo?: boolean | null;
	layout?: string | null;
	font?: string | null;
	style_preference?: BitlySiteStylePreference | null;
	background_color?: string | null;
	bottom_background_color?: string | null;
	text_color?: string | null;
	description_color?: string | null;
	background_preference?: string | null;
	background_image_alignment?: BitlySiteImageAlignment | null;
	background_image_url?: string | null;
	background_image_guid?: string | null;
	avatar_image_url?: string | null;
	avatar_image_guid?: string | null;
	default_button_background_color?: string | null;
	default_button_text_color?: string | null;
	default_button_shape?: (string | number) | null;
	default_button_shadow?: (string | number) | null;
	default_social_icon_color?: string | null;
	default_social_icon_layout?: string | null;
	default_social_icon_position?: string | null;
};

export type BitlyBitlySiteContent = {
	display_name?: string | null;
	description?: string | null;
};

export type BitlyBitlySiteHeaderAppearance = {
	banner_type?: BitlySiteBannerType | null;
	profile_image_size?: BitlySiteProfileImageSize | null;
	profile_image_shape?: BitlySiteProfileImageShape | null;
	profile_image_border_size?: BitlySiteProfileImageBorderSize | null;
	profile_image_type?: BitlySiteProfileImageType | null;
	profile_image_location?: BitlySiteProfileImageLocation | null;
	profile_image_overflow?: boolean | null;
	text_location?: BitlySiteTextLocation | null;
	title_size?: BitlySiteTextSizeEnum | null;
	title_alignment?: BitlySiteTextAlignmentEnum | null;
	title_weight?: BitlySiteTextWeightEnum | null;
	title_border_type?: BitlySiteTextBorderTypeEnum | null;
	description_size?: BitlySiteTextSizeEnum | null;
	description_alignment?: BitlySiteTextAlignmentEnum | null;
	description_weight?: BitlySiteTextWeightEnum | null;
	description_border_type?: BitlySiteTextBorderTypeEnum | null;
	header_background_color?: string | null;
	banner_image_url?: string | null;
	header_style_preference?: BitlySiteStylePreference | null;
	banner_image_alignment?: BitlySiteImageAlignment | null;
};

/** A Bitly Site plus its content blocks. Returned by getSite; the blocks field is only present when the request sets include_blocks to true. */
export type BitlyBitlySiteWithBlocks = BitlyBitlySite & {
	/** The site's draft content blocks, ordered by container and then by sort order within that container. Blocks nested inside a grid or carousel carry that container's ID in container_id. The field is absent unless include_blocks is true, and is an empty array when the site has no blocks. Blocks… */
	blocks?: Array<BitlySiteBlock> | null;
};

export type BitlyBitlySites = {
	group_guid?: string | null;
	sites?: Array<BitlyBitlySite> | null;
	pagination?: BitlyMicrositePagination | null;
};

export type BitlyBlockContentDigitalBusinessCard = {
	digital_business_card_id?: string | null;
	layout?: BitlyDigitalBusinessCardLayout | null;
	first_name?: string | null;
	last_name?: string | null;
	job_title?: string | null;
	company?: string | null;
	pronouns?: string | null;
	contacts?: Array<BitlyDigitalBusinessCardContact> | null;
	download_enabled?: boolean | null;
};

export type BitlyBlockContentSocial = {
	channel?: string | null;
	channel_url?: string | null;
};

export type BitlyBlockContentYoutube = {
	thumbnail_url?: string | null;
};

export type BitlyBulkUpdate = {
	links?: Array<string> | null;
};

export type BitlyCampaign = BitlyHasReferences & {
	guid?: string | null;
	group_guid?: string | null;
	created_by?: string | null;
	name?: string | null;
	description?: string | null;
	/** ISO timestamp */
	created?: string | null;
	/** ISO timestamp */
	modified?: string | null;
};

export type BitlyCampaigns = {
	campaigns?: Array<BitlyCampaign> | null;
};

export type BitlyChannel = BitlyBaseChannel & BitlyHasReferences;

export type BitlyChannels = {
	channels?: Array<BitlyChannel> | null;
};

export type BitlyCityMetric = {
	clicks?: number | null;
	city?: string | null;
	subregion?: string | null;
	region?: string | null;
	country?: string | null;
};

export type BitlyCityMetrics = BitlyBaseMetrics & {
	metrics?: Array<BitlyCityMetric> | null;
	other_metrics?: BitlyOtherMetrics | null;
};

export type BitlyCityScanMetric = {
	scans?: number | null;
	city?: string | null;
	subregion?: string | null;
	region?: string | null;
	country?: string | null;
};

export type BitlyCityScanMetrics = BitlyBaseScanMetrics & {
	metrics?: Array<BitlyCityScanMetric> | null;
	other_metrics?: BitlyOtherScanMetrics | null;
};

export type BitlyClickLink = {
	clicks?: number | null;
	id?: string | null;
};

export type BitlyClickMetric = {
	clicks?: number | null;
	value?: string | null;
};

export type BitlyClickMetrics = BitlyBaseMetrics & {
	metrics?: Array<BitlyClickMetric> | null;
};

export type BitlyClicks = {
	link_clicks?: Array<BitlyLinkClicks> | null;
	units?: number | null;
	unit?: string | null;
	unit_reference?: string | null;
};

export type BitlyClicksByCitiesFacet = {
	city?: string | null;
	clicks?: number | null;
	region?: string | null;
	subregion?: string | null;
	country?: string | null;
};

export type BitlyClicksByFacet = {
	value?: string | null;
	clicks?: number | null;
};

export type BitlyClicksForAggregate = {
	date?: (string | number) | null;
	clicks?: number | null;
};

export type BitlyClicksSummary = {
	total_clicks?: number | null;
	units?: number | null;
	unit?: string | null;
	unit_reference?: string | null;
};

export type BitlyCountItem = {
	ts?: string | null;
	count?: number | null;
};

export type BitlyCustomBitlink = {
	custom_bitlink?: string | null;
	bitlink?: BitlyBitlinkBody | null;
	bitlink_history?: Array<BitlyCustomBitlinkHistory> | null;
};

export type BitlyCustomBitlinkHistory = {
	group_guid?: string | null;
	keyword?: string | null;
	bsd?: string | null;
	hash?: string | null;
	login?: string | null;
	long_url?: string | null;
	created?: string | null;
	first_created?: string | null;
	deactivated?: string | null;
	is_active?: boolean | null;
};

/** information about given custom domain */
export type BitlyCustomDomainBody = {
	custom_domain?: string | null;
	is_active?: boolean | null;
	group_guids?: Array<string> | null;
	ssl_configuration_error?: string | null;
	configuration_last_check_ts?: string | null;
	root_redirect?: string | null;
	https_bitlinks?: boolean | null;
	ssl_autoconfigure_error?: boolean | null;
	https_enabled?: boolean | null;
	hsts_enabled?: boolean | null;
	/** ISO_TIMESTAMP */
	created?: string | null;
	wildcard_redirect?: string | null;
	validation_status?: string | null;
	validation_error?: string | null;
	deeplink_apps?: Array<BitlyMinimalDeeplinkApp> | null;
	upgrade_insecure_requests?: boolean | null;
	ssl_cert?: BitlyPublicSSLCert | null;
};

export type BitlyCustomDomains = {
	custom_domains?: Array<BitlyCustomDomainBody> | null;
};

export type BitlyDeeplinkRule = {
	guid?: string | null;
	bitlink?: string | null;
	app_uri_path?: string | null;
	install_url?: string | null;
	app_guid?: string | null;
	os?: BitlyMobileOS | null;
	install_type?: BitlyInstallPreference | null;
	/** ISO timestamp */
	created?: string | null;
	/** ISO timestamp */
	modified?: string | null;
	brand_guid?: string | null;
};

export type BitlyDeletedLink = {
	id?: string | null;
};

export type BitlyDeletedQRCode = {
	id?: string | null;
};

export type BitlyDeviceMetric = {
	clicks?: number | null;
	device_type?: string | null;
};

export type BitlyDeviceMetrics = BitlyBaseMetrics & {
	metrics?: Array<BitlyDeviceMetric> | null;
};

export type BitlyDigitalBusinessCardContact = {
	contact_method?: string | null;
	method_type?: string | null;
	value?: string | null;
	sort_order?: number | null;
	bitlink_id?: string | null;
};

export type BitlyDigitalBusinessCardLayout = string;

export type BitlyDomainAgreement = {
	agreement_key?: string | null;
	content?: string | null;
	title?: string | null;
	url?: string | null;
};

export type BitlyDomainAgreements = {
	domain_agreements?: Array<BitlyDomainAgreement> | null;
};

export type BitlyDomainDNS = {
	/** the requested domain. An internationalized domain is returned in Unicode. */
	domain?: string | null;
	/** the detected DNS provider for the requested domain */
	dns_provider?: string | null;
	/** the type of DNS record returned */
	type?: string | null;
	/** the records returned by the lookup */
	records?: Array<string> | null;
	/** The records to create at your registrar for the domain to verify. A root domain needs the A records. A subdomain needs the CNAME record. */
	required_records?: Array<{
		/** the DNS record type to create */
		type?: string | null;
		/** the record name at your registrar, where @ means the root of the zone */
		host?: string | null;
		/** what the record points to */
		value?: string | null;
	}> | null;
	/** whether the returned records represent a valid configuration */
	records_valid?: boolean | null;
};

/** custom domain in validation queue */
export type BitlyDomainValidate = {
	organization_guid?: string | null;
	custom_domain?: string | null;
	domain?: string | null;
	subdomain?: string | null;
	group_guids?: Array<string> | null;
	prevalidate?: boolean | null;
};

/** Device type values for use in dynamic routing rules (device_match / device_exclude) */
export type BitlyDynamicRoutingDeviceEnum = string;

/** Platform (OS) values for use in dynamic routing rules (os_match / os_exclude) */
export type BitlyDynamicRoutingPlatformEnum = string;

/** A dynamic routing rule that redirects traffic to a different destination based on user attributes. */
export type BitlyDynamicRoutingRule = {
	/** The destination URL for requests matching this rule. */
	long_url?: string | null;
	/** ISO 3166-1 alpha-2 country codes that trigger this rule (e.g., ["US", "CA"]). */
	country_match?: Array<string> | null;
	/** ISO 3166-1 alpha-2 country codes that must NOT match for this rule to apply. */
	country_exclude?: Array<string> | null;
	/** ISO 3166-2 region codes that trigger this rule (e.g., ["US-CA", "CA-ON"]). */
	region_match?: Array<string> | null;
	/** ISO 3166-2 region codes that must NOT match for this rule to apply (e.g., ["US-CA", "CA-ON"]). */
	region_exclude?: Array<string> | null;
	/** Device types that trigger this rule (e.g., ["mobile", "tablet"]). */
	device_match?: Array<BitlyDynamicRoutingDeviceEnum> | null;
	/** Device types that must NOT match for this rule to apply. */
	device_exclude?: Array<BitlyDynamicRoutingDeviceEnum> | null;
	/** Operating systems that trigger this rule (e.g., ["ios", "android"]). */
	os_match?: Array<BitlyDynamicRoutingPlatformEnum> | null;
	/** Operating systems that must NOT match for this rule to apply. */
	os_exclude?: Array<BitlyDynamicRoutingPlatformEnum> | null;
};

export type BitlyEmail = {
	email?: string | null;
	is_primary?: boolean | null;
	is_verified?: boolean | null;
};

export type BitlyEngagement = {
	lib_button_clicks?: number | null;
	clicks?: number | null;
	scans?: number | null;
};

/** Engagement-count subtotal for a single bitlink or decoupled QR code. The `id` references either a bitlink (`<domain>/<hash>`) or a QR code guid, and `engagements` is the combined count of bitlink clicks or QR code scans for that entity. */
export type BitlyEngagementSubtotal = {
	engagements?: number | null;
	id?: string | null;
};

export type BitlyEngagements = {
	engagement_count?: number | null;
	engagements?: BitlyEngagement | null;
	date?: string | null;
};

export type BitlyExpandedBitlink = {
	link?: string | null;
	id?: string | null;
	long_url?: string | null;
	/** The list of destination URLs for this bitlink, including the default long URL and any dynamically routed destination URLs. */
	long_urls?: Array<string> | null;
	created_at?: string | null;
};

/** Contains GS1 related metadata */
export type BitlyGS1Metadata = {
	/** A list of GS1 application identifiers and their values */
	values?: Array<BitlyGS1Value> | null;
};

export type BitlyGS1Value = {
	/** A valid GS1 application identifier, qualifier, attribute, etc. */
	key?: string | null;
	/** A syntactically correct value associated with the application identifier in the key field. */
	value?: string | null;
};

export type BitlyGradientColor = {
	/** A color in hexadecimal format to be used in one of the gradient's <stop> elements */
	color?: string | null;
	/** A number between 0-100 denoting the offset of the gradient color, interpreted as a percentage */
	offset?: number | null;
};

export type BitlyGroup = BitlyHasReferences & {
	name?: string | null;
	guid?: string | null;
	created?: string | null;
	modified?: string | null;
	is_active?: boolean | null;
	role?: string | null;
	organization_guid?: string | null;
	bsds?: Array<string> | null;
};

export type BitlyGroupBitlinksCountRollup = {
	unit?: string | null;
	units?: number | null;
	unit_reference?: string | null;
	total_clicks?: number | null;
};

export type BitlyGroupClicks = {
	unit?: string | null;
	units?: number | null;
	unit_reference?: string | null;
	data?: Array<BitlyCountItem> | null;
};

export type BitlyGroupConsumableFeatureUsage = {
	name?: string | null;
	description?: string | null;
	count?: number | null;
};

export type BitlyGroupExportResponse = {
	export_type?: string | null;
	/** Suggested download filename for the CSV. */
	filename?: string | null;
	media_type?: string | null;
	/** Number of data rows in the CSV (excluding the header row). */
	row_count?: number | null;
	column_count?: number | null;
	/** CSV column headers in order. */
	columns?: Array<string> | null;
	/** Size of the raw CSV bytes before base64 encoding. */
	size_bytes?: number | null;
	/** CSV file as a data:text/csv;base64,... URI. */
	data_uri?: string | null;
	/** Metrics window start (Unix seconds) when metrics are included in the export. */
	unix_from?: number | null;
	/** Metrics window end (Unix seconds) when metrics are included in the export. */
	unix_to?: number | null;
	/** True when the match set exceeded the per-request row cap and only the first cap rows were exported. */
	truncated?: boolean | null;
};

export type BitlyGroupFeatureUsage = {
	/** the group's guid */
	group_guid?: string | null;
	/** an array of all of the group's consumable feature usage */
	limit_usage?: Array<BitlyGroupConsumableFeatureUsage> | null;
};

export type BitlyGroupHistoricalUsage = {
	/** the group's guid */
	group_guid?: string | null;
	/** A unit of time (day, week, or month) */
	unit?: string | null;
	/** Start date (format "2006-01-02") of the historical usage */
	start_date?: string | null;
	/** End date (format "2006-01-02") of the historical usage */
	end_date?: string | null;
	/** an array of all of the group's historical feature usage */
	historical_limit_usage?: Array<BitlyHistoricalFeatureUsage> | null;
};

export type BitlyGroupPreferences = {
	group_guid?: string | null;
	domain_preference?: string | null;
};

export type BitlyGroups = {
	groups?: Array<BitlyGroup> | null;
};

export type BitlyHasReferences = {
	references?: Record<string, string> | null;
};

export type BitlyHistoricalFeatureUsage = {
	/** feature name */
	name?: string | null;
	usage?: Array<BitlyHistoricalUsage> | null;
};

export type BitlyHistoricalUsage = {
	/** the usage count during the time period */
	count?: number | null;
	/** ISO_TIMESTAMP of the beginning of the time period */
	unit_start?: string | null;
};

export type BitlyImageUploadResponse = {
	image_url?: string | null;
	image_guid?: string | null;
};

export type BitlyInputDomain = {
	/** the domain searched for. An internationalized domain is returned in Unicode. */
	domain?: string | null;
	status?: string | null;
};

export type BitlyInstallPreference = string;

/** Available button types for Launchpad content */
export type BitlyLaunchpadButtonTypeEnum = string;

export type BitlyLinkClicks = {
	clicks?: number | null;
	date?: string | null;
};

export type BitlyLinkDeletionResponse = {
	links_deleted?: Array<BitlyDeletedLink> | null;
};

export type BitlyMethodLimit = {
	name?: string | null;
	limit?: number | null;
	count?: number | null;
};

export type BitlyMetric = {
	key?: string | null;
	value?: number | null;
};

export type BitlyMetrics = BitlyBaseMetrics & {
	metrics?: Array<BitlyMetric> | null;
};

/** Specifies how to query the next set of results. */
export type BitlyMicrositePagination = {
	/** A hyperlink to the next set of results. */
	next?: string | null;
	/** The identifier of where to begin searching for the next set of results. */
	search_after?: string | null;
	/** The number of results returned from this query. */
	size?: number | null;
};

/** Deep Linking object */
export type BitlyMinimalDeeplinkApp = {
	guid?: string | null;
	os?: BitlyMobileOS | null;
};

export type BitlyMobileOS = string;

export type BitlyOAuthApp = {
	name?: string | null;
	client_id?: string | null;
	description?: string | null;
	link?: string | null;
	require_oauth_pkce?: boolean | null;
	/** True for Bitly's own first-party apps (dashboard, mobile apps), as opposed to third-party integrations. */
	internal_app?: boolean | null;
};

export type BitlyOrganization = BitlyHasReferences & {
	name?: string | null;
	is_active?: boolean | null;
	guid?: string | null;
	tier?: string | null;
	tier_family?: string | null;
	tier_display_name?: string | null;
	role?: string | null;
	created?: string | null;
	modified?: string | null;
	bsds?: Array<string> | null;
	/** SSO authentication requirement for this organization. Possible values: "none", "any". Omitted when no auth requirements are configured. */
	require_sso?: string | null;
	/** Two-factor authentication requirement for this organization. Possible values: "none", "sms". Omitted when no auth requirements are configured. */
	require_2fa?: string | null;
};

export type BitlyOrganizationBulkUpload = {
	/** The bulk upload ID. Use it to get the status of the bulk upload. */
	id?: string | null;
	/** The group for the links and QR codes that the upload creates. */
	group_guid?: string | null;
	/** The item that each row creates. `link` creates a link, `qr_code` creates a QR code, and `coupled_link` creates a link and its QR code. */
	upload_type?: string | null;
	/** Domain for the new short links. Present until processing starts. */
	domain?: string | null;
	/** `awaiting_upload` until the file is uploaded, `pending` until processing starts, and `in_progress` during processing. Then `success`, `partial_success` when some rows failed, or `failure` when no rows were processed. */
	status?: string | null;
	/** For `awaiting_upload`, the time of the create request. For `pending`, the time the file was uploaded. For later statuses, the time processing started. */
	created_at?: string | null;
	/** Signed URL for the PUT request that uploads the file. Present only in the create response. */
	upload_url?: string | null;
	/** Headers to send without changes in the PUT request to `upload_url`. Present only in the create response. */
	headers?: Record<string, string> | null;
	/** Time the upload URL expires. Present only in the create response. */
	upload_url_expires_at?: string | null;
	/** Link to the report. Present when processing is complete and a report exists. */
	report_url?: string | null;
};

export type BitlyOrganizationBulkUploads = {
	/** The organization's bulk uploads on this page, newest first. */
	bulk_uploads?: Array<BitlyOrganizationBulkUpload> | null;
	pagination?: BitlyBitlinksPagination | null;
};

export type BitlyOrganizations = {
	organizations?: Array<BitlyOrganization> | null;
};

export type BitlyOtherMetrics = {
	other_city_clicks?: number | null;
	no_city_clicks?: number | null;
};

export type BitlyOtherScanMetrics = {
	other_city_scans?: number | null;
	no_city_scans?: number | null;
};

export type BitlyOtherViewMetrics = {
	other_city_views?: number | null;
	no_city_views?: number | null;
};

/** Versioned bitlink data from decodes_api for rendering links on Sites and Launchpads */
export type BitlyPageLinkInfo = {
	/** The fully qualified short URL (e.g., "https://bit.ly/abc123") */
	link?: string | null;
	/** The destination URL that the short link redirects to */
	long_url?: string | null;
	/** Unix timestamp when the link expires, if set */
	expiration_at?: number | null;
	/** Indicates if this link has a custom backhalf override */
	has_override?: boolean | null;
	/** Indicates if this link IS an override of another link */
	is_override?: boolean | null;
	/** Indicates if the link has been deleted */
	is_deleted?: boolean | null;
	/** Dynamic routing rules for this link. Only present when at least one rule is configured. */
	dynamic_routing?: Array<BitlyDynamicRoutingRule> | null;
};

export type BitlyPlanLimit = {
	name?: string | null;
	description?: string | null;
	limit?: number | null;
	count?: number | null;
};

export type BitlyPlanLimits = BitlyHasReferences & {
	organization_guid?: string | null;
	plan_limits?: Array<BitlyPlanLimit> | null;
};

export type BitlyPlatformLimit = {
	endpoint?: string | null;
	methods?: Array<BitlyMethodLimit> | null;
};

export type BitlyPlatformLimits = {
	platform_limits?: Array<BitlyPlatformLimit> | null;
};

/** QR Code delete response */
export type BitlyPublicDeleteQRCodeResponse = {
	qrcodes_deleted?: Array<BitlyDeletedQRCode> | null;
	links_deleted?: Array<BitlyDeletedLink> | null;
};

/** Wraps the image data for a QR code. */
export type BitlyPublicQRCodeImageResponse = {
	/** The stringified data for the QR code's image */
	qr_code_image?: string | null;
};

/** SSL Certification */
export type BitlyPublicSSLCert = {
	valid_end?: string | null;
	custom_cert?: boolean | null;
	issuer?: string | null;
};

export type BitlyPurchaseBSDResponse = {
	/** the custom domain the registration created. An internationalized domain is returned in Unicode. */
	custom_domain?: string | null;
	organization_guid?: string | null;
	/** a registration always starts pending, because Bitly configures the DNS after it */
	validation_status?: string | null;
};

export type BitlyQRCBulkUpdate = {
	qr_code_ids?: Array<string> | null;
};

export type BitlyQRCodeBranding = {
	/** A boolean that determines if the QR code should have the bitly brand in its bottom right corner */
	bitly_brand?: boolean | null;
};

/** Represents one corner, both inner and outer, of a QR code, with color and shape values */
export type BitlyQRCodeCorner = {
	/** The inner color of a corner of the QR code in hex code format */
	inner_color?: string | null;
	/** The outer color of a corner of the QR code in hex code format */
	outer_color?: string | null;
	/** The shape one of the QR code's corners should take */
	shape?: string | null;
};

/** An object representing all three corners of the QR code. The corners corresponding to each property are: corner_1 = top left, corner_2 = top right, and corner_3 = bottom right */
export type BitlyQRCodeCorners = {
	corner_1?: BitlyQRCodeCorner | null;
	corner_2?: BitlyQRCodeCorner | null;
	corner_3?: BitlyQRCodeCorner | null;
};

/** Options for customizing a QR Code's appearance */
export type BitlyQRCodeCustomizationsPublic = {
	/** The QR code's background color in hex code format with values for alpha channel */
	background_color?: string | null;
	/** The QR code's dot pattern color in hex code format */
	dot_pattern_color?: string | null;
	dot_pattern_type?: BitlyQRCodeDotPatternType | null;
	corners?: BitlyQRCodeCorners | null;
	gradient?: BitlyQRCodeGradient | null;
	background_gradient?: BitlyQRCodeGradient | null;
	logo?: BitlyQRCodeLogoPublic | null;
	frame?: BitlyQRCodeFrameRequest | null;
	text?: BitlyQRCodeText | null;
	branding?: BitlyQRCodeBranding | null;
	spec_settings?: BitlyQRCodeSpecSettingsPublic | null;
};

export type BitlyQRCodeDetails = {
	qrcode_id?: string | null;
	group_guid?: string | null;
	title?: string | null;
	gs1?: BitlyGS1Metadata | null;
	render_customizations?: BitlyQRCodeCustomizationsPublic | null;
	qr_code_type?: BitlyQRCodeTypeEnum | null;
	/** The bitlink associated with the qr code. Not all qr codes are associated with one. */
	bitlink_id?: string | null;
	/** The short domain the qr code redirects from. Present for both bitlink and long_url qr codes. */
	domain?: string | null;
	/** A list of destination URLs that the qr code leads to. */
	long_urls?: Array<string> | null;
	/** The serialized string of the QR code's content */
	serialized_content?: string | null;
	archived?: boolean | null;
	created?: string | null;
	modified?: string | null;
	/** Optional expiration timestamp for the QR code's bitlink (e.g., 2025-01-28T14:30:00+0000) */
	expiration_at?: string | null;
	/** A list of tags associated with QR code */
	tags?: Array<string> | null;
	/** Dynamic routing rules for this QR code. Only present when at least one rule is configured. */
	dynamic_routing?: Array<BitlyDynamicRoutingRule> | null;
};

export type BitlyQRCodeDotPatternType = string;

export type BitlyQRCodeFrameRequest = {
	/** The unique id of the selected frame */
	id?: BitlyQRCodeFrameType | null;
	/** An object of named colors denoting which color should go to which area of the frame */
	colors?: {
		/** The primary color of the frame in hex code format */
		primary?: string | null;
		/** The secondary color of the frame in hex code format */
		secondary?: string | null;
		/** The background color of the frame in hex code format */
		background?: string | null;
	} | null;
	/** The text to be inserted into the QR code's frame */
	text?: {
		primary?: BitlyText | null;
		secondary?: BitlyText | null;
	} | null;
};

export type BitlyQRCodeFrameType = string;

export type BitlyQRCodeGradient = {
	/** The style of the gradient. Can be either linear or radial. */
	style?: string | null;
	/** The angle by which the gradient will be rotated. Only applies to linear gradients. */
	angle?: number | null;
	/** The list of hex colors and their offsets to be used in the gradient. */
	colors?: Array<BitlyGradientColor> | null;
	/** Ignore gradient mask on corners */
	exclude_corners?: boolean | null;
};

export type BitlyQRCodeLogoPublic = {
	/** A GUID for an image uploaded to Bitly */
	image_guid?: string | null;
};

export type BitlyQRCodeMinimal = {
	qrcode_id?: string | null;
	group_guid?: string | null;
	title?: string | null;
	/** Set to true if the QR code's customization values have been changed from their default setting */
	is_customized?: boolean | null;
	/** A serialized string of the QR code's content */
	serialized_content?: string | null;
	qr_code_type?: BitlyQRCodeTypeEnum | null;
	/** A list of destination URLs that the qr code leads to. */
	long_urls?: Array<string> | null;
	/** The bitlink ID associated with the qr code. Not all qr codes are associated with one. */
	bitlink_id?: string | null;
	/** The short domain the qr code redirects from. Present for both bitlink and long_url qr codes. */
	domain?: string | null;
	/** Set to true if QR code has GS1 values. */
	is_gs1?: boolean | null;
	/** User that created the code. */
	created_by?: string | null;
	/** A list of tags associated with QR code */
	tags?: Array<string> | null;
	archived?: boolean | null;
	/** Optional expiration timestamp for the QR code's bitlink (e.g., 2025-01-28T14:30:00+0000) */
	expiration_at?: string | null;
	/** Dynamic routing rules for this QR code. Only present when at least one rule is configured. */
	dynamic_routing?: Array<BitlyDynamicRoutingRule> | null;
	created?: string | null;
	modified?: string | null;
};

/** The QR code's editable spec settings, which for now is just the error correction */
export type BitlyQRCodeSpecSettingsPublic = {
	/** The amount of error correction that the QR code was generated with */
	error_correction?: number | null;
};

/** Contains the center, top, and bottom text to be used in the QR code */
export type BitlyQRCodeText = {
	center?: BitlyText | null;
	top?: BitlyText | null;
	bottom?: BitlyText | null;
};

/** The type of dynamic/static content the QR serves, e.g. Link In Bio page, micro site, bitlink, email, text, Wifi, etc. */
export type BitlyQRCodeTypeEnum = string;

/** QR code paginated list Response */
export type BitlyQRCodesMinimal = {
	qr_codes?: Array<BitlyQRCodeMinimal> | null;
	pagination?: BitlyQRPagination | null;
};

/** This object specifies how to query the next set of results. */
export type BitlyQRPagination = {
	/** a hyperlink to the next set of results. */
	next?: string | null;
	/** the identifier of where to begin searching for the next set of results. */
	search_after?: string | null;
	/** the number of results returned from this query. */
	size?: number | null;
};

export type BitlyQRScans = {
	scans?: number | null;
	date?: string | null;
};

export type BitlyReferrersByDomain = {
	network?: string | null;
	referrers?: Array<BitlyMetric> | null;
};

export type BitlyReferrersByDomains = {
	unit?: string | null;
	units?: number | null;
	facet?: string | null;
	unit_reference?: string | null;
	referrers_by_domain?: Array<BitlyReferrersByDomain> | null;
};

export type BitlyScanMetric = {
	scans?: number | null;
	value?: string | null;
};

export type BitlyScanMetrics = BitlyBaseScanMetrics & {
	metrics?: Array<BitlyScanMetric> | null;
};

export type BitlyShortenBitlinkBody = BitlyHasReferences & {
	link?: string | null;
	id?: string | null;
	long_url?: string | null;
	archived?: boolean | null;
	created_at?: string | null;
	/** list of previously edited backhalfs for the bitlink - these are in reverse chronological order, with the most recently edited backhalf first */
	custom_bitlinks?: Array<string> | null;
	tags?: Array<string> | null;
	deeplinks?: Array<BitlyDeeplinkRule> | null;
};

/** Enum of banner type options on a Bitly Site */
export type BitlySiteBannerType = string;

export type BitlySiteBlock = BitlySiteBlockCommon &
	Record<string, BitlyJsonValue> & {
		container_id?: string | null;
		scheme?: string | null;
		content?: BitlySiteBlockContent | null;
		appearance?: BitlyTextBlockAppearance | null;
	};

export type BitlySiteBlockCommon = {
	site_id?: string | null;
	block_id?: string | null;
	sort_order?: number | null;
	schedule_start?: string | null;
	schedule_end?: string | null;
	is_active?: boolean | null;
	is_pinned?: boolean | null;
	is_sample?: boolean | null;
	type?: BitlySiteBlockTypeEnum | null;
};

export type BitlySiteBlockContent = BitlyBlockContentYoutube &
	BitlyBlockContentSocial &
	BitlyBlockContentDigitalBusinessCard & {
		link_title?: string | null;
		description?: string | null;
		bitlink_id?: string | null;
		image_guid?: string | null;
		image_url?: string | null;
		crop?: string | null;
		aspect_ratio?: string | null;
		link_info?: BitlyPageLinkInfo | null;
	};

/** Available block types for Site blocks */
export type BitlySiteBlockTypeEnum = string;

export type BitlySiteBlocks = Array<BitlySiteBlock>;

/** Available button types for Site content */
export type BitlySiteButtonTypeEnum = string;

export type BitlySiteCityViewMetrics = BitlyBaseMetrics & {
	site_views?: Array<BitlyViewMetric> | null;
	other_metrics?: BitlyOtherViewMetrics | null;
};

export type BitlySiteClicks = {
	clicks?: number | null;
	title?: string | null;
	is_active?: boolean | null;
	long_url?: string | null;
	type?: BitlySiteButtonTypeEnum | null;
	bitlink_id?: string | null;
	domain?: string | null;
	keyword?: string | null;
};

/** Available image alignment types for Site background images */
export type BitlySiteImageAlignment = string;

export type BitlySiteLinkPerformance = {
	total?: number | null;
	link_clicks?: Array<BitlySiteClicks> | null;
	performance_start?: string | null;
	performance_end?: string | null;
	units?: number | null;
	unit?: string | null;
	unit_reference?: string | null;
	page?: BitlySitesPagination | null;
};

/** Enum of profile image border sizes on a Bitly Site */
export type BitlySiteProfileImageBorderSize = string;

/** Enum of the profile image locations available on a Bitly Site */
export type BitlySiteProfileImageLocation = string;

/** Enum of profile image shapes on a Bitly Site */
export type BitlySiteProfileImageShape = string;

/** Enum of profile image sizes on a Bitly Site */
export type BitlySiteProfileImageSize = string;

/** Enum of the profile image type options on a Bitly Site */
export type BitlySiteProfileImageType = string;

export type BitlySiteRedirects = {
	redirect_guid?: string | null;
	microsite_guid?: string | null;
	uri?: string | null;
	domain?: string | null;
	keyword?: string | null;
	redirect_uri?: string | null;
	redirect_domain?: string | null;
	redirect_keyword?: string | null;
	status?: string | null;
	created?: string | null;
	modified?: string | null;
};

/** Enum of style preference values on a Bitly Site */
export type BitlySiteStylePreference = string;

/** Enum of text alignment values on a Bitly Site */
export type BitlySiteTextAlignmentEnum = string;

/** Enum of border type values on a Bitly Site */
export type BitlySiteTextBorderTypeEnum = string;

/** Enum of the available text locations on a Bitly Site */
export type BitlySiteTextLocation = string;

/** Enum of text sizes on a Bitly Site */
export type BitlySiteTextSizeEnum = string;

/** Enum of text sizes on a Bitly Site */
export type BitlySiteTextWeightEnum = string;

export type BitlySiteViewMetrics = {
	site_views?: Array<BitlyViewMetric> | null;
	units?: number | null;
	unit?: string | null;
	unit_reference?: string | null;
	facet?: string | null;
};

export type BitlySiteViewsSummary = {
	total_views?: number | null;
	units?: number | null;
	unit?: string | null;
	unit_reference?: string | null;
};

export type BitlySitesPagination = {
	prev?: string | null;
	next?: string | null;
	page?: number | null;
	total?: number | null;
	size?: number | null;
};

export type BitlySortedButtons = {
	info?: string | null;
	sorted_buttons?: Array<BitlyClickLink> | null;
	buttons?: Array<{
		id?: string | null;
		button_type?: BitlyLaunchpadButtonTypeEnum | null;
		title?: string | null;
		microsite_guid?: string | null;
	}> | null;
	page_views?: Array<{
		microsite_guid?: string | null;
		uri?: string | null;
		views?: number | null;
	}> | null;
};

export type BitlySortedLinks = {
	links?: Array<BitlyBitlinkBody> | null;
	sorted_links?: Array<BitlyClickLink> | null;
};

export type BitlyTags = {
	tags?: Array<string> | null;
};

export type BitlyTemplate = {
	template_guid?: string | null;
	content?: BitlyBitlySiteContent | null;
	appearance?: BitlyBitlySiteAppearance | null;
	blocks?: BitlySiteBlocks | null;
	status?: string | null;
	categories?: Array<string> | null;
	created?: string | null;
	modified?: string | null;
	is_active?: boolean | null;
	is_paid?: boolean | null;
};

/** An object describing text with color */
export type BitlyText = {
	/** The text to be used */
	content?: string | null;
	/** The color of the text in hex code format */
	color?: string | null;
};

export type BitlyTextBlockAppearance = {
	background_color?: string | null;
	text_color?: string | null;
	alignment?: BitlyTextBlockAppearanceRequestAlignmentEnum | null;
	text_block_style?: BitlyTextBlockStyle | null;
	font_size?: BitlyTextBlockAppearanceRequestFontSizeEnum | null;
};

export type BitlyTextBlockAppearanceRequestAlignmentEnum = string;

export type BitlyTextBlockAppearanceRequestFontSizeEnum = string;

export type BitlyTextBlockStyle = {
	bold?: boolean | null;
	italic?: boolean | null;
	underline?: boolean | null;
};

/** Response shape for top bitlinks and decoupled QR codes in a group, ranked together by engagement count. `links` and `qr_codes` are independent lists (a link and a decoupled QR code are never the same entity); `sorted_engagements` is the unified descending-by-engagement ordering across both, with… */
export type BitlyTopLinksAndQRCodes = {
	links?: Array<BitlyBitlinkBody> | null;
	qr_codes?: Array<BitlyQRCodeMinimal> | null;
	sorted_engagements?: Array<BitlyEngagementSubtotal> | null;
};

export type BitlyTotalEngagements = {
	engagements?: Array<BitlyEngagements> | null;
	units?: number | null;
	unit?: string | null;
	unit_reference?: string | null;
};

export type BitlyTotalEngagementsSummary = {
	total_engagements?: number | null;
	engagements?: BitlyEngagement | null;
	units?: number | null;
	unit?: string | null;
	unit_reference?: string | null;
};

export type BitlyUser = {
	login?: string | null;
	name?: string | null;
	is_active?: boolean | null;
	created?: string | null;
	modified?: string | null;
	is_sso_user?: boolean | null;
	emails?: Array<BitlyEmail> | null;
	is_2fa_enabled?: boolean | null;
	default_group_guid?: string | null;
};

export type BitlyViewMetric = {
	views?: number | null;
	value?: string | null;
};

export type BitlyWebhook = BitlyHasReferences & {
	guid?: string | null;
	created?: string | null;
	modified?: string | null;
	modified_by?: string | null;
	alerted?: string | null;
	deactivated?: string | null;
	is_active?: boolean | null;
	is_alert?: boolean | null;
	organization_guid?: string | null;
	group_guid?: string | null;
	name?: string | null;
	event?: string | null;
	url?: string | null;
	status?: string | null;
	oauth_url?: string | null;
	client_id?: string | null;
	client_secret?: string | null;
	fetch_tags?: boolean | null;
};

export type BitlyWebhooks = {
	webhooks?: Array<BitlyWebhook> | null;
};

export type BitlyYoutubeVideoRequest = {
	video_url?: string | null;
	thumbnail_url?: string | null;
	link_title?: string | null;
	domain?: string | null;
};

export type BitlyOperationInputs = {
	'bitlinks.create': {
		/** URL to be shortened. Required when creating new bitlinks. Cannot be used with bitlink_id. */
		long_url?: string;
		domain?: string;
		/** Always include a specific group and custom domain in your shorten calls. */
		group_guid?: string;
		title?: string;
		tags?: Array<string>;
		deeplinks?: Array<BitlyDeeplinkInput>;
		force_new_link?: boolean;
		/** Custom keyword for creating keyword overrides. If provided, creates an override at domain/keyword */
		keyword?: string;
		/** Existing bitlink ID to add a keyword override to. Format: domain/hash. Cannot be used with long_url */
		bitlink_id?: string;
		/** Optional expiration timestamp for the bitlink (e.g., 2025-01-28T14:30:00+0000). Minimum expiration time is 5 minutes from now and maximum is 1 year. */
		expiration_at?: string;
		/** dynamic routing rules for this bitlink. */
		dynamic_routing?: Array<BitlyDynamicRoutingRuleInput>;
	};
	'bitlinks.delete': {
		/** A Bitlink made of the domain and hash */
		bitlink: string;
	};
	'bitlinks.expand': {
		bitlink_id?: string;
	};
	'bitlinks.get': {
		/** A Bitlink made of the domain and hash */
		bitlink: string;
	};
	'bitlinks.getAgenticTraffic': {
		/** A Bitlink made of the domain and hash */
		bitlink: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'bitlinks.getClicks': {
		/** A Bitlink made of the domain and hash */
		bitlink: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'bitlinks.getClicksSummary': {
		/** A Bitlink made of the domain and hash */
		bitlink: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'bitlinks.getEngagements': {
		/** A Bitlink made of the domain and hash */
		bitlink: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'bitlinks.getEngagementsSummary': {
		/** A Bitlink made of the domain and hash */
		bitlink: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'bitlinks.getMetricsByCity': {
		/** A Bitlink made of the domain and hash */
		bitlink: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'bitlinks.getMetricsByCountry': {
		/** A Bitlink made of the domain and hash */
		bitlink: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'bitlinks.getMetricsByDevice': {
		/** A Bitlink made of the domain and hash */
		bitlink: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'bitlinks.getMetricsByReferrer': {
		/** A Bitlink made of the domain and hash */
		bitlink: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'bitlinks.getMetricsByReferrerName': {
		/** A Bitlink made of the domain and hash */
		bitlink: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'bitlinks.getMetricsByReferringDomain': {
		/** A Bitlink made of the domain and hash */
		bitlink: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'bitlinks.getReferrersByDomain': {
		/** A Bitlink made of the domain and hash */
		bitlink: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'bitlinks.list': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** The quantity of items to be be returned */
		size?: number;
		/** Token used to search next batch, only use response from API as input value. */
		search_after?: string;
		/** The value that you would like to search */
		query?: string;
		/** The hostname and/or path you would like to search (case-insensitive). Subdomains included; query params and fragment ignored. */
		hostname_path_query?: string;
		/** Timestamp as an integer unix epoch (seconds only) */
		created_before?: number;
		/** Timestamp as an integer unix epoch (seconds only) */
		created_after?: number;
		/** Whether or not to include archived resources */
		archived?: 'on' | 'off' | 'both';
		/** Filter to only Bitlinks that contain deeplinks */
		deeplinks?: 'on' | 'off' | 'both';
		/** Filter to only Bitlinks that contain deeplinks configured with a custom domain */
		domain_deeplinks?: 'on' | 'off' | 'both';
		/** Filter to return only links for the given campaign GUID, can be provided */
		campaign_guid?: string;
		/** Filter to return only links for the given channel GUID, can be provided, overrides all other parameters */
		channel_guid?: string;
		custom_bitlink?: 'on' | 'off' | 'both';
		/** a filter value if the resource has any QR codes */
		has_qr_codes?: 'on' | 'off' | 'both';
		/** filter bitlinks by expiration status */
		is_expired?: 'on' | 'off' | 'both';
		/** filter bitlinks by presence of expiration */
		has_expiration?: 'on' | 'off' | 'both';
		/** filter bitlinks by presence of dynamic routing rules */
		has_dynamic_routing?: 'on' | 'off' | 'both';
		/** Filter by given tags */
		tags?: Array<string>;
		/** Filter by launchpad id */
		launchpad_ids?: Array<string>;
		/** Filter by the login of the authenticated user that created the Bitlink */
		encoding_login?: Array<string>;
	};
	'bitlinks.listSorted': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** The type of sorting that you would like to do */
		sort: 'clicks';
		/** A unit of time */
		unit?: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time. */
		units?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
		/** The quantity of items to be be returned */
		size?: number;
	};
	'bitlinks.shorten': {
		long_url: string;
		domain?: string;
		group_guid?: string;
		force_new_link?: boolean;
	};
	'bitlinks.update': {
		/** A Bitlink made of the domain and hash */
		bitlink: string;
		title?: string;
		archived?: boolean;
		tags?: Array<string>;
		deeplinks?: Array<BitlyDeeplinkRuleInput>;
		long_url?: string;
		/** Optional expiration timestamp for the bitlink (e.g., 2025-01-28T14:30:00+0000). Minimum expiration time is 5 minutes from now and maximum is 1 year. */
		expiration_at?: string;
		/** Dynamic routing rules for this bitlink. Providing this field replaces all existing rules. Send an empty array to clear all rules. */
		dynamic_routing?: Array<BitlyDynamicRoutingRuleInput>;
	};
	'bitlinks.updateMany': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** archive or edit_tags */
		action: 'archive' | 'edit_tags';
		archive?: boolean;
		add_tags?: Array<string>;
		remove_tags?: Array<string>;
		/** this is limited to 100 bitlink ids */
		links?: Array<string>;
	};
	'bulkUploads.create': {
		/** A GUID for a Bitly organization */
		organization_guid: string;
		/** The group for the links and QR codes that the upload creates. */
		group_guid: string;
		/** Name of the CSV or XLSX file, with its extension. */
		filename: string;
		/** The item that each row creates. `link` creates a link, `qr_code` creates a QR code, and `coupled_link` creates a link and its QR code. */
		upload_type: 'link' | 'qr_code' | 'coupled_link';
		/** A custom domain of the group. */
		domain: string;
		/** QR code template. Required for `qr_code` and `coupled_link`. Use `QTDTmplWLogo` to include the Bitly logo, or `QTDTmplNLogo` to exclude it. */
		template_id?: string;
	};
	'bulkUploads.get': {
		/** A GUID for a Bitly organization */
		organization_guid: string;
		/** The `id` returned when the bulk upload was created. */
		bulk_upload_id: string;
	};
	'bulkUploads.list': {
		/** A GUID for a Bitly organization */
		organization_guid: string;
		upload_type?: 'link' | 'qr_code' | 'coupled_link';
		/** The quantity of items to be returned */
		size?: number;
		/** Token used to search next batch, only use response from API as input value. */
		search_after?: string;
	};
	'campaigns.create': {
		group_guid?: string;
		name?: string;
		description?: string;
		channel_guids?: Array<string>;
	};
	'campaigns.get': {
		/** A GUID for a Bitly campaign */
		campaign_guid: string;
	};
	'campaigns.list': {
		/** A GUID for a Bitly group */
		group_guid?: string;
	};
	'campaigns.update': {
		/** A GUID for a Bitly campaign */
		campaign_guid: string;
		group_guid?: string;
		name?: string;
		description?: string;
		channel_guids?: Array<string>;
	};
	'channels.addBitlinks': {
		/** A GUID for a Bitly Channel */
		channel_guid: string;
		/** The campaign to associate the given bitlinks with on this channel. All bitlinks in the request are associated with this single campaign_guid. */
		campaign_guid: string;
		/** Bitlink IDs to add to the channel, up to 100 per request. Bitlinks already associated with the channel are left untouched. */
		bitlinks: Array<string>;
	};
	'channels.create': {
		name?: string;
		guid?: string;
		/** ISO TIMESTAMP */
		created?: string;
		/** ISO_TIMESTAMP */
		modified?: string;
		group_guid?: string;
		bitlinks?: Array<BitlyBaseChannelBitlinkInput>;
	};
	'channels.get': {
		/** A GUID for a Bitly Channel */
		channel_guid: string;
	};
	'channels.list': {
		/** A GUID for a Bitly group */
		group_guid?: string;
		/** A GUID for a Bitly campaign */
		campaign_guid?: string;
	};
	'channels.update': {
		/** A GUID for a Bitly Channel */
		channel_guid: string;
		name?: string;
		guid?: string;
		/** ISO TIMESTAMP */
		created?: string;
		/** ISO_TIMESTAMP */
		modified?: string;
		group_guid?: string;
		bitlinks?: Array<BitlyBaseChannelBitlinkInput>;
	};
	'customBitlinks.create': {
		custom_bitlink?: string;
		bitlink_id?: string;
	};
	'customBitlinks.get': {
		/** A Custom Bitlink made of the domain and keyword */
		custom_bitlink: string;
	};
	'customBitlinks.getClicks': {
		/** A Custom Bitlink made of the domain and keyword */
		custom_bitlink: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'customBitlinks.getClicksByDestination': {
		/** A Custom Bitlink made of the domain and keyword */
		custom_bitlink: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'customBitlinks.update': {
		/** A Custom Bitlink made of the domain and keyword */
		custom_bitlink: string;
		bitlink_id?: string;
	};
	'customDomains.create': {
		organization_guid: string;
		custom_domain: string;
		group_guids?: Array<string>;
		/** Check the domain without adding it. The response says whether the domain can be used, and no custom domain is created. Use this to catch a typo or a domain another account holds before you commit. */
		prevalidate?: boolean;
	};
	'customDomains.get': {
		/** a custom domain on your account, in Unicode or punycode */
		custom_domain: string;
	};
	'customDomains.getDns': {
		/** a custom domain on your account, in Unicode or punycode */
		custom_domain: string;
		/** A GUID for a Bitly organization */
		organization_guid: string;
	};
	'customDomains.list': {
		/** A GUID for a Bitly organization */
		organization_guid?: string;
	};
	'customDomains.update': {
		/** a custom domain on your account, in Unicode or punycode */
		custom_domain: string;
		root_redirect?: string;
		wildcard_redirect?: string;
		https_enabled?: boolean;
		hsts_enabled?: boolean;
		upgrade_insecure_requests?: boolean;
	};
	'domains.getAgreements': {
		/** a domain, in Unicode or punycode */
		domain: string;
		/** A GUID for a Bitly organization */
		organization_guid?: string;
	};
	'domains.listShortenable': Record<string, never>;
	'domains.purchase': {
		agreement_keys?: Array<string>;
		/** the domain to register, in Unicode or punycode. */
		domain?: string;
		organization_guid?: string;
	};
	'domains.search': {
		/** the domain name to search for, in Unicode or punycode, up to 32 bytes. Punycode may be up to 42 bytes when its Unicode form is within 32 bytes. */
		query: string;
		/** limit the amount of results returned, 25 maximum */
		limit?: number;
		/** A GUID for a Bitly organization */
		organization_guid?: string;
	};
	'groups.createExport': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** Which export shape to produce. */
		export_type: 'link_engagements_batch' | 'links_list' | 'qr_codes_list';
		/** Fully qualified bitlinks (e.g. "bit.ly/abc"). Used by export_type link_engagements_batch when the caller already knows the exact links. Mutually exclusive with filter (provide one or the other). */
		bitlinks?: Array<string>;
		/** Start of the metrics date range (Unix seconds, UTC). Clamped to the caller's tier data window. For link_engagements_batch, required together with unix_to unless the tier max-history default applies. For links_list or qr_codes_list, used when include_metrics is true. */
		unix_from?: number;
		/** End of the metrics date range (Unix seconds, UTC). See unix_from. */
		unix_to?: number;
		filter?: BitlyGroupExportFilterInput;
		/** When true on links_list or qr_codes_list, append clicks, scans, and button_clicks columns and apply the 200-row cap. Requires unix_from and unix_to (or tier-default window behavior where applicable). */
		include_metrics?: boolean;
	};
	'groups.get': {
		/** A GUID for a Bitly group */
		group_guid: string;
	};
	'groups.getAgenticTrafficRollup': {
		/** A GUID for a Bitly group */
		group_guid: string;
	};
	'groups.getClicks': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getEngagementsOverTime': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getFeatureUsage': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** The limit name you would like usage for */
		name?: Array<string>;
	};
	'groups.getHistoricalUsage': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** The limit name you would like usage for */
		name?: Array<string>;
		/** The start date for the date range */
		start_date?: string;
		/** The end date for the date range */
		end_date?: string;
		/** A unit of time (day, week, or month) */
		unit?: BitlyTimeUnitDWMInput;
	};
	'groups.getLinkClicksByCity': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getLinkClicksByCountry': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getLinkClicksByDevice': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getLinkClicksByReferrer': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getLinkClicksOverTime': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getMetricsByCity': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getMetricsByCountry': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getMetricsByDevice': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getMetricsByReferrer': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getMetricsByReferringNetwork': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getPreferences': {
		/** A GUID for a Bitly group */
		group_guid: string;
	};
	'groups.getScansByCity': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getScansByCountry': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getScansOverTime': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getShortenCounts': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getTopLinksAndQrCodes': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit?: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time. */
		units?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
		/** The quantity of items to be be returned */
		size?: number;
	};
	'groups.getTopLinksByClicks': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getTopLinksByEngagement': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'groups.getTopQrCodesByScans': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
		/** When true, ranks results by decoupled QR scan count and returns a TopLinksAndQRCodes response with links and QR codes partitioned into separate lists and a unified sorted_engagements ordering. */
		decoupled?: boolean;
	};
	'groups.list': {
		/** A GUID for a Bitly organization */
		organization_guid?: string;
	};
	'groups.listTags': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** Tag set to return; defaults to bitlink */
		type?: 'bitlink' | 'qr_code';
	};
	'groups.update': {
		/** A GUID for a Bitly group */
		group_guid: string;
		name?: string;
		organization_guid?: string;
		bsds?: Array<string>;
	};
	'groups.updatePreferences': {
		/** A GUID for a Bitly group */
		group_guid: string;
		domain_preference?: string;
	};
	'oauthApps.get': {
		/** The client ID of an OAuth app */
		client_id: string;
	};
	'organizations.get': {
		/** A GUID for a Bitly organization */
		organization_guid: string;
	};
	'organizations.getPlanLimits': {
		/** A GUID for a Bitly organization */
		organization_guid: string;
	};
	'organizations.getShortenCounts': {
		/** A GUID for a Bitly organization */
		organization_guid: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'organizations.getShortenCountsByGroup': {
		/** A GUID for a Bitly organization */
		organization_guid: string;
	};
	'organizations.list': {
		/** When set to true, returns all of the user's organizations regardless of the token's allowed_orgs restrictions. */
		include_all?: boolean;
	};
	'qrCodes.create': {
		/** The title of the QR Code */
		title?: string;
		/** Identify which group to place the QR Code. */
		group_guid: string;
		render_customizations?: BitlyQRCodeCustomizationsPublicInput;
		/** A boolean representing if the QR code should be archived (hidden from the UI) upon creation */
		archived?: boolean;
		destination: BitlyQRCodeDestinationInput;
		gs1?: BitlyGS1MetadataInput;
		/** Optional expiration timestamp for the QR code's bitlink (e.g., 2025-01-28T14:30:00+0000). Minimum expiration time is 5 minutes from now and maximum is 1 year. */
		expiration_at?: string;
		/** A list of tags to add to the QR code */
		tags?: Array<string>;
		/** Optional dynamic routing rules for this decoupled QR code. Only supported for long_url destinations. Providing this field replaces all existing rules. Send an empty array to clear all rules. */
		dynamic_routing?: Array<BitlyDynamicRoutingRuleInput>;
		domain?: string;
	};
	'qrCodes.delete': {
		/** The QR Code ID */
		qrcode_id: string;
	};
	'qrCodes.get': {
		/** The QR Code ID */
		qrcode_id: string;
	};
	'qrCodes.getImage': {
		/** The QR Code ID */
		qrcode_id: string;
		/** The format type of the image. If there is an image format in the header it takes precedence. */
		format?: 'svg' | 'png';
	};
	'qrCodes.getScans': {
		/** The QR Code ID */
		qrcode_id: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'qrCodes.getScansByBrowser': {
		/** The QR Code ID */
		qrcode_id: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'qrCodes.getScansByCity': {
		/** The QR Code ID */
		qrcode_id: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'qrCodes.getScansByCountry': {
		/** The QR Code ID */
		qrcode_id: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'qrCodes.getScansByDeviceOs': {
		/** The QR Code ID */
		qrcode_id: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'qrCodes.getScansSummary': {
		/** The QR Code ID */
		qrcode_id: string;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'qrCodes.list': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** Whether or not QRCode has any render customizations (like color or shape changes) */
		has_render_customizations?: 'on' | 'off' | 'both';
		/** The quantity of items to be be returned */
		size?: number;
		/** Token used to search next batch of qr codes, only use response from API as input value. */
		search_after?: string;
		/** The value that you would like to search */
		query?: string;
		/** The hostname and/or path you would like to search (case-insensitive). Subdomains included; query params and fragment ignored. */
		hostname_path_query?: string;
		/** Timestamp as an integer unix epoch (seconds only) */
		created_before?: number;
		/** Timestamp as an integer unix epoch (seconds only) */
		created_after?: number;
		/** Whether or not to include archived resources */
		archived?: 'on' | 'off' | 'both';
		/** Filter by the login of the authenticated user that created the QR Code */
		creating_login?: Array<string>;
		qrc_type?: Array<'bitlink' | 'long_url'>;
		/** a filter value if the resource is a GS1 QR code */
		is_gs1?: 'on' | 'off' | 'both';
		/** filter bitlinks by expiration status */
		is_expired?: 'on' | 'off' | 'both';
		/** filter bitlinks by presence of expiration */
		has_expiration?: 'on' | 'off' | 'both';
		/** filter bitlinks by presence of dynamic routing rules */
		has_dynamic_routing?: 'on' | 'off' | 'both';
		/** Filter by given tags */
		tags?: Array<string>;
	};
	'qrCodes.redirect': {
		qrcode_id: string;
		long_url: string;
	};
	'qrCodes.update': {
		/** The QR code ID */
		qrcode_id: string;
		title?: string;
		render_customizations?: BitlyQRCodeCustomizationsPublicInput;
		/** A boolean representing if the QR code has been archived */
		archived?: boolean;
		/** Optional expiration timestamp for the QR code's bitlink (e.g., 2025-01-28T14:30:00+0000). Minimum expiration time is 5 minutes from now and maximum is 1 year. */
		expiration_at?: string;
		/** A list of tags to add to the QR code */
		tags?: Array<string>;
		/** Dynamic routing rules for this QR code. Providing this field replaces all existing rules. Send an empty array to clear all rules. */
		dynamic_routing?: Array<BitlyDynamicRoutingRuleInput>;
	};
	'qrCodes.updateMany': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** archive or edit_tags */
		action: 'archive' | 'edit_tags';
		archive?: boolean;
		add_tags?: Array<string>;
		remove_tags?: Array<string>;
		/** this is limited to 100 QR code ids; Pages QR codes are not supported */
		qr_code_ids?: Array<string>;
	};
	'qrCodes.upgradeToBitlink': {
		qrcode_id: string;
	};
	'siteMetrics.getButtonClicksByCity': {
		/** Filter by given Bitly Site guids */
		site?: Array<string>;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
		report_guid?: string;
	};
	'siteMetrics.getButtonClicksByCountry': {
		/** Filter by given Bitly Site guids */
		site?: Array<string>;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
		report_guid?: string;
	};
	'siteMetrics.getButtonClicksByDevice': {
		/** Filter by given Bitly Site guids */
		site?: Array<string>;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
		report_guid?: string;
	};
	'siteMetrics.getButtonClicksOverTime': {
		/** Filter by given Bitly Site guids */
		site?: Array<string>;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
		report_guid?: string;
	};
	'siteMetrics.getCardDownloadsOverTime': {
		/** Filter by given Bitly Site guids */
		site?: Array<string>;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
		report_guid?: string;
	};
	'siteMetrics.getOverview': {
		/** Filter by given Bitly Site guids */
		site?: Array<string>;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
		report_guid?: string;
	};
	'siteMetrics.getTopButtons': {
		/** Filter by given Bitly Site guids */
		site?: Array<string>;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
		brand_guid?: string;
		report_guid?: string;
	};
	'siteMetrics.getViewsByCity': {
		/** Filter by given Bitly Site guids */
		site?: Array<string>;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
		report_guid?: string;
	};
	'siteMetrics.getViewsByCountry': {
		/** Filter by given Bitly Site guids */
		site?: Array<string>;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
		report_guid?: string;
	};
	'siteMetrics.getViewsByDevice': {
		/** Filter by given Bitly Site guids */
		site?: Array<string>;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
		report_guid?: string;
	};
	'siteMetrics.getViewsByReferrer': {
		/** Filter by given Bitly Site guids */
		site?: Array<string>;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
		report_guid?: string;
	};
	'siteMetrics.getViewsOverTime': {
		/** Filter by given Bitly Site guids */
		site?: Array<string>;
		/** A unit of time */
		unit: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
		report_guid?: string;
	};
	'sites.addImage': {
		/** A GUID for a Bitly Site */
		site_id: string;
		image_guid?: string;
		url?: string;
		image_use?:
			| 'profile'
			| 'background'
			| 'banner'
			| 'profile_life'
			| 'background_live'
			| 'banner_live';
		crop?: string;
	};
	'sites.applyTemplate': {
		/** A GUID for a Bitly Site */
		site_id: string;
		template_guid?: string;
	};
	'sites.clone': {
		/** A GUID for a Bitly Site */
		site_id: string;
		uri?: string;
	};
	'sites.create': {
		group_guid: string;
		domain: string;
		keyword: string;
		uri?: string;
	};
	'sites.createBlock': {
		/** A GUID for a Bitly Site */
		site_id: string;
		content: BitlySiteContentUnionInput;
		appearance?: BitlyTextBlockAppearanceRequestInput;
		schedule_start?: string;
		schedule_end?: string;
		is_active?: boolean;
		is_pinned?: boolean;
		parent?: string;
		/** Type of site block to create. Grid and carousel are created as containers, not via this request. */
		type: BitlySiteBlockCreateTypeEnumInput;
	};
	'sites.createContainer': {
		/** A GUID for a Bitly Site */
		site_id: string;
		type?: BitlySiteContainerTypeEnumInput;
	};
	'sites.delete': {
		/** A GUID for a Bitly Site */
		site_id: string;
	};
	'sites.deleteBlock': {
		/** A GUID for a Bitly Site */
		site_id: string;
		/** A GUID for a Bitly Site content block */
		block_id: string;
	};
	'sites.deleteRedirect': {
		/** A GUID for a Bitly Site */
		site_id: string;
		/** The custom domain the redirect is configured on */
		domain: string;
		/** The keyword (back-half) of the redirect to delete */
		keyword: string;
	};
	'sites.discardDraft': {
		/** A GUID for a Bitly Site */
		site_id: string;
	};
	'sites.get': {
		/** A GUID for a Bitly Site */
		site_id: string;
		/** When true, the response includes a blocks array holding the site's draft content blocks, ordered by container and then by sort order within that container. Blocks nested inside a grid or carousel carry that container's ID in container_id. The array is omitted entirely when this parameter is not… */
		include_blocks?: boolean;
	};
	'sites.getLinkPerformance': {
		/** A GUID for a Bitly Site */
		site_id: string;
		/** A unit of time */
		unit?: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
		/** Integer specifying the numbered result at which to start */
		page?: number;
	};
	'sites.getMetricsByCity': {
		/** A GUID for a Bitly Site */
		site_id: string;
		/** A unit of time */
		unit?: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'sites.getMetricsByCountry': {
		/** A GUID for a Bitly Site */
		site_id: string;
		/** A unit of time */
		unit?: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'sites.getMetricsByDevice': {
		/** A GUID for a Bitly Site */
		site_id: string;
		/** A unit of time */
		unit?: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'sites.getMetricsByReferrer': {
		/** A GUID for a Bitly Site */
		site_id: string;
		/** A unit of time */
		unit?: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'sites.getViews': {
		/** A GUID for a Bitly Site */
		site_id: string;
		/** A unit of time */
		unit?: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'sites.getViewsSummary': {
		/** A GUID for a Bitly Site */
		site_id: string;
		/** A unit of time */
		unit?: BitlyTimeUnitInput;
		/** An integer representing the time units to query data for. pass -1 to return all units of time */
		units: number;
		/** The quantity of items to be be returned */
		size?: number;
		/** An ISO-8601 timestamp, indicating the most recent time for which to pull metrics. Will default to current time. Timestamp values should be url encoded (i.e. replace '+' with '%2B' and ':' with '%3A'; 2022-02-02T15:53:02+0000 becomes 2022-02-02T15%3A53%3A02%2B0000) */
		unit_reference?: string;
	};
	'sites.list': {
		/** A GUID for a Bitly group */
		group_guid: string;
		/** Token used to search next batch, only use response from API as input value. */
		search_after?: string;
		/** The quantity of items to be be returned */
		size?: number;
		sites_url_param?: string;
	};
	'sites.listTemplates': {
		/** A filter option for template categories */
		category?:
			| 'Link-in-bio'
			| 'Products and services'
			| 'Promotions'
			| 'Digital business card'
			| 'Image gallery'
			| 'Recommended';
	};
	'sites.prevalidateYoutubeVideo': {
		/** A GUID for a Bitly Link Launchpad */
		launchpad_id: string;
		video_id?: string;
	};
	'sites.publish': {
		/** A GUID for a Bitly Site */
		site_id: string;
	};
	'sites.update': {
		/** A GUID for a Bitly Site */
		site_id: string;
		/** The domain and keyword the site is served from. Changing it creates a redirect from the previous URI. */
		uri?: string;
		/** The name displayed on the site. An empty value clears the current one. */
		display_name?: string;
		/** The description displayed on the site. An empty value clears the current one. */
		description?: string;
		/** The ID of the QR code to attach to the site. Only allowed when the site does not already have a QR code attached. */
		qr_code_id?: string;
	};
	'sites.updateAppearance': {
		/** A GUID for a Bitly Site */
		site_id: string;
		layout_v2?: number;
		header_appearance?: BitlyBitlySiteHeaderAppearanceInput;
		theme_id?: number;
		hide_bitly_logo?: boolean;
		layout?: string;
		font?: string;
		style_preference?: BitlySiteStylePreferenceInput;
		background_color?: string;
		bottom_background_color?: string;
		text_color?: string;
		description_color?: string;
		background_preference?: string;
		background_image_alignment?: BitlySiteImageAlignmentInput;
		background_image_url?: string;
		background_image_guid?: string;
		avatar_image_url?: string;
		avatar_image_guid?: string;
		default_button_background_color?: string;
		default_button_text_color?: string;
		default_button_shape?: string | number;
		default_button_shadow?: string | number;
		default_social_icon_color?: string;
		default_social_icon_layout?: string;
		default_social_icon_position?: string;
	};
	'sites.updateBlock': {
		/** A GUID for a Bitly Site */
		site_id: string;
		/** A GUID for a Bitly Site content block */
		block_id: string;
		content?: BitlySiteContentUnionInput;
		appearance?: BitlyTextBlockAppearanceRequestInput;
		schedule_start?: string;
		schedule_end?: string;
		is_active?: boolean;
		is_pinned?: boolean;
		parent?: string;
	};
	'user.get': Record<string, never>;
	'user.getPlatformLimits': {
		/** The specific path for which information is requested */
		path?: string;
	};
	'user.update': {
		name?: string;
		default_group_guid?: string;
	};
	'webhooks.create': {
		is_active?: boolean;
		organization_guid: string;
		group_guid?: string;
		name: string;
		event: string;
		url: string;
		oauth_url?: string;
		client_id?: string;
		client_secret?: string;
		fetch_tags?: boolean;
	};
	'webhooks.delete': {
		/** A GUID for a Bitly webhook */
		webhook_guid: string;
	};
	'webhooks.get': {
		/** A GUID for a Bitly webhook */
		webhook_guid: string;
	};
	'webhooks.list': {
		/** A GUID for a Bitly organization */
		organization_guid: string;
	};
	'webhooks.update': {
		/** A GUID for a Bitly webhook */
		webhook_guid: string;
		guid: string;
		is_active?: boolean;
		organization_guid?: string;
		group_guid?: string;
		name?: string;
		event?: string;
		url?: string;
		oauth_url?: string;
		client_id?: string;
		client_secret?: string;
		fetch_tags?: boolean;
	};
	'webhooks.verify': {
		/** A GUID for a Bitly webhook */
		webhook_guid: string;
	};
};

export type BitlyOperationOutputs = {
	'bitlinks.create': BitlyBitlinkBody;
	'bitlinks.delete': BitlyLinkDeletionResponse;
	'bitlinks.expand': BitlyExpandedBitlink;
	'bitlinks.get': BitlyBitlinkBody;
	'bitlinks.getAgenticTraffic': BitlyClickMetrics;
	'bitlinks.getClicks': BitlyClicks;
	'bitlinks.getClicksSummary': BitlyClicksSummary;
	'bitlinks.getEngagements': BitlyTotalEngagements;
	'bitlinks.getEngagementsSummary': BitlyTotalEngagementsSummary;
	'bitlinks.getMetricsByCity': BitlyCityMetrics;
	'bitlinks.getMetricsByCountry': BitlyClickMetrics;
	'bitlinks.getMetricsByDevice': BitlyDeviceMetrics;
	'bitlinks.getMetricsByReferrer': BitlyClickMetrics;
	'bitlinks.getMetricsByReferrerName': BitlyClickMetrics;
	'bitlinks.getMetricsByReferringDomain': BitlyClickMetrics;
	'bitlinks.getReferrersByDomain': BitlyReferrersByDomains;
	'bitlinks.list': BitlyBitlinks;
	'bitlinks.listSorted': BitlySortedLinks;
	'bitlinks.shorten': BitlyShortenBitlinkBody;
	'bitlinks.update': BitlyBitlinkBody;
	'bitlinks.updateMany': BitlyBulkUpdate;
	'bulkUploads.create': BitlyOrganizationBulkUpload;
	'bulkUploads.get': BitlyOrganizationBulkUpload;
	'bulkUploads.list': BitlyOrganizationBulkUploads;
	'campaigns.create': BitlyCampaign;
	'campaigns.get': BitlyCampaign;
	'campaigns.list': BitlyCampaigns;
	'campaigns.update': BitlyCampaign;
	'channels.addBitlinks': BitlyAddChannelBitlinksResponse;
	'channels.create': BitlyChannel;
	'channels.get': BitlyChannel;
	'channels.list': BitlyChannels;
	'channels.update': BitlyChannel;
	'customBitlinks.create': BitlyCustomBitlink;
	'customBitlinks.get': BitlyCustomBitlink;
	'customBitlinks.getClicks': BitlyClicks;
	'customBitlinks.getClicksByDestination': BitlyClickMetrics;
	'customBitlinks.update': BitlyCustomBitlink;
	'customDomains.create': BitlyDomainValidate;
	'customDomains.get': BitlyCustomDomainBody;
	'customDomains.getDns': BitlyDomainDNS;
	'customDomains.list': BitlyCustomDomains;
	'customDomains.update': BitlyCustomDomainBody;
	'domains.getAgreements': BitlyDomainAgreements;
	'domains.listShortenable': BitlyBSDsResponse;
	'domains.purchase': BitlyPurchaseBSDResponse;
	'domains.search': BitlyBSDSearchResults;
	'groups.createExport': BitlyGroupExportResponse;
	'groups.get': BitlyGroup;
	'groups.getAgenticTrafficRollup': BitlyGroupBitlinksCountRollup;
	'groups.getClicks': BitlyGroupClicks;
	'groups.getEngagementsOverTime': BitlyGroupClicks;
	'groups.getFeatureUsage': BitlyGroupFeatureUsage;
	'groups.getHistoricalUsage': BitlyGroupHistoricalUsage;
	'groups.getLinkClicksByCity': BitlyCityMetrics;
	'groups.getLinkClicksByCountry': BitlyClickMetrics;
	'groups.getLinkClicksByDevice': {
		unit?: string | null;
		units?: number | null;
		facet?: string | null;
		unit_reference?: string | null;
		metrics?: Array<{
			clicks?: number | null;
			value?: string | null;
		}> | null;
	};
	'groups.getLinkClicksByReferrer': BitlyClickMetrics;
	'groups.getLinkClicksOverTime': BitlyGroupClicks;
	'groups.getMetricsByCity': BitlyCityMetrics;
	'groups.getMetricsByCountry': BitlyClickMetrics;
	'groups.getMetricsByDevice': BitlyDeviceMetrics;
	'groups.getMetricsByReferrer': BitlyClickMetrics;
	'groups.getMetricsByReferringNetwork': BitlyClickMetrics;
	'groups.getPreferences': BitlyGroupPreferences;
	'groups.getScansByCity': BitlyCityMetrics;
	'groups.getScansByCountry': BitlyClickMetrics;
	'groups.getScansOverTime': BitlyGroupClicks;
	'groups.getShortenCounts': BitlyMetrics;
	'groups.getTopLinksAndQrCodes': BitlyTopLinksAndQRCodes;
	'groups.getTopLinksByClicks': BitlySortedLinks;
	'groups.getTopLinksByEngagement': BitlySortedLinks;
	'groups.getTopQrCodesByScans': BitlySortedLinks | BitlyTopLinksAndQRCodes;
	'groups.list': BitlyGroups;
	'groups.listTags': BitlyTags;
	'groups.update': BitlyGroup;
	'groups.updatePreferences': BitlyGroupPreferences;
	'oauthApps.get': BitlyOAuthApp;
	'organizations.get': BitlyOrganization;
	'organizations.getPlanLimits': BitlyPlanLimits;
	'organizations.getShortenCounts': BitlyMetrics;
	'organizations.getShortenCountsByGroup': BitlyMetrics;
	'organizations.list': BitlyOrganizations;
	'qrCodes.create': BitlyQRCodeMinimal;
	'qrCodes.delete': BitlyPublicDeleteQRCodeResponse;
	'qrCodes.get': BitlyQRCodeDetails;
	'qrCodes.getImage': BitlyPublicQRCodeImageResponse;
	'qrCodes.getScans': BitlyBitlinkScans;
	'qrCodes.getScansByBrowser': BitlyScanMetrics;
	'qrCodes.getScansByCity': BitlyCityScanMetrics;
	'qrCodes.getScansByCountry': BitlyScanMetrics;
	'qrCodes.getScansByDeviceOs': BitlyScanMetrics;
	'qrCodes.getScansSummary': BitlyBitlinkScansSummary;
	'qrCodes.list': BitlyQRCodesMinimal;
	'qrCodes.redirect': BitlyQRCodeMinimal;
	'qrCodes.update': BitlyQRCodeMinimal;
	'qrCodes.updateMany': BitlyQRCBulkUpdate;
	'qrCodes.upgradeToBitlink': BitlyBitlinkBody;
	'siteMetrics.getButtonClicksByCity': BitlyAggregateClicksForBitlinksByCitiesFacet;
	'siteMetrics.getButtonClicksByCountry': BitlyAggregateClicksForBitlinksByFacet;
	'siteMetrics.getButtonClicksByDevice': BitlyAggregateClicksForBitlinksByFacet;
	'siteMetrics.getButtonClicksOverTime': BitlyAggregateClicksForBitlinks;
	'siteMetrics.getCardDownloadsOverTime': BitlyAggregateClicksForBitlinks;
	'siteMetrics.getOverview': {
		views?: number | null;
		clicks?: number | null;
		info?: string | null;
	};
	'siteMetrics.getTopButtons': BitlySortedButtons;
	'siteMetrics.getViewsByCity': BitlyAggregateClicksForBitlinksByCitiesFacet;
	'siteMetrics.getViewsByCountry': BitlyAggregateClicksForBitlinksByFacet;
	'siteMetrics.getViewsByDevice': BitlyAggregateClicksForBitlinksByFacet;
	'siteMetrics.getViewsByReferrer': BitlyAggregateClicksForBitlinksByFacet;
	'siteMetrics.getViewsOverTime': BitlyAggregateClicksForBitlinks;
	'sites.addImage': BitlyImageUploadResponse;
	'sites.applyTemplate': BitlyBitlySite;
	'sites.clone': BitlyBitlySite;
	'sites.create': BitlyBitlySite;
	'sites.createBlock': BitlySiteBlock;
	'sites.createContainer': BitlySiteBlock;
	'sites.delete': {
		/** Bitly accepted the call; it answered with no body. */
		success: true;
	};
	'sites.deleteBlock': {
		/** Bitly accepted the call; it answered with no body. */
		success: true;
	};
	'sites.deleteRedirect': {
		/** Bitly accepted the call; it answered with no body. */
		success: true;
	};
	'sites.discardDraft': {
		/** Bitly accepted the call; it answered with no body. */
		success: true;
	};
	'sites.get': BitlyBitlySiteWithBlocks;
	'sites.getLinkPerformance':
		| BitlySiteLinkPerformance
		| {
				/** Bitly accepted the call; it answered with no body. */ success: true;
		  };
	'sites.getMetricsByCity': BitlySiteCityViewMetrics;
	'sites.getMetricsByCountry': BitlySiteViewMetrics;
	'sites.getMetricsByDevice': BitlySiteViewMetrics;
	'sites.getMetricsByReferrer': BitlySiteViewMetrics;
	'sites.getViews': BitlySiteViewMetrics;
	'sites.getViewsSummary': BitlySiteViewsSummary;
	'sites.list': BitlyBitlySites;
	'sites.listTemplates': Array<BitlyTemplate>;
	'sites.prevalidateYoutubeVideo': BitlyYoutubeVideoRequest;
	'sites.publish': BitlyBitlySite;
	'sites.update': BitlyBitlySite;
	'sites.updateAppearance': {
		/** Bitly accepted the call; it answered with no body. */
		success: true;
	};
	'sites.updateBlock': BitlySiteBlock;
	'user.get': BitlyUser;
	'user.getPlatformLimits': BitlyPlatformLimits;
	'user.update': BitlyUser;
	'webhooks.create': BitlyWebhook;
	'webhooks.delete': {
		/** Bitly accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': BitlyWebhook;
	'webhooks.list': BitlyWebhooks;
	'webhooks.update': BitlyWebhook;
	'webhooks.verify': BitlyWebhook;
};
