import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'shippingAddress.list': endpointSchemas['shippingAddress.list'].input,
	'shippingAddress.create': endpointSchemas['shippingAddress.create'].input,
	'shippingAddress.get': endpointSchemas['shippingAddress.get'].input,
	'shippingAddress.update': endpointSchemas['shippingAddress.update'].input,
	'shippingAddress.remove': endpointSchemas['shippingAddress.remove'].input,
	'contactsBillingAddress.get':
		endpointSchemas['contactsBillingAddress.get'].input,
	'contactsBillingAddress.create':
		endpointSchemas['contactsBillingAddress.create'].input,
	'contactsBillingAddress.update':
		endpointSchemas['contactsBillingAddress.update'].input,
	'urlRedirect.list': endpointSchemas['urlRedirect.list'].input,
	'urlRedirect.create': endpointSchemas['urlRedirect.create'].input,
	'urlRedirect.get': endpointSchemas['urlRedirect.get'].input,
	'urlRedirect.update': endpointSchemas['urlRedirect.update'].input,
	'urlRedirect.remove': endpointSchemas['urlRedirect.remove'].input,
	'urlRedirect.getUrlRedirectAvailability':
		endpointSchemas['urlRedirect.getUrlRedirectAvailability'].input,
	'urlRedirect.getUrlRedirectStats':
		endpointSchemas['urlRedirect.getUrlRedirectStats'].input,
	'team.list': endpointSchemas['team.list'].input,
	'team.fetch': endpointSchemas['team.fetch'].input,
	'team.update': endpointSchemas['team.update'].input,
	'user.list': endpointSchemas['user.list'].input,
	'user.fetch': endpointSchemas['user.fetch'].input,
	'user.fetchMy': endpointSchemas['user.fetchMy'].input,
	'workspace.list': endpointSchemas['workspace.list'].input,
	'workspace.get': endpointSchemas['workspace.get'].input,
	'workspace.update': endpointSchemas['workspace.update'].input,
	'site.get': endpointSchemas['site.get'].input,
	'site.update': endpointSchemas['site.update'].input,
	'addressesCountry.listAddressesCountries':
		endpointSchemas['addressesCountry.listAddressesCountries'].input,
	'addressesCountry.getAddressesCountries':
		endpointSchemas['addressesCountry.getAddressesCountries'].input,
	'addressesRegion.listAddressesCountriesRegions':
		endpointSchemas['addressesRegion.listAddressesCountriesRegions'].input,
	'appointmentsScheduledEvent.list':
		endpointSchemas['appointmentsScheduledEvent.list'].input,
	'blog.list': endpointSchemas['blog.list'].input,
	'blog.get': endpointSchemas['blog.get'].input,
	'blog.update': endpointSchemas['blog.update'].input,
	'blogsPost.list': endpointSchemas['blogsPost.list'].input,
	'blogsPost.createBlogPost': endpointSchemas['blogsPost.createBlogPost'].input,
	'blogsPost.getBlogPost': endpointSchemas['blogsPost.getBlogPost'].input,
	'blogsPost.updateBlogPost': endpointSchemas['blogsPost.updateBlogPost'].input,
	'blogsPost.deleteBlogPost': endpointSchemas['blogsPost.deleteBlogPost'].input,
	'blogsTag.list': endpointSchemas['blogsTag.list'].input,
	'blogsTag.createBlogTag': endpointSchemas['blogsTag.createBlogTag'].input,
	'blogsTag.getBlogTag': endpointSchemas['blogsTag.getBlogTag'].input,
	'blogsCategory.listBlogsCategories':
		endpointSchemas['blogsCategory.listBlogsCategories'].input,
	'blogsCategory.getBlogCategory':
		endpointSchemas['blogsCategory.getBlogCategory'].input,
	'blogsAuthor.list': endpointSchemas['blogsAuthor.list'].input,
	'blogsAuthor.getBlogAuthor':
		endpointSchemas['blogsAuthor.getBlogAuthor'].input,
	'contact.list': endpointSchemas['contact.list'].input,
	'contact.create': endpointSchemas['contact.create'].input,
	'contact.get': endpointSchemas['contact.get'].input,
	'contact.update': endpointSchemas['contact.update'].input,
	'contact.remove': endpointSchemas['contact.remove'].input,
	'contact.gdprDestroy': endpointSchemas['contact.gdprDestroy'].input,
	'contact.upsert': endpointSchemas['contact.upsert'].input,
	'workspace.getWorkspaceStats':
		endpointSchemas['workspace.getWorkspaceStats'].input,
	'workspacesAttributeValue.list':
		endpointSchemas['workspacesAttributeValue.list'].input,
	'workspacesAttributeValue.get':
		endpointSchemas['workspacesAttributeValue.get'].input,
	'workspacesAttributeValue.update':
		endpointSchemas['workspacesAttributeValue.update'].input,
	'contactsFilter.generateContactFilter':
		endpointSchemas['contactsFilter.generateContactFilter'].input,
	'contactsFilter.getContactFilter':
		endpointSchemas['contactsFilter.getContactFilter'].input,
	'contactsAppliedTag.list': endpointSchemas['contactsAppliedTag.list'].input,
	'contactsAppliedTag.create':
		endpointSchemas['contactsAppliedTag.create'].input,
	'contactsEvent.list': endpointSchemas['contactsEvent.list'].input,
	'contactsEvent.get': endpointSchemas['contactsEvent.get'].input,
	'contactsEventsNote.list': endpointSchemas['contactsEventsNote.list'].input,
	'contactsEventsNote.create':
		endpointSchemas['contactsEventsNote.create'].input,
	'contactsEventsNote.get': endpointSchemas['contactsEventsNote.get'].input,
	'contactsEventsNote.update':
		endpointSchemas['contactsEventsNote.update'].input,
	'contactsEventsNote.remove':
		endpointSchemas['contactsEventsNote.remove'].input,
	'contactsUnsubscribedTopic.list':
		endpointSchemas['contactsUnsubscribedTopic.list'].input,
	'contactsUnsubscribedTopic.create':
		endpointSchemas['contactsUnsubscribedTopic.create'].input,
	'contactsUnsubscribedTopic.listWorkspace':
		endpointSchemas['contactsUnsubscribedTopic.listWorkspace'].input,
	'contactsUnsubscribedTopic.get':
		endpointSchemas['contactsUnsubscribedTopic.get'].input,
	'contactsUnsubscribedTopic.remove':
		endpointSchemas['contactsUnsubscribedTopic.remove'].input,
	'contactsSubscriptionChange.list':
		endpointSchemas['contactsSubscriptionChange.list'].input,
	'contactsSubscriptionChange.get':
		endpointSchemas['contactsSubscriptionChange.get'].input,
	'contactsAppliedTag.get': endpointSchemas['contactsAppliedTag.get'].input,
	'contactsAppliedTag.remove':
		endpointSchemas['contactsAppliedTag.remove'].input,
	'contactsTag.list': endpointSchemas['contactsTag.list'].input,
	'contactsTag.create': endpointSchemas['contactsTag.create'].input,
	'contactsTag.get': endpointSchemas['contactsTag.get'].input,
	'contactsTag.update': endpointSchemas['contactsTag.update'].input,
	'contactsTag.remove': endpointSchemas['contactsTag.remove'].input,
	'contactsTagAction.list': endpointSchemas['contactsTagAction.list'].input,
	'contactsTagAction.create': endpointSchemas['contactsTagAction.create'].input,
	'contactsTagAction.get': endpointSchemas['contactsTagAction.get'].input,
	'contactsTagAction.remove': endpointSchemas['contactsTagAction.remove'].input,
	'contactsEnrollAction.list':
		endpointSchemas['contactsEnrollAction.list'].input,
	'contactsEnrollAction.create':
		endpointSchemas['contactsEnrollAction.create'].input,
	'contactsEnrollAction.get': endpointSchemas['contactsEnrollAction.get'].input,
	'contactsEnrollAction.remove':
		endpointSchemas['contactsEnrollAction.remove'].input,
	'contactsRunWorkflowAction.list':
		endpointSchemas['contactsRunWorkflowAction.list'].input,
	'contactsRunWorkflowAction.create':
		endpointSchemas['contactsRunWorkflowAction.create'].input,
	'contactsRunWorkflowAction.get':
		endpointSchemas['contactsRunWorkflowAction.get'].input,
	'contactsRunWorkflowAction.remove':
		endpointSchemas['contactsRunWorkflowAction.remove'].input,
	'contactsUnsubscribeAction.list':
		endpointSchemas['contactsUnsubscribeAction.list'].input,
	'contactsUnsubscribeAction.create':
		endpointSchemas['contactsUnsubscribeAction.create'].input,
	'contactsUnsubscribeAction.get':
		endpointSchemas['contactsUnsubscribeAction.get'].input,
	'contactsUnsubscribeAction.remove':
		endpointSchemas['contactsUnsubscribeAction.remove'].input,
	'contactsExportAction.list':
		endpointSchemas['contactsExportAction.list'].input,
	'contactsExportAction.create':
		endpointSchemas['contactsExportAction.create'].input,
	'contactsExportAction.get': endpointSchemas['contactsExportAction.get'].input,
	'contactsExportAction.remove':
		endpointSchemas['contactsExportAction.remove'].input,
	'community.listCommunities':
		endpointSchemas['community.listCommunities'].input,
	'community.createCommunities':
		endpointSchemas['community.createCommunities'].input,
	'community.getCommunities': endpointSchemas['community.getCommunities'].input,
	'community.updateCommunities':
		endpointSchemas['community.updateCommunities'].input,
	'communitiesSpaceGroup.list':
		endpointSchemas['communitiesSpaceGroup.list'].input,
	'communitiesSpaceGroup.create':
		endpointSchemas['communitiesSpaceGroup.create'].input,
	'communitiesSpaceGroup.get':
		endpointSchemas['communitiesSpaceGroup.get'].input,
	'communitiesSpaceGroup.update':
		endpointSchemas['communitiesSpaceGroup.update'].input,
	'communitiesSpaceGroup.remove':
		endpointSchemas['communitiesSpaceGroup.remove'].input,
	'communitiesSpace.list': endpointSchemas['communitiesSpace.list'].input,
	'communitiesSpace.create': endpointSchemas['communitiesSpace.create'].input,
	'communitiesSpace.get': endpointSchemas['communitiesSpace.get'].input,
	'communitiesSpace.update': endpointSchemas['communitiesSpace.update'].input,
	'communitiesSpace.remove': endpointSchemas['communitiesSpace.remove'].input,
	'communitiesSpacesPost.list':
		endpointSchemas['communitiesSpacesPost.list'].input,
	'communitiesSpacesPost.create':
		endpointSchemas['communitiesSpacesPost.create'].input,
	'communitiesSpacesPost.get':
		endpointSchemas['communitiesSpacesPost.get'].input,
	'communitiesSpacesPost.update':
		endpointSchemas['communitiesSpacesPost.update'].input,
	'communitiesSpacesPost.remove':
		endpointSchemas['communitiesSpacesPost.remove'].input,
	'communitiesSpacesPost.approve':
		endpointSchemas['communitiesSpacesPost.approve'].input,
	'communitiesSpacesPost.decline':
		endpointSchemas['communitiesSpacesPost.decline'].input,
	'communitiesSpacesPost.dismissReports':
		endpointSchemas['communitiesSpacesPost.dismissReports'].input,
	'communitiesSpacesPost.pin':
		endpointSchemas['communitiesSpacesPost.pin'].input,
	'communitiesSpacesPost.unpin':
		endpointSchemas['communitiesSpacesPost.unpin'].input,
	'communitiesSpacesPostComment.listCommunitiesSpacesPostsComments':
		endpointSchemas[
			'communitiesSpacesPostComment.listCommunitiesSpacesPostsComments'
		].input,
	'communitiesSpacesPostComment.createCommunitiesSpacesPostsComments':
		endpointSchemas[
			'communitiesSpacesPostComment.createCommunitiesSpacesPostsComments'
		].input,
	'communitiesSpacesPostComment.approveCommunitiesSpacesPostsComment':
		endpointSchemas[
			'communitiesSpacesPostComment.approveCommunitiesSpacesPostsComment'
		].input,
	'communitiesSpacesPostComment.declineCommunitiesSpacesPostsComment':
		endpointSchemas[
			'communitiesSpacesPostComment.declineCommunitiesSpacesPostsComment'
		].input,
	'communitiesSpacesPostComment.dismissReportsCommunitiesSpacesPostsComment':
		endpointSchemas[
			'communitiesSpacesPostComment.dismissReportsCommunitiesSpacesPostsComment'
		].input,
	'communitiesSpacesPostComment.getCommunitiesSpacesPostsComments':
		endpointSchemas[
			'communitiesSpacesPostComment.getCommunitiesSpacesPostsComments'
		].input,
	'communitiesSpacesPostComment.updateCommunitiesSpacesPostsComments':
		endpointSchemas[
			'communitiesSpacesPostComment.updateCommunitiesSpacesPostsComments'
		].input,
	'communitiesSpacesPostComment.removeCommunitiesSpacesPostsComments':
		endpointSchemas[
			'communitiesSpacesPostComment.removeCommunitiesSpacesPostsComments'
		].input,
	'communitiesSpacesPostLike.listCommunitiesSpacesPostsLikes':
		endpointSchemas['communitiesSpacesPostLike.listCommunitiesSpacesPostsLikes']
			.input,
	'communitiesSpacesPostLike.createCommunitiesSpacesPostsLikes':
		endpointSchemas[
			'communitiesSpacesPostLike.createCommunitiesSpacesPostsLikes'
		].input,
	'communitiesSpacesPostLike.removeCommunitiesSpacesPostsLikes':
		endpointSchemas[
			'communitiesSpacesPostLike.removeCommunitiesSpacesPostsLikes'
		].input,
	'communitiesSpacesPostCommentLike.listCommunitiesSpacesPostsCommentsLikes':
		endpointSchemas[
			'communitiesSpacesPostCommentLike.listCommunitiesSpacesPostsCommentsLikes'
		].input,
	'communitiesSpacesPostCommentLike.createCommunitiesSpacesPostsCommentsLikes':
		endpointSchemas[
			'communitiesSpacesPostCommentLike.createCommunitiesSpacesPostsCommentsLikes'
		].input,
	'communitiesSpacesPostCommentLike.removeCommunitiesSpacesPostsCommentsLikes':
		endpointSchemas[
			'communitiesSpacesPostCommentLike.removeCommunitiesSpacesPostsCommentsLikes'
		].input,
	'communitiesSpacesPostVideoEmbed.listCommunitiesSpacesPostsVideoEmbeds':
		endpointSchemas[
			'communitiesSpacesPostVideoEmbed.listCommunitiesSpacesPostsVideoEmbeds'
		].input,
	'communitiesSpacesPostVideoEmbed.createCommunitiesSpacesPostsVideoEmbeds':
		endpointSchemas[
			'communitiesSpacesPostVideoEmbed.createCommunitiesSpacesPostsVideoEmbeds'
		].input,
	'communitiesSpacesPostVideoEmbed.getCommunitiesSpacesPostsVideoEmbeds':
		endpointSchemas[
			'communitiesSpacesPostVideoEmbed.getCommunitiesSpacesPostsVideoEmbeds'
		].input,
	'communitiesSpacesPostVideoEmbed.removeCommunitiesSpacesPostsVideoEmbeds':
		endpointSchemas[
			'communitiesSpacesPostVideoEmbed.removeCommunitiesSpacesPostsVideoEmbeds'
		].input,
	'communitiesMembership.list':
		endpointSchemas['communitiesMembership.list'].input,
	'communitiesMembership.create':
		endpointSchemas['communitiesMembership.create'].input,
	'communitiesMembership.get':
		endpointSchemas['communitiesMembership.get'].input,
	'communitiesMembership.update':
		endpointSchemas['communitiesMembership.update'].input,
	'communitiesMembership.remove':
		endpointSchemas['communitiesMembership.remove'].input,
	'communitiesBan.list': endpointSchemas['communitiesBan.list'].input,
	'communitiesBan.create': endpointSchemas['communitiesBan.create'].input,
	'communitiesBan.get': endpointSchemas['communitiesBan.get'].input,
	'communitiesBan.remove': endpointSchemas['communitiesBan.remove'].input,
	'communitiesMembershipsBanAction.create':
		endpointSchemas['communitiesMembershipsBanAction.create'].input,
	'communitiesMembershipsBanAction.get':
		endpointSchemas['communitiesMembershipsBanAction.get'].input,
	'communitiesMembershipsAddToGroupAction.create':
		endpointSchemas['communitiesMembershipsAddToGroupAction.create'].input,
	'communitiesMembershipsAddToGroupAction.get':
		endpointSchemas['communitiesMembershipsAddToGroupAction.get'].input,
	'communitiesMembershipsRemoveFromGroupAction.create':
		endpointSchemas['communitiesMembershipsRemoveFromGroupAction.create'].input,
	'communitiesMembershipsRemoveFromGroupAction.get':
		endpointSchemas['communitiesMembershipsRemoveFromGroupAction.get'].input,
	'communitiesMembershipsExportAction.list':
		endpointSchemas['communitiesMembershipsExportAction.list'].input,
	'communitiesMembershipsExportAction.create':
		endpointSchemas['communitiesMembershipsExportAction.create'].input,
	'communitiesMembershipsExportAction.get':
		endpointSchemas['communitiesMembershipsExportAction.get'].input,
	'communitiesBansUnbanAction.create':
		endpointSchemas['communitiesBansUnbanAction.create'].input,
	'communitiesBansUnbanAction.get':
		endpointSchemas['communitiesBansUnbanAction.get'].input,
	'communitiesBansExportAction.list':
		endpointSchemas['communitiesBansExportAction.list'].input,
	'communitiesBansExportAction.create':
		endpointSchemas['communitiesBansExportAction.create'].input,
	'communitiesBansExportAction.get':
		endpointSchemas['communitiesBansExportAction.get'].input,
	'course.list': endpointSchemas['course.list'].input,
	'course.create': endpointSchemas['course.create'].input,
	'course.get': endpointSchemas['course.get'].input,
	'course.update': endpointSchemas['course.update'].input,
	'course.publish': endpointSchemas['course.publish'].input,
	'coursesEnrollment.list': endpointSchemas['coursesEnrollment.list'].input,
	'coursesEnrollment.create': endpointSchemas['coursesEnrollment.create'].input,
	'coursesEnrollment.get': endpointSchemas['coursesEnrollment.get'].input,
	'coursesEnrollment.update': endpointSchemas['coursesEnrollment.update'].input,
	'coursesSection.list': endpointSchemas['coursesSection.list'].input,
	'coursesSection.create': endpointSchemas['coursesSection.create'].input,
	'coursesSection.get': endpointSchemas['coursesSection.get'].input,
	'coursesSection.update': endpointSchemas['coursesSection.update'].input,
	'coursesSection.publish': endpointSchemas['coursesSection.publish'].input,
	'coursesLesson.list': endpointSchemas['coursesLesson.list'].input,
	'coursesLesson.create': endpointSchemas['coursesLesson.create'].input,
	'coursesLesson.get': endpointSchemas['coursesLesson.get'].input,
	'coursesLesson.update': endpointSchemas['coursesLesson.update'].input,
	'coursesLessonCompletion.list':
		endpointSchemas['coursesLessonCompletion.list'].input,
	'coursesLessonCompletion.create':
		endpointSchemas['coursesLessonCompletion.create'].input,
	'coursesLesson.publish': endpointSchemas['coursesLesson.publish'].input,
	'coursesLessonCompletion.get':
		endpointSchemas['coursesLessonCompletion.get'].input,
	'coursesLessonCompletion.remove':
		endpointSchemas['coursesLessonCompletion.remove'].input,
	'coursesSectionsPublishAction.list':
		endpointSchemas['coursesSectionsPublishAction.list'].input,
	'coursesSectionsPublishAction.create':
		endpointSchemas['coursesSectionsPublishAction.create'].input,
	'coursesSectionsPublishAction.get':
		endpointSchemas['coursesSectionsPublishAction.get'].input,
	'coursesSectionsPublishAction.remove':
		endpointSchemas['coursesSectionsPublishAction.remove'].input,
	'discount.list': endpointSchemas['discount.list'].input,
	'discount.create': endpointSchemas['discount.create'].input,
	'discount.get': endpointSchemas['discount.get'].input,
	'discount.update': endpointSchemas['discount.update'].input,
	'discount.remove': endpointSchemas['discount.remove'].input,
	'domain.list': endpointSchemas['domain.list'].input,
	'domain.get': endpointSchemas['domain.get'].input,
	'download.list': endpointSchemas['download.list'].input,
	'download.create': endpointSchemas['download.create'].input,
	'download.get': endpointSchemas['download.get'].input,
	'emailsAddress.list': endpointSchemas['emailsAddress.list'].input,
	'emailsAddress.create': endpointSchemas['emailsAddress.create'].input,
	'emailsAddress.get': endpointSchemas['emailsAddress.get'].input,
	'emailsAddress.update': endpointSchemas['emailsAddress.update'].input,
	'emailsAddress.remove': endpointSchemas['emailsAddress.remove'].input,
	'emailsBroadcast.list': endpointSchemas['emailsBroadcast.list'].input,
	'emailsBroadcast.create': endpointSchemas['emailsBroadcast.create'].input,
	'emailsBroadcast.get': endpointSchemas['emailsBroadcast.get'].input,
	'emailsBroadcast.update': endpointSchemas['emailsBroadcast.update'].input,
	'emailsBroadcast.remove': endpointSchemas['emailsBroadcast.remove'].input,
	'emailsBroadcast.resendUnopened':
		endpointSchemas['emailsBroadcast.resendUnopened'].input,
	'emailsBroadcast.sendTest': endpointSchemas['emailsBroadcast.sendTest'].input,
	'emailsBroadcastsSendAction.list':
		endpointSchemas['emailsBroadcastsSendAction.list'].input,
	'emailsBroadcastsSendAction.create':
		endpointSchemas['emailsBroadcastsSendAction.create'].input,
	'emailsBroadcast.getEmailsBroadcastStats':
		endpointSchemas['emailsBroadcast.getEmailsBroadcastStats'].input,
	'emailsBroadcast.getEmailsBroadcastSentContent':
		endpointSchemas['emailsBroadcast.getEmailsBroadcastSentContent'].input,
	'emailsBroadcastsSendAction.get':
		endpointSchemas['emailsBroadcastsSendAction.get'].input,
	'emailsBroadcastsSendAction.remove':
		endpointSchemas['emailsBroadcastsSendAction.remove'].input,
	'emailsDomain.list': endpointSchemas['emailsDomain.list'].input,
	'emailsDomain.create': endpointSchemas['emailsDomain.create'].input,
	'emailsDomain.get': endpointSchemas['emailsDomain.get'].input,
	'emailsDomain.verify': endpointSchemas['emailsDomain.verify'].input,
	'emailsSettings.get': endpointSchemas['emailsSettings.get'].input,
	'emailsSettings.update': endpointSchemas['emailsSettings.update'].input,
	'emailsTemplate.list': endpointSchemas['emailsTemplate.list'].input,
	'emailsTemplate.create': endpointSchemas['emailsTemplate.create'].input,
	'emailsTemplate.get': endpointSchemas['emailsTemplate.get'].input,
	'emailsTemplate.update': endpointSchemas['emailsTemplate.update'].input,
	'emailsTemplate.delete': endpointSchemas['emailsTemplate.delete'].input,
	'emailsTopic.list': endpointSchemas['emailsTopic.list'].input,
	'emailsTopic.create': endpointSchemas['emailsTopic.create'].input,
	'emailsTopic.get': endpointSchemas['emailsTopic.get'].input,
	'emailsTopic.update': endpointSchemas['emailsTopic.update'].input,
	'emailsTopic.archive': endpointSchemas['emailsTopic.archive'].input,
	'form.list': endpointSchemas['form.list'].input,
	'form.create': endpointSchemas['form.create'].input,
	'form.get': endpointSchemas['form.get'].input,
	'form.update': endpointSchemas['form.update'].input,
	'form.remove': endpointSchemas['form.remove'].input,
	'formsFieldSet.list': endpointSchemas['formsFieldSet.list'].input,
	'formsFieldSet.create': endpointSchemas['formsFieldSet.create'].input,
	'formsFieldSet.get': endpointSchemas['formsFieldSet.get'].input,
	'formsFieldSet.update': endpointSchemas['formsFieldSet.update'].input,
	'formsFieldSet.remove': endpointSchemas['formsFieldSet.remove'].input,
	'formsField.list': endpointSchemas['formsField.list'].input,
	'formsField.create': endpointSchemas['formsField.create'].input,
	'formsField.get': endpointSchemas['formsField.get'].input,
	'formsField.update': endpointSchemas['formsField.update'].input,
	'formsField.remove': endpointSchemas['formsField.remove'].input,
	'formsField.reorder': endpointSchemas['formsField.reorder'].input,
	'formsFieldsOption.list': endpointSchemas['formsFieldsOption.list'].input,
	'formsFieldsOption.create': endpointSchemas['formsFieldsOption.create'].input,
	'formsFieldsOption.get': endpointSchemas['formsFieldsOption.get'].input,
	'formsFieldsOption.update': endpointSchemas['formsFieldsOption.update'].input,
	'formsFieldsOption.remove': endpointSchemas['formsFieldsOption.remove'].input,
	'formsSubmission.list': endpointSchemas['formsSubmission.list'].input,
	'formsSubmission.create': endpointSchemas['formsSubmission.create'].input,
	'formsSubmission.get': endpointSchemas['formsSubmission.get'].input,
	'formsSubmission.update': endpointSchemas['formsSubmission.update'].input,
	'formsSubmission.remove': endpointSchemas['formsSubmission.remove'].input,
	'formsSubmissionsAnswer.list':
		endpointSchemas['formsSubmissionsAnswer.list'].input,
	'formsSubmissionsAnswer.create':
		endpointSchemas['formsSubmissionsAnswer.create'].input,
	'formsSubmissionsAnswer.get':
		endpointSchemas['formsSubmissionsAnswer.get'].input,
	'formsSubmissionsAnswer.update':
		endpointSchemas['formsSubmissionsAnswer.update'].input,
	'formsSubmissionsAnswer.remove':
		endpointSchemas['formsSubmissionsAnswer.remove'].input,
	'formSubmission.list': endpointSchemas['formSubmission.list'].input,
	'formSubmission.get': endpointSchemas['formSubmission.get'].input,
	'fulfillment.list': endpointSchemas['fulfillment.list'].input,
	'fulfillment.create': endpointSchemas['fulfillment.create'].input,
	'fulfillment.get': endpointSchemas['fulfillment.get'].input,
	'fulfillment.update': endpointSchemas['fulfillment.update'].input,
	'fulfillment.remove': endpointSchemas['fulfillment.remove'].input,
	'fulfillment.cancel': endpointSchemas['fulfillment.cancel'].input,
	'fulfillmentsLocation.list':
		endpointSchemas['fulfillmentsLocation.list'].input,
	'fulfillmentsLocation.create':
		endpointSchemas['fulfillmentsLocation.create'].input,
	'fulfillmentsLocation.get': endpointSchemas['fulfillmentsLocation.get'].input,
	'fulfillmentsLocation.update':
		endpointSchemas['fulfillmentsLocation.update'].input,
	'fulfillmentsLocation.remove':
		endpointSchemas['fulfillmentsLocation.remove'].input,
	'funnel.list': endpointSchemas['funnel.list'].input,
	'funnel.create': endpointSchemas['funnel.create'].input,
	'funnel.get': endpointSchemas['funnel.get'].input,
	'funnel.update': endpointSchemas['funnel.update'].input,
	'funnel.destroy': endpointSchemas['funnel.destroy'].input,
	'funnel.archive': endpointSchemas['funnel.archive'].input,
	'funnel.unarchive': endpointSchemas['funnel.unarchive'].input,
	'funnelsCloneAction.list': endpointSchemas['funnelsCloneAction.list'].input,
	'funnelsCloneAction.create':
		endpointSchemas['funnelsCloneAction.create'].input,
	'funnelsCloneAction.get': endpointSchemas['funnelsCloneAction.get'].input,
	'funnel.getFunnelStructure':
		endpointSchemas['funnel.getFunnelStructure'].input,
	'funnel.getFunnelStats': endpointSchemas['funnel.getFunnelStats'].input,
	'funnelsSplitTestStep.listFunnelSplitTestSteps':
		endpointSchemas['funnelsSplitTestStep.listFunnelSplitTestSteps'].input,
	'funnelsSplitTestStep.createFunnelSplitTestStep':
		endpointSchemas['funnelsSplitTestStep.createFunnelSplitTestStep'].input,
	'funnelsSplitTestStep.getFunnelSplitTestStep':
		endpointSchemas['funnelsSplitTestStep.getFunnelSplitTestStep'].input,
	'funnelsSplitTestStep.updateFunnelSplitTestStep':
		endpointSchemas['funnelsSplitTestStep.updateFunnelSplitTestStep'].input,
	'funnelsSplitTestStep.destroyFunnelSplitTestStep':
		endpointSchemas['funnelsSplitTestStep.destroyFunnelSplitTestStep'].input,
	'funnelsConditionalSplitStep.listFunnelConditionalSplitSteps':
		endpointSchemas[
			'funnelsConditionalSplitStep.listFunnelConditionalSplitSteps'
		].input,
	'funnelsConditionalSplitStep.createFunnelConditionalSplitStep':
		endpointSchemas[
			'funnelsConditionalSplitStep.createFunnelConditionalSplitStep'
		].input,
	'funnelsConditionalSplitStep.getFunnelConditionalSplitStep':
		endpointSchemas['funnelsConditionalSplitStep.getFunnelConditionalSplitStep']
			.input,
	'funnelsConditionalSplitStep.updateFunnelConditionalSplitStep':
		endpointSchemas[
			'funnelsConditionalSplitStep.updateFunnelConditionalSplitStep'
		].input,
	'funnelsConditionalSplitStep.destroyFunnelConditionalSplitStep':
		endpointSchemas[
			'funnelsConditionalSplitStep.destroyFunnelConditionalSplitStep'
		].input,
	'funnelsTag.list': endpointSchemas['funnelsTag.list'].input,
	'funnelsTag.create': endpointSchemas['funnelsTag.create'].input,
	'funnelsTag.get': endpointSchemas['funnelsTag.get'].input,
	'funnelsTag.update': endpointSchemas['funnelsTag.update'].input,
	'funnelsTag.remove': endpointSchemas['funnelsTag.remove'].input,
	'video.list': endpointSchemas['video.list'].input,
	'video.create': endpointSchemas['video.create'].input,
	'video.get': endpointSchemas['video.get'].input,
	'video.update': endpointSchemas['video.update'].input,
	'video.remove': endpointSchemas['video.remove'].input,
	'image.list': endpointSchemas['image.list'].input,
	'image.create': endpointSchemas['image.create'].input,
	'image.get': endpointSchemas['image.get'].input,
	'image.update': endpointSchemas['image.update'].input,
	'image.remove': endpointSchemas['image.remove'].input,
	'ordersAppliedTag.list': endpointSchemas['ordersAppliedTag.list'].input,
	'ordersAppliedTag.create': endpointSchemas['ordersAppliedTag.create'].input,
	'ordersAppliedTag.get': endpointSchemas['ordersAppliedTag.get'].input,
	'ordersAppliedTag.remove': endpointSchemas['ordersAppliedTag.remove'].input,
	'order.list': endpointSchemas['order.list'].input,
	'order.create': endpointSchemas['order.create'].input,
	'order.get': endpointSchemas['order.get'].input,
	'order.update': endpointSchemas['order.update'].input,
	'order.cancel': endpointSchemas['order.cancel'].input,
	'ordersInvoicesRestock.listRestocks':
		endpointSchemas['ordersInvoicesRestock.listRestocks'].input,
	'ordersInvoicesRestock.getRestock':
		endpointSchemas['ordersInvoicesRestock.getRestock'].input,
	'ordersInvoice.list': endpointSchemas['ordersInvoice.list'].input,
	'ordersInvoice.create': endpointSchemas['ordersInvoice.create'].input,
	'ordersInvoice.get': endpointSchemas['ordersInvoice.get'].input,
	'ordersInvoice.update': endpointSchemas['ordersInvoice.update'].input,
	'ordersInvoice.abandon': endpointSchemas['ordersInvoice.abandon'].input,
	'ordersInvoice.listWorkspace':
		endpointSchemas['ordersInvoice.listWorkspace'].input,
	'ordersTransaction.list': endpointSchemas['ordersTransaction.list'].input,
	'ordersTransaction.get': endpointSchemas['ordersTransaction.get'].input,
	'ordersTransaction.refund': endpointSchemas['ordersTransaction.refund'].input,
	'ordersLineItemsChange.preview':
		endpointSchemas['ordersLineItemsChange.preview'].input,
	'ordersLineItemsChange.perform':
		endpointSchemas['ordersLineItemsChange.perform'].input,
	'ordersTag.list': endpointSchemas['ordersTag.list'].input,
	'ordersTag.create': endpointSchemas['ordersTag.create'].input,
	'ordersTag.get': endpointSchemas['ordersTag.get'].input,
	'ordersTag.update': endpointSchemas['ordersTag.update'].input,
	'ordersTag.remove': endpointSchemas['ordersTag.remove'].input,
	'page.list': endpointSchemas['page.list'].input,
	'page.create': endpointSchemas['page.create'].input,
	'page.createExternal': endpointSchemas['page.createExternal'].input,
	'page.createCustomHtml': endpointSchemas['page.createCustomHtml'].input,
	'page.get': endpointSchemas['page.get'].input,
	'page.update': endpointSchemas['page.update'].input,
	'page.delete': endpointSchemas['page.delete'].input,
	'page.getPageCustomHtml': endpointSchemas['page.getPageCustomHtml'].input,
	'page.removeProductsFrom': endpointSchemas['page.removeProductsFrom'].input,
	'page.getPageStats': endpointSchemas['page.getPageStats'].input,
	'page.listPageElements': endpointSchemas['page.listPageElements'].input,
	'page.updatePageElements': endpointSchemas['page.updatePageElements'].input,
	'page.updatePageElement': endpointSchemas['page.updatePageElement'].input,
	'product.list': endpointSchemas['product.list'].input,
	'product.create': endpointSchemas['product.create'].input,
	'product.get': endpointSchemas['product.get'].input,
	'product.update': endpointSchemas['product.update'].input,
	'product.archive': endpointSchemas['product.archive'].input,
	'product.unarchive': endpointSchemas['product.unarchive'].input,
	'productsCollection.list': endpointSchemas['productsCollection.list'].input,
	'productsCollection.create':
		endpointSchemas['productsCollection.create'].input,
	'productsCollection.get': endpointSchemas['productsCollection.get'].input,
	'productsCollection.update':
		endpointSchemas['productsCollection.update'].input,
	'productsPrice.list': endpointSchemas['productsPrice.list'].input,
	'productsPrice.get': endpointSchemas['productsPrice.get'].input,
	'productsPrice.update': endpointSchemas['productsPrice.update'].input,
	'productsVariant.list': endpointSchemas['productsVariant.list'].input,
	'productsVariant.create': endpointSchemas['productsVariant.create'].input,
	'productsPricesChangeOption.list':
		endpointSchemas['productsPricesChangeOption.list'].input,
	'productsVariant.get': endpointSchemas['productsVariant.get'].input,
	'productsVariant.update': endpointSchemas['productsVariant.update'].input,
	'productsPrice.create': endpointSchemas['productsPrice.create'].input,
	'productsTag.list': endpointSchemas['productsTag.list'].input,
	'productsTag.create': endpointSchemas['productsTag.create'].input,
	'productsTag.get': endpointSchemas['productsTag.get'].input,
	'productsTag.update': endpointSchemas['productsTag.update'].input,
	'productsTag.remove': endpointSchemas['productsTag.remove'].input,
	'segment.list': endpointSchemas['segment.list'].input,
	'segment.create': endpointSchemas['segment.create'].input,
	'segment.get': endpointSchemas['segment.get'].input,
	'segment.update': endpointSchemas['segment.update'].input,
	'segment.remove': endpointSchemas['segment.remove'].input,
	'refineFilter.listWorkspace':
		endpointSchemas['refineFilter.listWorkspace'].input,
	'refineFilter.createWorkspace':
		endpointSchemas['refineFilter.createWorkspace'].input,
	'refineFilter.get': endpointSchemas['refineFilter.get'].input,
	'refineFilter.update': endpointSchemas['refineFilter.update'].input,
	'refineFilter.destroy': endpointSchemas['refineFilter.destroy'].input,
	'salesPipeline.list': endpointSchemas['salesPipeline.list'].input,
	'salesPipeline.create': endpointSchemas['salesPipeline.create'].input,
	'salesPipeline.get': endpointSchemas['salesPipeline.get'].input,
	'salesPipeline.update': endpointSchemas['salesPipeline.update'].input,
	'salesPipeline.remove': endpointSchemas['salesPipeline.remove'].input,
	'salesPipelinesStage.list': endpointSchemas['salesPipelinesStage.list'].input,
	'salesPipelinesStage.create':
		endpointSchemas['salesPipelinesStage.create'].input,
	'salesPipelinesStage.get': endpointSchemas['salesPipelinesStage.get'].input,
	'salesPipelinesStage.update':
		endpointSchemas['salesPipelinesStage.update'].input,
	'salesPipelinesStage.remove':
		endpointSchemas['salesPipelinesStage.remove'].input,
	'salesOpportunity.listSalesOpportunities':
		endpointSchemas['salesOpportunity.listSalesOpportunities'].input,
	'salesOpportunity.createSalesOpportunities':
		endpointSchemas['salesOpportunity.createSalesOpportunities'].input,
	'salesOpportunity.getSalesOpportunities':
		endpointSchemas['salesOpportunity.getSalesOpportunities'].input,
	'salesOpportunity.updateSalesOpportunities':
		endpointSchemas['salesOpportunity.updateSalesOpportunities'].input,
	'salesOpportunity.removeSalesOpportunities':
		endpointSchemas['salesOpportunity.removeSalesOpportunities'].input,
	'salesOpportunitiesNote.list':
		endpointSchemas['salesOpportunitiesNote.list'].input,
	'salesOpportunitiesNote.create':
		endpointSchemas['salesOpportunitiesNote.create'].input,
	'salesOpportunitiesNote.get':
		endpointSchemas['salesOpportunitiesNote.get'].input,
	'salesOpportunitiesNote.update':
		endpointSchemas['salesOpportunitiesNote.update'].input,
	'salesOpportunitiesNote.remove':
		endpointSchemas['salesOpportunitiesNote.remove'].input,
	'shippingLocationGroup.list':
		endpointSchemas['shippingLocationGroup.list'].input,
	'shippingLocationGroup.get':
		endpointSchemas['shippingLocationGroup.get'].input,
	'shippingPackage.list': endpointSchemas['shippingPackage.list'].input,
	'shippingPackage.create': endpointSchemas['shippingPackage.create'].input,
	'shippingPackage.get': endpointSchemas['shippingPackage.get'].input,
	'shippingPackage.update': endpointSchemas['shippingPackage.update'].input,
	'shippingPackage.remove': endpointSchemas['shippingPackage.remove'].input,
	'shippingProfile.list': endpointSchemas['shippingProfile.list'].input,
	'shippingProfile.create': endpointSchemas['shippingProfile.create'].input,
	'shippingProfile.get': endpointSchemas['shippingProfile.get'].input,
	'shippingProfile.update': endpointSchemas['shippingProfile.update'].input,
	'shippingProfile.remove': endpointSchemas['shippingProfile.remove'].input,
	'shippingRate.list': endpointSchemas['shippingRate.list'].input,
	'shippingRate.create': endpointSchemas['shippingRate.create'].input,
	'shippingRate.get': endpointSchemas['shippingRate.get'].input,
	'shippingRate.update': endpointSchemas['shippingRate.update'].input,
	'shippingRate.remove': endpointSchemas['shippingRate.remove'].input,
	'shippingZone.list': endpointSchemas['shippingZone.list'].input,
	'shippingZone.create': endpointSchemas['shippingZone.create'].input,
	'shippingZone.get': endpointSchemas['shippingZone.get'].input,
	'shippingZone.update': endpointSchemas['shippingZone.update'].input,
	'shippingZone.remove': endpointSchemas['shippingZone.remove'].input,
	'shippingRatesName.list': endpointSchemas['shippingRatesName.list'].input,
	'shippingRatesName.create': endpointSchemas['shippingRatesName.create'].input,
	'shippingRatesName.get': endpointSchemas['shippingRatesName.get'].input,
	'shippingRatesName.update': endpointSchemas['shippingRatesName.update'].input,
	'shippingRatesName.remove': endpointSchemas['shippingRatesName.remove'].input,
	'store.list': endpointSchemas['store.list'].input,
	'store.create': endpointSchemas['store.create'].input,
	'store.get': endpointSchemas['store.get'].input,
	'store.update': endpointSchemas['store.update'].input,
	'store.remove': endpointSchemas['store.remove'].input,
	'style.list': endpointSchemas['style.list'].input,
	'theme.list': endpointSchemas['theme.list'].input,
	'theme.get': endpointSchemas['theme.get'].input,
	'theme.update': endpointSchemas['theme.update'].input,
	'theme.setDefault': endpointSchemas['theme.setDefault'].input,
	'webhooksIncomingExternalPurchaseEndpoint.list':
		endpointSchemas['webhooksIncomingExternalPurchaseEndpoint.list'].input,
	'webhooksIncomingExternalPurchaseEndpoint.get':
		endpointSchemas['webhooksIncomingExternalPurchaseEndpoint.get'].input,
	'webhooksIncomingExternalPurchaseEndpoint.update':
		endpointSchemas['webhooksIncomingExternalPurchaseEndpoint.update'].input,
	'webhooksIncomingExternalPurchaseEndpoint.remove':
		endpointSchemas['webhooksIncomingExternalPurchaseEndpoint.remove'].input,
	'webhooksIncomingExternalPurchaseProductMapping.list':
		endpointSchemas['webhooksIncomingExternalPurchaseProductMapping.list']
			.input,
	'webhooksIncomingExternalPurchaseProductMapping.create':
		endpointSchemas['webhooksIncomingExternalPurchaseProductMapping.create']
			.input,
	'webhooksIncomingExternalPurchaseProductMapping.get':
		endpointSchemas['webhooksIncomingExternalPurchaseProductMapping.get'].input,
	'webhooksIncomingExternalPurchaseProductMapping.update':
		endpointSchemas['webhooksIncomingExternalPurchaseProductMapping.update']
			.input,
	'webhooksIncomingExternalPurchaseProductMapping.remove':
		endpointSchemas['webhooksIncomingExternalPurchaseProductMapping.remove']
			.input,
	'webhooksOutgoingEndpoint.list':
		endpointSchemas['webhooksOutgoingEndpoint.list'].input,
	'webhooksOutgoingEndpoint.create':
		endpointSchemas['webhooksOutgoingEndpoint.create'].input,
	'webhooksOutgoingEndpoint.get':
		endpointSchemas['webhooksOutgoingEndpoint.get'].input,
	'webhooksOutgoingEndpoint.update':
		endpointSchemas['webhooksOutgoingEndpoint.update'].input,
	'webhooksOutgoingEndpoint.remove':
		endpointSchemas['webhooksOutgoingEndpoint.remove'].input,
	'webhooksOutgoingEvent.list':
		endpointSchemas['webhooksOutgoingEvent.list'].input,
	'webhooksOutgoingEventType.list':
		endpointSchemas['webhooksOutgoingEventType.list'].input,
	'webhooksOutgoingEvent.get':
		endpointSchemas['webhooksOutgoingEvent.get'].input,
	'surveyWorkflow.list': endpointSchemas['surveyWorkflow.list'].input,
	'surveyWorkflow.get': endpointSchemas['surveyWorkflow.get'].input,
	'surveyWorkflowRun.listSurveyWorkflowsRuns':
		endpointSchemas['surveyWorkflowRun.listSurveyWorkflowsRuns'].input,
	'surveyWorkflowRun.getSurveyWorkflowsRuns':
		endpointSchemas['surveyWorkflowRun.getSurveyWorkflowsRuns'].input,
	'workflow.list': endpointSchemas['workflow.list'].input,
	'workflow.create': endpointSchemas['workflow.create'].input,
	'workflow.get': endpointSchemas['workflow.get'].input,
	'workflow.update': endpointSchemas['workflow.update'].input,
	'workflow.delete': endpointSchemas['workflow.delete'].input,
	'workflow.getWorkflowStructure':
		endpointSchemas['workflow.getWorkflowStructure'].input,
	'workflow.enable': endpointSchemas['workflow.enable'].input,
	'workflow.disable': endpointSchemas['workflow.disable'].input,
	'workflowsTrigger.listWorkflowTriggers':
		endpointSchemas['workflowsTrigger.listWorkflowTriggers'].input,
	'workflowsTrigger.createWorkflowTrigger':
		endpointSchemas['workflowsTrigger.createWorkflowTrigger'].input,
	'workflowsTrigger.getWorkflowTrigger':
		endpointSchemas['workflowsTrigger.getWorkflowTrigger'].input,
	'workflowsTrigger.updateWorkflowTrigger':
		endpointSchemas['workflowsTrigger.updateWorkflowTrigger'].input,
	'workflowsTrigger.deleteWorkflowTrigger':
		endpointSchemas['workflowsTrigger.deleteWorkflowTrigger'].input,
	'workflowsStep.listWorkflowSteps':
		endpointSchemas['workflowsStep.listWorkflowSteps'].input,
	'workflowsStep.createWorkflowStep':
		endpointSchemas['workflowsStep.createWorkflowStep'].input,
	'workflowsStep.getWorkflowStep':
		endpointSchemas['workflowsStep.getWorkflowStep'].input,
	'workflowsStep.updateWorkflowStep':
		endpointSchemas['workflowsStep.updateWorkflowStep'].input,
	'workflowsStep.deleteWorkflowStep':
		endpointSchemas['workflowsStep.deleteWorkflowStep'].input,
	'workflowsStep.getWorkflowStepStats':
		endpointSchemas['workflowsStep.getWorkflowStepStats'].input,
	'workflowsRun.listWorkflowRuns':
		endpointSchemas['workflowsRun.listWorkflowRuns'].input,
	'workflowsRun.createWorkflowRun':
		endpointSchemas['workflowsRun.createWorkflowRun'].input,
	'workflowsRun.getWorkflowRun':
		endpointSchemas['workflowsRun.getWorkflowRun'].input,
};
export const EndpointOutputSchemas = {
	'shippingAddress.list': endpointSchemas['shippingAddress.list'].output,
	'shippingAddress.create': endpointSchemas['shippingAddress.create'].output,
	'shippingAddress.get': endpointSchemas['shippingAddress.get'].output,
	'shippingAddress.update': endpointSchemas['shippingAddress.update'].output,
	'shippingAddress.remove': endpointSchemas['shippingAddress.remove'].output,
	'contactsBillingAddress.get':
		endpointSchemas['contactsBillingAddress.get'].output,
	'contactsBillingAddress.create':
		endpointSchemas['contactsBillingAddress.create'].output,
	'contactsBillingAddress.update':
		endpointSchemas['contactsBillingAddress.update'].output,
	'urlRedirect.list': endpointSchemas['urlRedirect.list'].output,
	'urlRedirect.create': endpointSchemas['urlRedirect.create'].output,
	'urlRedirect.get': endpointSchemas['urlRedirect.get'].output,
	'urlRedirect.update': endpointSchemas['urlRedirect.update'].output,
	'urlRedirect.remove': endpointSchemas['urlRedirect.remove'].output,
	'urlRedirect.getUrlRedirectAvailability':
		endpointSchemas['urlRedirect.getUrlRedirectAvailability'].output,
	'urlRedirect.getUrlRedirectStats':
		endpointSchemas['urlRedirect.getUrlRedirectStats'].output,
	'team.list': endpointSchemas['team.list'].output,
	'team.fetch': endpointSchemas['team.fetch'].output,
	'team.update': endpointSchemas['team.update'].output,
	'user.list': endpointSchemas['user.list'].output,
	'user.fetch': endpointSchemas['user.fetch'].output,
	'user.fetchMy': endpointSchemas['user.fetchMy'].output,
	'workspace.list': endpointSchemas['workspace.list'].output,
	'workspace.get': endpointSchemas['workspace.get'].output,
	'workspace.update': endpointSchemas['workspace.update'].output,
	'site.get': endpointSchemas['site.get'].output,
	'site.update': endpointSchemas['site.update'].output,
	'addressesCountry.listAddressesCountries':
		endpointSchemas['addressesCountry.listAddressesCountries'].output,
	'addressesCountry.getAddressesCountries':
		endpointSchemas['addressesCountry.getAddressesCountries'].output,
	'addressesRegion.listAddressesCountriesRegions':
		endpointSchemas['addressesRegion.listAddressesCountriesRegions'].output,
	'appointmentsScheduledEvent.list':
		endpointSchemas['appointmentsScheduledEvent.list'].output,
	'blog.list': endpointSchemas['blog.list'].output,
	'blog.get': endpointSchemas['blog.get'].output,
	'blog.update': endpointSchemas['blog.update'].output,
	'blogsPost.list': endpointSchemas['blogsPost.list'].output,
	'blogsPost.createBlogPost':
		endpointSchemas['blogsPost.createBlogPost'].output,
	'blogsPost.getBlogPost': endpointSchemas['blogsPost.getBlogPost'].output,
	'blogsPost.updateBlogPost':
		endpointSchemas['blogsPost.updateBlogPost'].output,
	'blogsPost.deleteBlogPost':
		endpointSchemas['blogsPost.deleteBlogPost'].output,
	'blogsTag.list': endpointSchemas['blogsTag.list'].output,
	'blogsTag.createBlogTag': endpointSchemas['blogsTag.createBlogTag'].output,
	'blogsTag.getBlogTag': endpointSchemas['blogsTag.getBlogTag'].output,
	'blogsCategory.listBlogsCategories':
		endpointSchemas['blogsCategory.listBlogsCategories'].output,
	'blogsCategory.getBlogCategory':
		endpointSchemas['blogsCategory.getBlogCategory'].output,
	'blogsAuthor.list': endpointSchemas['blogsAuthor.list'].output,
	'blogsAuthor.getBlogAuthor':
		endpointSchemas['blogsAuthor.getBlogAuthor'].output,
	'contact.list': endpointSchemas['contact.list'].output,
	'contact.create': endpointSchemas['contact.create'].output,
	'contact.get': endpointSchemas['contact.get'].output,
	'contact.update': endpointSchemas['contact.update'].output,
	'contact.remove': endpointSchemas['contact.remove'].output,
	'contact.gdprDestroy': endpointSchemas['contact.gdprDestroy'].output,
	'contact.upsert': endpointSchemas['contact.upsert'].output,
	'workspace.getWorkspaceStats':
		endpointSchemas['workspace.getWorkspaceStats'].output,
	'workspacesAttributeValue.list':
		endpointSchemas['workspacesAttributeValue.list'].output,
	'workspacesAttributeValue.get':
		endpointSchemas['workspacesAttributeValue.get'].output,
	'workspacesAttributeValue.update':
		endpointSchemas['workspacesAttributeValue.update'].output,
	'contactsFilter.generateContactFilter':
		endpointSchemas['contactsFilter.generateContactFilter'].output,
	'contactsFilter.getContactFilter':
		endpointSchemas['contactsFilter.getContactFilter'].output,
	'contactsAppliedTag.list': endpointSchemas['contactsAppliedTag.list'].output,
	'contactsAppliedTag.create':
		endpointSchemas['contactsAppliedTag.create'].output,
	'contactsEvent.list': endpointSchemas['contactsEvent.list'].output,
	'contactsEvent.get': endpointSchemas['contactsEvent.get'].output,
	'contactsEventsNote.list': endpointSchemas['contactsEventsNote.list'].output,
	'contactsEventsNote.create':
		endpointSchemas['contactsEventsNote.create'].output,
	'contactsEventsNote.get': endpointSchemas['contactsEventsNote.get'].output,
	'contactsEventsNote.update':
		endpointSchemas['contactsEventsNote.update'].output,
	'contactsEventsNote.remove':
		endpointSchemas['contactsEventsNote.remove'].output,
	'contactsUnsubscribedTopic.list':
		endpointSchemas['contactsUnsubscribedTopic.list'].output,
	'contactsUnsubscribedTopic.create':
		endpointSchemas['contactsUnsubscribedTopic.create'].output,
	'contactsUnsubscribedTopic.listWorkspace':
		endpointSchemas['contactsUnsubscribedTopic.listWorkspace'].output,
	'contactsUnsubscribedTopic.get':
		endpointSchemas['contactsUnsubscribedTopic.get'].output,
	'contactsUnsubscribedTopic.remove':
		endpointSchemas['contactsUnsubscribedTopic.remove'].output,
	'contactsSubscriptionChange.list':
		endpointSchemas['contactsSubscriptionChange.list'].output,
	'contactsSubscriptionChange.get':
		endpointSchemas['contactsSubscriptionChange.get'].output,
	'contactsAppliedTag.get': endpointSchemas['contactsAppliedTag.get'].output,
	'contactsAppliedTag.remove':
		endpointSchemas['contactsAppliedTag.remove'].output,
	'contactsTag.list': endpointSchemas['contactsTag.list'].output,
	'contactsTag.create': endpointSchemas['contactsTag.create'].output,
	'contactsTag.get': endpointSchemas['contactsTag.get'].output,
	'contactsTag.update': endpointSchemas['contactsTag.update'].output,
	'contactsTag.remove': endpointSchemas['contactsTag.remove'].output,
	'contactsTagAction.list': endpointSchemas['contactsTagAction.list'].output,
	'contactsTagAction.create':
		endpointSchemas['contactsTagAction.create'].output,
	'contactsTagAction.get': endpointSchemas['contactsTagAction.get'].output,
	'contactsTagAction.remove':
		endpointSchemas['contactsTagAction.remove'].output,
	'contactsEnrollAction.list':
		endpointSchemas['contactsEnrollAction.list'].output,
	'contactsEnrollAction.create':
		endpointSchemas['contactsEnrollAction.create'].output,
	'contactsEnrollAction.get':
		endpointSchemas['contactsEnrollAction.get'].output,
	'contactsEnrollAction.remove':
		endpointSchemas['contactsEnrollAction.remove'].output,
	'contactsRunWorkflowAction.list':
		endpointSchemas['contactsRunWorkflowAction.list'].output,
	'contactsRunWorkflowAction.create':
		endpointSchemas['contactsRunWorkflowAction.create'].output,
	'contactsRunWorkflowAction.get':
		endpointSchemas['contactsRunWorkflowAction.get'].output,
	'contactsRunWorkflowAction.remove':
		endpointSchemas['contactsRunWorkflowAction.remove'].output,
	'contactsUnsubscribeAction.list':
		endpointSchemas['contactsUnsubscribeAction.list'].output,
	'contactsUnsubscribeAction.create':
		endpointSchemas['contactsUnsubscribeAction.create'].output,
	'contactsUnsubscribeAction.get':
		endpointSchemas['contactsUnsubscribeAction.get'].output,
	'contactsUnsubscribeAction.remove':
		endpointSchemas['contactsUnsubscribeAction.remove'].output,
	'contactsExportAction.list':
		endpointSchemas['contactsExportAction.list'].output,
	'contactsExportAction.create':
		endpointSchemas['contactsExportAction.create'].output,
	'contactsExportAction.get':
		endpointSchemas['contactsExportAction.get'].output,
	'contactsExportAction.remove':
		endpointSchemas['contactsExportAction.remove'].output,
	'community.listCommunities':
		endpointSchemas['community.listCommunities'].output,
	'community.createCommunities':
		endpointSchemas['community.createCommunities'].output,
	'community.getCommunities':
		endpointSchemas['community.getCommunities'].output,
	'community.updateCommunities':
		endpointSchemas['community.updateCommunities'].output,
	'communitiesSpaceGroup.list':
		endpointSchemas['communitiesSpaceGroup.list'].output,
	'communitiesSpaceGroup.create':
		endpointSchemas['communitiesSpaceGroup.create'].output,
	'communitiesSpaceGroup.get':
		endpointSchemas['communitiesSpaceGroup.get'].output,
	'communitiesSpaceGroup.update':
		endpointSchemas['communitiesSpaceGroup.update'].output,
	'communitiesSpaceGroup.remove':
		endpointSchemas['communitiesSpaceGroup.remove'].output,
	'communitiesSpace.list': endpointSchemas['communitiesSpace.list'].output,
	'communitiesSpace.create': endpointSchemas['communitiesSpace.create'].output,
	'communitiesSpace.get': endpointSchemas['communitiesSpace.get'].output,
	'communitiesSpace.update': endpointSchemas['communitiesSpace.update'].output,
	'communitiesSpace.remove': endpointSchemas['communitiesSpace.remove'].output,
	'communitiesSpacesPost.list':
		endpointSchemas['communitiesSpacesPost.list'].output,
	'communitiesSpacesPost.create':
		endpointSchemas['communitiesSpacesPost.create'].output,
	'communitiesSpacesPost.get':
		endpointSchemas['communitiesSpacesPost.get'].output,
	'communitiesSpacesPost.update':
		endpointSchemas['communitiesSpacesPost.update'].output,
	'communitiesSpacesPost.remove':
		endpointSchemas['communitiesSpacesPost.remove'].output,
	'communitiesSpacesPost.approve':
		endpointSchemas['communitiesSpacesPost.approve'].output,
	'communitiesSpacesPost.decline':
		endpointSchemas['communitiesSpacesPost.decline'].output,
	'communitiesSpacesPost.dismissReports':
		endpointSchemas['communitiesSpacesPost.dismissReports'].output,
	'communitiesSpacesPost.pin':
		endpointSchemas['communitiesSpacesPost.pin'].output,
	'communitiesSpacesPost.unpin':
		endpointSchemas['communitiesSpacesPost.unpin'].output,
	'communitiesSpacesPostComment.listCommunitiesSpacesPostsComments':
		endpointSchemas[
			'communitiesSpacesPostComment.listCommunitiesSpacesPostsComments'
		].output,
	'communitiesSpacesPostComment.createCommunitiesSpacesPostsComments':
		endpointSchemas[
			'communitiesSpacesPostComment.createCommunitiesSpacesPostsComments'
		].output,
	'communitiesSpacesPostComment.approveCommunitiesSpacesPostsComment':
		endpointSchemas[
			'communitiesSpacesPostComment.approveCommunitiesSpacesPostsComment'
		].output,
	'communitiesSpacesPostComment.declineCommunitiesSpacesPostsComment':
		endpointSchemas[
			'communitiesSpacesPostComment.declineCommunitiesSpacesPostsComment'
		].output,
	'communitiesSpacesPostComment.dismissReportsCommunitiesSpacesPostsComment':
		endpointSchemas[
			'communitiesSpacesPostComment.dismissReportsCommunitiesSpacesPostsComment'
		].output,
	'communitiesSpacesPostComment.getCommunitiesSpacesPostsComments':
		endpointSchemas[
			'communitiesSpacesPostComment.getCommunitiesSpacesPostsComments'
		].output,
	'communitiesSpacesPostComment.updateCommunitiesSpacesPostsComments':
		endpointSchemas[
			'communitiesSpacesPostComment.updateCommunitiesSpacesPostsComments'
		].output,
	'communitiesSpacesPostComment.removeCommunitiesSpacesPostsComments':
		endpointSchemas[
			'communitiesSpacesPostComment.removeCommunitiesSpacesPostsComments'
		].output,
	'communitiesSpacesPostLike.listCommunitiesSpacesPostsLikes':
		endpointSchemas['communitiesSpacesPostLike.listCommunitiesSpacesPostsLikes']
			.output,
	'communitiesSpacesPostLike.createCommunitiesSpacesPostsLikes':
		endpointSchemas[
			'communitiesSpacesPostLike.createCommunitiesSpacesPostsLikes'
		].output,
	'communitiesSpacesPostLike.removeCommunitiesSpacesPostsLikes':
		endpointSchemas[
			'communitiesSpacesPostLike.removeCommunitiesSpacesPostsLikes'
		].output,
	'communitiesSpacesPostCommentLike.listCommunitiesSpacesPostsCommentsLikes':
		endpointSchemas[
			'communitiesSpacesPostCommentLike.listCommunitiesSpacesPostsCommentsLikes'
		].output,
	'communitiesSpacesPostCommentLike.createCommunitiesSpacesPostsCommentsLikes':
		endpointSchemas[
			'communitiesSpacesPostCommentLike.createCommunitiesSpacesPostsCommentsLikes'
		].output,
	'communitiesSpacesPostCommentLike.removeCommunitiesSpacesPostsCommentsLikes':
		endpointSchemas[
			'communitiesSpacesPostCommentLike.removeCommunitiesSpacesPostsCommentsLikes'
		].output,
	'communitiesSpacesPostVideoEmbed.listCommunitiesSpacesPostsVideoEmbeds':
		endpointSchemas[
			'communitiesSpacesPostVideoEmbed.listCommunitiesSpacesPostsVideoEmbeds'
		].output,
	'communitiesSpacesPostVideoEmbed.createCommunitiesSpacesPostsVideoEmbeds':
		endpointSchemas[
			'communitiesSpacesPostVideoEmbed.createCommunitiesSpacesPostsVideoEmbeds'
		].output,
	'communitiesSpacesPostVideoEmbed.getCommunitiesSpacesPostsVideoEmbeds':
		endpointSchemas[
			'communitiesSpacesPostVideoEmbed.getCommunitiesSpacesPostsVideoEmbeds'
		].output,
	'communitiesSpacesPostVideoEmbed.removeCommunitiesSpacesPostsVideoEmbeds':
		endpointSchemas[
			'communitiesSpacesPostVideoEmbed.removeCommunitiesSpacesPostsVideoEmbeds'
		].output,
	'communitiesMembership.list':
		endpointSchemas['communitiesMembership.list'].output,
	'communitiesMembership.create':
		endpointSchemas['communitiesMembership.create'].output,
	'communitiesMembership.get':
		endpointSchemas['communitiesMembership.get'].output,
	'communitiesMembership.update':
		endpointSchemas['communitiesMembership.update'].output,
	'communitiesMembership.remove':
		endpointSchemas['communitiesMembership.remove'].output,
	'communitiesBan.list': endpointSchemas['communitiesBan.list'].output,
	'communitiesBan.create': endpointSchemas['communitiesBan.create'].output,
	'communitiesBan.get': endpointSchemas['communitiesBan.get'].output,
	'communitiesBan.remove': endpointSchemas['communitiesBan.remove'].output,
	'communitiesMembershipsBanAction.create':
		endpointSchemas['communitiesMembershipsBanAction.create'].output,
	'communitiesMembershipsBanAction.get':
		endpointSchemas['communitiesMembershipsBanAction.get'].output,
	'communitiesMembershipsAddToGroupAction.create':
		endpointSchemas['communitiesMembershipsAddToGroupAction.create'].output,
	'communitiesMembershipsAddToGroupAction.get':
		endpointSchemas['communitiesMembershipsAddToGroupAction.get'].output,
	'communitiesMembershipsRemoveFromGroupAction.create':
		endpointSchemas['communitiesMembershipsRemoveFromGroupAction.create']
			.output,
	'communitiesMembershipsRemoveFromGroupAction.get':
		endpointSchemas['communitiesMembershipsRemoveFromGroupAction.get'].output,
	'communitiesMembershipsExportAction.list':
		endpointSchemas['communitiesMembershipsExportAction.list'].output,
	'communitiesMembershipsExportAction.create':
		endpointSchemas['communitiesMembershipsExportAction.create'].output,
	'communitiesMembershipsExportAction.get':
		endpointSchemas['communitiesMembershipsExportAction.get'].output,
	'communitiesBansUnbanAction.create':
		endpointSchemas['communitiesBansUnbanAction.create'].output,
	'communitiesBansUnbanAction.get':
		endpointSchemas['communitiesBansUnbanAction.get'].output,
	'communitiesBansExportAction.list':
		endpointSchemas['communitiesBansExportAction.list'].output,
	'communitiesBansExportAction.create':
		endpointSchemas['communitiesBansExportAction.create'].output,
	'communitiesBansExportAction.get':
		endpointSchemas['communitiesBansExportAction.get'].output,
	'course.list': endpointSchemas['course.list'].output,
	'course.create': endpointSchemas['course.create'].output,
	'course.get': endpointSchemas['course.get'].output,
	'course.update': endpointSchemas['course.update'].output,
	'course.publish': endpointSchemas['course.publish'].output,
	'coursesEnrollment.list': endpointSchemas['coursesEnrollment.list'].output,
	'coursesEnrollment.create':
		endpointSchemas['coursesEnrollment.create'].output,
	'coursesEnrollment.get': endpointSchemas['coursesEnrollment.get'].output,
	'coursesEnrollment.update':
		endpointSchemas['coursesEnrollment.update'].output,
	'coursesSection.list': endpointSchemas['coursesSection.list'].output,
	'coursesSection.create': endpointSchemas['coursesSection.create'].output,
	'coursesSection.get': endpointSchemas['coursesSection.get'].output,
	'coursesSection.update': endpointSchemas['coursesSection.update'].output,
	'coursesSection.publish': endpointSchemas['coursesSection.publish'].output,
	'coursesLesson.list': endpointSchemas['coursesLesson.list'].output,
	'coursesLesson.create': endpointSchemas['coursesLesson.create'].output,
	'coursesLesson.get': endpointSchemas['coursesLesson.get'].output,
	'coursesLesson.update': endpointSchemas['coursesLesson.update'].output,
	'coursesLessonCompletion.list':
		endpointSchemas['coursesLessonCompletion.list'].output,
	'coursesLessonCompletion.create':
		endpointSchemas['coursesLessonCompletion.create'].output,
	'coursesLesson.publish': endpointSchemas['coursesLesson.publish'].output,
	'coursesLessonCompletion.get':
		endpointSchemas['coursesLessonCompletion.get'].output,
	'coursesLessonCompletion.remove':
		endpointSchemas['coursesLessonCompletion.remove'].output,
	'coursesSectionsPublishAction.list':
		endpointSchemas['coursesSectionsPublishAction.list'].output,
	'coursesSectionsPublishAction.create':
		endpointSchemas['coursesSectionsPublishAction.create'].output,
	'coursesSectionsPublishAction.get':
		endpointSchemas['coursesSectionsPublishAction.get'].output,
	'coursesSectionsPublishAction.remove':
		endpointSchemas['coursesSectionsPublishAction.remove'].output,
	'discount.list': endpointSchemas['discount.list'].output,
	'discount.create': endpointSchemas['discount.create'].output,
	'discount.get': endpointSchemas['discount.get'].output,
	'discount.update': endpointSchemas['discount.update'].output,
	'discount.remove': endpointSchemas['discount.remove'].output,
	'domain.list': endpointSchemas['domain.list'].output,
	'domain.get': endpointSchemas['domain.get'].output,
	'download.list': endpointSchemas['download.list'].output,
	'download.create': endpointSchemas['download.create'].output,
	'download.get': endpointSchemas['download.get'].output,
	'emailsAddress.list': endpointSchemas['emailsAddress.list'].output,
	'emailsAddress.create': endpointSchemas['emailsAddress.create'].output,
	'emailsAddress.get': endpointSchemas['emailsAddress.get'].output,
	'emailsAddress.update': endpointSchemas['emailsAddress.update'].output,
	'emailsAddress.remove': endpointSchemas['emailsAddress.remove'].output,
	'emailsBroadcast.list': endpointSchemas['emailsBroadcast.list'].output,
	'emailsBroadcast.create': endpointSchemas['emailsBroadcast.create'].output,
	'emailsBroadcast.get': endpointSchemas['emailsBroadcast.get'].output,
	'emailsBroadcast.update': endpointSchemas['emailsBroadcast.update'].output,
	'emailsBroadcast.remove': endpointSchemas['emailsBroadcast.remove'].output,
	'emailsBroadcast.resendUnopened':
		endpointSchemas['emailsBroadcast.resendUnopened'].output,
	'emailsBroadcast.sendTest':
		endpointSchemas['emailsBroadcast.sendTest'].output,
	'emailsBroadcastsSendAction.list':
		endpointSchemas['emailsBroadcastsSendAction.list'].output,
	'emailsBroadcastsSendAction.create':
		endpointSchemas['emailsBroadcastsSendAction.create'].output,
	'emailsBroadcast.getEmailsBroadcastStats':
		endpointSchemas['emailsBroadcast.getEmailsBroadcastStats'].output,
	'emailsBroadcast.getEmailsBroadcastSentContent':
		endpointSchemas['emailsBroadcast.getEmailsBroadcastSentContent'].output,
	'emailsBroadcastsSendAction.get':
		endpointSchemas['emailsBroadcastsSendAction.get'].output,
	'emailsBroadcastsSendAction.remove':
		endpointSchemas['emailsBroadcastsSendAction.remove'].output,
	'emailsDomain.list': endpointSchemas['emailsDomain.list'].output,
	'emailsDomain.create': endpointSchemas['emailsDomain.create'].output,
	'emailsDomain.get': endpointSchemas['emailsDomain.get'].output,
	'emailsDomain.verify': endpointSchemas['emailsDomain.verify'].output,
	'emailsSettings.get': endpointSchemas['emailsSettings.get'].output,
	'emailsSettings.update': endpointSchemas['emailsSettings.update'].output,
	'emailsTemplate.list': endpointSchemas['emailsTemplate.list'].output,
	'emailsTemplate.create': endpointSchemas['emailsTemplate.create'].output,
	'emailsTemplate.get': endpointSchemas['emailsTemplate.get'].output,
	'emailsTemplate.update': endpointSchemas['emailsTemplate.update'].output,
	'emailsTemplate.delete': endpointSchemas['emailsTemplate.delete'].output,
	'emailsTopic.list': endpointSchemas['emailsTopic.list'].output,
	'emailsTopic.create': endpointSchemas['emailsTopic.create'].output,
	'emailsTopic.get': endpointSchemas['emailsTopic.get'].output,
	'emailsTopic.update': endpointSchemas['emailsTopic.update'].output,
	'emailsTopic.archive': endpointSchemas['emailsTopic.archive'].output,
	'form.list': endpointSchemas['form.list'].output,
	'form.create': endpointSchemas['form.create'].output,
	'form.get': endpointSchemas['form.get'].output,
	'form.update': endpointSchemas['form.update'].output,
	'form.remove': endpointSchemas['form.remove'].output,
	'formsFieldSet.list': endpointSchemas['formsFieldSet.list'].output,
	'formsFieldSet.create': endpointSchemas['formsFieldSet.create'].output,
	'formsFieldSet.get': endpointSchemas['formsFieldSet.get'].output,
	'formsFieldSet.update': endpointSchemas['formsFieldSet.update'].output,
	'formsFieldSet.remove': endpointSchemas['formsFieldSet.remove'].output,
	'formsField.list': endpointSchemas['formsField.list'].output,
	'formsField.create': endpointSchemas['formsField.create'].output,
	'formsField.get': endpointSchemas['formsField.get'].output,
	'formsField.update': endpointSchemas['formsField.update'].output,
	'formsField.remove': endpointSchemas['formsField.remove'].output,
	'formsField.reorder': endpointSchemas['formsField.reorder'].output,
	'formsFieldsOption.list': endpointSchemas['formsFieldsOption.list'].output,
	'formsFieldsOption.create':
		endpointSchemas['formsFieldsOption.create'].output,
	'formsFieldsOption.get': endpointSchemas['formsFieldsOption.get'].output,
	'formsFieldsOption.update':
		endpointSchemas['formsFieldsOption.update'].output,
	'formsFieldsOption.remove':
		endpointSchemas['formsFieldsOption.remove'].output,
	'formsSubmission.list': endpointSchemas['formsSubmission.list'].output,
	'formsSubmission.create': endpointSchemas['formsSubmission.create'].output,
	'formsSubmission.get': endpointSchemas['formsSubmission.get'].output,
	'formsSubmission.update': endpointSchemas['formsSubmission.update'].output,
	'formsSubmission.remove': endpointSchemas['formsSubmission.remove'].output,
	'formsSubmissionsAnswer.list':
		endpointSchemas['formsSubmissionsAnswer.list'].output,
	'formsSubmissionsAnswer.create':
		endpointSchemas['formsSubmissionsAnswer.create'].output,
	'formsSubmissionsAnswer.get':
		endpointSchemas['formsSubmissionsAnswer.get'].output,
	'formsSubmissionsAnswer.update':
		endpointSchemas['formsSubmissionsAnswer.update'].output,
	'formsSubmissionsAnswer.remove':
		endpointSchemas['formsSubmissionsAnswer.remove'].output,
	'formSubmission.list': endpointSchemas['formSubmission.list'].output,
	'formSubmission.get': endpointSchemas['formSubmission.get'].output,
	'fulfillment.list': endpointSchemas['fulfillment.list'].output,
	'fulfillment.create': endpointSchemas['fulfillment.create'].output,
	'fulfillment.get': endpointSchemas['fulfillment.get'].output,
	'fulfillment.update': endpointSchemas['fulfillment.update'].output,
	'fulfillment.remove': endpointSchemas['fulfillment.remove'].output,
	'fulfillment.cancel': endpointSchemas['fulfillment.cancel'].output,
	'fulfillmentsLocation.list':
		endpointSchemas['fulfillmentsLocation.list'].output,
	'fulfillmentsLocation.create':
		endpointSchemas['fulfillmentsLocation.create'].output,
	'fulfillmentsLocation.get':
		endpointSchemas['fulfillmentsLocation.get'].output,
	'fulfillmentsLocation.update':
		endpointSchemas['fulfillmentsLocation.update'].output,
	'fulfillmentsLocation.remove':
		endpointSchemas['fulfillmentsLocation.remove'].output,
	'funnel.list': endpointSchemas['funnel.list'].output,
	'funnel.create': endpointSchemas['funnel.create'].output,
	'funnel.get': endpointSchemas['funnel.get'].output,
	'funnel.update': endpointSchemas['funnel.update'].output,
	'funnel.destroy': endpointSchemas['funnel.destroy'].output,
	'funnel.archive': endpointSchemas['funnel.archive'].output,
	'funnel.unarchive': endpointSchemas['funnel.unarchive'].output,
	'funnelsCloneAction.list': endpointSchemas['funnelsCloneAction.list'].output,
	'funnelsCloneAction.create':
		endpointSchemas['funnelsCloneAction.create'].output,
	'funnelsCloneAction.get': endpointSchemas['funnelsCloneAction.get'].output,
	'funnel.getFunnelStructure':
		endpointSchemas['funnel.getFunnelStructure'].output,
	'funnel.getFunnelStats': endpointSchemas['funnel.getFunnelStats'].output,
	'funnelsSplitTestStep.listFunnelSplitTestSteps':
		endpointSchemas['funnelsSplitTestStep.listFunnelSplitTestSteps'].output,
	'funnelsSplitTestStep.createFunnelSplitTestStep':
		endpointSchemas['funnelsSplitTestStep.createFunnelSplitTestStep'].output,
	'funnelsSplitTestStep.getFunnelSplitTestStep':
		endpointSchemas['funnelsSplitTestStep.getFunnelSplitTestStep'].output,
	'funnelsSplitTestStep.updateFunnelSplitTestStep':
		endpointSchemas['funnelsSplitTestStep.updateFunnelSplitTestStep'].output,
	'funnelsSplitTestStep.destroyFunnelSplitTestStep':
		endpointSchemas['funnelsSplitTestStep.destroyFunnelSplitTestStep'].output,
	'funnelsConditionalSplitStep.listFunnelConditionalSplitSteps':
		endpointSchemas[
			'funnelsConditionalSplitStep.listFunnelConditionalSplitSteps'
		].output,
	'funnelsConditionalSplitStep.createFunnelConditionalSplitStep':
		endpointSchemas[
			'funnelsConditionalSplitStep.createFunnelConditionalSplitStep'
		].output,
	'funnelsConditionalSplitStep.getFunnelConditionalSplitStep':
		endpointSchemas['funnelsConditionalSplitStep.getFunnelConditionalSplitStep']
			.output,
	'funnelsConditionalSplitStep.updateFunnelConditionalSplitStep':
		endpointSchemas[
			'funnelsConditionalSplitStep.updateFunnelConditionalSplitStep'
		].output,
	'funnelsConditionalSplitStep.destroyFunnelConditionalSplitStep':
		endpointSchemas[
			'funnelsConditionalSplitStep.destroyFunnelConditionalSplitStep'
		].output,
	'funnelsTag.list': endpointSchemas['funnelsTag.list'].output,
	'funnelsTag.create': endpointSchemas['funnelsTag.create'].output,
	'funnelsTag.get': endpointSchemas['funnelsTag.get'].output,
	'funnelsTag.update': endpointSchemas['funnelsTag.update'].output,
	'funnelsTag.remove': endpointSchemas['funnelsTag.remove'].output,
	'video.list': endpointSchemas['video.list'].output,
	'video.create': endpointSchemas['video.create'].output,
	'video.get': endpointSchemas['video.get'].output,
	'video.update': endpointSchemas['video.update'].output,
	'video.remove': endpointSchemas['video.remove'].output,
	'image.list': endpointSchemas['image.list'].output,
	'image.create': endpointSchemas['image.create'].output,
	'image.get': endpointSchemas['image.get'].output,
	'image.update': endpointSchemas['image.update'].output,
	'image.remove': endpointSchemas['image.remove'].output,
	'ordersAppliedTag.list': endpointSchemas['ordersAppliedTag.list'].output,
	'ordersAppliedTag.create': endpointSchemas['ordersAppliedTag.create'].output,
	'ordersAppliedTag.get': endpointSchemas['ordersAppliedTag.get'].output,
	'ordersAppliedTag.remove': endpointSchemas['ordersAppliedTag.remove'].output,
	'order.list': endpointSchemas['order.list'].output,
	'order.create': endpointSchemas['order.create'].output,
	'order.get': endpointSchemas['order.get'].output,
	'order.update': endpointSchemas['order.update'].output,
	'order.cancel': endpointSchemas['order.cancel'].output,
	'ordersInvoicesRestock.listRestocks':
		endpointSchemas['ordersInvoicesRestock.listRestocks'].output,
	'ordersInvoicesRestock.getRestock':
		endpointSchemas['ordersInvoicesRestock.getRestock'].output,
	'ordersInvoice.list': endpointSchemas['ordersInvoice.list'].output,
	'ordersInvoice.create': endpointSchemas['ordersInvoice.create'].output,
	'ordersInvoice.get': endpointSchemas['ordersInvoice.get'].output,
	'ordersInvoice.update': endpointSchemas['ordersInvoice.update'].output,
	'ordersInvoice.abandon': endpointSchemas['ordersInvoice.abandon'].output,
	'ordersInvoice.listWorkspace':
		endpointSchemas['ordersInvoice.listWorkspace'].output,
	'ordersTransaction.list': endpointSchemas['ordersTransaction.list'].output,
	'ordersTransaction.get': endpointSchemas['ordersTransaction.get'].output,
	'ordersTransaction.refund':
		endpointSchemas['ordersTransaction.refund'].output,
	'ordersLineItemsChange.preview':
		endpointSchemas['ordersLineItemsChange.preview'].output,
	'ordersLineItemsChange.perform':
		endpointSchemas['ordersLineItemsChange.perform'].output,
	'ordersTag.list': endpointSchemas['ordersTag.list'].output,
	'ordersTag.create': endpointSchemas['ordersTag.create'].output,
	'ordersTag.get': endpointSchemas['ordersTag.get'].output,
	'ordersTag.update': endpointSchemas['ordersTag.update'].output,
	'ordersTag.remove': endpointSchemas['ordersTag.remove'].output,
	'page.list': endpointSchemas['page.list'].output,
	'page.create': endpointSchemas['page.create'].output,
	'page.createExternal': endpointSchemas['page.createExternal'].output,
	'page.createCustomHtml': endpointSchemas['page.createCustomHtml'].output,
	'page.get': endpointSchemas['page.get'].output,
	'page.update': endpointSchemas['page.update'].output,
	'page.delete': endpointSchemas['page.delete'].output,
	'page.getPageCustomHtml': endpointSchemas['page.getPageCustomHtml'].output,
	'page.removeProductsFrom': endpointSchemas['page.removeProductsFrom'].output,
	'page.getPageStats': endpointSchemas['page.getPageStats'].output,
	'page.listPageElements': endpointSchemas['page.listPageElements'].output,
	'page.updatePageElements': endpointSchemas['page.updatePageElements'].output,
	'page.updatePageElement': endpointSchemas['page.updatePageElement'].output,
	'product.list': endpointSchemas['product.list'].output,
	'product.create': endpointSchemas['product.create'].output,
	'product.get': endpointSchemas['product.get'].output,
	'product.update': endpointSchemas['product.update'].output,
	'product.archive': endpointSchemas['product.archive'].output,
	'product.unarchive': endpointSchemas['product.unarchive'].output,
	'productsCollection.list': endpointSchemas['productsCollection.list'].output,
	'productsCollection.create':
		endpointSchemas['productsCollection.create'].output,
	'productsCollection.get': endpointSchemas['productsCollection.get'].output,
	'productsCollection.update':
		endpointSchemas['productsCollection.update'].output,
	'productsPrice.list': endpointSchemas['productsPrice.list'].output,
	'productsPrice.get': endpointSchemas['productsPrice.get'].output,
	'productsPrice.update': endpointSchemas['productsPrice.update'].output,
	'productsVariant.list': endpointSchemas['productsVariant.list'].output,
	'productsVariant.create': endpointSchemas['productsVariant.create'].output,
	'productsPricesChangeOption.list':
		endpointSchemas['productsPricesChangeOption.list'].output,
	'productsVariant.get': endpointSchemas['productsVariant.get'].output,
	'productsVariant.update': endpointSchemas['productsVariant.update'].output,
	'productsPrice.create': endpointSchemas['productsPrice.create'].output,
	'productsTag.list': endpointSchemas['productsTag.list'].output,
	'productsTag.create': endpointSchemas['productsTag.create'].output,
	'productsTag.get': endpointSchemas['productsTag.get'].output,
	'productsTag.update': endpointSchemas['productsTag.update'].output,
	'productsTag.remove': endpointSchemas['productsTag.remove'].output,
	'segment.list': endpointSchemas['segment.list'].output,
	'segment.create': endpointSchemas['segment.create'].output,
	'segment.get': endpointSchemas['segment.get'].output,
	'segment.update': endpointSchemas['segment.update'].output,
	'segment.remove': endpointSchemas['segment.remove'].output,
	'refineFilter.listWorkspace':
		endpointSchemas['refineFilter.listWorkspace'].output,
	'refineFilter.createWorkspace':
		endpointSchemas['refineFilter.createWorkspace'].output,
	'refineFilter.get': endpointSchemas['refineFilter.get'].output,
	'refineFilter.update': endpointSchemas['refineFilter.update'].output,
	'refineFilter.destroy': endpointSchemas['refineFilter.destroy'].output,
	'salesPipeline.list': endpointSchemas['salesPipeline.list'].output,
	'salesPipeline.create': endpointSchemas['salesPipeline.create'].output,
	'salesPipeline.get': endpointSchemas['salesPipeline.get'].output,
	'salesPipeline.update': endpointSchemas['salesPipeline.update'].output,
	'salesPipeline.remove': endpointSchemas['salesPipeline.remove'].output,
	'salesPipelinesStage.list':
		endpointSchemas['salesPipelinesStage.list'].output,
	'salesPipelinesStage.create':
		endpointSchemas['salesPipelinesStage.create'].output,
	'salesPipelinesStage.get': endpointSchemas['salesPipelinesStage.get'].output,
	'salesPipelinesStage.update':
		endpointSchemas['salesPipelinesStage.update'].output,
	'salesPipelinesStage.remove':
		endpointSchemas['salesPipelinesStage.remove'].output,
	'salesOpportunity.listSalesOpportunities':
		endpointSchemas['salesOpportunity.listSalesOpportunities'].output,
	'salesOpportunity.createSalesOpportunities':
		endpointSchemas['salesOpportunity.createSalesOpportunities'].output,
	'salesOpportunity.getSalesOpportunities':
		endpointSchemas['salesOpportunity.getSalesOpportunities'].output,
	'salesOpportunity.updateSalesOpportunities':
		endpointSchemas['salesOpportunity.updateSalesOpportunities'].output,
	'salesOpportunity.removeSalesOpportunities':
		endpointSchemas['salesOpportunity.removeSalesOpportunities'].output,
	'salesOpportunitiesNote.list':
		endpointSchemas['salesOpportunitiesNote.list'].output,
	'salesOpportunitiesNote.create':
		endpointSchemas['salesOpportunitiesNote.create'].output,
	'salesOpportunitiesNote.get':
		endpointSchemas['salesOpportunitiesNote.get'].output,
	'salesOpportunitiesNote.update':
		endpointSchemas['salesOpportunitiesNote.update'].output,
	'salesOpportunitiesNote.remove':
		endpointSchemas['salesOpportunitiesNote.remove'].output,
	'shippingLocationGroup.list':
		endpointSchemas['shippingLocationGroup.list'].output,
	'shippingLocationGroup.get':
		endpointSchemas['shippingLocationGroup.get'].output,
	'shippingPackage.list': endpointSchemas['shippingPackage.list'].output,
	'shippingPackage.create': endpointSchemas['shippingPackage.create'].output,
	'shippingPackage.get': endpointSchemas['shippingPackage.get'].output,
	'shippingPackage.update': endpointSchemas['shippingPackage.update'].output,
	'shippingPackage.remove': endpointSchemas['shippingPackage.remove'].output,
	'shippingProfile.list': endpointSchemas['shippingProfile.list'].output,
	'shippingProfile.create': endpointSchemas['shippingProfile.create'].output,
	'shippingProfile.get': endpointSchemas['shippingProfile.get'].output,
	'shippingProfile.update': endpointSchemas['shippingProfile.update'].output,
	'shippingProfile.remove': endpointSchemas['shippingProfile.remove'].output,
	'shippingRate.list': endpointSchemas['shippingRate.list'].output,
	'shippingRate.create': endpointSchemas['shippingRate.create'].output,
	'shippingRate.get': endpointSchemas['shippingRate.get'].output,
	'shippingRate.update': endpointSchemas['shippingRate.update'].output,
	'shippingRate.remove': endpointSchemas['shippingRate.remove'].output,
	'shippingZone.list': endpointSchemas['shippingZone.list'].output,
	'shippingZone.create': endpointSchemas['shippingZone.create'].output,
	'shippingZone.get': endpointSchemas['shippingZone.get'].output,
	'shippingZone.update': endpointSchemas['shippingZone.update'].output,
	'shippingZone.remove': endpointSchemas['shippingZone.remove'].output,
	'shippingRatesName.list': endpointSchemas['shippingRatesName.list'].output,
	'shippingRatesName.create':
		endpointSchemas['shippingRatesName.create'].output,
	'shippingRatesName.get': endpointSchemas['shippingRatesName.get'].output,
	'shippingRatesName.update':
		endpointSchemas['shippingRatesName.update'].output,
	'shippingRatesName.remove':
		endpointSchemas['shippingRatesName.remove'].output,
	'store.list': endpointSchemas['store.list'].output,
	'store.create': endpointSchemas['store.create'].output,
	'store.get': endpointSchemas['store.get'].output,
	'store.update': endpointSchemas['store.update'].output,
	'store.remove': endpointSchemas['store.remove'].output,
	'style.list': endpointSchemas['style.list'].output,
	'theme.list': endpointSchemas['theme.list'].output,
	'theme.get': endpointSchemas['theme.get'].output,
	'theme.update': endpointSchemas['theme.update'].output,
	'theme.setDefault': endpointSchemas['theme.setDefault'].output,
	'webhooksIncomingExternalPurchaseEndpoint.list':
		endpointSchemas['webhooksIncomingExternalPurchaseEndpoint.list'].output,
	'webhooksIncomingExternalPurchaseEndpoint.get':
		endpointSchemas['webhooksIncomingExternalPurchaseEndpoint.get'].output,
	'webhooksIncomingExternalPurchaseEndpoint.update':
		endpointSchemas['webhooksIncomingExternalPurchaseEndpoint.update'].output,
	'webhooksIncomingExternalPurchaseEndpoint.remove':
		endpointSchemas['webhooksIncomingExternalPurchaseEndpoint.remove'].output,
	'webhooksIncomingExternalPurchaseProductMapping.list':
		endpointSchemas['webhooksIncomingExternalPurchaseProductMapping.list']
			.output,
	'webhooksIncomingExternalPurchaseProductMapping.create':
		endpointSchemas['webhooksIncomingExternalPurchaseProductMapping.create']
			.output,
	'webhooksIncomingExternalPurchaseProductMapping.get':
		endpointSchemas['webhooksIncomingExternalPurchaseProductMapping.get']
			.output,
	'webhooksIncomingExternalPurchaseProductMapping.update':
		endpointSchemas['webhooksIncomingExternalPurchaseProductMapping.update']
			.output,
	'webhooksIncomingExternalPurchaseProductMapping.remove':
		endpointSchemas['webhooksIncomingExternalPurchaseProductMapping.remove']
			.output,
	'webhooksOutgoingEndpoint.list':
		endpointSchemas['webhooksOutgoingEndpoint.list'].output,
	'webhooksOutgoingEndpoint.create':
		endpointSchemas['webhooksOutgoingEndpoint.create'].output,
	'webhooksOutgoingEndpoint.get':
		endpointSchemas['webhooksOutgoingEndpoint.get'].output,
	'webhooksOutgoingEndpoint.update':
		endpointSchemas['webhooksOutgoingEndpoint.update'].output,
	'webhooksOutgoingEndpoint.remove':
		endpointSchemas['webhooksOutgoingEndpoint.remove'].output,
	'webhooksOutgoingEvent.list':
		endpointSchemas['webhooksOutgoingEvent.list'].output,
	'webhooksOutgoingEventType.list':
		endpointSchemas['webhooksOutgoingEventType.list'].output,
	'webhooksOutgoingEvent.get':
		endpointSchemas['webhooksOutgoingEvent.get'].output,
	'surveyWorkflow.list': endpointSchemas['surveyWorkflow.list'].output,
	'surveyWorkflow.get': endpointSchemas['surveyWorkflow.get'].output,
	'surveyWorkflowRun.listSurveyWorkflowsRuns':
		endpointSchemas['surveyWorkflowRun.listSurveyWorkflowsRuns'].output,
	'surveyWorkflowRun.getSurveyWorkflowsRuns':
		endpointSchemas['surveyWorkflowRun.getSurveyWorkflowsRuns'].output,
	'workflow.list': endpointSchemas['workflow.list'].output,
	'workflow.create': endpointSchemas['workflow.create'].output,
	'workflow.get': endpointSchemas['workflow.get'].output,
	'workflow.update': endpointSchemas['workflow.update'].output,
	'workflow.delete': endpointSchemas['workflow.delete'].output,
	'workflow.getWorkflowStructure':
		endpointSchemas['workflow.getWorkflowStructure'].output,
	'workflow.enable': endpointSchemas['workflow.enable'].output,
	'workflow.disable': endpointSchemas['workflow.disable'].output,
	'workflowsTrigger.listWorkflowTriggers':
		endpointSchemas['workflowsTrigger.listWorkflowTriggers'].output,
	'workflowsTrigger.createWorkflowTrigger':
		endpointSchemas['workflowsTrigger.createWorkflowTrigger'].output,
	'workflowsTrigger.getWorkflowTrigger':
		endpointSchemas['workflowsTrigger.getWorkflowTrigger'].output,
	'workflowsTrigger.updateWorkflowTrigger':
		endpointSchemas['workflowsTrigger.updateWorkflowTrigger'].output,
	'workflowsTrigger.deleteWorkflowTrigger':
		endpointSchemas['workflowsTrigger.deleteWorkflowTrigger'].output,
	'workflowsStep.listWorkflowSteps':
		endpointSchemas['workflowsStep.listWorkflowSteps'].output,
	'workflowsStep.createWorkflowStep':
		endpointSchemas['workflowsStep.createWorkflowStep'].output,
	'workflowsStep.getWorkflowStep':
		endpointSchemas['workflowsStep.getWorkflowStep'].output,
	'workflowsStep.updateWorkflowStep':
		endpointSchemas['workflowsStep.updateWorkflowStep'].output,
	'workflowsStep.deleteWorkflowStep':
		endpointSchemas['workflowsStep.deleteWorkflowStep'].output,
	'workflowsStep.getWorkflowStepStats':
		endpointSchemas['workflowsStep.getWorkflowStepStats'].output,
	'workflowsRun.listWorkflowRuns':
		endpointSchemas['workflowsRun.listWorkflowRuns'].output,
	'workflowsRun.createWorkflowRun':
		endpointSchemas['workflowsRun.createWorkflowRun'].output,
	'workflowsRun.getWorkflowRun':
		endpointSchemas['workflowsRun.getWorkflowRun'].output,
};
export type ClickFunnelsOperationId = keyof typeof EndpointInputSchemas;
export type ClickFunnelsEndpointInputs = {
	[K in ClickFunnelsOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type ClickFunnelsEndpointOutputs = {
	[K in ClickFunnelsOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
