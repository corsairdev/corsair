# @corsair-dev/swoogo

Run events on Swoogo: events, registrants, registration types, packages, sessions, speakers, sponsors, discounts, check-ins, invitation lists, calls for speakers, surveys, contacts and transactions.

## Install

```bash
pnpm add @corsair-dev/swoogo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `attendance.create` | `swoogo.api.attendance.create` | `write` | Record that a registrant attended a session. |
| `attendance.get` | `swoogo.api.attendance.get` | `read` | Get one attendance record. |
| `attendance.list` | `swoogo.api.attendance.list` | `read` | List who attended the sessions of an event. |
| `attendance.update` | `swoogo.api.attendance.update` | `write` | Change when a registrant was in a session. |
| `audits.listRegistrantSessions` | `swoogo.api.audits.listRegistrantSessions` | `read` | List how the sessions of one registrant changed since a time. |
| `audits.listRegistrations` | `swoogo.api.audits.listRegistrations` | `read` | List how registrations of an event changed since a time. |
| `audits.listSessions` | `swoogo.api.audits.listSessions` | `read` | List how the sessions of registrants of an event changed since a time. |
| `badges.get` | `swoogo.api.badges.get` | `read` | Get one badge template. |
| `badges.list` | `swoogo.api.badges.list` | `read` | List badge templates. |
| `contactFields.get` | `swoogo.api.contactFields.get` | `read` | Get one custom field for contacts. |
| `contactFields.list` | `swoogo.api.contactFields.list` | `read` | List the custom fields contacts can have. |
| `contacts.create` | `swoogo.api.contacts.create` | `write` | Create a contact. The email address must be new to the account. |
| `contacts.forget` | `swoogo.api.contacts.forget` | `destructive` | Erase the personal data of a contact for good, for a privacy request. Give registrantIds to erase it from those registrations too. |
| `contacts.get` | `swoogo.api.contacts.get` | `read` | Get one contact. |
| `contacts.list` | `swoogo.api.contacts.list` | `read` | List the contacts of the account. |
| `contacts.update` | `swoogo.api.contacts.update` | `write` | Change a contact. Only the fields you send change. Speakers made from the contact change with it. |
| `dataListItems.create` | `swoogo.api.dataListItems.create` | `write` | Create an item of a data list. |
| `dataListItems.delete` | `swoogo.api.dataListItems.delete` | `destructive` | Delete an item of a data list for good. Registrants who chose it keep it. |
| `dataListItems.get` | `swoogo.api.dataListItems.get` | `read` | Get one item of a data list. |
| `dataListItems.list` | `swoogo.api.dataListItems.list` | `read` | List the items of a data list. |
| `dataListItems.update` | `swoogo.api.dataListItems.update` | `write` | Change an item of a data list. Only the fields you send change. |
| `dataLists.create` | `swoogo.api.dataLists.create` | `write` | Create a data list. |
| `dataLists.delete` | `swoogo.api.dataLists.delete` | `destructive` | Delete a data list for good with all its items. Custom fields that use it lose their choices. |
| `dataLists.get` | `swoogo.api.dataLists.get` | `read` | Get one data list. |
| `dataLists.list` | `swoogo.api.dataLists.list` | `read` | List data lists, the choices custom fields can share. |
| `dataLists.update` | `swoogo.api.dataLists.update` | `write` | Change a data list. Only the fields you send change. |
| `discounts.clone` | `swoogo.api.discounts.clone` | `destructive` | Copy a discount code under a new code. People can use it at once. |
| `discounts.create` | `swoogo.api.discounts.create` | `destructive` | Create a discount code for an event. People can use it at once. With parent_id it is another code for an existing discount. |
| `discounts.delete` | `swoogo.api.discounts.delete` | `destructive` | Delete a discount code for good, with its alternate codes. While a registrant has chosen it, or one of its alternate codes, Swoogo refuses and deletes nothing. |
| `discounts.get` | `swoogo.api.discounts.get` | `read` | Get one discount code. |
| `discounts.list` | `swoogo.api.discounts.list` | `read` | List the discount codes of an event. |
| `discounts.update` | `swoogo.api.discounts.update` | `destructive` | Change a discount code. Only the fields you send change. People can use the new terms at once. A capacity of 0 means no limit. |
| `eventFields.create` | `swoogo.api.eventFields.create` | `write` | Create a custom field for events. |
| `eventFields.delete` | `swoogo.api.eventFields.delete` | `destructive` | Delete a custom field for events, with what is stored in it. |
| `eventFields.get` | `swoogo.api.eventFields.get` | `read` | Get one custom field for events. |
| `eventFields.list` | `swoogo.api.eventFields.list` | `read` | List the custom fields events can have. |
| `eventFields.update` | `swoogo.api.eventFields.update` | `destructive` | Change a custom field for events. A choice with delete true is deleted. |
| `events.clone` | `swoogo.api.events.clone` | `destructive` | Copy an event with its settings, but without registrants. Everything clone_options does not switch off is copied, also emails and automations, which can then email people who register. The copy is ready a few moments after this call. |
| `events.create` | `swoogo.api.events.create` | `destructive` | Create an event with its dates and time zone. It starts as a draft: its website can be reached but is left out of search engines, and registrations are tests, with emails only to users of the account, until it is published in Swoogo. |
| `events.get` | `swoogo.api.events.get` | `read` | Get one event. |
| `events.list` | `swoogo.api.events.list` | `read` | List events. |
| `events.setDates` | `swoogo.api.events.setDates` | `destructive` | Change the dates and times of an event. On a live event the registration page changes at once. A capacity of 0 means no limit, so it does not stop registrations: an earlier close_date does. |
| `events.update` | `swoogo.api.events.update` | `write` | Rename an event, move it to a folder, or change its custom fields. |
| `folders.get` | `swoogo.api.folders.get` | `read` | Get one folder. |
| `folders.list` | `swoogo.api.folders.list` | `read` | List the folders for events. |
| `images.delete` | `swoogo.api.images.delete` | `destructive` | Delete the image of a registrant, contact or sponsor. |
| `images.getUrl` | `swoogo.api.images.getUrl` | `read` | Get the address of the image of a registrant, contact or sponsor. |
| `images.upload` | `swoogo.api.images.upload` | `destructive` | Set or replace the image of a registrant, contact or sponsor, up to 5 MB. A picture of a speaker or sponsor can show on the event website at once. |
| `invitationLists.addContact` | `swoogo.api.invitationLists.addContact` | `destructive` | Put a contact on an invitation list. They may register for the event then. |
| `invitationLists.create` | `swoogo.api.invitationLists.create` | `write` | Create an invitation list. |
| `invitationLists.get` | `swoogo.api.invitationLists.get` | `read` | Get one invitation list. |
| `invitationLists.list` | `swoogo.api.invitationLists.list` | `read` | List invitation lists. |
| `invitationLists.listContacts` | `swoogo.api.invitationLists.listContacts` | `read` | List the contacts on an invitation list. |
| `invitationLists.removeContact` | `swoogo.api.invitationLists.removeContact` | `destructive` | Take a contact off an invitation list. They may no longer register for the event with it. |
| `invitationLists.update` | `swoogo.api.invitationLists.update` | `write` | Rename an invitation list or change its notes. |
| `lineItems.list` | `swoogo.api.lineItems.list` | `read` | List what the registrants of an event chose and what it costs. |
| `lineItems.listChanges` | `swoogo.api.lineItems.listChanges` | `read` | List how the line items of the registrants of an event changed. |
| `packages.create` | `swoogo.api.packages.create` | `destructive` | Create a registration package for an event. People who register see it at once. |
| `packages.delete` | `swoogo.api.packages.delete` | `destructive` | Delete a package for good. Registrants who have it keep it. |
| `packages.get` | `swoogo.api.packages.get` | `read` | Get one package. |
| `packages.getFee` | `swoogo.api.packages.getFee` | `read` | Get what a package costs, with prices for conditions. |
| `packages.list` | `swoogo.api.packages.list` | `read` | List the registration packages of an event. |
| `packages.removeFee` | `swoogo.api.packages.removeFee` | `destructive` | Make a package free. All its prices are cleared, and the API cannot bring them back. |
| `packages.setFee` | `swoogo.api.packages.setFee` | `destructive` | Change what a package costs. Only conditions that exist already can be changed: a key that does not exist is ignored without a message, and an empty text clears a price. People who register see it at once. |
| `packages.update` | `swoogo.api.packages.update` | `destructive` | Change the name or capacity of a package. Only the fields you send change. People who register see it at once. |
| `pages.get` | `swoogo.api.pages.get` | `read` | Get one page. |
| `pages.list` | `swoogo.api.pages.list` | `read` | List the pages of the websites of an event. |
| `questions.get` | `swoogo.api.questions.get` | `read` | Get one registration question. |
| `questions.list` | `swoogo.api.questions.list` | `read` | List the registration questions of an event. |
| `registrants.addSession` | `swoogo.api.registrants.addSession` | `destructive` | Add a session to a registrant. It fails when the session is full or overlaps, unless override_capacity_errors is true. send_email decides whether they get a confirmation. |
| `registrants.addToGroup` | `swoogo.api.registrants.addToGroup` | `destructive` | Put a registrant in a group. group_id is the id of the first registrant of the group. What they paid and owe moves to that person. |
| `registrants.addToWaitlist` | `swoogo.api.registrants.addToWaitlist` | `write` | Put a registrant on the waitlist of a full session. |
| `registrants.approve` | `swoogo.api.registrants.approve` | `destructive` | Approve someone who applied to attend. Swoogo emails them. |
| `registrants.checkIn` | `swoogo.api.registrants.checkIn` | `write` | Mark a registrant as attended, confirmed or no show. Only someone who is confirmed or attended can be checked in. The automations of the event may email them. |
| `registrants.checkSession` | `swoogo.api.registrants.checkSession` | `read` | Check whether a registrant can get a session, by capacity and conflicts. Nothing is added. |
| `registrants.create` | `swoogo.api.registrants.create` | `destructive` | Register someone for an event. The status is confirmed unless you give another. send_email decides whether they get the confirmation. The automations of the event may email them. |
| `registrants.createPrefilledLink` | `swoogo.api.registrants.createPrefilledLink` | `write` | Make a link to the registration form with details filled in. Nobody is registered or emailed. |
| `registrants.deny` | `swoogo.api.registrants.deny` | `destructive` | Turn down someone who applied to attend. Swoogo emails them. |
| `registrants.get` | `swoogo.api.registrants.get` | `read` | Get one registrant. |
| `registrants.list` | `swoogo.api.registrants.list` | `read` | List the registrants of an event with their status, sessions and what they paid. |
| `registrants.removeFromGroup` | `swoogo.api.registrants.removeFromGroup` | `destructive` | Take a registrant out of a group. What they paid and owe moves back to them. |
| `registrants.removeFromWaitlist` | `swoogo.api.registrants.removeFromWaitlist` | `destructive` | Take a registrant off the waitlist of a session. They lose their place. |
| `registrants.removeSession` | `swoogo.api.registrants.removeSession` | `destructive` | Take a session away from a registrant. |
| `registrants.sendEmail` | `swoogo.api.registrants.sendEmail` | `destructive` | Send a registrant one of the emails of the event: confirmation, reminder to finish, change or cancellation. It does not change their registration. |
| `registrants.setRegistration` | `swoogo.api.registrants.setRegistration` | `destructive` | Change the email address, status, package, registration type or sessions of a registrant. session_ids replaces the whole list. What they owe can change. The automations of the event may email them. |
| `registrants.update` | `swoogo.api.registrants.update` | `write` | Change the name, contact details or custom fields of a registrant. Only the fields you send change. For the email address, status, package, type and sessions use registrants.setRegistration. The automations of the event may email them. |
| `registrationTypes.create` | `swoogo.api.registrationTypes.create` | `destructive` | Create a registration type for an event. People who register see it at once. |
| `registrationTypes.delete` | `swoogo.api.registrationTypes.delete` | `destructive` | Delete a registration type for good. Registrants who have it keep it. |
| `registrationTypes.get` | `swoogo.api.registrationTypes.get` | `read` | Get one registration type. |
| `registrationTypes.list` | `swoogo.api.registrationTypes.list` | `read` | List the registration types of an event. |
| `registrationTypes.update` | `swoogo.api.registrationTypes.update` | `destructive` | Change the name or capacity of a registration type. Only the fields you send change. People who register see it at once. |
| `scans.create` | `swoogo.api.scans.create` | `write` | Record a scan of a registrant at a session, as if their badge was scanned. |
| `scans.delete` | `swoogo.api.scans.delete` | `destructive` | Delete the scan of a registrant at a session. |
| `scans.list` | `swoogo.api.scans.list` | `read` | List the check-in scans at the sessions of an event. |
| `sessionFields.create` | `swoogo.api.sessionFields.create` | `write` | Create a custom field for sessions. |
| `sessionFields.delete` | `swoogo.api.sessionFields.delete` | `destructive` | Delete a custom field for sessions, with what is stored in it. |
| `sessionFields.get` | `swoogo.api.sessionFields.get` | `read` | Get one custom field for sessions. |
| `sessionFields.list` | `swoogo.api.sessionFields.list` | `read` | List the custom fields sessions can have. |
| `sessionFields.update` | `swoogo.api.sessionFields.update` | `destructive` | Change a custom field for sessions. A choice with delete true is deleted. |
| `sessionLocations.create` | `swoogo.api.sessionLocations.create` | `write` | Create a session location. |
| `sessionLocations.delete` | `swoogo.api.sessionLocations.delete` | `destructive` | Delete a session location for good. Its sessions need another one. |
| `sessionLocations.get` | `swoogo.api.sessionLocations.get` | `read` | Get one session location. |
| `sessionLocations.list` | `swoogo.api.sessionLocations.list` | `read` | List the rooms for the sessions of an event. |
| `sessionLocations.update` | `swoogo.api.sessionLocations.update` | `write` | Change a session location. Only the fields you send change. |
| `sessions.create` | `swoogo.api.sessions.create` | `destructive` | Create a session in an event. Its status is live unless you give another, so on a live event it can be on the agenda at once. |
| `sessions.delete` | `swoogo.api.sessions.delete` | `destructive` | Delete a session for good. Everyone who has it loses it. |
| `sessions.get` | `swoogo.api.sessions.get` | `read` | Get one session. |
| `sessions.getFee` | `swoogo.api.sessions.getFee` | `read` | Get what a session costs, with prices for conditions. |
| `sessions.list` | `swoogo.api.sessions.list` | `read` | List the sessions of an event. |
| `sessions.removeFee` | `swoogo.api.sessions.removeFee` | `destructive` | Make a session free. All its prices are cleared, and the API cannot bring them back. |
| `sessions.setFee` | `swoogo.api.sessions.setFee` | `destructive` | Change what a session costs. Only conditions that exist already can be changed: a key that does not exist is ignored without a message, and an empty text clears a price. People who register see it at once. |
| `sessions.setSchedule` | `swoogo.api.sessions.setSchedule` | `destructive` | Change the time, place, track, capacity, status or selection rules of a session. Only the fields you send change. On a live agenda people see it at once. |
| `sessions.update` | `swoogo.api.sessions.update` | `write` | Change the name, texts or custom fields of a session. They change on a live agenda at once. For time, place, capacity and status use sessions.setSchedule. |
| `speakerApplicants.create` | `swoogo.api.speakerApplicants.create` | `write` | Add a person to the call for speakers of an event. |
| `speakerApplicants.delete` | `swoogo.api.speakerApplicants.delete` | `destructive` | Remove a person from a call for speakers for good. Their submissions can be affected. |
| `speakerApplicants.get` | `swoogo.api.speakerApplicants.get` | `read` | Get one person in a call for speakers. |
| `speakerApplicants.list` | `swoogo.api.speakerApplicants.list` | `read` | List the people in the call for speakers of an event. |
| `speakerApplicants.update` | `swoogo.api.speakerApplicants.update` | `destructive` | Decide whether a person in a call for speakers may submit sessions, review them, or both. |
| `speakers.addSessions` | `swoogo.api.speakers.addSessions` | `destructive` | Give a speaker one or more sessions. They can show on the event website at once. |
| `speakers.create` | `swoogo.api.speakers.create` | `destructive` | Make a contact a speaker of an event. Name and biography come from the contact: change them with contacts.update. Speakers can show on the event website. |
| `speakers.delete` | `swoogo.api.speakers.delete` | `destructive` | Remove a speaker from an event with their sessions. The contact stays. |
| `speakers.get` | `swoogo.api.speakers.get` | `read` | Get one speaker. |
| `speakers.list` | `swoogo.api.speakers.list` | `read` | List the speakers of an event. |
| `speakers.removeSession` | `swoogo.api.speakers.removeSession` | `destructive` | Take a session away from a speaker. |
| `sponsorFields.create` | `swoogo.api.sponsorFields.create` | `write` | Create a custom field for sponsors. |
| `sponsorFields.delete` | `swoogo.api.sponsorFields.delete` | `destructive` | Delete a custom field for sponsors, with what is stored in it. |
| `sponsorFields.get` | `swoogo.api.sponsorFields.get` | `read` | Get one custom field for sponsors. |
| `sponsorFields.list` | `swoogo.api.sponsorFields.list` | `read` | List the custom fields sponsors can have. |
| `sponsorFields.update` | `swoogo.api.sponsorFields.update` | `destructive` | Change a custom field for sponsors. A choice with delete true is deleted. |
| `sponsors.create` | `swoogo.api.sponsors.create` | `destructive` | Create a sponsor for an event. Sponsors can show on the event website. |
| `sponsors.delete` | `swoogo.api.sponsors.delete` | `destructive` | Delete a sponsor for good, with its attendance and custom fields. |
| `sponsors.get` | `swoogo.api.sponsors.get` | `read` | Get one sponsor. |
| `sponsors.list` | `swoogo.api.sponsors.list` | `read` | List the sponsors of an event. |
| `sponsors.update` | `swoogo.api.sponsors.update` | `write` | Change a sponsor. Only the fields you send change. They can change on the event website at once. |
| `sponsorVisits.get` | `swoogo.api.sponsorVisits.get` | `read` | Get one sponsor visit. |
| `sponsorVisits.list` | `swoogo.api.sponsorVisits.list` | `read` | List who visited the sponsors of an event. |
| `submissionReviews.create` | `swoogo.api.submissionReviews.create` | `write` | Create a review of a submission. |
| `submissionReviews.delete` | `swoogo.api.submissionReviews.delete` | `destructive` | Delete a review of a submission for good. |
| `submissionReviews.get` | `swoogo.api.submissionReviews.get` | `read` | Get one review of a submission. |
| `submissionReviews.list` | `swoogo.api.submissionReviews.list` | `read` | List the reviews of submissions for an event. |
| `submissionReviews.update` | `swoogo.api.submissionReviews.update` | `write` | Change a review of a submission. Only the fields you send change. |
| `submissions.create` | `swoogo.api.submissions.create` | `write` | Create a submission. |
| `submissions.delete` | `swoogo.api.submissions.delete` | `destructive` | Delete a submission for good, with its reviews. |
| `submissions.get` | `swoogo.api.submissions.get` | `read` | Get one submission. |
| `submissions.list` | `swoogo.api.submissions.list` | `read` | List the submissions to the call for speakers of an event. |
| `submissions.update` | `swoogo.api.submissions.update` | `write` | Change a submission. Only the fields you send change. |
| `surveys.compareSessions` | `swoogo.api.surveys.compareSessions` | `read` | Compare the sessions of a survey by their results. |
| `surveys.get` | `swoogo.api.surveys.get` | `read` | Get one survey. |
| `surveys.getResults` | `swoogo.api.surveys.getResults` | `read` | Get the counts and averages of a survey. |
| `surveys.list` | `swoogo.api.surveys.list` | `read` | List surveys. |
| `surveys.listQuestions` | `swoogo.api.surveys.listQuestions` | `read` | List the questions of a survey. |
| `surveys.listResponses` | `swoogo.api.surveys.listResponses` | `read` | List the responses to a survey, or to all surveys of an event. |
| `tracks.create` | `swoogo.api.tracks.create` | `write` | Create a session track. |
| `tracks.delete` | `swoogo.api.tracks.delete` | `destructive` | Delete a session track for good. Its sessions lose their track. |
| `tracks.get` | `swoogo.api.tracks.get` | `read` | Get one session track. |
| `tracks.list` | `swoogo.api.tracks.list` | `read` | List the session tracks of an event. |
| `tracks.update` | `swoogo.api.tracks.update` | `write` | Change a session track. Only the fields you send change. |
| `transactions.create` | `swoogo.api.transactions.create` | `destructive` | Record a payment or refund that happened outside Swoogo, such as a bank transfer or check. No money moves, but what the registrant owes changes. The reference shows amounts with and without a minus and does not say which one a refund takes: look at the balance of the registrant afterwards. |
| `transactions.delete` | `swoogo.api.transactions.delete` | `destructive` | Delete a transaction for good. What the registrant owes changes. |
| `transactions.get` | `swoogo.api.transactions.get` | `read` | Get one transaction. |
| `transactions.list` | `swoogo.api.transactions.list` | `read` | List the payments and refunds of an event. |
| `webhookGroups.create` | `swoogo.api.webhookGroups.create` | `destructive` | Create a webhook group. |
| `webhookGroups.delete` | `swoogo.api.webhookGroups.delete` | `destructive` | Delete a webhook group for good with all its webhooks. |
| `webhookGroups.get` | `swoogo.api.webhookGroups.get` | `read` | Get one webhook group. The values of its headers are hidden. |
| `webhookGroups.list` | `swoogo.api.webhookGroups.list` | `read` | List webhook groups. The values of their headers are hidden. |
| `webhookGroups.update` | `swoogo.api.webhookGroups.update` | `destructive` | Change a webhook group. Only the fields you send change. |
| `webhooks.create` | `swoogo.api.webhooks.create` | `destructive` | Send changes to an address. The calls hold the details of registrants, and Swoogo does not sign them. |
| `webhooks.delete` | `swoogo.api.webhooks.delete` | `destructive` | Delete a webhook for good. Its address gets no more calls. |
| `webhooks.get` | `swoogo.api.webhooks.get` | `read` | Get one webhook. Of its address only the server is shown, and header values are hidden. |
| `webhooks.list` | `swoogo.api.webhooks.list` | `read` | List webhooks. Of their addresses only the server is shown, and header values are hidden. |
| `webhooks.update` | `swoogo.api.webhooks.update` | `destructive` | Change a webhook. Header values that are saved already may go to a new address too, so give headers whenever you change the address. |
| `websites.get` | `swoogo.api.websites.get` | `read` | Get one event website. |
| `websites.list` | `swoogo.api.websites.list` | `read` | List the websites of an event. |

## Auth

In Swoogo, open My Profile > API Credentials and copy the consumer key and the consumer secret. The API can do what your user can do, so a user made for this connection is best. The terms of a free trial do not allow sharing its credentials, so it takes a paid account.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/swoogo

## License

Apache-2.0
