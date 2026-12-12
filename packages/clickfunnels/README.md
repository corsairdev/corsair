# @corsair-dev/clickfunnels

Manage funnels, contacts, courses, orders, products, and automations.

## Install

```bash
pnpm add @corsair-dev/clickfunnels
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addressesCountry.getAddressesCountries` | `clickfunnels.api.addressesCountry.getAddressesCountries` | `read` | Get Country for addresses country. |
| `addressesCountry.listAddressesCountries` | `clickfunnels.api.addressesCountry.listAddressesCountries` | `read` | List Countries for addresses country. |
| `addressesRegion.listAddressesCountriesRegions` | `clickfunnels.api.addressesRegion.listAddressesCountriesRegions` | `read` | List Country Regions. |
| `appointmentsScheduledEvent.list` | `clickfunnels.api.appointmentsScheduledEvent.list` | `read` | List Scheduled Events for appointments scheduledevent. |
| `blog.get` | `clickfunnels.api.blog.get` | `read` | Fetch Blog for blog. |
| `blog.list` | `clickfunnels.api.blog.list` | `read` | List Blogs for blog. |
| `blog.update` | `clickfunnels.api.blog.update` | `write` | Update Blog for blog. |
| `blogsAuthor.getBlogAuthor` | `clickfunnels.api.blogsAuthor.getBlogAuthor` | `read` | Fetch Blog Author. |
| `blogsAuthor.list` | `clickfunnels.api.blogsAuthor.list` | `read` | List Blog Authors. |
| `blogsCategory.getBlogCategory` | `clickfunnels.api.blogsCategory.getBlogCategory` | `read` | Fetch Blog Category. |
| `blogsCategory.listBlogsCategories` | `clickfunnels.api.blogsCategory.listBlogsCategories` | `read` | List Blog Categories for blogs category. |
| `blogsPost.createBlogPost` | `clickfunnels.api.blogsPost.createBlogPost` | `write` | Create Blog Post. |
| `blogsPost.deleteBlogPost` | `clickfunnels.api.blogsPost.deleteBlogPost` | `destructive` | Delete Blog Post. |
| `blogsPost.getBlogPost` | `clickfunnels.api.blogsPost.getBlogPost` | `read` | Fetch Blog Post. |
| `blogsPost.list` | `clickfunnels.api.blogsPost.list` | `read` | List Blog Posts. |
| `blogsPost.updateBlogPost` | `clickfunnels.api.blogsPost.updateBlogPost` | `write` | Update Blog Post. |
| `blogsTag.createBlogTag` | `clickfunnels.api.blogsTag.createBlogTag` | `write` | Create Blog Tag. |
| `blogsTag.getBlogTag` | `clickfunnels.api.blogsTag.getBlogTag` | `read` | Fetch Blog Tag for blogs tag. |
| `blogsTag.list` | `clickfunnels.api.blogsTag.list` | `read` | List Blog Tags for blogs tag. |
| `communitiesBan.create` | `clickfunnels.api.communitiesBan.create` | `write` | Create Ban for communities ban. |
| `communitiesBan.get` | `clickfunnels.api.communitiesBan.get` | `read` | Fetch Ban for communities ban. |
| `communitiesBan.list` | `clickfunnels.api.communitiesBan.list` | `read` | List Bans for communities ban. |
| `communitiesBan.remove` | `clickfunnels.api.communitiesBan.remove` | `destructive` | Remove Ban for communities ban. |
| `communitiesBansExportAction.create` | `clickfunnels.api.communitiesBansExportAction.create` | `write` | Create Ban Export Action for communities bans exportaction. |
| `communitiesBansExportAction.get` | `clickfunnels.api.communitiesBansExportAction.get` | `read` | Fetch Ban Export Action for communities bans exportaction. |
| `communitiesBansExportAction.list` | `clickfunnels.api.communitiesBansExportAction.list` | `read` | List Ban Export Actions for communities bans exportaction. |
| `communitiesBansUnbanAction.create` | `clickfunnels.api.communitiesBansUnbanAction.create` | `destructive` | Create Ban Unban Action for communities bans unbanaction. |
| `communitiesBansUnbanAction.get` | `clickfunnels.api.communitiesBansUnbanAction.get` | `read` | Fetch Ban Unban Action for communities bans unbanaction. |
| `communitiesMembership.create` | `clickfunnels.api.communitiesMembership.create` | `write` | Create Membership. |
| `communitiesMembership.get` | `clickfunnels.api.communitiesMembership.get` | `read` | Fetch Membership. |
| `communitiesMembership.list` | `clickfunnels.api.communitiesMembership.list` | `read` | List Memberships. |
| `communitiesMembership.remove` | `clickfunnels.api.communitiesMembership.remove` | `destructive` | Remove Membership. |
| `communitiesMembership.update` | `clickfunnels.api.communitiesMembership.update` | `write` | Update Membership. |
| `communitiesMembershipsAddToGroupAction.create` | `clickfunnels.api.communitiesMembershipsAddToGroupAction.create` | `write` | Create Membership Add-To-Group Action for communities memberships addtogroupaction. |
| `communitiesMembershipsAddToGroupAction.get` | `clickfunnels.api.communitiesMembershipsAddToGroupAction.get` | `read` | Fetch Membership Add-To-Group Action for communities memberships addtogroupaction. |
| `communitiesMembershipsBanAction.create` | `clickfunnels.api.communitiesMembershipsBanAction.create` | `destructive` | Create Membership Ban Action for communities memberships banaction. |
| `communitiesMembershipsBanAction.get` | `clickfunnels.api.communitiesMembershipsBanAction.get` | `read` | Fetch Membership Ban Action for communities memberships banaction. |
| `communitiesMembershipsExportAction.create` | `clickfunnels.api.communitiesMembershipsExportAction.create` | `write` | Create Membership Export Action for communities memberships exportaction. |
| `communitiesMembershipsExportAction.get` | `clickfunnels.api.communitiesMembershipsExportAction.get` | `read` | Fetch Membership Export Action for communities memberships exportaction. |
| `communitiesMembershipsExportAction.list` | `clickfunnels.api.communitiesMembershipsExportAction.list` | `read` | List Membership Export Actions for communities memberships exportaction. |
| `communitiesMembershipsRemoveFromGroupAction.create` | `clickfunnels.api.communitiesMembershipsRemoveFromGroupAction.create` | `destructive` | Create Membership Remove-From-Group Action for communities memberships removefromgroupaction. |
| `communitiesMembershipsRemoveFromGroupAction.get` | `clickfunnels.api.communitiesMembershipsRemoveFromGroupAction.get` | `read` | Fetch Membership Remove-From-Group Action for communities memberships removefromgroupaction. |
| `communitiesSpace.create` | `clickfunnels.api.communitiesSpace.create` | `write` | Create Space for communities space. |
| `communitiesSpace.get` | `clickfunnels.api.communitiesSpace.get` | `read` | Fetch Space for communities space. |
| `communitiesSpace.list` | `clickfunnels.api.communitiesSpace.list` | `read` | List Spaces for communities space. |
| `communitiesSpace.remove` | `clickfunnels.api.communitiesSpace.remove` | `destructive` | Remove Space for communities space. |
| `communitiesSpace.update` | `clickfunnels.api.communitiesSpace.update` | `write` | Update Space for communities space. |
| `communitiesSpaceGroup.create` | `clickfunnels.api.communitiesSpaceGroup.create` | `write` | Create Space Group for communities spacegroup. |
| `communitiesSpaceGroup.get` | `clickfunnels.api.communitiesSpaceGroup.get` | `read` | Fetch Space Group for communities spacegroup. |
| `communitiesSpaceGroup.list` | `clickfunnels.api.communitiesSpaceGroup.list` | `read` | List Space Groups for communities spacegroup. |
| `communitiesSpaceGroup.remove` | `clickfunnels.api.communitiesSpaceGroup.remove` | `destructive` | Remove Space Group for communities spacegroup. |
| `communitiesSpaceGroup.update` | `clickfunnels.api.communitiesSpaceGroup.update` | `write` | Update Space Group for communities spacegroup. |
| `communitiesSpacesPost.approve` | `clickfunnels.api.communitiesSpacesPost.approve` | `write` | Approve Post for communities spaces post. |
| `communitiesSpacesPost.create` | `clickfunnels.api.communitiesSpacesPost.create` | `write` | Create Post for communities spaces post. |
| `communitiesSpacesPost.decline` | `clickfunnels.api.communitiesSpacesPost.decline` | `destructive` | Decline Post for communities spaces post. |
| `communitiesSpacesPost.dismissReports` | `clickfunnels.api.communitiesSpacesPost.dismissReports` | `write` | Dismiss Reports on Post. |
| `communitiesSpacesPost.get` | `clickfunnels.api.communitiesSpacesPost.get` | `read` | Fetch Post for communities spaces post. |
| `communitiesSpacesPost.list` | `clickfunnels.api.communitiesSpacesPost.list` | `read` | List Posts for communities spaces post. |
| `communitiesSpacesPost.pin` | `clickfunnels.api.communitiesSpacesPost.pin` | `write` | Pin Post for communities spaces post. |
| `communitiesSpacesPost.remove` | `clickfunnels.api.communitiesSpacesPost.remove` | `destructive` | Remove Post for communities spaces post. |
| `communitiesSpacesPost.unpin` | `clickfunnels.api.communitiesSpacesPost.unpin` | `write` | Unpin Post for communities spaces post. |
| `communitiesSpacesPost.update` | `clickfunnels.api.communitiesSpacesPost.update` | `write` | Update Post for communities spaces post. |
| `communitiesSpacesPostComment.approveCommunitiesSpacesPostsComment` | `clickfunnels.api.communitiesSpacesPostComment.approveCommunitiesSpacesPostsComment` | `write` | Approve Comment. |
| `communitiesSpacesPostComment.createCommunitiesSpacesPostsComments` | `clickfunnels.api.communitiesSpacesPostComment.createCommunitiesSpacesPostsComments` | `write` | Create Comment for communities spaces post comment. |
| `communitiesSpacesPostComment.declineCommunitiesSpacesPostsComment` | `clickfunnels.api.communitiesSpacesPostComment.declineCommunitiesSpacesPostsComment` | `destructive` | Decline Comment. |
| `communitiesSpacesPostComment.dismissReportsCommunitiesSpacesPostsComment` | `clickfunnels.api.communitiesSpacesPostComment.dismissReportsCommunitiesSpacesPostsComment` | `write` | Dismiss Comment Reports. |
| `communitiesSpacesPostComment.getCommunitiesSpacesPostsComments` | `clickfunnels.api.communitiesSpacesPostComment.getCommunitiesSpacesPostsComments` | `read` | Fetch Comment for communities spaces post comment. |
| `communitiesSpacesPostComment.listCommunitiesSpacesPostsComments` | `clickfunnels.api.communitiesSpacesPostComment.listCommunitiesSpacesPostsComments` | `read` | List Comments for communities spaces post comment. |
| `communitiesSpacesPostComment.removeCommunitiesSpacesPostsComments` | `clickfunnels.api.communitiesSpacesPostComment.removeCommunitiesSpacesPostsComments` | `destructive` | Remove Comment for communities spaces post comment. |
| `communitiesSpacesPostComment.updateCommunitiesSpacesPostsComments` | `clickfunnels.api.communitiesSpacesPostComment.updateCommunitiesSpacesPostsComments` | `write` | Update Comment for communities spaces post comment. |
| `communitiesSpacesPostCommentLike.createCommunitiesSpacesPostsCommentsLikes` | `clickfunnels.api.communitiesSpacesPostCommentLike.createCommunitiesSpacesPostsCommentsLikes` | `write` | Create Comment Like. |
| `communitiesSpacesPostCommentLike.listCommunitiesSpacesPostsCommentsLikes` | `clickfunnels.api.communitiesSpacesPostCommentLike.listCommunitiesSpacesPostsCommentsLikes` | `read` | List Comment Likes. |
| `communitiesSpacesPostCommentLike.removeCommunitiesSpacesPostsCommentsLikes` | `clickfunnels.api.communitiesSpacesPostCommentLike.removeCommunitiesSpacesPostsCommentsLikes` | `destructive` | Remove Comment Like. |
| `communitiesSpacesPostLike.createCommunitiesSpacesPostsLikes` | `clickfunnels.api.communitiesSpacesPostLike.createCommunitiesSpacesPostsLikes` | `write` | Create Post Like. |
| `communitiesSpacesPostLike.listCommunitiesSpacesPostsLikes` | `clickfunnels.api.communitiesSpacesPostLike.listCommunitiesSpacesPostsLikes` | `read` | List Post Likes. |
| `communitiesSpacesPostLike.removeCommunitiesSpacesPostsLikes` | `clickfunnels.api.communitiesSpacesPostLike.removeCommunitiesSpacesPostsLikes` | `destructive` | Remove Post Like. |
| `communitiesSpacesPostVideoEmbed.createCommunitiesSpacesPostsVideoEmbeds` | `clickfunnels.api.communitiesSpacesPostVideoEmbed.createCommunitiesSpacesPostsVideoEmbeds` | `write` | Create Video Embed for communities spaces post videoembed. |
| `communitiesSpacesPostVideoEmbed.getCommunitiesSpacesPostsVideoEmbeds` | `clickfunnels.api.communitiesSpacesPostVideoEmbed.getCommunitiesSpacesPostsVideoEmbeds` | `read` | Fetch Video Embed for communities spaces post videoembed. |
| `communitiesSpacesPostVideoEmbed.listCommunitiesSpacesPostsVideoEmbeds` | `clickfunnels.api.communitiesSpacesPostVideoEmbed.listCommunitiesSpacesPostsVideoEmbeds` | `read` | List Video Embeds for communities spaces post videoembed. |
| `communitiesSpacesPostVideoEmbed.removeCommunitiesSpacesPostsVideoEmbeds` | `clickfunnels.api.communitiesSpacesPostVideoEmbed.removeCommunitiesSpacesPostsVideoEmbeds` | `destructive` | Remove Video Embed for communities spaces post videoembed. |
| `community.createCommunities` | `clickfunnels.api.community.createCommunities` | `write` | Create Community. |
| `community.getCommunities` | `clickfunnels.api.community.getCommunities` | `read` | Fetch Community. |
| `community.listCommunities` | `clickfunnels.api.community.listCommunities` | `read` | List Communities for community. |
| `community.updateCommunities` | `clickfunnels.api.community.updateCommunities` | `write` | Update Community. |
| `contact.create` | `clickfunnels.api.contact.create` | `write` | Create Contact for contact. |
| `contact.gdprDestroy` | `clickfunnels.api.contact.gdprDestroy` | `destructive` | Redact Contact for contact. |
| `contact.get` | `clickfunnels.api.contact.get` | `read` | Fetch Contact for contact. |
| `contact.list` | `clickfunnels.api.contact.list` | `read` | List Contacts for contact. |
| `contact.remove` | `clickfunnels.api.contact.remove` | `destructive` | Remove Contact for contact. |
| `contact.update` | `clickfunnels.api.contact.update` | `write` | Update Contact for contact. |
| `contact.upsert` | `clickfunnels.api.contact.upsert` | `write` | Upsert a Contact. |
| `contactsAppliedTag.create` | `clickfunnels.api.contactsAppliedTag.create` | `write` | Create Applied Tag for contacts appliedtag. |
| `contactsAppliedTag.get` | `clickfunnels.api.contactsAppliedTag.get` | `read` | Fetch Applied Tag for contacts appliedtag. |
| `contactsAppliedTag.list` | `clickfunnels.api.contactsAppliedTag.list` | `read` | List Applied Tags for contacts appliedtag. |
| `contactsAppliedTag.remove` | `clickfunnels.api.contactsAppliedTag.remove` | `destructive` | Remove Applied Tag for contacts appliedtag. |
| `contactsBillingAddress.create` | `clickfunnels.api.contactsBillingAddress.create` | `write` | Create contact billing address for contacts billingaddress. |
| `contactsBillingAddress.get` | `clickfunnels.api.contactsBillingAddress.get` | `read` | Get contact billing address for contacts billingaddress. |
| `contactsBillingAddress.update` | `clickfunnels.api.contactsBillingAddress.update` | `write` | Update contact billing address for contacts billingaddress. |
| `contactsEnrollAction.create` | `clickfunnels.api.contactsEnrollAction.create` | `destructive` | Enroll selected contacts in courses or sections, which can send enrollment emails. |
| `contactsEnrollAction.get` | `clickfunnels.api.contactsEnrollAction.get` | `read` | Fetch Enroll Action for contacts enrollaction. |
| `contactsEnrollAction.list` | `clickfunnels.api.contactsEnrollAction.list` | `read` | List Enroll Actions for contacts enrollaction. |
| `contactsEnrollAction.remove` | `clickfunnels.api.contactsEnrollAction.remove` | `destructive` | Remove Enroll Action for contacts enrollaction. |
| `contactsEvent.get` | `clickfunnels.api.contactsEvent.get` | `read` | Fetch Contact Event. |
| `contactsEvent.list` | `clickfunnels.api.contactsEvent.list` | `read` | List Contact Events. |
| `contactsEventsNote.create` | `clickfunnels.api.contactsEventsNote.create` | `write` | Create Contact Activity Note. |
| `contactsEventsNote.get` | `clickfunnels.api.contactsEventsNote.get` | `read` | Fetch Contact Activity Note. |
| `contactsEventsNote.list` | `clickfunnels.api.contactsEventsNote.list` | `read` | List Contact Activity Notes. |
| `contactsEventsNote.remove` | `clickfunnels.api.contactsEventsNote.remove` | `destructive` | Delete Contact Activity Note. |
| `contactsEventsNote.update` | `clickfunnels.api.contactsEventsNote.update` | `write` | Update Contact Activity Note. |
| `contactsExportAction.create` | `clickfunnels.api.contactsExportAction.create` | `write` | Create Export Action for contacts exportaction. |
| `contactsExportAction.get` | `clickfunnels.api.contactsExportAction.get` | `read` | Fetch Export Action for contacts exportaction. |
| `contactsExportAction.list` | `clickfunnels.api.contactsExportAction.list` | `read` | List Export Actions for contacts exportaction. |
| `contactsExportAction.remove` | `clickfunnels.api.contactsExportAction.remove` | `destructive` | Remove Export Action for contacts exportaction. |
| `contactsFilter.generateContactFilter` | `clickfunnels.api.contactsFilter.generateContactFilter` | `write` | Generate a Contact Filter. |
| `contactsFilter.getContactFilter` | `clickfunnels.api.contactsFilter.getContactFilter` | `read` | Get a Contact Filter. |
| `contactsRunWorkflowAction.create` | `clickfunnels.api.contactsRunWorkflowAction.create` | `destructive` | Create Run Workflow Action for contacts runworkflowaction. |
| `contactsRunWorkflowAction.get` | `clickfunnels.api.contactsRunWorkflowAction.get` | `read` | Fetch Run Workflow Action for contacts runworkflowaction. |
| `contactsRunWorkflowAction.list` | `clickfunnels.api.contactsRunWorkflowAction.list` | `read` | List Run Workflow Actions for contacts runworkflowaction. |
| `contactsRunWorkflowAction.remove` | `clickfunnels.api.contactsRunWorkflowAction.remove` | `destructive` | Remove Run Workflow Action for contacts runworkflowaction. |
| `contactsSubscriptionChange.get` | `clickfunnels.api.contactsSubscriptionChange.get` | `read` | Fetch Contact Subscription Change for contacts subscriptionchange. |
| `contactsSubscriptionChange.list` | `clickfunnels.api.contactsSubscriptionChange.list` | `read` | List Contact Subscription Changes for contacts subscriptionchange. |
| `contactsTag.create` | `clickfunnels.api.contactsTag.create` | `write` | Create Tag for contacts tag. |
| `contactsTag.get` | `clickfunnels.api.contactsTag.get` | `read` | Fetch Tag for contacts tag. |
| `contactsTag.list` | `clickfunnels.api.contactsTag.list` | `read` | List Tags for contacts tag. |
| `contactsTag.remove` | `clickfunnels.api.contactsTag.remove` | `destructive` | Remove Tag for contacts tag. |
| `contactsTag.update` | `clickfunnels.api.contactsTag.update` | `write` | Update Tag for contacts tag. |
| `contactsTagAction.create` | `clickfunnels.api.contactsTagAction.create` | `write` | Create Tag Action for contacts tagaction. |
| `contactsTagAction.get` | `clickfunnels.api.contactsTagAction.get` | `read` | Fetch Tag Action for contacts tagaction. |
| `contactsTagAction.list` | `clickfunnels.api.contactsTagAction.list` | `read` | List Tag Actions for contacts tagaction. |
| `contactsTagAction.remove` | `clickfunnels.api.contactsTagAction.remove` | `destructive` | Remove Tag Action for contacts tagaction. |
| `contactsUnsubscribeAction.create` | `clickfunnels.api.contactsUnsubscribeAction.create` | `destructive` | Create Unsubscribe Action for contacts unsubscribeaction. |
| `contactsUnsubscribeAction.get` | `clickfunnels.api.contactsUnsubscribeAction.get` | `read` | Fetch Unsubscribe Action for contacts unsubscribeaction. |
| `contactsUnsubscribeAction.list` | `clickfunnels.api.contactsUnsubscribeAction.list` | `read` | List Unsubscribe Actions for contacts unsubscribeaction. |
| `contactsUnsubscribeAction.remove` | `clickfunnels.api.contactsUnsubscribeAction.remove` | `destructive` | Remove Unsubscribe Action for contacts unsubscribeaction. |
| `contactsUnsubscribedTopic.create` | `clickfunnels.api.contactsUnsubscribedTopic.create` | `destructive` | Opt a Contact out of a Topic for contacts unsubscribedtopic. |
| `contactsUnsubscribedTopic.get` | `clickfunnels.api.contactsUnsubscribedTopic.get` | `read` | Fetch Contact Topic Opt-out for contacts unsubscribedtopic. |
| `contactsUnsubscribedTopic.list` | `clickfunnels.api.contactsUnsubscribedTopic.list` | `read` | List Contact Topic Opt-outs for contacts unsubscribedtopic. |
| `contactsUnsubscribedTopic.listWorkspace` | `clickfunnels.api.contactsUnsubscribedTopic.listWorkspace` | `read` | List Workspace Contact Topic Opt-outs for contacts unsubscribedtopic. |
| `contactsUnsubscribedTopic.remove` | `clickfunnels.api.contactsUnsubscribedTopic.remove` | `destructive` | Resubscribe a Contact to a Topic for contacts unsubscribedtopic. |
| `course.create` | `clickfunnels.api.course.create` | `write` | Create Course for course. |
| `course.get` | `clickfunnels.api.course.get` | `read` | Fetch Course for course. |
| `course.list` | `clickfunnels.api.course.list` | `read` | List Courses for course. |
| `course.publish` | `clickfunnels.api.course.publish` | `destructive` | Publish Course for course. |
| `course.update` | `clickfunnels.api.course.update` | `write` | Update Course for course. |
| `coursesEnrollment.create` | `clickfunnels.api.coursesEnrollment.create` | `destructive` | Enroll a contact in a course, which can send an enrollment email. |
| `coursesEnrollment.get` | `clickfunnels.api.coursesEnrollment.get` | `read` | Fetch Enrollment. |
| `coursesEnrollment.list` | `clickfunnels.api.coursesEnrollment.list` | `read` | List Enrollments. |
| `coursesEnrollment.update` | `clickfunnels.api.coursesEnrollment.update` | `write` | Update Enrollment. |
| `coursesLesson.create` | `clickfunnels.api.coursesLesson.create` | `write` | Create Lesson for courses lesson. |
| `coursesLesson.get` | `clickfunnels.api.coursesLesson.get` | `read` | Fetch Lesson for courses lesson. |
| `coursesLesson.list` | `clickfunnels.api.coursesLesson.list` | `read` | List Lessons for courses lesson. |
| `coursesLesson.publish` | `clickfunnels.api.coursesLesson.publish` | `destructive` | Publish Lesson for courses lesson. |
| `coursesLesson.update` | `clickfunnels.api.coursesLesson.update` | `write` | Update Lesson for courses lesson. |
| `coursesLessonCompletion.create` | `clickfunnels.api.coursesLessonCompletion.create` | `write` | Create Lesson Completion for courses lessoncompletion. |
| `coursesLessonCompletion.get` | `clickfunnels.api.coursesLessonCompletion.get` | `read` | Fetch Lesson Completion for courses lessoncompletion. |
| `coursesLessonCompletion.list` | `clickfunnels.api.coursesLessonCompletion.list` | `read` | List Lesson Completions for courses lessoncompletion. |
| `coursesLessonCompletion.remove` | `clickfunnels.api.coursesLessonCompletion.remove` | `destructive` | Remove Lesson Completion for courses lessoncompletion. |
| `coursesSection.create` | `clickfunnels.api.coursesSection.create` | `write` | Create Section for courses section. |
| `coursesSection.get` | `clickfunnels.api.coursesSection.get` | `read` | Fetch Section for courses section. |
| `coursesSection.list` | `clickfunnels.api.coursesSection.list` | `read` | List Sections for courses section. |
| `coursesSection.publish` | `clickfunnels.api.coursesSection.publish` | `destructive` | Publish Section. |
| `coursesSection.update` | `clickfunnels.api.coursesSection.update` | `write` | Update Section for courses section. |
| `coursesSectionsPublishAction.create` | `clickfunnels.api.coursesSectionsPublishAction.create` | `destructive` | Create Publish Action for courses sections publishaction. |
| `coursesSectionsPublishAction.get` | `clickfunnels.api.coursesSectionsPublishAction.get` | `read` | Fetch Publish Action for courses sections publishaction. |
| `coursesSectionsPublishAction.list` | `clickfunnels.api.coursesSectionsPublishAction.list` | `read` | List Publish Actions for courses sections publishaction. |
| `coursesSectionsPublishAction.remove` | `clickfunnels.api.coursesSectionsPublishAction.remove` | `destructive` | Remove Publish Action for courses sections publishaction. |
| `discount.create` | `clickfunnels.api.discount.create` | `write` | Create Discount. |
| `discount.get` | `clickfunnels.api.discount.get` | `read` | Fetch Discount for discount. |
| `discount.list` | `clickfunnels.api.discount.list` | `read` | List Discounts for discount. |
| `discount.remove` | `clickfunnels.api.discount.remove` | `destructive` | Remove Discount. |
| `discount.update` | `clickfunnels.api.discount.update` | `write` | Update Discount. |
| `domain.get` | `clickfunnels.api.domain.get` | `read` | Fetch Domain for domain. |
| `domain.list` | `clickfunnels.api.domain.list` | `read` | List Domains for domain. |
| `download.create` | `clickfunnels.api.download.create` | `write` | Create Download. |
| `download.get` | `clickfunnels.api.download.get` | `read` | Fetch Download for download. |
| `download.list` | `clickfunnels.api.download.list` | `read` | List Downloads for download. |
| `emailsAddress.create` | `clickfunnels.api.emailsAddress.create` | `write` | Create Email Address. |
| `emailsAddress.get` | `clickfunnels.api.emailsAddress.get` | `read` | Get Email Address. |
| `emailsAddress.list` | `clickfunnels.api.emailsAddress.list` | `read` | List Email Addresses. |
| `emailsAddress.remove` | `clickfunnels.api.emailsAddress.remove` | `destructive` | Archive Email Address. |
| `emailsAddress.update` | `clickfunnels.api.emailsAddress.update` | `write` | Update Email Address. |
| `emailsBroadcast.create` | `clickfunnels.api.emailsBroadcast.create` | `destructive` | Create Email Broadcast. |
| `emailsBroadcast.get` | `clickfunnels.api.emailsBroadcast.get` | `read` | Fetch Email Broadcast. |
| `emailsBroadcast.getEmailsBroadcastSentContent` | `clickfunnels.api.emailsBroadcast.getEmailsBroadcastSentContent` | `read` | Fetch Email Broadcast Sent Content. |
| `emailsBroadcast.getEmailsBroadcastStats` | `clickfunnels.api.emailsBroadcast.getEmailsBroadcastStats` | `read` | Fetch Email Broadcast Stats. |
| `emailsBroadcast.list` | `clickfunnels.api.emailsBroadcast.list` | `read` | List Email Broadcasts. |
| `emailsBroadcast.remove` | `clickfunnels.api.emailsBroadcast.remove` | `destructive` | Delete Email Broadcast. |
| `emailsBroadcast.resendUnopened` | `clickfunnels.api.emailsBroadcast.resendUnopened` | `destructive` | Create Resend-to-Unopened Draft for emails broadcast. |
| `emailsBroadcast.sendTest` | `clickfunnels.api.emailsBroadcast.sendTest` | `destructive` | Send Test Email Broadcast. |
| `emailsBroadcast.update` | `clickfunnels.api.emailsBroadcast.update` | `destructive` | Update Email Broadcast. |
| `emailsBroadcastsSendAction.create` | `clickfunnels.api.emailsBroadcastsSendAction.create` | `destructive` | Create Send Action for emails broadcasts sendaction. |
| `emailsBroadcastsSendAction.get` | `clickfunnels.api.emailsBroadcastsSendAction.get` | `read` | Fetch Send Action for emails broadcasts sendaction. |
| `emailsBroadcastsSendAction.list` | `clickfunnels.api.emailsBroadcastsSendAction.list` | `read` | List Send Actions for emails broadcasts sendaction. |
| `emailsBroadcastsSendAction.remove` | `clickfunnels.api.emailsBroadcastsSendAction.remove` | `destructive` | Remove Send Action for emails broadcasts sendaction. |
| `emailsDomain.create` | `clickfunnels.api.emailsDomain.create` | `write` | Create Email Domain. |
| `emailsDomain.get` | `clickfunnels.api.emailsDomain.get` | `read` | Get Email Domain. |
| `emailsDomain.list` | `clickfunnels.api.emailsDomain.list` | `read` | List Email Domains. |
| `emailsDomain.verify` | `clickfunnels.api.emailsDomain.verify` | `write` | Verify Email Domain. |
| `emailsSettings.get` | `clickfunnels.api.emailsSettings.get` | `read` | Get Email Settings. |
| `emailsSettings.update` | `clickfunnels.api.emailsSettings.update` | `write` | Update Email Settings. |
| `emailsTemplate.create` | `clickfunnels.api.emailsTemplate.create` | `write` | Create Email Template. |
| `emailsTemplate.delete` | `clickfunnels.api.emailsTemplate.delete` | `destructive` | Delete Email Template. |
| `emailsTemplate.get` | `clickfunnels.api.emailsTemplate.get` | `read` | Fetch Email Template. |
| `emailsTemplate.list` | `clickfunnels.api.emailsTemplate.list` | `read` | List Email Templates. |
| `emailsTemplate.update` | `clickfunnels.api.emailsTemplate.update` | `write` | Update Email Template. |
| `emailsTopic.archive` | `clickfunnels.api.emailsTopic.archive` | `destructive` | Archive Email Topic. |
| `emailsTopic.create` | `clickfunnels.api.emailsTopic.create` | `write` | Create Email Topic. |
| `emailsTopic.get` | `clickfunnels.api.emailsTopic.get` | `read` | Fetch Email Topic. |
| `emailsTopic.list` | `clickfunnels.api.emailsTopic.list` | `read` | List Email Topics. |
| `emailsTopic.update` | `clickfunnels.api.emailsTopic.update` | `write` | Update Email Topic. |
| `form.create` | `clickfunnels.api.form.create` | `write` | Create Form for form. |
| `form.get` | `clickfunnels.api.form.get` | `read` | Fetch Form for form. |
| `form.list` | `clickfunnels.api.form.list` | `read` | List Forms for form. |
| `form.remove` | `clickfunnels.api.form.remove` | `destructive` | Remove Form for form. |
| `form.update` | `clickfunnels.api.form.update` | `write` | Update Form for form. |
| `formsField.create` | `clickfunnels.api.formsField.create` | `write` | Create Field for forms field. |
| `formsField.get` | `clickfunnels.api.formsField.get` | `read` | Fetch Field for forms field. |
| `formsField.list` | `clickfunnels.api.formsField.list` | `read` | List Fields for forms field. |
| `formsField.remove` | `clickfunnels.api.formsField.remove` | `destructive` | Remove Field for forms field. |
| `formsField.reorder` | `clickfunnels.api.formsField.reorder` | `destructive` | Reorder Fields for forms field. |
| `formsField.update` | `clickfunnels.api.formsField.update` | `write` | Update Field for forms field. |
| `formsFieldSet.create` | `clickfunnels.api.formsFieldSet.create` | `write` | Create Field Set for forms fieldset. |
| `formsFieldSet.get` | `clickfunnels.api.formsFieldSet.get` | `read` | Fetch Field Set for forms fieldset. |
| `formsFieldSet.list` | `clickfunnels.api.formsFieldSet.list` | `read` | List Field Sets for forms fieldset. |
| `formsFieldSet.remove` | `clickfunnels.api.formsFieldSet.remove` | `destructive` | Remove Field Set for forms fieldset. |
| `formsFieldSet.update` | `clickfunnels.api.formsFieldSet.update` | `write` | Update Field Set for forms fieldset. |
| `formsFieldsOption.create` | `clickfunnels.api.formsFieldsOption.create` | `write` | Create Option for forms fields option. |
| `formsFieldsOption.get` | `clickfunnels.api.formsFieldsOption.get` | `read` | Fetch Option for forms fields option. |
| `formsFieldsOption.list` | `clickfunnels.api.formsFieldsOption.list` | `read` | List Options for forms fields option. |
| `formsFieldsOption.remove` | `clickfunnels.api.formsFieldsOption.remove` | `destructive` | Remove Option for forms fields option. |
| `formsFieldsOption.update` | `clickfunnels.api.formsFieldsOption.update` | `write` | Update Option for forms fields option. |
| `formsSubmission.create` | `clickfunnels.api.formsSubmission.create` | `write` | Create Submission. |
| `formsSubmission.get` | `clickfunnels.api.formsSubmission.get` | `read` | Fetch Submission. |
| `formsSubmission.list` | `clickfunnels.api.formsSubmission.list` | `read` | List Submissions. |
| `formsSubmission.remove` | `clickfunnels.api.formsSubmission.remove` | `destructive` | Remove Submission. |
| `formsSubmission.update` | `clickfunnels.api.formsSubmission.update` | `write` | Update Submission. |
| `formsSubmissionsAnswer.create` | `clickfunnels.api.formsSubmissionsAnswer.create` | `write` | Create Answer for forms submissions answer. |
| `formsSubmissionsAnswer.get` | `clickfunnels.api.formsSubmissionsAnswer.get` | `read` | Fetch Answer for forms submissions answer. |
| `formsSubmissionsAnswer.list` | `clickfunnels.api.formsSubmissionsAnswer.list` | `read` | List Answers for forms submissions answer. |
| `formsSubmissionsAnswer.remove` | `clickfunnels.api.formsSubmissionsAnswer.remove` | `destructive` | Remove Answer for forms submissions answer. |
| `formsSubmissionsAnswer.update` | `clickfunnels.api.formsSubmissionsAnswer.update` | `write` | Update Answer for forms submissions answer. |
| `formSubmission.get` | `clickfunnels.api.formSubmission.get` | `read` | Fetch Form Submission for formsubmission. |
| `formSubmission.list` | `clickfunnels.api.formSubmission.list` | `read` | List Form Submissions for formsubmission. |
| `fulfillment.cancel` | `clickfunnels.api.fulfillment.cancel` | `destructive` | Cancel a Fulfillment. |
| `fulfillment.create` | `clickfunnels.api.fulfillment.create` | `write` | Create Fulfillment. |
| `fulfillment.get` | `clickfunnels.api.fulfillment.get` | `read` | Fetch Fulfillment. |
| `fulfillment.list` | `clickfunnels.api.fulfillment.list` | `read` | List Fulfillments. |
| `fulfillment.remove` | `clickfunnels.api.fulfillment.remove` | `destructive` | Remove Fulfillment. |
| `fulfillment.update` | `clickfunnels.api.fulfillment.update` | `write` | Update Fulfillment. |
| `fulfillmentsLocation.create` | `clickfunnels.api.fulfillmentsLocation.create` | `write` | Create Location. |
| `fulfillmentsLocation.get` | `clickfunnels.api.fulfillmentsLocation.get` | `read` | Fetch Location for fulfillments location. |
| `fulfillmentsLocation.list` | `clickfunnels.api.fulfillmentsLocation.list` | `read` | List Locations for fulfillments location. |
| `fulfillmentsLocation.remove` | `clickfunnels.api.fulfillmentsLocation.remove` | `destructive` | Remove Location. |
| `fulfillmentsLocation.update` | `clickfunnels.api.fulfillmentsLocation.update` | `write` | Update Location. |
| `funnel.archive` | `clickfunnels.api.funnel.archive` | `destructive` | Archive a Funnel. |
| `funnel.create` | `clickfunnels.api.funnel.create` | `write` | Create Funnel for funnel. |
| `funnel.destroy` | `clickfunnels.api.funnel.destroy` | `destructive` | Delete an empty Funnel. |
| `funnel.get` | `clickfunnels.api.funnel.get` | `read` | Fetch Funnel for funnel. |
| `funnel.getFunnelStats` | `clickfunnels.api.funnel.getFunnelStats` | `read` | Fetch Funnel Stats. |
| `funnel.getFunnelStructure` | `clickfunnels.api.funnel.getFunnelStructure` | `read` | Fetch Funnel Structure. |
| `funnel.list` | `clickfunnels.api.funnel.list` | `read` | List Funnels for funnel. |
| `funnel.unarchive` | `clickfunnels.api.funnel.unarchive` | `destructive` | Restore an archived Funnel. |
| `funnel.update` | `clickfunnels.api.funnel.update` | `write` | Update Funnel for funnel. |
| `funnelsCloneAction.create` | `clickfunnels.api.funnelsCloneAction.create` | `write` | Duplicate Funnel Asynchronously for funnels cloneaction. |
| `funnelsCloneAction.get` | `clickfunnels.api.funnelsCloneAction.get` | `read` | Fetch Funnel Clone Action for funnels cloneaction. |
| `funnelsCloneAction.list` | `clickfunnels.api.funnelsCloneAction.list` | `read` | List Funnel Clone Actions for funnels cloneaction. |
| `funnelsConditionalSplitStep.createFunnelConditionalSplitStep` | `clickfunnels.api.funnelsConditionalSplitStep.createFunnelConditionalSplitStep` | `write` | Create Conditional Split Step for funnels conditionalsplitstep. |
| `funnelsConditionalSplitStep.destroyFunnelConditionalSplitStep` | `clickfunnels.api.funnelsConditionalSplitStep.destroyFunnelConditionalSplitStep` | `destructive` | Destroy Conditional Split Step for funnels conditionalsplitstep. |
| `funnelsConditionalSplitStep.getFunnelConditionalSplitStep` | `clickfunnels.api.funnelsConditionalSplitStep.getFunnelConditionalSplitStep` | `read` | Fetch Conditional Split Step for funnels conditionalsplitstep. |
| `funnelsConditionalSplitStep.listFunnelConditionalSplitSteps` | `clickfunnels.api.funnelsConditionalSplitStep.listFunnelConditionalSplitSteps` | `read` | List Conditional Split Steps for funnels conditionalsplitstep. |
| `funnelsConditionalSplitStep.updateFunnelConditionalSplitStep` | `clickfunnels.api.funnelsConditionalSplitStep.updateFunnelConditionalSplitStep` | `write` | Update Conditional Split Step for funnels conditionalsplitstep. |
| `funnelsSplitTestStep.createFunnelSplitTestStep` | `clickfunnels.api.funnelsSplitTestStep.createFunnelSplitTestStep` | `write` | Create Split Test Step for funnels splitteststep. |
| `funnelsSplitTestStep.destroyFunnelSplitTestStep` | `clickfunnels.api.funnelsSplitTestStep.destroyFunnelSplitTestStep` | `destructive` | Destroy Split Test Step for funnels splitteststep. |
| `funnelsSplitTestStep.getFunnelSplitTestStep` | `clickfunnels.api.funnelsSplitTestStep.getFunnelSplitTestStep` | `read` | Fetch Split Test Step for funnels splitteststep. |
| `funnelsSplitTestStep.listFunnelSplitTestSteps` | `clickfunnels.api.funnelsSplitTestStep.listFunnelSplitTestSteps` | `read` | List Split Test Steps for funnels splitteststep. |
| `funnelsSplitTestStep.updateFunnelSplitTestStep` | `clickfunnels.api.funnelsSplitTestStep.updateFunnelSplitTestStep` | `write` | Update Split Test Step for funnels splitteststep. |
| `funnelsTag.create` | `clickfunnels.api.funnelsTag.create` | `write` | Create Tag for funnels tag. |
| `funnelsTag.get` | `clickfunnels.api.funnelsTag.get` | `read` | Fetch Tag for funnels tag. |
| `funnelsTag.list` | `clickfunnels.api.funnelsTag.list` | `read` | List Tags for funnels tag. |
| `funnelsTag.remove` | `clickfunnels.api.funnelsTag.remove` | `destructive` | Remove Tag for funnels tag. |
| `funnelsTag.update` | `clickfunnels.api.funnelsTag.update` | `write` | Update Tag for funnels tag. |
| `image.create` | `clickfunnels.api.image.create` | `write` | Create Image for image. |
| `image.get` | `clickfunnels.api.image.get` | `read` | Fetch Image for image. |
| `image.list` | `clickfunnels.api.image.list` | `read` | List Images for image. |
| `image.remove` | `clickfunnels.api.image.remove` | `destructive` | Remove Image for image. |
| `image.update` | `clickfunnels.api.image.update` | `write` | Update Image for image. |
| `order.cancel` | `clickfunnels.api.order.cancel` | `destructive` | Cancel Order for order. |
| `order.create` | `clickfunnels.api.order.create` | `destructive` | Create External Order. |
| `order.get` | `clickfunnels.api.order.get` | `read` | Fetch Order for order. |
| `order.list` | `clickfunnels.api.order.list` | `read` | List Orders for order. |
| `order.update` | `clickfunnels.api.order.update` | `destructive` | Update Order for order. |
| `ordersAppliedTag.create` | `clickfunnels.api.ordersAppliedTag.create` | `write` | Create Applied Tag for orders appliedtag. |
| `ordersAppliedTag.get` | `clickfunnels.api.ordersAppliedTag.get` | `read` | Fetch Applied Tag for orders appliedtag. |
| `ordersAppliedTag.list` | `clickfunnels.api.ordersAppliedTag.list` | `read` | List Applied Tags for orders appliedtag. |
| `ordersAppliedTag.remove` | `clickfunnels.api.ordersAppliedTag.remove` | `destructive` | Remove Applied Tag for orders appliedtag. |
| `ordersInvoice.abandon` | `clickfunnels.api.ordersInvoice.abandon` | `destructive` | Abandon Invoice. |
| `ordersInvoice.create` | `clickfunnels.api.ordersInvoice.create` | `destructive` | Create External Invoice. |
| `ordersInvoice.get` | `clickfunnels.api.ordersInvoice.get` | `read` | Fetch Invoice for orders invoice. |
| `ordersInvoice.list` | `clickfunnels.api.ordersInvoice.list` | `read` | List Invoices for orders invoice. |
| `ordersInvoice.listWorkspace` | `clickfunnels.api.ordersInvoice.listWorkspace` | `read` | List Workspace Invoices. |
| `ordersInvoice.update` | `clickfunnels.api.ordersInvoice.update` | `destructive` | Update External Invoice. |
| `ordersInvoicesRestock.getRestock` | `clickfunnels.api.ordersInvoicesRestock.getRestock` | `read` | Fetch Restock for orders invoices restock. |
| `ordersInvoicesRestock.listRestocks` | `clickfunnels.api.ordersInvoicesRestock.listRestocks` | `read` | List Restocks for orders invoices restock. |
| `ordersLineItemsChange.perform` | `clickfunnels.api.ordersLineItemsChange.perform` | `destructive` | Change Variant/Price. |
| `ordersLineItemsChange.preview` | `clickfunnels.api.ordersLineItemsChange.preview` | `write` | Preview Variant/Price Change. |
| `ordersTag.create` | `clickfunnels.api.ordersTag.create` | `write` | Create Tag for orders tag. |
| `ordersTag.get` | `clickfunnels.api.ordersTag.get` | `read` | Fetch Tag for orders tag. |
| `ordersTag.list` | `clickfunnels.api.ordersTag.list` | `read` | List Tags for orders tag. |
| `ordersTag.remove` | `clickfunnels.api.ordersTag.remove` | `destructive` | Remove Tag for orders tag. |
| `ordersTag.update` | `clickfunnels.api.ordersTag.update` | `write` | Update Tag for orders tag. |
| `ordersTransaction.get` | `clickfunnels.api.ordersTransaction.get` | `read` | Fetch Transaction. |
| `ordersTransaction.list` | `clickfunnels.api.ordersTransaction.list` | `read` | List Transactions. |
| `ordersTransaction.refund` | `clickfunnels.api.ordersTransaction.refund` | `destructive` | Refund a ClickFunnels order transaction. |
| `page.create` | `clickfunnels.api.page.create` | `write` | Create Page for page. |
| `page.createCustomHtml` | `clickfunnels.api.page.createCustomHtml` | `write` | Create Custom HTML Page. |
| `page.createExternal` | `clickfunnels.api.page.createExternal` | `write` | Create External Page. |
| `page.delete` | `clickfunnels.api.page.delete` | `destructive` | Delete Page for page. |
| `page.get` | `clickfunnels.api.page.get` | `read` | Fetch Page for page. |
| `page.getPageCustomHtml` | `clickfunnels.api.page.getPageCustomHtml` | `read` | Fetch Custom HTML Page Body. |
| `page.getPageStats` | `clickfunnels.api.page.getPageStats` | `read` | Fetch Page Stats. |
| `page.list` | `clickfunnels.api.page.list` | `read` | List Pages for page. |
| `page.listPageElements` | `clickfunnels.api.page.listPageElements` | `read` | List Page Elements. |
| `page.removeProductsFrom` | `clickfunnels.api.page.removeProductsFrom` | `destructive` | Remove Products from Page. |
| `page.update` | `clickfunnels.api.page.update` | `write` | Update Page for page. |
| `page.updatePageElement` | `clickfunnels.api.page.updatePageElement` | `write` | Update Page Element. |
| `page.updatePageElements` | `clickfunnels.api.page.updatePageElements` | `write` | Update Page Elements. |
| `product.archive` | `clickfunnels.api.product.archive` | `destructive` | Archive a Product. |
| `product.create` | `clickfunnels.api.product.create` | `write` | Create Product for product. |
| `product.get` | `clickfunnels.api.product.get` | `read` | Fetch Product for product. |
| `product.list` | `clickfunnels.api.product.list` | `read` | List Products for product. |
| `product.unarchive` | `clickfunnels.api.product.unarchive` | `destructive` | Unarchive a Product. |
| `product.update` | `clickfunnels.api.product.update` | `write` | Update Product for product. |
| `productsCollection.create` | `clickfunnels.api.productsCollection.create` | `write` | Create Collection. |
| `productsCollection.get` | `clickfunnels.api.productsCollection.get` | `read` | Fetch Collection. |
| `productsCollection.list` | `clickfunnels.api.productsCollection.list` | `read` | List Collections. |
| `productsCollection.update` | `clickfunnels.api.productsCollection.update` | `write` | Update Collection. |
| `productsPrice.create` | `clickfunnels.api.productsPrice.create` | `destructive` | Create Price for products price. |
| `productsPrice.get` | `clickfunnels.api.productsPrice.get` | `read` | Fetch Price for products price. |
| `productsPrice.list` | `clickfunnels.api.productsPrice.list` | `read` | List Prices for products price. |
| `productsPrice.update` | `clickfunnels.api.productsPrice.update` | `destructive` | Update Price for products price. |
| `productsPricesChangeOption.list` | `clickfunnels.api.productsPricesChangeOption.list` | `read` | List Upgrade/Downgrade Options for products prices changeoption. |
| `productsTag.create` | `clickfunnels.api.productsTag.create` | `write` | Create Tag for products tag. |
| `productsTag.get` | `clickfunnels.api.productsTag.get` | `read` | Fetch Tag for products tag. |
| `productsTag.list` | `clickfunnels.api.productsTag.list` | `read` | List Tags for products tag. |
| `productsTag.remove` | `clickfunnels.api.productsTag.remove` | `destructive` | Remove Tag for products tag. |
| `productsTag.update` | `clickfunnels.api.productsTag.update` | `write` | Update Tag for products tag. |
| `productsVariant.create` | `clickfunnels.api.productsVariant.create` | `write` | Create Variant for products variant. |
| `productsVariant.get` | `clickfunnels.api.productsVariant.get` | `read` | Fetch Variant for products variant. |
| `productsVariant.list` | `clickfunnels.api.productsVariant.list` | `read` | List Variants for products variant. |
| `productsVariant.update` | `clickfunnels.api.productsVariant.update` | `write` | Update Variant for products variant. |
| `refineFilter.createWorkspace` | `clickfunnels.api.refineFilter.createWorkspace` | `write` | Create Refine Filter for refinefilter. |
| `refineFilter.destroy` | `clickfunnels.api.refineFilter.destroy` | `destructive` | Destroy Refine Filter for refinefilter. |
| `refineFilter.get` | `clickfunnels.api.refineFilter.get` | `read` | Fetch Refine Filter for refinefilter. |
| `refineFilter.listWorkspace` | `clickfunnels.api.refineFilter.listWorkspace` | `read` | List Refine Filters for refinefilter. |
| `refineFilter.update` | `clickfunnels.api.refineFilter.update` | `write` | Update Refine Filter for refinefilter. |
| `salesOpportunitiesNote.create` | `clickfunnels.api.salesOpportunitiesNote.create` | `write` | Create Note for sales opportunities note. |
| `salesOpportunitiesNote.get` | `clickfunnels.api.salesOpportunitiesNote.get` | `read` | Fetch Note for sales opportunities note. |
| `salesOpportunitiesNote.list` | `clickfunnels.api.salesOpportunitiesNote.list` | `read` | List Notes for sales opportunities note. |
| `salesOpportunitiesNote.remove` | `clickfunnels.api.salesOpportunitiesNote.remove` | `destructive` | Remove Note for sales opportunities note. |
| `salesOpportunitiesNote.update` | `clickfunnels.api.salesOpportunitiesNote.update` | `write` | Update Note for sales opportunities note. |
| `salesOpportunity.createSalesOpportunities` | `clickfunnels.api.salesOpportunity.createSalesOpportunities` | `write` | Create Opportunity. |
| `salesOpportunity.getSalesOpportunities` | `clickfunnels.api.salesOpportunity.getSalesOpportunities` | `read` | Fetch Opportunity. |
| `salesOpportunity.listSalesOpportunities` | `clickfunnels.api.salesOpportunity.listSalesOpportunities` | `read` | List Opportunities for sales opportunity. |
| `salesOpportunity.removeSalesOpportunities` | `clickfunnels.api.salesOpportunity.removeSalesOpportunities` | `destructive` | Remove Opportunity. |
| `salesOpportunity.updateSalesOpportunities` | `clickfunnels.api.salesOpportunity.updateSalesOpportunities` | `write` | Update Opportunity. |
| `salesPipeline.create` | `clickfunnels.api.salesPipeline.create` | `write` | Create Pipeline. |
| `salesPipeline.get` | `clickfunnels.api.salesPipeline.get` | `read` | Fetch Pipeline for sales pipeline. |
| `salesPipeline.list` | `clickfunnels.api.salesPipeline.list` | `read` | List Pipelines for sales pipeline. |
| `salesPipeline.remove` | `clickfunnels.api.salesPipeline.remove` | `destructive` | Remove Pipeline. |
| `salesPipeline.update` | `clickfunnels.api.salesPipeline.update` | `write` | Update Pipeline. |
| `salesPipelinesStage.create` | `clickfunnels.api.salesPipelinesStage.create` | `write` | Create Stage for sales pipelines stage. |
| `salesPipelinesStage.get` | `clickfunnels.api.salesPipelinesStage.get` | `read` | Fetch Stage for sales pipelines stage. |
| `salesPipelinesStage.list` | `clickfunnels.api.salesPipelinesStage.list` | `read` | List Stages for sales pipelines stage. |
| `salesPipelinesStage.remove` | `clickfunnels.api.salesPipelinesStage.remove` | `destructive` | Remove Stage for sales pipelines stage. |
| `salesPipelinesStage.update` | `clickfunnels.api.salesPipelinesStage.update` | `write` | Update Stage for sales pipelines stage. |
| `segment.create` | `clickfunnels.api.segment.create` | `write` | Create Segment for segment. |
| `segment.get` | `clickfunnels.api.segment.get` | `read` | Fetch Segment for segment. |
| `segment.list` | `clickfunnels.api.segment.list` | `read` | List Segments for segment. |
| `segment.remove` | `clickfunnels.api.segment.remove` | `destructive` | Delete Segment for segment. |
| `segment.update` | `clickfunnels.api.segment.update` | `write` | Update Segment for segment. |
| `shippingAddress.create` | `clickfunnels.api.shippingAddress.create` | `write` | Create shipping addresses. |
| `shippingAddress.get` | `clickfunnels.api.shippingAddress.get` | `read` | Get shipping addresses. |
| `shippingAddress.list` | `clickfunnels.api.shippingAddress.list` | `read` | List shipping addresses. |
| `shippingAddress.remove` | `clickfunnels.api.shippingAddress.remove` | `destructive` | Remove shipping addresses. |
| `shippingAddress.update` | `clickfunnels.api.shippingAddress.update` | `write` | Update shipping addresses. |
| `shippingLocationGroup.get` | `clickfunnels.api.shippingLocationGroup.get` | `read` | Fetch Location Group for shipping locationgroup. |
| `shippingLocationGroup.list` | `clickfunnels.api.shippingLocationGroup.list` | `read` | List Location Groups for shipping locationgroup. |
| `shippingPackage.create` | `clickfunnels.api.shippingPackage.create` | `write` | Create Package for shipping package. |
| `shippingPackage.get` | `clickfunnels.api.shippingPackage.get` | `read` | Fetch Package for shipping package. |
| `shippingPackage.list` | `clickfunnels.api.shippingPackage.list` | `read` | List Packages for shipping package. |
| `shippingPackage.remove` | `clickfunnels.api.shippingPackage.remove` | `destructive` | Remove Package for shipping package. |
| `shippingPackage.update` | `clickfunnels.api.shippingPackage.update` | `write` | Update Package for shipping package. |
| `shippingProfile.create` | `clickfunnels.api.shippingProfile.create` | `write` | Create Profile for shipping profile. |
| `shippingProfile.get` | `clickfunnels.api.shippingProfile.get` | `read` | Fetch Profile for shipping profile. |
| `shippingProfile.list` | `clickfunnels.api.shippingProfile.list` | `read` | List Profiles for shipping profile. |
| `shippingProfile.remove` | `clickfunnels.api.shippingProfile.remove` | `destructive` | Remove Profile for shipping profile. |
| `shippingProfile.update` | `clickfunnels.api.shippingProfile.update` | `write` | Update Profile for shipping profile. |
| `shippingRate.create` | `clickfunnels.api.shippingRate.create` | `write` | Create Rate for shipping rate. |
| `shippingRate.get` | `clickfunnels.api.shippingRate.get` | `read` | Fetch Rate for shipping rate. |
| `shippingRate.list` | `clickfunnels.api.shippingRate.list` | `read` | List Rates for shipping rate. |
| `shippingRate.remove` | `clickfunnels.api.shippingRate.remove` | `destructive` | Remove Rate for shipping rate. |
| `shippingRate.update` | `clickfunnels.api.shippingRate.update` | `write` | Update Rate for shipping rate. |
| `shippingRatesName.create` | `clickfunnels.api.shippingRatesName.create` | `write` | Create Name for shipping rates name. |
| `shippingRatesName.get` | `clickfunnels.api.shippingRatesName.get` | `read` | Fetch Name for shipping rates name. |
| `shippingRatesName.list` | `clickfunnels.api.shippingRatesName.list` | `read` | List Names for shipping rates name. |
| `shippingRatesName.remove` | `clickfunnels.api.shippingRatesName.remove` | `destructive` | Remove Name for shipping rates name. |
| `shippingRatesName.update` | `clickfunnels.api.shippingRatesName.update` | `write` | Update Name for shipping rates name. |
| `shippingZone.create` | `clickfunnels.api.shippingZone.create` | `write` | Create Zone for shipping zone. |
| `shippingZone.get` | `clickfunnels.api.shippingZone.get` | `read` | Fetch Zone for shipping zone. |
| `shippingZone.list` | `clickfunnels.api.shippingZone.list` | `read` | List Zones for shipping zone. |
| `shippingZone.remove` | `clickfunnels.api.shippingZone.remove` | `destructive` | Remove Zone for shipping zone. |
| `shippingZone.update` | `clickfunnels.api.shippingZone.update` | `write` | Update Zone for shipping zone. |
| `site.get` | `clickfunnels.api.site.get` | `read` | Fetch Site for site. |
| `site.update` | `clickfunnels.api.site.update` | `write` | Update Site for site. |
| `store.create` | `clickfunnels.api.store.create` | `write` | Create Store for store. |
| `store.get` | `clickfunnels.api.store.get` | `read` | Fetch Store for store. |
| `store.list` | `clickfunnels.api.store.list` | `read` | List Stores for store. |
| `store.remove` | `clickfunnels.api.store.remove` | `destructive` | Remove Store for store. |
| `store.update` | `clickfunnels.api.store.update` | `write` | Update Store for store. |
| `style.list` | `clickfunnels.api.style.list` | `read` | List Styles for style. |
| `surveyWorkflow.get` | `clickfunnels.api.surveyWorkflow.get` | `read` | Fetch Survey for surveyworkflow. |
| `surveyWorkflow.list` | `clickfunnels.api.surveyWorkflow.list` | `read` | List Surveys for surveyworkflow. |
| `surveyWorkflowRun.getSurveyWorkflowsRuns` | `clickfunnels.api.surveyWorkflowRun.getSurveyWorkflowsRuns` | `read` | Fetch Full Survey Response for surveyworkflow run. |
| `surveyWorkflowRun.listSurveyWorkflowsRuns` | `clickfunnels.api.surveyWorkflowRun.listSurveyWorkflowsRuns` | `read` | List Full Survey Responses for surveyworkflow run. |
| `team.fetch` | `clickfunnels.api.team.fetch` | `read` | Fetch Team for team. |
| `team.list` | `clickfunnels.api.team.list` | `read` | List Teams for team. |
| `team.update` | `clickfunnels.api.team.update` | `write` | Update Team for team. |
| `theme.get` | `clickfunnels.api.theme.get` | `read` | Fetch Theme for theme. |
| `theme.list` | `clickfunnels.api.theme.list` | `read` | List Themes for theme. |
| `theme.setDefault` | `clickfunnels.api.theme.setDefault` | `write` | Set Default Theme. |
| `theme.update` | `clickfunnels.api.theme.update` | `write` | Update Theme for theme. |
| `urlRedirect.create` | `clickfunnels.api.urlRedirect.create` | `write` | Create Short Link for urlredirect. |
| `urlRedirect.get` | `clickfunnels.api.urlRedirect.get` | `read` | Fetch Short Link for urlredirect. |
| `urlRedirect.getUrlRedirectAvailability` | `clickfunnels.api.urlRedirect.getUrlRedirectAvailability` | `read` | Check Short Link Availability for urlredirect. |
| `urlRedirect.getUrlRedirectStats` | `clickfunnels.api.urlRedirect.getUrlRedirectStats` | `read` | Fetch Short Link Stats for urlredirect. |
| `urlRedirect.list` | `clickfunnels.api.urlRedirect.list` | `read` | List Short Links for urlredirect. |
| `urlRedirect.remove` | `clickfunnels.api.urlRedirect.remove` | `destructive` | Delete Short Link for urlredirect. |
| `urlRedirect.update` | `clickfunnels.api.urlRedirect.update` | `write` | Update Short Link for urlredirect. |
| `user.fetch` | `clickfunnels.api.user.fetch` | `read` | Fetch User for user. |
| `user.fetchMy` | `clickfunnels.api.user.fetchMy` | `read` | Fetch My User for user. |
| `user.list` | `clickfunnels.api.user.list` | `read` | List Users for user. |
| `video.create` | `clickfunnels.api.video.create` | `write` | Import Video for video. |
| `video.get` | `clickfunnels.api.video.get` | `read` | Get Video for video. |
| `video.list` | `clickfunnels.api.video.list` | `read` | List Videos for video. |
| `video.remove` | `clickfunnels.api.video.remove` | `destructive` | Remove Video for video. |
| `video.update` | `clickfunnels.api.video.update` | `write` | Update Video for video. |
| `webhooksIncomingExternalPurchaseEndpoint.get` | `clickfunnels.api.webhooksIncomingExternalPurchaseEndpoint.get` | `read` | Fetch Incoming External Purchase Endpoint for webhooks incoming externalpurchaseendpoint. |
| `webhooksIncomingExternalPurchaseEndpoint.list` | `clickfunnels.api.webhooksIncomingExternalPurchaseEndpoint.list` | `read` | List Incoming External Purchase Endpoints for webhooks incoming externalpurchaseendpoint. |
| `webhooksIncomingExternalPurchaseEndpoint.remove` | `clickfunnels.api.webhooksIncomingExternalPurchaseEndpoint.remove` | `destructive` | Remove Incoming External Purchase Endpoint for webhooks incoming externalpurchaseendpoint. |
| `webhooksIncomingExternalPurchaseEndpoint.update` | `clickfunnels.api.webhooksIncomingExternalPurchaseEndpoint.update` | `destructive` | Update Incoming External Purchase Endpoint for webhooks incoming externalpurchaseendpoint. |
| `webhooksIncomingExternalPurchaseProductMapping.create` | `clickfunnels.api.webhooksIncomingExternalPurchaseProductMapping.create` | `destructive` | Create Incoming External Purchase Product Mapping for webhooks incoming externalpurchaseproductmapping. |
| `webhooksIncomingExternalPurchaseProductMapping.get` | `clickfunnels.api.webhooksIncomingExternalPurchaseProductMapping.get` | `read` | Fetch Incoming External Purchase Product Mapping for webhooks incoming externalpurchaseproductmapping. |
| `webhooksIncomingExternalPurchaseProductMapping.list` | `clickfunnels.api.webhooksIncomingExternalPurchaseProductMapping.list` | `read` | List Incoming External Purchase Product Mappings for webhooks incoming externalpurchaseproductmapping. |
| `webhooksIncomingExternalPurchaseProductMapping.remove` | `clickfunnels.api.webhooksIncomingExternalPurchaseProductMapping.remove` | `destructive` | Remove Incoming External Purchase Product Mapping for webhooks incoming externalpurchaseproductmapping. |
| `webhooksIncomingExternalPurchaseProductMapping.update` | `clickfunnels.api.webhooksIncomingExternalPurchaseProductMapping.update` | `destructive` | Update Incoming External Purchase Product Mapping for webhooks incoming externalpurchaseproductmapping. |
| `webhooksOutgoingEndpoint.create` | `clickfunnels.api.webhooksOutgoingEndpoint.create` | `write` | Create Endpoint. |
| `webhooksOutgoingEndpoint.get` | `clickfunnels.api.webhooksOutgoingEndpoint.get` | `read` | Fetch Endpoint for webhooks outgoing endpoint. |
| `webhooksOutgoingEndpoint.list` | `clickfunnels.api.webhooksOutgoingEndpoint.list` | `read` | List Endpoints for webhooks outgoing endpoint. |
| `webhooksOutgoingEndpoint.remove` | `clickfunnels.api.webhooksOutgoingEndpoint.remove` | `destructive` | Remove Endpoint. |
| `webhooksOutgoingEndpoint.update` | `clickfunnels.api.webhooksOutgoingEndpoint.update` | `write` | Update Endpoint. |
| `webhooksOutgoingEvent.get` | `clickfunnels.api.webhooksOutgoingEvent.get` | `read` | Fetch Event for webhooks outgoing event. |
| `webhooksOutgoingEvent.list` | `clickfunnels.api.webhooksOutgoingEvent.list` | `read` | List Events for webhooks outgoing event. |
| `webhooksOutgoingEventType.list` | `clickfunnels.api.webhooksOutgoingEventType.list` | `read` | List Event Types for webhooks outgoing eventtype. |
| `workflow.create` | `clickfunnels.api.workflow.create` | `write` | Create Workflow. |
| `workflow.delete` | `clickfunnels.api.workflow.delete` | `destructive` | Delete Workflow. |
| `workflow.disable` | `clickfunnels.api.workflow.disable` | `destructive` | Disable Workflow. |
| `workflow.enable` | `clickfunnels.api.workflow.enable` | `destructive` | Enable Workflow. |
| `workflow.get` | `clickfunnels.api.workflow.get` | `read` | Fetch Workflow for workflow. |
| `workflow.getWorkflowStructure` | `clickfunnels.api.workflow.getWorkflowStructure` | `read` | Fetch Workflow Structure. |
| `workflow.list` | `clickfunnels.api.workflow.list` | `read` | List Workflows for workflow. |
| `workflow.update` | `clickfunnels.api.workflow.update` | `write` | Update Workflow. |
| `workflowsRun.createWorkflowRun` | `clickfunnels.api.workflowsRun.createWorkflowRun` | `destructive` | Enroll Contact (Create Run). |
| `workflowsRun.getWorkflowRun` | `clickfunnels.api.workflowsRun.getWorkflowRun` | `read` | Fetch Run for workflows run. |
| `workflowsRun.listWorkflowRuns` | `clickfunnels.api.workflowsRun.listWorkflowRuns` | `read` | List Runs for workflows run. |
| `workflowsStep.createWorkflowStep` | `clickfunnels.api.workflowsStep.createWorkflowStep` | `write` | Create Step for workflows step. |
| `workflowsStep.deleteWorkflowStep` | `clickfunnels.api.workflowsStep.deleteWorkflowStep` | `destructive` | Delete Step for workflows step. |
| `workflowsStep.getWorkflowStep` | `clickfunnels.api.workflowsStep.getWorkflowStep` | `read` | Fetch Step for workflows step. |
| `workflowsStep.getWorkflowStepStats` | `clickfunnels.api.workflowsStep.getWorkflowStepStats` | `read` | Fetch Workflow Step Stats. |
| `workflowsStep.listWorkflowSteps` | `clickfunnels.api.workflowsStep.listWorkflowSteps` | `read` | List Steps for workflows step. |
| `workflowsStep.updateWorkflowStep` | `clickfunnels.api.workflowsStep.updateWorkflowStep` | `write` | Update Step for workflows step. |
| `workflowsTrigger.createWorkflowTrigger` | `clickfunnels.api.workflowsTrigger.createWorkflowTrigger` | `write` | Create Trigger for workflows trigger. |
| `workflowsTrigger.deleteWorkflowTrigger` | `clickfunnels.api.workflowsTrigger.deleteWorkflowTrigger` | `destructive` | Delete Trigger for workflows trigger. |
| `workflowsTrigger.getWorkflowTrigger` | `clickfunnels.api.workflowsTrigger.getWorkflowTrigger` | `read` | Fetch Trigger for workflows trigger. |
| `workflowsTrigger.listWorkflowTriggers` | `clickfunnels.api.workflowsTrigger.listWorkflowTriggers` | `read` | List Triggers for workflows trigger. |
| `workflowsTrigger.updateWorkflowTrigger` | `clickfunnels.api.workflowsTrigger.updateWorkflowTrigger` | `write` | Update Trigger for workflows trigger. |
| `workspace.get` | `clickfunnels.api.workspace.get` | `read` | Fetch Workspace. |
| `workspace.getWorkspaceStats` | `clickfunnels.api.workspace.getWorkspaceStats` | `read` | Fetch Workspace Stats. |
| `workspace.list` | `clickfunnels.api.workspace.list` | `read` | List Workspaces. |
| `workspace.update` | `clickfunnels.api.workspace.update` | `write` | Update Workspace. |
| `workspacesAttributeValue.get` | `clickfunnels.api.workspacesAttributeValue.get` | `read` | Fetch Workspace Attribute Value for workspaces attributevalue. |
| `workspacesAttributeValue.list` | `clickfunnels.api.workspacesAttributeValue.list` | `read` | List Workspace Attribute Values for workspaces attributevalue. |
| `workspacesAttributeValue.update` | `clickfunnels.api.workspacesAttributeValue.update` | `write` | Update Workspace Attribute Value for workspaces attributevalue. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/clickfunnels

## License

Apache-2.0
