// Generated from Beehiiv's OpenAPI spec (https://developers.beehiiv.com/welcome/getting-started,
// fetched 2026-12-08); beehiiv-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type BeehiivJsonValue =
	| null
	| boolean
	| number
	| string
	| BeehiivJsonValue[]
	| { [key: string]: BeehiivJsonValue | undefined };

export const BEEHIIV_OPERATION_IDS = [
	'adNetworkOffers.accept',
	'adNetworkOffers.list',
	'adNetworkOffers.listAdvertisements',
	'adNetworkReports.getAccountSummary',
	'adNetworkReports.getSummary',
	'adNetworkReports.list',
	'advertisementOpportunities.list',
	'authors.get',
	'authors.list',
	'automationJourneys.enroll',
	'automationJourneys.get',
	'automationJourneys.list',
	'automations.get',
	'automations.list',
	'automations.listEmails',
	'bulkSubscriptionUpdates.get',
	'bulkSubscriptionUpdates.list',
	'bulkSubscriptionUpdates.updateMany',
	'bulkSubscriptionUpdates.updateStatus',
	'bulkSubscriptions.create',
	'complimentaryAccess.get',
	'complimentaryAccess.list',
	'conditionSets.get',
	'conditionSets.list',
	'contentTags.create',
	'contentTags.delete',
	'contentTags.list',
	'contentTags.update',
	'customFields.create',
	'customFields.delete',
	'customFields.get',
	'customFields.list',
	'customFields.update',
	'dataDeletion.create',
	'dataDeletion.get',
	'dataDeletion.list',
	'engagements.list',
	'exports.createSubscriptionExport',
	'exports.getSubscriptionExport',
	'exports.listSubscriptionExports',
	'newsletterListSubscriptions.create',
	'newsletterListSubscriptions.get',
	'newsletterListSubscriptions.getImport',
	'newsletterListSubscriptions.importMany',
	'newsletterListSubscriptions.list',
	'newsletterListSubscriptions.update',
	'newsletterListSubscriptions.updateBySubscriptionId',
	'newsletterLists.create',
	'newsletterLists.delete',
	'newsletterLists.get',
	'newsletterLists.list',
	'newsletterLists.update',
	'oauthUsers.identify',
	'paidRecommendationsApplications.accept',
	'paidRecommendationsApplications.get',
	'paidRecommendationsApplications.list',
	'paidRecommendationsApplications.reject',
	'paidRecommendationsAutoAcceptSettings.get',
	'paidRecommendationsAutoAcceptSettings.update',
	'paidRecommendationsInvites.create',
	'paidRecommendationsInvites.delete',
	'paidRecommendationsInvites.list',
	'paidRecommendationsOffers.archive',
	'paidRecommendationsOffers.create',
	'paidRecommendationsOffers.get',
	'paidRecommendationsOffers.list',
	'paidRecommendationsOffers.pause',
	'paidRecommendationsOffers.resume',
	'paidRecommendationsOffers.update',
	'paidRecommendationsPartnerships.end',
	'paidRecommendationsPartnerships.get',
	'paidRecommendationsPartnerships.list',
	'paidRecommendationsPartnerships.pause',
	'paidRecommendationsPartnerships.resume',
	'paidRecommendationsReports.get',
	'paidRecommendationsReports.list',
	'paidRecommendationsWallet.get',
	'podcasts.get',
	'podcasts.getEpisode',
	'podcasts.getPrivateFeed',
	'podcasts.getPrivateFeedByEmail',
	'podcasts.list',
	'podcasts.listEpisodes',
	'podcasts.sendPrivateFeedEmail',
	'podcasts.sendPrivateFeedEmailByEmail',
	'polls.get',
	'polls.list',
	'polls.listResponses',
	'postContentTags.add',
	'postContentTags.remove',
	'postTemplates.create',
	'postTemplates.createWorkspace',
	'postTemplates.get',
	'postTemplates.getWorkspace',
	'postTemplates.list',
	'postTemplates.listWorkspace',
	'postTemplates.update',
	'posts.create',
	'posts.delete',
	'posts.get',
	'posts.getAggregateStats',
	'posts.list',
	'posts.preview',
	'posts.sendTest',
	'posts.update',
	'publicationDuplicates.create',
	'publicationDuplicates.get',
	'publicationFields.create',
	'publicationFields.get',
	'publicationFields.list',
	'publicationFields.listValues',
	'publicationFields.update',
	'publicationFields.updateValues',
	'publications.delete',
	'publications.get',
	'publications.list',
	'publications.listTags',
	'publications.update',
	'referralProgram.get',
	'reusableBlocks.create',
	'reusableBlocks.delete',
	'reusableBlocks.get',
	'reusableBlocks.list',
	'reusableBlocks.publish',
	'reusableBlocks.update',
	'segments.create',
	'segments.delete',
	'segments.get',
	'segments.getExpandedResults',
	'segments.list',
	'segments.listMembers',
	'segments.recalculate',
	'subscriptionTags.add',
	'subscriptionTags.remove',
	'subscriptions.create',
	'subscriptions.delete',
	'subscriptions.getByEmail',
	'subscriptions.getById',
	'subscriptions.list',
	'subscriptions.update',
	'subscriptions.updateByEmail',
	'tiers.create',
	'tiers.get',
	'tiers.list',
	'tiers.update',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
	'workspaces.getPermissions',
	'workspaces.identify',
	'workspaces.listPublicationsBySubscriptionEmail',
] as const;

export type BeehiivOperationId = (typeof BEEHIIV_OPERATION_IDS)[number];

export type BeehiivAdvertisementBlockInput = BeehiivBaseBlockInput & {
	/** The ID of the Advertisement opportunity. */
	opportunity_id: string;
};

export type BeehiivAdvertisementLogoBlockInput =
	BeehiivProgrammaticAdsLogoBlockInput & {
		/** The ID of the advertisement opportunity whose logo to display. */
		opportunity_id: string;
	};

export type BeehiivAutomatedAdvertisementKindInput =
	| 'primary'
	| 'secondary'
	| 'tertiary';

export type BeehiivAutomatedAdvertisementPlacementBlockInput =
	BeehiivBaseBlockInput & {
		/** The automated advertisement kind to fill at publish time. */
		advertisement_kind: BeehiivAutomatedAdvertisementKindInput;
	};

/** The prefixed ID of the automation. */
export type BeehiivAutomationIdInput = string;

/** The prefixed ID of the automation journey. */
export type BeehiivAutomationJourneyIdInput = string;

export type BeehiivAutomationJourneysGetRequestStatusInput =
	| 'in_progress'
	| 'completed'
	| 'exited_early'
	| 'all';

export type BeehiivAutomationsGetRequestExpandItemInput = 'stats';

export type BeehiivAutomationsListRequestExpandItemInput = 'stats';

export type BeehiivBaseBlockInput = {
	/** Optional styling for borders, spacing, colors, etc. Only top-level blocks accept it. Inside a `section` or `columns` block, set it on that block instead. */
	visual_settings?: BeehiivVisualSettingsInput | null;
	/** Optional rules for when/where this block is shown, including dynamic content targeting via condition sets. Only top-level blocks accept them. Inside a `section` or `columns` block, set them on that block instead. */
	visibility_settings?: BeehiivVisibilitySettingsInput | null;
};

/** A block in the post content. */
export type BeehiivBlockInput =
	| ({
			type?: 'paragraph';
	  } & BeehiivParagraphBlockInput)
	| ({
			type?: 'image';
	  } & BeehiivImageBlockInput)
	| ({
			type?: 'button';
	  } & BeehiivButtonBlockInput)
	| ({
			type?: 'heading';
	  } & BeehiivHeaderBlockInput)
	| ({
			type?: 'rss';
	  } & BeehiivRssBlockInput)
	| ({
			type?: 'advertisement';
	  } & BeehiivAdvertisementBlockInput)
	| ({
			type?: 'advertisement_logo';
	  } & BeehiivAdvertisementLogoBlockInput)
	| ({
			type?: 'automated_advertisement_placement';
	  } & BeehiivAutomatedAdvertisementPlacementBlockInput)
	| ({
			type?: 'programmatic_ads_logo';
	  } & BeehiivProgrammaticAdsLogoBlockInput)
	| ({
			type?: 'columns';
	  } & BeehiivColumnsBlockInput)
	| ({
			type?: 'list';
	  } & BeehiivListBlockInput)
	| ({
			type?: 'table';
	  } & BeehiivTableBlockInput)
	| ({
			type?: 'html';
	  } & BeehiivHTMLBlockInput)
	| ({
			type?: 'embed_link';
	  } & BeehiivEmbedLinkBlockInput)
	| ({
			type?: 'poll';
	  } & BeehiivPollBlockInput)
	| ({
			type?: 'quote';
	  } & BeehiivQuoteBlockInput)
	| ({
			type?: 'reusable_block';
	  } & BeehiivReusableBlockBlockInput)
	| ({
			type?: 'content_break';
	  } & BeehiivContentBreakBlockInput)
	| ({
			type?: 'paywall_break';
	  } & BeehiivPaywallBreakBlockInput)
	| ({
			type?: 'tip_jar';
	  } & BeehiivTipJarBlockInput)
	| ({
			type?: 'section';
	  } & BeehiivSectionBlockInput);

export type BeehiivBorderStyleInput = 'solid' | 'dashed' | 'dotted';

export type BeehiivButtonBlockInput = BeehiivBaseBlockInput & {
	/** The URL the button should use. */
	href: string;
	/** The text content of the button. */
	text: string;
	/** The target of the button (e.g., _blank). */
	target?: string | null;
	/** The text alignment of the button. */
	alignment?: BeehiivTextAlignmentInput | null;
	/** The size of the button (e.g., small, normal, large). */
	size?: BeehiivSizesInput | null;
};

export type BeehiivColumnBlockInput = {
	/** The column position. This field is deprecated but supported for existing column layouts. */
	position?: BeehiivColumnPositionInput | null;
	/** The column width percentage. When omitted, width is calculated automatically. */
	width?: number | null;
	/** The vertical alignment of the column content. */
	verticalAlign?: BeehiivColumnVerticalAlignmentInput | null;
	/** The blocks that make up the column. Cannot contain `section`, `columns` or `reusable_block` blocks. */
	blocks: Array<BeehiivEmbeddableBlocksInput>;
};

export type BeehiivColumnPositionInput = 'left' | 'right';

export type BeehiivColumnVerticalAlignmentInput = 'top' | 'middle' | 'bottom';

export type BeehiivColumnsBlockInput = BeehiivBaseBlockInput & {
	/** Whether columns should stack vertically on mobile devices. */
	stackOnMobile?: boolean | null;
	/** The blocks that make up the columns. */
	columns: Array<BeehiivColumnBlockInput>;
};

/** The prefixed ID of the complimentary access object. */
export type BeehiivComplimentaryAccessIdInput = string;

/** How multiple conditions are combined when evaluating dynamic content targeting. */
export type BeehiivConditionSetOperatorInput = 'and' | 'or';

/** The purpose of the condition set, indicating its intended use. */
export type BeehiivConditionSetPurposeInput = 'dynamic_content';

export type BeehiivConditionSetShowExpandItemsInput = 'stats';

export type BeehiivContentBreakBlockInput = Record<string, BeehiivJsonValue>;

/** Controls how provided blocks interact with the post's existing content on update. */
export type BeehiivContentMergeStrategyInput =
	| 'replace'
	| 'append_to_template'
	| 'append'
	| 'prepend';

/** The prefixed ID of the content tag. */
export type BeehiivContentTagIdInput = string;

/** The name of the content tag as shown on the website. Names are unique per publication, ignoring case, and cannot be blank. */
export type BeehiivContentTagNameInput = string;

/** The URL slug of the content tag's page. Lowercase letters, numbers and underscores, separated by single hyphens. */
export type BeehiivContentTagSlugInput = string;

export type BeehiivCustomFieldDataTypeInput =
	| string
	| number
	| boolean
	| Array<string>;

/** A single custom field filter condition. */
export type BeehiivCustomFieldFilterInput = {
	/** The display name of the custom field (case-insensitive match). Must be an existing custom field on the publication. */
	name: string;
	/** The comparison operator for the filter (e.g., `equal`, `not_equal`, `contains`, `exists`, `does_not_exist`). Available operators depend on the custom field's type. */
	operator: string;
	/** The value to compare against. Required for all operators except `exists` and `does_not_exist`. */
	value?: string | null;
};

/** The type of value being stored in the custom field. */
export type BeehiivCustomFieldTypeInput =
	| 'string'
	| 'integer'
	| 'boolean'
	| 'date'
	| 'datetime'
	| 'list'
	| 'double';

/** The object required for setting custom field values on a subscription */
export type BeehiivCustomFieldValueInput = {
	/** The name of the existing custom field */
	name?: string | null;
	/** The value stored for the subscription */
	value?: BeehiivCustomFieldDataTypeInput | null;
};

/** Create a dynamic segment by filtering subscribers based on custom field values. The segment is processed asynchronously and will initially have a `pending` status. */
export type BeehiivCustomFieldsInput = {
	/** The logical operator used to combine multiple custom field filters. Defaults to `and` if not specified. */
	operator?: BeehiivCustomFieldsLogicalOperatorInput | null;
	custom_fields: Array<BeehiivCustomFieldFilterInput>;
};

export type BeehiivCustomFieldsLogicalOperatorInput = 'and' | 'or';

/** Override publication double-opt settings for this subscription. */
export type BeehiivDoubleOptOverrideInput = string;

/** A list of email addresses to be included in the segment. Only existing subscribers will be matched — unlike the beehiiv UI, this endpoint does not import or create new subscriptions for unrecognized email addresses. Emails that do not correspond to an existing subscription in the publication… */
export type BeehiivEmailsInput = {
	emails: Array<string>;
};

export type BeehiivEmbedLinkBlockInput = BeehiivBaseBlockInput & {
	/** The URL of the embed link. */
	url: string;
};

/** A block in the post content that can be embedded within a column. */
export type BeehiivEmbeddableBlocksInput =
	| ({
			type?: 'paragraph';
	  } & BeehiivParagraphBlockInput)
	| ({
			type?: 'image';
	  } & BeehiivImageBlockInput)
	| ({
			type?: 'button';
	  } & BeehiivButtonBlockInput)
	| ({
			type?: 'heading';
	  } & BeehiivHeaderBlockInput)
	| ({
			type?: 'rss';
	  } & BeehiivRssBlockInput)
	| ({
			type?: 'advertisement';
	  } & BeehiivAdvertisementBlockInput)
	| ({
			type?: 'advertisement_logo';
	  } & BeehiivAdvertisementLogoBlockInput);

/** The prefixed ID of the endpoint. */
export type BeehiivEndpointIdInput = string;

/** The prefixed ID of the export. */
export type BeehiivExportIdInput = string;

/** The prefixed ID of the external RSS feed. */
export type BeehiivExternalRssFeedIdInput = string;

/** The prefixed ID of the guest author. */
export type BeehiivGuestAuthorIdInput = string;

export type BeehiivHTMLBlockInput = BeehiivBaseBlockInput & {
	/** The raw HTML content. Note that `<style>` and `<link>` tags are removed during sanitization — use inline styles for all visual styling. */
	html: string;
};

export type BeehiivHeaderBlockInput = BeehiivBaseBlockInput & {
	/** The level of the header (e.g., 1, 2, 3, etc.). */
	level: BeehiivHeadingLevelInput;
	/** The text alignment of the header (e.g., left, center, right). */
	textAlignment?: BeehiivTextAlignmentInput | null;
	/** The text content of the header. Ignored if `formattedText` is provided. */
	text?: string | null;
	/** The formatted content of the header, supporting links and inline styling. */
	formattedText?: Array<BeehiivParagraphBlockTextSectionInput> | null;
	/** Whether the header should be an anchor header. */
	anchorHeader?: boolean | null;
	/** Whether the header should be included in the table of contents. */
	anchorIncludeInToc?: boolean | null;
};

/** The level of the header. */
export type BeehiivHeadingLevelInput = '1' | '2' | '3' | '4' | '5' | '6';

export type BeehiivImageBlockInput = BeehiivBaseBlockInput & {
	/** The URL of the image. */
	imageUrl: string;
	/** The URL that the image should link to. */
	url?: string | null;
	/** The title of the image. */
	title?: string | null;
	/** Alternative text for the image. */
	alt_text?: string | null;
	/** A caption for the image. */
	caption?: string | null;
	/** The text alignment of the image. */
	imageAlignment?: BeehiivTextAlignmentInput | null;
	/** The text alignment of the caption. */
	captionAlignment?: BeehiivTextAlignmentInput | null;
	/** The width of the image. Should be between 1 and 100. */
	width?: number | null;
};

export type BeehiivLinkInput = {
	/** The URL of the link. */
	href: string;
	/** The target of the link (e.g., _blank). */
	target?: string | null;
};

export type BeehiivListBlockInput = BeehiivBaseBlockInput & {
	/** The items in the list. */
	items: Array<BeehiivListBlockItemInput>;
	/** The type of list (e.g., ordered, unordered). */
	listType?: BeehiivListTypeInput | null;
	/** The number to start the list at. Only applicable if listType is ordered. */
	startNumber?: number | null;
};

/** A list item as either plain text or formatted text data. */
export type BeehiivListBlockItemInput = string | BeehiivListBlockItemDataInput;

export type BeehiivListBlockItemDataInput = {
	/** The plain text content of the list item. */
	text?: string | null;
	/** The formatted content of the list item. */
	formattedText?: Array<BeehiivParagraphBlockTextSectionInput> | null;
};

/** The type of list (e.g., ordered, unordered). */
export type BeehiivListTypeInput = 'ordered' | 'unordered';

/** Sending identity for posts sent to this list. Each field falls back to the publication when left unset. */
export type BeehiivNewsletterListEmailSettingsInput = {
	/** Email address to send from. Must be an existing from address owned by the publication. Returns 422 if not found. */
	from_address?: string | null;
	/** Email address to set as Reply-To. Must be a verified reply-to address owned by the publication. Returns 422 if not found. */
	reply_to_address?: string | null;
	/** The sender name preset, expressed as a composition key: either a single token, or `<token>|<connector>|<token>`. Tokens are `brand`, `list`, `authors_first` and `authors_full`; connectors are `from`, `with`, `by`, `at`, `comma`, `colon` and `space`. For the list Weekly Digest on the publication… */
	sender_name?: string | null;
};

/** The prefixed ID of the newsletter list. */
export type BeehiivNewsletterListIdInput = string;

/** The prefixed ID of the newsletter list subscription. */
export type BeehiivNewsletterListSubscriptionIdInput = string;

/** Valid status values when updating a newsletter list. draft is not permitted. */
export type BeehiivNewsletterListWritableStatusInput = 'active' | 'archived';

export type BeehiivNumberOfDaysInput = number;

/** The prefixed ID of the Stripe customer. */
export type BeehiivOptionalStripeCustomerIdInput = string | null;

export type BeehiivPaidRecommendationAgreementOrderByInput =
	| 'created'
	| 'updated';

export type BeehiivPaidRecommendationApplicationStatusInput =
	| 'pending'
	| 'rejected'
	| 'frozen'
	| 'archived';

export type BeehiivPaidRecommendationPartnershipStatusInput =
	| 'active'
	| 'paused'
	| 'inactive'
	| 'frozen'
	| 'archived';

/** The prefixed ID of the paid recommendations agreement. */
export type BeehiivPaidRecommendationsAgreementIdInput = string;

export type BeehiivPaidRecommendationsAutoAcceptConditionInput = {
	/** The attribute of the applying publication to check. */
	name: BeehiivPaidRecommendationsAutoAcceptConditionNameInput;
	/** How to compare the attribute to the values. */
	operator: BeehiivPaidRecommendationsAutoAcceptConditionOperatorInput;
	/** The values to compare against. A condition with no values matches every application. */
	values: Array<string>;
};

/** The attribute of the applying publication a condition checks. `category` matches the publication's category tag IDs, `language` matches its language code (for example `en`), and `audience_country` matches ISO 3166-1 alpha-2 country codes (for example `US`). */
export type BeehiivPaidRecommendationsAutoAcceptConditionNameInput =
	| 'category'
	| 'language'
	| 'audience_country';

/** How a condition compares the applying publication to its values. `equals` matches when any value applies and `does_not_equal` matches when none do. `majority_is` is meant for `audience_country`: it matches when most of the publication's subscribers are in the listed countries. For other… */
export type BeehiivPaidRecommendationsAutoAcceptConditionOperatorInput =
	| 'equals'
	| 'does_not_equal'
	| 'majority_is';

/** The prefixed ID of the paid recommendations invite. */
export type BeehiivPaidRecommendationsInviteIdInput = string;

/** The status to create the offer in.<br>`draft` - Create the offer without listing it.<br>`live` - Create the offer and go live straight away. The wallet must hold at least 10 times the cost per subscriber. */
export type BeehiivPaidRecommendationsOfferCreateStatusInput = 'draft' | 'live';

/** The prefixed ID of the paid recommendations offer. */
export type BeehiivPaidRecommendationsOfferIdInput = string;

/** The status of the offer.<br>`draft` - Not visible to other publications yet.<br>`live` - Paying partners for subscribers. A replaced live offer that still has partners is also reported as live.<br>`inactive` - Paused. Partners are paused and pending applications are archived.<br>`archived` -… */
export type BeehiivPaidRecommendationsOfferStatusInput =
	| 'draft'
	| 'live'
	| 'inactive'
	| 'archived';

/** How subscribers are verified before the offer pays for them.<br>`standard` - The default verification checks.<br>`relaxed` - Fewer verification checks. */
export type BeehiivPaidRecommendationsOfferVerificationModeInput =
	| 'standard'
	| 'relaxed';

export type BeehiivParagraphBlockInput = BeehiivBaseBlockInput & {
	/** The plaintext content of the paragraph. */
	plaintext?: string | null;
	/** The formatted content of the paragraph. */
	formattedText?: Array<BeehiivParagraphBlockTextSectionInput> | null;
	/** The text alignment of the paragraph (e.g., left, center, right). */
	textAlignment?: BeehiivTextAlignmentInput | null;
	/** Legacy paragraph alignment field. Use `textAlignment` for new integrations. */
	textAlign?: BeehiivTextAlignmentInput | null;
};

export type BeehiivParagraphBlockTextSectionInput = {
	/** The text content of the paragraph. */
	text: string;
	/** The inline styles for the text. */
	styling?: Array<BeehiivParagraphBlockTextStyleInput> | null;
	/** The CSS color value for the text. */
	text_color?: string | null;
	/** The CSS color value for the text highlight. */
	highlight_color?: string | null;
	/** The link of the text. */
	link?: BeehiivLinkInput | null;
};

/** Inline formatting to apply to a formatted text section. `strikethrough` renders as a strike mark. */
export type BeehiivParagraphBlockTextStyleInput =
	| 'bold'
	| 'italic'
	| 'underline'
	| 'strikethrough';

export type BeehiivPaywallBreakBlockInput = {
	/** The ID of the paywall. */
	paywall_id: BeehiivPaywallIdInput;
};

/** The prefixed ID of the paywall. */
export type BeehiivPaywallIdInput = string;

/** The prefixed ID of the podcast episode. */
export type BeehiivPodcastEpisodeIdInput = string;

/** The field that episode list results are sorted by. Defaults to `displayed_date`<br>`created` - The time in which the episode was first created.<br>`updated` - The time the episode was last updated.<br>`publish_date` - The exact time the system published the episode (when it went live), not the… */
export type BeehiivPodcastEpisodeOrderByInput =
	| 'created'
	| 'updated'
	| 'publish_date'
	| 'displayed_date';

/** The status of the episode.<br>`draft` - Not yet published.<br>`scheduled` - Scheduled for future publication.<br>`published` - Available via web and RSS.<br>`archived` - No longer available via web or RSS. */
export type BeehiivPodcastEpisodeStatusInput =
	| 'draft'
	| 'scheduled'
	| 'published'
	| 'archived';

/** The prefixed ID of the podcast. */
export type BeehiivPodcastShowIdInput = string;

/** The status of the podcast.<br>`draft` - No episodes have been published.<br> `live` - Published and active.<br>`archived` - The podcast is no longer active. */
export type BeehiivPodcastShowStatusInput = 'draft' | 'live' | 'archived';

export type BeehiivPollBlockInput = BeehiivBaseBlockInput & {
	/** The ID of the poll you wish to include. */
	poll_id: BeehiivPollIdInput;
	/** Whether to show the poll options initially. Defaults to false. */
	show_options_initially?: boolean | null;
};

/** The prefixed ID of the poll. */
export type BeehiivPollIdInput = string;

export type BeehiivPollOrderByInput = 'created' | 'name';

export type BeehiivPollResponsesExpandItemsInput = 'post';

export type BeehiivPollResponsesOrderByInput = 'created';

export type BeehiivPollsExpandItemsInput =
	| 'stats'
	| 'poll_responses'
	| 'trivia_answer';

export type BeehiivPostAudienceFilterInput = 'free' | 'premium' | 'all';

export type BeehiivPostEmailCaptureTypeOverrideInput =
	| 'none'
	| 'gated'
	| 'popup';

export type BeehiivPostEmailRecipientsInput = {
	/** The tier IDs to target. Accepts specific tier UUIDs or the special values `"free"`, `"premium"`, or `"all"`. When `"all"` is provided, targets all subscriber tiers — free subscribers, and premium subscribers if the publication has an active paid tier. Cannot be combined with `include_segment_ids`. */
	tier_ids?: Array<string> | null;
	/** Cannot be combined with `tier_ids`. */
	include_segment_ids?: Array<BeehiivSegmentIdInput> | null;
	exclude_segment_ids?: Array<BeehiivSegmentIdInput> | null;
};

export type BeehiivPostEmailSettingsInput = {
	from_address?: string | null;
	custom_live_url?: string | null;
	display_title_in_email?: boolean | null;
	display_byline_in_email?: boolean | null;
	display_subtitle_in_email?: boolean | null;
	email_header_engagement_buttons?: string | null;
	email_header_social_share?: string | null;
	email_preview_text?: string | null;
	email_subject_line?: string | null;
	/** Email address to set as Reply-To. Must be a verified reply-to address owned by the publication. Returns 422 if not found. */
	reply_to_address?: string | null;
	/** The sender name preset, expressed as a composition key: either a single token, or `<token>|<connector>|<token>`. Tokens are `brand`, `list`, `authors_first` and `authors_full`; connectors are `from`, `with`, `by`, `at`, `comma`, `colon` and `space`. For a post by Jane Doe on the publication Bee… */
	sender_name?: string | null;
};

export type BeehiivPostExpandFieldInput =
	| 'stats'
	| 'free_web_content'
	| 'free_email_content'
	| 'free_rss_content'
	| 'premium_web_content'
	| 'premium_email_content'
	| 'recipients';

/** The prefixed ID of the post. */
export type BeehiivPostIdInput = string;

export type BeehiivPostMetadataInput = {
	default_description?: string | null;
	default_title?: string | null;
	og_description?: string | null;
	og_title?: string | null;
	twitter_description?: string | null;
	twitter_title?: string | null;
};

export type BeehiivPostOrderByInput =
	| 'created'
	| 'publish_date'
	| 'displayed_date';

export type BeehiivPostPlatformFilterInput = 'web' | 'email' | 'both' | 'all';

export type BeehiivPostPublishStatusInput = 'draft' | 'confirmed';

/** Controls who receives the post. If omitted entirely, defaults to free tier only on both web and email. If a channel key (web or email) is provided but empty, no targets are created for that channel — omit the key to skip a channel. */
export type BeehiivPostRecipientsInput = {
	/** Web audience targeting. Omit this key to create no web targets. */
	web?: BeehiivPostWebRecipientsInput | null;
	/** Email audience targeting. Omit this key to create no email targets. */
	email?: BeehiivPostEmailRecipientsInput | null;
};

export type BeehiivPostSocialShareInput =
	| 'comments_and_likes_only'
	| 'with_comments_and_likes'
	| 'top'
	| 'none';

export type BeehiivPostStatusFilterInput =
	| 'draft'
	| 'confirmed'
	| 'archived'
	| 'all';

export type BeehiivPostTemplateEmailSettingsInput = {
	/** Whether the title is displayed in the email. */
	display_title_in_email?: boolean | null;
	/** Whether the byline is displayed in the email. */
	display_byline_in_email?: boolean | null;
	/** Whether the subtitle is displayed in the email. */
	display_subtitle_in_email?: boolean | null;
	/** Whether the engagement buttons are displayed in the email header. */
	email_header_engagement_buttons?: boolean | null;
	/** Whether the social share links are displayed in the email header. */
	email_header_social_share?: boolean | null;
	/** The preview text of the email. */
	email_preview_text?: string | null;
	/** The subject line of the email. */
	email_subject_line?: string | null;
	/** The address the email is sent from. */
	from_address?: string | null;
	/** The address replies are directed to. */
	reply_to_address?: string | null;
	/** The sender name preset, expressed as a composition key: either a single token, or `<token>|<connector>|<token>`. Tokens are `brand`, `list`, `authors_first` and `authors_full`; connectors are `from`, `with`, `by`, `at`, `comma`, `colon` and `space`. */
	sender_name?: string | null;
};

export type BeehiivPostTemplateExpandFieldInput =
	| 'free_web_content'
	| 'free_email_content'
	| 'free_rss_content'
	| 'premium_web_content'
	| 'premium_email_content';

/** The prefixed ID of the post template. */
export type BeehiivPostTemplateIdInput = string;

export type BeehiivPostTemplateWebSettingsInput = {
	/** The headline posts built from this template start with. */
	title?: string | null;
	/** The subtitle posts built from this template start with. */
	subtitle?: string | null;
	/** Whether the title is displayed on the web. */
	display_title_on_web?: boolean | null;
	/** Whether the subtitle is displayed on the web. */
	display_subtitle_on_web?: boolean | null;
	/** Whether the thumbnail is displayed on the web. */
	display_thumbnail_on_web?: boolean | null;
	/** The prefixed ID of the paywall applied at the template's paywall break. */
	paywall_id?: string | null;
	/** The price offered at the template's paywall break. Templates created in the beehiiv app store this as a bare UUID, so it is not returned as a prefixed ID. */
	paywall_break_price_id?: string | null;
};

export type BeehiivPostWebRecipientsInput = {
	/** The tier IDs to target. Accepts specific tier UUIDs or the special values `"free"`, `"premium"`, or `"all"`. When `"all"` is provided, targets all subscriber tiers — free subscribers, and premium subscribers if the publication has an active paid tier. */
	tier_ids?: Array<string> | null;
	include_segment_ids?: Array<BeehiivSegmentIdInput> | null;
	exclude_segment_ids?: Array<BeehiivSegmentIdInput> | null;
};

export type BeehiivPostWebSettingsInput = {
	display_subtitle_on_web?: boolean | null;
	display_thumbnail_on_web?: boolean | null;
	display_title_on_web?: boolean | null;
	hide_from_feed?: boolean | null;
	paywall_break_price_id?: BeehiivPriceIdInput | null;
	paywall_id?: BeehiivPaywallIdInput | null;
	slug?: string | null;
};

export type BeehiivPostsListRequestHiddenFromFeedInput =
	| 'all'
	| 'true'
	| 'false';

/** The prefixed ID of the price. */
export type BeehiivPriceIdInput = string;

export type BeehiivProgrammaticAdsLogoBlockInput = BeehiivBaseBlockInput & {
	/** The sponsor text to display with the advertisement logo. Required. */
	override_sponsor_text: BeehiivProgrammaticAdsSponsorTextInput;
	/** The logo width as a percentage. Must be greater than 0. Defaults to 100. */
	override_width?: number | null;
	/** The logo alignment. Defaults to center. */
	override_align?: BeehiivTextAlignmentInput | null;
};

export type BeehiivProgrammaticAdsSponsorTextInput =
	| 'sponsored_by'
	| 'together_with'
	| 'in_partnership_with'
	| 'presented_by'
	| 'todays_sponsor';

/** A part of a publication that can be copied into the new publication. */
export type BeehiivPublicationDuplicateComponentInput =
	| 'custom_fields'
	| 'subscriber_tags'
	| 'newsletter_lists'
	| 'segments'
	| 'post_templates'
	| 'website_design'
	| 'automations'
	| 'webhooks';

/** The prefixed ID of the publication duplicate. */
export type BeehiivPublicationDuplicateIdInput = string;

/** Colors, fonts and styles applied to the new publication's website when `website_design` is copied. Colors are hex values such as `#030712`. Only the fields you send are changed. */
export type BeehiivPublicationDuplicateWebsiteThemeInput = {
	primary_color?: string | null;
	text_on_primary_color?: string | null;
	secondary_color?: string | null;
	text_on_secondary_color?: string | null;
	tertiary_color?: string | null;
	text_on_tertiary_color?: string | null;
	background_color?: string | null;
	text_on_background_color?: string | null;
	subscribe_background_color?: string | null;
	text_on_subscribe_background_color?: string | null;
	border_color?: string | null;
	/** One of `round`, `square`, or `circle`. */
	border_style?: string | null;
	border_radius?: string | null;
	header_font?: string | null;
	body_font?: string | null;
	button_font?: string | null;
	/** One of `light`, `dark`, or `secondary`. */
	content_theme?: string | null;
	/** One of `light`, `dark`, or `secondary`. */
	subscribe_theme?: string | null;
	/** One of `none`, `sm`, `md`, or `lg`. */
	logo_shadow?: string | null;
	post_page_custom_css?: string | null;
};

