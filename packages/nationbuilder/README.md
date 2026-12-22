# @corsair-dev/nationbuilder

Manage NationBuilder records and read v2 JSON:API collections.

## Install

```bash
pnpm add @corsair-dev/nationbuilder
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `asyncProcesses.get` | `nationbuilder.api.asyncProcesses.get` | `read` | Returns the async process that matches the given token. |
| `automationEnrollments.create` | `nationbuilder.api.automationEnrollments.create` | `destructive` | Creates an automation enrollment from given data. |
| `automationEnrollments.delete` | `nationbuilder.api.automationEnrollments.delete` | `destructive` | Permanently removes the automation enrollments that matches the given ID. |
| `automationEnrollments.get` | `nationbuilder.api.automationEnrollments.get` | `read` | Returns the automation enrollments that matches the given ID. |
| `automationEnrollments.list` | `nationbuilder.api.automationEnrollments.list` | `read` | Lists all automation enrollments. |
| `automations.archive` | `nationbuilder.api.automations.archive` | `destructive` | Archives an existing automation. |
| `automations.create` | `nationbuilder.api.automations.create` | `destructive` | Creates an automation from given data. |
| `automations.get` | `nationbuilder.api.automations.get` | `read` | Returns the automation that matches the given ID. |
| `automations.list` | `nationbuilder.api.automations.list` | `read` | List automations in the connected NationBuilder nation. |
| `automations.update` | `nationbuilder.api.automations.update` | `destructive` | Updates an existing automation. |
| `ballots.create` | `nationbuilder.api.ballots.create` | `destructive` | Creates a ballot from given data. |
| `ballots.delete` | `nationbuilder.api.ballots.delete` | `destructive` | Permanently removes the ballot that matches the given ID. |
| `ballots.get` | `nationbuilder.api.ballots.get` | `read` | Returns the JSON:API resource object for a single ballot. |
| `ballots.list` | `nationbuilder.api.ballots.list` | `read` | List ballots in the connected NationBuilder nation. |
| `ballots.update` | `nationbuilder.api.ballots.update` | `destructive` | Updates an existing ballot. |
| `broadcasters.get` | `nationbuilder.api.broadcasters.get` | `read` | Returns the broadcaster that matches the given ID. |
| `broadcasters.list` | `nationbuilder.api.broadcasters.list` | `read` | Lists all broadcasters. |
| `contacts.create` | `nationbuilder.api.contacts.create` | `destructive` | Creates a contact from given data. |
| `contacts.delete` | `nationbuilder.api.contacts.delete` | `destructive` | Permanently removes the contact that matches the given ID. |
| `contacts.get` | `nationbuilder.api.contacts.get` | `read` | Returns the contact that matches the given ID. |
| `contacts.list` | `nationbuilder.api.contacts.list` | `read` | List contacts in the connected NationBuilder nation. |
| `contacts.update` | `nationbuilder.api.contacts.update` | `destructive` | Updates an existing contact. |
| `customFields.get` | `nationbuilder.api.customFields.get` | `read` | Returns the custom field that matches the given ID. |
| `customFields.list` | `nationbuilder.api.customFields.list` | `read` | Lists all custom fields. |
| `donations.create` | `nationbuilder.api.donations.create` | `destructive` | Creates a donation from given data. |
| `donations.delete` | `nationbuilder.api.donations.delete` | `destructive` | Permanently removes the donation that matches the given ID. |
| `donations.get` | `nationbuilder.api.donations.get` | `read` | Returns the donation that matches the given ID. |
| `donations.list` | `nationbuilder.api.donations.list` | `read` | List donations in the connected NationBuilder nation. |
| `donations.update` | `nationbuilder.api.donations.update` | `destructive` | Updates an existing donation. |
| `donationTrackingCodes.create` | `nationbuilder.api.donationTrackingCodes.create` | `write` | Creates a donation tracking code from given data. |
| `donationTrackingCodes.delete` | `nationbuilder.api.donationTrackingCodes.delete` | `destructive` | Permanently removes the donation tracking code that matches the given ID. |
| `donationTrackingCodes.get` | `nationbuilder.api.donationTrackingCodes.get` | `read` | Returns the donation tracking code that matches the given ID. |
| `donationTrackingCodes.list` | `nationbuilder.api.donationTrackingCodes.list` | `read` | Lists all donation tracking codes. |
| `donationTrackingCodes.update` | `nationbuilder.api.donationTrackingCodes.update` | `write` | Updates an existing donation tracking code. |
| `elections.create` | `nationbuilder.api.elections.create` | `write` | Creates a election from given data. |
| `elections.delete` | `nationbuilder.api.elections.delete` | `destructive` | Permanently removes the election that matches the given ID. |
| `elections.get` | `nationbuilder.api.elections.get` | `read` | Returns the election that matches the given ID. |
| `elections.list` | `nationbuilder.api.elections.list` | `read` | List elections in the connected NationBuilder nation. |
| `elections.update` | `nationbuilder.api.elections.update` | `write` | Updates an existing election. |
| `eventRsvps.create` | `nationbuilder.api.eventRsvps.create` | `destructive` | Creates an event RSVP. Event RSVPs must contain enough signup data to find an existing signup in the nation, or create a new one. This means callers must provide a first name, last name, and email as part of the Event RSVP payload, which will be matched to an existing signup or will create a new signup with that data. Alternatively, callers may sidepost a signup resource as part of the payload. See sideposting documentation for details. |
| `eventRsvps.delete` | `nationbuilder.api.eventRsvps.delete` | `destructive` | Delete the event RSVP matching the provided ID. |
| `eventRsvps.get` | `nationbuilder.api.eventRsvps.get` | `read` | Show the event RSVP matching the provided ID. |
| `eventRsvps.list` | `nationbuilder.api.eventRsvps.list` | `read` | Lists all event RSVPs in a nation. |
| `eventRsvps.update` | `nationbuilder.api.eventRsvps.update` | `destructive` | Updates an existing event RSVP. Note that first name, last name, and email are NOT propagated to the event RSVP's signup. You must update the signup via a sidepost payload, or update the signup directly via the signup resource. |
| `events.create` | `nationbuilder.api.events.create` | `destructive` | Create events with the provided payload. Events must be created with a page resource, which can be sideposted as shown in the example payload. Events must also have a start_at time. |
| `events.delete` | `nationbuilder.api.events.delete` | `destructive` | Permanently removes the event that matches the given ID. |
| `events.get` | `nationbuilder.api.events.get` | `read` | Returns the event that matches the given ID. |
| `events.list` | `nationbuilder.api.events.list` | `read` | Lists all events within a nation. |
| `events.update` | `nationbuilder.api.events.update` | `destructive` | Updates an existing event. |
| `eventTicketLevels.create` | `nationbuilder.api.eventTicketLevels.create` | `destructive` | Creates an event ticket level. Ticket levels must be associated with an event, have a name, a number indicating how many tickets are included in a single purchase, a limit indicating the max number of tickets that can be sold, and an amount in cents indicating the cost of purchasing tickets at this ticket level. |
| `eventTicketLevels.delete` | `nationbuilder.api.eventTicketLevels.delete` | `destructive` | Permanently removes the event ticket level that matches the given ID. |
| `eventTicketLevels.get` | `nationbuilder.api.eventTicketLevels.get` | `read` | Returns the event ticket level that matches the given ID. |
| `eventTicketLevels.list` | `nationbuilder.api.eventTicketLevels.list` | `read` | Lists all event ticket levels in the nation. To request ticket levels for a specific event, filter on event_id using query filtering, `filter[event_id]=123`. Both the Event and Event RSVPs associated with a ticket level can be sideloaded. |
| `eventTicketLevels.update` | `nationbuilder.api.eventTicketLevels.update` | `destructive` | Updates an existing event ticket level with values provided in the payload. |
| `imports.get` | `nationbuilder.api.imports.get` | `read` | Returns the import that matches the given ID. |
| `imports.list` | `nationbuilder.api.imports.list` | `read` | List imports in the connected NationBuilder nation. |
| `lists.addSignups` | `nationbuilder.api.lists.addSignups` | `destructive` | Add Signup IDs to list via an asynchronous process. Returns the token of an asynchronous process that can be queried using another endpoint. Accepts up to 10,000 signup IDs in a single payload. |
| `lists.create` | `nationbuilder.api.lists.create` | `destructive` | Creates a list from given data. |
| `lists.delete` | `nationbuilder.api.lists.delete` | `destructive` | Permanently removes the list that matches the given ID. |
| `lists.get` | `nationbuilder.api.lists.get` | `read` | Returns the list that matches the given ID. |
| `lists.list` | `nationbuilder.api.lists.list` | `read` | List lists in the connected NationBuilder nation. |
| `lists.listSignups` | `nationbuilder.api.lists.listSignups` | `read` | Lists all signups for a given list. |
| `lists.removeSignups` | `nationbuilder.api.lists.removeSignups` | `destructive` | Remove Signup IDs from a list via an asynchronous process. Returns the token of an asynchronous process that can be queried using another endpoint. Accepts up to 10,000 signup IDs in a single payload. |
| `lists.tag` | `nationbuilder.api.lists.tag` | `destructive` | Tag signups in list via an asynchronous process. If the tag does not exist it is created. Returns the token of an asyncrhronously process that can be queried using another endpoint. |
| `lists.untag` | `nationbuilder.api.lists.untag` | `destructive` | Remove tag from signups in list via an asynchronous process. Returns the token of an asyncrhronously process that can be queried using another endpoint. |
| `lists.update` | `nationbuilder.api.lists.update` | `destructive` | Updates an existing list. |
| `mailings.get` | `nationbuilder.api.mailings.get` | `read` | Returns the mailing that matches the given ID. |
| `mailings.list` | `nationbuilder.api.mailings.list` | `read` | List mailings in the connected NationBuilder nation. |
| `memberships.create` | `nationbuilder.api.memberships.create` | `destructive` | Creates a membership from given data. |
| `memberships.delete` | `nationbuilder.api.memberships.delete` | `destructive` | Permanently removes the membership that matches the given ID. |
| `memberships.get` | `nationbuilder.api.memberships.get` | `read` | Returns the membership that matches the given ID. |
| `memberships.list` | `nationbuilder.api.memberships.list` | `read` | List memberships in the connected NationBuilder nation. |
| `memberships.update` | `nationbuilder.api.memberships.update` | `destructive` | Updates an existing membership. |
| `membershipTypes.create` | `nationbuilder.api.membershipTypes.create` | `destructive` | Creates a membership type from given data. |
| `membershipTypes.delete` | `nationbuilder.api.membershipTypes.delete` | `destructive` | Permanently removes the membership type that matches the given ID. |
| `membershipTypes.get` | `nationbuilder.api.membershipTypes.get` | `read` | Returns the membership type that matches the given ID. |
| `membershipTypes.list` | `nationbuilder.api.membershipTypes.list` | `read` | Lists all membership types. |
| `membershipTypes.update` | `nationbuilder.api.membershipTypes.update` | `destructive` | Updates an existing membership type. |
| `pages.create` | `nationbuilder.api.pages.create` | `destructive` | Creates a page from given data. |
| `pages.delete` | `nationbuilder.api.pages.delete` | `destructive` | Permanently removes the page that matches the given ID. |
| `pages.get` | `nationbuilder.api.pages.get` | `read` | Returns the JSON:API resource object for a single page. |
| `pages.list` | `nationbuilder.api.pages.list` | `read` | List pages in the connected NationBuilder nation. |
| `pages.update` | `nationbuilder.api.pages.update` | `destructive` | Updates an existing page. |
| `pathHistories.get` | `nationbuilder.api.pathHistories.get` | `read` | Returns the JSON:API resource object for a single path history. |
| `pathHistories.list` | `nationbuilder.api.pathHistories.list` | `read` | Lists all path histories. |
| `pathJourneys.abandon` | `nationbuilder.api.pathJourneys.abandon` | `destructive` | Marks the path journey as abandoned, optionally recording an abandonment reason. |
| `pathJourneys.complete` | `nationbuilder.api.pathJourneys.complete` | `destructive` | Marks the path journey as completed, optionally recording a completion reason. |
| `pathJourneys.create` | `nationbuilder.api.pathJourneys.create` | `destructive` | Creates a path journey from given data. |
| `pathJourneys.get` | `nationbuilder.api.pathJourneys.get` | `read` | Returns the JSON:API resource object for a single path journey. |
| `pathJourneys.list` | `nationbuilder.api.pathJourneys.list` | `read` | Lists all path journeys. |
| `pathJourneys.reactivate` | `nationbuilder.api.pathJourneys.reactivate` | `destructive` | Returns an abandoned or completed path journey to active status. |
| `pathJourneys.update` | `nationbuilder.api.pathJourneys.update` | `destructive` | Updates an existing path journey. |
| `pathJourneys.void` | `nationbuilder.api.pathJourneys.void` | `destructive` | Voids the path journey so it is excluded from path reporting. |
| `pathJourneyStatusChanges.create` | `nationbuilder.api.pathJourneyStatusChanges.create` | `destructive` | Creates a path journey status change from given data. |
| `pathJourneyStatusChanges.delete` | `nationbuilder.api.pathJourneyStatusChanges.delete` | `destructive` | Permanently removes the path journey status change that matches the given ID. |
| `pathJourneyStatusChanges.get` | `nationbuilder.api.pathJourneyStatusChanges.get` | `read` | Returns the path journey status change that matches the given ID. |
| `pathJourneyStatusChanges.list` | `nationbuilder.api.pathJourneyStatusChanges.list` | `read` | Lists all path journey status changes. |
| `pathJourneyStatusChanges.update` | `nationbuilder.api.pathJourneyStatusChanges.update` | `destructive` | Updates an existing path journey status change. |
| `paths.create` | `nationbuilder.api.paths.create` | `write` | Creates a path from given data. |
| `paths.delete` | `nationbuilder.api.paths.delete` | `destructive` | Permanently removes the path that matches the given ID. |
| `paths.get` | `nationbuilder.api.paths.get` | `read` | Returns the JSON:API resource object for a single path. |
| `paths.list` | `nationbuilder.api.paths.list` | `read` | List paths in the connected NationBuilder nation. |
| `paths.update` | `nationbuilder.api.paths.update` | `write` | Updates an existing path. |
| `pathSteps.create` | `nationbuilder.api.pathSteps.create` | `write` | Creates a path step from given data. If the position you specify is already taken by another step on the path, your step will be placed at that position and that step and the steps following will be re-ordered. If you do not specify a position, the step will be auto-assigned to the last position in the list of path steps for the related path. |
| `pathSteps.delete` | `nationbuilder.api.pathSteps.delete` | `destructive` | Permanently removes the path step that matches the given ID. |
| `pathSteps.get` | `nationbuilder.api.pathSteps.get` | `read` | Returns the JSON:API resource object for a single path step. |
| `pathSteps.list` | `nationbuilder.api.pathSteps.list` | `read` | List path steps in the connected NationBuilder nation. |
| `pathSteps.update` | `nationbuilder.api.pathSteps.update` | `write` | Updates an existing path step. If the position you specify is already taken by another step on the path, your step will be placed at that position and that step and the steps following will be re-ordered. |
| `petitions.create` | `nationbuilder.api.petitions.create` | `destructive` | Creates a petition from given data. |
| `petitions.delete` | `nationbuilder.api.petitions.delete` | `destructive` | Permanently removes the petition that matches the given ID. |
| `petitions.get` | `nationbuilder.api.petitions.get` | `read` | Returns the JSON:API resource object for a single petition. |
| `petitions.list` | `nationbuilder.api.petitions.list` | `read` | List petitions in the connected NationBuilder nation. |
| `petitions.update` | `nationbuilder.api.petitions.update` | `destructive` | Updates an existing petition. |
| `petitionSignatures.create` | `nationbuilder.api.petitionSignatures.create` | `destructive` | Creates a petition signature from given data. |
| `petitionSignatures.delete` | `nationbuilder.api.petitionSignatures.delete` | `destructive` | Permanently removes the petition signature that matches the given ID. |
| `petitionSignatures.get` | `nationbuilder.api.petitionSignatures.get` | `read` | Returns the JSON:API resource object for a single petition signature. |
| `petitionSignatures.list` | `nationbuilder.api.petitionSignatures.list` | `read` | Lists all petition signatures. |
| `petitionSignatures.update` | `nationbuilder.api.petitionSignatures.update` | `destructive` | Updates an existing petition signature. |
| `pledges.create` | `nationbuilder.api.pledges.create` | `destructive` | Creates a pledge from given data. |
| `pledges.delete` | `nationbuilder.api.pledges.delete` | `destructive` | Permanently removes the pledge that matches the given ID. |
| `pledges.get` | `nationbuilder.api.pledges.get` | `read` | Returns the pledge that matches the given ID. |
| `pledges.list` | `nationbuilder.api.pledges.list` | `read` | List pledges in the connected NationBuilder nation. |
| `pledges.update` | `nationbuilder.api.pledges.update` | `destructive` | Updates an existing pledge. |
| `precincts.create` | `nationbuilder.api.precincts.create` | `write` | Creates a precinct from given data. |
| `precincts.delete` | `nationbuilder.api.precincts.delete` | `destructive` | Permanently removes the precinct that matches the given ID. |
| `precincts.get` | `nationbuilder.api.precincts.get` | `read` | Returns the precinct that matches the given ID. |
| `precincts.list` | `nationbuilder.api.precincts.list` | `read` | List precincts in the connected NationBuilder nation. |
| `precincts.update` | `nationbuilder.api.precincts.update` | `write` | Updates an existing precinct. |
| `recurringDonations.cancel` | `nationbuilder.api.recurringDonations.cancel` | `destructive` | Cancels a recurring donation NationBuilder does not bill. Recurring donations NationBuilder bills are canceled in the control panel or the supporter portal, and return 400 here. The recurring donation is always canceled immediately: its status becomes `canceled`, `canceled_date` is set, and a `Recurring Donation Canceled` activity is written. What happens to the membership it pays for depends on the body. `data.canceled_date` — stamps that date on the recurring donation and its activity instead of now. Send this to import a series that already ended. It only changes the recorded date: the membership is still canceled now unless `data.membership_expires_on` is sent. No `data.membership_expires_on` — the membership is canceled now as well. `data.membership_expires_on` — the membership stays active until that date, with a `Membership Cancelation Scheduled` activity attributed to the token owner. The nightly membership job cancels it on that date. Send this to honour the period the donor already paid for. There is no default; the recurring donation's `next_bill_date` is not used as one. |
| `recurringDonations.create` | `nationbuilder.api.recurringDonations.create` | `destructive` | Records an unmanaged recurring donation: an external processor bills the donor and NationBuilder only records the series. `signup_id`, `amount_in_cents`, `frequency` and `start_date` are required. `payment_type` is always `donation`. `merchant_account_id` is read-only, so every recurring donation created here is unmanaged. Membership — to record which membership the series pays for, send the membership as a relationship. See `recurring_donation_membership_relationship`. |
| `recurringDonations.delete` | `nationbuilder.api.recurringDonations.delete` | `destructive` | Deletes a recurring donation and writes a `Recurring Donation Deleted` activity. The link to a membership goes with it; the membership itself is untouched. A recurring donation with donations attached cannot be deleted, because nothing would clean up those donations. Unlink or delete them first. |
| `recurringDonations.get` | `nationbuilder.api.recurringDonations.get` | `read` | Returns the recurring donation that matches the given ID. |
| `recurringDonations.list` | `nationbuilder.api.recurringDonations.list` | `read` | Lists recurring donations. A recurring donation is *managed* when NationBuilder bills it and *unmanaged* when an external processor bills it and NationBuilder only records it. Use `filter[managed]=false` to list unmanaged recurring donations. |
| `recurringDonations.update` | `nationbuilder.api.recurringDonations.update` | `destructive` | Updates a recurring donation. Which fields you may send depends on who bills it. Unmanaged — the non-billing fields plus `amount_in_cents` and `status`. Managed — the non-billing fields only. Sending `amount_in_cents` or `status` returns 400, because NationBuilder bills the donor and the gateway owns them. `signup_id` and `frequency` are create-only. `merchant_account_id` is read-only. `canceled` is not a `status` you can send; cancel with `PATCH /api/v2/recurring_donations/{id}/cancel`. A membership relationship associates a membership with a recurring donation that has none. Sending the membership it already has changes nothing. See `recurring_donation_membership_relationship`. |
| `relationships.create` | `nationbuilder.api.relationships.create` | `write` | Creates a relationship from given data. Valid relationship types are affiliate-affiliate, alum-school, assistant-assisted, board_member-organization, candidate-committee, chapter-parent, child-parent, consultant-organization, employee-employer, family_partner-family_partner, friend-friend, member-organization, mentee-mentor, partner-partner, primary_contact-organization, relative-relative, representative-constituent, resident-organization, sibling-sibling, spouse-spouse, student-school, student-teacher, subordinate-manager, subsidiary-parent, treasurer-committee. first_signup_id corresponds with the ID of the signup on the first role listed, and second_signup_id corresponds with the ID of the signup on the second role listed in the relationship type. |
| `relationships.delete` | `nationbuilder.api.relationships.delete` | `destructive` | Permanently removes the relationship that matches the given ID. |
| `relationships.get` | `nationbuilder.api.relationships.get` | `read` | Returns the relationship that matches the given ID. |
| `relationships.list` | `nationbuilder.api.relationships.list` | `read` | Lists all relationships. |
| `relationships.update` | `nationbuilder.api.relationships.update` | `write` | Updates an existing relationship. Valid relationship types are affiliate-affiliate, alum-school, assistant-assisted, board_member-organization, candidate-committee, chapter-parent, child-parent, consultant-organization, employee-employer, family_partner-family_partner, friend-friend, member-organization, mentee-mentor, partner-partner, primary_contact-organization, relative-relative, representative-constituent, resident-organization, sibling-sibling, spouse-spouse, student-school, student-teacher, subordinate-manager, subsidiary-parent, treasurer-committee. first_signup_id corresponds with the ID of the signup on the first role listed, and second_signup_id corresponds with the ID of the signup on the second role listed in the relationship type. |
| `signupProfiles.create` | `nationbuilder.api.signupProfiles.create` | `destructive` | Creates a signup profile from given data. |
| `signupProfiles.delete` | `nationbuilder.api.signupProfiles.delete` | `destructive` | Delete signup_profile with provided ID. |
| `signupProfiles.get` | `nationbuilder.api.signupProfiles.get` | `read` | Returns the JSON:API resource object for a single signup profile. |
| `signupProfiles.list` | `nationbuilder.api.signupProfiles.list` | `read` | Lists all signup profiles. |
| `signupProfiles.update` | `nationbuilder.api.signupProfiles.update` | `destructive` | Updates an existing signup profile. |
| `signups.create` | `nationbuilder.api.signups.create` | `destructive` | Creates a signup from given data. |
| `signups.delete` | `nationbuilder.api.signups.delete` | `destructive` | Permanently removes the signup that matches the given ID. |
| `signups.get` | `nationbuilder.api.signups.get` | `read` | Returns the JSON:API resource object for a single signup. |
| `signups.getCurrent` | `nationbuilder.api.signups.getCurrent` | `read` | Returns the signup associated with the current access token. |
| `signups.list` | `nationbuilder.api.signups.list` | `read` | List signups in the connected NationBuilder nation. |
| `signups.push` | `nationbuilder.api.signups.push` | `destructive` | This endpoint attempts to match the input person resource to a person already in the nation. If a match is found, the matched person is updated and a 200 status code is returned. If a match is not found, a new person is created and a 201 status code is returned. Matches are found by including one of the following IDs in the request: - civicrm_id - county_file_id - dw_id - external_id - email - facebook_username - ngp_id - salesforce_id - twitter_login - van_id The push endpoint also accepts all sideposted data that is allowed on the signup resource's create and update endpoints. Please see the top-level sideposting documentation for more information on sideposting signup relationships. |
| `signups.update` | `nationbuilder.api.signups.update` | `destructive` | Updates an existing signup. |
| `signupTaggings.create` | `nationbuilder.api.signupTaggings.create` | `destructive` | Creates a signup tagging from given data. |
| `signupTaggings.delete` | `nationbuilder.api.signupTaggings.delete` | `destructive` | Deletes the tagging, removing the tag from the signup. |
| `signupTaggings.get` | `nationbuilder.api.signupTaggings.get` | `read` | Returns the JSON:API resource object for a single signup tagging. |
| `signupTaggings.list` | `nationbuilder.api.signupTaggings.list` | `read` | Lists all signup taggings. |
| `signupTags.create` | `nationbuilder.api.signupTags.create` | `write` | Creates a signup tag from given data. |
| `signupTags.delete` | `nationbuilder.api.signupTags.delete` | `destructive` | Deletes the signup tag and removes it from any signups it is applied to. |
| `signupTags.get` | `nationbuilder.api.signupTags.get` | `read` | Returns the JSON:API resource object for a single signup tag. |
| `signupTags.list` | `nationbuilder.api.signupTags.list` | `read` | List signup tags in the connected NationBuilder nation. |
| `signupTags.update` | `nationbuilder.api.signupTags.update` | `write` | Updates an existing signup tag. |
| `sites.list` | `nationbuilder.api.sites.list` | `read` | List sites in the connected NationBuilder nation. |
| `suggestionBoxes.create` | `nationbuilder.api.suggestionBoxes.create` | `destructive` | Creates a SuggestionBox page from given data. Required attributes: - `site_id` - ID of the site to create the page on - `name` - Display name for the page - `status` - Publication status ('published', 'draft', 'unlisted') Optional attributes: - `slug` - URL-friendly identifier -- `https://yoursite.com/slug` (auto-generated from name if not provided) - `content` - Description/instructions for the page - `tag_list` - Comma-separated list of tags to be used for categorizing Suggestions - `require_image` - Whether suggestions must include images (default: false) - `send_auto_responses` - Enable automatic thank you emails when suggestions are submitted (boolean, default: true) - `auto_response_broadcaster` - Broadcaster ID for automatic thank you responses (integer, defaults to site broadcaster) - `send_response_notifications` - Enable automatic emails when community members respond to suggestions (boolean, default: true) - `response_notification_broadcaster` - Broadcaster ID for community response notifications (integer, defaults to site broadcaster) - `send_official_response_notifications` - Enable automatic email notifications when officials provide answers to suggestions (boolean, default: true) - `official_response_notification_broadcaster` - Broadcaster ID for official response notifications (integer, defaults to site broadcaster) - `point_person_id` - Signup ID of the Point Person assigned to manage Suggestions in this SuggestionBox. |
| `suggestionBoxes.delete` | `nationbuilder.api.suggestionBoxes.delete` | `destructive` | Permanently deletes a SuggestionBox and its associated page. Warning: This action cannot be undone. The SuggestionBox and all its data will be permanently removed from the system. |
| `suggestionBoxes.get` | `nationbuilder.api.suggestionBoxes.get` | `read` | Retrieves a specific SuggestionBox by its ID. |
| `suggestionBoxes.list` | `nationbuilder.api.suggestionBoxes.list` | `read` | Returns a paginated list of all SuggestionBoxes across all sites. |
| `suggestionBoxes.update` | `nationbuilder.api.suggestionBoxes.update` | `destructive` | Make updates to a SuggestionBox. Attributes: - `site_id` - ID of the site to place the SuggestionBox page on - `name` - Display name for the SuggestionBox page - `status` - Publication status ('published', 'draft', 'unlisted') - `slug` - URL-friendly identifier (auto-generated from name if not provided) - `content` - Description/instructions for the SuggestionBox page - `tag_list` - Comma-separated list of tags to accept for related suggestions - `require_image` - Whether suggestions must include images - `send_auto_responses` - Enable automatic thank you emails when suggestions are submitted (boolean, default: true) - `auto_response_broadcaster` - Broadcaster ID for automatic thank you responses (integer, defaults to site broadcaster) - `send_response_notifications` - Enable automatic emails when community members respond to suggestions (boolean, default: true) - `response_notification_broadcaster` - Broadcaster ID for community response notifications (integer, defaults to site broadcaster) - `send_official_response_notifications` - Enable automatic email notifications when officials provide answers to suggestions (boolean, default: true) - `official_response_notification_broadcaster` - Broadcaster ID for official response notifications (integer, defaults to site broadcaster) - `point_person_id` - Signup ID of the Point Person assigned to manage Suggestions in this SuggestionBox. |
| `suggestions.create` | `nationbuilder.api.suggestions.create` | `destructive` | Creates a Suggestion. Required attributes: - `suggestion_box_id` - ID of the SuggestionBox to add this Suggestion to - `headline` - Display name/title for the Suggestion Optional attributes: - `content` - Further explanation of the Suggestion beyond the headline - `slug` - URL-friendly identifier (auto-generated from name if not provided) - `status` - Publication status (defaults to 'published' if not provided) - `recruiter_id` - Signup ID for the person to assign as the recruiter when Suggestions are submitted (defaults to null) - `official_response` - Official response to the Suggestion - `response_type_id` - Status/stage of the Suggestion (defaults to 7 - 'Submitted') - `response_author_id` - Signup ID for the person that provided the official response. (Defaults null, auto-set to the owner of the API key if not provided when first response is provided) - `responded_at` - When responded (defaults to null, auto-set when first responded) - `notify_followers` - Send email to suggestion followers when adding an official response (boolean, write-only, defaults to false). |
| `suggestions.delete` | `nationbuilder.api.suggestions.delete` | `destructive` | Permanently deletes a Suggestion and its associated page. Warning: This action cannot be undone. The Suggestion and all its data will be permanently removed from the system. |
| `suggestions.get` | `nationbuilder.api.suggestions.get` | `read` | Retrieves a specific Suggestion by its ID. |
| `suggestions.list` | `nationbuilder.api.suggestions.list` | `read` | Returns a paginated list of all Suggestions across all SuggestionBoxes. |
| `suggestions.update` | `nationbuilder.api.suggestions.update` | `destructive` | Updates a Suggestion. Required attributes: - `suggestion_box_id` - ID of the SuggestionBox to add this Suggestion to - `headline` - Display name/title for the Suggestion Optional attributes: - `content` - Further explanation of the Suggestion beyond the headline - `slug` - URL-friendly identifier (auto-generated from name if not provided) - `status` - Publication status (defaults to 'published' if not provided) - `recruiter_id` - Signup ID for the person to assign as the recruiter when Suggestions are submitted (defaults to null) - `official_response` - Official response to the Suggestion - `response_type_id` - Status/stage of the Suggestion (defaults to 7 - 'Submitted') - `response_author_id` - Signup ID for the person that provided the official response. (Defaults null, auto-set to the owner of the API key if not provided when first response is provided) - `responded_at` - When responded (defaults to null, auto-set when first responded) - `notify_followers` - Send email to suggestion followers when adding an official response (boolean, write-only, defaults to false) You can provide just text, just status, or both combined to officially respond to a suggestion. |
| `surveyQuestionPossibleResponses.create` | `nationbuilder.api.surveyQuestionPossibleResponses.create` | `destructive` | Creates a survey question possible response from given data. |
| `surveyQuestionPossibleResponses.delete` | `nationbuilder.api.surveyQuestionPossibleResponses.delete` | `destructive` | Permanently removes the survey question possible response that matches the given ID. |
| `surveyQuestionPossibleResponses.get` | `nationbuilder.api.surveyQuestionPossibleResponses.get` | `read` | Returns the survey question possible response that matches the given ID. |
| `surveyQuestionPossibleResponses.list` | `nationbuilder.api.surveyQuestionPossibleResponses.list` | `read` | Lists all survey question possible responses. |
| `surveyQuestionPossibleResponses.update` | `nationbuilder.api.surveyQuestionPossibleResponses.update` | `destructive` | Updates an existing survey question possible response. |
| `surveyQuestionResponses.create` | `nationbuilder.api.surveyQuestionResponses.create` | `destructive` | Creates a survey question response from given data. |
| `surveyQuestionResponses.delete` | `nationbuilder.api.surveyQuestionResponses.delete` | `destructive` | Permanently removes the survey question response that matches the given ID. |
| `surveyQuestionResponses.get` | `nationbuilder.api.surveyQuestionResponses.get` | `read` | Returns the survey question response that matches the given ID. |
| `surveyQuestionResponses.list` | `nationbuilder.api.surveyQuestionResponses.list` | `read` | Lists all survey question responses. |
| `surveyQuestionResponses.update` | `nationbuilder.api.surveyQuestionResponses.update` | `destructive` | Updates an existing survey question response. |
| `surveyQuestions.create` | `nationbuilder.api.surveyQuestions.create` | `destructive` | Creates a survey question from given data. |
| `surveyQuestions.delete` | `nationbuilder.api.surveyQuestions.delete` | `destructive` | Permanently removes the survey question that matches the given ID. |
| `surveyQuestions.get` | `nationbuilder.api.surveyQuestions.get` | `read` | Returns the survey question that matches the given ID. |
| `surveyQuestions.list` | `nationbuilder.api.surveyQuestions.list` | `read` | Lists all survey questions. |
| `surveyQuestions.update` | `nationbuilder.api.surveyQuestions.update` | `destructive` | Updates an existing survey question. |
| `surveys.create` | `nationbuilder.api.surveys.create` | `destructive` | Creates a survey from given data. |
| `surveys.delete` | `nationbuilder.api.surveys.delete` | `destructive` | Permanently removes the survey that matches the given ID. |
| `surveys.get` | `nationbuilder.api.surveys.get` | `read` | Returns the survey that matches the given ID. |
| `surveys.list` | `nationbuilder.api.surveys.list` | `read` | List surveys in the connected NationBuilder nation. |
| `surveys.update` | `nationbuilder.api.surveys.update` | `destructive` | Updates an existing survey. |
| `voters.create` | `nationbuilder.api.voters.create` | `destructive` | Creates a voter from given data. |
| `voters.delete` | `nationbuilder.api.voters.delete` | `destructive` | Permanently removes the voter that matches the given ID. |
| `voters.get` | `nationbuilder.api.voters.get` | `read` | Returns the JSON:API resource object for a single voter. |
| `voters.list` | `nationbuilder.api.voters.list` | `read` | List voters in the connected NationBuilder nation. |
| `voters.update` | `nationbuilder.api.voters.update` | `destructive` | Updates an existing voter. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/nationbuilder

## License

Apache-2.0
