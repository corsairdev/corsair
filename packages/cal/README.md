# @corsair-dev/cal

Cal plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/cal
```

## Pagination and authentication

Use `bookings.list({ limit: 25 })` for the first page and pass `pagination.nextCursor` as `cursor` for the next page. Calls with `take` or `skip` use the legacy offset API. Use one pagination mode per call.

The default is `api_key`. With `managed`, people sign in through Corsair Hub with Corsair's Cal OAuth client, and Hub refreshes their tokens; pass `hub` to `createCorsair()`. With `oauth_2`, register an OAuth client in Cal.com and wait for Cal's approval before other users connect. Set `oauthScopes` to a subset of the scopes registered on your client. The defaults request profile, booking, event type, and schedule reads. Team, organization, and write scopes are opt-in. Public clients use PKCE.

## API coverage

This plugin exposes 419 operations from the Cal.com API v2 snapshot. It omits the deprecated Platform routes, including the managed-user refresh route, and Managed Orgs, which is available to existing Platform customers. OAuth client discovery and token exchange are reserved for authentication. Calendar, conferencing, and Stripe OAuth callback URLs belong to their interactive flows. Rotating the active API key through the API would revoke the stored credential, so that route is excluded.

## Stored bookings

Webhooks and API responses keep stored bookings current. Cal can send events out of order, so the plugin orders them by time and keeps a cancelled or rejected booking closed. The ordering holds within one process. If several processes handle webhooks for the same booking at the same moment, the last write wins until the next event or read.
## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `allowlists.get` | `cal.api.allowlists.get` | `read` | Get the Cal.com IP allowlist of one service. |
| `allowlists.list` | `cal.api.allowlists.list` | `read` | Get the Cal.com IP allowlists. Returns the IPv4 ranges Cal.com sends traffic from and receives traffic on, keyed by service. Poll this endpoint instead of hard-coding addresses, because they can change. |
| `bookingAttendees.add` | `cal.api.bookingAttendees.add` | `destructive` | Add an attendee and send their booking invitation. |
| `bookingAttendees.get` | `cal.api.bookingAttendees.get` | `read` | Get a specific attendee for a booking. Retrieve a specific attendee by their ID for a booking identified by its UID. |
| `bookingAttendees.list` | `cal.api.bookingAttendees.list` | `read` | Get all attendees for a booking. Retrieve all attendees for a specific booking by its UID. |
| `bookingEmailVerification.checkRequired` | `cal.api.bookingEmailVerification.checkRequired` | `read` | Check if email verification is required. Checks whether email verification is required for the given email. Returns true if verification is needed. |
| `bookingEmailVerification.sendCode` | `cal.api.bookingEmailVerification.sendCode` | `destructive` | Email a one-time verification code to the address making a booking. |
| `bookingEmailVerification.verifyCode` | `cal.api.bookingEmailVerification.verifyCode` | `write` | Verify email with code. Verifies an email address using the one-time code that was previously sent. |
| `bookings.addGuests` | `cal.api.bookings.addGuests` | `destructive` | Add guests to a booking and send their invitations. |
| `bookings.cancel` | `cal.api.bookings.cancel` | `destructive` | Cancel a booking or recurrence and notify its participants. |
| `bookings.confirm` | `cal.api.bookings.confirm` | `destructive` | Confirm a pending booking and send the confirmation to its attendees. |
| `bookings.confirmSeats` | `cal.api.bookings.confirmSeats` | `destructive` | Confirm waiting seats and email their attendees. |
| `bookings.create` | `cal.api.bookings.create` | `destructive` | Create a regular, recurring, seated or instant booking and notify participants as configured. |
| `bookings.decline` | `cal.api.bookings.decline` | `destructive` | Decline a booking request and notify the attendee. |
| `bookings.declineSeats` | `cal.api.bookings.declineSeats` | `destructive` | Decline seats and email the affected attendees. |
| `bookings.get` | `cal.api.bookings.get` | `read` | Get a booking. |
| `bookings.getBySeat` | `cal.api.bookings.getBySeat` | `read` | Get a booking by seat UID. Get a seated booking by its seat reference UID. This is useful when you have a seatUid from a seated booking and want to retrieve the full booking details. |
| `bookings.getCalendarLinks` | `cal.api.bookings.getCalendarLinks` | `read` | Get 'Add to Calendar' links for a booking. Retrieve calendar links for a booking that can be used to add the event to various calendar services. Returns links for Google Calendar, Microsoft Office, Microsoft Outlook, and a downloadable ICS file. |
| `bookings.getRoutingTrace` | `cal.api.bookings.getRoutingTrace` | `read` | Get the routing trace for a booking. Retrieve the step-by-step routing trace for a booking identified by its UID. Shows how the booking was routed through routing forms, CRM lookups, and host selection logic. |
| `bookings.list` | `cal.api.bookings.list` | `read` | List bookings using filters and cursor pagination, or use take and skip with the legacy API version. |
| `bookings.listConferencingSessions` | `cal.api.bookings.listConferencingSessions` | `read` | List the video meeting sessions of a booking. |
| `bookings.listRecordings` | `cal.api.bookings.listRecordings` | `read` | Get all the recordings for the booking. |
| `bookings.listReferences` | `cal.api.bookings.listReferences` | `read` | Get booking references. |
| `bookings.listTranscripts` | `cal.api.bookings.listTranscripts` | `read` | Get Cal Video real time transcript download links for the booking. |
| `bookings.markAbsent` | `cal.api.bookings.markAbsent` | `destructive` | Mark the host or attendees as absent and trigger configured no-show workflows. |
| `bookings.reassign` | `cal.api.bookings.reassign` | `destructive` | Reassign the booking and notify the affected hosts. |
| `bookings.reassignToHost` | `cal.api.bookings.reassignToHost` | `destructive` | Assign the booking to a specified host and notify the affected hosts. |
| `bookings.requestReschedule` | `cal.api.bookings.requestReschedule` | `destructive` | Cancel the booking and email the attendee a link to choose a new time. |
| `bookings.reschedule` | `cal.api.bookings.reschedule` | `destructive` | Move a booking or seat to a new time and notify the participants. |
| `bookings.updateLocation` | `cal.api.bookings.updateLocation` | `destructive` | Change the booking location and send the updated calendar invitation. |
| `calendarEvents.get` | `cal.api.calendarEvents.get` | `read` | Get meeting details from calendar. Returns detailed information about a meeting including attendance metrics. |
| `calendarEvents.update` | `cal.api.calendarEvents.update` | `write` | Update meeting details in calendar. Updates event information in the specified calendar provider. |
| `calendars.checkConnection` | `cal.api.calendars.checkConnection` | `read` | Check a calendar connection. |
| `calendars.checkIcsFeed` | `cal.api.calendars.checkIcsFeed` | `read` | Check an ICS feed. |
| `calendars.disconnect` | `cal.api.calendars.disconnect` | `destructive` | Disconnect a calendar. |
| `calendars.getConnectUrl` | `cal.api.calendars.getConnectUrl` | `read` | Get OAuth connect URL. |
| `calendars.list` | `cal.api.calendars.list` | `read` | Get all calendars. |
| `calendars.listBusyTimes` | `cal.api.calendars.listBusyTimes` | `read` | Get the busy times of one or more connected calendars between two dates. |
| `calendars.saveCredentials` | `cal.api.calendars.saveCredentials` | `write` | Save Apple calendar credentials. |
| `calendars.saveIcsFeed` | `cal.api.calendars.saveIcsFeed` | `write` | Save an ICS feed. |
| `conferencing.connect` | `cal.api.conferencing.connect` | `write` | Connect your conferencing application. Only `google-meet` can be connected this way, and only for a user who already has a valid Google Calendar connection. |
| `conferencing.disconnect` | `cal.api.conferencing.disconnect` | `destructive` | Disconnect your conferencing application. |
| `conferencing.getAuthUrl` | `cal.api.conferencing.getAuthUrl` | `read` | Get OAuth conferencing app auth URL. Returns the URL to send the user to so they can authorize Zoom or Microsoft Teams. |
| `conferencing.getDefault` | `cal.api.conferencing.getDefault` | `read` | Get your default conferencing application. |
| `conferencing.list` | `cal.api.conferencing.list` | `read` | List your conferencing applications. |
| `conferencing.setDefault` | `cal.api.conferencing.setDefault` | `write` | Set your default conferencing application. |
| `contacts.addTag` | `cal.api.contacts.addTag` | `write` | Add a tag to a contact. Puts one of the authenticated user's own tags on one of their contacts. The contact keeps every other tag, and a tag it already carries is left as it is. A team tag, another user's tag or an unknown id is refused. |
| `contacts.create` | `cal.api.contacts.create` | `write` | Add a personal contact. Adds a personal contact to the authenticated user's Contacts page by email, with an optional name. The email is checked for its format and mail server first, and a user holds at most 5,000 contacts. |
| `contacts.createTag` | `cal.api.contacts.createTag` | `write` | Create a contact tag. The tag is personal, never a team's, and it is also offered for the user's own links. It does not put the tag on any contact. A name the user already has is refused. |
| `contacts.delete` | `cal.api.contacts.delete` | `destructive` | Remove a personal contact. Removes one of the authenticated user's personal contacts, with its tags. It cannot be undone: adding the email again makes a new contact, without the old one's tags. A contact the user does not have is not found. |
| `contacts.dismissSuggestion` | `cal.api.contacts.dismissSuggestion` | `destructive` | Dismiss a suggested contact. Stops suggesting an email to the authenticated user, for good. Dismissing an email that was already dismissed, or that isn't suggested, changes nothing. |
| `contacts.getNote` | `cal.api.contacts.getNote` | `read` | Get a personal contact's note. Returns the authenticated user's private note on one of their personal contacts, as the contact drawer on the Contacts page shows it, or null when there is none. A contact the user does not have is not found. |
| `contacts.list` | `cal.api.contacts.list` | `read` | List personal contacts. Returns the authenticated user's personal contacts from their Contacts page, ordered by stored name (nulls last), email and id, with limit/cursor pagination. |
| `contacts.listMeetings` | `cal.api.contacts.listMeetings` | `read` | Get a personal contact's meeting history. |
| `contacts.listSuggestions` | `cal.api.contacts.listSuggestions` | `read` | List suggested contacts. |
| `contacts.listTags` | `cal.api.contacts.listTags` | `read` | List contact tags. Returns the authenticated user's own tags, the ones they can put on their contacts, ordered by name and id, with limit/cursor pagination. Each tag has how many of the user's contacts carry it. |
| `contacts.removeTag` | `cal.api.contacts.removeTag` | `write` | Remove a tag from a contact. Takes one tag off one of the authenticated user's contacts. The contact keeps every other tag, and a tag it does not carry changes nothing. The tag itself is not deleted. A contact the user does not have is not found. |
| `contacts.update` | `cal.api.contacts.update` | `write` | Update a personal contact. Updates one of the authenticated user's personal contacts, changing only the fields given in the body; a body with no fields changes nothing and returns the contact as it is. |
| `credits.charge` | `cal.api.credits.charge` | `destructive` | Charge credits. Charge up to 10,000 credits with a covering balance. Team and organization charges require manageBilling permission. References are scoped to the caller; replays return charged: false and duplicate: true. |
| `credits.getAvailable` | `cal.api.credits.getAvailable` | `read` | Check available credits. Check if the authenticated user (or their org/team) has available credits and return the current balance. |
| `destinationCalendars.update` | `cal.api.destinationCalendars.update` | `write` | Choose the calendar new bookings are written to. |
| `discover.bookBusiness` | `cal.api.discover.bookBusiness` | `destructive` | Ask Cal to book on a business’s website using a result from Discover. |
| `discover.callBusiness` | `cal.api.discover.callBusiness` | `destructive` | Ask Cal to call a business returned by Discover and book on the user’s behalf. |
| `discover.getListings` | `cal.api.discover.getListings` | `read` | Get Discover listings by id. |
| `discover.listFavorites` | `cal.api.discover.listFavorites` | `read` | List your Discover favorites. |
| `discover.requestService` | `cal.api.discover.requestService` | `destructive` | Request an email when a matching service provider joins Discover. |
| `discover.search` | `cal.api.discover.search` | `read` | Search Discover listings. Searches the published Discover listings the way Cal.ai does. In-person results stay within the area you name, else around your saved ZIP code; with neither, nothing is searched and `areaNeeded` is returned. |
| `events.approveAllRegistrations` | `cal.api.events.approveAllRegistrations` | `destructive` | Approve every pending guest. Approves the Event's guests waiting for approval, optionally only those matching `search` or registered for `locationId`, as the roster's Approve all does. |
| `events.approveRegistration` | `cal.api.events.approveRegistration` | `destructive` | Approve a guest. Approves one guest waiting for approval, as the roster's Approve does. On a free Event the guest gets a seat and `kind` is `confirmed`; when the Event is full the guest stays pending and `kind` is `event_full_offer_waitlist`. |
| `events.cancel` | `cal.api.events.cancel` | `destructive` | Cancel a Cal Event and notify registered guests. |
| `events.cancelMessage` | `cal.api.events.cancelMessage` | `destructive` | Cancel a scheduled message. Cancels a message that is still waiting for its `scheduledAt`, so nothing is sent. Once that time has come, or for a message sent at once, the cancel is refused. |
| `events.checkIn` | `cal.api.events.checkIn` | `write` | Check in a guest by registration id. Records a door check-in for one registration, the roster's manual tap (no QR involved). Same access as approving/declining guests — an external co-host may also work the door. |
| `events.checkInByToken` | `cal.api.events.checkInByToken` | `write` | Check in a guest with the token from a scanned QR code. |
| `events.countRegistrations` | `cal.api.events.countRegistrations` | `read` | Count an Event's guests. Returns how many of the Event's guests are in each status, how many answered each RSVP, how many are checked in and how many seats each location holds, as the roster's tabs show them. |
| `events.create` | `cal.api.events.create` | `write` | Create a draft Cal Event for the authenticated user. |
| `events.createLocation` | `cal.api.events.createLocation` | `write` | Add a location to an Event. Adds one location after the Event's existing locations and returns it with its `id`. Every existing location is kept as it is, including one this API version can't represent. |
| `events.declineRegistration` | `cal.api.events.declineRegistration` | `destructive` | Decline a guest. Declines one guest waiting for approval or on the waitlist, as the roster's Decline does, and emails them. `kind` is `declined`. A guest can be declined even when the Event is cancelled. |
| `events.delete` | `cal.api.events.delete` | `destructive` | Delete an Event. Removes an Event, its registrations and its occurrence booking. An upcoming published Event is cancelled first, notifying its guests, and disappears from listings immediately; it is permanently removed once those notices have gone out. |
| `events.deleteCoverImage` | `cal.api.events.deleteCoverImage` | `destructive` | Remove an Event cover image. Removes the Event's cover image and any poster design. Idempotent for an Event without a cover. The authenticated user must be its owner, one of its hosts, an accepted co-host, or a member of the owning team. |
| `events.deleteLocation` | `cal.api.events.deleteLocation` | `destructive` | Remove a location from an Event. Every other location is kept as it is, including one this API version can't represent. On a published paid Event, locations can't be removed. On a published Event, removing a location emails the guests. |
| `events.get` | `cal.api.events.get` | `read` | Get an Event. Returns one Event by UUID. `kind` says whether it is a single Event or a series; a series also carries `sessionSummary` and `askToConfirmHoursBefore`, and its `startTime` and `endTime` span its first session to its last. |
| `events.getCoordinates` | `cal.api.events.getCoordinates` | `read` | Get an Event's coordinates. Returns the `latitude` and `longitude` shown on the map of the Event's public page. The Event must have an address location. |
| `events.invite` | `cal.api.events.invite` | `destructive` | Send invitations to a Cal Event. |
| `events.inviteCoHost` | `cal.api.events.inviteCoHost` | `destructive` | Invite a co-host to manage a Cal Event. |
| `events.list` | `cal.api.events.list` | `read` | List Events. Returns the Events the authenticated user hosts: Events they own, plus Events they have accepted a co-host invitation to. Ordered by start time, newest first when `status` is omitted. |
| `events.listCoHosts` | `cal.api.events.listCoHosts` | `read` | List an Event's co-hosts. Returns the Event's co-hosts in their display order, with pending and declined invitations alongside accepted co-hosts. Co-hosts are people invited by email to help run the Event without joining the owning team. |
| `events.listHostCandidates` | `cal.api.events.listHostCandidates` | `read` | Search the team members who can host an Event. Members whose invitation to the team is still pending are left out. `search` matches name or email, case-insensitive. The order of the members is unspecified; sort them on your side if you show them sorted. |
| `events.listLocations` | `cal.api.events.listLocations` | `read` | Get an Event's locations. A location this API version can't represent is returned as `type: "unknown"`. The authenticated user must be its owner, one of its hosts, an accepted co-host, or a member of the owning team. |
| `events.listMessages` | `cal.api.events.listMessages` | `read` | List the messages sent to an Event's guests. Returns the Event's messages, newest first, with their delivery status. The authenticated user must be the Event's owner, one of its hosts, or a member of the owning team. Co-hosts cannot message guests. |
| `events.listRegistrations` | `cal.api.events.listRegistrations` | `read` | List an Event's bookings. Returns the Event's guests in the statuses given by `status`, confirmed guests by default. The authenticated user must be the Event's owner, one of its hosts, an accepted co-host, or a member of the owning team. |
| `events.publish` | `cal.api.events.publish` | `destructive` | Publish a Cal Event so guests can view it and register. |
| `events.removeCoHost` | `cal.api.events.removeCoHost` | `destructive` | Remove a co-host from an Event. Removes an accepted co-host, or cancels a pending invitation so its link stops working. |
| `events.reorderCoHosts` | `cal.api.events.reorderCoHosts` | `write` | Reorder an Event's co-hosts. Saves the display order of the Event's co-hosts. |
| `events.sendMessage` | `cal.api.events.sendMessage` | `destructive` | Send or schedule a message to the selected event guests. |
| `events.undoCheckIn` | `cal.api.events.undoCheckIn` | `write` | Undo a guest's check-in. Clears a mistaken door check-in. Idempotent: undoing an unchecked registration is a no-op report. Not gated by the event's check-in window — undo corrects the host's own record rather than recording attendance. |
| `events.update` | `cal.api.events.update` | `write` | Update an Event. Updates the properties sent and leaves every other property as it is. `hosts`, `liveStreams`, `registrationFields`, `lineup` and `schedule` replace the whole stored list. `lineup: null` removes the lineup. |
| `events.updateCoordinates` | `cal.api.events.updateCoordinates` | `write` | Update an Event's coordinates. Moves where the Event's address location sits on the map of its public page and re-renders the map. The Event must have an address location. |
| `events.updateLocation` | `cal.api.events.updateLocation` | `write` | Edit an Event's location. Changes the fields sent and keeps the rest of the location, including its `id`. `type` is required and must match the stored location; to change it, delete the location and add a new one. |
| `events.uploadCoverImage` | `cal.api.events.uploadCoverImage` | `destructive` | Upload an Event cover image. Uploads a JPEG, PNG or WebP image of at most 10 MB as the Event's cover, replacing the current cover and any poster design. The response carries the image's public URL and its dimensions as displayed. |
| `events.uploadPersonAvatar` | `cal.api.events.uploadPersonAvatar` | `write` | Upload an Event person avatar. Uploads a photo for a person in the Event's lineup or schedule and returns its public URL, which you then set as that person's `avatarUrl` when updating the Event. Uploading alone does not change the Event. |
| `eventTypePrivateLinks.create` | `cal.api.eventTypePrivateLinks.create` | `write` | Create a private link for an event type. |
| `eventTypePrivateLinks.delete` | `cal.api.eventTypePrivateLinks.delete` | `destructive` | Delete a private link for an event type. |
| `eventTypePrivateLinks.list` | `cal.api.eventTypePrivateLinks.list` | `read` | Get all private links for an event type. |
| `eventTypePrivateLinks.update` | `cal.api.eventTypePrivateLinks.update` | `write` | Update a private link for an event type. |
| `eventTypes.create` | `cal.api.eventTypes.create` | `write` | Create an event type. If `bookingFields` is omitted, the event type is created with its default booking fields. At least one contact field—`email` or `attendeePhoneNumber`—must remain visible and required. |
| `eventTypes.createBookingField` | `cal.api.eventTypes.createBookingField` | `write` | Add custom booking fields. Adds custom booking fields. Default and workflow-added fields cannot be added through this endpoint. |
| `eventTypes.delete` | `cal.api.eventTypes.delete` | `destructive` | Delete an event type. |
| `eventTypes.deleteBookingField` | `cal.api.eventTypes.deleteBookingField` | `destructive` | Delete a custom booking field. Deletes the custom booking field identified by `slug`. Default fields cannot be deleted, set hidden instead. |
| `eventTypes.get` | `cal.api.eventTypes.get` | `read` | Get an event type. Returns hidden booking fields only to callers who are allowed to view them. |
| `eventTypes.getCalendarInvites` | `cal.api.eventTypes.getCalendarInvites` | `read` | Get event-type calendar-invite templates. Returns host and guest invite-description settings resolved from the event type, organization default when the mode is `inherit`, then Cal.com's standard description. |
| `eventTypes.getCrmSyncErrors` | `cal.api.eventTypes.getCrmSyncErrors` | `read` | List CRM sync errors for an event type. By default, only active CRM sync errors are returned; pass `includeDismissed=true` to include dismissed errors. |
| `eventTypes.getHistory` | `cal.api.eventTypes.getHistory` | `read` | Get event type history. Only the event type owner and applicable administrators can view its history. General event type read access does not include access to its history. |
| `eventTypes.getSchedulingConfig` | `cal.api.eventTypes.getSchedulingConfig` | `read` | Get scheduling configuration. The response varies by the event type's scheduling type, and non-team event types are rejected. |
| `eventTypes.list` | `cal.api.eventTypes.list` | `read` | List event types. Hidden event types and hidden booking fields are returned only when listing your own event types. Other callers see public event types and visible booking fields. |
| `eventTypes.listBookingFields` | `cal.api.eventTypes.listBookingFields` | `read` | Get booking fields. Returns default and custom booking fields, plus any read-only workflow-added fields. |
| `eventTypes.replaceBookingFields` | `cal.api.eventTypes.replaceBookingFields` | `destructive` | Replace booking fields. Replaces all booking fields. Omitted custom fields are deleted, while omitted default fields are restored with their default settings. Use `PATCH` to update specific fields. Workflow-added fields are read-only and ignored. |
| `eventTypes.update` | `cal.api.eventTypes.update` | `write` | Update an event type. Omit `bookingFields` to keep the existing booking fields. If provided, the array replaces them, and any omitted default fields are restored with their default settings. |
| `eventTypes.updateBookingFields` | `cal.api.eventTypes.updateBookingFields` | `write` | Update booking fields. Updates the booking fields identified by `slug`. Omitted properties keep their current values. Workflow-added fields are read-only. |
| `eventTypes.updateCalendarInvites` | `cal.api.eventTypes.updateCalendarInvites` | `write` | Update event-type calendar-invite templates. Updates host and/or guest settings without changing other event-type fields; omitted audiences remain unchanged. |
| `eventTypeSequences.book` | `cal.api.eventTypeSequences.book` | `destructive` | Book a sequence. Books every segment of the sequence back to back from `start`, all or nothing: either each segment gets its own booking with hosts free for its window, or nothing is written. |
| `eventTypeSequences.get` | `cal.api.eventTypeSequences.get` | `read` | Get a sequence's booking page. What a booker sees before booking the sequence: its segments in order, who each collective segment is with, and the questions asked once for the whole sequence. A sequence that can't be booked right now is not found. |
| `eventTypeSequences.listSlots` | `cal.api.eventTypeSequences.listSlots` | `read` | Get a sequence's available start times. The times at which the whole sequence can be booked: every segment fits its own hosts, notice and booking window, back to back. Each start time is when the first segment begins. |
| `eventTypeWebhooks.create` | `cal.api.eventTypeWebhooks.create` | `write` | Create a webhook of an event type. |
| `eventTypeWebhooks.delete` | `cal.api.eventTypeWebhooks.delete` | `destructive` | Delete a webhook of an event type. |
| `eventTypeWebhooks.deleteAll` | `cal.api.eventTypeWebhooks.deleteAll` | `destructive` | Delete all webhooks of an event type. |
| `eventTypeWebhooks.get` | `cal.api.eventTypeWebhooks.get` | `read` | Get a webhook of an event type. |
| `eventTypeWebhooks.list` | `cal.api.eventTypeWebhooks.list` | `read` | Get all webhooks of an event type. |
| `eventTypeWebhooks.update` | `cal.api.eventTypeWebhooks.update` | `write` | Update a webhook of an event type. |
| `feedback.report` | `cal.api.feedback.report` | `destructive` | Send feedback about Cal.com tools to Cal.com. It must not contain personal information. |
| `insights.getAverageBookingDuration` | `cal.api.insights.getAverageBookingDuration` | `read` | Get average booking duration. Get average booking duration for user, team, or organization insights. |
| `insights.getBookingKpis` | `cal.api.insights.getBookingKpis` | `read` | Get booking KPI stats. Get booking KPI stats for user, team, or organization insights. |
| `insights.getBookingLimitUsage` | `cal.api.insights.getBookingLimitUsage` | `read` | Get booking limits usage. How much of each booking limit is used in the day, week, month and year containing `date` (default today), per user in scope. Counts come from the same queries booking-limit enforcement uses. |
| `insights.getBookingTrends` | `cal.api.insights.getBookingTrends` | `read` | Get booking event trends. Get booking trend stats for user, team, or organization insights. |
| `insights.getRoutingTrends` | `cal.api.insights.getRoutingTrends` | `read` | Get routed-to users per period. Get routed-to booking counts by user and period for user, team, or organization insights. |
| `insights.listBookingMembers` | `cal.api.insights.listBookingMembers` | `read` | Get booking member stats. Get booking member stats for user, team, or organization insights. |
| `insights.listFailedBookingsByField` | `cal.api.insights.listFailedBookingsByField` | `read` | Get failed bookings by routing field. Get failed booking counts grouped by routing form field for user, team, or organization insights. |
| `insights.listFormFieldOptions` | `cal.api.insights.listFormFieldOptions` | `read` | Get routing form field options. Get routing form fields and options for user, team, or organization insights. |
| `insights.listFormResponseHeaders` | `cal.api.insights.listFormResponseHeaders` | `read` | Get routing form response headers. Get routing form response headers for user, team, or organization insights. |
| `insights.listFormResponses` | `cal.api.insights.listFormResponses` | `read` | Get routing form responses. Get paginated routing form responses for user, team, or organization insights. |
| `insights.listFormsByStatus` | `cal.api.insights.listFormsByStatus` | `read` | Get routing forms by status. Get routing form response counts by booking status for user, team, or organization insights. |
| `links.delete` | `cal.api.links.delete` | `destructive` | Delete a link. |
| `links.get` | `cal.api.links.get` | `read` | Get a link. Returns hidden booking fields only to callers who are allowed to view them. |
| `me.clearBookingLimits` | `cal.api.me.clearBookingLimits` | `destructive` | Clear my booking limits. Removes all of the authenticated user's global booking limits. Only available to organization members — non-org accounts receive a 403. |
| `me.get` | `cal.api.me.get` | `read` | Get my profile. |
| `me.getBookingLimits` | `cal.api.me.getBookingLimits` | `read` | Get my booking limits. Returns the authenticated user's global booking limits. Unset bounds are returned as null. Only available to organization members — non-org accounts receive a 403. |
| `me.getOnboarding` | `cal.api.me.getOnboarding` | `read` | Get my onboarding. Returns the authenticated user's onboarding state. |
| `me.update` | `cal.api.me.update` | `write` | Update my profile. A new email address takes effect once it is verified. |
| `me.updateBookingLimits` | `cal.api.me.updateBookingLimits` | `write` | Update my booking limits. Partially updates the authenticated user's global booking limits. Only fields present in the request body are changed; omit a field to leave it untouched, or set it to null to remove that limit. |
| `me.updateOnboarding` | `cal.api.me.updateOnboarding` | `write` | Update my onboarding. Updates the authenticated user's personal username and/or marks onboarding complete. At least one field is required. Does not perform organization invitation acceptance or billing changes. |
| `notifications.disconnectIMessage` | `cal.api.notifications.disconnectIMessage` | `destructive` | Remove an iMessage push subscription. |
| `notifications.disconnectSlack` | `cal.api.notifications.disconnectSlack` | `destructive` | Remove a Slack push subscription. |
| `notifications.disconnectTelegram` | `cal.api.notifications.disconnectTelegram` | `destructive` | Remove a Telegram push subscription. |
| `notifications.getIMessageConnectLink` | `cal.api.notifications.getIMessageConnectLink` | `write` | Create an iMessage push linking intent. |
| `notifications.getSlackConnectLink` | `cal.api.notifications.getSlackConnectLink` | `write` | Create a Slack push linking intent. |
| `notifications.getTelegramConnectLink` | `cal.api.notifications.getTelegramConnectLink` | `write` | Create a Telegram push linking intent. |
| `notifications.listAgentChannels` | `cal.api.notifications.listAgentChannels` | `read` | Get the agent notification channel selection. |
| `notifications.subscribeAppPush` | `cal.api.notifications.subscribeAppPush` | `write` | Register an app push subscription. |
| `notifications.unsubscribeAppPush` | `cal.api.notifications.unsubscribeAppPush` | `write` | Remove an app push subscription. |
| `notifications.updateAgentChannel` | `cal.api.notifications.updateAgentChannel` | `write` | Enable or disable an agent notification channel. |
| `orgAttributeOptions.assign` | `cal.api.orgAttributeOptions.assign` | `write` | Assign an attribute to a user of an organization. |
| `orgAttributeOptions.create` | `cal.api.orgAttributeOptions.create` | `write` | Create an attribute option of an organization. |
| `orgAttributeOptions.delete` | `cal.api.orgAttributeOptions.delete` | `destructive` | Delete an attribute option of an organization. |
| `orgAttributeOptions.list` | `cal.api.orgAttributeOptions.list` | `read` | Get all attribute options of an organization. |
| `orgAttributeOptions.listAssigned` | `cal.api.orgAttributeOptions.listAssigned` | `read` | Get all assigned attribute options by attribute ID of an organization. |
| `orgAttributeOptions.listAssignedBySlug` | `cal.api.orgAttributeOptions.listAssignedBySlug` | `read` | Get all assigned attribute options by attribute slug of an organization. |
| `orgAttributeOptions.listAssignmentHistory` | `cal.api.orgAttributeOptions.listAssignmentHistory` | `read` | Get attribute assignment history for a user of an organization. |
| `orgAttributeOptions.listForUser` | `cal.api.orgAttributeOptions.listForUser` | `read` | Get all attribute options for a user of an organization. |
| `orgAttributeOptions.unassign` | `cal.api.orgAttributeOptions.unassign` | `write` | Unassign an attribute from a user of an organization. |
| `orgAttributeOptions.update` | `cal.api.orgAttributeOptions.update` | `write` | Update an attribute option of an organization. |
| `orgAttributeOptions.updateAssignment` | `cal.api.orgAttributeOptions.updateAssignment` | `write` | Update an attribute assignment for a user of an organization. |
| `orgAttributes.create` | `cal.api.orgAttributes.create` | `write` | Create an attribute of an organization. |
| `orgAttributes.delete` | `cal.api.orgAttributes.delete` | `destructive` | Delete an attribute of an organization. |
| `orgAttributes.get` | `cal.api.orgAttributes.get` | `read` | Get an attribute of an organization. |
| `orgAttributes.list` | `cal.api.orgAttributes.list` | `read` | Get all attributes of an organization. |
| `orgAttributes.update` | `cal.api.orgAttributes.update` | `write` | Update an attribute of an organization. |
| `orgAttributeSyncHistory.list` | `cal.api.orgAttributeSyncHistory.list` | `read` | Get attribute sync history of an organization. Returns a paginated list of integration sync runs for the organization, including rule evaluations, applied field mappings, and team membership changes per run. Supports cursor-based pagination. |
| `orgAttributeSyncHistory.listForUser` | `cal.api.orgAttributeSyncHistory.listForUser` | `read` | Get sync history for a specific user of an organization. Returns a paginated list of integration sync runs filtered by user within the organization, including rule evaluations, applied field mappings, and team membership changes per run. |
| `orgBookings.block` | `cal.api.orgBookings.block` | `destructive` | Block an organization booking attendee. Add the email or domain of a booking attendee to the organization blocklist. All matching upcoming bookings in the organization are silently cancelled. |
| `orgBookings.list` | `cal.api.orgBookings.list` | `read` | Get organization bookings. Cursor-paginated org bookings listing. Pass the `pagination.nextCursor` from the previous response as the `cursor` query parameter to fetch the next page. Omit `cursor` to fetch the first page. |
| `orgBookings.report` | `cal.api.orgBookings.report` | `destructive` | Report an organization booking. Report a booking within the organization. A booking report is created and the reported booking along with other matching upcoming bookings are silently cancelled. |
| `orgCalendarInvites.get` | `cal.api.orgCalendarInvites.get` | `read` | Get organization calendar-invite defaults. Returns the host and guest organization defaults used when an event type inherits its calendar-invite description. OAuth clients require `ORG_PROFILE_READ`. Custom templates are limited to 5,000 characters. |
| `orgCalendarInvites.update` | `cal.api.orgCalendarInvites.update` | `write` | Update organization calendar-invite defaults. Updates one or both host and guest organization defaults; omitted audiences are unchanged. OAuth clients require `ORG_PROFILE_WRITE`. |
| `orgConferencing.disconnect` | `cal.api.orgConferencing.disconnect` | `destructive` | Disconnect organization conferencing application. |
| `orgConferencing.getAuthUrl` | `cal.api.orgConferencing.getAuthUrl` | `read` | Get OAuth conferencing app's auth URL for an organization. Returns the URL to send an organization admin to so they can authorize Zoom or Microsoft Teams once for the whole organization. |
| `orgConferencing.list` | `cal.api.orgConferencing.list` | `read` | List organization conferencing applications. Lists the conferencing apps installed on the organization itself, not those installed on its teams or members. |
| `orgDelegationCredentials.create` | `cal.api.orgDelegationCredentials.create` | `write` | Save delegation credentials for your organization. |
| `orgDelegationCredentials.delete` | `cal.api.orgDelegationCredentials.delete` | `destructive` | Delete delegation credentials of your organization. |
| `orgDelegationCredentials.get` | `cal.api.orgDelegationCredentials.get` | `read` | Get a delegation credential of your organization. |
| `orgDelegationCredentials.list` | `cal.api.orgDelegationCredentials.list` | `read` | Get all delegation credentials of your organization. Optionally filter by `domain` to look up the delegation credential configured for a specific domain. |
| `orgDelegationCredentials.resetRotation` | `cal.api.orgDelegationCredentials.resetRotation` | `write` | Reset a blocked delegation credential's secret rotation state of an organization. Clears the terminal secret-rotation failure state so managed secret rotation resumes normally. |
| `orgDelegationCredentials.update` | `cal.api.orgDelegationCredentials.update` | `write` | Update delegation credentials of your organization. |
| `orgDelegationCredentials.verify` | `cal.api.orgDelegationCredentials.verify` | `write` | Verify a delegation credential's workspace setup of an organization. Runs the same Google Workspace / Microsoft 365 check as enabling the credential, impersonating the authenticated user, without changing the credential. |
| `orgMemberships.create` | `cal.api.orgMemberships.create` | `destructive` | Create a membership of an organization. Use when the caller already knows the Cal.com user id and just needs the membership row created/updated. No notification email is sent. No organization profile is created until acceptance. |
| `orgMemberships.delete` | `cal.api.orgMemberships.delete` | `destructive` | Delete a membership of an organization. |
| `orgMemberships.get` | `cal.api.orgMemberships.get` | `read` | Get a membership of an organization. |
| `orgMemberships.list` | `cal.api.orgMemberships.list` | `read` | Get all memberships of an organization. |
| `orgMemberships.update` | `cal.api.orgMemberships.update` | `write` | Update a membership of an organization. For anyone else the request returns `403` and the membership stays pending, because the user has to accept the invite themselves. |
| `orgRolePermissions.add` | `cal.api.orgRolePermissions.add` | `write` | Add permissions to an organization role (single or batch). |
| `orgRolePermissions.list` | `cal.api.orgRolePermissions.list` | `read` | List permissions for an organization role. |
| `orgRolePermissions.remove` | `cal.api.orgRolePermissions.remove` | `destructive` | Remove a permission from an organization role. |
| `orgRolePermissions.removeMany` | `cal.api.orgRolePermissions.removeMany` | `destructive` | Remove multiple permissions from an organization role. |
| `orgRolePermissions.replace` | `cal.api.orgRolePermissions.replace` | `destructive` | Replace all permissions for an organization role. |
| `orgRoles.create` | `cal.api.orgRoles.create` | `write` | Create a new organization role. |
| `orgRoles.delete` | `cal.api.orgRoles.delete` | `destructive` | Delete an organization role. |
| `orgRoles.get` | `cal.api.orgRoles.get` | `read` | Get a specific organization role. |
| `orgRoles.list` | `cal.api.orgRoles.list` | `read` | Get all organization roles. |
| `orgRoles.update` | `cal.api.orgRoles.update` | `write` | Update an organization role. |
| `orgRoutingFormResponses.createAndListSlots` | `cal.api.orgRoutingFormResponses.createAndListSlots` | `write` | Create routing form response and get available slots of an organization. |
| `orgRoutingFormResponses.list` | `cal.api.orgRoutingFormResponses.list` | `read` | Get routing form responses of an organization. |
| `orgRoutingFormResponses.update` | `cal.api.orgRoutingFormResponses.update` | `write` | Update routing form response of an organization. |
| `orgRoutingForms.list` | `cal.api.orgRoutingForms.list` | `read` | Get organization routing forms. |
| `orgSchedules.list` | `cal.api.orgSchedules.list` | `read` | Get all schedules of an organization. |
| `orgSecondaryDomains.create` | `cal.api.orgSecondaryDomains.create` | `write` | Add a secondary domain to an organization. Adds an unverified secondary domain. Publish the returned `verificationRecord` as a DNS TXT record and call the verify endpoint. |
| `orgSecondaryDomains.delete` | `cal.api.orgSecondaryDomains.delete` | `destructive` | Remove a secondary domain from an organization. |
| `orgSecondaryDomains.get` | `cal.api.orgSecondaryDomains.get` | `read` | Get a secondary domain of an organization. |
| `orgSecondaryDomains.list` | `cal.api.orgSecondaryDomains.list` | `read` | Get all secondary domains of an organization. |
| `orgSecondaryDomains.verify` | `cal.api.orgSecondaryDomains.verify` | `write` | Verify a secondary domain of an organization. Checks the DNS TXT record returned in `verificationRecord` and marks the domain as verified. |
| `orgTeamBookings.list` | `cal.api.orgTeamBookings.list` | `read` | Get organization team bookings. |
| `orgTeamBookings.listReferences` | `cal.api.orgTeamBookings.listReferences` | `read` | Get booking references of an organization team. |
| `orgTeamConferencing.connect` | `cal.api.orgTeamConferencing.connect` | `write` | Connect your conferencing application to a team. Only `google-meet` can be connected this way, and only for a team that already has a valid Google Calendar connection. |
| `orgTeamConferencing.disconnect` | `cal.api.orgTeamConferencing.disconnect` | `destructive` | Disconnect team conferencing application. |
| `orgTeamConferencing.getAuthUrl` | `cal.api.orgTeamConferencing.getAuthUrl` | `read` | Get OAuth conferencing app's auth URL for a team. Returns the URL to send a team admin to so they can authorize Zoom or Microsoft Teams for the team. |
| `orgTeamConferencing.getDefault` | `cal.api.orgTeamConferencing.getDefault` | `read` | Get team default conferencing application. |
| `orgTeamConferencing.list` | `cal.api.orgTeamConferencing.list` | `read` | List team conferencing applications. |
| `orgTeamConferencing.setDefault` | `cal.api.orgTeamConferencing.setDefault` | `write` | Set team default conferencing application. |
| `orgTeamEventTypePrivateLinks.create` | `cal.api.orgTeamEventTypePrivateLinks.create` | `write` | Create a private link for a team event type. |
| `orgTeamEventTypePrivateLinks.delete` | `cal.api.orgTeamEventTypePrivateLinks.delete` | `destructive` | Delete a private link for a team event type. |
| `orgTeamEventTypePrivateLinks.list` | `cal.api.orgTeamEventTypePrivateLinks.list` | `read` | Get all private links for a team event type. |
| `orgTeamEventTypePrivateLinks.update` | `cal.api.orgTeamEventTypePrivateLinks.update` | `write` | Update a private link for a team event type. |
| `orgTeamEventTypes.create` | `cal.api.orgTeamEventTypes.create` | `write` | Create an organization team event type. If `bookingFields` is omitted, the event type is created with its default booking fields. At least one contact field—`email` or `attendeePhoneNumber`—must remain visible and required. |
| `orgTeamEventTypes.createBookingField` | `cal.api.orgTeamEventTypes.createBookingField` | `write` | Add custom organization team booking fields. Adds custom booking fields. Default and workflow-added fields cannot be added through this endpoint. |
| `orgTeamEventTypes.createPhoneCall` | `cal.api.orgTeamEventTypes.createPhoneCall` | `destructive` | Place an outbound call for an organization team event type. |
| `orgTeamEventTypes.delete` | `cal.api.orgTeamEventTypes.delete` | `destructive` | Delete an organization team event type. |
| `orgTeamEventTypes.deleteBookingField` | `cal.api.orgTeamEventTypes.deleteBookingField` | `destructive` | Delete a custom organization team booking field. Deletes the custom booking field identified by `slug`. Default fields cannot be deleted, set hidden instead. |
| `orgTeamEventTypes.duplicate` | `cal.api.orgTeamEventTypes.duplicate` | `write` | Duplicate an organization team event type. Copies the event type into the target team, which is the source's team or another team of the same organization. |
| `orgTeamEventTypes.get` | `cal.api.orgTeamEventTypes.get` | `read` | Get an event type of an organization team. Returns hidden booking fields only to callers who are allowed to view them. |
| `orgTeamEventTypes.getCalendarInvites` | `cal.api.orgTeamEventTypes.getCalendarInvites` | `read` | Get organization team event-type calendar-invite templates. Returns host and guest settings resolved from the event type, organization default, then Cal.com's standard description. OAuth clients require `TEAM_EVENT_TYPE_READ`. |
| `orgTeamEventTypes.list` | `cal.api.orgTeamEventTypes.list` | `read` | List organization team event types. Hidden event types and hidden booking fields are returned only to team administrators or owners, and parent-organization administrators or owners. Other callers see public event types and visible booking fields. |
| `orgTeamEventTypes.listAll` | `cal.api.orgTeamEventTypes.listAll` | `read` | Get all team event types. Use the optional `sortCreatedAt` query parameter to order results by creation date (by ID). Accepts "asc" (oldest first) or "desc" (newest first). When not provided, no explicit ordering is applied. |
| `orgTeamEventTypes.listBookingFields` | `cal.api.orgTeamEventTypes.listBookingFields` | `read` | Get organization team booking fields. Returns default and custom booking fields, plus any read-only workflow-added fields. |
| `orgTeamEventTypes.replaceBookingFields` | `cal.api.orgTeamEventTypes.replaceBookingFields` | `destructive` | Replace organization team booking fields. Replaces all booking fields. Omitted custom fields are deleted, while omitted default fields are restored with their default settings. Use `PATCH` to update specific fields. |
| `orgTeamEventTypes.update` | `cal.api.orgTeamEventTypes.update` | `write` | Update an organization team event type. Omit `bookingFields` to keep the existing booking fields. If provided, the array replaces them, and any omitted default fields are restored with their default settings. |
| `orgTeamEventTypes.updateBookingFields` | `cal.api.orgTeamEventTypes.updateBookingFields` | `write` | Update organization team booking fields. Updates the booking fields identified by `slug`. Omitted properties keep their current values. Workflow-added fields are read-only. |
| `orgTeamEventTypes.updateCalendarInvites` | `cal.api.orgTeamEventTypes.updateCalendarInvites` | `write` | Update organization team event-type calendar-invite templates. Updates one or both audiences without changing other event-type fields; omitted audiences remain unchanged. OAuth clients require `TEAM_EVENT_TYPE_WRITE`. |
| `orgTeamEventTypeSequences.create` | `cal.api.orgTeamEventTypeSequences.create` | `write` | Create an event type sequence of an organization team. Lets a booker book the team's event types back to back, as one loop. |
| `orgTeamEventTypeSequences.delete` | `cal.api.orgTeamEventTypeSequences.delete` | `destructive` | Delete an event type sequence of an organization team. Loops already booked stay: each of their segments is a normal booking of its event type. |
| `orgTeamEventTypeSequences.get` | `cal.api.orgTeamEventTypeSequences.get` | `read` | Get an event type sequence of an organization team. Includes whether the sequence can be booked right now and, for each segment that can't, why. |
| `orgTeamEventTypeSequences.list` | `cal.api.orgTeamEventTypeSequences.list` | `read` | List event type sequences of an organization team. Returns the team's sequences in creation order, each checked against its segments' event types as they are now. |
| `orgTeamEventTypeSequences.update` | `cal.api.orgTeamEventTypeSequences.update` | `write` | Update an event type sequence of an organization team. Changes only the fields sent; `segments` replaces every segment and is checked like a new sequence. |
| `orgTeamMemberships.create` | `cal.api.orgTeamMemberships.create` | `destructive` | Create a membership of an organization team. |
| `orgTeamMemberships.delete` | `cal.api.orgTeamMemberships.delete` | `destructive` | Delete a membership of an organization team. |
| `orgTeamMemberships.get` | `cal.api.orgTeamMemberships.get` | `read` | Get a membership of an organization team. |
| `orgTeamMemberships.list` | `cal.api.orgTeamMemberships.list` | `read` | Get all memberships of an organization team. |
| `orgTeamMemberships.update` | `cal.api.orgTeamMemberships.update` | `write` | Update a membership of an organization team. |
| `orgTeamRolePermissions.add` | `cal.api.orgTeamRolePermissions.add` | `write` | Add permissions to an organization team role (single or batch). |
| `orgTeamRolePermissions.list` | `cal.api.orgTeamRolePermissions.list` | `read` | List permissions for an organization team role. |
| `orgTeamRolePermissions.remove` | `cal.api.orgTeamRolePermissions.remove` | `destructive` | Remove a permission from an organization team role. |
| `orgTeamRolePermissions.removeMany` | `cal.api.orgTeamRolePermissions.removeMany` | `destructive` | Remove multiple permissions from an organization team role. |
| `orgTeamRolePermissions.replace` | `cal.api.orgTeamRolePermissions.replace` | `destructive` | Replace all permissions for an organization team role. |
| `orgTeamRoles.create` | `cal.api.orgTeamRoles.create` | `write` | Create a new organization team role. |
| `orgTeamRoles.delete` | `cal.api.orgTeamRoles.delete` | `destructive` | Delete an organization team role. |
| `orgTeamRoles.get` | `cal.api.orgTeamRoles.get` | `read` | Get a specific organization team role. |
| `orgTeamRoles.list` | `cal.api.orgTeamRoles.list` | `read` | Get all organization team roles. |
| `orgTeamRoles.update` | `cal.api.orgTeamRoles.update` | `write` | Update an organization team role. |
| `orgTeamRoutingFormResponses.createAndListSlots` | `cal.api.orgTeamRoutingFormResponses.createAndListSlots` | `write` | Create routing form response and get available slots of an organization team. |
| `orgTeamRoutingFormResponses.list` | `cal.api.orgTeamRoutingFormResponses.list` | `read` | Get organization team routing form responses. |
| `orgTeamRoutingFormResponses.update` | `cal.api.orgTeamRoutingFormResponses.update` | `write` | Update routing form response of an organization team. |
| `orgTeamRoutingForms.create` | `cal.api.orgTeamRoutingForms.create` | `write` | Create team routing form. The form is created with no questions and a fallback route. |
| `orgTeamRoutingForms.get` | `cal.api.orgTeamRoutingForms.get` | `read` | Get team routing form. |
| `orgTeamRoutingForms.getHistory` | `cal.api.orgTeamRoutingForms.getHistory` | `read` | Get team routing form history. Returns the form's change history, newest first. |
| `orgTeamRoutingForms.list` | `cal.api.orgTeamRoutingForms.list` | `read` | Get team routing forms. |
| `orgTeamRoutingForms.updateFields` | `cal.api.orgTeamRoutingForms.updateFields` | `write` | Edit team routing form fields. Previews by default (`dryRun` defaults to true); send `dryRun: false` with `expectedUpdatedAt` to save. |
| `orgTeamRoutingForms.updateRoutes` | `cal.api.orgTeamRoutingForms.updateRoutes` | `write` | Edit team routing form routes. Previews by default (`dryRun` defaults to true); send `dryRun: false` with `expectedUpdatedAt` to save. |
| `orgTeams.create` | `cal.api.orgTeams.create` | `write` | Create a team. |
| `orgTeams.createInviteLink` | `cal.api.orgTeams.createInviteLink` | `write` | Create team invite link. |
| `orgTeams.delete` | `cal.api.orgTeams.delete` | `destructive` | Delete a team. |
| `orgTeams.get` | `cal.api.orgTeams.get` | `read` | Get a team. |
| `orgTeams.list` | `cal.api.orgTeams.list` | `read` | Get all teams. |
| `orgTeams.listMine` | `cal.api.orgTeams.listMine` | `read` | Get teams membership for user. |
| `orgTeams.update` | `cal.api.orgTeams.update` | `write` | Update a team. |
| `orgTeamSchedules.list` | `cal.api.orgTeamSchedules.list` | `read` | Get all team member schedules. |
| `orgTeamStripe.checkConnection` | `cal.api.orgTeamStripe.checkConnection` | `read` | Check team Stripe connection. |
| `orgTeamStripe.getConnectUrl` | `cal.api.orgTeamStripe.getConnectUrl` | `read` | Get Stripe connect URL for a team. |
| `orgTeamUserSchedules.list` | `cal.api.orgTeamUserSchedules.list` | `read` | Get schedules of a team member. |
| `orgTeamVerifiedResources.getEmail` | `cal.api.orgTeamVerifiedResources.getEmail` | `read` | Get verified email of an org team by id. |
| `orgTeamVerifiedResources.getPhone` | `cal.api.orgTeamVerifiedResources.getPhone` | `read` | Get verified phone number of an org team by id. |
| `orgTeamVerifiedResources.listEmails` | `cal.api.orgTeamVerifiedResources.listEmails` | `read` | Get list of verified emails of an org team. |
| `orgTeamVerifiedResources.listPhones` | `cal.api.orgTeamVerifiedResources.listPhones` | `read` | Get list of verified phone numbers of an org team. |
| `orgTeamVerifiedResources.requestEmailCode` | `cal.api.orgTeamVerifiedResources.requestEmailCode` | `destructive` | Request email verification code of an organization team. Sends a verification code to the email. |
| `orgTeamVerifiedResources.requestPhoneCode` | `cal.api.orgTeamVerifiedResources.requestPhoneCode` | `destructive` | Request phone number verification code of an organization team. Sends a verification code to the phone number. |
| `orgTeamVerifiedResources.verifyEmail` | `cal.api.orgTeamVerifiedResources.verifyEmail` | `write` | Verify an email for an org team. Use code to verify an email. |
| `orgTeamVerifiedResources.verifyPhone` | `cal.api.orgTeamVerifiedResources.verifyPhone` | `write` | Verify a phone number for an org team. Use code to verify a phone number. |
| `orgTeamWorkflows.create` | `cal.api.orgTeamWorkflows.create` | `write` | Create organization team workflow for event-types. |
| `orgTeamWorkflows.createForRoutingForms` | `cal.api.orgTeamWorkflows.createForRoutingForms` | `write` | Create organization team workflow for routing-forms. |
| `orgTeamWorkflows.delete` | `cal.api.orgTeamWorkflows.delete` | `destructive` | Delete organization team workflow. |
| `orgTeamWorkflows.deleteForRoutingForms` | `cal.api.orgTeamWorkflows.deleteForRoutingForms` | `destructive` | Delete organization team routing-form workflow. |
| `orgTeamWorkflows.get` | `cal.api.orgTeamWorkflows.get` | `read` | Get organization team workflow. |
| `orgTeamWorkflows.getConditionFields` | `cal.api.orgTeamWorkflows.getConditionFields` | `read` | Get organization team workflow condition fields. |
| `orgTeamWorkflows.getForRoutingForms` | `cal.api.orgTeamWorkflows.getForRoutingForms` | `read` | Get organization team routing form workflow. |
| `orgTeamWorkflows.list` | `cal.api.orgTeamWorkflows.list` | `read` | Get organization team workflows. |
| `orgTeamWorkflows.listForRoutingForms` | `cal.api.orgTeamWorkflows.listForRoutingForms` | `read` | Get organization team routing form workflows. |
| `orgTeamWorkflows.update` | `cal.api.orgTeamWorkflows.update` | `write` | Update organization team workflow. |
| `orgTeamWorkflows.updateForRoutingForms` | `cal.api.orgTeamWorkflows.updateForRoutingForms` | `write` | Update organization routing form team workflow. |
| `orgUserBookings.list` | `cal.api.orgUserBookings.list` | `read` | Get all bookings for an organization user. |
| `orgUserConferencing.list` | `cal.api.orgUserConferencing.list` | `read` | List conferencing apps of an organization user. Lists all connected conferencing apps for a specific user within the organization, including which one is set as default. |
| `orgUserConferencing.setDefault` | `cal.api.orgUserConferencing.setDefault` | `write` | Set the default conferencing app for an organization user. Sets the default conferencing app for a specific user within the organization. |
| `orgUserOutOfOffice.create` | `cal.api.orgUserOutOfOffice.create` | `write` | Create an out-of-office entry for a user. |
| `orgUserOutOfOffice.delete` | `cal.api.orgUserOutOfOffice.delete` | `destructive` | Delete an out-of-office entry for a user. |
| `orgUserOutOfOffice.list` | `cal.api.orgUserOutOfOffice.list` | `read` | Get all out-of-office entries for a user. |
| `orgUserOutOfOffice.listAll` | `cal.api.orgUserOutOfOffice.listAll` | `read` | Get all out-of-office entries for organization users. |
| `orgUserOutOfOffice.update` | `cal.api.orgUserOutOfOffice.update` | `write` | Update an out-of-office entry for a user. |
| `orgUsers.create` | `cal.api.orgUsers.create` | `destructive` | Add a user to the organization and email an invitation when approval is required. |
| `orgUsers.delete` | `cal.api.orgUsers.delete` | `destructive` | Delete a user of an organization. |
| `orgUsers.list` | `cal.api.orgUsers.list` | `read` | Get all users of an organization. |
| `orgUsers.update` | `cal.api.orgUsers.update` | `write` | Update a user of an organization. |
| `orgUserSchedules.create` | `cal.api.orgUserSchedules.create` | `write` | Create a schedule of an organization member. |
| `orgUserSchedules.delete` | `cal.api.orgUserSchedules.delete` | `destructive` | Delete a schedule of an organization member. |
| `orgUserSchedules.get` | `cal.api.orgUserSchedules.get` | `read` | Get a schedule of an organization member. |
| `orgUserSchedules.list` | `cal.api.orgUserSchedules.list` | `read` | Get all schedules of an organization member. |
| `orgUserSchedules.update` | `cal.api.orgUserSchedules.update` | `write` | Update a schedule of an organization member. |
| `orgWebhooks.create` | `cal.api.orgWebhooks.create` | `write` | Create a webhook of an organization. |
| `orgWebhooks.delete` | `cal.api.orgWebhooks.delete` | `destructive` | Delete a webhook of an organization. |
| `orgWebhooks.get` | `cal.api.orgWebhooks.get` | `read` | Get a webhook of an organization. |
| `orgWebhooks.list` | `cal.api.orgWebhooks.list` | `read` | Get all webhooks of an organization. |
| `orgWebhooks.update` | `cal.api.orgWebhooks.update` | `write` | Update a webhook of an organization. |
| `outOfOffice.create` | `cal.api.outOfOffice.create` | `write` | Create an out-of-office entry for the authenticated user. |
| `outOfOffice.delete` | `cal.api.outOfOffice.delete` | `destructive` | Delete an out-of-office entry for the authenticated user. |
| `outOfOffice.list` | `cal.api.outOfOffice.list` | `read` | Get all out-of-office entries for the authenticated user. |
| `outOfOffice.update` | `cal.api.outOfOffice.update` | `write` | Update an out-of-office entry for the authenticated user. |
| `routingForms.calculateSlots` | `cal.api.routingForms.calculateSlots` | `read` | Calculate slots based on routing form response. It will not actually save the response just return the routed event type and slots when it can be booked. |
| `schedules.create` | `cal.api.schedules.create` | `write` | Create a schedule. Create a schedule for the authenticated user. The point of creating schedules is for event types to be available at specific times. The first goal of schedules is to have a default schedule. |
| `schedules.delete` | `cal.api.schedules.delete` | `destructive` | Delete a schedule. |
| `schedules.get` | `cal.api.schedules.get` | `read` | Get a schedule. |
| `schedules.getDefault` | `cal.api.schedules.getDefault` | `read` | Get default schedule. Get the default schedule of the authenticated user. |
| `schedules.list` | `cal.api.schedules.list` | `read` | Get all schedules. Get all schedules of the authenticated user. |
| `schedules.update` | `cal.api.schedules.update` | `write` | Update a schedule. |
| `selectedCalendars.create` | `cal.api.selectedCalendars.create` | `write` | Add a selected calendar. |
| `selectedCalendars.delete` | `cal.api.selectedCalendars.delete` | `destructive` | Delete a selected calendar. |
| `slots.deleteReservation` | `cal.api.slots.deleteReservation` | `write` | Delete a reserved slot. |
| `slots.getReservation` | `cal.api.slots.getReservation` | `read` | Get reserved slot. |
| `slots.list` | `cal.api.slots.list` | `read` | Find available times for a scheduling link, event type or group of hosts. |
| `slots.reserve` | `cal.api.slots.reserve` | `write` | Reserve a slot. Make a slot not available for others to book for a certain period of time. |
| `slots.updateReservation` | `cal.api.slots.updateReservation` | `write` | Update a reserved slot, or how long the reservation lasts. |
| `stripe.checkConnection` | `cal.api.stripe.checkConnection` | `read` | Check Stripe connection. |
| `stripe.getConnectUrl` | `cal.api.stripe.getConnectUrl` | `read` | Get Stripe connect URL. |
| `teamBookingLimitPools.create` | `cal.api.teamBookingLimitPools.create` | `write` | Create a booking limit pool of a team. Caps how many bookings each rotating host takes across the pool's round-robin event types. Set at least one interval. Requires permission to update the team's event types. |
| `teamBookingLimitPools.delete` | `cal.api.teamBookingLimitPools.delete` | `destructive` | Delete a booking limit pool of a team. Deletes the pool and the hosts' own limits for it. Its event types go back to their own per-host settings. |
| `teamBookingLimitPools.list` | `cal.api.teamBookingLimitPools.list` | `read` | List booking limit pools of a team. Returns the team's booking limit pools and its round-robin event types that can be in one. Requires an accepted membership of the team. |
| `teamBookingLimitPools.listHosts` | `cal.api.teamBookingLimitPools.listHosts` | `read` | List a pool's hosts and their limits of a team. Returns the rotating hosts of the pool's event types in user id order, each with their own limit and the limit enforced for them. |
| `teamBookingLimitPools.removeHost` | `cal.api.teamBookingLimitPools.removeHost` | `destructive` | Clear a host's limit for a pool of a team. Returns the host to the pool's limits. |
| `teamBookingLimitPools.replaceHost` | `cal.api.teamBookingLimitPools.replaceHost` | `write` | Replace a host's limit for a pool of a team. Replaces the host's own limit with the intervals sent; an omitted interval returns to the pool's limit, so sending the same body again changes nothing. |
| `teamBookingLimitPools.update` | `cal.api.teamBookingLimitPools.update` | `write` | Update a booking limit pool of a team. Changes only the fields sent. An interval sent as null is removed. Changing the mode or event types keeps every host's own limit. |
| `teamBookingLimitPools.updateHost` | `cal.api.teamBookingLimitPools.updateHost` | `write` | Set a host's limit for a pool of a team. Sets the host's own limit for the intervals sent; null returns that interval to the pool's limit. Only intervals the pool limits can be set, and each is capped at the host's overall booking limit. |
| `teamBookings.list` | `cal.api.teamBookings.list` | `read` | Get team bookings. |
| `teamEvents.create` | `cal.api.teamEvents.create` | `write` | Create a draft Cal Event owned by the team. |
| `teamEvents.list` | `cal.api.teamEvents.list` | `read` | List a team's Events. Returns every Event the team owns, including ones the authenticated user neither hosts nor co-hosts. The user must be an accepted member of the team, or of its parent organization. |
| `teamEventTypes.create` | `cal.api.teamEventTypes.create` | `write` | Create a team event type. If `bookingFields` is omitted, the event type is created with its default booking fields. At least one contact field—`email` or `attendeePhoneNumber`—must remain visible and required. |
| `teamEventTypes.createBookingField` | `cal.api.teamEventTypes.createBookingField` | `write` | Add custom team booking fields. Adds custom booking fields. Default and workflow-added fields cannot be added through this endpoint. |
| `teamEventTypes.createPhoneCall` | `cal.api.teamEventTypes.createPhoneCall` | `destructive` | Place an outbound call for a team event type. |
| `teamEventTypes.delete` | `cal.api.teamEventTypes.delete` | `destructive` | Delete a team event type. |
| `teamEventTypes.deleteBookingField` | `cal.api.teamEventTypes.deleteBookingField` | `destructive` | Delete a custom team booking field. Deletes the custom booking field identified by `slug`. Default fields cannot be deleted, set hidden instead. |
| `teamEventTypes.get` | `cal.api.teamEventTypes.get` | `read` | Get a team event type. Returns hidden booking fields only to callers who are allowed to view them. |
| `teamEventTypes.getCalendarInvites` | `cal.api.teamEventTypes.getCalendarInvites` | `read` | Get team event-type calendar-invite templates. Returns host and guest settings resolved from the event type, an organization default when available, then Cal.com's standard description. OAuth clients require `TEAM_EVENT_TYPE_READ`. |
| `teamEventTypes.list` | `cal.api.teamEventTypes.list` | `read` | List team event types. Hidden event types and hidden booking fields are returned only to team administrators or owners, and parent-organization administrators or owners. Other callers see public event types and visible booking fields. |
| `teamEventTypes.listBookingFields` | `cal.api.teamEventTypes.listBookingFields` | `read` | Get team booking fields. Returns default and custom booking fields, plus any read-only workflow-added fields. |
| `teamEventTypes.replaceBookingFields` | `cal.api.teamEventTypes.replaceBookingFields` | `destructive` | Replace team booking fields. Replaces all booking fields. Omitted custom fields are deleted, while omitted default fields are restored with their default settings. Use `PATCH` to update specific fields. Workflow-added fields are read-only and ignored. |
| `teamEventTypes.update` | `cal.api.teamEventTypes.update` | `write` | Update a team event type. Omit `bookingFields` to keep the existing booking fields. If provided, the array replaces them, and any omitted default fields are restored with their default settings. |
| `teamEventTypes.updateBookingFields` | `cal.api.teamEventTypes.updateBookingFields` | `write` | Update team booking fields. Updates the booking fields identified by `slug`. Omitted properties keep their current values. Workflow-added fields are read-only. |
| `teamEventTypes.updateCalendarInvites` | `cal.api.teamEventTypes.updateCalendarInvites` | `write` | Update team event-type calendar-invite templates. Updates one or both audiences without changing other event-type fields; omitted audiences remain unchanged. OAuth clients require `TEAM_EVENT_TYPE_WRITE`. |
| `teamEventTypeWebhooks.create` | `cal.api.teamEventTypeWebhooks.create` | `write` | Create a webhook for a team event type. |
| `teamEventTypeWebhooks.delete` | `cal.api.teamEventTypeWebhooks.delete` | `destructive` | Delete a webhook for a team event type. |
| `teamEventTypeWebhooks.deleteAll` | `cal.api.teamEventTypeWebhooks.deleteAll` | `destructive` | Delete all webhooks for a team event type. |
| `teamEventTypeWebhooks.get` | `cal.api.teamEventTypeWebhooks.get` | `read` | Get a webhook for a team event type. |
| `teamEventTypeWebhooks.list` | `cal.api.teamEventTypeWebhooks.list` | `read` | Get all webhooks for a team event type. |
| `teamEventTypeWebhooks.update` | `cal.api.teamEventTypeWebhooks.update` | `write` | Update a webhook for a team event type. |
| `teamMemberships.create` | `cal.api.teamMemberships.create` | `destructive` | Create a membership of a team. |
| `teamMemberships.delete` | `cal.api.teamMemberships.delete` | `destructive` | Delete a membership of a team. |
| `teamMemberships.get` | `cal.api.teamMemberships.get` | `read` | Get a membership of a team. |
| `teamMemberships.list` | `cal.api.teamMemberships.list` | `read` | Get all memberships of a team. Retrieve team memberships with optional filtering by email addresses. Supports pagination. |
| `teamMemberships.update` | `cal.api.teamMemberships.update` | `write` | Update membership of a team. |
| `teamRoutingFormResponses.createAndListSlots` | `cal.api.teamRoutingFormResponses.createAndListSlots` | `write` | Create routing form response and get available slots of a team. Only available for teams that are not part of an organization - for a team within an organization use the organization team endpoint instead. |
| `teams.createInviteLink` | `cal.api.teams.createInviteLink` | `write` | Create team invite link. |
| `teams.delete` | `cal.api.teams.delete` | `destructive` | Delete a team. |
| `teams.get` | `cal.api.teams.get` | `read` | Get a team. |
| `teams.list` | `cal.api.teams.list` | `read` | Get teams. |
| `teams.update` | `cal.api.teams.update` | `write` | Update a team. |
| `teamSchedules.list` | `cal.api.teamSchedules.list` | `read` | Get all team member schedules. |
| `teamUserOutOfOffice.create` | `cal.api.teamUserOutOfOffice.create` | `write` | Create an out-of-office entry for a team member. |
| `teamUserOutOfOffice.delete` | `cal.api.teamUserOutOfOffice.delete` | `destructive` | Delete an out-of-office entry for a team member. |
| `teamUserOutOfOffice.list` | `cal.api.teamUserOutOfOffice.list` | `read` | Get all out-of-office entries for a team member. |
| `teamUserOutOfOffice.update` | `cal.api.teamUserOutOfOffice.update` | `write` | Update an out-of-office entry for a team member. |
| `teamVerifiedResources.getEmail` | `cal.api.teamVerifiedResources.getEmail` | `read` | Get verified email of a team by id. |
| `teamVerifiedResources.getPhone` | `cal.api.teamVerifiedResources.getPhone` | `read` | Get verified phone number of a team by id. |
| `teamVerifiedResources.listEmails` | `cal.api.teamVerifiedResources.listEmails` | `read` | Get list of verified emails of a team. |
| `teamVerifiedResources.listPhones` | `cal.api.teamVerifiedResources.listPhones` | `read` | Get list of verified phone numbers of a team. |
| `teamVerifiedResources.requestEmailCode` | `cal.api.teamVerifiedResources.requestEmailCode` | `destructive` | Request email verification code of a team. Sends a verification code to the Email. |
| `teamVerifiedResources.requestPhoneCode` | `cal.api.teamVerifiedResources.requestPhoneCode` | `destructive` | Request phone number verification code of a team. Sends a verification code to the phone number. |
| `teamVerifiedResources.verifyEmail` | `cal.api.teamVerifiedResources.verifyEmail` | `write` | Verify an email for a team. Use code to verify an email. |
| `teamVerifiedResources.verifyPhone` | `cal.api.teamVerifiedResources.verifyPhone` | `write` | Verify a phone number for an org team. Use code to verify a phone number. |
| `timezones.list` | `cal.api.timezones.list` | `read` | Get timezones. Returns the cities Cal.com knows a timezone for, as a `city` to show the user and the IANA `timezone` to store and to send back to Cal.com. Without `search` every city is returned, around 7000 of them. |
| `verifiedResources.getEmail` | `cal.api.verifiedResources.getEmail` | `read` | Get verified email by id. |
| `verifiedResources.getPhone` | `cal.api.verifiedResources.getPhone` | `read` | Get verified phone number by id. |
| `verifiedResources.listEmails` | `cal.api.verifiedResources.listEmails` | `read` | Get list of verified emails. |
| `verifiedResources.listPhones` | `cal.api.verifiedResources.listPhones` | `read` | Get list of verified phone numbers. |
| `verifiedResources.requestEmailCode` | `cal.api.verifiedResources.requestEmailCode` | `destructive` | Request email verification code. Sends a verification code to the email. |
| `verifiedResources.requestPhoneCode` | `cal.api.verifiedResources.requestPhoneCode` | `destructive` | Request phone number verification code. Sends a verification code to the phone number. |
| `verifiedResources.verifyEmail` | `cal.api.verifiedResources.verifyEmail` | `write` | Verify an email. Use code to verify an email. |
| `verifiedResources.verifyPhone` | `cal.api.verifiedResources.verifyPhone` | `write` | Verify a phone number. Use code to verify a phone number. |
| `webhooks.create` | `cal.api.webhooks.create` | `write` | Create a webhook. |
| `webhooks.delete` | `cal.api.webhooks.delete` | `destructive` | Delete a webhook. |
| `webhooks.get` | `cal.api.webhooks.get` | `read` | Get a webhook. |
| `webhooks.list` | `cal.api.webhooks.list` | `read` | Get all webhooks. Gets a paginated list of webhooks for the authenticated user. |
| `webhooks.update` | `cal.api.webhooks.update` | `write` | Update a webhook. |
| `workflows.create` | `cal.api.workflows.create` | `write` | Create a workflow. Create an event-type workflow owned by the authenticated user. |
| `workflows.delete` | `cal.api.workflows.delete` | `destructive` | Delete your workflow. Delete an event-type workflow owned by the authenticated user. |
| `workflows.get` | `cal.api.workflows.get` | `read` | Get your workflow. Get an event-type workflow owned by the authenticated user. Routing form workflows are not addressable through this endpoint. |
| `workflows.getConditionFields` | `cal.api.workflows.getConditionFields` | `read` | Get the fields a workflow's conditions can read. List the fields a conditional path on this workflow can be written against, with the comparisons each one accepts and how both read in the Cal.com app. |
| `workflows.list` | `cal.api.workflows.list` | `read` | Get your workflows. Get the event-type workflows owned by the authenticated user. Routing form workflows are not returned. |
| `workflows.update` | `cal.api.workflows.update` | `write` | Update your workflow. Update an event-type workflow owned by the authenticated user. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 38 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cal

## License

Apache-2.0