export type BeehiivPublicationEngagementEmailTypeInput =
	| 'all'
	| 'post'
	| 'message';

export type BeehiivPublicationEngagementGranularityInput =
	| 'day'
	| 'week'
	| 'month';

export type BeehiivPublicationFieldConditionInput = {
	/** The publication field to test, as a single merge tag such as `{{pub.weather_url}}`, or `{{pub.weather.temp}}` for a key of a JSON field. Formatted variants such as `{{pub.launch_date_mdy}}` are not accepted. */
	field: string;
	/** How to test the field. Every kind accepts `is_blank`, `is_not_blank`, `is_default`, `is_not_default`, `equal` and `not_equal`. Text, URL, image URL and RSS feed URL fields add `contain`, `not_contain`, `start_with` and `end_with`. Number and date fields add `greater_than`,… */
	operator: string;
	/** What to compare the field with, for operators that take a value: a literal, or another publication field of the same kind as a single merge tag. Numbers must be plain decimals, optionally in exponent form such as `1e5`, and dates must be in `yyyy-MM-dd` form. Boolean fields take only `true` or… */
	value?: string | null;
};

export type BeehiivPublicationFieldConditionsInput = {
	/** How to combine the conditions. Defaults to "and" (every condition must pass). Use "or" to show the block when any condition passes. */
	logical_operator?: BeehiivConditionSetOperatorInput | null;
	/** The conditions to test. */
	conditions: Array<BeehiivPublicationFieldConditionInput>;
};

/** The prefixed ID of the publication field. */
export type BeehiivPublicationFieldIdInput = string;

/** The type of value the publication field holds. */
export type BeehiivPublicationFieldKindInput =
	| 'text'
	| 'number'
	| 'boolean'
	| 'date'
	| 'color'
	| 'url'
	| 'image_url'
	| 'rss_feed_url'
	| 'json';

export type BeehiivPublicationFieldResponseKeyInput = {
	/** The name of the key within the JSON response body. */
	key: string;
	/** The type of value the key holds. */
	kind: BeehiivPublicationFieldResponseKeyKindInput;
};

/** The type of value a declared key inside a JSON response holds. */
export type BeehiivPublicationFieldResponseKeyKindInput =
	| 'text'
	| 'number'
	| 'date'
	| 'url'
	| 'image_url';

export type BeehiivPublicationFieldStatusInput = 'active' | 'archived';

export type BeehiivPublicationFieldStatusFilterInput =
	| 'active'
	| 'archived'
	| 'all';

/** Where the value for each publication comes from. */
export type BeehiivPublicationFieldValueSourceInput = 'static' | 'fetched';

/** The prefixed ID of the publication. */
export type BeehiivPublicationIdInput = string;

export type BeehiivPublicationsBySubscriptionEmailRequestExpandItemInput =
	| 'subscription'
	| 'publication'
	| 'subscription_custom_fields';

export type BeehiivPublicationsGetRequestExpandItemInput =
	| 'stats'
	| 'stat_active_subscriptions'
	| 'stat_active_premium_subscriptions'
	| 'stat_active_free_subscriptions'
	| 'stat_average_open_rate'
	| 'stat_average_click_rate'
	| 'stat_total_sent'
	| 'stat_total_unique_opened'
	| 'stat_total_clicked';

export type BeehiivPublicationsListRequestOrderByInput = 'created' | 'name';

export type BeehiivPublicationsRequestExpandItemInput =
	| 'stats'
	| 'stat_active_subscriptions'
	| 'stat_active_premium_subscriptions'
	| 'stat_active_free_subscriptions'
	| 'stat_average_open_rate'
	| 'stat_average_click_rate'
	| 'stat_total_sent'
	| 'stat_total_unique_opened'
	| 'stat_total_clicked';

export type BeehiivQuoteBlockInput = BeehiivBaseBlockInput & {
	/** The type of quote block. Defaults to "block". */
	variant?: BeehiivQuoteVariantInput | null;
	/** The text of the quote. */
	quote: string;
	/** The text alignment of the quote. Defaults depend on the variant. */
	alignment?: BeehiivTextAlignmentInput | null;
	/** The author of the quote. */
	author?: string | null;
};

/** The variant of the quote block. */
export type BeehiivQuoteVariantInput = 'block' | 'inline' | 'quotation';

export type BeehiivReferralConditionInput = 'eq' | 'gt' | 'lt';

/** The direction of the request. Defaults to `asc`. */
export type BeehiivRequestDirectionInput = 'asc' | 'desc';

export type BeehiivReusableBlockBlockInput = {
	/** The ID of a published body block from the workspace's reusable blocks. The post shows the block's latest content until the post is published, when that content is copied into the post. Reusable blocks can be placed at the top level of `blocks` only: not in `body_content`, not inside `section` or… */
	reusable_block_id: BeehiivReusableBlockIdInput;
};

/** The prefixed ID of the reusable block. */
export type BeehiivReusableBlockIdInput = string;

export type BeehiivReusableBlockKindInput = 'header' | 'footer' | 'body';

export type BeehiivReusableBlockStatusInput = 'active' | 'archived';

export type BeehiivReusableBlockStatusFilterInput =
	| 'active'
	| 'archived'
	| 'all';

/** A block in the post content. */
export type BeehiivRssBlockInput = BeehiivBaseBlockInput & {
	/** The ID of the external RSS feed. */
	externalRssFeedId?: BeehiivExternalRssFeedIdInput | null;
	/** The URL of the RSS feed. */
	rssFeedUrl?: string | null;
	/** The layout of the articles from the feed. */
	articleLayout?: BeehiivRssBlockLayoutInput | null;
	/** How to select feed articles, by count or time window. */
	selectionMode?: BeehiivRssSelectionModeInput | null;
	/** Trailing window in hours when selectionMode is time. */
	timeWindowHours?: number | null;
	/** The number of articles to show from the feed. */
	articlesToShow?: number | null;
	/** Whether to show a call to action. */
	showCta?: boolean | null;
	/** The text of the call to action. Applicable if ctaStyle is button or link. */
	ctaText?: string | null;
	/** The style of the call to action. */
	ctaStyle?: BeehiivRssCtaStyleInput | null;
	/** The alignment of the call to action. */
	ctaAlignment?: BeehiivRssCtaAlignmentInput | null;
	/** Whether or not to refresh the contents from the RSS feed before sending out the email. */
	refreshOnSend?: boolean | null;
	/** Whether to show the article title. */
	showArticleTitle?: boolean | null;
	/** Whether to show the article thumbnail. */
	showArticleThumbnail?: boolean | null;
	/** The position of the thumbnail. */
	thumbnailPosition?: BeehiivRssThumbnailPositionInput | null;
	/** Whether to show the author. */
	showAuthor?: boolean | null;
	/** Whether to show the date the article was published */
	showPublishedDate?: boolean | null;
	/** Whether to show the categories. */
	showCategories?: boolean | null;
	/** Whether to show the article description. */
	showDescription?: boolean | null;
	/** Whether to show the article content. */
	showContent?: boolean | null;
};

/** The layout of the articles from the feed. */
export type BeehiivRssBlockLayoutInput = '1-col' | '2-col' | '3-col' | '4-col';

/** The alignment of the call to action. */
export type BeehiivRssCtaAlignmentInput = 'Left' | 'Center' | 'Right';

/** The style of the call to action. */
export type BeehiivRssCtaStyleInput =
	| 'CTA button'
	| 'CTA link'
	| 'Title as link'
	| 'Thumbnail as link'
	| 'Title and thumbnail as link';

/** How feed articles are selected, by count or time window. */
export type BeehiivRssSelectionModeInput = 'count' | 'time';

/** The position of the thumbnail. */
export type BeehiivRssThumbnailPositionInput =
	| 'Above Title'
	| 'Below Title'
	| 'Left of content'
	| 'Right of content'
	| 'Alternating Horizontally';

export type BeehiivSectionBlockInput = {
	/** The blocks to group inside this section. Must contain at least one block. Cannot contain `section`, `columns` or `reusable_block` blocks. */
	blocks: Array<BeehiivSectionableBlockInput>;
	/** Optional styling applied to the section as a whole (background color, padding, borders, etc.). */
	visual_settings?: BeehiivVisualSettingsInput | null;
	/** Optional rules for when/where this section is shown, including dynamic content targeting via condition sets. */
	visibility_settings?: BeehiivVisibilitySettingsInput | null;
};

/** A block that can appear inside a section. Excludes `section` and `columns` (TipTap's schema does not allow nested sections), and `reusable_block`, whose content can hold a section. */
export type BeehiivSectionableBlockInput =
	| ({
			type?: 'paragraph';
	  } & BeehiivParagraphBlockInput)
	| ({
			type?: 'image';
	  } & BeehiivImageBlockInput)
	| ({
			type?: 'button';
	  } & BeehiivButtonBlockInput)
	| ({
			type?: 'heading';
	  } & BeehiivHeaderBlockInput)
	| ({
			type?: 'rss';
	  } & BeehiivRssBlockInput)
	| ({
			type?: 'advertisement';
	  } & BeehiivAdvertisementBlockInput)
	| ({
			type?: 'advertisement_logo';
	  } & BeehiivAdvertisementLogoBlockInput)
	| ({
			type?: 'list';
	  } & BeehiivListBlockInput)
	| ({
			type?: 'table';
	  } & BeehiivTableBlockInput)
	| ({
			type?: 'html';
	  } & BeehiivHTMLBlockInput)
	| ({
			type?: 'embed_link';
	  } & BeehiivEmbedLinkBlockInput)
	| ({
			type?: 'poll';
	  } & BeehiivPollBlockInput)
	| ({
			type?: 'quote';
	  } & BeehiivQuoteBlockInput)
	| ({
			type?: 'content_break';
	  } & BeehiivContentBreakBlockInput)
	| ({
			type?: 'paywall_break';
	  } & BeehiivPaywallBreakBlockInput)
	| ({
			type?: 'tip_jar';
	  } & BeehiivTipJarBlockInput);

/** The prefixed ID of the segment. */
export type BeehiivSegmentIdInput = string;

export type BeehiivSegmentMembersExpandItemsInput =
	| 'stats'
	| 'custom_fields'
	| 'referrals'
	| 'tags'
	| 'subscription_premium_tiers';

export type BeehiivSegmentOrderByInput = 'created' | 'last_calculated';

export type BeehiivSegmentRequestStatusInput =
	| 'pending'
	| 'processing'
	| 'completed'
	| 'failed'
	| 'all';

/** Input for segment creation. Use `subscriptions` or `emails` to create a manual segment from explicit lists, or `custom_fields` to create a dynamic segment filtered by custom field values. */
export type BeehiivSegmentSubscriptionInputInput =
	| ({
			type?: 'subscriptions';
	  } & BeehiivSubscriptionsInput)
	| ({
			type?: 'emails';
	  } & BeehiivEmailsInput)
	| ({
			type?: 'custom_fields';
	  } & BeehiivCustomFieldsInput);

/** The type of segment.<br>`dynamic` - The segment is recalculated at set intervals.<br>`static` - The segment is calculated once at creation.<br>`manual` - The segment is not calculated at all. The results are created via CSV. */
export type BeehiivSegmentTypeInput = 'dynamic' | 'static' | 'manual' | 'all';

export type BeehiivSegmentsExpandItemsInput = 'stats';

/** The sizes of the button. */
export type BeehiivSizesInput = 'small' | 'normal' | 'large';

/** Which column set the export uses. `full` matches the standard subscriber export (send stats, tiers, custom fields, newsletter lists); `basic` is the quicker email/status/tier export. */
export type BeehiivSubscriptionExportVariantInput = 'full' | 'basic';

/** The prefixed ID of the subscription. */
export type BeehiivSubscriptionIdInput = string;

export type BeehiivSubscriptionRequestInput = {
	/** The email address of the subscription. */
	email: string;
	/** Whether or not to reactivate the subscription if they have already unsubscribed. This option should be used only if the subscriber is knowingly resubscribing. */
	reactivate_existing?: boolean | null;
	send_welcome_email?: boolean | null;
	/** The source of the subscription. */
	utm_source?: string | null;
	/** The medium of the subscription */
	utm_medium?: string | null;
	/** The acquisition campaign of the subscription */
	utm_campaign?: string | null;
	/** The acquisition term; typically the keyword or search term */
	utm_term?: string | null;
	/** The acquisition content; typically used for A/B testing or ad variations */
	utm_content?: string | null;
	/** The website that the subscriber was referred from */
	referring_site?: string | null;
	/** This should be a subscribers referral_code. This gives referral credit for the new subscription. */
	referral_code?: string | null;
	/** The custom fields must already exist for the publication. Any new custom fields here will be discarded. */
	custom_fields?: Array<BeehiivCustomFieldValueInput> | null;
	/** Override the publication's default double opt-in settings for this subscription. Possible values are: - "on" — The subscriber will receive a double opt-in confirmation email and will need to confirm their subscription prior to being marked as active. - "off" — The subscriber will be marked as… */
	double_opt_override?: BeehiivDoubleOptOverrideInput | null;
	/** The tier for this subscription. */
	tier?: BeehiivSubscriptionsCreateRequestTierInput | null;
	/** An array of premium tier names to assign to this subscription. When provided, the subscription will be assigned to premium tiers matching these names. Can be combined with `premium_tier_ids` to include tiers from both (duplicates are removed). Takes precedence over the `tier` parameter. */
	premium_tiers?: Array<string> | null;
	/** An array of premium tier IDs to assign to this subscription. When provided, the subscription will be assigned to these specific premium tiers. Can be combined with `premium_tiers` to include tiers from both (duplicates are removed). Takes precedence over the `tier` parameter. */
	premium_tier_ids?: Array<string> | null;
	/** The Stripe customer ID for this subscription. */
	stripe_customer_id?: BeehiivOptionalStripeCustomerIdInput | null;
	/** Enroll the subscriber into automations after their subscription has been created. Requires the automations to have an active *Add by API* trigger. */
	automation_ids?: Array<string> | null;
	/** An array of newsletter list prefixed IDs to subscribe the new subscription to. The newsletter lists must belong to the same publication. */
	newsletter_list_ids?: Array<string> | null;
	/** When true, the subscriber will not be auto-subscribed to newsletter lists configured with auto-subscribe. Defaults to false. */
	skip_newsletter_list_auto_subscribe?: boolean | null;
	/** The prefixed ID of a complimentary access object to apply to this subscription. The complimentary access must belong to the same publication. */
	complimentary_gift_id?: BeehiivComplimentaryAccessIdInput | null;
};

/** A list of subscription IDs to be included in the segment. Will be skipped if the subscription does not already exist in the publication. */
export type BeehiivSubscriptionsInput = {
	subscriptions: Array<BeehiivSubscriptionIdInput>;
};

/** The tier for this subscription. */
export type BeehiivSubscriptionsCreateRequestTierInput = 'free' | 'premium';

export type BeehiivSubscriptionsGetRequestExpandItemInput =
	| 'stats'
	| 'custom_fields'
	| 'referrals'
	| 'tags'
	| 'newsletter_lists';

export type BeehiivSubscriptionsListRequestExpandItemInput =
	| 'stats'
	| 'custom_fields'
	| 'referrals'
	| 'newsletter_lists';

export type BeehiivSubscriptionsListRequestOrderByInput = 'created';

export type BeehiivSubscriptionsListRequestStatusInput =
	| 'validating'
	| 'invalid'
	| 'pending'
	| 'active'
	| 'inactive'
	| 'needs_attention'
	| 'paused'
	| 'unset'
	| 'all';

export type BeehiivSubscriptionsListRequestTierInput =
	| 'free'
	| 'premium'
	| 'all';

export type BeehiivSubscriptionsPatchRequestSubscriptionsItemInput = {
	subscription_id: BeehiivSubscriptionIdInput;
	/** An array of newsletter list prefixed IDs to subscribe this subscription to. Adds to the subscription's existing list memberships; it does not replace them. The newsletter lists must belong to the same publication. Cannot be combined with `unsubscribe`. */
	newsletter_list_ids?: Array<string> | null;
	/** An array of newsletter list prefixed IDs to unsubscribe this subscription from. Unsubscribing from a list the subscription is not on is a no-op. The newsletter lists must belong to the same publication, and the same list cannot appear in `newsletter_list_ids`. */
	unsubscribe_newsletter_list_ids?: Array<string> | null;
	/** The Tier of the Subscription (not required) */
	tier?: BeehiivSubscriptionsPatchRequestSubscriptionsItemTierInput | null;
	/** The Stripe Customer ID of the subscription (not required) */
	stripe_customer_id?: BeehiivOptionalStripeCustomerIdInput | null;
	/** A boolean value specifying whether to unsubscribe this subscription from the publication (not required) */
	unsubscribe?: boolean | null;
	/** An array of custom field objects to update */
	custom_fields?: Array<BeehiivSubscriptionsPatchRequestSubscriptionsItemCustomFieldsItemInput> | null;
	/** The prefixed ID of a complimentary access object to apply to this subscription. The complimentary access must belong to the same publication. */
	complimentary_gift_id?: BeehiivComplimentaryAccessIdInput | null;
};

export type BeehiivSubscriptionsPatchRequestSubscriptionsItemCustomFieldsItemInput =
	{
		/** The display value of the custom field */
		name?: string | null;
		/** The value of the custom field */
		value?: BeehiivCustomFieldDataTypeInput | null;
		/** A boolean value to specify whether to delete this custom field entry from the subscription */
		delete?: boolean | null;
	};

/** The Tier of the Subscription (not required) */
export type BeehiivSubscriptionsPatchRequestSubscriptionsItemTierInput =
	| 'free'
	| 'premium';

export type BeehiivSubscriptionsPutRequestSubscriptionsItemCustomFieldsItemInput =
	{
		/** The name of the existing custom field */
		name?: string | null;
		/** The value of the custom field */
		value?: BeehiivCustomFieldDataTypeInput | null;
		/** A boolean value to specify whether to delete this custom field entry from the subscription */
		delete?: boolean | null;
	};

/** The Tier of the Subscription (not required) */
export type BeehiivSubscriptionsPutRequestSubscriptionsItemTierInput =
	| 'free'
	| 'premium';

export type BeehiivTableBlockInput = BeehiivBaseBlockInput & {
	/** The rows of the table. */
	rows: Array<Array<BeehiivTableCellDataInput>>;
	/** Whether the first row is a header row. */
	headerRow?: boolean | null;
	/** Whether the first column is a header column. */
	headerColumn?: boolean | null;
};

export type BeehiivTableCellDataInput = {
	/** The text content of the cell. */
	text?: string | null;
	/** The formatted content of the cell. */
	formattedText?: Array<BeehiivParagraphBlockTextSectionInput> | null;
	/** The text alignment of the cell. */
	alignment?: BeehiivTextAlignmentInput | null;
	/** The number of columns the cell spans. */
	colspan?: number | null;
	/** The number of rows the cell spans. */
	rowspan?: number | null;
};

/** The prefixed ID of the team author (platform user). */
export type BeehiivTeamAuthorIdInput = string;

/** The text alignment of the content. */
export type BeehiivTextAlignmentInput = 'left' | 'center' | 'right';

/** The prefixed ID of the tier. */
export type BeehiivTierIdInput = string;

export type BeehiivTierPriceCurrencyInput =
	| 'usd'
	| 'aud'
	| 'cad'
	| 'eur'
	| 'gbp'
	| 'inr'
	| 'brl'
	| 'mxn'
	| 'nzd'
	| 'dkk';

export type BeehiivTierPriceIntervalInput =
	| 'month'
	| 'quarter'
	| 'year'
	| 'one_time'
	| 'donation';

export type BeehiivTierPricesAttributesItemInput = {
	currency: BeehiivTierPriceCurrencyInput;
	amount_cents: number;
	enabled?: boolean | null;
	interval: BeehiivTierPriceIntervalInput;
	interval_display?: string | null;
	cta?: string | null;
	features?: Array<string> | null;
};

/** The publication's tip jar, with amount buttons that link to its tip jar page. Requires the tip jar feature. Readers only see the block while the tip jar is live. */
export type BeehiivTipJarBlockInput = BeehiivBaseBlockInput & {
	/** The headline of the block, up to 120 characters. Omit it to use the tip jar's default heading, or send an empty string to hide it. */
	heading?: string | null;
	/** The text under the headline, up to 280 characters. Omit it to use the tip jar's default line, or send an empty string to hide it. */
	body?: string | null;
	/** Six-digit hex background color, such as `#FFFFFF`. When set, the block becomes a rounded card. Omit it to sit on the post background. */
	background_color?: string | null;
	/** Six-digit hex text color. Omit it to follow the post theme. */
	text_color?: string | null;
	/** Six-digit hex color for the progress bar and amount buttons. Omit it to follow the post theme. */
	progress_color?: string | null;
	/** Six-digit hex color for the text on the amount buttons. Omit it to pick a color that reads on the button color. */
	on_progress_color?: string | null;
};

export type BeehiivUpdateTierPriceRequestInput = {
	/** ID of the existing price. */
	id: BeehiivPriceIdInput;
	currency: BeehiivTierPriceCurrencyInput;
	amount_cents: number;
	interval: BeehiivTierPriceIntervalInput;
	interval_display?: string | null;
	cta?: string | null;
	features?: Array<string> | null;
	/** Optionally delete the price when updating the tier. */
	delete?: boolean | null;
};

export type BeehiivVisibilitySettingsInput = {
	/** Whether to show the block on the web. */
	show_on_web?: boolean | null;
	/** Whether to show the block on the email. */
	show_on_email?: boolean | null;
	/** Whether to show the block to anonymous users on the web. */
	show_to_anonymous_users_web?: boolean | null;
	/** Whether to show the block to free subscribers. */
	show_to_free_subscribers?: boolean | null;
	/** Whether to show the block to paid subscribers. */
	show_to_paid_subscribers?: boolean | null;
	/** The exact referral count required to show the block to subscribers. */
	show_to_subscribers_with_referral_value?: number | null;
	/** The condition required to show the block to subscribers. */
	show_to_subscribers_with_referral_condition?: BeehiivReferralConditionInput | null;
	/** An optional list of condition set UUIDs to gate this block behind dynamic content targeting. When provided, only subscribers matching the specified condition sets will see this block. Condition sets must belong to the same publication and be active. Only top-level blocks accept them, and not… */
	condition_set_ids?: Array<string> | null;
	/** Instructs how to combine multiple condition sets. Defaults to "or" (subscriber can match any condition). Use "and" to show the block if the subscriber meets all conditions. */
	condition_set_operator?: BeehiivConditionSetOperatorInput | null;
	/** Conditions on the workspace's publication fields that say when to show this block, evaluated for the publication rendering it. Only top-level blocks accept them, and not `advertisement`, `advertisement_logo` or `automated_advertisement_placement` blocks, or blocks containing them. Unlike… */
	publication_field_conditions?: BeehiivPublicationFieldConditionsInput | null;
};

export type BeehiivVisualSettingsInput = {
	/** The background color of the block. */
	background_color?: string | null;
	/** The text color of the block. */
	text_color?: string | null;
	/** The border color of the block. */
	border_color?: string | null;
	/** The border style of the block. */
	border_style?: BeehiivBorderStyleInput | null;
	/** The border width of the block. */
	border_width?: number | null;
	/** The border width of the top of the block. */
	border_width_top?: number | null;
	/** The border width of the bottom of the block. */
	border_width_bottom?: number | null;
	/** The border width of the left of the block. */
	border_width_left?: number | null;
	/** The border width of the right of the block. */
	border_width_right?: number | null;
	/** The border radius of the block. */
	border_radius?: number | null;
	/** The border radius of the top left of the block. */
	border_radius_top_left?: number | null;
	/** The border radius of the top right of the block. */
	border_radius_top_right?: number | null;
	/** The border radius of the bottom left of the block. */
	border_radius_bottom_left?: number | null;
	/** The border radius of the bottom right of the block. */
	border_radius_bottom_right?: number | null;
	/** The inner spacing of the block. */
	inner_spacing?: number | null;
	/** The inner spacing of the top of the block. */
	inner_spacing_top?: number | null;
	/** The inner spacing of the bottom of the block. */
	inner_spacing_bottom?: number | null;
	/** The inner spacing of the left of the block. */
	inner_spacing_left?: number | null;
	/** The inner spacing of the right of the block. */
	inner_spacing_right?: number | null;
	/** The outer spacing of the block. */
	outer_spacing?: number | null;
	/** The outer spacing of the top of the block. */
	outer_spacing_top?: number | null;
	/** The outer spacing of the bottom of the block. */
	outer_spacing_bottom?: number | null;
	/** The outer spacing of the left of the block. */
	outer_spacing_left?: number | null;
	/** The outer spacing of the right of the block. */
	outer_spacing_right?: number | null;
};

export type BeehiivWebhookEventTypeInput =
	| 'post.sent'
	| 'post.updated'
	| 'subscription.confirmed'
	| 'subscription.created'
	| 'subscription.downgraded'
	| 'subscription.paused'
	| 'subscription.resumed'
	| 'subscription.tier.paused'
	| 'subscription.tier.resumed'
	| 'subscription.upgraded'
	| 'subscription.tier.created'
	| 'subscription.tier.deleted'
	| 'subscription.deleted'
	| 'newsletter_list_subscription.subscribed'
	| 'newsletter_list_subscription.unsubscribed'
	| 'newsletter_list_subscription.paused'
	| 'newsletter_list_subscription.resumed'
	| 'post.scheduled'
	| 'survey.response_submitted'
	| 'podcasts.episode.published'
	| 'podcasts.episode.updated'
	| 'podcasts.episode.archived'
	| 'podcasts.episode.deleted'
	| 'podcasts.private_feed.activated'
	| 'podcasts.private_feed.access_revoked'
	| 'podcasts.private_feed.deactivated';

export type BeehiivWorkspacePostTemplateEmailSettingsInput = {
	/** Whether the title is displayed in the email. */
	display_title_in_email?: boolean | null;
	/** Whether the byline is displayed in the email. */
	display_byline_in_email?: boolean | null;
	/** Whether the subtitle is displayed in the email. */
	display_subtitle_in_email?: boolean | null;
	/** Whether the engagement buttons are displayed in the email header. */
	email_header_engagement_buttons?: boolean | null;
	/** Whether the social share links are displayed in the email header. */
	email_header_social_share?: boolean | null;
	/** The preview text of the email. */
	email_preview_text?: string | null;
	/** The subject line of the email. */
	email_subject_line?: string | null;
	/** The sender name preset, expressed as a composition key: either a single token, or `<token>|<connector>|<token>`. Tokens are `brand`, `list`, `authors_first` and `authors_full`; connectors are `from`, `with`, `by`, `at`, `comma`, `colon` and `space`. Resolved against the publication a post is… */
	sender_name?: string | null;
};

export type BeehiivWorkspacePostTemplateWebSettingsInput = {
	/** The headline posts built from this template start with. */
	title?: string | null;
	/** The subtitle posts built from this template start with. */
	subtitle?: string | null;
	/** Whether the title is displayed on the web. */
	display_title_on_web?: boolean | null;
	/** Whether the subtitle is displayed on the web. */
	display_subtitle_on_web?: boolean | null;
	/** Whether the thumbnail is displayed on the web. */
	display_thumbnail_on_web?: boolean | null;
};

/** Total number of active free subscriptions */
export type BeehiivActiveFreeSubscriptionCount = number | boolean;

/** Total number of active premium/paid subscriptions */
export type BeehiivActivePremiumSubscriptionCount = number | boolean;

/** Total number of active free and premium subscriptions */
export type BeehiivActiveSubscriptionCount = number | boolean;

export type BeehiivAdNetworkReport = {
	/** The prefixed ID of the publication that ran the advertisement. */
	publication_id?: BeehiivPublicationId | null;
	/** The prefixed ID of the post containing the advertisement. */
	post_id?: BeehiivPostId | null;
	/** The ID used to attribute engagement events to the advertisement. */
	ad_link_id?: string | null;
	/** The advertisement URL. */
	ad_link?: string | null;
	/** The approved number of unique opens. */
	opens?: number | null;
	/** The number of clicks approved for payment. */
	payable_clicks?: number | null;
	/** The formatted revenue approved for payment. */
	revenue?: string | null;
	/** Whether the advertisement was placed through a programmatic ad slot instead of an on-demand offer. */
	is_programmatic?: boolean | null;
};

export type BeehiivAdNetworkReportSummary = {
	/** The prefixed publication ID. Omitted from account-wide summaries. */
	publication_id?: BeehiivPublicationId | null;
	/** The total approved number of unique opens. */
	opens?: number | null;
	/** The total number of clicks approved for payment. */
	payable_clicks?: number | null;
	/** The total formatted revenue approved for payment. */
	revenue?: string | null;
	/** Metrics for advertisements accepted as on-demand offers. */
	oda?: BeehiivAdNetworkReportSummaryMetrics | null;
	/** Metrics for advertisements placed through programmatic ad slots. */
	programmatic?: BeehiivAdNetworkReportSummaryMetrics | null;
};

export type BeehiivAdNetworkReportSummaryMetrics = {
	/** The approved number of unique opens. */
	opens?: number | null;
	/** The number of clicks approved for payment. */
	payable_clicks?: number | null;
	/** The formatted revenue approved for payment. */
	revenue?: string | null;
};

export type BeehiivAdNetworkReportsGetResponse = {
	/** Advertisement performance and payment reports for the publication. */
	data?: Array<BeehiivAdNetworkReport> | null;
	/** The maximum number of reports returned. */
	limit?: number | null;
	/** The page number returned. */
	page?: number | null;
	/** The total number of reports. */
	total_results?: number | null;
	/** The total number of pages. */
	total_pages?: number | null;
};

export type BeehiivAdOffer = {
	/** The ID of the offer or pending opportunity. */
	id?: string | null;
	/** The payout model for the offer. */
	payout_model?: string | null;
	/** The formatted payout per eligible click. */
	payout_per_click?: string | null;
	/** The formatted payout per thousand eligible opens. */
	payout_per_mille?: string | null;
	/** The formatted estimated payout. */
	estimated_payout?: string | null;
	/** The date the advertisement should be sent by. */
	send_by?: string | null;
	campaign?: BeehiivAdOfferCampaign | null;
	advertiser?: BeehiivAdOfferAdvertiser | null;
};

export type BeehiivAdOfferAdvertisement = {
	/** The ID of the advertisement creative. */
	id?: string | null;
	/** Whether this is the recommended creative for the offer. */
	recommended?: boolean | null;
	/** The advertisement name. */
	name?: string | null;
	/** The advertisement headline. */
	headline?: string | null;
	/** The advertisement description. */
	description?: string | null;
	/** The advertisement creative kind. */
	kind?: string | null;
	/** The sponsor label used by the creative. */
	sponsor_text?: string | null;
	/** The plain text extracted from the advertisement creative. */
	text?: string | null;
};

export type BeehiivAdOfferAdvertisementsGetResponse = {
	/** A list of active advertisement creatives available for this offer. */
	advertisements?: Array<BeehiivAdOfferAdvertisement> | null;
};

export type BeehiivAdOfferAdvertiser = {
	/** The advertiser name. */
	name?: string | null;
	/** The advertiser description. */
	description?: string | null;
	/** The advertiser website URL. */
	url?: string | null;
};

export type BeehiivAdOfferCampaign = {
	/** The campaign name. */
	name?: string | null;
	/** The message from the advertiser to the publisher. */
	message_to_publisher?: string | null;
	/** The item promoted by the campaign. */
	promoted_item?: string | null;
	/** Additional promoted item details when applicable. */
	promoted_item_other?: string | null;
};

export type BeehiivAdOfferCreateResponse = {
	data?: BeehiivAdOfferCreateResponseData | null;
};

export type BeehiivAdOfferCreateResponseData = {
	/** The ID of the accepted ad offer. */
	offer_id?: string | null;
	/** The ID of the drafted and accepted opportunity created from the offer. */
	opportunity_id?: string | null;
	/** The ID of the advertisement creative selected for the opportunity. */
	advertisement_id?: string | null;
	/** The ID of the post where the opportunity was inserted. */
	post_id?: string | null;
};

export type BeehiivAdOffersGetResponse = {
	/** A list of ad offers available for this publication. */
	offers?: Array<BeehiivAdOffer> | null;
};

export type BeehiivAdvertisementOpportunitiesGetResponse = {
	/** A list of post templates available for this publication. */
	data?: Array<BeehiivAdvertisementOpportunity> | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
};

export type BeehiivAdvertisementOpportunity = {
	/** The ID of the opportunity. */
	id?: string | null;
	/** The name of the advertiser. */
	advertiser_name?: string | null;
	/** The amount you'll earn. */
	payout_rate?: string | null;
	/** The ad format. One of "with logo", "without logo", or "text only". */
	advertisement_kind?: string | null;
	/** The earliest this ad can be sent. Measured in seconds since the Unix epoch. */
	send_by_window_start_at?: number | null;
	/** When this ad needs to be sent by. Measured in seconds since the Unix epoch. */
	send_by_window_end_at?: number | null;
};

export type BeehiivAuthor = {
	/** The prefixed ID of the author (e.g. `guest_xxx` for guest authors, `user_xxx` for users). */
	id?: string | null;
	/** The author type. */
	type?: BeehiivAuthorType | null;
	/** The author display name. */
	name?: string | null;
	/** The biography text for the author. */
	bio?: string | null;
	/** The profile image URL for the author. */
	bio_image_url?: string | null;
	social_media_links?: BeehiivAuthorSocialMediaLinks | null;
};

