# @corsair-dev/systemeio

Manage systeme.io contacts, sales, newsletters, courses and workflows.

## Install

```bash
pnpm add @corsair-dev/systemeio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addressedEmails.create` | `systemeio.api.addressedEmails.create` | `write` | Create an automation email that goes to a set address. |
| `addressedEmails.get` | `systemeio.api.addressedEmails.get` | `read` | Get an automation email that goes to a set address. |
| `addressedEmails.list` | `systemeio.api.addressedEmails.list` | `read` | List automation email to specific address records. |
| `addressedEmails.update` | `systemeio.api.addressedEmails.update` | `destructive` | Change an automation email that goes to a set address. Rules and workflows that use it send the new version. |
| `attachments.create` | `systemeio.api.attachments.create` | `write` | [Beta] Creates community post attachments. |
| `attachments.delete` | `systemeio.api.attachments.delete` | `destructive` | [Beta] Deletes a community post attachment. |
| `attachments.list` | `systemeio.api.attachments.list` | `read` | [Beta] Lists attachments of a community post. |
| `attachments.update` | `systemeio.api.attachments.update` | `write` | [Beta] Updates a community post attachment. |
| `automationEmails.create` | `systemeio.api.automationEmails.create` | `write` | Create an automation email. |
| `automationEmails.get` | `systemeio.api.automationEmails.get` | `read` | Retrieve the automation email. |
| `automationEmails.list` | `systemeio.api.automationEmails.list` | `read` | List automation email records. |
| `automationEmails.listStatistics` | `systemeio.api.automationEmails.listStatistics` | `read` | [Beta] List automation email statistics list item records. |
| `automationEmails.recipients` | `systemeio.api.automationEmails.recipients` | `read` | List automation email recipient statistics |
| `automationEmails.statistics` | `systemeio.api.automationEmails.statistics` | `read` | [Beta] Get the delivery, open and click numbers of an automation email. |
| `automationEmails.summary` | `systemeio.api.automationEmails.summary` | `read` | [Beta] Retrieve automation email statistics overview |
| `automationEmails.update` | `systemeio.api.automationEmails.update` | `destructive` | Change an automation email. Rules and workflows that use it send the new version. |
| `availability.create` | `systemeio.api.availability.create` | `destructive` | Create a user availability. |
| `availability.get` | `systemeio.api.availability.get` | `read` | Retrieve the user availability. |
| `availability.update` | `systemeio.api.availability.update` | `destructive` | Update the user availability. |
| `bookings.list` | `systemeio.api.bookings.list` | `read` | List booking records. |
| `campaigns.create` | `systemeio.api.campaigns.create` | `write` | Create a campaign. |
| `campaigns.delete` | `systemeio.api.campaigns.delete` | `destructive` | Remove the campaign. |
| `campaigns.get` | `systemeio.api.campaigns.get` | `read` | Retrieve the campaign. |
| `campaigns.list` | `systemeio.api.campaigns.list` | `read` | List campaign records. |
| `campaigns.update` | `systemeio.api.campaigns.update` | `destructive` | Change a campaign, including the sender of its emails. |
| `campaignSteps.create` | `systemeio.api.campaignSteps.create` | `destructive` | Add a campaign step. Activation can send email to subscribers. |
| `campaignSteps.delete` | `systemeio.api.campaignSteps.delete` | `destructive` | Remove the campaign step. |
| `campaignSteps.editDetails` | `systemeio.api.campaignSteps.editDetails` | `write` | Edit only comment without changing other settings. |
| `campaignSteps.get` | `systemeio.api.campaignSteps.get` | `read` | Retrieve the campaign step. |
| `campaignSteps.list` | `systemeio.api.campaignSteps.list` | `read` | List campaign step records. |
| `campaignSteps.listStatistics` | `systemeio.api.campaignSteps.listStatistics` | `read` | [Beta] List campaign step statistics list item records. |
| `campaignSteps.recipients` | `systemeio.api.campaignSteps.recipients` | `read` | List campaign step recipient statistics |
| `campaignSteps.sendTest` | `systemeio.api.campaignSteps.sendTest` | `destructive` | Send a campaign test email to testRecipientEmail. |
| `campaignSteps.statistics` | `systemeio.api.campaignSteps.statistics` | `read` | [Beta] Get the delivery, open and click numbers of a campaign step. |
| `campaignSteps.summary` | `systemeio.api.campaignSteps.summary` | `read` | [Beta] Retrieve campaign step statistics overview |
| `campaignSteps.update` | `systemeio.api.campaignSteps.update` | `destructive` | Edit campaign content or activate a step that sends messages. |
| `communities.create` | `systemeio.api.communities.create` | `destructive` | Create a community. |
| `communities.delete` | `systemeio.api.communities.delete` | `destructive` | Remove the community. |
| `communities.editDetails` | `systemeio.api.communities.editDetails` | `write` | Edit only name without changing other settings. |
| `communities.get` | `systemeio.api.communities.get` | `read` | Retrieve the community. |
| `communities.list` | `systemeio.api.communities.list` | `read` | List community records. |
| `communities.update` | `systemeio.api.communities.update` | `destructive` | Update the community. |
| `contactFields.create` | `systemeio.api.contactFields.create` | `write` | Create a contact field. |
| `contactFields.delete` | `systemeio.api.contactFields.delete` | `destructive` | Remove the contact field. |
| `contactFields.list` | `systemeio.api.contactFields.list` | `read` | List contact field records. |
| `contactFields.update` | `systemeio.api.contactFields.update` | `write` | Update the contact field. |
| `contacts.addTag` | `systemeio.api.contacts.addTag` | `write` | Assign a tag to a contact. The account's automations may message the customer. |
| `contacts.create` | `systemeio.api.contacts.create` | `write` | Create a contact. A reused email can inherit properties of a recently deleted contact. The account's automations may message the customer. |
| `contacts.delete` | `systemeio.api.contacts.delete` | `destructive` | Remove the contact. |
| `contacts.get` | `systemeio.api.contacts.get` | `read` | Retrieve the contact. |
| `contacts.list` | `systemeio.api.contacts.list` | `read` | List contact records. |
| `contacts.removeTag` | `systemeio.api.contacts.removeTag` | `write` | Remove a tag from a contact. The account's automations may message the customer. |
| `contacts.update` | `systemeio.api.contacts.update` | `write` | Update a contact. Set a field value to null to clear it. The account's automations may message the customer. |
| `coupons.create` | `systemeio.api.coupons.create` | `destructive` | Create a coupon. |
| `coupons.delete` | `systemeio.api.coupons.delete` | `destructive` | Remove the coupon. |
| `coupons.editDetails` | `systemeio.api.coupons.editDetails` | `write` | Edit only innerName without changing other settings. |
| `coupons.get` | `systemeio.api.coupons.get` | `read` | Retrieve the coupon. |
| `coupons.list` | `systemeio.api.coupons.list` | `read` | List coupon records. |
| `coupons.update` | `systemeio.api.coupons.update` | `destructive` | Update the coupon. |
| `courses.activate` | `systemeio.api.courses.activate` | `destructive` | Activate a course. |
| `courses.createClassic` | `systemeio.api.courses.createClassic` | `write` | Create a course. |
| `courses.deactivate` | `systemeio.api.courses.deactivate` | `destructive` | Deactivate a course. |
| `courses.delete` | `systemeio.api.courses.delete` | `destructive` | Remove the course. |
| `courses.editDetails` | `systemeio.api.courses.editDetails` | `write` | Edit only name, description, instructorName without changing other settings. |
| `courses.get` | `systemeio.api.courses.get` | `read` | Retrieve the course. |
| `courses.list` | `systemeio.api.courses.list` | `read` | List course records. |
| `courses.listModulesWithLectures` | `systemeio.api.courses.listModulesWithLectures` | `read` | List course modules with lectures records. |
| `courses.listThemes` | `systemeio.api.courses.listThemes` | `read` | List course theme records. |
| `courses.update` | `systemeio.api.courses.update` | `destructive` | Update the course. |
| `digitalProducts.create` | `systemeio.api.digitalProducts.create` | `destructive` | Create a digital product. |
| `digitalProducts.delete` | `systemeio.api.digitalProducts.delete` | `destructive` | Remove the digital product. |
| `digitalProducts.editDetails` | `systemeio.api.digitalProducts.editDetails` | `write` | Edit only name without changing other settings. |
| `digitalProducts.get` | `systemeio.api.digitalProducts.get` | `read` | Retrieve the digital product. |
| `digitalProducts.list` | `systemeio.api.digitalProducts.list` | `read` | List digital product records. |
| `digitalProducts.update` | `systemeio.api.digitalProducts.update` | `destructive` | Update the digital product. |
| `domains.list` | `systemeio.api.domains.list` | `read` | List domain records. |
| `enrollments.create` | `systemeio.api.enrollments.create` | `destructive` | Enroll a contact and grant course access. The account's automations may message the customer. |
| `enrollments.delete` | `systemeio.api.enrollments.delete` | `destructive` | Remove the enrollment. The account's automations may message the customer. |
| `enrollments.list` | `systemeio.api.enrollments.list` | `read` | List enrollment records. |
| `events.create` | `systemeio.api.events.create` | `destructive` | Create a calendar event. |
| `events.delete` | `systemeio.api.events.delete` | `destructive` | Remove the calendar event. |
| `events.editDetails` | `systemeio.api.events.editDetails` | `write` | Edit only name, description without changing other settings. |
| `events.get` | `systemeio.api.events.get` | `read` | Retrieve the calendar event. |
| `events.list` | `systemeio.api.events.list` | `read` | List event records. |
| `events.update` | `systemeio.api.events.update` | `destructive` | Update the calendar event. |
| `files.list` | `systemeio.api.files.list` | `read` | List file records. |
| `funnels.create` | `systemeio.api.funnels.create` | `write` | Create a funnel. |
| `funnels.get` | `systemeio.api.funnels.get` | `read` | Retrieve the funnel. |
| `funnels.list` | `systemeio.api.funnels.list` | `read` | List funnel records. |
| `funnelSteps.create` | `systemeio.api.funnelSteps.create` | `write` | Create a funnel step. |
| `funnelSteps.get` | `systemeio.api.funnelSteps.get` | `read` | Retrieve the funnel step. |
| `funnelSteps.list` | `systemeio.api.funnelSteps.list` | `read` | List funnel step records. |
| `funnelSteps.listAll` | `systemeio.api.funnelSteps.listAll` | `read` | List funnel step search result records. |
| `funnelSteps.move` | `systemeio.api.funnelSteps.move` | `destructive` | [Beta] Moves a funnel step to a new position. |
| `guides.courses` | `systemeio.api.guides.courses` | `read` | Returns the course guide |
| `guides.emailHtml` | `systemeio.api.guides.emailHtml` | `read` | Returns the email HTML guide |
| `guides.emailSchema` | `systemeio.api.guides.emailSchema` | `read` | [Beta] Returns the mailing JSON Schema |
| `guides.emailTemplate` | `systemeio.api.guides.emailTemplate` | `read` | Returns an email template |
| `guides.funnels` | `systemeio.api.guides.funnels` | `read` | Returns the funnel guide |
| `guides.pageContent` | `systemeio.api.guides.pageContent` | `read` | Returns the page content guide |
| `guides.pageEditing` | `systemeio.api.guides.pageEditing` | `read` | Returns the page edit guide |
| `guides.pageSchema` | `systemeio.api.guides.pageSchema` | `read` | Returns a page JSON Schema |
| `guides.pageTemplate` | `systemeio.api.guides.pageTemplate` | `read` | [Beta] Returns a page template |
| `guides.payment` | `systemeio.api.guides.payment` | `read` | Returns the payment guide |
| `guides.themeSchema` | `systemeio.api.guides.themeSchema` | `read` | Returns the AI theme schema |
| `lectures.activate` | `systemeio.api.lectures.activate` | `destructive` | Activate a lecture. |
| `lectures.createClassic` | `systemeio.api.lectures.createClassic` | `destructive` | Create a lecture. |
| `lectures.deactivate` | `systemeio.api.lectures.deactivate` | `destructive` | Deactivate a lecture. |
| `lectures.delete` | `systemeio.api.lectures.delete` | `destructive` | Remove the lecture. |
| `lectures.editDetails` | `systemeio.api.lectures.editDetails` | `write` | Edit only name without changing other settings. |
| `lectures.get` | `systemeio.api.lectures.get` | `read` | Retrieve the lecture. |
| `lectures.update` | `systemeio.api.lectures.update` | `destructive` | Update the lecture. |
| `memberships.create` | `systemeio.api.memberships.create` | `destructive` | Grant a contact community access. A 202 means accepted for processing. The account's automations may message the customer. |
| `memberships.delete` | `systemeio.api.memberships.delete` | `destructive` | Remove the membership. |
| `memberships.list` | `systemeio.api.memberships.list` | `read` | List membership records. |
| `modules.create` | `systemeio.api.modules.create` | `write` | Create a module. |
| `modules.delete` | `systemeio.api.modules.delete` | `destructive` | Remove the module. |
| `modules.get` | `systemeio.api.modules.get` | `read` | Retrieve the module. |
| `modules.list` | `systemeio.api.modules.list` | `read` | List module records. |
| `modules.update` | `systemeio.api.modules.update` | `write` | Update the module. |
| `newsletters.create` | `systemeio.api.newsletters.create` | `write` | Create a newsletter draft. Choose bodyHtml for classic content or bodyJson for the visual editor. |
| `newsletters.delete` | `systemeio.api.newsletters.delete` | `destructive` | Remove the newsletter. |
| `newsletters.get` | `systemeio.api.newsletters.get` | `read` | Retrieve the newsletter. |
| `newsletters.getExcludedTags` | `systemeio.api.newsletters.getExcludedTags` | `read` | List the tags whose contacts do not get a newsletter. |
| `newsletters.getIncludedTags` | `systemeio.api.newsletters.getIncludedTags` | `read` | List the tags whose contacts get a newsletter. |
| `newsletters.getSchedule` | `systemeio.api.newsletters.getSchedule` | `read` | Retrieve the newsletter schedule. |
| `newsletters.list` | `systemeio.api.newsletters.list` | `read` | List newsletter records. |
| `newsletters.listStatistics` | `systemeio.api.newsletters.listStatistics` | `read` | [Beta] List newsletter statistics list item records. |
| `newsletters.recipients` | `systemeio.api.newsletters.recipients` | `read` | List newsletter recipient statistics |
| `newsletters.replaceExcludedTags` | `systemeio.api.newsletters.replaceExcludedTags` | `destructive` | Replace all excluded newsletter tags. Omitted tags are removed. |
| `newsletters.replaceIncludedTags` | `systemeio.api.newsletters.replaceIncludedTags` | `destructive` | Replace all included newsletter tags. Omitted tags are removed. |
| `newsletters.schedule` | `systemeio.api.newsletters.schedule` | `destructive` | Schedule delivery of this newsletter to the selected audience. |
| `newsletters.send` | `systemeio.api.newsletters.send` | `destructive` | Send the newsletter to its selected recipients. |
| `newsletters.sendTest` | `systemeio.api.newsletters.sendTest` | `destructive` | Send a test newsletter to testRecipientEmail. |
| `newsletters.statistics` | `systemeio.api.newsletters.statistics` | `read` | [Beta] Get the delivery, open and click numbers of a newsletter. |
| `newsletters.summary` | `systemeio.api.newsletters.summary` | `read` | [Beta] Retrieve newsletter statistics overview |
| `newsletters.update` | `systemeio.api.newsletters.update` | `write` | Edit newsletter content. Supply the complete bodyJson when editing a visual email. A newsletter that is already scheduled may go out with the new text. |
| `offers.create` | `systemeio.api.offers.create` | `destructive` | Create an offer. |
| `offers.get` | `systemeio.api.offers.get` | `read` | Retrieve the offer. |
| `offers.update` | `systemeio.api.offers.update` | `destructive` | Update the offer. |
| `pages.applyTemplate` | `systemeio.api.pages.applyTemplate` | `destructive` | Replace page content using a template. A 202 means accepted, not completed. |
| `pages.previewTemplate` | `systemeio.api.pages.previewTemplate` | `read` | [Beta] Returns a page template description. |
| `pages.replaceContent` | `systemeio.api.pages.replaceContent` | `destructive` | Replace the entire saved page content with aiContentSchema. Omitted elements are lost. |
| `physicalProducts.create` | `systemeio.api.physicalProducts.create` | `destructive` | Create a physical product. |
| `physicalProducts.delete` | `systemeio.api.physicalProducts.delete` | `destructive` | Remove the physical product. |
| `physicalProducts.editDetails` | `systemeio.api.physicalProducts.editDetails` | `write` | Edit only name, description without changing other settings. |
| `physicalProducts.get` | `systemeio.api.physicalProducts.get` | `read` | Retrieve the physical product. |
| `physicalProducts.list` | `systemeio.api.physicalProducts.list` | `read` | List physical product records. |
| `physicalProducts.update` | `systemeio.api.physicalProducts.update` | `destructive` | Update the physical product. |
| `posts.create` | `systemeio.api.posts.create` | `destructive` | Create up to 20 community posts together. Publishing makes content visible to members. |
| `posts.delete` | `systemeio.api.posts.delete` | `destructive` | [Beta] Deletes a community post. |
| `posts.get` | `systemeio.api.posts.get` | `read` | [Beta] Returns a community post. |
| `posts.list` | `systemeio.api.posts.list` | `read` | [Beta] Returns the posts of a community. |
| `posts.pin` | `systemeio.api.posts.pin` | `destructive` | [Beta] Pins a community post. |
| `posts.publish` | `systemeio.api.posts.publish` | `destructive` | [Beta] Publishes a community post. |
| `posts.unpin` | `systemeio.api.posts.unpin` | `destructive` | [Beta] Unpins a community post. |
| `posts.update` | `systemeio.api.posts.update` | `write` | [Beta] Updates a community post. |
| `pricePlans.create` | `systemeio.api.pricePlans.create` | `destructive` | Create a price plan. |
| `pricePlans.delete` | `systemeio.api.pricePlans.delete` | `destructive` | Remove the price plan. |
| `pricePlans.get` | `systemeio.api.pricePlans.get` | `read` | Retrieve the price plan. |
| `pricePlans.list` | `systemeio.api.pricePlans.list` | `read` | List price plan records. |
| `pricePlans.update` | `systemeio.api.pricePlans.update` | `write` | Update the price plan. |
| `rules.create` | `systemeio.api.rules.create` | `destructive` | Create a rule that runs actions when its triggers match. |
| `rules.delete` | `systemeio.api.rules.delete` | `destructive` | Remove the automation rule. |
| `rules.get` | `systemeio.api.rules.get` | `read` | Retrieve the automation rule. |
| `rules.list` | `systemeio.api.rules.list` | `read` | List automation rule records. |
| `rules.update` | `systemeio.api.rules.update` | `destructive` | Change a running automation rule. Supply all triggers or actions you want to keep. |
| `saleSettings.get` | `systemeio.api.saleSettings.get` | `read` | Retrieve the sale settings. |
| `saleSettings.listMethods` | `systemeio.api.saleSettings.listMethods` | `read` | Retrieve the available payment methods. |
| `saleSettings.update` | `systemeio.api.saleSettings.update` | `destructive` | Update the sale settings. |
| `sms.getAccount` | `systemeio.api.sms.getAccount` | `read` | Retrieve the sms twilio account. |
| `sms.listNumbers` | `systemeio.api.sms.listNumbers` | `read` | Retrieve the sms phone numbers. |
| `sms.listServices` | `systemeio.api.sms.listServices` | `read` | List sms message service records. |
| `smsTemplates.create` | `systemeio.api.smsTemplates.create` | `write` | Create an SMS template. |
| `smsTemplates.delete` | `systemeio.api.smsTemplates.delete` | `destructive` | Remove the sms template. |
| `smsTemplates.get` | `systemeio.api.smsTemplates.get` | `read` | Retrieve the sms template. |
| `smsTemplates.list` | `systemeio.api.smsTemplates.list` | `read` | List sms template records. |
| `smsTemplates.update` | `systemeio.api.smsTemplates.update` | `destructive` | Change an SMS template. Rules and workflows that use it send the new version. |
| `subscriptions.cancel` | `systemeio.api.subscriptions.cancel` | `destructive` | Cancel a subscription now or at the end of the billing period. Use the item id from subscriptions.list, never the parent subscriptionId. The account's automations may message the customer. |
| `subscriptions.list` | `systemeio.api.subscriptions.list` | `read` | List subscription items for a contact. Use each item id for cancellation. |
| `tags.create` | `systemeio.api.tags.create` | `write` | Create a tag. |
| `tags.delete` | `systemeio.api.tags.delete` | `destructive` | Remove the tag. |
| `tags.get` | `systemeio.api.tags.get` | `read` | Retrieve the tag. |
| `tags.list` | `systemeio.api.tags.list` | `read` | List tag records. |
| `tags.rename` | `systemeio.api.tags.rename` | `write` | Rename a tag. |
| `topics.create` | `systemeio.api.topics.create` | `write` | Create a topic. |
| `topics.delete` | `systemeio.api.topics.delete` | `destructive` | Remove the topic. |
| `topics.get` | `systemeio.api.topics.get` | `read` | Retrieve the topic. |
| `topics.list` | `systemeio.api.topics.list` | `read` | List topic records. |
| `topics.update` | `systemeio.api.topics.update` | `write` | Update the topic. |
| `webhooks.create` | `systemeio.api.webhooks.create` | `destructive` | Create a webhook. |
| `webhooks.delete` | `systemeio.api.webhooks.delete` | `destructive` | Remove the webhook. |
| `webhooks.get` | `systemeio.api.webhooks.get` | `read` | Retrieve the webhook. |
| `webhooks.list` | `systemeio.api.webhooks.list` | `read` | List webhook records. |
| `webhooks.update` | `systemeio.api.webhooks.update` | `destructive` | Update the webhook. |
| `workflowSteps.create` | `systemeio.api.workflowSteps.create` | `destructive` | Add a step to a workflow. Copy the workflow ID from the editor URL. |
| `workflowSteps.delete` | `systemeio.api.workflowSteps.delete` | `destructive` | [Beta] Deletes a workflow step. |
| `workflowSteps.list` | `systemeio.api.workflowSteps.list` | `read` | [Beta] Retrieves workflow steps. Get the workflow ID from the workflow editor. |
| `workflowSteps.replace` | `systemeio.api.workflowSteps.replace` | `destructive` | Replace the whole workflow step configuration. Omitted settings are lost. |
| `workspace.listMembers` | `systemeio.api.workspace.listMembers` | `read` | List workspace member records. |

## Auth

In profile settings, open Public API keys and generate a key. Use it only on the server.

## Webhooks

Handles 8 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/systemeio

## License

Apache-2.0
