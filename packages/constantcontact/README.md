# @corsair-dev/constantcontact

Manage Constant Contact contacts, lists, events, email campaigns and reports.

## Install

```bash
pnpm add @corsair-dev/constantcontact
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.addEmail` | `constantcontact.api.account.addEmail` | `destructive` | POST Add an Account Email Address. |
| `account.addPhysicalAddress` | `constantcontact.api.account.addPhysicalAddress` | `write` | POST the Physical Address for the Account. |
| `account.getCompanyLogo` | `constantcontact.api.account.getCompanyLogo` | `read` | GET the Company Logo for the Account. |
| `account.getPhysicalAddress` | `constantcontact.api.account.getPhysicalAddress` | `read` | GET the Physical Address for the Account. |
| `account.getSummary` | `constantcontact.api.account.getSummary` | `read` | GET a Summary of Account Details. |
| `account.getUserPrivileges` | `constantcontact.api.account.getUserPrivileges` | `read` | Use this method to return the user privileges associated with your access token as an array of objects. |
| `account.listEmails` | `constantcontact.api.account.listEmails` | `read` | GET a Collection of Account Email Addresses. |
| `account.updateCompanyLogo` | `constantcontact.api.account.updateCompanyLogo` | `write` | PUT (update) the Company Logo for the Account. |
| `account.updatePhysicalAddress` | `constantcontact.api.account.updatePhysicalAddress` | `write` | PUT (update) the Physical Address for an Account. |
| `account.updateSummary` | `constantcontact.api.account.updateSummary` | `write` | PUT (update) Account Details. |
| `activities.addListMemberships` | `constantcontact.api.activities.addListMemberships` | `write` | Add Contacts to Lists. |
| `activities.addTags` | `constantcontact.api.activities.addTags` | `write` | Add Tags to Contacts. |
| `activities.deleteContacts` | `constantcontact.api.activities.deleteContacts` | `destructive` | Delete Contacts in Bulk. |
| `activities.deleteCustomFields` | `constantcontact.api.activities.deleteCustomFields` | `destructive` | Delete Custom Fields. |
| `activities.deleteLists` | `constantcontact.api.activities.deleteLists` | `destructive` | Delete Contact Lists. |
| `activities.deleteTags` | `constantcontact.api.activities.deleteTags` | `destructive` | Use this method to create an asynchronous activity that deletes up to 500 tags. |
| `activities.downloadContactExport` | `constantcontact.api.activities.downloadContactExport` | `read` | Retrieve Exported Contacts File. |
| `activities.exportContacts` | `constantcontact.api.activities.exportContacts` | `write` | Export Contacts to a File. |
| `activities.get` | `constantcontact.api.activities.get` | `read` | GET an Activity Status. |
| `activities.importContactsCsv` | `constantcontact.api.activities.importContactsCsv` | `destructive` | Import Contacts using a CSV File. |
| `activities.importContactsJson` | `constantcontact.api.activities.importContactsJson` | `destructive` | Import Contacts using a JSON Payload. |
| `activities.list` | `constantcontact.api.activities.list` | `read` | GET Activity Status Collection. |
| `activities.removeListMemberships` | `constantcontact.api.activities.removeListMemberships` | `destructive` | Remove Contacts from Lists. |
| `activities.removeTags` | `constantcontact.api.activities.removeTags` | `destructive` | Remove Tags from Contacts. |
| `automations.create` | `constantcontact.api.automations.create` | `destructive` | Create an Automation. |
| `automations.get` | `constantcontact.api.automations.get` | `read` | Retrieve an Automation. |
| `automations.list` | `constantcontact.api.automations.list` | `read` | List All Automations. |
| `automations.update` | `constantcontact.api.automations.update` | `destructive` | Update an Automation. |
| `campaigns.create` | `constantcontact.api.campaigns.create` | `write` | POST (Create) a New Email Campaign. |
| `campaigns.delete` | `constantcontact.api.campaigns.delete` | `destructive` | DELETE an Email Campaign. |
| `campaigns.deleteNonOpenerResend` | `constantcontact.api.campaigns.deleteNonOpenerResend` | `destructive` | DELETE a Resend to Non Openers Activity. |
| `campaigns.get` | `constantcontact.api.campaigns.get` | `read` | GET Details About a Single Email Campaign. |
| `campaigns.getActivity` | `constantcontact.api.campaigns.getActivity` | `read` | GET a Single Email Campaign Activity. |
| `campaigns.getLegacyIdMappings` | `constantcontact.api.campaigns.getLegacyIdMappings` | `read` | GET a Collection of V2 and V3 API Email Campaign Identifiers. |
| `campaigns.list` | `constantcontact.api.campaigns.list` | `read` | GET a Collection of Email Campaigns. |
| `campaigns.listNonOpenerResends` | `constantcontact.api.campaigns.listNonOpenerResends` | `read` | GET Details for a Resend to Non-openers Campaign Activity. |
| `campaigns.rename` | `constantcontact.api.campaigns.rename` | `write` | PATCH (Update) an Email Campaign Name. |
| `campaigns.scheduleNonOpenerResend` | `constantcontact.api.campaigns.scheduleNonOpenerResend` | `destructive` | POST a Resend to Non-openers Campaign Activity. |
| `campaigns.updateActivity` | `constantcontact.api.campaigns.updateActivity` | `write` | PUT (Update) An Email Campaign Activity. |
| `campaignSchedules.getPreview` | `constantcontact.api.campaignSchedules.getPreview` | `read` | GET the HTML Preview of an Email Campaign Activity. |
| `campaignSchedules.list` | `constantcontact.api.campaignSchedules.list` | `read` | GET an Email Campaign Activity Schedule. |
| `campaignSchedules.listSendHistory` | `constantcontact.api.campaignSchedules.listSendHistory` | `read` | GET the Send History of an Email Campaign Activity. |
| `campaignSchedules.schedule` | `constantcontact.api.campaignSchedules.schedule` | `destructive` | POST (Create) an Email Campaign Activity Schedule. |
| `campaignSchedules.sendTest` | `constantcontact.api.campaignSchedules.sendTest` | `destructive` | POST Test Send an Email Campaign Activity. |
| `campaignSchedules.unschedule` | `constantcontact.api.campaignSchedules.unschedule` | `destructive` | DELETE an Email Campaign Activity Schedule. |
| `contactReports.getActivitySummary` | `constantcontact.api.contactReports.getActivitySummary` | `read` | GET Contact Action Summary. |
| `contactReports.getCampaignPerformance` | `constantcontact.api.contactReports.getCampaignPerformance` | `read` | GET Campaign Performance Statistics. |
| `contactReports.getOpenAndClickRates` | `constantcontact.api.contactReports.getOpenAndClickRates` | `read` | GET Average Open and Click Rates. |
| `contactReports.listTrackedActivities` | `constantcontact.api.contactReports.listTrackedActivities` | `read` | GET Contact Activity Details. |
| `contacts.count` | `constantcontact.api.contacts.count` | `read` | GET Contact Consent Counts. |
| `contacts.create` | `constantcontact.api.contacts.create` | `write` | POST (create) a Contact. |
| `contacts.delete` | `constantcontact.api.contacts.delete` | `destructive` | Deletes the contact identified by the contact_id path parameter. |
| `contacts.get` | `constantcontact.api.contacts.get` | `read` | This endpoint GETs a specific contact resource (contact_id). |
| `contacts.getLegacyIdMappings` | `constantcontact.api.contacts.getLegacyIdMappings` | `read` | GET a collection of V2 and V3 API contact IDs. |
| `contacts.getSmsEngagementHistory` | `constantcontact.api.contacts.getSmsEngagementHistory` | `read` | GET SMS Engagement History for a Contact. |
| `contacts.list` | `constantcontact.api.contacts.list` | `read` | GET Contacts Collection. |
| `contacts.resubscribe` | `constantcontact.api.contacts.resubscribe` | `destructive` | PUT Resubscribe a Contact. |
| `contacts.update` | `constantcontact.api.contacts.update` | `destructive` | PUT (update) a Contact. |
| `contacts.upsertFromSignupForm` | `constantcontact.api.contacts.upsertFromSignupForm` | `destructive` | Create or Update a Contact. |
| `customFields.create` | `constantcontact.api.customFields.create` | `write` | POST (create) a custom_field. |
| `customFields.delete` | `constantcontact.api.customFields.delete` | `destructive` | DELETE a custom_field. |
| `customFields.get` | `constantcontact.api.customFields.get` | `read` | Get details for a specified custom field. |
| `customFields.list` | `constantcontact.api.customFields.list` | `read` | GET custom_fields Collection. |
| `customFields.update` | `constantcontact.api.customFields.update` | `write` | Update a custom field. |
| `emailReports.getActivitySummary` | `constantcontact.api.emailReports.getActivitySummary` | `read` | GET an Email Campaign Activity Stats Report. |
| `emailReports.getCampaignSummary` | `constantcontact.api.emailReports.getCampaignSummary` | `read` | GET an Email Campaign Stats Report. |
| `emailReports.listActivityLinks` | `constantcontact.api.emailReports.listActivityLinks` | `read` | GET an Email Links Report. |
| `emailReports.listBounces` | `constantcontact.api.emailReports.listBounces` | `read` | GET an Email Bounces Report. |
| `emailReports.listCampaignSummaries` | `constantcontact.api.emailReports.listCampaignSummaries` | `read` | GET an Email Campaigns Summary Report. |
| `emailReports.listClicks` | `constantcontact.api.emailReports.listClicks` | `read` | GET an Email Clicks Report. |
| `emailReports.listForwards` | `constantcontact.api.emailReports.listForwards` | `read` | GET an Email Forwards Report. |
| `emailReports.listNonOpeners` | `constantcontact.api.emailReports.listNonOpeners` | `read` | GET an Email Did Not Opens Report. |
| `emailReports.listOpens` | `constantcontact.api.emailReports.listOpens` | `read` | GET an Email Opens Report. |
| `emailReports.listOptOuts` | `constantcontact.api.emailReports.listOptOuts` | `read` | GET an Email Opt-outs Report. |
| `emailReports.listSends` | `constantcontact.api.emailReports.listSends` | `read` | GET an Email Sends Report. |
| `emailReports.listUniqueOpens` | `constantcontact.api.emailReports.listUniqueOpens` | `read` | GET an Email Unique Opens Report. |
| `events.checkInTickets` | `constantcontact.api.events.checkInTickets` | `write` | Check in event tickets. |
| `events.copy` | `constantcontact.api.events.copy` | `write` | POST (copy) an existing event. |
| `events.createDefault` | `constantcontact.api.events.createDefault` | `write` | POST (create) a new event. |
| `events.get` | `constantcontact.api.events.get` | `read` | GET details for a single event. |
| `events.getRegistration` | `constantcontact.api.events.getRegistration` | `read` | Get registration details for an event. |
| `events.list` | `constantcontact.api.events.list` | `read` | GET a collection of events. |
| `events.listRegistrations` | `constantcontact.api.events.listRegistrations` | `read` | Get a list of registrations for an event. |
| `events.undoCheckInTickets` | `constantcontact.api.events.undoCheckInTickets` | `write` | Undo event ticket check-in. |
| `events.update` | `constantcontact.api.events.update` | `destructive` | PATCH (update) an event. |
| `events.updateRegistrationPaymentStatus` | `constantcontact.api.events.updateRegistrationPaymentStatus` | `destructive` | Update payment status for event registrations. |
| `events.updateRegistrationStatus` | `constantcontact.api.events.updateRegistrationStatus` | `write` | Update status for event registrations. |
| `landingPageReports.listContactAdds` | `constantcontact.api.landingPageReports.listContactAdds` | `read` | GET a Unique Contacts Adds Landing Page Report. |
| `landingPageReports.listContactOpens` | `constantcontact.api.landingPageReports.listContactOpens` | `read` | GET a Contacts Opens Landing Page Report. |
| `landingPageReports.listUniqueContactClicks` | `constantcontact.api.landingPageReports.listUniqueContactClicks` | `read` | GET a Unique Contacts Clicks Landing Page Report. |
| `landingPageReports.listUniqueContactOpens` | `constantcontact.api.landingPageReports.listUniqueContactOpens` | `read` | GET a Unique Contacts Opens Landing Page Report. |
| `landingPageReports.listUniqueContactUpdates` | `constantcontact.api.landingPageReports.listUniqueContactUpdates` | `read` | GET a Unique Contacts Updates Landing Page Report. |
| `landingPageReports.listUniqueSmsOptIns` | `constantcontact.api.landingPageReports.listUniqueSmsOptIns` | `read` | GET a Unique Contacts SMS Opt-In Landing Page Report. |
| `lists.create` | `constantcontact.api.lists.create` | `write` | POST (create) a List. |
| `lists.delete` | `constantcontact.api.lists.delete` | `destructive` | Deletes the specified contact list and its membership. |
| `lists.get` | `constantcontact.api.lists.get` | `read` | Use this method to get details about a specific contact list (`list_id`). |
| `lists.getLegacyIdMappings` | `constantcontact.api.lists.getLegacyIdMappings` | `read` | GET a collection of V2 and V3 API List IDs. |
| `lists.list` | `constantcontact.api.lists.list` | `read` | GET Lists Collection. |
| `lists.update` | `constantcontact.api.lists.update` | `write` | Updates an existing contact list resource, specified by `list_id`. |
| `segments.create` | `constantcontact.api.segments.create` | `write` | POST (create) a Segment. |
| `segments.delete` | `constantcontact.api.segments.delete` | `destructive` | Use this method to delete a segment from your account. |
| `segments.get` | `constantcontact.api.segments.get` | `read` | GET a Segment's Details. |
| `segments.list` | `constantcontact.api.segments.list` | `read` | Use this method to get a list of all segments associated with the account. |
| `segments.rename` | `constantcontact.api.segments.rename` | `write` | PATCH (rename) a Segment. |
| `segments.update` | `constantcontact.api.segments.update` | `write` | PUT (update) a Segment. |
| `smsReports.listCampaignSummaries` | `constantcontact.api.smsReports.listCampaignSummaries` | `read` | GET an SMS Campaigns Summary Report. |
| `social.createPost` | `constantcontact.api.social.createPost` | `destructive` | POST (create) a social media post. |
| `social.listConnections` | `constantcontact.api.social.listConnections` | `read` | GET social network connections. |
| `social.listHashtagGroups` | `constantcontact.api.social.listHashtagGroups` | `read` | Retrieves a paginated list of saved hashtag groups for the account. |
| `social.listProfiles` | `constantcontact.api.social.listProfiles` | `read` | GET social media profiles. |
| `tags.create` | `constantcontact.api.tags.create` | `write` | Use this method to create a new tag. |
| `tags.delete` | `constantcontact.api.tags.delete` | `destructive` | Use this method to create an activity used to un-assign a tag from all assigned contacts and delete the tag. |
| `tags.get` | `constantcontact.api.tags.get` | `read` | Use this method to get tag details for a specified `tag_id`. |
| `tags.list` | `constantcontact.api.tags.list` | `read` | GET Details for All Tags. |
| `tags.update` | `constantcontact.api.tags.update` | `write` | Use this method to rename an existing tag to a new unique tag name (`name`). |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/constantcontact

## License

Apache-2.0