export type BeehiivAuthorSocialMediaLinks = {
	twitter_handle?: string | null;
	facebook_url?: string | null;
	instagram_url?: string | null;
	linkedin_url?: string | null;
	youtube_url?: string | null;
	tiktok_url?: string | null;
	discord_url?: string | null;
	bluesky_url?: string | null;
	rss_url?: string | null;
};

export type BeehiivAuthorType = string;

export type BeehiivAuthorsGetResponse = {
	data?: BeehiivAuthor | null;
};

export type BeehiivAuthorsListResponse = {
	/** A list of authors available for this publication. */
	data?: Array<BeehiivAuthor> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** The page number the results are from. If no page was specified in the request, this defaults to page 1. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** The total number of pages. */
	total_pages?: number | null;
};

export type BeehiivAutomation = {
	/** A unique prefixed id of the automation */
	id?: BeehiivAutomationId | null;
	status?: BeehiivAutomationStatus | null;
	name?: string | null;
	/** The types of events that can trigger the automation. */
	trigger_events?: Array<BeehiivAutomationTriggerEvent> | null;
	description?: string | null;
	stats?: BeehiivAutomationStats | null;
};

/** An email message within an automation. When a step runs an A/B test, each variant email is listed as a separate entry alongside the step's original email. */
export type BeehiivAutomationEmail = {
	/** The unique ID of the email message */
	id?: string | null;
	/** The unique ID of the automation step this email belongs to */
	automation_step_id?: string | null;
	/** The unique ID of the A/B test variant this email belongs to. Null for the step's original email. */
	automation_step_email_variant_id?: string | null;
	/** The email subject line */
	subject_line?: string | null;
	/** The email preview text */
	preview_text?: string | null;
	/** The status of the email message. `active` - The email is active and will be sent. `inactive` - The email is inactive. */
	status?: string | null;
	/** The time the email was first sent. Measured in seconds since the Unix epoch */
	first_sent_at?: number | null;
	/** The time the email was last sent. Measured in seconds since the Unix epoch */
	last_sent_at?: number | null;
	/** The time the email was created. Measured in seconds since the Unix epoch */
	created_at?: number | null;
	stats?: BeehiivAutomationEmailStats | null;
};

/** Statistics for an automation email message. */
export type BeehiivAutomationEmailStats = {
	/** Stats scoped to email recipients */
	email?: BeehiivAutomationEmailStatsEmail | null;
	/** An array of click statistics for each URL in the email */
	clicks?: Array<BeehiivAutomationEmailStatsClicks> | null;
};

export type BeehiivAutomationEmailStatsClicks = {
	/** The URL the stats are for */
	url?: string | null;
	total_clicks?: number | null;
	total_unique_clicks?: number | null;
	/** The percentage of clicks on the URL compared to the total number of unique opens */
	total_click_through_rate?: number | null;
};

/** Email engagement statistics for an automation email. */
export type BeehiivAutomationEmailStatsEmail = {
	/** Total number of email recipients */
	recipients?: number | null;
	/** Total number of emails delivered */
	delivered?: number | null;
	/** Total number of email opens */
	opens?: number | null;
	/** Total number of unique email opens */
	unique_opens?: number | null;
	/** The percentage of emails that have been opened */
	open_rate?: number | null;
	/** Total number of email clicks */
	clicks?: number | null;
	/** Unique number of email clicks */
	unique_clicks?: number | null;
	/** The percentage of emails that have been clicked */
	click_rate?: number | null;
	/** Total number of email unsubscribes */
	unsubscribes?: number | null;
	/** The number of subscribers that reported this email as spam */
	spam_reports?: number | null;
};

export type BeehiivAutomationEmailsListResponse = {
	data?: Array<BeehiivAutomationEmail> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. This will be null if has_more is false. */
	next_cursor?: string | null;
	/** **Offset pagination only**: The page number the results are from. Only present when using deprecated offset-based pagination. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** The total number of pages. */
	total_pages?: number | null;
};

/** The prefixed ID of the automation. */
export type BeehiivAutomationId = string;

/** A subscribers' journey through an automation flow. */
export type BeehiivAutomationJourney = {
	/** The prefixed automation journey id */
	id?: BeehiivAutomationJourneyId | null;
	/** The prefixed automation id */
	automation_id?: BeehiivAutomationId | null;
	subscription_id?: BeehiivSubscriptionId | null;
	email?: string | null;
	status?: BeehiivAutomationJourneyStatus | null;
	/** The time that the subscriber started their flow through the automation. Measured in seconds since the Unix epoch. */
	started_at?: number | null;
	/** The time that the subscriber finished their flow through the automation. Measured in seconds since the Unix epoch. */
	completed_at?: number | null;
};

/** The prefixed ID of the automation journey. */
export type BeehiivAutomationJourneyId = string;

export type BeehiivAutomationJourneyStatus = string;

export type BeehiivAutomationJourneysIndexResponse = {
	data?: Array<BeehiivAutomationJourney> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. This will be null if has_more is false. */
	next_cursor?: string | null;
	/** **Offset pagination only**: The page number the results are from. Only present when using deprecated offset-based pagination. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** The total number of pages. */
	total_pages?: number | null;
};

export type BeehiivAutomationJourneysResponse = {
	data?: BeehiivAutomationJourney | null;
};

/** Optional statistics for an automation. Retrievable by including `expand: [stats]` in the automation request. */
export type BeehiivAutomationStats = {
	/** Journey counts for the automation */
	journeys?: BeehiivAutomationStatsJourneys | null;
	/** Aggregate email engagement statistics */
	email?: BeehiivAutomationStatsEmail | null;
};

/** Aggregate email engagement statistics for an automation. */
export type BeehiivAutomationStatsEmail = {
	/** Total number of email recipients across all emails */
	recipients?: number | null;
	/** Total number of emails delivered */
	delivered?: number | null;
	/** Total number of email opens */
	opens?: number | null;
	/** Total number of unique email opens */
	unique_opens?: number | null;
	/** The percentage of emails that have been opened */
	open_rate?: number | null;
	/** Total number of email clicks */
	clicks?: number | null;
	/** Unique number of email clicks */
	unique_clicks?: number | null;
	/** The percentage of emails that have been clicked */
	click_rate?: number | null;
	/** Total number of email unsubscribes */
	unsubscribes?: number | null;
	/** The number of subscribers that reported emails as spam */
	spam_reports?: number | null;
};

/** Journey counts for an automation. */
export type BeehiivAutomationStatsJourneys = {
	/** Number of journeys currently in progress */
	running?: number | null;
	/** Number of completed journeys */
	completed?: number | null;
	/** Total number of journeys */
	total?: number | null;
};

export type BeehiivAutomationStatus = string;

export type BeehiivAutomationTriggerEvent = string;

export type BeehiivAutomationsGetResponse = {
	data?: BeehiivAutomation | null;
};

export type BeehiivAutomationsListResponse = {
	data?: Array<BeehiivAutomation> | null;
	/** The limit placed on the results. If no limit was specified in the request,this defaults to 10. */
	limit?: number | null;
	/** The page number the results are from. If no page was specified in the request, this defaults to page 1. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** The total number of pages. */
	total_pages?: number | null;
};

/** The publications historical average click through rate */
export type BeehiivAverageClickRate = number | boolean;

/** The publications historical average open rate */
export type BeehiivAverageOpenRate = number | boolean;

/** The response containing the import ID */
export type BeehiivBulkSubscriptionCreateResponse = {
	/** The result of the create request */
	message?: string | null;
	/** The database ID of the import object created from the Bulk Subscription Create request */
	import_id?: string | null;
};

export type BeehiivBulkSubscriptionUpdatesGetResponse = {
	data?: BeehiivBulkSubscriptionUpdatesGetResponseData | null;
};

export type BeehiivBulkSubscriptionUpdatesGetResponseData = {
	/** The ID of the update object */
	id?: string | null;
	/** The type of update (status or bulk) */
	type?: BeehiivBulkSubscriptionUpdatesGetResponseDataType | null;
	/** The parameters passed in for the update */
	params?: string | null;
	/** The status of the update */
	status?: BeehiivBulkSubscriptionUpdatesGetResponseDataStatus | null;
	/** The publication ID associated with this update */
	publication_id?: BeehiivPublicationId | null;
	/** If the job as a whole fails, this will detail the errors encountered */
	failure_reason?: string | null;
	/** The timestamp of the job's completion */
	completed?: number | null;
	/** The timestamp of the job's creation */
	created?: number | null;
	/** The timestamp of the job's update */
	updated?: number | null;
	/** An array of errors encountered for individual updates within the job */
	error_log?: Array<BeehiivBulkUpdateError> | null;
};

/** The status of the update */
export type BeehiivBulkSubscriptionUpdatesGetResponseDataStatus = string;

/** The type of update (status or bulk) */
export type BeehiivBulkSubscriptionUpdatesGetResponseDataType = string;

export type BeehiivBulkSubscriptionUpdatesListResponse = {
	/** An array of Subscription Update objects */
	data?: Array<BeehiivBulkSubscriptionUpdatesListResponseDataItem> | null;
};

export type BeehiivBulkSubscriptionUpdatesListResponseDataItem = {
	/** The ID of the update object */
	id?: string | null;
	/** The type of update (status or bulk) */
	type?: BeehiivBulkSubscriptionUpdatesListResponseDataItemType | null;
	/** The parameters passed in for the update */
	params?: string | null;
	/** The status of the update */
	status?: BeehiivBulkSubscriptionUpdatesListResponseDataItemStatus | null;
	/** The publication ID associated with this update */
	publication_id?: BeehiivPublicationId | null;
	/** If the job as a whole fails, this will detail the errors encountered */
	failure_reason?: string | null;
	/** The timestamp of the job's completion */
	completed?: number | null;
	/** The timestamp of the job's creation */
	created?: number | null;
	/** The timestamp of the job's update */
	updated?: number | null;
	/** An array of errors encountered for individual updates within the job */
	error_log?: Array<BeehiivBulkUpdateError> | null;
};

/** The status of the update */
export type BeehiivBulkSubscriptionUpdatesListResponseDataItemStatus = string;

/** The type of update (status or bulk) */
export type BeehiivBulkSubscriptionUpdatesListResponseDataItemType = string;

export type BeehiivBulkUpdateError = string | BeehiivSkippedStatusUpdate;

/** Details about specific URL's click stats from a post. */
export type BeehiivClickStats = {
	/** The URL the stats are for */
	url?: string | null;
	/** The canonical URL with all query parameters and fragments removed. Derived by stripping everything after the '?' and '#' characters. Preserves the protocol, host (including casing), port, and path exactly as they appear in the original URL. Guaranteed to be present whenever url is present,… */
	base_url?: string | null;
	/** URL stats scoped only to email recipients. Not relevant for posts published only to web */
	email?: BeehiivPostClickStatsEmail | null;
	/** Stats scoped only to web views. Not relevant for posts published only to email */
	web?: BeehiivPostClickStatsWeb | null;
	total_clicks?: number | null;
	total_unique_clicks?: number | null;
	/** The percentage of clicks on the URL compared to the total number of recipients and web views */
	total_click_through_rate?: number | null;
};

/** The complimentary access object. */
export type BeehiivComplimentaryAccess = {
	/** The prefixed ID of the complimentary access object. */
	id?: BeehiivComplimentaryAccessId | null;
	/** The duration of the gift. Null when time_unit is "forever". */
	duration?: number | null;
	/** The unit of time for the gift duration. */
	time_unit?: BeehiivComplimentaryAccessTimeUnit | null;
	/** A human-readable description of the gift (e.g., "3 Months Gift", "Lifetime Gift"). */
	description?: string | null;
	/** The prefixed ID of the associated tier. Always present. */
	tier_id?: BeehiivTierId | null;
	/** The full tier object. Present when `expand: [tier]` is requested. Returned alongside `tier_id`. */
	tier?: BeehiivTier | null;
	/** Stats for this complimentary access. Retrievable by including `expand: [stats]` in the request. */
	stats?: BeehiivComplimentaryAccessStats | null;
};

/** The prefixed ID of the complimentary access object. */
export type BeehiivComplimentaryAccessId = string;

export type BeehiivComplimentaryAccessResponse = {
	data?: BeehiivComplimentaryAccess | null;
};

/** Optional stats for a complimentary access object. Retrievable by including `expand: [stats]` in the request. */
export type BeehiivComplimentaryAccessStats = {
	/** Total number of subscriptions that have ever been granted this complimentary access. */
	total_granted?: number | null;
	/** Number of subscriptions currently within an active complimentary access period. */
	active_granted?: number | null;
};

/** The unit of time for the gift duration.<br>`days` - Duration in days.<br>`months` - Duration in months.<br>`years` - Duration in years.<br>`forever` - Lifetime access with no expiration. */
export type BeehiivComplimentaryAccessTimeUnit = string;

export type BeehiivConditionSet = {
	/** The UUID of the condition set. */
	id?: string | null;
	/** The display name of the condition set. */
	name?: string | null;
	/** Whether the condition set is currently active or has been archived. */
	status?: BeehiivConditionSetStatus | null;
	/** The time the condition set was created. Measured in seconds since the Unix epoch. */
	created?: number | null;
	/** The time the condition set was last updated. Measured in seconds since the Unix epoch. */
	updated?: number | null;
	/** The purpose of the condition set, indicating its intended use. */
	purpose?: BeehiivConditionSetPurpose | null;
	/** Subscriber count statistics for the condition set. Included when `expand[]=stats` is specified in the request. */
	stats?: BeehiivConditionSetStats | null;
};

export type BeehiivConditionSetListItem = {
	/** The UUID of the condition set. */
	id?: string | null;
	/** The display name of the condition set. */
	name?: string | null;
	/** Whether the condition set is currently active or has been archived. */
	status?: BeehiivConditionSetStatus | null;
	/** The time the condition set was created. Measured in seconds since the Unix epoch. */
	created?: number | null;
	/** The time the condition set was last updated. Measured in seconds since the Unix epoch. */
	updated?: number | null;
	/** The purpose of the condition set, indicating its intended use. */
	purpose?: BeehiivConditionSetPurpose | null;
};

/** The purpose of the condition set, indicating its intended use. */
export type BeehiivConditionSetPurpose = string;

export type BeehiivConditionSetShowResponse = {
	data?: BeehiivConditionSet | null;
};

export type BeehiivConditionSetStats = {
	/** Count of active subscribers matching this condition set, calculated synchronously at request time. */
	active_subscriber_count?: number | null;
};

export type BeehiivConditionSetStatus = string;

export type BeehiivConditionSetsListResponse = {
	/** An array of condition sets. */
	data?: Array<BeehiivConditionSetListItem> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. Only present when using cursor-based pagination. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. This will be null if has_more is false. Only present when using cursor-based pagination. */
	next_cursor?: string | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
};

export type BeehiivContentTag = {
	/** The prefixed ID of the content tag. */
	id?: BeehiivContentTagId | null;
	/** The name of the content tag as shown on the website. Post responses list content tags by this name in lowercase. */
	display?: string | null;
	/** The URL slug of the content tag's page on the website. */
	slug?: string | null;
	/** A description of the content tag. */
	description?: string | null;
	/** The time the content tag was created. Measured in seconds since the Unix epoch. */
	created_at?: number | null;
	/** The time the content tag was last updated. Measured in seconds since the Unix epoch. */
	updated_at?: number | null;
};

/** The prefixed ID of the content tag. */
export type BeehiivContentTagId = string;

export type BeehiivContentTagResponse = {
	data?: BeehiivContentTag | null;
};

export type BeehiivContentTagsListResponse = {
	data?: Array<BeehiivContentTag> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** Indicates whether there are more results available after the current page. */
	has_more?: boolean | null;
	/** The cursor token to use for fetching the next page of results. This will be null if has_more is false. */
	next_cursor?: string | null;
};

export type BeehiivCustomField = {
	/** The name of the existing custom field */
	name?: string | null;
	/** The type of value being stored in the custom field. */
	kind?: BeehiivCustomFieldType | null;
	/** The value stored for the subscription */
	value?: BeehiivCustomFieldDataType | null;
};

export type BeehiivCustomFieldDataType =
	| string
	| number
	| boolean
	| Array<string>;

export type BeehiivCustomFieldIndexResponse = {
	data?: Array<BeehiivCustomFieldInfo> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** The page number the results are from. If no page was specified in the request, this defaults to page 1. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** The total number of pages. */
	total_pages?: number | null;
};

export type BeehiivCustomFieldInfo = {
	id?: string | null;
	kind?: BeehiivCustomFieldType | null;
	display?: string | null;
	created?: number | null;
	/** Array of option values. Only included when kind is "list". */
	options?: Array<string> | null;
};

export type BeehiivCustomFieldResponse = {
	data?: BeehiivCustomFieldInfo | null;
};

/** The type of value being stored in the custom field. */
export type BeehiivCustomFieldType = string;

export type BeehiivDataDeletionRequestIndexResponse = {
	data?: Array<BeehiivDataDeletionRequestInfo> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** Whether there are more results available after this page. */
	has_more?: boolean | null;
	/** The cursor to use for the next page of results. */
	next_cursor?: string | null;
};

export type BeehiivDataDeletionRequestInfo = {
	id?: string | null;
	email?: string | null;
	status?: BeehiivDataDeletionRequestStatus | null;
	source?: BeehiivDataDeletionRequestSource | null;
	requested_at?: string | null;
	scheduled_for_processing_at?: string | null;
	completed_at?: string | null;
	created_at?: string | null;
};

export type BeehiivDataDeletionRequestResponse = {
	data?: BeehiivDataDeletionRequestInfo | null;
};

/** The source from which the deletion request was created. */
export type BeehiivDataDeletionRequestSource = string;

/** The current status of the data deletion request. */
export type BeehiivDataDeletionRequestStatus = string;

/** The prefixed ID of the endpoint. */
export type BeehiivEndpointId = string;

export type BeehiivErrorDetail = {
	message?: string | null;
	code?: string | null;
};

/** The prefixed ID of the export. */
export type BeehiivExportId = string;

/** The requested free post HTML. This HTML has paywalls enforced. */
export type BeehiivFreePostContent = {
	/** The web HTML rendered to a free or annonomous reader. */
	web?: string | null;
	/** The email HTML rendered to a free reader. */
	email?: string | null;
	/** The HTML that is rendered in RSS feeds. */
	rss?: string | null;
};

export type BeehiivIndexComplimentaryAccessResponse = {
	data?: Array<BeehiivComplimentaryAccess> | null;
	/** The limit placed on the results. Defaults to 10 if not specified. */
	limit?: number | null;
	/** Indicates whether there are more results available after the current page. */
	has_more?: boolean | null;
	/** The cursor token to use for fetching the next page of results. This will be null if has_more is false. */
	next_cursor?: string | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
};

export type BeehiivIndexTiersResponse = {
	data?: Array<BeehiivTier> | null;
	/** The limit placed on the results. If no limit was specified in the request,this defaults to 10. */
	limit?: number | null;
	/** The page number the results are from. If no page was specified in the request, this defaults to page 1. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** The total number of pages. */
	total_pages?: number | null;
};

export type BeehiivIndexWebhooksResponse = {
	data?: Array<BeehiivWebhook> | null;
};

/** The milestone object. */
export type BeehiivMilestone = {
	/** A unique prefixed id of the milestone. */
	id?: BeehiivMilestoneId | null;
	/** Only available with a promo code reward type. This indicates that an email will automatically be sent when the milestone is reached containing the reward promo code. */
	auto_fulfill?: boolean | null;
	/** The number of referrals needed to reach this milestone. */
	num_referrals?: number | null;
	reward?: BeehiivMilestoneReward | null;
};

/** The prefixed ID of the milestone. */
export type BeehiivMilestoneId = string;

/** The reward object. */
export type BeehiivMilestoneReward = {
	/** A unique prefixed id of the reward. */
	id?: BeehiivRewardId | null;
	/** The name given to the reward at creation. */
	name?: string | null;
	/** The description given to the name at creation. */
	description?: string | null;
	/** A URL of an image to be displayed with the reward. */
	image_url?: string | null;
	/** What type of reward this is.<br>`physical` - A product which must be sent to the subscriber.<br>`promo_code` - A code that is redeemable for goods or services. */
	type?: BeehiivMilestoneRewardType | null;
};

/** What type of reward this is.<br>`physical` - A product which must be sent to the subscriber.<br>`promo_code` - A code that is redeemable for goods or services. */
export type BeehiivMilestoneRewardType = string;

export type BeehiivNewsletterListDeleteResponse = Record<
	string,
	BeehiivJsonValue
>;

/** The prefixed ID of the newsletter list. */
export type BeehiivNewsletterListId = string;

export type BeehiivNewsletterListIndexResponse = {
	data?: Array<BeehiivNewsletterListInfo> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** The page number the results are from. If no page was specified in the request, this defaults to page 1. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** The total number of pages. */
	total_pages?: number | null;
};

export type BeehiivNewsletterListInfo = {
	/** The prefixed ID of the newsletter list. */
	id?: BeehiivNewsletterListId | null;
	/** The name of the newsletter list. */
	name?: string | null;
	/** The URL-friendly slug of the newsletter list. */
	slug?: string | null;
	/** A description of the newsletter list. */
	description?: string | null;
	/** The status of the newsletter list. */
	status?: BeehiivNewsletterListStatus | null;
	/** Whether new subscribers are automatically subscribed to this list. */
	auto_subscribe?: boolean | null;
	/** Whether the list appears on the subscriber Manage Preferences page, where subscribers can opt in to or out of it. */
	show_in_preference_center?: boolean | null;
	/** The number of active subscribers on this list. */
	subscriber_count?: number | null;
	/** The time the newsletter list was created. Measured in seconds since the Unix epoch. */
	created_at?: number | null;
	/** The time the newsletter list was last updated. Measured in seconds since the Unix epoch. */
	updated_at?: number | null;
	/** The from address for posts sent to this list. If not set, falls back to the publication default. */
	from_address?: string | null;
	/** The reply-to address for posts sent to this list. If not set, falls back to the publication default. */
	reply_to_address?: string | null;
	/** The sender name preset composition key set on this list. If not set, falls back to the publication. */
	sender_name?: string | null;
	/** Custom email headers set on this list. A `null` value is a suppression marker for a header inherited from the publication. */
	headers?: Record<string, string | null> | null;
	/** The utm_source appended to links in posts sent to this list. */
	utm_source?: string | null;
	/** The utm_medium appended to links in posts sent to this list. */
	utm_medium?: string | null;
	/** The utm_campaign appended to links in posts sent to this list. */
	utm_campaign?: string | null;
	/** Whether UTM parameters are appended to links in posts sent to this list. If not set, falls back to the publication. */
	utm_params_enabled?: boolean | null;
	/** The prefixed IDs of the paid tiers that gate this list. Only subscribers on one of these tiers can see and join the list from the Manage Preferences page. Empty when the list is open to everyone. Tier gating is in beta and is only applied for publications where it has been enabled. */
	tier_ids?: Array<BeehiivTierId> | null;
};

export type BeehiivNewsletterListResponse = {
	data?: BeehiivNewsletterListInfo | null;
};

/** The status of the newsletter list. */
export type BeehiivNewsletterListStatus = string;

export type BeehiivNewsletterListSubscriberImportInfo = {
	/** The prefixed ID of the newsletter list. */
	newsletter_list_id?: BeehiivNewsletterListId | null;
	/** The status of the import. */
	status?: BeehiivNewsletterListSubscriberImportStatus | null;
	/** The number of subscribers queued for import. This is `0` until every matching subscriber has been queued. */
	total?: number | null;
	/** The number of subscribers added to the list so far. */
	processed?: number | null;
	/** The number of subscribers that could not be added to the list. */
	failed?: number | null;
	/** The percentage of queued subscribers that have been processed or failed. */
	progress_percentage?: number | null;
	/** The reason the import failed, when `status` is `failed`. */
	error_message?: string | null;
};

export type BeehiivNewsletterListSubscriberImportResponse = {
	data?: BeehiivNewsletterListSubscriberImportInfo | null;
};

/** The status of a newsletter list subscriber import. */
export type BeehiivNewsletterListSubscriberImportStatus = string;

/** The prefixed ID of the newsletter list subscription. */
export type BeehiivNewsletterListSubscriptionId = string;

export type BeehiivNewsletterListSubscriptionIndexResponse = {
	data?: Array<BeehiivNewsletterListSubscriptionInfo> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. Only present when using cursor-based pagination. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. This will be null if has_more is false. Only present when using cursor-based pagination. */
	next_cursor?: string | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
};

export type BeehiivNewsletterListSubscriptionInfo = {
	/** The prefixed ID of the newsletter list subscription. */
	id?: BeehiivNewsletterListSubscriptionId | null;
	/** The prefixed ID of the newsletter list. */
	newsletter_list_id?: BeehiivNewsletterListId | null;
	/** The prefixed ID of the subscription. */
	subscription_id?: BeehiivSubscriptionId | null;
	/** The status of the newsletter list subscription. */
	status?: BeehiivNewsletterListSubscriptionStatus | null;
	/** The time the subscription was activated. Measured in seconds since the Unix epoch. */
	subscribed_at?: number | null;
	/** The time the subscription was deactivated. Measured in seconds since the Unix epoch. */
	unsubscribed_at?: number | null;
	/** The time the newsletter list subscription was created. Measured in seconds since the Unix epoch. */
	created_at?: number | null;
};

export type BeehiivNewsletterListSubscriptionResponse = {
	data?: BeehiivNewsletterListSubscriptionInfo | null;
};

/** The status of the newsletter list subscription. */
export type BeehiivNewsletterListSubscriptionStatus = string;

export type BeehiivNumberOfDays = number;

/** The fields shared by applications and partnerships. An application and the partnership it becomes when accepted are the same record and keep the same ID. */
export type BeehiivPaidRecommendationAgreement = {
	/** The prefixed ID of the application or partnership. */
	id?: BeehiivPaidRecommendationsAgreementId | null;
	/** The offer the recommending publication applied to. */
	offer?: BeehiivPaidRecommendationAgreementOffer | null;
	/** The publication that recommends you. */
	recommending_publication?: BeehiivPaidRecommendationAgreementPublication | null;
	/** The reason given when the application was rejected. The applicant sees this reason. */
	rejected_reason?: string | null;
	/** Whether the application was accepted automatically by the offer's auto-accept settings. */
	auto_accepted?: boolean | null;
	/** All subscribers the recommending publication has sent you, in any verification state. */
	total_subscribers?: number | null;
	/** Subscribers that passed verification and were paid for. */
	accepted_subscribers?: number | null;
	/** Subscribers waiting for verification. */
	pending_subscribers?: number | null;
	/** The amount in cents spent on accepted subscribers. */
	total_spend_cents?: number | null;
	/** The amount in cents reserved for pending subscribers. */
	pending_spend_cents?: number | null;
	/** The time the application was submitted. Measured in seconds since the Unix epoch. */
	created_at?: number | null;
	/** The time the record was last updated. Measured in seconds since the Unix epoch. */
	updated_at?: number | null;
};

export type BeehiivPaidRecommendationAgreementOffer = {
	/** The prefixed ID of the offer. */
	id?: BeehiivPaidRecommendationsOfferId | null;
	/** The name of the offer. */
	name?: string | null;
};

export type BeehiivPaidRecommendationAgreementPublication = {
	/** The prefixed ID of the recommending publication. */
	id?: BeehiivPublicationId | null;
	/** The name of the recommending publication. */
	name?: string | null;
	/** The URL of the recommending publication's website. */
	url?: string | null;
};

export type BeehiivPaidRecommendationApplication =
	BeehiivPaidRecommendationAgreement & {
		/** The current status of the application. */
		status?: BeehiivPaidRecommendationApplicationStatus | null;
	};

export type BeehiivPaidRecommendationApplicationResponse = {
	data?: BeehiivPaidRecommendationApplication | null;
};

export type BeehiivPaidRecommendationApplicationStatus = string;

export type BeehiivPaidRecommendationApplicationsListResponse = {
	/** An array of applications. */
	data?: Array<BeehiivPaidRecommendationApplication> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** **Offset pagination only**: The page number the results are from. Only present when using deprecated offset-based pagination. */
	page?: number | null;
	/** **Offset pagination only**: The total number of pages. Only present when using deprecated offset-based pagination. */
	total_pages?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. This will be null if has_more is false. */
	next_cursor?: string | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
};

export type BeehiivPaidRecommendationPartnerReport = {
	/** The prefixed ID of the partnership. */
	partnership_id?: BeehiivPaidRecommendationsAgreementId | null;
	/** The offer the partnership is on. */
	offer?: BeehiivPaidRecommendationAgreementOffer | null;
	/** The publication that recommends you. */
	recommending_publication?: BeehiivPaidRecommendationAgreementPublication | null;
	/** The amount in cents spent on verified subscribers gained during the date range. */
	spend_cents?: number | null;
	/** Subscribers gained during the date range. */
	subscribers_gained?: BeehiivPaidRecommendationReportSubscribersGained | null;
	/** The average amount in cents paid per verified subscriber during the date range. Null when no subscribers were verified. */
	cost_per_verified_subscriber_cents?: number | null;
};

export type BeehiivPaidRecommendationPartnerReportResponse = {
	data?: BeehiivPaidRecommendationPartnerReport | null;
};

export type BeehiivPaidRecommendationPartnership =
	BeehiivPaidRecommendationAgreement & {
		/** The current status of the partnership. */
		status?: BeehiivPaidRecommendationPartnershipStatus | null;
	};

export type BeehiivPaidRecommendationPartnershipResponse = {
	data?: BeehiivPaidRecommendationPartnership | null;
};

export type BeehiivPaidRecommendationPartnershipStatus = string;

export type BeehiivPaidRecommendationPartnershipsListResponse = {
	/** An array of partnerships. */
	data?: Array<BeehiivPaidRecommendationPartnership> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** **Offset pagination only**: The page number the results are from. Only present when using deprecated offset-based pagination. */
	page?: number | null;
	/** **Offset pagination only**: The total number of pages. Only present when using deprecated offset-based pagination. */
	total_pages?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. This will be null if has_more is false. */
	next_cursor?: string | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
};

/** Subscribers the partner sent you during the date range, split by verification status. */
export type BeehiivPaidRecommendationReportSubscribersGained = {
	/** Subscribers that passed verification and were paid for. */
	verified?: number | null;
	/** Subscribers still in the verification window. */
	pending?: number | null;
	/** Subscribers that did not pass verification and were not paid for. */
	failed?: number | null;
	/** Subscribers that have not confirmed a double opt-in subscription yet. */
	pending_opt_in?: number | null;
};

export type BeehiivPaidRecommendationReportsListResponse = {
	/** One report per partnership, including partnerships with no activity in the date range. */
	data?: Array<BeehiivPaidRecommendationPartnerReport> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** **Offset pagination only**: The page number the results are from. Only present when using deprecated offset-based pagination. */
	page?: number | null;
	/** **Offset pagination only**: The total number of pages. Only present when using deprecated offset-based pagination. */
	total_pages?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. This will be null if has_more is false. */
	next_cursor?: string | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
};

/** The prefixed ID of the paid recommendations agreement. */
export type BeehiivPaidRecommendationsAgreementId = string;

export type BeehiivPaidRecommendationsAutoAcceptCondition = {
	/** The attribute of the applying publication to check. */
	name?: BeehiivPaidRecommendationsAutoAcceptConditionName | null;
	/** How to compare the attribute to the values. */
	operator?: BeehiivPaidRecommendationsAutoAcceptConditionOperator | null;
	/** The values to compare against. A condition with no values matches every application. */
	values?: Array<string> | null;
};

/** The attribute of the applying publication a condition checks. `category` matches the publication's category tag IDs, `language` matches its language code (for example `en`), and `audience_country` matches ISO 3166-1 alpha-2 country codes (for example `US`). */
export type BeehiivPaidRecommendationsAutoAcceptConditionName = string;

/** How a condition compares the applying publication to its values. `equals` matches when any value applies and `does_not_equal` matches when none do. `majority_is` is meant for `audience_country`: it matches when most of the publication's subscribers are in the listed countries. For other… */
export type BeehiivPaidRecommendationsAutoAcceptConditionOperator = string;

export type BeehiivPaidRecommendationsAutoAcceptSettings = {
	/** The prefixed ID of the publication the settings belong to. */
	publication_id?: BeehiivPublicationId | null;
	/** Whether applications to the publication's paid recommendation offers are accepted automatically. */
	enabled?: boolean | null;
	/** The minimum audience size an applying publication needs, from 0 to 100. Lower values set a higher bar: 0 requires 250,000 active subscribers, 25 requires 100,000, 50 requires 25,000, 75 requires 5,000 and 100 accepts any audience size. Any other value requires 25,000. */
	quality_value?: number | null;
	/** Conditions an application must meet in addition to the audience size. Every condition must match. */
	conditions?: Array<BeehiivPaidRecommendationsAutoAcceptCondition> | null;
};

export type BeehiivPaidRecommendationsAutoAcceptSettingsResponse = {
	data?: BeehiivPaidRecommendationsAutoAcceptSettings | null;
};

export type BeehiivPaidRecommendationsInvite = {
	/** The prefixed ID of the invite. */
	id?: BeehiivPaidRecommendationsInviteId | null;
	/** The prefixed ID of the offer the publication was invited to. */
	offer_id?: BeehiivPaidRecommendationsOfferId | null;
	/** The prefixed ID of the publication that was invited to recommend you. */
	invited_publication_id?: BeehiivPublicationId | null;
	/** The status of the invite. */
	status?: BeehiivPaidRecommendationsInviteStatus | null;
	/** The note sent to the invited publication with the invite. */
	invite_reason?: string | null;
	/** The reason the invited publication gave for declining. */
	reject_reason?: string | null;
	/** The time a pending invite can no longer be accepted, measured in seconds since the Unix epoch. */
	expires_at?: number | null;
	/** The time the invite was sent, measured in seconds since the Unix epoch. */
	created_at?: number | null;
	/** The time the invite was last updated, measured in seconds since the Unix epoch. */
	updated_at?: number | null;
};

