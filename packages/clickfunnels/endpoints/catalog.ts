// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';
import {
	addressesCountry_getAddressesCountriesOutput,
	addressesCountry_listAddressesCountriesOutput,
	addressesRegion_listAddressesCountriesRegionsOutput,
	appointmentsScheduledEvent_listOutput,
	blog_getOutput,
	blog_listOutput,
	blogsAuthor_getBlogAuthorOutput,
	blogsAuthor_listOutput,
	blogsCategory_getBlogCategoryOutput,
	blogsCategory_listBlogsCategoriesOutput,
	blogsPost_createBlogPostOutput,
	blogsPost_listOutput,
	blogsTag_createBlogTagOutput,
	blogsTag_listOutput,
	communitiesBan_createOutput,
	communitiesBan_listOutput,
	communitiesBansUnbanAction_createOutput,
	communitiesMembership_createOutput,
	communitiesMembership_listOutput,
	communitiesMembershipsAddToGroupAction_createOutput,
	communitiesMembershipsBanAction_createOutput,
	communitiesMembershipsExportAction_createOutput,
	communitiesMembershipsExportAction_listOutput,
	communitiesSpace_createOutput,
	communitiesSpace_listOutput,
	communitiesSpaceGroup_createOutput,
	communitiesSpaceGroup_listOutput,
	communitiesSpacesPost_createOutput,
	communitiesSpacesPost_listOutput,
	communitiesSpacesPostComment_createCommunitiesSpacesPostsCommentsOutput,
	communitiesSpacesPostComment_listCommunitiesSpacesPostsCommentsOutput,
	communitiesSpacesPostCommentLike_createCommunitiesSpacesPostsCommentsLikesOutput,
	communitiesSpacesPostCommentLike_listCommunitiesSpacesPostsCommentsLikesOutput,
	communitiesSpacesPostLike_createCommunitiesSpacesPostsLikesOutput,
	communitiesSpacesPostLike_listCommunitiesSpacesPostsLikesOutput,
	communitiesSpacesPostVideoEmbed_createCommunitiesSpacesPostsVideoEmbedsOutput,
	communitiesSpacesPostVideoEmbed_listCommunitiesSpacesPostsVideoEmbedsOutput,
	community_createCommunitiesOutput,
	community_listCommunitiesOutput,
	contact_createOutput,
	contact_listOutput,
	contactsAppliedTag_createOutput,
	contactsAppliedTag_listOutput,
	contactsBillingAddress_getOutput,
	contactsEnrollAction_createOutput,
	contactsEnrollAction_listOutput,
	contactsEvent_getOutput,
	contactsEvent_listOutput,
	contactsEventsNote_createOutput,
	contactsEventsNote_listOutput,
	contactsExportAction_createOutput,
	contactsExportAction_listOutput,
	contactsFilter_generateContactFilterOutput,
	contactsFilter_getContactFilterOutput,
	contactsRunWorkflowAction_createOutput,
	contactsRunWorkflowAction_listOutput,
	contactsSubscriptionChange_getOutput,
	contactsSubscriptionChange_listOutput,
	contactsTag_createOutput,
	contactsTag_listOutput,
	contactsTagAction_createOutput,
	contactsTagAction_listOutput,
	contactsUnsubscribeAction_createOutput,
	contactsUnsubscribeAction_listOutput,
	contactsUnsubscribedTopic_createOutput,
	contactsUnsubscribedTopic_listOutput,
	course_createOutput,
	course_listOutput,
	coursesEnrollment_createOutput,
	coursesEnrollment_listOutput,
	coursesLesson_createOutput,
	coursesLesson_listOutput,
	coursesLessonCompletion_createOutput,
	coursesLessonCompletion_listOutput,
	coursesSection_createOutput,
	coursesSection_listOutput,
	coursesSectionsPublishAction_createOutput,
	coursesSectionsPublishAction_listOutput,
	discount_createOutput,
	discount_listOutput,
	domain_getOutput,
	domain_listOutput,
	download_createOutput,
	download_listOutput,
	emailsAddress_createOutput,
	emailsAddress_listOutput,
	emailsBroadcast_createOutput,
	emailsBroadcast_getEmailsBroadcastSentContentOutput,
	emailsBroadcast_getEmailsBroadcastStatsOutput,
	emailsBroadcast_listOutput,
	emailsBroadcast_sendTestOutput,
	emailsBroadcastsSendAction_createOutput,
	emailsBroadcastsSendAction_listOutput,
	emailsDomain_createOutput,
	emailsDomain_listOutput,
	emailsSettings_getOutput,
	emailsTemplate_createOutput,
	emailsTemplate_listOutput,
	emailsTopic_createOutput,
	emailsTopic_listOutput,
	form_createOutput,
	form_listOutput,
	formSubmission_getOutput,
	formSubmission_listOutput,
	formsField_createOutput,
	formsField_listOutput,
	formsField_reorderOutput,
	formsFieldSet_createOutput,
	formsFieldSet_listOutput,
	formsFieldsOption_createOutput,
	formsFieldsOption_listOutput,
	formsSubmission_createOutput,
	formsSubmission_listOutput,
	formsSubmissionsAnswer_createOutput,
	formsSubmissionsAnswer_listOutput,
	fulfillment_createOutput,
	fulfillment_listOutput,
	fulfillmentsLocation_createOutput,
	fulfillmentsLocation_listOutput,
	funnel_createOutput,
	funnel_getFunnelStatsOutput,
	funnel_getFunnelStructureOutput,
	funnel_listOutput,
	funnelsCloneAction_createOutput,
	funnelsCloneAction_listOutput,
	funnelsConditionalSplitStep_createFunnelConditionalSplitStepOutput,
	funnelsConditionalSplitStep_listFunnelConditionalSplitStepsOutput,
	funnelsSplitTestStep_createFunnelSplitTestStepOutput,
	funnelsSplitTestStep_listFunnelSplitTestStepsOutput,
	image_createOutput,
	image_listOutput,
	order_createOutput,
	order_listOutput,
	ordersAppliedTag_createOutput,
	ordersAppliedTag_listOutput,
	ordersInvoice_createOutput,
	ordersInvoice_listOutput,
	ordersInvoicesRestock_getRestockOutput,
	ordersInvoicesRestock_listRestocksOutput,
	ordersLineItemsChange_previewOutput,
	ordersTransaction_getOutput,
	ordersTransaction_listOutput,
	page_createOutput,
	page_getPageCustomHtmlOutput,
	page_getPageStatsOutput,
	page_listOutput,
	page_listPageElementsOutput,
	page_updatePageElementOutput,
	page_updatePageElementsOutput,
	product_createOutput,
	product_listOutput,
	productsCollection_createOutput,
	productsCollection_listOutput,
	productsPrice_getOutput,
	productsPrice_listOutput,
	productsPricesChangeOption_listOutput,
	productsVariant_createOutput,
	productsVariant_listOutput,
	refineFilter_createWorkspaceOutput,
	refineFilter_listWorkspaceOutput,
	salesOpportunitiesNote_createOutput,
	salesOpportunitiesNote_listOutput,
	salesOpportunity_createSalesOpportunitiesOutput,
	salesOpportunity_listSalesOpportunitiesOutput,
	salesPipeline_createOutput,
	salesPipeline_listOutput,
	salesPipelinesStage_createOutput,
	salesPipelinesStage_listOutput,
	segment_createOutput,
	segment_listOutput,
	shippingAddress_createOutput,
	shippingAddress_listOutput,
	shippingLocationGroup_getOutput,
	shippingLocationGroup_listOutput,
	shippingPackage_createOutput,
	shippingPackage_listOutput,
	shippingProfile_createOutput,
	shippingProfile_listOutput,
	shippingRate_createOutput,
	shippingRate_listOutput,
	shippingZone_createOutput,
	shippingZone_listOutput,
	site_getOutput,
	store_createOutput,
	store_listOutput,
	style_listOutput,
	surveyWorkflow_getOutput,
	surveyWorkflow_listOutput,
	surveyWorkflowRun_getSurveyWorkflowsRunsOutput,
	surveyWorkflowRun_listSurveyWorkflowsRunsOutput,
	team_fetchOutput,
	team_listOutput,
	theme_getOutput,
	theme_listOutput,
	urlRedirect_createOutput,
	urlRedirect_getUrlRedirectAvailabilityOutput,
	urlRedirect_getUrlRedirectStatsOutput,
	urlRedirect_listOutput,
	user_fetchMyOutput,
	user_fetchOutput,
	user_listOutput,
	video_createOutput,
	video_listOutput,
	webhooksIncomingExternalPurchaseEndpoint_getOutput,
	webhooksIncomingExternalPurchaseEndpoint_listOutput,
	webhooksIncomingExternalPurchaseProductMapping_createOutput,
	webhooksIncomingExternalPurchaseProductMapping_listOutput,
	webhooksOutgoingEndpoint_createOutput,
	webhooksOutgoingEndpoint_listOutput,
	webhooksOutgoingEvent_getOutput,
	webhooksOutgoingEvent_listOutput,
	webhooksOutgoingEventType_listOutput,
	workflow_createOutput,
	workflow_getWorkflowStructureOutput,
	workflow_listOutput,
	workflowsRun_createWorkflowRunOutput,
	workflowsRun_listWorkflowRunsOutput,
	workflowsStep_createWorkflowStepOutput,
	workflowsStep_getWorkflowStepStatsOutput,
	workflowsStep_listWorkflowStepsOutput,
	workflowsTrigger_createWorkflowTriggerOutput,
	workflowsTrigger_listWorkflowTriggersOutput,
	workspace_getOutput,
	workspace_getWorkspaceStatsOutput,
	workspace_listOutput,
	workspacesAttributeValue_getOutput,
	workspacesAttributeValue_listOutput,
} from './outputs';

const operations = {
	'shippingAddress.list': define(
		'GET',
		'/contacts/{contact_id}/shipping/addresses',
		{
			contact_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: shippingAddress_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'shippingAddress.create': define(
		'POST',
		'/contacts/{contact_id}/shipping/addresses',
		{
			contact_id: z.string().min(1),
			body: z.strictObject({
				shipping_address: z.strictObject({
					first_name: z.string().nullable().optional(),
					last_name: z.string().nullable().optional(),
					organization_name: z.string().nullable().optional(),
					phone_number: z.string().nullable().optional(),
					default: z.boolean().optional(),
					address: z.strictObject({
						address_one: z.string(),
						address_two: z.string().nullable().optional(),
						city: z.string(),
						region: z.string().nullable().optional(),
						country_code: z.string(),
						postal_code: z.string().max(10),
					}),
				}),
			}),
		},
		shippingAddress_createOutput,
		{ body: true },
	),
	'shippingAddress.get': define(
		'GET',
		'/shipping/addresses/{id}',
		{ id: z.string().min(1) },
		shippingAddress_createOutput,
		{},
	),
	'shippingAddress.update': define(
		'PATCH',
		'/shipping/addresses/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				shipping_address: z.strictObject({
					first_name: z.string().nullable().optional(),
					last_name: z.string().nullable().optional(),
					organization_name: z.string().nullable().optional(),
					phone_number: z.string().nullable().optional(),
					default: z.boolean().optional(),
					address: z
						.strictObject({
							address_one: z.string().optional(),
							address_two: z.string().nullable().optional(),
							city: z.string().optional(),
							region: z.string().nullable().optional(),
							country_code: z.string().optional(),
							postal_code: z.string().max(10).optional(),
						})
						.optional(),
				}),
			}),
		},
		shippingAddress_createOutput,
		{ body: true },
	),
	'shippingAddress.remove': define(
		'DELETE',
		'/shipping/addresses/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'contactsBillingAddress.get': define(
		'GET',
		'/contacts/{contact_id}/billing_address',
		{ contact_id: z.string().min(1) },
		contactsBillingAddress_getOutput,
		{},
	),
	'contactsBillingAddress.create': define(
		'POST',
		'/contacts/{contact_id}/billing_address',
		{
			contact_id: z.string().min(1),
			body: z.strictObject({
				contacts_billing_address: z.strictObject({
					address_one: z.string(),
					address_two: z.string().nullable().optional(),
					city: z.string(),
					region: z.string().nullable().optional(),
					country_code: z.string(),
					postal_code: z.string().max(10),
				}),
			}),
		},
		contactsBillingAddress_getOutput,
		{ body: true },
	),
	'contactsBillingAddress.update': define(
		'PATCH',
		'/contacts/{contact_id}/billing_address',
		{
			contact_id: z.string().min(1),
			body: z.strictObject({
				contacts_billing_address: z.strictObject({
					address_one: z.string().optional(),
					address_two: z.string().nullable().optional(),
					city: z.string().optional(),
					region: z.string().nullable().optional(),
					country_code: z.string().optional(),
					postal_code: z.string().max(10).optional(),
				}),
			}),
		},
		contactsBillingAddress_getOutput,
		{ body: true },
	),
	'urlRedirect.list': define(
		'GET',
		'/workspaces/{workspace_id}/url_redirects',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: urlRedirect_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'urlRedirect.create': define(
		'POST',
		'/workspaces/{workspace_id}/url_redirects',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				url_redirect: z.strictObject({
					name: z.string().nullable().optional(),
					original_url: z.string().max(2048),
					second_url: z.string().max(2048).nullable().optional(),
					split_percentage: z.int().min(0).max(100).nullable().optional(),
					pixel_code: z.string().nullable().optional(),
					utm_source: z.string().nullable().optional(),
					utm_medium: z.string().nullable().optional(),
					utm_campaign: z.string().nullable().optional(),
					utm_term: z.string().nullable().optional(),
					utm_content: z.string().nullable().optional(),
					current_path: z.string().max(2048).nullable().optional(),
					domain_id: z.union([z.int(), z.string(), z.null()]).optional(),
					redirect_type: z.enum(['temporary', 'permanent']).optional(),
				}),
			}),
		},
		urlRedirect_createOutput,
		{ body: true },
	),
	'urlRedirect.get': define(
		'GET',
		'/url_redirects/{id}',
		{ id: z.string().min(1) },
		urlRedirect_createOutput,
		{},
	),
	'urlRedirect.update': define(
		'PATCH',
		'/url_redirects/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				url_redirect: z.strictObject({
					name: z.string().nullable().optional(),
					original_url: z.string().max(2048).optional(),
					second_url: z.string().max(2048).nullable().optional(),
					split_percentage: z.int().min(0).max(100).nullable().optional(),
					pixel_code: z.string().nullable().optional(),
					utm_source: z.string().nullable().optional(),
					utm_medium: z.string().nullable().optional(),
					utm_campaign: z.string().nullable().optional(),
					utm_term: z.string().nullable().optional(),
					utm_content: z.string().nullable().optional(),
					current_path: z.string().max(2048).nullable().optional(),
					domain_id: z.union([z.int(), z.string(), z.null()]).optional(),
					redirect_type: z.enum(['temporary', 'permanent']).optional(),
				}),
			}),
		},
		urlRedirect_createOutput,
		{ body: true },
	),
	'urlRedirect.remove': define(
		'DELETE',
		'/url_redirects/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'urlRedirect.getUrlRedirectAvailability': define(
		'GET',
		'/workspaces/{workspace_id}/url_redirects/availability',
		{
			workspace_id: z.string().min(1),
			current_path: z.string(),
			domain_id: z.string().optional(),
			url_redirect_id: z.string().optional(),
		},
		urlRedirect_getUrlRedirectAvailabilityOutput,
		{
			parameters: {
				current_path: { wire: 'current_path', in: 'query' },
				domain_id: { wire: 'domain_id', in: 'query' },
				url_redirect_id: { wire: 'url_redirect_id', in: 'query' },
			},
		},
	),
	'urlRedirect.getUrlRedirectStats': define(
		'GET',
		'/url_redirects/{url_redirect_id}/stats',
		{
			url_redirect_id: z.string().min(1),
			timerange_start: z.iso.datetime({ offset: true }).optional(),
			timerange_end: z.iso.datetime({ offset: true }).optional(),
		},
		urlRedirect_getUrlRedirectStatsOutput,
		{
			parameters: {
				timerange_start: { wire: 'timerange_start', in: 'query' },
				timerange_end: { wire: 'timerange_end', in: 'query' },
			},
		},
	),
	'team.list': define(
		'GET',
		'/teams',
		{
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({ data: team_listOutput, nextCursor: z.string().optional() }),
		{
			account: true,
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'team.fetch': define(
		'GET',
		'/teams/{id}',
		{ id: z.string().min(1) },
		team_fetchOutput,
		{ account: true },
	),
	'team.update': define(
		'PUT',
		'/teams/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				team: z.strictObject({
					name: z.string().optional(),
					time_zone: z.string().nullable().optional(),
					locale: z.enum(['en', 'ja']).optional(),
				}),
			}),
		},
		team_fetchOutput,
		{ account: true, body: true },
	),
	'user.list': define(
		'GET',
		'/users',
		{
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({ data: user_listOutput, nextCursor: z.string().optional() }),
		{
			account: true,
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'user.fetch': define(
		'GET',
		'/users/{id}',
		{ id: z.string().min(1) },
		user_fetchOutput,
		{ account: true },
	),
	'user.fetchMy': define('GET', '/me', {}, user_fetchMyOutput, {
		account: true,
	}),
	'workspace.list': define(
		'GET',
		'/teams/{team_id}/workspaces',
		{
			team_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at', 'name']).optional(),
		},
		z.object({ data: workspace_listOutput, nextCursor: z.string().optional() }),
		{
			account: true,
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'workspace.get': define(
		'GET',
		'/workspaces/{id}',
		{ id: z.string().min(1) },
		workspace_getOutput,
		{},
	),
	'workspace.update': define(
		'PUT',
		'/workspaces/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				workspace: z.strictObject({
					name: z.string().optional(),
					subdomain: z.string().optional(),
				}),
			}),
		},
		workspace_getOutput,
		{ body: true },
	),
	'site.get': define(
		'GET',
		'/workspaces/{workspace_id}/site',
		{
			workspace_id: z.string().min(1),
			expand: z
				.array(z.enum(['head_code', 'footer_code', 'markup']))
				.optional(),
		},
		site_getOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } } },
	),
	'site.update': define(
		'PUT',
		'/workspaces/{workspace_id}/site',
		{
			workspace_id: z.string().min(1),
			expand: z
				.array(z.enum(['head_code', 'footer_code', 'markup']))
				.optional(),
			body: z.strictObject({
				site: z.strictObject({
					name: z.string().optional(),
					head_code: z.string().nullable().optional(),
					head_code_mode: z.enum(['append', 'replace']).optional(),
					footer_code: z.string().nullable().optional(),
					footer_code_mode: z.enum(['append', 'replace']).optional(),
					homepage_id: z.string().optional(),
				}),
			}),
		},
		site_getOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } }, body: true },
	),
	'addressesCountry.listAddressesCountries': define(
		'GET',
		'/addresses/countries',
		{},
		addressesCountry_listAddressesCountriesOutput,
		{ account: true },
	),
	'addressesCountry.getAddressesCountries': define(
		'GET',
		'/addresses/countries/{id}',
		{ id: z.string().min(1) },
		addressesCountry_getAddressesCountriesOutput,
		{ account: true },
	),
	'addressesRegion.listAddressesCountriesRegions': define(
		'GET',
		'/addresses/countries/{country_id}/regions',
		{ country_id: z.string().min(1) },
		addressesRegion_listAddressesCountriesRegionsOutput,
		{ account: true },
	),
	'appointmentsScheduledEvent.list': define(
		'GET',
		'/workspaces/{workspace_id}/appointments/scheduled_events',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: appointmentsScheduledEvent_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'blog.list': define(
		'GET',
		'/workspaces/{workspace_id}/blogs',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({ data: blog_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'blog.get': define(
		'GET',
		'/blogs/{id}',
		{ id: z.string().min(1) },
		blog_getOutput,
		{},
	),
	'blog.update': define(
		'PATCH',
		'/blogs/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				blog: z.strictObject({
					name: z.string().optional(),
					seo_title: z.string().nullable().optional(),
					seo_description: z.string().nullable().optional(),
					seo_image_id: z.int().nullable().optional(),
					theme_id: z.int().nullable().optional(),
				}),
			}),
		},
		blog_getOutput,
		{ body: true },
	),
	'blogsPost.list': define(
		'GET',
		'/blogs/{blog_id}/posts',
		{
			blog_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			expand: z.array(z.enum(['markup'])).optional(),
		},
		z.object({ data: blogsPost_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				expand: { wire: 'expand[]', in: 'query' },
			},
			paginated: true,
		},
	),
	'blogsPost.createBlogPost': define(
		'POST',
		'/blogs/{blog_id}/posts',
		{
			blog_id: z.string().min(1),
			expand: z.array(z.enum(['markup'])).optional(),
			body: z.strictObject({
				blogs_post: z.strictObject({
					title: z.string().optional(),
					visibility: z
						.enum(['draft', 'public', 'members_only', 'scheduled'])
						.optional(),
					published_at: z.iso.datetime({ offset: true }).nullable().optional(),
					excerpt_content: z.string().nullable().optional(),
					seo_title: z.string().nullable().optional(),
					seo_description: z.string().nullable().optional(),
					image_id: z.int().nullable().optional(),
					markup: z.string().nullable().optional(),
					author_ids: z.array(z.int()).optional(),
					tag_ids: z.array(z.int()).optional(),
					category_ids: z.array(z.int()).optional(),
				}),
			}),
		},
		blogsPost_createBlogPostOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } }, body: true },
	),
	'blogsPost.getBlogPost': define(
		'GET',
		'/blogs/posts/{id}',
		{ id: z.string().min(1), expand: z.array(z.enum(['markup'])).optional() },
		blogsPost_createBlogPostOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } } },
	),
	'blogsPost.updateBlogPost': define(
		'PATCH',
		'/blogs/posts/{id}',
		{
			id: z.string().min(1),
			expand: z.array(z.enum(['markup'])).optional(),
			body: z.strictObject({
				blogs_post: z.strictObject({
					title: z.string().optional(),
					visibility: z
						.enum(['draft', 'public', 'members_only', 'scheduled'])
						.optional(),
					published_at: z.iso.datetime({ offset: true }).nullable().optional(),
					excerpt_content: z.string().nullable().optional(),
					seo_title: z.string().nullable().optional(),
					seo_description: z.string().nullable().optional(),
					image_id: z.int().nullable().optional(),
					markup: z.string().nullable().optional(),
					author_ids: z.array(z.int()).optional(),
					tag_ids: z.array(z.int()).optional(),
					category_ids: z.array(z.int()).optional(),
				}),
			}),
		},
		blogsPost_createBlogPostOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } }, body: true },
	),
	'blogsPost.deleteBlogPost': define(
		'DELETE',
		'/blogs/posts/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'blogsTag.list': define(
		'GET',
		'/blogs/{blog_id}/tags',
		{
			blog_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({ data: blogsTag_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'blogsTag.createBlogTag': define(
		'POST',
		'/blogs/{blog_id}/tags',
		{
			blog_id: z.string().min(1),
			body: z.strictObject({ blogs_tag: z.strictObject({ name: z.string() }) }),
		},
		blogsTag_createBlogTagOutput,
		{ body: true },
	),
	'blogsTag.getBlogTag': define(
		'GET',
		'/blogs/tags/{id}',
		{ id: z.string().min(1) },
		blogsTag_createBlogTagOutput,
		{},
	),
	'blogsCategory.listBlogsCategories': define(
		'GET',
		'/blogs/{blog_id}/categories',
		{
			blog_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: blogsCategory_listBlogsCategoriesOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'blogsCategory.getBlogCategory': define(
		'GET',
		'/blogs/categories/{id}',
		{ id: z.string().min(1) },
		blogsCategory_getBlogCategoryOutput,
		{},
	),
	'blogsAuthor.list': define(
		'GET',
		'/blogs/{blog_id}/authors',
		{
			blog_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: blogsAuthor_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'blogsAuthor.getBlogAuthor': define(
		'GET',
		'/blogs/authors/{id}',
		{ id: z.string().min(1) },
		blogsAuthor_getBlogAuthorOutput,
		{},
	),
	'contact.list': define(
		'GET',
		'/workspaces/{workspace_id}/contacts',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					email_address: z.string().optional(),
					id: z.string().optional(),
					tag_ids: z.string().optional(),
					is_active: z.boolean().optional(),
				})
				.optional(),
			stored_filter_id: z.string().optional(),
			stable_id: z.string().optional(),
			expand: z.array(z.enum(['email_engagement'])).optional(),
		},
		z.object({ data: contact_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
				stored_filter_id: { wire: 'stored_filter_id', in: 'query' },
				stable_id: { wire: 'stable_id', in: 'query' },
				expand: { wire: 'expand[]', in: 'query' },
			},
			paginated: true,
		},
	),
	'contact.create': define(
		'POST',
		'/workspaces/{workspace_id}/contacts',
		{
			workspace_id: z.string().min(1),
			expand: z.array(z.enum(['email_engagement'])).optional(),
			body: z.strictObject({
				contact: z.strictObject({
					email_address: z.string().nullable().optional(),
					first_name: z.string().nullable().optional(),
					last_name: z.string().nullable().optional(),
					phone_number: z.string().nullable().optional(),
					time_zone: z.string().nullable().optional(),
					fb_url: z.string().nullable().optional(),
					twitter_url: z.string().nullable().optional(),
					instagram_url: z.string().nullable().optional(),
					linkedin_url: z.string().nullable().optional(),
					website_url: z.string().nullable().optional(),
					tag_ids: z.array(z.int()).optional(),
					custom_attributes: z.record(z.string(), z.string()).optional(),
				}),
			}),
		},
		contact_createOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } }, body: true },
	),
	'contact.get': define(
		'GET',
		'/contacts/{id}',
		{
			id: z.string().min(1),
			expand: z.array(z.enum(['email_engagement'])).optional(),
		},
		contact_createOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } } },
	),
	'contact.update': define(
		'PUT',
		'/contacts/{id}',
		{
			id: z.string().min(1),
			expand: z.array(z.enum(['email_engagement'])).optional(),
			body: z.strictObject({
				contact: z.strictObject({
					email_address: z.string().nullable().optional(),
					first_name: z.string().nullable().optional(),
					last_name: z.string().nullable().optional(),
					phone_number: z.string().nullable().optional(),
					time_zone: z.string().nullable().optional(),
					fb_url: z.string().nullable().optional(),
					twitter_url: z.string().nullable().optional(),
					instagram_url: z.string().nullable().optional(),
					linkedin_url: z.string().nullable().optional(),
					website_url: z.string().nullable().optional(),
					tag_ids: z.array(z.int()).optional(),
					custom_attributes: z.record(z.string(), z.string()).optional(),
				}),
			}),
		},
		contact_createOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } }, body: true },
	),
	'contact.remove': define(
		'DELETE',
		'/contacts/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'contact.gdprDestroy': define(
		'DELETE',
		'/contacts/{id}/gdpr_destroy',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'contact.upsert': define(
		'POST',
		'/workspaces/{workspace_id}/contacts/upsert',
		{
			workspace_id: z.string().min(1),
			expand: z.array(z.enum(['email_engagement'])).optional(),
			body: z.strictObject({
				contact: z.strictObject({
					email_address: z.string().nullable().optional(),
					first_name: z.string().nullable().optional(),
					last_name: z.string().nullable().optional(),
					phone_number: z.string().nullable().optional(),
					time_zone: z.string().nullable().optional(),
					fb_url: z.string().nullable().optional(),
					twitter_url: z.string().nullable().optional(),
					instagram_url: z.string().nullable().optional(),
					linkedin_url: z.string().nullable().optional(),
					website_url: z.string().nullable().optional(),
					tag_ids: z.array(z.int()).optional(),
					custom_attributes: z.record(z.string(), z.string()).optional(),
				}),
			}),
		},
		contact_createOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } }, body: true },
	),
	'workspace.getWorkspaceStats': define(
		'GET',
		'/workspaces/{workspace_id}/stats',
		{
			workspace_id: z.string().min(1),
			resource: z.enum(['contact', 'order', 'form_submission']),
			count: z.boolean().optional(),
			count_by: z.strictObject({ property: z.string() }).optional(),
			created_at_range: z.boolean().optional(),
			sum: z.strictObject({ property: z.string() }).optional(),
			filter: z.record(z.string(), z.string()).optional(),
			stable_id: z.string().optional(),
			stored_filter_id: z.string().optional(),
		},
		workspace_getWorkspaceStatsOutput,
		{
			parameters: {
				resource: { wire: 'resource', in: 'query' },
				count: { wire: 'count', in: 'query' },
				count_by: { wire: 'count_by', in: 'query' },
				created_at_range: { wire: 'created_at_range', in: 'query' },
				sum: { wire: 'sum', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
				stable_id: { wire: 'stable_id', in: 'query' },
				stored_filter_id: { wire: 'stored_filter_id', in: 'query' },
			},
		},
	),
	'workspacesAttributeValue.list': define(
		'GET',
		'/workspaces/{workspace_id}/attribute_values',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: workspacesAttributeValue_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'workspacesAttributeValue.get': define(
		'GET',
		'/workspaces/{workspace_id}/attribute_values/{id}',
		{ workspace_id: z.string().min(1), id: z.string().min(1) },
		workspacesAttributeValue_getOutput,
		{},
	),
	'workspacesAttributeValue.update': define(
		'PUT',
		'/workspaces/{workspace_id}/attribute_values/{id}',
		{
			workspace_id: z.string().min(1),
			id: z.string().min(1),
			body: z.strictObject({
				workspaces_attribute_value: z.strictObject({
					entry: z.string().max(5000).nullable().optional(),
					fields_option_id: z.int().nullable().optional(),
					fields_option_ids: z.array(z.int()).nullable().optional(),
				}),
			}),
		},
		workspacesAttributeValue_getOutput,
		{ body: true },
	),
	'contactsFilter.generateContactFilter': define(
		'POST',
		'/workspaces/{workspace_id}/contacts/filters',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				text: z.string(),
				save: z.boolean().optional(),
				name: z.string().nullable().optional(),
				results: z
					.union([
						z.boolean(),
						z.strictObject({
							fields: z.array(z.string()).optional(),
							limit: z.int().optional(),
							max_bytes: z.int().optional(),
							after: z.string().optional(),
							count: z.boolean().optional(),
						}),
					])
					.optional(),
			}),
		},
		contactsFilter_generateContactFilterOutput,
		{ body: true },
	),
	'contactsFilter.getContactFilter': define(
		'GET',
		'/contacts/filters/{id}',
		{
			id: z.string().min(1),
			results: z
				.strictObject({
					fields: z.string().optional(),
					limit: z.int().optional(),
					max_bytes: z.int().optional(),
					after: z.string().optional(),
					count: z.boolean().optional(),
				})
				.optional(),
		},
		contactsFilter_getContactFilterOutput,
		{ parameters: { results: { wire: 'results', in: 'query' } } },
	),
	'contactsAppliedTag.list': define(
		'GET',
		'/contacts/{contact_id}/applied_tags',
		{
			contact_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					tag_id: z.string().optional(),
				})
				.optional(),
		},
		z.object({
			data: contactsAppliedTag_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'contactsAppliedTag.create': define(
		'POST',
		'/contacts/{contact_id}/applied_tags',
		{
			contact_id: z.string().min(1),
			body: z.strictObject({
				contacts_applied_tag: z.strictObject({ tag_id: z.int() }),
			}),
		},
		contactsAppliedTag_createOutput,
		{ body: true },
	),
	'contactsEvent.list': define(
		'GET',
		'/contacts/{contact_id}/events',
		{
			contact_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			filter: z.strictObject({ type: z.string().optional() }).optional(),
		},
		z.object({
			data: contactsEvent_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'contactsEvent.get': define(
		'GET',
		'/contacts/events/{id}',
		{ id: z.string().min(1) },
		contactsEvent_getOutput,
		{},
	),
	'contactsEventsNote.list': define(
		'GET',
		'/contacts/{contact_id}/events/notes',
		{
			contact_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
		},
		z.object({
			data: contactsEventsNote_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
			},
			paginated: true,
		},
	),
	'contactsEventsNote.create': define(
		'POST',
		'/contacts/{contact_id}/events/notes',
		{
			contact_id: z.string().min(1),
			body: z.strictObject({
				contacts_events_note: z.strictObject({
					content: z.string().min(1),
					occurred_at: z.iso.datetime({ offset: true }).optional(),
				}),
			}),
		},
		contactsEventsNote_createOutput,
		{ body: true },
	),
	'contactsEventsNote.get': define(
		'GET',
		'/contacts/events/notes/{id}',
		{ id: z.string().min(1) },
		contactsEventsNote_createOutput,
		{},
	),
	'contactsEventsNote.update': define(
		'PUT',
		'/contacts/events/notes/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				contacts_events_note: z.strictObject({
					content: z.string().min(1).optional(),
					occurred_at: z.iso.datetime({ offset: true }).optional(),
				}),
			}),
		},
		contactsEventsNote_createOutput,
		{ body: true },
	),
	'contactsEventsNote.remove': define(
		'DELETE',
		'/contacts/events/notes/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'contactsUnsubscribedTopic.list': define(
		'GET',
		'/contacts/{contact_id}/unsubscribed_topics',
		{
			contact_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					contact_id: z.string().optional(),
					topic_id: z.string().optional(),
				})
				.optional(),
		},
		z.object({
			data: contactsUnsubscribedTopic_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'contactsUnsubscribedTopic.create': define(
		'POST',
		'/contacts/{contact_id}/unsubscribed_topics',
		{
			contact_id: z.string().min(1),
			body: z.strictObject({
				contacts_unsubscribed_topic: z.strictObject({ topic_id: z.int() }),
			}),
		},
		contactsUnsubscribedTopic_createOutput,
		{ body: true },
	),
	'contactsUnsubscribedTopic.listWorkspace': define(
		'GET',
		'/workspaces/{workspace_id}/contacts/unsubscribed_topics',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					contact_id: z.string().optional(),
					topic_id: z.string().optional(),
				})
				.optional(),
		},
		z.object({
			data: contactsUnsubscribedTopic_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'contactsUnsubscribedTopic.get': define(
		'GET',
		'/contacts/unsubscribed_topics/{id}',
		{ id: z.string().min(1) },
		contactsUnsubscribedTopic_createOutput,
		{},
	),
	'contactsUnsubscribedTopic.remove': define(
		'DELETE',
		'/contacts/unsubscribed_topics/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'contactsSubscriptionChange.list': define(
		'GET',
		'/contacts/{contact_id}/subscription_changes',
		{
			contact_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: contactsSubscriptionChange_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'contactsSubscriptionChange.get': define(
		'GET',
		'/contacts/subscription_changes/{id}',
		{ id: z.string().min(1) },
		contactsSubscriptionChange_getOutput,
		{},
	),
	'contactsAppliedTag.get': define(
		'GET',
		'/contacts/applied_tags/{id}',
		{ id: z.string().min(1) },
		contactsAppliedTag_createOutput,
		{},
	),
	'contactsAppliedTag.remove': define(
		'DELETE',
		'/contacts/applied_tags/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'contactsTag.list': define(
		'GET',
		'/workspaces/{workspace_id}/contacts/tags',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					name: z.string().optional(),
				})
				.optional(),
		},
		z.object({
			data: contactsTag_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'contactsTag.create': define(
		'POST',
		'/workspaces/{workspace_id}/contacts/tags',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				contacts_tag: z.strictObject({
					name: z.string(),
					color: z.string().optional(),
				}),
			}),
		},
		contactsTag_createOutput,
		{ body: true },
	),
	'contactsTag.get': define(
		'GET',
		'/contacts/tags/{id}',
		{ id: z.string().min(1) },
		contactsTag_createOutput,
		{},
	),
	'contactsTag.update': define(
		'PUT',
		'/contacts/tags/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				contacts_tag: z.strictObject({
					name: z.string().optional(),
					color: z.string().optional(),
				}),
			}),
		},
		contactsTag_createOutput,
		{ body: true },
	),
	'contactsTag.remove': define(
		'DELETE',
		'/contacts/tags/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'contactsTagAction.list': define(
		'GET',
		'/workspaces/{workspace_id}/contacts/tag_actions',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: contactsTagAction_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'contactsTagAction.create': define(
		'POST',
		'/workspaces/{workspace_id}/contacts/tag_actions',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				contacts_tag_action: z.strictObject({
					tag_ids: z.array(z.string()),
					action_type: z.enum(['add', 'remove']).optional(),
					stable_id: z.string().optional(),
					stored_filter_id: z.string().optional(),
					target_ids: z.array(z.string()).optional(),
					target_all: z.boolean().optional(),
					scheduled_for: z.iso.datetime({ offset: true }).optional(),
				}),
			}),
		},
		contactsTagAction_createOutput,
		{ body: true },
	),
	'contactsTagAction.get': define(
		'GET',
		'/contacts/tag_actions/{id}',
		{ id: z.string().min(1) },
		contactsTagAction_createOutput,
		{},
	),
	'contactsTagAction.remove': define(
		'DELETE',
		'/contacts/tag_actions/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'contactsEnrollAction.list': define(
		'GET',
		'/workspaces/{workspace_id}/contacts/enroll_actions',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: contactsEnrollAction_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'contactsEnrollAction.create': define(
		'POST',
		'/workspaces/{workspace_id}/contacts/enroll_actions',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				contacts_enroll_action: z.strictObject({
					course_ids: z.array(z.string()).optional(),
					section_ids: z.array(z.string()).optional(),
					stable_id: z.string().optional(),
					stored_filter_id: z.string().optional(),
					target_ids: z.array(z.string()).optional(),
					target_all: z.boolean().optional(),
					scheduled_for: z.iso.datetime({ offset: true }).optional(),
				}),
			}),
		},
		contactsEnrollAction_createOutput,
		{ body: true },
	),
	'contactsEnrollAction.get': define(
		'GET',
		'/contacts/enroll_actions/{id}',
		{ id: z.string().min(1) },
		contactsEnrollAction_createOutput,
		{},
	),
	'contactsEnrollAction.remove': define(
		'DELETE',
		'/contacts/enroll_actions/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'contactsRunWorkflowAction.list': define(
		'GET',
		'/workspaces/{workspace_id}/contacts/run_workflow_actions',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: contactsRunWorkflowAction_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'contactsRunWorkflowAction.create': define(
		'POST',
		'/workspaces/{workspace_id}/contacts/run_workflow_actions',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				contacts_run_workflow_action: z.strictObject({
					workflow_id: z.string(),
					force_run: z.boolean().optional(),
					stable_id: z.string().optional(),
					stored_filter_id: z.string().optional(),
					target_ids: z.array(z.string()).optional(),
					target_all: z.boolean().optional(),
					scheduled_for: z.iso.datetime({ offset: true }).optional(),
				}),
			}),
		},
		contactsRunWorkflowAction_createOutput,
		{ body: true },
	),
	'contactsRunWorkflowAction.get': define(
		'GET',
		'/contacts/run_workflow_actions/{id}',
		{ id: z.string().min(1) },
		contactsRunWorkflowAction_createOutput,
		{},
	),
	'contactsRunWorkflowAction.remove': define(
		'DELETE',
		'/contacts/run_workflow_actions/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'contactsUnsubscribeAction.list': define(
		'GET',
		'/workspaces/{workspace_id}/contacts/unsubscribe_actions',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: contactsUnsubscribeAction_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'contactsUnsubscribeAction.create': define(
		'POST',
		'/workspaces/{workspace_id}/contacts/unsubscribe_actions',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				contacts_unsubscribe_action: z.strictObject({
					stable_id: z.string().optional(),
					stored_filter_id: z.string().optional(),
					target_ids: z.array(z.string()).optional(),
					target_all: z.boolean().optional(),
					scheduled_for: z.iso.datetime({ offset: true }).optional(),
				}),
			}),
		},
		contactsUnsubscribeAction_createOutput,
		{ body: true },
	),
	'contactsUnsubscribeAction.get': define(
		'GET',
		'/contacts/unsubscribe_actions/{id}',
		{ id: z.string().min(1) },
		contactsUnsubscribeAction_createOutput,
		{},
	),
	'contactsUnsubscribeAction.remove': define(
		'DELETE',
		'/contacts/unsubscribe_actions/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'contactsExportAction.list': define(
		'GET',
		'/workspaces/{workspace_id}/contacts/export_actions',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: contactsExportAction_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'contactsExportAction.create': define(
		'POST',
		'/workspaces/{workspace_id}/contacts/export_actions',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				contacts_export_action: z.strictObject({
					fields: z.array(z.string()),
					stable_id: z.string().optional(),
					stored_filter_id: z.string().optional(),
					target_ids: z.array(z.string()).optional(),
					target_all: z.boolean().optional(),
					scheduled_for: z.iso.datetime({ offset: true }).optional(),
				}),
			}),
		},
		contactsExportAction_createOutput,
		{ body: true },
	),
	'contactsExportAction.get': define(
		'GET',
		'/contacts/export_actions/{id}',
		{ id: z.string().min(1) },
		contactsExportAction_createOutput,
		{},
	),
	'contactsExportAction.remove': define(
		'DELETE',
		'/contacts/export_actions/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'community.listCommunities': define(
		'GET',
		'/workspaces/{workspace_id}/communities',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: community_listCommunitiesOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'community.createCommunities': define(
		'POST',
		'/workspaces/{workspace_id}/communities',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				community: z.strictObject({
					name: z.string(),
					status: z.string().nullable().optional(),
					private: z.boolean().nullable().optional(),
					current_path: z.string().nullable().optional(),
					logo_image_id: z.int().nullable().optional(),
					social_image_id: z.int().nullable().optional(),
					seo_title: z.string().nullable().optional(),
					seo_description: z.string().nullable().optional(),
					seo_indexable: z.boolean().nullable().optional(),
					white_label: z.boolean().nullable().optional(),
					allow_public_signup: z.boolean().nullable().optional(),
					upgrade_url: z.string().nullable().optional(),
					send_membership_email: z.boolean().nullable().optional(),
					send_digest_email: z.boolean().nullable().optional(),
					require_post_approvals: z.boolean().nullable().optional(),
					require_comment_approvals: z.boolean().nullable().optional(),
					anyone_can_invite: z.boolean().nullable().optional(),
					invite_only: z.boolean().nullable().optional(),
					enable_block_list: z.boolean().nullable().optional(),
					notifications: z.string().nullable().optional(),
				}),
			}),
		},
		community_createCommunitiesOutput,
		{ body: true },
	),
	'community.getCommunities': define(
		'GET',
		'/communities/{id}',
		{ id: z.string().min(1) },
		community_createCommunitiesOutput,
		{},
	),
	'community.updateCommunities': define(
		'PUT',
		'/communities/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				community: z.strictObject({
					name: z.string().nullable().optional(),
					status: z.string().nullable().optional(),
					private: z.boolean().nullable().optional(),
					current_path: z.string().nullable().optional(),
					logo_image_id: z.int().nullable().optional(),
					social_image_id: z.int().nullable().optional(),
					seo_title: z.string().nullable().optional(),
					seo_description: z.string().nullable().optional(),
					seo_indexable: z.boolean().nullable().optional(),
					white_label: z.boolean().nullable().optional(),
					allow_public_signup: z.boolean().nullable().optional(),
					upgrade_url: z.string().nullable().optional(),
					send_membership_email: z.boolean().nullable().optional(),
					send_digest_email: z.boolean().nullable().optional(),
					require_post_approvals: z.boolean().nullable().optional(),
					require_comment_approvals: z.boolean().nullable().optional(),
					anyone_can_invite: z.boolean().nullable().optional(),
					invite_only: z.boolean().nullable().optional(),
					enable_block_list: z.boolean().nullable().optional(),
					notifications: z.string().nullable().optional(),
				}),
			}),
		},
		community_createCommunitiesOutput,
		{ body: true },
	),
	'communitiesSpaceGroup.list': define(
		'GET',
		'/communities/{community_id}/space_groups',
		{
			community_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: communitiesSpaceGroup_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'communitiesSpaceGroup.create': define(
		'POST',
		'/communities/{community_id}/space_groups',
		{
			community_id: z.string().min(1),
			body: z.strictObject({
				communities_space_group: z.strictObject({
					name: z.string(),
					description: z.string().nullable().optional(),
					access: z.int().nullable().optional(),
					group_type: z.int().nullable().optional(),
					current_path: z.string().nullable().optional(),
					emoji: z.string().nullable().optional(),
					card_image_id: z.int().nullable().optional(),
					auto_add_to_spaces: z.boolean().nullable().optional(),
					approval_terms: z.string().nullable().optional(),
					require_post_approvals: z.boolean().nullable().optional(),
					require_post_approvals_override: z.boolean().nullable().optional(),
					require_comment_approvals: z.boolean().nullable().optional(),
					require_comment_approvals_override: z.boolean().nullable().optional(),
					is_hidden: z.boolean().nullable().optional(),
					is_hidden_from_non_members: z.boolean().nullable().optional(),
					always_on: z.boolean().nullable().optional(),
					upgrade_url: z.string().nullable().optional(),
					sort_order: z.int().nullable().optional(),
				}),
			}),
		},
		communitiesSpaceGroup_createOutput,
		{ body: true },
	),
	'communitiesSpaceGroup.get': define(
		'GET',
		'/communities/space_groups/{id}',
		{ id: z.string().min(1) },
		communitiesSpaceGroup_createOutput,
		{},
	),
	'communitiesSpaceGroup.update': define(
		'PUT',
		'/communities/space_groups/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				communities_space_group: z.strictObject({
					name: z.string().nullable().optional(),
					description: z.string().nullable().optional(),
					access: z.int().nullable().optional(),
					group_type: z.int().nullable().optional(),
					current_path: z.string().nullable().optional(),
					emoji: z.string().nullable().optional(),
					card_image_id: z.int().nullable().optional(),
					auto_add_to_spaces: z.boolean().nullable().optional(),
					approval_terms: z.string().nullable().optional(),
					require_post_approvals: z.boolean().nullable().optional(),
					require_post_approvals_override: z.boolean().nullable().optional(),
					require_comment_approvals: z.boolean().nullable().optional(),
					require_comment_approvals_override: z.boolean().nullable().optional(),
					is_hidden: z.boolean().nullable().optional(),
					is_hidden_from_non_members: z.boolean().nullable().optional(),
					always_on: z.boolean().nullable().optional(),
					upgrade_url: z.string().nullable().optional(),
					sort_order: z.int().nullable().optional(),
				}),
			}),
		},
		communitiesSpaceGroup_createOutput,
		{ body: true },
	),
	'communitiesSpaceGroup.remove': define(
		'DELETE',
		'/communities/space_groups/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'communitiesSpace.list': define(
		'GET',
		'/communities/space_groups/{space_group_id}/spaces',
		{
			space_group_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: communitiesSpace_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'communitiesSpace.create': define(
		'POST',
		'/communities/space_groups/{space_group_id}/spaces',
		{
			space_group_id: z.string().min(1),
			body: z.strictObject({
				communities_space: z.strictObject({
					name: z.string(),
					access: z.int().nullable().optional(),
					current_path: z.string().nullable().optional(),
					emoji: z.string().nullable().optional(),
					card_image_id: z.int().nullable().optional(),
					social_image_id: z.int().nullable().optional(),
					members_can_post: z.boolean().nullable().optional(),
					members_can_invite: z.boolean().nullable().optional(),
					allow_post_titles: z.boolean().nullable().optional(),
					allow_cover_images: z.boolean().nullable().optional(),
					hide_from_featured: z.boolean().nullable().optional(),
					layout_style: z.string().nullable().optional(),
					default_tab: z.string().nullable().optional(),
					default_post_sort: z.string().nullable().optional(),
					default_comment_sort: z.string().nullable().optional(),
					default_member_sort: z.string().nullable().optional(),
					pinned_posts_label: z.string().nullable().optional(),
					seo_title: z.string().nullable().optional(),
					seo_description: z.string().nullable().optional(),
					sort_order: z.int().nullable().optional(),
					always_on: z.boolean().nullable().optional(),
					upgrade_url: z.string().nullable().optional(),
				}),
			}),
		},
		communitiesSpace_createOutput,
		{ body: true },
	),
	'communitiesSpace.get': define(
		'GET',
		'/communities/spaces/{id}',
		{ id: z.string().min(1) },
		communitiesSpace_createOutput,
		{},
	),
	'communitiesSpace.update': define(
		'PUT',
		'/communities/spaces/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				communities_space: z.strictObject({
					name: z.string().nullable().optional(),
					access: z.int().nullable().optional(),
					current_path: z.string().nullable().optional(),
					emoji: z.string().nullable().optional(),
					card_image_id: z.int().nullable().optional(),
					social_image_id: z.int().nullable().optional(),
					members_can_post: z.boolean().nullable().optional(),
					members_can_invite: z.boolean().nullable().optional(),
					allow_post_titles: z.boolean().nullable().optional(),
					allow_cover_images: z.boolean().nullable().optional(),
					hide_from_featured: z.boolean().nullable().optional(),
					layout_style: z.string().nullable().optional(),
					default_tab: z.string().nullable().optional(),
					default_post_sort: z.string().nullable().optional(),
					default_comment_sort: z.string().nullable().optional(),
					default_member_sort: z.string().nullable().optional(),
					pinned_posts_label: z.string().nullable().optional(),
					seo_title: z.string().nullable().optional(),
					seo_description: z.string().nullable().optional(),
					sort_order: z.int().nullable().optional(),
					always_on: z.boolean().nullable().optional(),
					upgrade_url: z.string().nullable().optional(),
				}),
			}),
		},
		communitiesSpace_createOutput,
		{ body: true },
	),
	'communitiesSpace.remove': define(
		'DELETE',
		'/communities/spaces/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'communitiesSpacesPost.list': define(
		'GET',
		'/communities/spaces/{space_id}/posts',
		{
			space_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: communitiesSpacesPost_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'communitiesSpacesPost.create': define(
		'POST',
		'/communities/spaces/{space_id}/posts',
		{
			space_id: z.string().min(1),
			body: z.strictObject({
				communities_spaces_post: z.strictObject({
					title: z.string(),
					body: z.string().nullable().optional(),
					contact_id: z.int().nullable().optional(),
					image_id: z.int().nullable().optional(),
					is_pinned: z.boolean().nullable().optional(),
					current_path: z.string().nullable().optional(),
				}),
			}),
		},
		communitiesSpacesPost_createOutput,
		{ body: true },
	),
	'communitiesSpacesPost.get': define(
		'GET',
		'/communities/spaces/posts/{id}',
		{ id: z.string().min(1) },
		communitiesSpacesPost_createOutput,
		{},
	),
	'communitiesSpacesPost.update': define(
		'PUT',
		'/communities/spaces/posts/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				communities_spaces_post: z.strictObject({
					title: z.string().nullable().optional(),
					body: z.string().nullable().optional(),
					image_id: z.int().nullable().optional(),
					is_pinned: z.boolean().nullable().optional(),
					current_path: z.string().nullable().optional(),
				}),
			}),
		},
		communitiesSpacesPost_createOutput,
		{ body: true },
	),
	'communitiesSpacesPost.remove': define(
		'DELETE',
		'/communities/spaces/posts/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'communitiesSpacesPost.approve': define(
		'POST',
		'/communities/spaces/posts/{id}/approve',
		{ id: z.string().min(1) },
		communitiesSpacesPost_createOutput,
		{},
	),
	'communitiesSpacesPost.decline': define(
		'POST',
		'/communities/spaces/posts/{id}/decline',
		{ id: z.string().min(1) },
		communitiesSpacesPost_createOutput,
		{},
	),
	'communitiesSpacesPost.dismissReports': define(
		'POST',
		'/communities/spaces/posts/{id}/dismiss_reports',
		{ id: z.string().min(1) },
		communitiesSpacesPost_createOutput,
		{},
	),
	'communitiesSpacesPost.pin': define(
		'POST',
		'/communities/spaces/posts/{id}/pin',
		{ id: z.string().min(1) },
		communitiesSpacesPost_createOutput,
		{},
	),
	'communitiesSpacesPost.unpin': define(
		'POST',
		'/communities/spaces/posts/{id}/unpin',
		{ id: z.string().min(1) },
		communitiesSpacesPost_createOutput,
		{},
	),
	'communitiesSpacesPostComment.listCommunitiesSpacesPostsComments': define(
		'GET',
		'/communities/spaces/posts/{post_id}/comments',
		{
			post_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: communitiesSpacesPostComment_listCommunitiesSpacesPostsCommentsOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'communitiesSpacesPostComment.createCommunitiesSpacesPostsComments': define(
		'POST',
		'/communities/spaces/posts/{post_id}/comments',
		{
			post_id: z.string().min(1),
			body: z.strictObject({
				communities_spaces_posts_comment: z.strictObject({
					body: z.string(),
					contact_id: z.int().nullable().optional(),
					parent_comment_id: z.int().nullable().optional(),
					skip_notifications: z.boolean().nullable().optional(),
				}),
			}),
		},
		communitiesSpacesPostComment_createCommunitiesSpacesPostsCommentsOutput,
		{ body: true },
	),
	'communitiesSpacesPostComment.approveCommunitiesSpacesPostsComment': define(
		'POST',
		'/communities/spaces/posts/comments/{id}/approve',
		{ id: z.string().min(1) },
		communitiesSpacesPostComment_createCommunitiesSpacesPostsCommentsOutput,
		{},
	),
	'communitiesSpacesPostComment.declineCommunitiesSpacesPostsComment': define(
		'POST',
		'/communities/spaces/posts/comments/{id}/decline',
		{ id: z.string().min(1) },
		communitiesSpacesPostComment_createCommunitiesSpacesPostsCommentsOutput,
		{},
	),
	'communitiesSpacesPostComment.dismissReportsCommunitiesSpacesPostsComment':
		define(
			'POST',
			'/communities/spaces/posts/comments/{id}/dismiss_reports',
			{ id: z.string().min(1) },
			communitiesSpacesPostComment_createCommunitiesSpacesPostsCommentsOutput,
			{},
		),
	'communitiesSpacesPostComment.getCommunitiesSpacesPostsComments': define(
		'GET',
		'/communities/spaces/posts/comments/{id}',
		{ id: z.string().min(1) },
		communitiesSpacesPostComment_createCommunitiesSpacesPostsCommentsOutput,
		{},
	),
	'communitiesSpacesPostComment.updateCommunitiesSpacesPostsComments': define(
		'PUT',
		'/communities/spaces/posts/comments/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				communities_spaces_posts_comment: z.strictObject({
					body: z.string().nullable().optional(),
					skip_notifications: z.boolean().nullable().optional(),
				}),
			}),
		},
		communitiesSpacesPostComment_createCommunitiesSpacesPostsCommentsOutput,
		{ body: true },
	),
	'communitiesSpacesPostComment.removeCommunitiesSpacesPostsComments': define(
		'DELETE',
		'/communities/spaces/posts/comments/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'communitiesSpacesPostLike.listCommunitiesSpacesPostsLikes': define(
		'GET',
		'/communities/spaces/posts/{post_id}/likes',
		{
			post_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: communitiesSpacesPostLike_listCommunitiesSpacesPostsLikesOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'communitiesSpacesPostLike.createCommunitiesSpacesPostsLikes': define(
		'POST',
		'/communities/spaces/posts/{post_id}/likes',
		{
			post_id: z.string().min(1),
			body: z
				.strictObject({
					communities_spaces_posts_like: z
						.strictObject({ contact_id: z.int().nullable().optional() })
						.optional(),
				})
				.optional(),
		},
		communitiesSpacesPostLike_createCommunitiesSpacesPostsLikesOutput,
		{ body: true },
	),
	'communitiesSpacesPostLike.removeCommunitiesSpacesPostsLikes': define(
		'DELETE',
		'/communities/spaces/posts/likes/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'communitiesSpacesPostCommentLike.listCommunitiesSpacesPostsCommentsLikes':
		define(
			'GET',
			'/communities/spaces/posts/comments/{comment_id}/likes',
			{
				comment_id: z.string().min(1),
				after: z.string().optional(),
				per_page: z.int().min(1).optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
				sort_property: z.enum(['id', 'updated_at']).optional(),
			},
			z.object({
				data: communitiesSpacesPostCommentLike_listCommunitiesSpacesPostsCommentsLikesOutput,
				nextCursor: z.string().optional(),
			}),
			{
				parameters: {
					after: { wire: 'after', in: 'query' },
					per_page: { wire: 'per_page', in: 'query' },
					sort_order: { wire: 'sort_order', in: 'query' },
					sort_property: { wire: 'sort_property', in: 'query' },
				},
				paginated: true,
			},
		),
	'communitiesSpacesPostCommentLike.createCommunitiesSpacesPostsCommentsLikes':
		define(
			'POST',
			'/communities/spaces/posts/comments/{comment_id}/likes',
			{
				comment_id: z.string().min(1),
				body: z
					.strictObject({
						communities_spaces_posts_comments_like: z
							.strictObject({ contact_id: z.int().nullable().optional() })
							.optional(),
					})
					.optional(),
			},
			communitiesSpacesPostCommentLike_createCommunitiesSpacesPostsCommentsLikesOutput,
			{ body: true },
		),
	'communitiesSpacesPostCommentLike.removeCommunitiesSpacesPostsCommentsLikes':
		define(
			'DELETE',
			'/communities/spaces/posts/comments/likes/{id}',
			{ id: z.string().min(1) },
			z.never(),
			{},
		),
	'communitiesSpacesPostVideoEmbed.listCommunitiesSpacesPostsVideoEmbeds':
		define(
			'GET',
			'/communities/spaces/posts/{post_id}/video_embeds',
			{
				post_id: z.string().min(1),
				after: z.string().optional(),
				per_page: z.int().min(1).optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
				sort_property: z.enum(['id', 'updated_at']).optional(),
			},
			z.object({
				data: communitiesSpacesPostVideoEmbed_listCommunitiesSpacesPostsVideoEmbedsOutput,
				nextCursor: z.string().optional(),
			}),
			{
				parameters: {
					after: { wire: 'after', in: 'query' },
					per_page: { wire: 'per_page', in: 'query' },
					sort_order: { wire: 'sort_order', in: 'query' },
					sort_property: { wire: 'sort_property', in: 'query' },
				},
				paginated: true,
			},
		),
	'communitiesSpacesPostVideoEmbed.createCommunitiesSpacesPostsVideoEmbeds':
		define(
			'POST',
			'/communities/spaces/posts/{post_id}/video_embeds',
			{
				post_id: z.string().min(1),
				body: z.strictObject({
					communities_spaces_posts_video_embed: z.strictObject({
						url: z.string(),
						provider: z
							.union([
								z.literal('youtube'),
								z.literal('vimeo'),
								z.literal('loom'),
								z.literal('voomly'),
								z.literal(null),
							])
							.optional(),
						data: z.strictObject({}).nullable().optional(),
					}),
				}),
			},
			communitiesSpacesPostVideoEmbed_createCommunitiesSpacesPostsVideoEmbedsOutput,
			{ body: true },
		),
	'communitiesSpacesPostVideoEmbed.getCommunitiesSpacesPostsVideoEmbeds':
		define(
			'GET',
			'/communities/spaces/posts/video_embeds/{id}',
			{ id: z.string().min(1) },
			communitiesSpacesPostVideoEmbed_createCommunitiesSpacesPostsVideoEmbedsOutput,
			{},
		),
	'communitiesSpacesPostVideoEmbed.removeCommunitiesSpacesPostsVideoEmbeds':
		define(
			'DELETE',
			'/communities/spaces/posts/video_embeds/{id}',
			{ id: z.string().min(1) },
			z.never(),
			{},
		),
	'communitiesMembership.list': define(
		'GET',
		'/communities/{community_id}/memberships',
		{
			community_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: communitiesMembership_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'communitiesMembership.create': define(
		'POST',
		'/communities/{community_id}/memberships',
		{
			community_id: z.string().min(1),
			body: z.strictObject({
				communities_membership: z.strictObject({
					contact_id: z.string(),
					moderator: z.boolean().nullable().optional(),
					space_ids: z.array(z.string()).nullable().optional(),
				}),
			}),
		},
		communitiesMembership_createOutput,
		{ body: true },
	),
	'communitiesMembership.get': define(
		'GET',
		'/communities/memberships/{id}',
		{ id: z.string().min(1) },
		communitiesMembership_createOutput,
		{},
	),
	'communitiesMembership.update': define(
		'PUT',
		'/communities/memberships/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				communities_membership: z.strictObject({
					moderator: z.boolean().nullable().optional(),
					space_ids: z.array(z.string()).nullable().optional(),
				}),
			}),
		},
		communitiesMembership_createOutput,
		{ body: true },
	),
	'communitiesMembership.remove': define(
		'DELETE',
		'/communities/memberships/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'communitiesBan.list': define(
		'GET',
		'/communities/{community_id}/bans',
		{
			community_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: communitiesBan_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'communitiesBan.create': define(
		'POST',
		'/communities/{community_id}/bans',
		{
			community_id: z.string().min(1),
			body: z.strictObject({
				communities_ban: z.strictObject({
					contact_id: z.string(),
					reason: z.string().nullable().optional(),
				}),
			}),
		},
		communitiesBan_createOutput,
		{ body: true },
	),
	'communitiesBan.get': define(
		'GET',
		'/communities/bans/{id}',
		{ id: z.string().min(1) },
		communitiesBan_createOutput,
		{},
	),
	'communitiesBan.remove': define(
		'DELETE',
		'/communities/bans/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'communitiesMembershipsBanAction.create': define(
		'POST',
		'/communities/{community_id}/memberships/ban_actions',
		{
			community_id: z.string().min(1),
			body: z.strictObject({
				communities_memberships_ban_action: z.strictObject({
					target_all: z.boolean().optional(),
					target_ids: z.array(z.string()).optional(),
					reason: z.string().nullable().optional(),
				}),
			}),
		},
		communitiesMembershipsBanAction_createOutput,
		{ body: true },
	),
	'communitiesMembershipsBanAction.get': define(
		'GET',
		'/communities/memberships/ban_actions/{id}',
		{ id: z.string().min(1) },
		communitiesMembershipsBanAction_createOutput,
		{},
	),
	'communitiesMembershipsAddToGroupAction.create': define(
		'POST',
		'/communities/{community_id}/memberships/add_to_group_actions',
		{
			community_id: z.string().min(1),
			body: z.strictObject({
				communities_memberships_add_to_group_action: z.strictObject({
					target_all: z.boolean().optional(),
					target_ids: z.array(z.string()).optional(),
					space_ids: z.array(z.string()).optional(),
				}),
			}),
		},
		communitiesMembershipsAddToGroupAction_createOutput,
		{ body: true },
	),
	'communitiesMembershipsAddToGroupAction.get': define(
		'GET',
		'/communities/memberships/add_to_group_actions/{id}',
		{ id: z.string().min(1) },
		communitiesMembershipsAddToGroupAction_createOutput,
		{},
	),
	'communitiesMembershipsRemoveFromGroupAction.create': define(
		'POST',
		'/communities/{community_id}/memberships/remove_from_group_actions',
		{
			community_id: z.string().min(1),
			body: z.strictObject({
				communities_memberships_remove_from_group_action: z.strictObject({
					target_all: z.boolean().optional(),
					target_ids: z.array(z.string()).optional(),
					space_ids: z.array(z.string()).optional(),
				}),
			}),
		},
		communitiesMembershipsAddToGroupAction_createOutput,
		{ body: true },
	),
	'communitiesMembershipsRemoveFromGroupAction.get': define(
		'GET',
		'/communities/memberships/remove_from_group_actions/{id}',
		{ id: z.string().min(1) },
		communitiesMembershipsAddToGroupAction_createOutput,
		{},
	),
	'communitiesMembershipsExportAction.list': define(
		'GET',
		'/communities/{community_id}/memberships/export_actions',
		{
			community_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: communitiesMembershipsExportAction_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'communitiesMembershipsExportAction.create': define(
		'POST',
		'/communities/{community_id}/memberships/export_actions',
		{
			community_id: z.string().min(1),
			body: z.strictObject({
				communities_memberships_export_action: z.strictObject({
					target_all: z.boolean().optional(),
					target_ids: z.array(z.string()).optional(),
					fields: z.array(z.string()).optional(),
				}),
			}),
		},
		communitiesMembershipsExportAction_createOutput,
		{ body: true },
	),
	'communitiesMembershipsExportAction.get': define(
		'GET',
		'/communities/memberships/export_actions/{id}',
		{ id: z.string().min(1) },
		communitiesMembershipsExportAction_createOutput,
		{},
	),
	'communitiesBansUnbanAction.create': define(
		'POST',
		'/communities/{community_id}/bans/unban_actions',
		{
			community_id: z.string().min(1),
			body: z.strictObject({
				communities_bans_unban_action: z.strictObject({
					target_all: z.boolean().optional(),
					target_ids: z.array(z.string()).optional(),
				}),
			}),
		},
		communitiesBansUnbanAction_createOutput,
		{ body: true },
	),
	'communitiesBansUnbanAction.get': define(
		'GET',
		'/communities/bans/unban_actions/{id}',
		{ id: z.string().min(1) },
		communitiesBansUnbanAction_createOutput,
		{},
	),
	'communitiesBansExportAction.list': define(
		'GET',
		'/communities/{community_id}/bans/export_actions',
		{
			community_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: communitiesMembershipsExportAction_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'communitiesBansExportAction.create': define(
		'POST',
		'/communities/{community_id}/bans/export_actions',
		{
			community_id: z.string().min(1),
			body: z.strictObject({
				communities_bans_export_action: z.strictObject({
					target_all: z.boolean().optional(),
					target_ids: z.array(z.string()).optional(),
					fields: z.array(z.string()).optional(),
				}),
			}),
		},
		communitiesMembershipsExportAction_createOutput,
		{ body: true },
	),
	'communitiesBansExportAction.get': define(
		'GET',
		'/communities/bans/export_actions/{id}',
		{ id: z.string().min(1) },
		communitiesMembershipsExportAction_createOutput,
		{},
	),
	'course.list': define(
		'GET',
		'/workspaces/{workspace_id}/courses',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({ data: course_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'course.create': define(
		'POST',
		'/workspaces/{workspace_id}/courses',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				course: z.strictObject({
					title: z.string(),
					description: z.string().optional(),
					show_in_community: z.boolean().nullable().optional(),
					show_to_non_members: z.boolean().nullable().optional(),
					upgrade_url: z.string().nullable().optional(),
					redirect_to_full_course: z.boolean().nullable().optional(),
					unauthorized_redirect_url: z.string().nullable().optional(),
					comments_enabled: z.boolean().nullable().optional(),
					image_id: z.int().nullable().optional(),
				}),
			}),
		},
		course_createOutput,
		{ body: true },
	),
	'course.get': define(
		'GET',
		'/courses/{id}',
		{ id: z.string().min(1) },
		course_createOutput,
		{},
	),
	'course.update': define(
		'PATCH',
		'/courses/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				course: z.strictObject({
					title: z.string().optional(),
					description: z.string().optional(),
					show_in_community: z.boolean().nullable().optional(),
					show_to_non_members: z.boolean().nullable().optional(),
					upgrade_url: z.string().nullable().optional(),
					redirect_to_full_course: z.boolean().nullable().optional(),
					unauthorized_redirect_url: z.string().nullable().optional(),
					comments_enabled: z.boolean().nullable().optional(),
					image_id: z.int().nullable().optional(),
				}),
			}),
		},
		course_createOutput,
		{ body: true },
	),
	'course.publish': define(
		'POST',
		'/courses/{id}/publish',
		{
			id: z.string().min(1),
			body: z
				.strictObject({
					published_at: z.iso.datetime({ offset: true }).optional(),
					publish_sections_and_lessons: z.boolean().optional(),
				})
				.optional(),
		},
		course_createOutput,
		{ body: true },
	),
	'coursesEnrollment.list': define(
		'GET',
		'/courses/{course_id}/enrollments',
		{
			course_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					contact_id: z.string().optional(),
					id: z.string().optional(),
				})
				.optional(),
		},
		z.object({
			data: coursesEnrollment_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'coursesEnrollment.create': define(
		'POST',
		'/courses/{course_id}/enrollments',
		{
			course_id: z.string().min(1),
			body: z.strictObject({
				courses_enrollment: z.strictObject({
					contact_id: z.int(),
					suspended: z.boolean().nullable().optional(),
					suspension_reason: z.string().nullable().optional(),
				}),
			}),
		},
		coursesEnrollment_createOutput,
		{ body: true },
	),
	'coursesEnrollment.get': define(
		'GET',
		'/courses/enrollments/{id}',
		{ id: z.string().min(1) },
		coursesEnrollment_createOutput,
		{},
	),
	'coursesEnrollment.update': define(
		'PUT',
		'/courses/enrollments/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				courses_enrollment: z.strictObject({
					suspended: z.boolean().nullable().optional(),
					suspension_reason: z.string().nullable().optional(),
				}),
			}),
		},
		coursesEnrollment_createOutput,
		{ body: true },
	),
	'coursesSection.list': define(
		'GET',
		'/courses/{course_id}/sections',
		{
			course_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at', 'sort_order']).optional(),
		},
		z.object({
			data: coursesSection_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'coursesSection.create': define(
		'POST',
		'/courses/{course_id}/sections',
		{
			course_id: z.string().min(1),
			body: z.strictObject({
				courses_section: z.strictObject({
					title: z.string().optional(),
					description: z.string().nullable().optional(),
					days_till_drip_access: z.int().nullable().optional(),
					blocker_section_id: z.int().nullable().optional(),
					blocker_lesson_id: z.int().nullable().optional(),
					is_hidden_from_non_members: z.boolean().nullable().optional(),
					image_id: z.union([z.int(), z.string(), z.null()]).optional(),
					upgrade_url: z.string().nullable().optional(),
				}),
			}),
		},
		coursesSection_createOutput,
		{ body: true },
	),
	'coursesSection.get': define(
		'GET',
		'/courses/sections/{id}',
		{ id: z.string().min(1) },
		coursesSection_createOutput,
		{},
	),
	'coursesSection.update': define(
		'PUT',
		'/courses/sections/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				courses_section: z.strictObject({
					title: z.string().optional(),
					description: z.string().nullable().optional(),
					days_till_drip_access: z.int().nullable().optional(),
					blocker_section_id: z.int().nullable().optional(),
					blocker_lesson_id: z.int().nullable().optional(),
					is_hidden_from_non_members: z.boolean().nullable().optional(),
					image_id: z.union([z.int(), z.string(), z.null()]).optional(),
					upgrade_url: z.string().nullable().optional(),
				}),
			}),
		},
		coursesSection_createOutput,
		{ body: true },
	),
	'coursesSection.publish': define(
		'POST',
		'/courses/sections/{id}/publish',
		{
			id: z.string().min(1),
			body: z
				.strictObject({
					published_at: z.iso.datetime({ offset: true }).optional(),
				})
				.optional(),
		},
		coursesSection_createOutput,
		{ body: true },
	),
	'coursesLesson.list': define(
		'GET',
		'/courses/sections/{section_id}/lessons',
		{
			section_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at', 'sort_order']).optional(),
		},
		z.object({
			data: coursesLesson_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'coursesLesson.create': define(
		'POST',
		'/courses/sections/{section_id}/lessons',
		{
			section_id: z.string().min(1),
			body: z.strictObject({
				courses_lesson: z.strictObject({
					title: z.string().optional(),
					body: z.string().nullable().optional(),
					lesson_content: z.string().nullable().optional(),
					image_id: z.union([z.int(), z.string(), z.null()]).optional(),
					video_id: z.union([z.int(), z.string(), z.null()]).optional(),
				}),
			}),
		},
		coursesLesson_createOutput,
		{ body: true },
	),
	'coursesLesson.get': define(
		'GET',
		'/courses/lessons/{id}',
		{ id: z.string().min(1) },
		coursesLesson_createOutput,
		{},
	),
	'coursesLesson.update': define(
		'PUT',
		'/courses/lessons/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				courses_lesson: z.strictObject({
					title: z.string().optional(),
					body: z.string().nullable().optional(),
					lesson_content: z.string().nullable().optional(),
					image_id: z.union([z.int(), z.string(), z.null()]).optional(),
					video_id: z.union([z.int(), z.string(), z.null()]).optional(),
				}),
			}),
		},
		coursesLesson_createOutput,
		{ body: true },
	),
	'coursesLessonCompletion.list': define(
		'GET',
		'/courses/{course_id}/lesson_completions',
		{
			course_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					enrollment_id: z.string().optional(),
					lesson_id: z.string().optional(),
				})
				.optional(),
		},
		z.object({
			data: coursesLessonCompletion_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'coursesLessonCompletion.create': define(
		'POST',
		'/courses/{course_id}/lesson_completions',
		{
			course_id: z.string().min(1),
			body: z.strictObject({
				courses_lesson_completion: z.strictObject({
					enrollment_id: z.int(),
					lesson_id: z.int(),
				}),
			}),
		},
		coursesLessonCompletion_createOutput,
		{ body: true },
	),
	'coursesLesson.publish': define(
		'POST',
		'/courses/lessons/{id}/publish',
		{
			id: z.string().min(1),
			body: z
				.strictObject({
					published_at: z.iso.datetime({ offset: true }).optional(),
				})
				.optional(),
		},
		coursesLesson_createOutput,
		{ body: true },
	),
	'coursesLessonCompletion.get': define(
		'GET',
		'/courses/lesson_completions/{id}',
		{ id: z.string().min(1) },
		coursesLessonCompletion_createOutput,
		{},
	),
	'coursesLessonCompletion.remove': define(
		'DELETE',
		'/courses/lesson_completions/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'coursesSectionsPublishAction.list': define(
		'GET',
		'/courses/{course_id}/sections/publish_actions',
		{
			course_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: coursesSectionsPublishAction_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'coursesSectionsPublishAction.create': define(
		'POST',
		'/courses/{course_id}/sections/publish_actions',
		{
			course_id: z.string().min(1),
			body: z.strictObject({
				courses_sections_publish_action: z.union([
					z.strictObject({ target_ids: z.json() }),
					z.strictObject({ target_all: z.literal(true) }),
				]),
			}),
		},
		coursesSectionsPublishAction_createOutput,
		{ body: true },
	),
	'coursesSectionsPublishAction.get': define(
		'GET',
		'/courses/sections/publish_actions/{id}',
		{ id: z.string().min(1) },
		coursesSectionsPublishAction_createOutput,
		{},
	),
	'coursesSectionsPublishAction.remove': define(
		'DELETE',
		'/courses/sections/publish_actions/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'discount.list': define(
		'GET',
		'/workspaces/{workspace_id}/discounts',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					code: z.string().optional(),
					discount_type: z.string().optional(),
					discount_method: z.string().optional(),
					applies_to: z.string().optional(),
				})
				.optional(),
		},
		z.object({ data: discount_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'discount.create': define(
		'POST',
		'/workspaces/{workspace_id}/discounts',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				discount: z.strictObject({
					name: z.string(),
					code: z.string().optional(),
					discount_type: z.enum(['code', 'automatic', 'sale']).optional(),
					discount_method: z
						.enum(['percentage', 'fixed', 'shipping', 'bogo'])
						.optional(),
					percent: z.string().optional(),
					amount: z.string().optional(),
					currency: z.string().optional(),
					applies_to: z
						.enum([
							'all_products',
							'specific_products',
							'specific_variants',
							'specific_collections',
						])
						.optional(),
					apply_from: z.iso.datetime({ offset: true }).optional(),
					apply_until: z.iso.datetime({ offset: true }).optional(),
					limit_1_per_customer: z.boolean().optional(),
					require_minimum_spend: z.boolean().optional(),
					require_minimum_spend_amount: z.int().optional(),
					discounts_per_redemption: z.int().optional(),
					product_ids: z.array(z.int()).optional(),
					variant_ids: z.array(z.int()).optional(),
					products_collection_ids: z.array(z.int()).optional(),
				}),
			}),
		},
		discount_createOutput,
		{ body: true },
	),
	'discount.get': define(
		'GET',
		'/discounts/{id}',
		{ id: z.string().min(1) },
		discount_createOutput,
		{},
	),
	'discount.update': define(
		'PATCH',
		'/discounts/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				discount: z.strictObject({
					name: z.string().optional(),
					code: z.string().optional(),
					discount_type: z.enum(['code', 'automatic', 'sale']).optional(),
					discount_method: z
						.enum(['percentage', 'fixed', 'shipping', 'bogo'])
						.optional(),
					percent: z.string().optional(),
					amount: z.string().optional(),
					currency: z.string().optional(),
					applies_to: z
						.enum([
							'all_products',
							'specific_products',
							'specific_variants',
							'specific_collections',
						])
						.optional(),
					apply_from: z.iso.datetime({ offset: true }).optional(),
					apply_until: z.iso.datetime({ offset: true }).nullable().optional(),
					expired: z.boolean().optional(),
					limit_1_per_customer: z.boolean().optional(),
					require_minimum_spend: z.boolean().optional(),
					require_minimum_spend_amount: z.int().optional(),
					discounts_per_redemption: z.int().optional(),
					product_ids: z.array(z.int()).optional(),
					variant_ids: z.array(z.int()).optional(),
					products_collection_ids: z.array(z.int()).optional(),
				}),
			}),
		},
		discount_createOutput,
		{ body: true },
	),
	'discount.remove': define(
		'DELETE',
		'/discounts/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'domain.list': define(
		'GET',
		'/workspaces/{workspace_id}/domains',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({ data: domain_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'domain.get': define(
		'GET',
		'/domains/{id}',
		{ id: z.string().min(1) },
		domain_getOutput,
		{},
	),
	'download.list': define(
		'GET',
		'/workspaces/{workspace_id}/downloads',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({ data: download_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'download.create': define(
		'POST',
		'/workspaces/{workspace_id}/downloads',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				download: z.strictObject({
					name: z.string().max(255).nullable().optional(),
					upload_source_url: z.string(),
					image_id: z.union([z.int(), z.string(), z.null()]).optional(),
				}),
			}),
		},
		download_createOutput,
		{ body: true },
	),
	'download.get': define(
		'GET',
		'/downloads/{id}',
		{ id: z.string().min(1) },
		download_createOutput,
		{},
	),
	'emailsAddress.list': define(
		'GET',
		'/workspaces/{workspace_id}/emails/addresses',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					email_address: z.string().optional(),
					verified: z.boolean().optional(),
				})
				.optional(),
		},
		z.object({
			data: emailsAddress_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'emailsAddress.create': define(
		'POST',
		'/workspaces/{workspace_id}/emails/addresses',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				emails_address: z.strictObject({
					username: z.string(),
					domain: z.string().optional(),
					name: z.string(),
					label: z.string().optional(),
					emails_domain_id: z.int().optional(),
				}),
			}),
		},
		emailsAddress_createOutput,
		{ body: true },
	),
	'emailsAddress.get': define(
		'GET',
		'/emails/addresses/{id}',
		{ id: z.string().min(1) },
		emailsAddress_createOutput,
		{},
	),
	'emailsAddress.update': define(
		'PUT',
		'/emails/addresses/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				emails_address: z.strictObject({
					username: z.string().optional(),
					domain: z.string().optional(),
					name: z.string().optional(),
					label: z.string().optional(),
					emails_domain_id: z.int().optional(),
				}),
			}),
		},
		emailsAddress_createOutput,
		{ body: true },
	),
	'emailsAddress.remove': define(
		'DELETE',
		'/emails/addresses/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'emailsBroadcast.list': define(
		'GET',
		'/workspaces/{workspace_id}/emails/broadcasts',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					status: z.string().optional(),
				})
				.optional(),
		},
		z.object({
			data: emailsBroadcast_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'emailsBroadcast.create': define(
		'POST',
		'/workspaces/{workspace_id}/emails/broadcasts',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				emails_broadcast: z.strictObject({
					name: z.string(),
					subject: z.string().optional(),
					preheadline: z.string().nullable().optional(),
					from_email: z.string(),
					reply_to_email: z.string().nullable().optional(),
					html_body: z.string().nullable().optional(),
					markdown_body: z.string().nullable().optional(),
					text_body: z.string().nullable().optional(),
					template_id: z.int().nullable().optional(),
					filter_id: z.union([z.string(), z.int(), z.null()]).optional(),
					send_immediately: z.boolean().optional(),
					split_test: z.boolean().optional(),
					split_test_percentage: z.int().min(1).max(100).optional(),
					split_test_wait_time: z.int().min(0).optional(),
					variants: z
						.array(
							z.strictObject({
								subject: z.string().min(1).max(150),
								preheadline: z.string().max(150).nullable().optional(),
							}),
						)
						.max(1)
						.optional(),
					smart_sending: z.boolean().optional(),
					smart_sending_time: z.number().nullable().optional(),
					smart_sending_unit: z
						.union([z.literal('hour'), z.literal('day'), z.literal(null)])
						.optional(),
					send_at: z.string().nullable().optional(),
					send_at_local_time: z.string().nullable().optional(),
					time_zone: z.string().nullable().optional(),
					external_id: z.string().nullable().optional(),
					topic_ids: z.array(z.int()).optional(),
					recipients: z
						.array(
							z.strictObject({
								email: z.string(),
								first_name: z.string().nullable().optional(),
								last_name: z.string().nullable().optional(),
							}),
						)
						.optional(),
				}),
			}),
		},
		emailsBroadcast_createOutput,
		{ body: true },
	),
	'emailsBroadcast.get': define(
		'GET',
		'/emails/broadcasts/{id}',
		{ id: z.string().min(1) },
		emailsBroadcast_createOutput,
		{},
	),
	'emailsBroadcast.update': define(
		'PATCH',
		'/emails/broadcasts/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				emails_broadcast: z.strictObject({
					name: z.string().optional(),
					subject: z.string().optional(),
					preheadline: z.string().nullable().optional(),
					from_email: z.string().optional(),
					reply_to_email: z.string().nullable().optional(),
					html_body: z.string().nullable().optional(),
					markdown_body: z.string().nullable().optional(),
					text_body: z.string().nullable().optional(),
					template_id: z.int().nullable().optional(),
					filter_id: z.union([z.string(), z.int(), z.null()]).optional(),
					split_test: z.boolean().optional(),
					split_test_percentage: z.int().min(1).max(100).optional(),
					split_test_wait_time: z.int().min(0).optional(),
					variants: z
						.array(
							z.strictObject({
								subject: z.string().min(1).max(150),
								preheadline: z.string().max(150).nullable().optional(),
							}),
						)
						.max(1)
						.optional(),
					smart_sending: z.boolean().optional(),
					smart_sending_time: z.number().nullable().optional(),
					smart_sending_unit: z
						.union([z.literal('hour'), z.literal('day'), z.literal(null)])
						.optional(),
					send_immediately: z.boolean().optional(),
					send_at: z.string().nullable().optional(),
					send_at_local_time: z.string().nullable().optional(),
					time_zone: z.string().nullable().optional(),
					external_id: z.string().nullable().optional(),
					topic_ids: z.array(z.int()).optional(),
				}),
			}),
		},
		emailsBroadcast_createOutput,
		{ body: true },
	),
	'emailsBroadcast.remove': define(
		'DELETE',
		'/emails/broadcasts/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'emailsBroadcast.resendUnopened': define(
		'POST',
		'/emails/broadcasts/{id}/resend_unopened',
		{ id: z.string().min(1) },
		emailsBroadcast_createOutput,
		{},
	),
	'emailsBroadcast.sendTest': define(
		'POST',
		'/emails/broadcasts/{id}/send_test',
		{
			id: z.string().min(1),
			body: z.strictObject({
				emails_broadcasts_send_preview_action: z.strictObject({
					recipients: z.array(z.string()).min(1).max(5),
					subject: z.string().max(998).nullable().optional(),
					from_address_id: z.union([z.int(), z.string(), z.null()]).optional(),
				}),
			}),
		},
		emailsBroadcast_sendTestOutput,
		{ body: true },
	),
	'emailsBroadcastsSendAction.list': define(
		'GET',
		'/emails/broadcasts/{broadcast_id}/send_actions',
		{
			broadcast_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: emailsBroadcastsSendAction_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'emailsBroadcastsSendAction.create': define(
		'POST',
		'/emails/broadcasts/{broadcast_id}/send_actions',
		{
			broadcast_id: z.string().min(1),
			body: z
				.strictObject({
					emails_broadcasts_send_action: z
						.strictObject({
							send_at: z.iso.datetime({ offset: true }).optional(),
						})
						.optional(),
				})
				.optional(),
		},
		emailsBroadcastsSendAction_createOutput,
		{ body: true },
	),
	'emailsBroadcast.getEmailsBroadcastStats': define(
		'GET',
		'/emails/broadcasts/{broadcast_id}/stats',
		{
			broadcast_id: z.string().min(1),
			expand: z.array(z.enum(['variants'])).optional(),
		},
		emailsBroadcast_getEmailsBroadcastStatsOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } } },
	),
	'emailsBroadcast.getEmailsBroadcastSentContent': define(
		'GET',
		'/emails/broadcasts/{broadcast_id}/sent_content',
		{ broadcast_id: z.string().min(1) },
		emailsBroadcast_getEmailsBroadcastSentContentOutput,
		{},
	),
	'emailsBroadcastsSendAction.get': define(
		'GET',
		'/emails/broadcasts/send_actions/{id}',
		{ id: z.string().min(1) },
		emailsBroadcastsSendAction_createOutput,
		{},
	),
	'emailsBroadcastsSendAction.remove': define(
		'DELETE',
		'/emails/broadcasts/send_actions/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'emailsDomain.list': define(
		'GET',
		'/workspaces/{workspace_id}/emails/domains',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: emailsDomain_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'emailsDomain.create': define(
		'POST',
		'/workspaces/{workspace_id}/emails/domains',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				emails_domain: z.strictObject({ name: z.string() }),
			}),
		},
		emailsDomain_createOutput,
		{ body: true },
	),
	'emailsDomain.get': define(
		'GET',
		'/emails/domains/{id}',
		{ id: z.string().min(1) },
		emailsDomain_createOutput,
		{},
	),
	'emailsDomain.verify': define(
		'POST',
		'/emails/domains/{id}/verify',
		{ id: z.string().min(1) },
		emailsDomain_createOutput,
		{},
	),
	'emailsSettings.get': define(
		'GET',
		'/workspaces/{workspace_id}/emails/settings',
		{ workspace_id: z.string().min(1) },
		emailsSettings_getOutput,
		{},
	),
	'emailsSettings.update': define(
		'PUT',
		'/workspaces/{workspace_id}/emails/settings',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				marketing_setting: z.strictObject({
					name: z.string().optional(),
					address_single_line: z.boolean().optional(),
					hide_branding: z.boolean().optional(),
					unsubscribe_footer: z.string().optional(),
					footer_alignment: z.enum(['left', 'center', 'right']).optional(),
					system_emails_from_address_id: z.int().nullable().optional(),
					system_emails_reply_to_address_id: z.int().nullable().optional(),
					marketing_emails_from_address_id: z.int().nullable().optional(),
					marketing_emails_reply_to_address_id: z.int().nullable().optional(),
					address: z
						.strictObject({
							address_one: z.string().optional(),
							address_two: z.string().nullable().optional(),
							city: z.string().optional(),
							postal_code: z.string().optional(),
							country_code: z.string().optional(),
							region: z.string().optional(),
						})
						.optional(),
				}),
			}),
		},
		emailsSettings_getOutput,
		{ body: true },
	),
	'emailsTemplate.list': define(
		'GET',
		'/workspaces/{workspace_id}/emails/templates',
		{
			expand: z
				.array(z.enum(['markdown_body', 'html_body', 'text_body']))
				.optional(),
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: emailsTemplate_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				expand: { wire: 'expand[]', in: 'query' },
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'emailsTemplate.create': define(
		'POST',
		'/workspaces/{workspace_id}/emails/templates',
		{
			expand: z
				.array(z.enum(['markdown_body', 'html_body', 'text_body']))
				.optional(),
			workspace_id: z.string().min(1),
			body: z.strictObject({
				emails_template: z.strictObject({
					name: z.string(),
					subject: z.string().nullable().optional(),
					html_body: z.string().nullable().optional(),
					markdown_body: z.string().nullable().optional(),
					text_body: z.string().nullable().optional(),
					from_address_id: z.int().nullable().optional(),
				}),
			}),
		},
		emailsTemplate_createOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } }, body: true },
	),
	'emailsTemplate.get': define(
		'GET',
		'/emails/templates/{id}',
		{
			expand: z
				.array(z.enum(['markdown_body', 'html_body', 'text_body']))
				.optional(),
			id: z.string().min(1),
		},
		emailsTemplate_createOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } } },
	),
	'emailsTemplate.update': define(
		'PATCH',
		'/emails/templates/{id}',
		{
			expand: z
				.array(z.enum(['markdown_body', 'html_body', 'text_body']))
				.optional(),
			id: z.string().min(1),
			body: z.strictObject({
				emails_template: z.strictObject({
					name: z.string().optional(),
					subject: z.string().nullable().optional(),
					html_body: z.string().nullable().optional(),
					markdown_body: z.string().nullable().optional(),
					text_body: z.string().nullable().optional(),
					from_address_id: z.int().nullable().optional(),
				}),
			}),
		},
		emailsTemplate_createOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } }, body: true },
	),
	'emailsTemplate.delete': define(
		'DELETE',
		'/emails/templates/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'emailsTopic.list': define(
		'GET',
		'/workspaces/{workspace_id}/emails/topics',
		{
			workspace_id: z.string().min(1),
			include_archived: z.enum(['true']).optional(),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: emailsTopic_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				include_archived: { wire: 'include_archived', in: 'query' },
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'emailsTopic.create': define(
		'POST',
		'/workspaces/{workspace_id}/emails/topics',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				emails_topic: z.strictObject({
					name: z.string(),
					description: z.string().nullable().optional(),
				}),
			}),
		},
		emailsTopic_createOutput,
		{ body: true },
	),
	'emailsTopic.get': define(
		'GET',
		'/emails/topics/{id}',
		{ id: z.string().min(1) },
		emailsTopic_createOutput,
		{},
	),
	'emailsTopic.update': define(
		'PATCH',
		'/emails/topics/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				emails_topic: z.strictObject({
					name: z.string().optional(),
					description: z.string().nullable().optional(),
				}),
			}),
		},
		emailsTopic_createOutput,
		{ body: true },
	),
	'emailsTopic.archive': define(
		'DELETE',
		'/emails/topics/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'form.list': define(
		'GET',
		'/workspaces/{workspace_id}/forms',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({ data: form_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'form.create': define(
		'POST',
		'/workspaces/{workspace_id}/forms',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({ form: z.strictObject({ name: z.string() }) }),
		},
		form_createOutput,
		{ body: true },
	),
	'form.get': define(
		'GET',
		'/forms/{id}',
		{ id: z.string().min(1) },
		form_createOutput,
		{},
	),
	'form.update': define(
		'PUT',
		'/forms/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				form: z.strictObject({ name: z.string().optional() }),
			}),
		},
		form_createOutput,
		{ body: true },
	),
	'form.remove': define(
		'DELETE',
		'/forms/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'formsFieldSet.list': define(
		'GET',
		'/forms/{form_id}/field_sets',
		{
			form_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: formsFieldSet_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'formsFieldSet.create': define(
		'POST',
		'/forms/{form_id}/field_sets',
		{
			form_id: z.string().min(1),
			body: z.strictObject({
				forms_field_set: z.strictObject({ title: z.string() }),
			}),
		},
		formsFieldSet_createOutput,
		{ body: true },
	),
	'formsFieldSet.get': define(
		'GET',
		'/forms/field_sets/{id}',
		{ id: z.string().min(1) },
		formsFieldSet_createOutput,
		{},
	),
	'formsFieldSet.update': define(
		'PUT',
		'/forms/field_sets/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				forms_field_set: z.strictObject({ title: z.string().optional() }),
			}),
		},
		formsFieldSet_createOutput,
		{ body: true },
	),
	'formsFieldSet.remove': define(
		'DELETE',
		'/forms/field_sets/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'formsField.list': define(
		'GET',
		'/forms/field_sets/{field_set_id}/fields',
		{
			field_set_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at', 'sort_order']).optional(),
		},
		z.object({
			data: formsField_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'formsField.create': define(
		'POST',
		'/forms/field_sets/{field_set_id}/fields',
		{
			field_set_id: z.string().min(1),
			body: z.strictObject({
				forms_field: z.strictObject({
					label: z.string(),
					field_type: z.string().nullable().optional(),
					allow_multiple: z.boolean().nullable().optional(),
					key: z.string(),
					hidden: z.boolean().nullable().optional(),
				}),
			}),
		},
		formsField_createOutput,
		{ body: true },
	),
	'formsField.get': define(
		'GET',
		'/forms/fields/{id}',
		{ id: z.string().min(1) },
		formsField_createOutput,
		{},
	),
	'formsField.update': define(
		'PUT',
		'/forms/fields/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				forms_field: z.strictObject({
					label: z.string().optional(),
					field_type: z.string().nullable().optional(),
					allow_multiple: z.boolean().nullable().optional(),
					key: z.string().optional(),
					hidden: z.boolean().nullable().optional(),
				}),
			}),
		},
		formsField_createOutput,
		{ body: true },
	),
	'formsField.remove': define(
		'DELETE',
		'/forms/fields/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'formsField.reorder': define(
		'POST',
		'/forms/field_sets/{field_set_id}/fields/reorder',
		{
			field_set_id: z.string().min(1),
			body: z.strictObject({ ids_in_order: z.array(z.int()) }),
		},
		formsField_reorderOutput,
		{ body: true },
	),
	'formsFieldsOption.list': define(
		'GET',
		'/forms/fields/{field_id}/options',
		{
			field_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at', 'sort_order']).optional(),
		},
		z.object({
			data: formsFieldsOption_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'formsFieldsOption.create': define(
		'POST',
		'/forms/fields/{field_id}/options',
		{
			field_id: z.string().min(1),
			body: z.strictObject({
				forms_fields_option: z.strictObject({ label: z.string() }),
			}),
		},
		formsFieldsOption_createOutput,
		{ body: true },
	),
	'formsFieldsOption.get': define(
		'GET',
		'/forms/fields/options/{id}',
		{ id: z.string().min(1) },
		formsFieldsOption_createOutput,
		{},
	),
	'formsFieldsOption.update': define(
		'PUT',
		'/forms/fields/options/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				forms_fields_option: z.strictObject({ label: z.string().optional() }),
			}),
		},
		formsFieldsOption_createOutput,
		{ body: true },
	),
	'formsFieldsOption.remove': define(
		'DELETE',
		'/forms/fields/options/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'formsSubmission.list': define(
		'GET',
		'/forms/{form_id}/submissions',
		{
			form_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: formsSubmission_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'formsSubmission.create': define(
		'POST',
		'/forms/{form_id}/submissions',
		{
			form_id: z.string().min(1),
			body: z.strictObject({
				forms_submission: z.strictObject({
					contact_id: z.int().nullable().optional(),
				}),
			}),
		},
		formsSubmission_createOutput,
		{ body: true },
	),
	'formsSubmission.get': define(
		'GET',
		'/forms/submissions/{id}',
		{ id: z.string().min(1) },
		formsSubmission_createOutput,
		{},
	),
	'formsSubmission.update': define(
		'PUT',
		'/forms/submissions/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				forms_submission: z.strictObject({
					contact_id: z.int().nullable().optional(),
				}),
			}),
		},
		formsSubmission_createOutput,
		{ body: true },
	),
	'formsSubmission.remove': define(
		'DELETE',
		'/forms/submissions/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'formsSubmissionsAnswer.list': define(
		'GET',
		'/forms/submissions/{submission_id}/answers',
		{
			submission_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: formsSubmissionsAnswer_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'formsSubmissionsAnswer.create': define(
		'POST',
		'/forms/submissions/{submission_id}/answers',
		{
			submission_id: z.string().min(1),
			body: z.strictObject({
				forms_submissions_answer: z.strictObject({
					field_id: z.int(),
					fields_option_id: z.int().nullable().optional(),
					entry: z.string().nullable().optional(),
					fields_option_ids: z.array(z.json()).nullable().optional(),
				}),
			}),
		},
		formsSubmissionsAnswer_createOutput,
		{ body: true },
	),
	'formsSubmissionsAnswer.get': define(
		'GET',
		'/forms/submissions/answers/{id}',
		{ id: z.string().min(1) },
		formsSubmissionsAnswer_createOutput,
		{},
	),
	'formsSubmissionsAnswer.update': define(
		'PUT',
		'/forms/submissions/answers/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				forms_submissions_answer: z.strictObject({
					field_id: z.string().optional(),
					fields_option_id: z.int().nullable().optional(),
					entry: z.string().nullable().optional(),
					fields_option_ids: z.array(z.json()).nullable().optional(),
				}),
			}),
		},
		formsSubmissionsAnswer_createOutput,
		{ body: true },
	),
	'formsSubmissionsAnswer.remove': define(
		'DELETE',
		'/forms/submissions/answers/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'formSubmission.list': define(
		'GET',
		'/workspaces/{workspace_id}/form_submissions',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					page_id: z.string().optional(),
					contact_id: z.string().optional(),
				})
				.optional(),
		},
		z.object({
			data: formSubmission_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'formSubmission.get': define(
		'GET',
		'/form_submissions/{id}',
		{ id: z.string().min(1) },
		formSubmission_getOutput,
		{},
	),
	'fulfillment.list': define(
		'GET',
		'/workspaces/{workspace_id}/fulfillments',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: fulfillment_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'fulfillment.create': define(
		'POST',
		'/workspaces/{workspace_id}/fulfillments',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				fulfillment: z.strictObject({
					contact_id: z.int(),
					tracking_url: z.string().nullable().optional(),
					shipping_provider: z.string().nullable().optional(),
					tracking_code: z.string().nullable().optional(),
					location_id: z.int(),
					ignore_out_of_stock: z.boolean().optional(),
					notify_customer: z.boolean().optional(),
					included_orders_invoices_line_items_attributes: z.array(
						z.strictObject({
							invoices_line_item_id: z.int().optional(),
							quantity: z.int().optional(),
						}),
					),
				}),
			}),
		},
		fulfillment_createOutput,
		{ body: true },
	),
	'fulfillment.get': define(
		'GET',
		'/fulfillments/{id}',
		{ id: z.string().min(1) },
		fulfillment_createOutput,
		{},
	),
	'fulfillment.update': define(
		'PUT',
		'/fulfillments/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				fulfillment: z.strictObject({
					tracking_url: z.string().nullable().optional(),
					shipping_provider: z.string().nullable().optional(),
					tracking_code: z.string().nullable().optional(),
					notify_customer: z.boolean().optional(),
				}),
			}),
		},
		fulfillment_createOutput,
		{ body: true },
	),
	'fulfillment.remove': define(
		'DELETE',
		'/fulfillments/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'fulfillment.cancel': define(
		'POST',
		'/fulfillments/{id}/cancel',
		{ id: z.string().min(1) },
		fulfillment_createOutput,
		{},
	),
	'fulfillmentsLocation.list': define(
		'GET',
		'/workspaces/{workspace_id}/fulfillments/locations',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at', 'sort_order']).optional(),
		},
		z.object({
			data: fulfillmentsLocation_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'fulfillmentsLocation.create': define(
		'POST',
		'/workspaces/{workspace_id}/fulfillments/locations',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				fulfillments_location: z.strictObject({
					name: z.string(),
					address_name: z.string(),
					email_address: z.string(),
					phone_number: z.string().nullable().optional(),
					archived: z.boolean().optional(),
					external_app: z.boolean().optional(),
					address: z
						.strictObject({
							address_one: z.string().optional(),
							address_two: z.string().optional(),
							city: z.string().optional(),
							region: z.string().optional(),
							country: z.string().optional(),
							postal_code: z.string().optional(),
						})
						.optional(),
				}),
			}),
		},
		fulfillmentsLocation_createOutput,
		{ body: true },
	),
	'fulfillmentsLocation.get': define(
		'GET',
		'/fulfillments/locations/{id}',
		{ id: z.string().min(1) },
		fulfillmentsLocation_createOutput,
		{},
	),
	'fulfillmentsLocation.update': define(
		'PUT',
		'/fulfillments/locations/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				fulfillments_location: z.strictObject({
					name: z.string().optional(),
					address_name: z.string().optional(),
					email_address: z.string().optional(),
					phone_number: z.string().nullable().optional(),
					archived: z.boolean().optional(),
					external_app: z.boolean().optional(),
					address: z
						.strictObject({
							address_one: z.string().optional(),
							address_two: z.string().optional(),
							city: z.string().optional(),
							region: z.string().optional(),
							country: z.string().optional(),
							postal_code: z.string().optional(),
						})
						.optional(),
				}),
			}),
		},
		fulfillmentsLocation_createOutput,
		{ body: true },
	),
	'fulfillmentsLocation.remove': define(
		'DELETE',
		'/fulfillments/locations/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'funnel.list': define(
		'GET',
		'/workspaces/{workspace_id}/funnels',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z.strictObject({ id: z.string().optional() }).optional(),
			expand: z.array(z.enum(['head_code', 'footer_code'])).optional(),
		},
		z.object({ data: funnel_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
				expand: { wire: 'expand[]', in: 'query' },
			},
			paginated: true,
		},
	),
	'funnel.create': define(
		'POST',
		'/workspaces/{workspace_id}/funnels',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				funnel: z.strictObject({
					name: z.string(),
					current_path: z.string().optional(),
					live_mode: z.boolean().optional(),
					domain_id: z.int().nullable().optional(),
					tag_ids: z.array(z.int()).optional(),
					head_code: z.string().nullable().optional(),
					head_code_mode: z.enum(['append', 'replace']).optional(),
					footer_code: z.string().nullable().optional(),
					footer_code_mode: z.enum(['append', 'replace']).optional(),
				}),
			}),
		},
		funnel_createOutput,
		{ body: true },
	),
	'funnel.get': define(
		'GET',
		'/funnels/{id}',
		{
			id: z.string().min(1),
			expand: z.array(z.enum(['head_code', 'footer_code'])).optional(),
		},
		funnel_createOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } } },
	),
	'funnel.update': define(
		'PUT',
		'/funnels/{id}',
		{
			id: z.string().min(1),
			expand: z.array(z.enum(['head_code', 'footer_code'])).optional(),
			body: z.strictObject({
				funnel: z.strictObject({
					name: z.string().optional(),
					current_path: z.string().optional(),
					live_mode: z.boolean().optional(),
					domain_id: z.int().nullable().optional(),
					favicon_image_id: z
						.union([z.int().min(1), z.string(), z.null()])
						.optional(),
					tag_ids: z
						.array(z.union([z.int().min(1), z.string()]))
						.nullable()
						.optional(),
					head_code: z.string().nullable().optional(),
					head_code_mode: z.enum(['append', 'replace']).optional(),
					footer_code: z.string().nullable().optional(),
					footer_code_mode: z.enum(['append', 'replace']).optional(),
				}),
			}),
		},
		funnel_createOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } }, body: true },
	),
	'funnel.destroy': define(
		'DELETE',
		'/funnels/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'funnel.archive': define(
		'POST',
		'/funnels/{id}/archive',
		{
			id: z.string().min(1),
			expand: z.array(z.enum(['head_code', 'footer_code'])).optional(),
		},
		funnel_createOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } } },
	),
	'funnel.unarchive': define(
		'POST',
		'/funnels/{id}/unarchive',
		{
			id: z.string().min(1),
			expand: z.array(z.enum(['head_code', 'footer_code'])).optional(),
		},
		funnel_createOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } } },
	),
	'funnelsCloneAction.list': define(
		'GET',
		'/funnels/{funnel_id}/clone_actions',
		{
			funnel_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: funnelsCloneAction_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'funnelsCloneAction.create': define(
		'POST',
		'/funnels/{funnel_id}/clone_actions',
		{ funnel_id: z.string().min(1) },
		funnelsCloneAction_createOutput,
		{},
	),
	'funnelsCloneAction.get': define(
		'GET',
		'/funnels/clone_actions/{id}',
		{ id: z.string().min(1) },
		funnelsCloneAction_createOutput,
		{},
	),
	'funnel.getFunnelStructure': define(
		'GET',
		'/funnels/{id}/structure',
		{ id: z.string().min(1) },
		funnel_getFunnelStructureOutput,
		{},
	),
	'funnel.getFunnelStats': define(
		'GET',
		'/funnels/{funnel_id}/stats',
		{
			funnel_id: z.string().min(1),
			timerange_start: z.iso.datetime({ offset: true }).optional(),
			timerange_end: z.iso.datetime({ offset: true }).optional(),
			expand: z.array(z.enum(['steps'])).optional(),
		},
		funnel_getFunnelStatsOutput,
		{
			parameters: {
				timerange_start: { wire: 'timerange_start', in: 'query' },
				timerange_end: { wire: 'timerange_end', in: 'query' },
				expand: { wire: 'expand[]', in: 'query' },
			},
		},
	),
	'funnelsSplitTestStep.listFunnelSplitTestSteps': define(
		'GET',
		'/funnels/{funnel_id}/split_test_steps',
		{ funnel_id: z.string().min(1) },
		funnelsSplitTestStep_listFunnelSplitTestStepsOutput,
		{},
	),
	'funnelsSplitTestStep.createFunnelSplitTestStep': define(
		'POST',
		'/funnels/{funnel_id}/split_test_steps',
		{
			funnel_id: z.string().min(1),
			body: z.strictObject({
				split_test_step: z.strictObject({
					variants: z
						.array(
							z.strictObject({
								page_id: z.int().optional(),
								weight: z.int().optional(),
							}),
						)
						.min(1)
						.max(2),
					show_page_step_id: z.union([z.int(), z.string()]).optional(),
				}),
			}),
		},
		funnelsSplitTestStep_createFunnelSplitTestStepOutput,
		{ body: true },
	),
	'funnelsSplitTestStep.getFunnelSplitTestStep': define(
		'GET',
		'/funnels/{funnel_id}/split_test_steps/{id}',
		{ funnel_id: z.string().min(1), id: z.string().min(1) },
		funnelsSplitTestStep_createFunnelSplitTestStepOutput,
		{},
	),
	'funnelsSplitTestStep.updateFunnelSplitTestStep': define(
		'PATCH',
		'/funnels/{funnel_id}/split_test_steps/{id}',
		{
			funnel_id: z.string().min(1),
			id: z.string().min(1),
			body: z.strictObject({
				split_test_step: z.strictObject({
					variants: z
						.array(
							z.strictObject({
								page_id: z.int().optional(),
								weight: z.int().optional(),
							}),
						)
						.min(2)
						.max(2),
				}),
			}),
		},
		funnelsSplitTestStep_createFunnelSplitTestStepOutput,
		{ body: true },
	),
	'funnelsSplitTestStep.destroyFunnelSplitTestStep': define(
		'DELETE',
		'/funnels/{funnel_id}/split_test_steps/{id}',
		{
			funnel_id: z.string().min(1),
			id: z.string().min(1),
			branch: z.enum(['left', 'right', 'both']).optional(),
		},
		z.never(),
		{ parameters: { branch: { wire: 'branch', in: 'query' } } },
	),
	'funnelsConditionalSplitStep.listFunnelConditionalSplitSteps': define(
		'GET',
		'/funnels/{funnel_id}/conditional_split_steps',
		{ funnel_id: z.string().min(1), expand: z.enum(['filter']).optional() },
		funnelsConditionalSplitStep_listFunnelConditionalSplitStepsOutput,
		{ parameters: { expand: { wire: 'expand[]', in: 'query' } } },
	),
	'funnelsConditionalSplitStep.createFunnelConditionalSplitStep': define(
		'POST',
		'/funnels/{funnel_id}/conditional_split_steps',
		{
			funnel_id: z.string().min(1),
			body: z
				.strictObject({
					conditional_split_step: z
						.strictObject({
							condition: z
								.strictObject({ filter_id: z.string().optional() })
								.optional(),
							branches: z
								.array(
									z.strictObject({
										page_id: z.int().optional(),
										page_ids: z.array(z.int()).optional(),
									}),
								)
								.min(0)
								.max(2)
								.optional(),
							show_page_step_id: z.union([z.int(), z.string()]).optional(),
						})
						.optional(),
				})
				.optional(),
		},
		funnelsConditionalSplitStep_createFunnelConditionalSplitStepOutput,
		{ body: true },
	),
	'funnelsConditionalSplitStep.getFunnelConditionalSplitStep': define(
		'GET',
		'/funnels/{funnel_id}/conditional_split_steps/{id}',
		{ funnel_id: z.string().min(1), id: z.string().min(1) },
		funnelsConditionalSplitStep_createFunnelConditionalSplitStepOutput,
		{},
	),
	'funnelsConditionalSplitStep.updateFunnelConditionalSplitStep': define(
		'PATCH',
		'/funnels/{funnel_id}/conditional_split_steps/{id}',
		{
			funnel_id: z.string().min(1),
			id: z.string().min(1),
			body: z.strictObject({
				conditional_split_step: z.strictObject({
					condition: z
						.strictObject({ filter_id: z.string().optional() })
						.optional(),
					branches: z
						.array(
							z.strictObject({
								page_id: z.int().optional(),
								page_ids: z.array(z.int()).optional(),
							}),
						)
						.min(2)
						.max(2)
						.optional(),
				}),
			}),
		},
		funnelsConditionalSplitStep_createFunnelConditionalSplitStepOutput,
		{ body: true },
	),
	'funnelsConditionalSplitStep.destroyFunnelConditionalSplitStep': define(
		'DELETE',
		'/funnels/{funnel_id}/conditional_split_steps/{id}',
		{
			funnel_id: z.string().min(1),
			id: z.string().min(1),
			branch: z.enum(['matched', 'unmatched', 'both']).optional(),
		},
		z.never(),
		{ parameters: { branch: { wire: 'branch', in: 'query' } } },
	),
	'funnelsTag.list': define(
		'GET',
		'/workspaces/{workspace_id}/funnels/tags',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					name: z.string().optional(),
				})
				.optional(),
		},
		z.object({
			data: contactsTag_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'funnelsTag.create': define(
		'POST',
		'/workspaces/{workspace_id}/funnels/tags',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				funnels_tag: z.strictObject({
					name: z.string(),
					color: z.string().optional(),
				}),
			}),
		},
		contactsTag_createOutput,
		{ body: true },
	),
	'funnelsTag.get': define(
		'GET',
		'/funnels/tags/{id}',
		{ id: z.string().min(1) },
		contactsTag_createOutput,
		{},
	),
	'funnelsTag.update': define(
		'PUT',
		'/funnels/tags/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				funnels_tag: z.strictObject({
					name: z.string().optional(),
					color: z.string().optional(),
				}),
			}),
		},
		contactsTag_createOutput,
		{ body: true },
	),
	'funnelsTag.remove': define(
		'DELETE',
		'/funnels/tags/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'video.list': define(
		'GET',
		'/workspaces/{workspace_id}/videos',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			'filter[status]': z.string().optional(),
		},
		z.object({ data: video_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				'filter[status]': { wire: 'filter[status]', in: 'query' },
			},
			paginated: true,
		},
	),
	'video.create': define(
		'POST',
		'/workspaces/{workspace_id}/videos',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				video: z.strictObject({
					name: z.string().nullable().optional(),
					upload_source_url: z.string().max(4096),
					poster_image_id: z.union([z.int(), z.string(), z.null()]).optional(),
				}),
			}),
		},
		video_createOutput,
		{ body: true },
	),
	'video.get': define(
		'GET',
		'/videos/{id}',
		{ id: z.string().min(1) },
		video_createOutput,
		{},
	),
	'video.update': define(
		'PUT',
		'/videos/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				video: z.strictObject({
					name: z.string().nullable().optional(),
					upload_source_url: z.string().max(4096).optional(),
					poster_image_id: z.union([z.int(), z.string(), z.null()]).optional(),
				}),
			}),
		},
		video_createOutput,
		{ body: true },
	),
	'video.remove': define(
		'DELETE',
		'/videos/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'image.list': define(
		'GET',
		'/workspaces/{workspace_id}/images',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({ data: image_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'image.create': define(
		'POST',
		'/workspaces/{workspace_id}/images',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				image: z.strictObject({
					alt_text: z.string().nullable().optional(),
					name: z.string().nullable().optional(),
					upload_source_url: z.string(),
				}),
			}),
		},
		image_createOutput,
		{ body: true },
	),
	'image.get': define(
		'GET',
		'/images/{id}',
		{ id: z.string().min(1) },
		image_createOutput,
		{},
	),
	'image.update': define(
		'PUT',
		'/images/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				image: z.strictObject({
					alt_text: z.string().nullable().optional(),
					name: z.string().nullable().optional(),
					upload_source_url: z.string().optional(),
				}),
			}),
		},
		image_createOutput,
		{ body: true },
	),
	'image.remove': define(
		'DELETE',
		'/images/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'ordersAppliedTag.list': define(
		'GET',
		'/orders/{order_id}/applied_tags',
		{
			order_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: ordersAppliedTag_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'ordersAppliedTag.create': define(
		'POST',
		'/orders/{order_id}/applied_tags',
		{
			order_id: z.string().min(1),
			body: z.strictObject({
				orders_applied_tag: z.strictObject({ tag_id: z.int() }),
			}),
		},
		ordersAppliedTag_createOutput,
		{ body: true },
	),
	'ordersAppliedTag.get': define(
		'GET',
		'/orders/applied_tags/{id}',
		{ id: z.string().min(1) },
		ordersAppliedTag_createOutput,
		{},
	),
	'ordersAppliedTag.remove': define(
		'DELETE',
		'/orders/applied_tags/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'order.list': define(
		'GET',
		'/workspaces/{workspace_id}/orders',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			stored_filter_id: z.string().optional(),
			stable_id: z.string().optional(),
			filter: z
				.strictObject({
					contact_id: z.string().optional(),
					id: z.string().optional(),
					order_type: z
						.enum(['subscription-order', 'one-time-order'])
						.optional(),
					live_mode: z.boolean().optional(),
				})
				.optional(),
		},
		z.object({ data: order_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				stored_filter_id: { wire: 'stored_filter_id', in: 'query' },
				stable_id: { wire: 'stable_id', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'order.create': define(
		'POST',
		'/workspaces/{workspace_id}/orders',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				order: z.strictObject({
					order_type: z.enum(['one-time-order', 'subscription-order']),
					live_mode: z.boolean(),
					contact_id: z.int().optional(),
					contact_attributes: z
						.strictObject({ email_address: z.string() })
						.optional(),
					line_items_attributes: z.array(
						z.strictObject({
							variant_id: z.int(),
							products_price_id: z.int(),
							quantity: z.int().min(1),
						}),
					),
					shipping_address_first_name: z.string().nullable().optional(),
					shipping_address_last_name: z.string().nullable().optional(),
					shipping_address_organization_name: z.string().nullable().optional(),
					shipping_address_phone_number: z.string().nullable().optional(),
					shipping_address_street_one: z.string().nullable().optional(),
					shipping_address_street_two: z.string().nullable().optional(),
					shipping_address_city: z.string().nullable().optional(),
					shipping_address_region: z.string().nullable().optional(),
					shipping_address_country: z.string().nullable().optional(),
					shipping_address_postal_code: z.string().nullable().optional(),
					billing_address_street_one: z.string().nullable().optional(),
					billing_address_street_two: z.string().nullable().optional(),
					billing_address_city: z.string().nullable().optional(),
					billing_address_region: z.string().nullable().optional(),
					billing_address_country: z.string().nullable().optional(),
					billing_address_postal_code: z.string().nullable().optional(),
					notes: z.string().nullable().optional(),
					billing_status: z.string().optional(),
					service_status: z.string().optional(),
					next_charge_at: z.string().nullable().optional(),
					activated_at: z.string().nullable().optional(),
					canceled_at: z.string().nullable().optional(),
					canceled_by: z.string().nullable().optional(),
					cancel_reason: z.string().nullable().optional(),
					cancel_description: z.string().nullable().optional(),
					churned_at: z.string().nullable().optional(),
					external_id: z.string().nullable().optional(),
				}),
			}),
		},
		order_createOutput,
		{ body: true },
	),
	'order.get': define(
		'GET',
		'/orders/{id}',
		{ id: z.string().min(1) },
		order_createOutput,
		{},
	),
	'order.update': define(
		'PUT',
		'/orders/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				order: z.strictObject({
					trial_end_at: z.iso.datetime({ offset: true }).nullable().optional(),
					renewal_at: z.iso.datetime({ offset: true }).nullable().optional(),
					notes: z.string().nullable().optional(),
					billing_status: z.string().optional(),
					service_status: z.string().optional(),
					external_id: z.string().nullable().optional(),
					shipping_address_first_name: z.string().nullable().optional(),
					shipping_address_last_name: z.string().nullable().optional(),
					shipping_address_organization_name: z.string().nullable().optional(),
					shipping_address_phone_number: z.string().nullable().optional(),
					shipping_address_street_one: z.string().nullable().optional(),
					shipping_address_street_two: z.string().nullable().optional(),
					shipping_address_city: z.string().nullable().optional(),
					shipping_address_region: z.string().nullable().optional(),
					shipping_address_country: z.string().nullable().optional(),
					shipping_address_postal_code: z.string().nullable().optional(),
					billing_address_street_one: z.string().nullable().optional(),
					billing_address_street_two: z.string().nullable().optional(),
					billing_address_city: z.string().nullable().optional(),
					billing_address_region: z.string().nullable().optional(),
					billing_address_country: z.string().nullable().optional(),
					billing_address_postal_code: z.string().nullable().optional(),
					activated_at: z.iso.datetime({ offset: true }).nullable().optional(),
					canceled_at: z.iso.datetime({ offset: true }).nullable().optional(),
					canceled_by: z.string().nullable().optional(),
					cancel_reason: z.string().nullable().optional(),
					cancel_description: z.string().nullable().optional(),
					churned_at: z.iso.datetime({ offset: true }).nullable().optional(),
					next_charge_at: z.iso
						.datetime({ offset: true })
						.nullable()
						.optional(),
				}),
			}),
		},
		order_createOutput,
		{ body: true },
	),
	'order.cancel': define(
		'POST',
		'/orders/{id}/cancel',
		{
			id: z.string().min(1),
			body: z
				.strictObject({
					order: z
						.strictObject({
							cancel_reason: z.string().optional(),
							cancel_description: z.string().nullable().optional(),
							effective_date: z.string().optional(),
							cancelation_proration: z.boolean().optional(),
							canceled_by: z.string().optional(),
							voidable_invoices: z.array(z.int()).optional(),
						})
						.optional(),
				})
				.optional(),
		},
		order_createOutput,
		{ body: true },
	),
	'ordersInvoicesRestock.listRestocks': define(
		'GET',
		'/workspaces/{workspace_id}/orders/invoices/restocks',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: ordersInvoicesRestock_listRestocksOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'ordersInvoicesRestock.getRestock': define(
		'GET',
		'/orders/invoices/restocks/{id}',
		{ id: z.string().min(1) },
		ordersInvoicesRestock_getRestockOutput,
		{},
	),
	'ordersInvoice.list': define(
		'GET',
		'/orders/{order_id}/invoices',
		{
			order_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					status: z.string().optional(),
					invoice_type: z.string().optional(),
					invoice_number: z.string().optional(),
					external_id: z.string().optional(),
				})
				.optional(),
		},
		z.object({
			data: ordersInvoice_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'ordersInvoice.create': define(
		'POST',
		'/orders/{order_id}/invoices',
		{
			order_id: z.string().min(1),
			body: z.strictObject({
				orders_invoice: z.strictObject({
					external_id: z.string(),
					status: z.enum([
						'unpaid',
						'paid',
						'voided',
						'refunded',
						'disputed',
						'past-due',
					]),
					invoice_type: z
						.enum([
							'initial',
							'renewal',
							'interim',
							'cancellation',
							'one_time',
							'refund',
							'charge',
							'one_time_sale',
						])
						.optional(),
					invoice_number: z.string().nullable().optional(),
					shipping_amount: z.string().nullable().optional(),
					issued_at: z.iso.datetime({ offset: true }).nullable().optional(),
					due_at: z.iso.datetime({ offset: true }).nullable().optional(),
					paid_at: z.iso.datetime({ offset: true }).nullable().optional(),
					line_items_attributes: z
						.array(
							z.strictObject({
								amount: z.string(),
								quantity: z.int(),
								variant_id: z.int(),
								products_price_id: z.int(),
								description: z.string().nullable().optional(),
							}),
						)
						.optional(),
				}),
			}),
		},
		ordersInvoice_createOutput,
		{ body: true },
	),
	'ordersInvoice.get': define(
		'GET',
		'/orders/invoices/{id}',
		{ id: z.string().min(1) },
		ordersInvoice_createOutput,
		{},
	),
	'ordersInvoice.update': define(
		'PUT',
		'/orders/invoices/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				orders_invoice: z.strictObject({
					status: z
						.enum([
							'unpaid',
							'paid',
							'voided',
							'refunded',
							'disputed',
							'past-due',
						])
						.optional(),
					external_id: z.string().optional(),
					invoice_number: z.string().nullable().optional(),
					shipping_amount: z.string().nullable().optional(),
					issued_at: z.iso.datetime({ offset: true }).nullable().optional(),
					due_at: z.iso.datetime({ offset: true }).nullable().optional(),
					paid_at: z.iso.datetime({ offset: true }).nullable().optional(),
					line_items_attributes: z
						.array(
							z.strictObject({
								id: z.int(),
								amount: z.string().optional(),
								quantity: z.int().optional(),
								description: z.string().nullable().optional(),
							}),
						)
						.optional(),
				}),
			}),
		},
		ordersInvoice_createOutput,
		{ body: true },
	),
	'ordersInvoice.abandon': define(
		'POST',
		'/orders/invoices/{id}/abandon',
		{ id: z.string().min(1) },
		ordersInvoice_createOutput,
		{},
	),
	'ordersInvoice.listWorkspace': define(
		'GET',
		'/workspaces/{workspace_id}/orders/invoices',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					status: z.string().optional(),
					invoice_type: z.string().optional(),
					invoice_number: z.string().optional(),
					external_id: z.string().optional(),
				})
				.optional(),
		},
		z.object({
			data: ordersInvoice_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'ordersTransaction.list': define(
		'GET',
		'/orders/{order_id}/transactions',
		{
			order_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: ordersTransaction_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'ordersTransaction.get': define(
		'GET',
		'/orders/transactions/{id}',
		{ id: z.string().min(1) },
		ordersTransaction_getOutput,
		{},
	),
	'ordersTransaction.refund': define(
		'POST',
		'/orders/transactions/{id}/refund',
		{
			id: z.string().min(1),
			body: z
				.strictObject({
					orders_transaction: z
						.strictObject({
							reason: z.string().optional(),
							partial: z.boolean().optional(),
						})
						.optional(),
				})
				.optional(),
		},
		ordersTransaction_getOutput,
		{ body: true },
	),
	'ordersLineItemsChange.preview': define(
		'POST',
		'/orders/line_items/{line_item_id}/changes',
		{
			line_item_id: z.union([z.int(), z.string()]),
			body: z.strictObject({
				orders_line_items_change: z.strictObject({
					products_price_id: z.union([z.int(), z.string()]),
					prorate: z.boolean().nullable().optional(),
					effective_time: z
						.union([
							z.literal('now'),
							z.literal('next_renewal'),
							z.literal(null),
						])
						.optional(),
				}),
			}),
		},
		ordersLineItemsChange_previewOutput,
		{ body: true },
	),
	'ordersLineItemsChange.perform': define(
		'POST',
		'/orders/line_items/{line_item_id}/changes/perform',
		{
			line_item_id: z.union([z.int(), z.string()]),
			body: z.strictObject({
				orders_line_items_change: z.strictObject({
					products_price_id: z.union([z.int(), z.string()]),
					prorate: z.boolean().nullable().optional(),
					effective_time: z
						.union([
							z.literal('now'),
							z.literal('next_renewal'),
							z.literal(null),
						])
						.optional(),
				}),
			}),
		},
		ordersLineItemsChange_previewOutput,
		{ body: true },
	),
	'ordersTag.list': define(
		'GET',
		'/workspaces/{workspace_id}/orders/tags',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: contactsTag_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'ordersTag.create': define(
		'POST',
		'/workspaces/{workspace_id}/orders/tags',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				orders_tag: z.strictObject({
					name: z.string(),
					color: z.string().optional(),
				}),
			}),
		},
		contactsTag_createOutput,
		{ body: true },
	),
	'ordersTag.get': define(
		'GET',
		'/orders/tags/{id}',
		{ id: z.string().min(1) },
		contactsTag_createOutput,
		{},
	),
	'ordersTag.update': define(
		'PUT',
		'/orders/tags/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				orders_tag: z.strictObject({
					name: z.string().optional(),
					color: z.string().optional(),
				}),
			}),
		},
		contactsTag_createOutput,
		{ body: true },
	),
	'ordersTag.remove': define(
		'DELETE',
		'/orders/tags/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'page.list': define(
		'GET',
		'/workspaces/{workspace_id}/pages',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					theme_id: z.string().optional(),
					funnel_pages: z.boolean().optional(),
					funnel_ids: z.string().optional(),
				})
				.optional(),
			expand: z
				.array(z.enum(['head_code', 'footer_code', 'custom_css', 'markup']))
				.optional(),
			markup_placeholders: z.boolean().optional(),
		},
		z.object({ data: page_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
				expand: { wire: 'expand[]', in: 'query' },
				markup_placeholders: { wire: 'markup_placeholders', in: 'query' },
			},
			paginated: true,
		},
	),
	'page.create': define(
		'POST',
		'/workspaces/{workspace_id}/pages',
		{
			workspace_id: z.string().min(1),
			expand: z
				.array(z.enum(['head_code', 'footer_code', 'custom_css', 'markup']))
				.optional(),
			markup_placeholders: z.boolean().optional(),
			body: z.strictObject({
				page: z.strictObject({
					name: z.string(),
					current_path: z.string().optional(),
					theme_id: z.int().optional(),
					description: z.string().nullable().optional(),
					seo_title: z.string().nullable().optional(),
					seo_description: z.string().nullable().optional(),
					seo_index: z.boolean().optional(),
					block_ai_crawler: z.boolean().optional(),
					block_ai_search: z.boolean().optional(),
					block_ai_assistant: z.boolean().optional(),
					sort_order: z.int().optional(),
					funnel: z
						.strictObject({
							funnel_id: z.string().optional(),
							after_show_page_step_id: z
								.union([z.int(), z.string(), z.null()])
								.optional(),
							show_page_step_id: z.string().optional(),
						})
						.optional(),
					show_page_step: z
						.strictObject({
							product_ids: z.array(z.string()).optional(),
							bumps: z
								.array(
									z.strictObject({
										product_id: z.string(),
										preheadline: z.string().optional(),
									}),
								)
								.optional(),
						})
						.optional(),
					head_code: z.string().nullable().optional(),
					head_code_mode: z.enum(['append', 'replace']).optional(),
					footer_code: z.string().nullable().optional(),
					footer_code_mode: z.enum(['append', 'replace']).optional(),
					custom_css: z.string().nullable().optional(),
					custom_css_mode: z.enum(['append', 'replace']).optional(),
					markup: z.string().optional(),
				}),
			}),
		},
		page_createOutput,
		{
			parameters: {
				expand: { wire: 'expand[]', in: 'query' },
				markup_placeholders: { wire: 'markup_placeholders', in: 'query' },
			},
			body: true,
		},
	),
	'page.createExternal': define(
		'POST',
		'/workspaces/{workspace_id}/pages/external',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				page: z.strictObject({
					name: z.string().optional(),
					description: z.string().nullable().optional(),
					external_url: z.string(),
					sort_order: z.int().optional(),
					funnel: z
						.strictObject({
							funnel_id: z.string().optional(),
							after_show_page_step_id: z
								.union([z.int(), z.string()])
								.optional(),
							show_page_step_id: z.union([z.int(), z.string()]).optional(),
						})
						.optional(),
				}),
			}),
		},
		page_createOutput,
		{ body: true },
	),
	'page.createCustomHtml': define(
		'POST',
		'/workspaces/{workspace_id}/pages/custom_html',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				page: z.strictObject({
					name: z.string(),
					description: z.string().nullable().optional(),
					custom_html: z.string(),
					current_path: z.string().optional(),
					sort_order: z.int().optional(),
					funnel: z
						.strictObject({
							funnel_id: z.union([z.int(), z.string()]).optional(),
							after_show_page_step_id: z
								.union([z.int(), z.string()])
								.optional(),
							show_page_step_id: z.union([z.int(), z.string()]).optional(),
						})
						.optional(),
				}),
			}),
		},
		page_createOutput,
		{ body: true },
	),
	'page.get': define(
		'GET',
		'/pages/{id}',
		{
			id: z.string().min(1),
			expand: z
				.array(z.enum(['head_code', 'footer_code', 'custom_css', 'markup']))
				.optional(),
			markup_placeholders: z.boolean().optional(),
		},
		page_createOutput,
		{
			parameters: {
				expand: { wire: 'expand[]', in: 'query' },
				markup_placeholders: { wire: 'markup_placeholders', in: 'query' },
			},
		},
	),
	'page.update': define(
		'PUT',
		'/pages/{id}',
		{
			id: z.string().min(1),
			expand: z
				.array(z.enum(['head_code', 'footer_code', 'custom_css', 'markup']))
				.optional(),
			markup_placeholders: z.boolean().optional(),
			body: z.strictObject({
				page: z.strictObject({
					name: z.string().optional(),
					description: z.string().nullable().optional(),
					sort_order: z.int().optional(),
					funnel: z
						.strictObject({
							show_page_step_id: z.union([z.int(), z.string()]).optional(),
						})
						.optional(),
					current_path: z.string().optional(),
					custom_html: z.string().min(1).optional(),
					seo_title: z.string().nullable().optional(),
					seo_description: z.string().nullable().optional(),
					seo_index: z.boolean().optional(),
					block_ai_crawler: z.boolean().optional(),
					block_ai_search: z.boolean().optional(),
					block_ai_assistant: z.boolean().optional(),
					head_code: z.string().nullable().optional(),
					head_code_mode: z.enum(['append', 'replace']).optional(),
					footer_code: z.string().nullable().optional(),
					footer_code_mode: z.enum(['append', 'replace']).optional(),
					custom_css: z.string().nullable().optional(),
					custom_css_mode: z.enum(['append', 'replace']).optional(),
					markup: z.string().nullable().optional(),
					external_url: z.string().optional(),
					show_page_step: z
						.strictObject({
							product_ids: z.array(z.string()).optional(),
							bumps: z
								.array(
									z.strictObject({
										product_id: z.string(),
										preheadline: z.string().optional(),
									}),
								)
								.optional(),
						})
						.optional(),
				}),
			}),
		},
		page_createOutput,
		{
			parameters: {
				expand: { wire: 'expand[]', in: 'query' },
				markup_placeholders: { wire: 'markup_placeholders', in: 'query' },
			},
			body: true,
		},
	),
	'page.delete': define(
		'DELETE',
		'/pages/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'page.getPageCustomHtml': define(
		'GET',
		'/pages/{id}/custom_html',
		{ id: z.string().min(1) },
		page_getPageCustomHtmlOutput,
		{},
	),
	'page.removeProductsFrom': define(
		'DELETE',
		'/pages/{id}/products',
		{
			id: z.string().min(1),
			body: z.strictObject({ product_ids: z.array(z.string()) }),
		},
		z.never(),
		{ body: true },
	),
	'page.getPageStats': define(
		'GET',
		'/pages/{page_id}/stats',
		{
			page_id: z.string().min(1),
			timerange_start: z.iso.datetime({ offset: true }).optional(),
			timerange_end: z.iso.datetime({ offset: true }).optional(),
		},
		page_getPageStatsOutput,
		{
			parameters: {
				timerange_start: { wire: 'timerange_start', in: 'query' },
				timerange_end: { wire: 'timerange_end', in: 'query' },
			},
		},
	),
	'page.listPageElements': define(
		'GET',
		'/pages/{page_id}/elements',
		{
			page_id: z.string().min(1),
			type: z.string().optional(),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
		},
		z.object({
			data: page_listPageElementsOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				type: { wire: 'type', in: 'query' },
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
			},
			paginated: true,
		},
	),
	'page.updatePageElements': define(
		'PUT',
		'/pages/{page_id}/elements',
		{
			page_id: z.string().min(1),
			body: z.strictObject({
				if_unmodified_since: z.iso.datetime({ offset: true }),
				operations: z
					.array(
						z.strictObject({
							element_id: z.string(),
							set: z.strictObject({
								alt: z.string().max(1000).optional(),
								width: z.string().optional(),
								height: z.string().optional(),
								lazy_loading: z.boolean().optional(),
								href: z.string().max(2048).optional(),
								target: z.enum(['_self', '_blank']).optional(),
								aria_label: z.string().max(1000).optional(),
								level: z.enum(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']).optional(),
								text: z.string().max(10000).optional(),
							}),
						}),
					)
					.max(100),
			}),
		},
		page_updatePageElementsOutput,
		{ body: true },
	),
	'page.updatePageElement': define(
		'PUT',
		'/pages/{page_id}/elements/{id}',
		{
			page_id: z.string().min(1),
			id: z.string().min(1),
			body: z.strictObject({
				element: z.strictObject({
					alt: z.string().max(1000).optional(),
					width: z.string().optional(),
					height: z.string().optional(),
					lazy_loading: z.boolean().optional(),
					href: z.string().max(2048).optional(),
					target: z.enum(['_self', '_blank']).optional(),
					aria_label: z.string().max(1000).optional(),
					level: z.enum(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']).optional(),
					text: z.string().max(10000).optional(),
				}),
			}),
		},
		page_updatePageElementOutput,
		{ body: true },
	),
	'product.list': define(
		'GET',
		'/workspaces/{workspace_id}/products',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					visible_in_store: z
						.union([z.literal(true), z.literal(false)])
						.optional(),
					visible_in_customer_center: z
						.union([z.literal(true), z.literal(false)])
						.optional(),
					archived: z.union([z.literal(true), z.literal(false)]).optional(),
				})
				.optional(),
		},
		z.object({ data: product_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'product.create': define(
		'POST',
		'/workspaces/{workspace_id}/products',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				product: z.strictObject({
					name: z.string(),
					current_path: z.string().nullable().optional(),
					visible_in_store: z.boolean().nullable().optional(),
					visible_in_customer_center: z.boolean().nullable().optional(),
					seo_title: z.string().nullable().optional(),
					seo_description: z.string().nullable().optional(),
					seo_image_id: z.string().nullable().optional(),
					commissionable: z.boolean().nullable().optional(),
					image_ids: z.array(z.json()).nullable().optional(),
					redirect_funnel_id: z.string().nullable().optional(),
					cancellation_funnel_url: z.string().nullable().optional(),
					tag_ids: z.array(z.int()).optional(),
					variant_properties: z
						.array(
							z.strictObject({
								id: z.int().optional(),
								name: z.string().optional(),
							}),
						)
						.optional(),
				}),
			}),
		},
		product_createOutput,
		{ body: true },
	),
	'product.get': define(
		'GET',
		'/products/{id}',
		{ id: z.string().min(1) },
		product_createOutput,
		{},
	),
	'product.update': define(
		'PUT',
		'/products/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				product: z.strictObject({
					name: z.string().optional(),
					current_path: z.string().nullable().optional(),
					visible_in_store: z.boolean().nullable().optional(),
					visible_in_customer_center: z.boolean().nullable().optional(),
					seo_title: z.string().nullable().optional(),
					seo_description: z.string().nullable().optional(),
					seo_image_id: z.string().nullable().optional(),
					commissionable: z.boolean().nullable().optional(),
					image_ids: z.array(z.json()).nullable().optional(),
					variant_ids: z.array(z.json()).nullable().optional(),
					price_ids: z.array(z.json()).nullable().optional(),
					redirect_funnel_id: z.string().nullable().optional(),
					cancellation_funnel_url: z.string().nullable().optional(),
					tag_ids: z.array(z.int()).optional(),
					variant_properties: z
						.array(
							z.strictObject({
								id: z.int().optional(),
								name: z.string().optional(),
							}),
						)
						.optional(),
				}),
			}),
		},
		product_createOutput,
		{ body: true },
	),
	'product.archive': define(
		'POST',
		'/products/{id}/archive',
		{ id: z.string().min(1) },
		product_createOutput,
		{},
	),
	'product.unarchive': define(
		'POST',
		'/products/{id}/unarchive',
		{ id: z.string().min(1) },
		product_createOutput,
		{},
	),
	'productsCollection.list': define(
		'GET',
		'/workspaces/{workspace_id}/products/collections',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					visible_in_store: z
						.union([z.literal(true), z.literal(false)])
						.optional(),
					archived: z.union([z.literal(true), z.literal(false)]).optional(),
				})
				.optional(),
		},
		z.object({
			data: productsCollection_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'productsCollection.create': define(
		'POST',
		'/workspaces/{workspace_id}/products/collections',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				products_collection: z.strictObject({
					name: z.string(),
					description: z.string().nullable().optional(),
					collection_type: z.string().nullable().optional(),
					product_ids: z.array(z.json()).nullable().optional(),
					sort_method: z
						.union([
							z.literal('manually'),
							z.literal('name_asc'),
							z.literal('name_desc'),
							z.literal('price_desc'),
							z.literal('price_asc'),
							z.literal('added_at_desc'),
							z.literal('added_at_asc'),
							z.literal('created_at_desc'),
							z.literal('created_at_asc'),
							z.literal(null),
						])
						.optional(),
					image_id: z.string().nullable().optional(),
					visible_in_store: z.boolean().nullable().optional(),
					seo_title: z.string().nullable().optional(),
					seo_description: z.string().nullable().optional(),
					social_image_id: z.string().nullable().optional(),
				}),
			}),
		},
		productsCollection_createOutput,
		{ body: true },
	),
	'productsCollection.get': define(
		'GET',
		'/products/collections/{id}',
		{ id: z.string().min(1) },
		productsCollection_createOutput,
		{},
	),
	'productsCollection.update': define(
		'PUT',
		'/products/collections/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				products_collection: z.strictObject({
					name: z.string().optional(),
					description: z.string().nullable().optional(),
					collection_type: z.string().nullable().optional(),
					product_ids: z.array(z.json()).nullable().optional(),
					sort_method: z
						.union([
							z.literal('manually'),
							z.literal('name_asc'),
							z.literal('name_desc'),
							z.literal('price_desc'),
							z.literal('price_asc'),
							z.literal('added_at_desc'),
							z.literal('added_at_asc'),
							z.literal('created_at_desc'),
							z.literal('created_at_asc'),
							z.literal(null),
						])
						.optional(),
					image_id: z.string().nullable().optional(),
					visible_in_store: z.boolean().nullable().optional(),
					seo_title: z.string().nullable().optional(),
					seo_description: z.string().nullable().optional(),
					social_image_id: z.string().nullable().optional(),
				}),
			}),
		},
		productsCollection_createOutput,
		{ body: true },
	),
	'productsPrice.list': define(
		'GET',
		'/products/{product_id}/prices',
		{
			product_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					variant_id: z.string().optional(),
					visible: z.union([z.literal(true), z.literal(false)]).optional(),
					archived: z.union([z.literal(true), z.literal(false)]).optional(),
				})
				.optional(),
		},
		z.object({
			data: productsPrice_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'productsPrice.get': define(
		'GET',
		'/products/prices/{id}',
		{ id: z.string().min(1) },
		productsPrice_getOutput,
		{},
	),
	'productsPrice.update': define(
		'PUT',
		'/products/prices/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				products_price: z.strictObject({
					name: z.string().nullable().optional(),
					amount: z.string().optional(),
					cost: z.string().nullable().optional(),
					currency: z.string().optional(),
					duration: z.int().nullable().optional(),
					interval: z
						.union([
							z.literal('days'),
							z.literal('weeks'),
							z.literal('months'),
							z.literal('quarters'),
							z.literal('years'),
							z.literal(null),
						])
						.optional(),
					trial_interval: z
						.union([
							z.literal('days'),
							z.literal('weeks'),
							z.literal('months'),
							z.literal('quarters'),
							z.literal('years'),
							z.literal(null),
						])
						.optional(),
					trial_duration: z.int().nullable().optional(),
					trial_amount: z.string().nullable().optional(),
					setup_amount: z.string().nullable().optional(),
					self_cancel: z.boolean().nullable().optional(),
					self_upgrade: z.boolean().nullable().optional(),
					self_downgrade: z.boolean().nullable().optional(),
					self_reactivate: z.boolean().nullable().optional(),
					interval_count: z.int().nullable().optional(),
					payment_type: z
						.union([
							z.literal('one_time'),
							z.literal('subscription'),
							z.literal('payment_plan'),
							z.literal(null),
						])
						.optional(),
					visible: z.boolean().nullable().optional(),
					compare_at_amount: z.string().nullable().optional(),
					key: z.string().nullable().optional(),
					archived: z.boolean().nullable().optional(),
				}),
			}),
		},
		productsPrice_getOutput,
		{ body: true },
	),
	'productsVariant.list': define(
		'GET',
		'/products/{product_id}/variants',
		{
			product_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					visible: z.union([z.literal(true), z.literal(false)]).optional(),
					archived: z.union([z.literal(true), z.literal(false)]).optional(),
					fulfillment_required: z
						.union([z.literal(true), z.literal(false)])
						.optional(),
				})
				.optional(),
		},
		z.object({
			data: productsVariant_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'productsVariant.create': define(
		'POST',
		'/products/{product_id}/variants',
		{
			product_id: z.string().min(1),
			body: z.strictObject({
				products_variant: z.strictObject({
					name: z.string(),
					description: z.string().nullable().optional(),
					sku: z.string().nullable().optional(),
					product_type: z.enum(['physical', 'digital']),
					out_of_stock_sales: z.boolean().nullable().optional(),
					weight: z.number().nullable().optional(),
					weight_unit: z.string(),
					height: z.number().nullable().optional(),
					width: z.number().nullable().optional(),
					length: z.number().nullable().optional(),
					dimensions_unit: z.string().nullable().optional(),
					tax_category_id: z.string().nullable().optional(),
					taxable: z.string().nullable().optional(),
					track_quantity: z.boolean().nullable().optional(),
					archived: z.boolean().nullable().optional(),
					visible: z.boolean().nullable().optional(),
					fulfillment_required: z.boolean().nullable().optional(),
					country_of_manufacture_id: z.string().nullable().optional(),
					image_ids: z.array(z.json()).nullable().optional(),
					fulfillments_location_ids: z.array(z.json()).nullable().optional(),
					properties_values: z.array(
						z.strictObject({
							property_id: z.int().optional(),
							value: z.string().optional(),
						}),
					),
					has_access_to_all_valid_assets: z.boolean().nullable().optional(),
					asset_ids: z.array(z.int()).nullable().optional(),
					included_courses_attributes: z
						.array(
							z.strictObject({
								id: z.int().optional(),
								_destroy: z.boolean().optional(),
								course_id: z.int().optional(),
								included_sections_attributes: z
									.array(
										z.strictObject({
											id: z.int().optional(),
											_destroy: z.boolean().optional(),
											courses_section_id: z.int().optional(),
										}),
									)
									.optional(),
							}),
						)
						.optional(),
					included_space_groups_attributes: z
						.array(
							z.strictObject({
								id: z.int().optional(),
								_destroy: z.boolean().optional(),
								communities_space_group_id: z.int().optional(),
							}),
						)
						.optional(),
				}),
			}),
		},
		productsVariant_createOutput,
		{ body: true },
	),
	'productsPricesChangeOption.list': define(
		'GET',
		'/products/prices/{price_id}/change_options',
		{ price_id: z.union([z.int(), z.string()]) },
		productsPricesChangeOption_listOutput,
		{},
	),
	'productsVariant.get': define(
		'GET',
		'/products/variants/{id}',
		{ id: z.string().min(1) },
		productsVariant_createOutput,
		{},
	),
	'productsVariant.update': define(
		'PUT',
		'/products/variants/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				products_variant: z.strictObject({
					name: z.string().optional(),
					description: z.string().nullable().optional(),
					sku: z.string().nullable().optional(),
					product_type: z.string().optional(),
					out_of_stock_sales: z.boolean().nullable().optional(),
					weight: z.number().nullable().optional(),
					weight_unit: z.string().optional(),
					height: z.number().nullable().optional(),
					width: z.number().nullable().optional(),
					length: z.number().nullable().optional(),
					dimensions_unit: z.string().nullable().optional(),
					tax_category_id: z.string().nullable().optional(),
					taxable: z.string().nullable().optional(),
					track_quantity: z.boolean().nullable().optional(),
					archived: z.boolean().nullable().optional(),
					visible: z.boolean().nullable().optional(),
					fulfillment_required: z.boolean().nullable().optional(),
					country_of_manufacture_id: z.string().nullable().optional(),
					image_ids: z.array(z.json()).nullable().optional(),
					fulfillments_location_ids: z.array(z.json()).nullable().optional(),
					properties_values: z
						.array(
							z.strictObject({
								property_id: z.int().optional(),
								value: z.string().optional(),
							}),
						)
						.optional(),
					has_access_to_all_valid_assets: z.boolean().nullable().optional(),
					asset_ids: z.array(z.int()).nullable().optional(),
					included_courses_attributes: z
						.array(
							z.strictObject({
								id: z.int().optional(),
								_destroy: z.boolean().optional(),
								course_id: z.int().optional(),
								included_sections_attributes: z
									.array(
										z.strictObject({
											id: z.int().optional(),
											_destroy: z.boolean().optional(),
											courses_section_id: z.int().optional(),
										}),
									)
									.optional(),
							}),
						)
						.optional(),
					included_space_groups_attributes: z
						.array(
							z.strictObject({
								id: z.int().optional(),
								_destroy: z.boolean().optional(),
								communities_space_group_id: z.int().optional(),
							}),
						)
						.optional(),
				}),
			}),
		},
		productsVariant_createOutput,
		{ body: true },
	),
	'productsPrice.create': define(
		'POST',
		'/products/variants/{variant_id}/prices',
		{
			variant_id: z.string().min(1),
			body: z.strictObject({
				products_price: z.strictObject({
					name: z.string().nullable().optional(),
					amount: z.string(),
					cost: z.string().nullable().optional(),
					currency: z.string().optional(),
					duration: z.int().nullable().optional(),
					interval: z
						.union([
							z.literal('days'),
							z.literal('weeks'),
							z.literal('months'),
							z.literal('quarters'),
							z.literal('years'),
							z.literal(null),
						])
						.optional(),
					trial_interval: z
						.union([
							z.literal('days'),
							z.literal('weeks'),
							z.literal('months'),
							z.literal('quarters'),
							z.literal('years'),
							z.literal(null),
						])
						.optional(),
					trial_duration: z.int().nullable().optional(),
					trial_amount: z.string().nullable().optional(),
					setup_amount: z.string().nullable().optional(),
					self_cancel: z.boolean().nullable().optional(),
					self_upgrade: z.boolean().nullable().optional(),
					self_downgrade: z.boolean().nullable().optional(),
					self_reactivate: z.boolean().nullable().optional(),
					interval_count: z.int().nullable().optional(),
					payment_type: z
						.union([
							z.literal('one_time'),
							z.literal('subscription'),
							z.literal('payment_plan'),
							z.literal(null),
						])
						.optional(),
					visible: z.boolean().nullable().optional(),
					compare_at_amount: z.string().nullable().optional(),
					key: z.string().nullable().optional(),
					archived: z.boolean().nullable().optional(),
				}),
			}),
		},
		productsPrice_getOutput,
		{ body: true },
	),
	'productsTag.list': define(
		'GET',
		'/workspaces/{workspace_id}/products/tags',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z.strictObject({ id: z.string().optional() }).optional(),
		},
		z.object({
			data: contactsTag_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'productsTag.create': define(
		'POST',
		'/workspaces/{workspace_id}/products/tags',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				products_tag: z.strictObject({
					name: z.string(),
					color: z.string().optional(),
				}),
			}),
		},
		contactsTag_createOutput,
		{ body: true },
	),
	'productsTag.get': define(
		'GET',
		'/products/tags/{id}',
		{ id: z.string().min(1) },
		contactsTag_createOutput,
		{},
	),
	'productsTag.update': define(
		'PUT',
		'/products/tags/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				products_tag: z.strictObject({
					name: z.string().optional(),
					color: z.string().optional(),
				}),
			}),
		},
		contactsTag_createOutput,
		{ body: true },
	),
	'productsTag.remove': define(
		'DELETE',
		'/products/tags/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'segment.list': define(
		'GET',
		'/workspaces/{workspace_id}/segments',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			filter: z.strictObject({ name: z.string().optional() }).optional(),
		},
		z.object({ data: segment_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'segment.create': define(
		'POST',
		'/workspaces/{workspace_id}/segments',
		{
			workspace_id: z.string().min(1),
			results: z
				.union([
					z.boolean(),
					z.strictObject({
						fields: z.array(z.string()).optional(),
						limit: z.int().optional(),
						max_bytes: z.int().optional(),
						after: z.string().optional(),
						count: z.boolean().optional(),
					}),
				])
				.optional(),
			body: z.strictObject({
				segment: z.strictObject({
					name: z.string(),
					filter_id: z.union([z.int(), z.string()]),
				}),
				results: z
					.union([
						z.boolean(),
						z.strictObject({
							fields: z.array(z.string()).optional(),
							limit: z.int().optional(),
							max_bytes: z.int().optional(),
							after: z.string().optional(),
							count: z.boolean().optional(),
						}),
					])
					.optional(),
			}),
		},
		segment_createOutput,
		{ parameters: { results: { wire: 'results', in: 'query' } }, body: true },
	),
	'segment.get': define(
		'GET',
		'/segments/{id}',
		{
			id: z.string().min(1),
			results: z
				.union([
					z.boolean(),
					z.strictObject({
						fields: z.array(z.string()).optional(),
						limit: z.int().optional(),
						max_bytes: z.int().optional(),
						after: z.string().optional(),
						count: z.boolean().optional(),
					}),
				])
				.optional(),
		},
		segment_createOutput,
		{ parameters: { results: { wire: 'results', in: 'query' } } },
	),
	'segment.update': define(
		'PATCH',
		'/segments/{id}',
		{
			id: z.string().min(1),
			results: z
				.union([
					z.boolean(),
					z.strictObject({
						fields: z.array(z.string()).optional(),
						limit: z.int().optional(),
						max_bytes: z.int().optional(),
						after: z.string().optional(),
						count: z.boolean().optional(),
					}),
				])
				.optional(),
			body: z.strictObject({
				segment: z.strictObject({
					name: z.string().optional(),
					filter_id: z.union([z.int(), z.string()]).optional(),
				}),
				results: z
					.union([
						z.boolean(),
						z.strictObject({
							fields: z.array(z.string()).optional(),
							limit: z.int().optional(),
							max_bytes: z.int().optional(),
							after: z.string().optional(),
							count: z.boolean().optional(),
						}),
					])
					.optional(),
			}),
		},
		segment_createOutput,
		{ parameters: { results: { wire: 'results', in: 'query' } }, body: true },
	),
	'segment.remove': define(
		'DELETE',
		'/segments/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'refineFilter.listWorkspace': define(
		'GET',
		'/workspaces/{workspace_id}/refine_filters',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			filter: z.strictObject({ name: z.string().optional() }).optional(),
		},
		z.object({
			data: refineFilter_listWorkspaceOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'refineFilter.createWorkspace': define(
		'POST',
		'/workspaces/{workspace_id}/refine_filters',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				refine_filter: z.strictObject({
					name: z.string().optional(),
					filter_class: z.string().optional(),
					conjunction: z.enum(['and', 'or']).optional(),
					criteria: z
						.array(
							z.strictObject({
								attribute: z.string(),
								clause: z.string(),
								value: z
									.union([
										z.string(),
										z.array(z.string()),
										z.strictObject({
											days: z.union([z.string(), z.int()]),
											modifier: z.enum(['ago', 'from_now']),
										}),
									])
									.optional(),
							}),
						)
						.min(1),
				}),
				results: z
					.union([
						z.boolean(),
						z.strictObject({
							fields: z.array(z.string()).optional(),
							limit: z.int().optional(),
							max_bytes: z.int().optional(),
							after: z.string().optional(),
							count: z.boolean().optional(),
						}),
					])
					.optional(),
			}),
		},
		refineFilter_createWorkspaceOutput,
		{ body: true },
	),
	'refineFilter.get': define(
		'GET',
		'/refine_filters/{id}',
		{
			id: z.string().min(1),
			results: z
				.strictObject({
					fields: z.string().optional(),
					limit: z.int().optional(),
					max_bytes: z.int().optional(),
					after: z.string().optional(),
					count: z.boolean().optional(),
				})
				.optional(),
		},
		refineFilter_createWorkspaceOutput,
		{ parameters: { results: { wire: 'results', in: 'query' } } },
	),
	'refineFilter.update': define(
		'PATCH',
		'/refine_filters/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				refine_filter: z.strictObject({
					name: z.string().optional(),
					conjunction: z.enum(['and', 'or']).optional(),
					criteria: z
						.array(
							z.strictObject({
								attribute: z.string(),
								clause: z.string(),
								value: z
									.union([
										z.string(),
										z.array(z.string()),
										z.strictObject({
											days: z.union([z.string(), z.int()]),
											modifier: z.enum(['ago', 'from_now']),
										}),
									])
									.optional(),
							}),
						)
						.min(1)
						.optional(),
				}),
				results: z
					.union([
						z.boolean(),
						z.strictObject({
							fields: z.array(z.string()).optional(),
							limit: z.int().optional(),
							max_bytes: z.int().optional(),
							after: z.string().optional(),
							count: z.boolean().optional(),
						}),
					])
					.optional(),
			}),
		},
		refineFilter_createWorkspaceOutput,
		{ body: true },
	),
	'refineFilter.destroy': define(
		'DELETE',
		'/refine_filters/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'salesPipeline.list': define(
		'GET',
		'/workspaces/{workspace_id}/sales/pipelines',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z.strictObject({ id: z.string().optional() }).optional(),
		},
		z.object({
			data: salesPipeline_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'salesPipeline.create': define(
		'POST',
		'/workspaces/{workspace_id}/sales/pipelines',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				sales_pipeline: z.strictObject({
					name: z.string(),
					stages_attributes: z.array(
						z.strictObject({
							name: z.string().optional(),
							close_probability: z.int().optional(),
						}),
					),
				}),
			}),
		},
		salesPipeline_createOutput,
		{ body: true },
	),
	'salesPipeline.get': define(
		'GET',
		'/sales/pipelines/{id}',
		{ id: z.string().min(1) },
		salesPipeline_createOutput,
		{},
	),
	'salesPipeline.update': define(
		'PUT',
		'/sales/pipelines/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				sales_pipeline: z.strictObject({
					name: z.string().optional(),
					stages_attributes: z
						.array(
							z.strictObject({
								name: z.string().optional(),
								close_probability: z.int().optional(),
							}),
						)
						.optional(),
				}),
			}),
		},
		salesPipeline_createOutput,
		{ body: true },
	),
	'salesPipeline.remove': define(
		'DELETE',
		'/sales/pipelines/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'salesPipelinesStage.list': define(
		'GET',
		'/sales/pipelines/{pipeline_id}/stages',
		{
			pipeline_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at', 'sort_order']).optional(),
			filter: z.strictObject({ id: z.string().optional() }).optional(),
		},
		z.object({
			data: salesPipelinesStage_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'salesPipelinesStage.create': define(
		'POST',
		'/sales/pipelines/{pipeline_id}/stages',
		{
			pipeline_id: z.string().min(1),
			body: z.strictObject({
				sales_pipelines_stage: z.strictObject({
					name: z.string(),
					sort_order: z.int().nullable().optional(),
					close_probability: z.number(),
				}),
			}),
		},
		salesPipelinesStage_createOutput,
		{ body: true },
	),
	'salesPipelinesStage.get': define(
		'GET',
		'/sales/pipelines/stages/{id}',
		{ id: z.string().min(1) },
		salesPipelinesStage_createOutput,
		{},
	),
	'salesPipelinesStage.update': define(
		'PUT',
		'/sales/pipelines/stages/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				sales_pipelines_stage: z.strictObject({
					name: z.string().optional(),
					sort_order: z.int().nullable().optional(),
					close_probability: z.number().nullable().optional(),
				}),
			}),
		},
		salesPipelinesStage_createOutput,
		{ body: true },
	),
	'salesPipelinesStage.remove': define(
		'DELETE',
		'/sales/pipelines/stages/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'salesOpportunity.listSalesOpportunities': define(
		'GET',
		'/workspaces/{workspace_id}/sales/opportunities',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at', 'sort_order']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					pipeline_id: z.string().optional(),
					pipelines_stage_id: z.string().optional(),
					primary_contact_id: z.string().optional(),
					assignee_id: z.string().optional(),
					status: z.string().optional(),
				})
				.optional(),
		},
		z.object({
			data: salesOpportunity_listSalesOpportunitiesOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'salesOpportunity.createSalesOpportunities': define(
		'POST',
		'/workspaces/{workspace_id}/sales/opportunities',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				sales_opportunity: z.strictObject({
					name: z.string(),
					pipelines_stage_id: z.int(),
					primary_contact_id: z.int(),
					value: z.number().nullable().optional(),
					closed_at: z.iso.datetime({ offset: true }).nullable().optional(),
					status: z.enum(['open', 'won', 'lost', 'abandoned']).optional(),
					lost_reason: z.string().max(255).nullable().optional(),
					assignee_id: z.int().optional(),
				}),
			}),
		},
		salesOpportunity_createSalesOpportunitiesOutput,
		{ body: true },
	),
	'salesOpportunity.getSalesOpportunities': define(
		'GET',
		'/sales/opportunities/{id}',
		{ id: z.string().min(1) },
		salesOpportunity_createSalesOpportunitiesOutput,
		{},
	),
	'salesOpportunity.updateSalesOpportunities': define(
		'PUT',
		'/sales/opportunities/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				sales_opportunity: z.strictObject({
					name: z.string().optional(),
					pipelines_stage_id: z.int().optional(),
					primary_contact_id: z.int().optional(),
					value: z.number().nullable().optional(),
					closed_at: z.iso.datetime({ offset: true }).nullable().optional(),
					status: z.enum(['open', 'won', 'lost', 'abandoned']).optional(),
					lost_reason: z.string().max(255).nullable().optional(),
					assignee_id: z.int().optional(),
				}),
			}),
		},
		salesOpportunity_createSalesOpportunitiesOutput,
		{ body: true },
	),
	'salesOpportunity.removeSalesOpportunities': define(
		'DELETE',
		'/sales/opportunities/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'salesOpportunitiesNote.list': define(
		'GET',
		'/sales/opportunities/{opportunity_id}/notes',
		{
			opportunity_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					created_by_id: z.string().optional(),
				})
				.optional(),
		},
		z.object({
			data: salesOpportunitiesNote_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'salesOpportunitiesNote.create': define(
		'POST',
		'/sales/opportunities/{opportunity_id}/notes',
		{
			opportunity_id: z.string().min(1),
			body: z.strictObject({
				sales_opportunities_note: z.strictObject({
					content: z.string(),
					created_by_id: z.int().optional(),
				}),
			}),
		},
		salesOpportunitiesNote_createOutput,
		{ body: true },
	),
	'salesOpportunitiesNote.get': define(
		'GET',
		'/sales/opportunities/notes/{id}',
		{ id: z.string().min(1) },
		salesOpportunitiesNote_createOutput,
		{},
	),
	'salesOpportunitiesNote.update': define(
		'PUT',
		'/sales/opportunities/notes/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				sales_opportunities_note: z.strictObject({
					content: z.string().optional(),
					created_by_id: z.int().optional(),
				}),
			}),
		},
		salesOpportunitiesNote_createOutput,
		{ body: true },
	),
	'salesOpportunitiesNote.remove': define(
		'DELETE',
		'/sales/opportunities/notes/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'shippingLocationGroup.list': define(
		'GET',
		'/shipping/profiles/{profile_id}/location_groups',
		{
			profile_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: shippingLocationGroup_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'shippingLocationGroup.get': define(
		'GET',
		'/shipping/location_groups/{id}',
		{ id: z.string().min(1) },
		shippingLocationGroup_getOutput,
		{},
	),
	'shippingPackage.list': define(
		'GET',
		'/workspaces/{workspace_id}/shipping/packages',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: shippingPackage_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'shippingPackage.create': define(
		'POST',
		'/workspaces/{workspace_id}/shipping/packages',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				shipping_package: z.strictObject({
					package_type: z.enum(['box', 'envelope', 'soft_package']),
					height: z.number(),
					width: z.number(),
					length: z.number(),
					distance_unit: z.enum(['in', 'cm', 'ft', 'm', 'mm']),
					empty_weight: z.string().nullable().optional(),
					weight: z.number().nullable().optional(),
					weight_unit: z
						.union([
							z.literal('lb'),
							z.literal('kg'),
							z.literal('g'),
							z.literal('oz'),
							z.literal(null),
						])
						.optional(),
					default_package: z.boolean().nullable().optional(),
					name: z.string(),
					carrier: z
						.union([
							z.literal('fedex'),
							z.literal('ups'),
							z.literal('usps'),
							z.literal(null),
						])
						.optional(),
				}),
			}),
		},
		shippingPackage_createOutput,
		{ body: true },
	),
	'shippingPackage.get': define(
		'GET',
		'/shipping/packages/{id}',
		{ id: z.string().min(1) },
		shippingPackage_createOutput,
		{},
	),
	'shippingPackage.update': define(
		'PUT',
		'/shipping/packages/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				shipping_package: z.strictObject({
					package_type: z.enum(['box', 'envelope', 'soft_package']).optional(),
					height: z.number().optional(),
					width: z.number().optional(),
					length: z.number().optional(),
					distance_unit: z.string().optional(),
					empty_weight: z.string().nullable().optional(),
					weight: z.number().nullable().optional(),
					weight_unit: z
						.union([
							z.literal('lb'),
							z.literal('kg'),
							z.literal('g'),
							z.literal('oz'),
							z.literal(null),
						])
						.optional(),
					default_package: z.boolean().nullable().optional(),
					name: z.string().optional(),
					carrier: z
						.union([
							z.literal('fedex'),
							z.literal('ups'),
							z.literal('usps'),
							z.literal(null),
						])
						.optional(),
				}),
			}),
		},
		shippingPackage_createOutput,
		{ body: true },
	),
	'shippingPackage.remove': define(
		'DELETE',
		'/shipping/packages/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'shippingProfile.list': define(
		'GET',
		'/workspaces/{workspace_id}/shipping/profiles',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: shippingProfile_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'shippingProfile.create': define(
		'POST',
		'/workspaces/{workspace_id}/shipping/profiles',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				shipping_profile: z.strictObject({
					name: z.string(),
					variant_ids: z.array(z.json()).nullable().optional(),
				}),
			}),
		},
		shippingProfile_createOutput,
		{ body: true },
	),
	'shippingProfile.get': define(
		'GET',
		'/shipping/profiles/{id}',
		{ id: z.string().min(1) },
		shippingProfile_createOutput,
		{},
	),
	'shippingProfile.update': define(
		'PUT',
		'/shipping/profiles/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				shipping_profile: z.strictObject({
					name: z.string().optional(),
					variant_ids: z.array(z.json()).nullable().optional(),
				}),
			}),
		},
		shippingProfile_createOutput,
		{ body: true },
	),
	'shippingProfile.remove': define(
		'DELETE',
		'/shipping/profiles/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'shippingRate.list': define(
		'GET',
		'/shipping/zones/{zone_id}/rates',
		{
			zone_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: shippingRate_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'shippingRate.create': define(
		'POST',
		'/shipping/zones/{zone_id}/rates',
		{
			zone_id: z.string().min(1),
			body: z.strictObject({
				shipping_rate: z.strictObject({
					provider_name: z.string().nullable().optional(),
					price: z.string(),
					price_currency: z.string().nullable().optional(),
					rates_name_id: z.int(),
					live_rates_provider: z
						.union([z.literal('Shippo'), z.literal(null)])
						.optional(),
				}),
			}),
		},
		shippingRate_createOutput,
		{ body: true },
	),
	'shippingRate.get': define(
		'GET',
		'/shipping/rates/{id}',
		{ id: z.string().min(1) },
		shippingRate_createOutput,
		{},
	),
	'shippingRate.update': define(
		'PUT',
		'/shipping/rates/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				shipping_rate: z.strictObject({
					provider_name: z.string().nullable().optional(),
					price: z.string().optional(),
					price_currency: z.string().optional(),
					rates_name_id: z.int().optional(),
					live_rates_provider: z
						.union([z.literal('Shippo'), z.literal(null)])
						.optional(),
				}),
			}),
		},
		shippingRate_createOutput,
		{ body: true },
	),
	'shippingRate.remove': define(
		'DELETE',
		'/shipping/rates/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'shippingZone.list': define(
		'GET',
		'/shipping/location_groups/{location_group_id}/zones',
		{
			location_group_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: shippingZone_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'shippingZone.create': define(
		'POST',
		'/shipping/location_groups/{location_group_id}/zones',
		{
			location_group_id: z.string().min(1),
			body: z.strictObject({
				shipping_zone: z.strictObject({
					name: z.string(),
					address_filter_id: z.string().nullable().optional(),
					region_ids: z.array(z.json()).nullable().optional(),
					country_ids: z.array(z.json()).nullable().optional(),
					includes_rest_of_world: z.boolean().nullable().optional(),
				}),
			}),
		},
		shippingZone_createOutput,
		{ body: true },
	),
	'shippingZone.get': define(
		'GET',
		'/shipping/zones/{id}',
		{ id: z.string().min(1) },
		shippingZone_createOutput,
		{},
	),
	'shippingZone.update': define(
		'PUT',
		'/shipping/zones/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				shipping_zone: z.strictObject({
					name: z.string().optional(),
					address_filter_id: z.string().nullable().optional(),
					region_ids: z.array(z.json()).nullable().optional(),
					country_ids: z.array(z.json()).nullable().optional(),
					includes_rest_of_world: z.boolean().nullable().optional(),
				}),
			}),
		},
		shippingZone_createOutput,
		{ body: true },
	),
	'shippingZone.remove': define(
		'DELETE',
		'/shipping/zones/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'shippingRatesName.list': define(
		'GET',
		'/workspaces/{workspace_id}/shipping/rates/names',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({ data: form_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'shippingRatesName.create': define(
		'POST',
		'/workspaces/{workspace_id}/shipping/rates/names',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				shipping_rates_name: z.strictObject({ name: z.string() }),
			}),
		},
		form_createOutput,
		{ body: true },
	),
	'shippingRatesName.get': define(
		'GET',
		'/shipping/rates/names/{id}',
		{ id: z.string().min(1) },
		form_createOutput,
		{},
	),
	'shippingRatesName.update': define(
		'PUT',
		'/shipping/rates/names/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				shipping_rates_name: z.strictObject({ name: z.string().optional() }),
			}),
		},
		form_createOutput,
		{ body: true },
	),
	'shippingRatesName.remove': define(
		'DELETE',
		'/shipping/rates/names/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'store.list': define(
		'GET',
		'/workspaces/{workspace_id}/stores',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({ data: store_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'store.create': define(
		'POST',
		'/workspaces/{workspace_id}/stores',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				store: z.strictObject({
					name: z.string(),
					current_path: z.string().nullable().optional(),
					seo_title: z.string().nullable().optional(),
					seo_description: z.string().nullable().optional(),
					seo_indexable: z.boolean().nullable().optional(),
					social_image_id: z.string().nullable().optional(),
					status: z
						.union([
							z.literal('draft'),
							z.literal('published'),
							z.literal(null),
						])
						.optional(),
				}),
			}),
		},
		store_createOutput,
		{ body: true },
	),
	'store.get': define(
		'GET',
		'/stores/{id}',
		{ id: z.string().min(1) },
		store_createOutput,
		{},
	),
	'store.update': define(
		'PUT',
		'/stores/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				store: z.strictObject({
					name: z.string().optional(),
					current_path: z.string().nullable().optional(),
					seo_title: z.string().nullable().optional(),
					seo_description: z.string().nullable().optional(),
					seo_indexable: z.boolean().nullable().optional(),
					social_image_id: z.string().nullable().optional(),
					status: z
						.union([
							z.literal('draft'),
							z.literal('published'),
							z.literal(null),
						])
						.optional(),
				}),
			}),
		},
		store_createOutput,
		{ body: true },
	),
	'store.remove': define(
		'DELETE',
		'/stores/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'style.list': define(
		'GET',
		'/workspaces/{workspace_id}/styles',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({ data: style_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'theme.list': define(
		'GET',
		'/workspaces/{workspace_id}/themes',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({ data: theme_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'theme.get': define(
		'GET',
		'/themes/{id}',
		{ id: z.string().min(1) },
		theme_getOutput,
		{},
	),
	'theme.update': define(
		'PUT',
		'/themes/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				theme: z.strictObject({
					custom_name: z.string().nullable().optional(),
					current_style_id: z.int().nullable().optional(),
					template_pages: z.record(z.string(), z.string()).optional(),
				}),
			}),
		},
		theme_getOutput,
		{ body: true },
	),
	'theme.setDefault': define(
		'POST',
		'/themes/{id}/set_default',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'webhooksIncomingExternalPurchaseEndpoint.list': define(
		'GET',
		'/workspaces/{workspace_id}/webhooks/incoming/external_purchase_endpoints',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					id: z.string().optional(),
					provider: z.string().optional(),
					live_mode: z.string().optional(),
				})
				.optional(),
		},
		z.object({
			data: webhooksIncomingExternalPurchaseEndpoint_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'webhooksIncomingExternalPurchaseEndpoint.get': define(
		'GET',
		'/webhooks/incoming/external_purchase_endpoints/{id}',
		{ id: z.string().min(1) },
		webhooksIncomingExternalPurchaseEndpoint_getOutput,
		{},
	),
	'webhooksIncomingExternalPurchaseEndpoint.update': define(
		'PUT',
		'/webhooks/incoming/external_purchase_endpoints/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				webhooks_incoming_external_purchases_endpoint: z.strictObject({
					name: z.string().max(255).optional(),
					suppress_order_system_emails: z.boolean().optional(),
					secret: z.string().optional(),
				}),
			}),
		},
		webhooksIncomingExternalPurchaseEndpoint_getOutput,
		{ body: true },
	),
	'webhooksIncomingExternalPurchaseEndpoint.remove': define(
		'DELETE',
		'/webhooks/incoming/external_purchase_endpoints/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'webhooksIncomingExternalPurchaseProductMapping.list': define(
		'GET',
		'/webhooks/incoming/external_purchase_endpoints/{external_purchases_endpoint_id}/product_mappings',
		{
			external_purchases_endpoint_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: webhooksIncomingExternalPurchaseProductMapping_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'webhooksIncomingExternalPurchaseProductMapping.create': define(
		'POST',
		'/webhooks/incoming/external_purchase_endpoints/{external_purchases_endpoint_id}/product_mappings',
		{
			external_purchases_endpoint_id: z.string().min(1),
			body: z.strictObject({
				external_purchase_product_mapping: z.strictObject({
					external_product_sku: z.string().max(255),
					products_variant_id: z.union([z.int(), z.string()]),
					products_price_id: z.union([z.int(), z.string()]),
				}),
			}),
		},
		webhooksIncomingExternalPurchaseProductMapping_createOutput,
		{ body: true },
	),
	'webhooksIncomingExternalPurchaseProductMapping.get': define(
		'GET',
		'/webhooks/incoming/external_purchase_product_mappings/{id}',
		{ id: z.string().min(1) },
		webhooksIncomingExternalPurchaseProductMapping_createOutput,
		{},
	),
	'webhooksIncomingExternalPurchaseProductMapping.update': define(
		'PUT',
		'/webhooks/incoming/external_purchase_product_mappings/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				external_purchase_product_mapping: z.strictObject({
					external_product_sku: z.string().max(255).optional(),
					products_variant_id: z.union([z.int(), z.string()]).optional(),
					products_price_id: z.union([z.int(), z.string()]).optional(),
				}),
			}),
		},
		webhooksIncomingExternalPurchaseProductMapping_createOutput,
		{ body: true },
	),
	'webhooksIncomingExternalPurchaseProductMapping.remove': define(
		'DELETE',
		'/webhooks/incoming/external_purchase_product_mappings/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'webhooksOutgoingEndpoint.list': define(
		'GET',
		'/workspaces/{workspace_id}/webhooks/outgoing/endpoints',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: webhooksOutgoingEndpoint_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'webhooksOutgoingEndpoint.create': define(
		'POST',
		'/workspaces/{workspace_id}/webhooks/outgoing/endpoints',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({
				webhooks_outgoing_endpoint: z.strictObject({
					url: z.string(),
					name: z.string(),
					event_type_ids: z.array(z.json()).optional(),
					page_ids: z.array(z.json()).nullable().optional(),
					funnel_ids: z.array(z.json()).nullable().optional(),
				}),
			}),
		},
		webhooksOutgoingEndpoint_createOutput,
		{ body: true },
	),
	'webhooksOutgoingEndpoint.get': define(
		'GET',
		'/webhooks/outgoing/endpoints/{id}',
		{ id: z.string().min(1) },
		webhooksOutgoingEndpoint_createOutput,
		{},
	),
	'webhooksOutgoingEndpoint.update': define(
		'PUT',
		'/webhooks/outgoing/endpoints/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				webhooks_outgoing_endpoint: z.strictObject({
					url: z.string().optional(),
					name: z.string().optional(),
					event_type_ids: z.array(z.json()).optional(),
					page_ids: z.array(z.json()).nullable().optional(),
					funnel_ids: z.array(z.json()).nullable().optional(),
				}),
			}),
		},
		webhooksOutgoingEndpoint_createOutput,
		{ body: true },
	),
	'webhooksOutgoingEndpoint.remove': define(
		'DELETE',
		'/webhooks/outgoing/endpoints/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'webhooksOutgoingEvent.list': define(
		'GET',
		'/workspaces/{workspace_id}/webhooks/outgoing/events',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: webhooksOutgoingEvent_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'webhooksOutgoingEventType.list': define(
		'GET',
		'/webhooks/outgoing/event_types',
		{},
		webhooksOutgoingEventType_listOutput,
		{},
	),
	'webhooksOutgoingEvent.get': define(
		'GET',
		'/webhooks/outgoing/events/{id}',
		{ id: z.string().min(1) },
		webhooksOutgoingEvent_getOutput,
		{},
	),
	'surveyWorkflow.list': define(
		'GET',
		'/workspaces/{workspace_id}/survey_workflows',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: surveyWorkflow_listOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'surveyWorkflow.get': define(
		'GET',
		'/survey_workflows/{id}',
		{ id: z.string().min(1) },
		surveyWorkflow_getOutput,
		{},
	),
	'surveyWorkflowRun.listSurveyWorkflowsRuns': define(
		'GET',
		'/survey_workflows/{survey_workflow_id}/runs',
		{
			survey_workflow_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					status: z
						.enum(['active', 'paused', 'completed', 'canceled'])
						.optional(),
					contact_id: z.string().optional(),
				})
				.optional(),
		},
		z.object({
			data: surveyWorkflowRun_listSurveyWorkflowsRunsOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'surveyWorkflowRun.getSurveyWorkflowsRuns': define(
		'GET',
		'/survey_workflows/runs/{id}',
		{ id: z.string().min(1) },
		surveyWorkflowRun_getSurveyWorkflowsRunsOutput,
		{},
	),
	'workflow.list': define(
		'GET',
		'/workspaces/{workspace_id}/workflows',
		{
			workspace_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({ data: workflow_listOutput, nextCursor: z.string().optional() }),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'workflow.create': define(
		'POST',
		'/workspaces/{workspace_id}/workflows',
		{
			workspace_id: z.string().min(1),
			body: z.strictObject({ workflow: z.strictObject({ name: z.string() }) }),
		},
		workflow_createOutput,
		{ body: true },
	),
	'workflow.get': define(
		'GET',
		'/workflows/{id}',
		{ id: z.string().min(1) },
		workflow_createOutput,
		{},
	),
	'workflow.update': define(
		'PATCH',
		'/workflows/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				workflow: z.strictObject({
					name: z.string().optional(),
					archived: z.boolean().optional(),
					run_type: z
						.enum(['asynchronous', 'synchronous', 'one_time'])
						.optional(),
				}),
			}),
		},
		workflow_createOutput,
		{ body: true },
	),
	'workflow.delete': define(
		'DELETE',
		'/workflows/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'workflow.getWorkflowStructure': define(
		'GET',
		'/workflows/{id}/structure',
		{ id: z.string().min(1) },
		workflow_getWorkflowStructureOutput,
		{},
	),
	'workflow.enable': define(
		'POST',
		'/workflows/{id}/enable',
		{ id: z.string().min(1) },
		workflow_createOutput,
		{},
	),
	'workflow.disable': define(
		'POST',
		'/workflows/{id}/disable',
		{ id: z.string().min(1) },
		workflow_createOutput,
		{},
	),
	'workflowsTrigger.listWorkflowTriggers': define(
		'GET',
		'/workflows/{workflow_id}/triggers',
		{
			workflow_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: workflowsTrigger_listWorkflowTriggersOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'workflowsTrigger.createWorkflowTrigger': define(
		'POST',
		'/workflows/{workflow_id}/triggers',
		{
			workflow_id: z.string().min(1),
			body: z.strictObject({
				workflows_trigger: z.strictObject({
					event_type_key: z.enum([
						'$appointments.appointment_scheduled',
						'$appointments.appointment_canceled',
						'$appointments.appointment_rescheduled',
						'$appointments.appointment_confirmed',
						'$appointments.appointment_showed',
						'$appointments.appointment_no_show',
						'$calendar_event.contact_registered',
						'$community.join',
						'$community.group_join',
						'$community.topic_join',
						'$community.post',
						'$community.ban',
						'$community.unban',
						'$community.post_view',
						'$contact.created',
						'$contact.updated',
						'$contact.tag_applied',
						'$contact.tag_removed',
						'$course.complete',
						'$course.enroll',
						'$course.unenroll',
						'$course.lesson_complete',
						'$course.lesson_view',
						'$course.section_complete',
						'$email.bounce',
						'$email.click',
						'$email.open',
						'$email.sent',
						'$email.spam_complaint',
						'$send_email_step.bounce',
						'$send_email_step.click',
						'$send_email_step.open',
						'$send_email_step.sent',
						'$send_email_step.spam_complaint',
						'$order.successful_purchase',
						'$order.cancelled',
						'$order.churned',
						'$subscription.upgraded',
						'$subscription.downgraded',
						'$transaction.renewal_failed',
						'$transaction.paid',
						'$checkout.abandoned',
						'$workflow.inbound_webhook',
						'$contact.birthday',
						'$contact.date_reminder',
						'$order.paused',
						'$order.abandoned',
						'$transaction.refunded',
						'$order.fulfilled',
						'$sales.contact_entered_stage',
						'$sales.contact_exited_stage',
						'$sales.opportunity_status_changed',
						'$sales.opportunity_won',
						'$sales.opportunity_lost',
						'$sales.opportunity_created',
						'$sales.opportunity_changed',
						'$sales.opportunity_stale',
						'$optin',
						'$view',
						'$message_hub_event.contact_conversation_started',
						'$message_hub_event.agent_conversation_started',
						'$message_hub_event.contact_responded',
						'$message_hub_event.agent_responded',
						'$survey.complete',
					]),
					active: z.boolean().optional(),
					allow_anonymous_contacts: z.boolean().optional(),
					subscription_cancelation_reason: z.string().optional(),
					contact_source: z
						.union([
							z.literal('form'),
							z.literal('import'),
							z.literal('api'),
							z.literal('manual'),
							z.literal('other'),
							z.literal(null),
						])
						.optional(),
					refund_kind: z
						.union([z.literal('full'), z.literal('partial'), z.literal(null)])
						.optional(),
					refund_amount_min: z
						.union([z.string(), z.number(), z.null()])
						.optional(),
					refund_amount_max: z
						.union([z.string(), z.number(), z.null()])
						.optional(),
					contact_changed_field: z
						.union([
							z.literal('first_name'),
							z.literal('last_name'),
							z.literal('email_address'),
							z.literal('phone_number'),
							z.literal(null),
						])
						.optional(),
					contacts_tag_id: z.union([z.int(), z.string()]).optional(),
					funnel_id: z.union([z.int(), z.string()]).optional(),
					page_id: z.union([z.int(), z.string()]).optional(),
					product_id: z.union([z.int(), z.string()]).optional(),
					cancellation_product_id: z.union([z.int(), z.string()]).optional(),
					product_variant_id: z.union([z.int(), z.string()]).optional(),
					cancellation_product_variant_id: z
						.union([z.int(), z.string()])
						.optional(),
					subscription_variant_to_id: z.union([z.int(), z.string()]).optional(),
					sales_pipelines_id: z.union([z.int(), z.string()]).optional(),
					current_sales_pipelines_stage_id: z
						.union([z.int(), z.string()])
						.optional(),
					appointments_calendar_id: z.union([z.int(), z.string()]).optional(),
					appointments_event_type_id: z.union([z.int(), z.string()]).optional(),
					course_id: z.union([z.int(), z.string()]).optional(),
					courses_lesson_id: z.union([z.int(), z.string()]).optional(),
					courses_section_id: z.union([z.int(), z.string()]).optional(),
					community_id: z.union([z.int(), z.string()]).optional(),
					communities_space_id: z.union([z.int(), z.string()]).optional(),
					communities_space_group_id: z.union([z.int(), z.string()]).optional(),
					emails_broadcasts_id: z.union([z.int(), z.string()]).optional(),
					calendar_event_id: z.union([z.int(), z.string()]).optional(),
					survey_workflow_id: z.union([z.int(), z.string()]).optional(),
					workflows_step_id: z.union([z.int(), z.string()]).optional(),
				}),
			}),
		},
		workflowsTrigger_createWorkflowTriggerOutput,
		{ body: true },
	),
	'workflowsTrigger.getWorkflowTrigger': define(
		'GET',
		'/workflows/triggers/{id}',
		{ id: z.string().min(1) },
		workflowsTrigger_createWorkflowTriggerOutput,
		{},
	),
	'workflowsTrigger.updateWorkflowTrigger': define(
		'PATCH',
		'/workflows/triggers/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				workflows_trigger: z.strictObject({
					event_type_key: z
						.enum([
							'$appointments.appointment_scheduled',
							'$appointments.appointment_canceled',
							'$appointments.appointment_rescheduled',
							'$appointments.appointment_confirmed',
							'$appointments.appointment_showed',
							'$appointments.appointment_no_show',
							'$calendar_event.contact_registered',
							'$community.join',
							'$community.group_join',
							'$community.topic_join',
							'$community.post',
							'$community.ban',
							'$community.unban',
							'$community.post_view',
							'$contact.created',
							'$contact.updated',
							'$contact.tag_applied',
							'$contact.tag_removed',
							'$course.complete',
							'$course.enroll',
							'$course.unenroll',
							'$course.lesson_complete',
							'$course.lesson_view',
							'$course.section_complete',
							'$email.bounce',
							'$email.click',
							'$email.open',
							'$email.sent',
							'$email.spam_complaint',
							'$send_email_step.bounce',
							'$send_email_step.click',
							'$send_email_step.open',
							'$send_email_step.sent',
							'$send_email_step.spam_complaint',
							'$order.successful_purchase',
							'$order.cancelled',
							'$order.churned',
							'$subscription.upgraded',
							'$subscription.downgraded',
							'$transaction.renewal_failed',
							'$transaction.paid',
							'$checkout.abandoned',
							'$workflow.inbound_webhook',
							'$contact.birthday',
							'$contact.date_reminder',
							'$order.paused',
							'$order.abandoned',
							'$transaction.refunded',
							'$order.fulfilled',
							'$sales.contact_entered_stage',
							'$sales.contact_exited_stage',
							'$sales.opportunity_status_changed',
							'$sales.opportunity_won',
							'$sales.opportunity_lost',
							'$sales.opportunity_created',
							'$sales.opportunity_changed',
							'$sales.opportunity_stale',
							'$optin',
							'$view',
							'$message_hub_event.contact_conversation_started',
							'$message_hub_event.agent_conversation_started',
							'$message_hub_event.contact_responded',
							'$message_hub_event.agent_responded',
							'$survey.complete',
						])
						.optional(),
					active: z.boolean().optional(),
					allow_anonymous_contacts: z.boolean().optional(),
					subscription_cancelation_reason: z.string().optional(),
					contact_source: z
						.union([
							z.literal('form'),
							z.literal('import'),
							z.literal('api'),
							z.literal('manual'),
							z.literal('other'),
							z.literal(null),
						])
						.optional(),
					refund_kind: z
						.union([z.literal('full'), z.literal('partial'), z.literal(null)])
						.optional(),
					refund_amount_min: z
						.union([z.string(), z.number(), z.null()])
						.optional(),
					refund_amount_max: z
						.union([z.string(), z.number(), z.null()])
						.optional(),
					contact_changed_field: z
						.union([
							z.literal('first_name'),
							z.literal('last_name'),
							z.literal('email_address'),
							z.literal('phone_number'),
							z.literal(null),
						])
						.optional(),
					contacts_tag_id: z.union([z.int(), z.string()]).optional(),
					funnel_id: z.union([z.int(), z.string()]).optional(),
					page_id: z.union([z.int(), z.string()]).optional(),
					product_id: z.union([z.int(), z.string()]).optional(),
					cancellation_product_id: z.union([z.int(), z.string()]).optional(),
					product_variant_id: z.union([z.int(), z.string()]).optional(),
					cancellation_product_variant_id: z
						.union([z.int(), z.string()])
						.optional(),
					subscription_variant_to_id: z.union([z.int(), z.string()]).optional(),
					sales_pipelines_id: z.union([z.int(), z.string()]).optional(),
					current_sales_pipelines_stage_id: z
						.union([z.int(), z.string()])
						.optional(),
					appointments_calendar_id: z.union([z.int(), z.string()]).optional(),
					appointments_event_type_id: z.union([z.int(), z.string()]).optional(),
					course_id: z.union([z.int(), z.string()]).optional(),
					courses_lesson_id: z.union([z.int(), z.string()]).optional(),
					courses_section_id: z.union([z.int(), z.string()]).optional(),
					community_id: z.union([z.int(), z.string()]).optional(),
					communities_space_id: z.union([z.int(), z.string()]).optional(),
					communities_space_group_id: z.union([z.int(), z.string()]).optional(),
					emails_broadcasts_id: z.union([z.int(), z.string()]).optional(),
					calendar_event_id: z.union([z.int(), z.string()]).optional(),
					survey_workflow_id: z.union([z.int(), z.string()]).optional(),
					workflows_step_id: z.union([z.int(), z.string()]).optional(),
				}),
			}),
		},
		workflowsTrigger_createWorkflowTriggerOutput,
		{ body: true },
	),
	'workflowsTrigger.deleteWorkflowTrigger': define(
		'DELETE',
		'/workflows/triggers/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'workflowsStep.listWorkflowSteps': define(
		'GET',
		'/workflows/{workflow_id}/steps',
		{
			workflow_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
		},
		z.object({
			data: workflowsStep_listWorkflowStepsOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
			},
			paginated: true,
		},
	),
	'workflowsStep.createWorkflowStep': define(
		'POST',
		'/workflows/{workflow_id}/steps',
		{
			workflow_id: z.string().min(1),
			body: z.strictObject({
				workflows_step: z.strictObject({
					name: z.string().optional(),
					parent_step_id: z.union([z.int(), z.string()]).optional(),
					branch: z.string().optional(),
					position: z.int().optional(),
					after_step_id: z.union([z.int(), z.string()]).optional(),
					step_type_settings: z.record(z.string(), z.json()),
				}),
			}),
		},
		workflowsStep_createWorkflowStepOutput,
		{ body: true },
	),
	'workflowsStep.getWorkflowStep': define(
		'GET',
		'/workflows/steps/{id}',
		{ id: z.string().min(1) },
		workflowsStep_createWorkflowStepOutput,
		{},
	),
	'workflowsStep.updateWorkflowStep': define(
		'PATCH',
		'/workflows/steps/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				workflows_step: z.strictObject({
					name: z.string().optional(),
					parent_step_id: z.union([z.int(), z.string()]).optional(),
					branch: z.string().optional(),
					position: z.int().optional(),
					after_step_id: z.union([z.int(), z.string()]).optional(),
					step_type_settings: z.record(z.string(), z.json()).optional(),
				}),
			}),
		},
		workflowsStep_createWorkflowStepOutput,
		{ body: true },
	),
	'workflowsStep.deleteWorkflowStep': define(
		'DELETE',
		'/workflows/steps/{id}',
		{ id: z.string().min(1) },
		z.never(),
		{},
	),
	'workflowsStep.getWorkflowStepStats': define(
		'GET',
		'/workflows/steps/{step_id}/stats',
		{
			step_id: z.string().min(1),
			timerange_start: z.iso.datetime({ offset: true }).optional(),
			timerange_end: z.iso.datetime({ offset: true }).optional(),
		},
		workflowsStep_getWorkflowStepStatsOutput,
		{
			parameters: {
				timerange_start: { wire: 'timerange_start', in: 'query' },
				timerange_end: { wire: 'timerange_end', in: 'query' },
			},
		},
	),
	'workflowsRun.listWorkflowRuns': define(
		'GET',
		'/workflows/{workflow_id}/runs',
		{
			workflow_id: z.string().min(1),
			after: z.string().optional(),
			per_page: z.int().min(1).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			sort_property: z.enum(['id', 'updated_at']).optional(),
			filter: z
				.strictObject({
					current_step_id: z.string().optional(),
					contact_id: z.union([z.int(), z.string()]).optional(),
					status: z
						.enum(['active', 'paused', 'completed', 'canceled'])
						.optional(),
				})
				.optional(),
		},
		z.object({
			data: workflowsRun_listWorkflowRunsOutput,
			nextCursor: z.string().optional(),
		}),
		{
			parameters: {
				after: { wire: 'after', in: 'query' },
				per_page: { wire: 'per_page', in: 'query' },
				sort_order: { wire: 'sort_order', in: 'query' },
				sort_property: { wire: 'sort_property', in: 'query' },
				filter: { wire: 'filter', in: 'query' },
			},
			paginated: true,
		},
	),
	'workflowsRun.createWorkflowRun': define(
		'POST',
		'/workflows/{workflow_id}/runs',
		{
			workflow_id: z.string().min(1),
			body: z.strictObject({
				run: z.strictObject({
					contact_id: z.union([z.int(), z.string()]),
					skip_communication: z.boolean().optional(),
				}),
			}),
		},
		workflowsRun_createWorkflowRunOutput,
		{ body: true },
	),
	'workflowsRun.getWorkflowRun': define(
		'GET',
		'/workflows/runs/{id}',
		{ id: z.string().min(1) },
		workflowsRun_createWorkflowRunOutput,
		{},
	),
} as const;
export const endpoints = {
	shippingAddress: {
		list: operations['shippingAddress.list'].endpoint,
		create: operations['shippingAddress.create'].endpoint,
		get: operations['shippingAddress.get'].endpoint,
		update: operations['shippingAddress.update'].endpoint,
		remove: operations['shippingAddress.remove'].endpoint,
	},
	contactsBillingAddress: {
		get: operations['contactsBillingAddress.get'].endpoint,
		create: operations['contactsBillingAddress.create'].endpoint,
		update: operations['contactsBillingAddress.update'].endpoint,
	},
	urlRedirect: {
		list: operations['urlRedirect.list'].endpoint,
		create: operations['urlRedirect.create'].endpoint,
		get: operations['urlRedirect.get'].endpoint,
		update: operations['urlRedirect.update'].endpoint,
		remove: operations['urlRedirect.remove'].endpoint,
		getUrlRedirectAvailability:
			operations['urlRedirect.getUrlRedirectAvailability'].endpoint,
		getUrlRedirectStats: operations['urlRedirect.getUrlRedirectStats'].endpoint,
	},
	team: {
		list: operations['team.list'].endpoint,
		fetch: operations['team.fetch'].endpoint,
		update: operations['team.update'].endpoint,
	},
	user: {
		list: operations['user.list'].endpoint,
		fetch: operations['user.fetch'].endpoint,
		fetchMy: operations['user.fetchMy'].endpoint,
	},
	workspace: {
		list: operations['workspace.list'].endpoint,
		get: operations['workspace.get'].endpoint,
		update: operations['workspace.update'].endpoint,
		getWorkspaceStats: operations['workspace.getWorkspaceStats'].endpoint,
	},
	site: {
		get: operations['site.get'].endpoint,
		update: operations['site.update'].endpoint,
	},
	addressesCountry: {
		listAddressesCountries:
			operations['addressesCountry.listAddressesCountries'].endpoint,
		getAddressesCountries:
			operations['addressesCountry.getAddressesCountries'].endpoint,
	},
	addressesRegion: {
		listAddressesCountriesRegions:
			operations['addressesRegion.listAddressesCountriesRegions'].endpoint,
	},
	appointmentsScheduledEvent: {
		list: operations['appointmentsScheduledEvent.list'].endpoint,
	},
	blog: {
		list: operations['blog.list'].endpoint,
		get: operations['blog.get'].endpoint,
		update: operations['blog.update'].endpoint,
	},
	blogsPost: {
		list: operations['blogsPost.list'].endpoint,
		createBlogPost: operations['blogsPost.createBlogPost'].endpoint,
		getBlogPost: operations['blogsPost.getBlogPost'].endpoint,
		updateBlogPost: operations['blogsPost.updateBlogPost'].endpoint,
		deleteBlogPost: operations['blogsPost.deleteBlogPost'].endpoint,
	},
	blogsTag: {
		list: operations['blogsTag.list'].endpoint,
		createBlogTag: operations['blogsTag.createBlogTag'].endpoint,
		getBlogTag: operations['blogsTag.getBlogTag'].endpoint,
	},
	blogsCategory: {
		listBlogsCategories:
			operations['blogsCategory.listBlogsCategories'].endpoint,
		getBlogCategory: operations['blogsCategory.getBlogCategory'].endpoint,
	},
	blogsAuthor: {
		list: operations['blogsAuthor.list'].endpoint,
		getBlogAuthor: operations['blogsAuthor.getBlogAuthor'].endpoint,
	},
	contact: {
		list: operations['contact.list'].endpoint,
		create: operations['contact.create'].endpoint,
		get: operations['contact.get'].endpoint,
		update: operations['contact.update'].endpoint,
		remove: operations['contact.remove'].endpoint,
		gdprDestroy: operations['contact.gdprDestroy'].endpoint,
		upsert: operations['contact.upsert'].endpoint,
	},
	workspacesAttributeValue: {
		list: operations['workspacesAttributeValue.list'].endpoint,
		get: operations['workspacesAttributeValue.get'].endpoint,
		update: operations['workspacesAttributeValue.update'].endpoint,
	},
	contactsFilter: {
		generateContactFilter:
			operations['contactsFilter.generateContactFilter'].endpoint,
		getContactFilter: operations['contactsFilter.getContactFilter'].endpoint,
	},
	contactsAppliedTag: {
		list: operations['contactsAppliedTag.list'].endpoint,
		create: operations['contactsAppliedTag.create'].endpoint,
		get: operations['contactsAppliedTag.get'].endpoint,
		remove: operations['contactsAppliedTag.remove'].endpoint,
	},
	contactsEvent: {
		list: operations['contactsEvent.list'].endpoint,
		get: operations['contactsEvent.get'].endpoint,
	},
	contactsEventsNote: {
		list: operations['contactsEventsNote.list'].endpoint,
		create: operations['contactsEventsNote.create'].endpoint,
		get: operations['contactsEventsNote.get'].endpoint,
		update: operations['contactsEventsNote.update'].endpoint,
		remove: operations['contactsEventsNote.remove'].endpoint,
	},
	contactsUnsubscribedTopic: {
		list: operations['contactsUnsubscribedTopic.list'].endpoint,
		create: operations['contactsUnsubscribedTopic.create'].endpoint,
		listWorkspace:
			operations['contactsUnsubscribedTopic.listWorkspace'].endpoint,
		get: operations['contactsUnsubscribedTopic.get'].endpoint,
		remove: operations['contactsUnsubscribedTopic.remove'].endpoint,
	},
	contactsSubscriptionChange: {
		list: operations['contactsSubscriptionChange.list'].endpoint,
		get: operations['contactsSubscriptionChange.get'].endpoint,
	},
	contactsTag: {
		list: operations['contactsTag.list'].endpoint,
		create: operations['contactsTag.create'].endpoint,
		get: operations['contactsTag.get'].endpoint,
		update: operations['contactsTag.update'].endpoint,
		remove: operations['contactsTag.remove'].endpoint,
	},
	contactsTagAction: {
		list: operations['contactsTagAction.list'].endpoint,
		create: operations['contactsTagAction.create'].endpoint,
		get: operations['contactsTagAction.get'].endpoint,
		remove: operations['contactsTagAction.remove'].endpoint,
	},
	contactsEnrollAction: {
		list: operations['contactsEnrollAction.list'].endpoint,
		create: operations['contactsEnrollAction.create'].endpoint,
		get: operations['contactsEnrollAction.get'].endpoint,
		remove: operations['contactsEnrollAction.remove'].endpoint,
	},
	contactsRunWorkflowAction: {
		list: operations['contactsRunWorkflowAction.list'].endpoint,
		create: operations['contactsRunWorkflowAction.create'].endpoint,
		get: operations['contactsRunWorkflowAction.get'].endpoint,
		remove: operations['contactsRunWorkflowAction.remove'].endpoint,
	},
	contactsUnsubscribeAction: {
		list: operations['contactsUnsubscribeAction.list'].endpoint,
		create: operations['contactsUnsubscribeAction.create'].endpoint,
		get: operations['contactsUnsubscribeAction.get'].endpoint,
		remove: operations['contactsUnsubscribeAction.remove'].endpoint,
	},
	contactsExportAction: {
		list: operations['contactsExportAction.list'].endpoint,
		create: operations['contactsExportAction.create'].endpoint,
		get: operations['contactsExportAction.get'].endpoint,
		remove: operations['contactsExportAction.remove'].endpoint,
	},
	community: {
		listCommunities: operations['community.listCommunities'].endpoint,
		createCommunities: operations['community.createCommunities'].endpoint,
		getCommunities: operations['community.getCommunities'].endpoint,
		updateCommunities: operations['community.updateCommunities'].endpoint,
	},
	communitiesSpaceGroup: {
		list: operations['communitiesSpaceGroup.list'].endpoint,
		create: operations['communitiesSpaceGroup.create'].endpoint,
		get: operations['communitiesSpaceGroup.get'].endpoint,
		update: operations['communitiesSpaceGroup.update'].endpoint,
		remove: operations['communitiesSpaceGroup.remove'].endpoint,
	},
	communitiesSpace: {
		list: operations['communitiesSpace.list'].endpoint,
		create: operations['communitiesSpace.create'].endpoint,
		get: operations['communitiesSpace.get'].endpoint,
		update: operations['communitiesSpace.update'].endpoint,
		remove: operations['communitiesSpace.remove'].endpoint,
	},
	communitiesSpacesPost: {
		list: operations['communitiesSpacesPost.list'].endpoint,
		create: operations['communitiesSpacesPost.create'].endpoint,
		get: operations['communitiesSpacesPost.get'].endpoint,
		update: operations['communitiesSpacesPost.update'].endpoint,
		remove: operations['communitiesSpacesPost.remove'].endpoint,
		approve: operations['communitiesSpacesPost.approve'].endpoint,
		decline: operations['communitiesSpacesPost.decline'].endpoint,
		dismissReports: operations['communitiesSpacesPost.dismissReports'].endpoint,
		pin: operations['communitiesSpacesPost.pin'].endpoint,
		unpin: operations['communitiesSpacesPost.unpin'].endpoint,
	},
	communitiesSpacesPostComment: {
		listCommunitiesSpacesPostsComments:
			operations[
				'communitiesSpacesPostComment.listCommunitiesSpacesPostsComments'
			].endpoint,
		createCommunitiesSpacesPostsComments:
			operations[
				'communitiesSpacesPostComment.createCommunitiesSpacesPostsComments'
			].endpoint,
		approveCommunitiesSpacesPostsComment:
			operations[
				'communitiesSpacesPostComment.approveCommunitiesSpacesPostsComment'
			].endpoint,
		declineCommunitiesSpacesPostsComment:
			operations[
				'communitiesSpacesPostComment.declineCommunitiesSpacesPostsComment'
			].endpoint,
		dismissReportsCommunitiesSpacesPostsComment:
			operations[
				'communitiesSpacesPostComment.dismissReportsCommunitiesSpacesPostsComment'
			].endpoint,
		getCommunitiesSpacesPostsComments:
			operations[
				'communitiesSpacesPostComment.getCommunitiesSpacesPostsComments'
			].endpoint,
		updateCommunitiesSpacesPostsComments:
			operations[
				'communitiesSpacesPostComment.updateCommunitiesSpacesPostsComments'
			].endpoint,
		removeCommunitiesSpacesPostsComments:
			operations[
				'communitiesSpacesPostComment.removeCommunitiesSpacesPostsComments'
			].endpoint,
	},
	communitiesSpacesPostLike: {
		listCommunitiesSpacesPostsLikes:
			operations['communitiesSpacesPostLike.listCommunitiesSpacesPostsLikes']
				.endpoint,
		createCommunitiesSpacesPostsLikes:
			operations['communitiesSpacesPostLike.createCommunitiesSpacesPostsLikes']
				.endpoint,
		removeCommunitiesSpacesPostsLikes:
			operations['communitiesSpacesPostLike.removeCommunitiesSpacesPostsLikes']
				.endpoint,
	},
	communitiesSpacesPostCommentLike: {
		listCommunitiesSpacesPostsCommentsLikes:
			operations[
				'communitiesSpacesPostCommentLike.listCommunitiesSpacesPostsCommentsLikes'
			].endpoint,
		createCommunitiesSpacesPostsCommentsLikes:
			operations[
				'communitiesSpacesPostCommentLike.createCommunitiesSpacesPostsCommentsLikes'
			].endpoint,
		removeCommunitiesSpacesPostsCommentsLikes:
			operations[
				'communitiesSpacesPostCommentLike.removeCommunitiesSpacesPostsCommentsLikes'
			].endpoint,
	},
	communitiesSpacesPostVideoEmbed: {
		listCommunitiesSpacesPostsVideoEmbeds:
			operations[
				'communitiesSpacesPostVideoEmbed.listCommunitiesSpacesPostsVideoEmbeds'
			].endpoint,
		createCommunitiesSpacesPostsVideoEmbeds:
			operations[
				'communitiesSpacesPostVideoEmbed.createCommunitiesSpacesPostsVideoEmbeds'
			].endpoint,
		getCommunitiesSpacesPostsVideoEmbeds:
			operations[
				'communitiesSpacesPostVideoEmbed.getCommunitiesSpacesPostsVideoEmbeds'
			].endpoint,
		removeCommunitiesSpacesPostsVideoEmbeds:
			operations[
				'communitiesSpacesPostVideoEmbed.removeCommunitiesSpacesPostsVideoEmbeds'
			].endpoint,
	},
	communitiesMembership: {
		list: operations['communitiesMembership.list'].endpoint,
		create: operations['communitiesMembership.create'].endpoint,
		get: operations['communitiesMembership.get'].endpoint,
		update: operations['communitiesMembership.update'].endpoint,
		remove: operations['communitiesMembership.remove'].endpoint,
	},
	communitiesBan: {
		list: operations['communitiesBan.list'].endpoint,
		create: operations['communitiesBan.create'].endpoint,
		get: operations['communitiesBan.get'].endpoint,
		remove: operations['communitiesBan.remove'].endpoint,
	},
	communitiesMembershipsBanAction: {
		create: operations['communitiesMembershipsBanAction.create'].endpoint,
		get: operations['communitiesMembershipsBanAction.get'].endpoint,
	},
	communitiesMembershipsAddToGroupAction: {
		create:
			operations['communitiesMembershipsAddToGroupAction.create'].endpoint,
		get: operations['communitiesMembershipsAddToGroupAction.get'].endpoint,
	},
	communitiesMembershipsRemoveFromGroupAction: {
		create:
			operations['communitiesMembershipsRemoveFromGroupAction.create'].endpoint,
		get: operations['communitiesMembershipsRemoveFromGroupAction.get'].endpoint,
	},
	communitiesMembershipsExportAction: {
		list: operations['communitiesMembershipsExportAction.list'].endpoint,
		create: operations['communitiesMembershipsExportAction.create'].endpoint,
		get: operations['communitiesMembershipsExportAction.get'].endpoint,
	},
	communitiesBansUnbanAction: {
		create: operations['communitiesBansUnbanAction.create'].endpoint,
		get: operations['communitiesBansUnbanAction.get'].endpoint,
	},
	communitiesBansExportAction: {
		list: operations['communitiesBansExportAction.list'].endpoint,
		create: operations['communitiesBansExportAction.create'].endpoint,
		get: operations['communitiesBansExportAction.get'].endpoint,
	},
	course: {
		list: operations['course.list'].endpoint,
		create: operations['course.create'].endpoint,
		get: operations['course.get'].endpoint,
		update: operations['course.update'].endpoint,
		publish: operations['course.publish'].endpoint,
	},
	coursesEnrollment: {
		list: operations['coursesEnrollment.list'].endpoint,
		create: operations['coursesEnrollment.create'].endpoint,
		get: operations['coursesEnrollment.get'].endpoint,
		update: operations['coursesEnrollment.update'].endpoint,
	},
	coursesSection: {
		list: operations['coursesSection.list'].endpoint,
		create: operations['coursesSection.create'].endpoint,
		get: operations['coursesSection.get'].endpoint,
		update: operations['coursesSection.update'].endpoint,
		publish: operations['coursesSection.publish'].endpoint,
	},
	coursesLesson: {
		list: operations['coursesLesson.list'].endpoint,
		create: operations['coursesLesson.create'].endpoint,
		get: operations['coursesLesson.get'].endpoint,
		update: operations['coursesLesson.update'].endpoint,
		publish: operations['coursesLesson.publish'].endpoint,
	},
	coursesLessonCompletion: {
		list: operations['coursesLessonCompletion.list'].endpoint,
		create: operations['coursesLessonCompletion.create'].endpoint,
		get: operations['coursesLessonCompletion.get'].endpoint,
		remove: operations['coursesLessonCompletion.remove'].endpoint,
	},
	coursesSectionsPublishAction: {
		list: operations['coursesSectionsPublishAction.list'].endpoint,
		create: operations['coursesSectionsPublishAction.create'].endpoint,
		get: operations['coursesSectionsPublishAction.get'].endpoint,
		remove: operations['coursesSectionsPublishAction.remove'].endpoint,
	},
	discount: {
		list: operations['discount.list'].endpoint,
		create: operations['discount.create'].endpoint,
		get: operations['discount.get'].endpoint,
		update: operations['discount.update'].endpoint,
		remove: operations['discount.remove'].endpoint,
	},
	domain: {
		list: operations['domain.list'].endpoint,
		get: operations['domain.get'].endpoint,
	},
	download: {
		list: operations['download.list'].endpoint,
		create: operations['download.create'].endpoint,
		get: operations['download.get'].endpoint,
	},
	emailsAddress: {
		list: operations['emailsAddress.list'].endpoint,
		create: operations['emailsAddress.create'].endpoint,
		get: operations['emailsAddress.get'].endpoint,
		update: operations['emailsAddress.update'].endpoint,
		remove: operations['emailsAddress.remove'].endpoint,
	},
	emailsBroadcast: {
		list: operations['emailsBroadcast.list'].endpoint,
		create: operations['emailsBroadcast.create'].endpoint,
		get: operations['emailsBroadcast.get'].endpoint,
		update: operations['emailsBroadcast.update'].endpoint,
		remove: operations['emailsBroadcast.remove'].endpoint,
		resendUnopened: operations['emailsBroadcast.resendUnopened'].endpoint,
		sendTest: operations['emailsBroadcast.sendTest'].endpoint,
		getEmailsBroadcastStats:
			operations['emailsBroadcast.getEmailsBroadcastStats'].endpoint,
		getEmailsBroadcastSentContent:
			operations['emailsBroadcast.getEmailsBroadcastSentContent'].endpoint,
	},
	emailsBroadcastsSendAction: {
		list: operations['emailsBroadcastsSendAction.list'].endpoint,
		create: operations['emailsBroadcastsSendAction.create'].endpoint,
		get: operations['emailsBroadcastsSendAction.get'].endpoint,
		remove: operations['emailsBroadcastsSendAction.remove'].endpoint,
	},
	emailsDomain: {
		list: operations['emailsDomain.list'].endpoint,
		create: operations['emailsDomain.create'].endpoint,
		get: operations['emailsDomain.get'].endpoint,
		verify: operations['emailsDomain.verify'].endpoint,
	},
	emailsSettings: {
		get: operations['emailsSettings.get'].endpoint,
		update: operations['emailsSettings.update'].endpoint,
	},
	emailsTemplate: {
		list: operations['emailsTemplate.list'].endpoint,
		create: operations['emailsTemplate.create'].endpoint,
		get: operations['emailsTemplate.get'].endpoint,
		update: operations['emailsTemplate.update'].endpoint,
		delete: operations['emailsTemplate.delete'].endpoint,
	},
	emailsTopic: {
		list: operations['emailsTopic.list'].endpoint,
		create: operations['emailsTopic.create'].endpoint,
		get: operations['emailsTopic.get'].endpoint,
		update: operations['emailsTopic.update'].endpoint,
		archive: operations['emailsTopic.archive'].endpoint,
	},
	form: {
		list: operations['form.list'].endpoint,
		create: operations['form.create'].endpoint,
		get: operations['form.get'].endpoint,
		update: operations['form.update'].endpoint,
		remove: operations['form.remove'].endpoint,
	},
	formsFieldSet: {
		list: operations['formsFieldSet.list'].endpoint,
		create: operations['formsFieldSet.create'].endpoint,
		get: operations['formsFieldSet.get'].endpoint,
		update: operations['formsFieldSet.update'].endpoint,
		remove: operations['formsFieldSet.remove'].endpoint,
	},
	formsField: {
		list: operations['formsField.list'].endpoint,
		create: operations['formsField.create'].endpoint,
		get: operations['formsField.get'].endpoint,
		update: operations['formsField.update'].endpoint,
		remove: operations['formsField.remove'].endpoint,
		reorder: operations['formsField.reorder'].endpoint,
	},
	formsFieldsOption: {
		list: operations['formsFieldsOption.list'].endpoint,
		create: operations['formsFieldsOption.create'].endpoint,
		get: operations['formsFieldsOption.get'].endpoint,
		update: operations['formsFieldsOption.update'].endpoint,
		remove: operations['formsFieldsOption.remove'].endpoint,
	},
	formsSubmission: {
		list: operations['formsSubmission.list'].endpoint,
		create: operations['formsSubmission.create'].endpoint,
		get: operations['formsSubmission.get'].endpoint,
		update: operations['formsSubmission.update'].endpoint,
		remove: operations['formsSubmission.remove'].endpoint,
	},
	formsSubmissionsAnswer: {
		list: operations['formsSubmissionsAnswer.list'].endpoint,
		create: operations['formsSubmissionsAnswer.create'].endpoint,
		get: operations['formsSubmissionsAnswer.get'].endpoint,
		update: operations['formsSubmissionsAnswer.update'].endpoint,
		remove: operations['formsSubmissionsAnswer.remove'].endpoint,
	},
	formSubmission: {
		list: operations['formSubmission.list'].endpoint,
		get: operations['formSubmission.get'].endpoint,
	},
	fulfillment: {
		list: operations['fulfillment.list'].endpoint,
		create: operations['fulfillment.create'].endpoint,
		get: operations['fulfillment.get'].endpoint,
		update: operations['fulfillment.update'].endpoint,
		remove: operations['fulfillment.remove'].endpoint,
		cancel: operations['fulfillment.cancel'].endpoint,
	},
	fulfillmentsLocation: {
		list: operations['fulfillmentsLocation.list'].endpoint,
		create: operations['fulfillmentsLocation.create'].endpoint,
		get: operations['fulfillmentsLocation.get'].endpoint,
		update: operations['fulfillmentsLocation.update'].endpoint,
		remove: operations['fulfillmentsLocation.remove'].endpoint,
	},
	funnel: {
		list: operations['funnel.list'].endpoint,
		create: operations['funnel.create'].endpoint,
		get: operations['funnel.get'].endpoint,
		update: operations['funnel.update'].endpoint,
		destroy: operations['funnel.destroy'].endpoint,
		archive: operations['funnel.archive'].endpoint,
		unarchive: operations['funnel.unarchive'].endpoint,
		getFunnelStructure: operations['funnel.getFunnelStructure'].endpoint,
		getFunnelStats: operations['funnel.getFunnelStats'].endpoint,
	},
	funnelsCloneAction: {
		list: operations['funnelsCloneAction.list'].endpoint,
		create: operations['funnelsCloneAction.create'].endpoint,
		get: operations['funnelsCloneAction.get'].endpoint,
	},
	funnelsSplitTestStep: {
		listFunnelSplitTestSteps:
			operations['funnelsSplitTestStep.listFunnelSplitTestSteps'].endpoint,
		createFunnelSplitTestStep:
			operations['funnelsSplitTestStep.createFunnelSplitTestStep'].endpoint,
		getFunnelSplitTestStep:
			operations['funnelsSplitTestStep.getFunnelSplitTestStep'].endpoint,
		updateFunnelSplitTestStep:
			operations['funnelsSplitTestStep.updateFunnelSplitTestStep'].endpoint,
		destroyFunnelSplitTestStep:
			operations['funnelsSplitTestStep.destroyFunnelSplitTestStep'].endpoint,
	},
	funnelsConditionalSplitStep: {
		listFunnelConditionalSplitSteps:
			operations['funnelsConditionalSplitStep.listFunnelConditionalSplitSteps']
				.endpoint,
		createFunnelConditionalSplitStep:
			operations['funnelsConditionalSplitStep.createFunnelConditionalSplitStep']
				.endpoint,
		getFunnelConditionalSplitStep:
			operations['funnelsConditionalSplitStep.getFunnelConditionalSplitStep']
				.endpoint,
		updateFunnelConditionalSplitStep:
			operations['funnelsConditionalSplitStep.updateFunnelConditionalSplitStep']
				.endpoint,
		destroyFunnelConditionalSplitStep:
			operations[
				'funnelsConditionalSplitStep.destroyFunnelConditionalSplitStep'
			].endpoint,
	},
	funnelsTag: {
		list: operations['funnelsTag.list'].endpoint,
		create: operations['funnelsTag.create'].endpoint,
		get: operations['funnelsTag.get'].endpoint,
		update: operations['funnelsTag.update'].endpoint,
		remove: operations['funnelsTag.remove'].endpoint,
	},
	video: {
		list: operations['video.list'].endpoint,
		create: operations['video.create'].endpoint,
		get: operations['video.get'].endpoint,
		update: operations['video.update'].endpoint,
		remove: operations['video.remove'].endpoint,
	},
	image: {
		list: operations['image.list'].endpoint,
		create: operations['image.create'].endpoint,
		get: operations['image.get'].endpoint,
		update: operations['image.update'].endpoint,
		remove: operations['image.remove'].endpoint,
	},
	ordersAppliedTag: {
		list: operations['ordersAppliedTag.list'].endpoint,
		create: operations['ordersAppliedTag.create'].endpoint,
		get: operations['ordersAppliedTag.get'].endpoint,
		remove: operations['ordersAppliedTag.remove'].endpoint,
	},
	order: {
		list: operations['order.list'].endpoint,
		create: operations['order.create'].endpoint,
		get: operations['order.get'].endpoint,
		update: operations['order.update'].endpoint,
		cancel: operations['order.cancel'].endpoint,
	},
	ordersInvoicesRestock: {
		listRestocks: operations['ordersInvoicesRestock.listRestocks'].endpoint,
		getRestock: operations['ordersInvoicesRestock.getRestock'].endpoint,
	},
	ordersInvoice: {
		list: operations['ordersInvoice.list'].endpoint,
		create: operations['ordersInvoice.create'].endpoint,
		get: operations['ordersInvoice.get'].endpoint,
		update: operations['ordersInvoice.update'].endpoint,
		abandon: operations['ordersInvoice.abandon'].endpoint,
		listWorkspace: operations['ordersInvoice.listWorkspace'].endpoint,
	},
	ordersTransaction: {
		list: operations['ordersTransaction.list'].endpoint,
		get: operations['ordersTransaction.get'].endpoint,
		refund: operations['ordersTransaction.refund'].endpoint,
	},
	ordersLineItemsChange: {
		preview: operations['ordersLineItemsChange.preview'].endpoint,
		perform: operations['ordersLineItemsChange.perform'].endpoint,
	},
	ordersTag: {
		list: operations['ordersTag.list'].endpoint,
		create: operations['ordersTag.create'].endpoint,
		get: operations['ordersTag.get'].endpoint,
		update: operations['ordersTag.update'].endpoint,
		remove: operations['ordersTag.remove'].endpoint,
	},
	page: {
		list: operations['page.list'].endpoint,
		create: operations['page.create'].endpoint,
		createExternal: operations['page.createExternal'].endpoint,
		createCustomHtml: operations['page.createCustomHtml'].endpoint,
		get: operations['page.get'].endpoint,
		update: operations['page.update'].endpoint,
		delete: operations['page.delete'].endpoint,
		getPageCustomHtml: operations['page.getPageCustomHtml'].endpoint,
		removeProductsFrom: operations['page.removeProductsFrom'].endpoint,
		getPageStats: operations['page.getPageStats'].endpoint,
		listPageElements: operations['page.listPageElements'].endpoint,
		updatePageElements: operations['page.updatePageElements'].endpoint,
		updatePageElement: operations['page.updatePageElement'].endpoint,
	},
	product: {
		list: operations['product.list'].endpoint,
		create: operations['product.create'].endpoint,
		get: operations['product.get'].endpoint,
		update: operations['product.update'].endpoint,
		archive: operations['product.archive'].endpoint,
		unarchive: operations['product.unarchive'].endpoint,
	},
	productsCollection: {
		list: operations['productsCollection.list'].endpoint,
		create: operations['productsCollection.create'].endpoint,
		get: operations['productsCollection.get'].endpoint,
		update: operations['productsCollection.update'].endpoint,
	},
	productsPrice: {
		list: operations['productsPrice.list'].endpoint,
		get: operations['productsPrice.get'].endpoint,
		update: operations['productsPrice.update'].endpoint,
		create: operations['productsPrice.create'].endpoint,
	},
	productsVariant: {
		list: operations['productsVariant.list'].endpoint,
		create: operations['productsVariant.create'].endpoint,
		get: operations['productsVariant.get'].endpoint,
		update: operations['productsVariant.update'].endpoint,
	},
	productsPricesChangeOption: {
		list: operations['productsPricesChangeOption.list'].endpoint,
	},
	productsTag: {
		list: operations['productsTag.list'].endpoint,
		create: operations['productsTag.create'].endpoint,
		get: operations['productsTag.get'].endpoint,
		update: operations['productsTag.update'].endpoint,
		remove: operations['productsTag.remove'].endpoint,
	},
	segment: {
		list: operations['segment.list'].endpoint,
		create: operations['segment.create'].endpoint,
		get: operations['segment.get'].endpoint,
		update: operations['segment.update'].endpoint,
		remove: operations['segment.remove'].endpoint,
	},
	refineFilter: {
		listWorkspace: operations['refineFilter.listWorkspace'].endpoint,
		createWorkspace: operations['refineFilter.createWorkspace'].endpoint,
		get: operations['refineFilter.get'].endpoint,
		update: operations['refineFilter.update'].endpoint,
		destroy: operations['refineFilter.destroy'].endpoint,
	},
	salesPipeline: {
		list: operations['salesPipeline.list'].endpoint,
		create: operations['salesPipeline.create'].endpoint,
		get: operations['salesPipeline.get'].endpoint,
		update: operations['salesPipeline.update'].endpoint,
		remove: operations['salesPipeline.remove'].endpoint,
	},
	salesPipelinesStage: {
		list: operations['salesPipelinesStage.list'].endpoint,
		create: operations['salesPipelinesStage.create'].endpoint,
		get: operations['salesPipelinesStage.get'].endpoint,
		update: operations['salesPipelinesStage.update'].endpoint,
		remove: operations['salesPipelinesStage.remove'].endpoint,
	},
	salesOpportunity: {
		listSalesOpportunities:
			operations['salesOpportunity.listSalesOpportunities'].endpoint,
		createSalesOpportunities:
			operations['salesOpportunity.createSalesOpportunities'].endpoint,
		getSalesOpportunities:
			operations['salesOpportunity.getSalesOpportunities'].endpoint,
		updateSalesOpportunities:
			operations['salesOpportunity.updateSalesOpportunities'].endpoint,
		removeSalesOpportunities:
			operations['salesOpportunity.removeSalesOpportunities'].endpoint,
	},
	salesOpportunitiesNote: {
		list: operations['salesOpportunitiesNote.list'].endpoint,
		create: operations['salesOpportunitiesNote.create'].endpoint,
		get: operations['salesOpportunitiesNote.get'].endpoint,
		update: operations['salesOpportunitiesNote.update'].endpoint,
		remove: operations['salesOpportunitiesNote.remove'].endpoint,
	},
	shippingLocationGroup: {
		list: operations['shippingLocationGroup.list'].endpoint,
		get: operations['shippingLocationGroup.get'].endpoint,
	},
	shippingPackage: {
		list: operations['shippingPackage.list'].endpoint,
		create: operations['shippingPackage.create'].endpoint,
		get: operations['shippingPackage.get'].endpoint,
		update: operations['shippingPackage.update'].endpoint,
		remove: operations['shippingPackage.remove'].endpoint,
	},
	shippingProfile: {
		list: operations['shippingProfile.list'].endpoint,
		create: operations['shippingProfile.create'].endpoint,
		get: operations['shippingProfile.get'].endpoint,
		update: operations['shippingProfile.update'].endpoint,
		remove: operations['shippingProfile.remove'].endpoint,
	},
	shippingRate: {
		list: operations['shippingRate.list'].endpoint,
		create: operations['shippingRate.create'].endpoint,
		get: operations['shippingRate.get'].endpoint,
		update: operations['shippingRate.update'].endpoint,
		remove: operations['shippingRate.remove'].endpoint,
	},
	shippingZone: {
		list: operations['shippingZone.list'].endpoint,
		create: operations['shippingZone.create'].endpoint,
		get: operations['shippingZone.get'].endpoint,
		update: operations['shippingZone.update'].endpoint,
		remove: operations['shippingZone.remove'].endpoint,
	},
	shippingRatesName: {
		list: operations['shippingRatesName.list'].endpoint,
		create: operations['shippingRatesName.create'].endpoint,
		get: operations['shippingRatesName.get'].endpoint,
		update: operations['shippingRatesName.update'].endpoint,
		remove: operations['shippingRatesName.remove'].endpoint,
	},
	store: {
		list: operations['store.list'].endpoint,
		create: operations['store.create'].endpoint,
		get: operations['store.get'].endpoint,
		update: operations['store.update'].endpoint,
		remove: operations['store.remove'].endpoint,
	},
	style: {
		list: operations['style.list'].endpoint,
	},
	theme: {
		list: operations['theme.list'].endpoint,
		get: operations['theme.get'].endpoint,
		update: operations['theme.update'].endpoint,
		setDefault: operations['theme.setDefault'].endpoint,
	},
	webhooksIncomingExternalPurchaseEndpoint: {
		list: operations['webhooksIncomingExternalPurchaseEndpoint.list'].endpoint,
		get: operations['webhooksIncomingExternalPurchaseEndpoint.get'].endpoint,
		update:
			operations['webhooksIncomingExternalPurchaseEndpoint.update'].endpoint,
		remove:
			operations['webhooksIncomingExternalPurchaseEndpoint.remove'].endpoint,
	},
	webhooksIncomingExternalPurchaseProductMapping: {
		list: operations['webhooksIncomingExternalPurchaseProductMapping.list']
			.endpoint,
		create:
			operations['webhooksIncomingExternalPurchaseProductMapping.create']
				.endpoint,
		get: operations['webhooksIncomingExternalPurchaseProductMapping.get']
			.endpoint,
		update:
			operations['webhooksIncomingExternalPurchaseProductMapping.update']
				.endpoint,
		remove:
			operations['webhooksIncomingExternalPurchaseProductMapping.remove']
				.endpoint,
	},
	webhooksOutgoingEndpoint: {
		list: operations['webhooksOutgoingEndpoint.list'].endpoint,
		create: operations['webhooksOutgoingEndpoint.create'].endpoint,
		get: operations['webhooksOutgoingEndpoint.get'].endpoint,
		update: operations['webhooksOutgoingEndpoint.update'].endpoint,
		remove: operations['webhooksOutgoingEndpoint.remove'].endpoint,
	},
	webhooksOutgoingEvent: {
		list: operations['webhooksOutgoingEvent.list'].endpoint,
		get: operations['webhooksOutgoingEvent.get'].endpoint,
	},
	webhooksOutgoingEventType: {
		list: operations['webhooksOutgoingEventType.list'].endpoint,
	},
	surveyWorkflow: {
		list: operations['surveyWorkflow.list'].endpoint,
		get: operations['surveyWorkflow.get'].endpoint,
	},
	surveyWorkflowRun: {
		listSurveyWorkflowsRuns:
			operations['surveyWorkflowRun.listSurveyWorkflowsRuns'].endpoint,
		getSurveyWorkflowsRuns:
			operations['surveyWorkflowRun.getSurveyWorkflowsRuns'].endpoint,
	},
	workflow: {
		list: operations['workflow.list'].endpoint,
		create: operations['workflow.create'].endpoint,
		get: operations['workflow.get'].endpoint,
		update: operations['workflow.update'].endpoint,
		delete: operations['workflow.delete'].endpoint,
		getWorkflowStructure: operations['workflow.getWorkflowStructure'].endpoint,
		enable: operations['workflow.enable'].endpoint,
		disable: operations['workflow.disable'].endpoint,
	},
	workflowsTrigger: {
		listWorkflowTriggers:
			operations['workflowsTrigger.listWorkflowTriggers'].endpoint,
		createWorkflowTrigger:
			operations['workflowsTrigger.createWorkflowTrigger'].endpoint,
		getWorkflowTrigger:
			operations['workflowsTrigger.getWorkflowTrigger'].endpoint,
		updateWorkflowTrigger:
			operations['workflowsTrigger.updateWorkflowTrigger'].endpoint,
		deleteWorkflowTrigger:
			operations['workflowsTrigger.deleteWorkflowTrigger'].endpoint,
	},
	workflowsStep: {
		listWorkflowSteps: operations['workflowsStep.listWorkflowSteps'].endpoint,
		createWorkflowStep: operations['workflowsStep.createWorkflowStep'].endpoint,
		getWorkflowStep: operations['workflowsStep.getWorkflowStep'].endpoint,
		updateWorkflowStep: operations['workflowsStep.updateWorkflowStep'].endpoint,
		deleteWorkflowStep: operations['workflowsStep.deleteWorkflowStep'].endpoint,
		getWorkflowStepStats:
			operations['workflowsStep.getWorkflowStepStats'].endpoint,
	},
	workflowsRun: {
		listWorkflowRuns: operations['workflowsRun.listWorkflowRuns'].endpoint,
		createWorkflowRun: operations['workflowsRun.createWorkflowRun'].endpoint,
		getWorkflowRun: operations['workflowsRun.getWorkflowRun'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'shippingAddress.list': {
		input: operations['shippingAddress.list'].input,
		output: operations['shippingAddress.list'].output,
	},
	'shippingAddress.create': {
		input: operations['shippingAddress.create'].input,
		output: operations['shippingAddress.create'].output,
	},
	'shippingAddress.get': {
		input: operations['shippingAddress.get'].input,
		output: operations['shippingAddress.get'].output,
	},
	'shippingAddress.update': {
		input: operations['shippingAddress.update'].input,
		output: operations['shippingAddress.update'].output,
	},
	'shippingAddress.remove': {
		input: operations['shippingAddress.remove'].input,
		output: operations['shippingAddress.remove'].output,
	},
	'contactsBillingAddress.get': {
		input: operations['contactsBillingAddress.get'].input,
		output: operations['contactsBillingAddress.get'].output,
	},
	'contactsBillingAddress.create': {
		input: operations['contactsBillingAddress.create'].input,
		output: operations['contactsBillingAddress.create'].output,
	},
	'contactsBillingAddress.update': {
		input: operations['contactsBillingAddress.update'].input,
		output: operations['contactsBillingAddress.update'].output,
	},
	'urlRedirect.list': {
		input: operations['urlRedirect.list'].input,
		output: operations['urlRedirect.list'].output,
	},
	'urlRedirect.create': {
		input: operations['urlRedirect.create'].input,
		output: operations['urlRedirect.create'].output,
	},
	'urlRedirect.get': {
		input: operations['urlRedirect.get'].input,
		output: operations['urlRedirect.get'].output,
	},
	'urlRedirect.update': {
		input: operations['urlRedirect.update'].input,
		output: operations['urlRedirect.update'].output,
	},
	'urlRedirect.remove': {
		input: operations['urlRedirect.remove'].input,
		output: operations['urlRedirect.remove'].output,
	},
	'urlRedirect.getUrlRedirectAvailability': {
		input: operations['urlRedirect.getUrlRedirectAvailability'].input,
		output: operations['urlRedirect.getUrlRedirectAvailability'].output,
	},
	'urlRedirect.getUrlRedirectStats': {
		input: operations['urlRedirect.getUrlRedirectStats'].input,
		output: operations['urlRedirect.getUrlRedirectStats'].output,
	},
	'team.list': {
		input: operations['team.list'].input,
		output: operations['team.list'].output,
	},
	'team.fetch': {
		input: operations['team.fetch'].input,
		output: operations['team.fetch'].output,
	},
	'team.update': {
		input: operations['team.update'].input,
		output: operations['team.update'].output,
	},
	'user.list': {
		input: operations['user.list'].input,
		output: operations['user.list'].output,
	},
	'user.fetch': {
		input: operations['user.fetch'].input,
		output: operations['user.fetch'].output,
	},
	'user.fetchMy': {
		input: operations['user.fetchMy'].input,
		output: operations['user.fetchMy'].output,
	},
	'workspace.list': {
		input: operations['workspace.list'].input,
		output: operations['workspace.list'].output,
	},
	'workspace.get': {
		input: operations['workspace.get'].input,
		output: operations['workspace.get'].output,
	},
	'workspace.update': {
		input: operations['workspace.update'].input,
		output: operations['workspace.update'].output,
	},
	'site.get': {
		input: operations['site.get'].input,
		output: operations['site.get'].output,
	},
	'site.update': {
		input: operations['site.update'].input,
		output: operations['site.update'].output,
	},
	'addressesCountry.listAddressesCountries': {
		input: operations['addressesCountry.listAddressesCountries'].input,
		output: operations['addressesCountry.listAddressesCountries'].output,
	},
	'addressesCountry.getAddressesCountries': {
		input: operations['addressesCountry.getAddressesCountries'].input,
		output: operations['addressesCountry.getAddressesCountries'].output,
	},
	'addressesRegion.listAddressesCountriesRegions': {
		input: operations['addressesRegion.listAddressesCountriesRegions'].input,
		output: operations['addressesRegion.listAddressesCountriesRegions'].output,
	},
	'appointmentsScheduledEvent.list': {
		input: operations['appointmentsScheduledEvent.list'].input,
		output: operations['appointmentsScheduledEvent.list'].output,
	},
	'blog.list': {
		input: operations['blog.list'].input,
		output: operations['blog.list'].output,
	},
	'blog.get': {
		input: operations['blog.get'].input,
		output: operations['blog.get'].output,
	},
	'blog.update': {
		input: operations['blog.update'].input,
		output: operations['blog.update'].output,
	},
	'blogsPost.list': {
		input: operations['blogsPost.list'].input,
		output: operations['blogsPost.list'].output,
	},
	'blogsPost.createBlogPost': {
		input: operations['blogsPost.createBlogPost'].input,
		output: operations['blogsPost.createBlogPost'].output,
	},
	'blogsPost.getBlogPost': {
		input: operations['blogsPost.getBlogPost'].input,
		output: operations['blogsPost.getBlogPost'].output,
	},
	'blogsPost.updateBlogPost': {
		input: operations['blogsPost.updateBlogPost'].input,
		output: operations['blogsPost.updateBlogPost'].output,
	},
	'blogsPost.deleteBlogPost': {
		input: operations['blogsPost.deleteBlogPost'].input,
		output: operations['blogsPost.deleteBlogPost'].output,
	},
	'blogsTag.list': {
		input: operations['blogsTag.list'].input,
		output: operations['blogsTag.list'].output,
	},
	'blogsTag.createBlogTag': {
		input: operations['blogsTag.createBlogTag'].input,
		output: operations['blogsTag.createBlogTag'].output,
	},
	'blogsTag.getBlogTag': {
		input: operations['blogsTag.getBlogTag'].input,
		output: operations['blogsTag.getBlogTag'].output,
	},
	'blogsCategory.listBlogsCategories': {
		input: operations['blogsCategory.listBlogsCategories'].input,
		output: operations['blogsCategory.listBlogsCategories'].output,
	},
	'blogsCategory.getBlogCategory': {
		input: operations['blogsCategory.getBlogCategory'].input,
		output: operations['blogsCategory.getBlogCategory'].output,
	},
	'blogsAuthor.list': {
		input: operations['blogsAuthor.list'].input,
		output: operations['blogsAuthor.list'].output,
	},
	'blogsAuthor.getBlogAuthor': {
		input: operations['blogsAuthor.getBlogAuthor'].input,
		output: operations['blogsAuthor.getBlogAuthor'].output,
	},
	'contact.list': {
		input: operations['contact.list'].input,
		output: operations['contact.list'].output,
	},
	'contact.create': {
		input: operations['contact.create'].input,
		output: operations['contact.create'].output,
	},
	'contact.get': {
		input: operations['contact.get'].input,
		output: operations['contact.get'].output,
	},
	'contact.update': {
		input: operations['contact.update'].input,
		output: operations['contact.update'].output,
	},
	'contact.remove': {
		input: operations['contact.remove'].input,
		output: operations['contact.remove'].output,
	},
	'contact.gdprDestroy': {
		input: operations['contact.gdprDestroy'].input,
		output: operations['contact.gdprDestroy'].output,
	},
	'contact.upsert': {
		input: operations['contact.upsert'].input,
		output: operations['contact.upsert'].output,
	},
	'workspace.getWorkspaceStats': {
		input: operations['workspace.getWorkspaceStats'].input,
		output: operations['workspace.getWorkspaceStats'].output,
	},
	'workspacesAttributeValue.list': {
		input: operations['workspacesAttributeValue.list'].input,
		output: operations['workspacesAttributeValue.list'].output,
	},
	'workspacesAttributeValue.get': {
		input: operations['workspacesAttributeValue.get'].input,
		output: operations['workspacesAttributeValue.get'].output,
	},
	'workspacesAttributeValue.update': {
		input: operations['workspacesAttributeValue.update'].input,
		output: operations['workspacesAttributeValue.update'].output,
	},
	'contactsFilter.generateContactFilter': {
		input: operations['contactsFilter.generateContactFilter'].input,
		output: operations['contactsFilter.generateContactFilter'].output,
	},
	'contactsFilter.getContactFilter': {
		input: operations['contactsFilter.getContactFilter'].input,
		output: operations['contactsFilter.getContactFilter'].output,
	},
	'contactsAppliedTag.list': {
		input: operations['contactsAppliedTag.list'].input,
		output: operations['contactsAppliedTag.list'].output,
	},
	'contactsAppliedTag.create': {
		input: operations['contactsAppliedTag.create'].input,
		output: operations['contactsAppliedTag.create'].output,
	},
	'contactsEvent.list': {
		input: operations['contactsEvent.list'].input,
		output: operations['contactsEvent.list'].output,
	},
	'contactsEvent.get': {
		input: operations['contactsEvent.get'].input,
		output: operations['contactsEvent.get'].output,
	},
	'contactsEventsNote.list': {
		input: operations['contactsEventsNote.list'].input,
		output: operations['contactsEventsNote.list'].output,
	},
	'contactsEventsNote.create': {
		input: operations['contactsEventsNote.create'].input,
		output: operations['contactsEventsNote.create'].output,
	},
	'contactsEventsNote.get': {
		input: operations['contactsEventsNote.get'].input,
		output: operations['contactsEventsNote.get'].output,
	},
	'contactsEventsNote.update': {
		input: operations['contactsEventsNote.update'].input,
		output: operations['contactsEventsNote.update'].output,
	},
	'contactsEventsNote.remove': {
		input: operations['contactsEventsNote.remove'].input,
		output: operations['contactsEventsNote.remove'].output,
	},
	'contactsUnsubscribedTopic.list': {
		input: operations['contactsUnsubscribedTopic.list'].input,
		output: operations['contactsUnsubscribedTopic.list'].output,
	},
	'contactsUnsubscribedTopic.create': {
		input: operations['contactsUnsubscribedTopic.create'].input,
		output: operations['contactsUnsubscribedTopic.create'].output,
	},
	'contactsUnsubscribedTopic.listWorkspace': {
		input: operations['contactsUnsubscribedTopic.listWorkspace'].input,
		output: operations['contactsUnsubscribedTopic.listWorkspace'].output,
	},
	'contactsUnsubscribedTopic.get': {
		input: operations['contactsUnsubscribedTopic.get'].input,
		output: operations['contactsUnsubscribedTopic.get'].output,
	},
	'contactsUnsubscribedTopic.remove': {
		input: operations['contactsUnsubscribedTopic.remove'].input,
		output: operations['contactsUnsubscribedTopic.remove'].output,
	},
	'contactsSubscriptionChange.list': {
		input: operations['contactsSubscriptionChange.list'].input,
		output: operations['contactsSubscriptionChange.list'].output,
	},
	'contactsSubscriptionChange.get': {
		input: operations['contactsSubscriptionChange.get'].input,
		output: operations['contactsSubscriptionChange.get'].output,
	},
	'contactsAppliedTag.get': {
		input: operations['contactsAppliedTag.get'].input,
		output: operations['contactsAppliedTag.get'].output,
	},
	'contactsAppliedTag.remove': {
		input: operations['contactsAppliedTag.remove'].input,
		output: operations['contactsAppliedTag.remove'].output,
	},
	'contactsTag.list': {
		input: operations['contactsTag.list'].input,
		output: operations['contactsTag.list'].output,
	},
	'contactsTag.create': {
		input: operations['contactsTag.create'].input,
		output: operations['contactsTag.create'].output,
	},
	'contactsTag.get': {
		input: operations['contactsTag.get'].input,
		output: operations['contactsTag.get'].output,
	},
	'contactsTag.update': {
		input: operations['contactsTag.update'].input,
		output: operations['contactsTag.update'].output,
	},
	'contactsTag.remove': {
		input: operations['contactsTag.remove'].input,
		output: operations['contactsTag.remove'].output,
	},
	'contactsTagAction.list': {
		input: operations['contactsTagAction.list'].input,
		output: operations['contactsTagAction.list'].output,
	},
	'contactsTagAction.create': {
		input: operations['contactsTagAction.create'].input,
		output: operations['contactsTagAction.create'].output,
	},
	'contactsTagAction.get': {
		input: operations['contactsTagAction.get'].input,
		output: operations['contactsTagAction.get'].output,
	},
	'contactsTagAction.remove': {
		input: operations['contactsTagAction.remove'].input,
		output: operations['contactsTagAction.remove'].output,
	},
	'contactsEnrollAction.list': {
		input: operations['contactsEnrollAction.list'].input,
		output: operations['contactsEnrollAction.list'].output,
	},
	'contactsEnrollAction.create': {
		input: operations['contactsEnrollAction.create'].input,
		output: operations['contactsEnrollAction.create'].output,
	},
	'contactsEnrollAction.get': {
		input: operations['contactsEnrollAction.get'].input,
		output: operations['contactsEnrollAction.get'].output,
	},
	'contactsEnrollAction.remove': {
		input: operations['contactsEnrollAction.remove'].input,
		output: operations['contactsEnrollAction.remove'].output,
	},
	'contactsRunWorkflowAction.list': {
		input: operations['contactsRunWorkflowAction.list'].input,
		output: operations['contactsRunWorkflowAction.list'].output,
	},
	'contactsRunWorkflowAction.create': {
		input: operations['contactsRunWorkflowAction.create'].input,
		output: operations['contactsRunWorkflowAction.create'].output,
	},
	'contactsRunWorkflowAction.get': {
		input: operations['contactsRunWorkflowAction.get'].input,
		output: operations['contactsRunWorkflowAction.get'].output,
	},
	'contactsRunWorkflowAction.remove': {
		input: operations['contactsRunWorkflowAction.remove'].input,
		output: operations['contactsRunWorkflowAction.remove'].output,
	},
	'contactsUnsubscribeAction.list': {
		input: operations['contactsUnsubscribeAction.list'].input,
		output: operations['contactsUnsubscribeAction.list'].output,
	},
	'contactsUnsubscribeAction.create': {
		input: operations['contactsUnsubscribeAction.create'].input,
		output: operations['contactsUnsubscribeAction.create'].output,
	},
	'contactsUnsubscribeAction.get': {
		input: operations['contactsUnsubscribeAction.get'].input,
		output: operations['contactsUnsubscribeAction.get'].output,
	},
	'contactsUnsubscribeAction.remove': {
		input: operations['contactsUnsubscribeAction.remove'].input,
		output: operations['contactsUnsubscribeAction.remove'].output,
	},
	'contactsExportAction.list': {
		input: operations['contactsExportAction.list'].input,
		output: operations['contactsExportAction.list'].output,
	},
	'contactsExportAction.create': {
		input: operations['contactsExportAction.create'].input,
		output: operations['contactsExportAction.create'].output,
	},
	'contactsExportAction.get': {
		input: operations['contactsExportAction.get'].input,
		output: operations['contactsExportAction.get'].output,
	},
	'contactsExportAction.remove': {
		input: operations['contactsExportAction.remove'].input,
		output: operations['contactsExportAction.remove'].output,
	},
	'community.listCommunities': {
		input: operations['community.listCommunities'].input,
		output: operations['community.listCommunities'].output,
	},
	'community.createCommunities': {
		input: operations['community.createCommunities'].input,
		output: operations['community.createCommunities'].output,
	},
	'community.getCommunities': {
		input: operations['community.getCommunities'].input,
		output: operations['community.getCommunities'].output,
	},
	'community.updateCommunities': {
		input: operations['community.updateCommunities'].input,
		output: operations['community.updateCommunities'].output,
	},
	'communitiesSpaceGroup.list': {
		input: operations['communitiesSpaceGroup.list'].input,
		output: operations['communitiesSpaceGroup.list'].output,
	},
	'communitiesSpaceGroup.create': {
		input: operations['communitiesSpaceGroup.create'].input,
		output: operations['communitiesSpaceGroup.create'].output,
	},
	'communitiesSpaceGroup.get': {
		input: operations['communitiesSpaceGroup.get'].input,
		output: operations['communitiesSpaceGroup.get'].output,
	},
	'communitiesSpaceGroup.update': {
		input: operations['communitiesSpaceGroup.update'].input,
		output: operations['communitiesSpaceGroup.update'].output,
	},
	'communitiesSpaceGroup.remove': {
		input: operations['communitiesSpaceGroup.remove'].input,
		output: operations['communitiesSpaceGroup.remove'].output,
	},
	'communitiesSpace.list': {
		input: operations['communitiesSpace.list'].input,
		output: operations['communitiesSpace.list'].output,
	},
	'communitiesSpace.create': {
		input: operations['communitiesSpace.create'].input,
		output: operations['communitiesSpace.create'].output,
	},
	'communitiesSpace.get': {
		input: operations['communitiesSpace.get'].input,
		output: operations['communitiesSpace.get'].output,
	},
	'communitiesSpace.update': {
		input: operations['communitiesSpace.update'].input,
		output: operations['communitiesSpace.update'].output,
	},
	'communitiesSpace.remove': {
		input: operations['communitiesSpace.remove'].input,
		output: operations['communitiesSpace.remove'].output,
	},
	'communitiesSpacesPost.list': {
		input: operations['communitiesSpacesPost.list'].input,
		output: operations['communitiesSpacesPost.list'].output,
	},
	'communitiesSpacesPost.create': {
		input: operations['communitiesSpacesPost.create'].input,
		output: operations['communitiesSpacesPost.create'].output,
	},
	'communitiesSpacesPost.get': {
		input: operations['communitiesSpacesPost.get'].input,
		output: operations['communitiesSpacesPost.get'].output,
	},
	'communitiesSpacesPost.update': {
		input: operations['communitiesSpacesPost.update'].input,
		output: operations['communitiesSpacesPost.update'].output,
	},
	'communitiesSpacesPost.remove': {
		input: operations['communitiesSpacesPost.remove'].input,
		output: operations['communitiesSpacesPost.remove'].output,
	},
	'communitiesSpacesPost.approve': {
		input: operations['communitiesSpacesPost.approve'].input,
		output: operations['communitiesSpacesPost.approve'].output,
	},
	'communitiesSpacesPost.decline': {
		input: operations['communitiesSpacesPost.decline'].input,
		output: operations['communitiesSpacesPost.decline'].output,
	},
	'communitiesSpacesPost.dismissReports': {
		input: operations['communitiesSpacesPost.dismissReports'].input,
		output: operations['communitiesSpacesPost.dismissReports'].output,
	},
	'communitiesSpacesPost.pin': {
		input: operations['communitiesSpacesPost.pin'].input,
		output: operations['communitiesSpacesPost.pin'].output,
	},
	'communitiesSpacesPost.unpin': {
		input: operations['communitiesSpacesPost.unpin'].input,
		output: operations['communitiesSpacesPost.unpin'].output,
	},
	'communitiesSpacesPostComment.listCommunitiesSpacesPostsComments': {
		input:
			operations[
				'communitiesSpacesPostComment.listCommunitiesSpacesPostsComments'
			].input,
		output:
			operations[
				'communitiesSpacesPostComment.listCommunitiesSpacesPostsComments'
			].output,
	},
	'communitiesSpacesPostComment.createCommunitiesSpacesPostsComments': {
		input:
			operations[
				'communitiesSpacesPostComment.createCommunitiesSpacesPostsComments'
			].input,
		output:
			operations[
				'communitiesSpacesPostComment.createCommunitiesSpacesPostsComments'
			].output,
	},
	'communitiesSpacesPostComment.approveCommunitiesSpacesPostsComment': {
		input:
			operations[
				'communitiesSpacesPostComment.approveCommunitiesSpacesPostsComment'
			].input,
		output:
			operations[
				'communitiesSpacesPostComment.approveCommunitiesSpacesPostsComment'
			].output,
	},
	'communitiesSpacesPostComment.declineCommunitiesSpacesPostsComment': {
		input:
			operations[
				'communitiesSpacesPostComment.declineCommunitiesSpacesPostsComment'
			].input,
		output:
			operations[
				'communitiesSpacesPostComment.declineCommunitiesSpacesPostsComment'
			].output,
	},
	'communitiesSpacesPostComment.dismissReportsCommunitiesSpacesPostsComment': {
		input:
			operations[
				'communitiesSpacesPostComment.dismissReportsCommunitiesSpacesPostsComment'
			].input,
		output:
			operations[
				'communitiesSpacesPostComment.dismissReportsCommunitiesSpacesPostsComment'
			].output,
	},
	'communitiesSpacesPostComment.getCommunitiesSpacesPostsComments': {
		input:
			operations[
				'communitiesSpacesPostComment.getCommunitiesSpacesPostsComments'
			].input,
		output:
			operations[
				'communitiesSpacesPostComment.getCommunitiesSpacesPostsComments'
			].output,
	},
	'communitiesSpacesPostComment.updateCommunitiesSpacesPostsComments': {
		input:
			operations[
				'communitiesSpacesPostComment.updateCommunitiesSpacesPostsComments'
			].input,
		output:
			operations[
				'communitiesSpacesPostComment.updateCommunitiesSpacesPostsComments'
			].output,
	},
	'communitiesSpacesPostComment.removeCommunitiesSpacesPostsComments': {
		input:
			operations[
				'communitiesSpacesPostComment.removeCommunitiesSpacesPostsComments'
			].input,
		output:
			operations[
				'communitiesSpacesPostComment.removeCommunitiesSpacesPostsComments'
			].output,
	},
	'communitiesSpacesPostLike.listCommunitiesSpacesPostsLikes': {
		input:
			operations['communitiesSpacesPostLike.listCommunitiesSpacesPostsLikes']
				.input,
		output:
			operations['communitiesSpacesPostLike.listCommunitiesSpacesPostsLikes']
				.output,
	},
	'communitiesSpacesPostLike.createCommunitiesSpacesPostsLikes': {
		input:
			operations['communitiesSpacesPostLike.createCommunitiesSpacesPostsLikes']
				.input,
		output:
			operations['communitiesSpacesPostLike.createCommunitiesSpacesPostsLikes']
				.output,
	},
	'communitiesSpacesPostLike.removeCommunitiesSpacesPostsLikes': {
		input:
			operations['communitiesSpacesPostLike.removeCommunitiesSpacesPostsLikes']
				.input,
		output:
			operations['communitiesSpacesPostLike.removeCommunitiesSpacesPostsLikes']
				.output,
	},
	'communitiesSpacesPostCommentLike.listCommunitiesSpacesPostsCommentsLikes': {
		input:
			operations[
				'communitiesSpacesPostCommentLike.listCommunitiesSpacesPostsCommentsLikes'
			].input,
		output:
			operations[
				'communitiesSpacesPostCommentLike.listCommunitiesSpacesPostsCommentsLikes'
			].output,
	},
	'communitiesSpacesPostCommentLike.createCommunitiesSpacesPostsCommentsLikes':
		{
			input:
				operations[
					'communitiesSpacesPostCommentLike.createCommunitiesSpacesPostsCommentsLikes'
				].input,
			output:
				operations[
					'communitiesSpacesPostCommentLike.createCommunitiesSpacesPostsCommentsLikes'
				].output,
		},
	'communitiesSpacesPostCommentLike.removeCommunitiesSpacesPostsCommentsLikes':
		{
			input:
				operations[
					'communitiesSpacesPostCommentLike.removeCommunitiesSpacesPostsCommentsLikes'
				].input,
			output:
				operations[
					'communitiesSpacesPostCommentLike.removeCommunitiesSpacesPostsCommentsLikes'
				].output,
		},
	'communitiesSpacesPostVideoEmbed.listCommunitiesSpacesPostsVideoEmbeds': {
		input:
			operations[
				'communitiesSpacesPostVideoEmbed.listCommunitiesSpacesPostsVideoEmbeds'
			].input,
		output:
			operations[
				'communitiesSpacesPostVideoEmbed.listCommunitiesSpacesPostsVideoEmbeds'
			].output,
	},
	'communitiesSpacesPostVideoEmbed.createCommunitiesSpacesPostsVideoEmbeds': {
		input:
			operations[
				'communitiesSpacesPostVideoEmbed.createCommunitiesSpacesPostsVideoEmbeds'
			].input,
		output:
			operations[
				'communitiesSpacesPostVideoEmbed.createCommunitiesSpacesPostsVideoEmbeds'
			].output,
	},
	'communitiesSpacesPostVideoEmbed.getCommunitiesSpacesPostsVideoEmbeds': {
		input:
			operations[
				'communitiesSpacesPostVideoEmbed.getCommunitiesSpacesPostsVideoEmbeds'
			].input,
		output:
			operations[
				'communitiesSpacesPostVideoEmbed.getCommunitiesSpacesPostsVideoEmbeds'
			].output,
	},
	'communitiesSpacesPostVideoEmbed.removeCommunitiesSpacesPostsVideoEmbeds': {
		input:
			operations[
				'communitiesSpacesPostVideoEmbed.removeCommunitiesSpacesPostsVideoEmbeds'
			].input,
		output:
			operations[
				'communitiesSpacesPostVideoEmbed.removeCommunitiesSpacesPostsVideoEmbeds'
			].output,
	},
	'communitiesMembership.list': {
		input: operations['communitiesMembership.list'].input,
		output: operations['communitiesMembership.list'].output,
	},
	'communitiesMembership.create': {
		input: operations['communitiesMembership.create'].input,
		output: operations['communitiesMembership.create'].output,
	},
	'communitiesMembership.get': {
		input: operations['communitiesMembership.get'].input,
		output: operations['communitiesMembership.get'].output,
	},
	'communitiesMembership.update': {
		input: operations['communitiesMembership.update'].input,
		output: operations['communitiesMembership.update'].output,
	},
	'communitiesMembership.remove': {
		input: operations['communitiesMembership.remove'].input,
		output: operations['communitiesMembership.remove'].output,
	},
	'communitiesBan.list': {
		input: operations['communitiesBan.list'].input,
		output: operations['communitiesBan.list'].output,
	},
	'communitiesBan.create': {
		input: operations['communitiesBan.create'].input,
		output: operations['communitiesBan.create'].output,
	},
	'communitiesBan.get': {
		input: operations['communitiesBan.get'].input,
		output: operations['communitiesBan.get'].output,
	},
	'communitiesBan.remove': {
		input: operations['communitiesBan.remove'].input,
		output: operations['communitiesBan.remove'].output,
	},
	'communitiesMembershipsBanAction.create': {
		input: operations['communitiesMembershipsBanAction.create'].input,
		output: operations['communitiesMembershipsBanAction.create'].output,
	},
	'communitiesMembershipsBanAction.get': {
		input: operations['communitiesMembershipsBanAction.get'].input,
		output: operations['communitiesMembershipsBanAction.get'].output,
	},
	'communitiesMembershipsAddToGroupAction.create': {
		input: operations['communitiesMembershipsAddToGroupAction.create'].input,
		output: operations['communitiesMembershipsAddToGroupAction.create'].output,
	},
	'communitiesMembershipsAddToGroupAction.get': {
		input: operations['communitiesMembershipsAddToGroupAction.get'].input,
		output: operations['communitiesMembershipsAddToGroupAction.get'].output,
	},
	'communitiesMembershipsRemoveFromGroupAction.create': {
		input:
			operations['communitiesMembershipsRemoveFromGroupAction.create'].input,
		output:
			operations['communitiesMembershipsRemoveFromGroupAction.create'].output,
	},
	'communitiesMembershipsRemoveFromGroupAction.get': {
		input: operations['communitiesMembershipsRemoveFromGroupAction.get'].input,
		output:
			operations['communitiesMembershipsRemoveFromGroupAction.get'].output,
	},
	'communitiesMembershipsExportAction.list': {
		input: operations['communitiesMembershipsExportAction.list'].input,
		output: operations['communitiesMembershipsExportAction.list'].output,
	},
	'communitiesMembershipsExportAction.create': {
		input: operations['communitiesMembershipsExportAction.create'].input,
		output: operations['communitiesMembershipsExportAction.create'].output,
	},
	'communitiesMembershipsExportAction.get': {
		input: operations['communitiesMembershipsExportAction.get'].input,
		output: operations['communitiesMembershipsExportAction.get'].output,
	},
	'communitiesBansUnbanAction.create': {
		input: operations['communitiesBansUnbanAction.create'].input,
		output: operations['communitiesBansUnbanAction.create'].output,
	},
	'communitiesBansUnbanAction.get': {
		input: operations['communitiesBansUnbanAction.get'].input,
		output: operations['communitiesBansUnbanAction.get'].output,
	},
	'communitiesBansExportAction.list': {
		input: operations['communitiesBansExportAction.list'].input,
		output: operations['communitiesBansExportAction.list'].output,
	},
	'communitiesBansExportAction.create': {
		input: operations['communitiesBansExportAction.create'].input,
		output: operations['communitiesBansExportAction.create'].output,
	},
	'communitiesBansExportAction.get': {
		input: operations['communitiesBansExportAction.get'].input,
		output: operations['communitiesBansExportAction.get'].output,
	},
	'course.list': {
		input: operations['course.list'].input,
		output: operations['course.list'].output,
	},
	'course.create': {
		input: operations['course.create'].input,
		output: operations['course.create'].output,
	},
	'course.get': {
		input: operations['course.get'].input,
		output: operations['course.get'].output,
	},
	'course.update': {
		input: operations['course.update'].input,
		output: operations['course.update'].output,
	},
	'course.publish': {
		input: operations['course.publish'].input,
		output: operations['course.publish'].output,
	},
	'coursesEnrollment.list': {
		input: operations['coursesEnrollment.list'].input,
		output: operations['coursesEnrollment.list'].output,
	},
	'coursesEnrollment.create': {
		input: operations['coursesEnrollment.create'].input,
		output: operations['coursesEnrollment.create'].output,
	},
	'coursesEnrollment.get': {
		input: operations['coursesEnrollment.get'].input,
		output: operations['coursesEnrollment.get'].output,
	},
	'coursesEnrollment.update': {
		input: operations['coursesEnrollment.update'].input,
		output: operations['coursesEnrollment.update'].output,
	},
	'coursesSection.list': {
		input: operations['coursesSection.list'].input,
		output: operations['coursesSection.list'].output,
	},
	'coursesSection.create': {
		input: operations['coursesSection.create'].input,
		output: operations['coursesSection.create'].output,
	},
	'coursesSection.get': {
		input: operations['coursesSection.get'].input,
		output: operations['coursesSection.get'].output,
	},
	'coursesSection.update': {
		input: operations['coursesSection.update'].input,
		output: operations['coursesSection.update'].output,
	},
	'coursesSection.publish': {
		input: operations['coursesSection.publish'].input,
		output: operations['coursesSection.publish'].output,
	},
	'coursesLesson.list': {
		input: operations['coursesLesson.list'].input,
		output: operations['coursesLesson.list'].output,
	},
	'coursesLesson.create': {
		input: operations['coursesLesson.create'].input,
		output: operations['coursesLesson.create'].output,
	},
	'coursesLesson.get': {
		input: operations['coursesLesson.get'].input,
		output: operations['coursesLesson.get'].output,
	},
	'coursesLesson.update': {
		input: operations['coursesLesson.update'].input,
		output: operations['coursesLesson.update'].output,
	},
	'coursesLessonCompletion.list': {
		input: operations['coursesLessonCompletion.list'].input,
		output: operations['coursesLessonCompletion.list'].output,
	},
	'coursesLessonCompletion.create': {
		input: operations['coursesLessonCompletion.create'].input,
		output: operations['coursesLessonCompletion.create'].output,
	},
	'coursesLesson.publish': {
		input: operations['coursesLesson.publish'].input,
		output: operations['coursesLesson.publish'].output,
	},
	'coursesLessonCompletion.get': {
		input: operations['coursesLessonCompletion.get'].input,
		output: operations['coursesLessonCompletion.get'].output,
	},
	'coursesLessonCompletion.remove': {
		input: operations['coursesLessonCompletion.remove'].input,
		output: operations['coursesLessonCompletion.remove'].output,
	},
	'coursesSectionsPublishAction.list': {
		input: operations['coursesSectionsPublishAction.list'].input,
		output: operations['coursesSectionsPublishAction.list'].output,
	},
	'coursesSectionsPublishAction.create': {
		input: operations['coursesSectionsPublishAction.create'].input,
		output: operations['coursesSectionsPublishAction.create'].output,
	},
	'coursesSectionsPublishAction.get': {
		input: operations['coursesSectionsPublishAction.get'].input,
		output: operations['coursesSectionsPublishAction.get'].output,
	},
	'coursesSectionsPublishAction.remove': {
		input: operations['coursesSectionsPublishAction.remove'].input,
		output: operations['coursesSectionsPublishAction.remove'].output,
	},
	'discount.list': {
		input: operations['discount.list'].input,
		output: operations['discount.list'].output,
	},
	'discount.create': {
		input: operations['discount.create'].input,
		output: operations['discount.create'].output,
	},
	'discount.get': {
		input: operations['discount.get'].input,
		output: operations['discount.get'].output,
	},
	'discount.update': {
		input: operations['discount.update'].input,
		output: operations['discount.update'].output,
	},
	'discount.remove': {
		input: operations['discount.remove'].input,
		output: operations['discount.remove'].output,
	},
	'domain.list': {
		input: operations['domain.list'].input,
		output: operations['domain.list'].output,
	},
	'domain.get': {
		input: operations['domain.get'].input,
		output: operations['domain.get'].output,
	},
	'download.list': {
		input: operations['download.list'].input,
		output: operations['download.list'].output,
	},
	'download.create': {
		input: operations['download.create'].input,
		output: operations['download.create'].output,
	},
	'download.get': {
		input: operations['download.get'].input,
		output: operations['download.get'].output,
	},
	'emailsAddress.list': {
		input: operations['emailsAddress.list'].input,
		output: operations['emailsAddress.list'].output,
	},
	'emailsAddress.create': {
		input: operations['emailsAddress.create'].input,
		output: operations['emailsAddress.create'].output,
	},
	'emailsAddress.get': {
		input: operations['emailsAddress.get'].input,
		output: operations['emailsAddress.get'].output,
	},
	'emailsAddress.update': {
		input: operations['emailsAddress.update'].input,
		output: operations['emailsAddress.update'].output,
	},
	'emailsAddress.remove': {
		input: operations['emailsAddress.remove'].input,
		output: operations['emailsAddress.remove'].output,
	},
	'emailsBroadcast.list': {
		input: operations['emailsBroadcast.list'].input,
		output: operations['emailsBroadcast.list'].output,
	},
	'emailsBroadcast.create': {
		input: operations['emailsBroadcast.create'].input,
		output: operations['emailsBroadcast.create'].output,
	},
	'emailsBroadcast.get': {
		input: operations['emailsBroadcast.get'].input,
		output: operations['emailsBroadcast.get'].output,
	},
	'emailsBroadcast.update': {
		input: operations['emailsBroadcast.update'].input,
		output: operations['emailsBroadcast.update'].output,
	},
	'emailsBroadcast.remove': {
		input: operations['emailsBroadcast.remove'].input,
		output: operations['emailsBroadcast.remove'].output,
	},
	'emailsBroadcast.resendUnopened': {
		input: operations['emailsBroadcast.resendUnopened'].input,
		output: operations['emailsBroadcast.resendUnopened'].output,
	},
	'emailsBroadcast.sendTest': {
		input: operations['emailsBroadcast.sendTest'].input,
		output: operations['emailsBroadcast.sendTest'].output,
	},
	'emailsBroadcastsSendAction.list': {
		input: operations['emailsBroadcastsSendAction.list'].input,
		output: operations['emailsBroadcastsSendAction.list'].output,
	},
	'emailsBroadcastsSendAction.create': {
		input: operations['emailsBroadcastsSendAction.create'].input,
		output: operations['emailsBroadcastsSendAction.create'].output,
	},
	'emailsBroadcast.getEmailsBroadcastStats': {
		input: operations['emailsBroadcast.getEmailsBroadcastStats'].input,
		output: operations['emailsBroadcast.getEmailsBroadcastStats'].output,
	},
	'emailsBroadcast.getEmailsBroadcastSentContent': {
		input: operations['emailsBroadcast.getEmailsBroadcastSentContent'].input,
		output: operations['emailsBroadcast.getEmailsBroadcastSentContent'].output,
	},
	'emailsBroadcastsSendAction.get': {
		input: operations['emailsBroadcastsSendAction.get'].input,
		output: operations['emailsBroadcastsSendAction.get'].output,
	},
	'emailsBroadcastsSendAction.remove': {
		input: operations['emailsBroadcastsSendAction.remove'].input,
		output: operations['emailsBroadcastsSendAction.remove'].output,
	},
	'emailsDomain.list': {
		input: operations['emailsDomain.list'].input,
		output: operations['emailsDomain.list'].output,
	},
	'emailsDomain.create': {
		input: operations['emailsDomain.create'].input,
		output: operations['emailsDomain.create'].output,
	},
	'emailsDomain.get': {
		input: operations['emailsDomain.get'].input,
		output: operations['emailsDomain.get'].output,
	},
	'emailsDomain.verify': {
		input: operations['emailsDomain.verify'].input,
		output: operations['emailsDomain.verify'].output,
	},
	'emailsSettings.get': {
		input: operations['emailsSettings.get'].input,
		output: operations['emailsSettings.get'].output,
	},
	'emailsSettings.update': {
		input: operations['emailsSettings.update'].input,
		output: operations['emailsSettings.update'].output,
	},
	'emailsTemplate.list': {
		input: operations['emailsTemplate.list'].input,
		output: operations['emailsTemplate.list'].output,
	},
	'emailsTemplate.create': {
		input: operations['emailsTemplate.create'].input,
		output: operations['emailsTemplate.create'].output,
	},
	'emailsTemplate.get': {
		input: operations['emailsTemplate.get'].input,
		output: operations['emailsTemplate.get'].output,
	},
	'emailsTemplate.update': {
		input: operations['emailsTemplate.update'].input,
		output: operations['emailsTemplate.update'].output,
	},
	'emailsTemplate.delete': {
		input: operations['emailsTemplate.delete'].input,
		output: operations['emailsTemplate.delete'].output,
	},
	'emailsTopic.list': {
		input: operations['emailsTopic.list'].input,
		output: operations['emailsTopic.list'].output,
	},
	'emailsTopic.create': {
		input: operations['emailsTopic.create'].input,
		output: operations['emailsTopic.create'].output,
	},
	'emailsTopic.get': {
		input: operations['emailsTopic.get'].input,
		output: operations['emailsTopic.get'].output,
	},
	'emailsTopic.update': {
		input: operations['emailsTopic.update'].input,
		output: operations['emailsTopic.update'].output,
	},
	'emailsTopic.archive': {
		input: operations['emailsTopic.archive'].input,
		output: operations['emailsTopic.archive'].output,
	},
	'form.list': {
		input: operations['form.list'].input,
		output: operations['form.list'].output,
	},
	'form.create': {
		input: operations['form.create'].input,
		output: operations['form.create'].output,
	},
	'form.get': {
		input: operations['form.get'].input,
		output: operations['form.get'].output,
	},
	'form.update': {
		input: operations['form.update'].input,
		output: operations['form.update'].output,
	},
	'form.remove': {
		input: operations['form.remove'].input,
		output: operations['form.remove'].output,
	},
	'formsFieldSet.list': {
		input: operations['formsFieldSet.list'].input,
		output: operations['formsFieldSet.list'].output,
	},
	'formsFieldSet.create': {
		input: operations['formsFieldSet.create'].input,
		output: operations['formsFieldSet.create'].output,
	},
	'formsFieldSet.get': {
		input: operations['formsFieldSet.get'].input,
		output: operations['formsFieldSet.get'].output,
	},
	'formsFieldSet.update': {
		input: operations['formsFieldSet.update'].input,
		output: operations['formsFieldSet.update'].output,
	},
	'formsFieldSet.remove': {
		input: operations['formsFieldSet.remove'].input,
		output: operations['formsFieldSet.remove'].output,
	},
	'formsField.list': {
		input: operations['formsField.list'].input,
		output: operations['formsField.list'].output,
	},
	'formsField.create': {
		input: operations['formsField.create'].input,
		output: operations['formsField.create'].output,
	},
	'formsField.get': {
		input: operations['formsField.get'].input,
		output: operations['formsField.get'].output,
	},
	'formsField.update': {
		input: operations['formsField.update'].input,
		output: operations['formsField.update'].output,
	},
	'formsField.remove': {
		input: operations['formsField.remove'].input,
		output: operations['formsField.remove'].output,
	},
	'formsField.reorder': {
		input: operations['formsField.reorder'].input,
		output: operations['formsField.reorder'].output,
	},
	'formsFieldsOption.list': {
		input: operations['formsFieldsOption.list'].input,
		output: operations['formsFieldsOption.list'].output,
	},
	'formsFieldsOption.create': {
		input: operations['formsFieldsOption.create'].input,
		output: operations['formsFieldsOption.create'].output,
	},
	'formsFieldsOption.get': {
		input: operations['formsFieldsOption.get'].input,
		output: operations['formsFieldsOption.get'].output,
	},
	'formsFieldsOption.update': {
		input: operations['formsFieldsOption.update'].input,
		output: operations['formsFieldsOption.update'].output,
	},
	'formsFieldsOption.remove': {
		input: operations['formsFieldsOption.remove'].input,
		output: operations['formsFieldsOption.remove'].output,
	},
	'formsSubmission.list': {
		input: operations['formsSubmission.list'].input,
		output: operations['formsSubmission.list'].output,
	},
	'formsSubmission.create': {
		input: operations['formsSubmission.create'].input,
		output: operations['formsSubmission.create'].output,
	},
	'formsSubmission.get': {
		input: operations['formsSubmission.get'].input,
		output: operations['formsSubmission.get'].output,
	},
	'formsSubmission.update': {
		input: operations['formsSubmission.update'].input,
		output: operations['formsSubmission.update'].output,
	},
	'formsSubmission.remove': {
		input: operations['formsSubmission.remove'].input,
		output: operations['formsSubmission.remove'].output,
	},
	'formsSubmissionsAnswer.list': {
		input: operations['formsSubmissionsAnswer.list'].input,
		output: operations['formsSubmissionsAnswer.list'].output,
	},
	'formsSubmissionsAnswer.create': {
		input: operations['formsSubmissionsAnswer.create'].input,
		output: operations['formsSubmissionsAnswer.create'].output,
	},
	'formsSubmissionsAnswer.get': {
		input: operations['formsSubmissionsAnswer.get'].input,
		output: operations['formsSubmissionsAnswer.get'].output,
	},
	'formsSubmissionsAnswer.update': {
		input: operations['formsSubmissionsAnswer.update'].input,
		output: operations['formsSubmissionsAnswer.update'].output,
	},
	'formsSubmissionsAnswer.remove': {
		input: operations['formsSubmissionsAnswer.remove'].input,
		output: operations['formsSubmissionsAnswer.remove'].output,
	},
	'formSubmission.list': {
		input: operations['formSubmission.list'].input,
		output: operations['formSubmission.list'].output,
	},
	'formSubmission.get': {
		input: operations['formSubmission.get'].input,
		output: operations['formSubmission.get'].output,
	},
	'fulfillment.list': {
		input: operations['fulfillment.list'].input,
		output: operations['fulfillment.list'].output,
	},
	'fulfillment.create': {
		input: operations['fulfillment.create'].input,
		output: operations['fulfillment.create'].output,
	},
	'fulfillment.get': {
		input: operations['fulfillment.get'].input,
		output: operations['fulfillment.get'].output,
	},
	'fulfillment.update': {
		input: operations['fulfillment.update'].input,
		output: operations['fulfillment.update'].output,
	},
	'fulfillment.remove': {
		input: operations['fulfillment.remove'].input,
		output: operations['fulfillment.remove'].output,
	},
	'fulfillment.cancel': {
		input: operations['fulfillment.cancel'].input,
		output: operations['fulfillment.cancel'].output,
	},
	'fulfillmentsLocation.list': {
		input: operations['fulfillmentsLocation.list'].input,
		output: operations['fulfillmentsLocation.list'].output,
	},
	'fulfillmentsLocation.create': {
		input: operations['fulfillmentsLocation.create'].input,
		output: operations['fulfillmentsLocation.create'].output,
	},
	'fulfillmentsLocation.get': {
		input: operations['fulfillmentsLocation.get'].input,
		output: operations['fulfillmentsLocation.get'].output,
	},
	'fulfillmentsLocation.update': {
		input: operations['fulfillmentsLocation.update'].input,
		output: operations['fulfillmentsLocation.update'].output,
	},
	'fulfillmentsLocation.remove': {
		input: operations['fulfillmentsLocation.remove'].input,
		output: operations['fulfillmentsLocation.remove'].output,
	},
	'funnel.list': {
		input: operations['funnel.list'].input,
		output: operations['funnel.list'].output,
	},
	'funnel.create': {
		input: operations['funnel.create'].input,
		output: operations['funnel.create'].output,
	},
	'funnel.get': {
		input: operations['funnel.get'].input,
		output: operations['funnel.get'].output,
	},
	'funnel.update': {
		input: operations['funnel.update'].input,
		output: operations['funnel.update'].output,
	},
	'funnel.destroy': {
		input: operations['funnel.destroy'].input,
		output: operations['funnel.destroy'].output,
	},
	'funnel.archive': {
		input: operations['funnel.archive'].input,
		output: operations['funnel.archive'].output,
	},
	'funnel.unarchive': {
		input: operations['funnel.unarchive'].input,
		output: operations['funnel.unarchive'].output,
	},
	'funnelsCloneAction.list': {
		input: operations['funnelsCloneAction.list'].input,
		output: operations['funnelsCloneAction.list'].output,
	},
	'funnelsCloneAction.create': {
		input: operations['funnelsCloneAction.create'].input,
		output: operations['funnelsCloneAction.create'].output,
	},
	'funnelsCloneAction.get': {
		input: operations['funnelsCloneAction.get'].input,
		output: operations['funnelsCloneAction.get'].output,
	},
	'funnel.getFunnelStructure': {
		input: operations['funnel.getFunnelStructure'].input,
		output: operations['funnel.getFunnelStructure'].output,
	},
	'funnel.getFunnelStats': {
		input: operations['funnel.getFunnelStats'].input,
		output: operations['funnel.getFunnelStats'].output,
	},
	'funnelsSplitTestStep.listFunnelSplitTestSteps': {
		input: operations['funnelsSplitTestStep.listFunnelSplitTestSteps'].input,
		output: operations['funnelsSplitTestStep.listFunnelSplitTestSteps'].output,
	},
	'funnelsSplitTestStep.createFunnelSplitTestStep': {
		input: operations['funnelsSplitTestStep.createFunnelSplitTestStep'].input,
		output: operations['funnelsSplitTestStep.createFunnelSplitTestStep'].output,
	},
	'funnelsSplitTestStep.getFunnelSplitTestStep': {
		input: operations['funnelsSplitTestStep.getFunnelSplitTestStep'].input,
		output: operations['funnelsSplitTestStep.getFunnelSplitTestStep'].output,
	},
	'funnelsSplitTestStep.updateFunnelSplitTestStep': {
		input: operations['funnelsSplitTestStep.updateFunnelSplitTestStep'].input,
		output: operations['funnelsSplitTestStep.updateFunnelSplitTestStep'].output,
	},
	'funnelsSplitTestStep.destroyFunnelSplitTestStep': {
		input: operations['funnelsSplitTestStep.destroyFunnelSplitTestStep'].input,
		output:
			operations['funnelsSplitTestStep.destroyFunnelSplitTestStep'].output,
	},
	'funnelsConditionalSplitStep.listFunnelConditionalSplitSteps': {
		input:
			operations['funnelsConditionalSplitStep.listFunnelConditionalSplitSteps']
				.input,
		output:
			operations['funnelsConditionalSplitStep.listFunnelConditionalSplitSteps']
				.output,
	},
	'funnelsConditionalSplitStep.createFunnelConditionalSplitStep': {
		input:
			operations['funnelsConditionalSplitStep.createFunnelConditionalSplitStep']
				.input,
		output:
			operations['funnelsConditionalSplitStep.createFunnelConditionalSplitStep']
				.output,
	},
	'funnelsConditionalSplitStep.getFunnelConditionalSplitStep': {
		input:
			operations['funnelsConditionalSplitStep.getFunnelConditionalSplitStep']
				.input,
		output:
			operations['funnelsConditionalSplitStep.getFunnelConditionalSplitStep']
				.output,
	},
	'funnelsConditionalSplitStep.updateFunnelConditionalSplitStep': {
		input:
			operations['funnelsConditionalSplitStep.updateFunnelConditionalSplitStep']
				.input,
		output:
			operations['funnelsConditionalSplitStep.updateFunnelConditionalSplitStep']
				.output,
	},
	'funnelsConditionalSplitStep.destroyFunnelConditionalSplitStep': {
		input:
			operations[
				'funnelsConditionalSplitStep.destroyFunnelConditionalSplitStep'
			].input,
		output:
			operations[
				'funnelsConditionalSplitStep.destroyFunnelConditionalSplitStep'
			].output,
	},
	'funnelsTag.list': {
		input: operations['funnelsTag.list'].input,
		output: operations['funnelsTag.list'].output,
	},
	'funnelsTag.create': {
		input: operations['funnelsTag.create'].input,
		output: operations['funnelsTag.create'].output,
	},
	'funnelsTag.get': {
		input: operations['funnelsTag.get'].input,
		output: operations['funnelsTag.get'].output,
	},
	'funnelsTag.update': {
		input: operations['funnelsTag.update'].input,
		output: operations['funnelsTag.update'].output,
	},
	'funnelsTag.remove': {
		input: operations['funnelsTag.remove'].input,
		output: operations['funnelsTag.remove'].output,
	},
	'video.list': {
		input: operations['video.list'].input,
		output: operations['video.list'].output,
	},
	'video.create': {
		input: operations['video.create'].input,
		output: operations['video.create'].output,
	},
	'video.get': {
		input: operations['video.get'].input,
		output: operations['video.get'].output,
	},
	'video.update': {
		input: operations['video.update'].input,
		output: operations['video.update'].output,
	},
	'video.remove': {
		input: operations['video.remove'].input,
		output: operations['video.remove'].output,
	},
	'image.list': {
		input: operations['image.list'].input,
		output: operations['image.list'].output,
	},
	'image.create': {
		input: operations['image.create'].input,
		output: operations['image.create'].output,
	},
	'image.get': {
		input: operations['image.get'].input,
		output: operations['image.get'].output,
	},
	'image.update': {
		input: operations['image.update'].input,
		output: operations['image.update'].output,
	},
	'image.remove': {
		input: operations['image.remove'].input,
		output: operations['image.remove'].output,
	},
	'ordersAppliedTag.list': {
		input: operations['ordersAppliedTag.list'].input,
		output: operations['ordersAppliedTag.list'].output,
	},
	'ordersAppliedTag.create': {
		input: operations['ordersAppliedTag.create'].input,
		output: operations['ordersAppliedTag.create'].output,
	},
	'ordersAppliedTag.get': {
		input: operations['ordersAppliedTag.get'].input,
		output: operations['ordersAppliedTag.get'].output,
	},
	'ordersAppliedTag.remove': {
		input: operations['ordersAppliedTag.remove'].input,
		output: operations['ordersAppliedTag.remove'].output,
	},
	'order.list': {
		input: operations['order.list'].input,
		output: operations['order.list'].output,
	},
	'order.create': {
		input: operations['order.create'].input,
		output: operations['order.create'].output,
	},
	'order.get': {
		input: operations['order.get'].input,
		output: operations['order.get'].output,
	},
	'order.update': {
		input: operations['order.update'].input,
		output: operations['order.update'].output,
	},
	'order.cancel': {
		input: operations['order.cancel'].input,
		output: operations['order.cancel'].output,
	},
	'ordersInvoicesRestock.listRestocks': {
		input: operations['ordersInvoicesRestock.listRestocks'].input,
		output: operations['ordersInvoicesRestock.listRestocks'].output,
	},
	'ordersInvoicesRestock.getRestock': {
		input: operations['ordersInvoicesRestock.getRestock'].input,
		output: operations['ordersInvoicesRestock.getRestock'].output,
	},
	'ordersInvoice.list': {
		input: operations['ordersInvoice.list'].input,
		output: operations['ordersInvoice.list'].output,
	},
	'ordersInvoice.create': {
		input: operations['ordersInvoice.create'].input,
		output: operations['ordersInvoice.create'].output,
	},
	'ordersInvoice.get': {
		input: operations['ordersInvoice.get'].input,
		output: operations['ordersInvoice.get'].output,
	},
	'ordersInvoice.update': {
		input: operations['ordersInvoice.update'].input,
		output: operations['ordersInvoice.update'].output,
	},
	'ordersInvoice.abandon': {
		input: operations['ordersInvoice.abandon'].input,
		output: operations['ordersInvoice.abandon'].output,
	},
	'ordersInvoice.listWorkspace': {
		input: operations['ordersInvoice.listWorkspace'].input,
		output: operations['ordersInvoice.listWorkspace'].output,
	},
	'ordersTransaction.list': {
		input: operations['ordersTransaction.list'].input,
		output: operations['ordersTransaction.list'].output,
	},
	'ordersTransaction.get': {
		input: operations['ordersTransaction.get'].input,
		output: operations['ordersTransaction.get'].output,
	},
	'ordersTransaction.refund': {
		input: operations['ordersTransaction.refund'].input,
		output: operations['ordersTransaction.refund'].output,
	},
	'ordersLineItemsChange.preview': {
		input: operations['ordersLineItemsChange.preview'].input,
		output: operations['ordersLineItemsChange.preview'].output,
	},
	'ordersLineItemsChange.perform': {
		input: operations['ordersLineItemsChange.perform'].input,
		output: operations['ordersLineItemsChange.perform'].output,
	},
	'ordersTag.list': {
		input: operations['ordersTag.list'].input,
		output: operations['ordersTag.list'].output,
	},
	'ordersTag.create': {
		input: operations['ordersTag.create'].input,
		output: operations['ordersTag.create'].output,
	},
	'ordersTag.get': {
		input: operations['ordersTag.get'].input,
		output: operations['ordersTag.get'].output,
	},
	'ordersTag.update': {
		input: operations['ordersTag.update'].input,
		output: operations['ordersTag.update'].output,
	},
	'ordersTag.remove': {
		input: operations['ordersTag.remove'].input,
		output: operations['ordersTag.remove'].output,
	},
	'page.list': {
		input: operations['page.list'].input,
		output: operations['page.list'].output,
	},
	'page.create': {
		input: operations['page.create'].input,
		output: operations['page.create'].output,
	},
	'page.createExternal': {
		input: operations['page.createExternal'].input,
		output: operations['page.createExternal'].output,
	},
	'page.createCustomHtml': {
		input: operations['page.createCustomHtml'].input,
		output: operations['page.createCustomHtml'].output,
	},
	'page.get': {
		input: operations['page.get'].input,
		output: operations['page.get'].output,
	},
	'page.update': {
		input: operations['page.update'].input,
		output: operations['page.update'].output,
	},
	'page.delete': {
		input: operations['page.delete'].input,
		output: operations['page.delete'].output,
	},
	'page.getPageCustomHtml': {
		input: operations['page.getPageCustomHtml'].input,
		output: operations['page.getPageCustomHtml'].output,
	},
	'page.removeProductsFrom': {
		input: operations['page.removeProductsFrom'].input,
		output: operations['page.removeProductsFrom'].output,
	},
	'page.getPageStats': {
		input: operations['page.getPageStats'].input,
		output: operations['page.getPageStats'].output,
	},
	'page.listPageElements': {
		input: operations['page.listPageElements'].input,
		output: operations['page.listPageElements'].output,
	},
	'page.updatePageElements': {
		input: operations['page.updatePageElements'].input,
		output: operations['page.updatePageElements'].output,
	},
	'page.updatePageElement': {
		input: operations['page.updatePageElement'].input,
		output: operations['page.updatePageElement'].output,
	},
	'product.list': {
		input: operations['product.list'].input,
		output: operations['product.list'].output,
	},
	'product.create': {
		input: operations['product.create'].input,
		output: operations['product.create'].output,
	},
	'product.get': {
		input: operations['product.get'].input,
		output: operations['product.get'].output,
	},
	'product.update': {
		input: operations['product.update'].input,
		output: operations['product.update'].output,
	},
	'product.archive': {
		input: operations['product.archive'].input,
		output: operations['product.archive'].output,
	},
	'product.unarchive': {
		input: operations['product.unarchive'].input,
		output: operations['product.unarchive'].output,
	},
	'productsCollection.list': {
		input: operations['productsCollection.list'].input,
		output: operations['productsCollection.list'].output,
	},
	'productsCollection.create': {
		input: operations['productsCollection.create'].input,
		output: operations['productsCollection.create'].output,
	},
	'productsCollection.get': {
		input: operations['productsCollection.get'].input,
		output: operations['productsCollection.get'].output,
	},
	'productsCollection.update': {
		input: operations['productsCollection.update'].input,
		output: operations['productsCollection.update'].output,
	},
	'productsPrice.list': {
		input: operations['productsPrice.list'].input,
		output: operations['productsPrice.list'].output,
	},
	'productsPrice.get': {
		input: operations['productsPrice.get'].input,
		output: operations['productsPrice.get'].output,
	},
	'productsPrice.update': {
		input: operations['productsPrice.update'].input,
		output: operations['productsPrice.update'].output,
	},
	'productsVariant.list': {
		input: operations['productsVariant.list'].input,
		output: operations['productsVariant.list'].output,
	},
	'productsVariant.create': {
		input: operations['productsVariant.create'].input,
		output: operations['productsVariant.create'].output,
	},
	'productsPricesChangeOption.list': {
		input: operations['productsPricesChangeOption.list'].input,
		output: operations['productsPricesChangeOption.list'].output,
	},
	'productsVariant.get': {
		input: operations['productsVariant.get'].input,
		output: operations['productsVariant.get'].output,
	},
	'productsVariant.update': {
		input: operations['productsVariant.update'].input,
		output: operations['productsVariant.update'].output,
	},
	'productsPrice.create': {
		input: operations['productsPrice.create'].input,
		output: operations['productsPrice.create'].output,
	},
	'productsTag.list': {
		input: operations['productsTag.list'].input,
		output: operations['productsTag.list'].output,
	},
	'productsTag.create': {
		input: operations['productsTag.create'].input,
		output: operations['productsTag.create'].output,
	},
	'productsTag.get': {
		input: operations['productsTag.get'].input,
		output: operations['productsTag.get'].output,
	},
	'productsTag.update': {
		input: operations['productsTag.update'].input,
		output: operations['productsTag.update'].output,
	},
	'productsTag.remove': {
		input: operations['productsTag.remove'].input,
		output: operations['productsTag.remove'].output,
	},
	'segment.list': {
		input: operations['segment.list'].input,
		output: operations['segment.list'].output,
	},
	'segment.create': {
		input: operations['segment.create'].input,
		output: operations['segment.create'].output,
	},
	'segment.get': {
		input: operations['segment.get'].input,
		output: operations['segment.get'].output,
	},
	'segment.update': {
		input: operations['segment.update'].input,
		output: operations['segment.update'].output,
	},
	'segment.remove': {
		input: operations['segment.remove'].input,
		output: operations['segment.remove'].output,
	},
	'refineFilter.listWorkspace': {
		input: operations['refineFilter.listWorkspace'].input,
		output: operations['refineFilter.listWorkspace'].output,
	},
	'refineFilter.createWorkspace': {
		input: operations['refineFilter.createWorkspace'].input,
		output: operations['refineFilter.createWorkspace'].output,
	},
	'refineFilter.get': {
		input: operations['refineFilter.get'].input,
		output: operations['refineFilter.get'].output,
	},
	'refineFilter.update': {
		input: operations['refineFilter.update'].input,
		output: operations['refineFilter.update'].output,
	},
	'refineFilter.destroy': {
		input: operations['refineFilter.destroy'].input,
		output: operations['refineFilter.destroy'].output,
	},
	'salesPipeline.list': {
		input: operations['salesPipeline.list'].input,
		output: operations['salesPipeline.list'].output,
	},
	'salesPipeline.create': {
		input: operations['salesPipeline.create'].input,
		output: operations['salesPipeline.create'].output,
	},
	'salesPipeline.get': {
		input: operations['salesPipeline.get'].input,
		output: operations['salesPipeline.get'].output,
	},
	'salesPipeline.update': {
		input: operations['salesPipeline.update'].input,
		output: operations['salesPipeline.update'].output,
	},
	'salesPipeline.remove': {
		input: operations['salesPipeline.remove'].input,
		output: operations['salesPipeline.remove'].output,
	},
	'salesPipelinesStage.list': {
		input: operations['salesPipelinesStage.list'].input,
		output: operations['salesPipelinesStage.list'].output,
	},
	'salesPipelinesStage.create': {
		input: operations['salesPipelinesStage.create'].input,
		output: operations['salesPipelinesStage.create'].output,
	},
	'salesPipelinesStage.get': {
		input: operations['salesPipelinesStage.get'].input,
		output: operations['salesPipelinesStage.get'].output,
	},
	'salesPipelinesStage.update': {
		input: operations['salesPipelinesStage.update'].input,
		output: operations['salesPipelinesStage.update'].output,
	},
	'salesPipelinesStage.remove': {
		input: operations['salesPipelinesStage.remove'].input,
		output: operations['salesPipelinesStage.remove'].output,
	},
	'salesOpportunity.listSalesOpportunities': {
		input: operations['salesOpportunity.listSalesOpportunities'].input,
		output: operations['salesOpportunity.listSalesOpportunities'].output,
	},
	'salesOpportunity.createSalesOpportunities': {
		input: operations['salesOpportunity.createSalesOpportunities'].input,
		output: operations['salesOpportunity.createSalesOpportunities'].output,
	},
	'salesOpportunity.getSalesOpportunities': {
		input: operations['salesOpportunity.getSalesOpportunities'].input,
		output: operations['salesOpportunity.getSalesOpportunities'].output,
	},
	'salesOpportunity.updateSalesOpportunities': {
		input: operations['salesOpportunity.updateSalesOpportunities'].input,
		output: operations['salesOpportunity.updateSalesOpportunities'].output,
	},
	'salesOpportunity.removeSalesOpportunities': {
		input: operations['salesOpportunity.removeSalesOpportunities'].input,
		output: operations['salesOpportunity.removeSalesOpportunities'].output,
	},
	'salesOpportunitiesNote.list': {
		input: operations['salesOpportunitiesNote.list'].input,
		output: operations['salesOpportunitiesNote.list'].output,
	},
	'salesOpportunitiesNote.create': {
		input: operations['salesOpportunitiesNote.create'].input,
		output: operations['salesOpportunitiesNote.create'].output,
	},
	'salesOpportunitiesNote.get': {
		input: operations['salesOpportunitiesNote.get'].input,
		output: operations['salesOpportunitiesNote.get'].output,
	},
	'salesOpportunitiesNote.update': {
		input: operations['salesOpportunitiesNote.update'].input,
		output: operations['salesOpportunitiesNote.update'].output,
	},
	'salesOpportunitiesNote.remove': {
		input: operations['salesOpportunitiesNote.remove'].input,
		output: operations['salesOpportunitiesNote.remove'].output,
	},
	'shippingLocationGroup.list': {
		input: operations['shippingLocationGroup.list'].input,
		output: operations['shippingLocationGroup.list'].output,
	},
	'shippingLocationGroup.get': {
		input: operations['shippingLocationGroup.get'].input,
		output: operations['shippingLocationGroup.get'].output,
	},
	'shippingPackage.list': {
		input: operations['shippingPackage.list'].input,
		output: operations['shippingPackage.list'].output,
	},
	'shippingPackage.create': {
		input: operations['shippingPackage.create'].input,
		output: operations['shippingPackage.create'].output,
	},
	'shippingPackage.get': {
		input: operations['shippingPackage.get'].input,
		output: operations['shippingPackage.get'].output,
	},
	'shippingPackage.update': {
		input: operations['shippingPackage.update'].input,
		output: operations['shippingPackage.update'].output,
	},
	'shippingPackage.remove': {
		input: operations['shippingPackage.remove'].input,
		output: operations['shippingPackage.remove'].output,
	},
	'shippingProfile.list': {
		input: operations['shippingProfile.list'].input,
		output: operations['shippingProfile.list'].output,
	},
	'shippingProfile.create': {
		input: operations['shippingProfile.create'].input,
		output: operations['shippingProfile.create'].output,
	},
	'shippingProfile.get': {
		input: operations['shippingProfile.get'].input,
		output: operations['shippingProfile.get'].output,
	},
	'shippingProfile.update': {
		input: operations['shippingProfile.update'].input,
		output: operations['shippingProfile.update'].output,
	},
	'shippingProfile.remove': {
		input: operations['shippingProfile.remove'].input,
		output: operations['shippingProfile.remove'].output,
	},
	'shippingRate.list': {
		input: operations['shippingRate.list'].input,
		output: operations['shippingRate.list'].output,
	},
	'shippingRate.create': {
		input: operations['shippingRate.create'].input,
		output: operations['shippingRate.create'].output,
	},
	'shippingRate.get': {
		input: operations['shippingRate.get'].input,
		output: operations['shippingRate.get'].output,
	},
	'shippingRate.update': {
		input: operations['shippingRate.update'].input,
		output: operations['shippingRate.update'].output,
	},
	'shippingRate.remove': {
		input: operations['shippingRate.remove'].input,
		output: operations['shippingRate.remove'].output,
	},
	'shippingZone.list': {
		input: operations['shippingZone.list'].input,
		output: operations['shippingZone.list'].output,
	},
	'shippingZone.create': {
		input: operations['shippingZone.create'].input,
		output: operations['shippingZone.create'].output,
	},
	'shippingZone.get': {
		input: operations['shippingZone.get'].input,
		output: operations['shippingZone.get'].output,
	},
	'shippingZone.update': {
		input: operations['shippingZone.update'].input,
		output: operations['shippingZone.update'].output,
	},
	'shippingZone.remove': {
		input: operations['shippingZone.remove'].input,
		output: operations['shippingZone.remove'].output,
	},
	'shippingRatesName.list': {
		input: operations['shippingRatesName.list'].input,
		output: operations['shippingRatesName.list'].output,
	},
	'shippingRatesName.create': {
		input: operations['shippingRatesName.create'].input,
		output: operations['shippingRatesName.create'].output,
	},
	'shippingRatesName.get': {
		input: operations['shippingRatesName.get'].input,
		output: operations['shippingRatesName.get'].output,
	},
	'shippingRatesName.update': {
		input: operations['shippingRatesName.update'].input,
		output: operations['shippingRatesName.update'].output,
	},
	'shippingRatesName.remove': {
		input: operations['shippingRatesName.remove'].input,
		output: operations['shippingRatesName.remove'].output,
	},
	'store.list': {
		input: operations['store.list'].input,
		output: operations['store.list'].output,
	},
	'store.create': {
		input: operations['store.create'].input,
		output: operations['store.create'].output,
	},
	'store.get': {
		input: operations['store.get'].input,
		output: operations['store.get'].output,
	},
	'store.update': {
		input: operations['store.update'].input,
		output: operations['store.update'].output,
	},
	'store.remove': {
		input: operations['store.remove'].input,
		output: operations['store.remove'].output,
	},
	'style.list': {
		input: operations['style.list'].input,
		output: operations['style.list'].output,
	},
	'theme.list': {
		input: operations['theme.list'].input,
		output: operations['theme.list'].output,
	},
	'theme.get': {
		input: operations['theme.get'].input,
		output: operations['theme.get'].output,
	},
	'theme.update': {
		input: operations['theme.update'].input,
		output: operations['theme.update'].output,
	},
	'theme.setDefault': {
		input: operations['theme.setDefault'].input,
		output: operations['theme.setDefault'].output,
	},
	'webhooksIncomingExternalPurchaseEndpoint.list': {
		input: operations['webhooksIncomingExternalPurchaseEndpoint.list'].input,
		output: operations['webhooksIncomingExternalPurchaseEndpoint.list'].output,
	},
	'webhooksIncomingExternalPurchaseEndpoint.get': {
		input: operations['webhooksIncomingExternalPurchaseEndpoint.get'].input,
		output: operations['webhooksIncomingExternalPurchaseEndpoint.get'].output,
	},
	'webhooksIncomingExternalPurchaseEndpoint.update': {
		input: operations['webhooksIncomingExternalPurchaseEndpoint.update'].input,
		output:
			operations['webhooksIncomingExternalPurchaseEndpoint.update'].output,
	},
	'webhooksIncomingExternalPurchaseEndpoint.remove': {
		input: operations['webhooksIncomingExternalPurchaseEndpoint.remove'].input,
		output:
			operations['webhooksIncomingExternalPurchaseEndpoint.remove'].output,
	},
	'webhooksIncomingExternalPurchaseProductMapping.list': {
		input:
			operations['webhooksIncomingExternalPurchaseProductMapping.list'].input,
		output:
			operations['webhooksIncomingExternalPurchaseProductMapping.list'].output,
	},
	'webhooksIncomingExternalPurchaseProductMapping.create': {
		input:
			operations['webhooksIncomingExternalPurchaseProductMapping.create'].input,
		output:
			operations['webhooksIncomingExternalPurchaseProductMapping.create']
				.output,
	},
	'webhooksIncomingExternalPurchaseProductMapping.get': {
		input:
			operations['webhooksIncomingExternalPurchaseProductMapping.get'].input,
		output:
			operations['webhooksIncomingExternalPurchaseProductMapping.get'].output,
	},
	'webhooksIncomingExternalPurchaseProductMapping.update': {
		input:
			operations['webhooksIncomingExternalPurchaseProductMapping.update'].input,
		output:
			operations['webhooksIncomingExternalPurchaseProductMapping.update']
				.output,
	},
	'webhooksIncomingExternalPurchaseProductMapping.remove': {
		input:
			operations['webhooksIncomingExternalPurchaseProductMapping.remove'].input,
		output:
			operations['webhooksIncomingExternalPurchaseProductMapping.remove']
				.output,
	},
	'webhooksOutgoingEndpoint.list': {
		input: operations['webhooksOutgoingEndpoint.list'].input,
		output: operations['webhooksOutgoingEndpoint.list'].output,
	},
	'webhooksOutgoingEndpoint.create': {
		input: operations['webhooksOutgoingEndpoint.create'].input,
		output: operations['webhooksOutgoingEndpoint.create'].output,
	},
	'webhooksOutgoingEndpoint.get': {
		input: operations['webhooksOutgoingEndpoint.get'].input,
		output: operations['webhooksOutgoingEndpoint.get'].output,
	},
	'webhooksOutgoingEndpoint.update': {
		input: operations['webhooksOutgoingEndpoint.update'].input,
		output: operations['webhooksOutgoingEndpoint.update'].output,
	},
	'webhooksOutgoingEndpoint.remove': {
		input: operations['webhooksOutgoingEndpoint.remove'].input,
		output: operations['webhooksOutgoingEndpoint.remove'].output,
	},
	'webhooksOutgoingEvent.list': {
		input: operations['webhooksOutgoingEvent.list'].input,
		output: operations['webhooksOutgoingEvent.list'].output,
	},
	'webhooksOutgoingEventType.list': {
		input: operations['webhooksOutgoingEventType.list'].input,
		output: operations['webhooksOutgoingEventType.list'].output,
	},
	'webhooksOutgoingEvent.get': {
		input: operations['webhooksOutgoingEvent.get'].input,
		output: operations['webhooksOutgoingEvent.get'].output,
	},
	'surveyWorkflow.list': {
		input: operations['surveyWorkflow.list'].input,
		output: operations['surveyWorkflow.list'].output,
	},
	'surveyWorkflow.get': {
		input: operations['surveyWorkflow.get'].input,
		output: operations['surveyWorkflow.get'].output,
	},
	'surveyWorkflowRun.listSurveyWorkflowsRuns': {
		input: operations['surveyWorkflowRun.listSurveyWorkflowsRuns'].input,
		output: operations['surveyWorkflowRun.listSurveyWorkflowsRuns'].output,
	},
	'surveyWorkflowRun.getSurveyWorkflowsRuns': {
		input: operations['surveyWorkflowRun.getSurveyWorkflowsRuns'].input,
		output: operations['surveyWorkflowRun.getSurveyWorkflowsRuns'].output,
	},
	'workflow.list': {
		input: operations['workflow.list'].input,
		output: operations['workflow.list'].output,
	},
	'workflow.create': {
		input: operations['workflow.create'].input,
		output: operations['workflow.create'].output,
	},
	'workflow.get': {
		input: operations['workflow.get'].input,
		output: operations['workflow.get'].output,
	},
	'workflow.update': {
		input: operations['workflow.update'].input,
		output: operations['workflow.update'].output,
	},
	'workflow.delete': {
		input: operations['workflow.delete'].input,
		output: operations['workflow.delete'].output,
	},
	'workflow.getWorkflowStructure': {
		input: operations['workflow.getWorkflowStructure'].input,
		output: operations['workflow.getWorkflowStructure'].output,
	},
	'workflow.enable': {
		input: operations['workflow.enable'].input,
		output: operations['workflow.enable'].output,
	},
	'workflow.disable': {
		input: operations['workflow.disable'].input,
		output: operations['workflow.disable'].output,
	},
	'workflowsTrigger.listWorkflowTriggers': {
		input: operations['workflowsTrigger.listWorkflowTriggers'].input,
		output: operations['workflowsTrigger.listWorkflowTriggers'].output,
	},
	'workflowsTrigger.createWorkflowTrigger': {
		input: operations['workflowsTrigger.createWorkflowTrigger'].input,
		output: operations['workflowsTrigger.createWorkflowTrigger'].output,
	},
	'workflowsTrigger.getWorkflowTrigger': {
		input: operations['workflowsTrigger.getWorkflowTrigger'].input,
		output: operations['workflowsTrigger.getWorkflowTrigger'].output,
	},
	'workflowsTrigger.updateWorkflowTrigger': {
		input: operations['workflowsTrigger.updateWorkflowTrigger'].input,
		output: operations['workflowsTrigger.updateWorkflowTrigger'].output,
	},
	'workflowsTrigger.deleteWorkflowTrigger': {
		input: operations['workflowsTrigger.deleteWorkflowTrigger'].input,
		output: operations['workflowsTrigger.deleteWorkflowTrigger'].output,
	},
	'workflowsStep.listWorkflowSteps': {
		input: operations['workflowsStep.listWorkflowSteps'].input,
		output: operations['workflowsStep.listWorkflowSteps'].output,
	},
	'workflowsStep.createWorkflowStep': {
		input: operations['workflowsStep.createWorkflowStep'].input,
		output: operations['workflowsStep.createWorkflowStep'].output,
	},
	'workflowsStep.getWorkflowStep': {
		input: operations['workflowsStep.getWorkflowStep'].input,
		output: operations['workflowsStep.getWorkflowStep'].output,
	},
	'workflowsStep.updateWorkflowStep': {
		input: operations['workflowsStep.updateWorkflowStep'].input,
		output: operations['workflowsStep.updateWorkflowStep'].output,
	},
	'workflowsStep.deleteWorkflowStep': {
		input: operations['workflowsStep.deleteWorkflowStep'].input,
		output: operations['workflowsStep.deleteWorkflowStep'].output,
	},
	'workflowsStep.getWorkflowStepStats': {
		input: operations['workflowsStep.getWorkflowStepStats'].input,
		output: operations['workflowsStep.getWorkflowStepStats'].output,
	},
	'workflowsRun.listWorkflowRuns': {
		input: operations['workflowsRun.listWorkflowRuns'].input,
		output: operations['workflowsRun.listWorkflowRuns'].output,
	},
	'workflowsRun.createWorkflowRun': {
		input: operations['workflowsRun.createWorkflowRun'].input,
		output: operations['workflowsRun.createWorkflowRun'].output,
	},
	'workflowsRun.getWorkflowRun': {
		input: operations['workflowsRun.getWorkflowRun'].input,
		output: operations['workflowsRun.getWorkflowRun'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'shippingAddress.list': {
		riskLevel: 'read',
		description: 'List shipping addresses.',
	},
	'shippingAddress.create': {
		riskLevel: 'write',
		description: 'Create shipping addresses.',
	},
	'shippingAddress.get': {
		riskLevel: 'read',
		description: 'Get shipping addresses.',
	},
	'shippingAddress.update': {
		riskLevel: 'write',
		description: 'Update shipping addresses.',
	},
	'shippingAddress.remove': {
		riskLevel: 'destructive',
		description: 'Remove shipping addresses.',
	},
	'contactsBillingAddress.get': {
		riskLevel: 'read',
		description: 'Get contact billing address for contacts billingaddress.',
	},
	'contactsBillingAddress.create': {
		riskLevel: 'write',
		description: 'Create contact billing address for contacts billingaddress.',
	},
	'contactsBillingAddress.update': {
		riskLevel: 'write',
		description: 'Update contact billing address for contacts billingaddress.',
	},
	'urlRedirect.list': {
		riskLevel: 'read',
		description: 'List Short Links for urlredirect.',
	},
	'urlRedirect.create': {
		riskLevel: 'write',
		description: 'Create Short Link for urlredirect.',
	},
	'urlRedirect.get': {
		riskLevel: 'read',
		description: 'Fetch Short Link for urlredirect.',
	},
	'urlRedirect.update': {
		riskLevel: 'write',
		description: 'Update Short Link for urlredirect.',
	},
	'urlRedirect.remove': {
		riskLevel: 'destructive',
		description: 'Delete Short Link for urlredirect.',
	},
	'urlRedirect.getUrlRedirectAvailability': {
		riskLevel: 'read',
		description: 'Check Short Link Availability for urlredirect.',
	},
	'urlRedirect.getUrlRedirectStats': {
		riskLevel: 'read',
		description: 'Fetch Short Link Stats for urlredirect.',
	},
	'team.list': { riskLevel: 'read', description: 'List Teams for team.' },
	'team.fetch': { riskLevel: 'read', description: 'Fetch Team for team.' },
	'team.update': { riskLevel: 'write', description: 'Update Team for team.' },
	'user.list': { riskLevel: 'read', description: 'List Users for user.' },
	'user.fetch': { riskLevel: 'read', description: 'Fetch User for user.' },
	'user.fetchMy': { riskLevel: 'read', description: 'Fetch My User for user.' },
	'workspace.list': { riskLevel: 'read', description: 'List Workspaces.' },
	'workspace.get': { riskLevel: 'read', description: 'Fetch Workspace.' },
	'workspace.update': { riskLevel: 'write', description: 'Update Workspace.' },
	'site.get': { riskLevel: 'read', description: 'Fetch Site for site.' },
	'site.update': { riskLevel: 'write', description: 'Update Site for site.' },
	'addressesCountry.listAddressesCountries': {
		riskLevel: 'read',
		description: 'List Countries for addresses country.',
	},
	'addressesCountry.getAddressesCountries': {
		riskLevel: 'read',
		description: 'Get Country for addresses country.',
	},
	'addressesRegion.listAddressesCountriesRegions': {
		riskLevel: 'read',
		description: 'List Country Regions.',
	},
	'appointmentsScheduledEvent.list': {
		riskLevel: 'read',
		description: 'List Scheduled Events for appointments scheduledevent.',
	},
	'blog.list': { riskLevel: 'read', description: 'List Blogs for blog.' },
	'blog.get': { riskLevel: 'read', description: 'Fetch Blog for blog.' },
	'blog.update': { riskLevel: 'write', description: 'Update Blog for blog.' },
	'blogsPost.list': { riskLevel: 'read', description: 'List Blog Posts.' },
	'blogsPost.createBlogPost': {
		riskLevel: 'write',
		description: 'Create Blog Post.',
	},
	'blogsPost.getBlogPost': {
		riskLevel: 'read',
		description: 'Fetch Blog Post.',
	},
	'blogsPost.updateBlogPost': {
		riskLevel: 'write',
		description: 'Update Blog Post.',
	},
	'blogsPost.deleteBlogPost': {
		riskLevel: 'destructive',
		description: 'Delete Blog Post.',
	},
	'blogsTag.list': {
		riskLevel: 'read',
		description: 'List Blog Tags for blogs tag.',
	},
	'blogsTag.createBlogTag': {
		riskLevel: 'write',
		description: 'Create Blog Tag.',
	},
	'blogsTag.getBlogTag': {
		riskLevel: 'read',
		description: 'Fetch Blog Tag for blogs tag.',
	},
	'blogsCategory.listBlogsCategories': {
		riskLevel: 'read',
		description: 'List Blog Categories for blogs category.',
	},
	'blogsCategory.getBlogCategory': {
		riskLevel: 'read',
		description: 'Fetch Blog Category.',
	},
	'blogsAuthor.list': { riskLevel: 'read', description: 'List Blog Authors.' },
	'blogsAuthor.getBlogAuthor': {
		riskLevel: 'read',
		description: 'Fetch Blog Author.',
	},
	'contact.list': {
		riskLevel: 'read',
		description: 'List Contacts for contact.',
	},
	'contact.create': {
		riskLevel: 'write',
		description: 'Create Contact for contact.',
	},
	'contact.get': {
		riskLevel: 'read',
		description: 'Fetch Contact for contact.',
	},
	'contact.update': {
		riskLevel: 'write',
		description: 'Update Contact for contact.',
	},
	'contact.remove': {
		riskLevel: 'destructive',
		description: 'Remove Contact for contact.',
	},
	'contact.gdprDestroy': {
		riskLevel: 'destructive',
		description: 'Redact Contact for contact.',
	},
	'contact.upsert': { riskLevel: 'write', description: 'Upsert a Contact.' },
	'workspace.getWorkspaceStats': {
		riskLevel: 'read',
		description: 'Fetch Workspace Stats.',
	},
	'workspacesAttributeValue.list': {
		riskLevel: 'read',
		description:
			'List Workspace Attribute Values for workspaces attributevalue.',
	},
	'workspacesAttributeValue.get': {
		riskLevel: 'read',
		description:
			'Fetch Workspace Attribute Value for workspaces attributevalue.',
	},
	'workspacesAttributeValue.update': {
		riskLevel: 'write',
		description:
			'Update Workspace Attribute Value for workspaces attributevalue.',
	},
	'contactsFilter.generateContactFilter': {
		riskLevel: 'write',
		description: 'Generate a Contact Filter.',
	},
	'contactsFilter.getContactFilter': {
		riskLevel: 'read',
		description: 'Get a Contact Filter.',
	},
	'contactsAppliedTag.list': {
		riskLevel: 'read',
		description: 'List Applied Tags for contacts appliedtag.',
	},
	'contactsAppliedTag.create': {
		riskLevel: 'write',
		description: 'Create Applied Tag for contacts appliedtag.',
	},
	'contactsEvent.list': {
		riskLevel: 'read',
		description: 'List Contact Events.',
	},
	'contactsEvent.get': {
		riskLevel: 'read',
		description: 'Fetch Contact Event.',
	},
	'contactsEventsNote.list': {
		riskLevel: 'read',
		description: 'List Contact Activity Notes.',
	},
	'contactsEventsNote.create': {
		riskLevel: 'write',
		description: 'Create Contact Activity Note.',
	},
	'contactsEventsNote.get': {
		riskLevel: 'read',
		description: 'Fetch Contact Activity Note.',
	},
	'contactsEventsNote.update': {
		riskLevel: 'write',
		description: 'Update Contact Activity Note.',
	},
	'contactsEventsNote.remove': {
		riskLevel: 'destructive',
		description: 'Delete Contact Activity Note.',
	},
	'contactsUnsubscribedTopic.list': {
		riskLevel: 'read',
		description: 'List Contact Topic Opt-outs for contacts unsubscribedtopic.',
	},
	'contactsUnsubscribedTopic.create': {
		riskLevel: 'destructive',
		description: 'Opt a Contact out of a Topic for contacts unsubscribedtopic.',
	},
	'contactsUnsubscribedTopic.listWorkspace': {
		riskLevel: 'read',
		description:
			'List Workspace Contact Topic Opt-outs for contacts unsubscribedtopic.',
	},
	'contactsUnsubscribedTopic.get': {
		riskLevel: 'read',
		description: 'Fetch Contact Topic Opt-out for contacts unsubscribedtopic.',
	},
	'contactsUnsubscribedTopic.remove': {
		riskLevel: 'destructive',
		description:
			'Resubscribe a Contact to a Topic for contacts unsubscribedtopic.',
	},
	'contactsSubscriptionChange.list': {
		riskLevel: 'read',
		description:
			'List Contact Subscription Changes for contacts subscriptionchange.',
	},
	'contactsSubscriptionChange.get': {
		riskLevel: 'read',
		description:
			'Fetch Contact Subscription Change for contacts subscriptionchange.',
	},
	'contactsAppliedTag.get': {
		riskLevel: 'read',
		description: 'Fetch Applied Tag for contacts appliedtag.',
	},
	'contactsAppliedTag.remove': {
		riskLevel: 'destructive',
		description: 'Remove Applied Tag for contacts appliedtag.',
	},
	'contactsTag.list': {
		riskLevel: 'read',
		description: 'List Tags for contacts tag.',
	},
	'contactsTag.create': {
		riskLevel: 'write',
		description: 'Create Tag for contacts tag.',
	},
	'contactsTag.get': {
		riskLevel: 'read',
		description: 'Fetch Tag for contacts tag.',
	},
	'contactsTag.update': {
		riskLevel: 'write',
		description: 'Update Tag for contacts tag.',
	},
	'contactsTag.remove': {
		riskLevel: 'destructive',
		description: 'Remove Tag for contacts tag.',
	},
	'contactsTagAction.list': {
		riskLevel: 'read',
		description: 'List Tag Actions for contacts tagaction.',
	},
	'contactsTagAction.create': {
		riskLevel: 'write',
		description: 'Create Tag Action for contacts tagaction.',
	},
	'contactsTagAction.get': {
		riskLevel: 'read',
		description: 'Fetch Tag Action for contacts tagaction.',
	},
	'contactsTagAction.remove': {
		riskLevel: 'destructive',
		description: 'Remove Tag Action for contacts tagaction.',
	},
	'contactsEnrollAction.list': {
		riskLevel: 'read',
		description: 'List Enroll Actions for contacts enrollaction.',
	},
	'contactsEnrollAction.create': {
		riskLevel: 'destructive',
		description:
			'Enroll selected contacts in courses or sections, which can send enrollment emails.',
	},
	'contactsEnrollAction.get': {
		riskLevel: 'read',
		description: 'Fetch Enroll Action for contacts enrollaction.',
	},
	'contactsEnrollAction.remove': {
		riskLevel: 'destructive',
		description: 'Remove Enroll Action for contacts enrollaction.',
	},
	'contactsRunWorkflowAction.list': {
		riskLevel: 'read',
		description: 'List Run Workflow Actions for contacts runworkflowaction.',
	},
	'contactsRunWorkflowAction.create': {
		riskLevel: 'destructive',
		description: 'Create Run Workflow Action for contacts runworkflowaction.',
	},
	'contactsRunWorkflowAction.get': {
		riskLevel: 'read',
		description: 'Fetch Run Workflow Action for contacts runworkflowaction.',
	},
	'contactsRunWorkflowAction.remove': {
		riskLevel: 'destructive',
		description: 'Remove Run Workflow Action for contacts runworkflowaction.',
	},
	'contactsUnsubscribeAction.list': {
		riskLevel: 'read',
		description: 'List Unsubscribe Actions for contacts unsubscribeaction.',
	},
	'contactsUnsubscribeAction.create': {
		riskLevel: 'destructive',
		description: 'Create Unsubscribe Action for contacts unsubscribeaction.',
	},
	'contactsUnsubscribeAction.get': {
		riskLevel: 'read',
		description: 'Fetch Unsubscribe Action for contacts unsubscribeaction.',
	},
	'contactsUnsubscribeAction.remove': {
		riskLevel: 'destructive',
		description: 'Remove Unsubscribe Action for contacts unsubscribeaction.',
	},
	'contactsExportAction.list': {
		riskLevel: 'read',
		description: 'List Export Actions for contacts exportaction.',
	},
	'contactsExportAction.create': {
		riskLevel: 'write',
		description: 'Create Export Action for contacts exportaction.',
	},
	'contactsExportAction.get': {
		riskLevel: 'read',
		description: 'Fetch Export Action for contacts exportaction.',
	},
	'contactsExportAction.remove': {
		riskLevel: 'destructive',
		description: 'Remove Export Action for contacts exportaction.',
	},
	'community.listCommunities': {
		riskLevel: 'read',
		description: 'List Communities for community.',
	},
	'community.createCommunities': {
		riskLevel: 'write',
		description: 'Create Community.',
	},
	'community.getCommunities': {
		riskLevel: 'read',
		description: 'Fetch Community.',
	},
	'community.updateCommunities': {
		riskLevel: 'write',
		description: 'Update Community.',
	},
	'communitiesSpaceGroup.list': {
		riskLevel: 'read',
		description: 'List Space Groups for communities spacegroup.',
	},
	'communitiesSpaceGroup.create': {
		riskLevel: 'write',
		description: 'Create Space Group for communities spacegroup.',
	},
	'communitiesSpaceGroup.get': {
		riskLevel: 'read',
		description: 'Fetch Space Group for communities spacegroup.',
	},
	'communitiesSpaceGroup.update': {
		riskLevel: 'write',
		description: 'Update Space Group for communities spacegroup.',
	},
	'communitiesSpaceGroup.remove': {
		riskLevel: 'destructive',
		description: 'Remove Space Group for communities spacegroup.',
	},
	'communitiesSpace.list': {
		riskLevel: 'read',
		description: 'List Spaces for communities space.',
	},
	'communitiesSpace.create': {
		riskLevel: 'write',
		description: 'Create Space for communities space.',
	},
	'communitiesSpace.get': {
		riskLevel: 'read',
		description: 'Fetch Space for communities space.',
	},
	'communitiesSpace.update': {
		riskLevel: 'write',
		description: 'Update Space for communities space.',
	},
	'communitiesSpace.remove': {
		riskLevel: 'destructive',
		description: 'Remove Space for communities space.',
	},
	'communitiesSpacesPost.list': {
		riskLevel: 'read',
		description: 'List Posts for communities spaces post.',
	},
	'communitiesSpacesPost.create': {
		riskLevel: 'write',
		description: 'Create Post for communities spaces post.',
	},
	'communitiesSpacesPost.get': {
		riskLevel: 'read',
		description: 'Fetch Post for communities spaces post.',
	},
	'communitiesSpacesPost.update': {
		riskLevel: 'write',
		description: 'Update Post for communities spaces post.',
	},
	'communitiesSpacesPost.remove': {
		riskLevel: 'destructive',
		description: 'Remove Post for communities spaces post.',
	},
	'communitiesSpacesPost.approve': {
		riskLevel: 'write',
		description: 'Approve Post for communities spaces post.',
	},
	'communitiesSpacesPost.decline': {
		riskLevel: 'destructive',
		description: 'Decline Post for communities spaces post.',
	},
	'communitiesSpacesPost.dismissReports': {
		riskLevel: 'write',
		description: 'Dismiss Reports on Post.',
	},
	'communitiesSpacesPost.pin': {
		riskLevel: 'write',
		description: 'Pin Post for communities spaces post.',
	},
	'communitiesSpacesPost.unpin': {
		riskLevel: 'write',
		description: 'Unpin Post for communities spaces post.',
	},
	'communitiesSpacesPostComment.listCommunitiesSpacesPostsComments': {
		riskLevel: 'read',
		description: 'List Comments for communities spaces post comment.',
	},
	'communitiesSpacesPostComment.createCommunitiesSpacesPostsComments': {
		riskLevel: 'write',
		description: 'Create Comment for communities spaces post comment.',
	},
	'communitiesSpacesPostComment.approveCommunitiesSpacesPostsComment': {
		riskLevel: 'write',
		description: 'Approve Comment.',
	},
	'communitiesSpacesPostComment.declineCommunitiesSpacesPostsComment': {
		riskLevel: 'destructive',
		description: 'Decline Comment.',
	},
	'communitiesSpacesPostComment.dismissReportsCommunitiesSpacesPostsComment': {
		riskLevel: 'write',
		description: 'Dismiss Comment Reports.',
	},
	'communitiesSpacesPostComment.getCommunitiesSpacesPostsComments': {
		riskLevel: 'read',
		description: 'Fetch Comment for communities spaces post comment.',
	},
	'communitiesSpacesPostComment.updateCommunitiesSpacesPostsComments': {
		riskLevel: 'write',
		description: 'Update Comment for communities spaces post comment.',
	},
	'communitiesSpacesPostComment.removeCommunitiesSpacesPostsComments': {
		riskLevel: 'destructive',
		description: 'Remove Comment for communities spaces post comment.',
	},
	'communitiesSpacesPostLike.listCommunitiesSpacesPostsLikes': {
		riskLevel: 'read',
		description: 'List Post Likes.',
	},
	'communitiesSpacesPostLike.createCommunitiesSpacesPostsLikes': {
		riskLevel: 'write',
		description: 'Create Post Like.',
	},
	'communitiesSpacesPostLike.removeCommunitiesSpacesPostsLikes': {
		riskLevel: 'destructive',
		description: 'Remove Post Like.',
	},
	'communitiesSpacesPostCommentLike.listCommunitiesSpacesPostsCommentsLikes': {
		riskLevel: 'read',
		description: 'List Comment Likes.',
	},
	'communitiesSpacesPostCommentLike.createCommunitiesSpacesPostsCommentsLikes':
		{ riskLevel: 'write', description: 'Create Comment Like.' },
	'communitiesSpacesPostCommentLike.removeCommunitiesSpacesPostsCommentsLikes':
		{ riskLevel: 'destructive', description: 'Remove Comment Like.' },
	'communitiesSpacesPostVideoEmbed.listCommunitiesSpacesPostsVideoEmbeds': {
		riskLevel: 'read',
		description: 'List Video Embeds for communities spaces post videoembed.',
	},
	'communitiesSpacesPostVideoEmbed.createCommunitiesSpacesPostsVideoEmbeds': {
		riskLevel: 'write',
		description: 'Create Video Embed for communities spaces post videoembed.',
	},
	'communitiesSpacesPostVideoEmbed.getCommunitiesSpacesPostsVideoEmbeds': {
		riskLevel: 'read',
		description: 'Fetch Video Embed for communities spaces post videoembed.',
	},
	'communitiesSpacesPostVideoEmbed.removeCommunitiesSpacesPostsVideoEmbeds': {
		riskLevel: 'destructive',
		description: 'Remove Video Embed for communities spaces post videoembed.',
	},
	'communitiesMembership.list': {
		riskLevel: 'read',
		description: 'List Memberships.',
	},
	'communitiesMembership.create': {
		riskLevel: 'write',
		description: 'Create Membership.',
	},
	'communitiesMembership.get': {
		riskLevel: 'read',
		description: 'Fetch Membership.',
	},
	'communitiesMembership.update': {
		riskLevel: 'write',
		description: 'Update Membership.',
	},
	'communitiesMembership.remove': {
		riskLevel: 'destructive',
		description: 'Remove Membership.',
	},
	'communitiesBan.list': {
		riskLevel: 'read',
		description: 'List Bans for communities ban.',
	},
	'communitiesBan.create': {
		riskLevel: 'write',
		description: 'Create Ban for communities ban.',
	},
	'communitiesBan.get': {
		riskLevel: 'read',
		description: 'Fetch Ban for communities ban.',
	},
	'communitiesBan.remove': {
		riskLevel: 'destructive',
		description: 'Remove Ban for communities ban.',
	},
	'communitiesMembershipsBanAction.create': {
		riskLevel: 'destructive',
		description:
			'Create Membership Ban Action for communities memberships banaction.',
	},
	'communitiesMembershipsBanAction.get': {
		riskLevel: 'read',
		description:
			'Fetch Membership Ban Action for communities memberships banaction.',
	},
	'communitiesMembershipsAddToGroupAction.create': {
		riskLevel: 'write',
		description:
			'Create Membership Add-To-Group Action for communities memberships addtogroupaction.',
	},
	'communitiesMembershipsAddToGroupAction.get': {
		riskLevel: 'read',
		description:
			'Fetch Membership Add-To-Group Action for communities memberships addtogroupaction.',
	},
	'communitiesMembershipsRemoveFromGroupAction.create': {
		riskLevel: 'destructive',
		description:
			'Create Membership Remove-From-Group Action for communities memberships removefromgroupaction.',
	},
	'communitiesMembershipsRemoveFromGroupAction.get': {
		riskLevel: 'read',
		description:
			'Fetch Membership Remove-From-Group Action for communities memberships removefromgroupaction.',
	},
	'communitiesMembershipsExportAction.list': {
		riskLevel: 'read',
		description:
			'List Membership Export Actions for communities memberships exportaction.',
	},
	'communitiesMembershipsExportAction.create': {
		riskLevel: 'write',
		description:
			'Create Membership Export Action for communities memberships exportaction.',
	},
	'communitiesMembershipsExportAction.get': {
		riskLevel: 'read',
		description:
			'Fetch Membership Export Action for communities memberships exportaction.',
	},
	'communitiesBansUnbanAction.create': {
		riskLevel: 'destructive',
		description: 'Create Ban Unban Action for communities bans unbanaction.',
	},
	'communitiesBansUnbanAction.get': {
		riskLevel: 'read',
		description: 'Fetch Ban Unban Action for communities bans unbanaction.',
	},
	'communitiesBansExportAction.list': {
		riskLevel: 'read',
		description: 'List Ban Export Actions for communities bans exportaction.',
	},
	'communitiesBansExportAction.create': {
		riskLevel: 'write',
		description: 'Create Ban Export Action for communities bans exportaction.',
	},
	'communitiesBansExportAction.get': {
		riskLevel: 'read',
		description: 'Fetch Ban Export Action for communities bans exportaction.',
	},
	'course.list': { riskLevel: 'read', description: 'List Courses for course.' },
	'course.create': {
		riskLevel: 'write',
		description: 'Create Course for course.',
	},
	'course.get': { riskLevel: 'read', description: 'Fetch Course for course.' },
	'course.update': {
		riskLevel: 'write',
		description: 'Update Course for course.',
	},
	'course.publish': {
		riskLevel: 'destructive',
		description: 'Publish Course for course.',
	},
	'coursesEnrollment.list': {
		riskLevel: 'read',
		description: 'List Enrollments.',
	},
	'coursesEnrollment.create': {
		riskLevel: 'destructive',
		description:
			'Enroll a contact in a course, which can send an enrollment email.',
	},
	'coursesEnrollment.get': {
		riskLevel: 'read',
		description: 'Fetch Enrollment.',
	},
	'coursesEnrollment.update': {
		riskLevel: 'write',
		description: 'Update Enrollment.',
	},
	'coursesSection.list': {
		riskLevel: 'read',
		description: 'List Sections for courses section.',
	},
	'coursesSection.create': {
		riskLevel: 'write',
		description: 'Create Section for courses section.',
	},
	'coursesSection.get': {
		riskLevel: 'read',
		description: 'Fetch Section for courses section.',
	},
	'coursesSection.update': {
		riskLevel: 'write',
		description: 'Update Section for courses section.',
	},
	'coursesSection.publish': {
		riskLevel: 'destructive',
		description: 'Publish Section.',
	},
	'coursesLesson.list': {
		riskLevel: 'read',
		description: 'List Lessons for courses lesson.',
	},
	'coursesLesson.create': {
		riskLevel: 'write',
		description: 'Create Lesson for courses lesson.',
	},
	'coursesLesson.get': {
		riskLevel: 'read',
		description: 'Fetch Lesson for courses lesson.',
	},
	'coursesLesson.update': {
		riskLevel: 'write',
		description: 'Update Lesson for courses lesson.',
	},
	'coursesLessonCompletion.list': {
		riskLevel: 'read',
		description: 'List Lesson Completions for courses lessoncompletion.',
	},
	'coursesLessonCompletion.create': {
		riskLevel: 'write',
		description: 'Create Lesson Completion for courses lessoncompletion.',
	},
	'coursesLesson.publish': {
		riskLevel: 'destructive',
		description: 'Publish Lesson for courses lesson.',
	},
	'coursesLessonCompletion.get': {
		riskLevel: 'read',
		description: 'Fetch Lesson Completion for courses lessoncompletion.',
	},
	'coursesLessonCompletion.remove': {
		riskLevel: 'destructive',
		description: 'Remove Lesson Completion for courses lessoncompletion.',
	},
	'coursesSectionsPublishAction.list': {
		riskLevel: 'read',
		description: 'List Publish Actions for courses sections publishaction.',
	},
	'coursesSectionsPublishAction.create': {
		riskLevel: 'destructive',
		description: 'Create Publish Action for courses sections publishaction.',
	},
	'coursesSectionsPublishAction.get': {
		riskLevel: 'read',
		description: 'Fetch Publish Action for courses sections publishaction.',
	},
	'coursesSectionsPublishAction.remove': {
		riskLevel: 'destructive',
		description: 'Remove Publish Action for courses sections publishaction.',
	},
	'discount.list': {
		riskLevel: 'read',
		description: 'List Discounts for discount.',
	},
	'discount.create': { riskLevel: 'write', description: 'Create Discount.' },
	'discount.get': {
		riskLevel: 'read',
		description: 'Fetch Discount for discount.',
	},
	'discount.update': { riskLevel: 'write', description: 'Update Discount.' },
	'discount.remove': {
		riskLevel: 'destructive',
		description: 'Remove Discount.',
	},
	'domain.list': { riskLevel: 'read', description: 'List Domains for domain.' },
	'domain.get': { riskLevel: 'read', description: 'Fetch Domain for domain.' },
	'download.list': {
		riskLevel: 'read',
		description: 'List Downloads for download.',
	},
	'download.create': { riskLevel: 'write', description: 'Create Download.' },
	'download.get': {
		riskLevel: 'read',
		description: 'Fetch Download for download.',
	},
	'emailsAddress.list': {
		riskLevel: 'read',
		description: 'List Email Addresses.',
	},
	'emailsAddress.create': {
		riskLevel: 'write',
		description: 'Create Email Address.',
	},
	'emailsAddress.get': { riskLevel: 'read', description: 'Get Email Address.' },
	'emailsAddress.update': {
		riskLevel: 'write',
		description: 'Update Email Address.',
	},
	'emailsAddress.remove': {
		riskLevel: 'destructive',
		description: 'Archive Email Address.',
	},
	'emailsBroadcast.list': {
		riskLevel: 'read',
		description: 'List Email Broadcasts.',
	},
	'emailsBroadcast.create': {
		riskLevel: 'destructive',
		description: 'Create Email Broadcast.',
	},
	'emailsBroadcast.get': {
		riskLevel: 'read',
		description: 'Fetch Email Broadcast.',
	},
	'emailsBroadcast.update': {
		riskLevel: 'destructive',
		description: 'Update Email Broadcast.',
	},
	'emailsBroadcast.remove': {
		riskLevel: 'destructive',
		description: 'Delete Email Broadcast.',
	},
	'emailsBroadcast.resendUnopened': {
		riskLevel: 'destructive',
		description: 'Create Resend-to-Unopened Draft for emails broadcast.',
	},
	'emailsBroadcast.sendTest': {
		riskLevel: 'destructive',
		description: 'Send Test Email Broadcast.',
	},
	'emailsBroadcastsSendAction.list': {
		riskLevel: 'read',
		description: 'List Send Actions for emails broadcasts sendaction.',
	},
	'emailsBroadcastsSendAction.create': {
		riskLevel: 'destructive',
		description: 'Create Send Action for emails broadcasts sendaction.',
	},
	'emailsBroadcast.getEmailsBroadcastStats': {
		riskLevel: 'read',
		description: 'Fetch Email Broadcast Stats.',
	},
	'emailsBroadcast.getEmailsBroadcastSentContent': {
		riskLevel: 'read',
		description: 'Fetch Email Broadcast Sent Content.',
	},
	'emailsBroadcastsSendAction.get': {
		riskLevel: 'read',
		description: 'Fetch Send Action for emails broadcasts sendaction.',
	},
	'emailsBroadcastsSendAction.remove': {
		riskLevel: 'destructive',
		description: 'Remove Send Action for emails broadcasts sendaction.',
	},
	'emailsDomain.list': {
		riskLevel: 'read',
		description: 'List Email Domains.',
	},
	'emailsDomain.create': {
		riskLevel: 'write',
		description: 'Create Email Domain.',
	},
	'emailsDomain.get': { riskLevel: 'read', description: 'Get Email Domain.' },
	'emailsDomain.verify': {
		riskLevel: 'write',
		description: 'Verify Email Domain.',
	},
	'emailsSettings.get': {
		riskLevel: 'read',
		description: 'Get Email Settings.',
	},
	'emailsSettings.update': {
		riskLevel: 'write',
		description: 'Update Email Settings.',
	},
	'emailsTemplate.list': {
		riskLevel: 'read',
		description: 'List Email Templates.',
	},
	'emailsTemplate.create': {
		riskLevel: 'write',
		description: 'Create Email Template.',
	},
	'emailsTemplate.get': {
		riskLevel: 'read',
		description: 'Fetch Email Template.',
	},
	'emailsTemplate.update': {
		riskLevel: 'write',
		description: 'Update Email Template.',
	},
	'emailsTemplate.delete': {
		riskLevel: 'destructive',
		description: 'Delete Email Template.',
	},
	'emailsTopic.list': { riskLevel: 'read', description: 'List Email Topics.' },
	'emailsTopic.create': {
		riskLevel: 'write',
		description: 'Create Email Topic.',
	},
	'emailsTopic.get': { riskLevel: 'read', description: 'Fetch Email Topic.' },
	'emailsTopic.update': {
		riskLevel: 'write',
		description: 'Update Email Topic.',
	},
	'emailsTopic.archive': {
		riskLevel: 'destructive',
		description: 'Archive Email Topic.',
	},
	'form.list': { riskLevel: 'read', description: 'List Forms for form.' },
	'form.create': { riskLevel: 'write', description: 'Create Form for form.' },
	'form.get': { riskLevel: 'read', description: 'Fetch Form for form.' },
	'form.update': { riskLevel: 'write', description: 'Update Form for form.' },
	'form.remove': {
		riskLevel: 'destructive',
		description: 'Remove Form for form.',
	},
	'formsFieldSet.list': {
		riskLevel: 'read',
		description: 'List Field Sets for forms fieldset.',
	},
	'formsFieldSet.create': {
		riskLevel: 'write',
		description: 'Create Field Set for forms fieldset.',
	},
	'formsFieldSet.get': {
		riskLevel: 'read',
		description: 'Fetch Field Set for forms fieldset.',
	},
	'formsFieldSet.update': {
		riskLevel: 'write',
		description: 'Update Field Set for forms fieldset.',
	},
	'formsFieldSet.remove': {
		riskLevel: 'destructive',
		description: 'Remove Field Set for forms fieldset.',
	},
	'formsField.list': {
		riskLevel: 'read',
		description: 'List Fields for forms field.',
	},
	'formsField.create': {
		riskLevel: 'write',
		description: 'Create Field for forms field.',
	},
	'formsField.get': {
		riskLevel: 'read',
		description: 'Fetch Field for forms field.',
	},
	'formsField.update': {
		riskLevel: 'write',
		description: 'Update Field for forms field.',
	},
	'formsField.remove': {
		riskLevel: 'destructive',
		description: 'Remove Field for forms field.',
	},
	'formsField.reorder': {
		riskLevel: 'destructive',
		description: 'Reorder Fields for forms field.',
	},
	'formsFieldsOption.list': {
		riskLevel: 'read',
		description: 'List Options for forms fields option.',
	},
	'formsFieldsOption.create': {
		riskLevel: 'write',
		description: 'Create Option for forms fields option.',
	},
	'formsFieldsOption.get': {
		riskLevel: 'read',
		description: 'Fetch Option for forms fields option.',
	},
	'formsFieldsOption.update': {
		riskLevel: 'write',
		description: 'Update Option for forms fields option.',
	},
	'formsFieldsOption.remove': {
		riskLevel: 'destructive',
		description: 'Remove Option for forms fields option.',
	},
	'formsSubmission.list': {
		riskLevel: 'read',
		description: 'List Submissions.',
	},
	'formsSubmission.create': {
		riskLevel: 'write',
		description: 'Create Submission.',
	},
	'formsSubmission.get': {
		riskLevel: 'read',
		description: 'Fetch Submission.',
	},
	'formsSubmission.update': {
		riskLevel: 'write',
		description: 'Update Submission.',
	},
	'formsSubmission.remove': {
		riskLevel: 'destructive',
		description: 'Remove Submission.',
	},
	'formsSubmissionsAnswer.list': {
		riskLevel: 'read',
		description: 'List Answers for forms submissions answer.',
	},
	'formsSubmissionsAnswer.create': {
		riskLevel: 'write',
		description: 'Create Answer for forms submissions answer.',
	},
	'formsSubmissionsAnswer.get': {
		riskLevel: 'read',
		description: 'Fetch Answer for forms submissions answer.',
	},
	'formsSubmissionsAnswer.update': {
		riskLevel: 'write',
		description: 'Update Answer for forms submissions answer.',
	},
	'formsSubmissionsAnswer.remove': {
		riskLevel: 'destructive',
		description: 'Remove Answer for forms submissions answer.',
	},
	'formSubmission.list': {
		riskLevel: 'read',
		description: 'List Form Submissions for formsubmission.',
	},
	'formSubmission.get': {
		riskLevel: 'read',
		description: 'Fetch Form Submission for formsubmission.',
	},
	'fulfillment.list': { riskLevel: 'read', description: 'List Fulfillments.' },
	'fulfillment.create': {
		riskLevel: 'write',
		description: 'Create Fulfillment.',
	},
	'fulfillment.get': { riskLevel: 'read', description: 'Fetch Fulfillment.' },
	'fulfillment.update': {
		riskLevel: 'write',
		description: 'Update Fulfillment.',
	},
	'fulfillment.remove': {
		riskLevel: 'destructive',
		description: 'Remove Fulfillment.',
	},
	'fulfillment.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a Fulfillment.',
	},
	'fulfillmentsLocation.list': {
		riskLevel: 'read',
		description: 'List Locations for fulfillments location.',
	},
	'fulfillmentsLocation.create': {
		riskLevel: 'write',
		description: 'Create Location.',
	},
	'fulfillmentsLocation.get': {
		riskLevel: 'read',
		description: 'Fetch Location for fulfillments location.',
	},
	'fulfillmentsLocation.update': {
		riskLevel: 'write',
		description: 'Update Location.',
	},
	'fulfillmentsLocation.remove': {
		riskLevel: 'destructive',
		description: 'Remove Location.',
	},
	'funnel.list': { riskLevel: 'read', description: 'List Funnels for funnel.' },
	'funnel.create': {
		riskLevel: 'write',
		description: 'Create Funnel for funnel.',
	},
	'funnel.get': { riskLevel: 'read', description: 'Fetch Funnel for funnel.' },
	'funnel.update': {
		riskLevel: 'write',
		description: 'Update Funnel for funnel.',
	},
	'funnel.destroy': {
		riskLevel: 'destructive',
		description: 'Delete an empty Funnel.',
	},
	'funnel.archive': {
		riskLevel: 'destructive',
		description: 'Archive a Funnel.',
	},
	'funnel.unarchive': {
		riskLevel: 'destructive',
		description: 'Restore an archived Funnel.',
	},
	'funnelsCloneAction.list': {
		riskLevel: 'read',
		description: 'List Funnel Clone Actions for funnels cloneaction.',
	},
	'funnelsCloneAction.create': {
		riskLevel: 'write',
		description: 'Duplicate Funnel Asynchronously for funnels cloneaction.',
	},
	'funnelsCloneAction.get': {
		riskLevel: 'read',
		description: 'Fetch Funnel Clone Action for funnels cloneaction.',
	},
	'funnel.getFunnelStructure': {
		riskLevel: 'read',
		description: 'Fetch Funnel Structure.',
	},
	'funnel.getFunnelStats': {
		riskLevel: 'read',
		description: 'Fetch Funnel Stats.',
	},
	'funnelsSplitTestStep.listFunnelSplitTestSteps': {
		riskLevel: 'read',
		description: 'List Split Test Steps for funnels splitteststep.',
	},
	'funnelsSplitTestStep.createFunnelSplitTestStep': {
		riskLevel: 'write',
		description: 'Create Split Test Step for funnels splitteststep.',
	},
	'funnelsSplitTestStep.getFunnelSplitTestStep': {
		riskLevel: 'read',
		description: 'Fetch Split Test Step for funnels splitteststep.',
	},
	'funnelsSplitTestStep.updateFunnelSplitTestStep': {
		riskLevel: 'write',
		description: 'Update Split Test Step for funnels splitteststep.',
	},
	'funnelsSplitTestStep.destroyFunnelSplitTestStep': {
		riskLevel: 'destructive',
		description: 'Destroy Split Test Step for funnels splitteststep.',
	},
	'funnelsConditionalSplitStep.listFunnelConditionalSplitSteps': {
		riskLevel: 'read',
		description:
			'List Conditional Split Steps for funnels conditionalsplitstep.',
	},
	'funnelsConditionalSplitStep.createFunnelConditionalSplitStep': {
		riskLevel: 'write',
		description:
			'Create Conditional Split Step for funnels conditionalsplitstep.',
	},
	'funnelsConditionalSplitStep.getFunnelConditionalSplitStep': {
		riskLevel: 'read',
		description:
			'Fetch Conditional Split Step for funnels conditionalsplitstep.',
	},
	'funnelsConditionalSplitStep.updateFunnelConditionalSplitStep': {
		riskLevel: 'write',
		description:
			'Update Conditional Split Step for funnels conditionalsplitstep.',
	},
	'funnelsConditionalSplitStep.destroyFunnelConditionalSplitStep': {
		riskLevel: 'destructive',
		description:
			'Destroy Conditional Split Step for funnels conditionalsplitstep.',
	},
	'funnelsTag.list': {
		riskLevel: 'read',
		description: 'List Tags for funnels tag.',
	},
	'funnelsTag.create': {
		riskLevel: 'write',
		description: 'Create Tag for funnels tag.',
	},
	'funnelsTag.get': {
		riskLevel: 'read',
		description: 'Fetch Tag for funnels tag.',
	},
	'funnelsTag.update': {
		riskLevel: 'write',
		description: 'Update Tag for funnels tag.',
	},
	'funnelsTag.remove': {
		riskLevel: 'destructive',
		description: 'Remove Tag for funnels tag.',
	},
	'video.list': { riskLevel: 'read', description: 'List Videos for video.' },
	'video.create': {
		riskLevel: 'write',
		description: 'Import Video for video.',
	},
	'video.get': { riskLevel: 'read', description: 'Get Video for video.' },
	'video.update': {
		riskLevel: 'write',
		description: 'Update Video for video.',
	},
	'video.remove': {
		riskLevel: 'destructive',
		description: 'Remove Video for video.',
	},
	'image.list': { riskLevel: 'read', description: 'List Images for image.' },
	'image.create': {
		riskLevel: 'write',
		description: 'Create Image for image.',
	},
	'image.get': { riskLevel: 'read', description: 'Fetch Image for image.' },
	'image.update': {
		riskLevel: 'write',
		description: 'Update Image for image.',
	},
	'image.remove': {
		riskLevel: 'destructive',
		description: 'Remove Image for image.',
	},
	'ordersAppliedTag.list': {
		riskLevel: 'read',
		description: 'List Applied Tags for orders appliedtag.',
	},
	'ordersAppliedTag.create': {
		riskLevel: 'write',
		description: 'Create Applied Tag for orders appliedtag.',
	},
	'ordersAppliedTag.get': {
		riskLevel: 'read',
		description: 'Fetch Applied Tag for orders appliedtag.',
	},
	'ordersAppliedTag.remove': {
		riskLevel: 'destructive',
		description: 'Remove Applied Tag for orders appliedtag.',
	},
	'order.list': { riskLevel: 'read', description: 'List Orders for order.' },
	'order.create': {
		riskLevel: 'destructive',
		description: 'Create External Order.',
	},
	'order.get': { riskLevel: 'read', description: 'Fetch Order for order.' },
	'order.update': {
		riskLevel: 'destructive',
		description: 'Update Order for order.',
	},
	'order.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel Order for order.',
	},
	'ordersInvoicesRestock.listRestocks': {
		riskLevel: 'read',
		description: 'List Restocks for orders invoices restock.',
	},
	'ordersInvoicesRestock.getRestock': {
		riskLevel: 'read',
		description: 'Fetch Restock for orders invoices restock.',
	},
	'ordersInvoice.list': {
		riskLevel: 'read',
		description: 'List Invoices for orders invoice.',
	},
	'ordersInvoice.create': {
		riskLevel: 'destructive',
		description: 'Create External Invoice.',
	},
	'ordersInvoice.get': {
		riskLevel: 'read',
		description: 'Fetch Invoice for orders invoice.',
	},
	'ordersInvoice.update': {
		riskLevel: 'destructive',
		description: 'Update External Invoice.',
	},
	'ordersInvoice.abandon': {
		riskLevel: 'destructive',
		description: 'Abandon Invoice.',
	},
	'ordersInvoice.listWorkspace': {
		riskLevel: 'read',
		description: 'List Workspace Invoices.',
	},
	'ordersTransaction.list': {
		riskLevel: 'read',
		description: 'List Transactions.',
	},
	'ordersTransaction.get': {
		riskLevel: 'read',
		description: 'Fetch Transaction.',
	},
	'ordersTransaction.refund': {
		riskLevel: 'destructive',
		description: 'Refund a ClickFunnels order transaction.',
	},
	'ordersLineItemsChange.preview': {
		riskLevel: 'write',
		description: 'Preview Variant/Price Change.',
	},
	'ordersLineItemsChange.perform': {
		riskLevel: 'destructive',
		description: 'Change Variant/Price.',
	},
	'ordersTag.list': {
		riskLevel: 'read',
		description: 'List Tags for orders tag.',
	},
	'ordersTag.create': {
		riskLevel: 'write',
		description: 'Create Tag for orders tag.',
	},
	'ordersTag.get': {
		riskLevel: 'read',
		description: 'Fetch Tag for orders tag.',
	},
	'ordersTag.update': {
		riskLevel: 'write',
		description: 'Update Tag for orders tag.',
	},
	'ordersTag.remove': {
		riskLevel: 'destructive',
		description: 'Remove Tag for orders tag.',
	},
	'page.list': { riskLevel: 'read', description: 'List Pages for page.' },
	'page.create': { riskLevel: 'write', description: 'Create Page for page.' },
	'page.createExternal': {
		riskLevel: 'write',
		description: 'Create External Page.',
	},
	'page.createCustomHtml': {
		riskLevel: 'write',
		description: 'Create Custom HTML Page.',
	},
	'page.get': { riskLevel: 'read', description: 'Fetch Page for page.' },
	'page.update': { riskLevel: 'write', description: 'Update Page for page.' },
	'page.delete': {
		riskLevel: 'destructive',
		description: 'Delete Page for page.',
	},
	'page.getPageCustomHtml': {
		riskLevel: 'read',
		description: 'Fetch Custom HTML Page Body.',
	},
	'page.removeProductsFrom': {
		riskLevel: 'destructive',
		description: 'Remove Products from Page.',
	},
	'page.getPageStats': { riskLevel: 'read', description: 'Fetch Page Stats.' },
	'page.listPageElements': {
		riskLevel: 'read',
		description: 'List Page Elements.',
	},
	'page.updatePageElements': {
		riskLevel: 'write',
		description: 'Update Page Elements.',
	},
	'page.updatePageElement': {
		riskLevel: 'write',
		description: 'Update Page Element.',
	},
	'product.list': {
		riskLevel: 'read',
		description: 'List Products for product.',
	},
	'product.create': {
		riskLevel: 'write',
		description: 'Create Product for product.',
	},
	'product.get': {
		riskLevel: 'read',
		description: 'Fetch Product for product.',
	},
	'product.update': {
		riskLevel: 'write',
		description: 'Update Product for product.',
	},
	'product.archive': {
		riskLevel: 'destructive',
		description: 'Archive a Product.',
	},
	'product.unarchive': {
		riskLevel: 'destructive',
		description: 'Unarchive a Product.',
	},
	'productsCollection.list': {
		riskLevel: 'read',
		description: 'List Collections.',
	},
	'productsCollection.create': {
		riskLevel: 'write',
		description: 'Create Collection.',
	},
	'productsCollection.get': {
		riskLevel: 'read',
		description: 'Fetch Collection.',
	},
	'productsCollection.update': {
		riskLevel: 'write',
		description: 'Update Collection.',
	},
	'productsPrice.list': {
		riskLevel: 'read',
		description: 'List Prices for products price.',
	},
	'productsPrice.get': {
		riskLevel: 'read',
		description: 'Fetch Price for products price.',
	},
	'productsPrice.update': {
		riskLevel: 'destructive',
		description: 'Update Price for products price.',
	},
	'productsVariant.list': {
		riskLevel: 'read',
		description: 'List Variants for products variant.',
	},
	'productsVariant.create': {
		riskLevel: 'write',
		description: 'Create Variant for products variant.',
	},
	'productsPricesChangeOption.list': {
		riskLevel: 'read',
		description:
			'List Upgrade/Downgrade Options for products prices changeoption.',
	},
	'productsVariant.get': {
		riskLevel: 'read',
		description: 'Fetch Variant for products variant.',
	},
	'productsVariant.update': {
		riskLevel: 'write',
		description: 'Update Variant for products variant.',
	},
	'productsPrice.create': {
		riskLevel: 'destructive',
		description: 'Create Price for products price.',
	},
	'productsTag.list': {
		riskLevel: 'read',
		description: 'List Tags for products tag.',
	},
	'productsTag.create': {
		riskLevel: 'write',
		description: 'Create Tag for products tag.',
	},
	'productsTag.get': {
		riskLevel: 'read',
		description: 'Fetch Tag for products tag.',
	},
	'productsTag.update': {
		riskLevel: 'write',
		description: 'Update Tag for products tag.',
	},
	'productsTag.remove': {
		riskLevel: 'destructive',
		description: 'Remove Tag for products tag.',
	},
	'segment.list': {
		riskLevel: 'read',
		description: 'List Segments for segment.',
	},
	'segment.create': {
		riskLevel: 'write',
		description: 'Create Segment for segment.',
	},
	'segment.get': {
		riskLevel: 'read',
		description: 'Fetch Segment for segment.',
	},
	'segment.update': {
		riskLevel: 'write',
		description: 'Update Segment for segment.',
	},
	'segment.remove': {
		riskLevel: 'destructive',
		description: 'Delete Segment for segment.',
	},
	'refineFilter.listWorkspace': {
		riskLevel: 'read',
		description: 'List Refine Filters for refinefilter.',
	},
	'refineFilter.createWorkspace': {
		riskLevel: 'write',
		description: 'Create Refine Filter for refinefilter.',
	},
	'refineFilter.get': {
		riskLevel: 'read',
		description: 'Fetch Refine Filter for refinefilter.',
	},
	'refineFilter.update': {
		riskLevel: 'write',
		description: 'Update Refine Filter for refinefilter.',
	},
	'refineFilter.destroy': {
		riskLevel: 'destructive',
		description: 'Destroy Refine Filter for refinefilter.',
	},
	'salesPipeline.list': {
		riskLevel: 'read',
		description: 'List Pipelines for sales pipeline.',
	},
	'salesPipeline.create': {
		riskLevel: 'write',
		description: 'Create Pipeline.',
	},
	'salesPipeline.get': {
		riskLevel: 'read',
		description: 'Fetch Pipeline for sales pipeline.',
	},
	'salesPipeline.update': {
		riskLevel: 'write',
		description: 'Update Pipeline.',
	},
	'salesPipeline.remove': {
		riskLevel: 'destructive',
		description: 'Remove Pipeline.',
	},
	'salesPipelinesStage.list': {
		riskLevel: 'read',
		description: 'List Stages for sales pipelines stage.',
	},
	'salesPipelinesStage.create': {
		riskLevel: 'write',
		description: 'Create Stage for sales pipelines stage.',
	},
	'salesPipelinesStage.get': {
		riskLevel: 'read',
		description: 'Fetch Stage for sales pipelines stage.',
	},
	'salesPipelinesStage.update': {
		riskLevel: 'write',
		description: 'Update Stage for sales pipelines stage.',
	},
	'salesPipelinesStage.remove': {
		riskLevel: 'destructive',
		description: 'Remove Stage for sales pipelines stage.',
	},
	'salesOpportunity.listSalesOpportunities': {
		riskLevel: 'read',
		description: 'List Opportunities for sales opportunity.',
	},
	'salesOpportunity.createSalesOpportunities': {
		riskLevel: 'write',
		description: 'Create Opportunity.',
	},
	'salesOpportunity.getSalesOpportunities': {
		riskLevel: 'read',
		description: 'Fetch Opportunity.',
	},
	'salesOpportunity.updateSalesOpportunities': {
		riskLevel: 'write',
		description: 'Update Opportunity.',
	},
	'salesOpportunity.removeSalesOpportunities': {
		riskLevel: 'destructive',
		description: 'Remove Opportunity.',
	},
	'salesOpportunitiesNote.list': {
		riskLevel: 'read',
		description: 'List Notes for sales opportunities note.',
	},
	'salesOpportunitiesNote.create': {
		riskLevel: 'write',
		description: 'Create Note for sales opportunities note.',
	},
	'salesOpportunitiesNote.get': {
		riskLevel: 'read',
		description: 'Fetch Note for sales opportunities note.',
	},
	'salesOpportunitiesNote.update': {
		riskLevel: 'write',
		description: 'Update Note for sales opportunities note.',
	},
	'salesOpportunitiesNote.remove': {
		riskLevel: 'destructive',
		description: 'Remove Note for sales opportunities note.',
	},
	'shippingLocationGroup.list': {
		riskLevel: 'read',
		description: 'List Location Groups for shipping locationgroup.',
	},
	'shippingLocationGroup.get': {
		riskLevel: 'read',
		description: 'Fetch Location Group for shipping locationgroup.',
	},
	'shippingPackage.list': {
		riskLevel: 'read',
		description: 'List Packages for shipping package.',
	},
	'shippingPackage.create': {
		riskLevel: 'write',
		description: 'Create Package for shipping package.',
	},
	'shippingPackage.get': {
		riskLevel: 'read',
		description: 'Fetch Package for shipping package.',
	},
	'shippingPackage.update': {
		riskLevel: 'write',
		description: 'Update Package for shipping package.',
	},
	'shippingPackage.remove': {
		riskLevel: 'destructive',
		description: 'Remove Package for shipping package.',
	},
	'shippingProfile.list': {
		riskLevel: 'read',
		description: 'List Profiles for shipping profile.',
	},
	'shippingProfile.create': {
		riskLevel: 'write',
		description: 'Create Profile for shipping profile.',
	},
	'shippingProfile.get': {
		riskLevel: 'read',
		description: 'Fetch Profile for shipping profile.',
	},
	'shippingProfile.update': {
		riskLevel: 'write',
		description: 'Update Profile for shipping profile.',
	},
	'shippingProfile.remove': {
		riskLevel: 'destructive',
		description: 'Remove Profile for shipping profile.',
	},
	'shippingRate.list': {
		riskLevel: 'read',
		description: 'List Rates for shipping rate.',
	},
	'shippingRate.create': {
		riskLevel: 'write',
		description: 'Create Rate for shipping rate.',
	},
	'shippingRate.get': {
		riskLevel: 'read',
		description: 'Fetch Rate for shipping rate.',
	},
	'shippingRate.update': {
		riskLevel: 'write',
		description: 'Update Rate for shipping rate.',
	},
	'shippingRate.remove': {
		riskLevel: 'destructive',
		description: 'Remove Rate for shipping rate.',
	},
	'shippingZone.list': {
		riskLevel: 'read',
		description: 'List Zones for shipping zone.',
	},
	'shippingZone.create': {
		riskLevel: 'write',
		description: 'Create Zone for shipping zone.',
	},
	'shippingZone.get': {
		riskLevel: 'read',
		description: 'Fetch Zone for shipping zone.',
	},
	'shippingZone.update': {
		riskLevel: 'write',
		description: 'Update Zone for shipping zone.',
	},
	'shippingZone.remove': {
		riskLevel: 'destructive',
		description: 'Remove Zone for shipping zone.',
	},
	'shippingRatesName.list': {
		riskLevel: 'read',
		description: 'List Names for shipping rates name.',
	},
	'shippingRatesName.create': {
		riskLevel: 'write',
		description: 'Create Name for shipping rates name.',
	},
	'shippingRatesName.get': {
		riskLevel: 'read',
		description: 'Fetch Name for shipping rates name.',
	},
	'shippingRatesName.update': {
		riskLevel: 'write',
		description: 'Update Name for shipping rates name.',
	},
	'shippingRatesName.remove': {
		riskLevel: 'destructive',
		description: 'Remove Name for shipping rates name.',
	},
	'store.list': { riskLevel: 'read', description: 'List Stores for store.' },
	'store.create': {
		riskLevel: 'write',
		description: 'Create Store for store.',
	},
	'store.get': { riskLevel: 'read', description: 'Fetch Store for store.' },
	'store.update': {
		riskLevel: 'write',
		description: 'Update Store for store.',
	},
	'store.remove': {
		riskLevel: 'destructive',
		description: 'Remove Store for store.',
	},
	'style.list': { riskLevel: 'read', description: 'List Styles for style.' },
	'theme.list': { riskLevel: 'read', description: 'List Themes for theme.' },
	'theme.get': { riskLevel: 'read', description: 'Fetch Theme for theme.' },
	'theme.update': {
		riskLevel: 'write',
		description: 'Update Theme for theme.',
	},
	'theme.setDefault': { riskLevel: 'write', description: 'Set Default Theme.' },
	'webhooksIncomingExternalPurchaseEndpoint.list': {
		riskLevel: 'read',
		description:
			'List Incoming External Purchase Endpoints for webhooks incoming externalpurchaseendpoint.',
	},
	'webhooksIncomingExternalPurchaseEndpoint.get': {
		riskLevel: 'read',
		description:
			'Fetch Incoming External Purchase Endpoint for webhooks incoming externalpurchaseendpoint.',
	},
	'webhooksIncomingExternalPurchaseEndpoint.update': {
		riskLevel: 'destructive',
		description:
			'Update Incoming External Purchase Endpoint for webhooks incoming externalpurchaseendpoint.',
	},
	'webhooksIncomingExternalPurchaseEndpoint.remove': {
		riskLevel: 'destructive',
		description:
			'Remove Incoming External Purchase Endpoint for webhooks incoming externalpurchaseendpoint.',
	},
	'webhooksIncomingExternalPurchaseProductMapping.list': {
		riskLevel: 'read',
		description:
			'List Incoming External Purchase Product Mappings for webhooks incoming externalpurchaseproductmapping.',
	},
	'webhooksIncomingExternalPurchaseProductMapping.create': {
		riskLevel: 'destructive',
		description:
			'Create Incoming External Purchase Product Mapping for webhooks incoming externalpurchaseproductmapping.',
	},
	'webhooksIncomingExternalPurchaseProductMapping.get': {
		riskLevel: 'read',
		description:
			'Fetch Incoming External Purchase Product Mapping for webhooks incoming externalpurchaseproductmapping.',
	},
	'webhooksIncomingExternalPurchaseProductMapping.update': {
		riskLevel: 'destructive',
		description:
			'Update Incoming External Purchase Product Mapping for webhooks incoming externalpurchaseproductmapping.',
	},
	'webhooksIncomingExternalPurchaseProductMapping.remove': {
		riskLevel: 'destructive',
		description:
			'Remove Incoming External Purchase Product Mapping for webhooks incoming externalpurchaseproductmapping.',
	},
	'webhooksOutgoingEndpoint.list': {
		riskLevel: 'read',
		description: 'List Endpoints for webhooks outgoing endpoint.',
	},
	'webhooksOutgoingEndpoint.create': {
		riskLevel: 'write',
		description: 'Create Endpoint.',
	},
	'webhooksOutgoingEndpoint.get': {
		riskLevel: 'read',
		description: 'Fetch Endpoint for webhooks outgoing endpoint.',
	},
	'webhooksOutgoingEndpoint.update': {
		riskLevel: 'write',
		description: 'Update Endpoint.',
	},
	'webhooksOutgoingEndpoint.remove': {
		riskLevel: 'destructive',
		description: 'Remove Endpoint.',
	},
	'webhooksOutgoingEvent.list': {
		riskLevel: 'read',
		description: 'List Events for webhooks outgoing event.',
	},
	'webhooksOutgoingEventType.list': {
		riskLevel: 'read',
		description: 'List Event Types for webhooks outgoing eventtype.',
	},
	'webhooksOutgoingEvent.get': {
		riskLevel: 'read',
		description: 'Fetch Event for webhooks outgoing event.',
	},
	'surveyWorkflow.list': {
		riskLevel: 'read',
		description: 'List Surveys for surveyworkflow.',
	},
	'surveyWorkflow.get': {
		riskLevel: 'read',
		description: 'Fetch Survey for surveyworkflow.',
	},
	'surveyWorkflowRun.listSurveyWorkflowsRuns': {
		riskLevel: 'read',
		description: 'List Full Survey Responses for surveyworkflow run.',
	},
	'surveyWorkflowRun.getSurveyWorkflowsRuns': {
		riskLevel: 'read',
		description: 'Fetch Full Survey Response for surveyworkflow run.',
	},
	'workflow.list': {
		riskLevel: 'read',
		description: 'List Workflows for workflow.',
	},
	'workflow.create': { riskLevel: 'write', description: 'Create Workflow.' },
	'workflow.get': {
		riskLevel: 'read',
		description: 'Fetch Workflow for workflow.',
	},
	'workflow.update': { riskLevel: 'write', description: 'Update Workflow.' },
	'workflow.delete': {
		riskLevel: 'destructive',
		description: 'Delete Workflow.',
	},
	'workflow.getWorkflowStructure': {
		riskLevel: 'read',
		description: 'Fetch Workflow Structure.',
	},
	'workflow.enable': {
		riskLevel: 'destructive',
		description: 'Enable Workflow.',
	},
	'workflow.disable': {
		riskLevel: 'destructive',
		description: 'Disable Workflow.',
	},
	'workflowsTrigger.listWorkflowTriggers': {
		riskLevel: 'read',
		description: 'List Triggers for workflows trigger.',
	},
	'workflowsTrigger.createWorkflowTrigger': {
		riskLevel: 'write',
		description: 'Create Trigger for workflows trigger.',
	},
	'workflowsTrigger.getWorkflowTrigger': {
		riskLevel: 'read',
		description: 'Fetch Trigger for workflows trigger.',
	},
	'workflowsTrigger.updateWorkflowTrigger': {
		riskLevel: 'write',
		description: 'Update Trigger for workflows trigger.',
	},
	'workflowsTrigger.deleteWorkflowTrigger': {
		riskLevel: 'destructive',
		description: 'Delete Trigger for workflows trigger.',
	},
	'workflowsStep.listWorkflowSteps': {
		riskLevel: 'read',
		description: 'List Steps for workflows step.',
	},
	'workflowsStep.createWorkflowStep': {
		riskLevel: 'write',
		description: 'Create Step for workflows step.',
	},
	'workflowsStep.getWorkflowStep': {
		riskLevel: 'read',
		description: 'Fetch Step for workflows step.',
	},
	'workflowsStep.updateWorkflowStep': {
		riskLevel: 'write',
		description: 'Update Step for workflows step.',
	},
	'workflowsStep.deleteWorkflowStep': {
		riskLevel: 'destructive',
		description: 'Delete Step for workflows step.',
	},
	'workflowsStep.getWorkflowStepStats': {
		riskLevel: 'read',
		description: 'Fetch Workflow Step Stats.',
	},
	'workflowsRun.listWorkflowRuns': {
		riskLevel: 'read',
		description: 'List Runs for workflows run.',
	},
	'workflowsRun.createWorkflowRun': {
		riskLevel: 'destructive',
		description: 'Enroll Contact (Create Run).',
	},
	'workflowsRun.getWorkflowRun': {
		riskLevel: 'read',
		description: 'Fetch Run for workflows run.',
	},
} as const;