/** The prefixed ID of the paid recommendations invite. */
export type BeehiivPaidRecommendationsInviteId = string;

export type BeehiivPaidRecommendationsInviteListResponse = {
	data?: Array<BeehiivPaidRecommendationsInvite> | null;
	/** The limit placed on the results. Defaults to 10 if not specified. */
	limit?: number | null;
	/** Indicates whether there are more results available after the current page. */
	has_more?: boolean | null;
	/** The cursor token to use for fetching the next page of results. This will be null if has_more is false. */
	next_cursor?: string | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
};

export type BeehiivPaidRecommendationsInviteResponse = {
	data?: BeehiivPaidRecommendationsInvite | null;
};

/** The status of the invite.<br>`pending` - Waiting for the invited publication to respond. It can't be accepted after `expires_at`.<br>`accepted` - The invited publication accepted and now recommends you.<br>`rejected` - The invited publication declined.<br>`inactive` - The offer ended before the… */
export type BeehiivPaidRecommendationsInviteStatus = string;

export type BeehiivPaidRecommendationsOffer = {
	/** The prefixed ID of the offer. */
	id?: BeehiivPaidRecommendationsOfferId | null;
	/** The name of the offer. */
	name?: string | null;
	/** The description shown to publications that might recommend you. */
	description?: string | null;
	/** The status of the offer. */
	status?: BeehiivPaidRecommendationsOfferStatus | null;
	/** The amount in cents paid for each verified subscriber. It can't be changed once the offer has gone live. */
	cost_per_subscriber_cents?: number | null;
	/** The most the offer can spend in cents. */
	budget_cents?: number | null;
	/** ISO 3166-1 alpha-2 country codes of the subscribers the offer pays for. Empty means every country. */
	eligible_countries?: Array<string> | null;
	/** How subscribers are verified before the offer pays for them. */
	verification_mode?: BeehiivPaidRecommendationsOfferVerificationMode | null;
	/** Whether the wallet balance is too low to pay for the next subscriber. */
	over_budget?: boolean | null;
	/** The time the offer was created, measured in seconds since the Unix epoch. */
	created_at?: number | null;
	/** The time the offer was last updated, measured in seconds since the Unix epoch. */
	updated_at?: number | null;
};

/** The prefixed ID of the paid recommendations offer. */
export type BeehiivPaidRecommendationsOfferId = string;

export type BeehiivPaidRecommendationsOfferListResponse = {
	data?: Array<BeehiivPaidRecommendationsOffer> | null;
	/** The limit placed on the results. Defaults to 10 if not specified. */
	limit?: number | null;
	/** Indicates whether there are more results available after the current page. */
	has_more?: boolean | null;
	/** The cursor token to use for fetching the next page of results. This will be null if has_more is false. */
	next_cursor?: string | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
};

export type BeehiivPaidRecommendationsOfferResponse = {
	data?: BeehiivPaidRecommendationsOffer | null;
};

/** The status of the offer.<br>`draft` - Not visible to other publications yet.<br>`live` - Paying partners for subscribers. A replaced live offer that still has partners is also reported as live.<br>`inactive` - Paused. Partners are paused and pending applications are archived.<br>`archived` -… */
export type BeehiivPaidRecommendationsOfferStatus = string;

/** How subscribers are verified before the offer pays for them.<br>`standard` - The default verification checks.<br>`relaxed` - Fewer verification checks. */
export type BeehiivPaidRecommendationsOfferVerificationMode = string;

export type BeehiivPaidRecommendationsWallet = {
	/** The prefixed ID of the publication that owns the wallet. */
	publication_id?: BeehiivPublicationId | null;
	/** The balance in cents that can be spent on new paid recommendations. This is the total balance minus the pending balance. */
	available_balance_cents?: number | null;
	/** The balance in cents reserved for pending subscriber acquisitions and accepted sends that have not been paid out yet. */
	pending_balance_cents?: number | null;
	/** The balance in cents of every deposit minus every payout. */
	total_balance_cents?: number | null;
};

export type BeehiivPaidRecommendationsWalletGetResponse = {
	data?: BeehiivPaidRecommendationsWallet | null;
};

export type BeehiivPermissionAction = string;

export type BeehiivPodcastEpisode = {
	/** The prefixed ID of the episode. */
	id?: BeehiivPodcastEpisodeId | null;
	/** The time the episode was created. Measured in seconds since the Unix epoch. */
	created?: number | null;
	/** The time the episode was last updated. Measured in seconds since the Unix epoch. */
	updated?: number | null;
	/** The title of the episode. */
	title?: string | null;
	/** The web slug where this episode can be accessed. */
	slug?: string | null;
	/** The exact time the system published the episode (when it went live), not the scheduled time the user set for publication. Measured in seconds since the Unix epoch. Null when the episode has not been published. */
	publish_date?: number | null;
	/** The time displayed in place of the `publish_date`. Measured in seconds since the Unix epoch. Uses a custom display date if set, otherwise the scheduled time the user set for publication, otherwise the `publish_date`, otherwise the creation date. For imported episodes, the original feed's… */
	displayed_date?: number | null;
	/** The duration of the episode audio in seconds. Null when no completed audio file is available. */
	duration?: number | null;
	/** A plain-text, truncated version of the episode show notes (max 255 characters). Derived from the same content as `show_notes`. */
	description?: string | null;
	/** The full HTML show notes for the episode. `description` is a truncated plain-text version of this content. */
	show_notes?: string | null;
	/** The URL of the episode artwork. Falls back to the podcast artwork when the episode has none. Empty string when no artwork is set. */
	artwork_url?: string | null;
	/** The status of the episode.<br>`draft` - Not yet published.<br>`scheduled` - Scheduled for future publication.<br>`published` - Available via web and RSS.<br>`archived` - No longer available via web or RSS. */
	status?: BeehiivPodcastEpisodeStatus | null;
	/** The season number for the episode, if set. */
	season_number?: number | null;
	/** The episode number within the season, if set. */
	episode_number?: number | null;
	/** The public streaming URL for the episode audio. Null when no completed audio file is available. */
	audio_url?: string | null;
	/** The WebVTT transcript URL for the episode. Null when transcripts are disabled or no completed transcript is available. */
	transcript_url?: string | null;
	/** The podcast this episode belongs to. */
	show?: BeehiivPodcastShow | null;
};

export type BeehiivPodcastEpisodeGetResponse = {
	data?: BeehiivPodcastEpisode | null;
};

/** The prefixed ID of the podcast episode. */
export type BeehiivPodcastEpisodeId = string;

/** The status of the episode.<br>`draft` - Not yet published.<br>`scheduled` - Scheduled for future publication.<br>`published` - Available via web and RSS.<br>`archived` - No longer available via web or RSS. */
export type BeehiivPodcastEpisodeStatus = string;

export type BeehiivPodcastEpisodesListResponse = {
	/** A list of episodes for this podcast. */
	data?: Array<BeehiivPodcastEpisode> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** **Offset pagination only**: The page number the results are from. Only present when using deprecated offset-based pagination. */
	page?: number | null;
	/** **Offset pagination only**: The total number of pages. Only present when using deprecated offset-based pagination. */
	total_pages?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. Only present when using cursor-based pagination. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. Null when has_more is false. Only present when using cursor-based pagination. */
	next_cursor?: string | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
};

/** The prefixed ID of the private feed token. */
export type BeehiivPodcastFeedTokenId = string;

export type BeehiivPodcastPrivateFeed = {
	/** The prefixed ID of the private feed token. */
	id?: BeehiivPodcastFeedTokenId | null;
	/** The personalized private RSS feed URL. */
	url?: string | null;
	/** App-specific protocol URLs for subscribing with this private RSS feed, keyed by platform name (`apple`, `castro`, `overcast`, `pocket_casts`). */
	protocol_links?: Record<string, string> | null;
	/** The time the private feed token was created, in Unix seconds. */
	created?: number | null;
	/** The time the private feed was first activated, in Unix seconds. */
	activated?: number | null;
	/** The time the private feed token was revoked, in Unix seconds. */
	revoked?: number | null;
	/** The time the private feed token expires, in Unix seconds. */
	expires?: number | null;
	/** The subscription associated with the private feed token. Custom fields, tags, and newsletter list IDs are included. */
	subscription?: BeehiivSubscription | null;
	/** The podcast associated with the private feed token. */
	show?: BeehiivPodcastShow | null;
};

export type BeehiivPodcastPrivateFeedGetResponse = {
	data?: BeehiivPodcastPrivateFeed | null;
};

export type BeehiivPodcastShow = {
	/** The prefixed ID of the podcast. */
	id?: BeehiivPodcastShowId | null;
	/** The time the podcast was created. Measured in seconds since the Unix epoch. */
	created?: number | null;
	/** The URL slug of the podcast. */
	slug?: string | null;
	/** The description of the podcast. */
	description?: string | null;
	/** Selected categories for the podcast, ordered by display position. Subcategories include the parent name (e.g. `News-Politics`). */
	categories?: Array<string> | null;
	/** The URL of the podcast artwork. Empty string when no artwork is set. */
	artwork_url?: string | null;
	/** The status of the podcast.<br>`draft` - No episodes have been published.<br> `live` - Published and active.<br>`archived` - The podcast is no longer active. */
	status?: BeehiivPodcastShowStatus | null;
	/** The ISO 639-1 two-letter language code for the podcast (e.g. `en`, `es`). */
	language?: string | null;
	/** The title of the podcast. */
	title?: string | null;
	/** The author of the podcast. Defaults to the publication name. */
	author?: string | null;
	/** The type of the podcast.<br>`episodic` - Episodes can be consumed in any order.<br>`serial` - Episodes are intended to be consumed in order. */
	type?: BeehiivPodcastShowType | null;
	/** Whether the podcast was created via an import. */
	imported?: boolean | null;
	/** The copyright text for the podcast. Defaults to the publication name. */
	copyright?: string | null;
	/** The most common interval, in whole days, between consecutive published episodes (the statistical mode of day gaps). Gaps are measured using each episode's display date — the custom display date if set, otherwise the scheduled time, otherwise the publish date, otherwise the creation date. Null… */
	publishing_frequency?: number | null;
	/** The website URL associated with the podcast. */
	website_url?: string | null;
	/** Whether the podcast is marked as explicit. */
	explicit?: boolean | null;
	/** Platform distribution URLs keyed by platform name (e.g. `apple`, `spotify`, `youtube`). Present only for public podcasts. Platforms without a URL are null. Omitted for premium podcasts (limited to paid tiers), which use a private RSS feed with a unique URL per eligible subscriber. */
	platform_links?: Record<string, string | null> | null;
};

export type BeehiivPodcastShowGetResponse = {
	data?: BeehiivPodcastShow | null;
};

/** The prefixed ID of the podcast. */
export type BeehiivPodcastShowId = string;

/** The status of the podcast.<br>`draft` - No episodes have been published.<br> `live` - Published and active.<br>`archived` - The podcast is no longer active. */
export type BeehiivPodcastShowStatus = string;

/** The type of the podcast.<br>`episodic` - Episodes can be consumed in any order.<br>`serial` - Episodes are intended to be consumed in order. */
export type BeehiivPodcastShowType = string;

export type BeehiivPodcastShowsListResponse = {
	/** A list of podcasts for this publication. */
	data?: Array<BeehiivPodcastShow> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** **Offset pagination only**: The page number the results are from. Only present when using deprecated offset-based pagination. */
	page?: number | null;
	/** **Offset pagination only**: The total number of pages. Only present when using deprecated offset-based pagination. */
	total_pages?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. Only present when using cursor-based pagination. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. Null when has_more is false. Only present when using cursor-based pagination. */
	next_cursor?: string | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
};

export type BeehiivPoll = {
	/** The prefixed ID of the poll. */
	id?: BeehiivPollId | null;
	/** The name of the poll. */
	name?: string | null;
	/** The poll question text. */
	question?: string | null;
	/** An optional description of the poll. */
	description?: string | null;
	/** The type of poll. */
	poll_type?: BeehiivPollType | null;
	/** The current status of the poll. */
	status?: BeehiivPollStatus | null;
	/** The time the poll was created. Measured in seconds since the Unix epoch. */
	created_at?: number | null;
	/** The available choices for this poll. */
	poll_choices?: Array<BeehiivPollChoice> | null;
	/** The correct answer for trivia-type polls. Only included when `expand[]=trivia_answer` is specified and the poll is of type trivia. */
	trivia_answer?: string | null;
	/** Aggregate statistics for the poll. Only included when `expand[]=stats` is specified. */
	stats?: BeehiivPollStats | null;
	/** Total number of responses to this poll. Only included when `expand[]=poll_responses` is specified. */
	total_responses?: number | null;
	/** Up to 10 most recent subscriber responses. Only included when `expand[]=poll_responses` is specified. Use /polls/{pollId}/responses for paginated access to all responses. */
	poll_responses?: Array<BeehiivPollResponseItem> | null;
};

export type BeehiivPollChoice = {
	/** The unique identifier of the poll choice. */
	id?: string | null;
	/** The text label for this choice. */
	label?: string | null;
};

/** The prefixed ID of the poll. */
export type BeehiivPollId = string;

export type BeehiivPollResponseItem = {
	/** The unique identifier of the poll response. */
	id?: string | null;
	/** The prefixed ID of the subscription that responded. Null if the subscription has been permanently deleted. */
	subscription_id?: BeehiivSubscriptionId | null;
	/** Whether the associated subscription has been deleted or permanently removed. */
	subscription_deleted?: boolean | null;
	/** The UUID of the poll choice selected. */
	poll_choice_id?: string | null;
	/** The text label of the poll choice selected. */
	poll_choice_label?: string | null;
	/** The time the response was created. Measured in seconds since the Unix epoch. */
	created_at?: number | null;
	/** Optional extended feedback provided by the subscriber. */
	extended_feedback?: string | null;
	/** The prefixed ID of the post where the response was collected. Only included when `expand[]=post` is specified. */
	post_id?: string | null;
	/** The title of the post where the response was collected. Only included when `expand[]=post` is specified. */
	post_title?: string | null;
	/** The scheduled publication date of the post where the response was collected. Measured in seconds since the Unix epoch. Only included when `expand[]=post` is specified. Null if the post is not yet scheduled. */
	post_publish_date?: number | null;
};

export type BeehiivPollResponsesListResponse = {
	/** An array of poll responses. */
	data?: Array<BeehiivPollResponseItem> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** **Offset pagination only**: The page number the results are from. Only present when using deprecated offset-based pagination. */
	page?: number | null;
	/** **Offset pagination only**: The total number of pages. Only present when using deprecated offset-based pagination. */
	total_pages?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. */
	next_cursor?: string | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
};

export type BeehiivPollShowResponse = {
	data?: BeehiivPoll | null;
};

export type BeehiivPollStats = {
	/** The total number of responses to this poll. */
	completions?: number | null;
	/** A map of poll choice labels to the number of votes each choice received. */
	vote_counts?: Record<string, number> | null;
};

export type BeehiivPollStatus = string;

export type BeehiivPollType = string;

export type BeehiivPollsListResponse = {
	/** An array of polls. */
	data?: Array<BeehiivPoll> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** **Offset pagination only**: The page number the results are from. Only present when using deprecated offset-based pagination. */
	page?: number | null;
	/** **Offset pagination only**: The total number of pages. Only present when using deprecated offset-based pagination. */
	total_pages?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. Only present when using cursor-based pagination. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. This will be null if has_more is false. Only present when using cursor-based pagination. */
	next_cursor?: string | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
};

export type BeehiivPost = {
	/** The prefixed post id */
	id?: BeehiivPostId | null;
	/** The subtitle displayed in web views */
	subtitle?: string | null;
	/** The title displayed in web views */
	title?: string | null;
	/** An array of author names */
	authors?: Array<string> | null;
	/** The time the post was created. Measured in seconds since the Unix epoch */
	created?: number | null;
	/** The status of the post.<br>`draft` - not been scheduled.<br>`confirmed` - The post will be active after the `scheduled_at`.<br>`archived` - The post is no longer active. */
	status?: BeehiivPostStatus | null;
	/** The time the post was set to be published. Measured in seconds since the Unix epoch */
	publish_date?: number | null;
	/** The time displayed in place of the `publish_date`. Measured in seconds since the Unix epoch */
	displayed_date?: number | null;
	/** A flag to indicate if a split test was done. Only applicable to email posts. */
	split_tested?: boolean | null;
	/** The email subject line. In cases of A/B Testing, this will be adjusted to the winning subject line. */
	subject_line?: string | null;
	/** The email preview text */
	preview_text?: string | null;
	/** The web slug where this post can be accessed. */
	slug?: string | null;
	/** The URL of the thumbnail. Defaults to the Publication logo if not set. */
	thumbnail_url?: string | null;
	/** The full URL where this post can be accessed on the web. Only applicable if the platform is `web` or `both`. */
	web_url?: string | null;
	/** A stable URL to the post's email preview in the beehiiv app. Renders the current post content on every visit. Requires a beehiiv session with access to the publication. The same URL is returned on every create, update, or show. Supports optional query parameters to preview as a specific… */
	preview_url?: string | null;
	/** The audience that the post is available to on the web. Only applicable if the platform is `web` or `both`. */
	audience?: BeehiivPostAudience | null;
	/** The platform that the post is or will be published to. */
	platform?: BeehiivPostPlatform | null;
	/** All content tags that were associated with the post. */
	content_tags?: Array<string> | null;
	/** Meta tag description for the post, called SEO Description in the admin UI */
	meta_default_description?: string | null;
	/** meta tag title for the post, called SEO Title in the admin UI */
	meta_default_title?: string | null;
	/** The prefixed ID of the newsletter list this post is associated with. When set, the post targets only subscribers of this newsletter list. */
	newsletter_list_id?: string | null;
	/** A flag to indicate if the post is hidden from the website feed. */
	hidden_from_feed?: boolean | null;
	/** A flag to indicate if the post enforces gated content for non-subscribers. */
	enforce_gated_content?: boolean | null;
	/** A flag to indicate if popup email capture is enabled for this post. */
	email_capture_popup?: boolean | null;
	/** The targeting configuration for this post. */
	recipients?: BeehiivPostRecipientsResponse | null;
	/** Estimated (draft/confirmed) or actual (sent) number of email subscribers targeted by this post. */
	recipient_count?: number | null;
	/** Custom email headers set on this post. A `null` value is a suppression marker for a header inherited from the newsletter list or publication. */
	headers?: Record<string, string | null> | null;
	/** The custom CSS added to this post's email `<head>`, including CSS that comes from the publication's email style. Returned when retrieving or updating a single post, not when listing posts. */
	header_custom_css?: string | null;
	/** The prefixed ID of the reusable header block shown in this post's email header, or `null` when there is none. Returned when retrieving or updating a single post, not when listing posts. */
	reusable_header_block_id?: string | null;
	/** The prefixed ID of the reusable footer block shown in this post's email footer, or `null` when there is none. Returned when retrieving or updating a single post, not when listing posts. */
	reusable_footer_block_id?: string | null;
	/** The from address for this post. If not set, falls back to the publication default. */
	from_address?: string | null;
	/** The reply-to address replies to this post will go to. If not set on the post, falls back to the newsletter list it sends to, then the publication default, then the workspace owner. */
	reply_to_address?: string | null;
	/** The sender name preset composition key set on this post. If not set, falls back to the newsletter list or publication. */
	sender_name?: string | null;
	/** The utm_source set on this post. If not set, falls back to the newsletter list or publication. */
	utm_source?: string | null;
	/** The utm_medium set on this post. If not set, falls back to the newsletter list or publication. */
	utm_medium?: string | null;
	/** The utm_campaign set on this post. If not set, falls back to the newsletter list or publication. */
	utm_campaign?: string | null;
	/** Whether UTM parameters are appended to links in this post. If not set, falls back to the newsletter list or publication. */
	utm_params_enabled?: boolean | null;
	content?: BeehiivPostContent | null;
	stats?: BeehiivPostStats | null;
};

/** The audience that the post is available to on the web. Only applicable if the platform is `web` or `both`. */
export type BeehiivPostAudience = string;

/** URL stats scoped only to email recipients. Not relevant for posts published only to web */
export type BeehiivPostClickStatsEmail = {
	clicks?: number | null;
	unique_clicks?: number | null;
	/** Total number of verified human email clicks on this URL. Verified clicks have passed bot detection and are confirmed to be from real subscribers. */
	verified_clicks?: number | null;
	/** Unique number of verified human email clicks on this URL. Only counts the first verified click per subscriber. */
	unique_verified_clicks?: number | null;
	/** The percentage of email clicks on the URL compared to the total number of recipients */
	click_through_rate?: number | null;
};

/** Stats scoped only to web views. Not relevant for posts published only to email */
export type BeehiivPostClickStatsWeb = {
	clicks?: number | null;
	unique_clicks?: number | null;
	/** The percentage of clicks on the URL compared to the total number of web views */
	click_through_rate?: number | null;
};

/** Optional html content for a post. Retrievable by including any of `expand: [free_web_content, free_email_content, free_rss_content, premium_web_content, premium_email_content]` in the post request body. **Note:** Generating HTML is slow. We recommend only requesting the HTML versions you need at… */
export type BeehiivPostContent = {
	/** The requested free post HTML. This HTML has paywalls enforced. */
	free?: BeehiivFreePostContent | null;
	/** The requested premium post HTML. This HTML does not have paywalls enforced. */
	premium?: BeehiivPremiumPostContent | null;
};

export type BeehiivPostContentTagsCreateResponse = {
	/** Every content tag on the post after the change. */
	data?: Array<BeehiivContentTag> | null;
};

export type BeehiivPostCreate = {
	/** The prefixed post id */
	id?: BeehiivPostId | null;
	/** A stable URL to the post's email preview in the beehiiv app. Renders the current post content on every visit. Requires a beehiiv session with access to the publication. The same URL is returned on every create, update, or show. Supports optional query parameters to preview as a specific… */
	preview_url?: string | null;
};

export type BeehiivPostEmailCaptureTypeOverride = string;

export type BeehiivPostEmailRecipientsResponse = {
	/** The tier IDs targeted for email. Values are `"free"`, `"premium"`, or a specific tier's prefixed ID. */
	tier_ids?: Array<string> | null;
	include_segment_ids?: Array<BeehiivSegmentId> | null;
	exclude_segment_ids?: Array<BeehiivSegmentId> | null;
};

/** The prefixed ID of the post. */
export type BeehiivPostId = string;

/** The platform that the post is or will be published to. */
export type BeehiivPostPlatform = string;

/** Returned when a Send API post is still being created in the background. */
export type BeehiivPostProcessing = {
	status?: number | null;
	statusText?: string | null;
	data?: BeehiivPostProcessingData | null;
};

export type BeehiivPostProcessingData = {
	/** The prefixed post id. Stable — this is the id the post will have once created. */
	id?: BeehiivPostId | null;
	/** The background creation state of the post. */
	state?: BeehiivPostProcessingState | null;
};

/** The background creation state of the post. */
export type BeehiivPostProcessingState = string;

/** The targeting configuration currently set on the post. */
export type BeehiivPostRecipientsResponse = {
	/** Web targeting configuration. Absent if the post has no web targets. */
	web?: BeehiivPostWebRecipientsResponse | null;
	/** Email targeting configuration. Absent if the post has no email targets. */
	email?: BeehiivPostEmailRecipientsResponse | null;
};

export type BeehiivPostSocialShare = string;

/** Optional list of stats for a post. Retrievable by including `expand: [stats]` in the post request body. <br><br> **Note:** If a timeout occurs while aggregating stats, subsequent requests may return consolidated click metrics rather than individual raw click metrics. */
export type BeehiivPostStats = {
	/** Stats scoped only to email recipients. Not relevant for posts published only to web */
	email?: BeehiivPostStatsEmail | null;
	/** Stats scoped only to web views. Not relevant for posts published only to email */
	web?: BeehiivPostStatsWeb | null;
	/** An array of click statistics for each URL in the post */
	clicks?: Array<BeehiivClickStats> | null;
	/** Total number of free-to-premium upgrades attributed to this post. Only populated when the publication has a paid subscription tier. */
	upgrades?: number | null;
};

/** Stats scoped only to email recipients. Not relevant for posts published only to web */
export type BeehiivPostStatsEmail = {
	/** Total number of email recipients */
	recipients?: number | null;
	/** Total number of emails delivered */
	delivered?: number | null;
	/** Total number of email opens */
	opens?: number | null;
	/** Total number of unique email opens */
	unique_opens?: number | null;
	/** The percentage of emails that have been opened */
	open_rate?: number | null;
	/** Total number of email clicks */
	clicks?: number | null;
	/** Unique number of email clicks */
	unique_clicks?: number | null;
	/** Total number of verified human email clicks across all URLs in this post. Verified clicks have passed bot detection and are confirmed to be from real subscribers. */
	verified_clicks?: number | null;
	/** Unique number of verified human email clicks across all URLs in this post. Only counts the first verified click per subscriber. */
	unique_verified_clicks?: number | null;
	/** The percentage of emails that have been clicked */
	click_rate?: number | null;
	/** Total number of email unsubscribes */
	unsubscribes?: number | null;
	/** The number of subscribers that reported this post email as spam */
	spam_reports?: number | null;
};

/** Stats scoped only to web views. Not relevant for posts published only to email */
export type BeehiivPostStatsWeb = {
	/** Total number of web views */
	views?: number | null;
	/** Total number of web clicks */
	clicks?: number | null;
};

/** The status of the post.<br>`draft` - not been scheduled.<br>`confirmed` - The post will be active after the `scheduled_at`.<br>`archived` - The post is no longer active. */
export type BeehiivPostStatus = string;

export type BeehiivPostTemplate = {
	/** The prefixed ID of the post template. */
	id?: BeehiivPostTemplateId | null;
	/** The name of the post template. */
	name?: string | null;
	/** The description of the post template. */
	description?: string | null;
	/** The Unix timestamp of when the post template was created. */
	created?: number | null;
	/** The Unix timestamp of when the post template was last updated. */
	updated?: number | null;
};

export type BeehiivPostTemplateDetail = {
	/** The prefixed ID of the post template. */
	id?: BeehiivPostTemplateId | null;
	/** The name of the post template. */
	name?: string | null;
	/** The description of the post template. */
	description?: string | null;
	/** When the post template was created. Measured in seconds since the Unix epoch. */
	created?: number | null;
	/** When the post template was last updated. Measured in seconds since the Unix epoch. */
	updated?: number | null;
	/** The URL of the post template's thumbnail image. */
	thumbnail_url?: string | null;
	/** The names of the authors posts built from this template start with. */
	authors?: Array<string> | null;
	/** The content tags posts built from this template start with. */
	content_tags?: Array<string> | null;
	/** The social share style posts built from this template start with. Omitted when the template does not set one. */
	social_share?: BeehiivPostSocialShare | null;
	/** The email capture type posts built from this template start with. Omitted when the template does not set one. */
	email_capture_type_override?: BeehiivPostEmailCaptureTypeOverride | null;
	/** The prefixed ID of the newsletter list associated with this template. */
	newsletter_list_id?: string | null;
	/** Custom email headers posts built from this template start with. */
	headers?: Record<string, string | null> | null;
	/** The custom CSS added to the email `<head>` of posts built from this template. `null` when there is none. */
	header_custom_css?: string | null;
	/** The prefixed ID of the reusable header block posts built from this template start with. `null` when there is none. */
	reusable_header_block_id?: string | null;
	/** The prefixed ID of the reusable footer block posts built from this template start with. `null` when there is none. */
	reusable_footer_block_id?: string | null;
	/** The utm_source appended to links in posts built from this template. */
	utm_source?: string | null;
	/** The utm_medium appended to links in posts built from this template. */
	utm_medium?: string | null;
	/** The utm_campaign appended to links in posts built from this template. */
	utm_campaign?: string | null;
	/** Whether UTM parameters are appended to links in posts built from this template. */
	utm_params_enabled?: boolean | null;
	/** The email settings posts built from this template start with. */
	email_settings?: BeehiivPostTemplateEmailSettings | null;
	/** The web settings posts built from this template start with. */
	web_settings?: BeehiivPostTemplateWebSettings | null;
	/** The rendered HTML of the template, returned only for the variants named in `expand`. */
	content?: BeehiivPostContent | null;
};

export type BeehiivPostTemplateEmailSettings = {
	/** Whether the title is displayed in the email. */
	display_title_in_email?: boolean | null;
	/** Whether the byline is displayed in the email. */
	display_byline_in_email?: boolean | null;
	/** Whether the subtitle is displayed in the email. */
	display_subtitle_in_email?: boolean | null;
	/** Whether the engagement buttons are displayed in the email header. */
	email_header_engagement_buttons?: boolean | null;
	/** Whether the social share links are displayed in the email header. */
	email_header_social_share?: boolean | null;
	/** The preview text of the email. */
	email_preview_text?: string | null;
	/** The subject line of the email. */
	email_subject_line?: string | null;
	/** The address the email is sent from. */
	from_address?: string | null;
	/** The address replies are directed to. */
	reply_to_address?: string | null;
	/** The sender name preset, expressed as a composition key: either a single token, or `<token>|<connector>|<token>`. Tokens are `brand`, `list`, `authors_first` and `authors_full`; connectors are `from`, `with`, `by`, `at`, `comma`, `colon` and `space`. */
	sender_name?: string | null;
};

/** The prefixed ID of the post template. */
export type BeehiivPostTemplateId = string;

export type BeehiivPostTemplateShowResponse = {
	data?: BeehiivPostTemplateDetail | null;
};

export type BeehiivPostTemplateWebSettings = {
	/** The headline posts built from this template start with. */
	title?: string | null;
	/** The subtitle posts built from this template start with. */
	subtitle?: string | null;
	/** Whether the title is displayed on the web. */
	display_title_on_web?: boolean | null;
	/** Whether the subtitle is displayed on the web. */
	display_subtitle_on_web?: boolean | null;
	/** Whether the thumbnail is displayed on the web. */
	display_thumbnail_on_web?: boolean | null;
	/** The prefixed ID of the paywall applied at the template's paywall break. */
	paywall_id?: string | null;
	/** The price offered at the template's paywall break. Templates created in the beehiiv app store this as a bare UUID, so it is not returned as a prefixed ID. */
	paywall_break_price_id?: string | null;
};

export type BeehiivPostTemplatesGetResponse = {
	/** A list of post templates available for this publication. */
	data?: Array<BeehiivPostTemplate> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** The page number the results are from. If no page was specified in the request, this defaults to page 1. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** The total number of pages. */
	total_pages?: number | null;
};

export type BeehiivPostWebRecipientsResponse = {
	/** The tier IDs targeted for web. Values are `"free"`, `"premium"`, or a specific tier's prefixed ID. */
	tier_ids?: Array<string> | null;
	include_segment_ids?: Array<BeehiivSegmentId> | null;
	exclude_segment_ids?: Array<BeehiivSegmentId> | null;
};

export type BeehiivPostsAggregateStatsResponse = {
	data?: BeehiivPostsAggregateStatsResponseStats | null;
};

export type BeehiivPostsAggregateStatsResponseStats = {
	stats?: BeehiivPostStats | null;
	/** When the returned stats were calculated. Measured in seconds since the Unix epoch. */
	computed_at?: number | null;
};

/** Returned when a posts page's expanded content is still being rendered. */
export type BeehiivPostsContentProcessing = {
	status?: number | null;
	statusText?: string | null;
	data?: BeehiivPostsContentProcessingData | null;
};

export type BeehiivPostsContentProcessingData = {
	/** The rendering state of the page's expanded content. */
	state?: BeehiivPostProcessingState | null;
};

export type BeehiivPostsCreateResponse = {
	data?: BeehiivPostCreate | null;
};

export type BeehiivPostsGetResponse = {
	data?: BeehiivPost | null;
};

export type BeehiivPostsListResponse = {
	data?: Array<BeehiivPost> | null;
	/** The limit placed on the results. If no limit was specified in the request,this defaults to 10. */
	limit?: number | null;
	/** The page number the results are from. If no page was specified in the request, this defaults to page 1. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** The total number of pages. */
	total_pages?: number | null;
};

export type BeehiivPostsPreviewData = {
	/** A URL to the post's preview in the beehiiv app, parameterized by the given audience simulation. Requires a beehiiv session with access to the publication. */
	preview_url?: string | null;
};

export type BeehiivPostsPreviewResponse = {
	data?: BeehiivPostsPreviewData | null;
};

export type BeehiivPostsTestSendData = {
	/** Number of test sends remaining for the publication today. */
	remaining_test_sends?: number | null;
	/** Unix timestamp when the daily test send limit resets. Null if no test sends have been sent today. */
	reset_at?: number | null;
};

export type BeehiivPostsTestSendResponse = {
	data?: BeehiivPostsTestSendData | null;
};

/** The requested premium post HTML. This HTML does not have paywalls enforced. */
export type BeehiivPremiumPostContent = {
	/** The website HTML rendered to a free reader */
	web?: string | null;
	/** The email HTML rendered to a premium reader */
	email?: string | null;
};

/** The prefixed ID of the price. */
export type BeehiivPriceId = string;

export type BeehiivPublication = {
	/** A unique prefixed id of the publication */
	id?: BeehiivPublicationId | null;
	/** The name of the publication */
	name?: string | null;
	/** The name of the organization */
	organization_name?: string | null;
	/** A boolean field indicating whether the referral program is active for this publication. */
	referral_program_enabled?: boolean | null;
	/** The time that the publication was created. Measured in seconds since the Unix epoch */
	created?: number | null;
	stats?: BeehiivPublicationStats | null;
};

export type BeehiivPublicationDeletion = {
	/** The prefixed ID of the publication being deleted */
	id?: BeehiivPublicationId | null;
	/** The name of the publication being deleted */
	name?: string | null;
};

export type BeehiivPublicationDuplicate = {
	/** The ID of the publication duplicate */
	id?: BeehiivPublicationDuplicateId | null;
	/** The status of the duplicate */
	status?: BeehiivPublicationDuplicateStatus | null;
	/** The publication that was copied */
	source_publication_id?: BeehiivPublicationId | null;
	/** The new publication the copy is being written into */
	destination_publication_id?: BeehiivPublicationId | null;
	/** The components that were requested */
	components?: Array<BeehiivPublicationDuplicateComponent> | null;
	/** Per-component results */
	results?: BeehiivPublicationDuplicateResults | null;
	/** The timestamp of the duplicate's completion. Null until the status is `completed`, `partial`, or `failed`. */
	completed?: number | null;
	/** The timestamp of the duplicate's creation */
	created?: number | null;
	/** The timestamp of the duplicate's last update */
	updated?: number | null;
};

/** A part of a publication that can be copied into the new publication. */
export type BeehiivPublicationDuplicateComponent = string;

export type BeehiivPublicationDuplicateComponentResult = {
	/** How copying this component went */
	status?: BeehiivPublicationDuplicateComponentStatus | null;
	/** The number of items copied into the new publication */
	copied?: number | null;
	/** The names of the items that could not be copied */
	failed?: Array<string> | null;
	/** The names of the items that were not copied because the publication already had them. Only set when copying into an existing publication, and skipped items do not change the status. */
	skipped?: Array<string> | null;
};

/** How copying a single component went. */
export type BeehiivPublicationDuplicateComponentStatus = string;

/** The prefixed ID of the publication duplicate. */
export type BeehiivPublicationDuplicateId = string;

/** Per-component results. Only the components that were requested are present, and the object is empty until the duplicate starts processing. */
export type BeehiivPublicationDuplicateResults = {
	custom_fields?: BeehiivPublicationDuplicateComponentResult | null;
	subscriber_tags?: BeehiivPublicationDuplicateComponentResult | null;
	newsletter_lists?: BeehiivPublicationDuplicateComponentResult | null;
	segments?: BeehiivPublicationDuplicateComponentResult | null;
	post_templates?: BeehiivPublicationDuplicateComponentResult | null;
	website_design?: BeehiivPublicationDuplicateComponentResult | null;
	automations?: BeehiivPublicationDuplicateComponentResult | null;
	webhooks?: BeehiivPublicationDuplicateWebhooksResult | null;
};

/** The status of the duplicate. `partial` means the new publication was created and most of it was copied, but one or more items could not be. See `results` for what was skipped. */
export type BeehiivPublicationDuplicateStatus = string;

export type BeehiivPublicationDuplicateWebhook = {
	/** The ID of the webhook created in the new publication */
	id?: string | null;
	/** The URL the webhook sends events to */
	url?: string | null;
	/** The secret for verifying the new webhook's signatures. It differs from the source webhook's secret. Null until the duplicate has finished, when it could not be retrieved, when the API key cannot access the new publication, or when an OAuth token lacks the `webhooks:read` scope. */
	signing_secret?: string | null;
};

export type BeehiivPublicationDuplicateWebhooksResult =
	BeehiivPublicationDuplicateComponentResult & {
		/** The webhooks created in the new publication */
		webhooks?: Array<BeehiivPublicationDuplicateWebhook> | null;
	};

export type BeehiivPublicationDuplicatesCreateResponse = {
	data?: BeehiivPublicationDuplicate | null;
	/** True when this request matched a duplicate that was already started, and that duplicate is returned unchanged instead of a second publication being created. This is what makes retrying safe. */
	reused?: boolean | null;
};

export type BeehiivPublicationDuplicatesGetResponse = {
	data?: BeehiivPublicationDuplicate | null;
};

export type BeehiivPublicationEngagementEmailType = string;

export type BeehiivPublicationEngagementGranularity = string;

export type BeehiivPublicationEngagementMetrics = {
	/** The starting date of the period for which the engagement metrics are reported based on the selected granularity.<br><br> `day` granularity: The specific day.<br> `week` granularity: The Monday of the week.<br> `month` granularity: The first day of the month. */
	date?: string | null;
	/** The total number of times emails were opened during the period. */
	total_opens?: number | null;
	/** The number of unique subscribers who opened emails during the period. */
	unique_opens?: number | null;
	/** The total number of times links were clicked during the period. */
	total_clicks?: number | null;
	/** The total number of times links were clicked, during the period, as <a href="https://www.beehiiv.com/support/article/28404633659159-introducing-verified-clicks-accurate-email-engagement-metrics?srsltid=AfmBOoregRzZ1N6bcwITVRA-Lo6NE06y6xNwb7WO85Gv0mrWMij-yFgb">verified by our system</a>. */
	total_verified_clicks?: number | null;
	/** The number of unique subscribers who clicked links during the period. */
	unique_clicks?: number | null;
	/** The number of times links were clicked by unique subscribers, during the period, as <a href="https://www.beehiiv.com/support/article/28404633659159-introducing-verified-clicks-accurate-email-engagement-metrics?srsltid=AfmBOoregRzZ1N6bcwITVRA-Lo6NE06y6xNwb7WO85Gv0mrWMij-yFgb">verified by our… */
	unique_verified_clicks?: number | null;
};

export type BeehiivPublicationEngagementsResponse = {
	/** The list of engagement metrics for the publication within the specified date range and granularity. Returns an empty list if there is no engagement data for the specified period. */
	data?: Array<BeehiivPublicationEngagementMetrics> | null;
	/** The unique identifier of the publication. Passed as a path parameter in the request. */
	publication_id?: BeehiivPublicationId | null;
	/** The granularity at which the engagement metrics are reported. */
	granularity?: BeehiivPublicationEngagementGranularity | null;
	/** The email type filter applied to the engagement metrics. Defaults to `all`. */
	email_type?: BeehiivPublicationEngagementEmailType | null;
	/** The starting date of the engagement metrics. */
	start_date?: string | null;
	/** The number of days of engagement metrics returned. */
	number_of_days?: BeehiivNumberOfDays | null;
};

export type BeehiivPublicationField = {
	/** The prefixed ID of the publication field. */
	id?: BeehiivPublicationFieldId | null;
	/** The merge tag key for the field. This is what content references, and it is unique within the workspace. */
	name?: string | null;
	/** The human readable label for the field. */
	display?: string | null;
	/** The type of value the field holds. */
	kind?: BeehiivPublicationFieldKind | null;
	/** Where the value for each publication comes from. */
	value_source?: BeehiivPublicationFieldValueSource | null;
	/** The value used for publications that have not set one of their own. Null when the field has none configured; `json` and `rss_feed_url` fields are the only kinds not required to have one. */
	default_value?: string | null;
	/** The URL the value is retrieved from. Present only when `value_source` is `fetched`, and may contain merge tags that resolve per publication. */
	endpoint_url?: string | null;
	/** The keys declared within the fetched JSON response body. Empty unless `kind` is `json`. */
	response_keys?: Array<BeehiivPublicationFieldResponseKey> | null;
	/** Whether the field is currently active or has been archived. */
	status?: BeehiivPublicationFieldStatus | null;
	/** The time the field was created. Measured in seconds since the Unix epoch. */
	created?: number | null;
	/** The time the field was last updated. Measured in seconds since the Unix epoch. */
	updated?: number | null;
};

/** The prefixed ID of the publication field. */
export type BeehiivPublicationFieldId = string;

export type BeehiivPublicationFieldKeyValue = {
	/** A key declared by the publication field. */
	key?: string | null;
	/** The fetched value rendered as a string. Null when the key was omitted, held an object or array, did not match the declared kind, or was too large to render. */
	value?: string | null;
};

/** The type of value the publication field holds. */
export type BeehiivPublicationFieldKind = string;

export type BeehiivPublicationFieldResponseKey = {
	/** The name of the key within the JSON response body. */
	key?: string | null;
	/** The type of value the key holds. */
	kind?: BeehiivPublicationFieldResponseKeyKind | null;
};

/** The type of value a declared key inside a JSON response holds. */
export type BeehiivPublicationFieldResponseKeyKind = string;

export type BeehiivPublicationFieldShowResponse = {
	data?: BeehiivPublicationField | null;
};

export type BeehiivPublicationFieldStatus = string;

export type BeehiivPublicationFieldValue = {
	/** The prefixed ID of the publication field. */
	publication_field_id?: BeehiivPublicationFieldId | null;
	/** The name of the publication field, which is the key it is referenced by in content. */
	publication_field_name?: string | null;
	/** The prefixed ID of the publication. */
	publication_id?: BeehiivPublicationId | null;
	/** The name of the publication. */
	publication_name?: string | null;
	/** The value the publication resolves to, falling back to the field's default value. An empty string when neither is set. Null for `json` fields, which hold a whole response body rather than a single value. */
	value?: string | null;
	/** How the value resolves. */
	status?: BeehiivPublicationFieldValueStatus | null;
	/** The time the value was last retrieved successfully, measured in seconds since the Unix epoch. Null for fields that are not fetched, and for fetched fields that have never been retrieved successfully. */
	fetched_at?: number | null;
	/** The `json` field's declared keys and the values from the last successful fetch, in declaration order. Null for fields that are not `json`. */
	key_values?: Array<BeehiivPublicationFieldKeyValue> | null;
};

export type BeehiivPublicationFieldValueAssignError = {
	/** The publication the row named, echoed exactly as it was submitted. */
	publication_id?: string | null;
	/** Why the row was rejected. */
	errors?: Array<string> | null;
};

/** Where the value for each publication comes from. */
export type BeehiivPublicationFieldValueSource = string;

/** How the value for a publication resolves. */
export type BeehiivPublicationFieldValueStatus = string;

export type BeehiivPublicationFieldValuesAssignResponse = {
	data?: BeehiivPublicationFieldValuesAssignResult | null;
};

export type BeehiivPublicationFieldValuesAssignResult = {
	/** The number of publications given a new value. Rows resubmitting the value a publication already holds are not counted. */
	assigned?: number | null;
	/** The number of publications whose own value was removed, leaving them to resolve to the field's default value again. */
	cleared?: number | null;
	/** The rows that were rejected. Empty when every row was written. */
	errors?: Array<BeehiivPublicationFieldValueAssignError> | null;
};

export type BeehiivPublicationFieldValuesListResponse = {
	/** An array of publication field values. */
	data?: Array<BeehiivPublicationFieldValue> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. Only present when using cursor-based pagination. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. This will be null if has_more is false. Only present when using cursor-based pagination. */
	next_cursor?: string | null;
	/** **Offset pagination only**: The page of results returned. Only present when using the deprecated `page` parameter. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** **Offset pagination only**: The total number of pages. Only present when using the deprecated `page` parameter. */
	total_pages?: number | null;
};

export type BeehiivPublicationFieldsListResponse = {
	/** An array of publication fields. */
	data?: Array<BeehiivPublicationField> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. Only present when using cursor-based pagination. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. This will be null if has_more is false. Only present when using cursor-based pagination. */
	next_cursor?: string | null;
	/** **Offset pagination only**: The page of results returned. Only present when using the deprecated `page` parameter. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** **Offset pagination only**: The total number of pages. Only present when using the deprecated `page` parameter. */
	total_pages?: number | null;
};

/** The prefixed ID of the publication. */
export type BeehiivPublicationId = string;

/** Optional list of stats for a publication. Retrievable by including an `expand` array in the publication request body. Add `"stats"` to the array to retrieve all, or add individual stats (prefaced with `stat_`) to only retrieve specific ones. Examples: { "expand": ["stats"] } { "expand":… */
export type BeehiivPublicationStats = {
	/** Total number of active free and premium subscriptions */
	active_subscriptions?: BeehiivActiveSubscriptionCount | null;
	/** Total number of active premium/paid subscriptions */
	active_premium_subscriptions?: BeehiivActivePremiumSubscriptionCount | null;
	/** Total number of active free subscriptions */
	active_free_subscriptions?: BeehiivActiveFreeSubscriptionCount | null;
	/** The publications historical average open rate */
	average_open_rate?: BeehiivAverageOpenRate | null;
	/** The publications historical average click through rate */
	average_click_rate?: BeehiivAverageClickRate | null;
	/** Total number of emails sent */
	total_sent?: BeehiivTotalEmailsSent | null;
	/** Total number of uniquely opened emails. Only counts the first open for each subscriber. */
	total_unique_opened?: BeehiivTotalUniqueOpens | null;
	/** The total number of links clicked from emails. */
	total_clicked?: BeehiivTotalClicks | null;
};

export type BeehiivPublicationTag = {
	/** The name of the tag, as it is passed in the `tags` of an update */
	name?: string | null;
};

export type BeehiivPublicationTagsListResponse = {
	/** An array of the tags a publication can be given. */
	data?: Array<BeehiivPublicationTag> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** Indicates whether there are more results available after the current page. */
	has_more?: boolean | null;
	/** The cursor token to use for fetching the next page of results. This will be null if has_more is false. */
	next_cursor?: string | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
};

export type BeehiivPublicationWithSettings = BeehiivPublication & {
	/** The description of the publication */
	description?: string | null;
	/** The copyright text shown in the email footer */
	copyright_text?: string | null;
	/** The time zone of the publication, as a time zone name such as `Eastern Time (US & Canada)` */
	time_zone?: string | null;
	/** Where subscribers are sent after confirming a double opt-in */
	opt_in_redirect_url?: string | null;
	/** Whether new subscribers must confirm their email address before they are subscribed */
	double_opt_in?: boolean | null;
	/** Whether beehiiv branding is hidden from the publication */
	private_branding?: boolean | null;
	/** Whether a subscriber is unsubscribed from the publication when they turn off all of its lists */
	unsubscribe_when_all_lists_off?: boolean | null;
	/** The category tags of the publication */
	tags?: Array<string> | null;
	/** The URL of the publication's logo */
	logo_url?: string | null;
	/** The verified reply-to address used for emails. Null when emails reply to the publication owner. */
	reply_to_address?: string | null;
	/** A reply-to address that is waiting to be verified. Null when nothing is waiting. */
	pending_reply_to_address?: string | null;
};

export type BeehiivPublicationsBySubscriptionEmailResponseItem = {
	/** The prefixed ID of the publication */
	publication_id?: BeehiivPublicationId | null;
	/** The name of the publication */
	publication_name?: string | null;
	/** The prefixed ID of the subscription matching the email address for this publication */
	subscription_id?: BeehiivSubscriptionId | null;
	/** The status of the subscription matching the email address for this publication */
	status?: BeehiivSubscriptionExpandedStatus | null;
	/** The full Publication object. Only present when `expand` includes `publication`. */
	publication?: BeehiivPublication | null;
	/** The Subscription object matching the email address for this publication. Only present when `expand` includes `subscription` or `subscription_custom_fields`. */
	subscription?: BeehiivSubscription | null;
};

export type BeehiivPublicationsDeleteResponse = {
	data?: BeehiivPublicationDeletion | null;
};

export type BeehiivPublicationsGetResponse = {
	data?: BeehiivPublication | null;
};

export type BeehiivPublicationsListResponse = {
	data?: Array<BeehiivPublication> | null;
	/** The limit placed on the results. If no limit was specified in the request,this defaults to 10. */
	limit?: number | null;
	/** The page number the results are from. If no page was specified in the request, this defaults to page 1. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** The total number of pages. */
	total_pages?: number | null;
};

export type BeehiivPublicationsUpdateResponse = {
	data?: BeehiivPublicationWithSettings | null;
};

export type BeehiivReferralProgramGetResponse = {
	/** A list of the milestones related to this publication's referral program. */
	data?: Array<BeehiivMilestone> | null;
	/** The limit placed on the results. If no limit was specified in the request,this defaults to 10. */
	limit?: number | null;
	/** The page number the results are from. If no page was specified in the request, this defaults to page 1. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** The total number of pages. */
	total_pages?: number | null;
};

export type BeehiivReusableBlock = {
	/** The prefixed ID of the reusable block. */
	id?: BeehiivReusableBlockId | null;
	/** Whether the block is a header, a footer, or content placed inside a post. */
	kind?: BeehiivReusableBlockKind | null;
	/** The name of the reusable block. */
	name?: string | null;
	/** The description of the reusable block. */
	description?: string | null;
	/** Whether the block is active or has been archived. An archived block stops appearing in templates, automation emails and unsent posts, and cannot be added to new ones. */
	status?: BeehiivReusableBlockStatus | null;
	/** When the block was created. Measured in seconds since the Unix epoch. */
	created?: number | null;
	/** When the block was last saved. Measured in seconds since the Unix epoch. Archiving or restoring a block does not change it. */
	updated?: number | null;
};

export type BeehiivReusableBlockDetail = BeehiivReusableBlock & {
	/** The URL of a header block's image, or `null` when it has none. Omitted for footer and body blocks. */
	header_image_url?: string | null;
};

/** The prefixed ID of the reusable block. */
export type BeehiivReusableBlockId = string;

export type BeehiivReusableBlockKind = string;

export type BeehiivReusableBlockShowResponse = {
	data?: BeehiivReusableBlockDetail | null;
};

export type BeehiivReusableBlockStatus = string;

export type BeehiivReusableBlocksListResponse = {
	/** An array of reusable blocks. */
	data?: Array<BeehiivReusableBlock> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. Only present when using cursor-based pagination. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. This will be null if has_more is false. Only present when using cursor-based pagination. */
	next_cursor?: string | null;
	/** **Offset pagination only**: The page of results returned. Only present when using the deprecated `page` parameter. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** **Offset pagination only**: The total number of pages. Only present when using the deprecated `page` parameter. */
	total_pages?: number | null;
};

/** The prefixed ID of the reward. */
export type BeehiivRewardId = string;

/** The segment object. To expand results, see the results endpoint. */
export type BeehiivSegment = {
	/** The prefixed ID of the segment. */
	id?: BeehiivSegmentId | null;
	/** The name of the segment. */
	name?: string | null;
	/** The type of segment.<br>`dynamic` - The segment is recalculated at set intervals.<br>`static` - The segment is calculated once at creation.<br>`manual` - The segment is not calculated at all. The results are created via CSV. */
	type?: BeehiivSegmentType | null;
	/** The time the Segment was last calculated. Measured in seconds since the Unix epoch */
	last_calculated?: number | null;
	/** The total number of subscriptions that belong in the segment from the last calculation. */
	total_results?: number | null;
	/** The status of the segment's most recent calculation.<br>`pending` - The segment has not been calculated yet.<br>`processing` - The calculation is in progress, and has not completed.<br>`completed` - The calculation was successful.<br>`failed` - Something went wrong during the calculation. */
	status?: BeehiivSegmentStatus | null;
	/** Dynamic segments are marked inactive if they haven't been used in a specific period of time. Inactive segments will not automatically be recalculated. */
	active?: boolean | null;
	/** Whether the stats for the most recent calculation are still being calculated. While this is true, `stats` holds the previous calculation's values, or zeroes on the first calculation. */
	metrics_pending?: boolean | null;
	stats?: BeehiivSegmentStats | null;
};

/** The prefixed ID of the segment. */
export type BeehiivSegmentId = string;

export type BeehiivSegmentMembersResponse = {
	data?: Array<BeehiivSubscription> | null;
	/** The limit placed on the results. If no limit was specified in the request,this defaults to 10. */
	limit?: number | null;
	/** The page number the results are from. If no page was specified in the request, this defaults to page 1. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** The total number of pages. */
	total_pages?: number | null;
};

export type BeehiivSegmentRecalculateResponse = {
	message?: string | null;
};

export type BeehiivSegmentShowResponse = {
	data?: BeehiivSegment | null;
};

export type BeehiivSegmentStats = {
	/** The average open rate of the subscribers in the segment. */
	open_rate?: number | null;
	/** The total number of emails sent to the subscribers in the segment. */
	total_sent?: number | null;
	/** The percentage of subscribers in this segment who are premium in any tier. */
	percentage_premium_subscribers?: number | null;
	/** The percentage of subscribers in this segment who have referred at least one other subscriber. */
	percentage_subscribers_with_referrals?: number | null;
	/** The total number of unique emails clicked by subscribers in the segment. */
	unique_emails_clicked?: number | null;
	/** The total number of emails delivered to subscribers in the segment. */
	total_delivered?: number | null;
	/** The total number of referrals from subscribers in the segment. */
	total_referrals?: number | null;
	/** The percentage of subscribers in this segment who have unsubscribed. */
	unsubscribed_rate?: number | null;
	/** The total number of subscribers in the segment. */
	total_subscribers?: number | null;
	/** The average clickthrough rate of the subscribers in the segment. */
	clickthrough_rate?: number | null;
	/** The total number of subscribers in the segment who are unsubscribed. */
	unsubscribed_count?: number | null;
	/** The total number of unique emails opened by subscribers in the segment. */
	unique_emails_opened?: number | null;
	/** The total number of premium subscribers in the segment. */
	premium_subscribers?: number | null;
	/** The average number of referrals per subscriber in the segment. */
	average_referrals_per_subscriber?: number | null;
};

/** The status of the segment's most recent calculation.<br>`pending` - The segment has not been calculated yet.<br>`processing` - The calculation is in progress, and has not completed.<br>`completed` - The calculation was successful.<br>`failed` - Something went wrong during the calculation. */
export type BeehiivSegmentStatus = string;

/** The type of segment.<br>`dynamic` - The segment is recalculated at set intervals.<br>`static` - The segment is calculated once at creation.<br>`manual` - The segment is not calculated at all. The results are created via CSV. */
export type BeehiivSegmentType = string;

export type BeehiivSegmentsGetResponse = {
	/** An array of subscription ids */
	data?: Array<string> | null;
	/** The limit placed on the results. If no limit was specified in the request,this defaults to 10. */
	limit?: number | null;
	/** The page number the results are from. If no page was specified in the request, this defaults to page 1. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** The total number of pages. */
	total_pages?: number | null;
};

export type BeehiivSegmentsListResponse = {
	/** An array of all segments. */
	data?: Array<BeehiivSegment> | null;
	/** The limit placed on the results. If no limit was specified in the request,this defaults to 10. */
	limit?: number | null;
	/** The page number the results are from. If no page was specified in the request, this defaults to page 1. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** The total number of pages. */
	total_pages?: number | null;
};

export type BeehiivSkippedStatusUpdate = {
	subscription_id?: string | null;
	stream?: string | null;
	reason?: string | null;
};

/** The subscription object */
export type BeehiivSubscription = {
	/** The prefixed subscription id */
	id?: BeehiivSubscriptionId | null;
	email?: string | null;
	/** The status of the subscription.<br>`validating` - The email address is being validated.<br>`invalid` - The email address is invalid.<br>`pending` - The email address is valid, but the subscription is pending double opt-in.<br>`active` - The email was valid and the subscription is… */
	status?: BeehiivSubscriptionExpandedStatus | null;
	/** The date the subscription was created. Measured in seconds since the Unix epoch */
	created?: number | null;
	/** The current tier of the subscription. */
	subscription_tier?: BeehiivSubscriptionExpandedSubscriptionTier | null;
	/** The current premium tiers of the subscription. Empty if the subscriber is not associated with any premium tiers. */
	subscription_premium_tier_names?: Array<string> | null;
	/** The acquisition source; where the subscriber came from */
	utm_source?: string | null;
	/** The acquisition medium; how the subscriber got to your publication */
	utm_medium?: string | null;
	/** The acquisition channel */
	utm_channel?: BeehiivSubscriptionExpandedUtmChannel | null;
	/** The acquisition campaign */
	utm_campaign?: string | null;
	/** The acquisition term; typically the keyword or search term */
	utm_term?: string | null;
	/** The acquisition content; typically used for A/B testing or ad variations */
	utm_content?: string | null;
	/** The website that the subscriber was referred from */
	referring_site?: string | null;
	/** The code associated to this subscriber to refer others. When a new subscription is created with this referral code, credit for the referral goes to this subscription. */
	referral_code?: string | null;
	subscription_premium_tiers?: BeehiivSubscriptionTierList | null;
	custom_fields?: BeehiivSubscriptionCustomFieldList | null;
	tags?: BeehiivSubscriptionTags | null;
	stats?: BeehiivSubscriptionStats | null;
	/** The prefixed IDs of the newsletter lists this subscription is actively subscribed to. Requires `expand[]=newsletter_lists`. */
	newsletter_list_ids?: Array<string> | null;
};

/** Optional list of custom fields for a subscription. Retrievable by including `expand: [custom_field]` in the request body. */
export type BeehiivSubscriptionCustomFieldList = Array<BeehiivCustomField>;

/** The status of the subscription.<br>`validating` - The email address is being validated.<br>`invalid` - The email address is invalid.<br>`pending` - The email address is valid, but the subscription is pending double opt-in.<br>`active` - The email was valid and the subscription is… */
export type BeehiivSubscriptionExpandedStatus = string;

/** The current tier of the subscription. */
export type BeehiivSubscriptionExpandedSubscriptionTier = string;

/** The acquisition channel */
export type BeehiivSubscriptionExpandedUtmChannel = string;

export type BeehiivSubscriptionExport = {
	/** The ID of the export object */
	id?: BeehiivExportId | null;
	/** Which column set the export uses */
	variant?: BeehiivSubscriptionExportVariant | null;
	/** The status of the export */
	status?: BeehiivSubscriptionExportStatus | null;
	/** The publication ID associated with this export */
	publication_id?: BeehiivPublicationId | null;
	/** The segment the export is scoped to. Absent when the export covers the whole publication. */
	segment_id?: BeehiivSegmentId | null;
	/** Set when the export status is `failed`. A fixed message, the underlying error is not exposed. Empty string otherwise. */
	failure_reason?: string | null;
	/** A signed, time-limited link to the CSV. Null until the export status is `completed`. Minted fresh on each read, so a client polling later still receives a working link. */
	download_url?: string | null;
	/** The timestamp of the export's completion. Null until the export status is `completed`. */
	completed?: number | null;
	/** The timestamp of the export's creation */
	created?: number | null;
	/** The timestamp of the export's update */
	updated?: number | null;
};

/** The status of the export */
export type BeehiivSubscriptionExportStatus = string;

/** Which column set the export uses. `full` matches the standard subscriber export (send stats, tiers, custom fields, newsletter lists); `basic` is the quicker email/status/tier export. */
export type BeehiivSubscriptionExportVariant = string;

export type BeehiivSubscriptionExportsCreateResponse = {
	data?: BeehiivSubscriptionExport | null;
	/** True when an export of this variant and scope was already running and has been returned unchanged instead of a new one being started. This is what makes the endpoint safe to call on a schedule. */
	reused?: boolean | null;
};

export type BeehiivSubscriptionExportsGetResponse = {
	data?: BeehiivSubscriptionExport | null;
};

export type BeehiivSubscriptionExportsListResponse = {
	/** An array of Subscription Export objects */
	data?: Array<BeehiivSubscriptionExport> | null;
	/** The number of results returned in this page. */
	limit?: number | null;
	/** **Offset pagination only**: The page number the results are from. Only present when using deprecated offset-based pagination. */
	page?: number | null;
	/** **Offset pagination only**: The total number of pages. Only present when using deprecated offset-based pagination. */
	total_pages?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. Only present when using cursor-based pagination. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. This will be null if has_more is false. Only present when using cursor-based pagination. */
	next_cursor?: string | null;
	/** **Mixed pagination**: The total number of results from all pages. For offset-based pagination, this is always included. */
	total_results?: number | null;
};

/** The prefixed ID of the subscription. */
export type BeehiivSubscriptionId = string;

/** The response containing subscription data */
export type BeehiivSubscriptionResponse = {
	data?: BeehiivSubscription | null;
	/** Present when custom field data in the request could not be applied (an unknown or missing field name). The subscription is still created or updated; any unresolvable custom field values are dropped rather than the whole request failing. */
	warnings?: Array<BeehiivErrorDetail> | null;
};

/** Optional list of stats for a subscription. Retrievable by including `expand: [stats]` in the request body. */
export type BeehiivSubscriptionStats = {
	/** The total number of emails that have been sent to this subscriber */
	emails_received?: number | null;
	/** The percentage of emails that the subscriber has opened */
	open_rate?: number | null;
	/** The percentage of emails that the subscriber has clicked a link in */
	click_through_rate?: number | null;
};

/** Optional list of tags for a subscription. Retrievable by including `expand: [tags]` in the request body. Max limit of 100 unique tags per publication. */
export type BeehiivSubscriptionTags = Array<string>;

export type BeehiivSubscriptionTagsCreateResponse = {
	data?: BeehiivSubscription | null;
};

export type BeehiivSubscriptionTierInfo = {
	id?: BeehiivTierId | null;
	name?: string | null;
	/** Returns whether or not the tier has any active prices. */
	status?: BeehiivSubscriptionTierInfoStatus | null;
};

/** Returns whether or not the tier has any active prices. */
export type BeehiivSubscriptionTierInfoStatus = string;

/** Optional list of tiers for a subscription. Retrievable by including `expand: [subscription_premium_tiers]` in the request body. */
export type BeehiivSubscriptionTierList = Array<BeehiivSubscriptionTierInfo>;

export type BeehiivSubscriptionsListResponse = {
	data?: Array<BeehiivSubscription> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** **Offset pagination only**: The page number the results are from. Only present when using deprecated offset-based pagination. */
	page?: number | null;
	/** **Offset pagination only**: The total number of pages. Only present when using deprecated offset-based pagination. */
	total_pages?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. Only present when using cursor-based pagination. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. This will be null if has_more is false. Only present when using cursor-based pagination. */
	next_cursor?: string | null;
	/** **Mixed pagination**: The total number of results from all pages. For offset-based pagination, this is always included. */
	total_results?: number | null;
};

export type BeehiivSubscriptionsPatchResponse = {
	data?: BeehiivSubscriptionsPatchResponseData | null;
};

export type BeehiivSubscriptionsPatchResponseData = {
	/** The ID of the Subscription Update object responsible for handling the update job */
	subscription_update_id?: string | null;
};

/** The subscription tier object. */
export type BeehiivTier = {
	id?: BeehiivTierId | null;
	name?: string | null;
	/** Returns whether or not the tier has any active prices. */
	status?: BeehiivTierStatus | null;
	description?: string | null;
	stats?: BeehiivTierStats | null;
	/** Optional list of prices for a tier. Retrievable by including `expand: [prices]` in the tier request body. */
	prices?: Array<BeehiivTierPrice> | null;
};

/** The prefixed ID of the tier. */
export type BeehiivTierId = string;

/** Price belonging to a Tier */
export type BeehiivTierPrice = {
	id?: BeehiivPriceId | null;
	currency?: BeehiivTierPriceCurrency | null;
	amount_cents?: number | null;
	enabled?: boolean | null;
	interval?: BeehiivTierPriceInterval | null;
	denominator?: string | null;
	/** When using the external Stripe checkout, this text will be displayed on the button */
	cta?: string | null;
	features?: Array<string> | null;
};

export type BeehiivTierPriceCurrency = string;

export type BeehiivTierPriceInterval = string;

export type BeehiivTierResponse = {
	data?: BeehiivTier | null;
};

/** Optional list of stats for a tier. Retrievable by including `expand: [stats]` in the tier request body. */
export type BeehiivTierStats = {
	/** Total number of active subscriptions belonging to this tier. */
	active_subscriptions?: number | null;
};

/** Returns whether or not the tier has any active prices. */
export type BeehiivTierStatus = string;

/** The total number of links clicked from emails. */
export type BeehiivTotalClicks = number | boolean;

/** Total number of emails sent */
export type BeehiivTotalEmailsSent = number | boolean;

/** Total number of uniquely opened emails. Only counts the first open for each subscriber. */
export type BeehiivTotalUniqueOpens = number | boolean;

/** Response containing information about the authenticated user. */
export type BeehiivUserIdentifyResponse = {
	/** The first name of the user. */
	first_name?: string | null;
	/** The last name of the user. */
	last_name?: string | null;
	/** The email address of the user. */
	email?: string | null;
	/** URL to the user's profile picture. */
	profile_picture?: string | null;
};

export type BeehiivWebhook = {
	/** The prefixed ID for the webhook. */
	id?: BeehiivEndpointId | null;
	/** The webhook URL to send events to. */
	url?: string | null;
	/** The date the webhook was created. Measured in seconds since the Unix epoch. */
	created?: number | null;
	/** The date the webhook was last updated. Measured in seconds since the Unix epoch. */
	updated?: number | null;
	/** The types of events the webhook will receive. */
	event_types?: Array<BeehiivWebhookEventType> | null;
	/** The user-defined description for the webhook. */
	description?: string | null;
};

export type BeehiivWebhookEventType = string;

export type BeehiivWebhookResponse = {
	data?: BeehiivWebhook | null;
};

/** The prefixed ID of the workspace. */
export type BeehiivWorkspaceId = string;

export type BeehiivWorkspaceIdentifyResponse = {
	data?: BeehiivWorkspaceIdentity | null;
};

export type BeehiivWorkspaceIdentity = {
	/** The prefixed ID of the workspace. */
	id?: BeehiivWorkspaceId | null;
	/** The name of the workspace. */
	name?: string | null;
	/** The email of the owner of the workspace. */
	owner_email?: string | null;
};

/** A map of OAuth resources to the permission actions granted for each. Keys are resource names (e.g. `posts`, `segments`) and values are arrays of granted actions (`read` and/or `write`). API keys receive all granular OAuth scopes. OAuth tokens receive only the scopes they were authorized for.… */
export type BeehiivWorkspacePermissions = Record<
	string,
	Array<BeehiivPermissionAction>
>;

export type BeehiivWorkspacePermissionsResponse = {
	data?: BeehiivWorkspacePermissions | null;
};

export type BeehiivWorkspacePostTemplateDetail = {
	/** The prefixed ID of the post template. */
	id?: BeehiivPostTemplateId | null;
	/** The name of the post template. */
	name?: string | null;
	/** The description of the post template. */
	description?: string | null;
	/** When the post template was created. Measured in seconds since the Unix epoch. */
	created?: number | null;
	/** When the post template was last updated. Measured in seconds since the Unix epoch. */
	updated?: number | null;
	/** The social share style posts built from this template start with. Omitted when the template does not set one. */
	social_share?: BeehiivPostSocialShare | null;
	/** The email capture type posts built from this template start with. Omitted when the template does not set one. */
	email_capture_type_override?: BeehiivPostEmailCaptureTypeOverride | null;
	/** Custom email headers posts built from this template start with. */
	headers?: Record<string, string | null> | null;
	/** The custom CSS added to the email `<head>` of posts built from this template. `null` when there is none. */
	header_custom_css?: string | null;
	/** The prefixed ID of the reusable header block posts built from this template start with. `null` when there is none. */
	reusable_header_block_id?: string | null;
	/** The prefixed ID of the reusable footer block posts built from this template start with. `null` when there is none. */
	reusable_footer_block_id?: string | null;
	/** The utm_source appended to links in posts built from this template. */
	utm_source?: string | null;
	/** The utm_medium appended to links in posts built from this template. */
	utm_medium?: string | null;
	/** The utm_campaign appended to links in posts built from this template. */
	utm_campaign?: string | null;
	/** Whether UTM parameters are appended to links in posts built from this template. */
	utm_params_enabled?: boolean | null;
	/** The email settings posts built from this template start with. */
	email_settings?: BeehiivWorkspacePostTemplateEmailSettings | null;
	/** The web settings posts built from this template start with. */
	web_settings?: BeehiivWorkspacePostTemplateWebSettings | null;
};

export type BeehiivWorkspacePostTemplateEmailSettings = {
	/** Whether the title is displayed in the email. */
	display_title_in_email?: boolean | null;
	/** Whether the byline is displayed in the email. */
	display_byline_in_email?: boolean | null;
	/** Whether the subtitle is displayed in the email. */
	display_subtitle_in_email?: boolean | null;
	/** Whether the engagement buttons are displayed in the email header. */
	email_header_engagement_buttons?: boolean | null;
	/** Whether the social share links are displayed in the email header. */
	email_header_social_share?: boolean | null;
	/** The preview text of the email. */
	email_preview_text?: string | null;
	/** The subject line of the email. */
	email_subject_line?: string | null;
	/** The sender name preset, expressed as a composition key: either a single token, or `<token>|<connector>|<token>`. Tokens are `brand`, `list`, `authors_first` and `authors_full`; connectors are `from`, `with`, `by`, `at`, `comma`, `colon` and `space`. Resolved against the publication a post is… */
	sender_name?: string | null;
};

export type BeehiivWorkspacePostTemplateShowResponse = {
	data?: BeehiivWorkspacePostTemplateDetail | null;
};

export type BeehiivWorkspacePostTemplateWebSettings = {
	/** The headline posts built from this template start with. */
	title?: string | null;
	/** The subtitle posts built from this template start with. */
	subtitle?: string | null;
	/** Whether the title is displayed on the web. */
	display_title_on_web?: boolean | null;
	/** Whether the subtitle is displayed on the web. */
	display_subtitle_on_web?: boolean | null;
	/** Whether the thumbnail is displayed on the web. */
	display_thumbnail_on_web?: boolean | null;
};

export type BeehiivWorkspacePostTemplatesListResponse = {
	/** An array of workspace post templates. */
	data?: Array<BeehiivPostTemplate> | null;
	/** The limit placed on the results. If no limit was specified in the request, this defaults to 10. */
	limit?: number | null;
	/** **Cursor pagination only**: Indicates whether there are more results available after the current page. Only present when using cursor-based pagination. */
	has_more?: boolean | null;
	/** **Cursor pagination only**: The cursor token to use for fetching the next page of results. This will be null if has_more is false. Only present when using cursor-based pagination. */
	next_cursor?: string | null;
	/** **Offset pagination only**: The page of results returned. Only present when using the deprecated `page` parameter. */
	page?: number | null;
	/** The total number of results from all pages. */
	total_results?: number | null;
	/** **Offset pagination only**: The total number of pages. Only present when using the deprecated `page` parameter. */
	total_pages?: number | null;
};

export type BeehiivOperationInputs = {
	'adNetworkOffers.accept': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The ID of the ad offer to accept. */
		offer_id: string;
		/** The ID of the advertisement creative to use. */
		advertisement_id: string;
		/** The ID of the post where the advertisement should be inserted. */
		post_id: string;
		/** Plain text displayed before the advertisement. Maximum 200 characters and cannot contain URLs. Available only when custom ad introductions are enabled for the publication. */
		custom_intro?: string | null;
	};
	'adNetworkOffers.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
	};
	'adNetworkOffers.listAdvertisements': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The ID of the ad offer. */
		offerId: string;
	};
	'adNetworkReports.getAccountSummary': {
		/** Include reports for advertisements sent on or after this date in `YYYY-MM-DD` format. */
		start_date?: string | null;
		/** Include reports for advertisements sent on or before this date in `YYYY-MM-DD` format. */
		end_date?: string | null;
	};
	'adNetworkReports.getSummary': {
		/** The prefixed ID of the publication object. */
		publicationId: BeehiivPublicationIdInput;
		/** Include reports for advertisements sent on or after this date in `YYYY-MM-DD` format. */
		start_date?: string | null;
		/** Include reports for advertisements sent on or before this date in `YYYY-MM-DD` format. */
		end_date?: string | null;
	};
	'adNetworkReports.list': {
		/** The prefixed ID of the publication object. */
		publicationId: BeehiivPublicationIdInput;
		/** A limit between 1 and 100. Defaults to 10. */
		limit?: number | null;
		/** The page of reports to return. Defaults to 1. */
		page?: number | null;
		/** Include reports for advertisements sent on or after this date in `YYYY-MM-DD` format. */
		start_date?: string | null;
		/** Include reports for advertisements sent on or before this date in `YYYY-MM-DD` format. */
		end_date?: string | null;
	};
	'advertisementOpportunities.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
	};
	'authors.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The author identifier. This accepts a prefixed author ID, full name, or first name. */
		authorId: string;
	};
	'authors.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Pagination returns the results in pages. Each page contains the number of results specified by the `limit` (default: 10).<br>If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
		/** Optionally filter authors by full name or first name (case-insensitive). */
		name?: string | null;
	};
	'automationJourneys.enroll': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the automation object */
		automationId: BeehiivAutomationIdInput;
		/** The email address associated with the subscription. */
		email?: string | null;
		subscription_id?: BeehiivSubscriptionIdInput | null;
		/** Override the publication's default double opt-in settings for this subscription. Possible values are: - "on" — The subscriber will receive a double opt-in confirmation email and will need to confirm their subscription prior to being marked as active. - "off" — The subscriber will be marked as… */
		double_opt_override?: BeehiivDoubleOptOverrideInput | null;
	};
	'automationJourneys.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the automation object */
		automationId: BeehiivAutomationIdInput;
		/** The prefixed automation journey id */
		automationJourneyId: BeehiivAutomationJourneyIdInput;
	};
	'automationJourneys.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the automation object */
		automationId: BeehiivAutomationIdInput;
		/** Optionally filter the results by the automation journey's status. */
		status?: BeehiivAutomationJourneysGetRequestStatusInput | null;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** **Cursor-based pagination (recommended)**: Use this opaque cursor token to fetch the next page of results. Obtain it from the `next_cursor` field of a previous response. */
		cursor?: string | null;
		/** **Deprecated**: Use `cursor` instead. Pagination returns the results in pages. Limited to 100 pages maximum. */
		page?: number | null;
	};
	'automations.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the automation object */
		automationId: BeehiivAutomationIdInput;
		/** Optional list of expandable objects. */
		'expand[]'?: Array<BeehiivAutomationsGetRequestExpandItemInput | null>;
	};
	'automations.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** Optional list of expandable objects. */
		'expand[]'?: Array<BeehiivAutomationsListRequestExpandItemInput | null>;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Pagination returns the results in pages. Each page contains the number of results specified by the `limit` (default: 10).<br>If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
	};
	'automations.listEmails': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the automation object */
		automationId: BeehiivAutomationIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** **Cursor-based pagination (recommended)**: Use this opaque cursor token to fetch the next page of results. Obtain it from the `next_cursor` field of a previous response. */
		cursor?: string | null;
		/** **Deprecated**: Use `cursor` instead. Pagination returns the results in pages. Limited to 100 pages maximum. */
		page?: number | null;
	};
	'bulkSubscriptionUpdates.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The ID of the Subscription Update object */
		id: string;
	};
	'bulkSubscriptionUpdates.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
	};
	'bulkSubscriptionUpdates.updateMany': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** An array of objects representing the subscriptions to be updated (max 1000). */
		subscriptions?: Array<BeehiivSubscriptionsPatchRequestSubscriptionsItemInput> | null;
	};
	'bulkSubscriptionUpdates.updateStatus': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** An array of subscription IDs to be updated */
		subscription_ids: Array<string>;
		/** The new status to set for the subscriptions */
		new_status: string;
	};
	'bulkSubscriptions.create': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		subscriptions: Array<BeehiivSubscriptionRequestInput>;
	};
	'complimentaryAccess.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the complimentary access object */
		complimentaryAccessId: BeehiivComplimentaryAccessIdInput;
		/** Optional list of expandable objects.<br>`tier` - Returns the full tier object associated with this complimentary access. */
		'expand[]'?: Array<string | null>;
	};
	'complimentaryAccess.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** Optional list of expandable objects.<br>`tier` - Returns the full tier object associated with this complimentary access.<br>`stats` - Returns granted subscription counts. */
		'expand[]'?: Array<string | null>;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Use this opaque cursor token to fetch the next page of results. Obtain the value from `next_cursor` in a previous response. */
		cursor?: string | null;
	};
	'conditionSets.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The UUID of the condition set object */
		conditionSetId: string;
		/** Optionally expand the response to include additional data.<br> `stats` - Calculates and returns the active subscriber count for this condition set synchronously. */
		'expand[]'?: Array<BeehiivConditionSetShowExpandItemsInput> | null;
	};
	'conditionSets.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** **Cursor-based pagination (recommended)**: Use this opaque cursor token to fetch the next page of results. When provided, pagination will use cursor-based method which is more efficient and consistent than offset-based pagination. */
		cursor?: string | null;
		/** **Offset-based pagination (deprecated)**: Page number for offset-based pagination. Please migrate to cursor-based pagination using the `cursor` parameter. If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
		/** Filter condition sets by purpose. When not specified, all active condition sets are returned. */
		purpose?: BeehiivConditionSetPurposeInput | null;
	};
	'contentTags.create': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The name of the content tag as shown on the website. */
		display: BeehiivContentTagNameInput;
		/** The URL slug of the content tag's page. Generated from the name if not provided. */
		slug?: BeehiivContentTagSlugInput | null;
		/** A description of the content tag. */
		description?: string | null;
	};
	'contentTags.delete': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the content tag object */
		contentTagId: BeehiivContentTagIdInput;
	};
	'contentTags.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** The opaque cursor token from `next_cursor`, used to fetch the next page of results. */
		cursor?: string | null;
	};
	'contentTags.update': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the content tag object */
		contentTagId: BeehiivContentTagIdInput;
		/** The name of the content tag as shown on the website. */
		display?: BeehiivContentTagNameInput | null;
		/** The URL slug of the content tag's page. */
		slug?: BeehiivContentTagSlugInput | null;
		/** A description of the content tag. */
		description?: string | null;
	};
	'customFields.create': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		kind: BeehiivCustomFieldTypeInput;
		display: string;
	};
	'customFields.delete': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The ID of the Custom Fields object */
		id: string;
	};
	'customFields.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The ID of the Custom Fields object */
		id: string;
	};
	'customFields.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
	};
	'customFields.update': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The ID of the Custom Fields object */
		id: string;
		display?: string | null;
	};
	'dataDeletion.create': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The email address of the subscriber to delete. */
		email: string;
	};
	'dataDeletion.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The ID of the data deletion request */
		id: string;
	};
	'dataDeletion.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
	};
	'engagements.list': {
		publicationId: BeehiivPublicationIdInput;
		/** The starting date for the engagement metrics in `YYYY-MM-DD` format. Defaults to 1 day ago if not provided. */
		start_date?: string | null;
		/** The number of days to return engagement metrics for, starting from `start_date`. Must be between 1 and 31. Defaults to `1` if not provided. */
		number_of_days?: BeehiivNumberOfDaysInput | null;
		/** The granularity at which to report the engagement metrics. Defaults to `day` if not provided. */
		granularity?: BeehiivPublicationEngagementGranularityInput | null;
		/** Filter engagement metrics by email type. If omitted, all email engagement is included.<br> `post`: Only post emails.<br> `message`: Only automated and system-generated emails. */
		email_type?: BeehiivPublicationEngagementEmailTypeInput | null;
		/** The direction that the results are sorted in. Defaults to `asc`.<br> `asc`: Oldest to newest<br> `desc`: Newest to oldest */
		direction?: BeehiivRequestDirectionInput | null;
	};
	'exports.createSubscriptionExport': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** Which column set the export uses */
		variant: BeehiivSubscriptionExportVariantInput;
		/** Optional prefixed ID of a segment to scope the export to. When omitted the export covers the whole publication. A segment that does not exist, or belongs to another publication, answers 404. */
		segment_id?: BeehiivSegmentIdInput | null;
	};
	'exports.getSubscriptionExport': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the Subscription Export object */
		id: BeehiivExportIdInput;
	};
	'exports.listSubscriptionExports': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** **Cursor-based pagination (recommended)**: Use this opaque cursor token to fetch the next page of results. When provided, pagination will use cursor-based method which is more efficient and consistent than offset-based pagination. See the [Pagination Guide](/welcome/pagination) for more details. */
		cursor?: string | null;
		/** **Offset-based pagination (deprecated)**: Page number for offset-based pagination. This method is deprecated and limited to 100 pages maximum. Please migrate to cursor-based pagination using the `cursor` parameter. If not specified, results 1-10 from page 1 will be returned. See the [Pagination… */
		page?: number | null;
	};
	'newsletterListSubscriptions.create': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the newsletter list object */
		newsletterListId: BeehiivNewsletterListIdInput;
		/** The prefixed ID of the subscription to subscribe. Either subscription_id or email must be provided. */
		subscription_id?: BeehiivSubscriptionIdInput | null;
		/** The email address of the subscription to subscribe. Either subscription_id or email must be provided. */
		email?: string | null;
	};
	'newsletterListSubscriptions.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the newsletter list object */
		newsletterListId: BeehiivNewsletterListIdInput;
		/** The prefixed ID of the newsletter list subscription object */
		newsletterListSubscriptionId: BeehiivNewsletterListSubscriptionIdInput;
	};
	'newsletterListSubscriptions.getImport': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the newsletter list object */
		newsletterListId: BeehiivNewsletterListIdInput;
	};
	'newsletterListSubscriptions.importMany': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the newsletter list object */
		newsletterListId: BeehiivNewsletterListIdInput;
		/** The ID of a boolean custom field. Only subscribers with this field set to `true` are added. Cannot be combined with `tag`. */
		custom_field_id?: string | null;
		/** The name of a subscriber tag. Only subscribers with this tag are added. Cannot be combined with `custom_field_id`. */
		tag?: string | null;
	};
	'newsletterListSubscriptions.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the newsletter list object */
		newsletterListId: BeehiivNewsletterListIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** **Cursor-based pagination (recommended)**: Use this opaque cursor token to fetch the next page of results. When provided, pagination will use cursor-based method which is more efficient and consistent than offset-based pagination. */
		cursor?: string | null;
		/** **Offset-based pagination (deprecated)**: Page number for offset-based pagination. Please migrate to cursor-based pagination using the `cursor` parameter. If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
		/** The direction that the results are sorted in. Defaults to asc<br> `asc` - Ascending, sorts from smallest to largest.<br> `desc` - Descending, sorts from largest to smallest. */
		direction?: BeehiivRequestDirectionInput | null;
	};
	'newsletterListSubscriptions.update': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the newsletter list object */
		newsletterListId: BeehiivNewsletterListIdInput;
		/** The prefixed ID of the newsletter list subscription object */
		newsletterListSubscriptionId: BeehiivNewsletterListSubscriptionIdInput;
		/** Set to true to unsubscribe the subscription from this newsletter list. */
		unsubscribe?: boolean | null;
	};
	'newsletterListSubscriptions.updateBySubscriptionId': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the newsletter list object */
		newsletterListId: BeehiivNewsletterListIdInput;
		/** The prefixed ID of the subscription */
		subscriptionId: BeehiivSubscriptionIdInput;
		/** Set to true to unsubscribe the subscription from this newsletter list. */
		unsubscribe?: boolean | null;
	};
	'newsletterLists.create': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The name of the newsletter list. */
		name: string;
		/** A description of the newsletter list. */
		description?: string | null;
		/** A unique slug for the newsletter list. Auto-generated from the name if not provided. */
		slug?: string | null;
		/** Whether new subscribers are automatically subscribed to this list. */
		auto_subscribe?: boolean | null;
		/** Whether the list appears on the subscriber Manage Preferences page, where subscribers can opt in to or out of it. Defaults to `false`. */
		show_in_preference_center?: boolean | null;
		/** The sending identity for posts sent to this list. Any field omitted is inherited from the publication. */
		email_settings?: BeehiivNewsletterListEmailSettingsInput | null;
		/** Custom email headers for posts sent to this list. Merges with publication headers at send time, with this list's values winning on a key collision. Set a value to `null` to suppress a header inherited from the publication. System-managed headers (e.g. List-Unsubscribe, X-SMTPAPI) cannot be… */
		headers?: Record<string, string | null> | null;
		/** The utm_source appended to links in posts sent to this list. */
		utm_source?: string | null;
		/** The utm_medium appended to links in posts sent to this list. */
		utm_medium?: string | null;
		/** The utm_campaign appended to links in posts sent to this list. */
		utm_campaign?: string | null;
		/** Whether UTM parameters are appended to links in posts sent to this list. Omit to inherit from the publication. */
		utm_params_enabled?: boolean | null;
		/** The prefixed IDs of the paid tiers that gate this list. Only subscribers on one of these tiers can see and join the list from the Manage Preferences page. Each tier must belong to the publication. Tier gating is in beta and this field is ignored until it has been enabled for the publication. */
		tier_ids?: Array<BeehiivTierIdInput> | null;
	};
	'newsletterLists.delete': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the newsletter list object */
		newsletterListId: BeehiivNewsletterListIdInput;
	};
	'newsletterLists.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the newsletter list object */
		newsletterListId: BeehiivNewsletterListIdInput;
	};
	'newsletterLists.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Pagination returns the results in pages. Each page contains the number of results specified by the `limit` (default: 10).<br>If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
		/** The direction that the results are sorted in. Defaults to asc<br> `asc` - Ascending, sorts from smallest to largest.<br> `desc` - Descending, sorts from largest to smallest. */
		direction?: BeehiivRequestDirectionInput | null;
	};
	'newsletterLists.update': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the newsletter list object */
		newsletterListId: BeehiivNewsletterListIdInput;
		/** The name of the newsletter list. */
		name?: string | null;
		/** A description of the newsletter list. */
		description?: string | null;
		/** A unique slug for the newsletter list. */
		slug?: string | null;
		/** Whether new subscribers are automatically subscribed to this list. */
		auto_subscribe?: boolean | null;
		/** Whether the list appears on the subscriber Manage Preferences page, where subscribers can opt in to or out of it. Archived lists cannot be shown; archiving a list hides it. */
		show_in_preference_center?: boolean | null;
		/** The status of the newsletter list. Valid values are `active` and `archived`. Setting `draft` is not permitted. */
		status?: BeehiivNewsletterListWritableStatusInput | null;
		/** The sending identity for posts sent to this list. Only the provided fields within this object will be updated. */
		email_settings?: BeehiivNewsletterListEmailSettingsInput | null;
		/** Custom email headers for posts sent to this list. When provided, this replaces all existing headers on the list. Merges with publication headers at send time, with this list's values winning on a key collision. Set a value to `null` to suppress a header inherited from the publication.… */
		headers?: Record<string, string | null> | null;
		/** The utm_source appended to links in posts sent to this list. */
		utm_source?: string | null;
		/** The utm_medium appended to links in posts sent to this list. */
		utm_medium?: string | null;
		/** The utm_campaign appended to links in posts sent to this list. */
		utm_campaign?: string | null;
		/** Whether UTM parameters are appended to links in posts sent to this list. When left unset on the list, falls back to the publication. */
		utm_params_enabled?: boolean | null;
		/** The prefixed IDs of the paid tiers that gate this list. When provided, this replaces the list's gating tiers. Pass an empty array to open the list to everyone, and omit it or pass null to leave the tiers unchanged. Each tier must belong to the publication. Tier gating is in beta and this field… */
		tier_ids?: Array<BeehiivTierIdInput> | null;
	};
	'oauthUsers.identify': Record<string, never>;
	'paidRecommendationsApplications.accept': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the application object */
		applicationId: BeehiivPaidRecommendationsAgreementIdInput;
	};
	'paidRecommendationsApplications.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the application object */
		applicationId: BeehiivPaidRecommendationsAgreementIdInput;
	};
	'paidRecommendationsApplications.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** Only return applications with this status. */
		status?: BeehiivPaidRecommendationApplicationStatusInput | null;
		/** Only return applications on this offer. */
		offer_id?: BeehiivPaidRecommendationsOfferIdInput | null;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Use the opaque cursor token from `next_cursor` to fetch the next page of results. */
		cursor?: string | null;
		/** The field that the results are sorted by. Defaults to created.<br> `created` - The time the application was submitted.<br> `updated` - The time the record was last updated. */
		order_by?: BeehiivPaidRecommendationAgreementOrderByInput | null;
		/** The direction that the results are sorted in. Defaults to asc.<br> `asc` - Ascending, sorts from smallest to largest.<br> `desc` - Descending, sorts from largest to smallest. */
		direction?: BeehiivRequestDirectionInput | null;
	};
	'paidRecommendationsApplications.reject': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the application object */
		applicationId: BeehiivPaidRecommendationsAgreementIdInput;
		/** Why you rejected the application. The applicant sees this reason. */
		rejected_reason?: string | null;
	};
	'paidRecommendationsAutoAcceptSettings.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
	};
	'paidRecommendationsAutoAcceptSettings.update': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** Whether applications are accepted automatically. Defaults to `false` on the first save. */
		enabled?: boolean | null;
		/** The minimum audience size an applying publication needs, from 0 to 100. Defaults to 50 on the first save. */
		quality_value?: number | null;
		/** Conditions an application must meet. Replaces every existing condition. Defaults to none on the first save. */
		conditions?: Array<BeehiivPaidRecommendationsAutoAcceptConditionInput> | null;
	};
	'paidRecommendationsInvites.create': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the live offer to invite the publication to. */
		offer_id: BeehiivPaidRecommendationsOfferIdInput;
		/** The prefixed ID of the publication to invite. */
		invited_publication_id: BeehiivPublicationIdInput;
		/** A note sent to the invited publication with the invite, up to 5,000 characters. */
		invite_reason?: string | null;
	};
	'paidRecommendationsInvites.delete': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the invite object */
		inviteId: BeehiivPaidRecommendationsInviteIdInput;
	};
	'paidRecommendationsInvites.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Use this opaque cursor token to fetch the next page of results. Obtain the value from `next_cursor` in a previous response. */
		cursor?: string | null;
	};
	'paidRecommendationsOffers.archive': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the offer object */
		offerId: BeehiivPaidRecommendationsOfferIdInput;
	};
	'paidRecommendationsOffers.create': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The name of the offer. */
		name: string;
		/** The description shown to publications that might recommend you. */
		description?: string | null;
		/** The amount in cents paid for each verified subscriber. The minimum is 50. */
		cost_per_subscriber_cents: number;
		/** The most the offer can spend in cents. */
		budget_cents?: number | null;
		/** ISO 3166-1 alpha-2 country codes of the subscribers the offer pays for. Leave empty for every country. */
		eligible_countries?: Array<string> | null;
		/** How subscribers are verified before the offer pays for them. Defaults to `standard`. */
		verification_mode?: BeehiivPaidRecommendationsOfferVerificationModeInput | null;
		/** The status to create the offer in. Defaults to `draft`. */
		status?: BeehiivPaidRecommendationsOfferCreateStatusInput | null;
	};
	'paidRecommendationsOffers.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the offer object */
		offerId: BeehiivPaidRecommendationsOfferIdInput;
	};
	'paidRecommendationsOffers.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** Only return offers with this status. */
		status?: BeehiivPaidRecommendationsOfferStatusInput | null;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Use this opaque cursor token to fetch the next page of results. Obtain the value from `next_cursor` in a previous response. */
		cursor?: string | null;
	};
	'paidRecommendationsOffers.pause': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the offer object */
		offerId: BeehiivPaidRecommendationsOfferIdInput;
	};
	'paidRecommendationsOffers.resume': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the offer object */
		offerId: BeehiivPaidRecommendationsOfferIdInput;
	};
	'paidRecommendationsOffers.update': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the offer object */
		offerId: BeehiivPaidRecommendationsOfferIdInput;
		/** The name of the offer. */
		name?: string | null;
		/** The description shown to publications that might recommend you. */
		description?: string | null;
		/** The amount in cents paid for each verified subscriber. Only a draft offer can change it. */
		cost_per_subscriber_cents?: number | null;
		/** The most the offer can spend in cents. */
		budget_cents?: number | null;
		/** ISO 3166-1 alpha-2 country codes of the subscribers the offer pays for. Send an empty list for every country. */
		eligible_countries?: Array<string> | null;
		/** How subscribers are verified before the offer pays for them. */
		verification_mode?: BeehiivPaidRecommendationsOfferVerificationModeInput | null;
	};
	'paidRecommendationsPartnerships.end': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the partnership object */
		partnershipId: BeehiivPaidRecommendationsAgreementIdInput;
	};
	'paidRecommendationsPartnerships.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the partnership object */
		partnershipId: BeehiivPaidRecommendationsAgreementIdInput;
	};
	'paidRecommendationsPartnerships.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** Only return partnerships with this status. */
		status?: BeehiivPaidRecommendationPartnershipStatusInput | null;
		/** Only return partnerships on this offer. */
		offer_id?: BeehiivPaidRecommendationsOfferIdInput | null;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Use the opaque cursor token from `next_cursor` to fetch the next page of results. */
		cursor?: string | null;
		/** The field that the results are sorted by. Defaults to created.<br> `created` - The time the application was submitted.<br> `updated` - The time the record was last updated. */
		order_by?: BeehiivPaidRecommendationAgreementOrderByInput | null;
		/** The direction that the results are sorted in. Defaults to asc.<br> `asc` - Ascending, sorts from smallest to largest.<br> `desc` - Descending, sorts from largest to smallest. */
		direction?: BeehiivRequestDirectionInput | null;
	};
	'paidRecommendationsPartnerships.pause': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the partnership object */
		partnershipId: BeehiivPaidRecommendationsAgreementIdInput;
	};
	'paidRecommendationsPartnerships.resume': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the partnership object */
		partnershipId: BeehiivPaidRecommendationsAgreementIdInput;
	};
	'paidRecommendationsReports.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the partnership object */
		partnershipId: BeehiivPaidRecommendationsAgreementIdInput;
		/** The first day of the range in `YYYY-MM-DD` format. */
		start_date: string;
		/** The last day of the range in `YYYY-MM-DD` format. Must be on or after `start_date`. */
		end_date: string;
	};
	'paidRecommendationsReports.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The first day of the range in `YYYY-MM-DD` format. */
		start_date: string;
		/** The last day of the range in `YYYY-MM-DD` format. Must be on or after `start_date`. */
		end_date: string;
		/** Only report on partnerships on this offer. */
		offer_id?: BeehiivPaidRecommendationsOfferIdInput | null;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Use the opaque cursor token from `next_cursor` to fetch the next page of results. */
		cursor?: string | null;
	};
	'paidRecommendationsWallet.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
	};
	'podcasts.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the podcast */
		podcastShowId: BeehiivPodcastShowIdInput;
	};
	'podcasts.getEpisode': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the podcast */
		podcastShowId: BeehiivPodcastShowIdInput;
		/** The prefixed ID of the episode */
		podcastEpisodeId: BeehiivPodcastEpisodeIdInput;
	};
	'podcasts.getPrivateFeed': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the podcast */
		podcastShowId: BeehiivPodcastShowIdInput;
		/** The prefixed ID of the subscription */
		subscriptionId: BeehiivSubscriptionIdInput;
	};
	'podcasts.getPrivateFeedByEmail': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the podcast */
		podcastShowId: BeehiivPodcastShowIdInput;
		/** The URL-encoded email address of the subscription */
		email: string;
	};
	'podcasts.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** **Cursor-based pagination (recommended)**: Use this opaque cursor token to fetch the next page of results. Obtain the value from `next_cursor` in a previous response. */
		cursor?: string | null;
		/** **Offset-based pagination (deprecated)**: Page number for offset-based pagination. Please migrate to cursor-based pagination using the `cursor` parameter. */
		page?: number | null;
		/** Optionally filter the results by the status of the podcast.<br>`draft` - No episodes have been published.<br>`live` - Published and active.<br>`archived` - The podcast is no longer active. */
		status?: BeehiivPodcastShowStatusInput | null;
	};
	'podcasts.listEpisodes': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the podcast */
		podcastShowId: BeehiivPodcastShowIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** **Cursor-based pagination (recommended)**: Use this opaque cursor token to fetch the next page of results. Obtain the value from `next_cursor` in a previous response. */
		cursor?: string | null;
		/** **Offset-based pagination (deprecated)**: Page number for offset-based pagination. Please migrate to cursor-based pagination using the `cursor` parameter. */
		page?: number | null;
		/** Optionally filter the results by the status of the episode.<br>`draft` - Not yet published.<br>`scheduled` - Scheduled for future publication.<br>`published` - Available via web and RSS.<br>`archived` - No longer available via web or RSS. */
		status?: BeehiivPodcastEpisodeStatusInput | null;
		/** The field that the results are sorted by. Defaults to `displayed_date`<br>`created` - The time in which the episode was first created.<br>`updated` - The time the episode was last updated.<br>`publish_date` - The exact time the system published the episode (when it went live), not the scheduled… */
		order_by?: BeehiivPodcastEpisodeOrderByInput | null;
		/** The direction that the results are sorted in. Defaults to desc<br> `asc` - Ascending, sorts from smallest to largest.<br> `desc` - Descending, sorts from largest to smallest. */
		direction?: BeehiivRequestDirectionInput | null;
	};
	'podcasts.sendPrivateFeedEmail': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the podcast */
		podcastShowId: BeehiivPodcastShowIdInput;
		/** The prefixed ID of the subscription */
		subscriptionId: BeehiivSubscriptionIdInput;
	};
	'podcasts.sendPrivateFeedEmailByEmail': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the podcast */
		podcastShowId: BeehiivPodcastShowIdInput;
		/** The URL-encoded email address of the subscription */
		email: string;
	};
	'polls.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the poll object */
		pollId: BeehiivPollIdInput;
		/** Optionally expand the response to include additional data.<br> `stats` - Returns aggregate vote counts per choice and total completions.<br> `poll_responses` - Returns up to 10 most recent subscriber responses. Use /polls/{pollId}/responses for paginated access to all responses.<br>… */
		'expand[]'?: Array<BeehiivPollsExpandItemsInput> | null;
	};
	'polls.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** **Cursor-based pagination (recommended)**: Use this opaque cursor token to fetch the next page of results. When provided, pagination will use cursor-based method which is more efficient and consistent than offset-based pagination. */
		cursor?: string | null;
		/** **Offset-based pagination (deprecated)**: Page number for offset-based pagination. Please migrate to cursor-based pagination using the `cursor` parameter. If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
		/** The field that the results are sorted by. Defaults to created.<br> `created` - The time the poll was created.<br> `name` - The name of the poll. */
		order_by?: BeehiivPollOrderByInput | null;
		/** The direction that the results are sorted in. Defaults to asc.<br> `asc` - Ascending, sorts from smallest to largest.<br> `desc` - Descending, sorts from largest to smallest. */
		direction?: BeehiivRequestDirectionInput | null;
		/** Optionally expand the response to include additional data.<br> `stats` - Returns aggregate vote counts per choice and total completions.<br> `poll_responses` - Returns up to 10 most recent subscriber responses. Use /polls/{pollId}/responses for paginated access to all responses.<br>… */
		'expand[]'?: Array<BeehiivPollsExpandItemsInput> | null;
		/** Filter to only return polls that were embedded in the specified post. Accepts a prefixed post ID (e.g. `post_abc123`). */
		post_id?: string | null;
	};
	'polls.listResponses': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the poll object */
		pollId: BeehiivPollIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** **Cursor-based pagination (recommended)**: Use this opaque cursor token to fetch the next page of results. */
		cursor?: string | null;
		/** **Offset-based pagination (deprecated)**: Page number for offset-based pagination. */
		page?: number | null;
		/** The field that the results are sorted by. Defaults to created. */
		order_by?: BeehiivPollResponsesOrderByInput | null;
		/** The direction that the results are sorted in. Defaults to asc.<br> `asc` - Ascending, sorts from smallest to largest.<br> `desc` - Descending, sorts from largest to smallest. */
		direction?: BeehiivRequestDirectionInput | null;
		/** Optionally expand the response to include additional data.<br> `post` - Returns the post title and publication date for the post where each response was collected. */
		'expand[]'?: Array<BeehiivPollResponsesExpandItemsInput> | null;
		/** Filter to only return responses collected via the specified post. Accepts a prefixed post ID (e.g. `post_abc123`). */
		post_id?: string | null;
	};
	'postContentTags.add': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the post object */
		postId: BeehiivPostIdInput;
		/** The names of the content tags to add. */
		content_tags: Array<BeehiivContentTagNameInput>;
	};
	'postContentTags.remove': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the post object */
		postId: BeehiivPostIdInput;
		/** The names of the content tags to remove. */
		content_tags: Array<BeehiivContentTagNameInput>;
	};
	'postTemplates.create': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The name of the post template. */
		name: string;
		/** The description of the post template. */
		description?: string | null;
		/** The structured content blocks posts built from this template start with. Supports the same block types as Create Post, with the exception of `advertisement`: an advertisement opportunity is booked for a single send and cannot be stored on a template. */
		blocks?: Array<BeehiivBlockInput> | null;
		/** The content posts built from this template start with, as a single raw HTML string. The HTML is wrapped in an `htmlSnippet` block internally. Note that `<style>` and `<link>` tags are removed during sanitization — use inline styles for all visual styling. */
		body_content?: string | null;
		/** The URL of the thumbnail image to download for the template. */
		thumbnail_image_url?: string | null;
		/** The social share style posts built from this template start with. */
		social_share?: BeehiivPostSocialShareInput | null;
		/** The email capture type posts built from this template start with. */
		email_capture_type_override?: BeehiivPostEmailCaptureTypeOverrideInput | null;
		/** The content tags posts built from this template start with. Tags that do not exist on the publication are created. */
		content_tags?: Array<string> | null;
		/** The prefixed IDs of the guest authors posts built from this template start with. Guest authors must belong to the publication. */
		guest_author_ids?: Array<BeehiivGuestAuthorIdInput> | null;
		/** The prefixed IDs of the team members posts built from this template start with as authors. Team authors must have access to the publication. */
		team_author_ids?: Array<BeehiivTeamAuthorIdInput> | null;
		/** Custom email headers posts built from this template start with. Set a value to `null` to suppress a header inherited from the newsletter list or publication. System-managed headers (e.g. List-Unsubscribe, X-SMTPAPI) cannot be overridden. Headers SendGrid reserves, such as From, Reply-To and… */
		headers?: Record<string, string | null> | null;
		/** Custom CSS added to the email `<head>` of posts built from this template. Use this for styles, since `<style>` tags in `body_content` are removed. Applies to email only, not the web version. */
		header_custom_css?: string | null;
		/** The prefixed ID (`reusable_block_<uuid>`) of a published header block from the workspace's reusable blocks, shown in place of the email header of posts built from this template. Needs the updated email layout. */
		reusable_header_block_id?: string | null;
		/** The prefixed ID (`reusable_block_<uuid>`) of a published footer block from the workspace's reusable blocks, shown in place of the email footer of posts built from this template. Needs the updated email layout. */
		reusable_footer_block_id?: string | null;
		/** The utm_source appended to links in posts built from this template. */
		utm_source?: string | null;
		/** The utm_medium appended to links in posts built from this template. */
		utm_medium?: string | null;
		/** The utm_campaign appended to links in posts built from this template. */
		utm_campaign?: string | null;
		/** Whether UTM parameters are appended to links in posts built from this template. Omit to inherit from the newsletter list, then the publication. */
		utm_params_enabled?: boolean | null;
		/** The prefixed ID of the newsletter list posts built from this template are associated with. */
		newsletter_list_id?: string | null;
		/** The email settings posts built from this template start with. */
		email_settings?: BeehiivPostTemplateEmailSettingsInput | null;
		/** The web settings posts built from this template start with. */
		web_settings?: BeehiivPostTemplateWebSettingsInput | null;
	};
	'postTemplates.createWorkspace': {
		/** The name of the post template. */
		name: string;
		/** The description of the post template. */
		description?: string | null;
		/** The structured content blocks posts built from this template start with. Blocks that need a publication are refused; see the endpoint description. */
		blocks?: Array<BeehiivBlockInput> | null;
		/** The content posts built from this template start with, as a single raw HTML string. The HTML is wrapped in an `htmlSnippet` block internally. Note that `<style>` and `<link>` tags are removed during sanitization, so use inline styles for all visual styling. */
		body_content?: string | null;
		/** The social share style posts built from this template start with. */
		social_share?: BeehiivPostSocialShareInput | null;
		/** The email capture type posts built from this template start with. */
		email_capture_type_override?: BeehiivPostEmailCaptureTypeOverrideInput | null;
		/** Custom email headers posts built from this template start with. Set a value to `null` to suppress a header inherited from the newsletter list or publication. System-managed headers (e.g. List-Unsubscribe, X-SMTPAPI) cannot be overridden. Headers SendGrid reserves, such as From, Reply-To and… */
		headers?: Record<string, string | null> | null;
		/** Custom CSS added to the email `<head>` of posts built from this template. Use this for styles, since `<style>` tags in `body_content` are removed. Applies to email only, not the web version. */
		header_custom_css?: string | null;
		/** The prefixed ID (`reusable_block_<uuid>`) of a published header block from the workspace's reusable blocks, shown in place of the email header of posts built from this template. */
		reusable_header_block_id?: string | null;
		/** The prefixed ID (`reusable_block_<uuid>`) of a published footer block from the workspace's reusable blocks, shown in place of the email footer of posts built from this template. */
		reusable_footer_block_id?: string | null;
		/** The utm_source appended to links in posts built from this template. */
		utm_source?: string | null;
		/** The utm_medium appended to links in posts built from this template. */
		utm_medium?: string | null;
		/** The utm_campaign appended to links in posts built from this template. */
		utm_campaign?: string | null;
		/** Whether UTM parameters are appended to links in posts built from this template. Omit to inherit from the newsletter list, then the publication. */
		utm_params_enabled?: boolean | null;
		/** The email settings posts built from this template start with. */
		email_settings?: BeehiivWorkspacePostTemplateEmailSettingsInput | null;
		/** The web settings posts built from this template start with. */
		web_settings?: BeehiivWorkspacePostTemplateWebSettingsInput | null;
	};
	'postTemplates.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the post template object */
		postTemplateId: BeehiivPostTemplateIdInput;
		/** Optionally expand the result by adding the rendered HTML of the template. <br>`free_web_content` - Adds the web HTML rendered to a free reader. <br>`free_email_content` - Adds the email HTML rendered to a free reader. <br>`free_rss_content` - Adds the RSS feed HTML. <br>`premium_web_content` -… */
		expand?: Array<Array<BeehiivPostTemplateExpandFieldInput> | null>;
	};
	'postTemplates.getWorkspace': {
		/** The prefixed ID of the post template object */
		postTemplateId: BeehiivPostTemplateIdInput;
	};
	'postTemplates.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Pagination returns the results in pages. Each page contains the number of results specified by the `limit` (default: 10).<br>If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
		/** The direction of the request. Defaults to `asc`. */
		order?: BeehiivRequestDirectionInput | null;
		/** The field to order by. Defaults to `created`. */
		order_by?: string | null;
	};
	'postTemplates.listWorkspace': {
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** **Cursor-based pagination (recommended)**: Use this opaque cursor token to fetch the next page of results. When provided, pagination will use cursor-based method which is more efficient and consistent than offset-based pagination. */
		cursor?: string | null;
		/** **Offset-based pagination (deprecated)**: Page number for offset-based pagination. Please migrate to cursor-based pagination using the `cursor` parameter. If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
	};
	'postTemplates.update': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the post template object */
		postTemplateId: BeehiivPostTemplateIdInput;
		/** The name of the post template. An empty string is rejected. */
		name?: string | null;
		/** The description of the post template. Send an empty string to clear it. */
		description?: string | null;
		/** The structured content blocks that replace the template's current content. Supports the same block types as Create Post, with the exception of `advertisement` and `advertisement_logo`: an advertisement opportunity is booked for a single send and cannot be stored on a template. Cannot be provided… */
		blocks?: Array<BeehiivBlockInput> | null;
		/** Raw HTML that replaces the template's current content. The HTML is wrapped in an `htmlSnippet` block internally. Note that `<style>` and `<link>` tags are removed during sanitization. Use inline styles for all visual styling. Cannot be provided together with `blocks`. */
		body_content?: string | null;
		/** The URL of the thumbnail image to download for the template. Send an empty string to clear the thumbnail, which also drops a thumbnail bound to a publication field. */
		thumbnail_image_url?: string | null;
		/** The social share style posts built from this template start with. */
		social_share?: BeehiivPostSocialShareInput | null;
		/** The email capture type posts built from this template start with. */
		email_capture_type_override?: BeehiivPostEmailCaptureTypeOverrideInput | null;
		/** The content tags posts built from this template start with. When provided, this replaces the template's tags. Tags that do not exist on the publication are created. Send an empty array to clear them. */
		content_tags?: Array<string> | null;
		/** The prefixed IDs of the guest authors posts built from this template start with. When provided, this replaces the template's guest authors. Send an empty array to clear them. */
		guest_author_ids?: Array<BeehiivGuestAuthorIdInput> | null;
		/** The prefixed IDs of the team members posts built from this template start with as authors. When provided, this replaces the template's team authors. Send an empty array to clear them. */
		team_author_ids?: Array<BeehiivTeamAuthorIdInput> | null;
		/** Custom email headers posts built from this template start with. Set a value to `null` to suppress a header inherited from the newsletter list or publication. System-managed headers (e.g. List-Unsubscribe, X-SMTPAPI) cannot be overridden. */
		headers?: Record<string, string | null> | null;
		/** Custom CSS added to the email `<head>` of posts built from this template, replacing any CSS the template already has. Send an empty string to remove it. Use this for styles, since `<style>` tags in `body_content` are removed. Applies to email only, not the web version. */
		header_custom_css?: string | null;
		/** The prefixed ID (`reusable_block_<uuid>`) of a published header block from the workspace's reusable blocks, shown in place of the email header of posts built from this template. Needs the updated email layout. Send an empty string to remove it. */
		reusable_header_block_id?: string | null;
		/** The prefixed ID (`reusable_block_<uuid>`) of a published footer block from the workspace's reusable blocks, shown in place of the email footer of posts built from this template. Needs the updated email layout. Send an empty string to remove it. */
		reusable_footer_block_id?: string | null;
		/** The utm_source appended to links in posts built from this template. */
		utm_source?: string | null;
		/** The utm_medium appended to links in posts built from this template. */
		utm_medium?: string | null;
		/** The utm_campaign appended to links in posts built from this template. */
		utm_campaign?: string | null;
		/** Whether UTM parameters are appended to links in posts built from this template. Omit to leave the current value. */
		utm_params_enabled?: boolean | null;
		/** The prefixed ID of the newsletter list posts built from this template are associated with. Send an empty string to clear it. */
		newsletter_list_id?: string | null;
		/** The email settings posts built from this template start with. Only the provided fields within this object are updated. */
		email_settings?: BeehiivPostTemplateEmailSettingsInput | null;
		/** The web settings posts built from this template start with. Only the provided fields within this object are updated. */
		web_settings?: BeehiivPostTemplateWebSettingsInput | null;
	};
	'posts.create': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The structured content blocks that make up the post. Supports block types such as paragraph, image, heading, button, html, table, list, columns, and more. You can embed raw HTML snippets within blocks using the `html` block type. Either this field OR the `body_content` field must be provided. */
		blocks?: Array<BeehiivBlockInput> | null;
		/** The content of the post as a single raw HTML string. The HTML is wrapped in an `htmlSnippet` block internally. Note that `<style>` and `<link>` tags are removed during sanitization — use inline styles for all visual styling. Either this field OR the `blocks` field must be provided. */
		body_content?: string | null;
		/** The title of the post. */
		title: string;
		/** The subtitle of the post. */
		subtitle?: string | null;
		/** The ID of the template to use for the post. If not provided, the default template will be used. */
		post_template_id?: BeehiivPostTemplateIdInput | null;
		/** The status of the post. If not provided, the default (`draft`) value will be used and the post will not be scheduled or published. Explicitly pass `confirmed` to have the post publish immediately (if no `scheduled_at` is provided) or at the `scheduled_at` time. */
		status?: BeehiivPostPublishStatusInput | null;
		/** The time in which the post will be published. If not provided, the post will be published immediately unless `status` is set to `draft`. A draft post cannot be scheduled. */
		scheduled_at?: string | null;
		/** If true, custom link tracking will be enabled for this post. If not provided, the default value will be used. */
		custom_link_tracking_enabled?: boolean | null;
		/** The email capture type to use for this post. If not provided, the default value will be used. */
		email_capture_type_override?: BeehiivPostEmailCaptureTypeOverrideInput | null;
		/** If you wish to display a date other than the scheduled_at date in the email, you can provide a date here. This will not affect the actual publish date of the post. */
		override_scheduled_at?: string | null;
		/** The social share type to use for this post. If not provided, the default value will be used. */
		social_share?: BeehiivPostSocialShareInput | null;
		/** The URL of the thumbnail image to use for the post. If not provided, the default value will be used. */
		thumbnail_image_url?: string | null;
		/** The recipients to use for this post. If not provided, the default value will be used. */
		recipients?: BeehiivPostRecipientsInput | null;
		/** The email settings to use for this post. If not provided, the default value will be used. */
		email_settings?: BeehiivPostEmailSettingsInput | null;
		/** The web settings to use for this post. If not provided, the default value will be used. */
		web_settings?: BeehiivPostWebSettingsInput | null;
		/** The metadata to use for this post. If not provided, the default value will be used. */
		seo_settings?: BeehiivPostMetadataInput | null;
		/** The content tags to use for this post. If not provided, the default value will be used. */
		content_tags?: Array<string> | null;
		/** The prefixed IDs of the guest authors to associate with this post. Guest authors must belong to the publication. Obtain IDs from the List Authors endpoint. When provided, replaces all existing guest authors on the post. */
		guest_author_ids?: Array<BeehiivGuestAuthorIdInput> | null;
		/** The prefixed IDs of the team members to associate with this post as authors. Team authors must have access to the publication. Note the List Authors endpoint only returns team members who already have a byline on a published post in this publication, so it will not surface IDs for a team… */
		team_author_ids?: Array<BeehiivTeamAuthorIdInput> | null;
		/** Custom email headers for this post. Merges with newsletter list and publication headers at send time, with this post's values winning on a key collision. Set a value to `null` to suppress a header inherited from the newsletter list or publication. System-managed headers (e.g. List-Unsubscribe,… */
		headers?: Record<string, string | null> | null;
		/** Additional custom CSS added to this post's email `<head>`. Use this for styles, since `<style>` tags in `body_content` are removed. Applies to email only, not the web version. This replaces any custom CSS from the template the post is built from, while an empty string keeps the template's CSS. */
		header_custom_css?: string | null;
		/** The prefixed ID (`reusable_block_<uuid>`) of a published header block from the workspace's reusable blocks, shown in place of the post's own email header. Replaces the template's block, while an empty string keeps it. Needs the updated email layout. */
		reusable_header_block_id?: string | null;
		/** The prefixed ID (`reusable_block_<uuid>`) of a published footer block from the workspace's reusable blocks, shown in place of the post's own email footer. Replaces the template's block, while an empty string keeps it. Needs the updated email layout. */
		reusable_footer_block_id?: string | null;
		/** The utm_source appended to links in this post. Falls back to the newsletter list, then the publication, then a generated default. */
		utm_source?: string | null;
		/** The utm_medium appended to links in this post. Falls back to the newsletter list, then the publication, then a generated default. */
		utm_medium?: string | null;
		/** The utm_campaign appended to links in this post. Falls back to the newsletter list, then the publication, then a generated default. */
		utm_campaign?: string | null;
		/** Whether UTM parameters are appended to links in this post. Omit to inherit from the newsletter list, then the publication. */
		utm_params_enabled?: boolean | null;
		/** The custom fields to use for this post. If not provided, the default value will be used. */
		custom_fields?: Record<string, string> | null;
		/** The prefixed ID of the newsletter list to associate with this post. When provided, the post will only be sent to subscribers of this list. */
		newsletter_list_id?: string | null;
	};
	'posts.delete': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the post object */
		postId: BeehiivPostIdInput;
	};
	'posts.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the post object */
		postId: BeehiivPostIdInput;
		/** Optionally expand the results by adding additional information. <br>`stats` - Adds statistics about the post(s). <br>`free_web_content` - Adds the web HTML rendered to a free reader. <br>`free_email_content` - Adds the email HTML rendered to a free reader. <br>`free_rss_content` - Adds the RSS… */
		expand?: Array<Array<BeehiivPostExpandFieldInput> | null>;
		/** Scope any expanded content output to the specified premium tiers.<br> This takes in an array of Display Names of the premium tiers.<br> Note: This is case insensitive. */
		premium_tiers?: Array<string> | null;
	};
	'posts.getAggregateStats': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** Optionally filter the results by audience */
		audience?: BeehiivPostAudienceFilterInput | null;
		/** Optionally filter the results by platform.<br>`web` - Posts only published to web.<br>`email` - Posts only published to email.<br>`both` - Posts published to email and web.<br>`all` - Does not restrict results by platform. */
		platform?: BeehiivPostPlatformFilterInput | null;
		/** Optionally filter the results by the status of the post.<br>`draft` - not been scheduled.<br>`confirmed` - The post will be active after the `scheduled_at`.<br>`archived` - The post is no longer active.<br>`all` - Does not restrict results by status. */
		status?: BeehiivPostStatusFilterInput | null;
		/** Optionally filter posts by content_tags. Adding a content tag will return any post with that content tag associated to it.<br>Example: Filtering for `content_tags: ["sales","closing"]` will return results of posts that have *either* sales or closing content_tags. */
		'content_tags[]'?: Array<string> | null;
		/** Optionally filter posts by their authors. Adding an author name will return any post with that author associated to it (case-insensitive).<br><br><b>Example:</b> Filtering for `authors: ["John Doe","Jane Smith"]` will return results of posts that have *either* John Doe or Jane Smith as authors. */
		'authors[]'?: Array<string> | null;
		/** Optionally filter the results by the `hidden_from_feed` attribute of the post.<br>`all` - Does not restrict results by `hidden_from_feed`.<br>`true` - Only return posts hidden from the feed.<br>`false` - Only return posts that are visible on the feed. */
		hidden_from_feed?: BeehiivPostsListRequestHiddenFromFeedInput | null;
	};
	'posts.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** Optionally expand the results by adding additional information. <br>`stats` - Adds statistics about the post(s). <br>`free_web_content` - Adds the web HTML rendered to a free reader. <br>`free_email_content` - Adds the email HTML rendered to a free reader. <br>`free_rss_content` - Adds the RSS… */
		expand?: Array<Array<BeehiivPostExpandFieldInput> | null>;
		/** Optionally filter the results by audience */
		audience?: BeehiivPostAudienceFilterInput | null;
		/** Optionally filter the results by platform.<br>`web` - Posts only published to web.<br>`email` - Posts only published to email.<br>`both` - Posts published to email and web.<br>`all` - Does not restrict results by platform. */
		platform?: BeehiivPostPlatformFilterInput | null;
		/** Optionally filter the results by the status of the post.<br>`draft` - not been scheduled.<br>`confirmed` - The post will be active after the `scheduled_at`.<br>`archived` - The post is no longer active.<br>`all` - Does not restrict results by status. */
		status?: BeehiivPostStatusFilterInput | null;
		/** Optionally filter posts by content_tags. Adding a content tag will return any post with that content tag associated to it.<br><br><b>Example</b>: Filtering for `content_tags: ["sales","closing"]` will return results of posts that have *either* `sales` or `closing` content_tags. */
		'content_tags[]'?: Array<string> | null;
		/** Optionally filter posts by their slugs. Adding a slug will return any post with that exact slug associated to it.<br><br><b>Example:</b> Filtering for `slugs: ["my-first-post","another-post"]` will return results of posts that have *either* `my-first-post` or `another-post` as their slug. */
		'slugs[]'?: Array<string> | null;
		/** Optionally filter posts by their authors. Adding an author name will return any post with that author associated to it (case-insensitive).<br><br><b>Example:</b> Filtering for `authors: ["John Doe","Jane Smith"]` will return results of posts that have *either* John Doe or Jane Smith as authors. */
		'authors[]'?: Array<string> | null;
		/** Optionally filter posts by audience based on premium tiers.<br> This takes in an array of Display Names of the premium tiers.<br> It will also scope any expanded content output to the specified premium tiers.<br> Note: This is case insensitive. */
		premium_tiers?: Array<string> | null;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Pagination returns the results in pages. Each page contains the number of results specified by the `limit` (default: 10).<br>If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
		/** The field that the results are sorted by. Defaults to created<br> `created` - The time in which the post was first created.<br> `publish_date` - The time the post was set to be published.<br> `displayed_date` - The time displayed in place of the `publish_date`. If no `displayed_date` was set, it… */
		order_by?: BeehiivPostOrderByInput | null;
		/** The direction that the results are sorted in. Defaults to asc<br> `asc` - Ascending, sorts from smallest to largest.<br> `desc` - Descending, sorts from largest to smallest. */
		direction?: BeehiivRequestDirectionInput | null;
		/** Optionally filter the results by the `hidden_from_feed` attribute of the post.<br>`all` - Does not restrict results by `hidden_from_feed`.<br>`true` - Only return posts hidden from the feed.<br>`false` - Only return posts that are visible on the feed. */
		hidden_from_feed?: BeehiivPostsListRequestHiddenFromFeedInput | null;
	};
	'posts.preview': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the post object */
		postId: BeehiivPostIdInput;
		/** `email` (default) or `web`. */
		platform?: string | null;
		/** `free` (default) or `premium`. `premium` requires `tier_ids` to be present. Ignored if `subscriber_id` is present. */
		subscriber_type?: string | null;
		/** One or more premium tier IDs to preview as. Only used when `subscriber_type` is `premium`. Ignored if `subscriber_id` is present. */
		tier_ids?: Array<Array<BeehiivTierIdInput> | null>;
		/** Preview using a specific subscriber's real tier memberships. Takes precedence over `subscriber_type`/`tier_ids` when present. */
		subscriber_id?: BeehiivSubscriptionIdInput | null;
	};
	'posts.sendTest': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the post object */
		postId: BeehiivPostIdInput;
		/** One or more email addresses to send the test to. Returns 422 if the daily test send limit has been reached. */
		recipient_emails: Array<string>;
	};
	'posts.update': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the post to update */
		postId: BeehiivPostIdInput;
		/** Controls how provided `blocks` interact with the post's existing content. Defaults to `replace`. Use `append_to_template` to preserve template header blocks when updating posts that were created from a template. */
		content_merge_strategy?: BeehiivContentMergeStrategyInput | null;
		/** The structured content blocks for the post. How these interact with existing content depends on `content_merge_strategy` (default: full replacement). Supports block types such as paragraph, image, heading, button, html, table, list, columns, and more. Cannot be provided together with `body_content`. */
		blocks?: Array<BeehiivBlockInput> | null;
		/** Raw HTML to replace the post's current content. The HTML is wrapped in an `htmlSnippet` block internally. Note that `<style>` and `<link>` tags are removed during sanitization — use inline styles for all visual styling. Cannot be provided together with `blocks`. */
		body_content?: string | null;
		/** The title of the post. */
		title?: string | null;
		/** The subtitle of the post. */
		subtitle?: string | null;
		/** The time at which the post will be published. Cannot be updated after the post has already been sent. */
		scheduled_at?: string | null;
		/** If true, custom link tracking will be enabled for this post. */
		custom_link_tracking_enabled?: boolean | null;
		/** The email capture type to use for this post. */
		email_capture_type_override?: BeehiivPostEmailCaptureTypeOverrideInput | null;
		/** A display date that overrides the scheduled_at date shown in the email. Does not affect the actual publish date. */
		override_scheduled_at?: string | null;
		/** The social share type to use for this post. */
		social_share?: BeehiivPostSocialShareInput | null;
		/** The URL of the thumbnail image to use for the post. */
		thumbnail_image_url?: string | null;
		/** The email settings to use for this post. Only the provided fields within this object will be updated. */
		email_settings?: BeehiivPostEmailSettingsInput | null;
		/** The web settings to use for this post. Only the provided fields within this object will be updated. */
		web_settings?: BeehiivPostWebSettingsInput | null;
		/** The SEO metadata to use for this post. Only the provided fields within this object will be updated. */
		seo_settings?: BeehiivPostMetadataInput | null;
		/** Transition the post's status. Use `confirmed` to schedule or publish a draft post. Only the `draft` → `confirmed` transition is supported — a confirmed post cannot be moved back to `draft`. */
		status?: BeehiivPostPublishStatusInput | null;
		/** The content tags for this post. When provided, this replaces all existing content tags on the post. */
		content_tags?: Array<string> | null;
		/** Custom email headers for this post. Merges with newsletter list and publication headers at send time, with this post's values winning on a key collision. Set a value to `null` to suppress a header inherited from the newsletter list or publication. System-managed headers (e.g. List-Unsubscribe,… */
		headers?: Record<string, string | null> | null;
		/** Custom CSS added to this post's email `<head>`, replacing any CSS the post already has. Pass an empty string to remove it. Applies to email only, not the web version. */
		header_custom_css?: string | null;
		/** The prefixed ID (`reusable_block_<uuid>`) of a published header block from the workspace's reusable blocks, shown in place of the post's own email header. Pass an empty string to remove it. Needs the updated email layout. Cannot be changed once the post is published. */
		reusable_header_block_id?: string | null;
		/** The prefixed ID (`reusable_block_<uuid>`) of a published footer block from the workspace's reusable blocks, shown in place of the post's own email footer. Pass an empty string to remove it. Needs the updated email layout. Cannot be changed once the post is published. */
		reusable_footer_block_id?: string | null;
		/** The utm_source appended to links in this post. Falls back to the newsletter list, then the publication, then a generated default. */
		utm_source?: string | null;
		/** The utm_medium appended to links in this post. Falls back to the newsletter list, then the publication, then a generated default. */
		utm_medium?: string | null;
		/** The utm_campaign appended to links in this post. Falls back to the newsletter list, then the publication, then a generated default. */
		utm_campaign?: string | null;
		/** Whether UTM parameters are appended to links in this post. When left unset on the post, falls back to the newsletter list, then the publication. */
		utm_params_enabled?: boolean | null;
		/** The prefixed IDs of the guest authors to associate with this post. Guest authors must belong to the publication. When provided, replaces all existing guest authors on the post. */
		guest_author_ids?: Array<BeehiivGuestAuthorIdInput> | null;
		/** The prefixed IDs of the team members to associate with this post as authors. Team authors must have access to the publication. When provided, replaces all existing team authors on the post. */
		team_author_ids?: Array<BeehiivTeamAuthorIdInput> | null;
		/** The recipients for this post. When provided, replaces all existing web and email audience targets with the specified values. If omitted, existing targets are unchanged. */
		recipients?: BeehiivPostRecipientsInput | null;
		/** The prefixed ID of the newsletter list to associate with this post. When provided, updates the newsletter list association. Pass null to remove the association. */
		newsletter_list_id?: string | null;
	};
	'publicationDuplicates.create': {
		/** The prefixed ID of the publication to copy */
		publicationId: BeehiivPublicationIdInput;
		/** The name of the new publication. Required unless `destination_publication_id` is given. */
		name?: string | null;
		/** The description of the new publication. */
		description?: string | null;
		/** The subdomain of the new publication, as in `subdomain.beehiiv.com`. Generated from the name when omitted. A subdomain that is already taken is rejected with a `422`. */
		subdomain?: string | null;
		/** The prefixed ID of an existing publication in the same workspace to copy into instead of creating a new one. Cannot be combined with `name`. */
		destination_publication_id?: BeehiivPublicationIdInput | null;
		/** Which parts of the publication to copy. Defaults to every component except `webhooks` when omitted. */
		components?: Array<BeehiivPublicationDuplicateComponentInput> | null;
		/** Theme changes applied to the copied website. Requires `website_design` to be copied, otherwise the request is rejected with a `400`. */
		website_theme?: BeehiivPublicationDuplicateWebsiteThemeInput | null;
	};
	'publicationDuplicates.get': {
		/** The prefixed ID of the publication that was copied */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the publication duplicate */
		id: BeehiivPublicationDuplicateIdInput;
	};
	'publicationFields.create': {
		/** The human readable label for the field. */
		display: string;
		/** The type of value the field holds. */
		kind: BeehiivPublicationFieldKindInput;
		/** The merge tag key for the field, unique within the workspace. Derived from `display` when omitted. Normalized to start with a letter and contain only lowercase letters, numbers and underscores, so `Support Email` is stored as `support_email`. A `date` or `number` field also claims its format… */
		name?: string | null;
		/** Where the value for each publication comes from. Defaults to `static`. */
		value_source?: BeehiivPublicationFieldValueSourceInput | null;
		/** The value used for publications that have not set one of their own. Required for every kind except `json` and `rss_feed_url`. */
		default_value?: string | null;
		/** The URL the value is retrieved from. Required when `value_source` is `fetched` and rejected otherwise. May contain merge tags that resolve per publication. */
		endpoint_url?: string | null;
		/** The keys declared within the fetched JSON response body. Required when `kind` is `json` and rejected otherwise. A `number` or `date` key also claims its format variants, so a key `temp_round2` is rejected with `RESPONSE_KEYS_CLASHES` beside a `number` key named `temp`. */
		response_keys?: Array<BeehiivPublicationFieldResponseKeyInput> | null;
	};
	'publicationFields.get': {
		/** The prefixed ID of the publication field object */
		publicationFieldId: BeehiivPublicationFieldIdInput;
	};
	'publicationFields.list': {
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** **Cursor-based pagination (recommended)**: Use this opaque cursor token to fetch the next page of results. When provided, pagination will use cursor-based method which is more efficient and consistent than offset-based pagination. */
		cursor?: string | null;
		/** **Offset-based pagination (deprecated)**: Page number for offset-based pagination. Please migrate to cursor-based pagination using the `cursor` parameter. If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
		/** Filter fields by whether they have been archived. Defaults to `active`. */
		status?: BeehiivPublicationFieldStatusFilterInput | null;
	};
	'publicationFields.listValues': {
		/** Return one result per field for this publication. Cannot be combined with `publication_field_id`. */
		publication_id?: BeehiivPublicationIdInput | null;
		/** Return one result per publication for this field. Cannot be combined with `publication_id`. Archived fields are accepted, since their values still resolve in content. */
		publication_field_id?: BeehiivPublicationFieldIdInput | null;
		/** Filter the fields returned for a publication by whether they have been archived. Only applies alongside `publication_id`, and defaults to `active`. */
		status?: BeehiivPublicationFieldStatusFilterInput | null;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** **Cursor-based pagination (recommended)**: Use this opaque cursor token to fetch the next page of results. When provided, pagination will use cursor-based method which is more efficient and consistent than offset-based pagination. */
		cursor?: string | null;
		/** **Offset-based pagination (deprecated)**: Page number for offset-based pagination. Please migrate to cursor-based pagination using the `cursor` parameter. If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
	};
	'publicationFields.update': {
		/** The prefixed ID of the publication field object */
		publicationFieldId: BeehiivPublicationFieldIdInput;
		/** The human readable label for the field. */
		display?: string | null;
		/** The value used for publications that have not set one of their own. */
		default_value?: string | null;
		/** The URL the value is retrieved from. Only supported for fetched fields. May contain merge tags that resolve per publication. */
		endpoint_url?: string | null;
		/** The keys declared within the fetched JSON response body. Replaces the existing list. Only supported for `json` fields. A `number` or `date` key also claims its format variants, so a key `temp_round2` is rejected with `RESPONSE_KEYS_CLASHES` beside a `number` key named `temp`. */
		response_keys?: Array<BeehiivPublicationFieldResponseKeyInput> | null;
		/** Set to `archived` to archive the field, or `active` to restore it. Left unchanged when omitted. */
		status?: BeehiivPublicationFieldStatusInput | null;
	};
	'publicationFields.updateValues': {
		/** The prefixed ID of the publication field object */
		publicationFieldId: BeehiivPublicationFieldIdInput;
		/** The value each publication should resolve to, keyed by prefixed publication ID. A null or empty value clears the publication's own value. */
		values: Record<string, string | null>;
	};
	'publications.delete': {
		/** The prefixed ID of the publication to delete */
		publicationId: BeehiivPublicationIdInput;
		/** The publication's current name, exactly as it appears in the app. */
		confirm_name: string;
	};
	'publications.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** Optionally expand the results by adding additional information like subscription counts and engagement stats. */
		expand?: Array<Array<BeehiivPublicationsGetRequestExpandItemInput> | null>;
	};
	'publications.list': {
		/** Optionally expand the results by adding additional information like subscription counts and engagement stats. */
		expand?: Array<Array<BeehiivPublicationsRequestExpandItemInput> | null>;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Pagination returns the results in pages. Each page contains the number of results specified by the `limit` (default: 10).<br>If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
		/** The direction that the results are sorted in. Defaults to asc<br> `asc` - Ascending, sorts from smallest to largest.<br> `desc` - Descending, sorts from largest to smallest. */
		direction?: BeehiivRequestDirectionInput | null;
		/** The field that the results are sorted by. Defaults to created<br> `created` - The time in which the publication was first created.<br> `name` - The name of the publication. */
		order_by?: BeehiivPublicationsListRequestOrderByInput | null;
	};
	'publications.listTags': {
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Use this opaque cursor token to fetch the next page of results. */
		cursor?: string | null;
	};
	'publications.update': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The name of the publication. */
		name?: string | null;
		/** The description of the publication. */
		description?: string | null;
		/** The copyright text shown in the email footer. */
		copyright_text?: string | null;
		/** The time zone of the publication, as one of the time zone names offered in the publication settings, such as `Eastern Time (US & Canada)` or `London`. */
		time_zone?: string | null;
		/** An HTTPS URL that subscribers are sent to after confirming a double opt-in. Send an empty string to clear it. */
		opt_in_redirect_url?: string | null;
		/** Whether new subscribers must confirm their email address before they are subscribed. */
		double_opt_in?: boolean | null;
		/** Whether to hide beehiiv branding from the publication. Turning it on requires a plan that includes private branding. */
		private_branding?: boolean | null;
		/** Whether a subscriber is unsubscribed from the publication when they turn off all of its lists. */
		unsubscribe_when_all_lists_off?: boolean | null;
		/** The category tags of the publication, up to 3. Replaces the current tags. */
		tags?: Array<string> | null;
		/** The URL of an image to upload as the publication's logo. */
		logo_url?: string | null;
		/** The email address that replies to the publication's emails go to. */
		reply_to_address?: string | null;
	};
	'referralProgram.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Pagination returns the results in pages. Each page contains the number of results specified by the `limit` (default: 10).<br>If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
	};
	'reusableBlocks.create': {
		/** Whether the block is a header, a footer, or content placed inside a post. */
		kind: BeehiivReusableBlockKindInput;
		/** The name of the reusable block. Must be unique within the workspace. */
		name: string;
		/** The description of the reusable block. */
		description?: string | null;
		/** The structured content of a body or footer block. Cannot be combined with a non-empty `body_content`. Blocks that need a publication are refused; see the endpoint description. Not accepted on header blocks. */
		blocks?: Array<BeehiivBlockInput> | null;
		/** The content of a body or footer block, as a single raw HTML string. The HTML is wrapped in an `htmlSnippet` block internally. Note that `<style>` and `<link>` tags are removed during sanitization, so use inline styles for all visual styling. Cannot be combined with non-empty `blocks`. Not… */
		body_content?: string | null;
		/** The URL of an image to download and use as a header block's image. Only accepted on header blocks. */
		header_image_url?: string | null;
	};
	'reusableBlocks.delete': {
		/** The prefixed ID of the reusable block object */
		reusableBlockId: BeehiivReusableBlockIdInput;
	};
	'reusableBlocks.get': {
		/** The prefixed ID of the reusable block object */
		reusableBlockId: BeehiivReusableBlockIdInput;
	};
	'reusableBlocks.list': {
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** **Cursor-based pagination (recommended)**: Use this opaque cursor token to fetch the next page of results. When provided, pagination will use cursor-based method which is more efficient and consistent than offset-based pagination. */
		cursor?: string | null;
		/** **Offset-based pagination (deprecated)**: Page number for offset-based pagination. Please migrate to cursor-based pagination using the `cursor` parameter. If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
		/** Only return blocks of these kinds. Defaults to every kind. */
		'kind[]'?: Array<BeehiivReusableBlockKindInput | null>;
		/** Filter blocks by whether they have been archived. Defaults to `active`. */
		status?: BeehiivReusableBlockStatusFilterInput | null;
	};
	'reusableBlocks.publish': {
		/** The prefixed ID of the reusable block object */
		reusableBlockId: BeehiivReusableBlockIdInput;
	};
	'reusableBlocks.update': {
		/** The prefixed ID of the reusable block object */
		reusableBlockId: BeehiivReusableBlockIdInput;
		/** The name of the reusable block. Must be unique within the workspace. */
		name?: string | null;
		/** The description of the reusable block. */
		description?: string | null;
		/** The structured content of a body or footer block. Replaces the block's content, and an empty list clears it. Cannot be combined with a non-empty `body_content`. Blocks that need a publication are refused; see the endpoint description. Not accepted on header blocks. */
		blocks?: Array<BeehiivBlockInput> | null;
		/** The content of a body or footer block, as a single raw HTML string. The HTML is wrapped in an `htmlSnippet` block internally. Note that `<style>` and `<link>` tags are removed during sanitization, so use inline styles for all visual styling. Replaces the block's content, and an empty string… */
		body_content?: string | null;
		/** The URL of an image to download and use as a header block's image. Only accepted on header blocks. An empty string removes the image, including one drawn from a publication field. */
		header_image_url?: string | null;
		/** Set to `archived` to archive the block, or `active` to restore it. */
		status?: BeehiivReusableBlockStatusInput | null;
	};
	'segments.create': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** A unique name for the segment that does not already exist in the publication. */
		name: string;
		input: BeehiivSegmentSubscriptionInputInput;
	};
	'segments.delete': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the segment object */
		segmentId: BeehiivSegmentIdInput;
	};
	'segments.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the segment object */
		segmentId: BeehiivSegmentIdInput;
		/** Optionally expand the response to include additional data. <br> `stats` - Requests the most recently calculated statistics for a segment. <br> Segment stats are recalculated once daily around 7 a.m. UTC for dynamic segments, but can be manually recalculated at any time in the dashboard. Manual… */
		'expand[]'?: Array<BeehiivSegmentsExpandItemsInput> | null;
	};
	'segments.getExpandedResults': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the segment object */
		segmentId: BeehiivSegmentIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Pagination returns the results in pages. Each page contains the number of results specified by the `limit` (default: 10).<br>If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
	};
	'segments.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** Optionally filter the results by the segment's type. */
		type?: BeehiivSegmentTypeInput | null;
		/** Optionally filter the results by the segment's status. */
		status?: BeehiivSegmentRequestStatusInput | null;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Pagination returns the results in pages. Each page contains the number of results specified by the `limit` (default: 10).<br>If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
		/** The field that the results are sorted by. Defaults to created<br> `created` - The time in which the segment was first created.<br> `last_calculated` - The time that the segment last completed calculation. Measured in seconds since the Unix epoch. */
		order_by?: BeehiivSegmentOrderByInput | null;
		/** The direction that the results are sorted in. Defaults to asc<br> `asc` - Ascending, sorts from smallest to largest.<br> `desc` - Descending, sorts from largest to smallest. */
		direction?: BeehiivRequestDirectionInput | null;
		/** Optionally expand the response to include additional data. <br> `stats` - Requests the most recently calculated statistics for a segment. <br> Segment stats are recalculated once daily around 7 a.m. UTC for dynamic segments, but can be manually recalculated at any time in the dashboard. Manual… */
		'expand[]'?: Array<BeehiivSegmentsExpandItemsInput> | null;
	};
	'segments.listMembers': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the segment object */
		segmentId: BeehiivSegmentIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Pagination returns the results in pages. Each page contains the number of results specified by the `limit` (default: 10).<br>If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
		/** Optionally expand the response to include additional data. <br> `stats` - Returns statistics about the subscription(s). <br> `custom_fields` - Returns custom field values set on the subscription. <br> `referrals` - Returns referrals made by the subscription. <br> `tags` - Returns tags associated… */
		'expand[]'?: Array<BeehiivSegmentMembersExpandItemsInput> | null;
	};
	'segments.recalculate': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the segment object */
		segmentId: BeehiivSegmentIdInput;
	};
	'subscriptionTags.add': {
		publicationId: BeehiivPublicationIdInput;
		subscriptionId: BeehiivSubscriptionIdInput;
		/** Tags that can be used to group subscribers */
		tags?: Array<string> | null;
	};
	'subscriptionTags.remove': {
		publicationId: BeehiivPublicationIdInput;
		subscriptionId: BeehiivSubscriptionIdInput;
		/** Tags to remove from the subscriber */
		tags?: Array<string> | null;
	};
	'subscriptions.create': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The email address of the subscription. */
		email: string;
		/** Whether or not to reactivate the subscription if they have already unsubscribed. This option should be used only if the subscriber is knowingly resubscribing. */
		reactivate_existing?: boolean | null;
		send_welcome_email?: boolean | null;
		/** The source of the subscription. */
		utm_source?: string | null;
		/** The medium of the subscription */
		utm_medium?: string | null;
		/** The acquisition campaign of the subscription */
		utm_campaign?: string | null;
		/** The acquisition term; typically the keyword or search term */
		utm_term?: string | null;
		/** The acquisition content; typically used for A/B testing or ad variations */
		utm_content?: string | null;
		/** The website that the subscriber was referred from */
		referring_site?: string | null;
		/** This should be a subscribers referral_code. This gives referral credit for the new subscription. */
		referral_code?: string | null;
		/** The custom fields must already exist for the publication. Any new custom fields here will be discarded. */
		custom_fields?: Array<BeehiivCustomFieldValueInput> | null;
		/** Override the publication's default double opt-in settings for this subscription. Possible values are: - "on" — The subscriber will receive a double opt-in confirmation email and will need to confirm their subscription prior to being marked as active. - "off" — The subscriber will be marked as… */
		double_opt_override?: BeehiivDoubleOptOverrideInput | null;
		/** The tier for this subscription. */
		tier?: BeehiivSubscriptionsCreateRequestTierInput | null;
		/** An array of premium tier names to assign to this subscription. When provided, the subscription will be assigned to premium tiers matching these names. Can be combined with `premium_tier_ids` to include tiers from both (duplicates are removed). Takes precedence over the `tier` parameter. */
		premium_tiers?: Array<string> | null;
		/** An array of premium tier IDs to assign to this subscription. When provided, the subscription will be assigned to these specific premium tiers. Can be combined with `premium_tiers` to include tiers from both (duplicates are removed). Takes precedence over the `tier` parameter. */
		premium_tier_ids?: Array<string> | null;
		/** The Stripe customer ID for this subscription. */
		stripe_customer_id?: BeehiivOptionalStripeCustomerIdInput | null;
		/** Enroll the subscriber into automations after their subscription has been created. Requires the automations to have an active *Add by API* trigger. */
		automation_ids?: Array<string> | null;
		/** An array of newsletter list prefixed IDs to subscribe the new subscription to. The newsletter lists must belong to the same publication. */
		newsletter_list_ids?: Array<string> | null;
		/** When true, the subscriber will not be auto-subscribed to newsletter lists configured with auto-subscribe. Defaults to false. */
		skip_newsletter_list_auto_subscribe?: boolean | null;
		/** The prefixed ID of a complimentary access object to apply to this subscription. The complimentary access must belong to the same publication. */
		complimentary_gift_id?: BeehiivComplimentaryAccessIdInput | null;
	};
	'subscriptions.delete': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the subscription object */
		subscriptionId: BeehiivSubscriptionIdInput;
	};
	'subscriptions.getByEmail': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The ID of the subscriber object */
		email: string;
		/** Optional list of expandable objects.<br>`subscription_premium_tiers ` - Returns an array of tiers the subscription is associated with.<br>`referrals` - Returns an array of subscriptions with limited data - `id`, `email`, and `status`. These are the subscriptions that were referred by this… */
		'expand[]'?: Array<BeehiivSubscriptionsGetRequestExpandItemInput | null>;
	};
	'subscriptions.getById': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the subscription object */
		subscriptionId: BeehiivSubscriptionIdInput;
		/** Optional list of expandable objects.<br>`subscription_premium_tiers` - Returns an array of tiers the subscription is associated with.<br>`referrals` - Returns an array of subscriptions with limited data - `id`, `email`, and `status`. These are the subscriptions that were referred by this… */
		'expand[]'?: Array<BeehiivSubscriptionsGetRequestExpandItemInput | null>;
	};
	'subscriptions.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** Optional list of expandable objects.<br>`subscription_premium_tiers ` - Returns an array of tiers the subscription is associated with.<br>`referrals` - Returns an array of subscriptions with limited data - `id`, `email`, and `status`. These are the subscriptions that were referred by this… */
		'expand[]'?: Array<BeehiivSubscriptionsListRequestExpandItemInput | null>;
		/** Optionally filter the results by a status */
		status?: BeehiivSubscriptionsListRequestStatusInput | null;
		/** Optionally filter the results by a their tier */
		tier?: BeehiivSubscriptionsListRequestTierInput | null;
		/** Optionally filter the results by one or multiple premium tiers */
		'premium_tiers[]'?: Array<string | null>;
		/** Optionally filter the results by one or multiple premium tier ids */
		'premium_tier_ids[]'?: Array<string | null>;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** **Cursor-based pagination (recommended)**: Use this opaque cursor token to fetch the next page of results. When provided, pagination will use cursor-based method which is more efficient and consistent than offset-based pagination. See the [Pagination Guide](/welcome/pagination) for more details. */
		cursor?: string | null;
		/** **Offset-based pagination (deprecated)**: Page number for offset-based pagination. This method is deprecated and limited to 100 pages maximum. Please migrate to cursor-based pagination using the `cursor` parameter. If not specified, results 1-10 from page 1 will be returned. See the [Pagination… */
		page?: number | null;
		/** Optional email address to find a subscription.<br>This param must be an exact match and is case insensitive. */
		email?: string | null;
		/** The field that the results are sorted by. Defaults to created<br> `created` - The time in which the subscription was first created.<br> */
		order_by?: BeehiivSubscriptionsListRequestOrderByInput | null;
		/** The direction that the results are sorted in. Defaults to asc<br> `asc` - Ascending, sorts from smallest to largest.<br> `desc` - Descending, sorts from largest to smallest. */
		direction?: BeehiivRequestDirectionInput | null;
		/** Optional date entry (in the format YYYY/MM/DD) that filters returned subscriptions by their creation date. */
		creation_date?: string | null;
	};
	'subscriptions.update': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the subscription object */
		subscriptionId: BeehiivSubscriptionIdInput;
		/** Optional parameter to set the tier for this subscription. */
		tier?: BeehiivSubscriptionsPutRequestSubscriptionsItemTierInput | null;
		/** An array of premium tier IDs to assign to this subscription. When provided, the subscription will be assigned to these specific premium tiers. Can be combined with `premium_tiers` to include tiers from both (duplicates are removed). Takes precedence over the `tier` parameter. */
		premium_tier_ids?: Array<string> | null;
		/** An array of premium tier names to assign to this subscription. When provided, the subscription will be assigned to premium tiers matching these names. Can be combined with `premium_tier_ids` to include tiers from both (duplicates are removed). Takes precedence over the `tier` parameter. */
		premium_tiers?: Array<string> | null;
		/** The new email address for the subscription */
		email?: string | null;
		/** The Stripe Customer ID of the subscription (not required) */
		stripe_customer_id?: BeehiivOptionalStripeCustomerIdInput | null;
		/** A boolean value specifying whether to unsubscribe this subscription from the publication (not required) */
		unsubscribe?: boolean | null;
		/** An array of custom field objects to update */
		custom_fields?: Array<BeehiivSubscriptionsPutRequestSubscriptionsItemCustomFieldsItemInput> | null;
		/** An array of newsletter list prefixed IDs to subscribe this subscription to. Adds to the subscription's existing list memberships; it does not replace them. The newsletter lists must belong to the same publication. Cannot be combined with `unsubscribe`. */
		newsletter_list_ids?: Array<string> | null;
		/** An array of newsletter list prefixed IDs to unsubscribe this subscription from. Unsubscribing from a list the subscription is not on is a no-op. The newsletter lists must belong to the same publication, and the same list cannot appear in `newsletter_list_ids`. */
		unsubscribe_newsletter_list_ids?: Array<string> | null;
		/** The prefixed ID of a complimentary access object to apply to this subscription. The complimentary access must belong to the same publication. */
		complimentary_gift_id?: BeehiivComplimentaryAccessIdInput | null;
	};
	'subscriptions.updateByEmail': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The email of the subscription object */
		email: string;
		/** Optional parameter to set the tier for this subscription. */
		tier?: BeehiivSubscriptionsPutRequestSubscriptionsItemTierInput | null;
		/** An array of premium tier IDs to assign to this subscription. When provided, the subscription will be assigned to these specific premium tiers. Can be combined with `premium_tiers` to include tiers from both (duplicates are removed). Takes precedence over the `tier` parameter. */
		premium_tier_ids?: Array<string> | null;
		/** An array of premium tier names to assign to this subscription. When provided, the subscription will be assigned to premium tiers matching these names. Can be combined with `premium_tier_ids` to include tiers from both (duplicates are removed). Takes precedence over the `tier` parameter. */
		premium_tiers?: Array<string> | null;
		/** The Stripe Customer ID of the subscription (not required) */
		stripe_customer_id?: BeehiivOptionalStripeCustomerIdInput | null;
		/** A boolean value specifying whether to unsubscribe this subscription from the publication (not required) */
		unsubscribe?: boolean | null;
		/** An array of custom field objects to update */
		custom_fields?: Array<BeehiivSubscriptionsPutRequestSubscriptionsItemCustomFieldsItemInput> | null;
		/** An array of newsletter list prefixed IDs to subscribe this subscription to. Adds to the subscription's existing list memberships; it does not replace them. The newsletter lists must belong to the same publication. Cannot be combined with `unsubscribe`. */
		newsletter_list_ids?: Array<string> | null;
		/** An array of newsletter list prefixed IDs to unsubscribe this subscription from. Unsubscribing from a list the subscription is not on is a no-op. The newsletter lists must belong to the same publication, and the same list cannot appear in `newsletter_list_ids`. */
		unsubscribe_newsletter_list_ids?: Array<string> | null;
		/** The prefixed ID of a complimentary access object to apply to this subscription. The complimentary access must belong to the same publication. */
		complimentary_gift_id?: BeehiivComplimentaryAccessIdInput | null;
	};
	'tiers.create': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		name: string;
		description?: string | null;
		prices_attributes?: Array<BeehiivTierPricesAttributesItemInput> | null;
	};
	'tiers.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the tier object */
		tierId: BeehiivTierIdInput;
		/** Optional list of expandable objects.<br>`stats` - Returns statistics about the tier(s).<br>`prices` - Returns prices for the tier(s). */
		'expand[]'?: Array<string | null>;
	};
	'tiers.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** Optional list of expandable objects.<br>`stats` - Returns statistics about the tier(s).<br>`prices` - Returns prices for the tier(s). */
		'expand[]'?: Array<string | null>;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
		/** Pagination returns the results in pages. Each page contains the number of results specified by the `limit` (default: 10).<br>If not specified, results 1-10 from page 1 will be returned. */
		page?: number | null;
		/** The direction that the results are sorted in. Defaults to asc<br> `asc` - Ascending, sorts from smallest to largest.<br> `desc` - Descending, sorts from largest to smallest. */
		direction?: BeehiivRequestDirectionInput | null;
	};
	'tiers.update': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the tier object */
		tierId: BeehiivTierIdInput;
		name?: string | null;
		description?: string | null;
		prices_attributes?: Array<BeehiivUpdateTierPriceRequestInput> | null;
	};
	'webhooks.create': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The webhook URL to send events to. */
		url: string;
		/** The types of events the webhook will receive. */
		event_types: Array<BeehiivWebhookEventTypeInput>;
		/** A description of the webhook. */
		description?: string | null;
	};
	'webhooks.delete': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the webhook object */
		endpointId: BeehiivEndpointIdInput;
	};
	'webhooks.get': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the webhook object */
		endpointId: BeehiivEndpointIdInput;
	};
	'webhooks.list': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** A limit on the number of objects to be returned. The limit can range between 1 and 100, and the default is 10. */
		limit?: number | null;
	};
	'webhooks.update': {
		/** The prefixed ID of the publication object */
		publicationId: BeehiivPublicationIdInput;
		/** The prefixed ID of the webhook object */
		endpointId: BeehiivEndpointIdInput;
		/** The types of events the webhook will receive. */
		event_types?: Array<BeehiivWebhookEventTypeInput> | null;
		/** A description of the webhook. */
		description?: string | null;
	};
	'workspaces.getPermissions': Record<string, never>;
	'workspaces.identify': Record<string, never>;
	'workspaces.listPublicationsBySubscriptionEmail': {
		/** The email address to search for subscriptions */
		email: string;
		/** Optionally expand the results by adding additional information. <br>`subscription` - Returns the full Subscription object for the email address in each publication. <br>`publication` - Returns the full Publication object instead of just ID and name. <br>`subscription_custom_fields` - Returns… */
		expand?: Array<Array<BeehiivPublicationsBySubscriptionEmailRequestExpandItemInput> | null>;
	};
};

export type BeehiivOperationOutputs = {
	'adNetworkOffers.accept': BeehiivAdOfferCreateResponse;
	'adNetworkOffers.list': BeehiivAdOffersGetResponse;
	'adNetworkOffers.listAdvertisements': BeehiivAdOfferAdvertisementsGetResponse;
	'adNetworkReports.getAccountSummary': BeehiivAdNetworkReportSummary;
	'adNetworkReports.getSummary': BeehiivAdNetworkReportSummary;
	'adNetworkReports.list': BeehiivAdNetworkReportsGetResponse;
	'advertisementOpportunities.list': BeehiivAdvertisementOpportunitiesGetResponse;
	'authors.get': BeehiivAuthorsGetResponse;
	'authors.list': BeehiivAuthorsListResponse;
	'automationJourneys.enroll': BeehiivAutomationJourneysResponse;
	'automationJourneys.get': BeehiivAutomationJourneysResponse;
	'automationJourneys.list': BeehiivAutomationJourneysIndexResponse;
	'automations.get': BeehiivAutomationsGetResponse;
	'automations.list': BeehiivAutomationsListResponse;
	'automations.listEmails': BeehiivAutomationEmailsListResponse;
	'bulkSubscriptionUpdates.get': BeehiivBulkSubscriptionUpdatesGetResponse;
	'bulkSubscriptionUpdates.list': BeehiivBulkSubscriptionUpdatesListResponse;
	'bulkSubscriptionUpdates.updateMany': BeehiivSubscriptionsPatchResponse;
	'bulkSubscriptionUpdates.updateStatus': {
		/** Beehiiv accepted the call; it answered with no body. */
		success: true;
	};
	'bulkSubscriptions.create': BeehiivBulkSubscriptionCreateResponse;
	'complimentaryAccess.get': BeehiivComplimentaryAccessResponse;
	'complimentaryAccess.list': BeehiivIndexComplimentaryAccessResponse;
	'conditionSets.get': BeehiivConditionSetShowResponse;
	'conditionSets.list': BeehiivConditionSetsListResponse;
	'contentTags.create': BeehiivContentTagResponse;
	'contentTags.delete': {
		/** Beehiiv accepted the call; it answered with no body. */
		success: true;
	};
	'contentTags.list': BeehiivContentTagsListResponse;
	'contentTags.update': BeehiivContentTagResponse;
	'customFields.create': BeehiivCustomFieldResponse;
	'customFields.delete': {
		/** Beehiiv accepted the call; it answered with no body. */
		success: true;
	};
	'customFields.get': BeehiivCustomFieldResponse;
	'customFields.list': BeehiivCustomFieldIndexResponse;
	'customFields.update': BeehiivCustomFieldResponse;
	'dataDeletion.create': BeehiivDataDeletionRequestResponse;
	'dataDeletion.get': BeehiivDataDeletionRequestResponse;
	'dataDeletion.list': BeehiivDataDeletionRequestIndexResponse;
	'engagements.list': BeehiivPublicationEngagementsResponse;
	'exports.createSubscriptionExport': BeehiivSubscriptionExportsCreateResponse;
	'exports.getSubscriptionExport': BeehiivSubscriptionExportsGetResponse;
	'exports.listSubscriptionExports': BeehiivSubscriptionExportsListResponse;
	'newsletterListSubscriptions.create': BeehiivNewsletterListSubscriptionResponse;
	'newsletterListSubscriptions.get': BeehiivNewsletterListSubscriptionResponse;
	'newsletterListSubscriptions.getImport': BeehiivNewsletterListSubscriberImportResponse;
	'newsletterListSubscriptions.importMany': BeehiivNewsletterListSubscriberImportResponse;
	'newsletterListSubscriptions.list': BeehiivNewsletterListSubscriptionIndexResponse;
	'newsletterListSubscriptions.update': BeehiivNewsletterListSubscriptionResponse;
	'newsletterListSubscriptions.updateBySubscriptionId': BeehiivNewsletterListSubscriptionResponse;
	'newsletterLists.create': BeehiivNewsletterListResponse;
	'newsletterLists.delete': BeehiivNewsletterListDeleteResponse;
	'newsletterLists.get': BeehiivNewsletterListResponse;
	'newsletterLists.list': BeehiivNewsletterListIndexResponse;
	'newsletterLists.update': BeehiivNewsletterListResponse;
	'oauthUsers.identify': BeehiivUserIdentifyResponse;
	'paidRecommendationsApplications.accept': BeehiivPaidRecommendationPartnershipResponse;
	'paidRecommendationsApplications.get': BeehiivPaidRecommendationApplicationResponse;
	'paidRecommendationsApplications.list': BeehiivPaidRecommendationApplicationsListResponse;
	'paidRecommendationsApplications.reject': BeehiivPaidRecommendationApplicationResponse;
	'paidRecommendationsAutoAcceptSettings.get': BeehiivPaidRecommendationsAutoAcceptSettingsResponse;
	'paidRecommendationsAutoAcceptSettings.update': BeehiivPaidRecommendationsAutoAcceptSettingsResponse;
	'paidRecommendationsInvites.create': BeehiivPaidRecommendationsInviteResponse;
	'paidRecommendationsInvites.delete': {
		/** Beehiiv accepted the call; it answered with no body. */
		success: true;
	};
	'paidRecommendationsInvites.list': BeehiivPaidRecommendationsInviteListResponse;
	'paidRecommendationsOffers.archive': BeehiivPaidRecommendationsOfferResponse;
	'paidRecommendationsOffers.create': BeehiivPaidRecommendationsOfferResponse;
	'paidRecommendationsOffers.get': BeehiivPaidRecommendationsOfferResponse;
	'paidRecommendationsOffers.list': BeehiivPaidRecommendationsOfferListResponse;
	'paidRecommendationsOffers.pause': BeehiivPaidRecommendationsOfferResponse;
	'paidRecommendationsOffers.resume': BeehiivPaidRecommendationsOfferResponse;
	'paidRecommendationsOffers.update': BeehiivPaidRecommendationsOfferResponse;
	'paidRecommendationsPartnerships.end': BeehiivPaidRecommendationPartnershipResponse;
	'paidRecommendationsPartnerships.get': BeehiivPaidRecommendationPartnershipResponse;
	'paidRecommendationsPartnerships.list': BeehiivPaidRecommendationPartnershipsListResponse;
	'paidRecommendationsPartnerships.pause': BeehiivPaidRecommendationPartnershipResponse;
	'paidRecommendationsPartnerships.resume': BeehiivPaidRecommendationPartnershipResponse;
	'paidRecommendationsReports.get': BeehiivPaidRecommendationPartnerReportResponse;
	'paidRecommendationsReports.list': BeehiivPaidRecommendationReportsListResponse;
	'paidRecommendationsWallet.get': BeehiivPaidRecommendationsWalletGetResponse;
	'podcasts.get': BeehiivPodcastShowGetResponse;
	'podcasts.getEpisode': BeehiivPodcastEpisodeGetResponse;
	'podcasts.getPrivateFeed': BeehiivPodcastPrivateFeedGetResponse;
	'podcasts.getPrivateFeedByEmail': BeehiivPodcastPrivateFeedGetResponse;
	'podcasts.list': BeehiivPodcastShowsListResponse;
	'podcasts.listEpisodes': BeehiivPodcastEpisodesListResponse;
	'podcasts.sendPrivateFeedEmail': BeehiivPodcastPrivateFeedGetResponse;
	'podcasts.sendPrivateFeedEmailByEmail': BeehiivPodcastPrivateFeedGetResponse;
	'polls.get': BeehiivPollShowResponse;
	'polls.list': BeehiivPollsListResponse;
	'polls.listResponses': BeehiivPollResponsesListResponse;
	'postContentTags.add': BeehiivPostContentTagsCreateResponse;
	'postContentTags.remove': {
		/** Beehiiv accepted the call; it answered with no body. */
		success: true;
	};
	'postTemplates.create': BeehiivPostTemplateShowResponse;
	'postTemplates.createWorkspace': BeehiivWorkspacePostTemplateShowResponse;
	'postTemplates.get': BeehiivPostTemplateShowResponse;
	'postTemplates.getWorkspace': BeehiivWorkspacePostTemplateShowResponse;
	'postTemplates.list': BeehiivPostTemplatesGetResponse;
	'postTemplates.listWorkspace': BeehiivWorkspacePostTemplatesListResponse;
	'postTemplates.update': BeehiivPostTemplateShowResponse;
	'posts.create': BeehiivPostsCreateResponse;
	'posts.delete':
		| BeehiivPostProcessing
		| {
				/** Beehiiv accepted the call; it answered with no body. */ success: true;
		  };
	'posts.get': BeehiivPostsGetResponse | BeehiivPostProcessing;
	'posts.getAggregateStats': BeehiivPostsAggregateStatsResponse;
	'posts.list': BeehiivPostsListResponse | BeehiivPostsContentProcessing;
	'posts.preview': BeehiivPostsPreviewResponse;
	'posts.sendTest': BeehiivPostsTestSendResponse;
	'posts.update': BeehiivPostsGetResponse | BeehiivPostProcessing;
	'publicationDuplicates.create': BeehiivPublicationDuplicatesCreateResponse;
	'publicationDuplicates.get': BeehiivPublicationDuplicatesGetResponse;
	'publicationFields.create': BeehiivPublicationFieldShowResponse;
	'publicationFields.get': BeehiivPublicationFieldShowResponse;
	'publicationFields.list': BeehiivPublicationFieldsListResponse;
	'publicationFields.listValues': BeehiivPublicationFieldValuesListResponse;
	'publicationFields.update': BeehiivPublicationFieldShowResponse;
	'publicationFields.updateValues': BeehiivPublicationFieldValuesAssignResponse;
	'publications.delete': BeehiivPublicationsDeleteResponse;
	'publications.get': BeehiivPublicationsGetResponse;
	'publications.list': BeehiivPublicationsListResponse;
	'publications.listTags': BeehiivPublicationTagsListResponse;
	'publications.update': BeehiivPublicationsUpdateResponse;
	'referralProgram.get': BeehiivReferralProgramGetResponse;
	'reusableBlocks.create': BeehiivReusableBlockShowResponse;
	'reusableBlocks.delete': {
		/** Beehiiv accepted the call; it answered with no body. */
		success: true;
	};
	'reusableBlocks.get': BeehiivReusableBlockShowResponse;
	'reusableBlocks.list': BeehiivReusableBlocksListResponse;
	'reusableBlocks.publish': BeehiivReusableBlockShowResponse;
	'reusableBlocks.update': BeehiivReusableBlockShowResponse;
	'segments.create': BeehiivSegmentShowResponse;
	'segments.delete': {
		/** Beehiiv accepted the call; it answered with no body. */
		success: true;
	};
	'segments.get': BeehiivSegmentShowResponse;
	'segments.getExpandedResults': BeehiivSegmentsGetResponse;
	'segments.list': BeehiivSegmentsListResponse;
	'segments.listMembers': BeehiivSegmentMembersResponse;
	'segments.recalculate': BeehiivSegmentRecalculateResponse;
	'subscriptionTags.add': BeehiivSubscriptionTagsCreateResponse;
	'subscriptionTags.remove': {
		/** Beehiiv accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.create': BeehiivSubscriptionResponse;
	'subscriptions.delete': {
		/** Beehiiv accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.getByEmail': BeehiivSubscriptionResponse;
	'subscriptions.getById': BeehiivSubscriptionResponse;
	'subscriptions.list': BeehiivSubscriptionsListResponse;
	'subscriptions.update': BeehiivSubscriptionResponse;
	'subscriptions.updateByEmail': BeehiivSubscriptionResponse;
	'tiers.create': BeehiivTierResponse;
	'tiers.get': BeehiivTierResponse;
	'tiers.list': BeehiivIndexTiersResponse;
	'tiers.update': BeehiivTierResponse;
	'webhooks.create': BeehiivWebhookResponse;
	'webhooks.delete': {
		/** Beehiiv accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': BeehiivWebhookResponse;
	'webhooks.list': BeehiivIndexWebhooksResponse;
	'webhooks.update': BeehiivWebhookResponse;
	'workspaces.getPermissions': BeehiivWorkspacePermissionsResponse;
	'workspaces.identify': BeehiivWorkspaceIdentifyResponse;
	'workspaces.listPublicationsBySubscriptionEmail': Array<BeehiivPublicationsBySubscriptionEmailResponseItem>;
};
